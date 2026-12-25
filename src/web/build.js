const esbuild = require('esbuild')
const fs = require('fs')
const path = require('path')
const crypto = require('crypto')
const { execFileSync } = require('child_process')
const compilerSfc = require('@vue/compiler-sfc')

const rootDir = __dirname
const srcDir = path.resolve(rootDir, 'src')
const vueEsmBundler = path.resolve(rootDir, 'node_modules/vue/dist/vue.esm-bundler.js')
const chunksDir = path.resolve(rootDir, 'chunks')
const twCliBin = path.resolve(rootDir, 'node_modules/@tailwindcss/cli/dist/index.mjs')
const twInput = path.resolve(srcDir, 'styles/shadcn.src.css')
const twOutput = path.resolve(rootDir, 'styles/shadcn.css')

function resolveWithExtensions(basePath) {
  const candidates = [
    basePath,
    `${basePath}.vue`,
    `${basePath}.js`,
    `${basePath}.ts`,
    path.join(basePath, 'index.js'),
    path.join(basePath, 'index.ts'),
    path.join(basePath, 'index.vue'),
  ]
  for (const cand of candidates) {
    if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
      return cand
    }
  }
  return null
}

function createVueSfcPlugin() {
  return {
    name: 'vue-sfc-and-alias',
    setup(build) {
      build.onResolve({ filter: /^vue$/ }, () => ({ path: vueEsmBundler }))

      build.onResolve({ filter: /^@\// }, (args) => {
        const subPath = args.path.slice(2)
        const target = resolveWithExtensions(path.resolve(srcDir, subPath))
        if (target) return { path: target }
        return null
      })

      build.onLoad({ filter: /\.vue$/ }, (args) => {
        const source = fs.readFileSync(args.path, 'utf8')
        const relName = path.relative(rootDir, args.path).replace(/\\/g, '/')
        const scopeId = crypto.createHash('sha256').update(relName).digest('hex').slice(0, 8)
        const { descriptor, errors } = compilerSfc.parse(source, { filename: relName })
        if (errors && errors.length) {
          return {
            errors: errors.map((e) => ({ text: e.message || String(e) })),
          }
        }

        const hasScript = Boolean(descriptor.script || descriptor.scriptSetup)
        let code = ''
        let isTS = false

        if (hasScript) {
          const compiled = compilerSfc.compileScript(descriptor, {
            id: scopeId,
            inlineTemplate: Boolean(descriptor.scriptSetup && descriptor.template),
          })
          isTS = compiled.lang === 'ts' || compiled.lang === 'tsx'
          if (descriptor.scriptSetup && descriptor.template) {
            code = compiled.content
          } else {
            let scriptBody = compilerSfc.rewriteDefault(compiled.content, '__sfc_main__')
            if (descriptor.template) {
              const tpl = compilerSfc.compileTemplate({
                source: descriptor.template.content,
                filename: relName,
                id: scopeId,
                compilerOptions: { bindingMetadata: compiled.bindings },
              })
              scriptBody += `\n${tpl.code}\n__sfc_main__.render = render\n`
            }
            scriptBody += '\nexport default __sfc_main__\n'
            code = scriptBody
          }
        } else if (descriptor.template) {
          const tpl = compilerSfc.compileTemplate({
            source: descriptor.template.content,
            filename: relName,
            id: scopeId,
          })
          code = `${tpl.code}\nexport default { render }\n`
        } else {
          code = 'export default {}\n'
        }

        return {
          contents: code,
          loader: isTS ? 'ts' : 'js',
          resolveDir: path.dirname(args.path),
        }
      })
    },
  }
}

// 1. Compile shadcn-vue Tailwind v4 stylesheet
if (fs.existsSync(twInput)) {
  execFileSync(
    process.execPath,
    [twCliBin, '-i', twInput, '-o', twOutput, '--minify'],
    { cwd: rootDir, stdio: 'inherit' },
  )
}

// 2. Clean stale hashed chunks before rebuild so old chunks never accumulate
if (fs.existsSync(chunksDir)) {
  fs.rmSync(chunksDir, { recursive: true, force: true })
}

// 3. Bundle Vue 3 app + shadcn-vue SFCs + async domain chunks
esbuild.build({
  entryPoints: ['src/app.js'],
  bundle: true,
  minify: true,
  splitting: true,
  format: 'esm',
  outdir: '.',
  entryNames: '[name]',
  chunkNames: 'chunks/[name]-[hash]',
  legalComments: 'none',
  metafile: true,
  plugins: [createVueSfcPlugin()],
  define: {
    'process.env.NODE_ENV': '"production"',
    __VUE_OPTIONS_API__: 'true',
    __VUE_PROD_DEVTOOLS__: 'false',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },
}).then((result) => {
  const outputs = result.metafile ? result.metafile.outputs : {}
  const entrySize = outputs['app.js'] ? outputs['app.js'].bytes : 0
  let chunkBytes = 0
  let chunkCount = 0
  for (const [k, v] of Object.entries(outputs)) {
    if (k.startsWith('chunks/')) {
      chunkBytes += v.bytes
      chunkCount += 1
    }
  }
  const cssBytes = fs.existsSync(twOutput) ? fs.statSync(twOutput).size : 0
  console.log(
    `bundled app.js (${(entrySize / 1024).toFixed(1)} KB) + ${chunkCount} async chunks (${(chunkBytes / 1024).toFixed(1)} KB) + styles/shadcn.css (${(cssBytes / 1024).toFixed(1)} KB)`
  )
}).catch((err) => {
  console.error(err)
  process.exit(1)
})
