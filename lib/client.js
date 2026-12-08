window.__ModuleLoader__.load({id:'dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var yl=Object.create;var Hr=Object.defineProperty;var kl=Object.getOwnPropertyDescriptor;var Sl=Object.getOwnPropertyNames;var Ml=Object.getPrototypeOf,El=Object.prototype.hasOwnProperty;var Ca=(e,t)=>()=>(e&&(t=e(e=0)),t);var _o=(e,t)=>{for(var n in t)Hr(e,n,{get:t[n],enumerable:!0})},Io=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Sl(t))!El.call(e,a)&&a!==n&&Hr(e,a,{get:()=>t[a],enumerable:!(r=kl(t,a))||r.enumerable});return e};var Oo=(e,t,n)=>(n=e!=null?yl(Ml(e)):{},Io(t||!e||!e.__esModule?Hr(n,"default",{value:e,enumerable:!0}):n,e)),Rl=e=>Io(Hr({},"__esModule",{value:!0}),e);var Ws={};_o(Ws,{announce:()=>jc,prepareAnnouncements:()=>Yc,setAnnouncer:()=>Kc});function Kc(e){la=e}function Ya(e,t){let n=Gs.get(e);n||Gs.set(e,n={});let r=n[t];if(r?.isConnected)return r;let a=e.createElement("div");return a.setAttribute("role",t==="assertive"?"alert":"status"),a.setAttribute("aria-live",t),a.setAttribute("aria-atomic","true"),a.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),a.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(a),n[t]=a,a}function Yc(e){la||!e.body||(Ya(e,"polite"),Ya(e,"assertive"))}function jc(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(la)return la(e,t);if(!n?.body)return;let r=Ya(n,t);r.textContent="",clearTimeout($s[t]),$s[t]=setTimeout(()=>{r.textContent=e},100)}var Gs,la,$s,Us=Ca(()=>{Gs=new WeakMap,$s={}});function ci(e){if(Ja.has(e))return Ja.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return Ja.set(e,n),n}function ou(e,t,n){if(!e.head)return;let r=e.defaultView;ci(e)===""&&r&&"adoptedStyleSheets"in e?iu(e,r,t,n):su(e,t,n)}function su(e,t,n){let r=e.getElementById(t);if(r){if(Qa.get(r)===n)return;r.textContent!==n&&(r.textContent=n),Qa.set(r,n);return}let a=e.createElement("style");a.id=t;let o=ci(e);o&&(a.nonce=o),a.textContent=n,Qa.set(a,n);let i=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');i.length?i[i.length-1].after(a):e.head.prepend(a)}function iu(e,t,n,r){let a=li().get(e);a||li().set(e,a=new Map);let o=a.get(n);o||a.set(n,o={sheet:new t.CSSStyleSheet,css:""}),o.css!==r&&(o.sheet.replaceSync(r),o.css=r),e.adoptedStyleSheets.includes(o.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,o.sheet])}function ui(e){ou(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var li,Ja,Qa,di=Ca(()=>{li=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,Ja=new WeakMap;Qa=new WeakMap});function fi(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function hi(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var pi=Ca(()=>{});var Jd={};_o(Jd,{__test:()=>Zd,apply:()=>Yd,inject:()=>jd});module.exports=Rl(Jd);var rt=require("react");var ln=require("react"),Bs=require("react-dom");var It=require("react");var yr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function Yn(e,t){let n=[],r=0,a=0;for(let o=0;o<e.length;o++){let i=e[o];i==="("?r++:i===")"?r--:i===t&&r===0&&(n.push(e.slice(a,o)),a=o+1)}return n.push(e.slice(a)),n.map(o=>o.trim()).filter(Boolean)}var kr=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function ir(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?kr(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Pa(e,t,n){let[r,a,o,i]=Yn(e," ");return i?[r==="right"?t-ir(a,t):ir(a,t),o==="bottom"?n-ir(i,n):ir(i,n)]:((r==="top"||r==="bottom"||a==="left"||a==="right")&&([r,a]=[a,r]),[ir(r,t),ir(a,n)])}var Go=new WeakMap;function lr(e,t=""){let n=Go.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let o=a.getContext("2d",{willReadFrequently:!0});o&&(o.drawImage(e,0,0,1,1),o.getImageData(0,0,1,1),r=!0)}catch{}return Go.set(e,{key:t,ok:r}),r}var Aa=new WeakMap;function Fa(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Aa.get(e);if(!n){let r=n=new Set;Aa.set(e,r),e.addEventListener("load",()=>{Aa.delete(e),r.forEach(a=>a())},{once:!0})}return n.add(t),!1}var Tl=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},Xr=new Map;function Ko(e){let t=Xr.get(e);return t||(Xr.size>200&&Xr.clear(),t=new Image,Tl(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,Xr.set(e,t)),t}function $o(e,t,n,r,a,o,i){let s=i.objectFit,c=a.w,u=a.h;if(s!=="fill"){let v=Math.min(a.w/n,a.h/r),C=s==="cover"?Math.max(a.w/n,a.h/r):s==="none"?1:s==="scale-down"?Math.min(1,v):v;c=n*C,u=r*C}let[h,f]=Pa(i.objectPosition,a.w-c,a.h-u),b=o>0||c>a.w+.5||u>a.h+.5;b&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o),e.clip()),e.drawImage(t,a.x+h,a.y+f,c,u),b&&e.restore()}var Wo=new WeakMap,Uo=!1;function Cl(e,t,n,r,a,o){if(Uo)return;let i=`${n}|${o}|${Math.round(r.w)}x${Math.round(r.h)}`,s=Wo.get(t);if(!s||s.key!==i){let c=t.cloneNode(!0),u=[t,...t.querySelectorAll("*")],h=[c,...c.querySelectorAll("*")];u.forEach((b,v)=>{let C=getComputedStyle(b),T=h[v];T.removeAttribute("class"),T.style.fill=C.fill,T.style.stroke=C.stroke,T.style.animation="none"}),c.setAttribute("xmlns","http://www.w3.org/2000/svg"),c.setAttribute("width",String(r.w)),c.setAttribute("height",String(r.h)),c.style.color=n;let f=new Image;f.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(c))}`,s={key:i,image:f},Wo.set(t,s)}Fa(s.image,a)&&(lr(s.image)?e.drawImage(s.image,r.x,r.y,r.w,r.h):Uo=!0)}function Ho(e,t){let n=[];for(let r of e){let a=Yn(r," "),o=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)o.unshift(a.pop());if(!a.length)continue;let i=a.join(" ").replace(/currentcolor/gi,t);o.length||n.push({color:i,at:null,px:!1});for(let s of o)n.push({color:i,at:parseFloat(s),px:s.endsWith("px")})}return n.length>1?n:null}function Al(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let a=!!r[1],o=Yn(r[3],","),i=o[0]??"",s=i.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),c=s===""&&i!=="";if(r[2]==="linear"){let C=Math.PI,T="",L=c;if(/^to\s/.test(s)){let m=/top/.test(s)?"t":/bottom/.test(s)?"b":"",x=/left/.test(s)?"l":/right/.test(s)?"r":"";m&&x?T=m+x:C={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[m||x]??Math.PI,L=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(s)){let m=parseFloat(s);C=s.endsWith("turn")?m*Math.PI*2:s.endsWith("grad")?m*Math.PI/200:s.endsWith("rad")?m:m*Math.PI/180,L=!0}let w=Ho(L?o.slice(1):o,t);return w&&{kind:"linear",repeating:a,stops:w,angle:C,corner:T}}let u=c||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s),[h="",f="center"]=u?s.split(/\s*\bat\s+/):[],b=h.match(/-?[\d.]+(px|%)/g)??[],v=Ho(u?o.slice(1):o,t);return v&&{kind:"radial",repeating:a,stops:v,circle:/circle/.test(h)||b.length===1,extent:/(closest|farthest)-(side|corner)/.exec(h)?.[0]??"farthest-corner",size:b,at:f}}var qr=new Map;function Ll(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=qr.get(n);return r||(qr.size>300&&qr.clear(),r=Yn(t,",").map(a=>Al(a,e.color)),qr.set(n,r)),r}function Xo(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function qo(e,t,n,r=1){let a=e.map(h=>h.at===null?null:h.px?h.at/Math.max(t,1e-6):h.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let h=1;h<a.length;h++){if(a[h]===null){let f=h;for(;a[f]===null;)f++;let b=a[h-1],v=Math.max(a[f],b);for(let C=h;C<f;C++)a[C]=b+(v-b)*(C-h+1)/(f-h+1)}a[h]=Math.max(a[h],a[h-1])}let o=[];e.forEach((h,f)=>{let b=a[f],v=e[f-1],C=e[f+1],T=!yr(h.color),L=T&&!!v&&yr(v.color),w=T&&!!C&&yr(C.color);L&&o.push([b,Xo(v.color)]),w&&o.push([b,Xo(C.color)]),!L&&!w&&o.push([b,h.color])});let i=o[0][0],s=o[o.length-1][0],c=s-i;if(n&&c>1e-4){let h=Math.floor(-i/c),f=Math.ceil((r-i)/c)-h;if(f>200)return null;let b=o;o=[];for(let v=h;v<h+f;v++)for(let[C,T]of b)o.push([C+v*c,T]);i+=h*c,s=i+f*c}let u=Math.max(s-i,.02/Math.max(t,1e-6));return{from:i,to:i+u,stops:o.map(([h,f])=>[Math.min(1,Math.max(0,(h-i)/u)),f])}}function Pl(e,t,n,r){if(t.kind==="linear"){let C=t.angle;if(t.corner){let K=Math.atan2(r,n);C={tr:K,br:Math.PI-K,bl:Math.PI+K,tl:-K}[t.corner]??K}let T=Math.sin(C),L=Math.cos(C),w=Math.abs(n*T)+Math.abs(r*L),m=qo(t.stops,w,t.repeating);if(!m)return;let x=K=>n/2+T*w*(K-.5),g=K=>r/2-L*w*(K-.5),y=e.createLinearGradient(x(m.from),g(m.from),x(m.to),g(m.to));for(let[K,G]of m.stops)y.addColorStop(K,G);e.fillStyle=y,e.fillRect(0,0,n,r);return}let[a,o]=Pa(t.at,n,r),i=[Math.abs(a),Math.abs(n-a)],s=[Math.abs(o),Math.abs(r-o)],c=t.extent.startsWith("closest")?Math.min:Math.max,u=c(...i),h=c(...s);if(t.size.length?(u=kr(t.size[0],n),h=t.size[1]?kr(t.size[1],r):u):t.circle?u=h=t.extent.endsWith("corner")?Math.hypot(u,h):c(u,h):t.extent.endsWith("corner")&&(u*=Math.SQRT2,h*=Math.SQRT2),u<.01||h<.01)return;let f=qo(t.stops,u,t.repeating,Math.hypot(Math.max(...i)/u,Math.max(...s)/h));if(!f)return;let b=Math.max(0,u*f.from),v=e.createRadialGradient(0,0,b,0,0,Math.max(u*f.to,b+.001));for(let[C,T]of f.stops)v.addColorStop(C,T);e.save(),e.translate(a,o),e.scale(1,h/u),e.fillStyle=v,e.fillRect(-a,-o*u/h,n,r*u/h),e.restore()}function Fl(e,t,n,r,a){let o=Ll(t),i=Yn(t.backgroundSize,","),s=Yn(t.backgroundPosition,","),c=Yn(t.backgroundRepeat,",");for(let u=o.length-1;u>=0;u--){let h=o[u];if(!h)continue;let f=null,b=n.w,v=n.h;if(h.kind==="url"){if(f=Ko(h.src),!Fa(f,a)||!lr(f))continue;b=f.naturalWidth,v=f.naturalHeight}let C=i[u%i.length]??"auto";if(C==="cover"||C==="contain"){let Q=(C==="cover"?Math.max:Math.min)(n.w/b,n.h/v);b*=Q,v*=Q}else{let[Q="auto",D="auto"]=Yn(C," "),Z=b/v;Q!=="auto"&&(b=kr(Q,n.w)),D!=="auto"&&(v=kr(D,n.h)),f&&Q!=="auto"&&D==="auto"&&(v=b/Z),f&&Q==="auto"&&D!=="auto"&&(b=v*Z)}if(!(b>=.5&&v>=.5))continue;let[T,L]=Pa(s[u%s.length]??"0% 0%",n.w-b,n.h-v),w=c[u%c.length]??"repeat",[m,x=m]=w.split(" "),g=w!=="repeat-y"&&m!=="no-repeat",y=w!=="repeat-x"&&x!=="no-repeat",K=n.x+T,G=n.y+L,J=g?Math.floor((r.x-K)/b):0,ne=g?Math.floor((r.x+r.w-K-.01)/b):0,we=y?Math.floor((r.y-G)/v):0,ve=y?Math.floor((r.y+r.h-G-.01)/v):0;if(!((ne-J+1)*(ve-we+1)>400))try{for(let Q=we;Q<=ve;Q++)for(let D=J;D<=ne;D++)e.save(),e.translate(K+D*b,G+Q*v),f?e.drawImage(f,0,0,b,v):Pl(e,h,b,v),e.restore()}catch{e.restore()}}}function Nl(e,t,n,r,a,o,i,s){let c=t.textContent??"",u=c.replace(/\s+/g," ").trim();if(!u)return;s.selectNodeContents(t);let h=[...s.getClientRects()].filter(x=>x.width>.5);if(!h.some(i))return;let f=n.textTransform;f==="uppercase"?u=u.toLocaleUpperCase(o):f==="lowercase"?u=u.toLocaleLowerCase(o):f==="capitalize"&&(u=u.replace(/(^|\s)(\S)/g,(x,g,y)=>g+y.toUpperCase()));let b=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=b?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let v=e.measureText("Hg\u0130\u015F"),C=v.fontBoundingBoxAscent,T=v.fontBoundingBoxDescent,L=e.measureText(" ").width,w=u.split(" "),m=0;h.forEach((x,g)=>{let y="";if(g===h.length-1)y=w.slice(m).join(" ");else for(;m<w.length;){let J=y?`${y} ${w[m]}`:w[m];if(y&&e.measureText(J).width>x.width+1)break;y=J,m++}if(!y||!i(x))return;let K=g===0&&!b&&/^\s/.test(c)&&x.width-e.measureText(y).width>L*.5?L:0,G=x.top-a+(x.height-(C+T))/2+C;e.fillText(y,x.left-r+K,G)})}var qn;function Bl(e,t,n,r){let a=e.getTransform(),o=a.a,i=a.d,s=Math.max(0,Math.floor(t.x*o+a.e)),c=Math.max(0,Math.floor(t.y*i+a.f)),u=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o+a.e))-s,h=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*i+a.f))-c;if(u<1||h<1)return;let f=Math.ceil(r*o*3);qn??=document.createElement("canvas"),qn.width=u+2*f,qn.height=h+2*f;let b=qn.getContext("2d");b&&(b.imageSmoothingEnabled=!1,b.drawImage(e.canvas,s,c,u,h,f,f,u,h),b.drawImage(qn,f,f,1,h,0,f,f,h),b.drawImage(qn,f+u-1,f,1,h,f+u,f,f,h),b.drawImage(qn,0,f,u+2*f,1,0,0,u+2*f,f),b.drawImage(qn,0,f+h-1,u+2*f,1,0,f+h,u+2*f,f),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(s,c,u,h),e.filter=`blur(${r*o}px)`,e.drawImage(qn,s-f,c-f),e.restore())}function zl(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function Dl(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let T=new Path2D;return T.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),T}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[a,o=""]=r[1].split(/\s+round\s+/),i=(T,L)=>T.endsWith("%")?parseFloat(T)/100*L:parseFloat(T)||0,s=a.trim().split(/\s+/),c=i(s[0],t.h),u=i(s[1]??s[0],t.w),h=i(s[2]??s[0],t.h),f=i(s[3]??s[1]??s[0],t.w),b=Math.max(0,t.w-f-u),v=Math.max(0,t.h-c-h),C=new Path2D;return C.roundRect(t.x+f,t.y+c,b,v,Math.min(o?i(o.trim().split(/\s+/)[0],Math.min(b,v)):0,b/2,v/2)),C}var Vo=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,La;function _l(e){if(La?.of===e)return La.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return La={of:e,is:t},t}function Rn(e,t,n){let{origin:r,region:a,pinnedIn:o,skip:i,onStale:s,cacheKey:c=document.documentElement.className,found:u}=n,h=r.left,f=r.top,b=[],v=m=>!a||m.right>a.left&&m.left<a.right&&m.bottom>a.top&&m.top<a.bottom,C=_l(document.documentElement.lang),T=document.createRange(),L=(m,x,g=!1,y=getComputedStyle(m),K)=>{if(i?.(m)||y.display==="none"||y.visibility==="hidden")return;let G=x*Number(y.opacity);if(G<.01)return;if(!g&&m!==t&&(y.position==="fixed"||y.position==="sticky")){b.push({element:m,opacity:x}),u?.pinned.push(m);return}let J=()=>{let Q=/flex|grid/.test(y.display),D=[];for(let Z of m.childNodes){if(!(Z instanceof Element)){D.push({node:Z,childStyle:null,layer:1,z:0});continue}let V=getComputedStyle(Z),P;if(V.position!=="fixed"&&V.position!=="sticky"&&V.display!=="contents"&&(P=Z.getBoundingClientRect(),Vo(P)||!v(P)))continue;let[z,H]=zl(V,Q);D.push({node:Z,childStyle:V,layer:z,z:H,rect:P})}D.sort((Z,V)=>Z.layer-V.layer||Z.z-V.z);for(let{node:Z,childStyle:V,rect:P}of D)V?L(Z,G,!1,V,P):Z.nodeType===Node.TEXT_NODE&&(e.globalAlpha=G,Nl(e,Z,y,h,f,C,v,T))};if(y.display==="contents"){J();return}let ne=K??m.getBoundingClientRect();if(Vo(ne)||!v(ne))return;if(u){if(g)u.touched=!0;else if(!u.loose){let Q=m.style;u.loose=y.animationName!=="none"||y.backgroundImage!=="none"&&y.backgroundAttachment.includes("fixed")||!!Q&&!!(Q.transform||Q.translate||Q.rotate||Q.scale)}}let we={x:ne.left-h,y:ne.top-f,w:ne.width,h:ne.height},ve=Dl(y.clipPath,we);ve&&(e.save(),e.clip(ve));try{w(m,y,ne,we,G,J)}finally{ve&&e.restore()}},w=(m,x,g,y,K,G)=>{let J=Math.min(parseFloat(x.borderTopLeftRadius)||0,g.width/2,g.height/2),ne=/blur\(([\d.]+)px\)/.exec(x.backdropFilter);ne&&Bl(e,y,J,Number(ne[1])),e.globalAlpha=K;let we=x.backgroundClip!=="text";if(we&&yr(x.backgroundColor)&&(e.beginPath(),e.roundRect(y.x,y.y,y.w,y.h,J),e.fillStyle=x.backgroundColor,e.fill()),we&&x.backgroundImage!=="none"){let D={...y};a&&(D.x=Math.max(y.x,a.left-h),D.y=Math.max(y.y,a.top-f),D.w=Math.min(y.x+y.w,a.right-h)-D.x,D.h=Math.min(y.y+y.h,a.bottom-f)-D.y);let Z=x.backgroundAttachment.includes("fixed")?{x:-h,y:-f,w:innerWidth,h:innerHeight}:y;e.save(),e.beginPath(),e.roundRect(y.x,y.y,y.w,y.h,J),e.clip(),Fl(e,x,Z,D,s),e.restore()}let ve=parseFloat(x.borderTopWidth)||0;if(ve>0&&x.borderTopStyle!=="none"&&yr(x.borderTopColor)&&(e.beginPath(),e.roundRect(y.x+ve/2,y.y+ve/2,y.w-ve,y.h-ve,Math.max(0,J-ve/2)),e.lineWidth=ve,e.strokeStyle=x.borderTopColor,e.setLineDash(x.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),m instanceof SVGSVGElement){Cl(e,m,x.color,y,s,c);return}if(m instanceof HTMLCanvasElement){m.width&&m.height&&lr(m)&&e.drawImage(m,y.x,y.y,y.w,y.h);return}if(m instanceof HTMLImageElement){let D=m.currentSrc||m.src;if(!D)return;let Z=m.complete&&m.naturalWidth&&lr(m,D)?m:Ko(D);Fa(Z,s)&&lr(Z,D)&&$o(e,Z,Z.naturalWidth,Z.naturalHeight,y,J,x);return}if(m instanceof HTMLVideoElement){m.readyState>=2&&m.videoWidth&&lr(m,m.currentSrc)&&$o(e,m,m.videoWidth,m.videoHeight,y,J,x);return}let Q=m!==t&&x.overflow!=="visible"&&m!==document.body&&m!==document.documentElement;Q&&(e.save(),e.beginPath(),e.roundRect(y.x,y.y,y.w,y.h,J),e.clip()),G(),Q&&e.restore()};L(t,1);for(let m=0;m<b.length;m++){if(o){let x=b[m].element.getBoundingClientRect();if(!(x.right>o.left&&x.left<o.right&&x.bottom>o.top&&x.top<o.bottom))continue}L(b[m].element,b[m].opacity,!0)}e.globalAlpha=1}function cr(e,t,n,r,a){Rn(e,t,{...a,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}function At(e,t,{omega:n,zeta:r},a){let o=e.x-t;if(r>.9995){let c=e.v+n*o,u=Math.exp(-n*a);e.x=t+(o+c*a)*u,e.v=(e.v-n*c*a)*u}else{let c=n*Math.sqrt(1-r*r),u=(e.v+r*n*o)/c,h=Math.exp(-r*n*a),f=Math.cos(c*a),b=Math.sin(c*a),v=(o*f+u*b)*h;e.x=t+v,e.v=h*c*(u*f-o*b)-r*n*v}let i=Math.max(1,Math.abs(t)),s=Math.abs(e.x-t)<5e-4*i&&Math.abs(e.v)<.005*i;return s&&(e.x=t,e.v=0),!s}var Sr={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Qe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Ba={...Sr,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Il={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Yo={...Sr,stack:3.5,hold:.5},tf={...Ba,stack:Yo.stack,hold:Yo.hold},on={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Qt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},ht={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Gn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function za(e){return Gn.on?Math.min(Math.max(Gn.reach*e,Gn.reachMin),Math.max(Gn.reachMin,Gn.reachMax)):0}var Pn={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Na=new WeakSet;var Jo=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function jo(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var at=(e,t,n)=>e+(t-e)*n,U=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),yn=(e,t,n)=>{let r=U((n-e)/(t-e));return r*r*(3-2*r)},Vn=(e,t,n)=>[at(e[0],t[0],n),at(e[1],t[1],n),at(e[2],t[2],n)],Mr=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Ol=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function $n(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(Ol(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var ur=120,Zo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Gl=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,$l=`#version 300 es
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
`;function Wl(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(l,d)=>{let R=t.createShader(l);return R?(t.shaderSource(R,d),t.compileShader(R),R):null},r=n(t.VERTEX_SHADER,Gl),a=n(t.FRAGMENT_SHADER,$l),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){for(let l of[r,a])t.getShaderParameter(l,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(l));return null}t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let i=t.getAttribLocation(o,"a");t.enableVertexAttribArray(i),t.vertexAttribPointer(i,2,t.FLOAT,!1,0,0);let s=()=>{let l=document.createElement("canvas");return{canvas:l,ctx:l.getContext("2d")}},c=l=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,l?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},u=l=>{let d=t.createTexture();return t.bindTexture(t.TEXTURE_2D,d),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),c(l),l&&t.generateMipmap(t.TEXTURE_2D),d},h=s(),f=(l,d,R,S)=>{let p=d.width,M=d.height;if(!l.tex||l.w!==p||l.h!==M?(l.tex&&t.deleteTexture(l.tex),l.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,l.tex),c(R),t.texStorage2D(t.TEXTURE_2D,R?Math.floor(Math.log2(Math.max(p,M)))+1:1,t.RGBA8,p,M),l.w=p,l.h=M,S=null):t.bindTexture(t.TEXTURE_2D,l.tex),S&&h.ctx){let A=Math.min(p,Math.max(h.canvas.width,S.w)),W=Math.min(M,Math.max(h.canvas.height,S.h));(h.canvas.width!==A||h.canvas.height!==W)&&(h.canvas.width=A,h.canvas.height=W),S={x:Math.min(S.x,p-A),y:Math.min(S.y,M-W),w:A,h:W};let I=h.ctx;I.globalCompositeOperation="copy",I.imageSmoothingEnabled=!1,I.drawImage(d,S.x,S.y,S.w,S.h,0,0,S.w,S.h),t.texSubImage2D(t.TEXTURE_2D,0,S.x,M-S.y-S.h,t.RGBA,t.UNSIGNED_BYTE,h.canvas)}else S=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,d);return R&&t.generateMipmap(t.TEXTURE_2D),S??null},b=s(),v=s();if(!b.ctx||!v.ctx)return null;let C=12,T=new Map,L=0,w=(l,d)=>{let R=s();return R.canvas.width=l,R.canvas.height=d,R},m=(l,d,R,S)=>{let p=`${l}x${d}|${R}x${S}`,M=T.get(p);if(!M){if(T.size>=C){let A="",W=1/0;for(let[Y,F]of T)F.used<W&&([A,W]=[Y,F.used]);let I=T.get(A);for(let Y of I?[I.back,I.front]:[])Y&&(Y.canvas.width=Y.canvas.height=0);T.delete(A)}T.set(p,M={back:w(l,d),front:null,used:0})}return R&&!M.front&&(M.front=w(R,S)),M.used=++L,M},x={most:2},g=(l,d)=>{let R=l.refraction;if(!R||l.blob?.material||U(R.blurMix??1)<1)return 0;let S=Math.max(0,R.blur??0)*Math.min(1,Math.max(.05,l.tune?.frostEdge??1))*d;return S>0?U(Math.floor(Math.log2(S*.8)-.5),0,x.most):0},y=new Map,K=s();if(!K.ctx)return null;let G=[],J=new Map,ne=.5,we=400,ve=2e3,Q=!1,D=!1,Z={back:u(!0),front:u(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Z.front),t.activeTexture(t.TEXTURE0);let V=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(o,"uBack"),0),t.uniform1i(t.getUniformLocation(o,"uFront"),1),t.uniform1i(t.getUniformLocation(o,"uAround"),2);let P={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(o,"uFrostPic"),3);let z=t.getUniformLocation(o,"uFrostPass"),H=0,B={tex:null,fbo:null,w:0,h:0,broken:!1},ke=(l,d)=>{if(B.broken)return!1;if(B.tex&&B.w>=l&&B.h>=d)return!0;let R=Math.max(B.w,l),S=Math.max(B.h,d);return B.tex&&t.deleteTexture(B.tex),B.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,B.tex),c(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,R,S),B.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,B.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,B.tex,0),B.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),B.w=R,B.h=S,!B.broken},fe=new Map,O=l=>(fe.has(l)||fe.set(l,t.getUniformLocation(o,l)),fe.get(l)??null),q=[],he=[],ge=[],E=(l,d,R,S,p)=>{he.push(l),ge.push(R===void 0?1:S===void 0?2:p===void 0?3:4),q.push(d,R??0,S??0,p??0)},Se=new Map,xe=()=>{for(let l=0;l<he.length;l++){let d=l*4,R=q[d],S=q[d+1],p=q[d+2],M=q[d+3],A=Se.get(he[l]);if(A&&A[0]===R&&A[1]===S&&A[2]===p&&A[3]===M)continue;A?[A[0],A[1],A[2],A[3]]=[R,S,p,M]:Se.set(he[l],A=[R,S,p,M]);let W=O(he[l]);ge[l]===1?t.uniform1f(W,R):ge[l]===2?t.uniform2f(W,R,S):ge[l]===3?t.uniform3f(W,R,S,p):t.uniform4f(W,R,S,p,M)}},Re=new WeakMap,Ye=new Set,Te=window.matchMedia("(prefers-reduced-motion: reduce)"),ot=!1,vt=document.createElement("canvas");vt.width=vt.height=1;let $=vt.getContext("2d",{willReadFrequently:!0}),Yt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,pt=new Map,Ut=l=>{if(!$)return[1,1,1,1];let d=Yt.test(l)&&!/currentcolor/i.test(l),R=d?pt.get(l):void 0;if(R)return[R[0],R[1],R[2],R[3]];let S=document.createElement("span");S.style.color=l,document.body.appendChild(S);let p=getComputedStyle(S).color;S.remove(),$.clearRect(0,0,1,1),$.fillStyle=p,$.fillRect(0,0,1,1);let[M,A,W,I]=$.getImageData(0,0,1,1).data;return d&&(pt.size>400&&pt.clear(),pt.set(l,[M/255,A/255,W/255,I/255])),[M/255,A/255,W/255,I/255]},Ce={x:0,y:0,active:!1,moved:!1,mix:0},ze={x:0,y:0,over:null,id:-1},Oe=new Map,We=!1,xt=l=>l.canvas.parentElement,Gt=l=>!!l.blob&&Math.abs(ze.x-(l.sx-l.bodyX+l.blob.x))<=l.blob.hx&&Math.abs(ze.y-(l.sy+l.blob.y))<=l.blob.hy,Ve=(l,d)=>{if((Math.abs(ze.x-d.sx)>d.hx||Math.abs(ze.y-d.sy)>d.hy)&&!Gt(d))return!1;if(d.free)return!0;let R=xt(l);return!!R&&ze.over instanceof Node&&R.contains(ze.over)&&!R.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Fe=l=>{let d=xt(l);for(let[R,S]of Oe){let p=xt(R);if(R!==l&&!S.free&&R.visible&&d&&p&&p!==d&&d.contains(p)&&Ve(R,S))return!1}return!0},ut=(l,d,R)=>{let S=Oe.get(l);if(!S)return!1;let p=S.press||S.key,M=on.on&&p?on.press:0;if(R){let A=S.glow.x!==M;return S.glow.x=M,S.glow.v=0,A}return At(S.glow,M,p?{omega:2*Math.PI/Math.max(on.rise,.01),zeta:U(1-on.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(on.fade,.01),zeta:1},d)},Ke=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",it=new Map,Ft=(l,d=!1)=>{if(d)return{...Ft(l),...Il};if(l<=0)return Sr;if(l>=1)return Ba;let R={...Sr};for(let S of Object.keys(R))R[S]=at(Sr[S],Ba[S],l);return R},Lt=(l,d,R,S,p,M=!1,A=!1)=>{let W=xt(l);if(!W)return null;let I=it.get(l);I||it.set(l,I={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let Y=W.getBoundingClientRect();I.glow.x<.08&&(I.spread.x=I.spread.v=0),I.x=d===void 0?0:U(d-(Y.left+Y.width/2),-Y.width/2,Y.width/2),I.y=R===void 0?0:U(R-(Y.top+Y.height/2),-Y.height/2,Y.height/2),I.choice=!!S,I.halo=M,I.brief=A,I.height=(S??p??W).offsetHeight,I.small=S?0:1-yn(2,2.4,(p??W).offsetWidth/Math.max(I.height,1));let F=Ft(I.small,I.brief);return I.level=Math.min(Math.max(I.glow.x,0)+(S?F.select:1),F.stack),I.hold=F.hold,Ge(),I},Me=(l,d,R)=>{let S=it.get(l);if(!S)return!1;if(R){let Y=S.glow.x!==0;return S.glow.x=S.glow.v=S.spread.x=S.spread.v=S.hold=0,Y}let p=S.by!==-1||S.key||S.hold>0,M=S.hold>0;S.hold=Math.max(0,S.hold-d);let A=Ft(S.small,S.brief),W=At(S.glow,p?S.level:0,{omega:p?A.riseSpeed:A.fadeSpeed,zeta:1},d),I=At(S.spread,p||S.glow.x>.004?1:0,{omega:A.spreadSpeed,zeta:1},d);return M||W||I&&S.glow.x>.004},lt=l=>{let d=it.get(l);if(!d||d.glow.x<=.004)return;let R=Ft(d.small,d.brief),S=Math.max(.5,l.grow??1),p=U(d.spread.x),M=d.choice?R.selectReach+R.selectSpread*p:R.reach+R.spread*p;return{x:d.x/S,y:d.y/S,r:d.height*M,amount:Math.max(0,d.glow.x)*R.amount,blob:1,halo:d.halo?{around:"body",amount:R.halo}:void 0}},yt=new Map,un=l=>{let d=yt.get(l);return d||yt.set(l,d={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),d},Nt=(l,d)=>{let R=l.getBoundingClientRect();return{x:R.left+R.width/2-d.x.x,y:R.top+R.height/2-d.y.x}},bn=(l,d)=>{d.by=null,l.held=!1},dn=(l,d,R)=>{let S=yt.get(l);if(!S&&l.grow===void 0)return!1;let p=xt(l);if(!p)return!1;let M=S??un(l);M.by&&(l.pull!==!0||!ht.on)&&bn(l,M);let A=1,W=1,I=!1;if(R)M.x.x=M.x.v=M.y.x=M.y.v=M.driftX=M.driftY=0;else if(M.by||M.x.x!==0||M.y.x!==0||M.x.v!==0||M.y.v!==0||M.driftX!==0||M.driftY!==0){let Tt=Math.max(p.offsetWidth,1),Ct=Math.max(p.offsetHeight,1),bt=Math.max(Tt,Ct),Et=bt<=ht.smallUntil,Ie=0,X=0,_=M.by;if(_){let oe=Nt(p,M),Be=Et?_.nowX-_.x-(oe.x-_.cx):_.nowX-U(_.nowX,oe.x-Tt/2,oe.x+Tt/2),de=Et?_.nowY-_.y-(oe.y-_.cy):_.nowY-U(_.nowY,oe.y-Ct/2,oe.y+Ct/2),Pe=Et?ht.smallReach+ht.smallReachPerPx*bt:Math.min(ht.reachMax,ht.reach+ht.reachPerPx*bt);Ie=jo(Be,Pe,ht.resistance),X=jo(de,Pe,ht.resistance),d>0&&(M.driftX+=((oe.x-_.lastX)/d-M.driftX)*Math.min(1,d*ht.driftIn),M.driftY+=((oe.y-_.lastY)/d-M.driftY)*Math.min(1,d*ht.driftIn)),_.lastX=oe.x,_.lastY=oe.y}else M.driftX=Math.abs(M.driftX)<1?0:M.driftX*Math.exp(-d*ht.driftOut),M.driftY=Math.abs(M.driftY)<1?0:M.driftY*Math.exp(-d*ht.driftOut);let te=_?{omega:2*Math.PI/(ht.follow+ht.followPerPx*_.size),zeta:1}:{omega:2*Math.PI/ht.release,zeta:1-ht.releaseBounce},me=At(M.x,Ie,te,d),Ne=At(M.y,X,te,d),$e=Et?ht.smallStretchMax:ht.stretchMax,re=(oe,Be,de)=>Math.min($e,ht.stretch*Math.abs(oe.x)/Be+ht.stretchPerSpeed*Math.abs(oe.v)+ht.stretchPerDrift*Math.abs(de)),je=re(M.x,Tt,M.driftX),Ee=re(M.y,Ct,M.driftY);A=(1+je)/Math.sqrt(1+Ee),W=(1+Ee)/Math.sqrt(1+je),I=!!_||me||Ne||M.driftX!==0||M.driftY!==0}let Y=Math.abs(M.x.x)>.01||Math.abs(M.y.x)>.01,F=`${M.x.x.toFixed(3)}px`,be=`${M.y.x.toFixed(3)}px`,ce=Y?M.own?`calc(${M.own[0]} + ${F}) calc(${M.own[1]??"0px"} + ${be})`:`${F} ${be}`:"",ee=l.grow??1,_e=Math.abs(A-1)<1e-4&&Math.abs(W-1)<1e-4,gt=_e?ee===1?"":ee.toFixed(4):`${(ee*A).toFixed(5)} ${(ee*W).toFixed(5)}`;(ce!==M.moved||gt!==M.scaled)&&(I=!0),ce!==M.moved&&(p.style.translate=M.moved=ce),gt!==M.scaled&&(p.style.scale=M.scaled=gt);let le=l.pulled??(l.pulled={x:0,y:0,sx:1,sy:1});return le.x=Y?M.x.x:0,le.y=Y?M.y.x:0,le.sx=_e?1:A,le.sy=_e?1:W,I},N=l=>{let d=Ce.x-l.screenX,R=Ce.y-l.screenY,S=Math.hypot(d,R),p=l.cursorLight?Ce.mix:0;return{aim:p>0&&S>.5?Math.round(Math.atan2(R,d)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:p}},pe=(l,d)=>{let R=on.on&&d.pointerLight!==!1?U(l.glow.x):0;if(R<=0)return null;let S=.2126*d.surface[0]+.7152*d.surface[1]+.0722*d.surface[2],p=l.onBlob&&l.blob?Math.max(l.blob.hx,l.blob.hy):Math.max(d.hx,d.hy),M=U(on.size*2*p,on.sizeMin,Math.max(on.sizeMin,on.sizeMax));return[l.x,l.y,M,R*U(at(on.strengthDark,on.strength,yn(.25,.6,S)))]},ae=4,Le=Array.from({length:ae},(l,d)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(R=>`${R}[${d}]`)),Ae=Array.from({length:ae},(l,d)=>`uNearPair[${d}]`),Ue=Le[0].length*4+2,se=l=>l.refraction?l.strength*Math.max(0,l.tune?.mirror??1)*U((1-l.refraction.frost)/.4):0,ue=l=>{let d=l.reflection?U(l.reflection.height*Qe.reach,Qe.reachMin,Math.max(Qe.reachMin,Qe.reachMax)):0;return{deep:Math.max(.01,Qe.depth)*Math.max(1,Math.min(l.hx,l.hy,d||1/0)),reach:se(l)>0&&l.reflection?d:0,soft:Math.max(0,Qe.soft)*d}},ie=new Map,et=new Set,kt=!1,fn=(l,d)=>{let R=xt(l);if(!R||!d||d.width<2||d.height<2)return null;let S=d.scale&&d.scale>0?d.scale:1,p=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)),M=d.refraction?(d.band??0)*d.unit:0;return{v:l,m:d,host:R,g:S,sx:d.screenX,sy:d.screenY,x:d.screenX+d.bodyX*S,y:d.screenY,hx:Math.max(d.hx,.5*d.unit)*S,hy:Math.max(d.hy,.5*d.unit)*S,r:p*S,fr:Math.min(Math.max(p,M),Math.max(0,Math.min(d.hx,d.hy)-.5))*S,rest:ur*d.unit*S,du:d.unit*S}},jt=(l,d,R,S,p)=>{let M=1/l.du,A=d.m,W=A.refraction,I=A.border?Math.max(0,A.borderWidth??1):0,Y=A.border??A.color;p.push((d.x-l.sx)*M,(d.y-l.sy)*M,d.hx*M,d.hy*M),p.push(d.r*M,d.fr*M,Math.max(R*M,.001),Math.max(A.bevel,2)*d.du*M),p.push(A.color[0],A.color[1],A.color[2],W?U(W.frost):0),p.push(Y[0],Y[1],Y[2],I>0?U(A.borderAlpha??1):0),p.push((W?.refract??0)*d.du*M,W?1:0,I*d.g*M,N(A).aim),p.push(A.shadow*A.strength,A.shadowSoftness*d.du*M,A.shadowOffset*d.du*M,d.du*M);let F=ue(A),be=se(l.m);p.push(F.deep*d.g*M,F.reach*d.g*M,F.soft*d.g*M,be>0?se(A)/be:0);let ce=A.glow??lt(d.v);ce?p.push((d.sx+ce.x*d.g-l.sx)*M,(d.sy+ce.y*d.g-l.sy)*M,ce.r*d.g*M,Math.max(0,ce.amount)):p.push(0,0,1,0);let ee=Oe.get(d.v),_e=ee?pe(ee,A):null;_e?p.push((d.sx+_e[0]*d.g-l.sx)*M,(d.sy+_e[1]*d.g-l.sy)*M,_e[2]*d.g*M,_e[3]):p.push(0,0,1,0),p.push(l.host.compareDocumentPosition(d.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,S)},ye=l=>{let d=[],R=new Set;for(let A of Ye){if(A.button!==!0||!A.visible)continue;R.add(A);let W=l.get(A);W===void 0&&l.set(A,W=A.lens(!1));let I=fn(A,W);I&&d.push(I)}et=R;let S=new Set,p=new Set,M=new Set;for(let A of d){let W=[];for(let ce of d){if(ce===A||A.host.contains(ce.host)||ce.host.contains(A.host))continue;let ee=za(Math.min(A.rest,ce.rest));if(ee<=0)continue;let _e=Math.max(Math.abs(ce.x-A.x)-A.hx-ce.hx,Math.abs(ce.y-A.y)-A.hy-ce.hy),gt=ee*(1-yn(.5,1,_e/ee));gt>.05&&W.push({b:ce,gap:_e,k:gt,join:(1-yn(ee/4,ee/2,_e))*U(Gn.light)})}W.sort((ce,ee)=>ce.gap-ee.gap);let I=[],Y=[];for(let{b:ce,k:ee,join:_e}of W.slice(0,ae))jt(A,ce,ee,_e,I),Y.push(ce.host);let F=ie.get(A.v);((F?.length??0)!==I.length||I.some((ce,ee)=>ce!==F[ee]))&&S.add(A.v),I.length?(ie.set(A.v,I),M.add(A.v)):ie.delete(A.v);let be=A.v.near??[];(be.length!==Y.length||Y.some(ce=>!be.includes(ce)))&&(A.v.near=Y.length?Y:void 0,p.add(A.v))}for(let A of[...ie.keys()])M.has(A)||(ie.delete(A),S.add(A));return{changed:S,regrouped:p}},Bt={grain:32,most:.85},mt=(l,d,R,S,p,M)=>{let A=d.refraction;if(!A?.part||M||(A.blur??0)>0||(A.radial??0)>0||A.bezel&&A.bezel.depth>0||A.magnify<=-1||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length||l.button===!0&&Gn.on&&ie.get(l)?.length)return null;let W=d.unit,I=A.magnify>=0?1:1/(1+A.magnify),Y=Math.max(d.hx,W/2)+2,F=Math.max(d.hy,W/2)+2,be=Math.abs(A.refract)*(1+.35*Math.abs(A.dispersion))*W,ce=Math.max(A.blurCenter,A.blurEdge)+Math.log2(Math.max(W*R/2.27,.001)),ee=2**(Math.ceil(Math.max(ce,0))+2)+4,_e=(bt,Et,Ie)=>{let X=Math.max(0,Math.floor(U(bt*R,0,Ie)-ee)),_=Math.min(Ie,Math.ceil(U(Et*R,0,Ie)+ee)),te=Math.min(Ie,Math.ceil((_-X)/Bt.grain)*Bt.grain);return[Math.max(0,Math.min(X,Ie-te)),te]},[gt,le]=_e(d.cx+Math.min(0,I*(d.bodyX-Y))-be,d.cx+Math.max(0,I*(d.bodyX+Y))+be,S),[Tt,Ct]=_e(d.cy-I*F-be,d.cy+I*F+be,p);return le*Ct<Bt.most*S*p?{x:gt,y:Tt,w:le,h:Ct}:null},dt=(l,d)=>!l||!!d&&l.x<=d.x&&l.y<=d.y&&l.x+l.w>=d.x+d.w&&l.y+l.h>=d.y+d.h,Pt={pad:3,most:.85},St=(l,d,R,S,p,M)=>{if(p||M||l.blob||l.droplet&&l.droplet.r>0||l.droplets?.length)return null;let A=l.unit,W=Math.max(l.hx/A,.5),I=Math.max(l.hy/A,.5),Y=W,F=I,be=I;if(l.shadow*l.strength>0){let bt=l.shadowSoftness,Et=l.shadowOffset;if(!(bt>0)||!Number.isFinite(Et))return null;Y=W+1.5*bt,F=I+Math.max(0,bt-Et,1.5*bt-1.6*Et),be=I+Math.max(0,bt+Et,1.5*bt+1.6*Et)}let ce=A*d,ee=(l.cx+l.bodyX)/A,_e=l.cy/A,gt=Math.max(0,Math.floor((ee-Y)*ce)-Pt.pad),le=Math.min(R,Math.ceil((ee+Y)*ce)+Pt.pad),Tt=Math.max(0,Math.floor((_e-F)*ce)-Pt.pad),Ct=Math.min(S,Math.ceil((_e+be)*ce)+Pt.pad);return le>gt&&Ct>Tt&&(le-gt)*(Ct-Tt)<Pt.most*R*S?{x:gt,y:Tt,w:le-gt,h:Ct-Tt}:null},zt=(l,d,R,S)=>{let p=S!==void 0?S:l.lens(d),M=Re.get(l);if(M||Re.set(l,M={sent:[],box:""}),!p||p.width<2||p.height<2){l.ctx.clearRect(0,0,l.canvas.width,l.canvas.height),M.sent.length=0;return}let A=`${p.left}|${p.top}|${p.width}|${p.height}`;if(A!==M.box){M.box=A;let j=l.canvas.style;j.left=`${p.left}px`,j.top=`${p.top}px`,j.width=`${p.width}px`,j.height=`${p.height}px`}let W=Math.min(window.devicePixelRatio||1,2),I=Math.max(2,Math.round(p.width*W)),Y=Math.max(2,Math.round(p.height*W));(l.canvas.width!==I||l.canvas.height!==Y)&&(l.canvas.width=I,l.canvas.height=Y,M.sent.length=0);let F=p.unit,be=p.refraction,ce=!0,ee,_e,gt=!!be&&be.paint.length>1,le=g(p,W),Tt=be?.part?mt(l,p,W,I,Y,le):null;if(be){ee=y.get(l),ee||y.set(l,ee={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let j=performance.now(),ct=ee.w===I&&ee.h===Y&&ee.skip===le,Je=dt(ee.held,Tt);if(ce=!R&&ct&&Je&&j-ee.at<V,!ce){let Ze=le?Math.max(2,Math.ceil(I/2**le)):I,gn=le?Math.max(2,Math.ceil(Y/2**le)):Y,_t=m(Ze,gn,gt?I:0,gt?Y:0);_t.back.ctx.setTransform(1,0,0,1,0,0),_t.back.ctx.clearRect(0,0,Ze,gn),le?_t.back.ctx.setTransform(Ze/p.width,0,0,gn/p.height,0,0):_t.back.ctx.setTransform(W,0,0,W,0,0),gt&&_t.front&&(_t.front.ctx.setTransform(1,0,0,1,0,0),_t.front.ctx.clearRect(0,0,I,Y),_t.front.ctx.setTransform(W,0,0,W,0,0)),ce=be.paint(_t.back.ctx,(_t.front??v).ctx)===!1&&ct&&Je,ce||(_e=_t,ee.w=I,ee.h=Y,ee.skip=le,ee.at=j)}}q.length=he.length=ge.length=0;let Ct=be?U((1-be.frost)/.4):0,bt=p.strength*Math.max(0,p.tune?.mirror??1)*Ct,Et=bt>.001?p.reflection:void 0;if(d&&p.reflection&&!Et){let j=J.get(l);j&&(j.due=!0)}let Ie;if(Et){let j=J.get(l);j||J.set(l,j={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let ct=j,Je=U(Et.height*Qe.reach,Qe.reachMin,Math.max(Qe.reachMin,Qe.reachMax)),Ze=Math.max(2,Math.ceil((p.width+2*Je)*ne)),gn=Math.max(2,Math.ceil((p.height+2*Je)*ne)),_t=performance.now();if((d||Et.live&&R||j.w!==Ze||j.h!==gn||j.reach!==Je)&&(j.due=!0),j.due&&j.w&&Q&&!Et.live&&_t-j.at<ve)j.busy=!0;else if(j.due&&j.w&&_t-j.at<we)j.timer||(j.timer=window.setTimeout(()=>{ct.timer=0,J.get(l)===ct&&(l.repaint=!0,Ge())},we-(_t-j.at)));else if(j.due){j.due=!1,(K.canvas.width!==Ze||K.canvas.height!==gn)&&(K.canvas.width=Ze,K.canvas.height=gn);let an=K.ctx;an.setTransform(1,0,0,1,0,0),an.clearRect(0,0,Ze,gn),an.setTransform(ne,0,0,ne,Je*ne,Je*ne),Et.paint(an,Je),Ie=j,j.w=Ze,j.h=gn,j.at=_t,j.left=p.left,j.top=p.top,j.reach=Je,G.push(j),ce=!1}E("uAroundBox",(j.left-p.left-j.reach)/F,(j.top-p.top-j.reach)/F,j.w/ne/F,j.h/ne/F),E("uAroundScale",ne*F),E("uReach",Je/F)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",be?1:0),E("uRefract",be?.refract??0),E("uMag",be?.magnify??0),E("uDisp",be?.dispersion??0),E("uBlurCenter",be?.blurCenter??0),E("uBlurEdge",be?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(F*W/2.27,.001))),E("uFrost",be?.frost??0),E("uBackSkip",le),E("uFrostBlur",Math.max(0,be?.blur??0)/F),E("uFrostMix",U(be?.blurMix??1));let X=Math.max(0,be?.radial??0);E("uRadial",X*window.innerWidth/F,X*window.innerHeight/F);let _=be?.bezel&&be.bezel.depth>0?be.bezel:void 0;E("uBezel",_?_.depth/F:0,_?_.bend/F:0,_?U(_.zoom??1,.25,8):1,_?Math.max(0,_.split??0):0),E("uBezelShine",_?U(_.shine??0):0),E("uCssPx",1/F),E("uSize",I,Y),E("uUnit",F*W),E("uDevicePx",1/(F*W)),E("uCenter",p.cx/F,p.cy/F),E("uHalf",Math.max(p.hx/F,.5),Math.max(p.hy/F,.5));let te=Math.max(0,Math.min(p.radius,p.hx-.5,p.hy-.5)/F);E("uRadius",te);let me=be?_?_.depth/F:p.band??0:0;E("uBand",me);let Ne=j=>Math.min(Math.max(j,me),Math.max(0,(Math.min(p.hx,p.hy)-.5)/F));E("uFieldRadius",Ne(te));let[$e,re,je,Ee]=p.corners?p.corners.map(j=>Math.max(0,Math.min(j,p.hx-.5,p.hy-.5)/F)):[te,te,te,te];E("uCorners",$e,re,je,Ee),E("uFieldCorners",Ne($e),Ne(re),Ne(je),Ne(Ee)),E("uBodyX",p.bodyX/F),E("uDrop",(p.droplet?.x??0)/F,(p.droplet?.r??0)/F,(p.droplet?.k??0)/F);let oe=p.droplets,Be=oe?Math.min(Zo.length,oe.length):0;E("uDropCount",Be);for(let j=0;j<Be;j++)E(Zo[j],oe[j].x/F,oe[j].y/F,oe[j].r/F,oe[j].k/F);let de=p.blob;E("uBlob",(de?.x??0)/F,(de?.y??0)/F,(de?.hx??0)/F,(de?.hy??0)/F),E("uBlobShape",(de?.r??0)/F,(de?.k??0)/F),E("uBlobNeck",(de?.neck?.x??0)/F,(de?.neck?.w??0)/F),E("uBlobFade",de?.fade?.amount??0,de?.fade?.reach??.5);let Pe=de?.material;E("uBlobMat",U(Pe?.frost??0),Math.max(0,Pe?.blur??0)/F,Math.max(.05,Pe?.bendCurve??1.6),.35*Math.max(.05,Pe?.bendDepth??1)),E("uBlobLine",Math.max(0,Pe?.borderWidth??0)/F,U(Pe?.borderAlpha??0),Pe?1:0,U(Pe?.borderShade??1));let Xe=Pe?.color??p.color;E("uBlobLook",Xe[0],Xe[1],Xe[2],Math.max(0,Pe?.saturation??p.tune?.saturation??1)),E("uBevel",Math.max(p.bevel,2));let De=p.tune??{};E("uRim",.55*p.strength*(De.rim??1)),E("uCaustic",.08*p.strength*(De.caustic??1)),E("uInner",.1*p.strength*(De.inner??1)),E("uTopRefl",.3*p.strength*(De.reflection??1)),E("uTopBase",.02*p.strength*(De.reflection??1)),E("uRimWidth",Math.max(.05,De.rimWidth??1)),E("uFresnel",.02*(De.fresnel??1));let He=p.reflection?U(p.reflection.height*Qe.reach,Qe.reachMin,Math.max(Qe.reachMin,Qe.reachMax)):0,nn=Math.max(.01,Qe.depth)*Math.max(1,Math.min(p.hx,p.hy,He||1/0))/F;E("uMirror",U(Qe.line)*bt,Qe.band*bt,nn,U(Qe.dim)),E("uSoft",Math.max(0,Qe.soft)*He/F);let rn=Math.max(Qe.near+Qe.mid+Qe.far,.001);E("uSeen",Qe.near/rn,Qe.mid/rn,Qe.far/rn,Math.max(0,Qe.gain)),E("uBounce",Math.max(0,Qe.bounce),U(Qe.tint)*Ct),E("uFall",Math.max(.05,Qe.fall)),E("uUnder",Math.max(0,Qe.under),Math.max(Qe.under+.001,Qe.underFull)),E("uBendCurve",Math.max(.05,De.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,De.bendDepth??1)),E("uSaturation",Math.max(0,De.saturation??1)),E("uFrostEdge",Math.max(.05,De.frostEdge??1)),E("uShadow",p.shadow*p.strength),E("uShadowSoft",p.shadowSoftness),E("uShadowOffset",p.shadowOffset),E("uShadowFlush",p.shadowFlush?1:0),E("uSurface",...p.surface),E("uColor",...p.color),E("uEdgeClear",p.edgeClear),E("uBorder",...p.border??p.color);let hn=p.outline&&p.outline.alpha>0?Math.max(0,p.outline.width):0;E("uBorderWidth",p.border?(Math.max(0,p.borderWidth??1)+hn)/F:0),E("uOutline",...p.outline?.color??p.color,hn?U(p.outline.alpha):0),E("uOutlineWidth",hn/F),E("uBorderAlpha",U(p.borderAlpha??1));let{aim:Mn,mix:In}=N(p);E("uLightDir",Math.cos(Mn),Math.sin(Mn)),E("uLightMix",In);let Wt=p.glow??lt(l);E("uGlow",(Wt?.x??0)/F,(Wt?.y??0)/F,(Wt?.r??0)/F,Math.max(0,Wt?.amount??0)),E("uGlowHalo",Wt?.halo?Wt.halo.around==="blob"&&de?2:1:0,U(Wt?.halo?.amount??0)),E("uGlowBlob",U(Wt?.blob??1));let qe=Oe.get(l),pn=p.lightOf&&p.lightOf!==l?Oe.get(p.lightOf):void 0;if(pn)qe={...pn,x:pn.x+pn.sx-pn.bodyX-p.screenX,y:pn.y+pn.sy-p.screenY};else if(on.on&&p.pointerLight!==!1){if(!qe){let ct=xt(l);qe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!ct&&getComputedStyle(ct).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Oe.set(l,qe)}qe.sx=p.screenX+p.bodyX,qe.sy=p.screenY,qe.hx=p.hx,qe.hy=p.hy,qe.bodyX=p.bodyX,qe.blob=de?{x:de.x,y:de.y,hx:de.hx,hy:de.hy}:null;let j=qe.press||ze.id!==-1&&Ve(l,qe)&&Fe(l);j!==qe.press&&(We=!0,j&&(qe.x=ze.x-p.screenX,qe.y=ze.y-p.screenY,qe.onBlob=Gt(qe)&&(Math.abs(ze.x-qe.sx)>qe.hx||Math.abs(ze.y-qe.sy)>qe.hy))),qe.press=j}let mn=qe?pe(qe,p):null;mn?E("uLight",mn[0]/F,mn[1]/F,mn[2]/F,mn[3]):E("uLight",0,0,1,0);let vn=l.button===!0&&Gn.on?ie.get(l):void 0,Jt=vn?Math.min(ae,vn.length/Ue):0;E("uNearCount",Jt),Jt&&E("uNearFade",Math.max(.01,Gn.lightFade));for(let j=0;j<Jt;j++){let ct=Le[j];for(let Je=0;Je<ct.length;Je++){let Ze=j*Ue+Je*4;E(ct[Je],vn[Ze],vn[Ze+1],vn[Ze+2],vn[Ze+3])}E(Ae[j],vn[j*Ue+Ue-2],vn[j*Ue+Ue-1])}if(ce&&M.sent.length===q.length&&q.every((j,ct)=>j===M.sent[ct]))return;M.sent=q.slice(),(e.width<I||e.height<Y)&&(e.width=Math.max(e.width,I),e.height=Math.max(e.height,Y)),t.viewport(0,0,I,Y),t.activeTexture(t.TEXTURE0),ee&&_e?ee.held=f(ee.back,_e.back.canvas,!0,Tt):t.bindTexture(t.TEXTURE_2D,ee?.back.tex??Z.back),t.activeTexture(t.TEXTURE1),ee&&_e?.front&&gt?f(ee.front,_e.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,gt&&ee?.front.tex||Z.front),t.activeTexture(t.TEXTURE2),Ie?f(Ie.pic,K.canvas,!0):t.bindTexture(t.TEXTURE_2D,Et&&J.get(l)?.pic.tex||Z.back),xe();let Dt=be&&!de?.material?Math.max(0,be.blur??0)*Math.min(1,Math.max(.05,De.frostEdge??1))*W:0,Rt=Dt>=P.sigma&&4*p.hx*p.hy*W*W>=P.area?Math.min(P.most,Math.floor(Dt/P.texel)):0,tt=Rt>=2?Math.ceil(I/Rt)+1:0,xn=Rt>=2?Math.ceil(Y/Rt)+1:0;if(Rt>=2&&ke(tt,xn)){let j=1/(Rt*B.w),ct=1/(Rt*B.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Z.front),t.bindFramebuffer(t.FRAMEBUFFER,B.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,tt,xn),t.uniform4f(z,1,Rt,j,ct),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,I,Y),t.bindTexture(t.TEXTURE_2D,B.tex),t.uniform4f(z,2,Rt,j,ct),H=2}else H&&(t.uniform4f(z,0,1,0,0),H=0);let ft=St(p,W,I,Y,Jt,!!Wt?.halo);ft&&(t.enable(t.SCISSOR_TEST),t.scissor(ft.x,Y-ft.y-ft.h,ft.w,ft.h)),t.drawArrays(t.TRIANGLES,0,3),l.ctx.clearRect(0,0,I,Y),ft?(t.disable(t.SCISSOR_TEST),l.ctx.drawImage(e,ft.x,e.height-Y+ft.y,ft.w,ft.h,ft.x,ft.y,ft.w,ft.h)):l.ctx.drawImage(e,0,e.height-Y,I,Y,0,0,I,Y),l.drawn?.()},tn=new Set,Zt=l=>{let d=!1;for(let R of[...tn])R(l)?d=!0:tn.delete(R);return d},$t=!1,wn=0,Ht=l=>{let d=wn?Math.min((l-wn)/1e3,.03333333333333333):.016666666666666666;wn=l,$t=Zt(d),$t?requestAnimationFrame(Ht):wn=0},kn=()=>{$t||!tn.size||($t=!0,requestAnimationFrame(Ht))},Xt=0,qt=0,zn=l=>{if(Xt=0,ot)return;let d=qt?Math.min((l-qt)/1e3,1/30):1/60;qt=l;let R=Te.matches,S=Ce.active&&!R?1:0,p=Ce.mix;Ce.mix+=(S-Ce.mix)*Math.min(1,d*6),Math.abs(Ce.mix-S)<.002&&(Ce.mix=S);let M=Ce.moved||Ce.mix!==p;Ce.moved=!1;let A=Ce.mix!==S;Q=D||A,Zt(d)&&(A=Q=!0);let W=Gn.on;if(!W&&ie.size){for(let F of ie.keys())F.near=void 0,F.dirty=!0;ie.clear()}let I=[],Y=kt;kt=!1;for(let F of Ye){let be=F.step(d,R),ce=dn(F,d,R),ee=be||ce,_e=ut(F,d,R),gt=Me(F,d,R),le=_e||gt;(ee||le)&&(A=Q=!0);let Tt=W&&F.button===!0;if(Tt&&F.visible!==et.has(F)&&(Y=!0),!F.visible)continue;let Ct=F.repaint===!0;if(ee||le||F.dirty||Ct||M){let bt=F.dirty;F.dirty=!1,F.repaint=!1,Tt?I.push({v:F,refresh:bt,repaint:ee||bt||Ct}):zt(F,bt,ee||bt||Ct)}}if(W&&(I.length||Y)){let F=new Map;for(let ee of I)F.set(ee.v,ee.v.lens(ee.refresh));let{changed:be,regrouped:ce}=ye(F);for(let ee of I)zt(ee.v,ee.refresh,ee.repaint||ce.has(ee.v),F.get(ee.v));for(let ee of be)ee.visible&&!I.some(_e=>_e.v===ee)&&zt(ee,!1,ce.has(ee),F.get(ee))}if(We&&(A=!0),We=!1,A)for(let F of G)F.busy=!0;if(G.length=0,D=A,A)Ge();else{Xt||(qt=0);let F=!1;for(let[be,ce]of J)ce.busy&&(ce.busy=!1,ce.due=!0,ce.at=0,be.repaint=!0,F=!0);F&&Ge()}},Ge=()=>{!Xt&&!ot&&(Xt=requestAnimationFrame(zn))},Mt=()=>{for(let l of Ye)l.dirty=!0;Ge()};window.addEventListener("pointermove",l=>{l.pointerType==="mouse"&&(Ce.x=l.clientX,Ce.y=l.clientY,Ce.active=!0,Ce.moved=!0,Ge())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Ce.active=!1,Ce.moved=!0,Ge()}),window.addEventListener("pointerdown",l=>{if(!ht.on||l.button!==0||Te.matches||!(l.target instanceof Node)||Na.has(l))return;let d=null,R=null;for(let M of Ye){let A=xt(M);if(!(M.pull!==!0||!A||!A.contains(l.target)||A.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(yt.get(M)?.by)return;(!R||R.contains(A))&&(d=M,R=A)}}if(!d||!R)return;let S=un(d);if(!S.moved){let M=getComputedStyle(R).translate;S.own=!M||M==="none"?null:M.split(" ")}let p=Nt(R,S);S.by={id:l.pointerId,x:l.clientX,y:l.clientY,nowX:l.clientX,nowY:l.clientY,cx:p.x,cy:p.y,lastX:p.x,lastY:p.y,size:Math.max(R.offsetWidth,R.offsetHeight)},S.driftX=S.driftY=0,d.held=!0,Ge()},{passive:!0,capture:!0}),window.addEventListener("pointermove",l=>{for(let d of yt.values())d.by?.id===l.pointerId&&(d.by.nowX=l.clientX,d.by.nowY=l.clientY,Ge())},{passive:!0,capture:!0});let Un=l=>{for(let[d,R]of yt)R.by?.id===l.pointerId&&(bn(d,R),Ge())};window.addEventListener("pointerup",Un,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Un,{passive:!0,capture:!0});let Sn=()=>{Ce.moved=!0,Ge()};window.addEventListener("pointermove",l=>{!on.on||l.pointerId!==ze.id||(ze.x=l.clientX,ze.y=l.clientY,ze.over=l.target,Sn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",l=>{!on.on||l.button!==0||Na.has(l)||(ze.x=l.clientX,ze.y=l.clientY,ze.over=l.target,ze.id=l.pointerId,Sn())},{passive:!0,capture:!0});let Hn=l=>{if(l.pointerId===ze.id){ze.id=-1;for(let d of Oe.values())d.press=!1;Sn()}};window.addEventListener("pointerup",Hn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Hn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",l=>{if(l.button!==0||Na.has(l)||!(l.target instanceof Node))return;let d=l.target instanceof Element?l.target.closest(Ke):null,R=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,S=null,p=null;for(let A of Ye){let W=xt(A);!W||W.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(A.button===!0?!(A.pressArea??W).contains(l.target):!R||A.choices===!1||!A.visible||!W.contains(R))||(!p||p.contains(W))&&(S=A,p=W)}let M=S&&Lt(S,l.clientX,l.clientY,S.button===!0?void 0:R??void 0);M&&(M.by=l.pointerId)},{passive:!0,capture:!0});let Dn=l=>{for(let d of it.values())d.by===l.pointerId&&(d.by=-1,Ge())};window.addEventListener("pointerup",Dn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Dn,{passive:!0,capture:!0});let _n=l=>{if(l.key!==" "&&l.key!=="Enter")return;let d=l.type==="keydown";if(d&&l.repeat)return;if(!d){for(let W of it.values())W.key=!1;return Ge()}let R=document.activeElement;if(!R)return;let S=R.closest(Ke),p=S&&!S.matches('[data-disabled], [aria-disabled="true"]')?S:null,M=null,A=null;for(let W of Ye){let I=xt(W);if(!(!I||I.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(W.button===!0){if(!R.contains(W.canvas))continue;let Y=Lt(W);Y&&(Y.key=!0)}else p&&W.choices!==!1&&W.visible&&I.contains(p)&&(!A||A.contains(I))&&(M=W,A=I)}if(M&&p){let W=p.getBoundingClientRect(),I=Lt(M,W.left+W.width/2,W.top+W.height/2,p);I&&(I.key=!0)}Ge()};window.addEventListener("keydown",_n,!0),window.addEventListener("keyup",_n,!0),window.addEventListener("focusout",()=>{for(let l of it.values())l.key=!1;Ge()},!0);let Xn=l=>{if(l.key!==" "&&l.key!=="Enter")return;let d=l.type==="keydown";if(d&&(!on.on||l.repeat))return;let R=document.activeElement;for(let[S,p]of Oe){let M=d&&!p.free&&!!R&&R.contains(S.canvas);M&&!p.key&&!p.press&&(p.x=p.bodyX,p.y=0),p.key=M}Ge()};return window.addEventListener("keydown",Xn,!0),window.addEventListener("keyup",Xn,!0),window.addEventListener("focusout",()=>{for(let l of Oe.values())l.key=!1;Ge()},!0),new MutationObserver(Mt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Mt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Mt),window.addEventListener("resize",Mt,{passive:!0}),e.addEventListener("webglcontextlost",()=>{ot=!0;for(let l of Ye)l.lost(),l.ctx.clearRect(0,0,l.canvas.width,l.canvas.height);for(let[l,d]of yt){let R=xt(l);l.held=!1,R&&d.moved&&(R.style.translate=""),R&&d.scaled&&(R.style.scale="")}yt.clear(),kn(),Vr=void 0}),{add:l=>{Ye.add(l),kt=!0,Ge()},remove:l=>{Ye.delete(l),Oe.delete(l),it.delete(l),l.button===!0&&(kt=!0,Ge()),ie.delete(l),et.delete(l),l.near=void 0;let d=yt.get(l);if(d){yt.delete(l),l.held=!1;let p=xt(l);p&&d.moved&&(p.style.translate=""),p&&d.scaled&&(p.style.scale="")}let R=J.get(l);R&&(J.delete(l),clearTimeout(R.timer),t.deleteTexture(R.pic.tex));let S=y.get(l);S&&(y.delete(l),t.deleteTexture(S.back.tex),t.deleteTexture(S.front.tex))},wake:Ge,light:(l,d)=>{l.button===!0||d?.press?Lt(l,void 0,void 0,void 0,d?.on,d?.press===!0&&l.button!==!0,d?.brief):Lt(l,void 0,void 0,d?.on??xt(l)??void 0,void 0,!1,d?.brief)},lit:l=>(it.get(l)?.glow.x??0)>.004||(Oe.get(l)?.glow.x??0)>.004,drive:l=>(tn.add(l),ot?kn():Ge(),()=>void tn.delete(l)),resolveColor:Ut}}var Vr;function Fn(){return typeof window>"u"?null:(Vr===void 0&&(Vr=Wl()),Vr)}var Vt=require("react/jsx-runtime"),Qo=1.08,Ul=1.04,es=.08,Hl=6,Xl=.25,ts=new WeakMap;var ns=.16,rs=.15,Kr={x:24,y:20},Er={amount:.5,in:30,out:5,even:4,back:12},Yr={after:120,apart:50},as=0,os=0;function ql(e,t){let n=()=>{let r=Math.max(as,os+Yr.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));as=performance.now()+Yr.apart,e(0),t()};e(window.setTimeout(n,Yr.after))}var Da=24,_a=128,Vl=`
${Jo}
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
`;function Ia(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((a,o)=>Ia(a,t[o]));if(!(0,It.isValidElement)(e)||!(0,It.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let a of new Set([...Object.keys(n),...Object.keys(r)])){let o=n[a],i=r[a];if(a==="children"){if(!Ia(o,i))return!1}else if((a==="icon"||(o===null||typeof o!="object")&&typeof o!="function"||(i===null||typeof i!="object")&&typeof i!="function")&&!Object.is(o,i)&&!(typeof o=="function"&&typeof i=="function"))return!1}return!0}function Rr({children:e}){let[t,n]=(0,It.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!Ia(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,Vt.jsx)(Vt.Fragment,{children:e.map((a,o)=>(0,Vt.jsx)(Rr,{children:a},o))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,Vt.jsx)(Vt.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let a=String(e);return(0,Vt.jsxs)(Vt.Fragment,{children:[(0,Vt.jsx)("span",{"aria-hidden":!0,children:Array.from(a,(o,i)=>(0,Vt.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":i},children:o},i))},t.turn),(0,Vt.jsx)("span",{className:"sr-only",children:a})]})}return(0,Vt.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function Tr(){return(0,Vt.jsx)("style",{href:"liquid-glass",precedence:"default",children:Vl})}function dr({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:a,live:o=!1,slack:i=0,except:s,trigger:c,disabled:u=!1,swell:h=!0,pulse:f,pulseHold:b,pull:v=!0,restHeight:C,optics:T}){let L=(0,It.useRef)(null),w=(0,It.useRef)(t);w.current=t;let m=Math.max(0,typeof i=="number"?i:i.x??0),x=Math.max(0,typeof i=="number"?i:i.y??0),g=typeof i=="object"&&!!i.fixedWidth,y=(0,It.useRef)({tint:n,blur:r,optics:T,restHeight:C});y.current={tint:n,blur:r,optics:T,restHeight:C};let K=(0,It.useRef)(null);(0,It.useEffect)(()=>K.current?.(),[t,n,r,T,C]);let G=(0,It.useRef)(null),J=(0,It.useRef)(b);J.current=b;let ne=(0,It.useRef)(null),we=(0,It.useRef)(t);(0,It.useEffect)(()=>{let Q=we.current;we.current=t,Q!==t&&Q!=="none"&&t!=="none"&&ne.current?.()},[t]);let ve=(0,It.useRef)(f);return(0,It.useEffect)(()=>{Object.is(ve.current,f)||(ve.current=f,G.current?.())},[f]),(0,It.useEffect)(()=>{let Q=L.current,D=Q?.parentElement,Z=Q?.getContext("2d"),V=u?null:Fn();if(!Q||!D||!Z||!V)return;let P=e==="clear",z=0,H=0,B=!1,ke=null,fe=null,O=[1,1,1],q=[[1,1,1],[1,1,1]],he=null,ge=1,E=null,Se=!1,xe=1,Re=!1,Ye=!1,Te=!1,ot=!1,vt=!1,$={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Yt={x:0,v:0},pt={x:0,v:0},Ut={x:0,v:0},Ce={x:1,v:0},ze={x:0,v:0},Oe=[],We=[],xt=(ye,Bt,mt,dt)=>{let Pt=`${Bt.toFixed(1)}|${mt.toFixed(3)}|${dt.toFixed(3)}`;if(We[ye]===Pt)return;We[ye]=Pt;let St=Oe[ye].el.style;St.setProperty("--glass-drop-x",`${Bt.toFixed(1)}px`),St.setProperty("--glass-drop-size",mt.toFixed(3)),St.setProperty("--glass-drop-out",dt.toFixed(3))},Gt=0,Ve=0,Fe=[],ut=0,Ke=0,it=0,Ft=!1,Lt=()=>{Ft=!1,ot?(pt.v+=Kr.x,Ut.v+=Kr.y):it=ns},Me=0,lt=0,yt="",un="",Nt="",bn=ye=>{yt!==ye&&(yt=ye,ye?D.style.setProperty("--glass-bend",ye):D.style.removeProperty("--glass-bend"))},dn=()=>1+2*Hl/Math.max(z,1),N={canvas:Q,ctx:Z,dirty:!0,visible:!1,button:h,pull:v&&h,grow:1,step:(ye,Bt)=>{if(Bt){Yt.x=pt.x=Ut.x=Yt.v=pt.v=Ut.v=0,ze.x=B&&w.current==="apart"?1:0,ze.v=0;for(let Ge of Fe)Ge.x=ze.x,Ge.v=0;return ut=ze.x?0:1,lt=ot?1:0,Ke=it=Me=0,Ft=!1,bn(""),Ce.x=1,N.grow=1,xe!==1&&(N.dirty=!0),xe=1,!1}let mt=Ke>0;Ke=Math.max(0,Ke-ye);let dt=it>0;it=Math.max(0,it-ye);let Pt=ot||mt||dt?1:0,St=Te||h&&N.held===!0||mt,zt=St?Math.min(Qo,dn()):Pt?Math.min(Ul,dn()):1,tn=At(Yt,St?1:0,Qt.press,ye),Zt=At(pt,Pt,Qt.hoverX,ye),$t=At(Ut,Pt,Qt.hoverY,ye),wn=At(Ce,zt,Qt.press,ye),Ht=w.current==="apart"&&N.visible&&!Te,kn=Oe.length>0,Xt=B?At(ze,Ht?1:0,kn?Ht?Qt.budBody:Qt.budIn:Ht?Qt.dropletOut:Qt.dropletIn,ye):!1;Ve=kn&&Ht?Ve+ye:0;for(let Ge=0;Ge<Oe.length;Ge++){let Mt=Ht&&Ve>=Pn.wait+(Ge?Pn.lead+(Ge-1)*Pn.stagger:0);(At(Fe[Ge]??={x:0,v:0},Mt?1:0,Mt?Qt.budOut:Qt.budIn,ye)||Ht&&!Mt)&&(Xt=!0)}ut=U(ut+(Ht?-1:1)*ye*12),Ft&&(Ht||ze.x<rs)&&Lt(),Me=U(Me+((mt?1:0)-Me)*Math.min(1,ye*(mt?Er.in:Er.out))),!mt&&Me<.004&&(Me=0),lt=U(lt+(Pt-lt)*Math.min(1,ye*(Pt>lt?Er.even:Er.back)));let qt=Me*Er.amount*2*es;bn(Me?`${(1+qt*(pt.x-lt)*H/Math.max(z,1)).toFixed(4)} ${(1+qt*(Ut.x-lt)).toFixed(4)}`:""),N.grow=Ce.x;let zn=1-xe>.004;return xe=zn?xe+(1-xe)*Math.min(1,ye*14):1,tn||Zt||$t||wn||Xt||mt||dt||Ft||Me>0||zn||P&&o&&N.visible},lens:ye=>{if(ye){z=D.offsetWidth,H=D.offsetHeight;let Ie=getComputedStyle(D),X=re=>re.endsWith("%")?Math.min(z,H)*parseFloat(re)/100:parseFloat(re)||0,_=X(Ie.borderTopLeftRadius);ke=_>=Math.min(z,H)/2-.5?null:_;let te=[_,X(Ie.borderTopRightRadius),X(Ie.borderBottomRightRadius),X(Ie.borderBottomLeftRadius)];fe=ke!==null&&te.some(re=>Math.abs(re-_)>.01)?te:null;let me=B,Ne=w.current==="none"?[]:[...D.children].filter(re=>re.hasAttribute("data-glass-drop"));B=Ne.length>0,Oe=Ne.length>1?Ne.map(re=>({x:re.offsetLeft+D.clientLeft+re.offsetWidth/2-z/2,y:re.offsetTop+D.clientTop+re.offsetHeight/2-H/2,r:re.offsetWidth/2,el:re})).sort((re,je)=>re.x-je.x).slice(0,4):[],We.length=0,Gt=Oe.length?Math.max(0,z/2-(Oe[0].x-Oe[0].r-Math.max(0,Oe[1].x-Oe[1].r-Oe[0].x-Oe[0].r))):0,B!==me&&V.wake();let $e=V.resolveColor($n(D.parentElement));if(O=[$e[0],$e[1],$e[2]],P){let re=y.current.optics,je=.2126*O[0]+.7152*O[1]+.0722*O[2],Ee=re?.tintColor||getComputedStyle(D).getPropertyValue("--glass-tint").trim()||(je>.5?"":re?.dark?.tintColor??""),oe=Ee?V.resolveColor(Ee):null,Be=oe?[oe[0],oe[1],oe[2]]:je>.5?[1,1,1]:[0,0,0],de=.2126*Be[0]+.7152*Be[1]+.0722*Be[2]>.5?"light":"dark";D.dataset.glassTone!==de&&(D.dataset.glassTone=de),Se=de==="dark",q=[Be,Be];let Pe=Se?{...re,...re?.dark}:re,Xe=Pe?.borderColor&&(Pe.borderAlpha??0)>0?V.resolveColor(Pe.borderColor):null;he=Xe?[[Xe[0],Xe[1],Xe[2]],[Xe[0],Xe[1],Xe[2]]]:null,ge=Xe?U((Pe?.borderAlpha??0)*Xe[3]):1;let De=(Pe?.outlineAlpha??0)>0?V.resolveColor(Pe?.outlineColor||"#000000"):null;E=De?{color:[De[0],De[1],De[2]],alpha:U((Pe?.outlineAlpha??0)*De[3])}:null,xe=1,Ye=!0}else{let re="glassReady"in D.dataset,je=D.style.transition;D.style.transition="none",re&&delete D.dataset.glassReady;let Ee=getComputedStyle(D),oe=V.resolveColor(Ee.backgroundColor),Be=Ee.borderTopStyle==="solid"&&parseFloat(Ee.borderTopWidth)||0,de=V.resolveColor(Ee.borderTopColor),Pe=Ee.backgroundImage!=="none"||Ee.borderTopStyle!=="solid"&&Ee.borderTopStyle!=="none";re&&(D.dataset.glassReady="",getComputedStyle(D).backgroundColor),D.style.transition=je;let Xe=Vn(O,[oe[0],oe[1],oe[2]],oe[3]),De=Be>0&&de[3]>.02?Vn(Xe,[de[0],de[1],de[2]],de[3]):null;Re=Pe||oe[3]<.02&&!De;let He=Ye?Vn(q[0],q[1],xe):Xe,nn=Ye&&he?Vn(he[0],he[1],xe):De??Xe,rn=Ye&&(He.some((hn,Mn)=>Math.abs(hn-Xe[Mn])>.004)||!!he!=!!De);q=[He,Xe],he=De?[nn,De]:null,xe=rn?0:1,Ye=!0,rn&&V.wake()}}if(z<2||H<2)return null;if(Re)return vt&&(vt=!1,delete D.dataset.glassReady),null;let Bt=U(Yt.x,-.12,1.15),mt=Math.max(.5,Ce.x),dt=at(1,Math.min(Qo,dn()),Bt)/mt,Pt=H*es/mt,St=Oe.length>0,zt=B?U(ze.x,0,St?1.2:1.06):0,tn=St?Gt*zt:H*(1+Xl)*zt,Zt=Math.max(1,y.current.restHeight??H),$t=H/2*dt+Pt*Ut.x,wn=(z/2-H/2)*dt+Pt*at(pt.x-Ut.x,pt.x*.5,yn(0,.15,zt)),Ht=St?Math.ceil((Oe[Oe.length-1].x-(z/2-Gt))*Pn.overshoot)+2:0,kn=Math.max(z/2*dt+Pt*pt.x,!St&&zt>.001?wn+$t:0),Xt=N.pulled?.sx??1,qt=N.pulled?.sy??1,zn=Xt===1&&qt===1?0:Math.max(z,H)<=ht.smallUntil?ht.smallStretchMax:ht.stretchMax,Ge=h?Math.ceil(za(H)/4)+3:0,Mt=y.current.optics,Un=(Mt?.shadow??1)>0,Sn=(h?34:34*.6)*Math.max(.05,Mt?.shadowSoftness??1)*1.5,Hn=((h?22:22*.5)*Math.max(0,Mt?.shadowOffset??1)*1.6+Sn)/ur,Dn=Un&&(Mt?.shadowSoftness??1)>1?Math.ceil(Zt*Sn/ur)+8:0,_n=Mt?.bendMode!=="bezel"?0:Mt.bendDepth===void 0?Math.min(.3*Math.min(z,H),36):U(Mt.bendDepth)*Math.min(z,H)/2,Xn=_n>0?{depth:_n,bend:(Mt?.refraction??2)*.5*_n,zoom:Mt?.zoom,split:.2*Math.max(0,Mt?.dispersion??.6),shine:Mt?.rimShine}:void 0,l=Xn&&Xn.bend<0?Math.ceil(-Xn.bend)+2:0,d=Math.max(8,Math.ceil(kn*(1+zn)-z/2+2),Ge,Ht,Dn,l),R=Math.max(10,Math.ceil($t*(1+zn)-H/2+2),Ge,Math.ceil(Dn/3),l),S=Math.max(Un?Math.round(Zt*Math.max(.8,Hn+.08)+4)+(Dn?8:0):R,l),p=R+(m>0||x>0?(Da-(Math.ceil(H)+R+S)%Da)%Da:0),M=m>0&&!g?(_a-(Math.ceil(z)+2*d)%_a)%_a:0,A=`${d+z/2}px ${p+H/2}px`,W=Xt===1&&qt===1?"":`${(1/Xt).toFixed(6)} ${(1/qt).toFixed(6)}`;(W!==un||W&&A!==Nt)&&(Q.style.transformOrigin=Nt=A,Q.style.scale=un=W);let I=D.getBoundingClientRect(),Y=U(Yt.x),F=Zt/ur,be=at(ur*.42,62,Y),ce=ke===null?999:ke*($t/(H/2)),ee=fe?fe.map(Ie=>Ie*($t/(H/2))):void 0,{tint:_e,blur:gt,optics:le}=y.current,Tt=Math.max(U(le?.light??1,0,3),1e-4),Ct=H*.34*qt*yn(0,.15,zt)*(1-yn(.8,1,zt)),bt=Math.hypot($t*qt,tn*dt*Xt/2)-$t*qt,Et=St?Oe.flatMap((Ie,X)=>{let _=Math.min(Fe[X]?.x??0,1+Pn.overshoot),te=at(Pn.seed,1,yn(0,Math.min(1,Pn.grown+X*Pn.grownStep),_)),me=at(at(Oe[0].x,Ie.x,U(Pn.from)),Ie.x,_);if(xt(X,me-Ie.x,te,U(_)),_<=.001)return[];let Ne=Zt*Pn.softness*yn(0,.15,_)*(1-yn(.8,1,_));return[{x:me,y:Ie.y,r:Ie.r*te,k:Ne*(1-.6*ut)}]}):void 0;return{left:-d-D.clientLeft,top:-p-D.clientTop,width:z+2*d+M,height:H+p+S,unit:F,cx:d+z/2,cy:p+H/2,hx:((z/2-tn/2)*dt+Pt*pt.x)*Xt,hy:$t*qt,radius:ce,corners:ee,bodyX:-tn/2*dt*Xt,droplets:Et,droplet:!St&&zt>.001?{x:wn*Xt,r:$t*qt,k:at(Ct,Math.min(Ct,4*bt),ut)}:void 0,bevel:(ke===null?be:Math.min(be,ce/F*1.2))*Math.max(.05,le?.bevel??1),band:ke===null||B?void 0:be*.35*Math.max(.05,le?.bendDepth??1),shadow:.12*at(.55,1,Y)*Math.max(0,le?.shadow??1)/Tt,shadowSoftness:34*at(.6,1,Y)*Math.max(.05,le?.shadowSoftness??1),shadowOffset:22*at(.5,1,Y)*Math.max(0,le?.shadowOffset??1),shadowFlush:le?.shadowFlush,strength:Tt,tune:le&&{rim:le.rim,rimWidth:le.rimWidth,fresnel:le.fresnel,inner:le.inner,reflection:le.reflection,caustic:le.caustic,mirror:le.mirror,bendCurve:le.bendCurve,bendDepth:le.bendDepth,saturation:le.saturation,frostEdge:le.frostEdge},color:Vn(q[0],q[1],xe),border:he?Vn(he[0],he[1],xe):void 0,borderAlpha:P?ge:void 0,borderWidth:P?le?.borderWidth:void 0,outline:P&&E?{...E,width:Math.max(0,le?.outlineWidth??1)}:void 0,surface:O,edgeClear:.2,cursorLight:le?.cursorLight??!0,pointerLight:!0,reflection:P?{height:Zt,live:o,paint:(Ie,X)=>{let _=D.getBoundingClientRect(),te={left:_.left+(_.width-z)/2-d,top:_.top+(_.height-H)/2-p,width:z+2*d+M,height:H+p+S};cr(Ie,(a?D.closest(a):null)??document.body,te,X,{skip:me=>me===D||me.hasAttribute("data-glass-skip")||!!s&&me.matches(s),onStale:ae})}}:void 0,refraction:P?{paint:Ie=>{Ie.translate(d,p);let X=Mr(O),_=X!==$.fill;$.fill=X,Ie.fillStyle=X,Ie.fillRect(-d,-p,z+2*d+M,H+p+S);let te=(a?D.closest(a):null)??document.body,me=D.getBoundingClientRect(),Ne=me.left+(me.width-z)/2,$e=me.top+(me.height-H)/2,re=Ie.canvas,je=`${re.width}:${re.height}:${Math.round(Ne*2)}:${Math.round($e*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Ee=performance.now();$.ctx||($.ctx=$.canvas.getContext("2d"));let oe={left:Ne-d,top:$e-p,right:Ne+z+d,bottom:$e+H+S},Be=Ne-$.lx+scrollX-$.sx,de=$e-$.ly+scrollY-$.sy,Pe=$.pinned.filter(Dt=>{let Rt=Dt.getBoundingClientRect();return Rt.width>0&&Rt.height>0&&Rt.right>oe.left&&Rt.left<oe.right&&Rt.bottom>oe.top&&Rt.top<oe.bottom}),Xe=scrollX===$.sx&&scrollY===$.sy?Pe.every(Dt=>$.painted.includes(Dt)):$.rigid&&!Pe.length&&!$.pins.some(Dt=>Dt.right>Be-d&&Dt.left<Be+z+d&&Dt.bottom>de-p&&Dt.top<de+H+S),De=!o&&Xe&&$.size===`${re.width}:${re.height}`&&Math.abs(Be)<.05&&Math.abs(de)<.05,He=Ie.getTransform(),nn=je!==$.key,rn=!o&&$.ex+$.ey>0&&Xe&&He.a===$.a&&He.d===$.d&&Be-d>$.box.left-.05&&de-p>$.box.top-.05&&Be+z+d<$.box.right+.05&&de+H+S<$.box.bottom+.05,hn=$.scrolled;$.scrolled=!1,$.near!==N.near&&($.near=N.near,$.stale=!0);let Mn=Ee-$.at>(o?12:120),In=De&&hn,Wt=!!$.ctx&&($.stale||(rn?_:nn&&!De||Mn&&!In));if(clearTimeout($.timer),$.timer=0,$.ctx&&Wt){$.stale=!1,$.key=je,$.at=Ee,$.size=`${re.width}:${re.height}`,$.lx=Ne,$.ly=$e,$.sx=scrollX,$.sy=scrollY;let Dt=o?0:m,Rt=o?0:x,tt=Math.round(Dt*He.a),xn=Math.round(Rt*He.d);$.ex=tt,$.ey=xn,$.a=He.a,$.d=He.d,$.e=He.e,$.f=He.f,$.box={left:-d-Dt,top:-p-Rt,right:z+d+Dt,bottom:H+S+Rt};let ft={left:oe.left-Dt,top:oe.top-Rt,right:oe.right+Dt,bottom:oe.bottom+Rt};($.canvas.width!==re.width+2*tt||$.canvas.height!==re.height+2*xn)&&($.canvas.width=re.width+2*tt,$.canvas.height=re.height+2*xn);let j=$.ctx;j.setTransform(1,0,0,1,0,0),j.clearRect(0,0,$.canvas.width,$.canvas.height),j.setTransform(He.a,He.b,He.c,He.d,He.e+tt,He.f+xn);let ct={pinned:[],touched:!1,loose:!1};Rn(j,te,{origin:{left:Ne,top:$e},region:ft,pinnedIn:oe,skip:Je=>Je===D||Je.hasAttribute("data-glass-skip")||!!N.near?.includes(Je)||!!s&&Je.matches(s),onStale:()=>{$.stale=!0,N.dirty=!0,V.wake()},found:ct}),$.pinned=ct.pinned,$.rigid=!ct.loose,$.painted=[],$.pins=[];for(let Je of ct.touched?ct.pinned:[]){let Ze=Je.getBoundingClientRect();Ze.width>0&&Ze.height>0&&Ze.right>oe.left&&Ze.left<oe.right&&Ze.bottom>oe.top&&Ze.top<oe.bottom&&($.painted.push(Je),$.pins.push({left:Ze.left-Ne,top:Ze.top-$e,right:Ze.right-Ne,bottom:Ze.bottom-$e}))}}Ie.save(),Ie.setTransform(1,0,0,1,0,0);let qe=rn&&!Wt,pn=qe?-Math.round($.ex+$.a*Be+$.e-He.e):-$.ex,mn=qe?-Math.round($.ey+$.d*de+$.f-He.f):-$.ey;Ie.drawImage($.canvas,pn,mn),Ie.restore(),(qe?!De||!hn&&Ee-$.at>Yr.after:In&&Mn&&!Wt)&&ql(Dt=>$.timer=Dt,()=>{$.stale=!0,N.repaint=!0,V.wake()});let vn=`${re.width}:${re.height}:${pn}:${mn}`,Jt=vn!==$.read;return $.read=vn,qe&&Jt&&(os=Ee),Wt||_||Jt},refract:at(44,37,Y)*Math.max(0,le?.refraction??1),magnify:Math.max(0,le?.magnify??0),dispersion:Math.max(0,le?.dispersion??.12),blurCenter:Math.max(0,le?.clearBlur??.35),blurEdge:Math.max(0,le?.clearBlurEdge??2.2),frost:U(Se?le?.dark?.tint??_e:_e),blur:gt,blurMix:le?.frostMix,radial:le?.bendMode==="radial"?.065*Math.max(0,le?.refraction??1):void 0,bezel:Xn}:void 0,screenX:I.left+I.width/2,screenY:I.top+I.height/2,scale:I.width/Math.max(z*Xt,.001)}},drawn:()=>{vt||(vt=!0,D.dataset.glassReady="")},lost:()=>{delete D.dataset.glassReady,N.grow=1}},pe=()=>D.matches(":disabled, [aria-disabled='true']"),ae=()=>{N.dirty=!0,V.wake()};K.current=ae,ne.current=()=>{!h||D.matches(":disabled")||(B&&w.current==="merged"&&ze.x>=rs?Ft=!0:Lt(),ae())},G.current=()=>{!h||D.matches(":disabled")||(ot&&(pt.v+=Kr.x,Ut.v+=Kr.y),Ke=Math.max(0,J.current??ns),V.light(N),ae())},ts.set(D,()=>{V.light(N),ae()});let Le=()=>ts.delete(D),Ae=()=>{!h||pe()||(Te=!0,V.wake())},Ue=()=>{Te=!1,V.wake()},se=ye=>{!h||ye.pointerType!=="mouse"||pe()||(ot=!0,ae())},ue=()=>{Te=!1,ot=!1,ae()},ie=(c?D.closest(c):null)??D;ie!==D&&(N.pressArea=ie),ie.addEventListener("pointerdown",Ae),ie.addEventListener("pointerup",Ue),ie.addEventListener("pointercancel",Ue),ie.addEventListener("pointerenter",se),ie.addEventListener("pointerleave",ue);let et=new IntersectionObserver(([ye])=>{N.visible=ye.isIntersecting,ae()});et.observe(D);let kt=new ResizeObserver(ae);kt.observe(D),D.addEventListener("glass-measure",ae);let fn=new MutationObserver(ae);fn.observe(D,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let jt=ye=>{let Bt=ye.target instanceof Element?ye.target:null;if(!Bt)$.scrolled=!0;else if(Bt.contains(D))$.stale=!0;else{let mt=Bt.getBoundingClientRect(),dt=Q.getBoundingClientRect();if(!(mt.right>dt.left&&mt.left<dt.right&&mt.bottom>dt.top&&mt.top<dt.bottom))return}N.repaint=!0,V.wake()};return P&&addEventListener("scroll",jt,{passive:!0,capture:!0}),V.add(N),()=>{V.remove(N),clearTimeout($.timer),Z.clearRect(0,0,Q.width,Q.height),et.disconnect(),kt.disconnect(),D.removeEventListener("glass-measure",ae),fn.disconnect(),removeEventListener("scroll",jt,{capture:!0}),ie.removeEventListener("pointerdown",Ae),ie.removeEventListener("pointerup",Ue),ie.removeEventListener("pointercancel",Ue),ie.removeEventListener("pointerenter",se),ie.removeEventListener("pointerleave",ue),delete D.dataset.glassReady,delete D.dataset.glassTone,D.style.removeProperty("--glass-bend");for(let ye of Oe)for(let Bt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])ye.el.style.removeProperty(Bt);Q.style.scale="",K.current=null,G.current=null,ne.current=null,Le()}},[e,a,o,m,x,g,s,c,u,h,v]),(0,Vt.jsxs)(Vt.Fragment,{children:[(0,Vt.jsx)(Tr,{}),(0,Vt.jsx)("canvas",{ref:L,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var en={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Kl=120,Yl=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,jl=`#version 300 es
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
}`,jr=.19;function Zl(e,t,n,r){let a=s=>s*e*Math.exp(-s/n)+t*Math.exp(-2*s/n);if(e*n/Math.E+t*Math.exp(-96/n)<jr)return 0;if(a(r)>=jr)return r;let o=Math.min(n,r);if(a(o)<jr)return o;let i=r;for(let s=0;s<24;s++){let c=(o+i)/2;a(c)>=jr?o=c:i=c}return i}var fr;function is(){if(fr!==void 0)return fr;fr=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let a=(h,f)=>{let b=t.createShader(h);return b?(t.shaderSource(b,f),t.compileShader(b),b):null},o=a(t.VERTEX_SHADER,Yl),i=a(t.FRAGMENT_SHADER,jl),s=t.createProgram();if(!o||!i||!s)return null;if(t.attachShader(s,o),t.attachShader(s,i),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){for(let h of[o,i])t.getShaderParameter(h,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(h));return null}t.useProgram(s),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let c=t.getAttribLocation(s,"aPos");t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(s,"uPage"),0);let u={};for(let h of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])u[h]=t.getUniformLocation(s,h);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{hr?.end(),fr=null}),fr={canvas:e,gl:t,at:u,tex:null,tw:0,th:0,picture:n,ctx:r},fr}var hr=null;function Jl(e,t,n,r){if(!Ql())return null;let a=Fn(),o=is();if(!a||!o)return null;let{canvas:i,gl:s,at:c,picture:u,ctx:h}=o,f=Math.max(120,t.span??en.span),b=f*en.reach,v=Math.max(0,Math.floor(e.x-b)),C=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-b)),T=Math.min(innerWidth,Math.ceil(e.x+b)),L=Math.min(innerHeight,Math.ceil(e.y+b)),w=T-v,m=L-C;if(w<8||m<8)return null;let x=Math.min(2,devicePixelRatio||1),g=hr?.gather??0;hr?.end();let y=E=>E.hasAttribute("data-glass-skip")||!!t.skip?.(E),K=!1,G=()=>{K=!1,h.setTransform(x,0,0,x,0,0),h.fillStyle=$n(document.body),h.fillRect(0,0,w,m),Rn(h,document.body,{origin:{left:v,top:C},region:{left:v,top:C,right:T,bottom:L},skip:y,onStale:()=>void(K=!0)}),s.texSubImage2D(s.TEXTURE_2D,0,0,0,s.RGBA,s.UNSIGNED_BYTE,u),s.generateMipmap(s.TEXTURE_2D)},J=()=>document.getAnimations().some(E=>{if(E.playState!=="running")return!1;let Se=E.effect?.target;if(!Se)return!1;for(let Re=Se;Re;Re=Re.parentElement)if(y(Re))return!1;let xe=Se.getBoundingClientRect();return xe.width>0&&xe.height>0&&xe.right>v&&xe.left<T&&xe.bottom>C&&xe.top<L});u.width=Math.round(w*x),u.height=Math.round(m*x),i.width=u.width,i.height=u.height,i.style.left=`${v}px`,i.style.top=`${C}px`,i.style.width=`${w}px`,i.style.height=`${m}px`,s.viewport(0,0,i.width,i.height),s.activeTexture(s.TEXTURE0),!o.tex||o.tw!==u.width||o.th!==u.height?(o.tex&&s.deleteTexture(o.tex),o.tex=s.createTexture(),s.bindTexture(s.TEXTURE_2D,o.tex),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texStorage2D(s.TEXTURE_2D,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,s.RGBA8,u.width,u.height),o.tw=u.width,o.th=u.height):s.bindTexture(s.TEXTURE_2D,o.tex),G();let ne=performance.now(),we=U(f/600,.25,1),ve=.5*b/Math.sqrt(en.tight);s.uniform2f(c.uRes,w,m),s.uniform1f(c.uDpr,x),s.uniform2f(c.uO,e.x-v,e.y-C),s.uniform1f(c.uSpan,f),s.uniform1f(c.uReach,b),s.uniform1f(c.uScale,we),s.uniform1f(c.uWidth,ve);let Q=en.pull,D=en.falloff*f,Z=(t.haze??en.haze)*we;s.uniform2f(c.uLean,Q,en.falloff),s.uniform4f(c.uWave,t.haze??en.haze,en.crest,en.trough,en.wake),s.uniform1f(c.uSplit,en.split);let V=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,P="",z=()=>{let E=t.keep?.getBoundingClientRect(),Se=E?`${E.left},${E.top},${E.width},${E.height}`:"";!E||Se===P||(P=Se,s.uniform4f(c.uKeep,E.left+E.width/2-v,E.top+E.height/2-C,E.width/2,E.height/2),s.uniform1f(c.uKeepR,Math.min(E.width/2,E.height/2,V)))};s.uniform4f(c.uKeep,0,0,0,0),s.uniform1f(c.uKeepR,0),z();let H=performance.now(),B=!1,ke=()=>{},fe=()=>{B||(B=!0,ke(),removeEventListener("scroll",O,{capture:!0}),removeEventListener("resize",fe),i.remove(),hr===q&&(hr=null))},O=()=>{r?.()||fe()},q={end:fe,gather:g};hr=q;let he=!0,ge=()=>{if(B)return!1;let E=performance.now();r?.()||(K?G():E-ne>=Kl&&(ne=E,J()&&G())),t.keep?.isConnected&&!r?.()&&z();let Se=n(E-H,g,b);if(!Se)return fe(),!1;q.gather=Se.gather;let xe=Se.ring>0?b:Zl(Math.abs(Se.gather)*Q,Math.abs(Se.haze)*Z,D,b);if(xe<=0)return he||(he=!0,s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT)),!0;he=!1,s.uniform1f(c.uGather,Se.gather),s.uniform1f(c.uHaze,Se.haze),s.uniform1f(c.uFront,Se.front),s.uniform1f(c.uRing,Se.ring),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);let Re=Math.max(0,Math.floor((e.x-v-xe-1)*x)),Ye=Math.min(i.width,Math.ceil((e.x-v+xe+1)*x)),Te=Math.max(0,Math.floor((e.y-C-xe-1)*x)),ot=Math.min(i.height,Math.ceil((e.y-C+xe+1)*x)),vt=Ye-Re<i.width||ot-Te<i.height;return vt&&(s.enable(s.SCISSOR_TEST),s.scissor(Re,i.height-ot,Math.max(0,Ye-Re),Math.max(0,ot-Te))),s.drawArrays(s.TRIANGLES,0,3),vt&&s.disable(s.SCISSOR_TEST),!0};return addEventListener("scroll",O,{capture:!0,passive:!0}),addEventListener("resize",fe),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),document.body.appendChild(i),ke=a.drive(ge),{end:fe,canvas:i}}function Ql(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!Fn()&&!!is()}var ss=2;function ls(e,t={}){let n=0,r=0,a=0,o=0,i=!1,s=Jl(e,t,(c,u,h)=>({gather:n,haze:r,front:a*h,ring:o}),()=>i);return s&&{lean:(c,u=c)=>{n=U(c,0,ss),r=U(u)},ripple:(c,u)=>{a=U(c),o=U(u,0,ss)},still:()=>void(i=!0),end:s.end,canvas:s.canvas}}var cs={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function fs(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:cs.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:cs.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Ga(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function $a(e,t,n,r){let a=(o,i,s)=>{let c=1-o;return 3*c*c*o*i+3*c*o*o*s+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let i=0,s=1;for(let c=0;c<24;c++){let u=(i+s)/2;a(u,e,n)<o?i=u:s=u}return a((i+s)/2,t,r)}}var hs=$a(.22,1,.36,1),Cr=[.22,1,.36,1],us=hs;function ec(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,a=e.easeY2??1;return t===.22&&n===1&&r===.36&&a===1?hs:((t!==Cr[0]||n!==Cr[1]||r!==Cr[2]||a!==Cr[3])&&(Cr=[t,n,r,a],us=$a(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),a)),us)}var ds=$a(.42,0,.58,1),sn=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function Wa(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var pr=60,tc=1.4,nc=.22,rc=.5,ac=100,oc=.45,sc=.2,ic=.55;function ps(e,t,n,r,a,o,i){let s=Ga(a),c=Math.min(Math.max(e,0),1)*s,u=c-a.anticipation,h=sn(0,Math.max(a.anticipation,.001),c),f=Math.min(Math.max(u/a.travel,0),1),b=ec(a)(f),v=a.type==="center",C=a.type==="horizontal",T=v?1:tc,L=t.x+t.w/2,w=t.y+t.h/2,m=Math.min(t.w,t.h)/2,x=C?t.h:t.w,g=v?0:Math.max(0,x/2-m),y=C?Math.PI/2:0,K=Math.cos(y),G=Math.sin(y),J=0;if(!v&&o){let ge=C?o.y-w:o.x-L;J=Math.min(Math.max(ge/Math.max(x/2,1),-1),1)}let ne=J*x/2*a.orientation,we=J*a.orientation*oc,ve=y+we,Q=sn(0,.45,b),D=Math.cos(ve),Z=Math.sin(ve),V=0;for(let ge=0;ge<4;ge++){let E=(ge&1?n:0)-L-ne*K,Se=(ge&2?r:0)-w-ne*G;V=Math.max(V,Math.hypot((D*E+Z*Se)*T,-Z*E+D*Se))}let P=V+(a.swell+pr)*T,z=1-sn(sc,ic,f),H=m+Math.max(a.launchGap,0),B=u<0?H+a.inhale*(1-h):H+(P+ac-H)*b,ke=Math.min(rc*Math.max(a.gatherGlow,0),1),fe=m-a.rimSoftness,O=V+(a.rimSoftness+a.swell)*T,q=i??Wa(),he=sn(0,.1,b);return q.ox=L+ne*he*K,q.oy=w+ne*he*G,q.tilt=y+we*he,q.spine=g*(1-Q),q.radius=B,q.moved=b,q.squash=1+(T-1)*sn(0,.5,b),q.time=c,q.energy=sn(0,.05,f)*z,q.swell=a.swell*sn(0,.3,b),q.width=n,q.height=r,q.gravity=a.pull*h*(1-sn(0,nc,u)),q.glow=u<0?ke*h:(ke+(1-ke)*sn(0,.07,f))*z,q.clearRadius=fe+(O-fe)*ds((u-a.linger)/Math.max(a.rimFade,.01)),q.hairClearRadius=fe+(O-fe)*ds((u-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),q.rim=a.rimStrength*sn(0,.1,f)*(1-sn(.9,1,c/s)),q.sparkle=sn(0,Math.max(a.anticipation,.001)*.35,c),q.flying=Math.max(u,0),q.launched=u>0,q.hasCleared=B>P,q.ring=v,q.sideways=C,q.hold=v?m:0,q}var er=7,lc=new Float32Array(er*3),Oa=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function ms(e,t,n,r,a){let o=Math.max(t/2-r,0),i=Math.max(n/2-r,0),s=4*(o+i+.5*Math.PI*r),c=lc;for(let u=0;u<er;u++){let h=Oa(u,12.9898,1.3),f=Oa(u,78.233,4.1),b=Oa(u,39.425,2.7),v=s*(u+.35*h)/er+e*(-22+44*f)*(1+2*a),C=s/er*(.2+.25*b),T=(.25+.3*a)*Math.sin(e*(1.1+1.2*h)*(1+a)+u*2.4);c[u*3]=v,c[u*3+1]=C,c[u*3+2]=(.2+2.6*f)*(1+T)}return c}var cc=.22,uc=.3,Zr=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function gs(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,a=i=>r*i%1,o=a(.5497004779);t.push({index:r,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*a(.6457513111)),size:e.particleSize*(.55+.45*o*o),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return t}function bs(e,t,n,r,a={x:0,y:0,a:0}){let o=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),i=e.brightness*(.7+.3*o),s=Math.min(Math.max(r.particleSpread,0),1),c=n.x+n.w/2,u=n.y+n.h/2;if(!t.launched){let x=t.time/e.hop+e.hopOffset,g=Math.floor(x),y=x-g,K=sn(0,.25,y)*(1-sn(.55,1,y)),G=1-sn(r.anticipation*.75,r.anticipation,t.time),J=t.sparkle*K*G*i*r.gatherDots;if(t.ring){let q=Zr(e.index,g,1)*2*Math.PI,he=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,E=he+Math.max(r.particleReach-he,0)*Zr(e.index,g,2)-r.particleFlight*y*y;return a.x=c+Math.cos(q)*E,a.y=u+Math.sin(q)*E,a.a=J,a}let ne=(t.sideways?n.h:n.w)/2,we=(t.sideways?n.w:n.h)/2,ve=(Zr(e.index,g,1)*2-1)*(ne+24),Q=r.particleGap+r.particleFlight,D=Q+Math.max(r.particleReach-Q,0)*Zr(e.index,g,2),Z=Math.min(n.w,n.h)/2,V=we+D,P=Math.min(Math.max(ve,-ne+Z),ne-Z),z=t.sideways?c+V:c+ve,H=t.sideways?u+ve:u-V,B=(t.sideways?c+we:c+P)-z,ke=(t.sideways?u+P:u-we)-H,fe=Math.max(Math.hypot(B,ke),1),O=r.particleFlight*y*y;return a.x=z+B/fe*O,a.y=H+ke/fe*O,a.a=J,a}let f=(1-sn(e.life*.55,e.life,t.flying))*i,b=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let x=Math.min(n.w,n.h)/2,g=x+((t.radius-x)*e.pace+e.drift*t.flying)*s,y=Math.cos(e.heading),K=Math.sin(e.heading);return a.x=t.ox+y*g-K*b,a.y=t.oy+K*g+y*b,a.a=f,a}let v=Math.min(n.w,n.h)/2,C=1+cc*t.moved*e.pace*s,T=e.column*(t.sideways?n.h:n.w)/2*C+b,L=(v+(t.radius-v)*e.pace*s)*(1-uc*e.column*e.column)+e.drift*t.flying*s,w=Math.cos(t.tilt),m=Math.sin(t.tilt);return a.x=t.ox+w*T+m*L,a.y=t.oy+m*T-w*L,a.a=f,a}function Jr(e){let t=c=>{let u=c/255;return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)},[n,r,a]=[t(e[0]),t(e[1]),t(e[2])],o=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*a),i=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*a),s=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*a);return[.2104542553*o+.793617785*i-.0040720468*s,1.9779984951*o-2.428592205*i+.4505937099*s,.0259040371*o+.7827717662*i-.808675766*s]}var Ua=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,dc=`#version 300 es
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
}`,fc=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,hc=`#version 300 es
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
uniform vec3 uLumps[${er}];
out vec4 outColor;

const float coverZone = ${pr.toFixed(1)};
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
  for (int i = 0; i < ${er}; i++) {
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
}`,pc=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,mc=`#version 300 es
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
}`;function ws(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function Qr(e,t,n){let r=e.createProgram();if(e.attachShader(r,ws(e,e.VERTEX_SHADER,t)),e.attachShader(r,ws(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let a=new Map;return{p:r,loc:i=>(a.has(i)||a.set(i,e.getUniformLocation(r,i)),a.get(i))}}var gc=["uC0","uC1","uC2","uR0","uR1","uR2"],tr=7;function vs(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var ea=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Qr(r,Ua,hc),this.blur=Qr(r,Ua,dc),this.copy=Qr(r,Ua,fc),this.dot=Qr(r,pc,mc),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,a=!1){let o=this.gl,i=o.createTexture();return o.bindTexture(o.TEXTURE_2D,i),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),a&&o.generateMipmap(o.TEXTURE_2D),i}target(t,n){let r=this.gl,a=this.texture(t,n),o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0),{tex:a,fb:o,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,a,o){let i=this.gl,s=n/this.sizePt.w,c=a*s,u=Math.max(1,Math.round(c/5)),h=Math.max(1,Math.round(n/u)),f=Math.max(1,Math.round(r/u)),b=o;(!b||b.w!==h||b.h!==f)&&(this.drop(b),b=this.target(h,f));let v=this.scratch(h,f);i.viewport(0,0,h,f),i.bindFramebuffer(i.FRAMEBUFFER,b.fb),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.useProgram(this.copy.p),i.uniform1i(this.copy.loc("uTex"),0),i.uniform1f(this.copy.loc("uLod"),Math.log2(u)),this.quadDraw(this.copy);let C=c/u;return i.useProgram(this.blur.p),i.uniform1i(this.blur.loc("uTex"),0),i.uniform1f(this.blur.loc("uSigma"),Math.max(C,.01)),i.bindFramebuffer(i.FRAMEBUFFER,v.fb),i.bindTexture(i.TEXTURE_2D,b.tex),i.uniform2f(this.blur.loc("uStep"),1/h,0),this.quadDraw(this.blur),i.bindFramebuffer(i.FRAMEBUFFER,b.fb),i.bindTexture(i.TEXTURE_2D,v.tex),i.uniform2f(this.blur.loc("uStep"),0,1/f),this.quadDraw(this.blur),i.bindFramebuffer(i.FRAMEBUFFER,null),b}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,a=this.scratches.get(r);return a||(a=this.target(t,n),this.scratches.set(r,a)),a}setScreen(t,n,r,a,o="content"){if(!this.ok)return;let i=this.gl,{w:s,h:c}=vs(t);this.sizePt.w=n,this.sizePt.h=r;let u=this.screens[o];u&&(u.w!==s||u.h!==c)&&(this.dropScreen(u),u=null),u?(i.bindTexture(i.TEXTURE_2D,u.sharp),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,t),i.generateMipmap(i.TEXTURE_2D)):u={sharp:this.texture(s,c,t,!0),near:null,far:null,w:s,h:c},u.near=this.blurred(u.sharp,u.w,u.h,tr,u.near),u.far=this.blurred(u.sharp,u.w,u.h,Math.max(a,tr),u.far),this.screens[o]=u,this.farBlur=a}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,a){if(!this.ok)return;let o=this.screens[t];if(!o)return;let{w:i,h:s}=vs(n);if(r<0||a<0||r+i>o.w||a+s>o.h)return;let c=this.gl;c.bindTexture(c.TEXTURE_2D,o.sharp),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.texSubImage2D(c.TEXTURE_2D,0,r,a,c.RGBA,c.UNSIGNED_BYTE,n),c.generateMipmap(c.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,tr,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,tr),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,tr),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,a,o={}){if(!this.ok)return;let i=this.screens.content;if(!i&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let s=o.same?i:this.screens.revealed??i,c=this.gl,u=this.canvas.width,h=this.canvas.height;c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,u,h),c.disable(c.BLEND);let f=this.main;c.useProgram(f.p);let b=i?null:this.blankTexture();for(let g=0;g<6;g++){let y=g<3?i:s,K=y?g%3===0?y.sharp:g%3===1?y.near.tex:y.far.tex:b;c.activeTexture(c.TEXTURE0+g),c.bindTexture(c.TEXTURE_2D,K),c.uniform1i(f.loc(gc[g]),g)}c.uniform2f(f.loc("uSize"),this.sizePt.w,this.sizePt.h),c.uniform2f(f.loc("uPx"),u,h);let v=!!t;if(c.uniform1i(f.loc("uLive"),v?1:0),!t){c.uniform1i(f.loc("uRevealed"),0),this.quadDraw(f);return}let C=i?Math.min(Math.max(o.gain??1,0),1):0,T=t.energy*C,L=t.gravity*C,w=this.field;w[0]=t.ox,w[1]=t.oy,w[2]=t.spine,w[3]=t.radius,w[4]=t.squash,w[5]=t.time,w[6]=T,w[7]=t.swell,w[8]=t.width,w[9]=t.height,w[10]=L,w[11]=t.glow,w[12]=t.clearRadius,w[13]=t.rim,w[14]=t.tilt,w[15]=t.ring?1:0,w[16]=t.hold,w[17]=t.launched?1:0,w[18]=t.hairClearRadius,c.uniform1fv(f.loc("uF"),w);let m=T>0;c.uniform1i(f.loc("uContent"),t.hasCleared?0:1),c.uniform1i(f.loc("uRevealed"),t.launched?1:0),c.uniform1i(f.loc("uLens"),m||L>0?1:0),c.uniform1i(f.loc("uSame"),o.same||s===i?1:0),c.uniform1i(f.loc("uRound"),o.round?1:0),c.uniform1f(f.loc("uFloor"),Math.min(Math.max(o.floor??(this.alpha?0:1),0),1)),c.uniform1f(f.loc("uRelease"),Math.max(o.release??0,0)),c.uniform1f(f.loc("uAmplitude"),n.amplitude),c.uniform1f(f.loc("uLensWidth"),n.lensWidth),c.uniform1f(f.loc("uAberration"),n.aberration),c.uniform1f(f.loc("uBlur"),m?Math.max(n.blur,tr):0),c.uniform1f(f.loc("uBlurAhead"),n.blurAhead),c.uniform1f(f.loc("uBlurBehind"),n.blurBehind),c.uniform1f(f.loc("uNear"),tr);let x=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let g=0;g<x;g++)this.pal.set(Jr(n.palette.colors[g]),g*3);this.ahead.set(Jr(n.palette.ahead)),this.behind.set(Jr(n.palette.behind))}if(c.uniform3fv(f.loc("uPal"),this.pal),c.uniform1i(f.loc("uPalCount"),Math.max(x,1)),c.uniform3fv(f.loc("uAhead"),this.ahead),c.uniform3fv(f.loc("uBehind"),this.behind),c.uniform1f(f.loc("uLead"),n.lead),c.uniform1f(f.loc("uTail"),n.tail),c.uniform1f(f.loc("uStrength"),n.strength),c.uniform1f(f.loc("uRimWidth"),n.rimWidth),c.uniform1f(f.loc("uRimSoftness"),n.rimSoftness),c.uniform1f(f.loc("uCorner"),n.cornerRadius),c.uniform1f(f.loc("uUneven"),n.rimUnevenness),c.uniform1f(f.loc("uPulse"),n.rimPulse),c.uniform1f(f.loc("uHairW"),n.hairlineWidth),c.uniform1f(f.loc("uHairO"),n.hairlineOpacity),c.uniform1f(f.loc("uHairWhite"),n.hairlineWhite),c.uniform3fv(f.loc("uLumps"),r),this.quadDraw(f),a&&a.count>0){let g=this.dot;c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA),c.useProgram(g.p),c.uniform2f(g.loc("uSize"),this.sizePt.w,this.sizePt.h);let y=u/this.sizePt.w;c.uniform1f(g.loc("uScale"),y),c.uniform1f(g.loc("uPoint"),Math.ceil((n.particleSize+1)*y)+2),c.bindBuffer(c.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(c.bufferData(c.ARRAY_BUFFER,a.data.byteLength,c.DYNAMIC_DRAW),this.dotsSize=a.data.length),c.bufferSubData(c.ARRAY_BUFFER,0,a.data,0,a.count*3),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,3,c.FLOAT,!1,0,0),c.drawArrays(c.POINTS,0,a.count),c.disable(c.BLEND)}}prime(t,n,r,a,o={}){if(!this.ok)return;let i=this.gl;i.enable(i.SCISSOR_TEST),i.scissor(0,0,1,1),this.render(t,n,r,a,o),i.disable(i.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var bc=["top","bottom","left","right","center"],ys={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},wc=`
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
`,ks=200,na=["pointerdown","wheel","keydown"],vc=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,xc=`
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
}`,mr;function yc(){if(mr!==void 0)return mr;mr=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(c,u)=>{let h=t.createShader(c);return h?(t.shaderSource(h,u),t.compileShader(h),h):null},r=n(t.VERTEX_SHADER,vc),a=n(t.FRAGMENT_SHADER,xc),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(a)),null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let i=t.getAttribLocation(o,"a");t.enableVertexAttribArray(i),t.vertexAttribPointer(i,2,t.FLOAT,!1,0,0);let s={};for(let c of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])s[c]=t.getUniformLocation(o,c);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),mr=void 0}),Ss(),mr={canvas:e,gl:t,at:s,hue:Math.random()*.4,born:performance.now()},mr}function Ss(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=wc,document.head.appendChild(e)}function ra(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),o=a.getPropertyValue("view-transition-name");o&&o!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=a.display!=="none"}n=r?t.nextNode():kc(t)}}function kc(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function Ms(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var Ar,Sc=393*852,Mc=9e6,Ec={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Rc(){if(Ar!==void 0)return Ar;Ar=null;let e=document.createElement("canvas"),t=new ea(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let a of r.pictures)a.remove();Ar=void 0}),Ss();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let o=a.sheet;o&&(o.insertRule("html[data-sweep]::view-transition-old(root) {}",0),o.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[o.cssRules[0],o.cssRules[1]])}catch{}return Ar=r,r}var Tc=e=>{let[t,n,r]=Rs(e);return[t*255,n*255,r*255]},ta=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function Cc(e,t){if(e){let[r,a,o,i]=[0,1,2,3].map(s=>Tc(e[s%e.length]));return{colors:[a,o,r,i,a,ta(o,i,.5),ta(a,r,.5)],ahead:i,behind:r}}let n=r=>[0,1,2].map(a=>U(t.a[a]+t.b[a]*Math.cos(2*Math.PI*(t.c[a]*r+t.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:ta(n(.2),[255,255,255],.45),behind:ta(n(.7),[0,0,0],.3)}}function Ac({point:e,keep:t,under:n,span:r,above:a,work:o,change:i,S:s,from:c,colors:u,taken:h,engine:f,w:b}){nr=!0;let v=t instanceof HTMLElement?t:null,C=v?.contains(document.activeElement)?document.activeElement:null;v&&(v.inert=!0);let T=()=>{!v||!v.inert||(v.inert=!1,C?.isConnected&&document.activeElement===document.body&&C.focus({preventScroll:!0}))},{canvas:L,renderer:w,pictures:m}=b,x=document.documentElement,g=innerWidth,y=innerHeight,K=h?.lean.canvas.isConnected?h:null,G=K?K.lean:Cs(e,r,t,a),J=K?.gather??0,ne=K?.haze??0,we=As(t,e,s.sink,J),ve=()=>s.beat>0?gr(s.beat):void 0,Q=c==="center",D=Q?"center":c==="left"||c==="right"?"horizontal":"vertical",Z=c==="right",V=c==="top",P=U(Math.sqrt(g*y/Sc),.6,2.2),z=g/P,H=y/P,B=fs(D),ke=B;for(let[N,pe]of Object.entries({...Ec,...s.wave}))typeof pe=="number"&&Number.isFinite(pe)&&(ke[N]=pe);B.palette=Cc(u,s.palette),B.cornerRadius=0,B.hairlineWidth/=Math.sqrt(P),B.particleSize/=Math.sqrt(P);let fe=Ga(B),O=gs(B),q={data:new Float32Array(O.length*3),count:0},he=Wa(),ge={x:0,y:0,a:0},E=Q&&n?.isConnected?n.getBoundingClientRect():null,Se=Z?g-e.x:e.x,xe=V?y-e.y:e.y,Re;if(Q)Re=E&&E.width>0?{x:E.left,y:E.top,w:E.width,h:E.height}:{x:Se-29*P,y:xe-29*P,w:58*P,h:58*P};else if(D==="horizontal"){let N=Math.min(y*.5,240*P);Re={x:-20*P,y:xe-N/2,w:40*P,h:N}}else{let N=Math.min(g-48*P,345*P);Re={x:Se-N/2,y:y-20*P,w:N,h:40*P}}let Ye={x:Re.x/P,y:Re.y/P,w:Re.w/P,h:Re.h/P},Te=Math.min(2,devicePixelRatio||1,Math.sqrt(Mc/(g*y))),ot=Math.max(1,Math.round(g*Te)),vt=Math.max(1,Math.round(y*Te)),$=N=>N.hasAttribute("data-glass-skip")||N===t,Yt=(N,pe)=>{let ae=m[N];ae.isConnected||document.body.appendChild(ae),(ae.width!==ot||ae.height!==vt)&&(ae.width=ot,ae.height=vt);let Le=ae.getContext("2d");return Le?(Le.setTransform(Z?-Te:Te,0,0,V?-Te:Te,Z?ot:0,V?vt:0),Le.globalAlpha=1,Le.fillStyle=$n(document.body),Le.fillRect(0,0,g,y),Rn(Le,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:g,bottom:y},skip:$}),w.setScreen(ae,z,H,B.blur,pe),!0):!1};L.width=ot,L.height=vt,L.style.width=`${g}px`,L.style.height=`${y}px`,L.style.transform=Z||V?`scale(${Z?-1:1}, ${V?-1:1})`:"",w.clear();let pt=(N=0,pe=0)=>{let ae=he.radius-pr;if(ae<=0)return"none";let Le=[],Ae=(ue,ie)=>Le.push(`${(ue-N).toFixed(1)}px ${(ie-pe).toFixed(1)}px`);for(let[ue,ie]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Ae(ue*g,ie*y);let Ue=Math.cos(he.tilt),se=Math.sin(he.tilt);for(let ue=0;ue<=56;ue++){let ie=ue/56*Math.PI*2,et=((Math.cos(ie)>=0?he.spine:-he.spine)+ae*Math.cos(ie))/he.squash,kt=ae*Math.sin(ie),fn=(he.ox+Ue*et-se*kt)*P,jt=(he.oy+se*et+Ue*kt)*P;Ae(Z?g-fn:fn,V?y-jt:jt)}return`polygon(evenodd, ${Le.join(", ")})`},Ut=pr+B.swell+12,Ce="waiting",ze=performance.now(),Oe=0,We=0,xt=0,Gt=1,Ve={gather:J,haze:ne},Fe=!1,ut=null,Ke=null,it=new Set,Ft=()=>{for(let N of b.cut??[])N.style.clipPath=""},Lt=()=>{let N=!!ut&&!he.hasCleared;ut?.skipTransition(),G?.end(),G=null,T(),N&&Fe&&(Fe=!1,Yt(1,"content"))},Me=N=>{Lt(),N instanceof PointerEvent&&N.isPrimary&&N.button===0&&Ts(N)},lt=()=>{ut=null,Ke?.cancel(),Ke=null,Ft();for(let N of na)removeEventListener(N,Me,!0);x.removeAttribute("data-sweep"),Ms(it),t?.removeAttribute("data-sweep-kept"),Ce==="run"&&Lt()},yt=()=>{xt=performance.now(),Gt=Ve.gather,Ce="run"},un=N=>N.catch(()=>{}).then(()=>{Lt(),Fe=!1,Yt(0,"content"),requestAnimationFrame(yt)}),Nt=()=>{Ce="turn",G?.still(),Yt(0,"content"),document.body.appendChild(L),ra(it),x.setAttribute("data-sweep",""),E&&t?.setAttribute("data-sweep-kept","");let N=Promise.resolve(),pe=!1,ae=document.startViewTransition(async()=>{N=Promise.resolve().then(i),pe=!await Promise.race([N.then(()=>!0,()=>!0),gr(ks).then(()=>!1)]),pe||(Fe=Yt(1,"revealed"),ra(it))});ut=ae,ae.finished.catch(()=>{}).then(lt),ae.ready.then(()=>{if(pe){ae.skipTransition(),un(N);return}if(E)try{Ke=x.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),Ke.pause()}catch{}for(let Le of na)addEventListener(Le,Me,{capture:!0,passive:!0});yt()},()=>void un(N))},bn=()=>{G?.end(),G=null,we.end(),ut?.skipTransition(),Ft(),w.lost||w.clear(),L.remove(),nr=!1,T()};Promise.all([o,gr(s.gather)]).then(ve).then(()=>{Oe=performance.now(),We=Ve.gather,Ce="snap"},bn);let dn=E?Math.max(...[E.left,E.right].flatMap(N=>[E.top,E.bottom].map(pe=>Math.hypot(N-(E.left+E.width/2),pe-(E.top+E.height/2))))):0;return f.drive(()=>{if(!nr)return!1;let N=performance.now(),{gather:pe,haze:ae}=Ve;if(Ce==="waiting"||Ce==="snap"){let Le=U((N-ze)/(s.gather+s.beat));if(pe=J+Math.max(0,s.hold-J)*Tn(Le)*Le,ae=ne,Ce==="snap"){let Ae=Math.max(s.strike,We),Ue=Ae>0?s.snap*(1-We/Ae):0,se=Ue>0?U((N-Oe)/Ue):1;if(pe=We+(Ae-We)*Es(se),ae=ne+(1-ne)*Tn(se),se>=1)return Ve={gather:pe,haze:ae},G?.lean(pe,ae),we.to(pe),Nt(),!0}}else if(Ce==="run"){if(w.lost)return bn(),!1;let Le=N-xt,Ae=U(Le/(fe*1e3)),Ue=Math.max(0,1-Le/Math.max(1,s.letGo))**2;if(pe=Gt*Ue,ae=Math.min(1,Gt)*Ue,Ae>=1)return bn(),!1;if(ps(Ae,Ye,z,H,B,null,he),ut){if(he.hasCleared)Lt();else if(b.cut){b.cut[0].style.clipPath=pt();let ue=G?.canvas.getBoundingClientRect();b.cut[1].style.clipPath=ue?pt(ue.left,ue.top):""}Ke&&(Ke.currentTime=Tn(U((he.radius*P-dn-24)/(.3*y)))*1e3)}let se=0;for(let ue of O)bs(ue,he,Ye,B,ge),!(ge.a<=.002)&&(q.data[se*3]=ge.x,q.data[se*3+1]=ge.y,q.data[se*3+2]=Math.floor(ue.size*10)+Math.min(ge.a,.999),se++);q.count=se,w.setSize(z,H),w.setBlur(B.blur),w.render(he,B,ms(Ae*fe,z,H,0,B.rimPulse),q,{floor:0,gain:1,round:!0,same:!Fe,release:Fe?Ut:0})}return Ve={gather:pe,haze:ae},G?.lean(pe,ae),we.to(pe),!0}),!0}var Tn=e=>e*e*(3-2*e),Es=e=>1-(1-e)**3,Rs=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},gr=e=>new Promise(t=>setTimeout(t,e));function Ts(e){let t=a=>{if(r(),a.target!==document.documentElement)return;let o=document.elementFromPoint(e.clientX,e.clientY);!(o instanceof HTMLElement)||o===document.documentElement||(a.stopImmediatePropagation(),o.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),o.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function Lc({zone:e,along:t,lag:n,center:r,sideways:a,far:o}){let c=n+e,u=Math.ceil((c+e+1.5*t)/4),h=u*4,f=document.createElement("canvas");f.width=a?u:96,f.height=a?96:u;let b=f.getContext("2d");if(!b)return null;let v=b.createImageData(f.width,f.height);for(let L=0;L<96;L++){let w=U(((L+.5)/96-r)/.5,-1,1),m=c-n*w*w;for(let x=0;x<u;x++){let g=U(((x+.5)*4-m+e)/(2*e)),y=o?u-1-x:x;v.data[(a?L*f.width+y:y*f.width+L)*4+3]=Math.round(255*g*g*(3-2*g))}}b.putImageData(v,0,0);let C=f.toDataURL("image/png"),T=new Image;return T.src=C,T.decode?.().catch(()=>{}),{url:C,length:h,crest:c,read:T}}var nr=!1,Pc=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Cs=(e,t,n,r)=>ls(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(a=>a===n)});function As(e,t,n,r){let a=n>0&&e instanceof HTMLElement?e:null;if(!a)return{to:s=>{},end:()=>{}};let o=a.getBoundingClientRect(),i={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${t.x-o.left}px ${t.y-o.top}px`,{to:s=>void(a.style.transform=`scale(${(1/(1+n*en.pull*Math.max(0,s-r))).toFixed(4)})`),end:()=>{a.style.transformOrigin=i.origin,a.style.transform=i.transform}}}var xs=null;function Ls({at:e,keep:t,under:n=t,span:r,above:a,tune:o,work:i,change:s,...c}){let u={...ys,...o},h=c.from??u.from,f=c.colors!==void 0?c.colors:u.colors,b=xs;xs=null;let v=Pc()&&!nr?Fn():null,C=v&&u.look==="wave"?Rc():null;if(v&&C)return Ac({point:e,keep:t,under:n,span:r,above:a,work:i,change:s,S:u,from:h,colors:f?.length?f:null,taken:b,engine:v,w:C});let T=v&&yc();if(!v||!T)return b?.lean.end(),!1;nr=!0;let L=t instanceof HTMLElement?t:null,w=L?.contains(document.activeElement)?document.activeElement:null;L&&(L.inert=!0);let{canvas:m,gl:x,at:g}=T,y=document.documentElement,K=innerWidth,G=innerHeight,J=Math.min(2,devicePixelRatio||1),ne=b?.lean.canvas.isConnected?b:null,we=ne?ne.lean:Cs(e,r,t,a),ve=ne?.gather??0,Q=ne?.haze??0,D=As(t,e,u.sink,ve),Z=()=>u.beat>0?gr(u.beat):void 0,V=f?.length?f:null,P=h==="center",z=h==="left"||h==="right",H=h==="bottom"||h==="right",B=u.wake>0&&!!V,ke=Math.max(.2,u.linger),fe=B?ke:Math.max(.2,Math.sqrt(4.6/u.tight)),O=Math.hypot(Math.max(e.x,K-e.x),Math.max(e.y,G-e.y))/G,q=P?{start:0,end:O+fe}:{start:-.2,end:1+fe+u.curve},he=U(z?e.y/G:e.x/K),ge=(N,pe)=>{let ae=H?1-pe:pe;return z?[ae*K,N*G]:[N*K,ae*G]},E=(N,pe=0,ae=0)=>{let Le=q.start+(q.end-q.start)*N,Ae=[],Ue=(se,ue)=>Ae.push(`${(se-pe).toFixed(1)}px ${(ue-ae).toFixed(1)}px`);if(P){let se=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[ue,ie]of se)Ue(ue*K,ie*G);for(let ue=0;ue<=48;ue++){let ie=ue/48*Math.PI*2;Ue(e.x+Math.cos(ie)*Le*G,e.y+Math.sin(ie)*Le*G)}return`polygon(evenodd, ${Ae.join(", ")})`}for(let se=0;se<=32;se++){let ue=-.02+1.04*se/32,ie=U((ue-he)/.5,-1,1);Ue(...ge(ue,Le-u.curve*ie*ie))}return Ue(...ge(1.02,Le+3)),Ue(...ge(-.02,Le+3)),`polygon(${Ae.join(", ")})`},Se=z?K:G,xe=P?0:Math.max(0,u.soft)*.5*Se/Math.sqrt(u.tight),Re=xe>0?Lc({zone:xe,along:Se,lag:u.curve*Se,center:he,sideways:z,far:H}):null,Ye=((P?O:1+u.curve+xe/Se)-q.start)/(q.end-q.start);m.width=Math.round(K*J),m.height=Math.round(G*J),m.style.width=`${K}px`,m.style.height=`${G}px`,x.viewport(0,0,m.width,m.height),x.uniform2f(g.uRes,m.width,m.height),x.uniform1f(g.uTight,u.tight),x.uniform2f(g.uTravel,q.start,q.end),x.uniform1f(g.uHue,T.hue),x.uniform1f(g.uBrightness,y.getAttribute("data-theme")==="dark"?u.dim:u.brightness),x.uniform1f(g.uSwell,u.swell),x.uniform1f(g.uCurve,u.curve),x.uniform1f(g.uCenter,he),x.uniform1f(g.uFrom,bc.indexOf(h)),x.uniform2f(g.uOrigin,e.x*J,e.y*J),x.uniform1f(g.uEdge,u.edge*J),x.uniform1f(g.uTones,u.tones),x.uniform1f(g.uWake,u.wake*J),x.uniform1f(g.uLine,Math.max(.5,u.line)*J),x.uniform1f(g.uDots,u.dots),x.uniform1f(g.uDpr,J),x.uniform1f(g.uLinger,ke);let Te=P&&n?n.getBoundingClientRect():null,ot=()=>{let N=n?.isConnected?n.getBoundingClientRect():null;if(!n||!N||N.width<=0)return;let pe=Math.min(N.width/2,N.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);x.uniform4f(g.uUnder,(N.left+N.width/2)*J,(N.top+N.height/2)*J,N.width/2*J,N.height/2*J),x.uniform1f(g.uUnderR,pe*J)};x.uniform4f(g.uUnder,0,0,0,0),Te&&ot();let vt=Te?Math.max(Math.hypot(Te.left-e.x,Te.top-e.y),Math.hypot(Te.right-e.x,Te.top-e.y),Math.hypot(Te.left-e.x,Te.bottom-e.y),Math.hypot(Te.right-e.x,Te.bottom-e.y)):0,$=[(vt+24)/(q.end*G),(vt+24)/(q.end*G)+.3/q.end].map(N=>U(N,0,.98)),Yt=N=>1-Tn(U((N-$[0])/Math.max(.001,$[1]-$[0])));if(x.uniform1f(g.uStops,V?1:0),V)for(let N=0;N<4;N++)x.uniform3f(g[`uC${N}`],...Rs(V[N%V.length]));let{a:pt,b:Ut,c:Ce,d:ze}=u.palette;x.uniform3f(g.uPalA,pt[0],pt[1],pt[2]),x.uniform3f(g.uPalB,Ut[0],Ut[1],Ut[2]),x.uniform3f(g.uPalC,Ce[0],Ce[1],Ce[2]),x.uniform3f(g.uPalD,ze[0],ze[1],ze[2]),x.clearColor(0,0,0,0),x.clear(x.COLOR_BUFFER_BIT),document.body.appendChild(m);let Oe=u.hold>=u.strike,We="waiting",xt=performance.now(),Gt=0,Ve=0,Fe=0,ut=1,Ke=1,it={gather:ve,haze:Q,progress:0,strength:0},Ft=null,Lt=[],Me=new Set,lt=()=>{Ft?.skipTransition(),we?.end(),we=null},yt=N=>{lt(),N instanceof PointerEvent&&N.isPrimary&&N.button===0&&Ts(N)},un=()=>{Ft=null;for(let N of Lt)N.cancel();Lt=[];for(let N of na)removeEventListener(N,yt,!0);y.removeAttribute("data-sweep"),Ms(Me),t?.removeAttribute("data-sweep-kept"),We==="run"&&lt()},Nt=()=>{Fe=performance.now(),ut=it.strength,Ke=it.gather,We="run"},bn=()=>{We="turn",we?.still(),ra(Me),y.setAttribute("data-sweep",""),Te&&t?.setAttribute("data-sweep-kept","");let N=Promise.resolve(),pe=!1,ae=document.startViewTransition(async()=>{N=Promise.resolve().then(s),pe=!await Promise.race([N.then(()=>!0,()=>!0),gr(ks).then(()=>!1)]),pe||ra(Me)});Ft=ae,ae.finished.catch(()=>{}).then(un),ae.ready.then(()=>{if(pe){ae.skipTransition(),N.catch(()=>{}).then(()=>{lt(),requestAnimationFrame(Nt)});return}let Le=(ue,ie=0,et=0)=>{try{let kt=y.animate({clipPath:[E(0,ie,et),E(1,ie,et)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:ue});kt.pause(),Lt.push(kt)}catch{}},Ae=(ue,ie=0,et=0)=>{if(!Re)return!1;try{let kt=Bt=>{let mt=(q.start+(q.end-q.start)*Bt)*Se-Re.crest,dt=H?Se-mt-Re.length:mt;return z?`${(dt-ie).toFixed(1)}px ${-et}px`:`${-ie}px ${(dt-et).toFixed(1)}px`},fn=z?`${Re.length}px ${G}px`:`${K}px ${Re.length}px`,jt=`url("${Re.url}")`,ye=y.animate({maskImage:[jt,jt],maskSize:[fn,fn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[kt(0),kt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:ue});return ye.pause(),Lt.push(ye),!0}catch{return!1}},Ue=(ue,ie=0,et=0)=>void(Ae(ue,ie,et)||Le(ue,ie,et));Ue("::view-transition-old(root)");let se=we?.canvas.getBoundingClientRect();if(se&&Ue("::view-transition-new(sweep-lean)",se.left,se.top),Te)try{let ue=y.animate({opacity:[1,1,0,0],offset:[0,$[0],$[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});ue.pause(),Lt.push(ue)}catch{}for(let ue of na)addEventListener(ue,yt,{capture:!0,passive:!0});Nt()},()=>N.catch(()=>{}).then(()=>{lt(),Nt()}))},dn=()=>{we?.end(),we=null,D.end(),Ft?.skipTransition(),m.remove(),nr=!1,L&&(L.inert=!1,w?.isConnected&&document.activeElement===document.body&&w.focus({preventScroll:!0}))};return Promise.all([i,gr(u.gather)]).then(Z).then(()=>{Gt=performance.now(),Ve=it.gather,We="snap"},dn),v.drive(()=>{if(!nr)return!1;let N=performance.now(),{gather:pe,haze:ae,progress:Le,strength:Ae}=it,Ue={along:0,ring:0};if(We==="waiting"||We==="snap"){let se=U((N-xt)/(u.gather+u.beat));if(pe=ve+Math.max(0,u.hold-ve)*Tn(se)*se,ae=Oe?Math.max(Q,Math.min(1,pe)):Q,Ae=(Oe?1:.55)*Tn(se),Le=u.peek*Tn(se),We==="snap"){let ue=Math.max(u.strike,Ve),ie=ue>0?u.snap*(1-Ve/ue):0,et=ie>0?U((N-Gt)/ie):1;pe=Ve+(ue-Ve)*Es(et),ae=Q+(1-Q)*Tn(et),Ae=Math.max(Ae,Tn(et)),et>=1&&bn()}}else if(We==="run"){let se=N-Fe,ue=U(se/u.run),ie=Math.max(0,1-se/u.release)**2;pe=Ke*ie,ae=Math.min(1,Ke)*ie;let et=u.rippleRun>0?U(se/u.rippleRun):1;Ue={along:en.peek+(1-en.peek)*(1-(1-et)**2.4),ring:u.ripple*(1-et)**1.2*Tn(U(se/u.ramp))},Le=u.peek+(1-u.peek)*(1-(1-ue)**2.4),Ae=(B?1-Tn(U((ue-.7)/.3)):(1-ue)**1.2)*(ut+(1-ut)*Tn(U(se/u.ramp)));for(let kt of Lt)kt.currentTime=U(Le)*1e3;if(Ft&&Le>=Ye&&lt(),ue>=1)return dn(),!1}return it={gather:pe,haze:ae,progress:Le,strength:Ae},we?.lean(pe,ae),D.to(pe),we?.ripple(Ue.along,Ue.ring),x.uniform1f(g.uTime,(N-T.born)/1e3),x.uniform1f(g.uProgress,Le),x.uniform1f(g.uAlpha,U(Ae*u.alpha,0,1.5)),x.uniform1f(g.uUnderA,We==="run"?Yt(Le):1),x.uniform1f(g.uDusk,U(u.dusk)*U(pe)),Te&&ot(),x.clear(x.COLOR_BUFFER_BIT),x.drawArrays(x.TRIANGLE_STRIP,0,4),!0}),!0}function Ps(e,t=ys.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),a={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},o=0;for(let h of document.querySelectorAll("[data-sweep-above]"))o=Math.max(o,h.getBoundingClientRect().bottom);let i=o<a.y?o:0,s=t==="top"?{x:a.x,y:i}:t==="bottom"?{x:a.x,y:innerHeight}:t==="left"?{x:0,y:a.y}:t==="right"?{x:innerWidth,y:a.y}:a,c=t==="center"&&o<a.y?(a.y-o)/en.reach:1/0,u=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:s,keep:e.closest("[data-sweep-keep]")??e,under:u,span:Math.min(innerWidth,innerHeight,c),above:i,from:t}}var wt=require("react/jsx-runtime"),Fc={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},Nc=3,Bc={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},Fs={duration:.25,gap:.01},zc=.25,Dc=.54,_c=.6,Ic=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,aa=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,Oc={maskImage:`${aa("to right")},${aa("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${aa("to right")},${aa("to bottom")}`,WebkitMaskComposite:"source-in"},Ns={scale:"var(--glass-bend, 1)"},Ha="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",Xa={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},Gc=()=>(0,wt.jsxs)("svg",{...Xa,strokeWidth:"2",children:[(0,wt.jsx)("path",{d:"M4 12h14"}),(0,wt.jsx)("path",{d:"m11 5 7 7-7 7"})]}),$c=()=>(0,wt.jsx)("svg",{...Xa,strokeWidth:"2.5","data-glass-spin":"",children:(0,wt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),Wc=()=>(0,wt.jsx)("svg",{...Xa,strokeWidth:"2.5",children:(0,wt.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function qa({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:a,errorLabel:o,resetAfter:i=0,resetKey:s,icon:c,sweep:u=!1,material:h="clear",size:f="md",tint:b,disabled:v=!1,className:C="",type:T="button",...L}){let w=Fc[f],[m,x]=(0,ln.useState)("idle"),[g,y]=(0,ln.useState)(!1),[K,G]=(0,ln.useState)(!1),[J,ne]=(0,ln.useState)(),[we,ve]=(0,ln.useState)(0),Q=(0,ln.useRef)(null),D=(0,ln.useRef)(!0),Z=m==="pending"?r??e:m==="success"?a??e:g?o??e:e;(0,ln.useEffect)(()=>{let O=Q.current;if(!O)return;let q=new ResizeObserver(()=>ne(O.offsetWidth));return q.observe(O),()=>q.disconnect()},[]),(0,ln.useEffect)(()=>(D.current=!0,()=>{D.current=!1}),[]),(0,ln.useEffect)(()=>{if(m!=="success"||!i)return;let O=setTimeout(()=>x("idle"),i);return()=>clearTimeout(O)},[m,i]);let V=(0,ln.useRef)(0),P=(0,ln.useRef)(s);(0,ln.useEffect)(()=>{Object.is(P.current,s)||(P.current=s,V.current++,x("idle"),y(!1))},[s]);let z=O=>{if(m!=="idle"||v)return;let q=++V.current,he=()=>D.current&&q===V.current;G(!0),y(!1),x("pending");let ge=new Promise(Te=>Te(t())),E=()=>{he()&&(x("success"),ve(Te=>Te+1))},Se=Te=>{he()&&(x("idle"),y(!0)),n?.(Te)},xe=u===!0?{}:u||null;if(!xe)return void ge.then(E,Se);let Re=()=>{let Te;return(0,Bs.flushSync)(()=>{E(),Te=xe.change?.()}),Te},Ye=Ps(O,xe.from);h==="clear"&&(Ye.under=null),Ls({...Ye,colors:xe.colors,tune:xe.tune,work:ge,change:Re})?ge.catch(Se):ge.then(Re,Se)},H=K?{"data-glass-in":""}:{},B=typeof Z=="string",ke=K?B?Fs.duration+Fs.gap*Math.max(0,Array.from(Z).length-1):zc:0,fe=Math.max(ke,K?Dc:0)+_c;return(0,wt.jsxs)("button",{type:T,"data-glass-host":"","data-glass-tempo":"quick","data-state":m,"aria-busy":m==="pending","aria-disabled":m!=="idle"||void 0,disabled:v,onClick:O=>z(O.currentTarget),style:{paddingRight:w.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${w.host} ${Bc[h]} ${C}`,...L,children:[(0,wt.jsx)(dr,{material:h,tint:b,droplet:m==="idle"?"apart":"merged",pulse:we,pulseHold:fe}),(0,wt.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:Ic}),(0,wt.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${Ha}`,style:{width:J,...Oc,...Ns},children:[(0,wt.jsx)("span",{ref:Q,className:"invisible absolute",children:Z}),B?(0,wt.jsx)("span",{children:Array.from(Z,(O,q)=>(0,wt.jsx)("span",{...K?{"data-glass-letter":""}:{},style:{"--glass-c":q},children:O},q))},m):(0,wt.jsx)("span",{...H,children:Z},m)]}),(0,wt.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${Ha}`,style:{width:m==="idle"?w.apart-w.merged:0}}),m==="idle"&&(0,wt.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:w.cap}}),(0,wt.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${Ha} ${w.drop}`,style:{...Ns,translate:m==="idle"?void 0:`${-Nc}px`},children:(0,wt.jsx)("span",{className:"flex",...H,children:m==="pending"?(0,wt.jsx)($c,{}):m==="success"?(0,wt.jsx)(Wc,{}):c??(0,wt.jsx)(Gc,{})},m)}),(0,wt.jsx)("span",{className:"sr-only",children:e}),(0,wt.jsx)("span",{role:"status",className:"sr-only",children:m==="pending"?r??"":m==="success"?a??"":g?o??"":""})]})}var oa=require("react");var Cn=require("react/jsx-runtime"),Ka=80,Va=Ka*1.35/120,Uc=3.5,Hc=1.6;function zs({children:e,dotColor:t,speed:n=.4,tint:r=.82,className:a=""}){let o=(0,oa.useRef)(null);return(0,oa.useEffect)(()=>{let i=o.current,s=i?.parentElement,c=i?.getContext("2d"),u=Fn();if(!i||!s||!c||!u)return;let h=0,f=0,b=[1,1,1],v="blue",C="white",T="white",L="600 12px sans-serif",w=0,m=!1,x=1,g=!1,y={canvas:document.createElement("canvas"),small:document.createElement("canvas"),stale:!0,at:0},K=()=>{h=s.offsetWidth,f=s.offsetHeight;let Z=u.resolveColor($n(s.parentElement));b=[Z[0],Z[1],Z[2]];let V="glassReady"in s.dataset;V&&delete s.dataset.glassReady;let P=getComputedStyle(s),z=u.resolveColor(P.backgroundColor);V&&(s.dataset.glassReady=""),v=Mr([z[0],z[1],z[2]]),C=P.color,T=t??P.color,L=`${P.fontWeight} ${P.fontSize} ${P.fontFamily}`,y.stale=!0},G={canvas:i,ctx:c,dirty:!0,visible:!1,step:(Z,V)=>(m=V,V||!G.visible?!1:(x+=((g?Uc:1)-x)*Math.min(1,Z*Hc),w+=Z*n*x,!0)),lens:Z=>{if((Z||!h)&&K(),h<2||f<2)return null;let V=6,P=8,z=Math.round(f*.9+6),H=s.getBoundingClientRect();return{left:-V,top:-P,width:h+2*V,height:f+P+z,unit:f/Ka,cx:V+h/2,cy:P+f/2,hx:h/2,hy:f/2,radius:999,bodyX:0,bevel:Ka*.42,shadow:.1,shadowSoftness:30*Va,shadowOffset:12*Va,strength:1,color:b,surface:b,edgeClear:0,refraction:{paint:B=>{let ke=B.getTransform().a;B.translate(V,P);let fe=performance.now(),O=B.canvas.width,q=B.canvas.height;if(y.stale||fe-y.at>500){y.stale=!1,y.at=fe;let E=Math.max(1,Math.round(O/4)),Se=Math.max(1,Math.round(q/4));y.small.width=E,y.small.height=Se;let xe=y.small.getContext("2d");if(xe){xe.setTransform(ke/4,0,0,ke/4,V*ke/4,P*ke/4),xe.fillStyle=Mr(b),xe.fillRect(-V,-P,O,q);let Re=s.offsetParent??document.body;Rn(xe,Re,{origin:{left:H.left,top:H.top},region:{left:H.left-V,top:H.top-P,right:H.right+V,bottom:H.bottom+z},skip:Ye=>Ye===s,onStale:()=>{y.stale=!0,G.dirty=!0,u.wake()}})}}B.save(),B.setTransform(1,0,0,1,0,0),B.imageSmoothingQuality="high",B.drawImage(y.small,0,0,O,q),B.restore(),B.globalAlpha=r,B.fillStyle=v,B.fillRect(-V,-P,h+2*V,f+P+z),B.globalAlpha=1,B.font=L,B.textBaseline="middle",B.fillStyle=C;let he=f/2+.5;if(m){B.textAlign="center",B.fillText(e,h/2,he);return}let ge=B.measureText(e).width+12;B.textAlign="left";for(let E=-(w%1*ge)-ge;E<h+ge;E+=ge)B.fillStyle=C,B.fillText(e,E+6,he),B.fillStyle=T,B.fillRect(E-2,f/2-1.5,4,4)},refract:22*Va,magnify:.1,dispersion:.12,blurCenter:0,blurEdge:2.2,frost:0},cursorLight:!0,pointerLight:!0,reflection:r>.6?void 0:{height:f,paint:(B,ke)=>{cr(B,document.body,{left:H.left-V,top:H.top-P,width:h+2*V,height:f+P+z},ke,{skip:fe=>fe===s||fe.hasAttribute("data-glass-skip"),onStale:J})}},screenX:H.left+h/2,screenY:H.top+f/2}},drawn:()=>{s.dataset.glassReady=""},lost:()=>{delete s.dataset.glassReady}},J=()=>{G.dirty=!0,u.wake()},ne=new IntersectionObserver(([Z])=>{G.visible=Z.isIntersecting,J()});ne.observe(s);let we=new ResizeObserver(J);we.observe(s);let ve=s.offsetParent;ve&&we.observe(ve);let Q=Z=>{Z.pointerType==="mouse"&&(g=!0)},D=()=>{g=!1};return ve?.addEventListener("pointerenter",Q),ve?.addEventListener("pointerleave",D),u.add(G),()=>{u.remove(G),c.clearRect(0,0,i.width,i.height),ne.disconnect(),we.disconnect(),ve?.removeEventListener("pointerenter",Q),ve?.removeEventListener("pointerleave",D),delete s.dataset.glassReady}},[e,t,n,r]),(0,Cn.jsxs)("span",{"data-glass-host":"",className:`pointer-events-none inline-flex h-[22px] w-16 items-center overflow-visible rounded-full bg-[#3291FF] text-xs leading-none font-semibold tracking-[-0.01em] [:where(&)]:text-white ${a}`,children:[(0,Cn.jsx)(Tr,{}),(0,Cn.jsx)("canvas",{ref:o,"aria-hidden":!0,style:{position:"absolute",maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,Cn.jsx)("span",{className:"sr-only",children:e}),(0,Cn.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"flex w-full overflow-hidden rounded-full [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_82%,transparent)] motion-reduce:hidden",children:(0,Cn.jsx)("span",{"data-glass-marquee":"",className:"flex w-max shrink-0 items-center",children:Array.from({length:4},(i,s)=>(0,Cn.jsxs)("span",{className:"flex items-center",children:[(0,Cn.jsx)("span",{className:"px-1",children:e}),(0,Cn.jsx)("span",{className:"size-1",style:{background:t??"currentColor"}})]},s))})}),(0,Cn.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"hidden w-full text-center motion-reduce:block",children:e})]})}var sa=e=>e.isTrusted;function Xc(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var Ds=new WeakMap;function qc(e,t){let n,r,a=!0,o=()=>{if(r){r.disconnect();for(let c=e.parentElement;c?.closest("fieldset");c=c.parentElement)r.observe(c,{childList:!0,attributeFilter:["disabled"]})}let s=Xc(e);s!==n&&t(n=s)},i=()=>{a&&(typeof MutationObserver<"u"&&(r=new MutationObserver(o)),o(),Ds.set(e,o))};return e.isConnected?i():queueMicrotask(i),()=>{a=!1,r?.disconnect(),Ds.delete(e)}}var br=e=>e.disabled||e.formDisabled,_s=(e,t)=>qc(e,n=>t.set({formDisabled:n}));var Ot=!1;function Is(e,t){return e}var Os=()=>!1;var Vc=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),jn;function ia(e,t){if(jn==="agent")return jn;if(Vc.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&jn?jn:n}return jn??"programmatic"}function Zn(e,t){let n=jn;jn=e;try{return t()}finally{jn=n}}var Zc="Loading",Jc=1e3,Qc=new WeakSet;var eu=e=>!!e&&typeof e.then=="function"&&!Qc.has(e),tu=Symbol("canceled action");function Hs(e,t,n){let r=i=>{n.failed(i)},a=()=>Zn(t,n.done),o;try{o=e({source:t})}catch(i){return r(i)}if(o!==tu){if(!eu(o))return a();n.pending(!0),o.then(()=>{n.pending(!1),a()},i=>{n.pending(!1),r(i)})}}function Xs(e,t){let n=()=>{let i=e.options().pendingAnnouncement??Zc;Promise.resolve().then(()=>(Us(),Ws)).then(({announce:s})=>a&&s(i),()=>{})},r,a=!1,o=e.store.subscribe(()=>{let i=t();i!==a&&(a=i,clearTimeout(r),i&&(r=setTimeout(n,Jc)))});e.onDestroy(()=>{a=!1,clearTimeout(r),o()})}function ca(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function qs(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function Vs(e,t){let n=e==="button",r=e==="unknown",a=n||r,o=t.disabled&&!t.focusable,s=o&&!a?"-1":e==="other"?"0":void 0;return{type:a?t.type:void 0,disabled:a&&o?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&o))?"true":void 0,tabindex:t.tabindex??s}}function Ks(e,t){sa(e)?Zn("keyboard",()=>t.click()):t.click()}function Ys(e,t){e.target!==t||ca(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||Ks(e,t)):e.key===" "&&e.preventDefault())}function js(e,t){e.target===t&&e.key===" "&&ca(t)==="other"&&Ks(e,t)}var Pr=new WeakMap,Jn,ua=!1,Zs=0;function Qs(e){Zs++;try{e()}finally{Zs--}}function ei(e){let t=Jn,n={starts:[]};Jn=n;let r;try{r=e()}finally{Jn=t}return Pr.set(r,n),t?t.starts.push(()=>(Lr(r),()=>Fr(r))):!ua&&typeof document<"u"&&Lr(r),r}function ja(e){let t=ua;ua=!0;try{return e()}finally{ua=t}}function da(e){Jn?Jn.starts.push(e):Ot&&void 0}function ti(e,t){let n=Jn,r={starts:[]};Jn=r;try{t()}finally{Jn=n}let a=Pr.get(e);if(a){a.starts.push(...r.starts);for(let o of a.stops?r.starts:[]){let i=o();i&&a.stops.push(i)}}}function Lr(e){let t=Pr.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let a=r();a&&n.push(a)}}function Fr(e){let t=Pr.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function ni(e){Fr(e),Pr.delete(e)}var nu=Symbol.for("ui-sdk.controller.attach"),ru=Symbol.for("ui-sdk.controller.detach");function ri(e,t){e?.[nu]?.(t)}function ai(e,t){e?.[ru]?.(t)}function oi(e,t){let n=e.options().controller,r=!1;da(()=>(r=!0,ri(n,t),()=>{r=!1,ai(n,t)})),e.onOptions(({controller:a})=>{a!==n&&(ai(n,t),n=a,r&&ri(a,t))})}var au=new WeakMap;function si(e,t,n,r){let a=au.get(e);if(!a)return n;let o=n??{};for(let i of a){if(!n&&i.from==="state")continue;let s={...r,...o},c=i.from==="state"?e.view(s,()=>i.derive(s)):i.derive(o,r,t);o={...o};for(let u of i.keys)c&&u in c?o[u]=c[u]:i.from==="state"&&(o[u]=s[u])}return n||Object.keys(o).length?o:void 0}var fa=new Set;function ii(e){fa.add(e),queueMicrotask(()=>{fa.delete(e)&&e()})}function Za(){for(let e of fa)fa.delete(e),e()}di();pi();var ha=new WeakSet;function Nn(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||ha.has(e)||ha.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var mi=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function to(e,t){return eo(e,t,void 0)}function eo(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(mi(e)&&mi(t)))return!1;if(n){for(let o=0;o<n.length;o+=2)if(n[o]===e&&n[o+1]===t)return!0}let a=n??[];a.push(e,t);try{if(r){let c=e,u=t;if(c.length!==u.length||ha.has(c)||ha.has(u))return!1;for(let h=0;h<c.length;h++)if(!eo(c[h],u[h],a))return!1;return!0}let o=e,i=t,s=Object.keys(o);if(s.length!==Object.keys(i).length)return!1;for(let c of s)if(!(c in i)||!eo(o[c],i[c],a))return!1;return!0}finally{a.length-=2}}function gi(e,t){let n=e,r=0,a=0,o,i,s=!1,c,u=new Set,h=new Map,f,b={get(){return c??v()},set(T,L=!1){if(o&&!L&&!s){let g=v();if(g!==n){let y={...g};for(let K in T)delete y[K];b.set(y,!0)}}let w=[];for(let g in T)Nn(n[g],T[g])||w.push(g);if(!w.length)return;let m=n;n={...n,...T};let x=w.every(g=>t.includes(g));C(w,m,x,L)},subscribe(T){return u.add(T),()=>{u.delete(T)}},setFanout(T){f=T},follow(T){o=T},view(T,L){let w=c;c=T;try{return L()}finally{c=w}}};function v(){if(!o||s)return n;s=!0;let T;try{T=o(n)}finally{s=!1}if(!T)return n;if(i?.state===n&&i.over===T)return i.result;let L=n;for(let w in T)if(!Nn(n[w],T[w])){L={...n,...T};break}return i={state:n,over:T,result:L},L}function C(T,L,w,m){w||r++,m||a++;let x=g=>g(w,m,T);u.forEach(x);for(let[g,y]of h)(!T.length||T.some(K=>!Object.hasOwn(g,K)))&&y.forEach(x);f?.(T,L,x)}return rr.set(b,{state:()=>n,renders:()=>r,writes:()=>a,touch:()=>C([],n,!1,!1),skipping:h}),b}var rr=new WeakMap;function bi(e,t,n){return lu(rr.get(e).skipping,t,n)}function lu(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var Nr=e=>rr.get(e).state();var pa=e=>rr.get(e).renders(),wi=(e,t)=>{rr.set(e,rr.get(t))},vi=e=>rr.get(e).touch();var Qn=e=>e.owner,An=e=>Qn(e).slots[e.slot],wr=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),xi=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function Si(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:a}=e;a.released.length||queueMicrotask(()=>Ei(a)),a.released.push(e)}}function Mi(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>Ei(t)),t.released.push(e)}function Ei(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function Br(e,t=e.props,n=e.store.get()){let r=An(e),a=wr(e,t),o=r.attrs?.(n,a),i=r.role,s=typeof i=="function"?i(n,a):i;Ot&&(e.slot,Qn(e).label,e.id,r.live?.read(n,a),void 0);let{name:c}=Qn(e),u={"data-slot":e.slot==="root"?c:`${c}-${e.slot}`,...i===void 0?void 0:{role:s},...o};return i!==void 0&&(u.role=s),fu(e,u)}var cu=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function ro(e,t){let n;for(let r in e)e[r]!==void 0&&cu.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}function ma(e,t=e.props,n=e.store.get()){return An(e).state?.(n,wr(e,t))??{}}function zr(e,t=e.props,n=e.store.get()){return An(e).present?.(n,wr(e,t))??!0}var ao=e=>An(e).direct?.names,oo=(e,t=e.props)=>An(e).selects?.selection(e,t)??"";var uu={};function so(e,t,n=e.props){let r=An(e).selects,a=[Si(e),r?r.subscribe(e,t,n):bi(e.store,uu,t)];return()=>a.forEach(o=>o())}function ga(e){let{on:t,press:n}=An(e),r={};for(let a in t){let o=t[a];r[a]=i=>{i.defaultPrevented||bu(i)||(Qn(e).sleeping?.wake(),o(i,xi(e)))}}return typeof n=="function"&&!r.click&&(r.click=a=>{a.defaultPrevented||(Qn(e).sleeping?.wake(),n(xi(e),a))}),r}function io(e,t){e.props!==t&&(e.props=t,lo(e))}function lo(e){e.propsListeners?.forEach(t=>t())}var yi=new WeakMap;function du(e){let t=An(e),n=yi.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),wr(e,e.props)),yi.set(t,n)),n}function Ri(e,t,n={by:"core"}){let r=e,{parts:a}=r.owner,o=`${e.slot}:${e.key}`;if(!e.el&&(a.get(o)??r)===r&&(a.delete(o),a.set(o,r)),Ot){Ti(e,e.el,t);let{focus:b}=An(e);typeof b=="function"&&b(e.store.get(),wr(e,e.props)),e.slot,Qn(e).label,e.id}let i={};e.el=t,r.binding=i;let s=[Si(r)];du(e)&&ui(t.ownerDocument);for(let[b,v]of Object.entries(ga(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(b))&&s.push(fi(t,b,v));let c=An(e);c.live&&s.push(c.live.attach(e,t)),n.by==="framework"&&c.direct&&s.push(c.direct.attach(e,t));let u=c.asleep?.(t,e);u&&s.push(u);let h=()=>{let b=c.bind?.(t,e);b&&s.push(b)},{sleeping:f}=r.owner;return f&&c.bind?(f.binds.add(h),s.push(()=>f.binds.delete(h))):h(),c.attrs&&typeof MutationObserver<"u"&&s.push(pu(r,t)),()=>{s.forEach(b=>b()),r.binding===i&&(e.el=r.binding=void 0,r.own!==void 0&&no(r))}}function Ti(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:a}=Qn(e);for(let o of r.values())if(o.el===t)return;`${e.slot}${e.key}`,e.id})}function ba(e,t){let n=e;if(n.ref)return n.ref;let r=null,a=()=>{};return n.ref=o=>{o!==r&&(Ot&&o&&Ti(e,r,o),a(),r=o,a=o?Ri(e,o,t):()=>{})}}var ki=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],Ci=e=>An(e).attrs?.(e.store.get(),wr(e,{...e.props,id:void 0})).id;function fu(e,t){let{owner:n}=e;if(!n.named?.size||!ki.some(o=>t[o]))return t;let r=hu(n,e.store);if(!r.size)return t;let a={...t};for(let o of ki){let i=a[o];i&&(a[o]=i.split(" ").map(s=>r.get(s)??s).join(" "))}return a}function hu(e,t){let n=pa(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let a of e.named){let o=Ci(a);o!==void 0&&o!==a.own&&r.set(o,a.own)}return e.aliases={version:n,map:r},r}function pu(e,t){(t.hasAttribute("id")||e.own!==void 0)&&no(e);let n=new MutationObserver(()=>no(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function no(e){let{owner:t}=e;t.unread||(t.unread=new Set,ii(()=>mu(t,e.store))),t.unread.add(e)}function mu(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let a of n)r=Ai(a,a.el&&gu(a.el))||r;r&&vi(t)}var gu=e=>e.localName==="form"?e.getAttribute("id"):e.id;function co(e,t){e.el||typeof t!="string"||!An(e).attrs||Ai(e,t)&&(Qn(e).renamed=!0)}function Ai(e,t){let n=Ci(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:a}=e;return e.own=r,a.named??=new Set,r===void 0?a.named.delete(e):a.named.add(e),a.aliases=void 0,n!==void 0}function bu(e){return(e.type==="keydown"||e.type==="keyup")&&hi(e)}var uo={},Dr=new Set,wu=new WeakMap;function Li(e,t,n){let r,a,o=()=>{r?.(),r=void 0,a&&Dr.delete(a),a=void 0};da(()=>{if(uo.add)r=uo.add(e,t,n);else if(typeof document<"u"&&(Dr.add(a=new WeakRef(e)),wu.set(e,()=>r=uo.add?.(e,t,n)),Dr.size%1e3===0))for(let i of Dr)i.deref()||Dr.delete(i);return o})}function Fi(e){let t=e.slots(i=>i),n=e.name,r=e.label??n;Ot&&void 0;let a=i=>{let s=i,c=i.id,u=gi({...e.state(s),...e.sync?.(s)},e.live??[]),h=[],f=[],b={component:r,id:c},v=Ot?(e.controlled??["open","value","checked"]).filter(P=>P in u.get()):[];Ot&&void 0;let C=Object.create(Ot?Is(t,b):t),T=new Set;function L(P){T.has(P)||(T.add(P),Object.assign(C,P.slots),we(),P.extend?.(J))}let w={name:n,label:r,slots:C,parts:new Map,released:[]},{parts:m}=w;function x(P={}){return P.id??(P.value==null?"":String(P.value))}let g;function y(P,z={},H=!1){let B=x(z),ke=`${P}:${B}`,fe=m.get(ke);if(!fe)m.set(ke,fe={slot:P,key:B,id:c,get api(){return J},store:u,props:z,el:void 0,owner:w,leases:0}),H&&Mi(fe);else if(H)return fe;return fe.props=z,lo(fe),fe}function K(P,z){if(z===void 0){for(let B of m.values())if(B.slot===P&&B.el?.isConnected)return B.el;return}let H=m.get(`${P}:${z}`)?.el;return H?.isConnected?H:void 0}let G={id:c,label:r,store:u,options:()=>s,onOptions:P=>f.push(P),onDestroy:P=>h.push(P),parts:()=>m.values(),element:K,props:(P,z="")=>{let H=g?.[P];return H&&x(H)===z?H:m.get(`${P}:${z}`)?.props}},J;function ne(){if(J=e.api(G),oi(G,J),Ot)for(let P of e.agent?.actions??[])typeof J[P]!="function"&&(`${P}`,void 0)}function we(){let{sleeping:P}=w;if(P){w.sleeping=void 0,ti(V,ne);for(let z of[...P.binds])z()}}e.asleep?.(s)?w.sleeping={wake:we,binds:new Set}:ne();let ve=!1,Q=!1,D=!1,Z=(P,z)=>si(u,P,e.sync?.(P),z),V={types:void 0,name:n,id:c,get:u.get,subscribe:u.subscribe,get api(){return we(),J},part:y,use:L,preview(P){let z=Z({...P,id:c},u.get()),H=u.get();for(let B in z)if(!Nn(H[B],z[B]))return{...H,...z}},view(P,z,H){let B=g;g=H;try{return u.view(P,z)}finally{g=B}},setOptions(P){let z=Nr(u),H=P.id===c?P:{...P,id:c},B=Ot&&Q?Z(H,z):void 0;s=H,Ot&&void 0,w.sleeping&&!e.asleep(s)&&we();let ke=Z(s,z);if(Ot&&B){let O=xu(B,ke);O.length&&({...b},void 0)}let fe;ve=!0;try{for(let q of f)fe=q(s,ke)??fe;let O=Nr(u)===z?ke:Z(s,Nr(u));O&&Zn(fe,()=>u.set(O,!0))}finally{ve=!1}},startState:P=>e.state({...P,id:c}),follow(P){Q=!0;let z,H,B=(ke=Nr(u),fe)=>{if(fe)return Z({...fe,id:c},ke);if(D)return H;let O=P();return(z?.options!==O||z.state!==ke)&&(z={options:O,state:ke},H=Z({...O,id:c},ke)),H};return u.follow(B),Ot&&u.subscribe((ke,fe,O)=>{ve&&!fe&&!Os()&&({...b,keys:[...O]},void 0)}),B},destroy(){D||(D=!0,ni(V),Qs(()=>h.forEach(P=>P())),Ot&&({...b},void 0))}};return wi(V,u),Li(V,m,e),Ot&&({...b},void 0),V},o=i=>ei(()=>a(i));return Object.defineProperty(o,"name",{value:n}),Object.assign(o,{options:e.options,slots:t})}function xu(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(o=>!Nn(n[o],r[o]))}var Pi=new WeakMap;function fo(e){let t=Pi.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,o.props??{}]))},Pi.set(e,t)}return t}var _r=e=>pa(e);function ku(e,t,n,r,a){Ot&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${a})`)}function Ni(e,t,n,r){let a=r.source??ia(r.reason);Ot&&(e.label,e.id,r.reason,void 0),ku(e,t,n,r.reason,a)}var mo="pointer",ho=!1,Bi=!1;var go=!1,Ir="mouse",po=!1,Su=()=>po=!1,wa=null,Mu=()=>wa=null;function _i(e){e.key!=="Enter"&&e.key!==" "||(wa=e.target,setTimeout(Mu))}function Eu(e){_i(e),go=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(mo="keyboard")}function zi(e){if(mo="pointer",go=!1,!("pointerType"in e)){po||(Ir="touch");return}po=!0,setTimeout(Su);let t=e.pointerType;Ir=Gi(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function Ii(){ho||typeof document>"u"||(ho=!0,document.addEventListener("keydown",Eu,!0),document.addEventListener("keyup",_i,!0),document.addEventListener("pointerdown",zi,!0),document.addEventListener("touchstart",zi,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(go=!0)}))}function Oi(){ho||Bi||(Bi=!0,queueMicrotask(Ii))}function Gi(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function Ru(e){return e.detail>0?Ir:!!wa&&wa.contains(e.target)?"keyboard":"virtual"}var Di=()=>mo==="keyboard"?"keyboard":Ir;function $i(e){if(Ii(),!e)return Di();if(!sa(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return Ru(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?Gi(e)?"virtual":t:"button"in e?Ir:Di()}var Tu=(e,t)=>ia(e,t&&(()=>$i(t)));function Wi(){return Oi(),Tu}function Cu(e){let{store:t,options:n}=e,r=Wi(),a=(o,i,s)=>{Nn(t.get()[o],i)||(t.set({[o]:i}),Ni(e,o,i,{reason:"action",source:s}))};return Xs(e,()=>t.get().pending),{internal:{press(o,i=s=>n().action?.(o,s)){let s=t.get();if(br(s)||s.pending)return o?.preventDefault();let c=r("action",o);a("error",void 0,c),Hs(i,c,{pending:u=>a("pending",u,c),done:()=>{},failed:u=>a("error",u,c)})}}}}var Au=Cu,Lu=Fi({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>Au(e),slots:e=>({root:e({...qs(t=>t.element),focus:"tab-stop",state:t=>({disabled:br(t),pending:t.pending,error:t.error}),attrs:t=>({...Vs(t.element,{type:t.type,disabled:br(t),focusable:t.focusableWhenDisabled}),...t.pending&&!br(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":br(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>Ys(t,n),keyup:(t,{el:n})=>js(t,n)},bind(t,{store:n}){return n.set({element:ca(t)}),_s(t,n)}})})}),Ui=Lu;var st=Oo(require("react"),1);var va=Oo(require("react"),1);function Pu(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function wo(...e){let t={};for(let n of e)for(let r in n){let a=n[r];if(a===void 0)continue;let o=t[r];o===void 0?t[r]=a:r==="className"&&o?t.className=`${o} ${a}`:r==="style"&&o?t.style=Fu(o,a):r==="ref"&&o?t.ref=Xi(o,a):/^on[A-Z]/.test(r)&&typeof o=="function"&&typeof a=="function"?t[r]=(...i)=>{a(...i),Pu(i[0])||o(...i)}:t[r]=a}return t}function Fu(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,a)=>typeof r=="function"?r(a):r;return r=>({...n(e,r),...n(t,r)})}var Hi=new WeakMap;function bo(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function Xi(e,t){if(!e||!t)return e??t;let n=Hi.get(e);n||Hi.set(e,n=new WeakMap);let r=n.get(t);return r||(r=a=>{let o=[bo(e,a),bo(t,a)];return()=>o.forEach((i,s)=>typeof i=="function"?i():bo(s?t:e,null))},n.set(t,r)),r}function vo(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function xa(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let a=vo(n);return a?va.cloneElement(a,wo(t,a.props)):va.createElement(e,t)}var Yi=require("react/jsx-runtime"),ji=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),Zi={class:"className",for:"htmlFor",checked:"defaultChecked",...ji("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},Nu=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),ya=new Map;function Bu(e){let t=ya.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let a=n.slice(0,r).trim();t[a.startsWith("--")?a:a.replace(/-(\w)/g,(o,i)=>i.toUpperCase())]=n.slice(r+1).trim()}return ya.size>=500&&ya.clear(),ya.set(e,t),t}var Ji=Object.assign(ji("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),Qi={by:"framework",attaches:Object.keys(Ji)};function zu(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[Zi[n]??n]=Nu.has(n)?!0:n==="style"?Bu(r):r)}return t}function el(e,t){let n=`ui-sdk-${st.useId()}`,r=(C={})=>ja(()=>e({...t,...C,controller:void 0,id:n})),[a,o]=st.useState(()=>r());st.useLayoutEffect(()=>Lr(a),[a]);let i={...t,id:n},s=Iu(t),c=a.get(),u=ko(s,()=>a.preview(i)),h=u&&{options:i,outers:s,base:c,state:u,handed:!1,pending:new Set};st.useLayoutEffect(()=>{Du(a,i,h,s)});let f=st.useRef({mounted:0,destroyed:!1});st.useEffect(()=>{let C=f.current;return C.mounted++,Or.delete(a),qi?.unregister(C),C.destroyed&&(C.destroyed=!1,o(r($u(e,a,t)))),()=>{C.mounted--,queueMicrotask(()=>{if(C.mounted||C.destroyed)return;Fr(a);let T=()=>{C.destroyed=!0,a.destroy()};Mo.has(a)?Eo(a)?Gu(a,T):T():qi?.register(C,a,C)})}},[a]),st.useEffect(()=>Za());let b=st.useMemo(()=>({primitive:e,instance:a,get state(){return So(this)},get api(){return a.api}}),[a]);if(!h)return b;let v=Ou(b,{});return Gr.set(v,h),v}var Gr=new WeakMap,ka;function Du(e,t,n,r){n&&(n.handed=!0);let a=ka;ka=n;try{ko(r,()=>e.setOptions(t))}finally{ka=a}}var _u=new WeakMap;function Iu(e){let t;for(let n in e){let r=_u.get(e[n]);r&&(t??=[]).push(r)}return t}function ko(e,t){if(!e)return t();let n=t;for(let r of e){let a=n;n=()=>Sa(r,a)}return n()}function Ou(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>So(n),enumerable:!0}}),r=Gr.get(e);return r&&Gr.set(n,r),n}function So(e){let{instance:t}=e,n=t.get(),r=Gr.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=ko(r.outers,()=>t.preview(r.options))),r.state??n)}function Sa(e,t,n){let r=So(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var Mo=new WeakMap,Eo=e=>!!Mo.get(e)?.isConnected,qi=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),Or=new Map,xo;function Gu(e,t){Or.set(e,t),xo??=setInterval(()=>{for(let[n,r]of Or)Eo(n)||(Or.delete(n),r());Or.size||(clearInterval(xo),xo=void 0)},1e3)}function $u(e,t,n){let r=fo(e).options,a=t.get(),o={};for(let i in a){let s=`default${i[0].toUpperCase()}${i.slice(1)}`;s in r&&n[i]===void 0&&(o[s]=a[i])}return o}var Vi=new WeakMap;function Wu(e){let t=Vi.get(e);if(t)return t;let n=ba(e,Qi),r=!1;return t=a=>{if(r=!a,a)return n(a);queueMicrotask(()=>{r&&n(null)})},Vi.set(e,t),t}function Uu(e,t,n,r){co(e,n.id);let a={};for(let[i,s]of Object.entries(ga(e))){let c=Ji[i];c&&(a[c]=u=>{s(u.nativeEvent),u.nativeEvent.defaultPrevented&&!u.isDefaultPrevented()&&u.preventDefault()})}let o=ro(Br(e,t,r),i=>n[Zi[i]??i]!=null);return wo(a,n,zu(o),{id:n.id,ref:Wu(e)})}function Hu(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>e[a]===t[a]||n.includes(a))}var yo=new WeakMap;function Xu(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!Nn(e[n],t[n]))return!0;return!1}function qu(e,t,n,r){let{instance:a}=e,[,o]=st.useReducer(v=>v+1,0),i=a.part(t,n,!0),s=Sa(e,v=>({handle:e,around:r,props:n,snapshot:ma(i,n,v),read:new Set,attrs:Br(i,n,v),present:zr(i,n,v),version:_r(a)}),r),c=new Proxy(s.snapshot,{get(v,C){return typeof C=="string"&&s.read.add(C),v[C]}}),u=st.useRef(s),h=Gr.get(e);h&&!h.handed&&h.pending.add(u);let f=st.useCallback((v,C=!1)=>{let T=u.current;Sa(T.handle,w=>{if(T.read.size){let x=ma(i,T.props,w);for(let g of T.read)if(!to(x[g],T.snapshot[g]))return T.snapshot=x,!0}let m=zr(i,T.props,w);return m!==T.present?!0:_r(a)===T.version&&!C?!1:(T.version=_r(a),m&&!Hu(Br(i,T.props,w),T.attrs,v?void 0:ao(i)))},T.around)&&o()},[a,i]);st.useLayoutEffect(()=>{let v=i.props!==n&&Xu(i.props,n);io(i,n),h?.pending.delete(u),i.el&&!Eo(a)&&Mo.set(a,i.el),u.current=s,f(!0),v&&yo.get(a)?.forEach(C=>C())});let b=oo(i,n);return st.useLayoutEffect(()=>{let v=()=>f(!0,!0),C=yo.get(a);C||yo.set(a,C=new Set),C.add(v);let T=so(i,()=>{ka?.pending.has(u)||f(!1)},u.current.props);return()=>{C.delete(v),T()}},[i,b,f]),c}var Ki=new WeakMap;function Vu(e){let t=Ki.get(e);return t||Ki.set(e,t={context:st.createContext(null),provides:new Set,keyed:new Set}),t}function tl(e,t,n,r={},a="div"){let o=typeof e=="function"?e:e.primitive,{context:i,provides:s,keyed:c}=Vu(o),u=st.useContext(i),h=typeof e=="function"?u?.handle:e;if(!h)throw new Error(`The ${o.name} ${t} part must be used inside its root.`);let{render:f,...b}=r,v=st.useMemo(()=>({handle:h,around:{}}),[h]),C=u?.handle===h?u:v,T=c.has(t)?{...n,value:n.id}:n,L=s.has(t)?{handle:h,around:{...C.around,[t]:T},shown:{...C.shown,[t]:n}}:C,w=qu(h,t,n,L.shown),m=h.instance.part(t,n,!0);st.useLayoutEffect(()=>()=>ba(m,Qi)(null),[m]);let x=Sa(h,y=>{if(!zr(m,n,y))return;let K=vo(f),G=st.isValidElement(K)?K.props.id:void 0,J=G===void 0?b:{...b,id:G};return Uu(m,n,J,y)},L.shown),g=x?xa(a,x,f,w):null;return L===u?g:(0,Yi.jsx)(i.Provider,{value:L,children:g})}function nl({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a,onClick:o,render:i,...s}){let c=el(Ui,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a}),u=h=>{c.api.internal.press(h.nativeEvent,f=>o?.(h,f)),h.nativeEvent.defaultPrevented&&!h.isDefaultPrevented()&&h.preventDefault()};return tl(c,"root",{},{...s,render:(h,f)=>xa("button",{...h,onClick:u},i,f)},"button")}var $r=require("react");var Wn=require("react/jsx-runtime"),Ku={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},Yu={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function En({children:e,material:t="clear",size:n="md",icon:r,iconPosition:a="end",tint:o,pull:i=!0,asChild:s=!1,tempo:c,className:u="",type:h="button",...f}){let b=s?`${$r.Children.only(e).props.className??""} ${u}`:u,C=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(b)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Ku[n]} ${Yu[t]}`,T=L=>(0,Wn.jsxs)(Wn.Fragment,{children:[(0,Wn.jsx)(dr,{material:t,tint:o,pull:i}),r&&a==="start"&&(0,Wn.jsx)(Rr,{children:r}),(0,Wn.jsx)(Rr,{children:L}),r&&a==="end"&&(0,Wn.jsx)(Rr,{children:r})]});if(s){let L=$r.Children.only(e);return(0,$r.cloneElement)(L,{...f,"data-glass-host":"","data-glass-tempo":c,className:`${C} ${L.props.className??""} ${u}`},T(L.props.children))}return(0,Wn.jsx)(nl,{"data-glass-host":"","data-glass-tempo":c,type:h,className:`${C} ${u}`,...f,children:T(e)})}var al=require("react");var Wr=require("react/jsx-runtime"),ju={bendMode:"radial",borderColor:"#000000",borderAlpha:0,borderWidth:.95,outlineColor:"#000000",outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0},Zu="0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)",rl=.85,ar={tintColor:"#282828",tint:.62,borderColor:"#ffffff",borderAlpha:.45,outlineColor:"#000000",outlineAlpha:.17},Ju=3,Qu={clear:"border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function ol({children:e,material:t="clear",tint:n,blur:r=Ju,live:a=!1,optics:o,className:i="",style:s,...c}){let u=/(^|\s)!?rounded-/.test(i)?"":"rounded-[28px]",h={"--glass-card-tint":`${Math.min(1,Math.max(0,n??rl))*100}%`,"--glass-card-tint-dark":`${Math.min(1,Math.max(0,n??ar.tint))*100}%`,"--glass-card-blur":`${Math.max(0,r)}px`},f=(0,al.useMemo)(()=>({...ju,...o,dark:{tintColor:ar.tintColor,tint:n??ar.tint,borderColor:o?.borderColor??ar.borderColor,borderAlpha:o?.borderAlpha??ar.borderAlpha,outlineColor:o?.outlineColor??ar.outlineColor,outlineAlpha:o?.outlineAlpha??ar.outlineAlpha,...o?.dark}}),[o,n]);return(0,Wr.jsxs)("div",{"data-glass-host":"",className:`${u} ${Qu[t]} ${i}`,style:{...h,...s},...c,children:[(0,Wr.jsx)(dr,{material:t,tint:n??rl,blur:r,live:a,swell:!1,optics:f}),(0,Wr.jsx)("span",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 rounded-[inherit]",style:{zIndex:-2,boxShadow:Zu}}),e]})}var cn=require("react");var nt=require("react/jsx-runtime"),Ao=80,Ma={speed:.6,from:.5,window:80},Ea=Ao*1.35/120,sl=.12,ed=.2,td=.12,nd={omega:17,zeta:.8},rd=.2,ad=.74,od=.043,sd=1.35,id=.8,ld={omega:24,zeta:.32},cd=.78,Ro=16,ud=.75,dd=1.15,fd=.2,hd=.6,pd="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",md=.8,gd=6,Ra="inset(8px 0 round 999px)",bd=.9,wd=4200,Ur={seconds:2,spread:2,reach:75},vd=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*Ur.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},xd=.6,yd={omega:18,zeta:1},To={omega:40,zeta:1},kd={omega:20,zeta:1},Sd={omega:30,zeta:1},il=.25,ll=4,Md=.75,Ed=.09,cl=.12,Rd=29,Td=18.7,Cd=.99,Ad={omega:13.4,zeta:1},Ld={omega:22,zeta:.75},Pd={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},Lo={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},Fd=[9.5,5.5,16,12,9.5,18.5],Nd=[4.5,12.75,10.5,18.75,19.5,5.25],Co=e=>{let t=Fd.map((n,r)=>+at(n,Nd[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},Bd=()=>(0,nt.jsx)("svg",{...Lo,strokeWidth:"2.5","data-glass-spin":"",children:(0,nt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function Po({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:a,errorLabel:o,threshold:i=.9,resetAfter:s=0,hint:c=!0,shimmer:u=!0,icon:h,size:f="md",fillClassName:b="bg-[#3291FF] text-white",fill:v=!0,mirror:C=!1,disabled:T=!1,className:L=""}){let w=Pd[f],[m,x]=(0,cn.useState)("idle"),[g,y]=(0,cn.useState)(!1),[K,G]=(0,cn.useState)(!1),J=(0,cn.useRef)(null),ne=(0,cn.useRef)(null),we=(0,cn.useRef)(null),ve=(0,cn.useRef)(!0),Q=(0,cn.useRef)(""),D=O=>{x("idle"),y(O),we.current?.unlock()},Z=async()=>{G(!0),y(!1),x("pending");try{await t(),ve.current&&x("success")}catch(O){ve.current&&D(!0),n?.(O)}},V=g?o??e:e,P=u&&!g&&!T,z=(0,cn.useRef)({run:Z,threshold:i,hint:c,disabled:T,state:m,fill:v,mirror:C,shimmers:P});z.current={run:Z,threshold:i,hint:c,disabled:T,state:m,fill:v,mirror:C,shimmers:P},(0,cn.useEffect)(()=>(ve.current=!0,()=>{ve.current=!1}),[]),(0,cn.useEffect)(()=>we.current?.wake(),[m,P]),(0,cn.useEffect)(()=>{if(m!=="success"||!s)return;let O=setTimeout(()=>D(!1),s);return()=>clearTimeout(O)},[m,s]),(0,cn.useEffect)(()=>{let O=J.current,q=ne.current,he=q?.getContext("2d");if(!O||!q||!he)return;let ge=X=>O.querySelector(`[data-glass-slide="${X}"]`),E=ge("track"),Se=ge("bed"),xe=ge("label"),Re=ge("fill"),Ye=ge("copy"),Te=ge("status"),ot=ge("thumb"),vt=ge("disc"),$=ge("done"),Yt=ge("mark"),pt=ge("glyph"),Ut=ge("spinner"),Ce=ge("check");if(!E||!Se||!xe||!Re||!Ye||!Te||!ot||!vt||!$||!Yt||!Ut||!Ce)return;let ze=Yt.querySelector('[data-glass-slide="ink"]'),Oe=Ce.querySelector("path"),We=Fn(),xt=window.matchMedia("(prefers-reduced-motion: reduce)"),Gt=0,Ve=0,Fe=0,ut=0,Ke=1,it=[1,1,1],Ft=[.2,.57,1],Lt=[1,1,1],Me="none",lt=z.current.state!=="idle",yt=lt,un=!1,Nt=0,bn=0,dn=-1,N=[],pe=0,ae=0,Le=!1,Ae=!1,Ue="",se={x:0,v:0},ue={x:0,v:0},ie=1,et=1,kt=0,fn={x:0,v:0},jt=8,ye=8,Bt=!1,mt="",dt=!1,Pt=!1,St={x:0,v:0},zt={x:lt?1:0,v:0},tn={x:0,v:0},Zt={x:0,v:0},$t={x:0,v:0},wn={x:0,v:0},Ht={x:0,v:0},kn={x:0,v:0},Xt=z.current.state==="success",qt="",zn=!1,Ge=!1,Mt=[],Un=()=>{let X=ge("band"),_=X?.firstElementChild,te=!!X&&!!_&&z.current.shimmers&&F.visible&&!zn&&!xt.matches;if(te===Ge||(Ge=te,Mt.forEach(re=>re.cancel()),Mt=[],!te||!X||!_))return;let me=`translateX(${Ur.reach}%)`,Ne=`translateX(${-Ur.reach}%)`,$e={duration:Ur.seconds*1e3,iterations:1/0};Mt=[X.animate({transform:[Ne,me]},$e),_.animate({transform:[me,Ne]},$e)]},Sn=null,Hn=null,Dn="",_n=()=>void(Dn=""),Xn=(X,_)=>{let te=Ge?ge("band"):null,me=te?.firstElementChild;if(!te||!me)return;let Ne=me.getBoundingClientRect(),$e=te.getBoundingClientRect(),re=Math.ceil(Ne.width),je=Math.ceil(Ne.height),Ee=(Sn??=document.createElement("canvas")).getContext("2d"),oe=(Hn??=document.createElement("canvas")).getContext("2d");if(!Ee||!oe||!re||!je)return;let Be=Math.min(2,window.devicePixelRatio||1);Sn.width=Math.ceil(re*Be),Sn.height=Math.ceil(je*Be);let de=getComputedStyle(me),Pe=`${re}|${je}|${Be}|${me.textContent}|${de.color}|${de.font}|${de.letterSpacing}|${de.textTransform}|${de.direction}|${document.documentElement.lang}`;Pe!==Dn&&(Dn=Pe,Hn.width=Sn.width,Hn.height=Sn.height,oe.setTransform(Be,0,0,Be,0,0),Rn(oe,me,{origin:Ne})),Ee.drawImage(Hn,0,0),Ee.setTransform(Be,0,0,Be,0,0);let Xe=$e.left+$e.width/2-Ne.left,De=Ur.spread*(me.textContent??"").length,He=Ee.createLinearGradient(Xe-De,0,Xe+De,0);if(He.addColorStop(0,"rgba(0,0,0,0)"),He.addColorStop(.5,"#000"),He.addColorStop(1,"rgba(0,0,0,0)"),Ee.globalCompositeOperation="destination-in",Ee.fillStyle=He,Ee.fillRect(0,0,re,je),X.save(),mt!=="hidden"){let nn=Re.getBoundingClientRect().right-_.left;X.beginPath(),X.rect(nn,-1e4,2e4,2e4),X.clip()}X.globalAlpha=Number(xe.style.opacity||1),X.drawImage(Sn,Ne.left-_.left,Ne.top-_.top,re,je),X.restore()},l=()=>{if(Gt=O.offsetWidth,Ve=O.offsetHeight,Fe=ot.offsetWidth,ut=(Ve-Fe)/2,Ke=Math.max(1,Gt-Ve),jt=Math.max(0,-Se.offsetTop),ye=Math.max(0,ut-Re.offsetTop),O.style.setProperty("--glass-slide-ink",getComputedStyle(Re).color),Ye.style.width=`${Gt-Ve}px`,yt&&Me==="none"&&(se.x=ue.x=Ke),We){let X=We.resolveColor(getComputedStyle(vt).backgroundColor);it=[X[0],X[1],X[2]];let _=We.resolveColor(getComputedStyle($).backgroundColor);Ft=[_[0],_[1],_[2]];let te=We.resolveColor($n(O.parentElement));Lt=[te[0],te[1],te[2]]}},d=()=>{let X=U(se.x/Ke),_=U(zt.x),te=_*Ke,me=Fe/2,Ne=Me==="drag"?0:Math.max(0,-se.x),$e=Math.min(fd,dd*Ne/Fe),re=Math.max(se.x,-(ut+me*$e));kt=re;let je=Math.min(0,kt+me*$e),Ee=Math.max(0,ue.x-te-je),oe=Math.max(0,kt-te-je),Be=oe-Ee,de=12*X,Pe=U(Math.abs(se.v)/(22*Fe)),Xe=Math.min(Ro,ud*Math.min(ut,Math.max(0,-re))),De=Math.min(Ro,cd*Math.max(0,re-Ke));ie=(1+ed*Pe)*(1-$e)*(1+cl*Ht.x),et=(1-td*Pe)*(1+hd*$e)*(1+cl*kn.x),vt.style.scale=Math.abs(ie-1)>.004||Math.abs(et-1)>.004?`${ie.toFixed(3)} ${et.toFixed(3)}`:"";let He=String(+((1-.7*X)*(1-yn(0,1/3,_))).toFixed(3)),nn=Math.max(0,fn.x)*od*Ve*(1+id*Pe),rn=sd*Fe/2;ot.style.translate=`${kt.toFixed(2)}px`,E.style.left=`${(te-Xe).toFixed(2)}px`,E.style.right=`${(-De).toFixed(2)}px`,Re.style.translate=`${(te+je).toFixed(2)}px`,Re.style.width=`${(Math.max(Ee,oe)+Fe).toFixed(2)}px`;let hn=nn*md;if(Be>.5||hn>.02){let tt=Ee+me,xn=oe+me,ft=On=>hn*Math.exp(-(((On-xn)/rn)**2)),j=Math.max(1,Math.round((tt-me)/6)),ct="",Je="";for(let On=0;On<=j;On++){let Kn=me+(tt-me)*On/j,xr=ft(Kn);ct+=`L${Kn.toFixed(1)} ${(ye-xr).toFixed(2)}`,Je=`L${Kn.toFixed(1)} ${(ye+Fe+xr).toFixed(2)}${Je}`}let Ze=tt,gn="",_t="";if(Be>.5){let On=Math.min(rd*Be,ad*me),Kn=(tt+Be/2).toFixed(1),xr=(ye+On).toFixed(2),Do=(ye+Fe-On).toFixed(2);gn=`C${Kn} ${xr} ${Kn} ${xr} ${xn.toFixed(1)} ${(ye-ft(xn)).toFixed(2)}`,_t=`C${Kn} ${Do} ${Kn} ${Do} ${tt.toFixed(1)} ${(ye+Fe+ft(tt)).toFixed(2)}`,Ze=xn}let an=ft(me),sr=ft(Ze),vr=On=>`A${me} ${(me+On).toFixed(2)} 0 0 1 `;Re.style.clipPath=`path('M${me} ${(ye-an).toFixed(2)}${ct}${gn}${vr(sr)}${Ze.toFixed(1)} ${(ye+Fe+sr).toFixed(2)}${_t}${Je}${vr(an)}${me} ${(ye-an).toFixed(2)}Z')`,Bt=!0}else Bt&&(Re.style.clipPath=Ra,Bt=!1);let Mn=Math.max(Ee,oe)-.5,In=z.current.fill?at(Ae?U(St.x):0,1,U(Mn/gd)):0,Wt=In<.01?"hidden":In>.99?"":String(+In.toFixed(3));Wt!==mt&&(mt=Wt,Re.style.visibility=Wt==="hidden"?"hidden":"",Re.style.opacity=Wt==="hidden"?"":Wt);let qe=Gt-te+Xe+De;if(nn>.02&&qe-Ve>1){let tt=Ve/2,xn=ut+kt+Fe/2-te+Xe,ft=an=>nn*Math.exp(-(((an-xn)/rn)**2)),j=Math.max(2,Math.round((qe-Ve)/6)),ct="",Je="";for(let an=0;an<=j;an++){let sr=tt+(qe-Ve)*an/j,vr=ft(sr);ct+=`L${sr.toFixed(1)} ${(jt-vr).toFixed(2)}`,Je=`L${sr.toFixed(1)} ${(jt+Ve+vr).toFixed(2)}${Je}`}let Ze=ft(tt),gn=ft(qe-tt),_t=an=>`A${tt} ${(tt+an).toFixed(2)} 0 0 1 `;Se.style.clipPath=`path('M${tt} ${(jt-Ze).toFixed(2)}${ct}${_t(gn)}${(qe-tt).toFixed(1)} ${(jt+Ve+gn).toFixed(2)}${Je}${_t(Ze)}${tt} ${(jt-Ze).toFixed(2)}Z')`,Pt=!0}else Pt&&(Se.style.clipPath=Ra,Pt=!1);xe.style.translate=`${de.toFixed(2)}px`,xe.style.opacity=He,zn=+He<.01,Ye.style.translate=`${(de-te-je).toFixed(2)}px`,Ye.style.opacity=He,Te.style.opacity=String(+yn(.5,1,_).toFixed(3));let pn=+U(tn.x).toFixed(3),mn=+U(Zt.x).toFixed(3),vn=+U($t.x).toFixed(3),Jt=+U(wn.x).toFixed(3),Dt=`${pn} ${mn} ${vn} ${Jt} ${Ae}`;if(Dt!==qt){if(qt=Dt,$.style.opacity=Ae?"0":String(+Math.sqrt(mn).toFixed(3)),Se.style.opacity=mn>0?String(+(1-mn).toFixed(3)):"",vt.style.opacity=mn>0&&!Ae?String(+(1-mn).toFixed(3)):"",Yt.style.opacity=String(+((1-pn)*(1-Jt)).toFixed(3)),Ut.style.opacity=String(pn),Ce.style.opacity=String(+((1-pn)*Jt).toFixed(3)),ze&&Oe){let tt=Co(vn);ze.setAttribute("d",tt),Oe.setAttribute("d",tt)}else if(pt){let tt=Jt>0&&Jt<1;pt.style.scale=tt?String(+at(1,il,Jt).toFixed(3)):"",pt.style.filter=tt?`blur(${+(ll*Jt).toFixed(2)}px)`:"",Ce.style.scale=tt?String(+at(il,1,Jt).toFixed(3)):"",Ce.style.filter=tt?`blur(${+(ll*(1-Jt)).toFixed(2)}px)`:""}}let Rt=String(Math.round(X*100));Rt!==Ue&&O.setAttribute("aria-valuenow",Ue=Rt)},R=()=>{Ae&&(Ae=!1,St.x=St.v=0,delete O.dataset.glassMoving,delete O.dataset.glassTraveling,F.dirty=!0)},S=()=>{Ae||!We||!F.visible||xt.matches||(l(),Ae=!0)},p=()=>{lt=!0,Me="none",O.style.cursor=""},M=(X,_)=>{let te=lt?Ke:0;Me==="drag"?te=Nt<0?ut*Nt/(Fe/2-Nt):Math.min(Nt,Ke):Me==="keys"?te=ae*Ke:Me==="hold"&&(pe=_?1:Math.min(1,pe+X/bd),te=pe*Ke,pe>=1&&p());let me=!1;if(_)se.x=ue.x=te,se.v=ue.v=fn.x=fn.v=0,R();else{let De=Me==="drag"||Me==="hold";Me!=="none"&&(dt=!1);let He=At(se,te,De?Qt.drag:dt?Ld:Qt.slide,X);He||(dt=!1);let nn=Ae&&(De||Math.abs(se.x-te)>Fe*.06),rn=Ae&&At(St,nn?1:0,Qt.press,X);if(Ae){let In=lt&&Me==="none"&&!z.current.fill&&St.x>.5;!nn&&!In?delete O.dataset.glassTraveling:"glassMoving"in O.dataset&&(O.dataset.glassTraveling="")}let hn=At(ue,se.x,nd,X),Mn=At(fn,De?1:0,ld,X);me=He||rn||hn||Mn}lt&&!yt&&!un&&Math.abs(se.x-Ke)<=Fe*.06&&(yt=!0,Le=!0,z.current.run());let Ne=yt?1:0,$e=!1;_?(zt.x=Ne,zt.v=0):$e=At(zt,Ne,Ad,X);let re=!1;un&&zt.x<=Ed&&(un=lt=!1,re=dt=!0);let je=z.current.state,Ee=je==="success"&&Me==="none"&&zt.x>Cd;Ee&&!Xt&&!_&&(Ht.v+=Rd,kn.v+=Td,We?.light(F,{on:vt,press:!0,brief:!0})),Xt=Ee;let oe=je==="pending"&&zt.x>xd?1:0,Be=Ee||je!=="success"&&Zt.x>.5&&zt.x>Md?1:0,de=Ee?1:0,Pe=!1;if(_)tn.x=oe,Zt.x=wn.x=Be,$t.x=de,Ht.x=kn.x=0,tn.v=Zt.v=$t.v=wn.v=Ht.v=kn.v=0;else{let De=At(tn,oe,oe?yd:To,X),He=At(Zt,Be,To,X),nn=At($t,de,kd,X),rn=At(wn,Be,ze?To:Sd,X),hn=At(Ht,0,Qt.hoverX,X),Mn=At(kn,0,Qt.hoverY,X);Pe=De||He||nn||rn||hn||Mn}d(),Un();let Xe=Ge&&Ae&&St.x>.05;return me||$e||Pe||re||Xe||Me==="hold"&&!_},A=0,W=0,I=X=>{A=0;let _=W?Math.min((X-W)/1e3,1/30):1/60;W=X,M(_,xt.matches)?A=requestAnimationFrame(I):W=0},Y=()=>{We?We.wake():A||(A=requestAnimationFrame(I))},F={canvas:q,ctx:he,dirty:!1,visible:!1,step:M,lens:X=>{if(!Ae||!We)return null;X&&(l(),_n());let _=U(St.x,-.12,1.15),te=U(St.x),me=1-te,Ne=z.current.state!=="idle"?72:0,$e=Math.round(Fe*.75+12)+Ro+Ne,re=Math.round(Fe*.3+6)+Ne,je=Math.round(Fe*1.1+8)+Ne,Ee=O.getBoundingClientRect(),oe=ut+kt+Fe/2,Be=We;return{left:-$e,top:-re,width:Gt+2*$e,height:Ve+re+je,unit:Fe/Ao,cx:$e+oe,cy:re+Ve/2,hx:Fe/2*(1+sl*_)*ie,hy:Fe/2*(1+sl*_)*et,radius:999,bodyX:0,bevel:at(Ao*.42,62*Ea,te),shadow:.12*at(.55,1,te),shadowSoftness:34*Ea*at(.6,1,te),shadowOffset:22*Ea*at(.5,1,te),strength:1,color:Vn(it,Ft,U(Zt.x)),surface:Lt,edgeClear:0,refraction:{paint:de=>{de.translate($e,re),Rn(de,O,{origin:Ee,skip:Pe=>Pe===q||Pe===ot||Pe.dataset.glassSlide==="band",onStale:()=>{F.dirty=!0,Be.wake()}}),Xn(de,Ee)},refract:at(6,37,te)*Ea*at(.06,1,te),magnify:.12*te,dispersion:.12*te,blurCenter:at(.35,4,me),blurEdge:at(2.2,4,me),frost:me,part:!0},cursorLight:!0,pointerLight:!0,reflection:z.current.mirror?{height:Fe,paint:(de,Pe)=>{cr(de,document.body,{left:Ee.left-$e,top:Ee.top-re,width:Gt+2*$e,height:Ve+re+je},Pe,{skip:Xe=>Xe===q||Xe===ot||Xe.hasAttribute("data-glass-skip"),onStale:()=>{F.dirty=!0,Be.wake()}})}}:void 0,screenX:Ee.left+oe,screenY:Ee.top+Ve/2}},drawn:()=>{!Ae||"glassMoving"in O.dataset||(O.dataset.glassMoving="",(Me!=="none"||St.x>.05)&&(O.dataset.glassTraveling=""))},lost:()=>{We=null,R(),Y()}},be=()=>!lt&&!z.current.disabled&&z.current.state==="idle",ce=X=>X.clientX-O.getBoundingClientRect().left,ee=X=>{if(Me!=="drag"||X.pointerId!==dn)return;Nt=ce(X)-bn;let _=X.timeStamp;for(N.push({x:Nt,t:_});N.length>2&&_-N[0].t>Ma.window;)N.shift();Nt>=Ke&&p(),Y()},_e=X=>{if(Me!=="drag"||X.pointerId!==dn)return;dn=-1,O.style.cursor="";let _=U(Nt,0,Ke)/Ke,te=N[0],me=te&&X.timeStamp-te.t>0&&X.timeStamp-te.t<=Ma.window*2?(Nt-te.x)/(X.timeStamp-te.t):0;N=[],X.type==="pointerup"&&(_>=z.current.threshold||_>=Ma.from&&me>=Ma.speed)?p():Me="none",Y()},gt=X=>{if(X.button!==0||Me==="drag"||!be())return;let _=ce(X),te=ut+se.x;if(!(_<te-10||_>te+Fe+10)){Le=!0,Me="drag",dn=X.pointerId,bn=_-se.x,Nt=se.x,N=[{x:se.x,t:X.timeStamp}];try{O.setPointerCapture(X.pointerId)}catch{}O.style.cursor="grabbing",S(),Y()}},le=X=>{if(!be())return;let _=X.key,te=_==="ArrowRight"||_==="ArrowUp"?.1:_==="ArrowLeft"||_==="ArrowDown"?-.1:_==="PageUp"?.25:_==="PageDown"?-.25:0,me=_===" "||_==="Enter";!te&&!me&&_!=="Home"&&_!=="End"||(X.preventDefault(),!(Me==="drag"||me&&X.repeat)&&(Le=!0,me?(Me="hold",pe=U(se.x/Ke)):(ae=_==="Home"?0:_==="End"?1:U((Me==="keys"?ae:0)+te),Me="keys",ae>=.999?p():ae<=.001&&(Me="none")),S(),Y()))},Tt=()=>{Me!=="hold"&&Me!=="keys"||(Me="none",Y())},Ct=X=>{Me==="hold"&&(X.key===" "||X.key==="Enter")&&Tt()};we.current={unlock:()=>{lt&&(yt=!1,un=!0,Me="none",Y())},wake:()=>{Un(),Y()}},O.addEventListener("pointerdown",gt),O.addEventListener("pointermove",ee),O.addEventListener("pointerup",_e),O.addEventListener("pointercancel",_e),O.addEventListener("keydown",le),O.addEventListener("keyup",Ct),O.addEventListener("blur",Tt);let bt=new IntersectionObserver(([X])=>{F.visible=X.isIntersecting,F.visible&&(S(),F.dirty=!0,Y()),Un()});bt.observe(O);let Et=new ResizeObserver(()=>{l(),d(),Ae&&(F.dirty=!0),Y()});Et.observe(O),document.fonts?.addEventListener("loadingdone",_n);let Ie=setInterval(()=>{Le||!z.current.hint||!be()||Me!=="none"||!F.visible||xt.matches||document.hidden||(se.v=8*Fe,Y())},wd);return l(),d(),We?.add(F),()=>{We?.remove(F),cancelAnimationFrame(A),clearInterval(Ie),Mt.forEach(X=>X.cancel()),he.clearRect(0,0,q.width,q.height),bt.disconnect(),Et.disconnect(),document.fonts?.removeEventListener("loadingdone",_n),O.removeEventListener("pointerdown",gt),O.removeEventListener("pointermove",ee),O.removeEventListener("pointerup",_e),O.removeEventListener("pointercancel",_e),O.removeEventListener("keydown",le),O.removeEventListener("keyup",Ct),O.removeEventListener("blur",Tt),O.style.cursor="",delete O.dataset.glassMoving,delete O.dataset.glassTraveling,O.style.removeProperty("--glass-slide-ink"),we.current=null}},[]);let H=K?{"data-glass-in":""}:{},B=m==="pending"?r??"":m==="success"?a??"":"";B&&(Q.current=B);let ke="absolute flex items-center justify-center overflow-hidden px-2",fe="absolute inset-0 flex items-center justify-center opacity-0";return(0,nt.jsxs)("div",{ref:J,role:"slider",tabIndex:T?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":m==="idle"?0:100,"aria-valuetext":B||void 0,"aria-busy":m==="pending","aria-disabled":T||m!=="idle"||void 0,"data-glass-host":"","data-state":m,"data-disabled":T?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${w.host} ${L}`,children:[(0,nt.jsx)(Tr,{}),(0,nt.jsx)("canvas",{ref:ne,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,nt.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,nt.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:Ra}}),(0,nt.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${b}`}),(0,nt.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,nt.jsx)("span",{...H,children:Q.current},Q.current)})]}),(0,nt.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${ke} inset-y-0 right-0 ${w.label} ${g?"text-red-600 dark:text-red-400":""}`,children:P?(0,nt.jsxs)("span",{className:"relative",children:[(0,nt.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:V}),(0,nt.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:vd(V.length),children:(0,nt.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:V})})]}):V}),(0,nt.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${w.fill} ${b}`,style:{clipPath:Ra},children:(0,nt.jsx)("span",{"data-glass-slide":"copy",className:`${ke} top-1 ${w.copy}`,children:V})}),(0,nt.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${v?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${w.thumb}`,children:[(0,nt.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,nt.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${C?pd:""}`,children:(0,nt.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:h??(0,nt.jsx)("svg",{...Lo,strokeWidth:"2.25",children:(0,nt.jsx)("path",{"data-glass-slide":"ink",d:Co(0)})})})}),(0,nt.jsx)("span",{"data-glass-slide":"spinner",className:fe,children:(0,nt.jsx)(Bd,{})}),(0,nt.jsx)("span",{"data-glass-slide":"check",className:`${fe} text-[color:var(--glass-slide-ink)]`,children:(0,nt.jsx)("svg",{...Lo,strokeWidth:h?2.5:2.25,children:(0,nt.jsx)("path",{d:Co(1)})})})]}),(0,nt.jsx)("span",{role:"status",className:"sr-only",children:B||(g?o??"":"")})]})}var ul=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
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
`;var k=require("react/jsx-runtime"),Ln="/plugins/dsh-muse-code",dl="conversation.input.left",Dd="dsh-muse-code-toggle",fl="muse-code",ml="muse-code",hl="dsh-muse-code/panel.css",_d=[5,10,25,50,100],Id=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09",short:"\u6309\u9700\u5BA1\u6279"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE",short:"\u672A\u5339\u914D\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09",short:"\u5168\u90E8\u5141\u8BB8"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD",short:"\u672A\u5339\u914D\u62D2\u7EDD"}],Od=`
.mc-root, .mc-root *, .mc-root *::before, .mc-root *::after,
.dsw-mc-toggle-wrap, .dsw-mc-toggle-wrap *, .dsw-mc-toggle-wrap *::before, .dsw-mc-toggle-wrap *::after { box-sizing: border-box; }
.mc-root button, .dsw-mc-toggle-wrap button { font: inherit; }
.mc-root {
	display: flex;
	flex-direction: column;
	min-height: 0;
	height: 100%;
	color: var(--dsw-alias-label-primary, inherit);
	font-size: 12.5px;
	line-height: 1.55;
}
.mc-head {
	display: flex;
	align-items: center;
	gap: 8px;
	padding: 8px 12px;
	border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(128,128,128,0.18));
	flex: none;
}
.mc-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--dsw-alias-label-tertiary, #999); flex: none; }
.mc-dot[data-status="running"] { background: #2fbf71; box-shadow: 0 0 0 3px rgba(47,191,113,0.18); }
.mc-dot[data-status="idle"] { background: #4f7cff; }
.mc-dot[data-status="error"] { background: #e5484d; }
.mc-dot[data-status="starting"] { background: #d9a441; }
.mc-head > :not(.mc-head-sub) { flex: none; }
.mc-head-title { font-weight: 600; white-space: nowrap; }
.mc-input {
	height: 30px; padding: 0 8px; border-radius: 6px;
	border: 1px solid var(--dsw-alias-border-l2, rgba(128,128,128,0.3));
	background: var(--dsw-alias-bg-l1, transparent); color: inherit; font: inherit; font-size: 12px;
	min-width: 0; width: 100%;
}
.mc-input:focus { outline: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 45%, transparent); outline-offset: 0; }
.mc-opt-label { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #888); }
.mc-opt-row { display: flex; flex-wrap: wrap; gap: 8px; }
.mc-range {
	flex: 1 1 160px; min-width: 140px; width: 100%; margin: 0; cursor: pointer;
	accent-color: var(--dsw-alias-brand-primary, #4f7cff);
}
.mc-head-sub { color: var(--dsw-alias-label-secondary, #888); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mc-usage { margin-left: auto; color: var(--dsw-alias-label-tertiary, #999); font-variant-numeric: tabular-nums; white-space: nowrap; }
.mc-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 10px 12px 4px; display: flex; flex-direction: column; gap: 8px; }
.mc-scroll::-webkit-scrollbar { width: 8px; }
.mc-empty { color: var(--dsw-alias-label-secondary, #888); padding: 18px 4px; text-align: center; }
.mc-item { display: flex; flex-direction: column; gap: 2px; }
.mc-who { font-size: 10.5px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--dsw-alias-label-tertiary, #999); }
.mc-bubble { white-space: pre-wrap; overflow-wrap: anywhere; }
.mc-user .mc-bubble {
	align-self: flex-end; max-width: 92%;
	background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 12%, transparent);
	border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 22%, transparent);
	border-radius: 8px; padding: 6px 9px;
}
.mc-tool {
	border: 1px solid var(--dsw-alias-border-l2, rgba(128,128,128,0.2));
	border-radius: 7px; padding: 5px 8px; background: var(--dsw-alias-bg-l1, rgba(128,128,128,0.04));
}
.mc-tool summary { cursor: pointer; color: var(--dsw-alias-label-secondary, #888); }
.mc-tool pre { margin: 6px 0 0; white-space: pre-wrap; overflow-wrap: anywhere; font-size: 11px; max-height: 220px; overflow: auto; }
.mc-reasoning { color: var(--dsw-alias-label-tertiary, #999); font-size: 11.5px; }
.mc-reasoning summary { cursor: pointer; }
.mc-card {
	border: 1px solid color-mix(in srgb, #d9a441 45%, transparent);
	background: color-mix(in srgb, #d9a441 10%, transparent);
	border-radius: 8px; padding: 8px 10px; display: flex; flex-direction: column; gap: 6px;
}
.mc-card[data-kind="question"] { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 45%, transparent); background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 8%, transparent); }
.mc-card-title { font-weight: 600; }
.mc-card-body { color: var(--dsw-alias-label-secondary, #888); white-space: pre-wrap; overflow-wrap: anywhere; }
.mc-card-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.mc-compose { flex: none; border-top: 1px solid var(--dsw-alias-border-l2, rgba(128,128,128,0.18)); padding: 8px 10px 10px; display: flex; flex-direction: column; gap: 6px; }
.mc-compose textarea {
	width: 100%; box-sizing: border-box; resize: none; min-height: 54px; max-height: 180px;
	border-radius: 7px; border: 1px solid var(--dsw-alias-border-l2, rgba(128,128,128,0.3));
	background: var(--dsw-alias-bg-l1, transparent); color: inherit; font: inherit; padding: 6px 8px;
}
.mc-compose textarea:focus { outline: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 45%, transparent); outline-offset: 0; }
.mc-compose-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.mc-hint { color: var(--dsw-alias-label-tertiary, #999); font-size: 11px; }
.mc-error { color: #e5484d; white-space: pre-wrap; }
.mc-off { padding: 18px 16px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start; color: var(--dsw-alias-label-secondary, #888); }
.mc-attention {
	flex: none; max-height: 46%; overflow-y: auto;
	border-top: 1px solid var(--dsw-alias-border-l2, rgba(128,128,128,0.18));
	padding: 8px 10px; display: flex; flex-direction: column; gap: 8px;
	background: color-mix(in srgb, var(--dsw-alias-bg-l1, rgba(128,128,128,0.04)) 70%, transparent);
}
.mc-warn {
	margin: 8px 10px 0; border-radius: 7px; padding: 7px 9px; display: flex; flex-direction: column; gap: 6px;
	border: 1px solid color-mix(in srgb, #d9a441 50%, transparent);
	background: color-mix(in srgb, #d9a441 10%, transparent);
	font-size: 11.5px; line-height: 1.45;
}
.mc-warn[data-tone="danger"] { border-color: color-mix(in srgb, #e5484d 55%, transparent); background: color-mix(in srgb, #e5484d 12%, transparent); color: #e5484d; }
.mc-warn-title { display: flex; align-items: center; gap: 6px; font-weight: 600; }
.mc-warn-body { color: var(--dsw-alias-label-secondary, #888); overflow-wrap: anywhere; }
.mc-warn[data-tone="danger"] .mc-warn-body { color: inherit; opacity: 0.85; }
.mc-warn-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.mc-warn code { font-size: 10.5px; padding: 0 3px; border-radius: 3px; background: rgba(128,128,128,0.16); }
.mc-warn .mc-probe-out, .mc-warn .mc-probe-err {
	margin: 0; padding: 6px 8px; border-radius: 6px; max-height: 240px; overflow: auto;
	white-space: pre-wrap; overflow-wrap: anywhere;
	font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
	font-size: 10.5px; line-height: 1.45;
	background: rgba(128,128,128,0.12);
}
.mc-warn .mc-probe-err { color: #e5484d; }
.mc-warn .mc-probe-meta { color: var(--dsw-alias-label-secondary, #888); font-variant-numeric: tabular-nums; }
.mc-mode { position: relative; margin: 8px 10px 0; padding: 10px 12px; border-radius: 10px; overflow: hidden; flex: none; }
.mc-mode-backdrop { position: absolute; inset: 0; background: linear-gradient(135deg, #0a84ff 0%, #5e5ce6 45%, #bf5af2 75%, #ff9f0a 115%); opacity: 0.28; }
.mc-mode-inner { position: relative; display: flex; flex-direction: column; gap: 8px; }
.mc-mode-hint { color: var(--dsw-alias-label-secondary, #888); font-size: 11px; overflow-wrap: anywhere; }
.mc-mode .mc-mode-select { width: 100%; }
.mc-budget { position: relative; margin: 8px 10px 0; border-radius: 12px; flex: none; }
.mc-budget-backdrop { position: absolute; inset: 0; border-radius: 12px; overflow: hidden; }
.mc-budget-backdrop[data-tone="ok"] { background: linear-gradient(135deg, #0a84ff 0%, #64d2ff 55%, #30d158 130%); opacity: 0.32; }
.mc-budget-backdrop[data-tone="warn"] { background: linear-gradient(135deg, #ff9f0a 0%, #ffd60a 60%, #ff6b35 130%); opacity: 0.38; }
.mc-budget-backdrop[data-tone="danger"] { background: linear-gradient(135deg, #ff375f 0%, #ff6b35 60%, #bf5af2 130%); opacity: 0.42; }
.mc-budget-card { position: relative; width: 100%; padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; font-size: 11.5px; line-height: 1.45; }
.mc-budget-head { display: flex; align-items: baseline; gap: 8px; }
.mc-budget-title { font-weight: 700; font-variant-numeric: tabular-nums; font-size: 13px; }
.mc-budget-remain { margin-left: auto; color: var(--dsw-alias-label-secondary, #888); font-variant-numeric: tabular-nums; white-space: nowrap; }
.mc-budget[data-tone="danger"] .mc-budget-remain { color: inherit; opacity: 0.85; }
.mc-budget-track { height: 5px; border-radius: 3px; overflow: hidden; background: rgba(128,128,128,0.18); }
.mc-budget-fill { height: 100%; border-radius: 3px; background: var(--dsw-alias-brand-primary, #4f7cff); transition: width 160ms ease; }
.mc-budget[data-tone="warn"] .mc-budget-fill { background: #d9a441; }
.mc-budget[data-tone="danger"] .mc-budget-fill { background: #e5484d; }
.mc-budget-sub { color: var(--dsw-alias-label-tertiary, #999); }
.mc-budget-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.mc-presets { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.mc-cap-row { display: flex; align-items: flex-end; gap: 8px; }
.mc-cap-slider { flex: 1 1 160px; min-width: 140px; }
.mc-cap-input { width: 118px; flex: none; }
.mc-budget-form { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.mc-budget-hint { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; color: var(--dsw-alias-label-tertiary, #999); }
.dsw-mc-toggle-wrap { display: inline-flex; align-items: center; }
.dsw-mc-badge {
	min-width: 15px; height: 15px; padding: 0 4px; border-radius: 8px; background: #d9a441; color: #1b1300;
	font-size: 10px; line-height: 15px; text-align: center; font-weight: 700;
}
.dsw-mc-spinner { width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid color-mix(in srgb, currentColor 30%, transparent); border-top-color: currentColor; animation: dsw-mc-spin 720ms linear infinite; flex: none; }
@keyframes dsw-mc-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .dsw-mc-spinner { animation-duration: 2s; } }
`;function Gd(e,t,n){let r=(t===void 0||t===""?"text":t).split("."),a=e;for(let i=0;i<r.length-1;i+=1){let s=r[i],c=/^\d+$/.test(r[i+1]);(a[s]===void 0||a[s]===null||typeof a[s]!="object")&&(a[s]=c?[]:{}),a=a[s]}let o=r[r.length-1];if(/^\d+$/.test(o)){if(!Array.isArray(a))return;a[Number(o)]=String(a[Number(o)]??"")+n;return}a[o]=String(a[o]??"")+n}var $d=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),Kt={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(this.source!==void 0)return;let e=new EventSource(Ln+"/events");this.source=e,e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot},r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.item.itemId);r>=0?n[r]=e.item:n.push(e.item),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.itemId);if(r<0)return;let a={...n[r]};Gd(a,e.field,e.delta),n[r]=a,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function Bn(e,t){let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function or(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function Wd(e){switch(e){case"config":return"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function Ud(){return(0,k.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,k.jsx)("path",{d:"M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,k.jsx)("circle",{cx:13.1,cy:12.4,r:1.2,fill:"currentColor"})]})}function Ta(){let[e,t]=(0,rt.useState)(Kt.get());return(0,rt.useEffect)(()=>(t(Kt.get()),Kt.subscribe(t)),[]),e}function gl(e){let t=Ta(),[n,r]=(0,rt.useState)(!1),[a,o]=(0,rt.useState)(""),i=t.enabled===!0,s=t.approvals.length+t.questions.length,c=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,u=e?.sessionId;(0,rt.useEffect)(()=>{Kt.openPanel=()=>Fo(),Kt.closePanel=()=>pl(),t.enabled&&Fo()},[]);let h=(0,rt.useCallback)(()=>{if(n)return Promise.resolve();let b=!i;return r(!0),o(""),Bn(Ln+"/enable",{enabled:b,sessionId:u}).then(v=>{let C=v?.snapshot;C!==void 0&&Kt.set({...Kt.get(),...C}),b?Fo():pl()}).catch(v=>o(v instanceof Error?v.message:String(v))).finally(()=>r(!1))},[n,i,u]),f=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":a!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${a}`:c?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":i?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,k.jsx)("span",{className:"dsw-mc-toggle-wrap",children:(0,k.jsxs)(En,{size:"sm","aria-pressed":i,title:f,disabled:n,icon:n?(0,k.jsx)("span",{className:"dsw-mc-spinner"}):(0,k.jsx)(Ud,{}),iconPosition:"start",...c?{material:"tinted",className:"bg-rose-600 text-white"}:i?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>h(),children:["Muse",s>0?(0,k.jsx)("span",{className:"dsw-mc-badge",children:String(s)}):null]})})}function Hd(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function Xd({item:e}){if($d.has(e.kind))return null;if(e.kind==="userMessage")return(0,k.jsx)("div",{className:"mc-item mc-user",children:(0,k.jsx)("div",{className:"mc-bubble",children:String(e.text??"")})});if(e.kind==="agentMessage")return(0,k.jsxs)("div",{className:"mc-item",children:[(0,k.jsx)("div",{className:"mc-who",children:e.status==="inProgress"?"Muse \xB7 \u751F\u6210\u4E2D":"Muse"}),(0,k.jsx)("div",{className:"mc-bubble",children:String(e.text??"")})]});if(e.kind==="reasoning"){let n=String(e.text??"")||(Array.isArray(e.summary)?e.summary.join(`
`):"");return n===""?null:(0,k.jsxs)("details",{className:"mc-reasoning",children:[(0,k.jsx)("summary",{children:"\u601D\u8003\u8FC7\u7A0B"}),(0,k.jsx)("div",{className:"mc-bubble",children:n})]})}if(e.kind==="toolCall"){let n=String(e.visibleOutput??"");return(0,k.jsxs)("details",{className:"mc-tool",children:[(0,k.jsxs)("summary",{children:[`${String(e.displayLabel??e.tool??"tool")} \xB7 ${String(e.status==="inProgress"?"\u8FD0\u884C\u4E2D":e.status??"")}`,e.statusLine===void 0?"":` \u2014 ${String(e.statusLine)}`]}),n===""?null:(0,k.jsx)("pre",{children:n})]})}if(e.kind==="userShell")return(0,k.jsxs)("div",{className:"mc-tool",children:[(0,k.jsx)("div",{children:`$ ${String(e.commandText??"")}`}),e.exitCode===void 0?null:(0,k.jsx)("div",{className:"mc-who",children:`exit ${String(e.exitCode)}`}),e.visibleOutput===void 0?null:(0,k.jsx)("pre",{children:String(e.visibleOutput)})]});if(e.kind==="compaction")return(0,k.jsx)("div",{className:"mc-who",children:"\u2014 \u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 \u2014"});let t=String(e.fallbackText??e.text??"");return t===""?null:(0,k.jsxs)("div",{className:"mc-item",children:[(0,k.jsx)("div",{className:"mc-who",children:String(e.kind)}),(0,k.jsx)("div",{className:"mc-bubble",children:t})]})}function bl({approval:e}){let[t,n]=(0,rt.useState)(""),[r,a]=(0,rt.useState)(""),[o,i]=(0,rt.useState)(""),s=Array.isArray(e.choices)?e.choices:[],c=s.some(h=>h.acceptsFeedback===!0),u=h=>(n(h.choiceId),a(""),Bn(Ln+"/approval",{approvalId:e.approvalId,choiceId:h.choiceId,requirementId:e.requirementId,feedback:h.acceptsFeedback===!0&&o!==""?o:void 0}).catch(f=>a(f instanceof Error?f.message:String(f))).finally(()=>n("")));return(0,k.jsxs)("div",{className:"mc-card",children:[(0,k.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,k.jsx)("div",{className:"mc-card-body",children:Hd(e.subject)}),c?(0,k.jsx)("input",{className:"mc-input",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:o,onChange:h=>i(h.target.value)}):null,(0,k.jsx)("div",{className:"mc-card-actions",children:s.map(h=>{let f=String(h.decision??"").startsWith("denied");return(0,k.jsx)(En,{size:"sm",material:"tinted",className:f?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>u(h),children:t===h.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(h.label??h.decision)},h.choiceId)})}),r===""?null:(0,k.jsx)("div",{className:"mc-error",children:r})]})}function wl({question:e}){let[t,n]=(0,rt.useState)(!1),[r,a]=(0,rt.useState)(""),[o,i]=(0,rt.useState)({}),s=Array.isArray(e.questions)?e.questions:[],c=(w,m)=>i(x=>({...x,[w]:m})),u=w=>w?.selection?.mode==="multiple"&&(w.options??[]).length>0,h=w=>{let m=w?.selection?.minSelections;return typeof m=="number"&&m>=0?m:1},f=w=>{let m=w?.selection?.maxSelections;return typeof m=="number"&&m>0?m:void 0},b=w=>{let m=o[w.id];return m===void 0?!1:m.kind==="multiple"?m.labels.length>=h(w):m.kind==="text"?m.value.trim()!=="":typeof m.label=="string"&&m.label!==""},v=s.length>0&&s.every(b),C=(w,m)=>{if(t)return;if(!u(w)){c(w.id,{kind:"single",label:m.label});return}let x=o[w.id]?.kind==="multiple"?o[w.id].labels:[],g=x.includes(m.label),y=g?x.filter(G=>G!==m.label):[...x,m.label],K=f(w);!g&&K!==void 0&&y.length>K||c(w.id,{kind:"multiple",labels:y})},T=(w,m)=>{let x=o[w.id];return x===void 0?!1:x.kind==="multiple"?x.labels.includes(m.label):x.kind==="single"&&x.label===m.label},L=()=>{if(t||!v)return Promise.resolve();let w=s.map(m=>{let x=o[m.id];return x.kind==="multiple"?{questionId:m.id,selectedLabels:x.labels}:x.kind==="text"?{questionId:m.id,freeText:x.value.trim()}:{questionId:m.id,selectedLabel:x.label}});return n(!0),a(""),Bn(Ln+"/answer",{userInputId:e.userInputId,answers:w}).catch(m=>{throw a(m instanceof Error?m.message:String(m)),m}).finally(()=>n(!1))};return(0,k.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,k.jsx)("div",{className:"mc-card-title",children:s.length>1?`Muse \u5728\u95EE\u4F60\uFF08${s.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),s.map(w=>{let m=u(w),x=f(w),g=(w.options??[]).length===0?"":m?`\u53EF\u591A\u9009${x===void 0?"":`\uFF08\u6700\u591A ${x} \u9879\uFF09`}`:"\u5355\u9009";return(0,k.jsxs)("div",{className:"mc-card",children:[(0,k.jsx)("div",{className:"mc-card-body",children:`${w.header??""} ${w.question??""}`.trim()}),g===""?null:(0,k.jsx)("div",{className:"mc-who",children:g}),(w.options??[]).length>0?(0,k.jsx)("div",{className:"mc-card-actions",children:(w.options??[]).map(y=>(0,k.jsx)(En,{size:"sm","aria-pressed":T(w,y),...T(w,y)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>C(w,y),children:String(y.label)},y.label))}):(0,k.jsx)("input",{className:"mc-input",placeholder:"\u8F93\u5165\u56DE\u7B54",value:o[w.id]?.kind==="text"?o[w.id].value:"",onChange:y=>c(w.id,{kind:"text",value:y.target.value}),onKeyDown:y=>{y.key==="Enter"&&(y.preventDefault(),L())}})]},w.id)}),(0,k.jsxs)("div",{className:"mc-card-actions",children:[(0,k.jsx)(qa,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!v,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>L(),onActionError:w=>a(w instanceof Error?w.message:String(w)),children:"\u63D0\u4EA4\u56DE\u7B54"}),v||s.length===0?null:(0,k.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,k.jsx)("div",{className:"mc-error",children:r})]})}function No({budget:e}){let[t,n]=(0,rt.useState)(!1),[r,a]=(0,rt.useState)(""),[o,i]=(0,rt.useState)(""),[s,c]=(0,rt.useState)(""),u=Number(e?.capUsd??0);if((0,rt.useEffect)(()=>{a(String(u))},[u]),e==null)return null;let h=e.locked===!0,f=Number(e.capUsd??0),b=Number(e.spentUsd??0),v=Number(e.remainingUsd??0),C=Number(e.reservedUsd??0),T=f>0?Math.max(0,Math.min(1,b/f)):0,L=h?"danger":e.status==="near"?"warn":"ok",w=t||h,m=async(G,J)=>{if(o!=="")return{ok:!0,skipped:!0};i(G),c("");try{let ne=await Bn(Ln+"/budget",J);return ne?.budget!==void 0&&Kt.patch({budget:ne.budget}),{ok:!0}}catch(ne){return c(ne instanceof Error?ne.message:String(ne)),{ok:!1,error:ne}}finally{i("")}},x=G=>m("set-cap",{action:"set-cap",capUsd:G}),g=()=>{let G=Number(r);return!Number.isFinite(G)||G<=0||G>1e5?(c("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):x(G)},y=Math.max(100,Math.ceil(f)||100),K=Math.max(1,Math.min(y,Math.round(Number(r)||f||10)));return(0,k.jsxs)("div",{className:"mc-budget","data-tone":L,children:[(0,k.jsx)("div",{className:"mc-budget-backdrop","data-tone":L,"aria-hidden":!0}),(0,k.jsxs)(ol,{className:"mc-budget-card",children:[(0,k.jsxs)("div",{className:"mc-budget-head",children:[(0,k.jsx)("span",{className:"mc-budget-title",children:`\u82B1\u8D39 ${or(b)} / ${or(f)}`}),(0,k.jsx)("span",{className:"mc-budget-remain",children:`\u5269\u4F59 ${or(v)}`})]}),(0,k.jsx)("div",{className:"mc-budget-track",children:(0,k.jsx)("div",{className:"mc-budget-fill",style:{width:`${Math.round(T*1e4)/100}%`}})}),(0,k.jsx)("div",{className:"mc-budget-sub",children:`\u5B89\u5168\u9884\u7559 ${or(C)}\uFF08\u4E0B\u4E00\u6B21\u8C03\u7528\u6700\u574F\u6210\u672C\uFF09\xB7 \u5171 ${e.calls??0} \u6B21\u8C03\u7528 \xB7 \u4E0A\u9650\u6765\u6E90\uFF1A${Wd(e.capSource)}`}),h?(0,k.jsx)("div",{className:"mc-warn-body",children:`${String(e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650").replace(/。+$/,"")}\u3002\u8FBE\u5230\u4E0A\u9650\u540E Muse Code \u5DF2\u5F3A\u5236\u505C\u6B62\uFF0C\u7EDD\u4E0D\u518D\u53D1\u8D77\u6A21\u578B\u8C03\u7528\u3002\u628A\u4E0A\u9650\u63D0\u9AD8\u5230\u300C\u5DF2\u82B1\u8D39 + \u5B89\u5168\u9884\u7559\u300D\u4EE5\u4E0A\u5373\u53EF\u89E3\u9501\uFF0C\u6216\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002`}):null,w?(0,k.jsxs)(k.Fragment,{children:[e.capSource==="config"?(0,k.jsx)("div",{className:"mc-hint",children:"\u4E0A\u9650\u7531\u63D2\u4EF6\u914D\u7F6E capUsd \u56FA\u5B9A\uFF1A\u8FD9\u91CC\u8C03\u6574\u4F1A\u5728\u91CD\u542F\u540E\u88AB\u914D\u7F6E\u8986\u76D6\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\uFF08\u5220\u6389\u8BE5\u884C\u5373\u6062\u590D\u9762\u677F\u8C03\u6574\uFF09\u3002"}):null,(0,k.jsxs)("div",{className:"mc-presets",children:[(0,k.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),_d.map(G=>(0,k.jsx)(En,{size:"sm","aria-pressed":f===G,...f===G?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:o!=="",onClick:()=>x(G),children:`$${G}`},G))]}),(0,k.jsx)("div",{className:"mc-hint",children:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09"}),(0,k.jsxs)("div",{className:"mc-cap-row",children:[(0,k.jsx)("input",{type:"range",className:"mc-range","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09\u6ED1\u6746",min:1,max:y,step:1,value:K,disabled:o!=="",onChange:G=>a(G.target.value)}),(0,k.jsx)("div",{className:"mc-cap-input",children:(0,k.jsx)("input",{className:"mc-input",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:r,disabled:o!=="",onChange:G=>a(G.target.value)})})]}),(0,k.jsxs)("div",{className:"mc-budget-actions",children:[(0,k.jsx)(En,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:o!=="",onClick:()=>g(),children:o==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,k.jsx)(Po,{size:"sm",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>m("reset",{action:"reset",confirm:!0}).then(G=>{if(!G.ok)throw G.error}),onConfirmError:G=>c(G instanceof Error?G.message:String(G)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,k.jsxs)("div",{className:"mc-budget-hint",children:[(0,k.jsx)("span",{children:`\u4E0A\u9650 ${or(f)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,k.jsx)(En,{size:"sm",disabled:o!=="",onClick:()=>n(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),(0,k.jsx)("div",{className:"mc-hint",children:"\u8FD9\u662F\u786C\u6027\u4E0A\u9650\uFF1A\u8FBE\u5230\u540E\u81EA\u52A8\u5F3A\u5236\u505C\u6B62 Muse Code\uFF0C\u4E0D\u4F1A\u518D\u6709\u65B0\u7684\u6A21\u578B\u8C03\u7528\u3002\u5B83\u7BA1\u4E0D\u5230\u4F60\u624B\u52A8\u5728\u7EC8\u7AEF\u91CC\u8FD0\u884C\u7684 muse\u3002"}),s===""?null:(0,k.jsx)("div",{className:"mc-error",children:s})]})]})}function qd({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,k.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,k.jsx)("div",{className:"mc-error",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,k.jsxs)("div",{className:"mc-warn-body",children:[(0,k.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,k.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,k.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,k.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}function vl(){let e=Ta(),[t,n]=(0,rt.useState)(!1),[r,a]=(0,rt.useState)(""),[o,i]=(0,rt.useState)(null),s=e.host,c=async v=>{n(!0),a("");try{return await Bn(Ln+"/options",{disableSandbox:v}),{ok:!0}}catch(C){return a(C instanceof Error?C.message:String(C)),{ok:!1,error:C}}finally{n(!1)}},u=()=>{o!==null&&o.phase==="running"||(i({phase:"running"}),Bn(Ln+"/sandbox-check",{}).then(v=>i({phase:"done",stdout:String(v?.stdout??""),stderr:String(v?.stderr??""),exitCode:typeof v?.exitCode=="number"?v.exitCode:null,durationMs:typeof v?.durationMs=="number"?v.durationMs:void 0,passed:v?.passed===!0})).catch(v=>i({phase:"error",message:v instanceof Error?v.message:String(v)})))};if(s==null)return null;if(e.disableSandbox===!0)return(0,k.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,k.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,k.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,k.jsx)("div",{className:"mc-warn-actions",children:(0,k.jsx)(En,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>c(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,k.jsx)("div",{className:"mc-error",children:r})]});if(s.sandbox==="available")return null;let h=s.sandboxReason===null||s.sandboxReason===void 0?"":` (${s.sandboxReason})`,f=o!==null&&o.phase==="running",b=String(s.platformFamily??"").includes("win");return(0,k.jsxs)("div",{className:"mc-warn",children:[(0,k.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,k.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(s.sandbox??"unavailable")}${h}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),(0,k.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,k.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",b?(0,k.jsxs)(k.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,k.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,k.jsx)(k.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,k.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,k.jsx)(qd,{probe:o}),(0,k.jsx)("div",{className:"mc-warn-actions",children:(0,k.jsx)(En,{size:"sm",disabled:f,onClick:()=>u(),children:f?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,k.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,k.jsx)(Po,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>c(!0).then(v=>{if(!v.ok)throw v.error}),onConfirmError:v=>a(v instanceof Error?v.message:String(v)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,k.jsx)("div",{className:"mc-error",children:r})]})}function Bo(){let e=Ta(),[t,n]=(0,rt.useState)(""),r=e.budget,a=Array.isArray(r?.models)?r.models:[],o=e.session?.modelId??null,i=e.modelIdPref??null,s=e.session?.approvalMode,c=e.status==="running",u=e.session?.workspaceRoot??e.workspacePref??null,h=s!=null;if(a.length===0&&!h)return null;let f=o??i??a.find(L=>L.isDefault)?.modelId??a[0]?.modelId??"",b=a.map(L=>({value:L.modelId,label:String(L.modelId)}));f!==""&&!b.some(L=>L.value===f)&&b.push({value:f,label:`${f}\uFF08\u5F53\u524D\uFF09`});let v=a.find(L=>L.modelId===f),C=L=>{L===""||L===f||(n(""),Bn(Ln+"/model",{modelId:L}).then(w=>{w?.snapshot!==void 0&&Kt.set({...Kt.get(),...w.snapshot})}).catch(w=>n(w instanceof Error?w.message:String(w))))},T=L=>{L!==s&&(n(""),Bn(Ln+"/mode",{mode:L}).catch(w=>n(w instanceof Error?w.message:String(w))))};return(0,k.jsxs)("div",{className:"mc-mode",children:[(0,k.jsx)("div",{className:"mc-mode-backdrop","aria-hidden":!0}),(0,k.jsxs)("div",{className:"mc-mode-inner",children:[a.length===0?null:(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("div",{className:"mc-opt-label",children:"\u6A21\u578B"}),(0,k.jsx)("div",{className:"mc-opt-row",children:b.map(L=>{let w=a.find(x=>x.modelId===L.value),m=L.value===f;return(0,k.jsx)(En,{size:"sm","aria-pressed":m,title:w===void 0?L.label:`${L.label} \xB7 \u6700\u574F\u5355\u6B21\u9884\u7559 ${or(w.worstUsd)}`,...m?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:c,onClick:()=>C(L.value),children:L.label},L.value)})})]}),h?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("div",{className:"mc-opt-label",children:"\u5BA1\u6279\u6A21\u5F0F"}),(0,k.jsx)("div",{className:"mc-opt-row",children:Id.map(L=>{let w=L.value===s;return(0,k.jsx)(En,{size:"sm","aria-pressed":w,title:L.label,...w?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>T(L.value),children:L.short},L.value)})})]}):null,(0,k.jsxs)("div",{className:"mc-mode-hint",children:[u===null?null:`\u5DE5\u4F5C\u533A\uFF1A${u}`,v===void 0?null:` \u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 ${or(v.worstUsd)}`,a.length===0?null:" \u5207\u6362\u6A21\u578B\u4F1A\u91CD\u542F Muse \u4F1A\u8BDD\uFF08\u9762\u677F\u5386\u53F2\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8D26\u672C\u4FDD\u7559\uFF09\u3002"]}),t===""?null:(0,k.jsx)("div",{className:"mc-error",children:t})]})]})}function Vd(e){switch(e){case"running":return"Live";case"starting":return"Boot";case"error":return"Error";case"idle":return"Idle";default:return"Off"}}function xl(e){let t=Ta(),[n,r]=(0,rt.useState)(""),[a,o]=(0,rt.useState)(""),i=(0,rt.useRef)(null),s=(0,rt.useRef)(!0),u=(e.useTabInfo??(()=>{}))();(0,rt.useEffect)(()=>{Kt.tabId=u?.tab?.id},[u?.tab?.id]);let h=t.items,f=t.budget,b=f!=null&&f.locked===!0,v=t.status==="running";(0,rt.useEffect)(()=>{let g=i.current;g===null||s.current!==!0||(g.scrollTop=g.scrollHeight)},[h,t.approvals.length,t.questions.length]);let C=()=>{let g=i.current;g!==null&&(s.current=g.scrollHeight-g.scrollTop-g.clientHeight<80)},T=()=>{let g=n.trim();return g===""||b?Promise.resolve():(o(""),Bn(Ln+"/prompt",{text:g,steer:v,sessionId:e.sessionId}).then(()=>{r(""),Kt.patch({lastError:null}),s.current=!0}).catch(y=>{throw o(y instanceof Error?y.message:String(y)),y}))},L=t.usage,w=t.approvals.length+t.questions.length,m=t.needsRestart===!0,x=(0,k.jsxs)("div",{className:"mc-head",children:[(0,k.jsx)("span",{className:"mc-dot","data-status":t.status}),(0,k.jsx)("span",{className:"mc-head-title",children:"Muse Code"}),(0,k.jsx)(zs,{children:Vd(t.status)}),(0,k.jsx)("span",{className:"mc-head-sub",children:t.enabled===!0?`${t.session?.modelId??"muse"} \xB7 ${v?"\u8FD0\u884C\u4E2D":t.status==="starting"?"\u542F\u52A8\u4E2D":"\u7A7A\u95F2"}`:"\u5DF2\u5173\u95ED"}),L==null?null:(0,k.jsx)("span",{className:"mc-usage",children:`${Math.round((L.usedTokens??0)/1e3)}k / ${L.windowTokens===null||L.windowTokens===void 0?"?":Math.round(L.windowTokens/1e3)+"k"}`}),w>0?(0,k.jsx)("span",{className:"dsw-mc-badge",children:String(w)}):null]});return t.enabled!==!0?(0,k.jsxs)("div",{className:"mc-root",children:[x,(0,k.jsx)(No,{budget:f}),(0,k.jsx)(Bo,{}),(0,k.jsxs)("div",{className:"mc-off",children:[(0,k.jsx)("div",{children:b?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF0CMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002":m?"Muse \u4F1A\u8BDD\u5DF2\u7ED3\u675F\uFF0C\u53EF\u4EE5\u91CD\u65B0\u5F00\u59CB\u540C\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002":"Muse Code \u5F00\u5173\u662F\u5173\u95ED\u7684\u3002"}),(0,k.jsx)("div",{children:b?"\u5148\u5728\u4E0A\u65B9\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\uFF0C\u518D\u6253\u5F00\u8F93\u5165\u6846\u5DE6\u4FA7\u7684\u300CMuse\u300D\u5F00\u5173\u3002":m?"\u70B9\u51FB\u4E0B\u9762\u6309\u94AE\u91CD\u65B0\u542F\u52A8\uFF0C\u5DE5\u4F5C\u533A\u4E0E\u82B1\u8D39\u8D26\u672C\u4FDD\u6301\u4E0D\u53D8\u3002":"\u6253\u5F00\u8F93\u5165\u6846\u5DE6\u4FA7\u7684\u300CMuse\u300D\u5F00\u5173\uFF0C\u8FD9\u4E2A\u9762\u677F\u5C31\u4F1A\u63A5\u5165\u540C\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002"}),m&&!b?(0,k.jsx)(En,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",onClick:()=>Bn(Ln+"/enable",{enabled:!0,sessionId:e.sessionId}).then(g=>{let y=g?.snapshot;y!==void 0&&Kt.set({...Kt.get(),...y})}).catch(g=>o(g instanceof Error?g.message:String(g))),children:"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD"}):null,t.lastError===null||t.lastError===void 0?null:(0,k.jsx)("div",{className:"mc-error",children:String(t.lastError)}),a===""?null:(0,k.jsx)("div",{className:"mc-error",children:a})]})]}):(0,k.jsxs)("div",{className:"mc-root",children:[x,(0,k.jsx)(No,{budget:f}),(0,k.jsx)(Bo,{}),(0,k.jsx)(vl,{}),w>0?(0,k.jsx)("div",{className:"mc-attention",children:[...t.approvals.map(g=>(0,k.jsx)(bl,{approval:g},g.approvalId)),...t.questions.map(g=>(0,k.jsx)(wl,{question:g},g.userInputId))]}):null,(0,k.jsxs)("div",{className:"mc-scroll",ref:i,onScroll:C,children:[h.length===0?(0,k.jsx)("div",{className:"mc-empty",children:"\u5728\u4E0B\u9762\u8F93\u5165\u4EFB\u52A1\uFF0CMuse Code \u4F1A\u5728\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u5F00\u59CB\u5DE5\u4F5C\uFF1B\u804A\u5929\u91CC\u7684\u5DE5\u5177\u4E0E\u8FD9\u91CC\u5171\u4EAB\u540C\u4E00\u4E2A\u4F1A\u8BDD\u3002"}):h.map(g=>(0,k.jsx)(Xd,{item:g},g.itemId)),v?(0,k.jsx)("div",{className:"mc-who",children:"Muse \u6B63\u5728\u8FD0\u884C\u2026"}):null]}),(0,k.jsxs)("div",{className:"mc-compose",children:[t.lastError===null||t.lastError===void 0?null:(0,k.jsx)("div",{className:"mc-error",children:String(t.lastError)}),a===""?null:(0,k.jsx)("div",{className:"mc-error",children:a}),(0,k.jsx)("textarea",{value:n,disabled:b,placeholder:b?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0CMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u540E\u624D\u80FD\u7EE7\u7EED\u3002":v?"Muse \u6B63\u5728\u8FD0\u884C\uFF1A\u56DE\u8F66\u628A\u8FD9\u6761\u6D88\u606F\u63D2\u8FDB\u5F53\u524D\u56DE\u5408\uFF08steer\uFF09":"\u4EA4\u7ED9 Muse Code \u7684\u4EFB\u52A1\uFF0C\u56DE\u8F66\u53D1\u9001\uFF08Shift+\u56DE\u8F66\u6362\u884C\uFF09",onChange:g=>r(g.target.value),onKeyDown:g=>{g.key!=="Enter"||g.shiftKey||(g.preventDefault(),T())}}),(0,k.jsxs)("div",{className:"mc-compose-row",children:[(0,k.jsx)(qa,{size:"md",material:"tinted",className:"bg-blue-600 text-white",disabled:b||n.trim()==="",pendingLabel:"\u53D1\u9001\u4E2D",successLabel:"\u5DF2\u53D1\u9001",resetAfter:1600,onAction:()=>T(),onActionError:g=>o(g instanceof Error?g.message:String(g)),children:v?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u53D1\u9001"}),v?(0,k.jsx)(En,{size:"md",material:"tinted",className:"bg-rose-600 text-white",onClick:()=>Bn(Ln+"/interrupt",{}).catch(g=>o(g instanceof Error?g.message:String(g))),children:"\u505C\u6B62"}):null,(0,k.jsx)("span",{className:"mc-hint",children:`\u4F1A\u8BDD ${String(t.session?.sessionId??"").slice(0,8)}`})]})]})]})}function Fo(){try{zo.get("sidebarRight")?.openTab?.(ml,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function pl(){try{let e=zo.get("sidebarRight");Kt.tabId!==void 0&&e?.close?.(Kt.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var zo;function Kd(){if(document.getElementById(hl)!==null)return()=>{};let e=document.createElement("style");return e.id=hl,e.textContent=ul+`
`+Od,document.head.appendChild(e),()=>{e.remove()}}function Yd(e){zo=e,e.effect(Kd,"muse-code styles"),e.effect(()=>()=>{Kt.source?.close(),Kt.source=void 0},"muse-code sse"),e.slots.inject(dl,()=>e.slots.register({name:dl,id:Dd,order:-100},gl)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:fl,kind:ml,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:fl,inject:t=>({sessionId:t})},xl))}var jd=["slots"],Zd={store:Kt,Toggle:gl,Panel:xl,ApprovalCard:bl,QuestionCard:wl,BudgetBar:No,SandboxNotice:vl,SettingsStrip:Bo};

return module.exports;}})
