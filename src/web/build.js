const esbuild = require('esbuild')
const fs = require('fs')
const path = require('path')

const vueEsmBundler = path.resolve(__dirname, 'node_modules/vue/dist/vue.esm-bundler.js')
const chunksDir = path.resolve(__dirname, 'chunks')

// Clean stale hashed chunks before rebuild so old chunks never accumulate
if (fs.existsSync(chunksDir)) {
  fs.rmSync(chunksDir, { recursive: true, force: true })
}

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
  plugins: [
    {
      name: 'exact-vue-alias',
      setup(build) {
        build.onResolve({ filter: /^vue$/ }, () => ({ path: vueEsmBundler }))
      },
    },
  ],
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
  console.log(
    `bundled app.js (${(entrySize / 1024).toFixed(1)} KB) + ${chunkCount} async chunks (${(chunkBytes / 1024).toFixed(1)} KB)`
  )
}).catch((err) => {
  console.error(err)
  process.exit(1)
})
