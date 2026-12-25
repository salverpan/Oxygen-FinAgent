import{a as Nn,b as Rs,c as Os,d as Ls,e as jc,f as Fc,g as Vc,h as Uc,i as Gc,j as Kc,k as Yc,l as Xc}from"./chunks/chunk-7U645OKZ.js";import"./chunks/chunk-RQAPBMUR.js";import{a as $c,b as Wc}from"./chunks/chunk-BAULMBV3.js";import{a as lo}from"./chunks/chunk-DITOOFPQ.js";import{a as qc,b as In}from"./chunks/chunk-CTBKGFEL.js";import{$ as Tc,A as cc,B as pc,C as fc,D as mc,E as hc,Ea as Oc,F as gc,G as vc,H as Bn,I as Eo,J as bc,K as Gn,L as yc,M as no,N as Ro,O as wc,Oa as Lc,P as Oo,Q as xc,Qa as Hc,R as kc,S as $i,T as Wi,U as _c,V as _i,W as Sc,X as Mc,Y as Ac,Z as Lo,_ as Cc,a as V0,aa as zc,b as Ei,ba as Si,c as Ri,ca as qe,d as Oi,da as ui,e as U0,ea as mn,f as G0,fa as fr,g as K0,ga as nr,h as Y0,ha as Ec,i as X0,ia as ne,j as J0,ja as Rc,k as Q0,l as Ps,m as Es,n as Z0,o as Hi,p as qi,q as Po,r as ec,s as tc,t as rc,u as ac,v as nc,w as ic,x as oc,y as sc,z as lc}from"./chunks/chunk-AQBQW2AU.js";import{a as Ho,b as io,c as oo,d as ln,e as K,f as di,g as Bc,h as qo,i as so,j as Nc,k as Ic,l as Dc,m as $o,n as pi,o as Pc}from"./chunks/chunk-ZITNLKUY.js";import{e as Li}from"./chunks/chunk-EXQGGBMY.js";import"./chunks/chunk-RK6KSCUE.js";import{c as uc,f as dc}from"./chunks/chunk-GPN5HTE5.js";import"./chunks/chunk-XTUKR2XR.js";import{$ as ie,A as q0,E as pt,F as $0,G as Ua,I as fn,M as za,P as qr,R as Do,S as W0,T as Ra,U as Ft,W as li,Z as ma,_ as Is,aa as Me,ba as Xe,c as Ea,ca as He,d as Ve,da as rt,f as lt,ga as Oa,ha as ot,ia as Ga,j as st,ka as V,la as ha,na as ci,p as R,q as ki,qa as j0,ra as ga,s as F,sa as Ds,ta as F0,x as Ct,y as at,z as H0}from"./chunks/chunk-FQOBZPHV.js";import"./chunks/chunk-VC46IEJQ.js";var kf=["type","value","placeholder","disabled"],_f=["type","value","placeholder","disabled"],co=Object.assign({inheritAttrs:!1},{__name:"Input",props:{modelValue:{type:[String,Number],default:void 0},value:{type:[String,Number],default:void 0},type:{type:String,default:"text"},size:{type:String,default:"default"},placeholder:{type:String,default:""},disabled:{type:Boolean,default:!1},allowClear:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0},style:{type:[String,Array,Object],default:void 0}},emits:["update:modelValue","update:value","input","change","keydown","pressEnter","blur","focus"],setup(t,{expose:e,emit:r}){let a=t,n=r,o=R(null),l=V(()=>a.modelValue!==void 0?a.modelValue:a.value!==void 0?a.value:""),p=V(()=>a.size==="small"||a.size==="sm"?"h-7 px-2.5 text-xs":a.size==="large"||a.size==="lg"?"h-10 px-3.5 text-sm":"h-8 px-3 text-[13px]");function g(D,I){n("update:modelValue",D),n("update:value",D),I&&n("input",I)}function v(D){g(D.target.value,D)}function _(D){n("change",D)}function z(D){n("keydown",D),D.key==="Enter"&&!D.isComposing&&n("pressEnter",D)}function y(){a.disabled||(g("",null),n("change",""),o.value?.focus())}return e({focus:()=>o.value?.focus(),blur:()=>o.value?.blur(),select:()=>o.value?.select(),input:o}),(D,I)=>t.allowClear?(ie(),Me("div",{key:0,"data-slot":"input-wrapper",class:Ve(F(qe)("ui-input-wrap relative inline-flex w-full items-center",a.class)),style:Ea(a.style)},[He("input",Ga({ref_key:"inputEl",ref:o},D.$attrs,{"data-slot":"input",type:t.type,value:l.value??"",placeholder:t.placeholder,disabled:t.disabled,class:F(qe)("ui-input flex w-full rounded-md border border-input bg-card text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 pr-7",p.value),onInput:v,onChange:_,onKeydown:z,onBlur:I[0]||(I[0]=L=>n("blur",L)),onFocus:I[1]||(I[1]=L=>n("focus",L))}),null,16,kf),!t.disabled&&l.value!==""&&l.value!==null&&l.value!==void 0?(ie(),Me("button",{key:0,type:"button",tabindex:"-1","aria-label":"Clear",class:"absolute right-2 inline-flex h-4 w-4 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer border-0 bg-transparent p-0",onMousedown:I[2]||(I[2]=ga(()=>{},["prevent"])),onClick:y},[rt(F(Si),{class:"h-3 w-3"})],32)):ot("v-if",!0)],6)):(ie(),Me("input",Ga({key:1,ref_key:"inputEl",ref:o},D.$attrs,{"data-slot":"input",type:t.type,value:l.value??"",placeholder:t.placeholder,disabled:t.disabled,style:a.style,class:F(qe)("ui-input flex w-full rounded-md border border-input bg-card text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",p.value,a.class),onInput:v,onChange:_,onKeydown:z,onBlur:I[3]||(I[3]=L=>n("blur",L)),onFocus:I[4]||(I[4]=L=>n("focus",L))}),null,16,_f))}});var Sf=["type","value","placeholder","disabled"],Mf=["disabled","aria-label"],Hs=Object.assign({inheritAttrs:!1},{__name:"PasswordInput",props:{modelValue:{type:[String,Number],default:void 0},value:{type:[String,Number],default:void 0},size:{type:String,default:"default"},placeholder:{type:String,default:""},disabled:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0},style:{type:[String,Array,Object],default:void 0}},emits:["update:modelValue","update:value","input","change","keydown","pressEnter","blur","focus"],setup(t,{expose:e,emit:r}){let a=t,n=r,o=R(!1),l=R(null),p=V(()=>a.modelValue!==void 0?a.modelValue:a.value!==void 0?a.value:""),g=V(()=>a.size==="small"||a.size==="sm"?"h-7 px-2.5 text-xs":a.size==="large"||a.size==="lg"?"h-10 px-3.5 text-sm":"h-8 px-3 text-[13px]");function v(z){let y=z.target.value;n("update:modelValue",y),n("update:value",y),n("input",z)}function _(z){n("keydown",z),z.key==="Enter"&&!z.isComposing&&n("pressEnter",z)}return e({focus:()=>l.value?.focus(),blur:()=>l.value?.blur(),input:l}),(z,y)=>(ie(),Me("div",{"data-slot":"input-password",class:Ve(F(qe)("ui-input-wrap relative inline-flex w-full items-center",a.class)),style:Ea(a.style)},[He("input",Ga({ref_key:"inputEl",ref:l},z.$attrs,{"data-slot":"input",type:o.value?"text":"password",value:p.value??"",placeholder:t.placeholder,disabled:t.disabled,autocomplete:"off",class:F(qe)("ui-input flex w-full rounded-md border border-input bg-card text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 pr-8",g.value),onInput:v,onChange:y[0]||(y[0]=D=>n("change",D)),onKeydown:_,onBlur:y[1]||(y[1]=D=>n("blur",D)),onFocus:y[2]||(y[2]=D=>n("focus",D))}),null,16,Sf),He("button",{type:"button",tabindex:"-1",disabled:t.disabled,"aria-label":o.value?"Hide password":"Show password",class:"absolute right-2 inline-flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:text-foreground cursor-pointer border-0 bg-transparent p-0",onMousedown:y[3]||(y[3]=ga(()=>{},["prevent"])),onClick:y[4]||(y[4]=D=>o.value=!o.value)},[o.value?(ie(),Xe(F(xc),{key:0,class:"h-3.5 w-3.5"})):(ie(),Xe(F(kc),{key:1,class:"h-3.5 w-3.5"}))],40,Mf)],6))}});var qs={__name:"InputGroup",props:{compact:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t;return(r,a)=>(ie(),Me("div",{"data-slot":"input-group",class:Ve(F(qe)("ui-input-group flex w-full items-stretch",t.compact?"[&>*:first-child]:rounded-r-none [&>*:last-child]:rounded-l-none [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:not(:first-child)]:-ml-px":"gap-2",e.class))},[Ft(r.$slots,"default")],2))}};var Af=["rows","value","placeholder","disabled"],$s=Object.assign({inheritAttrs:!1},{__name:"Textarea",props:{modelValue:{type:[String,Number],default:void 0},value:{type:[String,Number],default:void 0},rows:{type:[Number,String],default:3},autoSize:{type:[Boolean,Object],default:!1},size:{type:String,default:"default"},placeholder:{type:String,default:""},disabled:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0},style:{type:[String,Array,Object],default:void 0}},emits:["update:modelValue","update:value","input","change","keydown","blur","focus"],setup(t,{expose:e,emit:r}){let a=t,n=r,o=R(null),l=V(()=>a.modelValue!==void 0?a.modelValue:a.value!==void 0?a.value:""),p=V(()=>typeof a.autoSize=="object"&&a.autoSize?.minRows?Number(a.autoSize.minRows)||2:Number(a.rows)||3),g=V(()=>typeof a.autoSize=="object"&&a.autoSize?.maxRows&&Number(a.autoSize.maxRows)||0);function v(){if(!a.autoSize||!o.value)return;let z=o.value,y=typeof window<"u"?window.getComputedStyle(z):null,D=y&&parseFloat(y.lineHeight)||20,I=y?(parseFloat(y.paddingTop)||0)+(parseFloat(y.paddingBottom)||0):14,L=y?(parseFloat(y.borderTopWidth)||0)+(parseFloat(y.borderBottomWidth)||0):2;z.style.height="auto";let U=p.value*D+I+L,j=g.value>0?g.value*D+I+L:1/0,we=Math.max(U,Math.min(z.scrollHeight+L,j));z.style.height=`${Math.ceil(we)}px`,z.style.overflowY=z.scrollHeight+L>j?"auto":"hidden"}pt([l,()=>a.autoSize],()=>{Ct(v)}),za(()=>{a.autoSize&&Ct(v)});function _(z){let y=z.target.value;n("update:modelValue",y),n("update:value",y),n("input",z),a.autoSize&&v()}return e({focus:()=>o.value?.focus(),blur:()=>o.value?.blur(),textarea:o}),(z,y)=>(ie(),Me("textarea",Ga({ref_key:"elRef",ref:o},z.$attrs,{"data-slot":"textarea",rows:p.value,value:l.value??"",placeholder:t.placeholder,disabled:t.disabled,style:a.style,class:F(qe)("ui-textarea flex w-full rounded-md border border-input bg-card px-3 py-2 text-[13px] leading-relaxed text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",t.size==="small"||t.size==="sm"?"px-2.5 py-1.5 text-xs":"",t.autoSize?"resize-none":"resize-y",a.class),onInput:_,onChange:y[0]||(y[0]=D=>n("change",D)),onKeydown:y[1]||(y[1]=D=>n("keydown",D)),onBlur:y[2]||(y[2]=D=>n("blur",D)),onFocus:y[3]||(y[3]=D=>n("focus",D))}),null,16,Af))}});var Cf=["value","placeholder","disabled"],Tf={class:"flex w-5 shrink-0 flex-col border-l border-border bg-muted/40"},zf=["disabled"],Bf=["disabled"],Ws=Object.assign({inheritAttrs:!1},{__name:"InputNumber",props:{modelValue:{type:[Number,String],default:void 0},value:{type:[Number,String],default:void 0},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},step:{type:Number,default:1},size:{type:String,default:"default"},placeholder:{type:String,default:""},disabled:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0},style:{type:[String,Array,Object],default:void 0}},emits:["update:modelValue","update:value","change"],setup(t,{emit:e}){let r=t,a=e,n=V(()=>r.modelValue!==void 0?r.modelValue:r.value!==void 0?r.value:null),o=R(n.value===null||n.value===void 0?"":String(n.value)),l=R(!1);pt(n,I=>{l.value||(o.value=I==null||I===""?"":String(I))});let p=V(()=>r.size==="small"||r.size==="sm"?"h-7 text-xs":r.size==="large"||r.size==="lg"?"h-10 text-sm":"h-8 text-[13px]");function g(I){let L=I;Number.isFinite(r.min)&&L<r.min&&(L=r.min),Number.isFinite(r.max)&&L>r.max&&(L=r.max);let U=String(r.step||1),j=U.indexOf("."),we=j>=0?Math.max(4,U.length-j-1):6;return Number(L.toFixed(we))}function v(I,L=!1){let U=String(I??"").trim();if(!U){a("update:modelValue",null),a("update:value",null),a("change",null);return}let j=Number(U);if(!Number.isFinite(j))return;let we=L?g(j):j;L&&(o.value=String(we)),a("update:modelValue",we),a("update:value",we),a("change",we)}function _(I){o.value=I.target.value;let L=o.value.trim();if(L===""||L==="-"||L.endsWith(".")){L===""&&v("",!1);return}let U=Number(L);Number.isFinite(U)&&(a("update:modelValue",U),a("update:value",U),a("change",U))}function z(){l.value=!1;let I=String(o.value??"").trim();if(!I||I==="-"||!Number.isFinite(Number(I))){I?o.value=n.value===null||n.value===void 0?"":String(n.value):(o.value="",v("",!0));return}v(I,!0)}function y(I){if(r.disabled)return;let L=Number.isFinite(Number(n.value))&&n.value!==""&&n.value!==null?Number(n.value):Number.isFinite(r.min)?r.min:0,U=Number(r.step)||1,j=g(L+I*U);o.value=String(j),a("update:modelValue",j),a("update:value",j),a("change",j)}function D(I){I.key==="ArrowUp"?(I.preventDefault(),y(1)):I.key==="ArrowDown"?(I.preventDefault(),y(-1)):I.key==="Enter"&&v(o.value,!0)}return(I,L)=>(ie(),Me("div",{"data-slot":"input-number",style:Ea(r.style),class:Ve(F(qe)("ui-input-number group relative inline-flex w-full items-stretch overflow-hidden rounded-md border border-input bg-card text-foreground shadow-2xs transition-colors focus-within:ring-2 focus-within:ring-ring",t.disabled?"opacity-50 cursor-not-allowed":"",p.value,r.class))},[He("input",Ga(I.$attrs,{type:"text",inputmode:"decimal",value:o.value,placeholder:t.placeholder,disabled:t.disabled,class:"w-full min-w-0 flex-1 border-0 bg-transparent px-2.5 text-inherit text-foreground tabular-nums placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed",onFocus:L[0]||(L[0]=U=>l.value=!0),onBlur:z,onInput:_,onKeydown:D}),null,16,Cf),He("div",Tf,[He("button",{type:"button",tabindex:"-1",disabled:t.disabled||Number.isFinite(t.max)&&Number(n.value)>=t.max,"aria-label":"Increment",class:"flex flex-1 items-center justify-center border-0 border-b border-border bg-transparent p-0 text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-40 cursor-pointer",onMousedown:L[1]||(L[1]=ga(U=>y(1),["prevent"]))},[rt(F(yc),{class:"h-2.5 w-2.5"})],40,zf),He("button",{type:"button",tabindex:"-1",disabled:t.disabled||Number.isFinite(t.min)&&n.value!==null&&n.value!==""&&Number(n.value)<=t.min,"aria-label":"Decrement",class:"flex flex-1 items-center justify-center border-0 bg-transparent p-0 text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-40 cursor-pointer",onMousedown:L[2]||(L[2]=ga(U=>y(-1),["prevent"]))},[rt(F(Eo),{class:"h-2.5 w-2.5"})],40,Bf)])],6))}});var Nf=["aria-expanded","disabled"],If={class:"inline-flex shrink-0 items-center gap-0.5"},Df={key:0,class:"flex items-center gap-1.5 border-b border-border px-2.5 py-1.5"},Pf={key:0,class:"px-2.5 py-4 text-center text-xs text-muted-foreground"},Ef={key:0,class:"px-2 py-1.5 text-[11px] font-semibold tracking-wide text-muted-foreground select-none"},Rf=["data-opt-idx","aria-selected","onMouseenter","onClick"],Of={class:"truncate"},js=Object.assign({inheritAttrs:!1},{__name:"Select",props:{modelValue:{type:[String,Number,Boolean],default:void 0},value:{type:[String,Number,Boolean],default:void 0},options:{type:Array,default:void 0},placeholder:{type:String,default:"\u8BF7\u9009\u62E9"},size:{type:String,default:"default"},disabled:{type:Boolean,default:!1},allowClear:{type:Boolean,default:!1},showSearch:{type:Boolean,default:!1},bordered:{type:Boolean,default:!0},class:{type:[String,Array,Object],default:void 0},style:{type:[String,Array,Object],default:void 0}},emits:["update:modelValue","update:value","change"],setup(t,{emit:e}){let r=t,a=e,n=li(),o=R(!1),l=R(""),p=R(-1),g=R(null),v=R(null),_=V(()=>r.modelValue!==void 0?r.modelValue:r.value);function z($){if($==null)return"";if(typeof $=="string"||typeof $=="number")return String($);if(Array.isArray($))return $.map(z).join("");if(typeof $=="object"){if($.type===Is)return"";if(typeof $.children=="string"||typeof $.children=="number")return String($.children);if(Array.isArray($.children))return z($.children);if($.children&&typeof $.children.default=="function")return z($.children.default())}return""}let y=V(()=>{let $=[],ee=0;if(Array.isArray(r.options)&&r.options.length){for(let ze of r.options)if(ze&&typeof ze=="object"){let bt="value"in ze?ze.value:ze.id,$e=ze.label??String(bt??"");$.push({uid:`opt-${ee++}`,value:bt,label:String($e),disabled:!!ze.disabled,group:ze.group||""})}else $.push({uid:`opt-${ee++}`,value:ze,label:String(ze??""),disabled:!1,group:""});return $}function Ie(ze,bt=""){if(Array.isArray(ze))for(let $e of ze){if(!$e||$e.type===Is)continue;if($e.type===ma&&Array.isArray($e.children)){Ie($e.children,bt);continue}let ft=$e.type;if(ft&&(ft.__isUiSelectOptGroup||ft.name==="UiSelectOptGroup")){let dt=$e.props&&$e.props.label||bt,mt=$e.children&&typeof $e.children.default=="function"?$e.children.default():$e.children;Ie(Array.isArray(mt)?mt:[mt],dt);continue}if(ft&&(ft.__isUiSelectOption||ft.name==="UiSelectOption"||ft==="option")){let dt=$e.props||{},mt="value"in dt?dt.value:"",yt=!!(dt.disabled===""||dt.disabled),Vt=$e.children&&typeof $e.children.default=="function"?$e.children.default():$e.children,wt=(dt.label??z(Vt)).replace(/\s+/g," ").trim();$.push({uid:`opt-${ee++}`,value:mt,label:wt||String(mt??""),disabled:yt,group:bt})}}}let Ue=n.default?n.default():[];return Ie(Ue,""),$});function D($,ee){return $===ee?!0:$==null||ee===void 0||ee===null?!1:String($)===String(ee)&&typeof $==typeof ee}let I=V(()=>{let $=_.value;if($==null)return null;let ee=y.value.find(Ie=>D(Ie.value,$));return ee||($===""?null:y.value.find(Ie=>String(Ie.value)===String($))||null)}),L=V(()=>I.value?!(r.allowClear&&I.value.value===""):_.value!==void 0&&_.value!==null&&_.value!==""),U=V(()=>{if(I.value)return I.value.label;let $=_.value;return $!=null&&$!==""?String($):""}),j=V(()=>{let $=l.value.trim().toLowerCase();return $?y.value.filter(ee=>ee.label.toLowerCase().includes($)||String(ee.value??"").toLowerCase().includes($)||ee.group&&ee.group.toLowerCase().includes($)):y.value}),we=V(()=>{let $=[],ee=null;for(let Ie=0;Ie<j.value.length;Ie+=1){let Ue=j.value[Ie],ze=Ue.group||"";(!ee||ee.label!==ze)&&(ee={label:ze,items:[]},$.push(ee)),ee.items.push({...Ue,flatIndex:Ie})}return $}),de=V(()=>r.size==="small"||r.size==="sm"?"h-7 px-2.5 text-xs":r.size==="large"||r.size==="lg"?"h-10 px-3.5 text-sm":"h-8 px-3 text-[13px]");pt(o,$=>{if($){l.value="";let ee=j.value.findIndex(Ie=>I.value&&Ie.uid===I.value.uid);p.value=ee>=0?ee:0,Ct(()=>{r.showSearch&&g.value&&g.value.focus(),xe()})}}),pt(l,()=>{p.value=j.value.length?0:-1});function xe(){if(!v.value||p.value<0)return;let $=v.value.querySelector(`[data-opt-idx="${p.value}"]`);$&&typeof $.scrollIntoView=="function"&&$.scrollIntoView({block:"nearest"})}function te($){!$||$.disabled||(a("update:modelValue",$.value),a("update:value",$.value),a("change",$.value),o.value=!1)}function Oe($){$.stopPropagation(),$.preventDefault(),!r.disabled&&(a("update:modelValue",void 0),a("update:value",void 0),a("change",void 0),o.value=!1)}function E($){if(r.disabled)return;if(!o.value){($.key==="ArrowDown"||$.key==="ArrowUp"||$.key==="Enter"||$.key===" ")&&($.preventDefault(),o.value=!0);return}let ee=j.value.length;$.key==="ArrowDown"?($.preventDefault(),ee>0&&(p.value=(p.value+1)%ee,Ct(xe))):$.key==="ArrowUp"?($.preventDefault(),ee>0&&(p.value=(p.value-1+ee)%ee,Ct(xe))):$.key==="Enter"?($.preventDefault(),p.value>=0&&p.value<ee&&te(j.value[p.value])):$.key==="Escape"&&($.preventDefault(),o.value=!1)}return($,ee)=>(ie(),Xe(F(Li),{open:o.value,"onUpdate:open":ee[4]||(ee[4]=Ie=>o.value=Ie)},{default:at(()=>[rt(F(Po),{"as-child":"",disabled:t.disabled},{default:at(()=>[He("button",Ga($.$attrs,{type:"button",role:"combobox","data-slot":"select-trigger","aria-expanded":o.value,disabled:t.disabled,style:r.style,class:F(qe)("ui-select-trigger group inline-flex w-full items-center justify-between gap-1.5 rounded-md text-left font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer select-none",t.bordered?"border border-input bg-card text-foreground shadow-2xs hover:bg-accent/40":"border border-transparent bg-transparent text-foreground hover:bg-accent/60 shadow-none",de.value,r.class),onKeydown:E}),[He("span",{class:Ve(F(qe)("min-w-0 flex-1 truncate",!U.value&&!(I.value&&I.value.value==="")?"text-muted-foreground":"text-foreground"))},lt(U.value||t.placeholder),3),He("span",If,[t.allowClear&&L.value&&!t.disabled?(ie(),Me("span",{key:0,role:"button",tabindex:"-1","aria-label":"Clear",class:"inline-flex h-4 w-4 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground",onMousedown:ee[0]||(ee[0]=ga(()=>{},["stop","prevent"])),onClick:Oe},[rt(F(Si),{class:"h-3 w-3"})],32)):ot("v-if",!0),rt(F(Eo),{class:"h-3.5 w-3.5 text-muted-foreground opacity-75 transition-transform duration-150 group-data-[state=open]:rotate-180"})])],16,Nf)]),_:1},8,["disabled"]),rt(F(qi),null,{default:at(()=>[rt(F(Hi),{"data-slot":"select-content","data-shadcn-portal":"true",align:"start","side-offset":4,"collision-padding":8,style:{"z-index":"1400","min-width":"var(--reka-popover-trigger-width)","max-width":"min(420px, 92vw)"},class:"overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-lg outline-none",onKeydown:E},{default:at(()=>[t.showSearch?(ie(),Me("div",Df,[rt(F(Lo),{class:"h-3.5 w-3.5 shrink-0 text-muted-foreground"}),H0(He("input",{ref_key:"searchInputEl",ref:g,"onUpdate:modelValue":ee[1]||(ee[1]=Ie=>l.value=Ie),type:"text",placeholder:"\u641C\u7D22\u9009\u9879\u2026",class:"h-6 w-full border-0 bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"},null,512),[[j0,l.value]]),l.value?(ie(),Me("button",{key:0,type:"button",class:"inline-flex h-4 w-4 items-center justify-center rounded text-muted-foreground hover:text-foreground border-0 bg-transparent p-0 cursor-pointer",onClick:ee[2]||(ee[2]=Ie=>l.value="")},[rt(F(Si),{class:"h-3 w-3"})])):ot("v-if",!0)])):ot("v-if",!0),He("div",{ref_key:"listEl",ref:v,role:"listbox",class:"max-h-64 overflow-y-auto p-1"},[j.value.length?ot("v-if",!0):(ie(),Me("div",Pf," \u65E0\u5339\u914D\u9009\u9879 ")),(ie(!0),Me(ma,null,Ra(we.value,(Ie,Ue)=>(ie(),Me(ma,{key:"grp-"+Ue},[Ie.label?(ie(),Me("div",Ef,lt(Ie.label),1)):ot("v-if",!0),(ie(!0),Me(ma,null,Ra(Ie.items,ze=>(ie(),Me("div",{key:ze.uid,role:"option","data-opt-idx":ze.flatIndex,"aria-selected":!!(I.value&&I.value.uid===ze.uid),class:Ve(F(qe)("relative flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-sm py-1.5 pl-2.5 pr-2 text-[13px] outline-none transition-colors",ze.disabled?"pointer-events-none opacity-45":"",ze.flatIndex===p.value?"bg-accent text-accent-foreground":"text-popover-foreground hover:bg-accent/70",I.value&&I.value.uid===ze.uid?"font-medium":"")),onMouseenter:bt=>p.value=ze.flatIndex,onMousedown:ee[3]||(ee[3]=ga(()=>{},["prevent"])),onClick:bt=>te(ze)},[He("span",Of,lt(ze.label),1),I.value&&I.value.uid===ze.uid?(ie(),Xe(F(Bn),{key:0,class:"h-3.5 w-3.5 shrink-0 text-primary"})):ot("v-if",!0)],42,Rf))),128))],64))),128))],512)]),_:1})]),_:1})]),_:1},8,["open"]))}});var Fs=Ua({name:"UiSelectOption",__isUiSelectOption:!0,props:{value:{type:[String,Number,Boolean],default:""},label:{type:String,default:void 0},disabled:{type:Boolean,default:!1}},setup(t,{slots:e}){return()=>e.default?e.default():null}}),Vs=Ua({name:"UiSelectOptGroup",__isUiSelectOptGroup:!0,props:{label:{type:String,default:""}},setup(t,{slots:e}){return()=>e.default?e.default():null}});var Lf=["value","placeholder","disabled"],Hf=["onMouseenter","onMousedown"],qf={class:"truncate"},Us=Object.assign({inheritAttrs:!1},{__name:"AutoComplete",props:{modelValue:{type:[String,Number],default:void 0},value:{type:[String,Number],default:void 0},options:{type:Array,default:()=>[]},placeholder:{type:String,default:""},size:{type:String,default:"default"},disabled:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0},style:{type:[String,Array,Object],default:void 0}},emits:["update:modelValue","update:value","change","select"],setup(t,{emit:e}){let r=t,a=e,n=R(!1),o=R(-1),l=R(null),p=V(()=>r.modelValue!==void 0?String(r.modelValue??""):r.value!==void 0?String(r.value??""):""),g=V(()=>(r.options||[]).map(U=>{if(U&&typeof U=="object"){let we=String(U.value??U.label??"");return{value:we,label:String(U.label??we)}}let j=String(U??"");return{value:j,label:j}}).filter(U=>U.value!=="")),v=V(()=>{let U=p.value.trim().toLowerCase();return U?g.value.filter(j=>j.label.toLowerCase().includes(U)||j.value.toLowerCase().includes(U)):g.value}),_=V(()=>r.size==="small"||r.size==="sm"?"h-7 px-2.5 text-xs":r.size==="large"||r.size==="lg"?"h-10 px-3.5 text-sm":"h-8 px-3 text-[13px]");function z(U){a("update:modelValue",U),a("update:value",U),a("change",U)}function y(U){z(U.target.value),v.value.length&&(n.value=!0,o.value=0)}function D(){!r.disabled&&v.value.length&&(n.value=!0)}function I(U){z(U.value),a("select",U.value),n.value=!1}function L(U){let j=v.value.length;if(U.key==="ArrowDown"){if(!n.value&&j>0){n.value=!0,o.value=0,U.preventDefault();return}j>0&&(U.preventDefault(),o.value=(o.value+1)%j)}else U.key==="ArrowUp"&&n.value&&j>0?(U.preventDefault(),o.value=(o.value-1+j)%j):U.key==="Enter"&&n.value&&o.value>=0&&o.value<j?(U.preventDefault(),I(v.value[o.value])):U.key==="Escape"&&n.value&&(U.preventDefault(),n.value=!1)}return(U,j)=>(ie(),Xe(F(Li),{open:n.value,"onUpdate:open":j[1]||(j[1]=we=>n.value=we)},{default:at(()=>[rt(F(Z0),{"as-child":""},{default:at(()=>[He("input",Ga({ref_key:"inputEl",ref:l},U.$attrs,{type:"text","data-slot":"autocomplete-input",value:p.value,placeholder:t.placeholder,disabled:t.disabled,style:r.style,autocomplete:"off",class:F(qe)("ui-input flex w-full rounded-md border border-input bg-card text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",_.value,r.class),onInput:y,onFocus:D,onKeydown:L}),null,16,Lf)]),_:1}),rt(F(qi),null,{default:at(()=>[v.value.length>0?(ie(),Xe(F(Hi),{key:0,"data-slot":"combobox-content","data-shadcn-portal":"true",align:"start","side-offset":4,"collision-padding":8,style:{"z-index":"1400",width:"var(--reka-popover-trigger-width, var(--reka-popper-anchor-width, 200px))"},class:"max-h-56 overflow-y-auto rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg outline-none",onOpenAutoFocus:j[0]||(j[0]=ga(()=>{},["prevent"]))},{default:at(()=>[(ie(!0),Me(ma,null,Ra(v.value,(we,de)=>(ie(),Me("div",{key:we.value,role:"option",class:Ve(F(qe)("flex w-full cursor-pointer select-none items-center rounded-sm px-2.5 py-1.5 text-[13px] transition-colors",de===o.value?"bg-accent text-accent-foreground":"text-popover-foreground hover:bg-accent/70")),onMouseenter:xe=>o.value=de,onMousedown:ga(xe=>I(we),["prevent"])},[He("span",qf,lt(we.label),1)],42,Hf))),128))]),_:1})):ot("v-if",!0)]),_:1})]),_:1},8,["open"]))}});var Gs={__name:"Badge",props:{variant:{type:String,default:void 0},color:{type:String,default:void 0},closable:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},emits:["close"],setup(t,{emit:e}){let r=t,a=e,n={blue:"border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-blue-400",geekblue:"border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",cyan:"border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-400",green:"border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",success:"border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",orange:"border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-400",gold:"border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-400",warning:"border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-400",red:"border-red-500/25 bg-red-500/10 text-red-600 dark:text-red-400",error:"border-red-500/25 bg-red-500/10 text-red-600 dark:text-red-400",purple:"border-purple-500/25 bg-purple-500/10 text-purple-600 dark:text-purple-400",magenta:"border-pink-500/25 bg-pink-500/10 text-pink-600 dark:text-pink-400",default:""},o=V(()=>!r.color||r.color==="default"?"":n[r.color]||""),l=V(()=>{if(r.color&&!n[r.color]&&r.color!=="default"&&(r.color.startsWith("#")||r.color.startsWith("rgb")))return{borderColor:r.color,color:r.color}});function p(g){g.stopPropagation(),a("close",g)}return(g,v)=>(ie(),Me("span",{"data-slot":"badge",style:Ea(l.value),class:Ve(F(qe)(F(Ks)({variant:r.variant||"secondary"}),o.value,r.class))},[Ft(g.$slots,"default"),t.closable?(ie(),Me("button",{key:0,type:"button","aria-label":"Remove",class:"ml-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm opacity-70 hover:bg-foreground/10 hover:opacity-100 border-0 bg-transparent p-0 text-inherit cursor-pointer",onClick:p},[rt(F(Si),{class:"h-2.5 w-2.5"})])):ot("v-if",!0)],6))}};var Ks=V0("ui-badge inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium leading-tight whitespace-nowrap transition-colors select-none",{variants:{variant:{default:"border-transparent bg-primary/12 text-primary",secondary:"border-border bg-muted text-muted-foreground",destructive:"border-destructive/25 bg-destructive/10 text-destructive",outline:"border-border bg-transparent text-foreground"}},defaultVariants:{variant:"secondary"}});var $f={key:0,class:"flex shrink-0 items-center"},Wf={class:"min-w-0 flex-1"},jf={key:0,class:"leading-snug"},Ff={key:1,class:"mt-0.5 text-xs text-muted-foreground"},Vf={key:1,class:"flex shrink-0 items-center gap-1.5"},Ys={__name:"Alert",props:{variant:{type:String,default:void 0},type:{type:String,default:"info"},message:{type:String,default:""},description:{type:String,default:""},showIcon:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t,r=li(),a=V(()=>{let l=e.variant||e.type||"default";return l==="destructive"||l==="error"?"error":l==="warning"?"warning":l==="success"?"success":l==="info"?"info":"default"}),n=V(()=>{switch(a.value){case"error":return"border-destructive/30 bg-destructive/8 text-destructive";case"warning":return"border-amber-500/30 bg-amber-500/10 text-foreground";case"success":return"border-emerald-500/30 bg-emerald-500/10 text-foreground";case"info":return"border-primary/25 bg-primary/8 text-foreground";default:return"border-border bg-card text-foreground"}}),o=V(()=>!!r.action);return(l,p)=>(ie(),Me("div",{role:"alert","data-slot":"alert",class:Ve(F(qe)("ui-alert relative flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-[13px]",n.value,e.class))},[t.showIcon||F(r).icon?(ie(),Me("div",$f,[Ft(l.$slots,"icon",{},()=>[a.value==="error"?(ie(),Xe(F(no),{key:0,class:"h-4 w-4 text-destructive"})):a.value==="warning"?(ie(),Xe(F(Tc),{key:1,class:"h-4 w-4 text-amber-500"})):a.value==="success"?(ie(),Xe(F(Ro),{key:2,class:"h-4 w-4 text-emerald-500"})):(ie(),Xe(F(_c),{key:3,class:"h-4 w-4 text-primary"}))])])):ot("v-if",!0),He("div",Wf,[F(r).message||t.message?(ie(),Me("div",jf,[Ft(l.$slots,"message",{},()=>[Oa(lt(t.message),1)])])):ot("v-if",!0),F(r).description||t.description?(ie(),Me("div",Ff,[Ft(l.$slots,"description",{},()=>[Oa(lt(t.description),1)])])):ot("v-if",!0),Ft(l.$slots,"default")]),o.value?(ie(),Me("div",Vf,[Ft(l.$slots,"action")])):ot("v-if",!0)],2))}};var Uf={key:0,class:"shrink-0 text-xs tabular-nums text-muted-foreground"},Xs={__name:"Progress",props:{modelValue:{type:Number,default:void 0},percent:{type:Number,default:0},status:{type:String,default:"normal"},size:{type:String,default:"default"},showInfo:{type:Boolean,default:!0},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t,r=V(()=>{let n=e.modelValue!==void 0?e.modelValue:e.percent,o=Number(n)||0;return Math.max(0,Math.min(100,Math.round(o)))}),a=V(()=>e.status==="exception"?"bg-destructive":e.status==="success"||r.value>=100?"bg-emerald-500":"bg-primary");return(n,o)=>(ie(),Me("div",{"data-slot":"progress-wrapper",class:Ve(F(qe)("ui-progress flex w-full items-center gap-2",e.class))},[rt(F(ec),{"data-slot":"progress","model-value":r.value,max:100,class:Ve(F(qe)("relative flex-1 overflow-hidden rounded-full bg-muted",t.size==="small"||t.size==="sm"?"h-1.5":"h-2"))},{default:at(()=>[rt(F(tc),{"data-slot":"progress-indicator",class:Ve(F(qe)("h-full w-full flex-1 transition-transform duration-200 ease-out",a.value)),style:Ea(`transform: translateX(-${100-r.value}%);`)},null,8,["class","style"])]),_:1},8,["model-value","class"]),t.showInfo?(ie(),Me("span",Uf,lt(r.value)+"% ",1)):ot("v-if",!0)],2))}};var Js={__name:"Checkbox",props:{modelValue:{type:Boolean,default:void 0},checked:{type:Boolean,default:void 0},disabled:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},emits:["update:modelValue","update:checked","change"],setup(t,{emit:e}){let r=t,a=e,n=li(),o=V(()=>r.modelValue!==void 0?!!r.modelValue:!!r.checked);function l(p){let g=!!p;a("update:modelValue",g),a("update:checked",g),a("change",g)}return(p,g)=>F(n).default?(ie(),Me("label",{key:0,class:Ve(F(qe)("ui-checkbox-label inline-flex items-center gap-2 text-[13px] text-foreground select-none",t.disabled?"cursor-not-allowed opacity-50":"cursor-pointer",r.class))},[rt(F(Ps),{"data-slot":"checkbox","model-value":o.value,disabled:t.disabled,class:"peer flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-input bg-card p-0 shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground cursor-pointer disabled:cursor-not-allowed","onUpdate:modelValue":l},{default:at(()=>[rt(F(Es),{class:"flex items-center justify-center text-current"},{default:at(()=>[rt(F(Bn),{class:"h-3 w-3 stroke-[2.5]"})]),_:1})]),_:1},8,["model-value","disabled"]),He("span",null,[Ft(p.$slots,"default")])],2)):(ie(),Xe(F(Ps),{key:1,"data-slot":"checkbox","model-value":o.value,disabled:t.disabled,class:Ve(F(qe)("peer flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-input bg-card p-0 shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",r.class)),"onUpdate:modelValue":l},{default:at(()=>[rt(F(Es),{class:"flex items-center justify-center text-current"},{default:at(()=>[rt(F(Bn),{class:"h-3 w-3 stroke-[2.5]"})]),_:1})]),_:1},8,["model-value","disabled","class"]))}};var Qs={__name:"RadioGroup",props:{modelValue:{type:[String,Number],default:void 0},value:{type:[String,Number],default:void 0},disabled:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},emits:["update:modelValue","update:value","change"],setup(t,{emit:e}){let r=t,a=e,n=V(()=>r.modelValue!==void 0?String(r.modelValue):r.value!==void 0?String(r.value):"");function o(l){a("update:modelValue",l),a("update:value",l),a("change",l)}return(l,p)=>(ie(),Xe(F(rc),{"data-slot":"radio-group","model-value":n.value,disabled:t.disabled,class:Ve(F(qe)("ui-radio-group inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-muted p-1",r.class)),"onUpdate:modelValue":o},{default:at(()=>[Ft(l.$slots,"default")]),_:3},8,["model-value","disabled","class"]))}};var Zs={__name:"RadioGroupButton",props:{value:{type:[String,Number],required:!0},disabled:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t;return(r,a)=>(ie(),Xe(F(ac),{"data-slot":"radio-group-item",value:String(t.value),disabled:t.disabled,class:Ve(F(qe)("ui-radio-btn inline-flex h-7 items-center justify-center rounded-md border border-transparent bg-transparent px-3 text-xs font-medium text-muted-foreground transition-all hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:border-border/60 data-[state=checked]:bg-card data-[state=checked]:text-foreground data-[state=checked]:shadow-2xs disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",e.class))},{default:at(()=>[Ft(r.$slots,"default")]),_:3},8,["value","disabled","class"]))}};var el={__name:"Switch",props:{modelValue:{type:Boolean,default:void 0},checked:{type:Boolean,default:void 0},size:{type:String,default:"default"},disabled:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},emits:["update:modelValue","update:checked","change"],setup(t,{emit:e}){let r=t,a=e,n=V(()=>r.modelValue!==void 0?!!r.modelValue:!!r.checked),o=V(()=>r.size==="small"||r.size==="sm"),l=V(()=>r.size==="xs");function p(g){let v=!!g;a("update:modelValue",v),a("update:checked",v),a("change",v)}return(g,v)=>(ie(),Xe(F(ic),{"data-slot":"switch","model-value":n.value,disabled:t.disabled,class:Ve(F(qe)("peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-0 p-[2px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",l.value?"h-4 w-7":o.value?"h-[18px] w-8":"h-5 w-9",r.class)),"onUpdate:modelValue":p},{default:at(()=>[rt(F(oc),{"data-slot":"switch-thumb",class:Ve(F(qe)("pointer-events-none block rounded-full bg-white shadow-xs ring-0 transition-transform duration-150 data-[state=unchecked]:translate-x-0",l.value?"h-3 w-3 data-[state=checked]:translate-x-3":o.value?"h-3.5 w-3.5 data-[state=checked]:translate-x-3.5":"h-4 w-4 data-[state=checked]:translate-x-4"))},null,8,["class"])]),_:1},8,["model-value","disabled","class"]))}};var tl={__name:"DropdownPopover",props:{trigger:{type:[Array,String],default:()=>["click"]},placement:{type:String,default:"bottomLeft"},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t,r=R(!1),a=null,n=0,o=V(()=>(Array.isArray(e.trigger)?e.trigger:[e.trigger]).includes("hover")),l=V(()=>e.placement.toLowerCase().includes("right")?"end":e.placement.toLowerCase().includes("center")?"center":"start"),p=V(()=>e.placement.toLowerCase().startsWith("top")?"top":"bottom");function g(){o.value&&(a&&clearTimeout(a),r.value||(n=Date.now(),r.value=!0))}function v(){o.value&&(a&&clearTimeout(a),a=setTimeout(()=>{r.value=!1},180))}function _(z){o.value&&r.value&&Date.now()-n<450&&(z.stopPropagation(),z.preventDefault(),n=0)}return(z,y)=>(ie(),Xe(F(Li),{open:r.value,"onUpdate:open":y[0]||(y[0]=D=>r.value=D)},{default:at(()=>[rt(F(Po),{"as-child":"",onMouseenter:g,onMouseleave:v,onClickCapture:_},{default:at(()=>[Ft(z.$slots,"default")]),_:3}),rt(F(qi),null,{default:at(()=>[rt(F(Hi),{"data-slot":"dropdown-menu-content","data-shadcn-portal":"true",side:p.value,align:l.value,"side-offset":6,"collision-padding":8,style:{"z-index":"1400"},class:Ve(F(qe)("rounded-lg border border-border bg-popover text-popover-foreground shadow-lg outline-none",e.class)),onMouseenter:g,onMouseleave:v},{default:at(()=>[Ft(z.$slots,"overlay"),Ft(z.$slots,"content")]),_:3},8,["side","align","class"])]),_:3})]),_:3},8,["open"]))}};var Sr=st({open:!1,title:"",content:"",okText:"\u786E\u5B9A",cancelText:"\u53D6\u6D88",okType:"primary",loading:!1,onOk:null,onCancel:null});function fi(t={}){Sr.title=t.title||"\u786E\u8BA4\u64CD\u4F5C",Sr.content=t.content||"",Sr.okText=t.okText||"\u786E\u5B9A",Sr.cancelText=t.cancelText||"\u53D6\u6D88",Sr.okType=t.okType||(t.danger?"danger":"primary"),Sr.loading=!1,Sr.onOk=typeof t.onOk=="function"?t.onOk:null,Sr.onCancel=typeof t.onCancel=="function"?t.onCancel:null,Sr.open=!0}var Gf={class:"flex flex-col gap-1.5"},Kf={class:"mt-1 flex items-center justify-end gap-2"},rl={__name:"ConfirmHost",setup(t){async function e(){if(!Sr.loading){if(!Sr.onOk){Sr.open=!1;return}try{let a=Sr.onOk();a&&typeof a.then=="function"&&(Sr.loading=!0,await a),Sr.open=!1}catch{}finally{Sr.loading=!1}}}function r(){if(!Sr.loading){if(Sr.onCancel)try{Sr.onCancel()}catch{}Sr.open=!1}}return(a,n)=>(ie(),Xe(F(X0),{open:F(Sr).open,"onUpdate:open":n[0]||(n[0]=o=>F(Sr).open=o)},{default:at(()=>[rt(F(Y0),null,{default:at(()=>[rt(F(K0),{"data-slot":"alert-dialog-overlay","data-shadcn-portal":"true",style:{"z-index":"1500"},class:"fixed inset-0 bg-black/45 backdrop-blur-[1px]",onClick:r}),rt(F(U0),{"data-slot":"alert-dialog-content","data-shadcn-portal":"true",style:{"z-index":"1501"},class:"fixed left-1/2 top-1/2 grid w-full max-w-[420px] -translate-x-1/2 -translate-y-1/2 gap-3.5 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xl outline-none",onEscapeKeyDown:ga(r,["prevent"])},{default:at(()=>[He("div",Gf,[rt(F(J0),{class:"m-0 text-[15px] font-semibold leading-snug text-foreground"},{default:at(()=>[Oa(lt(F(Sr).title),1)]),_:1}),F(Sr).content?(ie(),Xe(F(G0),{key:0,class:"m-0 text-[13px] leading-relaxed text-muted-foreground"},{default:at(()=>[Oa(lt(F(Sr).content),1)]),_:1})):ot("v-if",!0)]),He("div",Kf,[rt(F(ui),{variant:"outline",disabled:F(Sr).loading,onClick:r},{default:at(()=>[Oa(lt(F(Sr).cancelText),1)]),_:1},8,["disabled"]),rt(F(ui),{variant:F(Sr).okType==="danger"?"destructive-solid":"default",loading:F(Sr).loading,onClick:e},{default:at(()=>[Oa(lt(F(Sr).okText),1)]),_:1},8,["variant","loading"])])]),_:1})]),_:1})]),_:1},8,["open"]))}};var al={__name:"Form",props:{layout:{type:String,default:"vertical"},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t;return(r,a)=>(ie(),Me("form",{"data-slot":"form",class:Ve(F(qe)("ui-form flex flex-col gap-3",t.layout==="inline"?"flex-row flex-wrap items-center":"",e.class)),onSubmit:a[0]||(a[0]=ga(()=>{},["prevent"]))},[Ft(r.$slots,"default")],34))}};var Yf={key:0,class:"mr-0.5 text-destructive"},Xf={class:"ui-form-control min-w-0"},Jf={key:1,class:"m-0 text-xs text-muted-foreground"},nl={__name:"FormItem",props:{label:{type:String,default:""},required:{type:Boolean,default:!1},help:{type:String,default:""},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t;return(r,a)=>(ie(),Me("div",{"data-slot":"form-item",class:Ve(F(qe)("ui-form-item flex flex-col gap-1.5 min-w-0",e.class))},[t.label||r.$slots.label?(ie(),Xe(F(Q0),{key:0,"data-slot":"form-label",class:"ui-form-label text-xs font-medium leading-none text-muted-foreground select-none"},{default:at(()=>[t.required?(ie(),Me("span",Yf,"*")):ot("v-if",!0),Ft(r.$slots,"label",{},()=>[Oa(lt(t.label),1)])]),_:3})):ot("v-if",!0),He("div",Xf,[Ft(r.$slots,"default")]),t.help?(ie(),Me("p",Jf,lt(t.help),1)):ot("v-if",!0)],2))}};var Qf={key:0,class:"pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-1.5"},Zf={key:0,class:"text-xs text-muted-foreground"},il={__name:"Spin",props:{spinning:{type:Boolean,default:!0},tip:{type:String,default:""},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t;return(r,a)=>(ie(),Me("div",{"data-slot":"spin",class:Ve(F(qe)("ui-spin relative flex flex-col min-h-0",e.class))},[He("div",{class:Ve(F(qe)("ui-spin-container flex flex-1 flex-col min-h-0 transition-opacity duration-150",t.spinning?"pointer-events-none opacity-55":""))},[Ft(r.$slots,"default")],2),t.spinning?(ie(),Me("div",Qf,[rt(F(_i),{class:"h-5 w-5 animate-spin text-primary"}),t.tip?(ie(),Me("span",Zf,lt(t.tip),1)):ot("v-if",!0)])):ot("v-if",!0)],2))}};var em=["tabindex","aria-disabled","onKeydown"],tm=["accept","multiple","disabled"],ol={__name:"UploadDragger",props:{accept:{type:String,default:""},multiple:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},showUploadList:{type:Boolean,default:!1},beforeUpload:{type:Function,default:null},class:{type:[String,Array,Object],default:void 0}},emits:["files"],setup(t,{emit:e}){let r=t,a=e,n=R(null),o=R(!1);function l(y){if(r.disabled||!y||!y.length)return;let D=Array.from(y);if(a("files",D),typeof r.beforeUpload=="function"){let I=r.multiple?D:D.slice(0,1);for(let L of I)r.beforeUpload(L,I)}}function p(){r.disabled||n.value?.click()}function g(y){l(y.target.files),y.target.value=""}function v(y){r.disabled||(y.preventDefault(),o.value=!0)}function _(y){y.currentTarget&&y.relatedTarget&&y.currentTarget.contains(y.relatedTarget)||(o.value=!1)}function z(y){y.preventDefault(),o.value=!1,!r.disabled&&l(y.dataTransfer?.files)}return(y,D)=>(ie(),Me("div",{role:"button",tabindex:t.disabled?-1:0,"data-slot":"upload-dragger","aria-disabled":t.disabled,class:Ve(F(qe)("ui-upload-dragger relative rounded-xl border border-dashed border-input bg-muted/35 px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring select-none",t.disabled?"cursor-not-allowed opacity-55":"cursor-pointer hover:border-primary/50 hover:bg-accent/40",o.value&&!t.disabled?"border-primary bg-primary/8 ring-2 ring-primary/20":"",r.class)),onClick:p,onKeydown:[Ds(ga(p,["prevent"]),["enter"]),Ds(ga(p,["prevent"]),["space"])],onDragenter:ga(v,["prevent"]),onDragover:v,onDragleave:_,onDrop:z},[He("input",{ref_key:"fileInputEl",ref:n,type:"file",class:"hidden",accept:t.accept||void 0,multiple:t.multiple,disabled:t.disabled,onChange:g},null,40,tm),Ft(y.$slots,"default")],42,em))}};var rm={"data-slot":"table-header",class:"ui-table-header sticky top-0 z-[3] bg-muted/95 backdrop-blur-xs"},am={class:"border-b border-border"},nm={"data-slot":"table-body",class:"ui-table-body divide-y divide-border/70"},im={key:0},om=["colspan"],sm={key:0,"data-slot":"table-pagination",class:"ui-table-pagination flex shrink-0 items-center justify-center gap-1 border-t border-border bg-card px-3 py-2"},lm=["disabled"],cm={key:0,class:"px-1.5 text-xs text-muted-foreground select-none"},um=["onClick"],dm=["disabled"],sl={__name:"DataTable",props:{columns:{type:Array,default:()=>[]},dataSource:{type:Array,default:()=>[]},rowKey:{type:[String,Function],default:"id"},size:{type:String,default:"middle"},scroll:{type:Object,default:()=>({})},pagination:{type:[Object,Boolean],default:()=>({pageSize:30})},customRow:{type:Function,default:null},emptyText:{type:String,default:"\u6682\u65E0\u6570\u636E"},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t,r=R(1),a=V(()=>e.pagination===!1?1/0:Number(e.pagination?.pageSize)||30),n=V(()=>(e.dataSource||[]).length),o=V(()=>!Number.isFinite(a.value)||n.value===0?1:Math.max(1,Math.ceil(n.value/a.value)));pt([o,()=>e.dataSource],()=>{r.value>o.value&&(r.value=o.value)});let l=V(()=>{let I=e.dataSource||[];if(!Number.isFinite(a.value))return I;let L=(r.value-1)*a.value;return I.slice(L,L+a.value)}),p=V(()=>{let I=o.value,L=r.value;if(I<=7)return Array.from({length:I},(de,xe)=>xe+1);let U=[1],j=Math.max(2,L-1),we=Math.min(I-1,L+1);j>2&&U.push("...");for(let de=j;de<=we;de+=1)U.push(de);return we<I-1&&U.push("..."),U.push(I),U});function g(I,L){return typeof e.rowKey=="function"?e.rowKey(I,L):I&&e.rowKey&&I[e.rowKey]!==void 0?I[e.rowKey]:L}function v(I,L){return typeof e.customRow!="function"?{}:e.customRow(I,L)||{}}function _(I,L){if(!I||!L)return"";let U=L.dataIndex||L.key;return U?I[U]??"":""}function z(I,L=!1){let U={};if(I.width){let j=typeof I.width=="number"?`${I.width}px`:String(I.width);U.width=j,U.minWidth=j,I.ellipsis&&(U.maxWidth=j)}return I.fixed==="left"?(U.position="sticky",U.left="0px",U.zIndex=L?4:2):I.fixed==="right"&&(U.position="sticky",U.right="0px",U.zIndex=L?4:2),U}let y=V(()=>{let I={};return e.scroll?.y&&(I.maxHeight=typeof e.scroll.y=="number"?`${e.scroll.y}px`:String(e.scroll.y)),I}),D=V(()=>{let I={};return e.scroll?.x&&(I.minWidth=typeof e.scroll.x=="number"?`${e.scroll.x}px`:String(e.scroll.x)),I});return(I,L)=>{let U=Do("o2-empty");return ie(),Me("div",{"data-slot":"table-wrapper",class:Ve(F(qe)("ui-table-wrapper flex h-full min-h-0 w-full flex-col",e.class))},[He("div",{class:"ui-table-scroll relative flex-1 min-h-0 w-full overflow-auto",style:Ea(y.value)},[He("table",{"data-slot":"table",class:"ui-table w-full caption-bottom border-collapse text-[13px]",style:Ea(D.value)},[He("thead",rm,[He("tr",am,[(ie(!0),Me(ma,null,Ra(t.columns,j=>(ie(),Me("th",{key:j.key||j.dataIndex,style:Ea(z(j,!0)),class:Ve(F(qe)("h-9 px-3 text-left align-middle text-xs font-medium text-muted-foreground select-none whitespace-nowrap",j.fixed?"bg-muted":""))},lt(j.title),7))),128))])]),He("tbody",nm,[l.value.length?(ie(!0),Me(ma,{key:1},Ra(l.value,(j,we)=>(ie(),Me("tr",Ga({key:g(j,we)},{ref_for:!0},v(j,we),{class:"ui-table-row group border-b border-border/60 bg-card transition-colors hover:bg-accent/70 data-[draggable=true]:cursor-grab"}),[(ie(!0),Me(ma,null,Ra(t.columns,de=>(ie(),Me("td",{key:de.key||de.dataIndex,style:Ea(z(de,!1)),class:Ve(F(qe)("px-3 py-2.5 align-middle text-[13px] text-foreground transition-colors",de.ellipsis?"truncate overflow-hidden":"",de.fixed?"bg-card group-hover:bg-accent":""))},[Ft(I.$slots,"bodyCell",{column:de,record:j,index:we,text:_(j,de)},()=>[Oa(lt(_(j,de)),1)])],6))),128))],16))),128)):(ie(),Me("tr",im,[He("td",{colspan:Math.max(1,t.columns.length),class:"py-12 text-center text-muted-foreground"},[rt(U,{description:t.emptyText},null,8,["description"])],8,om)]))])],4)],4),t.pagination!==!1&&n.value>0?(ie(),Me("div",sm,[He("button",{type:"button",disabled:r.value<=1,"aria-label":"Previous page",class:"inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40 cursor-pointer",onClick:L[0]||(L[0]=j=>r.value=Math.max(1,r.value-1))},[rt(F(bc),{class:"h-3.5 w-3.5"})],8,lm),(ie(!0),Me(ma,null,Ra(p.value,(j,we)=>(ie(),Me(ma,{key:"pg-"+we},[j==="..."?(ie(),Me("span",cm,"\u2026")):(ie(),Me("button",{key:1,type:"button",class:Ve(F(qe)("inline-flex h-7 min-w-7 items-center justify-center rounded-md border px-2 text-xs font-medium tabular-nums transition-colors cursor-pointer",j===r.value?"border-primary bg-primary text-primary-foreground shadow-2xs":"border-border bg-card text-foreground hover:bg-accent")),onClick:de=>r.value=j},lt(j),11,um))],64))),128)),He("button",{type:"button",disabled:r.value>=o.value,"aria-label":"Next page",class:"inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40 cursor-pointer",onClick:L[1]||(L[1]=j=>r.value=Math.min(o.value,r.value+1))},[rt(F(Gn),{class:"h-3.5 w-3.5"})],8,dm)])):ot("v-if",!0)],2)}}};var ll={__name:"Tooltip",props:{title:{type:String,default:""},content:{type:String,default:""},side:{type:String,default:"top"},align:{type:String,default:"center"},sideOffset:{type:Number,default:6},disabled:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t,r=li(),a=V(()=>e.content||e.title||""),n=V(()=>!e.disabled&&(!!a.value||!!r.content));return(o,l)=>n.value?(ie(),Xe(F(dc),{key:0},{default:at(()=>[rt(F(mc),{"as-child":""},{default:at(()=>[Ft(o.$slots,"default")]),_:3}),rt(F(fc),null,{default:at(()=>[rt(F(pc),{"data-slot":"tooltip-content","data-shadcn-portal":"true",side:t.side,align:t.align,"side-offset":t.sideOffset,"collision-padding":8,style:{"z-index":"2200"},class:Ve(F(qe)("max-w-72 rounded-md bg-foreground px-2.5 py-1 text-xs font-medium leading-snug text-background shadow-md select-none pointer-events-none",e.class))},{default:at(()=>[Ft(o.$slots,"content",{},()=>[Oa(lt(a.value),1)])]),_:3},8,["side","align","side-offset","class"])]),_:3})]),_:3})):Ft(o.$slots,"default",{},void 0,void 0,1)}};var cl={__name:"TooltipProvider",props:{delayDuration:{type:Number,default:240},skipDelayDuration:{type:Number,default:200},openDelay:{type:Number,default:void 0}},setup(t){let e=t;return(r,a)=>(ie(),Xe(F(uc),{"delay-duration":t.openDelay!==void 0?t.openDelay:t.delayDuration,"skip-delay-duration":t.skipDelayDuration},{default:at(()=>[Ft(r.$slots,"default")]),_:3},8,["delay-duration","skip-delay-duration"]))}};var ul={__name:"Tabs",props:{modelValue:{type:[String,Number],default:void 0},defaultValue:{type:[String,Number],default:void 0},class:{type:[String,Array,Object],default:void 0}},emits:["update:modelValue"],setup(t,{emit:e}){let r=t,a=e;return(n,o)=>(ie(),Xe(F(sc),{"data-slot":"tabs","model-value":t.modelValue!==void 0?String(t.modelValue):void 0,"default-value":t.defaultValue!==void 0?String(t.defaultValue):void 0,class:Ve(F(qe)("inline-flex items-center",r.class)),"onUpdate:modelValue":o[0]||(o[0]=l=>a("update:modelValue",l))},{default:at(()=>[Ft(n.$slots,"default")]),_:3},8,["model-value","default-value","class"]))}};var dl={__name:"TabsList",props:{class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t;return(r,a)=>(ie(),Xe(F(lc),{"data-slot":"tabs-list",class:Ve(F(qe)("inline-flex h-8 items-center gap-0.5 rounded-lg border border-border bg-muted p-0.5 text-muted-foreground",e.class))},{default:at(()=>[Ft(r.$slots,"default")]),_:3},8,["class"]))}};var pl={__name:"TabsTrigger",props:{value:{type:[String,Number],required:!0},disabled:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t;return(r,a)=>(ie(),Xe(F(cc),{"data-slot":"tabs-trigger",value:String(t.value),disabled:t.disabled,class:Ve(F(qe)("inline-flex h-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-transparent bg-transparent px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:border-border/60 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",e.class))},{default:at(()=>[Ft(r.$slots,"default")]),_:3},8,["value","disabled","class"]))}};var fl={__name:"Separator",props:{orientation:{type:String,default:"horizontal"},decorative:{type:Boolean,default:!0},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t;return(r,a)=>(ie(),Xe(F(nc),{"data-slot":"separator",orientation:t.orientation,decorative:t.decorative,class:Ve(F(qe)("shrink-0 bg-border",t.orientation==="vertical"?"h-4 w-px":"h-px w-full",e.class))},null,8,["orientation","decorative","class"]))}};function Jc(t){t.component("ui-button",ui),t.component("ui-input",co),t.component("ui-input-password",Hs),t.component("ui-input-group",qs),t.component("ui-textarea",$s),t.component("ui-input-number",Ws),t.component("ui-select",js),t.component("ui-select-option",Fs),t.component("ui-select-opt-group",Vs),t.component("ui-auto-complete",Us),t.component("ui-badge",Gs),t.component("ui-alert",Ys),t.component("ui-progress",Xs),t.component("ui-checkbox",Js),t.component("ui-radio-group",Qs),t.component("ui-radio-button",Zs),t.component("ui-switch",el),t.component("ui-dropdown",tl),t.component("ui-confirm-host",rl),t.component("ui-form",al),t.component("ui-form-item",nl),t.component("ui-spin",il),t.component("ui-upload-dragger",ol),t.component("ui-table",sl),t.component("ui-tooltip-provider",cl),t.component("ui-tooltip",ll),t.component("ui-tabs",ul),t.component("ui-tabs-list",dl),t.component("ui-tabs-trigger",pl),t.component("ui-separator",fl)}var pm={type:"button",class:"group inline-flex max-w-full items-center gap-1.5 rounded-md border border-transparent bg-transparent px-1.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground cursor-pointer select-none"},fm={class:"tabular-nums"},Qc={__name:"AiReasoning",props:{steps:{type:Array,default:()=>[]},text:{type:String,default:""},streaming:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t,r=R(!1),a=R(!1),n=R(null),o=R(Date.now()),l=null,p=V(()=>{if(Array.isArray(e.steps)&&e.steps.length)return e.steps;let L=String(e.text||"").trim();return L?[{id:"legacy-think",text:L,state:e.streaming?"running":"done",startedAt:0,durationMs:0}]:[]}),g=V(()=>p.value.length>0),v=V(()=>e.streaming&&p.value.some(L=>L.state==="running")),_=V(()=>p.value.map(L=>String(L.text||"").trim()).filter(Boolean).join(`

---

`)),z=V(()=>{let L=0;for(let U of p.value)U.durationMs>0?L+=U.durationMs:U.state==="running"&&U.startedAt>0&&(L+=Math.max(0,o.value-U.startedAt));return L});function y(L){return!L||L<100?"":L<1e3?`${L}ms`:`${(L/1e3).toFixed(1)}s`}let D=V(()=>{let L=y(z.value);return v.value?L?K(`Thinking \xB7 ${L}`,`\u601D\u8003\u4E2D \xB7 ${L}`):K("Thinking","\u601D\u8003\u4E2D"):L?K(`Thought for ${L}`,`\u5DF2\u601D\u8003 ${L}`):K("Reasoning","\u601D\u8003\u8FC7\u7A0B")});pt(v,(L,U)=>{L?(l||(l=setInterval(()=>{o.value=Date.now()},250)),a.value||(r.value=!0)):(l&&(clearInterval(l),l=null),U&&!a.value&&(r.value=!1))},{immediate:!0}),pt(_,()=>{r.value&&v.value&&Ct(()=>{n.value&&(n.value.scrollTop=n.value.scrollHeight)})}),qr(()=>{l&&clearInterval(l)});function I(L){a.value=!0,r.value=L}return(L,U)=>g.value?(ie(),Xe(F(Ei),{key:0,"data-slot":"ai-reasoning",open:r.value,class:Ve(F(qe)("mb-2 w-full",e.class)),"onUpdate:open":I},{default:at(()=>[rt(F(Oi),{"as-child":""},{default:at(()=>[He("button",pm,[v.value?(ie(),Xe(F(_i),{key:0,class:"h-3.5 w-3.5 shrink-0 animate-spin text-primary"})):(ie(),Xe(F(gc),{key:1,class:"h-3.5 w-3.5 shrink-0 text-muted-foreground"})),He("span",fm,lt(D.value),1),_.value?(ie(),Xe(F(Gn),{key:2,class:Ve(F(qe)("h-3.5 w-3.5 shrink-0 text-muted-foreground/75 transition-transform duration-150",r.value?"rotate-90":""))},null,8,["class"])):ot("v-if",!0)])]),_:1}),_.value?(ie(),Xe(F(Ri),{key:0},{default:at(()=>[He("div",{ref_key:"scrollEl",ref:n,class:"mt-1.5 max-h-56 overflow-y-auto rounded-lg border border-border bg-muted/35 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground whitespace-pre-wrap break-words"},lt(_.value),513)]),_:1})):ot("v-if",!0)]),_:1},8,["open","class"])):ot("v-if",!0)}};var mm={type:"button",class:"group inline-flex max-w-full items-center gap-1.5 rounded-md border border-border/80 bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground cursor-pointer select-none"},hm={class:"min-w-0 truncate tabular-nums"},gm={class:"mt-2 flex flex-col rounded-lg border border-border bg-card/70 py-1.5"},vm=["onClick"],bm={class:"relative flex h-4 w-4 shrink-0 items-center justify-center"},ym=["title"],wm={key:1,class:"shrink-0 text-[11px] tabular-nums text-muted-foreground/75"},xm={key:0,class:"mx-3 mb-2 mt-0.5 flex flex-col gap-1.5 rounded-md border border-border/80 bg-muted/40 p-2.5 text-[11.5px]"},km={key:0,class:"flex flex-col gap-1"},_m={class:"font-medium text-muted-foreground"},Sm={class:"m-0 max-h-32 overflow-auto rounded bg-background/80 p-2 font-mono text-[11px] leading-snug text-foreground/90 whitespace-pre-wrap break-all"},Mm={key:1,class:"flex flex-col gap-1"},Am={class:"font-medium text-muted-foreground"},Cm={class:"m-0 max-h-40 overflow-auto rounded bg-background/80 p-2 font-mono text-[11px] leading-snug text-foreground/85 whitespace-pre-wrap break-words"},Zc={__name:"AiChainOfThought",props:{tools:{type:Array,default:()=>[]},streaming:{type:Boolean,default:!1},toolLabel:{type:Function,required:!0},toolMeta:{type:Function,required:!0},class:{type:[String,Array,Object],default:void 0}},setup(t){let e=t,r=R(!1),a=R(!1),n=st({}),o=V(()=>(e.tools||[]).filter(de=>de&&de.kind!=="think")),l=V(()=>o.value.filter(de=>de.state==="running")),p=V(()=>e.streaming&&l.value.length>0),g=V(()=>o.value.filter(de=>de.status==="error"||de.exit!=null&&de.exit!==0).length),v=V(()=>o.value.reduce((de,xe)=>de+(Number(xe.durationMs)||0),0));function _(de){let xe=Number(de)||0;return xe<=0?"":xe<1e3?`${xe}ms`:`${(xe/1e3).toFixed(1)}s`}let z=V(()=>{let de=o.value.length;if(!de)return"";if(p.value){let E=l.value[l.value.length-1],$=E?e.toolLabel(E):"",ee=de-l.value.length;return $?`${$} (${ee+1}/${de})`:K(`Running ${ee+1}/${de}`,`\u6267\u884C\u4E2D ${ee+1}/${de}`)}let xe=_(v.value),te=g.value>0?K(` \xB7 ${g.value} failed`,` \xB7 ${g.value} \u9879\u5F02\u5E38`):"",Oe=xe?` \xB7 ${xe}`:"";return K(`${de} steps`,`\u5DF2\u6267\u884C ${de} \u6B65`)+te+Oe});pt(p,(de,xe)=>{de?a.value||(r.value=!0):xe&&!a.value&&(r.value=!1)},{immediate:!0});function y(de){a.value=!0,r.value=de}function D(de,xe){return de.callId||`step-${xe}`}function I(de){let xe=de.input&&typeof de.input=="object"&&Object.keys(de.input).length>0,te=!!(de.outputPreview&&String(de.outputPreview).trim());return xe||te}function L(de,xe){if(!I(de))return;let te=D(de,xe);n[te]=!n[te]}function U(de){if(!de||typeof de!="object")return"";try{return JSON.stringify(de,null,2)}catch{return String(de)}}function j(de){return de.state!=="running"&&(de.status==="error"||de.exit!=null&&de.exit!==0)}function we(de){switch(de){case"read":return $i;case"web_search":case"web_fetch":case"browser":return Wi;case"shell":return Cc;case"news":return Sc;case"api":return Mc;case"market":case"visual":return vc;case"search":return Lo;default:return zc}}return(de,xe)=>o.value.length?(ie(),Xe(F(Ei),{key:0,"data-slot":"ai-chain-of-thought",open:r.value,class:Ve(F(qe)("mb-2.5 w-full",e.class)),"onUpdate:open":y},{default:at(()=>[rt(F(Oi),{"as-child":""},{default:at(()=>[He("button",mm,[p.value?(ie(),Xe(F(_i),{key:0,class:"h-3.5 w-3.5 shrink-0 animate-spin text-primary"})):g.value>0?(ie(),Xe(F(no),{key:1,class:"h-3.5 w-3.5 shrink-0 text-amber-500"})):(ie(),Xe(F(Ro),{key:2,class:"h-3.5 w-3.5 shrink-0 text-emerald-500"})),He("span",hm,lt(z.value),1),rt(F(Gn),{class:Ve(F(qe)("h-3.5 w-3.5 shrink-0 text-muted-foreground/75 transition-transform duration-150",r.value?"rotate-90":""))},null,8,["class"])])]),_:1}),rt(F(Ri),null,{default:at(()=>[He("div",gm,[(ie(!0),Me(ma,null,Ra(o.value,(te,Oe)=>(ie(),Me("div",{key:D(te,Oe),class:"relative flex flex-col"},[He("div",{class:Ve(F(qe)("flex items-center gap-2 px-3 py-1.5 text-xs transition-colors",I(te)?"cursor-pointer hover:bg-accent/50":"")),onClick:E=>L(te,Oe)},[He("span",bm,[te.state==="running"?(ie(),Xe(F(_i),{key:0,class:"h-3.5 w-3.5 animate-spin text-primary"})):j(te)?(ie(),Xe(F(no),{key:1,class:"h-3.5 w-3.5 text-destructive"})):(ie(),Xe(W0(we(te.kind)),{key:2,class:"h-3.5 w-3.5 text-muted-foreground"}))]),He("span",{class:"min-w-0 flex-1 truncate text-foreground/90",title:t.toolLabel(te)},lt(t.toolLabel(te)),9,ym),t.toolMeta(te)?(ie(),Me("span",{key:0,class:Ve(F(qe)("shrink-0 text-[11px] tabular-nums",j(te)?"text-destructive":"text-muted-foreground"))},lt(t.toolMeta(te)),3)):ot("v-if",!0),te.durationMs>0?(ie(),Me("span",wm,lt(_(te.durationMs)),1)):ot("v-if",!0),I(te)?(ie(),Xe(F(Gn),{key:2,class:Ve(F(qe)("h-3 w-3 shrink-0 text-muted-foreground/70 transition-transform duration-150",n[D(te,Oe)]?"rotate-90":""))},null,8,["class"])):ot("v-if",!0)],10,vm),I(te)&&n[D(te,Oe)]?(ie(),Me("div",xm,[te.input&&Object.keys(te.input).length?(ie(),Me("div",km,[He("span",_m,lt(F(K)("Input","\u5165\u53C2")),1),He("pre",Sm,lt(U(te.input)),1)])):ot("v-if",!0),te.outputPreview?(ie(),Me("div",Mm,[He("span",Am,lt(F(K)("Output","\u8FD4\u56DE\u6458\u8981")),1),He("pre",Cm,lt(te.outputPreview),1)])):ot("v-if",!0)])):ot("v-if",!0)]))),128))])]),_:1})]),_:1},8,["open","class"])):ot("v-if",!0)}};var Tm={type:"button",class:"inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground cursor-pointer select-none"},zm={class:"tabular-nums"},Bm={key:0,class:"rounded bg-primary/10 px-1.5 py-0.5 text-[11px] tabular-nums text-primary"},Nm={class:"mt-2 grid grid-cols-1 gap-1.5"},Im=["onClick"],Dm={class:"flex items-center gap-2 min-w-0"},Pm={class:"shrink-0 font-mono text-[11px] text-muted-foreground"},Em={class:"min-w-0 flex-1 truncate text-xs font-medium text-foreground"},Rm={key:2,class:"shrink-0 rounded bg-primary/10 px-1.5 py-0.5 text-[10.5px] font-medium text-primary"},Om={key:0,class:"truncate pl-5.5 text-[11px] text-muted-foreground"},Lm={key:1,class:"line-clamp-2 pl-5.5 text-[11.5px] leading-relaxed text-muted-foreground/90"},eu={__name:"AiSources",props:{docSources:{type:Array,default:()=>[]},webSources:{type:Array,default:()=>[]},defaultOpen:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},emits:["open-doc","open-web"],setup(t,{emit:e}){let r=t,a=e,n=R(!!r.defaultOpen);function o(_){try{return new URL(_).hostname.replace(/^www\./,"")}catch{return""}}let l=V(()=>(r.docSources?.length||0)+(r.webSources?.length||0)),p=V(()=>(r.webSources||[]).filter(_=>_&&_.cited).length),g=V(()=>{let _=[];for(let y of r.docSources||[]){if(!y)continue;let D=[];y.doc_no&&D.push(y.doc_no),y.article&&D.push(y.article),y.page&&D.push(`P.${y.page}`),_.push({key:`doc-${y.n}-${y.chunk_id||""}`,kind:"doc",badge:`\u3014${y.n}\u3015`,title:y.title||y.doc_no||K("Document","\u6587\u6863"),meta:D.join(" \xB7 "),snippet:y.text||"",cited:!0,raw:y})}return[...r.webSources||[]].sort((y,D)=>+!!D?.cited-+!!y?.cited).forEach((y,D)=>{if(!y||!y.url)return;let I=[y.site||o(y.url)];y.date&&I.push(y.date),_.push({key:`web-${D}-${y.url}`,kind:"web",badge:`${D+1}`,title:y.title||y.url,meta:I.filter(Boolean).join(" \xB7 "),snippet:y.snippet||"",cited:!!y.cited,raw:y})}),_});function v(_){_.kind==="doc"?a("open-doc",_.raw):a("open-web",_.raw.url)}return(_,z)=>l.value>0?(ie(),Xe(F(Ei),{key:0,open:n.value,"onUpdate:open":z[0]||(z[0]=y=>n.value=y),"data-slot":"ai-sources",class:Ve(F(qe)("mt-3 w-full",r.class))},{default:at(()=>[rt(F(Oi),{"as-child":""},{default:at(()=>[He("button",Tm,[rt(F(hc),{class:"h-3.5 w-3.5 shrink-0 text-muted-foreground"}),He("span",zm,lt(F(K)(`Sources ${l.value}`,`\u6765\u6E90 ${l.value}`)),1),p.value>0?(ie(),Me("span",Bm,lt(F(K)(`${p.value} cited`,`\u5F15\u7528 ${p.value}`)),1)):ot("v-if",!0),rt(F(Gn),{class:Ve(F(qe)("h-3.5 w-3.5 shrink-0 text-muted-foreground/75 transition-transform duration-150",n.value?"rotate-90":""))},null,8,["class"])])]),_:1}),rt(F(Ri),null,{default:at(()=>[He("div",Nm,[(ie(!0),Me(ma,null,Ra(g.value,y=>(ie(),Me("button",{key:y.key,type:"button",class:"group flex w-full flex-col gap-1 rounded-lg border border-border bg-card px-3 py-2 text-left transition-colors hover:border-primary/35 hover:bg-accent/40 cursor-pointer",onClick:D=>v(y)},[He("div",Dm,[y.kind==="doc"?(ie(),Xe(F($i),{key:0,class:"h-3.5 w-3.5 shrink-0 text-primary"})):(ie(),Xe(F(Wi),{key:1,class:"h-3.5 w-3.5 shrink-0 text-muted-foreground"})),He("span",Pm,lt(y.badge),1),He("span",Em,lt(y.title),1),y.kind==="web"&&y.cited?(ie(),Me("span",Rm,lt(F(K)("Cited","\u5DF2\u5F15\u7528")),1)):ot("v-if",!0),y.kind==="web"?(ie(),Xe(F(Oo),{key:3,class:"h-3 w-3 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"})):ot("v-if",!0)]),y.meta?(ie(),Me("div",Om,lt(y.meta),1)):ot("v-if",!0),y.snippet?(ie(),Me("div",Lm,lt(y.snippet),1)):ot("v-if",!0)],8,Im))),128))])]),_:1})]),_:1},8,["open","class"])):ot("v-if",!0)}};var Hm={class:"flex items-start gap-2"},qm={class:"min-w-0 flex-1"},$m={class:"line-clamp-2 text-xs font-medium leading-snug text-foreground"},Wm={key:0,class:"mt-0.5 truncate text-[11px] text-muted-foreground"},jm={key:0,class:"mt-2 mb-0 line-clamp-3 text-[11.5px] leading-relaxed text-muted-foreground"},Fm={class:"mt-2 flex items-center justify-end border-t border-border/70 pt-1.5"},tu={__name:"AiCitationCard",props:{citation:{type:Object,default:null}},emits:["open","enter","leave"],setup(t,{emit:e}){let r=t,a=e,n=V(()=>r.citation?{position:"fixed",left:`${r.citation.x}px`,top:`${r.citation.y}px`,zIndex:1450}:{});return(o,l)=>(ie(),Xe($0,{to:"body"},[t.citation?(ie(),Me("div",{key:0,"data-slot":"ai-citation-card","data-shadcn-portal":"true",style:Ea(n.value),class:"w-80 max-w-[90vw] rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-lg",onMouseenter:l[1]||(l[1]=p=>a("enter")),onMouseleave:l[2]||(l[2]=p=>a("leave"))},[He("div",Hm,[t.citation.kind==="doc"?(ie(),Xe(F($i),{key:0,class:"mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"})):(ie(),Xe(F(Wi),{key:1,class:"mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground"})),He("div",qm,[He("div",$m,lt(t.citation.title),1),t.citation.meta?(ie(),Me("div",Wm,lt(t.citation.meta),1)):ot("v-if",!0)])]),t.citation.snippet?(ie(),Me("p",jm,lt(t.citation.snippet),1)):ot("v-if",!0),He("div",Fm,[He("button",{type:"button",class:"inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11.5px] font-medium text-primary hover:bg-primary/10 border-0 bg-transparent cursor-pointer",onClick:l[0]||(l[0]=p=>a("open",t.citation))},[He("span",null,lt(t.citation.kind==="doc"?F(K)("Open document","\u5B9A\u4F4D\u539F\u6587"):F(K)("Open link","\u6253\u5F00\u7F51\u9875")),1),rt(F(Oo),{class:"h-3 w-3"})])])],36)):ot("v-if",!0)]))}};var Vm=["title","aria-label"],Um=["title","aria-label"],ru={__name:"AiMessageActions",props:{content:{type:String,default:""},canRegenerate:{type:Boolean,default:!1},alwaysVisible:{type:Boolean,default:!1},class:{type:[String,Array,Object],default:void 0}},emits:["regenerate"],setup(t,{emit:e}){let r=t,a=e,n=R(!1),o=null;async function l(){let p=String(r.content||"");if(p)try{await navigator.clipboard.writeText(p),n.value=!0,o&&clearTimeout(o),o=setTimeout(()=>{n.value=!1},1500)}catch{}}return(p,g)=>(ie(),Me("div",{"data-slot":"ai-message-actions",class:Ve(F(qe)("mt-2 flex items-center gap-1 transition-opacity duration-150",t.alwaysVisible?"opacity-100":"opacity-0 group-hover/msg:opacity-100 focus-within:opacity-100",r.class))},[He("button",{type:"button",title:n.value?F(K)("Copied","\u5DF2\u590D\u5236"):F(K)("Copy","\u590D\u5236"),"aria-label":F(K)("Copy","\u590D\u5236"),class:"inline-flex h-6 w-6 items-center justify-center rounded-md border border-transparent bg-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground cursor-pointer p-0",onClick:l},[n.value?(ie(),Xe(F(Bn),{key:0,class:"h-3.5 w-3.5 text-emerald-500"})):(ie(),Xe(F(wc),{key:1,class:"h-3.5 w-3.5"}))],8,Vm),t.canRegenerate?(ie(),Me("button",{key:0,type:"button",title:F(K)("Regenerate","\u91CD\u65B0\u751F\u6210"),"aria-label":F(K)("Regenerate","\u91CD\u65B0\u751F\u6210"),class:"inline-flex h-6 w-6 items-center justify-center rounded-md border border-transparent bg-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground cursor-pointer p-0",onClick:g[0]||(g[0]=v=>a("regenerate"))},[rt(F(Ac),{class:"h-3.5 w-3.5"})],8,Um)):ot("v-if",!0)],2))}};var Gm={key:0,"data-slot":"ai-ask-card",class:"mt-3 rounded-xl border border-border bg-card p-3.5 shadow-2xs"},Km={class:"mb-2.5 flex items-center justify-between gap-2"},Ym={class:"text-xs font-semibold text-foreground"},Xm={key:0,class:"font-mono text-[11px] tabular-nums text-muted-foreground"},Jm={class:"text-[13.5px] font-medium leading-snug text-foreground","data-i18n-skip":""},Qm={class:"flex flex-col gap-1.5"},Zm=["disabled","onClick"],eh={class:"min-w-0 flex-1","data-i18n-skip":""},th={class:"flex shrink-0 items-center gap-1.5"},rh={key:0,class:"text-[11px] font-medium text-primary"},ah=["disabled","onClick"],nh={key:0,class:"mt-3 flex items-center justify-end gap-2 border-t border-border pt-2.5"},ih={key:1,class:"mt-2.5 text-right text-xs text-muted-foreground"},au={__name:"AiAskCard",props:{message:{type:Object,required:!0},asking:{type:Boolean,default:!1},currentQuestions:{type:Array,default:()=>[]},isPicked:{type:Function,required:!0},isOtherOn:{type:Function,required:!0},stepDone:{type:Boolean,default:!1},isLastStep:{type:Boolean,default:!0}},emits:["toggle-opt","pick-other","prev","next"],setup(t,{emit:e}){let r=t,a=e;return(n,o)=>{let l=Do("aui-step-swap");return t.message.ask&&t.message.ask.questions&&t.message.ask.questions.length?(ie(),Me("div",Gm,[He("div",Km,[He("span",Ym,lt(t.message.ask.intent==="recommend"?F(K)("Recommended","\u63A8\u8350"):F(K)("Clarification","\u8865\u5145\u6761\u4EF6")),1),t.message.ask.questions.length>1?(ie(),Me("span",Xm,lt((t.message.ask.step||0)+1)+" / "+lt(t.message.ask.questions.length),1)):ot("v-if",!0)]),rt(l,{"step-key":t.message.ask.step||0,direction:t.message.ask._dir||1},{default:at(()=>[(ie(!0),Me(ma,null,Ra(t.currentQuestions,p=>(ie(),Me("div",{key:p.id,class:"flex flex-col gap-2"},[He("div",Jm,lt(p.prompt),1),He("div",Qm,[(ie(!0),Me(ma,null,Ra(p.options,g=>(ie(),Me("button",{key:g.id,type:"button",disabled:t.message.ask.submitted,class:Ve(F(qe)("flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer disabled:cursor-default disabled:opacity-75",t.isPicked(t.message,p,g.id)?"border-primary bg-primary/8 text-foreground font-medium":"border-border bg-background/60 text-foreground hover:bg-accent/70")),onClick:v=>a("toggle-opt",t.message,p,g)},[He("span",eh,lt(g.label),1),He("span",th,[g.recommended?(ie(),Me("span",rh,lt(F(K)("Suggested","\u5EFA\u8BAE")),1)):ot("v-if",!0),t.isPicked(t.message,p,g.id)?(ie(),Xe(F(Bn),{key:1,class:"h-3.5 w-3.5 text-primary"})):ot("v-if",!0)])],10,Zm))),128)),p.allow_other!==!1?(ie(),Me("button",{key:0,type:"button",disabled:t.message.ask.submitted,class:Ve(F(qe)("flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer disabled:cursor-default disabled:opacity-75",t.isOtherOn(t.message,p)?"border-primary bg-primary/8 text-foreground font-medium":"border-border bg-background/60 text-muted-foreground hover:bg-accent/70 hover:text-foreground")),onClick:g=>a("pick-other",t.message,p)},[He("span",null,lt(F(K)("Other","\u5176\u4ED6")),1),t.isOtherOn(t.message,p)?(ie(),Xe(F(Bn),{key:0,class:"h-3.5 w-3.5 text-primary"})):ot("v-if",!0)],10,ah)):ot("v-if",!0)]),t.isOtherOn(t.message,p)?(ie(),Xe(F(co),{key:0,value:t.message.ask.otherText[p.id],"onUpdate:value":g=>t.message.ask.otherText[p.id]=g,class:"mt-1",placeholder:F(K)("Enter details","\u8F93\u5165\u5177\u4F53\u60C5\u51B5"),disabled:t.message.ask.submitted,onPressEnter:o[0]||(o[0]=g=>a("next",t.message))},null,8,["value","onUpdate:value","placeholder","disabled"])):ot("v-if",!0)]))),128))]),_:1},8,["step-key","direction"]),t.message.ask.submitted?(ie(),Me("div",ih,lt(F(K)("Submitted","\u5DF2\u63D0\u4EA4")),1)):(ie(),Me("div",nh,[t.message.ask.questions.length>1?(ie(),Xe(F(ui),{key:0,size:"sm",variant:"outline",disabled:!(t.message.ask.step>0),onClick:o[1]||(o[1]=p=>a("prev",t.message))},{default:at(()=>[Oa(lt(F(K)("Previous","\u4E0A\u4E00\u9879")),1)]),_:1},8,["disabled"])):ot("v-if",!0),rt(F(ui),{size:"sm",variant:"default",disabled:!t.stepDone||t.asking,onClick:o[2]||(o[2]=p=>a("next",t.message))},{default:at(()=>[Oa(lt(t.isLastStep?F(K)("Submit","\u63D0\u4EA4"):F(K)("Next","\u4E0B\u4E00\u9879")),1)]),_:1},8,["disabled"])]))])):ot("v-if",!0)}}};function nu(t){t.component("ai-reasoning",Qc),t.component("ai-chain-of-thought",Zc),t.component("ai-sources",eu),t.component("ai-citation-card",tu),t.component("ai-message-actions",ru),t.component("ai-ask-card",au)}var oh=`
:root {
  --fin-canvas: #fafafa;
  --fin-card: #ffffff;
  --fin-card-subtle: #f7f7f8;
  --fin-toolbar: rgba(255, 255, 255, 0.92);
  --fin-border: rgba(23, 23, 23, 0.08);
  --fin-hairline: rgba(23, 23, 23, 0.06);
  --fin-seg-bg: rgba(23, 23, 23, 0.06);
  --fin-seg-thumb: #ffffff;
  --fin-seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.06), 0 0 0 0.5px rgba(23, 23, 23, 0.05);
  --fin-tint: #4273bd;
  --fin-tint-soft: rgba(66, 115, 189, 0.10);
  --fin-card-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
  --fin-card-shadow-hover: 0 4px 12px rgba(0, 0, 0, 0.05);
  --fin-row-hover: rgba(23, 23, 23, 0.03);
  --fin-row-active: rgba(66, 115, 189, 0.08);
}

html[data-theme="dark"],
html.dark {
  --fin-canvas: #141415;
  --fin-card: #19191b;
  --fin-card-subtle: #1e1e20;
  --fin-toolbar: rgba(25, 25, 27, 0.94);
  --fin-border: rgba(237, 237, 237, 0.085);
  --fin-hairline: rgba(237, 237, 237, 0.06);
  --fin-seg-bg: rgba(237, 237, 237, 0.08);
  --fin-seg-thumb: #262629;
  --fin-seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.35), 0 0 0 0.5px rgba(237, 237, 237, 0.08);
  --fin-tint: #5a89d1;
  --fin-tint-soft: rgba(66, 115, 189, 0.18);
  --fin-card-shadow: none;
  --fin-card-shadow-hover: none;
  --fin-row-hover: rgba(237, 237, 237, 0.04);
  --fin-row-active: rgba(66, 115, 189, 0.16);
}

html[data-mkt-scheme="cn"] {
  --up: #e11d48;
  --down: #059669;
}
html[data-theme="dark"][data-mkt-scheme="cn"],
html.dark[data-mkt-scheme="cn"] {
  --up: #ff453a;
  --down: #30d158;
}
html[data-mkt-scheme="intl"] {
  --up: #059669;
  --down: #e11d48;
}
html[data-theme="dark"][data-mkt-scheme="intl"],
html.dark[data-mkt-scheme="intl"] {
  --up: #30d158;
  --down: #ff453a;
}

/* ==================== Shells & Matte Canvas ==================== */
.dash-shell,
.mk-shell,
.news-shell {
  background: var(--fin-canvas);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif;
}

.ft-mono {
  font-family: "SF Mono", "JetBrains Mono", "Cascadia Mono", Consolas, "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif !important;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}

/* ==================== Unified Clean Top Command Bar ==================== */
.ft-cmdbar,
.ft-news-cmd {
  height: auto;
  min-height: 40px;
  padding: 0 14px;
  gap: 10px;
  background: var(--fin-card);
  border-bottom: 1px solid var(--fin-hairline);
  overflow: visible;
}
.ft-cmdbar .sp-wrap {
  flex: 0 1 156px;
  min-width: 104px;
}
.ft-cmdbar .ft-tools-group {
  margin-left: auto;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.ft-sep {
  width: 1px;
  height: 14px;
  background: var(--fin-border);
  margin: 0 3px;
  flex: none;
}

/* ==================== Clean Underline Workspace Tabs ==================== */
.ws-tab-strip {
  display: inline-flex;
  align-items: stretch;
  gap: 16px;
  padding: 0;
  height: 40px;
  border-radius: 0;
  background: transparent !important;
  flex: 1 1 auto;
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
}
.ws-tab-strip::-webkit-scrollbar { display: none; }

.ws-tab {
  position: relative;
  flex: 0 0 auto;
  min-width: auto;
  max-width: 180px;
  height: 40px;
  padding: 0 2px;
  border-radius: 0;
  border: none !important;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--muted-foreground);
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: -0.01em;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: color 0.14s ease;
}
.ws-tab .ws-tab-del {
  display: none;
  width: 15px;
  height: 15px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1;
  color: var(--muted-foreground);
}
.ws-tab:hover .ws-tab-del,
.ws-tab.on .ws-tab-del {
  display: inline-grid;
  place-items: center;
}
.ws-tab:hover {
  color: var(--foreground);
}
.ws-tab.on {
  flex: 0 0 auto;
  max-width: 210px;
  background: transparent !important;
  color: var(--foreground) !important;
  font-weight: 600;
  box-shadow: none !important;
}
.ws-tab.on::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--fin-tint);
}
.ws-tab.on .ws-tab-del:hover {
  background: var(--fin-row-hover);
  color: var(--down);
}
/* Responsive narrow-window command bar: Row 1 = scrollable workspace tabs, Row 2 = search + actions */
@media (max-width: 820px) {
  .ft-cmdbar {
    flex-wrap: wrap;
    row-gap: 4px;
    padding: 4px 10px 6px;
  }
  .ft-cmdbar > .ws-tab-strip {
    order: 1;
    flex: 1 1 calc(100% - 34px);
    height: 34px;
    gap: 14px;
  }
  .ft-cmdbar > .ws-tab-strip .ws-tab {
    height: 34px;
  }
  .ft-cmdbar > .ws-tab-strip + .ft-icon-btn {
    order: 2;
  }
  .ft-cmdbar > .ft-sep {
    display: none;
  }
  .ft-cmdbar > .sp-wrap {
    order: 3;
    flex: 1 1 140px;
    max-width: none;
  }
  .ft-cmdbar > .ft-tools-group {
    order: 4;
  }
}

.news-lang-pills,
.ep-pills,
.qw-pills,
.fin-seg {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  padding: 2px;
  border-radius: 7px;
  background: var(--fin-seg-bg);
  border: none !important;
}

.news-pill-btn,
.ep-pill,
.fin-seg-btn {
  height: 22px;
  padding: 0 8px;
  border-radius: 5.5px;
  border: none !important;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 22px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}
.news-pill-btn:hover,
.ep-pill:hover,
.fin-seg-btn:hover {
  color: var(--foreground);
}
.news-pill-btn.on,
.ep-pill.on,
.fin-seg-btn.on {
  background: var(--fin-seg-thumb) !important;
  color: var(--foreground) !important;
  font-weight: 600;
  box-shadow: var(--fin-seg-shadow);
}

/* ==================== Subtle Apple Buttons & Chips ==================== */
.ft-btn {
  height: 26px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--muted-foreground);
  font-size: 11.5px;
  font-weight: 500;
  box-shadow: none;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}
.ft-btn:hover {
  color: var(--foreground);
  border-color: rgba(15, 23, 42, 0.15);
  background: var(--fin-card);
}
html.dark .ft-btn:hover,
html[data-theme="dark"] .ft-btn:hover {
  border-color: rgba(255, 255, 255, 0.14);
}
.ft-btn.on {
  background: var(--fin-tint-soft) !important;
  color: var(--fin-tint) !important;
  border-color: transparent !important;
  font-weight: 600;
}

.ft-icon-btn {
  width: 26px;
  height: 26px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted-foreground);
  transition: background 0.14s ease, color 0.14s ease;
}
.ft-icon-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
  border-color: transparent;
}
.ft-icon-btn.on {
  background: transparent !important;
  color: var(--fin-tint) !important;
  border-color: transparent !important;
}
.ft-icon-btn.on:hover {
  background: var(--fin-tint-soft) !important;
}
.ft-icon-btn.warn-on {
  background: transparent !important;
  color: #d97706 !important;
  border-color: transparent !important;
}
.ft-icon-btn.warn-on:hover {
  background: rgba(245, 158, 11, 0.12) !important;
}
html.dark .ft-icon-btn.warn-on,
html[data-theme="dark"] .ft-icon-btn.warn-on {
  color: #fbbf24 !important;
}

.ft-badge-mini {
  height: 26px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--foreground);
  font-size: 12px;
  font-weight: 500;
  gap: 5px;
}
.ft-badge-mini:hover {
  background: var(--fin-row-hover);
  border-color: var(--fin-border);
}
.ft-badge-mini.primary {
  background: var(--fin-tint-soft) !important;
  color: var(--fin-tint) !important;
  border-color: transparent !important;
  font-weight: 600;
}
.ft-badge-mini.primary:hover {
  filter: brightness(0.97);
}
.ft-badge-mini.warn {
  background: rgba(245, 158, 11, 0.14) !important;
  color: #d97706 !important;
  border-color: transparent !important;
  font-weight: 600;
}
html.dark .ft-badge-mini.warn,
html[data-theme="dark"] .ft-badge-mini.warn {
  color: #fbbf24 !important;
}

.ft-chip {
  height: 21px;
  padding: 0 7px;
  border-radius: 5.5px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11px;
  font-weight: 500;
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.ft-chip:hover {
  color: var(--foreground);
  background: var(--fin-row-hover);
  border-color: transparent;
}
.ft-chip.on {
  background: var(--fin-tint-soft);
  color: var(--fin-tint);
  border-color: transparent;
  font-weight: 600;
}

/* Inside segmented qw-pills, ft-chip acts as sliding neutral thumb */
.qw-pills .ft-chip {
  height: 20px;
  padding: 0 7px;
  border-radius: 5px;
  border: none;
}
.qw-pills .ft-chip.on {
  background: var(--fin-seg-thumb);
  color: var(--foreground);
  box-shadow: var(--fin-seg-shadow);
}

/* ==================== FreeGrid Cards & Headers ==================== */
.ft-dash-main,
.mk-main {
  padding: 8px 10px;
}
.ft-dash-main.compact,
.mk-main.compact {
  padding: 5px 6px;
}

.fg-item {
  border-radius: 12px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  box-shadow: var(--fin-card-shadow);
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1),
              border-color 0.18s ease;
}
.fg-item:hover {
  box-shadow: var(--fin-card-shadow-hover);
}
.fg-canvas.unlocked .fg-item {
  border-color: rgba(66, 115, 189, 0.34);
}
.fg-item.is-max {
  border-radius: 12px;
  border-color: var(--fin-border);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.32);
}
.fg-ghost {
  border-radius: 12px;
  border: 1.5px dashed rgba(66, 115, 189, 0.48);
  background: var(--fin-tint-soft);
}

/* ==================== Self-Hosted Native Terminal Cards (.o2c-*) ==================== */
.o2c-card {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--fin-card);
  color: var(--foreground);
  position: relative;
}
.o2c-hd {
  position: relative;
  flex: none;
  height: 44px;
  padding: 0 20px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: transparent;
}
.fg-canvas.unlocked .o2c-hd {
  cursor: grab;
  user-select: none;
}
.fg-canvas.unlocked .o2c-hd:active {
  cursor: grabbing;
}
.fg-canvas.unlocked .o2c-hd button {
  cursor: pointer;
}
.o2c-hd-l {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
}
.o2c-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.o2c-hd-r {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: none;
  height: 100%;
}
.o2c-tabs {
  display: inline-flex;
  align-items: stretch;
  height: 100%;
  gap: 14px;
  flex: none;
}
.o2c-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 100%;
  padding: 0 2px;
  border: 0;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: color 140ms ease;
}
.o2c-tab:hover {
  color: var(--foreground);
}
.o2c-tab.on {
  color: var(--foreground);
  font-weight: 600;
}
.o2c-tab.on::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  border-radius: 1px;
  background: var(--fin-tint);
}
.o2c-add-btn {
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 140ms ease, color 140ms ease;
}
.o2c-add-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.o2c-add-btn svg {
  width: 13px;
  height: 13px;
}
.o2c-hover-acts {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
  opacity: 0;
  pointer-events: none;
  transition: opacity 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.o2c-card:hover .o2c-hover-acts,
.o2c-hd:focus-within .o2c-hover-acts,
.o2c-hover-acts:has([aria-expanded="true"]) {
  opacity: 1;
  pointer-events: auto;
}
.o2c-ico-btn {
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 140ms ease, color 140ms ease;
}
.o2c-ico-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.o2c-ico-btn svg {
  width: 13px;
  height: 13px;
  stroke-width: 1.75;
}
.o2c-bd {
  flex: 1;
  min-height: 0;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* ==================== Generic Host Shell (AI Cards & Legacy Modules) ==================== */
.ft-panel-head {
  height: 40px;
  padding: 0 16px;
  background: transparent;
  border-bottom: 1px solid var(--fin-hairline);
}
.ft-panel-title {
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  color: var(--foreground);
  gap: 8px;
  min-width: 0;
  flex: 1;
  overflow: hidden;
}
.ft-panel-title-txt {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 0 1 auto;
}
.ft-panel-head-meta {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  white-space: nowrap;
  flex: none;
  overflow: hidden;
}
.ft-panel-acts {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.ft-head-trigger {
  height: 22px;
  padding: 0 6px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  white-space: nowrap;
  transition: background 0.14s ease, color 0.14s ease;
}
.ft-head-trigger:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.ft-head-trigger.on {
  color: var(--fin-tint);
  background: var(--fin-tint-soft);
  font-weight: 600;
}
.wl-chart-readout {
  height: 22px;
  padding: 0 2px;
  flex-wrap: nowrap;
  font-size: 11.5px;
}
.ft-panel-head .ft-ico-btn {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  opacity: 0.36;
  transition: opacity 0.15s cubic-bezier(0.22, 1, 0.36, 1), background 0.15s ease, color 0.15s ease;
}
.fg-item:hover .ft-panel-head .ft-ico-btn,
.ft-panel-head .ft-ico-btn[aria-expanded="true"],
.ft-panel-head .ft-ico-btn.is-spinning,
.ft-panel-head .ft-ico-btn.is-done {
  opacity: 0.92;
}
.ft-panel-head .ft-ico-btn:hover {
  opacity: 1;
  background: var(--fin-seg-bg);
}

/* ==================== Dashboard Ticker & Inspector Rail ==================== */
.ft-ticker {
  height: 28px;
  padding: 0 12px;
  gap: 10px;
  background: var(--fin-card);
  border-bottom: 1px solid var(--fin-hairline);
}
.dash-ticker-track {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  mask-image: linear-gradient(to right, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);
}
.dash-ticker-marquee {
  display: flex;
  align-items: center;
  width: max-content;
  animation: dash-ticker-scroll 42s linear infinite;
}
.dash-ticker-marquee.slow {
  animation-duration: 68s;
}
.dash-ticker-track:hover .dash-ticker-marquee {
  animation-play-state: paused;
}
.dash-ticker-group {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-right: 24px;
  flex: none;
}
@keyframes dash-ticker-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .dash-ticker-marquee { animation: none; }
}
.dash-ticker-item {
  font-size: 11.5px;
  gap: 6px;
  flex: none;
}
.kl-zoom-tools {
  position: absolute;
  right: 54px;
  bottom: 28px;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 6px;
  background: var(--fin-toolbar);
  border: 1px solid var(--fin-border);
  box-shadow: var(--fin-card-shadow);
  opacity: 0;
  transition: opacity 0.15s ease;
}
.kl-wrap:hover .kl-zoom-tools {
  opacity: 1;
}
.kl-z-btn {
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
  display: inline-grid;
  place-items: center;
  padding: 0;
}
.kl-z-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.hist-item-acts {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
}
.hist-del-btn {
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  display: inline-grid;
  place-items: center;
  padding: 0;
  opacity: 0;
  transition: opacity 0.14s ease, color 0.14s ease, background 0.14s ease;
}
.hist-del-btn svg { width: 13px; height: 13px; }
.hist-item:hover .hist-del-btn,
.inbox-item:hover .hist-del-btn,
.hist-del-btn:focus-visible {
  opacity: 0.78;
}
.hist-del-btn:hover {
  opacity: 1 !important;
  color: var(--down);
  background: rgba(239, 68, 68, 0.12);
}

.ft-pulse-rail {
  background: var(--fin-canvas);
  border-left: 1px solid var(--fin-border);
  padding: 8px;
  gap: 8px;
  display: flex;
  flex-direction: column;
}
.ft-pulse-sec {
  padding: 10px 11px;
  border: 1px solid var(--fin-border);
  border-radius: 9px;
  background: var(--fin-card) !important;
  gap: 6px;
}
.ft-pulse-lbl {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  color: var(--muted-foreground);
}
.ft-mkt-row {
  padding: 3px 0;
  font-size: 11.5px;
}

/* ==================== Market Terminal (Apple Stocks Style) ==================== */
.mk-ribbon {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
  gap: 6px;
  padding: 8px 10px 2px;
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  border: none !important;
  border-bottom: none !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
.mk-ribbon::before,
.mk-ribbon::after { content: none !important; display: none !important; }
.mk-embedded { background: transparent !important; }
.mk-kpi {
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid var(--fin-border);
  border-right: 1px solid var(--fin-border);
  background: var(--fin-card);
  box-shadow: var(--fin-card-shadow);
  gap: 3px;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}
.mk-kpi:hover {
  background: var(--fin-card);
  box-shadow: var(--fin-card-shadow-hover);
}
.mk-kpi.on {
  background: var(--fin-card);
  border-color: var(--fin-tint);
  box-shadow: 0 0 0 1px var(--fin-tint-soft);
}
.mk-kpi::after {
  display: none !important;
}
.mk-kpi-top {
  font-size: 11px;
  font-weight: 600;
  color: var(--muted-foreground);
}
.mk-kpi-price {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--foreground);
}

/* Clean Quote Rows without mk-dot */
.mk-row {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) 68px 60px 64px 56px;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 12px;
  cursor: pointer;
  transition: background 0.12s ease;
}
.mk-row.no-chg { grid-template-columns: minmax(0, 1.35fr) 72px 66px 56px; }
.mk-row.no-spark { grid-template-columns: minmax(0, 1.35fr) 72px 62px 66px; }
.mk-row.no-chg.no-spark { grid-template-columns: minmax(0, 1.35fr) 78px 70px; }

.mk-row.mk-row-wl {
  grid-template-columns: minmax(0, 1.3fr) 68px 58px 64px 54px 36px;
}
.mk-row.mk-row-wl.no-chg { grid-template-columns: minmax(0, 1.3fr) 72px 66px 54px 36px; }
.mk-row.mk-row-wl.no-spark { grid-template-columns: minmax(0, 1.3fr) 72px 60px 64px 36px; }
.mk-row.mk-row-wl.no-chg.no-spark { grid-template-columns: minmax(0, 1.3fr) 78px 68px 36px; }

.mk-row.mk-row-mover {
  grid-template-columns: minmax(0, 1.45fr) 72px 68px 66px;
}

@container (max-width: 340px) {
  .mk-row .mk-col-spark { display: none !important; }
  .mk-row, .mk-row.no-spark { grid-template-columns: minmax(0, 1.35fr) 68px 58px 64px; }
  .mk-row.no-chg, .mk-row.no-chg.no-spark { grid-template-columns: minmax(0, 1.35fr) 74px 68px; }
  .mk-row.mk-row-wl, .mk-row.mk-row-wl.no-spark { grid-template-columns: minmax(0, 1.3fr) 66px 56px 62px 34px; }
  .mk-row.mk-row-wl.no-chg, .mk-row.mk-row-wl.no-chg.no-spark { grid-template-columns: minmax(0, 1.3fr) 70px 64px 34px; }
}

@container (max-width: 265px) {
  .mk-row .mk-col-chg { display: none !important; }
  .mk-row, .mk-row.no-chg, .mk-row.no-spark, .mk-row.no-chg.no-spark {
    grid-template-columns: minmax(0, 1fr) 68px 64px;
  }
  .mk-row.mk-row-wl, .mk-row.mk-row-wl.no-chg, .mk-row.mk-row-wl.no-spark, .mk-row.mk-row-wl.no-chg.no-spark {
    grid-template-columns: minmax(0, 1fr) 64px 60px 32px;
  }
  .mk-row.mk-row-mover {
    grid-template-columns: minmax(0, 1fr) 66px 64px;
  }
}

.mk-row:hover {
  background: var(--fin-row-hover);
}
.mk-row.on {
  background: var(--fin-row-active);
}

.mk-detail {
  background: var(--fin-card);
  border-left: 1px solid var(--fin-border);
}
.mk-detail-head {
  padding: 10px 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
.mk-detail-ctrl {
  padding: 6px 12px;
  background: var(--fin-card-subtle);
  border-bottom: 1px solid var(--fin-hairline);
}

/* ==================== News Stream (Apple News / Clean Wire) ==================== */
.ft-telemetry {
  min-height: 28px;
  padding: 4px 12px;
  gap: 14px;
  background: var(--fin-card-subtle);
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 11.5px;
}

.ft-breaking {
  height: 30px;
  padding: 0 12px;
  gap: 10px;
  background: rgba(225, 29, 72, 0.06);
  border-bottom: 1px solid rgba(225, 29, 72, 0.16);
  border-left: 3px solid var(--down);
}
.fin-breaking-lbl {
  font-size: 11px;
  font-weight: 700;
  color: var(--down);
  flex: none;
}

.ft-wire-wrap {
  background: var(--fin-card);
}
.ft-wire-row {
  display: grid;
  grid-template-columns: 78px 104px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  height: 31px;
  box-sizing: border-box;
  padding: 0 14px;
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 12.5px;
  cursor: pointer;
  transition: background 0.12s ease;
}
.ft-wire-row:hover {
  background: var(--fin-row-hover);
}
.ft-wire-row.on {
  background: var(--fin-row-active);
}
.ft-wire-row .ft-wire-title {
  color: var(--muted-foreground);
  font-weight: 400;
}
.ft-wire-row.unread .ft-wire-title {
  color: var(--foreground);
  font-weight: 600;
}
.fin-wire-src {
  font-size: 11.5px;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fin-ent-link {
  font-size: 11px;
  color: var(--muted-foreground);
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--fin-seg-bg);
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.14s ease, background 0.14s ease;
}
.fin-ent-link:hover {
  color: var(--fin-tint);
  background: var(--fin-tint-soft);
}

.ft-wire-detail {
  width: clamp(320px, 36vw, 468px);
  background: var(--fin-card);
  border-left: 1px solid var(--fin-border);
  padding: 0;
  gap: 0;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
}
.nwd-topbar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 16px 11px;
  border-bottom: 1px solid var(--fin-hairline);
  background: var(--fin-card);
}
.nwd-meta-row {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex-wrap: wrap;
}
.nwd-source-pill {
  font-size: 11px;
  font-weight: 600;
  color: var(--foreground);
  background: var(--fin-seg-bg);
  padding: 2px 8px;
  border-radius: 999px;
  white-space: nowrap;
}
.nwd-cat-tag {
  font-size: 11px;
  color: var(--muted-foreground);
  white-space: nowrap;
}
.nwd-time {
  font-size: 11px;
  color: var(--muted-foreground);
  opacity: 0.85;
  white-space: nowrap;
}
.nwd-top-utils {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.nwd-ico-btn {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}
.nwd-ico-btn svg { width: 14px; height: 14px; }
.nwd-ico-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.nwd-ico-btn.starred {
  color: #f59e0b;
}
.nwd-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.nwd-hero {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.nwd-headline {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.38;
  letter-spacing: -0.02em;
  color: var(--foreground);
}
.nwd-subheadline {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--muted-foreground);
}
.nwd-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px 0;
  border-top: 1px solid var(--fin-hairline);
  border-bottom: 1px solid var(--fin-hairline);
}
.nwd-toolbar-left {
  display: flex;
  align-items: center;
  gap: 7px;
}
.nwd-ai-btn {
  height: 30px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid color-mix(in srgb, var(--fin-tint) 30%, transparent);
  background: var(--fin-tint-soft);
  color: var(--fin-tint);
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease, transform 0.12s ease;
}
.nwd-ai-btn:hover {
  background: color-mix(in srgb, var(--fin-tint) 16%, transparent);
  border-color: color-mix(in srgb, var(--fin-tint) 48%, transparent);
}
.nwd-ai-btn:active { transform: scale(0.98); }
.nwd-btn-ico { display: inline-flex; width: 13px; height: 13px; }
.nwd-btn-ico svg { width: 13px; height: 13px; }
.nwd-sec-btn {
  height: 30px;
  padding: 0 11px;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: transparent;
  color: var(--foreground);
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease;
}
.nwd-sec-btn:hover { background: var(--fin-seg-bg); }
.nwd-sec-btn:disabled { opacity: 0.6; cursor: wait; }
.nwd-seg {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 7px;
  background: var(--fin-seg-bg);
  gap: 2px;
}
.nwd-seg-btn {
  height: 24px;
  padding: 0 8px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease, box-shadow 0.14s ease;
}
.nwd-seg-btn:hover { color: var(--foreground); }
.nwd-seg-btn.on {
  background: var(--fin-card);
  color: var(--foreground);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}
.nwd-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.nwd-ent-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 23px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--foreground);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.14s ease, color 0.14s ease, background 0.14s ease;
}
.nwd-ent-chip:hover {
  border-color: color-mix(in srgb, var(--fin-tint) 45%, transparent);
  color: var(--fin-tint);
  background: var(--fin-tint-soft);
}
.nwd-ent-dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--fin-tint);
  opacity: 0.72;
}
.nwd-tag-chip {
  display: inline-flex;
  align-items: center;
  height: 23px;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--fin-seg-bg);
  color: var(--muted-foreground);
  font-size: 11px;
}
.nwd-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.nwd-card {
  border-radius: 10px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.nwd-card-primary {
  background: var(--fin-card);
  border: 1px solid var(--fin-border);
  border-left: 3px solid var(--fin-tint);
}
.nwd-card-secondary {
  background: var(--fin-card-subtle);
  border: 1px solid var(--fin-hairline);
}
.nwd-card-kicker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.nwd-kicker-badge {
  font-size: 9.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--fin-tint-soft);
  color: var(--fin-tint);
}
.nwd-article-text {
  font-size: 13.75px;
  line-height: 1.82;
  color: var(--foreground);
  white-space: pre-wrap;
  word-break: break-word;
}
.nwd-orig-text {
  color: var(--muted-foreground);
  font-size: 13px;
  line-height: 1.72;
}
.nwd-cluster {
  border-top: 1px solid var(--fin-hairline);
  padding-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.nwd-cluster-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.03em;
  color: var(--muted-foreground);
}
.nwd-cluster-cnt {
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--fin-seg-bg);
  font-size: 10.5px;
}
.nwd-cluster-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.nwd-cluster-item {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 7px;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background 0.13s ease;
}
.nwd-cluster-item:hover {
  background: var(--fin-seg-bg);
}
.nwd-cluster-src {
  flex: none;
  font-size: 11px;
  font-weight: 600;
  color: var(--muted-foreground);
}
.nwd-cluster-title {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.nwd-cluster-item:hover .nwd-cluster-title {
  color: var(--fin-tint);
}

/* ==================== Nav Beta Tag & Embedded Dashboard Markets ==================== */
.nav-beta-tag {
  margin-left: auto;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--muted-foreground);
  opacity: 0.65;
  line-height: 1;
  pointer-events: none;
  flex: none;
}
.nav-item.on .nav-beta-tag {
  color: currentColor;
  opacity: 0.58;
}
.ws-tab-markets,
.ws-tab-with-ico {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

/* ==================== Chat Waiting Queue Dock ==================== */
.qf-dock {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px 7px;
  margin: -1px -1px 0;
  border-bottom: 1px solid var(--border);
  border-radius: 12px 12px 0 0;
  background: color-mix(in srgb, var(--muted) 72%, var(--card));
}
html[data-theme="dark"] .qf-dock {
  background: rgba(255, 255, 255, 0.03);
}
.qf-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 2px;
}
.qf-head-left {
  display: flex;
  align-items: center;
  gap: 6px;
}
.qf-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 18%, transparent);
  animation: qf-pulse 2s ease-in-out infinite;
}
@keyframes qf-pulse {
  0%, 100% { opacity: 0.95; transform: scale(1); }
  50% { opacity: 0.48; transform: scale(0.86); }
}
.qf-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--muted-foreground);
}
.qf-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 17px;
  height: 16px;
  padding: 0 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--primary) 12%, transparent);
  color: var(--primary);
  font-size: 10.5px;
  font-weight: 600;
}
.qf-clear-btn {
  border: none;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11px;
  padding: 1px 5px;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;
}
.qf-clear-btn:hover {
  background: var(--accent);
  color: var(--foreground);
}
.qf-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
  max-height: 126px;
  overflow-y: auto;
}
.qf-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 6px 5px 8px;
  border-radius: 8px;
  background: var(--card);
  border: 1px solid color-mix(in srgb, var(--border) 82%, transparent);
  transition: border-color 0.14s ease, background 0.14s ease;
}
.qf-row:hover {
  border-color: color-mix(in srgb, var(--primary) 34%, var(--border));
}
.qf-idx {
  flex: none;
  width: 16px;
  height: 16px;
  border-radius: 5px;
  background: var(--muted);
  color: var(--muted-foreground);
  font-size: 10px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.qf-text {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.qf-meta {
  flex: none;
  font-size: 10.5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--muted);
  color: var(--muted-foreground);
}
.qf-acts {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  opacity: 0.72;
  transition: opacity 0.14s ease;
}
.qf-row:hover .qf-acts { opacity: 1; }
.qf-act-btn {
  width: 22px;
  height: 22px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;
}
.qf-act-btn svg { width: 13px; height: 13px; }
.qf-act-btn:hover {
  background: var(--muted);
  color: var(--foreground);
}
.qf-act-btn.is-steer:hover {
  background: color-mix(in srgb, var(--primary) 13%, transparent);
  color: var(--primary);
}
.qf-act-btn.is-del:hover {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
}

/* ==================== Zero-Dependency Native Motion & Gliding Tooltip CSS ==================== */
.aui-g-tip {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2600;
  visibility: hidden;
  pointer-events: none;
  transition: visibility 0s linear 160ms;
}
.aui-g-tip.is-open {
  visibility: visible;
  will-change: transform;
  transition: visibility 0s linear 0s;
}
.aui-g-tip.is-open.is-gliding {
  transition:
    transform var(--aui-spring-selection),
    visibility 0s linear 0s;
}
.aui-g-tip-inner {
  position: relative;
  opacity: 0;
  transform: scale(0.72);
  filter: blur(2px);
  transition:
    transform 150ms cubic-bezier(0.33, 1, 0.68, 1),
    opacity 140ms cubic-bezier(0.33, 1, 0.68, 1),
    filter 140ms ease;
}
.aui-g-tip.is-open .aui-g-tip-inner {
  opacity: 1;
  transform: scale(1);
  filter: blur(0px);
  transition:
    transform var(--aui-spring-pop),
    opacity 180ms cubic-bezier(0.23, 1, 0.32, 1),
    filter 180ms cubic-bezier(0.23, 1, 0.32, 1);
}
.aui-g-tip-text {
  display: inline-block;
}
.aui-g-tip-text.is-swapping {
  animation: aui-tip-swap 160ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
@keyframes aui-tip-swap {
  0% {
    opacity: 0.25;
    filter: blur(2px);
    transform: translate3d(var(--tip-swap-x, 0px), var(--tip-swap-y, 0px), 0);
  }
  100% {
    opacity: 1;
    filter: blur(0px);
    transform: translate3d(0, 0, 0);
  }
}
.aui-g-tip-arrow {
  position: absolute;
  width: 7px;
  height: 7px;
  background: #0f172a;
  transform: translate(-50%, -50%) rotate(45deg);
  pointer-events: none;
}
.aui-g-tip.is-open.is-gliding .aui-g-tip-arrow {
  transition: left var(--aui-spring-selection), top var(--aui-spring-selection);
}
html[data-theme="dark"] .aui-g-tip-arrow {
  background: #e2e8f0;
}
.aui-g-tip[data-side="top"] .aui-g-tip-arrow { bottom: -6px; top: auto; }
.aui-g-tip[data-side="bottom"] .aui-g-tip-arrow { top: 0; bottom: auto; }
.aui-g-tip[data-side="left"] .aui-g-tip-arrow { right: -6px; left: auto; }
.aui-g-tip[data-side="right"] .aui-g-tip-arrow { left: 0; right: auto; }

/* Native Highlight Container & Gliding Pill */
.aui-hl-container {
  position: relative;
}
.aui-hl-indicator {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  pointer-events: none;
  will-change: transform;
  transition:
    transform var(--aui-spring-selection),
    width var(--aui-spring-selection),
    height var(--aui-spring-selection),
    opacity 160ms ease;
}

/* Native Switch smooth spring glide (replaces margin-left jump) */
.aui-switch .aui-switch-thumb {
  margin-left: 0 !important;
  transition: transform var(--aui-spring-thumb), width 140ms ease;
}
.aui-switch[data-state="checked"] .aui-switch-thumb {
  transform: translateX(18px);
}
.aui-switch.is-sm[data-state="checked"] .aui-switch-thumb {
  transform: translateX(13px);
}
.aui-switch.is-xs[data-state="checked"] .aui-switch-thumb {
  transform: translateX(11px);
}
.aui-switch:active:not(:disabled) .aui-switch-thumb {
  width: 21px;
}
.aui-switch.is-sm:active:not(:disabled) .aui-switch-thumb {
  width: 15px;
}
.aui-switch.is-xs:active:not(:disabled) .aui-switch-thumb {
  width: 13px;
}

/* Native Star Burst Particles */
.aui-star-btn {
  position: relative;
}
.aui-star-burst {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.aui-star-burst i {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 4px;
  height: 4px;
  margin: -2px 0 0 -2px;
  border-radius: 999px;
  background: #f59e0b;
  animation: aui-star-pop 480ms cubic-bezier(0.215, 0.61, 0.355, 1) forwards;
  --angle: calc(var(--p-idx) * 60deg);
}
@keyframes aui-star-pop {
  0% { opacity: 1; transform: rotate(var(--angle)) translateY(0) scale(1); }
  100% { opacity: 0; transform: rotate(var(--angle)) translateY(-14px) scale(0.2); }
}

/* Native Shimmering Text */
.aui-shimmer-text {
  background: linear-gradient(110deg, var(--shimmer-base, #9ca3af) 32%, var(--shimmer-hi, var(--foreground)) 50%, var(--shimmer-base, #9ca3af) 68%);
  background-size: 240% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: aui-shimmer-move var(--shimmer-dur, 1.4s) linear infinite;
}
@keyframes aui-shimmer-move {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}

/* Vue Transitions for Dialog / Overlay / Sheet / MenuPop / Popover / IconSwap / StepSwap / Toasts */
.aui-overlay-fade-enter-active,
.aui-overlay-fade-leave-active,
.aui-backdrop-enter-active,
.aui-backdrop-leave-active {
  transition: opacity var(--aui-overlay);
}
.aui-overlay-fade-enter-from,
.aui-overlay-fade-leave-to,
.aui-backdrop-enter-from,
.aui-backdrop-leave-to {
  opacity: 0;
}

.aui-dialog-tilt-enter-active {
  transition: transform var(--aui-spring-dialog), opacity 220ms ease;
}
.aui-dialog-tilt-leave-active {
  transition: transform var(--aui-dismiss), opacity var(--aui-dismiss);
}
.aui-dialog-tilt-enter-from {
  opacity: 0;
  transform: perspective(600px) rotateX(-10deg) translateY(10px) scale(0.95);
}
.aui-dialog-tilt-leave-to {
  opacity: 0;
  transform: translateY(6px) scale(0.96);
}

.aui-menu-pop-enter-active,
.aui-menu-pop-leave-active {
  transition: transform var(--aui-menu), opacity var(--aui-menu);
}
.aui-menu-pop-enter-from,
.aui-menu-pop-leave-to {
  opacity: 0;
  transform: translateX(var(--aui-slide-x, 0px)) scale(0.94);
}

.aui-pop-enter-active {
  transition: transform var(--aui-spring-pop), opacity 180ms ease;
}
.aui-pop-leave-active {
  transition: transform var(--aui-dismiss), opacity var(--aui-dismiss);
}
.aui-pop-enter-from,
.aui-pop-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.aui-sheet-right-enter-active,
.aui-sheet-left-enter-active,
.aui-sheet-top-enter-active,
.aui-sheet-bottom-enter-active {
  transition: transform var(--aui-sheet), opacity 220ms ease;
}
.aui-sheet-right-leave-active,
.aui-sheet-left-leave-active,
.aui-sheet-top-leave-active,
.aui-sheet-bottom-leave-active {
  transition: transform var(--aui-dismiss), opacity var(--aui-dismiss);
}
.aui-sheet-right-enter-from, .aui-sheet-right-leave-to { opacity: 0; transform: translateX(100%); }
.aui-sheet-left-enter-from, .aui-sheet-left-leave-to { opacity: 0; transform: translateX(-100%); }
.aui-sheet-top-enter-from, .aui-sheet-top-leave-to { opacity: 0; transform: translateY(-100%); }
.aui-sheet-bottom-enter-from, .aui-sheet-bottom-leave-to { opacity: 0; transform: translateY(100%); }

.aui-ico-swap-enter-active,
.aui-ico-swap-leave-active {
  transition: transform var(--aui-swap), opacity var(--aui-swap), filter var(--aui-swap);
}
.aui-ico-swap-enter-from,
.aui-ico-swap-leave-to {
  opacity: 0;
  transform: scale(0.65);
  filter: blur(2px);
}
.aui-ico-spin-enter-active,
.aui-ico-spin-leave-active {
  transition: transform var(--aui-spin), opacity var(--aui-spin), filter var(--aui-spin);
}
.aui-ico-spin-enter-from { opacity: 0; transform: scale(0.6) rotate(-75deg); filter: blur(2px); }
.aui-ico-spin-leave-to { opacity: 0; transform: scale(0.6) rotate(75deg); filter: blur(2px); }

.aui-step-next-enter-active,
.aui-step-prev-enter-active {
  transition: transform var(--aui-panel-in), opacity var(--aui-panel-in), filter var(--aui-panel-in);
}
.aui-step-next-leave-active,
.aui-step-prev-leave-active {
  transition: transform var(--aui-panel-out), opacity var(--aui-panel-out), filter var(--aui-panel-out);
}
.aui-step-next-enter-from { opacity: 0; transform: translateX(20px); filter: blur(3px); }
.aui-step-next-leave-to { opacity: 0; transform: translateX(-20px); filter: blur(3px); }
.aui-step-prev-enter-from { opacity: 0; transform: translateX(-20px); filter: blur(3px); }
.aui-step-prev-leave-to { opacity: 0; transform: translateX(20px); filter: blur(3px); }

.aui-capsule-enter-active {
  transition: transform var(--aui-spring-pop), opacity 180ms ease, top 240ms ease;
}
.aui-capsule-leave-active {
  transition: transform var(--aui-dismiss), opacity var(--aui-dismiss);
}
.aui-capsule-enter-from,
.aui-capsule-leave-to {
  opacity: 0;
  transform: translateY(-16px) scale(0.92);
}

.aui-undo-enter-active {
  transition: transform var(--aui-spring-pop), opacity 200ms ease;
}
.aui-undo-leave-active {
  transition: transform var(--aui-dismiss), opacity var(--aui-dismiss);
}
.aui-undo-move {
  transition: transform var(--aui-spring-selection);
}
.aui-undo-enter-from,
.aui-undo-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.94);
}
.aui-dd-item.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.ws-tab-ico {
  display: inline-flex;
  width: 12px;
  height: 12px;
  opacity: 0.78;
}
.ws-tab-ico svg { width: 12px; height: 12px; }
.mk-embedded {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.mk-subbar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 5px 12px;
  background: var(--fin-card-subtle);
  border-bottom: 1px solid var(--fin-hairline);
}
.mk-subtabs {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  min-width: 0;
}
.mk-subtab {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 9px;
  border-radius: 6px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.13s ease, color 0.13s ease;
}
.mk-subtab:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.mk-subtab.on {
  background: var(--fin-card);
  color: var(--foreground);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06), inset 0 0 0 1px var(--fin-border);
}
.mk-subtab-add {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 1px dashed var(--fin-border);
  background: transparent;
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.13s ease, color 0.13s ease;
}
.mk-subtab-add svg { width: 11px; height: 11px; }
.mk-subtab-add:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.mk-subbar-stats {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  color: var(--muted-foreground);
  flex: none;
}

.news-cluster-box {
  border-radius: 8px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card-subtle);
  padding: 8px 10px;
}
.news-bilingual-col {
  border-radius: 8px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card-subtle);
  padding: 10px 12px;
  line-height: 1.68;
}
.news-detail-content {
  line-height: 1.75;
  color: var(--foreground);
}

.ft-statusbar {
  height: 24px;
  padding: 0 12px;
  background: var(--fin-card-subtle);
  border-top: 1px solid var(--fin-border);
  font-size: 11px;
  color: var(--muted-foreground);
}

/* ==================== Widgets Hub, Picker, Drawer & Gallery ==================== */
.qw-wrap {
  position: relative;
}
.qw-ctrl {
  height: 28px;
  min-height: 28px;
  padding: 0 12px;
  gap: 8px;
  flex-wrap: nowrap;
  overflow: hidden;
  background: transparent;
  border-bottom: 0;
}
.qw-ctrl-micro {
  height: 24px;
  min-height: 24px;
  font-size: 11px;
  font-weight: 500;
  gap: 10px;
}
.qw-ctrl-custom-row {
  height: auto;
  min-height: 26px;
  padding: 2px 12px 4px;
  flex-wrap: wrap;
}
.qw-inline-sel {
  height: 22px;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--foreground);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  flex: none;
  transition: background 0.14s ease, border-color 0.14s ease;
}
.qw-inline-sel:hover,
.qw-inline-sel:focus {
  background: var(--fin-seg-bg);
  border-color: var(--fin-border);
}
.qw-inline-meta {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.qw-custom-float {
  position: absolute;
  top: 6px;
  right: 8px;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px 4px;
  border-radius: 6px;
  background: var(--fin-card);
  border: 1px solid var(--fin-border);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s cubic-bezier(0.22, 1, 0.36, 1);
}
.fg-item:hover .qw-custom-float,
.qw-wrap:hover .qw-custom-float,
.qw-custom-float.is-visible {
  opacity: 1;
  pointer-events: auto;
}
.qw-inp,
.qw-sel {
  border-radius: 6px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
}

/* ==================== Global SymbolPicker (Command-Menu Style) ==================== */
.sp-trigger {
  height: 26px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: var(--fin-seg-bg);
  padding: 0 8px;
  gap: 5px;
  font-size: 12px;
  color: var(--foreground);
  transition: background-color 140ms ease, border-color 140ms ease;
}
.sp-picker.compact .sp-trigger {
  height: 24px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 11.5px;
}
.sp-trigger:hover {
  border-color: var(--fin-border);
  background: var(--fin-card-subtle);
}
.sp-picker.open .sp-trigger,
.sp-trigger:focus-within {
  background: var(--fin-card);
  border-color: var(--fin-tint);
  box-shadow: none;
}
.sp-ico {
  width: 12px;
  height: 12px;
  color: var(--muted-foreground);
  opacity: 0.72;
}
.sp-val {
  font-weight: 500;
  color: var(--foreground);
}
.sp-caret {
  font-size: 10px;
  color: var(--muted-foreground);
  opacity: 0.65;
}
.sp-popover {
  border-radius: 10px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.12), 0 1px 3px rgba(15, 23, 42, 0.06);
  max-height: 316px;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0 0 4px;
}
html.dark .sp-popover,
html[data-theme="dark"] .sp-popover {
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.56), 0 0 0 1px rgba(237, 237, 237, 0.06);
}
.sp-pop-inner {
  display: flex;
  flex-direction: column;
}
.sp-pop-body {
  display: flex;
  flex-direction: column;
  padding-bottom: 2px;
}
.sp-pop-sec {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px 5px;
  font-size: 11px;
  font-weight: 500;
  color: var(--muted-foreground);
  background: var(--fin-card) !important;
  border-bottom: 1px solid var(--fin-hairline);
  margin-bottom: 3px;
  position: sticky;
  top: 0;
  z-index: 3;
}
.sp-pop-body > .sp-pop-sec:not(:first-child) {
  margin-top: 4px;
  border-top: 1px solid var(--fin-hairline);
}
.sp-pop-empty {
  padding: 20px 12px;
  text-align: center;
  font-size: 12px;
  color: var(--muted-foreground);
}
.sp-pop-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 8px;
  height: 32px;
  margin: 0 5px;
  padding: 0 7px;
  border-radius: 6px;
  border-bottom: 0 !important;
  box-shadow: none !important;
  font-size: 12px;
  cursor: pointer;
  transition: background-color 110ms ease;
}
.sp-pop-item:hover,
.sp-pop-item.is-active {
  background: var(--fin-row-hover) !important;
}
.sp-pop-item.on {
  background: var(--fin-row-active) !important;
  box-shadow: none !important;
}
.sp-id {
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 7px;
  overflow: hidden;
}
.sp-name {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 0 1 auto;
}
.sp-code {
  font-size: 11px;
  font-weight: 400 !important;
  color: var(--muted-foreground) !important;
  white-space: nowrap;
  flex: none;
}
.sp-mkt {
  font-size: 11px;
  color: var(--muted-foreground);
  opacity: 0.78;
  white-space: nowrap;
  text-align: right;
}
.sp-pct {
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
  text-align: right;
}
.sp-wl-pill {
  width: 22px !important;
  height: 22px !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 5px !important;
  background: transparent !important;
  color: var(--muted-foreground);
  opacity: 0.35;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: opacity 120ms ease, color 120ms ease, background-color 120ms ease;
}
.sp-pop-item:hover .sp-wl-pill,
.sp-pop-item.is-active .sp-wl-pill {
  opacity: 0.72;
}
.sp-wl-pill:hover {
  opacity: 1 !important;
  border: 0 !important;
  color: #d99316 !important;
  background: var(--fin-seg-bg) !important;
}
.sp-wl-pill.on {
  opacity: 0.92 !important;
  border: 0 !important;
  color: #e5a00d !important;
  background: transparent !important;
}
.sp-wl-pill.on:hover {
  opacity: 1 !important;
  background: var(--fin-seg-bg) !important;
}
.sp-wl-ico {
  width: 13px !important;
  height: 13px !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sp-wl-ico svg {
  width: 13px !important;
  height: 13px !important;
}

.wcd-sec {
  padding: 10px 12px;
  border: 1px solid var(--fin-border);
  border-radius: 9px;
  background: var(--fin-card-subtle);
}
.wcd-sec-title {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  color: var(--foreground);
}

.wg-card {
  border-radius: 10px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  box-shadow: var(--fin-card-shadow);
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}
.wg-card:hover {
  border-color: rgba(0, 122, 255, 0.35);
  box-shadow: var(--fin-card-shadow-hover);
  transform: translateY(-1px);
}
.wg-thumb {
  height: 104px;
  background: #0f172a;
  border-bottom: 1px solid var(--fin-hairline);
}

.div-alert-card,
.mc-quad,
.mc-playbook,
.cd-tile,
.rs-card,
.ic-row {
  border-radius: 8px;
  border-color: var(--fin-border);
}

.fin-stat-txt {
  font-size: 11px;
  font-weight: 600;
}
.fin-stat-txt.high { color: var(--down); }
.fin-stat-txt.warn { color: #d97706; }
html.dark .fin-stat-txt.warn { color: #fbbf24; }
.fin-stat-txt.ok { color: var(--up); }
.fin-stat-txt.info { color: var(--muted-foreground); }

/* Entity Pulse & Geo Atlas refinements */
.ep-toolbar {
  background: var(--fin-card-subtle);
  border-bottom: 1px solid var(--fin-hairline);
}
.ga-seg,
.ga-conflict-scale,
.ga-zoom-grp,
.ga-dock {
  border-radius: 8px;
  border-color: var(--fin-border);
}
.ga-pulse-ring {
  animation: none !important;
  opacity: 0.36;
}

/* ==================== Interrupted Continue Shimmer Button ==================== */
.composer-box {
  position: relative;
}
.composer-continue-btn {
  position: absolute;
  right: 0;
  bottom: calc(100% + 10px);
  z-index: 8;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  padding: 0 18px;
  border-radius: 9999px;
  background: var(--fin-card);
  border: 1px solid rgba(42, 77, 208, 0.32);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
  color: rgb(42, 77, 208);
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease, transform 0.14s ease;
}
.composer-continue-ico {
  width: 13px;
  height: 13px;
  flex: none;
}
html.dark .composer-continue-btn,
html[data-theme="dark"] .composer-continue-btn {
  background: var(--fin-card);
  border-color: rgba(96, 165, 250, 0.38);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
  color: #7ab3ff;
}
@media (prefers-reduced-motion: reduce) {
  .aui-g-tip-inner,
  .aui-hl-indicator,
  .aui-shimmer-text,
  .aui-ico-spin {
    animation: none !important;
    transition: none !important;
    filter: none !important;
  }
}
.composer-continue-btn:hover {
  border-color: rgb(42, 77, 208);
  background: var(--fin-card-subtle);
  box-shadow: 0 4px 12px rgba(42, 77, 208, 0.14);
  transform: translateY(-1px);
}
html.dark .composer-continue-btn:hover,
html[data-theme="dark"] .composer-continue-btn:hover {
  border-color: #7ab3ff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
}
.composer-continue-btn:active {
  transform: translateY(0) scale(0.97);
}
.composer-continue-btn::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    transparent 20%,
    rgba(255, 255, 255, 0.55) 50%,
    transparent 80%
  );
  transform: translateX(-120%);
  animation: o2-continue-shimmer 1.6s linear infinite;
  pointer-events: none;
}
html.dark .composer-continue-btn::after,
html[data-theme="dark"] .composer-continue-btn::after {
  background: linear-gradient(
    110deg,
    transparent 20%,
    rgba(255, 255, 255, 0.14) 50%,
    transparent 80%
  );
}
@keyframes o2-continue-shimmer {
  0% { transform: translateX(-120%); }
  100% { transform: translateX(120%); }
}
.continue-fade-up-enter-active {
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.continue-fade-up-leave-active {
  transition: opacity 180ms cubic-bezier(0.4, 0, 1, 1),
              transform 180ms cubic-bezier(0.4, 0, 1, 1);
  pointer-events: none;
}
.continue-fade-up-enter-from {
  opacity: 0;
  transform: translateY(8px) scale(0.97);
}
.continue-fade-up-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.97);
}
@media (prefers-reduced-motion: reduce) {
  .composer-continue-btn::after { animation: none; }
  .continue-fade-up-enter-from,
  .continue-fade-up-leave-to { transform: none; }
}

/* ==================== K-Line Clustered Event Popover ==================== */
.kl-ev-pop {
  position: absolute;
  left: 8px;
  top: 8px;
  z-index: 8;
  width: min(290px, calc(100% - 70px));
  max-height: 150px;
  overflow-y: auto;
  padding: 6px 8px;
  border-radius: 8px;
  background: var(--fin-toolbar);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--fin-border);
  box-shadow: var(--fin-card-shadow-hover);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.kl-ev-head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--muted-foreground);
  padding-bottom: 3px;
  border-bottom: 1px solid var(--fin-hairline);
}
.kl-ev-anom {
  padding: 0 5px;
  border-radius: 999px;
  font-size: 9.5px;
  background: rgba(245, 158, 11, 0.16);
  color: #d97706;
}
.kl-ev-x {
  border: none;
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  font-size: 13px;
  line-height: 1;
  padding: 0 2px;
}
.kl-ev-row {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 11px;
  line-height: 1.4;
  color: var(--foreground);
  cursor: pointer;
  padding: 2px 3px;
  border-radius: 4px;
}
.kl-ev-row:hover {
  background: var(--fin-row-hover);
  color: var(--fin-tint);
}
.kl-ev-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
  margin-top: 5px;
}
.kl-ev-ttl {
  flex: 1;
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ==================== Chat Tool Step Single-Line Truncation ==================== */
.sbf-item {
  flex-wrap: nowrap !important;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
}
.sbf-item .tool-q {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sbf-item .tool-n {
  flex: none;
  white-space: nowrap;
}

/* ==================== Lightweight Charts Drawing Toolbar ==================== */
.kl-draw-bar {
  position: absolute;
  left: 8px;
  top: 8px;
  z-index: 9;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px 3px;
  border-radius: 7px;
  background: var(--fin-toolbar);
  border: 1px solid var(--fin-border);
  box-shadow: var(--fin-card-shadow);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  opacity: 0.72;
  transition: opacity 0.15s ease, background 0.15s ease;
  max-width: calc(100% - 76px);
  overflow-x: auto;
  scrollbar-width: none;
}
.kl-draw-bar::-webkit-scrollbar { display: none; }
.kl-wrap:hover .kl-draw-bar,
.bt-kline-canvas-wrap:hover .kl-draw-bar,
.kl-draw-bar.is-open,
.kl-draw-bar:hover {
  opacity: 1;
}
.kl-d-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-width: 22px;
  height: 22px;
  padding: 0 4px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  flex: none;
  transition: background 0.12s ease, color 0.12s ease;
}
.kl-d-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.kl-d-btn.active {
  background: var(--fin-tint-soft);
  color: var(--fin-tint);
}
.kl-d-btn.muted {
  opacity: 0.45;
}
.kl-d-btn.danger:hover {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
}
.kl-d-badge {
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1;
  font-family: ui-monospace, SFMono-Regular, Menlo, "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif;
  color: var(--fin-tint);
}
.kl-d-sep {
  width: 1px;
  height: 13px;
  margin: 0 2px;
  background: var(--fin-border);
  flex: none;
}
.kl-draw-text-pop {
  position: absolute;
  z-index: 15;
  transform: translate(-4px, -14px);
}
.kl-draw-text-inp {
  min-width: 150px;
  height: 26px;
  padding: 0 8px;
  font-size: 12px;
  border-radius: 6px;
  border: 1px solid var(--fin-tint);
  background: var(--fin-card);
  color: var(--foreground);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
  outline: none;
}
.kl-ma-legend {
  position: absolute;
  left: 56px;
  top: 10px;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  font-weight: 600;
  font-family: ui-monospace, SFMono-Regular, Menlo, "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif;
  pointer-events: none;
  opacity: 0.85;
}
.kl-pane-tag {
  position: absolute;
  left: 8px;
  z-index: 6;
  margin-top: 4px;
  padding: 0 4px;
  font-size: 9.5px;
  font-weight: 600;
  font-family: ui-monospace, SFMono-Regular, Menlo, "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif;
  color: var(--muted-foreground);
  background: var(--fin-card);
  border-radius: 3px;
  opacity: 0.82;
  pointer-events: none;
}

/* ==================== Unified Panel Header Icons (Matching Live Charts) ==================== */
.ft-panel-head .ft-ico-btn {
  width: 24px !important;
  height: 24px !important;
  border-radius: 6px !important;
  color: var(--muted-foreground);
  opacity: 0.62;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.ft-panel-head .ft-ico-btn svg {
  width: 13px !important;
  height: 13px !important;
  stroke-width: 1.75;
}
.ft-panel-head .ft-ico-btn:hover {
  opacity: 1 !important;
  color: var(--foreground);
  background: var(--fin-seg-bg);
}

/* ==================== Clean Inline Clickable Text Tabs ==================== */
.o2-text-tabs {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}
.o2-text-tab {
  position: relative;
  border: none;
  background: transparent;
  padding: 2px 1px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.14s ease;
}
.o2-text-tab:hover:not(:disabled) {
  color: var(--foreground);
}
.o2-text-tab.on {
  color: var(--fin-tint);
  font-weight: 600;
}
.o2-text-tab.on::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1.5px;
  border-radius: 1px;
  background: var(--fin-tint);
}
.o2-vsep {
  width: 1px;
  height: 12px;
  background: var(--fin-border);
  flex: none;
  margin: 0 2px;
}

/* ==================== Divergence Radar Minimalist Institutional UI ==================== */
.div-filter-bar {
  flex: none;
  height: 28px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid var(--fin-hairline);
}
.div-filter-r {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.div-tab-cnt {
  margin-left: 3px;
  font-size: 10px;
  font-weight: 600;
  color: #dc2626;
}
.div-ref-btn {
  width: 20px !important;
  height: 20px !important;
  opacity: 0.55;
}
.div-ref-btn:hover { opacity: 1; }
.div-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.div-telemetry {
  flex: none;
  padding: 10px 12px 9px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.div-tel-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.div-tel-score-wrap {
  display: inline-flex;
  align-items: baseline;
  min-width: 0;
}
.div-tel-score {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
  color: var(--foreground);
}
.div-telemetry.lvl-high .div-tel-score { color: #dc2626; }
.div-telemetry.lvl-warn .div-tel-score { color: #d97706; }
.div-telemetry.lvl-ok .div-tel-score { color: #0f9d58; }
.div-tel-denom {
  font-size: 10.5px;
  color: var(--muted-foreground);
  opacity: 0.6;
  margin-left: 1px;
}
.div-tel-regime {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--muted-foreground);
  margin-left: 8px;
  white-space: nowrap;
}
.div-tel-regime.high { color: #dc2626; }
.div-tel-regime.warn { color: #d97706; }
.div-tel-regime.ok { color: #0f9d58; }
.div-tel-regime.info { color: var(--fin-tint); }
.div-tel-metrics {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  color: var(--muted-foreground);
  white-space: nowrap;
}
.div-tel-metrics b {
  font-weight: 600;
  color: var(--foreground);
}
.div-tel-sep { opacity: 0.4; }
.div-tel-track {
  width: 100%;
  height: 2.5px;
  border-radius: 999px;
  background: var(--fin-hairline);
  overflow: hidden;
}
.div-tel-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--fin-tint);
  transition: width 0.25s ease;
}
.div-telemetry.lvl-high .div-tel-fill { background: #dc2626; }
.div-telemetry.lvl-warn .div-tel-fill { background: #d97706; }
.div-telemetry.lvl-ok .div-tel-fill { background: #0f9d58; }

.div-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}
.div-row {
  position: relative;
  padding: 8px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 3px;
  cursor: pointer;
  transition: background 0.12s ease;
}
.div-row:last-child { border-bottom: 0; }
.div-row:hover { background: var(--fin-row-hover); }
.div-row.is-open { background: var(--fin-card-subtle); }
.div-row.lvl-high::before,
.div-row.lvl-warn::before {
  content: "";
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 2px;
  border-radius: 0 2px 2px 0;
}
.div-row.lvl-high::before { background: #dc2626; }
.div-row.lvl-warn::before { background: #d97706; }
.div-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.div-row-id {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}
.div-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
  background: var(--fin-tint);
  opacity: 0.85;
}
.div-dot.high { background: #dc2626; opacity: 1; }
.div-dot.warn { background: #d97706; opacity: 1; }
.div-dot.ok { background: #0f9d58; opacity: 0.9; }
.div-dot.medium { background: var(--fin-tint); opacity: 0.9; }
.div-row-cat {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--foreground);
  white-space: nowrap;
}
.div-row-subtag {
  font-size: 11px;
  font-weight: 500;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.div-row-subtag.high { color: #dc2626; }
.div-row-subtag.warn { color: #d97706; }
.div-row-subtag.ok { color: #0f9d58; }
.div-row-subtag.medium,
.div-row-subtag.info { color: var(--muted-foreground); }
.div-row-right {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.div-row-metric {
  font-size: 11px;
  font-weight: 600;
  color: var(--foreground);
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.div-row-metric.high { color: #dc2626; }
.div-row-metric.warn { color: #d97706; }
.div-row-metric.ok { color: #0f9d58; }
.div-row-metric.medium,
.div-row-metric.info { color: var(--fin-tint); }
.div-row-ai {
  width: 20px !important;
  height: 20px !important;
  opacity: 0;
  transition: opacity 0.12s ease;
}
.div-row:hover .div-row-ai,
.div-row.is-open .div-row-ai { opacity: 0.85; }
.div-row-ai:hover { opacity: 1 !important; }
.div-row-sub {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding-left: 13px;
}
.div-row-title {
  font-size: 11.5px;
  line-height: 1.4;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}
.div-row.is-open .div-row-title {
  white-space: normal;
  color: var(--foreground);
}
.div-row-meta {
  font-size: 10px;
  color: var(--muted-foreground);
  opacity: 0.72;
  white-space: nowrap;
  flex: none;
}
.div-row-detail {
  padding: 4px 0 2px 13px;
}
.div-row-detail p {
  margin: 0;
  font-size: 11px;
  line-height: 1.5;
  color: var(--muted-foreground);
  word-break: break-word;
}

.dn-content-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dn-ctx-foot {
  padding-top: 6px;
  border-top: 1px solid var(--fin-hairline);
  font-size: 10.5px;
  color: var(--muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ==================== Macro Clock v2 (Formal Institutional) ==================== */
.mc2-wrap {
  padding: 9px 10px;
  gap: 9px;
}
.mc2-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--fin-hairline);
}
.mc2-head-l {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}
.mc2-regime {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--foreground);
}
.mc2-regime-sub {
  font-size: 11px;
  color: var(--muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mc2-ai-btn {
  width: 24px !important;
  height: 24px !important;
  border-radius: 6px !important;
  flex-shrink: 0;
}
.mc2-quads {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--fin-hairline);
  border: 1px solid var(--fin-hairline);
  border-radius: 7px;
  overflow: hidden;
}
.mc2-quad {
  position: relative;
  background: var(--card);
  padding: 7px 9px 7px 11px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  opacity: 0.56;
  transition: opacity 0.15s ease, background 0.15s ease;
}
.mc2-quad.on {
  opacity: 1;
  background: var(--fin-card-subtle);
}
.mc2-quad.on::before {
  content: "";
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 2.5px;
  border-radius: 0 2px 2px 0;
  background: var(--fin-tint);
}
.mc2-quad-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px;
}
.mc2-quad-name {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--foreground);
}
.mc2-quad.on .mc2-quad-name {
  font-weight: 700;
  color: var(--fin-tint);
}
.mc2-quad-sub {
  font-size: 9.5px;
  color: var(--muted-foreground);
}
.mc2-quad-asset {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--foreground);
}
.mc2-factors {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mc2-factor-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.mc2-factor-lbl {
  width: 60px;
  flex: none;
  font-size: 11px;
  color: var(--muted-foreground);
}
.mc2-bar-track {
  position: relative;
  flex: 1;
  height: 4px;
  border-radius: 999px;
  background: var(--fin-hairline);
  overflow: hidden;
}
.mc2-bar-zero {
  position: absolute;
  left: 50%;
  top: -1px;
  bottom: -1px;
  width: 1px;
  background: var(--fin-border);
  z-index: 2;
}
.mc2-bar-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 999px;
  background: var(--muted-foreground);
}
.mc2-bar-fill.pos { background: var(--fin-tint); }
.mc2-bar-fill.neg { background: #64748b; }
.mc2-factor-val {
  width: 40px;
  text-align: right;
  font-size: 11px;
  font-weight: 600;
  color: var(--foreground);
}
.mc2-factor-val.pos { color: var(--fin-tint); }
.mc2-factor-val.neg { color: var(--muted-foreground); }
.mc2-alloc {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 0;
  border-top: 1px solid var(--fin-hairline);
  border-bottom: 1px solid var(--fin-hairline);
}
.mc2-alloc-k {
  font-size: 10.5px;
  color: var(--muted-foreground);
  flex: none;
}
.mc2-alloc-v {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--foreground);
  text-align: right;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mc2-probes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px 10px;
}
.mc2-probe {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px;
  padding: 2px 0;
  cursor: pointer;
  border-radius: 4px;
}
.mc2-probe:hover .mc2-probe-nm { color: var(--foreground); }
.mc2-probe-nm {
  font-size: 10.5px;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mc2-probe-v {
  font-size: 10.5px;
  font-weight: 600;
  flex: none;
}

/* ==================== Sector Heatmap & Breadth Card ==================== */
.st-wrap {
  width: 100%;
  min-height: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.st-stage-shell {
  flex: 1 1 auto;
  min-height: 0;
  position: relative;
  overflow: hidden;
}
.st-stage {
  position: relative;
  width: calc(100% + 3px);
  height: calc(100% + 3px);
  margin: -1.5px;
}
.st-tile {
  position: absolute;
  border: 0;
  border-radius: 4px;
  padding: 9px 11px;
  margin: 0;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  transition: filter 140ms cubic-bezier(0.22, 1, 0.36, 1);
  font-family: inherit;
}
.st-tile:hover {
  filter: brightness(1.06);
}
html:not(.dark):not([data-theme="dark"]) .st-tile:hover {
  filter: brightness(0.965);
}
.st-tile:focus-visible {
  outline: 2px solid var(--fin-tint);
  outline-offset: -2px;
}
.st-tile-top {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.st-tm-name {
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.st-tm-sub {
  font-size: 11px;
  line-height: 1.3;
  opacity: 0.78;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.st-tm-pct {
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
}
.st-tile.st-d-compact {
  padding: 6px 8px;
}
.st-tile.st-d-compact .st-tm-name {
  font-size: 11.5px;
}
.st-tile.st-d-compact .st-tm-pct {
  font-size: 12px;
}
.st-tile.st-d-tiny {
  padding: 4px 6px;
}
.st-tile.st-d-tiny .st-tm-name {
  font-size: 11px;
}
.st-tile.st-d-tiny .st-tm-pct {
  font-size: 11px;
}
.st-tip {
  position: absolute;
  z-index: 20;
  pointer-events: none;
  min-width: 176px;
  max-width: 224px;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--fin-card);
  border: 1px solid var(--fin-border);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
  color: var(--foreground);
  font-size: 11.5px;
}
.st-tip-hd {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 5px;
  margin-bottom: 5px;
  border-bottom: 1px solid var(--fin-hairline);
}
.st-tip-name {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.st-tip-rows {
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 11px;
}
.st-tip-rows > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.st-tip-rows span {
  color: var(--muted-foreground);
}
.st-tip-rows b {
  font-weight: 600;
  color: var(--foreground);
}
.st-breadth-foot {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.st-breadth-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11.5px;
  color: var(--muted-foreground);
  min-width: 0;
}
.st-breadth-left,
.st-breadth-right {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.st-breadth-right {
  flex: none;
}
.st-dot-sep {
  opacity: 0.5;
  margin: 0 1px;
}
.st-lead-nm {
  color: var(--foreground);
  font-weight: 500;
}
.st-up {
  color: var(--up);
  font-weight: 600;
}
.st-dn {
  color: var(--down);
  font-weight: 600;
}
.st-warn {
  color: #b4690e;
  font-weight: 600;
}
html.dark .st-warn,
html[data-theme="dark"] .st-warn {
  color: #df9e36;
}
.st-breadth-track {
  display: flex;
  height: 6px;
  border-radius: 3px;
  overflow: hidden;
  gap: 2px;
  background: var(--fin-seg-bg);
}
.st-bt-up {
  background: var(--up);
  transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-bt-dn {
  background: var(--down);
  transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

/* ==================== Sector Heatmap & Macro Curve Header Strips ==================== */
.sh-meta-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2px 2px 4px;
  border-bottom: 1px solid var(--fin-hairline);
  flex: none;
  font-size: 11px;
}
.sh-breadth-grp {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}
.sh-up { color: var(--up); font-weight: 700; }
.sh-dn { color: var(--down); font-weight: 700; }
.sh-mini-bar {
  display: inline-flex;
  width: 46px;
  height: 5px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--fin-seg-bg);
}
.sh-src {
  font-size: 10px;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sh-avg {
  margin-left: auto;
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  flex: none;
}
.mc-spread-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 3px 2px 6px;
  border-bottom: 1px solid var(--fin-hairline);
  flex: none;
}
.mc-spread-kpi {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
}
.mc-spread-lbl {
  font-size: 10.5px;
  color: var(--muted-foreground);
  font-weight: 500;
}
.mc-spread-val {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.mc-spread-unit {
  font-size: 10px;
  font-weight: 500;
  margin-left: 1px;
  opacity: 0.78;
}
.mc-spread-state {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.01em;
}
.mc-spread-state.warn { color: #d97706; }
.mc-spread-state.high { color: #dc2626; }
.mc-spread-state.ok { color: #059669; }
html.dark .mc-spread-state.warn { color: #fbbf24; }
html.dark .mc-spread-state.high { color: #f87171; }
html.dark .mc-spread-state.ok { color: #34d399; }

/* ==================== Golden Note Skeleton & Editorial Prose ==================== */
.dn-body {
  padding: 10px 12px !important;
  overflow-y: auto;
}
.dn-skel {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 6px 2px;
}
.dn-skel-head {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  color: var(--muted-foreground);
  margin-bottom: 2px;
}
.dn-skel-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--fin-tint);
  animation: dn-pulse 1.2s ease-in-out infinite;
}
.dn-skel-line {
  height: 9px;
  border-radius: 999px;
  background: linear-gradient(
    105deg,
    rgba(15, 23, 42, 0.045) 0%,
    rgba(15, 23, 42, 0.045) 36%,
    rgba(255, 255, 255, 0.78) 50%,
    rgba(15, 23, 42, 0.045) 64%,
    rgba(15, 23, 42, 0.045) 100%
  );
  background-color: rgba(15, 23, 42, 0.035);
  background-size: 240% 100%;
  animation: dn-shimmer 1.65s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
:root[data-theme="dark"] .dn-skel-line,
html.dark .dn-skel-line {
  background: linear-gradient(
    105deg,
    rgba(255, 255, 255, 0.035) 0%,
    rgba(255, 255, 255, 0.035) 36%,
    rgba(255, 255, 255, 0.11) 50%,
    rgba(255, 255, 255, 0.035) 64%,
    rgba(255, 255, 255, 0.035) 100%
  );
  background-color: rgba(255, 255, 255, 0.025);
  background-size: 240% 100%;
}
.dn-skel-line.w-100 { width: 100%; }
.dn-skel-line.w-92 { width: 92%; }
.dn-skel-line.w-85 { width: 85%; }
.dn-skel-line.w-70 { width: 70%; }
.dn-skel-line.w-60 { width: 60%; }
.dn-skel-sep { height: 4px; }
.dn-prose {
  font-size: 12px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.dn-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
@keyframes dn-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
@keyframes dn-pulse {
  0%, 100% { opacity: 0.35; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.1); }
}

/* ==================== Redesigned Flat Hairline WidgetConfigDrawer ==================== */
.wcd-body {
  display: flex;
  flex-direction: column;
  gap: 0 !important;
}
.wcd-sec {
  padding: 12px 2px !important;
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  border-bottom: 1px solid var(--fin-hairline) !important;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.wcd-sec:last-of-type {
  border-bottom: none !important;
}
.wcd-sec-title {
  font-size: 11px !important;
  font-weight: 600 !important;
  letter-spacing: 0.03em;
  color: var(--muted-foreground) !important;
  text-transform: uppercase;
}
.wcd-ind-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}
.wcd-ind-grid.cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.wcd-ind-btn {
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--muted-foreground);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.14s ease;
}
.wcd-ind-btn:hover {
  color: var(--foreground);
  border-color: rgba(15, 23, 42, 0.2);
}
.wcd-ind-btn.on {
  background: var(--fin-tint-soft);
  border-color: rgba(0, 122, 255, 0.35);
  color: var(--fin-tint);
  font-weight: 600;
}
.wcd-rl-form {
  display: flex;
  align-items: center;
  gap: 6px;
}
.wcd-color-dot {
  position: relative;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  border: 2px solid var(--fin-card);
  box-shadow: 0 0 0 1px var(--fin-border);
  cursor: pointer;
  flex: none;
  overflow: hidden;
}
.wcd-color-dot input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
.wcd-add-btn {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--foreground);
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.wcd-add-btn:hover {
  background: var(--fin-tint-soft);
  border-color: rgba(0, 122, 255, 0.35);
  color: var(--fin-tint);
}
.wcd-rl-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.wcd-rl-swatch {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  flex: none;
}

/* ==================== Quant Backtest Clean Underline Tab Bar ==================== */
.bt-canvas-bar-clean {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 14px !important;
  min-height: 38px;
  border-bottom: 1px solid var(--fin-hairline);
}
.bt-underline-tabs {
  display: inline-flex;
  align-items: stretch;
  gap: 18px;
  height: 38px;
}
.bt-u-tab {
  position: relative;
  border: none;
  background: transparent;
  padding: 0 2px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.14s ease;
}
.bt-u-tab:hover:not(:disabled) {
  color: var(--foreground);
}
.bt-u-tab:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}
.bt-u-tab.on {
  color: var(--foreground);
  font-weight: 600;
}
.bt-u-tab.on::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--fin-tint);
}

/* ==================== News Unified Single-Row Command Bar ==================== */
.ft-news-cmd-v2 {
  display: flex !important;
  align-items: center;
  flex-wrap: nowrap !important;
  gap: 10px !important;
  padding: 6px 14px !important;
  min-height: 40px;
  border-bottom: 1px solid var(--fin-hairline);
  background: var(--fin-card);
  overflow-x: auto;
  scrollbar-width: none;
}
.ft-news-cmd-v2::-webkit-scrollbar { display: none; }
.news-search-box {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 4px 0 8px;
  width: 210px;
  flex: none;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card-subtle);
  transition: border-color 0.14s ease, background 0.14s ease;
}
.news-search-box:focus-within {
  border-color: var(--fin-tint);
  background: var(--fin-card);
}
.news-search-ico {
  display: inline-flex;
  width: 13px;
  height: 13px;
  color: var(--muted-foreground);
  flex: none;
}
.news-search-ico svg { width: 13px; height: 13px; }
.news-search-inp {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  color: var(--foreground);
  font-size: 12px;
  outline: none;
}
.news-search-clr {
  border: none;
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  font-size: 13px;
  padding: 0 2px;
  line-height: 1;
}
.news-sem-btn {
  height: 20px;
  padding: 0 6px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 10.5px;
  font-weight: 500;
  cursor: pointer;
  flex: none;
  transition: background 0.12s ease, color 0.12s ease;
}
.news-sem-btn:hover { color: var(--foreground); background: var(--fin-seg-bg); }
.news-sem-btn.on { background: var(--fin-tint-soft); color: var(--fin-tint); font-weight: 600; }
.news-cat-sel { flex: none; }
.news-cmd-right {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}
.news-ico-sm {
  width: 24px !important;
  height: 24px !important;
  border-radius: 6px !important;
}
.news-ico-sm svg {
  width: 13px !important;
  height: 13px !important;
}
.news-right-sep {
  margin-right: 4px;
}
@media (max-width: 960px) {
  .ft-news-cmd-v2 {
    flex-wrap: wrap !important;
    row-gap: 6px;
    padding: 6px 12px !important;
  }
  .ft-news-cmd-v2 .news-search-box {
    flex: 1 1 180px;
    width: auto;
  }
  .news-right-sep {
    display: none;
  }
}

/* ==================== Pro K-Line Clean Control Bar ==================== */
.qw-ctrl-kline {
  display: flex;
  align-items: center;
  gap: 8px !important;
  padding: 4px 10px !important;
  min-height: 32px;
  border-bottom: 1px solid var(--fin-hairline);
  background: transparent !important;
}
.qw-ctrl-kline .sp-trigger {
  border: none !important;
  background: transparent !important;
  box-shadow: none !important;
  padding: 0 2px !important;
  font-weight: 600;
  font-size: 12px;
}
.qw-ctrl-kline .sp-trigger:hover {
  color: var(--fin-tint);
}
.pk-quote {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  white-space: nowrap;
}
.pk-price {
  font-size: 12px;
  font-weight: 700;
  color: var(--foreground);
}
.pk-pct {
  font-size: 11px;
  font-weight: 600;
}
.pk-rsi {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  white-space: nowrap;
}

/* ==================== Redesigned Connector Hub Card ==================== */
.ch-body {
  padding: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 0 !important;
}
.ch-summary {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 11px;
}
.ch-summary-lbl {
  color: var(--muted-foreground);
  font-weight: 500;
}
.ch-summary-val {
  font-weight: 600;
  color: var(--foreground);
}
.ch-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 0;
}
.ch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 12px;
  cursor: pointer;
  border-bottom: 1px solid var(--fin-hairline);
  transition: background 0.12s ease;
}
.ch-row:last-child { border-bottom: none; }
.ch-row:hover { background: var(--fin-row-hover); }
.ch-main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.ch-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ch-cat {
  flex: none;
  font-size: 10px;
  color: var(--muted-foreground);
  opacity: 0.72;
}
.ch-status {
  flex: none;
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}
.ch-status.ok { color: #059669; }
.ch-status.blue { color: var(--fin-tint); }
.ch-status.muted { color: var(--muted-foreground); opacity: 0.7; }
html.dark .ch-status.ok { color: #34d399; }

/* ==================== Entity Table Category Icons ==================== */
.ep-type-ico {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  color: var(--muted-foreground);
  opacity: 0.72;
  vertical-align: middle;
}
.ep-type-ico svg {
  width: 13px;
  height: 13px;
}

/* ==================== Quant Clean Topbar & Right-Rail Tabs ==================== */
.bt-topbar-clean {
  height: 40px !important;
  padding: 0 14px !important;
}
.bt-topbar-clean .bt-underline-tabs {
  height: 40px;
  gap: 20px;
}
.bt-topbar-clean .bt-u-tab {
  font-size: 12.5px;
}
.bt-topbar-clean .bt-icon-btn {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  opacity: 0.72;
}
.bt-topbar-clean .bt-icon-btn:hover,
.bt-topbar-clean .bt-icon-btn.on {
  opacity: 1;
}
.bt-pane-head-tabs {
  padding: 0 !important;
  height: 36px !important;
  min-height: 36px !important;
  border-bottom: 1px solid var(--bt-hairline);
}
.bt-underline-tabs-full {
  width: 100%;
  height: 36px !important;
  gap: 0 !important;
}
.bt-underline-tabs-full .bt-u-tab {
  flex: 1;
  text-align: center;
  font-size: 12px;
}

/* ==================== Redesigned Polymarket Prediction Card ==================== */
.pm-body {
  padding: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 0 !important;
}
.pm-bar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
.pm-src {
  flex: none;
  font-size: 10.5px;
  color: var(--muted-foreground);
  opacity: 0.72;
  white-space: nowrap;
}
.pm-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 0;
}
.pm-item {
  padding: 8px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.pm-item:last-child { border-bottom: none; }
.pm-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
}
.pm-title {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.38;
  color: var(--foreground);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.pm-head:hover .pm-title {
  color: var(--fin-tint);
}
.pm-vol {
  flex: none;
  font-size: 10px;
  color: var(--muted-foreground);
  white-space: nowrap;
  padding-top: 2px;
}
.pm-opts {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.pm-opt-row {
  display: flex;
  flex-direction: column;
  gap: 2.5px;
  cursor: pointer;
}
.pm-opt-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.pm-opt-lbl {
  flex: 1;
  min-width: 0;
  font-size: 11px;
  font-weight: 500;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pm-opt-row:first-child .pm-opt-lbl {
  color: var(--foreground);
}
.pm-bin-tag {
  color: var(--muted-foreground) !important;
}
.pm-opt-pct {
  flex: none;
  font-size: 11.5px;
  font-weight: 700;
  white-space: nowrap;
}
.pm-bar-track {
  width: 100%;
  height: 3px;
  border-radius: 2px;
  background: var(--fin-seg-bg);
  overflow: hidden;
}
.pm-bar-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.2s ease;
}
.pm-more-btn {
  align-self: flex-start;
  margin-top: 1px;
  padding: 0;
  border: none;
  background: transparent;
  font-size: 10.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  cursor: pointer;
}
.pm-more-btn:hover {
  color: var(--fin-tint);
}

/* ==================== Redesigned Style Rotation Radar Card ==================== */
.sf-ctrl {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 12px !important;
  min-height: 30px;
  border-bottom: 1px solid var(--fin-hairline);
  background: transparent !important;
}
.sf-leader-wrap {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  font-family: inherit;
}
.sf-leader-k {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  letter-spacing: 0.01em;
  flex: none;
}
.sf-leader-name {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
}
.sf-leader-pct {
  font-size: 11.5px;
  font-weight: 600;
  flex: none;
}
.sf-board {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.sf-kpi-strip {
  flex: none;
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 10px;
  padding: 7px 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
.sf-kpi-cell {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sf-kpi-cell.right {
  text-align: right;
}
.sf-kpi-lbl {
  font-size: 10px;
  color: var(--muted-foreground);
}
.sf-kpi-val {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  font-size: 11.5px;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sf-kpi-cell.right .sf-kpi-val {
  justify-content: flex-end;
}
.sf-table-head {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 10px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.sf-rows {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}
.sf-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  cursor: pointer;
  transition: background 0.12s ease;
}
.sf-row:last-child { border-bottom: none; }
.sf-row:hover { background: var(--fin-row-hover); }
.sf-col-name {
  flex: 1.25;
  min-width: 96px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  overflow: hidden;
}
.sf-rank {
  width: 14px;
  flex: none;
  font-size: 10px;
  color: var(--muted-foreground);
  text-align: center;
}
.sf-style-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sf-cue {
  flex: none;
  font-size: 10px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.sf-cue.up { color: var(--up); }
.sf-cue.down { color: var(--down); }
.sf-col-bar {
  flex: 1;
  min-width: 68px;
  display: flex;
  align-items: center;
}
.sf-div-track {
  position: relative;
  width: 100%;
  height: 5px;
  border-radius: 3px;
  background: var(--fin-seg-bg);
}
.sf-div-zero {
  position: absolute;
  left: 50%;
  top: -1px;
  bottom: -1px;
  width: 1px;
  background: var(--fin-border);
}
.sf-div-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 2px;
}
.sf-div-fill.pos {
  left: 50%;
  background: var(--up);
  opacity: 0.78;
}
.sf-div-fill.neg {
  right: 50%;
  background: var(--down);
  opacity: 0.78;
}
.sf-col-num {
  width: 52px;
  flex: none;
  text-align: right;
  font-size: 11px;
  white-space: nowrap;
}
.sf-col-num.strong {
  font-weight: 700;
}
.sf-col-num.muted-val {
  opacity: 0.78;
}

/* ==================== Workspace Overflow Dropdown Picker ==================== */
.ws-strip-actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
}
.ws-picker-btn {
  width: auto !important;
  min-width: 24px;
  height: 24px !important;
  padding: 0 5px !important;
  gap: 2px;
}
.ws-picker-btn svg {
  width: 12px;
  height: 12px;
}
.ws-count {
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
}
.ws-drop-menu {
  min-width: 196px;
  max-width: 260px;
  padding: 4px;
  border-radius: 9px;
  background: var(--fin-card);
  border: 1px solid var(--fin-border);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.14);
}
html[data-theme="dark"] .ws-drop-menu {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.48);
}
.ws-drop-head {
  padding: 5px 8px 4px;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--muted-foreground);
  border-bottom: 1px solid var(--fin-hairline);
  margin-bottom: 3px;
}
.ws-drop-list {
  max-height: 240px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.ws-drop-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 6px;
  font-size: 12px;
  color: var(--foreground);
  cursor: pointer;
  transition: background 0.12s ease;
}
.ws-drop-item:hover {
  background: var(--fin-row-hover);
}
.ws-drop-item.on {
  background: var(--fin-tint-soft);
  color: var(--fin-tint);
  font-weight: 600;
}
.ws-drop-check {
  width: 13px;
  height: 13px;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.ws-drop-check svg {
  width: 12px;
  height: 12px;
}
.ws-drop-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ws-drop-del {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  width: 18px;
  height: 18px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.12s ease, background 0.12s ease, color 0.12s ease;
}
.ws-drop-item:hover .ws-drop-del {
  opacity: 1;
}
.ws-drop-del:hover {
  background: rgba(239, 68, 68, 0.12);
  color: var(--down);
}
.ws-drop-add {
  margin-top: 3px;
  padding: 6px 8px;
  width: 100%;
  border: none;
  border-top: 1px solid var(--fin-hairline);
  border-radius: 0 0 6px 6px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11.5px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: color 0.12s ease, background 0.12s ease;
}
.ws-drop-add:hover {
  color: var(--fin-tint);
  background: var(--fin-row-hover);
}
@media (max-width: 820px) {
  .ft-cmdbar > .ws-tab-strip {
    flex: 1 1 calc(100% - 76px);
  }
  .ft-cmdbar > .ws-strip-actions {
    order: 2;
  }
}

/* ==================== Unified Widget Settings Drawer & Gallery ==================== */
.wcd-ind-grid.cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.wcd-sel {
  width: 100%;
  height: 28px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--foreground);
  font-size: 12px;
  outline: none;
}
.wcd-sel:focus {
  border-color: var(--fin-tint);
}
.wcd-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 2px 2px;
  margin-top: 6px;
  border-top: 1px solid var(--fin-hairline);
}
.wcd-foot-btn {
  height: 30px;
  padding: 0 14px;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: transparent;
  color: var(--foreground);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.wcd-foot-btn:hover {
  background: var(--fin-row-hover);
  border-color: var(--fin-tint);
}
.wcd-foot-btn.primary {
  background: var(--fin-tint);
  border-color: var(--fin-tint);
  color: #ffffff;
  font-weight: 600;
}
.wcd-foot-btn.primary:hover {
  filter: brightness(1.06);
}
.wg-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--fin-hairline);
}
.wg-thumb {
  background: var(--fin-card-subtle) !important;
  border-bottom: 1px solid var(--fin-hairline);
}
.wg-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* ==================== Redesigned Floating News Cite Card ==================== */
.anf-float-v2 {
  position: fixed !important;
  z-index: 60;
  width: 372px !important;
  max-width: calc(100vw - 24px) !important;
  height: min(560px, calc(100vh - 96px)) !important;
  border-radius: 12px !important;
  border: 1px solid var(--fin-border) !important;
  background: var(--fin-card) !important;
  box-shadow: 0 18px 46px rgba(15, 23, 42, 0.16), 0 2px 8px rgba(15, 23, 42, 0.06) !important;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
html[data-theme="dark"] .anf-float-v2,
html.dark .anf-float-v2 {
  box-shadow: 0 20px 52px rgba(0, 0, 0, 0.56), 0 0 0 1px rgba(255, 255, 255, 0.06) !important;
}
.anf-head-v2 {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px !important;
  border-bottom: 1px solid var(--fin-hairline) !important;
  background: var(--fin-card) !important;
  cursor: grab;
  user-select: none;
}
.anf-head-v2:active { cursor: grabbing; }
.anf-title-v2 {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--foreground);
}
.anf-drag-grip {
  font-size: 11px;
  letter-spacing: -1px;
  color: var(--muted-foreground);
  opacity: 0.55;
}
.anf-cnt {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.anf-tools-v2 {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
.anf-search-wrap {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 4px 0 8px;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card-subtle);
}
.anf-search-wrap:focus-within {
  border-color: var(--fin-tint);
  background: var(--fin-card);
}
.anf-list-v2 {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 0 !important;
  display: flex;
  flex-direction: column;
  gap: 0 !important;
}
.anf-row-v2 {
  display: flex;
  align-items: stretch;
  gap: 8px;
  padding: 9px 12px 9px 8px;
  border-bottom: 1px solid var(--fin-hairline);
  cursor: pointer;
  transition: background 0.12s ease;
}
.anf-row-v2:last-child { border-bottom: none; }
.anf-row-v2:hover { background: var(--fin-row-hover); }
.anf-row-v2.picked { background: var(--fin-tint-soft); }
.anf-pick-bar {
  width: 3px;
  border-radius: 2px;
  background: transparent;
  flex: none;
  transition: background 0.12s ease;
}
.anf-row-v2.picked .anf-pick-bar {
  background: var(--fin-tint);
}
.anf-row-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.anf-row-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 10.5px;
  color: var(--muted-foreground);
}
.anf-row-src {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.anf-row-time { flex: none; opacity: 0.78; }
.anf-row-title {
  font-size: 12px;
  font-weight: 500;
  line-height: 1.42;
  color: var(--foreground);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.anf-row-v2.picked .anf-row-title { font-weight: 600; }
.anf-row-ents {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}
.anf-foot-v2 {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-top: 1px solid var(--fin-hairline);
  background: var(--fin-card);
}
.anf-foot-acts {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.anf-act-btn {
  height: 26px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid var(--fin-border);
  background: transparent;
  color: var(--foreground);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.12s ease, opacity 0.12s ease;
}
.anf-act-btn:hover:not(:disabled) { background: var(--fin-row-hover); }
.anf-act-btn:disabled { opacity: 0.36; cursor: not-allowed; }
.anf-act-btn.primary {
  background: var(--fin-tint);
  border-color: var(--fin-tint);
  color: #ffffff;
  font-weight: 600;
}
.anf-act-btn.primary:hover:not(:disabled) { filter: brightness(1.06); }

/* ==================== Redesigned Market Detail Inspector Aside ==================== */
.mkd-head {
  flex: none;
  padding: 10px 12px 9px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.mkd-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.mkd-title-grp {
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.mkd-name {
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mkd-sym {
  font-size: 11px;
  color: var(--muted-foreground);
  flex: none;
}
.mkd-acts {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
}
.mkd-quote-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.mkd-price {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--foreground);
}
.mkd-chg,
.mkd-pct {
  font-size: 12px;
  font-weight: 600;
}
.mkd-ctrl {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
.mkd-tech-strip {
  flex: none;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 7px 12px;
  border-top: 1px solid var(--fin-hairline);
  border-bottom: 1px solid var(--fin-hairline);
  background: var(--fin-card-subtle);
}
.mkd-tech-cell {
  display: flex;
  flex-direction: column;
  gap: 1px;
  flex: none;
  min-width: 0;
}
.mkd-tech-cell.grow {
  flex: 1;
}
.mkd-tech-cell.right {
  text-align: right;
}
.mkd-tech-lbl {
  font-size: 9.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  line-height: 1.2;
}
.mkd-tech-val {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mkd-tech-hist {
  margin-left: 4px;
  font-size: 10.5px;
  font-weight: 600;
}
.mkd-tech-src {
  font-size: 11px;
  font-weight: 500;
  color: var(--muted-foreground);
  white-space: nowrap;
}

/* ==================== Global 12-Core Minimalist Cards (.gcb-*) ==================== */
.gcb-sse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--muted-foreground);
  opacity: 0.45;
  flex: none;
}
.gcb-sse-dot.on {
  background: #16a34a;
  opacity: 1;
}
.gcb-body-flush {
  padding: 0 !important;
  gap: 0 !important;
  overflow: hidden;
}
.gcb-body-pad {
  padding: 10px 12px !important;
  gap: 10px !important;
  overflow: hidden;
}
.gcb-sub-input {
  padding: 6px 10px;
  border-bottom: 1px solid var(--fin-hairline);
  flex: none;
}
.gcb-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}
.gcb-empty {
  padding: 24px 12px;
  text-align: center;
  font-size: 12px;
  color: var(--muted-foreground);
}

/* 1. Global Market Board */
.gcb-quote-row {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) 74px 62px 54px;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  cursor: pointer;
  transition: background 0.12s ease;
}
.gcb-quote-row:last-child { border-bottom: 0; }
.gcb-quote-row:hover { background: var(--fin-row-hover); }
.gcb-quote-row.on { background: var(--fin-row-active); }
.gcb-q-name {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.gcb-q-title {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gcb-q-sym {
  font-size: 10.5px;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gcb-q-px {
  text-align: right;
  font-size: 12px;
  font-weight: 600;
  color: var(--foreground);
  white-space: nowrap;
}
.gcb-q-pct {
  text-align: right;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.gcb-q-spark {
  display: inline-flex;
  justify-content: flex-end;
  align-items: center;
}
.gcb-q-amt {
  text-align: right;
  font-size: 11px;
  color: var(--muted-foreground);
}

/* 2. Global Economic & Earnings Calendar + Shared Flat Terminal Table */
.gcb-cal-banner {
  flex: none;
  height: 36px;
  padding: 0 20px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
}
.gcb-cal-banner-l {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.gcb-cal-focus-tag {
  font-size: 11px;
  font-weight: 600;
  color: var(--fin-tint);
  flex: none;
}
.gcb-cal-focus-ttl {
  font-weight: 500;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-cal-focus-cd {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--fin-tint);
  flex: none;
}
.gcb-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}
.gcb-table th {
  height: 30px;
  padding: 0 8px;
  text-align: left;
  font-size: 11px;
  font-weight: 500;
  color: var(--muted-foreground);
  border-bottom: 1px solid var(--fin-hairline);
  white-space: nowrap;
}
.gcb-table th.right,
.gcb-table td.right {
  text-align: right;
}
.gcb-table td {
  height: 40px;
  padding: 0 10px;
  border-bottom: 1px solid var(--fin-hairline);
  vertical-align: middle;
  white-space: nowrap;
  color: var(--foreground);
}
.gcb-table th:first-child,
.gcb-table td:first-child {
  padding-left: 20px;
}
.gcb-table th:last-child,
.gcb-table td:last-child {
  padding-right: 20px;
}
.gcb-table.gcb-table-inset th:first-child,
.gcb-table.gcb-table-inset td:first-child {
  padding-left: 0;
}
.gcb-table.gcb-table-inset th:last-child,
.gcb-table.gcb-table-inset td:last-child {
  padding-right: 0;
}
.gcb-table tbody tr {
  cursor: pointer;
  transition: background-color 120ms ease;
}
.gcb-table tbody tr:hover {
  background: var(--fin-row-hover);
}
.gcb-table tbody tr.selected {
  background: var(--fin-row-active);
}
.gcb-table tbody tr:last-child td {
  border-bottom: 0;
}
.gcb-table td.sec { color: var(--muted-foreground); }
.gcb-table td.muted { color: var(--muted-foreground); opacity: 0.78; }
.gcb-table td.strong { font-weight: 600; color: var(--foreground); }
.gcb-table td.accent { color: var(--fin-tint); font-weight: 500; }
.gcb-table td.up { color: var(--up); }
.gcb-table td.down { color: var(--down); }
.gcb-td-event {
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-td-wrap {
  white-space: normal !important;
  line-height: 1.45;
  padding-top: 8px !important;
  padding-bottom: 8px !important;
}
.gcb-sym-cell {
  display: flex;
  flex-direction: column;
  gap: 1px;
  line-height: 1.2;
}
.gcb-sym-nm {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-sym-cd {
  font-size: 10.5px;
  color: var(--muted-foreground);
}
.gcb-imp-bars {
  display: inline-flex;
  gap: 2px;
  align-items: flex-end;
  height: 12px;
}
.gcb-imp-bars i {
  width: 3px;
  border-radius: 1px;
  background: var(--fin-seg-bg);
  display: block;
}
.gcb-imp-bars i:nth-child(1) { height: 5px; }
.gcb-imp-bars i:nth-child(2) { height: 8px; }
.gcb-imp-bars i:nth-child(3) { height: 12px; }
.gcb-imp-bars.high i { background: #dc2626; }
html.dark .gcb-imp-bars.high i,
html[data-theme="dark"] .gcb-imp-bars.high i { background: #e5484d; }
.gcb-imp-bars.med i:nth-child(1),
.gcb-imp-bars.med i:nth-child(2) { background: #d97706; }
html.dark .gcb-imp-bars.med i:nth-child(1),
html.dark .gcb-imp-bars.med i:nth-child(2),
html[data-theme="dark"] .gcb-imp-bars.med i:nth-child(1),
html[data-theme="dark"] .gcb-imp-bars.med i:nth-child(2) { background: #df9e36; }
.gcb-imp-bars.low i:nth-child(1) { background: var(--muted-foreground); opacity: 0.65; }

/* 3. Volatility, Credit & Liquidity Regime */
.gcb-regime-bar-wrap {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.gcb-regime-scale {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--muted-foreground);
}
.gcb-regime-track {
  width: 100%;
  height: 4px;
  border-radius: 2px;
  background: var(--fin-seg-bg);
  overflow: hidden;
}
.gcb-regime-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.gcb-regime-list {
  display: flex;
  flex-direction: column;
}
.gcb-reg-row {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) 68px 56px 52px;
  align-items: center;
  gap: 6px;
  padding: 7px 2px;
  border-bottom: 1px solid var(--fin-hairline);
}
.gcb-reg-row:last-child { border-bottom: 0; }
.gcb-reg-row.is-clickable { cursor: pointer; }
.gcb-reg-row.is-clickable:hover { background: var(--fin-row-hover); }
.gcb-reg-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.gcb-reg-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--muted-foreground);
  opacity: 0.45;
  flex: none;
}
.gcb-reg-dot.calm { background: var(--up); opacity: 0.9; }
.gcb-reg-dot.warn { background: #d97706; opacity: 0.95; }
.gcb-reg-dot.stress { background: var(--down); opacity: 1; }
.gcb-reg-lbl {
  font-size: 12px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gcb-reg-val {
  text-align: right;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--foreground);
}
.gcb-reg-chg {
  text-align: right;
  font-size: 11px;
  font-weight: 500;
}

/* 4. Security Detail (\u6807\u7684\u8BE6\u60C5) */
.gcb-sf-body {
  padding: 18px 20px !important;
  gap: 0 !important;
  overflow: hidden;
  container-type: inline-size;
}
.gcb-sf-wrap {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.gcb-sf-hero {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.gcb-sf-id {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.gcb-sf-title-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}
.gcb-sf-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--foreground);
  line-height: 1.25;
}
.gcb-sf-meta {
  font-size: 11px;
  color: var(--muted-foreground);
}
.gcb-sf-w52 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--muted-foreground);
  flex-wrap: wrap;
}
.gcb-w52-bar {
  position: relative;
  width: 108px;
  height: 4px;
  border-radius: 2px;
  background: var(--fin-seg-bg);
  display: inline-block;
  vertical-align: middle;
}
.gcb-w52-pin {
  position: absolute;
  top: 50%;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--fin-tint);
  transform: translate(-50%, -50%);
}
.gcb-sf-px {
  flex: none;
  text-align: right;
}
.gcb-sf-px-val {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.15;
  color: var(--foreground);
}
.gcb-sf-px-pct {
  font-size: 11px;
  font-weight: 500;
  margin-top: 2px;
}
.gcb-kv-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 20px;
  border-top: 1px solid var(--fin-hairline);
}
@container (max-width: 340px) {
  .gcb-kv-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.gcb-kv {
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 12px;
}
.gcb-kv > span {
  color: var(--muted-foreground);
  white-space: nowrap;
}
.gcb-kv > b {
  font-weight: 600;
  color: var(--foreground);
  white-space: nowrap;
}
.gcb-sf-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 4px;
  font-size: 12px;
  color: var(--muted-foreground);
}
.gcb-sf-foot .accent {
  color: var(--fin-tint);
}

/* 5. Portfolio Detail (\u6301\u4ED3\u8BE6\u60C5) */
.gcb-port-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  text-align: center;
  padding: 16px;
}
.gcb-port-top {
  flex: none;
  padding: 16px 20px 14px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 14px;
  container-type: inline-size;
}
.gcb-stat-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
@container (max-width: 340px) {
  .gcb-stat-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 10px;
  }
  .gcb-stat-cell:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
}
@container (max-width: 460px) {
  .gcb-stat-cell {
    padding: 0 7px;
  }
  .gcb-stat-val {
    font-size: 13.5px;
  }
}
.gcb-stat-cell {
  padding: 0 10px;
  border-left: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.gcb-stat-cell:first-child {
  padding-left: 0;
  border-left: 0;
}
.gcb-stat-cell:last-child {
  padding-right: 0;
}
.gcb-stat-lbl {
  font-size: 11px;
  color: var(--muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-stat-val {
  font-size: 15px;
  font-weight: 600;
  color: var(--foreground);
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-stat-meta {
  font-size: 11px;
  color: var(--muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-exp-block {
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: none;
}
.gcb-exp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.gcb-exp-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--muted-foreground);
}
.gcb-stack-bar {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: var(--fin-seg-bg);
  overflow: hidden;
  display: flex;
  gap: 2px;
}
.gcb-stack-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 11px;
  color: var(--muted-foreground);
}
.gcb-stack-legend span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.gcb-stack-legend i {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 2px;
}
.gcb-port-contrib-td {
  position: relative;
}
.gcb-port-acts {
  display: none;
  align-items: center;
  gap: 2px;
  justify-content: flex-end;
}
.gcb-port-tr:hover .gcb-port-bps {
  display: none;
}
.gcb-port-tr:hover .gcb-port-acts {
  display: inline-flex;
}
.gcb-port-tr:hover .wl-pin-btn,
.gcb-port-tr:hover .wl-del-btn {
  opacity: 0.85;
}

/* Redesigned Minimalist Style Rotation Radar (.sf-*) */
.sf-summary-strip {
  flex: none;
  height: 26px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--muted-foreground);
  border-bottom: 1px solid var(--fin-hairline);
  white-space: nowrap;
  overflow: hidden;
}
.sf-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
  background: var(--muted-foreground);
  opacity: 0.4;
}
.sf-dot.up { background: var(--up); opacity: 0.9; }
.sf-dot.down { background: var(--down); opacity: 0.9; }

/* ==================== Unified Minimalist Graphite Shimmer Skeletons ==================== */
@keyframes o2Shimmer {
  0% { background-position: 220% 0; }
  100% { background-position: -120% 0; }
}
.o2-skel {
  display: block;
  border-radius: 999px;
  background-color: rgba(15, 23, 42, 0.04);
  background-image: linear-gradient(
    105deg,
    transparent 0%,
    transparent 34%,
    rgba(255, 255, 255, 0.82) 50%,
    transparent 66%,
    transparent 100%
  );
  background-size: 240% 100%;
  animation: o2Shimmer 1.65s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
:root[data-theme="dark"] .o2-skel,
html.dark .o2-skel {
  background-color: rgba(255, 255, 255, 0.042);
  background-image: linear-gradient(
    105deg,
    transparent 0%,
    transparent 34%,
    rgba(255, 255, 255, 0.105) 50%,
    transparent 66%,
    transparent 100%
  );
  background-size: 240% 100%;
}
@media (prefers-reduced-motion: reduce) {
  .o2-skel,
  .dn-skel-line { animation: none; }
}
.o2-skel-list {
  display: flex;
  flex-direction: column;
  padding: 6px 12px;
  gap: 0;
  width: 100%;
}
.o2-skel-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 0;
  border-bottom: 1px solid var(--fin-hairline);
}
.o2-skel-row:last-child { border-bottom: 0; }
.o2-skel-chart-overlay {
  position: absolute;
  inset: 0;
  z-index: 6;
  background: var(--fin-card, var(--card));
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 16px 18px 16px;
  gap: 10px;
}
.o2-skel-chart-inline {
  flex: 1;
  width: 100%;
  min-height: 110px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 16px 18px 16px;
  gap: 10px;
}
.o2-skel-bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 7px;
  padding-top: 8px;
}
.o2-skel-bars > span {
  flex: 1;
  border-radius: 5px 5px 2px 2px;
  opacity: 0.85;
}
.o2-skel-bars > span:nth-child(2n) { animation-delay: 0.08s; }
.o2-skel-bars > span:nth-child(3n) { animation-delay: 0.16s; }
.o2-skel-bars > span:nth-child(4n) { animation-delay: 0.24s; }
.o2-skel-heat {
  flex: 1;
  display: grid;
  grid-template-columns: 1.4fr 1fr 0.9fr;
  grid-template-rows: 1.15fr 0.85fr;
  gap: 5px;
  padding: 2px;
  width: 100%;
  min-height: 120px;
}
.o2-skel-heat > span {
  width: 100%;
  height: 100%;
  border-radius: 6px;
}
.o2-skel-heat > span:nth-child(2) { animation-delay: 0.08s; }
.o2-skel-heat > span:nth-child(3) { animation-delay: 0.16s; }
.o2-skel-heat > span:nth-child(4) { animation-delay: 0.12s; }
.o2-skel-heat > span:nth-child(5) { animation-delay: 0.20s; }
.o2-skel-heat > span:nth-child(6) { animation-delay: 0.28s; }
.o2-skel-kv-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 2px;
  width: 100%;
}
.o2-skel-kv-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 14px;
}
.o2-skel-kv-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--fin-hairline);
}
`,iu=!1;function ou(){if(iu||typeof document>"u")return;iu=!0;let t=document.createElement("style");t.id="o2-apple-terminal-styles",t.textContent=oh,document.head.appendChild(t)}var da={out:"cubic-bezier(0.23, 1, 0.32, 1)",soft:"cubic-bezier(0.215, 0.61, 0.355, 1)",away:"cubic-bezier(0.33, 1, 0.68, 1)",panelIn:"cubic-bezier(0.25, 0.1, 0.35, 1)",panelOut:"cubic-bezier(0, 0, 0.58, 1)"},sh="linear(0, 0.0261, 0.0935, 0.188, 0.2977, 0.4132, 0.5271, 0.6343, 0.7313, 0.8159, 0.8872, 0.9452, 0.9906, 1.0244, 1.048, 1.063, 1.0709, 1.0732, 1.0713, 1.0663, 1.0594, 1.0514, 1.0429, 1.0346, 1.0267, 1.0196, 1.0134, 1.0082, 1.004, 1.0007, 0.9982, 0.9965, 1, 0.9948, 0.9946, 0.9948, 1, 1, 1, 1)",lh="linear(0, 0.0141, 0.0509, 0.1035, 0.1663, 0.2349, 0.306, 0.3769, 0.4459, 0.5115, 0.573, 0.6297, 0.6814, 0.728, 0.7696, 0.8064, 0.8387, 0.8668, 0.8911, 0.9119, 0.9296, 0.9445, 0.957, 0.9673, 0.9758, 0.9827, 0.9882, 0.9926, 0.9961, 0.9987, 1.0007, 1.0021, 1.0031, 1.0038, 1.0041, 1, 1, 1, 1.004, 1.0038, 1.0035, 1.0032, 1.0029, 1.0026, 1.0023, 1.002, 1.0017, 1.0015, 1, 1)",ch="linear(0, 0.0233, 0.0813, 0.1598, 0.2483, 0.3396, 0.4288, 0.5126, 0.5894, 0.658, 0.7183, 0.7704, 0.8149, 0.8524, 0.8837, 0.9094, 0.9303, 0.9472, 0.9607, 0.9713, 0.9796, 0.986, 0.9908, 0.9944, 0.997, 0.9988, 1.0001, 1.001, 1.0015, 1)",su="linear(0, 0.0189, 0.0684, 0.1388, 0.2222, 0.3122, 0.404, 0.4937, 0.5786, 0.657, 0.7276, 0.7899, 0.8438, 0.8895, 0.9275, 0.9583, 0.9828, 1.0015, 1.0154, 1.0252, 1.0316, 1.0352, 1.0366, 1.0363, 1.0348, 1.0324, 1.0294, 1.0262, 1.0228, 1.0195, 1.0163, 1.0134, 1.0107, 1.0083, 1.0063, 1.0045, 1.003, 1.0018, 1.0009, 1.0001, 0.9996, 0.9992, 0.9989, 1, 1)",uh="linear(0, 0.0143, 0.0525, 0.1082, 0.1759, 0.2509, 0.3297, 0.4092, 0.487, 0.5614, 0.6311, 0.6953, 0.7534, 0.8052, 0.8507, 0.89, 0.9235, 0.9516, 0.9747, 0.9933, 1.0079, 1.0189, 1.027, 1.0325, 1.0359, 1.0375, 1.0377, 1.0369, 1.0352, 1.0329, 1.0303, 1.0274, 1.0244, 1.0214, 1.0185, 1.0157, 1.0131, 1.0108, 1.0087, 1.0068, 1.0051, 1.0037, 1.0025, 1.0015, 1.0007, 1.0001, 0.9996, 0.9992, 0.9989, 1)",dh="linear(0, 0.0071, 0.0261, 0.0541, 0.0886, 0.1279, 0.1702, 0.2143, 0.2592, 0.3041, 0.3485, 0.3918, 0.4336, 0.4738, 0.5121, 0.5485, 0.5829, 0.6153, 0.6456, 0.674, 0.7004, 0.725, 0.7479, 0.769, 0.7886, 0.8066, 0.8233, 0.8386, 0.8527, 0.8656, 0.8775, 0.8884, 0.8983, 0.9074, 0.9158, 0.9234, 0.9303, 0.9367, 0.9424, 0.9477, 0.9525, 0.9569, 0.9609, 0.9645, 0.9678, 0.9708, 0.9735, 0.976, 0.9782, 0.9803, 0.9821, 0.9838, 0.9853, 0.9867, 0.9879, 0.9891, 0.9901, 0.9911, 0.9919, 0.9927, 0.9934, 0.994, 0.9946, 0.9951, 0.9955, 0.996, 0.9964, 0.9967, 0.997, 0.9973, 0.9976, 0.9978, 1, 1, 1)",ph="linear(0, 0.0137, 0.0488, 0.0981, 0.156, 0.2184, 0.2824, 0.3459, 0.4073, 0.4658, 0.5206, 0.5714, 0.6182, 0.6608, 0.6995, 0.7345, 0.7658, 0.7939, 0.8189, 0.8411, 0.8608, 0.8782, 0.8936, 0.9071, 0.919, 0.9295, 0.9386, 0.9466, 0.9536, 0.9597, 0.965, 0.9697, 0.9737, 0.9772, 0.9803, 0.9829, 0.9852, 0.9872, 0.989, 0.9905, 0.9918, 0.9929, 0.9939, 0.9947, 0.9954, 0.9961, 0.9966, 0.9971, 0.9975, 0.9978, 0.9981, 0.9984, 0.9986, 0.9988, 0.999, 0.9991, 0.9992, 0.9993, 0.9994, 0.9995, 0.9996, 0.9996, 0.9997, 0.9997, 0.9998, 0.9998, 0.9998, 0.9999, 0.9999, 0.9999, 1, 1, 1, 1, 1)",Mi={press:{duration:400,easing:sh},selection:{duration:500,easing:lh},highlight:{duration:300,easing:ch},pop:{duration:450,easing:su},thumb:{duration:500,easing:uh},dialog:{duration:520,easing:dh},slide:{duration:560,easing:ph},toast:{duration:420,easing:su}},en={menu:{duration:220,easing:da.soft},overlay:{duration:300,easing:da.soft},disclosure:{duration:320,easing:da.soft},sheet:{duration:360,easing:da.soft},dismiss:{duration:190,easing:da.away},popOut:{duration:150,easing:da.away},panelIn:{duration:260,easing:da.panelIn},panelOut:{duration:140,easing:da.panelOut},swap:{duration:150,easing:da.out},spin:{duration:280,easing:da.out},color:{duration:180,easing:da.panelIn},fade:{duration:180,easing:da.out},reveal:{duration:280,easing:da.out}},fh=[["--aui-spring-press",Mi.press],["--aui-spring-selection",Mi.selection],["--aui-spring-highlight",Mi.highlight],["--aui-spring-pop",Mi.pop],["--aui-spring-thumb",Mi.thumb],["--aui-spring-dialog",Mi.dialog],["--aui-spring-slide",Mi.slide],["--aui-menu",en.menu],["--aui-overlay",en.overlay],["--aui-disclosure",en.disclosure],["--aui-sheet",en.sheet],["--aui-dismiss",en.dismiss],["--aui-panel-in",en.panelIn],["--aui-panel-out",en.panelOut],["--aui-swap",en.swap],["--aui-spin",en.spin],["--aui-color",en.color],["--aui-fade",en.fade],["--aui-reveal",en.reveal]],Wo=R(1);function uo(t){let e=Number(t);return Number.isFinite(e)?Math.max(.5,Math.min(2,Math.round(e*100)/100)):1}function mh(t,e=1){let r=uo(e);return{duration:Math.max(40,Math.round((t?.duration||200)*r)),easing:t?.easing||da.out}}function hl(t=1){let e=uo(t);if(Wo.value=e,typeof document>"u")return;let r=document.documentElement.style;r.setProperty("--aui-tempo",String(e));for(let[a,n]of fh){let o=mh(n,e);r.setProperty(a,`${o.duration}ms ${o.easing}`)}}function lu(){let t=R(!1);if(typeof window<"u"&&typeof window.matchMedia=="function"){let e=window.matchMedia("(prefers-reduced-motion: reduce)");t.value=!!e.matches;let r=a=>{t.value=!!a.matches};za(()=>e.addEventListener?.("change",r)),qr(()=>e.removeEventListener?.("change",r))}return t}var cu=Ua({name:"AnimateUIProvider",props:{tempo:{type:Number,default:1}},setup(t,{slots:e}){return pt(()=>t.tempo,r=>hl(r),{immediate:!0}),()=>e.default?e.default():null}}),uu=Ua({name:"ReducedMotionConfig",props:{reducedMotion:{type:String,default:"user"}},setup(t,{slots:e}){return()=>e.default?e.default():null}}),du=Ua({name:"AuiMenuPop",props:{open:{type:Boolean,default:!1},origin:{type:String,default:"top left"},panelClass:{type:[String,Array,Object],default:""},panelStyle:{type:Object,default:()=>({})},slideX:{type:Number,default:0},stopClick:{type:Boolean,default:!1},stopPointerdown:{type:Boolean,default:!1}},setup(t,{slots:e}){return()=>ha(ci,{name:"aui-menu-pop"},{default:()=>t.open?ha("div",{key:"aui-menu-pop",class:t.panelClass,style:{transformOrigin:t.origin,"--aui-slide-x":`${t.slideX||0}px`,...t.panelStyle},onClick:t.stopClick?r=>r.stopPropagation():void 0,onPointerdown:t.stopPointerdown?r=>r.stopPropagation():void 0},e.default?.()):null})}}),pu=Ua({name:"AuiPopover",props:{open:{type:Boolean,default:!1},origin:{type:String,default:"top left"},kind:{type:String,default:"popover"},popClass:{type:[String,Array,Object],default:""},popStyle:{type:Object,default:()=>({})}},setup(t,{slots:e}){return()=>ha(ci,{name:"aui-pop"},{default:()=>t.open?ha("div",{key:"aui-popover",class:t.popClass,style:{transformOrigin:t.origin,...t.popStyle}},e.default?.()):null})}}),fu=Ua({name:"AuiSheet",props:{open:{type:Boolean,default:!1},side:{type:String,default:"right"},floating:{type:Boolean,default:!1},sheetClass:{type:[String,Array,Object],default:""},sheetStyle:{type:Object,default:null}},setup(t,{slots:e}){return()=>{let r=t.floating?"aui-pop":`aui-sheet-${t.side||"right"}`;return ha(ci,{name:r},{default:()=>t.open?ha("div",{key:"aui-sheet",class:t.sheetClass,style:t.sheetStyle||void 0},e.default?.()):null})}}}),mu=Ua({name:"AuiDisclosure",props:{open:{type:Boolean,default:!1},bodyClass:{type:[String,Array,Object],default:""},initialAnim:{type:Boolean,default:!1}},setup(t,{slots:e}){let r=lu(),a=0,n=()=>{a&&(clearTimeout(a),a=0)},o=()=>Math.max(80,Math.round(en.disclosure.duration*Wo.value)),l=_=>{n(),_.style.overflow="hidden",_.style.opacity="0",r.value||(_.style.filter="blur(2px)",_.style.height="0px")},p=(_,z)=>{n();let y=o(),D=_.scrollHeight;_.style.transition=r.value?`opacity ${y}ms ${da.out}`:`height ${y}ms ${da.soft}, opacity ${y}ms ${da.soft}, filter ${y}ms ${da.soft}`,_.offsetHeight,r.value||(_.style.height=`${D}px`,_.style.filter="blur(0px)"),_.style.opacity="1",a=setTimeout(()=>{a=0,_.style.height="",_.style.overflow="",_.style.transition="",_.style.filter="",z()},y+20)},g=_=>{n(),_.style.overflow="hidden",r.value||(_.style.height=`${_.scrollHeight}px`),_.style.opacity="1"},v=(_,z)=>{n();let y=Math.max(80,Math.round(en.disclosure.duration*.85*Wo.value));_.style.transition=r.value?`opacity ${y}ms ${da.out}`:`height ${y}ms ${da.soft}, opacity ${y}ms ${da.soft}, filter ${y}ms ${da.soft}`,_.offsetHeight,r.value||(_.style.height="0px",_.style.filter="blur(2px)"),_.style.opacity="0",a=setTimeout(()=>{a=0,z()},y+20)};return qr(n),()=>ha(ci,{appear:t.initialAnim,css:!1,onBeforeEnter:l,onEnter:p,onBeforeLeave:g,onLeave:v},{default:()=>t.open?ha("div",{key:"aui-disclosure"},[t.bodyClass?ha("div",{class:t.bodyClass},e.default?.()):e.default?.()]):null})}}),hu=Ua({name:"AuiBackdrop",props:{open:{type:Boolean,default:!1},backdropClass:{type:[String,Array,Object],default:"fg-max-backdrop"}},emits:["click"],setup(t,{emit:e}){return()=>ha(ci,{name:"aui-backdrop"},{default:()=>t.open?ha("div",{key:"aui-backdrop",class:t.backdropClass,onClick:r=>e("click",r)}):null})}}),gu=Ua({name:"AuiIconSwap",props:{iconKey:{type:String,required:!0},html:{type:String,default:""},spin:{type:Boolean,default:!0}},setup(t,{slots:e}){return()=>ha("span",{class:"aui-icon-swap"},[ha(ci,{name:t.spin?"aui-ico-spin":"aui-ico-swap",mode:"out-in"},{default:()=>ha("span",{key:t.iconKey,class:"aui-icon-swap-item",innerHTML:t.html||void 0},t.html?void 0:e.default?.())})])}}),vu=Ua({name:"AuiStepSwap",props:{stepKey:{type:[String,Number],required:!0},direction:{type:Number,default:1}},setup(t,{slots:e}){return()=>ha(ci,{name:t.direction>=0?"aui-step-next":"aui-step-prev",mode:"out-in"},{default:()=>ha("div",{key:String(t.stepKey)},e.default?.())})}});function ml(t,e,r){let a=Number(t).toFixed(Math.max(0,e||0));if(!r)return a;let[n,o]=a.split("."),l=n.replace(/\B(?=(\d{3})+(?!\d))/g,r);return o!==void 0?`${l}.${o}`:l}var hh=Ua({name:"SlidingNumber",props:{number:{type:Number,default:0},decimalPlaces:{type:Number,default:0},thousandSeparator:{type:String,default:""},initiallyStable:{type:Boolean,default:!0}},setup(t){let e=lu(),r=R(null),a=R(Number.isFinite(t.number)?t.number:0),n=0;return pt(()=>t.number,(o,l)=>{if(n&&(cancelAnimationFrame(n),n=0),!Number.isFinite(o))return;let p=Number.isFinite(l)?l:o;if(e.value||Math.abs(o-p)<1e-9||typeof window>"u"){a.value=o,r.value&&(r.value.textContent=ml(o,t.decimalPlaces,t.thousandSeparator));return}let g=performance.now(),v=Math.max(120,Math.round(280*Wo.value)),_=z=>{let y=Math.min(1,(z-g)/v),D=1-Math.pow(1-y,3),I=p+(o-p)*D;r.value&&(r.value.textContent=ml(I,t.decimalPlaces,t.thousandSeparator)),y<1?n=requestAnimationFrame(_):(a.value=o,n=0)};n=requestAnimationFrame(_)}),qr(()=>{n&&cancelAnimationFrame(n)}),()=>ha("span",{ref:r,class:"aui-sliding-num"},ml(a.value,t.decimalPlaces,t.thousandSeparator))}}),bu=Ua({name:"AuiMetricNumber",props:{value:{type:[Number,String],default:null},decimals:{type:Number,default:2},signed:{type:Boolean,default:!1},suffix:{type:String,default:""},prefix:{type:String,default:""},fallback:{type:String,default:"--"},thousandSeparator:{type:String,default:""}},setup(t){let e=V(()=>{if(t.value===null||t.value===void 0||t.value==="")return NaN;let r=Number(t.value);return Number.isFinite(r)?r:NaN});return()=>{if(!Number.isFinite(e.value))return ha("span",{class:"aui-metric-num"},t.fallback);let r=Math.abs(e.value),a=e.value<0?"-":t.signed&&e.value>0?"+":"";return ha("span",{class:"aui-metric-num"},[t.prefix||null,a||null,ha(hh,{number:r,decimalPlaces:t.decimals,thousandSeparator:t.thousandSeparator||"",initiallyStable:!0}),t.suffix||null])}}});var yu={props:{description:{type:String,default:"\u6682\u65E0\u6570\u636E"}},template:`
    <div class="o2-empty">
      <div class="o2-empty-art" aria-hidden="true">
        <svg viewBox="0 0 88 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="14" width="60" height="40" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.16" stroke-width="1.5"/>
          <path d="M26 26h24M26 34h36M26 42h18" stroke="currentColor" stroke-opacity="0.24" stroke-width="2" stroke-linecap="round"/>
          <circle cx="66" cy="18" r="10" fill="var(--background, #fff)" stroke="var(--primary, #2563eb)" stroke-opacity="0.45" stroke-width="1.5"/>
          <path d="M63 18h6M66 15v6" stroke="var(--primary, #2563eb)" stroke-opacity="0.65" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="o2-empty-desc">{{ description }}</div>
    </div>
  `};var wu={props:{values:{type:Array,default:()=>[]},up:{type:Boolean,default:!0}},computed:{points(){let t=(this.values||[]).map(Number).filter(Number.isFinite);if(t.length<2)return"";let e=Math.min(...t),a=Math.max(...t)-e||1;return t.map((n,o)=>{let l=(o/(t.length-1)*54+1).toFixed(1),p=(16-(n-e)/a*14).toFixed(1);return`${l},${p}`}).join(" ")},stroke(){return this.up?"var(--up, #10b981)":"var(--down, #ef4444)"}},template:`
    <svg viewBox="0 0 56 18" style="width:56px;height:18px;flex:none;display:block">
      <polyline v-if="points" :points="points" fill="none" :stroke="stroke" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `};var xu={props:{direction:{type:String,default:"v"},modelValue:{type:Number,required:!0},min:{type:Number,default:160},max:{type:Number,default:640},reverse:{type:Boolean,default:!1}},emits:["update:modelValue","commit"],setup(t,{emit:e}){let r=R(!1),a=0,n=null;function o(l){if(l.button!==0)return;l.preventDefault(),l.stopPropagation(),r.value=!0;let p=t.direction==="v"?l.clientX:l.clientY,g=Number(t.modelValue)||t.min,v=t.direction==="v"?"is-splitting-v":"is-splitting-h";document.body.classList.add(v);let _=g;function z(I){let U=((t.direction==="v"?I.clientX:I.clientY)-p)*(t.reverse?-1:1);_=Math.round(Math.max(t.min,Math.min(t.max,g+U))),a&&cancelAnimationFrame(a),a=requestAnimationFrame(()=>{a=0,e("update:modelValue",_)})}function y(I){window.removeEventListener("pointermove",z),window.removeEventListener("pointerup",D),window.removeEventListener("pointercancel",D),n=null,a&&(cancelAnimationFrame(a),a=0),r.value=!1,document.body.classList.remove(v),I&&(e("update:modelValue",_),e("commit",_))}function D(){y(!0)}n=()=>y(!1),window.addEventListener("pointermove",z),window.addEventListener("pointerup",D),window.addEventListener("pointercancel",D)}return qr(()=>{n&&n()}),{dragging:r,onDown:o}},template:`<div :class="[direction === 'v' ? 'sp-bar-v' : 'sp-bar-h', { dragging }]" @pointerdown="onDown" title="\u62D6\u62FD\u8C03\u6574\u5206\u680F\u5927\u5C0F"></div>`};var ku={props:{items:{type:Array,default:()=>[]},cols:{type:Number,default:24},rowHeight:{type:Number,default:26},gap:{type:Number,default:6},locked:{type:Boolean,default:!1},maximizedId:{type:String,default:""}},emits:["layout-commit","update:maximizedId"],setup(t,{emit:e}){let r=R(null),a=R(1100),n=R(null),o=null,l=0;function p(){let E=r.value;E&&E.clientWidth>40&&(a.value=E.clientWidth)}function g(){let E=Math.max(1,t.cols||24),$=t.gap;return Math.max(12,(a.value-$*(E-1))/E)}function v(E){let $=g(),ee=t.gap,Ie=t.rowHeight,Ue=Math.max(0,Math.min(t.cols-1,Number(E.x)||0)),ze=Math.max(1,Math.min(t.cols-Ue,Number(E.w)||8)),bt=Math.max(0,Number(E.y)||0),$e=Math.max(2,Number(E.h)||8);return{left:Ue*($+ee),top:bt*(Ie+ee),width:ze*$+(ze-1)*ee,height:$e*Ie+($e-1)*ee}}function _(E,$){return E.id===$.id?!1:!(E.x+E.w<=$.x||$.x+$.w<=E.x||E.y+E.h<=$.y||$.y+$.h<=E.y)}function z(E){let $=t.items||[],ee=[E],Ie=0;for(;ee.length&&Ie++<120;){let Ue=ee.shift();for(let ze of $)_(Ue,ze)&&(ze.y=Ue.y+Ue.h,ee.push(ze))}y(E.id)}function y(E=""){let $=(t.items||[]).slice().sort((ee,Ie)=>ee.y-Ie.y||ee.x-Ie.x);for(let ee of $)if(!(E&&ee.id===E)){for(;ee.y>0;)if(ee.y-=1,$.some(Ie=>_(ee,Ie))){ee.y+=1;break}}}let D=V(()=>{let $=(t.items||[]).reduce((Ue,ze)=>Math.max(Ue,(Number(ze.y)||0)+(Number(ze.h)||8)),16),ee=n.value?n.value.y+n.value.h:0,Ie=Math.max($,ee);return Math.max(420,Ie*(t.rowHeight+t.gap)+32)}),I=V(()=>{let E=g();return{height:D.value+"px","--fg-col-step":E+t.gap+"px","--fg-row-step":t.rowHeight+t.gap+"px"}}),L=R("");function U(E){E&&(L.value=`${E.mode==="drag"?"\u79FB\u52A8":"\u7F29\u653E"} \xB7 ${E.title} \xB7 X:${E.x} Y:${E.y} \xB7 ${E.w}/${t.cols}\u5217 \xD7 ${E.h}\u884C`)}function j(E){if(t.maximizedId&&t.maximizedId===E.id)return{};if(n.value&&n.value.id===E.id)return{transform:`translate3d(${n.value.left}px, ${n.value.top}px, 0)`,width:n.value.width+"px",height:n.value.height+"px"};let $=v(E);return{transform:`translate3d(${$.left}px, ${$.top}px, 0)`,width:$.width+"px",height:$.height+"px"}}let we=V(()=>{if(!n.value)return null;let E=v(n.value);return{transform:`translate3d(${E.left}px, ${E.top}px, 0)`,width:E.width+"px",height:E.height+"px"}});function de(E,$){if(t.locked||t.maximizedId===E.id||$.button!==0||$.target&&$.target.closest('button, input, select, textarea, a, [data-slot="switch"], [data-slot="select-trigger"], [data-shadcn-portal]'))return;$.preventDefault(),p();let ee=v(E),Ie=g(),Ue=t.gap,ze=t.rowHeight,bt=$.clientX,$e=$.clientY;n.value={id:E.id,mode:"drag",title:E.title||E.id,left:ee.left,top:ee.top,width:ee.width,height:ee.height,x:E.x,y:E.y,w:E.w,h:E.h},U(n.value);let ft=0,dt=null;function mt(){ft=0;let wt=dt;if(!wt||!n.value)return;let xt=wt.clientX-bt,ke=wt.clientY-$e,ar=Math.max(0,Math.min(Math.max(0,a.value-ee.width),ee.left+xt)),gr=Math.max(0,ee.top+ke),Pt=Math.max(0,Math.min(t.cols-E.w,Math.round(ar/(Ie+Ue)))),kt=Math.max(0,Math.round(gr/(ze+Ue))),_t=Pt!==n.value.x||kt!==n.value.y;n.value.left=ar,n.value.top=gr,n.value.x=Pt,n.value.y=kt,_t&&U(n.value),(Pt!==E.x||kt!==E.y)&&(E.x=Pt,E.y=kt,z(E))}function yt(wt){dt=wt,ft||(ft=requestAnimationFrame(mt))}function Vt(){ft&&(cancelAnimationFrame(ft),ft=0),window.removeEventListener("pointermove",yt),window.removeEventListener("pointerup",Vt),window.removeEventListener("pointercancel",Vt),n.value=null,y(""),e("layout-commit")}window.addEventListener("pointermove",yt),window.addEventListener("pointerup",Vt),window.addEventListener("pointercancel",Vt)}function xe(E,$,ee){if(t.locked||t.maximizedId===E.id||ee.button!==0)return;ee.preventDefault(),ee.stopPropagation(),p();let Ie=v(E),Ue=g(),ze=t.gap,bt=t.rowHeight,$e=ee.clientX,ft=ee.clientY,dt=Math.max(3,Number(E.minW)||4),mt=Math.max(4,Number(E.minH)||5),yt=dt*Ue+(dt-1)*ze,Vt=mt*bt+(mt-1)*ze,wt=Ie.left+Ie.width,xt=E.x+E.w;n.value={id:E.id,mode:"resize",title:E.title||E.id,left:Ie.left,top:Ie.top,width:Ie.width,height:Ie.height,x:E.x,y:E.y,w:E.w,h:E.h},U(n.value);let ke=0,ar=null;function gr(){ke=0;let _t=ar;if(!_t||!n.value)return;let We=_t.clientX-$e,ct=_t.clientY-ft,Lt=Ie.left,ht=Ie.width,Rt=Ie.height,jt=E.x,Lr=E.w,tr=E.h;if($==="e"||$==="se"){let Mr=(t.cols-E.x)*Ue+(t.cols-E.x-1)*ze;ht=Math.max(yt,Math.min(Mr,Ie.width+We)),Lr=Math.max(dt,Math.min(t.cols-E.x,Math.round((ht+ze)/(Ue+ze))))}($==="w"||$==="sw")&&(Lt=Math.max(0,Math.min(wt-yt,Ie.left+We)),ht=wt-Lt,jt=Math.max(0,Math.min(xt-dt,Math.round(Lt/(Ue+ze)))),Lr=Math.max(dt,xt-jt)),($==="s"||$==="se"||$==="sw")&&(Rt=Math.max(Vt,Ie.height+ct),tr=Math.max(mt,Math.round((Rt+ze)/(bt+ze))));let mr=jt!==n.value.x||Lr!==n.value.w||tr!==n.value.h;n.value.left=Lt,n.value.width=ht,n.value.height=Rt,n.value.x=jt,n.value.w=Lr,n.value.h=tr,mr&&U(n.value),(jt!==E.x||Lr!==E.w||tr!==E.h)&&(E.x=jt,E.w=Lr,E.h=tr,z(E))}function Pt(_t){ar=_t,ke||(ke=requestAnimationFrame(gr))}function kt(){ke&&(cancelAnimationFrame(ke),ke=0),window.removeEventListener("pointermove",Pt),window.removeEventListener("pointerup",kt),window.removeEventListener("pointercancel",kt),n.value=null,y(""),e("layout-commit")}window.addEventListener("pointermove",Pt),window.addEventListener("pointerup",kt),window.addEventListener("pointercancel",kt)}function te(E){e("update:maximizedId",t.maximizedId===E?"":E)}function Oe(E){E.key==="Escape"&&t.maximizedId&&e("update:maximizedId","")}return za(()=>{Ct(()=>{p(),r.value&&typeof ResizeObserver<"u"&&(o=new ResizeObserver(()=>{l&&cancelAnimationFrame(l),l=requestAnimationFrame(()=>{l=0,p()})}),o.observe(r.value))}),window.addEventListener("keydown",Oe)}),qr(()=>{l&&cancelAnimationFrame(l),o&&o.disconnect(),window.removeEventListener("keydown",Oe)}),{canvasRef:r,active:n,lastHud:L,canvasStyle:I,ghostStyle:we,itemStyle:j,startDrag:de,startResize:xe,toggleMaximize:te}},template:`
    <div ref="canvasRef" :class="['fg-canvas', { unlocked: !locked }]" :style="canvasStyle">
      <aui-backdrop :open="!!maximizedId" backdrop-class="fg-max-backdrop" @click="$emit('update:maximizedId', '')" />
      <div v-if="ghostStyle" class="fg-ghost" :style="ghostStyle"></div>
      <div v-for="it in items" :key="it.id"
           :class="['fg-item', { 'is-active': active && active.id === it.id, 'is-max': maximizedId === it.id }]"
           :style="itemStyle(it)">
        <slot name="item"
              :widget="it"
              :is-maximized="maximizedId === it.id"
              :toggle-maximize="() => toggleMaximize(it.id)"
              :start-drag="(e) => startDrag(it, e)" />
        <template v-if="!locked && maximizedId !== it.id">
          <div class="fg-rh fg-rh-e" @pointerdown="startResize(it, 'e', $event)" title="\u5411\u53F3\u62D6\u62FD\u8C03\u6574\u5BBD\u5EA6"></div>
          <div class="fg-rh fg-rh-w" @pointerdown="startResize(it, 'w', $event)" title="\u5411\u5DE6\u62D6\u62FD\u8C03\u6574\u5BBD\u5EA6"></div>
          <div class="fg-rh fg-rh-s" @pointerdown="startResize(it, 's', $event)" title="\u5411\u4E0B\u62D6\u62FD\u8C03\u6574\u9AD8\u5EA6"></div>
          <div class="fg-rh fg-rh-se" @pointerdown="startResize(it, 'se', $event)" title="\u62D6\u62FD\u81EA\u7531\u8C03\u6574\u5BBD\u4E0E\u9AD8"></div>
          <div class="fg-rh fg-rh-sw" @pointerdown="startResize(it, 'sw', $event)" title="\u62D6\u62FD\u81EA\u7531\u8C03\u6574\u5BBD\u4E0E\u9AD8"></div>
        </template>
      </div>
      <aui-popover :open="!!active" origin="bottom right" pop-class="fg-hud ft-mono">
        {{ lastHud }}
      </aui-popover>
    </div>
  `};var _u={name:"AppShellNav",setup(){return In()},template:`
  <!-- \u5DE6\u4FA7\u81EA\u52A8\u5C55\u5F00\u5E94\u7528\u8F68\uFF08\u60AC\u505C\u7F13\u5165\u7F13\u51FA\u5E73\u6ED1\u63A8\u5F00\uFF0C\u975E\u53E0\u5C42\uFF1B\u8BBE\u7F6E\u9875\u72EC\u7ACB\u5168\u5C4F\u65F6\u9690\u85CF\uFF09 -->
  <aside v-if="tab !== 'settings'"
         class="app-rail"
         :class="{ 'is-hovered': railHovered }"
         aria-label="\u5E94\u7528\u5BFC\u822A\u8F68"
         @mouseenter="railHovered = true"
         @mouseleave="railHovered = false"
         @focusin="railHovered = true"
         @focusout="railHovered = false">
    <nav class="rail-nav" aria-label="\u4E3B\u5BFC\u822A">
      <template v-for="(grp, gi) in navGroups" :key="grp.key">
        <div v-if="gi > 0" class="rail-divider" role="separator"></div>
        <div class="rail-group">
          <button v-for="n in grp.items" :key="n.key" type="button"
                  :class="['rail-item', navTab === n.key ? 'on' : '']"
                  :aria-current="navTab === n.key ? 'page' : undefined"
                  :title="n.label"
                  @click="switchNavTab(n.key)">
            <span class="rail-ico-wrap">
              <span class="nav-ico" v-html="n.icon"></span>
              <span v-if="(n.key === 'backtest' && quantSyncStore.isRunning) || (n.key === 'catalog' && ingest.batchMode && ingest.batchRunning)"
                    class="rail-busy-dot" aria-hidden="true"></span>
            </span>
            <span class="rail-label">{{ n.label }}</span>
            <span v-if="n.key === 'backtest' && quantSyncStore.isRunning" class="rail-meta nav-sync-pct ft-mono">{{ quantSyncStore.progress }}%</span>
            <span v-if="n.key === 'catalog' && ingest.batchMode && ingest.batchRunning" class="rail-meta nav-sync-pct ft-mono">{{ ingest.percent }}%</span>
          </button>
        </div>
      </template>
    </nav>

    <div class="rail-foot">
      <button type="button" class="rail-item"
              :title="cfg.ui_theme === 'dark' ? L('Light Theme', '\u5207\u6362\u6D45\u8272\u5916\u89C2') : L('Dark Theme', '\u5207\u6362\u6DF1\u8272\u5916\u89C2')"
              :aria-label="L('Toggle Theme', '\u5207\u6362\u5916\u89C2\u4E3B\u9898')"
              @click="toggleTheme()">
        <span class="rail-ico-wrap">
          <span class="nav-ico" v-html="cfg.ui_theme === 'dark' ? ICO.sun : ICO.moon"></span>
        </span>
        <span class="rail-label">{{ cfg.ui_theme === 'dark' ? L('Light Mode', '\u6D45\u8272\u5916\u89C2') : L('Dark Mode', '\u6DF1\u8272\u5916\u89C2') }}</span>
      </button>
      <button type="button" :class="['rail-item', tab === 'settings' ? 'on' : '']"
              :title="L('Settings', '\u8BBE\u7F6E')"
              @click="switchNavTab('settings')">
        <span class="rail-ico-wrap">
          <span class="nav-ico" v-html="ICO.settings"></span>
        </span>
        <span class="rail-label">{{ L('Settings', '\u8BBE\u7F6E') }}</span>
      </button>
    </div>
  </aside>
`};var Su={name:"ChatView",components:{ChatSurface:Wc,ChatSessionList:$c},setup(){return In()},template:`
      <div class="chat-layout">
        <!-- \u95EE\u7B54\u4E13\u5C5E\u53EF\u6298\u53E0\u4F1A\u8BDD\u4FA7\u680F\uFF08\u79BB\u5F00\u95EE\u7B54\u9875\u5373\u81EA\u52A8\u91CA\u653E\u7A7A\u95F4\uFF0C\u6D88\u9664\u5168\u7AD9\u53CC\u4FA7\u680F\uFF09 -->
        <aside class="chat-sider"
               :class="{
                 'is-collapsed': !chatSiderOpen,
                 'sider-inbox': cfg.ui_density === 'compact'
               }"
               aria-label="\u4F1A\u8BDD\u5217\u8868">
          <div class="chat-sider-inner">
            <chat-session-list host="main" />
          </div>
        </aside>

        <chat-surface host="main" />
      </div>
`};var Mu={name:"BrowserView",setup(){return In()},template:`
        <div class="bw-shell">
          <div class="bw-tabs">
            <div v-for="bt in browserState.tabs" :key="bt.id"
                 :class="['bw-tab', bt.id === browserState.activeTabId ? 'on' : '']"
                 :title="bt.title || bt.url"
                 @click="switchBrowserTab(bt.id)">
              <span v-if="bt.loading" class="bw-spin"></span>
              <img v-else-if="bt.favicon" :src="bt.favicon" class="bw-fav" @error="bt.favicon = ''" alt="" />
              <span v-else class="bw-tab-ico" v-html="ICO.globe"></span>
              <span class="bw-tab-title">{{ bt.title || '\u65B0\u6807\u7B7E\u9875' }}</span>
              <button type="button" class="bw-tab-x" title="\u5173\u95ED\u6807\u7B7E\u9875" aria-label="\u5173\u95ED\u6807\u7B7E\u9875"
                      @click.stop="closeBrowserTab(bt.id)" v-html="ICO.close"></button>
            </div>
            <button type="button" class="bw-new" title="\u65B0\u5EFA\u6807\u7B7E\u9875" aria-label="\u65B0\u5EFA\u6807\u7B7E\u9875"
                    @click="newBrowserTab()" v-html="ICO.plus"></button>
          </div>
          <div class="bw-bar">
            <button type="button" class="bw-btn" title="\u540E\u9000" aria-label="\u540E\u9000"
                    :disabled="!activeBrowserTab || !activeBrowserTab.canGoBack"
                    @click="browserBack" v-html="ICO.left"></button>
            <button type="button" class="bw-btn" title="\u524D\u8FDB" aria-label="\u524D\u8FDB"
                    :disabled="!activeBrowserTab || !activeBrowserTab.canGoForward"
                    @click="browserForward" v-html="ICO.send"></button>
            <button type="button" class="bw-btn"
                    :title="activeBrowserTab && activeBrowserTab.loading ? '\u505C\u6B62\u52A0\u8F7D' : '\u5237\u65B0'"
                    :aria-label="activeBrowserTab && activeBrowserTab.loading ? '\u505C\u6B62\u52A0\u8F7D' : '\u5237\u65B0'"
                    @click="browserReloadOrStop"
                    v-html="activeBrowserTab && activeBrowserTab.loading ? ICO.close : ICO.reload"></button>
            <input class="bw-url"
                   v-model="browserUrlInput"
                   aria-label="\u7F51\u5740\u6216\u641C\u7D22\u8BCD"
                   placeholder="\u8F93\u5165\u7F51\u5740\u6216\u641C\u7D22\u8BCD\uFF0C\u6309 Enter \u8BBF\u95EE"
                   @focus="onBrowserUrlFocus($event)"
                   @blur="onBrowserUrlBlur"
                   @keydown.enter.prevent="submitBrowserUrl" />
            <button v-if="hasNativeBrowser" type="button" class="bw-btn" title="\u5F00\u53D1\u8005\u5DE5\u5177" aria-label="\u5F00\u53D1\u8005\u5DE5\u5177"
                    @click="browserDevTools" v-html="ICO.code"></button>
          </div>
          <div class="bw-stage" ref="browserStage">
            <img v-if="hasNativeBrowser && (browserOccluded || askBwTransitioning) && browserPreviewUrl"
                 :src="browserPreviewUrl" class="bw-freeze" alt="" />
            <div v-else-if="!hasNativeBrowser" class="bw-fallback">
              <div class="bw-fallback-card">
                <h3>\u5728\u684C\u9762\u7A97\u53E3\u4E2D\u4F7F\u7528\u5185\u7F6E\u6D4F\u89C8\u5668</h3>
                <p>\u901A\u8FC7\u684C\u9762\u7AEF\u542F\u52A8\u7A97\u53E3\u540E\uFF0C\u6B64\u533A\u57DF\u5C06\u6302\u8F7D\u539F\u751F\u6D4F\u89C8\u5668\u89C6\u56FE\uFF0C\u4FDD\u6301\u767B\u5F55\u72B6\u6001\u5E76\u652F\u6301\u540C\u5C4F\u534F\u540C\u64CD\u4F5C\u3002</p>
              </div>
            </div>
          </div>
        </div>
`};var Au={name:"DocsModals",setup(){return In()},template:`
  <aui-drawer class="doc-drawer" v-model:open="drawerOpen" :width="drawerWidth" placement="right"
            :title="doc.title || '\u6587\u4EF6\u5168\u6587'"
            :body-style="{ padding: '16px 16px 12px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }"
            @close="onDocDrawerClose">
    <template #extra>
      <div style="display:flex;gap:8px">
        <ui-button @click="openEditMeta(doc)">\u7F16\u8F91\u5C5E\u6027</ui-button>
        <ui-button @click="openFile">\u6253\u5F00\u539F\u6587\u4EF6</ui-button>
      </div>
    </template>
    <div class="docmeta" v-if="doc.title">
      <ui-badge :color="docTypeColor(doc.doc_type)">{{ docTypeLabel(doc.doc_type) }}</ui-badge>
      <ui-badge>{{ doc.project }}{{ doc.folder ? ' / ' + doc.folder : '' }}</ui-badge>
      <span v-if="doc.doc_no" class="docno">{{ doc.doc_no }}</span>
      <span v-if="doc.issued_date">{{ doc.issued_date }}</span>
      <ui-badge v-if="doc.status && doc.status !== '\u73B0\u884C'" color="orange">{{ doc.status }}</ui-badge>
      <span v-for="(p, pi) in docMetaPills(doc)" :key="pi" class="poly-pill">
        <span class="poly-pill-k">{{ p.k }}:</span>
        <span class="poly-pill-v">{{ p.v }}</span>
      </span>
      <span class="loc">{{ doc.n_pages }} \u9875 \xB7 {{ chunkProfileLabel(doc.chunk_profile) }}</span>
    </div>

    <div class="docview-bar">
      <aui-highlight class="aui-hl-doc-surface" mode="parent" container-class-name="seg" role="tablist"
                     :model-value="docView" :controlled-items="true" :click="false">
        <aui-highlight-item value="pdf" as-child>
          <span role="tab" tabindex="0" :aria-selected="docView === 'pdf'" :class="['seg-item', docView === 'pdf' ? 'on' : '']" @click="setDocView('pdf')" @keydown.enter.prevent="setDocView('pdf')">\u539F\u9875</span>
        </aui-highlight-item>
        <aui-highlight-item value="text" as-child>
          <span role="tab" tabindex="0" :aria-selected="docView === 'text'" :class="['seg-item', docView === 'text' ? 'on' : '']" @click="setDocView('text')" @keydown.enter.prevent="setDocView('text')">\u5207\u7247 {{ (doc.chunks || []).length }}</span>
        </aui-highlight-item>
      </aui-highlight>
      <template v-if="docView === 'pdf' && canPdf">
        <span class="pager-num">\u7B2C {{ originPage || 1 }} / {{ doc.n_pages || 1 }} \u9875</span>
        <a class="pager" v-if="hitPage && originPage !== hitPage" @click="jumpToHit">\u56DE\u5230\u547D\u4E2D\u5904</a>
        <span class="hint" v-if="activeChunk && activeChunk.article">\u547D\u4E2D {{ activeChunk.article }}</span>
      </template>
      <span class="spacer"></span>
      <span class="hint" v-if="!canPdf">\u8BE5\u683C\u5F0F\u65E0\u539F\u9875\u753B\u5E03\uFF0C\u5DF2\u4E3A\u60A8\u5448\u73B0\u7ED3\u6784\u5316\u6B63\u6587\u4E0E\u8868\u683C\u5207\u7247</span>
      <span v-if="docView === 'pdf' && canPdf" class="pdf-zoombar" title="Ctrl + \u6EDA\u8F6E\u4E5F\u53EF\u7F29\u653E">
        <button type="button" class="pdf-zoom-btn" :disabled="pdfScale <= 0.5" @click="zoomOut">\u2212</button>
        <aui-dropdown :items="PDF_ZOOM_ITEMS" @select="onZoomPreset">
          <button type="button" class="pdf-zoom-now">{{ zoomLabel }}</button>
        </aui-dropdown>
        <button type="button" class="pdf-zoom-btn" :disabled="pdfScale >= 3" @click="zoomIn">+</button>
      </span>
    </div>

    <div v-if="docView === 'pdf'"
         data-reka-swipe-ignore
         class="origin drawer-origin pdf-viewport"
         :class="{ 'is-panning': pdfPanning }"
         ref="pageScroll"
         @scroll="onPageScroll"
         @pointerdown="onPdfDown"
         @pointermove="onPdfMove"
         @pointerup="onPdfUp"
         @pointercancel="onPdfUp">
      <div v-if="!canPdf" class="img-fail">\u8BE5\u6587\u4EF6\u4E3A\u7ED3\u6784\u5316\u6587\u6863/\u8868\u683C\uFF0C\u8BF7\u5207\u5230\u300C\u7ED3\u6784\u5316\u5207\u7247\u300D\u67E5\u770B\u3002</div>
      <div class="pdf-stage" :style="{ width: (pdfScale * 100) + '%' }">
        <div v-for="p in pageList" :key="p" class="page-wrap" :data-page="p">
          <div class="page-frame" :class="{ ready: pageShown(p) }">
            <div v-show="!pageShown(p)" :class="['page-skel', pageReady(p) ? 'is-shimmer' : '']"></div>
            <img v-if="pageReady(p)"
                 :src="pageUrl(currentDocId, p, p === hitPage ? activeChunkId : null, 1.25)"
                 :class="['pageimg', p === hitPage ? 'page-hit' : '', pageShown(p) ? 'is-in' : '']"
                 draggable="false"
                 decoding="async"
                 @load="onPageLoaded(p)"
                 @vue:mounted="onImgMount($event, p)"
                 @error="onPageImgError($event)" alt="\u539F\u9875\u9884\u89C8" />
          </div>
          <div class="page-no">\u7B2C {{ p }} \u9875</div>
        </div>
      </div>
    </div>

    <ui-spin v-if="docView === 'text'" class="doc-spin" :spinning="docLoading">
      <aui-scroll-progress-provider class="aui-scroll-progress-wrap">
        <aui-scroll-progress class="aui-scroll-progress-bar" />
        <aui-scroll-progress-container class="docbody" :class="{ switching: chunkOn }">
          <div v-for="(c, i) in doc.chunks" :key="c.seq"
               :class="['chunk', { active: c.seq === activeSeq }]"
               :style="blockDelay(i)" :data-seq="c.seq">
            <div class="chunk-head">
              <div>
                <span class="art">{{ c.article || ('\u7247\u6BB5 #' + c.seq) }}</span>
                <span v-if="c.chapter && c.chapter !== c.article" class="hint" style="margin-left:8px">{{ c.chapter }}</span>
                <span v-if="c.chunk_type === 'table'" class="chunk-type-badge table">\u7ED3\u6784\u5316\u8868\u5207\u7247</span>
                <span v-else-if="c.chunk_type === 'image'" class="chunk-type-badge image">\u89C6\u89C9\u7D22\u5F15</span>
              </div>
              <span class="pg" v-if="c.page_start">\u7B2C {{ c.page_start }} \u9875</span>
            </div>
            <div v-if="c.chunk_type === 'table'" class="chunk-md-table" v-html="renderChunkTable(c.text)"></div>
            <div v-else class="chunk-text">{{ c.text }}</div>
          </div>
        </aui-scroll-progress-container>
      </aui-scroll-progress-provider>
    </ui-spin>
  </aui-drawer>

  <aui-dialog v-model:open="ingest.open" :width="640" wrap-class-name="ingest-modal"
           :title="ingest.doc_id ? '\u66F4\u65B0\u6587\u4EF6' : '\u5BFC\u5165\u6587\u4EF6'"
           :confirm-loading="ingest.saving"
           @cancel="onIngestDismiss">
    <template #footer>
      <template v-if="ingest.batchMode">
        <template v-if="ingest.batchRunning">
          <ui-button @click="onIngestDismiss">\u540E\u53F0\u8FD0\u884C</ui-button>
          <ui-button danger class="batch-stop-btn" @click="stopBatchIngest">
            <span class="batch-stop-ico" v-html="ICO.stop" aria-hidden="true"></span>
            <span>\u505C\u6B62\u5BFC\u5165</span>
          </ui-button>
        </template>
        <template v-else-if="batchHasGap">
          <ui-button @click="onIngestCancel">\u6E05\u7A7A\u5E76\u5173\u95ED</ui-button>
          <ui-button type="primary" @click="retryBatchFromBreak">\u7EE7\u7EED\u5BFC\u5165\uFF08\u5269 {{ batchStats.left }} \u4EFD\uFF09</ui-button>
        </template>
        <template v-else>
          <ui-button type="primary" @click="onIngestOk">\u5B8C\u6210</ui-button>
        </template>
      </template>
      <template v-else>
        <ui-button @click="onIngestCancel">\u53D6\u6D88</ui-button>
        <ui-button type="primary" :loading="ingest.saving"
                  :disabled="ingest.parsing || !ingest.tmp_id"
                  @click="onIngestOk">
          \u786E\u8BA4\u5165\u5E93
        </ui-button>
      </template>
    </template>
    <div class="ingest-dest">
      <ui-form-item label="\u9879\u76EE">
        <ui-auto-complete v-model:value="ingest.project" :options="projectOptions"
                         placeholder="\u5982\uFF1A\u7814\u7A76\u8D44\u6599\u5E93" />
      </ui-form-item>
      <ui-form-item label="\u6587\u4EF6\u5939">
        <ui-auto-complete v-model:value="ingest.folder" :options="folderOptions"
                         placeholder="\u7559\u7A7A\u653E\u5165\u5F53\u524D\u6839\u76EE\u5F55\uFF08\u70B9\u51FB\u300C\u667A\u80FD\u5F52\u6863\u300D\u540E\u518D\u81EA\u52A8\u5206\u7C7B\uFF09" />
      </ui-form-item>
    </div>
    <div v-if="!ingest.doc_id" style="display:flex;align-items:center;justify-content:space-between;margin:-4px 0 8px;font-size:12px">
      <ui-checkbox v-model:checked="ingest.skipExisting" :disabled="ingest.parsing || ingest.batchRunning">
        \u81EA\u52A8\u8DF3\u8FC7\u5DF2\u5728\u5E93\u540C\u5185\u5BB9\u6587\u4EF6\uFF08\u53D6\u6D88\u52FE\u9009\u53EF\u5F3A\u5236\u91CD\u65B0\u5BFC\u5165\uFF09
      </ui-checkbox>
    </div>

    <ui-upload-dragger
      class="ingest-drop"
      :before-upload="onIngestFile"
      :multiple="!ingest.doc_id"
      :accept="INGEST_ACCEPT"
      :show-upload-list="false"
      :disabled="ingest.parsing || ingest.batchRunning">
      <div class="ingest-drop-row">
        <span class="ingest-drop-ico" v-html="ICO.filePlus"></span>
        <div class="ingest-drop-copy">
          <p class="ingest-title">{{ ingest.filename || (ingest.doc_id ? '\u62D6\u5165\u65B0\u6587\u4EF6\uFF0C\u6216\u70B9\u51FB\u9009\u62E9' : '\u62D6\u5165\u6587\u4EF6\uFF0C\u6216\u70B9\u51FB\u9009\u62E9') }}</p>
          <p v-if="ingest.doc_id" class="ingest-hint">\u66FF\u6362\u5F53\u524D\u6587\u4EF6\uFF0C\u5165\u5E93\u524D\u53EF\u4EE5\u6539\u5B57\u6BB5\u3002</p>
        </div>
      </div>
      <div v-if="!ingest.filename" class="ingest-chips">
        <span>PDF</span><span>Word</span><span>Excel</span><span>PPT</span><span>\u56FE\u7247</span><span>\u6587\u672C</span>
      </div>
    </ui-upload-dragger>

    <div v-if="ingest.parsing || ingest.batchRunning || (ingest.batchMode && ingest.percent > 0)" class="ingest-progress">
      <ui-progress :percent="ingest.percent" :status="ingest.batchRunning || ingest.parsing ? 'active' : (batchHasGap ? 'exception' : 'success')" :show-info="true" />
      <div v-if="ingest.parsing || ingest.batchRunning" class="ingest-status">{{ ingest.progressText || '\u6B63\u5728\u8BC6\u522B\u2026' }}</div>
    </div>

    <!-- \u6279\u91CF\u961F\u5217\u5C55\u793A -->
    <div v-if="ingest.batchMode && ingest.batchItems.length" class="batch-queue">
      <div v-for="(bi, idx) in ingest.batchItems" :key="idx" class="batch-row">
        <span class="batch-row-name" :title="bi.name">{{ bi.name }}</span>
        <span class="batch-row-type">
          <ui-badge v-if="bi.doc_type" :color="docTypeColor(bi.doc_type)">{{ docTypeLabel(bi.doc_type) }}</ui-badge>
        </span>
        <span class="batch-row-meta" :title="bi.folder || ''">{{ bi.folder || '' }}</span>
        <span class="batch-row-retry">
          <button v-if="(bi.state === 'error' || bi.state === 'pending') && !ingest.batchRunning" type="button" class="batch-retry"
                  title="\u91CD\u8BD5\u8FD9\u4E00\u4EFD" @click="retryBatchItem(bi)">
            <span class="icon-svg" v-html="ICO.reload"></span>
          </button>
          <button v-else-if="(bi.state === 'running' || bi.state === 'pending') && ingest.batchRunning" type="button" class="batch-retry batch-skip"
                  title="\u8DF3\u8FC7\u8FD9\u4E00\u4EFD" aria-label="\u8DF3\u8FC7\u8FD9\u4E00\u4EFD" @click="skipBatchItem(bi)">
            <span class="icon-svg" v-html="ICO.close"></span>
          </button>
        </span>
        <span class="batch-row-status">
          <ui-badge :title="bi.statusText" :color="bi.state === 'done' ? 'green' : (bi.state === 'skipped' ? 'gold' : (bi.state === 'error' ? 'red' : (bi.state === 'running' ? 'blue' : 'default')))">
            {{ shortBatchStatus(bi) }}
          </ui-badge>
        </span>
      </div>
    </div>

    <!-- \u5355\u6587\u4EF6\u7CBE\u4FEE\u8868\u5355 -->
    <ui-form v-if="!ingest.batchMode && ingest.tmp_id" layout="vertical" class="ingest-form">
      <div class="form-grid-3">
        <ui-form-item label="\u6587\u4EF6\u6027\u8D28">
          <ui-select v-model:value="ingest.doc_type" @change="onIngestTypeChange">
            <ui-select-option v-for="t in DOC_TYPE_SPECS" :key="t.id" :value="t.id">{{ t.label }}</ui-select-option>
          </ui-select>
        </ui-form-item>
        <ui-form-item label="\u5207\u5206\u7B56\u7565">
          <ui-select v-model:value="ingest.chunk_profile">
            <ui-select-option value="auto">\u667A\u80FD\u81EA\u52A8</ui-select-option>
            <ui-select-option value="laws">\u6761\u6587\u5207\u5206</ui-select-option>
            <ui-select-option value="report">\u7AE0\u8282\u5207\u5206</ui-select-option>
            <ui-select-option value="table">\u8868\u683C\u5207\u5206</ui-select-option>
            <ui-select-option value="image">\u89C6\u89C9\u4E0E OCR</ui-select-option>
            <ui-select-option value="one">\u6574\u7BC7\u7D22\u5F15</ui-select-option>
          </ui-select>
        </ui-form-item>
        <ui-form-item label="\u65E5\u671F">
          <ui-input v-model:value="ingest.issued_date" placeholder="YYYY-MM-DD" />
        </ui-form-item>
      </div>

      <ui-form-item label="\u89C4\u8303\u5316\u6587\u4EF6\u540D\u79F0">
        <ui-input v-model:value="ingest.title" />
      </ui-form-item>

      <!-- \u6839\u636E\u6587\u4EF6\u6027\u8D28\u52A8\u6001\u5207\u6362\u4E13\u5C5E\u5B57\u6BB5\u8868\u5355 -->
      <div v-if="ingest.doc_type === 'regulation'" class="form-grid-3">
        <ui-form-item label="\u4E3B\u7BA1\u90E8\u95E8 / \u53D1\u6587\u673A\u5173">
          <ui-auto-complete v-model:value="ingest.dept" :options="deptOptions" />
        </ui-form-item>
        <ui-form-item label="\u53D1\u6587\u5B57\u53F7 / \u7F16\u53F7">
          <ui-input v-model:value="ingest.doc_no" placeholder="\u5982\uFF1A\u53D1\u6587\u5B57\u53F7\u6216\u6587\u6863\u7F16\u53F7" />
        </ui-form-item>
        <ui-form-item label="\u6548\u529B\u72B6\u6001">
          <ui-select v-model:value="ingest.status">
            <ui-select-option value="\u73B0\u884C">\u73B0\u884C</ui-select-option>
            <ui-select-option value="\u8BD5\u884C">\u8BD5\u884C</ui-select-option>
            <ui-select-option value="\u5DF2\u5E9F\u6B62">\u5DF2\u5E9F\u6B62</ui-select-option>
          </ui-select>
        </ui-form-item>
      </div>

      <div v-else-if="ingest.doc_type === 'finance'" class="form-grid-3">
        <ui-form-item label="\u516C\u53F8\u4E3B\u4F53">
          <ui-input v-model:value="ingest.meta.entity" placeholder="\u5982\uFF1A\u516C\u53F8\u6216\u4E3B\u4F53\u540D\u79F0" />
        </ui-form-item>
        <ui-form-item label="\u62A5\u544A\u671F">
          <ui-input v-model:value="ingest.meta.period" placeholder="\u5982\uFF1A2025\u5E74\u62A5 / 2025Q3" />
        </ui-form-item>
        <ui-form-item label="\u5BA1\u8BA1/\u62A5\u8868\u53E3\u5F84">
          <ui-input v-model:value="ingest.meta.audit_status" placeholder="\u5DF2\u5BA1\u8BA1 / \u5408\u5E76\u53E3\u5F84 / \u9884\u7B97" />
        </ui-form-item>
      </div>

      <div v-else-if="ingest.doc_type === 'contract'" class="form-grid-3">
        <ui-form-item label="\u7532\u65B9">
          <ui-input v-model:value="ingest.meta.party_a" />
        </ui-form-item>
        <ui-form-item label="\u4E59\u65B9 / \u76F8\u5BF9\u65B9">
          <ui-input v-model:value="ingest.meta.party_b" />
        </ui-form-item>
        <ui-form-item label="\u5408\u540C\u91D1\u989D">
          <ui-input v-model:value="ingest.meta.amount" placeholder="\u5982\uFF1A480.00\u4E07\u5143" />
        </ui-form-item>
      </div>

      <div v-else-if="ingest.doc_type === 'report'" class="form-grid-2">
        <ui-form-item label="\u62A5\u544A\u7C7B\u578B / \u9636\u6BB5">
          <ui-input v-model:value="ingest.meta.stage" placeholder="\u53EF\u7814 / \u5C3D\u8C03 / \u65B9\u6848 / \u4F1A\u8BAE\u7EAA\u8981" />
        </ui-form-item>
        <ui-form-item label="\u7F16\u5236\u5355\u4F4D / \u4F5C\u8005">
          <ui-input v-model:value="ingest.meta.author" />
        </ui-form-item>
      </div>

      <div v-else-if="ingest.doc_type === 'spreadsheet'" class="form-grid-2">
        <ui-form-item label="\u5DE5\u4F5C\u8868\u6E05\u5355">
          <ui-input v-model:value="ingest.meta.sheets" />
        </ui-form-item>
        <ui-form-item label="\u6838\u5FC3\u8868\u5934\u5B57\u6BB5">
          <ui-input v-model:value="ingest.meta.columns" />
        </ui-form-item>
      </div>

      <div v-else-if="ingest.doc_type === 'image'" class="form-grid-2">
        <ui-form-item label="\u56FE\u50CF\u7C7B\u522B">
          <ui-input v-model:value="ingest.meta.image_type" placeholder="\u6D41\u7A0B\u56FE / \u89C4\u5212\u56FE / \u67B6\u6784\u56FE / \u626B\u63CF\u4EF6" />
        </ui-form-item>
        <ui-form-item label="\u5206\u8FA8\u7387 / \u683C\u5F0F">
          <ui-input v-model:value="ingest.meta.dimensions" />
        </ui-form-item>
      </div>

      <ui-form-item label="AI \u4E00\u53E5\u8BDD\u6458\u8981 / \u6838\u5FC3\u63D0\u8981">
        <ui-input v-model:value="ingest.summary" placeholder="\u6838\u5FC3\u5185\u5BB9\u6458\u8981\uFF0C\u652F\u6301\u5168\u6587\u68C0\u7D22" />
      </ui-form-item>
    </ui-form>
  </aui-dialog>

  <!-- \u65B0\u5EFA / \u91CD\u547D\u540D\u9879\u76EE\u3001\u6587\u4EF6\u5939\u5F39\u7A97 -->
  <aui-dialog v-model:open="folderModal.open"
           :title="folderModal.mode === 'rename' ? '\u91CD\u547D\u540D / \u79FB\u52A8\u6587\u4EF6\u5939' : '\u65B0\u5EFA\u9879\u76EE\u6216\u5B50\u6587\u4EF6\u5939'"
           :ok-text="folderModal.mode === 'rename' ? '\u4FDD\u5B58' : '\u521B\u5EFA'"
           @ok="confirmCreateFolder">
    <ui-form layout="vertical">
      <ui-form-item label="\u9879\u76EE\u540D\u79F0">
        <ui-auto-complete v-model:value="folderModal.project" :options="projectOptions" size="large"
                         placeholder="\u9009\u62E9\u5DF2\u6709\u9879\u76EE\u6216\u8F93\u5165\u65B0\u9879\u76EE\u540D" />
      </ui-form-item>
      <ui-form-item :label="folderModal.mode === 'rename' ? '\u65B0\u6587\u4EF6\u5939\u8DEF\u5F84' : '\u5B50\u6587\u4EF6\u5939\u8DEF\u5F84'">
        <ui-input v-model:value="folderModal.path" size="large"
                 placeholder="\u591A\u7EA7\u76EE\u5F55\u7528 / \u5206\u9694\uFF0C\u7559\u7A7A\u5219\u4EC5\u521B\u5EFA\u9879\u76EE" />
      </ui-form-item>
      <p v-if="folderModal.mode === 'rename'" class="ingest-hint">
        \u4E0B\u7EA7\u6587\u4EF6\u5939\u548C\u6587\u4EF6\u4F1A\u540C\u6B65\u66F4\u65B0\u8DEF\u5F84\u4E0E\u5F52\u5C5E\u3002
      </p>
    </ui-form>
  </aui-dialog>

  <!-- \u6587\u4EF6\u5C5E\u6027\u4E0E\u591A\u6001\u5143\u6570\u636E\u7F16\u8F91\u5F39\u7A97 -->
  <aui-dialog v-model:open="metaModal.open" :width="640" title="\u7F16\u8F91\u6587\u4EF6\u5C5E\u6027\u4E0E\u9879\u76EE\u5F52\u5C5E" ok-text="\u4FDD\u5B58"
           :confirm-loading="metaModal.saving" @ok="confirmSaveMeta">
    <ui-form layout="vertical">
      <div class="form-grid-2">
        <ui-form-item label="\u6240\u5C5E\u9879\u76EE">
          <ui-auto-complete v-model:value="metaModal.project" :options="projectOptions" />
        </ui-form-item>
        <ui-form-item label="\u5B50\u6587\u4EF6\u5939\u8DEF\u5F84">
          <ui-auto-complete v-model:value="metaModal.folder" :options="folderOptions" placeholder="\u591A\u7EA7\u7528 / \u5206\u9694" />
        </ui-form-item>
      </div>
      <div class="form-grid-3">
        <ui-form-item label="\u6587\u4EF6\u6027\u8D28">
          <ui-select v-model:value="metaModal.doc_type">
            <ui-select-option v-for="t in DOC_TYPE_SPECS" :key="t.id" :value="t.id">{{ t.label }}</ui-select-option>
          </ui-select>
        </ui-form-item>
        <ui-form-item label="\u65E5\u671F">
          <ui-input v-model:value="metaModal.issued_date" placeholder="YYYY-MM-DD" />
        </ui-form-item>
        <ui-form-item label="\u72B6\u6001">
          <ui-select v-model:value="metaModal.status">
            <ui-select-option value="\u73B0\u884C">\u73B0\u884C</ui-select-option>
            <ui-select-option value="\u8BD5\u884C">\u8BD5\u884C</ui-select-option>
            <ui-select-option value="\u5DF2\u5E9F\u6B62">\u5DF2\u5E9F\u6B62</ui-select-option>
          </ui-select>
        </ui-form-item>
      </div>
      <ui-form-item label="\u6587\u4EF6\u540D\u79F0">
        <ui-input v-model:value="metaModal.title" />
      </ui-form-item>
      <div v-if="metaModal.doc_type === 'regulation'" class="form-grid-2">
        <ui-form-item label="\u4E3B\u7BA1\u90E8\u95E8">
          <ui-input v-model:value="metaModal.dept" />
        </ui-form-item>
        <ui-form-item label="\u6587\u53F7">
          <ui-input v-model:value="metaModal.doc_no" />
        </ui-form-item>
      </div>
      <div v-else-if="metaModal.doc_type === 'finance'" class="form-grid-3">
        <ui-form-item label="\u516C\u53F8\u4E3B\u4F53">
          <ui-input v-model:value="metaModal.meta.entity" />
        </ui-form-item>
        <ui-form-item label="\u62A5\u544A\u671F">
          <ui-input v-model:value="metaModal.meta.period" />
        </ui-form-item>
        <ui-form-item label="\u5BA1\u8BA1/\u53E3\u5F84">
          <ui-input v-model:value="metaModal.meta.audit_status" />
        </ui-form-item>
      </div>
      <div v-else-if="metaModal.doc_type === 'contract'" class="form-grid-3">
        <ui-form-item label="\u7532\u65B9">
          <ui-input v-model:value="metaModal.meta.party_a" />
        </ui-form-item>
        <ui-form-item label="\u4E59\u65B9">
          <ui-input v-model:value="metaModal.meta.party_b" />
        </ui-form-item>
        <ui-form-item label="\u5408\u540C\u91D1\u989D">
          <ui-input v-model:value="metaModal.meta.amount" />
        </ui-form-item>
      </div>
      <div v-else-if="metaModal.doc_type === 'report'" class="form-grid-2">
        <ui-form-item label="\u62A5\u544A\u7C7B\u578B/\u9636\u6BB5">
          <ui-input v-model:value="metaModal.meta.stage" />
        </ui-form-item>
        <ui-form-item label="\u7F16\u5236\u5355\u4F4D/\u4F5C\u8005">
          <ui-input v-model:value="metaModal.meta.author" />
        </ui-form-item>
      </div>
      <div v-else-if="metaModal.doc_type === 'spreadsheet'" class="form-grid-2">
        <ui-form-item label="\u5DE5\u4F5C\u8868\u6E05\u5355">
          <ui-input v-model:value="metaModal.meta.sheets" />
        </ui-form-item>
        <ui-form-item label="\u6838\u5FC3\u8868\u5934\u5B57\u6BB5">
          <ui-input v-model:value="metaModal.meta.columns" />
        </ui-form-item>
      </div>
      <div v-else-if="metaModal.doc_type === 'image'" class="form-grid-2">
        <ui-form-item label="\u56FE\u50CF\u7C7B\u522B">
          <ui-input v-model:value="metaModal.meta.image_type" />
        </ui-form-item>
        <ui-form-item label="\u89C6\u89C9\u63CF\u8FF0">
          <ui-input v-model:value="metaModal.meta.visual_summary" />
        </ui-form-item>
      </div>
      <ui-form-item label="\u4E00\u53E5\u8BDD\u6458\u8981">
        <ui-input v-model:value="metaModal.summary" />
      </ui-form-item>
    </ui-form>
  </aui-dialog>
`};var Cu={name:"DashboardModals",setup(){return In()},template:`
  <widget-gallery-modal
    v-model:open="widgetGalleryOpen"
    :target-scope="widgetGalleryScope"
    :theme="cfg.ui_theme"
    :custom-widgets="customWidgets"
    :sectors="marketSectors"
    :chokepoints="geoData.chokepoints"
    :watchlist="marketOverview.watchlist"
    @add-builtin="onAddBuiltinFromGallery"
    @add-custom="onAddCustomFromGallery"
    @save-custom="onSaveCustomFromStudio"
    @delete-custom="onDeleteCustomWidget"
    @ask-ai-build="onAskAiFromWidget"
    @toggle-watchlist="toggleWatchlistSymbol"
  />

  <widget-config-drawer
    v-model:open="widgetCfgOpen"
    :widget="widgetCfgTarget"
    :scope="widgetCfgScope"
    :watchlist="marketOverview.watchlist"
    @patch-widget="onPatchWidgetFromDrawer"
    @save-as-custom="onSaveWidgetAsCustom"
    @refresh-custom-widgets="loadCustomWidgets"
    @ask-ai-build="onAskAiFromWidget"
    @toggle-watchlist="toggleWatchlistSymbol"
  />

  <aui-drawer v-model:open="entityDrawerOpen" :title="entityProfile ? entityName(entityProfile) : L('Entity Profile', '\u5B9E\u4F53\u8BE6\u60C5')" :width="480" placement="right">
    <ui-spin :spinning="entityLoading">
      <div v-if="entityProfile" style="display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px">
          <span class="fin-ent-link" style="cursor:default">{{ entityTypeMeta(entityProfile.entity_type).label }}</span>
          <span class="hint ft-mono">{{ L('7D Mentions', '7\u65E5\u63D0\u53CA') }} {{ entityProfile.mentions }} \xB7 {{ L('Total', '\u7D2F\u8BA1') }} {{ entityProfile.total_mentions }}</span>
          <span class="ft-mono" style="font-weight:600" :style="{ color: entityProfile.net_sentiment > 0 ? 'var(--up)' : (entityProfile.net_sentiment < 0 ? 'var(--down)' : 'var(--muted-foreground)') }">
            {{ L('Tone', '\u60C5\u7EEA') }} {{ entityProfile.net_sentiment >= 0 ? '+' : '' }}{{ entityProfile.net_sentiment }}
          </span>
        </div>
        <div v-if="entityProfile.aliases && entityProfile.aliases.length" class="hint" style="font-size:12px">
          {{ entityProfile.aliases.join(' / ') }}
        </div>
        <div style="display:flex;gap:8px">
          <ui-button type="primary" size="small" @click="askAiAboutEntity()">{{ L('AI Analysis', 'AI \u7814\u5224') }}</ui-button>
          <ui-button size="small" @click="filterNewsByEntity(entityProfile.canonical_name)">{{ L('Related News', '\u76F8\u5173\u5FEB\u8BAF') }}</ui-button>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px">
          <div style="font-size:12px;font-weight:600;color:var(--foreground)">{{ L('Bull', '\u5229\u591A') }} {{ entityProfile.bullish }} \xB7 {{ L('Neut', '\u4E2D\u6027') }} {{ entityProfile.neutral }} \xB7 {{ L('Bear', '\u5229\u7A7A') }} {{ entityProfile.bearish }}</div>
          <div class="ft-breadth-bar" style="height:6px">
            <div :style="{ width: Math.round((entityProfile.bullish / Math.max(1, entityProfile.bullish + entityProfile.neutral + entityProfile.bearish)) * 100) + '%', background: 'var(--up)' }"></div>
            <div :style="{ width: Math.round((entityProfile.neutral / Math.max(1, entityProfile.bullish + entityProfile.neutral + entityProfile.bearish)) * 100) + '%', background: '#94a3b8' }"></div>
            <div :style="{ width: Math.round((entityProfile.bearish / Math.max(1, entityProfile.bullish + entityProfile.neutral + entityProfile.bearish)) * 100) + '%', background: 'var(--down)' }"></div>
          </div>
        </div>

        <div v-if="entityProfile.co_entities && entityProfile.co_entities.length" style="display:flex;flex-direction:column;gap:6px">
          <div style="font-size:12px;font-weight:600;color:var(--foreground)">{{ L('Co-mentioned Entities', '\u5173\u8054\u5B9E\u4F53') }}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <span v-for="ce in entityProfile.co_entities" :key="ce.id" class="fin-ent-link"
                  @click="openEntityDossier(ce.canonical_name)">
              {{ entityName(ce) }} \xB7 {{ ce.co_count }}
            </span>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px">
          <div style="font-size:12px;font-weight:600;color:var(--foreground)">{{ L('Related Wire', '\u5173\u8054\u5FEB\u8BAF') }} \xB7 {{ (entityProfile.items || []).length }}</div>
          <div v-for="nit in (entityProfile.items || [])" :key="'ep-' + nit.id"
               class="news-card" style="padding:8px 10px;border-radius:8px"
               @click="entityDrawerOpen = false; tab = 'news'; selectNewsItem(nit)">
            <div class="news-card-meta">
              <span>{{ nit.feed_name }}</span>
              <span style="margin-left:auto" class="ft-mono">{{ formatNewsTime(nit.published_at) }}</span>
            </div>
            <div class="news-card-title" style="font-size:12.5px" data-i18n-skip>{{ newsTitle(nit) }}</div>
          </div>
        </div>
      </div>
    </ui-spin>
  </aui-drawer>

  <!-- AI \u60C5\u62A5\u7B80\u62A5\u5F39\u7A97 -->
  <aui-dialog v-model:open="briefModalOpen" :title="L('24H Intelligence Brief', '24 \u5C0F\u65F6\u60C5\u62A5\u7B80\u62A5')" :width="640" :footer="null">
    <ui-spin :spinning="newsBriefLoading">
      <div v-if="newsBriefText" class="answer-text" style="font-size:13.5px;line-height:1.65"
           v-html="newsBriefHtml"></div>
      <o2-empty v-else :description="L('No brief content yet', '\u6682\u65E0\u7B80\u62A5\u5185\u5BB9')" />
      <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:14px;padding-top:10px;border-top:1px solid var(--border)">
        <aui-copy-button v-if="newsBriefText" :content="newsBriefText" :title="L('Copy Brief', '\u590D\u5236\u7B80\u62A5')" />
        <ui-button @click="loadNewsBrief(true)">{{ L('Regenerate', '\u91CD\u65B0\u751F\u6210') }}</ui-button>
        <ui-button type="primary" :disabled="!newsBriefText" @click="briefModalOpen = false; question = L('Synthesize the following 24H intelligence brief with local documents:\\n\\n', '\u8BF7\u7ED3\u5408\u4EE5\u4E0B\u4ECA\u65E5\u60C5\u62A5\u7B80\u62A5\u4E0E\u672C\u5730\u6587\u4EF6\u505A\u6DF1\u5EA6\u7814\u5224\uFF1A\\n\\n') + newsBriefText; tab = 'ask'">{{ L('Send to Chat', '\u5E26\u5165\u5BF9\u8BDD') }}</ui-button>
      </div>
    </ui-spin>
  </aui-dialog>

  <!-- \u591A\u5E01\u79CD\u6301\u4ED3\u5F55\u5165/\u7F16\u8F91\u5F39\u7A97 -->
  <aui-dialog v-model:open="portfolioEditorOpen" :title="portfolioForm.id ? '\u7F16\u8F91\u6301\u4ED3' : '\u6DFB\u52A0\u6301\u4ED3'" :width="420" :footer="null">
    <div style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;flex-direction:column;gap:4px">
        <label class="hint" style="font-size:12px">\u641C\u7D22\u6807\u7684\uFF08\u6216\u624B\u5DE5\u8F93\u5165\u4EE3\u7801\uFF09</label>
        <symbol-picker
          mode="add"
          :watchlist="marketOverview.watchlist"
          placeholder="\u641C\u7D22\u7F8E\u80A1 / \u6E2F\u80A1 / A\u80A1 / ETF / \u52A0\u5BC6\u2026"
          @pick="(it) => { portfolioForm.secid = it.secid; portfolioForm.symbol = it.symbol || it.secid; portfolioForm.name = it.name || it.symbol; if (it.price) portfolioForm.avg_cost = Number(it.price) }"
          @toggle-watchlist="toggleWatchlistSymbol"
        />
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">\u4EE3\u7801</label>
          <ui-input v-model:value="portfolioForm.symbol" size="small" placeholder="\u5982 NVDA / SPY / USD" />
        </div>
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">\u540D\u79F0</label>
          <ui-input v-model:value="portfolioForm.name" size="small" placeholder="\u663E\u793A\u540D\u79F0" />
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">\u8D44\u4EA7\u7C7B\u522B</label>
          <ui-select v-model:value="portfolioForm.asset_class" size="small">
            <ui-select-option value="equity">\u80A1\u7968 (Equity)</ui-select-option>
            <ui-select-option value="etf">ETF</ui-select-option>
            <ui-select-option value="bond">\u503A\u5238 (Bond)</ui-select-option>
            <ui-select-option value="commodity">\u5546\u54C1 (Commodity)</ui-select-option>
            <ui-select-option value="crypto">\u52A0\u5BC6 (Crypto)</ui-select-option>
            <ui-select-option value="cash">\u73B0\u91D1 (Cash)</ui-select-option>
          </ui-select>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">\u8BA1\u4EF7\u5E01\u79CD</label>
          <ui-select v-model:value="portfolioForm.currency" size="small">
            <ui-select-option value="USD">USD</ui-select-option>
            <ui-select-option value="CNY">CNY</ui-select-option>
            <ui-select-option value="HKD">HKD</ui-select-option>
            <ui-select-option value="EUR">EUR</ui-select-option>
            <ui-select-option value="GBP">GBP</ui-select-option>
            <ui-select-option value="JPY">JPY</ui-select-option>
          </ui-select>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">\u6570\u91CF / \u73B0\u91D1\u91D1\u989D</label>
          <ui-input-number v-model:value="portfolioForm.quantity" :min="0" size="small" style="width:100%" />
        </div>
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">\u6301\u4ED3\u5747\u4EF7\uFF08\u73B0\u91D1\u7559\u7A7A\uFF09</label>
          <ui-input-number v-model:value="portfolioForm.avg_cost" :min="0" size="small" style="width:100%" />
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;border-top:1px solid var(--border)">
        <ui-button size="small" @click="portfolioEditorOpen = false">\u53D6\u6D88</ui-button>
        <ui-button size="small" type="primary" @click="savePortfolioPosition">\u4FDD\u5B58\u6301\u4ED3</ui-button>
      </div>
    </div>
  </aui-dialog>
`};var Ba={library:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a14.5 14.5 0 0 0 0 18"/><path d="M12 3a14.5 14.5 0 0 1 0 18"/></svg>',reload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',code:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',ask:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/></svg>',catalog:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/><path d="M12 10v6"/><path d="M9 13h6"/></svg>',settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>',left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>',stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',caret:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 8h.01"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>',manage:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/><circle cx="8" cy="6" r="1.6" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="10" cy="18" r="1.6" fill="currentColor" stroke="none"/></svg>',pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9a2 2 0 0 1-1.1-1.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="M6 6l12 12"/></svg>',folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/></svg>',folderOpen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>',folderPlus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/></svg>',filePlus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M12 12v6"/></svg>',collapseAll:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="14" height="14" rx="2"/><path d="M7 10h6"/><path d="M21 7v12a2 2 0 0 1-2 2H7"/></svg>',upLevel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>',edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',project:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10"/><path d="M7 12h6"/><path d="M7 16h8"/></svg>',sparkle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>',appearance:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 14 10-10"/><path d="m4 20 16-16"/><path d="m10 20 10-10"/></svg>',shortcut:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-7 8h5v10h4V11h5z"/></svg>',provider:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4"/><path d="M15 2v4"/><path d="M9 18v4"/><path d="M15 18v4"/><path d="M2 9h4"/><path d="M2 15h4"/><path d="M18 9h4"/><path d="M18 15h4"/></svg>',embed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',storage:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>',rss:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>',dashboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',pinWindow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/></svg>',external:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 6-6"/></svg>',backtest:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v5.4a2 2 0 0 1-.4 1.2L4.2 17a2 2 0 0 0 1.6 3.2h12.4a2 2 0 0 0 1.6-3.2l-5.4-7.4a2 2 0 0 1-.4-1.2V3"/><path d="M7.5 14.5h9"/></svg>',heatmap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="10" width="8" height="11" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/></svg>',flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',starFill:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',translate:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>',checkAll:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>',layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',compact:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 9v12"/></svg>',panelLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/></svg>',panelRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M15 3v18"/></svg>',arrowUp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',arrowDown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',scrollDown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m18 13-6 6-6-6"/></svg>',robot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M12 2v6"/><circle cx="12" cy="2" r="1"/><path d="M8 13h.01"/><path d="M16 13h.01"/><path d="M9 17h6"/></svg>',brief:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',unlock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',maximize:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',minimize:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',more:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="5" cy="12" r="1.65"/><circle cx="12" cy="12" r="1.65"/><circle cx="19" cy="12" r="1.65"/></svg>',widgetAdd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="8" rx="1.3"/><rect x="14" y="3" width="7" height="5" rx="1.3"/><rect x="3" y="15" width="7" height="6" rx="1.3"/><path d="M17.5 12.5v8"/><path d="M13.5 16.5h8"/></svg>'},po=[{id:"regulation",label:"\u653F\u7B56\u6CD5\u89C4",color:"blue",chunk:"laws"},{id:"finance",label:"\u8D22\u62A5\u6570\u636E",color:"green",chunk:"report"},{id:"contract",label:"\u5408\u540C\u534F\u8BAE",color:"purple",chunk:"laws"},{id:"report",label:"\u7814\u62A5\u65B9\u6848",color:"cyan",chunk:"report"},{id:"spreadsheet",label:"\u8868\u683C\u53F0\u8D26",color:"geekblue",chunk:"table"},{id:"image",label:"\u56FE\u7247\u56FE\u7EB8",color:"magenta",chunk:"image"},{id:"general",label:"\u901A\u7528\u6587\u6863",color:"default",chunk:"report"}],ji=Object.fromEntries(po.map(t=>[t.id,t])),Tu={auto:"\u667A\u80FD\u81EA\u52A8",laws:"\u6761\u6587\u5207\u5206",report:"\u7AE0\u8282\u5207\u5206",table:"\u5E26\u8868\u5934\u8868\u683C",image:"\u89C6\u89C9+OCR",one:"\u6574\u7BC7\u7D22\u5F15"},jo=".pdf,.doc,.docx,.pptx,.ppt,.rtf,.xlsx,.xls,.csv,.tsv,.txt,.md,.markdown,.json,.yaml,.yml,.jpg,.jpeg,.png,.webp,.tif,.tiff,.bmp,.svg,.heic,.heif",Fo=[{id:"low",label:"\u4F4E"},{id:"medium",label:"\u4E2D"},{id:"high",label:"\u9AD8"},{id:"extra_high",label:"\u6781\u9AD8"}],zu=["   ____                                   _______       __                      _             __","  / __ \\_  ____  ______ ____  ____       / ____(_)___  / /____  _________ ___  (_)___  ____ _/ /"," / / / / |/_/ / / / __ `/ _ \\/ __ \\     / /_  / / __ \\/ __/ _ \\/ ___/ __ `__ \\/ / __ \\/ __ `/ / ","/ /_/ />  </ /_/ / /_/ /  __/ / / /    / __/ / / / / / /_/  __/ /  / / / / / / / / / / /_/ / /  ","\\____/_/|_|\\__, /\\__, /\\___/_/ /_/    /_/   /_/_/ /_/\\__/\\___/_/  /_/ /_/ /_/_/_/ /_/\\__,_/_/   ","          /____//____/"].join(`
`),Bu=[".xlsx",".csv",".pdf",".doc",".docx",".md",".markdown",".json",".txt",".jpg",".jpeg",".png",".tif",".tiff",".svg",".webp",".heif",".heic"],fo=[".jpg",".jpeg",".png",".tif",".tiff",".svg",".webp",".heif",".heic"];async function Nu(t){let e=await t.text(),r=null;try{r=e?JSON.parse(e):{}}catch{r={ok:!1,error:e.slice(0,200)||`HTTP ${t.status}`}}return!t.ok&&r&&typeof r=="object"&&r.ok===void 0&&(r.ok=!1,r.error||(r.error=`HTTP ${t.status}`)),r}var be={async get(t){let e=await fetch(t);return Nu(e)},async post(t,e){let r=await fetch(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e||{})});return Nu(r)}};function Iu(t){let e="o2-ui-tempo",r=R((()=>{try{let fe=localStorage.getItem(e);return fe?uo(Number(fe)):1}catch{return 1}})());pt(r,fe=>{let Ae=uo(fe);if(Ae!==fe){r.value=Ae;return}hl(Ae);try{localStorage.setItem(e,String(Ae))}catch{}},{immediate:!0});let a=R("ask"),n=R("ask"),o=R(!1),l="o2-chat-sider-open",p=R((()=>{try{let fe=localStorage.getItem(l);return fe==null?!0:fe!=="0"}catch{return!0}})());function g(){p.value=!p.value;try{localStorage.setItem(l,p.value?"1":"0")}catch{}}let v=R(!1),_=R(!0),z=R("files");function y(){v.value=!0,t.marketsAlive.value=!0,a.value!=="dashboard"?D("dashboard"):t.activateTabData("markets")}function D(fe){if(fe){if(fe==="markets"?(v.value=!0,t.marketsAlive.value=!0,fe="dashboard"):fe==="search"&&(z.value="search",t.catalogAlive&&(t.catalogAlive.value=!0),fe="catalog"),n.value=fe,a.value===fe){fe==="dashboard"&&v.value&&t.activateTabData("markets");return}a.value=fe}}pt(a,fe=>{if(fe==="markets"){v.value=!0,t.marketsAlive.value=!0,a.value="dashboard";return}if(fe==="search"){z.value="search",t.catalogAlive&&(t.catalogAlive.value=!0),a.value="catalog";return}n.value!==fe&&(n.value=fe)});let I=R(!1),L=R(!1),U=R(!1),j=0,we=0,de=0;function xe(){let fe=++j;I.value=!1,Ct(()=>{fe===j&&(I.value=!0,setTimeout(()=>{fe===j&&(I.value=!1)},Math.round(360*r.value)))})}function te(){let fe=++we;L.value=!1,Ct(()=>{fe===we&&(L.value=!0,setTimeout(()=>{fe===we&&(L.value=!1)},Math.round(360*r.value)))})}function Oe(){let fe=++de;U.value=!1,Ct(()=>{fe===de&&(U.value=!0,setTimeout(()=>{fe===de&&(U.value=!1)},Math.round(360*r.value)))})}pt(a,xe);let E=R(""),$=R(!1),ee=R([]),Ie=R(!1),Ue=st({project:void 0,doc_type:void 0,chunk_type:void 0,dept:void 0,status:void 0,category:void 0}),ze=st({depts:[],folders:[],projects:[],tree:[],doc_types:[],chunk_profiles:[],chunk_counts:{},statuses:[],categories:[]}),bt=st({docs:0,chunks:0,built_at:"",llm:!1,rebuilding:!1}),$e=V(()=>({dark:t.cfg.ui_theme==="dark"})),ft=V(()=>{let fe=[{key:"ask",label:K("Ask","\u95EE\u7B54"),icon:Ba.ask,group:"ai"}];return fe.push({key:"tradingview",label:K("TradingView","\u8D85\u7EA7\u56FE\u8868"),icon:Ba.chart,group:"research"}),t.cfg.news_enabled?(fe.push({key:"dashboard",label:K("Dashboard","\u770B\u677F"),icon:Ba.dashboard,group:"research"}),fe.push({key:"backtest",label:K("Backtest","\u56DE\u6D4B"),icon:Ba.backtest,group:"research"}),fe.push({key:"news",label:K("News","\u65B0\u95FB\u6D41"),icon:Ba.rss,group:"research"})):fe.push({key:"backtest",label:K("Backtest","\u56DE\u6D4B"),icon:Ba.backtest,group:"research"}),fe.push({key:"browser",label:K("Browser","\u6D4F\u89C8\u5668"),icon:Ba.globe,group:"workspace"},{key:"catalog",label:K("Library","\u77E5\u8BC6\u5E93"),icon:Ba.catalog,group:"workspace"}),fe}),dt=V(()=>["ai","research","workspace"].map(Ae=>({key:Ae,items:ft.value.filter(et=>et.group===Ae)})).filter(Ae=>Ae.items.length)),mt=V(()=>{let fe=t.allSessionChats&&t.allSessionChats.value||[],Ae=t.chatId&&t.chatId.value,et=fe.find(Ht=>Ht&&Ht.id===Ae);return et&&et.title||K("New Chat","\u65B0\u5BF9\u8BDD")}),yt="o2-recent-q",Vt=R(wt());function wt(){try{let fe=JSON.parse(localStorage.getItem(yt)||localStorage.getItem("zdk-recent-q")||"[]");return Array.isArray(fe)?fe.filter(Ae=>typeof Ae=="string"&&Ae.trim()).slice(0,4):[]}catch{return[]}}function xt(fe){let Ae=(fe||"").trim();if(!Ae)return;let et=Vt.value.filter(Ht=>Ht!==Ae&&!Ae.startsWith(Ht)&&!Ht.startsWith(Ae));et.unshift(Ae),Vt.value=et.slice(0,4),localStorage.setItem(yt,JSON.stringify(Vt.value))}let ke=["\u68C0\u67E5\u5F53\u524D\u5DE5\u4F5C\u76EE\u5F55\u7ED3\u6784\u5E76\u5217\u51FA\u4F53\u79EF\u6700\u5927\u7684\u6587\u4EF6","\u5E2E\u6211\u6574\u7406\u4E00\u4EFD\u7ED3\u6784\u6E05\u6670\u7684\u65B9\u6848\u5BF9\u6BD4\u8868","\u68C0\u7D22\u672C\u5730\u6587\u6863\u5E93\u4E2D\u4E0E\u5F53\u524D\u4E3B\u9898\u76F8\u5173\u7684\u8D44\u6599"],ar=V(()=>({search:K("Search","\u68C0\u7D22"),ask:K("Ask","\u95EE\u7B54"),tradingview:K("TradingView","\u8D85\u7EA7\u56FE\u8868"),dashboard:v.value?K("Markets","\u884C\u60C5"):K("Dashboard","\u770B\u677F"),backtest:K("Backtest","\u56DE\u6D4B"),news:K("News","\u65B0\u95FB\u6D41"),browser:K("Browser","\u6D4F\u89C8\u5668"),catalog:K("Library","\u77E5\u8BC6\u5E93"),settings:K("Settings","\u8BBE\u7F6E")})[a.value]||"O2");function gr(fe,Ae,et,Ht){let At=new URLSearchParams({doc_id:fe,page:Ae||1});return et&&At.set("chunk_id",et),At.set("zoom",Ht||1.25),At.set("bg","w"),"/api/page?"+At.toString()}function Pt(fe){E.value=fe,We()}let kt=0,_t=0;pt(E,fe=>{if(clearTimeout(kt),!(fe||"").trim()){We();return}kt=setTimeout(()=>{We()},280)});async function We(){clearTimeout(kt);let fe=(E.value||"").trim(),Ae=++_t;if(!fe){Ie.value=!1,ee.value=[],$.value=!1;return}Ie.value=!0,$.value=!0;try{let et=new URLSearchParams({q:fe});Ue.project&&et.set("project",Ue.project),Ue.doc_type&&et.set("doc_type",Ue.doc_type),Ue.chunk_type&&et.set("chunk_type",Ue.chunk_type),Ue.dept&&et.set("dept",Ue.dept),Ue.status&&et.set("status",Ue.status),Ue.category&&et.set("category",Ue.category);let Ht=await be.get("/api/search?"+et.toString());if(Ae!==_t)return;ee.value=Ht,xt(fe)}finally{Ae===_t&&($.value=!1)}}let ct=R(null),Lt=R(null),ht="o2_shortcuts_v1",Rt=[{id:"send_message",group:"chat",groupTitle:"\u95EE\u7B54\u4E0E\u68C0\u7D22",title:"\u53D1\u9001\u63D0\u95EE / \u63D0\u4EA4\u641C\u7D22",desc:"\u5728\u95EE\u7B54\u8F93\u5165\u6846\u6216\u68C0\u7D22\u6846\u4E2D\u7ACB\u5373\u63D0\u4EA4\u5F53\u524D\u5185\u5BB9",default:"Enter",editable:!0},{id:"newline",group:"chat",groupTitle:"\u95EE\u7B54\u4E0E\u68C0\u7D22",title:"\u8F93\u5165\u6846\u6362\u884C",desc:"\u5728\u95EE\u7B54\u591A\u884C\u8F93\u5165\u6846\u4E2D\u63D2\u5165\u6362\u884C\u7B26\u800C\u4E0D\u76F4\u63A5\u53D1\u9001",default:"Shift+Enter",editable:!0},{id:"new_chat",group:"chat",groupTitle:"\u95EE\u7B54\u4E0E\u68C0\u7D22",title:"\u65B0\u5EFA\u4F1A\u8BDD",desc:"\u5728\u4EFB\u610F\u9875\u9762\u5FEB\u901F\u521B\u5EFA\u5E76\u5207\u6362\u5230\u65B0\u5BF9\u8BDD",default:"Ctrl+N",editable:!0},{id:"stop_generation",group:"chat",groupTitle:"\u95EE\u7B54\u4E0E\u68C0\u7D22",title:"\u505C\u6B62\u5F53\u524D\u751F\u6210",desc:"\u5F53 AI \u6B63\u5728\u56DE\u7B54\u65F6\u7ACB\u5373\u4E2D\u6B62\u5F53\u524D\u751F\u6210\u8F6E\u6B21",default:"Escape",editable:!0},{id:"focus_input",group:"chat",groupTitle:"\u95EE\u7B54\u4E0E\u68C0\u7D22",title:"\u805A\u7126\u8F93\u5165\u6846",desc:"\u5C06\u5149\u6807\u5B9A\u4F4D\u5230\u5F53\u524D\u95EE\u7B54\u6216\u68C0\u7D22\u8F93\u5165\u6846",default:"Ctrl+K",editable:!0},{id:"open_settings",group:"nav",groupTitle:"\u754C\u9762\u4E0E\u89C6\u56FE",title:"\u6253\u5F00 / \u9000\u51FA\u8BBE\u7F6E",desc:"\u5FEB\u901F\u5207\u6362\u8BBE\u7F6E\u9875\u9762\u4E0E\u5DE5\u4F5C\u533A\u89C6\u56FE",default:"Ctrl+,",editable:!0},{id:"toggle_theme",group:"nav",groupTitle:"\u754C\u9762\u4E0E\u89C6\u56FE",title:"\u5207\u6362\u660E\u6697\u4E3B\u9898",desc:"\u5728\u6D45\u8272\u5DE5\u4F5C\u53F0\u4E0E\u6DF1\u8272\u7EC8\u7AEF\u4E3B\u9898\u4E4B\u95F4\u4E00\u952E\u5207\u6362",default:"Ctrl+Shift+L",editable:!0},{id:"toggle_history",group:"nav",groupTitle:"\u754C\u9762\u4E0E\u89C6\u56FE",title:"\u6253\u5F00\u5386\u53F2\u4F1A\u8BDD",desc:"\u5C55\u5F00\u6216\u6536\u8D77\u5386\u53F2\u4F1A\u8BDD\u6D4F\u89C8\u9762\u677F",default:"Ctrl+H",editable:!0},{id:"canvas_zoom",group:"doc",groupTitle:"\u6587\u6863\u67E5\u9605\u4E0E\u5BFC\u822A",title:"\u539F\u6587\u753B\u5E03\u65E0\u7EA7\u7F29\u653E",desc:"\u5728\u6587\u6863\u8BE6\u60C5\u62BD\u5C49\u300C\u539F\u6587\u89C6\u56FE\u300D\u4E0B\u653E\u5927\u6216\u7F29\u5C0F\u539F\u9875\u753B\u5E03\uFF0860% ~ 300%\uFF09",default:"Ctrl+\u6EDA\u8F6E",editable:!1},{id:"canvas_pan",group:"doc",groupTitle:"\u6587\u6863\u67E5\u9605\u4E0E\u5BFC\u822A",title:"\u539F\u6587\u753B\u5E03\u6293\u624B\u5E73\u79FB",desc:"\u653E\u5927 PDF \u6216\u5DE5\u7A0B\u56FE\u7EB8\u540E\uFF0C\u6309\u4F4F\u9F20\u6807\u5DE6\u952E\u62D6\u62FD\u5373\u53EF\u4EFB\u610F\u65B9\u5411\u5E73\u79FB\u753B\u5E03",default:"\u9F20\u6807\u5DE6\u952E\u62D6\u62FD",editable:!1}],jt=Object.fromEntries(Rt.map(fe=>[fe.id,fe]));function Lr(){try{let fe=localStorage.getItem(ht),Ae=fe?JSON.parse(fe):{};return Ae&&typeof Ae=="object"?Ae:{}}catch{return{}}}let tr=st(Lr()),mr=R("");function Mr(){try{localStorage.setItem(ht,JSON.stringify(tr))}catch{}}function rr(fe){let Ae=jt[fe];return Ae?tr[fe]||Ae.default:""}function Nt(fe){let Ae=jt[fe];return!!(Ae&&tr[fe]&&tr[fe]!==Ae.default)}let vr=V(()=>Rt.some(fe=>fe.editable&&Nt(fe.id))),Ur=V(()=>{let fe=[],Ae={};for(let et of Rt)Ae[et.group]||(Ae[et.group]={key:et.group,title:et.groupTitle,items:[]},fe.push(Ae[et.group])),Ae[et.group].items.push(et);return fe});function pe(fe){return fe?fe==="+"?["+"]:fe.split("+").filter(Boolean):[]}function Ge(fe){if(!fe||!fe.key)return"";let Ae=fe.key;if(["Control","Shift","Alt","Meta"].includes(Ae))return"";let et=[];(fe.ctrlKey||fe.metaKey)&&et.push("Ctrl"),fe.altKey&&et.push("Alt"),fe.shiftKey&&et.push("Shift");let Ht=Ae;return Ae===" "?Ht="Space":Ae.length===1?Ht=Ae.toUpperCase():Ae==="ArrowUp"?Ht="Up":Ae==="ArrowDown"?Ht="Down":Ae==="ArrowLeft"?Ht="Left":Ae==="ArrowRight"&&(Ht="Right"),et.push(Ht),et.join("+")}function gt(fe,Ae){!Ae||!Ae.editable||(fe.preventDefault(),mr.value=Ae.id)}function kr(fe){delete tr[fe],Mr(),mr.value===fe&&(mr.value=""),ne.success("\u5DF2\u6062\u590D\u9ED8\u8BA4\u5FEB\u6377\u952E")}function It(){for(let fe of Object.keys(tr))delete tr[fe];Mr(),mr.value="",ne.success("\u5DF2\u6062\u590D\u5168\u90E8\u9ED8\u8BA4\u5FEB\u6377\u952E")}function Ut(){if(a.value==="catalog"&&z.value==="search"){ct.value&&ct.value.focus&&ct.value.focus();return}let fe=!!(t.activeChatHost&&t.activeChatHost.value==="rail");a.value!=="ask"&&!fe&&(a.value="ask"),Ct(()=>{typeof t.focusActiveChatInput=="function"?t.focusActiveChatInput():Lt.value&&Lt.value.focus&&Lt.value.focus()})}function ur(fe){if(fe.isComposing||fe.keyCode===229)return;let Ae=Ge(fe);if(Ae){if(Ae===rr("newline")){Ae!=="Shift+Enter"&&(fe.preventDefault(),t.question.value=(t.question.value||"")+`
`);return}Ae===rr("send_message")&&(fe.preventDefault(),t.send())}}function br(fe){if(fe.isComposing||fe.keyCode===229)return;let Ae=Ge(fe);Ae&&Ae===rr("send_message")&&(fe.preventDefault(),We())}function zr(fe){if(mr.value){if(fe.preventDefault(),fe.stopPropagation(),fe.key==="Escape"){mr.value="";return}let et=Ge(fe);if(!et)return;let Ht=Rt.find(Pe=>Pe.editable&&Pe.id!==mr.value&&rr(Pe.id)===et);if(Ht){ne.warning(`\u5FEB\u6377\u952E ${et} \u5DF2\u88AB\u300C${Ht.title}\u300D\u5360\u7528`);return}let At=mr.value,_r=jt[At];_r&&et===_r.default?delete tr[At]:tr[At]=et,Mr(),mr.value="",ne.success(`\u5DF2\u8BBE\u7F6E\u300C${_r?_r.title:At}\u300D\u4E3A ${et}`);return}if(fe.isComposing||fe.keyCode===229)return;let Ae=Ge(fe);if(Ae){if(Ae===rr("stop_generation")&&t.asking.value){fe.preventDefault(),t.stopAsk();return}if(Ae===rr("new_chat")){fe.preventDefault(),t.newChat();return}if(Ae===rr("focus_input")){fe.preventDefault(),Ut();return}if(Ae===rr("open_settings")){fe.preventDefault(),a.value=a.value==="settings"?t.lastAppTab.value||"ask":"settings";return}if(Ae===rr("toggle_theme")){fe.preventDefault(),t.toggleTheme();return}Ae===rr("toggle_history")&&(fe.preventDefault(),t.activeChatHost&&t.activeChatHost.value==="rail"?typeof t.toggleRailHistory=="function"&&t.toggleRailHistory():a.value!=="ask"?(a.value="ask",p.value=!0):g())}}return za(()=>window.addEventListener("keydown",zr,!0)),qr(()=>window.removeEventListener("keydown",zr,!0)),Object.assign(t,{tab:a,pulseSettings:te,askInputEl:Lt,facets:ze,pulseChunks:Oe,stats:bt,dashMarketsMode:v,tradingViewAlive:_,catalogViewMode:z,navTab:n,railHovered:o,chatSiderOpen:p,toggleChatSider:g,activeChatTitle:mt,switchNavTab:D,q:E,loading:$,results:ee,searched:Ie,filters:Ue,theme:$e,navs:ft,navGroups:dt,recent:Vt,askExamples:ke,pageTitle:ar,pickExample:Pt,paneOn:I,settingsOn:L,chunkOn:U,doSearch:We,pageUrl:gr,searchInputEl:ct,shortcutGroups:Ur,recordingShortcutId:mr,hasCustomShortcuts:vr,getShortcutCombo:rr,isShortcutModified:Nt,shortcutTokens:pe,onShortcutContext:gt,resetShortcut:kr,resetAllShortcuts:It,onAskKeydown:ur,onSearchKeydown:br,openDashboardMarketsPage:y,uiTempo:r,quantSyncStore:Lc,ICO:Ba,EFFORTS:Fo,chatAscii:zu,DOC_TYPE_SPECS:po,INGEST_ACCEPT:jo,i18nStore:oo,isEn:ln,L:K,newsTitle:di,newsSummary:Bc,newsContent:qo,entityName:so,geoTitle:Nc,geoOutcome:Ic,geoTopOutcome:Dc,translateTextToEn:$o,marketColorStore:Oc})}function Du(t){let e=st({base_url:"",api_key:"",model:"",src_root:"",effort:"high",provider_id:"",context:"",temperature:.1,top_k:8,providers:[],embed_providers:[],embed_provider_id:"",embed_model:"",embed_use:!1,embed_running:!1,search_providers:[],search_provider_id:"deepseek",api_connectors:[],api_key_set:!1,paddle_token:"",paddle_token_set:!1,shell:!0,browser:!0,api_call:!0,web_search:!0,web_search_mode:"auto",web_search_read_url:!0,web_search_count:8,web_search_base_url:"",web_search_api_key:"",web_search_api_key_set:!1,web_search_deepseek_ready:!1,pdf_ocr_mode:"smart",batch_concurrency:3,batch_fast_meta:!1,browser_download_mode:"sandbox",auto_clean_temp:!0,auto_check_updates:!0,app_version:"0.1.0",ui_density:"default",ui_theme:"light",ui_language:"",default_tab:"ask",followup_mode:"steer",news_enabled:!0,news_auto_translate:!0,news_refresh_minutes:15,news_llm_provider_id:"",news_llm_model:"",news_rsshub_base:"https://rsshub.app",news_glossary:[],dashboard_layout:null,market_proxy:"",market_source_mode:"auto",detected_system_proxy:"",db_path:""}),r=R([{id:"openai",label:"OpenAI \u517C\u5BB9 (v1/chat/completions)"},{id:"anthropic",label:"Anthropic Messages (v1/messages)"},{id:"gemini",label:"Google Gemini"}]),a=R([{id:"openai",label:"OpenAI \u517C\u5BB9 (v1/embeddings)"},{id:"dashscope",label:"\u901A\u4E49\u5343\u95EE DashScope \u539F\u751F"}]),n=R([{id:"rest",label:"REST / HTTP JSON"},{id:"graphql",label:"GraphQL"},{id:"jsonrpc",label:"JSON-RPC 2.0"},{id:"form",label:"Form \u8868\u5355 (urlencoded / multipart)"},{id:"soap",label:"SOAP / XML"},{id:"sse",label:"SSE / EventStream / NDJSON"}]),o=R([{id:"none",label:"\u65E0\uFF08\u514D\u8D39 / \u516C\u5F00 API\uFF0C\u65E0\u9700\u5BC6\u94A5\uFF09"},{id:"bearer",label:"Bearer / Token Header (Authorization)"},{id:"header",label:"\u81EA\u5B9A\u4E49 Header (X-Api-Key \u7B49)"},{id:"query",label:"Query \u53C2\u6570 (api_key / key \u7B49)"},{id:"basic",label:"HTTP Basic (\u8D26\u53F7 + \u5BC6\u7801)"},{id:"hmac_sha256",label:"HMAC-SHA256 \u7B7E\u540D (\u4EA4\u6613\u6240 / \u4F01\u4E1A\u7F51\u5173)"},{id:"oauth2_client_credentials",label:"OAuth2 \u4F01\u4E1A\u4EE4\u724C"},{id:"cookie",label:"Cookie \u51ED\u8BC1"}]),l=[{id:"macro",label:"\u5B8F\u89C2\u4E0E\u6C47\u7387"},{id:"market",label:"\u884C\u60C5\u4E0E\u516C\u53F8"},{id:"filings",label:"\u62AB\u9732\u4E0E\u4E3B\u4F53"},{id:"trade",label:"\u8D38\u6613\u4E0E\u822A\u8FD0"},{id:"news",label:"\u65B0\u95FB\u4E0E\u4E8B\u4EF6"},{id:"reference",label:"\u6587\u732E\u8D44\u6599"},{id:"geo",label:"\u5929\u6C14\u4E0E\u5730\u7406"},{id:"dev",label:"\u5F00\u53D1"},{id:"other",label:"\u5176\u4ED6"}],p={fred:"macro",eia:"macro",treasuryfiscaldata:"macro",bls:"macro",ecb:"macro",worldbank:"macro",frankfurter:"macro",yahoofinance:"market",fmp:"market",finnhub:"market",eastmoney:"market",eastmoneyhistory:"market",coingecko:"market",tushare:"market",gleif:"filings",secedgar:"filings",comtrade:"trade",comtradepreview:"trade",imfportwatch:"trade",vesselapi:"trade",digitrafficais:"trade",gdelt:"news",hackernews:"news",wikipedia:"reference",openalex:"reference",crossref:"reference",openmeteo:"geo",nws:"geo",usgs:"geo",github:"dev",pypi:"dev"},g={macro:["fred","stlouisfed","eia","treasury","fiscaldata","bls","ecb","worldbank","frankfurter","imf","oecd","pbc","gdp","cpi","ppi","inflation","forex","currency","fx","macro","\u5B8F\u89C2","\u6C47\u7387","\u5229\u7387","\u592E\u884C","\u7EDF\u8BA1\u5C40","\u901A\u80C0","\u56FD\u503A","\u5916\u6C47"],market:["yahoofinance","fmp","finnhub","eastmoney","coingecko","tushare","akshare","binance","okx","stock","quote","ticker","kline","equity","etf","fund","crypto","futures","market","\u884C\u60C5","\u80A1\u7968","\u8BC1\u5238","\u57FA\u91D1","\u671F\u8D27","k\u7EBF","\u80A1\u4EF7","\u5E02\u503C","\u4EA4\u6613\u6240"],filings:["gleif","secedgar","sec.gov","edgar","cninfo","qichacha","tianyancha","lei","10-k","10-q","filing","disclosure","\u62AB\u9732","\u516C\u544A","\u5DE8\u6F6E","\u4F01\u67E5\u67E5","\u5929\u773C\u67E5","\u5DE5\u5546","\u4E3B\u4F53","\u62DB\u80A1\u4E66","\u5E74\u62A5"],trade:["comtrade","portwatch","vessel","digitraffic","ais","customs","tariff","freight","shipping","container","port","logistics","bdi","scfi","cargo","\u8D38\u6613","\u822A\u8FD0","\u8239\u8236","\u6E2F\u53E3","\u6D77\u5173","\u8FDB\u51FA\u53E3","\u5173\u7A0E","\u7269\u6D41","\u8D27\u8FD0","\u8FD0\u4EF7","\u96C6\u88C5\u7BB1","\u4F9B\u5E94\u94FE"],news:["gdelt","hackernews","newsapi","rss","feed","headline","reuters","bloomberg","tass","sentiment","\u65B0\u95FB","\u8D44\u8BAF","\u5FEB\u8BAF","\u8206\u60C5","\u4E8B\u4EF6","\u5934\u6761","\u60C5\u62A5"],reference:["wikipedia","openalex","crossref","arxiv","pubmed","doi","scholar","paper","journal","\u6587\u732E","\u767E\u79D1","\u8BBA\u6587","\u671F\u520A","\u5B66\u672F","\u4E13\u5229"],geo:["openmeteo","open-meteo","nws","weather","usgs","qweather","amap","mapbox","climate","earthquake","geocode","\u5929\u6C14","\u6C14\u8C61","\u9884\u62A5","\u5730\u7406","\u5730\u56FE","\u9AD8\u5FB7","\u7ECF\u7EAC\u5EA6","\u5730\u9707"],dev:["github","gitlab","pypi","npmjs","docker","cloudflare","dns","ipinfo","repos","\u5F00\u53D1","\u4EE3\u7801","\u4ED3\u5E93","\u955C\u50CF","\u57DF\u540D"]};function v(c,T,ce,ue){let Re=String(c||"").trim().toLowerCase().replace(/\s+/g,"");if(p[Re])return p[Re];let ut=Array.isArray(ue)?ue.slice(0,20).map(Ze=>`${Ze.path||""} ${Ze.summary||""}`).join(" ").toLowerCase():"",d=String(c||"").toLowerCase(),b=String(T||"").toLowerCase(),W=String(ce||"").toLowerCase(),le="other",ye=0;for(let[Ze,nt]of Object.entries(g)){let Jt=0;for(let er of nt)(d.includes(er)||Re.includes(er))&&(Jt+=6),b.includes(er)&&(Jt+=5),W.includes(er)&&(Jt+=3),ut.includes(er)&&(Jt+=2);Jt>ye&&(ye=Jt,le=Ze)}return ye>=3?le:"other"}let _=R([{id:"public",name:"\u516C\u5F00 REST API",protocol:"rest",base_url:"https://",auth_type:"none",allow_write:!1,notes:"\u514D\u8D39\u3001\u65E0\u9700 Key \u7684\u516C\u5F00\u63A5\u53E3\u3002\u4FDD\u5B58\u540E\u4F1A\u51FA\u73B0\u5728\u300C\u5DF2\u63A5\u5165 API\u300D\u76EE\u5F55\u4E2D\uFF0C\u63D0\u9192 AI \u4F18\u5148\u8D70\u8FD9\u6761\u6E20\u9053\u3002"},{id:"rest_bearer",name:"Bearer REST API",protocol:"rest",base_url:"https://",auth_type:"bearer",auth_prefix:"Bearer",allow_write:!1,notes:"\u901A\u7528 Bearer \u9274\u6743 REST / \u6570\u636E\u5E93\u63A5\u53E3\u3002"},{id:"fred",name:"FRED",protocol:"rest",base_url:"https://api.stlouisfed.org",auth_type:"query",query_name:"api_key",allow_write:!1,notes:"\u7F8E\u8054\u50A8\u5723\u8DEF\u6613\u65AF FRED\u3002\u4F8B\uFF1AGET /fred/series/observations?series_id=FEDFUNDS&file_type=json"},{id:"binance",name:"Binance",protocol:"rest",base_url:"https://api.binance.com",auth_type:"hmac_sha256",header_name:"X-MBX-APIKEY",signature_param:"signature",allow_write:!1,notes:"\u5E01\u5B89\u63A5\u53E3\u3002\u884C\u60C5\u53EF\u533F\u540D GET /api/v3/ticker/24hr\uFF1B\u8D26\u6237\u81EA\u52A8 HMAC-SHA256 \u7B7E\u540D\u3002"},{id:"graphql",name:"GraphQL API",protocol:"graphql",base_url:"https://",auth_type:"bearer",allow_write:!1,notes:"\u901A\u7528 GraphQL \u7AEF\u70B9\u3002\u8C03\u7528\u65F6\u4F20 graphql_query \u4E0E graphql_variables\u3002"},{id:"jsonrpc",name:"JSON-RPC 2.0",protocol:"jsonrpc",base_url:"https://",auth_type:"none",allow_write:!1,notes:"\u901A\u7528 JSON-RPC 2.0 \u63A5\u53E3\u3002\u8C03\u7528\u65F6\u4F20 rpc_method \u4E0E rpc_params\u3002"},{id:"oauth2",name:"OAuth2 / \u4F01\u4E1A\u5E94\u7528",protocol:"rest",base_url:"https://",auth_type:"oauth2_client_credentials",token_url:"https://",allow_write:!1,notes:"\u81EA\u52A8\u5411 token_url \u6362\u53D6\u5E76\u7F13\u5B58 access_token\uFF0C\u517C\u5BB9\u6807\u51C6 OAuth2\u3001\u98DE\u4E66\u3001\u9489\u9489\u3001\u4F01\u4E1A\u5FAE\u4FE1\u7B49\u3002"}]),z={qwen:{id:"qwen",name:"\u5343\u95EE AI",preset:"qwen",protocol:"openai",base_url:"https://dashscope.aliyuncs.com/compatible-mode/v1",models:[{id:"text-embedding-v4",label:"text-embedding-v4"},{id:"text-embedding-v3",label:"text-embedding-v3"},{id:"text-embedding-v2",label:"text-embedding-v2"}]},siliconflow:{id:"siliconflow",name:"\u7845\u57FA\u6D41\u52A8",preset:"siliconflow",protocol:"openai",base_url:"https://api.siliconflow.cn/v1",models:[{id:"BAAI/bge-m3",label:"BGE-M3"},{id:"BAAI/bge-large-zh-v1.5",label:"BGE Large \u4E2D\u6587"},{id:"Qwen/Qwen3-Embedding-8B",label:"Qwen3 Embedding 8B"},{id:"Qwen/Qwen3-Embedding-4B",label:"Qwen3 Embedding 4B"}]},openrouter:{id:"openrouter",name:"OpenRouter",preset:"openrouter",protocol:"openai",base_url:"https://openrouter.ai/api/v1",models:[{id:"openai/text-embedding-3-small",label:"OpenAI Embedding 3 Small"},{id:"openai/text-embedding-3-large",label:"OpenAI Embedding 3 Large"},{id:"qwen/qwen3-embedding-8b",label:"Qwen3 Embedding 8B"}]}},y=R([{id:"deepseek",label:"DeepSeek \u5B98\u65B9 (Search / Fetch API)",requires_key:!0},{id:"bocha",label:"\u535A\u67E5 AI Search (v1/web-search)",requires_key:!0},{id:"tavily",label:"Tavily Search (/search & /extract)",requires_key:!0},{id:"serper",label:"Serper.dev Google (/search)",requires_key:!0},{id:"brave",label:"Brave Search (/res/v1/web/search)",requires_key:!0},{id:"exa",label:"Exa.ai \u8BED\u4E49\u641C\u7D22 (/search)",requires_key:!0},{id:"jina",label:"Jina Search & Reader (s.jina.ai)",requires_key:!1},{id:"searxng",label:"SearXNG \u5F00\u6E90\u81EA\u5EFA (/search?format=json)",requires_key:!1}]),D=R([{id:"deepseek",name:"DeepSeek \u5B98\u65B9",protocol:"deepseek",base_url:"https://api.deepseek.com",requires_key:!0,desc:"\u5B98\u65B9\u641C\u7D22\u4E0E\u8BFB\u9875\uFF0C\u53EF\u590D\u7528 DeepSeek \u5BC6\u94A5"},{id:"bocha",name:"\u535A\u67E5 AI Search",protocol:"bocha",base_url:"https://api.bochaai.com",requires_key:!0,desc:"\u4E2D\u6587\u8054\u7F51\u641C\u7D22\uFF0C\u56FD\u5185\u76F4\u8FDE"},{id:"tavily",name:"Tavily",protocol:"tavily",base_url:"https://api.tavily.com",requires_key:!0,desc:"AI \u641C\u7D22\u4E0E\u7F51\u9875\u6B63\u6587\u62BD\u53D6"},{id:"serper",name:"Serper (Google)",protocol:"serper",base_url:"https://google.serper.dev",requires_key:!0,desc:"Google \u641C\u7D22\u63A5\u53E3"},{id:"brave",name:"Brave Search",protocol:"brave",base_url:"https://api.search.brave.com",requires_key:!0,desc:"\u72EC\u7ACB\u7D22\u5F15\u641C\u7D22\u63A5\u53E3"},{id:"exa",name:"Exa.ai",protocol:"exa",base_url:"https://api.exa.ai",requires_key:!0,desc:"\u8BED\u4E49\u795E\u7ECF\u641C\u7D22"},{id:"jina",name:"Jina Search",protocol:"jina",base_url:"https://s.jina.ai",requires_key:!1,desc:"\u641C\u7D22\u4E0E Markdown \u8BFB\u9875\uFF08\u514D Key \u53EF\u7528\uFF09"},{id:"searxng",name:"SearXNG \u81EA\u5EFA",protocol:"searxng",base_url:"http://127.0.0.1:8080",requires_key:!1,desc:"\u5F00\u6E90\u81EA\u5EFA\u805A\u5408\u641C\u7D22\uFF08\u514D Key\uFF09"}]),I=R(""),L=R(""),U=R(""),j=R(""),we=R("ask"),de=R(""),xe=V(()=>[{key:"general",label:K("General","\u901A\u7528")},{key:"shortcuts",label:K("Shortcuts","\u5FEB\u6377\u952E")},{key:"llm",label:K("Providers","\u63D0\u4F9B\u5546")},{key:"models",label:K("Models","\u6A21\u578B")},{key:"embed",label:K("Embeddings","\u5411\u91CF\u5F15\u64CE")},{key:"search",label:K("Web Search","\u641C\u7D22\u5F15\u64CE")},{key:"api",label:K("External APIs","\u5916\u90E8 API")},{key:"news",label:K("Markets & News","\u884C\u60C5\u4E0E\u65B0\u95FB")},{key:"ocr",label:K("Documents & OCR","\u6587\u6863\u4E0E\u5BFC\u5165")},{key:"storage",label:K("Browser & Storage","\u6D4F\u89C8\u5668\u4E0E\u5B58\u50A8")},{key:"about",label:K("About","\u5173\u4E8E")}]),te=V(()=>[{label:K("AI Core","AI \u6838\u5FC3"),items:[{key:"providers",label:K("Providers & Keys","\u670D\u52A1\u5546\u4E0E\u5BC6\u94A5"),icon:Ba.provider},{key:"models",label:K("Default Models","\u9ED8\u8BA4\u6A21\u578B"),icon:Ba.sparkle},{key:"tools",label:K("Tools & Permissions","AI \u5DE5\u5177\u4E0E\u6743\u9650"),icon:Ba.globe}]},{label:K("Modules","\u4E1A\u52A1\u6A21\u5757"),items:[{key:"news",label:K("Markets & News","\u60C5\u62A5\u4E0E\u884C\u60C5"),icon:Ba.rss},{key:"ocr",label:K("Library & OCR","\u77E5\u8BC6\u5E93\u4E0E\u5BFC\u5165"),icon:Ba.library}]},{label:K("App & System","\u5E94\u7528\u4E0E\u7CFB\u7EDF"),items:[{key:"general",label:K("General & Appearance","\u5E38\u89C4\u4E0E\u5916\u89C2"),icon:Ba.manage},{key:"about",label:K("Storage & About","\u5B58\u50A8\u4E0E\u5173\u4E8E"),icon:Ba.info,badge:()=>We.has_update?K("Update","\u6709\u66F4\u65B0"):""}]}]),Oe=V(()=>({providers:{title:K("Providers & Keys","\u670D\u52A1\u5546\u4E0E\u5BC6\u94A5"),desc:K("Manage API keys and endpoints for chat, web search, and embeddings","\u7EDF\u4E00\u7BA1\u7406\u5BF9\u8BDD\u3001\u641C\u7D22\u4E0E\u5411\u91CF\u4E09\u7C7B\u6E20\u9053\u7684\u5BC6\u94A5\u548C\u63A5\u53E3\u5730\u5740"),keywords:"providers \u670D\u52A1\u5546 \u6E20\u9053 \u5BC6\u94A5 api key base url deepseek openai anthropic claude gemini \u5343\u95EE \u667A\u8C31 \u7845\u57FA\u6D41\u52A8 search \u641C\u7D22 \u8054\u7F51 \u535A\u67E5 bocha tavily serper google brave exa jina searxng embedding embeddings \u5411\u91CF \u8BED\u4E49 bge \u5411\u91CF\u5316"},llm:{title:K("Chat Providers","\u5BF9\u8BDD\u6E20\u9053"),desc:K("LLM endpoints, protocols, API keys, and channel models","\u5927\u6A21\u578B\u6E20\u9053\u3001\u534F\u8BAE\u3001\u5BC6\u94A5\u4E0E\u53EF\u7528\u6A21\u578B\u5217\u8868"),keywords:"providers \u63D0\u4F9B\u5546 \u6E20\u9053 \u5BF9\u8BDD \u5927\u6A21\u578B llm api key \u5BC6\u94A5 base url deepseek openai anthropic claude gemini \u5343\u95EE \u667A\u8C31 \u7845\u57FA\u6D41\u52A8 \u540C\u6B65\u6A21\u578B"},search_ch:{title:K("Search Providers","\u641C\u7D22\u6E20\u9053"),desc:K("Web search API channels and credentials","\u8054\u7F51\u641C\u7D22\u5F15\u64CE\u63A5\u53E3\u4E0E\u5BC6\u94A5"),keywords:"search \u641C\u7D22 \u5F15\u64CE \u6E20\u9053 \u8054\u7F51 web_search deepseek \u535A\u67E5 bocha tavily serper google brave exa jina searxng api key base url"},embed_ch:{title:K("Embedding Providers","\u5411\u91CF\u6E20\u9053"),desc:K("Semantic embedding channels, keys, and models","\u8BED\u4E49\u5411\u91CF\u6E20\u9053\u3001\u5BC6\u94A5\u4E0E\u6A21\u578B"),keywords:"embedding embeddings \u5411\u91CF \u6E20\u9053 \u8BED\u4E49 \u68C0\u7D22 bge \u5343\u95EE \u7845\u57FA\u6D41\u52A8 \u5411\u91CF\u5316 api key base url"},models:{title:K("Default Models","\u9ED8\u8BA4\u6A21\u578B"),desc:K("Assign models by role and configure reasoning and retrieval defaults","\u6309\u7528\u9014\u5206\u914D\u4E3B\u529B\u5BF9\u8BDD\u3001\u540E\u53F0\u5904\u7406\u3001\u9ED8\u8BA4\u641C\u7D22\u4E0E\u5411\u91CF\u5F15\u64CE"),keywords:"models \u9ED8\u8BA4 \u6A21\u578B \u5206\u5DE5 \u63A8\u7406 reasoning \u89C6\u89C9 vision \u601D\u8003 \u6DF1\u5EA6 effort \u6E29\u5EA6 temperature top_k \u53EC\u56DE \u5207\u7247 \u7FFB\u8BD1 \u62BD\u53D6 \u540E\u53F0 \u641C\u7D22\u5F15\u64CE \u5411\u91CF \u8BED\u4E49 \u542F\u7528"},tools:{title:K("Tools & Permissions","AI \u5DE5\u5177\u4E0E\u6743\u9650"),desc:K("Capability switches, follow-up behavior, and external API connectors","\u5BF9\u8BDD\u5DE5\u5177\u6743\u9650\u5F00\u5173\u3001\u8054\u7F51\u641C\u7D22\u5F00\u5173\u4E0E\u5916\u90E8 API \u8FDE\u63A5\u5668"),keywords:"tools \u5DE5\u5177 \u6743\u9650 permissions \u6D88\u606F \u961F\u5217 \u5F15\u5BFC \u6D4F\u89C8\u5668 powershell \u7EC8\u7AEF \u8054\u7F51 \u641C\u7D22 web_search web_fetch external api \u5916\u90E8 \u8FDE\u63A5\u5668 connector openapi swagger fred \u6C47\u7387 \u884C\u60C5 \u9274\u6743 bearer oauth2 hmac"},perms:{title:K("Tool Permissions","\u5DE5\u5177\u6743\u9650"),desc:K("Follow-up behavior, built-in tools, and web search toggle","\u540E\u7EED\u6D88\u606F\u884C\u4E3A\u3001\u5DE5\u5177\u5F00\u5173\u4E0E\u8054\u7F51\u641C\u7D22\u8BBE\u7F6E"),keywords:"tools \u5DE5\u5177 \u6743\u9650 permissions \u6D88\u606F \u961F\u5217 \u5F15\u5BFC \u6D4F\u89C8\u5668 powershell \u7EC8\u7AEF \u8054\u7F51 \u641C\u7D22 web_search web_fetch \u81EA\u52A8\u8BFB\u53D6\u94FE\u63A5 deepseek"},api:{title:K("External APIs","\u5916\u90E8 API"),desc:K("REST, GraphQL, and JSON-RPC connectors","\u5916\u90E8\u6570\u636E\u6E90\u8FDE\u63A5\u5668\u7BA1\u7406"),keywords:"external api \u5916\u90E8 \u8FDE\u63A5\u5668 connector openapi swagger fred \u6C47\u7387 \u884C\u60C5 \u9274\u6743 bearer oauth2 hmac"},news:{title:K("Markets & News","\u60C5\u62A5\u4E0E\u884C\u60C5"),desc:K("Market sources, proxy, news ingestion, RSS feeds, and glossary","\u884C\u60C5\u6E90\u3001\u4EE3\u7406\u3001\u60C5\u62A5\u6293\u53D6\u7B56\u7565\u3001RSS \u8BA2\u9605\u4E0E\u672F\u8BED\u8868"),keywords:"markets news \u884C\u60C5 \u65B0\u95FB rss opml \u7FFB\u8BD1 translate \u4EE3\u7406 proxy yahoo tushare \u60C5\u62A5 \u7EC8\u7AEF \u672F\u8BED\u8868 glossary rsshub dashboard \u770B\u677F \u6293\u53D6 \u7D22\u5F15"},news_market:{title:K("Markets & Proxy","\u884C\u60C5\u4E0E\u4EE3\u7406"),desc:K("Primary market data source and network proxy","\u884C\u60C5\u4E3B\u6E90\u4E0E\u7F51\u7EDC\u4EE3\u7406"),keywords:"markets \u884C\u60C5 \u6570\u636E\u6E90 \u4E3B\u6E90 \u4EE3\u7406 proxy yahoo tushare"},news_ingest:{title:K("News Ingestion","\u60C5\u62A5\u6293\u53D6"),desc:K("Terminal toggle, auto-translation, schedule, and index maintenance","\u60C5\u62A5\u7EC8\u7AEF\u5F00\u5173\u3001\u6293\u53D6\u9891\u7387\u3001RSSHub \u4E0E\u7D22\u5F15\u7EF4\u62A4"),keywords:"news \u60C5\u62A5 \u7EC8\u7AEF \u6293\u53D6 \u9891\u7387 \u81EA\u52A8\u7FFB\u8BD1 \u5B9E\u4F53\u62BD\u53D6 rsshub \u7D22\u5F15 \u91CD\u5EFA"},news_feeds:{title:K("RSS Feeds","RSS \u8BA2\u9605\u6E90"),desc:K("Manage RSS/Atom feeds and OPML import/export","\u7BA1\u7406 RSS/Atom \u8BA2\u9605\u6E90\u4E0E OPML \u5BFC\u5165\u5BFC\u51FA"),keywords:"rss atom opml \u8BA2\u9605\u6E90 \u9884\u8BBE\u6E90"},news_glossary:{title:K("Glossary","\u672F\u8BED\u8868"),desc:K("Standard translations for finance and logistics terms","\u8D22\u7ECF\u4E0E\u822A\u8FD0\u4E13\u6709\u672F\u8BED\u8BD1\u540D\u8868"),keywords:"glossary \u672F\u8BED\u8868 \u7FFB\u8BD1 \u8BD1\u540D"},ocr:{title:K("Library & OCR","\u77E5\u8BC6\u5E93\u4E0E\u5BFC\u5165"),desc:K("OCR parsing, batch import, source folder, and index maintenance","OCR \u8BC6\u522B\u3001\u6279\u91CF\u5BFC\u5165\u3001\u6587\u4EF6\u6E90\u76EE\u5F55\u4E0E\u7D22\u5F15\u7EF4\u62A4"),keywords:"documents ocr \u6587\u6863 \u6587\u5B57\u8BC6\u522B paddle token \u626B\u63CF\u4EF6 pdf \u6279\u91CF \u5BFC\u5165 batch concurrency \u5E76\u53D1 \u5FEB\u901F\u5143\u6570\u636E \u6587\u4EF6\u6E90 \u6587\u4EF6\u5939 \u7D22\u5F15 \u91CD\u5EFA \u6E05\u7A7A src_root"},general:{title:K("General & Appearance","\u5E38\u89C4\u4E0E\u5916\u89C2"),desc:K("Language, theme, layout, motion tempo, and keyboard shortcuts","\u754C\u9762\u8BED\u8A00\u3001\u6DF1\u6D45\u4E3B\u9898\u3001\u5E03\u5C40\u5BC6\u5EA6\u3001\u52A8\u6548\u4E0E\u5FEB\u6377\u952E"),keywords:"general \u901A\u7528 \u5E38\u89C4 language \u8BED\u8A00 english chinese \u82F1\u6587 \u4E2D\u6587 \u504F\u597D \u5916\u89C2 \u4E3B\u9898 \u6D45\u8272 \u6DF1\u8272 light dark \u6DA8\u8DCC \u914D\u8272 \u754C\u9762 \u5E03\u5C40 layout \u5BC6\u5EA6 \u9ED8\u8BA4 \u542F\u52A8 \u52A8\u6548 tempo shortcuts \u5FEB\u6377\u952E \u952E\u76D8 keyboard enter shift \u7F29\u653E \u5E73\u79FB \u62D6\u62FD"},appearance:{title:K("Appearance & Preferences","\u5916\u89C2\u4E0E\u504F\u597D"),desc:K("Language, theme, layout, and default landing view","\u754C\u9762\u8BED\u8A00\u3001\u6DF1\u6D45\u4E3B\u9898\u3001\u5E03\u5C40\u5BC6\u5EA6\u4E0E\u9ED8\u8BA4\u9996\u9875"),keywords:"general \u901A\u7528 \u5E38\u89C4 language \u8BED\u8A00 english chinese \u82F1\u6587 \u4E2D\u6587 \u504F\u597D \u5916\u89C2 \u4E3B\u9898 \u6D45\u8272 \u6DF1\u8272 light dark \u6DA8\u8DCC \u914D\u8272 \u754C\u9762 \u5E03\u5C40 layout \u5BC6\u5EA6 \u9ED8\u8BA4 \u542F\u52A8 \u52A8\u6548 tempo"},shortcuts:{title:K("Shortcuts","\u5FEB\u6377\u952E"),desc:K("Keyboard shortcuts across chat and workspace","\u5168\u5C40\u4E0E\u5BF9\u8BDD\u952E\u76D8\u5FEB\u6377\u952E"),keywords:"shortcuts \u5FEB\u6377\u952E \u952E\u76D8 keyboard enter shift \u7F29\u653E \u5E73\u79FB \u62D6\u62FD"},storage:{title:K("Browser & Storage","\u4E0B\u8F7D\u4E0E\u7F13\u5B58"),desc:K("Downloads, temp cleanup, and local cache","\u4E0B\u8F7D\u76EE\u5F55\u3001\u4E34\u65F6\u56DE\u6536\u4E0E\u7F13\u5B58"),keywords:"browser storage \u6D4F\u89C8\u5668 \u5B58\u50A8 \u7F13\u5B58 cache \u4E0B\u8F7D downloads \u4E34\u65F6\u6587\u4EF6 uploads \u622A\u56FE cookie \u767B\u5F55\u6001 \u6E05\u7406 \u7A7A\u95F4"},about:{title:K("Storage & About","\u5B58\u50A8\u4E0E\u5173\u4E8E"),desc:K("Software updates, local paths, downloads, and cache management","\u7248\u672C\u66F4\u65B0\u3001\u8FD0\u884C\u8DEF\u5F84\u3001\u6D4F\u89C8\u5668\u4E0B\u8F7D\u4E0E\u672C\u5730\u7F13\u5B58\u6E05\u7406"),keywords:"about \u5173\u4E8E \u7248\u672C version \u66F4\u65B0 update \u68C0\u67E5\u66F4\u65B0 \u5347\u7EA7 upgrade github release \u6570\u636E\u5E93 sqlite \u8DEF\u5F84 profile browser storage \u6D4F\u89C8\u5668 \u5B58\u50A8 \u7F13\u5B58 cache \u4E0B\u8F7D downloads \u4E34\u65F6\u6587\u4EF6 uploads \u622A\u56FE cookie \u767B\u5F55\u6001 \u6E05\u7406 \u7A7A\u95F4"}})),E=R("general"),$=R("llm"),ee=R("perms"),Ie=R("market"),Ue=R("appearance"),ze=R("about"),bt=$,$e=st({llmConn:!1,searchConn:!1,embedConn:!1,modelAdv:!1,searchAdv:!1,newsAdv:!1}),ft=R("");pt(I,()=>{ft.value=""});let dt=V(()=>{let c=$a.value&&$a.value.models||[],T=(ft.value||"").trim().toLowerCase();return T?c.filter(ce=>String(ce.id||"").toLowerCase().includes(T)||String(ce.label||"").toLowerCase().includes(T)):c}),mt=V(()=>Oe.value[E.value]||Oe.value.general);function yt(c){return c==="index"?{sec:"ocr"}:c==="appearance"?{sec:"general",generalTab:"appearance"}:c==="shortcuts"?{sec:"general",generalTab:"shortcuts"}:c==="llm"?{sec:"providers",providersTab:"llm"}:c==="search_ch"?{sec:"providers",providersTab:"search"}:c==="embed"||c==="embed_ch"?{sec:"providers",providersTab:"embed"}:c==="providers"?{sec:"providers"}:c==="models"?{sec:"models"}:c==="search"||c==="perms"?{sec:"tools",toolsTab:"perms"}:c==="api"?{sec:"tools",toolsTab:"api"}:c==="tools"?{sec:"tools"}:c==="news_market"?{sec:"news",newsTab:"market"}:c==="news_ingest"?{sec:"news",newsTab:"ingest"}:c==="news_feeds"?{sec:"news",newsTab:"feeds"}:c==="news_glossary"?{sec:"news",newsTab:"glossary"}:c==="news"?{sec:"news"}:c==="storage"?{sec:"about",aboutTab:"storage"}:c==="about"?{sec:"about",aboutTab:"about"}:{sec:c||"general"}}function Vt(c){c.providersTab&&($.value=c.providersTab),c.toolsTab&&(ee.value=c.toolsTab),c.newsTab&&(Ie.value=c.newsTab),c.generalTab&&(Ue.value=c.generalTab),c.aboutTab&&(ze.value=c.aboutTab)}function wt(c){!c||c===E.value||Ct(()=>requestAnimationFrame(()=>{let T=document.getElementById("oc-sec-"+c);T&&typeof T.scrollIntoView=="function"&&T.scrollIntoView({behavior:"smooth",block:"start"})}))}pt(E,c=>{let T=yt(c);if(Vt(T),T.sec!==c){E.value=T.sec,wt(c);return}T.sec==="about"&&(kr(),Nt()),(T.sec==="providers"||T.sec==="models")&&Tn(),T.sec==="news"&&(t.loadNewsFeeds(),t.loadNewsStatus())});function xt(c){let T=(de.value||"").trim().toLowerCase();if(!T)return E.value===c;let ce=Oe.value[c];return ce?ce.title.toLowerCase().includes(T)||ce.desc.toLowerCase().includes(T)||ce.keywords.toLowerCase().includes(T):!1}function ke(c){return(de.value||"").trim().toLowerCase()?xt(c):c==="llm"||c==="search_ch"||c==="embed_ch"?E.value==="providers":c==="models"?E.value==="models":c==="perms"||c==="api"?E.value==="tools":c==="news_market"||c==="news_ingest"||c==="news_feeds"||c==="news_glossary"?E.value==="news":c==="appearance"||c==="shortcuts"?E.value==="general":c==="about"||c==="storage"?E.value==="about":E.value===c}function ar(c){let T=yt(c);de.value="",Vt(T),E.value=T.sec,T.sec==="about"&&(kr(),Nt()),(T.sec==="providers"||T.sec==="models")&&Tn(),T.sec==="news"&&(t.loadNewsFeeds(),t.loadNewsStatus()),c!==T.sec&&wt(c)}function gr(){t.tab.value=we.value&&we.value!=="settings"?we.value:"ask"}function Pt(c){let T=String(c||"").split("::");T.length===2&&(e.provider_id=T[0],e.model=T[1])}let kt=st({uploads:{bytes:0,files:0,path:""},temp_logs:{bytes:0,files:0},downloads:{bytes:0,files:0,path:""},browser_cache:{bytes:0,profile_bytes:0,path:""},ocr_cache:{bytes:0,files:0,path:""},database:{bytes:0,path:""},active_download_dir:""}),_t=R(""),We=st({current_version:"0.1.0",install_mode:"",repo_url:"https://github.com/salverpan/Oxygen-FinAgent",stage:"idle",stage_message:"",has_update:!1,can_direct_update:!0,update_channel:"",latest_version:"",release_name:"",release_notes:"",release_url:"https://github.com/salverpan/Oxygen-FinAgent/releases",published_at:"",asset_name:"",asset_size:0,git_branch:"",git_commit:"",git_remote_commit:"",commits_behind:0,commits_ahead:0,incoming_commits:[],dirty_files:[],downloaded_bytes:0,total_bytes:0,percent:0,speed_bps:0,can_cancel:!1,last_checked_at:0,error:""}),ct=R(!1),Lt=0,ht=0,Rt=V(()=>ct.value||["checking","downloading","verifying","installing","restarting"].includes(We.stage)),jt=V(()=>{let c=We.install_mode;if(c==="installer")return K("Windows Installer","\u684C\u9762\u5B89\u88C5\u7248");if(c==="portable")return K("Portable Edition","\u7EFF\u8272\u4FBF\u643A\u7248");if(c==="git"){let T=We.git_branch||"master",ce=We.git_commit?`@${We.git_commit}`:"";return`${K("Git Source","\u6E90\u7801\u6A21\u5F0F")} \xB7 ${T}${ce}`}return c==="source"?K("Source Mode","\u6E90\u7801\u6A21\u5F0F"):""}),Lr=V(()=>{let c=Number(We.last_checked_at||0);if(!c)return"";try{return new Date(c*1e3).toLocaleString()}catch{return""}});function tr(c){if(!c||typeof c!="object")return;let T=Object.keys(We);for(let ce of T)c[ce]!==void 0&&(We[ce]=c[ce])}function mr(){Lt&&(clearInterval(Lt),Lt=0)}function Mr(){if(ht)return;let c=0;ht=setInterval(async()=>{if(c+=1,c>90){clearInterval(ht),ht=0;return}try{let T=await fetch("/api/update/status",{cache:"no-store"});if(T.ok){let ce=await T.json();ce&&ce.stage!=="restarting"&&(clearInterval(ht),ht=0,window.location.reload())}}catch{}},1500)}function rr(){Lt||(Lt=setInterval(async()=>{try{let c=await be.get("/api/update/status");c&&c.ok&&(tr(c),c.stage==="restarting"?(mr(),Mr()):["checking","downloading","verifying","installing"].includes(c.stage)||(mr(),c.stage==="error"&&c.error&&ne.error(c.error)))}catch{(We.stage==="installing"||We.stage==="restarting")&&(We.stage="restarting",We.stage_message=K("Restarting O2\u2026","\u6B63\u5728\u91CD\u542F O2\u2026"),mr(),Mr())}},450))}async function Nt(){try{let c=await be.get("/api/update/status");c&&c.ok&&(tr(c),["downloading","verifying","installing"].includes(c.stage)&&rr())}catch{}}async function vr(c){if(!ct.value){ct.value=!0,We.error="";try{let T=await be.post("/api/update/check",{});T&&T.ok?(tr(T),c||(T.stage==="error"?ne.error(T.error||K("Failed to check for updates","\u68C0\u67E5\u66F4\u65B0\u5931\u8D25")):T.has_update?ne.success(T.stage_message||K("New update available","\u53D1\u73B0\u65B0\u7248\u672C")):ne.success(T.stage_message||K("You are up to date","\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C")))):c||ne.error(T&&T.error||K("Failed to check for updates","\u68C0\u67E5\u66F4\u65B0\u5931\u8D25"))}catch(T){We.stage="error",We.error=String(T),c||ne.error(String(T))}finally{ct.value=!1}}}async function Ur(){try{let c=await be.post("/api/update/apply",{});if(!c||!c.ok){let T=c&&c.error||K("Failed to start update","\u542F\u52A8\u66F4\u65B0\u5931\u8D25");We.error=T,ne.error(T);return}tr(c),rr()}catch(c){We.stage="error",We.error=String(c),ne.error(String(c))}}async function pe(){try{let c=await be.post("/api/update/cancel",{});c&&c.ok&&tr(c),mr()}catch{}}function Ge(c){if(c)try{window.open(c,"_blank","noopener,noreferrer")}catch{}}function gt(c){let T=Number(c)||0;return T<1024?T+" B":T<1024*1024?(T/1024).toFixed(1)+" KB":T<1024*1024*1024?(T/(1024*1024)).toFixed(1)+" MB":(T/(1024*1024*1024)).toFixed(2)+" GB"}async function kr(){try{let c=await be.get("/api/cache/status");c&&c.ok&&(c.uploads&&Object.assign(kt.uploads,c.uploads),c.temp_logs&&Object.assign(kt.temp_logs,c.temp_logs),c.downloads&&Object.assign(kt.downloads,c.downloads),c.browser_cache&&Object.assign(kt.browser_cache,c.browser_cache),c.ocr_cache&&Object.assign(kt.ocr_cache,c.ocr_cache),c.database&&Object.assign(kt.database,c.database),kt.active_download_dir=c.active_download_dir||"")}catch{}}async function It(c,T){_t.value=c;try{let ce=await be.post("/api/cache/clear",{target:c});if(!ce||!ce.ok){ne.error(ce&&ce.error||"\u6E05\u7406\u5931\u8D25");return}ce.uploads&&Object.assign(kt.uploads,ce.uploads),ce.temp_logs&&Object.assign(kt.temp_logs,ce.temp_logs),ce.downloads&&Object.assign(kt.downloads,ce.downloads),ce.browser_cache&&Object.assign(kt.browser_cache,ce.browser_cache),ce.ocr_cache&&Object.assign(kt.ocr_cache,ce.ocr_cache);let ue=gt(ce.freed_bytes||0);ne.success(`\u5DF2\u6E05\u7406${T}\uFF08\u91CA\u653E ${ue}\uFF09`)}catch(ce){ne.error(String(ce))}finally{_t.value=""}}function Ut(c,T,ce){if(ce){fi({title:`\u786E\u8BA4\u6E05\u7406${T}\uFF1F`,content:"\u6E05\u7406\u540E\u5185\u7F6E\u6D4F\u89C8\u5668\u4E2D\u5DF2\u767B\u5F55\u7684\u7F51\u7AD9\u4F1A\u8BDD\u5C06\u88AB\u6CE8\u9500\uFF0C\u9700\u8981\u91CD\u65B0\u767B\u5F55\u3002",okText:"\u786E\u8BA4\u91CD\u7F6E",okType:"danger",cancelText:"\u53D6\u6D88",onOk:()=>It(c,T)});return}It(c,T)}async function ur(c){try{let T=await be.post("/api/cache/open",{kind:c});(!T||!T.ok)&&ne.error(T&&T.error||"\u6253\u5F00\u76EE\u5F55\u5931\u8D25")}catch(T){ne.error(String(T))}}pt(t.tab,(c,T)=>{T&&T!=="settings"&&(we.value=T),c==="settings"&&(kr(),Nt())}),pt(()=>e.browser_download_mode,()=>{ja&&setTimeout(kr,600)}),pt(E,c=>{if(c==="index"){E.value="ocr";return}t.pulseSettings(),(c==="storage"||c==="about")&&kr(),c==="about"&&Nt()});let br={},zr=st({x:6,y:6,w:0,h:36,on:!1});function fe(c,T){T?br[c]=T:delete br[c],et()}function Ae(){let c=br[E.value];if(!c||!c.parentElement)return;let T=c.parentElement.getBoundingClientRect(),ce=c.getBoundingClientRect();ce.width<1||(zr.x=ce.left-T.left,zr.y=ce.top-T.top,zr.w=ce.width,zr.h=ce.height,zr.on=!0)}function et(){Ct(()=>requestAnimationFrame(Ae))}let Ht=V(()=>({width:zr.w+"px",height:zr.h+"px",transform:"translate("+zr.x+"px, "+zr.y+"px)",opacity:zr.on?1:0}));pt([E,t.tab],et);function At(){let c={},T=st({x:0,y:0,w:0,h:0,on:!1});function ce(d){let b=c[d];if(!b||!b.parentElement)return;let W=b.getBoundingClientRect();if(W.width<1||W.height<1)return;let ye=(b.closest(".provider-list, .nav-switch")||b.parentElement).getBoundingClientRect();T.x=W.left-ye.left,T.y=W.top-ye.top,T.w=W.width,T.h=W.height,T.on=!0}function ue(d){Ct(()=>requestAnimationFrame(()=>ce(d)))}function Re(d,b){b?c[d]=b:delete c[d]}let ut=V(()=>({width:T.w+"px",height:T.h+"px",transform:"translate3d("+T.x+"px,"+T.y+"px,0)",opacity:T.on?1:0}));return{bind:Re,place:ce,schedule:ue,style:ut,hide(){T.on=!1}}}let _r=At(),Pe=At(),Qt=At();function Gr(c,T){_r.bind(c,T),T&&c===I.value&&_r.schedule(c)}function ir(c,T){Pe.bind(c,T),T&&c===L.value&&Pe.schedule(c)}function Br(c,T){Qt.bind(c,T),T&&c===j.value&&Qt.schedule(c)}let Ar=_r.style,Er=Pe.style,or=Qt.style;pt(I,c=>{c&&_r.schedule(c)}),pt(L,c=>{c&&Pe.schedule(c)}),pt(j,c=>{c?Qt.schedule(c):Qt.hide()});let Kr=0;function _a(){Kr||(Kr=requestAnimationFrame(()=>{Kr=0,Ae()}))}za(()=>{et(),window.addEventListener("resize",_a)}),qr(()=>{Kr&&cancelAnimationFrame(Kr),window.removeEventListener("resize",_a),mr(),ht&&(clearInterval(ht),ht=0)});let Pr=st({open:!1,kind:"custom",name:"",protocol:"openai",base_url:"",api_key:""}),Wr=st({open:!1,kind:"qwen",name:"",protocol:"openai",base_url:"",api_key:""}),Zt=st({open:!1,kind:"bocha",name:"",protocol:"bocha",base_url:"https://api.bochaai.com",api_key:""}),Xr=st({open:!1,id:"",label:"",target:"llm"}),Ke=st({open:!1,name:"",protocol:"rest",base_url:"",auth_type:"none",api_key:"",api_secret:"",auth_prefix:"Bearer",header_name:"X-Api-Key",query_name:"api_key",signature_param:"signature",signature_in:"query",signature_encoding:"hex",token_url:"",allow_write:!1,preferred:!1,category:"other",notes:"",endpoints:[]}),Nr=R(!1),sr=R(""),qa=R(!1),$a=V(()=>(e.providers||[]).find(c=>c.id===I.value)||null),Jr=V(()=>(e.embed_providers||[]).find(c=>c.id===L.value)||null),yn=V(()=>(e.search_providers||[]).find(c=>c.id===U.value)||null),Wa=V(()=>{let c=e.search_providers||[];return c.find(T=>T.id===e.search_provider_id)||c[0]||null}),sa=V(()=>(e.api_connectors||[]).find(c=>c.id===j.value)||null);pt(j,()=>{sr.value=""});let Ot=st({total:0,embedded:0,pending:0,job:!1,error:"",progress:{done:0,total:0}}),Na=V(()=>{let c=Ot.total||0,T=Ot.embedded||0;if(Ot.error)return Ot.error;if(Ot.job){let ce=Ot.progress||{};return`\u7D22\u5F15\u4E2D ${ce.done||0} / ${ce.total||c}`}return e.embed_use?c>0?`\u81EA\u52A8\u8FD0\u884C \xB7 ${T}/${c}`:"\u81EA\u52A8\u8FD0\u884C":"\u5DF2\u5173\u95ED"}),Ia=0,La=R(""),ja=!1,jr=0,dr=0;function Ir(){let c=K("Saved","\u5DF2\u4FDD\u5B58");La.value=c,clearTimeout(dr),dr=setTimeout(()=>{La.value===c&&(La.value="")},1600)}function ba(c,T,ce,ue){return T=T||{},(c||[]).map(Re=>{let ut={id:Re.id,name:Re.name,preset:Re.preset||"",protocol:Re.protocol,base_url:Re.base_url,url_custom:!!Re.url_custom,models:(Re.models||[]).map(d=>({id:d.id,label:d.label||d.id}))};return T[ce]===Re.id&&T.api_key&&(ut.api_key=T.api_key),T[ue]===Re.id&&(ut.clear_key=!0),ut})}function Da(c){return ba(e.providers,c,"keyId","clearId")}function ya(c){return ba(e.embed_providers,c,"embedKeyId","embedClearId")}function dn(c){return ba(e.search_providers,c,"searchKeyId","searchClearId")}function la(c){return c=c||{},(e.api_connectors||[]).map(T=>{let ce={id:T.id,name:T.name,protocol:T.protocol||"rest",base_url:T.base_url||"",auth_type:T.auth_type||"none",auth_prefix:T.auth_prefix||"Bearer",header_name:T.header_name||"X-Api-Key",secret_header_name:T.secret_header_name||"",query_name:T.query_name||"api_key",secret_query_name:T.secret_query_name||"",signature_param:T.signature_param||"signature",signature_in:T.signature_in||"query",signature_encoding:T.signature_encoding||"hex",token_url:T.token_url||"",default_headers:T.default_headers||{},default_query:T.default_query||{},allow_write:!!T.allow_write,preferred:!!T.preferred,category:T.category||v(T.name),notes:T.notes||"",endpoints:(T.endpoints||[]).map(ue=>({...ue}))};return c.apiKeyId===T.id&&c.api_key&&(ce.api_key=c.api_key),c.apiClearKeyId===T.id&&(ce.clear_key=!0),c.apiSecretId===T.id&&c.api_secret&&(ce.api_secret=c.api_secret),c.apiClearSecretId===T.id&&(ce.clear_secret=!0),ce})}async function Qa(){ja=!1;let c=await be.get("/api/config"),T=(c.providers||[]).map(d=>({...d,api_key:"",models:(d.models||[]).map(b=>({...b}))})),ce=(c.embed_providers||[]).map(d=>({...d,api_key:"",models:(d.models||[]).map(b=>({...b}))})),ue=(c.search_providers||[]).map(d=>({...d,api_key:""})),Re=(c.api_connectors||[]).map(d=>({...d,api_key:"",api_secret:"",preferred:!!d.preferred,category:d.category||v(d.name),endpoints:(d.endpoints||[]).map(b=>({...b}))}));c.protocols&&c.protocols.length&&(r.value=c.protocols),c.embed_protocols&&c.embed_protocols.length&&(a.value=c.embed_protocols),c.search_protocols&&c.search_protocols.length&&(y.value=c.search_protocols),c.search_presets&&c.search_presets.length&&(D.value=c.search_presets),c.api_protocols&&c.api_protocols.length&&(n.value=c.api_protocols),c.api_auth_types&&c.api_auth_types.length&&(o.value=c.api_auth_types),c.api_presets&&c.api_presets.length&&(_.value=c.api_presets),Object.assign(e,c),e.api_key="",e.paddle_token="",e.web_search_api_key="",e.providers=T,e.embed_providers=ce,e.search_providers=ue.length?ue:[{id:"deepseek",name:"DeepSeek \u5B98\u65B9",preset:"deepseek",protocol:"deepseek",base_url:c.web_search_base_url||"https://api.deepseek.com",url_custom:!1,api_key:"",api_key_set:!!c.web_search_api_key_set,requires_key:!0}],e.search_provider_id=c.search_provider_id||e.search_providers[0]&&e.search_providers[0].id||"deepseek",e.api_connectors=Re,e.embed_use=!!c.embed_use,e.embed_running=!!c.embed_running,e.shell=c.shell!==!1,e.browser=c.browser!==!1,e.api_call=c.api_call!==!1,e.web_search=c.web_search!==!1,e.web_search_mode=c.web_search_mode||"auto",e.web_search_read_url=c.web_search_read_url!==!1,e.web_search_count=Math.max(1,Math.min(20,Number(c.web_search_count)||8)),e.web_search_base_url=c.web_search_base_url||"",e.web_search_api_key_set=!!c.web_search_api_key_set,e.web_search_deepseek_ready=!!c.web_search_deepseek_ready,e.pdf_ocr_mode=c.pdf_ocr_mode||"smart",e.batch_concurrency=Math.max(1,Math.min(6,Number(c.batch_concurrency)||3)),e.batch_fast_meta=!!c.batch_fast_meta,e.browser_download_mode=c.browser_download_mode||"sandbox",e.auto_clean_temp=c.auto_clean_temp!==!1,e.auto_check_updates=c.auto_check_updates!==!1,e.app_version=c.app_version||"0.1.0",c.app_version&&(We.current_version=c.app_version),e.ui_density=!c.ui_density||c.ui_density==="topbar"?"default":c.ui_density,e.ui_theme=c.ui_theme==="dark"?"dark":"light",document.documentElement.dataset.theme=e.ui_theme,document.documentElement.classList.toggle("dark",e.ui_theme==="dark");let ut=io();ut?(e.ui_language=pi(ut,!0),c.ui_language!==ut&&be.post("/api/config",{ui_language:ut}).catch(()=>{})):c.ui_language==="en"||c.ui_language==="zh"?e.ui_language=pi(c.ui_language,!0):(e.ui_language="",pi(Ho(),!1)),e.default_tab=c.default_tab==="markets"?"dashboard":c.default_tab==="search"?"catalog":c.default_tab||"ask",e.followup_mode=c.followup_mode||"steer",e.news_enabled=!!c.news_enabled,e.news_auto_translate=c.news_auto_translate!==!1,e.news_refresh_minutes=c.news_refresh_minutes!=null?Number(c.news_refresh_minutes):15,e.news_llm_provider_id=c.news_llm_provider_id||"",e.news_llm_model=c.news_llm_model||"",e.news_rsshub_base=c.news_rsshub_base||"https://rsshub.app",e.news_glossary=Array.isArray(c.news_glossary)?c.news_glossary.map(d=>({...d})):[],e.dashboard_layout=c.dashboard_layout||null,e.market_proxy=c.market_proxy||"",e.market_source_mode=c.market_source_mode||"auto",e.detected_system_proxy=c.detected_system_proxy||"",e.news_enabled&&(t.tab.value==="news"||t.tab.value==="dashboard"||t.tab.value==="markets")&&t.activateTabData(t.tab.value),t.loadCustomWidgets(),e.temperature=c.temperature!=null?Number(c.temperature):.1,e.top_k=c.top_k!=null?Number(c.top_k):8,(!I.value||!T.some(d=>d.id===I.value))&&(I.value=e.provider_id||T[0]&&T[0].id||""),(!L.value||!ce.some(d=>d.id===L.value))&&(L.value=e.embed_provider_id||ce[0]&&ce[0].id||""),(!U.value||!(e.search_providers||[]).some(d=>d.id===U.value))&&(U.value=e.search_provider_id||(e.search_providers||[])[0]&&e.search_providers[0].id||""),(!j.value||!Re.some(d=>d.id===j.value))&&(j.value=Re[0]&&Re[0].id||""),await Ct(),ja=!0}async function Kt(c){if(!ja)return;La.value=K("Saving\u2026","\u4FDD\u5B58\u4E2D");let T={model:e.model,provider_id:e.provider_id,src_root:e.src_root,effort:e.effort,temperature:e.temperature,top_k:e.top_k,shell:!!e.shell,browser:!!e.browser,api_call:!!e.api_call,web_search:!!e.web_search,web_search_mode:e.web_search_mode||"auto",web_search_read_url:!!e.web_search_read_url,web_search_count:Number(e.web_search_count)||8,web_search_base_url:e.web_search_base_url||"",pdf_ocr_mode:e.pdf_ocr_mode||"smart",batch_concurrency:Number(e.batch_concurrency)||3,batch_fast_meta:!!e.batch_fast_meta,browser_download_mode:e.browser_download_mode||"sandbox",auto_clean_temp:!!e.auto_clean_temp,auto_check_updates:!!e.auto_check_updates,ui_density:!e.ui_density||e.ui_density==="topbar"?"default":e.ui_density,ui_theme:e.ui_theme==="dark"?"dark":"light",ui_language:e.ui_language==="zh"?"zh":e.ui_language==="en"?"en":io()||"",default_tab:e.default_tab||"ask",followup_mode:e.followup_mode||"steer",news_enabled:!!e.news_enabled,news_auto_translate:!!e.news_auto_translate,news_refresh_minutes:Number(e.news_refresh_minutes??15),news_llm_provider_id:e.news_llm_provider_id||"",news_llm_model:e.news_llm_model||"",news_rsshub_base:e.news_rsshub_base||"https://rsshub.app",news_glossary:(e.news_glossary||[]).map(ue=>({term:ue.term,zh:ue.zh,note:ue.note||""})),dashboard_layout:e.dashboard_layout||null,market_proxy:e.market_proxy||"",market_source_mode:e.market_source_mode||"auto",providers:Da(c),embed_provider_id:e.embed_provider_id,embed_model:e.embed_model,embed_use:!!e.embed_use,embed_providers:ya(c),search_provider_id:e.search_provider_id||"deepseek",search_providers:dn(c),api_connectors:la(c),...c&&c.paddle_token?{paddle_token:c.paddle_token}:{},...c&&c.clear_paddle?{clear_paddle:!0}:{},...c&&c.web_search_api_key?{web_search_api_key:c.web_search_api_key}:{},...c&&c.clear_web_search_key?{clear_web_search_key:!0}:{}},ce=await be.post("/api/config",T);if(c&&c.api_key&&c.keyId){let ue=e.providers.find(Re=>Re.id===c.keyId);ue&&(ue.api_key="",ue.api_key_set=!0)}if(c&&c.clearId){let ue=e.providers.find(Re=>Re.id===c.clearId);ue&&(ue.api_key="",ue.api_key_set=!1)}if(c&&c.api_key&&c.embedKeyId){let ue=(e.embed_providers||[]).find(Re=>Re.id===c.embedKeyId);ue&&(ue.api_key="",ue.api_key_set=!0)}if(c&&c.embedClearId){let ue=(e.embed_providers||[]).find(Re=>Re.id===c.embedClearId);ue&&(ue.api_key="",ue.api_key_set=!1)}if(c&&c.api_key&&c.searchKeyId){let ue=(e.search_providers||[]).find(Re=>Re.id===c.searchKeyId);ue&&(ue.api_key="",ue.api_key_set=!0)}if(c&&c.searchClearId){let ue=(e.search_providers||[]).find(Re=>Re.id===c.searchClearId);ue&&(ue.api_key="",ue.api_key_set=!1)}if(c&&c.api_key&&c.apiKeyId){let ue=(e.api_connectors||[]).find(Re=>Re.id===c.apiKeyId);ue&&(ue.api_key="",ue.api_key_set=!0,ue.has_key=!0)}if(c&&c.apiClearKeyId){let ue=(e.api_connectors||[]).find(Re=>Re.id===c.apiClearKeyId);ue&&(ue.api_key="",ue.api_key_set=!1,ue.has_key=!!ue.api_secret_set)}if(c&&c.api_secret&&c.apiSecretId){let ue=(e.api_connectors||[]).find(Re=>Re.id===c.apiSecretId);ue&&(ue.api_secret="",ue.api_secret_set=!0,ue.has_key=!0)}if(c&&c.apiClearSecretId){let ue=(e.api_connectors||[]).find(Re=>Re.id===c.apiClearSecretId);ue&&(ue.api_secret="",ue.api_secret_set=!1,ue.has_key=!!ue.api_key_set)}if(c&&c.paddle_token&&(e.paddle_token=""),c&&c.paddle_token){let ue=await be.get("/api/config");e.paddle_token_set=!!ue.paddle_token_set}c&&c.web_search_api_key&&(e.web_search_api_key="",e.web_search_api_key_set=!0),c&&c.clear_web_search_key&&(e.web_search_api_key="",e.web_search_api_key_set=!1),ce&&typeof ce.web_search_deepseek_ready=="boolean"&&(e.web_search_deepseek_ready=ce.web_search_deepseek_ready),e.api_key_set=(e.providers||[]).some(ue=>ue.api_key_set),t.loadStats(),Ir()}function pr(){ja&&(clearTimeout(jr),jr=setTimeout(()=>{Kt()},450))}pt(()=>[e.model,e.src_root,e.effort,e.provider_id,e.temperature,e.top_k,e.shell,e.browser,e.api_call,e.web_search,e.web_search_mode,e.web_search_read_url,e.web_search_count,e.web_search_base_url,e.pdf_ocr_mode,e.batch_concurrency,e.batch_fast_meta,e.browser_download_mode,e.auto_clean_temp,e.auto_check_updates,e.ui_density,e.ui_theme,e.ui_language,e.default_tab,e.followup_mode,e.news_enabled,e.news_auto_translate,e.news_refresh_minutes,e.news_llm_provider_id,e.news_llm_model,e.news_rsshub_base,e.market_proxy,e.market_source_mode,JSON.stringify(e.news_glossary||[]),(e.providers||[]).map(c=>[c.id,c.name,c.protocol,c.base_url,JSON.stringify(c.models)]),e.embed_use,e.embed_provider_id,e.embed_model,(e.embed_providers||[]).map(c=>[c.id,c.name,c.protocol,c.base_url,JSON.stringify(c.models)]),e.search_provider_id,(e.search_providers||[]).map(c=>[c.id,c.name,c.protocol,c.base_url]),(e.api_connectors||[]).map(c=>[c.id,c.name,c.protocol,c.base_url,c.auth_type,c.auth_prefix,c.header_name,c.query_name,c.signature_param,c.signature_in,c.signature_encoding,c.token_url,c.allow_write,c.preferred,c.category,c.notes,JSON.stringify(c.endpoints||[])])],pr);let Yr=V(()=>{let c=new Map;for(let ce of e.api_connectors||[]){let ue=ce.category||v(ce.name);c.has(ue)||c.set(ue,[]),c.get(ue).push(ce)}let T=[];for(let ce of l){let ue=c.get(ce.id);!ue||!ue.length||(ue.sort((Re,ut)=>+!!ut.preferred-+!!Re.preferred),T.push({id:ce.id,label:ce.label,items:ue}))}return T});function ca(c){if(!c)return"";let T=String(c.protocol||"rest").toUpperCase(),ce=c.auth_type==="none"?"\u514D\u8D39":c.api_key_set||c.api_secret_set?"\u5DF2\u914D\u5BC6\u94A5":"\u5F85\u914D\u5BC6\u94A5";return`${c.preferred?"\u4F18\u5148 \xB7 ":""}${T} \xB7 ${ce}${c.allow_write?" \xB7 \u53EF\u5199":""}`}function H(c){return c==="basic"?"HTTP Basic \u7528\u6237\u540D":c==="oauth2_client_credentials"?"Client ID / App ID":c==="cookie"?"Cookie \u5B57\u7B26\u4E32":"API Key / Token"}function J(c){return c==="basic"?"HTTP Basic \u5BC6\u7801":c==="oauth2_client_credentials"?"Client Secret / App Secret":c==="hmac_sha256"?"HMAC Secret":"\u8F85\u52A9\u5BC6\u94A5 (Secret)"}function ve(c){return["hmac_sha256","basic","oauth2_client_credentials"].includes(c)}function Ee(){Ke.name="",Ke.protocol="rest",Ke.base_url="",Ke.auth_type="none",Ke.api_key="",Ke.api_secret="",Ke.auth_prefix="Bearer",Ke.header_name="X-Api-Key",Ke.query_name="api_key",Ke.signature_param="signature",Ke.signature_in="query",Ke.signature_encoding="hex",Ke.token_url="",Ke.allow_write=!1,Ke.notes="",Ke.endpoints=[],Ke.open=!0}function je(c){c&&(Ke.name=c.id==="public"||c.id==="rest_bearer"?"":c.name||"",Ke.protocol=c.protocol||"rest",Ke.base_url=c.base_url&&c.base_url!=="https://"?c.base_url:"",Ke.auth_type=c.auth_type||"none",Ke.auth_prefix=c.auth_prefix||"Bearer",Ke.header_name=c.header_name||(c.auth_type==="hmac_sha256"?"X-MBX-APIKEY":"X-Api-Key"),Ke.query_name=c.query_name||"api_key",Ke.signature_param=c.signature_param||"signature",Ke.token_url=c.token_url&&c.token_url!=="https://"?c.token_url:"",Ke.allow_write=!!c.allow_write,Ke.notes=c.notes||"")}async function St(){let c=(Ke.name||"").trim(),T=(Ke.base_url||"").trim();if(!c||!T)return Promise.reject();let ce={id:"api_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6),name:c,protocol:Ke.protocol||"rest",base_url:T,auth_type:Ke.auth_type||"none",auth_prefix:Ke.auth_prefix||"Bearer",header_name:Ke.header_name||"X-Api-Key",secret_header_name:"",query_name:Ke.query_name||"api_key",secret_query_name:"",signature_param:Ke.signature_param||"signature",signature_in:Ke.signature_in||"query",signature_encoding:Ke.signature_encoding||"hex",token_url:Ke.token_url||"",default_headers:{},default_query:{},allow_write:!!Ke.allow_write,preferred:!1,category:v(c,T,Ke.notes,Ke.endpoints),notes:(Ke.notes||"").trim(),endpoints:(Ke.endpoints||[]).map(d=>({...d})),api_key:"",api_secret:"",api_key_set:!1,api_secret_set:!1,has_key:!1};e.api_connectors||(e.api_connectors=[]),e.api_connectors.push(ce),j.value=ce.id,Ke.open=!1;let ue=(Ke.api_key||"").trim(),Re=(Ke.api_secret||"").trim();Ke.api_key="",Ke.api_secret="";let ut={};ue&&(ut.apiKeyId=ce.id,ut.api_key=ue),Re&&(ut.apiSecretId=ce.id,ut.api_secret=Re),ue||Re?await Kt(ut):pr()}function lr(c){if(!c)return;let T=e.api_connectors||[],ce=T.findIndex(ut=>ut.id===c.id);if(ce<0)return;let ue=T[ce],Re=j.value;e.api_connectors=T.filter(ut=>ut.id!==c.id),j.value===c.id&&(j.value=e.api_connectors[0]&&e.api_connectors[0].id||""),pr(),nr({message:`\u5916\u90E8 API \u8FDE\u63A5\u300C${fr(ue.name||ue.id)}\u300D\u5DF2\u88AB\u5220\u9664`,onUndo(){let ut=(e.api_connectors||[]).slice();ut.some(d=>d.id===ue.id)||(ut.splice(Math.min(ce,ut.length),0,ue),e.api_connectors=ut),Re===ue.id&&(j.value=ue.id),pr()}})}function Hr(c,T){if(!c||!Array.isArray(c.endpoints)||T<0||T>=c.endpoints.length)return;let[ce]=c.endpoints.splice(T,1);pr();let ue=fr(ce&&(ce.name||ce.path||ce.url)||"\u7AEF\u70B9");nr({message:`API \u7AEF\u70B9\u300C${ue}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){Array.isArray(c.endpoints)||(c.endpoints=[]),c.endpoints.splice(Math.min(T,c.endpoints.length),0,ce),pr()}})}function ra(c){c&&c.api_key&&Kt({apiKeyId:c.id,api_key:c.api_key})}function Rr(c){c&&Kt({apiClearKeyId:c.id})}function Ca(c){c&&c.api_secret&&Kt({apiSecretId:c.id,api_secret:c.api_secret})}function X(c){c&&Kt({apiClearSecretId:c.id})}async function yr(c){if(c){Nr.value=!0,sr.value="\u6B63\u5728\u6D4B\u8BD5\u2026";try{let T=await be.post("/api/connectors/test",{id:c.id,name:c.name,protocol:c.protocol,base_url:c.base_url,auth_type:c.auth_type,auth_prefix:c.auth_prefix,header_name:c.header_name,query_name:c.query_name,signature_param:c.signature_param,signature_in:c.signature_in,signature_encoding:c.signature_encoding,token_url:c.token_url,api_key:c.api_key||"",api_secret:c.api_secret||""});T.status?(sr.value=`HTTP ${T.status} \xB7 ${T.elapsedMs||0}ms`,T.ok?ne.success(`\u8FDE\u63A5\u6B63\u5E38 (${sr.value})`):ne.warning(`\u63A5\u53E3\u5DF2\u54CD\u5E94 (${sr.value})`)):(sr.value=T.error||"\u8FDE\u63A5\u5931\u8D25",ne.error(sr.value))}catch(T){sr.value=String(T),ne.error(sr.value)}finally{Nr.value=!1}}}async function aa(c){if(!c||!(c.base_url||"").trim()){ne.warning("\u8BF7\u5148\u586B\u5165 Base URL \u6216 OpenAPI \u6587\u6863\u5730\u5740");return}qa.value=!0;try{let T=await be.post("/api/connectors/discover",{url:c.base_url});if(!T.ok){ne.error(T.error||"\u89E3\u6790 OpenAPI \u5931\u8D25");return}T.base_url&&(c.base_url=T.base_url),!c.name&&T.name&&(c.name=T.name),T.auth_type&&c.auth_type==="none"&&(c.auth_type=T.auth_type),T.header_name&&(c.header_name=T.header_name),T.query_name&&(c.query_name=T.query_name),T.token_url&&(c.token_url=T.token_url),T.notes&&(c.notes=c.notes?c.notes+`
`+T.notes:T.notes),Array.isArray(T.endpoints)&&T.endpoints.length&&(c.endpoints=T.endpoints),(!c.category||c.category==="other")&&(c.category=T.category||v(c.name,c.base_url,c.notes,c.endpoints)),ne.success(`\u5DF2\u89E3\u6790 ${T.endpoints?T.endpoints.length:0} \u4E2A\u7AEF\u70B9\u5E76\u81EA\u52A8\u5F52\u7C7B`),pr()}catch(T){ne.error(String(T))}finally{qa.value=!1}}async function Cr(){let c=(Ke.base_url||"").trim();if(!c){ne.warning("\u8BF7\u5148\u586B\u5165 OpenAPI JSON \u5730\u5740\u6216 API \u6839\u5730\u5740");return}qa.value=!0;try{let T=await be.post("/api/connectors/discover",{url:c});if(!T.ok){ne.error(T.error||"\u89E3\u6790 OpenAPI \u5931\u8D25");return}!Ke.name&&T.name&&(Ke.name=T.name),T.base_url&&(Ke.base_url=T.base_url),T.auth_type&&(Ke.auth_type=T.auth_type),T.header_name&&(Ke.header_name=T.header_name),T.query_name&&(Ke.query_name=T.query_name),T.token_url&&(Ke.token_url=T.token_url),T.notes&&(Ke.notes=T.notes),Array.isArray(T.endpoints)&&(Ke.endpoints=T.endpoints),ne.success(`\u5DF2\u89E3\u6790 ${T.endpoints?T.endpoints.length:0} \u4E2A\u7AEF\u70B9`)}catch(T){ne.error(String(T))}finally{qa.value=!1}}function Qr(){e.api_key&&Kt({api_key:e.api_key})}function wa(c){c&&c.api_key&&Kt({keyId:c.id,api_key:c.api_key})}function Ta(c){c&&Kt({clearId:c.id})}function Zr(c){let T=c&&c.protocol||"openai";return T==="anthropic"?"https://api.anthropic.com":T==="gemini"?"https://generativelanguage.googleapis.com/v1beta/openai":"https://api.example.com/v1"}function Fa(){Pr.kind="custom",Pr.name="",Pr.protocol="openai",Pr.base_url="",Pr.api_key="",Pr.open=!0}function nn(c){I.value=c.id,Pr.open=!1;let T=(Pr.api_key||"").trim();Pr.api_key="",T?Kt({keyId:c.id,api_key:T}):pr()}function An(){let c=Pr.kind;if(c==="deepseek"||c==="opencode"||c==="opencode-go"){let ue=c==="opencode"?"opencode-go":c,Re=e.providers.find(b=>b.preset===ue||ue==="opencode-go"&&b.preset==="opencode");if(Re){nn(Re);return}let d={...ue==="deepseek"?{id:"deepseek",name:"DeepSeek",preset:"deepseek",protocol:"openai",base_url:"https://api.deepseek.com",models:[{id:"deepseek-flash",label:"DeepSeek Flash"},{id:"deepseek-v4-pro",label:"DeepSeek V4 Pro"}]}:{id:"opencode",name:"OpenCode Go",preset:"opencode-go",protocol:"openai",base_url:"https://opencode.ai/inference/go/openai/v1",models:[]},api_key:"",api_key_set:!1,url_custom:!1};e.providers.some(b=>b.id===d.id)&&(d.id=d.id+"-"+Date.now().toString(16).slice(-4)),e.providers.push(d),nn(d);return}let T=(Pr.name||"").trim();if(!T)return Promise.reject();let ce={id:"p-"+Date.now().toString(16),name:T,preset:"",protocol:Pr.protocol||"openai",base_url:(Pr.base_url||"").trim(),api_key:"",api_key_set:!1,url_custom:!0,models:[]};e.providers.push(ce),nn(ce)}function wn(c){if(!c)return;let T=e.providers||[],ce=T.findIndex(d=>d.id===c.id);if(ce<0)return;let ue=T[ce],Re=I.value,ut=e.provider_id;e.providers=T.filter(d=>d.id!==c.id),I.value===c.id&&(I.value=e.providers[0]&&e.providers[0].id||""),e.provider_id===c.id&&(e.provider_id=e.providers[0]&&e.providers[0].id||""),pr(),nr({message:`\u6A21\u578B\u6E20\u9053\u300C${fr(ue.name||ue.id)}\u300D\u5DF2\u88AB\u5220\u9664`,onUndo(){let d=(e.providers||[]).slice();d.some(b=>b.id===ue.id)||(d.splice(Math.min(ce,d.length),0,ue),e.providers=d),Re===ue.id&&(I.value=ue.id),ut===ue.id&&(e.provider_id=ue.id),pr()}})}function $n(){Xr.target="llm",Xr.id="",Xr.label="",Xr.open=!0}function x(){let c=Xr.target==="embed"?Jr.value:$a.value,T=(Xr.id||"").trim();if(!c||!T)return Promise.reject();if((c.models||[]).some(ce=>ce.id===T))return ne.warning("\u8BE5\u6A21\u578B\u5DF2\u5728\u5217\u8868\u4E2D"),Promise.reject();c.models||(c.models=[]),c.models.push({id:T,label:(Xr.label||"").trim()||T}),Xr.target==="embed"&&(e.embed_provider_id=c.id,e.embed_model||(e.embed_model=T)),Xr.open=!1,pr()}function B(c,T){if(!c)return;let ce=c.models||[],ue=ce.findIndex(ut=>ut.id===T);if(ue<0)return;let Re=ce[ue];c.models=ce.filter(ut=>ut.id!==T),pr(),nr({message:`\u6A21\u578B\u300C${fr(Re.label||Re.id)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let ut=(c.models||[]).slice();ut.some(d=>d.id===Re.id)||(ut.splice(Math.min(ue,ut.length),0,Re),c.models=ut),pr()}})}async function G(c){if(c)try{let T=await be.post("/api/models/sync",{provider_id:c.id});if(!T.ok){ne.error(T.error||"\u540C\u6B65\u5931\u8D25");return}c.models=T.models||c.models,ne.success(T.added?`\u5DF2\u52A0\u5165 ${T.added} \u4E2A\u6A21\u578B`:"\u5DF2\u662F\u6700\u65B0"),t.loadModels(!0)}catch(T){ne.error(String(T))}}function se(c){return(c&&c.protocol||"openai")==="dashscope"?"https://dashscope.aliyuncs.com/api/v1":"https://api.example.com/v1"}function Q(c){if(!c)return;L.value=c.id,e.embed_provider_id=c.id;let T=c.models||[];T.length&&!T.some(ce=>ce.id===e.embed_model)&&(e.embed_model=T[0].id)}function Qe(c){c&&c.api_key&&Kt({embedKeyId:c.id,api_key:c.api_key})}function Fe(c){c&&Kt({embedClearId:c.id})}function qt(){Wr.kind="qwen",Wr.name="",Wr.protocol="openai",Wr.base_url="",Wr.api_key="",Wr.open=!0}function vt(c){Q(c),Wr.open=!1;let T=(Wr.api_key||"").trim();Wr.api_key="",T?Kt({embedKeyId:c.id,api_key:T}):pr()}function cr(){let c=Wr.kind;if(c!=="custom"){let ue=(e.embed_providers||[]).find(d=>d.preset===c||d.id===c);if(ue){vt(ue);return}let Re=z[c];if(!Re)return Promise.reject();let ut={...Re,models:(Re.models||[]).map(d=>({...d})),api_key:"",api_key_set:!1,url_custom:!1};(e.embed_providers||[]).some(d=>d.id===ut.id)&&(ut.id=ut.id+"-"+Date.now().toString(16).slice(-4)),e.embed_providers.push(ut),vt(ut);return}let T=(Wr.name||"").trim();if(!T)return Promise.reject();let ce={id:"e-"+Date.now().toString(16),name:T,preset:"",protocol:Wr.protocol||"openai",base_url:(Wr.base_url||"").trim(),api_key:"",api_key_set:!1,url_custom:!0,models:[]};e.embed_providers.push(ce),vt(ce)}function Sa(c){if(!c)return;let T=e.embed_providers||[],ce=T.findIndex(b=>b.id===c.id);if(ce<0)return;let ue=T[ce],Re=L.value,ut=e.embed_provider_id,d=e.embed_model;if(e.embed_providers=T.filter(b=>b.id!==c.id),L.value===c.id){let b=e.embed_providers[0];L.value=b&&b.id||""}if(e.embed_provider_id===c.id){let b=e.embed_providers[0];e.embed_provider_id=b&&b.id||"",e.embed_model=b&&b.models&&b.models[0]&&b.models[0].id||""}pr(),nr({message:`\u5411\u91CF\u6E20\u9053\u300C${fr(ue.name||ue.id)}\u300D\u5DF2\u88AB\u5220\u9664`,onUndo(){let b=(e.embed_providers||[]).slice();b.some(W=>W.id===ue.id)||(b.splice(Math.min(ce,b.length),0,ue),e.embed_providers=b),Re===ue.id&&(L.value=ue.id),ut===ue.id&&(e.embed_provider_id=ue.id,e.embed_model=d),pr()}})}function Va(){Xr.target="embed",Xr.id="",Xr.label="",Xr.open=!0}function Cn(c,T){if(!c)return;let ce=c.models||[],ue=ce.findIndex(d=>d.id===T);if(ue<0)return;let Re=ce[ue],ut=e.embed_model;c.models=ce.filter(d=>d.id!==T),e.embed_model===T&&(e.embed_model=c.models[0]&&c.models[0].id||""),pr(),nr({message:`\u5411\u91CF\u6A21\u578B\u300C${fr(Re.label||Re.id)}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let d=(c.models||[]).slice();d.some(b=>b.id===Re.id)||(d.splice(Math.min(ue,d.length),0,Re),c.models=d),ut===Re.id&&(e.embed_model=Re.id),pr()}})}async function Ii(c){if(c)try{let T=await be.post("/api/embed/models/sync",{provider_id:c.id});if(!T.ok){ne.error(T.error||"\u540C\u6B65\u5931\u8D25");return}c.models=T.models||c.models,(c.models||[]).length&&!(c.models||[]).some(ce=>ce.id===e.embed_model)&&(e.embed_model=c.models[0].id),ne.success(T.added?`\u5DF2\u52A0\u5165 ${T.added} \u4E2A\u6A21\u578B`:"\u5DF2\u662F\u6700\u65B0")}catch(T){ne.error(String(T))}}async function Tn(){try{let c=await be.get("/api/embed/status");Ot.total=c.total||0,Ot.embedded=c.embedded||0,Ot.pending=c.pending||0,Ot.job=!!c.job,Ot.error=c.error||"",Ot.progress=c.progress||{done:0,total:0},e.embed_running=!!c.running}catch{}}let Ma=!1;function on(){clearInterval(Ia),t.tab.value==="settings"&&((E.value==="providers"||E.value==="models"||e.embed_running)&&Tn(),e.embed_running&&(Ia=setInterval(async()=>{if(!(Ma||typeof document<"u"&&document.hidden)){Ma=!0;try{await Tn()}finally{Ma=!1}}},2e3)))}async function Wn(){await Kt();let c=await be.post("/api/embed/start",{});if(!c.ok){ne.error(c.error||"\u65E0\u6CD5\u542F\u52A8");return}e.embed_running=!0,Object.assign(Ot,{total:c.total||0,embedded:c.embedded||0,pending:c.pending||0,job:!!c.job,error:c.error||"",progress:c.progress||{done:0,total:0}}),on()}async function ai(){let c=await be.post("/api/embed/stop",{});if(!c.ok){ne.error(c.error||"\u65E0\u6CD5\u505C\u6B62");return}e.embed_running=!1,Ot.job=!1,Ot.error=c.error||"",on()}function h(c){c?Wn():ai()}pt([t.tab,E,()=>e.embed_running],on),qr(()=>{clearInterval(Ia)});function S(){e.paddle_token&&Kt({paddle_token:e.paddle_token})}async function M(){await be.post("/api/config",{clear_key:!0}),e.api_key_set=!1,e.api_key="",ne.success("\u5BC6\u94A5\u5DF2\u6E05\u9664"),t.loadStats()}async function P(){await be.post("/api/config",{clear_paddle:!0}),e.paddle_token_set=!1,e.paddle_token="",ne.success("PaddleOCR Token \u5DF2\u6E05\u9664")}function Z(c){let T=(y.value||[]).find(ce=>ce.id===c);return T&&T.label||c||"deepseek"}function me(c){let T=(y.value||[]).find(ce=>ce.id===c);return T?T.requires_key!==!1:!0}function Se(c){let T=c&&c.protocol||"deepseek",ce=(D.value||[]).find(ue=>ue.protocol===T||ue.id===T);return ce&&ce.base_url||"https://api.deepseek.com"}function Be(c){if(!c)return"";let T=(D.value||[]).find(ce=>ce.id===c.preset||ce.protocol===c.protocol);return T&&T.desc||"\u81EA\u5B9A\u4E49\u591A\u534F\u8BAE\u641C\u7D22\u5F15\u64CE\u6E20\u9053"}function Ye(c){c&&(U.value=c.id)}function it(c,T){if(!c)return;let ce=(D.value||[]).find(ue=>ue.protocol===T||ue.id===T);ce&&!c.url_custom&&(c.base_url=ce.base_url),c.requires_key=me(T)}async function ua(c){if(!c)return;let T=(c.api_key||"").trim();T&&await Kt({searchKeyId:c.id,api_key:T})}async function xn(c){c&&await Kt({searchClearId:c.id})}function sn(){let c=new Set((e.search_providers||[]).map(ce=>ce.preset||ce.protocol)),T=(D.value||[]).find(ce=>!c.has(ce.id))||(D.value||[])[0];Zt.kind=T&&T.id||"custom",Zt.name="",Zt.protocol=T&&T.protocol||"bocha",Zt.base_url=T&&T.base_url||"",Zt.api_key="",Zt.open=!0}function kn(c){if(c==="custom"){Zt.protocol="searxng",Zt.base_url="";return}let T=(D.value||[]).find(ce=>ce.id===c);T&&(Zt.protocol=T.protocol,Zt.base_url=T.base_url)}function jn(){let c=Zt.kind,T=(Zt.api_key||"").trim(),ce=null;if(c!=="custom"){let ue=(D.value||[]).find(d=>d.id===c);if(!ue)return Promise.reject();let Re=(e.search_providers||[]).find(d=>d.preset===c||d.id===c);if(Re){(Zt.base_url||"").trim()&&(Re.base_url=Zt.base_url.trim()),U.value=Re.id,Zt.open=!1,Zt.api_key="",T?Kt({searchKeyId:Re.id,api_key:T}):pr();return}let ut=ue.id;(e.search_providers||[]).some(d=>d.id===ut)&&(ut=ut+"-"+Date.now().toString(16).slice(-4)),ce={id:ut,name:ue.name,preset:ue.id,protocol:ue.protocol,base_url:(Zt.base_url||"").trim()||ue.base_url,url_custom:!!(Zt.base_url&&Zt.base_url.trim()!==ue.base_url),api_key:"",api_key_set:!1,requires_key:ue.requires_key!==!1}}else{let ue=(Zt.name||"").trim();if(!ue)return Promise.reject();let Re=Zt.protocol||"searxng";ce={id:"s-"+Date.now().toString(16),name:ue,preset:"",protocol:Re,base_url:(Zt.base_url||"").trim()||Se({protocol:Re}),url_custom:!0,api_key:"",api_key_set:!1,requires_key:me(Re)}}e.search_providers.push(ce),U.value=ce.id,Zt.open=!1,Zt.api_key="",T?Kt({searchKeyId:ce.id,api_key:T}):pr()}function ni(c){if(!c||(e.search_providers||[]).length<=1)return;let T=e.search_providers||[],ce=T.findIndex(b=>b.id===c.id);if(ce<0)return;let ue=T[ce],Re=U.value,ut=e.search_provider_id;e.search_providers=T.filter(b=>b.id!==c.id);let d=e.search_providers[0];U.value===c.id&&(U.value=d&&d.id||""),e.search_provider_id===c.id&&(e.search_provider_id=d&&d.id||""),pr(),nr({message:`\u641C\u7D22\u5F15\u64CE\u300C${fr(ue.name||ue.id)}\u300D\u5DF2\u88AB\u5220\u9664`,onUndo(){let b=(e.search_providers||[]).slice();b.some(W=>W.id===ue.id)||(b.splice(Math.min(ce,b.length),0,ue),e.search_providers=b),Re===ue.id&&(U.value=ue.id),ut===ue.id&&(e.search_provider_id=ue.id),pr()}})}return Object.assign(t,{cfg:e,lastAppTab:we,loadConfig:Qa,searchProtocolRequiresKey:me,activeSearchProvider:Wa,persistConfig:Kt,currentSearchProvider:yn,saveSearchKey:ua,settingsSection:E,addProvider:Pr,addEmbedProvider:Wr,addModel:Xr,settingsApiId:j,protocols:r,searchProtocols:y,searchPresets:D,settingsSearchPid:U,addSearchProvider:Zt,searchProtocolLabel:Z,searchUrlPlaceholder:Se,searchChannelDesc:Be,selectSearchChannel:Ye,onSearchProtocolChange:it,clearSearchKey:xn,openAddSearchProvider:sn,onAddSearchKindChange:kn,confirmAddSearchProvider:jn,removeSearchProvider:ni,settingsPid:I,settingsEmbedPid:L,settingsPrimary:xe,settingsPillStyle:Ht,bindSettingsNav:fe,settingsSearch:de,settingsProvidersTab:$,settingsModelsTab:bt,settingsToolsTab:ee,settingsNewsTab:Ie,settingsGeneralTab:Ue,settingsAboutTab:ze,settingsFold:$e,providerModelFilter:ft,filteredCurrentProviderModels:dt,ocSettingsGroups:te,ocActiveMeta:mt,isNavMatched:xt,showSettingsSec:ke,selectSettingsNav:ar,exitSettings:gr,onSettingsModelPick:Pt,cacheReport:kt,cacheClearing:_t,formatBytes:gt,loadCacheStatus:kr,clearCacheTarget:Ut,openCacheDir:ur,updateState:We,updateChecking:ct,updateBusy:Rt,updateModeLabel:jt,updateCheckedTimeText:Lr,loadUpdateStatus:Nt,checkForUpdates:vr,applyAppUpdate:Ur,cancelAppUpdate:pe,openExternalUrl:Ge,llmPillStyle:Ar,embedPillStyle:Er,apiPillStyle:or,bindLlmProvider:Gr,bindEmbedProvider:ir,bindApiConnector:Br,currentProvider:$a,currentEmbedProvider:Jr,currentApiConnector:sa,addApiConnector:Ke,urlPlaceholder:Zr,embedUrlPlaceholder:se,embedProtocols:a,embedStatusText:Na,apiProtocols:n,apiAuthTypes:o,apiCategories:l,apiConnectorGroups:Yr,apiPresets:_,apiTesting:Nr,apiTestHint:sr,apiDiscovering:qa,apiConnectorStateText:ca,apiKeyLabel:H,apiSecretLabel:J,needsApiSecret:ve,openAddApiConnector:Ee,applyApiPreset:je,confirmAddApiConnector:St,removeApiConnector:lr,removeApiEndpoint:Hr,saveApiConnectorKey:ra,clearApiConnectorKey:Rr,saveApiConnectorSecret:Ca,clearApiConnectorSecret:X,testApiConnector:yr,discoverIntoConnector:aa,discoverIntoModal:Cr,openAddProvider:Fa,confirmAddProvider:An,removeProvider:wn,saveProviderKey:wa,clearProviderKey:Ta,openAddModel:$n,confirmAddModel:x,removeProviderModel:B,syncProviderModels:G,selectEmbedChannel:Q,openAddEmbedProvider:qt,confirmAddEmbedProvider:cr,removeEmbedProvider:Sa,saveEmbedKey:Qe,clearEmbedKey:Fe,openAddEmbedModel:Va,removeEmbedModel:Cn,syncEmbedModels:Ii,startEmbed:Wn,stopEmbed:ai,toggleEmbedRun:h,cfgSaveHint:La,saveApiKey:Qr,savePaddle:S,clearKey:M,clearPaddle:P})}function yl(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var Ci=yl();function Hu(t){Ci=t}var go={exec:()=>null};function Dr(t,e=""){let r=typeof t=="string"?t:t.source,a={replace:(n,o)=>{let l=typeof o=="string"?o:o.source;return l=l.replace(Ka.caret,"$1"),r=r.replace(n,l),a},getRegex:()=>new RegExp(r,e)};return a}var Ka={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:t=>new RegExp(`^ {0,${Math.min(3,t-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:t=>new RegExp(`^ {0,${Math.min(3,t-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:t=>new RegExp(`^ {0,${Math.min(3,t-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:t=>new RegExp(`^ {0,${Math.min(3,t-1)}}#`),htmlBeginRegex:t=>new RegExp(`^ {0,${Math.min(3,t-1)}}<(?:[a-z].*>|!--)`,"i")},gh=/^(?:[ \t]*(?:\n|$))+/,vh=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,bh=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,vo=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,yh=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,wl=/(?:[*+-]|\d{1,9}[.)])/,qu=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,$u=Dr(qu).replace(/bull/g,wl).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),wh=Dr(qu).replace(/bull/g,wl).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),xl=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,xh=/^[^\n]+/,kl=/(?!\s*\])(?:\\.|[^\[\]\\])+/,kh=Dr(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",kl).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),_h=Dr(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,wl).getRegex(),Xo="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",_l=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Sh=Dr("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",_l).replace("tag",Xo).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Wu=Dr(xl).replace("hr",vo).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Xo).getRegex(),Mh=Dr(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",Wu).getRegex(),Sl={blockquote:Mh,code:vh,def:kh,fences:bh,heading:yh,hr:vo,html:Sh,lheading:$u,list:_h,newline:gh,paragraph:Wu,table:go,text:xh},Pu=Dr("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",vo).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Xo).getRegex(),Ah={...Sl,lheading:wh,table:Pu,paragraph:Dr(xl).replace("hr",vo).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",Pu).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Xo).getRegex()},Ch={...Sl,html:Dr(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",_l).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:go,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:Dr(xl).replace("hr",vo).replace("heading",` *#{1,6} *[^
]`).replace("lheading",$u).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Th=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,zh=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,ju=/^( {2,}|\\)\n(?!\s*$)/,Bh=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Jo=/[\p{P}\p{S}]/u,Ml=/[\s\p{P}\p{S}]/u,Fu=/[^\s\p{P}\p{S}]/u,Nh=Dr(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Ml).getRegex(),Vu=/(?!~)[\p{P}\p{S}]/u,Ih=/(?!~)[\s\p{P}\p{S}]/u,Dh=/(?:[^\s\p{P}\p{S}]|~)/u,Ph=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,Uu=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,Eh=Dr(Uu,"u").replace(/punct/g,Jo).getRegex(),Rh=Dr(Uu,"u").replace(/punct/g,Vu).getRegex(),Gu="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Oh=Dr(Gu,"gu").replace(/notPunctSpace/g,Fu).replace(/punctSpace/g,Ml).replace(/punct/g,Jo).getRegex(),Lh=Dr(Gu,"gu").replace(/notPunctSpace/g,Dh).replace(/punctSpace/g,Ih).replace(/punct/g,Vu).getRegex(),Hh=Dr("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,Fu).replace(/punctSpace/g,Ml).replace(/punct/g,Jo).getRegex(),qh=Dr(/\\(punct)/,"gu").replace(/punct/g,Jo).getRegex(),$h=Dr(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Wh=Dr(_l).replace("(?:-->|$)","-->").getRegex(),jh=Dr("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Wh).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Go=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,Fh=Dr(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",Go).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),Ku=Dr(/^!?\[(label)\]\[(ref)\]/).replace("label",Go).replace("ref",kl).getRegex(),Yu=Dr(/^!?\[(ref)\](?:\[\])?/).replace("ref",kl).getRegex(),Vh=Dr("reflink|nolink(?!\\()","g").replace("reflink",Ku).replace("nolink",Yu).getRegex(),Al={_backpedal:go,anyPunctuation:qh,autolink:$h,blockSkip:Ph,br:ju,code:zh,del:go,emStrongLDelim:Eh,emStrongRDelimAst:Oh,emStrongRDelimUnd:Hh,escape:Th,link:Fh,nolink:Yu,punctuation:Nh,reflink:Ku,reflinkSearch:Vh,tag:jh,text:Bh,url:go},Uh={...Al,link:Dr(/^!?\[(label)\]\((.*?)\)/).replace("label",Go).getRegex(),reflink:Dr(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Go).getRegex()},gl={...Al,emStrongRDelimAst:Lh,emStrongLDelim:Rh,url:Dr(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},Gh={...gl,br:Dr(ju).replace("{2,}","*").getRegex(),text:Dr(gl.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Vo={normal:Sl,gfm:Ah,pedantic:Ch},mo={normal:Al,gfm:gl,breaks:Gh,pedantic:Uh},Kh={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Eu=t=>Kh[t];function Dn(t,e){if(e){if(Ka.escapeTest.test(t))return t.replace(Ka.escapeReplace,Eu)}else if(Ka.escapeTestNoEncode.test(t))return t.replace(Ka.escapeReplaceNoEncode,Eu);return t}function Ru(t){try{t=encodeURI(t).replace(Ka.percentDecode,"%")}catch{return null}return t}function Ou(t,e){let r=t.replace(Ka.findPipe,(o,l,p)=>{let g=!1,v=l;for(;--v>=0&&p[v]==="\\";)g=!g;return g?"|":" |"}),a=r.split(Ka.splitPipe),n=0;if(a[0].trim()||a.shift(),a.length>0&&!a.at(-1)?.trim()&&a.pop(),e)if(a.length>e)a.splice(e);else for(;a.length<e;)a.push("");for(;n<a.length;n++)a[n]=a[n].trim().replace(Ka.slashPipe,"|");return a}function ho(t,e,r){let a=t.length;if(a===0)return"";let n=0;for(;n<a;){let o=t.charAt(a-n-1);if(o===e&&!r)n++;else if(o!==e&&r)n++;else break}return t.slice(0,a-n)}function Yh(t,e){if(t.indexOf(e[1])===-1)return-1;let r=0;for(let a=0;a<t.length;a++)if(t[a]==="\\")a++;else if(t[a]===e[0])r++;else if(t[a]===e[1]&&(r--,r<0))return a;return r>0?-2:-1}function Lu(t,e,r,a,n){let o=e.href,l=e.title||null,p=t[1].replace(n.other.outputLinkReplace,"$1");a.state.inLink=!0;let g={type:t[0].charAt(0)==="!"?"image":"link",raw:r,href:o,title:l,text:p,tokens:a.inlineTokens(p)};return a.state.inLink=!1,g}function Xh(t,e,r){let a=t.match(r.other.indentCodeCompensation);if(a===null)return e;let n=a[1];return e.split(`
`).map(o=>{let l=o.match(r.other.beginningSpace);if(l===null)return o;let[p]=l;return p.length>=n.length?o.slice(n.length):o}).join(`
`)}var Ko=class{options;rules;lexer;constructor(t){this.options=t||Ci}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){let e=this.rules.block.code.exec(t);if(e){let r=e[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:e[0],codeBlockStyle:"indented",text:this.options.pedantic?r:ho(r,`
`)}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let r=e[0],a=Xh(r,e[3]||"",this.rules);return{type:"code",raw:r,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:a}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let r=e[2].trim();if(this.rules.other.endingHash.test(r)){let a=ho(r,"#");(this.options.pedantic||!a||this.rules.other.endingSpaceChar.test(a))&&(r=a.trim())}return{type:"heading",raw:e[0],depth:e[1].length,text:r,tokens:this.lexer.inline(r)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:ho(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let r=ho(e[0],`
`).split(`
`),a="",n="",o=[];for(;r.length>0;){let l=!1,p=[],g;for(g=0;g<r.length;g++)if(this.rules.other.blockquoteStart.test(r[g]))p.push(r[g]),l=!0;else if(!l)p.push(r[g]);else break;r=r.slice(g);let v=p.join(`
`),_=v.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");a=a?`${a}
${v}`:v,n=n?`${n}
${_}`:_;let z=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(_,o,!0),this.lexer.state.top=z,r.length===0)break;let y=o.at(-1);if(y?.type==="code")break;if(y?.type==="blockquote"){let D=y,I=D.raw+`
`+r.join(`
`),L=this.blockquote(I);o[o.length-1]=L,a=a.substring(0,a.length-D.raw.length)+L.raw,n=n.substring(0,n.length-D.text.length)+L.text;break}else if(y?.type==="list"){let D=y,I=D.raw+`
`+r.join(`
`),L=this.list(I);o[o.length-1]=L,a=a.substring(0,a.length-y.raw.length)+L.raw,n=n.substring(0,n.length-D.raw.length)+L.raw,r=I.substring(o.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:a,tokens:o,text:n}}}list(t){let e=this.rules.block.list.exec(t);if(e){let r=e[1].trim(),a=r.length>1,n={type:"list",raw:"",ordered:a,start:a?+r.slice(0,-1):"",loose:!1,items:[]};r=a?`\\d{1,9}\\${r.slice(-1)}`:`\\${r}`,this.options.pedantic&&(r=a?r:"[*+-]");let o=this.rules.other.listItemRegex(r),l=!1;for(;t;){let g=!1,v="",_="";if(!(e=o.exec(t))||this.rules.block.hr.test(t))break;v=e[0],t=t.substring(v.length);let z=e[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,j=>" ".repeat(3*j.length)),y=t.split(`
`,1)[0],D=!z.trim(),I=0;if(this.options.pedantic?(I=2,_=z.trimStart()):D?I=e[1].length+1:(I=e[2].search(this.rules.other.nonSpaceChar),I=I>4?1:I,_=z.slice(I),I+=e[1].length),D&&this.rules.other.blankLine.test(y)&&(v+=y+`
`,t=t.substring(y.length+1),g=!0),!g){let j=this.rules.other.nextBulletRegex(I),we=this.rules.other.hrRegex(I),de=this.rules.other.fencesBeginRegex(I),xe=this.rules.other.headingBeginRegex(I),te=this.rules.other.htmlBeginRegex(I);for(;t;){let Oe=t.split(`
`,1)[0],E;if(y=Oe,this.options.pedantic?(y=y.replace(this.rules.other.listReplaceNesting,"  "),E=y):E=y.replace(this.rules.other.tabCharGlobal,"    "),de.test(y)||xe.test(y)||te.test(y)||j.test(y)||we.test(y))break;if(E.search(this.rules.other.nonSpaceChar)>=I||!y.trim())_+=`
`+E.slice(I);else{if(D||z.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||de.test(z)||xe.test(z)||we.test(z))break;_+=`
`+y}!D&&!y.trim()&&(D=!0),v+=Oe+`
`,t=t.substring(Oe.length+1),z=E.slice(I)}}n.loose||(l?n.loose=!0:this.rules.other.doubleBlankLine.test(v)&&(l=!0));let L=null,U;this.options.gfm&&(L=this.rules.other.listIsTask.exec(_),L&&(U=L[0]!=="[ ] ",_=_.replace(this.rules.other.listReplaceTask,""))),n.items.push({type:"list_item",raw:v,task:!!L,checked:U,loose:!1,text:_,tokens:[]}),n.raw+=v}let p=n.items.at(-1);if(p)p.raw=p.raw.trimEnd(),p.text=p.text.trimEnd();else return;n.raw=n.raw.trimEnd();for(let g=0;g<n.items.length;g++)if(this.lexer.state.top=!1,n.items[g].tokens=this.lexer.blockTokens(n.items[g].text,[]),!n.loose){let v=n.items[g].tokens.filter(z=>z.type==="space"),_=v.length>0&&v.some(z=>this.rules.other.anyLine.test(z.raw));n.loose=_}if(n.loose)for(let g=0;g<n.items.length;g++)n.items[g].loose=!0;return n}}html(t){let e=this.rules.block.html.exec(t);if(e)return{type:"html",block:!0,raw:e[0],pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:e[0]}}def(t){let e=this.rules.block.def.exec(t);if(e){let r=e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),a=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",n=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:r,raw:e[0],href:a,title:n}}}table(t){let e=this.rules.block.table.exec(t);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;let r=Ou(e[1]),a=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),n=e[3]?.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],o={type:"table",raw:e[0],header:[],align:[],rows:[]};if(r.length===a.length){for(let l of a)this.rules.other.tableAlignRight.test(l)?o.align.push("right"):this.rules.other.tableAlignCenter.test(l)?o.align.push("center"):this.rules.other.tableAlignLeft.test(l)?o.align.push("left"):o.align.push(null);for(let l=0;l<r.length;l++)o.header.push({text:r[l],tokens:this.lexer.inline(r[l]),header:!0,align:o.align[l]});for(let l of n)o.rows.push(Ou(l,o.header.length).map((p,g)=>({text:p,tokens:this.lexer.inline(p),header:!1,align:o.align[g]})));return o}}lheading(t){let e=this.rules.block.lheading.exec(t);if(e)return{type:"heading",raw:e[0],depth:e[2].charAt(0)==="="?1:2,text:e[1],tokens:this.lexer.inline(e[1])}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let r=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:r,tokens:this.lexer.inline(r)}}}text(t){let e=this.rules.block.text.exec(t);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(t){let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){let e=this.rules.inline.link.exec(t);if(e){let r=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let o=ho(r.slice(0,-1),"\\");if((r.length-o.length)%2===0)return}else{let o=Yh(e[2],"()");if(o===-2)return;if(o>-1){let p=(e[0].indexOf("!")===0?5:4)+e[1].length+o;e[2]=e[2].substring(0,o),e[0]=e[0].substring(0,p).trim(),e[3]=""}}let a=e[2],n="";if(this.options.pedantic){let o=this.rules.other.pedanticHrefTitle.exec(a);o&&(a=o[1],n=o[3])}else n=e[3]?e[3].slice(1,-1):"";return a=a.trim(),this.rules.other.startAngleBracket.test(a)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?a=a.slice(1):a=a.slice(1,-1)),Lu(e,{href:a&&a.replace(this.rules.inline.anyPunctuation,"$1"),title:n&&n.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(t,e){let r;if((r=this.rules.inline.reflink.exec(t))||(r=this.rules.inline.nolink.exec(t))){let a=(r[2]||r[1]).replace(this.rules.other.multipleSpaceGlobal," "),n=e[a.toLowerCase()];if(!n){let o=r[0].charAt(0);return{type:"text",raw:o,text:o}}return Lu(r,n,r[0],this.lexer,this.rules)}}emStrong(t,e,r=""){let a=this.rules.inline.emStrongLDelim.exec(t);if(!a||a[3]&&r.match(this.rules.other.unicodeAlphaNumeric))return;if(!(a[1]||a[2]||"")||!r||this.rules.inline.punctuation.exec(r)){let o=[...a[0]].length-1,l,p,g=o,v=0,_=a[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(_.lastIndex=0,e=e.slice(-1*t.length+o);(a=_.exec(e))!=null;){if(l=a[1]||a[2]||a[3]||a[4]||a[5]||a[6],!l)continue;if(p=[...l].length,a[3]||a[4]){g+=p;continue}else if((a[5]||a[6])&&o%3&&!((o+p)%3)){v+=p;continue}if(g-=p,g>0)continue;p=Math.min(p,p+g+v);let z=[...a[0]][0].length,y=t.slice(0,o+a.index+z+p);if(Math.min(o,p)%2){let I=y.slice(1,-1);return{type:"em",raw:y,text:I,tokens:this.lexer.inlineTokens(I)}}let D=y.slice(2,-2);return{type:"strong",raw:y,text:D,tokens:this.lexer.inlineTokens(D)}}}}codespan(t){let e=this.rules.inline.code.exec(t);if(e){let r=e[2].replace(this.rules.other.newLineCharGlobal," "),a=this.rules.other.nonSpaceChar.test(r),n=this.rules.other.startingSpaceChar.test(r)&&this.rules.other.endingSpaceChar.test(r);return a&&n&&(r=r.substring(1,r.length-1)),{type:"codespan",raw:e[0],text:r}}}br(t){let e=this.rules.inline.br.exec(t);if(e)return{type:"br",raw:e[0]}}del(t){let e=this.rules.inline.del.exec(t);if(e)return{type:"del",raw:e[0],text:e[2],tokens:this.lexer.inlineTokens(e[2])}}autolink(t){let e=this.rules.inline.autolink.exec(t);if(e){let r,a;return e[2]==="@"?(r=e[1],a="mailto:"+r):(r=e[1],a=r),{type:"link",raw:e[0],text:r,href:a,tokens:[{type:"text",raw:r,text:r}]}}}url(t){let e;if(e=this.rules.inline.url.exec(t)){let r,a;if(e[2]==="@")r=e[0],a="mailto:"+r;else{let n;do n=e[0],e[0]=this.rules.inline._backpedal.exec(e[0])?.[0]??"";while(n!==e[0]);r=e[0],e[1]==="www."?a="http://"+e[0]:a=e[0]}return{type:"link",raw:e[0],text:r,href:a,tokens:[{type:"text",raw:r,text:r}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let r=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:e[0],escaped:r}}}},Kn=class vl{tokens;options;state;tokenizer;inlineQueue;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||Ci,this.options.tokenizer=this.options.tokenizer||new Ko,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let r={other:Ka,block:Vo.normal,inline:mo.normal};this.options.pedantic?(r.block=Vo.pedantic,r.inline=mo.pedantic):this.options.gfm&&(r.block=Vo.gfm,this.options.breaks?r.inline=mo.breaks:r.inline=mo.gfm),this.tokenizer.rules=r}static get rules(){return{block:Vo,inline:mo}}static lex(e,r){return new vl(r).lex(e)}static lexInline(e,r){return new vl(r).inlineTokens(e)}lex(e){e=e.replace(Ka.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let r=0;r<this.inlineQueue.length;r++){let a=this.inlineQueue[r];this.inlineTokens(a.src,a.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,r=[],a=!1){for(this.options.pedantic&&(e=e.replace(Ka.tabCharGlobal,"    ").replace(Ka.spaceLine,""));e;){let n;if(this.options.extensions?.block?.some(l=>(n=l.call({lexer:this},e,r))?(e=e.substring(n.raw.length),r.push(n),!0):!1))continue;if(n=this.tokenizer.space(e)){e=e.substring(n.raw.length);let l=r.at(-1);n.raw.length===1&&l!==void 0?l.raw+=`
`:r.push(n);continue}if(n=this.tokenizer.code(e)){e=e.substring(n.raw.length);let l=r.at(-1);l?.type==="paragraph"||l?.type==="text"?(l.raw+=`
`+n.raw,l.text+=`
`+n.text,this.inlineQueue.at(-1).src=l.text):r.push(n);continue}if(n=this.tokenizer.fences(e)){e=e.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.heading(e)){e=e.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.hr(e)){e=e.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.blockquote(e)){e=e.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.list(e)){e=e.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.html(e)){e=e.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.def(e)){e=e.substring(n.raw.length);let l=r.at(-1);l?.type==="paragraph"||l?.type==="text"?(l.raw+=`
`+n.raw,l.text+=`
`+n.raw,this.inlineQueue.at(-1).src=l.text):this.tokens.links[n.tag]||(this.tokens.links[n.tag]={href:n.href,title:n.title});continue}if(n=this.tokenizer.table(e)){e=e.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.lheading(e)){e=e.substring(n.raw.length),r.push(n);continue}let o=e;if(this.options.extensions?.startBlock){let l=1/0,p=e.slice(1),g;this.options.extensions.startBlock.forEach(v=>{g=v.call({lexer:this},p),typeof g=="number"&&g>=0&&(l=Math.min(l,g))}),l<1/0&&l>=0&&(o=e.substring(0,l+1))}if(this.state.top&&(n=this.tokenizer.paragraph(o))){let l=r.at(-1);a&&l?.type==="paragraph"?(l.raw+=`
`+n.raw,l.text+=`
`+n.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):r.push(n),a=o.length!==e.length,e=e.substring(n.raw.length);continue}if(n=this.tokenizer.text(e)){e=e.substring(n.raw.length);let l=r.at(-1);l?.type==="text"?(l.raw+=`
`+n.raw,l.text+=`
`+n.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):r.push(n);continue}if(e){let l="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(l);break}else throw new Error(l)}}return this.state.top=!0,r}inline(e,r=[]){return this.inlineQueue.push({src:e,tokens:r}),r}inlineTokens(e,r=[]){let a=e,n=null;if(this.tokens.links){let p=Object.keys(this.tokens.links);if(p.length>0)for(;(n=this.tokenizer.rules.inline.reflinkSearch.exec(a))!=null;)p.includes(n[0].slice(n[0].lastIndexOf("[")+1,-1))&&(a=a.slice(0,n.index)+"["+"a".repeat(n[0].length-2)+"]"+a.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(n=this.tokenizer.rules.inline.anyPunctuation.exec(a))!=null;)a=a.slice(0,n.index)+"++"+a.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(n=this.tokenizer.rules.inline.blockSkip.exec(a))!=null;)a=a.slice(0,n.index)+"["+"a".repeat(n[0].length-2)+"]"+a.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let o=!1,l="";for(;e;){o||(l=""),o=!1;let p;if(this.options.extensions?.inline?.some(v=>(p=v.call({lexer:this},e,r))?(e=e.substring(p.raw.length),r.push(p),!0):!1))continue;if(p=this.tokenizer.escape(e)){e=e.substring(p.raw.length),r.push(p);continue}if(p=this.tokenizer.tag(e)){e=e.substring(p.raw.length),r.push(p);continue}if(p=this.tokenizer.link(e)){e=e.substring(p.raw.length),r.push(p);continue}if(p=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(p.raw.length);let v=r.at(-1);p.type==="text"&&v?.type==="text"?(v.raw+=p.raw,v.text+=p.text):r.push(p);continue}if(p=this.tokenizer.emStrong(e,a,l)){e=e.substring(p.raw.length),r.push(p);continue}if(p=this.tokenizer.codespan(e)){e=e.substring(p.raw.length),r.push(p);continue}if(p=this.tokenizer.br(e)){e=e.substring(p.raw.length),r.push(p);continue}if(p=this.tokenizer.del(e)){e=e.substring(p.raw.length),r.push(p);continue}if(p=this.tokenizer.autolink(e)){e=e.substring(p.raw.length),r.push(p);continue}if(!this.state.inLink&&(p=this.tokenizer.url(e))){e=e.substring(p.raw.length),r.push(p);continue}let g=e;if(this.options.extensions?.startInline){let v=1/0,_=e.slice(1),z;this.options.extensions.startInline.forEach(y=>{z=y.call({lexer:this},_),typeof z=="number"&&z>=0&&(v=Math.min(v,z))}),v<1/0&&v>=0&&(g=e.substring(0,v+1))}if(p=this.tokenizer.inlineText(g)){e=e.substring(p.raw.length),p.raw.slice(-1)!=="_"&&(l=p.raw.slice(-1)),o=!0;let v=r.at(-1);v?.type==="text"?(v.raw+=p.raw,v.text+=p.text):r.push(p);continue}if(e){let v="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(v);break}else throw new Error(v)}}return r}},Yo=class{options;parser;constructor(t){this.options=t||Ci}space(t){return""}code({text:t,lang:e,escaped:r}){let a=(e||"").match(Ka.notSpaceStart)?.[0],n=t.replace(Ka.endingNewline,"")+`
`;return a?'<pre><code class="language-'+Dn(a)+'">'+(r?n:Dn(n,!0))+`</code></pre>
`:"<pre><code>"+(r?n:Dn(n,!0))+`</code></pre>
`}blockquote({tokens:t}){return`<blockquote>
${this.parser.parse(t)}</blockquote>
`}html({text:t}){return t}heading({tokens:t,depth:e}){return`<h${e}>${this.parser.parseInline(t)}</h${e}>
`}hr(t){return`<hr>
`}list(t){let e=t.ordered,r=t.start,a="";for(let l=0;l<t.items.length;l++){let p=t.items[l];a+=this.listitem(p)}let n=e?"ol":"ul",o=e&&r!==1?' start="'+r+'"':"";return"<"+n+o+`>
`+a+"</"+n+`>
`}listitem(t){let e="";if(t.task){let r=this.checkbox({checked:!!t.checked});t.loose?t.tokens[0]?.type==="paragraph"?(t.tokens[0].text=r+" "+t.tokens[0].text,t.tokens[0].tokens&&t.tokens[0].tokens.length>0&&t.tokens[0].tokens[0].type==="text"&&(t.tokens[0].tokens[0].text=r+" "+Dn(t.tokens[0].tokens[0].text),t.tokens[0].tokens[0].escaped=!0)):t.tokens.unshift({type:"text",raw:r+" ",text:r+" ",escaped:!0}):e+=r+" "}return e+=this.parser.parse(t.tokens,!!t.loose),`<li>${e}</li>
`}checkbox({checked:t}){return"<input "+(t?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:t}){return`<p>${this.parser.parseInline(t)}</p>
`}table(t){let e="",r="";for(let n=0;n<t.header.length;n++)r+=this.tablecell(t.header[n]);e+=this.tablerow({text:r});let a="";for(let n=0;n<t.rows.length;n++){let o=t.rows[n];r="";for(let l=0;l<o.length;l++)r+=this.tablecell(o[l]);a+=this.tablerow({text:r})}return a&&(a=`<tbody>${a}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+a+`</table>
`}tablerow({text:t}){return`<tr>
${t}</tr>
`}tablecell(t){let e=this.parser.parseInline(t.tokens),r=t.header?"th":"td";return(t.align?`<${r} align="${t.align}">`:`<${r}>`)+e+`</${r}>
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${Dn(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,tokens:r}){let a=this.parser.parseInline(r),n=Ru(t);if(n===null)return a;t=n;let o='<a href="'+t+'"';return e&&(o+=' title="'+Dn(e)+'"'),o+=">"+a+"</a>",o}image({href:t,title:e,text:r,tokens:a}){a&&(r=this.parser.parseInline(a,this.parser.textRenderer));let n=Ru(t);if(n===null)return Dn(r);t=n;let o=`<img src="${t}" alt="${r}"`;return e&&(o+=` title="${Dn(e)}"`),o+=">",o}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:Dn(t.text)}},Cl=class{strong({text:t}){return t}em({text:t}){return t}codespan({text:t}){return t}del({text:t}){return t}html({text:t}){return t}text({text:t}){return t}link({text:t}){return""+t}image({text:t}){return""+t}br(){return""}},Yn=class bl{options;renderer;textRenderer;constructor(e){this.options=e||Ci,this.options.renderer=this.options.renderer||new Yo,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Cl}static parse(e,r){return new bl(r).parse(e)}static parseInline(e,r){return new bl(r).parseInline(e)}parse(e,r=!0){let a="";for(let n=0;n<e.length;n++){let o=e[n];if(this.options.extensions?.renderers?.[o.type]){let p=o,g=this.options.extensions.renderers[p.type].call({parser:this},p);if(g!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(p.type)){a+=g||"";continue}}let l=o;switch(l.type){case"space":{a+=this.renderer.space(l);continue}case"hr":{a+=this.renderer.hr(l);continue}case"heading":{a+=this.renderer.heading(l);continue}case"code":{a+=this.renderer.code(l);continue}case"table":{a+=this.renderer.table(l);continue}case"blockquote":{a+=this.renderer.blockquote(l);continue}case"list":{a+=this.renderer.list(l);continue}case"html":{a+=this.renderer.html(l);continue}case"paragraph":{a+=this.renderer.paragraph(l);continue}case"text":{let p=l,g=this.renderer.text(p);for(;n+1<e.length&&e[n+1].type==="text";)p=e[++n],g+=`
`+this.renderer.text(p);r?a+=this.renderer.paragraph({type:"paragraph",raw:g,text:g,tokens:[{type:"text",raw:g,text:g,escaped:!0}]}):a+=g;continue}default:{let p='Token with "'+l.type+'" type was not found.';if(this.options.silent)return console.error(p),"";throw new Error(p)}}}return a}parseInline(e,r=this.renderer){let a="";for(let n=0;n<e.length;n++){let o=e[n];if(this.options.extensions?.renderers?.[o.type]){let p=this.options.extensions.renderers[o.type].call({parser:this},o);if(p!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(o.type)){a+=p||"";continue}}let l=o;switch(l.type){case"escape":{a+=r.text(l);break}case"html":{a+=r.html(l);break}case"link":{a+=r.link(l);break}case"image":{a+=r.image(l);break}case"strong":{a+=r.strong(l);break}case"em":{a+=r.em(l);break}case"codespan":{a+=r.codespan(l);break}case"br":{a+=r.br(l);break}case"del":{a+=r.del(l);break}case"text":{a+=r.text(l);break}default:{let p='Token with "'+l.type+'" type was not found.';if(this.options.silent)return console.error(p),"";throw new Error(p)}}}return a}},Uo=class{options;block;constructor(t){this.options=t||Ci}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}provideLexer(){return this.block?Kn.lex:Kn.lexInline}provideParser(){return this.block?Yn.parse:Yn.parseInline}},Tl=class{defaults=yl();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=Yn;Renderer=Yo;TextRenderer=Cl;Lexer=Kn;Tokenizer=Ko;Hooks=Uo;constructor(...t){this.use(...t)}walkTokens(t,e){let r=[];for(let a of t)switch(r=r.concat(e.call(this,a)),a.type){case"table":{let n=a;for(let o of n.header)r=r.concat(this.walkTokens(o.tokens,e));for(let o of n.rows)for(let l of o)r=r.concat(this.walkTokens(l.tokens,e));break}case"list":{let n=a;r=r.concat(this.walkTokens(n.items,e));break}default:{let n=a;this.defaults.extensions?.childTokens?.[n.type]?this.defaults.extensions.childTokens[n.type].forEach(o=>{let l=n[o].flat(1/0);r=r.concat(this.walkTokens(l,e))}):n.tokens&&(r=r.concat(this.walkTokens(n.tokens,e)))}}return r}use(...t){let e=this.defaults.extensions||{renderers:{},childTokens:{}};return t.forEach(r=>{let a={...r};if(a.async=this.defaults.async||a.async||!1,r.extensions&&(r.extensions.forEach(n=>{if(!n.name)throw new Error("extension name required");if("renderer"in n){let o=e.renderers[n.name];o?e.renderers[n.name]=function(...l){let p=n.renderer.apply(this,l);return p===!1&&(p=o.apply(this,l)),p}:e.renderers[n.name]=n.renderer}if("tokenizer"in n){if(!n.level||n.level!=="block"&&n.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let o=e[n.level];o?o.unshift(n.tokenizer):e[n.level]=[n.tokenizer],n.start&&(n.level==="block"?e.startBlock?e.startBlock.push(n.start):e.startBlock=[n.start]:n.level==="inline"&&(e.startInline?e.startInline.push(n.start):e.startInline=[n.start]))}"childTokens"in n&&n.childTokens&&(e.childTokens[n.name]=n.childTokens)}),a.extensions=e),r.renderer){let n=this.defaults.renderer||new Yo(this.defaults);for(let o in r.renderer){if(!(o in n))throw new Error(`renderer '${o}' does not exist`);if(["options","parser"].includes(o))continue;let l=o,p=r.renderer[l],g=n[l];n[l]=(...v)=>{let _=p.apply(n,v);return _===!1&&(_=g.apply(n,v)),_||""}}a.renderer=n}if(r.tokenizer){let n=this.defaults.tokenizer||new Ko(this.defaults);for(let o in r.tokenizer){if(!(o in n))throw new Error(`tokenizer '${o}' does not exist`);if(["options","rules","lexer"].includes(o))continue;let l=o,p=r.tokenizer[l],g=n[l];n[l]=(...v)=>{let _=p.apply(n,v);return _===!1&&(_=g.apply(n,v)),_}}a.tokenizer=n}if(r.hooks){let n=this.defaults.hooks||new Uo;for(let o in r.hooks){if(!(o in n))throw new Error(`hook '${o}' does not exist`);if(["options","block"].includes(o))continue;let l=o,p=r.hooks[l],g=n[l];Uo.passThroughHooks.has(o)?n[l]=v=>{if(this.defaults.async)return Promise.resolve(p.call(n,v)).then(z=>g.call(n,z));let _=p.call(n,v);return g.call(n,_)}:n[l]=(...v)=>{let _=p.apply(n,v);return _===!1&&(_=g.apply(n,v)),_}}a.hooks=n}if(r.walkTokens){let n=this.defaults.walkTokens,o=r.walkTokens;a.walkTokens=function(l){let p=[];return p.push(o.call(this,l)),n&&(p=p.concat(n.call(this,l))),p}}this.defaults={...this.defaults,...a}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return Kn.lex(t,e??this.defaults)}parser(t,e){return Yn.parse(t,e??this.defaults)}parseMarkdown(t){return(r,a)=>{let n={...a},o={...this.defaults,...n},l=this.onError(!!o.silent,!!o.async);if(this.defaults.async===!0&&n.async===!1)return l(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof r>"u"||r===null)return l(new Error("marked(): input parameter is undefined or null"));if(typeof r!="string")return l(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(r)+", string expected"));o.hooks&&(o.hooks.options=o,o.hooks.block=t);let p=o.hooks?o.hooks.provideLexer():t?Kn.lex:Kn.lexInline,g=o.hooks?o.hooks.provideParser():t?Yn.parse:Yn.parseInline;if(o.async)return Promise.resolve(o.hooks?o.hooks.preprocess(r):r).then(v=>p(v,o)).then(v=>o.hooks?o.hooks.processAllTokens(v):v).then(v=>o.walkTokens?Promise.all(this.walkTokens(v,o.walkTokens)).then(()=>v):v).then(v=>g(v,o)).then(v=>o.hooks?o.hooks.postprocess(v):v).catch(l);try{o.hooks&&(r=o.hooks.preprocess(r));let v=p(r,o);o.hooks&&(v=o.hooks.processAllTokens(v)),o.walkTokens&&this.walkTokens(v,o.walkTokens);let _=g(v,o);return o.hooks&&(_=o.hooks.postprocess(_)),_}catch(v){return l(v)}}}onError(t,e){return r=>{if(r.message+=`
Please report this to https://github.com/markedjs/marked.`,t){let a="<p>An error occurred:</p><pre>"+Dn(r.message+"",!0)+"</pre>";return e?Promise.resolve(a):a}if(e)return Promise.reject(r);throw r}}},Ai=new Tl;function Or(t,e){return Ai.parse(t,e)}Or.options=Or.setOptions=function(t){return Ai.setOptions(t),Or.defaults=Ai.defaults,Hu(Or.defaults),Or};Or.getDefaults=yl;Or.defaults=Ci;Or.use=function(...t){return Ai.use(...t),Or.defaults=Ai.defaults,Hu(Or.defaults),Or};Or.walkTokens=function(t,e){return Ai.walkTokens(t,e)};Or.parseInline=Ai.parseInline;Or.Parser=Yn;Or.parser=Yn.parse;Or.Renderer=Yo;Or.TextRenderer=Cl;Or.Lexer=Kn;Or.lexer=Kn.lex;Or.Tokenizer=Ko;Or.Hooks=Uo;Or.parse=Or;var B6=Or.options,N6=Or.setOptions,I6=Or.use,D6=Or.walkTokens,P6=Or.parseInline;var E6=Yn.parse,R6=Kn.lex;var cn=class t{constructor(e,r,a){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=e,this.start=r,this.end=a}static range(e,r){return r?!e||!e.loc||!r.loc||e.loc.lexer!==r.loc.lexer?null:new t(e.loc.lexer,e.loc.start,r.loc.end):e&&e.loc}},vn=class t{constructor(e,r){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=e,this.loc=r}range(e,r){return new t(r,cn.range(this,e))}},Ne=class t{constructor(e,r){this.name=void 0,this.position=void 0,this.length=void 0,this.rawMessage=void 0;var a="KaTeX parse error: "+e,n,o,l=r&&r.loc;if(l&&l.start<=l.end){var p=l.lexer.input;n=l.start,o=l.end,n===p.length?a+=" at end of input: ":a+=" at position "+(n+1)+": ";var g=p.slice(n,o).replace(/[^]/g,"$&\u0332"),v;n>15?v="\u2026"+p.slice(n-15,n):v=p.slice(0,n);var _;o+15<p.length?_=p.slice(o,o+15)+"\u2026":_=p.slice(o),a+=v+g+_}var z=new Error(a);return z.name="ParseError",z.__proto__=t.prototype,z.position=n,n!=null&&o!=null&&(z.length=o-n),z.rawMessage=e,z}};Ne.prototype.__proto__=Error.prototype;var Jh=function(e,r){return e.indexOf(r)!==-1},Qh=function(e,r){return e===void 0?r:e},Zh=/([A-Z])/g,e1=function(e){return e.replace(Zh,"-$1").toLowerCase()},t1={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},r1=/[&><"']/g;function a1(t){return String(t).replace(r1,e=>t1[e])}var Cd=function t(e){return e.type==="ordgroup"||e.type==="color"?e.body.length===1?t(e.body[0]):e:e.type==="font"?t(e.body):e},n1=function(e){var r=Cd(e);return r.type==="mathord"||r.type==="textord"||r.type==="atom"},i1=function(e){if(!e)throw new Error("Expected non-null, but got "+String(e));return e},o1=function(e){var r=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);return r?r[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(r[1])?null:r[1].toLowerCase():"_relative"},Mt={contains:Jh,deflt:Qh,escape:a1,hyphenate:e1,getBaseElem:Cd,isCharacterBox:n1,protocolFromUrl:o1},cs={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:t=>"#"+t},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(t,e)=>(e.push(t),e)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:t=>Math.max(0,t),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:t=>Math.max(0,t),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:t=>Math.max(0,t),cli:"-e, --max-expand <n>",cliProcessor:t=>t==="Infinity"?1/0:parseInt(t)},globalGroup:{type:"boolean",cli:!1}};function s1(t){if(t.default)return t.default;var e=t.type,r=Array.isArray(e)?e[0]:e;if(typeof r!="string")return r.enum[0];switch(r){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{}}}var ko=class{constructor(e){this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e=e||{};for(var r in cs)if(cs.hasOwnProperty(r)){var a=cs[r];this[r]=e[r]!==void 0?a.processor?a.processor(e[r]):e[r]:s1(a)}}reportNonstrict(e,r,a){var n=this.strict;if(typeof n=="function"&&(n=n(e,r,a)),!(!n||n==="ignore")){if(n===!0||n==="error")throw new Ne("LaTeX-incompatible input and strict mode is set to 'error': "+(r+" ["+e+"]"),a);n==="warn"?typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(r+" ["+e+"]")):typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+n+"': "+r+" ["+e+"]"))}}useStrictBehavior(e,r,a){var n=this.strict;if(typeof n=="function")try{n=n(e,r,a)}catch{n="error"}return!n||n==="ignore"?!1:n===!0||n==="error"?!0:n==="warn"?(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(r+" ["+e+"]")),!1):(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+n+"': "+r+" ["+e+"]")),!1)}isTrusted(e){if(e.url&&!e.protocol){var r=Mt.protocolFromUrl(e.url);if(r==null)return!1;e.protocol=r}var a=typeof this.trust=="function"?this.trust(e):this.trust;return!!a}},Pn=class{constructor(e,r,a){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=r,this.cramped=a}sup(){return En[l1[this.id]]}sub(){return En[c1[this.id]]}fracNum(){return En[u1[this.id]]}fracDen(){return En[d1[this.id]]}cramp(){return En[p1[this.id]]}text(){return En[f1[this.id]]}isTight(){return this.size>=2}},e0=0,ds=1,Vi=2,Qn=3,_o=4,hn=5,Ui=6,Xa=7,En=[new Pn(e0,0,!1),new Pn(ds,0,!0),new Pn(Vi,1,!1),new Pn(Qn,1,!0),new Pn(_o,2,!1),new Pn(hn,2,!0),new Pn(Ui,3,!1),new Pn(Xa,3,!0)],l1=[_o,hn,_o,hn,Ui,Xa,Ui,Xa],c1=[hn,hn,hn,hn,Xa,Xa,Xa,Xa],u1=[Vi,Qn,_o,hn,Ui,Xa,Ui,Xa],d1=[Qn,Qn,hn,hn,Xa,Xa,Xa,Xa],p1=[ds,ds,Qn,Qn,hn,hn,Xa,Xa],f1=[e0,ds,Vi,Qn,Vi,Qn,Vi,Qn],zt={DISPLAY:En[e0],TEXT:En[Vi],SCRIPT:En[_o],SCRIPTSCRIPT:En[Ui]},Wl=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function m1(t){for(var e=0;e<Wl.length;e++)for(var r=Wl[e],a=0;a<r.blocks.length;a++){var n=r.blocks[a];if(t>=n[0]&&t<=n[1])return r.name}return null}var us=[];Wl.forEach(t=>t.blocks.forEach(e=>us.push(...e)));function Td(t){for(var e=0;e<us.length;e+=2)if(t>=us[e]&&t<=us[e+1])return!0;return!1}var Fi=80,h1=function(e,r){return"M95,"+(622+e+r)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+e/2.075+" -"+e+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+e)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+e)+" "+r+"h400000v"+(40+e)+"h-400000z"},g1=function(e,r){return"M263,"+(601+e+r)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+" -"+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+" "+r+"h400000v"+(40+e)+"h-400000z"},v1=function(e,r){return"M983 "+(10+e+r)+`
l`+e/3.13+" -"+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+" "+r+"h400000v"+(40+e)+"h-400000z"},b1=function(e,r){return"M424,"+(2398+e+r)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+" -"+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+" "+r+`
h400000v`+(40+e)+"h-400000z"},y1=function(e,r){return"M473,"+(2713+e+r)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+" -"+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+" "+r+"h400000v"+(40+e)+"H1017.7z"},w1=function(e){var r=e/2;return"M400000 "+e+" H0 L"+r+" 0 l65 45 L145 "+(e-80)+" H400000z"},x1=function(e,r,a){var n=a-54-r-e;return"M702 "+(e+r)+"H400000"+(40+e)+`
H742v`+n+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+r+"H400000v"+(40+e)+"H742z"},k1=function(e,r,a){r=1e3*r;var n="";switch(e){case"sqrtMain":n=h1(r,Fi);break;case"sqrtSize1":n=g1(r,Fi);break;case"sqrtSize2":n=v1(r,Fi);break;case"sqrtSize3":n=b1(r,Fi);break;case"sqrtSize4":n=y1(r,Fi);break;case"sqrtTall":n=x1(r,Fi,a)}return n},_1=function(e,r){switch(e){case"\u239C":return"M291 0 H417 V"+r+" H291z M291 0 H417 V"+r+" H291z";case"\u2223":return"M145 0 H188 V"+r+" H145z M145 0 H188 V"+r+" H145z";case"\u2225":return"M145 0 H188 V"+r+" H145z M145 0 H188 V"+r+" H145z"+("M367 0 H410 V"+r+" H367z M367 0 H410 V"+r+" H367z");case"\u239F":return"M457 0 H583 V"+r+" H457z M457 0 H583 V"+r+" H457z";case"\u23A2":return"M319 0 H403 V"+r+" H319z M319 0 H403 V"+r+" H319z";case"\u23A5":return"M263 0 H347 V"+r+" H263z M263 0 H347 V"+r+" H263z";case"\u23AA":return"M384 0 H504 V"+r+" H384z M384 0 H504 V"+r+" H384z";case"\u23D0":return"M312 0 H355 V"+r+" H312z M312 0 H355 V"+r+" H312z";case"\u2016":return"M257 0 H300 V"+r+" H257z M257 0 H300 V"+r+" H257z"+("M478 0 H521 V"+r+" H478z M478 0 H521 V"+r+" H478z");default:return""}},Xu={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:`M40 281 V428 H0 V94 H40 V241 H400000 v40z
M40 281 V428 H0 V94 H40 V241 H400000 v40z`,leftmapsto:`M40 281 V448H0V74H40V241H400000v40z
M40 281 V448H0V74H40V241H400000v40z`,leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:`M0 50 h400000 v40H0z m0 194h40000v40H0z
M0 50 h400000 v40H0z m0 194h40000v40H0z`,midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:`M399960 241 V94 h40 V428 h-40 V281 H0 v-40z
M399960 241 V94 h40 V428 h-40 V281 H0 v-40z`,rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},S1=function(e,r){switch(e){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+r+` v1759 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+r+" v1759 h84z";case"rbrack":return"M347 1759 V0 H0 V84 H263 V1759 v"+r+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+r+" v1759 h84z";case"vert":return"M145 15 v585 v"+r+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-r+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+r+" v585 h43z";case"doublevert":return"M145 15 v585 v"+r+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-r+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+r+` v585 h43z
M367 15 v585 v`+r+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-r+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+r+" v585 h43z";case"lfloor":return"M319 602 V0 H403 V602 v"+r+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+r+" v1715 H319z";case"rfloor":return"M319 602 V0 H403 V602 v"+r+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+r+" v1715 H319z";case"lceil":return"M403 1759 V84 H666 V0 H319 V1759 v"+r+` v602 h84z
M403 1759 V0 H319 V1759 v`+r+" v602 h84z";case"rceil":return"M347 1759 V0 H0 V84 H263 V1759 v"+r+` v602 h84z
M347 1759 V0 h-84 V1759 v`+r+" v602 h84z";case"lparen":return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(r+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(r+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case"rparen":return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(r+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(r+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}},zi=class{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return Mt.contains(this.classes,e)}toNode(){for(var e=document.createDocumentFragment(),r=0;r<this.children.length;r++)e.appendChild(this.children[r].toNode());return e}toMarkup(){for(var e="",r=0;r<this.children.length;r++)e+=this.children[r].toMarkup();return e}toText(){var e=r=>r.toText();return this.children.map(e).join("")}},Rn={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},Qo={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},Ju={\u00C5:"A",\u00D0:"D",\u00DE:"o",\u00E5:"a",\u00F0:"d",\u00FE:"o",\u0410:"A",\u0411:"B",\u0412:"B",\u0413:"F",\u0414:"A",\u0415:"E",\u0416:"K",\u0417:"3",\u0418:"N",\u0419:"N",\u041A:"K",\u041B:"N",\u041C:"M",\u041D:"H",\u041E:"O",\u041F:"N",\u0420:"P",\u0421:"C",\u0422:"T",\u0423:"y",\u0424:"O",\u0425:"X",\u0426:"U",\u0427:"h",\u0428:"W",\u0429:"W",\u042A:"B",\u042B:"X",\u042C:"B",\u042D:"3",\u042E:"X",\u042F:"R",\u0430:"a",\u0431:"b",\u0432:"a",\u0433:"r",\u0434:"y",\u0435:"e",\u0436:"m",\u0437:"e",\u0438:"n",\u0439:"n",\u043A:"n",\u043B:"n",\u043C:"m",\u043D:"n",\u043E:"o",\u043F:"n",\u0440:"p",\u0441:"c",\u0442:"o",\u0443:"y",\u0444:"b",\u0445:"x",\u0446:"n",\u0447:"n",\u0448:"w",\u0449:"w",\u044A:"a",\u044B:"m",\u044C:"a",\u044D:"e",\u044E:"m",\u044F:"r"};function M1(t,e){Rn[t]=e}function t0(t,e,r){if(!Rn[e])throw new Error("Font metrics not found for font: "+e+".");var a=t.charCodeAt(0),n=Rn[e][a];if(!n&&t[0]in Ju&&(a=Ju[t[0]].charCodeAt(0),n=Rn[e][a]),!n&&r==="text"&&Td(a)&&(n=Rn[e][77]),n)return{depth:n[0],height:n[1],italic:n[2],skew:n[3],width:n[4]}}var zl={};function A1(t){var e;if(t>=5?e=0:t>=3?e=1:e=2,!zl[e]){var r=zl[e]={cssEmPerMu:Qo.quad[e]/18};for(var a in Qo)Qo.hasOwnProperty(a)&&(r[a]=Qo[a][e])}return zl[e]}var C1=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],Qu=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],Zu=function(e,r){return r.size<2?e:C1[e-1][r.size-1]},ps=class t{constructor(e){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=e.style,this.color=e.color,this.size=e.size||t.BASESIZE,this.textSize=e.textSize||this.size,this.phantom=!!e.phantom,this.font=e.font||"",this.fontFamily=e.fontFamily||"",this.fontWeight=e.fontWeight||"",this.fontShape=e.fontShape||"",this.sizeMultiplier=Qu[this.size-1],this.maxSize=e.maxSize,this.minRuleThickness=e.minRuleThickness,this._fontMetrics=void 0}extend(e){var r={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};for(var a in e)e.hasOwnProperty(a)&&(r[a]=e[a]);return new t(r)}havingStyle(e){return this.style===e?this:this.extend({style:e,size:Zu(this.textSize,e)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(e){return this.size===e&&this.textSize===e?this:this.extend({style:this.style.text(),size:e,textSize:e,sizeMultiplier:Qu[e-1]})}havingBaseStyle(e){e=e||this.style.text();var r=Zu(t.BASESIZE,e);return this.size===r&&this.textSize===t.BASESIZE&&this.style===e?this:this.extend({style:e,size:r})}havingBaseSizing(){var e;switch(this.style.id){case 4:case 5:e=3;break;case 6:case 7:e=1;break;default:e=6}return this.extend({style:this.style.text(),size:e})}withColor(e){return this.extend({color:e})}withPhantom(){return this.extend({phantom:!0})}withFont(e){return this.extend({font:e})}withTextFontFamily(e){return this.extend({fontFamily:e,font:""})}withTextFontWeight(e){return this.extend({fontWeight:e,font:""})}withTextFontShape(e){return this.extend({fontShape:e,font:""})}sizingClasses(e){return e.size!==this.size?["sizing","reset-size"+e.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==t.BASESIZE?["sizing","reset-size"+this.size,"size"+t.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=A1(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}};ps.BASESIZE=6;var jl={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},T1={ex:!0,em:!0,mu:!0},zd=function(e){return typeof e!="string"&&(e=e.unit),e in jl||e in T1||e==="ex"},oa=function(e,r){var a;if(e.unit in jl)a=jl[e.unit]/r.fontMetrics().ptPerEm/r.sizeMultiplier;else if(e.unit==="mu")a=r.fontMetrics().cssEmPerMu;else{var n;if(r.style.isTight()?n=r.havingStyle(r.style.text()):n=r,e.unit==="ex")a=n.fontMetrics().xHeight;else if(e.unit==="em")a=n.fontMetrics().quad;else throw new Ne("Invalid unit: '"+e.unit+"'");n!==r&&(a*=n.sizeMultiplier/r.sizeMultiplier)}return Math.min(e.number*a,r.maxSize)},Le=function(e){return+e.toFixed(4)+"em"},gi=function(e){return e.filter(r=>r).join(" ")},Bd=function(e,r,a){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=a||{},r){r.style.isTight()&&this.classes.push("mtight");var n=r.getColor();n&&(this.style.color=n)}},Nd=function(e){var r=document.createElement(e);r.className=gi(this.classes);for(var a in this.style)this.style.hasOwnProperty(a)&&(r.style[a]=this.style[a]);for(var n in this.attributes)this.attributes.hasOwnProperty(n)&&r.setAttribute(n,this.attributes[n]);for(var o=0;o<this.children.length;o++)r.appendChild(this.children[o].toNode());return r},z1=/[\s"'>/=\x00-\x1f]/,Id=function(e){var r="<"+e;this.classes.length&&(r+=' class="'+Mt.escape(gi(this.classes))+'"');var a="";for(var n in this.style)this.style.hasOwnProperty(n)&&(a+=Mt.hyphenate(n)+":"+this.style[n]+";");a&&(r+=' style="'+Mt.escape(a)+'"');for(var o in this.attributes)if(this.attributes.hasOwnProperty(o)){if(z1.test(o))throw new Ne("Invalid attribute name '"+o+"'");r+=" "+o+'="'+Mt.escape(this.attributes[o])+'"'}r+=">";for(var l=0;l<this.children.length;l++)r+=this.children[l].toMarkup();return r+="</"+e+">",r},Bi=class{constructor(e,r,a,n){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,Bd.call(this,e,a,n),this.children=r||[]}setAttribute(e,r){this.attributes[e]=r}hasClass(e){return Mt.contains(this.classes,e)}toNode(){return Nd.call(this,"span")}toMarkup(){return Id.call(this,"span")}},So=class{constructor(e,r,a,n){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,Bd.call(this,r,n),this.children=a||[],this.setAttribute("href",e)}setAttribute(e,r){this.attributes[e]=r}hasClass(e){return Mt.contains(this.classes,e)}toNode(){return Nd.call(this,"a")}toMarkup(){return Id.call(this,"a")}},Fl=class{constructor(e,r,a){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=r,this.src=e,this.classes=["mord"],this.style=a}hasClass(e){return Mt.contains(this.classes,e)}toNode(){var e=document.createElement("img");e.src=this.src,e.alt=this.alt,e.className="mord";for(var r in this.style)this.style.hasOwnProperty(r)&&(e.style[r]=this.style[r]);return e}toMarkup(){var e='<img src="'+Mt.escape(this.src)+'"'+(' alt="'+Mt.escape(this.alt)+'"'),r="";for(var a in this.style)this.style.hasOwnProperty(a)&&(r+=Mt.hyphenate(a)+":"+this.style[a]+";");return r&&(e+=' style="'+Mt.escape(r)+'"'),e+="'/>",e}},B1={\u00EE:"\u0131\u0302",\u00EF:"\u0131\u0308",\u00ED:"\u0131\u0301",\u00EC:"\u0131\u0300"},rn=class{constructor(e,r,a,n,o,l,p,g){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=r||0,this.depth=a||0,this.italic=n||0,this.skew=o||0,this.width=l||0,this.classes=p||[],this.style=g||{},this.maxFontSize=0;var v=m1(this.text.charCodeAt(0));v&&this.classes.push(v+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=B1[this.text])}hasClass(e){return Mt.contains(this.classes,e)}toNode(){var e=document.createTextNode(this.text),r=null;this.italic>0&&(r=document.createElement("span"),r.style.marginRight=Le(this.italic)),this.classes.length>0&&(r=r||document.createElement("span"),r.className=gi(this.classes));for(var a in this.style)this.style.hasOwnProperty(a)&&(r=r||document.createElement("span"),r.style[a]=this.style[a]);return r?(r.appendChild(e),r):e}toMarkup(){var e=!1,r="<span";this.classes.length&&(e=!0,r+=' class="',r+=Mt.escape(gi(this.classes)),r+='"');var a="";this.italic>0&&(a+="margin-right:"+this.italic+"em;");for(var n in this.style)this.style.hasOwnProperty(n)&&(a+=Mt.hyphenate(n)+":"+this.style[n]+";");a&&(e=!0,r+=' style="'+Mt.escape(a)+'"');var o=Mt.escape(this.text);return e?(r+=">",r+=o,r+="</span>",r):o}},Mn=class{constructor(e,r){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=r||{}}toNode(){var e="http://www.w3.org/2000/svg",r=document.createElementNS(e,"svg");for(var a in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,a)&&r.setAttribute(a,this.attributes[a]);for(var n=0;n<this.children.length;n++)r.appendChild(this.children[n].toNode());return r}toMarkup(){var e='<svg xmlns="http://www.w3.org/2000/svg"';for(var r in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,r)&&(e+=" "+r+'="'+Mt.escape(this.attributes[r])+'"');e+=">";for(var a=0;a<this.children.length;a++)e+=this.children[a].toMarkup();return e+="</svg>",e}},On=class{constructor(e,r){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=r}toNode(){var e="http://www.w3.org/2000/svg",r=document.createElementNS(e,"path");return this.alternate?r.setAttribute("d",this.alternate):r.setAttribute("d",Xu[this.pathName]),r}toMarkup(){return this.alternate?'<path d="'+Mt.escape(this.alternate)+'"/>':'<path d="'+Mt.escape(Xu[this.pathName])+'"/>'}},Mo=class{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e="http://www.w3.org/2000/svg",r=document.createElementNS(e,"line");for(var a in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,a)&&r.setAttribute(a,this.attributes[a]);return r}toMarkup(){var e="<line";for(var r in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,r)&&(e+=" "+r+'="'+Mt.escape(this.attributes[r])+'"');return e+="/>",e}};function ed(t){if(t instanceof rn)return t;throw new Error("Expected symbolNode but got "+String(t)+".")}function N1(t){if(t instanceof Bi)return t;throw new Error("Expected span<HtmlDomNode> but got "+String(t)+".")}var I1={bin:1,close:1,inner:1,open:1,punct:1,rel:1},D1={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1},Vr={math:{},text:{}};function u(t,e,r,a,n,o){Vr[t][n]={font:e,group:r,replace:a},o&&a&&(Vr[t][a]=Vr[t][n])}var m="math",_e="text",w="main",O="ams",ta="accent-token",tt="bin",Ja="close",Gi="inner",Tt="mathord",ka="op-token",un="open",ys="punct",q="rel",ri="spacing",Y="textord";u(m,w,q,"\u2261","\\equiv",!0);u(m,w,q,"\u227A","\\prec",!0);u(m,w,q,"\u227B","\\succ",!0);u(m,w,q,"\u223C","\\sim",!0);u(m,w,q,"\u22A5","\\perp");u(m,w,q,"\u2AAF","\\preceq",!0);u(m,w,q,"\u2AB0","\\succeq",!0);u(m,w,q,"\u2243","\\simeq",!0);u(m,w,q,"\u2223","\\mid",!0);u(m,w,q,"\u226A","\\ll",!0);u(m,w,q,"\u226B","\\gg",!0);u(m,w,q,"\u224D","\\asymp",!0);u(m,w,q,"\u2225","\\parallel");u(m,w,q,"\u22C8","\\bowtie",!0);u(m,w,q,"\u2323","\\smile",!0);u(m,w,q,"\u2291","\\sqsubseteq",!0);u(m,w,q,"\u2292","\\sqsupseteq",!0);u(m,w,q,"\u2250","\\doteq",!0);u(m,w,q,"\u2322","\\frown",!0);u(m,w,q,"\u220B","\\ni",!0);u(m,w,q,"\u221D","\\propto",!0);u(m,w,q,"\u22A2","\\vdash",!0);u(m,w,q,"\u22A3","\\dashv",!0);u(m,w,q,"\u220B","\\owns");u(m,w,ys,".","\\ldotp");u(m,w,ys,"\u22C5","\\cdotp");u(m,w,Y,"#","\\#");u(_e,w,Y,"#","\\#");u(m,w,Y,"&","\\&");u(_e,w,Y,"&","\\&");u(m,w,Y,"\u2135","\\aleph",!0);u(m,w,Y,"\u2200","\\forall",!0);u(m,w,Y,"\u210F","\\hbar",!0);u(m,w,Y,"\u2203","\\exists",!0);u(m,w,Y,"\u2207","\\nabla",!0);u(m,w,Y,"\u266D","\\flat",!0);u(m,w,Y,"\u2113","\\ell",!0);u(m,w,Y,"\u266E","\\natural",!0);u(m,w,Y,"\u2663","\\clubsuit",!0);u(m,w,Y,"\u2118","\\wp",!0);u(m,w,Y,"\u266F","\\sharp",!0);u(m,w,Y,"\u2662","\\diamondsuit",!0);u(m,w,Y,"\u211C","\\Re",!0);u(m,w,Y,"\u2661","\\heartsuit",!0);u(m,w,Y,"\u2111","\\Im",!0);u(m,w,Y,"\u2660","\\spadesuit",!0);u(m,w,Y,"\xA7","\\S",!0);u(_e,w,Y,"\xA7","\\S");u(m,w,Y,"\xB6","\\P",!0);u(_e,w,Y,"\xB6","\\P");u(m,w,Y,"\u2020","\\dag");u(_e,w,Y,"\u2020","\\dag");u(_e,w,Y,"\u2020","\\textdagger");u(m,w,Y,"\u2021","\\ddag");u(_e,w,Y,"\u2021","\\ddag");u(_e,w,Y,"\u2021","\\textdaggerdbl");u(m,w,Ja,"\u23B1","\\rmoustache",!0);u(m,w,un,"\u23B0","\\lmoustache",!0);u(m,w,Ja,"\u27EF","\\rgroup",!0);u(m,w,un,"\u27EE","\\lgroup",!0);u(m,w,tt,"\u2213","\\mp",!0);u(m,w,tt,"\u2296","\\ominus",!0);u(m,w,tt,"\u228E","\\uplus",!0);u(m,w,tt,"\u2293","\\sqcap",!0);u(m,w,tt,"\u2217","\\ast");u(m,w,tt,"\u2294","\\sqcup",!0);u(m,w,tt,"\u25EF","\\bigcirc",!0);u(m,w,tt,"\u2219","\\bullet",!0);u(m,w,tt,"\u2021","\\ddagger");u(m,w,tt,"\u2240","\\wr",!0);u(m,w,tt,"\u2A3F","\\amalg");u(m,w,tt,"&","\\And");u(m,w,q,"\u27F5","\\longleftarrow",!0);u(m,w,q,"\u21D0","\\Leftarrow",!0);u(m,w,q,"\u27F8","\\Longleftarrow",!0);u(m,w,q,"\u27F6","\\longrightarrow",!0);u(m,w,q,"\u21D2","\\Rightarrow",!0);u(m,w,q,"\u27F9","\\Longrightarrow",!0);u(m,w,q,"\u2194","\\leftrightarrow",!0);u(m,w,q,"\u27F7","\\longleftrightarrow",!0);u(m,w,q,"\u21D4","\\Leftrightarrow",!0);u(m,w,q,"\u27FA","\\Longleftrightarrow",!0);u(m,w,q,"\u21A6","\\mapsto",!0);u(m,w,q,"\u27FC","\\longmapsto",!0);u(m,w,q,"\u2197","\\nearrow",!0);u(m,w,q,"\u21A9","\\hookleftarrow",!0);u(m,w,q,"\u21AA","\\hookrightarrow",!0);u(m,w,q,"\u2198","\\searrow",!0);u(m,w,q,"\u21BC","\\leftharpoonup",!0);u(m,w,q,"\u21C0","\\rightharpoonup",!0);u(m,w,q,"\u2199","\\swarrow",!0);u(m,w,q,"\u21BD","\\leftharpoondown",!0);u(m,w,q,"\u21C1","\\rightharpoondown",!0);u(m,w,q,"\u2196","\\nwarrow",!0);u(m,w,q,"\u21CC","\\rightleftharpoons",!0);u(m,O,q,"\u226E","\\nless",!0);u(m,O,q,"\uE010","\\@nleqslant");u(m,O,q,"\uE011","\\@nleqq");u(m,O,q,"\u2A87","\\lneq",!0);u(m,O,q,"\u2268","\\lneqq",!0);u(m,O,q,"\uE00C","\\@lvertneqq");u(m,O,q,"\u22E6","\\lnsim",!0);u(m,O,q,"\u2A89","\\lnapprox",!0);u(m,O,q,"\u2280","\\nprec",!0);u(m,O,q,"\u22E0","\\npreceq",!0);u(m,O,q,"\u22E8","\\precnsim",!0);u(m,O,q,"\u2AB9","\\precnapprox",!0);u(m,O,q,"\u2241","\\nsim",!0);u(m,O,q,"\uE006","\\@nshortmid");u(m,O,q,"\u2224","\\nmid",!0);u(m,O,q,"\u22AC","\\nvdash",!0);u(m,O,q,"\u22AD","\\nvDash",!0);u(m,O,q,"\u22EA","\\ntriangleleft");u(m,O,q,"\u22EC","\\ntrianglelefteq",!0);u(m,O,q,"\u228A","\\subsetneq",!0);u(m,O,q,"\uE01A","\\@varsubsetneq");u(m,O,q,"\u2ACB","\\subsetneqq",!0);u(m,O,q,"\uE017","\\@varsubsetneqq");u(m,O,q,"\u226F","\\ngtr",!0);u(m,O,q,"\uE00F","\\@ngeqslant");u(m,O,q,"\uE00E","\\@ngeqq");u(m,O,q,"\u2A88","\\gneq",!0);u(m,O,q,"\u2269","\\gneqq",!0);u(m,O,q,"\uE00D","\\@gvertneqq");u(m,O,q,"\u22E7","\\gnsim",!0);u(m,O,q,"\u2A8A","\\gnapprox",!0);u(m,O,q,"\u2281","\\nsucc",!0);u(m,O,q,"\u22E1","\\nsucceq",!0);u(m,O,q,"\u22E9","\\succnsim",!0);u(m,O,q,"\u2ABA","\\succnapprox",!0);u(m,O,q,"\u2246","\\ncong",!0);u(m,O,q,"\uE007","\\@nshortparallel");u(m,O,q,"\u2226","\\nparallel",!0);u(m,O,q,"\u22AF","\\nVDash",!0);u(m,O,q,"\u22EB","\\ntriangleright");u(m,O,q,"\u22ED","\\ntrianglerighteq",!0);u(m,O,q,"\uE018","\\@nsupseteqq");u(m,O,q,"\u228B","\\supsetneq",!0);u(m,O,q,"\uE01B","\\@varsupsetneq");u(m,O,q,"\u2ACC","\\supsetneqq",!0);u(m,O,q,"\uE019","\\@varsupsetneqq");u(m,O,q,"\u22AE","\\nVdash",!0);u(m,O,q,"\u2AB5","\\precneqq",!0);u(m,O,q,"\u2AB6","\\succneqq",!0);u(m,O,q,"\uE016","\\@nsubseteqq");u(m,O,tt,"\u22B4","\\unlhd");u(m,O,tt,"\u22B5","\\unrhd");u(m,O,q,"\u219A","\\nleftarrow",!0);u(m,O,q,"\u219B","\\nrightarrow",!0);u(m,O,q,"\u21CD","\\nLeftarrow",!0);u(m,O,q,"\u21CF","\\nRightarrow",!0);u(m,O,q,"\u21AE","\\nleftrightarrow",!0);u(m,O,q,"\u21CE","\\nLeftrightarrow",!0);u(m,O,q,"\u25B3","\\vartriangle");u(m,O,Y,"\u210F","\\hslash");u(m,O,Y,"\u25BD","\\triangledown");u(m,O,Y,"\u25CA","\\lozenge");u(m,O,Y,"\u24C8","\\circledS");u(m,O,Y,"\xAE","\\circledR");u(_e,O,Y,"\xAE","\\circledR");u(m,O,Y,"\u2221","\\measuredangle",!0);u(m,O,Y,"\u2204","\\nexists");u(m,O,Y,"\u2127","\\mho");u(m,O,Y,"\u2132","\\Finv",!0);u(m,O,Y,"\u2141","\\Game",!0);u(m,O,Y,"\u2035","\\backprime");u(m,O,Y,"\u25B2","\\blacktriangle");u(m,O,Y,"\u25BC","\\blacktriangledown");u(m,O,Y,"\u25A0","\\blacksquare");u(m,O,Y,"\u29EB","\\blacklozenge");u(m,O,Y,"\u2605","\\bigstar");u(m,O,Y,"\u2222","\\sphericalangle",!0);u(m,O,Y,"\u2201","\\complement",!0);u(m,O,Y,"\xF0","\\eth",!0);u(_e,w,Y,"\xF0","\xF0");u(m,O,Y,"\u2571","\\diagup");u(m,O,Y,"\u2572","\\diagdown");u(m,O,Y,"\u25A1","\\square");u(m,O,Y,"\u25A1","\\Box");u(m,O,Y,"\u25CA","\\Diamond");u(m,O,Y,"\xA5","\\yen",!0);u(_e,O,Y,"\xA5","\\yen",!0);u(m,O,Y,"\u2713","\\checkmark",!0);u(_e,O,Y,"\u2713","\\checkmark");u(m,O,Y,"\u2136","\\beth",!0);u(m,O,Y,"\u2138","\\daleth",!0);u(m,O,Y,"\u2137","\\gimel",!0);u(m,O,Y,"\u03DD","\\digamma",!0);u(m,O,Y,"\u03F0","\\varkappa");u(m,O,un,"\u250C","\\@ulcorner",!0);u(m,O,Ja,"\u2510","\\@urcorner",!0);u(m,O,un,"\u2514","\\@llcorner",!0);u(m,O,Ja,"\u2518","\\@lrcorner",!0);u(m,O,q,"\u2266","\\leqq",!0);u(m,O,q,"\u2A7D","\\leqslant",!0);u(m,O,q,"\u2A95","\\eqslantless",!0);u(m,O,q,"\u2272","\\lesssim",!0);u(m,O,q,"\u2A85","\\lessapprox",!0);u(m,O,q,"\u224A","\\approxeq",!0);u(m,O,tt,"\u22D6","\\lessdot");u(m,O,q,"\u22D8","\\lll",!0);u(m,O,q,"\u2276","\\lessgtr",!0);u(m,O,q,"\u22DA","\\lesseqgtr",!0);u(m,O,q,"\u2A8B","\\lesseqqgtr",!0);u(m,O,q,"\u2251","\\doteqdot");u(m,O,q,"\u2253","\\risingdotseq",!0);u(m,O,q,"\u2252","\\fallingdotseq",!0);u(m,O,q,"\u223D","\\backsim",!0);u(m,O,q,"\u22CD","\\backsimeq",!0);u(m,O,q,"\u2AC5","\\subseteqq",!0);u(m,O,q,"\u22D0","\\Subset",!0);u(m,O,q,"\u228F","\\sqsubset",!0);u(m,O,q,"\u227C","\\preccurlyeq",!0);u(m,O,q,"\u22DE","\\curlyeqprec",!0);u(m,O,q,"\u227E","\\precsim",!0);u(m,O,q,"\u2AB7","\\precapprox",!0);u(m,O,q,"\u22B2","\\vartriangleleft");u(m,O,q,"\u22B4","\\trianglelefteq");u(m,O,q,"\u22A8","\\vDash",!0);u(m,O,q,"\u22AA","\\Vvdash",!0);u(m,O,q,"\u2323","\\smallsmile");u(m,O,q,"\u2322","\\smallfrown");u(m,O,q,"\u224F","\\bumpeq",!0);u(m,O,q,"\u224E","\\Bumpeq",!0);u(m,O,q,"\u2267","\\geqq",!0);u(m,O,q,"\u2A7E","\\geqslant",!0);u(m,O,q,"\u2A96","\\eqslantgtr",!0);u(m,O,q,"\u2273","\\gtrsim",!0);u(m,O,q,"\u2A86","\\gtrapprox",!0);u(m,O,tt,"\u22D7","\\gtrdot");u(m,O,q,"\u22D9","\\ggg",!0);u(m,O,q,"\u2277","\\gtrless",!0);u(m,O,q,"\u22DB","\\gtreqless",!0);u(m,O,q,"\u2A8C","\\gtreqqless",!0);u(m,O,q,"\u2256","\\eqcirc",!0);u(m,O,q,"\u2257","\\circeq",!0);u(m,O,q,"\u225C","\\triangleq",!0);u(m,O,q,"\u223C","\\thicksim");u(m,O,q,"\u2248","\\thickapprox");u(m,O,q,"\u2AC6","\\supseteqq",!0);u(m,O,q,"\u22D1","\\Supset",!0);u(m,O,q,"\u2290","\\sqsupset",!0);u(m,O,q,"\u227D","\\succcurlyeq",!0);u(m,O,q,"\u22DF","\\curlyeqsucc",!0);u(m,O,q,"\u227F","\\succsim",!0);u(m,O,q,"\u2AB8","\\succapprox",!0);u(m,O,q,"\u22B3","\\vartriangleright");u(m,O,q,"\u22B5","\\trianglerighteq");u(m,O,q,"\u22A9","\\Vdash",!0);u(m,O,q,"\u2223","\\shortmid");u(m,O,q,"\u2225","\\shortparallel");u(m,O,q,"\u226C","\\between",!0);u(m,O,q,"\u22D4","\\pitchfork",!0);u(m,O,q,"\u221D","\\varpropto");u(m,O,q,"\u25C0","\\blacktriangleleft");u(m,O,q,"\u2234","\\therefore",!0);u(m,O,q,"\u220D","\\backepsilon");u(m,O,q,"\u25B6","\\blacktriangleright");u(m,O,q,"\u2235","\\because",!0);u(m,O,q,"\u22D8","\\llless");u(m,O,q,"\u22D9","\\gggtr");u(m,O,tt,"\u22B2","\\lhd");u(m,O,tt,"\u22B3","\\rhd");u(m,O,q,"\u2242","\\eqsim",!0);u(m,w,q,"\u22C8","\\Join");u(m,O,q,"\u2251","\\Doteq",!0);u(m,O,tt,"\u2214","\\dotplus",!0);u(m,O,tt,"\u2216","\\smallsetminus");u(m,O,tt,"\u22D2","\\Cap",!0);u(m,O,tt,"\u22D3","\\Cup",!0);u(m,O,tt,"\u2A5E","\\doublebarwedge",!0);u(m,O,tt,"\u229F","\\boxminus",!0);u(m,O,tt,"\u229E","\\boxplus",!0);u(m,O,tt,"\u22C7","\\divideontimes",!0);u(m,O,tt,"\u22C9","\\ltimes",!0);u(m,O,tt,"\u22CA","\\rtimes",!0);u(m,O,tt,"\u22CB","\\leftthreetimes",!0);u(m,O,tt,"\u22CC","\\rightthreetimes",!0);u(m,O,tt,"\u22CF","\\curlywedge",!0);u(m,O,tt,"\u22CE","\\curlyvee",!0);u(m,O,tt,"\u229D","\\circleddash",!0);u(m,O,tt,"\u229B","\\circledast",!0);u(m,O,tt,"\u22C5","\\centerdot");u(m,O,tt,"\u22BA","\\intercal",!0);u(m,O,tt,"\u22D2","\\doublecap");u(m,O,tt,"\u22D3","\\doublecup");u(m,O,tt,"\u22A0","\\boxtimes",!0);u(m,O,q,"\u21E2","\\dashrightarrow",!0);u(m,O,q,"\u21E0","\\dashleftarrow",!0);u(m,O,q,"\u21C7","\\leftleftarrows",!0);u(m,O,q,"\u21C6","\\leftrightarrows",!0);u(m,O,q,"\u21DA","\\Lleftarrow",!0);u(m,O,q,"\u219E","\\twoheadleftarrow",!0);u(m,O,q,"\u21A2","\\leftarrowtail",!0);u(m,O,q,"\u21AB","\\looparrowleft",!0);u(m,O,q,"\u21CB","\\leftrightharpoons",!0);u(m,O,q,"\u21B6","\\curvearrowleft",!0);u(m,O,q,"\u21BA","\\circlearrowleft",!0);u(m,O,q,"\u21B0","\\Lsh",!0);u(m,O,q,"\u21C8","\\upuparrows",!0);u(m,O,q,"\u21BF","\\upharpoonleft",!0);u(m,O,q,"\u21C3","\\downharpoonleft",!0);u(m,w,q,"\u22B6","\\origof",!0);u(m,w,q,"\u22B7","\\imageof",!0);u(m,O,q,"\u22B8","\\multimap",!0);u(m,O,q,"\u21AD","\\leftrightsquigarrow",!0);u(m,O,q,"\u21C9","\\rightrightarrows",!0);u(m,O,q,"\u21C4","\\rightleftarrows",!0);u(m,O,q,"\u21A0","\\twoheadrightarrow",!0);u(m,O,q,"\u21A3","\\rightarrowtail",!0);u(m,O,q,"\u21AC","\\looparrowright",!0);u(m,O,q,"\u21B7","\\curvearrowright",!0);u(m,O,q,"\u21BB","\\circlearrowright",!0);u(m,O,q,"\u21B1","\\Rsh",!0);u(m,O,q,"\u21CA","\\downdownarrows",!0);u(m,O,q,"\u21BE","\\upharpoonright",!0);u(m,O,q,"\u21C2","\\downharpoonright",!0);u(m,O,q,"\u21DD","\\rightsquigarrow",!0);u(m,O,q,"\u21DD","\\leadsto");u(m,O,q,"\u21DB","\\Rrightarrow",!0);u(m,O,q,"\u21BE","\\restriction");u(m,w,Y,"\u2018","`");u(m,w,Y,"$","\\$");u(_e,w,Y,"$","\\$");u(_e,w,Y,"$","\\textdollar");u(m,w,Y,"%","\\%");u(_e,w,Y,"%","\\%");u(m,w,Y,"_","\\_");u(_e,w,Y,"_","\\_");u(_e,w,Y,"_","\\textunderscore");u(m,w,Y,"\u2220","\\angle",!0);u(m,w,Y,"\u221E","\\infty",!0);u(m,w,Y,"\u2032","\\prime");u(m,w,Y,"\u25B3","\\triangle");u(m,w,Y,"\u0393","\\Gamma",!0);u(m,w,Y,"\u0394","\\Delta",!0);u(m,w,Y,"\u0398","\\Theta",!0);u(m,w,Y,"\u039B","\\Lambda",!0);u(m,w,Y,"\u039E","\\Xi",!0);u(m,w,Y,"\u03A0","\\Pi",!0);u(m,w,Y,"\u03A3","\\Sigma",!0);u(m,w,Y,"\u03A5","\\Upsilon",!0);u(m,w,Y,"\u03A6","\\Phi",!0);u(m,w,Y,"\u03A8","\\Psi",!0);u(m,w,Y,"\u03A9","\\Omega",!0);u(m,w,Y,"A","\u0391");u(m,w,Y,"B","\u0392");u(m,w,Y,"E","\u0395");u(m,w,Y,"Z","\u0396");u(m,w,Y,"H","\u0397");u(m,w,Y,"I","\u0399");u(m,w,Y,"K","\u039A");u(m,w,Y,"M","\u039C");u(m,w,Y,"N","\u039D");u(m,w,Y,"O","\u039F");u(m,w,Y,"P","\u03A1");u(m,w,Y,"T","\u03A4");u(m,w,Y,"X","\u03A7");u(m,w,Y,"\xAC","\\neg",!0);u(m,w,Y,"\xAC","\\lnot");u(m,w,Y,"\u22A4","\\top");u(m,w,Y,"\u22A5","\\bot");u(m,w,Y,"\u2205","\\emptyset");u(m,O,Y,"\u2205","\\varnothing");u(m,w,Tt,"\u03B1","\\alpha",!0);u(m,w,Tt,"\u03B2","\\beta",!0);u(m,w,Tt,"\u03B3","\\gamma",!0);u(m,w,Tt,"\u03B4","\\delta",!0);u(m,w,Tt,"\u03F5","\\epsilon",!0);u(m,w,Tt,"\u03B6","\\zeta",!0);u(m,w,Tt,"\u03B7","\\eta",!0);u(m,w,Tt,"\u03B8","\\theta",!0);u(m,w,Tt,"\u03B9","\\iota",!0);u(m,w,Tt,"\u03BA","\\kappa",!0);u(m,w,Tt,"\u03BB","\\lambda",!0);u(m,w,Tt,"\u03BC","\\mu",!0);u(m,w,Tt,"\u03BD","\\nu",!0);u(m,w,Tt,"\u03BE","\\xi",!0);u(m,w,Tt,"\u03BF","\\omicron",!0);u(m,w,Tt,"\u03C0","\\pi",!0);u(m,w,Tt,"\u03C1","\\rho",!0);u(m,w,Tt,"\u03C3","\\sigma",!0);u(m,w,Tt,"\u03C4","\\tau",!0);u(m,w,Tt,"\u03C5","\\upsilon",!0);u(m,w,Tt,"\u03D5","\\phi",!0);u(m,w,Tt,"\u03C7","\\chi",!0);u(m,w,Tt,"\u03C8","\\psi",!0);u(m,w,Tt,"\u03C9","\\omega",!0);u(m,w,Tt,"\u03B5","\\varepsilon",!0);u(m,w,Tt,"\u03D1","\\vartheta",!0);u(m,w,Tt,"\u03D6","\\varpi",!0);u(m,w,Tt,"\u03F1","\\varrho",!0);u(m,w,Tt,"\u03C2","\\varsigma",!0);u(m,w,Tt,"\u03C6","\\varphi",!0);u(m,w,tt,"\u2217","*",!0);u(m,w,tt,"+","+");u(m,w,tt,"\u2212","-",!0);u(m,w,tt,"\u22C5","\\cdot",!0);u(m,w,tt,"\u2218","\\circ",!0);u(m,w,tt,"\xF7","\\div",!0);u(m,w,tt,"\xB1","\\pm",!0);u(m,w,tt,"\xD7","\\times",!0);u(m,w,tt,"\u2229","\\cap",!0);u(m,w,tt,"\u222A","\\cup",!0);u(m,w,tt,"\u2216","\\setminus",!0);u(m,w,tt,"\u2227","\\land");u(m,w,tt,"\u2228","\\lor");u(m,w,tt,"\u2227","\\wedge",!0);u(m,w,tt,"\u2228","\\vee",!0);u(m,w,Y,"\u221A","\\surd");u(m,w,un,"\u27E8","\\langle",!0);u(m,w,un,"\u2223","\\lvert");u(m,w,un,"\u2225","\\lVert");u(m,w,Ja,"?","?");u(m,w,Ja,"!","!");u(m,w,Ja,"\u27E9","\\rangle",!0);u(m,w,Ja,"\u2223","\\rvert");u(m,w,Ja,"\u2225","\\rVert");u(m,w,q,"=","=");u(m,w,q,":",":");u(m,w,q,"\u2248","\\approx",!0);u(m,w,q,"\u2245","\\cong",!0);u(m,w,q,"\u2265","\\ge");u(m,w,q,"\u2265","\\geq",!0);u(m,w,q,"\u2190","\\gets");u(m,w,q,">","\\gt",!0);u(m,w,q,"\u2208","\\in",!0);u(m,w,q,"\uE020","\\@not");u(m,w,q,"\u2282","\\subset",!0);u(m,w,q,"\u2283","\\supset",!0);u(m,w,q,"\u2286","\\subseteq",!0);u(m,w,q,"\u2287","\\supseteq",!0);u(m,O,q,"\u2288","\\nsubseteq",!0);u(m,O,q,"\u2289","\\nsupseteq",!0);u(m,w,q,"\u22A8","\\models");u(m,w,q,"\u2190","\\leftarrow",!0);u(m,w,q,"\u2264","\\le");u(m,w,q,"\u2264","\\leq",!0);u(m,w,q,"<","\\lt",!0);u(m,w,q,"\u2192","\\rightarrow",!0);u(m,w,q,"\u2192","\\to");u(m,O,q,"\u2271","\\ngeq",!0);u(m,O,q,"\u2270","\\nleq",!0);u(m,w,ri,"\xA0","\\ ");u(m,w,ri,"\xA0","\\space");u(m,w,ri,"\xA0","\\nobreakspace");u(_e,w,ri,"\xA0","\\ ");u(_e,w,ri,"\xA0"," ");u(_e,w,ri,"\xA0","\\space");u(_e,w,ri,"\xA0","\\nobreakspace");u(m,w,ri,null,"\\nobreak");u(m,w,ri,null,"\\allowbreak");u(m,w,ys,",",",");u(m,w,ys,";",";");u(m,O,tt,"\u22BC","\\barwedge",!0);u(m,O,tt,"\u22BB","\\veebar",!0);u(m,w,tt,"\u2299","\\odot",!0);u(m,w,tt,"\u2295","\\oplus",!0);u(m,w,tt,"\u2297","\\otimes",!0);u(m,w,Y,"\u2202","\\partial",!0);u(m,w,tt,"\u2298","\\oslash",!0);u(m,O,tt,"\u229A","\\circledcirc",!0);u(m,O,tt,"\u22A1","\\boxdot",!0);u(m,w,tt,"\u25B3","\\bigtriangleup");u(m,w,tt,"\u25BD","\\bigtriangledown");u(m,w,tt,"\u2020","\\dagger");u(m,w,tt,"\u22C4","\\diamond");u(m,w,tt,"\u22C6","\\star");u(m,w,tt,"\u25C3","\\triangleleft");u(m,w,tt,"\u25B9","\\triangleright");u(m,w,un,"{","\\{");u(_e,w,Y,"{","\\{");u(_e,w,Y,"{","\\textbraceleft");u(m,w,Ja,"}","\\}");u(_e,w,Y,"}","\\}");u(_e,w,Y,"}","\\textbraceright");u(m,w,un,"{","\\lbrace");u(m,w,Ja,"}","\\rbrace");u(m,w,un,"[","\\lbrack",!0);u(_e,w,Y,"[","\\lbrack",!0);u(m,w,Ja,"]","\\rbrack",!0);u(_e,w,Y,"]","\\rbrack",!0);u(m,w,un,"(","\\lparen",!0);u(m,w,Ja,")","\\rparen",!0);u(_e,w,Y,"<","\\textless",!0);u(_e,w,Y,">","\\textgreater",!0);u(m,w,un,"\u230A","\\lfloor",!0);u(m,w,Ja,"\u230B","\\rfloor",!0);u(m,w,un,"\u2308","\\lceil",!0);u(m,w,Ja,"\u2309","\\rceil",!0);u(m,w,Y,"\\","\\backslash");u(m,w,Y,"\u2223","|");u(m,w,Y,"\u2223","\\vert");u(_e,w,Y,"|","\\textbar",!0);u(m,w,Y,"\u2225","\\|");u(m,w,Y,"\u2225","\\Vert");u(_e,w,Y,"\u2225","\\textbardbl");u(_e,w,Y,"~","\\textasciitilde");u(_e,w,Y,"\\","\\textbackslash");u(_e,w,Y,"^","\\textasciicircum");u(m,w,q,"\u2191","\\uparrow",!0);u(m,w,q,"\u21D1","\\Uparrow",!0);u(m,w,q,"\u2193","\\downarrow",!0);u(m,w,q,"\u21D3","\\Downarrow",!0);u(m,w,q,"\u2195","\\updownarrow",!0);u(m,w,q,"\u21D5","\\Updownarrow",!0);u(m,w,ka,"\u2210","\\coprod");u(m,w,ka,"\u22C1","\\bigvee");u(m,w,ka,"\u22C0","\\bigwedge");u(m,w,ka,"\u2A04","\\biguplus");u(m,w,ka,"\u22C2","\\bigcap");u(m,w,ka,"\u22C3","\\bigcup");u(m,w,ka,"\u222B","\\int");u(m,w,ka,"\u222B","\\intop");u(m,w,ka,"\u222C","\\iint");u(m,w,ka,"\u222D","\\iiint");u(m,w,ka,"\u220F","\\prod");u(m,w,ka,"\u2211","\\sum");u(m,w,ka,"\u2A02","\\bigotimes");u(m,w,ka,"\u2A01","\\bigoplus");u(m,w,ka,"\u2A00","\\bigodot");u(m,w,ka,"\u222E","\\oint");u(m,w,ka,"\u222F","\\oiint");u(m,w,ka,"\u2230","\\oiiint");u(m,w,ka,"\u2A06","\\bigsqcup");u(m,w,ka,"\u222B","\\smallint");u(_e,w,Gi,"\u2026","\\textellipsis");u(m,w,Gi,"\u2026","\\mathellipsis");u(_e,w,Gi,"\u2026","\\ldots",!0);u(m,w,Gi,"\u2026","\\ldots",!0);u(m,w,Gi,"\u22EF","\\@cdots",!0);u(m,w,Gi,"\u22F1","\\ddots",!0);u(m,w,Y,"\u22EE","\\varvdots");u(_e,w,Y,"\u22EE","\\varvdots");u(m,w,ta,"\u02CA","\\acute");u(m,w,ta,"\u02CB","\\grave");u(m,w,ta,"\xA8","\\ddot");u(m,w,ta,"~","\\tilde");u(m,w,ta,"\u02C9","\\bar");u(m,w,ta,"\u02D8","\\breve");u(m,w,ta,"\u02C7","\\check");u(m,w,ta,"^","\\hat");u(m,w,ta,"\u20D7","\\vec");u(m,w,ta,"\u02D9","\\dot");u(m,w,ta,"\u02DA","\\mathring");u(m,w,Tt,"\uE131","\\@imath");u(m,w,Tt,"\uE237","\\@jmath");u(m,w,Y,"\u0131","\u0131");u(m,w,Y,"\u0237","\u0237");u(_e,w,Y,"\u0131","\\i",!0);u(_e,w,Y,"\u0237","\\j",!0);u(_e,w,Y,"\xDF","\\ss",!0);u(_e,w,Y,"\xE6","\\ae",!0);u(_e,w,Y,"\u0153","\\oe",!0);u(_e,w,Y,"\xF8","\\o",!0);u(_e,w,Y,"\xC6","\\AE",!0);u(_e,w,Y,"\u0152","\\OE",!0);u(_e,w,Y,"\xD8","\\O",!0);u(_e,w,ta,"\u02CA","\\'");u(_e,w,ta,"\u02CB","\\`");u(_e,w,ta,"\u02C6","\\^");u(_e,w,ta,"\u02DC","\\~");u(_e,w,ta,"\u02C9","\\=");u(_e,w,ta,"\u02D8","\\u");u(_e,w,ta,"\u02D9","\\.");u(_e,w,ta,"\xB8","\\c");u(_e,w,ta,"\u02DA","\\r");u(_e,w,ta,"\u02C7","\\v");u(_e,w,ta,"\xA8",'\\"');u(_e,w,ta,"\u02DD","\\H");u(_e,w,ta,"\u25EF","\\textcircled");var Dd={"--":!0,"---":!0,"``":!0,"''":!0};u(_e,w,Y,"\u2013","--",!0);u(_e,w,Y,"\u2013","\\textendash");u(_e,w,Y,"\u2014","---",!0);u(_e,w,Y,"\u2014","\\textemdash");u(_e,w,Y,"\u2018","`",!0);u(_e,w,Y,"\u2018","\\textquoteleft");u(_e,w,Y,"\u2019","'",!0);u(_e,w,Y,"\u2019","\\textquoteright");u(_e,w,Y,"\u201C","``",!0);u(_e,w,Y,"\u201C","\\textquotedblleft");u(_e,w,Y,"\u201D","''",!0);u(_e,w,Y,"\u201D","\\textquotedblright");u(m,w,Y,"\xB0","\\degree",!0);u(_e,w,Y,"\xB0","\\degree");u(_e,w,Y,"\xB0","\\textdegree",!0);u(m,w,Y,"\xA3","\\pounds");u(m,w,Y,"\xA3","\\mathsterling",!0);u(_e,w,Y,"\xA3","\\pounds");u(_e,w,Y,"\xA3","\\textsterling",!0);u(m,O,Y,"\u2720","\\maltese");u(_e,O,Y,"\u2720","\\maltese");var td='0123456789/@."';for(Zo=0;Zo<td.length;Zo++)Bl=td.charAt(Zo),u(m,w,Y,Bl,Bl);var Bl,Zo,rd='0123456789!@*()-=+";:?/.,';for(es=0;es<rd.length;es++)Nl=rd.charAt(es),u(_e,w,Y,Nl,Nl);var Nl,es,fs="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(ts=0;ts<fs.length;ts++)bo=fs.charAt(ts),u(m,w,Tt,bo,bo),u(_e,w,Y,bo,bo);var bo,ts;u(m,O,Y,"C","\u2102");u(_e,O,Y,"C","\u2102");u(m,O,Y,"H","\u210D");u(_e,O,Y,"H","\u210D");u(m,O,Y,"N","\u2115");u(_e,O,Y,"N","\u2115");u(m,O,Y,"P","\u2119");u(_e,O,Y,"P","\u2119");u(m,O,Y,"Q","\u211A");u(_e,O,Y,"Q","\u211A");u(m,O,Y,"R","\u211D");u(_e,O,Y,"R","\u211D");u(m,O,Y,"Z","\u2124");u(_e,O,Y,"Z","\u2124");u(m,w,Tt,"h","\u210E");u(_e,w,Tt,"h","\u210E");var Dt="";for(Ha=0;Ha<fs.length;Ha++)na=fs.charAt(Ha),Dt=String.fromCharCode(55349,56320+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt),Dt=String.fromCharCode(55349,56372+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt),Dt=String.fromCharCode(55349,56424+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt),Dt=String.fromCharCode(55349,56580+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt),Dt=String.fromCharCode(55349,56684+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt),Dt=String.fromCharCode(55349,56736+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt),Dt=String.fromCharCode(55349,56788+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt),Dt=String.fromCharCode(55349,56840+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt),Dt=String.fromCharCode(55349,56944+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt),Ha<26&&(Dt=String.fromCharCode(55349,56632+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt),Dt=String.fromCharCode(55349,56476+Ha),u(m,w,Tt,na,Dt),u(_e,w,Y,na,Dt));var na,Ha;Dt="\u{1D55C}";u(m,w,Tt,"k",Dt);u(_e,w,Y,"k",Dt);for(mi=0;mi<10;mi++)Xn=mi.toString(),Dt=String.fromCharCode(55349,57294+mi),u(m,w,Tt,Xn,Dt),u(_e,w,Y,Xn,Dt),Dt=String.fromCharCode(55349,57314+mi),u(m,w,Tt,Xn,Dt),u(_e,w,Y,Xn,Dt),Dt=String.fromCharCode(55349,57324+mi),u(m,w,Tt,Xn,Dt),u(_e,w,Y,Xn,Dt),Dt=String.fromCharCode(55349,57334+mi),u(m,w,Tt,Xn,Dt),u(_e,w,Y,Xn,Dt);var Xn,mi,Vl="\xD0\xDE\xFE";for(rs=0;rs<Vl.length;rs++)yo=Vl.charAt(rs),u(m,w,Tt,yo,yo),u(_e,w,Y,yo,yo);var yo,rs,as=[["mathbf","textbf","Main-Bold"],["mathbf","textbf","Main-Bold"],["mathnormal","textit","Math-Italic"],["mathnormal","textit","Math-Italic"],["boldsymbol","boldsymbol","Main-BoldItalic"],["boldsymbol","boldsymbol","Main-BoldItalic"],["mathscr","textscr","Script-Regular"],["","",""],["","",""],["","",""],["mathfrak","textfrak","Fraktur-Regular"],["mathfrak","textfrak","Fraktur-Regular"],["mathbb","textbb","AMS-Regular"],["mathbb","textbb","AMS-Regular"],["mathboldfrak","textboldfrak","Fraktur-Regular"],["mathboldfrak","textboldfrak","Fraktur-Regular"],["mathsf","textsf","SansSerif-Regular"],["mathsf","textsf","SansSerif-Regular"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathitsf","textitsf","SansSerif-Italic"],["mathitsf","textitsf","SansSerif-Italic"],["","",""],["","",""],["mathtt","texttt","Typewriter-Regular"],["mathtt","texttt","Typewriter-Regular"]],ad=[["mathbf","textbf","Main-Bold"],["","",""],["mathsf","textsf","SansSerif-Regular"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathtt","texttt","Typewriter-Regular"]],P1=function(e,r){var a=e.charCodeAt(0),n=e.charCodeAt(1),o=(a-55296)*1024+(n-56320)+65536,l=r==="math"?0:1;if(119808<=o&&o<120484){var p=Math.floor((o-119808)/26);return[as[p][2],as[p][l]]}else if(120782<=o&&o<=120831){var g=Math.floor((o-120782)/10);return[ad[g][2],ad[g][l]]}else{if(o===120485||o===120486)return[as[0][2],as[0][l]];if(120486<o&&o<120782)return["",""];throw new Ne("Unsupported character: "+e)}},ws=function(e,r,a){return Vr[a][e]&&Vr[a][e].replace&&(e=Vr[a][e].replace),{value:e,metrics:t0(e,r,a)}},Sn=function(e,r,a,n,o){var l=ws(e,r,a),p=l.metrics;e=l.value;var g;if(p){var v=p.italic;(a==="text"||n&&n.font==="mathit")&&(v=0),g=new rn(e,p.height,p.depth,v,p.skew,p.width,o)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+e+"' in style '"+r+"' and mode '"+a+"'")),g=new rn(e,0,0,0,0,0,o);if(n){g.maxFontSize=n.sizeMultiplier,n.style.isTight()&&g.classes.push("mtight");var _=n.getColor();_&&(g.style.color=_)}return g},E1=function(e,r,a,n){return n===void 0&&(n=[]),a.font==="boldsymbol"&&ws(e,"Main-Bold",r).metrics?Sn(e,"Main-Bold",r,a,n.concat(["mathbf"])):e==="\\"||Vr[r][e].font==="main"?Sn(e,"Main-Regular",r,a,n):Sn(e,"AMS-Regular",r,a,n.concat(["amsrm"]))},R1=function(e,r,a,n,o){return o!=="textord"&&ws(e,"Math-BoldItalic",r).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},O1=function(e,r,a){var n=e.mode,o=e.text,l=["mord"],p=n==="math"||n==="text"&&r.font,g=p?r.font:r.fontFamily,v="",_="";if(o.charCodeAt(0)===55349&&([v,_]=P1(o,n)),v.length>0)return Sn(o,v,n,r,l.concat(_));if(g){var z,y;if(g==="boldsymbol"){var D=R1(o,n,r,l,a);z=D.fontName,y=[D.fontClass]}else p?(z=Rd[g].fontName,y=[g]):(z=ns(g,r.fontWeight,r.fontShape),y=[g,r.fontWeight,r.fontShape]);if(ws(o,z,n).metrics)return Sn(o,z,n,r,l.concat(y));if(Dd.hasOwnProperty(o)&&z.slice(0,10)==="Typewriter"){for(var I=[],L=0;L<o.length;L++)I.push(Sn(o[L],z,n,r,l.concat(y)));return Ed(I)}}if(a==="mathord")return Sn(o,"Math-Italic",n,r,l.concat(["mathnormal"]));if(a==="textord"){var U=Vr[n][o]&&Vr[n][o].font;if(U==="ams"){var j=ns("amsrm",r.fontWeight,r.fontShape);return Sn(o,j,n,r,l.concat("amsrm",r.fontWeight,r.fontShape))}else if(U==="main"||!U){var we=ns("textrm",r.fontWeight,r.fontShape);return Sn(o,we,n,r,l.concat(r.fontWeight,r.fontShape))}else{var de=ns(U,r.fontWeight,r.fontShape);return Sn(o,de,n,r,l.concat(de,r.fontWeight,r.fontShape))}}else throw new Error("unexpected type: "+a+" in makeOrd")},L1=(t,e)=>{if(gi(t.classes)!==gi(e.classes)||t.skew!==e.skew||t.maxFontSize!==e.maxFontSize)return!1;if(t.classes.length===1){var r=t.classes[0];if(r==="mbin"||r==="mord")return!1}for(var a in t.style)if(t.style.hasOwnProperty(a)&&t.style[a]!==e.style[a])return!1;for(var n in e.style)if(e.style.hasOwnProperty(n)&&t.style[n]!==e.style[n])return!1;return!0},H1=t=>{for(var e=0;e<t.length-1;e++){var r=t[e],a=t[e+1];r instanceof rn&&a instanceof rn&&L1(r,a)&&(r.text+=a.text,r.height=Math.max(r.height,a.height),r.depth=Math.max(r.depth,a.depth),r.italic=a.italic,t.splice(e+1,1),e--)}return t},r0=function(e){for(var r=0,a=0,n=0,o=0;o<e.children.length;o++){var l=e.children[o];l.height>r&&(r=l.height),l.depth>a&&(a=l.depth),l.maxFontSize>n&&(n=l.maxFontSize)}e.height=r,e.depth=a,e.maxFontSize=n},tn=function(e,r,a,n){var o=new Bi(e,r,a,n);return r0(o),o},Pd=(t,e,r,a)=>new Bi(t,e,r,a),q1=function(e,r,a){var n=tn([e],[],r);return n.height=Math.max(a||r.fontMetrics().defaultRuleThickness,r.minRuleThickness),n.style.borderBottomWidth=Le(n.height),n.maxFontSize=1,n},$1=function(e,r,a,n){var o=new So(e,r,a,n);return r0(o),o},Ed=function(e){var r=new zi(e);return r0(r),r},W1=function(e,r){return e instanceof zi?tn([],[e],r):e},j1=function(e){if(e.positionType==="individualShift"){for(var r=e.children,a=[r[0]],n=-r[0].shift-r[0].elem.depth,o=n,l=1;l<r.length;l++){var p=-r[l].shift-o-r[l].elem.depth,g=p-(r[l-1].elem.height+r[l-1].elem.depth);o=o+p,a.push({type:"kern",size:g}),a.push(r[l])}return{children:a,depth:n}}var v;if(e.positionType==="top"){for(var _=e.positionData,z=0;z<e.children.length;z++){var y=e.children[z];_-=y.type==="kern"?y.size:y.elem.height+y.elem.depth}v=_}else if(e.positionType==="bottom")v=-e.positionData;else{var D=e.children[0];if(D.type!=="elem")throw new Error('First child must have type "elem".');if(e.positionType==="shift")v=-D.elem.depth-e.positionData;else if(e.positionType==="firstBaseline")v=-D.elem.depth;else throw new Error("Invalid positionType "+e.positionType+".")}return{children:e.children,depth:v}},F1=function(e,r){for(var{children:a,depth:n}=j1(e),o=0,l=0;l<a.length;l++){var p=a[l];if(p.type==="elem"){var g=p.elem;o=Math.max(o,g.maxFontSize,g.height)}}o+=2;var v=tn(["pstrut"],[]);v.style.height=Le(o);for(var _=[],z=n,y=n,D=n,I=0;I<a.length;I++){var L=a[I];if(L.type==="kern")D+=L.size;else{var U=L.elem,j=L.wrapperClasses||[],we=L.wrapperStyle||{},de=tn(j,[v,U],void 0,we);de.style.top=Le(-o-D-U.depth),L.marginLeft&&(de.style.marginLeft=L.marginLeft),L.marginRight&&(de.style.marginRight=L.marginRight),_.push(de),D+=U.height+U.depth}z=Math.min(z,D),y=Math.max(y,D)}var xe=tn(["vlist"],_);xe.style.height=Le(y);var te;if(z<0){var Oe=tn([],[]),E=tn(["vlist"],[Oe]);E.style.height=Le(-z);var $=tn(["vlist-s"],[new rn("\u200B")]);te=[tn(["vlist-r"],[xe,$]),tn(["vlist-r"],[E])]}else te=[tn(["vlist-r"],[xe])];var ee=tn(["vlist-t"],te);return te.length===2&&ee.classes.push("vlist-t2"),ee.height=y,ee.depth=-z,ee},V1=(t,e)=>{var r=tn(["mspace"],[],e),a=oa(t,e);return r.style.marginRight=Le(a),r},ns=function(e,r,a){var n="";switch(e){case"amsrm":n="AMS";break;case"textrm":n="Main";break;case"textsf":n="SansSerif";break;case"texttt":n="Typewriter";break;default:n=e}var o;return r==="textbf"&&a==="textit"?o="BoldItalic":r==="textbf"?o="Bold":r==="textit"?o="Italic":o="Regular",n+"-"+o},Rd={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},Od={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},U1=function(e,r){var[a,n,o]=Od[e],l=new On(a),p=new Mn([l],{width:Le(n),height:Le(o),style:"width:"+Le(n),viewBox:"0 0 "+1e3*n+" "+1e3*o,preserveAspectRatio:"xMinYMin"}),g=Pd(["overlay"],[p],r);return g.height=o,g.style.height=Le(o),g.style.width=Le(n),g},oe={fontMap:Rd,makeSymbol:Sn,mathsym:E1,makeSpan:tn,makeSvgSpan:Pd,makeLineSpan:q1,makeAnchor:$1,makeFragment:Ed,wrapFragment:W1,makeVList:F1,makeOrd:O1,makeGlue:V1,staticSvg:U1,svgData:Od,tryCombineChars:H1},ia={number:3,unit:"mu"},Ti={number:4,unit:"mu"},Jn={number:5,unit:"mu"},G1={mord:{mop:ia,mbin:Ti,mrel:Jn,minner:ia},mop:{mord:ia,mop:ia,mrel:Jn,minner:ia},mbin:{mord:Ti,mop:Ti,mopen:Ti,minner:Ti},mrel:{mord:Jn,mop:Jn,mopen:Jn,minner:Jn},mopen:{},mclose:{mop:ia,mbin:Ti,mrel:Jn,minner:ia},mpunct:{mord:ia,mop:ia,mrel:Jn,mopen:ia,mclose:ia,mpunct:ia,minner:ia},minner:{mord:ia,mop:ia,mbin:Ti,mrel:Jn,mopen:ia,mpunct:ia,minner:ia}},K1={mord:{mop:ia},mop:{mord:ia,mop:ia},mbin:{},mrel:{},mopen:{},mclose:{mop:ia},mpunct:{},minner:{mop:ia}},Ld={},ms={},hs={};function Je(t){for(var{type:e,names:r,props:a,handler:n,htmlBuilder:o,mathmlBuilder:l}=t,p={type:e,numArgs:a.numArgs,argTypes:a.argTypes,allowedInArgument:!!a.allowedInArgument,allowedInText:!!a.allowedInText,allowedInMath:a.allowedInMath===void 0?!0:a.allowedInMath,numOptionalArgs:a.numOptionalArgs||0,infix:!!a.infix,primitive:!!a.primitive,handler:n},g=0;g<r.length;++g)Ld[r[g]]=p;e&&(o&&(ms[e]=o),l&&(hs[e]=l))}function Ni(t){var{type:e,htmlBuilder:r,mathmlBuilder:a}=t;Je({type:e,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:r,mathmlBuilder:a})}var gs=function(e){return e.type==="ordgroup"&&e.body.length===1?e.body[0]:e},va=function(e){return e.type==="ordgroup"?e.body:[e]},ei=oe.makeSpan,Y1=["leftmost","mbin","mopen","mrel","mop","mpunct"],X1=["rightmost","mrel","mclose","mpunct"],J1={display:zt.DISPLAY,text:zt.TEXT,script:zt.SCRIPT,scriptscript:zt.SCRIPTSCRIPT},Q1={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},Aa=function(e,r,a,n){n===void 0&&(n=[null,null]);for(var o=[],l=0;l<e.length;l++){var p=xr(e[l],r);if(p instanceof zi){var g=p.children;o.push(...g)}else o.push(p)}if(oe.tryCombineChars(o),!a)return o;var v=r;if(e.length===1){var _=e[0];_.type==="sizing"?v=r.havingSize(_.size):_.type==="styling"&&(v=r.havingStyle(J1[_.style]))}var z=ei([n[0]||"leftmost"],[],r),y=ei([n[1]||"rightmost"],[],r),D=a==="root";return nd(o,(I,L)=>{var U=L.classes[0],j=I.classes[0];U==="mbin"&&Mt.contains(X1,j)?L.classes[0]="mord":j==="mbin"&&Mt.contains(Y1,U)&&(I.classes[0]="mord")},{node:z},y,D),nd(o,(I,L)=>{var U=Ul(L),j=Ul(I),we=U&&j?I.hasClass("mtight")?K1[U][j]:G1[U][j]:null;if(we)return oe.makeGlue(we,v)},{node:z},y,D),o},nd=function t(e,r,a,n,o){n&&e.push(n);for(var l=0;l<e.length;l++){var p=e[l],g=Hd(p);if(g){t(g.children,r,a,null,o);continue}var v=!p.hasClass("mspace");if(v){var _=r(p,a.node);_&&(a.insertAfter?a.insertAfter(_):(e.unshift(_),l++))}v?a.node=p:o&&p.hasClass("newline")&&(a.node=ei(["leftmost"])),a.insertAfter=(z=>y=>{e.splice(z+1,0,y),l++})(l)}n&&e.pop()},Hd=function(e){return e instanceof zi||e instanceof So||e instanceof Bi&&e.hasClass("enclosing")?e:null},Z1=function t(e,r){var a=Hd(e);if(a){var n=a.children;if(n.length){if(r==="right")return t(n[n.length-1],"right");if(r==="left")return t(n[0],"left")}}return e},Ul=function(e,r){return e?(r&&(e=Z1(e,r)),Q1[e.classes[0]]||null):null},Ao=function(e,r){var a=["nulldelimiter"].concat(e.baseSizingClasses());return ei(r.concat(a))},xr=function(e,r,a){if(!e)return ei();if(ms[e.type]){var n=ms[e.type](e,r);if(a&&r.size!==a.size){n=ei(r.sizingClasses(a),[n],r);var o=r.sizeMultiplier/a.sizeMultiplier;n.height*=o,n.depth*=o}return n}else throw new Ne("Got group of unknown type: '"+e.type+"'")};function is(t,e){var r=ei(["base"],t,e),a=ei(["strut"]);return a.style.height=Le(r.height+r.depth),r.depth&&(a.style.verticalAlign=Le(-r.depth)),r.children.unshift(a),r}function Gl(t,e){var r=null;t.length===1&&t[0].type==="tag"&&(r=t[0].tag,t=t[0].body);var a=Aa(t,e,"root"),n;a.length===2&&a[1].hasClass("tag")&&(n=a.pop());for(var o=[],l=[],p=0;p<a.length;p++)if(l.push(a[p]),a[p].hasClass("mbin")||a[p].hasClass("mrel")||a[p].hasClass("allowbreak")){for(var g=!1;p<a.length-1&&a[p+1].hasClass("mspace")&&!a[p+1].hasClass("newline");)p++,l.push(a[p]),a[p].hasClass("nobreak")&&(g=!0);g||(o.push(is(l,e)),l=[])}else a[p].hasClass("newline")&&(l.pop(),l.length>0&&(o.push(is(l,e)),l=[]),o.push(a[p]));l.length>0&&o.push(is(l,e));var v;r?(v=is(Aa(r,e,!0)),v.classes=["tag"],o.push(v)):n&&o.push(n);var _=ei(["katex-html"],o);if(_.setAttribute("aria-hidden","true"),v){var z=v.children[0];z.style.height=Le(_.height+_.depth),_.depth&&(z.style.verticalAlign=Le(-_.depth))}return _}function qd(t){return new zi(t)}var Ya=class{constructor(e,r,a){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=r||[],this.classes=a||[]}setAttribute(e,r){this.attributes[e]=r}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var r in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,r)&&e.setAttribute(r,this.attributes[r]);this.classes.length>0&&(e.className=gi(this.classes));for(var a=0;a<this.children.length;a++)if(this.children[a]instanceof gn&&this.children[a+1]instanceof gn){for(var n=this.children[a].toText()+this.children[++a].toText();this.children[a+1]instanceof gn;)n+=this.children[++a].toText();e.appendChild(new gn(n).toNode())}else e.appendChild(this.children[a].toNode());return e}toMarkup(){var e="<"+this.type;for(var r in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,r)&&(e+=" "+r+'="',e+=Mt.escape(this.attributes[r]),e+='"');this.classes.length>0&&(e+=' class ="'+Mt.escape(gi(this.classes))+'"'),e+=">";for(var a=0;a<this.children.length;a++)e+=this.children[a].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}},gn=class{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return Mt.escape(this.toText())}toText(){return this.text}},Kl=class{constructor(e){this.width=void 0,this.character=void 0,this.width=e,e>=.05555&&e<=.05556?this.character="\u200A":e>=.1666&&e<=.1667?this.character="\u2009":e>=.2222&&e<=.2223?this.character="\u2005":e>=.2777&&e<=.2778?this.character="\u2005\u200A":e>=-.05556&&e<=-.05555?this.character="\u200A\u2063":e>=-.1667&&e<=-.1666?this.character="\u2009\u2063":e>=-.2223&&e<=-.2222?this.character="\u205F\u2063":e>=-.2778&&e<=-.2777?this.character="\u2005\u2063":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",Le(this.width)),e}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+Le(this.width)+'"/>'}toText(){return this.character?this.character:" "}},Ce={MathNode:Ya,TextNode:gn,SpaceNode:Kl,newDocumentFragment:qd},bn=function(e,r,a){return Vr[r][e]&&Vr[r][e].replace&&e.charCodeAt(0)!==55349&&!(Dd.hasOwnProperty(e)&&a&&(a.fontFamily&&a.fontFamily.slice(4,6)==="tt"||a.font&&a.font.slice(4,6)==="tt"))&&(e=Vr[r][e].replace),new Ce.TextNode(e)},a0=function(e){return e.length===1?e[0]:new Ce.MathNode("mrow",e)},n0=function(e,r){if(r.fontFamily==="texttt")return"monospace";if(r.fontFamily==="textsf")return r.fontShape==="textit"&&r.fontWeight==="textbf"?"sans-serif-bold-italic":r.fontShape==="textit"?"sans-serif-italic":r.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(r.fontShape==="textit"&&r.fontWeight==="textbf")return"bold-italic";if(r.fontShape==="textit")return"italic";if(r.fontWeight==="textbf")return"bold";var a=r.font;if(!a||a==="mathnormal")return null;var n=e.mode;if(a==="mathit")return"italic";if(a==="boldsymbol")return e.type==="textord"?"bold":"bold-italic";if(a==="mathbf")return"bold";if(a==="mathbb")return"double-struck";if(a==="mathsfit")return"sans-serif-italic";if(a==="mathfrak")return"fraktur";if(a==="mathscr"||a==="mathcal")return"script";if(a==="mathsf")return"sans-serif";if(a==="mathtt")return"monospace";var o=e.text;if(Mt.contains(["\\imath","\\jmath"],o))return null;Vr[n][o]&&Vr[n][o].replace&&(o=Vr[n][o].replace);var l=oe.fontMap[a].fontName;return t0(o,l,n)?oe.fontMap[a].variant:null};function Il(t){if(!t)return!1;if(t.type==="mi"&&t.children.length===1){var e=t.children[0];return e instanceof gn&&e.text==="."}else if(t.type==="mo"&&t.children.length===1&&t.getAttribute("separator")==="true"&&t.getAttribute("lspace")==="0em"&&t.getAttribute("rspace")==="0em"){var r=t.children[0];return r instanceof gn&&r.text===","}else return!1}var an=function(e,r,a){if(e.length===1){var n=$r(e[0],r);return a&&n instanceof Ya&&n.type==="mo"&&(n.setAttribute("lspace","0em"),n.setAttribute("rspace","0em")),[n]}for(var o=[],l,p=0;p<e.length;p++){var g=$r(e[p],r);if(g instanceof Ya&&l instanceof Ya){if(g.type==="mtext"&&l.type==="mtext"&&g.getAttribute("mathvariant")===l.getAttribute("mathvariant")){l.children.push(...g.children);continue}else if(g.type==="mn"&&l.type==="mn"){l.children.push(...g.children);continue}else if(Il(g)&&l.type==="mn"){l.children.push(...g.children);continue}else if(g.type==="mn"&&Il(l))g.children=[...l.children,...g.children],o.pop();else if((g.type==="msup"||g.type==="msub")&&g.children.length>=1&&(l.type==="mn"||Il(l))){var v=g.children[0];v instanceof Ya&&v.type==="mn"&&(v.children=[...l.children,...v.children],o.pop())}else if(l.type==="mi"&&l.children.length===1){var _=l.children[0];if(_ instanceof gn&&_.text==="\u0338"&&(g.type==="mo"||g.type==="mi"||g.type==="mn")){var z=g.children[0];z instanceof gn&&z.text.length>0&&(z.text=z.text.slice(0,1)+"\u0338"+z.text.slice(1),o.pop())}}}o.push(g),l=g}return o},vi=function(e,r,a){return a0(an(e,r,a))},$r=function(e,r){if(!e)return new Ce.MathNode("mrow");if(hs[e.type]){var a=hs[e.type](e,r);return a}else throw new Ne("Got group of unknown type: '"+e.type+"'")};function id(t,e,r,a,n){var o=an(t,r),l;o.length===1&&o[0]instanceof Ya&&Mt.contains(["mrow","mtable"],o[0].type)?l=o[0]:l=new Ce.MathNode("mrow",o);var p=new Ce.MathNode("annotation",[new Ce.TextNode(e)]);p.setAttribute("encoding","application/x-tex");var g=new Ce.MathNode("semantics",[l,p]),v=new Ce.MathNode("math",[g]);v.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),a&&v.setAttribute("display","block");var _=n?"katex":"katex-mathml";return oe.makeSpan([_],[v])}var $d=function(e){return new ps({style:e.displayMode?zt.DISPLAY:zt.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness})},Wd=function(e,r){if(r.displayMode){var a=["katex-display"];r.leqno&&a.push("leqno"),r.fleqn&&a.push("fleqn"),e=oe.makeSpan(a,[e])}return e},eg=function(e,r,a){var n=$d(a),o;if(a.output==="mathml")return id(e,r,n,a.displayMode,!0);if(a.output==="html"){var l=Gl(e,n);o=oe.makeSpan(["katex"],[l])}else{var p=id(e,r,n,a.displayMode,!1),g=Gl(e,n);o=oe.makeSpan(["katex"],[p,g])}return Wd(o,a)},tg=function(e,r,a){var n=$d(a),o=Gl(e,n),l=oe.makeSpan(["katex"],[o]);return Wd(l,a)},rg={widehat:"^",widecheck:"\u02C7",widetilde:"~",utilde:"~",overleftarrow:"\u2190",underleftarrow:"\u2190",xleftarrow:"\u2190",overrightarrow:"\u2192",underrightarrow:"\u2192",xrightarrow:"\u2192",underbrace:"\u23DF",overbrace:"\u23DE",overgroup:"\u23E0",undergroup:"\u23E1",overleftrightarrow:"\u2194",underleftrightarrow:"\u2194",xleftrightarrow:"\u2194",Overrightarrow:"\u21D2",xRightarrow:"\u21D2",overleftharpoon:"\u21BC",xleftharpoonup:"\u21BC",overrightharpoon:"\u21C0",xrightharpoonup:"\u21C0",xLeftarrow:"\u21D0",xLeftrightarrow:"\u21D4",xhookleftarrow:"\u21A9",xhookrightarrow:"\u21AA",xmapsto:"\u21A6",xrightharpoondown:"\u21C1",xleftharpoondown:"\u21BD",xrightleftharpoons:"\u21CC",xleftrightharpoons:"\u21CB",xtwoheadleftarrow:"\u219E",xtwoheadrightarrow:"\u21A0",xlongequal:"=",xtofrom:"\u21C4",xrightleftarrows:"\u21C4",xrightequilibrium:"\u21CC",xleftequilibrium:"\u21CB","\\cdrightarrow":"\u2192","\\cdleftarrow":"\u2190","\\cdlongequal":"="},ag=function(e){var r=new Ce.MathNode("mo",[new Ce.TextNode(rg[e.replace(/^\\/,"")])]);return r.setAttribute("stretchy","true"),r},ng={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},ig=function(e){return e.type==="ordgroup"?e.body.length:1},og=function(e,r){function a(){var p=4e5,g=e.label.slice(1);if(Mt.contains(["widehat","widecheck","widetilde","utilde"],g)){var v=e,_=ig(v.base),z,y,D;if(_>5)g==="widehat"||g==="widecheck"?(z=420,p=2364,D=.42,y=g+"4"):(z=312,p=2340,D=.34,y="tilde4");else{var I=[1,1,2,2,3,3][_];g==="widehat"||g==="widecheck"?(p=[0,1062,2364,2364,2364][I],z=[0,239,300,360,420][I],D=[0,.24,.3,.3,.36,.42][I],y=g+I):(p=[0,600,1033,2339,2340][I],z=[0,260,286,306,312][I],D=[0,.26,.286,.3,.306,.34][I],y="tilde"+I)}var L=new On(y),U=new Mn([L],{width:"100%",height:Le(D),viewBox:"0 0 "+p+" "+z,preserveAspectRatio:"none"});return{span:oe.makeSvgSpan([],[U],r),minWidth:0,height:D}}else{var j=[],we=ng[g],[de,xe,te]=we,Oe=te/1e3,E=de.length,$,ee;if(E===1){var Ie=we[3];$=["hide-tail"],ee=[Ie]}else if(E===2)$=["halfarrow-left","halfarrow-right"],ee=["xMinYMin","xMaxYMin"];else if(E===3)$=["brace-left","brace-center","brace-right"],ee=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+E+" children.");for(var Ue=0;Ue<E;Ue++){var ze=new On(de[Ue]),bt=new Mn([ze],{width:"400em",height:Le(Oe),viewBox:"0 0 "+p+" "+te,preserveAspectRatio:ee[Ue]+" slice"}),$e=oe.makeSvgSpan([$[Ue]],[bt],r);if(E===1)return{span:$e,minWidth:xe,height:Oe};$e.style.height=Le(Oe),j.push($e)}return{span:oe.makeSpan(["stretchy"],j,r),minWidth:xe,height:Oe}}}var{span:n,minWidth:o,height:l}=a();return n.height=l,n.style.height=Le(l),o>0&&(n.style.minWidth=Le(o)),n},sg=function(e,r,a,n,o){var l,p=e.height+e.depth+a+n;if(/fbox|color|angl/.test(r)){if(l=oe.makeSpan(["stretchy",r],[],o),r==="fbox"){var g=o.color&&o.getColor();g&&(l.style.borderColor=g)}}else{var v=[];/^[bx]cancel$/.test(r)&&v.push(new Mo({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(r)&&v.push(new Mo({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var _=new Mn(v,{width:"100%",height:Le(p)});l=oe.makeSvgSpan([],[_],o)}return l.height=p,l.style.height=Le(p),l},ti={encloseSpan:sg,mathMLnode:ag,svgSpan:og};function Xt(t,e){if(!t||t.type!==e)throw new Error("Expected node of type "+e+", but got "+(t?"node of type "+t.type:String(t)));return t}function i0(t){var e=xs(t);if(!e)throw new Error("Expected node of symbol group type, but got "+(t?"node of type "+t.type:String(t)));return e}function xs(t){return t&&(t.type==="atom"||D1.hasOwnProperty(t.type))?t:null}var o0=(t,e)=>{var r,a,n;t&&t.type==="supsub"?(a=Xt(t.base,"accent"),r=a.base,t.base=r,n=N1(xr(t,e)),t.base=a):(a=Xt(t,"accent"),r=a.base);var o=xr(r,e.havingCrampedStyle()),l=a.isShifty&&Mt.isCharacterBox(r),p=0;if(l){var g=Mt.getBaseElem(r),v=xr(g,e.havingCrampedStyle());p=ed(v).skew}var _=a.label==="\\c",z=_?o.height+o.depth:Math.min(o.height,e.fontMetrics().xHeight),y;if(a.isStretchy)y=ti.svgSpan(a,e),y=oe.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:o},{type:"elem",elem:y,wrapperClasses:["svg-align"],wrapperStyle:p>0?{width:"calc(100% - "+Le(2*p)+")",marginLeft:Le(2*p)}:void 0}]},e);else{var D,I;a.label==="\\vec"?(D=oe.staticSvg("vec",e),I=oe.svgData.vec[1]):(D=oe.makeOrd({mode:a.mode,text:a.label},e,"textord"),D=ed(D),D.italic=0,I=D.width,_&&(z+=D.depth)),y=oe.makeSpan(["accent-body"],[D]);var L=a.label==="\\textcircled";L&&(y.classes.push("accent-full"),z=o.height);var U=p;L||(U-=I/2),y.style.left=Le(U),a.label==="\\textcircled"&&(y.style.top=".2em"),y=oe.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:o},{type:"kern",size:-z},{type:"elem",elem:y}]},e)}var j=oe.makeSpan(["mord","accent"],[y],e);return n?(n.children[0]=j,n.height=Math.max(j.height,n.height),n.classes[0]="mord",n):j},jd=(t,e)=>{var r=t.isStretchy?ti.mathMLnode(t.label):new Ce.MathNode("mo",[bn(t.label,t.mode)]),a=new Ce.MathNode("mover",[$r(t.base,e),r]);return a.setAttribute("accent","true"),a},lg=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(t=>"\\"+t).join("|"));Je({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(t,e)=>{var r=gs(e[0]),a=!lg.test(t.funcName),n=!a||t.funcName==="\\widehat"||t.funcName==="\\widetilde"||t.funcName==="\\widecheck";return{type:"accent",mode:t.parser.mode,label:t.funcName,isStretchy:a,isShifty:n,base:r}},htmlBuilder:o0,mathmlBuilder:jd});Je({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(t,e)=>{var r=e[0],a=t.parser.mode;return a==="math"&&(t.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+t.funcName+" works only in text mode"),a="text"),{type:"accent",mode:a,label:t.funcName,isStretchy:!1,isShifty:!0,base:r}},htmlBuilder:o0,mathmlBuilder:jd});Je({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(t,e)=>{var{parser:r,funcName:a}=t,n=e[0];return{type:"accentUnder",mode:r.mode,label:a,base:n}},htmlBuilder:(t,e)=>{var r=xr(t.base,e),a=ti.svgSpan(t,e),n=t.label==="\\utilde"?.12:0,o=oe.makeVList({positionType:"top",positionData:r.height,children:[{type:"elem",elem:a,wrapperClasses:["svg-align"]},{type:"kern",size:n},{type:"elem",elem:r}]},e);return oe.makeSpan(["mord","accentunder"],[o],e)},mathmlBuilder:(t,e)=>{var r=ti.mathMLnode(t.label),a=new Ce.MathNode("munder",[$r(t.base,e),r]);return a.setAttribute("accentunder","true"),a}});var os=t=>{var e=new Ce.MathNode("mpadded",t?[t]:[]);return e.setAttribute("width","+0.6em"),e.setAttribute("lspace","0.3em"),e};Je({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(t,e,r){var{parser:a,funcName:n}=t;return{type:"xArrow",mode:a.mode,label:n,body:e[0],below:r[0]}},htmlBuilder(t,e){var r=e.style,a=e.havingStyle(r.sup()),n=oe.wrapFragment(xr(t.body,a,e),e),o=t.label.slice(0,2)==="\\x"?"x":"cd";n.classes.push(o+"-arrow-pad");var l;t.below&&(a=e.havingStyle(r.sub()),l=oe.wrapFragment(xr(t.below,a,e),e),l.classes.push(o+"-arrow-pad"));var p=ti.svgSpan(t,e),g=-e.fontMetrics().axisHeight+.5*p.height,v=-e.fontMetrics().axisHeight-.5*p.height-.111;(n.depth>.25||t.label==="\\xleftequilibrium")&&(v-=n.depth);var _;if(l){var z=-e.fontMetrics().axisHeight+l.height+.5*p.height+.111;_=oe.makeVList({positionType:"individualShift",children:[{type:"elem",elem:n,shift:v},{type:"elem",elem:p,shift:g},{type:"elem",elem:l,shift:z}]},e)}else _=oe.makeVList({positionType:"individualShift",children:[{type:"elem",elem:n,shift:v},{type:"elem",elem:p,shift:g}]},e);return _.children[0].children[0].children[1].classes.push("svg-align"),oe.makeSpan(["mrel","x-arrow"],[_],e)},mathmlBuilder(t,e){var r=ti.mathMLnode(t.label);r.setAttribute("minsize",t.label.charAt(0)==="x"?"1.75em":"3.0em");var a;if(t.body){var n=os($r(t.body,e));if(t.below){var o=os($r(t.below,e));a=new Ce.MathNode("munderover",[r,o,n])}else a=new Ce.MathNode("mover",[r,n])}else if(t.below){var l=os($r(t.below,e));a=new Ce.MathNode("munder",[r,l])}else a=os(),a=new Ce.MathNode("mover",[r,a]);return a}});var cg=oe.makeSpan;function Fd(t,e){var r=Aa(t.body,e,!0);return cg([t.mclass],r,e)}function Vd(t,e){var r,a=an(t.body,e);return t.mclass==="minner"?r=new Ce.MathNode("mpadded",a):t.mclass==="mord"?t.isCharacterBox?(r=a[0],r.type="mi"):r=new Ce.MathNode("mi",a):(t.isCharacterBox?(r=a[0],r.type="mo"):r=new Ce.MathNode("mo",a),t.mclass==="mbin"?(r.attributes.lspace="0.22em",r.attributes.rspace="0.22em"):t.mclass==="mpunct"?(r.attributes.lspace="0em",r.attributes.rspace="0.17em"):t.mclass==="mopen"||t.mclass==="mclose"?(r.attributes.lspace="0em",r.attributes.rspace="0em"):t.mclass==="minner"&&(r.attributes.lspace="0.0556em",r.attributes.width="+0.1111em")),r}Je({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(t,e){var{parser:r,funcName:a}=t,n=e[0];return{type:"mclass",mode:r.mode,mclass:"m"+a.slice(5),body:va(n),isCharacterBox:Mt.isCharacterBox(n)}},htmlBuilder:Fd,mathmlBuilder:Vd});var ks=t=>{var e=t.type==="ordgroup"&&t.body.length?t.body[0]:t;return e.type==="atom"&&(e.family==="bin"||e.family==="rel")?"m"+e.family:"mord"};Je({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(t,e){var{parser:r}=t;return{type:"mclass",mode:r.mode,mclass:ks(e[0]),body:va(e[1]),isCharacterBox:Mt.isCharacterBox(e[1])}}});Je({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(t,e){var{parser:r,funcName:a}=t,n=e[1],o=e[0],l;a!=="\\stackrel"?l=ks(n):l="mrel";var p={type:"op",mode:n.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:a!=="\\stackrel",body:va(n)},g={type:"supsub",mode:o.mode,base:p,sup:a==="\\underset"?null:o,sub:a==="\\underset"?o:null};return{type:"mclass",mode:r.mode,mclass:l,body:[g],isCharacterBox:Mt.isCharacterBox(g)}},htmlBuilder:Fd,mathmlBuilder:Vd});Je({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:r}=t;return{type:"pmb",mode:r.mode,mclass:ks(e[0]),body:va(e[0])}},htmlBuilder(t,e){var r=Aa(t.body,e,!0),a=oe.makeSpan([t.mclass],r,e);return a.style.textShadow="0.02em 0.01em 0.04px",a},mathmlBuilder(t,e){var r=an(t.body,e),a=new Ce.MathNode("mstyle",r);return a.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),a}});var ug={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},od=()=>({type:"styling",body:[],mode:"math",style:"display"}),sd=t=>t.type==="textord"&&t.text==="@",dg=(t,e)=>(t.type==="mathord"||t.type==="atom")&&t.text===e;function pg(t,e,r){var a=ug[t];switch(a){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return r.callFunction(a,[e[0]],[e[1]]);case"\\uparrow":case"\\downarrow":{var n=r.callFunction("\\\\cdleft",[e[0]],[]),o={type:"atom",text:a,mode:"math",family:"rel"},l=r.callFunction("\\Big",[o],[]),p=r.callFunction("\\\\cdright",[e[1]],[]),g={type:"ordgroup",mode:"math",body:[n,l,p]};return r.callFunction("\\\\cdparent",[g],[])}case"\\\\cdlongequal":return r.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var v={type:"textord",text:"\\Vert",mode:"math"};return r.callFunction("\\Big",[v],[])}default:return{type:"textord",text:" ",mode:"math"}}}function fg(t){var e=[];for(t.gullet.beginGroup(),t.gullet.macros.set("\\cr","\\\\\\relax"),t.gullet.beginGroup();;){e.push(t.parseExpression(!1,"\\\\")),t.gullet.endGroup(),t.gullet.beginGroup();var r=t.fetch().text;if(r==="&"||r==="\\\\")t.consume();else if(r==="\\end"){e[e.length-1].length===0&&e.pop();break}else throw new Ne("Expected \\\\ or \\cr or \\end",t.nextToken)}for(var a=[],n=[a],o=0;o<e.length;o++){for(var l=e[o],p=od(),g=0;g<l.length;g++)if(!sd(l[g]))p.body.push(l[g]);else{a.push(p),g+=1;var v=i0(l[g]).text,_=new Array(2);if(_[0]={type:"ordgroup",mode:"math",body:[]},_[1]={type:"ordgroup",mode:"math",body:[]},!("=|.".indexOf(v)>-1))if("<>AV".indexOf(v)>-1)for(var z=0;z<2;z++){for(var y=!0,D=g+1;D<l.length;D++){if(dg(l[D],v)){y=!1,g=D;break}if(sd(l[D]))throw new Ne("Missing a "+v+" character to complete a CD arrow.",l[D]);_[z].body.push(l[D])}if(y)throw new Ne("Missing a "+v+" character to complete a CD arrow.",l[g])}else throw new Ne('Expected one of "<>AV=|." after @',l[g]);var I=pg(v,_,t),L={type:"styling",body:[I],mode:"math",style:"display"};a.push(L),p=od()}o%2===0?a.push(p):a.shift(),a=[],n.push(a)}t.gullet.endGroup(),t.gullet.endGroup();var U=new Array(n[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:n,arraystretch:1,addJot:!0,rowGaps:[null],cols:U,colSeparationType:"CD",hLinesBeforeRow:new Array(n.length+1).fill([])}}Je({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(t,e){var{parser:r,funcName:a}=t;return{type:"cdlabel",mode:r.mode,side:a.slice(4),label:e[0]}},htmlBuilder(t,e){var r=e.havingStyle(e.style.sup()),a=oe.wrapFragment(xr(t.label,r,e),e);return a.classes.push("cd-label-"+t.side),a.style.bottom=Le(.8-a.depth),a.height=0,a.depth=0,a},mathmlBuilder(t,e){var r=new Ce.MathNode("mrow",[$r(t.label,e)]);return r=new Ce.MathNode("mpadded",[r]),r.setAttribute("width","0"),t.side==="left"&&r.setAttribute("lspace","-1width"),r.setAttribute("voffset","0.7em"),r=new Ce.MathNode("mstyle",[r]),r.setAttribute("displaystyle","false"),r.setAttribute("scriptlevel","1"),r}});Je({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(t,e){var{parser:r}=t;return{type:"cdlabelparent",mode:r.mode,fragment:e[0]}},htmlBuilder(t,e){var r=oe.wrapFragment(xr(t.fragment,e),e);return r.classes.push("cd-vert-arrow"),r},mathmlBuilder(t,e){return new Ce.MathNode("mrow",[$r(t.fragment,e)])}});Je({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(t,e){for(var{parser:r}=t,a=Xt(e[0],"ordgroup"),n=a.body,o="",l=0;l<n.length;l++){var p=Xt(n[l],"textord");o+=p.text}var g=parseInt(o),v;if(isNaN(g))throw new Ne("\\@char has non-numeric argument "+o);if(g<0||g>=1114111)throw new Ne("\\@char with invalid code point "+o);return g<=65535?v=String.fromCharCode(g):(g-=65536,v=String.fromCharCode((g>>10)+55296,(g&1023)+56320)),{type:"textord",mode:r.mode,text:v}}});var Ud=(t,e)=>{var r=Aa(t.body,e.withColor(t.color),!1);return oe.makeFragment(r)},Gd=(t,e)=>{var r=an(t.body,e.withColor(t.color)),a=new Ce.MathNode("mstyle",r);return a.setAttribute("mathcolor",t.color),a};Je({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(t,e){var{parser:r}=t,a=Xt(e[0],"color-token").color,n=e[1];return{type:"color",mode:r.mode,color:a,body:va(n)}},htmlBuilder:Ud,mathmlBuilder:Gd});Je({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(t,e){var{parser:r,breakOnTokenText:a}=t,n=Xt(e[0],"color-token").color;r.gullet.macros.set("\\current@color",n);var o=r.parseExpression(!0,a);return{type:"color",mode:r.mode,color:n,body:o}},htmlBuilder:Ud,mathmlBuilder:Gd});Je({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(t,e,r){var{parser:a}=t,n=a.gullet.future().text==="["?a.parseSizeGroup(!0):null,o=!a.settings.displayMode||!a.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:a.mode,newLine:o,size:n&&Xt(n,"size").value}},htmlBuilder(t,e){var r=oe.makeSpan(["mspace"],[],e);return t.newLine&&(r.classes.push("newline"),t.size&&(r.style.marginTop=Le(oa(t.size,e)))),r},mathmlBuilder(t,e){var r=new Ce.MathNode("mspace");return t.newLine&&(r.setAttribute("linebreak","newline"),t.size&&r.setAttribute("height",Le(oa(t.size,e)))),r}});var Yl={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},Kd=t=>{var e=t.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(e))throw new Ne("Expected a control sequence",t);return e},mg=t=>{var e=t.gullet.popToken();return e.text==="="&&(e=t.gullet.popToken(),e.text===" "&&(e=t.gullet.popToken())),e},Yd=(t,e,r,a)=>{var n=t.gullet.macros.get(r.text);n==null&&(r.noexpand=!0,n={tokens:[r],numArgs:0,unexpandable:!t.gullet.isExpandable(r.text)}),t.gullet.macros.set(e,n,a)};Je({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(t){var{parser:e,funcName:r}=t;e.consumeSpaces();var a=e.fetch();if(Yl[a.text])return(r==="\\global"||r==="\\\\globallong")&&(a.text=Yl[a.text]),Xt(e.parseFunction(),"internal");throw new Ne("Invalid token after macro prefix",a)}});Je({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:r}=t,a=e.gullet.popToken(),n=a.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(n))throw new Ne("Expected a control sequence",a);for(var o=0,l,p=[[]];e.gullet.future().text!=="{";)if(a=e.gullet.popToken(),a.text==="#"){if(e.gullet.future().text==="{"){l=e.gullet.future(),p[o].push("{");break}if(a=e.gullet.popToken(),!/^[1-9]$/.test(a.text))throw new Ne('Invalid argument number "'+a.text+'"');if(parseInt(a.text)!==o+1)throw new Ne('Argument number "'+a.text+'" out of order');o++,p.push([])}else{if(a.text==="EOF")throw new Ne("Expected a macro definition");p[o].push(a.text)}var{tokens:g}=e.gullet.consumeArg();return l&&g.unshift(l),(r==="\\edef"||r==="\\xdef")&&(g=e.gullet.expandTokens(g),g.reverse()),e.gullet.macros.set(n,{tokens:g,numArgs:o,delimiters:p},r===Yl[r]),{type:"internal",mode:e.mode}}});Je({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:r}=t,a=Kd(e.gullet.popToken());e.gullet.consumeSpaces();var n=mg(e);return Yd(e,a,n,r==="\\\\globallet"),{type:"internal",mode:e.mode}}});Je({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:r}=t,a=Kd(e.gullet.popToken()),n=e.gullet.popToken(),o=e.gullet.popToken();return Yd(e,a,o,r==="\\\\globalfuture"),e.gullet.pushToken(o),e.gullet.pushToken(n),{type:"internal",mode:e.mode}}});var wo=function(e,r,a){var n=Vr.math[e]&&Vr.math[e].replace,o=t0(n||e,r,a);if(!o)throw new Error("Unsupported symbol "+e+" and font size "+r+".");return o},s0=function(e,r,a,n){var o=a.havingBaseStyle(r),l=oe.makeSpan(n.concat(o.sizingClasses(a)),[e],a),p=o.sizeMultiplier/a.sizeMultiplier;return l.height*=p,l.depth*=p,l.maxFontSize=o.sizeMultiplier,l},Xd=function(e,r,a){var n=r.havingBaseStyle(a),o=(1-r.sizeMultiplier/n.sizeMultiplier)*r.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=Le(o),e.height-=o,e.depth+=o},hg=function(e,r,a,n,o,l){var p=oe.makeSymbol(e,"Main-Regular",o,n),g=s0(p,r,n,l);return a&&Xd(g,n,r),g},gg=function(e,r,a,n){return oe.makeSymbol(e,"Size"+r+"-Regular",a,n)},Jd=function(e,r,a,n,o,l){var p=gg(e,r,o,n),g=s0(oe.makeSpan(["delimsizing","size"+r],[p],n),zt.TEXT,n,l);return a&&Xd(g,n,zt.TEXT),g},Dl=function(e,r,a){var n;r==="Size1-Regular"?n="delim-size1":n="delim-size4";var o=oe.makeSpan(["delimsizinginner",n],[oe.makeSpan([],[oe.makeSymbol(e,r,a)])]);return{type:"elem",elem:o}},Pl=function(e,r,a){var n=Rn["Size4-Regular"][e.charCodeAt(0)]?Rn["Size4-Regular"][e.charCodeAt(0)][4]:Rn["Size1-Regular"][e.charCodeAt(0)][4],o=new On("inner",_1(e,Math.round(1e3*r))),l=new Mn([o],{width:Le(n),height:Le(r),style:"width:"+Le(n),viewBox:"0 0 "+1e3*n+" "+Math.round(1e3*r),preserveAspectRatio:"xMinYMin"}),p=oe.makeSvgSpan([],[l],a);return p.height=r,p.style.height=Le(r),p.style.width=Le(n),{type:"elem",elem:p}},Xl=.008,ss={type:"kern",size:-1*Xl},vg=["|","\\lvert","\\rvert","\\vert"],bg=["\\|","\\lVert","\\rVert","\\Vert"],Qd=function(e,r,a,n,o,l){var p,g,v,_,z="",y=0;p=v=_=e,g=null;var D="Size1-Regular";e==="\\uparrow"?v=_="\u23D0":e==="\\Uparrow"?v=_="\u2016":e==="\\downarrow"?p=v="\u23D0":e==="\\Downarrow"?p=v="\u2016":e==="\\updownarrow"?(p="\\uparrow",v="\u23D0",_="\\downarrow"):e==="\\Updownarrow"?(p="\\Uparrow",v="\u2016",_="\\Downarrow"):Mt.contains(vg,e)?(v="\u2223",z="vert",y=333):Mt.contains(bg,e)?(v="\u2225",z="doublevert",y=556):e==="["||e==="\\lbrack"?(p="\u23A1",v="\u23A2",_="\u23A3",D="Size4-Regular",z="lbrack",y=667):e==="]"||e==="\\rbrack"?(p="\u23A4",v="\u23A5",_="\u23A6",D="Size4-Regular",z="rbrack",y=667):e==="\\lfloor"||e==="\u230A"?(v=p="\u23A2",_="\u23A3",D="Size4-Regular",z="lfloor",y=667):e==="\\lceil"||e==="\u2308"?(p="\u23A1",v=_="\u23A2",D="Size4-Regular",z="lceil",y=667):e==="\\rfloor"||e==="\u230B"?(v=p="\u23A5",_="\u23A6",D="Size4-Regular",z="rfloor",y=667):e==="\\rceil"||e==="\u2309"?(p="\u23A4",v=_="\u23A5",D="Size4-Regular",z="rceil",y=667):e==="("||e==="\\lparen"?(p="\u239B",v="\u239C",_="\u239D",D="Size4-Regular",z="lparen",y=875):e===")"||e==="\\rparen"?(p="\u239E",v="\u239F",_="\u23A0",D="Size4-Regular",z="rparen",y=875):e==="\\{"||e==="\\lbrace"?(p="\u23A7",g="\u23A8",_="\u23A9",v="\u23AA",D="Size4-Regular"):e==="\\}"||e==="\\rbrace"?(p="\u23AB",g="\u23AC",_="\u23AD",v="\u23AA",D="Size4-Regular"):e==="\\lgroup"||e==="\u27EE"?(p="\u23A7",_="\u23A9",v="\u23AA",D="Size4-Regular"):e==="\\rgroup"||e==="\u27EF"?(p="\u23AB",_="\u23AD",v="\u23AA",D="Size4-Regular"):e==="\\lmoustache"||e==="\u23B0"?(p="\u23A7",_="\u23AD",v="\u23AA",D="Size4-Regular"):(e==="\\rmoustache"||e==="\u23B1")&&(p="\u23AB",_="\u23A9",v="\u23AA",D="Size4-Regular");var I=wo(p,D,o),L=I.height+I.depth,U=wo(v,D,o),j=U.height+U.depth,we=wo(_,D,o),de=we.height+we.depth,xe=0,te=1;if(g!==null){var Oe=wo(g,D,o);xe=Oe.height+Oe.depth,te=2}var E=L+de+xe,$=Math.max(0,Math.ceil((r-E)/(te*j))),ee=E+$*te*j,Ie=n.fontMetrics().axisHeight;a&&(Ie*=n.sizeMultiplier);var Ue=ee/2-Ie,ze=[];if(z.length>0){var bt=ee-L-de,$e=Math.round(ee*1e3),ft=S1(z,Math.round(bt*1e3)),dt=new On(z,ft),mt=(y/1e3).toFixed(3)+"em",yt=($e/1e3).toFixed(3)+"em",Vt=new Mn([dt],{width:mt,height:yt,viewBox:"0 0 "+y+" "+$e}),wt=oe.makeSvgSpan([],[Vt],n);wt.height=$e/1e3,wt.style.width=mt,wt.style.height=yt,ze.push({type:"elem",elem:wt})}else{if(ze.push(Dl(_,D,o)),ze.push(ss),g===null){var xt=ee-L-de+2*Xl;ze.push(Pl(v,xt,n))}else{var ke=(ee-L-de-xe)/2+2*Xl;ze.push(Pl(v,ke,n)),ze.push(ss),ze.push(Dl(g,D,o)),ze.push(ss),ze.push(Pl(v,ke,n))}ze.push(ss),ze.push(Dl(p,D,o))}var ar=n.havingBaseStyle(zt.TEXT),gr=oe.makeVList({positionType:"bottom",positionData:Ue,children:ze},ar);return s0(oe.makeSpan(["delimsizing","mult"],[gr],ar),zt.TEXT,n,l)},El=80,Rl=.08,Ol=function(e,r,a,n,o){var l=k1(e,n,a),p=new On(e,l),g=new Mn([p],{width:"400em",height:Le(r),viewBox:"0 0 400000 "+a,preserveAspectRatio:"xMinYMin slice"});return oe.makeSvgSpan(["hide-tail"],[g],o)},yg=function(e,r){var a=r.havingBaseSizing(),n=rp("\\surd",e*a.sizeMultiplier,tp,a),o=a.sizeMultiplier,l=Math.max(0,r.minRuleThickness-r.fontMetrics().sqrtRuleThickness),p,g=0,v=0,_=0,z;return n.type==="small"?(_=1e3+1e3*l+El,e<1?o=1:e<1.4&&(o=.7),g=(1+l+Rl)/o,v=(1+l)/o,p=Ol("sqrtMain",g,_,l,r),p.style.minWidth="0.853em",z=.833/o):n.type==="large"?(_=(1e3+El)*xo[n.size],v=(xo[n.size]+l)/o,g=(xo[n.size]+l+Rl)/o,p=Ol("sqrtSize"+n.size,g,_,l,r),p.style.minWidth="1.02em",z=1/o):(g=e+l+Rl,v=e+l,_=Math.floor(1e3*e+l)+El,p=Ol("sqrtTall",g,_,l,r),p.style.minWidth="0.742em",z=1.056),p.height=v,p.style.height=Le(g),{span:p,advanceWidth:z,ruleWidth:(r.fontMetrics().sqrtRuleThickness+l)*o}},Zd=["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","\\surd"],wg=["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1"],ep=["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"],xo=[0,1.2,1.8,2.4,3],xg=function(e,r,a,n,o){if(e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle"),Mt.contains(Zd,e)||Mt.contains(ep,e))return Jd(e,r,!1,a,n,o);if(Mt.contains(wg,e))return Qd(e,xo[r],!1,a,n,o);throw new Ne("Illegal delimiter: '"+e+"'")},kg=[{type:"small",style:zt.SCRIPTSCRIPT},{type:"small",style:zt.SCRIPT},{type:"small",style:zt.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],_g=[{type:"small",style:zt.SCRIPTSCRIPT},{type:"small",style:zt.SCRIPT},{type:"small",style:zt.TEXT},{type:"stack"}],tp=[{type:"small",style:zt.SCRIPTSCRIPT},{type:"small",style:zt.SCRIPT},{type:"small",style:zt.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],Sg=function(e){if(e.type==="small")return"Main-Regular";if(e.type==="large")return"Size"+e.size+"-Regular";if(e.type==="stack")return"Size4-Regular";throw new Error("Add support for delim type '"+e.type+"' here.")},rp=function(e,r,a,n){for(var o=Math.min(2,3-n.style.size),l=o;l<a.length&&a[l].type!=="stack";l++){var p=wo(e,Sg(a[l]),"math"),g=p.height+p.depth;if(a[l].type==="small"){var v=n.havingBaseStyle(a[l].style);g*=v.sizeMultiplier}if(g>r)return a[l]}return a[a.length-1]},ap=function(e,r,a,n,o,l){e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle");var p;Mt.contains(ep,e)?p=kg:Mt.contains(Zd,e)?p=tp:p=_g;var g=rp(e,r,p,n);return g.type==="small"?hg(e,g.style,a,n,o,l):g.type==="large"?Jd(e,g.size,a,n,o,l):Qd(e,r,a,n,o,l)},Mg=function(e,r,a,n,o,l){var p=n.fontMetrics().axisHeight*n.sizeMultiplier,g=901,v=5/n.fontMetrics().ptPerEm,_=Math.max(r-p,a+p),z=Math.max(_/500*g,2*_-v);return ap(e,z,!0,n,o,l)},Zn={sqrtImage:yg,sizedDelim:xg,sizeToMaxHeight:xo,customSizedDelim:ap,leftRightDelim:Mg},ld={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},Ag=["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","<",">","\\langle","\u27E8","\\rangle","\u27E9","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."];function _s(t,e){var r=xs(t);if(r&&Mt.contains(Ag,r.text))return r;throw r?new Ne("Invalid delimiter '"+r.text+"' after '"+e.funcName+"'",t):new Ne("Invalid delimiter type '"+t.type+"'",t)}Je({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(t,e)=>{var r=_s(e[0],t);return{type:"delimsizing",mode:t.parser.mode,size:ld[t.funcName].size,mclass:ld[t.funcName].mclass,delim:r.text}},htmlBuilder:(t,e)=>t.delim==="."?oe.makeSpan([t.mclass]):Zn.sizedDelim(t.delim,t.size,e,t.mode,[t.mclass]),mathmlBuilder:t=>{var e=[];t.delim!=="."&&e.push(bn(t.delim,t.mode));var r=new Ce.MathNode("mo",e);t.mclass==="mopen"||t.mclass==="mclose"?r.setAttribute("fence","true"):r.setAttribute("fence","false"),r.setAttribute("stretchy","true");var a=Le(Zn.sizeToMaxHeight[t.size]);return r.setAttribute("minsize",a),r.setAttribute("maxsize",a),r}});function cd(t){if(!t.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}Je({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var r=t.parser.gullet.macros.get("\\current@color");if(r&&typeof r!="string")throw new Ne("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:t.parser.mode,delim:_s(e[0],t).text,color:r}}});Je({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var r=_s(e[0],t),a=t.parser;++a.leftrightDepth;var n=a.parseExpression(!1);--a.leftrightDepth,a.expect("\\right",!1);var o=Xt(a.parseFunction(),"leftright-right");return{type:"leftright",mode:a.mode,body:n,left:r.text,right:o.delim,rightColor:o.color}},htmlBuilder:(t,e)=>{cd(t);for(var r=Aa(t.body,e,!0,["mopen","mclose"]),a=0,n=0,o=!1,l=0;l<r.length;l++)r[l].isMiddle?o=!0:(a=Math.max(r[l].height,a),n=Math.max(r[l].depth,n));a*=e.sizeMultiplier,n*=e.sizeMultiplier;var p;if(t.left==="."?p=Ao(e,["mopen"]):p=Zn.leftRightDelim(t.left,a,n,e,t.mode,["mopen"]),r.unshift(p),o)for(var g=1;g<r.length;g++){var v=r[g],_=v.isMiddle;_&&(r[g]=Zn.leftRightDelim(_.delim,a,n,_.options,t.mode,[]))}var z;if(t.right===".")z=Ao(e,["mclose"]);else{var y=t.rightColor?e.withColor(t.rightColor):e;z=Zn.leftRightDelim(t.right,a,n,y,t.mode,["mclose"])}return r.push(z),oe.makeSpan(["minner"],r,e)},mathmlBuilder:(t,e)=>{cd(t);var r=an(t.body,e);if(t.left!=="."){var a=new Ce.MathNode("mo",[bn(t.left,t.mode)]);a.setAttribute("fence","true"),r.unshift(a)}if(t.right!=="."){var n=new Ce.MathNode("mo",[bn(t.right,t.mode)]);n.setAttribute("fence","true"),t.rightColor&&n.setAttribute("mathcolor",t.rightColor),r.push(n)}return a0(r)}});Je({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var r=_s(e[0],t);if(!t.parser.leftrightDepth)throw new Ne("\\middle without preceding \\left",r);return{type:"middle",mode:t.parser.mode,delim:r.text}},htmlBuilder:(t,e)=>{var r;if(t.delim===".")r=Ao(e,[]);else{r=Zn.sizedDelim(t.delim,1,e,t.mode,[]);var a={delim:t.delim,options:e};r.isMiddle=a}return r},mathmlBuilder:(t,e)=>{var r=t.delim==="\\vert"||t.delim==="|"?bn("|","text"):bn(t.delim,t.mode),a=new Ce.MathNode("mo",[r]);return a.setAttribute("fence","true"),a.setAttribute("lspace","0.05em"),a.setAttribute("rspace","0.05em"),a}});var l0=(t,e)=>{var r=oe.wrapFragment(xr(t.body,e),e),a=t.label.slice(1),n=e.sizeMultiplier,o,l=0,p=Mt.isCharacterBox(t.body);if(a==="sout")o=oe.makeSpan(["stretchy","sout"]),o.height=e.fontMetrics().defaultRuleThickness/n,l=-.5*e.fontMetrics().xHeight;else if(a==="phase"){var g=oa({number:.6,unit:"pt"},e),v=oa({number:.35,unit:"ex"},e),_=e.havingBaseSizing();n=n/_.sizeMultiplier;var z=r.height+r.depth+g+v;r.style.paddingLeft=Le(z/2+g);var y=Math.floor(1e3*z*n),D=w1(y),I=new Mn([new On("phase",D)],{width:"400em",height:Le(y/1e3),viewBox:"0 0 400000 "+y,preserveAspectRatio:"xMinYMin slice"});o=oe.makeSvgSpan(["hide-tail"],[I],e),o.style.height=Le(z),l=r.depth+g+v}else{/cancel/.test(a)?p||r.classes.push("cancel-pad"):a==="angl"?r.classes.push("anglpad"):r.classes.push("boxpad");var L=0,U=0,j=0;/box/.test(a)?(j=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness),L=e.fontMetrics().fboxsep+(a==="colorbox"?0:j),U=L):a==="angl"?(j=Math.max(e.fontMetrics().defaultRuleThickness,e.minRuleThickness),L=4*j,U=Math.max(0,.25-r.depth)):(L=p?.2:0,U=L),o=ti.encloseSpan(r,a,L,U,e),/fbox|boxed|fcolorbox/.test(a)?(o.style.borderStyle="solid",o.style.borderWidth=Le(j)):a==="angl"&&j!==.049&&(o.style.borderTopWidth=Le(j),o.style.borderRightWidth=Le(j)),l=r.depth+U,t.backgroundColor&&(o.style.backgroundColor=t.backgroundColor,t.borderColor&&(o.style.borderColor=t.borderColor))}var we;if(t.backgroundColor)we=oe.makeVList({positionType:"individualShift",children:[{type:"elem",elem:o,shift:l},{type:"elem",elem:r,shift:0}]},e);else{var de=/cancel|phase/.test(a)?["svg-align"]:[];we=oe.makeVList({positionType:"individualShift",children:[{type:"elem",elem:r,shift:0},{type:"elem",elem:o,shift:l,wrapperClasses:de}]},e)}return/cancel/.test(a)&&(we.height=r.height,we.depth=r.depth),/cancel/.test(a)&&!p?oe.makeSpan(["mord","cancel-lap"],[we],e):oe.makeSpan(["mord"],[we],e)},c0=(t,e)=>{var r=0,a=new Ce.MathNode(t.label.indexOf("colorbox")>-1?"mpadded":"menclose",[$r(t.body,e)]);switch(t.label){case"\\cancel":a.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":a.setAttribute("notation","downdiagonalstrike");break;case"\\phase":a.setAttribute("notation","phasorangle");break;case"\\sout":a.setAttribute("notation","horizontalstrike");break;case"\\fbox":a.setAttribute("notation","box");break;case"\\angl":a.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(r=e.fontMetrics().fboxsep*e.fontMetrics().ptPerEm,a.setAttribute("width","+"+2*r+"pt"),a.setAttribute("height","+"+2*r+"pt"),a.setAttribute("lspace",r+"pt"),a.setAttribute("voffset",r+"pt"),t.label==="\\fcolorbox"){var n=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness);a.setAttribute("style","border: "+n+"em solid "+String(t.borderColor))}break;case"\\xcancel":a.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return t.backgroundColor&&a.setAttribute("mathbackground",t.backgroundColor),a};Je({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","text"]},handler(t,e,r){var{parser:a,funcName:n}=t,o=Xt(e[0],"color-token").color,l=e[1];return{type:"enclose",mode:a.mode,label:n,backgroundColor:o,body:l}},htmlBuilder:l0,mathmlBuilder:c0});Je({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","text"]},handler(t,e,r){var{parser:a,funcName:n}=t,o=Xt(e[0],"color-token").color,l=Xt(e[1],"color-token").color,p=e[2];return{type:"enclose",mode:a.mode,label:n,backgroundColor:l,borderColor:o,body:p}},htmlBuilder:l0,mathmlBuilder:c0});Je({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(t,e){var{parser:r}=t;return{type:"enclose",mode:r.mode,label:"\\fbox",body:e[0]}}});Je({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\sout","\\phase"],props:{numArgs:1},handler(t,e){var{parser:r,funcName:a}=t,n=e[0];return{type:"enclose",mode:r.mode,label:a,body:n}},htmlBuilder:l0,mathmlBuilder:c0});Je({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(t,e){var{parser:r}=t;return{type:"enclose",mode:r.mode,label:"\\angl",body:e[0]}}});var np={};function Ln(t){for(var{type:e,names:r,props:a,handler:n,htmlBuilder:o,mathmlBuilder:l}=t,p={type:e,numArgs:a.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:n},g=0;g<r.length;++g)np[r[g]]=p;o&&(ms[e]=o),l&&(hs[e]=l)}var ip={};function C(t,e){ip[t]=e}function ud(t){var e=[];t.consumeSpaces();var r=t.fetch().text;for(r==="\\relax"&&(t.consume(),t.consumeSpaces(),r=t.fetch().text);r==="\\hline"||r==="\\hdashline";)t.consume(),e.push(r==="\\hdashline"),t.consumeSpaces(),r=t.fetch().text;return e}var Ss=t=>{var e=t.parser.settings;if(!e.displayMode)throw new Ne("{"+t.envName+"} can be used only in display mode.")};function u0(t){if(t.indexOf("ed")===-1)return t.indexOf("*")===-1}function bi(t,e,r){var{hskipBeforeAndAfter:a,addJot:n,cols:o,arraystretch:l,colSeparationType:p,autoTag:g,singleRow:v,emptySingleRow:_,maxNumCols:z,leqno:y}=e;if(t.gullet.beginGroup(),v||t.gullet.macros.set("\\cr","\\\\\\relax"),!l){var D=t.gullet.expandMacroAsText("\\arraystretch");if(D==null)l=1;else if(l=parseFloat(D),!l||l<0)throw new Ne("Invalid \\arraystretch: "+D)}t.gullet.beginGroup();var I=[],L=[I],U=[],j=[],we=g!=null?[]:void 0;function de(){g&&t.gullet.macros.set("\\@eqnsw","1",!0)}function xe(){we&&(t.gullet.macros.get("\\df@tag")?(we.push(t.subparse([new vn("\\df@tag")])),t.gullet.macros.set("\\df@tag",void 0,!0)):we.push(!!g&&t.gullet.macros.get("\\@eqnsw")==="1"))}for(de(),j.push(ud(t));;){var te=t.parseExpression(!1,v?"\\end":"\\\\");t.gullet.endGroup(),t.gullet.beginGroup(),te={type:"ordgroup",mode:t.mode,body:te},r&&(te={type:"styling",mode:t.mode,style:r,body:[te]}),I.push(te);var Oe=t.fetch().text;if(Oe==="&"){if(z&&I.length===z){if(v||p)throw new Ne("Too many tab characters: &",t.nextToken);t.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}t.consume()}else if(Oe==="\\end"){xe(),I.length===1&&te.type==="styling"&&te.body[0].body.length===0&&(L.length>1||!_)&&L.pop(),j.length<L.length+1&&j.push([]);break}else if(Oe==="\\\\"){t.consume();var E=void 0;t.gullet.future().text!==" "&&(E=t.parseSizeGroup(!0)),U.push(E?E.value:null),xe(),j.push(ud(t)),I=[],L.push(I),de()}else throw new Ne("Expected & or \\\\ or \\cr or \\end",t.nextToken)}return t.gullet.endGroup(),t.gullet.endGroup(),{type:"array",mode:t.mode,addJot:n,arraystretch:l,body:L,cols:o,rowGaps:U,hskipBeforeAndAfter:a,hLinesBeforeRow:j,colSeparationType:p,tags:we,leqno:y}}function d0(t){return t.slice(0,1)==="d"?"display":"text"}var Hn=function(e,r){var a,n,o=e.body.length,l=e.hLinesBeforeRow,p=0,g=new Array(o),v=[],_=Math.max(r.fontMetrics().arrayRuleWidth,r.minRuleThickness),z=1/r.fontMetrics().ptPerEm,y=5*z;if(e.colSeparationType&&e.colSeparationType==="small"){var D=r.havingStyle(zt.SCRIPT).sizeMultiplier;y=.2778*(D/r.sizeMultiplier)}var I=e.colSeparationType==="CD"?oa({number:3,unit:"ex"},r):12*z,L=3*z,U=e.arraystretch*I,j=.7*U,we=.3*U,de=0;function xe(rr){for(var Nt=0;Nt<rr.length;++Nt)Nt>0&&(de+=.25),v.push({pos:de,isDashed:rr[Nt]})}for(xe(l[0]),a=0;a<e.body.length;++a){var te=e.body[a],Oe=j,E=we;p<te.length&&(p=te.length);var $=new Array(te.length);for(n=0;n<te.length;++n){var ee=xr(te[n],r);E<ee.depth&&(E=ee.depth),Oe<ee.height&&(Oe=ee.height),$[n]=ee}var Ie=e.rowGaps[a],Ue=0;Ie&&(Ue=oa(Ie,r),Ue>0&&(Ue+=we,E<Ue&&(E=Ue),Ue=0)),e.addJot&&(E+=L),$.height=Oe,$.depth=E,de+=Oe,$.pos=de,de+=E+Ue,g[a]=$,xe(l[a+1])}var ze=de/2+r.fontMetrics().axisHeight,bt=e.cols||[],$e=[],ft,dt,mt=[];if(e.tags&&e.tags.some(rr=>rr))for(a=0;a<o;++a){var yt=g[a],Vt=yt.pos-ze,wt=e.tags[a],xt=void 0;wt===!0?xt=oe.makeSpan(["eqn-num"],[],r):wt===!1?xt=oe.makeSpan([],[],r):xt=oe.makeSpan([],Aa(wt,r,!0),r),xt.depth=yt.depth,xt.height=yt.height,mt.push({type:"elem",elem:xt,shift:Vt})}for(n=0,dt=0;n<p||dt<bt.length;++n,++dt){for(var ke=bt[dt]||{},ar=!0;ke.type==="separator";){if(ar||(ft=oe.makeSpan(["arraycolsep"],[]),ft.style.width=Le(r.fontMetrics().doubleRuleSep),$e.push(ft)),ke.separator==="|"||ke.separator===":"){var gr=ke.separator==="|"?"solid":"dashed",Pt=oe.makeSpan(["vertical-separator"],[],r);Pt.style.height=Le(de),Pt.style.borderRightWidth=Le(_),Pt.style.borderRightStyle=gr,Pt.style.margin="0 "+Le(-_/2);var kt=de-ze;kt&&(Pt.style.verticalAlign=Le(-kt)),$e.push(Pt)}else throw new Ne("Invalid separator type: "+ke.separator);dt++,ke=bt[dt]||{},ar=!1}if(!(n>=p)){var _t=void 0;(n>0||e.hskipBeforeAndAfter)&&(_t=Mt.deflt(ke.pregap,y),_t!==0&&(ft=oe.makeSpan(["arraycolsep"],[]),ft.style.width=Le(_t),$e.push(ft)));var We=[];for(a=0;a<o;++a){var ct=g[a],Lt=ct[n];if(Lt){var ht=ct.pos-ze;Lt.depth=ct.depth,Lt.height=ct.height,We.push({type:"elem",elem:Lt,shift:ht})}}We=oe.makeVList({positionType:"individualShift",children:We},r),We=oe.makeSpan(["col-align-"+(ke.align||"c")],[We]),$e.push(We),(n<p-1||e.hskipBeforeAndAfter)&&(_t=Mt.deflt(ke.postgap,y),_t!==0&&(ft=oe.makeSpan(["arraycolsep"],[]),ft.style.width=Le(_t),$e.push(ft)))}}if(g=oe.makeSpan(["mtable"],$e),v.length>0){for(var Rt=oe.makeLineSpan("hline",r,_),jt=oe.makeLineSpan("hdashline",r,_),Lr=[{type:"elem",elem:g,shift:0}];v.length>0;){var tr=v.pop(),mr=tr.pos-ze;tr.isDashed?Lr.push({type:"elem",elem:jt,shift:mr}):Lr.push({type:"elem",elem:Rt,shift:mr})}g=oe.makeVList({positionType:"individualShift",children:Lr},r)}if(mt.length===0)return oe.makeSpan(["mord"],[g],r);var Mr=oe.makeVList({positionType:"individualShift",children:mt},r);return Mr=oe.makeSpan(["tag"],[Mr],r),oe.makeFragment([g,Mr])},Cg={c:"center ",l:"left ",r:"right "},qn=function(e,r){for(var a=[],n=new Ce.MathNode("mtd",[],["mtr-glue"]),o=new Ce.MathNode("mtd",[],["mml-eqn-num"]),l=0;l<e.body.length;l++){for(var p=e.body[l],g=[],v=0;v<p.length;v++)g.push(new Ce.MathNode("mtd",[$r(p[v],r)]));e.tags&&e.tags[l]&&(g.unshift(n),g.push(n),e.leqno?g.unshift(o):g.push(o)),a.push(new Ce.MathNode("mtr",g))}var _=new Ce.MathNode("mtable",a),z=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);_.setAttribute("rowspacing",Le(z));var y="",D="";if(e.cols&&e.cols.length>0){var I=e.cols,L="",U=!1,j=0,we=I.length;I[0].type==="separator"&&(y+="top ",j=1),I[I.length-1].type==="separator"&&(y+="bottom ",we-=1);for(var de=j;de<we;de++)I[de].type==="align"?(D+=Cg[I[de].align],U&&(L+="none "),U=!0):I[de].type==="separator"&&U&&(L+=I[de].separator==="|"?"solid ":"dashed ",U=!1);_.setAttribute("columnalign",D.trim()),/[sd]/.test(L)&&_.setAttribute("columnlines",L.trim())}if(e.colSeparationType==="align"){for(var xe=e.cols||[],te="",Oe=1;Oe<xe.length;Oe++)te+=Oe%2?"0em ":"1em ";_.setAttribute("columnspacing",te.trim())}else e.colSeparationType==="alignat"||e.colSeparationType==="gather"?_.setAttribute("columnspacing","0em"):e.colSeparationType==="small"?_.setAttribute("columnspacing","0.2778em"):e.colSeparationType==="CD"?_.setAttribute("columnspacing","0.5em"):_.setAttribute("columnspacing","1em");var E="",$=e.hLinesBeforeRow;y+=$[0].length>0?"left ":"",y+=$[$.length-1].length>0?"right ":"";for(var ee=1;ee<$.length-1;ee++)E+=$[ee].length===0?"none ":$[ee][0]?"dashed ":"solid ";return/[sd]/.test(E)&&_.setAttribute("rowlines",E.trim()),y!==""&&(_=new Ce.MathNode("menclose",[_]),_.setAttribute("notation",y.trim())),e.arraystretch&&e.arraystretch<1&&(_=new Ce.MathNode("mstyle",[_]),_.setAttribute("scriptlevel","1")),_},op=function(e,r){e.envName.indexOf("ed")===-1&&Ss(e);var a=[],n=e.envName.indexOf("at")>-1?"alignat":"align",o=e.envName==="split",l=bi(e.parser,{cols:a,addJot:!0,autoTag:o?void 0:u0(e.envName),emptySingleRow:!0,colSeparationType:n,maxNumCols:o?2:void 0,leqno:e.parser.settings.leqno},"display"),p,g=0,v={type:"ordgroup",mode:e.mode,body:[]};if(r[0]&&r[0].type==="ordgroup"){for(var _="",z=0;z<r[0].body.length;z++){var y=Xt(r[0].body[z],"textord");_+=y.text}p=Number(_),g=p*2}var D=!g;l.body.forEach(function(j){for(var we=1;we<j.length;we+=2){var de=Xt(j[we],"styling"),xe=Xt(de.body[0],"ordgroup");xe.body.unshift(v)}if(D)g<j.length&&(g=j.length);else{var te=j.length/2;if(p<te)throw new Ne("Too many math in a row: "+("expected "+p+", but got "+te),j[0])}});for(var I=0;I<g;++I){var L="r",U=0;I%2===1?L="l":I>0&&D&&(U=1),a[I]={type:"align",align:L,pregap:U,postgap:0}}return l.colSeparationType=D?"align":"alignat",l};Ln({type:"array",names:["array","darray"],props:{numArgs:1},handler(t,e){var r=xs(e[0]),a=r?[e[0]]:Xt(e[0],"ordgroup").body,n=a.map(function(l){var p=i0(l),g=p.text;if("lcr".indexOf(g)!==-1)return{type:"align",align:g};if(g==="|")return{type:"separator",separator:"|"};if(g===":")return{type:"separator",separator:":"};throw new Ne("Unknown column alignment: "+g,l)}),o={cols:n,hskipBeforeAndAfter:!0,maxNumCols:n.length};return bi(t.parser,o,d0(t.envName))},htmlBuilder:Hn,mathmlBuilder:qn});Ln({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(t){var e={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[t.envName.replace("*","")],r="c",a={hskipBeforeAndAfter:!1,cols:[{type:"align",align:r}]};if(t.envName.charAt(t.envName.length-1)==="*"){var n=t.parser;if(n.consumeSpaces(),n.fetch().text==="["){if(n.consume(),n.consumeSpaces(),r=n.fetch().text,"lcr".indexOf(r)===-1)throw new Ne("Expected l or c or r",n.nextToken);n.consume(),n.consumeSpaces(),n.expect("]"),n.consume(),a.cols=[{type:"align",align:r}]}}var o=bi(t.parser,a,d0(t.envName)),l=Math.max(0,...o.body.map(p=>p.length));return o.cols=new Array(l).fill({type:"align",align:r}),e?{type:"leftright",mode:t.mode,body:[o],left:e[0],right:e[1],rightColor:void 0}:o},htmlBuilder:Hn,mathmlBuilder:qn});Ln({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(t){var e={arraystretch:.5},r=bi(t.parser,e,"script");return r.colSeparationType="small",r},htmlBuilder:Hn,mathmlBuilder:qn});Ln({type:"array",names:["subarray"],props:{numArgs:1},handler(t,e){var r=xs(e[0]),a=r?[e[0]]:Xt(e[0],"ordgroup").body,n=a.map(function(l){var p=i0(l),g=p.text;if("lc".indexOf(g)!==-1)return{type:"align",align:g};throw new Ne("Unknown column alignment: "+g,l)});if(n.length>1)throw new Ne("{subarray} can contain only one column");var o={cols:n,hskipBeforeAndAfter:!1,arraystretch:.5};if(o=bi(t.parser,o,"script"),o.body.length>0&&o.body[0].length>1)throw new Ne("{subarray} can contain only one column");return o},htmlBuilder:Hn,mathmlBuilder:qn});Ln({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(t){var e={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},r=bi(t.parser,e,d0(t.envName));return{type:"leftright",mode:t.mode,body:[r],left:t.envName.indexOf("r")>-1?".":"\\{",right:t.envName.indexOf("r")>-1?"\\}":".",rightColor:void 0}},htmlBuilder:Hn,mathmlBuilder:qn});Ln({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:op,htmlBuilder:Hn,mathmlBuilder:qn});Ln({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(t){Mt.contains(["gather","gather*"],t.envName)&&Ss(t);var e={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:u0(t.envName),emptySingleRow:!0,leqno:t.parser.settings.leqno};return bi(t.parser,e,"display")},htmlBuilder:Hn,mathmlBuilder:qn});Ln({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:op,htmlBuilder:Hn,mathmlBuilder:qn});Ln({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(t){Ss(t);var e={autoTag:u0(t.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:t.parser.settings.leqno};return bi(t.parser,e,"display")},htmlBuilder:Hn,mathmlBuilder:qn});Ln({type:"array",names:["CD"],props:{numArgs:0},handler(t){return Ss(t),fg(t.parser)},htmlBuilder:Hn,mathmlBuilder:qn});C("\\nonumber","\\gdef\\@eqnsw{0}");C("\\notag","\\nonumber");Je({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(t,e){throw new Ne(t.funcName+" valid only within array environment")}});var dd=np;Je({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(t,e){var{parser:r,funcName:a}=t,n=e[0];if(n.type!=="ordgroup")throw new Ne("Invalid environment name",n);for(var o="",l=0;l<n.body.length;++l)o+=Xt(n.body[l],"textord").text;if(a==="\\begin"){if(!dd.hasOwnProperty(o))throw new Ne("No such environment: "+o,n);var p=dd[o],{args:g,optArgs:v}=r.parseArguments("\\begin{"+o+"}",p),_={mode:r.mode,envName:o,parser:r},z=p.handler(_,g,v);r.expect("\\end",!1);var y=r.nextToken,D=Xt(r.parseFunction(),"environment");if(D.name!==o)throw new Ne("Mismatch: \\begin{"+o+"} matched by \\end{"+D.name+"}",y);return z}return{type:"environment",mode:r.mode,name:o,nameGroup:n}}});var sp=(t,e)=>{var r=t.font,a=e.withFont(r);return xr(t.body,a)},lp=(t,e)=>{var r=t.font,a=e.withFont(r);return $r(t.body,a)},pd={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak","\\bm":"\\boldsymbol"};Je({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(t,e)=>{var{parser:r,funcName:a}=t,n=gs(e[0]),o=a;return o in pd&&(o=pd[o]),{type:"font",mode:r.mode,font:o.slice(1),body:n}},htmlBuilder:sp,mathmlBuilder:lp});Je({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(t,e)=>{var{parser:r}=t,a=e[0],n=Mt.isCharacterBox(a);return{type:"mclass",mode:r.mode,mclass:ks(a),body:[{type:"font",mode:r.mode,font:"boldsymbol",body:a}],isCharacterBox:n}}});Je({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(t,e)=>{var{parser:r,funcName:a,breakOnTokenText:n}=t,{mode:o}=r,l=r.parseExpression(!0,n),p="math"+a.slice(1);return{type:"font",mode:o,font:p,body:{type:"ordgroup",mode:r.mode,body:l}}},htmlBuilder:sp,mathmlBuilder:lp});var cp=(t,e)=>{var r=e;return t==="display"?r=r.id>=zt.SCRIPT.id?r.text():zt.DISPLAY:t==="text"&&r.size===zt.DISPLAY.size?r=zt.TEXT:t==="script"?r=zt.SCRIPT:t==="scriptscript"&&(r=zt.SCRIPTSCRIPT),r},p0=(t,e)=>{var r=cp(t.size,e.style),a=r.fracNum(),n=r.fracDen(),o;o=e.havingStyle(a);var l=xr(t.numer,o,e);if(t.continued){var p=8.5/e.fontMetrics().ptPerEm,g=3.5/e.fontMetrics().ptPerEm;l.height=l.height<p?p:l.height,l.depth=l.depth<g?g:l.depth}o=e.havingStyle(n);var v=xr(t.denom,o,e),_,z,y;t.hasBarLine?(t.barSize?(z=oa(t.barSize,e),_=oe.makeLineSpan("frac-line",e,z)):_=oe.makeLineSpan("frac-line",e),z=_.height,y=_.height):(_=null,z=0,y=e.fontMetrics().defaultRuleThickness);var D,I,L;r.size===zt.DISPLAY.size||t.size==="display"?(D=e.fontMetrics().num1,z>0?I=3*y:I=7*y,L=e.fontMetrics().denom1):(z>0?(D=e.fontMetrics().num2,I=y):(D=e.fontMetrics().num3,I=3*y),L=e.fontMetrics().denom2);var U;if(_){var we=e.fontMetrics().axisHeight;D-l.depth-(we+.5*z)<I&&(D+=I-(D-l.depth-(we+.5*z))),we-.5*z-(v.height-L)<I&&(L+=I-(we-.5*z-(v.height-L)));var de=-(we-.5*z);U=oe.makeVList({positionType:"individualShift",children:[{type:"elem",elem:v,shift:L},{type:"elem",elem:_,shift:de},{type:"elem",elem:l,shift:-D}]},e)}else{var j=D-l.depth-(v.height-L);j<I&&(D+=.5*(I-j),L+=.5*(I-j)),U=oe.makeVList({positionType:"individualShift",children:[{type:"elem",elem:v,shift:L},{type:"elem",elem:l,shift:-D}]},e)}o=e.havingStyle(r),U.height*=o.sizeMultiplier/e.sizeMultiplier,U.depth*=o.sizeMultiplier/e.sizeMultiplier;var xe;r.size===zt.DISPLAY.size?xe=e.fontMetrics().delim1:r.size===zt.SCRIPTSCRIPT.size?xe=e.havingStyle(zt.SCRIPT).fontMetrics().delim2:xe=e.fontMetrics().delim2;var te,Oe;return t.leftDelim==null?te=Ao(e,["mopen"]):te=Zn.customSizedDelim(t.leftDelim,xe,!0,e.havingStyle(r),t.mode,["mopen"]),t.continued?Oe=oe.makeSpan([]):t.rightDelim==null?Oe=Ao(e,["mclose"]):Oe=Zn.customSizedDelim(t.rightDelim,xe,!0,e.havingStyle(r),t.mode,["mclose"]),oe.makeSpan(["mord"].concat(o.sizingClasses(e)),[te,oe.makeSpan(["mfrac"],[U]),Oe],e)},f0=(t,e)=>{var r=new Ce.MathNode("mfrac",[$r(t.numer,e),$r(t.denom,e)]);if(!t.hasBarLine)r.setAttribute("linethickness","0px");else if(t.barSize){var a=oa(t.barSize,e);r.setAttribute("linethickness",Le(a))}var n=cp(t.size,e.style);if(n.size!==e.style.size){r=new Ce.MathNode("mstyle",[r]);var o=n.size===zt.DISPLAY.size?"true":"false";r.setAttribute("displaystyle",o),r.setAttribute("scriptlevel","0")}if(t.leftDelim!=null||t.rightDelim!=null){var l=[];if(t.leftDelim!=null){var p=new Ce.MathNode("mo",[new Ce.TextNode(t.leftDelim.replace("\\",""))]);p.setAttribute("fence","true"),l.push(p)}if(l.push(r),t.rightDelim!=null){var g=new Ce.MathNode("mo",[new Ce.TextNode(t.rightDelim.replace("\\",""))]);g.setAttribute("fence","true"),l.push(g)}return a0(l)}return r};Je({type:"genfrac",names:["\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(t,e)=>{var{parser:r,funcName:a}=t,n=e[0],o=e[1],l,p=null,g=null,v="auto";switch(a){case"\\dfrac":case"\\frac":case"\\tfrac":l=!0;break;case"\\\\atopfrac":l=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":l=!1,p="(",g=")";break;case"\\\\bracefrac":l=!1,p="\\{",g="\\}";break;case"\\\\brackfrac":l=!1,p="[",g="]";break;default:throw new Error("Unrecognized genfrac command")}switch(a){case"\\dfrac":case"\\dbinom":v="display";break;case"\\tfrac":case"\\tbinom":v="text";break}return{type:"genfrac",mode:r.mode,continued:!1,numer:n,denom:o,hasBarLine:l,leftDelim:p,rightDelim:g,size:v,barSize:null}},htmlBuilder:p0,mathmlBuilder:f0});Je({type:"genfrac",names:["\\cfrac"],props:{numArgs:2},handler:(t,e)=>{var{parser:r,funcName:a}=t,n=e[0],o=e[1];return{type:"genfrac",mode:r.mode,continued:!0,numer:n,denom:o,hasBarLine:!0,leftDelim:null,rightDelim:null,size:"display",barSize:null}}});Je({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(t){var{parser:e,funcName:r,token:a}=t,n;switch(r){case"\\over":n="\\frac";break;case"\\choose":n="\\binom";break;case"\\atop":n="\\\\atopfrac";break;case"\\brace":n="\\\\bracefrac";break;case"\\brack":n="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:e.mode,replaceWith:n,token:a}}});var fd=["display","text","script","scriptscript"],md=function(e){var r=null;return e.length>0&&(r=e,r=r==="."?null:r),r};Je({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(t,e){var{parser:r}=t,a=e[4],n=e[5],o=gs(e[0]),l=o.type==="atom"&&o.family==="open"?md(o.text):null,p=gs(e[1]),g=p.type==="atom"&&p.family==="close"?md(p.text):null,v=Xt(e[2],"size"),_,z=null;v.isBlank?_=!0:(z=v.value,_=z.number>0);var y="auto",D=e[3];if(D.type==="ordgroup"){if(D.body.length>0){var I=Xt(D.body[0],"textord");y=fd[Number(I.text)]}}else D=Xt(D,"textord"),y=fd[Number(D.text)];return{type:"genfrac",mode:r.mode,numer:a,denom:n,continued:!1,hasBarLine:_,barSize:z,leftDelim:l,rightDelim:g,size:y}},htmlBuilder:p0,mathmlBuilder:f0});Je({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(t,e){var{parser:r,funcName:a,token:n}=t;return{type:"infix",mode:r.mode,replaceWith:"\\\\abovefrac",size:Xt(e[0],"size").value,token:n}}});Je({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(t,e)=>{var{parser:r,funcName:a}=t,n=e[0],o=i1(Xt(e[1],"infix").size),l=e[2],p=o.number>0;return{type:"genfrac",mode:r.mode,numer:n,denom:l,continued:!1,hasBarLine:p,barSize:o,leftDelim:null,rightDelim:null,size:"auto"}},htmlBuilder:p0,mathmlBuilder:f0});var up=(t,e)=>{var r=e.style,a,n;t.type==="supsub"?(a=t.sup?xr(t.sup,e.havingStyle(r.sup()),e):xr(t.sub,e.havingStyle(r.sub()),e),n=Xt(t.base,"horizBrace")):n=Xt(t,"horizBrace");var o=xr(n.base,e.havingBaseStyle(zt.DISPLAY)),l=ti.svgSpan(n,e),p;if(n.isOver?(p=oe.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:o},{type:"kern",size:.1},{type:"elem",elem:l}]},e),p.children[0].children[0].children[1].classes.push("svg-align")):(p=oe.makeVList({positionType:"bottom",positionData:o.depth+.1+l.height,children:[{type:"elem",elem:l},{type:"kern",size:.1},{type:"elem",elem:o}]},e),p.children[0].children[0].children[0].classes.push("svg-align")),a){var g=oe.makeSpan(["mord",n.isOver?"mover":"munder"],[p],e);n.isOver?p=oe.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:g},{type:"kern",size:.2},{type:"elem",elem:a}]},e):p=oe.makeVList({positionType:"bottom",positionData:g.depth+.2+a.height+a.depth,children:[{type:"elem",elem:a},{type:"kern",size:.2},{type:"elem",elem:g}]},e)}return oe.makeSpan(["mord",n.isOver?"mover":"munder"],[p],e)},Tg=(t,e)=>{var r=ti.mathMLnode(t.label);return new Ce.MathNode(t.isOver?"mover":"munder",[$r(t.base,e),r])};Je({type:"horizBrace",names:["\\overbrace","\\underbrace"],props:{numArgs:1},handler(t,e){var{parser:r,funcName:a}=t;return{type:"horizBrace",mode:r.mode,label:a,isOver:/^\\over/.test(a),base:e[0]}},htmlBuilder:up,mathmlBuilder:Tg});Je({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(t,e)=>{var{parser:r}=t,a=e[1],n=Xt(e[0],"url").url;return r.settings.isTrusted({command:"\\href",url:n})?{type:"href",mode:r.mode,href:n,body:va(a)}:r.formatUnsupportedCmd("\\href")},htmlBuilder:(t,e)=>{var r=Aa(t.body,e,!1);return oe.makeAnchor(t.href,[],r,e)},mathmlBuilder:(t,e)=>{var r=vi(t.body,e);return r instanceof Ya||(r=new Ya("mrow",[r])),r.setAttribute("href",t.href),r}});Je({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(t,e)=>{var{parser:r}=t,a=Xt(e[0],"url").url;if(!r.settings.isTrusted({command:"\\url",url:a}))return r.formatUnsupportedCmd("\\url");for(var n=[],o=0;o<a.length;o++){var l=a[o];l==="~"&&(l="\\textasciitilde"),n.push({type:"textord",mode:"text",text:l})}var p={type:"text",mode:r.mode,font:"\\texttt",body:n};return{type:"href",mode:r.mode,href:a,body:va(p)}}});Je({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(t,e){var{parser:r}=t;return{type:"hbox",mode:r.mode,body:va(e[0])}},htmlBuilder(t,e){var r=Aa(t.body,e,!1);return oe.makeFragment(r)},mathmlBuilder(t,e){return new Ce.MathNode("mrow",an(t.body,e))}});Je({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(t,e)=>{var{parser:r,funcName:a,token:n}=t,o=Xt(e[0],"raw").string,l=e[1];r.settings.strict&&r.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var p,g={};switch(a){case"\\htmlClass":g.class=o,p={command:"\\htmlClass",class:o};break;case"\\htmlId":g.id=o,p={command:"\\htmlId",id:o};break;case"\\htmlStyle":g.style=o,p={command:"\\htmlStyle",style:o};break;case"\\htmlData":{for(var v=o.split(","),_=0;_<v.length;_++){var z=v[_].split("=");if(z.length!==2)throw new Ne("Error parsing key-value for \\htmlData");g["data-"+z[0].trim()]=z[1].trim()}p={command:"\\htmlData",attributes:g};break}default:throw new Error("Unrecognized html command")}return r.settings.isTrusted(p)?{type:"html",mode:r.mode,attributes:g,body:va(l)}:r.formatUnsupportedCmd(a)},htmlBuilder:(t,e)=>{var r=Aa(t.body,e,!1),a=["enclosing"];t.attributes.class&&a.push(...t.attributes.class.trim().split(/\s+/));var n=oe.makeSpan(a,r,e);for(var o in t.attributes)o!=="class"&&t.attributes.hasOwnProperty(o)&&n.setAttribute(o,t.attributes[o]);return n},mathmlBuilder:(t,e)=>vi(t.body,e)});Je({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInText:!0},handler:(t,e)=>{var{parser:r}=t;return{type:"htmlmathml",mode:r.mode,html:va(e[0]),mathml:va(e[1])}},htmlBuilder:(t,e)=>{var r=Aa(t.html,e,!1);return oe.makeFragment(r)},mathmlBuilder:(t,e)=>vi(t.mathml,e)});var Ll=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};var r=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!r)throw new Ne("Invalid size: '"+e+"' in \\includegraphics");var a={number:+(r[1]+r[2]),unit:r[3]};if(!zd(a))throw new Ne("Invalid unit: '"+a.unit+"' in \\includegraphics.");return a};Je({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(t,e,r)=>{var{parser:a}=t,n={number:0,unit:"em"},o={number:.9,unit:"em"},l={number:0,unit:"em"},p="";if(r[0])for(var g=Xt(r[0],"raw").string,v=g.split(","),_=0;_<v.length;_++){var z=v[_].split("=");if(z.length===2){var y=z[1].trim();switch(z[0].trim()){case"alt":p=y;break;case"width":n=Ll(y);break;case"height":o=Ll(y);break;case"totalheight":l=Ll(y);break;default:throw new Ne("Invalid key: '"+z[0]+"' in \\includegraphics.")}}}var D=Xt(e[0],"url").url;return p===""&&(p=D,p=p.replace(/^.*[\\/]/,""),p=p.substring(0,p.lastIndexOf("."))),a.settings.isTrusted({command:"\\includegraphics",url:D})?{type:"includegraphics",mode:a.mode,alt:p,width:n,height:o,totalheight:l,src:D}:a.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(t,e)=>{var r=oa(t.height,e),a=0;t.totalheight.number>0&&(a=oa(t.totalheight,e)-r);var n=0;t.width.number>0&&(n=oa(t.width,e));var o={height:Le(r+a)};n>0&&(o.width=Le(n)),a>0&&(o.verticalAlign=Le(-a));var l=new Fl(t.src,t.alt,o);return l.height=r,l.depth=a,l},mathmlBuilder:(t,e)=>{var r=new Ce.MathNode("mglyph",[]);r.setAttribute("alt",t.alt);var a=oa(t.height,e),n=0;if(t.totalheight.number>0&&(n=oa(t.totalheight,e)-a,r.setAttribute("valign",Le(-n))),r.setAttribute("height",Le(a+n)),t.width.number>0){var o=oa(t.width,e);r.setAttribute("width",Le(o))}return r.setAttribute("src",t.src),r}});Je({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(t,e){var{parser:r,funcName:a}=t,n=Xt(e[0],"size");if(r.settings.strict){var o=a[1]==="m",l=n.value.unit==="mu";o?(l||r.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" supports only mu units, "+("not "+n.value.unit+" units")),r.mode!=="math"&&r.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" works only in math mode")):l&&r.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+a+" doesn't support mu units")}return{type:"kern",mode:r.mode,dimension:n.value}},htmlBuilder(t,e){return oe.makeGlue(t.dimension,e)},mathmlBuilder(t,e){var r=oa(t.dimension,e);return new Ce.SpaceNode(r)}});Je({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:r,funcName:a}=t,n=e[0];return{type:"lap",mode:r.mode,alignment:a.slice(5),body:n}},htmlBuilder:(t,e)=>{var r;t.alignment==="clap"?(r=oe.makeSpan([],[xr(t.body,e)]),r=oe.makeSpan(["inner"],[r],e)):r=oe.makeSpan(["inner"],[xr(t.body,e)]);var a=oe.makeSpan(["fix"],[]),n=oe.makeSpan([t.alignment],[r,a],e),o=oe.makeSpan(["strut"]);return o.style.height=Le(n.height+n.depth),n.depth&&(o.style.verticalAlign=Le(-n.depth)),n.children.unshift(o),n=oe.makeSpan(["thinbox"],[n],e),oe.makeSpan(["mord","vbox"],[n],e)},mathmlBuilder:(t,e)=>{var r=new Ce.MathNode("mpadded",[$r(t.body,e)]);if(t.alignment!=="rlap"){var a=t.alignment==="llap"?"-1":"-0.5";r.setAttribute("lspace",a+"width")}return r.setAttribute("width","0px"),r}});Je({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(t,e){var{funcName:r,parser:a}=t,n=a.mode;a.switchMode("math");var o=r==="\\("?"\\)":"$",l=a.parseExpression(!1,o);return a.expect(o),a.switchMode(n),{type:"styling",mode:a.mode,style:"text",body:l}}});Je({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(t,e){throw new Ne("Mismatched "+t.funcName)}});var hd=(t,e)=>{switch(e.style.size){case zt.DISPLAY.size:return t.display;case zt.TEXT.size:return t.text;case zt.SCRIPT.size:return t.script;case zt.SCRIPTSCRIPT.size:return t.scriptscript;default:return t.text}};Je({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(t,e)=>{var{parser:r}=t;return{type:"mathchoice",mode:r.mode,display:va(e[0]),text:va(e[1]),script:va(e[2]),scriptscript:va(e[3])}},htmlBuilder:(t,e)=>{var r=hd(t,e),a=Aa(r,e,!1);return oe.makeFragment(a)},mathmlBuilder:(t,e)=>{var r=hd(t,e);return vi(r,e)}});var dp=(t,e,r,a,n,o,l)=>{t=oe.makeSpan([],[t]);var p=r&&Mt.isCharacterBox(r),g,v;if(e){var _=xr(e,a.havingStyle(n.sup()),a);v={elem:_,kern:Math.max(a.fontMetrics().bigOpSpacing1,a.fontMetrics().bigOpSpacing3-_.depth)}}if(r){var z=xr(r,a.havingStyle(n.sub()),a);g={elem:z,kern:Math.max(a.fontMetrics().bigOpSpacing2,a.fontMetrics().bigOpSpacing4-z.height)}}var y;if(v&&g){var D=a.fontMetrics().bigOpSpacing5+g.elem.height+g.elem.depth+g.kern+t.depth+l;y=oe.makeVList({positionType:"bottom",positionData:D,children:[{type:"kern",size:a.fontMetrics().bigOpSpacing5},{type:"elem",elem:g.elem,marginLeft:Le(-o)},{type:"kern",size:g.kern},{type:"elem",elem:t},{type:"kern",size:v.kern},{type:"elem",elem:v.elem,marginLeft:Le(o)},{type:"kern",size:a.fontMetrics().bigOpSpacing5}]},a)}else if(g){var I=t.height-l;y=oe.makeVList({positionType:"top",positionData:I,children:[{type:"kern",size:a.fontMetrics().bigOpSpacing5},{type:"elem",elem:g.elem,marginLeft:Le(-o)},{type:"kern",size:g.kern},{type:"elem",elem:t}]},a)}else if(v){var L=t.depth+l;y=oe.makeVList({positionType:"bottom",positionData:L,children:[{type:"elem",elem:t},{type:"kern",size:v.kern},{type:"elem",elem:v.elem,marginLeft:Le(o)},{type:"kern",size:a.fontMetrics().bigOpSpacing5}]},a)}else return t;var U=[y];if(g&&o!==0&&!p){var j=oe.makeSpan(["mspace"],[],a);j.style.marginRight=Le(o),U.unshift(j)}return oe.makeSpan(["mop","op-limits"],U,a)},pp=["\\smallint"],Ki=(t,e)=>{var r,a,n=!1,o;t.type==="supsub"?(r=t.sup,a=t.sub,o=Xt(t.base,"op"),n=!0):o=Xt(t,"op");var l=e.style,p=!1;l.size===zt.DISPLAY.size&&o.symbol&&!Mt.contains(pp,o.name)&&(p=!0);var g;if(o.symbol){var v=p?"Size2-Regular":"Size1-Regular",_="";if((o.name==="\\oiint"||o.name==="\\oiiint")&&(_=o.name.slice(1),o.name=_==="oiint"?"\\iint":"\\iiint"),g=oe.makeSymbol(o.name,v,"math",e,["mop","op-symbol",p?"large-op":"small-op"]),_.length>0){var z=g.italic,y=oe.staticSvg(_+"Size"+(p?"2":"1"),e);g=oe.makeVList({positionType:"individualShift",children:[{type:"elem",elem:g,shift:0},{type:"elem",elem:y,shift:p?.08:0}]},e),o.name="\\"+_,g.classes.unshift("mop"),g.italic=z}}else if(o.body){var D=Aa(o.body,e,!0);D.length===1&&D[0]instanceof rn?(g=D[0],g.classes[0]="mop"):g=oe.makeSpan(["mop"],D,e)}else{for(var I=[],L=1;L<o.name.length;L++)I.push(oe.mathsym(o.name[L],o.mode,e));g=oe.makeSpan(["mop"],I,e)}var U=0,j=0;return(g instanceof rn||o.name==="\\oiint"||o.name==="\\oiiint")&&!o.suppressBaseShift&&(U=(g.height-g.depth)/2-e.fontMetrics().axisHeight,j=g.italic),n?dp(g,r,a,e,l,j,U):(U&&(g.style.position="relative",g.style.top=Le(U)),g)},Co=(t,e)=>{var r;if(t.symbol)r=new Ya("mo",[bn(t.name,t.mode)]),Mt.contains(pp,t.name)&&r.setAttribute("largeop","false");else if(t.body)r=new Ya("mo",an(t.body,e));else{r=new Ya("mi",[new gn(t.name.slice(1))]);var a=new Ya("mo",[bn("\u2061","text")]);t.parentIsSupSub?r=new Ya("mrow",[r,a]):r=qd([r,a])}return r},zg={"\u220F":"\\prod","\u2210":"\\coprod","\u2211":"\\sum","\u22C0":"\\bigwedge","\u22C1":"\\bigvee","\u22C2":"\\bigcap","\u22C3":"\\bigcup","\u2A00":"\\bigodot","\u2A01":"\\bigoplus","\u2A02":"\\bigotimes","\u2A04":"\\biguplus","\u2A06":"\\bigsqcup"};Je({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","\u220F","\u2210","\u2211","\u22C0","\u22C1","\u22C2","\u22C3","\u2A00","\u2A01","\u2A02","\u2A04","\u2A06"],props:{numArgs:0},handler:(t,e)=>{var{parser:r,funcName:a}=t,n=a;return n.length===1&&(n=zg[n]),{type:"op",mode:r.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:n}},htmlBuilder:Ki,mathmlBuilder:Co});Je({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var{parser:r}=t,a=e[0];return{type:"op",mode:r.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:va(a)}},htmlBuilder:Ki,mathmlBuilder:Co});var Bg={"\u222B":"\\int","\u222C":"\\iint","\u222D":"\\iiint","\u222E":"\\oint","\u222F":"\\oiint","\u2230":"\\oiiint"};Je({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(t){var{parser:e,funcName:r}=t;return{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:r}},htmlBuilder:Ki,mathmlBuilder:Co});Je({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(t){var{parser:e,funcName:r}=t;return{type:"op",mode:e.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:r}},htmlBuilder:Ki,mathmlBuilder:Co});Je({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","\u222B","\u222C","\u222D","\u222E","\u222F","\u2230"],props:{numArgs:0},handler(t){var{parser:e,funcName:r}=t,a=r;return a.length===1&&(a=Bg[a]),{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:Ki,mathmlBuilder:Co});var fp=(t,e)=>{var r,a,n=!1,o;t.type==="supsub"?(r=t.sup,a=t.sub,o=Xt(t.base,"operatorname"),n=!0):o=Xt(t,"operatorname");var l;if(o.body.length>0){for(var p=o.body.map(z=>{var y=z.text;return typeof y=="string"?{type:"textord",mode:z.mode,text:y}:z}),g=Aa(p,e.withFont("mathrm"),!0),v=0;v<g.length;v++){var _=g[v];_ instanceof rn&&(_.text=_.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}l=oe.makeSpan(["mop"],g,e)}else l=oe.makeSpan(["mop"],[],e);return n?dp(l,r,a,e,e.style,0,0):l},Ng=(t,e)=>{for(var r=an(t.body,e.withFont("mathrm")),a=!0,n=0;n<r.length;n++){var o=r[n];if(!(o instanceof Ce.SpaceNode))if(o instanceof Ce.MathNode)switch(o.type){case"mi":case"mn":case"ms":case"mspace":case"mtext":break;case"mo":{var l=o.children[0];o.children.length===1&&l instanceof Ce.TextNode?l.text=l.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):a=!1;break}default:a=!1}else a=!1}if(a){var p=r.map(_=>_.toText()).join("");r=[new Ce.TextNode(p)]}var g=new Ce.MathNode("mi",r);g.setAttribute("mathvariant","normal");var v=new Ce.MathNode("mo",[bn("\u2061","text")]);return t.parentIsSupSub?new Ce.MathNode("mrow",[g,v]):Ce.newDocumentFragment([g,v])};Je({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(t,e)=>{var{parser:r,funcName:a}=t,n=e[0];return{type:"operatorname",mode:r.mode,body:va(n),alwaysHandleSupSub:a==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:fp,mathmlBuilder:Ng});C("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");Ni({type:"ordgroup",htmlBuilder(t,e){return t.semisimple?oe.makeFragment(Aa(t.body,e,!1)):oe.makeSpan(["mord"],Aa(t.body,e,!0),e)},mathmlBuilder(t,e){return vi(t.body,e,!0)}});Je({type:"overline",names:["\\overline"],props:{numArgs:1},handler(t,e){var{parser:r}=t,a=e[0];return{type:"overline",mode:r.mode,body:a}},htmlBuilder(t,e){var r=xr(t.body,e.havingCrampedStyle()),a=oe.makeLineSpan("overline-line",e),n=e.fontMetrics().defaultRuleThickness,o=oe.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:r},{type:"kern",size:3*n},{type:"elem",elem:a},{type:"kern",size:n}]},e);return oe.makeSpan(["mord","overline"],[o],e)},mathmlBuilder(t,e){var r=new Ce.MathNode("mo",[new Ce.TextNode("\u203E")]);r.setAttribute("stretchy","true");var a=new Ce.MathNode("mover",[$r(t.body,e),r]);return a.setAttribute("accent","true"),a}});Je({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:r}=t,a=e[0];return{type:"phantom",mode:r.mode,body:va(a)}},htmlBuilder:(t,e)=>{var r=Aa(t.body,e.withPhantom(),!1);return oe.makeFragment(r)},mathmlBuilder:(t,e)=>{var r=an(t.body,e);return new Ce.MathNode("mphantom",r)}});Je({type:"hphantom",names:["\\hphantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:r}=t,a=e[0];return{type:"hphantom",mode:r.mode,body:a}},htmlBuilder:(t,e)=>{var r=oe.makeSpan([],[xr(t.body,e.withPhantom())]);if(r.height=0,r.depth=0,r.children)for(var a=0;a<r.children.length;a++)r.children[a].height=0,r.children[a].depth=0;return r=oe.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:r}]},e),oe.makeSpan(["mord"],[r],e)},mathmlBuilder:(t,e)=>{var r=an(va(t.body),e),a=new Ce.MathNode("mphantom",r),n=new Ce.MathNode("mpadded",[a]);return n.setAttribute("height","0px"),n.setAttribute("depth","0px"),n}});Je({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:r}=t,a=e[0];return{type:"vphantom",mode:r.mode,body:a}},htmlBuilder:(t,e)=>{var r=oe.makeSpan(["inner"],[xr(t.body,e.withPhantom())]),a=oe.makeSpan(["fix"],[]);return oe.makeSpan(["mord","rlap"],[r,a],e)},mathmlBuilder:(t,e)=>{var r=an(va(t.body),e),a=new Ce.MathNode("mphantom",r),n=new Ce.MathNode("mpadded",[a]);return n.setAttribute("width","0px"),n}});Je({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(t,e){var{parser:r}=t,a=Xt(e[0],"size").value,n=e[1];return{type:"raisebox",mode:r.mode,dy:a,body:n}},htmlBuilder(t,e){var r=xr(t.body,e),a=oa(t.dy,e);return oe.makeVList({positionType:"shift",positionData:-a,children:[{type:"elem",elem:r}]},e)},mathmlBuilder(t,e){var r=new Ce.MathNode("mpadded",[$r(t.body,e)]),a=t.dy.number+t.dy.unit;return r.setAttribute("voffset",a),r}});Je({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(t){var{parser:e}=t;return{type:"internal",mode:e.mode}}});Je({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(t,e,r){var{parser:a}=t,n=r[0],o=Xt(e[0],"size"),l=Xt(e[1],"size");return{type:"rule",mode:a.mode,shift:n&&Xt(n,"size").value,width:o.value,height:l.value}},htmlBuilder(t,e){var r=oe.makeSpan(["mord","rule"],[],e),a=oa(t.width,e),n=oa(t.height,e),o=t.shift?oa(t.shift,e):0;return r.style.borderRightWidth=Le(a),r.style.borderTopWidth=Le(n),r.style.bottom=Le(o),r.width=a,r.height=n+o,r.depth=-o,r.maxFontSize=n*1.125*e.sizeMultiplier,r},mathmlBuilder(t,e){var r=oa(t.width,e),a=oa(t.height,e),n=t.shift?oa(t.shift,e):0,o=e.color&&e.getColor()||"black",l=new Ce.MathNode("mspace");l.setAttribute("mathbackground",o),l.setAttribute("width",Le(r)),l.setAttribute("height",Le(a));var p=new Ce.MathNode("mpadded",[l]);return n>=0?p.setAttribute("height",Le(n)):(p.setAttribute("height",Le(n)),p.setAttribute("depth",Le(-n))),p.setAttribute("voffset",Le(n)),p}});function mp(t,e,r){for(var a=Aa(t,e,!1),n=e.sizeMultiplier/r.sizeMultiplier,o=0;o<a.length;o++){var l=a[o].classes.indexOf("sizing");l<0?Array.prototype.push.apply(a[o].classes,e.sizingClasses(r)):a[o].classes[l+1]==="reset-size"+e.size&&(a[o].classes[l+1]="reset-size"+r.size),a[o].height*=n,a[o].depth*=n}return oe.makeFragment(a)}var gd=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],Ig=(t,e)=>{var r=e.havingSize(t.size);return mp(t.body,r,e)};Je({type:"sizing",names:gd,props:{numArgs:0,allowedInText:!0},handler:(t,e)=>{var{breakOnTokenText:r,funcName:a,parser:n}=t,o=n.parseExpression(!1,r);return{type:"sizing",mode:n.mode,size:gd.indexOf(a)+1,body:o}},htmlBuilder:Ig,mathmlBuilder:(t,e)=>{var r=e.havingSize(t.size),a=an(t.body,r),n=new Ce.MathNode("mstyle",a);return n.setAttribute("mathsize",Le(r.sizeMultiplier)),n}});Je({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(t,e,r)=>{var{parser:a}=t,n=!1,o=!1,l=r[0]&&Xt(r[0],"ordgroup");if(l)for(var p="",g=0;g<l.body.length;++g){var v=l.body[g];if(p=v.text,p==="t")n=!0;else if(p==="b")o=!0;else{n=!1,o=!1;break}}else n=!0,o=!0;var _=e[0];return{type:"smash",mode:a.mode,body:_,smashHeight:n,smashDepth:o}},htmlBuilder:(t,e)=>{var r=oe.makeSpan([],[xr(t.body,e)]);if(!t.smashHeight&&!t.smashDepth)return r;if(t.smashHeight&&(r.height=0,r.children))for(var a=0;a<r.children.length;a++)r.children[a].height=0;if(t.smashDepth&&(r.depth=0,r.children))for(var n=0;n<r.children.length;n++)r.children[n].depth=0;var o=oe.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:r}]},e);return oe.makeSpan(["mord"],[o],e)},mathmlBuilder:(t,e)=>{var r=new Ce.MathNode("mpadded",[$r(t.body,e)]);return t.smashHeight&&r.setAttribute("height","0px"),t.smashDepth&&r.setAttribute("depth","0px"),r}});Je({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(t,e,r){var{parser:a}=t,n=r[0],o=e[0];return{type:"sqrt",mode:a.mode,body:o,index:n}},htmlBuilder(t,e){var r=xr(t.body,e.havingCrampedStyle());r.height===0&&(r.height=e.fontMetrics().xHeight),r=oe.wrapFragment(r,e);var a=e.fontMetrics(),n=a.defaultRuleThickness,o=n;e.style.id<zt.TEXT.id&&(o=e.fontMetrics().xHeight);var l=n+o/4,p=r.height+r.depth+l+n,{span:g,ruleWidth:v,advanceWidth:_}=Zn.sqrtImage(p,e),z=g.height-v;z>r.height+r.depth+l&&(l=(l+z-r.height-r.depth)/2);var y=g.height-r.height-l-v;r.style.paddingLeft=Le(_);var D=oe.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:r,wrapperClasses:["svg-align"]},{type:"kern",size:-(r.height+y)},{type:"elem",elem:g},{type:"kern",size:v}]},e);if(t.index){var I=e.havingStyle(zt.SCRIPTSCRIPT),L=xr(t.index,I,e),U=.6*(D.height-D.depth),j=oe.makeVList({positionType:"shift",positionData:-U,children:[{type:"elem",elem:L}]},e),we=oe.makeSpan(["root"],[j]);return oe.makeSpan(["mord","sqrt"],[we,D],e)}else return oe.makeSpan(["mord","sqrt"],[D],e)},mathmlBuilder(t,e){var{body:r,index:a}=t;return a?new Ce.MathNode("mroot",[$r(r,e),$r(a,e)]):new Ce.MathNode("msqrt",[$r(r,e)])}});var vd={display:zt.DISPLAY,text:zt.TEXT,script:zt.SCRIPT,scriptscript:zt.SCRIPTSCRIPT};Je({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t,e){var{breakOnTokenText:r,funcName:a,parser:n}=t,o=n.parseExpression(!0,r),l=a.slice(1,a.length-5);return{type:"styling",mode:n.mode,style:l,body:o}},htmlBuilder(t,e){var r=vd[t.style],a=e.havingStyle(r).withFont("");return mp(t.body,a,e)},mathmlBuilder(t,e){var r=vd[t.style],a=e.havingStyle(r),n=an(t.body,a),o=new Ce.MathNode("mstyle",n),l={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},p=l[t.style];return o.setAttribute("scriptlevel",p[0]),o.setAttribute("displaystyle",p[1]),o}});var Dg=function(e,r){var a=e.base;if(a)if(a.type==="op"){var n=a.limits&&(r.style.size===zt.DISPLAY.size||a.alwaysHandleSupSub);return n?Ki:null}else if(a.type==="operatorname"){var o=a.alwaysHandleSupSub&&(r.style.size===zt.DISPLAY.size||a.limits);return o?fp:null}else{if(a.type==="accent")return Mt.isCharacterBox(a.base)?o0:null;if(a.type==="horizBrace"){var l=!e.sub;return l===a.isOver?up:null}else return null}else return null};Ni({type:"supsub",htmlBuilder(t,e){var r=Dg(t,e);if(r)return r(t,e);var{base:a,sup:n,sub:o}=t,l=xr(a,e),p,g,v=e.fontMetrics(),_=0,z=0,y=a&&Mt.isCharacterBox(a);if(n){var D=e.havingStyle(e.style.sup());p=xr(n,D,e),y||(_=l.height-D.fontMetrics().supDrop*D.sizeMultiplier/e.sizeMultiplier)}if(o){var I=e.havingStyle(e.style.sub());g=xr(o,I,e),y||(z=l.depth+I.fontMetrics().subDrop*I.sizeMultiplier/e.sizeMultiplier)}var L;e.style===zt.DISPLAY?L=v.sup1:e.style.cramped?L=v.sup3:L=v.sup2;var U=e.sizeMultiplier,j=Le(.5/v.ptPerEm/U),we=null;if(g){var de=t.base&&t.base.type==="op"&&t.base.name&&(t.base.name==="\\oiint"||t.base.name==="\\oiiint");(l instanceof rn||de)&&(we=Le(-l.italic))}var xe;if(p&&g){_=Math.max(_,L,p.depth+.25*v.xHeight),z=Math.max(z,v.sub2);var te=v.defaultRuleThickness,Oe=4*te;if(_-p.depth-(g.height-z)<Oe){z=Oe-(_-p.depth)+g.height;var E=.8*v.xHeight-(_-p.depth);E>0&&(_+=E,z-=E)}var $=[{type:"elem",elem:g,shift:z,marginRight:j,marginLeft:we},{type:"elem",elem:p,shift:-_,marginRight:j}];xe=oe.makeVList({positionType:"individualShift",children:$},e)}else if(g){z=Math.max(z,v.sub1,g.height-.8*v.xHeight);var ee=[{type:"elem",elem:g,marginLeft:we,marginRight:j}];xe=oe.makeVList({positionType:"shift",positionData:z,children:ee},e)}else if(p)_=Math.max(_,L,p.depth+.25*v.xHeight),xe=oe.makeVList({positionType:"shift",positionData:-_,children:[{type:"elem",elem:p,marginRight:j}]},e);else throw new Error("supsub must have either sup or sub.");var Ie=Ul(l,"right")||"mord";return oe.makeSpan([Ie],[l,oe.makeSpan(["msupsub"],[xe])],e)},mathmlBuilder(t,e){var r=!1,a,n;t.base&&t.base.type==="horizBrace"&&(n=!!t.sup,n===t.base.isOver&&(r=!0,a=t.base.isOver)),t.base&&(t.base.type==="op"||t.base.type==="operatorname")&&(t.base.parentIsSupSub=!0);var o=[$r(t.base,e)];t.sub&&o.push($r(t.sub,e)),t.sup&&o.push($r(t.sup,e));var l;if(r)l=a?"mover":"munder";else if(t.sub)if(t.sup){var v=t.base;v&&v.type==="op"&&v.limits&&e.style===zt.DISPLAY||v&&v.type==="operatorname"&&v.alwaysHandleSupSub&&(e.style===zt.DISPLAY||v.limits)?l="munderover":l="msubsup"}else{var g=t.base;g&&g.type==="op"&&g.limits&&(e.style===zt.DISPLAY||g.alwaysHandleSupSub)||g&&g.type==="operatorname"&&g.alwaysHandleSupSub&&(g.limits||e.style===zt.DISPLAY)?l="munder":l="msub"}else{var p=t.base;p&&p.type==="op"&&p.limits&&(e.style===zt.DISPLAY||p.alwaysHandleSupSub)||p&&p.type==="operatorname"&&p.alwaysHandleSupSub&&(p.limits||e.style===zt.DISPLAY)?l="mover":l="msup"}return new Ce.MathNode(l,o)}});Ni({type:"atom",htmlBuilder(t,e){return oe.mathsym(t.text,t.mode,e,["m"+t.family])},mathmlBuilder(t,e){var r=new Ce.MathNode("mo",[bn(t.text,t.mode)]);if(t.family==="bin"){var a=n0(t,e);a==="bold-italic"&&r.setAttribute("mathvariant",a)}else t.family==="punct"?r.setAttribute("separator","true"):(t.family==="open"||t.family==="close")&&r.setAttribute("stretchy","false");return r}});var hp={mi:"italic",mn:"normal",mtext:"normal"};Ni({type:"mathord",htmlBuilder(t,e){return oe.makeOrd(t,e,"mathord")},mathmlBuilder(t,e){var r=new Ce.MathNode("mi",[bn(t.text,t.mode,e)]),a=n0(t,e)||"italic";return a!==hp[r.type]&&r.setAttribute("mathvariant",a),r}});Ni({type:"textord",htmlBuilder(t,e){return oe.makeOrd(t,e,"textord")},mathmlBuilder(t,e){var r=bn(t.text,t.mode,e),a=n0(t,e)||"normal",n;return t.mode==="text"?n=new Ce.MathNode("mtext",[r]):/[0-9]/.test(t.text)?n=new Ce.MathNode("mn",[r]):t.text==="\\prime"?n=new Ce.MathNode("mo",[r]):n=new Ce.MathNode("mi",[r]),a!==hp[n.type]&&n.setAttribute("mathvariant",a),n}});var Hl={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},ql={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};Ni({type:"spacing",htmlBuilder(t,e){if(ql.hasOwnProperty(t.text)){var r=ql[t.text].className||"";if(t.mode==="text"){var a=oe.makeOrd(t,e,"textord");return a.classes.push(r),a}else return oe.makeSpan(["mspace",r],[oe.mathsym(t.text,t.mode,e)],e)}else{if(Hl.hasOwnProperty(t.text))return oe.makeSpan(["mspace",Hl[t.text]],[],e);throw new Ne('Unknown type of space "'+t.text+'"')}},mathmlBuilder(t,e){var r;if(ql.hasOwnProperty(t.text))r=new Ce.MathNode("mtext",[new Ce.TextNode("\xA0")]);else{if(Hl.hasOwnProperty(t.text))return new Ce.MathNode("mspace");throw new Ne('Unknown type of space "'+t.text+'"')}return r}});var bd=()=>{var t=new Ce.MathNode("mtd",[]);return t.setAttribute("width","50%"),t};Ni({type:"tag",mathmlBuilder(t,e){var r=new Ce.MathNode("mtable",[new Ce.MathNode("mtr",[bd(),new Ce.MathNode("mtd",[vi(t.body,e)]),bd(),new Ce.MathNode("mtd",[vi(t.tag,e)])])]);return r.setAttribute("width","100%"),r}});var yd={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},wd={"\\textbf":"textbf","\\textmd":"textmd"},Pg={"\\textit":"textit","\\textup":"textup"},xd=(t,e)=>{var r=t.font;if(r){if(yd[r])return e.withTextFontFamily(yd[r]);if(wd[r])return e.withTextFontWeight(wd[r]);if(r==="\\emph")return e.fontShape==="textit"?e.withTextFontShape("textup"):e.withTextFontShape("textit")}else return e;return e.withTextFontShape(Pg[r])};Je({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(t,e){var{parser:r,funcName:a}=t,n=e[0];return{type:"text",mode:r.mode,body:va(n),font:a}},htmlBuilder(t,e){var r=xd(t,e),a=Aa(t.body,r,!0);return oe.makeSpan(["mord","text"],a,r)},mathmlBuilder(t,e){var r=xd(t,e);return vi(t.body,r)}});Je({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:r}=t;return{type:"underline",mode:r.mode,body:e[0]}},htmlBuilder(t,e){var r=xr(t.body,e),a=oe.makeLineSpan("underline-line",e),n=e.fontMetrics().defaultRuleThickness,o=oe.makeVList({positionType:"top",positionData:r.height,children:[{type:"kern",size:n},{type:"elem",elem:a},{type:"kern",size:3*n},{type:"elem",elem:r}]},e);return oe.makeSpan(["mord","underline"],[o],e)},mathmlBuilder(t,e){var r=new Ce.MathNode("mo",[new Ce.TextNode("\u203E")]);r.setAttribute("stretchy","true");var a=new Ce.MathNode("munder",[$r(t.body,e),r]);return a.setAttribute("accentunder","true"),a}});Je({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(t,e){var{parser:r}=t;return{type:"vcenter",mode:r.mode,body:e[0]}},htmlBuilder(t,e){var r=xr(t.body,e),a=e.fontMetrics().axisHeight,n=.5*(r.height-a-(r.depth+a));return oe.makeVList({positionType:"shift",positionData:n,children:[{type:"elem",elem:r}]},e)},mathmlBuilder(t,e){return new Ce.MathNode("mpadded",[$r(t.body,e)],["vcenter"])}});Je({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(t,e,r){throw new Ne("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(t,e){for(var r=kd(t),a=[],n=e.havingStyle(e.style.text()),o=0;o<r.length;o++){var l=r[o];l==="~"&&(l="\\textasciitilde"),a.push(oe.makeSymbol(l,"Typewriter-Regular",t.mode,n,["mord","texttt"]))}return oe.makeSpan(["mord","text"].concat(n.sizingClasses(e)),oe.tryCombineChars(a),n)},mathmlBuilder(t,e){var r=new Ce.TextNode(kd(t)),a=new Ce.MathNode("mtext",[r]);return a.setAttribute("mathvariant","monospace"),a}});var kd=t=>t.body.replace(/ /g,t.star?"\u2423":"\xA0"),hi=Ld,gp=`[ \r
	]`,Eg="\\\\[a-zA-Z@]+",Rg="\\\\[^\uD800-\uDFFF]",Og="("+Eg+")"+gp+"*",Lg=`\\\\(
|[ \r	]+
?)[ \r	]*`,Jl="[\u0300-\u036F]",Hg=new RegExp(Jl+"+$"),qg="("+gp+"+)|"+(Lg+"|")+"([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]"+(Jl+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(Jl+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+Og)+("|"+Rg+")"),vs=class{constructor(e,r){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=r,this.tokenRegex=new RegExp(qg,"g"),this.catcodes={"%":14,"~":13}}setCatcode(e,r){this.catcodes[e]=r}lex(){var e=this.input,r=this.tokenRegex.lastIndex;if(r===e.length)return new vn("EOF",new cn(this,r,r));var a=this.tokenRegex.exec(e);if(a===null||a.index!==r)throw new Ne("Unexpected character: '"+e[r]+"'",new vn(e[r],new cn(this,r,r+1)));var n=a[6]||a[3]||(a[2]?"\\ ":" ");if(this.catcodes[n]===14){var o=e.indexOf(`
`,this.tokenRegex.lastIndex);return o===-1?(this.tokenRegex.lastIndex=e.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=o+1,this.lex()}return new vn(n,new cn(this,r,this.tokenRegex.lastIndex))}},Ql=class{constructor(e,r){e===void 0&&(e={}),r===void 0&&(r={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=r,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new Ne("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var e=this.undefStack.pop();for(var r in e)e.hasOwnProperty(r)&&(e[r]==null?delete this.current[r]:this.current[r]=e[r])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return this.current.hasOwnProperty(e)||this.builtins.hasOwnProperty(e)}get(e){return this.current.hasOwnProperty(e)?this.current[e]:this.builtins[e]}set(e,r,a){if(a===void 0&&(a=!1),a){for(var n=0;n<this.undefStack.length;n++)delete this.undefStack[n][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=r)}else{var o=this.undefStack[this.undefStack.length-1];o&&!o.hasOwnProperty(e)&&(o[e]=this.current[e])}r==null?delete this.current[e]:this.current[e]=r}},$g=ip;C("\\noexpand",function(t){var e=t.popToken();return t.isExpandable(e.text)&&(e.noexpand=!0,e.treatAsRelax=!0),{tokens:[e],numArgs:0}});C("\\expandafter",function(t){var e=t.popToken();return t.expandOnce(!0),{tokens:[e],numArgs:0}});C("\\@firstoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[0],numArgs:0}});C("\\@secondoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[1],numArgs:0}});C("\\@ifnextchar",function(t){var e=t.consumeArgs(3);t.consumeSpaces();var r=t.future();return e[0].length===1&&e[0][0].text===r.text?{tokens:e[1],numArgs:0}:{tokens:e[2],numArgs:0}});C("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");C("\\TextOrMath",function(t){var e=t.consumeArgs(2);return t.mode==="text"?{tokens:e[0],numArgs:0}:{tokens:e[1],numArgs:0}});var _d={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};C("\\char",function(t){var e=t.popToken(),r,a="";if(e.text==="'")r=8,e=t.popToken();else if(e.text==='"')r=16,e=t.popToken();else if(e.text==="`")if(e=t.popToken(),e.text[0]==="\\")a=e.text.charCodeAt(1);else{if(e.text==="EOF")throw new Ne("\\char` missing argument");a=e.text.charCodeAt(0)}else r=10;if(r){if(a=_d[e.text],a==null||a>=r)throw new Ne("Invalid base-"+r+" digit "+e.text);for(var n;(n=_d[t.future().text])!=null&&n<r;)a*=r,a+=n,t.popToken()}return"\\@char{"+a+"}"});var m0=(t,e,r,a)=>{var n=t.consumeArg().tokens;if(n.length!==1)throw new Ne("\\newcommand's first argument must be a macro name");var o=n[0].text,l=t.isDefined(o);if(l&&!e)throw new Ne("\\newcommand{"+o+"} attempting to redefine "+(o+"; use \\renewcommand"));if(!l&&!r)throw new Ne("\\renewcommand{"+o+"} when command "+o+" does not yet exist; use \\newcommand");var p=0;if(n=t.consumeArg().tokens,n.length===1&&n[0].text==="["){for(var g="",v=t.expandNextToken();v.text!=="]"&&v.text!=="EOF";)g+=v.text,v=t.expandNextToken();if(!g.match(/^\s*[0-9]+\s*$/))throw new Ne("Invalid number of arguments: "+g);p=parseInt(g),n=t.consumeArg().tokens}return l&&a||t.macros.set(o,{tokens:n,numArgs:p}),""};C("\\newcommand",t=>m0(t,!1,!0,!1));C("\\renewcommand",t=>m0(t,!0,!1,!1));C("\\providecommand",t=>m0(t,!0,!0,!0));C("\\message",t=>{var e=t.consumeArgs(1)[0];return console.log(e.reverse().map(r=>r.text).join("")),""});C("\\errmessage",t=>{var e=t.consumeArgs(1)[0];return console.error(e.reverse().map(r=>r.text).join("")),""});C("\\show",t=>{var e=t.popToken(),r=e.text;return console.log(e,t.macros.get(r),hi[r],Vr.math[r],Vr.text[r]),""});C("\\bgroup","{");C("\\egroup","}");C("~","\\nobreakspace");C("\\lq","`");C("\\rq","'");C("\\aa","\\r a");C("\\AA","\\r A");C("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`\xA9}");C("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");C("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}");C("\u212C","\\mathscr{B}");C("\u2130","\\mathscr{E}");C("\u2131","\\mathscr{F}");C("\u210B","\\mathscr{H}");C("\u2110","\\mathscr{I}");C("\u2112","\\mathscr{L}");C("\u2133","\\mathscr{M}");C("\u211B","\\mathscr{R}");C("\u212D","\\mathfrak{C}");C("\u210C","\\mathfrak{H}");C("\u2128","\\mathfrak{Z}");C("\\Bbbk","\\Bbb{k}");C("\xB7","\\cdotp");C("\\llap","\\mathllap{\\textrm{#1}}");C("\\rlap","\\mathrlap{\\textrm{#1}}");C("\\clap","\\mathclap{\\textrm{#1}}");C("\\mathstrut","\\vphantom{(}");C("\\underbar","\\underline{\\text{#1}}");C("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}}{\\char"338}');C("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}");C("\\ne","\\neq");C("\u2260","\\neq");C("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}");C("\u2209","\\notin");C("\u2258","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}");C("\u2259","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}");C("\u225A","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}");C("\u225B","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}");C("\u225D","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}");C("\u225E","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}");C("\u225F","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}");C("\u27C2","\\perp");C("\u203C","\\mathclose{!\\mkern-0.8mu!}");C("\u220C","\\notni");C("\u231C","\\ulcorner");C("\u231D","\\urcorner");C("\u231E","\\llcorner");C("\u231F","\\lrcorner");C("\xA9","\\copyright");C("\xAE","\\textregistered");C("\uFE0F","\\textregistered");C("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');C("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');C("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');C("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');C("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");C("\u22EE","\\vdots");C("\\varGamma","\\mathit{\\Gamma}");C("\\varDelta","\\mathit{\\Delta}");C("\\varTheta","\\mathit{\\Theta}");C("\\varLambda","\\mathit{\\Lambda}");C("\\varXi","\\mathit{\\Xi}");C("\\varPi","\\mathit{\\Pi}");C("\\varSigma","\\mathit{\\Sigma}");C("\\varUpsilon","\\mathit{\\Upsilon}");C("\\varPhi","\\mathit{\\Phi}");C("\\varPsi","\\mathit{\\Psi}");C("\\varOmega","\\mathit{\\Omega}");C("\\substack","\\begin{subarray}{c}#1\\end{subarray}");C("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");C("\\boxed","\\fbox{$\\displaystyle{#1}$}");C("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");C("\\implies","\\DOTSB\\;\\Longrightarrow\\;");C("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");C("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");C("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var Sd={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"};C("\\dots",function(t){var e="\\dotso",r=t.expandAfterFuture().text;return r in Sd?e=Sd[r]:(r.slice(0,4)==="\\not"||r in Vr.math&&Mt.contains(["bin","rel"],Vr.math[r].group))&&(e="\\dotsb"),e});var h0={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};C("\\dotso",function(t){var e=t.future().text;return e in h0?"\\ldots\\,":"\\ldots"});C("\\dotsc",function(t){var e=t.future().text;return e in h0&&e!==","?"\\ldots\\,":"\\ldots"});C("\\cdots",function(t){var e=t.future().text;return e in h0?"\\@cdots\\,":"\\@cdots"});C("\\dotsb","\\cdots");C("\\dotsm","\\cdots");C("\\dotsi","\\!\\cdots");C("\\dotsx","\\ldots\\,");C("\\DOTSI","\\relax");C("\\DOTSB","\\relax");C("\\DOTSX","\\relax");C("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");C("\\,","\\tmspace+{3mu}{.1667em}");C("\\thinspace","\\,");C("\\>","\\mskip{4mu}");C("\\:","\\tmspace+{4mu}{.2222em}");C("\\medspace","\\:");C("\\;","\\tmspace+{5mu}{.2777em}");C("\\thickspace","\\;");C("\\!","\\tmspace-{3mu}{.1667em}");C("\\negthinspace","\\!");C("\\negmedspace","\\tmspace-{4mu}{.2222em}");C("\\negthickspace","\\tmspace-{5mu}{.277em}");C("\\enspace","\\kern.5em ");C("\\enskip","\\hskip.5em\\relax");C("\\quad","\\hskip1em\\relax");C("\\qquad","\\hskip2em\\relax");C("\\tag","\\@ifstar\\tag@literal\\tag@paren");C("\\tag@paren","\\tag@literal{({#1})}");C("\\tag@literal",t=>{if(t.macros.get("\\df@tag"))throw new Ne("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});C("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");C("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");C("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");C("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");C("\\newline","\\\\\\relax");C("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var vp=Le(Rn["Main-Regular"][84][1]-.7*Rn["Main-Regular"][65][1]);C("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+vp+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");C("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+vp+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");C("\\hspace","\\@ifstar\\@hspacer\\@hspace");C("\\@hspace","\\hskip #1\\relax");C("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");C("\\ordinarycolon",":");C("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");C("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');C("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');C("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');C("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');C("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');C("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');C("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');C("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');C("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');C("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');C("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');C("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');C("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');C("\u2237","\\dblcolon");C("\u2239","\\eqcolon");C("\u2254","\\coloneqq");C("\u2255","\\eqqcolon");C("\u2A74","\\Coloneqq");C("\\ratio","\\vcentcolon");C("\\coloncolon","\\dblcolon");C("\\colonequals","\\coloneqq");C("\\coloncolonequals","\\Coloneqq");C("\\equalscolon","\\eqqcolon");C("\\equalscoloncolon","\\Eqqcolon");C("\\colonminus","\\coloneq");C("\\coloncolonminus","\\Coloneq");C("\\minuscolon","\\eqcolon");C("\\minuscoloncolon","\\Eqcolon");C("\\coloncolonapprox","\\Colonapprox");C("\\coloncolonsim","\\Colonsim");C("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");C("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");C("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");C("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");C("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}");C("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");C("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");C("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");C("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");C("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");C("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");C("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");C("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");C("\\gvertneqq","\\html@mathml{\\@gvertneqq}{\u2269}");C("\\lvertneqq","\\html@mathml{\\@lvertneqq}{\u2268}");C("\\ngeqq","\\html@mathml{\\@ngeqq}{\u2271}");C("\\ngeqslant","\\html@mathml{\\@ngeqslant}{\u2271}");C("\\nleqq","\\html@mathml{\\@nleqq}{\u2270}");C("\\nleqslant","\\html@mathml{\\@nleqslant}{\u2270}");C("\\nshortmid","\\html@mathml{\\@nshortmid}{\u2224}");C("\\nshortparallel","\\html@mathml{\\@nshortparallel}{\u2226}");C("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{\u2288}");C("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{\u2289}");C("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{\u228A}");C("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{\u2ACB}");C("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{\u228B}");C("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{\u2ACC}");C("\\imath","\\html@mathml{\\@imath}{\u0131}");C("\\jmath","\\html@mathml{\\@jmath}{\u0237}");C("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}");C("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}");C("\u27E6","\\llbracket");C("\u27E7","\\rrbracket");C("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}");C("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}");C("\u2983","\\lBrace");C("\u2984","\\rBrace");C("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}");C("\u29B5","\\minuso");C("\\darr","\\downarrow");C("\\dArr","\\Downarrow");C("\\Darr","\\Downarrow");C("\\lang","\\langle");C("\\rang","\\rangle");C("\\uarr","\\uparrow");C("\\uArr","\\Uparrow");C("\\Uarr","\\Uparrow");C("\\N","\\mathbb{N}");C("\\R","\\mathbb{R}");C("\\Z","\\mathbb{Z}");C("\\alef","\\aleph");C("\\alefsym","\\aleph");C("\\Alpha","\\mathrm{A}");C("\\Beta","\\mathrm{B}");C("\\bull","\\bullet");C("\\Chi","\\mathrm{X}");C("\\clubs","\\clubsuit");C("\\cnums","\\mathbb{C}");C("\\Complex","\\mathbb{C}");C("\\Dagger","\\ddagger");C("\\diamonds","\\diamondsuit");C("\\empty","\\emptyset");C("\\Epsilon","\\mathrm{E}");C("\\Eta","\\mathrm{H}");C("\\exist","\\exists");C("\\harr","\\leftrightarrow");C("\\hArr","\\Leftrightarrow");C("\\Harr","\\Leftrightarrow");C("\\hearts","\\heartsuit");C("\\image","\\Im");C("\\infin","\\infty");C("\\Iota","\\mathrm{I}");C("\\isin","\\in");C("\\Kappa","\\mathrm{K}");C("\\larr","\\leftarrow");C("\\lArr","\\Leftarrow");C("\\Larr","\\Leftarrow");C("\\lrarr","\\leftrightarrow");C("\\lrArr","\\Leftrightarrow");C("\\Lrarr","\\Leftrightarrow");C("\\Mu","\\mathrm{M}");C("\\natnums","\\mathbb{N}");C("\\Nu","\\mathrm{N}");C("\\Omicron","\\mathrm{O}");C("\\plusmn","\\pm");C("\\rarr","\\rightarrow");C("\\rArr","\\Rightarrow");C("\\Rarr","\\Rightarrow");C("\\real","\\Re");C("\\reals","\\mathbb{R}");C("\\Reals","\\mathbb{R}");C("\\Rho","\\mathrm{P}");C("\\sdot","\\cdot");C("\\sect","\\S");C("\\spades","\\spadesuit");C("\\sub","\\subset");C("\\sube","\\subseteq");C("\\supe","\\supseteq");C("\\Tau","\\mathrm{T}");C("\\thetasym","\\vartheta");C("\\weierp","\\wp");C("\\Zeta","\\mathrm{Z}");C("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");C("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");C("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");C("\\bra","\\mathinner{\\langle{#1}|}");C("\\ket","\\mathinner{|{#1}\\rangle}");C("\\braket","\\mathinner{\\langle{#1}\\rangle}");C("\\Bra","\\left\\langle#1\\right|");C("\\Ket","\\left|#1\\right\\rangle");var bp=t=>e=>{var r=e.consumeArg().tokens,a=e.consumeArg().tokens,n=e.consumeArg().tokens,o=e.consumeArg().tokens,l=e.macros.get("|"),p=e.macros.get("\\|");e.macros.beginGroup();var g=z=>y=>{t&&(y.macros.set("|",l),n.length&&y.macros.set("\\|",p));var D=z;if(!z&&n.length){var I=y.future();I.text==="|"&&(y.popToken(),D=!0)}return{tokens:D?n:a,numArgs:0}};e.macros.set("|",g(!1)),n.length&&e.macros.set("\\|",g(!0));var v=e.consumeArg().tokens,_=e.expandTokens([...o,...v,...r]);return e.macros.endGroup(),{tokens:_.reverse(),numArgs:0}};C("\\bra@ket",bp(!1));C("\\bra@set",bp(!0));C("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");C("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");C("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");C("\\angln","{\\angl n}");C("\\blue","\\textcolor{##6495ed}{#1}");C("\\orange","\\textcolor{##ffa500}{#1}");C("\\pink","\\textcolor{##ff00af}{#1}");C("\\red","\\textcolor{##df0030}{#1}");C("\\green","\\textcolor{##28ae7b}{#1}");C("\\gray","\\textcolor{gray}{#1}");C("\\purple","\\textcolor{##9d38bd}{#1}");C("\\blueA","\\textcolor{##ccfaff}{#1}");C("\\blueB","\\textcolor{##80f6ff}{#1}");C("\\blueC","\\textcolor{##63d9ea}{#1}");C("\\blueD","\\textcolor{##11accd}{#1}");C("\\blueE","\\textcolor{##0c7f99}{#1}");C("\\tealA","\\textcolor{##94fff5}{#1}");C("\\tealB","\\textcolor{##26edd5}{#1}");C("\\tealC","\\textcolor{##01d1c1}{#1}");C("\\tealD","\\textcolor{##01a995}{#1}");C("\\tealE","\\textcolor{##208170}{#1}");C("\\greenA","\\textcolor{##b6ffb0}{#1}");C("\\greenB","\\textcolor{##8af281}{#1}");C("\\greenC","\\textcolor{##74cf70}{#1}");C("\\greenD","\\textcolor{##1fab54}{#1}");C("\\greenE","\\textcolor{##0d923f}{#1}");C("\\goldA","\\textcolor{##ffd0a9}{#1}");C("\\goldB","\\textcolor{##ffbb71}{#1}");C("\\goldC","\\textcolor{##ff9c39}{#1}");C("\\goldD","\\textcolor{##e07d10}{#1}");C("\\goldE","\\textcolor{##a75a05}{#1}");C("\\redA","\\textcolor{##fca9a9}{#1}");C("\\redB","\\textcolor{##ff8482}{#1}");C("\\redC","\\textcolor{##f9685d}{#1}");C("\\redD","\\textcolor{##e84d39}{#1}");C("\\redE","\\textcolor{##bc2612}{#1}");C("\\maroonA","\\textcolor{##ffbde0}{#1}");C("\\maroonB","\\textcolor{##ff92c6}{#1}");C("\\maroonC","\\textcolor{##ed5fa6}{#1}");C("\\maroonD","\\textcolor{##ca337c}{#1}");C("\\maroonE","\\textcolor{##9e034e}{#1}");C("\\purpleA","\\textcolor{##ddd7ff}{#1}");C("\\purpleB","\\textcolor{##c6b9fc}{#1}");C("\\purpleC","\\textcolor{##aa87ff}{#1}");C("\\purpleD","\\textcolor{##7854ab}{#1}");C("\\purpleE","\\textcolor{##543b78}{#1}");C("\\mintA","\\textcolor{##f5f9e8}{#1}");C("\\mintB","\\textcolor{##edf2df}{#1}");C("\\mintC","\\textcolor{##e0e5cc}{#1}");C("\\grayA","\\textcolor{##f6f7f7}{#1}");C("\\grayB","\\textcolor{##f0f1f2}{#1}");C("\\grayC","\\textcolor{##e3e5e6}{#1}");C("\\grayD","\\textcolor{##d6d8da}{#1}");C("\\grayE","\\textcolor{##babec2}{#1}");C("\\grayF","\\textcolor{##888d93}{#1}");C("\\grayG","\\textcolor{##626569}{#1}");C("\\grayH","\\textcolor{##3b3e40}{#1}");C("\\grayI","\\textcolor{##21242c}{#1}");C("\\kaBlue","\\textcolor{##314453}{#1}");C("\\kaGreen","\\textcolor{##71B307}{#1}");var yp={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0},Zl=class{constructor(e,r,a){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=r,this.expansionCount=0,this.feed(e),this.macros=new Ql($g,r.macros),this.mode=a,this.stack=[]}feed(e){this.lexer=new vs(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var r,a,n;if(e){if(this.consumeSpaces(),this.future().text!=="[")return null;r=this.popToken(),{tokens:n,end:a}=this.consumeArg(["]"])}else({tokens:n,start:r,end:a}=this.consumeArg());return this.pushToken(new vn("EOF",a.loc)),this.pushTokens(n),r.range(a,"")}consumeSpaces(){for(;;){var e=this.future();if(e.text===" ")this.stack.pop();else break}}consumeArg(e){var r=[],a=e&&e.length>0;a||this.consumeSpaces();var n=this.future(),o,l=0,p=0;do{if(o=this.popToken(),r.push(o),o.text==="{")++l;else if(o.text==="}"){if(--l,l===-1)throw new Ne("Extra }",o)}else if(o.text==="EOF")throw new Ne("Unexpected end of input in a macro argument, expected '"+(e&&a?e[p]:"}")+"'",o);if(e&&a)if((l===0||l===1&&e[p]==="{")&&o.text===e[p]){if(++p,p===e.length){r.splice(-p,p);break}}else p=0}while(l!==0||a);return n.text==="{"&&r[r.length-1].text==="}"&&(r.pop(),r.shift()),r.reverse(),{tokens:r,start:n,end:o}}consumeArgs(e,r){if(r){if(r.length!==e+1)throw new Ne("The length of delimiters doesn't match the number of args!");for(var a=r[0],n=0;n<a.length;n++){var o=this.popToken();if(a[n]!==o.text)throw new Ne("Use of the macro doesn't match its definition",o)}}for(var l=[],p=0;p<e;p++)l.push(this.consumeArg(r&&r[p+1]).tokens);return l}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new Ne("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(e){var r=this.popToken(),a=r.text,n=r.noexpand?null:this._getExpansion(a);if(n==null||e&&n.unexpandable){if(e&&n==null&&a[0]==="\\"&&!this.isDefined(a))throw new Ne("Undefined control sequence: "+a);return this.pushToken(r),!1}this.countExpansion(1);var o=n.tokens,l=this.consumeArgs(n.numArgs,n.delimiters);if(n.numArgs){o=o.slice();for(var p=o.length-1;p>=0;--p){var g=o[p];if(g.text==="#"){if(p===0)throw new Ne("Incomplete placeholder at end of macro body",g);if(g=o[--p],g.text==="#")o.splice(p+1,1);else if(/^[1-9]$/.test(g.text))o.splice(p,2,...l[+g.text-1]);else throw new Ne("Not a valid argument number",g)}}}return this.pushTokens(o),o.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text="\\relax"),e}throw new Error}expandMacro(e){return this.macros.has(e)?this.expandTokens([new vn(e)]):void 0}expandTokens(e){var r=[],a=this.stack.length;for(this.pushTokens(e);this.stack.length>a;)if(this.expandOnce(!0)===!1){var n=this.stack.pop();n.treatAsRelax&&(n.noexpand=!1,n.treatAsRelax=!1),r.push(n)}return this.countExpansion(r.length),r}expandMacroAsText(e){var r=this.expandMacro(e);return r&&r.map(a=>a.text).join("")}_getExpansion(e){var r=this.macros.get(e);if(r==null)return r;if(e.length===1){var a=this.lexer.catcodes[e];if(a!=null&&a!==13)return}var n=typeof r=="function"?r(this):r;if(typeof n=="string"){var o=0;if(n.indexOf("#")!==-1)for(var l=n.replace(/##/g,"");l.indexOf("#"+(o+1))!==-1;)++o;for(var p=new vs(n,this.settings),g=[],v=p.lex();v.text!=="EOF";)g.push(v),v=p.lex();g.reverse();var _={tokens:g,numArgs:o};return _}return n}isDefined(e){return this.macros.has(e)||hi.hasOwnProperty(e)||Vr.math.hasOwnProperty(e)||Vr.text.hasOwnProperty(e)||yp.hasOwnProperty(e)}isExpandable(e){var r=this.macros.get(e);return r!=null?typeof r=="string"||typeof r=="function"||!r.unexpandable:hi.hasOwnProperty(e)&&!hi[e].primitive}},Md=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,ls=Object.freeze({"\u208A":"+","\u208B":"-","\u208C":"=","\u208D":"(","\u208E":")","\u2080":"0","\u2081":"1","\u2082":"2","\u2083":"3","\u2084":"4","\u2085":"5","\u2086":"6","\u2087":"7","\u2088":"8","\u2089":"9","\u2090":"a","\u2091":"e","\u2095":"h","\u1D62":"i","\u2C7C":"j","\u2096":"k","\u2097":"l","\u2098":"m","\u2099":"n","\u2092":"o","\u209A":"p","\u1D63":"r","\u209B":"s","\u209C":"t","\u1D64":"u","\u1D65":"v","\u2093":"x","\u1D66":"\u03B2","\u1D67":"\u03B3","\u1D68":"\u03C1","\u1D69":"\u03D5","\u1D6A":"\u03C7","\u207A":"+","\u207B":"-","\u207C":"=","\u207D":"(","\u207E":")","\u2070":"0","\xB9":"1","\xB2":"2","\xB3":"3","\u2074":"4","\u2075":"5","\u2076":"6","\u2077":"7","\u2078":"8","\u2079":"9","\u1D2C":"A","\u1D2E":"B","\u1D30":"D","\u1D31":"E","\u1D33":"G","\u1D34":"H","\u1D35":"I","\u1D36":"J","\u1D37":"K","\u1D38":"L","\u1D39":"M","\u1D3A":"N","\u1D3C":"O","\u1D3E":"P","\u1D3F":"R","\u1D40":"T","\u1D41":"U","\u2C7D":"V","\u1D42":"W","\u1D43":"a","\u1D47":"b","\u1D9C":"c","\u1D48":"d","\u1D49":"e","\u1DA0":"f","\u1D4D":"g",\u02B0:"h","\u2071":"i",\u02B2:"j","\u1D4F":"k",\u02E1:"l","\u1D50":"m",\u207F:"n","\u1D52":"o","\u1D56":"p",\u02B3:"r",\u02E2:"s","\u1D57":"t","\u1D58":"u","\u1D5B":"v",\u02B7:"w",\u02E3:"x",\u02B8:"y","\u1DBB":"z","\u1D5D":"\u03B2","\u1D5E":"\u03B3","\u1D5F":"\u03B4","\u1D60":"\u03D5","\u1D61":"\u03C7","\u1DBF":"\u03B8"}),$l={"\u0301":{text:"\\'",math:"\\acute"},"\u0300":{text:"\\`",math:"\\grave"},"\u0308":{text:'\\"',math:"\\ddot"},"\u0303":{text:"\\~",math:"\\tilde"},"\u0304":{text:"\\=",math:"\\bar"},"\u0306":{text:"\\u",math:"\\breve"},"\u030C":{text:"\\v",math:"\\check"},"\u0302":{text:"\\^",math:"\\hat"},"\u0307":{text:"\\.",math:"\\dot"},"\u030A":{text:"\\r",math:"\\mathring"},"\u030B":{text:"\\H"},"\u0327":{text:"\\c"}},Ad={\u00E1:"a\u0301",\u00E0:"a\u0300",\u00E4:"a\u0308",\u01DF:"a\u0308\u0304",\u00E3:"a\u0303",\u0101:"a\u0304",\u0103:"a\u0306",\u1EAF:"a\u0306\u0301",\u1EB1:"a\u0306\u0300",\u1EB5:"a\u0306\u0303",\u01CE:"a\u030C",\u00E2:"a\u0302",\u1EA5:"a\u0302\u0301",\u1EA7:"a\u0302\u0300",\u1EAB:"a\u0302\u0303",\u0227:"a\u0307",\u01E1:"a\u0307\u0304",\u00E5:"a\u030A",\u01FB:"a\u030A\u0301",\u1E03:"b\u0307",\u0107:"c\u0301",\u1E09:"c\u0327\u0301",\u010D:"c\u030C",\u0109:"c\u0302",\u010B:"c\u0307",\u00E7:"c\u0327",\u010F:"d\u030C",\u1E0B:"d\u0307",\u1E11:"d\u0327",\u00E9:"e\u0301",\u00E8:"e\u0300",\u00EB:"e\u0308",\u1EBD:"e\u0303",\u0113:"e\u0304",\u1E17:"e\u0304\u0301",\u1E15:"e\u0304\u0300",\u0115:"e\u0306",\u1E1D:"e\u0327\u0306",\u011B:"e\u030C",\u00EA:"e\u0302",\u1EBF:"e\u0302\u0301",\u1EC1:"e\u0302\u0300",\u1EC5:"e\u0302\u0303",\u0117:"e\u0307",\u0229:"e\u0327",\u1E1F:"f\u0307",\u01F5:"g\u0301",\u1E21:"g\u0304",\u011F:"g\u0306",\u01E7:"g\u030C",\u011D:"g\u0302",\u0121:"g\u0307",\u0123:"g\u0327",\u1E27:"h\u0308",\u021F:"h\u030C",\u0125:"h\u0302",\u1E23:"h\u0307",\u1E29:"h\u0327",\u00ED:"i\u0301",\u00EC:"i\u0300",\u00EF:"i\u0308",\u1E2F:"i\u0308\u0301",\u0129:"i\u0303",\u012B:"i\u0304",\u012D:"i\u0306",\u01D0:"i\u030C",\u00EE:"i\u0302",\u01F0:"j\u030C",\u0135:"j\u0302",\u1E31:"k\u0301",\u01E9:"k\u030C",\u0137:"k\u0327",\u013A:"l\u0301",\u013E:"l\u030C",\u013C:"l\u0327",\u1E3F:"m\u0301",\u1E41:"m\u0307",\u0144:"n\u0301",\u01F9:"n\u0300",\u00F1:"n\u0303",\u0148:"n\u030C",\u1E45:"n\u0307",\u0146:"n\u0327",\u00F3:"o\u0301",\u00F2:"o\u0300",\u00F6:"o\u0308",\u022B:"o\u0308\u0304",\u00F5:"o\u0303",\u1E4D:"o\u0303\u0301",\u1E4F:"o\u0303\u0308",\u022D:"o\u0303\u0304",\u014D:"o\u0304",\u1E53:"o\u0304\u0301",\u1E51:"o\u0304\u0300",\u014F:"o\u0306",\u01D2:"o\u030C",\u00F4:"o\u0302",\u1ED1:"o\u0302\u0301",\u1ED3:"o\u0302\u0300",\u1ED7:"o\u0302\u0303",\u022F:"o\u0307",\u0231:"o\u0307\u0304",\u0151:"o\u030B",\u1E55:"p\u0301",\u1E57:"p\u0307",\u0155:"r\u0301",\u0159:"r\u030C",\u1E59:"r\u0307",\u0157:"r\u0327",\u015B:"s\u0301",\u1E65:"s\u0301\u0307",\u0161:"s\u030C",\u1E67:"s\u030C\u0307",\u015D:"s\u0302",\u1E61:"s\u0307",\u015F:"s\u0327",\u1E97:"t\u0308",\u0165:"t\u030C",\u1E6B:"t\u0307",\u0163:"t\u0327",\u00FA:"u\u0301",\u00F9:"u\u0300",\u00FC:"u\u0308",\u01D8:"u\u0308\u0301",\u01DC:"u\u0308\u0300",\u01D6:"u\u0308\u0304",\u01DA:"u\u0308\u030C",\u0169:"u\u0303",\u1E79:"u\u0303\u0301",\u016B:"u\u0304",\u1E7B:"u\u0304\u0308",\u016D:"u\u0306",\u01D4:"u\u030C",\u00FB:"u\u0302",\u016F:"u\u030A",\u0171:"u\u030B",\u1E7D:"v\u0303",\u1E83:"w\u0301",\u1E81:"w\u0300",\u1E85:"w\u0308",\u0175:"w\u0302",\u1E87:"w\u0307",\u1E98:"w\u030A",\u1E8D:"x\u0308",\u1E8B:"x\u0307",\u00FD:"y\u0301",\u1EF3:"y\u0300",\u00FF:"y\u0308",\u1EF9:"y\u0303",\u0233:"y\u0304",\u0177:"y\u0302",\u1E8F:"y\u0307",\u1E99:"y\u030A",\u017A:"z\u0301",\u017E:"z\u030C",\u1E91:"z\u0302",\u017C:"z\u0307",\u00C1:"A\u0301",\u00C0:"A\u0300",\u00C4:"A\u0308",\u01DE:"A\u0308\u0304",\u00C3:"A\u0303",\u0100:"A\u0304",\u0102:"A\u0306",\u1EAE:"A\u0306\u0301",\u1EB0:"A\u0306\u0300",\u1EB4:"A\u0306\u0303",\u01CD:"A\u030C",\u00C2:"A\u0302",\u1EA4:"A\u0302\u0301",\u1EA6:"A\u0302\u0300",\u1EAA:"A\u0302\u0303",\u0226:"A\u0307",\u01E0:"A\u0307\u0304",\u00C5:"A\u030A",\u01FA:"A\u030A\u0301",\u1E02:"B\u0307",\u0106:"C\u0301",\u1E08:"C\u0327\u0301",\u010C:"C\u030C",\u0108:"C\u0302",\u010A:"C\u0307",\u00C7:"C\u0327",\u010E:"D\u030C",\u1E0A:"D\u0307",\u1E10:"D\u0327",\u00C9:"E\u0301",\u00C8:"E\u0300",\u00CB:"E\u0308",\u1EBC:"E\u0303",\u0112:"E\u0304",\u1E16:"E\u0304\u0301",\u1E14:"E\u0304\u0300",\u0114:"E\u0306",\u1E1C:"E\u0327\u0306",\u011A:"E\u030C",\u00CA:"E\u0302",\u1EBE:"E\u0302\u0301",\u1EC0:"E\u0302\u0300",\u1EC4:"E\u0302\u0303",\u0116:"E\u0307",\u0228:"E\u0327",\u1E1E:"F\u0307",\u01F4:"G\u0301",\u1E20:"G\u0304",\u011E:"G\u0306",\u01E6:"G\u030C",\u011C:"G\u0302",\u0120:"G\u0307",\u0122:"G\u0327",\u1E26:"H\u0308",\u021E:"H\u030C",\u0124:"H\u0302",\u1E22:"H\u0307",\u1E28:"H\u0327",\u00CD:"I\u0301",\u00CC:"I\u0300",\u00CF:"I\u0308",\u1E2E:"I\u0308\u0301",\u0128:"I\u0303",\u012A:"I\u0304",\u012C:"I\u0306",\u01CF:"I\u030C",\u00CE:"I\u0302",\u0130:"I\u0307",\u0134:"J\u0302",\u1E30:"K\u0301",\u01E8:"K\u030C",\u0136:"K\u0327",\u0139:"L\u0301",\u013D:"L\u030C",\u013B:"L\u0327",\u1E3E:"M\u0301",\u1E40:"M\u0307",\u0143:"N\u0301",\u01F8:"N\u0300",\u00D1:"N\u0303",\u0147:"N\u030C",\u1E44:"N\u0307",\u0145:"N\u0327",\u00D3:"O\u0301",\u00D2:"O\u0300",\u00D6:"O\u0308",\u022A:"O\u0308\u0304",\u00D5:"O\u0303",\u1E4C:"O\u0303\u0301",\u1E4E:"O\u0303\u0308",\u022C:"O\u0303\u0304",\u014C:"O\u0304",\u1E52:"O\u0304\u0301",\u1E50:"O\u0304\u0300",\u014E:"O\u0306",\u01D1:"O\u030C",\u00D4:"O\u0302",\u1ED0:"O\u0302\u0301",\u1ED2:"O\u0302\u0300",\u1ED6:"O\u0302\u0303",\u022E:"O\u0307",\u0230:"O\u0307\u0304",\u0150:"O\u030B",\u1E54:"P\u0301",\u1E56:"P\u0307",\u0154:"R\u0301",\u0158:"R\u030C",\u1E58:"R\u0307",\u0156:"R\u0327",\u015A:"S\u0301",\u1E64:"S\u0301\u0307",\u0160:"S\u030C",\u1E66:"S\u030C\u0307",\u015C:"S\u0302",\u1E60:"S\u0307",\u015E:"S\u0327",\u0164:"T\u030C",\u1E6A:"T\u0307",\u0162:"T\u0327",\u00DA:"U\u0301",\u00D9:"U\u0300",\u00DC:"U\u0308",\u01D7:"U\u0308\u0301",\u01DB:"U\u0308\u0300",\u01D5:"U\u0308\u0304",\u01D9:"U\u0308\u030C",\u0168:"U\u0303",\u1E78:"U\u0303\u0301",\u016A:"U\u0304",\u1E7A:"U\u0304\u0308",\u016C:"U\u0306",\u01D3:"U\u030C",\u00DB:"U\u0302",\u016E:"U\u030A",\u0170:"U\u030B",\u1E7C:"V\u0303",\u1E82:"W\u0301",\u1E80:"W\u0300",\u1E84:"W\u0308",\u0174:"W\u0302",\u1E86:"W\u0307",\u1E8C:"X\u0308",\u1E8A:"X\u0307",\u00DD:"Y\u0301",\u1EF2:"Y\u0300",\u0178:"Y\u0308",\u1EF8:"Y\u0303",\u0232:"Y\u0304",\u0176:"Y\u0302",\u1E8E:"Y\u0307",\u0179:"Z\u0301",\u017D:"Z\u030C",\u1E90:"Z\u0302",\u017B:"Z\u0307",\u03AC:"\u03B1\u0301",\u1F70:"\u03B1\u0300",\u1FB1:"\u03B1\u0304",\u1FB0:"\u03B1\u0306",\u03AD:"\u03B5\u0301",\u1F72:"\u03B5\u0300",\u03AE:"\u03B7\u0301",\u1F74:"\u03B7\u0300",\u03AF:"\u03B9\u0301",\u1F76:"\u03B9\u0300",\u03CA:"\u03B9\u0308",\u0390:"\u03B9\u0308\u0301",\u1FD2:"\u03B9\u0308\u0300",\u1FD1:"\u03B9\u0304",\u1FD0:"\u03B9\u0306",\u03CC:"\u03BF\u0301",\u1F78:"\u03BF\u0300",\u03CD:"\u03C5\u0301",\u1F7A:"\u03C5\u0300",\u03CB:"\u03C5\u0308",\u03B0:"\u03C5\u0308\u0301",\u1FE2:"\u03C5\u0308\u0300",\u1FE1:"\u03C5\u0304",\u1FE0:"\u03C5\u0306",\u03CE:"\u03C9\u0301",\u1F7C:"\u03C9\u0300",\u038E:"\u03A5\u0301",\u1FEA:"\u03A5\u0300",\u03AB:"\u03A5\u0308",\u1FE9:"\u03A5\u0304",\u1FE8:"\u03A5\u0306",\u038F:"\u03A9\u0301",\u1FFA:"\u03A9\u0300"},bs=class t{constructor(e,r){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new Zl(e,r,this.mode),this.settings=r,this.leftrightDepth=0}expect(e,r){if(r===void 0&&(r=!0),this.fetch().text!==e)throw new Ne("Expected '"+e+"', got '"+this.fetch().text+"'",this.fetch());r&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(e){this.mode=e,this.gullet.switchMode(e)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var e=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),e}finally{this.gullet.endGroups()}}subparse(e){var r=this.nextToken;this.consume(),this.gullet.pushToken(new vn("}")),this.gullet.pushTokens(e);var a=this.parseExpression(!1);return this.expect("}"),this.nextToken=r,a}parseExpression(e,r){for(var a=[];;){this.mode==="math"&&this.consumeSpaces();var n=this.fetch();if(t.endOfExpression.indexOf(n.text)!==-1||r&&n.text===r||e&&hi[n.text]&&hi[n.text].infix)break;var o=this.parseAtom(r);if(o){if(o.type==="internal")continue}else break;a.push(o)}return this.mode==="text"&&this.formLigatures(a),this.handleInfixNodes(a)}handleInfixNodes(e){for(var r=-1,a,n=0;n<e.length;n++)if(e[n].type==="infix"){if(r!==-1)throw new Ne("only one infix operator per group",e[n].token);r=n,a=e[n].replaceWith}if(r!==-1&&a){var o,l,p=e.slice(0,r),g=e.slice(r+1);p.length===1&&p[0].type==="ordgroup"?o=p[0]:o={type:"ordgroup",mode:this.mode,body:p},g.length===1&&g[0].type==="ordgroup"?l=g[0]:l={type:"ordgroup",mode:this.mode,body:g};var v;return a==="\\\\abovefrac"?v=this.callFunction(a,[o,e[r],l],[]):v=this.callFunction(a,[o,l],[]),[v]}else return e}handleSupSubscript(e){var r=this.fetch(),a=r.text;this.consume(),this.consumeSpaces();var n;do{var o;n=this.parseGroup(e)}while(((o=n)==null?void 0:o.type)==="internal");if(!n)throw new Ne("Expected group after '"+a+"'",r);return n}formatUnsupportedCmd(e){for(var r=[],a=0;a<e.length;a++)r.push({type:"textord",mode:"text",text:e[a]});var n={type:"text",mode:this.mode,body:r},o={type:"color",mode:this.mode,color:this.settings.errorColor,body:[n]};return o}parseAtom(e){var r=this.parseGroup("atom",e);if(r?.type==="internal"||this.mode==="text")return r;for(var a,n;;){this.consumeSpaces();var o=this.fetch();if(o.text==="\\limits"||o.text==="\\nolimits"){if(r&&r.type==="op"){var l=o.text==="\\limits";r.limits=l,r.alwaysHandleSupSub=!0}else if(r&&r.type==="operatorname")r.alwaysHandleSupSub&&(r.limits=o.text==="\\limits");else throw new Ne("Limit controls must follow a math operator",o);this.consume()}else if(o.text==="^"){if(a)throw new Ne("Double superscript",o);a=this.handleSupSubscript("superscript")}else if(o.text==="_"){if(n)throw new Ne("Double subscript",o);n=this.handleSupSubscript("subscript")}else if(o.text==="'"){if(a)throw new Ne("Double superscript",o);var p={type:"textord",mode:this.mode,text:"\\prime"},g=[p];for(this.consume();this.fetch().text==="'";)g.push(p),this.consume();this.fetch().text==="^"&&g.push(this.handleSupSubscript("superscript")),a={type:"ordgroup",mode:this.mode,body:g}}else if(ls[o.text]){var v=Md.test(o.text),_=[];for(_.push(new vn(ls[o.text])),this.consume();;){var z=this.fetch().text;if(!ls[z]||Md.test(z)!==v)break;_.unshift(new vn(ls[z])),this.consume()}var y=this.subparse(_);v?n={type:"ordgroup",mode:"math",body:y}:a={type:"ordgroup",mode:"math",body:y}}else break}return a||n?{type:"supsub",mode:this.mode,base:r,sup:a,sub:n}:r}parseFunction(e,r){var a=this.fetch(),n=a.text,o=hi[n];if(!o)return null;if(this.consume(),r&&r!=="atom"&&!o.allowedInArgument)throw new Ne("Got function '"+n+"' with no arguments"+(r?" as "+r:""),a);if(this.mode==="text"&&!o.allowedInText)throw new Ne("Can't use function '"+n+"' in text mode",a);if(this.mode==="math"&&o.allowedInMath===!1)throw new Ne("Can't use function '"+n+"' in math mode",a);var{args:l,optArgs:p}=this.parseArguments(n,o);return this.callFunction(n,l,p,a,e)}callFunction(e,r,a,n,o){var l={funcName:e,parser:this,token:n,breakOnTokenText:o},p=hi[e];if(p&&p.handler)return p.handler(l,r,a);throw new Ne("No function handler for "+e)}parseArguments(e,r){var a=r.numArgs+r.numOptionalArgs;if(a===0)return{args:[],optArgs:[]};for(var n=[],o=[],l=0;l<a;l++){var p=r.argTypes&&r.argTypes[l],g=l<r.numOptionalArgs;(r.primitive&&p==null||r.type==="sqrt"&&l===1&&o[0]==null)&&(p="primitive");var v=this.parseGroupOfType("argument to '"+e+"'",p,g);if(g)o.push(v);else if(v!=null)n.push(v);else throw new Ne("Null argument, please report this as a bug")}return{args:n,optArgs:o}}parseGroupOfType(e,r,a){switch(r){case"color":return this.parseColorGroup(a);case"size":return this.parseSizeGroup(a);case"url":return this.parseUrlGroup(a);case"math":case"text":return this.parseArgumentGroup(a,r);case"hbox":{var n=this.parseArgumentGroup(a,"text");return n!=null?{type:"styling",mode:n.mode,body:[n],style:"text"}:null}case"raw":{var o=this.parseStringGroup("raw",a);return o!=null?{type:"raw",mode:"text",string:o.text}:null}case"primitive":{if(a)throw new Ne("A primitive argument cannot be optional");var l=this.parseGroup(e);if(l==null)throw new Ne("Expected group as "+e,this.fetch());return l}case"original":case null:case void 0:return this.parseArgumentGroup(a);default:throw new Ne("Unknown group type as "+e,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(e,r){var a=this.gullet.scanArgument(r);if(a==null)return null;for(var n="",o;(o=this.fetch()).text!=="EOF";)n+=o.text,this.consume();return this.consume(),a.text=n,a}parseRegexGroup(e,r){for(var a=this.fetch(),n=a,o="",l;(l=this.fetch()).text!=="EOF"&&e.test(o+l.text);)n=l,o+=n.text,this.consume();if(o==="")throw new Ne("Invalid "+r+": '"+a.text+"'",a);return a.range(n,o)}parseColorGroup(e){var r=this.parseStringGroup("color",e);if(r==null)return null;var a=/^(#[a-f0-9]{3}|#?[a-f0-9]{6}|[a-z]+)$/i.exec(r.text);if(!a)throw new Ne("Invalid color: '"+r.text+"'",r);var n=a[0];return/^[0-9a-f]{6}$/i.test(n)&&(n="#"+n),{type:"color-token",mode:this.mode,color:n}}parseSizeGroup(e){var r,a=!1;if(this.gullet.consumeSpaces(),!e&&this.gullet.future().text!=="{"?r=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):r=this.parseStringGroup("size",e),!r)return null;!e&&r.text.length===0&&(r.text="0pt",a=!0);var n=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(r.text);if(!n)throw new Ne("Invalid size: '"+r.text+"'",r);var o={number:+(n[1]+n[2]),unit:n[3]};if(!zd(o))throw new Ne("Invalid unit: '"+o.unit+"'",r);return{type:"size",mode:this.mode,value:o,isBlank:a}}parseUrlGroup(e){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var r=this.parseStringGroup("url",e);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),r==null)return null;var a=r.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:a}}parseArgumentGroup(e,r){var a=this.gullet.scanArgument(e);if(a==null)return null;var n=this.mode;r&&this.switchMode(r),this.gullet.beginGroup();var o=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var l={type:"ordgroup",mode:this.mode,loc:a.loc,body:o};return r&&this.switchMode(n),l}parseGroup(e,r){var a=this.fetch(),n=a.text,o;if(n==="{"||n==="\\begingroup"){this.consume();var l=n==="{"?"}":"\\endgroup";this.gullet.beginGroup();var p=this.parseExpression(!1,l),g=this.fetch();this.expect(l),this.gullet.endGroup(),o={type:"ordgroup",mode:this.mode,loc:cn.range(a,g),body:p,semisimple:n==="\\begingroup"||void 0}}else if(o=this.parseFunction(r,e)||this.parseSymbol(),o==null&&n[0]==="\\"&&!yp.hasOwnProperty(n)){if(this.settings.throwOnError)throw new Ne("Undefined control sequence: "+n,a);o=this.formatUnsupportedCmd(n),this.consume()}return o}formLigatures(e){for(var r=e.length-1,a=0;a<r;++a){var n=e[a],o=n.text;o==="-"&&e[a+1].text==="-"&&(a+1<r&&e[a+2].text==="-"?(e.splice(a,3,{type:"textord",mode:"text",loc:cn.range(n,e[a+2]),text:"---"}),r-=2):(e.splice(a,2,{type:"textord",mode:"text",loc:cn.range(n,e[a+1]),text:"--"}),r-=1)),(o==="'"||o==="`")&&e[a+1].text===o&&(e.splice(a,2,{type:"textord",mode:"text",loc:cn.range(n,e[a+1]),text:o+o}),r-=1)}}parseSymbol(){var e=this.fetch(),r=e.text;if(/^\\verb[^a-zA-Z]/.test(r)){this.consume();var a=r.slice(5),n=a.charAt(0)==="*";if(n&&(a=a.slice(1)),a.length<2||a.charAt(0)!==a.slice(-1))throw new Ne(`\\verb assertion failed --
                    please report what input caused this bug`);return a=a.slice(1,-1),{type:"verb",mode:"text",body:a,star:n}}Ad.hasOwnProperty(r[0])&&!Vr[this.mode][r[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+r[0]+'" used in math mode',e),r=Ad[r[0]]+r.slice(1));var o=Hg.exec(r);o&&(r=r.substring(0,o.index),r==="i"?r="\u0131":r==="j"&&(r="\u0237"));var l;if(Vr[this.mode][r]){this.settings.strict&&this.mode==="math"&&Vl.indexOf(r)>=0&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+r[0]+'" used in math mode',e);var p=Vr[this.mode][r].group,g=cn.range(e),v;if(I1.hasOwnProperty(p)){var _=p;v={type:"atom",mode:this.mode,family:_,loc:g,text:r}}else v={type:p,mode:this.mode,loc:g,text:r};l=v}else if(r.charCodeAt(0)>=128)this.settings.strict&&(Td(r.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+r[0]+'" used in math mode',e):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+r[0]+'"'+(" ("+r.charCodeAt(0)+")"),e)),l={type:"textord",mode:"text",loc:cn.range(e),text:r};else return null;if(this.consume(),o)for(var z=0;z<o[0].length;z++){var y=o[0][z];if(!$l[y])throw new Ne("Unknown accent ' "+y+"'",e);var D=$l[y][this.mode]||$l[y].text;if(!D)throw new Ne("Accent "+y+" unsupported in "+this.mode+" mode",e);l={type:"accent",mode:this.mode,loc:cn.range(e),label:D,isStretchy:!1,isShifty:!0,base:l}}return l}};bs.endOfExpression=["}","\\endgroup","\\end","\\right","&"];var g0=function(e,r){if(!(typeof e=="string"||e instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var a=new bs(e,r);delete a.gullet.macros.current["\\df@tag"];var n=a.parse();if(delete a.gullet.macros.current["\\current@color"],delete a.gullet.macros.current["\\color"],a.gullet.macros.get("\\df@tag")){if(!r.displayMode)throw new Ne("\\tag works only in display equations");n=[{type:"tag",mode:"text",body:n,tag:a.subparse([new vn("\\df@tag")])}]}return n},wp=function(e,r,a){r.textContent="";var n=v0(e,a).toNode();r.appendChild(n)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),wp=function(){throw new Ne("KaTeX doesn't work in quirks mode.")});var Wg=function(e,r){var a=v0(e,r).toMarkup();return a},jg=function(e,r){var a=new ko(r);return g0(e,a)},xp=function(e,r,a){if(a.throwOnError||!(e instanceof Ne))throw e;var n=oe.makeSpan(["katex-error"],[new rn(r)]);return n.setAttribute("title",e.toString()),n.setAttribute("style","color:"+a.errorColor),n},v0=function(e,r){var a=new ko(r);try{var n=g0(e,a);return eg(n,e,a)}catch(o){return xp(o,e,a)}},Fg=function(e,r){var a=new ko(r);try{var n=g0(e,a);return tg(n,e,a)}catch(o){return xp(o,e,a)}},Vg="0.16.22",Ug={Span:Bi,Anchor:So,SymbolNode:rn,SvgNode:Mn,PathNode:On,LineNode:Mo},Ms={version:Vg,render:wp,renderToString:Wg,ParseError:Ne,SETTINGS_SCHEMA:cs,__parse:jg,__renderToDomTree:v0,__renderToHTMLTree:Fg,__setFontMetrics:M1,__defineSymbol:u,__defineFunction:Je,__defineMacro:C,__domTree:Ug};var Gg=/^(\${1,2})(?!\$)((?:\\.|[^\\\n])*?(?:\\.|[^\\\n\$]))\1(?=[\s?!\.,:？！。，：]|$)/,Kg=/^(\${1,2})(?!\$)((?:\\.|[^\\\n])*?(?:\\.|[^\\\n\$]))\1/,Yg=/^(\${1,2})\n((?:\\[^]|[^\\])+?)\n\1(?:\n|$)/;function _p(t={}){return{extensions:[Xg(t,kp(t,!1)),Jg(t,kp(t,!0))]}}function kp(t,e){return r=>Ms.renderToString(r.text,{...t,displayMode:r.displayMode})+(e?`
`:"")}function Xg(t,e){let r=t&&t.nonStandard,a=r?Kg:Gg;return{name:"inlineKatex",level:"inline",start(n){let o,l=n;for(;l;){if(o=l.indexOf("$"),o===-1)return;if((r?o>-1:o===0||l.charAt(o-1)===" ")&&l.substring(o).match(a))return o;l=l.substring(o+1).replace(/^\$+/,"")}},tokenizer(n,o){let l=n.match(a);if(l)return{type:"inlineKatex",raw:l[0],text:l[2].trim(),displayMode:l[1].length===2}},renderer:e}}function Jg(t,e){return{name:"blockKatex",level:"block",tokenizer(r,a){let n=r.match(Yg);if(n)return{type:"blockKatex",raw:n[0],text:n[2].trim(),displayMode:n[1].length===2}},renderer:e}}function Sp(t){let e="o2-chats",r="o2-chat-id",a="o2-chat",n="o2-chat-draft",o={pin:"\u7F6E\u9876",today:"\u4ECA\u5929",yesterday:"\u6628\u5929",week:"7\u5929\u5185",month:"30\u5929\u5185",older:"\u66F4\u65E9"};function l(i){return(i||[]).map(s=>({id:s.id||"",role:s.role,content:s.content||"",packed:s.packed||"",reasoning:s.reasoning||"",reasoningSteps:Array.isArray(s.reasoningSteps)?s.reasoningSteps.map(f=>({id:f.id||"",text:f.text||"",state:f.state==="running"?"done":f.state||"done",startedAt:Number(f.startedAt)||0,durationMs:Number(f.durationMs)||0})):[],files:(s.files||[]).map(f=>({name:f.name,source:f.source||""})),sources:s.sources||[],webSources:Array.isArray(s.webSources)?s.webSources:[],serverToolCalls:Array.isArray(s.serverToolCalls)?s.serverToolCalls:[],visuals:Array.isArray(s.visuals)?s.visuals:[],tools:(s.tools||[]).map(f=>({kind:f.kind||"search",callId:f.callId||"",action:f.action||"",query:f.query||"",state:f.state==="running"?"done":f.state||"done",status:f.status||"",count:f.count||0,exit:f.exit,note:f.note||"",durationMs:Number(f.durationMs)||0,input:f.input&&typeof f.input=="object"?f.input:null,outputPreview:f.outputPreview||""})),showSrc:!!s.showSrc,showWebSrc:!!s.showWebSrc,stopped:!!(s.stopped||s.streaming),error:s.error||"",ask:s.ask&&s.ask.questions&&s.ask.questions.length?{questions:s.ask.questions,picks:s.ask.picks||{},otherText:s.ask.otherText||{},submitted:!!s.ask.submitted,step:s.ask.step||0,intent:s.ask.intent||""}:null}))}function p(){try{let i=JSON.parse(sessionStorage.getItem(a)||"[]");return Array.isArray(i)?l(i).map(s=>({...s,streaming:!1})):[]}catch{return[]}}function g(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}function v(i){let s=String(i||"").replace(/\s+/g," ").trim();return s=s.replace(/^【附件：[^】]*】/,"").trim(),s?s.length<=18?s:s.slice(0,18).replace(/[，。、；,.\s]+$/g,""):"\u65B0\u5BF9\u8BDD"}function _(i){let s=(i||[]).find(k=>k.role==="user"&&((k.content||"").trim()||(k.files||[]).length));if(!s)return"";let f=(s.content||"").trim();return f||(s.files||[]).map(k=>k.name).filter(Boolean).join("\u3001")}function z(i){let s=(i||[]).find(f=>f.role==="assistant"&&(f.content||"").trim()&&!f.streaming);return s?s.content.trim():""}function y(i){return l(i).map(s=>({...s,id:s.id||g(),streaming:!1}))}function D(i){return(i||[]).some(s=>s&&((s.content||"").trim()||(s.packed||"").trim()||s.files&&s.files.length||s.tools&&s.tools.length||s.visuals&&s.visuals.length))}function I(i){return(i||[]).map(s=>[s.role||"",(s.content||"").length,s.content?s.content.slice(-32):"",(s.packed||"").length,(s.files||[]).map(f=>f.name).join(","),(s.tools||[]).map(f=>(f.kind||"")+":"+(f.state||"")+":"+(f.note||"")+":"+(f.count||0)).join(","),(s.sources||[]).length,(s.webSources||[]).length,s.showSrc?1:0,s.showWebSrc?1:0,s.stopped?1:0,s.error||"",s.ask?s.ask.submitted?"S":(s.ask.step||0)+":"+JSON.stringify(s.ask.picks||{}):""].join("")).join("")}function L(i){if(!i)return[];if(!i._live){let s=y(i.messages||[]);i.messages=s,i._live=st(s),i._savedStamp=I(i._live),i._hasBody=D(s)}return i._live}function U(i){return i?i._isDraft?!0:D(i._live)||D(i.messages):!1}function j(){try{let i=JSON.parse(localStorage.getItem(e)||localStorage.getItem("zdk-chats")||"[]");return Array.isArray(i)?i.filter(s=>s&&s.id).map(s=>{let f=Array.isArray(s.messages)?s.messages:[];return{id:s.id,title:s.title||"\u65B0\u5BF9\u8BDD",titleReady:!!s.titleReady,createdAt:s.createdAt||Date.now(),updatedAt:s.updatedAt||s.createdAt||Date.now(),activeAt:s.activeAt||s.createdAt||s.updatedAt||Date.now(),pinned:!!s.pinned,pinnedAt:s.pinnedAt||0,messages:f,_hasBody:D(f)}}):[]}catch{return[]}}function we(i){let s=new Date(i||0);return s.setHours(0,0,0,0),s.getTime()}function de(i){let s=we(Date.now()),f=we(i);return f>=s?"today":f>=s-864e5?"yesterday":f>=s-6*864e5?"week":f>=s-29*864e5?"month":"older"}let xe=j();if(!xe.length){let i=p();i.some(s=>s.role==="user"&&((s.content||"").trim()||(s.files||[]).length))&&(xe=[{id:g(),title:v(_(i)),titleReady:!1,createdAt:Date.now(),updatedAt:Date.now(),activeAt:Date.now(),pinned:!1,pinnedAt:0,messages:i,_hasBody:!0}])}let te=R([]),Oe="";try{Oe=localStorage.getItem(r)||localStorage.getItem("zdk-chat-id")||""}catch{Oe=""}let E=R(""),$=R([]),ee=new Set;function Ie(){xe=[];try{localStorage.removeItem(e),localStorage.removeItem("zdk-chats")}catch{}}function Ue(i){i&&Pt[i]&&(clearTimeout(Pt[i]),delete Pt[i])}function ze(i,s=!1){let f=(i||[]).map(N=>String(N||"").trim()).filter(Boolean);if(!f.length)return;f.forEach(N=>ee.add(N));let k={ids:f,active_id:E.value||""},A=()=>{f.forEach(N=>ee.delete(N))};s?mn("/api/chats/delete",k,!0).finally(A):be.post("/api/chats/delete",k).catch(()=>({ok:!1})).finally(A)}let bt=R(""),$e=st({}),ft=R(""),dt=0,mt=0,yt=!1;function Vt(){return te.value.filter(i=>i&&i.id&&!ee.has(i.id)&&(D(i._live)||D(i.messages))).map(i=>{let s=i._live&&i._live.length?l(i._live):i.messages||[];return i.messages=s,{id:i.id,title:i.title||"\u65B0\u5BF9\u8BDD",titleReady:!!i.titleReady,createdAt:i.createdAt||0,updatedAt:i.updatedAt||0,activeAt:i.activeAt||i.createdAt||0,pinned:!!i.pinned,pinnedAt:i.pinnedAt||0,messages:s}})}function wt(i=!1,s=!1,f=null){if(dt&&(clearTimeout(dt),dt=0),mt&&typeof cancelIdleCallback=="function"&&(cancelIdleCallback(mt),mt=0),yt=!1,te.value.length>500){let he=te.value.filter(ge=>ge.pinned),re=te.value.filter(ge=>!ge.pinned).sort((ge,De)=>(De.activeAt||De.createdAt||0)-(ge.activeAt||ge.createdAt||0)),ae=new Set(he.concat(re).slice(0,500).map(ge=>ge.id));te.value=te.value.filter(ge=>ae.has(ge.id))}let A={chats:Vt(),active_id:E.value||"",replace:!!i};Array.isArray(f)&&f.length&&(A.restore_ids=f);let N=!1;if(s)try{let he=JSON.stringify(A);N=(typeof TextEncoder=="function"?new TextEncoder().encode(he).length:he.length*3)<=6e4}catch{N=!1}N?mn("/api/chats",A,!0):be.post("/api/chats",A).catch(()=>{})}async function xt(){try{let i=await be.get("/api/chats");if(!i||i.ok===!1)return;let s=Array.isArray(i.chats)?i.chats:[],f=new Set(Array.isArray(i.deleted_ids)?i.deleted_ids.map(String):[]);for(let ae of ee)f.add(String(ae));if(!s.length){if(!f.size&&xe.length){let ae=xe.filter(ge=>ge&&ge.id&&!f.has(String(ge.id)));if(ae.length){let ge=new Set(te.value.map(De=>De&&De.id).filter(Boolean));for(let De of ae)ge.has(De.id)||te.value.push(De);if(te.value.sort((De,Yt)=>(Yt.activeAt||Yt.createdAt||0)-(De.activeAt||De.createdAt||0)),!E.value&&te.value.length){let De=te.value.find(Yt=>Yt.id===Oe)||te.value[0];E.value=De.id,$.value=L(De)}wt(!1)}}else te.value.some(U)&&wt(!1);Ie();return}let k=new Map;for(let ae of te.value)ae&&ae.id&&k.set(String(ae.id),ae);let A=[],N=new Set;for(let ae of s){if(!ae||!ae.id||!Array.isArray(ae.messages))continue;let ge=String(ae.id);if(f.has(ge)||N.has(ge))continue;N.add(ge);let De=k.get(ge);if(De){let Yt=De._live&&De._live.length?De._live:De.messages||[];ae.messages.length>Yt.length&&!ht.has(ge)&&(De.messages=ae.messages,De._live=null,De._hasBody=D(ae.messages),E.value===ge&&($.value=L(De))),A.push(De)}else A.push({id:ge,title:ae.title||"\u65B0\u5BF9\u8BDD",titleReady:!!ae.titleReady,createdAt:ae.createdAt||Date.now(),updatedAt:ae.updatedAt||ae.createdAt||Date.now(),activeAt:ae.activeAt||ae.createdAt||Date.now(),pinned:!!ae.pinned,pinnedAt:ae.pinnedAt||0,messages:ae.messages,_hasBody:D(ae.messages)})}for(let ae of te.value){if(!ae||!ae.id)continue;let ge=String(ae.id);N.has(ge)||f.has(ge)||(ht.has(ge)||ae._isDraft||U(ae))&&(N.add(ge),A.push(ae))}A.sort((ae,ge)=>(ge.activeAt||ge.createdAt||0)-(ae.activeAt||ae.createdAt||0)),te.value=A;let he=E.value||Oe||(i.active_id?String(i.active_id):""),re=he?A.find(ae=>ae.id===he):null;!re&&A.length&&(re=A[0]),re?E.value!==re.id?(E.value=re.id,$.value=L(re),ct.value=ht.has(re.id)):!$.value.length&&(re.messages||[]).length&&($.value=L(re)):(E.value="",$.value=[],ct.value=!1),Ie()}catch{}}function ke(){yt=!0,dt&&clearTimeout(dt),dt=setTimeout(()=>{dt=0,typeof requestIdleCallback=="function"?(mt&&cancelIdleCallback(mt),mt=requestIdleCallback(()=>{mt=0,yt&&wt()},{timeout:1200})):yt&&wt()},350)}window.addEventListener("beforeunload",()=>{yt&&wt(!1,!0)});function ar(i){return(i||[]).map(s=>[s.role||"",s.content||"",s.packed||"",(s.files||[]).map(f=>f.name).join(","),s.error||""].join("")).join("")}function gr(i){if(!i)return;let s=te.value.find(N=>N.id===i);if(!s)return;let f=s._live||(i===E.value?$.value:null);if(!f)return;let k=I(f);if(s._savedStamp===k){if(i===E.value)try{localStorage.setItem(r,i)}catch{}return}let A=l(f);if(ar(A)!==ar(s.messages)&&(s.activeAt=Date.now(),s.updatedAt=s.activeAt),s.messages=A,s._savedStamp=k,s._hasBody=D(A),!s.titleReady){let N=_(s.messages);N&&(s.title=v(N))}if(ke(),i===E.value)try{localStorage.setItem(r,i)}catch{}}let Pt={};function kt(i){if(!i)return;let s=ht.has(i)?8e3:250;ht.has(i)&&Pt[i]||(clearTimeout(Pt[i]),Pt[i]=setTimeout(()=>{delete Pt[i],gr(i)},s))}function _t(){gr(E.value)}let We=R((()=>{try{return sessionStorage.getItem(n)||""}catch{return""}})()),ct=R(!1),Lt=st({}),ht=new Map,Rt=st({}),jt=V(()=>E.value&&Rt[E.value]||[]);function Lr(i){let s=E.value,f=s&&Rt[s];if(!f||i<0||i>=f.length)return;let[k]=f.splice(i,1),A=fr(k&&(k.text||k.question)||k||K("Queued message","\u6392\u961F\u8FFD\u95EE"));nr({message:K(`Removed "${A}" from queue`,`\u6392\u961F\u8FFD\u95EE\u300C${A}\u300D\u5DF2\u88AB\u79FB\u9664`),onUndo(){let N=Rt[s]||(Rt[s]=[]);N.splice(Math.min(i,N.length),0,k)}})}function tr(i){let s=E.value,f=s&&Rt[s];if(!f||i<0||i>=f.length)return;let[k]=f.splice(i,1);ct.value?(f.unshift(k),b(s)):ii(k)}function mr(i){let s=E.value,f=s&&Rt[s];if(!f||i<0||i>=f.length)return;let[k]=f.splice(i,1);k&&k.text&&(We.value=We.value?We.value+`
`+k.text:k.text),k&&Array.isArray(k.attachments)&&k.attachments.length&&(fa.value=[...fa.value,...k.attachments]),k&&Array.isArray(k.citedNews)&&k.citedNews.length&&(t.citedNews.value=[...t.citedNews.value,...k.citedNews]),Ct(()=>{typeof Ut=="function"&&Ut()})}function Mr(){let i=E.value,s=i&&Rt[i];if(!s||!s.length)return;let f=s.slice();s.splice(0,s.length),nr({message:K(`Cleared ${f.length} queued items`,`\u5DF2\u6E05\u7A7A ${f.length} \u6761\u6392\u961F\u8FFD\u95EE`),onUndo(){Rt[i]=f}})}let rr=!1,Nt=R(null),vr=new Map,Ur=R("main"),pe="main";function Ge(){let i=vr.get(pe)||{};Nt.value=i.chatlog||null,t.askInputEl&&(t.askInputEl.value=i.askInput||null),zo.value=i.attachInput||null,M0.value=i.modelWrap||null}function gt(i){let s=i||"main";if(s===pe){Ge();return}pe=s,Ur.value=s,wi.value=!1,Vn.value="",Ge(),or(),Ct(()=>{let f=Nt.value;f&&$.value.length&&Ar(f,f.scrollHeight)})}function kr(i,s){i&&(vr.set(i,s||{}),i===pe&&Ge())}function It(i){i&&(vr.delete(i),i===pe&&Ge())}function Ut(){let i=t.askInputEl&&t.askInputEl.value;if(!i)return;if(typeof i.focus=="function"){i.focus();return}let s=i.querySelector&&i.querySelector("textarea");s&&typeof s.focus=="function"&&s.focus()}let ur=R(!0),br=R(!1),zr=36,fe=64,Ae=0,et=!1,Ht=0,At=!1,_r=0,Pe=0,Qt=0,Gr=null;function ir(i){return i?Math.max(0,i.scrollHeight-i.scrollTop-i.clientHeight):0}function Br(i){if(!i||!$.value.length){br.value=!1;return}if(!(i.scrollHeight-i.clientHeight>24)){ur.value=!0,br.value=!1;return}let f=ir(i);br.value=!ur.value&&f>fe}function Ar(i,s){i&&(At=!0,i.scrollTop=s,Ht=i.scrollTop,_r&&cancelAnimationFrame(_r),_r=requestAnimationFrame(()=>{_r=0,At=!1,Nt.value&&(Ht=Nt.value.scrollTop)}))}function Er(){Pe=0,Qt&&(clearTimeout(Qt),Qt=0)}function or(){Er(),ur.value=!0,br.value=!1,Ht=Nt.value?Nt.value.scrollTop:0}function Kr(i){Ae&&(cancelAnimationFrame(Ae),Ae=0),et=!1,Pe&&(Er(),i&&(i.scrollTop=i.scrollTop)),ur.value=!1,Br(i||Nt.value)}function _a(i){i&&i.deltaY<0&&Kr(Nt.value)}function Pr(i){let s=i&&i.touches&&i.touches[0];Gr=s?s.clientY:null}function Wr(i){let s=i&&i.touches&&i.touches[0];s&&(Gr!==null&&s.clientY>Gr+6&&Kr(Nt.value),Gr=s.clientY)}function Zt(){Gr=null}function Xr(){let i=Nt.value;if(!i)return;let s=i.scrollTop,f=ir(i),k=s<Ht-2,A=s>Ht+1;if(Pe){k?Kr(i):(f<=8||performance.now()>=Pe)&&(Er(),ur.value=!0,br.value=!1),Ht=s;return}if(!At&&k){Kr(i),Ht=s;return}!ur.value&&f<=zr&&(A||f<=4)?(ur.value=!0,br.value=!1):Br(i),Ht=s}let Ke=V(()=>$.value.filter(i=>i.role==="user").length),Nr=null;pt(()=>$.value.length,i=>{clearTimeout(Nr),Nr=setTimeout(_t,250),i||or()}),pt(We,i=>{try{sessionStorage.setItem(n,i||"")}catch{}}),pt(Nt,i=>{or(),i&&$.value.length&&Ar(i,i.scrollHeight)});function sr(i=!1){if(i)Er(),ur.value=!0,br.value=!1,et=!0;else if(!ur.value){Br(Nt.value);return}Ae||(Ae=requestAnimationFrame(()=>{Ae=0;let s=et;et=!1;let f=Nt.value;if(f){if(!s&&!ur.value){Br(f);return}!s&&Pe&&performance.now()<Pe||(Ar(f,f.scrollHeight),br.value=!1)}}))}function qa(){let i=Nt.value;if(Er(),ur.value=!0,br.value=!1,et=!1,Ae&&(cancelAnimationFrame(Ae),Ae=0),!i)return;if(typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||ir(i)<=40){Ar(i,i.scrollHeight);return}Pe=performance.now()+420,Ht=i.scrollTop;try{i.scrollTo({top:i.scrollHeight,behavior:"smooth"})}catch{Er(),Ar(i,i.scrollHeight);return}Qt=setTimeout(()=>{Qt=0,Pe=0;let f=Nt.value;ur.value&&f&&ir(f)>2&&Ar(f,f.scrollHeight)},430)}function $a(i){if(!i||i.state==="running")return"running";if(i.kind==="think")return"ok";if(i.kind==="shell"||i.kind==="browser"||i.kind==="api"||i.kind==="web_fetch")return i.note==="\u5931\u8D25"||i.note==="\u672A\u6267\u884C"||i.exit!=null&&i.exit!==0?"none":"ok";if(i.kind==="web_search")return i.note==="\u5931\u8D25"||i.exit!=null&&i.exit!==0?"none":(Number(i.count)||0)>0?"ok":"few";let s=Number(i.count)||0;return s<=0?"none":s<4?"few":"ok"}function Jr(i){let s=String(i||"");return ln.value?$o(s):s}function yn(i){if(!i)return"";if(i.kind==="think")return i.state==="running"?K("Thinking","\u601D\u8003\u4E2D"):K("Thought","\u5DF2\u601D\u8003");if(i.kind==="read")return K('Read "'+(i.query||"")+'"',"\u9605\u8BFB\u300C"+(i.query||"")+"\u300D");if(i.kind==="web_search"){let s=Jr(i.query).replace(/\s+/g," ");return K("Web Search \xB7 ","\u8054\u7F51\u641C\u7D22 \xB7 ")+(s.length>72?s.slice(0,72)+"\u2026":s||K("Web","\u7F51\u9875"))}if(i.kind==="web_fetch"){let s=Jr(i.query).replace(/\s+/g," ");return K("Read Page \xB7 ","\u8BFB\u53D6\u7F51\u9875 \xB7 ")+(s.length>72?s.slice(0,72)+"\u2026":s||K("Page","\u9875\u9762"))}if(i.kind==="api"){let s=Jr(i.query).replace(/\s+/g," ");return"API \xB7 "+(s.length>72?s.slice(0,72)+"\u2026":s||K("Request","\u8BF7\u6C42"))}if(i.kind==="browser"){let s=Jr(i.query).replace(/\s+/g," ");return K("Browser \xB7 ","\u6D4F\u89C8\u5668 \xB7 ")+(s.length>72?s.slice(0,72)+"\u2026":s||K("Action","\u64CD\u4F5C"))}if(i.kind==="shell"){let s=String(i.query||"").replace(/\s+/g," ");return K("Shell ","\u7EC8\u7AEF ")+(s.length>72?s.slice(0,72)+"\u2026":s)}if(i.kind==="news"){let s=Jr(i.query).replace(/\s+/g," ");return K("News \xB7 ","\u65B0\u95FB\u60C5\u62A5 \xB7 ")+(s.length>72?s.slice(0,72)+"\u2026":s||K("Query","\u68C0\u7D22"))}if(i.kind==="market"||i.kind==="visual"){let s=Jr(i.query).replace(/\s+/g," ");return s.length>72?s.slice(0,72)+"\u2026":s||(i.kind==="market"?K("Market Data","\u884C\u60C5\u4E0E\u91CF\u5316"):K("Chart","\u56FE\u8868"))}return K('Search "'+Jr(i.query)+'"',"\u68C0\u7D22\u300C"+(i.query||"")+"\u300D")}function Wa(i){return!i||i.kind==="think"?"":i.kind==="web_search"?i.state!=="done"?K("Searching\u2026","\u641C\u7D22\u4E2D\u2026"):Jr(i.note)||K((Number(i.count)||0)+" pages",(Number(i.count)||0)+" \u6761\u7F51\u9875"):i.kind==="web_fetch"?i.state!=="done"?K("Reading\u2026","\u8BFB\u53D6\u4E2D\u2026"):Jr(i.note)||K("Read","\u5DF2\u8BFB\u53D6"):i.kind==="api"||i.kind==="news"||i.kind==="market"||i.kind==="visual"?i.state!=="done"?K("Querying\u2026","\u68C0\u7D22\u4E2D\u2026"):Jr(i.note)||K((Number(i.count)||0)+" items",(Number(i.count)||0)+" \u6761"):i.kind==="browser"?i.state!=="done"?K("Running\u2026","\u64CD\u4F5C\u4E2D\u2026"):Jr(i.note)||K("Done","\u5B8C\u6210"):i.kind==="shell"?i.state!=="done"?K("Running\u2026","\u6267\u884C\u4E2D\u2026"):Jr(i.note)||K("Done","\u5B8C\u6210"):i.state==="done"?K((Number(i.count)||0)+" chunks",(Number(i.count)||0)+" \u6BB5"):i.kind==="read"?K("Reading\u2026","\u8BFB\u53D6\u4E2D\u2026"):K("Searching\u2026","\u68C0\u7D22\u4E2D\u2026")}let sa=24,Ot=3,Na=1;function Ia(i){let s=i&&i.tools||[],f=s.length;if(f<=1)return 0;let k=s[f-1];return k&&k.state==="running"?f-2:f-1}function La(i){return(i&&i.tools||[]).length?Ot*sa:0}function ja(i){return(i&&i.tools||[]).length?(Na-Ia(i))*sa:0}function jr(i,s){let f=s-Ia(i);return f===0?"on":f===1||f===-1?"near":"far"}function dr(i){let s=i&&i.tools||[];for(let k=s.length-1;k>=0;k--)if(s[k].kind==="think"&&s[k].state==="running"){s[k].state="done";break}let f=i&&i.reasoningSteps||[];for(let k=f.length-1;k>=0;k--)if(f[k].state==="running"){f[k].state="done",!f[k].durationMs&&f[k].startedAt&&(f[k].durationMs=Math.max(0,Date.now()-f[k].startedAt));break}}function Ir(i){let s=new Map;for(let f of i||[])for(let k of f.sources||[]){let A=Number(k&&k.n);!A||s.has(A)||s.set(A,k)}return[...s.values()].sort((f,k)=>Number(f.n)-Number(k.n))}let ba=V(()=>Ir($.value)),Da=V(()=>new Map(ba.value.map(i=>[String(i.n),i]))),ya=V(()=>new Set(ba.value.map(i=>String(i.n))));function dn(){return ba.value}function la(i,s){let f=String(i),A=(s&&s.sources||[]).find(N=>String(N.n)===f);return A||Da.value.get(f)||null}function Qa(i,s,f){let k=f||new Map((s||dn()).map(ge=>[String(ge.n),ge])),A=[],N=new Set,he=String(i||""),re=/〔(\d+)〕/g,ae;for(;ae=re.exec(he);){let ge=ae[1];if(N.has(ge))continue;let De=k.get(ge);De&&(N.add(ge),A.push(De))}return A}function Kt(i){if(!i)return[];let s=i.content||"",f=i.sources||[],A=ba.value.length+":"+f.length+":"+s.length;if(i._dispSrc&&i._dispSrcKey===A&&i._dispSrcRaw===s)return i._dispSrc;let N=Qa(s,ba.value,Da.value),he=new Map;for(let ae of N.concat(f)){let ge=Number(ae&&ae.n);!ge||he.has(ge)||he.set(ge,ae)}let re=[...he.values()].sort((ae,ge)=>Number(ae.n)-Number(ge.n));return i._dispSrc=re,i._dispSrcKey=A,i._dispSrcRaw=s,re}function pr(i){i&&(i.showSrc=!i.showSrc)}function Yr(i){i&&(i.showWebSrc=!i.showWebSrc)}function ca(i){return(i&&i.webSources||[]).filter(s=>s&&s.cited).length}function H(i){let s=(i&&i.webSources||[]).slice();return s.sort((f,k)=>{let A=f&&f.cited?1:0,N=k&&k.cited?1:0;return N!==A?N-A:(Number(k&&k.score)||0)-(Number(f&&f.score)||0)}),s}function J(i){try{return new URL(String(i||"")).hostname||""}catch{return""}}async function ve(i){if(i){if(t.hasNativeBrowser.value||t.cfg.browser&&t.browserState.ready)try{await t.openNewsInBrowser(i);return}catch{}window.open(i,"_blank","noopener,noreferrer")}}function Ee(i){if(!i)return;let s=i.sources||(i.sources=[]);for(let f of Qa(i.content,ba.value,Da.value))s.some(k=>Number(k.n)===Number(f.n))||s.push(f)}function je(i){return(i||"").replace(/<\s*(think|thinking|reasoning|minimax:thinking)[^>]*>[\s\S]*?<\/\s*\1\s*>/gi,"").replace(/<\s*(think|thinking|reasoning|minimax:thinking)[^>]*>[\s\S]*$/gi,"").replace(/<\|thought\|>[\s\S]*?<\|\/thought\|>/gi,"").replace(/<\|begin_of_thought\|>[\s\S]*?<\|end_of_thought\|>/gi,"").replace(/<\|thought\|>[\s\S]*$/gi,"").replace(/<\|begin_of_thought\|>[\s\S]*$/gi,"").replace(/◁think▷[\s\S]*?◁\/think▷/gi,"").replace(/◁think▷[\s\S]*$/gi,"")}function St(i){if(i&&i._noCite)return new Set;let s=new Set(ya.value),f=i&&i.sources||[];for(let A of f)s.add(String(A.n));let k=i&&i.webSources||[];for(let A=0;A<k.length;A++)s.add(String(A+1));return s}let lr=new Tl({gfm:!0,breaks:!0});lr.use(_p({throwOnError:!1,strict:"ignore",trust:!1,nonStandard:!0}));function Hr(i){let s="",f=0;for(;f<i.length;){if(i.startsWith("```",f)||i[f]==="`"){let A=i.startsWith("```",f)?"```":"`",N=i.indexOf(A,f+A.length),he=N===-1?i.length:N+A.length;s+=i.slice(f,he),f=he;continue}if(i.startsWith("\\[",f)||i.startsWith("\\(",f)){let k=i.startsWith("\\[",f)?"\\[":"\\(",A=k==="\\["?"\\]":"\\)",N=i.indexOf(A,f+2);if(N!==-1){let he=i.slice(f+2,N);s+=k==="\\["?"$$"+he+"$$":"$"+he+"$",f=N+2;continue}}s+=i[f],f+=1}return s}function ra(i,s){try{return Ms.renderToString(i,{displayMode:!!s,throwOnError:!0,strict:"ignore",trust:!1})}catch{return""}}function Rr(i,s,f){let k=ra(s,f);if(!k){i.classList.add("md-math-raw"),i.textContent=(f?"$$":"$")+s+(f?"$$":"$");return}i.classList.remove("md-math-raw"),i.innerHTML=k}function Ca(i,s){return!s||!s.size?!1:s.has(String(i))}function X(i){let s=String(i||"").trim();return/^(https?:|mailto:)/i.test(s)?s:""}function yr(i){return[i.b?1:0,i.i?1:0,i.d?1:0,i.code?1:0,i.href||"",i.cite?1:0,i.n||""].join("")}function aa(i,s,f){if(!s)return;let k=yr(f),A=i[i.length-1];if(A&&A.kind==="run"&&A.key===k){A.text+=s;return}i.push({kind:"run",key:k,text:s,marks:f})}function Cr(i,s,f,k){if(!s)return;if(f.code){aa(i,s,f);return}let A=/〔(\d+)〕/g,N=0,he;for(;he=A.exec(s);)aa(i,s.slice(N,he.index),f),Ca(he[1],k)?aa(i,he[0],{...f,cite:1,n:he[1]}):aa(i,he[0],f),N=he.index+he[0].length;aa(i,s.slice(N),f)}function Qr(i,s,f,k){for(let A of i||[])if(A)if(A.type==="text"||A.type==="escape")Cr(k,A.text||"",s,f);else if(A.type==="br")k.push({kind:"br",key:"br"});else if(A.type==="strong")Qr(A.tokens,{...s,b:1},f,k);else if(A.type==="em")Qr(A.tokens,{...s,i:1},f,k);else if(A.type==="del")Qr(A.tokens,{...s,d:1},f,k);else if(A.type==="codespan")Cr(k,A.text||"",{...s,code:1},f);else if(A.type==="link"){let N=X(A.href);N?Qr(A.tokens||[],{...s,href:N},f,k):Cr(k,A.text||"",s,f)}else if(A.type==="image"){let N=X(A.href);N?k.push({kind:"img",key:"img"+N,href:N,alt:A.text||""}):A.text&&Cr(k,A.text,s,f)}else A.type==="inlineKatex"?k.push({kind:"math",key:"math"+(A.displayMode?"1":"0")+""+(A.text||""),tex:A.text||"",display:!!A.displayMode}):A.type==="html"?Cr(k,A.text||"",s,f):A.tokens?Qr(A.tokens,s,f,k):A.text&&Cr(k,A.text,s,f)}function wa(i,s){let f=[];return Qr(i,{},s,f),f}function Ta(i){let s=[],f=String(i||"").split(`
`);return f.forEach((k,A)=>{aa(s,k,{}),A<f.length-1&&s.push({kind:"br",key:"br"})}),s}function Zr(i){try{return lr.lexer(Hr(i||"")).filter(s=>s&&s.type!=="space"&&s.type!=="def")}catch{return[{type:"paragraph",raw:i||"",text:i||"",tokens:[{type:"text",text:i||""}]}]}}function Fa(i){return i?i.type==="heading"?"h"+(i.depth||1):i.type==="list"?i.ordered?"ol":"ul":i.type:""}function nn(i){if(!i||!i.parentNode)return;let s=i.textContent||"",f=i.previousSibling;if(f&&f.nodeType===3)f.nodeValue+=s,i.remove();else{let k=i.nextSibling;k&&k.nodeType===3?(k.nodeValue=s+k.nodeValue,i.remove()):i.replaceWith(document.createTextNode(s))}}function An(i,s){if(!s)return document.createTextNode(i);let f=document.createElement("span");return f.className="ch ch-in",f.textContent=i,f.addEventListener("animationend",()=>nn(f),{once:!0}),f}function wn(i,s){if(!s)return;let f=s.match(/(\s+|\S{1,6})/g);if(!f){i.appendChild(An(s,!0));return}if(f.length>18){i.appendChild(document.createTextNode(s));return}let k=document.createDocumentFragment();for(let A=0;A<f.length;A++){let N=f[A];k.appendChild(/^\s+$/.test(N)?document.createTextNode(N):An(N,!0))}i.appendChild(k)}function $n(i){let s;return i.cite?(s=document.createElement("span"),s.className="cite md-run",s.dataset.n=i.n||""):i.href?(s=document.createElement("a"),s.className="md-a md-run",s.href=i.href,s.target="_blank",s.rel="noopener noreferrer"):i.code?(s=document.createElement("code"),s.className="md-run"):i.d?(s=document.createElement("del"),s.className="md-run"):i.b?(s=document.createElement("strong"),s.className="md-run"):i.i?(s=document.createElement("em"),s.className="md-run"):(s=document.createElement("span"),s.className="md-run"),i.b&&s.tagName!=="STRONG"&&s.classList.add("md-b"),i.i&&s.tagName!=="EM"&&s.classList.add("md-em"),i.d&&s.tagName!=="DEL"&&s.classList.add("md-d"),i.code&&s.tagName!=="CODE"&&s.classList.add("md-code"),s}function x(i,s,f){let k=s||"";if(!f){i.textContent=k;return}wn(i,k)}function B(i,s,f,k){let A=s||"",N=f||"";if(!k){i.textContent!==N&&(i.textContent=N);return}if(N===A)return;if(N.startsWith(A)&&(i.textContent||"")===A){wn(i,N.slice(A.length));return}let he=Array.from(A),re=Array.from(N),ae=0,ge=Math.min(he.length,re.length);for(;ae<ge&&he[ae]===re[ae];)ae++;i.textContent=re.slice(0,ae).join(""),wn(i,re.slice(ae).join(""))}function G(i,s){if(i.kind==="br")return document.createElement("br");if(i.kind==="img"){let k=document.createElement("img");return k.className="md-img",k.src=i.href,k.alt=i.alt||"",k.loading="lazy",k}if(i.kind==="math"){let k=document.createElement("span");return k.className="md-math"+(i.display?" md-math-block":""),Rr(k,i.tex,i.display),k}let f=$n(i.marks||{});return x(f,i.text,s),f}function se(i,s){return!i||!s||i.kind!==s.kind||i.key!==s.key?!1:i.kind==="run"?i.text===s.text:i.kind==="img"?i.href===s.href&&i.alt===s.alt:!0}function Q(i,s,f,k){if(!i)return;let A=[...i.childNodes].find(ge=>ge.nodeType===1&&ge.classList&&ge.classList.contains("caret")),N=[...i.childNodes].filter(ge=>ge!==A),he=ge=>{A&&A.parentNode===i?i.insertBefore(ge,A):i.appendChild(ge)},re=0,ae=Math.min(s.length,f.length);for(;re<ae&&se(s[re],f[re]);)re++;re<s.length&&re<f.length&&N[re]&&s[re].kind==="run"&&f[re].kind==="run"&&s[re].key===f[re].key&&(f[re].text.startsWith(s[re].text)||s[re].text.startsWith(f[re].text))&&(B(N[re],s[re].text,f[re].text,k),re+=1);for(let ge=N.length-1;ge>=re;ge--)N[ge].remove();for(let ge=re;ge<f.length;ge++)he(G(f[ge],k&&ge>=s.length))}function Qe(i){let s=new Set(["P","DIV","H1","H2","H3","H4","H5","H6","UL","OL","LI","BLOCKQUOTE","PRE","CODE","TABLE","THEAD","TBODY","TR","TD","TH"]),f=i;for(let k=0;k<16;k++){let A=[...f.children].filter(he=>!he.classList.contains("caret"));if(!A.length)return f;let N=A[A.length-1];if(N.classList.contains("md-run")||N.classList.contains("md-img")||N.classList.contains("md-math")||N.tagName==="BR"||N.tagName==="INPUT"||!s.has(N.tagName))return f;f=N}return f}function Fe(i){return[...i.children].filter(s=>!s.classList.contains("caret"))}function qt(i,s){let f=i.querySelector(":scope > .caret");f?i.insertBefore(s,f):i.appendChild(s)}function vt(i,s,f,k,A){let N=s||[],he=f||[],re=Fe(i),ae=0;for(;ae<N.length&&ae<he.length&&Fa(N[ae])===Fa(he[ae])&&(N[ae].raw||"")===(he[ae].raw||"");)ae++;let ge=ae;ge<N.length&&ge<he.length&&re[ge]&&(cr(re[ge],N[ge],he[ge],k,A),ge+=1);for(let De=re.length-1;De>=ge;De--)re[De].remove();for(let De=ge;De<he.length;De++)qt(i,Sa(he[De],k,A))}function cr(i,s,f,k,A){if(Fa(s)!==Fa(f)){let N=Sa(f,k,A);return i.replaceWith(N),N}if(f.type==="paragraph"||f.type==="text"||f.type==="heading")return Q(i,wa(s.tokens,A),wa(f.tokens,A),k),i;if(f.type==="list")return Va(i,s,f,k,A),i;if(f.type==="blockquote")return vt(i,s.tokens||[],f.tokens||[],k,A),i;if(f.type==="blockKatex")return((s.text||"")!==(f.text||"")||!i.querySelector(".katex"))&&Rr(i,f.text||"",!0),i;if(f.type==="code"){let N=i.querySelector("code")||i;return Q(N,Ta(s.text||""),Ta(f.text||""),k),i}if(f.type==="table")return ai(i,s,f,k,A),i;if(f.type==="html"){let N=[],he=[];Cr(N,s.text||"",{},A),Cr(he,f.text||"",{},A),Q(i,N,he,k)}return i}function Sa(i,s,f){if(i.type==="paragraph"||i.type==="text"){let N=document.createElement(i.type==="paragraph"?"p":"div");return N.className=i.type==="paragraph"?"md-p":"md-line",Q(N,[],wa(i.tokens,f),s),N}if(i.type==="heading"){let N=document.createElement("h"+Math.min(6,Math.max(1,i.depth||2)));return N.className="md-h",Q(N,[],wa(i.tokens,f),s),N}if(i.type==="list"){let N=document.createElement(i.ordered?"ol":"ul");return i.ordered&&i.start&&(N.start=i.start),Va(N,{items:[]},i,s,f),N}if(i.type==="blockquote"){let N=document.createElement("blockquote");return N.className="md-bq",vt(N,[],i.tokens||[],s,f),N}if(i.type==="code"){let N=document.createElement("div");N.className="md-pre-wrap";let he=document.createElement("pre");he.className="md-pre";let re=document.createElement("code");i.lang&&(re.className="lang-"+String(i.lang).replace(/[^\w+-]/g,"")),he.appendChild(re),Q(re,[],Ta(i.text||""),s);let ae=document.createElement("button");ae.type="button",ae.className="md-pre-copy",ae.title="\u590D\u5236\u4EE3\u7801",ae.setAttribute("aria-label","\u590D\u5236\u4EE3\u7801");let ge='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.6"/><path d="M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5"/></svg>',De='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.5l3.2 3.2L13 5"/></svg>';return ae.innerHTML=ge,ae.addEventListener("click",Yt=>{Yt.stopPropagation();let $t=re.textContent||"";$t&&Promise.resolve().then(()=>navigator.clipboard.writeText($t)).then(()=>{ae.classList.add("is-copied"),ae.innerHTML=De,clearTimeout(ae._t),ae._t=setTimeout(()=>{ae.classList.remove("is-copied"),ae.innerHTML=ge},2e3)}).catch(()=>{})}),N.appendChild(he),N.appendChild(ae),N}if(i.type==="hr")return document.createElement("hr");if(i.type==="blockKatex"){let N=document.createElement("div");return N.className="md-math md-math-block",Rr(N,i.text||"",!0),N}if(i.type==="table")return Wn(i,s,f);let k=document.createElement("p");k.className="md-p";let A=[];return Cr(A,i.text||i.raw||"",{},f),Q(k,[],A,s),k}function Va(i,s,f,k,A){f.ordered&&f.start&&(i.start=f.start);let N=s.items||[],he=f.items||[],re=[...i.children],ae=0;for(;ae<N.length&&ae<he.length&&(N[ae].raw||"")===(he[ae].raw||"");)ae++;let ge=ae;ge<N.length&&ge<he.length&&re[ge]&&(Tn(re[ge],N[ge],he[ge],k,A),ge+=1);for(let De=re.length-1;De>=ge;De--)re[De].remove();for(let De=ge;De<he.length;De++)i.appendChild(Ii(he[De],k,A))}function Cn(i){let s=document.createElement("input");return s.type="checkbox",s.disabled=!0,s.checked=!!i.checked,s.setAttribute("disabled",""),i.checked?s.setAttribute("checked",""):s.removeAttribute("checked"),s.tabIndex=-1,s}function Ii(i,s,f){let k=document.createElement("li");i.task&&(k.className="md-task",k.appendChild(Cn(i)));let A=document.createElement("div");return A.className="md-li-body",vt(A,[],i.tokens||[],s,f),k.appendChild(A),k}function Tn(i,s,f,k,A){let N=!!f.task,he=i.querySelector(":scope > input");N&&!he?i.insertBefore(Cn(f),i.firstChild):N&&he?he.checked=!!f.checked:!N&&he&&he.remove(),i.classList.toggle("md-task",N);let re=i.querySelector(":scope > .md-li-body");re||(re=document.createElement("div"),re.className="md-li-body",i.appendChild(re)),vt(re,s.tokens||[],f.tokens||[],k,A)}function Ma(i,s){if(i&&i.tokens)return wa(i.tokens,s);let f=[];return Cr(f,i&&i.text||"",{},s),f}function on(i,s,f,k){let A=document.createElement(i);return s&&s.align&&(A.style.textAlign=s.align),Q(A,[],Ma(s,k),f),A}function Wn(i,s,f){let k=document.createElement("table"),A=document.createElement("thead"),N=document.createElement("tr");for(let re of i.header||[])N.appendChild(on("th",re,s,f));A.appendChild(N);let he=document.createElement("tbody");for(let re of i.rows||[]){let ae=document.createElement("tr");for(let ge of re)ae.appendChild(on("td",ge,s,f));he.appendChild(ae)}return k.appendChild(A),k.appendChild(he),k}function ai(i,s,f,k,A){let N=(s.header||[]).length,he=(f.header||[]).length;if(!N||N!==he){i.replaceWith(Wn(f,k,A));return}let re=[...i.querySelectorAll("thead th")];(f.header||[]).forEach((Wt,Et)=>{let Fr=s.header&&s.header[Et];Fr&&Wt&&Fr.text===Wt.text&&Fr.align===Wt.align||(Wt&&Wt.align&&(re[Et].style.textAlign=Wt.align),Q(re[Et],Ma(Fr,A),Ma(Wt,A),k))});let ae=i.querySelector("tbody"),ge=s.rows||[],De=f.rows||[],Yt=[...ae.children],$t=0;for(;$t<ge.length&&$t<De.length&&ge[$t].length===De[$t].length;){let Wt=ge[$t],Et=De[$t],Fr=!0;for(let Za=0;Za<Et.length;Za++)if(!Wt[Za]||!Et[Za]||Wt[Za].text!==Et[Za].text||Wt[Za].align!==Et[Za].align){Fr=!1;break}if(!Fr){let Za=[...Yt[$t].children];Et.forEach((Un,_n)=>{Wt[_n]&&Un&&Wt[_n].text===Un.text&&Wt[_n].align===Un.align||(Un&&Un.align&&(Za[_n].style.textAlign=Un.align),Q(Za[_n],Ma(Wt[_n],A),Ma(Un,A),k))})}$t+=1}for(let Wt=Yt.length-1;Wt>=$t;Wt--)Yt[Wt].remove();for(let Wt=$t;Wt<De.length;Wt++){let Et=document.createElement("tr");for(let Fr of De[Wt])Et.appendChild(on("td",Fr,k,A));ae.appendChild(Et)}}let h=new WeakMap,S=new Map;function M(i,s){let f=i||"";s&&s.role==="user"&&(f=ln.value?f.replace(/^【补充条件】/gm,"[Follow-up Details]"):f.replace(/^\[Follow-up Details\]/gm,"\u3010\u8865\u5145\u6761\u4EF6\u3011"));let k=ba.value.length,A=s&&s.sources&&s.sources.length||0,N=!!(s&&s._noCite),he=`${k}:${A}:${N?1:0}:${f.length}`;if(s&&typeof s=="object"){let ge=h.get(s);if(ge&&ge.key===he&&ge.raw===f)return ge.html}else{let ge=`${he}|${f}`;if(S.has(ge))return S.get(ge)}let re=document.createElement("div");vt(re,[],Zr(je(f)),!1,St(s));let ae=re.innerHTML;if(s&&typeof s=="object")h.set(s,{key:he,raw:f,html:ae});else{let ge=`${he}|${f}`;S.size>=64&&S.delete(S.keys().next().value),S.set(ge,ae)}return ae}let P=new Map,Z=new Set,me=0;function Se(i,s){if(!s||!s.el)return;let f=s.el,k=!!(i.streaming&&!i.ask),A=i.content||"",N=ba.value.length,he=i.sources&&i.sources.length||0,re=N+":"+he+":"+A.length;if(!k&&s.ready&&s.cacheKey===re&&s.lastContent===A){let De=f.querySelector(".caret");De&&De.remove();return}if(!k&&!s.ready&&i._asstHtml&&i._asstKey===re&&i._asstContent===A){f.innerHTML=i._asstHtml,s.ready=!0,s.cacheKey=re,s.lastContent=A;return}let ae=Zr(je(A));vt(f,s.tokens||[],ae,!!(s.ready&&k),St(i));let ge=f.querySelector(".caret");k?(ge||(ge=document.createElement("span"),ge.className="caret"),Qe(f).appendChild(ge)):(ge&&ge.remove(),(!i._asstHtml||i._asstContent!==A||i._asstKey!==re)&&(f.querySelectorAll("span.ch").forEach(nn),i._asstHtml=f.innerHTML,i._asstKey=re,i._asstContent=A)),s.tokens=ae,s.ready=!0,s.cacheKey=re,s.lastContent=A}function Be(i){let s=P.get(i);if(s)for(let f of s.values())Se(i,f)}function Ye(){me=0;let i=[...Z];Z.clear();for(let s of i)Be(s)}function it(i){i&&(Z.add(i),me||(me=requestAnimationFrame(Ye)))}function ua(i,s,f="main"){let k=f||"main",A=P.get(i);if(!s){A&&(A.delete(k),A.size||P.delete(i));return}A||(A=new Map,P.set(i,A));for(let[re,ae]of P)if(re!==i){for(let[ge,De]of ae)De.el===s&&ae.delete(ge);ae.size||P.delete(re)}let N=A.get(k);if(N&&N.el===s){(i.streaming||N.lastContent!==(i.content||""))&&it(i);return}let he={el:s,tokens:[],ready:!1,cacheKey:"",lastContent:""};A.set(k,he),Se(i,he)}function xn(i){return{animationDelay:Math.min(Number(i)||0,12)*40+"ms"}}function sn(i,s){let f=Math.max(0,(Number(s)||0)-4);if(!(i<f))return{animationDelay:(i-f)*35+"ms"}}let kn=R(null),jn=null;function ni(){jn&&(clearTimeout(jn),jn=null)}function c(){ni(),jn=setTimeout(()=>{kn.value=null},180)}function T(i,s){let f=i.target&&i.target.closest?i.target.closest(".cite"):null;if(!f)return;ni();let k=f.getAttribute("data-n"),A=f.getBoundingClientRect(),he=Math.max(12,Math.min(A.left,(window.innerWidth||1280)-320-12)),ae=A.bottom+180>(window.innerHeight||800)?Math.max(12,A.top-148):A.bottom+6,ge=la(k,s);if(ge&&ge.doc_id){let Wt=[ge.doc_no,ge.article,ge.page?`P.${ge.page}`:""].filter(Boolean).join(" \xB7 ");kn.value={kind:"doc",title:ge.title||ge.doc_no||`\u3014${k}\u3015`,meta:Wt,snippet:ge.text||"",raw:ge,x:he,y:ae};return}let De=Number(k)-1,Yt=H(s),$t=De>=0&&(Yt[De]||(s&&s.webSources||[])[De])||null;$t&&$t.url&&(kn.value={kind:"web",title:$t.title||$t.url,meta:[$t.site||J($t.url),$t.date].filter(Boolean).join(" \xB7 "),snippet:$t.snippet||"",raw:$t,x:he,y:ae})}function ce(i){(i.target&&i.target.closest?i.target.closest(".cite"):null)&&c()}function ue(i){i&&(kn.value=null,i.kind==="doc"&&i.raw&&i.raw.doc_id?t.openDoc(i.raw.doc_id,i.raw.chunk_id):i.kind==="web"&&i.raw&&i.raw.url&&ve(i.raw.url))}function Re(i){if(ct.value)return;let s=$.value;if(!Array.isArray(s)||i<0||i>=s.length)return;let f=-1;for(let N=i-1;N>=0;N--)if(s[N]&&s[N].role==="user"){f=N;break}if(f<0)return;let k=s[f],A=String(k.content||"").trim();A&&(s.splice(f),We.value=A,Ct(()=>ii()))}function ut(i,s){let f=i.target.closest(".cite");if(!f)return;let k=f.getAttribute("data-n"),A=la(k,s);if(A&&A.doc_id){s.showSrc=!0,t.openDoc(A.doc_id,A.chunk_id);return}let N=Number(k)-1,he=H(s),re=N>=0&&(he[N]||(s&&s.webSources||[])[N])||null;if(re&&re.url){s.showWebSrc=!0,ve(re.url);return}ne.info("\u672A\u627E\u5230\u5F15\u7528 \u3014"+k+"\u3015 \u5BF9\u5E94\u7684\u6587\u6863\u6216\u7F51\u9875\u6765\u6E90")}function d(i){i.shiftKey||(i.preventDefault(),ii())}function b(i){let s=i&&ht.get(i);s&&s.abort()}function W(){b(E.value)}function le(i={}){let s=i&&i.stay!==void 0?!!i.stay:pe==="rail";_t(),wt(!1);let f=te.value.find(k=>k&&k._isDraft&&!D(k._live)&&!D(k.messages));if(f)E.value=f.id,$.value=L(f);else{let k={id:g(),title:"\u65B0\u5BF9\u8BDD",titleReady:!1,createdAt:Date.now(),updatedAt:Date.now(),activeAt:Date.now(),pinned:!1,pinnedAt:0,messages:[],_isDraft:!0};te.value.unshift(k);let A=te.value[0];E.value=A.id,$.value=L(A)}We.value="",fa.value=[],ct.value=!1,or();try{localStorage.setItem(r,E.value)}catch{}s||(t.tab.value="ask")}function ye(i,s,f){let k=(i||[]).slice().sort((he,re)=>he.index-re.index),A=te.value.slice(),N=[];for(let{conv:he,index:re}of k)!he||!he.id||(ee.delete(he.id),N.push(he.id),!A.some(ae=>ae.id===he.id)&&A.splice(Math.min(re,A.length),0,he));if(te.value=A,s){let he=te.value.find(re=>re.id===s);if(he){E.value=he.id,$.value=L(he),ct.value=ht.has(he.id);try{localStorage.setItem(r,he.id)}catch{}or(),$.value.length&&sr(!0)}}typeof f=="function"&&f(),wt(!1,!1,N)}function Ze(i){if(!i)return;let s=te.value.findIndex(A=>A.id===i.id);if(s<0)return;let f=E.value,k=fr(i.title||"\u65B0\u5BF9\u8BDD");if(i._isDraft&&!D(i._live)&&!D(i.messages)){if(te.value=te.value.filter(A=>A.id!==i.id),E.value===i.id){let A=te.value[0];E.value=A?A.id:"",$.value=A?L(A):[],or(),$.value.length&&sr(!0)}nr({message:`\u4F1A\u8BDD\u300C${k}\u300D\u5DF2\u88AB\u5173\u95ED`,onUndo(){ye([{conv:i,index:s}],f)}});return}if(b(i.id),Ue(i.id),delete Lt[i.id],ee.add(i.id),te.value=te.value.filter(A=>A.id!==i.id),delete $e[i.id],E.value===i.id){let A=te.value[0];E.value=A?A.id:"",$.value=A?L(A):[],ct.value=A?ht.has(A.id):!1,or(),$.value.length&&sr(!0)}nr({message:`\u4F1A\u8BDD\u300C${k}\u300D\u5DF2\u88AB\u5173\u95ED`,onUndo(){ye([{conv:i,index:s}],f)},onCommit({flush:A}){ze([i.id],A)}})}function nt(){let i=E.value,s=i?te.value.findIndex(re=>re.id===i):-1,f=s>=0?te.value[s]:null,k=We.value,A=fa.value.slice();if(!f&&!k&&!A.length)return;b(i),Ue(i),delete Lt[i],f&&f.id&&ee.add(f.id),E.value="",i&&(te.value=te.value.filter(re=>re.id!==i),delete $e[i]);let N=te.value[0];E.value=N?N.id:"",$.value=N?L(N):[],We.value="",fa.value=[],ct.value=!1,or(),$.value.length&&sr(!0);try{E.value?localStorage.setItem(r,E.value):localStorage.removeItem(r),sessionStorage.removeItem(a),sessionStorage.removeItem(n)}catch{}let he=fr(f&&f.title||"\u5F53\u524D\u5BF9\u8BDD");nr({message:`\u5BF9\u8BDD\u300C${he}\u300D\u5DF2\u88AB\u5220\u9664`,onUndo(){ye(f?[{conv:f,index:s}]:[],f?i:"",()=>{We.value=k,fa.value=A})},onCommit({flush:re}){f&&f.id&&ze([f.id],re)}})}let Jt=V(()=>{let i=te.value.filter(U),s=i.filter(k=>k.pinned).sort((k,A)=>(A.pinnedAt||0)-(k.pinnedAt||0)),f=i.filter(k=>!k.pinned).sort((k,A)=>(A.activeAt||A.createdAt||0)-(k.activeAt||k.createdAt||0));return s.concat(f)}),er=V(()=>{let i=(ft.value||"").trim().toLowerCase();return i?Jt.value.filter(s=>(s.title||"").toLowerCase().includes(i)?!0:(s._live||s.messages||[]).some(k=>(k.content||"").toLowerCase().includes(i))):Jt.value}),ea=V(()=>Jt.value.filter(i=>i.pinned)),hr=V(()=>Jt.value.filter(i=>!i.pinned)),Bt=V(()=>er.value.filter(i=>i.pinned)),Tr=V(()=>er.value.filter(i=>!i.pinned));function Pa(i){let s=te.value.find(f=>f.id===i);s&&(s.pinned=!s.pinned,s.pinnedAt=s.pinned?Date.now():0,ke())}function wr(i){if(!i)return;let s=te.value.findIndex(N=>N.id===i);if(s<0)return;let f=te.value[s],k=E.value;if(b(i),Ue(i),delete Lt[i],delete $e[i],ee.add(i),te.value=te.value.filter(N=>N.id!==i),E.value===i){let N=te.value[0];E.value=N?N.id:"",$.value=N?L(N):[],ct.value=N?ht.has(N.id):!1;try{E.value?localStorage.setItem(r,E.value):localStorage.removeItem(r)}catch{}}let A=fr(f.title||"\u65B0\u5BF9\u8BDD");nr({message:`\u5BF9\u8BDD\u300C${A}\u300D\u5DF2\u88AB\u5220\u9664`,onUndo(){ye([{conv:f,index:s}],k)},onCommit({flush:N}){ze([i],N)}})}let pa=[{key:"0.6",label:"60%"},{key:"0.75",label:"75%"},{key:"1",label:"\u9002\u5E94\u5BBD\u5EA6"},{key:"1.25",label:"125%"},{key:"1.5",label:"150%"},{key:"2",label:"200%"}];function Yi(i){let s=[{key:"edit_meta",label:"\u7F16\u8F91\u5C5E\u6027 / \u5F52\u7C7B"},{key:"update",label:"\u91CD\u65B0\u4E0A\u4F20\u6587\u4EF6"}];return i&&i.doc_type==="regulation"&&(s.push({type:"divider"}),i.status!=="\u73B0\u884C"&&s.push({key:"\u73B0\u884C",label:"\u6807\u4E3A\u73B0\u884C"}),i.status!=="\u8BD5\u884C"&&s.push({key:"\u8BD5\u884C",label:"\u6807\u4E3A\u8BD5\u884C"}),i.status!=="\u5DF2\u5E9F\u6B62"&&s.push({key:"\u5DF2\u5E9F\u6B62",label:"\u6807\u4E3A\u5E9F\u6B62"})),s.push({type:"divider"}),s.push({key:"delete",label:"\u5220\u9664",danger:!0}),s}function yi(i){if(!i)return 0;let s=i._live||i.messages||[];return Math.max(1,s.filter(f=>f&&f.role==="user").length)}function As(i){if(!i)return"\u521A\u521A";let s=Math.max(0,Math.floor((Date.now()-Number(i))/1e3));if(s<60)return"\u521A\u521A";let f=Math.floor(s/60);if(f<60)return f+"\u5206\u949F";let k=Math.floor(f/60);return k<24?k+"\u5C0F\u65F6":Math.floor(k/24)+"\u5929"}let Xi=V(()=>{let i=te.value.filter(U),s=i.filter(N=>N.pinned).sort((N,he)=>(he.pinnedAt||0)-(N.pinnedAt||0)),f=i.filter(N=>!N.pinned).sort((N,he)=>(he.activeAt||he.createdAt||0)-(N.activeAt||N.createdAt||0)),k={today:[],yesterday:[],week:[],month:[],older:[]};f.forEach(N=>k[de(N.activeAt||N.createdAt)].push(N));let A={pin:s,...k};return["pin","today","yesterday","week","month","older"].filter(N=>A[N].length).map(N=>({key:N,label:o[N],items:A[N]}))}),zn=V(()=>Object.keys($e).length),Ji=V(()=>bt.value==="browse"?"\u5386\u53F2\u5BF9\u8BDD":zn.value?"\u5DF2\u9009\u62E9 "+zn.value+" \u4E2A\u5BF9\u8BDD":"\u9009\u62E9\u5BF9\u8BDD"),Fn=V(()=>{if(!Object.keys($e).length)return"\u7F6E\u9876";let s=te.value.filter(f=>$e[f.id]);return s.length&&s.every(f=>f.pinned)?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876"});function xa(){Object.keys($e).forEach(i=>delete $e[i])}function Qi(i){$e[i]?delete $e[i]:$e[i]=!0}function Zi(){bt.value="",xa()}function Cs(){Xi.value.length&&(xa(),t.chatSiderOpen&&(t.chatSiderOpen.value=!0),bt.value="manage")}function eo(){t.chatSiderOpen&&(t.chatSiderOpen.value=!0),bt.value="browse"}function Di(i,s={}){if(!i)return;let f=s&&s.stay!==void 0?!!s.stay:pe==="rail";if(i.id!==E.value){_t(),wt(!1),E.value=i.id,$.value=L(i),ct.value=ht.has(i.id);try{localStorage.setItem(r,i.id)}catch{}}f||(t.tab.value="ask"),bt.value==="browse"&&(bt.value=""),sr(!0)}function To(i){bt.value==="manage"?Qi(i.id):Di(i)}function to(){if(!Object.keys($e).length)return;let s=te.value.filter(A=>$e[A.id]),f=s.length&&s.every(A=>A.pinned),k=Date.now();s.forEach(A=>{A.pinned=!f,A.pinnedAt=f?0:k}),ke()}function Np(){let i=Object.keys($e);if(!i.length)return;let s=new Set(i),f=[];if(te.value.forEach((ae,ge)=>{s.has(ae.id)&&f.push({conv:ae,index:ge})}),!f.length)return;let k=E.value,A=We.value;i.forEach(ae=>{b(ae),Ue(ae),ee.add(ae)});let N=s.has(E.value);if(te.value=te.value.filter(ae=>!s.has(ae.id)),i.forEach(ae=>{delete $e[ae],delete Lt[ae]}),N){let ae=te.value[0];E.value=ae?ae.id:"",$.value=ae?L(ae):[],We.value="",ct.value=ae?ht.has(ae.id):!1;try{E.value?localStorage.setItem(r,E.value):localStorage.removeItem(r)}catch{}}te.value.some(U)||Zi();let he=f.map(ae=>ae.conv.id).filter(Boolean),re=f.length===1?`\u5BF9\u8BDD\u300C${fr(f[0].conv.title||"\u65B0\u5BF9\u8BDD")}\u300D\u5DF2\u88AB\u5220\u9664`:`${f.length} \u4E2A\u5BF9\u8BDD\u5DF2\u88AB\u5220\u9664`;nr({message:re,onUndo(){ye(f,N?k:"",()=>{N&&A&&(We.value=A)})},onCommit({flush:ae}){ze(he,ae)}})}function Ip(i){let s=te.value.find(f=>f.id===E.value);if(s){if(s._isDraft=!1,s._live?$.value!==s._live&&($.value=s._live):$.value=L(s),!s.titleReady&&(!s.title||s.title==="\u65B0\u5BF9\u8BDD")){let f=v(i);f&&(s.title=f)}}else{let f={id:g(),title:v(i)||"\u65B0\u5BF9\u8BDD",titleReady:!1,createdAt:Date.now(),updatedAt:Date.now(),activeAt:Date.now(),pinned:!1,pinnedAt:0,messages:[]};te.value.unshift(f),s=te.value[0],E.value=s.id,$.value=L(s)}try{localStorage.setItem(r,s.id)}catch{}}let b0=0;async function Dp(i){let s=te.value.find(N=>N.id===i);if(!s||s.titleReady)return;let f=_(s.messages),k=z(s.messages);if(!f||!k)return;let A=++b0;try{let N=await be.post("/api/chat/title",{question:f.slice(0,500),answer:k.slice(0,800),provider_id:t.cfg.provider_id,model:t.cfg.model});if(A!==b0)return;let he=te.value.find(re=>re.id===i);if(!he||he.titleReady)return;N&&N.summarized&&N.title&&(he.title=String(N.title).trim(),he.titleReady=!0,ke())}catch{}}function Pp(i){We.value=i,ii()}function Ep(i,s,f){let k=i.ask&&i.ask.picks&&i.ask.picks[s.id];return!!(k&&(k.ids||[]).includes(f))}function Rp(i,s){let f=i.ask&&i.ask.picks&&i.ask.picks[s.id];return!!(f&&f.other)}function y0(i){let s=i&&i.ask&&i.ask.questions;if(!s||!s.length)return null;let f=Math.min(Math.max(i.ask.step||0,0),s.length-1);return s[f]}function Op(i){let s=y0(i);return s?[s]:[]}function w0(i){let s=i&&i.ask&&i.ask.questions;return!!(s&&s.length&&(i.ask.step||0)>=s.length-1)}function x0(i){let s=y0(i);if(!s||!i.ask||i.ask.submitted)return!1;let f=i.ask.picks[s.id]||{ids:[],other:!1};return f.other?!!(i.ask.otherText[s.id]||"").trim():(f.ids||[]).length>0}function k0(i){let s=i&&i.ask;return!s||s.submitted||!(s.questions||[]).length?!1:s.questions.every(f=>{let k=s.picks[f.id]||{ids:[],other:!1};return k.other?!!(s.otherText[f.id]||"").trim():(k.ids||[]).length>0})}function Lp(i){!i.ask||i.ask.submitted||(i.ask.step||0)<=0||(i.ask._dir=-1,i.ask.step-=1)}function Hp(i){if(!(!x0(i)||ct.value)){if(w0(i)){_0(i);return}i.ask._dir=1,i.ask.step=(i.ask.step||0)+1,sr(!0)}}function qp(i,s,f){if(!i.ask||i.ask.submitted)return;let k=i.ask.picks[s.id];k&&(s.allow_multiple?(k.other=!1,k.ids=k.ids.includes(f.id)?k.ids.filter(A=>A!==f.id):k.ids.concat(f.id)):(k.ids=[f.id],k.other=!1),kt(E.value))}function $p(i,s){if(!i.ask||i.ask.submitted)return;let f=i.ask.picks[s.id];f&&(s.allow_multiple?f.other=!f.other:(f.ids=[],f.other=!0),kt(E.value))}function Wp(i){let s=[K("[Follow-up Details]","\u3010\u8865\u5145\u6761\u4EF6\u3011")];for(let f of i.ask.questions){let k=i.ask.picks[f.id]||{ids:[],other:!1},A=[];for(let N of k.ids||[]){let he=(f.options||[]).find(re=>re.id===N);he&&A.push(he.label)}if(k.other){let N=(i.ask.otherText[f.id]||"").trim();N&&A.push(N)}s.push(f.prompt+"\uFF1A"+A.join("\u3001"))}return s.join(`
`)}function _0(i){!k0(i)||ct.value||(i.ask.submitted=!0,ii(Wp(i)))}function S0(i,s){let f=[];for(let k of s||[])k.state&&k.state!=="ready"||(k.text||"").trim()&&f.push("\u3010\u9644\u4EF6\uFF1A"+k.name+`\u3011
`+k.text);return i&&f.push(i),f.join(`

`)}async function ii(i){if(rr)return;let s=!!(i&&typeof i=="object"&&i._silentContinue),f=i&&typeof i=="object"&&i._queued,k=f&&i.convId||E.value;if(k&&ht.has(k)){if(f||s)return;let De=(typeof i=="string"?i:We.value||"").trim(),Yt=fa.value.length>0,$t=t.citedNews.value.length>0;if(!De&&!Yt&&!$t)return;Rt[k]||(Rt[k]=[]);let Wt={_queued:!0,id:g(),convId:k,text:De,attachments:fa.value.slice(),citedNews:t.citedNews.value.slice()};We.value="",fa.value=[],t.citedNews.value=[],t.cfg.followup_mode==="queue"?(Rt[k].push(Wt),ne.info(K("Added to queue","\u5DF2\u52A0\u5165\u7B49\u5F85\u961F\u5217"))):(Rt[k].unshift(Wt),b(k));return}rr=!0;let A="",N=null,he=null,re=null,ae=null;try{if(s){A=E.value;let De=$.value||[],Yt=De[De.length-1];if(!A||!Yt||Yt.role!=="assistant"||Yt.streaming)return;let $t=te.value.find(Et=>Et.id===A);$t&&($t._live?$.value!==$t._live&&($.value=$t._live):$t._live=$.value),N=Yt;let Wt=(N.content||"").trim();if(N.interrupted=!1,N.stopped=!1,N.error="",N.streaming=!0,N._convId=A,N._resumePrefix=Wt?N.content:"",N._resumeJoined=!1,N._stashedContent="",he=new AbortController,ht.set(A,he),Lt[A]=!0,ct.value=E.value===A,sr(!0),re=$.value.filter(Et=>Et===N?!1:!!(Et.role==="user"&&((Et.packed||Et.content||"").trim()||Et.files&&Et.files.length)||Et.role==="assistant"&&((Et.content||"").trim()||Et.ask&&Et.ask.questions&&Et.ask.questions.length))).map(Et=>{let Fr={role:Et.role,content:(Et.packed||Et.content||"").trim()||(Et.ask?K("Please provide the missing details first.","\u8BF7\u8865\u5145\u5173\u952E\u6761\u4EF6\u540E\u518D\u4F5C\u7B54\u3002"):"")};return Et.role==="user"&&Et.images&&Et.images.length&&(Fr.images=Et.images),Et.role==="assistant"&&Array.isArray(Et.serverToolCalls)&&Et.serverToolCalls.length&&(Fr.server_tool_calls=Et.serverToolCalls),Fr}),Wt){let Et={role:"assistant",content:N.content};Array.isArray(N.serverToolCalls)&&N.serverToolCalls.length&&(Et.server_tool_calls=N.serverToolCalls),re.push(Et),re.push({role:"user",content:ln.value?"Continue seamlessly from where you stopped above. Do not repeat already generated content or add filler preambles.":"\u8BF7\u76F4\u63A5\u4ECE\u4E0A\u9762\u7684\u4E2D\u65AD\u5904\u65E0\u7F1D\u7EE7\u7EED\u8F93\u51FA\uFF0C\u4E0D\u8981\u91CD\u590D\u5DF2\u8F93\u51FA\u7684\u5185\u5BB9\uFF0C\u4E5F\u4E0D\u8981\u52A0\u201C\u597D\u7684/\u7EE7\u7EED\u201D\u7B49\u5F00\u573A\u767D\u3002"})}if(!re.length){N.streaming=!1,ht.delete(A),delete Lt[A],ct.value=!1,he=null;return}ae=Ir($.value)}else{let De=f?i.attachments||[]:fa.value;if(De.some(Te=>Te.state==="parsing"))return;let Yt=Ts.value;for(let Te of De)Te.state!=="ready"||Te.kind!=="image"||Yt||!Te.file||(Te.state="parsing",Te.percent=2,Te.kind="text",Te.data="",await O0(Te.file,Te,!1));if(!f&&E.value!==k||De.some(Te=>Te.state==="parsing"))return;if(De.some(Te=>Te.state==="error")){ne.warning("\u6709\u9644\u4EF6\u672A\u80FD\u5904\u7406");return}let $t=De.filter(Te=>Te.state==="ready"&&((Te.text||"").trim()||Te.kind==="image")),Wt=f?(i.citedNews||[]).slice():t.citedNews.value.slice(),Et=f?(i.text||"").trim():(typeof i=="string"?i:We.value||"").trim();if(!Et&&!$t.length&&!Wt.length)return;let Fr=Et||K("Synthesize the following "+Wt.length+" news items:","\u8BF7\u7ED3\u5408\u4EE5\u4E0B "+Wt.length+" \u6761\u65B0\u95FB\u8FDB\u884C\u7EFC\u5408\u7814\u5224\uFF1A");f||(We.value="",t.citedNews.value=[]);let Za=$t.filter(Te=>Te.kind!=="image"),Un=$t.filter(Te=>Te.kind==="image").slice(0,4).map(Te=>({name:Te.name,mime:Te.mime||"image/jpeg",data:Te.data})),_n=$t.map(Te=>({name:Te.name,source:Te.source||"",text:Te.text||"",kind:Te.kind||"text"}));Wt.length&&_n.push(...Wt.map(Te=>({name:`[${K("News","\u65B0\u95FB")}:${Te.lang}] ${di(Te)}`,source:Te.url||""})));let L0=Wt.length?Wt.map((Te,si)=>ln.value?`[Cited News ${si+1}] (${Te.lang} \xB7 ${Te.feed_name} \xB7 ${t.formatNewsTime(Te.published_at)})
Headline: ${di(Te)}
`+(Te.title_orig&&di(Te)!==Te.title_orig?`Original: ${Te.title_orig}
`:"")+`Summary/Body: ${qo(Te)}
`+(Te.url?`URL: ${Te.url}`:""):`[\u5F15\u7528\u65B0\u95FB ${si+1}] (${Te.lang} \xB7 ${Te.feed_name} \xB7 ${t.formatNewsTime(Te.published_at)})
\u4E2D\u6587\u6807\u9898\uFF1A${Te.title_zh||Te.title_orig}
`+(Te.title_zh&&Te.title_zh!==Te.title_orig?`\u539F\u6807\u9898\uFF1A${Te.title_orig}
`:"")+`\u6458\u8981/\u6B63\u6587\uFF1A${Te.content_zh||Te.summary_zh||Te.summary_orig||""}
`+(Te.url?`\u94FE\u63A5\uFF1A${Te.url}`:"")).join(`

`):"";if(f||(fa.value=[]),f&&k&&E.value!==k){let Te=te.value.find(si=>si.id===k);Te&&Di(Te)}Ip(Fr||_n[0]&&_n[0].name||""),A=E.value;let ao=te.value.find(Te=>Te.id===A);ao&&(ao._live?$.value!==ao._live&&($.value=ao._live):ao._live=$.value);let xf=L0?`${S0(Fr,Za)}

\u3010\u7528\u6237\u5F15\u7528\u7684\u5916\u90E8\u65B0\u95FB\u60C5\u62A5\u3011
${L0}`:S0(Fr,Za);$.value.push({id:g(),role:"user",content:Fr,files:_n.map(Te=>({name:Te.name,source:Te.source})),images:Un,packed:xf}),N=st({id:g(),role:"assistant",content:"",sources:[],webSources:[],serverToolCalls:[],tools:[],showSrc:!1,showWebSrc:!1,streaming:!0,stopped:!1,error:"",ask:null,reasoning:"",_convId:A}),$.value.push(N),gr(A),he=new AbortController,ht.set(A,he),Lt[A]=!0,ct.value=E.value===A,sr(!0),re=$.value.filter(Te=>Te===N?!1:!!(Te.role==="user"&&((Te.packed||Te.content||"").trim()||Te.files&&Te.files.length)||Te.role==="assistant"&&((Te.content||"").trim()||Te.ask&&Te.ask.questions&&Te.ask.questions.length))).map(Te=>{let si={role:Te.role,content:(Te.packed||Te.content||"").trim()||(Te.ask?K("Please provide the missing details first.","\u8BF7\u8865\u5145\u5173\u952E\u6761\u4EF6\u540E\u518D\u4F5C\u7B54\u3002"):"")};return Te.role==="user"&&Te.images&&Te.images.length&&(si.images=Te.images),Te.role==="assistant"&&Array.isArray(Te.serverToolCalls)&&Te.serverToolCalls.length&&(si.server_tool_calls=Te.serverToolCalls),si}),ae=Ir($.value)}}finally{rr=!1}if(!he)return;let ge=!0;try{let De=!!(t.tab.value==="browser"||t.tab.value==="ask"&&t.askBrowserOpen.value),Yt=t.activeBrowserTab.value,$t={foreground:De,mode:t.tab.value==="browser"?"tab":t.askBrowserOpen.value?"co_panel":"hidden",open_source:t.browserState.coPanel.openSource||"",active_tab:Yt?{id:Yt.id||"",title:Yt.title||"",url:Yt.url||"",loading:!!Yt.loading}:null,tabs:(t.browserState.tabs||[]).slice(0,12).map(Fr=>({id:Fr.id||"",title:Fr.title||"",url:Fr.url||"",loading:!!Fr.loading,active:Fr.id===t.browserState.activeTabId}))};lo&&typeof lo.flushAll=="function"&&await lo.flushAll().catch(()=>{});let Wt=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:re,sources:ae,provider_id:t.cfg.provider_id,model:t.cfg.model,effort:t.cfg.effort,web_search:!!t.cfg.web_search,browser_context:$t,chat_surface:pe==="rail"?"rail":"main",session_id:A}),signal:he.signal}),Et=Wt.headers.get("content-type")||"";if(!Wt.ok||!Et.includes("event-stream")){let Fr=await Wt.json().catch(()=>({}));N.error=Fr.error||"\u8BF7\u6C42\u5931\u8D25 "+Wt.status,N.interrupted=!0,ge=!1}else await jp(Wt,N)}catch(De){De&&De.name==="AbortError"?(N.stopped=!0,(N.tools||[]).forEach(Yt=>{Yt.state==="running"&&(Yt.state="done")})):(N.error=String(De),N.interrupted=!0,ge=!1)}finally{!N.content&&N._stashedContent&&(N.content=N._stashedContent),N._resumePrefix="",N._resumeJoined=!1,N.streaming=!1,it(N),ht.delete(A),delete Lt[A];let De=te.value.find($t=>$t.id===A);Ee(N,Ir(De&&De._live||[])),gr(A),wt(!1),Dp(A),E.value===A&&(ct.value=!1,sr());let Yt=Rt[A];if(Yt&&Yt.length){let $t=Yt.shift();Ct(()=>ii($t))}}!ge&&!N.content&&(N.showSrc=!0)}async function jp(i,s){let f=i.body.getReader(),k=new TextDecoder,A="",N=!1;for(;;){let{done:he,value:re}=await f.read();if(he)break;A+=k.decode(re,{stream:!0});let ae;for(;(ae=A.indexOf(`

`))>=0;){let ge=A.slice(0,ae);A=A.slice(ae+2);let De=ge.split(`
`).find($t=>$t.startsWith("data:"));if(!De)continue;let Yt;try{Yt=JSON.parse(De.slice(5).trim())}catch{continue}Yt&&Yt.type==="done"&&(N=!0),Up(Yt,s)}}!N&&!s.stopped&&(s.interrupted=!0)}let Fp=V(()=>{if(ct.value)return!1;let i=$.value||[];if(!i.length)return!1;let s=i[i.length-1];return!s||s.role!=="assistant"||s.streaming||s.ask?!1:!!(s.interrupted||s.error||s.stopped)});function Vp(){ct.value||ii({_silentContinue:!0})}function pn(i){!i||!i._convId||(kt(i._convId),E.value===i._convId&&sr())}function Up(i,s){if(i.type==="delta"){dr(s);let f=i.text||"";if(s._resumePrefix&&!s._resumeJoined&&f){s._resumeJoined=!0;let k=s.content||"";k&&!/\n\s*$/.test(k)&&/^\s*(#{1,6}\s|[-*+]\s|\d+\.\s|\||```)/.test(f)&&(f=`

`+f.replace(/^\s+/,""))}s.content+=f,it(s),pn(s)}else if(i.type==="thinking"){Array.isArray(s.reasoningSteps)||(s.reasoningSteps=[]);let f=i.step_id||`think-${s.reasoningSteps.length}`,k=s.reasoningSteps.find(N=>N.id===f);k?k.state="running":s.reasoningSteps.push({id:f,text:"",state:"running",startedAt:Date.now(),durationMs:0});let A=s.tools[s.tools.length-1];(!A||A.kind!=="think"||A.state!=="running")&&s.tools.push({kind:"think",query:"",state:"running",count:0}),pn(s)}else if(i.type==="reasoning_delta"){Array.isArray(s.reasoningSteps)||(s.reasoningSteps=[]);let f=i.step_id||s.reasoningSteps[s.reasoningSteps.length-1]?.id||"think-0",k=s.reasoningSteps.find(N=>N.id===f);k||(k={id:f,text:"",state:"running",startedAt:Date.now(),durationMs:0},s.reasoningSteps.push(k));let A=i.text||"";A&&(k.text+=A,s.reasoning=(s.reasoning||"")+A),pn(s)}else if(i.type==="reasoning_done"){if(Array.isArray(s.reasoningSteps)){let f=i.step_id,k=f&&s.reasoningSteps.find(A=>A.id===f)||s.reasoningSteps[s.reasoningSteps.length-1];k&&(k.state="done",i.duration_ms!=null?k.durationMs=Number(i.duration_ms)||0:!k.durationMs&&k.startedAt&&(k.durationMs=Math.max(0,Date.now()-k.startedAt)))}dr(s),pn(s)}else if(i.type==="reasoning"){if(i.text){s.reasoning=i.text,Array.isArray(s.reasoningSteps)||(s.reasoningSteps=[]);let f=i.step_id||"think-0",k=s.reasoningSteps.find(A=>A.id===f);k?(k.text||(k.text=i.text),k.state="done"):s.reasoningSteps.push({id:f,text:i.text,state:"done",startedAt:0,durationMs:0})}dr(s)}else if(i.type==="reset")s._resumePrefix?(s.content=s._resumePrefix.trimEnd()+`

`,s._resumeJoined=!0):(s.content||"").trim().length>=60?s.content=s.content.trimEnd()+`

`:((s.content||"").trim()&&(s._stashedContent=s.content),s.content=""),it(s);else if(i.type==="tool"){dr(s);let f=i.args||{},k=i.name==="read_doc"||i.name==="read_regulation"?"read":i.name==="web_search"?"web_search":i.name==="web_fetch"?"web_fetch":i.name==="pwsh"?"shell":i.name==="browser"?"browser":i.name==="call_api"?"api":["search_news","entity_brief","news_digest"].includes(i.name)?"news":["market_query","macro_query","quant_backtest","quant_factor_eval"].includes(i.name)?"market":["render_visual","manage_widget","chart_control","kline_draw"].includes(i.name)?"visual":"search";s.tools.push({kind:k,callId:i.call_id||"",action:f.action||"",query:k==="shell"||k==="browser"||k==="api"||k==="web_search"||k==="web_fetch"||k==="market"||k==="visual"?f.command||f.query||"":f.title||f.query||(k==="read"?"\u6587\u4EF6":""),state:"running",status:"running",count:0,durationMs:0,input:i.input&&typeof i.input=="object"?i.input:null,outputPreview:""}),pn(s)}else if(i.type==="tool_result"){let f=s.tools,k=-1;if(i.call_id){for(let A=f.length-1;A>=0;A--)if(f[A].state==="running"&&f[A].callId===i.call_id){k=A;break}}if(k<0){for(let A=f.length-1;A>=0;A--)if(f[A].state==="running"){k=A;break}}if(k>=0){let A=f[k];A.state="done",A.status=i.status||(i.exit!=null&&i.exit!==0?"error":"done"),A.count=i.count,i.exit!=null&&(A.exit=i.exit),i.note&&(A.note=i.note),i.duration_ms!=null&&(A.durationMs=Number(i.duration_ms)||0),i.output_preview&&(A.outputPreview=String(i.output_preview)),A.kind==="api"&&["save","delete","discover"].includes(A.action)&&t.loadConfig()}pn(s)}else if(i.type==="web_sources")Array.isArray(s.webSources)||(s.webSources=[]),(i.items||[]).forEach(f=>{if(!f||!f.url)return;let k=s.webSources.find(A=>A.url===f.url);k?(f.cited&&(k.cited=!0),f.title&&(!k.title||k.title===k.url)&&(k.title=f.title),f.snippet&&!k.snippet&&(k.snippet=f.snippet),f.date&&!k.date&&(k.date=f.date),f.score!=null&&k.score==null&&(k.score=f.score)):s.webSources.push({...f})}),pn(s);else if(i.type==="server_tool_calls")Array.isArray(i.items)&&i.items.length&&(s.serverToolCalls=i.items);else if(i.type==="visual")Array.isArray(s.visuals)||(s.visuals=[]),i.visual&&(s.visuals.push(i.visual),t.ensureMarketBoot(),i.visual.savedWidgetId&&t.loadCustomWidgets(),i.visual.pinned&&t.loadDashboardLayout()),pn(s);else if(i.type==="widget_updated")i.widget&&t.applyWidgetUpdateInPlace(i.widget),pn(s);else if(i.type==="widget_deleted")i.widgetId&&(t.customWidgets.value=t.customWidgets.value.filter(f=>f.id!==i.widgetId)),pn(s);else if(i.type==="kline_drawings_updated")i.secid&&lo.notifyDrawingsChanged(i.secid,i.interval||"1d",i.drawings||[],"sse"),pn(s);else if(i.type==="sources")i.items.forEach(f=>{s.sources.some(k=>k.n===f.n)||s.sources.push(f)}),it(s);else if(i.type==="error")s.error=i.message;else if(i.type==="browser_panel")t.onBrowserPanelEvent(i);else if(i.type==="ask"){let f=i.questions||[],k={},A={},N=f.some(he=>he.intent==="recommend")?"recommend":"ask";f.forEach(he=>{let re=(he.options||[]).find(ae=>ae.recommended);k[he.id]={ids:re?[re.id]:[],other:!1},A[he.id]=""}),s.ask={questions:f,picks:k,otherText:A,submitted:!1,step:0,intent:N},(s.tools||[]).forEach(he=>{he.state==="running"&&(he.state="done")}),s.streaming=!1,it(s),pn(s)}}let fa=R([]),zo=R(null),Bo=R(!1),ro=0,wi=R(!1),Vn=R(""),M0=R(null),A0=R(""),oi=R([]),C0=0,xi=V(()=>{let i=oi.value;return i.find(s=>s.provider_id===t.cfg.provider_id&&s.id===t.cfg.model)||i.find(s=>s.id===t.cfg.model)||null});function No(i,s=""){let f=String(i||"").trim().toLowerCase();return f==="auto"?K("Auto","\u81EA\u52A8"):f==="none"||f==="off"?K("Off","\u5173"):f==="minimal"?K("Minimal","\u6700\u4F4E"):f==="low"?K("Low","\u4F4E"):f==="medium"?K("Medium","\u4E2D"):f==="high"?K("High","\u9AD8"):f==="xhigh"||f==="extra_high"||f==="max"?K("Extra High","\u6781\u9AD8"):s||i||""}let T0=V(()=>xi.value&&xi.value.efforts||[]),Gp=V(()=>{let s=T0.value.find(k=>k.id===t.cfg.effort);if(s)return No(s.id,s.label);let f=Fo.find(k=>k.id===t.cfg.effort);return f?No(f.id,f.label):No(t.cfg.effort,"")}),z0=V(()=>{let i=xi.value;return i&&i.context_options&&i.context_options.length?i.context_options:i&&i.context_label?[{id:String(i.context),label:i.context_label}]:[]}),Kp=V(()=>{let i=z0.value;if(!i.length)return"";let s=i.find(f=>f.id===t.cfg.context);return s&&s.label||i[0].label}),B0=V(()=>{let i=xi.value;return i&&i.label||t.cfg.model||K("Model","\u6A21\u578B")}),Ts=V(()=>{let i=xi.value;return i&&i.image?!0:(i&&i.inputs||[]).includes("image")}),zs=V(()=>{let i=xi.value;if(i&&i.provider)return i.provider;let s=(t.cfg.providers||[]).find(f=>f.id===t.cfg.provider_id);return s&&s.name||""}),Io=R(!1),N0=V(()=>{let i=t.cfg.providers||[];return i.find(s=>s.id===t.cfg.provider_id)||i[0]||null}),Yp=V(()=>{let i=N0.value;if(!i)return!1;let s=String(i.base_url||"").toLowerCase(),f=String(i.preset||"").toLowerCase();return s.includes("deepseek.com")?!0:f==="deepseek"&&!s}),Xp=V(()=>{let i=(t.cfg.search_providers||[]).find(s=>s&&(s.id==="deepseek"||s.protocol==="deepseek"));return i&&i.api_key_set||t.cfg.web_search_api_key_set||t.cfg.web_search_deepseek_ready?!0:(t.cfg.providers||[]).some(s=>s&&s.api_key_set&&(String(s.base_url||"").toLowerCase().includes("deepseek.com")||String(s.preset||"").toLowerCase()==="deepseek"))});function Bs(i){if(!i)return!1;let s=i.protocol||"deepseek";return s==="deepseek"?!!(i.api_key_set||Xp.value):t.searchProtocolRequiresKey(s)?!!i.api_key_set:!!String(i.base_url||"").trim()}let Pi=V(()=>{let i=t.activeSearchProvider.value;if((i&&i.protocol||"deepseek")!=="deepseek")return Bs(i)?"api":"unavailable";let f=t.cfg.web_search_mode||"auto",k=N0.value,A=!!(Yp.value&&k&&k.api_key_set&&(k.protocol||"openai")!=="gemini"),N=Bs(i);return f==="native"?A?"native":"unavailable":f==="api"?N?"api":"unavailable":A?"native":N?"api":"unavailable"}),I0=V(()=>Pi.value!=="unavailable"),Jp=V(()=>{if(!t.cfg.web_search)return K("Off","\u5DF2\u5173\u95ED");let i=t.activeSearchProvider.value,s=i&&i.name||"DeepSeek \u5B98\u65B9",f=ln.value&&s==="DeepSeek \u5B98\u65B9"?"DeepSeek Official":s;return Pi.value==="native"?K("DeepSeek Native Search","DeepSeek \u539F\u751F\u641C\u7D22"):Pi.value==="api"?f:K(`Setup ${f}`,`\u9700\u914D\u7F6E ${f}`)}),Qp=V(()=>{if(!t.cfg.web_search)return K("Web Search: Off (click to enable)","\u8054\u7F51\u641C\u7D22\uFF1A\u5DF2\u5173\u95ED\uFF08\u70B9\u51FB\u5F00\u542F\uFF09");let i=t.activeSearchProvider.value,s=i&&i.name||"DeepSeek \u5B98\u65B9",f=ln.value&&s==="DeepSeek \u5B98\u65B9"?"DeepSeek Official":s;return Pi.value==="native"?K("Web Search: On (DeepSeek Native Search)","\u8054\u7F51\u641C\u7D22\uFF1A\u5DF2\u5F00\u542F\uFF08DeepSeek \u539F\u751F\u6DF1\u5EA6\u641C\u7D22\uFF09"):Pi.value==="api"?K(`Web Search: On (${f})`,`\u8054\u7F51\u641C\u7D22\uFF1A\u5DF2\u5F00\u542F\uFF08${f}\uFF09`):(i&&i.protocol)==="deepseek"&&(t.cfg.web_search_mode||"auto")==="native"?K("Web Search: Native search unsupported \u2014 switch to Smart Auto in Settings \u2192 Web Search","\u8054\u7F51\u641C\u7D22\uFF1A\u5F53\u524D\u6E20\u9053\u4E0D\u652F\u6301\u539F\u751F\u641C\u7D22\uFF0C\u8BF7\u5728\u300C\u8BBE\u7F6E \u2192 \u641C\u7D22\u5F15\u64CE\u300D\u5207\u56DE\u667A\u80FD\u81EA\u52A8"):K(`Web Search: On \u2014 configure ${f} in Settings \u2192 Web Search`,`\u8054\u7F51\u641C\u7D22\uFF1A\u5DF2\u5F00\u542F\uFF0C\u8BF7\u5148\u5728\u300C\u8BBE\u7F6E \u2192 \u641C\u7D22\u5F15\u64CE\u300D\u914D\u7F6E ${f}`)});function Zp(){if(t.cfg.web_search=!t.cfg.web_search,t.cfg.web_search&&!I0.value){let i=t.activeSearchProvider.value,s=i&&i.name||K("Web Search","\u641C\u7D22\u5F15\u64CE"),f=ln.value&&s==="DeepSeek \u5B98\u65B9"?"DeepSeek Official":s;ne.warning(K(`Configure "${f}" in Settings \u2192 Web Search to enable live search`,`\u8BF7\u5148\u5728\u300C\u8BBE\u7F6E \u2192 \u641C\u7D22\u5F15\u64CE\u300D\u914D\u7F6E\u300C${f}\u300D\u4EE5\u542F\u7528\u8054\u7F51\u641C\u7D22`))}}async function ef(){let i=(t.cfg.web_search_api_key||"").trim();i&&await t.persistConfig({web_search_api_key:i})}async function tf(){await t.persistConfig({clear_web_search_key:!0})}async function rf(i){if(Io.value)return;let s=i&&i.id?i:t.currentSearchProvider.value||t.activeSearchProvider.value;s&&(s.api_key||"").trim()?await t.saveSearchKey(s):await t.persistConfig(),Io.value=!0;try{let f=await be.post("/api/web_search/test",{query:"DeepSeek",provider_id:s&&s.id||t.cfg.search_provider_id||""});if(f&&f.ok){let k=f.provider||s&&s.name||"\u641C\u7D22\u5F15\u64CE";ne.success(`${k} \u8FDE\u901A\u6210\u529F\uFF08\u8FD4\u56DE ${f.count||0} \u6761\u7ED3\u679C\uFF09`)}else ne.error(f&&f.error||"\u641C\u7D22\u63A5\u53E3\u6D4B\u8BD5\u5931\u8D25")}catch(f){ne.error("\u641C\u7D22\u63A5\u53E3\u6D4B\u8BD5\u5931\u8D25\uFF1A"+String(f))}finally{Io.value=!1}}let af=V(()=>{let i=[];return zs.value&&i.push(zs.value),i.push(B0.value),i.join(" ")}),D0=V(()=>{let i=(A0.value||"").trim().toLowerCase(),s=[],f=new Map;for(let k of oi.value){if(i&&!((k.id||"").toLowerCase().includes(i)||(k.label||"").toLowerCase().includes(i)||(k.provider||"").toLowerCase().includes(i)))continue;let A=k.provider_id||"default";if(!f.has(A)){let N={id:A,name:k.provider||"\u6A21\u578B",models:[]};f.set(A,N),s.push(N)}f.get(A).models.push(k)}return s}),nf=D0;function P0(i){if(!wi.value)return;let s=[];for(let f of vr.values())f&&f.modelWrap&&s.push(f.modelWrap);s.some(f=>f.contains(i.target))||(wi.value=!1,Vn.value="")}za(()=>document.addEventListener("mousedown",P0)),qr(()=>document.removeEventListener("mousedown",P0));function of(){wi.value=!wi.value,wi.value||(Vn.value="")}function sf(i){Vn.value=Vn.value===i?"":i,i==="model"&&R0()}function lf(i){t.cfg.effort=i,Vn.value=""}function cf(i){t.cfg.context=i,Vn.value=""}function E0(i){let s=i&&i.efforts||[];if(s.length&&!s.some(f=>f.id===t.cfg.effort)){let f=s.find(k=>k.id==="high")||s[s.length-1];t.cfg.effort=f.id}i&&i.context&&(t.cfg.context=String(i.context))}function uf(i,s){t.cfg.provider_id=i,t.cfg.model=s;let f=oi.value.find(k=>k.provider_id===i&&k.id===s);E0(f),Vn.value=""}async function R0(i){if(!(!i&&oi.value.length&&Date.now()-C0<3e4))try{let s=await be.get("/api/models");oi.value=s.models||[],C0=Date.now(),s.provider_id&&!t.cfg.provider_id&&(t.cfg.provider_id=s.provider_id),E0(xi.value)}catch{!oi.value.length&&t.cfg.model&&(oi.value=[{id:t.cfg.model,label:t.cfg.model,provider_id:t.cfg.provider_id}])}}function df(i){let s=(i||"").toLowerCase();return fo.some(f=>s.endsWith(f))}function pf(i){let s=(i.name||"").toLowerCase();return Bu.some(f=>s.endsWith(f))}function ff(){ct.value||!zo.value||zo.value.click()}function mf(i){Ns(i.target.files),i.target.value=""}function hf(){ro+=1,Bo.value=!0}function gf(){ro=Math.max(0,ro-1),ro||(Bo.value=!1)}function vf(i){ro=0,Bo.value=!1,Ns(i.dataTransfer&&i.dataTransfer.files)}function bf(i,s){let f=i&&i.name||"";if(!(!f||f==="image.png"||f==="blob"||/^clipboard/i.test(f))&&/\.[a-z0-9]{1,8}$/i.test(f))return f;let A=(i&&i.type||"").toLowerCase(),he={"image/png":".png","image/jpeg":".jpg","image/jpg":".jpg","image/webp":".webp","image/svg+xml":".svg","image/tiff":".tiff","image/heic":".heic","image/heif":".heif","application/pdf":".pdf","text/plain":".txt","text/markdown":".md","application/json":".json","text/csv":".csv"}[A];if(!he)return f;let re=new Date,ae=De=>String(De).padStart(2,"0");return"\u7C98\u8D34-"+(""+re.getFullYear()+ae(re.getMonth()+1)+ae(re.getDate())+"-"+ae(re.getHours())+ae(re.getMinutes())+ae(re.getSeconds()))+(s?"-"+s:"")+he}function yf(i){if(ct.value)return;let s=i&&i.clipboardData;if(!s)return;let f=[],k=new Set,A=re=>{if(!re)return;let ae=String(re.name||""),ge=!ae||ae==="image.png"||ae==="blob"||/^clipboard/i.test(ae),De=[re.size,(re.type||"").toLowerCase(),ge?"":ae].join("|");k.has(De)||(k.add(De),f.push(re))},N=0;if(s.items&&s.items.length){for(let re of s.items)if(re.kind==="file")try{let ae=re.getAsFile();ae&&(N+=1,A(ae))}catch{}}if(!N&&s.files&&s.files.length)for(let re of s.files)A(re);if(!f.length)return;i.preventDefault(),i.stopPropagation();let he=f.map((re,ae)=>{let ge=bf(re,ae);if(!ge||ge===re.name)return re;try{return new File([re],ge,{type:re.type||"",lastModified:re.lastModified||Date.now()})}catch{return re}});Ns(he)}function wf(i){let s=fa.value.findIndex(A=>A.id===i);if(s<0)return;let f=fa.value[s];fa.value=fa.value.filter(A=>A.id!==i);let k=fr(f.name||"\u9644\u4EF6");nr({message:`\u9644\u4EF6\u300C${k}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){if(fa.value.some(N=>N.id===f.id))return;let A=fa.value.slice();A.splice(Math.min(s,A.length),0,f),fa.value=A}})}function Ns(i){let s=[...i||[]];for(let f of s){if(fa.value.length>=8)break;if(!pf(f)){ne.warning("\u4E0D\u652F\u6301 "+f.name);continue}let k=st({id:Date.now()+"-"+Math.random().toString(16).slice(2),name:f.name,file:f,state:"parsing",percent:2,text:"",source:"",error:"",kind:"",mime:"",data:""});fa.value.push(k),O0(f,k)}}async function O0(i,s,f){try{let k=f!==void 0?f:Ts.value&&df(i.name),A=new FormData;A.append("file",i),A.append("vision",k?"1":"0");let N=await fetch("/api/attach",{method:"POST",body:A});if(!(N.headers.get("content-type")||"").includes("event-stream")){let re=await N.json().catch(()=>({}));s.state="error",s.error=re.error||"\u8BC6\u522B\u5931\u8D25";return}await t.readSse(N,re=>{re.type==="progress"?s.percent=re.percent||s.percent:re.type==="done"?(s.state="ready",s.percent=100,s.text=re.text||"",s.source=re.source||"",s.kind=re.kind||(re.data?"image":"text"),s.mime=re.mime||"",s.data=re.data||"",re.name&&(s.name=re.name)):re.type==="error"&&(s.state="error",s.error=re.error||"\u8BC6\u522B\u5931\u8D25")}),s.state==="parsing"&&(s.state="error",s.error="\u8BC6\u522B\u4E2D\u65AD")}catch(k){s.state="error",s.error=String(k)}}return qr(()=>{Ae&&cancelAnimationFrame(Ae),_r&&cancelAnimationFrame(_r)}),Object.assign(t,{question:We,send:ii,asking:ct,stopAsk:W,newChat:le,histMode:bt,closeHistManage:Zi,openHistBrowse:eo,loadModels:R0,md:lr,menuOpen:wi,chatlog:Nt,chatlogStickBottom:ur,setChatlogScrollTopProgrammatic:Ar,syncScrollBottomBtn:Br,activeChatHost:Ur,setActiveChatHost:gt,registerChatHost:kr,unregisterChatHost:It,focusActiveChatInput:Ut,clearChatlogSmooth:Er,messages:$,saveChat:_t,syncBackendChats:xt,askExample:Pp,onChatlogScroll:Xr,onChatlogWheel:_a,onChatlogTouchStart:Pr,onChatlogTouchMove:Wr,onChatlogTouchEnd:Zt,showScrollBottom:br,scrollChatToBottom:qa,turns:Ke,clearChat:nt,onEnter:d,currentQueued:jt,removeQueuedFollowup:Lr,steerQueuedFollowup:tr,editQueuedFollowup:mr,clearQueuedFollowups:Mr,chatId:E,histPicked:$e,histGroups:Xi,histPickCount:zn,histPaneTitle:Ji,histPinLabel:Fn,runningIds:Lt,histSearchQuery:ft,allSessionChats:Jt,filteredSessionChats:er,pinnedSessionChats:ea,unpinnedSessionChats:hr,pinnedFilteredChats:Bt,unpinnedFilteredChats:Tr,togglePinSessionById:Pa,deleteSessionById:wr,canContinueChat:Fp,continueInterruptedChat:Vp,PDF_ZOOM_ITEMS:pa,docOpItems:Yi,convTurnCount:yi,convRelTime:As,closeSessionTab:Ze,openHistManage:Cs,openHistChat:Di,onHistRow:To,togglePick:Qi,pinPicked:to,deletePicked:Np,renderAnswer:M,onAnswerClick:ut,hoveredCitation:kn,onAnswerMouseover:T,onAnswerMouseout:ce,keepCitationOpen:ni,closeCitationSoon:c,openHoveredCitation:ue,regenerateAssistantMsg:Re,displaySources:Kt,toggleSrc:pr,toggleWebSrc:Yr,citedWebCount:ca,sortedWebSources:H,webSourceHost:J,openWebSource:ve,bindAnswer:ua,scheduleAnswer:it,blockDelay:xn,msgDelay:sn,webSearchTesting:Io,webSearchEffectiveMode:Pi,webSearchActiveReady:I0,webSearchModeBadge:Jp,webSearchBtnTooltip:Qp,toggleWebSearch:Zp,saveWebSearchKey:ef,clearWebSearchKey:tf,testWebSearch:rf,isSearchChannelReady:Bs,toolDotClass:$a,toolLabel:yn,toolMeta:Wa,sbfWindowH:La,sbfOffset:ja,sbfItemClass:jr,attachments:fa,attachInput:zo,attachOver:Bo,pickAttach:ff,onAttachPicked:mf,onAttachEnter:hf,onAttachLeave:gf,onAttachDrop:vf,onAttachPaste:yf,removeAttach:wf,menuPanel:Vn,modelWrap:M0,modelQuery:A0,modelPill:af,modelLabel:B0,channelLabel:zs,modelHasVision:Ts,effortLabel:Gp,formatEffortLabel:No,effortOptions:T0,contextLabel:Kp,contextOptions:z0,groupedModels:D0,filteredModels:nf,toggleModelMenu:of,openPanel:sf,setEffort:lf,setContext:cf,setChatModel:uf,modelList:oi,askPicked:Ep,askOtherOn:Rp,canSubmitAsk:k0,toggleAskOpt:qp,pickAskOther:$p,submitAsk:_0,askCurrentQs:Op,askLastStep:w0,askStepDone:x0,prevAsk:Lp,nextAsk:Hp})}function Mp(t){let e=ki([]),r=R(void 0),a=R(""),n=R(""),o=R(""),l=R(""),p=st({}),g=st({}),v=st({}),_=R(null),z=R(""),y=R(null),D=R(!1),I=R(null),L=R(null),U=R(420);function j(d){return"p::"+d}function we(d,b){return"p::"+d+"|f::"+b}function de(d,b){let W=v[d];return W===void 0?!!b:!!W}function xe(d){return ji[d]&&ji[d].label||"\u901A\u7528\u6587\u6863"}function te(d){return ji[d]&&ji[d].color||"default"}function Oe(d){return Tu[d]||"\u6761\u6587\u5207\u5206"}function E(d){return(d||"").replace(/^\./,"").toLowerCase()||"doc"}function $(d){let b=(d||"").replace(/^\./,"").toLowerCase();return["jpg","jpeg","png","webp","tif","tiff","bmp","svg","heic","heif"].includes(b)?"img":b}function ee(d,b){let W=d&&d.meta||{};return W[b]!=null&&String(W[b]).trim()?String(W[b]).trim():b==="dept"?d.dept||d.folder||"\u2014":b==="sign_date"||b==="stat_period"?d.issued_date||"\u2014":b==="contract_status"?d.status||"\u5C65\u884C\u4E2D":b==="metrics"||b==="visual_summary"||b==="topic"?d.summary||"\u2014":b==="dimensions"?(d.file_ext||"").toUpperCase():"\u2014"}function Ie(d){if(!d)return[];let b=d.meta||{},W=d.doc_type||"regulation",le=[],ye=(Ze,nt)=>{let Jt=String(nt??"").trim();Jt&&le.push({k:Ze,v:Jt})};return W==="regulation"?(ye("\u6587\u53F7",d.doc_no||b.doc_no),ye("\u90E8\u95E8",b.dept||d.dept||d.folder),ye("\u72B6\u6001",d.status),b.scope&&ye("\u8303\u56F4",b.scope)):W==="finance"?(ye("\u4E3B\u4F53",b.entity||d.dept),ye("\u62A5\u544A\u671F",b.period||d.issued_date),ye("\u53E3\u5F84",b.audit_status),ye("\u5355\u4F4D",b.currency)):W==="contract"?(ye("\u7532\u65B9",b.party_a),ye("\u4E59\u65B9",b.party_b),ye("\u91D1\u989D",b.amount),ye("\u72B6\u6001",b.contract_status||d.status)):W==="report"?(ye("\u7C7B\u578B",b.stage),ye("\u4F5C\u8005",b.author||d.dept)):W==="spreadsheet"?(ye("\u5DE5\u4F5C\u8868",b.sheets),ye("\u89C4\u6A21",b.row_count),ye("\u8868\u5934",b.columns)):W==="image"?(ye("\u7C7B\u522B",b.image_type),ye("\u89C4\u683C",b.dimensions)):(ye("\u4E3B\u9898",b.topic||d.dept),b.author&&ye("\u4F5C\u8005",b.author)),le.slice(0,4)}function Ue(d){let b=new Set,W=le=>{let ye=String(le??"").replace(/\s+/g," ").trim();ye&&b.add(ye)};return W(d.project),W(d.folder),W(d.dept),W(d.doc_no),W(d.issued_date),d.status&&d.status!=="\u73B0\u884C"&&W(d.status),Ie(d).filter(le=>!b.has(String(le.v||"").replace(/\s+/g," ").trim()))}function ze(d){let b=String(d&&d.summary||"").replace(/\s+/g," ").trim();if(!b)return"";let W=new Set,le=Ze=>{let nt=String(Ze??"").replace(/\s+/g," ").trim();nt&&W.add(nt)};le(d.doc_no),le(d.dept),le(d.folder),le(d.project),le(d.status),le(d.issued_date);for(let Ze of Ie(d))le(Ze.v);let ye=b.split(/\s*·\s*/).map(Ze=>Ze.trim()).filter(Boolean);return ye.length>1?ye.filter(Ze=>!W.has(Ze)).join(" \xB7 "):W.has(b)?"":b}let bt=new Map;function $e(d){let b=String(d||"");if(bt.has(b))return bt.get(b);try{let W=t.md.parse(b);return bt.size>=128&&bt.delete(bt.keys().next().value),bt.set(b,W),W}catch{return"<pre>"+b.replace(/</g,"&lt;")+"</pre>"}}let ft=new WeakMap;function dt(d){let b=ft.get(d);return b===void 0&&(b=[d.title,d.doc_no,d.summary,d.project,d.folder,d.dept,d.meta?JSON.stringify(d.meta):""].join(" ").toLowerCase(),ft.set(d,b)),b}let mt=V(()=>{let d=a.value,b=n.value,W=(l.value||"").trim().toLowerCase();return(e.value||[]).filter(le=>!(d&&le.project!==d||b&&le.folder!==b&&!(le.folder||"").startsWith(b+"/")||W&&!dt(le).includes(W)))}),yt=V(()=>mt.value.length),Vt=V(()=>{let d={};for(let b of mt.value){let W=b.doc_type||"general";d[W]=(d[W]||0)+1}return po.map(b=>({...b,count:d[b.id]||0}))}),wt=V(()=>{let d=o.value;return d?mt.value.filter(b=>(b.doc_type||"general")===d):mt.value});function xt(d){let b=String(d&&d.statusText||""),W=b.match(/(\d+)\s*\/\s*(\d+)/);return W?W[1]+"/"+W[2]:d?d.state==="done"?"\u5DF2\u5165\u5E93":d.state==="skipped"?"\u5DF2\u5728\u5E93":d.state==="pending"?"\u7B49\u5F85":d.state==="error"?b.indexOf("\u4E2D\u65AD")>=0?"\u4E2D\u65AD":/fetch|network|网络/i.test(b)?"\u7F51\u7EDC":"\u5931\u8D25":b.indexOf("\u5165\u5E93")>=0?"\u5165\u5E93":"\u8BC6\u522B":""}function ke(){return X.open||!X.batchMode?[]:X.batchItems.map((d,b)=>({item:d,idx:b})).filter(({item:d})=>d.state!=="done"&&d.state!=="skipped")}function ar(d){return String(d&&d.name||"").split("/").pop()||"\u672A\u547D\u540D\u6587\u4EF6"}let gr=V(()=>{let d=wt.value,b=ke();if(!b.length)return d;let W=a.value,le=n.value||"",ye=X.project||"";if(W&&W!==ye)return d;let Ze=[];for(let{item:nt,idx:Jt}of b){let er=nt.folder||X.folder||"";if(le&&er!==le&&!er.startsWith(le+"/"))continue;let ea=ar(nt),hr=(ea.match(/(\.[a-z0-9]+)$/i)||[,""])[1].toLowerCase();Ze.push({id:"ph-"+Jt,_placeholder:!0,_loading:!!X.batchRunning&&(nt.state==="running"||nt.state==="pending"),_status:xt(nt),title:ea,file_ext:hr,project:ye,folder:er,doc_type:nt.doc_type||""})}return Ze.concat(d)}),Pt=V(()=>{let d=new Map;for(let b of e.value||[]){let W=(b.project||"")+"\0"+(b.folder||"");d.has(W)||d.set(W,[]),d.get(W).push(b)}return d});function kt(d,b){return String(d.title||"").localeCompare(String(b.title||""),"zh")}let _t=V(()=>{let d=[],b=t.facets.tree||[],W=Pt.value,le=a.value,ye=n.value||"",Ze=_.value,nt=(Bt,Tr)=>le===Bt&&ye===(Tr||"")&&!Ze,Jt=(Bt,Tr)=>{d.push({key:"d::"+Bt.id,kind:"file",depth:Tr,project:Bt.project||"",folder:Bt.folder||"",name:Bt.title||Bt.rel_path||"\u672A\u547D\u540D\u6587\u4EF6",tooltip:[Bt.project,Bt.folder,Bt.title||Bt.rel_path].filter(Boolean).join(" / "),doc:Bt,open:!1,hasChildren:!1,isSelected:Ze===Bt.id})},er=ke(),ea=new Set,hr=(Bt,Tr,Pa)=>{for(let{item:wr,idx:pa}of er){let Yi=wr.folder||X.folder||"";if((X.project||"")!==Bt||Yi!==(Tr||""))continue;ea.add(pa);let yi=ar(wr);d.push({key:"ph::"+pa,kind:"placeholder",depth:Pa,project:Bt,folder:Yi,name:yi,tooltip:yi,status:xt(wr),loading:!!X.batchRunning&&(wr.state==="running"||wr.state==="pending"),open:!1,hasChildren:!1,isSelected:!1})}};for(let Bt of b){let Tr=Bt.name,Pa=(Bt.folders||[]).slice(),wr=(W.get(Tr+"\0")||[]).slice().sort(kt),pa=j(Tr),yi=de(pa,!0),As=Pa.length>0||wr.length>0;if(d.push({key:pa,kind:"project",depth:0,project:Tr,folder:"",name:Tr,tooltip:Tr,count:Bt.count||0,open:yi,hasChildren:As,isSelected:nt(Tr,"")}),!yi)continue;Pa.sort((zn,Ji)=>String(zn.path||"").localeCompare(String(Ji.path||""),"zh"));let Xi=zn=>{let Ji=Pa.filter(Fn=>{let xa=Fn.path||"";return xa?zn?xa.startsWith(zn+"/")&&!xa.slice(zn.length+1).includes("/"):!xa.includes("/"):!1});for(let Fn of Ji){let xa=Fn.path||"",Qi=we(Tr,xa),Zi=(W.get(Tr+"\0"+xa)||[]).slice().sort(kt),Cs=Pa.some(to=>(to.path||"").startsWith(xa+"/")),eo=(xa.match(/\//g)||[]).length+1,Di=le===Tr&&(ye===xa||(ye||"").startsWith(xa+"/")),To=de(Qi,Di)||Di;if(d.push({key:Qi,kind:"folder",depth:eo,project:Tr,folder:xa,name:Fn.name||xa.split("/").pop(),tooltip:Tr+" / "+xa,count:Fn.count||0,open:To,hasChildren:Cs||Zi.length>0,isSelected:nt(Tr,xa)}),!!To){Xi(xa);for(let to of Zi)Jt(to,eo+1);hr(Tr,xa,eo+1)}}if(!zn){for(let Fn of wr)Jt(Fn,1);hr(Tr,"",1)}};Xi("")}if(ea.size<er.length&&X.project){let Bt=d.findIndex(Tr=>Tr.kind==="project"&&Tr.project===X.project&&Tr.open);if(Bt>=0){let Tr=[];for(let{item:Pa,idx:wr}of er){if(ea.has(wr))continue;let pa=ar(Pa);Tr.push({key:"ph::"+wr,kind:"placeholder",depth:1,project:X.project,folder:Pa.folder||X.folder||"",name:pa,tooltip:pa,status:xt(Pa),loading:!!X.batchRunning&&(Pa.state==="running"||Pa.state==="pending"),open:!1,hasChildren:!1,isSelected:!1})}d.splice(Bt+1,0,...Tr)}}return d});function We(d){!d||d.kind==="file"||!d.hasChildren||(v[d.key]=!d.open)}function ct(d){if(d){if(d.kind==="placeholder"){X.open=!0;return}if(d.kind==="file"){_.value=d.doc.id,a.value=d.project||"",n.value=d.folder||"",v[j(d.project)]=!0,d.folder&&(v[we(d.project,d.folder)]=!0),Ct(gt),Kt(d.doc.id,null);return}_.value=null,v[d.key]=!0,d.kind==="project"&&(v[j(d.project)]=!0),St(d.project,d.folder||"")}}function Lt(){if(n.value){let d=n.value.split("/");d.pop();let b=d.join("/");v[j(a.value)]=!0,b&&(v[we(a.value,b)]=!0),St(a.value,b);return}a.value&&St("","")}async function ht(){await ca(),await H(),await Yr()}function Rt(){let d=t.facets.tree||[],W=!d.some(le=>de(j(le.name),!0));for(let le of d){v[j(le.name)]=W;for(let ye of le.folders||[])v[we(le.name,ye.path)]=W}}function jt(d,b){if(X.batchMode&&X.batchItems.length){X.open=!0;return}on(),d&&(X.project=d),b&&(X.folder=b)}function Lr(d,b){if(!b||b.kind!=="file"&&b.kind!=="folder"){d.preventDefault();return}y.value=b.kind==="file"?{kind:"doc",id:b.doc.id,project:b.project,folder:b.folder}:{kind:"folder",project:b.project,folder:b.folder};try{d.dataTransfer.effectAllowed="move",d.dataTransfer.setData("text/plain",JSON.stringify(y.value))}catch{}}function tr(d,b){return!(!d||!b||b.kind==="file"||d.kind==="folder"&&(!d.folder||d.project===b.project&&(d.folder===b.folder||b.folder&&(b.folder===d.folder||b.folder.startsWith(d.folder+"/"))))||d.kind==="doc"&&d.project===b.project&&(d.folder||"")===(b.folder||""))}function mr(d,b){if(tr(y.value,b)){d.preventDefault();try{d.dataTransfer.dropEffect="move"}catch{}z.value=b.key}}function Mr(d,b){z.value===b.key&&(z.value="")}function rr(){y.value=null,z.value=""}async function Nt(d,b,W){if(d){if(d.kind==="doc"){let le=await be.post("/api/docs/meta",{doc_id:d.id,project:b,folder:W||""});if(!le.ok){ne.error(le.error||"\u79FB\u52A8\u6587\u4EF6\u5931\u8D25");return}ne.success("\u5DF2\u79FB\u52A8\u81F3 "+(b+(W?" / "+W:""))),_.value===d.id&&(a.value=b,n.value=W||"")}else{let le=(d.folder||"").split("/").pop(),ye=(W?W+"/":"")+le,Ze=await be.post("/api/folders/move",{src_project:d.project,src_path:d.folder,dst_project:b,dst_path:ye});if(!Ze.ok){ne.error(Ze.error||"\u79FB\u52A8\u6587\u4EF6\u5939\u5931\u8D25");return}ne.success(`\u6587\u4EF6\u5939\u5DF2\u79FB\u52A8\uFF0C\u5171\u8C03\u6574 ${Ze.moved_docs||0} \u4EFD\u6587\u4EF6`),v[j(b)]=!0,W&&(v[we(b,W)]=!0)}await ht(),v[W?we(b,W):j(b)]=!0}}async function vr(d,b){d.preventDefault();let W=y.value;z.value="",y.value=null,tr(W,b)&&await Nt(W,b.project,b.folder||"")}let Ur=V(()=>{let d=o.value;return d==="regulation"?[{title:"\u6587\u4EF6\u540D\u79F0",key:"title",ellipsis:!0,width:280,fixed:"left"},{title:"\u4E3B\u7BA1\u90E8\u95E8",key:"meta.dept",width:130,ellipsis:!0},{title:"\u53D1\u6587\u5B57\u53F7",dataIndex:"doc_no",key:"doc_no",width:185,ellipsis:!0},{title:"\u53D1\u5E03\u65E5\u671F",dataIndex:"issued_date",key:"issued_date",width:115},{title:"\u6548\u529B\u72B6\u6001",key:"status",width:95},{title:"\u6761\u6B3E/\u5206\u6BB5",key:"n_chunks",width:95},{title:"\u64CD\u4F5C",key:"op",width:76,fixed:"right"}]:d==="finance"?[{title:"\u62A5\u8868/\u62A5\u544A\u540D\u79F0",key:"title",ellipsis:!0,width:250,fixed:"left"},{title:"\u516C\u53F8\u4E3B\u4F53",key:"meta.entity",width:150,ellipsis:!0},{title:"\u62A5\u544A\u671F",key:"meta.period",width:120,ellipsis:!0},{title:"\u5BA1\u8BA1/\u53E3\u5F84",key:"meta.audit_status",width:110},{title:"\u5E01\u79CD\u5355\u4F4D",key:"meta.currency",width:105},{title:"\u6838\u5FC3\u6307\u6807\u4E0E\u8868\u6458\u8981",key:"meta.metrics",width:220,ellipsis:!0},{title:"\u5206\u6BB5/\u8868\u6570",key:"n_chunks",width:95},{title:"\u64CD\u4F5C",key:"op",width:76,fixed:"right"}]:d==="contract"?[{title:"\u5408\u540C/\u534F\u8BAE\u540D\u79F0",key:"title",ellipsis:!0,width:250,fixed:"left"},{title:"\u7532\u65B9",key:"meta.party_a",width:160,ellipsis:!0},{title:"\u4E59\u65B9 / \u76F8\u5BF9\u65B9",key:"meta.party_b",width:160,ellipsis:!0},{title:"\u5408\u540C\u91D1\u989D",key:"meta.amount",width:130,ellipsis:!0},{title:"\u7B7E\u8BA2\u65E5\u671F",key:"meta.sign_date",width:115},{title:"\u5C65\u884C\u72B6\u6001",key:"meta.contract_status",width:100},{title:"\u64CD\u4F5C",key:"op",width:76,fixed:"right"}]:d==="report"?[{title:"\u62A5\u544A/\u65B9\u6848\u540D\u79F0",key:"title",ellipsis:!0,width:260,fixed:"left"},{title:"\u7C7B\u578B/\u9636\u6BB5",key:"meta.stage",width:120,ellipsis:!0},{title:"\u7F16\u5236\u5355\u4F4D / \u4F5C\u8005",key:"meta.author",width:150,ellipsis:!0},{title:"\u6838\u5FC3\u4E3B\u9898\u6458\u8981",dataIndex:"summary",key:"summary",width:260,ellipsis:!0},{title:"\u65E5\u671F",dataIndex:"issued_date",key:"issued_date",width:115},{title:"\u7AE0\u8282\u5757\u6570",key:"n_chunks",width:90},{title:"\u64CD\u4F5C",key:"op",width:76,fixed:"right"}]:d==="spreadsheet"?[{title:"\u53F0\u8D26/\u8868\u683C\u540D\u79F0",key:"title",ellipsis:!0,width:240,fixed:"left"},{title:"\u5DE5\u4F5C\u8868 (Sheets)",key:"meta.sheets",width:160,ellipsis:!0},{title:"\u6838\u5FC3\u8868\u5934\u5B57\u6BB5",key:"meta.columns",width:260,ellipsis:!0},{title:"\u6570\u636E\u89C4\u6A21",key:"meta.row_count",width:100},{title:"\u7EDF\u8BA1\u5468\u671F",key:"meta.stat_period",width:115},{title:"\u8868\u5207\u7247\u6570",key:"n_chunks",width:90},{title:"\u64CD\u4F5C",key:"op",width:76,fixed:"right"}]:d==="image"?[{title:"\u56FE\u50CF/\u56FE\u7EB8\u540D\u79F0",key:"title",ellipsis:!0,width:240,fixed:"left"},{title:"\u56FE\u50CF\u7C7B\u522B",key:"meta.image_type",width:120},{title:"AI \u89C6\u89C9\u6458\u8981\u4E0E\u56FE\u4E2D\u6587\u5B57\u63D0\u8981",key:"meta.visual_summary",width:340,ellipsis:!0},{title:"\u5C3A\u5BF8/\u683C\u5F0F",key:"meta.dimensions",width:110},{title:"\u65E5\u671F",dataIndex:"issued_date",key:"issued_date",width:115},{title:"\u64CD\u4F5C",key:"op",width:76,fixed:"right"}]:[{title:"\u6587\u4EF6\u540D\u79F0\u4E0E\u8DEF\u5F84",key:"title",ellipsis:!0,width:260,fixed:"left"},{title:"\u6587\u4EF6\u6027\u8D28",key:"doc_type",width:105},{title:"\u6838\u5FC3\u5C5E\u6027 / \u667A\u80FD\u63D0\u53D6\uFF08\u591A\u6001\u5217\uFF09",key:"polymorphic",width:380},{title:"\u5207\u5206\u4E0E\u5185\u5BB9\u5757",key:"chunk_info",width:130},{title:"\u65E5\u671F",dataIndex:"issued_date",key:"issued_date",width:110},{title:"\u64CD\u4F5C",key:"op",width:76,fixed:"right"}]}),pe=Ur,Ge=null;function gt(){let d=L.value;if(!d)return;let b=d.querySelector(".ui-table-pagination"),W=d.querySelector(".ui-table-header"),le=b?b.getBoundingClientRect().height:45,ye=W?W.getBoundingClientRect().height:37;U.value=Math.max(180,Math.floor(d.clientHeight-le-ye))}function kr(){Ct(()=>{let d=L.value;d&&(Ge&&Ge.disconnect(),Ge=new ResizeObserver(()=>gt()),Ge.observe(d),gt(),Ct(gt))})}let It=R(960);function Ut(){let d=window.innerWidth||960;It.value=Math.min(960,Math.max(320,d))}let ur=R(!1),br=!1;function zr(){ur.value=!0,br||H(),Ct(kr)}pt(t.tab,d=>{d==="catalog"&&zr()}),pt(e,()=>{t.tab.value==="catalog"&&Ct(gt)});let fe=0;function Ae(){fe||(fe=requestAnimationFrame(()=>{fe=0,Ut()}))}za(()=>{Ut(),window.addEventListener("resize",Ae),t.tab.value==="catalog"&&zr()}),qr(()=>{fe&&cancelAnimationFrame(fe),window.removeEventListener("resize",Ae),Ge&&Ge.disconnect()});let et=R(!1);function Ht(){if(!Qt.value&&!At.title)return;let d=fr(At.title||"\u6587\u6863");nr({message:`\u6587\u6863\u300C${d}\u300D\u5DF2\u88AB\u5173\u95ED`,onUndo(){et.value=!0}})}let At=st({chunks:[]}),_r=R(!1),Pe=R(0),Qt=R(null),Gr=R("text"),ir=R(1),Br=R(null),Ar=R(.6),Er=R(!1),or={x:0,y:0,sl:0,st:0},Kr=[.5,.6,.75,1,1.25,1.5,2,2.5,3],_a=V(()=>Math.abs(Ar.value-1)<.001?"\u9002\u5E94\u5BBD\u5EA6":`${Math.round(Ar.value*100)}%`);function Pr(d,b){let W=Br.value,le=Ar.value,ye=Math.min(3,Math.max(.5,Math.round(d*100)/100));if(Math.abs(ye-le)<.001)return;let Ze=ye/le,nt=b&&b.x!=null?b.x:W?W.clientWidth/2:0,Jt=b&&b.y!=null?b.y:W?W.clientHeight/2:0;Ar.value=ye,Ct(()=>{W&&(W.scrollLeft=(W.scrollLeft+nt)*Ze-nt,W.scrollTop=(W.scrollTop+Jt)*Ze-Jt,ye<=1&&(W.scrollLeft=0))})}function Wr(){let d=Kr.find(b=>b>Ar.value+.001);Pr(d||Kr[Kr.length-1])}function Zt(){let d=[...Kr].reverse().find(b=>b<Ar.value-.001);Pr(d||Kr[0])}function Xr(d){Pr(Number(d.key))}function Ke(){Pr(.6)}function Nr(d){if(!(d.ctrlKey||d.metaKey))return;d.preventDefault();let b=Br.value;if(!b)return;let W=d.deltaY<0?1.1:1/1.1,le=b.getBoundingClientRect();Pr(Ar.value*W,{x:d.clientX-le.left,y:d.clientY-le.top})}function sr(d){if(d.button!==0||d.ctrlKey||d.metaKey)return;let b=Br.value;if(b){Er.value=!0,or={x:d.clientX,y:d.clientY,sl:b.scrollLeft,st:b.scrollTop};try{b.setPointerCapture(d.pointerId)}catch{}}}function qa(d){if(!Er.value)return;let b=Br.value;b&&(b.scrollLeft=or.sl-(d.clientX-or.x),b.scrollTop=or.st-(d.clientY-or.y))}function $a(d){Er.value=!1;let b=Br.value;if(b&&d&&d.pointerId!=null)try{b.releasePointerCapture(d.pointerId)}catch{}}pt(Br,(d,b)=>{b&&b.removeEventListener("wheel",Nr),d&&d.addEventListener("wheel",Nr,{passive:!1})});let Jr=V(()=>{let d=(At.file_ext||"").toLowerCase();if(d===".pdf"||fo.includes(d)||[".bmp",".tif",".tiff"].includes(d))return!0;let b=At.text_source||"";return b==="paddleocr-vl"||b==="pdf-layer"||b==="vlm"||b==="vlm+ocr"||b==="image-meta"}),yn=V(()=>{let d=At.n_pages||1;return Array.from({length:d},(b,W)=>W+1)}),Wa=R({}),sa=R({});function Ot(d){return!!sa.value[d]}function Na(d){!d||sa.value[d]||(sa.value={...sa.value,[d]:1})}function Ia(d,b){let W=d&&d.el?d.el:d;W&&W.complete&&W.naturalWidth&&dn(b)}function La(d){let b=Number(At.n_pages)||1,W=Math.min(b,Math.max(1,d||1)),le={...Wa.value};for(let ye=Math.max(1,W-2);ye<=Math.min(b,W+2);ye++)le[ye]=1;Wa.value=le}function ja(d){return!!Wa.value[d]}let jr=V(()=>(At.chunks||[]).find(d=>d.seq===Pe.value)||null),dr=V(()=>jr.value&&jr.value.page_start||0),Ir=V(()=>jr.value&&jr.value.id||null);pt(Qt,()=>{Wa.value={},sa.value={}}),pt(Ir,()=>{let d=dr.value;if(!d||!sa.value[d])return;let b={...sa.value};delete b[d],sa.value=b}),pt([ir,dr,()=>At.n_pages],()=>{La(ir.value||dr.value||1)});function ba(d){let b=d.target,W=b.querySelectorAll(".page-wrap"),le=b.scrollTop+b.clientHeight*.3;for(let ye of W)if(ye.offsetTop<=le){let Ze=Number(ye.dataset.page);Ze&&(ir.value=Ze)}}function Da(d){let b=d.target;if(!b.dataset.retry){b.dataset.retry="1";let le=b.getAttribute("src").split("&_r=")[0];setTimeout(()=>{b.src=le+"&_r="+Date.now()},800);return}let W=b.closest("[data-page]");W&&Na(Number(W.dataset.page))}let ya=R(!1);function dn(d){Na(d),!ya.value&&dr.value&&d===dr.value&&(ya.value=!0,Ct(()=>la()))}function la(d){let b=Br.value;if(!b||!dr.value)return;let W=b.querySelector('.page-wrap[data-page="'+dr.value+'"]');if(!W)return;let le=d||0;if(W.offsetTop<=0&&le<30){setTimeout(()=>la(le+1),150);return}b.scrollTo({top:Math.max(0,W.offsetTop-8),behavior:"auto"}),ir.value=dr.value}function Qa(d){Gr.value=d,d==="text"&&t.pulseChunks(),d==="pdf"&&(ir.value=dr.value||1,Ct(()=>la()))}async function Kt(d,b){Nn("docs"),et.value=!0,_r.value=!0,Qt.value=d,Pe.value=0,ir.value=0,Ar.value=.6,Er.value=!1,Ct(()=>{let W=Br.value;W&&(W.scrollLeft=0)});try{let W=await be.get("/api/doc/"+d);Object.keys(At).forEach(nt=>delete At[nt]),Object.assign(At,W),await Ct();let le=null;b&&(le=At.chunks.find(nt=>nt.id===b));let ye=(At.file_ext||"").toLowerCase(),Ze=ye===".pdf"||fo.includes(ye)||At.text_source==="paddleocr-vl"||At.text_source==="pdf-layer";if(Gr.value=Ze?"pdf":"text",Ze||t.pulseChunks(),le)if(Pe.value=le.seq,ir.value=le.page_start||1,await Ct(),ya.value=!1,Ze)la();else{let nt=document.querySelector(".chunk.active");nt&&nt.scrollIntoView({block:"center",behavior:"smooth"})}}finally{_r.value=!1}}async function pr(){let d=await be.post("/api/open",{doc_id:Qt.value});d.ok||ne.error(d.error||"\u6253\u5F00\u5931\u8D25")}async function Yr(){Object.assign(t.stats,await be.get("/api/stats"))}async function ca(){let d=await be.get("/api/facets");Object.assign(t.facets,d);for(let b of d.tree||[])p[b.name]===void 0&&(p[b.name]=!0)}async function H(){br=!0,e.value=await be.get("/api/docs")}function J(d){let b={};for(let W of d||[])b[W]=!0;for(let W of Object.keys(g))b[W]||delete g[W];Object.assign(g,b)}async function ve(){try{let d=await be.get("/api/kb");J(d&&d.disabled)}catch{}}async function Ee(d){let b=d&&(d.project||d.name)||"";if(!b)return;let W=!!g[b];try{let le=await be.post("/api/kb",{project:b,enabled:W});if(le&&le.error){ne.error(le.error);return}J(le&&le.disabled)}catch{ne.error("\u6CA1\u80FD\u5207\u6362\u6587\u5E93\uFF0C\u8BF7\u91CD\u542F O2 \u540E\u518D\u8BD5")}}function je(d){return p[d]!==!1}function St(d,b){_.value=null,d&&!b&&a.value===d&&!n.value?p[d]=!je(d):d&&(p[d]=!0),a.value=d||"",n.value=b||"",t.filters&&(t.filters.project=a.value||void 0,t.catalogViewMode&&t.catalogViewMode.value==="search"&&t.q&&(t.q.value||"").trim()&&t.doSearch()),Ct(gt)}function lr(d){o.value=d||"",Ct(gt)}let Hr=0,ra=!1;async function Rr(){await t.persistConfig();let d=await be.post("/api/rebuild",{});d.ok?(ne.info(d.msg),clearInterval(Hr),Hr=setInterval(async()=>{if(!(ra||typeof document<"u"&&document.hidden)){ra=!0;try{await Yr(),t.stats.rebuilding||(clearInterval(Hr),Hr=0,ca(),H(),ne.success("\u7D22\u5F15\u91CD\u5EFA\u5B8C\u6210"))}finally{ra=!1}}},2e3)):ne.warning(d.error)}function Ca(d){return d&&d._placeholder?{onClick:()=>{X.open=!0}}:{draggable:!0,onClick:b=>{if(!b.target.closest(".doc-op, .aui-dropdown-content, [data-shadcn-portal], [data-reka-popper-content-wrapper]")){if(_.value=d.id,d.project&&(v[j(d.project)]=!0,d.folder)){let W=[];for(let le of String(d.folder).split("/"))le&&(W.push(le),v[we(d.project,W.join("/"))]=!0)}Kt(d.id,null)}},onDragstart:b=>{y.value={kind:"doc",id:d.id,project:d.project||"",folder:d.folder||""};try{b.dataTransfer.effectAllowed="move",b.dataTransfer.setData("text/plain",JSON.stringify(y.value))}catch{}},onDragend:()=>{y.value=null,z.value=""}}}let X=st({open:!1,doc_id:null,file:null,filename:"",tmp_id:"",parsing:!1,saving:!1,percent:0,progressText:"",project:"\u9ED8\u8BA4\u8D44\u6599\u5E93",folder:"",dept:"",doc_type:"regulation",chunk_profile:"auto",title:"",doc_no:"",issued_date:"",status:"\u73B0\u884C",summary:"",tags:[],meta:{},batchMode:!1,batchRunning:!1,batchItems:[],skipExisting:!0}),yr=null,aa="",Cr=!1,Qr=new Map,wa=0,Ta=[];function Zr(d){return`${d}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}function Fa(d){if(!(!d||!d.batch_id&&!d.task_id))try{fetch("/api/docs/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}).catch(()=>{})}catch{}}let nn=V(()=>X.batchMode&&!X.batchRunning&&X.batchItems.some(d=>d.state!=="done"&&d.state!=="skipped")),An=V(()=>{let d=X.batchItems||[],b=d.length,W=d.filter(nt=>nt.state==="done").length,le=d.filter(nt=>nt.state==="skipped").length,ye=W+le,Ze=Math.max(0,b-ye);return{total:b,done:W,skipped:le,settled:ye,left:Ze}}),wn=V(()=>{let d=(X.batchItems||[]).find(b=>b.state==="running");return d?d.name:""}),$n=V(()=>(t.facets.projects||[]).map(d=>({value:d}))),x=V(()=>{let d=X.open?X.project:se.open?se.project:a.value,b=(t.facets.tree||[]).find(W=>W.name===d);return b&&b.folders?b.folders.map(W=>({value:W.path})):(t.facets.folders||[]).map(W=>({value:W}))}),B=V(()=>(t.facets.depts||[]).map(d=>({value:d}))),G=st({open:!1,project:"",path:"",mode:"create",origProject:"",origPath:""}),se=st({open:!1,saving:!1,doc_id:null,project:"",folder:"",dept:"",doc_type:"regulation",title:"",doc_no:"",issued_date:"",status:"\u73B0\u884C",summary:"",meta:{}});function Q(d,b){G.mode="create",G.origProject="",G.origPath="",G.project=d||a.value||"\u9ED8\u8BA4\u8D44\u6599\u5E93",G.path=b?b+"/":"",G.open=!0}function Qe(d,b){G.mode="rename",G.origProject=d,G.origPath=b||"",G.project=d,G.path=b||"",G.open=!0}async function Fe(){let d=(G.project||"").trim(),b=(G.path||"").replace(/\\/g,"/").replace(/^\/+|\/+$/g,"").trim();if(!d)return ne.warning("\u8BF7\u8F93\u5165\u9879\u76EE\u540D\u79F0"),Promise.reject();if(G.mode==="rename"){if(d===G.origProject&&b===(G.origPath||"")){G.open=!1;return}let le=await be.post("/api/folders/move",{src_project:G.origProject,src_path:G.origPath||"",dst_project:d,dst_path:b});if(!le.ok)return ne.error(le.error||"\u91CD\u547D\u540D\u5931\u8D25"),Promise.reject();G.open=!1,v[j(d)]=!0,b&&(v[we(d,b)]=!0),await ca(),await H(),St(d,b),ne.success(`\u5DF2\u91CD\u547D\u540D\uFF0C\u5171\u8C03\u6574 ${le.moved_docs||0} \u4EFD\u6587\u4EF6`);return}let W=await be.post("/api/folders/create",{project:d,path:b});if(!W.ok)return ne.error(W.error||"\u521B\u5EFA\u5931\u8D25"),Promise.reject();G.open=!1,p[d]=!0,v[j(d)]=!0,b&&(v[we(d,b)]=!0),await ca(),St(d,b),ne.success(b?`\u5DF2\u521B\u5EFA\u6587\u4EF6\u5939\u300C${d} / ${b}\u300D`:`\u5DF2\u521B\u5EFA\u9879\u76EE\u300C${d}\u300D`)}function qt(d,b,W){let le=b?`\u6587\u4EF6\u5939\u300C${fr(d+" / "+b,22)}\u300D`:`\u9879\u76EE\u300C${fr(d,18)}\u300D`,ye=Number(W)||0,Ze=()=>{let nt=e.value.slice(),Jt=a.value,er=n.value,ea=_.value,hr=(t.facets.projects||[]).slice(),Bt=t.facets.folders?JSON.parse(JSON.stringify(t.facets.folders)):null,Tr=wr=>{if(!wr||wr.project!==d)return!1;if(!b)return!0;let pa=wr.folder||"";return pa===b||pa.startsWith(b+"/")};e.value=e.value.filter(wr=>!Tr(wr)),!b&&Array.isArray(t.facets.projects)&&(t.facets.projects=t.facets.projects.filter(wr=>typeof wr=="string"?wr!==d:wr&&wr.name!==d)),t.facets.folders&&Array.isArray(t.facets.folders[d])&&(t.facets.folders[d]=t.facets.folders[d].filter(wr=>{let pa=typeof wr=="string"?wr:wr&&(wr.path||wr.name)||"";return b?!(pa===b||pa.startsWith(b+"/")):!1}));let Pa=a.value===d&&(!b||n.value===b||(n.value||"").startsWith(b+"/"));Pa&&(_.value=null,St(b?d:"","")),nr({message:ye>0?`${le}\u53CA ${ye} \u4EFD\u6587\u4EF6\u5DF2\u88AB\u5220\u9664`:`${le}\u5DF2\u88AB\u5220\u9664`,onUndo(){e.value=nt,Array.isArray(hr)&&(t.facets.projects=hr),Bt&&(t.facets.folders=Bt),Pa&&(St(Jt,er),_.value=ea)},async onCommit({flush:wr}){let pa=await mn("/api/folders/delete",{project:d,path:b,force:ye>0},wr);if(!wr){if(!pa||!pa.ok){e.value=nt,Array.isArray(hr)&&(t.facets.projects=hr),Bt&&(t.facets.folders=Bt),ne.error(pa&&pa.error||"\u5220\u9664\u5931\u8D25");return}await ht()}}})};ye>0?fi({title:`\u5220\u9664${le}\u53CA\u5176\u4E0B ${ye} \u4EFD\u6587\u4EF6\uFF1F`,content:"\u786E\u8BA4\u540E\u4ECD\u53EF\u5728\u53F3\u4E0B\u89D2 3 \u79D2\u5185\u70B9\u51FB Undo \u64A4\u9500\u3002",okText:"\u5220\u9664",okType:"danger",cancelText:"\u53D6\u6D88",onOk(){Ze()}}):Ze()}function vt(d){if(!d||!d.id)return;let b=e.value.findIndex(nt=>nt.id===d.id),W=b>=0?e.value[b]:d,le=_.value===d.id,ye=Qt.value===d.id&&et.value;b>=0&&(e.value=e.value.filter(nt=>nt.id!==d.id)),le&&(_.value=null),ye&&(et.value=!1);let Ze=fr(d.title||"\u8BE5\u6587\u4EF6");nr({message:`\u6587\u6863\u300C${Ze}\u300D\u5DF2\u88AB\u5220\u9664`,onUndo(){if(b>=0&&!e.value.some(nt=>nt.id===W.id)){let nt=e.value.slice();nt.splice(Math.min(b,nt.length),0,W),e.value=nt}le&&(_.value=d.id),ye&&(et.value=!0)},async onCommit({flush:nt}){let Jt=await mn("/api/docs/delete",{doc_ids:[d.id]},nt);if(!nt){if(!Jt||!Jt.ok){if(b>=0&&!e.value.some(er=>er.id===W.id)){let er=e.value.slice();er.splice(Math.min(b,er.length),0,W),e.value=er}ne.error(Jt&&Jt.error||"\u5220\u9664\u5931\u8D25");return}await ht(),await Yr()}}})}function cr(){fi({title:"\u5F7B\u5E95\u6E05\u7A7A\u5F53\u524D Agent \u5185\u7684\u5168\u90E8\u77E5\u8BC6\u5E93\u8D44\u6599\uFF1F",content:"\u5C06\u6E05\u7A7A\u672C\u8F6F\u4EF6\u5185\u6240\u6709\u6587\u6863\u8BB0\u5F55\u3001\u5168\u6587\u4E0E\u5411\u91CF\u7D22\u5F15\u3001OCR \u7F13\u5B58\u53CA\u5185\u90E8\u6258\u7BA1\u526F\u672C\uFF0C\u5E76\u5C06\u77E5\u8BC6\u5E93\u76EE\u5F55\u5207\u6362\u4E3A\u5185\u90E8\u72EC\u7ACB\u76EE\u5F55\uFF08\u7EDD\u4E0D\u5220\u9664\u4F60\u684C\u9762\u6216\u5176\u5B83\u4F4D\u7F6E\u7684\u539F\u59CB\u6587\u4EF6\uFF09\u3002",okText:"\u786E\u8BA4\u6E05\u7A7A",okType:"danger",cancelText:"\u53D6\u6D88",async onOk(){let d;try{d=await be.post("/api/kb/clear",{detach_external_src:!0,clear_ocr_cache:!0})}catch(b){return ne.error(b&&b.message||"\u6E05\u7A7A\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u662F\u5426\u6B63\u5E38\u8FD0\u884C"),Promise.reject(b)}if(!d||!d.ok)return ne.error(d&&d.error||"\u6E05\u7A7A\u5931\u8D25"),Promise.reject();_.value=null,et.value=!1;for(let b of Object.keys(At))delete At[b];At.chunks=[],Qt.value=null,St("",""),await ht(),await ve(),typeof t.loadConfig=="function"&&await t.loadConfig(),ne.success(`\u5DF2\u5F7B\u5E95\u6E05\u7A7A ${d.removed_docs||0} \u4EFD\u77E5\u8BC6\u5E93\u8BB0\u5F55`)}})}async function Sa(){let d=a.value;if(!d){ne.info("\u8BF7\u5148\u5728\u5DE6\u4FA7\u9009\u62E9\u4E00\u4E2A\u9879\u76EE");return}D.value=!0;try{let b=await be.post("/api/docs/organize",{project:d});if(!b.ok){ne.error(b.error||"\u667A\u80FD\u5F52\u6863\u5931\u8D25");return}await ca(),await H(),ne.success(`AI \u667A\u80FD\u5F52\u6863\u5B8C\u6210\uFF0C\u5DF2\u6574\u7406 ${b.updated||0} \u4EFD\u6587\u4EF6\u7684\u76EE\u5F55\u4E0E\u6027\u8D28`)}finally{D.value=!1}}function Va(d){!d||!d.id||(se.doc_id=d.id,se.project=d.project||"\u9ED8\u8BA4\u8D44\u6599\u5E93",se.folder=d.folder||"",se.dept=d.dept||"",se.doc_type=d.doc_type||"regulation",se.title=d.title||"",se.doc_no=d.doc_no||"",se.issued_date=d.issued_date||"",se.status=d.status||"\u73B0\u884C",se.summary=d.summary||"",se.meta={...d.meta||{}},se.open=!0)}async function Cn(){if(se.doc_id){se.saving=!0;try{let d=await be.post("/api/docs/meta",{doc_id:se.doc_id,project:se.project,folder:se.folder,dept:se.dept,doc_type:se.doc_type,title:se.title,doc_no:se.doc_no,issued_date:se.issued_date,status:se.status,summary:se.summary,meta:se.meta});if(!d.ok)return ne.error(d.error||"\u4FDD\u5B58\u5931\u8D25"),Promise.reject();if(se.open=!1,await H(),await ca(),et.value&&Qt.value===se.doc_id){let b=await be.get("/api/doc/"+se.doc_id);Object.assign(At,b)}ne.success("\u5C5E\u6027\u5DF2\u66F4\u65B0")}finally{se.saving=!1}}}function Ii(d){t.tab.value="settings",d&&(t.settingsSection.value=d)}function Tn(d){let b=ji[d];b&&b.chunk&&(X.chunk_profile=b.chunk)}function Ma(){yr&&(yr.abort(),yr=null);for(let d of Qr.values())try{d.abort()}catch{}Qr.clear(),aa="",Cr=!1,clearTimeout(wa),Ta=[],X.open=!1,X.doc_id=null,X.file=null,X.filename="",X.tmp_id="",X.parsing=!1,X.saving=!1,X.percent=0,X.progressText="",X.project=a.value||"\u9ED8\u8BA4\u8D44\u6599\u5E93",X.folder=n.value||"",X.dept="",X.doc_type=o.value||"regulation",X.chunk_profile="auto",X.title="",X.doc_no="",X.issued_date="",X.status="\u73B0\u884C",X.summary="",X.tags=[],X.meta={},X.batchMode=!1,X.batchRunning=!1,X.batchItems=[]}function on(d){if(Nn("docs"),!d&&X.batchMode&&X.batchItems.length){X.open=!0;return}Ma(),X.doc_id=d||null,X.open=!0}function Wn(){I.value&&(I.value.value="",I.value.click())}function ai(d){let b=Array.from(d&&d.target&&d.target.files||[]);if(!b.length)return;let W=new Set(jo.split(",")),le=b.filter(nt=>{if(!nt.name||nt.name.startsWith("~$")||nt.name.startsWith("."))return!1;let Jt=nt.name.lastIndexOf("."),er=Jt>=0?nt.name.slice(Jt).toLowerCase():"";return W.has(er)});if(!le.length){ne.warning("\u6240\u9009\u6587\u4EF6\u5939\u4E2D\u6CA1\u6709\u53D7\u652F\u6301\u7684\u6587\u4EF6\u683C\u5F0F");return}Ma();let ye=(le[0].webkitRelativePath||"").replace(/\\/g,"/"),Ze=ye.includes("/")?ye.split("/")[0]:"";X.project=a.value||Ze||"\u9ED8\u8BA4\u8D44\u6599\u5E93",X.folder=n.value||"",X.open=!0,ce(le)}function h(d){return X.doc_id?(X.batchMode=!1,X.file=d,X.filename=d.name,X.tmp_id="",P(d),!1):(Ta.push(d),clearTimeout(wa),wa=setTimeout(()=>{let b=Ta.slice();Ta=[],b.length===1&&!X.batchMode?(X.file=b[0],X.filename=b[0].name,X.tmp_id="",P(b[0])):ce(b)},60),!1)}function S(d,b){X.tmp_id=d.tmp_id,X.project=d.project||X.project||"\u9ED8\u8BA4\u8D44\u6599\u5E93",X.folder=X.folder||b&&b.webkitRelativePath&&b.webkitRelativePath.includes("/")&&d.folder||"",X.dept=d.dept||"",X.doc_type=d.doc_type||"general",X.chunk_profile=d.chunk_profile||"auto",X.title=d.title||"",X.doc_no=d.doc_no||"",X.issued_date=d.issued_date||"",X.status=d.status||"\u73B0\u884C",X.summary=d.summary||"",X.tags=d.tags||[],X.meta={...d.meta||{}},X.filename=d.filename||b&&b.name||X.filename}async function M(d,b,W,le){let ye=new FormData;ye.append("file",d),ye.append("project",X.project||""),ye.append("folder",X.folder||""),b&&ye.append("rel_path",b),(X.doc_id||!X.skipExisting)&&ye.append("skip_existing","0"),le&&le.autoCommit&&ye.append("auto_commit","1"),le&&le.batchId&&ye.append("batch_id",le.batchId),le&&le.taskId&&ye.append("task_id",le.taskId);let Ze=le&&le.signal||(yr?yr.signal:void 0),nt=await fetch("/api/docs/parse",{method:"POST",body:ye,signal:Ze});if(!(nt.headers.get("content-type")||"").includes("event-stream")){let Bt=await nt.json().catch(()=>({}));if(!Bt.ok)throw new Error(Bt.error||"\u8BC6\u522B\u5931\u8D25");return Bt}let er=null,ea="",hr=!1;if(await ue(nt,Bt=>{Bt.type==="progress"&&W?W(Bt):Bt.type==="done"?er=Bt:Bt.type==="error"&&(ea=Bt.error||"\u8BC6\u522B\u5931\u8D25",Bt.cancelled&&(hr=!0))}),hr){let Bt=new Error(ea||"\u5DF2\u505C\u6B62\u5BFC\u5165");throw Bt.name="AbortError",Bt}if(ea)throw new Error(ea);if(er&&er.skipped)return er;if(!er||!er.tmp_id)throw new Error("\u8BC6\u522B\u4E2D\u65AD");return er}async function P(d){yr&&yr.abort(),yr=new AbortController,X.parsing=!0,X.tmp_id="",X.percent=2,X.progressText="\u6B63\u5728\u4E0A\u4F20\u5E76\u5206\u6790\u6587\u4EF6\u7ED3\u6784\u2026";try{let b=d.webkitRelativePath||"",W=await M(d,b,le=>{X.percent=le.percent||0,X.progressText=le.message||X.progressText});if(W.skipped){let le=W.existing_location||(W.folder?`${W.project} / ${W.folder}`:W.project||""),ye=le?`\u5DF2\u5728\u5E93\uFF08${le}\uFF09\uFF0C\u53EF\u53D6\u6D88\u52FE\u9009\u201C\u8DF3\u8FC7\u5DF2\u5728\u5E93\u201D\u5F3A\u5236\u91CD\u5BFC`:"\u8FD9\u4EFD\u6587\u4EF6\u5DF2\u5728\u5E93\uFF0C\u5DF2\u8DF3\u8FC7";X.percent=100,X.progressText=ye,X.filename=W.filename||d.name,ne.info(ye);return}S(W,d),X.percent=100,X.progressText="\u8BC6\u522B\u5B8C\u6210",ne.success(`\u5DF2\u81EA\u52A8\u5224\u5B9A\u4E3A\u300C${xe(X.doc_type)}\u300D\uFF0C\u8BF7\u6838\u5BF9\u540E\u5165\u5E93`)}catch(b){if(b&&b.name==="AbortError")return;ne.error(b.message||String(b))}finally{X.parsing=!1,yr=null}}function Z(){if(X.open=!1,!(X.batchMode&&X.batchItems.some(W=>W.state!=="done"&&W.state!=="skipped"))&&!X.batchRunning&&!X.parsing){Ma();return}t.tab.value!=="catalog"&&(t.tab.value="catalog");let b=X.project||"";if(b){v[j(b)]=!0;let W=new Set;X.folder&&W.add(X.folder);for(let le of X.batchItems)le.folder&&W.add(le.folder);for(let le of W){let ye=[];for(let Ze of String(le).split("/"))Ze&&(ye.push(Ze),v[we(b,ye.join("/"))]=!0)}}}function me(){if(X.batchRunning){Cr=!0,aa&&Fa({batch_id:aa}),yr&&yr.abort();for(let d of Qr.values())try{d.abort()}catch{}Qr.clear(),X.progressText="\u6B63\u5728\u505C\u6B62\u6279\u91CF\u5BFC\u5165\u2026"}}function Se(d){if(!d||sn(d))return;if(d._skippedByUser=!0,d.state="skipped",d.statusText="\u5DF2\u8DF3\u8FC7",d.taskId){Fa({task_id:d.taskId});let le=Qr.get(d.taskId);if(le){try{le.abort()}catch{}Qr.delete(d.taskId)}}let b=X.batchItems.length,W=X.batchItems.filter(le=>sn(le)).length;X.percent=b?Math.round(W/b*100):100}function Be(){aa&&X.batchRunning&&Fa({batch_id:aa}),yr&&yr.abort(),Ma()}let Ye=0;function it(){Ye||(Ye=setTimeout(async()=>{Ye=0;try{await Promise.all([ca(),H(),Yr()])}catch{}},2200))}async function ua(d){if(d._skippedByUser){d.state="skipped",d.statusText="\u5DF2\u8DF3\u8FC7";return}d.state="running",d.statusText="\u89E3\u6790\u4E2D\u2026";let b=Zr("t");d.taskId=b;let W=new AbortController;Qr.set(b,W);let le;try{le=await M(d.file,d.file.webkitRelativePath||"",Ze=>{!d._skippedByUser&&d.state==="running"&&(d.statusText=Ze.message||"\u8BC6\u522B\u4E2D\u2026")},{autoCommit:!0,batchId:aa,taskId:b,signal:W.signal})}finally{Qr.delete(b)}if(d._skippedByUser){d.state="skipped",d.statusText="\u5DF2\u8DF3\u8FC7";return}if(le.skipped){d.state="skipped";let Ze=le.existing_location||(le.folder?`${le.project} / ${le.folder}`:le.project||"");d.statusText=Ze?`\u5DF2\u5728\u5E93 \xB7 ${Ze}`:"\u5DF2\u5728\u5E93",d.doc_type=le.doc_type||d.doc_type,d.folder=le.folder||d.folder;return}d.doc_type=le.doc_type||"general";let ye=!!(d.file&&d.file.webkitRelativePath&&d.file.webkitRelativePath.split("/").length>2);if(d.folder=X.folder||ye&&le.folder||"",!le.committed){d.statusText="\u6B63\u5728\u5165\u5E93\u2026";let Ze=await be.post("/api/docs/commit",{tmp_id:le.tmp_id,project:le.project||X.project||"\u9ED8\u8BA4\u8D44\u6599\u5E93",folder:d.folder,dept:le.dept||"",doc_type:le.doc_type||"general",chunk_profile:le.chunk_profile||"auto",title:le.title||d.file.name,doc_no:le.doc_no||"",issued_date:le.issued_date||"",status:le.status||"\u73B0\u884C",summary:le.summary||"",tags:le.tags||[],meta:le.meta||{}});if(!Ze.ok)throw new Error(Ze.error||"\u5165\u5E93\u5931\u8D25")}if(d.state="done",d.statusText="\u5DF2\u5165\u5E93",!X.open&&X.project){v[j(X.project)]=!0;let Ze=[];for(let nt of String(d.folder||X.folder||"").split("/"))nt&&(Ze.push(nt),v[we(X.project,Ze.join("/"))]=!0);it()}}function xn(d){return d&&d.name==="AbortError"?"\u5DF2\u4E2D\u65AD":(d&&d.message?d.message:"\u5931\u8D25").slice(0,26)}function sn(d){return d.state==="done"||d.state==="skipped"}function kn(){let d=X.batchItems,b=d.filter(Ze=>Ze.state==="done").length,W=d.filter(Ze=>Ze.state==="skipped").length,le=d.length-b-W,ye=[];return b&&ye.push(`\u65B0\u5165\u5E93 ${b} \u4EFD`),W&&ye.push(`\u5DF2\u5728\u5E93\u8DF3\u8FC7 ${W} \u4EFD`),le&&ye.push(`\u8FD8\u6709 ${le} \u4EFD\u672A\u5B8C\u6210`),{done:b,skipped:W,left:le,text:ye.join("\uFF0C")||"\u6CA1\u6709\u6587\u4EF6"}}async function jn(d=!1){let b=X.batchItems.length,W=kn();X.percent=b?Math.round((b-W.left)/b*100):100,X.progressText=W.left?`\u5DF2\u505C\u6B62\uFF1A${W.text}`:`\u6279\u91CF\u5904\u7406\u5B8C\u6210\uFF1A${W.text}`,X.batchRunning=!1,yr=null,await ca(),await H(),await Yr(),d&&W.left?ne.info(`\u5DF2\u505C\u6B62\u6279\u91CF\u5BFC\u5165\uFF0C\u4FDD\u7559\u65AD\u70B9\uFF08\u5269\u4F59 ${W.left} \u4EFD\u53EF\u968F\u65F6\u7EE7\u7EED\uFF09`):!W.left&&W.done>0?ne.success(`\u6210\u529F\u5BFC\u5165 ${W.done} \u4EFD\u6587\u4EF6`):!W.left&&W.skipped>0&&ne.info(`\u5DF2\u5728\u5E93 ${W.skipped} \u4EFD\uFF0C\u5DF2\u8DF3\u8FC7`),!W.left&&!X.open&&(X.batchMode=!1,X.batchItems=[],X.percent=0,X.progressText="")}async function ni(){if(X.batchRunning)return;yr&&yr.abort(),yr=new AbortController,aa=Zr("b"),Cr=!1,X.batchRunning=!0;let d=X.batchItems,b=d.length,W=Math.max(1,Math.min(6,Number(t.cfg.batch_concurrency)||3)),le=0,ye=!1;function Ze(ea){let hr=d.filter(Bt=>sn(Bt)).length;X.percent=b?Math.round(hr/b*100):100,ea&&!Cr&&(X.progressText=`\u6B63\u5728\u5E76\u884C\u5904\u7406 (${hr}/${b} \u5DF2\u5B8C\u6210\uFF0C${W} \u8DEF\u52A0\u901F)\uFF1A${ea}`)}async function nt(){for(;!ye&&!Cr;){let ea=le++;if(ea>=b)break;let hr=d[ea];if(!(sn(hr)||hr._skippedByUser)){Ze(hr.file.name);try{await ua(hr)}catch(Bt){if(hr._skippedByUser){hr.state="skipped",hr.statusText="\u5DF2\u8DF3\u8FC7",Ze(hr.file.name);continue}if(Cr||Bt&&Bt.name==="AbortError"){hr.state="pending",hr.statusText="\u5DF2\u505C\u6B62",ye=!0;break}hr.state="error",hr.statusText=xn(Bt)}Ze(hr.file.name)}}}let Jt=Array.from({length:Math.min(W,b||1)},()=>nt());await Promise.all(Jt),Ye&&(clearTimeout(Ye),Ye=0);let er=Cr;Cr=!1,await jn(er)}function c(){return ni()}async function T(d){if(!d||sn(d)||X.batchRunning)return;yr&&yr.abort(),yr=new AbortController,aa=Zr("b"),Cr=!1,d._skippedByUser=!1,X.batchRunning=!0,X.progressText=`\u6B63\u5728\u91CD\u8BD5\uFF1A${d.file.name}`;try{await ua(d)}catch(W){Cr||W&&W.name==="AbortError"?(d.state="pending",d.statusText="\u5DF2\u505C\u6B62"):(d.state="error",d.statusText=xn(W))}let b=Cr;Cr=!1,await jn(b)}async function ce(d){yr&&yr.abort(),yr=null,X.batchMode=!0,X.filename=`\u5DF2\u9009\u62E9 ${d.length} \u4E2A\u6587\u4EF6\u6279\u91CF\u5165\u5E93`,X.batchItems=d.map(b=>({file:b,name:b.webkitRelativePath||b.name,doc_type:"",folder:"",state:"pending",statusText:"\u7B49\u5F85\u4E2D"})),await ni()}async function ue(d,b){let W=d.body.getReader(),le=new TextDecoder,ye="";for(;;){let{done:Ze,value:nt}=await W.read();if(Ze)break;ye+=le.decode(nt,{stream:!0});let Jt;for(;(Jt=ye.indexOf(`

`))>=0;){let er=ye.slice(0,Jt);ye=ye.slice(Jt+2);let ea=er.split(`
`).find(hr=>hr.startsWith("data:"));if(ea)try{b(JSON.parse(ea.slice(5).trim()))}catch{}}}}async function Re(){if(X.batchMode){if(X.batchRunning)return Promise.reject();Ma();return}if(X.parsing)return Promise.reject();if(!X.tmp_id)return ne.warning("\u8BF7\u5148\u4E0A\u4F20\u6587\u4EF6"),Promise.reject();X.saving=!0;try{let d={tmp_id:X.tmp_id,project:X.project||"\u9ED8\u8BA4\u8D44\u6599\u5E93",folder:X.folder||"",dept:X.dept||X.folder||"",doc_type:X.doc_type||"general",chunk_profile:X.chunk_profile||"auto",title:X.title,doc_no:X.doc_no,issued_date:X.issued_date,status:X.status,summary:X.summary,tags:X.tags,meta:X.meta};X.doc_id&&(d.doc_id=X.doc_id);let b=await be.post("/api/docs/commit",d);if(!b.ok)return ne.error(b.error||"\u5165\u5E93\u5931\u8D25"),Promise.reject();ne.success(X.doc_id?"\u5DF2\u66F4\u65B0":"\u5DF2\u5165\u5E93");let W=b.project||d.project;Ma(),W&&(p[W]=!0),await ca(),await H(),await Yr()}catch(d){return d&&ne.error(String(d)),Promise.reject()}finally{X.saving=!1}}function ut(d,b){d.domEvent&&d.domEvent.stopPropagation();let W=d.key;if(W==="edit_meta"){Va(b);return}if(W==="update"){on(b.id);return}if(W==="delete"){vt(b);return}if(W!=="\u5DF2\u5E9F\u6B62"&&W!=="\u73B0\u884C"&&W!=="\u8BD5\u884C")return;let le=W==="\u5DF2\u5E9F\u6B62"?"\u5E9F\u6B62":W;fi({title:`\u5C06\u300C${b.title||"\u8BE5\u6587\u4EF6"}\u300D\u6807\u8BB0\u4E3A${le}\uFF1F`,okText:"\u786E\u5B9A",cancelText:"\u53D6\u6D88",async onOk(){let ye=await be.post("/api/docs/status",{doc_id:b.id,status:W});if(!ye.ok)return ne.error(ye.error||"\u66F4\u65B0\u5931\u8D25"),Promise.reject();ne.success("\u5DF2\u6807\u8BB0\u4E3A"+W),await H(),await ca()}})}return qr(()=>{Hr&&clearInterval(Hr)}),Object.assign(t,{loadStats:Yr,rebuildTimer:Hr,openDoc:Kt,readSse:ue,drawerOpen:et,ingest:X,loadFacets:ca,loadDocs:H,loadKb:ve,docs:e,catDept:r,catProject:a,catFolder:n,catDocType:o,catQuery:l,organizing:D,folderUploadInput:I,scopeTotalCount:yt,scopeDocTypeCapsules:Vt,filteredDocs:wt,catalogRows:gr,dynamicColumns:Ur,columns:pe,docTypeLabel:xe,docTypeColor:te,chunkProfileLabel:Oe,extBadgeText:E,extBadgeClass:$,recordMetaVal:ee,recordPills:Ie,docMetaPills:Ue,recordSummary:ze,renderChunkTable:$e,catalogAlive:ur,isProjExpanded:je,selectTreeScope:St,setCatDocType:lr,cursorTreeRows:_t,dropTargetKey:z,activeTreeDocId:_,kbOff:g,toggleProjectKb:Ee,onTreeRowClick:ct,toggleTreeNodeExpand:We,drillUpTree:Lt,refreshCatalogTree:ht,toggleExpandCollapseAll:Rt,openIngestInScope:jt,openRenameFolderModal:Qe,deleteDocRecord:vt,onTreeDragStart:Lr,onTreeDragOver:mr,onTreeDragLeave:Mr,onTreeDrop:vr,onTreeDragEnd:rr,tableCard:L,tableY:U,rowClick:Ca,onDocDrawerClose:Ht,drawerWidth:It,doc:At,docLoading:_r,activeSeq:Pe,currentDocId:Qt,docView:Gr,canPdf:Jr,originPage:ir,activeChunk:jr,pageScroll:Br,pageList:yn,hitPage:dr,activeChunkId:Ir,pageReady:ja,pageShown:Ot,onImgMount:Ia,onPageScroll:ba,onPageImgError:Da,onPageLoaded:dn,jumpToHit:la,pdfScale:Ar,pdfPanning:Er,zoomLabel:_a,zoomIn:Wr,zoomOut:Zt,onZoomPreset:Xr,resetPdfZoom:Ke,onPdfDown:sr,onPdfMove:qa,onPdfUp:$a,setDocView:Qa,openFile:pr,rebuild:Rr,projectOptions:$n,folderOptions:x,deptOptions:B,folderModal:G,metaModal:se,openFolderModal:Q,confirmCreateFolder:Fe,removeFolderNode:qt,confirmClearKnowledgeBase:cr,organizeCurrentProject:Sa,openEditMeta:Va,confirmSaveMeta:Cn,onIngestTypeChange:Tn,triggerFolderUpload:Wn,onFolderInputPicked:ai,openIngest:on,onIngestFile:h,onIngestOk:Re,resetIngest:Ma,onIngestCancel:Be,onIngestDismiss:Z,batchHasGap:nn,batchStats:An,batchActiveFileName:wn,stopBatchIngest:me,skipBatchItem:Se,retryBatchFromBreak:c,retryBatchItem:T,shortBatchStatus:xt,onDocOp:ut})}function Ap(t){let e=typeof window<"u"&&window.o2Browser&&window.o2Browser.isElectron?window.o2Browser:null,r=R(!!e),a=R(null),n=R(null),o=R(null),l=R(null),p=st({w:980,h:780}),g=R(1),v=R(!1),_=R(!1),z=0,y=st({ready:!!e,activeTabId:"",tabs:[],downloads:[],coPanel:{open:!1,openSource:"",aiActive:!1,aiActionLabel:"",waitingHuman:!1,humanReason:"",lastHumanInputAt:0}}),D=R(""),I=R(!1),L=R(""),U=V(()=>!!y.coPanel.open);function j(pe){let Ge=Math.max(480,p.w||980),gt=Math.max(440,p.h||780),kr=Math.min(720,Ge-56),It=Math.max(165,Math.round((gt-255)*.64*pe)),Ut=Math.round(It*16/9);return Math.round(Math.max(320,Math.min(Ge-40,kr*pe,Ut)))}let we=V(()=>({width:j(g.value||1)+"px"})),de=V(()=>y.coPanel.waitingHuman?K("Action required in browser ("+(y.coPanel.humanReason||"complete login or verification")+")","\u9700\u8981\u60A8\u64CD\u4F5C\u6D4F\u89C8\u5668\uFF08"+(y.coPanel.humanReason||"\u5B8C\u6210\u9A8C\u8BC1\u6216\u767B\u5F55")+"\uFF09"):y.coPanel.aiActive?K("O2 is controlling browser"+(y.coPanel.aiActionLabel?": "+y.coPanel.aiActionLabel:""),"O2 \u6B63\u5728\u64CD\u4F5C\u6D4F\u89C8\u5668"+(y.coPanel.aiActionLabel?"\uFF1A"+y.coPanel.aiActionLabel:"")):U.value?K("Hide Co-Browser","\u6536\u8D77\u4E0A\u65B9\u534F\u540C\u6D4F\u89C8\u5668"):K("Open Co-Browser","\u5C55\u5F00\u4E0A\u65B9\u534F\u540C\u6D4F\u89C8\u5668")),xe=V(()=>y.tabs.find(pe=>pe.id===y.activeTabId)||y.tabs[0]||null),te=V(()=>!!(t.drawerOpen.value||t.ingest.open||t.addProvider.open||t.addEmbedProvider.open||t.addModel.open||t.histMode.value||t.menuOpen.value));async function Oe(){if(e)try{let pe=await e.capturePreview();pe&&pe.dataUrl&&(L.value=pe.dataUrl)}catch{}}function E(pe){e&&(typeof e.setViewportFast=="function"?e.setViewportFast(pe):e.setViewport(pe).catch(()=>{}))}function $(pe=340){e&&(clearTimeout(z),_.value=!0,E({visible:!1,animating:!0}),L.value||Oe(),z=setTimeout(()=>{_.value=!1,Ct(()=>{requestAnimationFrame(()=>{xt(!1),Oe(),setTimeout(()=>{_.value||xt(!1)},90),setTimeout(()=>{_.value||xt(!1)},240)})})},pe))}function ee(pe){if(!(!pe||typeof pe!="object")){if(y.ready=pe.ready!==!1,y.activeTabId=pe.activeTabId||"",y.tabs=Array.isArray(pe.tabs)?pe.tabs:[],y.downloads=Array.isArray(pe.downloads)?pe.downloads:[],pe.coPanel&&typeof pe.coPanel=="object"){let Ge=y.coPanel.open,gt=!!pe.coPanel.open;y.coPanel.open=gt,y.coPanel.openSource=pe.coPanel.openSource||"",y.coPanel.aiActive=!!pe.coPanel.aiActive,y.coPanel.aiActionLabel=pe.coPanel.aiActionLabel||"",y.coPanel.waitingHuman=!!pe.coPanel.waitingHuman,y.coPanel.humanReason=pe.coPanel.humanReason||"",y.coPanel.lastHumanInputAt=pe.coPanel.lastHumanInputAt||0,Ge!==gt&&$(350)}if(!I.value){let Ge=xe.value;D.value=Ge&&Ge.url||""}}}function Ie(pe){return e&&typeof e.setCoPanel=="function"?e.setCoPanel(pe).then(ee).catch(()=>{}):be.post("/api/browser/action",{action:"co_panel",...pe}).then(ee).catch(()=>{})}async function Ue(){!y.coPanel.open?(await Oe(),y.coPanel.open=!0,y.coPanel.openSource="user",$(350),Ie({open:!0,openSource:"user",byUser:!0})):ze()}async function ze(){let pe=y.coPanel.open;await Oe(),y.coPanel.open=!1;let Ge=y.coPanel.waitingHuman;Ge&&(y.coPanel.waitingHuman=!1,y.coPanel.humanReason=""),$(340),Ie({open:!1,byUser:!0,humanSignal:Ge?"user_closed":""}),pe&&nr({message:"\u6D4F\u89C8\u9762\u677F\u5DF2\u88AB\u5173\u95ED",onUndo(){y.coPanel.open=!0,y.coPanel.openSource="user",$(350),Ie({open:!0,openSource:"user",byUser:!0})}})}function bt(){y.coPanel.waitingHuman=!1,y.coPanel.humanReason="",Ie({waitingHuman:!1,humanSignal:"manual_done"})}function $e(pe){if(pe)if(pe.state==="waiting_human"){let Ge=y.coPanel.open;y.coPanel.waitingHuman=!0,y.coPanel.aiActive=!0,y.coPanel.humanReason=pe.reason||pe.label||"\u9700\u8981\u60A8\u5B8C\u6210\u9875\u9762\u9A8C\u8BC1\u6216\u767B\u5F55",y.coPanel.open=!0,y.coPanel.openSource||(y.coPanel.openSource="ai"),Ge||$(350)}else if(pe.state==="active"){let Ge=y.coPanel.open;y.coPanel.aiActive=!0,y.coPanel.aiActionLabel=pe.label||"\u6B63\u5728\u64CD\u4F5C\u6D4F\u89C8\u5668",!e&&!y.coPanel.open&&(y.coPanel.open=!0,y.coPanel.openSource||(y.coPanel.openSource="ai")),!Ge&&y.coPanel.open&&$(350)}else pe.state==="session_end"&&(y.coPanel.aiActive=!1,y.coPanel.aiActionLabel="",!e&&y.coPanel.open&&y.coPanel.openSource==="ai"&&!y.coPanel.waitingHuman&&setTimeout(()=>{y.coPanel.open&&y.coPanel.openSource==="ai"&&!y.coPanel.waitingHuman&&(y.coPanel.open=!1,y.coPanel.openSource="")},850))}async function ft(pe){let Ge=Math.max(.65,Math.min(1.35,Number(pe.toFixed(2))));Ge!==g.value&&(await Oe(),g.value=Ge,$(235))}function dt(pe){ft(g.value+pe)}function mt(){ft(1)}let yt=!1;function Vt(pe){!pe||yt||(yt=!0,setTimeout(()=>{yt=!1},120),dt(pe.deltaY<0?.08:-.08))}function wt(pe,Ge){if(!Ge)return;let gt=o.value,kr=gt?gt.getBoundingClientRect():null,It=kr&&kr.width||j(g.value),Ut=j(1)||640,ur=Ge.clientX,br=Ge.clientY,zr=Ge.currentTarget;if(zr&&typeof zr.setPointerCapture=="function"&&Ge.pointerId!=null)try{zr.setPointerCapture(Ge.pointerId)}catch{}clearTimeout(z),_.value=!1,v.value=!0;let fe=0,Ae=Ht=>{let At=Ht.clientX-ur,_r=Ht.clientY-br,Pe=0,Qt=pe.includes("e"),Gr=pe.includes("w"),ir=pe.includes("s"),Br=pe.includes("n"),Ar=Qt?At*2:Gr?-At*2:0,Er=ir?_r*(16/9)*1.45:Br?-_r*(16/9)*1.45:0;(Qt||Gr)&&(Br||ir)?Pe=(Ar+Er)*.5:Qt||Gr?Pe=Ar:Pe=Er;let or=Math.max(320,It+Pe),Kr=Math.max(.65,Math.min(1.35,Number((or/Ut).toFixed(3))));Kr!==g.value&&(g.value=Kr,cancelAnimationFrame(fe),fe=requestAnimationFrame(()=>{xt(!0)}))},et=()=>{cancelAnimationFrame(fe),window.removeEventListener("pointermove",Ae),window.removeEventListener("pointerup",et),window.removeEventListener("pointercancel",et),v.value=!1,Ct(()=>{xt(!1),Oe()})};window.addEventListener("pointermove",Ae),window.addEventListener("pointerup",et),window.addEventListener("pointercancel",et)}function xt(pe=!1){if(!e)return;let Ge=t.tab.value==="browser",gt=t.tab.value==="ask"&&U.value,kr=Ge?a.value:gt?n.value:null,It=kr?kr.getBoundingClientRect():null,Ut=!!((Ge||gt)&&!te.value&&!_.value&&It&&It.width>10&&It.height>10);E({visible:Ut,inline:!!gt,animating:!!(pe||v.value),x:It?It.left:0,y:It?It.top:0,width:It?It.width:0,height:It?It.height:0})}let ke=0;function ar(pe=260){cancelAnimationFrame(ke);let Ge=performance.now(),gt=kr=>{xt(!0),kr-Ge<pe?ke=requestAnimationFrame(gt):xt(!1)};ke=requestAnimationFrame(gt)}let gr=null,Pt=null,kt=null,_t=null,We=null,ct=0;pt(t.chatlog,pe=>{_t&&(_t.disconnect(),_t=null),pe&&typeof ResizeObserver<"u"&&(ct=pe.clientHeight||0,_t=new ResizeObserver(()=>{let Ge=pe.clientHeight||0,gt=ct-Ge;ct=Ge,!(Math.abs(gt)<1)&&(t.chatlogStickBottom.value?t.setChatlogScrollTopProgrammatic(pe,pe.scrollHeight):gt!==0&&(t.setChatlogScrollTopProgrammatic(pe,Math.max(0,pe.scrollTop+Math.round(gt*.5))),t.syncScrollBottomBtn(pe)))}),_t.observe(pe))}),pt(l,pe=>{if(kt&&(kt.disconnect(),kt=null),pe&&typeof ResizeObserver<"u"){let Ge=()=>{let gt=pe.getBoundingClientRect();gt.width>0&&gt.height>0&&(p.w=Math.round(gt.width),p.h=Math.round(gt.height)),_.value||xt()};kt=new ResizeObserver(Ge),kt.observe(pe),Ge()}}),pt(a,pe=>{gr&&(gr.disconnect(),gr=null),pe&&typeof ResizeObserver<"u"&&(gr=new ResizeObserver(()=>{_.value||xt()}),gr.observe(pe)),Ct(()=>{_.value||xt()})}),pt(n,pe=>{Pt&&(Pt.disconnect(),Pt=null),pe&&typeof ResizeObserver<"u"&&(Pt=new ResizeObserver(()=>{_.value||xt(v.value)}),Pt.observe(pe)),Ct(()=>{_.value||xt()})}),pt(t.tab,()=>{e&&(E({visible:!1}),clearTimeout(z),_.value=!0,z=setTimeout(()=>{_.value=!1,Ct(()=>{requestAnimationFrame(()=>{xt(!1)})})},90)),(t.tab.value==="browser"||t.tab.value==="ask"&&U.value)&&!e&&be.get("/api/browser/state").then(ee).catch(()=>{})}),pt(te,async pe=>{!e||t.tab.value!=="browser"&&!(t.tab.value==="ask"&&U.value)||(pe?(await Oe(),xt()):Ct(xt))}),pt(xe,(pe,Ge)=>{I.value||(D.value=pe&&pe.url||""),pe&&!pe.loading&&(!Ge||Ge.loading||Ge.id!==pe.id)&&setTimeout(Oe,120)},{deep:!0});function Lt(pe){I.value=!0,pe&&pe.target&&typeof pe.target.select=="function"&&requestAnimationFrame(()=>pe.target.select())}function ht(){I.value=!1;let pe=xe.value;pe&&!(D.value||"").trim()&&(D.value=pe.url||"")}async function Rt(){let pe=(D.value||"").trim();pe&&(I.value=!1,e?ee(await e.navigate(pe)):(await be.post("/api/browser/action",{action:"open",url:pe}),ee(await be.get("/api/browser/state"))))}async function jt(pe){e?ee(await e.newTab(pe||"")):(await be.post("/api/browser/action",{action:"open",url:pe||"https://www.bing.com",new_tab:!0}),ee(await be.get("/api/browser/state")))}async function Lr(pe){e?ee(await e.switchTab(pe)):(await be.post("/api/browser/action",{action:"switch_tab",tab_id:pe}),ee(await be.get("/api/browser/state")))}async function tr(pe){let Ge=(y.tabs||[]).find(It=>It.id===pe),gt=Ge&&Ge.url&&Ge.url!=="about:blank"?Ge.url:"",kr=fr(Ge&&(Ge.title||Ge.url)||"\u6807\u7B7E\u9875");e?ee(await e.closeTab(pe)):(await be.post("/api/browser/action",{action:"close_tab",tab_id:pe}),ee(await be.get("/api/browser/state"))),gt&&nr({message:`\u6807\u7B7E\u9875\u300C${kr}\u300D\u5DF2\u88AB\u5173\u95ED`,onUndo(){jt(gt)}})}async function mr(){e?ee(await e.goBack()):await be.post("/api/browser/action",{action:"back"})}async function Mr(){e?ee(await e.goForward()):await be.post("/api/browser/action",{action:"forward"})}async function rr(){let pe=xe.value;e?pe&&pe.loading?ee(await e.stop()):ee(await e.reload()):await be.post("/api/browser/action",{action:"reload"})}function Nt(){e&&e.toggleDevTools()}let vr=0;function Ur(){vr||(vr=requestAnimationFrame(()=>{vr=0,xt()}))}return za(()=>{e?(We=e.onState(ee),e.getState().then(ee).catch(()=>{})):be.get("/api/browser/state").then(ee).catch(()=>{}),window.addEventListener("resize",Ur),Ct(xt)}),qr(()=>{cancelAnimationFrame(ke),vr&&cancelAnimationFrame(vr),t.clearChatlogSmooth(),clearTimeout(z),We&&We(),gr&&gr.disconnect(),Pt&&Pt.disconnect(),kt&&kt.disconnect(),_t&&_t.disconnect(),window.removeEventListener("resize",Ur)}),Object.assign(t,{hasNativeBrowser:r,browserState:y,askBrowserOpen:U,activeBrowserTab:xe,onBrowserPanelEvent:$e,nativeBw:e,applyBrowserState:ee,browserStage:a,askBrowserStage:n,askBrowserWin:o,chatwrapEl:l,askBwScale:g,askBwDragging:v,askBwTransitioning:_,askBrowserWindowStyle:we,askBrowserBtnTooltip:de,onAskBwResizeStart:wt,toggleAskBrowserByUser:Ue,closeAskBrowserByUser:ze,confirmHumanBrowserDone:bt,stepAskBwScale:dt,resetAskBwScale:mt,onAskBrowserWheel:Vt,browserUrlInput:D,browserPreviewUrl:L,browserOccluded:te,onBrowserUrlFocus:Lt,onBrowserUrlBlur:ht,submitBrowserUrl:Rt,newBrowserTab:jt,switchBrowserTab:Lr,closeBrowserTab:tr,browserBack:mr,browserForward:Mr,browserReloadOrStop:rr,browserDevTools:Nt})}function Cp(t){let e=R(!1),r=R(!1),a=R(!1),n=R(!1),o=[{code:"NYSE",tz:"America/New_York",sessions:[[9*60+30,16*60]],openMin:9*60+30,closeMin:16*60},{code:"LSE",tz:"Europe/London",sessions:[[8*60,16*60+30]],openMin:8*60,closeMin:16*60+30},{code:"XETRA",tz:"Europe/Berlin",sessions:[[9*60,17*60+30]],openMin:9*60,closeMin:17*60+30},{code:"TSE",tz:"Asia/Tokyo",sessions:[[9*60,11*60+30],[12*60+30,15*60+30]],openMin:9*60,closeMin:15*60+30},{code:"HKEX",tz:"Asia/Hong_Kong",sessions:[[9*60+30,12*60],[13*60,16*60]],openMin:9*60+30,closeMin:16*60},{code:"SSE",tz:"Asia/Shanghai",sessions:[[9*60+30,11*60+30],[13*60,15*60]],openMin:9*60+30,closeMin:15*60},{code:"SGX",tz:"Asia/Singapore",sessions:[[9*60,17*60]],openMin:9*60,closeMin:17*60},{code:"ASX",tz:"Australia/Sydney",sessions:[[10*60,16*60]],openMin:10*60,closeMin:16*60},{code:"CME/FX",tz:"America/New_York",overnight:!0,sessions:[[0,17*60],[18*60,24*60]],openMin:18*60,closeMin:17*60}];function l(){let h=-new Date().getTimezoneOffset(),S=h>=0?"+":"-",M=Math.abs(h),P=Math.floor(M/60),Z=M%60;return Z?`UTC${S}${P}:${String(Z).padStart(2,"0")}`:`UTC${S}${P}`}let p=l();function g(h,S){try{let M=new Date(h),P=new Intl.DateTimeFormat("en-US",{timeZone:S,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(M),Z=Se=>Number(P.find(Be=>Be.type===Se)?.value||0),me=Date.UTC(Z("year"),Z("month")-1,Z("day"),Z("hour"),Z("minute"));return Math.round((me-Math.floor(h/6e4)*6e4)/6e4)}catch{return 0}}function v(h,S){let M=g(S,h.tz),Z=-new Date(S).getTimezoneOffset()-M,me=Se=>{let Be=(Se%1440+1440)%1440;return`${String(Math.floor(Be/60)).padStart(2,"0")}:${String(Be%60).padStart(2,"0")}`};return`${me(h.openMin+Z)}-${me(h.closeMin+Z)}`}function _(h){let S=0;for(let M=0;M<o.length;M++){let P=o[M];try{let Z=new Date(h),me=new Intl.DateTimeFormat("en-US",{timeZone:P.tz,weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(Z),Se=me.find(ua=>ua.type==="weekday")?.value||"",Be=Number(me.find(ua=>ua.type==="hour")?.value||0),Ye=Number(me.find(ua=>ua.type==="minute")?.value||0),it=Be*60+Ye;if(P.overnight)Se==="Sat"||Se==="Sun"&&it<1080||Se==="Fri"&&it>=1020||it>=1020&&it<1080||(S|=1<<M);else{if(Se==="Sat"||Se==="Sun")continue;P.sessions.some(([ua,xn])=>it>=ua&&it<xn)&&(S|=1<<M)}}catch{}}return S}let z=R(_(Date.now())),y=R(Date.now()),D=0,I=0,L=0;function U(){if(typeof document<"u"&&document.hidden)return;let h=Date.now();y.value=h;let S=_(h);S!==z.value&&(z.value=S)}function j(){if(typeof document<"u"&&document.hidden)return;let h=t.tab.value,S=!!(t.terminalBusState&&t.terminalBusState.connected);if(h==="dashboard"&&(t.loadMarketSectors(!1),!S&&!t.marketLoading.value&&(t.loadMarketOverview(!1),t.loadMarketMovers(!1))),!S&&(h==="dashboard"||h==="news")){try{t.loadNewsStatus()}catch{}!t.newsLoading.value&&!t.newsSelectedItem.value&&t.loadNewsItems(!0)}}function we(){if(typeof document<"u"&&document.hidden||!!(t.terminalBusState&&t.terminalBusState.connected))return;t.tab.value==="dashboard"&&(t.loadMacroData(!1),t.loadGeoData(!1),t.loadEconCalendar(!1),t.loadVolRegime(!1))}function de(){U(),typeof document<"u"&&(document.hidden?t.disconnectTerminalStream&&t.disconnectTerminalStream():((t.tab.value==="dashboard"||t.tab.value==="news")&&t.connectTerminalStream&&t.connectTerminalStream(),j()))}za(()=>{Pc(),D=setInterval(U,3e4),I=setInterval(j,6e4),L=setInterval(we,3e5),typeof document<"u"&&document.addEventListener("visibilitychange",de)}),qr(()=>{clearInterval(D),clearInterval(I),clearInterval(L),typeof document<"u"&&document.removeEventListener("visibilitychange",de)});let xe=V(()=>{let h=new Date(y.value),S=M=>String(M).padStart(2,"0");return`${S(h.getMonth()+1)}-${S(h.getDate())} ${S(h.getHours())}:${S(h.getMinutes())}`}),te=V(()=>{let h=z.value,S=y.value;return o.map((M,P)=>({code:M.code,open:!!(h&1<<P),detail:v(M,S)}))}),Oe=0;function E(h){let S=h==="dark";document.documentElement.dataset.theme=S?"dark":"light",document.documentElement.classList.toggle("dark",S)}function $(h){let S=h==="dark"?"dark":"light";t.cfg.ui_theme===S&&document.documentElement.dataset.theme===S||(E(S),t.cfg.ui_theme=S)}function ee(){$(t.cfg.ui_theme==="dark"?"light":"dark")}function Ie(h){$(h)}function Ue(h){let S=pi(h,!0);t.cfg.ui_language=S,be.post("/api/config",{ui_language:S}).then(()=>{t.cfg.news_enabled&&(t.newsBriefText.value||t.briefModalOpen.value)&&t.loadNewsBrief(!1)}).catch(()=>{})}pt(()=>t.cfg.ui_language,h=>{h==="en"||h==="zh"?pi(h,!0):io()||pi(Ho(),!1)}),pt(()=>t.cfg.ui_theme,h=>{E(h==="dark"?"dark":"light")},{immediate:!0}),pt(()=>t.cfg.news_enabled,h=>{h?(t.tab.value==="news"||t.tab.value==="dashboard"||t.tab.value==="markets")&&t.activateTabData(t.tab.value):(e.value=!1,r.value=!1,a.value=!1,(t.tab.value==="news"||t.tab.value==="dashboard"||t.tab.value==="markets")&&(t.tab.value="ask"))});let ze=new Set(["pro_kline","rebased_compare","formula_spread","percentile_barcode","capital_flow","rotation_quadrant","chokepoint_watch","analog_finder","event_study","divergence_radar","custom_echarts","macro_clock","corr_matrix","risk_drawdown","market_breadth","style_factor","commodity_dashboard","rate_spread_watch","ust_spread_dual","intel_catalyst"]);function bt(h){return ze.has(h)}let $e={"WATCHLIST & K-LINE":"\u81EA\u9009\u4E0E K \u7EBF","SECTOR HEATMAP":"\u677F\u5757\u70ED\u529B\u56FE","MACRO YIELDS & FX":"\u5B8F\u89C2\u5229\u7387\u4E0E\u6C47\u7387","GEO & PORTWATCH":"\u5730\u7F18\u4E8B\u4EF6\u6982\u7387","DATA BUS":"\u6570\u636E\u6E90\u72B6\u6001","ENTITY GRAPH":"\u5B9E\u4F53\u5173\u7CFB\u7F51\u7EDC","RISK PULSE":"\u60C5\u7EEA\u6E29\u5EA6\u8BA1","LIVE WIRE":"\u5B9E\u65F6\u5FEB\u8BAF","DESK NOTE":"Golden Note","DESK NOTE \xB7 AI \u60C5\u62A5\u7B80\u62A5":"Golden Note","DESK NOTE \xB7 AI \u7B80\u62A5":"Golden Note","QUANT LAB [M4]":"\u91CF\u5316\u56DE\u6D4B",INDICES:"\u6838\u5FC3\u6307\u6570","CN CORE EQUITIES":"A \u80A1\u6838\u5FC3\u8D44\u4EA7","A \u80A1\u7269\u6D41\u4E0E\u9F99\u5934":"A \u80A1\u6838\u5FC3\u8D44\u4EA7","US & HK EQUITIES":"\u7F8E\u6E2F\u6838\u5FC3\u8D44\u4EA7",FOREX:"\u5168\u7403\u5916\u6C47",COMMODITIES:"\u5927\u5B97\u5546\u54C1","ETF & BONDS":"ETF \u4E0E\u503A\u5238",CRYPTO:"\u52A0\u5BC6\u8D44\u4EA7",WATCHLIST:"\u81EA\u9009\u6807\u7684","K-LINE TERMINAL":"K \u7EBF\u4E3B\u56FE","TOP GAINERS":"\u9886\u6DA8\u5F02\u52A8","TOP LOSERS":"\u9886\u8DCC\u5F02\u52A8","MOST ACTIVE":"\u6210\u4EA4\u6D3B\u8DC3"},ft={watchlist_slot:{type:"watchlist_slot",badge:"M",title:"\u56FE\u8868\u4E0E\u81EA\u9009\u4E3B\u56FE",defaultW:16,defaultH:12,minW:8,minH:8},global_market_board:{type:"global_market_board",badge:"G",title:"\u5168\u7403\u591A\u5E02\u573A\u62A5\u4EF7",defaultW:8,defaultH:12,minW:6,minH:6},sector_heatmap:{type:"sector_heatmap",badge:"H",title:"\u884C\u4E1A\u70ED\u529B\u4E0E\u5E7F\u5EA6",defaultW:12,defaultH:10,minW:6,minH:7},macro_curve:{type:"macro_curve",badge:"Y",title:"\u4E3B\u6743\u6536\u76CA\u7387\u4E0E\u5916\u6C47",defaultW:12,defaultH:10,minW:6,minH:7},rebased_compare:{type:"rebased_compare",badge:"RB",title:"\u8DE8\u8D44\u4EA7\u6536\u76CA\u5BF9\u6BD4",defaultW:12,defaultH:11,minW:6,minH:7},formula_spread:{type:"formula_spread",badge:"FS",title:"\u6BD4\u4EF7\u4E0E\u4EF7\u5DEE",defaultW:12,defaultH:11,minW:6,minH:7},cross_asset_compare:{type:"cross_asset_compare",badge:"CA",title:"\u8DE8\u8D44\u4EA7\u5BF9\u6BD4\u4E0E\u6BD4\u4EF7",defaultW:12,defaultH:11,minW:6,minH:7},econ_calendar:{type:"econ_calendar",badge:"EC",title:"\u5B8F\u89C2\u4E0E\u8D22\u62A5\u65E5\u5386",defaultW:10,defaultH:11,minW:6,minH:6},vol_credit_regime:{type:"vol_credit_regime",badge:"VR",title:"\u5168\u7403\u7CFB\u7EDF\u6027\u98CE\u9669",defaultW:8,defaultH:11,minW:6,minH:6},security_fundamentals:{type:"security_fundamentals",badge:"SF",title:"\u6807\u7684\u8BE6\u60C5",defaultW:8,defaultH:11,minW:6,minH:6},portfolio_monitor:{type:"portfolio_monitor",badge:"PF",title:"\u6301\u4ED3\u8BE6\u60C5",defaultW:10,defaultH:11,minW:6,minH:6},live_wire:{type:"live_wire",badge:"N",title:"\u5168\u7403\u591A\u8BED\u79CD\u5FEB\u8BAF",defaultW:14,defaultH:11,minW:7,minH:6},geo_odds:{type:"geo_odds",badge:"G",title:"\u5168\u7403\u4E8B\u4EF6\u9884\u6D4B\u8D54\u7387",defaultW:8,defaultH:10,minW:5,minH:6},desk_note:{type:"desk_note",badge:"AI",title:"AI \u6BCF\u65E5\u4EA4\u6613\u53F0\u7B80\u62A5",defaultW:10,defaultH:11,minW:5,minH:6},custom_echarts:{type:"custom_echarts",badge:"AI",title:"\u81EA\u5B9A\u4E49\u56FE\u8868",defaultW:12,defaultH:10,minW:4,minH:5},pro_kline:{type:"pro_kline",badge:"K",title:"\u8D85\u7EA7\u56FE\u8868 K \u7EBF",defaultW:16,defaultH:14,minW:8,minH:9},percentile_barcode:{type:"percentile_barcode",badge:"PB",title:"\u5386\u53F2\u5206\u4F4D",defaultW:12,defaultH:12,minW:6,minH:7},event_study:{type:"event_study",badge:"EF",title:"\u4E8B\u4EF6\u56DE\u6D4B",defaultW:12,defaultH:12,minW:7,minH:8},analog_finder:{type:"analog_finder",badge:"AN",title:"\u8D70\u52BF\u7C7B\u6BD4",defaultW:12,defaultH:11,minW:6,minH:7},capital_flow:{type:"capital_flow",badge:"CF",title:"\u4E3B\u529B\u8D44\u91D1",defaultW:12,defaultH:11,minW:6,minH:7},rotation_quadrant:{type:"rotation_quadrant",badge:"RQ",title:"\u677F\u5757\u8F6E\u52A8",defaultW:12,defaultH:11,minW:6,minH:7},chokepoint_watch:{type:"chokepoint_watch",badge:"CP",title:"\u822A\u8FD0\u54BD\u5589",defaultW:12,defaultH:10,minW:5,minH:6},divergence_radar:{type:"divergence_radar",badge:"DR",title:"\u80CC\u79BB\u96F7\u8FBE",defaultW:8,defaultH:10,minW:5,minH:6},macro_clock:{type:"macro_clock",badge:"MC",title:"\u7F8E\u6797\u65F6\u949F",defaultW:8,defaultH:10,minW:5,minH:6},corr_matrix:{type:"corr_matrix",badge:"CM",title:"\u76F8\u5173\u6027\u77E9\u9635",defaultW:10,defaultH:11,minW:6,minH:7},risk_drawdown:{type:"risk_drawdown",badge:"RD",title:"\u98CE\u9669\u56DE\u64A4",defaultW:10,defaultH:10,minW:5,minH:6},market_breadth:{type:"market_breadth",badge:"MB",title:"\u5E02\u573A\u5E7F\u5EA6",defaultW:8,defaultH:10,minW:5,minH:6},style_factor:{type:"style_factor",badge:"SF",title:"\u98CE\u683C\u8F6E\u52A8",defaultW:10,defaultH:10,minW:5,minH:6},commodity_dashboard:{type:"commodity_dashboard",badge:"CD",title:"\u5927\u5B97\u5546\u54C1",defaultW:8,defaultH:10,minW:5,minH:6},rate_spread_watch:{type:"rate_spread_watch",badge:"RS",title:"\u5229\u7387\u5229\u5DEE",defaultW:8,defaultH:9,minW:5,minH:6},ust_spread_dual:{type:"ust_spread_dual",badge:"US",title:"\u7F8E\u503A\u5229\u5DEE\u53CC\u7EBF",defaultW:12,defaultH:10,minW:6,minH:7},intel_catalyst:{type:"intel_catalyst",badge:"IC",title:"\u50AC\u5316\u5FEB\u8BAF",defaultW:8,defaultH:10,minW:5,minH:6},connector_hub:{type:"connector_hub",badge:"A",title:"\u6570\u636E\u6E90",defaultW:8,defaultH:10,minW:5,minH:6},entity_pulse:{type:"entity_pulse",badge:"E",title:"\u5730\u7F18\u5B9E\u4F53",defaultW:8,defaultH:10,minW:5,minH:7},sentiment_gauge:{type:"sentiment_gauge",badge:"S",title:"\u5E02\u573A\u60C5\u7EEA",defaultW:8,defaultH:10,minW:5,minH:7}},dt={version:2,cols:24,locked:!1,pulseWidth:268,watchlistSplitWidth:224,activeWorkspace:"intel_overview",workspaces:[{id:"intel_overview",name:"\u5168\u7403\u603B\u89C8",widgets:[{id:"w_watchlist_slot",type:"watchlist_slot",title:"\u56FE\u8868\u4E0E\u81EA\u9009\u4E3B\u56FE",x:0,y:0,w:16,h:12,minW:8,minH:8,enabled:!0,config:{}},{id:"w_vol_credit",type:"vol_credit_regime",title:"\u5168\u7403\u7CFB\u7EDF\u6027\u98CE\u9669",x:16,y:0,w:8,h:12,minW:6,minH:6,enabled:!0,config:{mode:"regime",defaultFilter:"struct"}},{id:"w_econ_cal",type:"econ_calendar",title:"\u5B8F\u89C2\u4E0E\u8D22\u62A5\u65E5\u5386",x:0,y:12,w:10,h:11,minW:6,minH:6,enabled:!0,config:{}},{id:"w_live_wire",type:"live_wire",title:"\u5168\u7403\u591A\u8BED\u79CD\u5FEB\u8BAF",x:10,y:12,w:14,h:11,minW:7,minH:6,enabled:!0,config:{limit:24}},{id:"w_macro_curve",type:"macro_curve",title:"\u4E3B\u6743\u6536\u76CA\u7387\u4E0E\u5916\u6C47",x:0,y:23,w:12,h:10,minW:6,minH:7,enabled:!0,config:{}},{id:"w_desk_note",type:"desk_note",title:"AI \u6BCF\u65E5\u4EA4\u6613\u53F0\u7B80\u62A5",x:12,y:23,w:12,h:10,minW:5,minH:6,enabled:!0,config:{}}]}]},mt={kline_main:{type:"kline_main",badge:"K",title:"K \u7EBF\u4E3B\u56FE",defaultW:16,defaultH:13,minW:8,minH:8},watchlist_slot:{type:"watchlist_slot",badge:"M",title:"\u56FE\u8868\u4E0E\u81EA\u9009\u4E3B\u56FE",defaultW:16,defaultH:12,minW:8,minH:8},global_market_board:{type:"global_market_board",badge:"G",title:"\u5168\u7403\u591A\u5E02\u573A\u62A5\u4EF7",defaultW:8,defaultH:13,minW:6,minH:6},sector_heatmap:{type:"sector_heatmap",badge:"H",title:"\u884C\u4E1A\u70ED\u529B\u4E0E\u5E7F\u5EA6",defaultW:12,defaultH:10,minW:6,minH:7},macro_curve:{type:"macro_curve",badge:"Y",title:"\u4E3B\u6743\u6536\u76CA\u7387\u4E0E\u5916\u6C47",defaultW:12,defaultH:10,minW:6,minH:7},rebased_compare:{type:"rebased_compare",badge:"RB",title:"\u8DE8\u8D44\u4EA7\u6536\u76CA\u5BF9\u6BD4",defaultW:12,defaultH:11,minW:6,minH:7},formula_spread:{type:"formula_spread",badge:"FS",title:"\u6BD4\u4EF7\u4E0E\u4EF7\u5DEE",defaultW:12,defaultH:11,minW:6,minH:7},cross_asset_compare:{type:"cross_asset_compare",badge:"CA",title:"\u8DE8\u8D44\u4EA7\u5BF9\u6BD4\u4E0E\u6BD4\u4EF7",defaultW:12,defaultH:11,minW:6,minH:7},econ_calendar:{type:"econ_calendar",badge:"EC",title:"\u5B8F\u89C2\u4E0E\u8D22\u62A5\u65E5\u5386",defaultW:10,defaultH:11,minW:6,minH:6},vol_credit_regime:{type:"vol_credit_regime",badge:"VR",title:"\u5168\u7403\u7CFB\u7EDF\u6027\u98CE\u9669",defaultW:8,defaultH:11,minW:6,minH:6},security_fundamentals:{type:"security_fundamentals",badge:"SF",title:"\u6807\u7684\u8BE6\u60C5",defaultW:8,defaultH:11,minW:6,minH:6},portfolio_monitor:{type:"portfolio_monitor",badge:"PF",title:"\u6301\u4ED3\u8BE6\u60C5",defaultW:10,defaultH:11,minW:6,minH:6},live_wire:{type:"live_wire",badge:"N",title:"\u5168\u7403\u591A\u8BED\u79CD\u5FEB\u8BAF",defaultW:14,defaultH:11,minW:7,minH:6},geo_odds:{type:"geo_odds",badge:"G",title:"\u5168\u7403\u4E8B\u4EF6\u9884\u6D4B\u8D54\u7387",defaultW:8,defaultH:10,minW:5,minH:6},desk_note:{type:"desk_note",badge:"AI",title:"AI \u6BCF\u65E5\u4EA4\u6613\u53F0\u7B80\u62A5",defaultW:10,defaultH:11,minW:5,minH:6},custom_echarts:{type:"custom_echarts",badge:"AI",title:"\u81EA\u5B9A\u4E49\u56FE\u8868",defaultW:12,defaultH:10,minW:4,minH:5},panel_indices:{type:"panel_indices",badge:"I",title:"\u6838\u5FC3\u6307\u6570",panelId:"indices",defaultW:8,defaultH:12,minW:5,minH:6},panel_cn_logistics:{type:"panel_cn_logistics",badge:"A",title:"A \u80A1\u6838\u5FC3",panelId:"cn_logistics",defaultW:8,defaultH:12,minW:5,minH:6},panel_us_hk:{type:"panel_us_hk",badge:"U",title:"\u7F8E\u6E2F\u6838\u5FC3",panelId:"us_hk",defaultW:8,defaultH:12,minW:5,minH:6},panel_forex:{type:"panel_forex",badge:"F",title:"\u5168\u7403\u5916\u6C47",panelId:"forex",defaultW:8,defaultH:10,minW:5,minH:6},panel_commodities:{type:"panel_commodities",badge:"C",title:"\u5927\u5B97\u671F\u8D27",panelId:"commodities",defaultW:8,defaultH:10,minW:5,minH:6},panel_etf_bonds:{type:"panel_etf_bonds",badge:"E",title:"ETF \u503A\u5238",panelId:"etf_bonds",defaultW:8,defaultH:10,minW:5,minH:6},panel_crypto:{type:"panel_crypto",badge:"B",title:"\u52A0\u5BC6\u8D44\u4EA7",panelId:"crypto",defaultW:12,defaultH:10,minW:5,minH:6},watchlist:{type:"watchlist",badge:"W",title:"\u81EA\u9009\u5217\u8868",defaultW:8,defaultH:12,minW:5,minH:6},movers_gainers:{type:"movers_gainers",badge:"\u25B2",title:"\u9886\u6DA8\u699C",defaultW:8,defaultH:11,minW:5,minH:6},movers_losers:{type:"movers_losers",badge:"\u25BC",title:"\u9886\u8DCC\u699C",defaultW:8,defaultH:11,minW:5,minH:6},movers_active:{type:"movers_active",badge:"\u26A1",title:"\u6210\u4EA4\u6D3B\u8DC3",defaultW:8,defaultH:11,minW:5,minH:6},pro_kline:{type:"pro_kline",badge:"K",title:"\u8D85\u7EA7\u56FE\u8868 K \u7EBF",defaultW:16,defaultH:14,minW:8,minH:9},percentile_barcode:{type:"percentile_barcode",badge:"PB",title:"\u5386\u53F2\u5206\u4F4D",defaultW:12,defaultH:12,minW:6,minH:7},event_study:{type:"event_study",badge:"EF",title:"\u4E8B\u4EF6\u56DE\u6D4B",defaultW:12,defaultH:12,minW:7,minH:8},analog_finder:{type:"analog_finder",badge:"AN",title:"\u8D70\u52BF\u7C7B\u6BD4",defaultW:12,defaultH:11,minW:6,minH:7},capital_flow:{type:"capital_flow",badge:"CF",title:"\u4E3B\u529B\u8D44\u91D1",defaultW:12,defaultH:11,minW:6,minH:7},rotation_quadrant:{type:"rotation_quadrant",badge:"RQ",title:"\u677F\u5757\u8F6E\u52A8",defaultW:12,defaultH:11,minW:6,minH:7},chokepoint_watch:{type:"chokepoint_watch",badge:"CP",title:"\u822A\u8FD0\u54BD\u5589",defaultW:12,defaultH:10,minW:5,minH:6},divergence_radar:{type:"divergence_radar",badge:"DR",title:"\u80CC\u79BB\u96F7\u8FBE",defaultW:8,defaultH:10,minW:5,minH:6},macro_clock:{type:"macro_clock",badge:"MC",title:"\u7F8E\u6797\u65F6\u949F",defaultW:8,defaultH:10,minW:5,minH:6},corr_matrix:{type:"corr_matrix",badge:"CM",title:"\u76F8\u5173\u6027\u77E9\u9635",defaultW:10,defaultH:11,minW:6,minH:7},risk_drawdown:{type:"risk_drawdown",badge:"RD",title:"\u98CE\u9669\u56DE\u64A4",defaultW:10,defaultH:10,minW:5,minH:6},market_breadth:{type:"market_breadth",badge:"MB",title:"\u5E02\u573A\u5E7F\u5EA6",defaultW:8,defaultH:10,minW:5,minH:6},style_factor:{type:"style_factor",badge:"SF",title:"\u98CE\u683C\u8F6E\u52A8",defaultW:10,defaultH:10,minW:5,minH:6},commodity_dashboard:{type:"commodity_dashboard",badge:"CD",title:"\u5927\u5B97\u5546\u54C1",defaultW:8,defaultH:10,minW:5,minH:6},rate_spread_watch:{type:"rate_spread_watch",badge:"RS",title:"\u5229\u7387\u5229\u5DEE",defaultW:8,defaultH:9,minW:5,minH:6},ust_spread_dual:{type:"ust_spread_dual",badge:"US",title:"\u7F8E\u503A\u5229\u5DEE\u53CC\u7EBF",defaultW:12,defaultH:10,minW:6,minH:7},intel_catalyst:{type:"intel_catalyst",badge:"IC",title:"\u50AC\u5316\u5FEB\u8BAF",defaultW:8,defaultH:10,minW:5,minH:6}},yt={version:2,cols:24,locked:!1,detailWidth:380,detailChartHeight:280,activeWorkspace:"mkt_overview",workspaces:[{id:"mkt_overview",name:"\u5168\u7403\u884C\u60C5\u53F0",widgets:[{id:"mw_kline_main",type:"kline_main",title:"K \u7EBF\u4E3B\u56FE",x:0,y:0,w:16,h:13,minW:8,minH:8,enabled:!0,config:{}},{id:"mw_global_board",type:"global_market_board",title:"\u5168\u7403\u591A\u5E02\u573A\u62A5\u4EF7",x:16,y:0,w:8,h:13,minW:6,minH:6,enabled:!0,config:{board:"indices"}},{id:"mw_heatmap",type:"sector_heatmap",title:"\u884C\u4E1A\u70ED\u529B\u4E0E\u5E7F\u5EA6",x:0,y:13,w:12,h:10,minW:6,minH:7,enabled:!0,config:{}},{id:"mw_fundamentals",type:"security_fundamentals",title:"\u6807\u7684\u8BE6\u60C5",x:12,y:13,w:12,h:10,minW:6,minH:6,enabled:!0,config:{}}]},{id:"mkt_macro_desk",name:"\u5B8F\u89C2\u4E0E\u7EC4\u5408",widgets:[{id:"mw_rebased",type:"rebased_compare",title:"\u8DE8\u8D44\u4EA7\u6536\u76CA\u5BF9\u6BD4",x:0,y:0,w:12,h:11,minW:6,minH:7,enabled:!0,config:{group:"global_idx",rebasedLimit:90}},{id:"mw_spread",type:"formula_spread",title:"\u6BD4\u4EF7\u4E0E\u4EF7\u5DEE",x:12,y:0,w:12,h:11,minW:6,minH:7,enabled:!0,config:{preset:"gold_oil"}},{id:"mw_portfolio",type:"portfolio_monitor",title:"\u6301\u4ED3\u8BE6\u60C5",x:0,y:11,w:10,h:11,minW:6,minH:6,enabled:!0,config:{}},{id:"mw_macro_2",type:"macro_curve",title:"\u4E3B\u6743\u6536\u76CA\u7387\u4E0E\u5916\u6C47",x:10,y:11,w:14,h:11,minW:6,minH:7,enabled:!0,config:{}}]}]};function Vt(h,S,M){if(!h||typeof h!="object"||!Array.isArray(h.workspaces)||!h.workspaces.length)return JSON.parse(JSON.stringify(S));let P=JSON.parse(JSON.stringify(h));P.version=2,P.cols=24,typeof P.locked!="boolean"&&(P.locked=!1);for(let Z of P.workspaces){let me=(Array.isArray(Z.widgets)?Z.widgets:[]).filter(it=>it&&it.type!=="backtest_slot");Z.widgets=me;let Se=0,Be=0,Ye=0;for(let it of me){let ua=M[it.type]||{};if(it.title&&$e[it.title]&&(it.title=$e[it.title]),it.minW=it.type==="custom_echarts"?4:Number(it.minW)||ua.minW||5,it.minH=it.type==="custom_echarts"?5:Number(it.minH)||ua.minH||6,typeof it.x!="number"||typeof it.y!="number"||typeof it.w!="number"||typeof it.h!="number"){let xn=Number(it.colSpan)||0,sn=xn?Math.max(it.minW,Math.min(24,xn*2)):ua.defaultW||12,kn=Number(it.h)||ua.defaultH||10;Se+sn>24&&(Se=0,Be+=Ye,Ye=0),it.x=Se,it.y=Be,it.w=sn,it.h=Math.max(it.minH,kn),Se+=sn,Ye=Math.max(Ye,it.h)}else it.w=Math.max(it.minW,Math.min(24,Math.round(it.w))),it.h=Math.max(it.minH,Math.round(it.h)),it.x=Math.max(0,Math.min(24-it.w,Math.round(it.x))),it.y=Math.max(0,Math.round(it.y))}}return P}function wt(h){if(!h||!Array.isArray(h.widgets))return;let M=h.widgets.filter(Z=>Z.enabled!==!1).slice().sort((Z,me)=>(Z.y||0)-(me.y||0)||(Z.x||0)-(me.x||0)),P=(Z,me)=>!(Z.x+Z.w<=me.x||me.x+me.w<=Z.x||Z.y+Z.h<=me.y||me.y+me.h<=Z.y);for(let Z of M)for(;Z.y>0;)if(Z.y-=1,M.some(me=>me.id!==Z.id&&P(Z,me))){Z.y+=1;break}}function xt(h,S){if(!h||!Array.isArray(h.widgets)||!S)return;let M=h.widgets.filter(Se=>Se.enabled!==!1),P=(Se,Be)=>Se.id!==Be.id&&!(Se.x+Se.w<=Be.x||Be.x+Be.w<=Se.x||Se.y+Se.h<=Be.y||Be.y+Be.h<=Se.y),Z=[S],me=0;for(;Z.length&&me++<120;){let Se=Z.shift();for(let Be of M)P(Se,Be)&&(Be.y=(Se.y||0)+(Se.h||8),Z.push(Be))}wt(h)}let ke=R(JSON.parse(JSON.stringify(dt))),ar=R(!1),gr=R(!1),Pt=R(!0),kt=R("mkt"),_t=R(""),We=R(""),ct=R(""),Lt=0;function ht(h,S){S&&(We.value=h+":"+S.id,ct.value=S.name||"",Ct(()=>{let M=document.querySelector(".ws-tab-input");M&&(M.focus(),M.select())}))}function Rt(){We.value="",ct.value=""}function jt(h,S){if(We.value!==h+":"+S.id)return;let M=(ct.value||"").trim();We.value="",ct.value="",!(!M||M===S.name)&&(S.name=M,h==="dash"?Ut():Nr())}function Lr(h){let S=ke.value&&ke.value.workspaces||[];if(S.length<=1)return;let M=S.findIndex(Be=>Be.id===h);if(M<0)return;let P=S[M],Z=ke.value.activeWorkspace,me=S.filter(Be=>Be.id!==h);ke.value.workspaces=me,ke.value.activeWorkspace===h&&(ke.value.activeWorkspace=me[0].id),_t.value="",Ut();let Se=fr(P.name||"\u770B\u677F\u5DE5\u4F5C\u533A");nr({message:`\u770B\u677F\u5DE5\u4F5C\u533A\u300C${Se}\u300D\u5DF2\u88AB\u5220\u9664`,onUndo(){if(!ke.value)return;let Be=ke.value.workspaces||[];if(!Be.some(Ye=>Ye.id===P.id)){let Ye=Be.slice();Ye.splice(Math.min(M,Ye.length),0,P),ke.value.workspaces=Ye}ke.value.activeWorkspace=Z||P.id,Ut()}})}function tr(h){let S=Pe.value&&Pe.value.workspaces||[];if(S.length<=1)return;let M=S.findIndex(Be=>Be.id===h);if(M<0)return;let P=S[M],Z=Pe.value.activeWorkspace,me=S.filter(Be=>Be.id!==h);Pe.value.workspaces=me,Pe.value.activeWorkspace===h&&(Pe.value.activeWorkspace=me[0].id),ir.value="",Nr();let Se=fr(P.name||"\u884C\u60C5\u5DE5\u4F5C\u533A");nr({message:`\u884C\u60C5\u5DE5\u4F5C\u533A\u300C${Se}\u300D\u5DF2\u88AB\u5220\u9664`,onUndo(){if(!Pe.value)return;let Be=Pe.value.workspaces||[];if(!Be.some(Ye=>Ye.id===P.id)){let Ye=Be.slice();Ye.splice(Math.min(M,Ye.length),0,P),Pe.value.workspaces=Ye}Pe.value.activeWorkspace=Z||P.id,Nr()}})}function mr(h){let S=vr.value;if(!S||!Array.isArray(S.widgets))return;let M=S.widgets.find(Be=>Be.id===h);if(!M)return;let P=S.id,Z=JSON.parse(JSON.stringify(S.widgets));S.widgets=S.widgets.filter(Be=>Be.id!==h),_t.value===h&&(_t.value=""),wt(S),Ut();let me=gt(M.type),Se=fr(M.title||me&&me.title||M.type||"\u7EC4\u4EF6");nr({message:`\u7EC4\u4EF6\u300C${Se}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let Be=(ke.value&&ke.value.workspaces||[]).find(Ye=>Ye.id===P);Be&&(Be.widgets=Z,Ut())}})}function Mr(h){let S=or.value;if(!S||!Array.isArray(S.widgets))return;let M=S.widgets.find(Be=>Be.id===h);if(!M)return;let P=S.id,Z=JSON.parse(JSON.stringify(S.widgets));S.widgets=S.widgets.filter(Be=>Be.id!==h),ir.value===h&&(ir.value=""),wt(S),Nr();let me=mt[M.type],Se=fr(M.title||me&&me.title||M.type||"\u884C\u60C5\u7EC4\u4EF6");nr({message:`\u884C\u60C5\u7EC4\u4EF6\u300C${Se}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let Be=(Pe.value&&Pe.value.workspaces||[]).find(Ye=>Ye.id===P);Be&&(Be.widgets=Z,Nr())}})}let rr=V({get:()=>Number(ke.value&&ke.value.pulseWidth)||268,set:h=>{ke.value&&(ke.value.pulseWidth=Math.round(h))}}),Nt=V({get:()=>Number(ke.value&&ke.value.watchlistSplitWidth)||232,set:h=>{ke.value&&(ke.value.watchlistSplitWidth=Math.round(h))}}),vr=V(()=>{let h=ke.value&&ke.value.workspaces||[];return h.find(S=>S.id===ke.value.activeWorkspace)||h[0]||null}),Ur=V(()=>{let h=vr.value;return h&&Array.isArray(h.widgets)?h.widgets.filter(S=>S.enabled!==!1):[]}),pe=V(()=>{let h=vr.value,S=new Set((h&&h.widgets||[]).map(M=>M.type));return Object.values(ft).filter(M=>!S.has(M.type))}),Ge=V(()=>(t.cfg.api_connectors||[]).filter(h=>h.auth_type==="none"||h.api_key_set||h.api_secret_set).length);function gt(h){return ft[h]||null}function kr(h){let S=vr.value,M=ft[h];if(!S||!M)return;let P=(S.widgets||[]).reduce((Z,me)=>Math.max(Z,(Number(me.y)||0)+(Number(me.h)||8)),0);S.widgets=[...S.widgets||[],{id:"w_"+h+"_"+Date.now().toString(36),type:h,title:M.title,x:0,y:P,w:M.defaultW||12,h:M.defaultH||10,minW:M.minW||5,minH:M.minH||6,enabled:!0,config:{}}],Ut()}async function It(){try{let h=await be.get("/api/dashboard/layout");h&&h.ok&&h.layout&&Array.isArray(h.layout.workspaces)&&(ke.value=Vt(h.layout,dt,ft))}catch{}}async function Ut(){try{await be.post("/api/dashboard/layout",{layout:ke.value})}catch{}}function ur(){clearTimeout(Lt),Lt=setTimeout(Ut,280)}function br(){Ct(()=>{document.querySelectorAll(".ws-tab-strip .ws-tab.on").forEach(h=>{h&&h.offsetParent&&typeof h.scrollIntoView=="function"&&h.scrollIntoView({inline:"nearest",block:"nearest",behavior:"smooth"})})})}function zr(h){ke.value&&(t.dashMarketsMode.value=!1,_t.value="",ke.value.activeWorkspace=h,br(),Ut())}function fe(){ke.value&&(ke.value.locked=!ke.value.locked,Ut())}function Ae(){if(!ke.value)return;let h=(ke.value.workspaces||[]).length+1,S="ws_"+Date.now().toString(36),M={id:S,name:"\u5DE5\u4F5C\u533A "+h,widgets:[{id:"w_wl_"+S,type:"watchlist_slot",title:"\u81EA\u9009\u4E0E K \u7EBF",x:0,y:0,w:16,h:12,minW:8,minH:8,enabled:!0,config:{}},{id:"w_lw_"+S,type:"live_wire",title:"\u5B9E\u65F6\u5FEB\u8BAF",x:16,y:0,w:8,h:12,minW:7,minH:6,enabled:!0,config:{limit:24}}]};ke.value.workspaces.push(M),t.dashMarketsMode.value=!1,ke.value.activeWorkspace=S,_t.value="",Ut(),ne.success("\u5DF2\u65B0\u5EFA\u770B\u677F\u5DE5\u4F5C\u533A")}function et(){let h=vr.value;if(!h||!ke.value)return;let S="ws_"+Date.now().toString(36),M=JSON.parse(JSON.stringify(h));M.id=S,M.name=(h.name||"\u5DE5\u4F5C\u533A")+" \u526F\u672C",M.widgets=(M.widgets||[]).map((P,Z)=>({...P,id:P.id+"_"+Z+"_"+Date.now().toString(36)})),ke.value.workspaces.push(M),ke.value.activeWorkspace=S,_t.value="",Ut(),ne.success("\u5DF2\u590D\u5236\u5F53\u524D\u5DE5\u4F5C\u533A")}function Ht(){(ke.value&&ke.value.workspaces||[]).length<=1||Lr(ke.value.activeWorkspace)}function At(h,S){let M=vr.value;if(!M||!Array.isArray(M.widgets))return;let P=h+S;if(P<0||P>=M.widgets.length)return;let Z=M.widgets.slice(),[me]=Z.splice(h,1);Z.splice(P,0,me),M.widgets=Z,Ut()}async function _r(){try{let h=await be.post("/api/dashboard/layout",{reset:!0});h&&h.ok&&h.layout&&(ke.value=Vt(h.layout,dt,ft),_t.value="",ne.success("\u5DF2\u6062\u590D\u9ED8\u8BA4\u770B\u677F\u5E03\u5C40"))}catch(h){ne.error(String(h))}}let Pe=R(JSON.parse(JSON.stringify(yt))),Qt=R(!1),Gr=R(!1),ir=R(""),Br=0,Ar=V({get:()=>Number(Pe.value&&Pe.value.detailWidth)||380,set:h=>{Pe.value&&(Pe.value.detailWidth=Math.round(h))}}),Er=V({get:()=>Number(Pe.value&&Pe.value.detailChartHeight)||280,set:h=>{Pe.value&&(Pe.value.detailChartHeight=Math.round(h))}}),or=V(()=>{let h=Pe.value&&Pe.value.workspaces||[];return h.find(S=>S.id===Pe.value.activeWorkspace)||h[0]||null}),Kr=V(()=>{let h=or.value;return h&&Array.isArray(h.widgets)?h.widgets.filter(S=>S.enabled!==!1):[]}),_a=V(()=>{let h=or.value,S=new Set((h&&h.widgets||[]).map(M=>M.type));return Object.values(mt).filter(M=>!S.has(M.type))});function Pr(h){return mt[h]||null}function Wr(h){let S=h&&h.config&&h.config.panelId||String(h&&h.type||"").replace(/^panel_/,""),M=(t.marketOverview.panels||[]).find(Ye=>Ye.id===S),P=(M&&M.items||[]).slice(),Z=h&&h.config&&Array.isArray(h.config.extraSymbols)?h.config.extraSymbols:[];if(!Z.length)return P;let me=new Set(P.map(Ye=>Ye.secid)),Se=Object.fromEntries((t.marketOverview.watchlist||[]).map(Ye=>[Ye.secid,Ye])),Be={};for(let Ye of t.marketOverview.panels||[])for(let it of Ye.items||[])Be[it.secid]=it;for(let Ye of Z)!Ye||!Ye.secid||me.has(Ye.secid)||(me.add(Ye.secid),P.push(Se[Ye.secid]||Be[Ye.secid]||{secid:Ye.secid,symbol:Ye.symbol||Ye.secid,name:Ye.name||Ye.secid}));return P}function Zt(h){return h==="movers_gainers"?t.marketMovers.gainers||[]:h==="movers_losers"?t.marketMovers.losers||[]:t.marketMovers.active||[]}function Xr(h){let S=or.value,M=mt[h];if(!S||!M)return;let P=(S.widgets||[]).reduce((Z,me)=>Math.max(Z,(Number(me.y)||0)+(Number(me.h)||8)),0);S.widgets=[...S.widgets||[],{id:"mw_"+h+"_"+Date.now().toString(36),type:h,title:M.title,x:0,y:P,w:M.defaultW||8,h:M.defaultH||10,minW:M.minW||5,minH:M.minH||6,enabled:!0,config:M.panelId?{panelId:M.panelId}:{}}],h==="sector_heatmap"&&t.loadMarketSectors(!1),h.startsWith("movers_")&&t.loadMarketMovers(!1),h==="kline_main"&&!t.mktKlineData.value&&t.loadMarketKline(t.mktSelectedSecid.value,!1),Nr(),br()}async function Ke(){try{let h=await be.get("/api/market/layout");h&&h.ok&&h.layout&&Array.isArray(h.layout.workspaces)&&(Pe.value=Vt(h.layout,yt,mt))}catch{}}async function Nr(){try{await be.post("/api/market/layout",{layout:Pe.value})}catch{}}function sr(){clearTimeout(Br),Br=setTimeout(Nr,280)}function qa(h){if(!Pe.value||!(Pe.value.workspaces||[]).some(P=>P.id===h))return;t.dashMarketsMode.value=!0,r.value=!0,_t.value="",ir.value="",Pe.value.activeWorkspace=h,t.activateTabData("markets");let M=or.value;M&&Array.isArray(M.widgets)&&(M.widgets.some(P=>P.type==="sector_heatmap"&&P.enabled!==!1)&&t.loadMarketSectors(!1),M.widgets.some(P=>P.type==="macro_curve"&&P.enabled!==!1)&&t.loadMacroData(!1),M.widgets.some(P=>P.type==="geo_odds"&&P.enabled!==!1)&&t.loadGeoData(!1),M.widgets.some(P=>P.type==="live_wire"&&P.enabled!==!1)&&!t.newsItems.value.length&&t.loadNewsItems(!0),M.widgets.some(P=>String(P.type).startsWith("movers_")&&P.enabled!==!1)&&t.loadMarketMovers(!1),M.widgets.some(P=>P.type==="kline_main"&&P.enabled!==!1)&&!t.mktKlineData.value&&t.loadMarketKline(t.mktSelectedSecid.value,!1)),Nr(),br()}function $a(){Pe.value&&(Pe.value.locked=!Pe.value.locked,Nr(),br())}function Jr(){if(!Pe.value)return;let h=(Pe.value.workspaces||[]).length+1,S="mws_"+Date.now().toString(36),M={id:S,name:"\u884C\u60C5\u533A "+h,widgets:[{id:"mw_kl_"+S,type:"kline_main",title:"K \u7EBF\u4E3B\u56FE",x:0,y:0,w:16,h:13,minW:8,minH:8,enabled:!0,config:{}},{id:"mw_wl_"+S,type:"watchlist",title:"\u81EA\u9009\u6807\u7684",x:16,y:0,w:8,h:13,minW:5,minH:6,enabled:!0,config:{}}]};Pe.value.workspaces.push(M),t.dashMarketsMode.value=!0,Pe.value.activeWorkspace=S,ir.value="",t.mktKlineData.value||t.loadMarketKline(t.mktSelectedSecid.value,!1),Nr(),ne.success("\u5DF2\u65B0\u5EFA\u884C\u60C5\u5DE5\u4F5C\u533A")}function yn(){let h=or.value;if(!h||!Pe.value)return;let S="mws_"+Date.now().toString(36),M=JSON.parse(JSON.stringify(h));M.id=S,M.name=(h.name||"\u884C\u60C5\u533A")+" \u526F\u672C",M.widgets=(M.widgets||[]).map((P,Z)=>({...P,id:P.id+"_"+Z+"_"+Date.now().toString(36)})),Pe.value.workspaces.push(M),Pe.value.activeWorkspace=S,ir.value="",Nr(),ne.success("\u5DF2\u590D\u5236\u5F53\u524D\u884C\u60C5\u5DE5\u4F5C\u533A")}function Wa(){(Pe.value&&Pe.value.workspaces||[]).length<=1||tr(Pe.value.activeWorkspace)}async function sa(){try{let h=await be.post("/api/market/layout",{reset:!0});h&&h.ok&&h.layout&&(Pe.value=Vt(h.layout,yt,mt),ir.value="",ne.success("\u5DF2\u6062\u590D\u9ED8\u8BA4\u884C\u60C5\u5E03\u5C40"))}catch(h){ne.error(String(h))}}let Ot=R([]),Na=R(!1),Ia=R("dashboard"),La={"\u81EA\u9009\u4E0E K \u7EBF":"\u81EA\u9009 K \u7EBF",\u8DE8\u5E02\u573A\u80CC\u79BB\u96F7\u8FBE:"\u80CC\u79BB\u96F7\u8FBE",\u98CE\u683C\u8F6E\u52A8\u96F7\u8FBE:"\u98CE\u683C\u8F6E\u52A8",A\u80A1\u677F\u5757\u8D44\u91D1\u70ED\u529B:"\u677F\u5757\u70ED\u529B\u56FE","A \u80A1\u884C\u4E1A\u677F\u5757\u70ED\u529B\u56FE":"\u677F\u5757\u70ED\u529B\u56FE",\u7F8E\u503A\u6536\u76CA\u7387\u4E0E\u6C47\u7387:"\u7F8E\u503A\u6C47\u7387",\u5168\u7403\u5B8F\u89C2\u9884\u6D4B\u5E02\u573A\u8D54\u7387:"\u9884\u6D4B\u8D54\u7387","Polymarket \u9884\u6D4B\u8D54\u7387":"\u9884\u6D4B\u8D54\u7387",\u5730\u7F18\u4E8B\u4EF6\u4E0E\u5B9E\u4F53\u8109\u7EDC:"\u5730\u7F18\u5B9E\u4F53","\u5168\u7403\u6001\u52BF \xB7 \u56E0\u679C\u4F20\u5BFC":"\u5730\u7F18\u5B9E\u4F53",\u65B0\u95FB\u70ED\u70B9\u4E0E\u4E8B\u4EF6\u8109\u51B2:"\u50AC\u5316\u5FEB\u8BAF","\u4E13\u4E1A K \u7EBF \xB7 \u6307\u6807\u5DE5\u4F5C\u53F0":"\u4E13\u4E1A K \u7EBF",\u5168\u7403\u54BD\u5589\u70B9\u822A\u8FD0\u76D1\u63A7:"\u822A\u8FD0\u54BD\u5589","\u5468\u671F\u8F6E\u52A8 \xB7 \u7F8E\u6797\u65F6\u949F":"\u7F8E\u6797\u65F6\u949F",\u8DE8\u8D44\u4EA7\u76F8\u5173\u6027\u77E9\u9635:"\u76F8\u5173\u6027\u77E9\u9635",\u7EC4\u5408\u98CE\u9669\u4E0E\u56DE\u64A4\u8BCA\u65AD:"\u98CE\u9669\u56DE\u64A4",\u5168\u5E02\u573A\u6DA8\u8DCC\u5E7F\u5EA6:"\u5E02\u573A\u5E7F\u5EA6",\u5168\u7403\u5927\u5B97\u5546\u54C1\u770B\u677F:"\u5927\u5B97\u5546\u54C1","AI \u6570\u636E\u6E90\u72B6\u6001":"\u6570\u636E\u6E90","\u4E3B\u56FE K \u7EBF":"\u4E3B\u56FE K \u7EBF",\u677F\u5757\u70ED\u529B:"\u884C\u4E1A\u70ED\u529B\u4E0E\u5E7F\u5EA6",\u677F\u5757\u70ED\u529B\u56FE:"\u884C\u4E1A\u70ED\u529B\u4E0E\u5E7F\u5EA6",\u5168\u7403\u884C\u4E1A\u4E0E\u56FD\u5BB6\u70ED\u529B\u56FE:"\u884C\u4E1A\u70ED\u529B\u4E0E\u5E7F\u5EA6",\u6807\u7684\u4F30\u503C\u4E0E\u8D22\u52A1\u5FEB\u7167:"\u6807\u7684\u8BE6\u60C5",\u5168\u7403\u5B8F\u89C2\u4E0E\u8D22\u62A5\u65E5\u5386:"\u5B8F\u89C2\u4E0E\u8D22\u62A5\u65E5\u5386",\u591A\u5E01\u79CD\u6301\u4ED3\u4E0E\u655E\u53E3:"\u6301\u4ED3\u8BE6\u60C5"},ja=new Set(["sector_heatmap","security_fundamentals","econ_calendar","portfolio_monitor"]);function jr(h){return!!(h&&ja.has(h.type))}function dr(h){if(!h)return"";let S=String(h.title||"").trim();if(La[S])return La[S];if(h.type==="custom_echarts"&&h.config&&h.config.widget_id){let M=(Ot.value||[]).find(P=>P&&P.id===h.config.widget_id);if(M&&M.title&&S.length>14&&(S.includes("\uFF1A")||S.includes(":")))return M.title}if(S.length>14&&(S.includes("\uFF1A")||S.includes(":"))){let M=S.split(/[：:]/)[0].trim();if(M.length>=2&&M.length<=12)return M}return S}async function Ir(){try{let h=await be.get("/api/widgets");h&&h.ok&&Array.isArray(h.items)&&(Ot.value=h.items)}catch{}}function ba(){if(typeof document>"u")return;let h=t.cfg.ui_theme==="dark"?"#131924":"#ffffff";document.querySelectorAll(".ft-panel-head[data-wtype]").forEach(M=>{let P=M.getAttribute("data-wtype");if(!P||P==="custom_echarts")return;let Z=M.parentElement;if(!Z||!Z.offsetParent)return;let me=Z.querySelector("canvas");if(me&&me.width>40&&me.height>40){try{let Be=me.toDataURL("image/png");Be&&Be.length>800&&Ls(P,Be)}catch{}return}let Se=Z.querySelector("svg[viewBox]");Se&&Se.clientWidth>60&&Se.clientHeight>40&&jc(Se,h).then(Be=>{Be&&Ls(P,Be)})})}function Da(h){Nn("dashboard"),ba(),Ia.value=h||(t.tab.value==="markets"?"markets":"dashboard"),t.ensureMarketBoot(),Ir(),Na.value=!0}function ya(h,S){let M=h==="markets",P=M?or.value:vr.value;if(!P)return null;let Z=(P.widgets||[]).reduce((Se,Be)=>Math.max(Se,(Number(Be.y)||0)+(Number(Be.h)||8)),0),me={id:(M?"mw_":"w_")+S.type+"_"+Date.now().toString(36),type:S.type,title:S.title,x:0,y:Z,w:S.defaultW||12,h:S.defaultH||10,minW:S.minW||6,minH:S.minH||6,enabled:!0,config:S.config||{}};return P.widgets=[...P.widgets||[],me],M?Nr():Ut(),me}function dn(h){if(!h)return;let S=Ia.value,M=S==="markets"?mt[h.type]:ft[h.type];ya(S,{type:h.type,title:h.title,defaultW:h.defaultW,defaultH:h.defaultH,minW:h.minW,minH:h.minH,config:M&&M.panelId?{panelId:M.panelId}:{}}),(h.type==="sector_heatmap"||h.type==="market_breadth")&&t.loadMarketSectors(!1),(h.type==="macro_curve"||h.type==="rate_spread_watch")&&t.loadMacroData(!1),(h.type==="geo_odds"||h.type==="chokepoint_watch"||h.type==="commodity_dashboard")&&t.loadGeoData(!1),(h.type==="live_wire"||h.type==="intel_catalyst")&&!t.newsItems.value.length&&t.loadNewsItems(!0),(String(h.type).startsWith("movers_")||h.type==="market_breadth")&&t.loadMarketMovers(!1),h.type==="kline_main"&&!t.mktKlineData.value&&t.loadMarketKline(t.mktSelectedSecid.value,!1),Na.value=!1,ne.success(`\u5DF2\u6DFB\u52A0\u300C${h.title}\u300D\u5230\u5F53\u524D\u5DE5\u4F5C\u533A`)}function la(h,S,M){if(!S||!M||typeof M!="object")return;let P=h==="markets"?or.value:vr.value;if(!P||!Array.isArray(P.widgets))return;let Z=P.widgets.find(me=>me.id===S);Z&&(Z.config={...Z.config||{},...M},h==="markets"?sr():ur())}let Qa=R(!1),Kt=R("dashboard"),pr=R(""),Yr=R(null),ca=V(()=>{if(Kt.value==="chat"){let S=Yr.value;return S?S.mode==="echarts"?{id:"chat_"+(S.id||S.savedWidgetId||"vis"),type:"custom_echarts",title:S.title||"AI \u56FE\u8868",config:{customWidgetId:S.savedWidgetId||"",description:S.description||"",option:S.option,code:S.code||"",params:S.params||{},refreshPolicy:S.refreshPolicy||S.refresh_policy||(S.code?"daily":"manual"),lastRunAt:Number(S.lastRunAt||S.last_run_at||0),fitMode:S.fitMode||"auto"}}:{id:"chat_"+(S.id||"cite"),type:S.widget_type||"pro_kline",title:S.title||S.widget_type||"\u5B9E\u65F6\u6A21\u5757",config:S.config||{}}:null}if(!pr.value)return null;let h=Kt.value==="markets"?or.value:vr.value;return(h&&Array.isArray(h.widgets)?h.widgets.find(S=>S.id===pr.value):null)||null});function H(h,S){!S||!S.id||(Yr.value=null,Kt.value=h||"dashboard",pr.value=S.id,Qa.value=!0)}function J({visual:h}){Nn("dashboard"),!(!h||h.mode==="topic_board")&&(Kt.value="chat",pr.value="",Yr.value=h,Qa.value=!0)}function ve(h,S,M){if(!h)return;let P=[...ke.value&&ke.value.workspaces||[],...Pe.value&&Pe.value.workspaces||[]],Z=!1,me=!1,Se=new Set(ke.value&&ke.value.workspaces||[]);for(let Be of P)for(let Ye of Be.widgets||[])Ye&&Ye.config&&Ye.config.customWidgetId===h&&(S!==void 0&&(Ye.title=S),M&&typeof M=="object"&&(Ye.config={...Ye.config,...M}),Se.has(Be)?Z=!0:me=!0);Z&&ur(),me&&sr();for(let Be of t.messages.value||[])for(let Ye of Be&&Be.visuals||[])Ye&&Ye.savedWidgetId===h&&(S!==void 0&&(Ye.title=S),M&&typeof M=="object"&&(M.option!==void 0&&(Ye.option=M.option),M.code!==void 0&&(Ye.code=M.code),M.params!==void 0&&(Ye.params=M.params),M.refreshPolicy!==void 0&&(Ye.refreshPolicy=M.refreshPolicy),M.lastRunAt!==void 0&&(Ye.lastRunAt=Number(M.lastRunAt)),M.fitMode!==void 0&&(Ye.fitMode=M.fitMode)))}function Ee(h){if(!h)return;if(Kt.value==="chat"){let P=Yr.value;if(!P)return;if(h.title!==void 0&&(P.title=h.title),h.config&&typeof h.config=="object"){if(P.mode==="echarts")h.config.option!==void 0&&(P.option=h.config.option),h.config.code!==void 0&&(P.code=h.config.code),h.config.params!==void 0&&(P.params=h.config.params),h.config.refreshPolicy!==void 0&&(P.refreshPolicy=h.config.refreshPolicy),h.config.lastRunAt!==void 0&&(P.lastRunAt=Number(h.config.lastRunAt)),h.config.fitMode!==void 0&&(P.fitMode=h.config.fitMode),P.savedWidgetId&&(ve(P.savedWidgetId,h.title,h.config),be.post("/api/widgets/save",{id:P.savedWidgetId,title:P.title||"AI \u56FE\u8868\u6A21\u5757",description:P.description||"",category:P.category||"ai",renderer:"echarts",spec:Rr(P)}).then(()=>Ir()).catch(()=>{}));else if(P.config={...P.config||{},...h.config},P.pinnedBoardWidgetId){let Z=ke.value&&ke.value.workspaces||[];for(let me of Z){let Se=(me.widgets||[]).find(Be=>Be.id===P.pinnedBoardWidgetId);Se&&(h.title!==void 0&&(Se.title=h.title),Se.config={...Se.config||{},...h.config},ur())}}}else h.title!==void 0&&P.savedWidgetId&&ve(P.savedWidgetId,h.title,null);t.saveChat();return}let S=ca.value;if(!S)return;h.title!==void 0&&(S.title=h.title),h.config&&typeof h.config=="object"&&(S.config={...S.config||{},...h.config});let M=S.config&&S.config.customWidgetId;M&&ve(M,h.title,h.config),Kt.value==="markets"?sr():ur()}async function je(h){if(!h)return;let S=h.type==="custom_echarts",M=h.config||{},P={option:M.option||{}};M.code&&(P.code=M.code,P.params=M.params||{},P.refreshPolicy=M.refreshPolicy||"daily",M.lastRunAt&&(P.lastRunAt=Number(M.lastRunAt)));try{let Z=await be.post("/api/widgets/save",{title:h.title||"\u81EA\u5B9A\u4E49\u6A21\u5757",description:M.description||"\u4ECE\u5F53\u524D\u5DE5\u4F5C\u533A\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u5757\u914D\u7F6E",category:"custom",renderer:S?"echarts":h.type,spec:S?P:{widgetType:h.type,config:{...M}},defaultW:h.w||12,defaultH:h.h||10});Z&&Z.ok&&(Kt.value==="chat"&&Yr.value&&Z.item&&Z.item.id&&(Yr.value.savedWidgetId=Z.item.id,t.saveChat()),await Ir(),ne.success(`\u5DF2\u5C06\u300C${h.title}\u300D\u5B58\u5165\u6A21\u5757\u5E93`))}catch(Z){ne.error(String(Z))}}function St(h){if(!h)return;let S=h.renderer==="echarts",M=S?"custom_echarts":h.spec&&h.spec.widgetType||h.renderer||"pro_kline",P=S?{customWidgetId:h.id,description:h.description||"",option:h.spec&&h.spec.option,...h.spec&&h.spec.code?{code:h.spec.code,params:h.spec.params||{},refreshPolicy:h.spec.refreshPolicy||"daily",lastRunAt:h.spec.lastRunAt||0}:{}}:{...h.spec&&h.spec.config||{},customWidgetId:h.id};ya(Ia.value,{type:M,title:h.title,defaultW:h.defaultW||12,defaultH:h.defaultH||10,minW:S?4:5,minH:S?5:6,config:P}),Na.value=!1,ne.success(`\u5DF2\u6DFB\u52A0\u300C${h.title}\u300D\u5230\u5F53\u524D\u5DE5\u4F5C\u533A`)}async function lr({payload:h,alsoAdd:S}){try{let M=await be.post("/api/widgets/save",h);M&&M.ok&&M.item&&(await Ir(),S?St(M.item):ne.success(`\u5DF2\u4FDD\u5B58\u300C${M.item.title}\u300D\u5230\u6A21\u5757\u5E93`))}catch(M){ne.error(String(M))}}async function Hr(h){let S=Ot.value.findIndex(Z=>Z.id===h);if(S<0)return;let M=Ot.value[S];Ot.value=Ot.value.filter(Z=>Z.id!==h);let P=fr(M.title||M.name||"\u81EA\u5B9A\u4E49\u6A21\u5757");nr({message:`\u6A21\u5757\u300C${P}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){if(Ot.value.some(me=>me.id===M.id))return;let Z=Ot.value.slice();Z.splice(Math.min(S,Z.length),0,M),Ot.value=Z},async onCommit({flush:Z}){let me=await mn("/api/widgets/delete",{id:h},Z);if(!Z&&me&&!me.ok){if(!Ot.value.some(Se=>Se.id===M.id)){let Se=Ot.value.slice();Se.splice(Math.min(S,Se.length),0,M),Ot.value=Se}ne.error(me.error||"\u79FB\u9664\u6A21\u5757\u5931\u8D25")}}})}async function ra({id:h,thumbnail:S}){let M=Ot.value.find(P=>P.id===h);if(!(!M||!S)){M.thumbnail=S;try{await be.post("/api/widgets/save",{...M,thumbnail:S})}catch{}}}function Rr(h){let S={option:h.option};return h&&h.code&&(S.code=h.code,S.params=h.params||{},S.refreshPolicy=h.refreshPolicy||h.refresh_policy||"daily",(h.lastRunAt||h.last_run_at)&&(S.lastRunAt=Number(h.lastRunAt||h.last_run_at))),S}async function Ca({visual:h,thumbnail:S}){if(h)try{let M=await be.post("/api/widgets/save",{id:h.savedWidgetId||"",title:h.title||"AI \u56FE\u8868\u6A21\u5757",description:h.description||"\u7531 AI \u95EE\u7B54\u751F\u6210\u7684\u4EA4\u4E92\u5F0F\u53EF\u89C6\u5316\u6A21\u5757",category:h.category||"ai",renderer:h.mode==="cite_widget"?h.widget_type:"echarts",spec:h.mode==="cite_widget"?{widgetType:h.widget_type,config:h.config||{}}:Rr(h),thumbnail:S||"",defaultW:12,defaultH:10});M&&M.ok&&M.item&&(h.savedWidgetId=M.item.id,await Ir(),t.saveChat(),ne.success(`\u5DF2\u5B58\u5165\u6A21\u5757\u5E93\uFF1A\u300C${M.item.title}\u300D`))}catch(M){ne.error(String(M))}}async function X({visual:h,id:S}){let M=S||h&&h.savedWidgetId||"";if(h&&(h.savedWidgetId=""),!M){ne.info("\u5DF2\u53D6\u6D88\u6536\u85CF");return}try{await be.post("/api/widgets/delete",{id:M}),await Ir(),t.saveChat(),ne.info("\u5DF2\u4ECE\u6A21\u5757\u5E93\u53D6\u6D88\u6536\u85CF")}catch(P){ne.error(String(P))}}async function yr({visual:h,thumbnail:S}){if(!h)return;let M=h.savedWidgetId||"";if(h.mode==="echarts"){let P=Rr(h);try{let me=await be.post("/api/widgets/save",{id:M,title:h.title||"AI \u56FE\u8868\u6A21\u5757",description:h.description||"\u7531 AI \u95EE\u7B54\u751F\u6210\u7684\u4EA4\u4E92\u5F0F\u53EF\u89C6\u5316\u6A21\u5757",category:h.category||"ai",renderer:"echarts",spec:P,thumbnail:S||"",defaultW:12,defaultH:10});me&&me.ok&&me.item&&(M=me.item.id,h.savedWidgetId=M,await Ir())}catch{}let Z=ya("dashboard",{type:"custom_echarts",title:h.title||"AI \u56FE\u8868",defaultW:12,defaultH:10,minW:4,minH:5,config:{customWidgetId:M,description:h.description||"",option:h.option,...P.code?{code:P.code,params:P.params||{},refreshPolicy:P.refreshPolicy||"daily",lastRunAt:P.lastRunAt||0}:{}}});h.pinned=!0,Z&&Z.id&&(h.pinnedBoardWidgetId=Z.id)}else if(h.mode==="cite_widget"){let P=Fc[h.widget_type]||{},Z=ya("dashboard",{type:h.widget_type,title:h.title||P.title||h.widget_type,defaultW:P.defaultW||12,defaultH:P.defaultH||10,config:h.config||{}});h.pinned=!0,Z&&Z.id&&(h.pinnedBoardWidgetId=Z.id)}t.saveChat(),ne.success("\u5DF2\u9489\u9009\u5230\u5F53\u524D\u770B\u677F\u5DE5\u4F5C\u533A")}function aa({visual:h}){if(!h)return;let S=ke.value&&ke.value.workspaces||[],M=0,P=h.pinnedBoardWidgetId||"",Z=h.savedWidgetId||"";for(let me of S){if(!Array.isArray(me.widgets))continue;let Se=me.widgets.length;me.widgets=me.widgets.filter(Be=>!(!Be||P&&Be.id===P||h.mode==="echarts"&&Z&&Be.config&&Be.config.customWidgetId===Z||!P&&h.mode==="cite_widget"&&Be.type===h.widget_type&&Be.title===h.title)),M+=Se-me.widgets.length}h.pinned=!1,h.pinnedBoardWidgetId="",M>0&&Ut(),t.saveChat(),ne.info("\u5DF2\u53D6\u6D88\u6DFB\u52A0\u5230\u770B\u677F")}async function Cr(h){if(!(!h||!Array.isArray(h.board_widgets)))try{let S=await be.post("/api/widgets/topic_board",{workspace_name:h.workspace_name||h.title||"AI \u4E13\u9898\u770B\u677F",board_widgets:h.board_widgets});S&&S.ok&&S.layout&&(ke.value=Vt(S.layout,dt,ft),await Ir(),t.ensureMarketBoot(),t.tab.value="dashboard",ne.success(`\u5DF2\u521B\u5EFA\u4E13\u9898\u5DE5\u4F5C\u533A\u300C${h.workspace_name||h.title}\u300D`))}catch(S){ne.error(String(S))}}function Qr(h){if(!h||!h.id)return;let S=h.id,M=h.spec&&typeof h.spec=="object"?h.spec:{},P=Ot.value.findIndex(me=>me.id===S);if(P>=0){let me=Ot.value.slice();me[P]=h,Ot.value=me}else Ot.value=[h,...Ot.value];let Z=ke.value&&ke.value.workspaces||[];for(let me of Z)for(let Se of me.widgets||[])if(Se&&Se.config&&Se.config.customWidgetId===S){h.title&&(Se.title=h.title);let Be={...Se.config};M.option&&(Be.option=M.option),M.code!==void 0&&(Be.code=M.code),M.params&&(Be.params=M.params),M.refreshPolicy&&(Be.refreshPolicy=M.refreshPolicy),M.lastRunAt&&(Be.lastRunAt=Number(M.lastRunAt)),Be.lastError=M.lastError||"",Se.config=Be}for(let me of t.messages.value||[])for(let Se of me&&me.visuals||[])Se&&Se.savedWidgetId===S&&(h.title&&(Se.title=h.title),M.option&&(Se.option=M.option),M.code!==void 0&&(Se.code=M.code),M.params&&(Se.params=M.params),M.refreshPolicy&&(Se.refreshPolicy=M.refreshPolicy),M.lastRunAt&&(Se.lastRunAt=Number(M.lastRunAt)))}async function wa({visual:h,thumbnail:S}){if(!h)return;let M=h.savedWidgetId||"";if(!M&&h.mode==="echarts")try{let me=await be.post("/api/widgets/save",{title:h.title||"AI \u56FE\u8868\u6A21\u5757",description:h.description||"\u7531 AI \u95EE\u7B54\u751F\u6210\u7684\u4EA4\u4E92\u5F0F\u53EF\u89C6\u5316\u6A21\u5757",category:h.category||"ai",renderer:"echarts",spec:Rr(h),thumbnail:S||"",defaultW:12,defaultH:10});me&&me.ok&&me.item&&(M=me.item.id,h.savedWidgetId=M,await Ir())}catch{}let P=h.title||"\u5F53\u524D\u56FE\u8868",Z=M?`(widget_id: ${M})`:"";t.question.value=`\u8BF7\u539F\u5730\u6539\u9020\u6A21\u5757\u300C${P}\u300D${Z}\uFF1A`,t.tab.value="ask",Ct(()=>{let me=document.querySelector(".composer textarea, textarea.composer-input, .chat-input textarea");me&&typeof me.focus=="function"&&me.focus()})}function Ta({visual:h,item:S}){S&&S.id&&Qr(S)}function Zr(h){t.question.value=h||"",t.tab.value="ask",Ct(()=>{let S=document.querySelector(".composer textarea, textarea.composer-input, .chat-input textarea");S&&typeof S.focus=="function"&&S.focus()})}function Fa(h){t.tab.value="settings",t.settingsSection.value="api",h&&(t.settingsApiId.value=h)}let nn=V(()=>{let h=t.marketSectors&&t.marketSectors.value||[];if(!h.length)return null;let S=0,M=0,P=0;for(let me=0;me<h.length;me++){let Se=Number(h[me]&&h[me].pct)||0;Se>0?S++:Se<0&&M++,P+=Se}let Z=P/h.length;return{up:S,down:M,avg:Z,avgTxt:`${Z>=0?"+":""}${Z.toFixed(2)}%`}});function An(h){if(!h||h.type!=="custom_echarts")return null;let S=h.config||{},M=S.option;if((!M||!M._card)&&S.customWidgetId){let it=(Ot.value||[]).find(ua=>ua.id===S.customWidgetId);it&&it.spec&&it.spec.option&&(M=it.spec.option)}let P=M&&typeof M=="object"&&M._card&&typeof M._card=="object"?M._card:null;if(!P)return null;let Z=P.kpi!=null?String(P.kpi).trim():"",me=P.delta!=null?String(P.delta).trim():"",Se=P.note!=null?String(P.note).trim():"";if(!Z&&!me&&!Se)return null;let Be=me.startsWith("+")||P.trend==="up",Ye=me.startsWith("-")||P.trend==="down";return{kpi:Z,delta:me,note:Se,isUp:Be,isDown:Ye}}function wn(h){return["5m","15m","60m","1d","1w","1M"].map(S=>({key:S,label:S==="1M"?"\u6708\u7EBF (1M)":S.toUpperCase(),active:h===S}))}function $n(h){let S=h&&h.config||{},M=S.showMa!==!1,P=!!S.showBoll,Z=S.showVol!==!1,me=S.showMarkers!==!1;return[{key:"showMa",label:`${M?"\u2713 ":"\u3000 "}\u5747\u7EBF (MA)`,active:M},{key:"showBoll",label:`${P?"\u2713 ":"\u3000 "}\u5E03\u6797\u5E26 (BOLL)`,active:P},{key:"showVol",label:`${Z?"\u2713 ":"\u3000 "}\u6210\u4EA4\u91CF (VOL)`,active:Z},{key:"showMarkers",label:`${me?"\u2713 ":"\u3000 "}\u4E8B\u4EF6\u6807\u8BB0`,active:me}]}function x(h,S,M){if(!S||!M)return;let P=S.config||{};M==="showMa"?la(h,S.id,{showMa:P.showMa===!1}):M==="showBoll"?la(h,S.id,{showBoll:!P.showBoll}):M==="showVol"?la(h,S.id,{showVol:P.showVol===!1}):M==="showMarkers"&&la(h,S.id,{showMarkers:P.showMarkers===!1})}function B(h){let S=t.liveWireLang?t.liveWireLang(h):"all",M=h&&h.config&&h.config.sentiment||"all",P=[{id:"all",l:"\u5168\u90E8\u8BED\u79CD"},{id:"zh",l:"\u4EC5\u4E2D\u6587"},{id:"en",l:"\u4EC5\u82F1\u6587"},{id:"ru",l:"\u4EC5\u4FC4\u6587"},{id:"ja",l:"\u4EC5\u65E5\u6587"}],Z=[{id:"all",l:"\u5168\u90E8\u60C5\u7EEA"},{id:"bullish",l:"\u4EC5\u5229\u591A"},{id:"bearish",l:"\u4EC5\u5229\u7A7A"}];return[...P.map(me=>({key:"lang:"+me.id,label:`${S===me.id?"\u2713 ":"\u3000 "}${me.l}`,active:S===me.id})),{type:"divider"},...Z.map(me=>({key:"sent:"+me.id,label:`${M===me.id?"\u2713 ":"\u3000 "}${me.l}`,active:M===me.id}))]}function G(h,S,M){!S||!M||(M.startsWith("lang:")&&t.setLiveWireLang?t.setLiveWireLang(h,S,M.slice(5)):M.startsWith("sent:")&&la(h,S.id,{sentiment:M.slice(5)}))}function se(h){let S=t.liveWireLang?t.liveWireLang(h):"all",M=h&&h.config&&h.config.sentiment||"all",P=[];if(S&&S!=="all"){let Z={zh:"\u4E2D",en:"\u82F1",ru:"\u4FC4",ja:"\u65E5"};P.push(Z[S]||S.toUpperCase())}return M==="bullish"?P.push("\u5229\u591A"):M==="bearish"&&P.push("\u5229\u7A7A"),P.length?P.join("\xB7"):"\u7B5B\u9009"}let Q=[{id:"watchlist",label:"\u81EA\u9009\u5217\u8868"},{id:"indices",label:"\u5168\u7403\u80A1\u6307"},{id:"us_hk",label:"\u7F8E\u6E2F\u6838\u5FC3"},{id:"forex",label:"G10 \u5916\u6C47"},{id:"commodities",label:"\u5927\u5B97\u5546\u54C1"},{id:"etf_bonds",label:"\u503A\u4E0E ETF"},{id:"crypto",label:"\u52A0\u5BC6\u8D44\u4EA7"},{id:"cn_logistics",label:"A \u80A1\u6838\u5FC3"},{type:"divider"},{id:"movers_gainers",label:"\u5F02\u52A8 \xB7 \u9886\u6DA8"},{id:"movers_losers",label:"\u5F02\u52A8 \xB7 \u9886\u8DCC"},{id:"movers_active",label:"\u5F02\u52A8 \xB7 \u6D3B\u8DC3"}];function Qe(h){let S=h&&h.config&&h.config.board||"indices";return Q.map(M=>M.type==="divider"?{type:"divider"}:{key:M.id,label:`${S===M.id?"\u2713 ":"\u3000 "}${M.label}`,active:S===M.id})}function Fe(h){let S=h&&h.config&&h.config.board||"indices",M=Q.find(P=>P.id===S);return M&&M.label||"\u5168\u7403\u80A1\u6307"}function qt(h){let S=h&&h.config&&h.config.board||"indices";return S==="watchlist"?t.marketOverview&&t.marketOverview.watchlist||[]:S==="movers_gainers"||S==="movers_losers"||S==="movers_active"?Zt(S):Wr({type:"panel_"+S,config:{panelId:S}})}function vt(h){let S=h&&h.config&&h.config.group||(h&&h.config&&h.config.secids?"custom":"global_idx");return[...Rs.map(M=>({key:M.id,label:`${S===M.id?"\u2713 ":"\u3000 "}${M.label}`,active:S===M.id})),{type:"divider"},{key:"custom",label:`${S==="custom"?"\u2713 ":"\u3000 "}\u81EA\u5B9A\u4E49\u6807\u7684`,active:S==="custom"}]}function cr(h){let S=h&&h.config&&h.config.group||(h&&h.config&&h.config.secids?"custom":"global_idx");if(S==="custom")return"\u81EA\u5B9A\u4E49";let M=Rs.find(P=>P.id===S);return M&&M.label||"\u5168\u7403\u6307\u6570"}function Sa(h){let S=h&&h.config&&h.config.preset||"gold_oil";return[...Os.map(M=>({key:M.id,label:`${S===M.id?"\u2713 ":"\u3000 "}${M.label}`,active:S===M.id})),{type:"divider"},{key:"custom",label:`${S==="custom"?"\u2713 ":"\u3000 "}\u81EA\u5B9A\u4E49\u6BD4\u4EF7`,active:S==="custom"}]}function Va(h){let S=h&&h.config&&h.config.preset||"gold_oil";if(S==="custom")return"\u81EA\u5B9A\u4E49";let M=Os.find(P=>P.id===S);return M&&M.label||"\u91D1\u6CB9\u6BD4"}function Cn(h){let S=h&&h.config&&h.config.calFilter||"macro",M=t.econCalendar&&t.econCalendar.events||[],P=Math.floor(Date.now()/1e3)-7200,Z=M.filter(Se=>Se?S==="earnings"?Se.category==="earnings":S==="high"?Se.impact==="high"&&Se.category!=="earnings":S==="cb"?Se.category==="central_bank":Se.category!=="earnings":!1),me=Z.filter(Se=>(Se.ts||0)>=P);return(me.length?me:Z).slice(0,36)}let Ii=V(()=>{let h=Math.floor((y.value||Date.now())/1e3),M=(t.econCalendar&&t.econCalendar.events||[]).find(Z=>Z&&Z.impact==="high"&&(Z.ts||0)>h);if(!M)return"";let P=M.ts-h;return P<3600?`${M.country} \xB7 ${Math.max(1,Math.round(P/60))}m`:P<86400?`${M.country} \xB7 ${Math.floor(P/3600)}h${Math.floor(P%3600/60)}m`:`${M.country} \xB7 ${Math.floor(P/86400)}d`});function Tn(h){if(!h)return"-";let S=new Date(h*1e3),M=String(S.getMonth()+1).padStart(2,"0"),P=String(S.getDate()).padStart(2,"0"),Z=String(S.getHours()).padStart(2,"0"),me=String(S.getMinutes()).padStart(2,"0");return`${M}-${P} ${Z}:${me}`}function Ma(h){let S=Number(h);return!Number.isFinite(S)||S<=0?"-":S>=1e12?(S/1e12).toFixed(2)+"T":S>=1e9?(S/1e9).toFixed(1)+"B":S>=1e6?(S/1e6).toFixed(1)+"M":S.toLocaleString()}function on(h){if(!h||h.price==null||h.week52_low==null||h.week52_high==null)return null;let S=Number(h.week52_low),M=Number(h.week52_high),P=Number(h.price);return!Number.isFinite(S)||!Number.isFinite(M)||M<=S?null:Math.max(0,Math.min(100,Math.round((P-S)/(M-S)*100)))}function Wn(h,S){if(!S)return[];let M=[],P=S.type||"",Z=h==="markets"?!!(Pe.value&&Pe.value.locked):!!(ke.value&&ke.value.locked),me=P==="watchlist_slot"||P==="sector_heatmap"||P==="macro_curve"||P==="geo_odds"||P==="desk_note"||P==="entity_pulse"||P.startsWith("movers_")||P==="global_market_board"||P==="econ_calendar"||P==="vol_credit_regime"||P==="security_fundamentals"||P==="portfolio_monitor",Se=P==="watchlist_slot"||P==="kline_main"||P==="macro_curve"||P==="geo_odds"||P==="desk_note"||P==="style_factor"||P==="custom_echarts"||P==="rebased_compare"||P==="formula_spread"||P==="vol_credit_regime"||P==="econ_calendar"||P==="security_fundamentals"||P==="portfolio_monitor";return me&&M.push({key:"refresh",label:"\u5237\u65B0\u6570\u636E"}),Se&&M.push({key:"ai",label:P==="portfolio_monitor"?"AI \u6301\u4ED3\u538B\u529B\u6D4B\u8BD5":"AI \u7814\u5224"}),P==="watchlist_slot"&&M.push({key:"open_markets",label:"\u8FDB\u5165\u884C\u60C5\u9875"}),P==="live_wire"&&M.push({key:"open_news",label:"\u6253\u5F00\u5FEB\u8BAF\u6D41"}),P==="connector_hub"?M.push({key:"connectors",label:"\u8FDE\u63A5\u5668\u8BBE\u7F6E"}):M.push({key:"config",label:"\u6A21\u5757\u8BBE\u7F6E"}),Z||(M.length&&M.push({type:"divider"}),M.push({key:"remove",label:"\u79FB\u9664\u6A21\u5757",danger:!0})),M}function ai(h,S,M){let P=h&&h.key;if(!P||!M)return;let Z=M.type||"";if(P==="refresh")Z==="watchlist_slot"?t.refreshPanel("wl_"+M.id,()=>t.refreshDashWatchlistPanel(M),{successText:"\u5DF2\u5237\u65B0"}):Z==="sector_heatmap"?t.refreshPanel(S==="markets"?"mkt_sector_heatmap":"sector_heatmap",()=>t.loadMarketSectors(!0),{successText:"\u5DF2\u5237\u65B0"}):Z==="macro_curve"?t.refreshPanel(S==="markets"?"mkt_macro_curve":"macro_curve",()=>t.loadMacroData(!0),{successText:"\u5DF2\u5237\u65B0"}):Z==="geo_odds"?t.refreshPanel(S==="markets"?"mkt_geo_odds":"geo_odds",()=>t.loadGeoData(!0),{successText:"\u5DF2\u5237\u65B0"}):Z==="desk_note"?t.loadNewsBrief(!0):Z==="entity_pulse"?t.refreshEntityPulse():Z==="global_market_board"?(t.loadMarketOverview(!0),t.loadMarketMovers(!0)):Z==="econ_calendar"?t.loadEconCalendar(!0):Z==="vol_credit_regime"?t.loadVolRegime(!0):Z==="security_fundamentals"?t.loadSecFundamentals(t.secFundamentalsSecid.value,!0):Z==="portfolio_monitor"?t.loadPortfolio():Z.startsWith("movers_")&&t.refreshPanel(Z,()=>t.loadMarketMovers(!0),{successText:"\u5DF2\u5237\u65B0"});else if(P==="ai")if(Z==="watchlist_slot")t.askAiAboutSymbol(t.getDashKlineData(M)||t.getDashWlSelected(M));else if(Z==="kline_main")t.askAiAboutSymbol(t.getMktKlineData(M)||{secid:M.config&&M.config.secid||t.mktSelectedSecid.value,name:M.config&&M.config.secidName||t.mktSelectedName.value});else if(Z==="macro_curve")t.askAiMacro();else if(Z==="geo_odds")t.askAiGeo();else if(Z==="desk_note")Zr("\u8BF7\u57FA\u4E8E\u6700\u65B0 24 \u5C0F\u65F6\u5168\u7403\u60C5\u62A5\u7B80\u62A5\uFF0C\u63D0\u70BC\u4ECA\u65E5\u6700\u6838\u5FC3\u7684 3 \u6761\u4EA4\u6613\u4E3B\u7EBF\u4E0E\u6F5C\u5728\u9ED1\u5929\u9E45\u98CE\u63A7\u70B9");else if(Z==="vol_credit_regime")Zr(`\u8BF7\u57FA\u4E8E\u5F53\u524D\u5168\u7403\u6CE2\u52A8\u7387\u4E0E\u4FE1\u7528\u4F53\u5236\uFF08\u8BC4\u5206 ${t.volRegime.regime_score} \xB7 ${t.volRegime.regime_label}\uFF0CVIX/MOVE/HY OAS/DXY/SOFR\uFF09\uFF0C\u7814\u5224\u5F53\u524D\u8DE8\u8D44\u4EA7\u98CE\u9669\u504F\u597D\u4E0E\u9632\u5FA1/\u8FDB\u653B\u914D\u7F6E\u5EFA\u8BAE`);else if(Z==="econ_calendar")Zr("\u8BF7\u68B3\u7406\u672A\u6765\u4E00\u5468\u5168\u7403\u6700\u91CD\u78C5\u7684\u5B8F\u89C2\u6570\u636E\u4E0E\u592E\u884C\u8BAE\u606F\u65E5\u7A0B\uFF08CPI/\u975E\u519C/FOMC/ECB/BoJ\uFF09\uFF0C\u7ED9\u51FA\u5E02\u573A\u4E00\u81F4\u9884\u671F\u4E0E\u8D85\u9884\u671F\u60C5\u666F\u4E0B\u7684\u8D44\u4EA7\u4EA4\u6613\u8DEF\u5F84");else if(Z==="security_fundamentals"){let me=t.secFundamentals&&t.secFundamentals.value;Zr(`\u8BF7\u5BF9\u300C${me&&(me.name||me.symbol)||"\u5F53\u524D\u6807\u7684"}\u300D\u505A\u673A\u6784\u7EA7\u57FA\u672C\u9762\u4E0E\u4F30\u503C\u62C6\u89E3\uFF08PE/PB/EV-EBITDA/ROE/\u8425\u6536\u589E\u901F\u4E0E\u6F5C\u5728\u50AC\u5316\u5242\uFF09`)}else Z==="portfolio_monitor"?t.askAiPortfolioStressTest():Z==="style_factor"?Zr("\u8BF7\u7ED3\u5408\u5F53\u524D\u5E02\u573A\u98CE\u683C\u8F6E\u52A8\uFF085\u65E5/20\u65E5/60\u65E5\u9886\u8DD1\u4E0E\u843D\u540E\u98CE\u683C\uFF09\u5206\u6790\u98CE\u683C\u5207\u6362\u8D8B\u52BF\u4E0E\u914D\u7F6E\u5EFA\u8BAE"):Z==="rebased_compare"?Zr(`\u8BF7\u57FA\u4E8E\u8DE8\u8D44\u4EA7\u6536\u76CA\u5BF9\u6BD4\u300C${cr(M)}\u300D\uFF08\u8FD1 ${M.config&&M.config.rebasedLimit||90} \u65E5\uFF09\uFF0C\u5206\u6790\u5F53\u524D\u8D44\u4EA7\u5F3A\u5F31\u5206\u5316\u9A71\u52A8\u4E0E\u540E\u7EED\u8F6E\u52A8\u4FE1\u53F7`):Z==="formula_spread"?Zr(`\u8BF7\u57FA\u4E8E\u6BD4\u4EF7\u4E0E\u4EF7\u5DEE\u6307\u6807\u300C${Va(M)}\u300D\u7684\u5386\u53F2\u5206\u4F4D\u4E0E Z-Score \u504F\u79BB\uFF0C\u5206\u6790\u80CC\u540E\u5B8F\u89C2\u542B\u4E49\u4E0E\u5747\u503C\u56DE\u5F52\u4EA4\u6613\u673A\u4F1A`):Z==="custom_echarts"&&Zr(`\u8BF7\u57FA\u4E8E\u56FE\u8868\u300C${dr(M)}\u300D\u505A\u6DF1\u5EA6\u62C6\u89E3\u4E0E\u540E\u7EED\u7B56\u7565\u63A8\u6F14`);else P==="open_markets"?t.openDashboardMarketsPage():P==="open_news"?t.tab.value="news":P==="connectors"?Fa(""):P==="config"?H(S,M):P==="remove"&&(S==="markets"?Mr(M.id):mr(M.id))}return Object.assign(t,{globalBoardMenuItems:Qe,globalBoardTabLabel:Fe,globalBoardItems:qt,rebasedGroupMenuItems:vt,rebasedGroupLabel:cr,formulaPresetMenuItems:Sa,formulaPresetLabel:Va,econCalendarFiltered:Cn,nextHighImpactCountdown:Ii,fmtCalTime:Tn,fmtMcap:Ma,week52PosPct:on,sectorBreadthMeta:nn,getCustomCardMeta:An,klineIntervalMenuItems:wn,klineIndicatorMenuItems:$n,onToggleKlineIndicator:x,liveWireFilterItems:B,onLiveWireFilter:G,liveWireFilterLabel:se,widgetHeadMenuItems:Wn,onWidgetHeadMenu:ai,marketsAlive:r,toggleTheme:ee,loadCustomWidgets:Ir,loadDashboardLayout:It,applyWidgetUpdateInPlace:Qr,customWidgets:Ot,activeWorkspaceObj:vr,displayWidgetTitle:dr,isSelfHostedWidget:jr,onUpdateWidgetConfig:la,activeDashboardWidgets:Ur,newsAlive:a,dashboardAlive:e,loadMarketLayout:Ke,backtestAlive:n,onThemeSelect:Ie,onLanguageSelect:Ue,terminalClock:xe,localTzLabel:p,marketHours:te,dashboardLayout:ke,dashCustomizeOpen:ar,dashCompact:gr,dashPulseOpen:Pt,dashTickerMode:kt,dashMaximizedId:_t,dashPulseWidth:rr,dashWatchlistWidth:Nt,editingWsKey:We,editingWsName:ct,startWsRename:ht,commitWsRename:jt,cancelWsRename:Rt,deleteDashboardWorkspaceById:Lr,deleteMarketWorkspaceById:tr,removeDashboardWidget:mr,removeMarketWidget:Mr,missingDashboardWidgets:pe,readyConnectorCount:Ge,widgetMeta:gt,addDashboardWidget:kr,saveDashboardLayout:Ut,saveDashboardLayoutDebounced:ur,switchDashboardWorkspace:zr,toggleDashboardLock:fe,createDashboardWorkspace:Ae,duplicateDashboardWorkspace:et,deleteDashboardWorkspace:Ht,compactWorkspaceWidgets:wt,resolveWidgetOverlap:xt,moveDashboardWidget:At,resetDashboardLayout:_r,jumpToConnectorSettings:Fa,marketLayout:Pe,mktCustomizeOpen:Qt,mktCompact:Gr,mktMaximizedId:ir,mktDetailWidth:Ar,mktDetailChartHeight:Er,activeMarketWorkspaceObj:or,activeMarketWidgets:Kr,missingMarketWidgets:_a,mktWidgetMeta:Pr,marketPanelItems:Wr,marketMoverItems:Zt,addMarketWidget:Xr,saveMarketLayout:Nr,saveMarketLayoutDebounced:sr,switchMarketWorkspace:qa,toggleMarketLock:$a,createMarketWorkspace:Jr,duplicateMarketWorkspace:yn,deleteMarketWorkspace:Wa,resetMarketLayout:sa,widgetGalleryOpen:Na,widgetGalleryScope:Ia,isQuantWidgetType:bt,openWidgetGallery:Da,onAddBuiltinFromGallery:dn,onAddCustomFromGallery:St,widgetCfgOpen:Qa,widgetCfgScope:Kt,widgetCfgTarget:ca,openWidgetConfig:H,onPatchWidgetFromDrawer:Ee,onSaveWidgetAsCustom:je,onSaveCustomFromStudio:lr,onDeleteCustomWidget:Hr,onUpdateCustomThumb:ra,onSaveVisualToLibrary:Ca,onUnsaveVisualFromLibrary:X,onPinVisualToDashboard:yr,onUnpinVisualFromDashboard:aa,onOpenVisualSettings:J,onCreateTopicBoard:Cr,onAskAiFromWidget:Zr,onEditVisualWithAi:wa,onChatVisualUpdated:Ta})}function Tp(t){let e=st({enabled:!1,fetching:!1,translating:!1,embedding:!1,feeds_total:0,feeds_enabled:0,feeds_error:0,items_total:0,raw_items_total:0,dedup_saved:0,pending_l1:0,starred:0,unread:0,clusters_total:0,entities_total:0,embedded_total:0,net_tone:0,breaking:[],by_lang:{},by_category:[],by_sentiment:{}}),r=R([]),a=R([]),n=ki([]),o=R(0),l=R(!1),p=R(!1),g=R(!1),v=R(!1),_=R(!1),z=R(null),y=R(!1),D=R("bilingual"),I=R("keyword"),L=R("keyword"),U=R(!0),j=R(0),we=V(()=>{let H=e.breaking||[];return H.length?H[j.value%H.length]||H[0]:null});function de(){let H=e.breaking||[];H.length>1&&(j.value=(j.value+1)%H.length)}let xe=st({lang:"all",category:"all",sentiment:"all",starred:!1,unread:!1,hours:0,entity:"",q:""}),te=st({name:"",url:"",category:"\u7EFC\u5408",lang:"auto"}),Oe=st({term:"",zh:"",note:""}),E=R(null),$=R([]),ee=ki({nodes:[],edges:[],countries:[],events:[],assets:[]}),Ie=R(168),Ue=R(null),ze=R(0),bt=R(!1),$e=R(null),ft=R(!1),dt=st({}),mt=st({}),yt=st({}),Vt={};function wt(H){let J=H instanceof Date?H:new Date,ve=String(J.getHours()).padStart(2,"0"),Ee=String(J.getMinutes()).padStart(2,"0"),je=String(J.getSeconds()).padStart(2,"0");return`${ve}:${Ee}:${je}`}async function xt(H,J,ve={}){if(dt[H])return;dt[H]=!0,mt[H]=!1;let Ee=Date.now();try{let je=await J(),St=Date.now()-Ee;if(St<420&&await new Promise(lr=>setTimeout(lr,420-St)),yt[H]=wt(new Date),mt[H]=!0,Vt[H]&&clearTimeout(Vt[H]),Vt[H]=setTimeout(()=>{mt[H]=!1},1800),!ve.silent){let lr=typeof ve.successText=="function"?ve.successText(je):ve.successText;lr&&ne.success({content:lr,key:"panel-ref-"+H,duration:2})}}catch(je){ne.error({content:(ve.errorPrefix||"\u5237\u65B0\u5931\u8D25\uFF1A")+(je&&je.message||String(je)),key:"panel-ref-"+H,duration:3})}finally{dt[H]=!1}}let ke=V(()=>{let H=1;for(let J of $.value||[]){let ve=Number(J.mentions)||0;ve>H&&(H=ve)}return H}),ar={loc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 0 0 18M12 3a13.5 13.5 0 0 1 0 18"/></svg>',org:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3"/></svg>',per:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',asset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/></svg>',other:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9 12 2"/></svg>'};function gr(H){let J=String(H||"ORG").toUpperCase();return J==="LOC"||J==="GPE"||J==="GEO"?{cls:"loc",label:"\u5730\u533A",title:`\u5730\u533A / \u56FD\u5BB6 (${J})`,icon:ar.loc}:J==="ORG"?{cls:"org",label:"\u673A\u6784",title:"\u7EC4\u7EC7 / \u673A\u6784 (ORG)",icon:ar.org}:J==="PER"||J==="PERSON"?{cls:"per",label:"\u4EBA\u7269",title:"\u5173\u952E\u4EBA\u7269 (PER)",icon:ar.per}:J==="ASSET"||J==="COMMODITY"||J==="TICKER"||J==="EQUITY"?{cls:"asset",label:"\u8D44\u4EA7",title:`\u8D44\u4EA7 / \u5927\u5B97 (${J})`,icon:ar.asset}:{cls:"",label:J.slice(0,4),title:J,icon:ar.other}}let Pt=R(""),kt=R(null),_t=R(!1),We=R(!1),ct=R(!1),Lt=R("float"),ht=st({x:-1,y:68}),Rt=R({}),jt=R([]),Lr=V(()=>Object.keys(Rt.value).filter(H=>Rt.value[H]).length),tr=V(()=>({left:ht.x+"px",top:ht.y+"px"})),mr=V(()=>{let H=new Set;for(let J of r.value)J.category&&H.add(J.category);for(let J of e.by_category||[])J.category&&H.add(J.category);return Array.from(H)}),Mr=V(()=>!t.cfg.news_llm_provider_id||!t.cfg.news_llm_model?"":t.cfg.news_llm_provider_id+"::"+t.cfg.news_llm_model),rr=V(()=>{let H=Number(e.net_tone)||0,J=Math.max(0,Math.min(100,Math.round(50+H*50))),Ee=(J/100*282.74).toFixed(1),je="\u4E2D\u6027",St="#f59e0b";return J>=60?(je="\u504F\u591A",St="#10b981"):J<=40&&(je="\u504F\u7A7A",St="#ef4444"),{score:J,label:je,color:St,dash:`${Ee} 300`}}),Nt=V(()=>{let H=Math.max(1,Number(e.items_total)||0),J=Math.round((Number(e.embedded_total)||0)/H*100),ve=Math.round((H-(Number(e.pending_l1)||0))/H*100);return[{label:"\u4E2D\u6587\u60C5\u62A5",pct:gt("zh"),val:gt("zh")+"%",color:"#3b82f6"},{label:"\u82F1\u6587\u60C5\u62A5",pct:gt("en"),val:gt("en")+"%",color:"#10b981"},{label:"\u4FC4\u6587\u60C5\u62A5",pct:gt("ru"),val:gt("ru")+"%",color:"#f59e0b"},{label:"L1 \u8BD1\u6587\u8986\u76D6",pct:Math.min(100,ve),val:ve+"%",color:"#8b5cf6"},{label:"\u5411\u91CF\u5316\u8986\u76D6",pct:Math.min(100,J),val:J+"%",color:"#06b6d4"}]}),vr=V(()=>{let H=e.by_sentiment||{},J=Number(H.bullish||0),ve=Number(H.neutral||0),Ee=Number(H.bearish||0),je=Math.max(1,J+ve+Ee);return{bullish:Math.round(J/je*100),neutral:Math.round(ve/je*100),bearish:Math.round(Ee/je*100)}}),Ur=V(()=>{let H=ee.value&&ee.value.nodes||[],J=ee.value&&ee.value.edges||[],ve=H.slice(0,14);if(!ve.length)return{nodes:[],edges:[]};let Ee=160,je=66,St=new Map,lr=ve.map((ra,Rr)=>{let Ca=Rr/ve.length*Math.PI*2-Math.PI/2,X=Rr===0?0:Rr%2===0?102:66,yr=Rr===0?0:Rr%2===0?40:28,aa=Math.round(Ee+Math.cos(Ca)*X),Cr=Math.round(je+Math.sin(Ca)*yr),Qr=Math.max(5,Math.min(11,5+Math.sqrt(Number(ra.mentions)||1)*1.6)),wa=Number(ra.net_sentiment)||0,Ta=wa>.1?"#10b981":wa<-.1?"#ef4444":"#3b82f6",Zr={...ra,x:aa,y:Cr,r:Qr,color:Ta};return St.set(ra.id,Zr),Zr}),Hr=J.map(ra=>{let Rr=St.get(ra.source),Ca=St.get(ra.target);return!Rr||!Ca?null:{x1:Rr.x,y1:Rr.y,x2:Ca.x,y2:Ca.y,weight:ra.weight}}).filter(Boolean);return{nodes:lr,edges:Hr}});function pe(H){if(!H){t.cfg.news_llm_provider_id="",t.cfg.news_llm_model="";return}let J=String(H).split("::");J.length===2&&(t.cfg.news_llm_provider_id=J[0],t.cfg.news_llm_model=J[1])}function Ge(H){return{bullish:"\u5229\u591A",bearish:"\u5229\u7A7A",neutral:"\u4E2D\u6027"}[H]||"\u4E2D\u6027"}function gt(H){let J=Number(e.items_total)||0;if(!J)return 0;let ve=Number(e.by_lang&&e.by_lang[H]||0);return Math.min(100,Math.round(ve/J*100))}function kr(H){let J=Number(H)||0;if(!J)return"";let ve=new Date(J*1e3),Ee=new Date,je=String(ve.getMonth()+1).padStart(2,"0"),St=String(ve.getDate()).padStart(2,"0"),lr=String(ve.getHours()).padStart(2,"0"),Hr=String(ve.getMinutes()).padStart(2,"0");return ve.getFullYear()===Ee.getFullYear()&&ve.getMonth()===Ee.getMonth()&&ve.getDate()===Ee.getDate()?`${lr}:${Hr}`:`${je}-${St} ${lr}:${Hr}`}async function It(){try{let H=await be.get("/api/news/status");H&&H.ok&&Object.assign(e,H)}catch{}}async function Ut(){try{let H=await be.get("/api/news/feeds");H&&H.ok&&(r.value=H.feeds||[],a.value=H.default_glossary||[])}catch{}}async function ur(H,J){let ve=H??Ie.value;try{let Ee=await be.get(`/api/news/entities?hours=${encodeURIComponent(ve)}&limit=36`);if(Ee&&Ee.ok)$.value=Ee.entities||[],yt.entity_pulse=wt(new Date);else if(J)throw new Error(Ee&&Ee.error||"\u52A0\u8F7D\u5B9E\u4F53\u5217\u8868\u5931\u8D25")}catch(Ee){if(J)throw Ee}}async function br(H,J){let ve=H??Ie.value;try{let Ee=await be.get(`/api/news/graph?hours=${encodeURIComponent(ve)}&limit=36`);if(Ee&&Ee.ok)ee.value={nodes:Ee.nodes||[],edges:Ee.edges||[],countries:Ee.countries||[],events:Ee.events||[],assets:Ee.assets||[]},yt.entity_pulse=wt(new Date);else if(J)throw new Error(Ee&&Ee.error||"\u52A0\u8F7D\u5168\u7403\u6001\u52BF\u56FE\u8C31\u5931\u8D25")}catch(Ee){if(J)throw Ee}}async function zr(H){await xt("entity_pulse",async()=>(await Promise.all([ur(Ie.value,!0),br(Ie.value,!0)]),ze.value+=1,{total:($.value||[]).length,nodes:(ee.value&&ee.value.nodes||[]).length,edges:(ee.value&&ee.value.edges||[]).length}),{silent:!!H,successText:J=>J&&J.total?`\u5B9E\u4F53\u7F51\u7EDC\u5DF2\u5237\u65B0\uFF1A${J.total} \u4E2A\u5B9E\u4F53 \xB7 ${J.edges} \u6761\u5171\u73B0`:"\u5B9E\u4F53\u7F51\u7EDC\u5DF2\u5237\u65B0\uFF08\u5F53\u524D\u65F6\u95F4\u7A97\u6682\u65E0\u5B9E\u4F53\uFF09",errorPrefix:"\u5B9E\u4F53\u7F51\u7EDC\u5237\u65B0\u5931\u8D25\uFF1A"})}function fe(H){let J=Number(H)||168;if(Ie.value===J){zr(!1);return}Ie.value=J,zr(!0)}async function Ae(H){if(H){bt.value=!0,ft.value=!0;try{let J=await be.get("/api/news/entity?name="+encodeURIComponent(H)+"&hours="+encodeURIComponent(Ie.value||168));J&&J.ok?$e.value=J.profile:ne.warning(J&&J.error||"\u6682\u65E0\u8BE5\u5B9E\u4F53\u8BE6\u60C5")}catch(J){ne.error(String(J))}finally{ft.value=!1}}}function et(H){bt.value=!1,xe.entity=H||"",t.tab.value="news",Wr(!0)}function Ht(){let H=$e.value;if(!H)return;bt.value=!1;let J=so(H),ve=(H.co_entities||[]).slice(0,6).map(Ee=>so(Ee)).join(ln.value?", ":"\u3001");t.question.value=ln.value?`Use entity_brief and search_docs to analyze "${J}": combine 7-day multilingual wire coverage (${H.mentions} mentions, net tone ${H.net_sentiment}, co-mentioned: ${ve||"none"}) with local documents to identify opportunities and risks.`:`\u8BF7\u8C03\u7528 entity_brief \u4E0E search_docs \u5BF9\u5B9E\u4F53\u300C${H.canonical_name}\u300D\u8FDB\u884C\u6DF1\u5EA6\u7814\u5224\uFF1A\u7ED3\u5408\u8FD17\u5929\u591A\u8BED\u79CD\u5916\u90E8\u65B0\u95FB\u6001\u52BF\uFF08\u5F53\u524D\u5171\u63D0\u53CA ${H.mentions} \u6B21\uFF0C\u51C0\u60C5\u7EEA ${H.net_sentiment}\uFF0C\u5171\u73B0\u5B9E\u4F53\uFF1A${ve||"\u65E0"}\uFF09\u4EE5\u53CA\u672C\u5730\u6587\u4EF6\uFF0C\u5206\u6790\u6F5C\u5728\u673A\u9047\u4E0E\u98CE\u9669\u3002`,t.tab.value="ask"}let At=R(null),_r=R(!1),Pe=R(!1),Qt=R(0),Gr=R(680),ir=0,Br=31,Ar=16,Er=V(()=>Math.max(0,Math.floor(Qt.value/Br)-Ar)),or=V(()=>{let H=Er.value,J=Math.ceil((Gr.value||680)/Br)+Ar*2;return(n.value||[]).slice(H,H+J)});function Kr(H){let J=H&&H.target;J&&(ir||(ir=requestAnimationFrame(()=>{ir=0,Qt.value=J.scrollTop,J.clientHeight>0&&(Gr.value=J.clientHeight),J.scrollHeight-J.scrollTop-J.clientHeight<360&&Pr()})))}async function _a(H,J){let ve=!!J;if(ve){if(_r.value||l.value||!Pe.value||L.value==="hybrid")return;_r.value=!0}else l.value=!0,L.value="keyword",Qt.value=0,At.value&&(At.value.scrollTop=0);try{let Ee=ve?n.value.length:0,je=new URLSearchParams({lang:xe.lang||"all",category:xe.category||"all",sentiment:xe.sentiment||"all",starred:xe.starred?"1":"0",unread:xe.unread?"1":"0",hours:String(xe.hours||0),entity:(xe.entity||"").trim(),q:(xe.q||"").trim(),limit:"80",offset:String(Ee)}),St=await be.get("/api/news/items?"+je.toString());if(St&&St.ok){let lr=St.items||[];if(o.value=St.total||0,ve){let Hr=new Set(n.value.map(Rr=>Rr.id)),ra=lr.filter(Rr=>!Hr.has(Rr.id));ra.length&&(n.value=n.value.concat(ra)),Pe.value=lr.length>=80&&n.value.length<o.value}else n.value=lr,Pe.value=lr.length>=80&&lr.length<o.value}}catch{}finally{ve?_r.value=!1:l.value=!1}}function Pr(){return _a(!0,!0)}async function Wr(H){let J=(xe.q||"").trim();if(!J||I.value!=="semantic")return _a(H,!1);l.value=!0,Pe.value=!1,Qt.value=0,At.value&&(At.value.scrollTop=0);try{let ve=new URLSearchParams({q:J,lang:xe.lang||"all",category:xe.category||"all",hours:String(xe.hours||0),limit:"30"}),Ee=await be.get("/api/news/search?"+ve.toString());Ee&&Ee.ok&&(n.value=Ee.items||[],o.value=n.value.length,L.value=Ee.mode||"keyword")}catch(ve){ne.error(String(ve))}finally{l.value=!1}}async function Zt(){let H=await be.post("/api/news/mark_read",{});H&&H.ok&&(n.value.forEach(J=>{J.read=1}),e.unread=0,ne.success("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u8BFB"))}async function Xr(){v.value=!0;try{let H=await be.post("/api/news/embed",{limit:500});if(!H||!H.ok){ne.warning(H&&H.error||"\u5411\u91CF\u5316\u5931\u8D25");return}let J=H.semantic_deduped?`\uFF0C\u8DE8\u8BED\u79CD\u8BED\u4E49\u53BB\u91CD ${H.semantic_deduped} \u6761`:"";ne.success(`\u5DF2\u5B8C\u6210 ${H.embedded||0} \u6761\u4EE3\u8868\u7A3F\u5411\u91CF\u7D22\u5F15${J}`),It(),_a(!0)}catch(H){ne.error(String(H))}finally{v.value=!1}}async function Ke(){if(!_.value){_.value=!0;try{let H=await be.post("/api/news/reindex",{});if(!H||!H.ok){ne.warning(H&&H.error||"\u91CD\u5EFA\u7D22\u5F15\u5931\u8D25");return}ne.success(`\u91CD\u5EFA\u5B8C\u6210\uFF1A\u4EE3\u8868\u7A3F ${H.canonical_total||0} \u6761\uFF0C\u53BB\u91CD ${(H.l1_deduped||0)+(H.l2_deduped||0)} \u6761\uFF08\u8017\u65F6 ${H.elapsed_sec||0}s\uFF09`),It(),_a(!0)}catch(H){ne.error(String(H))}finally{_.value=!1}}}function Nr(){let H=t.activeWorkspaceObj.value;if(!H||!Array.isArray(H.widgets))return{workspace_name:"",dashboard_widgets:null};let J=H.widgets.filter(ve=>ve&&ve.enabled!==!1&&ve.type!=="desk_note"&&ve.type!=="connector_hub").map(ve=>{let Ee=ve.config&&typeof ve.config=="object"?ve.config:{},je={};for(let St of["secid","secidName","name","interval","preset","secid_a","secid_b","op","group","corrGroup","corrLimit","riskLimit","factor_pack","sensitivity","styleView","redline","redlineLabel","customWidgetId","widget_id","description"])Ee[St]!==void 0&&Ee[St]!==""&&(je[St]=Ee[St]);return{id:ve.id||"",type:ve.type||"",title:t.displayWidgetTitle(ve)||ve.title||"",enabled:!0,config:je}});return{workspace_name:H.name||"\u5F53\u524D\u770B\u677F",dashboard_widgets:J}}async function sr(H){_t.value=!0;try{let J=Nr(),ve=await be.post("/api/news/brief",{hours:24,force:!!H,workspace_name:J.workspace_name,dashboard_widgets:J.dashboard_widgets,lang:oo.lang});ve&&ve.ok?(Pt.value=ve.brief||"",kt.value={workspace_name:ve.workspace_name||J.workspace_name,included_modules:Array.isArray(ve.included_modules)?ve.included_modules:[]}):ne.error(ve&&ve.error||"\u7B80\u62A5\u751F\u6210\u5931\u8D25")}catch(J){ne.error(String(J))}finally{_t.value=!1}}function qa(){We.value=!0,Pt.value||sr(!1)}async function $a(H){if(!(!H||!H.id)){H.read=1,y.value=!0;try{let J=await be.get("/api/news/item/"+H.id);J&&J.ok&&J.item&&(z.value=J.item,It())}catch{z.value=H}finally{y.value=!1}}}async function Jr(H){p.value=!0;try{let J=await be.post("/api/news/fetch",{feed_id:H||"",translate:!!t.cfg.news_auto_translate});if(!J||!J.ok){ne.error(J&&J.error||"\u6293\u53D6\u5931\u8D25");return}J.busy?ne.info("\u540E\u53F0\u6B63\u5728\u6293\u53D6\u4E2D\uFF0C\u8BF7\u7A0D\u5019"):ne.success(`\u6293\u53D6\u5B8C\u6210\uFF1A\u65B0\u589E ${J.inserted||0} \u6761\uFF0C\u8BD1\u6587\u5904\u7406 ${J.translated||0} \u6761${J.errors?`\uFF08${J.errors} \u4E2A\u6E90\u5F02\u5E38\uFF09`:""}`),await Promise.all([It(),Ut(),_a(!0),ur(),br()])}catch(J){ne.error(String(J))}finally{p.value=!1}}async function yn(){g.value=!0;try{let H=await be.post("/api/news/translate_pending",{limit:24});if(!H||!H.ok){ne.error(H&&H.error||"\u7FFB\u8BD1\u5931\u8D25");return}ne.success(`\u5DF2\u5B8C\u6210 ${H.translated||0} \u6761\u5F85\u5904\u7406\u65B0\u95FB\u7FFB\u8BD1\u4E0E\u5B9E\u4F53\u62BD\u53D6`),await Promise.all([It(),_a(!0),ur(),br()]),z.value&&await $a(z.value)}catch(H){ne.error(String(H))}finally{g.value=!1}}async function Wa(H,J){y.value=!0;try{let ve=await be.post("/api/news/translate",{id:H,fetch_full:!!J,lang:oo.lang});if(!ve||!ve.ok){ne.error(ve&&ve.error||K("Full translation failed","\u6B63\u6587\u7CBE\u7FFB\u5931\u8D25"));return}if(ve.item){z.value=ve.item;let Ee=n.value.findIndex(je=>je.id===ve.item.id);Ee>=0&&Object.assign(n.value[Ee],ve.item)}ne.success(K("Full translation cached","\u5DF2\u5B8C\u6210\u6B63\u6587\u7CBE\u7FFB\u5E76\u7F13\u5B58")),It()}catch(ve){ne.error(String(ve))}finally{y.value=!1}}async function sa(H){if(!H||!H.id)return;let J=await be.post("/api/news/star",{id:H.id});if(J&&J.ok){H.starred=J.starred?1:0;let ve=n.value.find(Ee=>Ee.id===H.id);ve&&(ve.starred=H.starred),z.value&&z.value.id===H.id&&(z.value.starred=H.starred),It()}}async function Ot(){if(!(te.url||"").trim()){ne.warning("\u8BF7\u8F93\u5165 RSS \u6E90\u5730\u5740");return}let H=await be.post("/api/news/feeds/save",{...te,enabled:!0});if(!H||!H.ok){ne.error(H&&H.error||"\u6DFB\u52A0\u5931\u8D25");return}te.name="",te.url="",ne.success("\u5DF2\u6DFB\u52A0\u8BA2\u9605\u6E90"),await Promise.all([Ut(),It()])}async function Na(H,J){let ve=await be.post("/api/news/feeds/save",{...H,enabled:!!J});ve&&ve.ok&&ve.feed&&(Object.assign(H,ve.feed),It())}async function Ia(H){if(!H||!H.id)return;let J=(r.value||[]).findIndex(je=>je.id===H.id),ve=J>=0?r.value[J]:H;r.value=(r.value||[]).filter(je=>je.id!==H.id);let Ee=fr(ve.name||ve.url||"\u8BA2\u9605\u6E90");nr({message:`\u8BA2\u9605\u6E90\u300C${Ee}\u300D\u5DF2\u88AB\u5220\u9664`,onUndo(){let je=(r.value||[]).slice();je.some(St=>St.id===ve.id)||(je.splice(Math.min(J>=0?J:je.length,je.length),0,ve),r.value=je)},async onCommit({flush:je}){let St=await mn("/api/news/feeds/delete",{id:H.id},je);if(!je){if(!St||!St.ok){let lr=(r.value||[]).slice();lr.some(Hr=>Hr.id===ve.id)||(lr.splice(Math.min(J>=0?J:lr.length,lr.length),0,ve),r.value=lr),ne.error(St&&St.error||"\u5220\u9664\u8BA2\u9605\u6E90\u5931\u8D25");return}await Promise.all([Ut(),It()])}}})}async function La(){let H=await be.post("/api/news/feeds/import_presets",{});H&&H.ok&&(ne.success(`\u5DF2\u5BFC\u5165 ${H.added||0} \u4E2A\u4E2D/\u82F1/\u4FC4\u9884\u8BBE\u6E90\uFF08\u8DF3\u8FC7\u5DF2\u5B58\u5728 ${H.skipped||0} \u4E2A\uFF09`),await Promise.all([Ut(),It()]))}function ja(){E.value&&(E.value.value="",E.value.click())}async function jr(H){let J=H&&H.target&&H.target.files&&H.target.files[0];if(!J)return;let ve=await J.text(),Ee=await be.post("/api/news/feeds/import_opml",{xml:ve});if(!Ee||!Ee.ok){ne.error(Ee&&Ee.error||"OPML \u5BFC\u5165\u5931\u8D25");return}ne.success(`OPML \u89E3\u6790 ${Ee.total||0} \u4E2A\u6E90\uFF1A\u65B0\u589E ${Ee.added||0}\uFF0C\u8DF3\u8FC7 ${Ee.skipped||0}`),await Promise.all([Ut(),It()])}function dr(){window.open("/api/news/feeds/export_opml","_blank")}function Ir(){let H=new Set((t.cfg.news_glossary||[]).map(ve=>ve.term)),J=(t.cfg.news_glossary||[]).slice();for(let ve of a.value||[])H.has(ve.term)||(J.push({...ve}),H.add(ve.term));t.cfg.news_glossary=J,ne.success("\u5DF2\u5408\u5E76\u5E38\u7528\u4E2D/\u82F1/\u4FC4\u8D22\u7ECF\u53CA\u822A\u8FD0\u672F\u8BED")}function ba(){let H=(Oe.term||"").trim(),J=(Oe.zh||"").trim();if(!H||!J){ne.warning("\u8BF7\u586B\u5199\u5916\u6587\u539F\u6587\u4E0E\u6807\u51C6\u4E2D\u6587\u8BD1\u540D");return}t.cfg.news_glossary=[...t.cfg.news_glossary||[],{term:H,zh:J,note:(Oe.note||"").trim()}],Oe.term="",Oe.zh="",Oe.note=""}function Da(H){let J=(t.cfg.news_glossary||[]).slice();if(H<0||H>=J.length)return;let[ve]=J.splice(H,1);t.cfg.news_glossary=J;let Ee=fr(ve&&(ve.term||ve.zh)||"\u672F\u8BED");nr({message:`\u672F\u8BED\u300C${Ee}\u300D\u5DF2\u88AB\u79FB\u9664`,onUndo(){let je=(t.cfg.news_glossary||[]).slice();je.splice(Math.min(H,je.length),0,ve),t.cfg.news_glossary=je}})}function ya(){t.tab.value="settings",t.settingsSection.value="news"}async function dn(H){H&&(t.nativeBw?t.applyBrowserState(await t.nativeBw.newTab(H)):(await be.post("/api/browser/action",{action:"open",url:H,new_tab:!0}),t.applyBrowserState(await be.get("/api/browser/state"))),t.tab.value="browser")}function la(){ct.value=!ct.value,ct.value&&(Nn("news"),ht.x<0&&typeof window<"u"&&(ht.x=Math.max(16,window.innerWidth-396),ht.y=64),It(),_a(!0))}function Qa(H){if(!H||!H.id)return;let J={...Rt.value};J[H.id]?delete J[H.id]:J[H.id]=H,Rt.value=J}function Kt(H){let J=jt.value.findIndex(je=>je.id===H);if(J<0)return;let ve=jt.value[J];jt.value=jt.value.filter(je=>je.id!==H);let Ee=fr(di(ve)||ve.title||K("Cited wire","\u5F15\u7528\u5FEB\u8BAF"));nr({message:K(`Removed cited wire "${Ee}"`,`\u5F15\u7528\u5FEB\u8BAF\u300C${Ee}\u300D\u5DF2\u88AB\u79FB\u9664`),onUndo(){if(jt.value.some(St=>St.id===ve.id))return;let je=jt.value.slice();je.splice(Math.min(J,je.length),0,ve),jt.value=je}})}function pr(H){let J=Object.values(Rt.value).filter(Boolean);if(!J.length)return;let ve=new Set(jt.value.map(je=>je.id)),Ee=jt.value.slice();for(let je of J)ve.has(je.id)||Ee.push(je);jt.value=Ee,Rt.value={},H&&((t.question.value||"").trim()||(t.question.value="\u8BF7\u5BF9\u5F15\u7528\u7684\u591A\u8BED\u79CD\u65B0\u95FB\u8FDB\u884C\u6838\u5FC3\u4E8B\u5B9E\u63D0\u70BC\u3001\u4EA4\u53C9\u6BD4\u5BF9\u4E0E\u91D1\u878D/\u4E1A\u52A1\u5F71\u54CD\u7814\u5224\uFF1A"),t.send())}function Yr(H){let J=(H||[]).filter(Boolean);if(!J.length)return;let ve=new Set(jt.value.map(je=>je.id)),Ee=jt.value.slice();for(let je of J)ve.has(je.id)||Ee.push(je);jt.value=Ee,t.tab.value="ask"}function ca(H){let J=H.clientX,ve=H.clientY,Ee=ht.x,je=ht.y,St=Hr=>{ht.x=Math.max(8,Math.min(window.innerWidth-340,Ee+(Hr.clientX-J))),ht.y=Math.max(8,Math.min(window.innerHeight-160,je+(Hr.clientY-ve)))},lr=()=>{window.removeEventListener("pointermove",St),window.removeEventListener("pointerup",lr)};window.addEventListener("pointermove",St),window.addEventListener("pointerup",lr)}return Object.assign(t,{loadNewsFeeds:Ut,loadNewsStatus:It,citedNews:jt,openNewsInBrowser:dn,formatNewsTime:kr,newsLoading:l,newsSelectedItem:z,loadNewsItems:_a,loadNewsEntities:ur,loadEntityGraph:br,newsBriefText:Pt,briefModalOpen:We,loadNewsBrief:sr,newsItems:n,fetchNewsNow:Jr,selectNewsItem:$a,newsFilters:xe,runNewsSearch:Wr,newsStatus:e,newsFeeds:r,newsTotal:o,newsLoadingMore:_r,newsHasMore:Pe,newsFetching:p,newsTranslating:g,newsEmbedding:v,newsListEl:At,newsVirtStart:Er,newsVirtRows:or,onNewsListScroll:Kr,loadMoreNews:Pr,newsDetailLoading:y,newsViewMode:D,newsSearchMode:I,newsLastSearchMode:L,showBreakingBanner:U,breakingIdx:j,currentBreaking:we,nextBreaking:de,newsReindexing:_,reindexNewsAll:Ke,newsCategories:mr,newsEntities:$,entityGraph:ee,entityGraphLayout:Ur,entityPulseHours:Ie,entityHoverId:Ue,entityGraphRefreshTick:ze,entityMaxMentions:ke,entityTypeMeta:gr,entityDrawerOpen:bt,entityProfile:$e,entityLoading:ft,panelRefreshing:dt,panelJustRefreshed:mt,panelRefreshedAt:yt,refreshPanel:xt,refreshEntityPulse:zr,setEntityPulseHours:fe,sentimentGauge:rr,sentimentSignals:Nt,toneRatio:vr,newsBriefMeta:kt,newsBriefLoading:_t,newFeedForm:te,newGlossaryForm:Oe,opmlInput:E,newsModelSelectVal:Mr,onNewsModelPick:pe,sentimentLabel:Ge,langPct:gt,markAllNewsRead:Zt,embedNewsNow:Xr,openEntityDossier:Ae,filterNewsByEntity:et,askAiAboutEntity:Ht,openBriefModal:qa,translatePendingNews:yn,translateNewsFull:Wa,toggleNewsStar:sa,saveNewFeed:Ot,toggleFeedEnabled:Na,deleteNewsFeed:Ia,importPresetFeeds:La,triggerOpmlImport:ja,onOpmlFilePicked:jr,exportOpml:dr,loadDefaultGlossary:Ir,addGlossaryTerm:ba,removeGlossaryTerm:Da,openNewsSettings:ya,askNewsOpen:ct,askNewsMode:Lt,askNewsFloatStyle:tr,askNewsPicked:Rt,askNewsPickedCount:Lr,toggleAskNews:la,toggleAskNewsPick:Qa,removeCitedNews:Kt,citeSelectedNewsToAsk:pr,sendNewsToChat:Yr,onAskNewsDragStart:ca,newsBriefHtml:V(()=>t.renderAnswer(Pt.value,{sources:[],_noCite:!0}))})}function zp(t){let e=st({ribbon:[],panels:[],watchlist:[],stats:{}}),r=R(!1),a=ki([]),n=R(!1),o=R("cn"),l=st({source:"",is_live:!1,trade_date:"",quote_time:"",taxonomy:"",region:"cn"}),p=0,g=st({gainers:[],losers:[],active:[]}),v=st({treasury:{date:"",rates:[]},fx:{date:"",rates:{}},cbr:{date:"",items:{}},fred:[]}),_=st({events:[],chokepoints:[]}),z=st({events:[],source:"",updated_at:0,loading:!1}),y=st({regime_score:50,regime_label:"\u4E2D\u6027\u9707\u8361 (Neutral)",regime_label_en:"Neutral",regime_tone:"neutral",metrics:[],source:"",updated_at:0,loading:!1}),D=R(null),I=R(!1),L=R(""),U=R("USD"),j=st({base_currency:"USD",summary:{total_value:0,total_cost:0,total_pnl:0,total_pnl_pct:0,day_pnl:0,day_pnl_pct:0,count:0},positions:[],asset_exposure:[],currency_exposure:[],loading:!1,updated_at:0}),we=R(!1),de=st({id:"",secid:"",symbol:"",name:"",asset_class:"equity",currency:"USD",quantity:100,avg_cost:0,notes:""}),xe=st({connected:!1,openMarkets:[],lastSyncAt:0,topicTs:{}}),te=null,Oe=0,E=0,$=!1,ee=new Set;function Ie(x){return typeof x!="function"?()=>{}:(ee.add(x),()=>{ee.delete(x)})}function Ue(x,B){for(let G of ee)try{G(x,B)}catch{}}function ze(x){return x==="5m"||x==="15m"||x==="30m"||x==="60m"}let bt=st({});function $e(x){bt[x]=!bt[x]}let ft=st({ma:!0,vol:!0,markers:!0}),dt=R({secid:"1.000001",symbol:"000001.SH",name:"\u4E0A\u8BC1\u6307\u6570"}),mt=R("1d"),yt=R(null),Vt=R(!1),wt=R(!1),xt=st({}),ke=new Map,ar=new Map,gr=64,Pt=0,kt=0,_t=0,We=!1;function ct(x,B){return`${String(x||"").trim()}|${String(B||"1d").trim()}`}function Lt(x,B){let G=ct(x,B),se=ke.get(G);return se?(ke.delete(G),ke.set(G,se),se):null}function ht(x,B,G){if(!x||!G||!G.ok)return;let se=ct(x,B||G.interval||"1d");if(ke.delete(se),ke.set(se,{data:G,fetchedAt:Date.now()}),ke.size>gr){let Q=ke.keys().next().value;Q&&ke.delete(Q)}}function Rt(x,B){if(!x)return!1;let G=ze(B)?45e3:12e4;return Date.now()-x.fetchedAt<G&&!(x.data&&x.data._stale)}async function jt(x,B,G,se,Q,Qe=!0){let Fe=B||"1d",qt=ct(x,Fe);if(!Q&&ar.has(qt))return ar.get(qt);let vt=new URLSearchParams({secid:x,interval:Fe,limit:String(G||140),name:se||""});Q&&vt.set("force","1"),Qe||vt.set("include_news","0");let cr=be.get("/api/market/kline?"+vt.toString()).then(Sa=>(Sa&&Sa.ok&&ht(x,Fe,Sa),Sa)).finally(()=>{ar.get(qt)===cr&&ar.delete(qt)});return ar.set(qt,cr),cr}function Lr(x,B){if(!x||!x.secid)return;let G=B||(t.dashMarketsMode&&t.dashMarketsMode.value?Mr.value:mt.value)||"1d",se=Lt(x.secid,G);se&&Rt(se,G)||(clearTimeout(_t),_t=setTimeout(()=>{typeof document<"u"&&document.hidden||jt(x.secid,G,140,x.name||"",!1,!1).catch(()=>{})},140))}async function tr(x){if(We||!Array.isArray(x)||!x.length)return;We=!0;let B=mt.value||"1d",G=x.slice(0,5);for(let se=0;se<G.length&&!(typeof document<"u"&&document.hidden);se++){let Q=G[se];if(!Q||!Q.secid)continue;let Qe=Lt(Q.secid,B);if(!Qe||!Rt(Qe,B)){try{await jt(Q.secid,B,140,Q.name||"",!1,!1)}catch{}se<G.length-1&&await new Promise(Fe=>setTimeout(Fe,450))}}}let mr=R("panels"),Mr=R("1d"),rr=R(!0),Nt=R("1.000001"),vr=R("000001.SH"),Ur=R("\u4E0A\u8BC1\u6307\u6570"),pe=R(null),Ge=R(""),gt=R([]),kr=R(!1),It=R(!1),Ut=0,ur=!1;async function br(){It.value=!0;try{let x=await be.post("/api/market/test_proxy",{proxy:t.cfg.market_proxy||""});x&&x.ok?ne.success(`YahooFinance \u8FDE\u901A (${x.proxy}, NVDA=${x.price}, ${x.ms}ms)`):ne.error(`\u4EE3\u7406\u6D4B\u8BD5\u5931\u8D25 (${x&&x.proxy||"direct"}): ${x&&x.error||"\u672A\u77E5\u9519\u8BEF"}`)}catch(x){ne.error(String(x))}finally{It.value=!1}}function zr(x){if(x==null||x==="")return"-";let B=Number(x);return Number.isFinite(B)?Math.abs(B)>=1e3?B.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}):Math.abs(B)>=10?B.toFixed(2):B.toFixed(4).replace(/0+$/,"").replace(/\.$/,"")||"0":"-"}function fe(x){if(x==null||x==="")return"-";let B=Number(x);return Number.isFinite(B)?(B>=0?"+":"")+B.toFixed(2)+"%":"-"}function Ae(x){let B=Number(x);return!Number.isFinite(B)||B===0?"0":Math.abs(B)>=1e8?(B/1e8).toFixed(2)+"B":Math.abs(B)>=1e6?(B/1e6).toFixed(2)+"M":Math.abs(B)>=1e3?(B/1e3).toFixed(1)+"K":String(Math.round(B))}let et=V(()=>{let x=v.fx&&v.fx.rates||{},B=v.cbr&&v.cbr.items||{},G=[];x.CNY&&G.push({pair:"USD/CNY",val:Number(x.CNY).toFixed(4)}),B["CBR.USDRUB"]&&G.push({pair:"USD/RUB",val:B["CBR.USDRUB"].price}),B["CBR.CNYRUB"]&&G.push({pair:"CNY/RUB",val:B["CBR.CNYRUB"].price}),x.EUR&&G.push({pair:"EUR/USD",val:(1/Number(x.EUR)).toFixed(4)}),x.JPY&&G.push({pair:"USD/JPY",val:Number(x.JPY).toFixed(2)}),x.GBP&&G.push({pair:"GBP/USD",val:(1/Number(x.GBP)).toFixed(4)});for(let se of(v.fred||[]).slice(0,3))G.push({pair:se.label,val:se.value});return G.slice(0,6)}),Ht=V(()=>{let x=v.treasury&&v.treasury.rates||[];if(!x.length)return null;let B=Q=>{let Qe=x.find(Fe=>Q.test(String(Fe.label||"")+" "+String(Fe.tenor||"")));return Qe&&Qe.rate!=null?Number(Qe.rate):null},G=B(/10[\s-]?Year|10Y/i),se=B(/2[\s-]?Year|2Y/i);return G==null||se==null?null:{r10:G,r2:se,s10_2:Math.round((G-se)*100)}});function At(x){let B=Number(x);if(!Number.isFinite(B))return"-";let G=Math.abs(B);return G>=1e3?B.toFixed(1):G>=10?B.toFixed(2):B.toFixed(3).replace(/\.?0+$/,"")||"0"}let _r=V(()=>{let x=pe.value;if(!x||!x.indicators)return null;let B=x.indicators.rsi14||[],G=x.indicators.macd||[],se=B.length?Number(B[B.length-1].value):null,Q=G.length?G[G.length-1]:null,Qe=Q&&Number.isFinite(Number(Q.hist))?Number(Q.hist):null;return{rsi:se!=null&&Number.isFinite(se)?se.toFixed(1):"-",rsiNum:se,dif:Q?At(Q.dif):"-",dea:Q?At(Q.dea):"-",hist:Qe!=null?(Qe>=0?"+":"")+At(Qe):"-",histNum:Qe??0}});async function Pe(x){r.value=!0;try{let B=await be.get("/api/market/overview"+(x?"?force=1":""));B&&B.ok&&(e.ribbon=B.ribbon||[],e.panels=B.panels||[],e.watchlist=B.watchlist||[],e.stats=B.stats||{},e.watchlist.length&&!yt.value&&(dt.value=e.watchlist[0],Qt(!1)),e.watchlist.length>1&&!We&&setTimeout(()=>tr(e.watchlist),900))}catch{}finally{r.value=!1}}async function Qt(x){let B=dt.value;if(!B||!B.secid)return;let G=mt.value||"1d",se=++Pt,Q=x?null:Lt(B.secid,G);if(Q){if(yt.value=Q.data,Vt.value=!1,Rt(Q,G))return}else Vt.value=!0;try{let Qe=await jt(B.secid,G,120,B.name||"",!!x,!0);Qe&&Qe.ok&&se===Pt&&(yt.value=Qe)}catch{}finally{se===Pt&&(Vt.value=!1)}}async function Gr(x,B){let G=x||Nt.value;if(!G)return;let se=Mr.value||"1d",Q=++kt,Qe=B?null:Lt(G,se);if(Qe){if(pe.value=Qe.data,wt.value=!1,Rt(Qe,se))return}else wt.value=!0;try{let Fe=await jt(G,se,160,Ur.value||"",!!B,!0);Fe&&Fe.ok&&Q===kt&&(pe.value=Fe)}catch{}finally{Q===kt&&(wt.value=!1)}}async function ir(x,B){let G=(B||o.value||"cn").toLowerCase();B&&o.value!==G&&(o.value=G);let se=++p;n.value=!0;try{let Q=`limit=36&region=${encodeURIComponent(G)}`+(x?"&force=1":""),Qe=await be.get("/api/market/sectors?"+Q);if(se!==p)return;Qe&&Qe.ok&&(a.value=Qe.items||[],l.source=Qe.source||"",l.is_live=!!Qe.is_live,l.trade_date=Qe.trade_date||"",l.quote_time=Qe.quote_time||"",l.taxonomy=Qe.taxonomy||"",l.region=Qe.region||G)}catch{}finally{se===p&&(n.value=!1)}}async function Br(x){z.loading=!0;try{let B=await be.get("/api/market/calendar"+(x?"?force=1":""));B&&B.ok&&(z.events=B.events||[],z.source=B.source||"",z.updated_at=Number(B.updated_at||B._meta&&B._meta.updated_at||Math.floor(Date.now()/1e3)))}catch{}finally{z.loading=!1}}async function Ar(x){y.loading=!0;try{let B=await be.get("/api/market/regime"+(x?"?force=1":""));B&&B.ok&&(y.regime_score=Number(B.regime_score??50),y.regime_label=B.regime_label||"\u4E2D\u6027\u9707\u8361 (Neutral)",y.regime_label_en=B.regime_label_en||"Neutral",y.regime_tone=B.regime_tone||"neutral",y.metrics=B.metrics||[],y.source=B.source||"",y.updated_at=Number(B.updated_at||B._meta&&B._meta.updated_at||Math.floor(Date.now()/1e3)))}catch{}finally{y.loading=!1}}async function Er(x,B){let G=String(x||L.value||dt.value&&dt.value.secid||Nt.value||"YF.NVDA").trim();if(G){L.value=G,I.value=!0;try{let se=new URLSearchParams({secid:G});B&&se.set("force","1");let Q=await be.get("/api/market/fundamentals?"+se.toString());Q&&Q.ok&&(D.value=Q)}catch{}finally{I.value=!1}}}async function or(x){let B=String(x||U.value||"USD").toUpperCase();U.value=B,j.loading=!0;try{let G=await be.get("/api/portfolio?base="+encodeURIComponent(B));G&&G.ok&&(j.base_currency=G.base_currency||B,j.summary=G.summary||j.summary,j.positions=G.positions||[],j.asset_exposure=G.asset_exposure||[],j.currency_exposure=G.currency_exposure||[],j.updated_at=Number(G._meta&&G._meta.updated_at||Math.floor(Date.now()/1e3)))}catch{}finally{j.loading=!1}}function Kr(x){de.id=x&&x.id||"",de.secid=x&&x.secid||"",de.symbol=x&&x.symbol||"",de.name=x&&x.name||"",de.asset_class=x&&x.asset_class||"equity",de.currency=x&&x.currency||"USD",de.quantity=x&&x.quantity!=null?Number(x.quantity):100,de.avg_cost=x&&x.avg_cost!=null?Number(x.avg_cost):Number(x&&x.price||0),de.notes=x&&x.notes||"",we.value=!0}async function _a(){if(!String(de.symbol||de.secid||"").trim()){ne.warning("\u8BF7\u8F93\u5165\u6216\u9009\u62E9\u6807\u7684");return}let x={action:"upsert",base:U.value,...de};we.value=!1;try{let B=await be.post("/api/portfolio",x);B&&B.ok?(j.summary=B.summary||j.summary,j.positions=B.positions||[],j.asset_exposure=B.asset_exposure||[],j.currency_exposure=B.currency_exposure||[],ne.success("\u6301\u4ED3\u5DF2\u4FDD\u5B58")):ne.error(B&&B.error||"\u4FDD\u5B58\u5931\u8D25")}catch(B){ne.error(String(B))}}async function Pr(x){if(!x)return;let B=j.positions.slice();j.positions=B.filter(G=>G.id!==x);try{let G=await be.post("/api/portfolio",{action:"delete",id:x,base:U.value});G&&G.ok?(j.summary=G.summary||j.summary,j.positions=G.positions||[],j.asset_exposure=G.asset_exposure||[],j.currency_exposure=G.currency_exposure||[]):j.positions=B}catch{j.positions=B}}function Wr(){let x=j.positions||[];if(!x.length){t.onAskAiFromWidget("\u8BF7\u5E2E\u6211\u8BBE\u8BA1\u4E00\u4E2A\u9762\u5411\u5168\u7403\u591A\u8D44\u4EA7\u914D\u7F6E\uFF08\u7F8E\u80A1\u3001\u503A\u3001\u9EC4\u91D1\u3001\u73B0\u91D1\uFF09\u7684\u5747\u8861\u7EC4\u5408\u6846\u67B6\uFF0C\u5E76\u7ED9\u51FA\u5173\u952E\u98CE\u63A7\u9608\u503C\u3002");return}let B=x.slice(0,12).map(se=>`${se.name}(${se.symbol}, ${se.asset_class}, ${se.currency}): \u5360\u6BD4 ${se.weight}%, \u76C8\u4E8F ${se.pnl_pct}%`),G=(j.currency_exposure||[]).map(se=>`${se.key} ${se.weight}%`).join(" / ");t.onAskAiFromWidget(`\u8BF7\u5BF9\u6211\u5F53\u524D\u591A\u5E01\u79CD\u6301\u4ED3\u7EC4\u5408\uFF08\u8BA1\u4EF7\u5E01\u79CD ${j.base_currency}\uFF0C\u603B\u5E02\u503C ${j.summary.total_value}\uFF0C\u5E01\u79CD\u655E\u53E3\uFF1A${G}\uFF09\u505A\u538B\u529B\u6D4B\u8BD5\u4E0E\u98CE\u63A7\u8BCA\u65AD\uFF0C\u8BC4\u4F30\u5229\u7387\u9AA4\u5347\u3001\u7F8E\u5143\u8D70\u5F3A\u3001\u6743\u76CA\u56DE\u64A4 15% \u60C5\u666F\u4E0B\u7684\u8106\u5F31\u70B9\u4E0E\u5BF9\u51B2\u5EFA\u8BAE\uFF1A
${B.join(`
`)}`)}function Zt(x,B){if(!x||!B||!Number.isFinite(Number(B.price)))return x;let G=Number(B.price),se=Array.isArray(x.bars)?x.bars:[];if(!se.length)return{...x,price:G,pct:B.pct??x.pct,chg:B.chg??x.chg};let Q=se[se.length-1];if(Number(Q.close)===G&&x.pct===B.pct)return x;let Qe={...Q,close:G,high:Math.max(Number(Q.high)||G,G),low:Math.min(Number(Q.low)||G,G)},Fe=se.slice(0,-1);return Fe.push(Qe),{...x,price:G,pct:B.pct!=null?B.pct:x.pct,chg:B.chg!=null?B.chg:x.chg,bars:Fe}}function Xr(x){if(!(!x||typeof x!="object")){yt.value&&yt.value.secid&&x[yt.value.secid]&&(yt.value=Zt(yt.value,x[yt.value.secid])),pe.value&&pe.value.secid&&x[pe.value.secid]&&(pe.value=Zt(pe.value,x[pe.value.secid]));for(let B of Object.keys(jr)){let G=jr[B];G&&G.secid&&x[G.secid]&&(jr[B]=Zt(G,x[G.secid]))}for(let[B,G]of ke.entries()){let se=G&&G.data;se&&se.secid&&x[se.secid]&&(G.data=Zt(se,x[se.secid]))}}}function Ke(){if(qa(),Jr(),!(typeof EventSource>"u")&&!(te&&te.readyState!==2)){if(te){try{te.close()}catch{}te=null}clearTimeout(Oe);try{let x=new EventSource("/api/stream/terminal");te=x,x.onopen=()=>{xe.connected=!0},x.onmessage=B=>{if(!B||!B.data)return;let G=null;try{G=JSON.parse(B.data)}catch{return}if(!G||!G.topic)return;let se=Number(G.ts)||Math.floor(Date.now()/1e3);xe.connected=!0,xe.lastSyncAt=se,xe.topicTs[G.topic]=se;let Q=G.data;if(G.topic==="hello"&&Q&&Q.session)xe.openMarkets=Q.session.open_markets||[];else if(G.topic==="ping"&&Q)xe.openMarkets=Q.open_markets||[];else if(G.topic==="quotes"&&Q&&Q.ok)e.ribbon=Q.ribbon||e.ribbon,e.panels=Q.panels||e.panels,e.watchlist=Q.watchlist||e.watchlist,e.stats=Q.stats||e.stats,Q._meta&&Q._meta.open_markets&&(xe.openMarkets=Q._meta.open_markets);else if(G.topic==="watchlist_quote"&&Q&&Q.secid&&Q.quote)Zr(Q.secid,Q.quote);else if(G.topic==="watchlist_quotes_batch"&&Q&&typeof Q=="object"){let Qe=e.watchlist||[];if(Qe.length){let Fe=!1,qt=Qe.map(vt=>{let cr=vt&&vt.secid?Q[vt.secid]:null;return!cr||cr.price==null||vt.price===cr.price&&vt.pct===cr.pct&&vt.chg===cr.chg?vt:(Fe=!0,{...vt,price:cr.price??vt.price,chg:cr.chg??vt.chg,pct:cr.pct??vt.pct})});Fe&&(e.watchlist=qt)}}else if(G.topic==="bar_ticks"&&Q)Xr(Q),Ue("bar_ticks",Q);else if(G.topic==="live_bars"&&Q)Ue("live_bars",Q);else if(G.topic==="kline_updated"&&Q)Q.secid&&Q.interval&&ke.delete(ct(Q.secid,Q.interval)),Ue("kline_updated",Q);else if(G.topic==="movers"&&Q&&Q.ok)g.gainers=Q.gainers||[],g.losers=Q.losers||[],g.active=Q.active||[];else if(G.topic==="macro"&&Q&&Q.ok)v.treasury=Q.treasury||v.treasury,v.fx=Q.fx||v.fx,v.cbr=Q.cbr||v.cbr,v.fred=Q.fred||v.fred;else if(G.topic==="geo"&&Q&&Q.ok)_.events=Q.events||[],_.chokepoints=Q.chokepoints||[];else if(G.topic==="regime"&&Q&&Q.ok)y.regime_score=Number(Q.regime_score??50),y.regime_label=Q.regime_label||y.regime_label,y.regime_label_en=Q.regime_label_en||y.regime_label_en,y.regime_tone=Q.regime_tone||y.regime_tone,y.metrics=Q.metrics||[],y.source=Q.source||y.source,y.updated_at=Number(Q.updated_at||se);else if(G.topic==="calendar"&&Q&&Q.ok)z.events=Q.events||[],z.source=Q.source||z.source,z.updated_at=Number(Q.updated_at||se);else if(G.topic==="news"){try{t.loadNewsStatus()}catch{}if(!t.newsSelectedItem||!t.newsSelectedItem.value)try{t.loadNewsItems(!0)}catch{}}else G.topic==="portfolio"&&(j.positions.length||we.value)&&or()},x.onerror=()=>{xe.connected=!1;try{x.close()}catch{}te===x&&(te=null),clearTimeout(Oe);let B=typeof document<"u"&&document.hidden?15e3:3500;Oe=setTimeout(()=>Ke(),B)}}catch{}}}let Nr=!1;function sr(){typeof document<"u"&&document.hidden||(!te||te.readyState===2)&&(clearTimeout(Oe),Ke())}function qa(){Nr||typeof document>"u"||(Nr=!0,document.addEventListener("visibilitychange",sr),typeof window<"u"&&window.addEventListener("focus",sr))}async function $a(){if($||typeof document<"u"&&document.hidden||!t.tab||t.tab.value!=="dashboard")return;let x=new Map,B=(se,Q,Qe,Fe)=>{if(!se||!ze(Q))return;let qt=`${se}|${Q}`,vt=x.get(qt);vt||(vt={secid:se,iv:Q,name:Qe||"",appliers:[]},x.set(qt,vt)),vt.appliers.push(Fe)};if(!!(t.dashMarketsMode&&t.dashMarketsMode.value)){let se=t.activeMarketWidgets&&t.activeMarketWidgets.value||[];for(let Q of se){if(!Q||Q.type!=="kline_main")continue;let Qe=Yr(Q),Fe=Q.config&&Q.config.secid||Nt.value,qt=Q.config&&Q.config.secidName||Ur.value;if(!Fe||!ze(Qe))continue;let vt=!!(Q.config&&(Q.config.secid||Q.config.interval));B(Fe,Qe,qt,cr=>{vt?jr[Q.id]=cr:pe.value=cr})}rr.value&&Nt.value&&ze(Mr.value)&&B(Nt.value,Mr.value,Ur.value,Q=>{pe.value=Q})}else{let se=t.activeDashboardWidgets&&t.activeDashboardWidgets.value||[];for(let Q of se){if(!Q||Q.type!=="watchlist_slot")continue;let Qe=ya(Q),Fe=Da(Q);if(!Fe||!Fe.secid||!ze(Qe))continue;let qt=!!(Q.config&&(Q.config.secid||Q.config.interval));B(Fe.secid,Qe,Fe.name,vt=>{qt?jr[Q.id]=vt:yt.value=vt})}}if(x.size){$=!0;try{let se=Array.from(x.values()).slice(0,6);for(let Q=0;Q<se.length&&!(typeof document<"u"&&document.hidden);Q++){let Qe=se[Q];try{let Fe=new URLSearchParams({secid:Qe.secid,interval:Qe.iv,limit:"140",name:Qe.name||""}),qt=await be.get("/api/market/kline?"+Fe.toString());if(qt&&qt.ok)for(let vt of Qe.appliers)vt(qt)}catch{}Q<se.length-1&&await new Promise(Fe=>setTimeout(Fe,350))}}finally{$=!1}}}function Jr(){E||(E=setInterval($a,5e4))}function yn(){E&&(clearInterval(E),E=0)}function Wa(){if(clearTimeout(Oe),yn(),Nr&&typeof document<"u"&&(document.removeEventListener("visibilitychange",sr),typeof window<"u"&&window.removeEventListener("focus",sr),Nr=!1),te){try{te.close()}catch{}te=null}xe.connected=!1}qr(()=>Wa());async function sa(x){try{let B=await be.get("/api/market/movers?limit=15"+(x?"&force=1":""));B&&B.ok&&(g.gainers=B.gainers||[],g.losers=B.losers||[],g.active=B.active||[])}catch{}}async function Ot(x){try{let B=await be.get("/api/market/macro"+(x?"?force=1":""));B&&B.ok&&(v.treasury=B.treasury||{date:"",rates:[]},v.fx=B.fx||{date:"",rates:{}},v.cbr=B.cbr||{date:"",items:{}},v.fred=B.fred||[])}catch{}}async function Na(x){try{let B=await be.get("/api/market/geopolitics"+(x?"?force=1":""));B&&B.ok&&(_.events=B.events||[],_.chokepoints=B.chokepoints||[])}catch{}}function Ia(){ur=!0,Ke(),Jr(),t.runWithTtl("mkt_overview",3e4,()=>Pe(!1)),t.runWithTtl("mkt_sectors",6e4,()=>ir(!1)),t.runWithTtl("mkt_movers",6e4,()=>sa(!1)),t.runWithTtl("mkt_macro",3e5,()=>Ot(!1)),t.runWithTtl("mkt_geo",18e4,()=>Na(!1)),t.runWithTtl("mkt_calendar",3e5,()=>Br(!1)),t.runWithTtl("mkt_regime",12e4,()=>Ar(!1)),t.runWithTtl("mkt_portfolio",6e4,()=>or()),t.runWithTtl("mkt_fund_init",3e5,()=>Er(L.value||"YF.NVDA",!1))}async function La(){await Promise.all([t.fetchNewsNow(),Pe(!0),Qt(!0),ir(!0),sa(!0),Ot(!0),Na(!0),Br(!0),Ar(!0),or()])}async function ja(){await Promise.all([Pe(!0),Gr(Nt.value,!0),ir(!0),sa(!0)])}let jr=st({}),dr={};async function Ir(x,B,G,se,Q){if(!x||!B)return;let Qe=G||"1d",Fe=`${B}|${Qe}`;if(!Q&&dr[x]===Fe&&jr[x])return;dr[x]=Fe;let qt=Q?null:Lt(B,Qe);if(qt){if(jr[x]=qt.data,xt[x]=!1,Rt(qt,Qe))return}else xt[x]=!0;try{let vt=await jt(B,Qe,140,se||"",!!Q,!0);vt&&vt.ok&&dr[x]===Fe?jr[x]=vt:dr[x]===Fe&&!qt&&delete dr[x]}catch{dr[x]===Fe&&!qt&&delete dr[x]}finally{dr[x]===Fe&&(xt[x]=!1)}}function ba(x,B){return x&&x.id&&xt[x.id]?!0:B==="markets"?wt.value&&!pe.value:Vt.value&&!yt.value}function Da(x){let B=x&&x.config&&x.config.secid;if(B){let G=(e.watchlist||[]).find(se=>se.secid===B);return G||{secid:B,symbol:x.config&&x.config.symbol||B,name:x.config&&x.config.secidName||B}}return dt.value}function ya(x){return x&&x.config&&x.config.interval||mt.value||"1d"}function dn(x){if(x&&x.config&&(x.config.secid||x.config.interval)){let B=Da(x),G=ya(x);if(B&&B.secid){let se=`${B.secid}|${G||"1d"}`;dr[x.id]!==se&&queueMicrotask(()=>Ir(x.id,B.secid,G,B.name,!1))}return jr[x.id]||yt.value}return yt.value}function la(x,B){if(x&&x.config&&(x.config.secid||x.config.interval)){let G=Da(x);return G&&G.secid?Ir(x.id,G.secid,ya(x),G.name,!!B):Promise.resolve()}return Qt(B)}function Qa(x){return Promise.all([Pe(!0),la(x,!0)])}function Kt(x,B){!B||!B.secid||(x&&x.id&&(t.onUpdateWidgetConfig("dashboard",x.id,{secid:B.secid,symbol:B.symbol||B.secid,secidName:B.name||B.symbol||B.secid}),Ir(x.id,B.secid,ya(x),B.name,!1)),dt.value=B,Qt(!1))}function pr(x,B){if(x&&x.id){t.onUpdateWidgetConfig("dashboard",x.id,{interval:B});let G=Da(x);G&&G.secid&&Ir(x.id,G.secid,B,G.name,!1)}else mt.value=B,Qt(!1)}function Yr(x){return x&&x.config&&x.config.interval||Mr.value||"1d"}function ca(x){if(x&&x.config&&(x.config.secid||x.config.interval)){let B=x.config.secid||Nt.value,G=x.config.secidName||Ur.value,se=Yr(x);if(B){let Q=`${B}|${se||"1d"}`;dr[x.id]!==Q&&queueMicrotask(()=>Ir(x.id,B,se,G,!1))}return jr[x.id]||pe.value}return pe.value}function H(x,B){!x||!B||!B.secid||(t.onUpdateWidgetConfig("markets",x.id,{secid:B.secid,symbol:B.symbol||B.secid,secidName:B.name||B.symbol||B.secid}),Ir(x.id,B.secid,Yr(x),B.name,!1))}function J(x){x&&(t.onUpdateWidgetConfig("markets",x.id,{secid:"",symbol:"",secidName:""}),delete jr[x.id],delete dr[x.id])}function ve(x,B){if(x&&x.id){t.onUpdateWidgetConfig("markets",x.id,{interval:B});let G=x.config&&x.config.secid||Nt.value,se=x.config&&x.config.secidName||Ur.value;G&&Ir(x.id,G,B,se,!1)}else Mr.value=B,Gr(Nt.value,!1)}function Ee(x){return x&&x.config&&x.config.lang||"all"}function je(x,B,G){!B||!B.id||(t.onUpdateWidgetConfig(x,B.id,{lang:G}),t.newsItems.value.length||t.loadNewsItems(!0))}function St(x){let B=Ee(x),G=x&&x.config&&x.config.sentiment||"all",se=x&&x.config&&Number(x.config.limit)||24;return(t.newsItems.value||[]).filter(Fe=>!(B!=="all"&&Fe.lang!==B||G!=="all"&&Fe.sentiment!==G)).slice(0,se)}async function lr(x){if(!x||!x.secid)return;let B=(e.watchlist||[]).slice(),G=B.findIndex(se=>se.secid===x.secid);if(G>0){let se=B.slice(),[Q]=se.splice(G,1);se.unshift(Q),e.watchlist=se}ne.success(`\u5DF2\u7F6E\u9876\u300C${x.name||x.symbol}\u300D`);try{let se=await be.post("/api/market/watchlist",{action:"pin",secid:x.secid});(!se||!se.ok)&&(e.watchlist=B,ne.error(se&&se.error||"\u7F6E\u9876\u5931\u8D25"))}catch{e.watchlist=B}}function Hr(x,B){!x||!x.secid||(Ta(x.secid)||nn(x),B&&B.type==="watchlist_slot"?Kt(B,x):Ca(x))}function ra(x){if(!x||!x.secid)return;let B=t.activeDashboardWidgets.value.find(G=>G.type==="watchlist_slot");B?(Kt(B,x),ne.info(`\u5DF2\u5728 K \u7EBF\u5207\u6362\u5230\u300C${x.name||x.symbol}\u300D`)):X(x)}function Rr(x){!x||!x.secid||(dt.value=x,Qt(!1),Er(x.secid,!1))}function Ca(x){!x||!x.secid||(Nt.value=x.secid,vr.value=x.symbol||x.secid,Ur.value=x.name||x.symbol||x.secid,rr.value=!0,Gr(x.secid,!1),Er(x.secid,!1))}function X(x){t.dashMarketsMode.value=!0,t.marketsAlive.value=!0,t.tab.value="dashboard",t.activateTabData("markets"),Ca(x)}async function yr(x){if(!x)return;let B=x.news_id||x.id;B&&(t.tab.value="news",await t.selectNewsItem({id:B}))}function aa(x){!x||!x.name||(t.newsFilters.q=x.name,t.tab.value="news",t.runNewsSearch(!0))}function Cr(){clearTimeout(Ut);let x=(Ge.value||"").trim();if(!x){gt.value=[],kr.value=!1;return}Ut=setTimeout(async()=>{try{let B=await be.get("/api/market/search?q="+encodeURIComponent(x));B&&B.ok&&(gt.value=B.items||[],kr.value=gt.value.length>0)}catch{}},220)}let Qr=V(()=>new Set((e.watchlist||[]).map(x=>x.secid))),wa=new Set;function Ta(x){return Qr.value.has(x)}function Zr(x,B){if(!x||!B)return;let G=e.watchlist||[],se=G.findIndex(Qe=>Qe.secid===x);if(se<0)return;let Q=G.slice();Q[se]={...Q[se],price:B.price??Q[se].price,chg:B.chg??Q[se].chg,pct:B.pct??Q[se].pct,spark:B.spark&&B.spark.length?B.spark:Q[se].spark||[]},e.watchlist=Q}function Fa(){if(!rr.value)return;let x=fr(Ur.value||vr.value||"\u884C\u60C5\u8BE6\u60C5");rr.value=!1,nr({message:`\u884C\u60C5\u8BE6\u60C5\u300C${x}\u300D\u5DF2\u88AB\u5173\u95ED`,onUndo(){rr.value=!0}})}async function nn(x){if(!x||!x.secid||wa.has(x.secid))return;let B=Ta(x.secid),G=(e.watchlist||[]).slice();if(B){let Fe=G.findIndex(cr=>cr.secid===x.secid),qt=Fe>=0?G[Fe]:x;e.watchlist=G.filter(cr=>cr.secid!==x.secid);let vt=fr(qt.name||qt.symbol||x.secid);nr({message:`\u81EA\u9009\u300C${vt}\u300D\u5DF2\u88AB\u79FB\u51FA`,onUndo(){let cr=(e.watchlist||[]).slice();cr.some(Sa=>Sa.secid===qt.secid)||(cr.splice(Math.min(Fe>=0?Fe:0,cr.length),0,qt),e.watchlist=cr)},async onCommit({flush:cr}){let Sa=await mn("/api/market/watchlist",{action:"remove",secid:x.secid,symbol:x.symbol||x.secid,name:x.name||x.symbol||x.secid},cr);if(!cr&&Sa&&!Sa.ok){let Va=(e.watchlist||[]).slice();Va.some(Cn=>Cn.secid===qt.secid)||(Va.splice(Math.min(Fe>=0?Fe:0,Va.length),0,qt),e.watchlist=Va),ne.error(Sa.error||"\u81EA\u9009\u66F4\u65B0\u5931\u8D25")}}});return}let se=null,Q=e.panels||[];for(let Fe=0;Fe<Q.length&&!se;Fe++){let qt=Q[Fe]&&Q[Fe].items;if(qt){for(let vt=0;vt<qt.length;vt++)if(qt[vt]&&qt[vt].secid===x.secid){se=qt[vt];break}}}let Qe=se?{...se}:{secid:x.secid,symbol:x.symbol||x.secid,name:x.name||x.symbol||x.secid,price:x.price??null,chg:x.chg??null,pct:x.pct??null,spark:x.spark||[]};e.watchlist=[Qe,...G.filter(Fe=>Fe.secid!==x.secid)],wa.add(x.secid);try{let Fe=await be.post("/api/market/watchlist",{action:"add",secid:x.secid,symbol:x.symbol||x.secid,name:x.name||x.symbol||x.secid});if(!Fe||!Fe.ok){e.watchlist=G,ne.error(Fe&&Fe.error||"\u81EA\u9009\u66F4\u65B0\u5931\u8D25");return}Fe.quote&&Zr(x.secid,Fe.quote)}catch{e.watchlist=G,ne.error("\u81EA\u9009\u66F4\u65B0\u5931\u8D25")}finally{wa.delete(x.secid)}}function An(x){if(!x||!x.secid)return;let B=x.name||x.symbol||x.secid;t.question.value=`\u8BF7\u8C03\u7528 market_query\uFF08secid="${x.secid}"\uFF09\u83B7\u53D6\u300C${B}\u300D\u6700\u65B0\u884C\u60C5\u3001K\u7EBF\u4E0E\u6280\u672F\u6307\u6807\uFF0C\u5E76\u7ED3\u5408 search_news \u4E0E\u672C\u5730\u6587\u4EF6\u8FDB\u884C\u591A\u7EF4\u5EA6\u7814\u5224\uFF1A`,t.tab.value="ask"}function wn(){t.question.value="\u8BF7\u8C03\u7528 macro_query \u83B7\u53D6\u5F53\u524D\u7F8E\u503A\u5229\u7387\u3001\u6C47\u7387\uFF08\u542BUSD/CNH\u3001USD/RUB\uFF09\u53CA FRED \u6307\u6807\uFF0C\u7ED3\u5408\u6700\u65B0\u4E2D/\u82F1/\u4FC4\u5B8F\u89C2\u65B0\u95FB\u7ED9\u51FA\u6001\u52BF\u7814\u5224\uFF1A",t.tab.value="ask"}function $n(){t.question.value='\u8BF7\u8C03\u7528 macro_query(action="geopolitics") \u83B7\u53D6\u5730\u7F18\u9884\u6D4B\u8D54\u7387\u4E0E\u6E2F\u53E3\u822A\u8FD0\u6001\u52BF\uFF0C\u7ED3\u5408\u4FC4/\u82F1/\u4E2D\u65B0\u95FB\u6D41\u4E0E\u672C\u5730\u6587\u4EF6\u8FDB\u884C\u7814\u5224\u5206\u6790\uFF1A',t.tab.value="ask"}return Object.assign(t,{ensureMarketBoot:Ia,marketLoading:r,loadMarketOverview:Pe,loadMarketSectors:ir,loadMarketMovers:sa,loadMacroData:Ot,loadGeoData:Na,marketOverview:e,marketMovers:g,mktKlineData:pe,loadMarketKline:Gr,mktSelectedSecid:Nt,refreshMarketAll:ja,pinWatchlistSymbol:lr,marketSectors:a,sectorsLoading:n,sectorRegion:o,marketSectorsMeta:l,macroData:v,geoData:_,econCalendar:z,loadEconCalendar:Br,volRegime:y,loadVolRegime:Ar,secFundamentals:D,secFundamentalsLoading:I,secFundamentalsSecid:L,loadSecFundamentals:Er,portfolioBaseCcy:U,portfolioData:j,portfolioEditorOpen:we,portfolioForm:de,loadPortfolio:or,openPortfolioAdd:Kr,savePortfolioPosition:_a,deletePortfolioPosition:Pr,askAiPortfolioStressTest:Wr,terminalBusState:xe,connectTerminalStream:Ke,disconnectTerminalStream:Wa,subscribeTerminalEvent:Ie,geoExpandedIds:bt,toggleGeoExpand:$e,macroFxGrid:et,macroSpreadSummary:Ht,chartOpts:ft,dashWlSelected:dt,dashWlInterval:mt,dashKlineData:yt,dashKlineLoading:Vt,mktKlineLoading:wt,widgetKlineLoading:xt,isWidgetKlineLoading:ba,prefetchKlineSymbol:Lr,getDashWlSelected:Da,getDashWlInterval:ya,getDashKlineData:dn,loadDashKlineFor:la,refreshDashWatchlistPanel:Qa,selectDashWatchItemFor:Kt,setDashWlInterval:pr,getMktWidgetInterval:Yr,getMktKlineData:ca,setMktWidgetSymbol:H,clearMktWidgetSymbol:J,setMktWidgetInterval:ve,liveWireLang:Ee,setLiveWireLang:je,liveWireItemsFor:St,addSymbolToWatchlistAndPick:Hr,onDashboardQuickPickSymbol:ra,mktView:mr,mktInterval:Mr,mktDetailOpen:rr,mktSelectedSymbol:vr,mktSelectedName:Ur,mktTechSummary:_r,mktSearchQuery:Ge,mktSearchHits:gt,mktSearchOpen:kr,mktProxyTesting:It,testMarketProxy:br,fmtPrice:zr,fmtPct:fe,fmtCompact:Ae,loadDashKline:Qt,refreshDashboardAll:La,selectDashWatchItem:Rr,selectMarketSymbol:Ca,openMarketDetail:X,closeMktDetail:Fa,onPickKlineNewsMarker:yr,onPickSector:aa,onMktSearchInput:Cr,isInWatchlist:Ta,toggleWatchlistSymbol:nn,askAiAboutSymbol:An,askAiMacro:wn,askAiGeo:$n})}function Bp(t){let e=Object.create(null),r=Object.create(null);function a(o,l,p){let g=Date.now();if(r[o])return r[o];if(e[o]&&g-e[o]<l)return Promise.resolve();let v=Promise.resolve().then(p).then(_=>(e[o]=Date.now(),_)).finally(()=>{delete r[o]});return r[o]=v,v}function n(o){Nn(o),o==="news"?(t.newsAlive.value=!0,a("news_status",3e4,()=>t.loadNewsStatus()),a("news_feeds",12e4,()=>t.loadNewsFeeds()),a("news_items",3e4,()=>t.loadNewsItems(!0)),a("news_entities",6e4,()=>t.loadNewsEntities())):o==="dashboard"?(t.dashboardAlive.value=!0,a("dash_layout",3e5,()=>t.loadDashboardLayout()),a("mkt_layout",3e5,()=>t.loadMarketLayout()),a("news_status",3e4,()=>t.loadNewsStatus()),a("news_feeds",12e4,()=>t.loadNewsFeeds()),a("news_items",3e4,()=>t.loadNewsItems(!0)),a("news_entities",6e4,()=>t.loadNewsEntities()),a("entity_graph",6e4,()=>t.loadEntityGraph()),t.ensureMarketBoot(),t.dashMarketsMode.value&&(t.marketsAlive.value=!0,t.mktKlineData.value||a("mkt_kline_init",3e4,()=>t.loadMarketKline(t.mktSelectedSecid.value,!1)),a("mkt_movers",45e3,()=>t.loadMarketMovers(!1)))):o==="tradingview"?(t.tradingViewAlive.value=!0,t.ensureMarketBoot()):o==="backtest"?t.backtestAlive.value=!0:o==="markets"&&(t.marketsAlive.value=!0,a("mkt_layout",3e5,()=>t.loadMarketLayout()),t.ensureMarketBoot(),t.mktKlineData.value||a("mkt_kline_init",3e4,()=>t.loadMarketKline(t.mktSelectedSecid.value,!1)),a("mkt_movers",45e3,()=>t.loadMarketMovers(!1)))}return pt(t.tab,o=>{n(o)}),t.loadStats(),t.loadFacets(),t.tab.value==="catalog"&&t.loadDocs(),t.loadKb(),t.loadConfig(),t.loadModels(),t.syncBackendChats(),Hc(!0),setTimeout(()=>{typeof t.loadUpdateStatus=="function"&&t.loadUpdateStatus()},11e3),(t.tab.value==="news"||t.tab.value==="dashboard"||t.tab.value==="markets")&&n(t.tab.value),Object.assign(t,{activateTabData:n,runWithTtl:a})}var Qg=fn(()=>import("./chunks/dashboard_view-HAUQHH7S.js").then(t=>t.DashboardView)),Zg=fn(()=>import("./chunks/tradingview_workbench-VVBNU27W.js").then(t=>t.TradingViewWorkbench)),ev=fn(()=>import("./chunks/global_cards-DU4TR7JS.js").then(t=>t.GlobalCardBody)),tv=fn(()=>import("./chunks/news_view-M6KS2NSS.js").then(t=>t.NewsView)),rv=fn(()=>import("./chunks/docs_view-VYGJRT53.js").then(t=>t.DocsView)),av=fn(()=>import("./chunks/settings_view-LI2ZWBPK.js").then(t=>t.SettingsView)),nv=fn(()=>import("./chunks/sector_treemap-CUFJAE2W.js").then(t=>t.SectorTreemap)),iv=fn(()=>import("./chunks/yield_chart-ZVXQLTEV.js").then(t=>t.YieldChart)),ov=fn(()=>import("./chunks/entity_network_graph-P3MSSJML.js").then(t=>t.EntityNetworkGraph)),sv=fn(()=>import("./chunks/geo_atlas-AFQ7ICMF.js").then(t=>t.EntityGeoAtlas)),lv=fn(()=>import("./chunks/quant-EKRRQLN7.js").then(t=>t.BacktestLab));ou();var cv={template:`
<animate-ui-provider :tempo="uiTempo">
<reduced-motion-config>
<ui-tooltip-provider :delay-duration="220" :skip-delay-duration="200">
<div class="shell" :class="cfg.ui_density ? ('density-' + cfg.ui_density) : 'density-default'">
  <app-shell-nav />
  <div class="main">
    <div class="content" :class="['pane-' + tab, paneOn ? 'switching' : '']">
      <div class="pane-stage">
        <chat-view v-show="tab === 'ask'" />
        <browser-view v-if="tab === 'browser'" />
        <tradingview-workbench v-if="tradingViewAlive" v-show="tab === 'tradingview'" />
        <dashboard-view v-if="dashboardAlive" v-show="tab === 'dashboard'" />
        <backtest-lab
          v-if="backtestAlive"
          v-show="tab === 'backtest'"
          :dark="cfg.ui_theme === 'dark'"
          :watchlist="(marketOverview && marketOverview.watchlist) || []"
          @ask-ai="onAskAiFromWidget"
        />
        <news-view v-if="newsAlive" v-show="tab === 'news'" />
        <docs-view v-if="catalogAlive" v-show="tab === 'catalog'" />
        <settings-view v-if="tab === 'settings'" />
      </div>
    </div>
  </div>
  <docs-modals />
  <dashboard-modals />
</div>
<aui-toaster />
<aui-undo-toaster />
<ui-confirm-host />
</ui-tooltip-provider>
</reduced-motion-config>
</animate-ui-provider>
`,setup(){let t={};return Iu(t),Du(t),Sp(t),Mp(t),Ap(t),Cp(t),Tp(t),zp(t),Bp(t),q0(qc,t),t}},Gt=F0(cv);Gt.config.errorHandler=(t,e,r)=>{console.error("[O2 UI Error]",r,t)};typeof window<"u"&&window.addEventListener("unhandledrejection",t=>{console.warn("[O2 Unhandled Rejection]",t&&t.reason)});Jc(Gt);nu(Gt);Gt.component("animate-ui-provider",cu);Gt.component("reduced-motion-config",uu);Gt.component("aui-menu-pop",du);Gt.component("aui-popover",pu);Gt.component("aui-sheet",fu);Gt.component("aui-disclosure",mu);Gt.component("aui-backdrop",hu);Gt.component("aui-icon-swap",gu);Gt.component("aui-step-swap",vu);Gt.component("aui-metric-number",bu);Gt.component("matrix-loader",Ec);Rc(Gt);Gt.component("app-shell-nav",_u);Gt.component("chat-view",Su);Gt.component("browser-view",Mu);Gt.component("dashboard-view",Qg);Gt.component("tradingview-workbench",Zg);Gt.component("global-card-body",ev);Gt.component("news-view",tv);Gt.component("docs-view",rv);Gt.component("settings-view",av);Gt.component("docs-modals",Au);Gt.component("dashboard-modals",Cu);Gt.component("o2-empty",yu);Gt.component("spark-line",wu);Gt.component("sector-treemap",nv);Gt.component("yield-chart",iv);Gt.component("entity-network-graph",ov);Gt.component("entity-geo-atlas",sv);Gt.component("backtest-lab",lv);Gt.component("split-resizer",xu);Gt.component("free-grid",ku);Gt.component("symbol-picker",Vc);Gt.component("o2-echarts",Uc);Gt.component("quant-widget",Gc);Gt.component("widget-config-drawer",Kc);Gt.component("lazy-chat-visual",Yc);Gt.component("widget-gallery-modal",Xc);Gt.mount("#app");
