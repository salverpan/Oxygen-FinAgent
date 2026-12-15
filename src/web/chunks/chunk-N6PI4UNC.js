import{a as Mt,b as Rt}from"./chunk-RQAPBMUR.js";import{A as Me,b as Ae,c as Ce,e as ae}from"./chunk-BLVSDXNS.js";import{d as pe,e as R,f as Ct,m as xe}from"./chunk-Z2OEUEJN.js";import{B as be,J as At,K as N,a as ot,e as x,f as nt,k as rt,o as ct,s as Be,v as Te}from"./chunk-D4K3IWQY.js";var Pa="145",dt=["docs","settings","news","dashboard"],Ia={docs:["docs"],search:["docs"],catalog:["docs"],settings:["settings"],news:["news"],dashboard:["news","dashboard"],backtest:["dashboard"],visual:["dashboard"]},ut=new Set,qe=new Map;function Oa(t){let n=`o2-css-${t}`;if(document.getElementById(n))return ut.add(t),Promise.resolve();if(qe.has(t))return qe.get(t);let s=document.createElement("link");s.id=n,s.rel="stylesheet",s.dataset.o2Domain=t,s.href=`/styles/${t}.css?v=${Pa}`;let k=new Promise(W=>{s.onload=()=>{ut.add(t),qe.delete(t),W()},s.onerror=()=>{qe.delete(t),W()}});qe.set(t,k);let i=document.querySelector('meta[name="o2-domain-styles-anchor"]'),P=dt.indexOf(t),z=i||null;if(P>=0&&i&&i.parentNode){for(let W=P+1;W<dt.length;W+=1){let _=document.getElementById(`o2-css-${dt[W]}`);if(_&&_.parentNode===i.parentNode){z=_;break}}i.parentNode.insertBefore(s,z)}else document.head.appendChild(s);return k}function Nt(t){if(typeof document>"u"||!t)return Promise.resolve();let n=Ia[t];if(!n||!n.length)return Promise.resolve();let p=[];for(let s of n)ut.has(s)||p.push(Oa(s));return p.length?Promise.all(p):Promise.resolve()}var za=ct(()=>import("./kline_drawing-6BTGHR7C.js").then(t=>t.ProKlineV5)),Tt=ct(()=>import("./kline_drawing-6BTGHR7C.js").then(t=>t.LightweightLiveChart)),mt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',vt='<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',Fa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',Wa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',Ea='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',Ba='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.2"/><rect x="14" y="3" width="7" height="5" rx="1.2"/><rect x="3" y="16" width="7" height="5" rx="1.2"/><path d="M17.5 13v8"/><path d="M13.5 17h8"/></svg>',ht='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',Ke='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>',qa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',$a='<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M6 4.75a1.25 1.25 0 0 1 1.9-1.07l11.25 7.25a1.25 1.25 0 0 1 0 2.14L7.9 20.32A1.25 1.25 0 0 1 6 19.25V4.75z"/></svg>',Pt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',It='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>',Je='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>',ft=[{id:"manual",label:"\u624B\u52A8"},{id:"1m",label:"1 \u5206\u949F"},{id:"5m",label:"5 \u5206\u949F"},{id:"15m",label:"15 \u5206\u949F"},{id:"1h",label:"1 \u5C0F\u65F6"},{id:"4h",label:"4 \u5C0F\u65F6"},{id:"daily",label:"\u6BCF\u65E5"}],li=Object.fromEntries(ft.map(t=>[t.id,t.label])),Dt={manual:0,"1m":60,"5m":300,"15m":900,"1h":3600,"4h":14400,daily:79200};function Ot(t){let n=Number(t)||0;if(!n)return"";let p=new Date(n*1e3),s=String(p.getMonth()+1).padStart(2,"0"),k=String(p.getDate()).padStart(2,"0"),i=String(p.getHours()).padStart(2,"0"),P=String(p.getMinutes()).padStart(2,"0");return`${s}-${k} ${i}:${P}`}function zt(t,n){let p=String(t||"manual");if(p==="manual")return!1;let s=Number(n)||0;if(!s)return!0;let k=Math.floor(Date.now()/1e3);if(p==="daily"){let P=new Date(s*1e3),z=new Date;return P.getFullYear()!==z.getFullYear()||P.getMonth()!==z.getMonth()||P.getDate()!==z.getDate()?!0:k-s>=Dt.daily}let i=Dt[p]||0;return i>0&&k-s>=i}function me(t){let n={pro_kline:`
      <path d="M28 56 Q84 28 144 38 T212 28" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-opacity="0.7" stroke-dasharray="3 2"/>
      <path d="M28 66 Q84 46 144 54 T212 46" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-opacity="0.7" stroke-dasharray="3 2"/>
      <line x1="48" y1="30" x2="48" y2="62" stroke="#ff453a" stroke-width="1.6"/><rect x="44.5" y="38" width="7" height="16" rx="1.5" fill="#ff453a"/>
      <line x1="82" y1="34" x2="82" y2="64" stroke="#30d158" stroke-width="1.6"/><rect x="78.5" y="42" width="7" height="14" rx="1.5" fill="#30d158"/>
      <line x1="118" y1="24" x2="118" y2="56" stroke="#ff453a" stroke-width="1.6"/><rect x="114.5" y="30" width="7" height="18" rx="1.5" fill="#ff453a"/>
      <line x1="154" y1="28" x2="154" y2="58" stroke="#ff453a" stroke-width="1.6"/><rect x="150.5" y="34" width="7" height="16" rx="1.5" fill="#ff453a"/>
      <line x1="190" y1="22" x2="190" y2="52" stroke="#30d158" stroke-width="1.6"/><rect x="186.5" y="28" width="7" height="15" rx="1.5" fill="#30d158"/>
      <rect x="40" y="78" width="9" height="14" rx="1.5" fill="#ff453a" opacity="0.55"/><rect x="58" y="82" width="9" height="10" rx="1.5" fill="#ff453a" opacity="0.55"/>
      <rect x="76" y="84" width="9" height="8" rx="1.5" fill="#30d158" opacity="0.55"/><rect x="94" y="76" width="9" height="16" rx="1.5" fill="#ff453a" opacity="0.55"/>
      <path d="M126 92 L152 80 L178 85 L208 74" fill="none" stroke="#0a84ff" stroke-width="2" stroke-linecap="round"/>`,rebased:`
      <line x1="22" y1="72" x2="218" y2="72" stroke="rgba(255,255,255,0.16)" stroke-dasharray="3 3"/>
      <path d="M22 72 L64 60 L108 64 L154 38 L216 24" fill="none" stroke="#0a84ff" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M22 72 L64 68 L108 58 L154 52 L216 44" fill="none" stroke="#30d158" stroke-width="2" stroke-linecap="round"/>
      <path d="M22 72 L64 78 L108 82 L154 74 L216 68" fill="none" stroke="#ff9f0a" stroke-width="1.8" stroke-linecap="round"/>`,formula:`
      <rect x="22" y="28" width="196" height="58" rx="4" fill="rgba(10,132,255,0.08)"/>
      <line x1="22" y1="28" x2="218" y2="28" stroke="#ff453a" stroke-opacity="0.65" stroke-dasharray="4 3"/>
      <line x1="22" y1="57" x2="218" y2="57" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/>
      <line x1="22" y1="86" x2="218" y2="86" stroke="#30d158" stroke-opacity="0.65" stroke-dasharray="4 3"/>
      <path d="M24 76 L62 62 L98 68 L138 40 L178 46 L216 32" fill="none" stroke="#0a84ff" stroke-width="2.4" stroke-linecap="round"/>`,barcode:`
      <rect x="26" y="24" width="188" height="8" rx="4" fill="rgba(255,255,255,0.08)"/><rect x="26" y="24" width="172" height="8" rx="4" fill="#ff453a"/>
      <rect x="26" y="42" width="188" height="8" rx="4" fill="rgba(255,255,255,0.08)"/><rect x="26" y="42" width="136" height="8" rx="4" fill="#ff9f0a"/>
      <rect x="26" y="60" width="188" height="8" rx="4" fill="rgba(255,255,255,0.08)"/><rect x="26" y="60" width="94" height="8" rx="4" fill="#0a84ff"/>
      <rect x="26" y="78" width="188" height="8" rx="4" fill="rgba(255,255,255,0.08)"/><rect x="26" y="78" width="38" height="8" rx="4" fill="#30d158"/>`,flow:`
      <line x1="120" y1="20" x2="120" y2="94" stroke="rgba(255,255,255,0.18)"/>
      <rect x="120" y="24" width="76" height="10" rx="3" fill="#ff453a"/>
      <rect x="120" y="40" width="54" height="10" rx="3" fill="#ff453a" opacity="0.8"/>
      <rect x="120" y="56" width="36" height="10" rx="3" fill="#ff453a" opacity="0.6"/>
      <rect x="54" y="72" width="66" height="10" rx="3" fill="#30d158"/>
      <rect x="76" y="86" width="44" height="10" rx="3" fill="#30d158" opacity="0.75"/>`,quadrant:`
      <line x1="120" y1="18" x2="120" y2="96" stroke="rgba(255,255,255,0.16)" stroke-dasharray="3 3"/>
      <line x1="24" y1="57" x2="216" y2="57" stroke="rgba(255,255,255,0.16)" stroke-dasharray="3 3"/>
      <circle cx="170" cy="34" r="10" fill="#ff453a" opacity="0.85"/>
      <circle cx="146" cy="44" r="6.5" fill="#ff453a" opacity="0.65"/>
      <circle cx="76" cy="36" r="8.5" fill="#0a84ff" opacity="0.85"/>
      <circle cx="164" cy="78" r="7.5" fill="#ff9f0a" opacity="0.8"/>
      <circle cx="68" cy="80" r="9.5" fill="#30d158" opacity="0.8"/>`,shipping:`
      <rect x="36" y="42" width="13" height="50" rx="3" fill="#0a84ff"/><rect x="52" y="58" width="13" height="34" rx="3" fill="#ff9f0a"/>
      <rect x="88" y="28" width="13" height="64" rx="3" fill="#0a84ff"/><rect x="104" y="48" width="13" height="44" rx="3" fill="#ff9f0a"/>
      <rect x="140" y="36" width="13" height="56" rx="3" fill="#0a84ff"/><rect x="156" y="62" width="13" height="30" rx="3" fill="#ff9f0a"/>
      <rect x="188" y="52" width="13" height="40" rx="3" fill="#0a84ff"/>`,analog:`
      <line x1="138" y1="20" x2="138" y2="94" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/>
      <path d="M24 80 L58 66 L94 72 L138 46" fill="none" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M138 46 L168 34 L196 38 L216 24" fill="none" stroke="#0a84ff" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M138 46 L168 50 L196 42 L216 36" fill="none" stroke="#30d158" stroke-width="1.6" stroke-dasharray="3 3"/>
      <path d="M138 46 L168 58 L196 64 L216 54" fill="none" stroke="#ff9f0a" stroke-width="1.5" stroke-dasharray="3 3"/>`,factor:`
      <polygon points="72,66 116,52 164,36 214,24 214,72 164,76 116,74 72,66" fill="rgba(10,132,255,0.18)" />
      <line x1="72" y1="20" x2="72" y2="94" stroke="#ff9f0a" stroke-opacity="0.7" stroke-dasharray="3 3"/>
      <path d="M24 72 L48 69 L72 66 L116 58 L164 48 L214 38" fill="none" stroke="#0a84ff" stroke-width="2.4" stroke-linecap="round"/>`,radar_alert:`
      <rect x="28" y="24" width="184" height="18" rx="5" fill="rgba(255,69,58,0.14)" stroke="rgba(255,69,58,0.45)"/>
      <rect x="28" y="48" width="184" height="18" rx="5" fill="rgba(255,159,10,0.12)" stroke="rgba(255,159,10,0.4)"/>
      <rect x="28" y="72" width="184" height="18" rx="5" fill="rgba(10,132,255,0.12)" stroke="rgba(10,132,255,0.4)"/>`,heatmap:`
      <rect x="24" y="20" width="92" height="44" rx="4" fill="#ff453a" opacity="0.85"/>
      <rect x="120" y="20" width="96" height="26" rx="4" fill="#ff453a" opacity="0.58"/>
      <rect x="120" y="50" width="46" height="42" rx="4" fill="#30d158" opacity="0.8"/>
      <rect x="170" y="50" width="46" height="42" rx="4" fill="#0a84ff" opacity="0.72"/>
      <rect x="24" y="68" width="92" height="24" rx="4" fill="#30d158" opacity="0.58"/>`,list_panel:`
      <rect x="24" y="22" width="192" height="13" rx="3.5" fill="rgba(255,255,255,0.06)"/>
      <rect x="24" y="41" width="192" height="13" rx="3.5" fill="rgba(255,255,255,0.06)"/>
      <rect x="24" y="60" width="192" height="13" rx="3.5" fill="rgba(255,255,255,0.06)"/>
      <rect x="24" y="79" width="192" height="13" rx="3.5" fill="rgba(255,255,255,0.06)"/>
      <rect x="166" y="25.5" width="40" height="6" rx="3" fill="#ff453a"/>
      <rect x="166" y="44.5" width="40" height="6" rx="3" fill="#30d158"/>
      <rect x="166" y="63.5" width="40" height="6" rx="3" fill="#ff453a"/>
      <rect x="166" y="82.5" width="40" height="6" rx="3" fill="#0a84ff"/>`,macro_clock:`
      <rect x="26" y="20" width="90" height="34" rx="5" fill="rgba(48,209,88,0.16)" stroke="rgba(48,209,88,0.6)"/>
      <rect x="124" y="20" width="90" height="34" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
      <rect x="26" y="60" width="90" height="34" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
      <rect x="124" y="60" width="90" height="34" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>`,corr_matrix:`
      <rect x="44" y="18" width="34" height="17" rx="3" fill="#ff453a" opacity="0.85"/><rect x="82" y="18" width="34" height="17" rx="3" fill="#ff9f0a" opacity="0.7"/>
      <rect x="120" y="18" width="34" height="17" rx="3" fill="rgba(255,255,255,0.1)"/><rect x="158" y="18" width="34" height="17" rx="3" fill="#0a84ff" opacity="0.8"/>
      <rect x="44" y="39" width="34" height="17" rx="3" fill="#ff9f0a" opacity="0.7"/><rect x="82" y="39" width="34" height="17" rx="3" fill="#ff453a" opacity="0.85"/>
      <rect x="120" y="39" width="34" height="17" rx="3" fill="#30d158" opacity="0.7"/><rect x="158" y="39" width="34" height="17" rx="3" fill="#0a84ff" opacity="0.6"/>
      <rect x="44" y="60" width="34" height="17" rx="3" fill="rgba(255,255,255,0.1)"/><rect x="82" y="60" width="34" height="17" rx="3" fill="#30d158" opacity="0.7"/>
      <rect x="120" y="60" width="34" height="17" rx="3" fill="#ff453a" opacity="0.85"/><rect x="158" y="60" width="34" height="17" rx="3" fill="rgba(255,255,255,0.08)"/>
      <rect x="44" y="81" width="34" height="17" rx="3" fill="#0a84ff" opacity="0.8"/><rect x="82" y="81" width="34" height="17" rx="3" fill="#0a84ff" opacity="0.6"/>
      <rect x="120" y="81" width="34" height="17" rx="3" fill="rgba(255,255,255,0.08)"/><rect x="158" y="81" width="34" height="17" rx="3" fill="#ff453a" opacity="0.85"/>`,risk_drawdown:`
      <line x1="22" y1="24" x2="218" y2="24" stroke="rgba(255,255,255,0.18)" stroke-dasharray="3 3"/>
      <polygon points="22,24 54,32 88,68 122,48 164,86 196,60 218,42 218,24" fill="rgba(255,69,58,0.22)"/>
      <polyline points="22,24 54,32 88,68 122,48 164,86 196,60 218,42" fill="none" stroke="#ff453a" stroke-width="2" stroke-linecap="round"/>`,market_breadth:`
      <rect x="26" y="22" width="120" height="9" rx="4.5" fill="#ff453a"/>
      <rect x="150" y="22" width="64" height="9" rx="4.5" fill="#30d158"/>
      <rect x="32" y="68" width="22" height="24" rx="3" fill="#30d158" opacity="0.85"/>
      <rect x="64" y="56" width="22" height="36" rx="3" fill="#30d158" opacity="0.6"/>
      <rect x="96" y="48" width="22" height="44" rx="3" fill="rgba(255,255,255,0.22)"/>
      <rect x="128" y="40" width="22" height="52" rx="3" fill="#ff453a" opacity="0.7"/>
      <rect x="160" y="52" width="22" height="40" rx="3" fill="#ff453a" opacity="0.9"/>
      <rect x="192" y="70" width="22" height="22" rx="3" fill="#ff453a" opacity="0.55"/>`,style_factor:`
      <polygon points="120,18 170,38 170,76 120,96 70,76 70,38" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>
      <polygon points="120,32 154,46 154,70 120,82 86,70 86,46" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
      <polygon points="120,22 164,46 148,74 120,86 78,66 94,38" fill="rgba(10,132,255,0.24)" stroke="#0a84ff" stroke-width="1.8"/>
      <polygon points="120,34 148,42 160,74 120,72 86,74 96,46" fill="rgba(48,209,88,0.18)" stroke="#30d158" stroke-width="1.5"/>`,commodity:`
      <rect x="22" y="20" width="60" height="34" rx="5" fill="rgba(255,159,10,0.16)" stroke="rgba(255,159,10,0.45)"/>
      <rect x="90" y="20" width="60" height="34" rx="5" fill="rgba(255,69,58,0.16)" stroke="rgba(255,69,58,0.45)"/>
      <rect x="158" y="20" width="60" height="34" rx="5" fill="rgba(48,209,88,0.16)" stroke="rgba(48,209,88,0.45)"/>
      <rect x="22" y="60" width="94" height="34" rx="5" fill="rgba(10,132,255,0.14)" stroke="rgba(10,132,255,0.4)"/>
      <rect x="124" y="60" width="94" height="34" rx="5" fill="rgba(191,90,242,0.14)" stroke="rgba(191,90,242,0.4)"/>`,rate_spread:`
      <path d="M24 70 Q76 42 132 48 T216 28" fill="none" stroke="#0a84ff" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="26" y="78" width="56" height="16" rx="4" fill="rgba(255,255,255,0.06)"/>
      <rect x="92" y="78" width="56" height="16" rx="4" fill="rgba(255,255,255,0.06)"/>
      <rect x="158" y="78" width="56" height="16" rx="4" fill="rgba(255,255,255,0.06)"/>`,catalyst:`
      <rect x="24" y="20" width="132" height="8" rx="4" fill="#ff453a"/>
      <rect x="160" y="20" width="56" height="8" rx="4" fill="#30d158"/>
      <rect x="24" y="38" width="192" height="15" rx="4" fill="rgba(255,255,255,0.06)"/>
      <rect x="24" y="59" width="192" height="15" rx="4" fill="rgba(255,255,255,0.06)"/>
      <rect x="24" y="80" width="192" height="15" rx="4" fill="rgba(255,255,255,0.06)"/>`},s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112"><rect width="240" height="112" fill="#111827"/>${n[t]||n.rebased}</svg>`;return"data:image/svg+xml;utf8,"+encodeURIComponent(s)}var $e=[{secid:"0.399300",symbol:"399300.SZ",name:"\u6CAA\u6DF1300",market:"\u6307\u6570"},{secid:"1.000001",symbol:"000001.SH",name:"\u4E0A\u8BC1\u6307\u6570",market:"\u6307\u6570"},{secid:"100.SPX",symbol:"^GSPC",name:"\u6807\u666E500",market:"\u7F8E\u80A1"},{secid:"100.NDX",symbol:"^NDX",name:"\u7EB3\u65AF\u8FBE\u514B100",market:"\u7F8E\u80A1"},{secid:"124.HSTECH",symbol:"HSTECH",name:"\u6052\u751F\u79D1\u6280",market:"\u6E2F\u80A1"},{secid:"1.600519",symbol:"600519.SH",name:"\u8D35\u5DDE\u8305\u53F0",market:"A\u80A1"},{secid:"0.300750",symbol:"300750.SZ",name:"\u5B81\u5FB7\u65F6\u4EE3",market:"A\u80A1"},{secid:"116.00700",symbol:"00700.HK",name:"\u817E\u8BAF\u63A7\u80A1",market:"\u6E2F\u80A1"},{secid:"105.NVDA",symbol:"NVDA",name:"\u82F1\u4F1F\u8FBE",market:"\u7F8E\u80A1"},{secid:"101.GC00Y",symbol:"GC=F",name:"COMEX\u9EC4\u91D1",market:"\u5546\u54C1"},{secid:"112.B00Y",symbol:"BZ=F",name:"\u5E03\u4F26\u7279\u539F\u6CB9",market:"\u80FD\u6E90"},{secid:"CG.bitcoin",symbol:"BTC",name:"Bitcoin",market:"\u52A0\u5BC6"}],_e=[{id:"cn_bluechip",label:"A\u80A1\u6838\u5FC3",secids:"0.399300,1.600519,0.300750,1.601318"},{id:"global_idx",label:"\u5168\u7403\u6307\u6570",secids:"0.399300,100.HSI,100.SPX,100.NDX"},{id:"macro_asset",label:"\u91D1\xB7\u6CB9\xB7\u503A\xB7\u6C47",secids:"101.GC00Y,112.B00Y,105.TLT,100.UDI"},{id:"tech_leaders",label:"\u4E2D\u7F8E\u79D1\u6280",secids:"105.NVDA,105.MSFT,116.00700,0.300750"}],bt=[{id:"gold_oil",label:"\u91D1\u6CB9\u6BD4"},{id:"copper_gold",label:"\u94DC\u91D1\u6BD4"},{id:"gold_silver",label:"\u91D1\u94F6\u6BD4"},{id:"csi_bond",label:"\u80A1\u503A\u6027\u4EF7\u6BD4"},{id:"us_cn_tech",label:"\u7EB3\u6307/\u6052\u79D1"},{id:"ship_oil",label:"\u822A\u8FD0/\u5E03\u6CB9"}],Ft=[{id:"macro_core",label:"\u5927\u7C7B\u8D44\u4EA7"},{id:"global_eq",label:"\u5168\u7403\u80A1\u6307"},{id:"tech_leaders",label:"\u4E2D\u7F8E\u79D1\u6280"},{id:"watchlist",label:"\u6211\u7684\u81EA\u9009"}],yt=[{id:"oversold_reversal",label:"\u51B0\u70B9\u53CD\u8F6C"},{id:"squeeze_breakout",label:"\u538B\u7F29\u7A81\u7834"},{id:"macd_golden_trend",label:"\u91D1\u53C9\u5171\u632F"},{id:"liquidity_impulse",label:"\u653E\u91CF\u8109\u51B2"}],Ue={ma5:!0,ma10:!1,ma20:!0,ma60:!0,ema12:!1,ema26:!1,boll:!0,vol:!1,macd:!0,rsi:!0},Wt="o2_widget_thumbs_v2";function Ga(){try{let t=localStorage.getItem(Wt),n=t?JSON.parse(t):{};return n&&typeof n=="object"?n:{}}catch{return{}}}var Pe=ot(Ga());function Ha(t,n=420,p=230){return new Promise(s=>{if(!t||!String(t).startsWith("data:image/")){s("");return}let k=new Image;k.onload=()=>{try{let i=Math.min(1,n/(k.width||n),p/(k.height||p)),P=Math.max(120,Math.round((k.width||n)*i)),z=Math.max(70,Math.round((k.height||p)*i)),W=document.createElement("canvas");W.width=P,W.height=z,W.getContext("2d").drawImage(k,0,0,P,z),s(W.toDataURL("image/webp",.82))}catch{s(t)}},k.onerror=()=>s(""),k.src=t})}async function ja(t,n){if(!t||!n||!String(n).startsWith("data:image/"))return;let p=await Ha(n);if(p){Pe[t]=p;try{let s=Object.keys(Pe);if(s.length>36)for(let k of s.slice(0,s.length-36))delete Pe[k];localStorage.setItem(Wt,JSON.stringify(Pe))}catch{}}}function oi(t,n="#ffffff"){return new Promise(p=>{if(!t){p("");return}try{let s=t.getBoundingClientRect(),k=Math.max(240,Math.round(s.width||420)),i=Math.max(140,Math.round(s.height||230)),P=t.cloneNode(!0);P.setAttribute("xmlns","http://www.w3.org/2000/svg"),P.setAttribute("width",String(k)),P.setAttribute("height",String(i));let z=new XMLSerializer().serializeToString(P),W="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(z),_=new Image;_.onload=()=>{try{let F=document.createElement("canvas");F.width=420,F.height=Math.max(140,Math.round(420*i/k));let Y=F.getContext("2d");Y.fillStyle=n,Y.fillRect(0,0,F.width,F.height),Y.drawImage(_,0,0,F.width,F.height),p(F.toDataURL("image/webp",.82))}catch{p("")}},_.onerror=()=>p(""),_.src=W}catch{p("")}})}var Et=[{type:"watchlist_slot",title:"\u56FE\u8868\u4E0E\u81EA\u9009\u4E3B\u56FE",category:"markets",categoryLabel:"\u5168\u7403\u76D8\u9762",scopes:["dashboard","markets"],defaultW:16,defaultH:12,minW:8,minH:8,summary:"\u5168\u7403\u591A\u8D44\u4EA7\u5B9E\u65F6 K \u7EBF\u3001\u81EA\u9009\u8054\u52A8\u3001\u5747\u7EBF\u5E03\u6797\u91CF\u80FD\u4E0E\u5FEB\u8BAF\u4E8B\u4EF6\u6253\u70B9",thumbnail:me("pro_kline")},{type:"global_market_board",title:"\u5168\u7403\u591A\u5E02\u573A\u62A5\u4EF7",category:"markets",categoryLabel:"\u5168\u7403\u76D8\u9762",scopes:["dashboard","markets"],defaultW:8,defaultH:12,minW:6,minH:6,summary:"\u4E00\u5361\u5207\u6362\u81EA\u9009\u3001\u5168\u7403\u80A1\u6307\u3001G10 \u5916\u6C47\u3001\u5927\u5B97\u5546\u54C1\u3001\u503A\u4E0E ETF\u3001\u52A0\u5BC6\u53CA\u5E02\u573A\u5F02\u52A8",thumbnail:me("list_panel")},{type:"sector_heatmap",title:"\u5168\u7403\u884C\u4E1A\u4E0E\u56FD\u5BB6\u70ED\u529B\u56FE",category:"markets",categoryLabel:"\u5168\u7403\u76D8\u9762",scopes:["dashboard","markets"],defaultW:12,defaultH:10,minW:6,minH:7,summary:"\u652F\u6301\u5207\u6362\u7F8E\u80A1 GICS 11 \u884C\u4E1A\u3001\u5168\u7403\u4E3B\u8981\u56FD\u5BB6 ETF \u4E0E A \u80A1\u884C\u4E1A\u70ED\u529B\u7ED3\u6784",thumbnail:me("heatmap")},{type:"macro_curve",title:"\u4E3B\u6743\u6536\u76CA\u7387\u4E0E\u5916\u6C47",category:"macro",categoryLabel:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7",scopes:["dashboard","markets"],defaultW:12,defaultH:10,minW:6,minH:7,summary:"\u7F8E\u503A\u6536\u76CA\u7387\u66F2\u7EBF\u300110Y\u22122Y \u671F\u9650\u5229\u5DEE\u72B6\u6001\u4E0E\u5168\u7403\u6838\u5FC3\u6C47\u7387\u77E9\u9635",thumbnail:me("rate_spread")},{type:"rebased_compare",title:"\u8DE8\u8D44\u4EA7\u6536\u76CA\u5BF9\u6BD4",category:"macro",categoryLabel:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7",scopes:["dashboard","markets"],defaultW:12,defaultH:11,minW:6,minH:7,summary:"\u591A\u8D44\u4EA7\u540C\u8D77\u70B9\uFF08Base=100\uFF09\u76F8\u5BF9\u5F3A\u5F31\u5BF9\u6BD4\uFF0C\u652F\u6301\u5168\u7403\u6307\u6570\u3001\u5B8F\u89C2\u5927\u7C7B\u3001\u79D1\u6280\u9F99\u5934\u4E0E\u81EA\u5B9A\u4E49\u6807\u7684",thumbnail:me("rebased")},{type:"formula_spread",title:"\u6BD4\u4EF7\u4E0E\u4EF7\u5DEE",category:"macro",categoryLabel:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7",scopes:["dashboard","markets"],defaultW:12,defaultH:11,minW:6,minH:7,summary:"\u91D1\u6CB9\u6BD4\u3001\u94DC\u91D1\u6BD4\u3001\u80A1\u503A\u6027\u4EF7\u6BD4\u53CA\u53CC\u6807\u7684\u81EA\u5B9A\u4E49\u6BD4\u503C/\u4EF7\u5DEE\u901A\u9053\u4E0E\u5386\u53F2\u5206\u4F4D",thumbnail:me("formula")},{type:"style_factor",title:"\u98CE\u683C\u8F6E\u52A8\u96F7\u8FBE",category:"macro",categoryLabel:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7",scopes:["dashboard","markets"],defaultW:10,defaultH:11,minW:6,minH:7,summary:"\u6838\u5FC3\u98CE\u683C\u4E0E\u5927\u7C7B\u8D44\u4EA7 5D / 20D / 60D \u52A8\u91CF\u96F7\u8FBE\u3001\u6C34\u5E73\u52A8\u91CF\u6761\u4E0E\u8F6E\u52A8\u6392\u884C",thumbnail:me("style_factor")},{type:"econ_calendar",title:"\u5168\u7403\u5B8F\u89C2\u4E0E\u8D22\u62A5\u65E5\u5386",category:"macro",categoryLabel:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7",scopes:["dashboard","markets"],defaultW:10,defaultH:11,minW:6,minH:6,summary:"Fed / ECB / BoJ \u592E\u884C\u8BAE\u606F\u3001CPI / \u975E\u519C\u4E0E\u81EA\u9009\u8D22\u62A5\u65E5\u7A0B\u3001\u524D\u503C\u9884\u671F\u4E0E\u5012\u8BA1\u65F6",thumbnail:me("factor")},{type:"vol_credit_regime",title:"\u5168\u7403\u7CFB\u7EDF\u6027\u98CE\u9669",category:"risk",categoryLabel:"\u98CE\u9669\u4E0E\u7EC4\u5408",scopes:["dashboard","markets"],defaultW:8,defaultH:11,minW:6,minH:6,summary:"\u53CC\u89C6\u56FE\uFF1AVIX/MOVE/\u4FE1\u7528\u5229\u5DEE/\u6D41\u52A8\u6027\u5B9E\u65F6\u76D8\u9762 + \u9A6C\u6C0F\u6E4D\u6D41\u5EA6\u3001PCA \u5438\u6536\u7387\u4E0E\u8DE8\u5E02\u573A\u80CC\u79BB\u9884\u8B66",thumbnail:me("risk_drawdown")},{type:"security_fundamentals",title:"\u6807\u7684\u4F30\u503C\u4E0E\u8D22\u52A1\u5FEB\u7167",category:"risk",categoryLabel:"\u98CE\u9669\u4E0E\u7EC4\u5408",scopes:["dashboard","markets"],defaultW:8,defaultH:11,minW:6,minH:6,summary:"\u8054\u52A8\u5F53\u524D\u6807\u7684\uFF1A\u5E02\u503C\u3001Forward P/E\u3001EV/EBITDA\u3001ROE\u3001\u8425\u6536\u589E\u901F\u300152 \u5468\u533A\u95F4\u4E0E\u62AB\u9732",thumbnail:me("barcode")},{type:"portfolio_monitor",title:"\u591A\u5E01\u79CD\u6301\u4ED3\u4E0E\u655E\u53E3",category:"risk",categoryLabel:"\u98CE\u9669\u4E0E\u7EC4\u5408",scopes:["dashboard","markets"],defaultW:10,defaultH:11,minW:6,minH:6,summary:"\u8DE8\u5E02\u573A\u591A\u5E01\u79CD\u7EC4\u5408\u5E02\u503C\u3001\u5F53\u65E5\u76C8\u4E8F\u3001\u8D44\u4EA7\u7C7B\u522B\u4E0E\u5E01\u79CD\u655E\u53E3\u53CA AI \u538B\u529B\u6D4B\u8BD5",thumbnail:me("flow")},{type:"live_wire",title:"\u5168\u7403\u591A\u8BED\u79CD\u5FEB\u8BAF",category:"intel",categoryLabel:"\u60C5\u62A5\u51B3\u7B56",scopes:["dashboard","markets"],defaultW:14,defaultH:11,minW:7,minH:6,summary:"EN / ZH / JA / RU \u5168\u7403\u5B8F\u89C2\u3001\u592E\u884C\u4E0E\u516C\u53F8\u7A81\u53D1\u5FEB\u8BAF\u5B9E\u65F6\u63A8\u9001",thumbnail:me("radar_alert")},{type:"geo_odds",title:"\u5168\u7403\u4E8B\u4EF6\u9884\u6D4B\u8D54\u7387",category:"intel",categoryLabel:"\u60C5\u62A5\u51B3\u7B56",scopes:["dashboard","markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"Polymarket \u7F8E\u8054\u50A8\u8DEF\u5F84\u3001\u5173\u7A0E\u4E0E\u91CD\u5927\u5730\u7F18\u4E8B\u4EF6\u5B9E\u65F6\u9690\u542B\u6982\u7387",thumbnail:me("quadrant")},{type:"desk_note",title:"AI \u6BCF\u65E5\u4EA4\u6613\u53F0\u7B80\u62A5",category:"intel",categoryLabel:"\u60C5\u62A5\u51B3\u7B56",scopes:["dashboard","markets"],defaultW:10,defaultH:11,minW:5,minH:6,summary:"\u878D\u5408\u5168\u7403\u76D8\u9762\u3001\u5FEB\u8BAF\u4E0E\u81EA\u9009\u6301\u4ED3\u7684 24H \u6838\u5FC3\u4EA4\u6613\u4E3B\u7EBF\u4E0E\u5C3E\u90E8\u98CE\u63A7\u70B9",thumbnail:me("list_panel")}],ni=Object.fromEntries(Et.map(t=>[t.type,t]));var gt={props:{modelValue:{type:String,default:""},label:{type:String,default:""},watchlist:{type:Array,default:()=>[]},placeholder:{type:String,default:"\u641C\u80A1\u7968/\u4EE3\u7801/\u6307\u6570\u2026"},mode:{type:String,default:"select"},compact:{type:Boolean,default:!1},showWatchlistStar:{type:Boolean,default:!0},width:{type:String,default:""}},emits:["update:modelValue","pick","toggle-watchlist"],setup(t,{emit:n}){let p=x(null),s=x(null),k=x(null),i=x(!1),P=x(""),z=x([]),W=x(!1),_=x(0),F=x({}),Y=x("top left"),U=0,B=0,G=N(()=>new Set((t.watchlist||[]).map(f=>f.secid))),D=N(()=>{if(t.label)return t.label;let f=t.modelValue;if(!f)return"";let m=(t.watchlist||[]).find(X=>X.secid===f);if(m)return m.name||m.symbol||f;let E=$e.find(X=>X.secid===f);return E?E.name:f}),H=N(()=>{let f=G.value;return $e.filter(m=>!f.has(m.secid))}),Q=N(()=>P.value.trim()?z.value||[]:[...t.watchlist||[],...H.value]);function w(){let f=p.value;if(!f)return;let m=f.getBoundingClientRect(),E=Math.min(368,Math.max(288,m.width)),X=310,de=m.left,ne="left";de+E>window.innerWidth-8&&(de=Math.max(8,m.right-E),ne="right");let ce=m.bottom+4,re="top";ce+X>window.innerHeight-8&&m.top>X+12&&(ce=Math.max(8,m.top-X-4),re="bottom"),Y.value=`${re} ${ne}`,F.value={position:"fixed",left:`${Math.round(de)}px`,top:`${Math.round(ce)}px`,width:`${Math.round(E)}px`,zIndex:1400}}function $(){i.value=!0,_.value=0,rt(()=>{w(),s.value&&document.activeElement!==s.value&&s.value.focus()})}function K(){i.value=!1,P.value="",z.value=[],_.value=0}function r(){clearTimeout(U),_.value=0;let f=(P.value||"").trim();if(!f){z.value=[],W.value=!1;return}W.value=!0;let m=++B;U=setTimeout(async()=>{try{let X=await(await fetch("/api/market/search?q="+encodeURIComponent(f))).json();if(m!==B)return;z.value=X&&X.ok&&Array.isArray(X.items)?X.items:[],_.value=0}catch{m===B&&(z.value=[])}finally{m===B&&(W.value=!1)}},160)}function h(f){let m=Q.value;if(f.key==="Escape"){f.stopPropagation(),f.preventDefault(),K();return}if(m.length){if(f.key==="ArrowDown")f.preventDefault(),_.value=(_.value+1)%m.length;else if(f.key==="ArrowUp")f.preventDefault(),_.value=(_.value-1+m.length)%m.length;else if(f.key==="Enter"){f.preventDefault();let E=m[_.value]||m[0];E&&J(E)}}}function J(f){!f||!f.secid||(t.mode==="select"&&n("update:modelValue",f.secid),n("pick",f),K())}function V(f){!f||!f.secid||n("toggle-watchlist",{secid:f.secid,symbol:f.symbol||f.secid,name:f.name||f.symbol||f.secid})}function I(f){i.value&&(p.value&&p.value.contains(f.target)||k.value&&k.value.contains(f.target)||K())}function u(){i.value&&w()}function T(f){f?(document.addEventListener("pointerdown",I,!0),window.addEventListener("resize",u)):(document.removeEventListener("pointerdown",I,!0),window.removeEventListener("resize",u))}return be(i,f=>T(!!f)),Te(()=>{clearTimeout(U),T(!1)}),{rootRef:p,inputRef:s,popRef:k,open:i,query:P,hits:z,searching:W,activeIdx:_,popStyle:F,popOrigin:Y,watchlistSet:G,displayLabel:D,presetFallback:H,STAR_SVG:mt,STAR_FILL_SVG:vt,REFRESH_SVG:Ke,FIT_SVG:Pt,DOWNLOAD_SVG:ht,INSIGHT_SVG:It,SPARKLE_SVG:Je,SEARCH_SVG:Fa,openPopover:$,closePopover:K,onInput:r,onKeydown:h,onPick:J,onToggleStar:V}},template:`
    <div ref="rootRef" class="sp-picker" :class="{ compact: compact, open: open }" :style="width ? { width } : undefined">
      <div class="sp-trigger" @click="openPopover">
        <span class="sp-ico" v-html="SEARCH_SVG"></span>
        <input
          v-if="open || mode === 'add'"
          ref="inputRef"
          v-model="query"
          type="text"
          class="sp-input"
          :placeholder="mode === 'select' && displayLabel ? displayLabel : placeholder"
          @focus="openPopover"
          @input="onInput"
          @keydown="onKeydown"
        />
        <span v-else class="sp-val" :title="displayLabel || placeholder">{{ displayLabel || placeholder }}</span>
        <span v-if="!open && mode === 'select'" class="sp-caret">\u25BE</span>
      </div>

      <teleport to="body">
        <aui-menu-pop :open="open" :origin="popOrigin" panel-class="sp-popover" :panel-style="popStyle" :stop-pointerdown="true">
          <div ref="popRef">
          <div v-if="query.trim()" class="sp-pop-body">
            <div class="sp-pop-sec">
              <span>\u641C\u7D22\u7ED3\u679C</span>
              <span class="ft-mono">{{ searching ? '\u641C\u7D22\u4E2D\u2026' : hits.length }}</span>
            </div>
            <div v-if="!searching && !hits.length" class="sp-pop-empty">\u672A\u627E\u5230\u5339\u914D\u6807\u7684</div>
            <div v-for="(it, idx) in hits" :key="'h-' + it.secid"
                 class="sp-pop-item" :class="{ on: modelValue === it.secid || activeIdx === idx }"
                 @mouseenter="activeIdx = idx" @click="onPick(it)">
              <span class="ft-mono sp-code">{{ it.symbol || it.secid }}</span>
              <span class="sp-name">{{ it.name }}</span>
              <span class="sp-mkt">{{ it.market || '' }}</span>
              <aui-star-button v-if="showWatchlistStar" btn-class="sp-wl-pill" :active="watchlistSet.has(it.secid)"
                               :title="watchlistSet.has(it.secid) ? '\u79FB\u51FA\u81EA\u9009' : '\u52A0\u5165\u81EA\u9009'"
                               @click="onToggleStar(it)">
                <span class="sp-wl-ico" v-html="watchlistSet.has(it.secid) ? STAR_FILL_SVG : STAR_SVG"></span>
                <span>{{ watchlistSet.has(it.secid) ? '\u5DF2\u9009' : '\u81EA\u9009' }}</span>
              </aui-star-button>
            </div>
          </div>

          <div v-else class="sp-pop-body">
            <template v-if="watchlist && watchlist.length">
              <div class="sp-pop-sec">
                <span>\u81EA\u9009\u6807\u7684</span>
                <span class="ft-mono">{{ watchlist.length }}</span>
              </div>
              <div v-for="(w, idx) in watchlist" :key="'w-' + w.secid"
                   class="sp-pop-item" :class="{ on: modelValue === w.secid || activeIdx === idx }"
                   @mouseenter="activeIdx = idx" @click="onPick(w)">
                <span class="ft-mono sp-code">{{ w.symbol || w.secid }}</span>
                <span class="sp-name">{{ w.name }}</span>
                <span v-if="w.pct != null" class="ft-mono sp-pct" :style="{ color: w.pct >= 0 ? 'var(--up)' : 'var(--down)' }">
                  {{ w.pct >= 0 ? '+' : '' }}{{ Number(w.pct).toFixed(2) }}%
                </span>
                <span v-else class="sp-mkt"></span>
                <aui-star-button v-if="showWatchlistStar" btn-class="sp-wl-pill" :active="true" title="\u79FB\u51FA\u81EA\u9009"
                                 @click="onToggleStar(w)">
                  <span class="sp-wl-ico" v-html="STAR_FILL_SVG"></span>
                </aui-star-button>
              </div>
            </template>

            <div class="sp-pop-sec">
              <span>\u5E38\u7528\u6807\u7684</span>
            </div>
            <div v-for="(p, pidx) in presetFallback" :key="'p-' + p.secid"
                 class="sp-pop-item" :class="{ on: modelValue === p.secid || activeIdx === ((watchlist ? watchlist.length : 0) + pidx) }"
                 @mouseenter="activeIdx = (watchlist ? watchlist.length : 0) + pidx" @click="onPick(p)">
              <span class="ft-mono sp-code">{{ p.symbol }}</span>
              <span class="sp-name">{{ p.name }}</span>
              <span class="sp-mkt">{{ p.market }}</span>
              <aui-star-button v-if="showWatchlistStar" btn-class="sp-wl-pill" :active="watchlistSet.has(p.secid)"
                               :title="watchlistSet.has(p.secid) ? '\u79FB\u51FA\u81EA\u9009' : '\u52A0\u5165\u81EA\u9009'"
                               @click="onToggleStar(p)">
                <span class="sp-wl-ico" v-html="watchlistSet.has(p.secid) ? STAR_FILL_SVG : STAR_SVG"></span>
              </aui-star-button>
            </div>
          </div>
          </div>
        </aui-menu-pop>
      </teleport>
    </div>
  `};function pt(t,n=new WeakMap){if(t===null||typeof t!="object")return t;if(n.has(t))return n.get(t);if(Array.isArray(t)){let s=[];n.set(t,s);for(let k=0;k<t.length;k++)s.push(pt(t[k],n));return s}let p={};n.set(t,p);for(let s of Object.keys(t))p[s]=pt(t[s],n);return p}function Re(t){if(typeof t!="string")return!1;let n=t.trim().toLowerCase();return["#000","#000000","#111","#111111","#222","#222222","#333","#333333","#444","#555","#666","#666666","#777","#888","#999","#aaa","#bbb","#ccc","#cccccc","#ddd","#dddddd","#e5e5e5","#e6e6e6","#eee","#eeeeee","#f0f0f0","#f5f5f5","#fff","#ffffff","black","white","gray","grey"].includes(n)}function Va(t,n,p={}){if(!t||typeof t!="object")return{};let s=pt(t);"_card"in s&&delete s._card;let k=n?"#ededed":"#171717",i=n?"#8f8f96":"#66666d",P=n?"rgba(237,237,237,0.06)":"rgba(23,23,23,0.06)",z=n?"rgba(237,237,237,0.12)":"rgba(23,23,23,0.12)",W=n?["#60a5fa","#4cc38a","#f59e0b","#a78bfa","#f472b6","#38bdf8","#94a3b8"]:["#1d4ed8","#16a34a","#d97706","#6d28d9","#db2777","#0284c7","#64748b"],_=Number(p.width)||0,F=Number(p.height)||0,Y=p.responsive!==!1&&_>0&&F>0,U=!!p.inCard,B=Y&&(_<300||F<190),G=Y&&_<420,D=Y&&F<245,H=G||D;s.backgroundColor="transparent",(!Array.isArray(s.color)||!s.color.length)&&(s.color=W),typeof s.animation>"u"&&(s.animation=!0),s.animationDuration=320,s.animationDurationUpdate=180,s.textStyle={fontFamily:'"PingFang SC", "Microsoft YaHei", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',...s.textStyle||{},color:k};let Q=Array.isArray(s.series)?s.series:s.series?[s.series]:[],w=Q[0]?.type,$=["pie","radar","gauge","treemap","sankey","funnel","graph"].includes(w);if(s.title){let I=u=>!u||typeof u!="object"?u:U?{...u,show:!1}:{...u,textStyle:{fontSize:H?12:13,fontWeight:500,color:k,...u.textStyle||{}},subtextStyle:{fontSize:11,color:i,...u.subtextStyle||{}}};s.title=Array.isArray(s.title)?s.title.map(I):I(s.title)}let K=!1;if(s.legend){let I=u=>{if(!u||typeof u!="object"||u.show===!1)return u;if(U&&!$&&Q.length<=1)return{...u,show:!1};K=!0;let T={type:"scroll",icon:"circle",pageIconSize:10,pageIconColor:k,pageIconInactiveColor:z,pageTextStyle:{color:i,fontSize:11},itemWidth:6,itemHeight:6,itemGap:12,...u,textStyle:{fontSize:H?11:11.5,color:i,...u.textStyle||{}}};return U&&G&&(T.orient==="vertical"||T.right!==void 0&&T.top===void 0)&&(T.orient="horizontal",T.top=2,T.left=6,T.right=6,delete T.bottom),T};s.legend=Array.isArray(s.legend)?s.legend.map(I):I(s.legend)}let r=s.tooltip&&typeof s.tooltip=="object"?{...s.tooltip}:{};if(typeof r.valueFormatter=="string"){let I=r.valueFormatter;r.valueFormatter=u=>u==null?"-":I.replace(/\{c\}|\{value\}/g,String(u))}s.tooltip={trigger:$?"item":"axis",confine:!0,backgroundColor:n?"rgba(25,25,27,0.96)":"rgba(255,255,255,0.98)",borderColor:z,borderWidth:1,padding:[8,12],extraCssText:n?"border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.42);font-variant-numeric:tabular-nums;":"border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.08);font-variant-numeric:tabular-nums;",textStyle:{color:k,fontSize:B?11:12},...r};let h=(I,u=!1)=>{if(!I)return I;let T=f=>{if(!f||typeof f!="object")return f;let m=f.axisLine&&f.axisLine.lineStyle||{},E=f.splitLine&&f.splitLine.lineStyle||{},X=!m.color||Re(m.color)?z:m.color,de=!E.color||Re(E.color)?P:E.color,ne=f.axisLabel&&typeof f.axisLabel=="object"?{...f.axisLabel}:{};ne.color&&Re(ne.color)&&(ne.color=i);let ce={...f,axisTick:{show:!1,...f.axisTick||{}},axisLabel:{fontSize:B?10:H?10.5:11,color:i,...u?{}:{hideOverlap:!0},...ne,...B&&typeof ne.fontSize=="number"?{fontSize:Math.min(ne.fontSize,10)}:{}},axisLine:{show:!u,...f.axisLine||{},lineStyle:{width:1,...m,color:X}},splitLine:{show:u,...f.splitLine||{},lineStyle:{type:"dashed",width:1,...E,color:de}},nameTextStyle:{color:i,fontSize:11,...f.nameTextStyle||{}}};return U&&B&&ce.name&&(ce.name=""),ce};return Array.isArray(I)?I.map(T):T(I)};s.xAxis&&(s.xAxis=h(s.xAxis,!1)),s.yAxis&&(s.yAxis=h(s.yAxis,!0));let J=Array.isArray(s.yAxis)?s.yAxis[0]:s.yAxis,V=!!(J&&J.type==="category");for(let I=0;I<Q.length;I++){let u=Q[I];if(!(!u||typeof u!="object")){if(u.type==="line"){if(typeof u.showSymbol>"u"&&(u.showSymbol=!1),typeof u.symbolSize>"u"&&(u.symbolSize=5),typeof u.smooth>"u"&&(u.smooth=.22),u.lineStyle={width:2,...u.lineStyle||{}},U&&Q.length===1&&!u.areaStyle){let T=u.lineStyle&&u.lineStyle.color||u.itemStyle&&u.itemStyle.color||s.color[0];if(typeof T=="string"&&T.startsWith("#")&&T.length===7){let f=parseInt(T.slice(1,3),16),m=parseInt(T.slice(3,5),16),E=parseInt(T.slice(5,7),16);u.areaStyle={color:{type:"linear",x:0,y:0,x2:0,y2:1,colorStops:[{offset:0,color:`rgba(${f},${m},${E},${n?.18:.13})`},{offset:1,color:`rgba(${f},${m},${E},0)`}]}}}}}else if(u.type==="bar"){typeof u.barMaxWidth>"u"&&(u.barMaxWidth=28);let T=u.itemStyle&&typeof u.itemStyle=="object"?{...u.itemStyle}:{};typeof T.borderRadius>"u"&&(T.borderRadius=V?[0,4,4,0]:[4,4,0,0]),u.itemStyle=T}u.markLine&&(u.markLine.lineStyle&&Re(u.markLine.lineStyle.color)&&(u.markLine.lineStyle={...u.markLine.lineStyle,color:n?"#8f8f96":"#66666d"}),u.markLine.label&&(!u.markLine.label.color||Re(u.markLine.label.color))&&(u.markLine.label={...u.markLine.label,color:k,fontSize:H?10:u.markLine.label.fontSize||11}),Array.isArray(u.markLine.data)&&(u.markLine.data=u.markLine.data.map(T=>{if(!T||typeof T!="object")return T;let f={...T};return f.lineStyle&&Re(f.lineStyle.color)&&(f.lineStyle={...f.lineStyle,color:n?"#8f8f96":"#66666d"}),f}))),u.label&&Re(u.label.color)&&(u.label={...u.label,color:k})}}if(!s.grid)$||(s.grid={left:G?8:12,right:G?12:16,top:K?D?26:32:D?12:18,bottom:D?12:20,containLabel:!0});else if(!Array.isArray(s.grid)&&(s.grid.containLabel=!0,U&&Y)){if(typeof s.grid.left=="number"&&s.grid.left>24&&(s.grid.left=G?6:12),typeof s.grid.right=="number"&&s.grid.right>32&&(s.grid.right=G?14:26),typeof s.grid.top=="number"){let I=K?D?26:32:D?12:18;s.grid.top=Math.min(s.grid.top,I+8),K&&s.grid.top<I&&(s.grid.top=I)}typeof s.grid.bottom=="number"&&s.grid.bottom>26&&(s.grid.bottom=D?10:18)}if(U&&Y){let I=Array.isArray(s.yAxis)?s.yAxis[0]:s.yAxis,u=Array.isArray(s.xAxis)?s.xAxis[0]:s.xAxis,T=Array.isArray(s.dataZoom)&&s.dataZoom.some(m=>m&&m.yAxisIndex!==void 0),f=Array.isArray(s.dataZoom)&&s.dataZoom.some(m=>m&&(m.xAxisIndex!==void 0||m.yAxisIndex===void 0));if(I&&I.type==="category"&&Array.isArray(I.data)&&I.data.length>=7&&!Array.isArray(s.grid)){let m=I.data.length,E=typeof s.grid?.top=="number"?s.grid.top:20,X=typeof s.grid?.bottom=="number"?s.grid.bottom:18,de=Math.max(72,F-E-X-16),ce=Math.max(4,Math.floor(de/(B?15:17.5))),re=_<290?4:_<390?6:_<520?8:14;if(I.axisLabel.formatter||(I.axisLabel.formatter=b=>{let L=String(b??"");return L.length>re?L.slice(0,re)+"\u2026":L}),m>ce&&!T){I.axisLabel.interval=0;let b=Array.isArray(s.dataZoom)?s.dataZoom.slice():[];b.push({type:"inside",yAxisIndex:0,startValue:0,endValue:ce-1,zoomOnMouseWheel:!1,moveOnMouseWheel:!0,moveOnMouseMove:!1},{type:"slider",yAxisIndex:0,width:8,right:2,top:E,bottom:X+8,startValue:0,endValue:ce-1,showDetail:!1,brushSelect:!1,borderColor:"transparent",backgroundColor:n?"rgba(148,163,184,0.12)":"rgba(15,23,42,0.06)",fillerColor:n?"rgba(59,130,246,0.45)":"rgba(59,130,246,0.38)",handleSize:0}),s.dataZoom=b,s.grid&&!Array.isArray(s.grid)&&(s.grid.right=Math.max(Number(s.grid.right)||0,G?22:34))}else I.axisLabel.interval=0;for(let b of Q)b&&b.type==="bar"&&b.label&&b.label.show&&(_<300?b.label={...b.label,show:!1}:b.label={...b.label,fontSize:H?9:Math.min(10.5,Number(b.label.fontSize)||10)})}if(u&&u.type==="category"&&Array.isArray(u.data)&&u.data.length>=6&&!Array.isArray(s.grid)){let m=u.data.length,E=(_-40)/m;if(E<38&&typeof u.axisLabel.rotate>"u"&&(u.axisLabel.rotate=E<24?32:20),m>18&&_<380&&!f){let X=Array.isArray(s.dataZoom)?s.dataZoom.slice():[];X.push({type:"inside",xAxisIndex:0,start:0,end:Math.max(40,Math.round(14/m*100))}),s.dataZoom=X}}for(let m of Q)!m||typeof m!="object"||(m.type==="pie"?(m.center=["50%",K?"56%":"50%"],B?(m.radius=Array.isArray(m.radius)?["34%","66%"]:"66%",m.label={...m.label||{},show:!1},m.labelLine={...m.labelLine||{},show:!1}):H&&(m.radius=Array.isArray(m.radius)?["34%","62%"]:"62%",m.label&&(m.label={...m.label,fontSize:9.5}))):m.type==="gauge"&&(m.radius=B?"92%":"86%",m.detail={...m.detail||{},fontSize:B?14:H?16:20},m.title={...m.title||{},fontSize:B?10:11.5}));if(s.radar){let m=E=>({...E,center:["50%",K?"56%":"52%"],radius:B?"52%":H?"58%":E.radius||"66%",axisName:{fontSize:B?9:H?10:11,color:i,...E.axisName||{}}});s.radar=Array.isArray(s.radar)?s.radar.map(m):m(s.radar)}}return s}function Ya(t){let n=Number(t);if(!Number.isFinite(n))return String(t);let p=Math.abs(n);return p>=1e5?(n/1e3).toFixed(0)+"k":p>=1e4?(n/1e3).toFixed(1)+"k":p>=100?n.toFixed(0):p>=1?n.toFixed(2).replace(/\.?0+$/,""):n.toFixed(3).replace(/\.?0+$/,"")}var Bt={props:{option:{type:Object,default:null},theme:{type:String,default:"light"},height:{type:String,default:"100%"},wantSnapshot:{type:Boolean,default:!1},responsive:{type:Boolean,default:!0},inCard:{type:Boolean,default:!1}},emits:["snapshot","chart-click"],setup(t,{emit:n,expose:p}){let s=x(null),k=null,i=null,P=0,z=0,W=0,_=0,F=0;function Y(w=1.5){if(!k)return"";try{return k.getDataURL({type:"png",pixelRatio:w,backgroundColor:t.theme==="dark"?"#0f172a":"#ffffff"})}catch{return""}}let U=!1,B=!1;function G(){let w=s.value;if(!w||!w.clientWidth||!w.clientHeight||!t.option)return;let $=Mt();if(!$){U||(U=!0,Rt().then(()=>{U=!1,B||Q()}).catch(()=>{U=!1}));return}_=w.clientWidth,F=w.clientHeight,k||(k=$.init(w),k.on("click",h=>n("chart-click",h)));let K=t.theme==="dark",r=Va(t.option,K,{width:_,height:F,responsive:t.responsive,inCard:t.inCard});k.setOption(r,{notMerge:!0}),t.wantSnapshot&&(clearTimeout(W),W=setTimeout(()=>{let h=Y();h&&n("snapshot",h)},280))}let D=!1,H=0;function Q(){H&&cancelAnimationFrame(H),H=requestAnimationFrame(()=>{H=0;let w=s.value;if(!w||!w.clientWidth||!w.clientHeight){D=!0;return}D=!1,G()})}return Be(()=>{rt(()=>{G(),s.value&&typeof ResizeObserver<"u"&&(i=new ResizeObserver(w=>{let $=w[0]&&w[0].contentRect;if(!$||$.width<=0||$.height<=0)return;let K=Math.round($.width),r=Math.round($.height);P&&cancelAnimationFrame(P),P=requestAnimationFrame(()=>{if(P=0,!!s.value){if(!k||D){D=!1,G();return}k.resize(),t.responsive&&t.inCard&&(Math.abs(K-_)>=24||Math.abs(r-F)>=24)&&(clearTimeout(z),z=setTimeout(()=>{s.value&&k&&G()},140))}})}),i.observe(s.value))})}),be(()=>[t.option,t.theme,t.responsive,t.inCard],Q),Te(()=>{B=!0,clearTimeout(W),clearTimeout(z),P&&cancelAnimationFrame(P),H&&cancelAnimationFrame(H),i&&i.disconnect(),k&&(k.dispose(),k=null)}),p({capturePng:Y}),{elRef:s}},template:`<div ref="elRef" :style="{ width: '100%', height: height, minHeight: 0, flex: height === '100%' ? '1 1 auto' : undefined }"></div>`};function Le(t){return t?Array.isArray(t)?t.map(n=>typeof n=="string"?{secid:n,name:n}:n).filter(n=>n&&n.secid):String(t).split(",").map(n=>n.trim()).filter(Boolean).map(n=>{let p=$e.find(s=>s.secid===n);return{secid:n,name:p&&p.name||n}}):[]}function qt(t){let n=[];if(t&&Array.isArray(t.redlines))for(let p of t.redlines)p&&Number.isFinite(Number(p.price))&&String(p.price).trim()!==""&&n.push({price:Number(p.price),label:p.label||"\u9884\u8B66\u7EBF",color:p.color||"#f43f5e"});return!n.length&&t&&Number.isFinite(Number(t.redline))&&String(t.redline).trim()!==""&&n.push({price:Number(t.redline),label:t.redlineLabel||"\u9884\u8B66\u7EBF",color:"#f43f5e"}),n}var Se=new Map,Ye=new Map,$t={components:{"o2-echarts":Bt,"symbol-picker":gt,"pro-kline-v5":za,"lightweight-live-chart":Tt},props:{type:{type:String,required:!0},config:{type:Object,default:()=>({})},theme:{type:String,default:"light"},sectors:{type:Array,default:()=>[]},chokepoints:{type:Array,default:()=>[]},customWidgets:{type:Array,default:()=>[]},watchlist:{type:Array,default:()=>[]},overview:{type:Object,default:()=>({})},macro:{type:Object,default:()=>({})},geo:{type:Object,default:()=>({})},movers:{type:Object,default:()=>({})},newsStatus:{type:Object,default:()=>({})},newsItems:{type:Array,default:()=>[]},headerLifted:{type:Boolean,default:!1}},emits:["pick-symbol","pick-marker","ask-ai","update-thumb","update-config","toggle-watchlist"],setup(t,{emit:n,expose:p}){let s=x(null),k=x(null),i=x(560),P=x(320),z=null,W=x(!1),_=x(t.config&&t.config.secid||"0.399300"),F=x(t.config&&t.config.secidName||""),Y=x(t.config&&t.config.interval||"1d"),U=x(Number(t.config?.limit)||140),B=x(t.config?.overlays?!!t.config.overlays.boll:!!t.config?.showBoll),G=x(t.config?.redline??""),D=x(t.config?.redlineLabel||"\u9884\u8B66\u7EBF"),H=x(t.config&&t.config.group||(t.config&&t.config.secids?"custom":"global_idx")),Q=x(Number(t.config?.rebasedLimit)||90),w=x(Le(t.config&&(t.config.customSymbols||t.config.secids))),$=x(t.config&&t.config.preset||"gold_oil"),K=x(t.config&&t.config.secid_a||"101.GC00Y"),r=x(t.config&&t.config.name_a||""),h=x(t.config&&t.config.secid_b||"112.B00Y"),J=x(t.config&&t.config.name_b||""),V=x(t.config&&t.config.op||"ratio"),I=x(t.config&&t.config.factor_pack||"oversold_reversal"),u=x(t.config&&t.config.corrGroup||"macro_core"),T=x(Number(t.config?.corrLimit)||60),f=x(Number(t.config?.riskLimit)||240),m=x(t.config&&t.config.styleView||"radar"),E=x("all"),X=x(t.config&&t.config.defaultFilter||"all"),de=x(t.config&&t.config.sensitivity||"standard"),ne=x("");function ce(e){let a=String(e||"");ne.value=ne.value===a?"":a}let re=x(t.config&&t.config.chokeMode||"split"),b=x(t.config&&t.config.catalystFilter||"all"),L=x(t.config&&t.config.range||"2y"),j=nt(null),ye=0,ge=N(()=>new Set((t.watchlist||[]).map(e=>e.secid))),le=N(()=>{let e=t.config&&t.config.overlays||{};return{ma5:e.ma5!==!1,ma10:!!e.ma10,ma20:e.ma20!==!1,ma60:!!e.ma60,ema12:!!e.ema12,ema26:!!e.ema26,boll:e.boll!==void 0?!!e.boll:B.value,vol:e.vol!==!1,macd:!!e.macd,rsi:!!e.rsi}}),c=N(()=>{let e=t.config&&t.config.poolMode||"default";return e==="watchlist"?(t.watchlist||[]).map(a=>a.secid).filter(Boolean).join(","):e==="custom"?Le(t.config&&(t.config.barcodeSymbols||t.config.secids)).map(a=>a.secid).join(","):""});function y(e){n("update-config",e)}function O(e){!e||!e.secid||(_.value=e.secid,F.value=e.name||e.symbol||e.secid,y({secid:_.value,secidName:F.value}))}function oe(e){Y.value=e,y({interval:e})}function ee(){B.value=!B.value,y({showBoll:B.value,overlays:{...le.value,boll:B.value}})}function he(e){let a=!!le.value[e];y({overlays:{...le.value,[e]:!a}})}function Ze(){clearTimeout(ye),ye=setTimeout(()=>{y({redline:G.value,redlineLabel:D.value})},360)}function Gt(e){H.value=e,e==="custom"?(w.value.length||(w.value=Le(_e[0].secids)),y({group:"custom",secids:w.value.map(a=>a.secid).join(","),customSymbols:w.value.slice()})):y({group:e,secids:""})}function Ht(e){if(!(!e||!e.secid)&&!w.value.some(a=>a.secid===e.secid)){if(w.value.length>=6){ae.info("\u6700\u591A\u540C\u65F6\u5BF9\u6BD4 6 \u53EA\u6807\u7684");return}w.value=[...w.value,{secid:e.secid,name:e.name||e.symbol||e.secid}],H.value="custom",y({group:"custom",secids:w.value.map(a=>a.secid).join(","),customSymbols:w.value.slice()})}}function jt(e){if(w.value.length<=2){ae.info("\u81F3\u5C11\u4FDD\u7559 2 \u53EA\u5BF9\u6BD4\u6807\u7684");return}let a=w.value.findIndex(S=>S.secid===e);if(a<0)return;let o=w.value[a];w.value=w.value.filter(S=>S.secid!==e),y({group:"custom",secids:w.value.map(S=>S.secid).join(","),customSymbols:w.value.slice()}),Ce({message:`\u5BF9\u6BD4\u6807\u7684\u300C${Ae(o.name||e)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){if(w.value.some(M=>M.secid===o.secid))return;let S=w.value.slice();S.splice(Math.min(a,S.length),0,o),w.value=S,y({group:"custom",secids:S.map(M=>M.secid).join(","),customSymbols:S.slice()})}})}function Vt(e){$.value=e,y({preset:e,secid_a:K.value,name_a:r.value,secid_b:h.value,name_b:J.value,op:V.value})}function Yt(e){!e||!e.secid||(K.value=e.secid,r.value=e.name||e.symbol||e.secid,$.value="custom",y({preset:"custom",secid_a:K.value,name_a:r.value,secid_b:h.value,name_b:J.value,op:V.value}))}function Ut(e){!e||!e.secid||(h.value=e.secid,J.value=e.name||e.symbol||e.secid,$.value="custom",y({preset:"custom",secid_a:K.value,name_a:r.value,secid_b:h.value,name_b:J.value,op:V.value}))}function Kt(){V.value=V.value==="ratio"?"spread":"ratio",$.value="custom",y({preset:"custom",secid_a:K.value,name_a:r.value,secid_b:h.value,name_b:J.value,op:V.value})}function Jt(e){L.value=e,y({range:e})}function Zt(e){I.value=e,y({factor_pack:e})}function Xt(e){Q.value=e,y({rebasedLimit:e})}function Qt(e){u.value=e,y({corrGroup:e})}function ea(e){T.value=e,y({corrLimit:e})}function ta(e){f.value=e,y({riskLimit:e})}function aa(){let e=(t.config&&t.config.fitMode)==="raw"?"auto":"raw";y({fitMode:e})}function ia(){let e=Lt();if(!e){ae.info("\u5F53\u524D\u56FE\u8868\u5C1A\u5728\u6E32\u67D3\u4E2D");return}let a=document.createElement("a");a.href=e,a.download=(ie.value&&ie.value.title||"o2-chart")+".png",a.click()}let wt={divergence_radar:6e5,macro_clock:3e5,style_factor:3e5,corr_matrix:3e5,percentile_barcode:3e5,risk_drawdown:3e5,formula_spread:3e5,ust_spread_dual:18e5,analog_finder:3e5,event_study:3e5,rebased_compare:18e4,pro_kline:6e4},Xe=!1;function Qe(e=!1){let a=t.type;if(a==="pro_kline")return"/api/market/kline?"+new URLSearchParams({secid:_.value,interval:Y.value,limit:String(U.value||140),name:F.value||""}).toString();if(a==="rebased_compare"){let o="";return H.value==="custom"&&w.value.length?o=w.value.map(M=>M.secid).join(","):o=(_e.find(M=>M.id===H.value)||_e[0]).secids,`/api/market/quant?action=rebased&limit=${Number(Q.value)||90}&secids=`+encodeURIComponent(o)}if(a==="ust_spread_dual"){if(!d||!d.ok||!Array.isArray(d.dates)||!d.dates.length)return null;let o=cfg.showY10!==!1&&!!d.has_y10,S=cfg.zeroLine!==!1,M=cfg.areaFill!==!1,l=R("10Y Yield","10Y\u6536\u76CA\u7387"),g=["10Y-2Y"],A=[{name:"10Y-2Y",type:"line",data:d.s10_2y||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#ef4444"},areaStyle:M?{color:"rgba(239,68,68,0.08)"}:void 0,markLine:S?{silent:!0,symbol:"none",lineStyle:{color:"#94a3b8",type:"dashed",width:1},label:{formatter:"0",fontSize:10},data:[{yAxis:0}]}:void 0}];return d.has_3m&&(g.push("10Y-3M"),A.push({name:"10Y-3M",type:"line",data:d.s10_3m||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#3b82f6"}})),o&&(g.push(l),A.push({name:l,type:"line",yAxisIndex:1,data:d.y10||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:1.4,color:"#94a3b8",type:"dotted"}})),{tooltip:{trigger:"axis"},legend:{data:g,right:12,top:2,itemWidth:14,itemHeight:8,textStyle:{fontSize:10.5}},grid:{containLabel:!0,left:12,right:o?12:16,top:28,bottom:20},xAxis:{type:"category",data:d.dates,axisLabel:{fontSize:10,hideOverlap:!0}},yAxis:o?[{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:v=>(v>0?"+":"")+Number(v).toFixed(1)}},{type:"value",scale:!0,splitLine:{show:!1},axisLabel:{fontSize:10,formatter:v=>Number(v).toFixed(1)+"%"}}]:{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:v=>(v>0?"+":"")+Number(v).toFixed(1)}},series:A}}if(a==="formula_spread")return $.value==="custom"?"/api/market/quant?"+new URLSearchParams({action:"formula",preset:"custom",secid_a:K.value,secid_b:h.value,op:V.value}).toString():"/api/market/quant?action=formula&preset="+encodeURIComponent($.value);if(a==="percentile_barcode"){let o=c.value;return o?"/api/market/quant?action=barcode&secids="+encodeURIComponent(o):"/api/market/quant?action=barcode"}if(a==="analog_finder")return"/api/market/quant?action=analog&secid="+encodeURIComponent(_.value);if(a==="event_study")return`/api/market/quant?action=factors&secid=${encodeURIComponent(_.value)}&factor_pack=${encodeURIComponent(I.value)}`;if(a==="divergence_radar"){let o=new URLSearchParams({action:"divergence",sensitivity:de.value||"standard"});return e===!0&&o.set("force","1"),"/api/market/quant?"+o.toString()}if(a==="macro_clock")return"/api/market/quant?action=macro_regime";if(a==="corr_matrix"){let o=new URLSearchParams({action:"correlation",group:u.value,limit:String(T.value||60)});if(u.value==="watchlist"){let S=(t.watchlist||[]).map(M=>M.secid).filter(Boolean).slice(0,7).join(",");S&&o.set("secids",S)}return"/api/market/quant?"+o.toString()}if(a==="risk_drawdown")return`/api/market/quant?action=risk_metrics&secid=${encodeURIComponent(_.value)}&limit=${f.value||240}`;if(a==="style_factor")return"/api/market/quant?action=style_rotation";if(a==="ust_spread_dual"){let o=new URLSearchParams({action:"ust_spreads",range:L.value||"2y"});return e===!0&&o.set("force","1"),"/api/market/quant?"+o.toString()}return""}async function sa(e,a,o=18e4){let S=Date.now(),M=Xe,l=a||e;if(!M){let A=Se.get(l);if(A&&S-A.ts<o)return A.data;if(Ye.has(l))return Ye.get(l)}let g=fetch(e).then(A=>A.json()).then(A=>{if(A&&A.ok!==!1){if(Se.size>=80){let v=Se.keys().next().value;v!==void 0&&Se.delete(v)}Se.set(l,{ts:Date.now(),data:A})}return A}).finally(()=>{Ye.delete(l)});return M||Ye.set(l,g),g}let la=new Set(["capital_flow","rotation_quadrant","chokepoint_watch","custom_echarts","market_breadth","commodity_dashboard","rate_spread_watch","intel_catalyst"]),et=Qe(!1);et&&Se.has(et)&&(j.value=Se.get(et).data);async function Ie(e=!1){let a=t.type;if(la.has(a))return;let o=e===!0,S=Qe(!1),M=Qe(o);if(!M)return;let l=wt[a]||18e4,g=Se.get(S);if(g&&g.data&&(j.value=g.data,!o&&Date.now()-g.ts<l)){W.value=!1;return}W.value=!0,Xe=o;try{let A=await sa(M,S,l);A&&(j.value=A)}catch{}finally{Xe=!1,W.value=!1}}let Ne=0,tt=0;Be(()=>{if(Ie(!1),t.type==="divergence_radar"||t.type==="macro_clock"){let e=wt[t.type]||3e5;tt=setInterval(()=>{typeof document<"u"&&document.hidden||s.value&&s.value.offsetParent===null||Ie(!1)},e)}s.value&&typeof ResizeObserver<"u"&&(z=new ResizeObserver(e=>{let a=e[0]&&e[0].contentRect;if(!a||a.width<=0||a.height<=0)return;let o=Math.round(a.width),S=Math.round(a.height);o===i.value&&S===P.value||(Ne&&cancelAnimationFrame(Ne),Ne=requestAnimationFrame(()=>{Ne=0,i.value=o,P.value=S}))}),z.observe(s.value))}),Te(()=>{clearTimeout(ye),tt&&clearInterval(tt),Ne&&cancelAnimationFrame(Ne),z&&z.disconnect()});let oa=N(()=>(H.value==="custom"?w.value.map(e=>e.secid).join(","):H.value)+":"+Q.value),na=N(()=>u.value+":"+T.value+":"+(u.value==="watchlist"?(t.watchlist||[]).map(e=>e.secid).join(","):""));be(()=>[t.type,_.value,Y.value,U.value,oa.value,$.value,K.value,h.value,V.value,I.value,c.value,na.value,f.value,de.value,L.value],Ie),be(()=>{let e=t.config;return e?[e.secid,e.secidName,e.interval,e.limit,e.rebasedLimit,e.overlays&&e.overlays.boll,e.showBoll,e.preset,e.secid_a,e.name_a,e.secid_b,e.name_b,e.op,e.factor_pack,e.corrGroup,e.corrLimit,e.riskLimit,e.styleView,e.sensitivity,e.defaultFilter,e.chokeMode,e.catalystFilter,e.range,e.redline,e.redlineLabel,e.group,e.customSymbols,e.secids].join("|"):""},()=>{let e=t.config;if(e){if(e.secid&&e.secid!==_.value&&(_.value=e.secid),e.secidName!==void 0&&e.secidName!==F.value&&(F.value=e.secidName),e.interval&&e.interval!==Y.value&&(Y.value=e.interval),e.limit&&Number(e.limit)!==U.value&&(U.value=Number(e.limit)),e.rebasedLimit&&Number(e.rebasedLimit)!==Q.value&&(Q.value=Number(e.rebasedLimit)),e.overlays&&e.overlays.boll!==void 0&&e.overlays.boll!==B.value?B.value=!!e.overlays.boll:e.showBoll!==void 0&&e.showBoll!==B.value&&(B.value=e.showBoll),e.preset&&e.preset!==$.value&&($.value=e.preset),e.secid_a&&e.secid_a!==K.value&&(K.value=e.secid_a),e.name_a!==void 0&&e.name_a!==r.value&&(r.value=e.name_a),e.secid_b&&e.secid_b!==h.value&&(h.value=e.secid_b),e.name_b!==void 0&&e.name_b!==J.value&&(J.value=e.name_b),e.op&&e.op!==V.value&&(V.value=e.op),e.factor_pack&&e.factor_pack!==I.value&&(I.value=e.factor_pack),e.corrGroup&&e.corrGroup!==u.value&&(u.value=e.corrGroup),e.corrLimit&&Number(e.corrLimit)!==T.value&&(T.value=Number(e.corrLimit)),e.riskLimit&&Number(e.riskLimit)!==f.value&&(f.value=Number(e.riskLimit)),e.styleView&&e.styleView!==m.value&&(m.value=e.styleView),e.sensitivity&&e.sensitivity!==de.value&&(de.value=e.sensitivity),e.defaultFilter&&e.defaultFilter!==X.value&&(X.value=e.defaultFilter),e.chokeMode&&e.chokeMode!==re.value&&(re.value=e.chokeMode),e.catalystFilter&&e.catalystFilter!==b.value&&(b.value=e.catalystFilter),e.range&&e.range!==L.value&&(L.value=e.range),e.redline!==void 0&&e.redline!==G.value&&(G.value=e.redline),e.redlineLabel&&e.redlineLabel!==D.value&&(D.value=e.redlineLabel),e.group&&e.group!==H.value&&(H.value=e.group,e.group==="custom"&&!w.value.length)){let a=_e.find(o=>o.id==="global_idx")||_e[0];w.value=Le(a.secids)}if(e.customSymbols||e.secids){let a=Le(e.customSymbols||e.secids);a.length&&a.map(o=>o.secid).join(",")!==w.value.map(o=>o.secid).join(",")&&(w.value=a)}}});let ie=N(()=>{let e=t.config&&t.config.customWidgetId;return e&&(t.customWidgets||[]).find(a=>a.id===e)||null}),Ge=nt(null),He=x(0),Oe=x(""),je=x(!1),De=0,we=N(()=>t.config&&t.config.code||ie.value&&ie.value.spec&&ie.value.spec.code||""),ra=N(()=>t.config&&t.config.params||ie.value&&ie.value.spec&&ie.value.spec.params||{}),Ve=N(()=>t.config&&t.config.refreshPolicy||ie.value&&ie.value.spec&&ie.value.spec.refreshPolicy||(we.value?"daily":"manual")),xt=N(()=>{let e=Number(t.config&&t.config.lastRunAt||0),a=Number(ie.value&&ie.value.spec&&ie.value.spec.lastRunAt||0);return Math.max(He.value||0,e,a)}),ca=N(()=>Oe.value||t.config&&t.config.lastError||ie.value&&ie.value.spec&&ie.value.spec.lastError||""),da=N(()=>we.value?Ot(xt.value):"");async function at(e=!1){if(!(t.type!=="custom_echarts"||!we.value||je.value)){je.value=!0,Oe.value="";try{let a=await fetch("/api/widgets/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:t.config&&t.config.customWidgetId||"",code:we.value,params:ra.value||{},refreshPolicy:Ve.value})}).then(o=>o.json());if(a&&a.ok&&a.option)Ge.value=a.option,He.value=Number(a.lastRunAt)||Math.floor(Date.now()/1e3),Oe.value="",y({option:a.option,lastRunAt:He.value,lastError:""}),e&&ae.success(`\u6570\u636E\u5DF2\u5237\u65B0\uFF08${a.elapsedMs||0}ms\uFF09`);else{let o=a&&a.error||"\u6570\u636E\u5237\u65B0\u5931\u8D25";Oe.value=o,e&&ae.error(o)}}catch(a){Oe.value=String(a),e&&ae.error("\u6570\u636E\u5237\u65B0\u5931\u8D25\uFF1A"+String(a))}finally{je.value=!1}}}let it=At();function st(){if(t.type!=="custom_echarts"||!we.value||typeof document<"u"&&document.visibilityState==="hidden")return;let e=it&&it.proxy&&it.proxy.$el;e&&e.nodeType===1&&e.offsetParent===null||zt(Ve.value,xt.value)&&at(!1)}function kt(){if(De&&(clearInterval(De),De=0),t.type!=="custom_echarts"||!we.value)return;let e=Ve.value;if(!e||e==="manual")return;De=setInterval(st,e==="1m"?15e3:e==="5m"?3e4:6e4)}function St(){typeof document<"u"&&document.visibilityState==="visible"&&st()}be([we,Ve],()=>{kt()}),Be(()=>{t.type==="custom_echarts"&&we.value&&(st(),kt()),typeof document<"u"&&document.addEventListener("visibilitychange",St)}),Te(()=>{De&&clearInterval(De),typeof document<"u"&&document.removeEventListener("visibilitychange",St)});let ua=N(()=>t.config&&t.config.description||ie.value&&ie.value.description||""),fa=N(()=>{let e=(j.value&&j.value.items||[]).slice();E.value==="hot"?e=e.filter(o=>o.percentile>=75):E.value==="ice"&&(e=e.filter(o=>o.percentile<=25));let a=t.config&&t.config.sortOrder||"desc";return e.sort((o,S)=>a==="asc"?o.percentile-S.percentile:S.percentile-o.percentile),e}),pa=N(()=>{let e=j.value;if(t.type!=="pro_kline"||!e||!Array.isArray(e.bars)||!e.bars.length)return null;let a=e.indicators&&e.indicators.rsi14||[],o=a.length?Number(a[a.length-1].value):null,S="\u4E2D\u6027",M="info";return o!=null&&(o>=70?(S=`RSI ${o.toFixed(0)} \u8D85\u4E70`,M="high"):o<=30?(S=`RSI ${o.toFixed(0)} \u8D85\u5356`,M="ok"):(S=`RSI ${o.toFixed(0)}`,M="info")),{price:e.price,pct:e.pct,state:S,stateCls:M}}),ma=N(()=>qt({...t.config||{},redline:G.value,redlineLabel:D.value})),va=N(()=>{let e=j.value;if(t.type!=="rebased_compare"||!e||!Array.isArray(e.series)||!e.series.length)return null;let a=e.series.slice().sort((M,l)=>(l.latest_pct||0)-(M.latest_pct||0)),o=a[0],S=a[a.length-1];return{leader:o,laggard:S,spread:Number(((o.latest_pct||0)-(S.latest_pct||0)).toFixed(1))}}),ha=N(()=>{let e=j.value;if(t.type!=="analog_finder"||!e||!Array.isArray(e.analogs)||!e.analogs.length)return null;let a=e.analogs.map(M=>Number(M.forward_20d_pct)||0),o=a.reduce((M,l)=>M+l,0)/a.length,S=a.filter(M=>M>0).length;return{avg:Number(o.toFixed(2)),upCnt:S,total:a.length,top:e.analogs[0]}}),ba=N(()=>{let e=t.sectors||[];if(!e.length)return null;let a=0,o=0;for(let S of e){let M=(Number(S.net_inflow)||0)/1e8;M>=0?a+=M:o+=M}return{net:Number((a+o).toFixed(1)),pos:Number(a.toFixed(1)),neg:Number(o.toFixed(1))}}),ya=N(()=>{let e=t.sectors||[],a={lead:0,lurk:0,trap:0,weak:0};for(let o of e){let S=Number(o.pct)||0,M=Number(o.net_inflow)||0;S>=0&&M>=0?a.lead++:S<0&&M>=0?a.lurk++:S>=0&&M<0?a.trap++:a.weak++}return a}),ga=N(()=>{let e=j.value;if(!e||!e.ok||e.risk_score===void 0||e.risk_score===null)return null;let a=e.turbulence||{},o=e.absorption||{};return{score:Number(e.risk_score),regime:e.regime||"\u5E73\u9759\u5E38\u6001",regimeLevel:e.regime_level||"ok",turbPct:a.ok?Math.round(Number(a.pct||0)):null,turbVal:a.ok?Number(a.value_5d||0).toFixed(2):"",arPct:o.ok?Math.round(Number(o.ar_pct||0)):null,arShift:o.ok?Number(o.shift_z||0):0,asOf:e.as_of||"",sectorStale:!!e.sector_stale,showMeter:!(t.config&&t.config.showMeter===!1)}}),wa=N(()=>{let e=j.value&&j.value.alerts||[];return X.value==="all"?e:X.value==="struct"?e.filter(a=>a.layer==="struct"||/宏观|跨资产|结构/.test(a.tag||"")):X.value==="intraday"?e.filter(a=>a.layer==="intraday"):X.value==="warn"?e.filter(a=>a.level==="high"||a.level==="warn"||/诱多|背离/.test(a.tag||"")):e}),xa=N(()=>(j.value&&j.value.alerts||[]).filter(a=>a.level==="high"||a.level==="warn").length),_t=N(()=>{let e=Me.isCn,a=t.sectors||[],o=a.filter(fe=>(Number(fe.pct)||0)>0).length,S=a.filter(fe=>(Number(fe.pct)||0)<0).length,M=a.length-o-S,l=Math.max(1,a.length),g=Math.round(o/l*100),A=a.filter(fe=>(Number(fe.net_inflow)||0)>0).length,v=a.length?Number((a.reduce((fe,Ta)=>fe+(Number(Ta.pct)||0),0)/a.length).toFixed(2)):0,q=a.map(fe=>Number(fe.pct)||0),C=q.length?Math.max(...q):0,Z=q.length?Math.min(...q):0,se=[{lbl:"<-2%",cnt:0,col:e?"#047857":"#b91c1c"},{lbl:"-2~-1",cnt:0,col:e?"#10b981":"#ef4444"},{lbl:"-1~0",cnt:0,col:e?"#34d399":"#f87171"},{lbl:"0~1",cnt:0,col:e?"#fb7185":"#34d399"},{lbl:"1~2",cnt:0,col:e?"#e11d48":"#10b981"},{lbl:">2%",cnt:0,col:e?"#be123c":"#059669"}];for(let fe of q)fe<-2?se[0].cnt++:fe<-1?se[1].cnt++:fe<0?se[2].cnt++:fe<1?se[3].cnt++:fe<2?se[4].cnt++:se[5].cnt++;let We=R("Balanced","\u5747\u8861\u9707\u8361"),Ee="#007aff";return g>=75?(We=R("Broad Rally","\u666E\u6DA8\u8FC7\u70ED"),Ee=Me.upHex):g>=58?(We=R("Bull-Led","\u591A\u5934\u4E3B\u5BFC"),Ee=Me.upHex):g<=20?(We=R("Oversold","\u60C5\u7EEA\u51B0\u70B9"),Ee=Me.downHex):g<=40&&(We=R("Defensive","\u5F31\u52BF\u9632\u5FA1"),Ee="#f59e0b"),{total:a.length,up:o,down:S,flat:M,upPct:g,inflowUp:A,avgPct:v,dispersion:Number((C-Z).toFixed(2)),buckets:se,temp:We,tempColor:Ee}}),ka=N(()=>{let e=t.overview&&t.overview.panels||[],a=l=>e.find(g=>g.id===l)?.items||[],o=a("commodities").map(l=>({...l,grp:/金|银/.test(l.name||"")?R("Precious","\u8D35\u91D1\u5C5E"):/油|气/.test(l.name||"")?R("Energy","\u80FD\u6E90"):R("Metals","\u5DE5\u4E1A")})),S=a("forex").filter(l=>/美元|人民币|日元/.test(l.name||"")||/UDI|USDCNH/.test(l.secid||"")).slice(0,2).map(l=>({...l,grp:R("FX","\u6C47\u7387")})),M=a("cn_logistics").filter(l=>/海控|顺丰|招轮|港/.test(l.name||"")).slice(0,2).map(l=>({...l,grp:R("Shipping","\u822A\u8FD0\u7269\u6D41")}));return[...o,...M,...S]}),Sa=N(()=>{let e=t.macro&&t.macro.treasury&&t.macro.treasury.rates||[],a=te=>{let ke=e.find(ze=>te.test(String(ze.label||"")+" "+String(ze.tenor||"")));return ke&&ke.rate!=null?Number(ke.rate):null},o=a(/10[\s-]?Year|10Y/i),S=a(/2[\s-]?Year|2Y/i),M=a(/3[\s-]?Month|3M|1[\s-]?Month/i),l=a(/30[\s-]?Year|30Y/i),g=o!=null&&S!=null?Math.round((o-S)*100):null,A=o!=null&&M!=null?Math.round((o-M)*100):null,v=R("No Spread","\u6682\u65E0\u5229\u5DEE"),q="info";g!=null&&(g<0?(v=R("Inverted","\u66F2\u7EBF\u5012\u6302"),q="high"):g<25?(v=R("Flat","\u66F2\u7EBF\u5E73\u5766"),q="warn"):(v=R("Steep","\u6B63\u5E38\u9661\u5CED"),q="ok"));let C=t.overview&&t.overview.panels||[],Z=(C.find(te=>te.id==="forex")?.items||[]).slice(0,4),ue=(C.find(te=>te.id==="etf_bonds")?.items||[]).filter(te=>/债|TLT|国债/.test((te.name||"")+(te.symbol||""))).slice(0,3);return{r10:o,r2:S,r3m:M,r30:l,s10_2:g,s10_3m:A,curveState:v,curveCls:q,fxItems:Z,bondItems:ue}}),_a=N(()=>{let e=(t.newsItems||[]).slice(),a=e;b.value==="bullish"?a=e.filter(l=>l.sentiment==="bullish"):b.value==="bearish"?a=e.filter(l=>l.sentiment==="bearish"):b.value==="high"&&(a=e.filter(l=>(Number(l.impact_score)||0)>=65||l.sentiment!=="neutral")),a.sort((l,g)=>(Number(g.impact_score)||0)-(Number(l.impact_score)||0)||(Number(g.published_at)||0)-(Number(l.published_at)||0));let o=e.filter(l=>l.sentiment==="bullish").length,S=e.filter(l=>l.sentiment==="bearish").length,M=Math.max(1,o+S);return{rows:a.slice(0,Number(t.config?.limit)||14),bull:o,bear:S,bullPct:Math.round(o/M*100)}}),lt=N(()=>{let e=t.type,a=j.value,o=t.config||{},S=Me.upHex,M=Me.downHex;if(e==="custom_echarts"){let l=ie.value,g=l&&l.spec&&l.spec.option,A=o&&o.option,v=Number(l&&l.spec&&l.spec.lastRunAt||0),q=Number(o&&o.lastRunAt||0),C=Number(He.value||0);return Ge.value&&C>=v&&C>=q?Ge.value:g&&v>=q?g:A||g||Ge.value||null}if(e==="pro_kline")return null;if(e==="rebased_compare"){if(!a||!Array.isArray(a.series)||!a.series.length)return null;let l=t.theme==="dark",g=l?["#5a89d1","#30d158","#f59e0b","#f87171","#38bdf8","#94a3b8"]:["#4273bd","#16a34a","#d97706","#dc2626","#0891b2","#64748b"],A=o.smooth!==!1,v=o.zeroLine!==!1,q=!!o.areaFill;return{legend:{type:"scroll",top:4,left:8,right:8,itemWidth:12,itemHeight:3,textStyle:{fontSize:10.5}},grid:{left:10,right:14,top:30,bottom:18,containLabel:!0},xAxis:{type:"category",data:a.dates||[],axisLabel:{hideOverlap:!0,fontSize:10}},yAxis:{type:"value",axisLabel:{formatter:"{value}%",fontSize:10}},series:a.series.map((C,Z)=>({name:`${C.name} ${C.latest_pct>=0?"+":""}${C.latest_pct}%`,type:"line",smooth:A,showSymbol:!1,connectNulls:!0,lineStyle:{width:Z===0?2.1:1.7,color:g[Z%g.length]},itemStyle:{color:g[Z%g.length]},areaStyle:q?{opacity:.06}:void 0,markLine:Z===0&&v?{symbol:"none",silent:!0,lineStyle:{color:l?"rgba(255,255,255,0.18)":"rgba(15,23,42,0.18)",type:"dashed",width:1},label:{show:!1},data:[{yAxis:0}]}:void 0,data:C.values}))}}if(e==="ust_spread_dual"){if(!a||!a.ok||!Array.isArray(a.dates)||!a.dates.length)return null;let l=o.showY10!==!1&&!!a.has_y10,g=o.zeroLine!==!1,A=o.areaFill!==!1,v=R("10Y Yield","10Y\u6536\u76CA\u7387"),q=["10Y-2Y"],C=[{name:"10Y-2Y",type:"line",data:a.s10_2y||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#ef4444"},areaStyle:A?{color:"rgba(239,68,68,0.08)"}:void 0,markLine:g?{silent:!0,symbol:"none",lineStyle:{color:"#94a3b8",type:"dashed",width:1},label:{formatter:"0",fontSize:10},data:[{yAxis:0}]}:void 0}];return a.has_3m&&(q.push("10Y-3M"),C.push({name:"10Y-3M",type:"line",data:a.s10_3m||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#3b82f6"}})),l&&(q.push(v),C.push({name:v,type:"line",yAxisIndex:1,data:a.y10||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:1.4,color:"#94a3b8",type:"dotted"}})),{tooltip:{trigger:"axis"},legend:{data:q,right:12,top:2,itemWidth:14,itemHeight:8,textStyle:{fontSize:10.5}},grid:{containLabel:!0,left:12,right:l?12:16,top:28,bottom:20},xAxis:{type:"category",data:a.dates,axisLabel:{fontSize:10,hideOverlap:!0}},yAxis:l?[{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:Z=>(Z>0?"+":"")+Number(Z).toFixed(1)}},{type:"value",scale:!0,splitLine:{show:!1},axisLabel:{fontSize:10,formatter:Z=>Number(Z).toFixed(1)+"%"}}]:{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:Z=>(Z>0?"+":"")+Number(Z).toFixed(1)}},series:C}}if(e==="formula_spread"){if(!a||!a.ok||!Array.isArray(a.values)||!a.values.length)return null;let l=t.theme==="dark",g=l?"#5a89d1":"#4273bd",A=$.value==="custom"?`${r.value||K.value} ${V.value==="ratio"?"/":"-"} ${J.value||h.value}`:a.title,v=[];return o.showSigma2!==!1&&v.push({yAxis:a.up2,lineStyle:{color:"rgba(220,38,38,0.55)",type:"dashed",width:1},label:{formatter:"+2\u03C3",color:l?"#f87171":"#dc2626",fontSize:9.5,distance:3}},{yAxis:a.dn2,lineStyle:{color:"rgba(22,163,74,0.55)",type:"dashed",width:1},label:{formatter:"-2\u03C3",color:l?"#4ade80":"#16a34a",fontSize:9.5,distance:3}}),o.showSigma1!==!1&&v.push({yAxis:a.up1,lineStyle:{color:"rgba(217,119,6,0.45)",type:"dotted",width:1},label:{formatter:"+1\u03C3",color:l?"#fbbf24":"#d97706",fontSize:9.5,distance:3}},{yAxis:a.dn1,lineStyle:{color:l?"rgba(90,137,209,0.45)":"rgba(66,115,189,0.45)",type:"dotted",width:1},label:{formatter:"-1\u03C3",color:g,fontSize:9.5,distance:3}}),o.showMean!==!1&&v.push({yAxis:a.mean,lineStyle:{color:l?"rgba(255,255,255,0.22)":"rgba(15,23,42,0.22)",type:"dashed",width:1},label:{formatter:R("Mean","\u5747\u503C"),color:"#8e8e93",fontSize:9.5,distance:3}}),{grid:{left:10,right:44,top:16,bottom:18,containLabel:!0},xAxis:{type:"category",data:a.dates,axisLabel:{hideOverlap:!0,fontSize:10}},yAxis:{type:"value",scale:!0,axisLabel:{formatter:Ya,fontSize:10}},series:[{name:A,type:"line",smooth:!0,showSymbol:!1,data:a.values,lineStyle:{width:2.1,color:g},itemStyle:{color:g},areaStyle:o.areaFill!==!1?{color:{type:"linear",x:0,y:0,x2:0,y2:1,colorStops:[{offset:0,color:l?"rgba(90,137,209,0.18)":"rgba(66,115,189,0.14)"},{offset:1,color:l?"rgba(90,137,209,0.00)":"rgba(66,115,189,0.00)"}]}}:void 0,markLine:v.length?{symbol:"none",silent:!0,data:v}:void 0}]}}if(e==="capital_flow"){let l=(t.sectors||[]).slice();if(!l.length)return null;l.sort((C,Z)=>(Number(Z.net_inflow)||0)-(Number(C.net_inflow)||0));let A=Number(o.topN)||0||(P.value<210?4:P.value<265?5:7),v=o.flowMode||"both",q=v==="in"?l.slice(0,A).reverse():v==="out"?l.slice(-A):[...l.slice(-A),...l.slice(0,A)];return{tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:8,right:18,top:10,bottom:20,containLabel:!0},xAxis:{type:"value",axisLabel:{formatter:pe.value?"{value}B":"{value}\u4EBF",hideOverlap:!0}},yAxis:{type:"category",data:q.map(C=>pe.value?xe(C.name):C.name),axisLabel:{interval:0,fontSize:10,formatter:C=>String(C).length>(pe.value?12:6)?String(C).slice(0,pe.value?12:6)+"\u2026":C}},series:[{name:R("Net Flow","\u4E3B\u529B\u51C0\u6D41\u5165"),type:"bar",barMaxWidth:14,data:q.map(C=>{let Z=Number(((Number(C.net_inflow)||0)/1e8).toFixed(2));return{value:Z,itemStyle:{color:Z>=0?S:M,borderRadius:Z>=0?[0,3,3,0]:[3,0,0,3]}}})}]}}if(e==="rotation_quadrant"){let l=t.sectors||[];if(!l.length)return null;let g=l.map(C=>{let Z=Number(C.pct)||0,ue=Number(((Number(C.net_inflow)||0)/1e8).toFixed(2)),te=Math.max(1,Number(C.mkt_cap)||1);return{name:pe.value?xe(C.name):C.name,value:[Z,ue,te],itemStyle:{color:Z>=0&&ue>=0?S:Z<0&&ue>=0?"#007aff":Z>=0&&ue<0?"#f59e0b":M,opacity:.85}}}),A=g.map(C=>C.value[2]),v=Math.max(...A,1),q=t.theme==="dark"?"rgba(148,163,184,0.34)":"rgba(71,85,105,0.38)";return{tooltip:{trigger:"item",formatter:C=>pe.value?`<b>${C.data.name}</b><br/>Chg: ${C.data.value[0]>=0?"+":""}${C.data.value[0]}%<br/>Net Flow: ${C.data.value[1]>=0?"+":""}${C.data.value[1]}00M`:`<b>${C.data.name}</b><br/>\u6DA8\u8DCC\u5E45: ${C.data.value[0]>=0?"+":""}${C.data.value[0]}%<br/>\u4E3B\u529B\u51C0\u6D41: ${C.data.value[1]>=0?"+":""}${C.data.value[1]}\u4EBF`},graphic:i.value>=280?[{type:"text",right:20,top:24,silent:!0,style:{text:R("Leaders","\u9886\u6DA8\u4E3B\u7EBF"),fill:S,opacity:.55,font:"600 10px sans-serif"}},{type:"text",left:54,top:24,silent:!0,style:{text:R("Accumulating","\u5DE6\u4FA7\u6F5C\u4F0F"),fill:"#007aff",opacity:.55,font:"600 10px sans-serif"}},{type:"text",right:20,bottom:34,silent:!0,style:{text:R("Divergence","\u91CF\u4EF7\u80CC\u79BB"),fill:"#f59e0b",opacity:.55,font:"600 10px sans-serif"}},{type:"text",left:54,bottom:34,silent:!0,style:{text:R("Laggards","\u5F31\u52BF\u51FA\u6E05"),fill:q,font:"600 10px sans-serif"}}]:void 0,grid:{left:10,right:16,top:22,bottom:28,containLabel:!0},xAxis:{type:"value",name:i.value>=300?R("Chg%","\u6DA8\u8DCC%"):"",nameLocation:"middle",nameGap:18,splitLine:{show:!0},axisLabel:{formatter:"{value}%",hideOverlap:!0}},yAxis:{type:"value",name:i.value>=300?R("Flow (100M)","\u51C0\u6D41 \u4EBF"):"",nameGap:6,splitLine:{show:!0}},series:[{type:"scatter",data:g,symbolSize:C=>Math.max(8,Math.min(24,Math.sqrt(C[2]/v)*22)),label:{show:o.showLabels!==!1&&i.value>=260,formatter:C=>C.data.name,position:"top",fontSize:9.5,color:t.theme==="dark"?"#cbd5e1":"#334155"},labelLayout:o.hideOverlap!==!1?{hideOverlap:!0}:void 0,markLine:o.showAxes!==!1?{silent:!0,symbol:"none",lineStyle:{color:"#64748b",type:"dashed"},data:[{xAxis:0},{yAxis:0}]}:void 0}]}}if(e==="chokepoint_watch"){let l=(t.chokepoints||[]).slice();if(!l.length)return null;re.value==="total"&&l.sort((v,q)=>(Number(v.n_total)||0)-(Number(q.n_total)||0));let g=l.map(v=>String(v.portname||"").replace(" Strait","").replace(" Canal",""));return i.value<380||re.value==="total"?{legend:{show:re.value!=="total",type:"scroll",top:2,left:6,right:6},tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:8,right:16,top:re.value!=="total"?26:10,bottom:16,containLabel:!0},xAxis:{type:"value",axisLabel:{hideOverlap:!0}},yAxis:{type:"category",data:g,axisLabel:{interval:0,fontSize:9.5,formatter:v=>String(v).length>9?String(v).slice(0,9)+"\u2026":v}},series:re.value==="total"?[{name:R("Daily Vessels","\u65E5\u901A\u884C\u603B\u8258\u6B21"),type:"bar",barMaxWidth:14,data:l.map(v=>Number(v.n_total)||0),itemStyle:{color:"#007aff",borderRadius:[0,3,3,0]}}]:[{name:R("Container","\u96C6\u88C5\u7BB1\u8239"),type:"bar",stack:"ship",barMaxWidth:14,data:l.map(v=>Number(v.n_container)||0),itemStyle:{color:"#007aff"}},{name:R("Tanker","\u6CB9\u8F6E"),type:"bar",stack:"ship",barMaxWidth:14,data:l.map(v=>Number(v.n_tanker)||0),itemStyle:{color:"#f59e0b",borderRadius:[0,3,3,0]}}]}:{legend:{type:"scroll",top:2,left:6,right:6},tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:10,right:14,top:28,bottom:8,containLabel:!0},xAxis:{type:"category",data:g,axisLabel:{rotate:20,interval:0,fontSize:9.5}},yAxis:{type:"value",name:R("Vessels","\u8258\u6B21"),nameGap:6},series:[{name:R("Container","\u96C6\u88C5\u7BB1\u8239"),type:"bar",data:l.map(v=>Number(v.n_container)||0),itemStyle:{color:"#007aff",borderRadius:[3,3,0,0]}},{name:R("Tanker","\u6CB9\u8F6E"),type:"bar",data:l.map(v=>Number(v.n_tanker)||0),itemStyle:{color:"#f59e0b",borderRadius:[3,3,0,0]}}]}}if(e==="analog_finder"){if(!a||!a.ok||!Array.isArray(a.labels))return null;let l=["#60a5fa","#34d399","#fbbf24"],g=Math.max(1,Math.min(3,Number(o.topN)||3)),A=[{name:`${pe.value?xe(a.name):a.name} ${R("Current","\u5F53\u524D\u8D70\u52BF")}`,type:"line",data:a.current,showSymbol:!1,lineStyle:{width:2.6,color:t.theme==="dark"?"#f8fafc":"#0f172a"},markLine:o.showDivider!==!1?{symbol:"none",silent:!0,data:[{xAxis:a.labels[a.window-1],lineStyle:{color:"#94a3b8",type:"dashed"},label:{formatter:R("Now","\u5F53\u524D"),fontSize:9.5,position:"insideEndTop"}}]}:void 0}];if(o.showAvg!==!1&&A.push({name:R("Mean Projection","\u5747\u503C\u63A8\u6F14"),type:"line",data:a.avg_projection,showSymbol:!1,lineStyle:{width:2.2,type:"dashed",color:"#007aff"}}),o.showSamples!==!1)for(let[v,q]of(a.analogs||[]).slice(0,g).entries())A.push({name:`${q.period.slice(0,7)} \xB7 ${q.similarity}%`,type:"line",data:q.path,showSymbol:!1,lineStyle:{width:1.2,type:"dotted",color:l[v%l.length],opacity:.72}});return{legend:{type:"scroll",top:2,left:6,right:6,textStyle:{fontSize:9.5}},grid:{left:10,right:14,top:30,bottom:20,containLabel:!0},xAxis:{type:"category",data:a.labels,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",axisLabel:{formatter:"{value}%"}},series:A}}if(e==="event_study"){if(!a||!a.ok||!Array.isArray(a.labels))return null;let l=a.labels.map(v=>String(v).replace(/[\(（].*?[\)）]/g,"")),g=[];o.showTriggerLine!==!1&&g.push({xAxis:"T0",lineStyle:{color:"#f59e0b",type:"dashed"},label:{formatter:R("Trigger","\u89E6\u53D1"),fontSize:9.5,position:"insideEndTop"}}),o.showZeroLine!==!1&&g.push({yAxis:0,lineStyle:{color:"#64748b",type:"dotted"}});let A=[{name:R("Avg Cum Return","\u5E73\u5747\u7D2F\u8BA1\u6536\u76CA"),type:"line",data:a.mean_curve,showSymbol:!1,lineStyle:{width:2.4,color:"#007aff"},areaStyle:{color:"rgba(0,122,255,0.11)"},markLine:g.length?{symbol:"none",silent:!0,data:g}:void 0}];return o.showBand!==!1&&(A.unshift({name:R("75th Pct","75%\u5206\u4F4D"),type:"line",data:a.p75_curve,showSymbol:!1,lineStyle:{width:1,type:"dashed",color:S}}),A.push({name:R("25th Pct","25%\u5206\u4F4D"),type:"line",data:a.p25_curve,showSymbol:!1,lineStyle:{width:1,type:"dashed",color:M}})),{legend:{type:"scroll",top:2,left:6,right:6,textStyle:{fontSize:10}},grid:{left:10,right:14,top:30,bottom:20,containLabel:!0},xAxis:{type:"category",data:l,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",axisLabel:{formatter:"{value}%"}},series:A}}if(e==="corr_matrix"){if(!a||!a.ok||!Array.isArray(a.names)||!Array.isArray(a.matrix))return null;let l=a.names.map(v=>pe.value?xe(v):v),g=l.map(v=>String(v).replace("COMEX ","").replace("COMEX","").replace("\u5E03\u4F26\u7279","").slice(0,i.value<340?pe.value?6:4:pe.value?8:6)),A=t.theme==="dark";return{tooltip:{trigger:"item",formatter:v=>{let q=v.data;return`<b>${l[q[0]]} \xD7 ${l[q[1]]}</b><br/>${R("Corr r","\u76F8\u5173\u7CFB\u6570 r")} = <b>${q[2]}</b>`}},grid:{left:6,right:10,top:8,bottom:8,containLabel:!0},xAxis:{type:"category",data:g,splitArea:{show:!1},axisLabel:{interval:0,rotate:i.value<380?28:0,fontSize:9.5}},yAxis:{type:"category",data:g,splitArea:{show:!1},axisLabel:{interval:0,fontSize:9.5}},visualMap:{show:!1,min:-1,max:1,inRange:{color:A?["#1d4ed8","#2563eb","#1e293b","#b45309","#dc2626"]:["#2563eb","#60a5fa","#f1f5f9","#f59e0b","#dc2626"]}},series:[{type:"heatmap",data:a.matrix,label:{show:i.value>=250&&P.value>=165,fontSize:i.value<340?8.5:10,color:A?"#f8fafc":"#0f172a",formatter:v=>Number(v.data[2]).toFixed(2)},itemStyle:{borderColor:A?"#0b0f17":"#ffffff",borderWidth:1.5,borderRadius:3}}]}}if(e==="risk_drawdown")return!a||!a.ok||!Array.isArray(a.drawdown_curve)||!a.drawdown_curve.length?null:{tooltip:{trigger:"axis",valueFormatter:l=>l==null?"-":`${l}%`},grid:{left:8,right:14,top:14,bottom:18,containLabel:!0},xAxis:{type:"category",data:a.dates,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",max:0,axisLabel:{formatter:"{value}%"}},series:[{name:R("Drawdown","\u6C34\u4E0B\u56DE\u64A4"),type:"line",smooth:!0,showSymbol:!1,data:a.drawdown_curve,lineStyle:{width:1.8,color:M},areaStyle:{color:M+"26"},markLine:{symbol:"none",silent:!0,data:[{yAxis:a.max_drawdown,lineStyle:{color:M,type:"dashed"},label:{formatter:`${R("Max DD","\u6700\u5927\u56DE\u64A4")} ${a.max_drawdown}%`,position:"insideEndBottom",fontSize:9.5,color:M}}]}}]};if(e==="market_breadth"){let l=_t.value;return l.total?{tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:8,right:10,top:14,bottom:18,containLabel:!0},xAxis:{type:"category",data:l.buckets.map(g=>g.lbl),axisLabel:{interval:0,fontSize:9.5}},yAxis:{type:"value",minInterval:1,splitNumber:3},series:[{name:R("Sectors","\u884C\u4E1A\u6570"),type:"bar",barMaxWidth:26,data:l.buckets.map(g=>({value:g.cnt,itemStyle:{color:g.col,borderRadius:[3,3,0,0]}})),label:{show:!0,position:"top",fontSize:9.5,formatter:g=>g.value>0?g.value:""}}]}:null}if(e==="style_factor"){if(!a||!a.ok||!Array.isArray(a.items)||!a.items.length||m.value==="rank")return null;let l=t.theme==="dark",g=l?"#8f8f96":"#66666d",A=l?"#ededed":"#171717",v=l?"rgba(237,237,237,0.08)":"rgba(23,23,23,0.08)",q=l?"rgba(237,237,237,0.22)":"rgba(23,23,23,0.20)",C=l?"#5a89d1":"#4273bd",Z=l?"#4cc38a":"#0f9d58",ue=l?"rgba(161,161,170,0.55)":"rgba(113,113,122,0.50)",te=a.items;if(m.value==="radar"){let ve=te.flatMap(se=>[se.r5,se.r20,se.r60]),Fe=Math.max(6,Math.ceil(Math.max(...ve.map(se=>Math.abs(Number(se)||0)))/4)*4);return{legend:{bottom:4,left:"center",itemWidth:12,itemHeight:3,itemGap:16,icon:"roundRect",textStyle:{fontSize:11,color:g},data:[R("20D Trend","20D \u4E3B\u8D8B\u52BF"),R("5D Impulse","5D \u77ED\u671F\u52A8\u80FD"),R("60D Base","60D \u4E2D\u671F\u57FA\u51C6")]},tooltip:{trigger:"item",backgroundColor:l?"rgba(25,25,27,0.96)":"rgba(255,255,255,0.96)",borderColor:l?"rgba(237,237,237,0.12)":"rgba(23,23,23,0.10)",borderWidth:1,textStyle:{fontSize:11.5,color:A,fontFamily:"SF Mono, JetBrains Mono, Consolas, sans-serif"}},radar:{shape:"circle",center:["50%","47%"],radius:P.value<220?"54%":"65%",splitNumber:4,indicator:te.map(se=>({name:pe.value?xe(se.style):se.style,min:-Fe,max:Fe})),axisName:{color:A,fontSize:11,fontWeight:500,padding:[2,4]},axisNameGap:10,splitLine:{lineStyle:{color:[v,q,v,v],width:[1,1.1,1,1]}},axisLine:{lineStyle:{color:v,width:1}},splitArea:{show:!1}},series:[{type:"radar",symbol:"circle",symbolSize:4,data:[{name:R("20D Trend","20D \u4E3B\u8D8B\u52BF"),value:te.map(se=>se.r20),lineStyle:{color:C,width:2.2},itemStyle:{color:C,borderColor:l?"#19191b":"#ffffff",borderWidth:1.2},areaStyle:{color:l?"rgba(90,137,209,0.20)":"rgba(66,115,189,0.16)"}},{name:R("5D Impulse","5D \u77ED\u671F\u52A8\u80FD"),value:te.map(se=>se.r5),lineStyle:{color:Z,width:1.5},itemStyle:{color:Z},areaStyle:{color:l?"rgba(76,195,138,0.08)":"rgba(15,157,88,0.06)"}},{name:R("60D Base","60D \u4E2D\u671F\u57FA\u51C6"),value:te.map(se=>se.r60),symbol:"none",lineStyle:{color:ue,width:1.2,type:"dashed"},itemStyle:{color:ue},areaStyle:{color:"transparent"}}]}]}}let ke=te.slice().sort((ve,Fe)=>(Number(ve.r20)||0)-(Number(Fe.r20)||0)),ze=ke.map(ve=>pe.value?xe(ve.style):ve.style);return{legend:{bottom:2,left:"center",itemWidth:10,itemHeight:6,itemGap:16,textStyle:{fontSize:11,color:g}},tooltip:{trigger:"axis",axisPointer:{type:"shadow",shadowStyle:{color:l?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.025)"}},backgroundColor:l?"rgba(25,25,27,0.96)":"rgba(255,255,255,0.96)",borderColor:l?"rgba(237,237,237,0.12)":"rgba(23,23,23,0.10)",borderWidth:1,textStyle:{fontSize:11.5,color:A}},grid:{left:10,right:20,top:10,bottom:28,containLabel:!0},xAxis:{type:"value",axisLabel:{formatter:"{value}%",color:g,fontSize:10.5},splitLine:{lineStyle:{color:v}},axisLine:{show:!1}},yAxis:{type:"category",data:ze,axisLine:{lineStyle:{color:q}},axisTick:{show:!1},axisLabel:{color:A,fontSize:11.5,fontWeight:500}},series:[{name:R("20D","20D \u52A8\u91CF"),type:"bar",barMaxWidth:12,data:ke.map(ve=>({value:ve.r20,itemStyle:{color:(Number(ve.r20)||0)>=0?C:l?"#e5484d":"#d92d20",borderRadius:(Number(ve.r20)||0)>=0?[0,3,3,0]:[3,0,0,3],opacity:.88}}))},{name:R("5D","5D \u52A8\u80FD"),type:"scatter",symbolSize:7,z:5,data:ke.map(ve=>ve.r5),itemStyle:{color:Z,borderColor:l?"#19191b":"#ffffff",borderWidth:1.5}}]}}return null}),La=N(()=>{if(t.type!=="style_factor")return{rows:[],leader:null,laggard:null,spread:null,maxAbs20:5};let e=j.value,a=e&&e.ok&&Array.isArray(e.items)?e.items.slice():[];if(!a.length)return{rows:[],leader:null,laggard:null,spread:null,maxAbs20:5};a.sort((A,v)=>(Number(v.r20)||0)-(Number(A.r20)||0));let o=Math.max(2,...a.map(A=>Math.abs(Number(A.r20)||0))),S=a.map((A,v)=>{let q=Number(A.r5)||0,C=Number(A.r20)||0,Z=Number(A.r60)||0,ue="\u9707\u8361",te="flat";return C>1.5&&q>0?(ue="\u9886\u6DA8",te="up"):C<-1.5&&q<0?(ue="\u627F\u538B",te="down"):C<0&&q>.8?(ue="\u56DE\u6696",te="up"):C>0&&q<-.8&&(ue="\u56DE\u5410",te="down"),{...A,rank:v+1,r5:q,r20:C,r60:Z,barPct:Math.min(100,Math.round(Math.abs(C)/o*100)),cue:ue,cueCls:te}}),M=S[0],l=S[S.length-1],g=Number((M.r20-l.r20).toFixed(2));return{rows:S,leader:M,laggard:l,spread:g,maxAbs20:o}}),Aa=N(()=>t.type==="custom_echarts"&&!!(lt.value&&lt.value.__engine==="lightweight"));function Ca(e){if(e)if(t.type==="custom_echarts"){let a=ie.value;a&&(!a.thumbnail||String(a.thumbnail).startsWith("data:image/svg+xml"))&&n("update-thumb",{id:a.id,thumbnail:e})}else ja(t.type,e)}function Lt(){return k.value&&k.value.capturePng?k.value.capturePng():""}function Ma(e){return e>=85?"#ef4444":e>=68?"#f59e0b":e<=15?"#38bdf8":e<=32?"#60a5fa":"#10b981"}function Ra(e){let a=Number(e);return Number.isFinite(a)?Math.abs(a)>=1e3?a.toFixed(1):Math.abs(a)>=10?a.toFixed(2):a.toFixed(3):"-"}function Na(e){let a=Number(e);return Number.isFinite(a)?(a>=0?"+":"")+a.toFixed(2)+"%":"-"}function Da(e){if(t.type==="style_factor"&&j.value&&Array.isArray(j.value.items)){let a=j.value.items.find(o=>o.style===e.name||xe(o.style)===e.name);a&&n("pick-symbol",a)}else t.type==="capital_flow"&&e&&e.name?n("ask-ai",R(`Analyze the catalysts and sustainability behind today's net institutional flow of ${e.value}00M in the "${e.name}" sector.`,`\u8BF7\u5206\u6790\u4ECA\u65E5\u300C${e.name}\u300D\u884C\u4E1A\u677F\u5757\u4E3B\u529B\u8D44\u91D1\u51C0\u6D41\u5411 ${e.value} \u4EBF\u80CC\u540E\u7684\u50AC\u5316\u56E0\u7D20\u4E0E\u6301\u7EED\u6027`)):t.type==="rotation_quadrant"&&e&&e.data&&e.data.name&&n("ask-ai",R(`Analyze "${e.data.name}" sector's rotation quadrant and outlook given ${e.data.value[0]}% return and ${e.data.value[1]}00M net flow.`,`\u8BF7\u5206\u6790\u300C${e.data.name}\u300D\u677F\u5757\u5F53\u524D\u6DA8\u8DCC\u5E45 ${e.data.value[0]}%\u3001\u4E3B\u529B\u51C0\u6D41 ${e.data.value[1]}\u4EBF\u6240\u5904\u7684\u8F6E\u52A8\u8C61\u9650\u4E0E\u540E\u7EED\u673A\u4F1A`))}return p({capturePng:Lt,reload:()=>t.type==="custom_echarts"&&we.value?at(!0):Ie(!0)}),{wrapRef:s,chartRef:k,boxW:i,boxH:P,loading:W,secid:_,secidName:F,interval:Y,showBoll:B,redlineVal:G,redlineLabel:D,rebasedGroup:H,rebasedLimit:Q,customCompareList:w,formulaPreset:$,formulaSecidA:K,formulaNameA:r,formulaSecidB:h,formulaNameB:J,formulaOp:V,factorPack:I,corrGroup:u,corrLimit:T,riskLimit:f,styleView:m,barcodeZoneFilter:E,divFilter:X,chokeMode:re,catalystFilter:b,ustRange:L,rawData:j,customRecord:ie,customDescription:ua,customLiveCode:we,customLiveStatusText:da,customLastError:ca,liveRefreshing:je,refreshLiveCustom:at,computedOption:lt,isCustomLightweight:Aa,watchlistSet:ge,barcodeRows:fa,proKlineSummary:pa,proKlineRedlines:ma,klineOverlays:le,rebasedSummary:va,analogSummary:ha,capitalFlowSummary:ba,quadrantCounts:ya,divRiskMeta:ga,filteredDivergences:wa,divWarnCount:xa,expandedDivId:ne,toggleDivExpand:ce,breadthStats:_t,commodityTiles:ka,rateSpreadMetrics:Sa,catalystData:_a,styleRankBoard:La,liveWidgetThumbStore:Pe,SYMBOL_PRESETS:$e,REBASED_GROUPS:_e,FORMULA_PRESETS:bt,FACTOR_PACKS:yt,CORR_GROUPS:Ft,STAR_SVG:mt,STAR_FILL_SVG:vt,REFRESH_SVG:Ke,FIT_SVG:Pt,DOWNLOAD_SVG:ht,INSIGHT_SVG:It,SPARKLE_SVG:Je,onPickMainSymbol:O,onSetInterval:oe,onToggleBoll:ee,onToggleKlineOverlay:he,onRedlineInput:Ze,onSelectRebasedGroup:Gt,onSetRebasedLimit:Xt,onAddCompareSymbol:Ht,onRemoveCompareSymbol:jt,onSelectFormulaPreset:Vt,onPickFormulaA:Yt,onPickFormulaB:Ut,onToggleFormulaOp:Kt,onSetUstRange:Jt,onSelectFactorPack:Zt,onSelectCorrGroup:Qt,onSetCorrLimit:ea,onSetRiskLimit:ta,onToggleCustomFitMode:aa,onExportCustomPng:ia,onAutoSnapshot:Ca,onChartClick:Da,barZoneColor:Ma,fmtSmallPrice:Ra,fmtPctTxt:Na,load:Ie,emitConfig:y,L:R,isEn:pe,newsTitle:Ct,translateTextToEn:xe}},template:`
    <div ref="wrapRef" class="qw-wrap">
      <div v-if="type === 'pro_kline'" class="qw-ctrl qw-ctrl-kline">
        <symbol-picker
          v-model="secid"
          :label="(rawData && rawData.name) || secidName"
          :watchlist="watchlist"
          compact
          width="116px"
          @pick="onPickMainSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <span v-if="proKlineSummary && boxW >= 320" class="pk-quote ft-mono">
          <span class="pk-price">{{ fmtSmallPrice(proKlineSummary.price) }}</span>
          <span class="pk-pct" :style="{ color: (proKlineSummary.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(proKlineSummary.pct) }}</span>
        </span>
        <span v-if="proKlineSummary && boxW >= 480" :class="['pk-rsi', 'ft-mono', proKlineSummary.stateCls]">{{ proKlineSummary.state }}</span>
        <span class="o2-vsep"></span>
        <div class="o2-text-tabs">
          <button v-for="iv in ['5m','15m','60m','1d','1w','1M']" :key="iv" type="button" :class="['o2-text-tab', interval === iv ? 'on' : '']" @click="onSetInterval(iv)">{{ iv === '1M' ? '1M' : iv.toUpperCase() }}</button>
        </div>
        <div class="o2-text-tabs" style="margin-left:auto">
          <button type="button" :class="['o2-text-tab', klineOverlays.boll ? 'on' : '']" @click="onToggleBoll">BOLL</button>
          <button type="button" :class="['o2-text-tab', klineOverlays.vol ? 'on' : '']" @click="onToggleKlineOverlay('vol')">VOL</button>
          <button type="button" :class="['o2-text-tab', klineOverlays.macd ? 'on' : '']" @click="onToggleKlineOverlay('macd')">MACD</button>
          <button type="button" :class="['o2-text-tab', klineOverlays.rsi ? 'on' : '']" @click="onToggleKlineOverlay('rsi')">RSI</button>
        </div>
      </div>

      <template v-else-if="type === 'rebased_compare'">
        <div v-if="!headerLifted" class="qw-ctrl">
          <select class="qw-inline-sel" :value="rebasedGroup" @change="onSelectRebasedGroup($event.target.value)">
            <option v-for="g in REBASED_GROUPS" :key="g.id" :value="g.id">{{ g.label }}</option>
            <option value="custom">\u81EA\u5B9A\u4E49</option>
          </select>
          <div class="o2-text-tabs">
            <button v-for="lim in [30, 60, 90, 180]" :key="lim" type="button" :class="['o2-text-tab', rebasedLimit === lim ? 'on' : '']" @click="onSetRebasedLimit(lim)">{{ lim }}D</button>
          </div>
          <span v-if="rebasedSummary && boxW >= 320" class="qw-inline-meta ft-mono">
            <span>\u9886\u8DD1 <b style="color:var(--up)">{{ rebasedSummary.leader.name }} {{ fmtPctTxt(rebasedSummary.leader.latest_pct) }}</b></span>
            <span v-if="boxW >= 430" class="hint">\xB7 \u5DEE {{ rebasedSummary.spread }}%</span>
          </span>
        </div>
        <div v-else-if="rebasedSummary" class="sf-summary-strip ft-mono">
          <span>\u9886\u8DD1 <b style="color:var(--foreground)">{{ rebasedSummary.leader.name }}</b> <span :style="{ color: (rebasedSummary.leader.latest_pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(rebasedSummary.leader.latest_pct) }}</span></span>
          <span v-if="rebasedSummary.laggard && rebasedSummary.laggard.name !== rebasedSummary.leader.name && boxW >= 320" class="hint">\xB7</span>
          <span v-if="rebasedSummary.laggard && rebasedSummary.laggard.name !== rebasedSummary.leader.name && boxW >= 320">\u843D\u540E <b style="color:var(--foreground)">{{ rebasedSummary.laggard.name }}</b> <span :style="{ color: (rebasedSummary.laggard.latest_pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(rebasedSummary.laggard.latest_pct) }}</span></span>
          <span v-if="boxW >= 260" class="hint" style="margin-left:auto">\u526A\u5200\u5DEE {{ rebasedSummary.spread }}%</span>
        </div>
        <div v-if="rebasedGroup === 'custom'" class="qw-ctrl qw-ctrl-custom-row">
          <symbol-picker
            mode="add"
            :watchlist="watchlist"
            compact
            width="116px"
            placeholder="\u6DFB\u52A0\u6807\u7684"
            @pick="onAddCompareSymbol"
            @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
          />
          <div v-if="customCompareList.length" class="sp-tags">
            <span v-for="it in customCompareList" :key="it.secid" class="sp-tag">
              <span>{{ it.name }}</span>
              <button type="button" @click="onRemoveCompareSymbol(it.secid)" aria-label="\u79FB\u9664">\xD7</button>
            </span>
          </div>
        </div>
      </template>

      <div v-else-if="type === 'ust_spread_dual'" class="qw-ctrl">
        <div class="o2-text-tabs">
          <button v-for="rg in ['6m','1y','2y','5y']" :key="rg" type="button"
                  :class="['o2-text-tab', ustRange === rg ? 'on' : '']"
                  @click="onSetUstRange(rg)">{{ rg.toUpperCase() }}</button>
        </div>
        <div v-if="rawData && rawData.ok && rawData.latest" class="qw-inline-meta ft-mono">
          <span v-if="rawData.latest.s10_2y != null" style="font-weight:600"
                :style="{ color: rawData.latest.s10_2y < 0 ? 'var(--down)' : 'var(--up)' }">
            10Y\u22122Y {{ rawData.latest.s10_2y >= 0 ? '+' : '' }}{{ Number(rawData.latest.s10_2y).toFixed(2) }}
          </span>
          <span v-if="rawData.latest.s10_3m != null" style="font-weight:600"
                :style="{ color: rawData.latest.s10_3m < 0 ? 'var(--down)' : 'var(--fin-tint)' }">
            10Y\u22123M {{ rawData.latest.s10_3m >= 0 ? '+' : '' }}{{ Number(rawData.latest.s10_3m).toFixed(2) }}
          </span>
          <span v-if="rawData.latest.y10 != null && boxW >= 380" class="hint">
            10Y {{ Number(rawData.latest.y10).toFixed(2) }}%
          </span>
        </div>
      </div>

      <template v-else-if="type === 'formula_spread'">
        <div v-if="!headerLifted" class="qw-ctrl">
          <select class="qw-inline-sel" :value="formulaPreset" @change="onSelectFormulaPreset($event.target.value)">
            <option v-for="fp in FORMULA_PRESETS" :key="fp.id" :value="fp.id">{{ fp.label }}</option>
            <option value="custom">\u81EA\u5B9A\u4E49</option>
          </select>
          <div v-if="rawData && rawData.ok" class="qw-inline-meta ft-mono">
            <span v-if="boxW >= 360" class="hint">\u73B0\u503C <b style="color:var(--foreground)">{{ rawData.latest }}</b></span>
            <span v-if="rawData.zscore != null && boxW >= 300" class="hint">Z {{ rawData.zscore >= 0 ? '+' : '' }}{{ rawData.zscore }}\u03C3</span>
            <span style="font-weight:600" :style="{ color: barZoneColor(rawData.percentile) }">{{ rawData.percentile }}%\u5206\u4F4D</span>
          </div>
        </div>
        <div v-else-if="rawData && rawData.ok" class="sf-summary-strip ft-mono">
          <span>\u73B0\u503C <b style="color:var(--foreground)">{{ rawData.latest }}</b></span>
          <span v-if="rawData.mean != null && boxW >= 340" class="hint">\xB7 \u5747\u503C {{ Number(rawData.mean).toFixed(2) }}</span>
          <span v-if="rawData.zscore != null && boxW >= 260" class="hint">\xB7 Z {{ rawData.zscore >= 0 ? '+' : '' }}{{ rawData.zscore }}\u03C3</span>
          <span style="margin-left:auto;font-weight:600" :style="{ color: barZoneColor(rawData.percentile) }">{{ rawData.percentile }}% \u5206\u4F4D</span>
        </div>
        <div v-if="formulaPreset === 'custom'" class="qw-ctrl qw-ctrl-custom-row">
          <symbol-picker v-model="formulaSecidA" :label="formulaNameA" :watchlist="watchlist" compact width="118px"
                         @pick="onPickFormulaA" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
          <button type="button" class="o2-text-tab on" @click="onToggleFormulaOp">{{ formulaOp === 'ratio' ? '\xF7 \u6BD4\u503C' : '\u2212 \u4EF7\u5DEE' }}</button>
          <symbol-picker v-model="formulaSecidB" :label="formulaNameB" :watchlist="watchlist" compact width="118px"
                         @pick="onPickFormulaB" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
        </div>
      </template>

      <div v-else-if="type === 'analog_finder'" class="qw-ctrl">
        <symbol-picker
          v-model="secid"
          :label="(rawData && rawData.name) || secidName"
          :watchlist="watchlist"
          compact
          width="124px"
          @pick="onPickMainSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <span v-if="analogSummary" class="qw-inline-meta ft-mono">
          <span v-if="boxW >= 400" class="hint">\u6700\u4F3C {{ analogSummary.top.period }} ({{ analogSummary.top.similarity }}%) \xB7</span>
          <b :style="{ color: analogSummary.avg >= 0 ? 'var(--up)' : 'var(--down)' }">
            T+20 {{ fmtPctTxt(analogSummary.avg) }} ({{ analogSummary.upCnt }}/{{ analogSummary.total }})
          </b>
        </span>
      </div>

      <div v-else-if="type === 'event_study'" class="qw-ctrl">
        <symbol-picker
          v-model="secid"
          :label="(rawData && rawData.name) || secidName"
          :watchlist="watchlist"
          compact
          width="112px"
          @pick="onPickMainSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <select class="qw-inline-sel" :value="factorPack" @change="onSelectFactorPack($event.target.value)">
          <option v-for="pk in FACTOR_PACKS" :key="pk.id" :value="pk.id">{{ pk.label }}</option>
        </select>
        <div v-if="rawData && rawData.stats" class="qw-inline-meta ft-mono">
          <span class="hint">n={{ rawData.sample_count || 0 }}</span>
          <span v-if="boxW >= 360">T+5 <b :style="{ color: rawData.stats.t5.avg >= 0 ? 'var(--up)' : 'var(--down)' }">{{ rawData.stats.t5.win_rate }}%</b></span>
          <span>T+10 <b :style="{ color: rawData.stats.t10.avg >= 0 ? 'var(--up)' : 'var(--down)' }">{{ rawData.stats.t10.win_rate }}%</b></span>
        </div>
      </div>

      <div v-else-if="type === 'percentile_barcode'" class="qw-ctrl">
        <div class="o2-text-tabs">
          <button v-for="pm in [{id:'default',l:'\u5168\u666F'},{id:'watchlist',l:'\u81EA\u9009'}]" :key="pm.id" type="button"
                  :class="['o2-text-tab', ((config && config.poolMode) || 'default') === pm.id ? 'on' : '']"
                  @click="emitConfig({ poolMode: pm.id })">{{ pm.l }}</button>
        </div>
        <span class="o2-vsep"></span>
        <div class="o2-text-tabs">
          <button v-for="zf in [{id:'all',l:'\u5168\u90E8'},{id:'hot',l:'\u9AD8\u4F4D'},{id:'ice',l:'\u4F4E\u4F4D'}]" :key="zf.id" type="button"
                  :class="['o2-text-tab', barcodeZoneFilter === zf.id ? 'on' : '']"
                  @click="barcodeZoneFilter = zf.id">{{ zf.l }}</button>
        </div>
        <button type="button" class="o2-text-tab" style="margin-left:auto"
                @click="emitConfig({ sortOrder: (config && config.sortOrder) === 'asc' ? 'desc' : 'asc' })">
          {{ (config && config.sortOrder) === 'asc' ? '\u5347\u5E8F \u2191' : '\u964D\u5E8F \u2193' }}
        </button>
      </div>

      <div v-else-if="type === 'capital_flow'" class="qw-ctrl">
        <div class="o2-text-tabs">
          <button v-for="m in [{id:'both',l:'\u53CC\u5411'},{id:'in',l:'\u51C0\u6D41\u5165'},{id:'out',l:'\u51C0\u6D41\u51FA'}]" :key="m.id" type="button"
                  :class="['o2-text-tab', ((config && config.flowMode) || 'both') === m.id ? 'on' : '']"
                  @click="emitConfig({ flowMode: m.id })">{{ m.l }}</button>
        </div>
        <span v-if="capitalFlowSummary" class="qw-inline-meta ft-mono"
              :style="{ color: capitalFlowSummary.net >= 0 ? 'var(--up)' : 'var(--down)', fontWeight: 600 }">
          \u5408\u8BA1 {{ capitalFlowSummary.net >= 0 ? '+' : '' }}{{ capitalFlowSummary.net }}\u4EBF
        </span>
      </div>

      <div v-else-if="type === 'rotation_quadrant'" class="qw-ctrl qw-ctrl-micro">
        <span class="ft-mono" style="color:var(--up)">\u4E3B\u7EBF {{ quadrantCounts.lead }}</span>
        <span class="ft-mono" style="color:var(--fin-tint)">\u6F5C\u4F0F {{ quadrantCounts.lurk }}</span>
        <span class="ft-mono" style="color:#d97706">\u80CC\u79BB {{ quadrantCounts.trap }}</span>
        <span class="ft-mono" style="color:var(--down)">\u51FA\u6E05 {{ quadrantCounts.weak }}</span>
      </div>

      <div v-else-if="type === 'chokepoint_watch'" class="qw-ctrl">
        <div class="o2-text-tabs">
          <button type="button" :class="['o2-text-tab', chokeMode === 'split' ? 'on' : '']" @click="chokeMode = 'split'; emitConfig({ chokeMode: 'split' })">\u8239\u578B</button>
          <button type="button" :class="['o2-text-tab', chokeMode === 'total' ? 'on' : '']" @click="chokeMode = 'total'; emitConfig({ chokeMode: 'total' })">\u603B\u91CF</button>
        </div>
        <span v-if="chokepoints && chokepoints.length" class="qw-inline-meta hint ft-mono">
          {{ chokepoints.length }} \u8981\u9053 \xB7 {{ chokepoints.reduce((s, c) => s + (Number(c.n_total) || 0), 0) }} \u8258/\u65E5
        </span>
      </div>

      <!-- Divergence Radar: flat telemetry header + quiet filter strip rendered cleanly inside body -->
      <div v-else-if="type === 'divergence_radar'" class="div-filter-bar">
        <div class="o2-text-tabs">
          <button v-for="df in [{id:'struct',l:'\u5168\u7403\u7ED3\u6784'},{id:'warn',l:'\u9AD8\u5371'},{id:'all',l:'\u5168\u90E8'},{id:'intraday',l:'A\u80A1'}]" :key="df.id" type="button"
                  :class="['o2-text-tab', divFilter === df.id ? 'on' : '']" @click="divFilter = df.id">
            {{ df.l }}<span v-if="df.id === 'warn' && divWarnCount > 0" class="div-tab-cnt ft-mono">{{ divWarnCount }}</span>
          </button>
        </div>
        <div class="div-filter-r">
          <span v-if="divRiskMeta && divRiskMeta.asOf" class="hint ft-mono" style="font-size:10.5px"
                :title="'\u6570\u636E\u5BF9\u9F50\u81F3\u6700\u8FD1\u5F00\u76D8\u4EA4\u6613\u65E5 ' + divRiskMeta.asOf">
            {{ divRiskMeta.asOf.slice(5) }}
          </span>
          <aui-tooltip title="\u91CD\u7B97\u8DE8\u5E02\u573A\u98CE\u9669">
            <button type="button" class="ft-ico-btn div-ref-btn"
                    :disabled="loading" aria-label="\u5237\u65B0\u4FE1\u53F7" @click="load(true)">
              <span style="display:inline-flex;width:12px;height:12px" :style="loading ? 'animation:spin 1s linear infinite' : ''" v-html="REFRESH_SVG"></span>
            </button>
          </aui-tooltip>
        </div>
      </div>

      <div v-else-if="type === 'corr_matrix'" class="qw-ctrl">
        <select class="qw-inline-sel" :value="corrGroup" @change="onSelectCorrGroup($event.target.value)">
          <option v-for="cg in CORR_GROUPS" :key="cg.id" :value="cg.id">{{ cg.label }}</option>
        </select>
        <div class="o2-text-tabs">
          <button v-for="lim in [30, 60, 120]" :key="lim" type="button" :class="['o2-text-tab', corrLimit === lim ? 'on' : '']" @click="onSetCorrLimit(lim)">{{ lim }}D</button>
        </div>
        <div v-if="rawData && rawData.ok && boxW >= 300" class="qw-inline-meta ft-mono hint">
          <span>|r|={{ rawData.avg_abs_corr }}</span>
          <span v-if="rawData.best_hedge && boxW >= 400" style="color:var(--fin-tint)">\xB7 {{ rawData.best_hedge.a }}/{{ rawData.best_hedge.b }} {{ rawData.best_hedge.corr }}</span>
        </div>
      </div>

      <div v-else-if="type === 'risk_drawdown'" class="qw-ctrl">
        <symbol-picker
          v-model="secid"
          :label="(rawData && rawData.name) || secidName"
          :watchlist="watchlist"
          compact
          width="116px"
          @pick="onPickMainSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <div class="o2-text-tabs">
          <button v-for="lim in [120, 240]" :key="lim" type="button" :class="['o2-text-tab', riskLimit === lim ? 'on' : '']" @click="onSetRiskLimit(lim)">{{ lim }}D</button>
        </div>
        <div v-if="rawData && rawData.ok" class="qw-inline-meta ft-mono">
          <span v-if="boxW >= 340" class="hint">\u6CE2\u52A8 <b style="color:var(--foreground)">{{ rawData.vol_ann }}%</b></span>
          <span>\u56DE\u64A4 <b style="color:var(--down)">{{ rawData.max_drawdown }}%</b></span>
          <span v-if="boxW >= 430" class="hint">\u590F\u666E <b style="color:var(--foreground)">{{ rawData.sharpe }}</b></span>
        </div>
      </div>

      <!-- Style Rotation Radar: controls lifted into card .ft-panel-head; only render quiet 24px summary line inside body -->
      <div v-else-if="type === 'style_factor' && styleRankBoard.leader" class="sf-summary-strip ft-mono">
        <span>\u9886\u8DD1 <b style="color:var(--foreground)">{{ styleRankBoard.leader.style }}</b> <span :style="{ color: styleRankBoard.leader.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(styleRankBoard.leader.r20) }}</span></span>
        <span class="hint">\xB7</span>
        <span v-if="styleRankBoard.laggard">\u843D\u540E <b style="color:var(--foreground)">{{ styleRankBoard.laggard.style }}</b> <span :style="{ color: styleRankBoard.laggard.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(styleRankBoard.laggard.r20) }}</span></span>
        <span v-if="boxW >= 340 && styleRankBoard.spread != null" class="hint" style="margin-left:auto">\u526A\u5200\u5DEE {{ styleRankBoard.spread.toFixed(1) }}%</span>
      </div>

      <!-- Custom ECharts: ZERO extra header bar at rest; hover-only subtle corner controls -->
      <div v-if="type === 'custom_echarts'" :class="['qw-custom-float', (liveRefreshing || customLastError) ? 'is-visible' : '']">
        <span v-if="customLiveCode && (liveRefreshing || customLiveStatusText)"
              class="ft-mono"
              :title="customLastError ? ('\u4E0A\u6B21\u5237\u65B0\u5F02\u5E38: ' + customLastError) : customLiveStatusText"
              :style="{ fontSize: '10.5px', color: customLastError ? 'var(--down)' : 'var(--up)', whiteSpace: 'nowrap', marginRight: '2px' }">
          {{ liveRefreshing ? '\u66F4\u65B0\u4E2D\u2026' : customLiveStatusText }}
        </span>
        <aui-tooltip v-if="customLiveCode" title="\u5237\u65B0\u6570\u636E">
          <button type="button" class="ft-ico-btn" style="width:20px;height:20px"
                  :disabled="liveRefreshing" aria-label="\u5237\u65B0\u6570\u636E" @click="refreshLiveCustom(true)">
            <span style="display:inline-flex;width:12px;height:12px"
                  :style="liveRefreshing ? 'animation:spin 1s linear infinite' : ''"
                  v-html="REFRESH_SVG"></span>
          </button>
        </aui-tooltip>
        <aui-tooltip v-if="!isCustomLightweight" :title="(config && config.fitMode) === 'raw' ? '\u5207\u6362\u81EA\u9002\u5E94' : '\u5207\u6362\u539F\u59CB\u5C3A\u5BF8'">
          <button type="button" :class="['ft-ico-btn', (config && config.fitMode) !== 'raw' ? 'on' : '']"
                  style="width:20px;height:20px"
                  aria-label="\u5207\u6362\u81EA\u9002\u5E94\u6392\u7248" @click="onToggleCustomFitMode">
            <span style="display:inline-flex;width:12px;height:12px" v-html="FIT_SVG"></span>
          </button>
        </aui-tooltip>
        <aui-tooltip title="\u4E0B\u8F7D PNG">
          <button type="button" class="ft-ico-btn" style="width:20px;height:20px"
                  aria-label="\u4E0B\u8F7D PNG" @click="onExportCustomPng">
            <span style="display:inline-flex;width:12px;height:12px" v-html="DOWNLOAD_SVG"></span>
          </button>
        </aui-tooltip>
        <aui-tooltip :title="L('AI Insight', 'AI \u89E3\u8BFB')">
          <button type="button" class="ft-ico-btn" style="width:20px;height:20px"
                  :aria-label="L('AI Insight', 'AI \u89E3\u8BFB')"
                  @click="$emit('ask-ai', L('Provide a deep breakdown and strategy takeaway for chart: ', '\u8BF7\u57FA\u4E8E\u56FE\u8868\u300C') + ((customRecord && customRecord.title) || L('Custom Chart', '\u81EA\u5B9A\u4E49\u56FE\u8868')) + L('', '\u300D\u505A\u6DF1\u5EA6\u62C6\u89E3\u4E0E\u540E\u7EED\u7B56\u7565\u63A8\u6F14'))">
            <span style="display:inline-flex;width:12px;height:12px" v-html="INSIGHT_SVG"></span>
          </button>
        </aui-tooltip>
      </div>

      <!-- \u4E3B\u4F53\u6E32\u67D3\u533A -->
      <div v-if="type === 'percentile_barcode'" class="qw-scroll">
        <div v-if="loading && !barcodeRows.length" class="hint" style="padding:18px;text-align:center">\u8BA1\u7B97\u4E2D\u2026</div>
        <div v-for="row in barcodeRows" :key="row.secid" class="pbc-row" :class="{ wide: boxW >= 390 }"
             @click="row.secid.includes('.') || row.secid.startsWith('CG.') ? $emit('pick-symbol', row) : null">
          <div style="min-width:0">
            <div style="font-weight:600;color:var(--foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ row.name }}</div>
            <div class="hint" style="font-size:9.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ row.category }}</div>
          </div>
          <div class="pbc-track">
            <div class="pbc-mid"></div>
            <div class="pbc-fill" :style="{ transform: 'translateX(' + (Math.max(3, row.percentile) - 100) + '%)', background: barZoneColor(row.percentile) }"></div>
          </div>
          <span class="ft-mono" :style="{ fontWeight: 700, textAlign: 'right', color: barZoneColor(row.percentile) }">{{ row.percentile }}%</span>
          <span v-if="boxW >= 390" class="ft-mono" style="text-align:right;font-size:10px" :style="{ color: (row.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
            {{ row.pct ? fmtPctTxt(row.pct) : ('R' + Math.round(row.rsi14 || 50)) }}
          </span>
          <aui-star-button v-if="row.secid.includes('.') || row.secid.startsWith('CG.')"
                           btn-class="sp-star-btn" :active="watchlistSet.has(row.secid)"
                           :title="watchlistSet.has(row.secid) ? '\u79FB\u51FA\u81EA\u9009' : '\u52A0\u5165\u81EA\u9009'"
                           @click="$emit('toggle-watchlist', { secid: row.secid, symbol: row.secid, name: row.name })">
            <span v-html="watchlistSet.has(row.secid) ? STAR_FILL_SVG : STAR_SVG"></span>
          </aui-star-button>
          <span v-else></span>
        </div>
      </div>

      <div v-else-if="type === 'divergence_radar'" class="div-body">
        <div v-if="divRiskMeta && divRiskMeta.showMeter" :class="['div-telemetry', 'lvl-' + divRiskMeta.regimeLevel]">
          <div class="div-tel-top">
            <div class="div-tel-score-wrap">
              <span class="div-tel-score ft-mono">{{ divRiskMeta.score }}</span>
              <span class="div-tel-denom ft-mono">/100</span>
              <span :class="['div-tel-regime', divRiskMeta.regimeLevel]">{{ divRiskMeta.regime }}</span>
            </div>
            <div class="div-tel-metrics ft-mono">
              <span v-if="divRiskMeta.turbPct !== null" :title="'5D\u9A6C\u6C0F\u6E4D\u6D41\u5EA6 ' + divRiskMeta.turbVal + '\uFF08\u5386\u53F2\u5206\u4F4D\uFF09'">
                \u6E4D\u6D41 <b>{{ divRiskMeta.turbPct }}%</b>
              </span>
              <span v-if="divRiskMeta.turbPct !== null && divRiskMeta.arPct !== null" class="div-tel-sep">\xB7</span>
              <span v-if="divRiskMeta.arPct !== null" :title="'PCA\u524D2\u5B8F\u89C2\u56E0\u5B50\u65B9\u5DEE\u5360\u6BD4\uFF08\u8DC3\u5347 ' + (divRiskMeta.arShift >= 0 ? '+' : '') + divRiskMeta.arShift.toFixed(2) + '\u03C3\uFF09'">
                \u8026\u5408 <b>{{ divRiskMeta.arPct }}%</b>
              </span>
            </div>
          </div>
          <div class="div-tel-track">
            <div class="div-tel-fill" :style="{ width: Math.max(3, Math.min(100, divRiskMeta.score)) + '%' }"></div>
          </div>
        </div>
        <div class="div-list">
          <div v-if="loading && !filteredDivergences.length" class="o2-skel-list">
            <div v-for="i in 5" :key="'divsk-' + i" class="o2-skel-row">
              <div style="display:flex;flex-direction:column;gap:6px;flex:1">
                <span class="o2-skel" :style="{ width: (40 + (i % 3) * 14) + '%', height: '11px' }"></span>
                <span class="o2-skel" :style="{ width: (66 + (i % 2) * 18) + '%', height: '9px' }"></span>
              </div>
              <span class="o2-skel" style="width:48px;height:11px;flex:none"></span>
            </div>
          </div>
          <div v-else-if="!filteredDivergences.length" class="hint" style="padding:24px 12px;text-align:center;font-size:11.5px">
            \u5F53\u524D\u7B5B\u9009\u4E0B\u6682\u65E0\u9884\u8B66\u4FE1\u53F7
          </div>
          <div v-for="(al, idx) in filteredDivergences"
               :key="al.id || idx"
               :class="['div-row', 'lvl-' + (al.level || 'info'), expandedDivId === String(al.id || idx) ? 'is-open' : '']"
               @click="toggleDivExpand(al.id || idx)">
            <div class="div-row-top">
              <div class="div-row-id">
                <span :class="['div-dot', al.level || 'info']"></span>
                <span class="div-row-cat">{{ al.category || String(al.tag || '\u4FE1\u53F7').split('\xB7')[0] }}</span>
                <span v-if="al.subtag || String(al.tag || '').includes('\xB7')"
                      :class="['div-row-subtag', al.level || 'info']">
                  {{ al.subtag || String(al.tag || '').split('\xB7')[1] }}
                </span>
              </div>
              <div class="div-row-right">
                <span v-if="al.metric_badge" :class="['div-row-metric', 'ft-mono', al.level || 'info']">{{ al.metric_badge }}</span>
                <aui-tooltip title="AI \u7814\u5224">
                  <button type="button" class="ft-ico-btn div-row-ai" aria-label="AI \u7814\u5224"
                          @click.stop="$emit('ask-ai', (al.category || '') + '\xB7' + (al.subtag || '') + '\uFF08' + (al.metric_badge || '') + ' ' + (al.horizon || '') + '\uFF09' + al.title + '\uFF1A' + al.detail)">
                    <span style="display:inline-flex;width:12px;height:12px" v-html="SPARKLE_SVG"></span>
                  </button>
                </aui-tooltip>
              </div>
            </div>
            <div class="div-row-sub">
              <span class="div-row-title">{{ al.title }}</span>
              <span v-if="al.horizon || al.duration_label" class="div-row-meta ft-mono">
                {{ [al.horizon, al.duration_label].filter(Boolean).join(' \xB7 ') }}
              </span>
            </div>
            <div v-if="expandedDivId === String(al.id || idx) && al.detail" class="div-row-detail">
              <p>{{ al.detail }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="type === 'macro_clock'" class="qw-scroll mc2-wrap">
        <div v-if="loading && !rawData" class="hint" style="padding:18px;text-align:center">\u8BA1\u7B97\u4E2D\u2026</div>
        <template v-else-if="rawData && rawData.ok">
          <div class="mc2-head">
            <div class="mc2-head-l">
              <span class="mc2-regime">{{ isEn ? ({ recovery: 'Recovery', overheat: 'Overheat', recession: 'Recession', stagflation: 'Stagflation' }[rawData.regime] || rawData.regime_label || '-') : (rawData.regime_label || ({ recovery: '\u590D\u82CF\u671F', overheat: '\u8FC7\u70ED\u671F', recession: '\u8870\u9000\u671F', stagflation: '\u6EDE\u80C0\u671F' }[rawData.regime] || '-')) }}</span>
              <span class="mc2-regime-sub">{{ isEn ? ({ recovery: 'Growth Up \xB7 Inflation Down', overheat: 'Growth Up \xB7 Inflation Up', recession: 'Growth Down \xB7 Inflation Down', stagflation: 'Growth Down \xB7 Inflation Up' }[rawData.regime] || '') : ({ recovery: '\u589E\u957F\u4E0A\u884C \xB7 \u901A\u80C0\u56DE\u843D', overheat: '\u589E\u957F\u4E0A\u884C \xB7 \u901A\u80C0\u62AC\u5347', recession: '\u589E\u957F\u56DE\u843D \xB7 \u901A\u80C0\u56DE\u843D', stagflation: '\u589E\u957F\u56DE\u843D \xB7 \u901A\u80C0\u62AC\u5347' }[rawData.regime] || '') }}</span>
            </div>
            <aui-tooltip :title="L('AI Cycle Analysis', 'AI \u5468\u671F\u63A8\u6F14')">
              <button type="button" class="ft-icon-btn mc2-ai-btn" :aria-label="L('AI Analysis', 'AI \u7814\u5224')"
                      @click="$emit('ask-ai', L('Merrill Clock is currently in ' + (rawData.regime || '-') + ' (Growth ' + rawData.growth_score + ', Inflation ' + rawData.inflation_score + ', USD Liquidity ' + rawData.liquidity_score + '). Provide cross-asset allocation and risk advice.', '\u5F53\u524D\u7F8E\u6797\u65F6\u949F\u5904\u4E8E' + (rawData.regime_label || rawData.regime) + '\uFF0C\u589E\u957F\u52A8\u80FD' + rawData.growth_score + '\u3001\u901A\u80C0\u538B\u529B' + rawData.inflation_score + '\u3001\u7F8E\u5143\u6D41\u52A8\u6027' + rawData.liquidity_score + '\uFF0C\u8BF7\u7ED9\u51FA\u5927\u7C7B\u8D44\u4EA7\u914D\u7F6E\u4E0E\u98CE\u63A7\u5EFA\u8BAE'))">
                <span style="display:inline-flex;width:12px;height:12px" v-html="SPARKLE_SVG"></span>
              </button>
            </aui-tooltip>
          </div>

          <div class="mc2-quads">
            <div v-for="q in [
              { id: 'recovery', name: '\u590D\u82CF\u671F', sub: '\u589E\u957F\u2191 \u901A\u80C0\u2193', asset: '\u80A1\u7968 \xB7 \u6210\u957F' },
              { id: 'overheat', name: '\u8FC7\u70ED\u671F', sub: '\u589E\u957F\u2191 \u901A\u80C0\u2191', asset: '\u5927\u5B97 \xB7 \u5468\u671F' },
              { id: 'recession', name: '\u8870\u9000\u671F', sub: '\u589E\u957F\u2193 \u901A\u80C0\u2193', asset: '\u56FD\u503A \xB7 \u7EA2\u5229' },
              { id: 'stagflation', name: '\u6EDE\u80C0\u671F', sub: '\u589E\u957F\u2193 \u901A\u80C0\u2191', asset: '\u9EC4\u91D1 \xB7 \u73B0\u91D1' },
            ]" :key="q.id" :class="['mc2-quad', rawData.regime === q.id ? 'on' : '']">
              <div class="mc2-quad-top">
                <span class="mc2-quad-name">{{ q.name }}</span>
                <span class="mc2-quad-sub">{{ q.sub }}</span>
              </div>
              <div class="mc2-quad-asset">{{ q.asset }}</div>
            </div>
          </div>

          <div class="mc2-factors">
            <div v-for="m in [
              { lbl: '\u589E\u957F\u52A8\u80FD', val: Number(rawData.growth_score) || 0 },
              { lbl: '\u901A\u80C0\u538B\u529B', val: Number(rawData.inflation_score) || 0 },
              { lbl: '\u7F8E\u5143\u6D41\u52A8\u6027', val: Number(rawData.liquidity_score) || 0 },
            ]" :key="m.lbl" class="mc2-factor-row">
              <span class="mc2-factor-lbl">{{ m.lbl }}</span>
              <div class="mc2-bar-track">
                <div class="mc2-bar-zero"></div>
                <div :class="['mc2-bar-fill', m.val >= 0 ? 'pos' : 'neg']"
                     :style="m.val >= 0
                       ? { left: '50%', width: Math.min(50, Math.abs(m.val) / 2) + '%' }
                       : { right: '50%', width: Math.min(50, Math.abs(m.val) / 2) + '%' }"></div>
              </div>
              <span :class="['mc2-factor-val', 'ft-mono', m.val > 0 ? 'pos' : (m.val < 0 ? 'neg' : '')]">
                {{ m.val > 0 ? '+' : '' }}{{ m.val }}
              </span>
            </div>
          </div>

          <div class="mc2-alloc">
            <span class="mc2-alloc-k">\u4E3B\u7EBF\u914D\u7F6E</span>
            <span class="mc2-alloc-v">{{ rawData.playbook }}</span>
          </div>

          <div v-if="rawData.signals && rawData.signals.length && boxH >= 245" class="mc2-probes">
            <div v-for="sg in rawData.signals" :key="sg.secid" class="mc2-probe" @click="$emit('pick-symbol', sg)">
              <span class="mc2-probe-nm">{{ sg.name.replace('COMEX', '').replace('\u5E03\u4F26\u7279', '\u5E03\u6CB9') }}</span>
              <span class="mc2-probe-v ft-mono" :style="{ color: sg.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">
                {{ sg.r20 >= 0 ? '+' : '' }}{{ sg.r20 }}%
              </span>
            </div>
          </div>
        </template>
      </div>

      <div v-else-if="type === 'market_breadth'" class="qw-wrap" style="padding:6px 8px;gap:6px">
        <div class="mb-top">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
            <span class="fin-stat-txt" :style="{ color: breadthStats.tempColor }">{{ breadthStats.temp }}</span>
            <span class="ft-mono" style="font-size:11px;font-weight:700">
              <span style="color:var(--up)">\u6DA8 {{ breadthStats.up }}</span>
              <span class="hint"> / </span>
              <span style="color:var(--down)">\u8DCC {{ breadthStats.down }}</span>
              <span class="hint"> \xB7 \u5747\u5E45 </span>
              <span :style="{ color: breadthStats.avgPct >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(breadthStats.avgPct) }}</span>
            </span>
          </div>
          <div class="ft-breadth-bar" style="height:6px;margin-top:5px">
            <div :style="{ width: breadthStats.upPct + '%', background: 'var(--up)' }"></div>
            <div :style="{ width: (100 - breadthStats.upPct) + '%', background: 'var(--down)' }"></div>
          </div>
          <div class="qw-kpi-strip" style="margin-top:4px;padding:0;border:0">
            <div class="qw-kpi-mini"><span class="hint">\u4E0A\u6DA8\u5360\u6BD4</span><b class="ft-mono">{{ breadthStats.upPct }}%</b></div>
            <div class="qw-kpi-mini"><span class="hint">\u51C0\u6D41\u5165\u677F\u5757</span><b class="ft-mono">{{ breadthStats.inflowUp }}/{{ breadthStats.total }}</b></div>
            <div class="qw-kpi-mini"><span class="hint">\u9996\u5C3E\u79BB\u6563</span><b class="ft-mono">{{ breadthStats.dispersion }}%</b></div>
          </div>
        </div>
        <div class="qw-chart-stage" style="padding:0">
          <o2-echarts v-if="computedOption" ref="chartRef" :option="computedOption" :theme="theme" height="100%" />
          <div v-else class="hint" style="display:grid;place-items:center;flex:1;font-size:11.5px">\u7B49\u5F85\u677F\u5757\u6570\u636E\u2026</div>
        </div>
      </div>

      <div v-else-if="type === 'commodity_dashboard'" class="qw-scroll" style="gap:6px;padding:6px 8px">
        <div v-if="!commodityTiles.length" class="hint" style="padding:18px;text-align:center">\u52A0\u8F7D\u4E2D\u2026</div>
        <div v-else class="cd-grid">
          <div v-for="it in commodityTiles" :key="it.secid" class="cd-tile"
               :class="(it.pct || 0) >= 1.5 ? 'hot' : ((it.pct || 0) <= -1.5 ? 'cold' : '')"
               @click="$emit('pick-symbol', it)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
              <span style="font-size:11px;font-weight:600;color:var(--foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ it.name }}</span>
              <span class="hint" style="font-size:9.5px;flex:none">{{ it.grp }}</span>
            </div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:4px;margin-top:2px">
              <b class="ft-mono" style="font-size:12.5px;color:var(--foreground)">{{ fmtSmallPrice(it.price) }}</b>
              <span class="ft-mono" style="font-size:11px;font-weight:700" :style="{ color: (it.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
                {{ fmtPctTxt(it.pct) }}
              </span>
            </div>
          </div>
        </div>
        <div v-if="chokepoints && chokepoints.length" class="mc-playbook" style="margin-top:auto">
          <span class="hint" style="font-size:10px">\u822A\u9053</span>
          <span class="ft-mono" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
            {{ chokepoints.slice(0, 3).map(c => String(c.portname || '').replace(' Strait','').replace(' Canal','') + ' ' + (c.n_total || 0)).join(' \xB7 ') }}
          </span>
        </div>
      </div>

      <div v-else-if="type === 'rate_spread_watch'" class="qw-scroll" style="gap:7px;padding:7px 8px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <span :class="['fin-stat-txt', rateSpreadMetrics.curveCls]">{{ rateSpreadMetrics.curveState }}</span>
          <button type="button" class="ft-chip" @click="$emit('ask-ai', L('Analyze equity/bond transmission given UST 10Y-2Y spread ' + (rateSpreadMetrics.s10_2 ?? '-') + 'bp, 10Y ' + (rateSpreadMetrics.r10 ?? '-') + '%, CNH and DXY.', '\u8BF7\u7ED3\u5408\u5F53\u524D\u7F8E\u503A10Y-2Y\u5229\u5DEE ' + (rateSpreadMetrics.s10_2 ?? '-') + 'bp\u300110Y ' + (rateSpreadMetrics.r10 ?? '-') + '% \u53CA\u79BB\u5CB8\u4EBA\u6C11\u5E01\u4E0E\u7F8E\u5143\u6307\u6570\u8D70\u52BF\uFF0C\u5206\u6790\u5229\u7387\u4E0E\u6C47\u7387\u5BF9\u80A1\u503A\u8D44\u4EA7\u7684\u4F20\u5BFC\u5F71\u54CD'))">{{ L('Analyze', '\u7814\u5224') }}</button>
        </div>
        <div class="rs-grid">
          <div class="rs-card">
            <span class="hint">\u7F8E\u503A 10Y-2Y</span>
            <b class="ft-mono" :style="{ color: rateSpreadMetrics.s10_2 != null && rateSpreadMetrics.s10_2 < 0 ? 'var(--down)' : 'var(--up)' }">
              {{ rateSpreadMetrics.s10_2 != null ? ((rateSpreadMetrics.s10_2 >= 0 ? '+' : '') + rateSpreadMetrics.s10_2 + ' bp') : '-' }}
            </b>
          </div>
          <div class="rs-card">
            <span class="hint">\u7F8E\u503A 10Y-3M</span>
            <b class="ft-mono" :style="{ color: rateSpreadMetrics.s10_3m != null && rateSpreadMetrics.s10_3m < 0 ? 'var(--down)' : 'var(--up)' }">
              {{ rateSpreadMetrics.s10_3m != null ? ((rateSpreadMetrics.s10_3m >= 0 ? '+' : '') + rateSpreadMetrics.s10_3m + ' bp') : '-' }}
            </b>
          </div>
          <div class="rs-card">
            <span class="hint">US 10Y</span>
            <b class="ft-mono">{{ rateSpreadMetrics.r10 != null ? (rateSpreadMetrics.r10.toFixed(2) + '%') : '-' }}</b>
          </div>
          <div class="rs-card">
            <span class="hint">US 2Y</span>
            <b class="ft-mono">{{ rateSpreadMetrics.r2 != null ? (rateSpreadMetrics.r2.toFixed(2) + '%') : '-' }}</b>
          </div>
        </div>
        <div v-if="rateSpreadMetrics.fxItems.length || rateSpreadMetrics.bondItems.length" style="display:flex;flex-direction:column;gap:3px">
          <div v-for="it in [...rateSpreadMetrics.fxItems, ...rateSpreadMetrics.bondItems]" :key="it.secid"
               class="rs-row" @click="$emit('pick-symbol', it)">
            <span style="font-weight:600;color:var(--foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ it.name }}</span>
            <span class="ft-mono">{{ fmtSmallPrice(it.price) }}</span>
            <span class="ft-mono" style="font-weight:700;text-align:right" :style="{ color: (it.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(it.pct) }}</span>
          </div>
        </div>
      </div>

      <div v-else-if="type === 'intel_catalyst'" class="qw-wrap">
        <div class="qw-ctrl">
          <div class="qw-pills">
            <button v-for="cf in [{id:'all',l:'\u5168\u90E8'},{id:'high',l:'\u9AD8\u51B2\u51FB'},{id:'bullish',l:'\u5229\u591A'},{id:'bearish',l:'\u5229\u7A7A'}]" :key="cf.id" type="button"
                    :class="['ft-chip', catalystFilter === cf.id ? 'on' : '']"
                    @click="catalystFilter = cf.id; emitConfig({ catalystFilter: cf.id })">{{ cf.l }}</button>
          </div>
          <span class="ft-mono" style="margin-left:auto;font-size:10.5px">
            <b style="color:var(--up)">\u591A {{ catalystData.bull }}</b> \xB7 <b style="color:var(--down)">\u7A7A {{ catalystData.bear }}</b>
          </span>
          <div class="ft-breadth-bar" style="width:100%;height:4px">
            <div :style="{ width: catalystData.bullPct + '%', background: 'var(--up)' }"></div>
            <div :style="{ width: (100 - catalystData.bullPct) + '%', background: 'var(--down)' }"></div>
          </div>
        </div>
        <div class="qw-scroll" style="gap:4px;padding:5px 7px">
          <div v-if="!catalystData.rows.length" class="hint" style="padding:18px;text-align:center">{{ L('No catalyst wires yet', '\u6682\u65E0\u50AC\u5316\u5FEB\u8BAF') }}</div>
          <div v-for="it in catalystData.rows" :key="it.id" class="ic-row">
            <span style="width:3px;height:14px;border-radius:1.5px;flex:none"
                  :style="{ background: it.sentiment === 'bullish' ? 'var(--up)' : (it.sentiment === 'bearish' ? 'var(--down)' : 'var(--border)') }"></span>
            <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--foreground)" :title="newsTitle(it)">
              {{ newsTitle(it) }}
            </span>
            <button type="button" class="ft-chip" style="flex:none"
                    @click.stop="$emit('ask-ai', L('As an event-driven analyst, analyze the supply-chain and asset impact of this catalyst: ', '\u8BF7\u4F5C\u4E3A\u4E8B\u4EF6\u9A71\u52A8\u5206\u6790\u5E08\uFF0C\u63A8\u6F14\u8BE5\u50AC\u5316\u4E8B\u4EF6\u5BF9\u76F8\u5173\u4EA7\u4E1A\u94FE\u4E0E\u8D44\u4EA7\u7684\u5F71\u54CD\uFF1A') + newsTitle(it))">{{ L('Analyze', '\u63A8\u6F14') }}</button>
          </div>
        </div>
      </div>

      <div v-else-if="type === 'style_factor' && styleView === 'rank'" class="sf-board">
        <div v-if="!styleRankBoard.rows.length" class="hint" style="display:flex;align-items:center;justify-content:center;flex:1;font-size:12px">
          {{ loading ? L('Loading\u2026', '\u52A0\u8F7D\u4E2D\u2026') : L('No style rotation data', '\u6682\u65E0\u98CE\u683C\u8F6E\u52A8\u6570\u636E') }}
        </div>
        <template v-else>
          <div class="sf-table-head">
            <span class="sf-col-name">\u98CE\u683C</span>
            <span v-if="boxW >= 340" class="sf-col-bar">20D \u76F8\u5BF9\u52A8\u91CF</span>
            <span class="sf-col-num">5D</span>
            <span class="sf-col-num">20D</span>
            <span v-if="boxW >= 290" class="sf-col-num">60D</span>
          </div>
          <div class="sf-rows">
            <div v-for="row in styleRankBoard.rows" :key="row.style" class="sf-row" @click="$emit('pick-symbol', row)">
              <div class="sf-col-name">
                <span :class="['sf-dot', row.cueCls]"></span>
                <span class="sf-style-name" :title="row.name || row.style">{{ row.style }}</span>
              </div>
              <div v-if="boxW >= 340" class="sf-col-bar">
                <div class="sf-div-track">
                  <span class="sf-div-zero"></span>
                  <span v-if="row.r20 >= 0" class="sf-div-fill pos" :style="{ width: (row.barPct / 2) + '%' }"></span>
                  <span v-else class="sf-div-fill neg" :style="{ width: (row.barPct / 2) + '%' }"></span>
                </div>
              </div>
              <span class="sf-col-num ft-mono" :style="{ color: row.r5 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(row.r5) }}</span>
              <span class="sf-col-num ft-mono strong" :style="{ color: row.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(row.r20) }}</span>
              <span v-if="boxW >= 290" class="sf-col-num ft-mono muted-val" :style="{ color: row.r60 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(row.r60) }}</span>
            </div>
          </div>
        </template>
      </div>

      <div v-else-if="type === 'pro_kline'" class="qw-chart-stage" style="padding:0">
        <pro-kline-v5 ref="chartRef"
                      :data="rawData"
                      :theme="theme"
                      :secid="secid"
                      :interval="interval"
                      :overlays="klineOverlays"
                      :redlines="proKlineRedlines"
                      :loading="loading"
                      :want-snapshot="!liveWidgetThumbStore['pro_kline']"
                      @snapshot="onAutoSnapshot"
                      @pick-marker="(mk) => $emit('pick-marker', mk)" />
      </div>

      <div v-else class="qw-chart-stage" :style="isCustomLightweight ? { padding: 0 } : undefined">
        <lightweight-live-chart v-if="isCustomLightweight" ref="chartRef"
                                :spec="computedOption"
                                :theme="theme"
                                :widget-id="(config && config.customWidgetId) || ''"
                                :want-snapshot="type === 'custom_echarts' && !!(customRecord && (!customRecord.thumbnail || String(customRecord.thumbnail).startsWith('data:image/svg+xml')))"
                                @snapshot="onAutoSnapshot" />
        <o2-echarts v-else-if="computedOption" ref="chartRef"
                    :option="computedOption" :theme="theme" height="100%"
                    :in-card="type === 'custom_echarts'"
                    :responsive="type !== 'custom_echarts' || (config && config.fitMode) !== 'raw'"
                    :want-snapshot="type === 'custom_echarts' ? !!(customRecord && (!customRecord.thumbnail || String(customRecord.thumbnail).startsWith('data:image/svg+xml'))) : !liveWidgetThumbStore[type]"
                    @snapshot="onAutoSnapshot"
                    @chart-click="onChartClick" />
        <div v-else-if="loading" class="o2-skel-chart-inline" aria-hidden="true">
          <div class="o2-skel-bars">
            <span v-for="(h, bi) in [30,46,38,58,52,70,62,80,66,54,74,84]" :key="'qws-' + bi"
                  class="o2-skel" :style="{ height: h + '%' }"></span>
          </div>
          <span class="o2-skel" style="width:100%;height:8px"></span>
        </div>
        <div v-else class="hint" style="display:flex;align-items:center;justify-content:center;flex:1;font-size:12px">
          {{ rawData && rawData.error ? rawData.error : '\u6682\u65E0\u6570\u636E' }}
        </div>
      </div>
    </div>
  `},ri={components:{"symbol-picker":gt},props:{open:{type:Boolean,default:!1},widget:{type:Object,default:null},scope:{type:String,default:"dashboard"},watchlist:{type:Array,default:()=>[]}},emits:["update:open","patch-widget","save-as-custom","toggle-watchlist","refresh-custom-widgets","ask-ai-build"],setup(t,{emit:n}){let p=x(""),s=x("\u9884\u8B66\u7EBF"),k=x("#f43f5e"),i=x(""),P=x(""),z=x(""),W=x("{}"),_=x("daily"),F=x(""),Y=x(!1),U=x([]),B=!1,G=N(()=>t.widget||null),D=N(()=>G.value&&G.value.config||{});async function H(){if(!B){B=!0;try{let c=await fetch("/api/widgets/sdk").then(y=>y.json());c&&c.ok&&Array.isArray(c.templates)&&(U.value=c.templates)}catch{}}}be(()=>[t.open,G.value&&G.value.id],()=>{if(P.value="",F.value="",G.value&&G.value.type==="custom_echarts"){H();try{i.value=JSON.stringify(D.value&&D.value.option||{},null,2)}catch{i.value="{}"}z.value=String(D.value&&D.value.code||""),_.value=String(D.value&&D.value.refreshPolicy||(z.value?"daily":"manual"));try{W.value=JSON.stringify(D.value&&D.value.params||{},null,2)}catch{W.value="{}"}}});function Q(c){G.value&&n("patch-widget",{title:c})}function w(c){G.value&&n("patch-widget",{config:{...D.value,...c}})}let $=N(()=>({...Ue,...D.value.overlays||{},boll:D.value.overlays&&D.value.overlays.boll!==void 0?!!D.value.overlays.boll:D.value.showBoll!==!1}));function K(c){let y={...$.value,[c]:!$.value[c]};w({overlays:y,showBoll:y.boll})}let r=N(()=>qt(D.value));function h(){let c=Number(p.value);if(!Number.isFinite(c)||String(p.value).trim()===""){ae.warning("\u8BF7\u8F93\u5165\u6709\u6548\u4EF7\u683C\u6570\u503C");return}let y=[...r.value,{price:c,label:(s.value||"\u9884\u8B66\u7EBF").trim(),color:k.value||"#f43f5e"}];w({redlines:y,redline:"",redlineLabel:""}),p.value=""}function J(c){let y=r.value.slice();if(c<0||c>=y.length)return;let O=y[c],oe=y.filter((he,Ze)=>Ze!==c);w({redlines:oe,redline:"",redlineLabel:""});let ee=Ae(O&&(O.label||O.price)||"\u7EA2\u7EBF");Ce({message:`\u7EA2\u7EBF\u300C${ee}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let he=r.value.slice();he.splice(Math.min(c,he.length),0,O),w({redlines:he,redline:"",redlineLabel:""})}})}let V=N(()=>Le(D.value.customSymbols||D.value.secids));function I(c){if(!c||!c.secid||V.value.some(O=>O.secid===c.secid))return;if(V.value.length>=6){ae.info("\u6700\u591A\u9009\u62E9 6 \u53EA\u6807\u7684");return}let y=[...V.value,{secid:c.secid,name:c.name||c.symbol||c.secid}];w({group:"custom",customSymbols:y,secids:y.map(O=>O.secid).join(",")})}function u(c){if(V.value.length<=2){ae.info("\u81F3\u5C11\u4FDD\u7559 2 \u53EA\u5BF9\u6BD4\u6807\u7684");return}let y=V.value.findIndex(ee=>ee.secid===c);if(y<0)return;let O=V.value[y],oe=V.value.filter(ee=>ee.secid!==c);w({group:"custom",customSymbols:oe,secids:oe.map(ee=>ee.secid).join(",")}),Ce({message:`\u5BF9\u6BD4\u6807\u7684\u300C${Ae(O.name||c)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let ee=V.value.slice();ee.some(he=>he.secid===O.secid)||(ee.splice(Math.min(y,ee.length),0,O),w({group:"custom",customSymbols:ee,secids:ee.map(he=>he.secid).join(",")}))}})}let T=N(()=>Le(D.value.barcodeSymbols));function f(c){if(!c||!c.secid||T.value.some(O=>O.secid===c.secid))return;let y=[...T.value,{secid:c.secid,name:c.name||c.symbol||c.secid}];w({poolMode:"custom",barcodeSymbols:y})}function m(c){let y=T.value.findIndex(ee=>ee.secid===c);if(y<0)return;let O=T.value[y],oe=T.value.filter(ee=>ee.secid!==c);w({poolMode:"custom",barcodeSymbols:oe}),Ce({message:`\u6807\u7684\u300C${Ae(O.name||c)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let ee=T.value.slice();ee.some(he=>he.secid===O.secid)||(ee.splice(Math.min(y,ee.length),0,O),w({poolMode:"custom",barcodeSymbols:ee}))}})}let E=N(()=>Array.isArray(D.value.extraSymbols)?D.value.extraSymbols:[]);function X(c){if(!c||!c.secid||E.value.some(O=>O.secid===c.secid))return;let y=[...E.value,{secid:c.secid,symbol:c.symbol||c.secid,name:c.name||c.symbol||c.secid}];w({extraSymbols:y})}function de(c){let y=E.value.findIndex(oe=>oe.secid===c);if(y<0)return;let O=E.value[y];w({extraSymbols:E.value.filter(oe=>oe.secid!==c)}),Ce({message:`\u9762\u677F\u6807\u7684\u300C${Ae(O.name||O.symbol||c)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let oe=E.value.slice();oe.some(ee=>ee.secid===O.secid)||(oe.splice(Math.min(y,oe.length),0,O),w({extraSymbols:oe}))}})}function ne(){try{let c=JSON.parse(i.value||"{}");if(!c||typeof c!="object")throw new Error("\u5FC5\u987B\u4E3A JSON \u5BF9\u8C61");P.value="",w({option:c}),ae.success("\u5DF2\u5E94\u7528\u56FE\u8868\u914D\u7F6E")}catch(c){P.value="JSON \u8BED\u6CD5\u9519\u8BEF\uFF1A"+c.message}}function ce(c){let y=(U.value||[]).find(O=>O.id===c);if(y){z.value=y.code||"",_.value=y.refreshPolicy||"daily";try{W.value=JSON.stringify(y.params||{},null,2)}catch{W.value="{}"}F.value=""}}async function re(){let c=String(z.value||"").trim();if(!c){F.value="\u8BF7\u5148\u8F93\u5165 def build(ctx, params): \u8BA1\u7B97\u4EE3\u7801\uFF0C\u6216\u4ECE\u4E0A\u65B9\u9009\u62E9\u4E00\u4E2A\u6A21\u677F";return}let y={};try{if(y=JSON.parse(W.value||"{}"),!y||typeof y!="object"||Array.isArray(y))throw new Error("\u53C2\u6570\u5FC5\u987B\u662F JSON \u5BF9\u8C61")}catch(O){F.value="\u53C2\u6570 JSON \u9519\u8BEF\uFF1A"+O.message;return}Y.value=!0,F.value="";try{let O=await fetch("/api/widgets/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:D.value&&D.value.customWidgetId||"",code:c,params:y,refreshPolicy:_.value,persistSpec:!0})}).then(oe=>oe.json());if(O&&O.ok&&O.option){w({code:c,params:y,refreshPolicy:_.value,option:O.option,lastRunAt:O.lastRunAt||Math.floor(Date.now()/1e3),lastError:""});try{i.value=JSON.stringify(O.option,null,2)}catch{}n("refresh-custom-widgets"),ae.success(`\u6D3B\u6570\u636E\u8BA1\u7B97\u6210\u529F\u5E76\u5DF2\u66F4\u65B0\u56FE\u8868\uFF08${O.elapsedMs||0}ms\uFF09`)}else F.value=O&&O.error||"\u811A\u672C\u6267\u884C\u5931\u8D25"}catch(O){F.value="\u8BF7\u6C42\u5931\u8D25\uFF1A"+String(O)}finally{Y.value=!1}}let b=x(!1),L=x("15m"),j=ft.filter(c=>c.id!=="manual");be(_,c=>{c&&c!=="manual"&&(L.value=c)},{immediate:!0});function ye(c){let y=c?L.value||"15m":"manual";_.value=y,w({refreshPolicy:y})}function ge(c){let y=String(c&&c.target&&c.target.value||"manual");_.value=y,w({refreshPolicy:y})}function le(){if(!G.value)return;let c=D.value&&D.value.customWidgetId||"",y=G.value.title||R("this widget","\u8BE5\u56FE\u8868\u6A21\u5757"),O=c?`(widget_id: ${c})`:"";n("update:open",!1),n("ask-ai-build",R(`Modify widget "${y}" in-place ${O}: `,`\u8BF7\u539F\u5730\u6539\u9020\u6A21\u5757\u300C${y}\u300D${O}\uFF1A`))}return{w:G,cfg:D,overlays:$,redlines:r,newRedPrice:p,newRedLabel:s,newRedColor:k,customSymbols:V,barcodeSymbols:T,extraPanelSymbols:E,jsonDraft:i,jsonErr:P,codeDraft:z,paramsDraft:W,refreshPolicyDraft:_,liveErr:F,liveRunning:Y,liveTemplates:U,showStaticJson:b,AUTO_POLICY_OPTS:j,REFRESH_POLICY_OPTS:ft,L:R,REBASED_GROUPS:_e,FORMULA_PRESETS:bt,FACTOR_PACKS:yt,CORR_GROUPS:Ft,patchTitle:Q,patchCfg:w,toggleOverlay:K,addRedline:h,removeRedline:J,addCompareSym:I,removeCompareSym:u,addBarcodeSym:f,removeBarcodeSym:m,addPanelSym:X,removePanelSym:de,applyJsonOption:ne,pickLiveTemplate:ce,runAndSaveLiveCode:re,onToggleAutoRefresh:ye,onPolicySelectChange:ge,askAiModifyCustom:le,PLAY_SVG:$a,SPARKLE_SVG:Je,REFRESH_SVG:Ke}},template:`
    <aui-drawer :open="open" :width="380" placement="right"
              :title="w ? (w.title || w.type) : '\u6A21\u5757\u8BBE\u7F6E'"
              @close="$emit('update:open', false)">
      <div v-if="w" class="wcd-body">
        <div class="wcd-sec">
          <div class="wcd-sec-title">\u57FA\u7840</div>
          <div class="wcd-row">
            <span class="hint">\u6807\u9898</span>
            <a-input :value="w.title" size="small" @update:value="patchTitle" placeholder="\u6A21\u5757\u6807\u9898" />
          </div>
        </div>

        <template v-if="w.type === 'pro_kline'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u6807\u7684\u4E0E\u5468\u671F</div>
            <div class="wcd-row">
              <span class="hint">\u6807\u7684</span>
              <symbol-picker :model-value="cfg.secid || '0.399300'" :label="cfg.secidName || ''" :watchlist="watchlist"
                             @pick="(it) => patchCfg({ secid: it.secid, secidName: it.name || it.symbol || it.secid })"
                             @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div class="wcd-row">
              <span class="hint">\u5468\u671F</span>
              <div class="o2-text-tabs">
                <button v-for="iv in ['1d','1w','1M']" :key="iv" type="button"
                        :class="['o2-text-tab', (cfg.interval || '1d') === iv ? 'on' : '']"
                        @click="patchCfg({ interval: iv })">{{ iv.toUpperCase() }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">K\u7EBF\u6570</span>
              <div class="o2-text-tabs">
                <button v-for="n in [60, 120, 180, 240]" :key="n" type="button"
                        :class="['o2-text-tab', (Number(cfg.limit) || 120) === n ? 'on' : '']"
                        @click="patchCfg({ limit: n })">{{ n }}</button>
              </div>
            </div>
          </div>

          <div class="wcd-sec">
            <div class="wcd-sec-title">\u4E3B\u56FE\u53E0\u52A0</div>
            <div class="wcd-ind-grid">
              <button v-for="it in [{k:'ma5',l:'MA5'},{k:'ma10',l:'MA10'},{k:'ma20',l:'MA20'},{k:'ma60',l:'MA60'},{k:'ema12',l:'EMA12'},{k:'ema26',l:'EMA26'},{k:'boll',l:'BOLL'}]"
                      :key="it.k" type="button" :class="['wcd-ind-btn', overlays[it.k] ? 'on' : '']"
                      @click="toggleOverlay(it.k)">{{ it.l }}</button>
            </div>
          </div>

          <div class="wcd-sec">
            <div class="wcd-sec-title">\u526F\u56FE\u7A97\u683C</div>
            <div class="wcd-ind-grid cols-3">
              <button v-for="it in [{k:'vol',l:'VOL'},{k:'macd',l:'MACD'},{k:'rsi',l:'RSI14'}]"
                      :key="it.k" type="button" :class="['wcd-ind-btn', overlays[it.k] ? 'on' : '']"
                      @click="toggleOverlay(it.k)">{{ it.l }}</button>
            </div>
          </div>

          <div class="wcd-sec">
            <div class="wcd-sec-title">\u4EF7\u683C\u53C2\u8003\u7EBF</div>
            <div class="wcd-rl-form">
              <a-input v-model:value="newRedPrice" size="small" type="number" placeholder="\u4EF7\u4F4D" style="width:82px" />
              <a-input v-model:value="newRedLabel" size="small" placeholder="\u6807\u7B7E" style="flex:1" />
              <label class="wcd-color-dot" :style="{ background: newRedColor }" title="\u7EBF\u6761\u989C\u8272">
                <input v-model="newRedColor" type="color" />
              </label>
              <button type="button" class="wcd-add-btn" title="\u6DFB\u52A0\u6C34\u5E73\u7EBF" @click="addRedline">+</button>
            </div>
            <div v-if="redlines.length" class="wcd-rl-list">
              <div v-for="(rl, idx) in redlines" :key="idx" class="wcd-rl-item">
                <span class="wcd-rl-swatch" :style="{ background: rl.color }"></span>
                <span class="ft-mono" style="font-weight:600;font-size:12px">{{ rl.price }}</span>
                <span class="hint" style="flex:1;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ rl.label }}</span>
                <button type="button" class="ft-ico-btn danger" @click="removeRedline(idx)">\xD7</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'watchlist_slot' || w.type === 'kline_main'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u6807\u7684\u4E0E\u5468\u671F</div>
            <div class="wcd-row">
              <span class="hint">\u9501\u5B9A\u6807\u7684</span>
              <symbol-picker :model-value="cfg.secid || ''" :label="cfg.secidName || ''" :watchlist="watchlist"
                             placeholder="\u8DDF\u968F\u5F53\u524D\u9009\u4E2D\u6807\u7684"
                             @pick="(it) => patchCfg({ secid: it.secid, symbol: it.symbol || it.secid, secidName: it.name || it.symbol || it.secid })"
                             @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div class="wcd-row">
              <span class="hint">\u5468\u671F</span>
              <div class="o2-text-tabs">
                <button v-for="iv in ['1d','1w','1M']" :key="iv" type="button"
                        :class="['o2-text-tab', (cfg.interval || '1d') === iv ? 'on' : '']"
                        @click="patchCfg({ interval: iv })">{{ iv.toUpperCase() }}</button>
              </div>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u53E0\u52A0\u4E0E\u4E8B\u4EF6</div>
            <div class="wcd-ind-grid">
              <button type="button" :class="['wcd-ind-btn', cfg.showMa !== false ? 'on' : '']" @click="patchCfg({ showMa: cfg.showMa === false })">MA5/20</button>
              <button type="button" :class="['wcd-ind-btn', !!cfg.showBoll ? 'on' : '']" @click="patchCfg({ showBoll: !cfg.showBoll })">BOLL</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showVol !== false ? 'on' : '']" @click="patchCfg({ showVol: cfg.showVol === false })">\u91CF\u80FD</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showMarkers !== false ? 'on' : '']" @click="patchCfg({ showMarkers: cfg.showMarkers === false })">\u4E8B\u4EF6</button>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u4EF7\u683C\u53C2\u8003\u7EBF</div>
            <div class="wcd-rl-form">
              <a-input v-model:value="newRedPrice" size="small" type="number" placeholder="\u4EF7\u4F4D" style="width:82px" />
              <a-input v-model:value="newRedLabel" size="small" placeholder="\u6807\u7B7E" style="flex:1" />
              <label class="wcd-color-dot" :style="{ background: newRedColor }" title="\u7EBF\u6761\u989C\u8272">
                <input v-model="newRedColor" type="color" />
              </label>
              <button type="button" class="wcd-add-btn" title="\u6DFB\u52A0\u6C34\u5E73\u7EBF" @click="addRedline">+</button>
            </div>
            <div v-if="redlines.length" class="wcd-rl-list">
              <div v-for="(rl, idx) in redlines" :key="idx" class="wcd-rl-item">
                <span class="wcd-rl-swatch" :style="{ background: rl.color }"></span>
                <span class="ft-mono" style="font-weight:600;font-size:12px">{{ rl.price }}</span>
                <span class="hint" style="flex:1;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ rl.label }}</span>
                <button type="button" class="ft-ico-btn danger" @click="removeRedline(idx)">\xD7</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'rebased_compare'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u5BF9\u6BD4\u6807\u7684\u4E0E\u7A97\u53E3</div>
            <div class="wcd-row">
              <span class="hint">\u9884\u8BBE\u7EC4</span>
              <select :value="cfg.group || 'cn_bluechip'" class="wcd-sel"
                      @change="(e) => patchCfg({ group: e.target.value, secids: e.target.value === 'custom' ? customSymbols.map(x => x.secid).join(',') : '' })">
                <option v-for="g in REBASED_GROUPS" :key="g.id" :value="g.id">{{ g.label }}</option>
                <option value="custom">\u81EA\u5B9A\u4E49\u7EC4\u5408</option>
              </select>
            </div>
            <div class="wcd-row">
              <span class="hint">\u6DFB\u52A0\u6807\u7684</span>
              <symbol-picker mode="add" :watchlist="watchlist" placeholder="\u641C\u7D22\u6807\u7684\u2026"
                             @pick="addCompareSym" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div v-if="customSymbols.length" class="sp-tags">
              <span v-for="it in customSymbols" :key="it.secid" class="sp-tag">
                <span>{{ it.name }}</span>
                <button type="button" @click="removeCompareSym(it.secid)">\xD7</button>
              </span>
            </div>
            <div class="wcd-row">
              <span class="hint">\u7A97\u53E3</span>
              <div class="o2-text-tabs">
                <button v-for="d in [30, 60, 90, 180, 250]" :key="d" type="button"
                        :class="['o2-text-tab', (Number(cfg.rebasedLimit) || 90) === d ? 'on' : '']"
                        @click="patchCfg({ rebasedLimit: d })">{{ d }}D</button>
              </div>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u6837\u5F0F\u9009\u9879</div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', cfg.smooth !== false ? 'on' : '']" @click="patchCfg({ smooth: cfg.smooth === false })">\u5E73\u6ED1\u66F2\u7EBF</button>
              <button type="button" :class="['wcd-ind-btn', cfg.zeroLine !== false ? 'on' : '']" @click="patchCfg({ zeroLine: cfg.zeroLine === false })">\u96F6\u8F74</button>
              <button type="button" :class="['wcd-ind-btn', !!cfg.areaFill ? 'on' : '']" @click="patchCfg({ areaFill: !cfg.areaFill })">\u9762\u79EF\u586B\u5145</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'ust_spread_dual'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">{{ L('Range', '\u65F6\u95F4\u533A\u95F4') }}</div>
            <div class="wcd-row">
              <span class="hint">{{ L('Window', '\u7A97\u53E3') }}</span>
              <div class="o2-text-tabs">
                <button v-for="rg in ['6m','1y','2y','5y']" :key="rg" type="button"
                        :class="['o2-text-tab', (cfg.range || '2y') === rg ? 'on' : '']"
                        @click="patchCfg({ range: rg })">{{ rg.toUpperCase() }}</button>
              </div>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">{{ L('Display', '\u663E\u793A\u9879') }}</div>
            <div class="wcd-ind-grid">
              <button type="button" :class="['wcd-ind-btn', cfg.showY10 !== false ? 'on' : '']" @click="patchCfg({ showY10: cfg.showY10 === false })">{{ L('10Y Yield', '10Y\u6536\u76CA\u7387') }}</button>
              <button type="button" :class="['wcd-ind-btn', cfg.zeroLine !== false ? 'on' : '']" @click="patchCfg({ zeroLine: cfg.zeroLine === false })">{{ L('Zero Line', '\u96F6\u8F74') }}</button>
              <button type="button" :class="['wcd-ind-btn', cfg.areaFill !== false ? 'on' : '']" @click="patchCfg({ areaFill: cfg.areaFill === false })">{{ L('Area Fill', '\u9762\u79EF\u586B\u5145') }}</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'formula_spread'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u5408\u6210\u516C\u5F0F</div>
            <div class="wcd-row">
              <span class="hint">\u6A21\u5F0F</span>
              <select :value="cfg.preset || 'gold_oil'" class="wcd-sel"
                      @change="(e) => patchCfg({ preset: e.target.value })">
                <option v-for="fp in FORMULA_PRESETS" :key="fp.id" :value="fp.id">{{ fp.label }}</option>
                <option value="custom">\u81EA\u5B9A\u4E49\u53CC\u6807\u7684</option>
              </select>
            </div>
            <template v-if="cfg.preset === 'custom'">
              <div class="wcd-row">
                <span class="hint">\u6807\u7684 A</span>
                <symbol-picker :model-value="cfg.secid_a || '101.GC00Y'" :label="cfg.name_a || ''" :watchlist="watchlist"
                               @pick="(it) => patchCfg({ preset: 'custom', secid_a: it.secid, name_a: it.name || it.symbol })"
                               @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
              </div>
              <div class="wcd-row">
                <span class="hint">\u8FD0\u7B97</span>
                <div class="o2-text-tabs">
                  <button type="button" :class="['o2-text-tab', (cfg.op || 'ratio') === 'ratio' ? 'on' : '']" @click="patchCfg({ preset: 'custom', op: 'ratio' })">\u6BD4\u503C</button>
                  <button type="button" :class="['o2-text-tab', cfg.op === 'spread' ? 'on' : '']" @click="patchCfg({ preset: 'custom', op: 'spread' })">\u4EF7\u5DEE</button>
                </div>
              </div>
              <div class="wcd-row">
                <span class="hint">\u6807\u7684 B</span>
                <symbol-picker :model-value="cfg.secid_b || '112.B00Y'" :label="cfg.name_b || ''" :watchlist="watchlist"
                               @pick="(it) => patchCfg({ preset: 'custom', secid_b: it.secid, name_b: it.name || it.symbol })"
                               @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
              </div>
            </template>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u901A\u9053\u53C2\u8003\u7EBF</div>
            <div class="wcd-ind-grid">
              <button type="button" :class="['wcd-ind-btn', cfg.showMean !== false ? 'on' : '']" @click="patchCfg({ showMean: cfg.showMean === false })">\u5747\u503C</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showSigma1 !== false ? 'on' : '']" @click="patchCfg({ showSigma1: cfg.showSigma1 === false })">\xB11\u03C3</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showSigma2 !== false ? 'on' : '']" @click="patchCfg({ showSigma2: cfg.showSigma2 === false })">\xB12\u03C3</button>
              <button type="button" :class="['wcd-ind-btn', cfg.areaFill !== false ? 'on' : '']" @click="patchCfg({ areaFill: cfg.areaFill === false })">\u586B\u5145</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'percentile_barcode'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u6807\u7684\u6C60\u4E0E\u6392\u5E8F</div>
            <div class="wcd-ind-grid cols-3">
              <button v-for="pm in [{id:'default',l:'\u5168\u666F\u8D44\u4EA7'},{id:'watchlist',l:'\u81EA\u9009\u6807\u7684'},{id:'custom',l:'\u81EA\u5B9A\u4E49'}]" :key="pm.id"
                      type="button" :class="['wcd-ind-btn', (cfg.poolMode || 'default') === pm.id ? 'on' : '']"
                      @click="patchCfg({ poolMode: pm.id })">{{ pm.l }}</button>
            </div>
            <template v-if="cfg.poolMode === 'custom'">
              <div class="wcd-row">
                <span class="hint">\u6DFB\u52A0\u6807\u7684</span>
                <symbol-picker mode="add" :watchlist="watchlist" placeholder="\u641C\u7D22\u6807\u7684\u2026"
                               @pick="addBarcodeSym" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
              </div>
              <div v-if="barcodeSymbols.length" class="sp-tags">
                <span v-for="it in barcodeSymbols" :key="it.secid" class="sp-tag">
                  <span>{{ it.name }}</span>
                  <button type="button" @click="removeBarcodeSym(it.secid)">\xD7</button>
                </span>
              </div>
            </template>
            <div class="wcd-row">
              <span class="hint">\u6392\u5E8F</span>
              <div class="o2-text-tabs">
                <button type="button" :class="['o2-text-tab', (cfg.sortOrder || 'desc') === 'desc' ? 'on' : '']" @click="patchCfg({ sortOrder: 'desc' })">\u5206\u4F4D\u964D\u5E8F</button>
                <button type="button" :class="['o2-text-tab', cfg.sortOrder === 'asc' ? 'on' : '']" @click="patchCfg({ sortOrder: 'asc' })">\u5206\u4F4D\u5347\u5E8F</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'event_study'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u6807\u7684\u4E0E\u56E0\u5B50</div>
            <div class="wcd-row">
              <span class="hint">\u6807\u7684</span>
              <symbol-picker :model-value="cfg.secid || '0.399300'" :label="cfg.secidName || ''" :watchlist="watchlist"
                             @pick="(it) => patchCfg({ secid: it.secid, secidName: it.name || it.symbol })"
                             @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div class="wcd-ind-grid cols-2">
              <button v-for="pk in FACTOR_PACKS" :key="pk.id" type="button"
                      :class="['wcd-ind-btn', (cfg.factor_pack || 'oversold_reversal') === pk.id ? 'on' : '']"
                      @click="patchCfg({ factor_pack: pk.id })">{{ pk.label }}</button>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u8F85\u52A9\u5143\u7D20</div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', cfg.showBand !== false ? 'on' : '']" @click="patchCfg({ showBand: cfg.showBand === false })">\u5206\u4F4D\u533A\u95F4</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showTriggerLine !== false ? 'on' : '']" @click="patchCfg({ showTriggerLine: cfg.showTriggerLine === false })">\u89E6\u53D1\u7EBF</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showZeroLine !== false ? 'on' : '']" @click="patchCfg({ showZeroLine: cfg.showZeroLine === false })">\u96F6\u8F74</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'analog_finder'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u6807\u7684\u4E0E\u6837\u672C</div>
            <div class="wcd-row">
              <span class="hint">\u6807\u7684</span>
              <symbol-picker :model-value="cfg.secid || '0.399300'" :label="cfg.secidName || ''" :watchlist="watchlist"
                             @pick="(it) => patchCfg({ secid: it.secid, secidName: it.name || it.symbol })"
                             @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div class="wcd-row">
              <span class="hint">\u6837\u672C\u6570</span>
              <div class="o2-text-tabs">
                <button v-for="n in [1, 2, 3]" :key="n" type="button" :class="['o2-text-tab', (Number(cfg.topN) || 3) === n ? 'on' : '']" @click="patchCfg({ topN: n })">Top {{ n }}</button>
              </div>
            </div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', cfg.showAvg !== false ? 'on' : '']" @click="patchCfg({ showAvg: cfg.showAvg === false })">\u5747\u503C\u63A8\u6F14</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showSamples !== false ? 'on' : '']" @click="patchCfg({ showSamples: cfg.showSamples === false })">\u5355\u6761\u6837\u672C</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showDivider !== false ? 'on' : '']" @click="patchCfg({ showDivider: cfg.showDivider === false })">\u5F53\u524D\u5206\u754C</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'capital_flow'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u7B5B\u9009\u4E0E\u6761\u6570</div>
            <div class="wcd-row">
              <span class="hint">\u6570\u91CF</span>
              <div class="o2-text-tabs">
                <button v-for="n in [5, 7, 10]" :key="n" type="button" :class="['o2-text-tab', (Number(cfg.topN) || 7) === n ? 'on' : '']" @click="patchCfg({ topN: n })">Top {{ n }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">\u65B9\u5411</span>
              <div class="o2-text-tabs">
                <button v-for="m in [{id:'both',l:'\u53CC\u5411'},{id:'in',l:'\u51C0\u6D41\u5165'},{id:'out',l:'\u51C0\u6D41\u51FA'}]" :key="m.id"
                        type="button" :class="['o2-text-tab', (cfg.flowMode || 'both') === m.id ? 'on' : '']"
                        @click="patchCfg({ flowMode: m.id })">{{ m.l }}</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'divergence_radar'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u9884\u8B66\u7075\u654F\u5EA6</div>
            <div class="wcd-ind-grid cols-3">
              <button v-for="sn in [{id:'conservative',l:'\u7A33\u5065 2.0\u03C3'},{id:'standard',l:'\u6807\u51C6 1.65\u03C3'},{id:'sensitive',l:'\u654F\u611F 1.35\u03C3'}]" :key="sn.id"
                      type="button" :class="['wcd-ind-btn', (cfg.sensitivity || 'standard') === sn.id ? 'on' : '']"
                      @click="patchCfg({ sensitivity: sn.id })">{{ sn.l }}</button>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u9ED8\u8BA4\u7B5B\u9009\u4E0E\u663E\u793A</div>
            <div class="wcd-row">
              <span class="hint">\u9ED8\u8BA4\u89C6\u89D2</span>
              <div class="o2-text-tabs">
                <button v-for="df in [{id:'all',l:'\u5168\u90E8'},{id:'struct',l:'\u7ED3\u6784'},{id:'intraday',l:'\u677F\u5757'},{id:'warn',l:'\u9AD8\u5371'}]" :key="df.id"
                        type="button" :class="['o2-text-tab', (cfg.defaultFilter || 'all') === df.id ? 'on' : '']"
                        @click="patchCfg({ defaultFilter: df.id })">{{ df.l }}</button>
              </div>
            </div>
            <div class="wcd-ind-grid cols-2">
              <button type="button" :class="['wcd-ind-btn', cfg.showMeter !== false ? 'on' : '']" @click="patchCfg({ showMeter: cfg.showMeter === false })">\u9876\u90E8\u98CE\u9669\u6E29\u5EA6\u8BA1</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'rotation_quadrant'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u663E\u793A\u9879</div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', cfg.showLabels !== false ? 'on' : '']" @click="patchCfg({ showLabels: cfg.showLabels === false })">\u677F\u5757\u6807\u7B7E</button>
              <button type="button" :class="['wcd-ind-btn', cfg.hideOverlap !== false ? 'on' : '']" @click="patchCfg({ hideOverlap: cfg.hideOverlap === false })">\u9632\u91CD\u53E0</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showAxes !== false ? 'on' : '']" @click="patchCfg({ showAxes: cfg.showAxes === false })">\u8C61\u9650\u7EBF</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'live_wire'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u5FEB\u8BAF\u8FC7\u6EE4</div>
            <div class="wcd-row">
              <span class="hint">\u8BED\u79CD</span>
              <div class="o2-text-tabs">
                <button v-for="lg in [{id:'all',l:L('All','\u5168\u90E8')},{id:'zh',l:L('ZH','\u4E2D')},{id:'en',l:L('EN','\u82F1')},{id:'ru',l:L('RU','\u4FC4')},{id:'ja',l:L('JA','\u65E5')}]" :key="lg.id"
                        type="button" :class="['o2-text-tab', (cfg.lang || 'all') === lg.id ? 'on' : '']"
                        @click="patchCfg({ lang: lg.id })">{{ lg.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">\u60C5\u7EEA</span>
              <div class="o2-text-tabs">
                <button v-for="s in [{id:'all',l:'\u5168\u90E8'},{id:'bullish',l:'\u5229\u591A'},{id:'bearish',l:'\u5229\u7A7A'}]" :key="s.id"
                        type="button" :class="['o2-text-tab', (cfg.sentiment || 'all') === s.id ? 'on' : '']"
                        @click="patchCfg({ sentiment: s.id })">{{ s.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">\u6761\u6570</span>
              <div class="o2-text-tabs">
                <button v-for="n in [15, 24, 40, 60]" :key="n" type="button" :class="['o2-text-tab', (Number(cfg.limit) || 24) === n ? 'on' : '']" @click="patchCfg({ limit: n })">{{ n }}</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'watchlist' || w.type.startsWith('panel_') || w.type.startsWith('movers_')">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u5217\u8868\u5217\u9879</div>
            <div class="wcd-ind-grid cols-2">
              <button type="button" :class="['wcd-ind-btn', cfg.hideChg !== true ? 'on' : '']" @click="patchCfg({ hideChg: !cfg.hideChg })">\u6DA8\u8DCC\u989D / \u6210\u4EA4\u989D</button>
              <button v-if="!w.type.startsWith('movers_')" type="button" :class="['wcd-ind-btn', cfg.hideSpark !== true ? 'on' : '']" @click="patchCfg({ hideSpark: !cfg.hideSpark })">5\u65E5\u5FAE\u56FE</button>
            </div>
          </div>
          <div v-if="w.type.startsWith('panel_')" class="wcd-sec">
            <div class="wcd-sec-title">\u8FFD\u52A0\u6807\u7684</div>
            <symbol-picker mode="add" :watchlist="watchlist" placeholder="\u641C\u7D22\u6807\u7684\u2026"
                           @pick="addPanelSym" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            <div v-if="extraPanelSymbols.length" class="sp-tags" style="margin-top:6px">
              <span v-for="it in extraPanelSymbols" :key="it.secid" class="sp-tag">
                <span>{{ it.name }}</span>
                <button type="button" @click="removePanelSym(it.secid)">\xD7</button>
              </span>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'custom_echarts'">
          <div class="wcd-sec">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <span class="wcd-sec-title">\u6D3B\u6570\u636E\u811A\u672C</span>
              <div style="display:flex;align-items:center;gap:4px">
                <aui-tooltip title="\u7528 AI \u539F\u5730\u6539\u9020">
                  <button type="button" class="ft-icon-btn" style="width:24px;height:24px"
                          aria-label="\u7528 AI \u539F\u5730\u6539\u9020" @click="askAiModifyCustom">
                    <span style="display:inline-flex;width:13px;height:13px" v-html="SPARKLE_SVG"></span>
                  </button>
                </aui-tooltip>
                <aui-tooltip title="\u8FD0\u884C\u5E76\u66F4\u65B0">
                  <button type="button" class="ft-icon-btn on" style="width:24px;height:24px"
                          :disabled="liveRunning" aria-label="\u8FD0\u884C\u5E76\u66F4\u65B0" @click="runAndSaveLiveCode">
                    <span style="display:inline-flex;width:12px;height:12px"
                          :style="liveRunning ? 'animation:spin 1s linear infinite' : ''"
                          v-html="liveRunning ? REFRESH_SVG : PLAY_SVG"></span>
                  </button>
                </aui-tooltip>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">\u81EA\u52A8\u66F4\u65B0</span>
              <div style="display:flex;align-items:center;justify-content:flex-start">
                <a-switch size="small" :checked="refreshPolicyDraft !== 'manual'" @change="onToggleAutoRefresh" />
              </div>
            </div>
            <div v-if="refreshPolicyDraft !== 'manual'" class="wcd-row">
              <span class="hint">\u5237\u65B0\u5468\u671F</span>
              <select class="wcd-sel" aria-label="\u5237\u65B0\u5468\u671F" :value="refreshPolicyDraft" @change="onPolicySelectChange">
                <option v-for="rp in AUTO_POLICY_OPTS" :key="rp.id" :value="rp.id">{{ rp.label }}</option>
              </select>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px">
              <span class="hint" style="font-size:11px">\u8BA1\u7B97\u811A\u672C</span>
              <a-textarea v-model:value="codeDraft" :rows="8" class="ft-mono" style="font-size:11px;line-height:1.45"
                          placeholder="def build(ctx, params):&#10;    bars = ctx.market.kline('0.399300', limit=90)&#10;    return {'xAxis': ..., 'yAxis': ..., 'series': [...]}" />
            </div>
            <div style="display:flex;flex-direction:column;gap:4px">
              <span class="hint" style="font-size:11px">\u53C2\u6570 (JSON)</span>
              <a-textarea v-model:value="paramsDraft" :rows="3" class="ft-mono" style="font-size:11px;line-height:1.45" />
            </div>
            <div v-if="liveErr" style="color:var(--down);font-size:11px;white-space:pre-wrap">{{ liveErr }}</div>
          </div>

          <div class="wcd-sec">
            <div class="wcd-row">
              <span class="hint">\u6392\u7248\u6A21\u5F0F</span>
              <div class="o2-text-tabs">
                <button type="button" :class="['o2-text-tab', (cfg.fitMode || 'auto') !== 'raw' ? 'on' : '']" @click="patchCfg({ fitMode: 'auto' })">\u81EA\u9002\u5E94</button>
                <button type="button" :class="['o2-text-tab', cfg.fitMode === 'raw' ? 'on' : '']" @click="patchCfg({ fitMode: 'raw' })">\u539F\u59CB\u5C3A\u5BF8</button>
              </div>
            </div>
          </div>
          <div class="wcd-sec">
            <div style="display:flex;align-items:center;justify-content:space-between;cursor:pointer" @click="showStaticJson = !showStaticJson">
              <span class="wcd-sec-title">\u9759\u6001\u914D\u7F6E JSON</span>
              <span class="hint" style="font-size:11px">{{ showStaticJson ? '\u6536\u8D77' : '\u5C55\u5F00' }}</span>
            </div>
            <template v-if="showStaticJson">
              <a-textarea v-model:value="jsonDraft" :rows="6" class="ft-mono" style="font-size:11px" />
              <div v-if="jsonErr" style="color:var(--down);font-size:11px">{{ jsonErr }}</div>
              <div style="display:flex;justify-content:flex-end">
                <button type="button" class="wcd-ind-btn on" style="padding:0 12px" @click="applyJsonOption">\u5E94\u7528</button>
              </div>
            </template>
          </div>
        </template>

        <template v-else-if="w.type === 'corr_matrix'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u8D44\u4EA7\u6C60\u4E0E\u7A97\u53E3</div>
            <div class="wcd-ind-grid cols-2">
              <button v-for="cg in CORR_GROUPS" :key="cg.id" type="button"
                      :class="['wcd-ind-btn', (cfg.corrGroup || 'macro_core') === cg.id ? 'on' : '']"
                      @click="patchCfg({ corrGroup: cg.id })">{{ cg.label }}</button>
            </div>
            <div class="wcd-row">
              <span class="hint">\u7A97\u53E3</span>
              <div class="o2-text-tabs">
                <button v-for="d in [30, 60, 120]" :key="d" type="button"
                        :class="['o2-text-tab', (Number(cfg.corrLimit) || 60) === d ? 'on' : '']"
                        @click="patchCfg({ corrLimit: d })">{{ d }}D</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'risk_drawdown'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u6807\u7684\u4E0E\u7A97\u53E3</div>
            <div class="wcd-row">
              <span class="hint">\u6807\u7684</span>
              <symbol-picker :model-value="cfg.secid || '0.399300'" :label="cfg.secidName || ''" :watchlist="watchlist"
                             @pick="(it) => patchCfg({ secid: it.secid, secidName: it.name || it.symbol })"
                             @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div class="wcd-row">
              <span class="hint">\u7A97\u53E3</span>
              <div class="o2-text-tabs">
                <button v-for="d in [120, 240, 360]" :key="d" type="button"
                        :class="['o2-text-tab', (Number(cfg.riskLimit) || 240) === d ? 'on' : '']"
                        @click="patchCfg({ riskLimit: d })">{{ d }}D</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'style_factor'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u89C6\u56FE\u5F62\u6001</div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', (cfg.styleView || 'rank') === 'rank' ? 'on' : '']" @click="patchCfg({ styleView: 'rank' })">\u6392\u884C</button>
              <button type="button" :class="['wcd-ind-btn', cfg.styleView === 'bar' ? 'on' : '']" @click="patchCfg({ styleView: 'bar' })">\u67F1\u56FE</button>
              <button type="button" :class="['wcd-ind-btn', cfg.styleView === 'radar' ? 'on' : '']" @click="patchCfg({ styleView: 'radar' })">\u96F7\u8FBE</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'chokepoint_watch'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u5C55\u793A\u53E3\u5F84</div>
            <div class="wcd-ind-grid cols-2">
              <button type="button" :class="['wcd-ind-btn', (cfg.chokeMode || 'split') === 'split' ? 'on' : '']" @click="patchCfg({ chokeMode: 'split' })">\u6CB9\u8F6E / \u96C6\u88C5\u7BB1\u62C6\u5206</button>
              <button type="button" :class="['wcd-ind-btn', cfg.chokeMode === 'total' ? 'on' : '']" @click="patchCfg({ chokeMode: 'total' })">\u603B\u901A\u884C\u8239\u6B21</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'intel_catalyst'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u7B5B\u9009\u4E0E\u6761\u6570</div>
            <div class="wcd-ind-grid">
              <button v-for="cf in [{id:'all',l:'\u5168\u90E8'},{id:'high',l:'\u9AD8\u51B2\u51FB'},{id:'bullish',l:'\u5229\u591A'},{id:'bearish',l:'\u5229\u7A7A'}]" :key="cf.id" type="button"
                      :class="['wcd-ind-btn', (cfg.catalystFilter || 'all') === cf.id ? 'on' : '']"
                      @click="patchCfg({ catalystFilter: cf.id })">{{ cf.l }}</button>
            </div>
            <div class="wcd-row">
              <span class="hint">\u6761\u6570</span>
              <div class="o2-text-tabs">
                <button v-for="n in [8, 14, 24]" :key="n" type="button"
                        :class="['o2-text-tab', (Number(cfg.limit) || 14) === n ? 'on' : '']"
                        @click="patchCfg({ limit: n })">{{ n }}</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'sector_heatmap'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u9762\u79EF\u4E0E\u7740\u8272</div>
            <div class="wcd-row">
              <span class="hint">\u9762\u79EF\u6743\u91CD</span>
              <div class="o2-text-tabs">
                <button v-for="s in [{id:'mkt_cap',l:'\u5E02\u503C'},{id:'amount',l:'\u6210\u4EA4\u989D'},{id:'net_inflow',l:'\u51C0\u6D41'},{id:'equal',l:'\u7B49\u5BBD'}]"
                        :key="s.id" type="button"
                        :class="['o2-text-tab', (cfg.sizeBy || 'mkt_cap') === s.id ? 'on' : '']"
                        @click="patchCfg({ sizeBy: s.id })">{{ s.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">\u7740\u8272\u4F9D\u636E</span>
              <div class="o2-text-tabs">
                <button v-for="c in [{id:'pct',l:'\u6DA8\u8DCC\u5E45'},{id:'net_inflow',l:'\u4E3B\u529B\u51C0\u6D41'}]"
                        :key="c.id" type="button"
                        :class="['o2-text-tab', (cfg.colorBy || 'pct') === c.id ? 'on' : '']"
                        @click="patchCfg({ colorBy: c.id })">{{ c.l }}</button>
              </div>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u7B5B\u9009\u4E0E\u5C55\u793A</div>
            <div class="wcd-row">
              <span class="hint">\u65B9\u5411</span>
              <div class="o2-text-tabs">
                <button v-for="f in [{id:'all',l:'\u5168\u90E8'},{id:'up',l:'\u4EC5\u4E0A\u6DA8'},{id:'down',l:'\u4EC5\u4E0B\u8DCC'}]"
                        :key="f.id" type="button"
                        :class="['o2-text-tab', (cfg.filterMode || 'all') === f.id ? 'on' : '']"
                        @click="patchCfg({ filterMode: f.id })">{{ f.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">\u6570\u91CF</span>
              <div class="o2-text-tabs">
                <button v-for="n in [{v:36,l:'\u5168\u90E8'},{v:20,l:'Top 20'},{v:12,l:'Top 12'}]"
                        :key="n.v" type="button"
                        :class="['o2-text-tab', (Number(cfg.limit) || 36) === n.v ? 'on' : '']"
                        @click="patchCfg({ limit: n.v })">{{ n.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">\u5757\u5185\u6807\u7B7E</span>
              <div class="o2-text-tabs">
                <button v-for="lb in [{id:'pct',l:'\u6DA8\u8DCC\u5E45'},{id:'inflow',l:'\u51C0\u6D41'},{id:'lead',l:'\u9886\u6DA8\u80A1'}]"
                        :key="lb.id" type="button"
                        :class="['o2-text-tab', (cfg.labelMode || 'pct') === lb.id ? 'on' : '']"
                        @click="patchCfg({ labelMode: lb.id })">{{ lb.l }}</button>
              </div>
            </div>
            <div class="wcd-ind-grid cols-2">
              <button type="button" :class="['wcd-ind-btn', cfg.showSummary !== false ? 'on' : '']"
                      @click="patchCfg({ showSummary: cfg.showSummary === false })">\u9876\u90E8\u6C47\u603B\u680F</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'geo_odds'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">\u4E8B\u4EF6\u7B5B\u9009\u4E0E\u6761\u6570</div>
            <div class="wcd-row">
              <span class="hint">\u5206\u7C7B</span>
              <div class="o2-text-tabs">
                <button v-for="tg in [{id:'all',l:'\u5168\u90E8'},{id:'geopolitics',l:'\u5730\u7F18'},{id:'economy',l:'\u5B8F\u89C2'}]" :key="tg.id"
                        type="button" :class="['o2-text-tab', (cfg.tag || 'all') === tg.id ? 'on' : '']"
                        @click="patchCfg({ tag: tg.id })">{{ tg.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">\u6761\u6570</span>
              <div class="o2-text-tabs">
                <button v-for="n in [6, 12, 20]" :key="n" type="button" :class="['o2-text-tab', (Number(cfg.limit) || 12) === n ? 'on' : '']" @click="patchCfg({ limit: n })">{{ n }}</button>
              </div>
            </div>
          </div>
        </template>

        <div class="wcd-foot">
          <button type="button" class="wcd-foot-btn" @click="$emit('save-as-custom', w)">\u53E6\u5B58\u81F3\u6A21\u5757\u5E93</button>
          <button type="button" class="wcd-foot-btn primary" @click="$emit('update:open', false)">\u5B8C\u6210</button>
        </div>
      </div>
    </aui-drawer>
  `},ci={components:{"o2-echarts":Bt,"quant-widget":$t,"lightweight-live-chart":Tt},props:{visual:{type:Object,required:!0},theme:{type:String,default:"light"},sectors:{type:Array,default:()=>[]},chokepoints:{type:Array,default:()=>[]},customWidgets:{type:Array,default:()=>[]},watchlist:{type:Array,default:()=>[]},overview:{type:Object,default:()=>({})},macro:{type:Object,default:()=>({})},geo:{type:Object,default:()=>({})},movers:{type:Object,default:()=>({})},newsStatus:{type:Object,default:()=>({})},newsItems:{type:Array,default:()=>[]},headerLifted:{type:Boolean,default:!1}},emits:["save-library","unsave-library","pin-dashboard","unpin-dashboard","open-settings","create-topic-board","pick-symbol","toggle-watchlist","edit-with-ai","visual-updated"],setup(t,{emit:n}){Nt("dashboard");let p=x(null),s=x(null),k=x(!0),i=x(""),P=x(!1),z=x(!!(t.visual&&t.visual.savedWidgetId&&(!(t.customWidgets&&t.customWidgets.length)||t.customWidgets.some(b=>b.id===t.visual.savedWidgetId)))),W=x(!!(t.visual&&t.visual.pinned)),_=x(!1),F=null,Y=0,U=0;be(()=>[t.visual&&t.visual.savedWidgetId,(t.customWidgets||[]).length],()=>{let b=t.visual&&t.visual.savedWidgetId;if(!b){z.value=!1;return}let L=t.customWidgets||[];z.value=L.length?L.some(j=>j.id===b):!0}),be(()=>!!(t.visual&&t.visual.pinned),b=>{W.value=b});let B=N(()=>!!(t.visual&&t.visual.mode==="echarts"&&t.visual.code)),G=N(()=>!!(t.visual&&t.visual.mode==="echarts"&&t.visual.option&&t.visual.option.__engine==="lightweight")),D=N(()=>String(t.visual&&(t.visual.refreshPolicy||t.visual.refresh_policy)||(B.value?"daily":"manual"))),H=N(()=>B.value&&D.value!=="manual"),Q=N(()=>{let b=String(t.visual&&t.visual.title||"").trim();if(!b)return"\u56FE\u8868";let L=b.replace(/\s+/g," ");if(L.length>14){let j=L.replace(/\s*[（(][^()（）]{2,}[)）]\s*$/,"").trim();j.length>=4&&(L=j)}return L}),w=N(()=>G.value||t.visual&&t.visual.mode==="cite_widget"&&["pro_kline","event_study"].includes(t.visual.widget_type)?"340px":"296px");function $(b=1.5){if(s.value&&s.value.capturePng){let L=s.value.capturePng(b);if(L)return(b<=1.5||!i.value)&&(i.value=L),L}if(p.value){let L=p.value.querySelector(".chat-vis-body canvas");if(L&&L.width>0&&L.height>0)try{let j=L.toDataURL("image/png");return j&&!i.value&&(i.value=j),j}catch{}}return i.value}function K(b){let L=String(b||"").split(",");if(L.length<2)return null;let j=L[0].match(/:(.*?);/),ye=j&&j[1]||"image/png",ge=atob(L[1]),le=new Uint8Array(ge.length);for(let c=0;c<ge.length;c++)le[c]=ge.charCodeAt(c);return new Blob([le],{type:ye})}async function r(b=!0,L=null){if(!t.visual||t.visual.mode!=="echarts"||_.value)return;let j=String((L?L.code:t.visual.code)||"").trim();if(!j){b&&ae.info("\u5F53\u524D\u56FE\u8868\u672A\u914D\u7F6E\u6D3B\u6570\u636E\u811A\u672C\uFF0C\u53EF\u5728\u83DC\u5355\u4E2D\u6253\u5F00\u300C\u6A21\u5757\u8BBE\u7F6E\u300D\u6216\u300C\u7528 AI \u6539\u9020\u300D\u5347\u7EA7\u4E3A\u5B9E\u65F6\u56FE");return}let ye=L?L.params||{}:t.visual.params||{},ge=String((L?L.refreshPolicy:D.value)||"daily");_.value=!0;try{let le=await fetch("/api/widgets/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:t.visual.savedWidgetId||"",code:j,params:ye,refreshPolicy:ge,persistSpec:!!(L&&t.visual.savedWidgetId)})}).then(c=>c.json());if(le&&le.ok&&le.option)t.visual.option=le.option,t.visual.lastRunAt=Number(le.lastRunAt)||Math.floor(Date.now()/1e3),t.visual.code=j,t.visual.params=ye,t.visual.refreshPolicy=ge,i.value="",n("visual-updated",{visual:t.visual,item:le.item||null}),b&&ae.success(`\u56FE\u8868\u5DF2\u66F4\u65B0\uFF08${le.elapsedMs||0}ms\uFF09`);else{let c=le&&le.error||"\u6570\u636E\u5237\u65B0\u5931\u8D25";b&&ae.error(c)}}catch(le){b&&ae.error("\u6570\u636E\u5237\u65B0\u5931\u8D25\uFF1A"+String(le))}finally{_.value=!1}}function h(){!H.value||!k.value||!B.value||typeof document<"u"&&document.visibilityState==="hidden"||zt(D.value,t.visual&&t.visual.lastRunAt)&&r(!1)}function J(){if(U&&(clearInterval(U),U=0),!H.value||!k.value)return;let b=D.value;U=setInterval(h,b==="1m"?15e3:b==="5m"?3e4:6e4)}be([B,D],()=>{J(),H.value&&k.value&&h()});function V(){let b=$();n("open-settings",{visual:t.visual,thumbnail:b})}function I(){let b=$();n("edit-with-ai",{visual:t.visual,thumbnail:b})}function u(){typeof document<"u"&&document.visibilityState==="visible"&&h()}Be(()=>{typeof IntersectionObserver<"u"&&p.value&&(F=new IntersectionObserver(b=>{let L=b[0]&&b[0].isIntersecting;!L&&k.value?($(),k.value=!1,J()):L&&!k.value&&(k.value=!0,J(),h())},{rootMargin:"220px 0px"}),F.observe(p.value)),typeof document<"u"&&document.addEventListener("visibilitychange",u),H.value&&(J(),h())}),Te(()=>{F&&F.disconnect(),Y&&clearTimeout(Y),U&&clearInterval(U),typeof document<"u"&&document.removeEventListener("visibilitychange",u)});function T(){if(z.value){let L=t.visual&&t.visual.savedWidgetId||"";z.value=!1,n("unsave-library",{visual:t.visual,id:L});return}let b=$();z.value=!0,n("save-library",{visual:t.visual,thumbnail:b})}function f(){if(W.value){W.value=!1,n("unpin-dashboard",{visual:t.visual});return}let b=$();W.value=!0,n("pin-dashboard",{visual:t.visual,thumbnail:b})}async function m(){let b=$(2);if(!b){ae.info("\u5F53\u524D\u6A21\u5757\u4E0D\u652F\u6301\u76F4\u63A5\u590D\u5236\u56FE\u7247");return}try{let L=K(b);if(!L||!navigator.clipboard||typeof window.ClipboardItem>"u")throw new Error("clipboard-image-unsupported");await navigator.clipboard.write([new window.ClipboardItem({[L.type||"image/png"]:L})]),P.value=!0,Y&&clearTimeout(Y),Y=setTimeout(()=>{P.value=!1},1600),ae.success("\u56FE\u8868\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F")}catch{ae.error("\u590D\u5236\u56FE\u7247\u5931\u8D25\uFF0C\u53EF\u5C1D\u8BD5\u70B9\u51FB\u4E0B\u8F7D PNG")}}function E(){let b=$(2);if(!b){ae.info("\u5F53\u524D\u6A21\u5757\u4E0D\u652F\u6301\u76F4\u63A5\u5BFC\u51FA\u9759\u6001 PNG");return}let L=document.createElement("a");L.href=b,L.download=(Q.value||"o2-chart")+".png",L.click()}let X=N(()=>B.value?Ot(t.visual&&t.visual.lastRunAt):""),de=N(()=>{let b=t.visual&&t.visual.option&&t.visual.option._card;return b&&typeof b=="object"?b:null}),ne='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>',ce=N(()=>{let b=[];return t.visual&&t.visual.mode==="echarts"&&B.value&&b.push({key:"refresh",label:_.value?"\u5237\u65B0\u4E2D\u2026":"\u7ACB\u5373\u5237\u65B0"}),t.visual&&t.visual.mode==="echarts"&&b.push({key:"edit_ai",label:"AI \u539F\u5730\u6539\u9020"}),b.push({key:"settings",label:"\u6A21\u5757\u8BBE\u7F6E"}),t.visual&&t.visual.mode==="echarts"&&b.push({key:"export",label:"\u4E0B\u8F7D PNG"}),b});function re(b){let L=b&&b.key;L==="refresh"?r(!0):L==="edit_ai"?I():L==="settings"?V():L==="save"?T():L==="copy"?m():L==="export"&&E()}return{wrapRef:p,innerRef:s,inView:k,snapshotUrl:i,bodyHeight:w,displayTitle:Q,liveTimeText:X,cardMeta:de,copied:P,saved:z,pinned:W,isLive:B,isLightweight:G,refreshing:_,onSaveLib:T,onPinBoard:f,onCopyPng:m,onExportPng:E,refreshInChat:r,onOpenSettings:V,onEditWithAi:I,chatCardMenuItems:ce,onChatCardMenu:re,STAR_SVG:mt,STAR_FILL_SVG:vt,COPY_SVG:Wa,CHECK_SVG:Ea,BOARD_ADD_SVG:Ba,DOWNLOAD_SVG:ht,REFRESH_SVG:Ke,SETTINGS_SVG:qa,SPARKLE_SVG:Je,MORE_SVG:ne}},template:`
    <div ref="wrapRef" class="chat-vis-card">
      <div class="chat-vis-head">
        <div class="chat-vis-head-left">
          <b class="chat-vis-title" :title="visual.title">{{ displayTitle }}</b>
          <span v-if="cardMeta && cardMeta.kpi" class="chat-vis-kpi ft-mono">{{ cardMeta.kpi }}</span>
          <span v-if="cardMeta && cardMeta.delta" class="chat-vis-delta ft-mono"
                :style="{ color: String(cardMeta.delta).startsWith('-') ? 'var(--down)' : 'var(--up)' }">{{ cardMeta.delta }}</span>
          <span v-if="cardMeta && cardMeta.note" class="chat-vis-note">{{ cardMeta.note }}</span>
          <span v-else-if="liveTimeText" class="chat-vis-note ft-mono">{{ liveTimeText }}</span>
        </div>
        <div v-if="visual.mode !== 'topic_board'" class="chat-vis-actions">
          <aui-tooltip v-if="visual.mode === 'echarts'" :title="copied ? '\u5DF2\u590D\u5236\u56FE\u7247' : '\u590D\u5236\u56FE\u7247'">
            <button type="button"
                    :class="['chat-vis-ico-btn', copied ? 'is-done' : '']"
                    :aria-label="copied ? '\u5DF2\u590D\u5236\u56FE\u7247' : '\u590D\u5236\u56FE\u7247'"
                    @click="onCopyPng">
              <span class="chat-vis-btn-ico" v-html="copied ? CHECK_SVG : COPY_SVG" aria-hidden="true"></span>
            </button>
          </aui-tooltip>
          <aui-tooltip v-if="visual.mode === 'echarts'" :title="saved ? '\u53D6\u6D88\u6536\u85CF' : '\u6536\u85CF\u81F3\u6A21\u5757\u5E93'">
            <button type="button"
                    :class="['chat-vis-ico-btn', saved ? 'is-active' : '']"
                    :aria-label="saved ? '\u53D6\u6D88\u6536\u85CF' : '\u6536\u85CF\u81F3\u6A21\u5757\u5E93'"
                    :aria-pressed="saved"
                    @click="onSaveLib">
              <span class="chat-vis-btn-ico" v-html="saved ? STAR_FILL_SVG : STAR_SVG" aria-hidden="true"></span>
            </button>
          </aui-tooltip>
          <aui-tooltip :title="pinned ? '\u53D6\u6D88\u6DFB\u52A0\u5230\u770B\u677F' : '\u6DFB\u52A0\u81F3\u770B\u677F'">
            <button type="button"
                    :class="['chat-vis-ico-btn', pinned ? 'is-done' : '']"
                    :aria-label="pinned ? '\u53D6\u6D88\u6DFB\u52A0\u5230\u770B\u677F' : '\u6DFB\u52A0\u81F3\u770B\u677F'"
                    :aria-pressed="pinned"
                    @click="onPinBoard">
              <span class="chat-vis-btn-ico" v-html="pinned ? CHECK_SVG : BOARD_ADD_SVG" aria-hidden="true"></span>
            </button>
          </aui-tooltip>
          <aui-dropdown :items="chatCardMenuItems" @select="onChatCardMenu">
            <button type="button" class="chat-vis-ico-btn" aria-label="\u66F4\u591A\u64CD\u4F5C" title="\u66F4\u591A\u64CD\u4F5C">
              <span class="chat-vis-btn-ico" v-html="MORE_SVG" aria-hidden="true"></span>
            </button>
          </aui-dropdown>
        </div>
      </div>

      <div v-if="visual.mode === 'topic_board'" class="chat-vis-topic">
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          <span v-for="(bw, bi) in (visual.board_widgets || [])" :key="bi" class="fin-ent-link" style="height:22px;line-height:22px;padding:0 8px">
            {{ bw.title || bw.type }}
          </span>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:8px">
          <button type="button" class="ft-btn on" style="height:28px;padding:0 12px;font-size:12px"
                  @click="$emit('create-topic-board', visual)">
            \u521B\u5EFA\u770B\u677F
          </button>
        </div>
      </div>

      <div v-else class="chat-vis-body" :style="{ minHeight: bodyHeight }">
        <template v-if="inView">
          <lightweight-live-chart v-if="isLightweight" ref="innerRef"
                                  :spec="visual.option" :theme="theme"
                                  :widget-id="visual.savedWidgetId || visual.id || ''"
                                  :height="bodyHeight" />
          <o2-echarts v-else-if="visual.mode === 'echarts'" ref="innerRef"
                      :option="visual.option" :theme="theme" :height="bodyHeight"
                      :in-card="true"
                      :want-snapshot="!snapshotUrl" @snapshot="(u) => snapshotUrl = u" />
          <div v-else :style="{ height: bodyHeight, display: 'flex', flexDirection: 'column' }">
            <quant-widget ref="innerRef"
                          :type="visual.widget_type"
                          :config="visual.config || {}"
                          :theme="theme"
                          :sectors="sectors"
                          :chokepoints="chokepoints"
                          :custom-widgets="customWidgets"
                          :watchlist="watchlist"
                          :overview="overview"
                          :macro="macro"
                          :geo="geo"
                          :movers="movers"
                          :news-status="newsStatus"
                          :news-items="newsItems"
                          @pick-symbol="(s) => $emit('pick-symbol', s)"
                          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
          </div>
        </template>
        <div v-else class="chat-vis-hibernated" @click="inView = true">
          <img v-if="snapshotUrl" :src="snapshotUrl" alt="" :style="{ width: '100%', height: bodyHeight, objectFit: 'contain', display: 'block' }" />
          <div v-else class="hint" :style="{ height: bodyHeight, display: 'grid', placeItems: 'center' }">\u70B9\u51FB\u5C55\u5F00\u56FE\u8868</div>
        </div>
      </div>
    </div>
  `},di={components:{"quant-widget":$t,"symbol-picker":gt},props:{open:{type:Boolean,default:!1},targetScope:{type:String,default:"dashboard"},theme:{type:String,default:"light"},customWidgets:{type:Array,default:()=>[]},sectors:{type:Array,default:()=>[]},chokepoints:{type:Array,default:()=>[]},watchlist:{type:Array,default:()=>[]}},emits:["update:open","add-builtin","add-custom","save-custom","delete-custom","ask-ai-build","toggle-watchlist"],setup(t,{emit:n}){let p=x("all"),s=x(""),k=x(null),i=ot({editingId:"",baseType:"pro_kline",title:"\u6CAA\u6DF1300 \xB7 \u591A\u6307\u6807\u5171\u632F K \u7EBF",description:"\u81EA\u7531\u7EC4\u5408\u5747\u7EBF\u3001\u5E03\u6797\u901A\u9053\u3001\u6210\u4EA4\u91CF\u3001MACD/RSI \u526F\u56FE\u4E0E\u4EF7\u683C\u9884\u8B66\u7EBF\u3002",secid:"0.399300",secidName:"\u6CAA\u6DF1300",overlays:{...Ue},group:"cn_bluechip",rebasedLimit:90,customSymbols:[{secid:"0.399300",name:"\u6CAA\u6DF1300"},{secid:"100.SPX",name:"\u6807\u666E500"},{secid:"101.GC00Y",name:"COMEX\u9EC4\u91D1"}],preset:"gold_oil",secid_a:"101.GC00Y",name_a:"COMEX\u9EC4\u91D1",secid_b:"112.B00Y",name_b:"\u5E03\u4F26\u7279\u539F\u6CB9",op:"ratio",factor_pack:"oversold_reversal",redline:"",redlineLabel:"\u9884\u8B66\u7EBF",echartsJson:"",aiPrompt:""}),P=[{id:"all",label:"\u5168\u90E8\u5E95\u5EA7"},{id:"markets",label:"\u5168\u7403\u76D8\u9762"},{id:"macro",label:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7"},{id:"risk",label:"\u98CE\u9669\u4E0E\u7EC4\u5408"},{id:"intel",label:"\u60C5\u62A5\u51B3\u7B56"},{id:"custom",label:"\u6211\u7684\u6A21\u5757"},{id:"studio",label:"\u65B0\u5EFA / \u7F16\u8F91"}],z=N(()=>{if(p.value==="custom"||p.value==="studio")return[];let r=s.value.trim().toLowerCase(),h=t.targetScope||"dashboard";return Et.filter(J=>Array.isArray(J.scopes)&&!J.scopes.includes(h)||p.value!=="all"&&J.category!==p.value?!1:r?J.title.toLowerCase().includes(r)||(J.summary||"").toLowerCase().includes(r)||(J.analyst||"").toLowerCase().includes(r):!0)}),W=N(()=>{if(p.value!=="all"&&p.value!=="custom")return[];let r=s.value.trim().toLowerCase();return(t.customWidgets||[]).filter(h=>r?(h.title||"").toLowerCase().includes(r)||(h.description||"").toLowerCase().includes(r):!0)}),_=N(()=>{if(i.baseType!=="custom_echarts")return null;try{let r=JSON.parse(i.echartsJson||"{}");return r&&typeof r=="object"?r:null}catch{return null}}),F=N(()=>i.baseType==="custom_echarts"?{option:_.value}:i.baseType==="rebased_compare"?{group:i.group,rebasedLimit:i.rebasedLimit,secids:i.group==="custom"?i.customSymbols.map(r=>r.secid).join(","):"",customSymbols:i.group==="custom"?i.customSymbols.slice():[]}:i.baseType==="formula_spread"?{preset:i.preset,secid_a:i.secid_a,name_a:i.name_a,secid_b:i.secid_b,name_b:i.name_b,op:i.op}:i.baseType==="risk_drawdown"?{secid:i.secid,secidName:i.secidName,riskLimit:240}:i.baseType==="corr_matrix"?{corrGroup:"macro_core",corrLimit:60}:{secid:i.secid,secidName:i.secidName,overlays:{...i.overlays},showBoll:!!i.overlays.boll,preset:i.preset,factor_pack:i.factor_pack,redline:i.redline,redlineLabel:i.redlineLabel});function Y(){i.editingId="",i.baseType="pro_kline",i.title="\u6CAA\u6DF1300 \xB7 \u591A\u6307\u6807\u5171\u632F K \u7EBF",i.description="\u81EA\u7531\u7EC4\u5408\u5747\u7EBF\u3001\u5E03\u6797\u901A\u9053\u3001\u6210\u4EA4\u91CF\u3001MACD/RSI \u526F\u56FE\u4E0E\u4EF7\u683C\u9884\u8B66\u7EBF\u3002",i.secid="0.399300",i.secidName="\u6CAA\u6DF1300",i.overlays={...Ue},i.redline="",i.redlineLabel="\u9884\u8B66\u7EBF",i.echartsJson=""}function U(r){if(r){if(i.editingId=r.id||"",i.title=r.title||"\u81EA\u5B9A\u4E49\u6A21\u5757",i.description=r.description||"",r.renderer==="echarts"||r.renderer==="lightweight"){i.baseType="custom_echarts";try{i.echartsJson=JSON.stringify(r.spec&&r.spec.option||{},null,2)}catch{i.echartsJson="{}"}}else{let h=r.spec&&r.spec.config||{};i.baseType=r.spec&&r.spec.widgetType||r.renderer||"pro_kline",h.secid&&(i.secid=h.secid),h.secidName&&(i.secidName=h.secidName),i.overlays={...Ue,...h.overlays||{}},h.group&&(i.group=h.group),h.rebasedLimit&&(i.rebasedLimit=Number(h.rebasedLimit)||90),(h.customSymbols||h.secids)&&(i.customSymbols=Le(h.customSymbols||h.secids)),h.preset&&(i.preset=h.preset),h.secid_a&&(i.secid_a=h.secid_a),h.name_a&&(i.name_a=h.name_a),h.secid_b&&(i.secid_b=h.secid_b),h.name_b&&(i.name_b=h.name_b),h.op&&(i.op=h.op),h.factor_pack&&(i.factor_pack=h.factor_pack),i.redline=h.redline??"",i.redlineLabel=h.redlineLabel||"\u9884\u8B66\u7EBF"}p.value="studio"}}function B(r){if(!(!r||!r.secid)&&(i.secid=r.secid,i.secidName=r.name||r.symbol||r.secid,!i.editingId)){let h=i.baseType==="pro_kline"?"\u5171\u632F K \u7EBF":i.baseType==="event_study"?"\u56E0\u5B50\u56DE\u6D4B":"\u5386\u53F2\u63A8\u6F14";i.title=`${i.secidName} \xB7 ${h}`}}function G(r){if(!(!r||!r.secid)&&!i.customSymbols.some(h=>h.secid===r.secid)){if(i.customSymbols.length>=6){ae.info("\u6700\u591A\u9009\u62E9 6 \u53EA\u6807\u7684");return}i.customSymbols=[...i.customSymbols,{secid:r.secid,name:r.name||r.symbol||r.secid}],i.group="custom"}}function D(r){if(i.customSymbols.length<=2){ae.info("\u81F3\u5C11\u4FDD\u7559 2 \u53EA\u5BF9\u6BD4\u6807\u7684");return}let h=i.customSymbols.findIndex(V=>V.secid===r);if(h<0)return;let J=i.customSymbols[h];i.customSymbols=i.customSymbols.filter(V=>V.secid!==r),Ce({message:`\u5BF9\u6BD4\u6807\u7684\u300C${Ae(J.name||r)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){if(i.customSymbols.some(I=>I.secid===J.secid))return;let V=i.customSymbols.slice();V.splice(Math.min(h,V.length),0,J),i.customSymbols=V}})}function H(r){!r||!r.secid||(i.secid_a=r.secid,i.name_a=r.name||r.symbol||r.secid,i.preset="custom")}function Q(r){!r||!r.secid||(i.secid_b=r.secid,i.name_b=r.name||r.symbol||r.secid,i.preset="custom")}function w(r){!r||!r.secid||n("toggle-watchlist",r)}function $(r){let h=k.value&&k.value.capturePng?k.value.capturePng():"";if(i.baseType==="custom_echarts"){if(!_.value){ae.error("ECharts JSON \u683C\u5F0F\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u8BED\u6CD5");return}n("save-custom",{payload:{id:i.editingId||"",title:i.title.trim()||"\u81EA\u5B9A\u4E49\u56FE\u8868",description:i.description.trim()||"\u7528\u6237\u81EA\u5B9A\u4E49 ECharts \u6A21\u5757",category:"custom",renderer:"echarts",spec:{option:_.value},thumbnail:h,defaultW:12,defaultH:10},alsoAdd:r}),i.editingId="";return}n("save-custom",{payload:{id:i.editingId||"",title:i.title.trim()||"\u81EA\u5B9A\u4E49\u91CF\u5316\u6A21\u5757",description:i.description.trim()||"\u7528\u6237\u81EA\u5B9A\u4E49\u53C2\u6570\u6A21\u5757",category:"custom",renderer:i.baseType,spec:{widgetType:i.baseType,config:{...F.value}},thumbnail:h,defaultW:i.baseType==="pro_kline"?16:12,defaultH:i.baseType==="pro_kline"?14:11},alsoAdd:r}),i.editingId=""}function K(){let r=i.aiPrompt.trim()||"\u8BF7\u8C03\u7528\u884C\u60C5\u4E0E\u5B8F\u89C2\u5DE5\u5177\u83B7\u53D6\u6CAA\u6DF1300\u3001\u6807\u666E500\u4E0E\u9EC4\u91D1\u8FD1\u671F\u6570\u636E\uFF0C\u7528 render_visual \u7ED8\u5236\u4E00\u5F20\u4EA4\u4E92\u5F0F\u5BF9\u6BD4\u5206\u6790\u56FE\u5E76\u4FDD\u5B58\u5230\u6A21\u5757\u5E93\u548C\u770B\u677F";n("ask-ai-build",r),n("update:open",!1)}return{activeCat:p,searchQ:s,previewRef:k,studio:i,CATEGORIES:P,liveWidgetThumbStore:Pe,SYMBOL_PRESETS:$e,REBASED_GROUPS:_e,FORMULA_PRESETS:bt,FACTOR_PACKS:yt,filteredBuiltin:z,filteredCustom:W,studioConfig:F,resetStudio:Y,onEditCustom:U,onStudioPickMain:B,onStudioAddCompare:G,onStudioRemoveCompare:D,onStudioPickFormulaA:H,onStudioPickFormulaB:Q,onQuickWatchlistPick:w,onSaveStudio:$,onAskAiBuild:K}},template:`
    <aui-dialog :open="open" :width="'min(960px, 94vw)'" :footer="null"
             :title="targetScope === 'markets' ? '\u6DFB\u52A0\u884C\u60C5\u6A21\u5757' : '\u6DFB\u52A0\u770B\u677F\u6A21\u5757'"
             @cancel="$emit('update:open', false)">
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="wg-topbar">
          <div role="tablist" aria-label="\u6A21\u5757\u5206\u7C7B" class="o2-text-tabs" style="flex-wrap:wrap">
            <button v-for="c in CATEGORIES" :key="c.id" type="button" role="tab"
                    :aria-selected="activeCat === c.id"
                    :class="['o2-text-tab', activeCat === c.id ? 'on' : '']"
                    @click="activeCat = c.id">
              <span>{{ c.label }}</span>
              <span v-if="c.id === 'custom' && customWidgets.length" class="ft-mono" style="margin-left:3px;opacity:0.72">{{ customWidgets.length }}</span>
            </button>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <symbol-picker
              mode="add"
              :watchlist="watchlist"
              width="166px"
              placeholder="\u641C\u7D22\u6807\u7684\u52A0\u5165\u81EA\u9009\u2026"
              @pick="onQuickWatchlistPick"
              @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
            />
            <a-input v-if="activeCat !== 'studio'" v-model:value="searchQ" size="small" allow-clear
                     placeholder="\u7B5B\u9009\u6A21\u5757\u2026" style="width:146px" />
          </div>
        </div>

        <div v-if="activeCat === 'studio'" class="wg-studio">
          <div class="wg-studio-form">
            <div class="wcd-sec" style="gap:8px">
              <div class="wcd-sec-title">AI \u56FE\u8868\u751F\u6210</div>
              <a-textarea v-model:value="studio.aiPrompt" :rows="2"
                          placeholder="\u8F93\u5165\u9700\u8981\u5BF9\u6BD4\u7684\u8D44\u4EA7\u6216\u6307\u6807\u903B\u8F91\u2026" />
              <div style="display:flex;justify-content:flex-end">
                <a-button type="primary" size="small" @click="onAskAiBuild">\u751F\u6210\u6A21\u5757</a-button>
              </div>
            </div>

            <div class="wcd-sec" style="gap:8px">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="wcd-sec-title">
                  {{ studio.editingId ? '\u7F16\u8F91\u6A21\u5757' : '\u53C2\u6570\u914D\u7F6E' }}
                </span>
                <button v-if="studio.editingId" type="button" class="ft-chip" @click="resetStudio">\u65B0\u5EFA</button>
              </div>
              <div style="display:grid;grid-template-columns:60px minmax(0,1fr);align-items:center;gap:6px;font-size:12px">
                <span class="hint">\u6A21\u677F</span>
                <select v-model="studio.baseType" aria-label="\u9009\u62E9\u57FA\u5E95\u6A21\u677F" class="wcd-sel" :disabled="!!studio.editingId && studio.baseType === 'custom_echarts'">
                  <option value="pro_kline">\u4E13\u4E1A K \u7EBF</option>
                  <option value="rebased_compare">\u6536\u76CA\u5BF9\u6BD4</option>
                  <option value="formula_spread">\u4EF7\u5DEE\u6BD4\u503C</option>
                  <option value="risk_drawdown">\u98CE\u9669\u56DE\u64A4</option>
                  <option value="corr_matrix">\u76F8\u5173\u6027\u77E9\u9635</option>
                  <option value="event_study">\u4E8B\u4EF6\u56DE\u6D4B</option>
                  <option value="analog_finder">\u8D70\u52BF\u7C7B\u6BD4</option>
                  <option v-if="studio.baseType === 'custom_echarts'" value="custom_echarts">\u81EA\u5B9A\u4E49\u56FE\u8868</option>
                </select>
                <span class="hint">\u6807\u9898</span>
                <a-input v-model:value="studio.title" size="small" />
                <span class="hint">\u7B80\u4ECB</span>
                <a-input v-model:value="studio.description" size="small" placeholder="\u6A21\u5757\u7B80\u4ECB" />

                <template v-if="['pro_kline','event_study','analog_finder','risk_drawdown'].includes(studio.baseType)">
                  <span class="hint">\u6807\u7684</span>
                  <symbol-picker
                    v-model="studio.secid"
                    :label="studio.secidName"
                    :watchlist="watchlist"
                    placeholder="\u641C\u7D22\u80A1\u7968\u3001\u6307\u6570\u3001\u5546\u54C1\u2026"
                    @pick="onStudioPickMain"
                    @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
                  />
                </template>

                <template v-if="studio.baseType === 'pro_kline'">
                  <span class="hint">\u6307\u6807</span>
                  <div class="wcd-checks">
                    <button v-for="it in [{k:'ma5',l:'MA5'},{k:'ma10',l:'MA10'},{k:'ma20',l:'MA20'},{k:'ma60',l:'MA60'},{k:'ema12',l:'EMA12'},{k:'boll',l:'BOLL'},{k:'vol',l:'VOL'},{k:'macd',l:'MACD'},{k:'rsi',l:'RSI'}]"
                            :key="it.k" type="button" :class="['ft-chip', studio.overlays[it.k] ? 'on' : '']"
                            @click="studio.overlays[it.k] = !studio.overlays[it.k]">{{ it.l }}</button>
                  </div>
                  <span class="hint">\u6C34\u5E73\u7EBF</span>
                  <div style="display:flex;gap:4px">
                    <a-input v-model:value="studio.redline" size="small" placeholder="\u4EF7\u683C" style="width:96px" />
                    <a-input v-model:value="studio.redlineLabel" size="small" placeholder="\u540D\u79F0" />
                  </div>
                </template>

                <template v-if="studio.baseType === 'rebased_compare'">
                  <span class="hint">\u6807\u7684\u7EC4</span>
                  <select v-model="studio.group" aria-label="\u9009\u62E9\u5BF9\u6BD4\u7EC4" class="qw-sel" style="width:100%;height:28px">
                    <option v-for="g in REBASED_GROUPS" :key="g.id" :value="g.id">{{ g.label }}</option>
                    <option value="custom">\u81EA\u5B9A\u4E49\u7EC4\u5408</option>
                  </select>
                  <span class="hint">\u7A97\u53E3</span>
                  <div class="qw-pills" style="justify-self:start">
                    <button v-for="d in [30, 60, 90, 180]" :key="d" type="button" :class="['ft-chip', studio.rebasedLimit === d ? 'on' : '']" @click="studio.rebasedLimit = d">{{ d }}D</button>
                  </div>
                  <template v-if="studio.group === 'custom'">
                    <span class="hint">\u6DFB\u52A0</span>
                    <div style="display:flex;flex-direction:column;gap:5px;min-width:0">
                      <symbol-picker
                        mode="add"
                        :watchlist="watchlist"
                        placeholder="\u641C\u7D22\u6807\u7684\u52A0\u5165\u5BF9\u6BD4\u2026"
                        @pick="onStudioAddCompare"
                        @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
                      />
                      <div class="sp-tags">
                        <span v-for="it in studio.customSymbols" :key="it.secid" class="sp-tag">
                          <span>{{ it.name }}</span>
                          <button type="button" @click="onStudioRemoveCompare(it.secid)">\xD7</button>
                        </span>
                      </div>
                    </div>
                  </template>
                </template>

                <template v-if="studio.baseType === 'formula_spread'">
                  <span class="hint">\u516C\u5F0F</span>
                  <select v-model="studio.preset" aria-label="\u9009\u62E9\u5408\u6210\u516C\u5F0F" class="qw-sel" style="width:100%;height:28px">
                    <option v-for="fp in FORMULA_PRESETS" :key="fp.id" :value="fp.id">{{ fp.label }}</option>
                    <option value="custom">\u81EA\u5B9A\u4E49\u53CC\u6807\u7684</option>
                  </select>
                  <template v-if="studio.preset === 'custom'">
                    <span class="hint">\u6807\u7684 A</span>
                    <symbol-picker v-model="studio.secid_a" :label="studio.name_a" :watchlist="watchlist"
                                   @pick="onStudioPickFormulaA" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
                    <span class="hint">\u8FD0\u7B97</span>
                    <div class="qw-pills" style="justify-self:start">
                      <button type="button" :class="['ft-chip', studio.op === 'ratio' ? 'on' : '']" @click="studio.op = 'ratio'">\u6BD4\u503C</button>
                      <button type="button" :class="['ft-chip', studio.op === 'spread' ? 'on' : '']" @click="studio.op = 'spread'">\u4EF7\u5DEE</button>
                    </div>
                    <span class="hint">\u6807\u7684 B</span>
                    <symbol-picker v-model="studio.secid_b" :label="studio.name_b" :watchlist="watchlist"
                                   @pick="onStudioPickFormulaB" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
                  </template>
                </template>

                <template v-if="studio.baseType === 'event_study'">
                  <span class="hint">\u56E0\u5B50</span>
                  <select v-model="studio.factor_pack" aria-label="\u9009\u62E9\u4E8B\u4EF6\u56E0\u5B50" class="qw-sel" style="width:100%;height:28px">
                    <option v-for="pk in FACTOR_PACKS" :key="pk.id" :value="pk.id">{{ pk.label }}</option>
                  </select>
                </template>

                <template v-if="studio.baseType === 'custom_echarts'">
                  <span class="hint">\u914D\u7F6E</span>
                  <a-textarea v-model:value="studio.echartsJson" :rows="6" class="ft-mono" style="font-size:11px" />
                </template>
              </div>
              <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:4px">
                <a-button size="small" @click="onSaveStudio(false)">{{ studio.editingId ? '\u66F4\u65B0' : '\u4FDD\u5B58' }}</a-button>
                <a-button type="primary" size="small" @click="onSaveStudio(true)">{{ studio.editingId ? '\u66F4\u65B0\u5E76\u6DFB\u52A0' : '\u4FDD\u5B58\u5E76\u6DFB\u52A0' }}</a-button>
              </div>
            </div>
          </div>

          <div class="wg-studio-preview">
            <div class="hint" style="font-size:11.5px;margin-bottom:6px">\u9884\u89C8</div>
            <div style="flex:1;min-height:330px;border:1px solid var(--fin-border);border-radius:10px;overflow:hidden;display:flex;background:var(--fin-card)">
              <quant-widget ref="previewRef" :type="studio.baseType" :config="studioConfig" :theme="theme"
                            :sectors="sectors" :chokepoints="chokepoints" :watchlist="watchlist"
                            @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
          </div>
        </div>

        <div v-else class="wg-grid">
          <div v-for="cw in filteredCustom" :key="cw.id" class="wg-card">
            <div class="wg-thumb">
              <img :src="cw.thumbnail" :alt="cw.title" loading="lazy" />
            </div>
            <div class="wg-info">
              <div class="wg-title">{{ cw.title }}</div>
              <div class="wg-desc">{{ cw.description }}</div>
              <div class="wg-actions">
                <button type="button" class="ft-btn on" style="height:24px;padding:0 12px" @click="$emit('add-custom', cw)">\u6DFB\u52A0</button>
                <div style="display:flex;gap:4px">
                  <button type="button" class="ft-btn" style="height:24px;padding:0 8px" @click="onEditCustom(cw)">\u7F16\u8F91</button>
                  <button type="button" class="ft-btn" style="height:24px;color:var(--down)" @click="$emit('delete-custom', cw.id)">\u5220\u9664</button>
                </div>
              </div>
            </div>
          </div>

          <div v-for="m in filteredBuiltin" :key="m.type" class="wg-card">
            <div class="wg-thumb">
              <img :src="liveWidgetThumbStore[m.type] || m.thumbnail" :alt="m.title" loading="lazy" />
            </div>
            <div class="wg-info">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                <div class="wg-title">{{ m.title }}</div>
                <span class="hint" style="font-size:10.5px;flex:none">{{ m.categoryLabel }}</span>
              </div>
              <div class="wg-desc">{{ m.summary }}</div>
              <div class="wg-actions">
                <button type="button" class="ft-btn on" style="height:24px;padding:0 12px" @click="$emit('add-builtin', m)">\u6DFB\u52A0</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aui-dialog>
  `};export{Nt as a,_e as b,bt as c,ja as d,oi as e,ni as f,gt as g,Bt as h,$t as i,ri as j,ci as k,di as l};
