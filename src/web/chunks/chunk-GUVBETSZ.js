import{a as At,b as Ct}from"./chunk-RQAPBMUR.js";import{A as ke,b as we,c as xe,e as se}from"./chunk-BLVSDXNS.js";import{d as ue,e as R,f as Lt,m as be}from"./chunk-Z2OEUEJN.js";import{B as ve,J as _t,K as D,a as st,e as y,f as lt,k as ot,o as nt,s as Oe,v as Me}from"./chunk-D4K3IWQY.js";var Ma="145",rt=["docs","settings","news","dashboard"],Ra={docs:["docs"],search:["docs"],catalog:["docs"],settings:["settings"],news:["news"],dashboard:["news","dashboard"],backtest:["dashboard"],visual:["dashboard"]},ct=new Set,ze=new Map;function Na(t){let r=`o2-css-${t}`;if(document.getElementById(r))return ct.add(t),Promise.resolve();if(ze.has(t))return ze.get(t);let s=document.createElement("link");s.id=r,s.rel="stylesheet",s.dataset.o2Domain=t,s.href=`/styles/${t}.css?v=${Ma}`;let h=new Promise(T=>{s.onload=()=>{ct.add(t),ze.delete(t),T()},s.onerror=()=>{ze.delete(t),T()}});ze.set(t,h);let i=document.querySelector('meta[name="o2-domain-styles-anchor"]'),W=rt.indexOf(t),z=i||null;if(W>=0&&i&&i.parentNode){for(let T=W+1;T<rt.length;T+=1){let A=document.getElementById(`o2-css-${rt[T]}`);if(A&&A.parentNode===i.parentNode){z=A;break}}i.parentNode.insertBefore(s,z)}else document.head.appendChild(s);return h}function Mt(t){if(typeof document>"u"||!t)return Promise.resolve();let r=Ra[t];if(!r||!r.length)return Promise.resolve();let f=[];for(let s of r)ct.has(s)||f.push(Na(s));return f.length?Promise.all(f):Promise.resolve()}var Ta=nt(()=>import("./kline_drawing-6BTGHR7C.js").then(t=>t.ProKlineV5)),Nt=nt(()=>import("./kline_drawing-6BTGHR7C.js").then(t=>t.LightweightLiveChart)),ft='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',pt='<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',Pa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',Da='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',Wa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',Oa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.2"/><rect x="14" y="3" width="7" height="5" rx="1.2"/><rect x="3" y="16" width="7" height="5" rx="1.2"/><path d="M17.5 13v8"/><path d="M13.5 17h8"/></svg>',mt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',je='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>',za='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',Ia='<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M6 4.75a1.25 1.25 0 0 1 1.9-1.07l11.25 7.25a1.25 1.25 0 0 1 0 2.14L7.9 20.32A1.25 1.25 0 0 1 6 19.25V4.75z"/></svg>',Tt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',Pt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>',Ye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>',dt=[{id:"manual",label:"\u624B\u52A8"},{id:"1m",label:"1 \u5206\u949F"},{id:"5m",label:"5 \u5206\u949F"},{id:"15m",label:"15 \u5206\u949F"},{id:"1h",label:"1 \u5C0F\u65F6"},{id:"4h",label:"4 \u5C0F\u65F6"},{id:"daily",label:"\u6BCF\u65E5"}],ai=Object.fromEntries(dt.map(t=>[t.id,t.label])),Rt={manual:0,"1m":60,"5m":300,"15m":900,"1h":3600,"4h":14400,daily:79200};function Dt(t){let r=Number(t)||0;if(!r)return"";let f=new Date(r*1e3),s=String(f.getMonth()+1).padStart(2,"0"),h=String(f.getDate()).padStart(2,"0"),i=String(f.getHours()).padStart(2,"0"),W=String(f.getMinutes()).padStart(2,"0");return`${s}-${h} ${i}:${W}`}function Wt(t,r){let f=String(t||"manual");if(f==="manual")return!1;let s=Number(r)||0;if(!s)return!0;let h=Math.floor(Date.now()/1e3);if(f==="daily"){let W=new Date(s*1e3),z=new Date;return W.getFullYear()!==z.getFullYear()||W.getMonth()!==z.getMonth()||W.getDate()!==z.getDate()?!0:h-s>=Rt.daily}let i=Rt[f]||0;return i>0&&h-s>=i}function E(t){let r={pro_kline:`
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
      <rect x="24" y="80" width="192" height="15" rx="4" fill="rgba(255,255,255,0.06)"/>`},s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112"><rect width="240" height="112" fill="#111827"/>${r[t]||r.rebased}</svg>`;return"data:image/svg+xml;utf8,"+encodeURIComponent(s)}var Ie=[{secid:"0.399300",symbol:"399300.SZ",name:"\u6CAA\u6DF1300",market:"\u6307\u6570"},{secid:"1.000001",symbol:"000001.SH",name:"\u4E0A\u8BC1\u6307\u6570",market:"\u6307\u6570"},{secid:"100.SPX",symbol:"^GSPC",name:"\u6807\u666E500",market:"\u7F8E\u80A1"},{secid:"100.NDX",symbol:"^NDX",name:"\u7EB3\u65AF\u8FBE\u514B100",market:"\u7F8E\u80A1"},{secid:"124.HSTECH",symbol:"HSTECH",name:"\u6052\u751F\u79D1\u6280",market:"\u6E2F\u80A1"},{secid:"1.600519",symbol:"600519.SH",name:"\u8D35\u5DDE\u8305\u53F0",market:"A\u80A1"},{secid:"0.300750",symbol:"300750.SZ",name:"\u5B81\u5FB7\u65F6\u4EE3",market:"A\u80A1"},{secid:"116.00700",symbol:"00700.HK",name:"\u817E\u8BAF\u63A7\u80A1",market:"\u6E2F\u80A1"},{secid:"105.NVDA",symbol:"NVDA",name:"\u82F1\u4F1F\u8FBE",market:"\u7F8E\u80A1"},{secid:"101.GC00Y",symbol:"GC=F",name:"COMEX\u9EC4\u91D1",market:"\u5546\u54C1"},{secid:"112.B00Y",symbol:"BZ=F",name:"\u5E03\u4F26\u7279\u539F\u6CB9",market:"\u80FD\u6E90"},{secid:"CG.bitcoin",symbol:"BTC",name:"Bitcoin",market:"\u52A0\u5BC6"}],Re=[{id:"cn_bluechip",label:"A\u80A1\u6838\u5FC3",secids:"0.399300,1.600519,0.300750,1.601318"},{id:"global_idx",label:"\u5168\u7403\u6307\u6570",secids:"0.399300,100.HSI,100.SPX,100.NDX"},{id:"macro_asset",label:"\u91D1\xB7\u6CB9\xB7\u503A\xB7\u6C47",secids:"101.GC00Y,112.B00Y,105.TLT,100.UDI"},{id:"tech_leaders",label:"\u4E2D\u7F8E\u79D1\u6280",secids:"105.NVDA,105.MSFT,116.00700,0.300750"}],vt=[{id:"gold_oil",label:"\u91D1\u6CB9\u6BD4"},{id:"copper_gold",label:"\u94DC\u91D1\u6BD4"},{id:"gold_silver",label:"\u91D1\u94F6\u6BD4"},{id:"csi_bond",label:"\u80A1\u503A\u6027\u4EF7\u6BD4"},{id:"us_cn_tech",label:"\u7EB3\u6307/\u6052\u79D1"},{id:"ship_oil",label:"\u822A\u8FD0/\u5E03\u6CB9"}],Ot=[{id:"macro_core",label:"\u5927\u7C7B\u8D44\u4EA7"},{id:"global_eq",label:"\u5168\u7403\u80A1\u6307"},{id:"tech_leaders",label:"\u4E2D\u7F8E\u79D1\u6280"},{id:"watchlist",label:"\u6211\u7684\u81EA\u9009"}],ht=[{id:"oversold_reversal",label:"\u51B0\u70B9\u53CD\u8F6C"},{id:"squeeze_breakout",label:"\u538B\u7F29\u7A81\u7834"},{id:"macd_golden_trend",label:"\u91D1\u53C9\u5171\u632F"},{id:"liquidity_impulse",label:"\u653E\u91CF\u8109\u51B2"}],Ge={ma5:!0,ma10:!1,ma20:!0,ma60:!0,ema12:!1,ema26:!1,boll:!0,vol:!1,macd:!0,rsi:!0},zt="o2_widget_thumbs_v2";function Fa(){try{let t=localStorage.getItem(zt),r=t?JSON.parse(t):{};return r&&typeof r=="object"?r:{}}catch{return{}}}var Ne=st(Fa());function Ha(t,r=420,f=230){return new Promise(s=>{if(!t||!String(t).startsWith("data:image/")){s("");return}let h=new Image;h.onload=()=>{try{let i=Math.min(1,r/(h.width||r),f/(h.height||f)),W=Math.max(120,Math.round((h.width||r)*i)),z=Math.max(70,Math.round((h.height||f)*i)),T=document.createElement("canvas");T.width=W,T.height=z,T.getContext("2d").drawImage(h,0,0,W,z),s(T.toDataURL("image/webp",.82))}catch{s(t)}},h.onerror=()=>s(""),h.src=t})}async function Ea(t,r){if(!t||!r||!String(r).startsWith("data:image/"))return;let f=await Ha(r);if(f){Ne[t]=f;try{let s=Object.keys(Ne);if(s.length>36)for(let h of s.slice(0,s.length-36))delete Ne[h];localStorage.setItem(zt,JSON.stringify(Ne))}catch{}}}function ii(t,r="#ffffff"){return new Promise(f=>{if(!t){f("");return}try{let s=t.getBoundingClientRect(),h=Math.max(240,Math.round(s.width||420)),i=Math.max(140,Math.round(s.height||230)),W=t.cloneNode(!0);W.setAttribute("xmlns","http://www.w3.org/2000/svg"),W.setAttribute("width",String(h)),W.setAttribute("height",String(i));let z=new XMLSerializer().serializeToString(W),T="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(z),A=new Image;A.onload=()=>{try{let I=document.createElement("canvas");I.width=420,I.height=Math.max(140,Math.round(420*i/h));let j=I.getContext("2d");j.fillStyle=r,j.fillRect(0,0,I.width,I.height),j.drawImage(A,0,0,I.width,I.height),f(I.toDataURL("image/webp",.82))}catch{f("")}},A.onerror=()=>f(""),A.src=T}catch{f("")}})}var It=[{type:"pro_kline",title:"\u4E13\u4E1A K \u7EBF",category:"kline",categoryLabel:"\u8D70\u52BF",scopes:["dashboard","markets"],defaultW:16,defaultH:14,minW:8,minH:9,summary:"K \u7EBF\u53E0\u52A0\u5747\u7EBF\u3001\u5E03\u6797\u3001\u6210\u4EA4\u91CF\u3001MACD\u3001RSI \u4E0E\u753B\u7EBF",thumbnail:E("pro_kline")},{type:"rebased_compare",title:"\u6536\u76CA\u5BF9\u6BD4",category:"kline",categoryLabel:"\u8D70\u52BF",scopes:["dashboard","markets"],defaultW:12,defaultH:11,minW:6,minH:7,summary:"\u591A\u6807\u7684\u8D77\u70B9\u5F52\u96F6\u7D2F\u8BA1\u6536\u76CA\u5BF9\u6BD4",thumbnail:E("rebased")},{type:"formula_spread",title:"\u4EF7\u5DEE\u6BD4\u503C",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["dashboard","markets"],defaultW:12,defaultH:11,minW:6,minH:7,summary:"\u91D1\u6CB9\u6BD4\u3001\u94DC\u91D1\u6BD4\u3001\u80A1\u503A\u6BD4\u53CA\u53CC\u6807\u7684\u6BD4\u503C\u901A\u9053",thumbnail:E("formula")},{type:"percentile_barcode",title:"\u5386\u53F2\u5206\u4F4D",category:"factor",categoryLabel:"\u56E0\u5B50",scopes:["dashboard","markets"],defaultW:12,defaultH:12,minW:6,minH:7,summary:"\u5927\u7C7B\u8D44\u4EA7\u4E0E\u81EA\u9009\u6807\u7684 200 \u65E5\u4EF7\u683C\u5206\u4F4D\u77E9\u9635",thumbnail:E("barcode")},{type:"event_study",title:"\u4E8B\u4EF6\u56DE\u6D4B",category:"factor",categoryLabel:"\u56E0\u5B50",scopes:["dashboard","markets"],defaultW:12,defaultH:12,minW:7,minH:8,summary:"\u53CD\u8F6C\u3001\u7A81\u7834\u3001\u91D1\u53C9\u4E0E\u653E\u91CF\u56E0\u5B50\u7684\u4E8B\u4EF6\u540E\u6536\u76CA\u5206\u5E03",thumbnail:E("factor")},{type:"analog_finder",title:"\u8D70\u52BF\u7C7B\u6BD4",category:"factor",categoryLabel:"\u56E0\u5B50",scopes:["dashboard","markets"],defaultW:12,defaultH:11,minW:6,minH:7,summary:"\u8FD1 30 \u65E5\u5F62\u6001\u5386\u53F2\u5339\u914D\u4E0E\u540E\u9A8C\u8DEF\u5F84\u63A8\u6F14",thumbnail:E("analog")},{type:"capital_flow",title:"\u4E3B\u529B\u8D44\u91D1",category:"flow",categoryLabel:"\u8D44\u91D1",scopes:["dashboard","markets"],defaultW:12,defaultH:11,minW:6,minH:7,summary:"\u884C\u4E1A\u677F\u5757\u4E3B\u529B\u8D44\u91D1\u51C0\u6D41\u5165\u4E0E\u51C0\u6D41\u51FA\u6392\u884C",thumbnail:E("flow")},{type:"rotation_quadrant",title:"\u677F\u5757\u8F6E\u52A8",category:"flow",categoryLabel:"\u8D44\u91D1",scopes:["dashboard","markets"],defaultW:12,defaultH:11,minW:6,minH:7,summary:"\u884C\u4E1A\u6DA8\u8DCC\u5E45\u3001\u4E3B\u529B\u51C0\u6D41\u5165\u4E0E\u4F53\u91CF\u56DB\u8C61\u9650\u5206\u5E03",thumbnail:E("quadrant")},{type:"divergence_radar",title:"\u80CC\u79BB\u96F7\u8FBE",category:"intel",categoryLabel:"\u60C5\u62A5",scopes:["dashboard","markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"\u8DE8\u8D44\u4EA7\u5206\u5316\u4E0E\u677F\u5757\u91CF\u4EF7\u80CC\u79BB\u4FE1\u53F7\u626B\u63CF",thumbnail:E("radar_alert")},{type:"chokepoint_watch",title:"\u822A\u8FD0\u54BD\u5589",category:"shipping",categoryLabel:"\u5546\u54C1",scopes:["dashboard","markets"],defaultW:12,defaultH:10,minW:5,minH:6,summary:"\u82CF\u4F0A\u58EB\u3001\u970D\u5C14\u6728\u5179\u3001\u9A6C\u516D\u7532\u7B49\u822A\u9053\u8D27\u8FD0\u65E5\u901A\u884C\u91CF",thumbnail:E("shipping")},{type:"macro_clock",title:"\u7F8E\u6797\u65F6\u949F",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["dashboard","markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"\u589E\u957F\u3001\u901A\u80C0\u4E0E\u7F8E\u5143\u6D41\u52A8\u6027\u52A8\u91CF\u8C61\u9650",thumbnail:E("macro_clock")},{type:"corr_matrix",title:"\u76F8\u5173\u6027\u77E9\u9635",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["dashboard","markets"],defaultW:10,defaultH:11,minW:6,minH:7,summary:"\u8DE8\u8D44\u4EA7\u4E0E\u81EA\u9009\u7EC4\u5408\u6EDA\u52A8\u76F8\u5173\u7CFB\u6570\u70ED\u529B\u77E9\u9635",thumbnail:E("corr_matrix")},{type:"risk_drawdown",title:"\u98CE\u9669\u56DE\u64A4",category:"factor",categoryLabel:"\u56E0\u5B50",scopes:["dashboard","markets"],defaultW:10,defaultH:10,minW:5,minH:6,summary:"\u5E74\u5316\u6CE2\u52A8\u7387\u3001\u6C34\u4E0B\u56DE\u64A4\u66F2\u7EBF\u3001VaR \u4E0E\u590F\u666E\u6BD4\u7387",thumbnail:E("risk_drawdown")},{type:"market_breadth",title:"\u5E02\u573A\u5E7F\u5EA6",category:"flow",categoryLabel:"\u8D44\u91D1",scopes:["dashboard","markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"\u884C\u4E1A\u6DA8\u8DCC\u6BD4\u3001\u8D44\u91D1\u51C0\u6D41\u5165\u5360\u6BD4\u4E0E\u6DA8\u8DCC\u5E45\u5206\u5E03",thumbnail:E("market_breadth")},{type:"style_factor",title:"\u98CE\u683C\u8F6E\u52A8",category:"factor",categoryLabel:"\u56E0\u5B50",scopes:["dashboard","markets"],defaultW:10,defaultH:10,minW:5,minH:6,summary:"\u6838\u5FC3\u98CE\u683C\u4E0E\u5927\u7C7B\u8D44\u4EA7 5D / 20D / 60D \u52A8\u91CF\u6392\u884C",thumbnail:E("style_factor")},{type:"commodity_dashboard",title:"\u5927\u5B97\u5546\u54C1",category:"shipping",categoryLabel:"\u5546\u54C1",scopes:["dashboard","markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"\u8D35\u91D1\u5C5E\u3001\u80FD\u6E90\u3001\u5DE5\u4E1A\u91D1\u5C5E\u4E0E\u822A\u8FD0\u94FE\u8DEF\u5B9E\u65F6\u62A5\u4EF7",thumbnail:E("commodity")},{type:"rate_spread_watch",title:"\u5229\u7387\u5229\u5DEE",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["dashboard","markets"],defaultW:8,defaultH:9,minW:5,minH:6,summary:"\u7F8E\u503A\u671F\u9650\u5229\u5DEE\u3001\u7F8E\u5143\u6307\u6570\u4E0E\u4E3B\u8981\u6C47\u7387\u8DDF\u8E2A",thumbnail:E("rate_spread")},{type:"ust_spread_dual",title:"\u7F8E\u503A\u5229\u5DEE\u53CC\u7EBF",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["dashboard","markets"],defaultW:12,defaultH:10,minW:6,minH:7,summary:"\u7F8E\u503A 10Y-2Y\u300110Y-3M \u5229\u5DEE\u4E0E 10Y \u6536\u76CA\u7387\u8D70\u52BF",thumbnail:E("rate_spread")},{type:"intel_catalyst",title:"\u50AC\u5316\u5FEB\u8BAF",category:"intel",categoryLabel:"\u60C5\u62A5",scopes:["dashboard","markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"\u9AD8\u51B2\u51FB\u5EA6\u5FEB\u8BAF\u6392\u5E8F\u4E0E\u591A\u7A7A\u60C5\u7EEA\u6BD4\u4F8B",thumbnail:E("catalyst")},{type:"sector_heatmap",title:"\u677F\u5757\u70ED\u529B\u56FE",category:"flow",categoryLabel:"\u8D44\u91D1",scopes:["dashboard","markets"],defaultW:12,defaultH:10,minW:6,minH:7,summary:"\u7533\u4E07\u4E00\u7EA7\u884C\u4E1A\u5E02\u503C\u9762\u79EF\u4E0E\u6DA8\u8DCC\u5E45\u70ED\u529B\u56FE",thumbnail:E("heatmap")},{type:"watchlist_slot",title:"\u81EA\u9009 K \u7EBF",category:"kline",categoryLabel:"\u8D70\u52BF",scopes:["dashboard"],defaultW:16,defaultH:12,minW:8,minH:8,summary:"\u81EA\u9009\u5B9E\u65F6\u62A5\u4EF7\u4E0E\u4E8B\u4EF6 K \u7EBF\u53CC\u680F\u8054\u52A8",thumbnail:E("pro_kline")},{type:"macro_curve",title:"\u7F8E\u503A\u6C47\u7387",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["dashboard","markets"],defaultW:12,defaultH:10,minW:6,minH:7,summary:"\u7F8E\u503A\u6536\u76CA\u7387\u66F2\u7EBF\u4E0E\u6838\u5FC3\u8DE8\u5883\u6C47\u7387\u724C\u4EF7",thumbnail:E("rebased")},{type:"geo_odds",title:"\u9884\u6D4B\u8D54\u7387",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["dashboard","markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"Polymarket \u5B8F\u89C2\u4E0E\u5730\u7F18\u591A\u9009\u9879\u9690\u542B\u6982\u7387",thumbnail:E("barcode")},{type:"entity_pulse",title:"\u5730\u7F18\u5B9E\u4F53",category:"intel",categoryLabel:"\u60C5\u62A5",scopes:["dashboard"],defaultW:8,defaultH:10,minW:5,minH:7,summary:"\u591A\u8BED\u79CD\u60C5\u62A5\u5B9E\u4F53\u5730\u7F18\u6001\u52BF\u4E0E\u56E0\u679C\u4F20\u5BFC",thumbnail:E("quadrant")},{type:"live_wire",title:"\u5B9E\u65F6\u5FEB\u8BAF",category:"intel",categoryLabel:"\u60C5\u62A5",scopes:["dashboard","markets"],defaultW:16,defaultH:11,minW:7,minH:6,summary:"\u4E2D\u3001\u82F1\u3001\u4FC4\u3001\u65E5\u8D22\u7ECF\u4E0E\u5730\u7F18\u5B9E\u65F6\u5FEB\u8BAF\u6D41",thumbnail:E("radar_alert")},{type:"sentiment_gauge",title:"\u5E02\u573A\u60C5\u7EEA",category:"intel",categoryLabel:"\u60C5\u62A5",scopes:["dashboard"],defaultW:8,defaultH:10,minW:5,minH:7,summary:"\u5FEB\u8BAF\u51C0\u60C5\u7EEA\u6307\u6570\u4E0E\u8BED\u79CD\u8986\u76D6\u7ED3\u6784",thumbnail:E("barcode")},{type:"desk_note",title:"Golden Note",category:"intel",categoryLabel:"\u60C5\u62A5",scopes:["dashboard"],defaultW:8,defaultH:11,minW:5,minH:6,summary:"\u8FD1 24 \u5C0F\u65F6\u8DE8\u8BED\u79CD\u6838\u5FC3\u5B8F\u89C2\u4E0E\u5E02\u573A\u7B80\u62A5",thumbnail:E("list_panel")},{type:"connector_hub",title:"\u6570\u636E\u6E90",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["dashboard"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"\u5916\u90E8\u884C\u60C5\u3001\u5B8F\u89C2\u4E0E\u65B0\u95FB\u63A5\u53E3\u8FDE\u63A5\u72B6\u6001",thumbnail:E("list_panel")},{type:"kline_main",title:"K \u7EBF\u4E3B\u56FE",category:"kline",categoryLabel:"\u8D70\u52BF",scopes:["markets"],defaultW:16,defaultH:14,minW:8,minH:8,summary:"\u72EC\u7ACB\u6807\u7684\u9501\u5B9A\u3001\u5747\u7EBF\u5E03\u6797\u91CF\u80FD\u4E0E\u4EF7\u683C\u6C34\u5E73\u7EBF",thumbnail:E("pro_kline")},{type:"watchlist",title:"\u81EA\u9009\u5217\u8868",category:"kline",categoryLabel:"\u8D70\u52BF",scopes:["markets"],defaultW:8,defaultH:12,minW:5,minH:6,summary:"\u81EA\u9009\u80A1\u5B9E\u65F6\u62A5\u4EF7\u3001\u6DA8\u8DCC\u5E45\u4E0E 5 \u65E5\u5FAE\u8D70\u52BF",thumbnail:E("list_panel")},{type:"panel_indices",title:"\u6838\u5FC3\u6307\u6570",category:"kline",categoryLabel:"\u8D70\u52BF",scopes:["markets"],defaultW:8,defaultH:12,minW:5,minH:6,summary:"\u6CAA\u6DF1\u3001\u6E2F\u80A1\u3001\u7F8E\u80A1\u4E0E\u4E9A\u6B27\u6838\u5FC3\u80A1\u6307\u62A5\u4EF7",thumbnail:E("list_panel")},{type:"panel_cn_logistics",title:"A \u80A1\u6838\u5FC3",category:"kline",categoryLabel:"\u8D70\u52BF",scopes:["markets"],defaultW:8,defaultH:12,minW:5,minH:6,summary:"A \u80A1\u5927\u76D8\u6743\u91CD\u4E0E\u884C\u4E1A\u9F99\u5934\u5B9E\u65F6\u884C\u60C5",thumbnail:E("list_panel")},{type:"panel_us_hk",title:"\u7F8E\u6E2F\u6838\u5FC3",category:"kline",categoryLabel:"\u8D70\u52BF",scopes:["markets"],defaultW:8,defaultH:12,minW:5,minH:6,summary:"\u7F8E\u80A1\u4E0E\u6E2F\u80A1\u6838\u5FC3\u8D44\u4EA7\u5B9E\u65F6\u884C\u60C5",thumbnail:E("list_panel")},{type:"panel_forex",title:"\u5168\u7403\u5916\u6C47",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"\u79BB\u5CB8\u4EBA\u6C11\u5E01\u3001\u7F8E\u5143\u6307\u6570\u4E0E\u4E3B\u8981\u8D27\u5E01\u5BF9\u884C\u60C5",thumbnail:E("list_panel")},{type:"panel_commodities",title:"\u5927\u5B97\u671F\u8D27",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"\u9EC4\u91D1\u3001\u767D\u94F6\u3001\u539F\u6CB9\u3001\u94DC\u4E0E\u5929\u7136\u6C14\u5B9E\u65F6\u62A5\u4EF7",thumbnail:E("list_panel")},{type:"panel_etf_bonds",title:"ETF \u503A\u5238",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"\u5BBD\u57FA ETF \u4E0E\u56FD\u503A ETF \u5B9E\u65F6\u884C\u60C5",thumbnail:E("list_panel")},{type:"panel_crypto",title:"\u52A0\u5BC6\u8D44\u4EA7",category:"macro",categoryLabel:"\u5B8F\u89C2",scopes:["markets"],defaultW:12,defaultH:10,minW:5,minH:6,summary:"BTC\u3001ETH \u7B49\u52A0\u5BC6\u8D44\u4EA7\u5B9E\u65F6\u884C\u60C5",thumbnail:E("list_panel")},{type:"movers_gainers",title:"\u9886\u6DA8\u699C",category:"flow",categoryLabel:"\u8D44\u91D1",scopes:["markets"],defaultW:8,defaultH:11,minW:5,minH:6,summary:"\u5F53\u65E5\u6DA8\u5E45\u5C45\u524D\u4E14\u6210\u4EA4\u6D3B\u8DC3\u6807\u7684",thumbnail:E("flow")},{type:"movers_losers",title:"\u9886\u8DCC\u699C",category:"flow",categoryLabel:"\u8D44\u91D1",scopes:["markets"],defaultW:8,defaultH:11,minW:5,minH:6,summary:"\u5F53\u65E5\u8DCC\u5E45\u5C45\u524D\u6807\u7684\u5B9E\u65F6\u8DDF\u8E2A",thumbnail:E("flow")},{type:"movers_active",title:"\u6210\u4EA4\u6D3B\u8DC3",category:"flow",categoryLabel:"\u8D44\u91D1",scopes:["markets"],defaultW:8,defaultH:11,minW:5,minH:6,summary:"\u5F53\u65E5\u5168\u5E02\u573A\u6210\u4EA4\u989D\u5C45\u524D\u6807\u7684",thumbnail:E("flow")}],si=Object.fromEntries(It.map(t=>[t.type,t]));var bt={props:{modelValue:{type:String,default:""},label:{type:String,default:""},watchlist:{type:Array,default:()=>[]},placeholder:{type:String,default:"\u641C\u80A1\u7968/\u4EE3\u7801/\u6307\u6570\u2026"},mode:{type:String,default:"select"},compact:{type:Boolean,default:!1},showWatchlistStar:{type:Boolean,default:!0},width:{type:String,default:""}},emits:["update:modelValue","pick","toggle-watchlist"],setup(t,{emit:r}){let f=y(null),s=y(null),h=y(null),i=y(!1),W=y(""),z=y([]),T=y(!1),A=y(0),I=y({}),j=y("top left"),B=0,$=0,q=D(()=>new Set((t.watchlist||[]).map(x=>x.secid))),k=D(()=>{if(t.label)return t.label;let x=t.modelValue;if(!x)return"";let V=(t.watchlist||[]).find(Z=>Z.secid===x);if(V)return V.name||V.symbol||x;let U=Ie.find(Z=>Z.secid===x);return U?U.name:x}),G=D(()=>{let x=q.value;return Ie.filter(V=>!x.has(V.secid))}),ie=D(()=>W.value.trim()?z.value||[]:[...t.watchlist||[],...G.value]);function b(){let x=f.value;if(!x)return;let V=x.getBoundingClientRect(),U=Math.min(368,Math.max(288,V.width)),Z=310,N=V.left,v="left";N+U>window.innerWidth-8&&(N=Math.max(8,V.right-U),v="right");let K=V.bottom+4,ce="top";K+Z>window.innerHeight-8&&V.top>Z+12&&(K=Math.max(8,V.top-Z-4),ce="bottom"),j.value=`${ce} ${v}`,I.value={position:"fixed",left:`${Math.round(N)}px`,top:`${Math.round(K)}px`,width:`${Math.round(U)}px`,zIndex:1400}}function H(){i.value=!0,A.value=0,ot(()=>{b(),s.value&&document.activeElement!==s.value&&s.value.focus()})}function X(){i.value=!1,W.value="",z.value=[],A.value=0}function c(){clearTimeout(B),A.value=0;let x=(W.value||"").trim();if(!x){z.value=[],T.value=!1;return}T.value=!0;let V=++$;B=setTimeout(async()=>{try{let Z=await(await fetch("/api/market/search?q="+encodeURIComponent(x))).json();if(V!==$)return;z.value=Z&&Z.ok&&Array.isArray(Z.items)?Z.items:[],A.value=0}catch{V===$&&(z.value=[])}finally{V===$&&(T.value=!1)}},160)}function o(x){let V=ie.value;if(x.key==="Escape"){x.stopPropagation(),x.preventDefault(),X();return}if(V.length){if(x.key==="ArrowDown")x.preventDefault(),A.value=(A.value+1)%V.length;else if(x.key==="ArrowUp")x.preventDefault(),A.value=(A.value-1+V.length)%V.length;else if(x.key==="Enter"){x.preventDefault();let U=V[A.value]||V[0];U&&w(U)}}}function w(x){!x||!x.secid||(t.mode==="select"&&r("update:modelValue",x.secid),r("pick",x),X())}function M(x){!x||!x.secid||r("toggle-watchlist",{secid:x.secid,symbol:x.symbol||x.secid,name:x.name||x.symbol||x.secid})}function J(x){i.value&&(f.value&&f.value.contains(x.target)||h.value&&h.value.contains(x.target)||X())}function _(){i.value&&b()}function Y(x){x?(document.addEventListener("pointerdown",J,!0),window.addEventListener("resize",_)):(document.removeEventListener("pointerdown",J,!0),window.removeEventListener("resize",_))}return ve(i,x=>Y(!!x)),Me(()=>{clearTimeout(B),Y(!1)}),{rootRef:f,inputRef:s,popRef:h,open:i,query:W,hits:z,searching:T,activeIdx:A,popStyle:I,popOrigin:j,watchlistSet:q,displayLabel:k,presetFallback:G,STAR_SVG:ft,STAR_FILL_SVG:pt,REFRESH_SVG:je,FIT_SVG:Tt,DOWNLOAD_SVG:mt,INSIGHT_SVG:Pt,SPARKLE_SVG:Ye,SEARCH_SVG:Pa,openPopover:H,closePopover:X,onInput:c,onKeydown:o,onPick:w,onToggleStar:M}},template:`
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
  `};function ut(t,r=new WeakMap){if(t===null||typeof t!="object")return t;if(r.has(t))return r.get(t);if(Array.isArray(t)){let s=[];r.set(t,s);for(let h=0;h<t.length;h++)s.push(ut(t[h],r));return s}let f={};r.set(t,f);for(let s of Object.keys(t))f[s]=ut(t[s],r);return f}function Se(t){if(typeof t!="string")return!1;let r=t.trim().toLowerCase();return["#000","#000000","#111","#111111","#222","#222222","#333","#333333","#444","#555","#666","#666666","#777","#888","#999","#aaa","#bbb","#ccc","#cccccc","#ddd","#dddddd","#e5e5e5","#e6e6e6","#eee","#eeeeee","#f0f0f0","#f5f5f5","#fff","#ffffff","black","white","gray","grey"].includes(r)}function qa(t,r,f={}){if(!t||typeof t!="object")return{};let s=ut(t),h=r?"#e2e8f0":"#0f172a",i=r?"#94a3b8":"#64748b",W=r?"rgba(148,163,184,0.14)":"rgba(15,23,42,0.08)",z=r?"#334155":"#cbd5e1",T=Number(f.width)||0,A=Number(f.height)||0,I=f.responsive!==!1&&T>0&&A>0,j=!!f.inCard,B=I&&(T<300||A<190),$=I&&T<420,q=I&&A<245,k=$||q;if(s.backgroundColor="transparent",typeof s.animation>"u"&&(s.animation=!0),s.animationDurationUpdate=160,s.textStyle={fontFamily:'-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif',...s.textStyle||{},color:h},s.title){let o=w=>!w||typeof w!="object"?w:j&&(!w.subtext||q)?{...w,show:!1}:{...w,textStyle:{fontSize:k?11:12,fontWeight:600,color:h,...w.textStyle||{}},subtextStyle:{fontSize:k?9.5:10.5,color:i,...w.subtextStyle||{}}};s.title=Array.isArray(s.title)?s.title.map(o):o(s.title)}let G=!1;if(s.legend){let o=w=>{if(!w||typeof w!="object"||w.show===!1)return w;G=!0;let M={type:"scroll",pageIconSize:10,pageIconColor:h,pageIconInactiveColor:z,pageTextStyle:{color:i,fontSize:10},itemWidth:k?10:12,itemHeight:k?6:8,...w,textStyle:{fontSize:k?9.5:10.5,color:i,...w.textStyle||{}}};return j&&$&&(M.orient==="vertical"||M.right!==void 0&&M.top===void 0)&&(M.orient="horizontal",M.top=2,M.left=6,M.right=6,delete M.bottom),M};s.legend=Array.isArray(s.legend)?s.legend.map(o):o(s.legend)}let ie=s.tooltip&&typeof s.tooltip=="object"?{...s.tooltip}:{};if(typeof ie.valueFormatter=="string"){let o=ie.valueFormatter;ie.valueFormatter=w=>w==null?"-":o.replace(/\{c\}|\{value\}/g,String(w))}s.tooltip={trigger:"axis",confine:!0,backgroundColor:r?"rgba(15,23,42,0.94)":"rgba(255,255,255,0.96)",borderColor:z,textStyle:{color:h,fontSize:B?10.5:11.5},...ie};let b=(o,w=!1)=>{if(!o)return o;let M=J=>{if(!J||typeof J!="object")return J;let _=J.axisLine&&J.axisLine.lineStyle||{},Y=J.splitLine&&J.splitLine.lineStyle||{},x=!_.color||Se(_.color)?z:_.color,V=!Y.color||Se(Y.color)?W:Y.color,U=J.axisLabel&&typeof J.axisLabel=="object"?{...J.axisLabel}:{};U.color&&Se(U.color)&&(U.color=i);let Z={...J,axisLabel:{fontSize:B?9:k?9.5:10.5,color:i,...w?{}:{hideOverlap:!0},...U,...B&&typeof U.fontSize=="number"?{fontSize:Math.min(U.fontSize,9.5)}:{}},axisLine:{...J.axisLine||{},lineStyle:{..._,color:x}},splitLine:{...J.splitLine||{},lineStyle:{...Y,color:V}},nameTextStyle:{color:i,fontSize:k?9.5:10,...J.nameTextStyle||{}}};return j&&B&&Z.name&&(Z.name=""),Z};return Array.isArray(o)?o.map(M):M(o)};s.xAxis&&(s.xAxis=b(s.xAxis,!1)),s.yAxis&&(s.yAxis=b(s.yAxis,!0));let H=Array.isArray(s.series)?s.series:s.series?[s.series]:[],X=H[0]?.type,c=["pie","radar","gauge","treemap","sankey","funnel","graph"].includes(X);for(let o of H)!o||typeof o!="object"||(o.markLine&&(o.markLine.lineStyle&&Se(o.markLine.lineStyle.color)&&(o.markLine.lineStyle={...o.markLine.lineStyle,color:r?"#cbd5e1":"#334155"}),o.markLine.label&&(!o.markLine.label.color||Se(o.markLine.label.color))&&(o.markLine.label={...o.markLine.label,color:h,fontSize:k?9.5:o.markLine.label.fontSize||10.5}),Array.isArray(o.markLine.data)&&(o.markLine.data=o.markLine.data.map(w=>{if(!w||typeof w!="object")return w;let M={...w};return M.lineStyle&&Se(M.lineStyle.color)&&(M.lineStyle={...M.lineStyle,color:r?"#cbd5e1":"#334155"}),M}))),o.label&&Se(o.label.color)&&(o.label={...o.label,color:h}));if(!s.grid)c||(s.grid={left:$?8:12,right:$?12:16,top:G?q?26:32:q?12:18,bottom:q?12:20,containLabel:!0});else if(!Array.isArray(s.grid)&&(s.grid.containLabel=!0,j&&I)){if(typeof s.grid.left=="number"&&s.grid.left>24&&(s.grid.left=$?6:12),typeof s.grid.right=="number"&&s.grid.right>32&&(s.grid.right=$?14:26),typeof s.grid.top=="number"){let o=G?q?26:32:q?12:18;s.grid.top=Math.min(s.grid.top,o+8),G&&s.grid.top<o&&(s.grid.top=o)}typeof s.grid.bottom=="number"&&s.grid.bottom>26&&(s.grid.bottom=q?10:18)}if(j&&I){let o=Array.isArray(s.yAxis)?s.yAxis[0]:s.yAxis,w=Array.isArray(s.xAxis)?s.xAxis[0]:s.xAxis,M=Array.isArray(s.dataZoom)&&s.dataZoom.some(_=>_&&_.yAxisIndex!==void 0),J=Array.isArray(s.dataZoom)&&s.dataZoom.some(_=>_&&(_.xAxisIndex!==void 0||_.yAxisIndex===void 0));if(o&&o.type==="category"&&Array.isArray(o.data)&&o.data.length>=7&&!Array.isArray(s.grid)){let _=o.data.length,Y=typeof s.grid?.top=="number"?s.grid.top:20,x=typeof s.grid?.bottom=="number"?s.grid.bottom:18,V=Math.max(72,A-Y-x-16),Z=Math.max(4,Math.floor(V/(B?15:17.5))),N=T<290?4:T<390?6:T<520?8:14;if(o.axisLabel.formatter||(o.axisLabel.formatter=v=>{let K=String(v??"");return K.length>N?K.slice(0,N)+"\u2026":K}),_>Z&&!M){o.axisLabel.interval=0;let v=Array.isArray(s.dataZoom)?s.dataZoom.slice():[];v.push({type:"inside",yAxisIndex:0,startValue:0,endValue:Z-1,zoomOnMouseWheel:!1,moveOnMouseWheel:!0,moveOnMouseMove:!1},{type:"slider",yAxisIndex:0,width:8,right:2,top:Y,bottom:x+8,startValue:0,endValue:Z-1,showDetail:!1,brushSelect:!1,borderColor:"transparent",backgroundColor:r?"rgba(148,163,184,0.12)":"rgba(15,23,42,0.06)",fillerColor:r?"rgba(59,130,246,0.45)":"rgba(59,130,246,0.38)",handleSize:0}),s.dataZoom=v,s.grid&&!Array.isArray(s.grid)&&(s.grid.right=Math.max(Number(s.grid.right)||0,$?22:34))}else o.axisLabel.interval=0;for(let v of H)v&&v.type==="bar"&&v.label&&v.label.show&&(T<300?v.label={...v.label,show:!1}:v.label={...v.label,fontSize:k?9:Math.min(10.5,Number(v.label.fontSize)||10)})}if(w&&w.type==="category"&&Array.isArray(w.data)&&w.data.length>=6&&!Array.isArray(s.grid)){let _=w.data.length,Y=(T-40)/_;if(Y<38&&typeof w.axisLabel.rotate>"u"&&(w.axisLabel.rotate=Y<24?32:20),_>18&&T<380&&!J){let x=Array.isArray(s.dataZoom)?s.dataZoom.slice():[];x.push({type:"inside",xAxisIndex:0,start:0,end:Math.max(40,Math.round(14/_*100))}),s.dataZoom=x}}for(let _ of H)!_||typeof _!="object"||(_.type==="pie"?(_.center=["50%",G?"56%":"50%"],B?(_.radius=Array.isArray(_.radius)?["34%","66%"]:"66%",_.label={..._.label||{},show:!1},_.labelLine={..._.labelLine||{},show:!1}):k&&(_.radius=Array.isArray(_.radius)?["34%","62%"]:"62%",_.label&&(_.label={..._.label,fontSize:9.5}))):_.type==="gauge"&&(_.radius=B?"92%":"86%",_.detail={..._.detail||{},fontSize:B?14:k?16:20},_.title={..._.title||{},fontSize:B?10:11.5}));if(s.radar){let _=Y=>({...Y,center:["50%",G?"56%":"52%"],radius:B?"52%":k?"58%":Y.radius||"66%",axisName:{fontSize:B?9:k?10:11,color:i,...Y.axisName||{}}});s.radar=Array.isArray(s.radar)?s.radar.map(_):_(s.radar)}}return s}function Ba(t){let r=Number(t);if(!Number.isFinite(r))return String(t);let f=Math.abs(r);return f>=1e5?(r/1e3).toFixed(0)+"k":f>=1e4?(r/1e3).toFixed(1)+"k":f>=100?r.toFixed(0):f>=1?r.toFixed(2).replace(/\.?0+$/,""):r.toFixed(3).replace(/\.?0+$/,"")}var Ft={props:{option:{type:Object,default:null},theme:{type:String,default:"light"},height:{type:String,default:"100%"},wantSnapshot:{type:Boolean,default:!1},responsive:{type:Boolean,default:!0},inCard:{type:Boolean,default:!1}},emits:["snapshot","chart-click"],setup(t,{emit:r,expose:f}){let s=y(null),h=null,i=null,W=0,z=0,T=0,A=0,I=0;function j(b=1.5){if(!h)return"";try{return h.getDataURL({type:"png",pixelRatio:b,backgroundColor:t.theme==="dark"?"#0f172a":"#ffffff"})}catch{return""}}let B=!1,$=!1;function q(){let b=s.value;if(!b||!b.clientWidth||!b.clientHeight||!t.option)return;let H=At();if(!H){B||(B=!0,Ct().then(()=>{B=!1,$||ie()}).catch(()=>{B=!1}));return}A=b.clientWidth,I=b.clientHeight,h||(h=H.init(b),h.on("click",o=>r("chart-click",o)));let X=t.theme==="dark",c=qa(t.option,X,{width:A,height:I,responsive:t.responsive,inCard:t.inCard});h.setOption(c,{notMerge:!0}),t.wantSnapshot&&(clearTimeout(T),T=setTimeout(()=>{let o=j();o&&r("snapshot",o)},280))}let k=!1,G=0;function ie(){G&&cancelAnimationFrame(G),G=requestAnimationFrame(()=>{G=0;let b=s.value;if(!b||!b.clientWidth||!b.clientHeight){k=!0;return}k=!1,q()})}return Oe(()=>{ot(()=>{q(),s.value&&typeof ResizeObserver<"u"&&(i=new ResizeObserver(b=>{let H=b[0]&&b[0].contentRect;if(!H||H.width<=0||H.height<=0)return;let X=Math.round(H.width),c=Math.round(H.height);W&&cancelAnimationFrame(W),W=requestAnimationFrame(()=>{if(W=0,!!s.value){if(!h||k){k=!1,q();return}h.resize(),t.responsive&&t.inCard&&(Math.abs(X-A)>=24||Math.abs(c-I)>=24)&&(clearTimeout(z),z=setTimeout(()=>{s.value&&h&&q()},140))}})}),i.observe(s.value))})}),ve(()=>[t.option,t.theme,t.responsive,t.inCard],ie),Me(()=>{$=!0,clearTimeout(T),clearTimeout(z),W&&cancelAnimationFrame(W),G&&cancelAnimationFrame(G),i&&i.disconnect(),h&&(h.dispose(),h=null)}),f({capturePng:j}),{elRef:s}},template:`<div ref="elRef" :style="{ width: '100%', height: height, minHeight: 0, flex: height === '100%' ? '1 1 auto' : undefined }"></div>`};function _e(t){return t?Array.isArray(t)?t.map(r=>typeof r=="string"?{secid:r,name:r}:r).filter(r=>r&&r.secid):String(t).split(",").map(r=>r.trim()).filter(Boolean).map(r=>{let f=Ie.find(s=>s.secid===r);return{secid:r,name:f&&f.name||r}}):[]}function Ht(t){let r=[];if(t&&Array.isArray(t.redlines))for(let f of t.redlines)f&&Number.isFinite(Number(f.price))&&String(f.price).trim()!==""&&r.push({price:Number(f.price),label:f.label||"\u9884\u8B66\u7EBF",color:f.color||"#f43f5e"});return!r.length&&t&&Number.isFinite(Number(t.redline))&&String(t.redline).trim()!==""&&r.push({price:Number(t.redline),label:t.redlineLabel||"\u9884\u8B66\u7EBF",color:"#f43f5e"}),r}var ye=new Map,Ve=new Map,Et={components:{"o2-echarts":Ft,"symbol-picker":bt,"pro-kline-v5":Ta,"lightweight-live-chart":Nt},props:{type:{type:String,required:!0},config:{type:Object,default:()=>({})},theme:{type:String,default:"light"},sectors:{type:Array,default:()=>[]},chokepoints:{type:Array,default:()=>[]},customWidgets:{type:Array,default:()=>[]},watchlist:{type:Array,default:()=>[]},overview:{type:Object,default:()=>({})},macro:{type:Object,default:()=>({})},geo:{type:Object,default:()=>({})},movers:{type:Object,default:()=>({})},newsStatus:{type:Object,default:()=>({})},newsItems:{type:Array,default:()=>[]}},emits:["pick-symbol","pick-marker","ask-ai","update-thumb","update-config","toggle-watchlist"],setup(t,{emit:r,expose:f}){let s=y(null),h=y(null),i=y(560),W=y(320),z=null,T=y(!1),A=y(t.config&&t.config.secid||"0.399300"),I=y(t.config&&t.config.secidName||""),j=y(t.config&&t.config.interval||"1d"),B=y(Number(t.config?.limit)||140),$=y(t.config?.overlays?!!t.config.overlays.boll:!!t.config?.showBoll),q=y(t.config?.redline??""),k=y(t.config?.redlineLabel||"\u9884\u8B66\u7EBF"),G=y(t.config&&t.config.group||(t.config&&t.config.secids?"custom":"cn_bluechip")),ie=y(Number(t.config?.rebasedLimit)||90),b=y(_e(t.config&&(t.config.customSymbols||t.config.secids))),H=y(t.config&&t.config.preset||"gold_oil"),X=y(t.config&&t.config.secid_a||"101.GC00Y"),c=y(t.config&&t.config.name_a||""),o=y(t.config&&t.config.secid_b||"112.B00Y"),w=y(t.config&&t.config.name_b||""),M=y(t.config&&t.config.op||"ratio"),J=y(t.config&&t.config.factor_pack||"oversold_reversal"),_=y(t.config&&t.config.corrGroup||"macro_core"),Y=y(Number(t.config?.corrLimit)||60),x=y(Number(t.config?.riskLimit)||240),V=y(t.config&&t.config.styleView||"rank"),U=y("all"),Z=y(t.config&&t.config.defaultFilter||"all"),N=y(t.config&&t.config.sensitivity||"standard"),v=y(t.config&&t.config.chokeMode||"split"),K=y(t.config&&t.config.catalystFilter||"all"),ce=y(t.config&&t.config.range||"2y"),Q=lt(null),oe=0,pe=D(()=>new Set((t.watchlist||[]).map(e=>e.secid))),Le=D(()=>{let e=t.config&&t.config.overlays||{};return{ma5:e.ma5!==!1,ma10:!!e.ma10,ma20:e.ma20!==!1,ma60:!!e.ma60,ema12:!!e.ema12,ema26:!!e.ema26,boll:e.boll!==void 0?!!e.boll:$.value,vol:e.vol!==!1,macd:!!e.macd,rsi:!!e.rsi}}),Fe=D(()=>{let e=t.config&&t.config.poolMode||"default";return e==="watchlist"?(t.watchlist||[]).map(a=>a.secid).filter(Boolean).join(","):e==="custom"?_e(t.config&&(t.config.barcodeSymbols||t.config.secids)).map(a=>a.secid).join(","):""});function te(e){r("update-config",e)}function u(e){!e||!e.secid||(A.value=e.secid,I.value=e.name||e.symbol||e.secid,te({secid:A.value,secidName:I.value}))}function P(e){j.value=e,te({interval:e})}function O(){$.value=!$.value,te({showBoll:$.value,overlays:{...Le.value,boll:$.value}})}function ne(e){let a=!!Le.value[e];te({overlays:{...Le.value,[e]:!a}})}function ee(){clearTimeout(oe),oe=setTimeout(()=>{te({redline:q.value,redlineLabel:k.value})},360)}function me(e){G.value=e,e==="custom"?(b.value.length||(b.value=_e(Re[0].secids)),te({group:"custom",secids:b.value.map(a=>a.secid).join(","),customSymbols:b.value.slice()})):te({group:e,secids:""})}function Ue(e){if(!(!e||!e.secid)&&!b.value.some(a=>a.secid===e.secid)){if(b.value.length>=6){se.info("\u6700\u591A\u540C\u65F6\u5BF9\u6BD4 6 \u53EA\u6807\u7684");return}b.value=[...b.value,{secid:e.secid,name:e.name||e.symbol||e.secid}],G.value="custom",te({group:"custom",secids:b.value.map(a=>a.secid).join(","),customSymbols:b.value.slice()})}}function qt(e){if(b.value.length<=2){se.info("\u81F3\u5C11\u4FDD\u7559 2 \u53EA\u5BF9\u6BD4\u6807\u7684");return}let a=b.value.findIndex(g=>g.secid===e);if(a<0)return;let l=b.value[a];b.value=b.value.filter(g=>g.secid!==e),te({group:"custom",secids:b.value.map(g=>g.secid).join(","),customSymbols:b.value.slice()}),xe({message:`\u5BF9\u6BD4\u6807\u7684\u300C${we(l.name||e)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){if(b.value.some(L=>L.secid===l.secid))return;let g=b.value.slice();g.splice(Math.min(a,g.length),0,l),b.value=g,te({group:"custom",secids:g.map(L=>L.secid).join(","),customSymbols:g.slice()})}})}function Bt(e){H.value=e,te({preset:e,secid_a:X.value,name_a:c.value,secid_b:o.value,name_b:w.value,op:M.value})}function $t(e){!e||!e.secid||(X.value=e.secid,c.value=e.name||e.symbol||e.secid,H.value="custom",te({preset:"custom",secid_a:X.value,name_a:c.value,secid_b:o.value,name_b:w.value,op:M.value}))}function Vt(e){!e||!e.secid||(o.value=e.secid,w.value=e.name||e.symbol||e.secid,H.value="custom",te({preset:"custom",secid_a:X.value,name_a:c.value,secid_b:o.value,name_b:w.value,op:M.value}))}function Gt(){M.value=M.value==="ratio"?"spread":"ratio",H.value="custom",te({preset:"custom",secid_a:X.value,name_a:c.value,secid_b:o.value,name_b:w.value,op:M.value})}function jt(e){ce.value=e,te({range:e})}function Yt(e){J.value=e,te({factor_pack:e})}function Ut(e){ie.value=e,te({rebasedLimit:e})}function Kt(e){_.value=e,te({corrGroup:e})}function Jt(e){Y.value=e,te({corrLimit:e})}function Zt(e){x.value=e,te({riskLimit:e})}function Xt(){let e=(t.config&&t.config.fitMode)==="raw"?"auto":"raw";te({fitMode:e})}function Qt(){let e=St();if(!e){se.info("\u5F53\u524D\u56FE\u8868\u5C1A\u5728\u6E32\u67D3\u4E2D");return}let a=document.createElement("a");a.href=e,a.download=(le.value&&le.value.title||"o2-chart")+".png",a.click()}let yt={divergence_radar:6e5,macro_clock:3e5,style_factor:3e5,corr_matrix:3e5,percentile_barcode:3e5,risk_drawdown:3e5,formula_spread:3e5,ust_spread_dual:18e5,analog_finder:3e5,event_study:3e5,rebased_compare:18e4,pro_kline:6e4},Ke=!1;function Je(e=!1){let a=t.type;if(a==="pro_kline")return"/api/market/kline?"+new URLSearchParams({secid:A.value,interval:j.value,limit:String(B.value||140),name:I.value||""}).toString();if(a==="rebased_compare"){let l="";return G.value==="custom"&&b.value.length?l=b.value.map(L=>L.secid).join(","):l=(Re.find(L=>L.id===G.value)||Re[0]).secids,`/api/market/quant?action=rebased&limit=${Number(ie.value)||90}&secids=`+encodeURIComponent(l)}if(a==="ust_spread_dual"){if(!d||!d.ok||!Array.isArray(d.dates)||!d.dates.length)return null;let l=cfg.showY10!==!1&&!!d.has_y10,g=cfg.zeroLine!==!1,L=cfg.areaFill!==!1,n=R("10Y Yield","10Y\u6536\u76CA\u7387"),m=["10Y-2Y"],S=[{name:"10Y-2Y",type:"line",data:d.s10_2y||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#ef4444"},areaStyle:L?{color:"rgba(239,68,68,0.08)"}:void 0,markLine:g?{silent:!0,symbol:"none",lineStyle:{color:"#94a3b8",type:"dashed",width:1},label:{formatter:"0",fontSize:10},data:[{yAxis:0}]}:void 0}];return d.has_3m&&(m.push("10Y-3M"),S.push({name:"10Y-3M",type:"line",data:d.s10_3m||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#3b82f6"}})),l&&(m.push(n),S.push({name:n,type:"line",yAxisIndex:1,data:d.y10||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:1.4,color:"#94a3b8",type:"dotted"}})),{tooltip:{trigger:"axis"},legend:{data:m,right:12,top:2,itemWidth:14,itemHeight:8,textStyle:{fontSize:10.5}},grid:{containLabel:!0,left:12,right:l?12:16,top:28,bottom:20},xAxis:{type:"category",data:d.dates,axisLabel:{fontSize:10,hideOverlap:!0}},yAxis:l?[{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:p=>(p>0?"+":"")+Number(p).toFixed(1)}},{type:"value",scale:!0,splitLine:{show:!1},axisLabel:{fontSize:10,formatter:p=>Number(p).toFixed(1)+"%"}}]:{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:p=>(p>0?"+":"")+Number(p).toFixed(1)}},series:S}}if(a==="formula_spread")return H.value==="custom"?"/api/market/quant?"+new URLSearchParams({action:"formula",preset:"custom",secid_a:X.value,secid_b:o.value,op:M.value}).toString():"/api/market/quant?action=formula&preset="+encodeURIComponent(H.value);if(a==="percentile_barcode"){let l=Fe.value;return l?"/api/market/quant?action=barcode&secids="+encodeURIComponent(l):"/api/market/quant?action=barcode"}if(a==="analog_finder")return"/api/market/quant?action=analog&secid="+encodeURIComponent(A.value);if(a==="event_study")return`/api/market/quant?action=factors&secid=${encodeURIComponent(A.value)}&factor_pack=${encodeURIComponent(J.value)}`;if(a==="divergence_radar"){let l=new URLSearchParams({action:"divergence",sensitivity:N.value||"standard"});return e===!0&&l.set("force","1"),"/api/market/quant?"+l.toString()}if(a==="macro_clock")return"/api/market/quant?action=macro_regime";if(a==="corr_matrix"){let l=new URLSearchParams({action:"correlation",group:_.value,limit:String(Y.value||60)});if(_.value==="watchlist"){let g=(t.watchlist||[]).map(L=>L.secid).filter(Boolean).slice(0,7).join(",");g&&l.set("secids",g)}return"/api/market/quant?"+l.toString()}if(a==="risk_drawdown")return`/api/market/quant?action=risk_metrics&secid=${encodeURIComponent(A.value)}&limit=${x.value||240}`;if(a==="style_factor")return"/api/market/quant?action=style_rotation";if(a==="ust_spread_dual"){let l=new URLSearchParams({action:"ust_spreads",range:ce.value||"2y"});return e===!0&&l.set("force","1"),"/api/market/quant?"+l.toString()}return""}async function ea(e,a,l=18e4){let g=Date.now(),L=Ke,n=a||e;if(!L){let S=ye.get(n);if(S&&g-S.ts<l)return S.data;if(Ve.has(n))return Ve.get(n)}let m=fetch(e).then(S=>S.json()).then(S=>{if(S&&S.ok!==!1){if(ye.size>=80){let p=ye.keys().next().value;p!==void 0&&ye.delete(p)}ye.set(n,{ts:Date.now(),data:S})}return S}).finally(()=>{Ve.delete(n)});return L||Ve.set(n,m),m}let ta=new Set(["capital_flow","rotation_quadrant","chokepoint_watch","custom_echarts","market_breadth","commodity_dashboard","rate_spread_watch","intel_catalyst"]),Ze=Je(!1);Ze&&ye.has(Ze)&&(Q.value=ye.get(Ze).data);async function Te(e=!1){let a=t.type;if(ta.has(a))return;let l=e===!0,g=Je(!1),L=Je(l);if(!L)return;let n=yt[a]||18e4,m=ye.get(g);if(m&&m.data&&(Q.value=m.data,!l&&Date.now()-m.ts<n)){T.value=!1;return}T.value=!0,Ke=l;try{let S=await ea(L,g,n);S&&(Q.value=S)}catch{}finally{Ke=!1,T.value=!1}}let Ae=0,Xe=0;Oe(()=>{if(Te(!1),t.type==="divergence_radar"||t.type==="macro_clock"){let e=yt[t.type]||3e5;Xe=setInterval(()=>{typeof document<"u"&&document.hidden||s.value&&s.value.offsetParent===null||Te(!1)},e)}s.value&&typeof ResizeObserver<"u"&&(z=new ResizeObserver(e=>{let a=e[0]&&e[0].contentRect;if(!a||a.width<=0||a.height<=0)return;let l=Math.round(a.width),g=Math.round(a.height);l===i.value&&g===W.value||(Ae&&cancelAnimationFrame(Ae),Ae=requestAnimationFrame(()=>{Ae=0,i.value=l,W.value=g}))}),z.observe(s.value))}),Me(()=>{clearTimeout(oe),Xe&&clearInterval(Xe),Ae&&cancelAnimationFrame(Ae),z&&z.disconnect()});let aa=D(()=>(G.value==="custom"?b.value.map(e=>e.secid).join(","):G.value)+":"+ie.value),ia=D(()=>_.value+":"+Y.value+":"+(_.value==="watchlist"?(t.watchlist||[]).map(e=>e.secid).join(","):""));ve(()=>[t.type,A.value,j.value,B.value,aa.value,H.value,X.value,o.value,M.value,J.value,Fe.value,ia.value,x.value,N.value,ce.value],Te),ve(()=>{let e=t.config;return e?[e.secid,e.secidName,e.interval,e.limit,e.rebasedLimit,e.overlays&&e.overlays.boll,e.showBoll,e.preset,e.secid_a,e.name_a,e.secid_b,e.name_b,e.op,e.factor_pack,e.corrGroup,e.corrLimit,e.riskLimit,e.styleView,e.sensitivity,e.defaultFilter,e.chokeMode,e.catalystFilter,e.range,e.redline,e.redlineLabel,e.group,e.customSymbols,e.secids].join("|"):""},()=>{let e=t.config;if(e&&(e.secid&&e.secid!==A.value&&(A.value=e.secid),e.secidName!==void 0&&e.secidName!==I.value&&(I.value=e.secidName),e.interval&&e.interval!==j.value&&(j.value=e.interval),e.limit&&Number(e.limit)!==B.value&&(B.value=Number(e.limit)),e.rebasedLimit&&Number(e.rebasedLimit)!==ie.value&&(ie.value=Number(e.rebasedLimit)),e.overlays&&e.overlays.boll!==void 0&&e.overlays.boll!==$.value?$.value=!!e.overlays.boll:e.showBoll!==void 0&&e.showBoll!==$.value&&($.value=e.showBoll),e.preset&&e.preset!==H.value&&(H.value=e.preset),e.secid_a&&e.secid_a!==X.value&&(X.value=e.secid_a),e.name_a!==void 0&&e.name_a!==c.value&&(c.value=e.name_a),e.secid_b&&e.secid_b!==o.value&&(o.value=e.secid_b),e.name_b!==void 0&&e.name_b!==w.value&&(w.value=e.name_b),e.op&&e.op!==M.value&&(M.value=e.op),e.factor_pack&&e.factor_pack!==J.value&&(J.value=e.factor_pack),e.corrGroup&&e.corrGroup!==_.value&&(_.value=e.corrGroup),e.corrLimit&&Number(e.corrLimit)!==Y.value&&(Y.value=Number(e.corrLimit)),e.riskLimit&&Number(e.riskLimit)!==x.value&&(x.value=Number(e.riskLimit)),e.styleView&&e.styleView!==V.value&&(V.value=e.styleView),e.sensitivity&&e.sensitivity!==N.value&&(N.value=e.sensitivity),e.defaultFilter&&e.defaultFilter!==Z.value&&(Z.value=e.defaultFilter),e.chokeMode&&e.chokeMode!==v.value&&(v.value=e.chokeMode),e.catalystFilter&&e.catalystFilter!==K.value&&(K.value=e.catalystFilter),e.range&&e.range!==ce.value&&(ce.value=e.range),e.redline!==void 0&&e.redline!==q.value&&(q.value=e.redline),e.redlineLabel&&e.redlineLabel!==k.value&&(k.value=e.redlineLabel),e.group&&e.group!==G.value&&(G.value=e.group),e.customSymbols||e.secids)){let a=_e(e.customSymbols||e.secids);a.length&&a.map(l=>l.secid).join(",")!==b.value.map(l=>l.secid).join(",")&&(b.value=a)}});let le=D(()=>{let e=t.config&&t.config.customWidgetId;return e&&(t.customWidgets||[]).find(a=>a.id===e)||null}),He=lt(null),Ee=y(0),Pe=y(""),qe=y(!1),Ce=0,he=D(()=>t.config&&t.config.code||le.value&&le.value.spec&&le.value.spec.code||""),sa=D(()=>t.config&&t.config.params||le.value&&le.value.spec&&le.value.spec.params||{}),Be=D(()=>t.config&&t.config.refreshPolicy||le.value&&le.value.spec&&le.value.spec.refreshPolicy||(he.value?"daily":"manual")),gt=D(()=>{let e=Number(t.config&&t.config.lastRunAt||0),a=Number(le.value&&le.value.spec&&le.value.spec.lastRunAt||0);return Math.max(Ee.value||0,e,a)}),la=D(()=>Pe.value||t.config&&t.config.lastError||le.value&&le.value.spec&&le.value.spec.lastError||""),oa=D(()=>he.value?Dt(gt.value):"");async function Qe(e=!1){if(!(t.type!=="custom_echarts"||!he.value||qe.value)){qe.value=!0,Pe.value="";try{let a=await fetch("/api/widgets/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:t.config&&t.config.customWidgetId||"",code:he.value,params:sa.value||{},refreshPolicy:Be.value})}).then(l=>l.json());if(a&&a.ok&&a.option)He.value=a.option,Ee.value=Number(a.lastRunAt)||Math.floor(Date.now()/1e3),Pe.value="",te({option:a.option,lastRunAt:Ee.value,lastError:""}),e&&se.success(`\u6570\u636E\u5DF2\u5237\u65B0\uFF08${a.elapsedMs||0}ms\uFF09`);else{let l=a&&a.error||"\u6570\u636E\u5237\u65B0\u5931\u8D25";Pe.value=l,e&&se.error(l)}}catch(a){Pe.value=String(a),e&&se.error("\u6570\u636E\u5237\u65B0\u5931\u8D25\uFF1A"+String(a))}finally{qe.value=!1}}}let et=_t();function tt(){if(t.type!=="custom_echarts"||!he.value||typeof document<"u"&&document.visibilityState==="hidden")return;let e=et&&et.proxy&&et.proxy.$el;e&&e.nodeType===1&&e.offsetParent===null||Wt(Be.value,gt.value)&&Qe(!1)}function wt(){if(Ce&&(clearInterval(Ce),Ce=0),t.type!=="custom_echarts"||!he.value)return;let e=Be.value;if(!e||e==="manual")return;Ce=setInterval(tt,e==="1m"?15e3:e==="5m"?3e4:6e4)}function xt(){typeof document<"u"&&document.visibilityState==="visible"&&tt()}ve([he,Be],()=>{wt()}),Oe(()=>{t.type==="custom_echarts"&&he.value&&(tt(),wt()),typeof document<"u"&&document.addEventListener("visibilitychange",xt)}),Me(()=>{Ce&&clearInterval(Ce),typeof document<"u"&&document.removeEventListener("visibilitychange",xt)});let na=D(()=>t.config&&t.config.description||le.value&&le.value.description||""),ra=D(()=>{let e=(Q.value&&Q.value.items||[]).slice();U.value==="hot"?e=e.filter(l=>l.percentile>=75):U.value==="ice"&&(e=e.filter(l=>l.percentile<=25));let a=t.config&&t.config.sortOrder||"desc";return e.sort((l,g)=>a==="asc"?l.percentile-g.percentile:g.percentile-l.percentile),e}),ca=D(()=>{let e=Q.value;if(t.type!=="pro_kline"||!e||!Array.isArray(e.bars)||!e.bars.length)return null;let a=e.indicators&&e.indicators.rsi14||[],l=a.length?Number(a[a.length-1].value):null,g="\u4E2D\u6027",L="info";return l!=null&&(l>=70?(g=`RSI ${l.toFixed(0)} \u8D85\u4E70`,L="high"):l<=30?(g=`RSI ${l.toFixed(0)} \u8D85\u5356`,L="ok"):(g=`RSI ${l.toFixed(0)}`,L="info")),{price:e.price,pct:e.pct,state:g,stateCls:L}}),da=D(()=>Ht({...t.config||{},redline:q.value,redlineLabel:k.value})),ua=D(()=>{let e=Q.value;if(t.type!=="rebased_compare"||!e||!Array.isArray(e.series)||!e.series.length)return null;let a=e.series.slice().sort((L,n)=>(n.latest_pct||0)-(L.latest_pct||0)),l=a[0],g=a[a.length-1];return{leader:l,laggard:g,spread:Number(((l.latest_pct||0)-(g.latest_pct||0)).toFixed(1))}}),fa=D(()=>{let e=Q.value;if(t.type!=="analog_finder"||!e||!Array.isArray(e.analogs)||!e.analogs.length)return null;let a=e.analogs.map(L=>Number(L.forward_20d_pct)||0),l=a.reduce((L,n)=>L+n,0)/a.length,g=a.filter(L=>L>0).length;return{avg:Number(l.toFixed(2)),upCnt:g,total:a.length,top:e.analogs[0]}}),pa=D(()=>{let e=t.sectors||[];if(!e.length)return null;let a=0,l=0;for(let g of e){let L=(Number(g.net_inflow)||0)/1e8;L>=0?a+=L:l+=L}return{net:Number((a+l).toFixed(1)),pos:Number(a.toFixed(1)),neg:Number(l.toFixed(1))}}),ma=D(()=>{let e=t.sectors||[],a={lead:0,lurk:0,trap:0,weak:0};for(let l of e){let g=Number(l.pct)||0,L=Number(l.net_inflow)||0;g>=0&&L>=0?a.lead++:g<0&&L>=0?a.lurk++:g>=0&&L<0?a.trap++:a.weak++}return a}),va=D(()=>{let e=Q.value;if(!e||!e.ok||e.risk_score===void 0||e.risk_score===null)return null;let a=e.turbulence||{},l=e.absorption||{};return{score:Number(e.risk_score),regime:e.regime||"\u5E73\u9759\u5E38\u6001",regimeLevel:e.regime_level||"ok",turbPct:a.ok?Math.round(Number(a.pct||0)):null,turbVal:a.ok?Number(a.value_5d||0).toFixed(2):"",arPct:l.ok?Math.round(Number(l.ar_pct||0)):null,arShift:l.ok?Number(l.shift_z||0):0,asOf:e.as_of||"",sectorStale:!!e.sector_stale,showMeter:!(t.config&&t.config.showMeter===!1)}}),ha=D(()=>{let e=Q.value&&Q.value.alerts||[];return Z.value==="all"?e:Z.value==="struct"?e.filter(a=>a.layer==="struct"||/宏观|跨资产|结构/.test(a.tag||"")):Z.value==="intraday"?e.filter(a=>a.layer==="intraday"):Z.value==="warn"?e.filter(a=>a.level==="high"||a.level==="warn"||/诱多|背离/.test(a.tag||"")):e}),kt=D(()=>{let e=ke.isCn,a=t.sectors||[],l=a.filter(de=>(Number(de.pct)||0)>0).length,g=a.filter(de=>(Number(de.pct)||0)<0).length,L=a.length-l-g,n=Math.max(1,a.length),m=Math.round(l/n*100),S=a.filter(de=>(Number(de.net_inflow)||0)>0).length,p=a.length?Number((a.reduce((de,Ca)=>de+(Number(Ca.pct)||0),0)/a.length).toFixed(2)):0,F=a.map(de=>Number(de.pct)||0),C=F.length?Math.max(...F):0,ae=F.length?Math.min(...F):0,ge=[{lbl:"<-2%",cnt:0,col:e?"#047857":"#b91c1c"},{lbl:"-2~-1",cnt:0,col:e?"#10b981":"#ef4444"},{lbl:"-1~0",cnt:0,col:e?"#34d399":"#f87171"},{lbl:"0~1",cnt:0,col:e?"#fb7185":"#34d399"},{lbl:"1~2",cnt:0,col:e?"#e11d48":"#10b981"},{lbl:">2%",cnt:0,col:e?"#be123c":"#059669"}];for(let de of F)de<-2?ge[0].cnt++:de<-1?ge[1].cnt++:de<0?ge[2].cnt++:de<1?ge[3].cnt++:de<2?ge[4].cnt++:ge[5].cnt++;let De=R("Balanced","\u5747\u8861\u9707\u8361"),We="#007aff";return m>=75?(De=R("Broad Rally","\u666E\u6DA8\u8FC7\u70ED"),We=ke.upHex):m>=58?(De=R("Bull-Led","\u591A\u5934\u4E3B\u5BFC"),We=ke.upHex):m<=20?(De=R("Oversold","\u60C5\u7EEA\u51B0\u70B9"),We=ke.downHex):m<=40&&(De=R("Defensive","\u5F31\u52BF\u9632\u5FA1"),We="#f59e0b"),{total:a.length,up:l,down:g,flat:L,upPct:m,inflowUp:S,avgPct:p,dispersion:Number((C-ae).toFixed(2)),buckets:ge,temp:De,tempColor:We}}),ba=D(()=>{let e=t.overview&&t.overview.panels||[],a=n=>e.find(m=>m.id===n)?.items||[],l=a("commodities").map(n=>({...n,grp:/金|银/.test(n.name||"")?R("Precious","\u8D35\u91D1\u5C5E"):/油|气/.test(n.name||"")?R("Energy","\u80FD\u6E90"):R("Metals","\u5DE5\u4E1A")})),g=a("forex").filter(n=>/美元|人民币|日元/.test(n.name||"")||/UDI|USDCNH/.test(n.secid||"")).slice(0,2).map(n=>({...n,grp:R("FX","\u6C47\u7387")})),L=a("cn_logistics").filter(n=>/海控|顺丰|招轮|港/.test(n.name||"")).slice(0,2).map(n=>({...n,grp:R("Shipping","\u822A\u8FD0\u7269\u6D41")}));return[...l,...L,...g]}),ya=D(()=>{let e=t.macro&&t.macro.treasury&&t.macro.treasury.rates||[],a=re=>{let $e=e.find(it=>re.test(String(it.label||"")+" "+String(it.tenor||"")));return $e&&$e.rate!=null?Number($e.rate):null},l=a(/10[\s-]?Year|10Y/i),g=a(/2[\s-]?Year|2Y/i),L=a(/3[\s-]?Month|3M|1[\s-]?Month/i),n=a(/30[\s-]?Year|30Y/i),m=l!=null&&g!=null?Math.round((l-g)*100):null,S=l!=null&&L!=null?Math.round((l-L)*100):null,p=R("No Spread","\u6682\u65E0\u5229\u5DEE"),F="info";m!=null&&(m<0?(p=R("Inverted","\u66F2\u7EBF\u5012\u6302"),F="high"):m<25?(p=R("Flat","\u66F2\u7EBF\u5E73\u5766"),F="warn"):(p=R("Steep","\u6B63\u5E38\u9661\u5CED"),F="ok"));let C=t.overview&&t.overview.panels||[],ae=(C.find(re=>re.id==="forex")?.items||[]).slice(0,4),fe=(C.find(re=>re.id==="etf_bonds")?.items||[]).filter(re=>/债|TLT|国债/.test((re.name||"")+(re.symbol||""))).slice(0,3);return{r10:l,r2:g,r3m:L,r30:n,s10_2:m,s10_3m:S,curveState:p,curveCls:F,fxItems:ae,bondItems:fe}}),ga=D(()=>{let e=(t.newsItems||[]).slice(),a=e;K.value==="bullish"?a=e.filter(n=>n.sentiment==="bullish"):K.value==="bearish"?a=e.filter(n=>n.sentiment==="bearish"):K.value==="high"&&(a=e.filter(n=>(Number(n.impact_score)||0)>=65||n.sentiment!=="neutral")),a.sort((n,m)=>(Number(m.impact_score)||0)-(Number(n.impact_score)||0)||(Number(m.published_at)||0)-(Number(n.published_at)||0));let l=e.filter(n=>n.sentiment==="bullish").length,g=e.filter(n=>n.sentiment==="bearish").length,L=Math.max(1,l+g);return{rows:a.slice(0,Number(t.config?.limit)||14),bull:l,bear:g,bullPct:Math.round(l/L*100)}}),at=D(()=>{let e=t.type,a=Q.value,l=t.config||{},g=ke.upHex,L=ke.downHex;if(e==="custom_echarts"){let n=le.value,m=n&&n.spec&&n.spec.option,S=l&&l.option,p=Number(n&&n.spec&&n.spec.lastRunAt||0),F=Number(l&&l.lastRunAt||0),C=Number(Ee.value||0);return He.value&&C>=p&&C>=F?He.value:m&&p>=F?m:S||m||He.value||null}if(e==="pro_kline")return null;if(e==="rebased_compare"){if(!a||!Array.isArray(a.series)||!a.series.length)return null;let n=["#007aff","#10b981","#f59e0b","#ec4899","#8b5cf6","#06b6d4"],m=l.smooth!==!1,S=l.zeroLine!==!1,p=!!l.areaFill;return{legend:{type:"scroll",top:2,left:6,right:6,textStyle:{fontSize:10}},grid:{left:10,right:14,top:30,bottom:20,containLabel:!0},xAxis:{type:"category",data:a.dates||[],axisLabel:{hideOverlap:!0}},yAxis:{type:"value",axisLabel:{formatter:"{value}%"}},series:a.series.map((F,C)=>({name:`${F.name} ${F.latest_pct>=0?"+":""}${F.latest_pct}%`,type:"line",smooth:m,showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:n[C%n.length]},itemStyle:{color:n[C%n.length]},areaStyle:p?{opacity:.08}:void 0,markLine:C===0&&S?{symbol:"none",silent:!0,lineStyle:{color:"#64748b",type:"dashed"},data:[{yAxis:0}]}:void 0,data:F.values}))}}if(e==="ust_spread_dual"){if(!a||!a.ok||!Array.isArray(a.dates)||!a.dates.length)return null;let n=l.showY10!==!1&&!!a.has_y10,m=l.zeroLine!==!1,S=l.areaFill!==!1,p=R("10Y Yield","10Y\u6536\u76CA\u7387"),F=["10Y-2Y"],C=[{name:"10Y-2Y",type:"line",data:a.s10_2y||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#ef4444"},areaStyle:S?{color:"rgba(239,68,68,0.08)"}:void 0,markLine:m?{silent:!0,symbol:"none",lineStyle:{color:"#94a3b8",type:"dashed",width:1},label:{formatter:"0",fontSize:10},data:[{yAxis:0}]}:void 0}];return a.has_3m&&(F.push("10Y-3M"),C.push({name:"10Y-3M",type:"line",data:a.s10_3m||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#3b82f6"}})),n&&(F.push(p),C.push({name:p,type:"line",yAxisIndex:1,data:a.y10||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:1.4,color:"#94a3b8",type:"dotted"}})),{tooltip:{trigger:"axis"},legend:{data:F,right:12,top:2,itemWidth:14,itemHeight:8,textStyle:{fontSize:10.5}},grid:{containLabel:!0,left:12,right:n?12:16,top:28,bottom:20},xAxis:{type:"category",data:a.dates,axisLabel:{fontSize:10,hideOverlap:!0}},yAxis:n?[{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:ae=>(ae>0?"+":"")+Number(ae).toFixed(1)}},{type:"value",scale:!0,splitLine:{show:!1},axisLabel:{fontSize:10,formatter:ae=>Number(ae).toFixed(1)+"%"}}]:{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:ae=>(ae>0?"+":"")+Number(ae).toFixed(1)}},series:C}}if(e==="formula_spread"){if(!a||!a.ok||!Array.isArray(a.values)||!a.values.length)return null;let n=H.value==="custom"?`${c.value||X.value} ${M.value==="ratio"?"/":"-"} ${w.value||o.value}`:a.title,m=[];return l.showSigma2!==!1&&m.push({yAxis:a.up2,lineStyle:{color:"#ef4444",type:"dashed"},label:{formatter:"+2\u03C3",color:"#ef4444",fontSize:9.5,distance:3}},{yAxis:a.dn2,lineStyle:{color:"#10b981",type:"dashed"},label:{formatter:"-2\u03C3",color:"#10b981",fontSize:9.5,distance:3}}),l.showSigma1!==!1&&m.push({yAxis:a.up1,lineStyle:{color:"#f59e0b",type:"dotted"},label:{formatter:"+1\u03C3",color:"#f59e0b",fontSize:9.5,distance:3}},{yAxis:a.dn1,lineStyle:{color:"#38bdf8",type:"dotted"},label:{formatter:"-1\u03C3",color:"#38bdf8",fontSize:9.5,distance:3}}),l.showMean!==!1&&m.push({yAxis:a.mean,lineStyle:{color:"#94a3b8",type:"dashed"},label:{formatter:R("Mean","\u5747\u503C"),color:"#94a3b8",fontSize:9.5,distance:3}}),{grid:{left:10,right:48,top:18,bottom:20,containLabel:!0},xAxis:{type:"category",data:a.dates,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",scale:!0,axisLabel:{formatter:Ba}},series:[{name:n,type:"line",smooth:!0,showSymbol:!1,data:a.values,lineStyle:{width:2.2,color:"#007aff"},areaStyle:l.areaFill!==!1?{color:"rgba(0,122,255,0.09)"}:void 0,markLine:m.length?{symbol:"none",silent:!0,data:m}:void 0}]}}if(e==="capital_flow"){let n=(t.sectors||[]).slice();if(!n.length)return null;n.sort((C,ae)=>(Number(ae.net_inflow)||0)-(Number(C.net_inflow)||0));let S=Number(l.topN)||0||(W.value<210?4:W.value<265?5:7),p=l.flowMode||"both",F=p==="in"?n.slice(0,S).reverse():p==="out"?n.slice(-S):[...n.slice(-S),...n.slice(0,S)];return{tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:8,right:18,top:10,bottom:20,containLabel:!0},xAxis:{type:"value",axisLabel:{formatter:ue.value?"{value}B":"{value}\u4EBF",hideOverlap:!0}},yAxis:{type:"category",data:F.map(C=>ue.value?be(C.name):C.name),axisLabel:{interval:0,fontSize:10,formatter:C=>String(C).length>(ue.value?12:6)?String(C).slice(0,ue.value?12:6)+"\u2026":C}},series:[{name:R("Net Flow","\u4E3B\u529B\u51C0\u6D41\u5165"),type:"bar",barMaxWidth:14,data:F.map(C=>{let ae=Number(((Number(C.net_inflow)||0)/1e8).toFixed(2));return{value:ae,itemStyle:{color:ae>=0?g:L,borderRadius:ae>=0?[0,3,3,0]:[3,0,0,3]}}})}]}}if(e==="rotation_quadrant"){let n=t.sectors||[];if(!n.length)return null;let m=n.map(C=>{let ae=Number(C.pct)||0,fe=Number(((Number(C.net_inflow)||0)/1e8).toFixed(2)),re=Math.max(1,Number(C.mkt_cap)||1);return{name:ue.value?be(C.name):C.name,value:[ae,fe,re],itemStyle:{color:ae>=0&&fe>=0?g:ae<0&&fe>=0?"#007aff":ae>=0&&fe<0?"#f59e0b":L,opacity:.85}}}),S=m.map(C=>C.value[2]),p=Math.max(...S,1),F=t.theme==="dark"?"rgba(148,163,184,0.34)":"rgba(71,85,105,0.38)";return{tooltip:{trigger:"item",formatter:C=>ue.value?`<b>${C.data.name}</b><br/>Chg: ${C.data.value[0]>=0?"+":""}${C.data.value[0]}%<br/>Net Flow: ${C.data.value[1]>=0?"+":""}${C.data.value[1]}00M`:`<b>${C.data.name}</b><br/>\u6DA8\u8DCC\u5E45: ${C.data.value[0]>=0?"+":""}${C.data.value[0]}%<br/>\u4E3B\u529B\u51C0\u6D41: ${C.data.value[1]>=0?"+":""}${C.data.value[1]}\u4EBF`},graphic:i.value>=280?[{type:"text",right:20,top:24,silent:!0,style:{text:R("Leaders","\u9886\u6DA8\u4E3B\u7EBF"),fill:g,opacity:.55,font:"600 10px sans-serif"}},{type:"text",left:54,top:24,silent:!0,style:{text:R("Accumulating","\u5DE6\u4FA7\u6F5C\u4F0F"),fill:"#007aff",opacity:.55,font:"600 10px sans-serif"}},{type:"text",right:20,bottom:34,silent:!0,style:{text:R("Divergence","\u91CF\u4EF7\u80CC\u79BB"),fill:"#f59e0b",opacity:.55,font:"600 10px sans-serif"}},{type:"text",left:54,bottom:34,silent:!0,style:{text:R("Laggards","\u5F31\u52BF\u51FA\u6E05"),fill:F,font:"600 10px sans-serif"}}]:void 0,grid:{left:10,right:16,top:22,bottom:28,containLabel:!0},xAxis:{type:"value",name:i.value>=300?R("Chg%","\u6DA8\u8DCC%"):"",nameLocation:"middle",nameGap:18,splitLine:{show:!0},axisLabel:{formatter:"{value}%",hideOverlap:!0}},yAxis:{type:"value",name:i.value>=300?R("Flow (100M)","\u51C0\u6D41 \u4EBF"):"",nameGap:6,splitLine:{show:!0}},series:[{type:"scatter",data:m,symbolSize:C=>Math.max(8,Math.min(24,Math.sqrt(C[2]/p)*22)),label:{show:l.showLabels!==!1&&i.value>=260,formatter:C=>C.data.name,position:"top",fontSize:9.5,color:t.theme==="dark"?"#cbd5e1":"#334155"},labelLayout:l.hideOverlap!==!1?{hideOverlap:!0}:void 0,markLine:l.showAxes!==!1?{silent:!0,symbol:"none",lineStyle:{color:"#64748b",type:"dashed"},data:[{xAxis:0},{yAxis:0}]}:void 0}]}}if(e==="chokepoint_watch"){let n=(t.chokepoints||[]).slice();if(!n.length)return null;v.value==="total"&&n.sort((p,F)=>(Number(p.n_total)||0)-(Number(F.n_total)||0));let m=n.map(p=>String(p.portname||"").replace(" Strait","").replace(" Canal",""));return i.value<380||v.value==="total"?{legend:{show:v.value!=="total",type:"scroll",top:2,left:6,right:6},tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:8,right:16,top:v.value!=="total"?26:10,bottom:16,containLabel:!0},xAxis:{type:"value",axisLabel:{hideOverlap:!0}},yAxis:{type:"category",data:m,axisLabel:{interval:0,fontSize:9.5,formatter:p=>String(p).length>9?String(p).slice(0,9)+"\u2026":p}},series:v.value==="total"?[{name:R("Daily Vessels","\u65E5\u901A\u884C\u603B\u8258\u6B21"),type:"bar",barMaxWidth:14,data:n.map(p=>Number(p.n_total)||0),itemStyle:{color:"#007aff",borderRadius:[0,3,3,0]}}]:[{name:R("Container","\u96C6\u88C5\u7BB1\u8239"),type:"bar",stack:"ship",barMaxWidth:14,data:n.map(p=>Number(p.n_container)||0),itemStyle:{color:"#007aff"}},{name:R("Tanker","\u6CB9\u8F6E"),type:"bar",stack:"ship",barMaxWidth:14,data:n.map(p=>Number(p.n_tanker)||0),itemStyle:{color:"#f59e0b",borderRadius:[0,3,3,0]}}]}:{legend:{type:"scroll",top:2,left:6,right:6},tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:10,right:14,top:28,bottom:8,containLabel:!0},xAxis:{type:"category",data:m,axisLabel:{rotate:20,interval:0,fontSize:9.5}},yAxis:{type:"value",name:R("Vessels","\u8258\u6B21"),nameGap:6},series:[{name:R("Container","\u96C6\u88C5\u7BB1\u8239"),type:"bar",data:n.map(p=>Number(p.n_container)||0),itemStyle:{color:"#007aff",borderRadius:[3,3,0,0]}},{name:R("Tanker","\u6CB9\u8F6E"),type:"bar",data:n.map(p=>Number(p.n_tanker)||0),itemStyle:{color:"#f59e0b",borderRadius:[3,3,0,0]}}]}}if(e==="analog_finder"){if(!a||!a.ok||!Array.isArray(a.labels))return null;let n=["#60a5fa","#34d399","#fbbf24"],m=Math.max(1,Math.min(3,Number(l.topN)||3)),S=[{name:`${ue.value?be(a.name):a.name} ${R("Current","\u5F53\u524D\u8D70\u52BF")}`,type:"line",data:a.current,showSymbol:!1,lineStyle:{width:2.6,color:t.theme==="dark"?"#f8fafc":"#0f172a"},markLine:l.showDivider!==!1?{symbol:"none",silent:!0,data:[{xAxis:a.labels[a.window-1],lineStyle:{color:"#94a3b8",type:"dashed"},label:{formatter:R("Now","\u5F53\u524D"),fontSize:9.5,position:"insideEndTop"}}]}:void 0}];if(l.showAvg!==!1&&S.push({name:R("Mean Projection","\u5747\u503C\u63A8\u6F14"),type:"line",data:a.avg_projection,showSymbol:!1,lineStyle:{width:2.2,type:"dashed",color:"#007aff"}}),l.showSamples!==!1)for(let[p,F]of(a.analogs||[]).slice(0,m).entries())S.push({name:`${F.period.slice(0,7)} \xB7 ${F.similarity}%`,type:"line",data:F.path,showSymbol:!1,lineStyle:{width:1.2,type:"dotted",color:n[p%n.length],opacity:.72}});return{legend:{type:"scroll",top:2,left:6,right:6,textStyle:{fontSize:9.5}},grid:{left:10,right:14,top:30,bottom:20,containLabel:!0},xAxis:{type:"category",data:a.labels,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",axisLabel:{formatter:"{value}%"}},series:S}}if(e==="event_study"){if(!a||!a.ok||!Array.isArray(a.labels))return null;let n=a.labels.map(p=>String(p).replace(/[\(（].*?[\)）]/g,"")),m=[];l.showTriggerLine!==!1&&m.push({xAxis:"T0",lineStyle:{color:"#f59e0b",type:"dashed"},label:{formatter:R("Trigger","\u89E6\u53D1"),fontSize:9.5,position:"insideEndTop"}}),l.showZeroLine!==!1&&m.push({yAxis:0,lineStyle:{color:"#64748b",type:"dotted"}});let S=[{name:R("Avg Cum Return","\u5E73\u5747\u7D2F\u8BA1\u6536\u76CA"),type:"line",data:a.mean_curve,showSymbol:!1,lineStyle:{width:2.4,color:"#007aff"},areaStyle:{color:"rgba(0,122,255,0.11)"},markLine:m.length?{symbol:"none",silent:!0,data:m}:void 0}];return l.showBand!==!1&&(S.unshift({name:R("75th Pct","75%\u5206\u4F4D"),type:"line",data:a.p75_curve,showSymbol:!1,lineStyle:{width:1,type:"dashed",color:g}}),S.push({name:R("25th Pct","25%\u5206\u4F4D"),type:"line",data:a.p25_curve,showSymbol:!1,lineStyle:{width:1,type:"dashed",color:L}})),{legend:{type:"scroll",top:2,left:6,right:6,textStyle:{fontSize:10}},grid:{left:10,right:14,top:30,bottom:20,containLabel:!0},xAxis:{type:"category",data:n,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",axisLabel:{formatter:"{value}%"}},series:S}}if(e==="corr_matrix"){if(!a||!a.ok||!Array.isArray(a.names)||!Array.isArray(a.matrix))return null;let n=a.names.map(p=>ue.value?be(p):p),m=n.map(p=>String(p).replace("COMEX ","").replace("COMEX","").replace("\u5E03\u4F26\u7279","").slice(0,i.value<340?ue.value?6:4:ue.value?8:6)),S=t.theme==="dark";return{tooltip:{trigger:"item",formatter:p=>{let F=p.data;return`<b>${n[F[0]]} \xD7 ${n[F[1]]}</b><br/>${R("Corr r","\u76F8\u5173\u7CFB\u6570 r")} = <b>${F[2]}</b>`}},grid:{left:6,right:10,top:8,bottom:8,containLabel:!0},xAxis:{type:"category",data:m,splitArea:{show:!1},axisLabel:{interval:0,rotate:i.value<380?28:0,fontSize:9.5}},yAxis:{type:"category",data:m,splitArea:{show:!1},axisLabel:{interval:0,fontSize:9.5}},visualMap:{show:!1,min:-1,max:1,inRange:{color:S?["#1d4ed8","#2563eb","#1e293b","#b45309","#dc2626"]:["#2563eb","#60a5fa","#f1f5f9","#f59e0b","#dc2626"]}},series:[{type:"heatmap",data:a.matrix,label:{show:i.value>=250&&W.value>=165,fontSize:i.value<340?8.5:10,color:S?"#f8fafc":"#0f172a",formatter:p=>Number(p.data[2]).toFixed(2)},itemStyle:{borderColor:S?"#0b0f17":"#ffffff",borderWidth:1.5,borderRadius:3}}]}}if(e==="risk_drawdown")return!a||!a.ok||!Array.isArray(a.drawdown_curve)||!a.drawdown_curve.length?null:{tooltip:{trigger:"axis",valueFormatter:n=>n==null?"-":`${n}%`},grid:{left:8,right:14,top:14,bottom:18,containLabel:!0},xAxis:{type:"category",data:a.dates,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",max:0,axisLabel:{formatter:"{value}%"}},series:[{name:R("Drawdown","\u6C34\u4E0B\u56DE\u64A4"),type:"line",smooth:!0,showSymbol:!1,data:a.drawdown_curve,lineStyle:{width:1.8,color:L},areaStyle:{color:L+"26"},markLine:{symbol:"none",silent:!0,data:[{yAxis:a.max_drawdown,lineStyle:{color:L,type:"dashed"},label:{formatter:`${R("Max DD","\u6700\u5927\u56DE\u64A4")} ${a.max_drawdown}%`,position:"insideEndBottom",fontSize:9.5,color:L}}]}}]};if(e==="market_breadth"){let n=kt.value;return n.total?{tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:8,right:10,top:14,bottom:18,containLabel:!0},xAxis:{type:"category",data:n.buckets.map(m=>m.lbl),axisLabel:{interval:0,fontSize:9.5}},yAxis:{type:"value",minInterval:1,splitNumber:3},series:[{name:R("Sectors","\u884C\u4E1A\u6570"),type:"bar",barMaxWidth:26,data:n.buckets.map(m=>({value:m.cnt,itemStyle:{color:m.col,borderRadius:[3,3,0,0]}})),label:{show:!0,position:"top",fontSize:9.5,formatter:m=>m.value>0?m.value:""}}]}:null}if(e==="style_factor"){if(!a||!a.ok||!Array.isArray(a.items)||!a.items.length||V.value==="rank")return null;let n=a.items;if(V.value==="radar"){let m=n.flatMap(p=>[p.r5,p.r20,p.r60]),S=Math.max(8,Math.ceil(Math.max(...m.map(p=>Math.abs(p)))/5)*5);return{legend:{type:"scroll",top:2,left:6,right:6,textStyle:{fontSize:10}},tooltip:{trigger:"item"},radar:{center:["50%","56%"],radius:W.value<220?"54%":"64%",indicator:n.map(p=>({name:ue.value?be(p.style):p.style,min:-S,max:S})),axisName:{fontSize:10},splitArea:{areaStyle:{color:["transparent"]}}},series:[{type:"radar",symbolSize:3.5,data:[{name:R("5D","5\u65E5"),value:n.map(p=>p.r5),lineStyle:{color:"#2563eb",width:1.8},itemStyle:{color:"#2563eb"},areaStyle:{color:"rgba(37,99,235,0.10)"}},{name:R("20D","20\u65E5"),value:n.map(p=>p.r20),lineStyle:{color:"#0f9d58",width:1.8},itemStyle:{color:"#0f9d58"},areaStyle:{color:"rgba(15,157,88,0.10)"}},{name:R("60D","60\u65E5"),value:n.map(p=>p.r60),lineStyle:{color:"#94a3b8",width:1.4,type:"dashed"},itemStyle:{color:"#94a3b8"}}]}]}}return{legend:{type:"scroll",top:2,left:6,right:6,textStyle:{fontSize:10}},tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:8,right:12,top:28,bottom:20,containLabel:!0},xAxis:{type:"category",data:n.map(m=>ue.value?be(m.style):m.style),axisLabel:{interval:0,rotate:i.value<360?22:0,fontSize:10}},yAxis:{type:"value",axisLabel:{formatter:"{value}%"}},series:[{name:R("5D","5\u65E5"),type:"bar",barMaxWidth:11,data:n.map(m=>m.r5),itemStyle:{color:"#2563eb",borderRadius:[2,2,0,0]}},{name:R("20D","20\u65E5"),type:"bar",barMaxWidth:11,data:n.map(m=>m.r20),itemStyle:{color:"#0f9d58",borderRadius:[2,2,0,0]}},{name:R("60D","60\u65E5"),type:"bar",barMaxWidth:11,data:n.map(m=>m.r60),itemStyle:{color:"#94a3b8",borderRadius:[2,2,0,0]}}]}}return null}),wa=D(()=>{if(t.type!=="style_factor")return{rows:[],leader:null,laggard:null,spread:null,maxAbs20:5};let e=Q.value,a=e&&e.ok&&Array.isArray(e.items)?e.items.slice():[];if(!a.length)return{rows:[],leader:null,laggard:null,spread:null,maxAbs20:5};a.sort((S,p)=>(Number(p.r20)||0)-(Number(S.r20)||0));let l=Math.max(2,...a.map(S=>Math.abs(Number(S.r20)||0))),g=a.map((S,p)=>{let F=Number(S.r5)||0,C=Number(S.r20)||0,ae=Number(S.r60)||0,fe="\u9707\u8361",re="flat";return C>1.5&&F>0?(fe="\u9886\u6DA8",re="up"):C<-1.5&&F<0?(fe="\u627F\u538B",re="down"):C<0&&F>.8?(fe="\u56DE\u6696",re="up"):C>0&&F<-.8&&(fe="\u56DE\u5410",re="down"),{...S,rank:p+1,r5:F,r20:C,r60:ae,barPct:Math.min(100,Math.round(Math.abs(C)/l*100)),cue:fe,cueCls:re}}),L=g[0],n=g[g.length-1],m=Number((L.r20-n.r20).toFixed(2));return{rows:g,leader:L,laggard:n,spread:m,maxAbs20:l}}),xa=D(()=>t.type==="custom_echarts"&&!!(at.value&&at.value.__engine==="lightweight"));function ka(e){if(e)if(t.type==="custom_echarts"){let a=le.value;a&&(!a.thumbnail||String(a.thumbnail).startsWith("data:image/svg+xml"))&&r("update-thumb",{id:a.id,thumbnail:e})}else Ea(t.type,e)}function St(){return h.value&&h.value.capturePng?h.value.capturePng():""}function Sa(e){return e>=85?"#ef4444":e>=68?"#f59e0b":e<=15?"#38bdf8":e<=32?"#60a5fa":"#10b981"}function _a(e){let a=Number(e);return Number.isFinite(a)?Math.abs(a)>=1e3?a.toFixed(1):Math.abs(a)>=10?a.toFixed(2):a.toFixed(3):"-"}function La(e){let a=Number(e);return Number.isFinite(a)?(a>=0?"+":"")+a.toFixed(2)+"%":"-"}function Aa(e){if(t.type==="style_factor"&&Q.value&&Array.isArray(Q.value.items)){let a=Q.value.items.find(l=>l.style===e.name||be(l.style)===e.name);a&&r("pick-symbol",a)}else t.type==="capital_flow"&&e&&e.name?r("ask-ai",R(`Analyze the catalysts and sustainability behind today's net institutional flow of ${e.value}00M in the "${e.name}" sector.`,`\u8BF7\u5206\u6790\u4ECA\u65E5\u300C${e.name}\u300D\u884C\u4E1A\u677F\u5757\u4E3B\u529B\u8D44\u91D1\u51C0\u6D41\u5411 ${e.value} \u4EBF\u80CC\u540E\u7684\u50AC\u5316\u56E0\u7D20\u4E0E\u6301\u7EED\u6027`)):t.type==="rotation_quadrant"&&e&&e.data&&e.data.name&&r("ask-ai",R(`Analyze "${e.data.name}" sector's rotation quadrant and outlook given ${e.data.value[0]}% return and ${e.data.value[1]}00M net flow.`,`\u8BF7\u5206\u6790\u300C${e.data.name}\u300D\u677F\u5757\u5F53\u524D\u6DA8\u8DCC\u5E45 ${e.data.value[0]}%\u3001\u4E3B\u529B\u51C0\u6D41 ${e.data.value[1]}\u4EBF\u6240\u5904\u7684\u8F6E\u52A8\u8C61\u9650\u4E0E\u540E\u7EED\u673A\u4F1A`))}return f({capturePng:St,reload:()=>t.type==="custom_echarts"&&he.value?Qe(!0):Te(!0)}),{wrapRef:s,chartRef:h,boxW:i,boxH:W,loading:T,secid:A,secidName:I,interval:j,showBoll:$,redlineVal:q,redlineLabel:k,rebasedGroup:G,rebasedLimit:ie,customCompareList:b,formulaPreset:H,formulaSecidA:X,formulaNameA:c,formulaSecidB:o,formulaNameB:w,formulaOp:M,factorPack:J,corrGroup:_,corrLimit:Y,riskLimit:x,styleView:V,barcodeZoneFilter:U,divFilter:Z,chokeMode:v,catalystFilter:K,ustRange:ce,rawData:Q,customRecord:le,customDescription:na,customLiveCode:he,customLiveStatusText:oa,customLastError:la,liveRefreshing:qe,refreshLiveCustom:Qe,computedOption:at,isCustomLightweight:xa,watchlistSet:pe,barcodeRows:ra,proKlineSummary:ca,proKlineRedlines:da,klineOverlays:Le,rebasedSummary:ua,analogSummary:fa,capitalFlowSummary:pa,quadrantCounts:ma,divRiskMeta:va,filteredDivergences:ha,breadthStats:kt,commodityTiles:ba,rateSpreadMetrics:ya,catalystData:ga,styleRankBoard:wa,liveWidgetThumbStore:Ne,SYMBOL_PRESETS:Ie,REBASED_GROUPS:Re,FORMULA_PRESETS:vt,FACTOR_PACKS:ht,CORR_GROUPS:Ot,STAR_SVG:ft,STAR_FILL_SVG:pt,REFRESH_SVG:je,FIT_SVG:Tt,DOWNLOAD_SVG:mt,INSIGHT_SVG:Pt,SPARKLE_SVG:Ye,onPickMainSymbol:u,onSetInterval:P,onToggleBoll:O,onToggleKlineOverlay:ne,onRedlineInput:ee,onSelectRebasedGroup:me,onSetRebasedLimit:Ut,onAddCompareSymbol:Ue,onRemoveCompareSymbol:qt,onSelectFormulaPreset:Bt,onPickFormulaA:$t,onPickFormulaB:Vt,onToggleFormulaOp:Gt,onSetUstRange:jt,onSelectFactorPack:Yt,onSelectCorrGroup:Kt,onSetCorrLimit:Jt,onSetRiskLimit:Zt,onToggleCustomFitMode:Xt,onExportCustomPng:Qt,onAutoSnapshot:ka,onChartClick:Aa,barZoneColor:Sa,fmtSmallPrice:_a,fmtPctTxt:La,load:Te,emitConfig:te,L:R,isEn:ue,newsTitle:Lt,translateTextToEn:be}},template:`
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
        <span v-if="proKlineSummary && boxW >= 460" :class="['pk-rsi', 'ft-mono', proKlineSummary.stateCls]">{{ proKlineSummary.state }}</span>
        <span class="o2-vsep"></span>
        <div class="o2-text-tabs">
          <button v-for="iv in ['1d','1w','1M']" :key="iv" type="button" :class="['o2-text-tab', interval === iv ? 'on' : '']" @click="onSetInterval(iv)">{{ iv.toUpperCase() }}</button>
        </div>
        <div class="o2-text-tabs" style="margin-left:auto">
          <button type="button" :class="['o2-text-tab', klineOverlays.boll ? 'on' : '']" @click="onToggleBoll">BOLL</button>
          <button type="button" :class="['o2-text-tab', klineOverlays.vol ? 'on' : '']" @click="onToggleKlineOverlay('vol')">VOL</button>
          <button type="button" :class="['o2-text-tab', klineOverlays.macd ? 'on' : '']" @click="onToggleKlineOverlay('macd')">MACD</button>
          <button type="button" :class="['o2-text-tab', klineOverlays.rsi ? 'on' : '']" @click="onToggleKlineOverlay('rsi')">RSI</button>
        </div>
      </div>

      <div v-else-if="type === 'rebased_compare'" class="qw-ctrl">
        <div class="qw-pills">
          <button v-for="g in REBASED_GROUPS" :key="g.id" type="button" :class="['ft-chip', rebasedGroup === g.id ? 'on' : '']" @click="onSelectRebasedGroup(g.id)">{{ g.label }}</button>
          <button type="button" :class="['ft-chip', rebasedGroup === 'custom' ? 'on' : '']" @click="onSelectRebasedGroup('custom')">\u81EA\u5B9A\u4E49</button>
        </div>
        <div class="qw-pills" style="margin-left:auto">
          <button v-for="lim in [30, 60, 90, 180]" :key="lim" type="button" :class="['ft-chip', rebasedLimit === lim ? 'on' : '']" @click="onSetRebasedLimit(lim)">{{ lim }}D</button>
        </div>
        <symbol-picker
          v-if="rebasedGroup === 'custom'"
          mode="add"
          :watchlist="watchlist"
          compact
          width="116px"
          placeholder="\u6DFB\u52A0\u6807\u7684"
          @pick="onAddCompareSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <div v-if="rebasedSummary && boxW >= 330" class="qw-subbar">
          <span>\u9886\u8DD1 <b style="color:var(--up)">{{ rebasedSummary.leader.name }} {{ fmtPctTxt(rebasedSummary.leader.latest_pct) }}</b></span>
          <span class="hint">\xB7</span>
          <span>\u9996\u5C3E\u5DEE <b class="ft-mono">{{ rebasedSummary.spread }}%</b></span>
        </div>
        <div v-if="rebasedGroup === 'custom' && customCompareList.length" class="sp-tags" style="width:100%">
          <span v-for="it in customCompareList" :key="it.secid" class="sp-tag">
            <span>{{ it.name }}</span>
            <button type="button" @click="onRemoveCompareSymbol(it.secid)" aria-label="\u79FB\u9664">\xD7</button>
          </span>
        </div>
      </div>

      <div v-else-if="type === 'ust_spread_dual'" class="qw-ctrl">
        <div class="qw-pills">
          <button v-for="rg in ['6m','1y','2y','5y']" :key="rg" type="button"
                  :class="['ft-chip', ustRange === rg ? 'on' : '']"
                  @click="onSetUstRange(rg)">{{ rg.toUpperCase() }}</button>
        </div>
        <div v-if="rawData && rawData.ok && rawData.latest" style="margin-left:auto;display:inline-flex;align-items:center;gap:8px" class="ft-mono">
          <span v-if="rawData.latest.s10_2y != null" style="font-size:11px;font-weight:700"
                :style="{ color: rawData.latest.s10_2y < 0 ? '#ef4444' : '#10b981' }">
            10Y-2Y {{ rawData.latest.s10_2y >= 0 ? '+' : '' }}{{ Number(rawData.latest.s10_2y).toFixed(2) }}
          </span>
          <span v-if="rawData.latest.s10_3m != null" style="font-size:11px;font-weight:700"
                :style="{ color: rawData.latest.s10_3m < 0 ? '#ef4444' : '#3b82f6' }">
            10Y-3M {{ rawData.latest.s10_3m >= 0 ? '+' : '' }}{{ Number(rawData.latest.s10_3m).toFixed(2) }}
          </span>
          <span v-if="rawData.latest.y10 != null && boxW >= 360" class="hint" style="font-size:10.5px">
            10Y {{ Number(rawData.latest.y10).toFixed(2) }}%
          </span>
        </div>
      </div>

      <div v-else-if="type === 'formula_spread'" class="qw-ctrl">
        <div class="qw-pills">
          <button v-for="fp in FORMULA_PRESETS" :key="fp.id" type="button" :class="['ft-chip', formulaPreset === fp.id ? 'on' : '']" @click="onSelectFormulaPreset(fp.id)">{{ fp.label }}</button>
          <button type="button" :class="['ft-chip', formulaPreset === 'custom' ? 'on' : '']" @click="onSelectFormulaPreset('custom')">\u81EA\u5B9A\u4E49</button>
        </div>
        <div v-if="rawData && rawData.ok" style="margin-left:auto;display:inline-flex;align-items:center;gap:6px">
          <span v-if="rawData.zscore != null && boxW >= 320" class="ft-mono hint" style="font-size:10.5px">
            Z {{ rawData.zscore >= 0 ? '+' : '' }}{{ rawData.zscore }}\u03C3
          </span>
          <span class="ft-mono" style="font-size:11px;font-weight:700" :style="{ color: barZoneColor(rawData.percentile) }">
            {{ rawData.percentile }}% \u5206\u4F4D
          </span>
        </div>
        <div v-if="rawData && rawData.ok && boxW >= 380 && formulaPreset !== 'custom'" class="qw-subbar">
          <span class="ft-mono">\u73B0\u503C <b>{{ rawData.latest }}</b> \xB7 \u5747\u503C {{ rawData.mean }}</span>
        </div>
        <div v-if="formulaPreset === 'custom'" style="display:flex;align-items:center;gap:4px;width:100%;flex-wrap:wrap">
          <symbol-picker v-model="formulaSecidA" :label="formulaNameA" :watchlist="watchlist" compact width="122px"
                         @pick="onPickFormulaA" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
          <button type="button" class="ft-chip on" @click="onToggleFormulaOp">{{ formulaOp === 'ratio' ? '\xF7 \u6BD4\u503C' : '\u2212 \u4EF7\u5DEE' }}</button>
          <symbol-picker v-model="formulaSecidB" :label="formulaNameB" :watchlist="watchlist" compact width="122px"
                         @pick="onPickFormulaB" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
        </div>
      </div>

      <div v-else-if="type === 'analog_finder'" class="qw-ctrl">
        <symbol-picker
          v-model="secid"
          :label="(rawData && rawData.name) || secidName"
          :watchlist="watchlist"
          compact
          width="130px"
          @pick="onPickMainSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <span v-if="analogSummary" class="ft-mono" style="font-size:10.5px;margin-left:auto;white-space:nowrap"
              :style="{ color: analogSummary.avg >= 0 ? 'var(--up)' : 'var(--down)', fontWeight: 700 }">
          T+20\u5747\u503C {{ fmtPctTxt(analogSummary.avg) }} \xB7 {{ analogSummary.upCnt }}/{{ analogSummary.total }}
        </span>
        <div v-if="analogSummary && boxW >= 360" class="qw-subbar">
          <span class="hint">\u6700\u4F3C {{ analogSummary.top.period }} \xB7 \u76F8\u4F3C\u5EA6 {{ analogSummary.top.similarity }}%</span>
        </div>
      </div>

      <div v-else-if="type === 'event_study'" class="qw-ctrl">
        <symbol-picker
          v-model="secid"
          :label="(rawData && rawData.name) || secidName"
          :watchlist="watchlist"
          compact
          width="120px"
          @pick="onPickMainSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <div class="qw-pills">
          <button v-for="pk in FACTOR_PACKS" :key="pk.id" type="button" :class="['ft-chip', factorPack === pk.id ? 'on' : '']" @click="onSelectFactorPack(pk.id)">{{ pk.label }}</button>
        </div>
        <div v-if="rawData && rawData.stats" class="qw-subbar ft-mono">
          <span>\u6837\u672C <b>{{ rawData.sample_count || 0 }}</b></span>
          <span>T+5 <b :style="{ color: rawData.stats.t5.avg >= 0 ? 'var(--up)' : 'var(--down)' }">{{ rawData.stats.t5.win_rate }}%</b></span>
          <span>T+10 <b :style="{ color: rawData.stats.t10.avg >= 0 ? 'var(--up)' : 'var(--down)' }">{{ rawData.stats.t10.win_rate }}% \xB7 {{ fmtPctTxt(rawData.stats.t10.avg) }}</b></span>
          <span v-if="boxW >= 360">T+20 <b :style="{ color: rawData.stats.t20.avg >= 0 ? 'var(--up)' : 'var(--down)' }">{{ rawData.stats.t20.win_rate }}%</b></span>
        </div>
      </div>

      <div v-else-if="type === 'percentile_barcode'" class="qw-ctrl">
        <div class="qw-pills">
          <button v-for="pm in [{id:'default',l:'\u5168\u666F'},{id:'watchlist',l:'\u81EA\u9009'}]" :key="pm.id" type="button"
                  :class="['ft-chip', ((config && config.poolMode) || 'default') === pm.id ? 'on' : '']"
                  @click="emitConfig({ poolMode: pm.id })">{{ pm.l }}</button>
        </div>
        <div class="qw-pills">
          <button v-for="zf in [{id:'all',l:'\u5168\u90E8'},{id:'hot',l:'\u9AD8\u4F4D'},{id:'ice',l:'\u4F4E\u4F4D'}]" :key="zf.id" type="button"
                  :class="['ft-chip', barcodeZoneFilter === zf.id ? 'on' : '']"
                  @click="barcodeZoneFilter = zf.id">{{ zf.l }}</button>
        </div>
        <button type="button" class="ft-chip" style="margin-left:auto"
                @click="emitConfig({ sortOrder: (config && config.sortOrder) === 'asc' ? 'desc' : 'asc' })">
          {{ (config && config.sortOrder) === 'asc' ? '\u5347\u5E8F \u2191' : '\u964D\u5E8F \u2193' }}
        </button>
      </div>

      <div v-else-if="type === 'capital_flow'" class="qw-ctrl">
        <div class="qw-pills">
          <button v-for="m in [{id:'both',l:'\u53CC\u5411'},{id:'in',l:'\u51C0\u6D41\u5165'},{id:'out',l:'\u51C0\u6D41\u51FA'}]" :key="m.id" type="button"
                  :class="['ft-chip', ((config && config.flowMode) || 'both') === m.id ? 'on' : '']"
                  @click="emitConfig({ flowMode: m.id })">{{ m.l }}</button>
        </div>
        <span v-if="capitalFlowSummary" class="ft-mono" style="margin-left:auto;font-size:10.5px;font-weight:700"
              :style="{ color: capitalFlowSummary.net >= 0 ? 'var(--up)' : 'var(--down)' }">
          \u5408\u8BA1 {{ capitalFlowSummary.net >= 0 ? '+' : '' }}{{ capitalFlowSummary.net }}\u4EBF
        </span>
      </div>

      <div v-else-if="type === 'rotation_quadrant'" class="qw-ctrl">
        <span class="ft-mono" style="font-size:10.5px;color:var(--up);font-weight:600">\u4E3B\u7EBF {{ quadrantCounts.lead }}</span>
        <span class="ft-mono" style="font-size:10.5px;color:var(--fin-tint);font-weight:600">\u6F5C\u4F0F {{ quadrantCounts.lurk }}</span>
        <span class="ft-mono" style="font-size:10.5px;color:#d97706;font-weight:600">\u80CC\u79BB {{ quadrantCounts.trap }}</span>
        <span class="ft-mono" style="font-size:10.5px;color:var(--down);font-weight:600">\u51FA\u6E05 {{ quadrantCounts.weak }}</span>
      </div>

      <div v-else-if="type === 'chokepoint_watch'" class="qw-ctrl">
        <div class="qw-pills">
          <button type="button" :class="['ft-chip', chokeMode === 'split' ? 'on' : '']" @click="chokeMode = 'split'; emitConfig({ chokeMode: 'split' })">\u8239\u578B\u5BF9\u6BD4</button>
          <button type="button" :class="['ft-chip', chokeMode === 'total' ? 'on' : '']" @click="chokeMode = 'total'; emitConfig({ chokeMode: 'total' })">\u603B\u91CF\u6392\u884C</button>
        </div>
        <span v-if="chokepoints && chokepoints.length" class="hint ft-mono" style="margin-left:auto;font-size:10px">
          {{ chokepoints.length }} \u8981\u9053 \xB7 {{ chokepoints.reduce((s, c) => s + (Number(c.n_total) || 0), 0) }} \u8258/\u65E5
        </span>
      </div>

      <div v-else-if="type === 'divergence_radar'" class="qw-ctrl qw-ctrl-thin">
        <div class="o2-text-tabs">
          <button v-for="df in [{id:'all',l:'\u5168\u90E8'},{id:'struct',l:'\u7ED3\u6784'},{id:'intraday',l:'\u677F\u5757'},{id:'warn',l:'\u9AD8\u5371'}]" :key="df.id" type="button"
                  :class="['o2-text-tab', divFilter === df.id ? 'on' : '']" @click="divFilter = df.id">{{ df.l }}</button>
        </div>
        <span v-if="divRiskMeta && divRiskMeta.asOf" class="hint ft-mono" style="margin-left:auto;margin-right:4px;font-size:10px"
              :title="'\u6570\u636E\u5BF9\u9F50\u81F3\u6700\u8FD1\u5F00\u76D8\u4EA4\u6613\u65E5 ' + divRiskMeta.asOf">
          {{ divRiskMeta.asOf.slice(5) }}
        </span>
        <aui-tooltip title="\u91CD\u7B97\u8DE8\u5E02\u573A\u98CE\u9669">
          <button type="button" class="ft-icon-btn" style="width:22px;height:22px;border-radius:5px"
                  :disabled="loading" aria-label="\u5237\u65B0\u4FE1\u53F7" @click="load(true)">
            <span style="display:inline-flex;width:12px;height:12px" :style="loading ? 'animation:spin 1s linear infinite' : ''" v-html="REFRESH_SVG"></span>
          </button>
        </aui-tooltip>
      </div>

      <div v-else-if="type === 'corr_matrix'" class="qw-ctrl">
        <div class="qw-pills">
          <button v-for="cg in CORR_GROUPS" :key="cg.id" type="button" :class="['ft-chip', corrGroup === cg.id ? 'on' : '']" @click="onSelectCorrGroup(cg.id)">{{ cg.label }}</button>
        </div>
        <div class="qw-pills" style="margin-left:auto">
          <button v-for="lim in [30, 60, 120]" :key="lim" type="button" :class="['ft-chip', corrLimit === lim ? 'on' : '']" @click="onSetCorrLimit(lim)">{{ lim }}D</button>
        </div>
        <div v-if="rawData && rawData.ok && boxW >= 310" class="qw-subbar ft-mono">
          <span>\u5747\u503C |r|={{ rawData.avg_abs_corr }}</span>
          <span v-if="rawData.best_hedge" style="color:var(--fin-tint)">\xB7 \u5BF9\u51B2 {{ rawData.best_hedge.a }}/{{ rawData.best_hedge.b }} {{ rawData.best_hedge.corr }}</span>
        </div>
      </div>

      <div v-else-if="type === 'risk_drawdown'" class="qw-ctrl">
        <symbol-picker
          v-model="secid"
          :label="(rawData && rawData.name) || secidName"
          :watchlist="watchlist"
          compact
          width="128px"
          @pick="onPickMainSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <div class="qw-pills" style="margin-left:auto">
          <button v-for="lim in [120, 240]" :key="lim" type="button" :class="['ft-chip', riskLimit === lim ? 'on' : '']" @click="onSetRiskLimit(lim)">{{ lim }}D</button>
        </div>
        <div v-if="rawData && rawData.ok" class="qw-kpi-strip">
          <div class="qw-kpi-mini">
            <span class="hint">\u5E74\u5316\u6CE2\u52A8</span>
            <b class="ft-mono">{{ rawData.vol_ann }}%</b>
          </div>
          <div class="qw-kpi-mini">
            <span class="hint">\u6700\u5927\u56DE\u64A4</span>
            <b class="ft-mono" style="color:var(--down)">{{ rawData.max_drawdown }}%</b>
          </div>
          <div class="qw-kpi-mini">
            <span class="hint">\u5F53\u524D\u56DE\u64A4</span>
            <b class="ft-mono" :style="{ color: rawData.current_drawdown < -5 ? 'var(--down)' : 'var(--foreground)' }">{{ rawData.current_drawdown }}%</b>
          </div>
          <div v-if="boxW >= 340" class="qw-kpi-mini">
            <span class="hint">\u590F\u666E / VaR95</span>
            <b class="ft-mono">{{ rawData.sharpe }} / {{ rawData.var_95 }}%</b>
          </div>
        </div>
      </div>

      <div v-else-if="type === 'style_factor'" class="qw-ctrl sf-ctrl">
        <div class="o2-text-tabs">
          <button type="button" :class="['o2-text-tab', styleView === 'rank' ? 'on' : '']" @click="styleView = 'rank'; emitConfig({ styleView: 'rank' })">\u6392\u884C</button>
          <button type="button" :class="['o2-text-tab', styleView === 'bar' ? 'on' : '']" @click="styleView = 'bar'; emitConfig({ styleView: 'bar' })">\u67F1\u56FE</button>
          <button type="button" :class="['o2-text-tab', styleView === 'radar' ? 'on' : '']" @click="styleView = 'radar'; emitConfig({ styleView: 'radar' })">\u96F7\u8FBE</button>
        </div>
        <div v-if="styleRankBoard.leader" class="sf-leader-wrap" title="\u8FD1 20 \u4E2A\u4EA4\u6613\u65E5\u9886\u6DA8\u98CE\u683C">
          <span class="sf-leader-k">20D\u9886\u8DD1</span>
          <span class="sf-leader-name">{{ styleRankBoard.leader.style }}</span>
          <span class="sf-leader-pct ft-mono" :style="{ color: styleRankBoard.leader.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(styleRankBoard.leader.r20) }}</span>
        </div>
      </div>

      <div v-else-if="type === 'custom_echarts' && boxH >= 165" class="qw-ctrl qw-ctrl-thin">
        <span v-if="customLiveCode && (liveRefreshing || customLiveStatusText)"
              class="ft-mono"
              :title="customLastError ? ('\u4E0A\u6B21\u5237\u65B0\u5F02\u5E38: ' + customLastError) : customLiveStatusText"
              :style="{ fontSize: '11px', color: customLastError ? 'var(--down)' : '#16a34a', whiteSpace: 'nowrap', flex: 'none', fontWeight: 500 }">
          {{ liveRefreshing ? '\u66F4\u65B0\u4E2D\u2026' : customLiveStatusText }}
        </span>
        <div style="margin-left:auto;display:inline-flex;align-items:center;gap:4px;flex:none">
          <aui-tooltip v-if="customLiveCode" title="\u5237\u65B0\u6570\u636E">
            <button type="button" class="ft-icon-btn" style="width:22px;height:22px;border-radius:5px"
                    :disabled="liveRefreshing" aria-label="\u5237\u65B0\u6570\u636E" @click="refreshLiveCustom(true)">
              <span style="display:inline-flex;width:12px;height:12px"
                    :style="liveRefreshing ? 'animation:spin 1s linear infinite' : ''"
                    v-html="REFRESH_SVG"></span>
            </button>
          </aui-tooltip>
          <aui-tooltip v-if="!isCustomLightweight" :title="(config && config.fitMode) === 'raw' ? '\u5F53\u524D\uFF1A\u539F\u59CB\u5C3A\u5BF8\uFF08\u70B9\u51FB\u5207\u4E3A\u81EA\u9002\u5E94\uFF09' : '\u5F53\u524D\uFF1A\u81EA\u9002\u5E94\uFF08\u70B9\u51FB\u5207\u4E3A\u539F\u59CB\u5C3A\u5BF8\uFF09'">
            <button type="button" :class="['ft-icon-btn', (config && config.fitMode) !== 'raw' ? 'on' : '']"
                    style="width:22px;height:22px;border-radius:5px"
                    aria-label="\u5207\u6362\u81EA\u9002\u5E94\u6392\u7248" @click="onToggleCustomFitMode">
              <span style="display:inline-flex;width:12px;height:12px" v-html="FIT_SVG"></span>
            </button>
          </aui-tooltip>
          <aui-tooltip v-if="boxW >= 240" title="\u4E0B\u8F7D PNG">
            <button type="button" class="ft-icon-btn" style="width:22px;height:22px;border-radius:5px"
                    aria-label="\u4E0B\u8F7D PNG" @click="onExportCustomPng">
              <span style="display:inline-flex;width:12px;height:12px" v-html="DOWNLOAD_SVG"></span>
            </button>
          </aui-tooltip>
          <aui-tooltip v-if="boxW >= 260" :title="L('AI Insight', 'AI \u89E3\u8BFB')">
            <button type="button" class="ft-icon-btn" style="width:22px;height:22px;border-radius:5px"
                    :aria-label="L('AI Insight', 'AI \u89E3\u8BFB')"
                    @click="$emit('ask-ai', L('Provide a deep breakdown and strategy takeaway for chart: ', '\u8BF7\u57FA\u4E8E\u56FE\u8868\u300C') + ((customRecord && customRecord.title) || L('Custom Chart', '\u81EA\u5B9A\u4E49\u56FE\u8868')) + L('', '\u300D\u505A\u6DF1\u5EA6\u62C6\u89E3\u4E0E\u540E\u7EED\u7B56\u7565\u63A8\u6F14'))">
              <span style="display:inline-flex;width:12px;height:12px" v-html="INSIGHT_SVG"></span>
            </button>
          </aui-tooltip>
        </div>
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

      <div v-else-if="type === 'divergence_radar'" class="qw-scroll" style="gap:7px;padding:7px 8px">
        <div v-if="divRiskMeta && divRiskMeta.showMeter" :class="['div-meter', 'lvl-' + divRiskMeta.regimeLevel]">
          <div class="div-meter-top">
            <div class="div-meter-main">
              <span class="div-meter-score ft-mono">{{ divRiskMeta.score }}</span>
              <span :class="['div-meter-regime', divRiskMeta.regimeLevel]">{{ divRiskMeta.regime }}</span>
            </div>
            <div class="div-meter-kpis ft-mono">
              <span v-if="divRiskMeta.turbPct !== null" :title="'5D\u9A6C\u6C0F\u6E4D\u6D41\u5EA6 ' + divRiskMeta.turbVal + '\uFF08\u5386\u53F2\u5206\u4F4D\uFF09'">\u6E4D\u6D41 {{ divRiskMeta.turbPct }}%</span>
              <span v-if="divRiskMeta.turbPct !== null && divRiskMeta.arPct !== null" class="div-meter-sep">\xB7</span>
              <span v-if="divRiskMeta.arPct !== null" :title="'PCA\u524D2\u5B8F\u89C2\u56E0\u5B50\u65B9\u5DEE\u5360\u6BD4\uFF08\u8DC3\u5347 ' + (divRiskMeta.arShift >= 0 ? '+' : '') + divRiskMeta.arShift.toFixed(2) + '\u03C3\uFF09'">\u8026\u5408 {{ divRiskMeta.arPct }}%</span>
            </div>
          </div>
          <div class="div-meter-track">
            <div class="div-meter-fill" :style="{ width: Math.max(4, Math.min(100, divRiskMeta.score)) + '%' }"></div>
          </div>
        </div>
        <div v-if="!filteredDivergences.length" class="hint" style="padding:18px;text-align:center">{{ loading ? '\u6B63\u5728\u8BA1\u7B97\u591A\u8D44\u4EA7\u534F\u65B9\u5DEE\u4E0E\u98CE\u9669\u7ED3\u6784\u2026' : '\u5F53\u524D\u7B5B\u9009\u4E0B\u6682\u65E0\u9884\u8B66\u4FE1\u53F7' }}</div>
        <div v-for="(al, idx) in filteredDivergences" :key="al.id || idx" :class="['div-sig-card', 'lvl-' + (al.level || 'info')]">
          <div class="div-sig-head">
            <div class="div-sig-tier1">{{ al.category || String(al.tag || '\u4FE1\u53F7').split('\xB7')[0] }}</div>
            <div class="div-sig-head-r">
              <span v-if="al.metric_badge" :class="['div-sig-metric', 'ft-mono', al.level || 'info']">{{ al.metric_badge }}</span>
              <aui-tooltip title="AI \u7814\u5224">
                <button type="button" class="ft-icon-btn div-sig-ai" aria-label="AI \u7814\u5224"
                        @click.stop="$emit('ask-ai', (al.category || '') + '\xB7' + (al.subtag || '') + '\uFF08' + (al.metric_badge || '') + ' ' + (al.horizon || '') + '\uFF09' + al.title + '\uFF1A' + al.detail)">
                  <span style="display:inline-flex;width:12px;height:12px" v-html="SPARKLE_SVG"></span>
                </button>
              </aui-tooltip>
            </div>
          </div>
          <div class="div-sig-tier2-row">
            <span v-if="al.subtag || String(al.tag || '').includes('\xB7')" :class="['div-sig-tier2', al.level || 'info']">
              {{ al.subtag || String(al.tag || '').split('\xB7')[1] }}
            </span>
            <span v-if="al.horizon || al.duration_label" class="div-sig-meta ft-mono">
              {{ [al.horizon, al.duration_label].filter(Boolean).join(' \xB7 ') }}
            </span>
          </div>
          <div class="div-sig-tier3">{{ al.title }}</div>
          <div class="div-sig-tier4">{{ al.detail }}</div>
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
          <div class="sf-kpi-strip">
            <div class="sf-kpi-cell">
              <span class="sf-kpi-lbl">\u6700\u5F3A\u98CE\u683C</span>
              <span class="sf-kpi-val">
                <b>{{ styleRankBoard.leader.style }}</b>
                <span class="ft-mono" :style="{ color: styleRankBoard.leader.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(styleRankBoard.leader.r20) }}</span>
              </span>
            </div>
            <div class="sf-kpi-cell">
              <span class="sf-kpi-lbl">\u6700\u5F31\u98CE\u683C</span>
              <span class="sf-kpi-val">
                <b>{{ styleRankBoard.laggard.style }}</b>
                <span class="ft-mono" :style="{ color: styleRankBoard.laggard.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(styleRankBoard.laggard.r20) }}</span>
              </span>
            </div>
            <div class="sf-kpi-cell right">
              <span class="sf-kpi-lbl">20D \u526A\u5200\u5DEE</span>
              <span class="sf-kpi-val ft-mono"><b>{{ styleRankBoard.spread != null ? (styleRankBoard.spread.toFixed(2) + '%') : '-' }}</b></span>
            </div>
          </div>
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
                <span class="sf-rank ft-mono">{{ row.rank }}</span>
                <span class="sf-style-name" :title="row.name || row.style">{{ row.style }}</span>
                <span :class="['sf-cue', row.cueCls]">{{ row.cue }}</span>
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
        <div v-else class="hint" style="display:flex;align-items:center;justify-content:center;flex:1;font-size:12px">
          {{ loading ? '\u52A0\u8F7D\u4E2D\u2026' : (rawData && rawData.error ? rawData.error : '\u6682\u65E0\u6570\u636E') }}
        </div>
      </div>
    </div>
  `},li={components:{"symbol-picker":bt},props:{open:{type:Boolean,default:!1},widget:{type:Object,default:null},scope:{type:String,default:"dashboard"},watchlist:{type:Array,default:()=>[]}},emits:["update:open","patch-widget","save-as-custom","toggle-watchlist","refresh-custom-widgets","ask-ai-build"],setup(t,{emit:r}){let f=y(""),s=y("\u9884\u8B66\u7EBF"),h=y("#f43f5e"),i=y(""),W=y(""),z=y(""),T=y("{}"),A=y("daily"),I=y(""),j=y(!1),B=y([]),$=!1,q=D(()=>t.widget||null),k=D(()=>q.value&&q.value.config||{});async function G(){if(!$){$=!0;try{let u=await fetch("/api/widgets/sdk").then(P=>P.json());u&&u.ok&&Array.isArray(u.templates)&&(B.value=u.templates)}catch{}}}ve(()=>[t.open,q.value&&q.value.id],()=>{if(W.value="",I.value="",q.value&&q.value.type==="custom_echarts"){G();try{i.value=JSON.stringify(k.value&&k.value.option||{},null,2)}catch{i.value="{}"}z.value=String(k.value&&k.value.code||""),A.value=String(k.value&&k.value.refreshPolicy||(z.value?"daily":"manual"));try{T.value=JSON.stringify(k.value&&k.value.params||{},null,2)}catch{T.value="{}"}}});function ie(u){q.value&&r("patch-widget",{title:u})}function b(u){q.value&&r("patch-widget",{config:{...k.value,...u}})}let H=D(()=>({...Ge,...k.value.overlays||{},boll:k.value.overlays&&k.value.overlays.boll!==void 0?!!k.value.overlays.boll:k.value.showBoll!==!1}));function X(u){let P={...H.value,[u]:!H.value[u]};b({overlays:P,showBoll:P.boll})}let c=D(()=>Ht(k.value));function o(){let u=Number(f.value);if(!Number.isFinite(u)||String(f.value).trim()===""){se.warning("\u8BF7\u8F93\u5165\u6709\u6548\u4EF7\u683C\u6570\u503C");return}let P=[...c.value,{price:u,label:(s.value||"\u9884\u8B66\u7EBF").trim(),color:h.value||"#f43f5e"}];b({redlines:P,redline:"",redlineLabel:""}),f.value=""}function w(u){let P=c.value.slice();if(u<0||u>=P.length)return;let O=P[u],ne=P.filter((me,Ue)=>Ue!==u);b({redlines:ne,redline:"",redlineLabel:""});let ee=we(O&&(O.label||O.price)||"\u7EA2\u7EBF");xe({message:`\u7EA2\u7EBF\u300C${ee}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let me=c.value.slice();me.splice(Math.min(u,me.length),0,O),b({redlines:me,redline:"",redlineLabel:""})}})}let M=D(()=>_e(k.value.customSymbols||k.value.secids));function J(u){if(!u||!u.secid||M.value.some(O=>O.secid===u.secid))return;if(M.value.length>=6){se.info("\u6700\u591A\u9009\u62E9 6 \u53EA\u6807\u7684");return}let P=[...M.value,{secid:u.secid,name:u.name||u.symbol||u.secid}];b({group:"custom",customSymbols:P,secids:P.map(O=>O.secid).join(",")})}function _(u){if(M.value.length<=2){se.info("\u81F3\u5C11\u4FDD\u7559 2 \u53EA\u5BF9\u6BD4\u6807\u7684");return}let P=M.value.findIndex(ee=>ee.secid===u);if(P<0)return;let O=M.value[P],ne=M.value.filter(ee=>ee.secid!==u);b({group:"custom",customSymbols:ne,secids:ne.map(ee=>ee.secid).join(",")}),xe({message:`\u5BF9\u6BD4\u6807\u7684\u300C${we(O.name||u)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let ee=M.value.slice();ee.some(me=>me.secid===O.secid)||(ee.splice(Math.min(P,ee.length),0,O),b({group:"custom",customSymbols:ee,secids:ee.map(me=>me.secid).join(",")}))}})}let Y=D(()=>_e(k.value.barcodeSymbols));function x(u){if(!u||!u.secid||Y.value.some(O=>O.secid===u.secid))return;let P=[...Y.value,{secid:u.secid,name:u.name||u.symbol||u.secid}];b({poolMode:"custom",barcodeSymbols:P})}function V(u){let P=Y.value.findIndex(ee=>ee.secid===u);if(P<0)return;let O=Y.value[P],ne=Y.value.filter(ee=>ee.secid!==u);b({poolMode:"custom",barcodeSymbols:ne}),xe({message:`\u6807\u7684\u300C${we(O.name||u)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let ee=Y.value.slice();ee.some(me=>me.secid===O.secid)||(ee.splice(Math.min(P,ee.length),0,O),b({poolMode:"custom",barcodeSymbols:ee}))}})}let U=D(()=>Array.isArray(k.value.extraSymbols)?k.value.extraSymbols:[]);function Z(u){if(!u||!u.secid||U.value.some(O=>O.secid===u.secid))return;let P=[...U.value,{secid:u.secid,symbol:u.symbol||u.secid,name:u.name||u.symbol||u.secid}];b({extraSymbols:P})}function N(u){let P=U.value.findIndex(ne=>ne.secid===u);if(P<0)return;let O=U.value[P];b({extraSymbols:U.value.filter(ne=>ne.secid!==u)}),xe({message:`\u9762\u677F\u6807\u7684\u300C${we(O.name||O.symbol||u)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let ne=U.value.slice();ne.some(ee=>ee.secid===O.secid)||(ne.splice(Math.min(P,ne.length),0,O),b({extraSymbols:ne}))}})}function v(){try{let u=JSON.parse(i.value||"{}");if(!u||typeof u!="object")throw new Error("\u5FC5\u987B\u4E3A JSON \u5BF9\u8C61");W.value="",b({option:u}),se.success("\u5DF2\u5E94\u7528\u56FE\u8868\u914D\u7F6E")}catch(u){W.value="JSON \u8BED\u6CD5\u9519\u8BEF\uFF1A"+u.message}}function K(u){let P=(B.value||[]).find(O=>O.id===u);if(P){z.value=P.code||"",A.value=P.refreshPolicy||"daily";try{T.value=JSON.stringify(P.params||{},null,2)}catch{T.value="{}"}I.value=""}}async function ce(){let u=String(z.value||"").trim();if(!u){I.value="\u8BF7\u5148\u8F93\u5165 def build(ctx, params): \u8BA1\u7B97\u4EE3\u7801\uFF0C\u6216\u4ECE\u4E0A\u65B9\u9009\u62E9\u4E00\u4E2A\u6A21\u677F";return}let P={};try{if(P=JSON.parse(T.value||"{}"),!P||typeof P!="object"||Array.isArray(P))throw new Error("\u53C2\u6570\u5FC5\u987B\u662F JSON \u5BF9\u8C61")}catch(O){I.value="\u53C2\u6570 JSON \u9519\u8BEF\uFF1A"+O.message;return}j.value=!0,I.value="";try{let O=await fetch("/api/widgets/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:k.value&&k.value.customWidgetId||"",code:u,params:P,refreshPolicy:A.value,persistSpec:!0})}).then(ne=>ne.json());if(O&&O.ok&&O.option){b({code:u,params:P,refreshPolicy:A.value,option:O.option,lastRunAt:O.lastRunAt||Math.floor(Date.now()/1e3),lastError:""});try{i.value=JSON.stringify(O.option,null,2)}catch{}r("refresh-custom-widgets"),se.success(`\u6D3B\u6570\u636E\u8BA1\u7B97\u6210\u529F\u5E76\u5DF2\u66F4\u65B0\u56FE\u8868\uFF08${O.elapsedMs||0}ms\uFF09`)}else I.value=O&&O.error||"\u811A\u672C\u6267\u884C\u5931\u8D25"}catch(O){I.value="\u8BF7\u6C42\u5931\u8D25\uFF1A"+String(O)}finally{j.value=!1}}let Q=y(!1),oe=y("15m"),pe=dt.filter(u=>u.id!=="manual");ve(A,u=>{u&&u!=="manual"&&(oe.value=u)},{immediate:!0});function Le(u){let P=u?oe.value||"15m":"manual";A.value=P,b({refreshPolicy:P})}function Fe(u){let P=String(u&&u.target&&u.target.value||"manual");A.value=P,b({refreshPolicy:P})}function te(){if(!q.value)return;let u=k.value&&k.value.customWidgetId||"",P=q.value.title||R("this widget","\u8BE5\u56FE\u8868\u6A21\u5757"),O=u?`(widget_id: ${u})`:"";r("update:open",!1),r("ask-ai-build",R(`Modify widget "${P}" in-place ${O}: `,`\u8BF7\u539F\u5730\u6539\u9020\u6A21\u5757\u300C${P}\u300D${O}\uFF1A`))}return{w:q,cfg:k,overlays:H,redlines:c,newRedPrice:f,newRedLabel:s,newRedColor:h,customSymbols:M,barcodeSymbols:Y,extraPanelSymbols:U,jsonDraft:i,jsonErr:W,codeDraft:z,paramsDraft:T,refreshPolicyDraft:A,liveErr:I,liveRunning:j,liveTemplates:B,showStaticJson:Q,AUTO_POLICY_OPTS:pe,REFRESH_POLICY_OPTS:dt,L:R,REBASED_GROUPS:Re,FORMULA_PRESETS:vt,FACTOR_PACKS:ht,CORR_GROUPS:Ot,patchTitle:ie,patchCfg:b,toggleOverlay:X,addRedline:o,removeRedline:w,addCompareSym:J,removeCompareSym:_,addBarcodeSym:x,removeBarcodeSym:V,addPanelSym:Z,removePanelSym:N,applyJsonOption:v,pickLiveTemplate:K,runAndSaveLiveCode:ce,onToggleAutoRefresh:Le,onPolicySelectChange:Fe,askAiModifyCustom:te,PLAY_SVG:Ia,SPARKLE_SVG:Ye,REFRESH_SVG:je}},template:`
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
  `},oi={components:{"o2-echarts":Ft,"quant-widget":Et,"lightweight-live-chart":Nt},props:{visual:{type:Object,required:!0},theme:{type:String,default:"light"},sectors:{type:Array,default:()=>[]},chokepoints:{type:Array,default:()=>[]},customWidgets:{type:Array,default:()=>[]},watchlist:{type:Array,default:()=>[]},overview:{type:Object,default:()=>({})},macro:{type:Object,default:()=>({})},geo:{type:Object,default:()=>({})},movers:{type:Object,default:()=>({})},newsStatus:{type:Object,default:()=>({})},newsItems:{type:Array,default:()=>[]}},emits:["save-library","unsave-library","pin-dashboard","unpin-dashboard","open-settings","create-topic-board","pick-symbol","toggle-watchlist","edit-with-ai","visual-updated"],setup(t,{emit:r}){Mt("dashboard");let f=y(null),s=y(null),h=y(!0),i=y(""),W=y(!1),z=y(!!(t.visual&&t.visual.savedWidgetId&&(!(t.customWidgets&&t.customWidgets.length)||t.customWidgets.some(N=>N.id===t.visual.savedWidgetId)))),T=y(!!(t.visual&&t.visual.pinned)),A=y(!1),I=null,j=0,B=0;ve(()=>[t.visual&&t.visual.savedWidgetId,(t.customWidgets||[]).length],()=>{let N=t.visual&&t.visual.savedWidgetId;if(!N){z.value=!1;return}let v=t.customWidgets||[];z.value=v.length?v.some(K=>K.id===N):!0}),ve(()=>!!(t.visual&&t.visual.pinned),N=>{T.value=N});let $=D(()=>!!(t.visual&&t.visual.mode==="echarts"&&t.visual.code)),q=D(()=>!!(t.visual&&t.visual.mode==="echarts"&&t.visual.option&&t.visual.option.__engine==="lightweight")),k=D(()=>String(t.visual&&(t.visual.refreshPolicy||t.visual.refresh_policy)||($.value?"daily":"manual"))),G=D(()=>$.value&&k.value!=="manual"),ie=D(()=>{let N=String(t.visual&&t.visual.title||"").trim();if(!N)return"\u56FE\u8868";let v=N.replace(/\s+/g," ");if(v.length>14){let K=v.replace(/\s*[（(][^()（）]{2,}[)）]\s*$/,"").trim();K.length>=4&&(v=K)}return v}),b=D(()=>q.value||t.visual&&t.visual.mode==="cite_widget"&&["pro_kline","event_study"].includes(t.visual.widget_type)?"340px":"296px");function H(N=1.5){if(s.value&&s.value.capturePng){let v=s.value.capturePng(N);if(v)return(N<=1.5||!i.value)&&(i.value=v),v}if(f.value){let v=f.value.querySelector(".chat-vis-body canvas");if(v&&v.width>0&&v.height>0)try{let K=v.toDataURL("image/png");return K&&!i.value&&(i.value=K),K}catch{}}return i.value}function X(N){let v=String(N||"").split(",");if(v.length<2)return null;let K=v[0].match(/:(.*?);/),ce=K&&K[1]||"image/png",Q=atob(v[1]),oe=new Uint8Array(Q.length);for(let pe=0;pe<Q.length;pe++)oe[pe]=Q.charCodeAt(pe);return new Blob([oe],{type:ce})}async function c(N=!0,v=null){if(!t.visual||t.visual.mode!=="echarts"||A.value)return;let K=String((v?v.code:t.visual.code)||"").trim();if(!K){N&&se.info("\u5F53\u524D\u56FE\u8868\u672A\u914D\u7F6E\u6D3B\u6570\u636E\u811A\u672C\uFF0C\u53EF\u70B9\u51FB\u300C\u2699\u300D\u8BBE\u7F6E\u6216\u300C\u2728\u300D\u5347\u7EA7\u4E3A\u5B9E\u65F6\u56FE");return}let ce=v?v.params||{}:t.visual.params||{},Q=String((v?v.refreshPolicy:k.value)||"daily");A.value=!0;try{let oe=await fetch("/api/widgets/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:t.visual.savedWidgetId||"",code:K,params:ce,refreshPolicy:Q,persistSpec:!!(v&&t.visual.savedWidgetId)})}).then(pe=>pe.json());if(oe&&oe.ok&&oe.option)t.visual.option=oe.option,t.visual.lastRunAt=Number(oe.lastRunAt)||Math.floor(Date.now()/1e3),t.visual.code=K,t.visual.params=ce,t.visual.refreshPolicy=Q,i.value="",r("visual-updated",{visual:t.visual,item:oe.item||null}),N&&se.success(`\u56FE\u8868\u5DF2\u66F4\u65B0\uFF08${oe.elapsedMs||0}ms\uFF09`);else{let pe=oe&&oe.error||"\u6570\u636E\u5237\u65B0\u5931\u8D25";N&&se.error(pe)}}catch(oe){N&&se.error("\u6570\u636E\u5237\u65B0\u5931\u8D25\uFF1A"+String(oe))}finally{A.value=!1}}function o(){!G.value||!h.value||!$.value||typeof document<"u"&&document.visibilityState==="hidden"||Wt(k.value,t.visual&&t.visual.lastRunAt)&&c(!1)}function w(){if(B&&(clearInterval(B),B=0),!G.value||!h.value)return;let N=k.value;B=setInterval(o,N==="1m"?15e3:N==="5m"?3e4:6e4)}ve([$,k],()=>{w(),G.value&&h.value&&o()});function M(){let N=H();r("open-settings",{visual:t.visual,thumbnail:N})}function J(){let N=H();r("edit-with-ai",{visual:t.visual,thumbnail:N})}function _(){typeof document<"u"&&document.visibilityState==="visible"&&o()}Oe(()=>{typeof IntersectionObserver<"u"&&f.value&&(I=new IntersectionObserver(N=>{let v=N[0]&&N[0].isIntersecting;!v&&h.value?(H(),h.value=!1,w()):v&&!h.value&&(h.value=!0,w(),o())},{rootMargin:"220px 0px"}),I.observe(f.value)),typeof document<"u"&&document.addEventListener("visibilitychange",_),G.value&&(w(),o())}),Me(()=>{I&&I.disconnect(),j&&clearTimeout(j),B&&clearInterval(B),typeof document<"u"&&document.removeEventListener("visibilitychange",_)});function Y(){if(z.value){let v=t.visual&&t.visual.savedWidgetId||"";z.value=!1,r("unsave-library",{visual:t.visual,id:v});return}let N=H();z.value=!0,r("save-library",{visual:t.visual,thumbnail:N})}function x(){if(T.value){T.value=!1,r("unpin-dashboard",{visual:t.visual});return}let N=H();T.value=!0,r("pin-dashboard",{visual:t.visual,thumbnail:N})}async function V(){let N=H(2);if(!N){se.info("\u5F53\u524D\u6A21\u5757\u4E0D\u652F\u6301\u76F4\u63A5\u590D\u5236\u56FE\u7247");return}try{let v=X(N);if(!v||!navigator.clipboard||typeof window.ClipboardItem>"u")throw new Error("clipboard-image-unsupported");await navigator.clipboard.write([new window.ClipboardItem({[v.type||"image/png"]:v})]),W.value=!0,j&&clearTimeout(j),j=setTimeout(()=>{W.value=!1},1600),se.success("\u56FE\u8868\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F")}catch{se.error("\u590D\u5236\u56FE\u7247\u5931\u8D25\uFF0C\u53EF\u5C1D\u8BD5\u70B9\u51FB\u4E0B\u8F7D PNG")}}function U(){let N=H(2);if(!N){se.info("\u5F53\u524D\u6A21\u5757\u4E0D\u652F\u6301\u76F4\u63A5\u5BFC\u51FA\u9759\u6001 PNG");return}let v=document.createElement("a");v.href=N,v.download=(ie.value||"o2-chart")+".png",v.click()}let Z=D(()=>$.value?Dt(t.visual&&t.visual.lastRunAt):"");return{wrapRef:f,innerRef:s,inView:h,snapshotUrl:i,bodyHeight:b,displayTitle:ie,liveTimeText:Z,copied:W,saved:z,pinned:T,isLive:$,isLightweight:q,refreshing:A,onSaveLib:Y,onPinBoard:x,onCopyPng:V,onExportPng:U,refreshInChat:c,onOpenSettings:M,onEditWithAi:J,STAR_SVG:ft,STAR_FILL_SVG:pt,COPY_SVG:Da,CHECK_SVG:Wa,BOARD_ADD_SVG:Oa,DOWNLOAD_SVG:mt,REFRESH_SVG:je,SETTINGS_SVG:za,SPARKLE_SVG:Ye}},template:`
    <div ref="wrapRef" class="chat-vis-card">
      <div class="chat-vis-head">
        <div style="display:flex;align-items:baseline;gap:8px;min-width:0;flex:1">
          <b class="chat-vis-title" :title="visual.title">{{ displayTitle }}</b>
          <span v-if="liveTimeText" class="ft-mono" style="flex:none;font-size:11px;font-weight:500;color:#16a34a">{{ liveTimeText }}</span>
        </div>
        <div v-if="visual.mode !== 'topic_board'" class="chat-vis-actions">
          <aui-tooltip v-if="visual.mode === 'echarts' && isLive" title="\u7ACB\u5373\u5237\u65B0">
            <button type="button"
                    :class="['chat-vis-ico-btn', refreshing ? 'is-active' : '']"
                    :disabled="refreshing"
                    aria-label="\u7ACB\u5373\u5237\u65B0"
                    @click="refreshInChat(true)">
              <span class="chat-vis-btn-ico" :style="refreshing ? 'animation:spin 1s linear infinite' : ''" v-html="REFRESH_SVG" aria-hidden="true"></span>
            </button>
          </aui-tooltip>
          <aui-tooltip v-if="visual.mode === 'echarts'" title="\u7528 AI \u539F\u5730\u6539\u9020">
            <button type="button"
                    class="chat-vis-ico-btn"
                    aria-label="\u7528 AI \u6539\u9020"
                    @click="onEditWithAi">
              <span class="chat-vis-btn-ico" v-html="SPARKLE_SVG" aria-hidden="true"></span>
            </button>
          </aui-tooltip>
          <aui-tooltip title="\u6A21\u5757\u8BBE\u7F6E">
            <button type="button"
                    class="chat-vis-ico-btn"
                    aria-label="\u6A21\u5757\u8BBE\u7F6E"
                    @click="onOpenSettings">
              <span class="chat-vis-btn-ico" v-html="SETTINGS_SVG" aria-hidden="true"></span>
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
          <aui-tooltip v-if="visual.mode === 'echarts'" title="\u4E0B\u8F7D PNG">
            <button type="button"
                    class="chat-vis-ico-btn"
                    aria-label="\u4E0B\u8F7D PNG"
                    @click="onExportPng">
              <span class="chat-vis-btn-ico" v-html="DOWNLOAD_SVG" aria-hidden="true"></span>
            </button>
          </aui-tooltip>
          <button v-if="visual.mode === 'echarts'"
                  type="button"
                  :class="['chat-vis-copy-pill', copied ? 'is-done' : '']"
                  :title="copied ? '\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F' : '\u590D\u5236\u56FE\u8868\u5230\u526A\u8D34\u677F'"
                  aria-label="\u590D\u5236\u56FE\u8868\u5230\u526A\u8D34\u677F"
                  @click="onCopyPng">
            <span class="chat-vis-btn-ico" v-html="copied ? CHECK_SVG : COPY_SVG" aria-hidden="true"></span>
            <span>{{ copied ? 'Copied' : 'Copy' }}</span>
          </button>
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
  `},ni={components:{"quant-widget":Et,"symbol-picker":bt},props:{open:{type:Boolean,default:!1},targetScope:{type:String,default:"dashboard"},theme:{type:String,default:"light"},customWidgets:{type:Array,default:()=>[]},sectors:{type:Array,default:()=>[]},chokepoints:{type:Array,default:()=>[]},watchlist:{type:Array,default:()=>[]}},emits:["update:open","add-builtin","add-custom","save-custom","delete-custom","ask-ai-build","toggle-watchlist"],setup(t,{emit:r}){let f=y("all"),s=y(""),h=y(null),i=st({editingId:"",baseType:"pro_kline",title:"\u6CAA\u6DF1300 \xB7 \u591A\u6307\u6807\u5171\u632F K \u7EBF",description:"\u81EA\u7531\u7EC4\u5408\u5747\u7EBF\u3001\u5E03\u6797\u901A\u9053\u3001\u6210\u4EA4\u91CF\u3001MACD/RSI \u526F\u56FE\u4E0E\u4EF7\u683C\u9884\u8B66\u7EBF\u3002",secid:"0.399300",secidName:"\u6CAA\u6DF1300",overlays:{...Ge},group:"cn_bluechip",rebasedLimit:90,customSymbols:[{secid:"0.399300",name:"\u6CAA\u6DF1300"},{secid:"100.SPX",name:"\u6807\u666E500"},{secid:"101.GC00Y",name:"COMEX\u9EC4\u91D1"}],preset:"gold_oil",secid_a:"101.GC00Y",name_a:"COMEX\u9EC4\u91D1",secid_b:"112.B00Y",name_b:"\u5E03\u4F26\u7279\u539F\u6CB9",op:"ratio",factor_pack:"oversold_reversal",redline:"",redlineLabel:"\u9884\u8B66\u7EBF",echartsJson:"",aiPrompt:""}),W=[{id:"all",label:"\u5168\u90E8"},{id:"kline",label:"\u8D70\u52BF\u4E0E\u53E0\u52A0"},{id:"macro",label:"\u5B8F\u89C2\u4E0E\u56FA\u6536"},{id:"flow",label:"\u8D44\u91D1\u4E0E\u76D8\u9762"},{id:"factor",label:"\u56E0\u5B50\u4E0E\u98CE\u63A7"},{id:"shipping",label:"\u5546\u54C1\u4E0E\u822A\u8FD0"},{id:"intel",label:"\u60C5\u62A5\u4E0E\u50AC\u5316"},{id:"custom",label:"\u6211\u7684\u6A21\u5757"},{id:"studio",label:"\u65B0\u5EFA / \u7F16\u8F91"}],z=D(()=>{if(f.value==="custom"||f.value==="studio")return[];let c=s.value.trim().toLowerCase(),o=t.targetScope||"dashboard";return It.filter(w=>Array.isArray(w.scopes)&&!w.scopes.includes(o)||f.value!=="all"&&w.category!==f.value?!1:c?w.title.toLowerCase().includes(c)||(w.summary||"").toLowerCase().includes(c)||(w.analyst||"").toLowerCase().includes(c):!0)}),T=D(()=>{if(f.value!=="all"&&f.value!=="custom")return[];let c=s.value.trim().toLowerCase();return(t.customWidgets||[]).filter(o=>c?(o.title||"").toLowerCase().includes(c)||(o.description||"").toLowerCase().includes(c):!0)}),A=D(()=>{if(i.baseType!=="custom_echarts")return null;try{let c=JSON.parse(i.echartsJson||"{}");return c&&typeof c=="object"?c:null}catch{return null}}),I=D(()=>i.baseType==="custom_echarts"?{option:A.value}:i.baseType==="rebased_compare"?{group:i.group,rebasedLimit:i.rebasedLimit,secids:i.group==="custom"?i.customSymbols.map(c=>c.secid).join(","):"",customSymbols:i.group==="custom"?i.customSymbols.slice():[]}:i.baseType==="formula_spread"?{preset:i.preset,secid_a:i.secid_a,name_a:i.name_a,secid_b:i.secid_b,name_b:i.name_b,op:i.op}:i.baseType==="risk_drawdown"?{secid:i.secid,secidName:i.secidName,riskLimit:240}:i.baseType==="corr_matrix"?{corrGroup:"macro_core",corrLimit:60}:{secid:i.secid,secidName:i.secidName,overlays:{...i.overlays},showBoll:!!i.overlays.boll,preset:i.preset,factor_pack:i.factor_pack,redline:i.redline,redlineLabel:i.redlineLabel});function j(){i.editingId="",i.baseType="pro_kline",i.title="\u6CAA\u6DF1300 \xB7 \u591A\u6307\u6807\u5171\u632F K \u7EBF",i.description="\u81EA\u7531\u7EC4\u5408\u5747\u7EBF\u3001\u5E03\u6797\u901A\u9053\u3001\u6210\u4EA4\u91CF\u3001MACD/RSI \u526F\u56FE\u4E0E\u4EF7\u683C\u9884\u8B66\u7EBF\u3002",i.secid="0.399300",i.secidName="\u6CAA\u6DF1300",i.overlays={...Ge},i.redline="",i.redlineLabel="\u9884\u8B66\u7EBF",i.echartsJson=""}function B(c){if(c){if(i.editingId=c.id||"",i.title=c.title||"\u81EA\u5B9A\u4E49\u6A21\u5757",i.description=c.description||"",c.renderer==="echarts"||c.renderer==="lightweight"){i.baseType="custom_echarts";try{i.echartsJson=JSON.stringify(c.spec&&c.spec.option||{},null,2)}catch{i.echartsJson="{}"}}else{let o=c.spec&&c.spec.config||{};i.baseType=c.spec&&c.spec.widgetType||c.renderer||"pro_kline",o.secid&&(i.secid=o.secid),o.secidName&&(i.secidName=o.secidName),i.overlays={...Ge,...o.overlays||{}},o.group&&(i.group=o.group),o.rebasedLimit&&(i.rebasedLimit=Number(o.rebasedLimit)||90),(o.customSymbols||o.secids)&&(i.customSymbols=_e(o.customSymbols||o.secids)),o.preset&&(i.preset=o.preset),o.secid_a&&(i.secid_a=o.secid_a),o.name_a&&(i.name_a=o.name_a),o.secid_b&&(i.secid_b=o.secid_b),o.name_b&&(i.name_b=o.name_b),o.op&&(i.op=o.op),o.factor_pack&&(i.factor_pack=o.factor_pack),i.redline=o.redline??"",i.redlineLabel=o.redlineLabel||"\u9884\u8B66\u7EBF"}f.value="studio"}}function $(c){if(!(!c||!c.secid)&&(i.secid=c.secid,i.secidName=c.name||c.symbol||c.secid,!i.editingId)){let o=i.baseType==="pro_kline"?"\u5171\u632F K \u7EBF":i.baseType==="event_study"?"\u56E0\u5B50\u56DE\u6D4B":"\u5386\u53F2\u63A8\u6F14";i.title=`${i.secidName} \xB7 ${o}`}}function q(c){if(!(!c||!c.secid)&&!i.customSymbols.some(o=>o.secid===c.secid)){if(i.customSymbols.length>=6){se.info("\u6700\u591A\u9009\u62E9 6 \u53EA\u6807\u7684");return}i.customSymbols=[...i.customSymbols,{secid:c.secid,name:c.name||c.symbol||c.secid}],i.group="custom"}}function k(c){if(i.customSymbols.length<=2){se.info("\u81F3\u5C11\u4FDD\u7559 2 \u53EA\u5BF9\u6BD4\u6807\u7684");return}let o=i.customSymbols.findIndex(M=>M.secid===c);if(o<0)return;let w=i.customSymbols[o];i.customSymbols=i.customSymbols.filter(M=>M.secid!==c),xe({message:`\u5BF9\u6BD4\u6807\u7684\u300C${we(w.name||c)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){if(i.customSymbols.some(J=>J.secid===w.secid))return;let M=i.customSymbols.slice();M.splice(Math.min(o,M.length),0,w),i.customSymbols=M}})}function G(c){!c||!c.secid||(i.secid_a=c.secid,i.name_a=c.name||c.symbol||c.secid,i.preset="custom")}function ie(c){!c||!c.secid||(i.secid_b=c.secid,i.name_b=c.name||c.symbol||c.secid,i.preset="custom")}function b(c){!c||!c.secid||r("toggle-watchlist",c)}function H(c){let o=h.value&&h.value.capturePng?h.value.capturePng():"";if(i.baseType==="custom_echarts"){if(!A.value){se.error("ECharts JSON \u683C\u5F0F\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u8BED\u6CD5");return}r("save-custom",{payload:{id:i.editingId||"",title:i.title.trim()||"\u81EA\u5B9A\u4E49\u56FE\u8868",description:i.description.trim()||"\u7528\u6237\u81EA\u5B9A\u4E49 ECharts \u6A21\u5757",category:"custom",renderer:"echarts",spec:{option:A.value},thumbnail:o,defaultW:12,defaultH:10},alsoAdd:c}),i.editingId="";return}r("save-custom",{payload:{id:i.editingId||"",title:i.title.trim()||"\u81EA\u5B9A\u4E49\u91CF\u5316\u6A21\u5757",description:i.description.trim()||"\u7528\u6237\u81EA\u5B9A\u4E49\u53C2\u6570\u6A21\u5757",category:"custom",renderer:i.baseType,spec:{widgetType:i.baseType,config:{...I.value}},thumbnail:o,defaultW:i.baseType==="pro_kline"?16:12,defaultH:i.baseType==="pro_kline"?14:11},alsoAdd:c}),i.editingId=""}function X(){let c=i.aiPrompt.trim()||"\u8BF7\u8C03\u7528\u884C\u60C5\u4E0E\u5B8F\u89C2\u5DE5\u5177\u83B7\u53D6\u6CAA\u6DF1300\u3001\u6807\u666E500\u4E0E\u9EC4\u91D1\u8FD1\u671F\u6570\u636E\uFF0C\u7528 render_visual \u7ED8\u5236\u4E00\u5F20\u4EA4\u4E92\u5F0F\u5BF9\u6BD4\u5206\u6790\u56FE\u5E76\u4FDD\u5B58\u5230\u6A21\u5757\u5E93\u548C\u770B\u677F";r("ask-ai-build",c),r("update:open",!1)}return{activeCat:f,searchQ:s,previewRef:h,studio:i,CATEGORIES:W,liveWidgetThumbStore:Ne,SYMBOL_PRESETS:Ie,REBASED_GROUPS:Re,FORMULA_PRESETS:vt,FACTOR_PACKS:ht,filteredBuiltin:z,filteredCustom:T,studioConfig:I,resetStudio:j,onEditCustom:B,onStudioPickMain:$,onStudioAddCompare:q,onStudioRemoveCompare:k,onStudioPickFormulaA:G,onStudioPickFormulaB:ie,onQuickWatchlistPick:b,onSaveStudio:H,onAskAiBuild:X}},template:`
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
  `};export{Mt as a,Ea as b,ii as c,si as d,bt as e,Ft as f,Et as g,li as h,oi as i,ni as j};
