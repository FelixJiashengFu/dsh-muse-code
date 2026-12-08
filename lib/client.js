window.__ModuleLoader__.load({id:'dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var pl=Object.create;var Or=Object.defineProperty;var ml=Object.getOwnPropertyDescriptor;var gl=Object.getOwnPropertyNames;var bl=Object.getPrototypeOf,wl=Object.prototype.hasOwnProperty;var Sa=(e,t)=>()=>(e&&(t=e(e=0)),t);var Po=(e,t)=>{for(var n in t)Or(e,n,{get:t[n],enumerable:!0})},Fo=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of gl(t))!wl.call(e,a)&&a!==n&&Or(e,a,{get:()=>t[a],enumerable:!(r=ml(t,a))||r.enumerable});return e};var No=(e,t,n)=>(n=e!=null?pl(bl(e)):{},Fo(t||!e||!e.__esModule?Or(n,"default",{value:e,enumerable:!0}):n,e)),vl=e=>Fo(Or({},"__esModule",{value:!0}),e);var Ds={};Po(Ds,{announce:()=>$c,prepareAnnouncements:()=>Gc,setAnnouncer:()=>Oc});function Oc(e){ra=e}function Ua(e,t){let n=Bs.get(e);n||Bs.set(e,n={});let r=n[t];if(r?.isConnected)return r;let a=e.createElement("div");return a.setAttribute("role",t==="assertive"?"alert":"status"),a.setAttribute("aria-live",t),a.setAttribute("aria-atomic","true"),a.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),a.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(a),n[t]=a,a}function Gc(e){ra||!e.body||(Ua(e,"polite"),Ua(e,"assertive"))}function $c(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(ra)return ra(e,t);if(!n?.body)return;let r=Ua(n,t);r.textContent="",clearTimeout(zs[t]),zs[t]=setTimeout(()=>{r.textContent=e},100)}var Bs,ra,zs,_s=Sa(()=>{Bs=new WeakMap,zs={}});function ri(e){if(qa.has(e))return qa.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return qa.set(e,n),n}function jc(e,t,n){if(!e.head)return;let r=e.defaultView;ri(e)===""&&r&&"adoptedStyleSheets"in e?Jc(e,r,t,n):Zc(e,t,n)}function Zc(e,t,n){let r=e.getElementById(t);if(r){if(Va.get(r)===n)return;r.textContent!==n&&(r.textContent=n),Va.set(r,n);return}let a=e.createElement("style");a.id=t;let o=ri(e);o&&(a.nonce=o),a.textContent=n,Va.set(a,n);let s=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');s.length?s[s.length-1].after(a):e.head.prepend(a)}function Jc(e,t,n,r){let a=ni().get(e);a||ni().set(e,a=new Map);let o=a.get(n);o||a.set(n,o={sheet:new t.CSSStyleSheet,css:""}),o.css!==r&&(o.sheet.replaceSync(r),o.css=r),e.adoptedStyleSheets.includes(o.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,o.sheet])}function ai(e){jc(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var ni,qa,Va,oi=Sa(()=>{ni=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,qa=new WeakMap;Va=new WeakMap});function si(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function ii(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var li=Sa(()=>{});var Id={};Po(Id,{__test:()=>_d,apply:()=>zd,inject:()=>Dd});module.exports=vl(Id);var Pe=require("react");var un=require("react"),As=require("react-dom");var Ot=require("react");var wr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function Vn(e,t){let n=[],r=0,a=0;for(let o=0;o<e.length;o++){let s=e[o];s==="("?r++:s===")"?r--:s===t&&r===0&&(n.push(e.slice(a,o)),a=o+1)}return n.push(e.slice(a)),n.map(o=>o.trim()).filter(Boolean)}var vr=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function or(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?vr(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Ra(e,t,n){let[r,a,o,s]=Vn(e," ");return s?[r==="right"?t-or(a,t):or(a,t),o==="bottom"?n-or(s,n):or(s,n)]:((r==="top"||r==="bottom"||a==="left"||a==="right")&&([r,a]=[a,r]),[or(r,t),or(a,n)])}var Bo=new WeakMap;function sr(e,t=""){let n=Bo.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let o=a.getContext("2d",{willReadFrequently:!0});o&&(o.drawImage(e,0,0,1,1),o.getImageData(0,0,1,1),r=!0)}catch{}return Bo.set(e,{key:t,ok:r}),r}var Ma=new WeakMap;function Ta(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Ma.get(e);if(!n){let r=n=new Set;Ma.set(e,r),e.addEventListener("load",()=>{Ma.delete(e),r.forEach(a=>a())},{once:!0})}return n.add(t),!1}var xl=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},Gr=new Map;function Wo(e){let t=Gr.get(e);return t||(Gr.size>200&&Gr.clear(),t=new Image,xl(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,Gr.set(e,t)),t}function zo(e,t,n,r,a,o,s){let i=s.objectFit,c=a.w,u=a.h;if(i!=="fill"){let b=Math.min(a.w/n,a.h/r),T=i==="cover"?Math.max(a.w/n,a.h/r):i==="none"?1:i==="scale-down"?Math.min(1,b):b;c=n*T,u=r*T}let[f,h]=Ra(s.objectPosition,a.w-c,a.h-u),v=o>0||c>a.w+.5||u>a.h+.5;v&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o),e.clip()),e.drawImage(t,a.x+f,a.y+h,c,u),v&&e.restore()}var Do=new WeakMap,_o=!1;function yl(e,t,n,r,a,o){if(_o)return;let s=`${n}|${o}|${Math.round(r.w)}x${Math.round(r.h)}`,i=Do.get(t);if(!i||i.key!==s){let c=t.cloneNode(!0),u=[t,...t.querySelectorAll("*")],f=[c,...c.querySelectorAll("*")];u.forEach((v,b)=>{let T=getComputedStyle(v),C=f[b];C.removeAttribute("class"),C.style.fill=T.fill,C.style.stroke=T.stroke,C.style.animation="none"}),c.setAttribute("xmlns","http://www.w3.org/2000/svg"),c.setAttribute("width",String(r.w)),c.setAttribute("height",String(r.h)),c.style.color=n;let h=new Image;h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(c))}`,i={key:s,image:h},Do.set(t,i)}Ta(i.image,a)&&(sr(i.image)?e.drawImage(i.image,r.x,r.y,r.w,r.h):_o=!0)}function Io(e,t){let n=[];for(let r of e){let a=Vn(r," "),o=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)o.unshift(a.pop());if(!a.length)continue;let s=a.join(" ").replace(/currentcolor/gi,t);o.length||n.push({color:s,at:null,px:!1});for(let i of o)n.push({color:s,at:parseFloat(i),px:i.endsWith("px")})}return n.length>1?n:null}function kl(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let a=!!r[1],o=Vn(r[3],","),s=o[0]??"",i=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),c=i===""&&s!=="";if(r[2]==="linear"){let T=Math.PI,C="",G=c;if(/^to\s/.test(i)){let m=/top/.test(i)?"t":/bottom/.test(i)?"b":"",x=/left/.test(i)?"l":/right/.test(i)?"r":"";m&&x?C=m+x:T={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[m||x]??Math.PI,G=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){let m=parseFloat(i);T=i.endsWith("turn")?m*Math.PI*2:i.endsWith("grad")?m*Math.PI/200:i.endsWith("rad")?m:m*Math.PI/180,G=!0}let y=Io(G?o.slice(1):o,t);return y&&{kind:"linear",repeating:a,stops:y,angle:T,corner:C}}let u=c||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[f="",h="center"]=u?i.split(/\s*\bat\s+/):[],v=f.match(/-?[\d.]+(px|%)/g)??[],b=Io(u?o.slice(1):o,t);return b&&{kind:"radial",repeating:a,stops:b,circle:/circle/.test(f)||v.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:v,at:h}}var $r=new Map;function Sl(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=$r.get(n);return r||($r.size>300&&$r.clear(),r=Vn(t,",").map(a=>kl(a,e.color)),$r.set(n,r)),r}function Oo(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Go(e,t,n,r=1){let a=e.map(f=>f.at===null?null:f.px?f.at/Math.max(t,1e-6):f.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let f=1;f<a.length;f++){if(a[f]===null){let h=f;for(;a[h]===null;)h++;let v=a[f-1],b=Math.max(a[h],v);for(let T=f;T<h;T++)a[T]=v+(b-v)*(T-f+1)/(h-f+1)}a[f]=Math.max(a[f],a[f-1])}let o=[];e.forEach((f,h)=>{let v=a[h],b=e[h-1],T=e[h+1],C=!wr(f.color),G=C&&!!b&&wr(b.color),y=C&&!!T&&wr(T.color);G&&o.push([v,Oo(b.color)]),y&&o.push([v,Oo(T.color)]),!G&&!y&&o.push([v,f.color])});let s=o[0][0],i=o[o.length-1][0],c=i-s;if(n&&c>1e-4){let f=Math.floor(-s/c),h=Math.ceil((r-s)/c)-f;if(h>200)return null;let v=o;o=[];for(let b=f;b<f+h;b++)for(let[T,C]of v)o.push([T+b*c,C]);s+=f*c,i=s+h*c}let u=Math.max(i-s,.02/Math.max(t,1e-6));return{from:s,to:s+u,stops:o.map(([f,h])=>[Math.min(1,Math.max(0,(f-s)/u)),h])}}function Ml(e,t,n,r){if(t.kind==="linear"){let T=t.angle;if(t.corner){let W=Math.atan2(r,n);T={tr:W,br:Math.PI-W,bl:Math.PI+W,tl:-W}[t.corner]??W}let C=Math.sin(T),G=Math.cos(T),y=Math.abs(n*C)+Math.abs(r*G),m=Go(t.stops,y,t.repeating);if(!m)return;let x=W=>n/2+C*y*(W-.5),M=W=>r/2-G*y*(W-.5),g=e.createLinearGradient(x(m.from),M(m.from),x(m.to),M(m.to));for(let[W,J]of m.stops)g.addColorStop(W,J);e.fillStyle=g,e.fillRect(0,0,n,r);return}let[a,o]=Ra(t.at,n,r),s=[Math.abs(a),Math.abs(n-a)],i=[Math.abs(o),Math.abs(r-o)],c=t.extent.startsWith("closest")?Math.min:Math.max,u=c(...s),f=c(...i);if(t.size.length?(u=vr(t.size[0],n),f=t.size[1]?vr(t.size[1],r):u):t.circle?u=f=t.extent.endsWith("corner")?Math.hypot(u,f):c(u,f):t.extent.endsWith("corner")&&(u*=Math.SQRT2,f*=Math.SQRT2),u<.01||f<.01)return;let h=Go(t.stops,u,t.repeating,Math.hypot(Math.max(...s)/u,Math.max(...i)/f));if(!h)return;let v=Math.max(0,u*h.from),b=e.createRadialGradient(0,0,v,0,0,Math.max(u*h.to,v+.001));for(let[T,C]of h.stops)b.addColorStop(T,C);e.save(),e.translate(a,o),e.scale(1,f/u),e.fillStyle=b,e.fillRect(-a,-o*u/f,n,r*u/f),e.restore()}function El(e,t,n,r,a){let o=Sl(t),s=Vn(t.backgroundSize,","),i=Vn(t.backgroundPosition,","),c=Vn(t.backgroundRepeat,",");for(let u=o.length-1;u>=0;u--){let f=o[u];if(!f)continue;let h=null,v=n.w,b=n.h;if(f.kind==="url"){if(h=Wo(f.src),!Ta(h,a)||!sr(h))continue;v=h.naturalWidth,b=h.naturalHeight}let T=s[u%s.length]??"auto";if(T==="cover"||T==="contain"){let j=(T==="cover"?Math.max:Math.min)(n.w/v,n.h/b);v*=j,b*=j}else{let[j="auto",N="auto"]=Vn(T," "),ae=v/b;j!=="auto"&&(v=vr(j,n.w)),N!=="auto"&&(b=vr(N,n.h)),h&&j!=="auto"&&N==="auto"&&(b=v/ae),h&&j==="auto"&&N!=="auto"&&(v=b*ae)}if(!(v>=.5&&b>=.5))continue;let[C,G]=Ra(i[u%i.length]??"0% 0%",n.w-v,n.h-b),y=c[u%c.length]??"repeat",[m,x=m]=y.split(" "),M=y!=="repeat-y"&&m!=="no-repeat",g=y!=="repeat-x"&&x!=="no-repeat",W=n.x+C,J=n.y+G,Z=M?Math.floor((r.x-W)/v):0,ie=M?Math.floor((r.x+r.w-W-.01)/v):0,Q=g?Math.floor((r.y-J)/b):0,ye=g?Math.floor((r.y+r.h-J-.01)/b):0;if(!((ie-Z+1)*(ye-Q+1)>400))try{for(let j=Q;j<=ye;j++)for(let N=Z;N<=ie;N++)e.save(),e.translate(W+N*v,J+j*b),h?e.drawImage(h,0,0,v,b):Ml(e,f,v,b),e.restore()}catch{e.restore()}}}function Rl(e,t,n,r,a,o,s,i){let c=t.textContent??"",u=c.replace(/\s+/g," ").trim();if(!u)return;i.selectNodeContents(t);let f=[...i.getClientRects()].filter(x=>x.width>.5);if(!f.some(s))return;let h=n.textTransform;h==="uppercase"?u=u.toLocaleUpperCase(o):h==="lowercase"?u=u.toLocaleLowerCase(o):h==="capitalize"&&(u=u.replace(/(^|\s)(\S)/g,(x,M,g)=>M+g.toUpperCase()));let v=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=v?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let b=e.measureText("Hg\u0130\u015F"),T=b.fontBoundingBoxAscent,C=b.fontBoundingBoxDescent,G=e.measureText(" ").width,y=u.split(" "),m=0;f.forEach((x,M)=>{let g="";if(M===f.length-1)g=y.slice(m).join(" ");else for(;m<y.length;){let Z=g?`${g} ${y[m]}`:y[m];if(g&&e.measureText(Z).width>x.width+1)break;g=Z,m++}if(!g||!s(x))return;let W=M===0&&!v&&/^\s/.test(c)&&x.width-e.measureText(g).width>G*.5?G:0,J=x.top-a+(x.height-(T+C))/2+T;e.fillText(g,x.left-r+W,J)})}var Un;function Tl(e,t,n,r){let a=e.getTransform(),o=a.a,s=a.d,i=Math.max(0,Math.floor(t.x*o+a.e)),c=Math.max(0,Math.floor(t.y*s+a.f)),u=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o+a.e))-i,f=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s+a.f))-c;if(u<1||f<1)return;let h=Math.ceil(r*o*3);Un??=document.createElement("canvas"),Un.width=u+2*h,Un.height=f+2*h;let v=Un.getContext("2d");v&&(v.imageSmoothingEnabled=!1,v.drawImage(e.canvas,i,c,u,f,h,h,u,f),v.drawImage(Un,h,h,1,f,0,h,h,f),v.drawImage(Un,h+u-1,h,1,f,h+u,h,h,f),v.drawImage(Un,0,h,u+2*h,1,0,0,u+2*h,h),v.drawImage(Un,0,h+f-1,u+2*h,1,0,h+f,u+2*h,h),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(i,c,u,f),e.filter=`blur(${r*o}px)`,e.drawImage(Un,i-h,c-h),e.restore())}function Cl(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function Al(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let C=new Path2D;return C.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),C}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[a,o=""]=r[1].split(/\s+round\s+/),s=(C,G)=>C.endsWith("%")?parseFloat(C)/100*G:parseFloat(C)||0,i=a.trim().split(/\s+/),c=s(i[0],t.h),u=s(i[1]??i[0],t.w),f=s(i[2]??i[0],t.h),h=s(i[3]??i[1]??i[0],t.w),v=Math.max(0,t.w-h-u),b=Math.max(0,t.h-c-f),T=new Path2D;return T.roundRect(t.x+h,t.y+c,v,b,Math.min(o?s(o.trim().split(/\s+/)[0],Math.min(v,b)):0,v/2,b/2)),T}var $o=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Ea;function Ll(e){if(Ea?.of===e)return Ea.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Ea={of:e,is:t},t}function _n(e,t,n){let{origin:r,region:a,pinnedIn:o,skip:s,onStale:i,cacheKey:c=document.documentElement.className,found:u}=n,f=r.left,h=r.top,v=[],b=m=>!a||m.right>a.left&&m.left<a.right&&m.bottom>a.top&&m.top<a.bottom,T=Ll(document.documentElement.lang),C=document.createRange(),G=(m,x,M=!1,g=getComputedStyle(m),W)=>{if(s?.(m)||g.display==="none"||g.visibility==="hidden")return;let J=x*Number(g.opacity);if(J<.01)return;if(!M&&m!==t&&(g.position==="fixed"||g.position==="sticky")){v.push({element:m,opacity:x}),u?.pinned.push(m);return}let Z=()=>{let j=/flex|grid/.test(g.display),N=[];for(let ae of m.childNodes){if(!(ae instanceof Element)){N.push({node:ae,childStyle:null,layer:1,z:0});continue}let ee=getComputedStyle(ae),P;if(ee.position!=="fixed"&&ee.position!=="sticky"&&ee.display!=="contents"&&(P=ae.getBoundingClientRect(),$o(P)||!b(P)))continue;let[B,V]=Cl(ee,j);N.push({node:ae,childStyle:ee,layer:B,z:V,rect:P})}N.sort((ae,ee)=>ae.layer-ee.layer||ae.z-ee.z);for(let{node:ae,childStyle:ee,rect:P}of N)ee?G(ae,J,!1,ee,P):ae.nodeType===Node.TEXT_NODE&&(e.globalAlpha=J,Rl(e,ae,g,f,h,T,b,C))};if(g.display==="contents"){Z();return}let ie=W??m.getBoundingClientRect();if($o(ie)||!b(ie))return;if(u){if(M)u.touched=!0;else if(!u.loose){let j=m.style;u.loose=g.animationName!=="none"||g.backgroundImage!=="none"&&g.backgroundAttachment.includes("fixed")||!!j&&!!(j.transform||j.translate||j.rotate||j.scale)}}let Q={x:ie.left-f,y:ie.top-h,w:ie.width,h:ie.height},ye=Al(g.clipPath,Q);ye&&(e.save(),e.clip(ye));try{y(m,g,ie,Q,J,Z)}finally{ye&&e.restore()}},y=(m,x,M,g,W,J)=>{let Z=Math.min(parseFloat(x.borderTopLeftRadius)||0,M.width/2,M.height/2),ie=/blur\(([\d.]+)px\)/.exec(x.backdropFilter);ie&&Tl(e,g,Z,Number(ie[1])),e.globalAlpha=W;let Q=x.backgroundClip!=="text";if(Q&&wr(x.backgroundColor)&&(e.beginPath(),e.roundRect(g.x,g.y,g.w,g.h,Z),e.fillStyle=x.backgroundColor,e.fill()),Q&&x.backgroundImage!=="none"){let N={...g};a&&(N.x=Math.max(g.x,a.left-f),N.y=Math.max(g.y,a.top-h),N.w=Math.min(g.x+g.w,a.right-f)-N.x,N.h=Math.min(g.y+g.h,a.bottom-h)-N.y);let ae=x.backgroundAttachment.includes("fixed")?{x:-f,y:-h,w:innerWidth,h:innerHeight}:g;e.save(),e.beginPath(),e.roundRect(g.x,g.y,g.w,g.h,Z),e.clip(),El(e,x,ae,N,i),e.restore()}let ye=parseFloat(x.borderTopWidth)||0;if(ye>0&&x.borderTopStyle!=="none"&&wr(x.borderTopColor)&&(e.beginPath(),e.roundRect(g.x+ye/2,g.y+ye/2,g.w-ye,g.h-ye,Math.max(0,Z-ye/2)),e.lineWidth=ye,e.strokeStyle=x.borderTopColor,e.setLineDash(x.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),m instanceof SVGSVGElement){yl(e,m,x.color,g,i,c);return}if(m instanceof HTMLCanvasElement){m.width&&m.height&&sr(m)&&e.drawImage(m,g.x,g.y,g.w,g.h);return}if(m instanceof HTMLImageElement){let N=m.currentSrc||m.src;if(!N)return;let ae=m.complete&&m.naturalWidth&&sr(m,N)?m:Wo(N);Ta(ae,i)&&sr(ae,N)&&zo(e,ae,ae.naturalWidth,ae.naturalHeight,g,Z,x);return}if(m instanceof HTMLVideoElement){m.readyState>=2&&m.videoWidth&&sr(m,m.currentSrc)&&zo(e,m,m.videoWidth,m.videoHeight,g,Z,x);return}let j=m!==t&&x.overflow!=="visible"&&m!==document.body&&m!==document.documentElement;j&&(e.save(),e.beginPath(),e.roundRect(g.x,g.y,g.w,g.h,Z),e.clip()),J(),j&&e.restore()};G(t,1);for(let m=0;m<v.length;m++){if(o){let x=v[m].element.getBoundingClientRect();if(!(x.right>o.left&&x.left<o.right&&x.bottom>o.top&&x.top<o.bottom))continue}G(v[m].element,v[m].opacity,!0)}e.globalAlpha=1}function Wr(e,t,n,r,a){_n(e,t,{...a,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}function Lt(e,t,{omega:n,zeta:r},a){let o=e.x-t;if(r>.9995){let c=e.v+n*o,u=Math.exp(-n*a);e.x=t+(o+c*a)*u,e.v=(e.v-n*c*a)*u}else{let c=n*Math.sqrt(1-r*r),u=(e.v+r*n*o)/c,f=Math.exp(-r*n*a),h=Math.cos(c*a),v=Math.sin(c*a),b=(o*h+u*v)*f;e.x=t+b,e.v=f*c*(u*h-o*v)-r*n*b}let s=Math.max(1,Math.abs(t)),i=Math.abs(e.x-t)<5e-4*s&&Math.abs(e.v)<.005*s;return i&&(e.x=t,e.v=0),!i}var xr={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},nt={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Aa={...xr,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Pl={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Uo={...xr,stack:3.5,hold:.5},$d={...Aa,stack:Uo.stack,hold:Uo.hold},ln={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},en={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},gt={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},In={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function La(e){return In.on?Math.min(Math.max(In.reach*e,In.reachMin),Math.max(In.reachMin,In.reachMax)):0}var Ln={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Ca=new WeakSet;var qo=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Ho(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var it=(e,t,n)=>e+(t-e)*n,U=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Mn=(e,t,n)=>{let r=U((n-e)/(t-e));return r*r*(3-2*r)},Hn=(e,t,n)=>[it(e[0],t[0],n),it(e[1],t[1],n),it(e[2],t[2],n)],Vo=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Fl=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function Kn(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(Fl(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var ir=120,Xo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Nl=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Bl=`#version 300 es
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
`;function zl(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(l,d)=>{let R=t.createShader(l);return R?(t.shaderSource(R,d),t.compileShader(R),R):null},r=n(t.VERTEX_SHADER,Nl),a=n(t.FRAGMENT_SHADER,Bl),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){for(let l of[r,a])t.getShaderParameter(l,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(l));return null}t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i=()=>{let l=document.createElement("canvas");return{canvas:l,ctx:l.getContext("2d")}},c=l=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,l?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},u=l=>{let d=t.createTexture();return t.bindTexture(t.TEXTURE_2D,d),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),c(l),l&&t.generateMipmap(t.TEXTURE_2D),d},f=i(),h=(l,d,R,k)=>{let p=d.width,S=d.height;if(!l.tex||l.w!==p||l.h!==S?(l.tex&&t.deleteTexture(l.tex),l.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,l.tex),c(R),t.texStorage2D(t.TEXTURE_2D,R?Math.floor(Math.log2(Math.max(p,S)))+1:1,t.RGBA8,p,S),l.w=p,l.h=S,k=null):t.bindTexture(t.TEXTURE_2D,l.tex),k&&f.ctx){let A=Math.min(p,Math.max(f.canvas.width,k.w)),$=Math.min(S,Math.max(f.canvas.height,k.h));(f.canvas.width!==A||f.canvas.height!==$)&&(f.canvas.width=A,f.canvas.height=$),k={x:Math.min(k.x,p-A),y:Math.min(k.y,S-$),w:A,h:$};let O=f.ctx;O.globalCompositeOperation="copy",O.imageSmoothingEnabled=!1,O.drawImage(d,k.x,k.y,k.w,k.h,0,0,k.w,k.h),t.texSubImage2D(t.TEXTURE_2D,0,k.x,S-k.y-k.h,t.RGBA,t.UNSIGNED_BYTE,f.canvas)}else k=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,d);return R&&t.generateMipmap(t.TEXTURE_2D),k??null},v=i(),b=i();if(!v.ctx||!b.ctx)return null;let T=12,C=new Map,G=0,y=(l,d)=>{let R=i();return R.canvas.width=l,R.canvas.height=d,R},m=(l,d,R,k)=>{let p=`${l}x${d}|${R}x${k}`,S=C.get(p);if(!S){if(C.size>=T){let A="",$=1/0;for(let[K,L]of C)L.used<$&&([A,$]=[K,L.used]);let O=C.get(A);for(let K of O?[O.back,O.front]:[])K&&(K.canvas.width=K.canvas.height=0);C.delete(A)}C.set(p,S={back:y(l,d),front:null,used:0})}return R&&!S.front&&(S.front=y(R,k)),S.used=++G,S},x={most:2},M=(l,d)=>{let R=l.refraction;if(!R||l.blob?.material||U(R.blurMix??1)<1)return 0;let k=Math.max(0,R.blur??0)*Math.min(1,Math.max(.05,l.tune?.frostEdge??1))*d;return k>0?U(Math.floor(Math.log2(k*.8)-.5),0,x.most):0},g=new Map,W=i();if(!W.ctx)return null;let J=[],Z=new Map,ie=.5,Q=400,ye=2e3,j=!1,N=!1,ae={back:u(!0),front:u(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ae.front),t.activeTexture(t.TEXTURE0);let ee=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(o,"uBack"),0),t.uniform1i(t.getUniformLocation(o,"uFront"),1),t.uniform1i(t.getUniformLocation(o,"uAround"),2);let P={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(o,"uFrostPic"),3);let B=t.getUniformLocation(o,"uFrostPass"),V=0,q={tex:null,fbo:null,w:0,h:0,broken:!1},Re=(l,d)=>{if(q.broken)return!1;if(q.tex&&q.w>=l&&q.h>=d)return!0;let R=Math.max(q.w,l),k=Math.max(q.h,d);return q.tex&&t.deleteTexture(q.tex),q.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,q.tex),c(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,R,k),q.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,q.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,q.tex,0),q.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),q.w=R,q.h=k,!q.broken},ve=new Map,z=l=>(ve.has(l)||ve.set(l,t.getUniformLocation(o,l)),ve.get(l)??null),X=[],me=[],xe=[],E=(l,d,R,k,p)=>{me.push(l),xe.push(R===void 0?1:k===void 0?2:p===void 0?3:4),X.push(d,R??0,k??0,p??0)},ke=new Map,Te=()=>{for(let l=0;l<me.length;l++){let d=l*4,R=X[d],k=X[d+1],p=X[d+2],S=X[d+3],A=ke.get(me[l]);if(A&&A[0]===R&&A[1]===k&&A[2]===p&&A[3]===S)continue;A?[A[0],A[1],A[2],A[3]]=[R,k,p,S]:ke.set(me[l],A=[R,k,p,S]);let $=z(me[l]);xe[l]===1?t.uniform1f($,R):xe[l]===2?t.uniform2f($,R,k):xe[l]===3?t.uniform3f($,R,k,p):t.uniform4f($,R,k,p,S)}},Me=new WeakMap,Je=new Set,Ce=window.matchMedia("(prefers-reduced-motion: reduce)"),rt=!1,ft=document.createElement("canvas");ft.width=ft.height=1;let _=ft.getContext("2d",{willReadFrequently:!0}),Wt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,I=new Map,te=l=>{if(!_)return[1,1,1,1];let d=Wt.test(l)&&!/currentcolor/i.test(l),R=d?I.get(l):void 0;if(R)return[R[0],R[1],R[2],R[3]];let k=document.createElement("span");k.style.color=l,document.body.appendChild(k);let p=getComputedStyle(k).color;k.remove(),_.clearRect(0,0,1,1),_.fillStyle=p,_.fillRect(0,0,1,1);let[S,A,$,O]=_.getImageData(0,0,1,1).data;return d&&(I.size>400&&I.clear(),I.set(l,[S/255,A/255,$/255,O/255])),[S/255,A/255,$/255,O/255]},Ae={x:0,y:0,active:!1,moved:!1,mix:0},Be={x:0,y:0,over:null,id:-1},We=new Map,Xe=!1,yt=l=>l.canvas.parentElement,Ut=l=>!!l.blob&&Math.abs(Be.x-(l.sx-l.bodyX+l.blob.x))<=l.blob.hx&&Math.abs(Be.y-(l.sy+l.blob.y))<=l.blob.hy,je=(l,d)=>{if((Math.abs(Be.x-d.sx)>d.hx||Math.abs(Be.y-d.sy)>d.hy)&&!Ut(d))return!1;if(d.free)return!0;let R=yt(l);return!!R&&Be.over instanceof Node&&R.contains(Be.over)&&!R.matches(':disabled, [data-disabled], [aria-disabled="true"]')},De=l=>{let d=yt(l);for(let[R,k]of We){let p=yt(R);if(R!==l&&!k.free&&R.visible&&d&&p&&p!==d&&d.contains(p)&&je(R,k))return!1}return!0},ht=(l,d,R)=>{let k=We.get(l);if(!k)return!1;let p=k.press||k.key,S=ln.on&&p?ln.press:0;if(R){let A=k.glow.x!==S;return k.glow.x=S,k.glow.v=0,A}return Lt(k.glow,S,p?{omega:2*Math.PI/Math.max(ln.rise,.01),zeta:U(1-ln.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(ln.fade,.01),zeta:1},d)},Ze=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ct=new Map,Nt=(l,d=!1)=>{if(d)return{...Nt(l),...Pl};if(l<=0)return xr;if(l>=1)return Aa;let R={...xr};for(let k of Object.keys(R))R[k]=it(xr[k],Aa[k],l);return R},Pt=(l,d,R,k,p,S=!1,A=!1)=>{let $=yt(l);if(!$)return null;let O=ct.get(l);O||ct.set(l,O={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let K=$.getBoundingClientRect();O.glow.x<.08&&(O.spread.x=O.spread.v=0),O.x=d===void 0?0:U(d-(K.left+K.width/2),-K.width/2,K.width/2),O.y=R===void 0?0:U(R-(K.top+K.height/2),-K.height/2,K.height/2),O.choice=!!k,O.halo=S,O.brief=A,O.height=(k??p??$).offsetHeight,O.small=k?0:1-Mn(2,2.4,(p??$).offsetWidth/Math.max(O.height,1));let L=Nt(O.small,O.brief);return O.level=Math.min(Math.max(O.glow.x,0)+(k?L.select:1),L.stack),O.hold=L.hold,Ue(),O},Ee=(l,d,R)=>{let k=ct.get(l);if(!k)return!1;if(R){let K=k.glow.x!==0;return k.glow.x=k.glow.v=k.spread.x=k.spread.v=k.hold=0,K}let p=k.by!==-1||k.key||k.hold>0,S=k.hold>0;k.hold=Math.max(0,k.hold-d);let A=Nt(k.small,k.brief),$=Lt(k.glow,p?k.level:0,{omega:p?A.riseSpeed:A.fadeSpeed,zeta:1},d),O=Lt(k.spread,p||k.glow.x>.004?1:0,{omega:A.spreadSpeed,zeta:1},d);return S||$||O&&k.glow.x>.004},ut=l=>{let d=ct.get(l);if(!d||d.glow.x<=.004)return;let R=Nt(d.small,d.brief),k=Math.max(.5,l.grow??1),p=U(d.spread.x),S=d.choice?R.selectReach+R.selectSpread*p:R.reach+R.spread*p;return{x:d.x/k,y:d.y/k,r:d.height*S,amount:Math.max(0,d.glow.x)*R.amount,blob:1,halo:d.halo?{around:"body",amount:R.halo}:void 0}},kt=new Map,fn=l=>{let d=kt.get(l);return d||kt.set(l,d={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),d},Bt=(l,d)=>{let R=l.getBoundingClientRect();return{x:R.left+R.width/2-d.x.x,y:R.top+R.height/2-d.y.x}},xn=(l,d)=>{d.by=null,l.held=!1},hn=(l,d,R)=>{let k=kt.get(l);if(!k&&l.grow===void 0)return!1;let p=yt(l);if(!p)return!1;let S=k??fn(l);S.by&&(l.pull!==!0||!gt.on)&&xn(l,S);let A=1,$=1,O=!1;if(R)S.x.x=S.x.v=S.y.x=S.y.v=S.driftX=S.driftY=0;else if(S.by||S.x.x!==0||S.y.x!==0||S.x.v!==0||S.y.v!==0||S.driftX!==0||S.driftY!==0){let Ct=Math.max(p.offsetWidth,1),At=Math.max(p.offsetHeight,1),vt=Math.max(Ct,At),Rt=vt<=gt.smallUntil,$e=0,H=0,D=S.by;if(D){let le=Bt(p,S),Ie=Rt?D.nowX-D.x-(le.x-D.cx):D.nowX-U(D.nowX,le.x-Ct/2,le.x+Ct/2),pe=Rt?D.nowY-D.y-(le.y-D.cy):D.nowY-U(D.nowY,le.y-At/2,le.y+At/2),ze=Rt?gt.smallReach+gt.smallReachPerPx*vt:Math.min(gt.reachMax,gt.reach+gt.reachPerPx*vt);$e=Ho(Ie,ze,gt.resistance),H=Ho(pe,ze,gt.resistance),d>0&&(S.driftX+=((le.x-D.lastX)/d-S.driftX)*Math.min(1,d*gt.driftIn),S.driftY+=((le.y-D.lastY)/d-S.driftY)*Math.min(1,d*gt.driftIn)),D.lastX=le.x,D.lastY=le.y}else S.driftX=Math.abs(S.driftX)<1?0:S.driftX*Math.exp(-d*gt.driftOut),S.driftY=Math.abs(S.driftY)<1?0:S.driftY*Math.exp(-d*gt.driftOut);let re=D?{omega:2*Math.PI/(gt.follow+gt.followPerPx*D.size),zeta:1}:{omega:2*Math.PI/gt.release,zeta:1-gt.releaseBounce},be=Lt(S.x,$e,re,d),_e=Lt(S.y,H,re,d),He=Rt?gt.smallStretchMax:gt.stretchMax,oe=(le,Ie,pe)=>Math.min(He,gt.stretch*Math.abs(le.x)/Ie+gt.stretchPerSpeed*Math.abs(le.v)+gt.stretchPerDrift*Math.abs(pe)),Qe=oe(S.x,Ct,S.driftX),Le=oe(S.y,At,S.driftY);A=(1+Qe)/Math.sqrt(1+Le),$=(1+Le)/Math.sqrt(1+Qe),O=!!D||be||_e||S.driftX!==0||S.driftY!==0}let K=Math.abs(S.x.x)>.01||Math.abs(S.y.x)>.01,L=`${S.x.x.toFixed(3)}px`,we=`${S.y.x.toFixed(3)}px`,fe=K?S.own?`calc(${S.own[0]} + ${L}) calc(${S.own[1]??"0px"} + ${we})`:`${L} ${we}`:"",ne=l.grow??1,Ge=Math.abs(A-1)<1e-4&&Math.abs($-1)<1e-4,wt=Ge?ne===1?"":ne.toFixed(4):`${(ne*A).toFixed(5)} ${(ne*$).toFixed(5)}`;(fe!==S.moved||wt!==S.scaled)&&(O=!0),fe!==S.moved&&(p.style.translate=S.moved=fe),wt!==S.scaled&&(p.style.scale=S.scaled=wt);let de=l.pulled??(l.pulled={x:0,y:0,sx:1,sy:1});return de.x=K?S.x.x:0,de.y=K?S.y.x:0,de.sx=Ge?1:A,de.sy=Ge?1:$,O},F=l=>{let d=Ae.x-l.screenX,R=Ae.y-l.screenY,k=Math.hypot(d,R),p=l.cursorLight?Ae.mix:0;return{aim:p>0&&k>.5?Math.round(Math.atan2(R,d)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:p}},ge=(l,d)=>{let R=ln.on&&d.pointerLight!==!1?U(l.glow.x):0;if(R<=0)return null;let k=.2126*d.surface[0]+.7152*d.surface[1]+.0722*d.surface[2],p=l.onBlob&&l.blob?Math.max(l.blob.hx,l.blob.hy):Math.max(d.hx,d.hy),S=U(ln.size*2*p,ln.sizeMin,Math.max(ln.sizeMin,ln.sizeMax));return[l.x,l.y,S,R*U(it(ln.strengthDark,ln.strength,Mn(.25,.6,k)))]},se=4,Ne=Array.from({length:se},(l,d)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(R=>`${R}[${d}]`)),Fe=Array.from({length:se},(l,d)=>`uNearPair[${d}]`),qe=Ne[0].length*4+2,ce=l=>l.refraction?l.strength*Math.max(0,l.tune?.mirror??1)*U((1-l.refraction.frost)/.4):0,he=l=>{let d=l.reflection?U(l.reflection.height*nt.reach,nt.reachMin,Math.max(nt.reachMin,nt.reachMax)):0;return{deep:Math.max(.01,nt.depth)*Math.max(1,Math.min(l.hx,l.hy,d||1/0)),reach:ce(l)>0&&l.reflection?d:0,soft:Math.max(0,nt.soft)*d}},ue=new Map,at=new Set,St=!1,pn=(l,d)=>{let R=yt(l);if(!R||!d||d.width<2||d.height<2)return null;let k=d.scale&&d.scale>0?d.scale:1,p=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)),S=d.refraction?(d.band??0)*d.unit:0;return{v:l,m:d,host:R,g:k,sx:d.screenX,sy:d.screenY,x:d.screenX+d.bodyX*k,y:d.screenY,hx:Math.max(d.hx,.5*d.unit)*k,hy:Math.max(d.hy,.5*d.unit)*k,r:p*k,fr:Math.min(Math.max(p,S),Math.max(0,Math.min(d.hx,d.hy)-.5))*k,rest:ir*d.unit*k,du:d.unit*k}},Zt=(l,d,R,k,p)=>{let S=1/l.du,A=d.m,$=A.refraction,O=A.border?Math.max(0,A.borderWidth??1):0,K=A.border??A.color;p.push((d.x-l.sx)*S,(d.y-l.sy)*S,d.hx*S,d.hy*S),p.push(d.r*S,d.fr*S,Math.max(R*S,.001),Math.max(A.bevel,2)*d.du*S),p.push(A.color[0],A.color[1],A.color[2],$?U($.frost):0),p.push(K[0],K[1],K[2],O>0?U(A.borderAlpha??1):0),p.push(($?.refract??0)*d.du*S,$?1:0,O*d.g*S,F(A).aim),p.push(A.shadow*A.strength,A.shadowSoftness*d.du*S,A.shadowOffset*d.du*S,d.du*S);let L=he(A),we=ce(l.m);p.push(L.deep*d.g*S,L.reach*d.g*S,L.soft*d.g*S,we>0?ce(A)/we:0);let fe=A.glow??ut(d.v);fe?p.push((d.sx+fe.x*d.g-l.sx)*S,(d.sy+fe.y*d.g-l.sy)*S,fe.r*d.g*S,Math.max(0,fe.amount)):p.push(0,0,1,0);let ne=We.get(d.v),Ge=ne?ge(ne,A):null;Ge?p.push((d.sx+Ge[0]*d.g-l.sx)*S,(d.sy+Ge[1]*d.g-l.sy)*S,Ge[2]*d.g*S,Ge[3]):p.push(0,0,1,0),p.push(l.host.compareDocumentPosition(d.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,k)},Se=l=>{let d=[],R=new Set;for(let A of Je){if(A.button!==!0||!A.visible)continue;R.add(A);let $=l.get(A);$===void 0&&l.set(A,$=A.lens(!1));let O=pn(A,$);O&&d.push(O)}at=R;let k=new Set,p=new Set,S=new Set;for(let A of d){let $=[];for(let fe of d){if(fe===A||A.host.contains(fe.host)||fe.host.contains(A.host))continue;let ne=La(Math.min(A.rest,fe.rest));if(ne<=0)continue;let Ge=Math.max(Math.abs(fe.x-A.x)-A.hx-fe.hx,Math.abs(fe.y-A.y)-A.hy-fe.hy),wt=ne*(1-Mn(.5,1,Ge/ne));wt>.05&&$.push({b:fe,gap:Ge,k:wt,join:(1-Mn(ne/4,ne/2,Ge))*U(In.light)})}$.sort((fe,ne)=>fe.gap-ne.gap);let O=[],K=[];for(let{b:fe,k:ne,join:Ge}of $.slice(0,se))Zt(A,fe,ne,Ge,O),K.push(fe.host);let L=ue.get(A.v);((L?.length??0)!==O.length||O.some((fe,ne)=>fe!==L[ne]))&&k.add(A.v),O.length?(ue.set(A.v,O),S.add(A.v)):ue.delete(A.v);let we=A.v.near??[];(we.length!==K.length||K.some(fe=>!we.includes(fe)))&&(A.v.near=K.length?K:void 0,p.add(A.v))}for(let A of[...ue.keys()])S.has(A)||(ue.delete(A),k.add(A));return{changed:k,regrouped:p}},zt={grain:32,most:.85},bt=(l,d,R,k,p,S)=>{let A=d.refraction;if(!A?.part||S||(A.blur??0)>0||(A.radial??0)>0||A.bezel&&A.bezel.depth>0||A.magnify<=-1||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length||l.button===!0&&In.on&&ue.get(l)?.length)return null;let $=d.unit,O=A.magnify>=0?1:1/(1+A.magnify),K=Math.max(d.hx,$/2)+2,L=Math.max(d.hy,$/2)+2,we=Math.abs(A.refract)*(1+.35*Math.abs(A.dispersion))*$,fe=Math.max(A.blurCenter,A.blurEdge)+Math.log2(Math.max($*R/2.27,.001)),ne=2**(Math.ceil(Math.max(fe,0))+2)+4,Ge=(vt,Rt,$e)=>{let H=Math.max(0,Math.floor(U(vt*R,0,$e)-ne)),D=Math.min($e,Math.ceil(U(Rt*R,0,$e)+ne)),re=Math.min($e,Math.ceil((D-H)/zt.grain)*zt.grain);return[Math.max(0,Math.min(H,$e-re)),re]},[wt,de]=Ge(d.cx+Math.min(0,O*(d.bodyX-K))-we,d.cx+Math.max(0,O*(d.bodyX+K))+we,k),[Ct,At]=Ge(d.cy-O*L-we,d.cy+O*L+we,p);return de*At<zt.most*k*p?{x:wt,y:Ct,w:de,h:At}:null},pt=(l,d)=>!l||!!d&&l.x<=d.x&&l.y<=d.y&&l.x+l.w>=d.x+d.w&&l.y+l.h>=d.y+d.h,Ft={pad:3,most:.85},Mt=(l,d,R,k,p,S)=>{if(p||S||l.blob||l.droplet&&l.droplet.r>0||l.droplets?.length)return null;let A=l.unit,$=Math.max(l.hx/A,.5),O=Math.max(l.hy/A,.5),K=$,L=O,we=O;if(l.shadow*l.strength>0){let vt=l.shadowSoftness,Rt=l.shadowOffset;if(!(vt>0)||!Number.isFinite(Rt))return null;K=$+1.5*vt,L=O+Math.max(0,vt-Rt,1.5*vt-1.6*Rt),we=O+Math.max(0,vt+Rt,1.5*vt+1.6*Rt)}let fe=A*d,ne=(l.cx+l.bodyX)/A,Ge=l.cy/A,wt=Math.max(0,Math.floor((ne-K)*fe)-Ft.pad),de=Math.min(R,Math.ceil((ne+K)*fe)+Ft.pad),Ct=Math.max(0,Math.floor((Ge-L)*fe)-Ft.pad),At=Math.min(k,Math.ceil((Ge+we)*fe)+Ft.pad);return de>wt&&At>Ct&&(de-wt)*(At-Ct)<Ft.most*R*k?{x:wt,y:Ct,w:de-wt,h:At-Ct}:null},Dt=(l,d,R,k)=>{let p=k!==void 0?k:l.lens(d),S=Me.get(l);if(S||Me.set(l,S={sent:[],box:""}),!p||p.width<2||p.height<2){l.ctx.clearRect(0,0,l.canvas.width,l.canvas.height),S.sent.length=0;return}let A=`${p.left}|${p.top}|${p.width}|${p.height}`;if(A!==S.box){S.box=A;let Y=l.canvas.style;Y.left=`${p.left}px`,Y.top=`${p.top}px`,Y.width=`${p.width}px`,Y.height=`${p.height}px`}let $=Math.min(window.devicePixelRatio||1,2),O=Math.max(2,Math.round(p.width*$)),K=Math.max(2,Math.round(p.height*$));(l.canvas.width!==O||l.canvas.height!==K)&&(l.canvas.width=O,l.canvas.height=K,S.sent.length=0);let L=p.unit,we=p.refraction,fe=!0,ne,Ge,wt=!!we&&we.paint.length>1,de=M(p,$),Ct=we?.part?bt(l,p,$,O,K,de):null;if(we){ne=g.get(l),ne||g.set(l,ne={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let Y=performance.now(),dt=ne.w===O&&ne.h===K&&ne.skip===de,tt=pt(ne.held,Ct);if(fe=!R&&dt&&tt&&Y-ne.at<ee,!fe){let et=de?Math.max(2,Math.ceil(O/2**de)):O,wn=de?Math.max(2,Math.ceil(K/2**de)):K,It=m(et,wn,wt?O:0,wt?K:0);It.back.ctx.setTransform(1,0,0,1,0,0),It.back.ctx.clearRect(0,0,et,wn),de?It.back.ctx.setTransform(et/p.width,0,0,wn/p.height,0,0):It.back.ctx.setTransform($,0,0,$,0,0),wt&&It.front&&(It.front.ctx.setTransform(1,0,0,1,0,0),It.front.ctx.clearRect(0,0,O,K),It.front.ctx.setTransform($,0,0,$,0,0)),fe=we.paint(It.back.ctx,(It.front??b).ctx)===!1&&dt&&tt,fe||(Ge=It,ne.w=O,ne.h=K,ne.skip=de,ne.at=Y)}}X.length=me.length=xe.length=0;let At=we?U((1-we.frost)/.4):0,vt=p.strength*Math.max(0,p.tune?.mirror??1)*At,Rt=vt>.001?p.reflection:void 0;if(d&&p.reflection&&!Rt){let Y=Z.get(l);Y&&(Y.due=!0)}let $e;if(Rt){let Y=Z.get(l);Y||Z.set(l,Y={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let dt=Y,tt=U(Rt.height*nt.reach,nt.reachMin,Math.max(nt.reachMin,nt.reachMax)),et=Math.max(2,Math.ceil((p.width+2*tt)*ie)),wn=Math.max(2,Math.ceil((p.height+2*tt)*ie)),It=performance.now();if((d||Rt.live&&R||Y.w!==et||Y.h!==wn||Y.reach!==tt)&&(Y.due=!0),Y.due&&Y.w&&j&&!Rt.live&&It-Y.at<ye)Y.busy=!0;else if(Y.due&&Y.w&&It-Y.at<Q)Y.timer||(Y.timer=window.setTimeout(()=>{dt.timer=0,Z.get(l)===dt&&(l.repaint=!0,Ue())},Q-(It-Y.at)));else if(Y.due){Y.due=!1,(W.canvas.width!==et||W.canvas.height!==wn)&&(W.canvas.width=et,W.canvas.height=wn);let sn=W.ctx;sn.setTransform(1,0,0,1,0,0),sn.clearRect(0,0,et,wn),sn.setTransform(ie,0,0,ie,tt*ie,tt*ie),Rt.paint(sn,tt),$e=Y,Y.w=et,Y.h=wn,Y.at=It,Y.left=p.left,Y.top=p.top,Y.reach=tt,J.push(Y),fe=!1}E("uAroundBox",(Y.left-p.left-Y.reach)/L,(Y.top-p.top-Y.reach)/L,Y.w/ie/L,Y.h/ie/L),E("uAroundScale",ie*L),E("uReach",tt/L)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",we?1:0),E("uRefract",we?.refract??0),E("uMag",we?.magnify??0),E("uDisp",we?.dispersion??0),E("uBlurCenter",we?.blurCenter??0),E("uBlurEdge",we?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(L*$/2.27,.001))),E("uFrost",we?.frost??0),E("uBackSkip",de),E("uFrostBlur",Math.max(0,we?.blur??0)/L),E("uFrostMix",U(we?.blurMix??1));let H=Math.max(0,we?.radial??0);E("uRadial",H*window.innerWidth/L,H*window.innerHeight/L);let D=we?.bezel&&we.bezel.depth>0?we.bezel:void 0;E("uBezel",D?D.depth/L:0,D?D.bend/L:0,D?U(D.zoom??1,.25,8):1,D?Math.max(0,D.split??0):0),E("uBezelShine",D?U(D.shine??0):0),E("uCssPx",1/L),E("uSize",O,K),E("uUnit",L*$),E("uDevicePx",1/(L*$)),E("uCenter",p.cx/L,p.cy/L),E("uHalf",Math.max(p.hx/L,.5),Math.max(p.hy/L,.5));let re=Math.max(0,Math.min(p.radius,p.hx-.5,p.hy-.5)/L);E("uRadius",re);let be=we?D?D.depth/L:p.band??0:0;E("uBand",be);let _e=Y=>Math.min(Math.max(Y,be),Math.max(0,(Math.min(p.hx,p.hy)-.5)/L));E("uFieldRadius",_e(re));let[He,oe,Qe,Le]=p.corners?p.corners.map(Y=>Math.max(0,Math.min(Y,p.hx-.5,p.hy-.5)/L)):[re,re,re,re];E("uCorners",He,oe,Qe,Le),E("uFieldCorners",_e(He),_e(oe),_e(Qe),_e(Le)),E("uBodyX",p.bodyX/L),E("uDrop",(p.droplet?.x??0)/L,(p.droplet?.r??0)/L,(p.droplet?.k??0)/L);let le=p.droplets,Ie=le?Math.min(Xo.length,le.length):0;E("uDropCount",Ie);for(let Y=0;Y<Ie;Y++)E(Xo[Y],le[Y].x/L,le[Y].y/L,le[Y].r/L,le[Y].k/L);let pe=p.blob;E("uBlob",(pe?.x??0)/L,(pe?.y??0)/L,(pe?.hx??0)/L,(pe?.hy??0)/L),E("uBlobShape",(pe?.r??0)/L,(pe?.k??0)/L),E("uBlobNeck",(pe?.neck?.x??0)/L,(pe?.neck?.w??0)/L),E("uBlobFade",pe?.fade?.amount??0,pe?.fade?.reach??.5);let ze=pe?.material;E("uBlobMat",U(ze?.frost??0),Math.max(0,ze?.blur??0)/L,Math.max(.05,ze?.bendCurve??1.6),.35*Math.max(.05,ze?.bendDepth??1)),E("uBlobLine",Math.max(0,ze?.borderWidth??0)/L,U(ze?.borderAlpha??0),ze?1:0,U(ze?.borderShade??1));let Ke=ze?.color??p.color;E("uBlobLook",Ke[0],Ke[1],Ke[2],Math.max(0,ze?.saturation??p.tune?.saturation??1)),E("uBevel",Math.max(p.bevel,2));let Oe=p.tune??{};E("uRim",.55*p.strength*(Oe.rim??1)),E("uCaustic",.08*p.strength*(Oe.caustic??1)),E("uInner",.1*p.strength*(Oe.inner??1)),E("uTopRefl",.3*p.strength*(Oe.reflection??1)),E("uTopBase",.02*p.strength*(Oe.reflection??1)),E("uRimWidth",Math.max(.05,Oe.rimWidth??1)),E("uFresnel",.02*(Oe.fresnel??1));let Ve=p.reflection?U(p.reflection.height*nt.reach,nt.reachMin,Math.max(nt.reachMin,nt.reachMax)):0,an=Math.max(.01,nt.depth)*Math.max(1,Math.min(p.hx,p.hy,Ve||1/0))/L;E("uMirror",U(nt.line)*vt,nt.band*vt,an,U(nt.dim)),E("uSoft",Math.max(0,nt.soft)*Ve/L);let on=Math.max(nt.near+nt.mid+nt.far,.001);E("uSeen",nt.near/on,nt.mid/on,nt.far/on,Math.max(0,nt.gain)),E("uBounce",Math.max(0,nt.bounce),U(nt.tint)*At),E("uFall",Math.max(.05,nt.fall)),E("uUnder",Math.max(0,nt.under),Math.max(nt.under+.001,nt.underFull)),E("uBendCurve",Math.max(.05,Oe.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,Oe.bendDepth??1)),E("uSaturation",Math.max(0,Oe.saturation??1)),E("uFrostEdge",Math.max(.05,Oe.frostEdge??1)),E("uShadow",p.shadow*p.strength),E("uShadowSoft",p.shadowSoftness),E("uShadowOffset",p.shadowOffset),E("uShadowFlush",p.shadowFlush?1:0),E("uSurface",...p.surface),E("uColor",...p.color),E("uEdgeClear",p.edgeClear),E("uBorder",...p.border??p.color);let mn=p.outline&&p.outline.alpha>0?Math.max(0,p.outline.width):0;E("uBorderWidth",p.border?(Math.max(0,p.borderWidth??1)+mn)/L:0),E("uOutline",...p.outline?.color??p.color,mn?U(p.outline.alpha):0),E("uOutlineWidth",mn/L),E("uBorderAlpha",U(p.borderAlpha??1));let{aim:Tn,mix:zn}=F(p);E("uLightDir",Math.cos(Tn),Math.sin(Tn)),E("uLightMix",zn);let Xt=p.glow??ut(l);E("uGlow",(Xt?.x??0)/L,(Xt?.y??0)/L,(Xt?.r??0)/L,Math.max(0,Xt?.amount??0)),E("uGlowHalo",Xt?.halo?Xt.halo.around==="blob"&&pe?2:1:0,U(Xt?.halo?.amount??0)),E("uGlowBlob",U(Xt?.blob??1));let Ye=We.get(l),gn=p.lightOf&&p.lightOf!==l?We.get(p.lightOf):void 0;if(gn)Ye={...gn,x:gn.x+gn.sx-gn.bodyX-p.screenX,y:gn.y+gn.sy-p.screenY};else if(ln.on&&p.pointerLight!==!1){if(!Ye){let dt=yt(l);Ye={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!dt&&getComputedStyle(dt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},We.set(l,Ye)}Ye.sx=p.screenX+p.bodyX,Ye.sy=p.screenY,Ye.hx=p.hx,Ye.hy=p.hy,Ye.bodyX=p.bodyX,Ye.blob=pe?{x:pe.x,y:pe.y,hx:pe.hx,hy:pe.hy}:null;let Y=Ye.press||Be.id!==-1&&je(l,Ye)&&De(l);Y!==Ye.press&&(Xe=!0,Y&&(Ye.x=Be.x-p.screenX,Ye.y=Be.y-p.screenY,Ye.onBlob=Ut(Ye)&&(Math.abs(Be.x-Ye.sx)>Ye.hx||Math.abs(Be.y-Ye.sy)>Ye.hy))),Ye.press=Y}let bn=Ye?ge(Ye,p):null;bn?E("uLight",bn[0]/L,bn[1]/L,bn[2]/L,bn[3]):E("uLight",0,0,1,0);let kn=l.button===!0&&In.on?ue.get(l):void 0,Qt=kn?Math.min(se,kn.length/qe):0;E("uNearCount",Qt),Qt&&E("uNearFade",Math.max(.01,In.lightFade));for(let Y=0;Y<Qt;Y++){let dt=Ne[Y];for(let tt=0;tt<dt.length;tt++){let et=Y*qe+tt*4;E(dt[tt],kn[et],kn[et+1],kn[et+2],kn[et+3])}E(Fe[Y],kn[Y*qe+qe-2],kn[Y*qe+qe-1])}if(fe&&S.sent.length===X.length&&X.every((Y,dt)=>Y===S.sent[dt]))return;S.sent=X.slice(),(e.width<O||e.height<K)&&(e.width=Math.max(e.width,O),e.height=Math.max(e.height,K)),t.viewport(0,0,O,K),t.activeTexture(t.TEXTURE0),ne&&Ge?ne.held=h(ne.back,Ge.back.canvas,!0,Ct):t.bindTexture(t.TEXTURE_2D,ne?.back.tex??ae.back),t.activeTexture(t.TEXTURE1),ne&&Ge?.front&&wt?h(ne.front,Ge.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,wt&&ne?.front.tex||ae.front),t.activeTexture(t.TEXTURE2),$e?h($e.pic,W.canvas,!0):t.bindTexture(t.TEXTURE_2D,Rt&&Z.get(l)?.pic.tex||ae.back),Te();let _t=we&&!pe?.material?Math.max(0,we.blur??0)*Math.min(1,Math.max(.05,Oe.frostEdge??1))*$:0,Tt=_t>=P.sigma&&4*p.hx*p.hy*$*$>=P.area?Math.min(P.most,Math.floor(_t/P.texel)):0,ot=Tt>=2?Math.ceil(O/Tt)+1:0,Sn=Tt>=2?Math.ceil(K/Tt)+1:0;if(Tt>=2&&Re(ot,Sn)){let Y=1/(Tt*q.w),dt=1/(Tt*q.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ae.front),t.bindFramebuffer(t.FRAMEBUFFER,q.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,ot,Sn),t.uniform4f(B,1,Tt,Y,dt),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,O,K),t.bindTexture(t.TEXTURE_2D,q.tex),t.uniform4f(B,2,Tt,Y,dt),V=2}else V&&(t.uniform4f(B,0,1,0,0),V=0);let mt=Mt(p,$,O,K,Qt,!!Xt?.halo);mt&&(t.enable(t.SCISSOR_TEST),t.scissor(mt.x,K-mt.y-mt.h,mt.w,mt.h)),t.drawArrays(t.TRIANGLES,0,3),l.ctx.clearRect(0,0,O,K),mt?(t.disable(t.SCISSOR_TEST),l.ctx.drawImage(e,mt.x,e.height-K+mt.y,mt.w,mt.h,mt.x,mt.y,mt.w,mt.h)):l.ctx.drawImage(e,0,e.height-K,O,K,0,0,O,K),l.drawn?.()},rn=new Set,Jt=l=>{let d=!1;for(let R of[...rn])R(l)?d=!0:rn.delete(R);return d},Ht=!1,yn=0,qt=l=>{let d=yn?Math.min((l-yn)/1e3,.03333333333333333):.016666666666666666;yn=l,Ht=Jt(d),Ht?requestAnimationFrame(qt):yn=0},En=()=>{Ht||!rn.size||(Ht=!0,requestAnimationFrame(qt))},Vt=0,Kt=0,Fn=l=>{if(Vt=0,rt)return;let d=Kt?Math.min((l-Kt)/1e3,1/30):1/60;Kt=l;let R=Ce.matches,k=Ae.active&&!R?1:0,p=Ae.mix;Ae.mix+=(k-Ae.mix)*Math.min(1,d*6),Math.abs(Ae.mix-k)<.002&&(Ae.mix=k);let S=Ae.moved||Ae.mix!==p;Ae.moved=!1;let A=Ae.mix!==k;j=N||A,Jt(d)&&(A=j=!0);let $=In.on;if(!$&&ue.size){for(let L of ue.keys())L.near=void 0,L.dirty=!0;ue.clear()}let O=[],K=St;St=!1;for(let L of Je){let we=L.step(d,R),fe=hn(L,d,R),ne=we||fe,Ge=ht(L,d,R),wt=Ee(L,d,R),de=Ge||wt;(ne||de)&&(A=j=!0);let Ct=$&&L.button===!0;if(Ct&&L.visible!==at.has(L)&&(K=!0),!L.visible)continue;let At=L.repaint===!0;if(ne||de||L.dirty||At||S){let vt=L.dirty;L.dirty=!1,L.repaint=!1,Ct?O.push({v:L,refresh:vt,repaint:ne||vt||At}):Dt(L,vt,ne||vt||At)}}if($&&(O.length||K)){let L=new Map;for(let ne of O)L.set(ne.v,ne.v.lens(ne.refresh));let{changed:we,regrouped:fe}=Se(L);for(let ne of O)Dt(ne.v,ne.refresh,ne.repaint||fe.has(ne.v),L.get(ne.v));for(let ne of we)ne.visible&&!O.some(Ge=>Ge.v===ne)&&Dt(ne,!1,fe.has(ne),L.get(ne))}if(Xe&&(A=!0),Xe=!1,A)for(let L of J)L.busy=!0;if(J.length=0,N=A,A)Ue();else{Vt||(Kt=0);let L=!1;for(let[we,fe]of Z)fe.busy&&(fe.busy=!1,fe.due=!0,fe.at=0,we.repaint=!0,L=!0);L&&Ue()}},Ue=()=>{!Vt&&!rt&&(Vt=requestAnimationFrame(Fn))},Et=()=>{for(let l of Je)l.dirty=!0;Ue()};window.addEventListener("pointermove",l=>{l.pointerType==="mouse"&&(Ae.x=l.clientX,Ae.y=l.clientY,Ae.active=!0,Ae.moved=!0,Ue())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Ae.active=!1,Ae.moved=!0,Ue()}),window.addEventListener("pointerdown",l=>{if(!gt.on||l.button!==0||Ce.matches||!(l.target instanceof Node)||Ca.has(l))return;let d=null,R=null;for(let S of Je){let A=yt(S);if(!(S.pull!==!0||!A||!A.contains(l.target)||A.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(kt.get(S)?.by)return;(!R||R.contains(A))&&(d=S,R=A)}}if(!d||!R)return;let k=fn(d);if(!k.moved){let S=getComputedStyle(R).translate;k.own=!S||S==="none"?null:S.split(" ")}let p=Bt(R,k);k.by={id:l.pointerId,x:l.clientX,y:l.clientY,nowX:l.clientX,nowY:l.clientY,cx:p.x,cy:p.y,lastX:p.x,lastY:p.y,size:Math.max(R.offsetWidth,R.offsetHeight)},k.driftX=k.driftY=0,d.held=!0,Ue()},{passive:!0,capture:!0}),window.addEventListener("pointermove",l=>{for(let d of kt.values())d.by?.id===l.pointerId&&(d.by.nowX=l.clientX,d.by.nowY=l.clientY,Ue())},{passive:!0,capture:!0});let Gn=l=>{for(let[d,R]of kt)R.by?.id===l.pointerId&&(xn(d,R),Ue())};window.addEventListener("pointerup",Gn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Gn,{passive:!0,capture:!0});let Rn=()=>{Ae.moved=!0,Ue()};window.addEventListener("pointermove",l=>{!ln.on||l.pointerId!==Be.id||(Be.x=l.clientX,Be.y=l.clientY,Be.over=l.target,Rn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",l=>{!ln.on||l.button!==0||Ca.has(l)||(Be.x=l.clientX,Be.y=l.clientY,Be.over=l.target,Be.id=l.pointerId,Rn())},{passive:!0,capture:!0});let $n=l=>{if(l.pointerId===Be.id){Be.id=-1;for(let d of We.values())d.press=!1;Rn()}};window.addEventListener("pointerup",$n,{passive:!0,capture:!0}),window.addEventListener("pointercancel",$n,{passive:!0,capture:!0}),window.addEventListener("pointerdown",l=>{if(l.button!==0||Ca.has(l)||!(l.target instanceof Node))return;let d=l.target instanceof Element?l.target.closest(Ze):null,R=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,k=null,p=null;for(let A of Je){let $=yt(A);!$||$.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(A.button===!0?!(A.pressArea??$).contains(l.target):!R||A.choices===!1||!A.visible||!$.contains(R))||(!p||p.contains($))&&(k=A,p=$)}let S=k&&Pt(k,l.clientX,l.clientY,k.button===!0?void 0:R??void 0);S&&(S.by=l.pointerId)},{passive:!0,capture:!0});let Nn=l=>{for(let d of ct.values())d.by===l.pointerId&&(d.by=-1,Ue())};window.addEventListener("pointerup",Nn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Nn,{passive:!0,capture:!0});let Bn=l=>{if(l.key!==" "&&l.key!=="Enter")return;let d=l.type==="keydown";if(d&&l.repeat)return;if(!d){for(let $ of ct.values())$.key=!1;return Ue()}let R=document.activeElement;if(!R)return;let k=R.closest(Ze),p=k&&!k.matches('[data-disabled], [aria-disabled="true"]')?k:null,S=null,A=null;for(let $ of Je){let O=yt($);if(!(!O||O.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if($.button===!0){if(!R.contains($.canvas))continue;let K=Pt($);K&&(K.key=!0)}else p&&$.choices!==!1&&$.visible&&O.contains(p)&&(!A||A.contains(O))&&(S=$,A=O)}if(S&&p){let $=p.getBoundingClientRect(),O=Pt(S,$.left+$.width/2,$.top+$.height/2,p);O&&(O.key=!0)}Ue()};window.addEventListener("keydown",Bn,!0),window.addEventListener("keyup",Bn,!0),window.addEventListener("focusout",()=>{for(let l of ct.values())l.key=!1;Ue()},!0);let Wn=l=>{if(l.key!==" "&&l.key!=="Enter")return;let d=l.type==="keydown";if(d&&(!ln.on||l.repeat))return;let R=document.activeElement;for(let[k,p]of We){let S=d&&!p.free&&!!R&&R.contains(k.canvas);S&&!p.key&&!p.press&&(p.x=p.bodyX,p.y=0),p.key=S}Ue()};return window.addEventListener("keydown",Wn,!0),window.addEventListener("keyup",Wn,!0),window.addEventListener("focusout",()=>{for(let l of We.values())l.key=!1;Ue()},!0),new MutationObserver(Et).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Et).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Et),window.addEventListener("resize",Et,{passive:!0}),e.addEventListener("webglcontextlost",()=>{rt=!0;for(let l of Je)l.lost(),l.ctx.clearRect(0,0,l.canvas.width,l.canvas.height);for(let[l,d]of kt){let R=yt(l);l.held=!1,R&&d.moved&&(R.style.translate=""),R&&d.scaled&&(R.style.scale="")}kt.clear(),En(),Ur=void 0}),{add:l=>{Je.add(l),St=!0,Ue()},remove:l=>{Je.delete(l),We.delete(l),ct.delete(l),l.button===!0&&(St=!0,Ue()),ue.delete(l),at.delete(l),l.near=void 0;let d=kt.get(l);if(d){kt.delete(l),l.held=!1;let p=yt(l);p&&d.moved&&(p.style.translate=""),p&&d.scaled&&(p.style.scale="")}let R=Z.get(l);R&&(Z.delete(l),clearTimeout(R.timer),t.deleteTexture(R.pic.tex));let k=g.get(l);k&&(g.delete(l),t.deleteTexture(k.back.tex),t.deleteTexture(k.front.tex))},wake:Ue,light:(l,d)=>{l.button===!0||d?.press?Pt(l,void 0,void 0,void 0,d?.on,d?.press===!0&&l.button!==!0,d?.brief):Pt(l,void 0,void 0,d?.on??yt(l)??void 0,void 0,!1,d?.brief)},lit:l=>(ct.get(l)?.glow.x??0)>.004||(We.get(l)?.glow.x??0)>.004,drive:l=>(rn.add(l),rt?En():Ue(),()=>void rn.delete(l)),resolveColor:te}}var Ur;function Xn(){return typeof window>"u"?null:(Ur===void 0&&(Ur=zl()),Ur)}var Yt=require("react/jsx-runtime"),Ko=1.08,Dl=1.04,Yo=.08,_l=6,Il=.25,jo=new WeakMap;var Zo=.16,Jo=.15,Hr={x:24,y:20},yr={amount:.5,in:30,out:5,even:4,back:12},Xr={after:120,apart:50},Qo=0,es=0;function Ol(e,t){let n=()=>{let r=Math.max(Qo,es+Xr.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));Qo=performance.now()+Xr.apart,e(0),t()};e(window.setTimeout(n,Xr.after))}var Pa=24,Fa=128,Gl=`
${qo}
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
`;function Na(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((a,o)=>Na(a,t[o]));if(!(0,Ot.isValidElement)(e)||!(0,Ot.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let a of new Set([...Object.keys(n),...Object.keys(r)])){let o=n[a],s=r[a];if(a==="children"){if(!Na(o,s))return!1}else if((a==="icon"||(o===null||typeof o!="object")&&typeof o!="function"||(s===null||typeof s!="object")&&typeof s!="function")&&!Object.is(o,s)&&!(typeof o=="function"&&typeof s=="function"))return!1}return!0}function kr({children:e}){let[t,n]=(0,Ot.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!Na(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,Yt.jsx)(Yt.Fragment,{children:e.map((a,o)=>(0,Yt.jsx)(kr,{children:a},o))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,Yt.jsx)(Yt.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let a=String(e);return(0,Yt.jsxs)(Yt.Fragment,{children:[(0,Yt.jsx)("span",{"aria-hidden":!0,children:Array.from(a,(o,s)=>(0,Yt.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":s},children:o},s))},t.turn),(0,Yt.jsx)("span",{className:"sr-only",children:a})]})}return(0,Yt.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function Ba(){return(0,Yt.jsx)("style",{href:"liquid-glass",precedence:"default",children:Gl})}function lr({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:a,live:o=!1,slack:s=0,except:i,trigger:c,disabled:u=!1,swell:f=!0,pulse:h,pulseHold:v,pull:b=!0,restHeight:T,optics:C}){let G=(0,Ot.useRef)(null),y=(0,Ot.useRef)(t);y.current=t;let m=Math.max(0,typeof s=="number"?s:s.x??0),x=Math.max(0,typeof s=="number"?s:s.y??0),M=typeof s=="object"&&!!s.fixedWidth,g=(0,Ot.useRef)({tint:n,blur:r,optics:C,restHeight:T});g.current={tint:n,blur:r,optics:C,restHeight:T};let W=(0,Ot.useRef)(null);(0,Ot.useEffect)(()=>W.current?.(),[t,n,r,C,T]);let J=(0,Ot.useRef)(null),Z=(0,Ot.useRef)(v);Z.current=v;let ie=(0,Ot.useRef)(null),Q=(0,Ot.useRef)(t);(0,Ot.useEffect)(()=>{let j=Q.current;Q.current=t,j!==t&&j!=="none"&&t!=="none"&&ie.current?.()},[t]);let ye=(0,Ot.useRef)(h);return(0,Ot.useEffect)(()=>{Object.is(ye.current,h)||(ye.current=h,J.current?.())},[h]),(0,Ot.useEffect)(()=>{let j=G.current,N=j?.parentElement,ae=j?.getContext("2d"),ee=u?null:Xn();if(!j||!N||!ae||!ee)return;let P=e==="clear",B=0,V=0,q=!1,Re=null,ve=null,z=[1,1,1],X=[[1,1,1],[1,1,1]],me=null,xe=1,E=null,ke=!1,Te=1,Me=!1,Je=!1,Ce=!1,rt=!1,ft=!1,_={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Wt={x:0,v:0},I={x:0,v:0},te={x:0,v:0},Ae={x:1,v:0},Be={x:0,v:0},We=[],Xe=[],yt=(Se,zt,bt,pt)=>{let Ft=`${zt.toFixed(1)}|${bt.toFixed(3)}|${pt.toFixed(3)}`;if(Xe[Se]===Ft)return;Xe[Se]=Ft;let Mt=We[Se].el.style;Mt.setProperty("--glass-drop-x",`${zt.toFixed(1)}px`),Mt.setProperty("--glass-drop-size",bt.toFixed(3)),Mt.setProperty("--glass-drop-out",pt.toFixed(3))},Ut=0,je=0,De=[],ht=0,Ze=0,ct=0,Nt=!1,Pt=()=>{Nt=!1,rt?(I.v+=Hr.x,te.v+=Hr.y):ct=Zo},Ee=0,ut=0,kt="",fn="",Bt="",xn=Se=>{kt!==Se&&(kt=Se,Se?N.style.setProperty("--glass-bend",Se):N.style.removeProperty("--glass-bend"))},hn=()=>1+2*_l/Math.max(B,1),F={canvas:j,ctx:ae,dirty:!0,visible:!1,button:f,pull:b&&f,grow:1,step:(Se,zt)=>{if(zt){Wt.x=I.x=te.x=Wt.v=I.v=te.v=0,Be.x=q&&y.current==="apart"?1:0,Be.v=0;for(let Ue of De)Ue.x=Be.x,Ue.v=0;return ht=Be.x?0:1,ut=rt?1:0,Ze=ct=Ee=0,Nt=!1,xn(""),Ae.x=1,F.grow=1,Te!==1&&(F.dirty=!0),Te=1,!1}let bt=Ze>0;Ze=Math.max(0,Ze-Se);let pt=ct>0;ct=Math.max(0,ct-Se);let Ft=rt||bt||pt?1:0,Mt=Ce||f&&F.held===!0||bt,Dt=Mt?Math.min(Ko,hn()):Ft?Math.min(Dl,hn()):1,rn=Lt(Wt,Mt?1:0,en.press,Se),Jt=Lt(I,Ft,en.hoverX,Se),Ht=Lt(te,Ft,en.hoverY,Se),yn=Lt(Ae,Dt,en.press,Se),qt=y.current==="apart"&&F.visible&&!Ce,En=We.length>0,Vt=q?Lt(Be,qt?1:0,En?qt?en.budBody:en.budIn:qt?en.dropletOut:en.dropletIn,Se):!1;je=En&&qt?je+Se:0;for(let Ue=0;Ue<We.length;Ue++){let Et=qt&&je>=Ln.wait+(Ue?Ln.lead+(Ue-1)*Ln.stagger:0);(Lt(De[Ue]??={x:0,v:0},Et?1:0,Et?en.budOut:en.budIn,Se)||qt&&!Et)&&(Vt=!0)}ht=U(ht+(qt?-1:1)*Se*12),Nt&&(qt||Be.x<Jo)&&Pt(),Ee=U(Ee+((bt?1:0)-Ee)*Math.min(1,Se*(bt?yr.in:yr.out))),!bt&&Ee<.004&&(Ee=0),ut=U(ut+(Ft-ut)*Math.min(1,Se*(Ft>ut?yr.even:yr.back)));let Kt=Ee*yr.amount*2*Yo;xn(Ee?`${(1+Kt*(I.x-ut)*V/Math.max(B,1)).toFixed(4)} ${(1+Kt*(te.x-ut)).toFixed(4)}`:""),F.grow=Ae.x;let Fn=1-Te>.004;return Te=Fn?Te+(1-Te)*Math.min(1,Se*14):1,rn||Jt||Ht||yn||Vt||bt||pt||Nt||Ee>0||Fn||P&&o&&F.visible},lens:Se=>{if(Se){B=N.offsetWidth,V=N.offsetHeight;let $e=getComputedStyle(N),H=oe=>oe.endsWith("%")?Math.min(B,V)*parseFloat(oe)/100:parseFloat(oe)||0,D=H($e.borderTopLeftRadius);Re=D>=Math.min(B,V)/2-.5?null:D;let re=[D,H($e.borderTopRightRadius),H($e.borderBottomRightRadius),H($e.borderBottomLeftRadius)];ve=Re!==null&&re.some(oe=>Math.abs(oe-D)>.01)?re:null;let be=q,_e=y.current==="none"?[]:[...N.children].filter(oe=>oe.hasAttribute("data-glass-drop"));q=_e.length>0,We=_e.length>1?_e.map(oe=>({x:oe.offsetLeft+N.clientLeft+oe.offsetWidth/2-B/2,y:oe.offsetTop+N.clientTop+oe.offsetHeight/2-V/2,r:oe.offsetWidth/2,el:oe})).sort((oe,Qe)=>oe.x-Qe.x).slice(0,4):[],Xe.length=0,Ut=We.length?Math.max(0,B/2-(We[0].x-We[0].r-Math.max(0,We[1].x-We[1].r-We[0].x-We[0].r))):0,q!==be&&ee.wake();let He=ee.resolveColor(Kn(N.parentElement));if(z=[He[0],He[1],He[2]],P){let oe=g.current.optics,Qe=.2126*z[0]+.7152*z[1]+.0722*z[2],Le=oe?.tintColor||getComputedStyle(N).getPropertyValue("--glass-tint").trim()||(Qe>.5?"":oe?.dark?.tintColor??""),le=Le?ee.resolveColor(Le):null,Ie=le?[le[0],le[1],le[2]]:Qe>.5?[1,1,1]:[0,0,0],pe=.2126*Ie[0]+.7152*Ie[1]+.0722*Ie[2]>.5?"light":"dark";N.dataset.glassTone!==pe&&(N.dataset.glassTone=pe),ke=pe==="dark",X=[Ie,Ie];let ze=ke?{...oe,...oe?.dark}:oe,Ke=ze?.borderColor&&(ze.borderAlpha??0)>0?ee.resolveColor(ze.borderColor):null;me=Ke?[[Ke[0],Ke[1],Ke[2]],[Ke[0],Ke[1],Ke[2]]]:null,xe=Ke?U((ze?.borderAlpha??0)*Ke[3]):1;let Oe=(ze?.outlineAlpha??0)>0?ee.resolveColor(ze?.outlineColor||"#000000"):null;E=Oe?{color:[Oe[0],Oe[1],Oe[2]],alpha:U((ze?.outlineAlpha??0)*Oe[3])}:null,Te=1,Je=!0}else{let oe="glassReady"in N.dataset,Qe=N.style.transition;N.style.transition="none",oe&&delete N.dataset.glassReady;let Le=getComputedStyle(N),le=ee.resolveColor(Le.backgroundColor),Ie=Le.borderTopStyle==="solid"&&parseFloat(Le.borderTopWidth)||0,pe=ee.resolveColor(Le.borderTopColor),ze=Le.backgroundImage!=="none"||Le.borderTopStyle!=="solid"&&Le.borderTopStyle!=="none";oe&&(N.dataset.glassReady="",getComputedStyle(N).backgroundColor),N.style.transition=Qe;let Ke=Hn(z,[le[0],le[1],le[2]],le[3]),Oe=Ie>0&&pe[3]>.02?Hn(Ke,[pe[0],pe[1],pe[2]],pe[3]):null;Me=ze||le[3]<.02&&!Oe;let Ve=Je?Hn(X[0],X[1],Te):Ke,an=Je&&me?Hn(me[0],me[1],Te):Oe??Ke,on=Je&&(Ve.some((mn,Tn)=>Math.abs(mn-Ke[Tn])>.004)||!!me!=!!Oe);X=[Ve,Ke],me=Oe?[an,Oe]:null,Te=on?0:1,Je=!0,on&&ee.wake()}}if(B<2||V<2)return null;if(Me)return ft&&(ft=!1,delete N.dataset.glassReady),null;let zt=U(Wt.x,-.12,1.15),bt=Math.max(.5,Ae.x),pt=it(1,Math.min(Ko,hn()),zt)/bt,Ft=V*Yo/bt,Mt=We.length>0,Dt=q?U(Be.x,0,Mt?1.2:1.06):0,rn=Mt?Ut*Dt:V*(1+Il)*Dt,Jt=Math.max(1,g.current.restHeight??V),Ht=V/2*pt+Ft*te.x,yn=(B/2-V/2)*pt+Ft*it(I.x-te.x,I.x*.5,Mn(0,.15,Dt)),qt=Mt?Math.ceil((We[We.length-1].x-(B/2-Ut))*Ln.overshoot)+2:0,En=Math.max(B/2*pt+Ft*I.x,!Mt&&Dt>.001?yn+Ht:0),Vt=F.pulled?.sx??1,Kt=F.pulled?.sy??1,Fn=Vt===1&&Kt===1?0:Math.max(B,V)<=gt.smallUntil?gt.smallStretchMax:gt.stretchMax,Ue=f?Math.ceil(La(V)/4)+3:0,Et=g.current.optics,Gn=(Et?.shadow??1)>0,Rn=(f?34:34*.6)*Math.max(.05,Et?.shadowSoftness??1)*1.5,$n=((f?22:22*.5)*Math.max(0,Et?.shadowOffset??1)*1.6+Rn)/ir,Nn=Gn&&(Et?.shadowSoftness??1)>1?Math.ceil(Jt*Rn/ir)+8:0,Bn=Et?.bendMode!=="bezel"?0:Et.bendDepth===void 0?Math.min(.3*Math.min(B,V),36):U(Et.bendDepth)*Math.min(B,V)/2,Wn=Bn>0?{depth:Bn,bend:(Et?.refraction??2)*.5*Bn,zoom:Et?.zoom,split:.2*Math.max(0,Et?.dispersion??.6),shine:Et?.rimShine}:void 0,l=Wn&&Wn.bend<0?Math.ceil(-Wn.bend)+2:0,d=Math.max(8,Math.ceil(En*(1+Fn)-B/2+2),Ue,qt,Nn,l),R=Math.max(10,Math.ceil(Ht*(1+Fn)-V/2+2),Ue,Math.ceil(Nn/3),l),k=Math.max(Gn?Math.round(Jt*Math.max(.8,$n+.08)+4)+(Nn?8:0):R,l),p=R+(m>0||x>0?(Pa-(Math.ceil(V)+R+k)%Pa)%Pa:0),S=m>0&&!M?(Fa-(Math.ceil(B)+2*d)%Fa)%Fa:0,A=`${d+B/2}px ${p+V/2}px`,$=Vt===1&&Kt===1?"":`${(1/Vt).toFixed(6)} ${(1/Kt).toFixed(6)}`;($!==fn||$&&A!==Bt)&&(j.style.transformOrigin=Bt=A,j.style.scale=fn=$);let O=N.getBoundingClientRect(),K=U(Wt.x),L=Jt/ir,we=it(ir*.42,62,K),fe=Re===null?999:Re*(Ht/(V/2)),ne=ve?ve.map($e=>$e*(Ht/(V/2))):void 0,{tint:Ge,blur:wt,optics:de}=g.current,Ct=Math.max(U(de?.light??1,0,3),1e-4),At=V*.34*Kt*Mn(0,.15,Dt)*(1-Mn(.8,1,Dt)),vt=Math.hypot(Ht*Kt,rn*pt*Vt/2)-Ht*Kt,Rt=Mt?We.flatMap(($e,H)=>{let D=Math.min(De[H]?.x??0,1+Ln.overshoot),re=it(Ln.seed,1,Mn(0,Math.min(1,Ln.grown+H*Ln.grownStep),D)),be=it(it(We[0].x,$e.x,U(Ln.from)),$e.x,D);if(yt(H,be-$e.x,re,U(D)),D<=.001)return[];let _e=Jt*Ln.softness*Mn(0,.15,D)*(1-Mn(.8,1,D));return[{x:be,y:$e.y,r:$e.r*re,k:_e*(1-.6*ht)}]}):void 0;return{left:-d-N.clientLeft,top:-p-N.clientTop,width:B+2*d+S,height:V+p+k,unit:L,cx:d+B/2,cy:p+V/2,hx:((B/2-rn/2)*pt+Ft*I.x)*Vt,hy:Ht*Kt,radius:fe,corners:ne,bodyX:-rn/2*pt*Vt,droplets:Rt,droplet:!Mt&&Dt>.001?{x:yn*Vt,r:Ht*Kt,k:it(At,Math.min(At,4*vt),ht)}:void 0,bevel:(Re===null?we:Math.min(we,fe/L*1.2))*Math.max(.05,de?.bevel??1),band:Re===null||q?void 0:we*.35*Math.max(.05,de?.bendDepth??1),shadow:.12*it(.55,1,K)*Math.max(0,de?.shadow??1)/Ct,shadowSoftness:34*it(.6,1,K)*Math.max(.05,de?.shadowSoftness??1),shadowOffset:22*it(.5,1,K)*Math.max(0,de?.shadowOffset??1),shadowFlush:de?.shadowFlush,strength:Ct,tune:de&&{rim:de.rim,rimWidth:de.rimWidth,fresnel:de.fresnel,inner:de.inner,reflection:de.reflection,caustic:de.caustic,mirror:de.mirror,bendCurve:de.bendCurve,bendDepth:de.bendDepth,saturation:de.saturation,frostEdge:de.frostEdge},color:Hn(X[0],X[1],Te),border:me?Hn(me[0],me[1],Te):void 0,borderAlpha:P?xe:void 0,borderWidth:P?de?.borderWidth:void 0,outline:P&&E?{...E,width:Math.max(0,de?.outlineWidth??1)}:void 0,surface:z,edgeClear:.2,cursorLight:de?.cursorLight??!0,pointerLight:!0,reflection:P?{height:Jt,live:o,paint:($e,H)=>{let D=N.getBoundingClientRect(),re={left:D.left+(D.width-B)/2-d,top:D.top+(D.height-V)/2-p,width:B+2*d+S,height:V+p+k};Wr($e,(a?N.closest(a):null)??document.body,re,H,{skip:be=>be===N||be.hasAttribute("data-glass-skip")||!!i&&be.matches(i),onStale:se})}}:void 0,refraction:P?{paint:$e=>{$e.translate(d,p);let H=Vo(z),D=H!==_.fill;_.fill=H,$e.fillStyle=H,$e.fillRect(-d,-p,B+2*d+S,V+p+k);let re=(a?N.closest(a):null)??document.body,be=N.getBoundingClientRect(),_e=be.left+(be.width-B)/2,He=be.top+(be.height-V)/2,oe=$e.canvas,Qe=`${oe.width}:${oe.height}:${Math.round(_e*2)}:${Math.round(He*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Le=performance.now();_.ctx||(_.ctx=_.canvas.getContext("2d"));let le={left:_e-d,top:He-p,right:_e+B+d,bottom:He+V+k},Ie=_e-_.lx+scrollX-_.sx,pe=He-_.ly+scrollY-_.sy,ze=_.pinned.filter(_t=>{let Tt=_t.getBoundingClientRect();return Tt.width>0&&Tt.height>0&&Tt.right>le.left&&Tt.left<le.right&&Tt.bottom>le.top&&Tt.top<le.bottom}),Ke=scrollX===_.sx&&scrollY===_.sy?ze.every(_t=>_.painted.includes(_t)):_.rigid&&!ze.length&&!_.pins.some(_t=>_t.right>Ie-d&&_t.left<Ie+B+d&&_t.bottom>pe-p&&_t.top<pe+V+k),Oe=!o&&Ke&&_.size===`${oe.width}:${oe.height}`&&Math.abs(Ie)<.05&&Math.abs(pe)<.05,Ve=$e.getTransform(),an=Qe!==_.key,on=!o&&_.ex+_.ey>0&&Ke&&Ve.a===_.a&&Ve.d===_.d&&Ie-d>_.box.left-.05&&pe-p>_.box.top-.05&&Ie+B+d<_.box.right+.05&&pe+V+k<_.box.bottom+.05,mn=_.scrolled;_.scrolled=!1,_.near!==F.near&&(_.near=F.near,_.stale=!0);let Tn=Le-_.at>(o?12:120),zn=Oe&&mn,Xt=!!_.ctx&&(_.stale||(on?D:an&&!Oe||Tn&&!zn));if(clearTimeout(_.timer),_.timer=0,_.ctx&&Xt){_.stale=!1,_.key=Qe,_.at=Le,_.size=`${oe.width}:${oe.height}`,_.lx=_e,_.ly=He,_.sx=scrollX,_.sy=scrollY;let _t=o?0:m,Tt=o?0:x,ot=Math.round(_t*Ve.a),Sn=Math.round(Tt*Ve.d);_.ex=ot,_.ey=Sn,_.a=Ve.a,_.d=Ve.d,_.e=Ve.e,_.f=Ve.f,_.box={left:-d-_t,top:-p-Tt,right:B+d+_t,bottom:V+k+Tt};let mt={left:le.left-_t,top:le.top-Tt,right:le.right+_t,bottom:le.bottom+Tt};(_.canvas.width!==oe.width+2*ot||_.canvas.height!==oe.height+2*Sn)&&(_.canvas.width=oe.width+2*ot,_.canvas.height=oe.height+2*Sn);let Y=_.ctx;Y.setTransform(1,0,0,1,0,0),Y.clearRect(0,0,_.canvas.width,_.canvas.height),Y.setTransform(Ve.a,Ve.b,Ve.c,Ve.d,Ve.e+ot,Ve.f+Sn);let dt={pinned:[],touched:!1,loose:!1};_n(Y,re,{origin:{left:_e,top:He},region:mt,pinnedIn:le,skip:tt=>tt===N||tt.hasAttribute("data-glass-skip")||!!F.near?.includes(tt)||!!i&&tt.matches(i),onStale:()=>{_.stale=!0,F.dirty=!0,ee.wake()},found:dt}),_.pinned=dt.pinned,_.rigid=!dt.loose,_.painted=[],_.pins=[];for(let tt of dt.touched?dt.pinned:[]){let et=tt.getBoundingClientRect();et.width>0&&et.height>0&&et.right>le.left&&et.left<le.right&&et.bottom>le.top&&et.top<le.bottom&&(_.painted.push(tt),_.pins.push({left:et.left-_e,top:et.top-He,right:et.right-_e,bottom:et.bottom-He}))}}$e.save(),$e.setTransform(1,0,0,1,0,0);let Ye=on&&!Xt,gn=Ye?-Math.round(_.ex+_.a*Ie+_.e-Ve.e):-_.ex,bn=Ye?-Math.round(_.ey+_.d*pe+_.f-Ve.f):-_.ey;$e.drawImage(_.canvas,gn,bn),$e.restore(),(Ye?!Oe||!mn&&Le-_.at>Xr.after:zn&&Tn&&!Xt)&&Ol(_t=>_.timer=_t,()=>{_.stale=!0,F.repaint=!0,ee.wake()});let kn=`${oe.width}:${oe.height}:${gn}:${bn}`,Qt=kn!==_.read;return _.read=kn,Ye&&Qt&&(es=Le),Xt||D||Qt},refract:it(44,37,K)*Math.max(0,de?.refraction??1),magnify:Math.max(0,de?.magnify??0),dispersion:Math.max(0,de?.dispersion??.12),blurCenter:Math.max(0,de?.clearBlur??.35),blurEdge:Math.max(0,de?.clearBlurEdge??2.2),frost:U(ke?de?.dark?.tint??Ge:Ge),blur:wt,blurMix:de?.frostMix,radial:de?.bendMode==="radial"?.065*Math.max(0,de?.refraction??1):void 0,bezel:Wn}:void 0,screenX:O.left+O.width/2,screenY:O.top+O.height/2,scale:O.width/Math.max(B*Vt,.001)}},drawn:()=>{ft||(ft=!0,N.dataset.glassReady="")},lost:()=>{delete N.dataset.glassReady,F.grow=1}},ge=()=>N.matches(":disabled, [aria-disabled='true']"),se=()=>{F.dirty=!0,ee.wake()};W.current=se,ie.current=()=>{!f||N.matches(":disabled")||(q&&y.current==="merged"&&Be.x>=Jo?Nt=!0:Pt(),se())},J.current=()=>{!f||N.matches(":disabled")||(rt&&(I.v+=Hr.x,te.v+=Hr.y),Ze=Math.max(0,Z.current??Zo),ee.light(F),se())},jo.set(N,()=>{ee.light(F),se()});let Ne=()=>jo.delete(N),Fe=()=>{!f||ge()||(Ce=!0,ee.wake())},qe=()=>{Ce=!1,ee.wake()},ce=Se=>{!f||Se.pointerType!=="mouse"||ge()||(rt=!0,se())},he=()=>{Ce=!1,rt=!1,se()},ue=(c?N.closest(c):null)??N;ue!==N&&(F.pressArea=ue),ue.addEventListener("pointerdown",Fe),ue.addEventListener("pointerup",qe),ue.addEventListener("pointercancel",qe),ue.addEventListener("pointerenter",ce),ue.addEventListener("pointerleave",he);let at=new IntersectionObserver(([Se])=>{F.visible=Se.isIntersecting,se()});at.observe(N);let St=new ResizeObserver(se);St.observe(N),N.addEventListener("glass-measure",se);let pn=new MutationObserver(se);pn.observe(N,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Zt=Se=>{let zt=Se.target instanceof Element?Se.target:null;if(!zt)_.scrolled=!0;else if(zt.contains(N))_.stale=!0;else{let bt=zt.getBoundingClientRect(),pt=j.getBoundingClientRect();if(!(bt.right>pt.left&&bt.left<pt.right&&bt.bottom>pt.top&&bt.top<pt.bottom))return}F.repaint=!0,ee.wake()};return P&&addEventListener("scroll",Zt,{passive:!0,capture:!0}),ee.add(F),()=>{ee.remove(F),clearTimeout(_.timer),ae.clearRect(0,0,j.width,j.height),at.disconnect(),St.disconnect(),N.removeEventListener("glass-measure",se),pn.disconnect(),removeEventListener("scroll",Zt,{capture:!0}),ue.removeEventListener("pointerdown",Fe),ue.removeEventListener("pointerup",qe),ue.removeEventListener("pointercancel",qe),ue.removeEventListener("pointerenter",ce),ue.removeEventListener("pointerleave",he),delete N.dataset.glassReady,delete N.dataset.glassTone,N.style.removeProperty("--glass-bend");for(let Se of We)for(let zt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Se.el.style.removeProperty(zt);j.style.scale="",W.current=null,J.current=null,ie.current=null,Ne()}},[e,a,o,m,x,M,i,c,u,f,b]),(0,Yt.jsxs)(Yt.Fragment,{children:[(0,Yt.jsx)(Ba,{}),(0,Yt.jsx)("canvas",{ref:G,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var tn={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},$l=120,Wl=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ul=`#version 300 es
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
}`,qr=.19;function Hl(e,t,n,r){let a=i=>i*e*Math.exp(-i/n)+t*Math.exp(-2*i/n);if(e*n/Math.E+t*Math.exp(-96/n)<qr)return 0;if(a(r)>=qr)return r;let o=Math.min(n,r);if(a(o)<qr)return o;let s=r;for(let i=0;i<24;i++){let c=(o+s)/2;a(c)>=qr?o=c:s=c}return s}var cr;function ns(){if(cr!==void 0)return cr;cr=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let a=(f,h)=>{let v=t.createShader(f);return v?(t.shaderSource(v,h),t.compileShader(v),v):null},o=a(t.VERTEX_SHADER,Wl),s=a(t.FRAGMENT_SHADER,Ul),i=t.createProgram();if(!o||!s||!i)return null;if(t.attachShader(i,o),t.attachShader(i,s),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS)){for(let f of[o,s])t.getShaderParameter(f,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(f));return null}t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let c=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(i,"uPage"),0);let u={};for(let f of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])u[f]=t.getUniformLocation(i,f);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{ur?.end(),cr=null}),cr={canvas:e,gl:t,at:u,tex:null,tw:0,th:0,picture:n,ctx:r},cr}var ur=null;function Xl(e,t,n,r){if(!ql())return null;let a=Xn(),o=ns();if(!a||!o)return null;let{canvas:s,gl:i,at:c,picture:u,ctx:f}=o,h=Math.max(120,t.span??tn.span),v=h*tn.reach,b=Math.max(0,Math.floor(e.x-v)),T=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-v)),C=Math.min(innerWidth,Math.ceil(e.x+v)),G=Math.min(innerHeight,Math.ceil(e.y+v)),y=C-b,m=G-T;if(y<8||m<8)return null;let x=Math.min(2,devicePixelRatio||1),M=ur?.gather??0;ur?.end();let g=E=>E.hasAttribute("data-glass-skip")||!!t.skip?.(E),W=!1,J=()=>{W=!1,f.setTransform(x,0,0,x,0,0),f.fillStyle=Kn(document.body),f.fillRect(0,0,y,m),_n(f,document.body,{origin:{left:b,top:T},region:{left:b,top:T,right:C,bottom:G},skip:g,onStale:()=>void(W=!0)}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,u),i.generateMipmap(i.TEXTURE_2D)},Z=()=>document.getAnimations().some(E=>{if(E.playState!=="running")return!1;let ke=E.effect?.target;if(!ke)return!1;for(let Me=ke;Me;Me=Me.parentElement)if(g(Me))return!1;let Te=ke.getBoundingClientRect();return Te.width>0&&Te.height>0&&Te.right>b&&Te.left<C&&Te.bottom>T&&Te.top<G});u.width=Math.round(y*x),u.height=Math.round(m*x),s.width=u.width,s.height=u.height,s.style.left=`${b}px`,s.style.top=`${T}px`,s.style.width=`${y}px`,s.style.height=`${m}px`,i.viewport(0,0,s.width,s.height),i.activeTexture(i.TEXTURE0),!o.tex||o.tw!==u.width||o.th!==u.height?(o.tex&&i.deleteTexture(o.tex),o.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,o.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,i.RGBA8,u.width,u.height),o.tw=u.width,o.th=u.height):i.bindTexture(i.TEXTURE_2D,o.tex),J();let ie=performance.now(),Q=U(h/600,.25,1),ye=.5*v/Math.sqrt(tn.tight);i.uniform2f(c.uRes,y,m),i.uniform1f(c.uDpr,x),i.uniform2f(c.uO,e.x-b,e.y-T),i.uniform1f(c.uSpan,h),i.uniform1f(c.uReach,v),i.uniform1f(c.uScale,Q),i.uniform1f(c.uWidth,ye);let j=tn.pull,N=tn.falloff*h,ae=(t.haze??tn.haze)*Q;i.uniform2f(c.uLean,j,tn.falloff),i.uniform4f(c.uWave,t.haze??tn.haze,tn.crest,tn.trough,tn.wake),i.uniform1f(c.uSplit,tn.split);let ee=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,P="",B=()=>{let E=t.keep?.getBoundingClientRect(),ke=E?`${E.left},${E.top},${E.width},${E.height}`:"";!E||ke===P||(P=ke,i.uniform4f(c.uKeep,E.left+E.width/2-b,E.top+E.height/2-T,E.width/2,E.height/2),i.uniform1f(c.uKeepR,Math.min(E.width/2,E.height/2,ee)))};i.uniform4f(c.uKeep,0,0,0,0),i.uniform1f(c.uKeepR,0),B();let V=performance.now(),q=!1,Re=()=>{},ve=()=>{q||(q=!0,Re(),removeEventListener("scroll",z,{capture:!0}),removeEventListener("resize",ve),s.remove(),ur===X&&(ur=null))},z=()=>{r?.()||ve()},X={end:ve,gather:M};ur=X;let me=!0,xe=()=>{if(q)return!1;let E=performance.now();r?.()||(W?J():E-ie>=$l&&(ie=E,Z()&&J())),t.keep?.isConnected&&!r?.()&&B();let ke=n(E-V,M,v);if(!ke)return ve(),!1;X.gather=ke.gather;let Te=ke.ring>0?v:Hl(Math.abs(ke.gather)*j,Math.abs(ke.haze)*ae,N,v);if(Te<=0)return me||(me=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;me=!1,i.uniform1f(c.uGather,ke.gather),i.uniform1f(c.uHaze,ke.haze),i.uniform1f(c.uFront,ke.front),i.uniform1f(c.uRing,ke.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let Me=Math.max(0,Math.floor((e.x-b-Te-1)*x)),Je=Math.min(s.width,Math.ceil((e.x-b+Te+1)*x)),Ce=Math.max(0,Math.floor((e.y-T-Te-1)*x)),rt=Math.min(s.height,Math.ceil((e.y-T+Te+1)*x)),ft=Je-Me<s.width||rt-Ce<s.height;return ft&&(i.enable(i.SCISSOR_TEST),i.scissor(Me,s.height-rt,Math.max(0,Je-Me),Math.max(0,rt-Ce))),i.drawArrays(i.TRIANGLES,0,3),ft&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",z,{capture:!0,passive:!0}),addEventListener("resize",ve),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(s),Re=a.drive(xe),{end:ve,canvas:s}}function ql(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!Xn()&&!!ns()}var ts=2;function rs(e,t={}){let n=0,r=0,a=0,o=0,s=!1,i=Xl(e,t,(c,u,f)=>({gather:n,haze:r,front:a*f,ring:o}),()=>s);return i&&{lean:(c,u=c)=>{n=U(c,0,ts),r=U(u)},ripple:(c,u)=>{a=U(c),o=U(u,0,ts)},still:()=>void(s=!0),end:i.end,canvas:i.canvas}}var as={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function is(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:as.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:as.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Da(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function _a(e,t,n,r){let a=(o,s,i)=>{let c=1-o;return 3*c*c*o*s+3*c*o*o*i+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let s=0,i=1;for(let c=0;c<24;c++){let u=(s+i)/2;a(u,e,n)<o?s=u:i=u}return a((s+i)/2,t,r)}}var ls=_a(.22,1,.36,1),Sr=[.22,1,.36,1],os=ls;function Vl(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,a=e.easeY2??1;return t===.22&&n===1&&r===.36&&a===1?ls:((t!==Sr[0]||n!==Sr[1]||r!==Sr[2]||a!==Sr[3])&&(Sr=[t,n,r,a],os=_a(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),a)),os)}var ss=_a(.42,0,.58,1),cn=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function Ia(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var dr=60,Kl=1.4,Yl=.22,jl=.5,Zl=100,Jl=.45,Ql=.2,ec=.55;function cs(e,t,n,r,a,o,s){let i=Da(a),c=Math.min(Math.max(e,0),1)*i,u=c-a.anticipation,f=cn(0,Math.max(a.anticipation,.001),c),h=Math.min(Math.max(u/a.travel,0),1),v=Vl(a)(h),b=a.type==="center",T=a.type==="horizontal",C=b?1:Kl,G=t.x+t.w/2,y=t.y+t.h/2,m=Math.min(t.w,t.h)/2,x=T?t.h:t.w,M=b?0:Math.max(0,x/2-m),g=T?Math.PI/2:0,W=Math.cos(g),J=Math.sin(g),Z=0;if(!b&&o){let xe=T?o.y-y:o.x-G;Z=Math.min(Math.max(xe/Math.max(x/2,1),-1),1)}let ie=Z*x/2*a.orientation,Q=Z*a.orientation*Jl,ye=g+Q,j=cn(0,.45,v),N=Math.cos(ye),ae=Math.sin(ye),ee=0;for(let xe=0;xe<4;xe++){let E=(xe&1?n:0)-G-ie*W,ke=(xe&2?r:0)-y-ie*J;ee=Math.max(ee,Math.hypot((N*E+ae*ke)*C,-ae*E+N*ke))}let P=ee+(a.swell+dr)*C,B=1-cn(Ql,ec,h),V=m+Math.max(a.launchGap,0),q=u<0?V+a.inhale*(1-f):V+(P+Zl-V)*v,Re=Math.min(jl*Math.max(a.gatherGlow,0),1),ve=m-a.rimSoftness,z=ee+(a.rimSoftness+a.swell)*C,X=s??Ia(),me=cn(0,.1,v);return X.ox=G+ie*me*W,X.oy=y+ie*me*J,X.tilt=g+Q*me,X.spine=M*(1-j),X.radius=q,X.moved=v,X.squash=1+(C-1)*cn(0,.5,v),X.time=c,X.energy=cn(0,.05,h)*B,X.swell=a.swell*cn(0,.3,v),X.width=n,X.height=r,X.gravity=a.pull*f*(1-cn(0,Yl,u)),X.glow=u<0?Re*f:(Re+(1-Re)*cn(0,.07,h))*B,X.clearRadius=ve+(z-ve)*ss((u-a.linger)/Math.max(a.rimFade,.01)),X.hairClearRadius=ve+(z-ve)*ss((u-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),X.rim=a.rimStrength*cn(0,.1,h)*(1-cn(.9,1,c/i)),X.sparkle=cn(0,Math.max(a.anticipation,.001)*.35,c),X.flying=Math.max(u,0),X.launched=u>0,X.hasCleared=q>P,X.ring=b,X.sideways=T,X.hold=b?m:0,X}var Qn=7,tc=new Float32Array(Qn*3),za=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function us(e,t,n,r,a){let o=Math.max(t/2-r,0),s=Math.max(n/2-r,0),i=4*(o+s+.5*Math.PI*r),c=tc;for(let u=0;u<Qn;u++){let f=za(u,12.9898,1.3),h=za(u,78.233,4.1),v=za(u,39.425,2.7),b=i*(u+.35*f)/Qn+e*(-22+44*h)*(1+2*a),T=i/Qn*(.2+.25*v),C=(.25+.3*a)*Math.sin(e*(1.1+1.2*f)*(1+a)+u*2.4);c[u*3]=b,c[u*3+1]=T,c[u*3+2]=(.2+2.6*h)*(1+C)}return c}var nc=.22,rc=.3,Vr=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function ds(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,a=s=>r*s%1,o=a(.5497004779);t.push({index:r,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*a(.6457513111)),size:e.particleSize*(.55+.45*o*o),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return t}function fs(e,t,n,r,a={x:0,y:0,a:0}){let o=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),s=e.brightness*(.7+.3*o),i=Math.min(Math.max(r.particleSpread,0),1),c=n.x+n.w/2,u=n.y+n.h/2;if(!t.launched){let x=t.time/e.hop+e.hopOffset,M=Math.floor(x),g=x-M,W=cn(0,.25,g)*(1-cn(.55,1,g)),J=1-cn(r.anticipation*.75,r.anticipation,t.time),Z=t.sparkle*W*J*s*r.gatherDots;if(t.ring){let X=Vr(e.index,M,1)*2*Math.PI,me=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,E=me+Math.max(r.particleReach-me,0)*Vr(e.index,M,2)-r.particleFlight*g*g;return a.x=c+Math.cos(X)*E,a.y=u+Math.sin(X)*E,a.a=Z,a}let ie=(t.sideways?n.h:n.w)/2,Q=(t.sideways?n.w:n.h)/2,ye=(Vr(e.index,M,1)*2-1)*(ie+24),j=r.particleGap+r.particleFlight,N=j+Math.max(r.particleReach-j,0)*Vr(e.index,M,2),ae=Math.min(n.w,n.h)/2,ee=Q+N,P=Math.min(Math.max(ye,-ie+ae),ie-ae),B=t.sideways?c+ee:c+ye,V=t.sideways?u+ye:u-ee,q=(t.sideways?c+Q:c+P)-B,Re=(t.sideways?u+P:u-Q)-V,ve=Math.max(Math.hypot(q,Re),1),z=r.particleFlight*g*g;return a.x=B+q/ve*z,a.y=V+Re/ve*z,a.a=Z,a}let h=(1-cn(e.life*.55,e.life,t.flying))*s,v=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let x=Math.min(n.w,n.h)/2,M=x+((t.radius-x)*e.pace+e.drift*t.flying)*i,g=Math.cos(e.heading),W=Math.sin(e.heading);return a.x=t.ox+g*M-W*v,a.y=t.oy+W*M+g*v,a.a=h,a}let b=Math.min(n.w,n.h)/2,T=1+nc*t.moved*e.pace*i,C=e.column*(t.sideways?n.h:n.w)/2*T+v,G=(b+(t.radius-b)*e.pace*i)*(1-rc*e.column*e.column)+e.drift*t.flying*i,y=Math.cos(t.tilt),m=Math.sin(t.tilt);return a.x=t.ox+y*C+m*G,a.y=t.oy+m*C-y*G,a.a=h,a}function Kr(e){let t=c=>{let u=c/255;return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)},[n,r,a]=[t(e[0]),t(e[1]),t(e[2])],o=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*a),s=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*a),i=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*i,1.9779984951*o-2.428592205*s+.4505937099*i,.0259040371*o+.7827717662*s-.808675766*i]}var Oa=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ac=`#version 300 es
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
}`,oc=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,sc=`#version 300 es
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
uniform vec3 uLumps[${Qn}];
out vec4 outColor;

const float coverZone = ${dr.toFixed(1)};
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
  for (int i = 0; i < ${Qn}; i++) {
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
}`,ic=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,lc=`#version 300 es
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
}`;function hs(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function Yr(e,t,n){let r=e.createProgram();if(e.attachShader(r,hs(e,e.VERTEX_SHADER,t)),e.attachShader(r,hs(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let a=new Map;return{p:r,loc:s=>(a.has(s)||a.set(s,e.getUniformLocation(r,s)),a.get(s))}}var cc=["uC0","uC1","uC2","uR0","uR1","uR2"],er=7;function ps(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var jr=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Yr(r,Oa,sc),this.blur=Yr(r,Oa,ac),this.copy=Yr(r,Oa,oc),this.dot=Yr(r,ic,lc),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,a=!1){let o=this.gl,s=o.createTexture();return o.bindTexture(o.TEXTURE_2D,s),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),a&&o.generateMipmap(o.TEXTURE_2D),s}target(t,n){let r=this.gl,a=this.texture(t,n),o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0),{tex:a,fb:o,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,a,o){let s=this.gl,i=n/this.sizePt.w,c=a*i,u=Math.max(1,Math.round(c/5)),f=Math.max(1,Math.round(n/u)),h=Math.max(1,Math.round(r/u)),v=o;(!v||v.w!==f||v.h!==h)&&(this.drop(v),v=this.target(f,h));let b=this.scratch(f,h);s.viewport(0,0,f,h),s.bindFramebuffer(s.FRAMEBUFFER,v.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(u)),this.quadDraw(this.copy);let T=c/u;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(T,.01)),s.bindFramebuffer(s.FRAMEBUFFER,b.fb),s.bindTexture(s.TEXTURE_2D,v.tex),s.uniform2f(this.blur.loc("uStep"),1/f,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,v.fb),s.bindTexture(s.TEXTURE_2D,b.tex),s.uniform2f(this.blur.loc("uStep"),0,1/h),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),v}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,a=this.scratches.get(r);return a||(a=this.target(t,n),this.scratches.set(r,a)),a}setScreen(t,n,r,a,o="content"){if(!this.ok)return;let s=this.gl,{w:i,h:c}=ps(t);this.sizePt.w=n,this.sizePt.h=r;let u=this.screens[o];u&&(u.w!==i||u.h!==c)&&(this.dropScreen(u),u=null),u?(s.bindTexture(s.TEXTURE_2D,u.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)):u={sharp:this.texture(i,c,t,!0),near:null,far:null,w:i,h:c},u.near=this.blurred(u.sharp,u.w,u.h,er,u.near),u.far=this.blurred(u.sharp,u.w,u.h,Math.max(a,er),u.far),this.screens[o]=u,this.farBlur=a}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,a){if(!this.ok)return;let o=this.screens[t];if(!o)return;let{w:s,h:i}=ps(n);if(r<0||a<0||r+s>o.w||a+i>o.h)return;let c=this.gl;c.bindTexture(c.TEXTURE_2D,o.sharp),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.texSubImage2D(c.TEXTURE_2D,0,r,a,c.RGBA,c.UNSIGNED_BYTE,n),c.generateMipmap(c.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,er,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,er),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,er),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,a,o={}){if(!this.ok)return;let s=this.screens.content;if(!s&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let i=o.same?s:this.screens.revealed??s,c=this.gl,u=this.canvas.width,f=this.canvas.height;c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,u,f),c.disable(c.BLEND);let h=this.main;c.useProgram(h.p);let v=s?null:this.blankTexture();for(let M=0;M<6;M++){let g=M<3?s:i,W=g?M%3===0?g.sharp:M%3===1?g.near.tex:g.far.tex:v;c.activeTexture(c.TEXTURE0+M),c.bindTexture(c.TEXTURE_2D,W),c.uniform1i(h.loc(cc[M]),M)}c.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),c.uniform2f(h.loc("uPx"),u,f);let b=!!t;if(c.uniform1i(h.loc("uLive"),b?1:0),!t){c.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}let T=s?Math.min(Math.max(o.gain??1,0),1):0,C=t.energy*T,G=t.gravity*T,y=this.field;y[0]=t.ox,y[1]=t.oy,y[2]=t.spine,y[3]=t.radius,y[4]=t.squash,y[5]=t.time,y[6]=C,y[7]=t.swell,y[8]=t.width,y[9]=t.height,y[10]=G,y[11]=t.glow,y[12]=t.clearRadius,y[13]=t.rim,y[14]=t.tilt,y[15]=t.ring?1:0,y[16]=t.hold,y[17]=t.launched?1:0,y[18]=t.hairClearRadius,c.uniform1fv(h.loc("uF"),y);let m=C>0;c.uniform1i(h.loc("uContent"),t.hasCleared?0:1),c.uniform1i(h.loc("uRevealed"),t.launched?1:0),c.uniform1i(h.loc("uLens"),m||G>0?1:0),c.uniform1i(h.loc("uSame"),o.same||i===s?1:0),c.uniform1i(h.loc("uRound"),o.round?1:0),c.uniform1f(h.loc("uFloor"),Math.min(Math.max(o.floor??(this.alpha?0:1),0),1)),c.uniform1f(h.loc("uRelease"),Math.max(o.release??0,0)),c.uniform1f(h.loc("uAmplitude"),n.amplitude),c.uniform1f(h.loc("uLensWidth"),n.lensWidth),c.uniform1f(h.loc("uAberration"),n.aberration),c.uniform1f(h.loc("uBlur"),m?Math.max(n.blur,er):0),c.uniform1f(h.loc("uBlurAhead"),n.blurAhead),c.uniform1f(h.loc("uBlurBehind"),n.blurBehind),c.uniform1f(h.loc("uNear"),er);let x=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let M=0;M<x;M++)this.pal.set(Kr(n.palette.colors[M]),M*3);this.ahead.set(Kr(n.palette.ahead)),this.behind.set(Kr(n.palette.behind))}if(c.uniform3fv(h.loc("uPal"),this.pal),c.uniform1i(h.loc("uPalCount"),Math.max(x,1)),c.uniform3fv(h.loc("uAhead"),this.ahead),c.uniform3fv(h.loc("uBehind"),this.behind),c.uniform1f(h.loc("uLead"),n.lead),c.uniform1f(h.loc("uTail"),n.tail),c.uniform1f(h.loc("uStrength"),n.strength),c.uniform1f(h.loc("uRimWidth"),n.rimWidth),c.uniform1f(h.loc("uRimSoftness"),n.rimSoftness),c.uniform1f(h.loc("uCorner"),n.cornerRadius),c.uniform1f(h.loc("uUneven"),n.rimUnevenness),c.uniform1f(h.loc("uPulse"),n.rimPulse),c.uniform1f(h.loc("uHairW"),n.hairlineWidth),c.uniform1f(h.loc("uHairO"),n.hairlineOpacity),c.uniform1f(h.loc("uHairWhite"),n.hairlineWhite),c.uniform3fv(h.loc("uLumps"),r),this.quadDraw(h),a&&a.count>0){let M=this.dot;c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA),c.useProgram(M.p),c.uniform2f(M.loc("uSize"),this.sizePt.w,this.sizePt.h);let g=u/this.sizePt.w;c.uniform1f(M.loc("uScale"),g),c.uniform1f(M.loc("uPoint"),Math.ceil((n.particleSize+1)*g)+2),c.bindBuffer(c.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(c.bufferData(c.ARRAY_BUFFER,a.data.byteLength,c.DYNAMIC_DRAW),this.dotsSize=a.data.length),c.bufferSubData(c.ARRAY_BUFFER,0,a.data,0,a.count*3),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,3,c.FLOAT,!1,0,0),c.drawArrays(c.POINTS,0,a.count),c.disable(c.BLEND)}}prime(t,n,r,a,o={}){if(!this.ok)return;let s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(t,n,r,a,o),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var uc=["top","bottom","left","right","center"],gs={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},dc=`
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
`,bs=200,Jr=["pointerdown","wheel","keydown"],fc=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,hc=`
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
}`,fr;function pc(){if(fr!==void 0)return fr;fr=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(c,u)=>{let f=t.createShader(c);return f?(t.shaderSource(f,u),t.compileShader(f),f):null},r=n(t.VERTEX_SHADER,fc),a=n(t.FRAGMENT_SHADER,hc),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(a)),null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i={};for(let c of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])i[c]=t.getUniformLocation(o,c);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),fr=void 0}),ws(),fr={canvas:e,gl:t,at:i,hue:Math.random()*.4,born:performance.now()},fr}function ws(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=dc,document.head.appendChild(e)}function Qr(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),o=a.getPropertyValue("view-transition-name");o&&o!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=a.display!=="none"}n=r?t.nextNode():mc(t)}}function mc(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function vs(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var Mr,gc=393*852,bc=9e6,wc={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function vc(){if(Mr!==void 0)return Mr;Mr=null;let e=document.createElement("canvas"),t=new jr(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let a of r.pictures)a.remove();Mr=void 0}),ws();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let o=a.sheet;o&&(o.insertRule("html[data-sweep]::view-transition-old(root) {}",0),o.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[o.cssRules[0],o.cssRules[1]])}catch{}return Mr=r,r}var xc=e=>{let[t,n,r]=ys(e);return[t*255,n*255,r*255]},Zr=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function yc(e,t){if(e){let[r,a,o,s]=[0,1,2,3].map(i=>xc(e[i%e.length]));return{colors:[a,o,r,s,a,Zr(o,s,.5),Zr(a,r,.5)],ahead:s,behind:r}}let n=r=>[0,1,2].map(a=>U(t.a[a]+t.b[a]*Math.cos(2*Math.PI*(t.c[a]*r+t.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:Zr(n(.2),[255,255,255],.45),behind:Zr(n(.7),[0,0,0],.3)}}function kc({point:e,keep:t,under:n,span:r,above:a,work:o,change:s,S:i,from:c,colors:u,taken:f,engine:h,w:v}){tr=!0;let b=t instanceof HTMLElement?t:null,T=b?.contains(document.activeElement)?document.activeElement:null;b&&(b.inert=!0);let C=()=>{!b||!b.inert||(b.inert=!1,T?.isConnected&&document.activeElement===document.body&&T.focus({preventScroll:!0}))},{canvas:G,renderer:y,pictures:m}=v,x=document.documentElement,M=innerWidth,g=innerHeight,W=f?.lean.canvas.isConnected?f:null,J=W?W.lean:Ss(e,r,t,a),Z=W?.gather??0,ie=W?.haze??0,Q=Ms(t,e,i.sink,Z),ye=()=>i.beat>0?hr(i.beat):void 0,j=c==="center",N=j?"center":c==="left"||c==="right"?"horizontal":"vertical",ae=c==="right",ee=c==="top",P=U(Math.sqrt(M*g/gc),.6,2.2),B=M/P,V=g/P,q=is(N),Re=q;for(let[F,ge]of Object.entries({...wc,...i.wave}))typeof ge=="number"&&Number.isFinite(ge)&&(Re[F]=ge);q.palette=yc(u,i.palette),q.cornerRadius=0,q.hairlineWidth/=Math.sqrt(P),q.particleSize/=Math.sqrt(P);let ve=Da(q),z=ds(q),X={data:new Float32Array(z.length*3),count:0},me=Ia(),xe={x:0,y:0,a:0},E=j&&n?.isConnected?n.getBoundingClientRect():null,ke=ae?M-e.x:e.x,Te=ee?g-e.y:e.y,Me;if(j)Me=E&&E.width>0?{x:E.left,y:E.top,w:E.width,h:E.height}:{x:ke-29*P,y:Te-29*P,w:58*P,h:58*P};else if(N==="horizontal"){let F=Math.min(g*.5,240*P);Me={x:-20*P,y:Te-F/2,w:40*P,h:F}}else{let F=Math.min(M-48*P,345*P);Me={x:ke-F/2,y:g-20*P,w:F,h:40*P}}let Je={x:Me.x/P,y:Me.y/P,w:Me.w/P,h:Me.h/P},Ce=Math.min(2,devicePixelRatio||1,Math.sqrt(bc/(M*g))),rt=Math.max(1,Math.round(M*Ce)),ft=Math.max(1,Math.round(g*Ce)),_=F=>F.hasAttribute("data-glass-skip")||F===t,Wt=(F,ge)=>{let se=m[F];se.isConnected||document.body.appendChild(se),(se.width!==rt||se.height!==ft)&&(se.width=rt,se.height=ft);let Ne=se.getContext("2d");return Ne?(Ne.setTransform(ae?-Ce:Ce,0,0,ee?-Ce:Ce,ae?rt:0,ee?ft:0),Ne.globalAlpha=1,Ne.fillStyle=Kn(document.body),Ne.fillRect(0,0,M,g),_n(Ne,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:M,bottom:g},skip:_}),y.setScreen(se,B,V,q.blur,ge),!0):!1};G.width=rt,G.height=ft,G.style.width=`${M}px`,G.style.height=`${g}px`,G.style.transform=ae||ee?`scale(${ae?-1:1}, ${ee?-1:1})`:"",y.clear();let I=(F=0,ge=0)=>{let se=me.radius-dr;if(se<=0)return"none";let Ne=[],Fe=(he,ue)=>Ne.push(`${(he-F).toFixed(1)}px ${(ue-ge).toFixed(1)}px`);for(let[he,ue]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Fe(he*M,ue*g);let qe=Math.cos(me.tilt),ce=Math.sin(me.tilt);for(let he=0;he<=56;he++){let ue=he/56*Math.PI*2,at=((Math.cos(ue)>=0?me.spine:-me.spine)+se*Math.cos(ue))/me.squash,St=se*Math.sin(ue),pn=(me.ox+qe*at-ce*St)*P,Zt=(me.oy+ce*at+qe*St)*P;Fe(ae?M-pn:pn,ee?g-Zt:Zt)}return`polygon(evenodd, ${Ne.join(", ")})`},te=dr+q.swell+12,Ae="waiting",Be=performance.now(),We=0,Xe=0,yt=0,Ut=1,je={gather:Z,haze:ie},De=!1,ht=null,Ze=null,ct=new Set,Nt=()=>{for(let F of v.cut??[])F.style.clipPath=""},Pt=()=>{let F=!!ht&&!me.hasCleared;ht?.skipTransition(),J?.end(),J=null,C(),F&&De&&(De=!1,Wt(1,"content"))},Ee=F=>{Pt(),F instanceof PointerEvent&&F.isPrimary&&F.button===0&&ks(F)},ut=()=>{ht=null,Ze?.cancel(),Ze=null,Nt();for(let F of Jr)removeEventListener(F,Ee,!0);x.removeAttribute("data-sweep"),vs(ct),t?.removeAttribute("data-sweep-kept"),Ae==="run"&&Pt()},kt=()=>{yt=performance.now(),Ut=je.gather,Ae="run"},fn=F=>F.catch(()=>{}).then(()=>{Pt(),De=!1,Wt(0,"content"),requestAnimationFrame(kt)}),Bt=()=>{Ae="turn",J?.still(),Wt(0,"content"),document.body.appendChild(G),Qr(ct),x.setAttribute("data-sweep",""),E&&t?.setAttribute("data-sweep-kept","");let F=Promise.resolve(),ge=!1,se=document.startViewTransition(async()=>{F=Promise.resolve().then(s),ge=!await Promise.race([F.then(()=>!0,()=>!0),hr(bs).then(()=>!1)]),ge||(De=Wt(1,"revealed"),Qr(ct))});ht=se,se.finished.catch(()=>{}).then(ut),se.ready.then(()=>{if(ge){se.skipTransition(),fn(F);return}if(E)try{Ze=x.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),Ze.pause()}catch{}for(let Ne of Jr)addEventListener(Ne,Ee,{capture:!0,passive:!0});kt()},()=>void fn(F))},xn=()=>{J?.end(),J=null,Q.end(),ht?.skipTransition(),Nt(),y.lost||y.clear(),G.remove(),tr=!1,C()};Promise.all([o,hr(i.gather)]).then(ye).then(()=>{We=performance.now(),Xe=je.gather,Ae="snap"},xn);let hn=E?Math.max(...[E.left,E.right].flatMap(F=>[E.top,E.bottom].map(ge=>Math.hypot(F-(E.left+E.width/2),ge-(E.top+E.height/2))))):0;return h.drive(()=>{if(!tr)return!1;let F=performance.now(),{gather:ge,haze:se}=je;if(Ae==="waiting"||Ae==="snap"){let Ne=U((F-Be)/(i.gather+i.beat));if(ge=Z+Math.max(0,i.hold-Z)*Cn(Ne)*Ne,se=ie,Ae==="snap"){let Fe=Math.max(i.strike,Xe),qe=Fe>0?i.snap*(1-Xe/Fe):0,ce=qe>0?U((F-We)/qe):1;if(ge=Xe+(Fe-Xe)*xs(ce),se=ie+(1-ie)*Cn(ce),ce>=1)return je={gather:ge,haze:se},J?.lean(ge,se),Q.to(ge),Bt(),!0}}else if(Ae==="run"){if(y.lost)return xn(),!1;let Ne=F-yt,Fe=U(Ne/(ve*1e3)),qe=Math.max(0,1-Ne/Math.max(1,i.letGo))**2;if(ge=Ut*qe,se=Math.min(1,Ut)*qe,Fe>=1)return xn(),!1;if(cs(Fe,Je,B,V,q,null,me),ht){if(me.hasCleared)Pt();else if(v.cut){v.cut[0].style.clipPath=I();let he=J?.canvas.getBoundingClientRect();v.cut[1].style.clipPath=he?I(he.left,he.top):""}Ze&&(Ze.currentTime=Cn(U((me.radius*P-hn-24)/(.3*g)))*1e3)}let ce=0;for(let he of z)fs(he,me,Je,q,xe),!(xe.a<=.002)&&(X.data[ce*3]=xe.x,X.data[ce*3+1]=xe.y,X.data[ce*3+2]=Math.floor(he.size*10)+Math.min(xe.a,.999),ce++);X.count=ce,y.setSize(B,V),y.setBlur(q.blur),y.render(me,q,us(Fe*ve,B,V,0,q.rimPulse),X,{floor:0,gain:1,round:!0,same:!De,release:De?te:0})}return je={gather:ge,haze:se},J?.lean(ge,se),Q.to(ge),!0}),!0}var Cn=e=>e*e*(3-2*e),xs=e=>1-(1-e)**3,ys=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},hr=e=>new Promise(t=>setTimeout(t,e));function ks(e){let t=a=>{if(r(),a.target!==document.documentElement)return;let o=document.elementFromPoint(e.clientX,e.clientY);!(o instanceof HTMLElement)||o===document.documentElement||(a.stopImmediatePropagation(),o.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),o.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function Sc({zone:e,along:t,lag:n,center:r,sideways:a,far:o}){let c=n+e,u=Math.ceil((c+e+1.5*t)/4),f=u*4,h=document.createElement("canvas");h.width=a?u:96,h.height=a?96:u;let v=h.getContext("2d");if(!v)return null;let b=v.createImageData(h.width,h.height);for(let G=0;G<96;G++){let y=U(((G+.5)/96-r)/.5,-1,1),m=c-n*y*y;for(let x=0;x<u;x++){let M=U(((x+.5)*4-m+e)/(2*e)),g=o?u-1-x:x;b.data[(a?G*h.width+g:g*h.width+G)*4+3]=Math.round(255*M*M*(3-2*M))}}v.putImageData(b,0,0);let T=h.toDataURL("image/png"),C=new Image;return C.src=T,C.decode?.().catch(()=>{}),{url:T,length:f,crest:c,read:C}}var tr=!1,Mc=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Ss=(e,t,n,r)=>rs(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(a=>a===n)});function Ms(e,t,n,r){let a=n>0&&e instanceof HTMLElement?e:null;if(!a)return{to:i=>{},end:()=>{}};let o=a.getBoundingClientRect(),s={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${t.x-o.left}px ${t.y-o.top}px`,{to:i=>void(a.style.transform=`scale(${(1/(1+n*tn.pull*Math.max(0,i-r))).toFixed(4)})`),end:()=>{a.style.transformOrigin=s.origin,a.style.transform=s.transform}}}var ms=null;function Es({at:e,keep:t,under:n=t,span:r,above:a,tune:o,work:s,change:i,...c}){let u={...gs,...o},f=c.from??u.from,h=c.colors!==void 0?c.colors:u.colors,v=ms;ms=null;let b=Mc()&&!tr?Xn():null,T=b&&u.look==="wave"?vc():null;if(b&&T)return kc({point:e,keep:t,under:n,span:r,above:a,work:s,change:i,S:u,from:f,colors:h?.length?h:null,taken:v,engine:b,w:T});let C=b&&pc();if(!b||!C)return v?.lean.end(),!1;tr=!0;let G=t instanceof HTMLElement?t:null,y=G?.contains(document.activeElement)?document.activeElement:null;G&&(G.inert=!0);let{canvas:m,gl:x,at:M}=C,g=document.documentElement,W=innerWidth,J=innerHeight,Z=Math.min(2,devicePixelRatio||1),ie=v?.lean.canvas.isConnected?v:null,Q=ie?ie.lean:Ss(e,r,t,a),ye=ie?.gather??0,j=ie?.haze??0,N=Ms(t,e,u.sink,ye),ae=()=>u.beat>0?hr(u.beat):void 0,ee=h?.length?h:null,P=f==="center",B=f==="left"||f==="right",V=f==="bottom"||f==="right",q=u.wake>0&&!!ee,Re=Math.max(.2,u.linger),ve=q?Re:Math.max(.2,Math.sqrt(4.6/u.tight)),z=Math.hypot(Math.max(e.x,W-e.x),Math.max(e.y,J-e.y))/J,X=P?{start:0,end:z+ve}:{start:-.2,end:1+ve+u.curve},me=U(B?e.y/J:e.x/W),xe=(F,ge)=>{let se=V?1-ge:ge;return B?[se*W,F*J]:[F*W,se*J]},E=(F,ge=0,se=0)=>{let Ne=X.start+(X.end-X.start)*F,Fe=[],qe=(ce,he)=>Fe.push(`${(ce-ge).toFixed(1)}px ${(he-se).toFixed(1)}px`);if(P){let ce=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[he,ue]of ce)qe(he*W,ue*J);for(let he=0;he<=48;he++){let ue=he/48*Math.PI*2;qe(e.x+Math.cos(ue)*Ne*J,e.y+Math.sin(ue)*Ne*J)}return`polygon(evenodd, ${Fe.join(", ")})`}for(let ce=0;ce<=32;ce++){let he=-.02+1.04*ce/32,ue=U((he-me)/.5,-1,1);qe(...xe(he,Ne-u.curve*ue*ue))}return qe(...xe(1.02,Ne+3)),qe(...xe(-.02,Ne+3)),`polygon(${Fe.join(", ")})`},ke=B?W:J,Te=P?0:Math.max(0,u.soft)*.5*ke/Math.sqrt(u.tight),Me=Te>0?Sc({zone:Te,along:ke,lag:u.curve*ke,center:me,sideways:B,far:V}):null,Je=((P?z:1+u.curve+Te/ke)-X.start)/(X.end-X.start);m.width=Math.round(W*Z),m.height=Math.round(J*Z),m.style.width=`${W}px`,m.style.height=`${J}px`,x.viewport(0,0,m.width,m.height),x.uniform2f(M.uRes,m.width,m.height),x.uniform1f(M.uTight,u.tight),x.uniform2f(M.uTravel,X.start,X.end),x.uniform1f(M.uHue,C.hue),x.uniform1f(M.uBrightness,g.getAttribute("data-theme")==="dark"?u.dim:u.brightness),x.uniform1f(M.uSwell,u.swell),x.uniform1f(M.uCurve,u.curve),x.uniform1f(M.uCenter,me),x.uniform1f(M.uFrom,uc.indexOf(f)),x.uniform2f(M.uOrigin,e.x*Z,e.y*Z),x.uniform1f(M.uEdge,u.edge*Z),x.uniform1f(M.uTones,u.tones),x.uniform1f(M.uWake,u.wake*Z),x.uniform1f(M.uLine,Math.max(.5,u.line)*Z),x.uniform1f(M.uDots,u.dots),x.uniform1f(M.uDpr,Z),x.uniform1f(M.uLinger,Re);let Ce=P&&n?n.getBoundingClientRect():null,rt=()=>{let F=n?.isConnected?n.getBoundingClientRect():null;if(!n||!F||F.width<=0)return;let ge=Math.min(F.width/2,F.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);x.uniform4f(M.uUnder,(F.left+F.width/2)*Z,(F.top+F.height/2)*Z,F.width/2*Z,F.height/2*Z),x.uniform1f(M.uUnderR,ge*Z)};x.uniform4f(M.uUnder,0,0,0,0),Ce&&rt();let ft=Ce?Math.max(Math.hypot(Ce.left-e.x,Ce.top-e.y),Math.hypot(Ce.right-e.x,Ce.top-e.y),Math.hypot(Ce.left-e.x,Ce.bottom-e.y),Math.hypot(Ce.right-e.x,Ce.bottom-e.y)):0,_=[(ft+24)/(X.end*J),(ft+24)/(X.end*J)+.3/X.end].map(F=>U(F,0,.98)),Wt=F=>1-Cn(U((F-_[0])/Math.max(.001,_[1]-_[0])));if(x.uniform1f(M.uStops,ee?1:0),ee)for(let F=0;F<4;F++)x.uniform3f(M[`uC${F}`],...ys(ee[F%ee.length]));let{a:I,b:te,c:Ae,d:Be}=u.palette;x.uniform3f(M.uPalA,I[0],I[1],I[2]),x.uniform3f(M.uPalB,te[0],te[1],te[2]),x.uniform3f(M.uPalC,Ae[0],Ae[1],Ae[2]),x.uniform3f(M.uPalD,Be[0],Be[1],Be[2]),x.clearColor(0,0,0,0),x.clear(x.COLOR_BUFFER_BIT),document.body.appendChild(m);let We=u.hold>=u.strike,Xe="waiting",yt=performance.now(),Ut=0,je=0,De=0,ht=1,Ze=1,ct={gather:ye,haze:j,progress:0,strength:0},Nt=null,Pt=[],Ee=new Set,ut=()=>{Nt?.skipTransition(),Q?.end(),Q=null},kt=F=>{ut(),F instanceof PointerEvent&&F.isPrimary&&F.button===0&&ks(F)},fn=()=>{Nt=null;for(let F of Pt)F.cancel();Pt=[];for(let F of Jr)removeEventListener(F,kt,!0);g.removeAttribute("data-sweep"),vs(Ee),t?.removeAttribute("data-sweep-kept"),Xe==="run"&&ut()},Bt=()=>{De=performance.now(),ht=ct.strength,Ze=ct.gather,Xe="run"},xn=()=>{Xe="turn",Q?.still(),Qr(Ee),g.setAttribute("data-sweep",""),Ce&&t?.setAttribute("data-sweep-kept","");let F=Promise.resolve(),ge=!1,se=document.startViewTransition(async()=>{F=Promise.resolve().then(i),ge=!await Promise.race([F.then(()=>!0,()=>!0),hr(bs).then(()=>!1)]),ge||Qr(Ee)});Nt=se,se.finished.catch(()=>{}).then(fn),se.ready.then(()=>{if(ge){se.skipTransition(),F.catch(()=>{}).then(()=>{ut(),requestAnimationFrame(Bt)});return}let Ne=(he,ue=0,at=0)=>{try{let St=g.animate({clipPath:[E(0,ue,at),E(1,ue,at)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:he});St.pause(),Pt.push(St)}catch{}},Fe=(he,ue=0,at=0)=>{if(!Me)return!1;try{let St=zt=>{let bt=(X.start+(X.end-X.start)*zt)*ke-Me.crest,pt=V?ke-bt-Me.length:bt;return B?`${(pt-ue).toFixed(1)}px ${-at}px`:`${-ue}px ${(pt-at).toFixed(1)}px`},pn=B?`${Me.length}px ${J}px`:`${W}px ${Me.length}px`,Zt=`url("${Me.url}")`,Se=g.animate({maskImage:[Zt,Zt],maskSize:[pn,pn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[St(0),St(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:he});return Se.pause(),Pt.push(Se),!0}catch{return!1}},qe=(he,ue=0,at=0)=>void(Fe(he,ue,at)||Ne(he,ue,at));qe("::view-transition-old(root)");let ce=Q?.canvas.getBoundingClientRect();if(ce&&qe("::view-transition-new(sweep-lean)",ce.left,ce.top),Ce)try{let he=g.animate({opacity:[1,1,0,0],offset:[0,_[0],_[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});he.pause(),Pt.push(he)}catch{}for(let he of Jr)addEventListener(he,kt,{capture:!0,passive:!0});Bt()},()=>F.catch(()=>{}).then(()=>{ut(),Bt()}))},hn=()=>{Q?.end(),Q=null,N.end(),Nt?.skipTransition(),m.remove(),tr=!1,G&&(G.inert=!1,y?.isConnected&&document.activeElement===document.body&&y.focus({preventScroll:!0}))};return Promise.all([s,hr(u.gather)]).then(ae).then(()=>{Ut=performance.now(),je=ct.gather,Xe="snap"},hn),b.drive(()=>{if(!tr)return!1;let F=performance.now(),{gather:ge,haze:se,progress:Ne,strength:Fe}=ct,qe={along:0,ring:0};if(Xe==="waiting"||Xe==="snap"){let ce=U((F-yt)/(u.gather+u.beat));if(ge=ye+Math.max(0,u.hold-ye)*Cn(ce)*ce,se=We?Math.max(j,Math.min(1,ge)):j,Fe=(We?1:.55)*Cn(ce),Ne=u.peek*Cn(ce),Xe==="snap"){let he=Math.max(u.strike,je),ue=he>0?u.snap*(1-je/he):0,at=ue>0?U((F-Ut)/ue):1;ge=je+(he-je)*xs(at),se=j+(1-j)*Cn(at),Fe=Math.max(Fe,Cn(at)),at>=1&&xn()}}else if(Xe==="run"){let ce=F-De,he=U(ce/u.run),ue=Math.max(0,1-ce/u.release)**2;ge=Ze*ue,se=Math.min(1,Ze)*ue;let at=u.rippleRun>0?U(ce/u.rippleRun):1;qe={along:tn.peek+(1-tn.peek)*(1-(1-at)**2.4),ring:u.ripple*(1-at)**1.2*Cn(U(ce/u.ramp))},Ne=u.peek+(1-u.peek)*(1-(1-he)**2.4),Fe=(q?1-Cn(U((he-.7)/.3)):(1-he)**1.2)*(ht+(1-ht)*Cn(U(ce/u.ramp)));for(let St of Pt)St.currentTime=U(Ne)*1e3;if(Nt&&Ne>=Je&&ut(),he>=1)return hn(),!1}return ct={gather:ge,haze:se,progress:Ne,strength:Fe},Q?.lean(ge,se),N.to(ge),Q?.ripple(qe.along,qe.ring),x.uniform1f(M.uTime,(F-C.born)/1e3),x.uniform1f(M.uProgress,Ne),x.uniform1f(M.uAlpha,U(Fe*u.alpha,0,1.5)),x.uniform1f(M.uUnderA,Xe==="run"?Wt(Ne):1),x.uniform1f(M.uDusk,U(u.dusk)*U(ge)),Ce&&rt(),x.clear(x.COLOR_BUFFER_BIT),x.drawArrays(x.TRIANGLE_STRIP,0,4),!0}),!0}function Rs(e,t=gs.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),a={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},o=0;for(let f of document.querySelectorAll("[data-sweep-above]"))o=Math.max(o,f.getBoundingClientRect().bottom);let s=o<a.y?o:0,i=t==="top"?{x:a.x,y:s}:t==="bottom"?{x:a.x,y:innerHeight}:t==="left"?{x:0,y:a.y}:t==="right"?{x:innerWidth,y:a.y}:a,c=t==="center"&&o<a.y?(a.y-o)/tn.reach:1/0,u=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:i,keep:e.closest("[data-sweep-keep]")??e,under:u,span:Math.min(innerWidth,innerHeight,c),above:s,from:t}}var xt=require("react/jsx-runtime"),Ec={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},Rc=3,Tc={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},Ts={duration:.25,gap:.01},Cc=.25,Ac=.54,Lc=.6,Pc=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,ea=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,Fc={maskImage:`${ea("to right")},${ea("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${ea("to right")},${ea("to bottom")}`,WebkitMaskComposite:"source-in"},Cs={scale:"var(--glass-bend, 1)"},Ga="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",$a={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},Nc=()=>(0,xt.jsxs)("svg",{...$a,strokeWidth:"2",children:[(0,xt.jsx)("path",{d:"M4 12h14"}),(0,xt.jsx)("path",{d:"m11 5 7 7-7 7"})]}),Bc=()=>(0,xt.jsx)("svg",{...$a,strokeWidth:"2.5","data-glass-spin":"",children:(0,xt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),zc=()=>(0,xt.jsx)("svg",{...$a,strokeWidth:"2.5",children:(0,xt.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function Wa({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:a,errorLabel:o,resetAfter:s=0,resetKey:i,icon:c,sweep:u=!1,material:f="clear",size:h="md",tint:v,disabled:b=!1,className:T="",type:C="button",...G}){let y=Ec[h],[m,x]=(0,un.useState)("idle"),[M,g]=(0,un.useState)(!1),[W,J]=(0,un.useState)(!1),[Z,ie]=(0,un.useState)(),[Q,ye]=(0,un.useState)(0),j=(0,un.useRef)(null),N=(0,un.useRef)(!0),ae=m==="pending"?r??e:m==="success"?a??e:M?o??e:e;(0,un.useEffect)(()=>{let z=j.current;if(!z)return;let X=new ResizeObserver(()=>ie(z.offsetWidth));return X.observe(z),()=>X.disconnect()},[]),(0,un.useEffect)(()=>(N.current=!0,()=>{N.current=!1}),[]),(0,un.useEffect)(()=>{if(m!=="success"||!s)return;let z=setTimeout(()=>x("idle"),s);return()=>clearTimeout(z)},[m,s]);let ee=(0,un.useRef)(0),P=(0,un.useRef)(i);(0,un.useEffect)(()=>{Object.is(P.current,i)||(P.current=i,ee.current++,x("idle"),g(!1))},[i]);let B=z=>{if(m!=="idle"||b)return;let X=++ee.current,me=()=>N.current&&X===ee.current;J(!0),g(!1),x("pending");let xe=new Promise(Ce=>Ce(t())),E=()=>{me()&&(x("success"),ye(Ce=>Ce+1))},ke=Ce=>{me()&&(x("idle"),g(!0)),n?.(Ce)},Te=u===!0?{}:u||null;if(!Te)return void xe.then(E,ke);let Me=()=>{let Ce;return(0,As.flushSync)(()=>{E(),Ce=Te.change?.()}),Ce},Je=Rs(z,Te.from);f==="clear"&&(Je.under=null),Es({...Je,colors:Te.colors,tune:Te.tune,work:xe,change:Me})?xe.catch(ke):xe.then(Me,ke)},V=W?{"data-glass-in":""}:{},q=typeof ae=="string",Re=W?q?Ts.duration+Ts.gap*Math.max(0,Array.from(ae).length-1):Cc:0,ve=Math.max(Re,W?Ac:0)+Lc;return(0,xt.jsxs)("button",{type:C,"data-glass-host":"","data-glass-tempo":"quick","data-state":m,"aria-busy":m==="pending","aria-disabled":m!=="idle"||void 0,disabled:b,onClick:z=>B(z.currentTarget),style:{paddingRight:y.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${y.host} ${Tc[f]} ${T}`,...G,children:[(0,xt.jsx)(lr,{material:f,tint:v,droplet:m==="idle"?"apart":"merged",pulse:Q,pulseHold:ve}),(0,xt.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:Pc}),(0,xt.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${Ga}`,style:{width:Z,...Fc,...Cs},children:[(0,xt.jsx)("span",{ref:j,className:"invisible absolute",children:ae}),q?(0,xt.jsx)("span",{children:Array.from(ae,(z,X)=>(0,xt.jsx)("span",{...W?{"data-glass-letter":""}:{},style:{"--glass-c":X},children:z},X))},m):(0,xt.jsx)("span",{...V,children:ae},m)]}),(0,xt.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${Ga}`,style:{width:m==="idle"?y.apart-y.merged:0}}),m==="idle"&&(0,xt.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:y.cap}}),(0,xt.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${Ga} ${y.drop}`,style:{...Cs,translate:m==="idle"?void 0:`${-Rc}px`},children:(0,xt.jsx)("span",{className:"flex",...V,children:m==="pending"?(0,xt.jsx)(Bc,{}):m==="success"?(0,xt.jsx)(zc,{}):c??(0,xt.jsx)(Nc,{})},m)}),(0,xt.jsx)("span",{className:"sr-only",children:e}),(0,xt.jsx)("span",{role:"status",className:"sr-only",children:m==="pending"?r??"":m==="success"?a??"":M?o??"":""})]})}var ta=e=>e.isTrusted;function Dc(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var Ls=new WeakMap;function _c(e,t){let n,r,a=!0,o=()=>{if(r){r.disconnect();for(let c=e.parentElement;c?.closest("fieldset");c=c.parentElement)r.observe(c,{childList:!0,attributeFilter:["disabled"]})}let i=Dc(e);i!==n&&t(n=i)},s=()=>{a&&(typeof MutationObserver<"u"&&(r=new MutationObserver(o)),o(),Ls.set(e,o))};return e.isConnected?s():queueMicrotask(s),()=>{a=!1,r?.disconnect(),Ls.delete(e)}}var pr=e=>e.disabled||e.formDisabled,Ps=(e,t)=>_c(e,n=>t.set({formDisabled:n}));var $t=!1;function Fs(e,t){return e}var Ns=()=>!1;var Ic=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),Yn;function na(e,t){if(Yn==="agent")return Yn;if(Ic.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&Yn?Yn:n}return Yn??"programmatic"}function jn(e,t){let n=Yn;Yn=e;try{return t()}finally{Yn=n}}var Wc="Loading",Uc=1e3,Hc=new WeakSet;var Xc=e=>!!e&&typeof e.then=="function"&&!Hc.has(e),qc=Symbol("canceled action");function Is(e,t,n){let r=s=>{n.failed(s)},a=()=>jn(t,n.done),o;try{o=e({source:t})}catch(s){return r(s)}if(o!==qc){if(!Xc(o))return a();n.pending(!0),o.then(()=>{n.pending(!1),a()},s=>{n.pending(!1),r(s)})}}function Os(e,t){let n=()=>{let s=e.options().pendingAnnouncement??Wc;Promise.resolve().then(()=>(_s(),Ds)).then(({announce:i})=>a&&i(s),()=>{})},r,a=!1,o=e.store.subscribe(()=>{let s=t();s!==a&&(a=s,clearTimeout(r),s&&(r=setTimeout(n,Uc)))});e.onDestroy(()=>{a=!1,clearTimeout(r),o()})}function aa(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function Gs(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function $s(e,t){let n=e==="button",r=e==="unknown",a=n||r,o=t.disabled&&!t.focusable,i=o&&!a?"-1":e==="other"?"0":void 0;return{type:a?t.type:void 0,disabled:a&&o?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&o))?"true":void 0,tabindex:t.tabindex??i}}function Ws(e,t){ta(e)?jn("keyboard",()=>t.click()):t.click()}function Us(e,t){e.target!==t||aa(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||Ws(e,t)):e.key===" "&&e.preventDefault())}function Hs(e,t){e.target===t&&e.key===" "&&aa(t)==="other"&&Ws(e,t)}var Rr=new WeakMap,Zn,oa=!1,Xs=0;function Vs(e){Xs++;try{e()}finally{Xs--}}function Ks(e){let t=Zn,n={starts:[]};Zn=n;let r;try{r=e()}finally{Zn=t}return Rr.set(r,n),t?t.starts.push(()=>(Er(r),()=>Tr(r))):!oa&&typeof document<"u"&&Er(r),r}function Ha(e){let t=oa;oa=!0;try{return e()}finally{oa=t}}function sa(e){Zn?Zn.starts.push(e):$t&&void 0}function Ys(e,t){let n=Zn,r={starts:[]};Zn=r;try{t()}finally{Zn=n}let a=Rr.get(e);if(a){a.starts.push(...r.starts);for(let o of a.stops?r.starts:[]){let s=o();s&&a.stops.push(s)}}}function Er(e){let t=Rr.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let a=r();a&&n.push(a)}}function Tr(e){let t=Rr.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function js(e){Tr(e),Rr.delete(e)}var Vc=Symbol.for("ui-sdk.controller.attach"),Kc=Symbol.for("ui-sdk.controller.detach");function Zs(e,t){e?.[Vc]?.(t)}function Js(e,t){e?.[Kc]?.(t)}function Qs(e,t){let n=e.options().controller,r=!1;sa(()=>(r=!0,Zs(n,t),()=>{r=!1,Js(n,t)})),e.onOptions(({controller:a})=>{a!==n&&(Js(n,t),n=a,r&&Zs(a,t))})}var Yc=new WeakMap;function ei(e,t,n,r){let a=Yc.get(e);if(!a)return n;let o=n??{};for(let s of a){if(!n&&s.from==="state")continue;let i={...r,...o},c=s.from==="state"?e.view(i,()=>s.derive(i)):s.derive(o,r,t);o={...o};for(let u of s.keys)c&&u in c?o[u]=c[u]:s.from==="state"&&(o[u]=i[u])}return n||Object.keys(o).length?o:void 0}var ia=new Set;function ti(e){ia.add(e),queueMicrotask(()=>{ia.delete(e)&&e()})}function Xa(){for(let e of ia)ia.delete(e),e()}oi();li();var la=new WeakSet;function Pn(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||la.has(e)||la.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var ci=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function Ya(e,t){return Ka(e,t,void 0)}function Ka(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(ci(e)&&ci(t)))return!1;if(n){for(let o=0;o<n.length;o+=2)if(n[o]===e&&n[o+1]===t)return!0}let a=n??[];a.push(e,t);try{if(r){let c=e,u=t;if(c.length!==u.length||la.has(c)||la.has(u))return!1;for(let f=0;f<c.length;f++)if(!Ka(c[f],u[f],a))return!1;return!0}let o=e,s=t,i=Object.keys(o);if(i.length!==Object.keys(s).length)return!1;for(let c of i)if(!(c in s)||!Ka(o[c],s[c],a))return!1;return!0}finally{a.length-=2}}function ui(e,t){let n=e,r=0,a=0,o,s,i=!1,c,u=new Set,f=new Map,h,v={get(){return c??b()},set(C,G=!1){if(o&&!G&&!i){let M=b();if(M!==n){let g={...M};for(let W in C)delete g[W];v.set(g,!0)}}let y=[];for(let M in C)Pn(n[M],C[M])||y.push(M);if(!y.length)return;let m=n;n={...n,...C};let x=y.every(M=>t.includes(M));T(y,m,x,G)},subscribe(C){return u.add(C),()=>{u.delete(C)}},setFanout(C){h=C},follow(C){o=C},view(C,G){let y=c;c=C;try{return G()}finally{c=y}}};function b(){if(!o||i)return n;i=!0;let C;try{C=o(n)}finally{i=!1}if(!C)return n;if(s?.state===n&&s.over===C)return s.result;let G=n;for(let y in C)if(!Pn(n[y],C[y])){G={...n,...C};break}return s={state:n,over:C,result:G},G}function T(C,G,y,m){y||r++,m||a++;let x=M=>M(y,m,C);u.forEach(x);for(let[M,g]of f)(!C.length||C.some(W=>!Object.hasOwn(M,W)))&&g.forEach(x);h?.(C,G,x)}return nr.set(v,{state:()=>n,renders:()=>r,writes:()=>a,touch:()=>T([],n,!1,!1),skipping:f}),v}var nr=new WeakMap;function di(e,t,n){return Qc(nr.get(e).skipping,t,n)}function Qc(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var Cr=e=>nr.get(e).state();var ca=e=>nr.get(e).renders(),fi=(e,t)=>{nr.set(e,nr.get(t))},hi=e=>nr.get(e).touch();var Jn=e=>e.owner,An=e=>Jn(e).slots[e.slot],mr=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),pi=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function bi(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:a}=e;a.released.length||queueMicrotask(()=>vi(a)),a.released.push(e)}}function wi(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>vi(t)),t.released.push(e)}function vi(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function Ar(e,t=e.props,n=e.store.get()){let r=An(e),a=mr(e,t),o=r.attrs?.(n,a),s=r.role,i=typeof s=="function"?s(n,a):s;$t&&(e.slot,Jn(e).label,e.id,r.live?.read(n,a),void 0);let{name:c}=Jn(e),u={"data-slot":e.slot==="root"?c:`${c}-${e.slot}`,...s===void 0?void 0:{role:i},...o};return s!==void 0&&(u.role=i),ru(e,u)}var eu=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function Za(e,t){let n;for(let r in e)e[r]!==void 0&&eu.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}function ua(e,t=e.props,n=e.store.get()){return An(e).state?.(n,mr(e,t))??{}}function Lr(e,t=e.props,n=e.store.get()){return An(e).present?.(n,mr(e,t))??!0}var Ja=e=>An(e).direct?.names,Qa=(e,t=e.props)=>An(e).selects?.selection(e,t)??"";var tu={};function eo(e,t,n=e.props){let r=An(e).selects,a=[bi(e),r?r.subscribe(e,t,n):di(e.store,tu,t)];return()=>a.forEach(o=>o())}function da(e){let{on:t,press:n}=An(e),r={};for(let a in t){let o=t[a];r[a]=s=>{s.defaultPrevented||lu(s)||(Jn(e).sleeping?.wake(),o(s,pi(e)))}}return typeof n=="function"&&!r.click&&(r.click=a=>{a.defaultPrevented||(Jn(e).sleeping?.wake(),n(pi(e),a))}),r}function to(e,t){e.props!==t&&(e.props=t,no(e))}function no(e){e.propsListeners?.forEach(t=>t())}var mi=new WeakMap;function nu(e){let t=An(e),n=mi.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),mr(e,e.props)),mi.set(t,n)),n}function xi(e,t,n={by:"core"}){let r=e,{parts:a}=r.owner,o=`${e.slot}:${e.key}`;if(!e.el&&(a.get(o)??r)===r&&(a.delete(o),a.set(o,r)),$t){yi(e,e.el,t);let{focus:v}=An(e);typeof v=="function"&&v(e.store.get(),mr(e,e.props)),e.slot,Jn(e).label,e.id}let s={};e.el=t,r.binding=s;let i=[bi(r)];nu(e)&&ai(t.ownerDocument);for(let[v,b]of Object.entries(da(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(v))&&i.push(si(t,v,b));let c=An(e);c.live&&i.push(c.live.attach(e,t)),n.by==="framework"&&c.direct&&i.push(c.direct.attach(e,t));let u=c.asleep?.(t,e);u&&i.push(u);let f=()=>{let v=c.bind?.(t,e);v&&i.push(v)},{sleeping:h}=r.owner;return h&&c.bind?(h.binds.add(f),i.push(()=>h.binds.delete(f))):f(),c.attrs&&typeof MutationObserver<"u"&&i.push(ou(r,t)),()=>{i.forEach(v=>v()),r.binding===s&&(e.el=r.binding=void 0,r.own!==void 0&&ja(r))}}function yi(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:a}=Jn(e);for(let o of r.values())if(o.el===t)return;`${e.slot}${e.key}`,e.id})}function fa(e,t){let n=e;if(n.ref)return n.ref;let r=null,a=()=>{};return n.ref=o=>{o!==r&&($t&&o&&yi(e,r,o),a(),r=o,a=o?xi(e,o,t):()=>{})}}var gi=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],ki=e=>An(e).attrs?.(e.store.get(),mr(e,{...e.props,id:void 0})).id;function ru(e,t){let{owner:n}=e;if(!n.named?.size||!gi.some(o=>t[o]))return t;let r=au(n,e.store);if(!r.size)return t;let a={...t};for(let o of gi){let s=a[o];s&&(a[o]=s.split(" ").map(i=>r.get(i)??i).join(" "))}return a}function au(e,t){let n=ca(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let a of e.named){let o=ki(a);o!==void 0&&o!==a.own&&r.set(o,a.own)}return e.aliases={version:n,map:r},r}function ou(e,t){(t.hasAttribute("id")||e.own!==void 0)&&ja(e);let n=new MutationObserver(()=>ja(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function ja(e){let{owner:t}=e;t.unread||(t.unread=new Set,ti(()=>su(t,e.store))),t.unread.add(e)}function su(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let a of n)r=Si(a,a.el&&iu(a.el))||r;r&&hi(t)}var iu=e=>e.localName==="form"?e.getAttribute("id"):e.id;function ro(e,t){e.el||typeof t!="string"||!An(e).attrs||Si(e,t)&&(Jn(e).renamed=!0)}function Si(e,t){let n=ki(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:a}=e;return e.own=r,a.named??=new Set,r===void 0?a.named.delete(e):a.named.add(e),a.aliases=void 0,n!==void 0}function lu(e){return(e.type==="keydown"||e.type==="keyup")&&ii(e)}var ao={},Pr=new Set,cu=new WeakMap;function Mi(e,t,n){let r,a,o=()=>{r?.(),r=void 0,a&&Pr.delete(a),a=void 0};sa(()=>{if(ao.add)r=ao.add(e,t,n);else if(typeof document<"u"&&(Pr.add(a=new WeakRef(e)),cu.set(e,()=>r=ao.add?.(e,t,n)),Pr.size%1e3===0))for(let s of Pr)s.deref()||Pr.delete(s);return o})}function Ri(e){let t=e.slots(s=>s),n=e.name,r=e.label??n;$t&&void 0;let a=s=>{let i=s,c=s.id,u=ui({...e.state(i),...e.sync?.(i)},e.live??[]),f=[],h=[],v={component:r,id:c},b=$t?(e.controlled??["open","value","checked"]).filter(P=>P in u.get()):[];$t&&void 0;let T=Object.create($t?Fs(t,v):t),C=new Set;function G(P){C.has(P)||(C.add(P),Object.assign(T,P.slots),Q(),P.extend?.(Z))}let y={name:n,label:r,slots:T,parts:new Map,released:[]},{parts:m}=y;function x(P={}){return P.id??(P.value==null?"":String(P.value))}let M;function g(P,B={},V=!1){let q=x(B),Re=`${P}:${q}`,ve=m.get(Re);if(!ve)m.set(Re,ve={slot:P,key:q,id:c,get api(){return Z},store:u,props:B,el:void 0,owner:y,leases:0}),V&&wi(ve);else if(V)return ve;return ve.props=B,no(ve),ve}function W(P,B){if(B===void 0){for(let q of m.values())if(q.slot===P&&q.el?.isConnected)return q.el;return}let V=m.get(`${P}:${B}`)?.el;return V?.isConnected?V:void 0}let J={id:c,label:r,store:u,options:()=>i,onOptions:P=>h.push(P),onDestroy:P=>f.push(P),parts:()=>m.values(),element:W,props:(P,B="")=>{let V=M?.[P];return V&&x(V)===B?V:m.get(`${P}:${B}`)?.props}},Z;function ie(){if(Z=e.api(J),Qs(J,Z),$t)for(let P of e.agent?.actions??[])typeof Z[P]!="function"&&(`${P}`,void 0)}function Q(){let{sleeping:P}=y;if(P){y.sleeping=void 0,Ys(ee,ie);for(let B of[...P.binds])B()}}e.asleep?.(i)?y.sleeping={wake:Q,binds:new Set}:ie();let ye=!1,j=!1,N=!1,ae=(P,B)=>ei(u,P,e.sync?.(P),B),ee={types:void 0,name:n,id:c,get:u.get,subscribe:u.subscribe,get api(){return Q(),Z},part:g,use:G,preview(P){let B=ae({...P,id:c},u.get()),V=u.get();for(let q in B)if(!Pn(V[q],B[q]))return{...V,...B}},view(P,B,V){let q=M;M=V;try{return u.view(P,B)}finally{M=q}},setOptions(P){let B=Cr(u),V=P.id===c?P:{...P,id:c},q=$t&&j?ae(V,B):void 0;i=V,$t&&void 0,y.sleeping&&!e.asleep(i)&&Q();let Re=ae(i,B);if($t&&q){let z=du(q,Re);z.length&&({...v},void 0)}let ve;ye=!0;try{for(let X of h)ve=X(i,Re)??ve;let z=Cr(u)===B?Re:ae(i,Cr(u));z&&jn(ve,()=>u.set(z,!0))}finally{ye=!1}},startState:P=>e.state({...P,id:c}),follow(P){j=!0;let B,V,q=(Re=Cr(u),ve)=>{if(ve)return ae({...ve,id:c},Re);if(N)return V;let z=P();return(B?.options!==z||B.state!==Re)&&(B={options:z,state:Re},V=ae({...z,id:c},Re)),V};return u.follow(q),$t&&u.subscribe((Re,ve,z)=>{ye&&!ve&&!Ns()&&({...v,keys:[...z]},void 0)}),q},destroy(){N||(N=!0,js(ee),Vs(()=>f.forEach(P=>P())),$t&&({...v},void 0))}};return fi(ee,u),Mi(ee,m,e),$t&&({...v},void 0),ee},o=s=>Ks(()=>a(s));return Object.defineProperty(o,"name",{value:n}),Object.assign(o,{options:e.options,slots:t})}function du(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(o=>!Pn(n[o],r[o]))}var Ei=new WeakMap;function oo(e){let t=Ei.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,o.props??{}]))},Ei.set(e,t)}return t}var Fr=e=>ca(e);function hu(e,t,n,r,a){$t&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${a})`)}function Ti(e,t,n,r){let a=r.source??na(r.reason);$t&&(e.label,e.id,r.reason,void 0),hu(e,t,n,r.reason,a)}var lo="pointer",so=!1,Ci=!1;var co=!1,Nr="mouse",io=!1,pu=()=>io=!1,ha=null,mu=()=>ha=null;function Pi(e){e.key!=="Enter"&&e.key!==" "||(ha=e.target,setTimeout(mu))}function gu(e){Pi(e),co=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(lo="keyboard")}function Ai(e){if(lo="pointer",co=!1,!("pointerType"in e)){io||(Nr="touch");return}io=!0,setTimeout(pu);let t=e.pointerType;Nr=Bi(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function Fi(){so||typeof document>"u"||(so=!0,document.addEventListener("keydown",gu,!0),document.addEventListener("keyup",Pi,!0),document.addEventListener("pointerdown",Ai,!0),document.addEventListener("touchstart",Ai,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(co=!0)}))}function Ni(){so||Ci||(Ci=!0,queueMicrotask(Fi))}function Bi(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function bu(e){return e.detail>0?Nr:!!ha&&ha.contains(e.target)?"keyboard":"virtual"}var Li=()=>lo==="keyboard"?"keyboard":Nr;function zi(e){if(Fi(),!e)return Li();if(!ta(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return bu(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?Bi(e)?"virtual":t:"button"in e?Nr:Li()}var wu=(e,t)=>na(e,t&&(()=>zi(t)));function Di(){return Ni(),wu}function vu(e){let{store:t,options:n}=e,r=Di(),a=(o,s,i)=>{Pn(t.get()[o],s)||(t.set({[o]:s}),Ti(e,o,s,{reason:"action",source:i}))};return Os(e,()=>t.get().pending),{internal:{press(o,s=i=>n().action?.(o,i)){let i=t.get();if(pr(i)||i.pending)return o?.preventDefault();let c=r("action",o);a("error",void 0,c),Is(s,c,{pending:u=>a("pending",u,c),done:()=>{},failed:u=>a("error",u,c)})}}}}var xu=vu,yu=Ri({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>xu(e),slots:e=>({root:e({...Gs(t=>t.element),focus:"tab-stop",state:t=>({disabled:pr(t),pending:t.pending,error:t.error}),attrs:t=>({...$s(t.element,{type:t.type,disabled:pr(t),focusable:t.focusableWhenDisabled}),...t.pending&&!pr(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":pr(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>Us(t,n),keyup:(t,{el:n})=>Hs(t,n)},bind(t,{store:n}){return n.set({element:aa(t)}),Ps(t,n)}})})}),_i=yu;var lt=No(require("react"),1);var pa=No(require("react"),1);function ku(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function fo(...e){let t={};for(let n of e)for(let r in n){let a=n[r];if(a===void 0)continue;let o=t[r];o===void 0?t[r]=a:r==="className"&&o?t.className=`${o} ${a}`:r==="style"&&o?t.style=Su(o,a):r==="ref"&&o?t.ref=Oi(o,a):/^on[A-Z]/.test(r)&&typeof o=="function"&&typeof a=="function"?t[r]=(...s)=>{a(...s),ku(s[0])||o(...s)}:t[r]=a}return t}function Su(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,a)=>typeof r=="function"?r(a):r;return r=>({...n(e,r),...n(t,r)})}var Ii=new WeakMap;function uo(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function Oi(e,t){if(!e||!t)return e??t;let n=Ii.get(e);n||Ii.set(e,n=new WeakMap);let r=n.get(t);return r||(r=a=>{let o=[uo(e,a),uo(t,a)];return()=>o.forEach((s,i)=>typeof s=="function"?s():uo(i?t:e,null))},n.set(t,r)),r}function ho(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function ma(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let a=ho(n);return a?pa.cloneElement(a,fo(t,a.props)):pa.createElement(e,t)}var Ui=require("react/jsx-runtime"),Hi=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),Xi={class:"className",for:"htmlFor",checked:"defaultChecked",...Hi("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},Mu=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),ga=new Map;function Eu(e){let t=ga.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let a=n.slice(0,r).trim();t[a.startsWith("--")?a:a.replace(/-(\w)/g,(o,s)=>s.toUpperCase())]=n.slice(r+1).trim()}return ga.size>=500&&ga.clear(),ga.set(e,t),t}var qi=Object.assign(Hi("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),Vi={by:"framework",attaches:Object.keys(qi)};function Ru(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[Xi[n]??n]=Mu.has(n)?!0:n==="style"?Eu(r):r)}return t}function Ki(e,t){let n=`ui-sdk-${lt.useId()}`,r=(T={})=>Ha(()=>e({...t,...T,controller:void 0,id:n})),[a,o]=lt.useState(()=>r());lt.useLayoutEffect(()=>Er(a),[a]);let s={...t,id:n},i=Au(t),c=a.get(),u=go(i,()=>a.preview(s)),f=u&&{options:s,outers:i,base:c,state:u,handed:!1,pending:new Set};lt.useLayoutEffect(()=>{Tu(a,s,f,i)});let h=lt.useRef({mounted:0,destroyed:!1});lt.useEffect(()=>{let T=h.current;return T.mounted++,Br.delete(a),Gi?.unregister(T),T.destroyed&&(T.destroyed=!1,o(r(Fu(e,a,t)))),()=>{T.mounted--,queueMicrotask(()=>{if(T.mounted||T.destroyed)return;Tr(a);let C=()=>{T.destroyed=!0,a.destroy()};wo.has(a)?vo(a)?Pu(a,C):C():Gi?.register(T,a,T)})}},[a]),lt.useEffect(()=>Xa());let v=lt.useMemo(()=>({primitive:e,instance:a,get state(){return bo(this)},get api(){return a.api}}),[a]);if(!f)return v;let b=Lu(v,{});return zr.set(b,f),b}var zr=new WeakMap,ba;function Tu(e,t,n,r){n&&(n.handed=!0);let a=ba;ba=n;try{go(r,()=>e.setOptions(t))}finally{ba=a}}var Cu=new WeakMap;function Au(e){let t;for(let n in e){let r=Cu.get(e[n]);r&&(t??=[]).push(r)}return t}function go(e,t){if(!e)return t();let n=t;for(let r of e){let a=n;n=()=>wa(r,a)}return n()}function Lu(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>bo(n),enumerable:!0}}),r=zr.get(e);return r&&zr.set(n,r),n}function bo(e){let{instance:t}=e,n=t.get(),r=zr.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=go(r.outers,()=>t.preview(r.options))),r.state??n)}function wa(e,t,n){let r=bo(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var wo=new WeakMap,vo=e=>!!wo.get(e)?.isConnected,Gi=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),Br=new Map,po;function Pu(e,t){Br.set(e,t),po??=setInterval(()=>{for(let[n,r]of Br)vo(n)||(Br.delete(n),r());Br.size||(clearInterval(po),po=void 0)},1e3)}function Fu(e,t,n){let r=oo(e).options,a=t.get(),o={};for(let s in a){let i=`default${s[0].toUpperCase()}${s.slice(1)}`;i in r&&n[s]===void 0&&(o[i]=a[s])}return o}var $i=new WeakMap;function Nu(e){let t=$i.get(e);if(t)return t;let n=fa(e,Vi),r=!1;return t=a=>{if(r=!a,a)return n(a);queueMicrotask(()=>{r&&n(null)})},$i.set(e,t),t}function Bu(e,t,n,r){ro(e,n.id);let a={};for(let[s,i]of Object.entries(da(e))){let c=qi[s];c&&(a[c]=u=>{i(u.nativeEvent),u.nativeEvent.defaultPrevented&&!u.isDefaultPrevented()&&u.preventDefault()})}let o=Za(Ar(e,t,r),s=>n[Xi[s]??s]!=null);return fo(a,n,Ru(o),{id:n.id,ref:Nu(e)})}function zu(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>e[a]===t[a]||n.includes(a))}var mo=new WeakMap;function Du(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!Pn(e[n],t[n]))return!0;return!1}function _u(e,t,n,r){let{instance:a}=e,[,o]=lt.useReducer(b=>b+1,0),s=a.part(t,n,!0),i=wa(e,b=>({handle:e,around:r,props:n,snapshot:ua(s,n,b),read:new Set,attrs:Ar(s,n,b),present:Lr(s,n,b),version:Fr(a)}),r),c=new Proxy(i.snapshot,{get(b,T){return typeof T=="string"&&i.read.add(T),b[T]}}),u=lt.useRef(i),f=zr.get(e);f&&!f.handed&&f.pending.add(u);let h=lt.useCallback((b,T=!1)=>{let C=u.current;wa(C.handle,y=>{if(C.read.size){let x=ua(s,C.props,y);for(let M of C.read)if(!Ya(x[M],C.snapshot[M]))return C.snapshot=x,!0}let m=Lr(s,C.props,y);return m!==C.present?!0:Fr(a)===C.version&&!T?!1:(C.version=Fr(a),m&&!zu(Ar(s,C.props,y),C.attrs,b?void 0:Ja(s)))},C.around)&&o()},[a,s]);lt.useLayoutEffect(()=>{let b=s.props!==n&&Du(s.props,n);to(s,n),f?.pending.delete(u),s.el&&!vo(a)&&wo.set(a,s.el),u.current=i,h(!0),b&&mo.get(a)?.forEach(T=>T())});let v=Qa(s,n);return lt.useLayoutEffect(()=>{let b=()=>h(!0,!0),T=mo.get(a);T||mo.set(a,T=new Set),T.add(b);let C=eo(s,()=>{ba?.pending.has(u)||h(!1)},u.current.props);return()=>{T.delete(b),C()}},[s,v,h]),c}var Wi=new WeakMap;function Iu(e){let t=Wi.get(e);return t||Wi.set(e,t={context:lt.createContext(null),provides:new Set,keyed:new Set}),t}function Yi(e,t,n,r={},a="div"){let o=typeof e=="function"?e:e.primitive,{context:s,provides:i,keyed:c}=Iu(o),u=lt.useContext(s),f=typeof e=="function"?u?.handle:e;if(!f)throw new Error(`The ${o.name} ${t} part must be used inside its root.`);let{render:h,...v}=r,b=lt.useMemo(()=>({handle:f,around:{}}),[f]),T=u?.handle===f?u:b,C=c.has(t)?{...n,value:n.id}:n,G=i.has(t)?{handle:f,around:{...T.around,[t]:C},shown:{...T.shown,[t]:n}}:T,y=_u(f,t,n,G.shown),m=f.instance.part(t,n,!0);lt.useLayoutEffect(()=>()=>fa(m,Vi)(null),[m]);let x=wa(f,g=>{if(!Lr(m,n,g))return;let W=ho(h),J=lt.isValidElement(W)?W.props.id:void 0,Z=J===void 0?v:{...v,id:J};return Bu(m,n,Z,g)},G.shown),M=x?ma(a,x,h,y):null;return G===u?M:(0,Ui.jsx)(s.Provider,{value:G,children:M})}function ji({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a,onClick:o,render:s,...i}){let c=Ki(_i,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a}),u=f=>{c.api.internal.press(f.nativeEvent,h=>o?.(f,h)),f.nativeEvent.defaultPrevented&&!f.isDefaultPrevented()&&f.preventDefault()};return Yi(c,"root",{},{...i,render:(f,h)=>ma("button",{...f,onClick:u},s,h)},"button")}var Dr=require("react");var On=require("react/jsx-runtime"),Ou={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},Gu={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function jt({children:e,material:t="clear",size:n="md",icon:r,iconPosition:a="end",tint:o,pull:s=!0,asChild:i=!1,tempo:c,className:u="",type:f="button",...h}){let v=i?`${Dr.Children.only(e).props.className??""} ${u}`:u,T=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(v)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Ou[n]} ${Gu[t]}`,C=G=>(0,On.jsxs)(On.Fragment,{children:[(0,On.jsx)(lr,{material:t,tint:o,pull:s}),r&&a==="start"&&(0,On.jsx)(kr,{children:r}),(0,On.jsx)(kr,{children:G}),r&&a==="end"&&(0,On.jsx)(kr,{children:r})]});if(i){let G=Dr.Children.only(e);return(0,Dr.cloneElement)(G,{...h,"data-glass-host":"","data-glass-tempo":c,className:`${T} ${G.props.className??""} ${u}`},C(G.props.children))}return(0,On.jsx)(ji,{"data-glass-host":"","data-glass-tempo":c,type:f,className:`${T} ${u}`,...h,children:C(e)})}var dn=require("react");var st=require("react/jsx-runtime"),So=80,va={speed:.6,from:.5,window:80},xa=So*1.35/120,Zi=.12,$u=.2,Wu=.12,Uu={omega:17,zeta:.8},Hu=.2,Xu=.74,qu=.043,Vu=1.35,Ku=.8,Yu={omega:24,zeta:.32},ju=.78,xo=16,Zu=.75,Ju=1.15,Qu=.2,ed=.6,td="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",nd=.8,rd=6,ya="inset(8px 0 round 999px)",ad=.9,od=4200,_r={seconds:2,spread:2,reach:75},sd=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*_r.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},id=.6,ld={omega:18,zeta:1},yo={omega:40,zeta:1},cd={omega:20,zeta:1},ud={omega:30,zeta:1},Ji=.25,Qi=4,dd=.75,fd=.09,el=.12,hd=29,pd=18.7,md=.99,gd={omega:13.4,zeta:1},bd={omega:22,zeta:.75},wd={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},Mo={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},vd=[9.5,5.5,16,12,9.5,18.5],xd=[4.5,12.75,10.5,18.75,19.5,5.25],ko=e=>{let t=vd.map((n,r)=>+it(n,xd[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},yd=()=>(0,st.jsx)("svg",{...Mo,strokeWidth:"2.5","data-glass-spin":"",children:(0,st.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function Eo({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:a,errorLabel:o,threshold:s=.9,resetAfter:i=0,hint:c=!0,shimmer:u=!0,icon:f,size:h="md",fillClassName:v="bg-[#3291FF] text-white",fill:b=!0,mirror:T=!1,disabled:C=!1,className:G=""}){let y=wd[h],[m,x]=(0,dn.useState)("idle"),[M,g]=(0,dn.useState)(!1),[W,J]=(0,dn.useState)(!1),Z=(0,dn.useRef)(null),ie=(0,dn.useRef)(null),Q=(0,dn.useRef)(null),ye=(0,dn.useRef)(!0),j=(0,dn.useRef)(""),N=z=>{x("idle"),g(z),Q.current?.unlock()},ae=async()=>{J(!0),g(!1),x("pending");try{await t(),ye.current&&x("success")}catch(z){ye.current&&N(!0),n?.(z)}},ee=M?o??e:e,P=u&&!M&&!C,B=(0,dn.useRef)({run:ae,threshold:s,hint:c,disabled:C,state:m,fill:b,mirror:T,shimmers:P});B.current={run:ae,threshold:s,hint:c,disabled:C,state:m,fill:b,mirror:T,shimmers:P},(0,dn.useEffect)(()=>(ye.current=!0,()=>{ye.current=!1}),[]),(0,dn.useEffect)(()=>Q.current?.wake(),[m,P]),(0,dn.useEffect)(()=>{if(m!=="success"||!i)return;let z=setTimeout(()=>N(!1),i);return()=>clearTimeout(z)},[m,i]),(0,dn.useEffect)(()=>{let z=Z.current,X=ie.current,me=X?.getContext("2d");if(!z||!X||!me)return;let xe=H=>z.querySelector(`[data-glass-slide="${H}"]`),E=xe("track"),ke=xe("bed"),Te=xe("label"),Me=xe("fill"),Je=xe("copy"),Ce=xe("status"),rt=xe("thumb"),ft=xe("disc"),_=xe("done"),Wt=xe("mark"),I=xe("glyph"),te=xe("spinner"),Ae=xe("check");if(!E||!ke||!Te||!Me||!Je||!Ce||!rt||!ft||!_||!Wt||!te||!Ae)return;let Be=Wt.querySelector('[data-glass-slide="ink"]'),We=Ae.querySelector("path"),Xe=Xn(),yt=window.matchMedia("(prefers-reduced-motion: reduce)"),Ut=0,je=0,De=0,ht=0,Ze=1,ct=[1,1,1],Nt=[.2,.57,1],Pt=[1,1,1],Ee="none",ut=B.current.state!=="idle",kt=ut,fn=!1,Bt=0,xn=0,hn=-1,F=[],ge=0,se=0,Ne=!1,Fe=!1,qe="",ce={x:0,v:0},he={x:0,v:0},ue=1,at=1,St=0,pn={x:0,v:0},Zt=8,Se=8,zt=!1,bt="",pt=!1,Ft=!1,Mt={x:0,v:0},Dt={x:ut?1:0,v:0},rn={x:0,v:0},Jt={x:0,v:0},Ht={x:0,v:0},yn={x:0,v:0},qt={x:0,v:0},En={x:0,v:0},Vt=B.current.state==="success",Kt="",Fn=!1,Ue=!1,Et=[],Gn=()=>{let H=xe("band"),D=H?.firstElementChild,re=!!H&&!!D&&B.current.shimmers&&L.visible&&!Fn&&!yt.matches;if(re===Ue||(Ue=re,Et.forEach(oe=>oe.cancel()),Et=[],!re||!H||!D))return;let be=`translateX(${_r.reach}%)`,_e=`translateX(${-_r.reach}%)`,He={duration:_r.seconds*1e3,iterations:1/0};Et=[H.animate({transform:[_e,be]},He),D.animate({transform:[be,_e]},He)]},Rn=null,$n=null,Nn="",Bn=()=>void(Nn=""),Wn=(H,D)=>{let re=Ue?xe("band"):null,be=re?.firstElementChild;if(!re||!be)return;let _e=be.getBoundingClientRect(),He=re.getBoundingClientRect(),oe=Math.ceil(_e.width),Qe=Math.ceil(_e.height),Le=(Rn??=document.createElement("canvas")).getContext("2d"),le=($n??=document.createElement("canvas")).getContext("2d");if(!Le||!le||!oe||!Qe)return;let Ie=Math.min(2,window.devicePixelRatio||1);Rn.width=Math.ceil(oe*Ie),Rn.height=Math.ceil(Qe*Ie);let pe=getComputedStyle(be),ze=`${oe}|${Qe}|${Ie}|${be.textContent}|${pe.color}|${pe.font}|${pe.letterSpacing}|${pe.textTransform}|${pe.direction}|${document.documentElement.lang}`;ze!==Nn&&(Nn=ze,$n.width=Rn.width,$n.height=Rn.height,le.setTransform(Ie,0,0,Ie,0,0),_n(le,be,{origin:_e})),Le.drawImage($n,0,0),Le.setTransform(Ie,0,0,Ie,0,0);let Ke=He.left+He.width/2-_e.left,Oe=_r.spread*(be.textContent??"").length,Ve=Le.createLinearGradient(Ke-Oe,0,Ke+Oe,0);if(Ve.addColorStop(0,"rgba(0,0,0,0)"),Ve.addColorStop(.5,"#000"),Ve.addColorStop(1,"rgba(0,0,0,0)"),Le.globalCompositeOperation="destination-in",Le.fillStyle=Ve,Le.fillRect(0,0,oe,Qe),H.save(),bt!=="hidden"){let an=Me.getBoundingClientRect().right-D.left;H.beginPath(),H.rect(an,-1e4,2e4,2e4),H.clip()}H.globalAlpha=Number(Te.style.opacity||1),H.drawImage(Rn,_e.left-D.left,_e.top-D.top,oe,Qe),H.restore()},l=()=>{if(Ut=z.offsetWidth,je=z.offsetHeight,De=rt.offsetWidth,ht=(je-De)/2,Ze=Math.max(1,Ut-je),Zt=Math.max(0,-ke.offsetTop),Se=Math.max(0,ht-Me.offsetTop),z.style.setProperty("--glass-slide-ink",getComputedStyle(Me).color),Je.style.width=`${Ut-je}px`,kt&&Ee==="none"&&(ce.x=he.x=Ze),Xe){let H=Xe.resolveColor(getComputedStyle(ft).backgroundColor);ct=[H[0],H[1],H[2]];let D=Xe.resolveColor(getComputedStyle(_).backgroundColor);Nt=[D[0],D[1],D[2]];let re=Xe.resolveColor(Kn(z.parentElement));Pt=[re[0],re[1],re[2]]}},d=()=>{let H=U(ce.x/Ze),D=U(Dt.x),re=D*Ze,be=De/2,_e=Ee==="drag"?0:Math.max(0,-ce.x),He=Math.min(Qu,Ju*_e/De),oe=Math.max(ce.x,-(ht+be*He));St=oe;let Qe=Math.min(0,St+be*He),Le=Math.max(0,he.x-re-Qe),le=Math.max(0,St-re-Qe),Ie=le-Le,pe=12*H,ze=U(Math.abs(ce.v)/(22*De)),Ke=Math.min(xo,Zu*Math.min(ht,Math.max(0,-oe))),Oe=Math.min(xo,ju*Math.max(0,oe-Ze));ue=(1+$u*ze)*(1-He)*(1+el*qt.x),at=(1-Wu*ze)*(1+ed*He)*(1+el*En.x),ft.style.scale=Math.abs(ue-1)>.004||Math.abs(at-1)>.004?`${ue.toFixed(3)} ${at.toFixed(3)}`:"";let Ve=String(+((1-.7*H)*(1-Mn(0,1/3,D))).toFixed(3)),an=Math.max(0,pn.x)*qu*je*(1+Ku*ze),on=Vu*De/2;rt.style.translate=`${St.toFixed(2)}px`,E.style.left=`${(re-Ke).toFixed(2)}px`,E.style.right=`${(-Oe).toFixed(2)}px`,Me.style.translate=`${(re+Qe).toFixed(2)}px`,Me.style.width=`${(Math.max(Le,le)+De).toFixed(2)}px`;let mn=an*nd;if(Ie>.5||mn>.02){let ot=Le+be,Sn=le+be,mt=Dn=>mn*Math.exp(-(((Dn-Sn)/on)**2)),Y=Math.max(1,Math.round((ot-be)/6)),dt="",tt="";for(let Dn=0;Dn<=Y;Dn++){let qn=be+(ot-be)*Dn/Y,br=mt(qn);dt+=`L${qn.toFixed(1)} ${(Se-br).toFixed(2)}`,tt=`L${qn.toFixed(1)} ${(Se+De+br).toFixed(2)}${tt}`}let et=ot,wn="",It="";if(Ie>.5){let Dn=Math.min(Hu*Ie,Xu*be),qn=(ot+Ie/2).toFixed(1),br=(Se+Dn).toFixed(2),Lo=(Se+De-Dn).toFixed(2);wn=`C${qn} ${br} ${qn} ${br} ${Sn.toFixed(1)} ${(Se-mt(Sn)).toFixed(2)}`,It=`C${qn} ${Lo} ${qn} ${Lo} ${ot.toFixed(1)} ${(Se+De+mt(ot)).toFixed(2)}`,et=Sn}let sn=mt(be),ar=mt(et),gr=Dn=>`A${be} ${(be+Dn).toFixed(2)} 0 0 1 `;Me.style.clipPath=`path('M${be} ${(Se-sn).toFixed(2)}${dt}${wn}${gr(ar)}${et.toFixed(1)} ${(Se+De+ar).toFixed(2)}${It}${tt}${gr(sn)}${be} ${(Se-sn).toFixed(2)}Z')`,zt=!0}else zt&&(Me.style.clipPath=ya,zt=!1);let Tn=Math.max(Le,le)-.5,zn=B.current.fill?it(Fe?U(Mt.x):0,1,U(Tn/rd)):0,Xt=zn<.01?"hidden":zn>.99?"":String(+zn.toFixed(3));Xt!==bt&&(bt=Xt,Me.style.visibility=Xt==="hidden"?"hidden":"",Me.style.opacity=Xt==="hidden"?"":Xt);let Ye=Ut-re+Ke+Oe;if(an>.02&&Ye-je>1){let ot=je/2,Sn=ht+St+De/2-re+Ke,mt=sn=>an*Math.exp(-(((sn-Sn)/on)**2)),Y=Math.max(2,Math.round((Ye-je)/6)),dt="",tt="";for(let sn=0;sn<=Y;sn++){let ar=ot+(Ye-je)*sn/Y,gr=mt(ar);dt+=`L${ar.toFixed(1)} ${(Zt-gr).toFixed(2)}`,tt=`L${ar.toFixed(1)} ${(Zt+je+gr).toFixed(2)}${tt}`}let et=mt(ot),wn=mt(Ye-ot),It=sn=>`A${ot} ${(ot+sn).toFixed(2)} 0 0 1 `;ke.style.clipPath=`path('M${ot} ${(Zt-et).toFixed(2)}${dt}${It(wn)}${(Ye-ot).toFixed(1)} ${(Zt+je+wn).toFixed(2)}${tt}${It(et)}${ot} ${(Zt-et).toFixed(2)}Z')`,Ft=!0}else Ft&&(ke.style.clipPath=ya,Ft=!1);Te.style.translate=`${pe.toFixed(2)}px`,Te.style.opacity=Ve,Fn=+Ve<.01,Je.style.translate=`${(pe-re-Qe).toFixed(2)}px`,Je.style.opacity=Ve,Ce.style.opacity=String(+Mn(.5,1,D).toFixed(3));let gn=+U(rn.x).toFixed(3),bn=+U(Jt.x).toFixed(3),kn=+U(Ht.x).toFixed(3),Qt=+U(yn.x).toFixed(3),_t=`${gn} ${bn} ${kn} ${Qt} ${Fe}`;if(_t!==Kt){if(Kt=_t,_.style.opacity=Fe?"0":String(+Math.sqrt(bn).toFixed(3)),ke.style.opacity=bn>0?String(+(1-bn).toFixed(3)):"",ft.style.opacity=bn>0&&!Fe?String(+(1-bn).toFixed(3)):"",Wt.style.opacity=String(+((1-gn)*(1-Qt)).toFixed(3)),te.style.opacity=String(gn),Ae.style.opacity=String(+((1-gn)*Qt).toFixed(3)),Be&&We){let ot=ko(kn);Be.setAttribute("d",ot),We.setAttribute("d",ot)}else if(I){let ot=Qt>0&&Qt<1;I.style.scale=ot?String(+it(1,Ji,Qt).toFixed(3)):"",I.style.filter=ot?`blur(${+(Qi*Qt).toFixed(2)}px)`:"",Ae.style.scale=ot?String(+it(Ji,1,Qt).toFixed(3)):"",Ae.style.filter=ot?`blur(${+(Qi*(1-Qt)).toFixed(2)}px)`:""}}let Tt=String(Math.round(H*100));Tt!==qe&&z.setAttribute("aria-valuenow",qe=Tt)},R=()=>{Fe&&(Fe=!1,Mt.x=Mt.v=0,delete z.dataset.glassMoving,delete z.dataset.glassTraveling,L.dirty=!0)},k=()=>{Fe||!Xe||!L.visible||yt.matches||(l(),Fe=!0)},p=()=>{ut=!0,Ee="none",z.style.cursor=""},S=(H,D)=>{let re=ut?Ze:0;Ee==="drag"?re=Bt<0?ht*Bt/(De/2-Bt):Math.min(Bt,Ze):Ee==="keys"?re=se*Ze:Ee==="hold"&&(ge=D?1:Math.min(1,ge+H/ad),re=ge*Ze,ge>=1&&p());let be=!1;if(D)ce.x=he.x=re,ce.v=he.v=pn.x=pn.v=0,R();else{let Oe=Ee==="drag"||Ee==="hold";Ee!=="none"&&(pt=!1);let Ve=Lt(ce,re,Oe?en.drag:pt?bd:en.slide,H);Ve||(pt=!1);let an=Fe&&(Oe||Math.abs(ce.x-re)>De*.06),on=Fe&&Lt(Mt,an?1:0,en.press,H);if(Fe){let zn=ut&&Ee==="none"&&!B.current.fill&&Mt.x>.5;!an&&!zn?delete z.dataset.glassTraveling:"glassMoving"in z.dataset&&(z.dataset.glassTraveling="")}let mn=Lt(he,ce.x,Uu,H),Tn=Lt(pn,Oe?1:0,Yu,H);be=Ve||on||mn||Tn}ut&&!kt&&!fn&&Math.abs(ce.x-Ze)<=De*.06&&(kt=!0,Ne=!0,B.current.run());let _e=kt?1:0,He=!1;D?(Dt.x=_e,Dt.v=0):He=Lt(Dt,_e,gd,H);let oe=!1;fn&&Dt.x<=fd&&(fn=ut=!1,oe=pt=!0);let Qe=B.current.state,Le=Qe==="success"&&Ee==="none"&&Dt.x>md;Le&&!Vt&&!D&&(qt.v+=hd,En.v+=pd,Xe?.light(L,{on:ft,press:!0,brief:!0})),Vt=Le;let le=Qe==="pending"&&Dt.x>id?1:0,Ie=Le||Qe!=="success"&&Jt.x>.5&&Dt.x>dd?1:0,pe=Le?1:0,ze=!1;if(D)rn.x=le,Jt.x=yn.x=Ie,Ht.x=pe,qt.x=En.x=0,rn.v=Jt.v=Ht.v=yn.v=qt.v=En.v=0;else{let Oe=Lt(rn,le,le?ld:yo,H),Ve=Lt(Jt,Ie,yo,H),an=Lt(Ht,pe,cd,H),on=Lt(yn,Ie,Be?yo:ud,H),mn=Lt(qt,0,en.hoverX,H),Tn=Lt(En,0,en.hoverY,H);ze=Oe||Ve||an||on||mn||Tn}d(),Gn();let Ke=Ue&&Fe&&Mt.x>.05;return be||He||ze||oe||Ke||Ee==="hold"&&!D},A=0,$=0,O=H=>{A=0;let D=$?Math.min((H-$)/1e3,1/30):1/60;$=H,S(D,yt.matches)?A=requestAnimationFrame(O):$=0},K=()=>{Xe?Xe.wake():A||(A=requestAnimationFrame(O))},L={canvas:X,ctx:me,dirty:!1,visible:!1,step:S,lens:H=>{if(!Fe||!Xe)return null;H&&(l(),Bn());let D=U(Mt.x,-.12,1.15),re=U(Mt.x),be=1-re,_e=B.current.state!=="idle"?72:0,He=Math.round(De*.75+12)+xo+_e,oe=Math.round(De*.3+6)+_e,Qe=Math.round(De*1.1+8)+_e,Le=z.getBoundingClientRect(),le=ht+St+De/2,Ie=Xe;return{left:-He,top:-oe,width:Ut+2*He,height:je+oe+Qe,unit:De/So,cx:He+le,cy:oe+je/2,hx:De/2*(1+Zi*D)*ue,hy:De/2*(1+Zi*D)*at,radius:999,bodyX:0,bevel:it(So*.42,62*xa,re),shadow:.12*it(.55,1,re),shadowSoftness:34*xa*it(.6,1,re),shadowOffset:22*xa*it(.5,1,re),strength:1,color:Hn(ct,Nt,U(Jt.x)),surface:Pt,edgeClear:0,refraction:{paint:pe=>{pe.translate(He,oe),_n(pe,z,{origin:Le,skip:ze=>ze===X||ze===rt||ze.dataset.glassSlide==="band",onStale:()=>{L.dirty=!0,Ie.wake()}}),Wn(pe,Le)},refract:it(6,37,re)*xa*it(.06,1,re),magnify:.12*re,dispersion:.12*re,blurCenter:it(.35,4,be),blurEdge:it(2.2,4,be),frost:be,part:!0},cursorLight:!0,pointerLight:!0,reflection:B.current.mirror?{height:De,paint:(pe,ze)=>{Wr(pe,document.body,{left:Le.left-He,top:Le.top-oe,width:Ut+2*He,height:je+oe+Qe},ze,{skip:Ke=>Ke===X||Ke===rt||Ke.hasAttribute("data-glass-skip"),onStale:()=>{L.dirty=!0,Ie.wake()}})}}:void 0,screenX:Le.left+le,screenY:Le.top+je/2}},drawn:()=>{!Fe||"glassMoving"in z.dataset||(z.dataset.glassMoving="",(Ee!=="none"||Mt.x>.05)&&(z.dataset.glassTraveling=""))},lost:()=>{Xe=null,R(),K()}},we=()=>!ut&&!B.current.disabled&&B.current.state==="idle",fe=H=>H.clientX-z.getBoundingClientRect().left,ne=H=>{if(Ee!=="drag"||H.pointerId!==hn)return;Bt=fe(H)-xn;let D=H.timeStamp;for(F.push({x:Bt,t:D});F.length>2&&D-F[0].t>va.window;)F.shift();Bt>=Ze&&p(),K()},Ge=H=>{if(Ee!=="drag"||H.pointerId!==hn)return;hn=-1,z.style.cursor="";let D=U(Bt,0,Ze)/Ze,re=F[0],be=re&&H.timeStamp-re.t>0&&H.timeStamp-re.t<=va.window*2?(Bt-re.x)/(H.timeStamp-re.t):0;F=[],H.type==="pointerup"&&(D>=B.current.threshold||D>=va.from&&be>=va.speed)?p():Ee="none",K()},wt=H=>{if(H.button!==0||Ee==="drag"||!we())return;let D=fe(H),re=ht+ce.x;if(!(D<re-10||D>re+De+10)){Ne=!0,Ee="drag",hn=H.pointerId,xn=D-ce.x,Bt=ce.x,F=[{x:ce.x,t:H.timeStamp}];try{z.setPointerCapture(H.pointerId)}catch{}z.style.cursor="grabbing",k(),K()}},de=H=>{if(!we())return;let D=H.key,re=D==="ArrowRight"||D==="ArrowUp"?.1:D==="ArrowLeft"||D==="ArrowDown"?-.1:D==="PageUp"?.25:D==="PageDown"?-.25:0,be=D===" "||D==="Enter";!re&&!be&&D!=="Home"&&D!=="End"||(H.preventDefault(),!(Ee==="drag"||be&&H.repeat)&&(Ne=!0,be?(Ee="hold",ge=U(ce.x/Ze)):(se=D==="Home"?0:D==="End"?1:U((Ee==="keys"?se:0)+re),Ee="keys",se>=.999?p():se<=.001&&(Ee="none")),k(),K()))},Ct=()=>{Ee!=="hold"&&Ee!=="keys"||(Ee="none",K())},At=H=>{Ee==="hold"&&(H.key===" "||H.key==="Enter")&&Ct()};Q.current={unlock:()=>{ut&&(kt=!1,fn=!0,Ee="none",K())},wake:()=>{Gn(),K()}},z.addEventListener("pointerdown",wt),z.addEventListener("pointermove",ne),z.addEventListener("pointerup",Ge),z.addEventListener("pointercancel",Ge),z.addEventListener("keydown",de),z.addEventListener("keyup",At),z.addEventListener("blur",Ct);let vt=new IntersectionObserver(([H])=>{L.visible=H.isIntersecting,L.visible&&(k(),L.dirty=!0,K()),Gn()});vt.observe(z);let Rt=new ResizeObserver(()=>{l(),d(),Fe&&(L.dirty=!0),K()});Rt.observe(z),document.fonts?.addEventListener("loadingdone",Bn);let $e=setInterval(()=>{Ne||!B.current.hint||!we()||Ee!=="none"||!L.visible||yt.matches||document.hidden||(ce.v=8*De,K())},od);return l(),d(),Xe?.add(L),()=>{Xe?.remove(L),cancelAnimationFrame(A),clearInterval($e),Et.forEach(H=>H.cancel()),me.clearRect(0,0,X.width,X.height),vt.disconnect(),Rt.disconnect(),document.fonts?.removeEventListener("loadingdone",Bn),z.removeEventListener("pointerdown",wt),z.removeEventListener("pointermove",ne),z.removeEventListener("pointerup",Ge),z.removeEventListener("pointercancel",Ge),z.removeEventListener("keydown",de),z.removeEventListener("keyup",At),z.removeEventListener("blur",Ct),z.style.cursor="",delete z.dataset.glassMoving,delete z.dataset.glassTraveling,z.style.removeProperty("--glass-slide-ink"),Q.current=null}},[]);let V=W?{"data-glass-in":""}:{},q=m==="pending"?r??"":m==="success"?a??"":"";q&&(j.current=q);let Re="absolute flex items-center justify-center overflow-hidden px-2",ve="absolute inset-0 flex items-center justify-center opacity-0";return(0,st.jsxs)("div",{ref:Z,role:"slider",tabIndex:C?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":m==="idle"?0:100,"aria-valuetext":q||void 0,"aria-busy":m==="pending","aria-disabled":C||m!=="idle"||void 0,"data-glass-host":"","data-state":m,"data-disabled":C?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${y.host} ${G}`,children:[(0,st.jsx)(Ba,{}),(0,st.jsx)("canvas",{ref:ie,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,st.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,st.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:ya}}),(0,st.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${v}`}),(0,st.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,st.jsx)("span",{...V,children:j.current},j.current)})]}),(0,st.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${Re} inset-y-0 right-0 ${y.label} ${M?"text-red-600 dark:text-red-400":""}`,children:P?(0,st.jsxs)("span",{className:"relative",children:[(0,st.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:ee}),(0,st.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:sd(ee.length),children:(0,st.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:ee})})]}):ee}),(0,st.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${y.fill} ${v}`,style:{clipPath:ya},children:(0,st.jsx)("span",{"data-glass-slide":"copy",className:`${Re} top-1 ${y.copy}`,children:ee})}),(0,st.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${b?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${y.thumb}`,children:[(0,st.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,st.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${T?td:""}`,children:(0,st.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:f??(0,st.jsx)("svg",{...Mo,strokeWidth:"2.25",children:(0,st.jsx)("path",{"data-glass-slide":"ink",d:ko(0)})})})}),(0,st.jsx)("span",{"data-glass-slide":"spinner",className:ve,children:(0,st.jsx)(yd,{})}),(0,st.jsx)("span",{"data-glass-slide":"check",className:`${ve} text-[color:var(--glass-slide-ink)]`,children:(0,st.jsx)("svg",{...Mo,strokeWidth:f?2.5:2.25,children:(0,st.jsx)("path",{d:ko(1)})})})]}),(0,st.jsx)("span",{role:"status",className:"sr-only",children:q||(M?o??"":"")})]})}var tl=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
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
`;var w=require("react/jsx-runtime"),nn="/plugins/dsh-muse-code",nl="conversation.input.left",Sd="dsh-muse-code-toggle",rl="muse-code",ll="muse-code",al="dsh-muse-code/panel.css",Md=[5,10,25,50,100],ol=[{value:"none",short:"\u65E0"},{value:"minimal",short:"\u6781\u7B80"},{value:"low",short:"\u4F4E"},{value:"medium",short:"\u4E2D"},{value:"high",short:"\u9AD8"},{value:"xhigh",short:"\u8D85\u9AD8"},{value:"max",short:"\u6700\u5927"},{value:"ultra",short:"\u62C9\u6EE1"}],sl=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09",short:"\u6309\u9700\u5BA1\u6279"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE",short:"\u672A\u5339\u914D\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09",short:"\u5168\u90E8\u5141\u8BB8"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD",short:"\u672A\u5339\u914D\u62D2\u7EDD"}],Ed=`
.mc-root, .mc-root *, .mc-root *::before, .mc-root *::after,
.dsw-mc-toggle-wrap, .dsw-mc-toggle-wrap *, .dsw-mc-toggle-wrap *::before, .dsw-mc-toggle-wrap *::after { box-sizing: border-box; }
.mc-root button, .dsw-mc-toggle-wrap button { font: inherit; }
.mc-root {
	display: flex;
	flex-direction: column;
	min-height: 0;
	height: 100%;
	overflow-y: auto;
	color: var(--dsw-alias-label-primary, inherit);
	font-size: 12.5px;
	line-height: 1.55;
}
.mc-head {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 4px 8px;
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
.mc-state-badge {
	position: relative; display: inline-flex; align-items: center; justify-content: center;
	min-inline-size: 84px; min-block-size: 22px; padding: 2px 12px; border-radius: 999px;
	background: #245eb7; color: #fff; font-size: 11px; font-weight: 650; white-space: nowrap;
}
.mc-input {
	height: 30px; padding: 0 8px; border-radius: 6px;
	border: 1px solid var(--dsw-alias-border-l2, rgba(128,128,128,0.3));
	background: var(--dsw-alias-bg-l1, transparent); color: inherit; font: inherit; font-size: 12px;
	min-width: 0; width: 100%;
}
.mc-input:focus { outline: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 45%, transparent); outline-offset: 0; }
.mc-opt-label { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #888); }
.mc-fold { display: flex; flex-direction: column; gap: 6px; }
.mc-fold-head {
	display: flex; align-items: center; gap: 6px; width: 100%; padding: 0;
	border: 0; background: transparent; color: inherit; cursor: pointer; text-align: left;
}
.mc-fold-head:focus-visible { outline: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 45%, transparent); outline-offset: 2px; border-radius: 4px; }
.mc-fold-chevron { display: inline-block; flex: none; color: var(--dsw-alias-label-tertiary, #999); transition: transform 160ms ease; }
.mc-fold[data-open="false"] .mc-fold-chevron { transform: rotate(-90deg); }
.mc-fold-title { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #888); flex: none; }
.mc-fold-summary { color: var(--dsw-alias-label-tertiary, #999); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.mc-fold-action { margin-left: auto; flex: none; color: var(--dsw-alias-label-tertiary, #999); font-size: 11px; }
.mc-fold-body { display: flex; flex-direction: column; gap: 8px; }
.mc-root .mc-budget-fold {
	display: inline-flex; align-items: center; gap: 4px; flex: none; padding: 0;
	border: 0; background: transparent; color: var(--dsw-alias-label-tertiary, #999);
	font-size: 11px; cursor: pointer; min-height: 28px;
}
.mc-root .mc-budget-fold:hover { color: var(--dsw-alias-label-primary, inherit); }
.mc-budget-fold:focus-visible { outline: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 45%, transparent); outline-offset: 2px; border-radius: 4px; }
.mc-budget-fold .mc-fold-chevron { transition: transform 160ms ease; }
.mc-budget[data-open="false"] .mc-budget-fold .mc-fold-chevron { transform: rotate(-90deg); }
@media (prefers-reduced-motion: reduce) { .mc-fold-chevron, .mc-budget-fold .mc-fold-chevron { transition: none; } }
.mc-opt-row { display: flex; flex-wrap: wrap; gap: 8px; }
.mc-custom-row { display: flex; gap: 8px; align-items: center; }
.mc-custom-row .mc-input { flex: 1 1 auto; width: auto; }
.mc-range {
	flex: 1 1 160px; min-width: 0; width: 100%; margin: 0; cursor: pointer;
	accent-color: var(--mc-budget-accent, #3677d8);
}
.mc-head-sub { flex: 1 1 98px; min-width: 0; color: var(--dsw-alias-label-secondary, #888); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
/* The panel reset wins over the layered utility. GlassActionButton
 * measures the label's content width and needs its fade padding outside it. */
.mc-send > .box-content { box-sizing: content-box; }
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
.mc-budget {
	--mc-budget-accent: #3677d8;
	--mc-budget-border: color-mix(in srgb, var(--mc-budget-accent) 24%, var(--dsw-alias-border-l2, rgba(128,128,128,0.24)));
	margin: 8px 10px 0; padding: 6px 12px 10px; border: 1px solid var(--mc-budget-border); border-radius: 12px;
	background: linear-gradient(120deg, color-mix(in srgb, var(--mc-budget-accent) 11%, transparent), color-mix(in srgb, var(--mc-budget-accent) 3%, transparent)), var(--dsw-alias-bg-l1, transparent);
	display: flex; flex: none; flex-direction: column; gap: 6px; font-size: 11.5px; line-height: 1.45;
}
.mc-budget[data-tone="warn"] { --mc-budget-accent: #d9a441; }
.mc-budget[data-tone="danger"] { --mc-budget-accent: #e5484d; }
.mc-budget-head { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 10px; min-height: 28px; }
.mc-budget-title { font-weight: 700; font-variant-numeric: tabular-nums; font-size: 13px; white-space: nowrap; }
.mc-budget-remain { margin-left: auto; color: var(--dsw-alias-label-secondary, #888); font-variant-numeric: tabular-nums; white-space: nowrap; }
.mc-budget-track { height: 5px; border-radius: 3px; overflow: hidden; background: rgba(128,128,128,0.18); }
.mc-budget-fill { height: 100%; border-radius: 3px; background: var(--mc-budget-accent); transition: width 160ms ease; }
.mc-budget > .mc-fold-body { border-top: 1px solid var(--mc-budget-border); margin-top: 4px; padding-top: 8px; }
.mc-budget-sub { color: var(--dsw-alias-label-secondary, #888); }
.mc-budget-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.mc-presets { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.mc-cap-row { display: flex; align-items: flex-end; gap: 8px; }
.mc-cap-input { flex: 0 1 104px; min-width: 80px; }
.mc-budget-hint { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; color: var(--dsw-alias-label-tertiary, #999); }
.dsw-mc-toggle-wrap { display: inline-flex; align-items: center; }
.dsw-mc-badge {
	min-width: 15px; height: 15px; padding: 0 4px; border-radius: 8px; background: #d9a441; color: #1b1300;
	font-size: 10px; line-height: 15px; text-align: center; font-weight: 700;
}
.dsw-mc-spinner { width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid color-mix(in srgb, currentColor 30%, transparent); border-top-color: currentColor; animation: dsw-mc-spin 720ms linear infinite; flex: none; }
@keyframes dsw-mc-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .dsw-mc-spinner { animation-duration: 2s; } }
`;function Rd(e,t,n){let r=(t===void 0||t===""?"text":t).split("."),a=e;for(let s=0;s<r.length-1;s+=1){let i=r[s],c=/^\d+$/.test(r[s+1]);(a[i]===void 0||a[i]===null||typeof a[i]!="object")&&(a[i]=c?[]:{}),a=a[i]}let o=r[r.length-1];if(/^\d+$/.test(o)){if(!Array.isArray(a))return;a[Number(o)]=String(a[Number(o)]??"")+n;return}a[o]=String(a[o]??"")+n}var Td=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),Gt={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(this.source!==void 0)return;let e=new EventSource(nn+"/events");this.source=e,e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot},r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.item.itemId);r>=0?n[r]=e.item:n.push(e.item),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.itemId);if(r<0)return;let a={...n[r]};Rd(a,e.field,e.delta),n[r]=a,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function vn(e,t){let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function rr(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function Cd(e){switch(e){case"config":return"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function Ad(){return(0,w.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,w.jsx)("path",{d:"M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,w.jsx)("circle",{cx:13.1,cy:12.4,r:1.2,fill:"currentColor"})]})}function ka(){let[e,t]=(0,Pe.useState)(Gt.get());return(0,Pe.useEffect)(()=>(t(Gt.get()),Gt.subscribe(t)),[]),e}function cl(e){let t=ka(),[n,r]=(0,Pe.useState)(!1),[a,o]=(0,Pe.useState)(""),s=t.enabled===!0,i=t.approvals.length+t.questions.length,c=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,u=e?.sessionId;(0,Pe.useEffect)(()=>{Gt.openPanel=()=>Ro(),Gt.closePanel=()=>il(),t.enabled&&Ro()},[]);let f=(0,Pe.useCallback)(()=>{if(n)return Promise.resolve();let v=!s;return r(!0),o(""),vn(nn+"/enable",{enabled:v,sessionId:u}).then(b=>{let T=b?.snapshot;T!==void 0&&Gt.set({...Gt.get(),...T}),v?Ro():il()}).catch(b=>o(b instanceof Error?b.message:String(b))).finally(()=>r(!1))},[n,s,u]),h=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":a!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${a}`:c?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":s?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,w.jsx)("span",{className:"dsw-mc-toggle-wrap",children:(0,w.jsxs)(jt,{size:"sm","aria-pressed":s,title:h,disabled:n,icon:n?(0,w.jsx)("span",{className:"dsw-mc-spinner"}):(0,w.jsx)(Ad,{}),iconPosition:"start",...c?{material:"tinted",className:"bg-rose-600 text-white"}:s?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>f(),children:["Muse",i>0?(0,w.jsx)("span",{className:"dsw-mc-badge",children:String(i)}):null]})})}function Ld(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function Pd({item:e}){if(Td.has(e.kind))return null;if(e.kind==="userMessage")return(0,w.jsx)("div",{className:"mc-item mc-user",children:(0,w.jsx)("div",{className:"mc-bubble",children:String(e.text??"")})});if(e.kind==="agentMessage")return(0,w.jsxs)("div",{className:"mc-item",children:[(0,w.jsx)("div",{className:"mc-who",children:e.status==="inProgress"?"Muse \xB7 \u751F\u6210\u4E2D":"Muse"}),(0,w.jsx)("div",{className:"mc-bubble",children:String(e.text??"")})]});if(e.kind==="reasoning"){let n=String(e.text??"")||(Array.isArray(e.summary)?e.summary.join(`
`):"");return n===""?null:(0,w.jsxs)("details",{className:"mc-reasoning",children:[(0,w.jsx)("summary",{children:"\u601D\u8003\u8FC7\u7A0B"}),(0,w.jsx)("div",{className:"mc-bubble",children:n})]})}if(e.kind==="toolCall"){let n=String(e.visibleOutput??"");return(0,w.jsxs)("details",{className:"mc-tool",children:[(0,w.jsxs)("summary",{children:[`${String(e.displayLabel??e.tool??"tool")} \xB7 ${String(e.status==="inProgress"?"\u8FD0\u884C\u4E2D":e.status??"")}`,e.statusLine===void 0?"":` \u2014 ${String(e.statusLine)}`]}),n===""?null:(0,w.jsx)("pre",{children:n})]})}if(e.kind==="userShell")return(0,w.jsxs)("div",{className:"mc-tool",children:[(0,w.jsx)("div",{children:`$ ${String(e.commandText??"")}`}),e.exitCode===void 0?null:(0,w.jsx)("div",{className:"mc-who",children:`exit ${String(e.exitCode)}`}),e.visibleOutput===void 0?null:(0,w.jsx)("pre",{children:String(e.visibleOutput)})]});if(e.kind==="compaction")return(0,w.jsx)("div",{className:"mc-who",children:"\u2014 \u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 \u2014"});let t=String(e.fallbackText??e.text??"");return t===""?null:(0,w.jsxs)("div",{className:"mc-item",children:[(0,w.jsx)("div",{className:"mc-who",children:String(e.kind)}),(0,w.jsx)("div",{className:"mc-bubble",children:t})]})}function ul({approval:e}){let[t,n]=(0,Pe.useState)(""),[r,a]=(0,Pe.useState)(""),[o,s]=(0,Pe.useState)(""),i=Array.isArray(e.choices)?e.choices:[],c=i.some(f=>f.acceptsFeedback===!0),u=f=>(n(f.choiceId),a(""),vn(nn+"/approval",{approvalId:e.approvalId,choiceId:f.choiceId,requirementId:e.requirementId,feedback:f.acceptsFeedback===!0&&o!==""?o:void 0}).catch(h=>a(h instanceof Error?h.message:String(h))).finally(()=>n("")));return(0,w.jsxs)("div",{className:"mc-card",children:[(0,w.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,w.jsx)("div",{className:"mc-card-body",children:Ld(e.subject)}),c?(0,w.jsx)("input",{className:"mc-input",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:o,onChange:f=>s(f.target.value)}):null,(0,w.jsx)("div",{className:"mc-card-actions",children:i.map(f=>{let h=String(f.decision??"").startsWith("denied");return(0,w.jsx)(jt,{size:"sm",material:"tinted",className:h?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>u(f),children:t===f.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(f.label??f.decision)},f.choiceId)})}),r===""?null:(0,w.jsx)("div",{className:"mc-error",children:r})]})}function dl({question:e}){let[t,n]=(0,Pe.useState)(!1),[r,a]=(0,Pe.useState)(""),[o,s]=(0,Pe.useState)({}),i=Array.isArray(e.questions)?e.questions:[],c=(y,m)=>s(x=>({...x,[y]:m})),u=y=>y?.selection?.mode==="multiple"&&(y.options??[]).length>0,f=y=>{let m=y?.selection?.minSelections;return typeof m=="number"&&m>=0?m:1},h=y=>{let m=y?.selection?.maxSelections;return typeof m=="number"&&m>0?m:void 0},v=y=>{let m=o[y.id];return m===void 0?!1:m.kind==="multiple"?m.labels.length>=f(y):m.kind==="text"?m.value.trim()!=="":typeof m.label=="string"&&m.label!==""},b=i.length>0&&i.every(v),T=(y,m)=>{if(t)return;if(!u(y)){c(y.id,{kind:"single",label:m.label});return}let x=o[y.id]?.kind==="multiple"?o[y.id].labels:[],M=x.includes(m.label),g=M?x.filter(J=>J!==m.label):[...x,m.label],W=h(y);!M&&W!==void 0&&g.length>W||c(y.id,{kind:"multiple",labels:g})},C=(y,m)=>{let x=o[y.id];return x===void 0?!1:x.kind==="multiple"?x.labels.includes(m.label):x.kind==="single"&&x.label===m.label},G=()=>{if(t||!b)return Promise.resolve();let y=i.map(m=>{let x=o[m.id];return x.kind==="multiple"?{questionId:m.id,selectedLabels:x.labels}:x.kind==="text"?{questionId:m.id,freeText:x.value.trim()}:{questionId:m.id,selectedLabel:x.label}});return n(!0),a(""),vn(nn+"/answer",{userInputId:e.userInputId,answers:y}).catch(m=>{throw a(m instanceof Error?m.message:String(m)),m}).finally(()=>n(!1))};return(0,w.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,w.jsx)("div",{className:"mc-card-title",children:i.length>1?`Muse \u5728\u95EE\u4F60\uFF08${i.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),i.map(y=>{let m=u(y),x=h(y),M=(y.options??[]).length===0?"":m?`\u53EF\u591A\u9009${x===void 0?"":`\uFF08\u6700\u591A ${x} \u9879\uFF09`}`:"\u5355\u9009";return(0,w.jsxs)("div",{className:"mc-card",children:[(0,w.jsx)("div",{className:"mc-card-body",children:`${y.header??""} ${y.question??""}`.trim()}),M===""?null:(0,w.jsx)("div",{className:"mc-who",children:M}),(y.options??[]).length>0?(0,w.jsx)("div",{className:"mc-card-actions",children:(y.options??[]).map(g=>(0,w.jsx)(jt,{size:"sm","aria-pressed":C(y,g),...C(y,g)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>T(y,g),children:String(g.label)},g.label))}):(0,w.jsx)("input",{className:"mc-input",placeholder:"\u8F93\u5165\u56DE\u7B54",value:o[y.id]?.kind==="text"?o[y.id].value:"",onChange:g=>c(y.id,{kind:"text",value:g.target.value}),onKeyDown:g=>{g.key==="Enter"&&(g.preventDefault(),G())}})]},y.id)}),(0,w.jsxs)("div",{className:"mc-card-actions",children:[(0,w.jsx)(Wa,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!b,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>G(),onActionError:y=>a(y instanceof Error?y.message:String(y)),children:"\u63D0\u4EA4\u56DE\u7B54"}),b||i.length===0?null:(0,w.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,w.jsx)("div",{className:"mc-error",children:r})]})}function To({budget:e}){let[t,n]=(0,Pe.useState)(!1),[r,a]=(0,Pe.useState)(!1),[o,s]=(0,Pe.useState)(""),[i,c]=(0,Pe.useState)(""),[u,f]=(0,Pe.useState)(""),h=Number(e?.capUsd??0);if((0,Pe.useEffect)(()=>{s(String(h))},[h]),e==null)return null;let v=e.locked===!0,b=Number(e.capUsd??0),T=Number(e.spentUsd??0),C=Number(e.remainingUsd??0),G=Number(e.reservedUsd??0),y=b>0?Math.max(0,Math.min(1,T/b)):0,m=v?"danger":e.status==="near"?"warn":"ok",x=t||v,M=r||v,g=async(Q,ye)=>{if(i!=="")return{ok:!0,skipped:!0};c(Q),f("");try{let j=await vn(nn+"/budget",ye);return j?.budget!==void 0&&Gt.patch({budget:j.budget}),{ok:!0}}catch(j){return f(j instanceof Error?j.message:String(j)),{ok:!1,error:j}}finally{c("")}},W=Q=>g("set-cap",{action:"set-cap",capUsd:Q}),J=()=>{let Q=Number(o);return!Number.isFinite(Q)||Q<=0||Q>1e5?(f("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):W(Q)},Z=Math.max(100,Math.ceil(b)||100),ie=Math.max(1,Math.min(Z,Math.round(Number(o)||b||10)));return(0,w.jsxs)("section",{"aria-label":"\u82B1\u8D39\u62A4\u680F",className:"mc-budget","data-tone":m,"data-open":M,children:[(0,w.jsxs)("div",{className:"mc-budget-head",children:[(0,w.jsx)("span",{className:"mc-budget-title",children:`\u82B1\u8D39 ${rr(T)} / ${rr(b)}`}),(0,w.jsx)("span",{className:"mc-budget-remain",children:`\u5269\u4F59 ${rr(C)}`}),v?null:(0,w.jsxs)("button",{type:"button",className:"mc-budget-fold","data-fold":"\u82B1\u8D39","aria-expanded":M,"aria-controls":"mc-fold-budget","aria-label":M?"\u6536\u8D77\u82B1\u8D39\u9762\u677F":"\u5C55\u5F00\u82B1\u8D39\u9762\u677F",onClick:()=>a(!r),children:[(0,w.jsx)("span",{className:"mc-fold-chevron","aria-hidden":!0,children:"\u25BE"}),M?"\u6536\u8D77":"\u5C55\u5F00"]})]}),(0,w.jsx)("div",{className:"mc-budget-track",children:(0,w.jsx)("div",{className:"mc-budget-fill",style:{width:`${Math.round(y*1e4)/100}%`}})}),M?(0,w.jsxs)("div",{id:"mc-fold-budget",className:"mc-fold-body",children:[(0,w.jsx)("div",{className:"mc-budget-sub",children:`\u5B89\u5168\u9884\u7559 ${rr(G)}\uFF08\u4E0B\u4E00\u6B21\u8C03\u7528\u6700\u574F\u6210\u672C\uFF09\xB7 \u5171 ${e.calls??0} \u6B21\u8C03\u7528 \xB7 \u4E0A\u9650\u6765\u6E90\uFF1A${Cd(e.capSource)}`}),v?(0,w.jsx)("div",{className:"mc-warn-body",children:`${String(e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650").replace(/。+$/,"")}\u3002\u8FBE\u5230\u4E0A\u9650\u540E Muse Code \u5DF2\u5F3A\u5236\u505C\u6B62\uFF0C\u7EDD\u4E0D\u518D\u53D1\u8D77\u6A21\u578B\u8C03\u7528\u3002\u628A\u4E0A\u9650\u63D0\u9AD8\u5230\u300C\u5DF2\u82B1\u8D39 + \u5B89\u5168\u9884\u7559\u300D\u4EE5\u4E0A\u5373\u53EF\u89E3\u9501\uFF0C\u6216\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002`}):null,x?(0,w.jsxs)(w.Fragment,{children:[e.capSource==="config"?(0,w.jsx)("div",{className:"mc-hint",children:"\u4E0A\u9650\u7531\u63D2\u4EF6\u914D\u7F6E capUsd \u56FA\u5B9A\uFF1A\u8FD9\u91CC\u8C03\u6574\u4F1A\u5728\u91CD\u542F\u540E\u88AB\u914D\u7F6E\u8986\u76D6\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\uFF08\u5220\u6389\u8BE5\u884C\u5373\u6062\u590D\u9762\u677F\u8C03\u6574\uFF09\u3002"}):null,(0,w.jsxs)("div",{className:"mc-presets",children:[(0,w.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),Md.map(Q=>(0,w.jsx)(jt,{size:"sm","aria-pressed":b===Q,...b===Q?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:i!=="",onClick:()=>W(Q),children:`$${Q}`},Q))]}),(0,w.jsx)("div",{className:"mc-hint",children:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09"}),(0,w.jsxs)("div",{className:"mc-cap-row",children:[(0,w.jsx)("input",{type:"range",className:"mc-range","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09\u6ED1\u6746",min:1,max:Z,step:1,value:ie,disabled:i!=="",onChange:Q=>s(Q.target.value)}),(0,w.jsx)("div",{className:"mc-cap-input",children:(0,w.jsx)("input",{className:"mc-input",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:o,disabled:i!=="",onChange:Q=>s(Q.target.value)})})]}),(0,w.jsxs)("div",{className:"mc-budget-actions",children:[(0,w.jsx)(jt,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:i!=="",onClick:()=>J(),children:i==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,w.jsx)(Eo,{size:"sm",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>g("reset",{action:"reset",confirm:!0}).then(Q=>{if(!Q.ok)throw Q.error}),onConfirmError:Q=>f(Q instanceof Error?Q.message:String(Q)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,w.jsxs)("div",{className:"mc-budget-hint",children:[(0,w.jsx)("span",{children:`\u4E0A\u9650 ${rr(b)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,w.jsx)(jt,{size:"sm",disabled:i!=="",onClick:()=>n(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),(0,w.jsx)("div",{className:"mc-hint",children:"\u8FD9\u662F\u786C\u6027\u4E0A\u9650\uFF1A\u8FBE\u5230\u540E\u81EA\u52A8\u5F3A\u5236\u505C\u6B62 Muse Code\uFF0C\u4E0D\u4F1A\u518D\u6709\u65B0\u7684\u6A21\u578B\u8C03\u7528\u3002\u5B83\u7BA1\u4E0D\u5230\u4F60\u624B\u52A8\u5728\u7EC8\u7AEF\u91CC\u8FD0\u884C\u7684 muse\u3002"})]}):null,u===""?null:(0,w.jsx)("div",{className:"mc-error",children:u})]})}function Fd({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,w.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,w.jsx)("div",{className:"mc-error",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,w.jsxs)("div",{className:"mc-warn-body",children:[(0,w.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,w.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,w.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,w.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}function fl(){let e=ka(),[t,n]=(0,Pe.useState)(!1),[r,a]=(0,Pe.useState)(""),[o,s]=(0,Pe.useState)(null),i=e.host,c=async b=>{n(!0),a("");try{return await vn(nn+"/options",{disableSandbox:b}),{ok:!0}}catch(T){return a(T instanceof Error?T.message:String(T)),{ok:!1,error:T}}finally{n(!1)}},u=()=>{o!==null&&o.phase==="running"||(s({phase:"running"}),vn(nn+"/sandbox-check",{}).then(b=>s({phase:"done",stdout:String(b?.stdout??""),stderr:String(b?.stderr??""),exitCode:typeof b?.exitCode=="number"?b.exitCode:null,durationMs:typeof b?.durationMs=="number"?b.durationMs:void 0,passed:b?.passed===!0})).catch(b=>s({phase:"error",message:b instanceof Error?b.message:String(b)})))};if(i==null)return null;if(e.disableSandbox===!0)return(0,w.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,w.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,w.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,w.jsx)("div",{className:"mc-warn-actions",children:(0,w.jsx)(jt,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>c(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,w.jsx)("div",{className:"mc-error",children:r})]});if(i.sandbox==="available")return null;let f=i.sandboxReason===null||i.sandboxReason===void 0?"":` (${i.sandboxReason})`,h=o!==null&&o.phase==="running",v=String(i.platformFamily??"").includes("win");return(0,w.jsxs)("div",{className:"mc-warn",children:[(0,w.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,w.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(i.sandbox??"unavailable")}${f}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),(0,w.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,w.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",v?(0,w.jsxs)(w.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,w.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,w.jsx)(w.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,w.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,w.jsx)(Fd,{probe:o}),(0,w.jsx)("div",{className:"mc-warn-actions",children:(0,w.jsx)(jt,{size:"sm",disabled:h,onClick:()=>u(),children:h?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,w.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,w.jsx)(Eo,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>c(!0).then(b=>{if(!b.ok)throw b.error}),onConfirmError:b=>a(b instanceof Error?b.message:String(b)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,w.jsx)("div",{className:"mc-error",children:r})]})}function Ir({id:e,title:t,summary:n,open:r,onToggle:a,children:o}){return(0,w.jsxs)("div",{className:"mc-fold","data-open":r,children:[(0,w.jsxs)("button",{type:"button",className:"mc-fold-head","data-fold":t,"aria-expanded":r,"aria-controls":e,onClick:a,children:[(0,w.jsx)("span",{className:"mc-fold-chevron","aria-hidden":!0,children:"\u25BE"}),(0,w.jsx)("span",{className:"mc-fold-title",children:t}),n===""||n===null||n===void 0?null:(0,w.jsx)("span",{className:"mc-fold-summary",children:n}),(0,w.jsx)("span",{className:"mc-fold-action",children:r?"\u6536\u8D77":"\u5C55\u5F00"})]}),r?(0,w.jsx)("div",{className:"mc-fold-body",id:e,children:o}):null]})}function Co({sessionId:e}){let t=ka(),[n,r]=(0,Pe.useState)(""),[a,o]=(0,Pe.useState)(""),[s,i]=(0,Pe.useState)(null),[c,u]=(0,Pe.useState)(""),[f,h]=(0,Pe.useState)(!1),[v,b]=(0,Pe.useState)(!1),[T,C]=(0,Pe.useState)(!1),[G,y]=(0,Pe.useState)(!1),[m,x]=(0,Pe.useState)(!1),[M,g]=(0,Pe.useState)(!1),[W,J]=(0,Pe.useState)(""),[Z,ie]=(0,Pe.useState)(!1),[Q,ye]=(0,Pe.useState)("");(0,Pe.useEffect)(()=>{let I=!0;return fetch(nn+"/auth",{credentials:"same-origin",cache:"no-store"}).then(te=>te.json()).then(te=>{I&&te?.ok===!0&&i({envKeyPresent:te.status?.envKeyPresent===!0,stored:te.status?.stored===!0})}).catch(()=>{}),()=>{I=!1}},[]);let j=t.budget,N=Array.isArray(j?.models)?j.models:[],ae=t.session?.modelId??null,ee=t.modelIdPref??null,P=t.session?.approvalMode,B=t.status==="running",V=t.session?.workspaceRoot??t.workspacePref??null,q=t.workspacePinned??null,Re=B||t.status==="starting"||t.approvals.length>0||t.questions.length>0,ve=P!=null,z=ae??ee??N.find(I=>I.isDefault)?.modelId??N[0]?.modelId??"",X=N.map(I=>({value:I.modelId,label:String(I.modelId)}));z!==""&&!X.some(I=>I.value===z)&&X.push({value:z,label:`${z}\uFF08\u5F53\u524D\uFF09`});let me=N.find(I=>I.modelId===z),xe=async I=>{if(!(Z||Re)){ie(!0),ye("");try{let te=await vn(nn+"/workspace",{path:I,sessionId:e});te.snapshot!==void 0&&(Gt.patch(te.snapshot),J(te.snapshot.workspacePref??""))}catch(te){ye(te instanceof Error?te.message:String(te))}finally{ie(!1)}}},E=I=>{I===""||I===z||(r(""),vn(nn+"/model",{modelId:I}).then(te=>{te?.snapshot!==void 0&&Gt.set({...Gt.get(),...te.snapshot})}).catch(te=>r(te instanceof Error?te.message:String(te))))},ke=()=>{let I=a.trim();I!==""&&(o(""),E(I))},Te=I=>{I!==P&&(r(""),vn(nn+"/mode",{mode:I}).catch(te=>r(te instanceof Error?te.message:String(te))))},Me=t.effort??t.session?.reasoningEffort??t.effortPref??"",Je=I=>{I!==Me&&(r(""),vn(nn+"/effort",{effort:I}).then(te=>{te?.snapshot!==void 0&&Gt.set({...Gt.get(),...te.snapshot})}).catch(te=>r(te instanceof Error?te.message:String(te))))},Ce=()=>{let I=c.trim();I===""||f||(h(!0),r(""),vn(nn+"/auth",{action:"set",apiKey:I}).then(te=>{u(""),te?.status!==void 0&&i({envKeyPresent:te.status.envKeyPresent===!0,stored:te.status.stored===!0})}).catch(te=>r(te instanceof Error?te.message:String(te))).finally(()=>h(!1)))},rt=()=>{f||(h(!0),r(""),vn(nn+"/auth",{action:"clear"}).then(I=>{I?.status!==void 0&&i({envKeyPresent:I.status.envKeyPresent===!0,stored:I.status.stored===!0})}).catch(I=>r(I instanceof Error?I.message:String(I))).finally(()=>h(!1)))},ft=sl.find(I=>I.value===P)?.short??"",_=ol.find(I=>I.value===Me)?.short??Me,Wt=s===null?"\u72B6\u6001\u672A\u77E5\u2026":s.envKeyPresent?"\u73AF\u5883\u53D8\u91CF\u5DF2\u8BBE\u7F6E":s.stored?"\u5DF2\u4FDD\u5B58":"\u672A\u4FDD\u5B58";return(0,w.jsxs)("div",{className:"mc-mode",children:[(0,w.jsx)("div",{className:"mc-mode-backdrop","aria-hidden":!0}),(0,w.jsxs)("div",{className:"mc-mode-inner",children:[(0,w.jsx)(Ir,{id:"mc-fold-workspace",title:"\u5DE5\u4F5C\u533A",summary:q===null?"\u8DDF\u968F DSH":V,open:M,onToggle:()=>{M||J(V??""),g(!M)},children:(0,w.jsxs)("form",{className:"mc-fold-body",onSubmit:I=>{I.preventDefault();let te=W.trim();te!==""&&te!==q&&xe(te)},children:[(0,w.jsx)("input",{className:"mc-input","aria-label":"\u5DE5\u4F5C\u533A\u8DEF\u5F84",placeholder:"\u8F93\u5165\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84",spellCheck:!1,value:W,disabled:Z||Re,onChange:I=>J(I.target.value)}),(0,w.jsxs)("div",{className:"mc-opt-row",children:[(0,w.jsx)(jt,{type:"submit",size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:Z||Re||W.trim()===""||W.trim()===q,children:Z?"\u5E94\u7528\u4E2D\u2026":"\u4F7F\u7528\u6B64\u76EE\u5F55"}),q===null?null:(0,w.jsx)(jt,{size:"sm",disabled:Z||Re,onClick:()=>xe(null),children:"\u6062\u590D\u8DDF\u968F DSH"})]}),(0,w.jsx)("div",{className:"mc-mode-hint",children:Re?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u66F4\u6362\u76EE\u5F55\u4F1A\u65B0\u5EFA Muse \u4F1A\u8BDD\uFF0C\u9762\u677F\u5386\u53F2\u4F1A\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"}),Q===""?null:(0,w.jsx)("div",{className:"mc-error",role:"alert",children:Q})]})}),N.length===0?null:(0,w.jsxs)(Ir,{id:"mc-fold-model",title:"\u6A21\u578B",summary:z,open:v,onToggle:()=>b(!v),children:[(0,w.jsx)("div",{className:"mc-opt-row",children:X.map(I=>{let te=N.find(Be=>Be.modelId===I.value),Ae=I.value===z;return(0,w.jsx)(jt,{size:"sm","aria-pressed":Ae,title:te===void 0?I.label:`${I.label} \xB7 \u6700\u574F\u5355\u6B21\u9884\u7559 ${rr(te.worstUsd)}${te.priced===!1?" \xB7 \u65E0\u76EE\u5F55\u4EF7\u683C\uFF08\u6309\u6700\u8D35\u9884\u7559\uFF09":""}`,...Ae?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:B,onClick:()=>E(I.value),children:I.label},I.value)})}),(0,w.jsxs)("div",{className:"mc-custom-row",children:[(0,w.jsx)("input",{className:"mc-input",placeholder:"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D\uFF0C\u5982 muse-ember-1.1","aria-label":"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D",value:a,disabled:B,onChange:I=>o(I.target.value),onKeyDown:I=>{I.key==="Enter"&&(I.preventDefault(),ke())}}),(0,w.jsx)(jt,{size:"sm",disabled:B||a.trim()==="",onClick:()=>ke(),children:"\u4F7F\u7528\u81EA\u5B9A\u4E49"})]}),(0,w.jsx)("div",{className:"mc-mode-hint",children:"\u6A21\u578B\u5207\u6362\u540E\u4ECE\u4E0B\u4E00\u8F6E\u751F\u6548\u3002\u65E7\u7248 Muse \u53EF\u80FD\u9700\u8981\u91CD\u542F\u4F1A\u8BDD\u3002\u76EE\u5F55\u4E4B\u5916\u7684\u6A21\u578B\u6309\u6700\u8D35\u4EF7\u683C\u9884\u7559\u989D\u5EA6\u3002"})]}),ve?(0,w.jsx)(Ir,{id:"mc-fold-mode",title:"\u5BA1\u6279\u6A21\u5F0F",summary:ft,open:T,onToggle:()=>C(!T),children:(0,w.jsx)("div",{className:"mc-opt-row",children:sl.map(I=>{let te=I.value===P;return(0,w.jsx)(jt,{size:"sm","aria-pressed":te,title:I.label,...te?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>Te(I.value),children:I.short},I.value)})})}):null,(0,w.jsx)(Ir,{id:"mc-fold-effort",title:"\u63A8\u7406\u6863\u4F4D",summary:_,open:G,onToggle:()=>y(!G),children:(0,w.jsx)("div",{className:"mc-opt-row",children:ol.map(I=>{let te=I.value===Me;return(0,w.jsx)(jt,{size:"sm","aria-pressed":te,title:I.value,...te?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>Je(I.value),children:I.short},I.value)})})}),(0,w.jsxs)(Ir,{id:"mc-fold-key",title:"Meta API \u5BC6\u94A5",summary:Wt,open:m,onToggle:()=>x(!m),children:[(0,w.jsx)("div",{className:"mc-mode-hint",children:s===null?"\u5BC6\u94A5\u72B6\u6001\u672A\u77E5\u2026":s.envKeyPresent?"\u73AF\u5883\u53D8\u91CF META_API_KEY \u5DF2\u8BBE\u7F6E\uFF08\u4F18\u5148\u4E8E\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF09\u3002":s.stored?"\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF08muse auth\uFF09\u3002":"\u672A\u4FDD\u5B58\u5BC6\u94A5 \u2014 \u5F53\u524D\u4F7F\u7528\u8D26\u53F7\u767B\u5F55\uFF1B\u4E5F\u53EF\u4EE5\u5728\u8FD9\u91CC\u7C98\u8D34 API \u5BC6\u94A5\u3002"}),(0,w.jsxs)("div",{className:"mc-custom-row",children:[(0,w.jsx)("input",{className:"mc-input",type:"password",placeholder:"\u7C98\u8D34 Meta API \u5BC6\u94A5","aria-label":"Meta API \u5BC6\u94A5",autoComplete:"off",value:c,disabled:f,onChange:I=>u(I.target.value),onKeyDown:I=>{I.key==="Enter"&&(I.preventDefault(),Ce())}}),(0,w.jsx)(jt,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:f||c.trim()==="",onClick:()=>Ce(),children:f?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BC6\u94A5"}),s!==null&&s.stored===!0?(0,w.jsx)(jt,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:f,onClick:()=>rt(),children:"\u6E05\u9664"}):null]}),(0,w.jsx)("div",{className:"mc-mode-hint",children:"\u5BC6\u94A5\u53EA\u7ECF\u672C\u673A\u56DE\u73AF\u901A\u8FC7 stdin \u4EA4\u7ED9 muse auth\uFF0C\u4E0D\u8D70\u547D\u4EE4\u884C\uFF1B\u4FDD\u5B58\u540E\u5BF9\u4E4B\u540E\u542F\u52A8\u7684\u4F1A\u8BDD\u751F\u6548\u3002"})]}),me===void 0?null:(0,w.jsx)("div",{className:"mc-mode-hint",children:`\u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 ${rr(me.worstUsd)}`}),n===""?null:(0,w.jsx)("div",{className:"mc-error",children:n})]})]})}function Nd(e){switch(e){case"running":return"Live";case"starting":return"Boot";case"error":return"Error";case"idle":return"Idle";default:return"Off"}}function hl(e){let t=ka(),[n,r]=(0,Pe.useState)(""),[a,o]=(0,Pe.useState)(""),s=(0,Pe.useRef)(null),i=(0,Pe.useRef)(null),c=(0,Pe.useRef)(!0),f=(e.useTabInfo??(()=>{}))();(0,Pe.useEffect)(()=>{Gt.tabId=f?.tab?.id},[f?.tab?.id]);let h=t.items,v=t.budget,b=v!=null&&v.locked===!0,T=t.status==="running";(0,Pe.useEffect)(()=>{let g=i.current;g===null||c.current!==!0||(g.scrollTop=g.scrollHeight)},[h,t.approvals.length,t.questions.length]);let C=()=>{let g=i.current;g!==null&&(c.current=g.scrollHeight-g.scrollTop-g.clientHeight<80)},G=()=>{if(s.current!==null)return s.current;let g=n.trim();if(g===""||b)return Promise.resolve();o("");let W=vn(nn+"/prompt",{text:g,steer:T,sessionId:e.sessionId}).then(()=>{r(""),Gt.patch({lastError:null}),c.current=!0}).catch(J=>{throw o(J instanceof Error?J.message:String(J)),J}).finally(()=>{s.current=null});return s.current=W,W},y=t.usage,m=t.approvals.length+t.questions.length,x=t.needsRestart===!0,M=(0,w.jsxs)("div",{className:"mc-head",children:[(0,w.jsx)("span",{className:"mc-dot","data-status":t.status}),(0,w.jsx)("span",{className:"mc-head-title",children:"Muse Code"}),(0,w.jsxs)("span",{className:"mc-state-badge","data-glass-host":"",role:"status",children:[(0,w.jsx)(lr,{material:"tinted",swell:!1}),Nd(t.status)]}),(0,w.jsx)("span",{className:"mc-head-sub",children:t.enabled===!0?`${t.session?.modelId??"muse"} \xB7 ${T?"\u8FD0\u884C\u4E2D":t.status==="starting"?"\u542F\u52A8\u4E2D":"\u7A7A\u95F2"}`:"\u5DF2\u5173\u95ED"}),y==null?null:(0,w.jsx)("span",{className:"mc-usage",children:`${Math.round((y.usedTokens??0)/1e3)}k / ${y.windowTokens===null||y.windowTokens===void 0?"?":Math.round(y.windowTokens/1e3)+"k"}`}),m>0?(0,w.jsx)("span",{className:"dsw-mc-badge",children:String(m)}):null]});return t.enabled!==!0?(0,w.jsxs)("div",{className:"mc-root",children:[M,(0,w.jsx)(To,{budget:v}),(0,w.jsx)(Co,{sessionId:e.sessionId}),(0,w.jsxs)("div",{className:"mc-off",children:[(0,w.jsx)("div",{children:b?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF0CMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002":x?"Muse \u4F1A\u8BDD\u5DF2\u7ED3\u675F\uFF0C\u53EF\u4EE5\u91CD\u65B0\u5F00\u59CB\u540C\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002":"Muse Code \u5F00\u5173\u662F\u5173\u95ED\u7684\u3002"}),(0,w.jsx)("div",{children:b?"\u5148\u5728\u4E0A\u65B9\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\uFF0C\u518D\u6253\u5F00\u8F93\u5165\u6846\u5DE6\u4FA7\u7684\u300CMuse\u300D\u5F00\u5173\u3002":x?"\u70B9\u51FB\u4E0B\u9762\u6309\u94AE\u91CD\u65B0\u542F\u52A8\uFF0C\u5DE5\u4F5C\u533A\u4E0E\u82B1\u8D39\u8D26\u672C\u4FDD\u6301\u4E0D\u53D8\u3002":"\u6253\u5F00\u8F93\u5165\u6846\u5DE6\u4FA7\u7684\u300CMuse\u300D\u5F00\u5173\uFF0C\u8FD9\u4E2A\u9762\u677F\u5C31\u4F1A\u63A5\u5165\u540C\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002"}),x&&!b?(0,w.jsx)(jt,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",onClick:()=>vn(nn+"/enable",{enabled:!0,sessionId:e.sessionId}).then(g=>{let W=g?.snapshot;W!==void 0&&Gt.set({...Gt.get(),...W})}).catch(g=>o(g instanceof Error?g.message:String(g))),children:"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD"}):null,t.lastError===null||t.lastError===void 0?null:(0,w.jsx)("div",{className:"mc-error",children:String(t.lastError)}),a===""?null:(0,w.jsx)("div",{className:"mc-error",children:a})]})]}):(0,w.jsxs)("div",{className:"mc-root",children:[M,(0,w.jsx)(To,{budget:v}),(0,w.jsx)(Co,{sessionId:e.sessionId}),(0,w.jsx)(fl,{}),m>0?(0,w.jsx)("div",{className:"mc-attention",children:[...t.approvals.map(g=>(0,w.jsx)(ul,{approval:g},g.approvalId)),...t.questions.map(g=>(0,w.jsx)(dl,{question:g},g.userInputId))]}):null,(0,w.jsxs)("div",{className:"mc-scroll",ref:i,onScroll:C,children:[h.length===0?(0,w.jsx)("div",{className:"mc-empty",children:"\u5728\u4E0B\u9762\u8F93\u5165\u4EFB\u52A1\uFF0CMuse Code \u4F1A\u5728\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u5F00\u59CB\u5DE5\u4F5C\uFF1B\u804A\u5929\u91CC\u7684\u5DE5\u5177\u4E0E\u8FD9\u91CC\u5171\u4EAB\u540C\u4E00\u4E2A\u4F1A\u8BDD\u3002"}):h.map(g=>(0,w.jsx)(Pd,{item:g},g.itemId)),T?(0,w.jsx)("div",{className:"mc-who",children:"Muse \u6B63\u5728\u8FD0\u884C\u2026"}):null]}),(0,w.jsxs)("div",{className:"mc-compose",children:[t.lastError===null||t.lastError===void 0?null:(0,w.jsx)("div",{className:"mc-error",children:String(t.lastError)}),a===""?null:(0,w.jsx)("div",{className:"mc-error",children:a}),(0,w.jsx)("textarea",{value:n,disabled:b,placeholder:b?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0CMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u540E\u624D\u80FD\u7EE7\u7EED\u3002":T?"Muse \u6B63\u5728\u8FD0\u884C\uFF1A\u56DE\u8F66\u628A\u8FD9\u6761\u6D88\u606F\u63D2\u8FDB\u5F53\u524D\u56DE\u5408\uFF08steer\uFF09":"\u4EA4\u7ED9 Muse Code \u7684\u4EFB\u52A1\uFF0C\u56DE\u8F66\u53D1\u9001\uFF08Shift+\u56DE\u8F66\u6362\u884C\uFF09",onChange:g=>r(g.target.value),onKeyDown:g=>{g.key!=="Enter"||g.shiftKey||g.nativeEvent?.isComposing||(g.preventDefault(),G().catch(()=>{}))}}),(0,w.jsxs)("div",{className:"mc-compose-row",children:[(0,w.jsx)(Wa,{size:"md",material:"tinted",className:"mc-send bg-blue-600 text-white",disabled:b||n.trim()==="",pendingLabel:"\u53D1\u9001\u4E2D",successLabel:"\u5DF2\u53D1\u9001",resetAfter:1600,onAction:()=>G(),onActionError:g=>o(g instanceof Error?g.message:String(g)),children:T?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u53D1\u9001"}),T?(0,w.jsx)(jt,{size:"md",material:"tinted",className:"bg-rose-600 text-white",onClick:()=>vn(nn+"/interrupt",{}).catch(g=>o(g instanceof Error?g.message:String(g))),children:"\u505C\u6B62"}):null,(0,w.jsx)("span",{className:"mc-hint",children:`\u4F1A\u8BDD ${String(t.session?.sessionId??"").slice(0,8)}`})]})]})]})}function Ro(){try{Ao.get("sidebarRight")?.openTab?.(ll,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function il(){try{let e=Ao.get("sidebarRight");Gt.tabId!==void 0&&e?.close?.(Gt.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var Ao;function Bd(){if(document.getElementById(al)!==null)return()=>{};let e=document.createElement("style");return e.id=al,e.textContent=tl+`
`+Ed,document.head.appendChild(e),()=>{e.remove()}}function zd(e){Ao=e,e.effect(Bd,"muse-code styles"),e.effect(()=>()=>{Gt.source?.close(),Gt.source=void 0},"muse-code sse"),e.slots.inject(nl,()=>e.slots.register({name:nl,id:Sd,order:-100},cl)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:rl,kind:ll,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:rl,inject:t=>({sessionId:t})},hl))}var Dd=["slots"],_d={store:Gt,Toggle:cl,Panel:hl,ApprovalCard:ul,QuestionCard:dl,BudgetBar:To,SandboxNotice:fl,SettingsStrip:Co};

return module.exports;}})
