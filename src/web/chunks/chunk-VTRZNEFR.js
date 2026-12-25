import{a as Nt,b as Dt}from"./chunk-RQAPBMUR.js";import{Ea as Re,fa as Ce,ga as Me,ia as se}from"./chunk-AQBQW2AU.js";import{d as he,e as R,f as Rt,m as ke}from"./chunk-ZITNLKUY.js";import{E as we,I as Ct,M as $e,P as Pe,j as rt,ja as Mt,ka as C,p as x,q as ct,x as qe}from"./chunk-FQOBZPHV.js";var Ba="168",dt=["docs","settings","news","dashboard"],qa={docs:["docs"],search:["docs"],catalog:["docs"],settings:["settings"],news:["news"],dashboard:["news","dashboard"],backtest:["dashboard"],visual:["dashboard"]},ut=new Set,He=new Map;function $a(t){let n=`o2-css-${t}`;if(document.getElementById(n))return ut.add(t),Promise.resolve();if(He.has(t))return He.get(t);let s=document.createElement("link");s.id=n,s.rel="stylesheet",s.dataset.o2Domain=t,s.href=`/styles/${t}.css?v=${Ba}`;let b=new Promise(E=>{s.onload=()=>{ut.add(t),He.delete(t),E()},s.onerror=()=>{He.delete(t),E()}});He.set(t,b);let i=document.querySelector('meta[name="o2-domain-styles-anchor"]'),I=dt.indexOf(t),F=i||null;if(I>=0&&i&&i.parentNode){for(let E=I+1;E<dt.length;E+=1){let _=document.getElementById(`o2-css-${dt[E]}`);if(_&&_.parentNode===i.parentNode){F=_;break}}i.parentNode.insertBefore(s,F)}else document.head.appendChild(s);return b}function Tt(t){if(typeof document>"u"||!t)return Promise.resolve();let n=qa[t];if(!n||!n.length)return Promise.resolve();let p=[];for(let s of n)ut.has(s)||p.push($a(s));return p.length?Promise.all(p):Promise.resolve()}var Ha=Ct(()=>import("./tradingview_workbench-64SWUIPJ.js").then(t=>t.TradingViewWorkbench)),mt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',vt='<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',Ga='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',ja='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',Va='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',Ya='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.2"/><rect x="14" y="3" width="7" height="5" rx="1.2"/><rect x="3" y="16" width="7" height="5" rx="1.2"/><path d="M17.5 13v8"/><path d="M13.5 17h8"/></svg>',ht='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',Xe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>',Ua='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',Ka='<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M6 4.75a1.25 1.25 0 0 1 1.9-1.07l11.25 7.25a1.25 1.25 0 0 1 0 2.14L7.9 20.32A1.25 1.25 0 0 1 6 19.25V4.75z"/></svg>',It='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',zt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>',Qe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>',ft=[{id:"manual",label:"\u624B\u52A8"},{id:"1m",label:"1 \u5206\u949F"},{id:"5m",label:"5 \u5206\u949F"},{id:"15m",label:"15 \u5206\u949F"},{id:"1h",label:"1 \u5C0F\u65F6"},{id:"4h",label:"4 \u5C0F\u65F6"},{id:"daily",label:"\u6BCF\u65E5"}],fi=Object.fromEntries(ft.map(t=>[t.id,t.label])),Pt={manual:0,"1m":60,"5m":300,"15m":900,"1h":3600,"4h":14400,daily:79200};function Ot(t){let n=Number(t)||0;if(!n)return"";let p=new Date(n*1e3),s=String(p.getMonth()+1).padStart(2,"0"),b=String(p.getDate()).padStart(2,"0"),i=String(p.getHours()).padStart(2,"0"),I=String(p.getMinutes()).padStart(2,"0");return`${s}-${b} ${i}:${I}`}function Ft(t,n){let p=String(t||"manual");if(p==="manual")return!1;let s=Number(n)||0;if(!s)return!0;let b=Math.floor(Date.now()/1e3);if(p==="daily"){let I=new Date(s*1e3),F=new Date;return I.getFullYear()!==F.getFullYear()||I.getMonth()!==F.getMonth()||I.getDate()!==F.getDate()?!0:b-s>=Pt.daily}let i=Pt[p]||0;return i>0&&b-s>=i}function ve(t){let n={pro_kline:`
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
      <rect x="24" y="80" width="192" height="15" rx="4" fill="rgba(255,255,255,0.06)"/>`},s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112"><rect width="240" height="112" fill="#111827"/>${n[t]||n.rebased}</svg>`;return"data:image/svg+xml;utf8,"+encodeURIComponent(s)}var Ge=[{secid:"0.399300",symbol:"399300.SZ",name:"\u6CAA\u6DF1300",market:"\u6307\u6570"},{secid:"1.000001",symbol:"000001.SH",name:"\u4E0A\u8BC1\u6307\u6570",market:"\u6307\u6570"},{secid:"100.SPX",symbol:"^GSPC",name:"\u6807\u666E500",market:"\u7F8E\u80A1"},{secid:"100.NDX",symbol:"^NDX",name:"\u7EB3\u65AF\u8FBE\u514B100",market:"\u7F8E\u80A1"},{secid:"124.HSTECH",symbol:"HSTECH",name:"\u6052\u751F\u79D1\u6280",market:"\u6E2F\u80A1"},{secid:"1.600519",symbol:"600519.SH",name:"\u8D35\u5DDE\u8305\u53F0",market:"A\u80A1"},{secid:"0.300750",symbol:"300750.SZ",name:"\u5B81\u5FB7\u65F6\u4EE3",market:"A\u80A1"},{secid:"116.00700",symbol:"00700.HK",name:"\u817E\u8BAF\u63A7\u80A1",market:"\u6E2F\u80A1"},{secid:"105.NVDA",symbol:"NVDA",name:"\u82F1\u4F1F\u8FBE",market:"\u7F8E\u80A1"},{secid:"101.GC00Y",symbol:"GC=F",name:"COMEX\u9EC4\u91D1",market:"\u5546\u54C1"},{secid:"112.B00Y",symbol:"BZ=F",name:"\u5E03\u4F26\u7279\u539F\u6CB9",market:"\u80FD\u6E90"},{secid:"CG.bitcoin",symbol:"BTC",name:"Bitcoin",market:"\u52A0\u5BC6"}],Ae=[{id:"cn_bluechip",label:"A\u80A1\u6838\u5FC3",secids:"0.399300,1.600519,0.300750,1.601318"},{id:"global_idx",label:"\u5168\u7403\u6307\u6570",secids:"0.399300,100.HSI,100.SPX,100.NDX"},{id:"macro_asset",label:"\u91D1\xB7\u6CB9\xB7\u503A\xB7\u6C47",secids:"101.GC00Y,112.B00Y,105.TLT,100.UDI"},{id:"tech_leaders",label:"\u4E2D\u7F8E\u79D1\u6280",secids:"105.NVDA,105.MSFT,116.00700,0.300750"}],bt=[{id:"gold_oil",label:"\u91D1\u6CB9\u6BD4"},{id:"copper_gold",label:"\u94DC\u91D1\u6BD4"},{id:"gold_silver",label:"\u91D1\u94F6\u6BD4"},{id:"csi_bond",label:"\u80A1\u503A\u6027\u4EF7\u6BD4"},{id:"us_cn_tech",label:"\u7EB3\u6307/\u6052\u79D1"},{id:"ship_oil",label:"\u822A\u8FD0/\u5E03\u6CB9"}],Wt=[{id:"macro_core",label:"\u5927\u7C7B\u8D44\u4EA7"},{id:"global_eq",label:"\u5168\u7403\u80A1\u6307"},{id:"tech_leaders",label:"\u4E2D\u7F8E\u79D1\u6280"},{id:"watchlist",label:"\u6211\u7684\u81EA\u9009"}],yt=[{id:"oversold_reversal",label:"\u51B0\u70B9\u53CD\u8F6C"},{id:"squeeze_breakout",label:"\u538B\u7F29\u7A81\u7834"},{id:"macd_golden_trend",label:"\u91D1\u53C9\u5171\u632F"},{id:"liquidity_impulse",label:"\u653E\u91CF\u8109\u51B2"}],Ze={ma5:!0,ma10:!1,ma20:!0,ma60:!0,ema12:!1,ema26:!1,boll:!0,vol:!1,macd:!0,rsi:!0},Et="o2_widget_thumbs_v2";function Ja(){try{let t=localStorage.getItem(Et),n=t?JSON.parse(t):{};return n&&typeof n=="object"?n:{}}catch{return{}}}var Ie=rt(Ja());function Za(t,n=420,p=230){return new Promise(s=>{if(!t||!String(t).startsWith("data:image/")){s("");return}let b=new Image;b.onload=()=>{try{let i=Math.min(1,n/(b.width||n),p/(b.height||p)),I=Math.max(120,Math.round((b.width||n)*i)),F=Math.max(70,Math.round((b.height||p)*i)),E=document.createElement("canvas");E.width=I,E.height=F,E.getContext("2d").drawImage(b,0,0,I,F),s(E.toDataURL("image/webp",.82))}catch{s(t)}},b.onerror=()=>s(""),b.src=t})}async function Xa(t,n){if(!t||!n||!String(n).startsWith("data:image/"))return;let p=await Za(n);if(p){Ie[t]=p;try{let s=Object.keys(Ie);if(s.length>36)for(let b of s.slice(0,s.length-36))delete Ie[b];localStorage.setItem(Et,JSON.stringify(Ie))}catch{}}}function pi(t,n="#ffffff"){return new Promise(p=>{if(!t){p("");return}try{let s=t.getBoundingClientRect(),b=Math.max(240,Math.round(s.width||420)),i=Math.max(140,Math.round(s.height||230)),I=t.cloneNode(!0);I.setAttribute("xmlns","http://www.w3.org/2000/svg"),I.setAttribute("width",String(b)),I.setAttribute("height",String(i));let F=new XMLSerializer().serializeToString(I),E="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(F),_=new Image;_.onload=()=>{try{let W=document.createElement("canvas");W.width=420,W.height=Math.max(140,Math.round(420*i/b));let Y=W.getContext("2d");Y.fillStyle=n,Y.fillRect(0,0,W.width,W.height),Y.drawImage(_,0,0,W.width,W.height),p(W.toDataURL("image/webp",.82))}catch{p("")}},_.onerror=()=>p(""),_.src=E}catch{p("")}})}var Bt=[{type:"pro_kline",title:"\u8D85\u7EA7\u56FE\u8868 K \u7EBF",category:"markets",categoryLabel:"\u5168\u7403\u76D8\u9762",scopes:["dashboard","markets"],defaultW:16,defaultH:14,minW:8,minH:9,summary:"\u7EDF\u4E00\u8D85\u7EA7\u56FE\u8868\u5F15\u64CE\uFF1AK \u7EBF/\u6298\u7EBF\u3001\u591A\u6807\u7684\u767E\u5206\u6BD4/\u53CC\u8F74/\u526F\u56FE\u53E0\u52A0\u5BF9\u6BD4\u3001\u591A\u5468\u671F\u590D\u6743\u3001\u6307\u6807\u4E0E Pine \u7B56\u7565\u3001\u753B\u7EBF\u5DE5\u5177",thumbnail:ve("pro_kline")},{type:"watchlist_slot",title:"\u81EA\u9009\u4E0E\u4E3B\u56FE",category:"markets",categoryLabel:"\u5168\u7403\u76D8\u9762",scopes:["dashboard","markets"],defaultW:16,defaultH:12,minW:8,minH:8,summary:"\u81EA\u9009\u5217\u8868 + \u8D85\u7EA7\u56FE\u8868 K \u7EBF\u3001\u81EA\u9009\u8054\u52A8\u3001\u5468\u671F\u4E0E\u753B\u7EBF\u540C\u6B65",thumbnail:ve("pro_kline")},{type:"global_market_board",title:"\u5168\u7403\u591A\u5E02\u573A\u62A5\u4EF7",category:"markets",categoryLabel:"\u5168\u7403\u76D8\u9762",scopes:["dashboard","markets"],defaultW:8,defaultH:12,minW:6,minH:6,summary:"\u4E00\u5361\u5207\u6362\u81EA\u9009\u3001\u5168\u7403\u80A1\u6307\u3001G10 \u5916\u6C47\u3001\u5927\u5B97\u5546\u54C1\u3001\u503A\u4E0E ETF\u3001\u52A0\u5BC6\u53CA\u5E02\u573A\u5F02\u52A8",thumbnail:ve("list_panel")},{type:"sector_heatmap",title:"\u884C\u4E1A\u70ED\u529B\u4E0E\u5E7F\u5EA6",category:"markets",categoryLabel:"\u5168\u7403\u76D8\u9762",scopes:["dashboard","markets"],defaultW:12,defaultH:10,minW:6,minH:7,summary:"\u652F\u6301\u5207\u6362 A \u80A1\u7533\u4E07\u3001\u7F8E\u80A1 GICS \u4E0E\u5168\u7403 14 \u56FD\u70ED\u529B\u77E9\u9635\u4E0E\u5E02\u573A\u5E7F\u5EA6",thumbnail:ve("heatmap")},{type:"macro_curve",title:"\u4E3B\u6743\u6536\u76CA\u7387\u4E0E\u5916\u6C47",category:"macro",categoryLabel:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7",scopes:["dashboard","markets"],defaultW:12,defaultH:10,minW:6,minH:7,summary:"\u7F8E\u503A\u6536\u76CA\u7387\u66F2\u7EBF\u300110Y\u22122Y \u671F\u9650\u5229\u5DEE\u72B6\u6001\u4E0E\u5168\u7403\u6838\u5FC3\u6C47\u7387\u77E9\u9635",thumbnail:ve("rate_spread")},{type:"rebased_compare",title:"\u8DE8\u8D44\u4EA7\u6536\u76CA\u5BF9\u6BD4",category:"macro",categoryLabel:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7",scopes:["dashboard","markets"],defaultW:12,defaultH:11,minW:6,minH:7,summary:"\u57FA\u4E8E\u8D85\u7EA7\u56FE\u8868\u5F15\u64CE\u7684\u591A\u8D44\u4EA7\u540C\u8D77\u70B9\u767E\u5206\u6BD4\u53E0\u52A0\u5BF9\u6BD4\uFF0C\u652F\u6301\u5168\u7403\u6307\u6570\u3001\u5B8F\u89C2\u5927\u7C7B\u3001\u4E2D\u7F8E\u79D1\u6280\u4E0E\u81EA\u5B9A\u4E49\u7EC4\u5408",thumbnail:ve("rebased")},{type:"formula_spread",title:"\u6BD4\u4EF7\u4E0E\u4EF7\u5DEE",category:"macro",categoryLabel:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7",scopes:["dashboard","markets"],defaultW:12,defaultH:11,minW:6,minH:7,summary:"\u91D1\u6CB9\u6BD4\u3001\u94DC\u91D1\u6BD4\u3001\u80A1\u503A\u6027\u4EF7\u6BD4\u53CA\u53CC\u6807\u7684\u81EA\u5B9A\u4E49\u6BD4\u503C/\u4EF7\u5DEE\u901A\u9053\u4E0E\u5386\u53F2\u5206\u4F4D",thumbnail:ve("formula")},{type:"style_factor",title:"\u98CE\u683C\u8F6E\u52A8\u96F7\u8FBE",category:"macro",categoryLabel:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7",scopes:["dashboard","markets"],defaultW:10,defaultH:11,minW:6,minH:7,summary:"\u6838\u5FC3\u98CE\u683C\u4E0E\u5927\u7C7B\u8D44\u4EA7 5D / 20D / 60D \u52A8\u91CF\u96F7\u8FBE\u3001\u6C34\u5E73\u52A8\u91CF\u6761\u4E0E\u8F6E\u52A8\u6392\u884C",thumbnail:ve("style_factor")},{type:"econ_calendar",title:"\u5B8F\u89C2\u4E0E\u8D22\u62A5\u65E5\u5386",category:"macro",categoryLabel:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7",scopes:["dashboard","markets"],defaultW:10,defaultH:11,minW:6,minH:6,summary:"\u7126\u70B9\u5012\u8BA1\u65F6\u3001\u5168\u7403\u5B8F\u89C2\u6570\u636E\u6743\u91CD\u8868\u3001\u592E\u884C\u8BAE\u606F\u4E0E\u91CD\u70B9\u8D22\u62A5\u65E5\u7A0B",thumbnail:ve("factor")},{type:"vol_credit_regime",title:"\u5168\u7403\u7CFB\u7EDF\u6027\u98CE\u9669",category:"risk",categoryLabel:"\u98CE\u9669\u4E0E\u7EC4\u5408",scopes:["dashboard","markets"],defaultW:8,defaultH:11,minW:6,minH:6,summary:"\u53CC\u89C6\u56FE\uFF1AVIX/MOVE/\u4FE1\u7528\u5229\u5DEE/\u6D41\u52A8\u6027\u5B9E\u65F6\u76D8\u9762 + \u9A6C\u6C0F\u6E4D\u6D41\u5EA6\u3001PCA \u5438\u6536\u7387\u4E0E\u8DE8\u5E02\u573A\u80CC\u79BB\u9884\u8B66",thumbnail:ve("risk_drawdown")},{type:"security_fundamentals",title:"\u6807\u7684\u8BE6\u60C5",category:"risk",categoryLabel:"\u98CE\u9669\u4E0E\u7EC4\u5408",scopes:["dashboard","markets"],defaultW:8,defaultH:11,minW:6,minH:6,summary:"\u6807\u7684 52 \u5468\u533A\u95F4\u300112 \u9879\u6838\u5FC3\u4F30\u503C\u76C8\u5229\u6307\u6807\u3001PEG \u4E0E\u6700\u65B0\u516C\u544A\u62AB\u9732",thumbnail:ve("barcode")},{type:"portfolio_monitor",title:"\u6301\u4ED3\u8BE6\u60C5",category:"risk",categoryLabel:"\u98CE\u9669\u4E0E\u7EC4\u5408",scopes:["dashboard","markets"],defaultW:10,defaultH:11,minW:6,minH:6,summary:"\u591A\u5E01\u79CD\u51C0\u503C\u4E0E\u76C8\u4E8F\u3001Top3 \u96C6\u4E2D\u5EA6\u3001\u8D44\u4EA7\u4E0E\u5E01\u79CD\u655E\u53E3\u53CA\u6301\u4ED3\u8D21\u732E\u660E\u7EC6",thumbnail:ve("flow")},{type:"live_wire",title:"\u5168\u7403\u591A\u8BED\u79CD\u5FEB\u8BAF",category:"intel",categoryLabel:"\u60C5\u62A5\u51B3\u7B56",scopes:["dashboard","markets"],defaultW:14,defaultH:11,minW:7,minH:6,summary:"EN / ZH / JA / RU \u5168\u7403\u5B8F\u89C2\u3001\u592E\u884C\u4E0E\u516C\u53F8\u7A81\u53D1\u5FEB\u8BAF\u5B9E\u65F6\u63A8\u9001",thumbnail:ve("radar_alert")},{type:"geo_odds",title:"\u5168\u7403\u4E8B\u4EF6\u9884\u6D4B\u8D54\u7387",category:"intel",categoryLabel:"\u60C5\u62A5\u51B3\u7B56",scopes:["dashboard","markets"],defaultW:8,defaultH:10,minW:5,minH:6,summary:"Polymarket \u7F8E\u8054\u50A8\u8DEF\u5F84\u3001\u5173\u7A0E\u4E0E\u91CD\u5927\u5730\u7F18\u4E8B\u4EF6\u5B9E\u65F6\u9690\u542B\u6982\u7387",thumbnail:ve("quadrant")},{type:"desk_note",title:"AI \u6BCF\u65E5\u4EA4\u6613\u53F0\u7B80\u62A5",category:"intel",categoryLabel:"\u60C5\u62A5\u51B3\u7B56",scopes:["dashboard","markets"],defaultW:10,defaultH:11,minW:5,minH:6,summary:"\u878D\u5408\u5168\u7403\u76D8\u9762\u3001\u5FEB\u8BAF\u4E0E\u81EA\u9009\u6301\u4ED3\u7684 24H \u6838\u5FC3\u4EA4\u6613\u4E3B\u7EBF\u4E0E\u5C3E\u90E8\u98CE\u63A7\u70B9",thumbnail:ve("list_panel")}],mi=Object.fromEntries(Bt.map(t=>[t.type,t]));var gt={props:{modelValue:{type:String,default:""},label:{type:String,default:""},watchlist:{type:Array,default:()=>[]},placeholder:{type:String,default:"\u641C\u80A1\u7968/\u4EE3\u7801/\u6307\u6570\u2026"},mode:{type:String,default:"select"},compact:{type:Boolean,default:!1},showWatchlistStar:{type:Boolean,default:!0},width:{type:String,default:""}},emits:["update:modelValue","pick","toggle-watchlist"],setup(t,{emit:n}){let p=x(null),s=x(null),b=x(null),i=x(!1),I=x(""),F=x([]),E=x(!1),_=x(0),W=x({}),Y=x("top left"),U=0,B=0,q=C(()=>new Set((t.watchlist||[]).map(f=>f.secid))),N=C(()=>{if(t.label)return t.label;let f=t.modelValue;if(!f)return"";let m=(t.watchlist||[]).find(K=>K.secid===f);if(m)return m.name||m.symbol||f;let T=Ge.find(K=>K.secid===f);return T?T.name:f}),G=C(()=>{let f=q.value;return Ge.filter(m=>!f.has(m.secid))}),te=C(()=>I.value.trim()?F.value||[]:[...t.watchlist||[],...G.value]);function h(){let f=p.value;if(!f)return;let m=f.getBoundingClientRect(),T=Math.min(312,Math.max(264,Math.round(m.width))),K=316,ue=m.left,re="left";ue+T>window.innerWidth-10&&(ue=Math.max(10,m.right-T),re="right");let de=m.bottom+5,k="top";de+K>window.innerHeight-10&&m.top>K+12&&(de=Math.max(10,m.top-K-5),k="bottom"),Y.value=`${k} ${re}`,W.value={position:"fixed",left:`${Math.round(ue)}px`,top:`${Math.round(de)}px`,width:`${Math.round(T)}px`,zIndex:1400}}function j(){i.value=!0,_.value=0,qe(()=>{h(),s.value&&document.activeElement!==s.value&&s.value.focus()})}function V(){i.value=!1,I.value="",F.value=[],_.value=0}function r(){clearTimeout(U),_.value=0;let f=(I.value||"").trim();if(!f){F.value=[],E.value=!1;return}E.value=!0;let m=++B;U=setTimeout(async()=>{try{let K=await(await fetch("/api/market/search?q="+encodeURIComponent(f))).json();if(m!==B)return;F.value=K&&K.ok&&Array.isArray(K.items)?K.items:[],_.value=0}catch{m===B&&(F.value=[])}finally{m===B&&(E.value=!1)}},160)}function y(f){let m=te.value;if(f.key==="Escape"){f.stopPropagation(),f.preventDefault(),V();return}if(m.length){if(f.key==="ArrowDown")f.preventDefault(),_.value=(_.value+1)%m.length,qe(()=>{let T=b.value&&b.value.querySelector(".sp-pop-item.is-active");T&&T.scrollIntoView&&T.scrollIntoView({block:"nearest"})});else if(f.key==="ArrowUp")f.preventDefault(),_.value=(_.value-1+m.length)%m.length,qe(()=>{let T=b.value&&b.value.querySelector(".sp-pop-item.is-active");T&&T.scrollIntoView&&T.scrollIntoView({block:"nearest"})});else if(f.key==="Enter"){f.preventDefault();let T=m[_.value]||m[0];T&&J(T)}}}function J(f){!f||!f.secid||(t.mode==="select"&&n("update:modelValue",f.secid),n("pick",f),V())}function H(f){!f||!f.secid||n("toggle-watchlist",{secid:f.secid,symbol:f.symbol||f.secid,name:f.name||f.symbol||f.secid})}function z(f){i.value&&(p.value&&p.value.contains(f.target)||b.value&&b.value.contains(f.target)||V())}function u(){i.value&&h()}function P(f){f?(document.addEventListener("pointerdown",z,!0),window.addEventListener("resize",u)):(document.removeEventListener("pointerdown",z,!0),window.removeEventListener("resize",u))}return we(i,f=>P(!!f)),Pe(()=>{clearTimeout(U),P(!1)}),{rootRef:p,inputRef:s,popRef:b,open:i,query:I,hits:F,searching:E,activeIdx:_,popStyle:W,popOrigin:Y,watchlistSet:q,displayLabel:N,presetFallback:G,STAR_SVG:mt,STAR_FILL_SVG:vt,REFRESH_SVG:Xe,FIT_SVG:It,DOWNLOAD_SVG:ht,INSIGHT_SVG:zt,SPARKLE_SVG:Qe,SEARCH_SVG:Ga,openPopover:j,closePopover:V,onInput:r,onKeydown:y,onPick:J,onToggleStar:H}},template:`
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
          <div ref="popRef" class="sp-pop-inner">
          <div v-if="query.trim()" class="sp-pop-body">
            <div class="sp-pop-sec">
              <span>\u641C\u7D22\u7ED3\u679C</span>
              <span class="ft-mono">{{ searching ? '\u641C\u7D22\u4E2D\u2026' : hits.length }}</span>
            </div>
            <div v-if="!searching && !hits.length" class="sp-pop-empty">\u672A\u627E\u5230\u5339\u914D\u6807\u7684</div>
            <div v-for="(it, idx) in hits" :key="'h-' + it.secid"
                 class="sp-pop-item" :class="{ on: modelValue === it.secid, 'is-active': activeIdx === idx }"
                 @mouseenter="activeIdx = idx" @click="onPick(it)">
              <div class="sp-id">
                <span class="sp-name">{{ it.name || it.symbol }}</span>
                <span class="ft-mono sp-code">{{ it.symbol || it.secid }}</span>
              </div>
              <span class="sp-mkt">{{ it.market || '' }}</span>
              <aui-star-button v-if="showWatchlistStar" btn-class="sp-wl-pill" :active="watchlistSet.has(it.secid)"
                               :title="watchlistSet.has(it.secid) ? '\u79FB\u51FA\u81EA\u9009' : '\u52A0\u5165\u81EA\u9009'"
                               @click="onToggleStar(it)">
                <span class="sp-wl-ico" v-html="watchlistSet.has(it.secid) ? STAR_FILL_SVG : STAR_SVG"></span>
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
                   class="sp-pop-item" :class="{ on: modelValue === w.secid, 'is-active': activeIdx === idx }"
                   @mouseenter="activeIdx = idx" @click="onPick(w)">
                <div class="sp-id">
                  <span class="sp-name">{{ w.name || w.symbol }}</span>
                  <span class="ft-mono sp-code">{{ w.symbol || w.secid }}</span>
                </div>
                <span v-if="w.pct != null" class="ft-mono sp-pct" :style="{ color: w.pct > 0 ? 'var(--up)' : (w.pct < 0 ? 'var(--down)' : 'var(--muted-foreground)') }">
                  {{ w.pct > 0 ? '+' : '' }}{{ Number(w.pct).toFixed(2) }}%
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
                 class="sp-pop-item" :class="{ on: modelValue === p.secid, 'is-active': activeIdx === ((watchlist ? watchlist.length : 0) + pidx) }"
                 @mouseenter="activeIdx = (watchlist ? watchlist.length : 0) + pidx" @click="onPick(p)">
              <div class="sp-id">
                <span class="sp-name">{{ p.name }}</span>
                <span class="ft-mono sp-code">{{ p.symbol }}</span>
              </div>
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
  `};function pt(t,n=new WeakMap){if(t===null||typeof t!="object")return t;if(n.has(t))return n.get(t);if(Array.isArray(t)){let s=[];n.set(t,s);for(let b=0;b<t.length;b++)s.push(pt(t[b],n));return s}let p={};n.set(t,p);for(let s of Object.keys(t))p[s]=pt(t[s],n);return p}function Ne(t){if(typeof t!="string")return!1;let n=t.trim().toLowerCase();return["#000","#000000","#111","#111111","#222","#222222","#333","#333333","#444","#555","#666","#666666","#777","#888","#999","#aaa","#bbb","#ccc","#cccccc","#ddd","#dddddd","#e5e5e5","#e6e6e6","#eee","#eeeeee","#f0f0f0","#f5f5f5","#fff","#ffffff","black","white","gray","grey"].includes(n)}function Qa(t,n,p={}){if(!t||typeof t!="object")return{};let s=pt(t);"_card"in s&&delete s._card;let b=n?"#ededed":"#171717",i=n?"#8f8f96":"#66666d",I=n?"rgba(237,237,237,0.06)":"rgba(23,23,23,0.06)",F=n?"rgba(237,237,237,0.12)":"rgba(23,23,23,0.12)",E=n?["#60a5fa","#4cc38a","#f59e0b","#a78bfa","#f472b6","#38bdf8","#94a3b8"]:["#1d4ed8","#16a34a","#d97706","#6d28d9","#db2777","#0284c7","#64748b"],_=Number(p.width)||0,W=Number(p.height)||0,Y=p.responsive!==!1&&_>0&&W>0,U=!!p.inCard,B=Y&&(_<300||W<190),q=Y&&_<420,N=Y&&W<245,G=q||N;s.backgroundColor="transparent",(!Array.isArray(s.color)||!s.color.length)&&(s.color=E),typeof s.animation>"u"&&(s.animation=!0),s.animationDuration=320,s.animationDurationUpdate=180,s.textStyle={fontFamily:'"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',...s.textStyle||{},color:b};let te=Array.isArray(s.series)?s.series:s.series?[s.series]:[],h=te[0]?.type,j=["pie","radar","gauge","treemap","sankey","funnel","graph"].includes(h);if(s.title){let z=u=>!u||typeof u!="object"?u:U?{...u,show:!1}:{...u,textStyle:{fontSize:G?12:13,fontWeight:500,color:b,...u.textStyle||{}},subtextStyle:{fontSize:11,color:i,...u.subtextStyle||{}}};s.title=Array.isArray(s.title)?s.title.map(z):z(s.title)}let V=!1;if(s.legend){let z=u=>{if(!u||typeof u!="object"||u.show===!1)return u;if(U&&!j&&te.length<=1)return{...u,show:!1};V=!0;let P={type:"scroll",icon:"circle",pageIconSize:10,pageIconColor:b,pageIconInactiveColor:F,pageTextStyle:{color:i,fontSize:11},itemWidth:6,itemHeight:6,itemGap:12,...u,textStyle:{fontSize:G?11:11.5,color:i,...u.textStyle||{}}};return U&&q&&(P.orient==="vertical"||P.right!==void 0&&P.top===void 0)&&(P.orient="horizontal",P.top=2,P.left=6,P.right=6,delete P.bottom),P};s.legend=Array.isArray(s.legend)?s.legend.map(z):z(s.legend)}let r=s.tooltip&&typeof s.tooltip=="object"?{...s.tooltip}:{};if(typeof r.valueFormatter=="string"){let z=r.valueFormatter;r.valueFormatter=u=>u==null?"-":z.replace(/\{c\}|\{value\}/g,String(u))}s.tooltip={trigger:j?"item":"axis",confine:!0,backgroundColor:n?"rgba(25,25,27,0.96)":"rgba(255,255,255,0.98)",borderColor:F,borderWidth:1,padding:[8,12],extraCssText:n?"border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.42);font-variant-numeric:tabular-nums;":"border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.08);font-variant-numeric:tabular-nums;",textStyle:{color:b,fontSize:B?11:12},...r};let y=(z,u=!1)=>{if(!z)return z;let P=f=>{if(!f||typeof f!="object")return f;let m=f.axisLine&&f.axisLine.lineStyle||{},T=f.splitLine&&f.splitLine.lineStyle||{},K=!m.color||Ne(m.color)?F:m.color,ue=!T.color||Ne(T.color)?I:T.color,re=f.axisLabel&&typeof f.axisLabel=="object"?{...f.axisLabel}:{};re.color&&Ne(re.color)&&(re.color=i);let de={...f,axisTick:{show:!1,...f.axisTick||{}},axisLabel:{fontSize:B?10:G?10.5:11,color:i,...u?{}:{hideOverlap:!0},...re,...B&&typeof re.fontSize=="number"?{fontSize:Math.min(re.fontSize,10)}:{}},axisLine:{show:!u,...f.axisLine||{},lineStyle:{width:1,...m,color:K}},splitLine:{show:u,...f.splitLine||{},lineStyle:{type:"dashed",width:1,...T,color:ue}},nameTextStyle:{color:i,fontSize:11,...f.nameTextStyle||{}}};return U&&B&&de.name&&(de.name=""),de};return Array.isArray(z)?z.map(P):P(z)};s.xAxis&&(s.xAxis=y(s.xAxis,!1)),s.yAxis&&(s.yAxis=y(s.yAxis,!0));let J=Array.isArray(s.yAxis)?s.yAxis[0]:s.yAxis,H=!!(J&&J.type==="category");for(let z=0;z<te.length;z++){let u=te[z];if(!(!u||typeof u!="object")){if(u.type==="line"){if(typeof u.showSymbol>"u"&&(u.showSymbol=!1),typeof u.symbolSize>"u"&&(u.symbolSize=5),typeof u.smooth>"u"&&(u.smooth=.22),u.lineStyle={width:2,...u.lineStyle||{}},U&&te.length===1&&!u.areaStyle){let P=u.lineStyle&&u.lineStyle.color||u.itemStyle&&u.itemStyle.color||s.color[0];if(typeof P=="string"&&P.startsWith("#")&&P.length===7){let f=parseInt(P.slice(1,3),16),m=parseInt(P.slice(3,5),16),T=parseInt(P.slice(5,7),16);u.areaStyle={color:{type:"linear",x:0,y:0,x2:0,y2:1,colorStops:[{offset:0,color:`rgba(${f},${m},${T},${n?.18:.13})`},{offset:1,color:`rgba(${f},${m},${T},0)`}]}}}}}else if(u.type==="bar"){typeof u.barMaxWidth>"u"&&(u.barMaxWidth=28);let P=u.itemStyle&&typeof u.itemStyle=="object"?{...u.itemStyle}:{};typeof P.borderRadius>"u"&&(P.borderRadius=H?[0,4,4,0]:[4,4,0,0]),u.itemStyle=P}u.markLine&&(u.markLine.lineStyle&&Ne(u.markLine.lineStyle.color)&&(u.markLine.lineStyle={...u.markLine.lineStyle,color:n?"#8f8f96":"#66666d"}),u.markLine.label&&(!u.markLine.label.color||Ne(u.markLine.label.color))&&(u.markLine.label={...u.markLine.label,color:b,fontSize:G?10:u.markLine.label.fontSize||11}),Array.isArray(u.markLine.data)&&(u.markLine.data=u.markLine.data.map(P=>{if(!P||typeof P!="object")return P;let f={...P};return f.lineStyle&&Ne(f.lineStyle.color)&&(f.lineStyle={...f.lineStyle,color:n?"#8f8f96":"#66666d"}),f}))),u.label&&Ne(u.label.color)&&(u.label={...u.label,color:b})}}if(!s.grid)j||(s.grid={left:q?8:12,right:q?12:16,top:V?N?26:32:N?12:18,bottom:N?12:20,containLabel:!0});else if(!Array.isArray(s.grid)&&(s.grid.containLabel=!0,U&&Y)){if(typeof s.grid.left=="number"&&s.grid.left>24&&(s.grid.left=q?6:12),typeof s.grid.right=="number"&&s.grid.right>32&&(s.grid.right=q?14:26),typeof s.grid.top=="number"){let z=V?N?26:32:N?12:18;s.grid.top=Math.min(s.grid.top,z+8),V&&s.grid.top<z&&(s.grid.top=z)}typeof s.grid.bottom=="number"&&s.grid.bottom>26&&(s.grid.bottom=N?10:18)}if(U&&Y){let z=Array.isArray(s.yAxis)?s.yAxis[0]:s.yAxis,u=Array.isArray(s.xAxis)?s.xAxis[0]:s.xAxis,P=Array.isArray(s.dataZoom)&&s.dataZoom.some(m=>m&&m.yAxisIndex!==void 0),f=Array.isArray(s.dataZoom)&&s.dataZoom.some(m=>m&&(m.xAxisIndex!==void 0||m.yAxisIndex===void 0));if(z&&z.type==="category"&&Array.isArray(z.data)&&z.data.length>=7&&!Array.isArray(s.grid)){let m=z.data.length,T=typeof s.grid?.top=="number"?s.grid.top:20,K=typeof s.grid?.bottom=="number"?s.grid.bottom:18,ue=Math.max(72,W-T-K-16),de=Math.max(4,Math.floor(ue/(B?15:17.5))),k=_<290?4:_<390?6:_<520?8:14;if(z.axisLabel.formatter||(z.axisLabel.formatter=w=>{let Z=String(w??"");return Z.length>k?Z.slice(0,k)+"\u2026":Z}),m>de&&!P){z.axisLabel.interval=0;let w=Array.isArray(s.dataZoom)?s.dataZoom.slice():[];w.push({type:"inside",yAxisIndex:0,startValue:0,endValue:de-1,zoomOnMouseWheel:!1,moveOnMouseWheel:!0,moveOnMouseMove:!1},{type:"slider",yAxisIndex:0,width:8,right:2,top:T,bottom:K+8,startValue:0,endValue:de-1,showDetail:!1,brushSelect:!1,borderColor:"transparent",backgroundColor:n?"rgba(148,163,184,0.12)":"rgba(15,23,42,0.06)",fillerColor:n?"rgba(59,130,246,0.45)":"rgba(59,130,246,0.38)",handleSize:0}),s.dataZoom=w,s.grid&&!Array.isArray(s.grid)&&(s.grid.right=Math.max(Number(s.grid.right)||0,q?22:34))}else z.axisLabel.interval=0;for(let w of te)w&&w.type==="bar"&&w.label&&w.label.show&&(_<300?w.label={...w.label,show:!1}:w.label={...w.label,fontSize:G?9:Math.min(10.5,Number(w.label.fontSize)||10)})}if(u&&u.type==="category"&&Array.isArray(u.data)&&u.data.length>=6&&!Array.isArray(s.grid)){let m=u.data.length,T=(_-40)/m;if(T<38&&typeof u.axisLabel.rotate>"u"&&(u.axisLabel.rotate=T<24?32:20),m>18&&_<380&&!f){let K=Array.isArray(s.dataZoom)?s.dataZoom.slice():[];K.push({type:"inside",xAxisIndex:0,start:0,end:Math.max(40,Math.round(14/m*100))}),s.dataZoom=K}}for(let m of te)!m||typeof m!="object"||(m.type==="pie"?(m.center=["50%",V?"56%":"50%"],B?(m.radius=Array.isArray(m.radius)?["34%","66%"]:"66%",m.label={...m.label||{},show:!1},m.labelLine={...m.labelLine||{},show:!1}):G&&(m.radius=Array.isArray(m.radius)?["34%","62%"]:"62%",m.label&&(m.label={...m.label,fontSize:9.5}))):m.type==="gauge"&&(m.radius=B?"92%":"86%",m.detail={...m.detail||{},fontSize:B?14:G?16:20},m.title={...m.title||{},fontSize:B?10:11.5}));if(s.radar){let m=T=>({...T,center:["50%",V?"56%":"52%"],radius:B?"52%":G?"58%":T.radius||"66%",axisName:{fontSize:B?9:G?10:11,color:i,...T.axisName||{}}});s.radar=Array.isArray(s.radar)?s.radar.map(m):m(s.radar)}}return s}function ei(t){let n=Number(t);if(!Number.isFinite(n))return String(t);let p=Math.abs(n);return p>=1e5?(n/1e3).toFixed(0)+"k":p>=1e4?(n/1e3).toFixed(1)+"k":p>=100?n.toFixed(0):p>=1?n.toFixed(2).replace(/\.?0+$/,""):n.toFixed(3).replace(/\.?0+$/,"")}var qt={props:{option:{type:Object,default:null},theme:{type:String,default:"light"},height:{type:String,default:"100%"},wantSnapshot:{type:Boolean,default:!1},responsive:{type:Boolean,default:!0},inCard:{type:Boolean,default:!1}},emits:["snapshot","chart-click"],setup(t,{emit:n,expose:p}){let s=x(null),b=null,i=null,I=0,F=0,E=0,_=0,W=0;function Y(h=1.5){if(!b)return"";try{return b.getDataURL({type:"png",pixelRatio:h,backgroundColor:t.theme==="dark"?"#0f172a":"#ffffff"})}catch{return""}}let U=!1,B=!1;function q(){let h=s.value;if(!h||!h.clientWidth||!h.clientHeight||!t.option)return;let j=Nt();if(!j){U||(U=!0,Dt().then(()=>{U=!1,B||te()}).catch(()=>{U=!1}));return}_=h.clientWidth,W=h.clientHeight,b||(b=j.init(h),b.on("click",y=>n("chart-click",y)));let V=t.theme==="dark",r=Qa(t.option,V,{width:_,height:W,responsive:t.responsive,inCard:t.inCard});b.setOption(r,{notMerge:!0}),t.wantSnapshot&&(clearTimeout(E),E=setTimeout(()=>{let y=Y();y&&n("snapshot",y)},280))}let N=!1,G=0;function te(){G&&cancelAnimationFrame(G),G=requestAnimationFrame(()=>{G=0;let h=s.value;if(!h||!h.clientWidth||!h.clientHeight){N=!0;return}N=!1,q()})}return $e(()=>{qe(()=>{q(),s.value&&typeof ResizeObserver<"u"&&(i=new ResizeObserver(h=>{let j=h[0]&&h[0].contentRect;if(!j||j.width<=0||j.height<=0)return;let V=Math.round(j.width),r=Math.round(j.height);I&&cancelAnimationFrame(I),I=requestAnimationFrame(()=>{if(I=0,!!s.value){if(!b||N){N=!1,q();return}b.resize(),t.responsive&&t.inCard&&(Math.abs(V-_)>=24||Math.abs(r-W)>=24)&&(clearTimeout(F),F=setTimeout(()=>{s.value&&b&&q()},140))}})}),i.observe(s.value))})}),we(()=>[t.option,t.theme,t.responsive,t.inCard],te),Pe(()=>{B=!0,clearTimeout(E),clearTimeout(F),I&&cancelAnimationFrame(I),G&&cancelAnimationFrame(G),i&&i.disconnect(),b&&(b.dispose(),b=null)}),p({capturePng:Y}),{elRef:s}},template:`<div ref="elRef" :style="{ width: '100%', height: height, minHeight: 0, flex: height === '100%' ? '1 1 auto' : undefined }"></div>`};function Se(t){return t?Array.isArray(t)?t.map(n=>typeof n=="string"?{secid:n,name:n}:n).filter(n=>n&&n.secid):String(t).split(",").map(n=>n.trim()).filter(Boolean).map(n=>{let p=Ge.find(s=>s.secid===n);return{secid:n,name:p&&p.name||n}}):[]}function $t(t){let n=[];if(t&&Array.isArray(t.redlines))for(let p of t.redlines)p&&Number.isFinite(Number(p.price))&&String(p.price).trim()!==""&&n.push({price:Number(p.price),label:p.label||"\u9884\u8B66\u7EBF",color:p.color||"#f43f5e"});return!n.length&&t&&Number.isFinite(Number(t.redline))&&String(t.redline).trim()!==""&&n.push({price:Number(t.redline),label:t.redlineLabel||"\u9884\u8B66\u7EBF",color:"#f43f5e"}),n}var Le=new Map,Je=new Map,Ht={components:{"o2-echarts":qt,"symbol-picker":gt,"super-chart":Ha},props:{type:{type:String,required:!0},widgetId:{type:String,default:""},config:{type:Object,default:()=>({})},theme:{type:String,default:"light"},sectors:{type:Array,default:()=>[]},chokepoints:{type:Array,default:()=>[]},customWidgets:{type:Array,default:()=>[]},watchlist:{type:Array,default:()=>[]},overview:{type:Object,default:()=>({})},macro:{type:Object,default:()=>({})},geo:{type:Object,default:()=>({})},movers:{type:Object,default:()=>({})},newsStatus:{type:Object,default:()=>({})},newsItems:{type:Array,default:()=>[]},headerLifted:{type:Boolean,default:!1}},emits:["pick-symbol","pick-marker","ask-ai","update-thumb","update-config","toggle-watchlist"],setup(t,{emit:n,expose:p}){let s=x(null),b=x(null),i=x(560),I=x(320),F=null,E=x(!1),_=x(t.config&&t.config.secid||"0.399300"),W=x(t.config&&t.config.secidName||""),Y=x(t.config&&t.config.interval||"1d"),U=x(Number(t.config?.limit)||140),B=x(t.config?.overlays?!!t.config.overlays.boll:!!t.config?.showBoll),q=x(t.config?.redline??""),N=x(t.config?.redlineLabel||"\u9884\u8B66\u7EBF"),G=x(t.config&&t.config.group||(t.config&&t.config.secids?"custom":"global_idx")),te=x(Number(t.config?.rebasedLimit)||90),h=x(Se(t.config&&(t.config.customSymbols||t.config.secids))),j=x(t.config&&t.config.preset||"gold_oil"),V=x(t.config&&t.config.secid_a||"101.GC00Y"),r=x(t.config&&t.config.name_a||""),y=x(t.config&&t.config.secid_b||"112.B00Y"),J=x(t.config&&t.config.name_b||""),H=x(t.config&&t.config.op||"ratio"),z=x(t.config&&t.config.factor_pack||"oversold_reversal"),u=x(t.config&&t.config.corrGroup||"macro_core"),P=x(Number(t.config?.corrLimit)||60),f=x(Number(t.config?.riskLimit)||240),m=x(t.config&&t.config.styleView||"radar"),T=x("all"),K=x(t.config&&t.config.defaultFilter||"all"),ue=x(t.config&&t.config.sensitivity||"standard"),re=x("");function de(e){let a=String(e||"");re.value=re.value===a?"":a}let k=x(t.config&&t.config.chokeMode||"split"),w=x(t.config&&t.config.catalystFilter||"all"),Z=x(t.config&&t.config.range||"2y"),X=ct(null),ye=0,ce=C(()=>new Set((t.watchlist||[]).map(e=>e.secid))),pe=C(()=>{if(G.value==="custom"&&h.value.length)return h.value;let e=Ae.find(a=>a.id===G.value)||Ae[0];return Se(e.secids)}),c=C(()=>{if(t.type==="rebased_compare"){let l=pe.value,v=String(t.config&&(t.config.scale_mode||t.config.scaleMode)||"pct");return l.slice(1).map(L=>({secid:L.secid,symbol:L.symbol||L.secid,name:L.name&&L.name!==L.secid?L.name:"",scale_mode:v}))}let e=t.config||{},a=e.compares||e.compare||e.overlays_secids;return Array.isArray(a)&&a.length?a:[]}),D=C(()=>{if(t.type==="rebased_compare"){let e=pe.value[0];return e&&e.secid||"0.399300"}return t.config&&t.config.secid||_.value}),O=C(()=>{if(t.type==="rebased_compare"){let e=pe.value[0];return e&&(e.symbol||e.secid)||""}return X.value&&X.value.symbol||t.config&&t.config.symbol||_.value}),ne=C(()=>{if(t.type==="rebased_compare"){let l=pe.value[0],v=l&&l.name||"";return v&&v!==l.secid?v:""}let e=t.config||{},a=c.value.length?"":e.title||"";return X.value&&X.value.name||W.value||e.secidName||e.name||a||""}),ee=C(()=>{let e=t.config||{};return e.scale_mode||e.scaleMode?String(e.scale_mode||e.scaleMode):t.type==="rebased_compare"||c.value.length?"pct":""}),ge=C(()=>{let e=t.config||{};return e.chart_style||e.chartStyle?String(e.chart_style||e.chartStyle):t.type==="rebased_compare"||c.value.length?"line":""}),et=C(()=>{let e=t.config||{};return t.type==="rebased_compare"?Number(te.value)||90:e.range!=null&&e.range!==""?e.range:""}),Gt=C(()=>{let e=t.config||{};if(Array.isArray(e.indicators))return e.indicators;if(t.type==="rebased_compare")return[];if(!!!(e.overlays||e.showMa!=null||e.showBoll!=null||e.showVol!=null||e.showMarkers!=null))return null;let l=e.overlays||{},v=[];return e.showMa!==!1&&l.ma5!==!1&&l.ma!==!1&&v.push({type:"ma",params:{length:5}},{type:"ma",params:{length:20}},{type:"ma",params:{length:60}}),(l.boll||e.showBoll)&&v.push({type:"boll"}),e.showVol!==!1&&l.vol!==!1&&v.push({type:"vol"}),l.macd&&v.push({type:"macd"}),l.rsi&&v.push({type:"rsi"}),v.length?v:[{type:"vol"}]}),je=C(()=>{let e=t.config&&t.config.overlays||{};return{ma5:e.ma5!==!1,ma10:!!e.ma10,ma20:e.ma20!==!1,ma60:!!e.ma60,ema12:!!e.ema12,ema26:!!e.ema26,boll:e.boll!==void 0?!!e.boll:B.value,vol:e.vol!==!1,macd:!!e.macd,rsi:!!e.rsi}}),wt=C(()=>{let e=t.config&&t.config.poolMode||"default";return e==="watchlist"?(t.watchlist||[]).map(a=>a.secid).filter(Boolean).join(","):e==="custom"?Se(t.config&&(t.config.barcodeSymbols||t.config.secids)).map(a=>a.secid).join(","):""});function ie(e){n("update-config",e)}function jt(e){!e||!e.secid||(_.value=e.secid,W.value=e.name||e.symbol||e.secid,ie({secid:_.value,secidName:W.value}))}function Vt(e){Y.value=e,ie({interval:e})}function Yt(){B.value=!B.value,ie({showBoll:B.value,overlays:{...je.value,boll:B.value}})}function Ut(e){let a=!!je.value[e];ie({overlays:{...je.value,[e]:!a}})}function Kt(){clearTimeout(ye),ye=setTimeout(()=>{ie({redline:q.value,redlineLabel:N.value})},360)}function Jt(e){G.value=e,e==="custom"?(h.value.length||(h.value=Se(Ae[0].secids)),ie({group:"custom",secids:h.value.map(a=>a.secid).join(","),customSymbols:h.value.slice()})):ie({group:e,secids:""})}function Zt(e){if(!(!e||!e.secid)&&!h.value.some(a=>a.secid===e.secid)){if(h.value.length>=6){se.info("\u6700\u591A\u540C\u65F6\u5BF9\u6BD4 6 \u53EA\u6807\u7684");return}h.value=[...h.value,{secid:e.secid,name:e.name||e.symbol||e.secid}],G.value="custom",ie({group:"custom",secids:h.value.map(a=>a.secid).join(","),customSymbols:h.value.slice()})}}function Xt(e){if(h.value.length<=2){se.info("\u81F3\u5C11\u4FDD\u7559 2 \u53EA\u5BF9\u6BD4\u6807\u7684");return}let a=h.value.findIndex(v=>v.secid===e);if(a<0)return;let l=h.value[a];h.value=h.value.filter(v=>v.secid!==e),ie({group:"custom",secids:h.value.map(v=>v.secid).join(","),customSymbols:h.value.slice()}),Me({message:`\u5BF9\u6BD4\u6807\u7684\u300C${Ce(l.name||e)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){if(h.value.some(L=>L.secid===l.secid))return;let v=h.value.slice();v.splice(Math.min(a,v.length),0,l),h.value=v,ie({group:"custom",secids:v.map(L=>L.secid).join(","),customSymbols:v.slice()})}})}function Qt(e){j.value=e,ie({preset:e,secid_a:V.value,name_a:r.value,secid_b:y.value,name_b:J.value,op:H.value})}function ea(e){!e||!e.secid||(V.value=e.secid,r.value=e.name||e.symbol||e.secid,j.value="custom",ie({preset:"custom",secid_a:V.value,name_a:r.value,secid_b:y.value,name_b:J.value,op:H.value}))}function ta(e){!e||!e.secid||(y.value=e.secid,J.value=e.name||e.symbol||e.secid,j.value="custom",ie({preset:"custom",secid_a:V.value,name_a:r.value,secid_b:y.value,name_b:J.value,op:H.value}))}function aa(){H.value=H.value==="ratio"?"spread":"ratio",j.value="custom",ie({preset:"custom",secid_a:V.value,name_a:r.value,secid_b:y.value,name_b:J.value,op:H.value})}function ia(e){Z.value=e,ie({range:e})}function sa(e){z.value=e,ie({factor_pack:e})}function la(e){te.value=e,ie({rebasedLimit:e})}function oa(e){u.value=e,ie({corrGroup:e})}function na(e){P.value=e,ie({corrLimit:e})}function ra(e){f.value=e,ie({riskLimit:e})}function ca(){let e=(t.config&&t.config.fitMode)==="raw"?"auto":"raw";ie({fitMode:e})}function da(){let e=At();if(!e){se.info("\u5F53\u524D\u56FE\u8868\u5C1A\u5728\u6E32\u67D3\u4E2D");return}let a=document.createElement("a");a.href=e,a.download=(le.value&&le.value.title||"o2-chart")+".png",a.click()}let xt={divergence_radar:6e5,macro_clock:3e5,style_factor:3e5,corr_matrix:3e5,percentile_barcode:3e5,risk_drawdown:3e5,formula_spread:3e5,ust_spread_dual:18e5,analog_finder:3e5,event_study:3e5,rebased_compare:18e4,pro_kline:6e4},tt=!1;function at(e=!1){let a=t.type;if(a==="pro_kline"||a==="rebased_compare")return"";if(a==="ust_spread_dual"){if(!d||!d.ok||!Array.isArray(d.dates)||!d.dates.length)return null;let l=cfg.showY10!==!1&&!!d.has_y10,v=cfg.zeroLine!==!1,L=cfg.areaFill!==!1,o=R("10Y Yield","10Y\u6536\u76CA\u7387"),S=["10Y-2Y"],A=[{name:"10Y-2Y",type:"line",data:d.s10_2y||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#ef4444"},areaStyle:L?{color:"rgba(239,68,68,0.08)"}:void 0,markLine:v?{silent:!0,symbol:"none",lineStyle:{color:"#94a3b8",type:"dashed",width:1},label:{formatter:"0",fontSize:10},data:[{yAxis:0}]}:void 0}];return d.has_3m&&(S.push("10Y-3M"),A.push({name:"10Y-3M",type:"line",data:d.s10_3m||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#3b82f6"}})),l&&(S.push(o),A.push({name:o,type:"line",yAxisIndex:1,data:d.y10||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:1.4,color:"#94a3b8",type:"dotted"}})),{tooltip:{trigger:"axis"},legend:{data:S,right:12,top:2,itemWidth:14,itemHeight:8,textStyle:{fontSize:10.5}},grid:{containLabel:!0,left:12,right:l?12:16,top:28,bottom:20},xAxis:{type:"category",data:d.dates,axisLabel:{fontSize:10,hideOverlap:!0}},yAxis:l?[{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:g=>(g>0?"+":"")+Number(g).toFixed(1)}},{type:"value",scale:!0,splitLine:{show:!1},axisLabel:{fontSize:10,formatter:g=>Number(g).toFixed(1)+"%"}}]:{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:g=>(g>0?"+":"")+Number(g).toFixed(1)}},series:A}}if(a==="formula_spread")return j.value==="custom"?"/api/market/quant?"+new URLSearchParams({action:"formula",preset:"custom",secid_a:V.value,secid_b:y.value,op:H.value}).toString():"/api/market/quant?action=formula&preset="+encodeURIComponent(j.value);if(a==="percentile_barcode"){let l=wt.value;return l?"/api/market/quant?action=barcode&secids="+encodeURIComponent(l):"/api/market/quant?action=barcode"}if(a==="analog_finder")return"/api/market/quant?action=analog&secid="+encodeURIComponent(_.value);if(a==="event_study")return`/api/market/quant?action=factors&secid=${encodeURIComponent(_.value)}&factor_pack=${encodeURIComponent(z.value)}`;if(a==="divergence_radar"){let l=new URLSearchParams({action:"divergence",sensitivity:ue.value||"standard"});return e===!0&&l.set("force","1"),"/api/market/quant?"+l.toString()}if(a==="macro_clock")return"/api/market/quant?action=macro_regime";if(a==="corr_matrix"){let l=new URLSearchParams({action:"correlation",group:u.value,limit:String(P.value||60)});if(u.value==="watchlist"){let v=(t.watchlist||[]).map(L=>L.secid).filter(Boolean).slice(0,7).join(",");v&&l.set("secids",v)}return"/api/market/quant?"+l.toString()}if(a==="risk_drawdown")return`/api/market/quant?action=risk_metrics&secid=${encodeURIComponent(_.value)}&limit=${f.value||240}`;if(a==="style_factor")return"/api/market/quant?action=style_rotation";if(a==="ust_spread_dual"){let l=new URLSearchParams({action:"ust_spreads",range:Z.value||"2y"});return e===!0&&l.set("force","1"),"/api/market/quant?"+l.toString()}return""}async function ua(e,a,l=18e4){let v=Date.now(),L=tt,o=a||e;if(!L){let A=Le.get(o);if(A&&v-A.ts<l)return A.data;if(Je.has(o))return Je.get(o)}let S=fetch(e).then(A=>A.json()).then(A=>{if(A&&A.ok!==!1){if(Le.size>=80){let g=Le.keys().next().value;g!==void 0&&Le.delete(g)}Le.set(o,{ts:Date.now(),data:A})}return A}).finally(()=>{Je.delete(o)});return L||Je.set(o,S),S}let fa=new Set(["pro_kline","rebased_compare","capital_flow","rotation_quadrant","chokepoint_watch","custom_echarts","market_breadth","commodity_dashboard","rate_spread_watch","intel_catalyst"]),it=at(!1);it&&Le.has(it)&&(X.value=Le.get(it).data);async function ze(e=!1){let a=t.type;if(fa.has(a))return;let l=e===!0,v=at(!1),L=at(l);if(!L)return;let o=xt[a]||18e4,S=Le.get(v);if(S&&S.data&&(X.value=S.data,!l&&Date.now()-S.ts<o)){E.value=!1;return}E.value=!0,tt=l;try{let A=await ua(L,v,o);A&&(X.value=A)}catch{}finally{tt=!1,E.value=!1}}let De=0,st=0;$e(()=>{if(ze(!1),t.type==="divergence_radar"||t.type==="macro_clock"){let e=xt[t.type]||3e5;st=setInterval(()=>{typeof document<"u"&&document.hidden||s.value&&s.value.offsetParent===null||ze(!1)},e)}s.value&&typeof ResizeObserver<"u"&&(F=new ResizeObserver(e=>{let a=e[0]&&e[0].contentRect;if(!a||a.width<=0||a.height<=0)return;let l=Math.round(a.width),v=Math.round(a.height);l===i.value&&v===I.value||(De&&cancelAnimationFrame(De),De=requestAnimationFrame(()=>{De=0,i.value=l,I.value=v}))}),F.observe(s.value))}),Pe(()=>{clearTimeout(ye),st&&clearInterval(st),De&&cancelAnimationFrame(De),F&&F.disconnect()});let pa=C(()=>(G.value==="custom"?h.value.map(e=>e.secid).join(","):G.value)+":"+te.value),ma=C(()=>u.value+":"+P.value+":"+(u.value==="watchlist"?(t.watchlist||[]).map(e=>e.secid).join(","):""));we(()=>[t.type,_.value,Y.value,U.value,pa.value,j.value,V.value,y.value,H.value,z.value,wt.value,ma.value,f.value,ue.value,Z.value],ze),we(()=>{let e=t.config;return e?[e.secid,e.secidName,e.interval,e.limit,e.rebasedLimit,e.overlays&&e.overlays.boll,e.showBoll,e.preset,e.secid_a,e.name_a,e.secid_b,e.name_b,e.op,e.factor_pack,e.corrGroup,e.corrLimit,e.riskLimit,e.styleView,e.sensitivity,e.defaultFilter,e.chokeMode,e.catalystFilter,e.range,e.redline,e.redlineLabel,e.group,e.customSymbols,e.secids].join("|"):""},()=>{let e=t.config;if(e){if(e.secid&&e.secid!==_.value&&(_.value=e.secid),e.secidName!==void 0&&e.secidName!==W.value&&(W.value=e.secidName),e.interval&&e.interval!==Y.value&&(Y.value=e.interval),e.limit&&Number(e.limit)!==U.value&&(U.value=Number(e.limit)),e.rebasedLimit&&Number(e.rebasedLimit)!==te.value&&(te.value=Number(e.rebasedLimit)),e.overlays&&e.overlays.boll!==void 0&&e.overlays.boll!==B.value?B.value=!!e.overlays.boll:e.showBoll!==void 0&&e.showBoll!==B.value&&(B.value=e.showBoll),e.preset&&e.preset!==j.value&&(j.value=e.preset),e.secid_a&&e.secid_a!==V.value&&(V.value=e.secid_a),e.name_a!==void 0&&e.name_a!==r.value&&(r.value=e.name_a),e.secid_b&&e.secid_b!==y.value&&(y.value=e.secid_b),e.name_b!==void 0&&e.name_b!==J.value&&(J.value=e.name_b),e.op&&e.op!==H.value&&(H.value=e.op),e.factor_pack&&e.factor_pack!==z.value&&(z.value=e.factor_pack),e.corrGroup&&e.corrGroup!==u.value&&(u.value=e.corrGroup),e.corrLimit&&Number(e.corrLimit)!==P.value&&(P.value=Number(e.corrLimit)),e.riskLimit&&Number(e.riskLimit)!==f.value&&(f.value=Number(e.riskLimit)),e.styleView&&e.styleView!==m.value&&(m.value=e.styleView),e.sensitivity&&e.sensitivity!==ue.value&&(ue.value=e.sensitivity),e.defaultFilter&&e.defaultFilter!==K.value&&(K.value=e.defaultFilter),e.chokeMode&&e.chokeMode!==k.value&&(k.value=e.chokeMode),e.catalystFilter&&e.catalystFilter!==w.value&&(w.value=e.catalystFilter),e.range&&e.range!==Z.value&&(Z.value=e.range),e.redline!==void 0&&e.redline!==q.value&&(q.value=e.redline),e.redlineLabel&&e.redlineLabel!==N.value&&(N.value=e.redlineLabel),e.group&&e.group!==G.value&&(G.value=e.group,e.group==="custom"&&!h.value.length)){let a=Ae.find(l=>l.id==="global_idx")||Ae[0];h.value=Se(a.secids)}if(e.customSymbols||e.secids){let a=Se(e.customSymbols||e.secids);a.length&&a.map(l=>l.secid).join(",")!==h.value.map(l=>l.secid).join(",")&&(h.value=a)}}});let le=C(()=>{let e=t.config&&t.config.customWidgetId;return e&&(t.customWidgets||[]).find(a=>a.id===e)||null}),Ve=ct(null),Ye=x(0),Oe=x(""),Ue=x(!1),Te=0,xe=C(()=>t.config&&t.config.code||le.value&&le.value.spec&&le.value.spec.code||""),va=C(()=>t.config&&t.config.params||le.value&&le.value.spec&&le.value.spec.params||{}),Ke=C(()=>t.config&&t.config.refreshPolicy||le.value&&le.value.spec&&le.value.spec.refreshPolicy||(xe.value?"daily":"manual")),kt=C(()=>{let e=Number(t.config&&t.config.lastRunAt||0),a=Number(le.value&&le.value.spec&&le.value.spec.lastRunAt||0);return Math.max(Ye.value||0,e,a)}),ha=C(()=>Oe.value||t.config&&t.config.lastError||le.value&&le.value.spec&&le.value.spec.lastError||""),ba=C(()=>xe.value?Ot(kt.value):"");async function lt(e=!1){if(!(t.type!=="custom_echarts"||!xe.value||Ue.value)){Ue.value=!0,Oe.value="";try{let a=await fetch("/api/widgets/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:t.config&&t.config.customWidgetId||"",code:xe.value,params:va.value||{},refreshPolicy:Ke.value})}).then(l=>l.json());if(a&&a.ok&&a.option)Ve.value=a.option,Ye.value=Number(a.lastRunAt)||Math.floor(Date.now()/1e3),Oe.value="",ie({option:a.option,lastRunAt:Ye.value,lastError:""}),e&&se.success(`\u6570\u636E\u5DF2\u5237\u65B0\uFF08${a.elapsedMs||0}ms\uFF09`);else{let l=a&&a.error||"\u6570\u636E\u5237\u65B0\u5931\u8D25";Oe.value=l,e&&se.error(l)}}catch(a){Oe.value=String(a),e&&se.error("\u6570\u636E\u5237\u65B0\u5931\u8D25\uFF1A"+String(a))}finally{Ue.value=!1}}}let ot=Mt();function nt(){if(t.type!=="custom_echarts"||!xe.value||typeof document<"u"&&document.visibilityState==="hidden")return;let e=ot&&ot.proxy&&ot.proxy.$el;e&&e.nodeType===1&&e.offsetParent===null||Ft(Ke.value,kt.value)&&lt(!1)}function St(){if(Te&&(clearInterval(Te),Te=0),t.type!=="custom_echarts"||!xe.value)return;let e=Ke.value;if(!e||e==="manual")return;Te=setInterval(nt,e==="1m"?15e3:e==="5m"?3e4:6e4)}function _t(){typeof document<"u"&&document.visibilityState==="visible"&&nt()}we([xe,Ke],()=>{St()}),$e(()=>{t.type==="custom_echarts"&&xe.value&&(nt(),St()),typeof document<"u"&&document.addEventListener("visibilitychange",_t)}),Pe(()=>{Te&&clearInterval(Te),typeof document<"u"&&document.removeEventListener("visibilitychange",_t)});let ya=C(()=>t.config&&t.config.description||le.value&&le.value.description||""),ga=C(()=>{let e=(X.value&&X.value.items||[]).slice();T.value==="hot"?e=e.filter(l=>l.percentile>=75):T.value==="ice"&&(e=e.filter(l=>l.percentile<=25));let a=t.config&&t.config.sortOrder||"desc";return e.sort((l,v)=>a==="asc"?l.percentile-v.percentile:v.percentile-l.percentile),e}),wa=C(()=>{let e=X.value;if(t.type!=="pro_kline"||!e||!Array.isArray(e.bars)||!e.bars.length)return null;let a=e.indicators&&e.indicators.rsi14||[],l=a.length?Number(a[a.length-1].value):null,v="\u4E2D\u6027",L="info";return l!=null&&(l>=70?(v=`RSI ${l.toFixed(0)} \u8D85\u4E70`,L="high"):l<=30?(v=`RSI ${l.toFixed(0)} \u8D85\u5356`,L="ok"):(v=`RSI ${l.toFixed(0)}`,L="info")),{price:e.price,pct:e.pct,state:v,stateCls:L}}),xa=C(()=>$t({...t.config||{},redline:q.value,redlineLabel:N.value})),ka=C(()=>{let e=X.value;if(t.type!=="rebased_compare"||!e||!Array.isArray(e.series)||!e.series.length)return null;let a=e.series.slice().sort((L,o)=>(o.latest_pct||0)-(L.latest_pct||0)),l=a[0],v=a[a.length-1];return{leader:l,laggard:v,spread:Number(((l.latest_pct||0)-(v.latest_pct||0)).toFixed(1))}}),Sa=C(()=>{let e=X.value;if(t.type!=="analog_finder"||!e||!Array.isArray(e.analogs)||!e.analogs.length)return null;let a=e.analogs.map(L=>Number(L.forward_20d_pct)||0),l=a.reduce((L,o)=>L+o,0)/a.length,v=a.filter(L=>L>0).length;return{avg:Number(l.toFixed(2)),upCnt:v,total:a.length,top:e.analogs[0]}}),_a=C(()=>{let e=t.sectors||[];if(!e.length)return null;let a=0,l=0;for(let v of e){let L=(Number(v.net_inflow)||0)/1e8;L>=0?a+=L:l+=L}return{net:Number((a+l).toFixed(1)),pos:Number(a.toFixed(1)),neg:Number(l.toFixed(1))}}),La=C(()=>{let e=t.sectors||[],a={lead:0,lurk:0,trap:0,weak:0};for(let l of e){let v=Number(l.pct)||0,L=Number(l.net_inflow)||0;v>=0&&L>=0?a.lead++:v<0&&L>=0?a.lurk++:v>=0&&L<0?a.trap++:a.weak++}return a}),Aa=C(()=>{let e=X.value;if(!e||!e.ok||e.risk_score===void 0||e.risk_score===null)return null;let a=e.turbulence||{},l=e.absorption||{};return{score:Number(e.risk_score),regime:e.regime||"\u5E73\u9759\u5E38\u6001",regimeLevel:e.regime_level||"ok",turbPct:a.ok?Math.round(Number(a.pct||0)):null,turbVal:a.ok?Number(a.value_5d||0).toFixed(2):"",arPct:l.ok?Math.round(Number(l.ar_pct||0)):null,arShift:l.ok?Number(l.shift_z||0):0,asOf:e.as_of||"",sectorStale:!!e.sector_stale,showMeter:!(t.config&&t.config.showMeter===!1)}}),Ca=C(()=>{let e=X.value&&X.value.alerts||[];return K.value==="all"?e:K.value==="struct"?e.filter(a=>a.layer==="struct"||/宏观|跨资产|结构/.test(a.tag||"")):K.value==="intraday"?e.filter(a=>a.layer==="intraday"):K.value==="warn"?e.filter(a=>a.level==="high"||a.level==="warn"||/诱多|背离/.test(a.tag||"")):e}),Ma=C(()=>(X.value&&X.value.alerts||[]).filter(a=>a.level==="high"||a.level==="warn").length),Lt=C(()=>{let e=Re.isCn,a=t.sectors||[],l=a.filter(me=>(Number(me.pct)||0)>0).length,v=a.filter(me=>(Number(me.pct)||0)<0).length,L=a.length-l-v,o=Math.max(1,a.length),S=Math.round(l/o*100),A=a.filter(me=>(Number(me.net_inflow)||0)>0).length,g=a.length?Number((a.reduce((me,Ea)=>me+(Number(Ea.pct)||0),0)/a.length).toFixed(2)):0,$=a.map(me=>Number(me.pct)||0),M=$.length?Math.max(...$):0,Q=$.length?Math.min(...$):0,oe=[{lbl:"<-2%",cnt:0,col:e?"#047857":"#b91c1c"},{lbl:"-2~-1",cnt:0,col:e?"#10b981":"#ef4444"},{lbl:"-1~0",cnt:0,col:e?"#34d399":"#f87171"},{lbl:"0~1",cnt:0,col:e?"#fb7185":"#34d399"},{lbl:"1~2",cnt:0,col:e?"#e11d48":"#10b981"},{lbl:">2%",cnt:0,col:e?"#be123c":"#059669"}];for(let me of $)me<-2?oe[0].cnt++:me<-1?oe[1].cnt++:me<0?oe[2].cnt++:me<1?oe[3].cnt++:me<2?oe[4].cnt++:oe[5].cnt++;let Ee=R("Balanced","\u5747\u8861\u9707\u8361"),Be="#007aff";return S>=75?(Ee=R("Broad Rally","\u666E\u6DA8\u8FC7\u70ED"),Be=Re.upHex):S>=58?(Ee=R("Bull-Led","\u591A\u5934\u4E3B\u5BFC"),Be=Re.upHex):S<=20?(Ee=R("Oversold","\u60C5\u7EEA\u51B0\u70B9"),Be=Re.downHex):S<=40&&(Ee=R("Defensive","\u5F31\u52BF\u9632\u5FA1"),Be="#f59e0b"),{total:a.length,up:l,down:v,flat:L,upPct:S,inflowUp:A,avgPct:g,dispersion:Number((M-Q).toFixed(2)),buckets:oe,temp:Ee,tempColor:Be}}),Ra=C(()=>{let e=t.overview&&t.overview.panels||[],a=o=>e.find(S=>S.id===o)?.items||[],l=a("commodities").map(o=>({...o,grp:/金|银/.test(o.name||"")?R("Precious","\u8D35\u91D1\u5C5E"):/油|气/.test(o.name||"")?R("Energy","\u80FD\u6E90"):R("Metals","\u5DE5\u4E1A")})),v=a("forex").filter(o=>/美元|人民币|日元/.test(o.name||"")||/UDI|USDCNH/.test(o.secid||"")).slice(0,2).map(o=>({...o,grp:R("FX","\u6C47\u7387")})),L=a("cn_logistics").filter(o=>/海控|顺丰|招轮|港/.test(o.name||"")).slice(0,2).map(o=>({...o,grp:R("Shipping","\u822A\u8FD0\u7269\u6D41")}));return[...l,...L,...v]}),Na=C(()=>{let e=t.macro&&t.macro.treasury&&t.macro.treasury.rates||[],a=ae=>{let _e=e.find(Fe=>ae.test(String(Fe.label||"")+" "+String(Fe.tenor||"")));return _e&&_e.rate!=null?Number(_e.rate):null},l=a(/10[\s-]?Year|10Y/i),v=a(/2[\s-]?Year|2Y/i),L=a(/3[\s-]?Month|3M|1[\s-]?Month/i),o=a(/30[\s-]?Year|30Y/i),S=l!=null&&v!=null?Math.round((l-v)*100):null,A=l!=null&&L!=null?Math.round((l-L)*100):null,g=R("No Spread","\u6682\u65E0\u5229\u5DEE"),$="info";S!=null&&(S<0?(g=R("Inverted","\u66F2\u7EBF\u5012\u6302"),$="high"):S<25?(g=R("Flat","\u66F2\u7EBF\u5E73\u5766"),$="warn"):(g=R("Steep","\u6B63\u5E38\u9661\u5CED"),$="ok"));let M=t.overview&&t.overview.panels||[],Q=(M.find(ae=>ae.id==="forex")?.items||[]).slice(0,4),fe=(M.find(ae=>ae.id==="etf_bonds")?.items||[]).filter(ae=>/债|TLT|国债/.test((ae.name||"")+(ae.symbol||""))).slice(0,3);return{r10:l,r2:v,r3m:L,r30:o,s10_2:S,s10_3m:A,curveState:g,curveCls:$,fxItems:Q,bondItems:fe}}),Da=C(()=>{let e=(t.newsItems||[]).slice(),a=e;w.value==="bullish"?a=e.filter(o=>o.sentiment==="bullish"):w.value==="bearish"?a=e.filter(o=>o.sentiment==="bearish"):w.value==="high"&&(a=e.filter(o=>(Number(o.impact_score)||0)>=65||o.sentiment!=="neutral")),a.sort((o,S)=>(Number(S.impact_score)||0)-(Number(o.impact_score)||0)||(Number(S.published_at)||0)-(Number(o.published_at)||0));let l=e.filter(o=>o.sentiment==="bullish").length,v=e.filter(o=>o.sentiment==="bearish").length,L=Math.max(1,l+v);return{rows:a.slice(0,Number(t.config?.limit)||14),bull:l,bear:v,bullPct:Math.round(l/L*100)}}),Ta=C(()=>{let e=t.type,a=X.value,l=t.config||{},v=Re.upHex,L=Re.downHex;if(e==="custom_echarts"){let o=le.value,S=o&&o.spec&&o.spec.option,A=l&&l.option,g=Number(o&&o.spec&&o.spec.lastRunAt||0),$=Number(l&&l.lastRunAt||0),M=Number(Ye.value||0);return Ve.value&&M>=g&&M>=$?Ve.value:S&&g>=$?S:A||S||Ve.value||null}if(e==="pro_kline"||e==="rebased_compare")return null;if(e==="ust_spread_dual"){if(!a||!a.ok||!Array.isArray(a.dates)||!a.dates.length)return null;let o=l.showY10!==!1&&!!a.has_y10,S=l.zeroLine!==!1,A=l.areaFill!==!1,g=R("10Y Yield","10Y\u6536\u76CA\u7387"),$=["10Y-2Y"],M=[{name:"10Y-2Y",type:"line",data:a.s10_2y||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#ef4444"},areaStyle:A?{color:"rgba(239,68,68,0.08)"}:void 0,markLine:S?{silent:!0,symbol:"none",lineStyle:{color:"#94a3b8",type:"dashed",width:1},label:{formatter:"0",fontSize:10},data:[{yAxis:0}]}:void 0}];return a.has_3m&&($.push("10Y-3M"),M.push({name:"10Y-3M",type:"line",data:a.s10_3m||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:2,color:"#3b82f6"}})),o&&($.push(g),M.push({name:g,type:"line",yAxisIndex:1,data:a.y10||[],showSymbol:!1,connectNulls:!0,lineStyle:{width:1.4,color:"#94a3b8",type:"dotted"}})),{tooltip:{trigger:"axis"},legend:{data:$,right:12,top:2,itemWidth:14,itemHeight:8,textStyle:{fontSize:10.5}},grid:{containLabel:!0,left:12,right:o?12:16,top:28,bottom:20},xAxis:{type:"category",data:a.dates,axisLabel:{fontSize:10,hideOverlap:!0}},yAxis:o?[{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:Q=>(Q>0?"+":"")+Number(Q).toFixed(1)}},{type:"value",scale:!0,splitLine:{show:!1},axisLabel:{fontSize:10,formatter:Q=>Number(Q).toFixed(1)+"%"}}]:{type:"value",scale:!0,axisLabel:{fontSize:10,formatter:Q=>(Q>0?"+":"")+Number(Q).toFixed(1)}},series:M}}if(e==="formula_spread"){if(!a||!a.ok||!Array.isArray(a.values)||!a.values.length)return null;let o=t.theme==="dark",S=o?"#5a89d1":"#4273bd",A=j.value==="custom"?`${r.value||V.value} ${H.value==="ratio"?"/":"-"} ${J.value||y.value}`:a.title,g=[];return l.showSigma2!==!1&&g.push({yAxis:a.up2,lineStyle:{color:"rgba(220,38,38,0.55)",type:"dashed",width:1},label:{formatter:"+2\u03C3",color:o?"#f87171":"#dc2626",fontSize:9.5,distance:3}},{yAxis:a.dn2,lineStyle:{color:"rgba(22,163,74,0.55)",type:"dashed",width:1},label:{formatter:"-2\u03C3",color:o?"#4ade80":"#16a34a",fontSize:9.5,distance:3}}),l.showSigma1!==!1&&g.push({yAxis:a.up1,lineStyle:{color:"rgba(217,119,6,0.45)",type:"dotted",width:1},label:{formatter:"+1\u03C3",color:o?"#fbbf24":"#d97706",fontSize:9.5,distance:3}},{yAxis:a.dn1,lineStyle:{color:o?"rgba(90,137,209,0.45)":"rgba(66,115,189,0.45)",type:"dotted",width:1},label:{formatter:"-1\u03C3",color:S,fontSize:9.5,distance:3}}),l.showMean!==!1&&g.push({yAxis:a.mean,lineStyle:{color:o?"rgba(255,255,255,0.22)":"rgba(15,23,42,0.22)",type:"dashed",width:1},label:{formatter:R("Mean","\u5747\u503C"),color:"#8e8e93",fontSize:9.5,distance:3}}),{grid:{left:10,right:44,top:16,bottom:18,containLabel:!0},xAxis:{type:"category",data:a.dates,axisLabel:{hideOverlap:!0,fontSize:10}},yAxis:{type:"value",scale:!0,axisLabel:{formatter:ei,fontSize:10}},series:[{name:A,type:"line",smooth:!0,showSymbol:!1,data:a.values,lineStyle:{width:2.1,color:S},itemStyle:{color:S},areaStyle:l.areaFill!==!1?{color:{type:"linear",x:0,y:0,x2:0,y2:1,colorStops:[{offset:0,color:o?"rgba(90,137,209,0.18)":"rgba(66,115,189,0.14)"},{offset:1,color:o?"rgba(90,137,209,0.00)":"rgba(66,115,189,0.00)"}]}}:void 0,markLine:g.length?{symbol:"none",silent:!0,data:g}:void 0}]}}if(e==="capital_flow"){let o=(t.sectors||[]).slice();if(!o.length)return null;o.sort((M,Q)=>(Number(Q.net_inflow)||0)-(Number(M.net_inflow)||0));let A=Number(l.topN)||0||(I.value<210?4:I.value<265?5:7),g=l.flowMode||"both",$=g==="in"?o.slice(0,A).reverse():g==="out"?o.slice(-A):[...o.slice(-A),...o.slice(0,A)];return{tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:8,right:18,top:10,bottom:20,containLabel:!0},xAxis:{type:"value",axisLabel:{formatter:he.value?"{value}B":"{value}\u4EBF",hideOverlap:!0}},yAxis:{type:"category",data:$.map(M=>he.value?ke(M.name):M.name),axisLabel:{interval:0,fontSize:10,formatter:M=>String(M).length>(he.value?12:6)?String(M).slice(0,he.value?12:6)+"\u2026":M}},series:[{name:R("Net Flow","\u4E3B\u529B\u51C0\u6D41\u5165"),type:"bar",barMaxWidth:14,data:$.map(M=>{let Q=Number(((Number(M.net_inflow)||0)/1e8).toFixed(2));return{value:Q,itemStyle:{color:Q>=0?v:L,borderRadius:Q>=0?[0,3,3,0]:[3,0,0,3]}}})}]}}if(e==="rotation_quadrant"){let o=t.sectors||[];if(!o.length)return null;let S=o.map(M=>{let Q=Number(M.pct)||0,fe=Number(((Number(M.net_inflow)||0)/1e8).toFixed(2)),ae=Math.max(1,Number(M.mkt_cap)||1);return{name:he.value?ke(M.name):M.name,value:[Q,fe,ae],itemStyle:{color:Q>=0&&fe>=0?v:Q<0&&fe>=0?"#007aff":Q>=0&&fe<0?"#f59e0b":L,opacity:.85}}}),A=S.map(M=>M.value[2]),g=Math.max(...A,1),$=t.theme==="dark"?"rgba(148,163,184,0.34)":"rgba(71,85,105,0.38)";return{tooltip:{trigger:"item",formatter:M=>he.value?`<b>${M.data.name}</b><br/>Chg: ${M.data.value[0]>=0?"+":""}${M.data.value[0]}%<br/>Net Flow: ${M.data.value[1]>=0?"+":""}${M.data.value[1]}00M`:`<b>${M.data.name}</b><br/>\u6DA8\u8DCC\u5E45: ${M.data.value[0]>=0?"+":""}${M.data.value[0]}%<br/>\u4E3B\u529B\u51C0\u6D41: ${M.data.value[1]>=0?"+":""}${M.data.value[1]}\u4EBF`},graphic:i.value>=280?[{type:"text",right:20,top:24,silent:!0,style:{text:R("Leaders","\u9886\u6DA8\u4E3B\u7EBF"),fill:v,opacity:.55,font:"600 10px sans-serif"}},{type:"text",left:54,top:24,silent:!0,style:{text:R("Accumulating","\u5DE6\u4FA7\u6F5C\u4F0F"),fill:"#007aff",opacity:.55,font:"600 10px sans-serif"}},{type:"text",right:20,bottom:34,silent:!0,style:{text:R("Divergence","\u91CF\u4EF7\u80CC\u79BB"),fill:"#f59e0b",opacity:.55,font:"600 10px sans-serif"}},{type:"text",left:54,bottom:34,silent:!0,style:{text:R("Laggards","\u5F31\u52BF\u51FA\u6E05"),fill:$,font:"600 10px sans-serif"}}]:void 0,grid:{left:10,right:16,top:22,bottom:28,containLabel:!0},xAxis:{type:"value",name:i.value>=300?R("Chg%","\u6DA8\u8DCC%"):"",nameLocation:"middle",nameGap:18,splitLine:{show:!0},axisLabel:{formatter:"{value}%",hideOverlap:!0}},yAxis:{type:"value",name:i.value>=300?R("Flow (100M)","\u51C0\u6D41 \u4EBF"):"",nameGap:6,splitLine:{show:!0}},series:[{type:"scatter",data:S,symbolSize:M=>Math.max(8,Math.min(24,Math.sqrt(M[2]/g)*22)),label:{show:l.showLabels!==!1&&i.value>=260,formatter:M=>M.data.name,position:"top",fontSize:9.5,color:t.theme==="dark"?"#cbd5e1":"#334155"},labelLayout:l.hideOverlap!==!1?{hideOverlap:!0}:void 0,markLine:l.showAxes!==!1?{silent:!0,symbol:"none",lineStyle:{color:"#64748b",type:"dashed"},data:[{xAxis:0},{yAxis:0}]}:void 0}]}}if(e==="chokepoint_watch"){let o=(t.chokepoints||[]).slice();if(!o.length)return null;k.value==="total"&&o.sort((g,$)=>(Number(g.n_total)||0)-(Number($.n_total)||0));let S=o.map(g=>String(g.portname||"").replace(" Strait","").replace(" Canal",""));return i.value<380||k.value==="total"?{legend:{show:k.value!=="total",type:"scroll",top:2,left:6,right:6},tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:8,right:16,top:k.value!=="total"?26:10,bottom:16,containLabel:!0},xAxis:{type:"value",axisLabel:{hideOverlap:!0}},yAxis:{type:"category",data:S,axisLabel:{interval:0,fontSize:9.5,formatter:g=>String(g).length>9?String(g).slice(0,9)+"\u2026":g}},series:k.value==="total"?[{name:R("Daily Vessels","\u65E5\u901A\u884C\u603B\u8258\u6B21"),type:"bar",barMaxWidth:14,data:o.map(g=>Number(g.n_total)||0),itemStyle:{color:"#007aff",borderRadius:[0,3,3,0]}}]:[{name:R("Container","\u96C6\u88C5\u7BB1\u8239"),type:"bar",stack:"ship",barMaxWidth:14,data:o.map(g=>Number(g.n_container)||0),itemStyle:{color:"#007aff"}},{name:R("Tanker","\u6CB9\u8F6E"),type:"bar",stack:"ship",barMaxWidth:14,data:o.map(g=>Number(g.n_tanker)||0),itemStyle:{color:"#f59e0b",borderRadius:[0,3,3,0]}}]}:{legend:{type:"scroll",top:2,left:6,right:6},tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:10,right:14,top:28,bottom:8,containLabel:!0},xAxis:{type:"category",data:S,axisLabel:{rotate:20,interval:0,fontSize:9.5}},yAxis:{type:"value",name:R("Vessels","\u8258\u6B21"),nameGap:6},series:[{name:R("Container","\u96C6\u88C5\u7BB1\u8239"),type:"bar",data:o.map(g=>Number(g.n_container)||0),itemStyle:{color:"#007aff",borderRadius:[3,3,0,0]}},{name:R("Tanker","\u6CB9\u8F6E"),type:"bar",data:o.map(g=>Number(g.n_tanker)||0),itemStyle:{color:"#f59e0b",borderRadius:[3,3,0,0]}}]}}if(e==="analog_finder"){if(!a||!a.ok||!Array.isArray(a.labels))return null;let o=["#60a5fa","#34d399","#fbbf24"],S=Math.max(1,Math.min(3,Number(l.topN)||3)),A=[{name:`${he.value?ke(a.name):a.name} ${R("Current","\u5F53\u524D\u8D70\u52BF")}`,type:"line",data:a.current,showSymbol:!1,lineStyle:{width:2.6,color:t.theme==="dark"?"#f8fafc":"#0f172a"},markLine:l.showDivider!==!1?{symbol:"none",silent:!0,data:[{xAxis:a.labels[a.window-1],lineStyle:{color:"#94a3b8",type:"dashed"},label:{formatter:R("Now","\u5F53\u524D"),fontSize:9.5,position:"insideEndTop"}}]}:void 0}];if(l.showAvg!==!1&&A.push({name:R("Mean Projection","\u5747\u503C\u63A8\u6F14"),type:"line",data:a.avg_projection,showSymbol:!1,lineStyle:{width:2.2,type:"dashed",color:"#007aff"}}),l.showSamples!==!1)for(let[g,$]of(a.analogs||[]).slice(0,S).entries())A.push({name:`${$.period.slice(0,7)} \xB7 ${$.similarity}%`,type:"line",data:$.path,showSymbol:!1,lineStyle:{width:1.2,type:"dotted",color:o[g%o.length],opacity:.72}});return{legend:{type:"scroll",top:2,left:6,right:6,textStyle:{fontSize:9.5}},grid:{left:10,right:14,top:30,bottom:20,containLabel:!0},xAxis:{type:"category",data:a.labels,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",axisLabel:{formatter:"{value}%"}},series:A}}if(e==="event_study"){if(!a||!a.ok||!Array.isArray(a.labels))return null;let o=a.labels.map(g=>String(g).replace(/[\(（].*?[\)）]/g,"")),S=[];l.showTriggerLine!==!1&&S.push({xAxis:"T0",lineStyle:{color:"#f59e0b",type:"dashed"},label:{formatter:R("Trigger","\u89E6\u53D1"),fontSize:9.5,position:"insideEndTop"}}),l.showZeroLine!==!1&&S.push({yAxis:0,lineStyle:{color:"#64748b",type:"dotted"}});let A=[{name:R("Avg Cum Return","\u5E73\u5747\u7D2F\u8BA1\u6536\u76CA"),type:"line",data:a.mean_curve,showSymbol:!1,lineStyle:{width:2.4,color:"#007aff"},areaStyle:{color:"rgba(0,122,255,0.11)"},markLine:S.length?{symbol:"none",silent:!0,data:S}:void 0}];return l.showBand!==!1&&(A.unshift({name:R("75th Pct","75%\u5206\u4F4D"),type:"line",data:a.p75_curve,showSymbol:!1,lineStyle:{width:1,type:"dashed",color:v}}),A.push({name:R("25th Pct","25%\u5206\u4F4D"),type:"line",data:a.p25_curve,showSymbol:!1,lineStyle:{width:1,type:"dashed",color:L}})),{legend:{type:"scroll",top:2,left:6,right:6,textStyle:{fontSize:10}},grid:{left:10,right:14,top:30,bottom:20,containLabel:!0},xAxis:{type:"category",data:o,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",axisLabel:{formatter:"{value}%"}},series:A}}if(e==="corr_matrix"){if(!a||!a.ok||!Array.isArray(a.names)||!Array.isArray(a.matrix))return null;let o=a.names.map(g=>he.value?ke(g):g),S=o.map(g=>String(g).replace("COMEX ","").replace("COMEX","").replace("\u5E03\u4F26\u7279","").slice(0,i.value<340?he.value?6:4:he.value?8:6)),A=t.theme==="dark";return{tooltip:{trigger:"item",formatter:g=>{let $=g.data;return`<b>${o[$[0]]} \xD7 ${o[$[1]]}</b><br/>${R("Corr r","\u76F8\u5173\u7CFB\u6570 r")} = <b>${$[2]}</b>`}},grid:{left:6,right:10,top:8,bottom:8,containLabel:!0},xAxis:{type:"category",data:S,splitArea:{show:!1},axisLabel:{interval:0,rotate:i.value<380?28:0,fontSize:9.5}},yAxis:{type:"category",data:S,splitArea:{show:!1},axisLabel:{interval:0,fontSize:9.5}},visualMap:{show:!1,min:-1,max:1,inRange:{color:A?["#1d4ed8","#2563eb","#1e293b","#b45309","#dc2626"]:["#2563eb","#60a5fa","#f1f5f9","#f59e0b","#dc2626"]}},series:[{type:"heatmap",data:a.matrix,label:{show:i.value>=250&&I.value>=165,fontSize:i.value<340?8.5:10,color:A?"#f8fafc":"#0f172a",formatter:g=>Number(g.data[2]).toFixed(2)},itemStyle:{borderColor:A?"#0b0f17":"#ffffff",borderWidth:1.5,borderRadius:3}}]}}if(e==="risk_drawdown")return!a||!a.ok||!Array.isArray(a.drawdown_curve)||!a.drawdown_curve.length?null:{tooltip:{trigger:"axis",valueFormatter:o=>o==null?"-":`${o}%`},grid:{left:8,right:14,top:14,bottom:18,containLabel:!0},xAxis:{type:"category",data:a.dates,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",max:0,axisLabel:{formatter:"{value}%"}},series:[{name:R("Drawdown","\u6C34\u4E0B\u56DE\u64A4"),type:"line",smooth:!0,showSymbol:!1,data:a.drawdown_curve,lineStyle:{width:1.8,color:L},areaStyle:{color:L+"26"},markLine:{symbol:"none",silent:!0,data:[{yAxis:a.max_drawdown,lineStyle:{color:L,type:"dashed"},label:{formatter:`${R("Max DD","\u6700\u5927\u56DE\u64A4")} ${a.max_drawdown}%`,position:"insideEndBottom",fontSize:9.5,color:L}}]}}]};if(e==="market_breadth"){let o=Lt.value;return o.total?{tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{left:8,right:10,top:14,bottom:18,containLabel:!0},xAxis:{type:"category",data:o.buckets.map(S=>S.lbl),axisLabel:{interval:0,fontSize:9.5}},yAxis:{type:"value",minInterval:1,splitNumber:3},series:[{name:R("Sectors","\u884C\u4E1A\u6570"),type:"bar",barMaxWidth:26,data:o.buckets.map(S=>({value:S.cnt,itemStyle:{color:S.col,borderRadius:[3,3,0,0]}})),label:{show:!0,position:"top",fontSize:9.5,formatter:S=>S.value>0?S.value:""}}]}:null}if(e==="style_factor"){if(!a||!a.ok||!Array.isArray(a.items)||!a.items.length||m.value==="rank")return null;let o=t.theme==="dark",S=o?"#8f8f96":"#66666d",A=o?"#ededed":"#171717",g=o?"rgba(237,237,237,0.08)":"rgba(23,23,23,0.08)",$=o?"rgba(237,237,237,0.22)":"rgba(23,23,23,0.20)",M=o?"#5a89d1":"#4273bd",Q=o?"#4cc38a":"#0f9d58",fe=o?"rgba(161,161,170,0.55)":"rgba(113,113,122,0.50)",ae=a.items;if(m.value==="radar"){let be=ae.flatMap(oe=>[oe.r5,oe.r20,oe.r60]),We=Math.max(6,Math.ceil(Math.max(...be.map(oe=>Math.abs(Number(oe)||0)))/4)*4);return{legend:{bottom:4,left:"center",itemWidth:12,itemHeight:3,itemGap:16,icon:"roundRect",textStyle:{fontSize:11,color:S},data:[R("20D Trend","20D \u4E3B\u8D8B\u52BF"),R("5D Impulse","5D \u77ED\u671F\u52A8\u80FD"),R("60D Base","60D \u4E2D\u671F\u57FA\u51C6")]},tooltip:{trigger:"item",backgroundColor:o?"rgba(25,25,27,0.96)":"rgba(255,255,255,0.96)",borderColor:o?"rgba(237,237,237,0.12)":"rgba(23,23,23,0.10)",borderWidth:1,textStyle:{fontSize:11.5,color:A,fontFamily:'"SF Mono", "JetBrains Mono", Consolas, "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif'}},radar:{shape:"circle",center:["50%","47%"],radius:I.value<220?"54%":"65%",splitNumber:4,indicator:ae.map(oe=>({name:he.value?ke(oe.style):oe.style,min:-We,max:We})),axisName:{color:A,fontSize:11,fontWeight:500,padding:[2,4]},axisNameGap:10,splitLine:{lineStyle:{color:[g,$,g,g],width:[1,1.1,1,1]}},axisLine:{lineStyle:{color:g,width:1}},splitArea:{show:!1}},series:[{type:"radar",symbol:"circle",symbolSize:4,data:[{name:R("20D Trend","20D \u4E3B\u8D8B\u52BF"),value:ae.map(oe=>oe.r20),lineStyle:{color:M,width:2.2},itemStyle:{color:M,borderColor:o?"#19191b":"#ffffff",borderWidth:1.2},areaStyle:{color:o?"rgba(90,137,209,0.20)":"rgba(66,115,189,0.16)"}},{name:R("5D Impulse","5D \u77ED\u671F\u52A8\u80FD"),value:ae.map(oe=>oe.r5),lineStyle:{color:Q,width:1.5},itemStyle:{color:Q},areaStyle:{color:o?"rgba(76,195,138,0.08)":"rgba(15,157,88,0.06)"}},{name:R("60D Base","60D \u4E2D\u671F\u57FA\u51C6"),value:ae.map(oe=>oe.r60),symbol:"none",lineStyle:{color:fe,width:1.2,type:"dashed"},itemStyle:{color:fe},areaStyle:{color:"transparent"}}]}]}}let _e=ae.slice().sort((be,We)=>(Number(be.r20)||0)-(Number(We.r20)||0)),Fe=_e.map(be=>he.value?ke(be.style):be.style);return{legend:{bottom:2,left:"center",itemWidth:10,itemHeight:6,itemGap:16,textStyle:{fontSize:11,color:S}},tooltip:{trigger:"axis",axisPointer:{type:"shadow",shadowStyle:{color:o?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.025)"}},backgroundColor:o?"rgba(25,25,27,0.96)":"rgba(255,255,255,0.96)",borderColor:o?"rgba(237,237,237,0.12)":"rgba(23,23,23,0.10)",borderWidth:1,textStyle:{fontSize:11.5,color:A}},grid:{left:10,right:20,top:10,bottom:28,containLabel:!0},xAxis:{type:"value",axisLabel:{formatter:"{value}%",color:S,fontSize:10.5},splitLine:{lineStyle:{color:g}},axisLine:{show:!1}},yAxis:{type:"category",data:Fe,axisLine:{lineStyle:{color:$}},axisTick:{show:!1},axisLabel:{color:A,fontSize:11.5,fontWeight:500}},series:[{name:R("20D","20D \u52A8\u91CF"),type:"bar",barMaxWidth:12,data:_e.map(be=>({value:be.r20,itemStyle:{color:(Number(be.r20)||0)>=0?M:o?"#e5484d":"#d92d20",borderRadius:(Number(be.r20)||0)>=0?[0,3,3,0]:[3,0,0,3],opacity:.88}}))},{name:R("5D","5D \u52A8\u80FD"),type:"scatter",symbolSize:7,z:5,data:_e.map(be=>be.r5),itemStyle:{color:Q,borderColor:o?"#19191b":"#ffffff",borderWidth:1.5}}]}}return null}),Pa=C(()=>{if(t.type!=="style_factor")return{rows:[],leader:null,laggard:null,spread:null,maxAbs20:5};let e=X.value,a=e&&e.ok&&Array.isArray(e.items)?e.items.slice():[];if(!a.length)return{rows:[],leader:null,laggard:null,spread:null,maxAbs20:5};a.sort((A,g)=>(Number(g.r20)||0)-(Number(A.r20)||0));let l=Math.max(2,...a.map(A=>Math.abs(Number(A.r20)||0))),v=a.map((A,g)=>{let $=Number(A.r5)||0,M=Number(A.r20)||0,Q=Number(A.r60)||0,fe="\u9707\u8361",ae="flat";return M>1.5&&$>0?(fe="\u9886\u6DA8",ae="up"):M<-1.5&&$<0?(fe="\u627F\u538B",ae="down"):M<0&&$>.8?(fe="\u56DE\u6696",ae="up"):M>0&&$<-.8&&(fe="\u56DE\u5410",ae="down"),{...A,rank:g+1,r5:$,r20:M,r60:Q,barPct:Math.min(100,Math.round(Math.abs(M)/l*100)),cue:fe,cueCls:ae}}),L=v[0],o=v[v.length-1],S=Number((L.r20-o.r20).toFixed(2));return{rows:v,leader:L,laggard:o,spread:S,maxAbs20:l}});function Ia(e){if(e)if(t.type==="custom_echarts"){let a=le.value;a&&(!a.thumbnail||String(a.thumbnail).startsWith("data:image/svg+xml"))&&n("update-thumb",{id:a.id,thumbnail:e})}else Xa(t.type,e)}function At(){return b.value&&b.value.capturePng?b.value.capturePng():""}function za(e){return e>=85?"#ef4444":e>=68?"#f59e0b":e<=15?"#38bdf8":e<=32?"#60a5fa":"#10b981"}function Oa(e){let a=Number(e);return Number.isFinite(a)?Math.abs(a)>=1e3?a.toFixed(1):Math.abs(a)>=10?a.toFixed(2):a.toFixed(3):"-"}function Fa(e){let a=Number(e);return Number.isFinite(a)?(a>=0?"+":"")+a.toFixed(2)+"%":"-"}function Wa(e){if(t.type==="style_factor"&&X.value&&Array.isArray(X.value.items)){let a=X.value.items.find(l=>l.style===e.name||ke(l.style)===e.name);a&&n("pick-symbol",a)}else t.type==="capital_flow"&&e&&e.name?n("ask-ai",R(`Analyze the catalysts and sustainability behind today's net institutional flow of ${e.value}00M in the "${e.name}" sector.`,`\u8BF7\u5206\u6790\u4ECA\u65E5\u300C${e.name}\u300D\u884C\u4E1A\u677F\u5757\u4E3B\u529B\u8D44\u91D1\u51C0\u6D41\u5411 ${e.value} \u4EBF\u80CC\u540E\u7684\u50AC\u5316\u56E0\u7D20\u4E0E\u6301\u7EED\u6027`)):t.type==="rotation_quadrant"&&e&&e.data&&e.data.name&&n("ask-ai",R(`Analyze "${e.data.name}" sector's rotation quadrant and outlook given ${e.data.value[0]}% return and ${e.data.value[1]}00M net flow.`,`\u8BF7\u5206\u6790\u300C${e.data.name}\u300D\u677F\u5757\u5F53\u524D\u6DA8\u8DCC\u5E45 ${e.data.value[0]}%\u3001\u4E3B\u529B\u51C0\u6D41 ${e.data.value[1]}\u4EBF\u6240\u5904\u7684\u8F6E\u52A8\u8C61\u9650\u4E0E\u540E\u7EED\u673A\u4F1A`))}return p({capturePng:At,reload:()=>t.type==="custom_echarts"&&xe.value?lt(!0):ze(!0)}),{wrapRef:s,chartRef:b,boxW:i,boxH:I,loading:E,secid:_,secidName:W,interval:Y,showBoll:B,redlineVal:q,redlineLabel:N,rebasedGroup:G,rebasedLimit:te,customCompareList:h,formulaPreset:j,formulaSecidA:V,formulaNameA:r,formulaSecidB:y,formulaNameB:J,formulaOp:H,factorPack:z,corrGroup:u,corrLimit:P,riskLimit:f,styleView:m,barcodeZoneFilter:T,divFilter:K,chokeMode:k,catalystFilter:w,ustRange:Z,rawData:X,customRecord:le,customDescription:ya,customLiveCode:xe,customLiveStatusText:ba,customLastError:ha,liveRefreshing:Ue,refreshLiveCustom:lt,computedOption:Ta,watchlistSet:ce,barcodeRows:ga,proKlineSummary:wa,proKlineRedlines:xa,klineOverlays:je,proKlineInitialIndicators:Gt,proKlineInitialCompares:c,superChartSecid:D,superChartSymbol:O,superChartName:ne,proKlineInitialScaleMode:ee,proKlineInitialChartStyle:ge,proKlineInitialRange:et,rebasedSummary:ka,analogSummary:Sa,capitalFlowSummary:_a,quadrantCounts:La,divRiskMeta:Aa,filteredDivergences:Ca,divWarnCount:Ma,expandedDivId:re,toggleDivExpand:de,breadthStats:Lt,commodityTiles:Ra,rateSpreadMetrics:Na,catalystData:Da,styleRankBoard:Pa,liveWidgetThumbStore:Ie,SYMBOL_PRESETS:Ge,REBASED_GROUPS:Ae,FORMULA_PRESETS:bt,FACTOR_PACKS:yt,CORR_GROUPS:Wt,STAR_SVG:mt,STAR_FILL_SVG:vt,REFRESH_SVG:Xe,FIT_SVG:It,DOWNLOAD_SVG:ht,INSIGHT_SVG:zt,SPARKLE_SVG:Qe,onPickMainSymbol:jt,onSetInterval:Vt,onToggleBoll:Yt,onToggleKlineOverlay:Ut,onRedlineInput:Kt,onSelectRebasedGroup:Jt,onSetRebasedLimit:la,onAddCompareSymbol:Zt,onRemoveCompareSymbol:Xt,onSelectFormulaPreset:Qt,onPickFormulaA:ea,onPickFormulaB:ta,onToggleFormulaOp:aa,onSetUstRange:ia,onSelectFactorPack:sa,onSelectCorrGroup:oa,onSetCorrLimit:na,onSetRiskLimit:ra,onToggleCustomFitMode:ca,onExportCustomPng:da,onAutoSnapshot:Ia,onChartClick:Wa,barZoneColor:za,fmtSmallPrice:Oa,fmtPctTxt:Fa,load:ze,emitConfig:ie,L:R,isEn:he,newsTitle:Rt,translateTextToEn:ke}},template:`
    <div ref="wrapRef" class="qw-wrap">
      <template v-if="type === 'rebased_compare'">
        <div v-if="!headerLifted" class="qw-ctrl">
          <ui-select :value="rebasedGroup" size="small" style="width:136px" @change="onSelectRebasedGroup">
            <ui-select-option v-for="g in REBASED_GROUPS" :key="g.id" :value="g.id">{{ g.label }}</ui-select-option>
            <ui-select-option value="custom">\u81EA\u5B9A\u4E49</ui-select-option>
          </ui-select>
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
          <ui-select :value="formulaPreset" size="small" style="width:142px" @change="onSelectFormulaPreset">
            <ui-select-option v-for="fp in FORMULA_PRESETS" :key="fp.id" :value="fp.id">{{ fp.label }}</ui-select-option>
            <ui-select-option value="custom">\u81EA\u5B9A\u4E49</ui-select-option>
          </ui-select>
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
        <ui-select :value="factorPack" size="small" style="width:142px" @change="onSelectFactorPack">
          <ui-select-option v-for="pk in FACTOR_PACKS" :key="pk.id" :value="pk.id">{{ pk.label }}</ui-select-option>
        </ui-select>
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
          <ui-tooltip title="\u91CD\u7B97\u8DE8\u5E02\u573A\u98CE\u9669">
            <button type="button" class="ft-ico-btn div-ref-btn"
                    :disabled="loading" aria-label="\u5237\u65B0\u4FE1\u53F7" @click="load(true)">
              <span style="display:inline-flex;width:12px;height:12px" :style="loading ? 'animation:spin 1s linear infinite' : ''" v-html="REFRESH_SVG"></span>
            </button>
          </ui-tooltip>
        </div>
      </div>

      <div v-else-if="type === 'corr_matrix'" class="qw-ctrl">
        <ui-select :value="corrGroup" size="small" style="width:142px" @change="onSelectCorrGroup">
          <ui-select-option v-for="cg in CORR_GROUPS" :key="cg.id" :value="cg.id">{{ cg.label }}</ui-select-option>
        </ui-select>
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
        <ui-tooltip v-if="customLiveCode" title="\u5237\u65B0\u6570\u636E">
          <button type="button" class="ft-ico-btn" style="width:20px;height:20px"
                  :disabled="liveRefreshing" aria-label="\u5237\u65B0\u6570\u636E" @click="refreshLiveCustom(true)">
            <span style="display:inline-flex;width:12px;height:12px"
                  :style="liveRefreshing ? 'animation:spin 1s linear infinite' : ''"
                  v-html="REFRESH_SVG"></span>
          </button>
        </ui-tooltip>
        <ui-tooltip :title="(config && config.fitMode) === 'raw' ? '\u5207\u6362\u81EA\u9002\u5E94' : '\u5207\u6362\u539F\u59CB\u5C3A\u5BF8'">
          <button type="button" :class="['ft-ico-btn', (config && config.fitMode) !== 'raw' ? 'on' : '']"
                  style="width:20px;height:20px"
                  aria-label="\u5207\u6362\u81EA\u9002\u5E94\u6392\u7248" @click="onToggleCustomFitMode">
            <span style="display:inline-flex;width:12px;height:12px" v-html="FIT_SVG"></span>
          </button>
        </ui-tooltip>
        <ui-tooltip title="\u4E0B\u8F7D PNG">
          <button type="button" class="ft-ico-btn" style="width:20px;height:20px"
                  aria-label="\u4E0B\u8F7D PNG" @click="onExportCustomPng">
            <span style="display:inline-flex;width:12px;height:12px" v-html="DOWNLOAD_SVG"></span>
          </button>
        </ui-tooltip>
        <ui-tooltip :title="L('AI Insight', 'AI \u89E3\u8BFB')">
          <button type="button" class="ft-ico-btn" style="width:20px;height:20px"
                  :aria-label="L('AI Insight', 'AI \u89E3\u8BFB')"
                  @click="$emit('ask-ai', L('Provide a deep breakdown and strategy takeaway for chart: ', '\u8BF7\u57FA\u4E8E\u56FE\u8868\u300C') + ((customRecord && customRecord.title) || L('Custom Chart', '\u81EA\u5B9A\u4E49\u56FE\u8868')) + L('', '\u300D\u505A\u6DF1\u5EA6\u62C6\u89E3\u4E0E\u540E\u7EED\u7B56\u7565\u63A8\u6F14'))">
            <span style="display:inline-flex;width:12px;height:12px" v-html="INSIGHT_SVG"></span>
          </button>
        </ui-tooltip>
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
                <ui-tooltip title="AI \u7814\u5224">
                  <button type="button" class="ft-ico-btn div-row-ai" aria-label="AI \u7814\u5224"
                          @click.stop="$emit('ask-ai', (al.category || '') + '\xB7' + (al.subtag || '') + '\uFF08' + (al.metric_badge || '') + ' ' + (al.horizon || '') + '\uFF09' + al.title + '\uFF1A' + al.detail)">
                    <span style="display:inline-flex;width:12px;height:12px" v-html="SPARKLE_SVG"></span>
                  </button>
                </ui-tooltip>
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
            <ui-tooltip :title="L('AI Cycle Analysis', 'AI \u5468\u671F\u63A8\u6F14')">
              <button type="button" class="ft-icon-btn mc2-ai-btn" :aria-label="L('AI Analysis', 'AI \u7814\u5224')"
                      @click="$emit('ask-ai', L('Merrill Clock is currently in ' + (rawData.regime || '-') + ' (Growth ' + rawData.growth_score + ', Inflation ' + rawData.inflation_score + ', USD Liquidity ' + rawData.liquidity_score + '). Provide cross-asset allocation and risk advice.', '\u5F53\u524D\u7F8E\u6797\u65F6\u949F\u5904\u4E8E' + (rawData.regime_label || rawData.regime) + '\uFF0C\u589E\u957F\u52A8\u80FD' + rawData.growth_score + '\u3001\u901A\u80C0\u538B\u529B' + rawData.inflation_score + '\u3001\u7F8E\u5143\u6D41\u52A8\u6027' + rawData.liquidity_score + '\uFF0C\u8BF7\u7ED9\u51FA\u5927\u7C7B\u8D44\u4EA7\u914D\u7F6E\u4E0E\u98CE\u63A7\u5EFA\u8BAE'))">
                <span style="display:inline-flex;width:12px;height:12px" v-html="SPARKLE_SVG"></span>
              </button>
            </ui-tooltip>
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

      <div v-else-if="type === 'pro_kline' || type === 'rebased_compare'" class="qw-chart-stage qw-superchart-stage" style="padding:0;height:100%;min-height:0">
        <super-chart
          :instance-id="'widget_' + (widgetId || (config && config.customWidgetId) || type)"
          embedded
          :initial-secid="superChartSecid"
          :initial-symbol="superChartSymbol"
          :initial-name="superChartName"
          :initial-interval="(config && config.interval) || interval"
          :initial-adj="(config && config.adj) || 'qfq'"
          :initial-indicators="proKlineInitialIndicators"
          :initial-compares="proKlineInitialCompares"
          :initial-scale-mode="proKlineInitialScaleMode"
          :initial-chart-style="proKlineInitialChartStyle"
          :initial-range="proKlineInitialRange"
          @snapshot="onAutoSnapshot" />
      </div>

      <div v-else class="qw-chart-stage">
        <o2-echarts v-if="computedOption" ref="chartRef"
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
  `},vi={components:{"symbol-picker":gt},props:{open:{type:Boolean,default:!1},widget:{type:Object,default:null},scope:{type:String,default:"dashboard"},watchlist:{type:Array,default:()=>[]}},emits:["update:open","patch-widget","save-as-custom","toggle-watchlist","refresh-custom-widgets","ask-ai-build"],setup(t,{emit:n}){let p=x(""),s=x("\u9884\u8B66\u7EBF"),b=x("#f43f5e"),i=x(""),I=x(""),F=x(""),E=x("{}"),_=x("daily"),W=x(""),Y=x(!1),U=x([]),B=!1,q=C(()=>t.widget||null),N=C(()=>q.value&&q.value.config||{});async function G(){if(!B){B=!0;try{let c=await fetch("/api/widgets/sdk").then(D=>D.json());c&&c.ok&&Array.isArray(c.templates)&&(U.value=c.templates)}catch{}}}we(()=>[t.open,q.value&&q.value.id],()=>{if(I.value="",W.value="",q.value&&q.value.type==="custom_echarts"){G();try{i.value=JSON.stringify(N.value&&N.value.option||{},null,2)}catch{i.value="{}"}F.value=String(N.value&&N.value.code||""),_.value=String(N.value&&N.value.refreshPolicy||(F.value?"daily":"manual"));try{E.value=JSON.stringify(N.value&&N.value.params||{},null,2)}catch{E.value="{}"}}});function te(c){q.value&&n("patch-widget",{title:c})}function h(c){q.value&&n("patch-widget",{config:{...N.value,...c}})}let j=C(()=>({...Ze,...N.value.overlays||{},boll:N.value.overlays&&N.value.overlays.boll!==void 0?!!N.value.overlays.boll:N.value.showBoll!==!1}));function V(c){let D={...j.value,[c]:!j.value[c]};h({overlays:D,showBoll:D.boll})}let r=C(()=>$t(N.value));function y(){let c=Number(p.value);if(!Number.isFinite(c)||String(p.value).trim()===""){se.warning("\u8BF7\u8F93\u5165\u6709\u6548\u4EF7\u683C\u6570\u503C");return}let D=[...r.value,{price:c,label:(s.value||"\u9884\u8B66\u7EBF").trim(),color:b.value||"#f43f5e"}];h({redlines:D,redline:"",redlineLabel:""}),p.value=""}function J(c){let D=r.value.slice();if(c<0||c>=D.length)return;let O=D[c],ne=D.filter((ge,et)=>et!==c);h({redlines:ne,redline:"",redlineLabel:""});let ee=Ce(O&&(O.label||O.price)||"\u7EA2\u7EBF");Me({message:`\u7EA2\u7EBF\u300C${ee}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let ge=r.value.slice();ge.splice(Math.min(c,ge.length),0,O),h({redlines:ge,redline:"",redlineLabel:""})}})}let H=C(()=>Se(N.value.customSymbols||N.value.secids));function z(c){if(!c||!c.secid||H.value.some(O=>O.secid===c.secid))return;if(H.value.length>=6){se.info("\u6700\u591A\u9009\u62E9 6 \u53EA\u6807\u7684");return}let D=[...H.value,{secid:c.secid,name:c.name||c.symbol||c.secid}];h({group:"custom",customSymbols:D,secids:D.map(O=>O.secid).join(",")})}function u(c){if(H.value.length<=2){se.info("\u81F3\u5C11\u4FDD\u7559 2 \u53EA\u5BF9\u6BD4\u6807\u7684");return}let D=H.value.findIndex(ee=>ee.secid===c);if(D<0)return;let O=H.value[D],ne=H.value.filter(ee=>ee.secid!==c);h({group:"custom",customSymbols:ne,secids:ne.map(ee=>ee.secid).join(",")}),Me({message:`\u5BF9\u6BD4\u6807\u7684\u300C${Ce(O.name||c)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let ee=H.value.slice();ee.some(ge=>ge.secid===O.secid)||(ee.splice(Math.min(D,ee.length),0,O),h({group:"custom",customSymbols:ee,secids:ee.map(ge=>ge.secid).join(",")}))}})}let P=C(()=>Se(N.value.barcodeSymbols));function f(c){if(!c||!c.secid||P.value.some(O=>O.secid===c.secid))return;let D=[...P.value,{secid:c.secid,name:c.name||c.symbol||c.secid}];h({poolMode:"custom",barcodeSymbols:D})}function m(c){let D=P.value.findIndex(ee=>ee.secid===c);if(D<0)return;let O=P.value[D],ne=P.value.filter(ee=>ee.secid!==c);h({poolMode:"custom",barcodeSymbols:ne}),Me({message:`\u6807\u7684\u300C${Ce(O.name||c)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let ee=P.value.slice();ee.some(ge=>ge.secid===O.secid)||(ee.splice(Math.min(D,ee.length),0,O),h({poolMode:"custom",barcodeSymbols:ee}))}})}let T=C(()=>Array.isArray(N.value.extraSymbols)?N.value.extraSymbols:[]);function K(c){if(!c||!c.secid||T.value.some(O=>O.secid===c.secid))return;let D=[...T.value,{secid:c.secid,symbol:c.symbol||c.secid,name:c.name||c.symbol||c.secid}];h({extraSymbols:D})}function ue(c){let D=T.value.findIndex(ne=>ne.secid===c);if(D<0)return;let O=T.value[D];h({extraSymbols:T.value.filter(ne=>ne.secid!==c)}),Me({message:`\u9762\u677F\u6807\u7684\u300C${Ce(O.name||O.symbol||c)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let ne=T.value.slice();ne.some(ee=>ee.secid===O.secid)||(ne.splice(Math.min(D,ne.length),0,O),h({extraSymbols:ne}))}})}function re(){try{let c=JSON.parse(i.value||"{}");if(!c||typeof c!="object")throw new Error("\u5FC5\u987B\u4E3A JSON \u5BF9\u8C61");I.value="",h({option:c}),se.success("\u5DF2\u5E94\u7528\u56FE\u8868\u914D\u7F6E")}catch(c){I.value="JSON \u8BED\u6CD5\u9519\u8BEF\uFF1A"+c.message}}function de(c){let D=(U.value||[]).find(O=>O.id===c);if(D){F.value=D.code||"",_.value=D.refreshPolicy||"daily";try{E.value=JSON.stringify(D.params||{},null,2)}catch{E.value="{}"}W.value=""}}async function k(){let c=String(F.value||"").trim();if(!c){W.value="\u8BF7\u5148\u8F93\u5165 def build(ctx, params): \u8BA1\u7B97\u4EE3\u7801\uFF0C\u6216\u4ECE\u4E0A\u65B9\u9009\u62E9\u4E00\u4E2A\u6A21\u677F";return}let D={};try{if(D=JSON.parse(E.value||"{}"),!D||typeof D!="object"||Array.isArray(D))throw new Error("\u53C2\u6570\u5FC5\u987B\u662F JSON \u5BF9\u8C61")}catch(O){W.value="\u53C2\u6570 JSON \u9519\u8BEF\uFF1A"+O.message;return}Y.value=!0,W.value="";try{let O=await fetch("/api/widgets/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:N.value&&N.value.customWidgetId||"",code:c,params:D,refreshPolicy:_.value,persistSpec:!0})}).then(ne=>ne.json());if(O&&O.ok&&O.option){h({code:c,params:D,refreshPolicy:_.value,option:O.option,lastRunAt:O.lastRunAt||Math.floor(Date.now()/1e3),lastError:""});try{i.value=JSON.stringify(O.option,null,2)}catch{}n("refresh-custom-widgets"),se.success(`\u6D3B\u6570\u636E\u8BA1\u7B97\u6210\u529F\u5E76\u5DF2\u66F4\u65B0\u56FE\u8868\uFF08${O.elapsedMs||0}ms\uFF09`)}else W.value=O&&O.error||"\u811A\u672C\u6267\u884C\u5931\u8D25"}catch(O){W.value="\u8BF7\u6C42\u5931\u8D25\uFF1A"+String(O)}finally{Y.value=!1}}let w=x(!1),Z=x("15m"),X=ft.filter(c=>c.id!=="manual");we(_,c=>{c&&c!=="manual"&&(Z.value=c)},{immediate:!0});function ye(c){let D=c?Z.value||"15m":"manual";_.value=D,h({refreshPolicy:D})}function ce(c){let D=typeof c=="string"?c:String(c&&c.target&&c.target.value||"manual");_.value=D,h({refreshPolicy:D})}function pe(){if(!q.value)return;let c=N.value&&N.value.customWidgetId||"",D=q.value.title||R("this widget","\u8BE5\u56FE\u8868\u6A21\u5757"),O=c?`(widget_id: ${c})`:"";n("update:open",!1),n("ask-ai-build",R(`Modify widget "${D}" in-place ${O}: `,`\u8BF7\u539F\u5730\u6539\u9020\u6A21\u5757\u300C${D}\u300D${O}\uFF1A`))}return{w:q,cfg:N,overlays:j,redlines:r,newRedPrice:p,newRedLabel:s,newRedColor:b,customSymbols:H,barcodeSymbols:P,extraPanelSymbols:T,jsonDraft:i,jsonErr:I,codeDraft:F,paramsDraft:E,refreshPolicyDraft:_,liveErr:W,liveRunning:Y,liveTemplates:U,showStaticJson:w,AUTO_POLICY_OPTS:X,REFRESH_POLICY_OPTS:ft,L:R,REBASED_GROUPS:Ae,FORMULA_PRESETS:bt,FACTOR_PACKS:yt,CORR_GROUPS:Wt,patchTitle:te,patchCfg:h,toggleOverlay:V,addRedline:y,removeRedline:J,addCompareSym:z,removeCompareSym:u,addBarcodeSym:f,removeBarcodeSym:m,addPanelSym:K,removePanelSym:ue,applyJsonOption:re,pickLiveTemplate:de,runAndSaveLiveCode:k,onToggleAutoRefresh:ye,onPolicySelectChange:ce,askAiModifyCustom:pe,PLAY_SVG:Ka,SPARKLE_SVG:Qe,REFRESH_SVG:Xe}},template:`
    <aui-drawer :open="open" :width="380" placement="right"
              :title="w ? (w.title || w.type) : '\u6A21\u5757\u8BBE\u7F6E'"
              @close="$emit('update:open', false)">
      <div v-if="w" class="wcd-body">
        <div class="wcd-sec">
          <div class="wcd-sec-title">\u57FA\u7840</div>
          <div class="wcd-row">
            <span class="hint">\u6807\u9898</span>
            <ui-input :value="w.title" size="small" @update:value="patchTitle" placeholder="\u6A21\u5757\u6807\u9898" />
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
              <ui-input v-model:value="newRedPrice" size="small" type="number" placeholder="\u4EF7\u4F4D" style="width:82px" />
              <ui-input v-model:value="newRedLabel" size="small" placeholder="\u6807\u7B7E" style="flex:1" />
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
              <ui-input v-model:value="newRedPrice" size="small" type="number" placeholder="\u4EF7\u4F4D" style="width:82px" />
              <ui-input v-model:value="newRedLabel" size="small" placeholder="\u6807\u7B7E" style="flex:1" />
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
              <ui-select :value="cfg.group || 'cn_bluechip'" size="small"
                      @change="(v) => patchCfg({ group: v, secids: v === 'custom' ? customSymbols.map(x => x.secid).join(',') : '' })">
                <ui-select-option v-for="g in REBASED_GROUPS" :key="g.id" :value="g.id">{{ g.label }}</ui-select-option>
                <ui-select-option value="custom">\u81EA\u5B9A\u4E49\u7EC4\u5408</ui-select-option>
              </ui-select>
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
            <div class="wcd-sec-title">\u8D85\u7EA7\u56FE\u8868\u53E0\u52A0\u6837\u5F0F</div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', (cfg.chart_style || 'line') === 'line' ? 'on' : '']" @click="patchCfg({ chart_style: 'line' })">\u7EAF\u6298\u7EBF</button>
              <button type="button" :class="['wcd-ind-btn', cfg.chart_style === 'candle' ? 'on' : '']" @click="patchCfg({ chart_style: 'candle' })">\u8721\u70DB\u56FE</button>
              <button type="button" :class="['wcd-ind-btn', (cfg.scale_mode || 'pct') === 'pct' ? 'on' : '']" @click="patchCfg({ scale_mode: 'pct' })">\u767E\u5206\u6BD4 %</button>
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
              <ui-select :value="cfg.preset || 'gold_oil'" size="small"
                      @change="(v) => patchCfg({ preset: v })">
                <ui-select-option v-for="fp in FORMULA_PRESETS" :key="fp.id" :value="fp.id">{{ fp.label }}</ui-select-option>
                <ui-select-option value="custom">\u81EA\u5B9A\u4E49\u53CC\u6807\u7684</ui-select-option>
              </ui-select>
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
                <ui-tooltip title="\u7528 AI \u539F\u5730\u6539\u9020">
                  <button type="button" class="ft-icon-btn" style="width:24px;height:24px"
                          aria-label="\u7528 AI \u539F\u5730\u6539\u9020" @click="askAiModifyCustom">
                    <span style="display:inline-flex;width:13px;height:13px" v-html="SPARKLE_SVG"></span>
                  </button>
                </ui-tooltip>
                <ui-tooltip title="\u8FD0\u884C\u5E76\u66F4\u65B0">
                  <button type="button" class="ft-icon-btn on" style="width:24px;height:24px"
                          :disabled="liveRunning" aria-label="\u8FD0\u884C\u5E76\u66F4\u65B0" @click="runAndSaveLiveCode">
                    <span style="display:inline-flex;width:12px;height:12px"
                          :style="liveRunning ? 'animation:spin 1s linear infinite' : ''"
                          v-html="liveRunning ? REFRESH_SVG : PLAY_SVG"></span>
                  </button>
                </ui-tooltip>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">\u81EA\u52A8\u66F4\u65B0</span>
              <div style="display:flex;align-items:center;justify-content:flex-start">
                <ui-switch size="small" :checked="refreshPolicyDraft !== 'manual'" @change="onToggleAutoRefresh" />
              </div>
            </div>
            <div v-if="refreshPolicyDraft !== 'manual'" class="wcd-row">
              <span class="hint">\u5237\u65B0\u5468\u671F</span>
              <ui-select aria-label="\u5237\u65B0\u5468\u671F" size="small" :value="refreshPolicyDraft" @change="onPolicySelectChange">
                <ui-select-option v-for="rp in AUTO_POLICY_OPTS" :key="rp.id" :value="rp.id">{{ rp.label }}</ui-select-option>
              </ui-select>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px">
              <span class="hint" style="font-size:11px">\u8BA1\u7B97\u811A\u672C</span>
              <ui-textarea v-model:value="codeDraft" :rows="8" class="ft-mono" style="font-size:11px;line-height:1.45"
                          placeholder="def build(ctx, params):&#10;    bars = ctx.market.kline('0.399300', limit=90)&#10;    return {'xAxis': ..., 'yAxis': ..., 'series': [...]}" />
            </div>
            <div style="display:flex;flex-direction:column;gap:4px">
              <span class="hint" style="font-size:11px">\u53C2\u6570 (JSON)</span>
              <ui-textarea v-model:value="paramsDraft" :rows="3" class="ft-mono" style="font-size:11px;line-height:1.45" />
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
              <ui-textarea v-model:value="jsonDraft" :rows="6" class="ft-mono" style="font-size:11px" />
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
                <button v-for="n in [{v:12,l:'Top 12'},{v:20,l:'Top 20'},{v:36,l:'\u5168\u90E8'}]"
                        :key="n.v" type="button"
                        :class="['o2-text-tab', (Number(cfg.limit) || 12) === n.v ? 'on' : '']"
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
                      @click="patchCfg({ showSummary: cfg.showSummary === false })">\u5E95\u90E8\u5E7F\u5EA6\u6761</button>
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
  `},hi={components:{"o2-echarts":qt,"quant-widget":Ht},props:{visual:{type:Object,required:!0},theme:{type:String,default:"light"},sectors:{type:Array,default:()=>[]},chokepoints:{type:Array,default:()=>[]},customWidgets:{type:Array,default:()=>[]},watchlist:{type:Array,default:()=>[]},overview:{type:Object,default:()=>({})},macro:{type:Object,default:()=>({})},geo:{type:Object,default:()=>({})},movers:{type:Object,default:()=>({})},newsStatus:{type:Object,default:()=>({})},newsItems:{type:Array,default:()=>[]},headerLifted:{type:Boolean,default:!1}},emits:["save-library","unsave-library","pin-dashboard","unpin-dashboard","open-settings","create-topic-board","pick-symbol","toggle-watchlist","edit-with-ai","visual-updated"],setup(t,{emit:n}){Tt("dashboard");let p=x(null),s=x(null),b=x(!0),i=x(""),I=x(!1),F=x(!!(t.visual&&t.visual.savedWidgetId&&(!(t.customWidgets&&t.customWidgets.length)||t.customWidgets.some(k=>k.id===t.visual.savedWidgetId)))),E=x(!!(t.visual&&t.visual.pinned)),_=x(!1),W=null,Y=0,U=0;we(()=>[t.visual&&t.visual.savedWidgetId,(t.customWidgets||[]).length],()=>{let k=t.visual&&t.visual.savedWidgetId;if(!k){F.value=!1;return}let w=t.customWidgets||[];F.value=w.length?w.some(Z=>Z.id===k):!0}),we(()=>!!(t.visual&&t.visual.pinned),k=>{E.value=k});let B=C(()=>!!(t.visual&&t.visual.mode==="echarts"&&t.visual.code)),q=C(()=>String(t.visual&&(t.visual.refreshPolicy||t.visual.refresh_policy)||(B.value?"daily":"manual"))),N=C(()=>B.value&&q.value!=="manual"),G=C(()=>{let k=String(t.visual&&t.visual.title||"").trim();if(!k)return"\u56FE\u8868";let w=k.replace(/\s+/g," ");if(w.length>14){let Z=w.replace(/\s*[（(][^()（）]{2,}[)）]\s*$/,"").trim();Z.length>=4&&(w=Z)}return w}),te=C(()=>t.visual&&t.visual.mode==="cite_widget"&&(t.visual.widget_type==="pro_kline"||t.visual.widget_type==="rebased_compare")?"440px":t.visual&&t.visual.mode==="cite_widget"&&t.visual.widget_type==="event_study"?"340px":"296px");function h(k=1.5){if(s.value&&s.value.capturePng){let w=s.value.capturePng(k);if(w)return(k<=1.5||!i.value)&&(i.value=w),w}if(p.value){let w=p.value.querySelector(".chat-vis-body canvas");if(w&&w.width>0&&w.height>0)try{let Z=w.toDataURL("image/png");return Z&&!i.value&&(i.value=Z),Z}catch{}}return i.value}function j(k){let w=String(k||"").split(",");if(w.length<2)return null;let Z=w[0].match(/:(.*?);/),X=Z&&Z[1]||"image/png",ye=atob(w[1]),ce=new Uint8Array(ye.length);for(let pe=0;pe<ye.length;pe++)ce[pe]=ye.charCodeAt(pe);return new Blob([ce],{type:X})}async function V(k=!0,w=null){if(!t.visual||t.visual.mode!=="echarts"||_.value)return;let Z=String((w?w.code:t.visual.code)||"").trim();if(!Z){k&&se.info("\u5F53\u524D\u56FE\u8868\u672A\u914D\u7F6E\u6D3B\u6570\u636E\u811A\u672C\uFF0C\u53EF\u5728\u83DC\u5355\u4E2D\u6253\u5F00\u300C\u6A21\u5757\u8BBE\u7F6E\u300D\u6216\u300C\u7528 AI \u6539\u9020\u300D\u5347\u7EA7\u4E3A\u5B9E\u65F6\u56FE");return}let X=w?w.params||{}:t.visual.params||{},ye=String((w?w.refreshPolicy:q.value)||"daily");_.value=!0;try{let ce=await fetch("/api/widgets/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:t.visual.savedWidgetId||"",code:Z,params:X,refreshPolicy:ye,persistSpec:!!(w&&t.visual.savedWidgetId)})}).then(pe=>pe.json());if(ce&&ce.ok&&ce.option)t.visual.option=ce.option,t.visual.lastRunAt=Number(ce.lastRunAt)||Math.floor(Date.now()/1e3),t.visual.code=Z,t.visual.params=X,t.visual.refreshPolicy=ye,i.value="",n("visual-updated",{visual:t.visual,item:ce.item||null}),k&&se.success(`\u56FE\u8868\u5DF2\u66F4\u65B0\uFF08${ce.elapsedMs||0}ms\uFF09`);else{let pe=ce&&ce.error||"\u6570\u636E\u5237\u65B0\u5931\u8D25";k&&se.error(pe)}}catch(ce){k&&se.error("\u6570\u636E\u5237\u65B0\u5931\u8D25\uFF1A"+String(ce))}finally{_.value=!1}}function r(){!N.value||!b.value||!B.value||typeof document<"u"&&document.visibilityState==="hidden"||Ft(q.value,t.visual&&t.visual.lastRunAt)&&V(!1)}function y(){if(U&&(clearInterval(U),U=0),!N.value||!b.value)return;let k=q.value;U=setInterval(r,k==="1m"?15e3:k==="5m"?3e4:6e4)}we([B,q],()=>{y(),N.value&&b.value&&r()});function J(){let k=h();n("open-settings",{visual:t.visual,thumbnail:k})}function H(){let k=h();n("edit-with-ai",{visual:t.visual,thumbnail:k})}function z(){typeof document<"u"&&document.visibilityState==="visible"&&r()}$e(()=>{typeof IntersectionObserver<"u"&&p.value&&(W=new IntersectionObserver(k=>{let w=k[0]&&k[0].isIntersecting;!w&&b.value?(h(),b.value=!1,y()):w&&!b.value&&(b.value=!0,y(),r())},{rootMargin:"220px 0px"}),W.observe(p.value)),typeof document<"u"&&document.addEventListener("visibilitychange",z),N.value&&(y(),r())}),Pe(()=>{W&&W.disconnect(),Y&&clearTimeout(Y),U&&clearInterval(U),typeof document<"u"&&document.removeEventListener("visibilitychange",z)});function u(){if(F.value){let w=t.visual&&t.visual.savedWidgetId||"";F.value=!1,n("unsave-library",{visual:t.visual,id:w});return}let k=h();F.value=!0,n("save-library",{visual:t.visual,thumbnail:k})}function P(){if(E.value){E.value=!1,n("unpin-dashboard",{visual:t.visual});return}let k=h();E.value=!0,n("pin-dashboard",{visual:t.visual,thumbnail:k})}async function f(){let k=h(2);if(!k){se.info("\u5F53\u524D\u6A21\u5757\u4E0D\u652F\u6301\u76F4\u63A5\u590D\u5236\u56FE\u7247");return}try{let w=j(k);if(!w||!navigator.clipboard||typeof window.ClipboardItem>"u")throw new Error("clipboard-image-unsupported");await navigator.clipboard.write([new window.ClipboardItem({[w.type||"image/png"]:w})]),I.value=!0,Y&&clearTimeout(Y),Y=setTimeout(()=>{I.value=!1},1600),se.success("\u56FE\u8868\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F")}catch{se.error("\u590D\u5236\u56FE\u7247\u5931\u8D25\uFF0C\u53EF\u5C1D\u8BD5\u70B9\u51FB\u4E0B\u8F7D PNG")}}function m(){let k=h(2);if(!k){se.info("\u5F53\u524D\u6A21\u5757\u4E0D\u652F\u6301\u76F4\u63A5\u5BFC\u51FA\u9759\u6001 PNG");return}let w=document.createElement("a");w.href=k,w.download=(G.value||"o2-chart")+".png",w.click()}let T=C(()=>B.value?Ot(t.visual&&t.visual.lastRunAt):""),K=C(()=>{let k=t.visual&&t.visual.option&&t.visual.option._card;return k&&typeof k=="object"?k:null}),ue='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>',re=C(()=>{let k=[];return t.visual&&t.visual.mode==="echarts"&&B.value&&k.push({key:"refresh",label:_.value?"\u5237\u65B0\u4E2D\u2026":"\u7ACB\u5373\u5237\u65B0"}),t.visual&&t.visual.mode==="echarts"&&k.push({key:"edit_ai",label:"AI \u539F\u5730\u6539\u9020"}),k.push({key:"settings",label:"\u6A21\u5757\u8BBE\u7F6E"}),t.visual&&t.visual.mode==="echarts"&&k.push({key:"export",label:"\u4E0B\u8F7D PNG"}),k});function de(k){let w=k&&k.key;w==="refresh"?V(!0):w==="edit_ai"?H():w==="settings"?J():w==="save"?u():w==="copy"?f():w==="export"&&m()}return{wrapRef:p,innerRef:s,inView:b,snapshotUrl:i,bodyHeight:te,displayTitle:G,liveTimeText:T,cardMeta:K,copied:I,saved:F,pinned:E,isLive:B,refreshing:_,onSaveLib:u,onPinBoard:P,onCopyPng:f,onExportPng:m,refreshInChat:V,onOpenSettings:J,onEditWithAi:H,chatCardMenuItems:re,onChatCardMenu:de,STAR_SVG:mt,STAR_FILL_SVG:vt,COPY_SVG:ja,CHECK_SVG:Va,BOARD_ADD_SVG:Ya,DOWNLOAD_SVG:ht,REFRESH_SVG:Xe,SETTINGS_SVG:Ua,SPARKLE_SVG:Qe,MORE_SVG:ue}},template:`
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
          <ui-tooltip v-if="visual.mode === 'echarts'" :title="copied ? '\u5DF2\u590D\u5236\u56FE\u7247' : '\u590D\u5236\u56FE\u7247'">
            <button type="button"
                    :class="['chat-vis-ico-btn', copied ? 'is-done' : '']"
                    :aria-label="copied ? '\u5DF2\u590D\u5236\u56FE\u7247' : '\u590D\u5236\u56FE\u7247'"
                    @click="onCopyPng">
              <span class="chat-vis-btn-ico" v-html="copied ? CHECK_SVG : COPY_SVG" aria-hidden="true"></span>
            </button>
          </ui-tooltip>
          <ui-tooltip v-if="visual.mode === 'echarts'" :title="saved ? '\u53D6\u6D88\u6536\u85CF' : '\u6536\u85CF\u81F3\u6A21\u5757\u5E93'">
            <button type="button"
                    :class="['chat-vis-ico-btn', saved ? 'is-active' : '']"
                    :aria-label="saved ? '\u53D6\u6D88\u6536\u85CF' : '\u6536\u85CF\u81F3\u6A21\u5757\u5E93'"
                    :aria-pressed="saved"
                    @click="onSaveLib">
              <span class="chat-vis-btn-ico" v-html="saved ? STAR_FILL_SVG : STAR_SVG" aria-hidden="true"></span>
            </button>
          </ui-tooltip>
          <ui-tooltip :title="pinned ? '\u53D6\u6D88\u6DFB\u52A0\u5230\u770B\u677F' : '\u6DFB\u52A0\u81F3\u770B\u677F'">
            <button type="button"
                    :class="['chat-vis-ico-btn', pinned ? 'is-done' : '']"
                    :aria-label="pinned ? '\u53D6\u6D88\u6DFB\u52A0\u5230\u770B\u677F' : '\u6DFB\u52A0\u81F3\u770B\u677F'"
                    :aria-pressed="pinned"
                    @click="onPinBoard">
              <span class="chat-vis-btn-ico" v-html="pinned ? CHECK_SVG : BOARD_ADD_SVG" aria-hidden="true"></span>
            </button>
          </ui-tooltip>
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
          <o2-echarts v-if="visual.mode === 'echarts'" ref="innerRef"
                      :option="visual.option" :theme="theme" :height="bodyHeight"
                      :in-card="true"
                      :want-snapshot="!snapshotUrl" @snapshot="(u) => snapshotUrl = u" />
          <div v-else :style="{ height: bodyHeight, display: 'flex', flexDirection: 'column' }">
            <quant-widget ref="innerRef"
                          :type="visual.widget_type"
                          :widget-id="visual.savedWidgetId || visual.id || ''"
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
  `},bi={components:{"quant-widget":Ht,"symbol-picker":gt},props:{open:{type:Boolean,default:!1},targetScope:{type:String,default:"dashboard"},theme:{type:String,default:"light"},customWidgets:{type:Array,default:()=>[]},sectors:{type:Array,default:()=>[]},chokepoints:{type:Array,default:()=>[]},watchlist:{type:Array,default:()=>[]}},emits:["update:open","add-builtin","add-custom","save-custom","delete-custom","ask-ai-build","toggle-watchlist"],setup(t,{emit:n}){let p=x("all"),s=x(""),b=x(null),i=rt({editingId:"",baseType:"pro_kline",title:"\u6CAA\u6DF1300 \xB7 \u591A\u6307\u6807\u5171\u632F K \u7EBF",description:"\u81EA\u7531\u7EC4\u5408\u5747\u7EBF\u3001\u5E03\u6797\u901A\u9053\u3001\u6210\u4EA4\u91CF\u3001MACD/RSI \u526F\u56FE\u4E0E\u4EF7\u683C\u9884\u8B66\u7EBF\u3002",secid:"0.399300",secidName:"\u6CAA\u6DF1300",overlays:{...Ze},group:"cn_bluechip",rebasedLimit:90,customSymbols:[{secid:"0.399300",name:"\u6CAA\u6DF1300"},{secid:"100.SPX",name:"\u6807\u666E500"},{secid:"101.GC00Y",name:"COMEX\u9EC4\u91D1"}],preset:"gold_oil",secid_a:"101.GC00Y",name_a:"COMEX\u9EC4\u91D1",secid_b:"112.B00Y",name_b:"\u5E03\u4F26\u7279\u539F\u6CB9",op:"ratio",factor_pack:"oversold_reversal",redline:"",redlineLabel:"\u9884\u8B66\u7EBF",echartsJson:"",aiPrompt:""}),I=[{id:"all",label:"\u5168\u90E8\u5E95\u5EA7"},{id:"markets",label:"\u5168\u7403\u76D8\u9762"},{id:"macro",label:"\u5B8F\u89C2\u8DE8\u8D44\u4EA7"},{id:"risk",label:"\u98CE\u9669\u4E0E\u7EC4\u5408"},{id:"intel",label:"\u60C5\u62A5\u51B3\u7B56"},{id:"custom",label:"\u6211\u7684\u6A21\u5757"},{id:"studio",label:"\u65B0\u5EFA / \u7F16\u8F91"}],F=C(()=>{if(p.value==="custom"||p.value==="studio")return[];let r=s.value.trim().toLowerCase(),y=t.targetScope||"dashboard";return Bt.filter(J=>Array.isArray(J.scopes)&&!J.scopes.includes(y)||p.value!=="all"&&J.category!==p.value?!1:r?J.title.toLowerCase().includes(r)||(J.summary||"").toLowerCase().includes(r)||(J.analyst||"").toLowerCase().includes(r):!0)}),E=C(()=>{if(p.value!=="all"&&p.value!=="custom")return[];let r=s.value.trim().toLowerCase();return(t.customWidgets||[]).filter(y=>r?(y.title||"").toLowerCase().includes(r)||(y.description||"").toLowerCase().includes(r):!0)}),_=C(()=>{if(i.baseType!=="custom_echarts")return null;try{let r=JSON.parse(i.echartsJson||"{}");return r&&typeof r=="object"?r:null}catch{return null}}),W=C(()=>i.baseType==="custom_echarts"?{option:_.value}:i.baseType==="rebased_compare"?{group:i.group,rebasedLimit:i.rebasedLimit,secids:i.group==="custom"?i.customSymbols.map(r=>r.secid).join(","):"",customSymbols:i.group==="custom"?i.customSymbols.slice():[]}:i.baseType==="formula_spread"?{preset:i.preset,secid_a:i.secid_a,name_a:i.name_a,secid_b:i.secid_b,name_b:i.name_b,op:i.op}:i.baseType==="risk_drawdown"?{secid:i.secid,secidName:i.secidName,riskLimit:240}:i.baseType==="corr_matrix"?{corrGroup:"macro_core",corrLimit:60}:{secid:i.secid,secidName:i.secidName,overlays:{...i.overlays},showBoll:!!i.overlays.boll,preset:i.preset,factor_pack:i.factor_pack,redline:i.redline,redlineLabel:i.redlineLabel});function Y(){i.editingId="",i.baseType="pro_kline",i.title="\u6CAA\u6DF1300 \xB7 \u591A\u6307\u6807\u5171\u632F K \u7EBF",i.description="\u81EA\u7531\u7EC4\u5408\u5747\u7EBF\u3001\u5E03\u6797\u901A\u9053\u3001\u6210\u4EA4\u91CF\u3001MACD/RSI \u526F\u56FE\u4E0E\u4EF7\u683C\u9884\u8B66\u7EBF\u3002",i.secid="0.399300",i.secidName="\u6CAA\u6DF1300",i.overlays={...Ze},i.redline="",i.redlineLabel="\u9884\u8B66\u7EBF",i.echartsJson=""}function U(r){if(r){if(i.editingId=r.id||"",i.title=r.title||"\u81EA\u5B9A\u4E49\u6A21\u5757",i.description=r.description||"",r.renderer==="echarts"){i.baseType="custom_echarts";try{i.echartsJson=JSON.stringify(r.spec&&r.spec.option||{},null,2)}catch{i.echartsJson="{}"}}else{let y=r.spec&&r.spec.config||{};i.baseType=r.spec&&r.spec.widgetType||r.renderer||"pro_kline",y.secid&&(i.secid=y.secid),y.secidName&&(i.secidName=y.secidName),i.overlays={...Ze,...y.overlays||{}},y.group&&(i.group=y.group),y.rebasedLimit&&(i.rebasedLimit=Number(y.rebasedLimit)||90),(y.customSymbols||y.secids)&&(i.customSymbols=Se(y.customSymbols||y.secids)),y.preset&&(i.preset=y.preset),y.secid_a&&(i.secid_a=y.secid_a),y.name_a&&(i.name_a=y.name_a),y.secid_b&&(i.secid_b=y.secid_b),y.name_b&&(i.name_b=y.name_b),y.op&&(i.op=y.op),y.factor_pack&&(i.factor_pack=y.factor_pack),i.redline=y.redline??"",i.redlineLabel=y.redlineLabel||"\u9884\u8B66\u7EBF"}p.value="studio"}}function B(r){if(!(!r||!r.secid)&&(i.secid=r.secid,i.secidName=r.name||r.symbol||r.secid,!i.editingId)){let y=i.baseType==="pro_kline"?"\u5171\u632F K \u7EBF":i.baseType==="event_study"?"\u56E0\u5B50\u56DE\u6D4B":"\u5386\u53F2\u63A8\u6F14";i.title=`${i.secidName} \xB7 ${y}`}}function q(r){if(!(!r||!r.secid)&&!i.customSymbols.some(y=>y.secid===r.secid)){if(i.customSymbols.length>=6){se.info("\u6700\u591A\u9009\u62E9 6 \u53EA\u6807\u7684");return}i.customSymbols=[...i.customSymbols,{secid:r.secid,name:r.name||r.symbol||r.secid}],i.group="custom"}}function N(r){if(i.customSymbols.length<=2){se.info("\u81F3\u5C11\u4FDD\u7559 2 \u53EA\u5BF9\u6BD4\u6807\u7684");return}let y=i.customSymbols.findIndex(H=>H.secid===r);if(y<0)return;let J=i.customSymbols[y];i.customSymbols=i.customSymbols.filter(H=>H.secid!==r),Me({message:`\u5BF9\u6BD4\u6807\u7684\u300C${Ce(J.name||r)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){if(i.customSymbols.some(z=>z.secid===J.secid))return;let H=i.customSymbols.slice();H.splice(Math.min(y,H.length),0,J),i.customSymbols=H}})}function G(r){!r||!r.secid||(i.secid_a=r.secid,i.name_a=r.name||r.symbol||r.secid,i.preset="custom")}function te(r){!r||!r.secid||(i.secid_b=r.secid,i.name_b=r.name||r.symbol||r.secid,i.preset="custom")}function h(r){!r||!r.secid||n("toggle-watchlist",r)}function j(r){let y=b.value&&b.value.capturePng?b.value.capturePng():"";if(i.baseType==="custom_echarts"){if(!_.value){se.error("ECharts JSON \u683C\u5F0F\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u8BED\u6CD5");return}n("save-custom",{payload:{id:i.editingId||"",title:i.title.trim()||"\u81EA\u5B9A\u4E49\u56FE\u8868",description:i.description.trim()||"\u7528\u6237\u81EA\u5B9A\u4E49 ECharts \u6A21\u5757",category:"custom",renderer:"echarts",spec:{option:_.value},thumbnail:y,defaultW:12,defaultH:10},alsoAdd:r}),i.editingId="";return}n("save-custom",{payload:{id:i.editingId||"",title:i.title.trim()||"\u81EA\u5B9A\u4E49\u91CF\u5316\u6A21\u5757",description:i.description.trim()||"\u7528\u6237\u81EA\u5B9A\u4E49\u53C2\u6570\u6A21\u5757",category:"custom",renderer:i.baseType,spec:{widgetType:i.baseType,config:{...W.value}},thumbnail:y,defaultW:i.baseType==="pro_kline"?16:12,defaultH:i.baseType==="pro_kline"?14:11},alsoAdd:r}),i.editingId=""}function V(){let r=i.aiPrompt.trim()||"\u8BF7\u8C03\u7528\u884C\u60C5\u4E0E\u5B8F\u89C2\u5DE5\u5177\u83B7\u53D6\u6CAA\u6DF1300\u3001\u6807\u666E500\u4E0E\u9EC4\u91D1\u8FD1\u671F\u6570\u636E\uFF0C\u7528 render_visual \u7ED8\u5236\u4E00\u5F20\u4EA4\u4E92\u5F0F\u5BF9\u6BD4\u5206\u6790\u56FE\u5E76\u4FDD\u5B58\u5230\u6A21\u5757\u5E93\u548C\u770B\u677F";n("ask-ai-build",r),n("update:open",!1)}return{activeCat:p,searchQ:s,previewRef:b,studio:i,CATEGORIES:I,liveWidgetThumbStore:Ie,SYMBOL_PRESETS:Ge,REBASED_GROUPS:Ae,FORMULA_PRESETS:bt,FACTOR_PACKS:yt,filteredBuiltin:F,filteredCustom:E,studioConfig:W,resetStudio:Y,onEditCustom:U,onStudioPickMain:B,onStudioAddCompare:q,onStudioRemoveCompare:N,onStudioPickFormulaA:G,onStudioPickFormulaB:te,onQuickWatchlistPick:h,onSaveStudio:j,onAskAiBuild:V}},template:`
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
            <ui-input v-if="activeCat !== 'studio'" v-model:value="searchQ" size="small" allow-clear
                     placeholder="\u7B5B\u9009\u6A21\u5757\u2026" style="width:146px" />
          </div>
        </div>

        <div v-if="activeCat === 'studio'" class="wg-studio">
          <div class="wg-studio-form">
            <div class="wcd-sec" style="gap:8px">
              <div class="wcd-sec-title">AI \u56FE\u8868\u751F\u6210</div>
              <ui-textarea v-model:value="studio.aiPrompt" :rows="2"
                          placeholder="\u8F93\u5165\u9700\u8981\u5BF9\u6BD4\u7684\u8D44\u4EA7\u6216\u6307\u6807\u903B\u8F91\u2026" />
              <div style="display:flex;justify-content:flex-end">
                <ui-button type="primary" size="small" @click="onAskAiBuild">\u751F\u6210\u6A21\u5757</ui-button>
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
                <ui-select v-model:value="studio.baseType" aria-label="\u9009\u62E9\u57FA\u5E95\u6A21\u677F" size="small" :disabled="!!studio.editingId && studio.baseType === 'custom_echarts'">
                  <ui-select-option value="pro_kline">\u4E13\u4E1A K \u7EBF</ui-select-option>
                  <ui-select-option value="rebased_compare">\u6536\u76CA\u5BF9\u6BD4</ui-select-option>
                  <ui-select-option value="formula_spread">\u4EF7\u5DEE\u6BD4\u503C</ui-select-option>
                  <ui-select-option value="risk_drawdown">\u98CE\u9669\u56DE\u64A4</ui-select-option>
                  <ui-select-option value="corr_matrix">\u76F8\u5173\u6027\u77E9\u9635</ui-select-option>
                  <ui-select-option value="event_study">\u4E8B\u4EF6\u56DE\u6D4B</ui-select-option>
                  <ui-select-option value="analog_finder">\u8D70\u52BF\u7C7B\u6BD4</ui-select-option>
                  <ui-select-option v-if="studio.baseType === 'custom_echarts'" value="custom_echarts">\u81EA\u5B9A\u4E49\u56FE\u8868</ui-select-option>
                </ui-select>
                <span class="hint">\u6807\u9898</span>
                <ui-input v-model:value="studio.title" size="small" />
                <span class="hint">\u7B80\u4ECB</span>
                <ui-input v-model:value="studio.description" size="small" placeholder="\u6A21\u5757\u7B80\u4ECB" />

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
                    <ui-input v-model:value="studio.redline" size="small" placeholder="\u4EF7\u683C" style="width:96px" />
                    <ui-input v-model:value="studio.redlineLabel" size="small" placeholder="\u540D\u79F0" />
                  </div>
                </template>

                <template v-if="studio.baseType === 'rebased_compare'">
                  <span class="hint">\u6807\u7684\u7EC4</span>
                  <ui-select v-model:value="studio.group" aria-label="\u9009\u62E9\u5BF9\u6BD4\u7EC4" size="small">
                    <ui-select-option v-for="g in REBASED_GROUPS" :key="g.id" :value="g.id">{{ g.label }}</ui-select-option>
                    <ui-select-option value="custom">\u81EA\u5B9A\u4E49\u7EC4\u5408</ui-select-option>
                  </ui-select>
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
                  <ui-select v-model:value="studio.preset" aria-label="\u9009\u62E9\u5408\u6210\u516C\u5F0F" size="small">
                    <ui-select-option v-for="fp in FORMULA_PRESETS" :key="fp.id" :value="fp.id">{{ fp.label }}</ui-select-option>
                    <ui-select-option value="custom">\u81EA\u5B9A\u4E49\u53CC\u6807\u7684</ui-select-option>
                  </ui-select>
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
                  <ui-select v-model:value="studio.factor_pack" aria-label="\u9009\u62E9\u4E8B\u4EF6\u56E0\u5B50" size="small">
                    <ui-select-option v-for="pk in FACTOR_PACKS" :key="pk.id" :value="pk.id">{{ pk.label }}</ui-select-option>
                  </ui-select>
                </template>

                <template v-if="studio.baseType === 'custom_echarts'">
                  <span class="hint">\u914D\u7F6E</span>
                  <ui-textarea v-model:value="studio.echartsJson" :rows="6" class="ft-mono" style="font-size:11px" />
                </template>
              </div>
              <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:4px">
                <ui-button size="small" @click="onSaveStudio(false)">{{ studio.editingId ? '\u66F4\u65B0' : '\u4FDD\u5B58' }}</ui-button>
                <ui-button type="primary" size="small" @click="onSaveStudio(true)">{{ studio.editingId ? '\u66F4\u65B0\u5E76\u6DFB\u52A0' : '\u4FDD\u5B58\u5E76\u6DFB\u52A0' }}</ui-button>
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
  `};export{Tt as a,Ae as b,bt as c,Xa as d,pi as e,mi as f,gt as g,qt as h,Ht as i,vi as j,hi as k,bi as l};
