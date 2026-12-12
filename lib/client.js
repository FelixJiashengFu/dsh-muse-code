window.__ModuleLoader__.load({id:'dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var Dl=Object.create;var Jr=Object.defineProperty;var Il=Object.getOwnPropertyDescriptor;var _l=Object.getOwnPropertyNames;var Ol=Object.getPrototypeOf,Gl=Object.prototype.hasOwnProperty;var Xa=(e,t)=>()=>(e&&(t=e(e=0)),t);var jo=(e,t)=>{for(var n in t)Jr(e,n,{get:t[n],enumerable:!0})},Zo=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of _l(t))!Gl.call(e,a)&&a!==n&&Jr(e,a,{get:()=>t[a],enumerable:!(r=Il(t,a))||r.enumerable});return e};var Jo=(e,t,n)=>(n=e!=null?Dl(Ol(e)):{},Zo(t||!e||!e.__esModule?Jr(n,"default",{value:e,enumerable:!0}):n,e)),Wl=e=>Zo(Jr({},"__esModule",{value:!0}),e);var os={};jo(os,{announce:()=>Vl,prepareAnnouncements:()=>ql,setAnnouncer:()=>Xl});function Xl(e){ta=e}function qa(e,t){let n=rs.get(e);n||rs.set(e,n={});let r=n[t];if(r?.isConnected)return r;let a=e.createElement("div");return a.setAttribute("role",t==="assertive"?"alert":"status"),a.setAttribute("aria-live",t),a.setAttribute("aria-atomic","true"),a.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),a.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(a),n[t]=a,a}function ql(e){ta||!e.body||(qa(e,"polite"),qa(e,"assertive"))}function Vl(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(ta)return ta(e,t);if(!n?.body)return;let r=qa(n,t);r.textContent="",clearTimeout(as[t]),as[t]=setTimeout(()=>{r.textContent=e},100)}var rs,ta,as,ss=Xa(()=>{rs=new WeakMap,as={}});function Rs(e){if(Ya.has(e))return Ya.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return Ya.set(e,n),n}function nc(e,t,n){if(!e.head)return;let r=e.defaultView;Rs(e)===""&&r&&"adoptedStyleSheets"in e?ac(e,r,t,n):rc(e,t,n)}function rc(e,t,n){let r=e.getElementById(t);if(r){if(ja.get(r)===n)return;r.textContent!==n&&(r.textContent=n),ja.set(r,n);return}let a=e.createElement("style");a.id=t;let o=Rs(e);o&&(a.nonce=o),a.textContent=n,ja.set(a,n);let s=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');s.length?s[s.length-1].after(a):e.head.prepend(a)}function ac(e,t,n,r){let a=Es().get(e);a||Es().set(e,a=new Map);let o=a.get(n);o||a.set(n,o={sheet:new t.CSSStyleSheet,css:""}),o.css!==r&&(o.sheet.replaceSync(r),o.css=r),e.adoptedStyleSheets.includes(o.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,o.sheet])}function Ts(e){nc(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var Es,Ya,ja,Cs=Xa(()=>{Es=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,Ya=new WeakMap;ja=new WeakMap});function As(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function Ls(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var Ps=Xa(()=>{});var uf={};jo(uf,{__test:()=>cf,apply:()=>sf,inject:()=>lf});module.exports=Wl(uf);var gr=require("react");var Qr=e=>e.isTrusted;function $l(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var Qo=new WeakMap;function Ul(e,t){let n,r,a=!0,o=()=>{if(r){r.disconnect();for(let l=e.parentElement;l?.closest("fieldset");l=l.parentElement)r.observe(l,{childList:!0,attributeFilter:["disabled"]})}let i=$l(e);i!==n&&t(n=i)},s=()=>{a&&(typeof MutationObserver<"u"&&(r=new MutationObserver(o)),o(),Qo.set(e,o))};return e.isConnected?s():queueMicrotask(s),()=>{a=!1,r?.disconnect(),Qo.delete(e)}}var vr=e=>e.disabled||e.formDisabled,es=(e,t)=>Ul(e,n=>t.set({formDisabled:n}));var Vt=!1;function ts(e,t){return e}var ns=()=>!1;var Hl=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),nr;function ea(e,t){if(nr==="agent")return nr;if(Hl.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&nr?nr:n}return nr??"programmatic"}function rr(e,t){let n=nr;nr=e;try{return t()}finally{nr=n}}var Kl="Loading",Yl=1e3,jl=new WeakSet;var Zl=e=>!!e&&typeof e.then=="function"&&!jl.has(e),Jl=Symbol("canceled action");function is(e,t,n){let r=s=>{n.failed(s)},a=()=>rr(t,n.done),o;try{o=e({source:t})}catch(s){return r(s)}if(o!==Jl){if(!Zl(o))return a();n.pending(!0),o.then(()=>{n.pending(!1),a()},s=>{n.pending(!1),r(s)})}}function ls(e,t){let n=()=>{let s=e.options().pendingAnnouncement??Kl;Promise.resolve().then(()=>(ss(),os)).then(({announce:i})=>a&&i(s),()=>{})},r,a=!1,o=e.store.subscribe(()=>{let s=t();s!==a&&(a=s,clearTimeout(r),s&&(r=setTimeout(n,Yl)))});e.onDestroy(()=>{a=!1,clearTimeout(r),o()})}function na(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function cs(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function us(e,t){let n=e==="button",r=e==="unknown",a=n||r,o=t.disabled&&!t.focusable,i=o&&!a?"-1":e==="other"?"0":void 0;return{type:a?t.type:void 0,disabled:a&&o?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&o))?"true":void 0,tabindex:t.tabindex??i}}function ds(e,t){Qr(e)?rr("keyboard",()=>t.click()):t.click()}function fs(e,t){e.target!==t||na(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||ds(e,t)):e.key===" "&&e.preventDefault())}function hs(e,t){e.target===t&&e.key===" "&&na(t)==="other"&&ds(e,t)}var Pr=new WeakMap,ar,ra=!1,ms=0;function gs(e){ms++;try{e()}finally{ms--}}function bs(e){let t=ar,n={starts:[]};ar=n;let r;try{r=e()}finally{ar=t}return Pr.set(r,n),t?t.starts.push(()=>(Lr(r),()=>Fr(r))):!ra&&typeof document<"u"&&Lr(r),r}function Va(e){let t=ra;ra=!0;try{return e()}finally{ra=t}}function aa(e){ar?ar.starts.push(e):Vt&&void 0}function vs(e,t){let n=ar,r={starts:[]};ar=r;try{t()}finally{ar=n}let a=Pr.get(e);if(a){a.starts.push(...r.starts);for(let o of a.stops?r.starts:[]){let s=o();s&&a.stops.push(s)}}}function Lr(e){let t=Pr.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let a=r();a&&n.push(a)}}function Fr(e){let t=Pr.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function ws(e){Fr(e),Pr.delete(e)}var Ql=Symbol.for("ui-sdk.controller.attach"),ec=Symbol.for("ui-sdk.controller.detach");function xs(e,t){e?.[Ql]?.(t)}function ys(e,t){e?.[ec]?.(t)}function ks(e,t){let n=e.options().controller,r=!1;aa(()=>(r=!0,xs(n,t),()=>{r=!1,ys(n,t)})),e.onOptions(({controller:a})=>{a!==n&&(ys(n,t),n=a,r&&xs(a,t))})}var tc=new WeakMap;function Ss(e,t,n,r){let a=tc.get(e);if(!a)return n;let o=n??{};for(let s of a){if(!n&&s.from==="state")continue;let i={...r,...o},l=s.from==="state"?e.view(i,()=>s.derive(i)):s.derive(o,r,t);o={...o};for(let u of s.keys)l&&u in l?o[u]=l[u]:s.from==="state"&&(o[u]=i[u])}return n||Object.keys(o).length?o:void 0}var oa=new Set;function Ms(e){oa.add(e),queueMicrotask(()=>{oa.delete(e)&&e()})}function Ka(){for(let e of oa)oa.delete(e),e()}Cs();Ps();var sa=new WeakSet;function Dn(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||sa.has(e)||sa.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var Fs=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function Ja(e,t){return Za(e,t,void 0)}function Za(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(Fs(e)&&Fs(t)))return!1;if(n){for(let o=0;o<n.length;o+=2)if(n[o]===e&&n[o+1]===t)return!0}let a=n??[];a.push(e,t);try{if(r){let l=e,u=t;if(l.length!==u.length||sa.has(l)||sa.has(u))return!1;for(let f=0;f<l.length;f++)if(!Za(l[f],u[f],a))return!1;return!0}let o=e,s=t,i=Object.keys(o);if(i.length!==Object.keys(s).length)return!1;for(let l of i)if(!(l in s)||!Za(o[l],s[l],a))return!1;return!0}finally{a.length-=2}}function Ns(e,t){let n=e,r=0,a=0,o,s,i=!1,l,u=new Set,f=new Map,h,b={get(){return l??g()},set(E,B=!1){if(o&&!B&&!i){let k=g();if(k!==n){let y={...k};for(let z in E)delete y[z];b.set(y,!0)}}let x=[];for(let k in E)Dn(n[k],E[k])||x.push(k);if(!x.length)return;let p=n;n={...n,...E};let w=x.every(k=>t.includes(k));R(x,p,w,B)},subscribe(E){return u.add(E),()=>{u.delete(E)}},setFanout(E){h=E},follow(E){o=E},view(E,B){let x=l;l=E;try{return B()}finally{l=x}}};function g(){if(!o||i)return n;i=!0;let E;try{E=o(n)}finally{i=!1}if(!E)return n;if(s?.state===n&&s.over===E)return s.result;let B=n;for(let x in E)if(!Dn(n[x],E[x])){B={...n,...E};break}return s={state:n,over:E,result:B},B}function R(E,B,x,p){x||r++,p||a++;let w=k=>k(x,p,E);u.forEach(w);for(let[k,y]of f)(!E.length||E.some(z=>!Object.hasOwn(k,z)))&&y.forEach(w);h?.(E,B,w)}return dr.set(b,{state:()=>n,renders:()=>r,writes:()=>a,touch:()=>R([],n,!1,!1),skipping:f}),b}var dr=new WeakMap;function Bs(e,t,n){return oc(dr.get(e).skipping,t,n)}function oc(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var Nr=e=>dr.get(e).state();var ia=e=>dr.get(e).renders(),zs=(e,t)=>{dr.set(e,dr.get(t))},Ds=e=>dr.get(e).touch();var or=e=>e.owner,Bn=e=>or(e).slots[e.slot],wr=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),Is=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function Gs(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:a}=e;a.released.length||queueMicrotask(()=>$s(a)),a.released.push(e)}}function Ws(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>$s(t)),t.released.push(e)}function $s(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function Br(e,t=e.props,n=e.store.get()){let r=Bn(e),a=wr(e,t),o=r.attrs?.(n,a),s=r.role,i=typeof s=="function"?s(n,a):s;Vt&&(e.slot,or(e).label,e.id,r.live?.read(n,a),void 0);let{name:l}=or(e),u={"data-slot":e.slot==="root"?l:`${l}-${e.slot}`,...s===void 0?void 0:{role:i},...o};return s!==void 0&&(u.role=i),cc(e,u)}var sc=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function eo(e,t){let n;for(let r in e)e[r]!==void 0&&sc.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}function la(e,t=e.props,n=e.store.get()){return Bn(e).state?.(n,wr(e,t))??{}}function zr(e,t=e.props,n=e.store.get()){return Bn(e).present?.(n,wr(e,t))??!0}var to=e=>Bn(e).direct?.names,no=(e,t=e.props)=>Bn(e).selects?.selection(e,t)??"";var ic={};function ro(e,t,n=e.props){let r=Bn(e).selects,a=[Gs(e),r?r.subscribe(e,t,n):Bs(e.store,ic,t)];return()=>a.forEach(o=>o())}function ca(e){let{on:t,press:n}=Bn(e),r={};for(let a in t){let o=t[a];r[a]=s=>{s.defaultPrevented||mc(s)||(or(e).sleeping?.wake(),o(s,Is(e)))}}return typeof n=="function"&&!r.click&&(r.click=a=>{a.defaultPrevented||(or(e).sleeping?.wake(),n(Is(e),a))}),r}function ao(e,t){e.props!==t&&(e.props=t,oo(e))}function oo(e){e.propsListeners?.forEach(t=>t())}var _s=new WeakMap;function lc(e){let t=Bn(e),n=_s.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),wr(e,e.props)),_s.set(t,n)),n}function Us(e,t,n={by:"core"}){let r=e,{parts:a}=r.owner,o=`${e.slot}:${e.key}`;if(!e.el&&(a.get(o)??r)===r&&(a.delete(o),a.set(o,r)),Vt){Hs(e,e.el,t);let{focus:b}=Bn(e);typeof b=="function"&&b(e.store.get(),wr(e,e.props)),e.slot,or(e).label,e.id}let s={};e.el=t,r.binding=s;let i=[Gs(r)];lc(e)&&Ts(t.ownerDocument);for(let[b,g]of Object.entries(ca(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(b))&&i.push(As(t,b,g));let l=Bn(e);l.live&&i.push(l.live.attach(e,t)),n.by==="framework"&&l.direct&&i.push(l.direct.attach(e,t));let u=l.asleep?.(t,e);u&&i.push(u);let f=()=>{let b=l.bind?.(t,e);b&&i.push(b)},{sleeping:h}=r.owner;return h&&l.bind?(h.binds.add(f),i.push(()=>h.binds.delete(f))):f(),l.attrs&&typeof MutationObserver<"u"&&i.push(dc(r,t)),()=>{i.forEach(b=>b()),r.binding===s&&(e.el=r.binding=void 0,r.own!==void 0&&Qa(r))}}function Hs(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:a}=or(e);for(let o of r.values())if(o.el===t)return;`${e.slot}${e.key}`,e.id})}function ua(e,t){let n=e;if(n.ref)return n.ref;let r=null,a=()=>{};return n.ref=o=>{o!==r&&(Vt&&o&&Hs(e,r,o),a(),r=o,a=o?Us(e,o,t):()=>{})}}var Os=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],Xs=e=>Bn(e).attrs?.(e.store.get(),wr(e,{...e.props,id:void 0})).id;function cc(e,t){let{owner:n}=e;if(!n.named?.size||!Os.some(o=>t[o]))return t;let r=uc(n,e.store);if(!r.size)return t;let a={...t};for(let o of Os){let s=a[o];s&&(a[o]=s.split(" ").map(i=>r.get(i)??i).join(" "))}return a}function uc(e,t){let n=ia(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let a of e.named){let o=Xs(a);o!==void 0&&o!==a.own&&r.set(o,a.own)}return e.aliases={version:n,map:r},r}function dc(e,t){(t.hasAttribute("id")||e.own!==void 0)&&Qa(e);let n=new MutationObserver(()=>Qa(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function Qa(e){let{owner:t}=e;t.unread||(t.unread=new Set,Ms(()=>fc(t,e.store))),t.unread.add(e)}function fc(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let a of n)r=qs(a,a.el&&hc(a.el))||r;r&&Ds(t)}var hc=e=>e.localName==="form"?e.getAttribute("id"):e.id;function so(e,t){e.el||typeof t!="string"||!Bn(e).attrs||qs(e,t)&&(or(e).renamed=!0)}function qs(e,t){let n=Xs(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:a}=e;return e.own=r,a.named??=new Set,r===void 0?a.named.delete(e):a.named.add(e),a.aliases=void 0,n!==void 0}function mc(e){return(e.type==="keydown"||e.type==="keyup")&&Ls(e)}var io={},Dr=new Set,pc=new WeakMap;function Vs(e,t,n){let r,a,o=()=>{r?.(),r=void 0,a&&Dr.delete(a),a=void 0};aa(()=>{if(io.add)r=io.add(e,t,n);else if(typeof document<"u"&&(Dr.add(a=new WeakRef(e)),pc.set(e,()=>r=io.add?.(e,t,n)),Dr.size%1e3===0))for(let s of Dr)s.deref()||Dr.delete(s);return o})}function Ys(e){let t=e.slots(s=>s),n=e.name,r=e.label??n;Vt&&void 0;let a=s=>{let i=s,l=s.id,u=Ns({...e.state(i),...e.sync?.(i)},e.live??[]),f=[],h=[],b={component:r,id:l},g=Vt?(e.controlled??["open","value","checked"]).filter(F=>F in u.get()):[];Vt&&void 0;let R=Object.create(Vt?ts(t,b):t),E=new Set;function B(F){E.has(F)||(E.add(F),Object.assign(R,F.slots),de(),F.extend?.(q))}let x={name:n,label:r,slots:R,parts:new Map,released:[]},{parts:p}=x;function w(F={}){return F.id??(F.value==null?"":String(F.value))}let k;function y(F,D={},V=!1){let U=w(D),Le=`${F}:${U}`,we=p.get(Le);if(!we)p.set(Le,we={slot:F,key:U,id:l,get api(){return q},store:u,props:D,el:void 0,owner:x,leases:0}),V&&Ws(we);else if(V)return we;return we.props=D,oo(we),we}function z(F,D){if(D===void 0){for(let U of p.values())if(U.slot===F&&U.el?.isConnected)return U.el;return}let V=p.get(`${F}:${D}`)?.el;return V?.isConnected?V:void 0}let _={id:l,label:r,store:u,options:()=>i,onOptions:F=>h.push(F),onDestroy:F=>f.push(F),parts:()=>p.values(),element:z,props:(F,D="")=>{let V=k?.[F];return V&&w(V)===D?V:p.get(`${F}:${D}`)?.props}},q;function oe(){if(q=e.api(_),ks(_,q),Vt)for(let F of e.agent?.actions??[])typeof q[F]!="function"&&(`${F}`,void 0)}function de(){let{sleeping:F}=x;if(F){x.sleeping=void 0,vs(j,oe);for(let D of[...F.binds])D()}}e.asleep?.(i)?x.sleeping={wake:de,binds:new Set}:oe();let Z=!1,J=!1,P=!1,Q=(F,D)=>Ss(u,F,e.sync?.(F),D),j={types:void 0,name:n,id:l,get:u.get,subscribe:u.subscribe,get api(){return de(),q},part:y,use:B,preview(F){let D=Q({...F,id:l},u.get()),V=u.get();for(let U in D)if(!Dn(V[U],D[U]))return{...V,...D}},view(F,D,V){let U=k;k=V;try{return u.view(F,D)}finally{k=U}},setOptions(F){let D=Nr(u),V=F.id===l?F:{...F,id:l},U=Vt&&J?Q(V,D):void 0;i=V,Vt&&void 0,x.sleeping&&!e.asleep(i)&&de();let Le=Q(i,D);if(Vt&&U){let G=bc(U,Le);G.length&&({...b},void 0)}let we;Z=!0;try{for(let H of h)we=H(i,Le)??we;let G=Nr(u)===D?Le:Q(i,Nr(u));G&&rr(we,()=>u.set(G,!0))}finally{Z=!1}},startState:F=>e.state({...F,id:l}),follow(F){J=!0;let D,V,U=(Le=Nr(u),we)=>{if(we)return Q({...we,id:l},Le);if(P)return V;let G=F();return(D?.options!==G||D.state!==Le)&&(D={options:G,state:Le},V=Q({...G,id:l},Le)),V};return u.follow(U),Vt&&u.subscribe((Le,we,G)=>{Z&&!we&&!ns()&&({...b,keys:[...G]},void 0)}),U},destroy(){P||(P=!0,ws(j),gs(()=>f.forEach(F=>F())),Vt&&({...b},void 0))}};return zs(j,u),Vs(j,p,e),Vt&&({...b},void 0),j},o=s=>bs(()=>a(s));return Object.defineProperty(o,"name",{value:n}),Object.assign(o,{options:e.options,slots:t})}function bc(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(o=>!Dn(n[o],r[o]))}var Ks=new WeakMap;function lo(e){let t=Ks.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,o.props??{}]))},Ks.set(e,t)}return t}var Ir=e=>ia(e);function wc(e,t,n,r,a){Vt&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${a})`)}function js(e,t,n,r){let a=r.source??ea(r.reason);Vt&&(e.label,e.id,r.reason,void 0),wc(e,t,n,r.reason,a)}var fo="pointer",co=!1,Zs=!1;var ho=!1,_r="mouse",uo=!1,xc=()=>uo=!1,da=null,yc=()=>da=null;function ei(e){e.key!=="Enter"&&e.key!==" "||(da=e.target,setTimeout(yc))}function kc(e){ei(e),ho=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(fo="keyboard")}function Js(e){if(fo="pointer",ho=!1,!("pointerType"in e)){uo||(_r="touch");return}uo=!0,setTimeout(xc);let t=e.pointerType;_r=ri(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function ti(){co||typeof document>"u"||(co=!0,document.addEventListener("keydown",kc,!0),document.addEventListener("keyup",ei,!0),document.addEventListener("pointerdown",Js,!0),document.addEventListener("touchstart",Js,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(ho=!0)}))}function ni(){co||Zs||(Zs=!0,queueMicrotask(ti))}function ri(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function Sc(e){return e.detail>0?_r:!!da&&da.contains(e.target)?"keyboard":"virtual"}var Qs=()=>fo==="keyboard"?"keyboard":_r;function ai(e){if(ti(),!e)return Qs();if(!Qr(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return Sc(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?ri(e)?"virtual":t:"button"in e?_r:Qs()}var Mc=(e,t)=>ea(e,t&&(()=>ai(t)));function oi(){return ni(),Mc}function Ec(e){let{store:t,options:n}=e,r=oi(),a=(o,s,i)=>{Dn(t.get()[o],s)||(t.set({[o]:s}),js(e,o,s,{reason:"action",source:i}))};return ls(e,()=>t.get().pending),{internal:{press(o,s=i=>n().action?.(o,i)){let i=t.get();if(vr(i)||i.pending)return o?.preventDefault();let l=r("action",o);a("error",void 0,l),is(s,l,{pending:u=>a("pending",u,l),done:()=>{},failed:u=>a("error",u,l)})}}}}var Rc=Ec,Tc=Ys({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>Rc(e),slots:e=>({root:e({...cs(t=>t.element),focus:"tab-stop",state:t=>({disabled:vr(t),pending:t.pending,error:t.error}),attrs:t=>({...us(t.element,{type:t.type,disabled:vr(t),focusable:t.focusableWhenDisabled}),...t.pending&&!vr(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":vr(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>fs(t,n),keyup:(t,{el:n})=>hs(t,n)},bind(t,{store:n}){return n.set({element:na(t)}),es(t,n)}})})}),si=Tc;var dt=Jo(require("react"),1);var fa=Jo(require("react"),1);function Cc(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function po(...e){let t={};for(let n of e)for(let r in n){let a=n[r];if(a===void 0)continue;let o=t[r];o===void 0?t[r]=a:r==="className"&&o?t.className=`${o} ${a}`:r==="style"&&o?t.style=Ac(o,a):r==="ref"&&o?t.ref=li(o,a):/^on[A-Z]/.test(r)&&typeof o=="function"&&typeof a=="function"?t[r]=(...s)=>{a(...s),Cc(s[0])||o(...s)}:t[r]=a}return t}function Ac(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,a)=>typeof r=="function"?r(a):r;return r=>({...n(e,r),...n(t,r)})}var ii=new WeakMap;function mo(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function li(e,t){if(!e||!t)return e??t;let n=ii.get(e);n||ii.set(e,n=new WeakMap);let r=n.get(t);return r||(r=a=>{let o=[mo(e,a),mo(t,a)];return()=>o.forEach((s,i)=>typeof s=="function"?s():mo(i?t:e,null))},n.set(t,r)),r}function go(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function ha(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let a=go(n);return a?fa.cloneElement(a,po(t,a.props)):fa.createElement(e,t)}var fi=require("react/jsx-runtime"),hi=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),mi={class:"className",for:"htmlFor",checked:"defaultChecked",...hi("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},Lc=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),ma=new Map;function Pc(e){let t=ma.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let a=n.slice(0,r).trim();t[a.startsWith("--")?a:a.replace(/-(\w)/g,(o,s)=>s.toUpperCase())]=n.slice(r+1).trim()}return ma.size>=500&&ma.clear(),ma.set(e,t),t}var pi=Object.assign(hi("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),gi={by:"framework",attaches:Object.keys(pi)};function Fc(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[mi[n]??n]=Lc.has(n)?!0:n==="style"?Pc(r):r)}return t}function bi(e,t){let n=`ui-sdk-${dt.useId()}`,r=(R={})=>Va(()=>e({...t,...R,controller:void 0,id:n})),[a,o]=dt.useState(()=>r());dt.useLayoutEffect(()=>Lr(a),[a]);let s={...t,id:n},i=zc(t),l=a.get(),u=wo(i,()=>a.preview(s)),f=u&&{options:s,outers:i,base:l,state:u,handed:!1,pending:new Set};dt.useLayoutEffect(()=>{Nc(a,s,f,i)});let h=dt.useRef({mounted:0,destroyed:!1});dt.useEffect(()=>{let R=h.current;return R.mounted++,Or.delete(a),ci?.unregister(R),R.destroyed&&(R.destroyed=!1,o(r(_c(e,a,t)))),()=>{R.mounted--,queueMicrotask(()=>{if(R.mounted||R.destroyed)return;Fr(a);let E=()=>{R.destroyed=!0,a.destroy()};yo.has(a)?ko(a)?Ic(a,E):E():ci?.register(R,a,R)})}},[a]),dt.useEffect(()=>Ka());let b=dt.useMemo(()=>({primitive:e,instance:a,get state(){return xo(this)},get api(){return a.api}}),[a]);if(!f)return b;let g=Dc(b,{});return Gr.set(g,f),g}var Gr=new WeakMap,pa;function Nc(e,t,n,r){n&&(n.handed=!0);let a=pa;pa=n;try{wo(r,()=>e.setOptions(t))}finally{pa=a}}var Bc=new WeakMap;function zc(e){let t;for(let n in e){let r=Bc.get(e[n]);r&&(t??=[]).push(r)}return t}function wo(e,t){if(!e)return t();let n=t;for(let r of e){let a=n;n=()=>ga(r,a)}return n()}function Dc(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>xo(n),enumerable:!0}}),r=Gr.get(e);return r&&Gr.set(n,r),n}function xo(e){let{instance:t}=e,n=t.get(),r=Gr.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=wo(r.outers,()=>t.preview(r.options))),r.state??n)}function ga(e,t,n){let r=xo(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var yo=new WeakMap,ko=e=>!!yo.get(e)?.isConnected,ci=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),Or=new Map,bo;function Ic(e,t){Or.set(e,t),bo??=setInterval(()=>{for(let[n,r]of Or)ko(n)||(Or.delete(n),r());Or.size||(clearInterval(bo),bo=void 0)},1e3)}function _c(e,t,n){let r=lo(e).options,a=t.get(),o={};for(let s in a){let i=`default${s[0].toUpperCase()}${s.slice(1)}`;i in r&&n[s]===void 0&&(o[i]=a[s])}return o}var ui=new WeakMap;function Oc(e){let t=ui.get(e);if(t)return t;let n=ua(e,gi),r=!1;return t=a=>{if(r=!a,a)return n(a);queueMicrotask(()=>{r&&n(null)})},ui.set(e,t),t}function Gc(e,t,n,r){so(e,n.id);let a={};for(let[s,i]of Object.entries(ca(e))){let l=pi[s];l&&(a[l]=u=>{i(u.nativeEvent),u.nativeEvent.defaultPrevented&&!u.isDefaultPrevented()&&u.preventDefault()})}let o=eo(Br(e,t,r),s=>n[mi[s]??s]!=null);return po(a,n,Fc(o),{id:n.id,ref:Oc(e)})}function Wc(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>e[a]===t[a]||n.includes(a))}var vo=new WeakMap;function $c(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!Dn(e[n],t[n]))return!0;return!1}function Uc(e,t,n,r){let{instance:a}=e,[,o]=dt.useReducer(g=>g+1,0),s=a.part(t,n,!0),i=ga(e,g=>({handle:e,around:r,props:n,snapshot:la(s,n,g),read:new Set,attrs:Br(s,n,g),present:zr(s,n,g),version:Ir(a)}),r),l=new Proxy(i.snapshot,{get(g,R){return typeof R=="string"&&i.read.add(R),g[R]}}),u=dt.useRef(i),f=Gr.get(e);f&&!f.handed&&f.pending.add(u);let h=dt.useCallback((g,R=!1)=>{let E=u.current;ga(E.handle,x=>{if(E.read.size){let w=la(s,E.props,x);for(let k of E.read)if(!Ja(w[k],E.snapshot[k]))return E.snapshot=w,!0}let p=zr(s,E.props,x);return p!==E.present?!0:Ir(a)===E.version&&!R?!1:(E.version=Ir(a),p&&!Wc(Br(s,E.props,x),E.attrs,g?void 0:to(s)))},E.around)&&o()},[a,s]);dt.useLayoutEffect(()=>{let g=s.props!==n&&$c(s.props,n);ao(s,n),f?.pending.delete(u),s.el&&!ko(a)&&yo.set(a,s.el),u.current=i,h(!0),g&&vo.get(a)?.forEach(R=>R())});let b=no(s,n);return dt.useLayoutEffect(()=>{let g=()=>h(!0,!0),R=vo.get(a);R||vo.set(a,R=new Set),R.add(g);let E=ro(s,()=>{pa?.pending.has(u)||h(!1)},u.current.props);return()=>{R.delete(g),E()}},[s,b,h]),l}var di=new WeakMap;function Hc(e){let t=di.get(e);return t||di.set(e,t={context:dt.createContext(null),provides:new Set,keyed:new Set}),t}function vi(e,t,n,r={},a="div"){let o=typeof e=="function"?e:e.primitive,{context:s,provides:i,keyed:l}=Hc(o),u=dt.useContext(s),f=typeof e=="function"?u?.handle:e;if(!f)throw new Error(`The ${o.name} ${t} part must be used inside its root.`);let{render:h,...b}=r,g=dt.useMemo(()=>({handle:f,around:{}}),[f]),R=u?.handle===f?u:g,E=l.has(t)?{...n,value:n.id}:n,B=i.has(t)?{handle:f,around:{...R.around,[t]:E},shown:{...R.shown,[t]:n}}:R,x=Uc(f,t,n,B.shown),p=f.instance.part(t,n,!0);dt.useLayoutEffect(()=>()=>ua(p,gi)(null),[p]);let w=ga(f,y=>{if(!zr(p,n,y))return;let z=go(h),_=dt.isValidElement(z)?z.props.id:void 0,q=_===void 0?b:{...b,id:_};return Gc(p,n,q,y)},B.shown),k=w?ha(a,w,h,x):null;return B===u?k:(0,fi.jsx)(s.Provider,{value:B,children:k})}function wi({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a,onClick:o,render:s,...i}){let l=bi(si,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a}),u=f=>{l.api.internal.press(f.nativeEvent,h=>o?.(f,h)),f.nativeEvent.defaultPrevented&&!f.isDefaultPrevented()&&f.preventDefault()};return vi(l,"root",{},{...i,render:(f,h)=>ha("button",{...f,onClick:u},s,h)},"button")}var qr=require("react");var Ut=require("react");var Wr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function sr(e,t){let n=[],r=0,a=0;for(let o=0;o<e.length;o++){let s=e[o];s==="("?r++:s===")"?r--:s===t&&r===0&&(n.push(e.slice(a,o)),a=o+1)}return n.push(e.slice(a)),n.map(o=>o.trim()).filter(Boolean)}var $r=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function xr(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?$r(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Eo(e,t,n){let[r,a,o,s]=sr(e," ");return s?[r==="right"?t-xr(a,t):xr(a,t),o==="bottom"?n-xr(s,n):xr(s,n)]:((r==="top"||r==="bottom"||a==="left"||a==="right")&&([r,a]=[a,r]),[xr(r,t),xr(a,n)])}var xi=new WeakMap;function yr(e,t=""){let n=xi.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let o=a.getContext("2d",{willReadFrequently:!0});o&&(o.drawImage(e,0,0,1,1),o.getImageData(0,0,1,1),r=!0)}catch{}return xi.set(e,{key:t,ok:r}),r}var So=new WeakMap;function Ro(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=So.get(e);if(!n){let r=n=new Set;So.set(e,r),e.addEventListener("load",()=>{So.delete(e),r.forEach(a=>a())},{once:!0})}return n.add(t),!1}var Xc=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},ba=new Map;function Ci(e){let t=ba.get(e);return t||(ba.size>200&&ba.clear(),t=new Image,Xc(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,ba.set(e,t)),t}function yi(e,t,n,r,a,o,s){let i=s.objectFit,l=a.w,u=a.h;if(i!=="fill"){let g=Math.min(a.w/n,a.h/r),R=i==="cover"?Math.max(a.w/n,a.h/r):i==="none"?1:i==="scale-down"?Math.min(1,g):g;l=n*R,u=r*R}let[f,h]=Eo(s.objectPosition,a.w-l,a.h-u),b=o>0||l>a.w+.5||u>a.h+.5;b&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o),e.clip()),e.drawImage(t,a.x+f,a.y+h,l,u),b&&e.restore()}var ki=new WeakMap,Si=!1;function qc(e,t,n,r,a,o){if(Si)return;let s=`${n}|${o}|${Math.round(r.w)}x${Math.round(r.h)}`,i=ki.get(t);if(!i||i.key!==s){let l=t.cloneNode(!0),u=[t,...t.querySelectorAll("*")],f=[l,...l.querySelectorAll("*")];u.forEach((b,g)=>{let R=getComputedStyle(b),E=f[g];E.removeAttribute("class"),E.style.fill=R.fill,E.style.stroke=R.stroke,E.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(r.w)),l.setAttribute("height",String(r.h)),l.style.color=n;let h=new Image;h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,i={key:s,image:h},ki.set(t,i)}Ro(i.image,a)&&(yr(i.image)?e.drawImage(i.image,r.x,r.y,r.w,r.h):Si=!0)}function Mi(e,t){let n=[];for(let r of e){let a=sr(r," "),o=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)o.unshift(a.pop());if(!a.length)continue;let s=a.join(" ").replace(/currentcolor/gi,t);o.length||n.push({color:s,at:null,px:!1});for(let i of o)n.push({color:s,at:parseFloat(i),px:i.endsWith("px")})}return n.length>1?n:null}function Vc(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let a=!!r[1],o=sr(r[3],","),s=o[0]??"",i=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=i===""&&s!=="";if(r[2]==="linear"){let R=Math.PI,E="",B=l;if(/^to\s/.test(i)){let p=/top/.test(i)?"t":/bottom/.test(i)?"b":"",w=/left/.test(i)?"l":/right/.test(i)?"r":"";p&&w?E=p+w:R={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[p||w]??Math.PI,B=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){let p=parseFloat(i);R=i.endsWith("turn")?p*Math.PI*2:i.endsWith("grad")?p*Math.PI/200:i.endsWith("rad")?p:p*Math.PI/180,B=!0}let x=Mi(B?o.slice(1):o,t);return x&&{kind:"linear",repeating:a,stops:x,angle:R,corner:E}}let u=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[f="",h="center"]=u?i.split(/\s*\bat\s+/):[],b=f.match(/-?[\d.]+(px|%)/g)??[],g=Mi(u?o.slice(1):o,t);return g&&{kind:"radial",repeating:a,stops:g,circle:/circle/.test(f)||b.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:b,at:h}}var va=new Map;function Kc(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=va.get(n);return r||(va.size>300&&va.clear(),r=sr(t,",").map(a=>Vc(a,e.color)),va.set(n,r)),r}function Ei(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Ri(e,t,n,r=1){let a=e.map(f=>f.at===null?null:f.px?f.at/Math.max(t,1e-6):f.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let f=1;f<a.length;f++){if(a[f]===null){let h=f;for(;a[h]===null;)h++;let b=a[f-1],g=Math.max(a[h],b);for(let R=f;R<h;R++)a[R]=b+(g-b)*(R-f+1)/(h-f+1)}a[f]=Math.max(a[f],a[f-1])}let o=[];e.forEach((f,h)=>{let b=a[h],g=e[h-1],R=e[h+1],E=!Wr(f.color),B=E&&!!g&&Wr(g.color),x=E&&!!R&&Wr(R.color);B&&o.push([b,Ei(g.color)]),x&&o.push([b,Ei(R.color)]),!B&&!x&&o.push([b,f.color])});let s=o[0][0],i=o[o.length-1][0],l=i-s;if(n&&l>1e-4){let f=Math.floor(-s/l),h=Math.ceil((r-s)/l)-f;if(h>200)return null;let b=o;o=[];for(let g=f;g<f+h;g++)for(let[R,E]of b)o.push([R+g*l,E]);s+=f*l,i=s+h*l}let u=Math.max(i-s,.02/Math.max(t,1e-6));return{from:s,to:s+u,stops:o.map(([f,h])=>[Math.min(1,Math.max(0,(f-s)/u)),h])}}function Yc(e,t,n,r){if(t.kind==="linear"){let R=t.angle;if(t.corner){let z=Math.atan2(r,n);R={tr:z,br:Math.PI-z,bl:Math.PI+z,tl:-z}[t.corner]??z}let E=Math.sin(R),B=Math.cos(R),x=Math.abs(n*E)+Math.abs(r*B),p=Ri(t.stops,x,t.repeating);if(!p)return;let w=z=>n/2+E*x*(z-.5),k=z=>r/2-B*x*(z-.5),y=e.createLinearGradient(w(p.from),k(p.from),w(p.to),k(p.to));for(let[z,_]of p.stops)y.addColorStop(z,_);e.fillStyle=y,e.fillRect(0,0,n,r);return}let[a,o]=Eo(t.at,n,r),s=[Math.abs(a),Math.abs(n-a)],i=[Math.abs(o),Math.abs(r-o)],l=t.extent.startsWith("closest")?Math.min:Math.max,u=l(...s),f=l(...i);if(t.size.length?(u=$r(t.size[0],n),f=t.size[1]?$r(t.size[1],r):u):t.circle?u=f=t.extent.endsWith("corner")?Math.hypot(u,f):l(u,f):t.extent.endsWith("corner")&&(u*=Math.SQRT2,f*=Math.SQRT2),u<.01||f<.01)return;let h=Ri(t.stops,u,t.repeating,Math.hypot(Math.max(...s)/u,Math.max(...i)/f));if(!h)return;let b=Math.max(0,u*h.from),g=e.createRadialGradient(0,0,b,0,0,Math.max(u*h.to,b+.001));for(let[R,E]of h.stops)g.addColorStop(R,E);e.save(),e.translate(a,o),e.scale(1,f/u),e.fillStyle=g,e.fillRect(-a,-o*u/f,n,r*u/f),e.restore()}function jc(e,t,n,r,a){let o=Kc(t),s=sr(t.backgroundSize,","),i=sr(t.backgroundPosition,","),l=sr(t.backgroundRepeat,",");for(let u=o.length-1;u>=0;u--){let f=o[u];if(!f)continue;let h=null,b=n.w,g=n.h;if(f.kind==="url"){if(h=Ci(f.src),!Ro(h,a)||!yr(h))continue;b=h.naturalWidth,g=h.naturalHeight}let R=s[u%s.length]??"auto";if(R==="cover"||R==="contain"){let J=(R==="cover"?Math.max:Math.min)(n.w/b,n.h/g);b*=J,g*=J}else{let[J="auto",P="auto"]=sr(R," "),Q=b/g;J!=="auto"&&(b=$r(J,n.w)),P!=="auto"&&(g=$r(P,n.h)),h&&J!=="auto"&&P==="auto"&&(g=b/Q),h&&J==="auto"&&P!=="auto"&&(b=g*Q)}if(!(b>=.5&&g>=.5))continue;let[E,B]=Eo(i[u%i.length]??"0% 0%",n.w-b,n.h-g),x=l[u%l.length]??"repeat",[p,w=p]=x.split(" "),k=x!=="repeat-y"&&p!=="no-repeat",y=x!=="repeat-x"&&w!=="no-repeat",z=n.x+E,_=n.y+B,q=k?Math.floor((r.x-z)/b):0,oe=k?Math.floor((r.x+r.w-z-.01)/b):0,de=y?Math.floor((r.y-_)/g):0,Z=y?Math.floor((r.y+r.h-_-.01)/g):0;if(!((oe-q+1)*(Z-de+1)>400))try{for(let J=de;J<=Z;J++)for(let P=q;P<=oe;P++)e.save(),e.translate(z+P*b,_+J*g),h?e.drawImage(h,0,0,b,g):Yc(e,f,b,g),e.restore()}catch{e.restore()}}}function Zc(e,t,n,r,a,o,s,i){let l=t.textContent??"",u=l.replace(/\s+/g," ").trim();if(!u)return;i.selectNodeContents(t);let f=[...i.getClientRects()].filter(w=>w.width>.5);if(!f.some(s))return;let h=n.textTransform;h==="uppercase"?u=u.toLocaleUpperCase(o):h==="lowercase"?u=u.toLocaleLowerCase(o):h==="capitalize"&&(u=u.replace(/(^|\s)(\S)/g,(w,k,y)=>k+y.toUpperCase()));let b=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=b?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let g=e.measureText("Hg\u0130\u015F"),R=g.fontBoundingBoxAscent,E=g.fontBoundingBoxDescent,B=e.measureText(" ").width,x=u.split(" "),p=0;f.forEach((w,k)=>{let y="";if(k===f.length-1)y=x.slice(p).join(" ");else for(;p<x.length;){let q=y?`${y} ${x[p]}`:x[p];if(y&&e.measureText(q).width>w.width+1)break;y=q,p++}if(!y||!s(w))return;let z=k===0&&!b&&/^\s/.test(l)&&w.width-e.measureText(y).width>B*.5?B:0,_=w.top-a+(w.height-(R+E))/2+R;e.fillText(y,w.left-r+z,_)})}var Jn;function Jc(e,t,n,r){let a=e.getTransform(),o=a.a,s=a.d,i=Math.max(0,Math.floor(t.x*o+a.e)),l=Math.max(0,Math.floor(t.y*s+a.f)),u=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o+a.e))-i,f=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s+a.f))-l;if(u<1||f<1)return;let h=Math.ceil(r*o*3);Jn??=document.createElement("canvas"),Jn.width=u+2*h,Jn.height=f+2*h;let b=Jn.getContext("2d");b&&(b.imageSmoothingEnabled=!1,b.drawImage(e.canvas,i,l,u,f,h,h,u,f),b.drawImage(Jn,h,h,1,f,0,h,h,f),b.drawImage(Jn,h+u-1,h,1,f,h+u,h,h,f),b.drawImage(Jn,0,h,u+2*h,1,0,0,u+2*h,h),b.drawImage(Jn,0,h+f-1,u+2*h,1,0,h+f,u+2*h,h),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(i,l,u,f),e.filter=`blur(${r*o}px)`,e.drawImage(Jn,i-h,l-h),e.restore())}function Qc(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function eu(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let E=new Path2D;return E.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),E}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[a,o=""]=r[1].split(/\s+round\s+/),s=(E,B)=>E.endsWith("%")?parseFloat(E)/100*B:parseFloat(E)||0,i=a.trim().split(/\s+/),l=s(i[0],t.h),u=s(i[1]??i[0],t.w),f=s(i[2]??i[0],t.h),h=s(i[3]??i[1]??i[0],t.w),b=Math.max(0,t.w-h-u),g=Math.max(0,t.h-l-f),R=new Path2D;return R.roundRect(t.x+h,t.y+l,b,g,Math.min(o?s(o.trim().split(/\s+/)[0],Math.min(b,g)):0,b/2,g/2)),R}var Ti=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Mo;function tu(e){if(Mo?.of===e)return Mo.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Mo={of:e,is:t},t}function Hn(e,t,n){let{origin:r,region:a,pinnedIn:o,skip:s,onStale:i,cacheKey:l=document.documentElement.className,found:u}=n,f=r.left,h=r.top,b=[],g=p=>!a||p.right>a.left&&p.left<a.right&&p.bottom>a.top&&p.top<a.bottom,R=tu(document.documentElement.lang),E=document.createRange(),B=(p,w,k=!1,y=getComputedStyle(p),z)=>{if(s?.(p)||y.display==="none"||y.visibility==="hidden")return;let _=w*Number(y.opacity);if(_<.01)return;if(!k&&p!==t&&(y.position==="fixed"||y.position==="sticky")){b.push({element:p,opacity:w}),u?.pinned.push(p);return}let q=()=>{let J=/flex|grid/.test(y.display),P=[];for(let Q of p.childNodes){if(!(Q instanceof Element)){P.push({node:Q,childStyle:null,layer:1,z:0});continue}let j=getComputedStyle(Q),F;if(j.position!=="fixed"&&j.position!=="sticky"&&j.display!=="contents"&&(F=Q.getBoundingClientRect(),Ti(F)||!g(F)))continue;let[D,V]=Qc(j,J);P.push({node:Q,childStyle:j,layer:D,z:V,rect:F})}P.sort((Q,j)=>Q.layer-j.layer||Q.z-j.z);for(let{node:Q,childStyle:j,rect:F}of P)j?B(Q,_,!1,j,F):Q.nodeType===Node.TEXT_NODE&&(e.globalAlpha=_,Zc(e,Q,y,f,h,R,g,E))};if(y.display==="contents"){q();return}let oe=z??p.getBoundingClientRect();if(Ti(oe)||!g(oe))return;if(u){if(k)u.touched=!0;else if(!u.loose){let J=p.style;u.loose=y.animationName!=="none"||y.backgroundImage!=="none"&&y.backgroundAttachment.includes("fixed")||!!J&&!!(J.transform||J.translate||J.rotate||J.scale)}}let de={x:oe.left-f,y:oe.top-h,w:oe.width,h:oe.height},Z=eu(y.clipPath,de);Z&&(e.save(),e.clip(Z));try{x(p,y,oe,de,_,q)}finally{Z&&e.restore()}},x=(p,w,k,y,z,_)=>{let q=Math.min(parseFloat(w.borderTopLeftRadius)||0,k.width/2,k.height/2),oe=/blur\(([\d.]+)px\)/.exec(w.backdropFilter);oe&&Jc(e,y,q,Number(oe[1])),e.globalAlpha=z;let de=w.backgroundClip!=="text";if(de&&Wr(w.backgroundColor)&&(e.beginPath(),e.roundRect(y.x,y.y,y.w,y.h,q),e.fillStyle=w.backgroundColor,e.fill()),de&&w.backgroundImage!=="none"){let P={...y};a&&(P.x=Math.max(y.x,a.left-f),P.y=Math.max(y.y,a.top-h),P.w=Math.min(y.x+y.w,a.right-f)-P.x,P.h=Math.min(y.y+y.h,a.bottom-h)-P.y);let Q=w.backgroundAttachment.includes("fixed")?{x:-f,y:-h,w:innerWidth,h:innerHeight}:y;e.save(),e.beginPath(),e.roundRect(y.x,y.y,y.w,y.h,q),e.clip(),jc(e,w,Q,P,i),e.restore()}let Z=parseFloat(w.borderTopWidth)||0;if(Z>0&&w.borderTopStyle!=="none"&&Wr(w.borderTopColor)&&(e.beginPath(),e.roundRect(y.x+Z/2,y.y+Z/2,y.w-Z,y.h-Z,Math.max(0,q-Z/2)),e.lineWidth=Z,e.strokeStyle=w.borderTopColor,e.setLineDash(w.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),p instanceof SVGSVGElement){qc(e,p,w.color,y,i,l);return}if(p instanceof HTMLCanvasElement){p.width&&p.height&&yr(p)&&e.drawImage(p,y.x,y.y,y.w,y.h);return}if(p instanceof HTMLImageElement){let P=p.currentSrc||p.src;if(!P)return;let Q=p.complete&&p.naturalWidth&&yr(p,P)?p:Ci(P);Ro(Q,i)&&yr(Q,P)&&yi(e,Q,Q.naturalWidth,Q.naturalHeight,y,q,w);return}if(p instanceof HTMLVideoElement){p.readyState>=2&&p.videoWidth&&yr(p,p.currentSrc)&&yi(e,p,p.videoWidth,p.videoHeight,y,q,w);return}let J=p!==t&&w.overflow!=="visible"&&p!==document.body&&p!==document.documentElement;J&&(e.save(),e.beginPath(),e.roundRect(y.x,y.y,y.w,y.h,q),e.clip()),_(),J&&e.restore()};B(t,1);for(let p=0;p<b.length;p++){if(o){let w=b[p].element.getBoundingClientRect();if(!(w.right>o.left&&w.left<o.right&&w.bottom>o.top&&w.top<o.bottom))continue}B(b[p].element,b[p].opacity,!0)}e.globalAlpha=1}function wa(e,t,n,r,a){Hn(e,t,{...a,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}function Nt(e,t,{omega:n,zeta:r},a){let o=e.x-t;if(r>.9995){let l=e.v+n*o,u=Math.exp(-n*a);e.x=t+(o+l*a)*u,e.v=(e.v-n*l*a)*u}else{let l=n*Math.sqrt(1-r*r),u=(e.v+r*n*o)/l,f=Math.exp(-r*n*a),h=Math.cos(l*a),b=Math.sin(l*a),g=(o*h+u*b)*f;e.x=t+g,e.v=f*l*(u*h-o*b)-r*n*g}let s=Math.max(1,Math.abs(t)),i=Math.abs(e.x-t)<5e-4*s&&Math.abs(e.v)<.005*s;return i&&(e.x=t,e.v=0),!i}var Ur={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ot={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Co={...Ur,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},nu={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Ai={...Ur,stack:3.5,hold:.5},Oh={...Co,stack:Ai.stack,hold:Ai.hold},mn={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},ln={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},wt={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Xn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Ao(e){return Xn.on?Math.min(Math.max(Xn.reach*e,Xn.reachMin),Math.max(Xn.reachMin,Xn.reachMax)):0}var In={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},To=new WeakSet;var Fi=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Li(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var ut=(e,t,n)=>e+(t-e)*n,$=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ln=(e,t,n)=>{let r=$((n-e)/(t-e));return r*r*(3-2*r)},Qn=(e,t,n)=>[ut(e[0],t[0],n),ut(e[1],t[1],n),ut(e[2],t[2],n)],Ni=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,ru=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function ir(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(ru(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var kr=120,Pi=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],au=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ou=`#version 300 es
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
`;function su(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(c,d)=>{let T=t.createShader(c);return T?(t.shaderSource(T,d),t.compileShader(T),T):null},r=n(t.VERTEX_SHADER,au),a=n(t.FRAGMENT_SHADER,ou),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){for(let c of[r,a])t.getShaderParameter(c,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(c));return null}t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i=()=>{let c=document.createElement("canvas");return{canvas:c,ctx:c.getContext("2d")}},l=c=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,c?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},u=c=>{let d=t.createTexture();return t.bindTexture(t.TEXTURE_2D,d),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),l(c),c&&t.generateMipmap(t.TEXTURE_2D),d},f=i(),h=(c,d,T,S)=>{let m=d.width,M=d.height;if(!c.tex||c.w!==m||c.h!==M?(c.tex&&t.deleteTexture(c.tex),c.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,c.tex),l(T),t.texStorage2D(t.TEXTURE_2D,T?Math.floor(Math.log2(Math.max(m,M)))+1:1,t.RGBA8,m,M),c.w=m,c.h=M,S=null):t.bindTexture(t.TEXTURE_2D,c.tex),S&&f.ctx){let A=Math.min(m,Math.max(f.canvas.width,S.w)),W=Math.min(M,Math.max(f.canvas.height,S.h));(f.canvas.width!==A||f.canvas.height!==W)&&(f.canvas.width=A,f.canvas.height=W),S={x:Math.min(S.x,m-A),y:Math.min(S.y,M-W),w:A,h:W};let O=f.ctx;O.globalCompositeOperation="copy",O.imageSmoothingEnabled=!1,O.drawImage(d,S.x,S.y,S.w,S.h,0,0,S.w,S.h),t.texSubImage2D(t.TEXTURE_2D,0,S.x,M-S.y-S.h,t.RGBA,t.UNSIGNED_BYTE,f.canvas)}else S=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,d);return T&&t.generateMipmap(t.TEXTURE_2D),S??null},b=i(),g=i();if(!b.ctx||!g.ctx)return null;let R=12,E=new Map,B=0,x=(c,d)=>{let T=i();return T.canvas.width=c,T.canvas.height=d,T},p=(c,d,T,S)=>{let m=`${c}x${d}|${T}x${S}`,M=E.get(m);if(!M){if(E.size>=R){let A="",W=1/0;for(let[K,L]of E)L.used<W&&([A,W]=[K,L.used]);let O=E.get(A);for(let K of O?[O.back,O.front]:[])K&&(K.canvas.width=K.canvas.height=0);E.delete(A)}E.set(m,M={back:x(c,d),front:null,used:0})}return T&&!M.front&&(M.front=x(T,S)),M.used=++B,M},w={most:2},k=(c,d)=>{let T=c.refraction;if(!T||c.blob?.material||$(T.blurMix??1)<1)return 0;let S=Math.max(0,T.blur??0)*Math.min(1,Math.max(.05,c.tune?.frostEdge??1))*d;return S>0?$(Math.floor(Math.log2(S*.8)-.5),0,w.most):0},y=new Map,z=i();if(!z.ctx)return null;let _=[],q=new Map,oe=.5,de=400,Z=2e3,J=!1,P=!1,Q={back:u(!0),front:u(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Q.front),t.activeTexture(t.TEXTURE0);let j=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(o,"uBack"),0),t.uniform1i(t.getUniformLocation(o,"uFront"),1),t.uniform1i(t.getUniformLocation(o,"uAround"),2);let F={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(o,"uFrostPic"),3);let D=t.getUniformLocation(o,"uFrostPass"),V=0,U={tex:null,fbo:null,w:0,h:0,broken:!1},Le=(c,d)=>{if(U.broken)return!1;if(U.tex&&U.w>=c&&U.h>=d)return!0;let T=Math.max(U.w,c),S=Math.max(U.h,d);return U.tex&&t.deleteTexture(U.tex),U.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,U.tex),l(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,T,S),U.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,U.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,U.tex,0),U.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),U.w=T,U.h=S,!U.broken},we=new Map,G=c=>(we.has(c)||we.set(c,t.getUniformLocation(o,c)),we.get(c)??null),H=[],he=[],xe=[],C=(c,d,T,S,m)=>{he.push(c),xe.push(T===void 0?1:S===void 0?2:m===void 0?3:4),H.push(d,T??0,S??0,m??0)},Me=new Map,Ee=()=>{for(let c=0;c<he.length;c++){let d=c*4,T=H[d],S=H[d+1],m=H[d+2],M=H[d+3],A=Me.get(he[c]);if(A&&A[0]===T&&A[1]===S&&A[2]===m&&A[3]===M)continue;A?[A[0],A[1],A[2],A[3]]=[T,S,m,M]:Me.set(he[c],A=[T,S,m,M]);let W=G(he[c]);xe[c]===1?t.uniform1f(W,T):xe[c]===2?t.uniform2f(W,T,S):xe[c]===3?t.uniform3f(W,T,S,m):t.uniform4f(W,T,S,m,M)}},Te=new WeakMap,tt=new Set,Ce=window.matchMedia("(prefers-reduced-motion: reduce)"),st=!1,pt=document.createElement("canvas");pt.width=pt.height=1;let v=pt.getContext("2d",{willReadFrequently:!0}),ce=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Ke=new Map,qt=c=>{if(!v)return[1,1,1,1];let d=ce.test(c)&&!/currentcolor/i.test(c),T=d?Ke.get(c):void 0;if(T)return[T[0],T[1],T[2],T[3]];let S=document.createElement("span");S.style.color=c,document.body.appendChild(S);let m=getComputedStyle(S).color;S.remove(),v.clearRect(0,0,1,1),v.fillStyle=m,v.fillRect(0,0,1,1);let[M,A,W,O]=v.getImageData(0,0,1,1).data;return d&&(Ke.size>400&&Ke.clear(),Ke.set(c,[M/255,A/255,W/255,O/255])),[M/255,A/255,W/255,O/255]},Fe={x:0,y:0,active:!1,moved:!1,mix:0},Oe={x:0,y:0,over:null,id:-1},He=new Map,Ve=!1,Mt=c=>c.canvas.parentElement,Kt=c=>!!c.blob&&Math.abs(Oe.x-(c.sx-c.bodyX+c.blob.x))<=c.blob.hx&&Math.abs(Oe.y-(c.sy+c.blob.y))<=c.blob.hy,Qe=(c,d)=>{if((Math.abs(Oe.x-d.sx)>d.hx||Math.abs(Oe.y-d.sy)>d.hy)&&!Kt(d))return!1;if(d.free)return!0;let T=Mt(c);return!!T&&Oe.over instanceof Node&&T.contains(Oe.over)&&!T.matches(':disabled, [data-disabled], [aria-disabled="true"]')},De=c=>{let d=Mt(c);for(let[T,S]of He){let m=Mt(T);if(T!==c&&!S.free&&T.visible&&d&&m&&m!==d&&d.contains(m)&&Qe(T,S))return!1}return!0},gt=(c,d,T)=>{let S=He.get(c);if(!S)return!1;let m=S.press||S.key,M=mn.on&&m?mn.press:0;if(T){let A=S.glow.x!==M;return S.glow.x=M,S.glow.v=0,A}return Nt(S.glow,M,m?{omega:2*Math.PI/Math.max(mn.rise,.01),zeta:$(1-mn.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(mn.fade,.01),zeta:1},d)},et=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ft=new Map,It=(c,d=!1)=>{if(d)return{...It(c),...nu};if(c<=0)return Ur;if(c>=1)return Co;let T={...Ur};for(let S of Object.keys(T))T[S]=ut(Ur[S],Co[S],c);return T},Bt=(c,d,T,S,m,M=!1,A=!1)=>{let W=Mt(c);if(!W)return null;let O=ft.get(c);O||ft.set(c,O={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let K=W.getBoundingClientRect();O.glow.x<.08&&(O.spread.x=O.spread.v=0),O.x=d===void 0?0:$(d-(K.left+K.width/2),-K.width/2,K.width/2),O.y=T===void 0?0:$(T-(K.top+K.height/2),-K.height/2,K.height/2),O.choice=!!S,O.halo=M,O.brief=A,O.height=(S??m??W).offsetHeight,O.small=S?0:1-Ln(2,2.4,(m??W).offsetWidth/Math.max(O.height,1));let L=It(O.small,O.brief);return O.level=Math.min(Math.max(O.glow.x,0)+(S?L.select:1),L.stack),O.hold=L.hold,Xe(),O},Re=(c,d,T)=>{let S=ft.get(c);if(!S)return!1;if(T){let K=S.glow.x!==0;return S.glow.x=S.glow.v=S.spread.x=S.spread.v=S.hold=0,K}let m=S.by!==-1||S.key||S.hold>0,M=S.hold>0;S.hold=Math.max(0,S.hold-d);let A=It(S.small,S.brief),W=Nt(S.glow,m?S.level:0,{omega:m?A.riseSpeed:A.fadeSpeed,zeta:1},d),O=Nt(S.spread,m||S.glow.x>.004?1:0,{omega:A.spreadSpeed,zeta:1},d);return M||W||O&&S.glow.x>.004},ht=c=>{let d=ft.get(c);if(!d||d.glow.x<=.004)return;let T=It(d.small,d.brief),S=Math.max(.5,c.grow??1),m=$(d.spread.x),M=d.choice?T.selectReach+T.selectSpread*m:T.reach+T.spread*m;return{x:d.x/S,y:d.y/S,r:d.height*M,amount:Math.max(0,d.glow.x)*T.amount,blob:1,halo:d.halo?{around:"body",amount:T.halo}:void 0}},Et=new Map,wn=c=>{let d=Et.get(c);return d||Et.set(c,d={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),d},_t=(c,d)=>{let T=c.getBoundingClientRect();return{x:T.left+T.width/2-d.x.x,y:T.top+T.height/2-d.y.x}},Rn=(c,d)=>{d.by=null,c.held=!1},xn=(c,d,T)=>{let S=Et.get(c);if(!S&&c.grow===void 0)return!1;let m=Mt(c);if(!m)return!1;let M=S??wn(c);M.by&&(c.pull!==!0||!wt.on)&&Rn(c,M);let A=1,W=1,O=!1;if(T)M.x.x=M.x.v=M.y.x=M.y.v=M.driftX=M.driftY=0;else if(M.by||M.x.x!==0||M.y.x!==0||M.x.v!==0||M.y.v!==0||M.driftX!==0||M.driftY!==0){let Pt=Math.max(m.offsetWidth,1),Ft=Math.max(m.offsetHeight,1),kt=Math.max(Pt,Ft),At=kt<=wt.smallUntil,Ue=0,X=0,I=M.by;if(I){let se=_t(m,M),_e=At?I.nowX-I.x-(se.x-I.cx):I.nowX-$(I.nowX,se.x-Pt/2,se.x+Pt/2),pe=At?I.nowY-I.y-(se.y-I.cy):I.nowY-$(I.nowY,se.y-Ft/2,se.y+Ft/2),ze=At?wt.smallReach+wt.smallReachPerPx*kt:Math.min(wt.reachMax,wt.reach+wt.reachPerPx*kt);Ue=Li(_e,ze,wt.resistance),X=Li(pe,ze,wt.resistance),d>0&&(M.driftX+=((se.x-I.lastX)/d-M.driftX)*Math.min(1,d*wt.driftIn),M.driftY+=((se.y-I.lastY)/d-M.driftY)*Math.min(1,d*wt.driftIn)),I.lastX=se.x,I.lastY=se.y}else M.driftX=Math.abs(M.driftX)<1?0:M.driftX*Math.exp(-d*wt.driftOut),M.driftY=Math.abs(M.driftY)<1?0:M.driftY*Math.exp(-d*wt.driftOut);let te=I?{omega:2*Math.PI/(wt.follow+wt.followPerPx*I.size),zeta:1}:{omega:2*Math.PI/wt.release,zeta:1-wt.releaseBounce},be=Nt(M.x,Ue,te,d),Ie=Nt(M.y,X,te,d),qe=At?wt.smallStretchMax:wt.stretchMax,ne=(se,_e,pe)=>Math.min(qe,wt.stretch*Math.abs(se.x)/_e+wt.stretchPerSpeed*Math.abs(se.v)+wt.stretchPerDrift*Math.abs(pe)),nt=ne(M.x,Pt,M.driftX),Ae=ne(M.y,Ft,M.driftY);A=(1+nt)/Math.sqrt(1+Ae),W=(1+Ae)/Math.sqrt(1+nt),O=!!I||be||Ie||M.driftX!==0||M.driftY!==0}let K=Math.abs(M.x.x)>.01||Math.abs(M.y.x)>.01,L=`${M.x.x.toFixed(3)}px`,ve=`${M.y.x.toFixed(3)}px`,fe=K?M.own?`calc(${M.own[0]} + ${L}) calc(${M.own[1]??"0px"} + ${ve})`:`${L} ${ve}`:"",ee=c.grow??1,$e=Math.abs(A-1)<1e-4&&Math.abs(W-1)<1e-4,yt=$e?ee===1?"":ee.toFixed(4):`${(ee*A).toFixed(5)} ${(ee*W).toFixed(5)}`;(fe!==M.moved||yt!==M.scaled)&&(O=!0),fe!==M.moved&&(m.style.translate=M.moved=fe),yt!==M.scaled&&(m.style.scale=M.scaled=yt);let ue=c.pulled??(c.pulled={x:0,y:0,sx:1,sy:1});return ue.x=K?M.x.x:0,ue.y=K?M.y.x:0,ue.sx=$e?1:A,ue.sy=$e?1:W,O},N=c=>{let d=Fe.x-c.screenX,T=Fe.y-c.screenY,S=Math.hypot(d,T),m=c.cursorLight?Fe.mix:0;return{aim:m>0&&S>.5?Math.round(Math.atan2(T,d)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:m}},ge=(c,d)=>{let T=mn.on&&d.pointerLight!==!1?$(c.glow.x):0;if(T<=0)return null;let S=.2126*d.surface[0]+.7152*d.surface[1]+.0722*d.surface[2],m=c.onBlob&&c.blob?Math.max(c.blob.hx,c.blob.hy):Math.max(d.hx,d.hy),M=$(mn.size*2*m,mn.sizeMin,Math.max(mn.sizeMin,mn.sizeMax));return[c.x,c.y,M,T*$(ut(mn.strengthDark,mn.strength,Ln(.25,.6,S)))]},re=4,Be=Array.from({length:re},(c,d)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(T=>`${T}[${d}]`)),Ne=Array.from({length:re},(c,d)=>`uNearPair[${d}]`),Ye=Be[0].length*4+2,ie=c=>c.refraction?c.strength*Math.max(0,c.tune?.mirror??1)*$((1-c.refraction.frost)/.4):0,me=c=>{let d=c.reflection?$(c.reflection.height*ot.reach,ot.reachMin,Math.max(ot.reachMin,ot.reachMax)):0;return{deep:Math.max(.01,ot.depth)*Math.max(1,Math.min(c.hx,c.hy,d||1/0)),reach:ie(c)>0&&c.reflection?d:0,soft:Math.max(0,ot.soft)*d}},le=new Map,it=new Set,Rt=!1,yn=(c,d)=>{let T=Mt(c);if(!T||!d||d.width<2||d.height<2)return null;let S=d.scale&&d.scale>0?d.scale:1,m=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)),M=d.refraction?(d.band??0)*d.unit:0;return{v:c,m:d,host:T,g:S,sx:d.screenX,sy:d.screenY,x:d.screenX+d.bodyX*S,y:d.screenY,hx:Math.max(d.hx,.5*d.unit)*S,hy:Math.max(d.hy,.5*d.unit)*S,r:m*S,fr:Math.min(Math.max(m,M),Math.max(0,Math.min(d.hx,d.hy)-.5))*S,rest:kr*d.unit*S,du:d.unit*S}},an=(c,d,T,S,m)=>{let M=1/c.du,A=d.m,W=A.refraction,O=A.border?Math.max(0,A.borderWidth??1):0,K=A.border??A.color;m.push((d.x-c.sx)*M,(d.y-c.sy)*M,d.hx*M,d.hy*M),m.push(d.r*M,d.fr*M,Math.max(T*M,.001),Math.max(A.bevel,2)*d.du*M),m.push(A.color[0],A.color[1],A.color[2],W?$(W.frost):0),m.push(K[0],K[1],K[2],O>0?$(A.borderAlpha??1):0),m.push((W?.refract??0)*d.du*M,W?1:0,O*d.g*M,N(A).aim),m.push(A.shadow*A.strength,A.shadowSoftness*d.du*M,A.shadowOffset*d.du*M,d.du*M);let L=me(A),ve=ie(c.m);m.push(L.deep*d.g*M,L.reach*d.g*M,L.soft*d.g*M,ve>0?ie(A)/ve:0);let fe=A.glow??ht(d.v);fe?m.push((d.sx+fe.x*d.g-c.sx)*M,(d.sy+fe.y*d.g-c.sy)*M,fe.r*d.g*M,Math.max(0,fe.amount)):m.push(0,0,1,0);let ee=He.get(d.v),$e=ee?ge(ee,A):null;$e?m.push((d.sx+$e[0]*d.g-c.sx)*M,(d.sy+$e[1]*d.g-c.sy)*M,$e[2]*d.g*M,$e[3]):m.push(0,0,1,0),m.push(c.host.compareDocumentPosition(d.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,S)},ke=c=>{let d=[],T=new Set;for(let A of tt){if(A.button!==!0||!A.visible)continue;T.add(A);let W=c.get(A);W===void 0&&c.set(A,W=A.lens(!1));let O=yn(A,W);O&&d.push(O)}it=T;let S=new Set,m=new Set,M=new Set;for(let A of d){let W=[];for(let fe of d){if(fe===A||A.host.contains(fe.host)||fe.host.contains(A.host))continue;let ee=Ao(Math.min(A.rest,fe.rest));if(ee<=0)continue;let $e=Math.max(Math.abs(fe.x-A.x)-A.hx-fe.hx,Math.abs(fe.y-A.y)-A.hy-fe.hy),yt=ee*(1-Ln(.5,1,$e/ee));yt>.05&&W.push({b:fe,gap:$e,k:yt,join:(1-Ln(ee/4,ee/2,$e))*$(Xn.light)})}W.sort((fe,ee)=>fe.gap-ee.gap);let O=[],K=[];for(let{b:fe,k:ee,join:$e}of W.slice(0,re))an(A,fe,ee,$e,O),K.push(fe.host);let L=le.get(A.v);((L?.length??0)!==O.length||O.some((fe,ee)=>fe!==L[ee]))&&S.add(A.v),O.length?(le.set(A.v,O),M.add(A.v)):le.delete(A.v);let ve=A.v.near??[];(ve.length!==K.length||K.some(fe=>!ve.includes(fe)))&&(A.v.near=K.length?K:void 0,m.add(A.v))}for(let A of[...le.keys()])M.has(A)||(le.delete(A),S.add(A));return{changed:S,regrouped:m}},Ot={grain:32,most:.85},xt=(c,d,T,S,m,M)=>{let A=d.refraction;if(!A?.part||M||(A.blur??0)>0||(A.radial??0)>0||A.bezel&&A.bezel.depth>0||A.magnify<=-1||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length||c.button===!0&&Xn.on&&le.get(c)?.length)return null;let W=d.unit,O=A.magnify>=0?1:1/(1+A.magnify),K=Math.max(d.hx,W/2)+2,L=Math.max(d.hy,W/2)+2,ve=Math.abs(A.refract)*(1+.35*Math.abs(A.dispersion))*W,fe=Math.max(A.blurCenter,A.blurEdge)+Math.log2(Math.max(W*T/2.27,.001)),ee=2**(Math.ceil(Math.max(fe,0))+2)+4,$e=(kt,At,Ue)=>{let X=Math.max(0,Math.floor($(kt*T,0,Ue)-ee)),I=Math.min(Ue,Math.ceil($(At*T,0,Ue)+ee)),te=Math.min(Ue,Math.ceil((I-X)/Ot.grain)*Ot.grain);return[Math.max(0,Math.min(X,Ue-te)),te]},[yt,ue]=$e(d.cx+Math.min(0,O*(d.bodyX-K))-ve,d.cx+Math.max(0,O*(d.bodyX+K))+ve,S),[Pt,Ft]=$e(d.cy-O*L-ve,d.cy+O*L+ve,m);return ue*Ft<Ot.most*S*m?{x:yt,y:Pt,w:ue,h:Ft}:null},bt=(c,d)=>!c||!!d&&c.x<=d.x&&c.y<=d.y&&c.x+c.w>=d.x+d.w&&c.y+c.h>=d.y+d.h,zt={pad:3,most:.85},Tt=(c,d,T,S,m,M)=>{if(m||M||c.blob||c.droplet&&c.droplet.r>0||c.droplets?.length)return null;let A=c.unit,W=Math.max(c.hx/A,.5),O=Math.max(c.hy/A,.5),K=W,L=O,ve=O;if(c.shadow*c.strength>0){let kt=c.shadowSoftness,At=c.shadowOffset;if(!(kt>0)||!Number.isFinite(At))return null;K=W+1.5*kt,L=O+Math.max(0,kt-At,1.5*kt-1.6*At),ve=O+Math.max(0,kt+At,1.5*kt+1.6*At)}let fe=A*d,ee=(c.cx+c.bodyX)/A,$e=c.cy/A,yt=Math.max(0,Math.floor((ee-K)*fe)-zt.pad),ue=Math.min(T,Math.ceil((ee+K)*fe)+zt.pad),Pt=Math.max(0,Math.floor(($e-L)*fe)-zt.pad),Ft=Math.min(S,Math.ceil(($e+ve)*fe)+zt.pad);return ue>yt&&Ft>Pt&&(ue-yt)*(Ft-Pt)<zt.most*T*S?{x:yt,y:Pt,w:ue-yt,h:Ft-Pt}:null},Gt=(c,d,T,S)=>{let m=S!==void 0?S:c.lens(d),M=Te.get(c);if(M||Te.set(c,M={sent:[],box:""}),!m||m.width<2||m.height<2){c.ctx.clearRect(0,0,c.canvas.width,c.canvas.height),M.sent.length=0;return}let A=`${m.left}|${m.top}|${m.width}|${m.height}`;if(A!==M.box){M.box=A;let Y=c.canvas.style;Y.left=`${m.left}px`,Y.top=`${m.top}px`,Y.width=`${m.width}px`,Y.height=`${m.height}px`}let W=Math.min(window.devicePixelRatio||1,2),O=Math.max(2,Math.round(m.width*W)),K=Math.max(2,Math.round(m.height*W));(c.canvas.width!==O||c.canvas.height!==K)&&(c.canvas.width=O,c.canvas.height=K,M.sent.length=0);let L=m.unit,ve=m.refraction,fe=!0,ee,$e,yt=!!ve&&ve.paint.length>1,ue=k(m,W),Pt=ve?.part?xt(c,m,W,O,K,ue):null;if(ve){ee=y.get(c),ee||y.set(c,ee={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let Y=performance.now(),mt=ee.w===O&&ee.h===K&&ee.skip===ue,at=bt(ee.held,Pt);if(fe=!T&&mt&&at&&Y-ee.at<j,!fe){let rt=ue?Math.max(2,Math.ceil(O/2**ue)):O,En=ue?Math.max(2,Math.ceil(K/2**ue)):K,$t=p(rt,En,yt?O:0,yt?K:0);$t.back.ctx.setTransform(1,0,0,1,0,0),$t.back.ctx.clearRect(0,0,rt,En),ue?$t.back.ctx.setTransform(rt/m.width,0,0,En/m.height,0,0):$t.back.ctx.setTransform(W,0,0,W,0,0),yt&&$t.front&&($t.front.ctx.setTransform(1,0,0,1,0,0),$t.front.ctx.clearRect(0,0,O,K),$t.front.ctx.setTransform(W,0,0,W,0,0)),fe=ve.paint($t.back.ctx,($t.front??g).ctx)===!1&&mt&&at,fe||($e=$t,ee.w=O,ee.h=K,ee.skip=ue,ee.at=Y)}}H.length=he.length=xe.length=0;let Ft=ve?$((1-ve.frost)/.4):0,kt=m.strength*Math.max(0,m.tune?.mirror??1)*Ft,At=kt>.001?m.reflection:void 0;if(d&&m.reflection&&!At){let Y=q.get(c);Y&&(Y.due=!0)}let Ue;if(At){let Y=q.get(c);Y||q.set(c,Y={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let mt=Y,at=$(At.height*ot.reach,ot.reachMin,Math.max(ot.reachMin,ot.reachMax)),rt=Math.max(2,Math.ceil((m.width+2*at)*oe)),En=Math.max(2,Math.ceil((m.height+2*at)*oe)),$t=performance.now();if((d||At.live&&T||Y.w!==rt||Y.h!==En||Y.reach!==at)&&(Y.due=!0),Y.due&&Y.w&&J&&!At.live&&$t-Y.at<Z)Y.busy=!0;else if(Y.due&&Y.w&&$t-Y.at<de)Y.timer||(Y.timer=window.setTimeout(()=>{mt.timer=0,q.get(c)===mt&&(c.repaint=!0,Xe())},de-($t-Y.at)));else if(Y.due){Y.due=!1,(z.canvas.width!==rt||z.canvas.height!==En)&&(z.canvas.width=rt,z.canvas.height=En);let hn=z.ctx;hn.setTransform(1,0,0,1,0,0),hn.clearRect(0,0,rt,En),hn.setTransform(oe,0,0,oe,at*oe,at*oe),At.paint(hn,at),Ue=Y,Y.w=rt,Y.h=En,Y.at=$t,Y.left=m.left,Y.top=m.top,Y.reach=at,_.push(Y),fe=!1}C("uAroundBox",(Y.left-m.left-Y.reach)/L,(Y.top-m.top-Y.reach)/L,Y.w/oe/L,Y.h/oe/L),C("uAroundScale",oe*L),C("uReach",at/L)}else C("uAroundBox",0,0,1,1),C("uAroundScale",1),C("uReach",0);C("uTextured",ve?1:0),C("uRefract",ve?.refract??0),C("uMag",ve?.magnify??0),C("uDisp",ve?.dispersion??0),C("uBlurCenter",ve?.blurCenter??0),C("uBlurEdge",ve?.blurEdge??0),C("uBlurShift",Math.log2(Math.max(L*W/2.27,.001))),C("uFrost",ve?.frost??0),C("uBackSkip",ue),C("uFrostBlur",Math.max(0,ve?.blur??0)/L),C("uFrostMix",$(ve?.blurMix??1));let X=Math.max(0,ve?.radial??0);C("uRadial",X*window.innerWidth/L,X*window.innerHeight/L);let I=ve?.bezel&&ve.bezel.depth>0?ve.bezel:void 0;C("uBezel",I?I.depth/L:0,I?I.bend/L:0,I?$(I.zoom??1,.25,8):1,I?Math.max(0,I.split??0):0),C("uBezelShine",I?$(I.shine??0):0),C("uCssPx",1/L),C("uSize",O,K),C("uUnit",L*W),C("uDevicePx",1/(L*W)),C("uCenter",m.cx/L,m.cy/L),C("uHalf",Math.max(m.hx/L,.5),Math.max(m.hy/L,.5));let te=Math.max(0,Math.min(m.radius,m.hx-.5,m.hy-.5)/L);C("uRadius",te);let be=ve?I?I.depth/L:m.band??0:0;C("uBand",be);let Ie=Y=>Math.min(Math.max(Y,be),Math.max(0,(Math.min(m.hx,m.hy)-.5)/L));C("uFieldRadius",Ie(te));let[qe,ne,nt,Ae]=m.corners?m.corners.map(Y=>Math.max(0,Math.min(Y,m.hx-.5,m.hy-.5)/L)):[te,te,te,te];C("uCorners",qe,ne,nt,Ae),C("uFieldCorners",Ie(qe),Ie(ne),Ie(nt),Ie(Ae)),C("uBodyX",m.bodyX/L),C("uDrop",(m.droplet?.x??0)/L,(m.droplet?.r??0)/L,(m.droplet?.k??0)/L);let se=m.droplets,_e=se?Math.min(Pi.length,se.length):0;C("uDropCount",_e);for(let Y=0;Y<_e;Y++)C(Pi[Y],se[Y].x/L,se[Y].y/L,se[Y].r/L,se[Y].k/L);let pe=m.blob;C("uBlob",(pe?.x??0)/L,(pe?.y??0)/L,(pe?.hx??0)/L,(pe?.hy??0)/L),C("uBlobShape",(pe?.r??0)/L,(pe?.k??0)/L),C("uBlobNeck",(pe?.neck?.x??0)/L,(pe?.neck?.w??0)/L),C("uBlobFade",pe?.fade?.amount??0,pe?.fade?.reach??.5);let ze=pe?.material;C("uBlobMat",$(ze?.frost??0),Math.max(0,ze?.blur??0)/L,Math.max(.05,ze?.bendCurve??1.6),.35*Math.max(.05,ze?.bendDepth??1)),C("uBlobLine",Math.max(0,ze?.borderWidth??0)/L,$(ze?.borderAlpha??0),ze?1:0,$(ze?.borderShade??1));let Ze=ze?.color??m.color;C("uBlobLook",Ze[0],Ze[1],Ze[2],Math.max(0,ze?.saturation??m.tune?.saturation??1)),C("uBevel",Math.max(m.bevel,2));let Ge=m.tune??{};C("uRim",.55*m.strength*(Ge.rim??1)),C("uCaustic",.08*m.strength*(Ge.caustic??1)),C("uInner",.1*m.strength*(Ge.inner??1)),C("uTopRefl",.3*m.strength*(Ge.reflection??1)),C("uTopBase",.02*m.strength*(Ge.reflection??1)),C("uRimWidth",Math.max(.05,Ge.rimWidth??1)),C("uFresnel",.02*(Ge.fresnel??1));let je=m.reflection?$(m.reflection.height*ot.reach,ot.reachMin,Math.max(ot.reachMin,ot.reachMax)):0,dn=Math.max(.01,ot.depth)*Math.max(1,Math.min(m.hx,m.hy,je||1/0))/L;C("uMirror",$(ot.line)*kt,ot.band*kt,dn,$(ot.dim)),C("uSoft",Math.max(0,ot.soft)*je/L);let fn=Math.max(ot.near+ot.mid+ot.far,.001);C("uSeen",ot.near/fn,ot.mid/fn,ot.far/fn,Math.max(0,ot.gain)),C("uBounce",Math.max(0,ot.bounce),$(ot.tint)*Ft),C("uFall",Math.max(.05,ot.fall)),C("uUnder",Math.max(0,ot.under),Math.max(ot.under+.001,ot.underFull)),C("uBendCurve",Math.max(.05,Ge.bendCurve??1.6)),C("uEdgeBand",.35*Math.max(.05,Ge.bendDepth??1)),C("uSaturation",Math.max(0,Ge.saturation??1)),C("uFrostEdge",Math.max(.05,Ge.frostEdge??1)),C("uShadow",m.shadow*m.strength),C("uShadowSoft",m.shadowSoftness),C("uShadowOffset",m.shadowOffset),C("uShadowFlush",m.shadowFlush?1:0),C("uSurface",...m.surface),C("uColor",...m.color),C("uEdgeClear",m.edgeClear),C("uBorder",...m.border??m.color);let kn=m.outline&&m.outline.alpha>0?Math.max(0,m.outline.width):0;C("uBorderWidth",m.border?(Math.max(0,m.borderWidth??1)+kn)/L:0),C("uOutline",...m.outline?.color??m.color,kn?$(m.outline.alpha):0),C("uOutlineWidth",kn/L),C("uBorderAlpha",$(m.borderAlpha??1));let{aim:Nn,mix:$n}=N(m);C("uLightDir",Math.cos(Nn),Math.sin(Nn)),C("uLightMix",$n);let jt=m.glow??ht(c);C("uGlow",(jt?.x??0)/L,(jt?.y??0)/L,(jt?.r??0)/L,Math.max(0,jt?.amount??0)),C("uGlowHalo",jt?.halo?jt.halo.around==="blob"&&pe?2:1:0,$(jt?.halo?.amount??0)),C("uGlowBlob",$(jt?.blob??1));let Je=He.get(c),Sn=m.lightOf&&m.lightOf!==c?He.get(m.lightOf):void 0;if(Sn)Je={...Sn,x:Sn.x+Sn.sx-Sn.bodyX-m.screenX,y:Sn.y+Sn.sy-m.screenY};else if(mn.on&&m.pointerLight!==!1){if(!Je){let mt=Mt(c);Je={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!mt&&getComputedStyle(mt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},He.set(c,Je)}Je.sx=m.screenX+m.bodyX,Je.sy=m.screenY,Je.hx=m.hx,Je.hy=m.hy,Je.bodyX=m.bodyX,Je.blob=pe?{x:pe.x,y:pe.y,hx:pe.hx,hy:pe.hy}:null;let Y=Je.press||Oe.id!==-1&&Qe(c,Je)&&De(c);Y!==Je.press&&(Ve=!0,Y&&(Je.x=Oe.x-m.screenX,Je.y=Oe.y-m.screenY,Je.onBlob=Kt(Je)&&(Math.abs(Oe.x-Je.sx)>Je.hx||Math.abs(Oe.y-Je.sy)>Je.hy))),Je.press=Y}let Mn=Je?ge(Je,m):null;Mn?C("uLight",Mn[0]/L,Mn[1]/L,Mn[2]/L,Mn[3]):C("uLight",0,0,1,0);let Cn=c.button===!0&&Xn.on?le.get(c):void 0,sn=Cn?Math.min(re,Cn.length/Ye):0;C("uNearCount",sn),sn&&C("uNearFade",Math.max(.01,Xn.lightFade));for(let Y=0;Y<sn;Y++){let mt=Be[Y];for(let at=0;at<mt.length;at++){let rt=Y*Ye+at*4;C(mt[at],Cn[rt],Cn[rt+1],Cn[rt+2],Cn[rt+3])}C(Ne[Y],Cn[Y*Ye+Ye-2],Cn[Y*Ye+Ye-1])}if(fe&&M.sent.length===H.length&&H.every((Y,mt)=>Y===M.sent[mt]))return;M.sent=H.slice(),(e.width<O||e.height<K)&&(e.width=Math.max(e.width,O),e.height=Math.max(e.height,K)),t.viewport(0,0,O,K),t.activeTexture(t.TEXTURE0),ee&&$e?ee.held=h(ee.back,$e.back.canvas,!0,Pt):t.bindTexture(t.TEXTURE_2D,ee?.back.tex??Q.back),t.activeTexture(t.TEXTURE1),ee&&$e?.front&&yt?h(ee.front,$e.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,yt&&ee?.front.tex||Q.front),t.activeTexture(t.TEXTURE2),Ue?h(Ue.pic,z.canvas,!0):t.bindTexture(t.TEXTURE_2D,At&&q.get(c)?.pic.tex||Q.back),Ee();let Wt=ve&&!pe?.material?Math.max(0,ve.blur??0)*Math.min(1,Math.max(.05,Ge.frostEdge??1))*W:0,Lt=Wt>=F.sigma&&4*m.hx*m.hy*W*W>=F.area?Math.min(F.most,Math.floor(Wt/F.texel)):0,lt=Lt>=2?Math.ceil(O/Lt)+1:0,An=Lt>=2?Math.ceil(K/Lt)+1:0;if(Lt>=2&&Le(lt,An)){let Y=1/(Lt*U.w),mt=1/(Lt*U.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Q.front),t.bindFramebuffer(t.FRAMEBUFFER,U.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,lt,An),t.uniform4f(D,1,Lt,Y,mt),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,O,K),t.bindTexture(t.TEXTURE_2D,U.tex),t.uniform4f(D,2,Lt,Y,mt),V=2}else V&&(t.uniform4f(D,0,1,0,0),V=0);let vt=Tt(m,W,O,K,sn,!!jt?.halo);vt&&(t.enable(t.SCISSOR_TEST),t.scissor(vt.x,K-vt.y-vt.h,vt.w,vt.h)),t.drawArrays(t.TRIANGLES,0,3),c.ctx.clearRect(0,0,O,K),vt?(t.disable(t.SCISSOR_TEST),c.ctx.drawImage(e,vt.x,e.height-K+vt.y,vt.w,vt.h,vt.x,vt.y,vt.w,vt.h)):c.ctx.drawImage(e,0,e.height-K,O,K,0,0,O,K),c.drawn?.()},un=new Set,on=c=>{let d=!1;for(let T of[...un])T(c)?d=!0:un.delete(T);return d},Yt=!1,Tn=0,Jt=c=>{let d=Tn?Math.min((c-Tn)/1e3,.03333333333333333):.016666666666666666;Tn=c,Yt=on(d),Yt?requestAnimationFrame(Jt):Tn=0},Pn=()=>{Yt||!un.size||(Yt=!0,requestAnimationFrame(Jt))},Qt=0,en=0,On=c=>{if(Qt=0,st)return;let d=en?Math.min((c-en)/1e3,1/30):1/60;en=c;let T=Ce.matches,S=Fe.active&&!T?1:0,m=Fe.mix;Fe.mix+=(S-Fe.mix)*Math.min(1,d*6),Math.abs(Fe.mix-S)<.002&&(Fe.mix=S);let M=Fe.moved||Fe.mix!==m;Fe.moved=!1;let A=Fe.mix!==S;J=P||A,on(d)&&(A=J=!0);let W=Xn.on;if(!W&&le.size){for(let L of le.keys())L.near=void 0,L.dirty=!0;le.clear()}let O=[],K=Rt;Rt=!1;for(let L of tt){let ve=L.step(d,T),fe=xn(L,d,T),ee=ve||fe,$e=gt(L,d,T),yt=Re(L,d,T),ue=$e||yt;(ee||ue)&&(A=J=!0);let Pt=W&&L.button===!0;if(Pt&&L.visible!==it.has(L)&&(K=!0),!L.visible)continue;let Ft=L.repaint===!0;if(ee||ue||L.dirty||Ft||M){let kt=L.dirty;L.dirty=!1,L.repaint=!1,Pt?O.push({v:L,refresh:kt,repaint:ee||kt||Ft}):Gt(L,kt,ee||kt||Ft)}}if(W&&(O.length||K)){let L=new Map;for(let ee of O)L.set(ee.v,ee.v.lens(ee.refresh));let{changed:ve,regrouped:fe}=ke(L);for(let ee of O)Gt(ee.v,ee.refresh,ee.repaint||fe.has(ee.v),L.get(ee.v));for(let ee of ve)ee.visible&&!O.some($e=>$e.v===ee)&&Gt(ee,!1,fe.has(ee),L.get(ee))}if(Ve&&(A=!0),Ve=!1,A)for(let L of _)L.busy=!0;if(_.length=0,P=A,A)Xe();else{Qt||(en=0);let L=!1;for(let[ve,fe]of q)fe.busy&&(fe.busy=!1,fe.due=!0,fe.at=0,ve.repaint=!0,L=!0);L&&Xe()}},Xe=()=>{!Qt&&!st&&(Qt=requestAnimationFrame(On))},Ct=()=>{for(let c of tt)c.dirty=!0;Xe()};window.addEventListener("pointermove",c=>{c.pointerType==="mouse"&&(Fe.x=c.clientX,Fe.y=c.clientY,Fe.active=!0,Fe.moved=!0,Xe())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Fe.active=!1,Fe.moved=!0,Xe()}),window.addEventListener("pointerdown",c=>{if(!wt.on||c.button!==0||Ce.matches||!(c.target instanceof Node)||To.has(c))return;let d=null,T=null;for(let M of tt){let A=Mt(M);if(!(M.pull!==!0||!A||!A.contains(c.target)||A.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Et.get(M)?.by)return;(!T||T.contains(A))&&(d=M,T=A)}}if(!d||!T)return;let S=wn(d);if(!S.moved){let M=getComputedStyle(T).translate;S.own=!M||M==="none"?null:M.split(" ")}let m=_t(T,S);S.by={id:c.pointerId,x:c.clientX,y:c.clientY,nowX:c.clientX,nowY:c.clientY,cx:m.x,cy:m.y,lastX:m.x,lastY:m.y,size:Math.max(T.offsetWidth,T.offsetHeight)},S.driftX=S.driftY=0,d.held=!0,Xe()},{passive:!0,capture:!0}),window.addEventListener("pointermove",c=>{for(let d of Et.values())d.by?.id===c.pointerId&&(d.by.nowX=c.clientX,d.by.nowY=c.clientY,Xe())},{passive:!0,capture:!0});let Yn=c=>{for(let[d,T]of Et)T.by?.id===c.pointerId&&(Rn(d,T),Xe())};window.addEventListener("pointerup",Yn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Yn,{passive:!0,capture:!0});let Fn=()=>{Fe.moved=!0,Xe()};window.addEventListener("pointermove",c=>{!mn.on||c.pointerId!==Oe.id||(Oe.x=c.clientX,Oe.y=c.clientY,Oe.over=c.target,Fn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",c=>{!mn.on||c.button!==0||To.has(c)||(Oe.x=c.clientX,Oe.y=c.clientY,Oe.over=c.target,Oe.id=c.pointerId,Fn())},{passive:!0,capture:!0});let jn=c=>{if(c.pointerId===Oe.id){Oe.id=-1;for(let d of He.values())d.press=!1;Fn()}};window.addEventListener("pointerup",jn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",jn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",c=>{if(c.button!==0||To.has(c)||!(c.target instanceof Node))return;let d=c.target instanceof Element?c.target.closest(et):null,T=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,S=null,m=null;for(let A of tt){let W=Mt(A);!W||W.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(A.button===!0?!(A.pressArea??W).contains(c.target):!T||A.choices===!1||!A.visible||!W.contains(T))||(!m||m.contains(W))&&(S=A,m=W)}let M=S&&Bt(S,c.clientX,c.clientY,S.button===!0?void 0:T??void 0);M&&(M.by=c.pointerId)},{passive:!0,capture:!0});let Gn=c=>{for(let d of ft.values())d.by===c.pointerId&&(d.by=-1,Xe())};window.addEventListener("pointerup",Gn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Gn,{passive:!0,capture:!0});let Wn=c=>{if(c.key!==" "&&c.key!=="Enter")return;let d=c.type==="keydown";if(d&&c.repeat)return;if(!d){for(let W of ft.values())W.key=!1;return Xe()}let T=document.activeElement;if(!T)return;let S=T.closest(et),m=S&&!S.matches('[data-disabled], [aria-disabled="true"]')?S:null,M=null,A=null;for(let W of tt){let O=Mt(W);if(!(!O||O.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(W.button===!0){if(!T.contains(W.canvas))continue;let K=Bt(W);K&&(K.key=!0)}else m&&W.choices!==!1&&W.visible&&O.contains(m)&&(!A||A.contains(O))&&(M=W,A=O)}if(M&&m){let W=m.getBoundingClientRect(),O=Bt(M,W.left+W.width/2,W.top+W.height/2,m);O&&(O.key=!0)}Xe()};window.addEventListener("keydown",Wn,!0),window.addEventListener("keyup",Wn,!0),window.addEventListener("focusout",()=>{for(let c of ft.values())c.key=!1;Xe()},!0);let Zn=c=>{if(c.key!==" "&&c.key!=="Enter")return;let d=c.type==="keydown";if(d&&(!mn.on||c.repeat))return;let T=document.activeElement;for(let[S,m]of He){let M=d&&!m.free&&!!T&&T.contains(S.canvas);M&&!m.key&&!m.press&&(m.x=m.bodyX,m.y=0),m.key=M}Xe()};return window.addEventListener("keydown",Zn,!0),window.addEventListener("keyup",Zn,!0),window.addEventListener("focusout",()=>{for(let c of He.values())c.key=!1;Xe()},!0),new MutationObserver(Ct).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Ct).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Ct),window.addEventListener("resize",Ct,{passive:!0}),e.addEventListener("webglcontextlost",()=>{st=!0;for(let c of tt)c.lost(),c.ctx.clearRect(0,0,c.canvas.width,c.canvas.height);for(let[c,d]of Et){let T=Mt(c);c.held=!1,T&&d.moved&&(T.style.translate=""),T&&d.scaled&&(T.style.scale="")}Et.clear(),Pn(),xa=void 0}),{add:c=>{tt.add(c),Rt=!0,Xe()},remove:c=>{tt.delete(c),He.delete(c),ft.delete(c),c.button===!0&&(Rt=!0,Xe()),le.delete(c),it.delete(c),c.near=void 0;let d=Et.get(c);if(d){Et.delete(c),c.held=!1;let m=Mt(c);m&&d.moved&&(m.style.translate=""),m&&d.scaled&&(m.style.scale="")}let T=q.get(c);T&&(q.delete(c),clearTimeout(T.timer),t.deleteTexture(T.pic.tex));let S=y.get(c);S&&(y.delete(c),t.deleteTexture(S.back.tex),t.deleteTexture(S.front.tex))},wake:Xe,light:(c,d)=>{c.button===!0||d?.press?Bt(c,void 0,void 0,void 0,d?.on,d?.press===!0&&c.button!==!0,d?.brief):Bt(c,void 0,void 0,d?.on??Mt(c)??void 0,void 0,!1,d?.brief)},lit:c=>(ft.get(c)?.glow.x??0)>.004||(He.get(c)?.glow.x??0)>.004,drive:c=>(un.add(c),st?Pn():Xe(),()=>void un.delete(c)),resolveColor:qt}}var xa;function er(){return typeof window>"u"?null:(xa===void 0&&(xa=su()),xa)}var tn=require("react/jsx-runtime"),Bi=1.08,iu=1.04,zi=.08,lu=6,cu=.25,Di=new WeakMap;var Ii=.16,_i=.15,ya={x:24,y:20},Hr={amount:.5,in:30,out:5,even:4,back:12},ka={after:120,apart:50},Oi=0,Gi=0;function uu(e,t){let n=()=>{let r=Math.max(Oi,Gi+ka.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));Oi=performance.now()+ka.apart,e(0),t()};e(window.setTimeout(n,ka.after))}var Lo=24,Po=128,du=`
${Fi}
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
`;function Fo(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((a,o)=>Fo(a,t[o]));if(!(0,Ut.isValidElement)(e)||!(0,Ut.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let a of new Set([...Object.keys(n),...Object.keys(r)])){let o=n[a],s=r[a];if(a==="children"){if(!Fo(o,s))return!1}else if((a==="icon"||(o===null||typeof o!="object")&&typeof o!="function"||(s===null||typeof s!="object")&&typeof s!="function")&&!Object.is(o,s)&&!(typeof o=="function"&&typeof s=="function"))return!1}return!0}function Xr({children:e}){let[t,n]=(0,Ut.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!Fo(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,tn.jsx)(tn.Fragment,{children:e.map((a,o)=>(0,tn.jsx)(Xr,{children:a},o))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,tn.jsx)(tn.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let a=String(e);return(0,tn.jsxs)(tn.Fragment,{children:[(0,tn.jsx)("span",{"aria-hidden":!0,children:Array.from(a,(o,s)=>(0,tn.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":s},children:o},s))},t.turn),(0,tn.jsx)("span",{className:"sr-only",children:a})]})}return(0,tn.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function No(){return(0,tn.jsx)("style",{href:"liquid-glass",precedence:"default",children:du})}function Sa({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:a,live:o=!1,slack:s=0,except:i,trigger:l,disabled:u=!1,swell:f=!0,pulse:h,pulseHold:b,pull:g=!0,restHeight:R,optics:E}){let B=(0,Ut.useRef)(null),x=(0,Ut.useRef)(t);x.current=t;let p=Math.max(0,typeof s=="number"?s:s.x??0),w=Math.max(0,typeof s=="number"?s:s.y??0),k=typeof s=="object"&&!!s.fixedWidth,y=(0,Ut.useRef)({tint:n,blur:r,optics:E,restHeight:R});y.current={tint:n,blur:r,optics:E,restHeight:R};let z=(0,Ut.useRef)(null);(0,Ut.useEffect)(()=>z.current?.(),[t,n,r,E,R]);let _=(0,Ut.useRef)(null),q=(0,Ut.useRef)(b);q.current=b;let oe=(0,Ut.useRef)(null),de=(0,Ut.useRef)(t);(0,Ut.useEffect)(()=>{let J=de.current;de.current=t,J!==t&&J!=="none"&&t!=="none"&&oe.current?.()},[t]);let Z=(0,Ut.useRef)(h);return(0,Ut.useEffect)(()=>{Object.is(Z.current,h)||(Z.current=h,_.current?.())},[h]),(0,Ut.useEffect)(()=>{let J=B.current,P=J?.parentElement,Q=J?.getContext("2d"),j=u?null:er();if(!J||!P||!Q||!j)return;let F=e==="clear",D=0,V=0,U=!1,Le=null,we=null,G=[1,1,1],H=[[1,1,1],[1,1,1]],he=null,xe=1,C=null,Me=!1,Ee=1,Te=!1,tt=!1,Ce=!1,st=!1,pt=!1,v={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},ce={x:0,v:0},Ke={x:0,v:0},qt={x:0,v:0},Fe={x:1,v:0},Oe={x:0,v:0},He=[],Ve=[],Mt=(ke,Ot,xt,bt)=>{let zt=`${Ot.toFixed(1)}|${xt.toFixed(3)}|${bt.toFixed(3)}`;if(Ve[ke]===zt)return;Ve[ke]=zt;let Tt=He[ke].el.style;Tt.setProperty("--glass-drop-x",`${Ot.toFixed(1)}px`),Tt.setProperty("--glass-drop-size",xt.toFixed(3)),Tt.setProperty("--glass-drop-out",bt.toFixed(3))},Kt=0,Qe=0,De=[],gt=0,et=0,ft=0,It=!1,Bt=()=>{It=!1,st?(Ke.v+=ya.x,qt.v+=ya.y):ft=Ii},Re=0,ht=0,Et="",wn="",_t="",Rn=ke=>{Et!==ke&&(Et=ke,ke?P.style.setProperty("--glass-bend",ke):P.style.removeProperty("--glass-bend"))},xn=()=>1+2*lu/Math.max(D,1),N={canvas:J,ctx:Q,dirty:!0,visible:!1,button:f,pull:g&&f,grow:1,step:(ke,Ot)=>{if(Ot){ce.x=Ke.x=qt.x=ce.v=Ke.v=qt.v=0,Oe.x=U&&x.current==="apart"?1:0,Oe.v=0;for(let Xe of De)Xe.x=Oe.x,Xe.v=0;return gt=Oe.x?0:1,ht=st?1:0,et=ft=Re=0,It=!1,Rn(""),Fe.x=1,N.grow=1,Ee!==1&&(N.dirty=!0),Ee=1,!1}let xt=et>0;et=Math.max(0,et-ke);let bt=ft>0;ft=Math.max(0,ft-ke);let zt=st||xt||bt?1:0,Tt=Ce||f&&N.held===!0||xt,Gt=Tt?Math.min(Bi,xn()):zt?Math.min(iu,xn()):1,un=Nt(ce,Tt?1:0,ln.press,ke),on=Nt(Ke,zt,ln.hoverX,ke),Yt=Nt(qt,zt,ln.hoverY,ke),Tn=Nt(Fe,Gt,ln.press,ke),Jt=x.current==="apart"&&N.visible&&!Ce,Pn=He.length>0,Qt=U?Nt(Oe,Jt?1:0,Pn?Jt?ln.budBody:ln.budIn:Jt?ln.dropletOut:ln.dropletIn,ke):!1;Qe=Pn&&Jt?Qe+ke:0;for(let Xe=0;Xe<He.length;Xe++){let Ct=Jt&&Qe>=In.wait+(Xe?In.lead+(Xe-1)*In.stagger:0);(Nt(De[Xe]??={x:0,v:0},Ct?1:0,Ct?ln.budOut:ln.budIn,ke)||Jt&&!Ct)&&(Qt=!0)}gt=$(gt+(Jt?-1:1)*ke*12),It&&(Jt||Oe.x<_i)&&Bt(),Re=$(Re+((xt?1:0)-Re)*Math.min(1,ke*(xt?Hr.in:Hr.out))),!xt&&Re<.004&&(Re=0),ht=$(ht+(zt-ht)*Math.min(1,ke*(zt>ht?Hr.even:Hr.back)));let en=Re*Hr.amount*2*zi;Rn(Re?`${(1+en*(Ke.x-ht)*V/Math.max(D,1)).toFixed(4)} ${(1+en*(qt.x-ht)).toFixed(4)}`:""),N.grow=Fe.x;let On=1-Ee>.004;return Ee=On?Ee+(1-Ee)*Math.min(1,ke*14):1,un||on||Yt||Tn||Qt||xt||bt||It||Re>0||On||F&&o&&N.visible},lens:ke=>{if(ke){D=P.offsetWidth,V=P.offsetHeight;let Ue=getComputedStyle(P),X=ne=>ne.endsWith("%")?Math.min(D,V)*parseFloat(ne)/100:parseFloat(ne)||0,I=X(Ue.borderTopLeftRadius);Le=I>=Math.min(D,V)/2-.5?null:I;let te=[I,X(Ue.borderTopRightRadius),X(Ue.borderBottomRightRadius),X(Ue.borderBottomLeftRadius)];we=Le!==null&&te.some(ne=>Math.abs(ne-I)>.01)?te:null;let be=U,Ie=x.current==="none"?[]:[...P.children].filter(ne=>ne.hasAttribute("data-glass-drop"));U=Ie.length>0,He=Ie.length>1?Ie.map(ne=>({x:ne.offsetLeft+P.clientLeft+ne.offsetWidth/2-D/2,y:ne.offsetTop+P.clientTop+ne.offsetHeight/2-V/2,r:ne.offsetWidth/2,el:ne})).sort((ne,nt)=>ne.x-nt.x).slice(0,4):[],Ve.length=0,Kt=He.length?Math.max(0,D/2-(He[0].x-He[0].r-Math.max(0,He[1].x-He[1].r-He[0].x-He[0].r))):0,U!==be&&j.wake();let qe=j.resolveColor(ir(P.parentElement));if(G=[qe[0],qe[1],qe[2]],F){let ne=y.current.optics,nt=.2126*G[0]+.7152*G[1]+.0722*G[2],Ae=ne?.tintColor||getComputedStyle(P).getPropertyValue("--glass-tint").trim()||(nt>.5?"":ne?.dark?.tintColor??""),se=Ae?j.resolveColor(Ae):null,_e=se?[se[0],se[1],se[2]]:nt>.5?[1,1,1]:[0,0,0],pe=.2126*_e[0]+.7152*_e[1]+.0722*_e[2]>.5?"light":"dark";P.dataset.glassTone!==pe&&(P.dataset.glassTone=pe),Me=pe==="dark",H=[_e,_e];let ze=Me?{...ne,...ne?.dark}:ne,Ze=ze?.borderColor&&(ze.borderAlpha??0)>0?j.resolveColor(ze.borderColor):null;he=Ze?[[Ze[0],Ze[1],Ze[2]],[Ze[0],Ze[1],Ze[2]]]:null,xe=Ze?$((ze?.borderAlpha??0)*Ze[3]):1;let Ge=(ze?.outlineAlpha??0)>0?j.resolveColor(ze?.outlineColor||"#000000"):null;C=Ge?{color:[Ge[0],Ge[1],Ge[2]],alpha:$((ze?.outlineAlpha??0)*Ge[3])}:null,Ee=1,tt=!0}else{let ne="glassReady"in P.dataset,nt=P.style.transition;P.style.transition="none",ne&&delete P.dataset.glassReady;let Ae=getComputedStyle(P),se=j.resolveColor(Ae.backgroundColor),_e=Ae.borderTopStyle==="solid"&&parseFloat(Ae.borderTopWidth)||0,pe=j.resolveColor(Ae.borderTopColor),ze=Ae.backgroundImage!=="none"||Ae.borderTopStyle!=="solid"&&Ae.borderTopStyle!=="none";ne&&(P.dataset.glassReady="",getComputedStyle(P).backgroundColor),P.style.transition=nt;let Ze=Qn(G,[se[0],se[1],se[2]],se[3]),Ge=_e>0&&pe[3]>.02?Qn(Ze,[pe[0],pe[1],pe[2]],pe[3]):null;Te=ze||se[3]<.02&&!Ge;let je=tt?Qn(H[0],H[1],Ee):Ze,dn=tt&&he?Qn(he[0],he[1],Ee):Ge??Ze,fn=tt&&(je.some((kn,Nn)=>Math.abs(kn-Ze[Nn])>.004)||!!he!=!!Ge);H=[je,Ze],he=Ge?[dn,Ge]:null,Ee=fn?0:1,tt=!0,fn&&j.wake()}}if(D<2||V<2)return null;if(Te)return pt&&(pt=!1,delete P.dataset.glassReady),null;let Ot=$(ce.x,-.12,1.15),xt=Math.max(.5,Fe.x),bt=ut(1,Math.min(Bi,xn()),Ot)/xt,zt=V*zi/xt,Tt=He.length>0,Gt=U?$(Oe.x,0,Tt?1.2:1.06):0,un=Tt?Kt*Gt:V*(1+cu)*Gt,on=Math.max(1,y.current.restHeight??V),Yt=V/2*bt+zt*qt.x,Tn=(D/2-V/2)*bt+zt*ut(Ke.x-qt.x,Ke.x*.5,Ln(0,.15,Gt)),Jt=Tt?Math.ceil((He[He.length-1].x-(D/2-Kt))*In.overshoot)+2:0,Pn=Math.max(D/2*bt+zt*Ke.x,!Tt&&Gt>.001?Tn+Yt:0),Qt=N.pulled?.sx??1,en=N.pulled?.sy??1,On=Qt===1&&en===1?0:Math.max(D,V)<=wt.smallUntil?wt.smallStretchMax:wt.stretchMax,Xe=f?Math.ceil(Ao(V)/4)+3:0,Ct=y.current.optics,Yn=(Ct?.shadow??1)>0,Fn=(f?34:34*.6)*Math.max(.05,Ct?.shadowSoftness??1)*1.5,jn=((f?22:22*.5)*Math.max(0,Ct?.shadowOffset??1)*1.6+Fn)/kr,Gn=Yn&&(Ct?.shadowSoftness??1)>1?Math.ceil(on*Fn/kr)+8:0,Wn=Ct?.bendMode!=="bezel"?0:Ct.bendDepth===void 0?Math.min(.3*Math.min(D,V),36):$(Ct.bendDepth)*Math.min(D,V)/2,Zn=Wn>0?{depth:Wn,bend:(Ct?.refraction??2)*.5*Wn,zoom:Ct?.zoom,split:.2*Math.max(0,Ct?.dispersion??.6),shine:Ct?.rimShine}:void 0,c=Zn&&Zn.bend<0?Math.ceil(-Zn.bend)+2:0,d=Math.max(8,Math.ceil(Pn*(1+On)-D/2+2),Xe,Jt,Gn,c),T=Math.max(10,Math.ceil(Yt*(1+On)-V/2+2),Xe,Math.ceil(Gn/3),c),S=Math.max(Yn?Math.round(on*Math.max(.8,jn+.08)+4)+(Gn?8:0):T,c),m=T+(p>0||w>0?(Lo-(Math.ceil(V)+T+S)%Lo)%Lo:0),M=p>0&&!k?(Po-(Math.ceil(D)+2*d)%Po)%Po:0,A=`${d+D/2}px ${m+V/2}px`,W=Qt===1&&en===1?"":`${(1/Qt).toFixed(6)} ${(1/en).toFixed(6)}`;(W!==wn||W&&A!==_t)&&(J.style.transformOrigin=_t=A,J.style.scale=wn=W);let O=P.getBoundingClientRect(),K=$(ce.x),L=on/kr,ve=ut(kr*.42,62,K),fe=Le===null?999:Le*(Yt/(V/2)),ee=we?we.map(Ue=>Ue*(Yt/(V/2))):void 0,{tint:$e,blur:yt,optics:ue}=y.current,Pt=Math.max($(ue?.light??1,0,3),1e-4),Ft=V*.34*en*Ln(0,.15,Gt)*(1-Ln(.8,1,Gt)),kt=Math.hypot(Yt*en,un*bt*Qt/2)-Yt*en,At=Tt?He.flatMap((Ue,X)=>{let I=Math.min(De[X]?.x??0,1+In.overshoot),te=ut(In.seed,1,Ln(0,Math.min(1,In.grown+X*In.grownStep),I)),be=ut(ut(He[0].x,Ue.x,$(In.from)),Ue.x,I);if(Mt(X,be-Ue.x,te,$(I)),I<=.001)return[];let Ie=on*In.softness*Ln(0,.15,I)*(1-Ln(.8,1,I));return[{x:be,y:Ue.y,r:Ue.r*te,k:Ie*(1-.6*gt)}]}):void 0;return{left:-d-P.clientLeft,top:-m-P.clientTop,width:D+2*d+M,height:V+m+S,unit:L,cx:d+D/2,cy:m+V/2,hx:((D/2-un/2)*bt+zt*Ke.x)*Qt,hy:Yt*en,radius:fe,corners:ee,bodyX:-un/2*bt*Qt,droplets:At,droplet:!Tt&&Gt>.001?{x:Tn*Qt,r:Yt*en,k:ut(Ft,Math.min(Ft,4*kt),gt)}:void 0,bevel:(Le===null?ve:Math.min(ve,fe/L*1.2))*Math.max(.05,ue?.bevel??1),band:Le===null||U?void 0:ve*.35*Math.max(.05,ue?.bendDepth??1),shadow:.12*ut(.55,1,K)*Math.max(0,ue?.shadow??1)/Pt,shadowSoftness:34*ut(.6,1,K)*Math.max(.05,ue?.shadowSoftness??1),shadowOffset:22*ut(.5,1,K)*Math.max(0,ue?.shadowOffset??1),shadowFlush:ue?.shadowFlush,strength:Pt,tune:ue&&{rim:ue.rim,rimWidth:ue.rimWidth,fresnel:ue.fresnel,inner:ue.inner,reflection:ue.reflection,caustic:ue.caustic,mirror:ue.mirror,bendCurve:ue.bendCurve,bendDepth:ue.bendDepth,saturation:ue.saturation,frostEdge:ue.frostEdge},color:Qn(H[0],H[1],Ee),border:he?Qn(he[0],he[1],Ee):void 0,borderAlpha:F?xe:void 0,borderWidth:F?ue?.borderWidth:void 0,outline:F&&C?{...C,width:Math.max(0,ue?.outlineWidth??1)}:void 0,surface:G,edgeClear:.2,cursorLight:ue?.cursorLight??!0,pointerLight:!0,reflection:F?{height:on,live:o,paint:(Ue,X)=>{let I=P.getBoundingClientRect(),te={left:I.left+(I.width-D)/2-d,top:I.top+(I.height-V)/2-m,width:D+2*d+M,height:V+m+S};wa(Ue,(a?P.closest(a):null)??document.body,te,X,{skip:be=>be===P||be.hasAttribute("data-glass-skip")||!!i&&be.matches(i),onStale:re})}}:void 0,refraction:F?{paint:Ue=>{Ue.translate(d,m);let X=Ni(G),I=X!==v.fill;v.fill=X,Ue.fillStyle=X,Ue.fillRect(-d,-m,D+2*d+M,V+m+S);let te=(a?P.closest(a):null)??document.body,be=P.getBoundingClientRect(),Ie=be.left+(be.width-D)/2,qe=be.top+(be.height-V)/2,ne=Ue.canvas,nt=`${ne.width}:${ne.height}:${Math.round(Ie*2)}:${Math.round(qe*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Ae=performance.now();v.ctx||(v.ctx=v.canvas.getContext("2d"));let se={left:Ie-d,top:qe-m,right:Ie+D+d,bottom:qe+V+S},_e=Ie-v.lx+scrollX-v.sx,pe=qe-v.ly+scrollY-v.sy,ze=v.pinned.filter(Wt=>{let Lt=Wt.getBoundingClientRect();return Lt.width>0&&Lt.height>0&&Lt.right>se.left&&Lt.left<se.right&&Lt.bottom>se.top&&Lt.top<se.bottom}),Ze=scrollX===v.sx&&scrollY===v.sy?ze.every(Wt=>v.painted.includes(Wt)):v.rigid&&!ze.length&&!v.pins.some(Wt=>Wt.right>_e-d&&Wt.left<_e+D+d&&Wt.bottom>pe-m&&Wt.top<pe+V+S),Ge=!o&&Ze&&v.size===`${ne.width}:${ne.height}`&&Math.abs(_e)<.05&&Math.abs(pe)<.05,je=Ue.getTransform(),dn=nt!==v.key,fn=!o&&v.ex+v.ey>0&&Ze&&je.a===v.a&&je.d===v.d&&_e-d>v.box.left-.05&&pe-m>v.box.top-.05&&_e+D+d<v.box.right+.05&&pe+V+S<v.box.bottom+.05,kn=v.scrolled;v.scrolled=!1,v.near!==N.near&&(v.near=N.near,v.stale=!0);let Nn=Ae-v.at>(o?12:120),$n=Ge&&kn,jt=!!v.ctx&&(v.stale||(fn?I:dn&&!Ge||Nn&&!$n));if(clearTimeout(v.timer),v.timer=0,v.ctx&&jt){v.stale=!1,v.key=nt,v.at=Ae,v.size=`${ne.width}:${ne.height}`,v.lx=Ie,v.ly=qe,v.sx=scrollX,v.sy=scrollY;let Wt=o?0:p,Lt=o?0:w,lt=Math.round(Wt*je.a),An=Math.round(Lt*je.d);v.ex=lt,v.ey=An,v.a=je.a,v.d=je.d,v.e=je.e,v.f=je.f,v.box={left:-d-Wt,top:-m-Lt,right:D+d+Wt,bottom:V+S+Lt};let vt={left:se.left-Wt,top:se.top-Lt,right:se.right+Wt,bottom:se.bottom+Lt};(v.canvas.width!==ne.width+2*lt||v.canvas.height!==ne.height+2*An)&&(v.canvas.width=ne.width+2*lt,v.canvas.height=ne.height+2*An);let Y=v.ctx;Y.setTransform(1,0,0,1,0,0),Y.clearRect(0,0,v.canvas.width,v.canvas.height),Y.setTransform(je.a,je.b,je.c,je.d,je.e+lt,je.f+An);let mt={pinned:[],touched:!1,loose:!1};Hn(Y,te,{origin:{left:Ie,top:qe},region:vt,pinnedIn:se,skip:at=>at===P||at.hasAttribute("data-glass-skip")||!!N.near?.includes(at)||!!i&&at.matches(i),onStale:()=>{v.stale=!0,N.dirty=!0,j.wake()},found:mt}),v.pinned=mt.pinned,v.rigid=!mt.loose,v.painted=[],v.pins=[];for(let at of mt.touched?mt.pinned:[]){let rt=at.getBoundingClientRect();rt.width>0&&rt.height>0&&rt.right>se.left&&rt.left<se.right&&rt.bottom>se.top&&rt.top<se.bottom&&(v.painted.push(at),v.pins.push({left:rt.left-Ie,top:rt.top-qe,right:rt.right-Ie,bottom:rt.bottom-qe}))}}Ue.save(),Ue.setTransform(1,0,0,1,0,0);let Je=fn&&!jt,Sn=Je?-Math.round(v.ex+v.a*_e+v.e-je.e):-v.ex,Mn=Je?-Math.round(v.ey+v.d*pe+v.f-je.f):-v.ey;Ue.drawImage(v.canvas,Sn,Mn),Ue.restore(),(Je?!Ge||!kn&&Ae-v.at>ka.after:$n&&Nn&&!jt)&&uu(Wt=>v.timer=Wt,()=>{v.stale=!0,N.repaint=!0,j.wake()});let Cn=`${ne.width}:${ne.height}:${Sn}:${Mn}`,sn=Cn!==v.read;return v.read=Cn,Je&&sn&&(Gi=Ae),jt||I||sn},refract:ut(44,37,K)*Math.max(0,ue?.refraction??1),magnify:Math.max(0,ue?.magnify??0),dispersion:Math.max(0,ue?.dispersion??.12),blurCenter:Math.max(0,ue?.clearBlur??.35),blurEdge:Math.max(0,ue?.clearBlurEdge??2.2),frost:$(Me?ue?.dark?.tint??$e:$e),blur:yt,blurMix:ue?.frostMix,radial:ue?.bendMode==="radial"?.065*Math.max(0,ue?.refraction??1):void 0,bezel:Zn}:void 0,screenX:O.left+O.width/2,screenY:O.top+O.height/2,scale:O.width/Math.max(D*Qt,.001)}},drawn:()=>{pt||(pt=!0,P.dataset.glassReady="")},lost:()=>{delete P.dataset.glassReady,N.grow=1}},ge=()=>P.matches(":disabled, [aria-disabled='true']"),re=()=>{N.dirty=!0,j.wake()};z.current=re,oe.current=()=>{!f||P.matches(":disabled")||(U&&x.current==="merged"&&Oe.x>=_i?It=!0:Bt(),re())},_.current=()=>{!f||P.matches(":disabled")||(st&&(Ke.v+=ya.x,qt.v+=ya.y),et=Math.max(0,q.current??Ii),j.light(N),re())},Di.set(P,()=>{j.light(N),re()});let Be=()=>Di.delete(P),Ne=()=>{!f||ge()||(Ce=!0,j.wake())},Ye=()=>{Ce=!1,j.wake()},ie=ke=>{!f||ke.pointerType!=="mouse"||ge()||(st=!0,re())},me=()=>{Ce=!1,st=!1,re()},le=(l?P.closest(l):null)??P;le!==P&&(N.pressArea=le),le.addEventListener("pointerdown",Ne),le.addEventListener("pointerup",Ye),le.addEventListener("pointercancel",Ye),le.addEventListener("pointerenter",ie),le.addEventListener("pointerleave",me);let it=new IntersectionObserver(([ke])=>{N.visible=ke.isIntersecting,re()});it.observe(P);let Rt=new ResizeObserver(re);Rt.observe(P),P.addEventListener("glass-measure",re);let yn=new MutationObserver(re);yn.observe(P,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let an=ke=>{let Ot=ke.target instanceof Element?ke.target:null;if(!Ot)v.scrolled=!0;else if(Ot.contains(P))v.stale=!0;else{let xt=Ot.getBoundingClientRect(),bt=J.getBoundingClientRect();if(!(xt.right>bt.left&&xt.left<bt.right&&xt.bottom>bt.top&&xt.top<bt.bottom))return}N.repaint=!0,j.wake()};return F&&addEventListener("scroll",an,{passive:!0,capture:!0}),j.add(N),()=>{j.remove(N),clearTimeout(v.timer),Q.clearRect(0,0,J.width,J.height),it.disconnect(),Rt.disconnect(),P.removeEventListener("glass-measure",re),yn.disconnect(),removeEventListener("scroll",an,{capture:!0}),le.removeEventListener("pointerdown",Ne),le.removeEventListener("pointerup",Ye),le.removeEventListener("pointercancel",Ye),le.removeEventListener("pointerenter",ie),le.removeEventListener("pointerleave",me),delete P.dataset.glassReady,delete P.dataset.glassTone,P.style.removeProperty("--glass-bend");for(let ke of He)for(let Ot of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])ke.el.style.removeProperty(Ot);J.style.scale="",z.current=null,_.current=null,oe.current=null,Be()}},[e,a,o,p,w,k,i,l,u,f,g]),(0,tn.jsxs)(tn.Fragment,{children:[(0,tn.jsx)(No,{}),(0,tn.jsx)("canvas",{ref:B,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var qn=require("react/jsx-runtime"),fu={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},hu={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function fr({children:e,material:t="clear",size:n="md",icon:r,iconPosition:a="end",tint:o,pull:s=!0,asChild:i=!1,tempo:l,className:u="",type:f="button",...h}){let b=i?`${qr.Children.only(e).props.className??""} ${u}`:u,R=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(b)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${fu[n]} ${hu[t]}`,E=B=>(0,qn.jsxs)(qn.Fragment,{children:[(0,qn.jsx)(Sa,{material:t,tint:o,pull:s}),r&&a==="start"&&(0,qn.jsx)(Xr,{children:r}),(0,qn.jsx)(Xr,{children:B}),r&&a==="end"&&(0,qn.jsx)(Xr,{children:r})]});if(i){let B=qr.Children.only(e);return(0,qr.cloneElement)(B,{...h,"data-glass-host":"","data-glass-tempo":l,className:`${R} ${B.props.className??""} ${u}`},E(B.props.children))}return(0,qn.jsx)(wi,{"data-glass-host":"","data-glass-tempo":l,type:f,className:`${R} ${u}`,...h,children:E(e)})}var Ma=require("react"),Zt="/plugins/dsh-muse-code";function mu(e,t,n){let r=(typeof t=="string"&&t!==""?t:"text").split(".");if(r.length>24||["itemId","revision","kind"].includes(r[0])||r.some(s=>["","__proto__","constructor","prototype"].includes(s)||/^\d+$/.test(s)&&Number(s)>=4096))return;let a=e;for(let s=0;s<r.length-1;s+=1){let i=r[s],l=/^\d+$/.test(r[s+1]),u=a[i];a[i]=Array.isArray(u)?u.slice():u!==null&&typeof u=="object"?{...u}:l?[]:{},a=a[i]}let o=r[r.length-1];if(/^\d+$/.test(o)){if(!Array.isArray(a))return;a[Number(o)]=String(a[Number(o)]??"")+n;return}a[o]=String(a[o]??"")+n}var Wi=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),Dt={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(this.source!==void 0)return;let e=new EventSource(Zt+"/events");this.source=e,e.onerror=()=>this.patch({disconnected:!0}),e.onopen=()=>this.patch({disconnected:!1}),e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot},r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,items:[],usage:null,lastTurn:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"||n?.status==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.item.itemId);r>=0?n[r]=e.item:(n.push(e.item),n.length>400&&n.shift()),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.itemId);if(r<0)return;let a={...n[r]};mu(a,e.field,e.delta),n[r]=a,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function nn(e,t){let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function _n(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function lr(){let[e,t]=(0,Ma.useState)(Dt.get());return(0,Ma.useEffect)(()=>(t(Dt.get()),Dt.subscribe(t)),[]),e}var Vn=require("react");var gn=require("react"),gl=require("react-dom");var cn={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},pu=120,gu=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,bu=`#version 300 es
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
}`,Ea=.19;function vu(e,t,n,r){let a=i=>i*e*Math.exp(-i/n)+t*Math.exp(-2*i/n);if(e*n/Math.E+t*Math.exp(-96/n)<Ea)return 0;if(a(r)>=Ea)return r;let o=Math.min(n,r);if(a(o)<Ea)return o;let s=r;for(let i=0;i<24;i++){let l=(o+s)/2;a(l)>=Ea?o=l:s=l}return s}var Sr;function Ui(){if(Sr!==void 0)return Sr;Sr=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let a=(f,h)=>{let b=t.createShader(f);return b?(t.shaderSource(b,h),t.compileShader(b),b):null},o=a(t.VERTEX_SHADER,gu),s=a(t.FRAGMENT_SHADER,bu),i=t.createProgram();if(!o||!s||!i)return null;if(t.attachShader(i,o),t.attachShader(i,s),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS)){for(let f of[o,s])t.getShaderParameter(f,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(f));return null}t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let l=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(i,"uPage"),0);let u={};for(let f of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])u[f]=t.getUniformLocation(i,f);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{Mr?.end(),Sr=null}),Sr={canvas:e,gl:t,at:u,tex:null,tw:0,th:0,picture:n,ctx:r},Sr}var Mr=null;function wu(e,t,n,r){if(!xu())return null;let a=er(),o=Ui();if(!a||!o)return null;let{canvas:s,gl:i,at:l,picture:u,ctx:f}=o,h=Math.max(120,t.span??cn.span),b=h*cn.reach,g=Math.max(0,Math.floor(e.x-b)),R=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-b)),E=Math.min(innerWidth,Math.ceil(e.x+b)),B=Math.min(innerHeight,Math.ceil(e.y+b)),x=E-g,p=B-R;if(x<8||p<8)return null;let w=Math.min(2,devicePixelRatio||1),k=Mr?.gather??0;Mr?.end();let y=C=>C.hasAttribute("data-glass-skip")||!!t.skip?.(C),z=!1,_=()=>{z=!1,f.setTransform(w,0,0,w,0,0),f.fillStyle=ir(document.body),f.fillRect(0,0,x,p),Hn(f,document.body,{origin:{left:g,top:R},region:{left:g,top:R,right:E,bottom:B},skip:y,onStale:()=>void(z=!0)}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,u),i.generateMipmap(i.TEXTURE_2D)},q=()=>document.getAnimations().some(C=>{if(C.playState!=="running")return!1;let Me=C.effect?.target;if(!Me)return!1;for(let Te=Me;Te;Te=Te.parentElement)if(y(Te))return!1;let Ee=Me.getBoundingClientRect();return Ee.width>0&&Ee.height>0&&Ee.right>g&&Ee.left<E&&Ee.bottom>R&&Ee.top<B});u.width=Math.round(x*w),u.height=Math.round(p*w),s.width=u.width,s.height=u.height,s.style.left=`${g}px`,s.style.top=`${R}px`,s.style.width=`${x}px`,s.style.height=`${p}px`,i.viewport(0,0,s.width,s.height),i.activeTexture(i.TEXTURE0),!o.tex||o.tw!==u.width||o.th!==u.height?(o.tex&&i.deleteTexture(o.tex),o.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,o.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,i.RGBA8,u.width,u.height),o.tw=u.width,o.th=u.height):i.bindTexture(i.TEXTURE_2D,o.tex),_();let oe=performance.now(),de=$(h/600,.25,1),Z=.5*b/Math.sqrt(cn.tight);i.uniform2f(l.uRes,x,p),i.uniform1f(l.uDpr,w),i.uniform2f(l.uO,e.x-g,e.y-R),i.uniform1f(l.uSpan,h),i.uniform1f(l.uReach,b),i.uniform1f(l.uScale,de),i.uniform1f(l.uWidth,Z);let J=cn.pull,P=cn.falloff*h,Q=(t.haze??cn.haze)*de;i.uniform2f(l.uLean,J,cn.falloff),i.uniform4f(l.uWave,t.haze??cn.haze,cn.crest,cn.trough,cn.wake),i.uniform1f(l.uSplit,cn.split);let j=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,F="",D=()=>{let C=t.keep?.getBoundingClientRect(),Me=C?`${C.left},${C.top},${C.width},${C.height}`:"";!C||Me===F||(F=Me,i.uniform4f(l.uKeep,C.left+C.width/2-g,C.top+C.height/2-R,C.width/2,C.height/2),i.uniform1f(l.uKeepR,Math.min(C.width/2,C.height/2,j)))};i.uniform4f(l.uKeep,0,0,0,0),i.uniform1f(l.uKeepR,0),D();let V=performance.now(),U=!1,Le=()=>{},we=()=>{U||(U=!0,Le(),removeEventListener("scroll",G,{capture:!0}),removeEventListener("resize",we),s.remove(),Mr===H&&(Mr=null))},G=()=>{r?.()||we()},H={end:we,gather:k};Mr=H;let he=!0,xe=()=>{if(U)return!1;let C=performance.now();r?.()||(z?_():C-oe>=pu&&(oe=C,q()&&_())),t.keep?.isConnected&&!r?.()&&D();let Me=n(C-V,k,b);if(!Me)return we(),!1;H.gather=Me.gather;let Ee=Me.ring>0?b:vu(Math.abs(Me.gather)*J,Math.abs(Me.haze)*Q,P,b);if(Ee<=0)return he||(he=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;he=!1,i.uniform1f(l.uGather,Me.gather),i.uniform1f(l.uHaze,Me.haze),i.uniform1f(l.uFront,Me.front),i.uniform1f(l.uRing,Me.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let Te=Math.max(0,Math.floor((e.x-g-Ee-1)*w)),tt=Math.min(s.width,Math.ceil((e.x-g+Ee+1)*w)),Ce=Math.max(0,Math.floor((e.y-R-Ee-1)*w)),st=Math.min(s.height,Math.ceil((e.y-R+Ee+1)*w)),pt=tt-Te<s.width||st-Ce<s.height;return pt&&(i.enable(i.SCISSOR_TEST),i.scissor(Te,s.height-st,Math.max(0,tt-Te),Math.max(0,st-Ce))),i.drawArrays(i.TRIANGLES,0,3),pt&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",G,{capture:!0,passive:!0}),addEventListener("resize",we),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(s),Le=a.drive(xe),{end:we,canvas:s}}function xu(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!er()&&!!Ui()}var $i=2;function Hi(e,t={}){let n=0,r=0,a=0,o=0,s=!1,i=wu(e,t,(l,u,f)=>({gather:n,haze:r,front:a*f,ring:o}),()=>s);return i&&{lean:(l,u=l)=>{n=$(l,0,$i),r=$(u)},ripple:(l,u)=>{a=$(l),o=$(u,0,$i)},still:()=>void(s=!0),end:i.end,canvas:i.canvas}}var Xi={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function Ki(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Xi.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Xi.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function zo(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Do(e,t,n,r){let a=(o,s,i)=>{let l=1-o;return 3*l*l*o*s+3*l*o*o*i+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let s=0,i=1;for(let l=0;l<24;l++){let u=(s+i)/2;a(u,e,n)<o?s=u:i=u}return a((s+i)/2,t,r)}}var Yi=Do(.22,1,.36,1),Vr=[.22,1,.36,1],qi=Yi;function yu(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,a=e.easeY2??1;return t===.22&&n===1&&r===.36&&a===1?Yi:((t!==Vr[0]||n!==Vr[1]||r!==Vr[2]||a!==Vr[3])&&(Vr=[t,n,r,a],qi=Do(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),a)),qi)}var Vi=Do(.42,0,.58,1),pn=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function Io(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Er=60,ku=1.4,Su=.22,Mu=.5,Eu=100,Ru=.45,Tu=.2,Cu=.55;function ji(e,t,n,r,a,o,s){let i=zo(a),l=Math.min(Math.max(e,0),1)*i,u=l-a.anticipation,f=pn(0,Math.max(a.anticipation,.001),l),h=Math.min(Math.max(u/a.travel,0),1),b=yu(a)(h),g=a.type==="center",R=a.type==="horizontal",E=g?1:ku,B=t.x+t.w/2,x=t.y+t.h/2,p=Math.min(t.w,t.h)/2,w=R?t.h:t.w,k=g?0:Math.max(0,w/2-p),y=R?Math.PI/2:0,z=Math.cos(y),_=Math.sin(y),q=0;if(!g&&o){let xe=R?o.y-x:o.x-B;q=Math.min(Math.max(xe/Math.max(w/2,1),-1),1)}let oe=q*w/2*a.orientation,de=q*a.orientation*Ru,Z=y+de,J=pn(0,.45,b),P=Math.cos(Z),Q=Math.sin(Z),j=0;for(let xe=0;xe<4;xe++){let C=(xe&1?n:0)-B-oe*z,Me=(xe&2?r:0)-x-oe*_;j=Math.max(j,Math.hypot((P*C+Q*Me)*E,-Q*C+P*Me))}let F=j+(a.swell+Er)*E,D=1-pn(Tu,Cu,h),V=p+Math.max(a.launchGap,0),U=u<0?V+a.inhale*(1-f):V+(F+Eu-V)*b,Le=Math.min(Mu*Math.max(a.gatherGlow,0),1),we=p-a.rimSoftness,G=j+(a.rimSoftness+a.swell)*E,H=s??Io(),he=pn(0,.1,b);return H.ox=B+oe*he*z,H.oy=x+oe*he*_,H.tilt=y+de*he,H.spine=k*(1-J),H.radius=U,H.moved=b,H.squash=1+(E-1)*pn(0,.5,b),H.time=l,H.energy=pn(0,.05,h)*D,H.swell=a.swell*pn(0,.3,b),H.width=n,H.height=r,H.gravity=a.pull*f*(1-pn(0,Su,u)),H.glow=u<0?Le*f:(Le+(1-Le)*pn(0,.07,h))*D,H.clearRadius=we+(G-we)*Vi((u-a.linger)/Math.max(a.rimFade,.01)),H.hairClearRadius=we+(G-we)*Vi((u-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),H.rim=a.rimStrength*pn(0,.1,h)*(1-pn(.9,1,l/i)),H.sparkle=pn(0,Math.max(a.anticipation,.001)*.35,l),H.flying=Math.max(u,0),H.launched=u>0,H.hasCleared=U>F,H.ring=g,H.sideways=R,H.hold=g?p:0,H}var hr=7,Au=new Float32Array(hr*3),Bo=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function Zi(e,t,n,r,a){let o=Math.max(t/2-r,0),s=Math.max(n/2-r,0),i=4*(o+s+.5*Math.PI*r),l=Au;for(let u=0;u<hr;u++){let f=Bo(u,12.9898,1.3),h=Bo(u,78.233,4.1),b=Bo(u,39.425,2.7),g=i*(u+.35*f)/hr+e*(-22+44*h)*(1+2*a),R=i/hr*(.2+.25*b),E=(.25+.3*a)*Math.sin(e*(1.1+1.2*f)*(1+a)+u*2.4);l[u*3]=g,l[u*3+1]=R,l[u*3+2]=(.2+2.6*h)*(1+E)}return l}var Lu=.22,Pu=.3,Ra=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function Ji(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,a=s=>r*s%1,o=a(.5497004779);t.push({index:r,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*a(.6457513111)),size:e.particleSize*(.55+.45*o*o),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return t}function Qi(e,t,n,r,a={x:0,y:0,a:0}){let o=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),s=e.brightness*(.7+.3*o),i=Math.min(Math.max(r.particleSpread,0),1),l=n.x+n.w/2,u=n.y+n.h/2;if(!t.launched){let w=t.time/e.hop+e.hopOffset,k=Math.floor(w),y=w-k,z=pn(0,.25,y)*(1-pn(.55,1,y)),_=1-pn(r.anticipation*.75,r.anticipation,t.time),q=t.sparkle*z*_*s*r.gatherDots;if(t.ring){let H=Ra(e.index,k,1)*2*Math.PI,he=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,C=he+Math.max(r.particleReach-he,0)*Ra(e.index,k,2)-r.particleFlight*y*y;return a.x=l+Math.cos(H)*C,a.y=u+Math.sin(H)*C,a.a=q,a}let oe=(t.sideways?n.h:n.w)/2,de=(t.sideways?n.w:n.h)/2,Z=(Ra(e.index,k,1)*2-1)*(oe+24),J=r.particleGap+r.particleFlight,P=J+Math.max(r.particleReach-J,0)*Ra(e.index,k,2),Q=Math.min(n.w,n.h)/2,j=de+P,F=Math.min(Math.max(Z,-oe+Q),oe-Q),D=t.sideways?l+j:l+Z,V=t.sideways?u+Z:u-j,U=(t.sideways?l+de:l+F)-D,Le=(t.sideways?u+F:u-de)-V,we=Math.max(Math.hypot(U,Le),1),G=r.particleFlight*y*y;return a.x=D+U/we*G,a.y=V+Le/we*G,a.a=q,a}let h=(1-pn(e.life*.55,e.life,t.flying))*s,b=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let w=Math.min(n.w,n.h)/2,k=w+((t.radius-w)*e.pace+e.drift*t.flying)*i,y=Math.cos(e.heading),z=Math.sin(e.heading);return a.x=t.ox+y*k-z*b,a.y=t.oy+z*k+y*b,a.a=h,a}let g=Math.min(n.w,n.h)/2,R=1+Lu*t.moved*e.pace*i,E=e.column*(t.sideways?n.h:n.w)/2*R+b,B=(g+(t.radius-g)*e.pace*i)*(1-Pu*e.column*e.column)+e.drift*t.flying*i,x=Math.cos(t.tilt),p=Math.sin(t.tilt);return a.x=t.ox+x*E+p*B,a.y=t.oy+p*E-x*B,a.a=h,a}function Ta(e){let t=l=>{let u=l/255;return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)},[n,r,a]=[t(e[0]),t(e[1]),t(e[2])],o=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*a),s=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*a),i=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*i,1.9779984951*o-2.428592205*s+.4505937099*i,.0259040371*o+.7827717662*s-.808675766*i]}var _o=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Fu=`#version 300 es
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
}`,Nu=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Bu=`#version 300 es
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
}`,zu=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Du=`#version 300 es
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
}`;function el(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function Ca(e,t,n){let r=e.createProgram();if(e.attachShader(r,el(e,e.VERTEX_SHADER,t)),e.attachShader(r,el(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let a=new Map;return{p:r,loc:s=>(a.has(s)||a.set(s,e.getUniformLocation(r,s)),a.get(s))}}var Iu=["uC0","uC1","uC2","uR0","uR1","uR2"],mr=7;function tl(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var Aa=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Ca(r,_o,Bu),this.blur=Ca(r,_o,Fu),this.copy=Ca(r,_o,Nu),this.dot=Ca(r,zu,Du),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,a=!1){let o=this.gl,s=o.createTexture();return o.bindTexture(o.TEXTURE_2D,s),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),a&&o.generateMipmap(o.TEXTURE_2D),s}target(t,n){let r=this.gl,a=this.texture(t,n),o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0),{tex:a,fb:o,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,a,o){let s=this.gl,i=n/this.sizePt.w,l=a*i,u=Math.max(1,Math.round(l/5)),f=Math.max(1,Math.round(n/u)),h=Math.max(1,Math.round(r/u)),b=o;(!b||b.w!==f||b.h!==h)&&(this.drop(b),b=this.target(f,h));let g=this.scratch(f,h);s.viewport(0,0,f,h),s.bindFramebuffer(s.FRAMEBUFFER,b.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(u)),this.quadDraw(this.copy);let R=l/u;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(R,.01)),s.bindFramebuffer(s.FRAMEBUFFER,g.fb),s.bindTexture(s.TEXTURE_2D,b.tex),s.uniform2f(this.blur.loc("uStep"),1/f,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,b.fb),s.bindTexture(s.TEXTURE_2D,g.tex),s.uniform2f(this.blur.loc("uStep"),0,1/h),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),b}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,a=this.scratches.get(r);return a||(a=this.target(t,n),this.scratches.set(r,a)),a}setScreen(t,n,r,a,o="content"){if(!this.ok)return;let s=this.gl,{w:i,h:l}=tl(t);this.sizePt.w=n,this.sizePt.h=r;let u=this.screens[o];u&&(u.w!==i||u.h!==l)&&(this.dropScreen(u),u=null),u?(s.bindTexture(s.TEXTURE_2D,u.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)):u={sharp:this.texture(i,l,t,!0),near:null,far:null,w:i,h:l},u.near=this.blurred(u.sharp,u.w,u.h,mr,u.near),u.far=this.blurred(u.sharp,u.w,u.h,Math.max(a,mr),u.far),this.screens[o]=u,this.farBlur=a}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,a){if(!this.ok)return;let o=this.screens[t];if(!o)return;let{w:s,h:i}=tl(n);if(r<0||a<0||r+s>o.w||a+i>o.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,o.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,r,a,l.RGBA,l.UNSIGNED_BYTE,n),l.generateMipmap(l.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,mr,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,mr),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,mr),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,a,o={}){if(!this.ok)return;let s=this.screens.content;if(!s&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let i=o.same?s:this.screens.revealed??s,l=this.gl,u=this.canvas.width,f=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,u,f),l.disable(l.BLEND);let h=this.main;l.useProgram(h.p);let b=s?null:this.blankTexture();for(let k=0;k<6;k++){let y=k<3?s:i,z=y?k%3===0?y.sharp:k%3===1?y.near.tex:y.far.tex:b;l.activeTexture(l.TEXTURE0+k),l.bindTexture(l.TEXTURE_2D,z),l.uniform1i(h.loc(Iu[k]),k)}l.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(h.loc("uPx"),u,f);let g=!!t;if(l.uniform1i(h.loc("uLive"),g?1:0),!t){l.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}let R=s?Math.min(Math.max(o.gain??1,0),1):0,E=t.energy*R,B=t.gravity*R,x=this.field;x[0]=t.ox,x[1]=t.oy,x[2]=t.spine,x[3]=t.radius,x[4]=t.squash,x[5]=t.time,x[6]=E,x[7]=t.swell,x[8]=t.width,x[9]=t.height,x[10]=B,x[11]=t.glow,x[12]=t.clearRadius,x[13]=t.rim,x[14]=t.tilt,x[15]=t.ring?1:0,x[16]=t.hold,x[17]=t.launched?1:0,x[18]=t.hairClearRadius,l.uniform1fv(h.loc("uF"),x);let p=E>0;l.uniform1i(h.loc("uContent"),t.hasCleared?0:1),l.uniform1i(h.loc("uRevealed"),t.launched?1:0),l.uniform1i(h.loc("uLens"),p||B>0?1:0),l.uniform1i(h.loc("uSame"),o.same||i===s?1:0),l.uniform1i(h.loc("uRound"),o.round?1:0),l.uniform1f(h.loc("uFloor"),Math.min(Math.max(o.floor??(this.alpha?0:1),0),1)),l.uniform1f(h.loc("uRelease"),Math.max(o.release??0,0)),l.uniform1f(h.loc("uAmplitude"),n.amplitude),l.uniform1f(h.loc("uLensWidth"),n.lensWidth),l.uniform1f(h.loc("uAberration"),n.aberration),l.uniform1f(h.loc("uBlur"),p?Math.max(n.blur,mr):0),l.uniform1f(h.loc("uBlurAhead"),n.blurAhead),l.uniform1f(h.loc("uBlurBehind"),n.blurBehind),l.uniform1f(h.loc("uNear"),mr);let w=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let k=0;k<w;k++)this.pal.set(Ta(n.palette.colors[k]),k*3);this.ahead.set(Ta(n.palette.ahead)),this.behind.set(Ta(n.palette.behind))}if(l.uniform3fv(h.loc("uPal"),this.pal),l.uniform1i(h.loc("uPalCount"),Math.max(w,1)),l.uniform3fv(h.loc("uAhead"),this.ahead),l.uniform3fv(h.loc("uBehind"),this.behind),l.uniform1f(h.loc("uLead"),n.lead),l.uniform1f(h.loc("uTail"),n.tail),l.uniform1f(h.loc("uStrength"),n.strength),l.uniform1f(h.loc("uRimWidth"),n.rimWidth),l.uniform1f(h.loc("uRimSoftness"),n.rimSoftness),l.uniform1f(h.loc("uCorner"),n.cornerRadius),l.uniform1f(h.loc("uUneven"),n.rimUnevenness),l.uniform1f(h.loc("uPulse"),n.rimPulse),l.uniform1f(h.loc("uHairW"),n.hairlineWidth),l.uniform1f(h.loc("uHairO"),n.hairlineOpacity),l.uniform1f(h.loc("uHairWhite"),n.hairlineWhite),l.uniform3fv(h.loc("uLumps"),r),this.quadDraw(h),a&&a.count>0){let k=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(k.p),l.uniform2f(k.loc("uSize"),this.sizePt.w,this.sizePt.h);let y=u/this.sizePt.w;l.uniform1f(k.loc("uScale"),y),l.uniform1f(k.loc("uPoint"),Math.ceil((n.particleSize+1)*y)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(l.bufferData(l.ARRAY_BUFFER,a.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=a.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,a.data,0,a.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,a.count),l.disable(l.BLEND)}}prime(t,n,r,a,o={}){if(!this.ok)return;let s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(t,n,r,a,o),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var _u=["top","bottom","left","right","center"],rl={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},Ou=`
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
`,al=200,Pa=["pointerdown","wheel","keydown"],Gu=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Wu=`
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
}`,Rr;function $u(){if(Rr!==void 0)return Rr;Rr=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(l,u)=>{let f=t.createShader(l);return f?(t.shaderSource(f,u),t.compileShader(f),f):null},r=n(t.VERTEX_SHADER,Gu),a=n(t.FRAGMENT_SHADER,Wu),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(a)),null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])i[l]=t.getUniformLocation(o,l);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),Rr=void 0}),ol(),Rr={canvas:e,gl:t,at:i,hue:Math.random()*.4,born:performance.now()},Rr}function ol(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=Ou,document.head.appendChild(e)}function Fa(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),o=a.getPropertyValue("view-transition-name");o&&o!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=a.display!=="none"}n=r?t.nextNode():Uu(t)}}function Uu(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function sl(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var Kr,Hu=393*852,Xu=9e6,qu={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Vu(){if(Kr!==void 0)return Kr;Kr=null;let e=document.createElement("canvas"),t=new Aa(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let a of r.pictures)a.remove();Kr=void 0}),ol();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let o=a.sheet;o&&(o.insertRule("html[data-sweep]::view-transition-old(root) {}",0),o.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[o.cssRules[0],o.cssRules[1]])}catch{}return Kr=r,r}var Ku=e=>{let[t,n,r]=ll(e);return[t*255,n*255,r*255]},La=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function Yu(e,t){if(e){let[r,a,o,s]=[0,1,2,3].map(i=>Ku(e[i%e.length]));return{colors:[a,o,r,s,a,La(o,s,.5),La(a,r,.5)],ahead:s,behind:r}}let n=r=>[0,1,2].map(a=>$(t.a[a]+t.b[a]*Math.cos(2*Math.PI*(t.c[a]*r+t.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:La(n(.2),[255,255,255],.45),behind:La(n(.7),[0,0,0],.3)}}function ju({point:e,keep:t,under:n,span:r,above:a,work:o,change:s,S:i,from:l,colors:u,taken:f,engine:h,w:b}){pr=!0;let g=t instanceof HTMLElement?t:null,R=g?.contains(document.activeElement)?document.activeElement:null;g&&(g.inert=!0);let E=()=>{!g||!g.inert||(g.inert=!1,R?.isConnected&&document.activeElement===document.body&&R.focus({preventScroll:!0}))},{canvas:B,renderer:x,pictures:p}=b,w=document.documentElement,k=innerWidth,y=innerHeight,z=f?.lean.canvas.isConnected?f:null,_=z?z.lean:ul(e,r,t,a),q=z?.gather??0,oe=z?.haze??0,de=dl(t,e,i.sink,q),Z=()=>i.beat>0?Tr(i.beat):void 0,J=l==="center",P=J?"center":l==="left"||l==="right"?"horizontal":"vertical",Q=l==="right",j=l==="top",F=$(Math.sqrt(k*y/Hu),.6,2.2),D=k/F,V=y/F,U=Ki(P),Le=U;for(let[N,ge]of Object.entries({...qu,...i.wave}))typeof ge=="number"&&Number.isFinite(ge)&&(Le[N]=ge);U.palette=Yu(u,i.palette),U.cornerRadius=0,U.hairlineWidth/=Math.sqrt(F),U.particleSize/=Math.sqrt(F);let we=zo(U),G=Ji(U),H={data:new Float32Array(G.length*3),count:0},he=Io(),xe={x:0,y:0,a:0},C=J&&n?.isConnected?n.getBoundingClientRect():null,Me=Q?k-e.x:e.x,Ee=j?y-e.y:e.y,Te;if(J)Te=C&&C.width>0?{x:C.left,y:C.top,w:C.width,h:C.height}:{x:Me-29*F,y:Ee-29*F,w:58*F,h:58*F};else if(P==="horizontal"){let N=Math.min(y*.5,240*F);Te={x:-20*F,y:Ee-N/2,w:40*F,h:N}}else{let N=Math.min(k-48*F,345*F);Te={x:Me-N/2,y:y-20*F,w:N,h:40*F}}let tt={x:Te.x/F,y:Te.y/F,w:Te.w/F,h:Te.h/F},Ce=Math.min(2,devicePixelRatio||1,Math.sqrt(Xu/(k*y))),st=Math.max(1,Math.round(k*Ce)),pt=Math.max(1,Math.round(y*Ce)),v=N=>N.hasAttribute("data-glass-skip")||N===t,ce=(N,ge)=>{let re=p[N];re.isConnected||document.body.appendChild(re),(re.width!==st||re.height!==pt)&&(re.width=st,re.height=pt);let Be=re.getContext("2d");return Be?(Be.setTransform(Q?-Ce:Ce,0,0,j?-Ce:Ce,Q?st:0,j?pt:0),Be.globalAlpha=1,Be.fillStyle=ir(document.body),Be.fillRect(0,0,k,y),Hn(Be,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:k,bottom:y},skip:v}),x.setScreen(re,D,V,U.blur,ge),!0):!1};B.width=st,B.height=pt,B.style.width=`${k}px`,B.style.height=`${y}px`,B.style.transform=Q||j?`scale(${Q?-1:1}, ${j?-1:1})`:"",x.clear();let Ke=(N=0,ge=0)=>{let re=he.radius-Er;if(re<=0)return"none";let Be=[],Ne=(me,le)=>Be.push(`${(me-N).toFixed(1)}px ${(le-ge).toFixed(1)}px`);for(let[me,le]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Ne(me*k,le*y);let Ye=Math.cos(he.tilt),ie=Math.sin(he.tilt);for(let me=0;me<=56;me++){let le=me/56*Math.PI*2,it=((Math.cos(le)>=0?he.spine:-he.spine)+re*Math.cos(le))/he.squash,Rt=re*Math.sin(le),yn=(he.ox+Ye*it-ie*Rt)*F,an=(he.oy+ie*it+Ye*Rt)*F;Ne(Q?k-yn:yn,j?y-an:an)}return`polygon(evenodd, ${Be.join(", ")})`},qt=Er+U.swell+12,Fe="waiting",Oe=performance.now(),He=0,Ve=0,Mt=0,Kt=1,Qe={gather:q,haze:oe},De=!1,gt=null,et=null,ft=new Set,It=()=>{for(let N of b.cut??[])N.style.clipPath=""},Bt=()=>{let N=!!gt&&!he.hasCleared;gt?.skipTransition(),_?.end(),_=null,E(),N&&De&&(De=!1,ce(1,"content"))},Re=N=>{Bt(),N instanceof PointerEvent&&N.isPrimary&&N.button===0&&cl(N)},ht=()=>{gt=null,et?.cancel(),et=null,It();for(let N of Pa)removeEventListener(N,Re,!0);w.removeAttribute("data-sweep"),sl(ft),t?.removeAttribute("data-sweep-kept"),Fe==="run"&&Bt()},Et=()=>{Mt=performance.now(),Kt=Qe.gather,Fe="run"},wn=N=>N.catch(()=>{}).then(()=>{Bt(),De=!1,ce(0,"content"),requestAnimationFrame(Et)}),_t=()=>{Fe="turn",_?.still(),ce(0,"content"),document.body.appendChild(B),Fa(ft),w.setAttribute("data-sweep",""),C&&t?.setAttribute("data-sweep-kept","");let N=Promise.resolve(),ge=!1,re=document.startViewTransition(async()=>{N=Promise.resolve().then(s),ge=!await Promise.race([N.then(()=>!0,()=>!0),Tr(al).then(()=>!1)]),ge||(De=ce(1,"revealed"),Fa(ft))});gt=re,re.finished.catch(()=>{}).then(ht),re.ready.then(()=>{if(ge){re.skipTransition(),wn(N);return}if(C)try{et=w.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),et.pause()}catch{}for(let Be of Pa)addEventListener(Be,Re,{capture:!0,passive:!0});Et()},()=>void wn(N))},Rn=()=>{_?.end(),_=null,de.end(),gt?.skipTransition(),It(),x.lost||x.clear(),B.remove(),pr=!1,E()};Promise.all([o,Tr(i.gather)]).then(Z).then(()=>{He=performance.now(),Ve=Qe.gather,Fe="snap"},Rn);let xn=C?Math.max(...[C.left,C.right].flatMap(N=>[C.top,C.bottom].map(ge=>Math.hypot(N-(C.left+C.width/2),ge-(C.top+C.height/2))))):0;return h.drive(()=>{if(!pr)return!1;let N=performance.now(),{gather:ge,haze:re}=Qe;if(Fe==="waiting"||Fe==="snap"){let Be=$((N-Oe)/(i.gather+i.beat));if(ge=q+Math.max(0,i.hold-q)*zn(Be)*Be,re=oe,Fe==="snap"){let Ne=Math.max(i.strike,Ve),Ye=Ne>0?i.snap*(1-Ve/Ne):0,ie=Ye>0?$((N-He)/Ye):1;if(ge=Ve+(Ne-Ve)*il(ie),re=oe+(1-oe)*zn(ie),ie>=1)return Qe={gather:ge,haze:re},_?.lean(ge,re),de.to(ge),_t(),!0}}else if(Fe==="run"){if(x.lost)return Rn(),!1;let Be=N-Mt,Ne=$(Be/(we*1e3)),Ye=Math.max(0,1-Be/Math.max(1,i.letGo))**2;if(ge=Kt*Ye,re=Math.min(1,Kt)*Ye,Ne>=1)return Rn(),!1;if(ji(Ne,tt,D,V,U,null,he),gt){if(he.hasCleared)Bt();else if(b.cut){b.cut[0].style.clipPath=Ke();let me=_?.canvas.getBoundingClientRect();b.cut[1].style.clipPath=me?Ke(me.left,me.top):""}et&&(et.currentTime=zn($((he.radius*F-xn-24)/(.3*y)))*1e3)}let ie=0;for(let me of G)Qi(me,he,tt,U,xe),!(xe.a<=.002)&&(H.data[ie*3]=xe.x,H.data[ie*3+1]=xe.y,H.data[ie*3+2]=Math.floor(me.size*10)+Math.min(xe.a,.999),ie++);H.count=ie,x.setSize(D,V),x.setBlur(U.blur),x.render(he,U,Zi(Ne*we,D,V,0,U.rimPulse),H,{floor:0,gain:1,round:!0,same:!De,release:De?qt:0})}return Qe={gather:ge,haze:re},_?.lean(ge,re),de.to(ge),!0}),!0}var zn=e=>e*e*(3-2*e),il=e=>1-(1-e)**3,ll=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Tr=e=>new Promise(t=>setTimeout(t,e));function cl(e){let t=a=>{if(r(),a.target!==document.documentElement)return;let o=document.elementFromPoint(e.clientX,e.clientY);!(o instanceof HTMLElement)||o===document.documentElement||(a.stopImmediatePropagation(),o.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),o.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function Zu({zone:e,along:t,lag:n,center:r,sideways:a,far:o}){let l=n+e,u=Math.ceil((l+e+1.5*t)/4),f=u*4,h=document.createElement("canvas");h.width=a?u:96,h.height=a?96:u;let b=h.getContext("2d");if(!b)return null;let g=b.createImageData(h.width,h.height);for(let B=0;B<96;B++){let x=$(((B+.5)/96-r)/.5,-1,1),p=l-n*x*x;for(let w=0;w<u;w++){let k=$(((w+.5)*4-p+e)/(2*e)),y=o?u-1-w:w;g.data[(a?B*h.width+y:y*h.width+B)*4+3]=Math.round(255*k*k*(3-2*k))}}b.putImageData(g,0,0);let R=h.toDataURL("image/png"),E=new Image;return E.src=R,E.decode?.().catch(()=>{}),{url:R,length:f,crest:l,read:E}}var pr=!1,Ju=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,ul=(e,t,n,r)=>Hi(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(a=>a===n)});function dl(e,t,n,r){let a=n>0&&e instanceof HTMLElement?e:null;if(!a)return{to:i=>{},end:()=>{}};let o=a.getBoundingClientRect(),s={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${t.x-o.left}px ${t.y-o.top}px`,{to:i=>void(a.style.transform=`scale(${(1/(1+n*cn.pull*Math.max(0,i-r))).toFixed(4)})`),end:()=>{a.style.transformOrigin=s.origin,a.style.transform=s.transform}}}var nl=null;function fl({at:e,keep:t,under:n=t,span:r,above:a,tune:o,work:s,change:i,...l}){let u={...rl,...o},f=l.from??u.from,h=l.colors!==void 0?l.colors:u.colors,b=nl;nl=null;let g=Ju()&&!pr?er():null,R=g&&u.look==="wave"?Vu():null;if(g&&R)return ju({point:e,keep:t,under:n,span:r,above:a,work:s,change:i,S:u,from:f,colors:h?.length?h:null,taken:b,engine:g,w:R});let E=g&&$u();if(!g||!E)return b?.lean.end(),!1;pr=!0;let B=t instanceof HTMLElement?t:null,x=B?.contains(document.activeElement)?document.activeElement:null;B&&(B.inert=!0);let{canvas:p,gl:w,at:k}=E,y=document.documentElement,z=innerWidth,_=innerHeight,q=Math.min(2,devicePixelRatio||1),oe=b?.lean.canvas.isConnected?b:null,de=oe?oe.lean:ul(e,r,t,a),Z=oe?.gather??0,J=oe?.haze??0,P=dl(t,e,u.sink,Z),Q=()=>u.beat>0?Tr(u.beat):void 0,j=h?.length?h:null,F=f==="center",D=f==="left"||f==="right",V=f==="bottom"||f==="right",U=u.wake>0&&!!j,Le=Math.max(.2,u.linger),we=U?Le:Math.max(.2,Math.sqrt(4.6/u.tight)),G=Math.hypot(Math.max(e.x,z-e.x),Math.max(e.y,_-e.y))/_,H=F?{start:0,end:G+we}:{start:-.2,end:1+we+u.curve},he=$(D?e.y/_:e.x/z),xe=(N,ge)=>{let re=V?1-ge:ge;return D?[re*z,N*_]:[N*z,re*_]},C=(N,ge=0,re=0)=>{let Be=H.start+(H.end-H.start)*N,Ne=[],Ye=(ie,me)=>Ne.push(`${(ie-ge).toFixed(1)}px ${(me-re).toFixed(1)}px`);if(F){let ie=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[me,le]of ie)Ye(me*z,le*_);for(let me=0;me<=48;me++){let le=me/48*Math.PI*2;Ye(e.x+Math.cos(le)*Be*_,e.y+Math.sin(le)*Be*_)}return`polygon(evenodd, ${Ne.join(", ")})`}for(let ie=0;ie<=32;ie++){let me=-.02+1.04*ie/32,le=$((me-he)/.5,-1,1);Ye(...xe(me,Be-u.curve*le*le))}return Ye(...xe(1.02,Be+3)),Ye(...xe(-.02,Be+3)),`polygon(${Ne.join(", ")})`},Me=D?z:_,Ee=F?0:Math.max(0,u.soft)*.5*Me/Math.sqrt(u.tight),Te=Ee>0?Zu({zone:Ee,along:Me,lag:u.curve*Me,center:he,sideways:D,far:V}):null,tt=((F?G:1+u.curve+Ee/Me)-H.start)/(H.end-H.start);p.width=Math.round(z*q),p.height=Math.round(_*q),p.style.width=`${z}px`,p.style.height=`${_}px`,w.viewport(0,0,p.width,p.height),w.uniform2f(k.uRes,p.width,p.height),w.uniform1f(k.uTight,u.tight),w.uniform2f(k.uTravel,H.start,H.end),w.uniform1f(k.uHue,E.hue),w.uniform1f(k.uBrightness,y.getAttribute("data-theme")==="dark"?u.dim:u.brightness),w.uniform1f(k.uSwell,u.swell),w.uniform1f(k.uCurve,u.curve),w.uniform1f(k.uCenter,he),w.uniform1f(k.uFrom,_u.indexOf(f)),w.uniform2f(k.uOrigin,e.x*q,e.y*q),w.uniform1f(k.uEdge,u.edge*q),w.uniform1f(k.uTones,u.tones),w.uniform1f(k.uWake,u.wake*q),w.uniform1f(k.uLine,Math.max(.5,u.line)*q),w.uniform1f(k.uDots,u.dots),w.uniform1f(k.uDpr,q),w.uniform1f(k.uLinger,Le);let Ce=F&&n?n.getBoundingClientRect():null,st=()=>{let N=n?.isConnected?n.getBoundingClientRect():null;if(!n||!N||N.width<=0)return;let ge=Math.min(N.width/2,N.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);w.uniform4f(k.uUnder,(N.left+N.width/2)*q,(N.top+N.height/2)*q,N.width/2*q,N.height/2*q),w.uniform1f(k.uUnderR,ge*q)};w.uniform4f(k.uUnder,0,0,0,0),Ce&&st();let pt=Ce?Math.max(Math.hypot(Ce.left-e.x,Ce.top-e.y),Math.hypot(Ce.right-e.x,Ce.top-e.y),Math.hypot(Ce.left-e.x,Ce.bottom-e.y),Math.hypot(Ce.right-e.x,Ce.bottom-e.y)):0,v=[(pt+24)/(H.end*_),(pt+24)/(H.end*_)+.3/H.end].map(N=>$(N,0,.98)),ce=N=>1-zn($((N-v[0])/Math.max(.001,v[1]-v[0])));if(w.uniform1f(k.uStops,j?1:0),j)for(let N=0;N<4;N++)w.uniform3f(k[`uC${N}`],...ll(j[N%j.length]));let{a:Ke,b:qt,c:Fe,d:Oe}=u.palette;w.uniform3f(k.uPalA,Ke[0],Ke[1],Ke[2]),w.uniform3f(k.uPalB,qt[0],qt[1],qt[2]),w.uniform3f(k.uPalC,Fe[0],Fe[1],Fe[2]),w.uniform3f(k.uPalD,Oe[0],Oe[1],Oe[2]),w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT),document.body.appendChild(p);let He=u.hold>=u.strike,Ve="waiting",Mt=performance.now(),Kt=0,Qe=0,De=0,gt=1,et=1,ft={gather:Z,haze:J,progress:0,strength:0},It=null,Bt=[],Re=new Set,ht=()=>{It?.skipTransition(),de?.end(),de=null},Et=N=>{ht(),N instanceof PointerEvent&&N.isPrimary&&N.button===0&&cl(N)},wn=()=>{It=null;for(let N of Bt)N.cancel();Bt=[];for(let N of Pa)removeEventListener(N,Et,!0);y.removeAttribute("data-sweep"),sl(Re),t?.removeAttribute("data-sweep-kept"),Ve==="run"&&ht()},_t=()=>{De=performance.now(),gt=ft.strength,et=ft.gather,Ve="run"},Rn=()=>{Ve="turn",de?.still(),Fa(Re),y.setAttribute("data-sweep",""),Ce&&t?.setAttribute("data-sweep-kept","");let N=Promise.resolve(),ge=!1,re=document.startViewTransition(async()=>{N=Promise.resolve().then(i),ge=!await Promise.race([N.then(()=>!0,()=>!0),Tr(al).then(()=>!1)]),ge||Fa(Re)});It=re,re.finished.catch(()=>{}).then(wn),re.ready.then(()=>{if(ge){re.skipTransition(),N.catch(()=>{}).then(()=>{ht(),requestAnimationFrame(_t)});return}let Be=(me,le=0,it=0)=>{try{let Rt=y.animate({clipPath:[C(0,le,it),C(1,le,it)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:me});Rt.pause(),Bt.push(Rt)}catch{}},Ne=(me,le=0,it=0)=>{if(!Te)return!1;try{let Rt=Ot=>{let xt=(H.start+(H.end-H.start)*Ot)*Me-Te.crest,bt=V?Me-xt-Te.length:xt;return D?`${(bt-le).toFixed(1)}px ${-it}px`:`${-le}px ${(bt-it).toFixed(1)}px`},yn=D?`${Te.length}px ${_}px`:`${z}px ${Te.length}px`,an=`url("${Te.url}")`,ke=y.animate({maskImage:[an,an],maskSize:[yn,yn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Rt(0),Rt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:me});return ke.pause(),Bt.push(ke),!0}catch{return!1}},Ye=(me,le=0,it=0)=>void(Ne(me,le,it)||Be(me,le,it));Ye("::view-transition-old(root)");let ie=de?.canvas.getBoundingClientRect();if(ie&&Ye("::view-transition-new(sweep-lean)",ie.left,ie.top),Ce)try{let me=y.animate({opacity:[1,1,0,0],offset:[0,v[0],v[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});me.pause(),Bt.push(me)}catch{}for(let me of Pa)addEventListener(me,Et,{capture:!0,passive:!0});_t()},()=>N.catch(()=>{}).then(()=>{ht(),_t()}))},xn=()=>{de?.end(),de=null,P.end(),It?.skipTransition(),p.remove(),pr=!1,B&&(B.inert=!1,x?.isConnected&&document.activeElement===document.body&&x.focus({preventScroll:!0}))};return Promise.all([s,Tr(u.gather)]).then(Q).then(()=>{Kt=performance.now(),Qe=ft.gather,Ve="snap"},xn),g.drive(()=>{if(!pr)return!1;let N=performance.now(),{gather:ge,haze:re,progress:Be,strength:Ne}=ft,Ye={along:0,ring:0};if(Ve==="waiting"||Ve==="snap"){let ie=$((N-Mt)/(u.gather+u.beat));if(ge=Z+Math.max(0,u.hold-Z)*zn(ie)*ie,re=He?Math.max(J,Math.min(1,ge)):J,Ne=(He?1:.55)*zn(ie),Be=u.peek*zn(ie),Ve==="snap"){let me=Math.max(u.strike,Qe),le=me>0?u.snap*(1-Qe/me):0,it=le>0?$((N-Kt)/le):1;ge=Qe+(me-Qe)*il(it),re=J+(1-J)*zn(it),Ne=Math.max(Ne,zn(it)),it>=1&&Rn()}}else if(Ve==="run"){let ie=N-De,me=$(ie/u.run),le=Math.max(0,1-ie/u.release)**2;ge=et*le,re=Math.min(1,et)*le;let it=u.rippleRun>0?$(ie/u.rippleRun):1;Ye={along:cn.peek+(1-cn.peek)*(1-(1-it)**2.4),ring:u.ripple*(1-it)**1.2*zn($(ie/u.ramp))},Be=u.peek+(1-u.peek)*(1-(1-me)**2.4),Ne=(U?1-zn($((me-.7)/.3)):(1-me)**1.2)*(gt+(1-gt)*zn($(ie/u.ramp)));for(let Rt of Bt)Rt.currentTime=$(Be)*1e3;if(It&&Be>=tt&&ht(),me>=1)return xn(),!1}return ft={gather:ge,haze:re,progress:Be,strength:Ne},de?.lean(ge,re),P.to(ge),de?.ripple(Ye.along,Ye.ring),w.uniform1f(k.uTime,(N-E.born)/1e3),w.uniform1f(k.uProgress,Be),w.uniform1f(k.uAlpha,$(Ne*u.alpha,0,1.5)),w.uniform1f(k.uUnderA,Ve==="run"?ce(Be):1),w.uniform1f(k.uDusk,$(u.dusk)*$(ge)),Ce&&st(),w.clear(w.COLOR_BUFFER_BIT),w.drawArrays(w.TRIANGLE_STRIP,0,4),!0}),!0}function hl(e,t=rl.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),a={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},o=0;for(let f of document.querySelectorAll("[data-sweep-above]"))o=Math.max(o,f.getBoundingClientRect().bottom);let s=o<a.y?o:0,i=t==="top"?{x:a.x,y:s}:t==="bottom"?{x:a.x,y:innerHeight}:t==="left"?{x:0,y:a.y}:t==="right"?{x:innerWidth,y:a.y}:a,l=t==="center"&&o<a.y?(a.y-o)/cn.reach:1/0,u=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:i,keep:e.closest("[data-sweep-keep]")??e,under:u,span:Math.min(innerWidth,innerHeight,l),above:s,from:t}}var St=require("react/jsx-runtime"),Qu={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},ed=3,td={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},ml={duration:.25,gap:.01},nd=.25,rd=.54,ad=.6,od=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,Na=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,sd={maskImage:`${Na("to right")},${Na("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${Na("to right")},${Na("to bottom")}`,WebkitMaskComposite:"source-in"},pl={scale:"var(--glass-bend, 1)"},Oo="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",Go={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},id=()=>(0,St.jsxs)("svg",{...Go,strokeWidth:"2",children:[(0,St.jsx)("path",{d:"M4 12h14"}),(0,St.jsx)("path",{d:"m11 5 7 7-7 7"})]}),ld=()=>(0,St.jsx)("svg",{...Go,strokeWidth:"2.5","data-glass-spin":"",children:(0,St.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),cd=()=>(0,St.jsx)("svg",{...Go,strokeWidth:"2.5",children:(0,St.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function bl({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:a,errorLabel:o,resetAfter:s=0,resetKey:i,icon:l,sweep:u=!1,material:f="clear",size:h="md",tint:b,disabled:g=!1,className:R="",type:E="button",...B}){let x=Qu[h],[p,w]=(0,gn.useState)("idle"),[k,y]=(0,gn.useState)(!1),[z,_]=(0,gn.useState)(!1),[q,oe]=(0,gn.useState)(),[de,Z]=(0,gn.useState)(0),J=(0,gn.useRef)(null),P=(0,gn.useRef)(!0),Q=p==="pending"?r??e:p==="success"?a??e:k?o??e:e;(0,gn.useEffect)(()=>{let G=J.current;if(!G)return;let H=new ResizeObserver(()=>oe(G.offsetWidth));return H.observe(G),()=>H.disconnect()},[]),(0,gn.useEffect)(()=>(P.current=!0,()=>{P.current=!1}),[]),(0,gn.useEffect)(()=>{if(p!=="success"||!s)return;let G=setTimeout(()=>w("idle"),s);return()=>clearTimeout(G)},[p,s]);let j=(0,gn.useRef)(0),F=(0,gn.useRef)(i);(0,gn.useEffect)(()=>{Object.is(F.current,i)||(F.current=i,j.current++,w("idle"),y(!1))},[i]);let D=G=>{if(p!=="idle"||g)return;let H=++j.current,he=()=>P.current&&H===j.current;_(!0),y(!1),w("pending");let xe=new Promise(Ce=>Ce(t())),C=()=>{he()&&(w("success"),Z(Ce=>Ce+1))},Me=Ce=>{he()&&(w("idle"),y(!0)),n?.(Ce)},Ee=u===!0?{}:u||null;if(!Ee)return void xe.then(C,Me);let Te=()=>{let Ce;return(0,gl.flushSync)(()=>{C(),Ce=Ee.change?.()}),Ce},tt=hl(G,Ee.from);f==="clear"&&(tt.under=null),fl({...tt,colors:Ee.colors,tune:Ee.tune,work:xe,change:Te})?xe.catch(Me):xe.then(Te,Me)},V=z?{"data-glass-in":""}:{},U=typeof Q=="string",Le=z?U?ml.duration+ml.gap*Math.max(0,Array.from(Q).length-1):nd:0,we=Math.max(Le,z?rd:0)+ad;return(0,St.jsxs)("button",{type:E,"data-glass-host":"","data-glass-tempo":"quick","data-state":p,"aria-busy":p==="pending","aria-disabled":p!=="idle"||void 0,disabled:g,onClick:G=>D(G.currentTarget),style:{paddingRight:x.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${x.host} ${td[f]} ${R}`,...B,children:[(0,St.jsx)(Sa,{material:f,tint:b,droplet:p==="idle"?"apart":"merged",pulse:de,pulseHold:we}),(0,St.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:od}),(0,St.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${Oo}`,style:{width:q,...sd,...pl},children:[(0,St.jsx)("span",{ref:J,className:"invisible absolute",children:Q}),U?(0,St.jsx)("span",{children:Array.from(Q,(G,H)=>(0,St.jsx)("span",{...z?{"data-glass-letter":""}:{},style:{"--glass-c":H},children:G},H))},p):(0,St.jsx)("span",{...V,children:Q},p)]}),(0,St.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${Oo}`,style:{width:p==="idle"?x.apart-x.merged:0}}),p==="idle"&&(0,St.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:x.cap}}),(0,St.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${Oo} ${x.drop}`,style:{...pl,translate:p==="idle"?void 0:`${-ed}px`},children:(0,St.jsx)("span",{className:"flex",...V,children:p==="pending"?(0,St.jsx)(ld,{}):p==="success"?(0,St.jsx)(cd,{}):l??(0,St.jsx)(id,{})},p)}),(0,St.jsx)("span",{className:"sr-only",children:e}),(0,St.jsx)("span",{role:"status",className:"sr-only",children:p==="pending"?r??"":p==="success"?a??"":k?o??"":""})]})}var bn=require("react");var ct=require("react/jsx-runtime"),Ho=80,Ba={speed:.6,from:.5,window:80},za=Ho*1.35/120,vl=.12,ud=.2,dd=.12,fd={omega:17,zeta:.8},hd=.2,md=.74,pd=.043,gd=1.35,bd=.8,vd={omega:24,zeta:.32},wd=.78,Wo=16,xd=.75,yd=1.15,kd=.2,Sd=.6,Md="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",Ed=.8,Rd=6,Da="inset(8px 0 round 999px)",Td=.9,Cd=4200,Yr={seconds:2,spread:2,reach:75},Ad=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*Yr.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},Ld=.6,Pd={omega:18,zeta:1},$o={omega:40,zeta:1},Fd={omega:20,zeta:1},Nd={omega:30,zeta:1},wl=.25,xl=4,Bd=.75,zd=.09,yl=.12,Dd=29,Id=18.7,_d=.99,Od={omega:13.4,zeta:1},Gd={omega:22,zeta:.75},Wd={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},Xo={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},$d=[9.5,5.5,16,12,9.5,18.5],Ud=[4.5,12.75,10.5,18.75,19.5,5.25],Uo=e=>{let t=$d.map((n,r)=>+ut(n,Ud[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},Hd=()=>(0,ct.jsx)("svg",{...Xo,strokeWidth:"2.5","data-glass-spin":"",children:(0,ct.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function Ia({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:a,errorLabel:o,threshold:s=.9,resetAfter:i=0,hint:l=!0,shimmer:u=!0,icon:f,size:h="md",fillClassName:b="bg-[#3291FF] text-white",fill:g=!0,mirror:R=!1,disabled:E=!1,className:B=""}){let x=Wd[h],[p,w]=(0,bn.useState)("idle"),[k,y]=(0,bn.useState)(!1),[z,_]=(0,bn.useState)(!1),q=(0,bn.useRef)(null),oe=(0,bn.useRef)(null),de=(0,bn.useRef)(null),Z=(0,bn.useRef)(!0),J=(0,bn.useRef)(""),P=G=>{w("idle"),y(G),de.current?.unlock()},Q=async()=>{_(!0),y(!1),w("pending");try{await t(),Z.current&&w("success")}catch(G){Z.current&&P(!0),n?.(G)}},j=k?o??e:e,F=u&&!k&&!E,D=(0,bn.useRef)({run:Q,threshold:s,hint:l,disabled:E,state:p,fill:g,mirror:R,shimmers:F});D.current={run:Q,threshold:s,hint:l,disabled:E,state:p,fill:g,mirror:R,shimmers:F},(0,bn.useEffect)(()=>(Z.current=!0,()=>{Z.current=!1}),[]),(0,bn.useEffect)(()=>de.current?.wake(),[p,F]),(0,bn.useEffect)(()=>{if(p!=="success"||!i)return;let G=setTimeout(()=>P(!1),i);return()=>clearTimeout(G)},[p,i]),(0,bn.useEffect)(()=>{let G=q.current,H=oe.current,he=H?.getContext("2d");if(!G||!H||!he)return;let xe=X=>G.querySelector(`[data-glass-slide="${X}"]`),C=xe("track"),Me=xe("bed"),Ee=xe("label"),Te=xe("fill"),tt=xe("copy"),Ce=xe("status"),st=xe("thumb"),pt=xe("disc"),v=xe("done"),ce=xe("mark"),Ke=xe("glyph"),qt=xe("spinner"),Fe=xe("check");if(!C||!Me||!Ee||!Te||!tt||!Ce||!st||!pt||!v||!ce||!qt||!Fe)return;let Oe=ce.querySelector('[data-glass-slide="ink"]'),He=Fe.querySelector("path"),Ve=er(),Mt=window.matchMedia("(prefers-reduced-motion: reduce)"),Kt=0,Qe=0,De=0,gt=0,et=1,ft=[1,1,1],It=[.2,.57,1],Bt=[1,1,1],Re="none",ht=D.current.state!=="idle",Et=ht,wn=!1,_t=0,Rn=0,xn=-1,N=[],ge=0,re=0,Be=!1,Ne=!1,Ye="",ie={x:0,v:0},me={x:0,v:0},le=1,it=1,Rt=0,yn={x:0,v:0},an=8,ke=8,Ot=!1,xt="",bt=!1,zt=!1,Tt={x:0,v:0},Gt={x:ht?1:0,v:0},un={x:0,v:0},on={x:0,v:0},Yt={x:0,v:0},Tn={x:0,v:0},Jt={x:0,v:0},Pn={x:0,v:0},Qt=D.current.state==="success",en="",On=!1,Xe=!1,Ct=[],Yn=()=>{let X=xe("band"),I=X?.firstElementChild,te=!!X&&!!I&&D.current.shimmers&&L.visible&&!On&&!Mt.matches;if(te===Xe||(Xe=te,Ct.forEach(ne=>ne.cancel()),Ct=[],!te||!X||!I))return;let be=`translateX(${Yr.reach}%)`,Ie=`translateX(${-Yr.reach}%)`,qe={duration:Yr.seconds*1e3,iterations:1/0};Ct=[X.animate({transform:[Ie,be]},qe),I.animate({transform:[be,Ie]},qe)]},Fn=null,jn=null,Gn="",Wn=()=>void(Gn=""),Zn=(X,I)=>{let te=Xe?xe("band"):null,be=te?.firstElementChild;if(!te||!be)return;let Ie=be.getBoundingClientRect(),qe=te.getBoundingClientRect(),ne=Math.ceil(Ie.width),nt=Math.ceil(Ie.height),Ae=(Fn??=document.createElement("canvas")).getContext("2d"),se=(jn??=document.createElement("canvas")).getContext("2d");if(!Ae||!se||!ne||!nt)return;let _e=Math.min(2,window.devicePixelRatio||1);Fn.width=Math.ceil(ne*_e),Fn.height=Math.ceil(nt*_e);let pe=getComputedStyle(be),ze=`${ne}|${nt}|${_e}|${be.textContent}|${pe.color}|${pe.font}|${pe.letterSpacing}|${pe.textTransform}|${pe.direction}|${document.documentElement.lang}`;ze!==Gn&&(Gn=ze,jn.width=Fn.width,jn.height=Fn.height,se.setTransform(_e,0,0,_e,0,0),Hn(se,be,{origin:Ie})),Ae.drawImage(jn,0,0),Ae.setTransform(_e,0,0,_e,0,0);let Ze=qe.left+qe.width/2-Ie.left,Ge=Yr.spread*(be.textContent??"").length,je=Ae.createLinearGradient(Ze-Ge,0,Ze+Ge,0);if(je.addColorStop(0,"rgba(0,0,0,0)"),je.addColorStop(.5,"#000"),je.addColorStop(1,"rgba(0,0,0,0)"),Ae.globalCompositeOperation="destination-in",Ae.fillStyle=je,Ae.fillRect(0,0,ne,nt),X.save(),xt!=="hidden"){let dn=Te.getBoundingClientRect().right-I.left;X.beginPath(),X.rect(dn,-1e4,2e4,2e4),X.clip()}X.globalAlpha=Number(Ee.style.opacity||1),X.drawImage(Fn,Ie.left-I.left,Ie.top-I.top,ne,nt),X.restore()},c=()=>{if(Kt=G.offsetWidth,Qe=G.offsetHeight,De=st.offsetWidth,gt=(Qe-De)/2,et=Math.max(1,Kt-Qe),an=Math.max(0,-Me.offsetTop),ke=Math.max(0,gt-Te.offsetTop),G.style.setProperty("--glass-slide-ink",getComputedStyle(Te).color),tt.style.width=`${Kt-Qe}px`,Et&&Re==="none"&&(ie.x=me.x=et),Ve){let X=Ve.resolveColor(getComputedStyle(pt).backgroundColor);ft=[X[0],X[1],X[2]];let I=Ve.resolveColor(getComputedStyle(v).backgroundColor);It=[I[0],I[1],I[2]];let te=Ve.resolveColor(ir(G.parentElement));Bt=[te[0],te[1],te[2]]}},d=()=>{let X=$(ie.x/et),I=$(Gt.x),te=I*et,be=De/2,Ie=Re==="drag"?0:Math.max(0,-ie.x),qe=Math.min(kd,yd*Ie/De),ne=Math.max(ie.x,-(gt+be*qe));Rt=ne;let nt=Math.min(0,Rt+be*qe),Ae=Math.max(0,me.x-te-nt),se=Math.max(0,Rt-te-nt),_e=se-Ae,pe=12*X,ze=$(Math.abs(ie.v)/(22*De)),Ze=Math.min(Wo,xd*Math.min(gt,Math.max(0,-ne))),Ge=Math.min(Wo,wd*Math.max(0,ne-et));le=(1+ud*ze)*(1-qe)*(1+yl*Jt.x),it=(1-dd*ze)*(1+Sd*qe)*(1+yl*Pn.x),pt.style.scale=Math.abs(le-1)>.004||Math.abs(it-1)>.004?`${le.toFixed(3)} ${it.toFixed(3)}`:"";let je=String(+((1-.7*X)*(1-Ln(0,1/3,I))).toFixed(3)),dn=Math.max(0,yn.x)*pd*Qe*(1+bd*ze),fn=gd*De/2;st.style.translate=`${Rt.toFixed(2)}px`,C.style.left=`${(te-Ze).toFixed(2)}px`,C.style.right=`${(-Ge).toFixed(2)}px`,Te.style.translate=`${(te+nt).toFixed(2)}px`,Te.style.width=`${(Math.max(Ae,se)+De).toFixed(2)}px`;let kn=dn*Ed;if(_e>.5||kn>.02){let lt=Ae+be,An=se+be,vt=Un=>kn*Math.exp(-(((Un-An)/fn)**2)),Y=Math.max(1,Math.round((lt-be)/6)),mt="",at="";for(let Un=0;Un<=Y;Un++){let tr=be+(lt-be)*Un/Y,Ar=vt(tr);mt+=`L${tr.toFixed(1)} ${(ke-Ar).toFixed(2)}`,at=`L${tr.toFixed(1)} ${(ke+De+Ar).toFixed(2)}${at}`}let rt=lt,En="",$t="";if(_e>.5){let Un=Math.min(hd*_e,md*be),tr=(lt+_e/2).toFixed(1),Ar=(ke+Un).toFixed(2),Yo=(ke+De-Un).toFixed(2);En=`C${tr} ${Ar} ${tr} ${Ar} ${An.toFixed(1)} ${(ke-vt(An)).toFixed(2)}`,$t=`C${tr} ${Yo} ${tr} ${Yo} ${lt.toFixed(1)} ${(ke+De+vt(lt)).toFixed(2)}`,rt=An}let hn=vt(be),br=vt(rt),Cr=Un=>`A${be} ${(be+Un).toFixed(2)} 0 0 1 `;Te.style.clipPath=`path('M${be} ${(ke-hn).toFixed(2)}${mt}${En}${Cr(br)}${rt.toFixed(1)} ${(ke+De+br).toFixed(2)}${$t}${at}${Cr(hn)}${be} ${(ke-hn).toFixed(2)}Z')`,Ot=!0}else Ot&&(Te.style.clipPath=Da,Ot=!1);let Nn=Math.max(Ae,se)-.5,$n=D.current.fill?ut(Ne?$(Tt.x):0,1,$(Nn/Rd)):0,jt=$n<.01?"hidden":$n>.99?"":String(+$n.toFixed(3));jt!==xt&&(xt=jt,Te.style.visibility=jt==="hidden"?"hidden":"",Te.style.opacity=jt==="hidden"?"":jt);let Je=Kt-te+Ze+Ge;if(dn>.02&&Je-Qe>1){let lt=Qe/2,An=gt+Rt+De/2-te+Ze,vt=hn=>dn*Math.exp(-(((hn-An)/fn)**2)),Y=Math.max(2,Math.round((Je-Qe)/6)),mt="",at="";for(let hn=0;hn<=Y;hn++){let br=lt+(Je-Qe)*hn/Y,Cr=vt(br);mt+=`L${br.toFixed(1)} ${(an-Cr).toFixed(2)}`,at=`L${br.toFixed(1)} ${(an+Qe+Cr).toFixed(2)}${at}`}let rt=vt(lt),En=vt(Je-lt),$t=hn=>`A${lt} ${(lt+hn).toFixed(2)} 0 0 1 `;Me.style.clipPath=`path('M${lt} ${(an-rt).toFixed(2)}${mt}${$t(En)}${(Je-lt).toFixed(1)} ${(an+Qe+En).toFixed(2)}${at}${$t(rt)}${lt} ${(an-rt).toFixed(2)}Z')`,zt=!0}else zt&&(Me.style.clipPath=Da,zt=!1);Ee.style.translate=`${pe.toFixed(2)}px`,Ee.style.opacity=je,On=+je<.01,tt.style.translate=`${(pe-te-nt).toFixed(2)}px`,tt.style.opacity=je,Ce.style.opacity=String(+Ln(.5,1,I).toFixed(3));let Sn=+$(un.x).toFixed(3),Mn=+$(on.x).toFixed(3),Cn=+$(Yt.x).toFixed(3),sn=+$(Tn.x).toFixed(3),Wt=`${Sn} ${Mn} ${Cn} ${sn} ${Ne}`;if(Wt!==en){if(en=Wt,v.style.opacity=Ne?"0":String(+Math.sqrt(Mn).toFixed(3)),Me.style.opacity=Mn>0?String(+(1-Mn).toFixed(3)):"",pt.style.opacity=Mn>0&&!Ne?String(+(1-Mn).toFixed(3)):"",ce.style.opacity=String(+((1-Sn)*(1-sn)).toFixed(3)),qt.style.opacity=String(Sn),Fe.style.opacity=String(+((1-Sn)*sn).toFixed(3)),Oe&&He){let lt=Uo(Cn);Oe.setAttribute("d",lt),He.setAttribute("d",lt)}else if(Ke){let lt=sn>0&&sn<1;Ke.style.scale=lt?String(+ut(1,wl,sn).toFixed(3)):"",Ke.style.filter=lt?`blur(${+(xl*sn).toFixed(2)}px)`:"",Fe.style.scale=lt?String(+ut(wl,1,sn).toFixed(3)):"",Fe.style.filter=lt?`blur(${+(xl*(1-sn)).toFixed(2)}px)`:""}}let Lt=String(Math.round(X*100));Lt!==Ye&&G.setAttribute("aria-valuenow",Ye=Lt)},T=()=>{Ne&&(Ne=!1,Tt.x=Tt.v=0,delete G.dataset.glassMoving,delete G.dataset.glassTraveling,L.dirty=!0)},S=()=>{Ne||!Ve||!L.visible||Mt.matches||(c(),Ne=!0)},m=()=>{ht=!0,Re="none",G.style.cursor=""},M=(X,I)=>{let te=ht?et:0;Re==="drag"?te=_t<0?gt*_t/(De/2-_t):Math.min(_t,et):Re==="keys"?te=re*et:Re==="hold"&&(ge=I?1:Math.min(1,ge+X/Td),te=ge*et,ge>=1&&m());let be=!1;if(I)ie.x=me.x=te,ie.v=me.v=yn.x=yn.v=0,T();else{let Ge=Re==="drag"||Re==="hold";Re!=="none"&&(bt=!1);let je=Nt(ie,te,Ge?ln.drag:bt?Gd:ln.slide,X);je||(bt=!1);let dn=Ne&&(Ge||Math.abs(ie.x-te)>De*.06),fn=Ne&&Nt(Tt,dn?1:0,ln.press,X);if(Ne){let $n=ht&&Re==="none"&&!D.current.fill&&Tt.x>.5;!dn&&!$n?delete G.dataset.glassTraveling:"glassMoving"in G.dataset&&(G.dataset.glassTraveling="")}let kn=Nt(me,ie.x,fd,X),Nn=Nt(yn,Ge?1:0,vd,X);be=je||fn||kn||Nn}ht&&!Et&&!wn&&Math.abs(ie.x-et)<=De*.06&&(Et=!0,Be=!0,D.current.run());let Ie=Et?1:0,qe=!1;I?(Gt.x=Ie,Gt.v=0):qe=Nt(Gt,Ie,Od,X);let ne=!1;wn&&Gt.x<=zd&&(wn=ht=!1,ne=bt=!0);let nt=D.current.state,Ae=nt==="success"&&Re==="none"&&Gt.x>_d;Ae&&!Qt&&!I&&(Jt.v+=Dd,Pn.v+=Id,Ve?.light(L,{on:pt,press:!0,brief:!0})),Qt=Ae;let se=nt==="pending"&&Gt.x>Ld?1:0,_e=Ae||nt!=="success"&&on.x>.5&&Gt.x>Bd?1:0,pe=Ae?1:0,ze=!1;if(I)un.x=se,on.x=Tn.x=_e,Yt.x=pe,Jt.x=Pn.x=0,un.v=on.v=Yt.v=Tn.v=Jt.v=Pn.v=0;else{let Ge=Nt(un,se,se?Pd:$o,X),je=Nt(on,_e,$o,X),dn=Nt(Yt,pe,Fd,X),fn=Nt(Tn,_e,Oe?$o:Nd,X),kn=Nt(Jt,0,ln.hoverX,X),Nn=Nt(Pn,0,ln.hoverY,X);ze=Ge||je||dn||fn||kn||Nn}d(),Yn();let Ze=Xe&&Ne&&Tt.x>.05;return be||qe||ze||ne||Ze||Re==="hold"&&!I},A=0,W=0,O=X=>{A=0;let I=W?Math.min((X-W)/1e3,1/30):1/60;W=X,M(I,Mt.matches)?A=requestAnimationFrame(O):W=0},K=()=>{Ve?Ve.wake():A||(A=requestAnimationFrame(O))},L={canvas:H,ctx:he,dirty:!1,visible:!1,step:M,lens:X=>{if(!Ne||!Ve)return null;X&&(c(),Wn());let I=$(Tt.x,-.12,1.15),te=$(Tt.x),be=1-te,Ie=D.current.state!=="idle"?72:0,qe=Math.round(De*.75+12)+Wo+Ie,ne=Math.round(De*.3+6)+Ie,nt=Math.round(De*1.1+8)+Ie,Ae=G.getBoundingClientRect(),se=gt+Rt+De/2,_e=Ve;return{left:-qe,top:-ne,width:Kt+2*qe,height:Qe+ne+nt,unit:De/Ho,cx:qe+se,cy:ne+Qe/2,hx:De/2*(1+vl*I)*le,hy:De/2*(1+vl*I)*it,radius:999,bodyX:0,bevel:ut(Ho*.42,62*za,te),shadow:.12*ut(.55,1,te),shadowSoftness:34*za*ut(.6,1,te),shadowOffset:22*za*ut(.5,1,te),strength:1,color:Qn(ft,It,$(on.x)),surface:Bt,edgeClear:0,refraction:{paint:pe=>{pe.translate(qe,ne),Hn(pe,G,{origin:Ae,skip:ze=>ze===H||ze===st||ze.dataset.glassSlide==="band",onStale:()=>{L.dirty=!0,_e.wake()}}),Zn(pe,Ae)},refract:ut(6,37,te)*za*ut(.06,1,te),magnify:.12*te,dispersion:.12*te,blurCenter:ut(.35,4,be),blurEdge:ut(2.2,4,be),frost:be,part:!0},cursorLight:!0,pointerLight:!0,reflection:D.current.mirror?{height:De,paint:(pe,ze)=>{wa(pe,document.body,{left:Ae.left-qe,top:Ae.top-ne,width:Kt+2*qe,height:Qe+ne+nt},ze,{skip:Ze=>Ze===H||Ze===st||Ze.hasAttribute("data-glass-skip"),onStale:()=>{L.dirty=!0,_e.wake()}})}}:void 0,screenX:Ae.left+se,screenY:Ae.top+Qe/2}},drawn:()=>{!Ne||"glassMoving"in G.dataset||(G.dataset.glassMoving="",(Re!=="none"||Tt.x>.05)&&(G.dataset.glassTraveling=""))},lost:()=>{Ve=null,T(),K()}},ve=()=>!ht&&!D.current.disabled&&D.current.state==="idle",fe=X=>X.clientX-G.getBoundingClientRect().left,ee=X=>{if(Re!=="drag"||X.pointerId!==xn)return;_t=fe(X)-Rn;let I=X.timeStamp;for(N.push({x:_t,t:I});N.length>2&&I-N[0].t>Ba.window;)N.shift();_t>=et&&m(),K()},$e=X=>{if(Re!=="drag"||X.pointerId!==xn)return;xn=-1,G.style.cursor="";let I=$(_t,0,et)/et,te=N[0],be=te&&X.timeStamp-te.t>0&&X.timeStamp-te.t<=Ba.window*2?(_t-te.x)/(X.timeStamp-te.t):0;N=[],X.type==="pointerup"&&(I>=D.current.threshold||I>=Ba.from&&be>=Ba.speed)?m():Re="none",K()},yt=X=>{if(X.button!==0||Re==="drag"||!ve())return;let I=fe(X),te=gt+ie.x;if(!(I<te-10||I>te+De+10)){Be=!0,Re="drag",xn=X.pointerId,Rn=I-ie.x,_t=ie.x,N=[{x:ie.x,t:X.timeStamp}];try{G.setPointerCapture(X.pointerId)}catch{}G.style.cursor="grabbing",S(),K()}},ue=X=>{if(!ve())return;let I=X.key,te=I==="ArrowRight"||I==="ArrowUp"?.1:I==="ArrowLeft"||I==="ArrowDown"?-.1:I==="PageUp"?.25:I==="PageDown"?-.25:0,be=I===" "||I==="Enter";!te&&!be&&I!=="Home"&&I!=="End"||(X.preventDefault(),!(Re==="drag"||be&&X.repeat)&&(Be=!0,be?(Re="hold",ge=$(ie.x/et)):(re=I==="Home"?0:I==="End"?1:$((Re==="keys"?re:0)+te),Re="keys",re>=.999?m():re<=.001&&(Re="none")),S(),K()))},Pt=()=>{Re!=="hold"&&Re!=="keys"||(Re="none",K())},Ft=X=>{Re==="hold"&&(X.key===" "||X.key==="Enter")&&Pt()};de.current={unlock:()=>{ht&&(Et=!1,wn=!0,Re="none",K())},wake:()=>{Yn(),K()}},G.addEventListener("pointerdown",yt),G.addEventListener("pointermove",ee),G.addEventListener("pointerup",$e),G.addEventListener("pointercancel",$e),G.addEventListener("keydown",ue),G.addEventListener("keyup",Ft),G.addEventListener("blur",Pt);let kt=new IntersectionObserver(([X])=>{L.visible=X.isIntersecting,L.visible&&(S(),L.dirty=!0,K()),Yn()});kt.observe(G);let At=new ResizeObserver(()=>{c(),d(),Ne&&(L.dirty=!0),K()});At.observe(G),document.fonts?.addEventListener("loadingdone",Wn);let Ue=setInterval(()=>{Be||!D.current.hint||!ve()||Re!=="none"||!L.visible||Mt.matches||document.hidden||(ie.v=8*De,K())},Cd);return c(),d(),Ve?.add(L),()=>{Ve?.remove(L),cancelAnimationFrame(A),clearInterval(Ue),Ct.forEach(X=>X.cancel()),he.clearRect(0,0,H.width,H.height),kt.disconnect(),At.disconnect(),document.fonts?.removeEventListener("loadingdone",Wn),G.removeEventListener("pointerdown",yt),G.removeEventListener("pointermove",ee),G.removeEventListener("pointerup",$e),G.removeEventListener("pointercancel",$e),G.removeEventListener("keydown",ue),G.removeEventListener("keyup",Ft),G.removeEventListener("blur",Pt),G.style.cursor="",delete G.dataset.glassMoving,delete G.dataset.glassTraveling,G.style.removeProperty("--glass-slide-ink"),de.current=null}},[]);let V=z?{"data-glass-in":""}:{},U=p==="pending"?r??"":p==="success"?a??"":"";U&&(J.current=U);let Le="absolute flex items-center justify-center overflow-hidden px-2",we="absolute inset-0 flex items-center justify-center opacity-0";return(0,ct.jsxs)("div",{ref:q,role:"slider",tabIndex:E?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":p==="idle"?0:100,"aria-valuetext":U||void 0,"aria-busy":p==="pending","aria-disabled":E||p!=="idle"||void 0,"data-glass-host":"","data-state":p,"data-disabled":E?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${x.host} ${B}`,children:[(0,ct.jsx)(No,{}),(0,ct.jsx)("canvas",{ref:oe,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,ct.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,ct.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:Da}}),(0,ct.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${b}`}),(0,ct.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,ct.jsx)("span",{...V,children:J.current},J.current)})]}),(0,ct.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${Le} inset-y-0 right-0 ${x.label} ${k?"text-red-600 dark:text-red-400":""}`,children:F?(0,ct.jsxs)("span",{className:"relative",children:[(0,ct.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:j}),(0,ct.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:Ad(j.length),children:(0,ct.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:j})})]}):j}),(0,ct.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${x.fill} ${b}`,style:{clipPath:Da},children:(0,ct.jsx)("span",{"data-glass-slide":"copy",className:`${Le} top-1 ${x.copy}`,children:j})}),(0,ct.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${g?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${x.thumb}`,children:[(0,ct.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,ct.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${R?Md:""}`,children:(0,ct.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:f??(0,ct.jsx)("svg",{...Xo,strokeWidth:"2.25",children:(0,ct.jsx)("path",{"data-glass-slide":"ink",d:Uo(0)})})})}),(0,ct.jsx)("span",{"data-glass-slide":"spinner",className:we,children:(0,ct.jsx)(Hd,{})}),(0,ct.jsx)("span",{"data-glass-slide":"check",className:`${we} text-[color:var(--glass-slide-ink)]`,children:(0,ct.jsx)("svg",{...Xo,strokeWidth:f?2.5:2.25,children:(0,ct.jsx)("path",{d:Uo(1)})})})]}),(0,ct.jsx)("span",{role:"status",className:"sr-only",children:U||(k?o??"":"")})]})}var ye=require("react/jsx-runtime");function Xd(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function _a({approval:e}){let[t,n]=(0,Vn.useState)(""),[r,a]=(0,Vn.useState)(""),[o,s]=(0,Vn.useState)(""),i=Array.isArray(e.choices)?e.choices:[],l=i.some(f=>f.acceptsFeedback===!0),u=f=>(n(f.choiceId),a(""),nn(Zt+"/approval",{approvalId:e.approvalId,choiceId:f.choiceId,requirementId:e.requirementId,feedback:f.acceptsFeedback===!0&&o!==""?o:void 0}).catch(h=>a(h instanceof Error?h.message:String(h))).finally(()=>n("")));return(0,ye.jsxs)("div",{className:"mc-card",children:[(0,ye.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,ye.jsx)("div",{className:"mc-card-body",children:Xd(e.subject)}),l?(0,ye.jsx)("input",{className:"mc-input","aria-label":"\u62D2\u7EDD\u8BF4\u660E\uFF08\u53EF\u9009\uFF09",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:o,onChange:f=>s(f.target.value)}):null,(0,ye.jsx)("div",{className:"mc-card-actions",children:i.map(f=>{let h=String(f.decision??"").startsWith("denied");return(0,ye.jsx)(fr,{size:"sm",material:"tinted",className:h?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>u(f),children:t===f.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(f.label??f.decision)},f.choiceId)})}),r===""?null:(0,ye.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function Oa({question:e}){let[t,n]=(0,Vn.useState)(!1),[r,a]=(0,Vn.useState)(""),[o,s]=(0,Vn.useState)({}),i=Array.isArray(e.questions)?e.questions:[],l=(x,p)=>s(w=>({...w,[x]:p})),u=x=>x?.selection?.mode==="multiple"&&(x.options??[]).length>0,f=x=>{let p=x?.selection?.minSelections;return typeof p=="number"&&p>=0?p:1},h=x=>{let p=x?.selection?.maxSelections;return typeof p=="number"&&p>0?p:void 0},b=x=>{let p=o[x.id];return p===void 0?!1:p.kind==="multiple"?p.labels.length>=f(x):p.kind==="text"?p.value.trim()!=="":typeof p.label=="string"&&p.label!==""},g=i.length>0&&i.every(b),R=(x,p)=>{if(t)return;if(!u(x)){l(x.id,{kind:"single",label:p.label});return}let w=o[x.id]?.kind==="multiple"?o[x.id].labels:[],k=w.includes(p.label),y=k?w.filter(_=>_!==p.label):[...w,p.label],z=h(x);!k&&z!==void 0&&y.length>z||l(x.id,{kind:"multiple",labels:y})},E=(x,p)=>{let w=o[x.id];return w===void 0?!1:w.kind==="multiple"?w.labels.includes(p.label):w.kind==="single"&&w.label===p.label},B=()=>{if(t||!g)return Promise.resolve();let x=i.map(p=>{let w=o[p.id];return w.kind==="multiple"?{questionId:p.id,selectedLabels:w.labels}:w.kind==="text"?{questionId:p.id,freeText:w.value.trim()}:{questionId:p.id,selectedLabel:w.label}});return n(!0),a(""),nn(Zt+"/answer",{userInputId:e.userInputId,answers:x}).catch(p=>{throw a(p instanceof Error?p.message:String(p)),p}).finally(()=>n(!1))};return(0,ye.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,ye.jsx)("div",{className:"mc-card-title",children:i.length>1?`Muse \u5728\u95EE\u4F60\uFF08${i.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),i.map(x=>{let p=u(x),w=h(x),k=(x.options??[]).length===0?"":p?`\u53EF\u591A\u9009${w===void 0?"":`\uFF08\u6700\u591A ${w} \u9879\uFF09`}`:"\u5355\u9009";return(0,ye.jsxs)("div",{className:"mc-card",children:[(0,ye.jsx)("div",{className:"mc-card-body",children:`${x.header??""} ${x.question??""}`.trim()}),k===""?null:(0,ye.jsx)("div",{className:"mc-who",children:k}),(x.options??[]).length>0?(0,ye.jsx)("div",{className:"mc-card-actions",children:(x.options??[]).map(y=>(0,ye.jsx)(fr,{size:"sm","aria-pressed":E(x,y),...E(x,y)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>R(x,y),children:String(y.label)},y.label))}):(0,ye.jsx)("input",{className:"mc-input","aria-label":x.question??"\u56DE\u7B54",placeholder:"\u8F93\u5165\u56DE\u7B54",value:o[x.id]?.kind==="text"?o[x.id].value:"",onChange:y=>l(x.id,{kind:"text",value:y.target.value}),onKeyDown:y=>{y.key!=="Enter"||y.nativeEvent?.isComposing||(y.preventDefault(),B().catch(()=>{}))}})]},x.id)}),(0,ye.jsxs)("div",{className:"mc-card-actions",children:[(0,ye.jsx)(bl,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!g,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>B(),onActionError:x=>a(x instanceof Error?x.message:String(x)),children:"\u63D0\u4EA4\u56DE\u7B54"}),g||i.length===0?null:(0,ye.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,ye.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function qd({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,ye.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,ye.jsx)("div",{className:"mc-error",role:"alert",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,ye.jsxs)("div",{className:"mc-warn-body",children:[(0,ye.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,ye.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,ye.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,ye.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}function Ga(){let e=lr(),[t,n]=(0,Vn.useState)(!1),[r,a]=(0,Vn.useState)(""),[o,s]=(0,Vn.useState)(null),i=e.host,l=async g=>{n(!0),a("");try{return await nn(Zt+"/options",{disableSandbox:g}),{ok:!0}}catch(R){return a(R instanceof Error?R.message:String(R)),{ok:!1,error:R}}finally{n(!1)}},u=()=>{o!==null&&o.phase==="running"||(s({phase:"running"}),nn(Zt+"/sandbox-check",{}).then(g=>s({phase:"done",stdout:String(g?.stdout??""),stderr:String(g?.stderr??""),exitCode:typeof g?.exitCode=="number"?g.exitCode:null,durationMs:typeof g?.durationMs=="number"?g.durationMs:void 0,passed:g?.passed===!0})).catch(g=>s({phase:"error",message:g instanceof Error?g.message:String(g)})))};if(i==null)return null;if(e.disableSandbox===!0)return(0,ye.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,ye.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,ye.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,ye.jsx)("div",{className:"mc-warn-actions",children:(0,ye.jsx)(fr,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>l(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,ye.jsx)("div",{className:"mc-error",role:"alert",children:r})]});if(i.sandbox==="available")return null;let f=i.sandboxReason===null||i.sandboxReason===void 0?"":` (${i.sandboxReason})`,h=o!==null&&o.phase==="running",b=String(i.platformFamily??"").includes("win");return(0,ye.jsxs)("div",{className:"mc-warn",children:[(0,ye.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,ye.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(i.sandbox??"unavailable")}${f}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),(0,ye.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,ye.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",b?(0,ye.jsxs)(ye.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,ye.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,ye.jsx)(ye.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,ye.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,ye.jsx)(qd,{probe:o}),(0,ye.jsx)("div",{className:"mc-warn-actions",children:(0,ye.jsx)(fr,{size:"sm",disabled:h,onClick:()=>u(),children:h?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,ye.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,ye.jsx)(Ia,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>l(!0).then(g=>{if(!g.ok)throw g.error}),onConfirmError:g=>a(g instanceof Error?g.message:String(g)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,ye.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}var cr=require("react");var kl=require("react"),rn=require("react/jsx-runtime"),Vd={settings:"M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",folder:"M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18",model:"m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5L3 7m9 5v10M7.5 4.5l9 5",mode:"M12 2 3.5 5.5V11c0 5 4.7 9 8.5 11 3.8-2 8.5-6 8.5-11V5.5ZM8.5 12l2.5 2.5 5-5",effort:"m14 2-11 12h8l-1 8 11-12h-8Z",key:"M15.5 15a6.5 6.5 0 1 0-6.2-4.5L2 18v4h4v-3h3v-3l1.9-1.9A6.5 6.5 0 0 0 15.5 15ZM17 7.5h.1",budget:"M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3m4 4h-5a2 2 0 0 0 0 5h5",down:"m6 9 6 6 6-6",up:"M12 20V4m-7 7 7-7 7 7",back:"M20 12H4m7-7-7 7 7 7",insert:"M18 18 6 6m0 10V6h10",copy:"M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1",check:"m4 12 5 5L20 6",close:"M6 6l12 12M6 18 18 6",diff:"M4 4h16v16H4zM8 9h8m-4-2v4m-4 4h8",search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",test:"M8 3h8m-6 0v7L4 19q-1 2 1 2h14q2 0 1-2l-6-9V3M8 14h8",stop:"M5 5h14v14H5z",jump:"M12 4v16m-6-6 6 6 6-6",terminal:"m4 5 7 7-7 7m9-1h7"};function Ht({name:e,size:t=16}){return(0,rn.jsx)("svg",{"aria-hidden":!0,width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:(0,rn.jsx)("path",{d:Vd[e]})})}function Wa(){return(0,rn.jsx)("span",{"aria-hidden":!0,className:"mc-mark",children:(0,rn.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",width:"100%",height:"100%",children:[(0,rn.jsx)("path",{d:"M5 18V6l7 7 7-7v12",stroke:"white",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round"}),(0,rn.jsx)("circle",{cx:"19",cy:"18",r:"1.7",fill:"white"})]})})}function Sl(){let e=(0,kl.useId)();return(0,rn.jsxs)("svg",{"aria-hidden":!0,className:"mc-wave",viewBox:"0 0 320 96",fill:"none",children:[(0,rn.jsx)("defs",{children:(0,rn.jsxs)("linearGradient",{id:e,children:[(0,rn.jsx)("stop",{stopColor:"#5266ff",stopOpacity:"0"}),(0,rn.jsx)("stop",{offset:".32",stopColor:"#756aff"}),(0,rn.jsx)("stop",{offset:".55",stopColor:"#3489ff"}),(0,rn.jsx)("stop",{offset:".73",stopColor:"#0ebacb"}),(0,rn.jsx)("stop",{offset:"1",stopColor:"#0ebacb",stopOpacity:"0"})]})}),(0,rn.jsx)("g",{stroke:"url(#"+e+")",strokeWidth:".9",children:Array.from({length:26},(t,n)=>{let r=n/25;return(0,rn.jsx)("path",{opacity:.38+.42*r,d:["M 0 49 C 50 49",58+r*19,69-12*r,98+r*14,28+42*r,"S",142+r*16,53-94*r,173+r*15,58-20*r,"S",230+r*10,23+65*r,254+r*12,40+11*r,"Q 288 46 320 47"].join(" ")},n)})})]})}var We=require("react/jsx-runtime"),Kd=[5,10,25,50,100];function Yd(e){switch(e){case"config":return"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function $a({budget:e}){let[t,n]=(0,cr.useState)(!1),[r,a]=(0,cr.useState)(!1),[o,s]=(0,cr.useState)(""),[i,l]=(0,cr.useState)(""),[u,f]=(0,cr.useState)(""),h=Number(e?.capUsd??0);if((0,cr.useEffect)(()=>{s(String(h))},[h]),e==null)return null;let b=e.locked===!0,g=Number(e.capUsd??0),R=Number(e.spentUsd??0),E=Number(e.remainingUsd??0),B=Number(e.reservedUsd??0),x=g>0?Math.max(0,Math.min(1,R/g)):0,p=b?"danger":e.status==="near"?"warn":"ok",w=t||b,k=r||b,y=async(Z,J)=>{if(i!=="")return{ok:!0,skipped:!0};l(Z),f("");try{let P=await nn(Zt+"/budget",J);return P?.budget!==void 0&&Dt.patch({budget:P.budget}),{ok:!0}}catch(P){return f(P instanceof Error?P.message:String(P)),{ok:!1,error:P}}finally{l("")}},z=Z=>y("set-cap",{action:"set-cap",capUsd:Z}),_=()=>{let Z=Number(o);return!Number.isFinite(Z)||Z<=0||Z>1e5?(f("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):z(Z)},q=Math.max(100,Math.ceil(g)||100),oe=Math.max(1,Math.min(q,Math.round(Number(o)||g||10))),de=(0,We.jsxs)(We.Fragment,{children:[(0,We.jsx)(Ht,{name:"budget",size:16}),(0,We.jsx)("span",{className:"mc-budget-title",children:"\u82B1\u8D39 "+_n(R)+" / "+_n(g)}),(0,We.jsx)("span",{className:"mc-budget-track","aria-hidden":!0,children:(0,We.jsx)("span",{className:"mc-budget-fill",style:{width:x*100+"%"}})}),(0,We.jsx)("span",{className:"mc-budget-remain",children:"\u5269\u4F59 "+_n(E)}),!b&&(0,We.jsx)(Ht,{name:"down",size:14})]});return(0,We.jsxs)("section",{"aria-label":"\u82B1\u8D39\u62A4\u680F",className:"mc-budget","data-tone":p,"data-open":k,children:[b?(0,We.jsx)("div",{className:"mc-budget-head",children:de}):(0,We.jsx)("button",{type:"button",className:"mc-btn mc-budget-head","data-fold":"\u82B1\u8D39","aria-expanded":k,"aria-controls":k?"mc-fold-budget":void 0,onClick:()=>a(!r),children:de}),k?(0,We.jsxs)("div",{id:"mc-fold-budget",className:"mc-fold-body",children:[(0,We.jsxs)("div",{className:"mc-budget-sub",children:[(0,We.jsxs)("span",{children:["\u5B89\u5168\u9884\u7559 ",(0,We.jsx)("strong",{children:_n(B)})]}),(0,We.jsxs)("span",{children:[e.calls??0," \u6B21\u8C03\u7528"]}),(0,We.jsxs)("span",{children:["\u4E0A\u9650\u6765\u81EA",Yd(e.capSource)]})]}),b&&(0,We.jsxs)("div",{className:"mc-warn-body",role:"alert",children:[e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650\u3002",e.lockedCode!=="ledger-corrupt"&&" \u8BF7\u5C06\u4E0A\u9650\u8C03\u81F3\u8DB3\u4EE5\u8986\u76D6\u5DF2\u82B1\u8D39\u548C\u5B89\u5168\u9884\u7559\u7684\u91D1\u989D\uFF0C\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002"]}),w?(0,We.jsxs)(We.Fragment,{children:[e.capSource==="config"?(0,We.jsx)("div",{className:"mc-hint",children:"\u91CD\u542F\u65F6\u4F1A\u6062\u590D\u914D\u7F6E\u4E2D\u7684 capUsd\u3002\u8981\u6C38\u4E45\u8C03\u6574\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\u3002"}):null,(0,We.jsxs)("div",{className:"mc-presets",children:[(0,We.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),Kd.map(Z=>(0,We.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":g===Z,disabled:i!=="",onClick:()=>z(Z),children:`$${Z}`},Z))]}),(0,We.jsx)("div",{className:"mc-hint",children:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09"}),(0,We.jsxs)("div",{className:"mc-cap-row",children:[(0,We.jsx)("input",{type:"range",className:"mc-range","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09\u6ED1\u6746",min:1,max:q,step:1,value:oe,disabled:i!=="",onChange:Z=>s(Z.target.value)}),(0,We.jsx)("div",{className:"mc-cap-input",children:(0,We.jsx)("input",{className:"mc-input",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:o,disabled:i!=="",onChange:Z=>s(Z.target.value)})})]}),(0,We.jsxs)("div",{className:"mc-budget-actions",children:[(0,We.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:i!=="",onClick:()=>_(),children:i==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,We.jsx)(Ia,{size:"sm",disabled:i!=="",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>y("reset",{action:"reset",confirm:!0}).then(Z=>{if(!Z.ok)throw Z.error}),onConfirmError:Z=>f(Z instanceof Error?Z.message:String(Z)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,We.jsxs)("div",{className:"mc-budget-hint",children:[(0,We.jsx)("span",{children:`\u4E0A\u9650 ${_n(g)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,We.jsx)("button",{type:"button",className:"mc-btn",disabled:i!=="",onClick:()=>n(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),(0,We.jsx)("div",{className:"mc-hint",children:"\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u6B64\u63D2\u4EF6\u7684 Muse \u4F1A\u8BDD\u3002\u7EC8\u7AEF\u91CC\u5355\u72EC\u542F\u52A8\u7684 Muse \u4E0D\u53D7\u5F71\u54CD\u3002"})]}):null,u===""?null:(0,We.jsx)("div",{className:"mc-error",role:"alert",children:u})]})}var vn=require("react");var Se=require("react/jsx-runtime"),Ml=[{value:"none",short:"\u65E0"},{value:"minimal",short:"\u6781\u7B80"},{value:"low",short:"\u4F4E"},{value:"medium",short:"\u4E2D"},{value:"high",short:"\u9AD8"},{value:"xhigh",short:"\u8D85\u9AD8"},{value:"max",short:"\u6700\u5927"},{value:"ultra",short:"\u62C9\u6EE1"}],Ua=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09",short:"\u6309\u9700\u5BA1\u6279"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE",short:"\u672A\u5339\u914D\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09",short:"\u5168\u90E8\u5141\u8BB8"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD",short:"\u672A\u5339\u914D\u62D2\u7EDD"}];function jr({id:e,title:t,summary:n,open:r,onToggle:a,children:o}){let s=e.slice(8);return(0,Se.jsxs)("section",{className:"mc-fold","data-open":r,children:[(0,Se.jsxs)("button",{type:"button",className:"mc-btn mc-fold-head","data-fold":t,"aria-expanded":r,"aria-controls":r?e:void 0,onClick:a,children:[(0,Se.jsx)(Ht,{name:s==="workspace"?"folder":s,size:18}),(0,Se.jsx)("span",{className:"mc-fold-title",children:t}),(0,Se.jsx)("span",{className:"mc-fold-summary",title:n,children:n||"\u9ED8\u8BA4"}),(0,Se.jsx)(Ht,{name:"down",size:15})]}),r&&(0,Se.jsx)("div",{className:"mc-fold-body",id:e,children:o})]})}function Ha({sessionId:e,initial:t}){let n=lr(),[r,a]=(0,vn.useState)(""),[o,s]=(0,vn.useState)(""),[i,l]=(0,vn.useState)(null),[u,f]=(0,vn.useState)(""),[h,b]=(0,vn.useState)(!1),[g,R]=(0,vn.useState)(t),[E,B]=(0,vn.useState)(n.session?.workspaceRoot??n.workspacePref??""),[x,p]=(0,vn.useState)(!1),w=v=>{R(g===v?"":v),a(""),v==="workspace"&&B(j??""),(v!=="key"||g==="key")&&f("")},[k,y]=(0,vn.useState)(!1),[z,_]=(0,vn.useState)(""),q=(0,vn.useRef)(null);(0,vn.useEffect)(()=>{document.activeElement===document.body&&q.current&&q.current.querySelector('[aria-expanded="true"]')?.focus({preventScroll:!0})},[x,k,h]),(0,vn.useEffect)(()=>{let v=!0;return fetch(Zt+"/auth",{credentials:"same-origin",cache:"no-store"}).then(ce=>ce.json()).then(ce=>{v&&ce?.ok===!0&&l({envKeyPresent:ce.status?.envKeyPresent===!0,stored:ce.status?.stored===!0})}).catch(()=>{}),()=>{v=!1}},[]);let oe=n.budget,de=Array.isArray(oe?.models)?oe.models:[],Z=n.session?.modelId??null,J=n.modelIdPref??null,P=n.session?.approvalMode,Q=n.status==="running",j=n.session?.workspaceRoot??n.workspacePref??null,F=n.workspacePinned??null,D=Q||n.status==="starting"||n.approvals.length>0||n.questions.length>0,V=P!=null,U=Z??J??de.find(v=>v.isDefault)?.modelId??de[0]?.modelId??"",Le=de.map(v=>({value:v.modelId,label:String(v.modelId)}));U!==""&&!Le.some(v=>v.value===U)&&Le.push({value:U,label:`${U}\uFF08\u5F53\u524D\uFF09`});let we=de.find(v=>v.modelId===U),G=async v=>{if(!(k||D)){y(!0),_("");try{let ce=await nn(Zt+"/workspace",{path:v,sessionId:e});ce.snapshot!==void 0&&(Dt.patch(ce.snapshot),B(ce.snapshot.workspacePref??""))}catch(ce){_(ce instanceof Error?ce.message:String(ce))}finally{y(!1)}}},H=n.effort??n.session?.reasoningEffort??n.effortPref??"",he=async(v,ce)=>{if(!x){p(!0),a("");try{let Ke=await nn(Zt+"/"+v,ce);Ke?.snapshot&&Dt.patch(Ke.snapshot),v==="model"&&s("")}catch(Ke){a(Ke instanceof Error?Ke.message:String(Ke))}finally{p(!1)}}},xe=v=>{v&&v!==U&&!Q&&he("model",{modelId:v})},C=v=>{v!==P&&he("mode",{mode:v})},Me=v=>{v!==H&&he("effort",{effort:v})},Ee=()=>xe(o.trim()),Te=()=>{let v=u.trim();v===""||h||(b(!0),a(""),nn(Zt+"/auth",{action:"set",apiKey:v}).then(ce=>{f(""),ce?.status!==void 0&&l({envKeyPresent:ce.status.envKeyPresent===!0,stored:ce.status.stored===!0})}).catch(ce=>a(ce instanceof Error?ce.message:String(ce))).finally(()=>b(!1)))},tt=()=>{h||(b(!0),a(""),nn(Zt+"/auth",{action:"clear"}).then(v=>{v?.status!==void 0&&l({envKeyPresent:v.status.envKeyPresent===!0,stored:v.status.stored===!0})}).catch(v=>a(v instanceof Error?v.message:String(v))).finally(()=>b(!1)))},Ce=Ua.find(v=>v.value===P)?.short??"",st=Ml.find(v=>v.value===H)?.short??H,pt=i===null?"\u72B6\u6001\u672A\u77E5\u2026":i.envKeyPresent?"\u73AF\u5883\u53D8\u91CF\u5DF2\u8BBE\u7F6E":i.stored?"\u5DF2\u4FDD\u5B58":"\u672A\u4FDD\u5B58";return(0,Se.jsxs)("div",{className:"mc-mode",ref:q,children:[(0,Se.jsx)("div",{className:"mc-section-title",children:"\u5DE5\u4F5C\u73AF\u5883"}),(0,Se.jsxs)("div",{className:"mc-mode-inner",children:[(0,Se.jsx)(jr,{id:"mc-fold-workspace",title:"\u5DE5\u4F5C\u533A",summary:F===null?"\u8DDF\u968F DSH":j,open:g==="workspace",onToggle:()=>w("workspace"),children:(0,Se.jsxs)("form",{className:"mc-fold-body",onSubmit:v=>{v.preventDefault();let ce=E.trim();ce!==""&&ce!==F&&G(ce)},children:[(0,Se.jsx)("input",{className:"mc-input","aria-label":"\u5DE5\u4F5C\u533A\u8DEF\u5F84",placeholder:"\u8F93\u5165\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84",spellCheck:!1,value:E,disabled:k||D,onChange:v=>B(v.target.value)}),(0,Se.jsxs)("div",{className:"mc-opt-row",children:[(0,Se.jsx)("button",{type:"submit",className:"mc-btn mc-primary",disabled:k||D||E.trim()===""||E.trim()===F,children:k?"\u5E94\u7528\u4E2D\u2026":"\u4F7F\u7528\u6B64\u76EE\u5F55"}),F===null?null:(0,Se.jsx)("button",{type:"button",className:"mc-btn",disabled:k||D,onClick:()=>G(null),children:"\u6062\u590D\u8DDF\u968F DSH"})]}),(0,Se.jsx)("div",{className:"mc-mode-hint",children:D?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u66F4\u6362\u76EE\u5F55\u4F1A\u65B0\u5EFA Muse \u4F1A\u8BDD\uFF0C\u9762\u677F\u5386\u53F2\u4F1A\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"}),z===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:z})]})}),(0,Se.jsxs)(jr,{id:"mc-fold-model",title:"\u6A21\u578B",summary:U,open:g==="model",onToggle:()=>w("model"),children:[(0,Se.jsx)("div",{className:"mc-mode-hint",children:Q?"\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u53EF\u4EE5\u5207\u6362\u6A21\u578B\u3002":"\u6BCF\u6B21\u8C03\u7528\u7684\u6700\u9AD8\u9884\u7559\u91D1\u989D"}),(0,Se.jsx)("div",{className:"mc-opt-row mc-models",children:Le.map(v=>{let ce=de.find(qt=>qt.modelId===v.value),Ke=v.value===U;return(0,Se.jsxs)("button",{type:"button",className:"mc-btn","aria-pressed":Ke,"aria-description":ce?"\u6700\u574F\u5355\u6B21\u9884\u7559 "+_n(ce.worstUsd):void 0,title:ce===void 0?v.label:`${v.label} \xB7 \u6700\u574F\u5355\u6B21\u9884\u7559 ${_n(ce.worstUsd)}${ce.priced===!1?" \xB7 \u65E0\u76EE\u5F55\u4EF7\u683C\uFF08\u6309\u6700\u8D35\u9884\u7559\uFF09":""}`,disabled:Q||x,onClick:()=>xe(v.value),children:[(0,Se.jsx)("span",{children:v.label}),ce&&(0,Se.jsxs)("span",{className:"mc-price","aria-hidden":!0,children:[ce.priced===!1?"\u4F30\u7B97 ":"",_n(ce.worstUsd)]}),Ke&&(0,Se.jsx)(Ht,{name:"check",size:16})]},v.value)})}),(0,Se.jsxs)("div",{className:"mc-custom-row",children:[(0,Se.jsx)("input",{className:"mc-input",placeholder:"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D\uFF0C\u5982 muse-ember-1.1","aria-label":"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D",value:o,disabled:Q||x,onChange:v=>s(v.target.value),onKeyDown:v=>{v.key!=="Enter"||v.nativeEvent?.isComposing||(v.preventDefault(),Ee())}}),(0,Se.jsx)("button",{type:"button",className:"mc-btn",disabled:Q||x||o.trim()==="",onClick:()=>Ee(),children:"\u4F7F\u7528\u81EA\u5B9A\u4E49"})]}),(0,Se.jsx)("div",{className:"mc-mode-hint",children:"\u4E0B\u4E00\u8F6E\u4F7F\u7528\u65B0\u6A21\u578B\u3002\u65E7\u7248 Muse \u53EF\u80FD\u4F1A\u91CD\u542F\u4F1A\u8BDD\u3002\u672A\u6807\u4EF7\u7684\u6A21\u578B\u6309\u76EE\u5F55\u6700\u9AD8\u4EF7\u4F30\u7B97\u3002"})]}),V?(0,Se.jsx)(jr,{id:"mc-fold-mode",title:"\u5BA1\u6279\u6A21\u5F0F",summary:Ce,open:g==="mode",onToggle:()=>w("mode"),children:(0,Se.jsx)("div",{className:"mc-opt-row",children:Ua.map(v=>{let ce=v.value===P;return(0,Se.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":ce,title:v.label,disabled:x,onClick:()=>C(v.value),children:v.short},v.value)})})}):null,(0,Se.jsx)(jr,{id:"mc-fold-effort",title:"\u63A8\u7406\u6863\u4F4D",summary:st,open:g==="effort",onToggle:()=>w("effort"),children:(0,Se.jsx)("div",{className:"mc-opt-row",children:Ml.map(v=>{let ce=v.value===H;return(0,Se.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":ce,title:v.value,disabled:x,onClick:()=>Me(v.value),children:v.short},v.value)})})})]}),we&&(0,Se.jsx)("div",{className:"mc-mode-hint mc-reserve",children:"\u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 "+_n(we.worstUsd)}),(0,Se.jsx)("div",{className:"mc-section-title",children:"\u8D26\u6237"}),(0,Se.jsx)("div",{className:"mc-mode-inner",children:(0,Se.jsxs)(jr,{id:"mc-fold-key",title:"Meta API \u5BC6\u94A5",summary:pt,open:g==="key",onToggle:()=>w("key"),children:[(0,Se.jsx)("div",{className:"mc-mode-hint",children:i===null?"\u5BC6\u94A5\u72B6\u6001\u672A\u77E5\u2026":i.envKeyPresent?"\u73AF\u5883\u53D8\u91CF META_API_KEY \u5DF2\u8BBE\u7F6E\uFF08\u4F18\u5148\u4E8E\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF09\u3002":i.stored?"\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF08muse auth\uFF09\u3002":"\u4F7F\u7528\u5DF2\u767B\u5F55\u7684 Muse \u8D26\u53F7\uFF0C\u6216\u5728\u8FD9\u91CC\u7C98\u8D34 API \u5BC6\u94A5\u3002"}),(0,Se.jsxs)("div",{className:"mc-custom-row",children:[(0,Se.jsx)("input",{className:"mc-input",type:"password",placeholder:"\u7C98\u8D34 Meta API \u5BC6\u94A5","aria-label":"Meta API \u5BC6\u94A5",autoComplete:"off",value:u,disabled:h,onChange:v=>f(v.target.value),onKeyDown:v=>{v.key!=="Enter"||v.nativeEvent?.isComposing||(v.preventDefault(),Te())}}),(0,Se.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:h||u.trim()==="",onClick:()=>Te(),children:h?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BC6\u94A5"}),i!==null&&i.stored===!0?(0,Se.jsx)("button",{type:"button",className:"mc-btn mc-stop",disabled:h,onClick:()=>tt(),children:"\u6E05\u9664"}):null]}),(0,Se.jsx)("div",{className:"mc-mode-hint",children:"\u5BC6\u94A5\u901A\u8FC7\u672C\u673A\u6807\u51C6\u8F93\u5165\u4EA4\u7ED9 muse auth\u3002\u4FDD\u5B58\u540E\uFF0C\u4E0B\u6B21\u542F\u52A8\u4F1A\u8BDD\u65F6\u751F\u6548\u3002"})]})}),n.session?.sessionId&&(0,Se.jsxs)("div",{className:"mc-mode-hint mc-reserve",title:n.session.sessionId,children:["\u4F1A\u8BDD ",String(n.session.sessionId).slice(0,8)]}),r&&(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}var Xt=require("react");var ur=require("react");var Pe=require("react/jsx-runtime"),jd=[{icon:"search",label:"\u4E86\u89E3\u9879\u76EE\u7ED3\u6784",prompt:"\u8BF7\u9605\u8BFB\u9879\u76EE\u76EE\u5F55\u548C README\uFF0C\u8BF4\u660E\u4E3B\u8981\u6A21\u5757\u3001\u7A0B\u5E8F\u5165\u53E3\u548C\u672C\u5730\u542F\u52A8\u6B65\u9AA4\u3002"},{icon:"diff",label:"\u5BA1\u67E5\u5F53\u524D\u6539\u52A8",prompt:"\u8BF7\u5BA1\u67E5\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u4EE3\u7801\u6539\u52A8\uFF0C\u4F18\u5148\u6307\u51FA\u53EF\u80FD\u5F15\u5165\u7684\u9519\u8BEF\uFF0C\u6807\u660E\u6587\u4EF6\u548C\u884C\u53F7\u3002"},{icon:"test",label:"\u8865\u5145\u5355\u5143\u6D4B\u8BD5",prompt:"\u8BF7\u68C0\u67E5\u73B0\u6709\u6D4B\u8BD5\uFF0C\u627E\u51FA\u8FD8\u6CA1\u8986\u76D6\u7684\u8FB9\u754C\u60C5\u51B5\uFF0C\u5E76\u4E3A\u5B83\u4EEC\u8865\u5145\u5355\u5143\u6D4B\u8BD5\u3002"}];function El({onChoose:e}){return(0,Pe.jsxs)("div",{className:"mc-empty",children:[(0,Pe.jsx)(Sl,{}),(0,Pe.jsx)("h2",{children:"\u60F3\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F"}),(0,Pe.jsx)("p",{children:"\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\uFF0C\u6216\u5728\u4E0B\u65B9\u8F93\u5165\u4F60\u7684\u60F3\u6CD5\u3002"}),(0,Pe.jsx)("div",{className:"mc-suggestions",children:jd.map(({icon:t,label:n,prompt:r})=>(0,Pe.jsxs)("button",{type:"button",className:"mc-btn",onClick:()=>e(r),title:r,children:[(0,Pe.jsx)(Ht,{name:t,size:17}),n,(0,Pe.jsx)(Ht,{name:"insert",size:15})]},t))})]})}function Rl({text:e,label:t}){let[n,r]=(0,ur.useState)(""),a=(0,ur.useRef)(void 0);(0,ur.useEffect)(()=>()=>clearTimeout(a.current),[]);async function o(){try{await navigator.clipboard.writeText(e),r("\u5DF2\u590D\u5236")}catch{r("\u8BF7\u624B\u52A8\u590D\u5236")}clearTimeout(a.current),a.current=setTimeout(()=>r(""),2100)}return(0,Pe.jsxs)("button",{type:"button",className:"mc-btn mc-copy",title:t,"aria-label":t,onClick:o,children:[(0,Pe.jsx)(Ht,{name:n==="\u5DF2\u590D\u5236"?"check":"copy",size:14}),(0,Pe.jsx)("span",{role:"status",children:n})]})}function Zd({text:e}){return(0,Pe.jsx)("div",{className:"mc-bubble",children:e.split("```").map((t,n)=>{if(n%2===0){let o=(n?t.replace(/^(?:\r?\n){1,2}/,""):t).replace(/(?:\r?\n){1,2}$/,"");return(0,Pe.jsx)("span",{children:o.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g).map((s,i)=>i%2===0?s:s.startsWith("`")?(0,Pe.jsx)("code",{children:s.slice(1,-1)},i):(0,Pe.jsx)("strong",{children:s.slice(2,-2)},i))},n)}let r=t.match(/^([\w+#.-]*)[ \t]*\r?\n/),a=t.slice(r?.[0].length??0).replace(/\r?\n$/,"");return(0,Pe.jsxs)("div",{className:"mc-code",children:[(0,Pe.jsxs)("div",{children:[(0,Pe.jsx)("span",{children:r?.[1]||"\u4EE3\u7801"}),(0,Pe.jsx)(Rl,{text:a,label:"\u590D\u5236\u4EE3\u7801"})]}),(0,Pe.jsx)("pre",{tabIndex:0,children:(0,Pe.jsx)("code",{children:a})})]},n)})})}var Tl=(0,ur.memo)(function({item:t}){let n=String(t.text??""),r=t.status==="inProgress";switch(t.kind){case"userMessage":return(0,Pe.jsx)("div",{className:"mc-item mc-user",children:(0,Pe.jsx)("div",{className:"mc-bubble",children:n})});case"agentMessage":return(0,Pe.jsxs)("article",{className:"mc-item",children:[(0,Pe.jsxs)("div",{className:"mc-who",children:[(0,Pe.jsx)(Wa,{}),"Muse",r?null:(0,Pe.jsx)(Rl,{text:n,label:"\u590D\u5236\u56DE\u590D"})]}),(0,Pe.jsx)(Zd,{text:n})]});case"reasoning":{let a=n||(Array.isArray(t.summary)?t.summary.join(`
`):"");return a?(0,Pe.jsxs)("details",{className:"mc-tool",children:[(0,Pe.jsx)("summary",{children:"\u601D\u8003\u8FC7\u7A0B"}),(0,Pe.jsx)("div",{className:"mc-bubble",children:a})]}):null}case"toolCall":{let a=r?"\u8FD0\u884C\u4E2D":t.status==="completed"?"\u5DF2\u5B8C\u6210":String(t.status??"");return(0,Pe.jsxs)("details",{className:"mc-tool",children:[(0,Pe.jsxs)("summary",{children:[String(t.displayLabel??t.tool??"\u5DE5\u5177")," \xB7 ",a," ",String(t.statusLine??"")]}),t.visibleOutput?(0,Pe.jsx)("pre",{children:String(t.visibleOutput)}):null]})}case"userShell":return(0,Pe.jsxs)("div",{className:"mc-tool",children:[(0,Pe.jsxs)("div",{children:[(0,Pe.jsx)(Ht,{name:"terminal"})," ",String(t.commandText??"")]}),t.exitCode===void 0?null:(0,Pe.jsxs)("div",{children:["exit ",String(t.exitCode)]}),t.visibleOutput?(0,Pe.jsx)("pre",{children:String(t.visibleOutput)}):null]});case"compaction":return(0,Pe.jsx)("div",{className:"mc-hint",children:"\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29"});default:{let a=String(t.fallbackText??n);return a?(0,Pe.jsxs)("div",{className:"mc-item",children:[(0,Pe.jsx)("div",{className:"mc-who",children:String(t.kind)}),(0,Pe.jsx)("div",{className:"mc-bubble",children:a})]}):null}}});var ae=require("react/jsx-runtime"),Jd={idle:"\u7A7A\u95F2",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",error:"\u51FA\u9519",off:"\u5DF2\u5173\u95ED"};function qo(e){return e instanceof Error?e.message:String(e)}function Qd({snapshot:e,sessionId:t,onOpen:n,onSent:r,input:a,draft:o,setDraft:s}){let[i,l]=(0,Xt.useState)(""),[u,f]=(0,Xt.useState)(!1),[h,b]=(0,Xt.useState)(!1),g=(0,Xt.useRef)(!1),R=e.status==="running",E=e.budget?.locked,B=E||e.disconnected||e.status==="starting",x=e.session?.modelId??e.modelIdPref??"\u9ED8\u8BA4\u6A21\u578B",p=Ua.find(z=>z.value===e.session?.approvalMode),w=e.session?.workspaceRoot??e.workspacePref??"",k=w.split(/[\\/]/).filter(Boolean).pop()??"\u8DDF\u968F DSH";async function y(){if(!(g.current||B||!o.trim())){g.current=!0,f(!0),l("");try{await nn(Zt+"/prompt",{text:o.trim(),steer:R,sessionId:t}),s(z=>z===o?"":z),Dt.patch({lastError:null}),r()}catch(z){l(qo(z))}finally{g.current=!1,f(!1)}}}return(0,ae.jsxs)("div",{className:"mc-compose",children:[i||e.lastError?(0,ae.jsx)("div",{className:"mc-error",role:"alert",children:i||String(e.lastError)}):null,(0,ae.jsxs)("div",{className:"mc-context",children:[(0,ae.jsxs)("button",{type:"button",className:"mc-btn","data-shortcut":"workspace",title:w||"\u8DDF\u968F DSH","aria-label":"\u5207\u6362\u5DE5\u4F5C\u533A\uFF0C\u5F53\u524D\u4E3A "+k,onClick:()=>n("workspace"),children:[(0,ae.jsx)(Ht,{name:"folder",size:15}),(0,ae.jsx)("span",{children:k})]}),p&&(0,ae.jsxs)("button",{type:"button",className:"mc-btn","data-shortcut":"mode",onClick:()=>n("mode"),title:p.label,children:[(0,ae.jsx)(Ht,{name:"mode",size:15}),p.short]})]}),(0,ae.jsxs)("div",{className:"mc-editor",children:[(0,ae.jsx)("textarea",{ref:a,rows:2,value:o,"aria-label":"\u7ED9 Muse \u7684\u4EFB\u52A1",disabled:B,placeholder:E?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0C\u8BF7\u5148\u89E3\u9501\u3002":R?"\u8865\u5145\u8FD9\u4E00\u8F6E\u7684\u8981\u6C42\u2026":"\u63CF\u8FF0\u4EFB\u52A1\uFF0C\u6216\u7C98\u8D34\u4EE3\u7801\u2026",onChange:z=>s(z.target.value),onKeyDown:z=>{z.key!=="Enter"||z.shiftKey||z.nativeEvent.isComposing||z.keyCode===229||(z.preventDefault(),z.repeat||y())}}),(0,ae.jsxs)("div",{className:"mc-toolbar",children:[(0,ae.jsxs)("button",{type:"button",className:"mc-btn mc-model","data-shortcut":"model",title:x,"aria-label":"\u5207\u6362\u6A21\u578B\uFF0C\u5F53\u524D\u4E3A "+x,onClick:()=>n("model"),children:[(0,ae.jsx)(Ht,{name:"model"}),(0,ae.jsx)("span",{children:x}),(0,ae.jsx)(Ht,{name:"down",size:13})]}),(0,ae.jsxs)("div",{className:"mc-actions",children:[R&&(0,ae.jsxs)("button",{type:"button",className:"mc-btn mc-stop",disabled:h,onClick:async()=>{b(!0);try{await nn(Zt+"/interrupt")}catch(z){l(qo(z))}finally{b(!1)}},children:[(0,ae.jsx)(Ht,{name:"stop",size:13}),"\u505C\u6B62"]}),(0,ae.jsxs)("button",{type:"button",className:"mc-btn mc-primary mc-send",disabled:B||u||!o.trim(),onClick:y,title:R?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u56DE\u8F66\u53D1\u9001",children:[u?"\u53D1\u9001\u4E2D":R?"\u8865\u5145":"\u53D1\u9001",(0,ae.jsx)(Ht,{name:"up",size:16})]})]})]})]}),(0,ae.jsxs)("div",{className:"mc-foot",children:[e.usage?.usedTokens!=null&&(0,ae.jsxs)("span",{title:"\u4E0A\u4E0B\u6587\u7528\u91CF",children:[Math.round(e.usage.usedTokens/100)/10,"k / ",e.usage.windowTokens?Math.round(e.usage.windowTokens/1e3)+"k":"?"]}),(0,ae.jsx)("span",{children:"\u56DE\u8F66\u53D1\u9001\u3000Shift + \u56DE\u8F66\u6362\u884C"})]})]})}function ef({sessionId:e,snapshot:t}){let[n,r]=(0,Xt.useState)(!1),[a,o]=(0,Xt.useState)("");async function s(){r(!0),o("");try{let i=await nn(Zt+"/enable",{enabled:!0,sessionId:e});i.snapshot&&Dt.patch(i.snapshot)}catch(i){o(qo(i))}finally{r(!1)}}return(0,ae.jsxs)("div",{className:"mc-off",children:[(0,ae.jsx)("h2",{children:t.needsRestart?"\u4F1A\u8BDD\u5DF2\u7ED3\u675F":"Muse Code \u5DF2\u5173\u95ED"}),a||t.lastError?(0,ae.jsx)("div",{className:"mc-error",role:"alert",children:a||String(t.lastError)}):null,(0,ae.jsx)("button",{type:"button",className:"mc-btn mc-primary",onClick:s,disabled:n||t.disconnected,children:n?"\u6B63\u5728\u542F\u52A8\u2026":t.needsRestart?"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD":"\u5F00\u542F Muse \u4F1A\u8BDD"})]})}function Vo(e){let t=lr(),[n,r]=(0,Xt.useState)(""),[a,o]=(0,Xt.useState)(""),[s,i]=(0,Xt.useState)(!1),l=(0,Xt.useRef)(null),u=(0,Xt.useRef)(null),f=(0,Xt.useRef)(null),h=(0,Xt.useRef)(null),b=(0,Xt.useRef)(""),R=(e.useTabInfo??(()=>{}))(),E=t.budget?.locked===!0,B=t.approvals.length+t.questions.length,x=t.status==="running",p=t.items.filter(_=>!Wi.has(_.kind)),w=E?"\u5DF2\u9501\u5B9A":t.disconnected?"\u91CD\u8FDE\u4E2D":Jd[t.status]??"\u5DF2\u5173\u95ED";(0,Xt.useEffect)(()=>{Dt.tabId=R?.tab?.id},[R?.tab?.id]),(0,Xt.useEffect)(()=>{a?f.current?.focus():b.current&&(h.current?.querySelector('[data-shortcut="'+b.current+'"]')??h.current?.querySelector('[data-shortcut="all"]'))?.focus()},[a]),(0,Xt.useEffect)(()=>{(E||B>0)&&o("")},[E,B]);let k=_=>{b.current=_,o(_)},y=()=>{l.current&&(l.current.scrollTop=l.current.scrollHeight),i(!1)};(0,Xt.useEffect)(()=>{!s&&!a&&t.items.length&&y()},[t.items,B,a,s]),(0,Xt.useEffect)(()=>{let _=l.current;if(!_||s||a||!p.length||typeof ResizeObserver>"u")return;let q=new ResizeObserver(()=>{_.scrollTop=_.scrollHeight});return q.observe(_),()=>q.disconnect()},[s,a,p.length,t.enabled]);let z=_=>{r(q=>q.trim()?q+`
`+_:_),u.current?.focus()};return(0,ae.jsxs)("div",{className:"mc-root",onKeyDown:_=>{_.key==="Escape"&&a&&!_.nativeEvent.isComposing&&(_.stopPropagation(),o(""))},children:[a&&(0,ae.jsxs)("div",{className:"mc-settings",children:[(0,ae.jsxs)("div",{className:"mc-head",children:[(0,ae.jsx)("button",{className:"mc-btn mc-back",type:"button",ref:f,"aria-label":"\u8FD4\u56DE\u4F1A\u8BDD",onClick:()=>o(""),children:(0,ae.jsx)(Ht,{name:"back",size:19})}),(0,ae.jsx)("strong",{children:"\u4F1A\u8BDD\u8BBE\u7F6E"}),(0,ae.jsx)("button",{className:"mc-btn mc-settings-btn",type:"button",onClick:()=>o(""),children:"\u5B8C\u6210"})]}),(0,ae.jsx)(Ha,{sessionId:e.sessionId,initial:a})]}),(0,ae.jsxs)("div",{className:"mc-chat",ref:h,hidden:!!a,children:[(0,ae.jsxs)("div",{className:"mc-head",children:[(0,ae.jsx)(Wa,{}),(0,ae.jsx)("strong",{children:"Muse Code"}),(0,ae.jsx)("span",{role:"status",className:"mc-status","data-status":E||t.disconnected?"error":t.status,children:w}),B>0&&(0,ae.jsx)("span",{className:"dsw-mc-badge",children:B}),(0,ae.jsxs)("button",{type:"button",className:"mc-btn mc-settings-btn","data-shortcut":"all","aria-label":"\u4F1A\u8BDD\u8BBE\u7F6E",title:"\u4F1A\u8BDD\u8BBE\u7F6E",onClick:()=>k("all"),children:[(0,ae.jsx)(Ht,{name:"settings",size:18}),(0,ae.jsx)("span",{children:"\u8BBE\u7F6E"})]})]}),(0,ae.jsx)($a,{budget:t.budget}),t.enabled?(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)(Ga,{}),B>0&&(0,ae.jsxs)("div",{className:"mc-attention",children:[t.approvals.map(_=>(0,ae.jsx)(_a,{approval:_},_.approvalId)),t.questions.map(_=>(0,ae.jsx)(Oa,{question:_},_.userInputId))]}),(0,ae.jsxs)("div",{className:"mc-history",children:[(0,ae.jsxs)("div",{className:"mc-scroll",ref:l,role:"log","aria-label":"Muse \u4F1A\u8BDD",onScroll:({currentTarget:_})=>{i(_.scrollHeight-_.scrollTop-_.clientHeight>60)},children:[p.length===0&&!x&&!E&&!B&&(0,ae.jsx)(El,{onChoose:z}),p.map(_=>(0,ae.jsx)(Tl,{item:_},_.itemId)),x&&(0,ae.jsxs)("div",{className:"mc-live",role:"status",children:[(0,ae.jsx)("span",{className:"dsw-mc-spinner"}),B?"\u7B49\u5F85\u4F60\u7684\u56DE\u590D":"Muse \u6B63\u5728\u5904\u7406\u2026"]})]}),s&&(0,ae.jsxs)("button",{type:"button",className:"mc-btn mc-jump",onClick:y,children:[(0,ae.jsx)(Ht,{name:"jump",size:14}),"\u56DE\u5230\u6700\u65B0"]})]}),(0,ae.jsx)(Qd,{snapshot:t,draft:n,setDraft:r,input:u,sessionId:e.sessionId,onOpen:k,onSent:y})]}):!E&&(0,ae.jsx)(ef,{sessionId:e.sessionId,snapshot:t})]})]})}var Cl=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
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
`;var Al=`.dsw-mc-toggle-wrap { display: inline-flex; align-items: center; }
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
`;var Kn=require("react/jsx-runtime"),Ll="conversation.input.left",rf="dsh-muse-code-toggle",Pl="muse-code",Bl="muse-code",Fl="dsh-muse-code/panel.css";function af(){return(0,Kn.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,Kn.jsx)("path",{d:"M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,Kn.jsx)("circle",{cx:13.1,cy:12.4,r:1.2,fill:"currentColor"})]})}function zl(e){let t=lr(),[n,r]=(0,gr.useState)(!1),[a,o]=(0,gr.useState)(""),s=t.enabled===!0,i=t.approvals.length+t.questions.length,l=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,u=e?.sessionId;(0,gr.useEffect)(()=>{Dt.openPanel=()=>Zr(),Dt.closePanel=()=>Nl(),t.enabled&&Zr()},[]);let f=(0,gr.useCallback)(()=>{if(n)return Promise.resolve();if(l&&!s)return Zr(),Promise.resolve();let b=!s;return r(!0),o(""),nn(Zt+"/enable",{enabled:b,sessionId:u}).then(g=>{let R=g?.snapshot;R!==void 0&&Dt.set({...Dt.get(),...R}),b?Zr():Nl()}).catch(g=>{let R=g instanceof Error?g.message:String(g);o(R),Dt.patch({lastError:R}),Zr()}).finally(()=>r(!1))},[n,s,u,l]),h=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":a!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${a}`:l?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":s?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,Kn.jsx)("span",{className:"dsw-mc-toggle-wrap",children:(0,Kn.jsxs)(fr,{size:"sm","aria-pressed":s,title:h,disabled:n,icon:n?(0,Kn.jsx)("span",{className:"dsw-mc-spinner"}):(0,Kn.jsx)(af,{}),iconPosition:"start",...l?{material:"tinted",className:"bg-rose-600 text-white"}:s?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>f(),children:["Muse",i>0?(0,Kn.jsx)("span",{className:"dsw-mc-badge",children:String(i)}):null]})})}function Zr(){try{Ko.get("sidebarRight")?.openTab?.(Bl,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function Nl(){try{let e=Ko.get("sidebarRight");Dt.tabId!==void 0&&e?.close?.(Dt.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var Ko;function of(){if(document.getElementById(Fl)!==null)return()=>{};let e=document.createElement("style");return e.id=Fl,e.textContent=Cl+`
`+Al,document.head.appendChild(e),()=>{e.remove()}}function sf(e){Ko=e,e.effect(of,"muse-code styles"),e.effect(()=>()=>{Dt.source?.close(),Dt.source=void 0},"muse-code sse"),e.slots.inject(Ll,()=>e.slots.register({name:Ll,id:rf,order:-100},zl)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:Pl,kind:Bl,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:Pl,inject:t=>({sessionId:t})},Vo))}var lf=["slots"],cf={store:Dt,Toggle:zl,Panel:Vo,ApprovalCard:_a,QuestionCard:Oa,BudgetBar:$a,SandboxNotice:Ga,SettingsStrip:Ha};

return module.exports;}})
