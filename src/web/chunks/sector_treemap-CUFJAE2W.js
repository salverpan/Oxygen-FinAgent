import{Ea as K}from"./chunk-AQBQW2AU.js";import"./chunk-ZITNLKUY.js";import"./chunk-EXQGGBMY.js";import"./chunk-RK6KSCUE.js";import"./chunk-GPN5HTE5.js";import"./chunk-XTUKR2XR.js";import{M as nt,P as at,ka as X,p as Y,x as et}from"./chunk-FQOBZPHV.js";import"./chunk-VC46IEJQ.js";function ot(r,x,f,v,_){if(!r.length||v<=2||_<=2)return[];let B=r.reduce((b,d)=>b+d._area,0);if(B<=0)return[];let R=v*_/B,w=r.map(b=>({...b,_px:b._area*R})),A=[];function E(b,d){if(!b.length||d<=0)return 1/0;let c=0,e=0,t=1/0;for(let l=0;l<b.length;l++){let n=b[l]._px;c+=n,n>e&&(e=n),n<t&&(t=n)}if(c<=0||t<=0)return 1/0;let o=d*d;return Math.max(o*e/(c*c),c*c/(o*t))}let q=x,U=f,C=v,P=_,T=0;for(;T<w.length;){let b=T===0?C>=P*.75:P>=C,d=b?C:P,c=[w[T++]];for(;T<w.length;){let t=w[T];if(E(c.concat(t),d)<=E(c,d))c.push(t),T++;else break}let e=c.reduce((t,o)=>t+o._px,0);if(b){let t=d>0?e/d:0,o=q;for(let l=0;l<c.length;l++){let n=t>0?c[l]._px/t:0;A.push({...c[l],x:o,y:U,w:n,h:t}),o+=n}U+=t,P=Math.max(0,P-t)}else{let t=d>0?e/d:0,o=U;for(let l=0;l<c.length;l++){let n=t>0?c[l]._px/t:0;A.push({...c[l],x:q,y:o,w:t,h:n}),o+=n}q+=t,C=Math.max(0,C-t)}}return A}function z(r,x=2){let f=Number(r);return Number.isFinite(f)?`${f>0?"+":""}${f.toFixed(x)}%`:"0.00%"}function Z(r,x=1){let f=Number(r);if(!Number.isFinite(f))return"";let v=f/1e8;return`${v>0?"+":""}${v.toFixed(x)}\u4EBF`}function st(r){let x=String(r&&r.name||"").trim();return x?x.replace(/\s*\(([A-Z0-9.\-=]+)\)\s*$/," $1"):""}var rt={props:{items:{type:Array,default:()=>[]},config:{type:Object,default:()=>({})},theme:{type:String,default:"light"},region:{type:String,default:""},height:{type:String,default:"100%"}},emits:["pick"],setup(r,{emit:x}){let f=Y(null),v=Y({w:0,h:0}),_=Y(null),B=Y({x:0,y:0}),R=null,w=0;function A(){let e=f.value;if(!e)return;let t=e.clientWidth,o=e.clientHeight;t>0&&o>0&&(t!==v.value.w||o!==v.value.h)&&(v.value={w:t,h:o})}function E(e,t){let o=K.isCn,l=r.theme==="dark",n=Number(e)||0;if(t==="net_inflow"){let y=n/1e8;n=Math.max(-3.2,Math.min(3.2,y/12))}if(Math.abs(n)<5e-4)return l?{bg:"rgba(140, 140, 150, 0.16)",fg:"#ededed",pctCol:"#a8a8b0"}:{bg:"rgba(115, 115, 125, 0.09)",fg:"#171717",pctCol:"#525257"};let m=Math.min(1,Math.abs(n)/3.2),p=o?n>0:n<0;return l?{bg:p?`rgba(176, 58, 62, ${(.2+m*.28).toFixed(2)})`:`rgba(46, 138, 92, ${(.18+m*.28).toFixed(2)})`,fg:"#ededed",pctCol:p?"#f28b8d":"#7ad9ab"}:{bg:p?`rgba(220, 38, 38, ${(.08+m*.14).toFixed(2)})`:`rgba(22, 163, 74, ${(.08+m*.14).toFixed(2)})`,fg:"#171717",pctCol:p?"#b91c1c":"#15803d"}}let q=X(()=>!r.config||r.config.showSummary!==!1),U=X(()=>{let e=K.scheme,{w:t,h:o}=v.value,l=Array.isArray(r.items)?r.items:[];if(!l.length||t<=2||o<=2)return[];let n=r.config||{},m=n.sizeBy||"mkt_cap",p=n.colorBy||"pct",y=n.filterMode||"all",M=n.labelMode||"pct",W=Math.max(4,Math.min(60,Number(n.limit)||12)),h=l.slice();y==="up"?h=h.filter(s=>(Number(s.pct)||0)>0):y==="down"&&(h=h.filter(s=>(Number(s.pct)||0)<0));function k(s){if(m==="equal")return 1;if(m==="amount")return Math.max(1,Number(s.amount)||Number(s.turnover)||Number(s.value)||1);if(m==="net_inflow"){let a=Math.abs(Number(s.net_inflow)||0);return a>0?a:Math.max(1,Number(s.amount)||Number(s.value)||1)}return Math.max(1,Number(s.mkt_cap)||Number(s.market_cap)||Number(s.value)||Number(s.amount)||1)}m!=="equal"&&h.sort((s,a)=>k(a)-k(s)),h=h.slice(0,W);let H=h.map((s,a)=>{let F=k(s),g=m==="equal"?1:Math.pow(F,.72);return{raw:s,idx:a,_area:Math.max(.01,g)}}),O=ot(H,0,0,t,o),I=3,L=I/2;return O.map(s=>{let a=s.raw,F=Number(a.pct)||0,g=a.net_inflow!=null&&Number.isFinite(Number(a.net_inflow))&&Math.abs(Number(a.net_inflow))>0,V=p==="net_inflow"&&g?Number(a.net_inflow):F,S=E(V,p==="net_inflow"&&g?"net_inflow":"pct"),j=st(a),$="",D=z(F,2);M==="inflow"&&g?(D=Z(a.net_inflow,1),$=z(F,2)):M==="lead"&&a.lead_stock?$=`${a.lead_stock} ${z(a.lead_pct,1)}`:g?$=Z(a.net_inflow,1):Number(a.value)>0?$=`${Number(a.value).toFixed(1)}%`:Number(a.amount)>0&&($=`${(Number(a.amount)/1e8).toFixed(0)}\u4EBF`);let N=Math.max(0,s.w-I),i=Math.max(0,s.h-I),u="full";return N<54||i<40?u="tiny":(N<68||i<58)&&(u="compact"),{key:a.code||a.secid||a.symbol||`${a.name}-${s.idx}`,raw:a,name:j,sub:$,primary:D,density:u,pctCol:S.pctCol,style:{left:`${(s.x+L).toFixed(1)}px`,top:`${(s.y+L).toFixed(1)}px`,width:`${N.toFixed(1)}px`,height:`${i.toFixed(1)}px`,background:S.bg,color:S.fg}}})}),C=X(()=>{let e=Array.isArray(r.items)?r.items:[];if(!e.length)return null;let t=0,o=0,l=0,n=0,m=0,p=0,y=!1,M=0,W=0,h=[],k=[],H="",O=-1/0,I="",L=-1/0;for(let N=0;N<e.length;N++){let i=e[N]||{},u=Number(i.pct)||0;if(m+=u,u>0?l++:u<0&&n++,t+=Number(i.up_count)||0,o+=Number(i.down_count)||0,i.net_inflow!=null&&Number.isFinite(Number(i.net_inflow))){let tt=Number(i.net_inflow);Math.abs(tt)>0&&(y=!0),p+=tt}let G=Number(i.amount)||0;G>0&&(M+=G,h.push(G));let J=Number(i.value)||Number(i.mkt_cap)||Number(i.market_cap)||0;J>0&&(W+=J,k.push(J)),i.lead_stock&&Number.isFinite(Number(i.lead_pct))&&Number(i.lead_pct)>O&&(O=Number(i.lead_pct),H=String(i.lead_stock)),u>L&&(L=u,I=st(i))}let s=t+o>0,a=s?t:l,F=s?o:n,g=a+F,V=g>0?a/g*100:50,Q=g>0?100-V:50,S=null;h.length>=5&&M>0?(h.sort((i,u)=>u-i),S=h.slice(0,5).reduce((i,u)=>i+u,0)/M*100):k.length>=5&&W>0&&(k.sort((i,u)=>u-i),S=k.slice(0,5).reduce((i,u)=>i+u,0)/W*100);let j=m/e.length,$=H||I,D=H?O:L;return{upText:a.toLocaleString("en-US"),dnText:F.toLocaleString("en-US"),upRatio:V.toFixed(1),dnRatio:Q.toFixed(1),leadName:$,leadPct:D,leadPctText:z(D,1),hasInflow:y,inflowSum:p,inflowText:Z(p,1),avgPct:j,avgText:z(j,2),cr5Text:S!=null?`${S.toFixed(1)}%`:""}});function P(e,t){_.value=e,d(t)}function T(e){_.value&&d(e)}function b(){_.value=null}function d(e){let t=f.value;if(!t||!e)return;let o=t.getBoundingClientRect(),l=e.clientX-o.left,n=e.clientY-o.top,m=196,p=120,y=l+14+m>o.width?Math.max(6,l-m-10):l+14,M=n+14+p>o.height?Math.max(6,n-p-10):n+14;B.value={x:y,y:M}}function c(e){e&&e.raw&&x("pick",e.raw)}return nt(()=>{et(()=>{A(),f.value&&typeof ResizeObserver<"u"&&(R=new ResizeObserver(()=>{w&&cancelAnimationFrame(w),w=requestAnimationFrame(()=>{w=0,A()})}),R.observe(f.value))})}),at(()=>{w&&cancelAnimationFrame(w),R&&R.disconnect()}),{stageRef:f,tiles:U,breadth:C,showSummary:q,hoverTile:_,tipPos:B,onEnterTile:P,onMoveTile:T,onLeaveTile:b,onClickTile:c,fmtSignedPct:z,fmtYi:Z}},template:`
    <div class="st-wrap" :style="{ height: height }">
      <div class="st-stage-shell">
        <div ref="stageRef" class="st-stage" @mouseleave="onLeaveTile">
          <button
            v-for="t in tiles"
            :key="t.key"
            type="button"
            :class="['st-tile', 'st-d-' + t.density]"
            :style="t.style"
            @mouseenter="onEnterTile(t, $event)"
            @mousemove="onMoveTile($event)"
            @mouseleave="onLeaveTile"
            @click="onClickTile(t)"
          >
            <div class="st-tile-top">
              <div class="st-tm-name">{{ t.name }}</div>
              <div v-if="t.sub && t.density === 'full'" class="st-tm-sub ft-mono">{{ t.sub }}</div>
            </div>
            <div class="st-tm-pct ft-mono" :style="{ color: t.pctCol }">{{ t.primary }}</div>
          </button>

          <div
            v-if="hoverTile"
            class="st-tip"
            :style="{ left: tipPos.x + 'px', top: tipPos.y + 'px' }"
          >
            <div class="st-tip-hd">
              <span class="st-tip-name">{{ hoverTile.name }}</span>
              <span class="ft-mono" :style="{ color: hoverTile.pctCol, fontWeight: 600 }">{{ fmtSignedPct(hoverTile.raw.pct, 2) }}</span>
            </div>
            <div class="st-tip-rows ft-mono">
              <div v-if="hoverTile.raw.net_inflow != null && Number.isFinite(Number(hoverTile.raw.net_inflow)) && Math.abs(Number(hoverTile.raw.net_inflow)) > 0">
                <span>\u4E3B\u529B\u51C0\u6D41</span><b>{{ fmtYi(hoverTile.raw.net_inflow, 2) }}</b>
              </div>
              <div v-if="Number(hoverTile.raw.amount) > 0">
                <span>\u6210\u4EA4\u989D</span><b>{{ (Number(hoverTile.raw.amount) / 1e8).toFixed(1) }}\u4EBF</b>
              </div>
              <div v-if="Number(hoverTile.raw.mkt_cap) > 1e10">
                <span>\u603B\u5E02\u503C</span><b>{{ (Number(hoverTile.raw.mkt_cap) / 1e12).toFixed(2) }}\u4E07\u4EBF</b>
              </div>
              <div v-else-if="Number(hoverTile.raw.value) > 0">
                <span>\u6743\u91CD</span><b>{{ Number(hoverTile.raw.value).toFixed(1) }}%</b>
              </div>
              <div v-if="(Number(hoverTile.raw.up_count) || 0) + (Number(hoverTile.raw.down_count) || 0) > 0">
                <span>\u6DA8 / \u8DCC</span><b>{{ hoverTile.raw.up_count || 0 }} / {{ hoverTile.raw.down_count || 0 }}</b>
              </div>
              <div v-if="hoverTile.raw.lead_stock">
                <span>\u9886\u6DA8</span><b>{{ hoverTile.raw.lead_stock }} {{ fmtSignedPct(hoverTile.raw.lead_pct, 1) }}</b>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="showSummary && breadth" class="st-breadth-foot">
        <div class="st-breadth-row">
          <span class="st-breadth-left">
            \u6DA8 <b class="ft-mono st-up">{{ breadth.upText }}</b>
            <span class="st-dot-sep">\xB7</span>
            \u8DCC <b class="ft-mono st-dn">{{ breadth.dnText }}</b>
            <template v-if="breadth.leadName">
              <span class="st-dot-sep">\xB7</span>
              \u9886\u6DA8 <span class="st-lead-nm">{{ breadth.leadName }}</span>
              <b :class="['ft-mono', breadth.leadPct >= 0 ? 'st-up' : 'st-dn']">{{ breadth.leadPctText }}</b>
            </template>
          </span>
          <span class="st-breadth-right ft-mono">
            <template v-if="breadth.hasInflow">
              \u4E3B\u529B <b :class="breadth.inflowSum >= 0 ? 'st-up' : 'st-dn'">{{ breadth.inflowText }}</b>
            </template>
            <template v-else>
              \u5747\u6DA8 <b :class="breadth.avgPct >= 0 ? 'st-up' : 'st-dn'">{{ breadth.avgText }}</b>
            </template>
            <template v-if="breadth.cr5Text">
              <span class="st-dot-sep">\xB7</span>
              CR5 <b class="st-warn">{{ breadth.cr5Text }}</b>
            </template>
          </span>
        </div>
        <div class="st-breadth-track">
          <span class="st-bt-up" :style="{ width: breadth.upRatio + '%' }"></span>
          <span class="st-bt-dn" :style="{ width: breadth.dnRatio + '%' }"></span>
        </div>
      </div>
    </div>
  `};export{rt as SectorTreemap};
