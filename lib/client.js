window.__ModuleLoader__.load({id:'dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var _l=Object.create;var Qr=Object.defineProperty;var Ol=Object.getOwnPropertyDescriptor;var Gl=Object.getOwnPropertyNames;var Wl=Object.getPrototypeOf,$l=Object.prototype.hasOwnProperty;var Xa=(e,t)=>()=>(e&&(t=e(e=0)),t);var Zo=(e,t)=>{for(var n in t)Qr(e,n,{get:t[n],enumerable:!0})},Jo=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Gl(t))!$l.call(e,a)&&a!==n&&Qr(e,a,{get:()=>t[a],enumerable:!(r=Ol(t,a))||r.enumerable});return e};var Qo=(e,t,n)=>(n=e!=null?_l(Wl(e)):{},Jo(t||!e||!e.__esModule?Qr(n,"default",{value:e,enumerable:!0}):n,e)),Ul=e=>Jo(Qr({},"__esModule",{value:!0}),e);var ss={};Zo(ss,{announce:()=>Yl,prepareAnnouncements:()=>Kl,setAnnouncer:()=>Vl});function Vl(e){na=e}function Va(e,t){let n=as.get(e);n||as.set(e,n={});let r=n[t];if(r?.isConnected)return r;let a=e.createElement("div");return a.setAttribute("role",t==="assertive"?"alert":"status"),a.setAttribute("aria-live",t),a.setAttribute("aria-atomic","true"),a.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),a.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(a),n[t]=a,a}function Kl(e){na||!e.body||(Va(e,"polite"),Va(e,"assertive"))}function Yl(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(na)return na(e,t);if(!n?.body)return;let r=Va(n,t);r.textContent="",clearTimeout(os[t]),os[t]=setTimeout(()=>{r.textContent=e},100)}var as,na,os,is=Xa(()=>{as=new WeakMap,os={}});function Ts(e){if(ja.has(e))return ja.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return ja.set(e,n),n}function ac(e,t,n){if(!e.head)return;let r=e.defaultView;Ts(e)===""&&r&&"adoptedStyleSheets"in e?sc(e,r,t,n):oc(e,t,n)}function oc(e,t,n){let r=e.getElementById(t);if(r){if(Za.get(r)===n)return;r.textContent!==n&&(r.textContent=n),Za.set(r,n);return}let a=e.createElement("style");a.id=t;let o=Ts(e);o&&(a.nonce=o),a.textContent=n,Za.set(a,n);let s=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');s.length?s[s.length-1].after(a):e.head.prepend(a)}function sc(e,t,n,r){let a=Rs().get(e);a||Rs().set(e,a=new Map);let o=a.get(n);o||a.set(n,o={sheet:new t.CSSStyleSheet,css:""}),o.css!==r&&(o.sheet.replaceSync(r),o.css=r),e.adoptedStyleSheets.includes(o.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,o.sheet])}function Cs(e){ac(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var Rs,ja,Za,As=Xa(()=>{Rs=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,ja=new WeakMap;Za=new WeakMap});function Ls(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function Ps(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var Fs=Xa(()=>{});var ff={};Zo(ff,{__test:()=>df,apply:()=>cf,inject:()=>uf});module.exports=Ul(ff);var gr=require("react");var ea=e=>e.isTrusted;function Hl(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var es=new WeakMap;function ql(e,t){let n,r,a=!0,o=()=>{if(r){r.disconnect();for(let l=e.parentElement;l?.closest("fieldset");l=l.parentElement)r.observe(l,{childList:!0,attributeFilter:["disabled"]})}let i=Hl(e);i!==n&&t(n=i)},s=()=>{a&&(typeof MutationObserver<"u"&&(r=new MutationObserver(o)),o(),es.set(e,o))};return e.isConnected?s():queueMicrotask(s),()=>{a=!1,r?.disconnect(),es.delete(e)}}var vr=e=>e.disabled||e.formDisabled,ts=(e,t)=>ql(e,n=>t.set({formDisabled:n}));var Vt=!1;function ns(e,t){return e}var rs=()=>!1;var Xl=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),nr;function ta(e,t){if(nr==="agent")return nr;if(Xl.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&nr?nr:n}return nr??"programmatic"}function rr(e,t){let n=nr;nr=e;try{return t()}finally{nr=n}}var jl="Loading",Zl=1e3,Jl=new WeakSet;var Ql=e=>!!e&&typeof e.then=="function"&&!Jl.has(e),ec=Symbol("canceled action");function ls(e,t,n){let r=s=>{n.failed(s)},a=()=>rr(t,n.done),o;try{o=e({source:t})}catch(s){return r(s)}if(o!==ec){if(!Ql(o))return a();n.pending(!0),o.then(()=>{n.pending(!1),a()},s=>{n.pending(!1),r(s)})}}function cs(e,t){let n=()=>{let s=e.options().pendingAnnouncement??jl;Promise.resolve().then(()=>(is(),ss)).then(({announce:i})=>a&&i(s),()=>{})},r,a=!1,o=e.store.subscribe(()=>{let s=t();s!==a&&(a=s,clearTimeout(r),s&&(r=setTimeout(n,Zl)))});e.onDestroy(()=>{a=!1,clearTimeout(r),o()})}function ra(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function us(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function ds(e,t){let n=e==="button",r=e==="unknown",a=n||r,o=t.disabled&&!t.focusable,i=o&&!a?"-1":e==="other"?"0":void 0;return{type:a?t.type:void 0,disabled:a&&o?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&o))?"true":void 0,tabindex:t.tabindex??i}}function fs(e,t){ea(e)?rr("keyboard",()=>t.click()):t.click()}function hs(e,t){e.target!==t||ra(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||fs(e,t)):e.key===" "&&e.preventDefault())}function ms(e,t){e.target===t&&e.key===" "&&ra(t)==="other"&&fs(e,t)}var Pr=new WeakMap,ar,aa=!1,ps=0;function bs(e){ps++;try{e()}finally{ps--}}function vs(e){let t=ar,n={starts:[]};ar=n;let r;try{r=e()}finally{ar=t}return Pr.set(r,n),t?t.starts.push(()=>(Lr(r),()=>Fr(r))):!aa&&typeof document<"u"&&Lr(r),r}function Ka(e){let t=aa;aa=!0;try{return e()}finally{aa=t}}function oa(e){ar?ar.starts.push(e):Vt&&void 0}function ws(e,t){let n=ar,r={starts:[]};ar=r;try{t()}finally{ar=n}let a=Pr.get(e);if(a){a.starts.push(...r.starts);for(let o of a.stops?r.starts:[]){let s=o();s&&a.stops.push(s)}}}function Lr(e){let t=Pr.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let a=r();a&&n.push(a)}}function Fr(e){let t=Pr.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function xs(e){Fr(e),Pr.delete(e)}var tc=Symbol.for("ui-sdk.controller.attach"),nc=Symbol.for("ui-sdk.controller.detach");function ys(e,t){e?.[tc]?.(t)}function ks(e,t){e?.[nc]?.(t)}function Ss(e,t){let n=e.options().controller,r=!1;oa(()=>(r=!0,ys(n,t),()=>{r=!1,ks(n,t)})),e.onOptions(({controller:a})=>{a!==n&&(ks(n,t),n=a,r&&ys(a,t))})}var rc=new WeakMap;function Ms(e,t,n,r){let a=rc.get(e);if(!a)return n;let o=n??{};for(let s of a){if(!n&&s.from==="state")continue;let i={...r,...o},l=s.from==="state"?e.view(i,()=>s.derive(i)):s.derive(o,r,t);o={...o};for(let c of s.keys)l&&c in l?o[c]=l[c]:s.from==="state"&&(o[c]=i[c])}return n||Object.keys(o).length?o:void 0}var sa=new Set;function Es(e){sa.add(e),queueMicrotask(()=>{sa.delete(e)&&e()})}function Ya(){for(let e of sa)sa.delete(e),e()}As();Fs();var ia=new WeakSet;function Dn(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||ia.has(e)||ia.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var Ns=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function Qa(e,t){return Ja(e,t,void 0)}function Ja(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(Ns(e)&&Ns(t)))return!1;if(n){for(let o=0;o<n.length;o+=2)if(n[o]===e&&n[o+1]===t)return!0}let a=n??[];a.push(e,t);try{if(r){let l=e,c=t;if(l.length!==c.length||ia.has(l)||ia.has(c))return!1;for(let f=0;f<l.length;f++)if(!Ja(l[f],c[f],a))return!1;return!0}let o=e,s=t,i=Object.keys(o);if(i.length!==Object.keys(s).length)return!1;for(let l of i)if(!(l in s)||!Ja(o[l],s[l],a))return!1;return!0}finally{a.length-=2}}function Bs(e,t){let n=e,r=0,a=0,o,s,i=!1,l,c=new Set,f=new Map,h,b={get(){return l??g()},set(E,N=!1){if(o&&!N&&!i){let M=g();if(M!==n){let x={...M};for(let H in E)delete x[H];b.set(x,!0)}}let w=[];for(let M in E)Dn(n[M],E[M])||w.push(M);if(!w.length)return;let p=n;n={...n,...E};let v=w.every(M=>t.includes(M));y(w,p,v,N)},subscribe(E){return c.add(E),()=>{c.delete(E)}},setFanout(E){h=E},follow(E){o=E},view(E,N){let w=l;l=E;try{return N()}finally{l=w}}};function g(){if(!o||i)return n;i=!0;let E;try{E=o(n)}finally{i=!1}if(!E)return n;if(s?.state===n&&s.over===E)return s.result;let N=n;for(let w in E)if(!Dn(n[w],E[w])){N={...n,...E};break}return s={state:n,over:E,result:N},N}function y(E,N,w,p){w||r++,p||a++;let v=M=>M(w,p,E);c.forEach(v);for(let[M,x]of f)(!E.length||E.some(H=>!Object.hasOwn(M,H)))&&x.forEach(v);h?.(E,N,v)}return dr.set(b,{state:()=>n,renders:()=>r,writes:()=>a,touch:()=>y([],n,!1,!1),skipping:f}),b}var dr=new WeakMap;function zs(e,t,n){return ic(dr.get(e).skipping,t,n)}function ic(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var Nr=e=>dr.get(e).state();var la=e=>dr.get(e).renders(),Ds=(e,t)=>{dr.set(e,dr.get(t))},Is=e=>dr.get(e).touch();var or=e=>e.owner,Bn=e=>or(e).slots[e.slot],wr=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),_s=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function Ws(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:a}=e;a.released.length||queueMicrotask(()=>Us(a)),a.released.push(e)}}function $s(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>Us(t)),t.released.push(e)}function Us(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function Br(e,t=e.props,n=e.store.get()){let r=Bn(e),a=wr(e,t),o=r.attrs?.(n,a),s=r.role,i=typeof s=="function"?s(n,a):s;Vt&&(e.slot,or(e).label,e.id,r.live?.read(n,a),void 0);let{name:l}=or(e),c={"data-slot":e.slot==="root"?l:`${l}-${e.slot}`,...s===void 0?void 0:{role:i},...o};return s!==void 0&&(c.role=i),dc(e,c)}var lc=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function to(e,t){let n;for(let r in e)e[r]!==void 0&&lc.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}function ca(e,t=e.props,n=e.store.get()){return Bn(e).state?.(n,wr(e,t))??{}}function zr(e,t=e.props,n=e.store.get()){return Bn(e).present?.(n,wr(e,t))??!0}var no=e=>Bn(e).direct?.names,ro=(e,t=e.props)=>Bn(e).selects?.selection(e,t)??"";var cc={};function ao(e,t,n=e.props){let r=Bn(e).selects,a=[Ws(e),r?r.subscribe(e,t,n):zs(e.store,cc,t)];return()=>a.forEach(o=>o())}function ua(e){let{on:t,press:n}=Bn(e),r={};for(let a in t){let o=t[a];r[a]=s=>{s.defaultPrevented||gc(s)||(or(e).sleeping?.wake(),o(s,_s(e)))}}return typeof n=="function"&&!r.click&&(r.click=a=>{a.defaultPrevented||(or(e).sleeping?.wake(),n(_s(e),a))}),r}function oo(e,t){e.props!==t&&(e.props=t,so(e))}function so(e){e.propsListeners?.forEach(t=>t())}var Os=new WeakMap;function uc(e){let t=Bn(e),n=Os.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),wr(e,e.props)),Os.set(t,n)),n}function Hs(e,t,n={by:"core"}){let r=e,{parts:a}=r.owner,o=`${e.slot}:${e.key}`;if(!e.el&&(a.get(o)??r)===r&&(a.delete(o),a.set(o,r)),Vt){qs(e,e.el,t);let{focus:b}=Bn(e);typeof b=="function"&&b(e.store.get(),wr(e,e.props)),e.slot,or(e).label,e.id}let s={};e.el=t,r.binding=s;let i=[Ws(r)];uc(e)&&Cs(t.ownerDocument);for(let[b,g]of Object.entries(ua(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(b))&&i.push(Ls(t,b,g));let l=Bn(e);l.live&&i.push(l.live.attach(e,t)),n.by==="framework"&&l.direct&&i.push(l.direct.attach(e,t));let c=l.asleep?.(t,e);c&&i.push(c);let f=()=>{let b=l.bind?.(t,e);b&&i.push(b)},{sleeping:h}=r.owner;return h&&l.bind?(h.binds.add(f),i.push(()=>h.binds.delete(f))):f(),l.attrs&&typeof MutationObserver<"u"&&i.push(hc(r,t)),()=>{i.forEach(b=>b()),r.binding===s&&(e.el=r.binding=void 0,r.own!==void 0&&eo(r))}}function qs(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:a}=or(e);for(let o of r.values())if(o.el===t)return;`${e.slot}${e.key}`,e.id})}function da(e,t){let n=e;if(n.ref)return n.ref;let r=null,a=()=>{};return n.ref=o=>{o!==r&&(Vt&&o&&qs(e,r,o),a(),r=o,a=o?Hs(e,o,t):()=>{})}}var Gs=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],Xs=e=>Bn(e).attrs?.(e.store.get(),wr(e,{...e.props,id:void 0})).id;function dc(e,t){let{owner:n}=e;if(!n.named?.size||!Gs.some(o=>t[o]))return t;let r=fc(n,e.store);if(!r.size)return t;let a={...t};for(let o of Gs){let s=a[o];s&&(a[o]=s.split(" ").map(i=>r.get(i)??i).join(" "))}return a}function fc(e,t){let n=la(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let a of e.named){let o=Xs(a);o!==void 0&&o!==a.own&&r.set(o,a.own)}return e.aliases={version:n,map:r},r}function hc(e,t){(t.hasAttribute("id")||e.own!==void 0)&&eo(e);let n=new MutationObserver(()=>eo(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function eo(e){let{owner:t}=e;t.unread||(t.unread=new Set,Es(()=>mc(t,e.store))),t.unread.add(e)}function mc(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let a of n)r=Vs(a,a.el&&pc(a.el))||r;r&&Is(t)}var pc=e=>e.localName==="form"?e.getAttribute("id"):e.id;function io(e,t){e.el||typeof t!="string"||!Bn(e).attrs||Vs(e,t)&&(or(e).renamed=!0)}function Vs(e,t){let n=Xs(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:a}=e;return e.own=r,a.named??=new Set,r===void 0?a.named.delete(e):a.named.add(e),a.aliases=void 0,n!==void 0}function gc(e){return(e.type==="keydown"||e.type==="keyup")&&Ps(e)}var lo={},Dr=new Set,bc=new WeakMap;function Ks(e,t,n){let r,a,o=()=>{r?.(),r=void 0,a&&Dr.delete(a),a=void 0};oa(()=>{if(lo.add)r=lo.add(e,t,n);else if(typeof document<"u"&&(Dr.add(a=new WeakRef(e)),bc.set(e,()=>r=lo.add?.(e,t,n)),Dr.size%1e3===0))for(let s of Dr)s.deref()||Dr.delete(s);return o})}function js(e){let t=e.slots(s=>s),n=e.name,r=e.label??n;Vt&&void 0;let a=s=>{let i=s,l=s.id,c=Bs({...e.state(i),...e.sync?.(i)},e.live??[]),f=[],h=[],b={component:r,id:l},g=Vt?(e.controlled??["open","value","checked"]).filter(P=>P in c.get()):[];Vt&&void 0;let y=Object.create(Vt?ns(t,b):t),E=new Set;function N(P){E.has(P)||(E.add(P),Object.assign(y,P.slots),we(),P.extend?.(A))}let w={name:n,label:r,slots:y,parts:new Map,released:[]},{parts:p}=w;function v(P={}){return P.id??(P.value==null?"":String(P.value))}let M;function x(P,z={},V=!1){let K=v(z),Me=`${P}:${K}`,xe=p.get(Me);if(!xe)p.set(Me,xe={slot:P,key:K,id:l,get api(){return A},store:c,props:z,el:void 0,owner:w,leases:0}),V&&$s(xe);else if(V)return xe;return xe.props=z,so(xe),xe}function H(P,z){if(z===void 0){for(let K of p.values())if(K.slot===P&&K.el?.isConnected)return K.el;return}let V=p.get(`${P}:${z}`)?.el;return V?.isConnected?V:void 0}let Q={id:l,label:r,store:c,options:()=>i,onOptions:P=>h.push(P),onDestroy:P=>f.push(P),parts:()=>p.values(),element:H,props:(P,z="")=>{let V=M?.[P];return V&&v(V)===z?V:p.get(`${P}:${z}`)?.props}},A;function ee(){if(A=e.api(Q),Ss(Q,A),Vt)for(let P of e.agent?.actions??[])typeof A[P]!="function"&&(`${P}`,void 0)}function we(){let{sleeping:P}=w;if(P){w.sleeping=void 0,ws(J,ee);for(let z of[...P.binds])z()}}e.asleep?.(i)?w.sleeping={wake:we,binds:new Set}:ee();let ge=!1,$=!1,B=!1,Z=(P,z)=>Ms(c,P,e.sync?.(P),z),J={types:void 0,name:n,id:l,get:c.get,subscribe:c.subscribe,get api(){return we(),A},part:x,use:N,preview(P){let z=Z({...P,id:l},c.get()),V=c.get();for(let K in z)if(!Dn(V[K],z[K]))return{...V,...z}},view(P,z,V){let K=M;M=V;try{return c.view(P,z)}finally{M=K}},setOptions(P){let z=Nr(c),V=P.id===l?P:{...P,id:l},K=Vt&&$?Z(V,z):void 0;i=V,Vt&&void 0,w.sleeping&&!e.asleep(i)&&we();let Me=Z(i,z);if(Vt&&K){let G=wc(K,Me);G.length&&({...b},void 0)}let xe;ge=!0;try{for(let X of h)xe=X(i,Me)??xe;let G=Nr(c)===z?Me:Z(i,Nr(c));G&&rr(xe,()=>c.set(G,!0))}finally{ge=!1}},startState:P=>e.state({...P,id:l}),follow(P){$=!0;let z,V,K=(Me=Nr(c),xe)=>{if(xe)return Z({...xe,id:l},Me);if(B)return V;let G=P();return(z?.options!==G||z.state!==Me)&&(z={options:G,state:Me},V=Z({...G,id:l},Me)),V};return c.follow(K),Vt&&c.subscribe((Me,xe,G)=>{ge&&!xe&&!rs()&&({...b,keys:[...G]},void 0)}),K},destroy(){B||(B=!0,xs(J),bs(()=>f.forEach(P=>P())),Vt&&({...b},void 0))}};return Ds(J,c),Ks(J,p,e),Vt&&({...b},void 0),J},o=s=>vs(()=>a(s));return Object.defineProperty(o,"name",{value:n}),Object.assign(o,{options:e.options,slots:t})}function wc(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(o=>!Dn(n[o],r[o]))}var Ys=new WeakMap;function co(e){let t=Ys.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,o.props??{}]))},Ys.set(e,t)}return t}var Ir=e=>la(e);function yc(e,t,n,r,a){Vt&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${a})`)}function Zs(e,t,n,r){let a=r.source??ta(r.reason);Vt&&(e.label,e.id,r.reason,void 0),yc(e,t,n,r.reason,a)}var ho="pointer",uo=!1,Js=!1;var mo=!1,_r="mouse",fo=!1,kc=()=>fo=!1,fa=null,Sc=()=>fa=null;function ti(e){e.key!=="Enter"&&e.key!==" "||(fa=e.target,setTimeout(Sc))}function Mc(e){ti(e),mo=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(ho="keyboard")}function Qs(e){if(ho="pointer",mo=!1,!("pointerType"in e)){fo||(_r="touch");return}fo=!0,setTimeout(kc);let t=e.pointerType;_r=ai(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function ni(){uo||typeof document>"u"||(uo=!0,document.addEventListener("keydown",Mc,!0),document.addEventListener("keyup",ti,!0),document.addEventListener("pointerdown",Qs,!0),document.addEventListener("touchstart",Qs,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(mo=!0)}))}function ri(){uo||Js||(Js=!0,queueMicrotask(ni))}function ai(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function Ec(e){return e.detail>0?_r:!!fa&&fa.contains(e.target)?"keyboard":"virtual"}var ei=()=>ho==="keyboard"?"keyboard":_r;function oi(e){if(ni(),!e)return ei();if(!ea(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return Ec(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?ai(e)?"virtual":t:"button"in e?_r:ei()}var Rc=(e,t)=>ta(e,t&&(()=>oi(t)));function si(){return ri(),Rc}function Tc(e){let{store:t,options:n}=e,r=si(),a=(o,s,i)=>{Dn(t.get()[o],s)||(t.set({[o]:s}),Zs(e,o,s,{reason:"action",source:i}))};return cs(e,()=>t.get().pending),{internal:{press(o,s=i=>n().action?.(o,i)){let i=t.get();if(vr(i)||i.pending)return o?.preventDefault();let l=r("action",o);a("error",void 0,l),ls(s,l,{pending:c=>a("pending",c,l),done:()=>{},failed:c=>a("error",c,l)})}}}}var Cc=Tc,Ac=js({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>Cc(e),slots:e=>({root:e({...us(t=>t.element),focus:"tab-stop",state:t=>({disabled:vr(t),pending:t.pending,error:t.error}),attrs:t=>({...ds(t.element,{type:t.type,disabled:vr(t),focusable:t.focusableWhenDisabled}),...t.pending&&!vr(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":vr(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>hs(t,n),keyup:(t,{el:n})=>ms(t,n)},bind(t,{store:n}){return n.set({element:ra(t)}),ts(t,n)}})})}),ii=Ac;var ft=Qo(require("react"),1);var ha=Qo(require("react"),1);function Lc(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function go(...e){let t={};for(let n of e)for(let r in n){let a=n[r];if(a===void 0)continue;let o=t[r];o===void 0?t[r]=a:r==="className"&&o?t.className=`${o} ${a}`:r==="style"&&o?t.style=Pc(o,a):r==="ref"&&o?t.ref=ci(o,a):/^on[A-Z]/.test(r)&&typeof o=="function"&&typeof a=="function"?t[r]=(...s)=>{a(...s),Lc(s[0])||o(...s)}:t[r]=a}return t}function Pc(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,a)=>typeof r=="function"?r(a):r;return r=>({...n(e,r),...n(t,r)})}var li=new WeakMap;function po(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function ci(e,t){if(!e||!t)return e??t;let n=li.get(e);n||li.set(e,n=new WeakMap);let r=n.get(t);return r||(r=a=>{let o=[po(e,a),po(t,a)];return()=>o.forEach((s,i)=>typeof s=="function"?s():po(i?t:e,null))},n.set(t,r)),r}function bo(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function ma(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let a=bo(n);return a?ha.cloneElement(a,go(t,a.props)):ha.createElement(e,t)}var hi=require("react/jsx-runtime"),mi=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),pi={class:"className",for:"htmlFor",checked:"defaultChecked",...mi("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},Fc=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),pa=new Map;function Nc(e){let t=pa.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let a=n.slice(0,r).trim();t[a.startsWith("--")?a:a.replace(/-(\w)/g,(o,s)=>s.toUpperCase())]=n.slice(r+1).trim()}return pa.size>=500&&pa.clear(),pa.set(e,t),t}var gi=Object.assign(mi("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),bi={by:"framework",attaches:Object.keys(gi)};function Bc(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[pi[n]??n]=Fc.has(n)?!0:n==="style"?Nc(r):r)}return t}function vi(e,t){let n=`ui-sdk-${ft.useId()}`,r=(y={})=>Ka(()=>e({...t,...y,controller:void 0,id:n})),[a,o]=ft.useState(()=>r());ft.useLayoutEffect(()=>Lr(a),[a]);let s={...t,id:n},i=Ic(t),l=a.get(),c=xo(i,()=>a.preview(s)),f=c&&{options:s,outers:i,base:l,state:c,handed:!1,pending:new Set};ft.useLayoutEffect(()=>{zc(a,s,f,i)});let h=ft.useRef({mounted:0,destroyed:!1});ft.useEffect(()=>{let y=h.current;return y.mounted++,Or.delete(a),ui?.unregister(y),y.destroyed&&(y.destroyed=!1,o(r(Gc(e,a,t)))),()=>{y.mounted--,queueMicrotask(()=>{if(y.mounted||y.destroyed)return;Fr(a);let E=()=>{y.destroyed=!0,a.destroy()};ko.has(a)?So(a)?Oc(a,E):E():ui?.register(y,a,y)})}},[a]),ft.useEffect(()=>Ya());let b=ft.useMemo(()=>({primitive:e,instance:a,get state(){return yo(this)},get api(){return a.api}}),[a]);if(!f)return b;let g=_c(b,{});return Gr.set(g,f),g}var Gr=new WeakMap,ga;function zc(e,t,n,r){n&&(n.handed=!0);let a=ga;ga=n;try{xo(r,()=>e.setOptions(t))}finally{ga=a}}var Dc=new WeakMap;function Ic(e){let t;for(let n in e){let r=Dc.get(e[n]);r&&(t??=[]).push(r)}return t}function xo(e,t){if(!e)return t();let n=t;for(let r of e){let a=n;n=()=>ba(r,a)}return n()}function _c(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>yo(n),enumerable:!0}}),r=Gr.get(e);return r&&Gr.set(n,r),n}function yo(e){let{instance:t}=e,n=t.get(),r=Gr.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=xo(r.outers,()=>t.preview(r.options))),r.state??n)}function ba(e,t,n){let r=yo(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var ko=new WeakMap,So=e=>!!ko.get(e)?.isConnected,ui=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),Or=new Map,vo;function Oc(e,t){Or.set(e,t),vo??=setInterval(()=>{for(let[n,r]of Or)So(n)||(Or.delete(n),r());Or.size||(clearInterval(vo),vo=void 0)},1e3)}function Gc(e,t,n){let r=co(e).options,a=t.get(),o={};for(let s in a){let i=`default${s[0].toUpperCase()}${s.slice(1)}`;i in r&&n[s]===void 0&&(o[i]=a[s])}return o}var di=new WeakMap;function Wc(e){let t=di.get(e);if(t)return t;let n=da(e,bi),r=!1;return t=a=>{if(r=!a,a)return n(a);queueMicrotask(()=>{r&&n(null)})},di.set(e,t),t}function $c(e,t,n,r){io(e,n.id);let a={};for(let[s,i]of Object.entries(ua(e))){let l=gi[s];l&&(a[l]=c=>{i(c.nativeEvent),c.nativeEvent.defaultPrevented&&!c.isDefaultPrevented()&&c.preventDefault()})}let o=to(Br(e,t,r),s=>n[pi[s]??s]!=null);return go(a,n,Bc(o),{id:n.id,ref:Wc(e)})}function Uc(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>e[a]===t[a]||n.includes(a))}var wo=new WeakMap;function Hc(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!Dn(e[n],t[n]))return!0;return!1}function qc(e,t,n,r){let{instance:a}=e,[,o]=ft.useReducer(g=>g+1,0),s=a.part(t,n,!0),i=ba(e,g=>({handle:e,around:r,props:n,snapshot:ca(s,n,g),read:new Set,attrs:Br(s,n,g),present:zr(s,n,g),version:Ir(a)}),r),l=new Proxy(i.snapshot,{get(g,y){return typeof y=="string"&&i.read.add(y),g[y]}}),c=ft.useRef(i),f=Gr.get(e);f&&!f.handed&&f.pending.add(c);let h=ft.useCallback((g,y=!1)=>{let E=c.current;ba(E.handle,w=>{if(E.read.size){let v=ca(s,E.props,w);for(let M of E.read)if(!Qa(v[M],E.snapshot[M]))return E.snapshot=v,!0}let p=zr(s,E.props,w);return p!==E.present?!0:Ir(a)===E.version&&!y?!1:(E.version=Ir(a),p&&!Uc(Br(s,E.props,w),E.attrs,g?void 0:no(s)))},E.around)&&o()},[a,s]);ft.useLayoutEffect(()=>{let g=s.props!==n&&Hc(s.props,n);oo(s,n),f?.pending.delete(c),s.el&&!So(a)&&ko.set(a,s.el),c.current=i,h(!0),g&&wo.get(a)?.forEach(y=>y())});let b=ro(s,n);return ft.useLayoutEffect(()=>{let g=()=>h(!0,!0),y=wo.get(a);y||wo.set(a,y=new Set),y.add(g);let E=ao(s,()=>{ga?.pending.has(c)||h(!1)},c.current.props);return()=>{y.delete(g),E()}},[s,b,h]),l}var fi=new WeakMap;function Xc(e){let t=fi.get(e);return t||fi.set(e,t={context:ft.createContext(null),provides:new Set,keyed:new Set}),t}function wi(e,t,n,r={},a="div"){let o=typeof e=="function"?e:e.primitive,{context:s,provides:i,keyed:l}=Xc(o),c=ft.useContext(s),f=typeof e=="function"?c?.handle:e;if(!f)throw new Error(`The ${o.name} ${t} part must be used inside its root.`);let{render:h,...b}=r,g=ft.useMemo(()=>({handle:f,around:{}}),[f]),y=c?.handle===f?c:g,E=l.has(t)?{...n,value:n.id}:n,N=i.has(t)?{handle:f,around:{...y.around,[t]:E},shown:{...y.shown,[t]:n}}:y,w=qc(f,t,n,N.shown),p=f.instance.part(t,n,!0);ft.useLayoutEffect(()=>()=>da(p,bi)(null),[p]);let v=ba(f,x=>{if(!zr(p,n,x))return;let H=bo(h),Q=ft.isValidElement(H)?H.props.id:void 0,A=Q===void 0?b:{...b,id:Q};return $c(p,n,A,x)},N.shown),M=v?ma(a,v,h,w):null;return N===c?M:(0,hi.jsx)(s.Provider,{value:N,children:M})}function xi({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a,onClick:o,render:s,...i}){let l=vi(ii,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a}),c=f=>{l.api.internal.press(f.nativeEvent,h=>o?.(f,h)),f.nativeEvent.defaultPrevented&&!f.isDefaultPrevented()&&f.preventDefault()};return wi(l,"root",{},{...i,render:(f,h)=>ma("button",{...f,onClick:c},s,h)},"button")}var Xr=require("react");var qt=require("react");var Wr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function sr(e,t){let n=[],r=0,a=0;for(let o=0;o<e.length;o++){let s=e[o];s==="("?r++:s===")"?r--:s===t&&r===0&&(n.push(e.slice(a,o)),a=o+1)}return n.push(e.slice(a)),n.map(o=>o.trim()).filter(Boolean)}var $r=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function xr(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?$r(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Ro(e,t,n){let[r,a,o,s]=sr(e," ");return s?[r==="right"?t-xr(a,t):xr(a,t),o==="bottom"?n-xr(s,n):xr(s,n)]:((r==="top"||r==="bottom"||a==="left"||a==="right")&&([r,a]=[a,r]),[xr(r,t),xr(a,n)])}var yi=new WeakMap;function yr(e,t=""){let n=yi.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let o=a.getContext("2d",{willReadFrequently:!0});o&&(o.drawImage(e,0,0,1,1),o.getImageData(0,0,1,1),r=!0)}catch{}return yi.set(e,{key:t,ok:r}),r}var Mo=new WeakMap;function To(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Mo.get(e);if(!n){let r=n=new Set;Mo.set(e,r),e.addEventListener("load",()=>{Mo.delete(e),r.forEach(a=>a())},{once:!0})}return n.add(t),!1}var Vc=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},va=new Map;function Ai(e){let t=va.get(e);return t||(va.size>200&&va.clear(),t=new Image,Vc(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,va.set(e,t)),t}function ki(e,t,n,r,a,o,s){let i=s.objectFit,l=a.w,c=a.h;if(i!=="fill"){let g=Math.min(a.w/n,a.h/r),y=i==="cover"?Math.max(a.w/n,a.h/r):i==="none"?1:i==="scale-down"?Math.min(1,g):g;l=n*y,c=r*y}let[f,h]=Ro(s.objectPosition,a.w-l,a.h-c),b=o>0||l>a.w+.5||c>a.h+.5;b&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o),e.clip()),e.drawImage(t,a.x+f,a.y+h,l,c),b&&e.restore()}var Si=new WeakMap,Mi=!1;function Kc(e,t,n,r,a,o){if(Mi)return;let s=`${n}|${o}|${Math.round(r.w)}x${Math.round(r.h)}`,i=Si.get(t);if(!i||i.key!==s){let l=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],f=[l,...l.querySelectorAll("*")];c.forEach((b,g)=>{let y=getComputedStyle(b),E=f[g];E.removeAttribute("class"),E.style.fill=y.fill,E.style.stroke=y.stroke,E.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(r.w)),l.setAttribute("height",String(r.h)),l.style.color=n;let h=new Image;h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,i={key:s,image:h},Si.set(t,i)}To(i.image,a)&&(yr(i.image)?e.drawImage(i.image,r.x,r.y,r.w,r.h):Mi=!0)}function Ei(e,t){let n=[];for(let r of e){let a=sr(r," "),o=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)o.unshift(a.pop());if(!a.length)continue;let s=a.join(" ").replace(/currentcolor/gi,t);o.length||n.push({color:s,at:null,px:!1});for(let i of o)n.push({color:s,at:parseFloat(i),px:i.endsWith("px")})}return n.length>1?n:null}function Yc(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let a=!!r[1],o=sr(r[3],","),s=o[0]??"",i=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=i===""&&s!=="";if(r[2]==="linear"){let y=Math.PI,E="",N=l;if(/^to\s/.test(i)){let p=/top/.test(i)?"t":/bottom/.test(i)?"b":"",v=/left/.test(i)?"l":/right/.test(i)?"r":"";p&&v?E=p+v:y={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[p||v]??Math.PI,N=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){let p=parseFloat(i);y=i.endsWith("turn")?p*Math.PI*2:i.endsWith("grad")?p*Math.PI/200:i.endsWith("rad")?p:p*Math.PI/180,N=!0}let w=Ei(N?o.slice(1):o,t);return w&&{kind:"linear",repeating:a,stops:w,angle:y,corner:E}}let c=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[f="",h="center"]=c?i.split(/\s*\bat\s+/):[],b=f.match(/-?[\d.]+(px|%)/g)??[],g=Ei(c?o.slice(1):o,t);return g&&{kind:"radial",repeating:a,stops:g,circle:/circle/.test(f)||b.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:b,at:h}}var wa=new Map;function jc(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=wa.get(n);return r||(wa.size>300&&wa.clear(),r=sr(t,",").map(a=>Yc(a,e.color)),wa.set(n,r)),r}function Ri(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Ti(e,t,n,r=1){let a=e.map(f=>f.at===null?null:f.px?f.at/Math.max(t,1e-6):f.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let f=1;f<a.length;f++){if(a[f]===null){let h=f;for(;a[h]===null;)h++;let b=a[f-1],g=Math.max(a[h],b);for(let y=f;y<h;y++)a[y]=b+(g-b)*(y-f+1)/(h-f+1)}a[f]=Math.max(a[f],a[f-1])}let o=[];e.forEach((f,h)=>{let b=a[h],g=e[h-1],y=e[h+1],E=!Wr(f.color),N=E&&!!g&&Wr(g.color),w=E&&!!y&&Wr(y.color);N&&o.push([b,Ri(g.color)]),w&&o.push([b,Ri(y.color)]),!N&&!w&&o.push([b,f.color])});let s=o[0][0],i=o[o.length-1][0],l=i-s;if(n&&l>1e-4){let f=Math.floor(-s/l),h=Math.ceil((r-s)/l)-f;if(h>200)return null;let b=o;o=[];for(let g=f;g<f+h;g++)for(let[y,E]of b)o.push([y+g*l,E]);s+=f*l,i=s+h*l}let c=Math.max(i-s,.02/Math.max(t,1e-6));return{from:s,to:s+c,stops:o.map(([f,h])=>[Math.min(1,Math.max(0,(f-s)/c)),h])}}function Zc(e,t,n,r){if(t.kind==="linear"){let y=t.angle;if(t.corner){let H=Math.atan2(r,n);y={tr:H,br:Math.PI-H,bl:Math.PI+H,tl:-H}[t.corner]??H}let E=Math.sin(y),N=Math.cos(y),w=Math.abs(n*E)+Math.abs(r*N),p=Ti(t.stops,w,t.repeating);if(!p)return;let v=H=>n/2+E*w*(H-.5),M=H=>r/2-N*w*(H-.5),x=e.createLinearGradient(v(p.from),M(p.from),v(p.to),M(p.to));for(let[H,Q]of p.stops)x.addColorStop(H,Q);e.fillStyle=x,e.fillRect(0,0,n,r);return}let[a,o]=Ro(t.at,n,r),s=[Math.abs(a),Math.abs(n-a)],i=[Math.abs(o),Math.abs(r-o)],l=t.extent.startsWith("closest")?Math.min:Math.max,c=l(...s),f=l(...i);if(t.size.length?(c=$r(t.size[0],n),f=t.size[1]?$r(t.size[1],r):c):t.circle?c=f=t.extent.endsWith("corner")?Math.hypot(c,f):l(c,f):t.extent.endsWith("corner")&&(c*=Math.SQRT2,f*=Math.SQRT2),c<.01||f<.01)return;let h=Ti(t.stops,c,t.repeating,Math.hypot(Math.max(...s)/c,Math.max(...i)/f));if(!h)return;let b=Math.max(0,c*h.from),g=e.createRadialGradient(0,0,b,0,0,Math.max(c*h.to,b+.001));for(let[y,E]of h.stops)g.addColorStop(y,E);e.save(),e.translate(a,o),e.scale(1,f/c),e.fillStyle=g,e.fillRect(-a,-o*c/f,n,r*c/f),e.restore()}function Jc(e,t,n,r,a){let o=jc(t),s=sr(t.backgroundSize,","),i=sr(t.backgroundPosition,","),l=sr(t.backgroundRepeat,",");for(let c=o.length-1;c>=0;c--){let f=o[c];if(!f)continue;let h=null,b=n.w,g=n.h;if(f.kind==="url"){if(h=Ai(f.src),!To(h,a)||!yr(h))continue;b=h.naturalWidth,g=h.naturalHeight}let y=s[c%s.length]??"auto";if(y==="cover"||y==="contain"){let $=(y==="cover"?Math.max:Math.min)(n.w/b,n.h/g);b*=$,g*=$}else{let[$="auto",B="auto"]=sr(y," "),Z=b/g;$!=="auto"&&(b=$r($,n.w)),B!=="auto"&&(g=$r(B,n.h)),h&&$!=="auto"&&B==="auto"&&(g=b/Z),h&&$==="auto"&&B!=="auto"&&(b=g*Z)}if(!(b>=.5&&g>=.5))continue;let[E,N]=Ro(i[c%i.length]??"0% 0%",n.w-b,n.h-g),w=l[c%l.length]??"repeat",[p,v=p]=w.split(" "),M=w!=="repeat-y"&&p!=="no-repeat",x=w!=="repeat-x"&&v!=="no-repeat",H=n.x+E,Q=n.y+N,A=M?Math.floor((r.x-H)/b):0,ee=M?Math.floor((r.x+r.w-H-.01)/b):0,we=x?Math.floor((r.y-Q)/g):0,ge=x?Math.floor((r.y+r.h-Q-.01)/g):0;if(!((ee-A+1)*(ge-we+1)>400))try{for(let $=we;$<=ge;$++)for(let B=A;B<=ee;B++)e.save(),e.translate(H+B*b,Q+$*g),h?e.drawImage(h,0,0,b,g):Zc(e,f,b,g),e.restore()}catch{e.restore()}}}function Qc(e,t,n,r,a,o,s,i){let l=t.textContent??"",c=l.replace(/\s+/g," ").trim();if(!c)return;i.selectNodeContents(t);let f=[...i.getClientRects()].filter(v=>v.width>.5);if(!f.some(s))return;let h=n.textTransform;h==="uppercase"?c=c.toLocaleUpperCase(o):h==="lowercase"?c=c.toLocaleLowerCase(o):h==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(v,M,x)=>M+x.toUpperCase()));let b=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=b?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let g=e.measureText("Hg\u0130\u015F"),y=g.fontBoundingBoxAscent,E=g.fontBoundingBoxDescent,N=e.measureText(" ").width,w=c.split(" "),p=0;f.forEach((v,M)=>{let x="";if(M===f.length-1)x=w.slice(p).join(" ");else for(;p<w.length;){let A=x?`${x} ${w[p]}`:w[p];if(x&&e.measureText(A).width>v.width+1)break;x=A,p++}if(!x||!s(v))return;let H=M===0&&!b&&/^\s/.test(l)&&v.width-e.measureText(x).width>N*.5?N:0,Q=v.top-a+(v.height-(y+E))/2+y;e.fillText(x,v.left-r+H,Q)})}var Jn;function eu(e,t,n,r){let a=e.getTransform(),o=a.a,s=a.d,i=Math.max(0,Math.floor(t.x*o+a.e)),l=Math.max(0,Math.floor(t.y*s+a.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o+a.e))-i,f=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s+a.f))-l;if(c<1||f<1)return;let h=Math.ceil(r*o*3);Jn??=document.createElement("canvas"),Jn.width=c+2*h,Jn.height=f+2*h;let b=Jn.getContext("2d");b&&(b.imageSmoothingEnabled=!1,b.drawImage(e.canvas,i,l,c,f,h,h,c,f),b.drawImage(Jn,h,h,1,f,0,h,h,f),b.drawImage(Jn,h+c-1,h,1,f,h+c,h,h,f),b.drawImage(Jn,0,h,c+2*h,1,0,0,c+2*h,h),b.drawImage(Jn,0,h+f-1,c+2*h,1,0,h+f,c+2*h,h),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(i,l,c,f),e.filter=`blur(${r*o}px)`,e.drawImage(Jn,i-h,l-h),e.restore())}function tu(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function nu(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let E=new Path2D;return E.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),E}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[a,o=""]=r[1].split(/\s+round\s+/),s=(E,N)=>E.endsWith("%")?parseFloat(E)/100*N:parseFloat(E)||0,i=a.trim().split(/\s+/),l=s(i[0],t.h),c=s(i[1]??i[0],t.w),f=s(i[2]??i[0],t.h),h=s(i[3]??i[1]??i[0],t.w),b=Math.max(0,t.w-h-c),g=Math.max(0,t.h-l-f),y=new Path2D;return y.roundRect(t.x+h,t.y+l,b,g,Math.min(o?s(o.trim().split(/\s+/)[0],Math.min(b,g)):0,b/2,g/2)),y}var Ci=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Eo;function ru(e){if(Eo?.of===e)return Eo.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Eo={of:e,is:t},t}function Hn(e,t,n){let{origin:r,region:a,pinnedIn:o,skip:s,onStale:i,cacheKey:l=document.documentElement.className,found:c}=n,f=r.left,h=r.top,b=[],g=p=>!a||p.right>a.left&&p.left<a.right&&p.bottom>a.top&&p.top<a.bottom,y=ru(document.documentElement.lang),E=document.createRange(),N=(p,v,M=!1,x=getComputedStyle(p),H)=>{if(s?.(p)||x.display==="none"||x.visibility==="hidden")return;let Q=v*Number(x.opacity);if(Q<.01)return;if(!M&&p!==t&&(x.position==="fixed"||x.position==="sticky")){b.push({element:p,opacity:v}),c?.pinned.push(p);return}let A=()=>{let $=/flex|grid/.test(x.display),B=[];for(let Z of p.childNodes){if(!(Z instanceof Element)){B.push({node:Z,childStyle:null,layer:1,z:0});continue}let J=getComputedStyle(Z),P;if(J.position!=="fixed"&&J.position!=="sticky"&&J.display!=="contents"&&(P=Z.getBoundingClientRect(),Ci(P)||!g(P)))continue;let[z,V]=tu(J,$);B.push({node:Z,childStyle:J,layer:z,z:V,rect:P})}B.sort((Z,J)=>Z.layer-J.layer||Z.z-J.z);for(let{node:Z,childStyle:J,rect:P}of B)J?N(Z,Q,!1,J,P):Z.nodeType===Node.TEXT_NODE&&(e.globalAlpha=Q,Qc(e,Z,x,f,h,y,g,E))};if(x.display==="contents"){A();return}let ee=H??p.getBoundingClientRect();if(Ci(ee)||!g(ee))return;if(c){if(M)c.touched=!0;else if(!c.loose){let $=p.style;c.loose=x.animationName!=="none"||x.backgroundImage!=="none"&&x.backgroundAttachment.includes("fixed")||!!$&&!!($.transform||$.translate||$.rotate||$.scale)}}let we={x:ee.left-f,y:ee.top-h,w:ee.width,h:ee.height},ge=nu(x.clipPath,we);ge&&(e.save(),e.clip(ge));try{w(p,x,ee,we,Q,A)}finally{ge&&e.restore()}},w=(p,v,M,x,H,Q)=>{let A=Math.min(parseFloat(v.borderTopLeftRadius)||0,M.width/2,M.height/2),ee=/blur\(([\d.]+)px\)/.exec(v.backdropFilter);ee&&eu(e,x,A,Number(ee[1])),e.globalAlpha=H;let we=v.backgroundClip!=="text";if(we&&Wr(v.backgroundColor)&&(e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,A),e.fillStyle=v.backgroundColor,e.fill()),we&&v.backgroundImage!=="none"){let B={...x};a&&(B.x=Math.max(x.x,a.left-f),B.y=Math.max(x.y,a.top-h),B.w=Math.min(x.x+x.w,a.right-f)-B.x,B.h=Math.min(x.y+x.h,a.bottom-h)-B.y);let Z=v.backgroundAttachment.includes("fixed")?{x:-f,y:-h,w:innerWidth,h:innerHeight}:x;e.save(),e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,A),e.clip(),Jc(e,v,Z,B,i),e.restore()}let ge=parseFloat(v.borderTopWidth)||0;if(ge>0&&v.borderTopStyle!=="none"&&Wr(v.borderTopColor)&&(e.beginPath(),e.roundRect(x.x+ge/2,x.y+ge/2,x.w-ge,x.h-ge,Math.max(0,A-ge/2)),e.lineWidth=ge,e.strokeStyle=v.borderTopColor,e.setLineDash(v.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),p instanceof SVGSVGElement){Kc(e,p,v.color,x,i,l);return}if(p instanceof HTMLCanvasElement){p.width&&p.height&&yr(p)&&e.drawImage(p,x.x,x.y,x.w,x.h);return}if(p instanceof HTMLImageElement){let B=p.currentSrc||p.src;if(!B)return;let Z=p.complete&&p.naturalWidth&&yr(p,B)?p:Ai(B);To(Z,i)&&yr(Z,B)&&ki(e,Z,Z.naturalWidth,Z.naturalHeight,x,A,v);return}if(p instanceof HTMLVideoElement){p.readyState>=2&&p.videoWidth&&yr(p,p.currentSrc)&&ki(e,p,p.videoWidth,p.videoHeight,x,A,v);return}let $=p!==t&&v.overflow!=="visible"&&p!==document.body&&p!==document.documentElement;$&&(e.save(),e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,A),e.clip()),Q(),$&&e.restore()};N(t,1);for(let p=0;p<b.length;p++){if(o){let v=b[p].element.getBoundingClientRect();if(!(v.right>o.left&&v.left<o.right&&v.bottom>o.top&&v.top<o.bottom))continue}N(b[p].element,b[p].opacity,!0)}e.globalAlpha=1}function xa(e,t,n,r,a){Hn(e,t,{...a,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}function Bt(e,t,{omega:n,zeta:r},a){let o=e.x-t;if(r>.9995){let l=e.v+n*o,c=Math.exp(-n*a);e.x=t+(o+l*a)*c,e.v=(e.v-n*l*a)*c}else{let l=n*Math.sqrt(1-r*r),c=(e.v+r*n*o)/l,f=Math.exp(-r*n*a),h=Math.cos(l*a),b=Math.sin(l*a),g=(o*h+c*b)*f;e.x=t+g,e.v=f*l*(c*h-o*b)-r*n*g}let s=Math.max(1,Math.abs(t)),i=Math.abs(e.x-t)<5e-4*s&&Math.abs(e.v)<.005*s;return i&&(e.x=t,e.v=0),!i}var Ur={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ot={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Ao={...Ur,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},au={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Li={...Ur,stack:3.5,hold:.5},Wh={...Ao,stack:Li.stack,hold:Li.hold},mn={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},ln={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},xt={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},qn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Lo(e){return qn.on?Math.min(Math.max(qn.reach*e,qn.reachMin),Math.max(qn.reachMin,qn.reachMax)):0}var In={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Co=new WeakSet;var Ni=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Pi(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var ut=(e,t,n)=>e+(t-e)*n,U=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ln=(e,t,n)=>{let r=U((n-e)/(t-e));return r*r*(3-2*r)},Qn=(e,t,n)=>[ut(e[0],t[0],n),ut(e[1],t[1],n),ut(e[2],t[2],n)],Bi=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,ou=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function ir(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(ou(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var kr=120,Fi=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],su=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,iu=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function lu(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(u,d)=>{let T=t.createShader(u);return T?(t.shaderSource(T,d),t.compileShader(T),T):null},r=n(t.VERTEX_SHADER,su),a=n(t.FRAGMENT_SHADER,iu),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){for(let u of[r,a])t.getShaderParameter(u,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(u));return null}t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i=()=>{let u=document.createElement("canvas");return{canvas:u,ctx:u.getContext("2d")}},l=u=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,u?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=u=>{let d=t.createTexture();return t.bindTexture(t.TEXTURE_2D,d),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),l(u),u&&t.generateMipmap(t.TEXTURE_2D),d},f=i(),h=(u,d,T,k)=>{let m=d.width,S=d.height;if(!u.tex||u.w!==m||u.h!==S?(u.tex&&t.deleteTexture(u.tex),u.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,u.tex),l(T),t.texStorage2D(t.TEXTURE_2D,T?Math.floor(Math.log2(Math.max(m,S)))+1:1,t.RGBA8,m,S),u.w=m,u.h=S,k=null):t.bindTexture(t.TEXTURE_2D,u.tex),k&&f.ctx){let C=Math.min(m,Math.max(f.canvas.width,k.w)),W=Math.min(S,Math.max(f.canvas.height,k.h));(f.canvas.width!==C||f.canvas.height!==W)&&(f.canvas.width=C,f.canvas.height=W),k={x:Math.min(k.x,m-C),y:Math.min(k.y,S-W),w:C,h:W};let _=f.ctx;_.globalCompositeOperation="copy",_.imageSmoothingEnabled=!1,_.drawImage(d,k.x,k.y,k.w,k.h,0,0,k.w,k.h),t.texSubImage2D(t.TEXTURE_2D,0,k.x,S-k.y-k.h,t.RGBA,t.UNSIGNED_BYTE,f.canvas)}else k=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,d);return T&&t.generateMipmap(t.TEXTURE_2D),k??null},b=i(),g=i();if(!b.ctx||!g.ctx)return null;let y=12,E=new Map,N=0,w=(u,d)=>{let T=i();return T.canvas.width=u,T.canvas.height=d,T},p=(u,d,T,k)=>{let m=`${u}x${d}|${T}x${k}`,S=E.get(m);if(!S){if(E.size>=y){let C="",W=1/0;for(let[Y,L]of E)L.used<W&&([C,W]=[Y,L.used]);let _=E.get(C);for(let Y of _?[_.back,_.front]:[])Y&&(Y.canvas.width=Y.canvas.height=0);E.delete(C)}E.set(m,S={back:w(u,d),front:null,used:0})}return T&&!S.front&&(S.front=w(T,k)),S.used=++N,S},v={most:2},M=(u,d)=>{let T=u.refraction;if(!T||u.blob?.material||U(T.blurMix??1)<1)return 0;let k=Math.max(0,T.blur??0)*Math.min(1,Math.max(.05,u.tune?.frostEdge??1))*d;return k>0?U(Math.floor(Math.log2(k*.8)-.5),0,v.most):0},x=new Map,H=i();if(!H.ctx)return null;let Q=[],A=new Map,ee=.5,we=400,ge=2e3,$=!1,B=!1,Z={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Z.front),t.activeTexture(t.TEXTURE0);let J=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(o,"uBack"),0),t.uniform1i(t.getUniformLocation(o,"uFront"),1),t.uniform1i(t.getUniformLocation(o,"uAround"),2);let P={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(o,"uFrostPic"),3);let z=t.getUniformLocation(o,"uFrostPass"),V=0,K={tex:null,fbo:null,w:0,h:0,broken:!1},Me=(u,d)=>{if(K.broken)return!1;if(K.tex&&K.w>=u&&K.h>=d)return!0;let T=Math.max(K.w,u),k=Math.max(K.h,d);return K.tex&&t.deleteTexture(K.tex),K.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,K.tex),l(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,T,k),K.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,K.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,K.tex,0),K.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),K.w=T,K.h=k,!K.broken},xe=new Map,G=u=>(xe.has(u)||xe.set(u,t.getUniformLocation(o,u)),xe.get(u)??null),X=[],de=[],ke=[],R=(u,d,T,k,m)=>{de.push(u),ke.push(T===void 0?1:k===void 0?2:m===void 0?3:4),X.push(d,T??0,k??0,m??0)},Re=new Map,Ce=()=>{for(let u=0;u<de.length;u++){let d=u*4,T=X[d],k=X[d+1],m=X[d+2],S=X[d+3],C=Re.get(de[u]);if(C&&C[0]===T&&C[1]===k&&C[2]===m&&C[3]===S)continue;C?[C[0],C[1],C[2],C[3]]=[T,k,m,S]:Re.set(de[u],C=[T,k,m,S]);let W=G(de[u]);ke[u]===1?t.uniform1f(W,T):ke[u]===2?t.uniform2f(W,T,k):ke[u]===3?t.uniform3f(W,T,k,m):t.uniform4f(W,T,k,m,S)}},Ae=new WeakMap,Qe=new Set,Le=window.matchMedia("(prefers-reduced-motion: reduce)"),st=!1,gt=document.createElement("canvas");gt.width=gt.height=1;let I=gt.getContext("2d",{willReadFrequently:!0}),O=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,oe=new Map,dt=u=>{if(!I)return[1,1,1,1];let d=O.test(u)&&!/currentcolor/i.test(u),T=d?oe.get(u):void 0;if(T)return[T[0],T[1],T[2],T[3]];let k=document.createElement("span");k.style.color=u,document.body.appendChild(k);let m=getComputedStyle(k).color;k.remove(),I.clearRect(0,0,1,1),I.fillStyle=m,I.fillRect(0,0,1,1);let[S,C,W,_]=I.getImageData(0,0,1,1).data;return d&&(oe.size>400&&oe.clear(),oe.set(u,[S/255,C/255,W/255,_/255])),[S/255,C/255,W/255,_/255]},Pe={x:0,y:0,active:!1,moved:!1,mix:0},Ge={x:0,y:0,over:null,id:-1},qe=new Map,Ke=!1,Et=u=>u.canvas.parentElement,Kt=u=>!!u.blob&&Math.abs(Ge.x-(u.sx-u.bodyX+u.blob.x))<=u.blob.hx&&Math.abs(Ge.y-(u.sy+u.blob.y))<=u.blob.hy,et=(u,d)=>{if((Math.abs(Ge.x-d.sx)>d.hx||Math.abs(Ge.y-d.sy)>d.hy)&&!Kt(d))return!1;if(d.free)return!0;let T=Et(u);return!!T&&Ge.over instanceof Node&&T.contains(Ge.over)&&!T.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ie=u=>{let d=Et(u);for(let[T,k]of qe){let m=Et(T);if(T!==u&&!k.free&&T.visible&&d&&m&&m!==d&&d.contains(m)&&et(T,k))return!1}return!0},bt=(u,d,T)=>{let k=qe.get(u);if(!k)return!1;let m=k.press||k.key,S=mn.on&&m?mn.press:0;if(T){let C=k.glow.x!==S;return k.glow.x=S,k.glow.v=0,C}return Bt(k.glow,S,m?{omega:2*Math.PI/Math.max(mn.rise,.01),zeta:U(1-mn.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(mn.fade,.01),zeta:1},d)},tt=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ht=new Map,Ot=(u,d=!1)=>{if(d)return{...Ot(u),...au};if(u<=0)return Ur;if(u>=1)return Ao;let T={...Ur};for(let k of Object.keys(T))T[k]=ut(Ur[k],Ao[k],u);return T},zt=(u,d,T,k,m,S=!1,C=!1)=>{let W=Et(u);if(!W)return null;let _=ht.get(u);_||ht.set(u,_={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let Y=W.getBoundingClientRect();_.glow.x<.08&&(_.spread.x=_.spread.v=0),_.x=d===void 0?0:U(d-(Y.left+Y.width/2),-Y.width/2,Y.width/2),_.y=T===void 0?0:U(T-(Y.top+Y.height/2),-Y.height/2,Y.height/2),_.choice=!!k,_.halo=S,_.brief=C,_.height=(k??m??W).offsetHeight,_.small=k?0:1-Ln(2,2.4,(m??W).offsetWidth/Math.max(_.height,1));let L=Ot(_.small,_.brief);return _.level=Math.min(Math.max(_.glow.x,0)+(k?L.select:1),L.stack),_.hold=L.hold,Xe(),_},Te=(u,d,T)=>{let k=ht.get(u);if(!k)return!1;if(T){let Y=k.glow.x!==0;return k.glow.x=k.glow.v=k.spread.x=k.spread.v=k.hold=0,Y}let m=k.by!==-1||k.key||k.hold>0,S=k.hold>0;k.hold=Math.max(0,k.hold-d);let C=Ot(k.small,k.brief),W=Bt(k.glow,m?k.level:0,{omega:m?C.riseSpeed:C.fadeSpeed,zeta:1},d),_=Bt(k.spread,m||k.glow.x>.004?1:0,{omega:C.spreadSpeed,zeta:1},d);return S||W||_&&k.glow.x>.004},mt=u=>{let d=ht.get(u);if(!d||d.glow.x<=.004)return;let T=Ot(d.small,d.brief),k=Math.max(.5,u.grow??1),m=U(d.spread.x),S=d.choice?T.selectReach+T.selectSpread*m:T.reach+T.spread*m;return{x:d.x/k,y:d.y/k,r:d.height*S,amount:Math.max(0,d.glow.x)*T.amount,blob:1,halo:d.halo?{around:"body",amount:T.halo}:void 0}},Rt=new Map,wn=u=>{let d=Rt.get(u);return d||Rt.set(u,d={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),d},Gt=(u,d)=>{let T=u.getBoundingClientRect();return{x:T.left+T.width/2-d.x.x,y:T.top+T.height/2-d.y.x}},Rn=(u,d)=>{d.by=null,u.held=!1},xn=(u,d,T)=>{let k=Rt.get(u);if(!k&&u.grow===void 0)return!1;let m=Et(u);if(!m)return!1;let S=k??wn(u);S.by&&(u.pull!==!0||!xt.on)&&Rn(u,S);let C=1,W=1,_=!1;if(T)S.x.x=S.x.v=S.y.x=S.y.v=S.driftX=S.driftY=0;else if(S.by||S.x.x!==0||S.y.x!==0||S.x.v!==0||S.y.v!==0||S.driftX!==0||S.driftY!==0){let Ft=Math.max(m.offsetWidth,1),Nt=Math.max(m.offsetHeight,1),St=Math.max(Ft,Nt),Lt=St<=xt.smallUntil,He=0,q=0,D=S.by;if(D){let ie=Gt(m,S),Oe=Lt?D.nowX-D.x-(ie.x-D.cx):D.nowX-U(D.nowX,ie.x-Ft/2,ie.x+Ft/2),me=Lt?D.nowY-D.y-(ie.y-D.cy):D.nowY-U(D.nowY,ie.y-Nt/2,ie.y+Nt/2),De=Lt?xt.smallReach+xt.smallReachPerPx*St:Math.min(xt.reachMax,xt.reach+xt.reachPerPx*St);He=Pi(Oe,De,xt.resistance),q=Pi(me,De,xt.resistance),d>0&&(S.driftX+=((ie.x-D.lastX)/d-S.driftX)*Math.min(1,d*xt.driftIn),S.driftY+=((ie.y-D.lastY)/d-S.driftY)*Math.min(1,d*xt.driftIn)),D.lastX=ie.x,D.lastY=ie.y}else S.driftX=Math.abs(S.driftX)<1?0:S.driftX*Math.exp(-d*xt.driftOut),S.driftY=Math.abs(S.driftY)<1?0:S.driftY*Math.exp(-d*xt.driftOut);let ne=D?{omega:2*Math.PI/(xt.follow+xt.followPerPx*D.size),zeta:1}:{omega:2*Math.PI/xt.release,zeta:1-xt.releaseBounce},ve=Bt(S.x,He,ne,d),_e=Bt(S.y,q,ne,d),Ve=Lt?xt.smallStretchMax:xt.stretchMax,ae=(ie,Oe,me)=>Math.min(Ve,xt.stretch*Math.abs(ie.x)/Oe+xt.stretchPerSpeed*Math.abs(ie.v)+xt.stretchPerDrift*Math.abs(me)),nt=ae(S.x,Ft,S.driftX),Fe=ae(S.y,Nt,S.driftY);C=(1+nt)/Math.sqrt(1+Fe),W=(1+Fe)/Math.sqrt(1+nt),_=!!D||ve||_e||S.driftX!==0||S.driftY!==0}let Y=Math.abs(S.x.x)>.01||Math.abs(S.y.x)>.01,L=`${S.x.x.toFixed(3)}px`,ye=`${S.y.x.toFixed(3)}px`,fe=Y?S.own?`calc(${S.own[0]} + ${L}) calc(${S.own[1]??"0px"} + ${ye})`:`${L} ${ye}`:"",te=u.grow??1,Ue=Math.abs(C-1)<1e-4&&Math.abs(W-1)<1e-4,kt=Ue?te===1?"":te.toFixed(4):`${(te*C).toFixed(5)} ${(te*W).toFixed(5)}`;(fe!==S.moved||kt!==S.scaled)&&(_=!0),fe!==S.moved&&(m.style.translate=S.moved=fe),kt!==S.scaled&&(m.style.scale=S.scaled=kt);let ue=u.pulled??(u.pulled={x:0,y:0,sx:1,sy:1});return ue.x=Y?S.x.x:0,ue.y=Y?S.y.x:0,ue.sx=Ue?1:C,ue.sy=Ue?1:W,_},F=u=>{let d=Pe.x-u.screenX,T=Pe.y-u.screenY,k=Math.hypot(d,T),m=u.cursorLight?Pe.mix:0;return{aim:m>0&&k>.5?Math.round(Math.atan2(T,d)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:m}},be=(u,d)=>{let T=mn.on&&d.pointerLight!==!1?U(u.glow.x):0;if(T<=0)return null;let k=.2126*d.surface[0]+.7152*d.surface[1]+.0722*d.surface[2],m=u.onBlob&&u.blob?Math.max(u.blob.hx,u.blob.hy):Math.max(d.hx,d.hy),S=U(mn.size*2*m,mn.sizeMin,Math.max(mn.sizeMin,mn.sizeMax));return[u.x,u.y,S,T*U(ut(mn.strengthDark,mn.strength,Ln(.25,.6,k)))]},se=4,ze=Array.from({length:se},(u,d)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(T=>`${T}[${d}]`)),Be=Array.from({length:se},(u,d)=>`uNearPair[${d}]`),Ye=ze[0].length*4+2,le=u=>u.refraction?u.strength*Math.max(0,u.tune?.mirror??1)*U((1-u.refraction.frost)/.4):0,he=u=>{let d=u.reflection?U(u.reflection.height*ot.reach,ot.reachMin,Math.max(ot.reachMin,ot.reachMax)):0;return{deep:Math.max(.01,ot.depth)*Math.max(1,Math.min(u.hx,u.hy,d||1/0)),reach:le(u)>0&&u.reflection?d:0,soft:Math.max(0,ot.soft)*d}},ce=new Map,it=new Set,Tt=!1,yn=(u,d)=>{let T=Et(u);if(!T||!d||d.width<2||d.height<2)return null;let k=d.scale&&d.scale>0?d.scale:1,m=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)),S=d.refraction?(d.band??0)*d.unit:0;return{v:u,m:d,host:T,g:k,sx:d.screenX,sy:d.screenY,x:d.screenX+d.bodyX*k,y:d.screenY,hx:Math.max(d.hx,.5*d.unit)*k,hy:Math.max(d.hy,.5*d.unit)*k,r:m*k,fr:Math.min(Math.max(m,S),Math.max(0,Math.min(d.hx,d.hy)-.5))*k,rest:kr*d.unit*k,du:d.unit*k}},an=(u,d,T,k,m)=>{let S=1/u.du,C=d.m,W=C.refraction,_=C.border?Math.max(0,C.borderWidth??1):0,Y=C.border??C.color;m.push((d.x-u.sx)*S,(d.y-u.sy)*S,d.hx*S,d.hy*S),m.push(d.r*S,d.fr*S,Math.max(T*S,.001),Math.max(C.bevel,2)*d.du*S),m.push(C.color[0],C.color[1],C.color[2],W?U(W.frost):0),m.push(Y[0],Y[1],Y[2],_>0?U(C.borderAlpha??1):0),m.push((W?.refract??0)*d.du*S,W?1:0,_*d.g*S,F(C).aim),m.push(C.shadow*C.strength,C.shadowSoftness*d.du*S,C.shadowOffset*d.du*S,d.du*S);let L=he(C),ye=le(u.m);m.push(L.deep*d.g*S,L.reach*d.g*S,L.soft*d.g*S,ye>0?le(C)/ye:0);let fe=C.glow??mt(d.v);fe?m.push((d.sx+fe.x*d.g-u.sx)*S,(d.sy+fe.y*d.g-u.sy)*S,fe.r*d.g*S,Math.max(0,fe.amount)):m.push(0,0,1,0);let te=qe.get(d.v),Ue=te?be(te,C):null;Ue?m.push((d.sx+Ue[0]*d.g-u.sx)*S,(d.sy+Ue[1]*d.g-u.sy)*S,Ue[2]*d.g*S,Ue[3]):m.push(0,0,1,0),m.push(u.host.compareDocumentPosition(d.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,k)},Ee=u=>{let d=[],T=new Set;for(let C of Qe){if(C.button!==!0||!C.visible)continue;T.add(C);let W=u.get(C);W===void 0&&u.set(C,W=C.lens(!1));let _=yn(C,W);_&&d.push(_)}it=T;let k=new Set,m=new Set,S=new Set;for(let C of d){let W=[];for(let fe of d){if(fe===C||C.host.contains(fe.host)||fe.host.contains(C.host))continue;let te=Lo(Math.min(C.rest,fe.rest));if(te<=0)continue;let Ue=Math.max(Math.abs(fe.x-C.x)-C.hx-fe.hx,Math.abs(fe.y-C.y)-C.hy-fe.hy),kt=te*(1-Ln(.5,1,Ue/te));kt>.05&&W.push({b:fe,gap:Ue,k:kt,join:(1-Ln(te/4,te/2,Ue))*U(qn.light)})}W.sort((fe,te)=>fe.gap-te.gap);let _=[],Y=[];for(let{b:fe,k:te,join:Ue}of W.slice(0,se))an(C,fe,te,Ue,_),Y.push(fe.host);let L=ce.get(C.v);((L?.length??0)!==_.length||_.some((fe,te)=>fe!==L[te]))&&k.add(C.v),_.length?(ce.set(C.v,_),S.add(C.v)):ce.delete(C.v);let ye=C.v.near??[];(ye.length!==Y.length||Y.some(fe=>!ye.includes(fe)))&&(C.v.near=Y.length?Y:void 0,m.add(C.v))}for(let C of[...ce.keys()])S.has(C)||(ce.delete(C),k.add(C));return{changed:k,regrouped:m}},Wt={grain:32,most:.85},yt=(u,d,T,k,m,S)=>{let C=d.refraction;if(!C?.part||S||(C.blur??0)>0||(C.radial??0)>0||C.bezel&&C.bezel.depth>0||C.magnify<=-1||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length||u.button===!0&&qn.on&&ce.get(u)?.length)return null;let W=d.unit,_=C.magnify>=0?1:1/(1+C.magnify),Y=Math.max(d.hx,W/2)+2,L=Math.max(d.hy,W/2)+2,ye=Math.abs(C.refract)*(1+.35*Math.abs(C.dispersion))*W,fe=Math.max(C.blurCenter,C.blurEdge)+Math.log2(Math.max(W*T/2.27,.001)),te=2**(Math.ceil(Math.max(fe,0))+2)+4,Ue=(St,Lt,He)=>{let q=Math.max(0,Math.floor(U(St*T,0,He)-te)),D=Math.min(He,Math.ceil(U(Lt*T,0,He)+te)),ne=Math.min(He,Math.ceil((D-q)/Wt.grain)*Wt.grain);return[Math.max(0,Math.min(q,He-ne)),ne]},[kt,ue]=Ue(d.cx+Math.min(0,_*(d.bodyX-Y))-ye,d.cx+Math.max(0,_*(d.bodyX+Y))+ye,k),[Ft,Nt]=Ue(d.cy-_*L-ye,d.cy+_*L+ye,m);return ue*Nt<Wt.most*k*m?{x:kt,y:Ft,w:ue,h:Nt}:null},vt=(u,d)=>!u||!!d&&u.x<=d.x&&u.y<=d.y&&u.x+u.w>=d.x+d.w&&u.y+u.h>=d.y+d.h,Dt={pad:3,most:.85},Ct=(u,d,T,k,m,S)=>{if(m||S||u.blob||u.droplet&&u.droplet.r>0||u.droplets?.length)return null;let C=u.unit,W=Math.max(u.hx/C,.5),_=Math.max(u.hy/C,.5),Y=W,L=_,ye=_;if(u.shadow*u.strength>0){let St=u.shadowSoftness,Lt=u.shadowOffset;if(!(St>0)||!Number.isFinite(Lt))return null;Y=W+1.5*St,L=_+Math.max(0,St-Lt,1.5*St-1.6*Lt),ye=_+Math.max(0,St+Lt,1.5*St+1.6*Lt)}let fe=C*d,te=(u.cx+u.bodyX)/C,Ue=u.cy/C,kt=Math.max(0,Math.floor((te-Y)*fe)-Dt.pad),ue=Math.min(T,Math.ceil((te+Y)*fe)+Dt.pad),Ft=Math.max(0,Math.floor((Ue-L)*fe)-Dt.pad),Nt=Math.min(k,Math.ceil((Ue+ye)*fe)+Dt.pad);return ue>kt&&Nt>Ft&&(ue-kt)*(Nt-Ft)<Dt.most*T*k?{x:kt,y:Ft,w:ue-kt,h:Nt-Ft}:null},$t=(u,d,T,k)=>{let m=k!==void 0?k:u.lens(d),S=Ae.get(u);if(S||Ae.set(u,S={sent:[],box:""}),!m||m.width<2||m.height<2){u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height),S.sent.length=0;return}let C=`${m.left}|${m.top}|${m.width}|${m.height}`;if(C!==S.box){S.box=C;let j=u.canvas.style;j.left=`${m.left}px`,j.top=`${m.top}px`,j.width=`${m.width}px`,j.height=`${m.height}px`}let W=Math.min(window.devicePixelRatio||1,2),_=Math.max(2,Math.round(m.width*W)),Y=Math.max(2,Math.round(m.height*W));(u.canvas.width!==_||u.canvas.height!==Y)&&(u.canvas.width=_,u.canvas.height=Y,S.sent.length=0);let L=m.unit,ye=m.refraction,fe=!0,te,Ue,kt=!!ye&&ye.paint.length>1,ue=M(m,W),Ft=ye?.part?yt(u,m,W,_,Y,ue):null;if(ye){te=x.get(u),te||x.set(u,te={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let j=performance.now(),pt=te.w===_&&te.h===Y&&te.skip===ue,at=vt(te.held,Ft);if(fe=!T&&pt&&at&&j-te.at<J,!fe){let rt=ue?Math.max(2,Math.ceil(_/2**ue)):_,En=ue?Math.max(2,Math.ceil(Y/2**ue)):Y,Ht=p(rt,En,kt?_:0,kt?Y:0);Ht.back.ctx.setTransform(1,0,0,1,0,0),Ht.back.ctx.clearRect(0,0,rt,En),ue?Ht.back.ctx.setTransform(rt/m.width,0,0,En/m.height,0,0):Ht.back.ctx.setTransform(W,0,0,W,0,0),kt&&Ht.front&&(Ht.front.ctx.setTransform(1,0,0,1,0,0),Ht.front.ctx.clearRect(0,0,_,Y),Ht.front.ctx.setTransform(W,0,0,W,0,0)),fe=ye.paint(Ht.back.ctx,(Ht.front??g).ctx)===!1&&pt&&at,fe||(Ue=Ht,te.w=_,te.h=Y,te.skip=ue,te.at=j)}}X.length=de.length=ke.length=0;let Nt=ye?U((1-ye.frost)/.4):0,St=m.strength*Math.max(0,m.tune?.mirror??1)*Nt,Lt=St>.001?m.reflection:void 0;if(d&&m.reflection&&!Lt){let j=A.get(u);j&&(j.due=!0)}let He;if(Lt){let j=A.get(u);j||A.set(u,j={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let pt=j,at=U(Lt.height*ot.reach,ot.reachMin,Math.max(ot.reachMin,ot.reachMax)),rt=Math.max(2,Math.ceil((m.width+2*at)*ee)),En=Math.max(2,Math.ceil((m.height+2*at)*ee)),Ht=performance.now();if((d||Lt.live&&T||j.w!==rt||j.h!==En||j.reach!==at)&&(j.due=!0),j.due&&j.w&&$&&!Lt.live&&Ht-j.at<ge)j.busy=!0;else if(j.due&&j.w&&Ht-j.at<we)j.timer||(j.timer=window.setTimeout(()=>{pt.timer=0,A.get(u)===pt&&(u.repaint=!0,Xe())},we-(Ht-j.at)));else if(j.due){j.due=!1,(H.canvas.width!==rt||H.canvas.height!==En)&&(H.canvas.width=rt,H.canvas.height=En);let hn=H.ctx;hn.setTransform(1,0,0,1,0,0),hn.clearRect(0,0,rt,En),hn.setTransform(ee,0,0,ee,at*ee,at*ee),Lt.paint(hn,at),He=j,j.w=rt,j.h=En,j.at=Ht,j.left=m.left,j.top=m.top,j.reach=at,Q.push(j),fe=!1}R("uAroundBox",(j.left-m.left-j.reach)/L,(j.top-m.top-j.reach)/L,j.w/ee/L,j.h/ee/L),R("uAroundScale",ee*L),R("uReach",at/L)}else R("uAroundBox",0,0,1,1),R("uAroundScale",1),R("uReach",0);R("uTextured",ye?1:0),R("uRefract",ye?.refract??0),R("uMag",ye?.magnify??0),R("uDisp",ye?.dispersion??0),R("uBlurCenter",ye?.blurCenter??0),R("uBlurEdge",ye?.blurEdge??0),R("uBlurShift",Math.log2(Math.max(L*W/2.27,.001))),R("uFrost",ye?.frost??0),R("uBackSkip",ue),R("uFrostBlur",Math.max(0,ye?.blur??0)/L),R("uFrostMix",U(ye?.blurMix??1));let q=Math.max(0,ye?.radial??0);R("uRadial",q*window.innerWidth/L,q*window.innerHeight/L);let D=ye?.bezel&&ye.bezel.depth>0?ye.bezel:void 0;R("uBezel",D?D.depth/L:0,D?D.bend/L:0,D?U(D.zoom??1,.25,8):1,D?Math.max(0,D.split??0):0),R("uBezelShine",D?U(D.shine??0):0),R("uCssPx",1/L),R("uSize",_,Y),R("uUnit",L*W),R("uDevicePx",1/(L*W)),R("uCenter",m.cx/L,m.cy/L),R("uHalf",Math.max(m.hx/L,.5),Math.max(m.hy/L,.5));let ne=Math.max(0,Math.min(m.radius,m.hx-.5,m.hy-.5)/L);R("uRadius",ne);let ve=ye?D?D.depth/L:m.band??0:0;R("uBand",ve);let _e=j=>Math.min(Math.max(j,ve),Math.max(0,(Math.min(m.hx,m.hy)-.5)/L));R("uFieldRadius",_e(ne));let[Ve,ae,nt,Fe]=m.corners?m.corners.map(j=>Math.max(0,Math.min(j,m.hx-.5,m.hy-.5)/L)):[ne,ne,ne,ne];R("uCorners",Ve,ae,nt,Fe),R("uFieldCorners",_e(Ve),_e(ae),_e(nt),_e(Fe)),R("uBodyX",m.bodyX/L),R("uDrop",(m.droplet?.x??0)/L,(m.droplet?.r??0)/L,(m.droplet?.k??0)/L);let ie=m.droplets,Oe=ie?Math.min(Fi.length,ie.length):0;R("uDropCount",Oe);for(let j=0;j<Oe;j++)R(Fi[j],ie[j].x/L,ie[j].y/L,ie[j].r/L,ie[j].k/L);let me=m.blob;R("uBlob",(me?.x??0)/L,(me?.y??0)/L,(me?.hx??0)/L,(me?.hy??0)/L),R("uBlobShape",(me?.r??0)/L,(me?.k??0)/L),R("uBlobNeck",(me?.neck?.x??0)/L,(me?.neck?.w??0)/L),R("uBlobFade",me?.fade?.amount??0,me?.fade?.reach??.5);let De=me?.material;R("uBlobMat",U(De?.frost??0),Math.max(0,De?.blur??0)/L,Math.max(.05,De?.bendCurve??1.6),.35*Math.max(.05,De?.bendDepth??1)),R("uBlobLine",Math.max(0,De?.borderWidth??0)/L,U(De?.borderAlpha??0),De?1:0,U(De?.borderShade??1));let Ze=De?.color??m.color;R("uBlobLook",Ze[0],Ze[1],Ze[2],Math.max(0,De?.saturation??m.tune?.saturation??1)),R("uBevel",Math.max(m.bevel,2));let We=m.tune??{};R("uRim",.55*m.strength*(We.rim??1)),R("uCaustic",.08*m.strength*(We.caustic??1)),R("uInner",.1*m.strength*(We.inner??1)),R("uTopRefl",.3*m.strength*(We.reflection??1)),R("uTopBase",.02*m.strength*(We.reflection??1)),R("uRimWidth",Math.max(.05,We.rimWidth??1)),R("uFresnel",.02*(We.fresnel??1));let je=m.reflection?U(m.reflection.height*ot.reach,ot.reachMin,Math.max(ot.reachMin,ot.reachMax)):0,dn=Math.max(.01,ot.depth)*Math.max(1,Math.min(m.hx,m.hy,je||1/0))/L;R("uMirror",U(ot.line)*St,ot.band*St,dn,U(ot.dim)),R("uSoft",Math.max(0,ot.soft)*je/L);let fn=Math.max(ot.near+ot.mid+ot.far,.001);R("uSeen",ot.near/fn,ot.mid/fn,ot.far/fn,Math.max(0,ot.gain)),R("uBounce",Math.max(0,ot.bounce),U(ot.tint)*Nt),R("uFall",Math.max(.05,ot.fall)),R("uUnder",Math.max(0,ot.under),Math.max(ot.under+.001,ot.underFull)),R("uBendCurve",Math.max(.05,We.bendCurve??1.6)),R("uEdgeBand",.35*Math.max(.05,We.bendDepth??1)),R("uSaturation",Math.max(0,We.saturation??1)),R("uFrostEdge",Math.max(.05,We.frostEdge??1)),R("uShadow",m.shadow*m.strength),R("uShadowSoft",m.shadowSoftness),R("uShadowOffset",m.shadowOffset),R("uShadowFlush",m.shadowFlush?1:0),R("uSurface",...m.surface),R("uColor",...m.color),R("uEdgeClear",m.edgeClear),R("uBorder",...m.border??m.color);let kn=m.outline&&m.outline.alpha>0?Math.max(0,m.outline.width):0;R("uBorderWidth",m.border?(Math.max(0,m.borderWidth??1)+kn)/L:0),R("uOutline",...m.outline?.color??m.color,kn?U(m.outline.alpha):0),R("uOutlineWidth",kn/L),R("uBorderAlpha",U(m.borderAlpha??1));let{aim:Nn,mix:$n}=F(m);R("uLightDir",Math.cos(Nn),Math.sin(Nn)),R("uLightMix",$n);let jt=m.glow??mt(u);R("uGlow",(jt?.x??0)/L,(jt?.y??0)/L,(jt?.r??0)/L,Math.max(0,jt?.amount??0)),R("uGlowHalo",jt?.halo?jt.halo.around==="blob"&&me?2:1:0,U(jt?.halo?.amount??0)),R("uGlowBlob",U(jt?.blob??1));let Je=qe.get(u),Sn=m.lightOf&&m.lightOf!==u?qe.get(m.lightOf):void 0;if(Sn)Je={...Sn,x:Sn.x+Sn.sx-Sn.bodyX-m.screenX,y:Sn.y+Sn.sy-m.screenY};else if(mn.on&&m.pointerLight!==!1){if(!Je){let pt=Et(u);Je={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!pt&&getComputedStyle(pt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},qe.set(u,Je)}Je.sx=m.screenX+m.bodyX,Je.sy=m.screenY,Je.hx=m.hx,Je.hy=m.hy,Je.bodyX=m.bodyX,Je.blob=me?{x:me.x,y:me.y,hx:me.hx,hy:me.hy}:null;let j=Je.press||Ge.id!==-1&&et(u,Je)&&Ie(u);j!==Je.press&&(Ke=!0,j&&(Je.x=Ge.x-m.screenX,Je.y=Ge.y-m.screenY,Je.onBlob=Kt(Je)&&(Math.abs(Ge.x-Je.sx)>Je.hx||Math.abs(Ge.y-Je.sy)>Je.hy))),Je.press=j}let Mn=Je?be(Je,m):null;Mn?R("uLight",Mn[0]/L,Mn[1]/L,Mn[2]/L,Mn[3]):R("uLight",0,0,1,0);let Cn=u.button===!0&&qn.on?ce.get(u):void 0,sn=Cn?Math.min(se,Cn.length/Ye):0;R("uNearCount",sn),sn&&R("uNearFade",Math.max(.01,qn.lightFade));for(let j=0;j<sn;j++){let pt=ze[j];for(let at=0;at<pt.length;at++){let rt=j*Ye+at*4;R(pt[at],Cn[rt],Cn[rt+1],Cn[rt+2],Cn[rt+3])}R(Be[j],Cn[j*Ye+Ye-2],Cn[j*Ye+Ye-1])}if(fe&&S.sent.length===X.length&&X.every((j,pt)=>j===S.sent[pt]))return;S.sent=X.slice(),(e.width<_||e.height<Y)&&(e.width=Math.max(e.width,_),e.height=Math.max(e.height,Y)),t.viewport(0,0,_,Y),t.activeTexture(t.TEXTURE0),te&&Ue?te.held=h(te.back,Ue.back.canvas,!0,Ft):t.bindTexture(t.TEXTURE_2D,te?.back.tex??Z.back),t.activeTexture(t.TEXTURE1),te&&Ue?.front&&kt?h(te.front,Ue.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,kt&&te?.front.tex||Z.front),t.activeTexture(t.TEXTURE2),He?h(He.pic,H.canvas,!0):t.bindTexture(t.TEXTURE_2D,Lt&&A.get(u)?.pic.tex||Z.back),Ce();let Ut=ye&&!me?.material?Math.max(0,ye.blur??0)*Math.min(1,Math.max(.05,We.frostEdge??1))*W:0,Pt=Ut>=P.sigma&&4*m.hx*m.hy*W*W>=P.area?Math.min(P.most,Math.floor(Ut/P.texel)):0,lt=Pt>=2?Math.ceil(_/Pt)+1:0,An=Pt>=2?Math.ceil(Y/Pt)+1:0;if(Pt>=2&&Me(lt,An)){let j=1/(Pt*K.w),pt=1/(Pt*K.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Z.front),t.bindFramebuffer(t.FRAMEBUFFER,K.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,lt,An),t.uniform4f(z,1,Pt,j,pt),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,_,Y),t.bindTexture(t.TEXTURE_2D,K.tex),t.uniform4f(z,2,Pt,j,pt),V=2}else V&&(t.uniform4f(z,0,1,0,0),V=0);let wt=Ct(m,W,_,Y,sn,!!jt?.halo);wt&&(t.enable(t.SCISSOR_TEST),t.scissor(wt.x,Y-wt.y-wt.h,wt.w,wt.h)),t.drawArrays(t.TRIANGLES,0,3),u.ctx.clearRect(0,0,_,Y),wt?(t.disable(t.SCISSOR_TEST),u.ctx.drawImage(e,wt.x,e.height-Y+wt.y,wt.w,wt.h,wt.x,wt.y,wt.w,wt.h)):u.ctx.drawImage(e,0,e.height-Y,_,Y,0,0,_,Y),u.drawn?.()},un=new Set,on=u=>{let d=!1;for(let T of[...un])T(u)?d=!0:un.delete(T);return d},Yt=!1,Tn=0,Jt=u=>{let d=Tn?Math.min((u-Tn)/1e3,.03333333333333333):.016666666666666666;Tn=u,Yt=on(d),Yt?requestAnimationFrame(Jt):Tn=0},Pn=()=>{Yt||!un.size||(Yt=!0,requestAnimationFrame(Jt))},Qt=0,en=0,On=u=>{if(Qt=0,st)return;let d=en?Math.min((u-en)/1e3,1/30):1/60;en=u;let T=Le.matches,k=Pe.active&&!T?1:0,m=Pe.mix;Pe.mix+=(k-Pe.mix)*Math.min(1,d*6),Math.abs(Pe.mix-k)<.002&&(Pe.mix=k);let S=Pe.moved||Pe.mix!==m;Pe.moved=!1;let C=Pe.mix!==k;$=B||C,on(d)&&(C=$=!0);let W=qn.on;if(!W&&ce.size){for(let L of ce.keys())L.near=void 0,L.dirty=!0;ce.clear()}let _=[],Y=Tt;Tt=!1;for(let L of Qe){let ye=L.step(d,T),fe=xn(L,d,T),te=ye||fe,Ue=bt(L,d,T),kt=Te(L,d,T),ue=Ue||kt;(te||ue)&&(C=$=!0);let Ft=W&&L.button===!0;if(Ft&&L.visible!==it.has(L)&&(Y=!0),!L.visible)continue;let Nt=L.repaint===!0;if(te||ue||L.dirty||Nt||S){let St=L.dirty;L.dirty=!1,L.repaint=!1,Ft?_.push({v:L,refresh:St,repaint:te||St||Nt}):$t(L,St,te||St||Nt)}}if(W&&(_.length||Y)){let L=new Map;for(let te of _)L.set(te.v,te.v.lens(te.refresh));let{changed:ye,regrouped:fe}=Ee(L);for(let te of _)$t(te.v,te.refresh,te.repaint||fe.has(te.v),L.get(te.v));for(let te of ye)te.visible&&!_.some(Ue=>Ue.v===te)&&$t(te,!1,fe.has(te),L.get(te))}if(Ke&&(C=!0),Ke=!1,C)for(let L of Q)L.busy=!0;if(Q.length=0,B=C,C)Xe();else{Qt||(en=0);let L=!1;for(let[ye,fe]of A)fe.busy&&(fe.busy=!1,fe.due=!0,fe.at=0,ye.repaint=!0,L=!0);L&&Xe()}},Xe=()=>{!Qt&&!st&&(Qt=requestAnimationFrame(On))},At=()=>{for(let u of Qe)u.dirty=!0;Xe()};window.addEventListener("pointermove",u=>{u.pointerType==="mouse"&&(Pe.x=u.clientX,Pe.y=u.clientY,Pe.active=!0,Pe.moved=!0,Xe())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Pe.active=!1,Pe.moved=!0,Xe()}),window.addEventListener("pointerdown",u=>{if(!xt.on||u.button!==0||Le.matches||!(u.target instanceof Node)||Co.has(u))return;let d=null,T=null;for(let S of Qe){let C=Et(S);if(!(S.pull!==!0||!C||!C.contains(u.target)||C.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Rt.get(S)?.by)return;(!T||T.contains(C))&&(d=S,T=C)}}if(!d||!T)return;let k=wn(d);if(!k.moved){let S=getComputedStyle(T).translate;k.own=!S||S==="none"?null:S.split(" ")}let m=Gt(T,k);k.by={id:u.pointerId,x:u.clientX,y:u.clientY,nowX:u.clientX,nowY:u.clientY,cx:m.x,cy:m.y,lastX:m.x,lastY:m.y,size:Math.max(T.offsetWidth,T.offsetHeight)},k.driftX=k.driftY=0,d.held=!0,Xe()},{passive:!0,capture:!0}),window.addEventListener("pointermove",u=>{for(let d of Rt.values())d.by?.id===u.pointerId&&(d.by.nowX=u.clientX,d.by.nowY=u.clientY,Xe())},{passive:!0,capture:!0});let Yn=u=>{for(let[d,T]of Rt)T.by?.id===u.pointerId&&(Rn(d,T),Xe())};window.addEventListener("pointerup",Yn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Yn,{passive:!0,capture:!0});let Fn=()=>{Pe.moved=!0,Xe()};window.addEventListener("pointermove",u=>{!mn.on||u.pointerId!==Ge.id||(Ge.x=u.clientX,Ge.y=u.clientY,Ge.over=u.target,Fn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{!mn.on||u.button!==0||Co.has(u)||(Ge.x=u.clientX,Ge.y=u.clientY,Ge.over=u.target,Ge.id=u.pointerId,Fn())},{passive:!0,capture:!0});let jn=u=>{if(u.pointerId===Ge.id){Ge.id=-1;for(let d of qe.values())d.press=!1;Fn()}};window.addEventListener("pointerup",jn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",jn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{if(u.button!==0||Co.has(u)||!(u.target instanceof Node))return;let d=u.target instanceof Element?u.target.closest(tt):null,T=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,k=null,m=null;for(let C of Qe){let W=Et(C);!W||W.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(C.button===!0?!(C.pressArea??W).contains(u.target):!T||C.choices===!1||!C.visible||!W.contains(T))||(!m||m.contains(W))&&(k=C,m=W)}let S=k&&zt(k,u.clientX,u.clientY,k.button===!0?void 0:T??void 0);S&&(S.by=u.pointerId)},{passive:!0,capture:!0});let Gn=u=>{for(let d of ht.values())d.by===u.pointerId&&(d.by=-1,Xe())};window.addEventListener("pointerup",Gn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Gn,{passive:!0,capture:!0});let Wn=u=>{if(u.key!==" "&&u.key!=="Enter")return;let d=u.type==="keydown";if(d&&u.repeat)return;if(!d){for(let W of ht.values())W.key=!1;return Xe()}let T=document.activeElement;if(!T)return;let k=T.closest(tt),m=k&&!k.matches('[data-disabled], [aria-disabled="true"]')?k:null,S=null,C=null;for(let W of Qe){let _=Et(W);if(!(!_||_.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(W.button===!0){if(!T.contains(W.canvas))continue;let Y=zt(W);Y&&(Y.key=!0)}else m&&W.choices!==!1&&W.visible&&_.contains(m)&&(!C||C.contains(_))&&(S=W,C=_)}if(S&&m){let W=m.getBoundingClientRect(),_=zt(S,W.left+W.width/2,W.top+W.height/2,m);_&&(_.key=!0)}Xe()};window.addEventListener("keydown",Wn,!0),window.addEventListener("keyup",Wn,!0),window.addEventListener("focusout",()=>{for(let u of ht.values())u.key=!1;Xe()},!0);let Zn=u=>{if(u.key!==" "&&u.key!=="Enter")return;let d=u.type==="keydown";if(d&&(!mn.on||u.repeat))return;let T=document.activeElement;for(let[k,m]of qe){let S=d&&!m.free&&!!T&&T.contains(k.canvas);S&&!m.key&&!m.press&&(m.x=m.bodyX,m.y=0),m.key=S}Xe()};return window.addEventListener("keydown",Zn,!0),window.addEventListener("keyup",Zn,!0),window.addEventListener("focusout",()=>{for(let u of qe.values())u.key=!1;Xe()},!0),new MutationObserver(At).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(At).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",At),window.addEventListener("resize",At,{passive:!0}),e.addEventListener("webglcontextlost",()=>{st=!0;for(let u of Qe)u.lost(),u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height);for(let[u,d]of Rt){let T=Et(u);u.held=!1,T&&d.moved&&(T.style.translate=""),T&&d.scaled&&(T.style.scale="")}Rt.clear(),Pn(),ya=void 0}),{add:u=>{Qe.add(u),Tt=!0,Xe()},remove:u=>{Qe.delete(u),qe.delete(u),ht.delete(u),u.button===!0&&(Tt=!0,Xe()),ce.delete(u),it.delete(u),u.near=void 0;let d=Rt.get(u);if(d){Rt.delete(u),u.held=!1;let m=Et(u);m&&d.moved&&(m.style.translate=""),m&&d.scaled&&(m.style.scale="")}let T=A.get(u);T&&(A.delete(u),clearTimeout(T.timer),t.deleteTexture(T.pic.tex));let k=x.get(u);k&&(x.delete(u),t.deleteTexture(k.back.tex),t.deleteTexture(k.front.tex))},wake:Xe,light:(u,d)=>{u.button===!0||d?.press?zt(u,void 0,void 0,void 0,d?.on,d?.press===!0&&u.button!==!0,d?.brief):zt(u,void 0,void 0,d?.on??Et(u)??void 0,void 0,!1,d?.brief)},lit:u=>(ht.get(u)?.glow.x??0)>.004||(qe.get(u)?.glow.x??0)>.004,drive:u=>(un.add(u),st?Pn():Xe(),()=>void un.delete(u)),resolveColor:dt}}var ya;function er(){return typeof window>"u"?null:(ya===void 0&&(ya=lu()),ya)}var tn=require("react/jsx-runtime"),zi=1.08,cu=1.04,Di=.08,uu=6,du=.25,Ii=new WeakMap;var _i=.16,Oi=.15,ka={x:24,y:20},Hr={amount:.5,in:30,out:5,even:4,back:12},Sa={after:120,apart:50},Gi=0,Wi=0;function fu(e,t){let n=()=>{let r=Math.max(Gi,Wi+Sa.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));Gi=performance.now()+Sa.apart,e(0),t()};e(window.setTimeout(n,Sa.after))}var Po=24,Fo=128,hu=`
${Ni}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function No(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((a,o)=>No(a,t[o]));if(!(0,qt.isValidElement)(e)||!(0,qt.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let a of new Set([...Object.keys(n),...Object.keys(r)])){let o=n[a],s=r[a];if(a==="children"){if(!No(o,s))return!1}else if((a==="icon"||(o===null||typeof o!="object")&&typeof o!="function"||(s===null||typeof s!="object")&&typeof s!="function")&&!Object.is(o,s)&&!(typeof o=="function"&&typeof s=="function"))return!1}return!0}function qr({children:e}){let[t,n]=(0,qt.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!No(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,tn.jsx)(tn.Fragment,{children:e.map((a,o)=>(0,tn.jsx)(qr,{children:a},o))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,tn.jsx)(tn.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let a=String(e);return(0,tn.jsxs)(tn.Fragment,{children:[(0,tn.jsx)("span",{"aria-hidden":!0,children:Array.from(a,(o,s)=>(0,tn.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":s},children:o},s))},t.turn),(0,tn.jsx)("span",{className:"sr-only",children:a})]})}return(0,tn.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function Bo(){return(0,tn.jsx)("style",{href:"liquid-glass",precedence:"default",children:hu})}function Ma({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:a,live:o=!1,slack:s=0,except:i,trigger:l,disabled:c=!1,swell:f=!0,pulse:h,pulseHold:b,pull:g=!0,restHeight:y,optics:E}){let N=(0,qt.useRef)(null),w=(0,qt.useRef)(t);w.current=t;let p=Math.max(0,typeof s=="number"?s:s.x??0),v=Math.max(0,typeof s=="number"?s:s.y??0),M=typeof s=="object"&&!!s.fixedWidth,x=(0,qt.useRef)({tint:n,blur:r,optics:E,restHeight:y});x.current={tint:n,blur:r,optics:E,restHeight:y};let H=(0,qt.useRef)(null);(0,qt.useEffect)(()=>H.current?.(),[t,n,r,E,y]);let Q=(0,qt.useRef)(null),A=(0,qt.useRef)(b);A.current=b;let ee=(0,qt.useRef)(null),we=(0,qt.useRef)(t);(0,qt.useEffect)(()=>{let $=we.current;we.current=t,$!==t&&$!=="none"&&t!=="none"&&ee.current?.()},[t]);let ge=(0,qt.useRef)(h);return(0,qt.useEffect)(()=>{Object.is(ge.current,h)||(ge.current=h,Q.current?.())},[h]),(0,qt.useEffect)(()=>{let $=N.current,B=$?.parentElement,Z=$?.getContext("2d"),J=c?null:er();if(!$||!B||!Z||!J)return;let P=e==="clear",z=0,V=0,K=!1,Me=null,xe=null,G=[1,1,1],X=[[1,1,1],[1,1,1]],de=null,ke=1,R=null,Re=!1,Ce=1,Ae=!1,Qe=!1,Le=!1,st=!1,gt=!1,I={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},O={x:0,v:0},oe={x:0,v:0},dt={x:0,v:0},Pe={x:1,v:0},Ge={x:0,v:0},qe=[],Ke=[],Et=(Ee,Wt,yt,vt)=>{let Dt=`${Wt.toFixed(1)}|${yt.toFixed(3)}|${vt.toFixed(3)}`;if(Ke[Ee]===Dt)return;Ke[Ee]=Dt;let Ct=qe[Ee].el.style;Ct.setProperty("--glass-drop-x",`${Wt.toFixed(1)}px`),Ct.setProperty("--glass-drop-size",yt.toFixed(3)),Ct.setProperty("--glass-drop-out",vt.toFixed(3))},Kt=0,et=0,Ie=[],bt=0,tt=0,ht=0,Ot=!1,zt=()=>{Ot=!1,st?(oe.v+=ka.x,dt.v+=ka.y):ht=_i},Te=0,mt=0,Rt="",wn="",Gt="",Rn=Ee=>{Rt!==Ee&&(Rt=Ee,Ee?B.style.setProperty("--glass-bend",Ee):B.style.removeProperty("--glass-bend"))},xn=()=>1+2*uu/Math.max(z,1),F={canvas:$,ctx:Z,dirty:!0,visible:!1,button:f,pull:g&&f,grow:1,step:(Ee,Wt)=>{if(Wt){O.x=oe.x=dt.x=O.v=oe.v=dt.v=0,Ge.x=K&&w.current==="apart"?1:0,Ge.v=0;for(let Xe of Ie)Xe.x=Ge.x,Xe.v=0;return bt=Ge.x?0:1,mt=st?1:0,tt=ht=Te=0,Ot=!1,Rn(""),Pe.x=1,F.grow=1,Ce!==1&&(F.dirty=!0),Ce=1,!1}let yt=tt>0;tt=Math.max(0,tt-Ee);let vt=ht>0;ht=Math.max(0,ht-Ee);let Dt=st||yt||vt?1:0,Ct=Le||f&&F.held===!0||yt,$t=Ct?Math.min(zi,xn()):Dt?Math.min(cu,xn()):1,un=Bt(O,Ct?1:0,ln.press,Ee),on=Bt(oe,Dt,ln.hoverX,Ee),Yt=Bt(dt,Dt,ln.hoverY,Ee),Tn=Bt(Pe,$t,ln.press,Ee),Jt=w.current==="apart"&&F.visible&&!Le,Pn=qe.length>0,Qt=K?Bt(Ge,Jt?1:0,Pn?Jt?ln.budBody:ln.budIn:Jt?ln.dropletOut:ln.dropletIn,Ee):!1;et=Pn&&Jt?et+Ee:0;for(let Xe=0;Xe<qe.length;Xe++){let At=Jt&&et>=In.wait+(Xe?In.lead+(Xe-1)*In.stagger:0);(Bt(Ie[Xe]??={x:0,v:0},At?1:0,At?ln.budOut:ln.budIn,Ee)||Jt&&!At)&&(Qt=!0)}bt=U(bt+(Jt?-1:1)*Ee*12),Ot&&(Jt||Ge.x<Oi)&&zt(),Te=U(Te+((yt?1:0)-Te)*Math.min(1,Ee*(yt?Hr.in:Hr.out))),!yt&&Te<.004&&(Te=0),mt=U(mt+(Dt-mt)*Math.min(1,Ee*(Dt>mt?Hr.even:Hr.back)));let en=Te*Hr.amount*2*Di;Rn(Te?`${(1+en*(oe.x-mt)*V/Math.max(z,1)).toFixed(4)} ${(1+en*(dt.x-mt)).toFixed(4)}`:""),F.grow=Pe.x;let On=1-Ce>.004;return Ce=On?Ce+(1-Ce)*Math.min(1,Ee*14):1,un||on||Yt||Tn||Qt||yt||vt||Ot||Te>0||On||P&&o&&F.visible},lens:Ee=>{if(Ee){z=B.offsetWidth,V=B.offsetHeight;let He=getComputedStyle(B),q=ae=>ae.endsWith("%")?Math.min(z,V)*parseFloat(ae)/100:parseFloat(ae)||0,D=q(He.borderTopLeftRadius);Me=D>=Math.min(z,V)/2-.5?null:D;let ne=[D,q(He.borderTopRightRadius),q(He.borderBottomRightRadius),q(He.borderBottomLeftRadius)];xe=Me!==null&&ne.some(ae=>Math.abs(ae-D)>.01)?ne:null;let ve=K,_e=w.current==="none"?[]:[...B.children].filter(ae=>ae.hasAttribute("data-glass-drop"));K=_e.length>0,qe=_e.length>1?_e.map(ae=>({x:ae.offsetLeft+B.clientLeft+ae.offsetWidth/2-z/2,y:ae.offsetTop+B.clientTop+ae.offsetHeight/2-V/2,r:ae.offsetWidth/2,el:ae})).sort((ae,nt)=>ae.x-nt.x).slice(0,4):[],Ke.length=0,Kt=qe.length?Math.max(0,z/2-(qe[0].x-qe[0].r-Math.max(0,qe[1].x-qe[1].r-qe[0].x-qe[0].r))):0,K!==ve&&J.wake();let Ve=J.resolveColor(ir(B.parentElement));if(G=[Ve[0],Ve[1],Ve[2]],P){let ae=x.current.optics,nt=.2126*G[0]+.7152*G[1]+.0722*G[2],Fe=ae?.tintColor||getComputedStyle(B).getPropertyValue("--glass-tint").trim()||(nt>.5?"":ae?.dark?.tintColor??""),ie=Fe?J.resolveColor(Fe):null,Oe=ie?[ie[0],ie[1],ie[2]]:nt>.5?[1,1,1]:[0,0,0],me=.2126*Oe[0]+.7152*Oe[1]+.0722*Oe[2]>.5?"light":"dark";B.dataset.glassTone!==me&&(B.dataset.glassTone=me),Re=me==="dark",X=[Oe,Oe];let De=Re?{...ae,...ae?.dark}:ae,Ze=De?.borderColor&&(De.borderAlpha??0)>0?J.resolveColor(De.borderColor):null;de=Ze?[[Ze[0],Ze[1],Ze[2]],[Ze[0],Ze[1],Ze[2]]]:null,ke=Ze?U((De?.borderAlpha??0)*Ze[3]):1;let We=(De?.outlineAlpha??0)>0?J.resolveColor(De?.outlineColor||"#000000"):null;R=We?{color:[We[0],We[1],We[2]],alpha:U((De?.outlineAlpha??0)*We[3])}:null,Ce=1,Qe=!0}else{let ae="glassReady"in B.dataset,nt=B.style.transition;B.style.transition="none",ae&&delete B.dataset.glassReady;let Fe=getComputedStyle(B),ie=J.resolveColor(Fe.backgroundColor),Oe=Fe.borderTopStyle==="solid"&&parseFloat(Fe.borderTopWidth)||0,me=J.resolveColor(Fe.borderTopColor),De=Fe.backgroundImage!=="none"||Fe.borderTopStyle!=="solid"&&Fe.borderTopStyle!=="none";ae&&(B.dataset.glassReady="",getComputedStyle(B).backgroundColor),B.style.transition=nt;let Ze=Qn(G,[ie[0],ie[1],ie[2]],ie[3]),We=Oe>0&&me[3]>.02?Qn(Ze,[me[0],me[1],me[2]],me[3]):null;Ae=De||ie[3]<.02&&!We;let je=Qe?Qn(X[0],X[1],Ce):Ze,dn=Qe&&de?Qn(de[0],de[1],Ce):We??Ze,fn=Qe&&(je.some((kn,Nn)=>Math.abs(kn-Ze[Nn])>.004)||!!de!=!!We);X=[je,Ze],de=We?[dn,We]:null,Ce=fn?0:1,Qe=!0,fn&&J.wake()}}if(z<2||V<2)return null;if(Ae)return gt&&(gt=!1,delete B.dataset.glassReady),null;let Wt=U(O.x,-.12,1.15),yt=Math.max(.5,Pe.x),vt=ut(1,Math.min(zi,xn()),Wt)/yt,Dt=V*Di/yt,Ct=qe.length>0,$t=K?U(Ge.x,0,Ct?1.2:1.06):0,un=Ct?Kt*$t:V*(1+du)*$t,on=Math.max(1,x.current.restHeight??V),Yt=V/2*vt+Dt*dt.x,Tn=(z/2-V/2)*vt+Dt*ut(oe.x-dt.x,oe.x*.5,Ln(0,.15,$t)),Jt=Ct?Math.ceil((qe[qe.length-1].x-(z/2-Kt))*In.overshoot)+2:0,Pn=Math.max(z/2*vt+Dt*oe.x,!Ct&&$t>.001?Tn+Yt:0),Qt=F.pulled?.sx??1,en=F.pulled?.sy??1,On=Qt===1&&en===1?0:Math.max(z,V)<=xt.smallUntil?xt.smallStretchMax:xt.stretchMax,Xe=f?Math.ceil(Lo(V)/4)+3:0,At=x.current.optics,Yn=(At?.shadow??1)>0,Fn=(f?34:34*.6)*Math.max(.05,At?.shadowSoftness??1)*1.5,jn=((f?22:22*.5)*Math.max(0,At?.shadowOffset??1)*1.6+Fn)/kr,Gn=Yn&&(At?.shadowSoftness??1)>1?Math.ceil(on*Fn/kr)+8:0,Wn=At?.bendMode!=="bezel"?0:At.bendDepth===void 0?Math.min(.3*Math.min(z,V),36):U(At.bendDepth)*Math.min(z,V)/2,Zn=Wn>0?{depth:Wn,bend:(At?.refraction??2)*.5*Wn,zoom:At?.zoom,split:.2*Math.max(0,At?.dispersion??.6),shine:At?.rimShine}:void 0,u=Zn&&Zn.bend<0?Math.ceil(-Zn.bend)+2:0,d=Math.max(8,Math.ceil(Pn*(1+On)-z/2+2),Xe,Jt,Gn,u),T=Math.max(10,Math.ceil(Yt*(1+On)-V/2+2),Xe,Math.ceil(Gn/3),u),k=Math.max(Yn?Math.round(on*Math.max(.8,jn+.08)+4)+(Gn?8:0):T,u),m=T+(p>0||v>0?(Po-(Math.ceil(V)+T+k)%Po)%Po:0),S=p>0&&!M?(Fo-(Math.ceil(z)+2*d)%Fo)%Fo:0,C=`${d+z/2}px ${m+V/2}px`,W=Qt===1&&en===1?"":`${(1/Qt).toFixed(6)} ${(1/en).toFixed(6)}`;(W!==wn||W&&C!==Gt)&&($.style.transformOrigin=Gt=C,$.style.scale=wn=W);let _=B.getBoundingClientRect(),Y=U(O.x),L=on/kr,ye=ut(kr*.42,62,Y),fe=Me===null?999:Me*(Yt/(V/2)),te=xe?xe.map(He=>He*(Yt/(V/2))):void 0,{tint:Ue,blur:kt,optics:ue}=x.current,Ft=Math.max(U(ue?.light??1,0,3),1e-4),Nt=V*.34*en*Ln(0,.15,$t)*(1-Ln(.8,1,$t)),St=Math.hypot(Yt*en,un*vt*Qt/2)-Yt*en,Lt=Ct?qe.flatMap((He,q)=>{let D=Math.min(Ie[q]?.x??0,1+In.overshoot),ne=ut(In.seed,1,Ln(0,Math.min(1,In.grown+q*In.grownStep),D)),ve=ut(ut(qe[0].x,He.x,U(In.from)),He.x,D);if(Et(q,ve-He.x,ne,U(D)),D<=.001)return[];let _e=on*In.softness*Ln(0,.15,D)*(1-Ln(.8,1,D));return[{x:ve,y:He.y,r:He.r*ne,k:_e*(1-.6*bt)}]}):void 0;return{left:-d-B.clientLeft,top:-m-B.clientTop,width:z+2*d+S,height:V+m+k,unit:L,cx:d+z/2,cy:m+V/2,hx:((z/2-un/2)*vt+Dt*oe.x)*Qt,hy:Yt*en,radius:fe,corners:te,bodyX:-un/2*vt*Qt,droplets:Lt,droplet:!Ct&&$t>.001?{x:Tn*Qt,r:Yt*en,k:ut(Nt,Math.min(Nt,4*St),bt)}:void 0,bevel:(Me===null?ye:Math.min(ye,fe/L*1.2))*Math.max(.05,ue?.bevel??1),band:Me===null||K?void 0:ye*.35*Math.max(.05,ue?.bendDepth??1),shadow:.12*ut(.55,1,Y)*Math.max(0,ue?.shadow??1)/Ft,shadowSoftness:34*ut(.6,1,Y)*Math.max(.05,ue?.shadowSoftness??1),shadowOffset:22*ut(.5,1,Y)*Math.max(0,ue?.shadowOffset??1),shadowFlush:ue?.shadowFlush,strength:Ft,tune:ue&&{rim:ue.rim,rimWidth:ue.rimWidth,fresnel:ue.fresnel,inner:ue.inner,reflection:ue.reflection,caustic:ue.caustic,mirror:ue.mirror,bendCurve:ue.bendCurve,bendDepth:ue.bendDepth,saturation:ue.saturation,frostEdge:ue.frostEdge},color:Qn(X[0],X[1],Ce),border:de?Qn(de[0],de[1],Ce):void 0,borderAlpha:P?ke:void 0,borderWidth:P?ue?.borderWidth:void 0,outline:P&&R?{...R,width:Math.max(0,ue?.outlineWidth??1)}:void 0,surface:G,edgeClear:.2,cursorLight:ue?.cursorLight??!0,pointerLight:!0,reflection:P?{height:on,live:o,paint:(He,q)=>{let D=B.getBoundingClientRect(),ne={left:D.left+(D.width-z)/2-d,top:D.top+(D.height-V)/2-m,width:z+2*d+S,height:V+m+k};xa(He,(a?B.closest(a):null)??document.body,ne,q,{skip:ve=>ve===B||ve.hasAttribute("data-glass-skip")||!!i&&ve.matches(i),onStale:se})}}:void 0,refraction:P?{paint:He=>{He.translate(d,m);let q=Bi(G),D=q!==I.fill;I.fill=q,He.fillStyle=q,He.fillRect(-d,-m,z+2*d+S,V+m+k);let ne=(a?B.closest(a):null)??document.body,ve=B.getBoundingClientRect(),_e=ve.left+(ve.width-z)/2,Ve=ve.top+(ve.height-V)/2,ae=He.canvas,nt=`${ae.width}:${ae.height}:${Math.round(_e*2)}:${Math.round(Ve*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Fe=performance.now();I.ctx||(I.ctx=I.canvas.getContext("2d"));let ie={left:_e-d,top:Ve-m,right:_e+z+d,bottom:Ve+V+k},Oe=_e-I.lx+scrollX-I.sx,me=Ve-I.ly+scrollY-I.sy,De=I.pinned.filter(Ut=>{let Pt=Ut.getBoundingClientRect();return Pt.width>0&&Pt.height>0&&Pt.right>ie.left&&Pt.left<ie.right&&Pt.bottom>ie.top&&Pt.top<ie.bottom}),Ze=scrollX===I.sx&&scrollY===I.sy?De.every(Ut=>I.painted.includes(Ut)):I.rigid&&!De.length&&!I.pins.some(Ut=>Ut.right>Oe-d&&Ut.left<Oe+z+d&&Ut.bottom>me-m&&Ut.top<me+V+k),We=!o&&Ze&&I.size===`${ae.width}:${ae.height}`&&Math.abs(Oe)<.05&&Math.abs(me)<.05,je=He.getTransform(),dn=nt!==I.key,fn=!o&&I.ex+I.ey>0&&Ze&&je.a===I.a&&je.d===I.d&&Oe-d>I.box.left-.05&&me-m>I.box.top-.05&&Oe+z+d<I.box.right+.05&&me+V+k<I.box.bottom+.05,kn=I.scrolled;I.scrolled=!1,I.near!==F.near&&(I.near=F.near,I.stale=!0);let Nn=Fe-I.at>(o?12:120),$n=We&&kn,jt=!!I.ctx&&(I.stale||(fn?D:dn&&!We||Nn&&!$n));if(clearTimeout(I.timer),I.timer=0,I.ctx&&jt){I.stale=!1,I.key=nt,I.at=Fe,I.size=`${ae.width}:${ae.height}`,I.lx=_e,I.ly=Ve,I.sx=scrollX,I.sy=scrollY;let Ut=o?0:p,Pt=o?0:v,lt=Math.round(Ut*je.a),An=Math.round(Pt*je.d);I.ex=lt,I.ey=An,I.a=je.a,I.d=je.d,I.e=je.e,I.f=je.f,I.box={left:-d-Ut,top:-m-Pt,right:z+d+Ut,bottom:V+k+Pt};let wt={left:ie.left-Ut,top:ie.top-Pt,right:ie.right+Ut,bottom:ie.bottom+Pt};(I.canvas.width!==ae.width+2*lt||I.canvas.height!==ae.height+2*An)&&(I.canvas.width=ae.width+2*lt,I.canvas.height=ae.height+2*An);let j=I.ctx;j.setTransform(1,0,0,1,0,0),j.clearRect(0,0,I.canvas.width,I.canvas.height),j.setTransform(je.a,je.b,je.c,je.d,je.e+lt,je.f+An);let pt={pinned:[],touched:!1,loose:!1};Hn(j,ne,{origin:{left:_e,top:Ve},region:wt,pinnedIn:ie,skip:at=>at===B||at.hasAttribute("data-glass-skip")||!!F.near?.includes(at)||!!i&&at.matches(i),onStale:()=>{I.stale=!0,F.dirty=!0,J.wake()},found:pt}),I.pinned=pt.pinned,I.rigid=!pt.loose,I.painted=[],I.pins=[];for(let at of pt.touched?pt.pinned:[]){let rt=at.getBoundingClientRect();rt.width>0&&rt.height>0&&rt.right>ie.left&&rt.left<ie.right&&rt.bottom>ie.top&&rt.top<ie.bottom&&(I.painted.push(at),I.pins.push({left:rt.left-_e,top:rt.top-Ve,right:rt.right-_e,bottom:rt.bottom-Ve}))}}He.save(),He.setTransform(1,0,0,1,0,0);let Je=fn&&!jt,Sn=Je?-Math.round(I.ex+I.a*Oe+I.e-je.e):-I.ex,Mn=Je?-Math.round(I.ey+I.d*me+I.f-je.f):-I.ey;He.drawImage(I.canvas,Sn,Mn),He.restore(),(Je?!We||!kn&&Fe-I.at>Sa.after:$n&&Nn&&!jt)&&fu(Ut=>I.timer=Ut,()=>{I.stale=!0,F.repaint=!0,J.wake()});let Cn=`${ae.width}:${ae.height}:${Sn}:${Mn}`,sn=Cn!==I.read;return I.read=Cn,Je&&sn&&(Wi=Fe),jt||D||sn},refract:ut(44,37,Y)*Math.max(0,ue?.refraction??1),magnify:Math.max(0,ue?.magnify??0),dispersion:Math.max(0,ue?.dispersion??.12),blurCenter:Math.max(0,ue?.clearBlur??.35),blurEdge:Math.max(0,ue?.clearBlurEdge??2.2),frost:U(Re?ue?.dark?.tint??Ue:Ue),blur:kt,blurMix:ue?.frostMix,radial:ue?.bendMode==="radial"?.065*Math.max(0,ue?.refraction??1):void 0,bezel:Zn}:void 0,screenX:_.left+_.width/2,screenY:_.top+_.height/2,scale:_.width/Math.max(z*Qt,.001)}},drawn:()=>{gt||(gt=!0,B.dataset.glassReady="")},lost:()=>{delete B.dataset.glassReady,F.grow=1}},be=()=>B.matches(":disabled, [aria-disabled='true']"),se=()=>{F.dirty=!0,J.wake()};H.current=se,ee.current=()=>{!f||B.matches(":disabled")||(K&&w.current==="merged"&&Ge.x>=Oi?Ot=!0:zt(),se())},Q.current=()=>{!f||B.matches(":disabled")||(st&&(oe.v+=ka.x,dt.v+=ka.y),tt=Math.max(0,A.current??_i),J.light(F),se())},Ii.set(B,()=>{J.light(F),se()});let ze=()=>Ii.delete(B),Be=()=>{!f||be()||(Le=!0,J.wake())},Ye=()=>{Le=!1,J.wake()},le=Ee=>{!f||Ee.pointerType!=="mouse"||be()||(st=!0,se())},he=()=>{Le=!1,st=!1,se()},ce=(l?B.closest(l):null)??B;ce!==B&&(F.pressArea=ce),ce.addEventListener("pointerdown",Be),ce.addEventListener("pointerup",Ye),ce.addEventListener("pointercancel",Ye),ce.addEventListener("pointerenter",le),ce.addEventListener("pointerleave",he);let it=new IntersectionObserver(([Ee])=>{F.visible=Ee.isIntersecting,se()});it.observe(B);let Tt=new ResizeObserver(se);Tt.observe(B),B.addEventListener("glass-measure",se);let yn=new MutationObserver(se);yn.observe(B,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let an=Ee=>{let Wt=Ee.target instanceof Element?Ee.target:null;if(!Wt)I.scrolled=!0;else if(Wt.contains(B))I.stale=!0;else{let yt=Wt.getBoundingClientRect(),vt=$.getBoundingClientRect();if(!(yt.right>vt.left&&yt.left<vt.right&&yt.bottom>vt.top&&yt.top<vt.bottom))return}F.repaint=!0,J.wake()};return P&&addEventListener("scroll",an,{passive:!0,capture:!0}),J.add(F),()=>{J.remove(F),clearTimeout(I.timer),Z.clearRect(0,0,$.width,$.height),it.disconnect(),Tt.disconnect(),B.removeEventListener("glass-measure",se),yn.disconnect(),removeEventListener("scroll",an,{capture:!0}),ce.removeEventListener("pointerdown",Be),ce.removeEventListener("pointerup",Ye),ce.removeEventListener("pointercancel",Ye),ce.removeEventListener("pointerenter",le),ce.removeEventListener("pointerleave",he),delete B.dataset.glassReady,delete B.dataset.glassTone,B.style.removeProperty("--glass-bend");for(let Ee of qe)for(let Wt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Ee.el.style.removeProperty(Wt);$.style.scale="",H.current=null,Q.current=null,ee.current=null,ze()}},[e,a,o,p,v,M,i,l,c,f,g]),(0,tn.jsxs)(tn.Fragment,{children:[(0,tn.jsx)(Bo,{}),(0,tn.jsx)("canvas",{ref:N,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var Xn=require("react/jsx-runtime"),mu={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},pu={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function fr({children:e,material:t="clear",size:n="md",icon:r,iconPosition:a="end",tint:o,pull:s=!0,asChild:i=!1,tempo:l,className:c="",type:f="button",...h}){let b=i?`${Xr.Children.only(e).props.className??""} ${c}`:c,y=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(b)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${mu[n]} ${pu[t]}`,E=N=>(0,Xn.jsxs)(Xn.Fragment,{children:[(0,Xn.jsx)(Ma,{material:t,tint:o,pull:s}),r&&a==="start"&&(0,Xn.jsx)(qr,{children:r}),(0,Xn.jsx)(qr,{children:N}),r&&a==="end"&&(0,Xn.jsx)(qr,{children:r})]});if(i){let N=Xr.Children.only(e);return(0,Xr.cloneElement)(N,{...h,"data-glass-host":"","data-glass-tempo":l,className:`${y} ${N.props.className??""} ${c}`},E(N.props.children))}return(0,Xn.jsx)(xi,{"data-glass-host":"","data-glass-tempo":l,type:f,className:`${y} ${c}`,...h,children:E(e)})}var Ea=require("react"),Zt="/plugins/dsh-muse-code",Vr;async function $i(e){return Vr?Vr.request(e):(await fetch(e,{credentials:"same-origin",cache:"no-store"})).json()}function gu(e,t,n){let r=(typeof t=="string"&&t!==""?t:"text").split(".");if(r.length>24||["itemId","revision","kind"].includes(r[0])||r.some(s=>["","__proto__","constructor","prototype"].includes(s)||/^\d+$/.test(s)&&Number(s)>=4096))return;let a=e;for(let s=0;s<r.length-1;s+=1){let i=r[s],l=/^\d+$/.test(r[s+1]),c=a[i];a[i]=Array.isArray(c)?c.slice():c!==null&&typeof c=="object"?{...c}:l?[]:{},a=a[i]}let o=r[r.length-1];if(/^\d+$/.test(o)){if(!Array.isArray(a))return;a[Number(o)]=String(a[Number(o)]??"")+n;return}a[o]=String(a[o]??"")+n}var Ui=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),It={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(Vr||this.source!==void 0)return;let e=new EventSource(Zt+"/events");this.source=e,e.onerror=()=>this.patch({disconnected:!0}),e.onopen=()=>this.patch({disconnected:!1}),e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot},r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,items:[],usage:null,lastTurn:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"||n?.status==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.item.itemId);r>=0?n[r]=e.item:(n.push(e.item),n.length>400&&n.shift()),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.itemId);if(r<0)return;let a={...n[r]};gu(a,e.field,e.delta),n[r]=a,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function nn(e,t){if(Vr){let a=await Vr.request(e,t??{});if(a?.ok!==!0)throw new Error(String(a?.error??"\u672C\u673A\u8BF7\u6C42\u5931\u8D25"));return a}let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function _n(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function lr(){let[e,t]=(0,Ea.useState)(It.get());return(0,Ea.useEffect)(()=>(t(It.get()),It.subscribe(t)),[]),e}var Vn=require("react");var gn=require("react"),vl=require("react-dom");var cn={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},bu=120,vu=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,wu=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,Ra=.19;function xu(e,t,n,r){let a=i=>i*e*Math.exp(-i/n)+t*Math.exp(-2*i/n);if(e*n/Math.E+t*Math.exp(-96/n)<Ra)return 0;if(a(r)>=Ra)return r;let o=Math.min(n,r);if(a(o)<Ra)return o;let s=r;for(let i=0;i<24;i++){let l=(o+s)/2;a(l)>=Ra?o=l:s=l}return s}var Sr;function qi(){if(Sr!==void 0)return Sr;Sr=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let a=(f,h)=>{let b=t.createShader(f);return b?(t.shaderSource(b,h),t.compileShader(b),b):null},o=a(t.VERTEX_SHADER,vu),s=a(t.FRAGMENT_SHADER,wu),i=t.createProgram();if(!o||!s||!i)return null;if(t.attachShader(i,o),t.attachShader(i,s),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS)){for(let f of[o,s])t.getShaderParameter(f,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(f));return null}t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let l=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(i,"uPage"),0);let c={};for(let f of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])c[f]=t.getUniformLocation(i,f);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{Mr?.end(),Sr=null}),Sr={canvas:e,gl:t,at:c,tex:null,tw:0,th:0,picture:n,ctx:r},Sr}var Mr=null;function yu(e,t,n,r){if(!ku())return null;let a=er(),o=qi();if(!a||!o)return null;let{canvas:s,gl:i,at:l,picture:c,ctx:f}=o,h=Math.max(120,t.span??cn.span),b=h*cn.reach,g=Math.max(0,Math.floor(e.x-b)),y=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-b)),E=Math.min(innerWidth,Math.ceil(e.x+b)),N=Math.min(innerHeight,Math.ceil(e.y+b)),w=E-g,p=N-y;if(w<8||p<8)return null;let v=Math.min(2,devicePixelRatio||1),M=Mr?.gather??0;Mr?.end();let x=R=>R.hasAttribute("data-glass-skip")||!!t.skip?.(R),H=!1,Q=()=>{H=!1,f.setTransform(v,0,0,v,0,0),f.fillStyle=ir(document.body),f.fillRect(0,0,w,p),Hn(f,document.body,{origin:{left:g,top:y},region:{left:g,top:y,right:E,bottom:N},skip:x,onStale:()=>void(H=!0)}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,c),i.generateMipmap(i.TEXTURE_2D)},A=()=>document.getAnimations().some(R=>{if(R.playState!=="running")return!1;let Re=R.effect?.target;if(!Re)return!1;for(let Ae=Re;Ae;Ae=Ae.parentElement)if(x(Ae))return!1;let Ce=Re.getBoundingClientRect();return Ce.width>0&&Ce.height>0&&Ce.right>g&&Ce.left<E&&Ce.bottom>y&&Ce.top<N});c.width=Math.round(w*v),c.height=Math.round(p*v),s.width=c.width,s.height=c.height,s.style.left=`${g}px`,s.style.top=`${y}px`,s.style.width=`${w}px`,s.style.height=`${p}px`,i.viewport(0,0,s.width,s.height),i.activeTexture(i.TEXTURE0),!o.tex||o.tw!==c.width||o.th!==c.height?(o.tex&&i.deleteTexture(o.tex),o.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,o.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(c.width,c.height)))+1,i.RGBA8,c.width,c.height),o.tw=c.width,o.th=c.height):i.bindTexture(i.TEXTURE_2D,o.tex),Q();let ee=performance.now(),we=U(h/600,.25,1),ge=.5*b/Math.sqrt(cn.tight);i.uniform2f(l.uRes,w,p),i.uniform1f(l.uDpr,v),i.uniform2f(l.uO,e.x-g,e.y-y),i.uniform1f(l.uSpan,h),i.uniform1f(l.uReach,b),i.uniform1f(l.uScale,we),i.uniform1f(l.uWidth,ge);let $=cn.pull,B=cn.falloff*h,Z=(t.haze??cn.haze)*we;i.uniform2f(l.uLean,$,cn.falloff),i.uniform4f(l.uWave,t.haze??cn.haze,cn.crest,cn.trough,cn.wake),i.uniform1f(l.uSplit,cn.split);let J=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,P="",z=()=>{let R=t.keep?.getBoundingClientRect(),Re=R?`${R.left},${R.top},${R.width},${R.height}`:"";!R||Re===P||(P=Re,i.uniform4f(l.uKeep,R.left+R.width/2-g,R.top+R.height/2-y,R.width/2,R.height/2),i.uniform1f(l.uKeepR,Math.min(R.width/2,R.height/2,J)))};i.uniform4f(l.uKeep,0,0,0,0),i.uniform1f(l.uKeepR,0),z();let V=performance.now(),K=!1,Me=()=>{},xe=()=>{K||(K=!0,Me(),removeEventListener("scroll",G,{capture:!0}),removeEventListener("resize",xe),s.remove(),Mr===X&&(Mr=null))},G=()=>{r?.()||xe()},X={end:xe,gather:M};Mr=X;let de=!0,ke=()=>{if(K)return!1;let R=performance.now();r?.()||(H?Q():R-ee>=bu&&(ee=R,A()&&Q())),t.keep?.isConnected&&!r?.()&&z();let Re=n(R-V,M,b);if(!Re)return xe(),!1;X.gather=Re.gather;let Ce=Re.ring>0?b:xu(Math.abs(Re.gather)*$,Math.abs(Re.haze)*Z,B,b);if(Ce<=0)return de||(de=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;de=!1,i.uniform1f(l.uGather,Re.gather),i.uniform1f(l.uHaze,Re.haze),i.uniform1f(l.uFront,Re.front),i.uniform1f(l.uRing,Re.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let Ae=Math.max(0,Math.floor((e.x-g-Ce-1)*v)),Qe=Math.min(s.width,Math.ceil((e.x-g+Ce+1)*v)),Le=Math.max(0,Math.floor((e.y-y-Ce-1)*v)),st=Math.min(s.height,Math.ceil((e.y-y+Ce+1)*v)),gt=Qe-Ae<s.width||st-Le<s.height;return gt&&(i.enable(i.SCISSOR_TEST),i.scissor(Ae,s.height-st,Math.max(0,Qe-Ae),Math.max(0,st-Le))),i.drawArrays(i.TRIANGLES,0,3),gt&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",G,{capture:!0,passive:!0}),addEventListener("resize",xe),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(s),Me=a.drive(ke),{end:xe,canvas:s}}function ku(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!er()&&!!qi()}var Hi=2;function Xi(e,t={}){let n=0,r=0,a=0,o=0,s=!1,i=yu(e,t,(l,c,f)=>({gather:n,haze:r,front:a*f,ring:o}),()=>s);return i&&{lean:(l,c=l)=>{n=U(l,0,Hi),r=U(c)},ripple:(l,c)=>{a=U(l),o=U(c,0,Hi)},still:()=>void(s=!0),end:i.end,canvas:i.canvas}}var Vi={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function ji(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Vi.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Vi.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Do(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Io(e,t,n,r){let a=(o,s,i)=>{let l=1-o;return 3*l*l*o*s+3*l*o*o*i+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let s=0,i=1;for(let l=0;l<24;l++){let c=(s+i)/2;a(c,e,n)<o?s=c:i=c}return a((s+i)/2,t,r)}}var Zi=Io(.22,1,.36,1),Kr=[.22,1,.36,1],Ki=Zi;function Su(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,a=e.easeY2??1;return t===.22&&n===1&&r===.36&&a===1?Zi:((t!==Kr[0]||n!==Kr[1]||r!==Kr[2]||a!==Kr[3])&&(Kr=[t,n,r,a],Ki=Io(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),a)),Ki)}var Yi=Io(.42,0,.58,1),pn=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function _o(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Er=60,Mu=1.4,Eu=.22,Ru=.5,Tu=100,Cu=.45,Au=.2,Lu=.55;function Ji(e,t,n,r,a,o,s){let i=Do(a),l=Math.min(Math.max(e,0),1)*i,c=l-a.anticipation,f=pn(0,Math.max(a.anticipation,.001),l),h=Math.min(Math.max(c/a.travel,0),1),b=Su(a)(h),g=a.type==="center",y=a.type==="horizontal",E=g?1:Mu,N=t.x+t.w/2,w=t.y+t.h/2,p=Math.min(t.w,t.h)/2,v=y?t.h:t.w,M=g?0:Math.max(0,v/2-p),x=y?Math.PI/2:0,H=Math.cos(x),Q=Math.sin(x),A=0;if(!g&&o){let ke=y?o.y-w:o.x-N;A=Math.min(Math.max(ke/Math.max(v/2,1),-1),1)}let ee=A*v/2*a.orientation,we=A*a.orientation*Cu,ge=x+we,$=pn(0,.45,b),B=Math.cos(ge),Z=Math.sin(ge),J=0;for(let ke=0;ke<4;ke++){let R=(ke&1?n:0)-N-ee*H,Re=(ke&2?r:0)-w-ee*Q;J=Math.max(J,Math.hypot((B*R+Z*Re)*E,-Z*R+B*Re))}let P=J+(a.swell+Er)*E,z=1-pn(Au,Lu,h),V=p+Math.max(a.launchGap,0),K=c<0?V+a.inhale*(1-f):V+(P+Tu-V)*b,Me=Math.min(Ru*Math.max(a.gatherGlow,0),1),xe=p-a.rimSoftness,G=J+(a.rimSoftness+a.swell)*E,X=s??_o(),de=pn(0,.1,b);return X.ox=N+ee*de*H,X.oy=w+ee*de*Q,X.tilt=x+we*de,X.spine=M*(1-$),X.radius=K,X.moved=b,X.squash=1+(E-1)*pn(0,.5,b),X.time=l,X.energy=pn(0,.05,h)*z,X.swell=a.swell*pn(0,.3,b),X.width=n,X.height=r,X.gravity=a.pull*f*(1-pn(0,Eu,c)),X.glow=c<0?Me*f:(Me+(1-Me)*pn(0,.07,h))*z,X.clearRadius=xe+(G-xe)*Yi((c-a.linger)/Math.max(a.rimFade,.01)),X.hairClearRadius=xe+(G-xe)*Yi((c-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),X.rim=a.rimStrength*pn(0,.1,h)*(1-pn(.9,1,l/i)),X.sparkle=pn(0,Math.max(a.anticipation,.001)*.35,l),X.flying=Math.max(c,0),X.launched=c>0,X.hasCleared=K>P,X.ring=g,X.sideways=y,X.hold=g?p:0,X}var hr=7,Pu=new Float32Array(hr*3),zo=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function Qi(e,t,n,r,a){let o=Math.max(t/2-r,0),s=Math.max(n/2-r,0),i=4*(o+s+.5*Math.PI*r),l=Pu;for(let c=0;c<hr;c++){let f=zo(c,12.9898,1.3),h=zo(c,78.233,4.1),b=zo(c,39.425,2.7),g=i*(c+.35*f)/hr+e*(-22+44*h)*(1+2*a),y=i/hr*(.2+.25*b),E=(.25+.3*a)*Math.sin(e*(1.1+1.2*f)*(1+a)+c*2.4);l[c*3]=g,l[c*3+1]=y,l[c*3+2]=(.2+2.6*h)*(1+E)}return l}var Fu=.22,Nu=.3,Ta=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function el(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,a=s=>r*s%1,o=a(.5497004779);t.push({index:r,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*a(.6457513111)),size:e.particleSize*(.55+.45*o*o),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return t}function tl(e,t,n,r,a={x:0,y:0,a:0}){let o=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),s=e.brightness*(.7+.3*o),i=Math.min(Math.max(r.particleSpread,0),1),l=n.x+n.w/2,c=n.y+n.h/2;if(!t.launched){let v=t.time/e.hop+e.hopOffset,M=Math.floor(v),x=v-M,H=pn(0,.25,x)*(1-pn(.55,1,x)),Q=1-pn(r.anticipation*.75,r.anticipation,t.time),A=t.sparkle*H*Q*s*r.gatherDots;if(t.ring){let X=Ta(e.index,M,1)*2*Math.PI,de=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,R=de+Math.max(r.particleReach-de,0)*Ta(e.index,M,2)-r.particleFlight*x*x;return a.x=l+Math.cos(X)*R,a.y=c+Math.sin(X)*R,a.a=A,a}let ee=(t.sideways?n.h:n.w)/2,we=(t.sideways?n.w:n.h)/2,ge=(Ta(e.index,M,1)*2-1)*(ee+24),$=r.particleGap+r.particleFlight,B=$+Math.max(r.particleReach-$,0)*Ta(e.index,M,2),Z=Math.min(n.w,n.h)/2,J=we+B,P=Math.min(Math.max(ge,-ee+Z),ee-Z),z=t.sideways?l+J:l+ge,V=t.sideways?c+ge:c-J,K=(t.sideways?l+we:l+P)-z,Me=(t.sideways?c+P:c-we)-V,xe=Math.max(Math.hypot(K,Me),1),G=r.particleFlight*x*x;return a.x=z+K/xe*G,a.y=V+Me/xe*G,a.a=A,a}let h=(1-pn(e.life*.55,e.life,t.flying))*s,b=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let v=Math.min(n.w,n.h)/2,M=v+((t.radius-v)*e.pace+e.drift*t.flying)*i,x=Math.cos(e.heading),H=Math.sin(e.heading);return a.x=t.ox+x*M-H*b,a.y=t.oy+H*M+x*b,a.a=h,a}let g=Math.min(n.w,n.h)/2,y=1+Fu*t.moved*e.pace*i,E=e.column*(t.sideways?n.h:n.w)/2*y+b,N=(g+(t.radius-g)*e.pace*i)*(1-Nu*e.column*e.column)+e.drift*t.flying*i,w=Math.cos(t.tilt),p=Math.sin(t.tilt);return a.x=t.ox+w*E+p*N,a.y=t.oy+p*E-w*N,a.a=h,a}function Ca(e){let t=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[n,r,a]=[t(e[0]),t(e[1]),t(e[2])],o=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*a),s=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*a),i=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*i,1.9779984951*o-2.428592205*s+.4505937099*i,.0259040371*o+.7827717662*s-.808675766*i]}var Oo=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Bu=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,zu=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Du=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${hr}];
out vec4 outColor;

const float coverZone = ${Er.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${hr}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,Iu=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,_u=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function nl(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function Aa(e,t,n){let r=e.createProgram();if(e.attachShader(r,nl(e,e.VERTEX_SHADER,t)),e.attachShader(r,nl(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let a=new Map;return{p:r,loc:s=>(a.has(s)||a.set(s,e.getUniformLocation(r,s)),a.get(s))}}var Ou=["uC0","uC1","uC2","uR0","uR1","uR2"],mr=7;function rl(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var La=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Aa(r,Oo,Du),this.blur=Aa(r,Oo,Bu),this.copy=Aa(r,Oo,zu),this.dot=Aa(r,Iu,_u),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,a=!1){let o=this.gl,s=o.createTexture();return o.bindTexture(o.TEXTURE_2D,s),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),a&&o.generateMipmap(o.TEXTURE_2D),s}target(t,n){let r=this.gl,a=this.texture(t,n),o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0),{tex:a,fb:o,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,a,o){let s=this.gl,i=n/this.sizePt.w,l=a*i,c=Math.max(1,Math.round(l/5)),f=Math.max(1,Math.round(n/c)),h=Math.max(1,Math.round(r/c)),b=o;(!b||b.w!==f||b.h!==h)&&(this.drop(b),b=this.target(f,h));let g=this.scratch(f,h);s.viewport(0,0,f,h),s.bindFramebuffer(s.FRAMEBUFFER,b.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let y=l/c;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(y,.01)),s.bindFramebuffer(s.FRAMEBUFFER,g.fb),s.bindTexture(s.TEXTURE_2D,b.tex),s.uniform2f(this.blur.loc("uStep"),1/f,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,b.fb),s.bindTexture(s.TEXTURE_2D,g.tex),s.uniform2f(this.blur.loc("uStep"),0,1/h),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),b}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,a=this.scratches.get(r);return a||(a=this.target(t,n),this.scratches.set(r,a)),a}setScreen(t,n,r,a,o="content"){if(!this.ok)return;let s=this.gl,{w:i,h:l}=rl(t);this.sizePt.w=n,this.sizePt.h=r;let c=this.screens[o];c&&(c.w!==i||c.h!==l)&&(this.dropScreen(c),c=null),c?(s.bindTexture(s.TEXTURE_2D,c.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)):c={sharp:this.texture(i,l,t,!0),near:null,far:null,w:i,h:l},c.near=this.blurred(c.sharp,c.w,c.h,mr,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(a,mr),c.far),this.screens[o]=c,this.farBlur=a}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,a){if(!this.ok)return;let o=this.screens[t];if(!o)return;let{w:s,h:i}=rl(n);if(r<0||a<0||r+s>o.w||a+i>o.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,o.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,r,a,l.RGBA,l.UNSIGNED_BYTE,n),l.generateMipmap(l.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,mr,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,mr),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,mr),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,a,o={}){if(!this.ok)return;let s=this.screens.content;if(!s&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let i=o.same?s:this.screens.revealed??s,l=this.gl,c=this.canvas.width,f=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,c,f),l.disable(l.BLEND);let h=this.main;l.useProgram(h.p);let b=s?null:this.blankTexture();for(let M=0;M<6;M++){let x=M<3?s:i,H=x?M%3===0?x.sharp:M%3===1?x.near.tex:x.far.tex:b;l.activeTexture(l.TEXTURE0+M),l.bindTexture(l.TEXTURE_2D,H),l.uniform1i(h.loc(Ou[M]),M)}l.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(h.loc("uPx"),c,f);let g=!!t;if(l.uniform1i(h.loc("uLive"),g?1:0),!t){l.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}let y=s?Math.min(Math.max(o.gain??1,0),1):0,E=t.energy*y,N=t.gravity*y,w=this.field;w[0]=t.ox,w[1]=t.oy,w[2]=t.spine,w[3]=t.radius,w[4]=t.squash,w[5]=t.time,w[6]=E,w[7]=t.swell,w[8]=t.width,w[9]=t.height,w[10]=N,w[11]=t.glow,w[12]=t.clearRadius,w[13]=t.rim,w[14]=t.tilt,w[15]=t.ring?1:0,w[16]=t.hold,w[17]=t.launched?1:0,w[18]=t.hairClearRadius,l.uniform1fv(h.loc("uF"),w);let p=E>0;l.uniform1i(h.loc("uContent"),t.hasCleared?0:1),l.uniform1i(h.loc("uRevealed"),t.launched?1:0),l.uniform1i(h.loc("uLens"),p||N>0?1:0),l.uniform1i(h.loc("uSame"),o.same||i===s?1:0),l.uniform1i(h.loc("uRound"),o.round?1:0),l.uniform1f(h.loc("uFloor"),Math.min(Math.max(o.floor??(this.alpha?0:1),0),1)),l.uniform1f(h.loc("uRelease"),Math.max(o.release??0,0)),l.uniform1f(h.loc("uAmplitude"),n.amplitude),l.uniform1f(h.loc("uLensWidth"),n.lensWidth),l.uniform1f(h.loc("uAberration"),n.aberration),l.uniform1f(h.loc("uBlur"),p?Math.max(n.blur,mr):0),l.uniform1f(h.loc("uBlurAhead"),n.blurAhead),l.uniform1f(h.loc("uBlurBehind"),n.blurBehind),l.uniform1f(h.loc("uNear"),mr);let v=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let M=0;M<v;M++)this.pal.set(Ca(n.palette.colors[M]),M*3);this.ahead.set(Ca(n.palette.ahead)),this.behind.set(Ca(n.palette.behind))}if(l.uniform3fv(h.loc("uPal"),this.pal),l.uniform1i(h.loc("uPalCount"),Math.max(v,1)),l.uniform3fv(h.loc("uAhead"),this.ahead),l.uniform3fv(h.loc("uBehind"),this.behind),l.uniform1f(h.loc("uLead"),n.lead),l.uniform1f(h.loc("uTail"),n.tail),l.uniform1f(h.loc("uStrength"),n.strength),l.uniform1f(h.loc("uRimWidth"),n.rimWidth),l.uniform1f(h.loc("uRimSoftness"),n.rimSoftness),l.uniform1f(h.loc("uCorner"),n.cornerRadius),l.uniform1f(h.loc("uUneven"),n.rimUnevenness),l.uniform1f(h.loc("uPulse"),n.rimPulse),l.uniform1f(h.loc("uHairW"),n.hairlineWidth),l.uniform1f(h.loc("uHairO"),n.hairlineOpacity),l.uniform1f(h.loc("uHairWhite"),n.hairlineWhite),l.uniform3fv(h.loc("uLumps"),r),this.quadDraw(h),a&&a.count>0){let M=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(M.p),l.uniform2f(M.loc("uSize"),this.sizePt.w,this.sizePt.h);let x=c/this.sizePt.w;l.uniform1f(M.loc("uScale"),x),l.uniform1f(M.loc("uPoint"),Math.ceil((n.particleSize+1)*x)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(l.bufferData(l.ARRAY_BUFFER,a.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=a.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,a.data,0,a.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,a.count),l.disable(l.BLEND)}}prime(t,n,r,a,o={}){if(!this.ok)return;let s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(t,n,r,a,o),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var Gu=["top","bottom","left","right","center"],ol={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},Wu=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,sl=200,Fa=["pointerdown","wheel","keydown"],$u=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Uu=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,Rr;function Hu(){if(Rr!==void 0)return Rr;Rr=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(l,c)=>{let f=t.createShader(l);return f?(t.shaderSource(f,c),t.compileShader(f),f):null},r=n(t.VERTEX_SHADER,$u),a=n(t.FRAGMENT_SHADER,Uu),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(a)),null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])i[l]=t.getUniformLocation(o,l);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),Rr=void 0}),il(),Rr={canvas:e,gl:t,at:i,hue:Math.random()*.4,born:performance.now()},Rr}function il(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=Wu,document.head.appendChild(e)}function Na(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),o=a.getPropertyValue("view-transition-name");o&&o!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=a.display!=="none"}n=r?t.nextNode():qu(t)}}function qu(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function ll(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var Yr,Xu=393*852,Vu=9e6,Ku={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Yu(){if(Yr!==void 0)return Yr;Yr=null;let e=document.createElement("canvas"),t=new La(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let a of r.pictures)a.remove();Yr=void 0}),il();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let o=a.sheet;o&&(o.insertRule("html[data-sweep]::view-transition-old(root) {}",0),o.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[o.cssRules[0],o.cssRules[1]])}catch{}return Yr=r,r}var ju=e=>{let[t,n,r]=ul(e);return[t*255,n*255,r*255]},Pa=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function Zu(e,t){if(e){let[r,a,o,s]=[0,1,2,3].map(i=>ju(e[i%e.length]));return{colors:[a,o,r,s,a,Pa(o,s,.5),Pa(a,r,.5)],ahead:s,behind:r}}let n=r=>[0,1,2].map(a=>U(t.a[a]+t.b[a]*Math.cos(2*Math.PI*(t.c[a]*r+t.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:Pa(n(.2),[255,255,255],.45),behind:Pa(n(.7),[0,0,0],.3)}}function Ju({point:e,keep:t,under:n,span:r,above:a,work:o,change:s,S:i,from:l,colors:c,taken:f,engine:h,w:b}){pr=!0;let g=t instanceof HTMLElement?t:null,y=g?.contains(document.activeElement)?document.activeElement:null;g&&(g.inert=!0);let E=()=>{!g||!g.inert||(g.inert=!1,y?.isConnected&&document.activeElement===document.body&&y.focus({preventScroll:!0}))},{canvas:N,renderer:w,pictures:p}=b,v=document.documentElement,M=innerWidth,x=innerHeight,H=f?.lean.canvas.isConnected?f:null,Q=H?H.lean:fl(e,r,t,a),A=H?.gather??0,ee=H?.haze??0,we=hl(t,e,i.sink,A),ge=()=>i.beat>0?Tr(i.beat):void 0,$=l==="center",B=$?"center":l==="left"||l==="right"?"horizontal":"vertical",Z=l==="right",J=l==="top",P=U(Math.sqrt(M*x/Xu),.6,2.2),z=M/P,V=x/P,K=ji(B),Me=K;for(let[F,be]of Object.entries({...Ku,...i.wave}))typeof be=="number"&&Number.isFinite(be)&&(Me[F]=be);K.palette=Zu(c,i.palette),K.cornerRadius=0,K.hairlineWidth/=Math.sqrt(P),K.particleSize/=Math.sqrt(P);let xe=Do(K),G=el(K),X={data:new Float32Array(G.length*3),count:0},de=_o(),ke={x:0,y:0,a:0},R=$&&n?.isConnected?n.getBoundingClientRect():null,Re=Z?M-e.x:e.x,Ce=J?x-e.y:e.y,Ae;if($)Ae=R&&R.width>0?{x:R.left,y:R.top,w:R.width,h:R.height}:{x:Re-29*P,y:Ce-29*P,w:58*P,h:58*P};else if(B==="horizontal"){let F=Math.min(x*.5,240*P);Ae={x:-20*P,y:Ce-F/2,w:40*P,h:F}}else{let F=Math.min(M-48*P,345*P);Ae={x:Re-F/2,y:x-20*P,w:F,h:40*P}}let Qe={x:Ae.x/P,y:Ae.y/P,w:Ae.w/P,h:Ae.h/P},Le=Math.min(2,devicePixelRatio||1,Math.sqrt(Vu/(M*x))),st=Math.max(1,Math.round(M*Le)),gt=Math.max(1,Math.round(x*Le)),I=F=>F.hasAttribute("data-glass-skip")||F===t,O=(F,be)=>{let se=p[F];se.isConnected||document.body.appendChild(se),(se.width!==st||se.height!==gt)&&(se.width=st,se.height=gt);let ze=se.getContext("2d");return ze?(ze.setTransform(Z?-Le:Le,0,0,J?-Le:Le,Z?st:0,J?gt:0),ze.globalAlpha=1,ze.fillStyle=ir(document.body),ze.fillRect(0,0,M,x),Hn(ze,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:M,bottom:x},skip:I}),w.setScreen(se,z,V,K.blur,be),!0):!1};N.width=st,N.height=gt,N.style.width=`${M}px`,N.style.height=`${x}px`,N.style.transform=Z||J?`scale(${Z?-1:1}, ${J?-1:1})`:"",w.clear();let oe=(F=0,be=0)=>{let se=de.radius-Er;if(se<=0)return"none";let ze=[],Be=(he,ce)=>ze.push(`${(he-F).toFixed(1)}px ${(ce-be).toFixed(1)}px`);for(let[he,ce]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Be(he*M,ce*x);let Ye=Math.cos(de.tilt),le=Math.sin(de.tilt);for(let he=0;he<=56;he++){let ce=he/56*Math.PI*2,it=((Math.cos(ce)>=0?de.spine:-de.spine)+se*Math.cos(ce))/de.squash,Tt=se*Math.sin(ce),yn=(de.ox+Ye*it-le*Tt)*P,an=(de.oy+le*it+Ye*Tt)*P;Be(Z?M-yn:yn,J?x-an:an)}return`polygon(evenodd, ${ze.join(", ")})`},dt=Er+K.swell+12,Pe="waiting",Ge=performance.now(),qe=0,Ke=0,Et=0,Kt=1,et={gather:A,haze:ee},Ie=!1,bt=null,tt=null,ht=new Set,Ot=()=>{for(let F of b.cut??[])F.style.clipPath=""},zt=()=>{let F=!!bt&&!de.hasCleared;bt?.skipTransition(),Q?.end(),Q=null,E(),F&&Ie&&(Ie=!1,O(1,"content"))},Te=F=>{zt(),F instanceof PointerEvent&&F.isPrimary&&F.button===0&&dl(F)},mt=()=>{bt=null,tt?.cancel(),tt=null,Ot();for(let F of Fa)removeEventListener(F,Te,!0);v.removeAttribute("data-sweep"),ll(ht),t?.removeAttribute("data-sweep-kept"),Pe==="run"&&zt()},Rt=()=>{Et=performance.now(),Kt=et.gather,Pe="run"},wn=F=>F.catch(()=>{}).then(()=>{zt(),Ie=!1,O(0,"content"),requestAnimationFrame(Rt)}),Gt=()=>{Pe="turn",Q?.still(),O(0,"content"),document.body.appendChild(N),Na(ht),v.setAttribute("data-sweep",""),R&&t?.setAttribute("data-sweep-kept","");let F=Promise.resolve(),be=!1,se=document.startViewTransition(async()=>{F=Promise.resolve().then(s),be=!await Promise.race([F.then(()=>!0,()=>!0),Tr(sl).then(()=>!1)]),be||(Ie=O(1,"revealed"),Na(ht))});bt=se,se.finished.catch(()=>{}).then(mt),se.ready.then(()=>{if(be){se.skipTransition(),wn(F);return}if(R)try{tt=v.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),tt.pause()}catch{}for(let ze of Fa)addEventListener(ze,Te,{capture:!0,passive:!0});Rt()},()=>void wn(F))},Rn=()=>{Q?.end(),Q=null,we.end(),bt?.skipTransition(),Ot(),w.lost||w.clear(),N.remove(),pr=!1,E()};Promise.all([o,Tr(i.gather)]).then(ge).then(()=>{qe=performance.now(),Ke=et.gather,Pe="snap"},Rn);let xn=R?Math.max(...[R.left,R.right].flatMap(F=>[R.top,R.bottom].map(be=>Math.hypot(F-(R.left+R.width/2),be-(R.top+R.height/2))))):0;return h.drive(()=>{if(!pr)return!1;let F=performance.now(),{gather:be,haze:se}=et;if(Pe==="waiting"||Pe==="snap"){let ze=U((F-Ge)/(i.gather+i.beat));if(be=A+Math.max(0,i.hold-A)*zn(ze)*ze,se=ee,Pe==="snap"){let Be=Math.max(i.strike,Ke),Ye=Be>0?i.snap*(1-Ke/Be):0,le=Ye>0?U((F-qe)/Ye):1;if(be=Ke+(Be-Ke)*cl(le),se=ee+(1-ee)*zn(le),le>=1)return et={gather:be,haze:se},Q?.lean(be,se),we.to(be),Gt(),!0}}else if(Pe==="run"){if(w.lost)return Rn(),!1;let ze=F-Et,Be=U(ze/(xe*1e3)),Ye=Math.max(0,1-ze/Math.max(1,i.letGo))**2;if(be=Kt*Ye,se=Math.min(1,Kt)*Ye,Be>=1)return Rn(),!1;if(Ji(Be,Qe,z,V,K,null,de),bt){if(de.hasCleared)zt();else if(b.cut){b.cut[0].style.clipPath=oe();let he=Q?.canvas.getBoundingClientRect();b.cut[1].style.clipPath=he?oe(he.left,he.top):""}tt&&(tt.currentTime=zn(U((de.radius*P-xn-24)/(.3*x)))*1e3)}let le=0;for(let he of G)tl(he,de,Qe,K,ke),!(ke.a<=.002)&&(X.data[le*3]=ke.x,X.data[le*3+1]=ke.y,X.data[le*3+2]=Math.floor(he.size*10)+Math.min(ke.a,.999),le++);X.count=le,w.setSize(z,V),w.setBlur(K.blur),w.render(de,K,Qi(Be*xe,z,V,0,K.rimPulse),X,{floor:0,gain:1,round:!0,same:!Ie,release:Ie?dt:0})}return et={gather:be,haze:se},Q?.lean(be,se),we.to(be),!0}),!0}var zn=e=>e*e*(3-2*e),cl=e=>1-(1-e)**3,ul=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Tr=e=>new Promise(t=>setTimeout(t,e));function dl(e){let t=a=>{if(r(),a.target!==document.documentElement)return;let o=document.elementFromPoint(e.clientX,e.clientY);!(o instanceof HTMLElement)||o===document.documentElement||(a.stopImmediatePropagation(),o.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),o.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function Qu({zone:e,along:t,lag:n,center:r,sideways:a,far:o}){let l=n+e,c=Math.ceil((l+e+1.5*t)/4),f=c*4,h=document.createElement("canvas");h.width=a?c:96,h.height=a?96:c;let b=h.getContext("2d");if(!b)return null;let g=b.createImageData(h.width,h.height);for(let N=0;N<96;N++){let w=U(((N+.5)/96-r)/.5,-1,1),p=l-n*w*w;for(let v=0;v<c;v++){let M=U(((v+.5)*4-p+e)/(2*e)),x=o?c-1-v:v;g.data[(a?N*h.width+x:x*h.width+N)*4+3]=Math.round(255*M*M*(3-2*M))}}b.putImageData(g,0,0);let y=h.toDataURL("image/png"),E=new Image;return E.src=y,E.decode?.().catch(()=>{}),{url:y,length:f,crest:l,read:E}}var pr=!1,ed=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,fl=(e,t,n,r)=>Xi(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(a=>a===n)});function hl(e,t,n,r){let a=n>0&&e instanceof HTMLElement?e:null;if(!a)return{to:i=>{},end:()=>{}};let o=a.getBoundingClientRect(),s={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${t.x-o.left}px ${t.y-o.top}px`,{to:i=>void(a.style.transform=`scale(${(1/(1+n*cn.pull*Math.max(0,i-r))).toFixed(4)})`),end:()=>{a.style.transformOrigin=s.origin,a.style.transform=s.transform}}}var al=null;function ml({at:e,keep:t,under:n=t,span:r,above:a,tune:o,work:s,change:i,...l}){let c={...ol,...o},f=l.from??c.from,h=l.colors!==void 0?l.colors:c.colors,b=al;al=null;let g=ed()&&!pr?er():null,y=g&&c.look==="wave"?Yu():null;if(g&&y)return Ju({point:e,keep:t,under:n,span:r,above:a,work:s,change:i,S:c,from:f,colors:h?.length?h:null,taken:b,engine:g,w:y});let E=g&&Hu();if(!g||!E)return b?.lean.end(),!1;pr=!0;let N=t instanceof HTMLElement?t:null,w=N?.contains(document.activeElement)?document.activeElement:null;N&&(N.inert=!0);let{canvas:p,gl:v,at:M}=E,x=document.documentElement,H=innerWidth,Q=innerHeight,A=Math.min(2,devicePixelRatio||1),ee=b?.lean.canvas.isConnected?b:null,we=ee?ee.lean:fl(e,r,t,a),ge=ee?.gather??0,$=ee?.haze??0,B=hl(t,e,c.sink,ge),Z=()=>c.beat>0?Tr(c.beat):void 0,J=h?.length?h:null,P=f==="center",z=f==="left"||f==="right",V=f==="bottom"||f==="right",K=c.wake>0&&!!J,Me=Math.max(.2,c.linger),xe=K?Me:Math.max(.2,Math.sqrt(4.6/c.tight)),G=Math.hypot(Math.max(e.x,H-e.x),Math.max(e.y,Q-e.y))/Q,X=P?{start:0,end:G+xe}:{start:-.2,end:1+xe+c.curve},de=U(z?e.y/Q:e.x/H),ke=(F,be)=>{let se=V?1-be:be;return z?[se*H,F*Q]:[F*H,se*Q]},R=(F,be=0,se=0)=>{let ze=X.start+(X.end-X.start)*F,Be=[],Ye=(le,he)=>Be.push(`${(le-be).toFixed(1)}px ${(he-se).toFixed(1)}px`);if(P){let le=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[he,ce]of le)Ye(he*H,ce*Q);for(let he=0;he<=48;he++){let ce=he/48*Math.PI*2;Ye(e.x+Math.cos(ce)*ze*Q,e.y+Math.sin(ce)*ze*Q)}return`polygon(evenodd, ${Be.join(", ")})`}for(let le=0;le<=32;le++){let he=-.02+1.04*le/32,ce=U((he-de)/.5,-1,1);Ye(...ke(he,ze-c.curve*ce*ce))}return Ye(...ke(1.02,ze+3)),Ye(...ke(-.02,ze+3)),`polygon(${Be.join(", ")})`},Re=z?H:Q,Ce=P?0:Math.max(0,c.soft)*.5*Re/Math.sqrt(c.tight),Ae=Ce>0?Qu({zone:Ce,along:Re,lag:c.curve*Re,center:de,sideways:z,far:V}):null,Qe=((P?G:1+c.curve+Ce/Re)-X.start)/(X.end-X.start);p.width=Math.round(H*A),p.height=Math.round(Q*A),p.style.width=`${H}px`,p.style.height=`${Q}px`,v.viewport(0,0,p.width,p.height),v.uniform2f(M.uRes,p.width,p.height),v.uniform1f(M.uTight,c.tight),v.uniform2f(M.uTravel,X.start,X.end),v.uniform1f(M.uHue,E.hue),v.uniform1f(M.uBrightness,x.getAttribute("data-theme")==="dark"?c.dim:c.brightness),v.uniform1f(M.uSwell,c.swell),v.uniform1f(M.uCurve,c.curve),v.uniform1f(M.uCenter,de),v.uniform1f(M.uFrom,Gu.indexOf(f)),v.uniform2f(M.uOrigin,e.x*A,e.y*A),v.uniform1f(M.uEdge,c.edge*A),v.uniform1f(M.uTones,c.tones),v.uniform1f(M.uWake,c.wake*A),v.uniform1f(M.uLine,Math.max(.5,c.line)*A),v.uniform1f(M.uDots,c.dots),v.uniform1f(M.uDpr,A),v.uniform1f(M.uLinger,Me);let Le=P&&n?n.getBoundingClientRect():null,st=()=>{let F=n?.isConnected?n.getBoundingClientRect():null;if(!n||!F||F.width<=0)return;let be=Math.min(F.width/2,F.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);v.uniform4f(M.uUnder,(F.left+F.width/2)*A,(F.top+F.height/2)*A,F.width/2*A,F.height/2*A),v.uniform1f(M.uUnderR,be*A)};v.uniform4f(M.uUnder,0,0,0,0),Le&&st();let gt=Le?Math.max(Math.hypot(Le.left-e.x,Le.top-e.y),Math.hypot(Le.right-e.x,Le.top-e.y),Math.hypot(Le.left-e.x,Le.bottom-e.y),Math.hypot(Le.right-e.x,Le.bottom-e.y)):0,I=[(gt+24)/(X.end*Q),(gt+24)/(X.end*Q)+.3/X.end].map(F=>U(F,0,.98)),O=F=>1-zn(U((F-I[0])/Math.max(.001,I[1]-I[0])));if(v.uniform1f(M.uStops,J?1:0),J)for(let F=0;F<4;F++)v.uniform3f(M[`uC${F}`],...ul(J[F%J.length]));let{a:oe,b:dt,c:Pe,d:Ge}=c.palette;v.uniform3f(M.uPalA,oe[0],oe[1],oe[2]),v.uniform3f(M.uPalB,dt[0],dt[1],dt[2]),v.uniform3f(M.uPalC,Pe[0],Pe[1],Pe[2]),v.uniform3f(M.uPalD,Ge[0],Ge[1],Ge[2]),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT),document.body.appendChild(p);let qe=c.hold>=c.strike,Ke="waiting",Et=performance.now(),Kt=0,et=0,Ie=0,bt=1,tt=1,ht={gather:ge,haze:$,progress:0,strength:0},Ot=null,zt=[],Te=new Set,mt=()=>{Ot?.skipTransition(),we?.end(),we=null},Rt=F=>{mt(),F instanceof PointerEvent&&F.isPrimary&&F.button===0&&dl(F)},wn=()=>{Ot=null;for(let F of zt)F.cancel();zt=[];for(let F of Fa)removeEventListener(F,Rt,!0);x.removeAttribute("data-sweep"),ll(Te),t?.removeAttribute("data-sweep-kept"),Ke==="run"&&mt()},Gt=()=>{Ie=performance.now(),bt=ht.strength,tt=ht.gather,Ke="run"},Rn=()=>{Ke="turn",we?.still(),Na(Te),x.setAttribute("data-sweep",""),Le&&t?.setAttribute("data-sweep-kept","");let F=Promise.resolve(),be=!1,se=document.startViewTransition(async()=>{F=Promise.resolve().then(i),be=!await Promise.race([F.then(()=>!0,()=>!0),Tr(sl).then(()=>!1)]),be||Na(Te)});Ot=se,se.finished.catch(()=>{}).then(wn),se.ready.then(()=>{if(be){se.skipTransition(),F.catch(()=>{}).then(()=>{mt(),requestAnimationFrame(Gt)});return}let ze=(he,ce=0,it=0)=>{try{let Tt=x.animate({clipPath:[R(0,ce,it),R(1,ce,it)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:he});Tt.pause(),zt.push(Tt)}catch{}},Be=(he,ce=0,it=0)=>{if(!Ae)return!1;try{let Tt=Wt=>{let yt=(X.start+(X.end-X.start)*Wt)*Re-Ae.crest,vt=V?Re-yt-Ae.length:yt;return z?`${(vt-ce).toFixed(1)}px ${-it}px`:`${-ce}px ${(vt-it).toFixed(1)}px`},yn=z?`${Ae.length}px ${Q}px`:`${H}px ${Ae.length}px`,an=`url("${Ae.url}")`,Ee=x.animate({maskImage:[an,an],maskSize:[yn,yn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Tt(0),Tt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:he});return Ee.pause(),zt.push(Ee),!0}catch{return!1}},Ye=(he,ce=0,it=0)=>void(Be(he,ce,it)||ze(he,ce,it));Ye("::view-transition-old(root)");let le=we?.canvas.getBoundingClientRect();if(le&&Ye("::view-transition-new(sweep-lean)",le.left,le.top),Le)try{let he=x.animate({opacity:[1,1,0,0],offset:[0,I[0],I[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});he.pause(),zt.push(he)}catch{}for(let he of Fa)addEventListener(he,Rt,{capture:!0,passive:!0});Gt()},()=>F.catch(()=>{}).then(()=>{mt(),Gt()}))},xn=()=>{we?.end(),we=null,B.end(),Ot?.skipTransition(),p.remove(),pr=!1,N&&(N.inert=!1,w?.isConnected&&document.activeElement===document.body&&w.focus({preventScroll:!0}))};return Promise.all([s,Tr(c.gather)]).then(Z).then(()=>{Kt=performance.now(),et=ht.gather,Ke="snap"},xn),g.drive(()=>{if(!pr)return!1;let F=performance.now(),{gather:be,haze:se,progress:ze,strength:Be}=ht,Ye={along:0,ring:0};if(Ke==="waiting"||Ke==="snap"){let le=U((F-Et)/(c.gather+c.beat));if(be=ge+Math.max(0,c.hold-ge)*zn(le)*le,se=qe?Math.max($,Math.min(1,be)):$,Be=(qe?1:.55)*zn(le),ze=c.peek*zn(le),Ke==="snap"){let he=Math.max(c.strike,et),ce=he>0?c.snap*(1-et/he):0,it=ce>0?U((F-Kt)/ce):1;be=et+(he-et)*cl(it),se=$+(1-$)*zn(it),Be=Math.max(Be,zn(it)),it>=1&&Rn()}}else if(Ke==="run"){let le=F-Ie,he=U(le/c.run),ce=Math.max(0,1-le/c.release)**2;be=tt*ce,se=Math.min(1,tt)*ce;let it=c.rippleRun>0?U(le/c.rippleRun):1;Ye={along:cn.peek+(1-cn.peek)*(1-(1-it)**2.4),ring:c.ripple*(1-it)**1.2*zn(U(le/c.ramp))},ze=c.peek+(1-c.peek)*(1-(1-he)**2.4),Be=(K?1-zn(U((he-.7)/.3)):(1-he)**1.2)*(bt+(1-bt)*zn(U(le/c.ramp)));for(let Tt of zt)Tt.currentTime=U(ze)*1e3;if(Ot&&ze>=Qe&&mt(),he>=1)return xn(),!1}return ht={gather:be,haze:se,progress:ze,strength:Be},we?.lean(be,se),B.to(be),we?.ripple(Ye.along,Ye.ring),v.uniform1f(M.uTime,(F-E.born)/1e3),v.uniform1f(M.uProgress,ze),v.uniform1f(M.uAlpha,U(Be*c.alpha,0,1.5)),v.uniform1f(M.uUnderA,Ke==="run"?O(ze):1),v.uniform1f(M.uDusk,U(c.dusk)*U(be)),Le&&st(),v.clear(v.COLOR_BUFFER_BIT),v.drawArrays(v.TRIANGLE_STRIP,0,4),!0}),!0}function pl(e,t=ol.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),a={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},o=0;for(let f of document.querySelectorAll("[data-sweep-above]"))o=Math.max(o,f.getBoundingClientRect().bottom);let s=o<a.y?o:0,i=t==="top"?{x:a.x,y:s}:t==="bottom"?{x:a.x,y:innerHeight}:t==="left"?{x:0,y:a.y}:t==="right"?{x:innerWidth,y:a.y}:a,l=t==="center"&&o<a.y?(a.y-o)/cn.reach:1/0,c=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:i,keep:e.closest("[data-sweep-keep]")??e,under:c,span:Math.min(innerWidth,innerHeight,l),above:s,from:t}}var Mt=require("react/jsx-runtime"),td={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},nd=3,rd={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},gl={duration:.25,gap:.01},ad=.25,od=.54,sd=.6,id=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,Ba=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,ld={maskImage:`${Ba("to right")},${Ba("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${Ba("to right")},${Ba("to bottom")}`,WebkitMaskComposite:"source-in"},bl={scale:"var(--glass-bend, 1)"},Go="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",Wo={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},cd=()=>(0,Mt.jsxs)("svg",{...Wo,strokeWidth:"2",children:[(0,Mt.jsx)("path",{d:"M4 12h14"}),(0,Mt.jsx)("path",{d:"m11 5 7 7-7 7"})]}),ud=()=>(0,Mt.jsx)("svg",{...Wo,strokeWidth:"2.5","data-glass-spin":"",children:(0,Mt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),dd=()=>(0,Mt.jsx)("svg",{...Wo,strokeWidth:"2.5",children:(0,Mt.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function wl({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:a,errorLabel:o,resetAfter:s=0,resetKey:i,icon:l,sweep:c=!1,material:f="clear",size:h="md",tint:b,disabled:g=!1,className:y="",type:E="button",...N}){let w=td[h],[p,v]=(0,gn.useState)("idle"),[M,x]=(0,gn.useState)(!1),[H,Q]=(0,gn.useState)(!1),[A,ee]=(0,gn.useState)(),[we,ge]=(0,gn.useState)(0),$=(0,gn.useRef)(null),B=(0,gn.useRef)(!0),Z=p==="pending"?r??e:p==="success"?a??e:M?o??e:e;(0,gn.useEffect)(()=>{let G=$.current;if(!G)return;let X=new ResizeObserver(()=>ee(G.offsetWidth));return X.observe(G),()=>X.disconnect()},[]),(0,gn.useEffect)(()=>(B.current=!0,()=>{B.current=!1}),[]),(0,gn.useEffect)(()=>{if(p!=="success"||!s)return;let G=setTimeout(()=>v("idle"),s);return()=>clearTimeout(G)},[p,s]);let J=(0,gn.useRef)(0),P=(0,gn.useRef)(i);(0,gn.useEffect)(()=>{Object.is(P.current,i)||(P.current=i,J.current++,v("idle"),x(!1))},[i]);let z=G=>{if(p!=="idle"||g)return;let X=++J.current,de=()=>B.current&&X===J.current;Q(!0),x(!1),v("pending");let ke=new Promise(Le=>Le(t())),R=()=>{de()&&(v("success"),ge(Le=>Le+1))},Re=Le=>{de()&&(v("idle"),x(!0)),n?.(Le)},Ce=c===!0?{}:c||null;if(!Ce)return void ke.then(R,Re);let Ae=()=>{let Le;return(0,vl.flushSync)(()=>{R(),Le=Ce.change?.()}),Le},Qe=pl(G,Ce.from);f==="clear"&&(Qe.under=null),ml({...Qe,colors:Ce.colors,tune:Ce.tune,work:ke,change:Ae})?ke.catch(Re):ke.then(Ae,Re)},V=H?{"data-glass-in":""}:{},K=typeof Z=="string",Me=H?K?gl.duration+gl.gap*Math.max(0,Array.from(Z).length-1):ad:0,xe=Math.max(Me,H?od:0)+sd;return(0,Mt.jsxs)("button",{type:E,"data-glass-host":"","data-glass-tempo":"quick","data-state":p,"aria-busy":p==="pending","aria-disabled":p!=="idle"||void 0,disabled:g,onClick:G=>z(G.currentTarget),style:{paddingRight:w.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${w.host} ${rd[f]} ${y}`,...N,children:[(0,Mt.jsx)(Ma,{material:f,tint:b,droplet:p==="idle"?"apart":"merged",pulse:we,pulseHold:xe}),(0,Mt.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:id}),(0,Mt.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${Go}`,style:{width:A,...ld,...bl},children:[(0,Mt.jsx)("span",{ref:$,className:"invisible absolute",children:Z}),K?(0,Mt.jsx)("span",{children:Array.from(Z,(G,X)=>(0,Mt.jsx)("span",{...H?{"data-glass-letter":""}:{},style:{"--glass-c":X},children:G},X))},p):(0,Mt.jsx)("span",{...V,children:Z},p)]}),(0,Mt.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${Go}`,style:{width:p==="idle"?w.apart-w.merged:0}}),p==="idle"&&(0,Mt.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:w.cap}}),(0,Mt.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${Go} ${w.drop}`,style:{...bl,translate:p==="idle"?void 0:`${-nd}px`},children:(0,Mt.jsx)("span",{className:"flex",...V,children:p==="pending"?(0,Mt.jsx)(ud,{}):p==="success"?(0,Mt.jsx)(dd,{}):l??(0,Mt.jsx)(cd,{})},p)}),(0,Mt.jsx)("span",{className:"sr-only",children:e}),(0,Mt.jsx)("span",{role:"status",className:"sr-only",children:p==="pending"?r??"":p==="success"?a??"":M?o??"":""})]})}var bn=require("react");var ct=require("react/jsx-runtime"),qo=80,za={speed:.6,from:.5,window:80},Da=qo*1.35/120,xl=.12,fd=.2,hd=.12,md={omega:17,zeta:.8},pd=.2,gd=.74,bd=.043,vd=1.35,wd=.8,xd={omega:24,zeta:.32},yd=.78,$o=16,kd=.75,Sd=1.15,Md=.2,Ed=.6,Rd="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",Td=.8,Cd=6,Ia="inset(8px 0 round 999px)",Ad=.9,Ld=4200,jr={seconds:2,spread:2,reach:75},Pd=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*jr.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},Fd=.6,Nd={omega:18,zeta:1},Uo={omega:40,zeta:1},Bd={omega:20,zeta:1},zd={omega:30,zeta:1},yl=.25,kl=4,Dd=.75,Id=.09,Sl=.12,_d=29,Od=18.7,Gd=.99,Wd={omega:13.4,zeta:1},$d={omega:22,zeta:.75},Ud={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},Xo={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},Hd=[9.5,5.5,16,12,9.5,18.5],qd=[4.5,12.75,10.5,18.75,19.5,5.25],Ho=e=>{let t=Hd.map((n,r)=>+ut(n,qd[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},Xd=()=>(0,ct.jsx)("svg",{...Xo,strokeWidth:"2.5","data-glass-spin":"",children:(0,ct.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function _a({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:a,errorLabel:o,threshold:s=.9,resetAfter:i=0,hint:l=!0,shimmer:c=!0,icon:f,size:h="md",fillClassName:b="bg-[#3291FF] text-white",fill:g=!0,mirror:y=!1,disabled:E=!1,className:N=""}){let w=Ud[h],[p,v]=(0,bn.useState)("idle"),[M,x]=(0,bn.useState)(!1),[H,Q]=(0,bn.useState)(!1),A=(0,bn.useRef)(null),ee=(0,bn.useRef)(null),we=(0,bn.useRef)(null),ge=(0,bn.useRef)(!0),$=(0,bn.useRef)(""),B=G=>{v("idle"),x(G),we.current?.unlock()},Z=async()=>{Q(!0),x(!1),v("pending");try{await t(),ge.current&&v("success")}catch(G){ge.current&&B(!0),n?.(G)}},J=M?o??e:e,P=c&&!M&&!E,z=(0,bn.useRef)({run:Z,threshold:s,hint:l,disabled:E,state:p,fill:g,mirror:y,shimmers:P});z.current={run:Z,threshold:s,hint:l,disabled:E,state:p,fill:g,mirror:y,shimmers:P},(0,bn.useEffect)(()=>(ge.current=!0,()=>{ge.current=!1}),[]),(0,bn.useEffect)(()=>we.current?.wake(),[p,P]),(0,bn.useEffect)(()=>{if(p!=="success"||!i)return;let G=setTimeout(()=>B(!1),i);return()=>clearTimeout(G)},[p,i]),(0,bn.useEffect)(()=>{let G=A.current,X=ee.current,de=X?.getContext("2d");if(!G||!X||!de)return;let ke=q=>G.querySelector(`[data-glass-slide="${q}"]`),R=ke("track"),Re=ke("bed"),Ce=ke("label"),Ae=ke("fill"),Qe=ke("copy"),Le=ke("status"),st=ke("thumb"),gt=ke("disc"),I=ke("done"),O=ke("mark"),oe=ke("glyph"),dt=ke("spinner"),Pe=ke("check");if(!R||!Re||!Ce||!Ae||!Qe||!Le||!st||!gt||!I||!O||!dt||!Pe)return;let Ge=O.querySelector('[data-glass-slide="ink"]'),qe=Pe.querySelector("path"),Ke=er(),Et=window.matchMedia("(prefers-reduced-motion: reduce)"),Kt=0,et=0,Ie=0,bt=0,tt=1,ht=[1,1,1],Ot=[.2,.57,1],zt=[1,1,1],Te="none",mt=z.current.state!=="idle",Rt=mt,wn=!1,Gt=0,Rn=0,xn=-1,F=[],be=0,se=0,ze=!1,Be=!1,Ye="",le={x:0,v:0},he={x:0,v:0},ce=1,it=1,Tt=0,yn={x:0,v:0},an=8,Ee=8,Wt=!1,yt="",vt=!1,Dt=!1,Ct={x:0,v:0},$t={x:mt?1:0,v:0},un={x:0,v:0},on={x:0,v:0},Yt={x:0,v:0},Tn={x:0,v:0},Jt={x:0,v:0},Pn={x:0,v:0},Qt=z.current.state==="success",en="",On=!1,Xe=!1,At=[],Yn=()=>{let q=ke("band"),D=q?.firstElementChild,ne=!!q&&!!D&&z.current.shimmers&&L.visible&&!On&&!Et.matches;if(ne===Xe||(Xe=ne,At.forEach(ae=>ae.cancel()),At=[],!ne||!q||!D))return;let ve=`translateX(${jr.reach}%)`,_e=`translateX(${-jr.reach}%)`,Ve={duration:jr.seconds*1e3,iterations:1/0};At=[q.animate({transform:[_e,ve]},Ve),D.animate({transform:[ve,_e]},Ve)]},Fn=null,jn=null,Gn="",Wn=()=>void(Gn=""),Zn=(q,D)=>{let ne=Xe?ke("band"):null,ve=ne?.firstElementChild;if(!ne||!ve)return;let _e=ve.getBoundingClientRect(),Ve=ne.getBoundingClientRect(),ae=Math.ceil(_e.width),nt=Math.ceil(_e.height),Fe=(Fn??=document.createElement("canvas")).getContext("2d"),ie=(jn??=document.createElement("canvas")).getContext("2d");if(!Fe||!ie||!ae||!nt)return;let Oe=Math.min(2,window.devicePixelRatio||1);Fn.width=Math.ceil(ae*Oe),Fn.height=Math.ceil(nt*Oe);let me=getComputedStyle(ve),De=`${ae}|${nt}|${Oe}|${ve.textContent}|${me.color}|${me.font}|${me.letterSpacing}|${me.textTransform}|${me.direction}|${document.documentElement.lang}`;De!==Gn&&(Gn=De,jn.width=Fn.width,jn.height=Fn.height,ie.setTransform(Oe,0,0,Oe,0,0),Hn(ie,ve,{origin:_e})),Fe.drawImage(jn,0,0),Fe.setTransform(Oe,0,0,Oe,0,0);let Ze=Ve.left+Ve.width/2-_e.left,We=jr.spread*(ve.textContent??"").length,je=Fe.createLinearGradient(Ze-We,0,Ze+We,0);if(je.addColorStop(0,"rgba(0,0,0,0)"),je.addColorStop(.5,"#000"),je.addColorStop(1,"rgba(0,0,0,0)"),Fe.globalCompositeOperation="destination-in",Fe.fillStyle=je,Fe.fillRect(0,0,ae,nt),q.save(),yt!=="hidden"){let dn=Ae.getBoundingClientRect().right-D.left;q.beginPath(),q.rect(dn,-1e4,2e4,2e4),q.clip()}q.globalAlpha=Number(Ce.style.opacity||1),q.drawImage(Fn,_e.left-D.left,_e.top-D.top,ae,nt),q.restore()},u=()=>{if(Kt=G.offsetWidth,et=G.offsetHeight,Ie=st.offsetWidth,bt=(et-Ie)/2,tt=Math.max(1,Kt-et),an=Math.max(0,-Re.offsetTop),Ee=Math.max(0,bt-Ae.offsetTop),G.style.setProperty("--glass-slide-ink",getComputedStyle(Ae).color),Qe.style.width=`${Kt-et}px`,Rt&&Te==="none"&&(le.x=he.x=tt),Ke){let q=Ke.resolveColor(getComputedStyle(gt).backgroundColor);ht=[q[0],q[1],q[2]];let D=Ke.resolveColor(getComputedStyle(I).backgroundColor);Ot=[D[0],D[1],D[2]];let ne=Ke.resolveColor(ir(G.parentElement));zt=[ne[0],ne[1],ne[2]]}},d=()=>{let q=U(le.x/tt),D=U($t.x),ne=D*tt,ve=Ie/2,_e=Te==="drag"?0:Math.max(0,-le.x),Ve=Math.min(Md,Sd*_e/Ie),ae=Math.max(le.x,-(bt+ve*Ve));Tt=ae;let nt=Math.min(0,Tt+ve*Ve),Fe=Math.max(0,he.x-ne-nt),ie=Math.max(0,Tt-ne-nt),Oe=ie-Fe,me=12*q,De=U(Math.abs(le.v)/(22*Ie)),Ze=Math.min($o,kd*Math.min(bt,Math.max(0,-ae))),We=Math.min($o,yd*Math.max(0,ae-tt));ce=(1+fd*De)*(1-Ve)*(1+Sl*Jt.x),it=(1-hd*De)*(1+Ed*Ve)*(1+Sl*Pn.x),gt.style.scale=Math.abs(ce-1)>.004||Math.abs(it-1)>.004?`${ce.toFixed(3)} ${it.toFixed(3)}`:"";let je=String(+((1-.7*q)*(1-Ln(0,1/3,D))).toFixed(3)),dn=Math.max(0,yn.x)*bd*et*(1+wd*De),fn=vd*Ie/2;st.style.translate=`${Tt.toFixed(2)}px`,R.style.left=`${(ne-Ze).toFixed(2)}px`,R.style.right=`${(-We).toFixed(2)}px`,Ae.style.translate=`${(ne+nt).toFixed(2)}px`,Ae.style.width=`${(Math.max(Fe,ie)+Ie).toFixed(2)}px`;let kn=dn*Td;if(Oe>.5||kn>.02){let lt=Fe+ve,An=ie+ve,wt=Un=>kn*Math.exp(-(((Un-An)/fn)**2)),j=Math.max(1,Math.round((lt-ve)/6)),pt="",at="";for(let Un=0;Un<=j;Un++){let tr=ve+(lt-ve)*Un/j,Ar=wt(tr);pt+=`L${tr.toFixed(1)} ${(Ee-Ar).toFixed(2)}`,at=`L${tr.toFixed(1)} ${(Ee+Ie+Ar).toFixed(2)}${at}`}let rt=lt,En="",Ht="";if(Oe>.5){let Un=Math.min(pd*Oe,gd*ve),tr=(lt+Oe/2).toFixed(1),Ar=(Ee+Un).toFixed(2),jo=(Ee+Ie-Un).toFixed(2);En=`C${tr} ${Ar} ${tr} ${Ar} ${An.toFixed(1)} ${(Ee-wt(An)).toFixed(2)}`,Ht=`C${tr} ${jo} ${tr} ${jo} ${lt.toFixed(1)} ${(Ee+Ie+wt(lt)).toFixed(2)}`,rt=An}let hn=wt(ve),br=wt(rt),Cr=Un=>`A${ve} ${(ve+Un).toFixed(2)} 0 0 1 `;Ae.style.clipPath=`path('M${ve} ${(Ee-hn).toFixed(2)}${pt}${En}${Cr(br)}${rt.toFixed(1)} ${(Ee+Ie+br).toFixed(2)}${Ht}${at}${Cr(hn)}${ve} ${(Ee-hn).toFixed(2)}Z')`,Wt=!0}else Wt&&(Ae.style.clipPath=Ia,Wt=!1);let Nn=Math.max(Fe,ie)-.5,$n=z.current.fill?ut(Be?U(Ct.x):0,1,U(Nn/Cd)):0,jt=$n<.01?"hidden":$n>.99?"":String(+$n.toFixed(3));jt!==yt&&(yt=jt,Ae.style.visibility=jt==="hidden"?"hidden":"",Ae.style.opacity=jt==="hidden"?"":jt);let Je=Kt-ne+Ze+We;if(dn>.02&&Je-et>1){let lt=et/2,An=bt+Tt+Ie/2-ne+Ze,wt=hn=>dn*Math.exp(-(((hn-An)/fn)**2)),j=Math.max(2,Math.round((Je-et)/6)),pt="",at="";for(let hn=0;hn<=j;hn++){let br=lt+(Je-et)*hn/j,Cr=wt(br);pt+=`L${br.toFixed(1)} ${(an-Cr).toFixed(2)}`,at=`L${br.toFixed(1)} ${(an+et+Cr).toFixed(2)}${at}`}let rt=wt(lt),En=wt(Je-lt),Ht=hn=>`A${lt} ${(lt+hn).toFixed(2)} 0 0 1 `;Re.style.clipPath=`path('M${lt} ${(an-rt).toFixed(2)}${pt}${Ht(En)}${(Je-lt).toFixed(1)} ${(an+et+En).toFixed(2)}${at}${Ht(rt)}${lt} ${(an-rt).toFixed(2)}Z')`,Dt=!0}else Dt&&(Re.style.clipPath=Ia,Dt=!1);Ce.style.translate=`${me.toFixed(2)}px`,Ce.style.opacity=je,On=+je<.01,Qe.style.translate=`${(me-ne-nt).toFixed(2)}px`,Qe.style.opacity=je,Le.style.opacity=String(+Ln(.5,1,D).toFixed(3));let Sn=+U(un.x).toFixed(3),Mn=+U(on.x).toFixed(3),Cn=+U(Yt.x).toFixed(3),sn=+U(Tn.x).toFixed(3),Ut=`${Sn} ${Mn} ${Cn} ${sn} ${Be}`;if(Ut!==en){if(en=Ut,I.style.opacity=Be?"0":String(+Math.sqrt(Mn).toFixed(3)),Re.style.opacity=Mn>0?String(+(1-Mn).toFixed(3)):"",gt.style.opacity=Mn>0&&!Be?String(+(1-Mn).toFixed(3)):"",O.style.opacity=String(+((1-Sn)*(1-sn)).toFixed(3)),dt.style.opacity=String(Sn),Pe.style.opacity=String(+((1-Sn)*sn).toFixed(3)),Ge&&qe){let lt=Ho(Cn);Ge.setAttribute("d",lt),qe.setAttribute("d",lt)}else if(oe){let lt=sn>0&&sn<1;oe.style.scale=lt?String(+ut(1,yl,sn).toFixed(3)):"",oe.style.filter=lt?`blur(${+(kl*sn).toFixed(2)}px)`:"",Pe.style.scale=lt?String(+ut(yl,1,sn).toFixed(3)):"",Pe.style.filter=lt?`blur(${+(kl*(1-sn)).toFixed(2)}px)`:""}}let Pt=String(Math.round(q*100));Pt!==Ye&&G.setAttribute("aria-valuenow",Ye=Pt)},T=()=>{Be&&(Be=!1,Ct.x=Ct.v=0,delete G.dataset.glassMoving,delete G.dataset.glassTraveling,L.dirty=!0)},k=()=>{Be||!Ke||!L.visible||Et.matches||(u(),Be=!0)},m=()=>{mt=!0,Te="none",G.style.cursor=""},S=(q,D)=>{let ne=mt?tt:0;Te==="drag"?ne=Gt<0?bt*Gt/(Ie/2-Gt):Math.min(Gt,tt):Te==="keys"?ne=se*tt:Te==="hold"&&(be=D?1:Math.min(1,be+q/Ad),ne=be*tt,be>=1&&m());let ve=!1;if(D)le.x=he.x=ne,le.v=he.v=yn.x=yn.v=0,T();else{let We=Te==="drag"||Te==="hold";Te!=="none"&&(vt=!1);let je=Bt(le,ne,We?ln.drag:vt?$d:ln.slide,q);je||(vt=!1);let dn=Be&&(We||Math.abs(le.x-ne)>Ie*.06),fn=Be&&Bt(Ct,dn?1:0,ln.press,q);if(Be){let $n=mt&&Te==="none"&&!z.current.fill&&Ct.x>.5;!dn&&!$n?delete G.dataset.glassTraveling:"glassMoving"in G.dataset&&(G.dataset.glassTraveling="")}let kn=Bt(he,le.x,md,q),Nn=Bt(yn,We?1:0,xd,q);ve=je||fn||kn||Nn}mt&&!Rt&&!wn&&Math.abs(le.x-tt)<=Ie*.06&&(Rt=!0,ze=!0,z.current.run());let _e=Rt?1:0,Ve=!1;D?($t.x=_e,$t.v=0):Ve=Bt($t,_e,Wd,q);let ae=!1;wn&&$t.x<=Id&&(wn=mt=!1,ae=vt=!0);let nt=z.current.state,Fe=nt==="success"&&Te==="none"&&$t.x>Gd;Fe&&!Qt&&!D&&(Jt.v+=_d,Pn.v+=Od,Ke?.light(L,{on:gt,press:!0,brief:!0})),Qt=Fe;let ie=nt==="pending"&&$t.x>Fd?1:0,Oe=Fe||nt!=="success"&&on.x>.5&&$t.x>Dd?1:0,me=Fe?1:0,De=!1;if(D)un.x=ie,on.x=Tn.x=Oe,Yt.x=me,Jt.x=Pn.x=0,un.v=on.v=Yt.v=Tn.v=Jt.v=Pn.v=0;else{let We=Bt(un,ie,ie?Nd:Uo,q),je=Bt(on,Oe,Uo,q),dn=Bt(Yt,me,Bd,q),fn=Bt(Tn,Oe,Ge?Uo:zd,q),kn=Bt(Jt,0,ln.hoverX,q),Nn=Bt(Pn,0,ln.hoverY,q);De=We||je||dn||fn||kn||Nn}d(),Yn();let Ze=Xe&&Be&&Ct.x>.05;return ve||Ve||De||ae||Ze||Te==="hold"&&!D},C=0,W=0,_=q=>{C=0;let D=W?Math.min((q-W)/1e3,1/30):1/60;W=q,S(D,Et.matches)?C=requestAnimationFrame(_):W=0},Y=()=>{Ke?Ke.wake():C||(C=requestAnimationFrame(_))},L={canvas:X,ctx:de,dirty:!1,visible:!1,step:S,lens:q=>{if(!Be||!Ke)return null;q&&(u(),Wn());let D=U(Ct.x,-.12,1.15),ne=U(Ct.x),ve=1-ne,_e=z.current.state!=="idle"?72:0,Ve=Math.round(Ie*.75+12)+$o+_e,ae=Math.round(Ie*.3+6)+_e,nt=Math.round(Ie*1.1+8)+_e,Fe=G.getBoundingClientRect(),ie=bt+Tt+Ie/2,Oe=Ke;return{left:-Ve,top:-ae,width:Kt+2*Ve,height:et+ae+nt,unit:Ie/qo,cx:Ve+ie,cy:ae+et/2,hx:Ie/2*(1+xl*D)*ce,hy:Ie/2*(1+xl*D)*it,radius:999,bodyX:0,bevel:ut(qo*.42,62*Da,ne),shadow:.12*ut(.55,1,ne),shadowSoftness:34*Da*ut(.6,1,ne),shadowOffset:22*Da*ut(.5,1,ne),strength:1,color:Qn(ht,Ot,U(on.x)),surface:zt,edgeClear:0,refraction:{paint:me=>{me.translate(Ve,ae),Hn(me,G,{origin:Fe,skip:De=>De===X||De===st||De.dataset.glassSlide==="band",onStale:()=>{L.dirty=!0,Oe.wake()}}),Zn(me,Fe)},refract:ut(6,37,ne)*Da*ut(.06,1,ne),magnify:.12*ne,dispersion:.12*ne,blurCenter:ut(.35,4,ve),blurEdge:ut(2.2,4,ve),frost:ve,part:!0},cursorLight:!0,pointerLight:!0,reflection:z.current.mirror?{height:Ie,paint:(me,De)=>{xa(me,document.body,{left:Fe.left-Ve,top:Fe.top-ae,width:Kt+2*Ve,height:et+ae+nt},De,{skip:Ze=>Ze===X||Ze===st||Ze.hasAttribute("data-glass-skip"),onStale:()=>{L.dirty=!0,Oe.wake()}})}}:void 0,screenX:Fe.left+ie,screenY:Fe.top+et/2}},drawn:()=>{!Be||"glassMoving"in G.dataset||(G.dataset.glassMoving="",(Te!=="none"||Ct.x>.05)&&(G.dataset.glassTraveling=""))},lost:()=>{Ke=null,T(),Y()}},ye=()=>!mt&&!z.current.disabled&&z.current.state==="idle",fe=q=>q.clientX-G.getBoundingClientRect().left,te=q=>{if(Te!=="drag"||q.pointerId!==xn)return;Gt=fe(q)-Rn;let D=q.timeStamp;for(F.push({x:Gt,t:D});F.length>2&&D-F[0].t>za.window;)F.shift();Gt>=tt&&m(),Y()},Ue=q=>{if(Te!=="drag"||q.pointerId!==xn)return;xn=-1,G.style.cursor="";let D=U(Gt,0,tt)/tt,ne=F[0],ve=ne&&q.timeStamp-ne.t>0&&q.timeStamp-ne.t<=za.window*2?(Gt-ne.x)/(q.timeStamp-ne.t):0;F=[],q.type==="pointerup"&&(D>=z.current.threshold||D>=za.from&&ve>=za.speed)?m():Te="none",Y()},kt=q=>{if(q.button!==0||Te==="drag"||!ye())return;let D=fe(q),ne=bt+le.x;if(!(D<ne-10||D>ne+Ie+10)){ze=!0,Te="drag",xn=q.pointerId,Rn=D-le.x,Gt=le.x,F=[{x:le.x,t:q.timeStamp}];try{G.setPointerCapture(q.pointerId)}catch{}G.style.cursor="grabbing",k(),Y()}},ue=q=>{if(!ye())return;let D=q.key,ne=D==="ArrowRight"||D==="ArrowUp"?.1:D==="ArrowLeft"||D==="ArrowDown"?-.1:D==="PageUp"?.25:D==="PageDown"?-.25:0,ve=D===" "||D==="Enter";!ne&&!ve&&D!=="Home"&&D!=="End"||(q.preventDefault(),!(Te==="drag"||ve&&q.repeat)&&(ze=!0,ve?(Te="hold",be=U(le.x/tt)):(se=D==="Home"?0:D==="End"?1:U((Te==="keys"?se:0)+ne),Te="keys",se>=.999?m():se<=.001&&(Te="none")),k(),Y()))},Ft=()=>{Te!=="hold"&&Te!=="keys"||(Te="none",Y())},Nt=q=>{Te==="hold"&&(q.key===" "||q.key==="Enter")&&Ft()};we.current={unlock:()=>{mt&&(Rt=!1,wn=!0,Te="none",Y())},wake:()=>{Yn(),Y()}},G.addEventListener("pointerdown",kt),G.addEventListener("pointermove",te),G.addEventListener("pointerup",Ue),G.addEventListener("pointercancel",Ue),G.addEventListener("keydown",ue),G.addEventListener("keyup",Nt),G.addEventListener("blur",Ft);let St=new IntersectionObserver(([q])=>{L.visible=q.isIntersecting,L.visible&&(k(),L.dirty=!0,Y()),Yn()});St.observe(G);let Lt=new ResizeObserver(()=>{u(),d(),Be&&(L.dirty=!0),Y()});Lt.observe(G),document.fonts?.addEventListener("loadingdone",Wn);let He=setInterval(()=>{ze||!z.current.hint||!ye()||Te!=="none"||!L.visible||Et.matches||document.hidden||(le.v=8*Ie,Y())},Ld);return u(),d(),Ke?.add(L),()=>{Ke?.remove(L),cancelAnimationFrame(C),clearInterval(He),At.forEach(q=>q.cancel()),de.clearRect(0,0,X.width,X.height),St.disconnect(),Lt.disconnect(),document.fonts?.removeEventListener("loadingdone",Wn),G.removeEventListener("pointerdown",kt),G.removeEventListener("pointermove",te),G.removeEventListener("pointerup",Ue),G.removeEventListener("pointercancel",Ue),G.removeEventListener("keydown",ue),G.removeEventListener("keyup",Nt),G.removeEventListener("blur",Ft),G.style.cursor="",delete G.dataset.glassMoving,delete G.dataset.glassTraveling,G.style.removeProperty("--glass-slide-ink"),we.current=null}},[]);let V=H?{"data-glass-in":""}:{},K=p==="pending"?r??"":p==="success"?a??"":"";K&&($.current=K);let Me="absolute flex items-center justify-center overflow-hidden px-2",xe="absolute inset-0 flex items-center justify-center opacity-0";return(0,ct.jsxs)("div",{ref:A,role:"slider",tabIndex:E?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":p==="idle"?0:100,"aria-valuetext":K||void 0,"aria-busy":p==="pending","aria-disabled":E||p!=="idle"||void 0,"data-glass-host":"","data-state":p,"data-disabled":E?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${w.host} ${N}`,children:[(0,ct.jsx)(Bo,{}),(0,ct.jsx)("canvas",{ref:ee,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,ct.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,ct.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:Ia}}),(0,ct.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${b}`}),(0,ct.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,ct.jsx)("span",{...V,children:$.current},$.current)})]}),(0,ct.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${Me} inset-y-0 right-0 ${w.label} ${M?"text-red-600 dark:text-red-400":""}`,children:P?(0,ct.jsxs)("span",{className:"relative",children:[(0,ct.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:J}),(0,ct.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:Pd(J.length),children:(0,ct.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:J})})]}):J}),(0,ct.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${w.fill} ${b}`,style:{clipPath:Ia},children:(0,ct.jsx)("span",{"data-glass-slide":"copy",className:`${Me} top-1 ${w.copy}`,children:J})}),(0,ct.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${g?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${w.thumb}`,children:[(0,ct.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,ct.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${y?Rd:""}`,children:(0,ct.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:f??(0,ct.jsx)("svg",{...Xo,strokeWidth:"2.25",children:(0,ct.jsx)("path",{"data-glass-slide":"ink",d:Ho(0)})})})}),(0,ct.jsx)("span",{"data-glass-slide":"spinner",className:xe,children:(0,ct.jsx)(Xd,{})}),(0,ct.jsx)("span",{"data-glass-slide":"check",className:`${xe} text-[color:var(--glass-slide-ink)]`,children:(0,ct.jsx)("svg",{...Xo,strokeWidth:f?2.5:2.25,children:(0,ct.jsx)("path",{d:Ho(1)})})})]}),(0,ct.jsx)("span",{role:"status",className:"sr-only",children:K||(M?o??"":"")})]})}var Se=require("react/jsx-runtime");function Vd(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function Oa({approval:e}){let[t,n]=(0,Vn.useState)(""),[r,a]=(0,Vn.useState)(""),[o,s]=(0,Vn.useState)(""),i=Array.isArray(e.choices)?e.choices:[],l=i.some(f=>f.acceptsFeedback===!0),c=f=>(n(f.choiceId),a(""),nn(Zt+"/approval",{approvalId:e.approvalId,choiceId:f.choiceId,requirementId:e.requirementId,feedback:f.acceptsFeedback===!0&&o!==""?o:void 0}).catch(h=>a(h instanceof Error?h.message:String(h))).finally(()=>n("")));return(0,Se.jsxs)("div",{className:"mc-card",children:[(0,Se.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,Se.jsx)("div",{className:"mc-card-body",children:Vd(e.subject)}),l?(0,Se.jsx)("input",{className:"mc-input","aria-label":"\u62D2\u7EDD\u8BF4\u660E\uFF08\u53EF\u9009\uFF09",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:o,onChange:f=>s(f.target.value)}):null,(0,Se.jsx)("div",{className:"mc-card-actions",children:i.map(f=>{let h=String(f.decision??"").startsWith("denied");return(0,Se.jsx)(fr,{size:"sm",material:"tinted",className:h?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>c(f),children:t===f.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(f.label??f.decision)},f.choiceId)})}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function Ga({question:e}){let[t,n]=(0,Vn.useState)(!1),[r,a]=(0,Vn.useState)(""),[o,s]=(0,Vn.useState)({}),i=Array.isArray(e.questions)?e.questions:[],l=(w,p)=>s(v=>({...v,[w]:p})),c=w=>w?.selection?.mode==="multiple"&&(w.options??[]).length>0,f=w=>{let p=w?.selection?.minSelections;return typeof p=="number"&&p>=0?p:1},h=w=>{let p=w?.selection?.maxSelections;return typeof p=="number"&&p>0?p:void 0},b=w=>{let p=o[w.id];return p===void 0?!1:p.kind==="multiple"?p.labels.length>=f(w):p.kind==="text"?p.value.trim()!=="":typeof p.label=="string"&&p.label!==""},g=i.length>0&&i.every(b),y=(w,p)=>{if(t)return;if(!c(w)){l(w.id,{kind:"single",label:p.label});return}let v=o[w.id]?.kind==="multiple"?o[w.id].labels:[],M=v.includes(p.label),x=M?v.filter(Q=>Q!==p.label):[...v,p.label],H=h(w);!M&&H!==void 0&&x.length>H||l(w.id,{kind:"multiple",labels:x})},E=(w,p)=>{let v=o[w.id];return v===void 0?!1:v.kind==="multiple"?v.labels.includes(p.label):v.kind==="single"&&v.label===p.label},N=()=>{if(t||!g)return Promise.resolve();let w=i.map(p=>{let v=o[p.id];return v.kind==="multiple"?{questionId:p.id,selectedLabels:v.labels}:v.kind==="text"?{questionId:p.id,freeText:v.value.trim()}:{questionId:p.id,selectedLabel:v.label}});return n(!0),a(""),nn(Zt+"/answer",{userInputId:e.userInputId,answers:w}).catch(p=>{throw a(p instanceof Error?p.message:String(p)),p}).finally(()=>n(!1))};return(0,Se.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,Se.jsx)("div",{className:"mc-card-title",children:i.length>1?`Muse \u5728\u95EE\u4F60\uFF08${i.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),i.map(w=>{let p=c(w),v=h(w),M=(w.options??[]).length===0?"":p?`\u53EF\u591A\u9009${v===void 0?"":`\uFF08\u6700\u591A ${v} \u9879\uFF09`}`:"\u5355\u9009";return(0,Se.jsxs)("div",{className:"mc-card",children:[(0,Se.jsx)("div",{className:"mc-card-body",children:`${w.header??""} ${w.question??""}`.trim()}),M===""?null:(0,Se.jsx)("div",{className:"mc-who",children:M}),(w.options??[]).length>0?(0,Se.jsx)("div",{className:"mc-card-actions",children:(w.options??[]).map(x=>(0,Se.jsx)(fr,{size:"sm","aria-pressed":E(w,x),...E(w,x)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>y(w,x),children:String(x.label)},x.label))}):(0,Se.jsx)("input",{className:"mc-input","aria-label":w.question??"\u56DE\u7B54",placeholder:"\u8F93\u5165\u56DE\u7B54",value:o[w.id]?.kind==="text"?o[w.id].value:"",onChange:x=>l(w.id,{kind:"text",value:x.target.value}),onKeyDown:x=>{x.key!=="Enter"||x.nativeEvent?.isComposing||(x.preventDefault(),N().catch(()=>{}))}})]},w.id)}),(0,Se.jsxs)("div",{className:"mc-card-actions",children:[(0,Se.jsx)(wl,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!g,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>N(),onActionError:w=>a(w instanceof Error?w.message:String(w)),children:"\u63D0\u4EA4\u56DE\u7B54"}),g||i.length===0?null:(0,Se.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function Kd({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,Se.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,Se.jsxs)("div",{className:"mc-warn-body",children:[(0,Se.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,Se.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,Se.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,Se.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}function Wa(){let e=lr(),[t,n]=(0,Vn.useState)(!1),[r,a]=(0,Vn.useState)(""),[o,s]=(0,Vn.useState)(null),i=e.host,l=async g=>{n(!0),a("");try{return await nn(Zt+"/options",{disableSandbox:g}),{ok:!0}}catch(y){return a(y instanceof Error?y.message:String(y)),{ok:!1,error:y}}finally{n(!1)}},c=()=>{o!==null&&o.phase==="running"||(s({phase:"running"}),nn(Zt+"/sandbox-check",{}).then(g=>s({phase:"done",stdout:String(g?.stdout??""),stderr:String(g?.stderr??""),exitCode:typeof g?.exitCode=="number"?g.exitCode:null,durationMs:typeof g?.durationMs=="number"?g.durationMs:void 0,passed:g?.passed===!0})).catch(g=>s({phase:"error",message:g instanceof Error?g.message:String(g)})))};if(i==null)return null;if(e.disableSandbox===!0)return(0,Se.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,Se.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,Se.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,Se.jsx)("div",{className:"mc-warn-actions",children:(0,Se.jsx)(fr,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>l(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]});if(i.sandbox==="available")return null;let f=i.sandboxReason===null||i.sandboxReason===void 0?"":` (${i.sandboxReason})`,h=o!==null&&o.phase==="running",b=String(i.platformFamily??"").includes("win");return(0,Se.jsxs)("div",{className:"mc-warn",children:[(0,Se.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,Se.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(i.sandbox??"unavailable")}${f}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),(0,Se.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,Se.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",b?(0,Se.jsxs)(Se.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,Se.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,Se.jsx)(Se.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,Se.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,Se.jsx)(Kd,{probe:o}),(0,Se.jsx)("div",{className:"mc-warn-actions",children:(0,Se.jsx)(fr,{size:"sm",disabled:h,onClick:()=>c(),children:h?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,Se.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,Se.jsx)(_a,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>l(!0).then(g=>{if(!g.ok)throw g.error}),onConfirmError:g=>a(g instanceof Error?g.message:String(g)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}var cr=require("react");var Ml=require("react"),rn=require("react/jsx-runtime"),Yd={settings:"M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",folder:"M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18",model:"m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5L3 7m9 5v10M7.5 4.5l9 5",mode:"M12 2 3.5 5.5V11c0 5 4.7 9 8.5 11 3.8-2 8.5-6 8.5-11V5.5ZM8.5 12l2.5 2.5 5-5",effort:"m14 2-11 12h8l-1 8 11-12h-8Z",key:"M15.5 15a6.5 6.5 0 1 0-6.2-4.5L2 18v4h4v-3h3v-3l1.9-1.9A6.5 6.5 0 0 0 15.5 15ZM17 7.5h.1",budget:"M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3m4 4h-5a2 2 0 0 0 0 5h5",down:"m6 9 6 6 6-6",up:"M12 20V4m-7 7 7-7 7 7",back:"M20 12H4m7-7-7 7 7 7",insert:"M18 18 6 6m0 10V6h10",copy:"M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1",check:"m4 12 5 5L20 6",close:"M6 6l12 12M6 18 18 6",diff:"M4 4h16v16H4zM8 9h8m-4-2v4m-4 4h8",search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",test:"M8 3h8m-6 0v7L4 19q-1 2 1 2h14q2 0 1-2l-6-9V3M8 14h8",stop:"M5 5h14v14H5z",jump:"M12 4v16m-6-6 6 6 6-6",terminal:"m4 5 7 7-7 7m9-1h7"};function _t({name:e,size:t=16}){return(0,rn.jsx)("svg",{"aria-hidden":!0,width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:(0,rn.jsx)("path",{d:Yd[e]})})}function $a(){return(0,rn.jsx)("span",{"aria-hidden":!0,className:"mc-mark",children:(0,rn.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",width:"100%",height:"100%",children:[(0,rn.jsx)("path",{d:"M5 18V6l7 7 7-7v12",stroke:"white",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round"}),(0,rn.jsx)("circle",{cx:"19",cy:"18",r:"1.7",fill:"white"})]})})}function El(){let e=(0,Ml.useId)();return(0,rn.jsxs)("svg",{"aria-hidden":!0,className:"mc-wave",viewBox:"0 0 320 96",fill:"none",children:[(0,rn.jsx)("defs",{children:(0,rn.jsxs)("linearGradient",{id:e,children:[(0,rn.jsx)("stop",{stopColor:"#5266ff",stopOpacity:"0"}),(0,rn.jsx)("stop",{offset:".32",stopColor:"#756aff"}),(0,rn.jsx)("stop",{offset:".55",stopColor:"#3489ff"}),(0,rn.jsx)("stop",{offset:".73",stopColor:"#0ebacb"}),(0,rn.jsx)("stop",{offset:"1",stopColor:"#0ebacb",stopOpacity:"0"})]})}),(0,rn.jsx)("g",{stroke:"url(#"+e+")",strokeWidth:".9",children:Array.from({length:26},(t,n)=>{let r=n/25;return(0,rn.jsx)("path",{opacity:.38+.42*r,d:["M 0 49 C 50 49",58+r*19,69-12*r,98+r*14,28+42*r,"S",142+r*16,53-94*r,173+r*15,58-20*r,"S",230+r*10,23+65*r,254+r*12,40+11*r,"Q 288 46 320 47"].join(" ")},n)})})]})}var $e=require("react/jsx-runtime"),jd=[5,10,25,50,100];function Zd(e){switch(e){case"config":return"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function Ua({budget:e,desktop:t=!1}){let[n,r]=(0,cr.useState)(t),[a,o]=(0,cr.useState)(t),[s,i]=(0,cr.useState)(""),[l,c]=(0,cr.useState)(""),[f,h]=(0,cr.useState)(""),b=Number(e?.capUsd??0);if((0,cr.useEffect)(()=>{i(String(b))},[b]),e==null)return null;let g=e.locked===!0,y=Number(e.capUsd??0),E=Number(e.spentUsd??0),N=Number(e.remainingUsd??0),w=Number(e.reservedUsd??0),p=y>0?Math.max(0,Math.min(1,E/y)):0,v=g?"danger":e.status==="near"?"warn":"ok",M=n||g,x=a||g,H=async($,B)=>{if(l!=="")return{ok:!0,skipped:!0};c($),h("");try{let Z=await nn(Zt+"/budget",B);return Z?.budget!==void 0&&It.patch({budget:Z.budget}),{ok:!0}}catch(Z){return h(Z instanceof Error?Z.message:String(Z)),{ok:!1,error:Z}}finally{c("")}},Q=$=>H("set-cap",{action:"set-cap",capUsd:$}),A=()=>{let $=Number(s);return!Number.isFinite($)||$<=0||$>1e5?(h("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):Q($)},ee=Math.max(100,Math.ceil(y)||100),we=Math.max(1,Math.min(ee,Math.round(Number(s)||y||10))),ge=(0,$e.jsxs)($e.Fragment,{children:[(0,$e.jsx)(_t,{name:"budget",size:16}),(0,$e.jsx)("span",{className:"mc-budget-title",children:"\u82B1\u8D39 "+_n(E)+" / "+_n(y)}),(0,$e.jsx)("span",{className:"mc-budget-track","aria-hidden":!0,children:(0,$e.jsx)("span",{className:"mc-budget-fill",style:{width:p*100+"%"}})}),(0,$e.jsx)("span",{className:"mc-budget-remain",children:"\u5269\u4F59 "+_n(N)}),!g&&(0,$e.jsx)(_t,{name:"down",size:14})]});return(0,$e.jsxs)("section",{"aria-label":"\u82B1\u8D39\u62A4\u680F",className:"mc-budget","data-tone":v,"data-open":x,children:[g?(0,$e.jsx)("div",{className:"mc-budget-head",children:ge}):(0,$e.jsx)("button",{type:"button",className:"mc-btn mc-budget-head","data-fold":"\u82B1\u8D39","aria-expanded":x,"aria-controls":x?"mc-fold-budget":void 0,onClick:()=>o(!a),children:ge}),x?(0,$e.jsxs)("div",{id:"mc-fold-budget",className:"mc-fold-body",children:[(0,$e.jsxs)("div",{className:"mc-budget-sub",children:[(0,$e.jsxs)("span",{children:["\u5B89\u5168\u9884\u7559 ",(0,$e.jsx)("strong",{children:_n(w)})]}),(0,$e.jsxs)("span",{children:[e.calls??0," \u6B21\u8C03\u7528"]}),(0,$e.jsxs)("span",{children:["\u4E0A\u9650\u6765\u81EA",Zd(e.capSource)]})]}),g&&(0,$e.jsxs)("div",{className:"mc-warn-body",role:"alert",children:[e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650\u3002",e.lockedCode!=="ledger-corrupt"&&" \u8BF7\u5C06\u4E0A\u9650\u8C03\u81F3\u8DB3\u4EE5\u8986\u76D6\u5DF2\u82B1\u8D39\u548C\u5B89\u5168\u9884\u7559\u7684\u91D1\u989D\uFF0C\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002"]}),M?(0,$e.jsxs)($e.Fragment,{children:[e.capSource==="config"?(0,$e.jsx)("div",{className:"mc-hint",children:"\u91CD\u542F\u65F6\u4F1A\u6062\u590D\u914D\u7F6E\u4E2D\u7684 capUsd\u3002\u8981\u6C38\u4E45\u8C03\u6574\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\u3002"}):null,(0,$e.jsxs)("div",{className:"mc-presets",children:[(0,$e.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),jd.map($=>(0,$e.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":y===$,disabled:l!=="",onClick:()=>Q($),children:`$${$}`},$))]}),(0,$e.jsx)("div",{className:"mc-hint",children:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09"}),(0,$e.jsxs)("div",{className:"mc-cap-row",children:[(0,$e.jsx)("input",{type:"range",className:"mc-range","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09\u6ED1\u6746",min:1,max:ee,step:1,value:we,disabled:l!=="",onChange:$=>i($.target.value)}),(0,$e.jsx)("div",{className:"mc-cap-input",children:(0,$e.jsx)("input",{className:"mc-input",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:s,disabled:l!=="",onChange:$=>i($.target.value)})})]}),(0,$e.jsxs)("div",{className:"mc-budget-actions",children:[(0,$e.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:l!=="",onClick:()=>A(),children:l==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,$e.jsx)(_a,{size:"sm",disabled:l!=="",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>H("reset",{action:"reset",confirm:!0}).then($=>{if(!$.ok)throw $.error}),onConfirmError:$=>h($ instanceof Error?$.message:String($)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,$e.jsxs)("div",{className:"mc-budget-hint",children:[(0,$e.jsx)("span",{children:`\u4E0A\u9650 ${_n(y)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,$e.jsx)("button",{type:"button",className:"mc-btn",disabled:l!=="",onClick:()=>r(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),(0,$e.jsx)("div",{className:"mc-hint",children:t?"\u82B1\u8D39\u5728\u6B64\u684C\u9762\u5E94\u7528\u5185\u7D2F\u8BA1\u3002\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u5F53\u524D\u4F1A\u8BDD\uFF0C\u4E0D\u5F71\u54CD\u5355\u72EC\u542F\u52A8\u7684\u5176\u4ED6 Muse \u8FDB\u7A0B\u3002":"\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u6B64\u63D2\u4EF6\u7684 Muse \u4F1A\u8BDD\u3002\u7EC8\u7AEF\u91CC\u5355\u72EC\u542F\u52A8\u7684 Muse \u4E0D\u53D7\u5F71\u54CD\u3002"})]}):null,f===""?null:(0,$e.jsx)("div",{className:"mc-error",role:"alert",children:f})]})}var vn=require("react");var pe=require("react/jsx-runtime"),Rl=[{value:"none",short:"\u65E0"},{value:"minimal",short:"\u6781\u7B80"},{value:"low",short:"\u4F4E"},{value:"medium",short:"\u4E2D"},{value:"high",short:"\u9AD8"},{value:"xhigh",short:"\u8D85\u9AD8"},{value:"max",short:"\u6700\u5927"},{value:"ultra",short:"\u62C9\u6EE1"}],Ha=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09",short:"\u6309\u9700\u5BA1\u6279"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE",short:"\u672A\u5339\u914D\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09",short:"\u5168\u90E8\u5141\u8BB8"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD",short:"\u672A\u5339\u914D\u62D2\u7EDD"}];function Zr({id:e,title:t,summary:n,open:r,onToggle:a,children:o}){let s=e.slice(8);return(0,pe.jsxs)("section",{className:"mc-fold","data-open":r,children:[(0,pe.jsxs)("button",{type:"button",className:"mc-btn mc-fold-head","data-fold":t,"aria-expanded":r,"aria-controls":r?e:void 0,onClick:a,children:[(0,pe.jsx)(_t,{name:s==="workspace"?"folder":s,size:18}),(0,pe.jsx)("span",{className:"mc-fold-title",children:t}),(0,pe.jsx)("span",{className:"mc-fold-summary",title:n,children:n||"\u9ED8\u8BA4"}),(0,pe.jsx)(_t,{name:"down",size:15})]}),r&&(0,pe.jsx)("div",{className:"mc-fold-body",id:e,children:o})]})}function qa({sessionId:e,initial:t,desktop:n}){let r=lr(),[a,o]=(0,vn.useState)(""),[s,i]=(0,vn.useState)(""),[l,c]=(0,vn.useState)(null),[f,h]=(0,vn.useState)(""),[b,g]=(0,vn.useState)(!1),[y,E]=(0,vn.useState)(t),[N,w]=(0,vn.useState)(r.session?.workspaceRoot??r.workspacePref??""),[p,v]=(0,vn.useState)(!1),M=O=>{E(y===O?"":O),o(""),O==="workspace"&&w(P??""),(O!=="key"||y==="key")&&h("")},[x,H]=(0,vn.useState)(!1),[Q,A]=(0,vn.useState)(""),ee=(0,vn.useRef)(null);(0,vn.useEffect)(()=>{document.activeElement===document.body&&ee.current&&ee.current.querySelector('[aria-expanded="true"]')?.focus({preventScroll:!0})},[p,x,b]),(0,vn.useEffect)(()=>{let O=!0;return $i(Zt+"/auth").then(oe=>{O&&oe?.ok===!0&&c({envKeyPresent:oe.status?.envKeyPresent===!0,stored:oe.status?.stored===!0})}).catch(()=>{}),()=>{O=!1}},[]);let we=r.budget,ge=Array.isArray(we?.models)?we.models:[],$=r.session?.modelId??null,B=r.modelIdPref??null,Z=r.session?.approvalMode,J=r.status==="running",P=r.session?.workspaceRoot??r.workspacePref??null,z=r.workspacePinned??null,V=J||r.status==="starting"||r.approvals.length>0||r.questions.length>0,K=Z!=null,Me=$??B??ge.find(O=>O.isDefault)?.modelId??ge[0]?.modelId??"",xe=ge.map(O=>({value:O.modelId,label:String(O.modelId)}));Me!==""&&!xe.some(O=>O.value===Me)&&xe.push({value:Me,label:`${Me}\uFF08\u5F53\u524D\uFF09`});let G=ge.find(O=>O.modelId===Me),X=async O=>{if(!(x||V)){H(!0),A("");try{let oe=await nn(Zt+"/workspace",{path:O,sessionId:e});oe.snapshot!==void 0&&(It.patch(oe.snapshot),w(oe.snapshot.workspacePref??""))}catch(oe){A(oe instanceof Error?oe.message:String(oe))}finally{H(!1)}}},de=r.effort??r.session?.reasoningEffort??r.effortPref??"",ke=async(O,oe)=>{if(!p){v(!0),o("");try{let dt=await nn(Zt+"/"+O,oe);dt?.snapshot&&It.patch(dt.snapshot),O==="model"&&i("")}catch(dt){o(dt instanceof Error?dt.message:String(dt))}finally{v(!1)}}},R=O=>{O&&O!==Me&&!J&&ke("model",{modelId:O})},Re=O=>{O!==Z&&ke("mode",{mode:O})},Ce=O=>{O!==de&&ke("effort",{effort:O})},Ae=()=>R(s.trim()),Qe=()=>{let O=f.trim();O===""||b||(g(!0),o(""),nn(Zt+"/auth",{action:"set",apiKey:O}).then(oe=>{h(""),oe?.status!==void 0&&c({envKeyPresent:oe.status.envKeyPresent===!0,stored:oe.status.stored===!0})}).catch(oe=>o(oe instanceof Error?oe.message:String(oe))).finally(()=>g(!1)))},Le=()=>{b||(g(!0),o(""),nn(Zt+"/auth",{action:"clear"}).then(O=>{O?.status!==void 0&&c({envKeyPresent:O.status.envKeyPresent===!0,stored:O.status.stored===!0})}).catch(O=>o(O instanceof Error?O.message:String(O))).finally(()=>g(!1)))},st=Ha.find(O=>O.value===Z)?.short??"",gt=Rl.find(O=>O.value===de)?.short??de,I=l===null?"\u72B6\u6001\u672A\u77E5\u2026":l.envKeyPresent?"\u73AF\u5883\u53D8\u91CF\u5DF2\u8BBE\u7F6E":l.stored?"\u5DF2\u4FDD\u5B58":"\u672A\u4FDD\u5B58";return(0,pe.jsxs)("div",{className:"mc-mode",ref:ee,children:[(0,pe.jsx)("div",{className:"mc-section-title",children:"\u5DE5\u4F5C\u73AF\u5883"}),(0,pe.jsxs)("div",{className:"mc-mode-inner",children:[(0,pe.jsx)(Zr,{id:"mc-fold-workspace",title:"\u5DE5\u4F5C\u533A",summary:n?n.workspace||"\u5C1A\u672A\u9009\u62E9":z===null?"\u8DDF\u968F DSH":P,open:y==="workspace",onToggle:()=>M("workspace"),children:n?(0,pe.jsxs)(pe.Fragment,{children:[n.workspace&&(0,pe.jsx)("div",{className:"mc-mode-hint",children:n.workspace}),(0,pe.jsx)("div",{className:"mc-opt-row",children:(0,pe.jsxs)("button",{type:"button",className:"mc-btn","data-desktop":"settings-folder",disabled:!n.canChoose,onClick:n.chooseFolder,children:[(0,pe.jsx)(_t,{name:"folder"}),n.workspace?"\u5207\u6362\u9879\u76EE":"\u9009\u62E9\u9879\u76EE\u6587\u4EF6\u5939"]})}),(0,pe.jsx)("div",{className:"mc-mode-hint",children:V?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u53EA\u9009\u62E9\u4F60\u4FE1\u4EFB\u7684\u672C\u5730\u76EE\u5F55\u3002\u5207\u6362\u9879\u76EE\u4F1A\u6E05\u7A7A\u5F53\u524D\u4F1A\u8BDD\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"})]}):(0,pe.jsxs)("form",{className:"mc-fold-body",onSubmit:O=>{O.preventDefault();let oe=N.trim();oe!==""&&oe!==z&&X(oe)},children:[(0,pe.jsx)("input",{className:"mc-input","aria-label":"\u5DE5\u4F5C\u533A\u8DEF\u5F84",placeholder:"\u8F93\u5165\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84",spellCheck:!1,value:N,disabled:x||V,onChange:O=>w(O.target.value)}),(0,pe.jsxs)("div",{className:"mc-opt-row",children:[(0,pe.jsx)("button",{type:"submit",className:"mc-btn mc-primary",disabled:x||V||N.trim()===""||N.trim()===z,children:x?"\u5E94\u7528\u4E2D\u2026":"\u4F7F\u7528\u6B64\u76EE\u5F55"}),z===null?null:(0,pe.jsx)("button",{type:"button",className:"mc-btn",disabled:x||V,onClick:()=>X(null),children:"\u6062\u590D\u8DDF\u968F DSH"})]}),(0,pe.jsx)("div",{className:"mc-mode-hint",children:V?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u66F4\u6362\u76EE\u5F55\u4F1A\u65B0\u5EFA Muse \u4F1A\u8BDD\uFF0C\u9762\u677F\u5386\u53F2\u4F1A\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"}),Q===""?null:(0,pe.jsx)("div",{className:"mc-error",role:"alert",children:Q})]})}),(0,pe.jsxs)(Zr,{id:"mc-fold-model",title:"\u6A21\u578B",summary:Me,open:y==="model",onToggle:()=>M("model"),children:[(0,pe.jsx)("div",{className:"mc-mode-hint",children:J?"\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u53EF\u4EE5\u5207\u6362\u6A21\u578B\u3002":"\u6BCF\u6B21\u8C03\u7528\u7684\u6700\u9AD8\u9884\u7559\u91D1\u989D"}),(0,pe.jsx)("div",{className:"mc-opt-row mc-models",children:xe.map(O=>{let oe=ge.find(Pe=>Pe.modelId===O.value),dt=O.value===Me;return(0,pe.jsxs)("button",{type:"button",className:"mc-btn","aria-pressed":dt,"aria-description":oe?"\u6700\u574F\u5355\u6B21\u9884\u7559 "+_n(oe.worstUsd):void 0,title:oe===void 0?O.label:`${O.label} \xB7 \u6700\u574F\u5355\u6B21\u9884\u7559 ${_n(oe.worstUsd)}${oe.priced===!1?" \xB7 \u65E0\u76EE\u5F55\u4EF7\u683C\uFF08\u6309\u6700\u8D35\u9884\u7559\uFF09":""}`,disabled:J||p,onClick:()=>R(O.value),children:[(0,pe.jsx)("span",{children:O.label}),oe&&(0,pe.jsxs)("span",{className:"mc-price","aria-hidden":!0,children:[oe.priced===!1?"\u4F30\u7B97 ":"",_n(oe.worstUsd)]}),dt&&(0,pe.jsx)(_t,{name:"check",size:16})]},O.value)})}),(0,pe.jsxs)("div",{className:"mc-custom-row",children:[(0,pe.jsx)("input",{className:"mc-input",placeholder:"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D\uFF0C\u5982 muse-ember-1.1","aria-label":"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D",value:s,disabled:J||p,onChange:O=>i(O.target.value),onKeyDown:O=>{O.key!=="Enter"||O.nativeEvent?.isComposing||(O.preventDefault(),Ae())}}),(0,pe.jsx)("button",{type:"button",className:"mc-btn",disabled:J||p||s.trim()==="",onClick:()=>Ae(),children:"\u4F7F\u7528\u81EA\u5B9A\u4E49"})]}),(0,pe.jsx)("div",{className:"mc-mode-hint",children:"\u4E0B\u4E00\u8F6E\u4F7F\u7528\u65B0\u6A21\u578B\u3002\u65E7\u7248 Muse \u53EF\u80FD\u4F1A\u91CD\u542F\u4F1A\u8BDD\u3002\u672A\u6807\u4EF7\u7684\u6A21\u578B\u6309\u76EE\u5F55\u6700\u9AD8\u4EF7\u4F30\u7B97\u3002"})]}),K?(0,pe.jsx)(Zr,{id:"mc-fold-mode",title:"\u5BA1\u6279\u6A21\u5F0F",summary:st,open:y==="mode",onToggle:()=>M("mode"),children:(0,pe.jsx)("div",{className:"mc-opt-row",children:Ha.map(O=>{let oe=O.value===Z;return(0,pe.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":oe,title:O.label,disabled:p,onClick:()=>Re(O.value),children:O.short},O.value)})})}):null,(0,pe.jsx)(Zr,{id:"mc-fold-effort",title:"\u63A8\u7406\u6863\u4F4D",summary:gt,open:y==="effort",onToggle:()=>M("effort"),children:(0,pe.jsx)("div",{className:"mc-opt-row",children:Rl.map(O=>{let oe=O.value===de;return(0,pe.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":oe,title:O.value,disabled:p,onClick:()=>Ce(O.value),children:O.short},O.value)})})})]}),G&&(0,pe.jsx)("div",{className:"mc-mode-hint mc-reserve",children:"\u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 "+_n(G.worstUsd)}),(0,pe.jsx)("div",{className:"mc-section-title",children:"\u8D26\u6237"}),(0,pe.jsx)("div",{className:"mc-mode-inner",children:(0,pe.jsxs)(Zr,{id:"mc-fold-key",title:"Meta API \u5BC6\u94A5",summary:I,open:y==="key",onToggle:()=>M("key"),children:[(0,pe.jsx)("div",{className:"mc-mode-hint",children:l===null?"\u5BC6\u94A5\u72B6\u6001\u672A\u77E5\u2026":l.envKeyPresent?"\u73AF\u5883\u53D8\u91CF META_API_KEY \u5DF2\u8BBE\u7F6E\uFF08\u4F18\u5148\u4E8E\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF09\u3002":l.stored?"\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF08muse auth\uFF09\u3002":"\u4F7F\u7528\u5DF2\u767B\u5F55\u7684 Muse \u8D26\u53F7\uFF0C\u6216\u5728\u8FD9\u91CC\u7C98\u8D34 API \u5BC6\u94A5\u3002"}),(0,pe.jsxs)("div",{className:"mc-custom-row",children:[(0,pe.jsx)("input",{className:"mc-input",type:"password",placeholder:"\u7C98\u8D34 Meta API \u5BC6\u94A5","aria-label":"Meta API \u5BC6\u94A5",autoComplete:"off",value:f,disabled:b,onChange:O=>h(O.target.value),onKeyDown:O=>{O.key!=="Enter"||O.nativeEvent?.isComposing||(O.preventDefault(),Qe())}}),(0,pe.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:b||f.trim()==="",onClick:()=>Qe(),children:b?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BC6\u94A5"}),l!==null&&l.stored===!0?(0,pe.jsx)("button",{type:"button",className:"mc-btn mc-stop",disabled:b,onClick:()=>Le(),children:"\u6E05\u9664"}):null]}),(0,pe.jsx)("div",{className:"mc-mode-hint",children:"\u5BC6\u94A5\u901A\u8FC7\u672C\u673A\u6807\u51C6\u8F93\u5165\u4EA4\u7ED9 muse auth\u3002\u4FDD\u5B58\u540E\uFF0C\u4E0B\u6B21\u542F\u52A8\u4F1A\u8BDD\u65F6\u751F\u6548\u3002"})]})}),r.session?.sessionId&&(0,pe.jsxs)("div",{className:"mc-mode-hint mc-reserve",title:r.session.sessionId,children:["\u4F1A\u8BDD ",String(r.session.sessionId).slice(0,8)]}),a&&(0,pe.jsx)("div",{className:"mc-error",role:"alert",children:a})]})}var Xt=require("react");var ur=require("react");var Ne=require("react/jsx-runtime"),Jd=[{icon:"search",label:"\u4E86\u89E3\u9879\u76EE\u7ED3\u6784",prompt:"\u8BF7\u9605\u8BFB\u9879\u76EE\u76EE\u5F55\u548C README\uFF0C\u8BF4\u660E\u4E3B\u8981\u6A21\u5757\u3001\u7A0B\u5E8F\u5165\u53E3\u548C\u672C\u5730\u542F\u52A8\u6B65\u9AA4\u3002"},{icon:"diff",label:"\u5BA1\u67E5\u5F53\u524D\u6539\u52A8",prompt:"\u8BF7\u5BA1\u67E5\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u4EE3\u7801\u6539\u52A8\uFF0C\u4F18\u5148\u6307\u51FA\u53EF\u80FD\u5F15\u5165\u7684\u9519\u8BEF\uFF0C\u6807\u660E\u6587\u4EF6\u548C\u884C\u53F7\u3002"},{icon:"test",label:"\u8865\u5145\u5355\u5143\u6D4B\u8BD5",prompt:"\u8BF7\u68C0\u67E5\u73B0\u6709\u6D4B\u8BD5\uFF0C\u627E\u51FA\u8FD8\u6CA1\u8986\u76D6\u7684\u8FB9\u754C\u60C5\u51B5\uFF0C\u5E76\u4E3A\u5B83\u4EEC\u8865\u5145\u5355\u5143\u6D4B\u8BD5\u3002"}];function Tl({onChoose:e}){return(0,Ne.jsxs)("div",{className:"mc-empty",children:[(0,Ne.jsx)(El,{}),(0,Ne.jsx)("h2",{children:"\u60F3\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F"}),(0,Ne.jsx)("p",{children:"\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\uFF0C\u6216\u5728\u4E0B\u65B9\u8F93\u5165\u4F60\u7684\u60F3\u6CD5\u3002"}),(0,Ne.jsx)("div",{className:"mc-suggestions",children:Jd.map(({icon:t,label:n,prompt:r})=>(0,Ne.jsxs)("button",{type:"button",className:"mc-btn",onClick:()=>e(r),title:r,children:[(0,Ne.jsx)(_t,{name:t,size:17}),n,(0,Ne.jsx)(_t,{name:"insert",size:15})]},t))})]})}function Cl({text:e,label:t}){let[n,r]=(0,ur.useState)(""),a=(0,ur.useRef)(void 0);(0,ur.useEffect)(()=>()=>clearTimeout(a.current),[]);async function o(){try{await navigator.clipboard.writeText(e),r("\u5DF2\u590D\u5236")}catch{r("\u8BF7\u624B\u52A8\u590D\u5236")}clearTimeout(a.current),a.current=setTimeout(()=>r(""),2100)}return(0,Ne.jsxs)("button",{type:"button",className:"mc-btn mc-copy",title:t,"aria-label":t,onClick:o,children:[(0,Ne.jsx)(_t,{name:n==="\u5DF2\u590D\u5236"?"check":"copy",size:14}),(0,Ne.jsx)("span",{role:"status",children:n})]})}function Qd({text:e}){return(0,Ne.jsx)("div",{className:"mc-bubble",children:e.split("```").map((t,n)=>{if(n%2===0){let o=(n?t.replace(/^(?:\r?\n){1,2}/,""):t).replace(/(?:\r?\n){1,2}$/,"");return(0,Ne.jsx)("span",{children:o.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g).map((s,i)=>i%2===0?s:s.startsWith("`")?(0,Ne.jsx)("code",{children:s.slice(1,-1)},i):(0,Ne.jsx)("strong",{children:s.slice(2,-2)},i))},n)}let r=t.match(/^([\w+#.-]*)[ \t]*\r?\n/),a=t.slice(r?.[0].length??0).replace(/\r?\n$/,"");return(0,Ne.jsxs)("div",{className:"mc-code",children:[(0,Ne.jsxs)("div",{children:[(0,Ne.jsx)("span",{children:r?.[1]||"\u4EE3\u7801"}),(0,Ne.jsx)(Cl,{text:a,label:"\u590D\u5236\u4EE3\u7801"})]}),(0,Ne.jsx)("pre",{tabIndex:0,children:(0,Ne.jsx)("code",{children:a})})]},n)})})}var Al=(0,ur.memo)(function({item:t}){let n=String(t.text??""),r=t.status==="inProgress";switch(t.kind){case"userMessage":return(0,Ne.jsx)("div",{className:"mc-item mc-user",children:(0,Ne.jsx)("div",{className:"mc-bubble",children:n})});case"agentMessage":return(0,Ne.jsxs)("article",{className:"mc-item",children:[(0,Ne.jsxs)("div",{className:"mc-who",children:[(0,Ne.jsx)($a,{}),"Muse",r?null:(0,Ne.jsx)(Cl,{text:n,label:"\u590D\u5236\u56DE\u590D"})]}),(0,Ne.jsx)(Qd,{text:n})]});case"reasoning":{let a=n||(Array.isArray(t.summary)?t.summary.join(`
`):"");return a?(0,Ne.jsxs)("details",{className:"mc-tool",children:[(0,Ne.jsx)("summary",{children:"\u601D\u8003\u8FC7\u7A0B"}),(0,Ne.jsx)("div",{className:"mc-bubble",children:a})]}):null}case"toolCall":{let a=r?"\u8FD0\u884C\u4E2D":t.status==="completed"?"\u5DF2\u5B8C\u6210":String(t.status??"");return(0,Ne.jsxs)("details",{className:"mc-tool",children:[(0,Ne.jsxs)("summary",{children:[String(t.displayLabel??t.tool??"\u5DE5\u5177")," \xB7 ",a," ",String(t.statusLine??"")]}),t.visibleOutput?(0,Ne.jsx)("pre",{children:String(t.visibleOutput)}):null]})}case"userShell":return(0,Ne.jsxs)("div",{className:"mc-tool",children:[(0,Ne.jsxs)("div",{children:[(0,Ne.jsx)(_t,{name:"terminal"})," ",String(t.commandText??"")]}),t.exitCode===void 0?null:(0,Ne.jsxs)("div",{children:["exit ",String(t.exitCode)]}),t.visibleOutput?(0,Ne.jsx)("pre",{children:String(t.visibleOutput)}):null]});case"compaction":return(0,Ne.jsx)("div",{className:"mc-hint",children:"\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29"});default:{let a=String(t.fallbackText??n);return a?(0,Ne.jsxs)("div",{className:"mc-item",children:[(0,Ne.jsx)("div",{className:"mc-who",children:String(t.kind)}),(0,Ne.jsx)("div",{className:"mc-bubble",children:a})]}):null}}});var re=require("react/jsx-runtime"),ef={idle:"\u7A7A\u95F2",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",error:"\u51FA\u9519",off:"\u5DF2\u5173\u95ED"};function Vo(e){return e instanceof Error?e.message:String(e)}function tf({snapshot:e,sessionId:t,onOpen:n,onSent:r,input:a,draft:o,setDraft:s,desktop:i}){let[l,c]=(0,Xt.useState)(""),[f,h]=(0,Xt.useState)(!1),[b,g]=(0,Xt.useState)(!1),y=(0,Xt.useRef)(!1),E=e.status==="running",N=e.budget?.locked,w=N||e.disconnected||e.status==="starting",p=e.session?.modelId??e.modelIdPref??"\u9ED8\u8BA4\u6A21\u578B",v=Ha.find(A=>A.value===e.session?.approvalMode),M=e.session?.workspaceRoot??e.workspacePref??"",x=M.split(/[\\/]/).filter(Boolean).pop()??"\u8DDF\u968F DSH",H=v&&(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-mode-button","data-shortcut":"mode",onClick:()=>n("mode"),title:v.label,children:[(0,re.jsx)(_t,{name:"mode",size:15}),v.short]});async function Q(){if(!(y.current||w||!o.trim())){y.current=!0,h(!0),c("");try{await nn(Zt+"/prompt",{text:o.trim(),steer:E,sessionId:t}),s(A=>A===o?"":A),It.patch({lastError:null}),r()}catch(A){c(Vo(A))}finally{y.current=!1,h(!1)}}}return(0,re.jsxs)("div",{className:"mc-compose",children:[l||e.lastError?(0,re.jsx)("div",{className:"mc-error",role:"alert",children:l||String(e.lastError)}):null,!i&&(0,re.jsxs)("div",{className:"mc-context",children:[(0,re.jsxs)("button",{type:"button",className:"mc-btn","data-shortcut":"workspace",title:M||"\u8DDF\u968F DSH","aria-label":"\u5207\u6362\u5DE5\u4F5C\u533A\uFF0C\u5F53\u524D\u4E3A "+x,onClick:()=>n("workspace"),children:[(0,re.jsx)(_t,{name:"folder",size:15}),(0,re.jsx)("span",{children:x})]}),H]}),(0,re.jsxs)("div",{className:"mc-editor",children:[(0,re.jsx)("textarea",{ref:a,rows:2,value:o,"aria-label":"\u7ED9 Muse \u7684\u4EFB\u52A1",disabled:w,placeholder:N?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0C\u8BF7\u5148\u89E3\u9501\u3002":E?"\u8865\u5145\u8FD9\u4E00\u8F6E\u7684\u8981\u6C42\u2026":"\u63CF\u8FF0\u4EFB\u52A1\uFF0C\u6216\u7C98\u8D34\u4EE3\u7801\u2026",onChange:A=>s(A.target.value),onKeyDown:A=>{A.key!=="Enter"||A.shiftKey||A.nativeEvent.isComposing||A.keyCode===229||(A.preventDefault(),A.repeat||Q())}}),(0,re.jsxs)("div",{className:"mc-toolbar",children:[(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-model","data-shortcut":"model",title:p,"aria-label":"\u5207\u6362\u6A21\u578B\uFF0C\u5F53\u524D\u4E3A "+p,onClick:()=>n("model"),children:[(0,re.jsx)(_t,{name:"model"}),(0,re.jsx)("span",{children:p}),(0,re.jsx)(_t,{name:"down",size:13})]}),i&&H,(0,re.jsxs)("div",{className:"mc-actions",children:[E&&(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-stop",disabled:b,onClick:async()=>{g(!0);try{await nn(Zt+"/interrupt")}catch(A){c(Vo(A))}finally{g(!1)}},children:[(0,re.jsx)(_t,{name:"stop",size:13}),"\u505C\u6B62"]}),(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-primary mc-send",disabled:w||f||!o.trim(),onClick:Q,title:E?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u56DE\u8F66\u53D1\u9001",children:[f?"\u53D1\u9001\u4E2D":E?"\u8865\u5145":"\u53D1\u9001",(0,re.jsx)(_t,{name:"up",size:16})]})]})]})]}),(0,re.jsxs)("div",{className:"mc-foot",children:[e.usage?.usedTokens!=null&&(0,re.jsxs)("span",{title:"\u4E0A\u4E0B\u6587\u7528\u91CF",children:[Math.round(e.usage.usedTokens/100)/10,"k / ",e.usage.windowTokens?Math.round(e.usage.windowTokens/1e3)+"k":"?"]}),(0,re.jsx)("span",{children:"\u56DE\u8F66\u53D1\u9001\u3000Shift + \u56DE\u8F66\u6362\u884C"})]})]})}function nf({sessionId:e,snapshot:t}){let[n,r]=(0,Xt.useState)(!1),[a,o]=(0,Xt.useState)("");async function s(){r(!0),o("");try{let i=await nn(Zt+"/enable",{enabled:!0,sessionId:e});i.snapshot&&It.patch(i.snapshot)}catch(i){o(Vo(i))}finally{r(!1)}}return(0,re.jsxs)("div",{className:"mc-off",children:[(0,re.jsx)("h2",{children:t.needsRestart?"\u4F1A\u8BDD\u5DF2\u7ED3\u675F":"Muse Code \u5DF2\u5173\u95ED"}),a||t.lastError?(0,re.jsx)("div",{className:"mc-error",role:"alert",children:a||String(t.lastError)}):null,(0,re.jsx)("button",{type:"button",className:"mc-btn mc-primary",onClick:s,disabled:n||t.disconnected,children:n?"\u6B63\u5728\u542F\u52A8\u2026":t.needsRestart?"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD":"\u5F00\u542F Muse \u4F1A\u8BDD"})]})}function Ko(e){let t=e.desktop,n=lr(),[r,a]=(0,Xt.useState)(""),[o,s]=(0,Xt.useState)(""),[i,l]=(0,Xt.useState)(!1),c=(0,Xt.useRef)(null),f=(0,Xt.useRef)(null),h=(0,Xt.useRef)(null),b=(0,Xt.useRef)(null),g=(0,Xt.useRef)(""),E=(e.useTabInfo??(()=>{}))(),N=n.budget?.locked===!0,w=n.approvals.length+n.questions.length,p=n.status==="running",v=n.items.filter(A=>!Ui.has(A.kind)),M=N?"\u5DF2\u9501\u5B9A":n.disconnected?"\u91CD\u8FDE\u4E2D":ef[n.status]??"\u5DF2\u5173\u95ED";(0,Xt.useEffect)(()=>{It.tabId=E?.tab?.id},[E?.tab?.id]),(0,Xt.useEffect)(()=>{o?h.current?.focus():g.current&&(b.current?.querySelector('[data-shortcut="'+g.current+'"]')??b.current?.querySelector('[data-shortcut="all"]'))?.focus()},[o]),(0,Xt.useEffect)(()=>{(N||w>0)&&s("")},[N,w]);let x=A=>{g.current=A,s(A)},H=()=>{c.current&&(c.current.scrollTop=c.current.scrollHeight),l(!1)};(0,Xt.useEffect)(()=>{!i&&!o&&n.items.length&&H()},[n.items,w,o,i]),(0,Xt.useEffect)(()=>{let A=c.current;if(!A||i||o||!v.length||typeof ResizeObserver>"u")return;let ee=new ResizeObserver(()=>{A.scrollTop=A.scrollHeight});return ee.observe(A),()=>ee.disconnect()},[i,o,v.length,n.enabled]);let Q=A=>{a(ee=>ee.trim()?ee+`
`+A:A),f.current?.focus()};return(0,re.jsxs)("div",{className:"mc-root",onKeyDown:A=>{A.key==="Escape"&&o&&!A.nativeEvent.isComposing&&(A.stopPropagation(),s(""))},children:[o&&(0,re.jsxs)("div",{className:"mc-settings",children:[(0,re.jsxs)("div",{className:"mc-head",children:[(0,re.jsx)("button",{className:"mc-btn mc-back",type:"button",ref:h,"aria-label":"\u8FD4\u56DE\u4F1A\u8BDD",onClick:()=>s(""),children:(0,re.jsx)(_t,{name:"back",size:19})}),(0,re.jsx)("strong",{children:"\u4F1A\u8BDD\u8BBE\u7F6E"}),(0,re.jsx)("button",{className:"mc-btn mc-settings-btn",type:"button",onClick:()=>s(""),children:"\u5B8C\u6210"})]}),(0,re.jsx)(qa,{sessionId:e.sessionId,initial:o,desktop:t})]}),(0,re.jsxs)("div",{className:"mc-chat",ref:b,hidden:!!o,children:[(0,re.jsxs)("div",{className:"mc-head",children:[t?(0,re.jsx)("strong",{className:"desktop-title",children:"\u9879\u76EE\u4F1A\u8BDD"}):(0,re.jsxs)(re.Fragment,{children:[(0,re.jsx)($a,{}),(0,re.jsx)("strong",{children:"Muse Code"})]}),(0,re.jsx)("span",{role:"status",className:"mc-status","data-status":N||n.disconnected?"error":n.status,children:M}),w>0&&(0,re.jsx)("span",{className:"dsw-mc-badge",children:w}),(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-settings-btn","data-shortcut":"all","aria-label":"\u4F1A\u8BDD\u8BBE\u7F6E",title:"\u4F1A\u8BDD\u8BBE\u7F6E",onClick:()=>x("all"),children:[(0,re.jsx)(_t,{name:"settings",size:18}),(0,re.jsx)("span",{children:"\u8BBE\u7F6E"})]})]}),!t&&(0,re.jsx)(Ua,{budget:n.budget}),n.enabled?(0,re.jsxs)(re.Fragment,{children:[(0,re.jsx)(Wa,{}),w>0&&(0,re.jsxs)("div",{className:"mc-attention",children:[n.approvals.map(A=>(0,re.jsx)(Oa,{approval:A},A.approvalId)),n.questions.map(A=>(0,re.jsx)(Ga,{question:A},A.userInputId))]}),(0,re.jsxs)("div",{className:"mc-history",children:[(0,re.jsxs)("div",{className:"mc-scroll",ref:c,role:"log","aria-label":"Muse \u4F1A\u8BDD",onScroll:({currentTarget:A})=>{l(A.scrollHeight-A.scrollTop-A.clientHeight>60)},children:[v.length===0&&!p&&!N&&!w&&(0,re.jsx)(Tl,{onChoose:Q}),v.map(A=>(0,re.jsx)(Al,{item:A},A.itemId)),p&&(0,re.jsxs)("div",{className:"mc-live",role:"status",children:[(0,re.jsx)("span",{className:"dsw-mc-spinner"}),w?"\u7B49\u5F85\u4F60\u7684\u56DE\u590D":"Muse \u6B63\u5728\u5904\u7406\u2026"]})]}),i&&(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-jump",onClick:H,children:[(0,re.jsx)(_t,{name:"jump",size:14}),"\u56DE\u5230\u6700\u65B0"]})]}),(0,re.jsx)(tf,{snapshot:n,draft:r,setDraft:a,input:f,desktop:t,sessionId:e.sessionId,onOpen:x,onSent:H})]}):t?t.startPage:!N&&(0,re.jsx)(nf,{sessionId:e.sessionId,snapshot:n})]})]})}var Ll=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties;
:root, :host {
  --color-red-400: oklch(70.4% 0.191 22.216);
  --color-red-600: oklch(57.7% 0.245 27.325);
  --color-sky-500: oklch(68.5% 0.169 237.323);
  --color-blue-500: oklch(62.3% 0.214 259.815);
  --color-blue-600: oklch(54.6% 0.245 262.881);
  --color-rose-600: oklch(58.6% 0.253 17.585);
  --color-neutral-300: oklch(87% 0 none);
  --color-neutral-400: oklch(70.8% 0 none);
  --color-neutral-500: oklch(55.6% 0 none);
  --color-neutral-600: oklch(43.9% 0 none);
  --color-neutral-900: oklch(20.5% 0 none);
  --color-black: #000;
  --color-white: #fff;
  --spacing: 0.25rem;
  --container-md: 28rem;
  --text-xs: 0.75rem;
  --text-xs--line-height: calc(1 / 0.75);
  --text-sm: 0.875rem;
  --text-sm--line-height: calc(1.25 / 0.875);
  --text-lg: 1.125rem;
  --text-lg--line-height: calc(1.75 / 1.125);
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --radius-lg: 0.5rem;
  --radius-2xl: 1rem;
  --radius-3xl: 1.5rem;
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --blur-md: 12px;
  --default-transition-duration: 150ms;
  --default-transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
.\\@container {
  container-type: inline-size;
}
.pointer-events-none {
  pointer-events: none;
}
.collapse {
  visibility: collapse;
}
.invisible {
  visibility: hidden;
}
.visible {
  visibility: visible;
}
.visible\\! {
  visibility: visible !important;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border-width: 0;
}
.absolute {
  position: absolute;
}
.fixed {
  position: fixed;
}
.relative {
  position: relative;
}
.static {
  position: static;
}
.sticky {
  position: sticky;
}
.inset-0 {
  inset: 0px;
}
.inset-x-0 {
  inset-inline: 0px;
}
.-inset-y-2 {
  inset-block: calc(var(--spacing) * -2);
}
.inset-y-0 {
  inset-block: 0px;
}
.inset-y-2 {
  inset-block: calc(var(--spacing) * 2);
}
.-top-1 {
  top: calc(var(--spacing) * -1);
}
.-top-2 {
  top: calc(var(--spacing) * -2);
}
.top-0 {
  top: 0px;
}
.top-1 {
  top: var(--spacing);
}
.top-1\\/2 {
  top: calc(1 / 2 * 100%);
}
.-right-2 {
  right: calc(var(--spacing) * -2);
}
.-right-px {
  right: -1px;
}
.right-0 {
  right: 0px;
}
.right-full {
  right: 100%;
}
.left-0 {
  left: 0px;
}
.left-1 {
  left: var(--spacing);
}
.left-9 {
  left: calc(var(--spacing) * 9);
}
.left-10 {
  left: calc(var(--spacing) * 10);
}
.left-11 {
  left: calc(var(--spacing) * 11);
}
.left-12 {
  left: calc(var(--spacing) * 12);
}
.left-14 {
  left: calc(var(--spacing) * 14);
}
.left-24 {
  left: calc(var(--spacing) * 24);
}
.left-\\[52px\\] {
  left: 52px;
}
.left-\\[92px\\] {
  left: 92px;
}
.isolate {
  isolation: isolate;
}
.z-10 {
  z-index: 10;
}
.z-40 {
  z-index: 40;
}
.col-start-1 {
  grid-column-start: 1;
}
.row-start-1 {
  grid-row-start: 1;
}
.container {
  width: 100%;
  @media (width >= 40rem) {
    max-width: 40rem;
  }
  @media (width >= 48rem) {
    max-width: 48rem;
  }
  @media (width >= 64rem) {
    max-width: 64rem;
  }
  @media (width >= 80rem) {
    max-width: 80rem;
  }
  @media (width >= 96rem) {
    max-width: 96rem;
  }
}
.-m-4 {
  margin: calc(var(--spacing) * -4);
}
.-ml-2 {
  margin-left: calc(var(--spacing) * -2);
}
.box-content {
  box-sizing: content-box;
}
.block {
  display: block;
}
.contents {
  display: contents;
}
.flex {
  display: flex;
}
.grid {
  display: grid;
}
.hidden {
  display: none;
}
.inline {
  display: inline;
}
.inline-flex {
  display: inline-flex;
}
.table {
  display: table;
}
.size-1 {
  width: var(--spacing);
  height: var(--spacing);
}
.size-4 {
  width: calc(var(--spacing) * 4);
  height: calc(var(--spacing) * 4);
}
.size-8 {
  width: calc(var(--spacing) * 8);
  height: calc(var(--spacing) * 8);
}
.size-10 {
  width: calc(var(--spacing) * 10);
  height: calc(var(--spacing) * 10);
}
.size-12 {
  width: calc(var(--spacing) * 12);
  height: calc(var(--spacing) * 12);
}
.size-44 {
  width: calc(var(--spacing) * 44);
  height: calc(var(--spacing) * 44);
}
.size-\\[88px\\] {
  width: 88px;
  height: 88px;
}
.size-px {
  width: 1px;
  height: 1px;
}
.h-0 {
  height: 0px;
}
.h-8 {
  height: calc(var(--spacing) * 8);
}
.h-10 {
  height: calc(var(--spacing) * 10);
}
.h-12 {
  height: calc(var(--spacing) * 12);
}
.h-14 {
  height: calc(var(--spacing) * 14);
}
.h-16 {
  height: calc(var(--spacing) * 16);
}
.h-24 {
  height: calc(var(--spacing) * 24);
}
.h-\\[22px\\] {
  height: 22px;
}
.h-\\[104px\\] {
  height: 104px;
}
.h-full {
  height: 100%;
}
.max-h-72 {
  max-height: calc(var(--spacing) * 72);
}
.w-0 {
  width: 0px;
}
.w-8 {
  width: calc(var(--spacing) * 8);
}
.w-10 {
  width: calc(var(--spacing) * 10);
}
.w-12 {
  width: calc(var(--spacing) * 12);
}
.w-16 {
  width: calc(var(--spacing) * 16);
}
.w-64 {
  width: calc(var(--spacing) * 64);
}
.w-72 {
  width: calc(var(--spacing) * 72);
}
.w-80 {
  width: calc(var(--spacing) * 80);
}
.w-\\[88px\\] {
  width: 88px;
}
.w-full {
  width: 100%;
}
.w-max {
  width: max-content;
}
.w-px {
  width: 1px;
}
.max-w-full {
  max-width: 100%;
}
.max-w-md {
  max-width: var(--container-md);
}
.min-w-0 {
  min-width: 0px;
}
.flex-1 {
  flex: 1;
}
.flex-shrink {
  flex-shrink: 1;
}
.shrink {
  flex-shrink: 1;
}
.shrink-0 {
  flex-shrink: 0;
}
.flex-grow {
  flex-grow: 1;
}
.grow {
  flex-grow: 1;
}
.-translate-y-1 {
  --tw-translate-y: calc(var(--spacing) * -1);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.-translate-y-1\\/2 {
  --tw-translate-y: calc(calc(1 / 2 * 100%) * -1);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.scale-100 {
  --tw-scale-x: 100%;
  --tw-scale-y: 100%;
  --tw-scale-z: 100%;
  scale: var(--tw-scale-x) var(--tw-scale-y);
}
.scale-\\[\\.4\\] {
  scale: .4;
}
.\\[transform\\:translateX\\(-75\\%\\)\\] {
  transform: translateX(-75%);
}
.\\[transform\\:translateX\\(75\\%\\)\\] {
  transform: translateX(75%);
}
.transform {
  transform: var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, );
}
.transform\\! {
  transform: var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, ) !important;
}
.cursor-grab {
  cursor: grab;
}
.cursor-pointer {
  cursor: pointer;
}
.cursor-text {
  cursor: text;
}
.touch-pan-y {
  --tw-pan-y: pan-y;
  touch-action: var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, );
}
.touch-none {
  touch-action: none;
}
.resize {
  resize: both;
}
.flex-col {
  flex-direction: column;
}
.flex-row-reverse {
  flex-direction: row-reverse;
}
.flex-wrap {
  flex-wrap: wrap;
}
.place-items-center {
  place-items: center;
}
.items-center {
  align-items: center;
}
.justify-between {
  justify-content: space-between;
}
.justify-center {
  justify-content: center;
}
.justify-items-center {
  justify-items: center;
}
.gap-1 {
  gap: var(--spacing);
}
.gap-1\\.5 {
  gap: calc(var(--spacing) * 1.5);
}
.gap-2 {
  gap: calc(var(--spacing) * 2);
}
.gap-2\\.5 {
  gap: calc(var(--spacing) * 2.5);
}
.gap-3 {
  gap: calc(var(--spacing) * 3);
}
.gap-4 {
  gap: calc(var(--spacing) * 4);
}
.justify-self-start {
  justify-self: flex-start;
}
.overflow-hidden {
  overflow: hidden;
}
.overflow-visible {
  overflow: visible;
}
.overflow-y-auto {
  overflow-y: auto;
}
.rounded {
  border-radius: 0.25rem;
}
.rounded-2xl {
  border-radius: var(--radius-2xl);
}
.rounded-3xl {
  border-radius: var(--radius-3xl);
}
.rounded-\\[18px\\] {
  border-radius: 18px;
}
.rounded-\\[28px\\] {
  border-radius: 28px;
}
.rounded-\\[inherit\\] {
  border-radius: inherit;
}
.rounded-full {
  border-radius: calc(infinity * 1px);
}
.rounded-lg {
  border-radius: var(--radius-lg);
}
.rounded-t-2xl {
  border-top-left-radius: var(--radius-2xl);
  border-top-right-radius: var(--radius-2xl);
}
.border {
  border-style: var(--tw-border-style);
  border-width: 1px;
}
.border-black {
  border-color: var(--color-black);
}
.border-black\\/10 {
  border-color: color-mix(in srgb, #000 10%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-black) 10%, transparent);
  }
}
.border-transparent {
  border-color: transparent;
}
.bg-\\[\\#3291FF\\] {
  background-color: #3291FF;
}
.bg-\\[\\#CE2C3C1F\\] {
  background-color: #CE2C3C1F;
}
.bg-black {
  background-color: var(--color-black);
}
.bg-black\\/\\[0\\.06\\] {
  background-color: color-mix(in srgb, #000 6%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-black) 6%, transparent);
  }
}
.bg-blue-500 {
  background-color: var(--color-blue-500);
}
.bg-blue-600 {
  background-color: var(--color-blue-600);
}
.bg-current {
  background-color: currentcolor;
}
.bg-neutral-900 {
  background-color: var(--color-neutral-900);
}
.bg-rose-600 {
  background-color: var(--color-rose-600);
}
.bg-sky-500 {
  background-color: var(--color-sky-500);
}
.bg-transparent {
  background-color: transparent;
}
.bg-white {
  background-color: var(--color-white);
}
.bg-white\\/\\(--glass-card-tint\\) {
  background-color: #fff;
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) var(--glass-card-tint), transparent);
  }
}
.bg-white\\/60 {
  background-color: color-mix(in srgb, #fff 60%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 60%, transparent);
  }
}
.bg-white\\/70 {
  background-color: color-mix(in srgb, #fff 70%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 70%, transparent);
  }
}
.\\[mask-image\\:linear-gradient\\(to_right\\,transparent\\,\\#000_18\\%\\,\\#000_82\\%\\,transparent\\)\\] {
  mask-image: linear-gradient(to right,transparent,#000 18%,#000 82%,transparent);
}
.p-1 {
  padding: var(--spacing);
}
.p-1\\.5 {
  padding: calc(var(--spacing) * 1.5);
}
.p-4 {
  padding: calc(var(--spacing) * 4);
}
.p-5 {
  padding: calc(var(--spacing) * 5);
}
.px-1 {
  padding-inline: var(--spacing);
}
.px-2 {
  padding-inline: calc(var(--spacing) * 2);
}
.px-3 {
  padding-inline: calc(var(--spacing) * 3);
}
.px-3\\.5 {
  padding-inline: calc(var(--spacing) * 3.5);
}
.px-4 {
  padding-inline: calc(var(--spacing) * 4);
}
.px-5 {
  padding-inline: calc(var(--spacing) * 5);
}
.px-6 {
  padding-inline: calc(var(--spacing) * 6);
}
.px-8 {
  padding-inline: calc(var(--spacing) * 8);
}
.py-1 {
  padding-block: var(--spacing);
}
.py-1\\.5 {
  padding-block: calc(var(--spacing) * 1.5);
}
.ps-\\[var\\(--glass-gap\\,0\\.5em\\)\\] {
  padding-inline-start: var(--glass-gap,0.5em);
}
.pr-3 {
  padding-right: calc(var(--spacing) * 3);
}
.pr-4 {
  padding-right: calc(var(--spacing) * 4);
}
.pl-4 {
  padding-left: calc(var(--spacing) * 4);
}
.pl-5 {
  padding-left: calc(var(--spacing) * 5);
}
.pl-6 {
  padding-left: calc(var(--spacing) * 6);
}
.text-center {
  text-align: center;
}
.text-lg {
  font-size: var(--text-lg);
  line-height: var(--tw-leading, var(--text-lg--line-height));
}
.text-sm {
  font-size: var(--text-sm);
  line-height: var(--tw-leading, var(--text-sm--line-height));
}
.text-xs {
  font-size: var(--text-xs);
  line-height: var(--tw-leading, var(--text-xs--line-height));
}
.text-\\[12px\\] {
  font-size: 12px;
}
.text-\\[13px\\] {
  font-size: 13px;
}
.text-\\[15px\\] {
  font-size: 15px;
}
.text-\\[16px\\] {
  font-size: 16px;
}
.text-\\[20px\\] {
  font-size: 20px;
}
.leading-5 {
  --tw-leading: calc(var(--spacing) * 5);
  line-height: calc(var(--spacing) * 5);
}
.leading-none {
  --tw-leading: 1;
  line-height: 1;
}
.font-medium {
  --tw-font-weight: var(--font-weight-medium);
  font-weight: var(--font-weight-medium);
}
.font-semibold {
  --tw-font-weight: var(--font-weight-semibold);
  font-weight: var(--font-weight-semibold);
}
.tracking-\\[-0\\.01em\\] {
  --tw-tracking: -0.01em;
  letter-spacing: -0.01em;
}
.tracking-\\[0\\.02em\\] {
  --tw-tracking: 0.02em;
  letter-spacing: 0.02em;
}
.whitespace-nowrap {
  white-space: nowrap;
}
.tab-9 {
  tab-size: 9;
}
.text-\\[\\#A12D39\\] {
  color: #A12D39;
}
.text-\\[color\\:var\\(--glass-slide-ink\\)\\] {
  color: var(--glass-slide-ink);
}
.text-black {
  color: var(--color-black);
}
.text-neutral-500 {
  color: var(--color-neutral-500);
}
.text-neutral-600 {
  color: var(--color-neutral-600);
}
.text-neutral-900 {
  color: var(--color-neutral-900);
}
.text-red-600 {
  color: var(--color-red-600);
}
.text-white {
  color: var(--color-white);
}
.capitalize {
  text-transform: capitalize;
}
.lowercase {
  text-transform: lowercase;
}
.uppercase {
  text-transform: uppercase;
}
.tabular-nums {
  --tw-numeric-spacing: tabular-nums;
  font-variant-numeric: var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );
}
.opacity-0 {
  opacity: 0%;
}
.opacity-20 {
  opacity: 20%;
}
.opacity-60 {
  opacity: 60%;
}
.opacity-70 {
  opacity: 70%;
}
.shadow {
  --tw-shadow: 0 1px 3px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 1px 2px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.shadow-\\[0_1px_2px_rgb\\(0_0_0\\/0\\.14\\)\\,0_3px_8px_rgb\\(0_0_0\\/0\\.12\\)\\] {
  --tw-shadow: 0 1px 2px var(--tw-shadow-color, rgb(0 0 0/0.14)), 0 3px 8px var(--tw-shadow-color, rgb(0 0 0/0.12));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.shadow-sm {
  --tw-shadow: 0 1px 3px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 1px 2px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.ring {
  --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.outline {
  outline-style: var(--tw-outline-style);
  outline-width: 1px;
}
.blur {
  --tw-blur: blur(8px);
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.blur-\\[6px\\] {
  --tw-blur: blur(6px);
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.blur-none {
  --tw-blur:  ;
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.filter {
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.filter\\! {
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, ) !important;
}
.backdrop-blur-\\(--glass-card-blur\\) {
  --tw-backdrop-blur: blur(var(--glass-card-blur));
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-blur-\\[3px\\] {
  --tw-backdrop-blur: blur(3px);
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-blur-md {
  --tw-backdrop-blur: blur(var(--blur-md));
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-saturate-150 {
  --tw-backdrop-saturate: saturate(150%);
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-filter {
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.transition {
  transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit-backdrop-filter, backdrop-filter, display, content-visibility, overlay, pointer-events;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[filter\\] {
  transition-property: filter;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[opacity\\,scale\\,filter\\] {
  transition-property: opacity,scale,filter;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[translate\\] {
  transition-property: translate;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[width\\,opacity\\] {
  transition-property: width,opacity;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[width\\] {
  transition-property: width;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-colors {
  transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-opacity {
  transition-property: opacity;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.delay-150 {
  transition-delay: 150ms;
}
.duration-150 {
  --tw-duration: 150ms;
  transition-duration: 150ms;
}
.duration-200 {
  --tw-duration: 200ms;
  transition-duration: 200ms;
}
.duration-300 {
  --tw-duration: 300ms;
  transition-duration: 300ms;
}
.duration-\\[320ms\\] {
  --tw-duration: 320ms;
  transition-duration: 320ms;
}
.ease-\\[cubic-bezier\\(\\.2\\,\\.8\\,\\.2\\,1\\)\\] {
  --tw-ease: cubic-bezier(.2,.8,.2,1);
  transition-timing-function: cubic-bezier(.2,.8,.2,1);
}
.ease-\\[cubic-bezier\\(0\\.4\\,0\\,0\\.6\\,1\\)\\] {
  --tw-ease: cubic-bezier(0.4,0,0.6,1);
  transition-timing-function: cubic-bezier(0.4,0,0.6,1);
}
.ease-in-out {
  --tw-ease: var(--ease-in-out);
  transition-timing-function: var(--ease-in-out);
}
.ease-out {
  --tw-ease: var(--ease-out);
  transition-timing-function: var(--ease-out);
}
.outline-none {
  --tw-outline-style: none;
  outline-style: none;
}
.select-none {
  -webkit-user-select: none;
  user-select: none;
}
.\\[-webkit-tap-highlight-color\\:transparent\\] {
  -webkit-tap-highlight-color: transparent;
}
.\\[grid-area\\:1\\/1\\] {
  grid-area: 1/1;
}
.\\[position-try-fallbacks\\:none\\]\\! {
  position-try-fallbacks: none !important;
}
.placeholder\\:font-normal::placeholder {
  --tw-font-weight: var(--font-weight-normal);
  font-weight: var(--font-weight-normal);
}
.placeholder\\:text-current\\/50::placeholder {
  color: currentcolor;
  @supports (color: color-mix(in lab, red, red)) {
    color: color-mix(in oklab, currentcolor 50%, transparent);
  }
}
.focus-visible\\:ring-2:focus-visible {
  --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.focus-visible\\:ring-\\[\\#3291FF\\]:focus-visible {
  --tw-ring-color: #3291FF;
}
.focus-visible\\:ring-offset-2:focus-visible {
  --tw-ring-offset-width: 2px;
  --tw-ring-offset-shadow: var(--tw-ring-inset, ) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
}
.focus-visible\\:outline-2:focus-visible {
  outline-style: var(--tw-outline-style);
  outline-width: 2px;
}
.focus-visible\\:outline-offset-2:focus-visible {
  outline-offset: 2px;
}
.focus-visible\\:outline-\\[\\#3291FF\\]:focus-visible {
  outline-color: #3291FF;
}
.active\\:cursor-grabbing:active {
  cursor: grabbing;
}
.disabled\\:cursor-not-allowed:disabled {
  cursor: not-allowed;
}
.disabled\\:opacity-40:disabled {
  opacity: 40%;
}
.has-\\[\\:focus-visible\\]\\:outline-2:has(:is(:focus-visible)) {
  outline-style: var(--tw-outline-style);
  outline-width: 2px;
}
.has-\\[\\:focus-visible\\]\\:outline-offset-4:has(:is(:focus-visible)) {
  outline-offset: 4px;
}
.has-\\[\\:focus-visible\\]\\:outline-\\[\\#3291FF\\]:has(:is(:focus-visible)) {
  outline-color: #3291FF;
}
.has-\\[input\\:disabled\\]\\:cursor-not-allowed:has(:is(input:disabled)) {
  cursor: not-allowed;
}
.has-\\[input\\:disabled\\]\\:opacity-40:has(:is(input:disabled)) {
  opacity: 40%;
}
.aria-disabled\\:cursor-default[aria-disabled="true"] {
  cursor: default;
}
.aria-disabled\\:opacity-40[aria-disabled="true"] {
  opacity: 40%;
}
.data-\\[disabled\\]\\:cursor-not-allowed[data-disabled] {
  cursor: not-allowed;
}
.data-\\[disabled\\]\\:opacity-40[data-disabled] {
  opacity: 40%;
}
.data-\\[glass-tone\\=dark\\]\\:text-white[data-glass-tone="dark"] {
  color: var(--color-white);
}
.data-\\[glass-tone\\=light\\]\\:text-neutral-900[data-glass-tone="light"] {
  color: var(--color-neutral-900);
}
.data-\\[highlighted\\]\\:bg-black\\/8[data-highlighted] {
  background-color: color-mix(in srgb, #000 8%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-black) 8%, transparent);
  }
}
.data-\\[selected\\]\\:font-semibold[data-selected] {
  --tw-font-weight: var(--font-weight-semibold);
  font-weight: var(--font-weight-semibold);
}
.data-\\[side\\=bottom\\]\\:-translate-y-1\\/2[data-side="bottom"] {
  --tw-translate-y: calc(calc(1 / 2 * 100%) * -1);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.data-\\[side\\=bottom\\]\\:\\[transform\\:translateY\\(calc\\(var\\(--anchor-height\\)\\*-0\\.5\\)\\)\\][data-side="bottom"] {
  transform: translateY(calc(var(--anchor-height) * -0.5));
}
.data-\\[side\\=bottom\\]\\:\\[transform\\:translateY\\(calc\\(var\\(--anchor-height\\)\\*-1\\)\\)\\][data-side="bottom"] {
  transform: translateY(calc(var(--anchor-height) * -1));
}
.data-\\[side\\=top\\]\\:translate-y-1\\/2[data-side="top"] {
  --tw-translate-y: calc(1 / 2 * 100%);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.data-\\[side\\=top\\]\\:\\[transform\\:translateY\\(calc\\(var\\(--anchor-height\\)\\*0\\.5\\)\\)\\][data-side="top"] {
  transform: translateY(calc(var(--anchor-height) * 0.5));
}
.data-\\[side\\=top\\]\\:\\[transform\\:translateY\\(var\\(--anchor-height\\)\\)\\][data-side="top"] {
  transform: translateY(var(--anchor-height));
}
@media (prefers-reduced-motion: no-preference) {
  .motion-safe\\:text-neutral-400 {
    color: var(--color-neutral-400);
  }
}
@media (prefers-reduced-motion: reduce) {
  .motion-reduce\\:block {
    display: block;
  }
  .motion-reduce\\:hidden {
    display: none;
  }
  .motion-reduce\\:scale-100 {
    --tw-scale-x: 100%;
    --tw-scale-y: 100%;
    --tw-scale-z: 100%;
    scale: var(--tw-scale-x) var(--tw-scale-y);
  }
  .motion-reduce\\:blur-none {
    --tw-blur:  ;
    filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
  }
  .motion-reduce\\:transition-none {
    transition-property: none;
  }
}
@media (width >= 40rem) {
  .sm\\:text-sm {
    font-size: var(--text-sm);
    line-height: var(--tw-leading, var(--text-sm--line-height));
  }
  .sm\\:text-\\[13px\\] {
    font-size: 13px;
  }
}
@media (prefers-color-scheme: dark) {
  .dark\\:border-white\\/15 {
    border-color: color-mix(in srgb, #fff 15%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:border-white\\/15 {
      border-color: color-mix(in oklab, var(--color-white) 15%, transparent);
    }
  }
  .dark\\:border-white\\/45 {
    border-color: color-mix(in srgb, #fff 45%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:border-white\\/45 {
      border-color: color-mix(in oklab, var(--color-white) 45%, transparent);
    }
  }
  .dark\\:bg-\\[\\#282828\\]\\/\\(--glass-card-tint-dark\\) {
    background-color: #282828;
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-\\[\\#282828\\]\\/\\(--glass-card-tint-dark\\) {
      background-color: color-mix(in oklab, #282828 var(--glass-card-tint-dark), transparent);
    }
  }
  .dark\\:bg-\\[\\#FF5C6C29\\] {
    background-color: #FF5C6C29;
  }
  .dark\\:bg-neutral-900\\/70 {
    background-color: color-mix(in srgb, oklch(20.5% 0 none) 70%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-neutral-900\\/70 {
      background-color: color-mix(in oklab, var(--color-neutral-900) 70%, transparent);
    }
  }
  .dark\\:bg-white\\/10 {
    background-color: color-mix(in srgb, #fff 10%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-white\\/10 {
      background-color: color-mix(in oklab, var(--color-white) 10%, transparent);
    }
  }
  .dark\\:bg-white\\/\\[0\\.1\\] {
    background-color: color-mix(in srgb, #fff 10%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-white\\/\\[0\\.1\\] {
      background-color: color-mix(in oklab, var(--color-white) 10%, transparent);
    }
  }
  .dark\\:text-\\[\\#FFA3AC\\] {
    color: #FFA3AC;
  }
  .dark\\:text-neutral-300 {
    color: var(--color-neutral-300);
  }
  .dark\\:text-red-400 {
    color: var(--color-red-400);
  }
  .dark\\:text-white {
    color: var(--color-white);
  }
  .dark\\:data-\\[highlighted\\]\\:bg-white\\/12[data-highlighted] {
    background-color: color-mix(in srgb, #fff 12%, transparent);
    @supports (color: color-mix(in lab, red, red)) {
      background-color: color-mix(in oklab, var(--color-white) 12%, transparent);
    }
  }
  @media (prefers-reduced-motion: no-preference) {
    .dark\\:motion-safe\\:text-neutral-500 {
      color: var(--color-neutral-500);
    }
  }
}
.\\[\\&_svg\\]\\:size-3\\.5 svg {
  width: calc(var(--spacing) * 3.5);
  height: calc(var(--spacing) * 3.5);
}
.\\[\\&_svg\\]\\:size-4 svg {
  width: calc(var(--spacing) * 4);
  height: calc(var(--spacing) * 4);
}
.\\[\\&_svg\\]\\:size-5 svg {
  width: calc(var(--spacing) * 5);
  height: calc(var(--spacing) * 5);
}
.\\[\\&_svg\\]\\:size-8 svg {
  width: calc(var(--spacing) * 8);
  height: calc(var(--spacing) * 8);
}
.\\[\\&_svg\\]\\:size-\\[18px\\] svg {
  width: 18px;
  height: 18px;
}
.\\[\\&_svg\\]\\:shrink-0 svg {
  flex-shrink: 0;
}
:where(.\\[\\:where\\(\\&\\)\\]\\:text-white) {
  color: var(--color-white);
}
[data-glass-moving] .\\[\\[data-glass-moving\\]_\\&\\]\\:opacity-0 {
  opacity: 0%;
}
[data-glass-traveling] .\\[\\[data-glass-traveling\\]_\\&\\]\\:text-\\[color\\:var\\(--glass-slide-ink\\)\\] {
  color: var(--glass-slide-ink);
}
[data-glass-traveling] .\\[\\[data-glass-traveling\\]_\\&\\]\\:\\[filter\\:drop-shadow\\(0_0_5px_rgb\\(255_255_255\\/0\\.35\\)\\)\\] {
  filter: drop-shadow(0 0 5px rgb(255 255 255/0.35));
}
@media (prefers-color-scheme: dark) {
  [data-glass-traveling] .dark\\:\\[\\[data-glass-traveling\\]_\\&\\]\\:text-white {
    color: var(--color-white);
  }
}
@property --tw-translate-x {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-translate-y {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-translate-z {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-scale-x {
  syntax: "*";
  inherits: false;
  initial-value: 1;
}
@property --tw-scale-y {
  syntax: "*";
  inherits: false;
  initial-value: 1;
}
@property --tw-scale-z {
  syntax: "*";
  inherits: false;
  initial-value: 1;
}
@property --tw-rotate-x {
  syntax: "*";
  inherits: false;
}
@property --tw-rotate-y {
  syntax: "*";
  inherits: false;
}
@property --tw-rotate-z {
  syntax: "*";
  inherits: false;
}
@property --tw-skew-x {
  syntax: "*";
  inherits: false;
}
@property --tw-skew-y {
  syntax: "*";
  inherits: false;
}
@property --tw-pan-x {
  syntax: "*";
  inherits: false;
}
@property --tw-pan-y {
  syntax: "*";
  inherits: false;
}
@property --tw-pinch-zoom {
  syntax: "*";
  inherits: false;
}
@property --tw-border-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}
@property --tw-leading {
  syntax: "*";
  inherits: false;
}
@property --tw-font-weight {
  syntax: "*";
  inherits: false;
}
@property --tw-tracking {
  syntax: "*";
  inherits: false;
}
@property --tw-ordinal {
  syntax: "*";
  inherits: false;
}
@property --tw-slashed-zero {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-figure {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-spacing {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-fraction {
  syntax: "*";
  inherits: false;
}
@property --tw-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-inset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-inset-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-inset-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-ring-color {
  syntax: "*";
  inherits: false;
}
@property --tw-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-inset-ring-color {
  syntax: "*";
  inherits: false;
}
@property --tw-inset-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-ring-inset {
  syntax: "*";
  inherits: false;
}
@property --tw-ring-offset-width {
  syntax: "<length>";
  inherits: false;
  initial-value: 0px;
}
@property --tw-ring-offset-color {
  syntax: "*";
  inherits: false;
  initial-value: #fff;
}
@property --tw-ring-offset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-outline-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}
@property --tw-blur {
  syntax: "*";
  inherits: false;
}
@property --tw-brightness {
  syntax: "*";
  inherits: false;
}
@property --tw-contrast {
  syntax: "*";
  inherits: false;
}
@property --tw-grayscale {
  syntax: "*";
  inherits: false;
}
@property --tw-hue-rotate {
  syntax: "*";
  inherits: false;
}
@property --tw-invert {
  syntax: "*";
  inherits: false;
}
@property --tw-opacity {
  syntax: "*";
  inherits: false;
}
@property --tw-saturate {
  syntax: "*";
  inherits: false;
}
@property --tw-sepia {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-drop-shadow-size {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-blur {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-brightness {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-contrast {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-grayscale {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-hue-rotate {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-invert {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-opacity {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-saturate {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-sepia {
  syntax: "*";
  inherits: false;
}
@property --tw-duration {
  syntax: "*";
  inherits: false;
}
@property --tw-ease {
  syntax: "*";
  inherits: false;
}
@layer properties {
  @supports ((-webkit-hyphens: none) and (not (margin-trim: block))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b)))) {
    *, ::before, ::after, ::backdrop {
      --tw-translate-x: 0;
      --tw-translate-y: 0;
      --tw-translate-z: 0;
      --tw-scale-x: 1;
      --tw-scale-y: 1;
      --tw-scale-z: 1;
      --tw-rotate-x: initial;
      --tw-rotate-y: initial;
      --tw-rotate-z: initial;
      --tw-skew-x: initial;
      --tw-skew-y: initial;
      --tw-pan-x: initial;
      --tw-pan-y: initial;
      --tw-pinch-zoom: initial;
      --tw-border-style: solid;
      --tw-leading: initial;
      --tw-font-weight: initial;
      --tw-tracking: initial;
      --tw-ordinal: initial;
      --tw-slashed-zero: initial;
      --tw-numeric-figure: initial;
      --tw-numeric-spacing: initial;
      --tw-numeric-fraction: initial;
      --tw-shadow: 0 0 #0000;
      --tw-shadow-color: initial;
      --tw-shadow-alpha: 100%;
      --tw-inset-shadow: 0 0 #0000;
      --tw-inset-shadow-color: initial;
      --tw-inset-shadow-alpha: 100%;
      --tw-ring-color: initial;
      --tw-ring-shadow: 0 0 #0000;
      --tw-inset-ring-color: initial;
      --tw-inset-ring-shadow: 0 0 #0000;
      --tw-ring-inset: initial;
      --tw-ring-offset-width: 0px;
      --tw-ring-offset-color: #fff;
      --tw-ring-offset-shadow: 0 0 #0000;
      --tw-outline-style: solid;
      --tw-blur: initial;
      --tw-brightness: initial;
      --tw-contrast: initial;
      --tw-grayscale: initial;
      --tw-hue-rotate: initial;
      --tw-invert: initial;
      --tw-opacity: initial;
      --tw-saturate: initial;
      --tw-sepia: initial;
      --tw-drop-shadow: initial;
      --tw-drop-shadow-color: initial;
      --tw-drop-shadow-alpha: 100%;
      --tw-drop-shadow-size: initial;
      --tw-backdrop-blur: initial;
      --tw-backdrop-brightness: initial;
      --tw-backdrop-contrast: initial;
      --tw-backdrop-grayscale: initial;
      --tw-backdrop-hue-rotate: initial;
      --tw-backdrop-invert: initial;
      --tw-backdrop-opacity: initial;
      --tw-backdrop-saturate: initial;
      --tw-backdrop-sepia: initial;
      --tw-duration: initial;
      --tw-ease: initial;
    }
  }
}
`;var Pl=`.dsw-mc-toggle-wrap { display: inline-flex; align-items: center; }
.dsw-mc-badge {
	min-width: 15px; height: 15px; padding: 0 4px; border-radius: 8px; background: #d9a441; color: #1b1300;
	font-size: 10px; line-height: 15px; text-align: center; font-weight: 700;
}
.dsw-mc-spinner { width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid color-mix(in srgb, currentColor 30%, transparent); border-top-color: currentColor; animation: dsw-mc-spin 720ms linear infinite; flex: none; }
@keyframes dsw-mc-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .dsw-mc-spinner { animation-duration: 2s; } }

/* Let DSH supply the text and surface colours. Secondary shades mix with
   the host foreground so a custom DSH theme still has legible controls. */
.mc-root, .mc-root *, .mc-root *::before, .mc-root *::after,
.dsw-mc-toggle-wrap, .dsw-mc-toggle-wrap * { box-sizing: border-box; }
.mc-root {
	--ink: var(--dsw-alias-label-primary, #192334);
	--muted: color-mix(in srgb, var(--ink) 66%, transparent);
	--line: color-mix(in srgb, var(--ink) 11%, transparent);
	--edge: color-mix(in srgb, var(--ink) 18%, transparent);
	--tint: color-mix(in srgb, var(--ink) 3.6%, transparent);
	--hover: color-mix(in srgb, var(--ink) 6%, transparent);
	--paper: var(--dsw-alias-bg-l1, #fff);
	--accent: #255bd6;
	--primary: #255de8;
	--success: #117756;
	--danger: #bf3648;
	--warn: #966000;
	--wash: color-mix(in srgb, var(--accent) 8%, transparent);
	--mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
	--pad: clamp(12px, 4cqi, 22px);
	color: var(--ink); font-size: 13px; line-height: 1.55; container: muse / inline-size;
	min-width: 0; height: 100%; overflow: hidden; overflow-wrap: anywhere; isolation: isolate;
}
/* DSH sets color-scheme on the document, including manual overrides. */
@supports (color: light-dark(black, white)) {
	.mc-root {
		--accent: light-dark(#255bd6, #8ab8ff);
		--success: light-dark(#117756, #6bd8b2);
		--danger: light-dark(#ba3245, #ff939c);
		--warn: light-dark(#926000, #f5c16e);
		--paper: light-dark(#fff, #22252a);
	}

}
.mc-root [hidden] { display: none !important; }
.mc-root svg { flex: none; display: block; }
.mc-root h2, .mc-root p, .mc-root pre { margin: 0; }
.mc-root h2 { font-size: 19px; font-weight: 640; letter-spacing: -.02em; color: var(--ink); }
.mc-root .mc-btn {
	font: inherit; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
	min-height: 32px; padding: 5px 9px; max-width: 100%; min-width: 0;
	background: none; border: 1px solid transparent; color: inherit; border-radius: 8px; cursor: pointer;
	line-height: 1.4; transition: background-color .14s, color .14s, border-color .14s;
}
.mc-root .mc-btn:enabled:hover { background-color: var(--hover); color: var(--ink); }
.mc-root .mc-btn:disabled, .mc-root .mc-input:disabled { opacity: .55; cursor: not-allowed; }
.mc-root .mc-btn:focus-visible, .mc-root summary:focus-visible, .mc-input:focus-visible {
	outline: 2px solid var(--accent); outline-offset: 1px;
}
.mc-root .mc-primary, .mc-root .mc-primary:enabled:hover { color: #fff; background: var(--primary); font-weight: 550; }
.mc-root .mc-primary:enabled:hover { background: #184cca; }
.mc-root .mc-stop, .mc-root .mc-stop:enabled:hover { color: var(--danger); background: color-mix(in srgb, var(--danger) 9%, transparent); }
.mc-chat, .mc-settings {
	display: flex; flex-direction: column; height: 100%; min-height: 0;
	overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain;
}
.mc-head, .mc-context, .mc-foot, .mc-toolbar, .mc-who, .mc-actions, .mc-live { display: flex; align-items: center; gap: 8px; }
.mc-head { padding: 12px var(--pad) 8px; flex: none; }
.mc-mark {
	display: inline-flex; flex: none; width: 26px; height: 26px; padding: 1px; border-radius: 8px;
	background: linear-gradient(130deg, #6b58ed 2%, #3968ed 42%, #10b5bf 100%);
}
.mc-head strong { font-size: 15px; font-weight: 670; letter-spacing: -.025em; white-space: nowrap; }
.mc-root .mc-settings-btn { margin-left: auto; margin-right: -7px; font-size: 12px; color: var(--muted); }
.mc-status { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; white-space: nowrap; color: var(--muted); }
.mc-status::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.mc-status[data-status="idle"] { color: var(--success); }
.mc-status[data-status="running"], .mc-status[data-status="starting"] { color: var(--accent); }
.mc-status[data-status="error"] { color: var(--danger); }

/* One disclosure takes the whole budget row, including the progress track. */
.mc-budget {
	--meter: var(--accent); flex: none; margin: 0 var(--pad); font-size: 12px; font-variant-numeric: tabular-nums;
	border-bottom: 1px solid var(--line); padding-bottom: 8px;
}
.mc-budget[data-tone="danger"] { --meter: var(--danger); }
.mc-budget[data-tone="warn"] { --meter: var(--warn); }
.mc-root .mc-budget-head {
	display: flex; align-items: center; gap: 8px; text-align: left; font-weight: 500;
	width: 100%; padding: 4px 0; color: var(--muted); min-height: 30px;
}
.mc-root .mc-budget-head:enabled:hover { background: none; color: var(--accent); }
.mc-budget-head > svg:first-child { color: var(--meter); }
.mc-budget-title { color: var(--ink); }
.mc-budget:not([data-tone="ok"]) .mc-budget-title, .mc-budget .mc-warn-body { color: var(--meter); }
.mc-budget-track { flex: 1; height: 4px; background: var(--line); border-radius: 4px; overflow: hidden; }
.mc-budget-fill { display: block; height: 100%; background: var(--meter); border-radius: inherit; transition: width .25s; }
.mc-budget-remain { margin-left: auto; }
.mc-budget[data-open="true"] .mc-budget-head > svg:last-child,
.mc-fold[data-open="true"] .mc-fold-head > svg:last-child { transform: rotate(180deg); }
.mc-budget .mc-fold-body { padding: 8px 0; }
.mc-budget-sub, .mc-budget-hint, .mc-budget-actions, .mc-presets, .mc-cap-row {
	display: flex; align-items: center; flex-wrap: wrap; gap: 8px; color: var(--muted);
}
.mc-budget-sub { justify-content: space-between; }
.mc-budget-sub strong { color: var(--ink); }
.mc-budget-hint { justify-content: space-between; }
.mc-budget-hint .mc-btn { color: var(--accent); background: var(--wash); }
.mc-presets .mc-btn { flex: 1 0 auto; padding-inline: 8px; }
.mc-budget-actions > [role="slider"] { flex: 1 1 200px; min-width: 0; }
.mc-range { flex: 1; min-width: 72px; accent-color: var(--primary); cursor: pointer; }
.mc-cap-input { flex: 0 1 108px; }

/* The transcript scrolls independently. Tool output stays bounded. */
.mc-history { flex: 1 1 0; position: relative; container: history / size; min-height: 100px; min-width: 0; }
.mc-scroll {
	display: flex; flex-direction: column; gap: 20px; height: 100%; min-height: 0;
	overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 20px var(--pad);
}
.mc-scroll > * { flex: none; min-width: 0; }
.mc-empty, .mc-off { margin: auto; text-align: center; width: min(100%, 336px); }
.mc-root .mc-wave { width: 100%; height: auto; margin: 0 auto 8px; }
.mc-empty p { margin-top: 6px; color: var(--muted); font-size: 12.5px; }
.mc-suggestions { display: grid; gap: 8px; margin: 22px auto 12px; max-width: 280px; }
.mc-suggestions .mc-btn { gap: 12px; min-height: 42px; padding: 10px 14px; border: 1px solid var(--line); border-radius: 10px; }
.mc-suggestions .mc-btn:enabled:hover { border-color: color-mix(in srgb, var(--accent) 38%, transparent); background: var(--wash); }
.mc-suggestions svg:first-child { color: var(--accent); }
.mc-suggestions svg:last-child { margin-left: auto; color: var(--muted); }
.mc-off { display: grid; justify-items: center; gap: 14px; padding: 20px; }
.mc-item { font-size: 14px; line-height: 1.75; }
.mc-user { align-self: flex-end; max-width: 91%; }
.mc-bubble { white-space: pre-wrap; overflow-wrap: anywhere; }
.mc-user .mc-bubble { background: var(--wash); border-radius: 14px 14px 4px 14px; padding: 9px 14px; }
.mc-who { font-size: 13px; font-weight: 620; margin-bottom: 7px; }
.mc-who .mc-mark { width: 20px; height: 20px; border-radius: 6px; }
.mc-root .mc-copy { margin-left: auto; font-size: 11.5px; padding: 4px; min-height: 26px; color: var(--muted); }
.mc-copy span:empty { display: none; }
.mc-bubble code, .mc-tool pre, .mc-probe-out, .mc-probe-err { font-family: var(--mono); font-size: .91em; }
.mc-bubble span code { padding: .12em .3em; border-radius: 4px; background: var(--hover); }
.mc-code, .mc-tool { background: var(--tint); border: 1px solid var(--line); border-radius: 10px; overflow: hidden; }
.mc-code { white-space: normal; margin-block: 12px; }
.mc-code > div { display: flex; align-items: center; padding: 3px 10px 3px 14px; font: 12px var(--mono); color: var(--muted); border-bottom: 1px solid var(--line); }
.mc-code pre { tab-size: 4; padding: 12px 14px; overflow: auto; white-space: pre; font: inherit; max-height: 360px; }
.mc-tool { padding: 10px 12px; font-size: 12px; color: var(--muted); }
.mc-tool summary { cursor: pointer; }
.mc-tool pre, .mc-probe-out, .mc-probe-err { margin-top: 8px; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 220px; overflow: auto; }
.mc-tool > div { display: flex; align-items: center; gap: 6px; }
.mc-live { color: var(--accent); font-size: 12px; }
.mc-root .mc-jump {
	position: absolute; left: 50%; transform: translateX(-50%); bottom: 8px;
	font-size: 12px; color: var(--accent); background: var(--paper); border-color: var(--line);
	border-radius: 24px; box-shadow: 0 3px 10px #14264c12;
}

/* Composer and context shortcuts */
.mc-compose { flex: none; padding: 0 var(--pad) 10px; }
.mc-context, .mc-foot { flex-wrap: wrap; color: var(--muted); font-size: 12px; }
.mc-context { justify-content: space-between; margin: 0 -6px 4px; }
.mc-context .mc-btn { padding: 4px 6px; }
.mc-context > :first-child { flex: 0 1 auto; max-width: 60%; }
.mc-context span, .mc-model span, .mc-fold-summary { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.mc-editor {
	border: 1px solid var(--edge); padding: 12px 10px 10px; border-radius: 15px;
	box-shadow: 0 2px 8px rgba(20,38,76,.045);
}
.mc-editor:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--wash); }
.mc-editor textarea {
	display: block; resize: none; font: inherit; font-size: 14px; line-height: 1.6;
	min-height: 54px; max-height: 160px; field-sizing: content; width: 100%;
	padding: 0 4px; margin: 0; color: var(--ink); background: none; border: 0; outline: none;
}
.mc-editor textarea::placeholder, .mc-input::placeholder { color: var(--muted); }
.mc-toolbar { justify-content: space-between; margin-top: 6px; }
.mc-toolbar .mc-btn { font-size: 12px; }
.mc-root .mc-model { padding: 4px; color: var(--muted); text-align: left; }
.mc-actions { flex: none; gap: 4px; margin-left: auto; }
.mc-toolbar .mc-send { flex: none; border-radius: 9px; min-height: 32px; white-space: nowrap; padding: 6px 10px; }
.mc-foot { margin: 8px 2px 0; font-size: 11px; }
.mc-foot > :last-child { margin-left: auto; }

/* Settings and pending requests */
.mc-settings .mc-head { padding-block: 12px; border-bottom: 1px solid var(--line); }
.mc-settings .mc-back { margin-left: -8px; }
.mc-settings .mc-settings-btn { color: var(--accent); font-size: 13px; }
.mc-mode { padding: 0 var(--pad) 24px; overflow-y: auto; min-height: 0; }
.mc-section-title { margin: 20px 0 8px; color: var(--muted); font-size: 12px; font-weight: 560; }
.mc-mode-inner { border: 1px solid var(--line); border-radius: 12px; }
.mc-fold + .mc-fold { border-top: 1px solid var(--line); }
.mc-fold .mc-fold-head { width: 100%; gap: 10px; padding: 14px 12px; border: 0; text-align: left; }
.mc-fold-head > svg { color: var(--muted); }
.mc-fold-title { flex: none; font-size: 13px; font-weight: 550; }
.mc-fold-summary { color: var(--muted); font-size: 12px; margin-left: auto; }
.mc-fold[data-open="true"] .mc-fold-head > svg, .mc-fold[data-open="true"] .mc-fold-title { color: var(--accent); }
.mc-fold-body { display: flex; flex-direction: column; gap: 10px; }
.mc-fold > .mc-fold-body { padding: 0 12px 14px; }
.mc-opt-row, .mc-custom-row, .mc-card-actions, .mc-warn-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.mc-fold-body .mc-btn:not(.mc-primary, .mc-stop) { border-color: var(--line); }
.mc-opt-row .mc-btn, .mc-custom-row .mc-btn { font-size: 12px; }
.mc-fold-body .mc-btn[aria-pressed="true"] {
	background: var(--wash); border-color: color-mix(in srgb, var(--accent) 36%, transparent);
	color: var(--accent); font-weight: 550;
}
.mc-models { display: grid; grid-template-columns: minmax(0, 1fr); }
.mc-models .mc-btn { text-align: left; justify-content: flex-start; flex-wrap: wrap; min-height: 36px; }
.mc-price { margin-left: auto; font-variant-numeric: tabular-nums; font-size: 11.5px; color: var(--muted); }
.mc-models .mc-btn[aria-pressed="true"] .mc-price { color: inherit; }
.mc-custom-row .mc-input { flex: 1 1 120px; }
.mc-input {
	min-height: 34px; width: 100%; min-width: 0; border: 1px solid var(--edge); border-radius: 8px;
	background: var(--tint); color: inherit; font: inherit; padding: 6px 10px;
}
.mc-hint, .mc-mode-hint { color: var(--muted); font-size: 12px; }
.mc-reserve { margin-top: 10px; }
.mc-error, .mc-probe-err { color: var(--danger); white-space: pre-wrap; max-height: 140px; overflow: auto; margin: 6px 0; }
.mc-attention, .mc-warn { margin: 12px var(--pad) 0; max-height: 44%; flex: none; overflow: auto; }
.mc-card, .mc-warn { display: flex; flex-direction: column; gap: 8px; border: 1px solid var(--edge); padding: 12px; border-radius: 10px; }
.mc-card + .mc-card { margin-top: 8px; }
.mc-card .mc-card { border: 0; padding: 4px 0; margin: 0; }
.mc-card-title, .mc-warn-title { font-weight: 600; }
.mc-card-body, .mc-warn-body { white-space: pre-wrap; }
.mc-warn { color: var(--warn); background: color-mix(in srgb, var(--warn) 6%, transparent); font-size: 12px; }
.mc-warn[data-tone="danger"] { color: var(--danger); }
.mc-warn > *, .mc-warn [role="slider"] { flex-shrink: 0; }
.mc-card, .mc-warn, .mc-budget { min-width: 0; }
.mc-card .box-content { box-sizing: content-box; }
@container history (max-height: 345px) {
	.mc-root .mc-wave { display: none; }
	.mc-suggestions { margin: 12px auto 0; }
}
@container history (max-height: 255px) {
	.mc-empty h2, .mc-empty p { display: none; }
	.mc-suggestions .mc-btn { min-height: 34px; padding: 6px 12px; }
	.mc-suggestions { margin: 0 auto; }
}
@container muse (max-width: 350px) {
	.mc-head { gap: 6px; }
	.mc-head .mc-settings-btn > span, .mc-budget-track { display: none; }
	.mc-root .mc-budget-head { flex-wrap: wrap; font-size: 11.5px; gap: 5px; }
	.mc-toolbar:has(.mc-stop) { flex-wrap: wrap; }
	.mc-context > :first-child { max-width: 50%; }
	.mc-fold .mc-fold-head { gap: 6px; padding-inline: 9px; }
	.mc-fold > .mc-fold-body { padding-inline: 9px; }
}
@container muse (max-width: 270px) {
	.mc-head { flex-wrap: wrap; padding-block: 8px; }
	.mc-head strong { font-size: 14px; }
	.mc-budget-head > svg:first-child, .mc-context .mc-btn:nth-child(2) svg { display: none; }
	.mc-root .mc-budget-head { font-size: 11px; }
	.mc-fold .mc-fold-title { font-size: 12px; }
	.mc-fold-head > svg:first-child { display: none; }
	.mc-status { font-size: 11px; }

	.mc-foot { font-size: 10.5px; }
	.mc-code pre { font-size: 12px; white-space: pre-wrap; overflow-wrap: anywhere; }
}
@media (prefers-reduced-motion: reduce) {
	.mc-root *, .dsw-mc-spinner { animation: none !important; transition: none !important; }
}
`;var Kn=require("react/jsx-runtime"),Fl="conversation.input.left",of="dsh-muse-code-toggle",Nl="muse-code",Dl="muse-code",Bl="dsh-muse-code/panel.css";function sf(){return(0,Kn.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,Kn.jsx)("path",{d:"M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,Kn.jsx)("circle",{cx:13.1,cy:12.4,r:1.2,fill:"currentColor"})]})}function Il(e){let t=lr(),[n,r]=(0,gr.useState)(!1),[a,o]=(0,gr.useState)(""),s=t.enabled===!0,i=t.approvals.length+t.questions.length,l=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,c=e?.sessionId;(0,gr.useEffect)(()=>{It.openPanel=()=>Jr(),It.closePanel=()=>zl(),t.enabled&&Jr()},[]);let f=(0,gr.useCallback)(()=>{if(n)return Promise.resolve();if(l&&!s)return Jr(),Promise.resolve();let b=!s;return r(!0),o(""),nn(Zt+"/enable",{enabled:b,sessionId:c}).then(g=>{let y=g?.snapshot;y!==void 0&&It.set({...It.get(),...y}),b?Jr():zl()}).catch(g=>{let y=g instanceof Error?g.message:String(g);o(y),It.patch({lastError:y}),Jr()}).finally(()=>r(!1))},[n,s,c,l]),h=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":a!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${a}`:l?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":s?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,Kn.jsx)("span",{className:"dsw-mc-toggle-wrap",children:(0,Kn.jsxs)(fr,{size:"sm","aria-pressed":s,title:h,disabled:n,icon:n?(0,Kn.jsx)("span",{className:"dsw-mc-spinner"}):(0,Kn.jsx)(sf,{}),iconPosition:"start",...l?{material:"tinted",className:"bg-rose-600 text-white"}:s?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>f(),children:["Muse",i>0?(0,Kn.jsx)("span",{className:"dsw-mc-badge",children:String(i)}):null]})})}function Jr(){try{Yo.get("sidebarRight")?.openTab?.(Dl,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function zl(){try{let e=Yo.get("sidebarRight");It.tabId!==void 0&&e?.close?.(It.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var Yo;function lf(){if(document.getElementById(Bl)!==null)return()=>{};let e=document.createElement("style");return e.id=Bl,e.textContent=Ll+`
`+Pl,document.head.appendChild(e),()=>{e.remove()}}function cf(e){Yo=e,e.effect(lf,"muse-code styles"),e.effect(()=>()=>{It.source?.close(),It.source=void 0},"muse-code sse"),e.slots.inject(Fl,()=>e.slots.register({name:Fl,id:of,order:-100},Il)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:Nl,kind:Dl,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:Nl,inject:t=>({sessionId:t})},Ko))}var uf=["slots"],df={store:It,Toggle:Il,Panel:Ko,ApprovalCard:Oa,QuestionCard:Ga,BudgetBar:Ua,SandboxNotice:Wa,SettingsStrip:qa};

return module.exports;}})
