window.__ModuleLoader__.load({id:'dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var Ml=Object.create;var Hr=Object.defineProperty;var El=Object.getOwnPropertyDescriptor;var Rl=Object.getOwnPropertyNames;var Tl=Object.getPrototypeOf,Cl=Object.prototype.hasOwnProperty;var Aa=(e,t)=>()=>(e&&(t=e(e=0)),t);var Io=(e,t)=>{for(var n in t)Hr(e,n,{get:t[n],enumerable:!0})},Oo=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Rl(t))!Cl.call(e,a)&&a!==n&&Hr(e,a,{get:()=>t[a],enumerable:!(r=El(t,a))||r.enumerable});return e};var Go=(e,t,n)=>(n=e!=null?Ml(Tl(e)):{},Oo(t||!e||!e.__esModule?Hr(n,"default",{value:e,enumerable:!0}):n,e)),Al=e=>Oo(Hr({},"__esModule",{value:!0}),e);var Us={};Io(Us,{announce:()=>Qc,prepareAnnouncements:()=>Jc,setAnnouncer:()=>Zc});function Zc(e){la=e}function ja(e,t){let n=$s.get(e);n||$s.set(e,n={});let r=n[t];if(r?.isConnected)return r;let a=e.createElement("div");return a.setAttribute("role",t==="assertive"?"alert":"status"),a.setAttribute("aria-live",t),a.setAttribute("aria-atomic","true"),a.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),a.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(a),n[t]=a,a}function Jc(e){la||!e.body||(ja(e,"polite"),ja(e,"assertive"))}function Qc(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(la)return la(e,t);if(!n?.body)return;let r=ja(n,t);r.textContent="",clearTimeout(Ws[t]),Ws[t]=setTimeout(()=>{r.textContent=e},100)}var $s,la,Ws,Hs=Aa(()=>{$s=new WeakMap,Ws={}});function ui(e){if(Qa.has(e))return Qa.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return Qa.set(e,n),n}function lu(e,t,n){if(!e.head)return;let r=e.defaultView;ui(e)===""&&r&&"adoptedStyleSheets"in e?uu(e,r,t,n):cu(e,t,n)}function cu(e,t,n){let r=e.getElementById(t);if(r){if(eo.get(r)===n)return;r.textContent!==n&&(r.textContent=n),eo.set(r,n);return}let a=e.createElement("style");a.id=t;let o=ui(e);o&&(a.nonce=o),a.textContent=n,eo.set(a,n);let i=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');i.length?i[i.length-1].after(a):e.head.prepend(a)}function uu(e,t,n,r){let a=ci().get(e);a||ci().set(e,a=new Map);let o=a.get(n);o||a.set(n,o={sheet:new t.CSSStyleSheet,css:""}),o.css!==r&&(o.sheet.replaceSync(r),o.css=r),e.adoptedStyleSheets.includes(o.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,o.sheet])}function di(e){lu(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var ci,Qa,eo,fi=Aa(()=>{ci=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,Qa=new WeakMap;eo=new WeakMap});function hi(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function pi(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var mi=Aa(()=>{});var ef={};Io(ef,{__test:()=>Qd,apply:()=>Zd,inject:()=>Jd});module.exports=Al(ef);var ze=require("react");var cn=require("react"),zs=require("react-dom");var It=require("react");var yr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function Yn(e,t){let n=[],r=0,a=0;for(let o=0;o<e.length;o++){let i=e[o];i==="("?r++:i===")"?r--:i===t&&r===0&&(n.push(e.slice(a,o)),a=o+1)}return n.push(e.slice(a)),n.map(o=>o.trim()).filter(Boolean)}var kr=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function ir(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?kr(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Fa(e,t,n){let[r,a,o,i]=Yn(e," ");return i?[r==="right"?t-ir(a,t):ir(a,t),o==="bottom"?n-ir(i,n):ir(i,n)]:((r==="top"||r==="bottom"||a==="left"||a==="right")&&([r,a]=[a,r]),[ir(r,t),ir(a,n)])}var $o=new WeakMap;function lr(e,t=""){let n=$o.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let o=a.getContext("2d",{willReadFrequently:!0});o&&(o.drawImage(e,0,0,1,1),o.getImageData(0,0,1,1),r=!0)}catch{}return $o.set(e,{key:t,ok:r}),r}var La=new WeakMap;function Na(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=La.get(e);if(!n){let r=n=new Set;La.set(e,r),e.addEventListener("load",()=>{La.delete(e),r.forEach(a=>a())},{once:!0})}return n.add(t),!1}var Ll=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},Xr=new Map;function Yo(e){let t=Xr.get(e);return t||(Xr.size>200&&Xr.clear(),t=new Image,Ll(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,Xr.set(e,t)),t}function Wo(e,t,n,r,a,o,i){let s=i.objectFit,u=a.w,l=a.h;if(s!=="fill"){let b=Math.min(a.w/n,a.h/r),C=s==="cover"?Math.max(a.w/n,a.h/r):s==="none"?1:s==="scale-down"?Math.min(1,b):b;u=n*C,l=r*C}let[f,h]=Fa(i.objectPosition,a.w-u,a.h-l),w=o>0||u>a.w+.5||l>a.h+.5;w&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o),e.clip()),e.drawImage(t,a.x+f,a.y+h,u,l),w&&e.restore()}var Uo=new WeakMap,Ho=!1;function Pl(e,t,n,r,a,o){if(Ho)return;let i=`${n}|${o}|${Math.round(r.w)}x${Math.round(r.h)}`,s=Uo.get(t);if(!s||s.key!==i){let u=t.cloneNode(!0),l=[t,...t.querySelectorAll("*")],f=[u,...u.querySelectorAll("*")];l.forEach((w,b)=>{let C=getComputedStyle(w),T=f[b];T.removeAttribute("class"),T.style.fill=C.fill,T.style.stroke=C.stroke,T.style.animation="none"}),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(r.w)),u.setAttribute("height",String(r.h)),u.style.color=n;let h=new Image;h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(u))}`,s={key:i,image:h},Uo.set(t,s)}Na(s.image,a)&&(lr(s.image)?e.drawImage(s.image,r.x,r.y,r.w,r.h):Ho=!0)}function Xo(e,t){let n=[];for(let r of e){let a=Yn(r," "),o=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)o.unshift(a.pop());if(!a.length)continue;let i=a.join(" ").replace(/currentcolor/gi,t);o.length||n.push({color:i,at:null,px:!1});for(let s of o)n.push({color:i,at:parseFloat(s),px:s.endsWith("px")})}return n.length>1?n:null}function Fl(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let a=!!r[1],o=Yn(r[3],","),i=o[0]??"",s=i.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),u=s===""&&i!=="";if(r[2]==="linear"){let C=Math.PI,T="",_=u;if(/^to\s/.test(s)){let m=/top/.test(s)?"t":/bottom/.test(s)?"b":"",v=/left/.test(s)?"l":/right/.test(s)?"r":"";m&&v?T=m+v:C={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[m||v]??Math.PI,_=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(s)){let m=parseFloat(s);C=s.endsWith("turn")?m*Math.PI*2:s.endsWith("grad")?m*Math.PI/200:s.endsWith("rad")?m:m*Math.PI/180,_=!0}let k=Xo(_?o.slice(1):o,t);return k&&{kind:"linear",repeating:a,stops:k,angle:C,corner:T}}let l=u||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s),[f="",h="center"]=l?s.split(/\s*\bat\s+/):[],w=f.match(/-?[\d.]+(px|%)/g)??[],b=Xo(l?o.slice(1):o,t);return b&&{kind:"radial",repeating:a,stops:b,circle:/circle/.test(f)||w.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:w,at:h}}var qr=new Map;function Nl(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=qr.get(n);return r||(qr.size>300&&qr.clear(),r=Yn(t,",").map(a=>Fl(a,e.color)),qr.set(n,r)),r}function qo(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Vo(e,t,n,r=1){let a=e.map(f=>f.at===null?null:f.px?f.at/Math.max(t,1e-6):f.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let f=1;f<a.length;f++){if(a[f]===null){let h=f;for(;a[h]===null;)h++;let w=a[f-1],b=Math.max(a[h],w);for(let C=f;C<h;C++)a[C]=w+(b-w)*(C-f+1)/(h-f+1)}a[f]=Math.max(a[f],a[f-1])}let o=[];e.forEach((f,h)=>{let w=a[h],b=e[h-1],C=e[h+1],T=!yr(f.color),_=T&&!!b&&yr(b.color),k=T&&!!C&&yr(C.color);_&&o.push([w,qo(b.color)]),k&&o.push([w,qo(C.color)]),!_&&!k&&o.push([w,f.color])});let i=o[0][0],s=o[o.length-1][0],u=s-i;if(n&&u>1e-4){let f=Math.floor(-i/u),h=Math.ceil((r-i)/u)-f;if(h>200)return null;let w=o;o=[];for(let b=f;b<f+h;b++)for(let[C,T]of w)o.push([C+b*u,T]);i+=f*u,s=i+h*u}let l=Math.max(s-i,.02/Math.max(t,1e-6));return{from:i,to:i+l,stops:o.map(([f,h])=>[Math.min(1,Math.max(0,(f-i)/l)),h])}}function Bl(e,t,n,r){if(t.kind==="linear"){let C=t.angle;if(t.corner){let Y=Math.atan2(r,n);C={tr:Y,br:Math.PI-Y,bl:Math.PI+Y,tl:-Y}[t.corner]??Y}let T=Math.sin(C),_=Math.cos(C),k=Math.abs(n*T)+Math.abs(r*_),m=Vo(t.stops,k,t.repeating);if(!m)return;let v=Y=>n/2+T*k*(Y-.5),g=Y=>r/2-_*k*(Y-.5),x=e.createLinearGradient(v(m.from),g(m.from),v(m.to),g(m.to));for(let[Y,Q]of m.stops)x.addColorStop(Y,Q);e.fillStyle=x,e.fillRect(0,0,n,r);return}let[a,o]=Fa(t.at,n,r),i=[Math.abs(a),Math.abs(n-a)],s=[Math.abs(o),Math.abs(r-o)],u=t.extent.startsWith("closest")?Math.min:Math.max,l=u(...i),f=u(...s);if(t.size.length?(l=kr(t.size[0],n),f=t.size[1]?kr(t.size[1],r):l):t.circle?l=f=t.extent.endsWith("corner")?Math.hypot(l,f):u(l,f):t.extent.endsWith("corner")&&(l*=Math.SQRT2,f*=Math.SQRT2),l<.01||f<.01)return;let h=Vo(t.stops,l,t.repeating,Math.hypot(Math.max(...i)/l,Math.max(...s)/f));if(!h)return;let w=Math.max(0,l*h.from),b=e.createRadialGradient(0,0,w,0,0,Math.max(l*h.to,w+.001));for(let[C,T]of h.stops)b.addColorStop(C,T);e.save(),e.translate(a,o),e.scale(1,f/l),e.fillStyle=b,e.fillRect(-a,-o*l/f,n,r*l/f),e.restore()}function zl(e,t,n,r,a){let o=Nl(t),i=Yn(t.backgroundSize,","),s=Yn(t.backgroundPosition,","),u=Yn(t.backgroundRepeat,",");for(let l=o.length-1;l>=0;l--){let f=o[l];if(!f)continue;let h=null,w=n.w,b=n.h;if(f.kind==="url"){if(h=Yo(f.src),!Na(h,a)||!lr(h))continue;w=h.naturalWidth,b=h.naturalHeight}let C=i[l%i.length]??"auto";if(C==="cover"||C==="contain"){let j=(C==="cover"?Math.max:Math.min)(n.w/w,n.h/b);w*=j,b*=j}else{let[j="auto",D="auto"]=Yn(C," "),te=w/b;j!=="auto"&&(w=kr(j,n.w)),D!=="auto"&&(b=kr(D,n.h)),h&&j!=="auto"&&D==="auto"&&(b=w/te),h&&j==="auto"&&D!=="auto"&&(w=b*te)}if(!(w>=.5&&b>=.5))continue;let[T,_]=Fa(s[l%s.length]??"0% 0%",n.w-w,n.h-b),k=u[l%u.length]??"repeat",[m,v=m]=k.split(" "),g=k!=="repeat-y"&&m!=="no-repeat",x=k!=="repeat-x"&&v!=="no-repeat",Y=n.x+T,Q=n.y+_,ne=g?Math.floor((r.x-Y)/w):0,se=g?Math.floor((r.x+r.w-Y-.01)/w):0,ee=x?Math.floor((r.y-Q)/b):0,le=x?Math.floor((r.y+r.h-Q-.01)/b):0;if(!((se-ne+1)*(le-ee+1)>400))try{for(let j=ee;j<=le;j++)for(let D=ne;D<=se;D++)e.save(),e.translate(Y+D*w,Q+j*b),h?e.drawImage(h,0,0,w,b):Bl(e,f,w,b),e.restore()}catch{e.restore()}}}function Dl(e,t,n,r,a,o,i,s){let u=t.textContent??"",l=u.replace(/\s+/g," ").trim();if(!l)return;s.selectNodeContents(t);let f=[...s.getClientRects()].filter(v=>v.width>.5);if(!f.some(i))return;let h=n.textTransform;h==="uppercase"?l=l.toLocaleUpperCase(o):h==="lowercase"?l=l.toLocaleLowerCase(o):h==="capitalize"&&(l=l.replace(/(^|\s)(\S)/g,(v,g,x)=>g+x.toUpperCase()));let w=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=w?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let b=e.measureText("Hg\u0130\u015F"),C=b.fontBoundingBoxAscent,T=b.fontBoundingBoxDescent,_=e.measureText(" ").width,k=l.split(" "),m=0;f.forEach((v,g)=>{let x="";if(g===f.length-1)x=k.slice(m).join(" ");else for(;m<k.length;){let ne=x?`${x} ${k[m]}`:k[m];if(x&&e.measureText(ne).width>v.width+1)break;x=ne,m++}if(!x||!i(v))return;let Y=g===0&&!w&&/^\s/.test(u)&&v.width-e.measureText(x).width>_*.5?_:0,Q=v.top-a+(v.height-(C+T))/2+C;e.fillText(x,v.left-r+Y,Q)})}var qn;function _l(e,t,n,r){let a=e.getTransform(),o=a.a,i=a.d,s=Math.max(0,Math.floor(t.x*o+a.e)),u=Math.max(0,Math.floor(t.y*i+a.f)),l=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o+a.e))-s,f=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*i+a.f))-u;if(l<1||f<1)return;let h=Math.ceil(r*o*3);qn??=document.createElement("canvas"),qn.width=l+2*h,qn.height=f+2*h;let w=qn.getContext("2d");w&&(w.imageSmoothingEnabled=!1,w.drawImage(e.canvas,s,u,l,f,h,h,l,f),w.drawImage(qn,h,h,1,f,0,h,h,f),w.drawImage(qn,h+l-1,h,1,f,h+l,h,h,f),w.drawImage(qn,0,h,l+2*h,1,0,0,l+2*h,h),w.drawImage(qn,0,h+f-1,l+2*h,1,0,h+f,l+2*h,h),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(s,u,l,f),e.filter=`blur(${r*o}px)`,e.drawImage(qn,s-h,u-h),e.restore())}function Il(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function Ol(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let T=new Path2D;return T.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),T}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[a,o=""]=r[1].split(/\s+round\s+/),i=(T,_)=>T.endsWith("%")?parseFloat(T)/100*_:parseFloat(T)||0,s=a.trim().split(/\s+/),u=i(s[0],t.h),l=i(s[1]??s[0],t.w),f=i(s[2]??s[0],t.h),h=i(s[3]??s[1]??s[0],t.w),w=Math.max(0,t.w-h-l),b=Math.max(0,t.h-u-f),C=new Path2D;return C.roundRect(t.x+h,t.y+u,w,b,Math.min(o?i(o.trim().split(/\s+/)[0],Math.min(w,b)):0,w/2,b/2)),C}var Ko=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Pa;function Gl(e){if(Pa?.of===e)return Pa.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Pa={of:e,is:t},t}function Cn(e,t,n){let{origin:r,region:a,pinnedIn:o,skip:i,onStale:s,cacheKey:u=document.documentElement.className,found:l}=n,f=r.left,h=r.top,w=[],b=m=>!a||m.right>a.left&&m.left<a.right&&m.bottom>a.top&&m.top<a.bottom,C=Gl(document.documentElement.lang),T=document.createRange(),_=(m,v,g=!1,x=getComputedStyle(m),Y)=>{if(i?.(m)||x.display==="none"||x.visibility==="hidden")return;let Q=v*Number(x.opacity);if(Q<.01)return;if(!g&&m!==t&&(x.position==="fixed"||x.position==="sticky")){w.push({element:m,opacity:v}),l?.pinned.push(m);return}let ne=()=>{let j=/flex|grid/.test(x.display),D=[];for(let te of m.childNodes){if(!(te instanceof Element)){D.push({node:te,childStyle:null,layer:1,z:0});continue}let q=getComputedStyle(te),L;if(q.position!=="fixed"&&q.position!=="sticky"&&q.display!=="contents"&&(L=te.getBoundingClientRect(),Ko(L)||!b(L)))continue;let[B,H]=Il(q,j);D.push({node:te,childStyle:q,layer:B,z:H,rect:L})}D.sort((te,q)=>te.layer-q.layer||te.z-q.z);for(let{node:te,childStyle:q,rect:L}of D)q?_(te,Q,!1,q,L):te.nodeType===Node.TEXT_NODE&&(e.globalAlpha=Q,Dl(e,te,x,f,h,C,b,T))};if(x.display==="contents"){ne();return}let se=Y??m.getBoundingClientRect();if(Ko(se)||!b(se))return;if(l){if(g)l.touched=!0;else if(!l.loose){let j=m.style;l.loose=x.animationName!=="none"||x.backgroundImage!=="none"&&x.backgroundAttachment.includes("fixed")||!!j&&!!(j.transform||j.translate||j.rotate||j.scale)}}let ee={x:se.left-f,y:se.top-h,w:se.width,h:se.height},le=Ol(x.clipPath,ee);le&&(e.save(),e.clip(le));try{k(m,x,se,ee,Q,ne)}finally{le&&e.restore()}},k=(m,v,g,x,Y,Q)=>{let ne=Math.min(parseFloat(v.borderTopLeftRadius)||0,g.width/2,g.height/2),se=/blur\(([\d.]+)px\)/.exec(v.backdropFilter);se&&_l(e,x,ne,Number(se[1])),e.globalAlpha=Y;let ee=v.backgroundClip!=="text";if(ee&&yr(v.backgroundColor)&&(e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,ne),e.fillStyle=v.backgroundColor,e.fill()),ee&&v.backgroundImage!=="none"){let D={...x};a&&(D.x=Math.max(x.x,a.left-f),D.y=Math.max(x.y,a.top-h),D.w=Math.min(x.x+x.w,a.right-f)-D.x,D.h=Math.min(x.y+x.h,a.bottom-h)-D.y);let te=v.backgroundAttachment.includes("fixed")?{x:-f,y:-h,w:innerWidth,h:innerHeight}:x;e.save(),e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,ne),e.clip(),zl(e,v,te,D,s),e.restore()}let le=parseFloat(v.borderTopWidth)||0;if(le>0&&v.borderTopStyle!=="none"&&yr(v.borderTopColor)&&(e.beginPath(),e.roundRect(x.x+le/2,x.y+le/2,x.w-le,x.h-le,Math.max(0,ne-le/2)),e.lineWidth=le,e.strokeStyle=v.borderTopColor,e.setLineDash(v.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),m instanceof SVGSVGElement){Pl(e,m,v.color,x,s,u);return}if(m instanceof HTMLCanvasElement){m.width&&m.height&&lr(m)&&e.drawImage(m,x.x,x.y,x.w,x.h);return}if(m instanceof HTMLImageElement){let D=m.currentSrc||m.src;if(!D)return;let te=m.complete&&m.naturalWidth&&lr(m,D)?m:Yo(D);Na(te,s)&&lr(te,D)&&Wo(e,te,te.naturalWidth,te.naturalHeight,x,ne,v);return}if(m instanceof HTMLVideoElement){m.readyState>=2&&m.videoWidth&&lr(m,m.currentSrc)&&Wo(e,m,m.videoWidth,m.videoHeight,x,ne,v);return}let j=m!==t&&v.overflow!=="visible"&&m!==document.body&&m!==document.documentElement;j&&(e.save(),e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,ne),e.clip()),Q(),j&&e.restore()};_(t,1);for(let m=0;m<w.length;m++){if(o){let v=w[m].element.getBoundingClientRect();if(!(v.right>o.left&&v.left<o.right&&v.bottom>o.top&&v.top<o.bottom))continue}_(w[m].element,w[m].opacity,!0)}e.globalAlpha=1}function cr(e,t,n,r,a){Cn(e,t,{...a,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}function At(e,t,{omega:n,zeta:r},a){let o=e.x-t;if(r>.9995){let u=e.v+n*o,l=Math.exp(-n*a);e.x=t+(o+u*a)*l,e.v=(e.v-n*u*a)*l}else{let u=n*Math.sqrt(1-r*r),l=(e.v+r*n*o)/u,f=Math.exp(-r*n*a),h=Math.cos(u*a),w=Math.sin(u*a),b=(o*h+l*w)*f;e.x=t+b,e.v=f*u*(l*h-o*w)-r*n*b}let i=Math.max(1,Math.abs(t)),s=Math.abs(e.x-t)<5e-4*i&&Math.abs(e.v)<.005*i;return s&&(e.x=t,e.v=0),!s}var Sr={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},et={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},za={...Sr,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},$l={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},jo={...Sr,stack:3.5,hold:.5},rf={...za,stack:jo.stack,hold:jo.hold},sn={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Qt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},ht={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Gn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Da(e){return Gn.on?Math.min(Math.max(Gn.reach*e,Gn.reachMin),Math.max(Gn.reachMin,Gn.reachMax)):0}var Fn={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Ba=new WeakSet;var Qo=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Zo(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var at=(e,t,n)=>e+(t-e)*n,X=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Sn=(e,t,n)=>{let r=X((n-e)/(t-e));return r*r*(3-2*r)},Vn=(e,t,n)=>[at(e[0],t[0],n),at(e[1],t[1],n),at(e[2],t[2],n)],Mr=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Wl=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function $n(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(Wl(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var ur=120,Jo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Ul=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Hl=`#version 300 es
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
`;function Xl(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(c,d)=>{let R=t.createShader(c);return R?(t.shaderSource(R,d),t.compileShader(R),R):null},r=n(t.VERTEX_SHADER,Ul),a=n(t.FRAGMENT_SHADER,Hl),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){for(let c of[r,a])t.getShaderParameter(c,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(c));return null}t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let i=t.getAttribLocation(o,"a");t.enableVertexAttribArray(i),t.vertexAttribPointer(i,2,t.FLOAT,!1,0,0);let s=()=>{let c=document.createElement("canvas");return{canvas:c,ctx:c.getContext("2d")}},u=c=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,c?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},l=c=>{let d=t.createTexture();return t.bindTexture(t.TEXTURE_2D,d),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),u(c),c&&t.generateMipmap(t.TEXTURE_2D),d},f=s(),h=(c,d,R,S)=>{let p=d.width,E=d.height;if(!c.tex||c.w!==p||c.h!==E?(c.tex&&t.deleteTexture(c.tex),c.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,c.tex),u(R),t.texStorage2D(t.TEXTURE_2D,R?Math.floor(Math.log2(Math.max(p,E)))+1:1,t.RGBA8,p,E),c.w=p,c.h=E,S=null):t.bindTexture(t.TEXTURE_2D,c.tex),S&&f.ctx){let A=Math.min(p,Math.max(f.canvas.width,S.w)),W=Math.min(E,Math.max(f.canvas.height,S.h));(f.canvas.width!==A||f.canvas.height!==W)&&(f.canvas.width=A,f.canvas.height=W),S={x:Math.min(S.x,p-A),y:Math.min(S.y,E-W),w:A,h:W};let G=f.ctx;G.globalCompositeOperation="copy",G.imageSmoothingEnabled=!1,G.drawImage(d,S.x,S.y,S.w,S.h,0,0,S.w,S.h),t.texSubImage2D(t.TEXTURE_2D,0,S.x,E-S.y-S.h,t.RGBA,t.UNSIGNED_BYTE,f.canvas)}else S=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,d);return R&&t.generateMipmap(t.TEXTURE_2D),S??null},w=s(),b=s();if(!w.ctx||!b.ctx)return null;let C=12,T=new Map,_=0,k=(c,d)=>{let R=s();return R.canvas.width=c,R.canvas.height=d,R},m=(c,d,R,S)=>{let p=`${c}x${d}|${R}x${S}`,E=T.get(p);if(!E){if(T.size>=C){let A="",W=1/0;for(let[Z,F]of T)F.used<W&&([A,W]=[Z,F.used]);let G=T.get(A);for(let Z of G?[G.back,G.front]:[])Z&&(Z.canvas.width=Z.canvas.height=0);T.delete(A)}T.set(p,E={back:k(c,d),front:null,used:0})}return R&&!E.front&&(E.front=k(R,S)),E.used=++_,E},v={most:2},g=(c,d)=>{let R=c.refraction;if(!R||c.blob?.material||X(R.blurMix??1)<1)return 0;let S=Math.max(0,R.blur??0)*Math.min(1,Math.max(.05,c.tune?.frostEdge??1))*d;return S>0?X(Math.floor(Math.log2(S*.8)-.5),0,v.most):0},x=new Map,Y=s();if(!Y.ctx)return null;let Q=[],ne=new Map,se=.5,ee=400,le=2e3,j=!1,D=!1,te={back:l(!0),front:l(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,te.front),t.activeTexture(t.TEXTURE0);let q=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(o,"uBack"),0),t.uniform1i(t.getUniformLocation(o,"uFront"),1),t.uniform1i(t.getUniformLocation(o,"uAround"),2);let L={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(o,"uFrostPic"),3);let B=t.getUniformLocation(o,"uFrostPass"),H=0,z={tex:null,fbo:null,w:0,h:0,broken:!1},ye=(c,d)=>{if(z.broken)return!1;if(z.tex&&z.w>=c&&z.h>=d)return!0;let R=Math.max(z.w,c),S=Math.max(z.h,d);return z.tex&&t.deleteTexture(z.tex),z.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,z.tex),u(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,R,S),z.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,z.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,z.tex,0),z.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),z.w=R,z.h=S,!z.broken},he=new Map,O=c=>(he.has(c)||he.set(c,t.getUniformLocation(o,c)),he.get(c)??null),V=[],P=[],U=[],M=(c,d,R,S,p)=>{P.push(c),U.push(R===void 0?1:S===void 0?2:p===void 0?3:4),V.push(d,R??0,S??0,p??0)},ke=new Map,xe=()=>{for(let c=0;c<P.length;c++){let d=c*4,R=V[d],S=V[d+1],p=V[d+2],E=V[d+3],A=ke.get(P[c]);if(A&&A[0]===R&&A[1]===S&&A[2]===p&&A[3]===E)continue;A?[A[0],A[1],A[2],A[3]]=[R,S,p,E]:ke.set(P[c],A=[R,S,p,E]);let W=O(P[c]);U[c]===1?t.uniform1f(W,R):U[c]===2?t.uniform2f(W,R,S):U[c]===3?t.uniform3f(W,R,S,p):t.uniform4f(W,R,S,p,E)}},Re=new WeakMap,je=new Set,Te=window.matchMedia("(prefers-reduced-motion: reduce)"),ot=!1,vt=document.createElement("canvas");vt.width=vt.height=1;let $=vt.getContext("2d",{willReadFrequently:!0}),Yt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,pt=new Map,Ht=c=>{if(!$)return[1,1,1,1];let d=Yt.test(c)&&!/currentcolor/i.test(c),R=d?pt.get(c):void 0;if(R)return[R[0],R[1],R[2],R[3]];let S=document.createElement("span");S.style.color=c,document.body.appendChild(S);let p=getComputedStyle(S).color;S.remove(),$.clearRect(0,0,1,1),$.fillStyle=p,$.fillRect(0,0,1,1);let[E,A,W,G]=$.getImageData(0,0,1,1).data;return d&&(pt.size>400&&pt.clear(),pt.set(c,[E/255,A/255,W/255,G/255])),[E/255,A/255,W/255,G/255]},Ce={x:0,y:0,active:!1,moved:!1,mix:0},De={x:0,y:0,over:null,id:-1},Ge=new Map,Ue=!1,xt=c=>c.canvas.parentElement,$t=c=>!!c.blob&&Math.abs(De.x-(c.sx-c.bodyX+c.blob.x))<=c.blob.hx&&Math.abs(De.y-(c.sy+c.blob.y))<=c.blob.hy,Ke=(c,d)=>{if((Math.abs(De.x-d.sx)>d.hx||Math.abs(De.y-d.sy)>d.hy)&&!$t(d))return!1;if(d.free)return!0;let R=xt(c);return!!R&&De.over instanceof Node&&R.contains(De.over)&&!R.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Fe=c=>{let d=xt(c);for(let[R,S]of Ge){let p=xt(R);if(R!==c&&!S.free&&R.visible&&d&&p&&p!==d&&d.contains(p)&&Ke(R,S))return!1}return!0},ut=(c,d,R)=>{let S=Ge.get(c);if(!S)return!1;let p=S.press||S.key,E=sn.on&&p?sn.press:0;if(R){let A=S.glow.x!==E;return S.glow.x=E,S.glow.v=0,A}return At(S.glow,E,p?{omega:2*Math.PI/Math.max(sn.rise,.01),zeta:X(1-sn.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(sn.fade,.01),zeta:1},d)},Ye=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",it=new Map,Ft=(c,d=!1)=>{if(d)return{...Ft(c),...$l};if(c<=0)return Sr;if(c>=1)return za;let R={...Sr};for(let S of Object.keys(R))R[S]=at(Sr[S],za[S],c);return R},Lt=(c,d,R,S,p,E=!1,A=!1)=>{let W=xt(c);if(!W)return null;let G=it.get(c);G||it.set(c,G={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let Z=W.getBoundingClientRect();G.glow.x<.08&&(G.spread.x=G.spread.v=0),G.x=d===void 0?0:X(d-(Z.left+Z.width/2),-Z.width/2,Z.width/2),G.y=R===void 0?0:X(R-(Z.top+Z.height/2),-Z.height/2,Z.height/2),G.choice=!!S,G.halo=E,G.brief=A,G.height=(S??p??W).offsetHeight,G.small=S?0:1-Sn(2,2.4,(p??W).offsetWidth/Math.max(G.height,1));let F=Ft(G.small,G.brief);return G.level=Math.min(Math.max(G.glow.x,0)+(S?F.select:1),F.stack),G.hold=F.hold,$e(),G},Me=(c,d,R)=>{let S=it.get(c);if(!S)return!1;if(R){let Z=S.glow.x!==0;return S.glow.x=S.glow.v=S.spread.x=S.spread.v=S.hold=0,Z}let p=S.by!==-1||S.key||S.hold>0,E=S.hold>0;S.hold=Math.max(0,S.hold-d);let A=Ft(S.small,S.brief),W=At(S.glow,p?S.level:0,{omega:p?A.riseSpeed:A.fadeSpeed,zeta:1},d),G=At(S.spread,p||S.glow.x>.004?1:0,{omega:A.spreadSpeed,zeta:1},d);return E||W||G&&S.glow.x>.004},lt=c=>{let d=it.get(c);if(!d||d.glow.x<=.004)return;let R=Ft(d.small,d.brief),S=Math.max(.5,c.grow??1),p=X(d.spread.x),E=d.choice?R.selectReach+R.selectSpread*p:R.reach+R.spread*p;return{x:d.x/S,y:d.y/S,r:d.height*E,amount:Math.max(0,d.glow.x)*R.amount,blob:1,halo:d.halo?{around:"body",amount:R.halo}:void 0}},yt=new Map,fn=c=>{let d=yt.get(c);return d||yt.set(c,d={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),d},Nt=(c,d)=>{let R=c.getBoundingClientRect();return{x:R.left+R.width/2-d.x.x,y:R.top+R.height/2-d.y.x}},vn=(c,d)=>{d.by=null,c.held=!1},hn=(c,d,R)=>{let S=yt.get(c);if(!S&&c.grow===void 0)return!1;let p=xt(c);if(!p)return!1;let E=S??fn(c);E.by&&(c.pull!==!0||!ht.on)&&vn(c,E);let A=1,W=1,G=!1;if(R)E.x.x=E.x.v=E.y.x=E.y.v=E.driftX=E.driftY=0;else if(E.by||E.x.x!==0||E.y.x!==0||E.x.v!==0||E.y.v!==0||E.driftX!==0||E.driftY!==0){let Tt=Math.max(p.offsetWidth,1),Ct=Math.max(p.offsetHeight,1),bt=Math.max(Tt,Ct),Et=bt<=ht.smallUntil,Oe=0,K=0,I=E.by;if(I){let ce=Nt(p,E),Be=Et?I.nowX-I.x-(ce.x-I.cx):I.nowX-X(I.nowX,ce.x-Tt/2,ce.x+Tt/2),ge=Et?I.nowY-I.y-(ce.y-I.cy):I.nowY-X(I.nowY,ce.y-Ct/2,ce.y+Ct/2),Pe=Et?ht.smallReach+ht.smallReachPerPx*bt:Math.min(ht.reachMax,ht.reach+ht.reachPerPx*bt);Oe=Zo(Be,Pe,ht.resistance),K=Zo(ge,Pe,ht.resistance),d>0&&(E.driftX+=((ce.x-I.lastX)/d-E.driftX)*Math.min(1,d*ht.driftIn),E.driftY+=((ce.y-I.lastY)/d-E.driftY)*Math.min(1,d*ht.driftIn)),I.lastX=ce.x,I.lastY=ce.y}else E.driftX=Math.abs(E.driftX)<1?0:E.driftX*Math.exp(-d*ht.driftOut),E.driftY=Math.abs(E.driftY)<1?0:E.driftY*Math.exp(-d*ht.driftOut);let ae=I?{omega:2*Math.PI/(ht.follow+ht.followPerPx*I.size),zeta:1}:{omega:2*Math.PI/ht.release,zeta:1-ht.releaseBounce},we=At(E.x,Oe,ae,d),Ne=At(E.y,K,ae,d),We=Et?ht.smallStretchMax:ht.stretchMax,oe=(ce,Be,ge)=>Math.min(We,ht.stretch*Math.abs(ce.x)/Be+ht.stretchPerSpeed*Math.abs(ce.v)+ht.stretchPerDrift*Math.abs(ge)),Ze=oe(E.x,Tt,E.driftX),Ee=oe(E.y,Ct,E.driftY);A=(1+Ze)/Math.sqrt(1+Ee),W=(1+Ee)/Math.sqrt(1+Ze),G=!!I||we||Ne||E.driftX!==0||E.driftY!==0}let Z=Math.abs(E.x.x)>.01||Math.abs(E.y.x)>.01,F=`${E.x.x.toFixed(3)}px`,ve=`${E.y.x.toFixed(3)}px`,pe=Z?E.own?`calc(${E.own[0]} + ${F}) calc(${E.own[1]??"0px"} + ${ve})`:`${F} ${ve}`:"",re=c.grow??1,Ie=Math.abs(A-1)<1e-4&&Math.abs(W-1)<1e-4,gt=Ie?re===1?"":re.toFixed(4):`${(re*A).toFixed(5)} ${(re*W).toFixed(5)}`;(pe!==E.moved||gt!==E.scaled)&&(G=!0),pe!==E.moved&&(p.style.translate=E.moved=pe),gt!==E.scaled&&(p.style.scale=E.scaled=gt);let fe=c.pulled??(c.pulled={x:0,y:0,sx:1,sy:1});return fe.x=Z?E.x.x:0,fe.y=Z?E.y.x:0,fe.sx=Ie?1:A,fe.sy=Ie?1:W,G},N=c=>{let d=Ce.x-c.screenX,R=Ce.y-c.screenY,S=Math.hypot(d,R),p=c.cursorLight?Ce.mix:0;return{aim:p>0&&S>.5?Math.round(Math.atan2(R,d)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:p}},be=(c,d)=>{let R=sn.on&&d.pointerLight!==!1?X(c.glow.x):0;if(R<=0)return null;let S=.2126*d.surface[0]+.7152*d.surface[1]+.0722*d.surface[2],p=c.onBlob&&c.blob?Math.max(c.blob.hx,c.blob.hy):Math.max(d.hx,d.hy),E=X(sn.size*2*p,sn.sizeMin,Math.max(sn.sizeMin,sn.sizeMax));return[c.x,c.y,E,R*X(at(sn.strengthDark,sn.strength,Sn(.25,.6,S)))]},ie=4,Le=Array.from({length:ie},(c,d)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(R=>`${R}[${d}]`)),Ae=Array.from({length:ie},(c,d)=>`uNearPair[${d}]`),He=Le[0].length*4+2,ue=c=>c.refraction?c.strength*Math.max(0,c.tune?.mirror??1)*X((1-c.refraction.frost)/.4):0,me=c=>{let d=c.reflection?X(c.reflection.height*et.reach,et.reachMin,Math.max(et.reachMin,et.reachMax)):0;return{deep:Math.max(.01,et.depth)*Math.max(1,Math.min(c.hx,c.hy,d||1/0)),reach:ue(c)>0&&c.reflection?d:0,soft:Math.max(0,et.soft)*d}},de=new Map,tt=new Set,kt=!1,pn=(c,d)=>{let R=xt(c);if(!R||!d||d.width<2||d.height<2)return null;let S=d.scale&&d.scale>0?d.scale:1,p=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)),E=d.refraction?(d.band??0)*d.unit:0;return{v:c,m:d,host:R,g:S,sx:d.screenX,sy:d.screenY,x:d.screenX+d.bodyX*S,y:d.screenY,hx:Math.max(d.hx,.5*d.unit)*S,hy:Math.max(d.hy,.5*d.unit)*S,r:p*S,fr:Math.min(Math.max(p,E),Math.max(0,Math.min(d.hx,d.hy)-.5))*S,rest:ur*d.unit*S,du:d.unit*S}},jt=(c,d,R,S,p)=>{let E=1/c.du,A=d.m,W=A.refraction,G=A.border?Math.max(0,A.borderWidth??1):0,Z=A.border??A.color;p.push((d.x-c.sx)*E,(d.y-c.sy)*E,d.hx*E,d.hy*E),p.push(d.r*E,d.fr*E,Math.max(R*E,.001),Math.max(A.bevel,2)*d.du*E),p.push(A.color[0],A.color[1],A.color[2],W?X(W.frost):0),p.push(Z[0],Z[1],Z[2],G>0?X(A.borderAlpha??1):0),p.push((W?.refract??0)*d.du*E,W?1:0,G*d.g*E,N(A).aim),p.push(A.shadow*A.strength,A.shadowSoftness*d.du*E,A.shadowOffset*d.du*E,d.du*E);let F=me(A),ve=ue(c.m);p.push(F.deep*d.g*E,F.reach*d.g*E,F.soft*d.g*E,ve>0?ue(A)/ve:0);let pe=A.glow??lt(d.v);pe?p.push((d.sx+pe.x*d.g-c.sx)*E,(d.sy+pe.y*d.g-c.sy)*E,pe.r*d.g*E,Math.max(0,pe.amount)):p.push(0,0,1,0);let re=Ge.get(d.v),Ie=re?be(re,A):null;Ie?p.push((d.sx+Ie[0]*d.g-c.sx)*E,(d.sy+Ie[1]*d.g-c.sy)*E,Ie[2]*d.g*E,Ie[3]):p.push(0,0,1,0),p.push(c.host.compareDocumentPosition(d.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,S)},Se=c=>{let d=[],R=new Set;for(let A of je){if(A.button!==!0||!A.visible)continue;R.add(A);let W=c.get(A);W===void 0&&c.set(A,W=A.lens(!1));let G=pn(A,W);G&&d.push(G)}tt=R;let S=new Set,p=new Set,E=new Set;for(let A of d){let W=[];for(let pe of d){if(pe===A||A.host.contains(pe.host)||pe.host.contains(A.host))continue;let re=Da(Math.min(A.rest,pe.rest));if(re<=0)continue;let Ie=Math.max(Math.abs(pe.x-A.x)-A.hx-pe.hx,Math.abs(pe.y-A.y)-A.hy-pe.hy),gt=re*(1-Sn(.5,1,Ie/re));gt>.05&&W.push({b:pe,gap:Ie,k:gt,join:(1-Sn(re/4,re/2,Ie))*X(Gn.light)})}W.sort((pe,re)=>pe.gap-re.gap);let G=[],Z=[];for(let{b:pe,k:re,join:Ie}of W.slice(0,ie))jt(A,pe,re,Ie,G),Z.push(pe.host);let F=de.get(A.v);((F?.length??0)!==G.length||G.some((pe,re)=>pe!==F[re]))&&S.add(A.v),G.length?(de.set(A.v,G),E.add(A.v)):de.delete(A.v);let ve=A.v.near??[];(ve.length!==Z.length||Z.some(pe=>!ve.includes(pe)))&&(A.v.near=Z.length?Z:void 0,p.add(A.v))}for(let A of[...de.keys()])E.has(A)||(de.delete(A),S.add(A));return{changed:S,regrouped:p}},Bt={grain:32,most:.85},mt=(c,d,R,S,p,E)=>{let A=d.refraction;if(!A?.part||E||(A.blur??0)>0||(A.radial??0)>0||A.bezel&&A.bezel.depth>0||A.magnify<=-1||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length||c.button===!0&&Gn.on&&de.get(c)?.length)return null;let W=d.unit,G=A.magnify>=0?1:1/(1+A.magnify),Z=Math.max(d.hx,W/2)+2,F=Math.max(d.hy,W/2)+2,ve=Math.abs(A.refract)*(1+.35*Math.abs(A.dispersion))*W,pe=Math.max(A.blurCenter,A.blurEdge)+Math.log2(Math.max(W*R/2.27,.001)),re=2**(Math.ceil(Math.max(pe,0))+2)+4,Ie=(bt,Et,Oe)=>{let K=Math.max(0,Math.floor(X(bt*R,0,Oe)-re)),I=Math.min(Oe,Math.ceil(X(Et*R,0,Oe)+re)),ae=Math.min(Oe,Math.ceil((I-K)/Bt.grain)*Bt.grain);return[Math.max(0,Math.min(K,Oe-ae)),ae]},[gt,fe]=Ie(d.cx+Math.min(0,G*(d.bodyX-Z))-ve,d.cx+Math.max(0,G*(d.bodyX+Z))+ve,S),[Tt,Ct]=Ie(d.cy-G*F-ve,d.cy+G*F+ve,p);return fe*Ct<Bt.most*S*p?{x:gt,y:Tt,w:fe,h:Ct}:null},dt=(c,d)=>!c||!!d&&c.x<=d.x&&c.y<=d.y&&c.x+c.w>=d.x+d.w&&c.y+c.h>=d.y+d.h,Pt={pad:3,most:.85},St=(c,d,R,S,p,E)=>{if(p||E||c.blob||c.droplet&&c.droplet.r>0||c.droplets?.length)return null;let A=c.unit,W=Math.max(c.hx/A,.5),G=Math.max(c.hy/A,.5),Z=W,F=G,ve=G;if(c.shadow*c.strength>0){let bt=c.shadowSoftness,Et=c.shadowOffset;if(!(bt>0)||!Number.isFinite(Et))return null;Z=W+1.5*bt,F=G+Math.max(0,bt-Et,1.5*bt-1.6*Et),ve=G+Math.max(0,bt+Et,1.5*bt+1.6*Et)}let pe=A*d,re=(c.cx+c.bodyX)/A,Ie=c.cy/A,gt=Math.max(0,Math.floor((re-Z)*pe)-Pt.pad),fe=Math.min(R,Math.ceil((re+Z)*pe)+Pt.pad),Tt=Math.max(0,Math.floor((Ie-F)*pe)-Pt.pad),Ct=Math.min(S,Math.ceil((Ie+ve)*pe)+Pt.pad);return fe>gt&&Ct>Tt&&(fe-gt)*(Ct-Tt)<Pt.most*R*S?{x:gt,y:Tt,w:fe-gt,h:Ct-Tt}:null},zt=(c,d,R,S)=>{let p=S!==void 0?S:c.lens(d),E=Re.get(c);if(E||Re.set(c,E={sent:[],box:""}),!p||p.width<2||p.height<2){c.ctx.clearRect(0,0,c.canvas.width,c.canvas.height),E.sent.length=0;return}let A=`${p.left}|${p.top}|${p.width}|${p.height}`;if(A!==E.box){E.box=A;let J=c.canvas.style;J.left=`${p.left}px`,J.top=`${p.top}px`,J.width=`${p.width}px`,J.height=`${p.height}px`}let W=Math.min(window.devicePixelRatio||1,2),G=Math.max(2,Math.round(p.width*W)),Z=Math.max(2,Math.round(p.height*W));(c.canvas.width!==G||c.canvas.height!==Z)&&(c.canvas.width=G,c.canvas.height=Z,E.sent.length=0);let F=p.unit,ve=p.refraction,pe=!0,re,Ie,gt=!!ve&&ve.paint.length>1,fe=g(p,W),Tt=ve?.part?mt(c,p,W,G,Z,fe):null;if(ve){re=x.get(c),re||x.set(c,re={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let J=performance.now(),ct=re.w===G&&re.h===Z&&re.skip===fe,Qe=dt(re.held,Tt);if(pe=!R&&ct&&Qe&&J-re.at<q,!pe){let Je=fe?Math.max(2,Math.ceil(G/2**fe)):G,wn=fe?Math.max(2,Math.ceil(Z/2**fe)):Z,_t=m(Je,wn,gt?G:0,gt?Z:0);_t.back.ctx.setTransform(1,0,0,1,0,0),_t.back.ctx.clearRect(0,0,Je,wn),fe?_t.back.ctx.setTransform(Je/p.width,0,0,wn/p.height,0,0):_t.back.ctx.setTransform(W,0,0,W,0,0),gt&&_t.front&&(_t.front.ctx.setTransform(1,0,0,1,0,0),_t.front.ctx.clearRect(0,0,G,Z),_t.front.ctx.setTransform(W,0,0,W,0,0)),pe=ve.paint(_t.back.ctx,(_t.front??b).ctx)===!1&&ct&&Qe,pe||(Ie=_t,re.w=G,re.h=Z,re.skip=fe,re.at=J)}}V.length=P.length=U.length=0;let Ct=ve?X((1-ve.frost)/.4):0,bt=p.strength*Math.max(0,p.tune?.mirror??1)*Ct,Et=bt>.001?p.reflection:void 0;if(d&&p.reflection&&!Et){let J=ne.get(c);J&&(J.due=!0)}let Oe;if(Et){let J=ne.get(c);J||ne.set(c,J={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let ct=J,Qe=X(Et.height*et.reach,et.reachMin,Math.max(et.reachMin,et.reachMax)),Je=Math.max(2,Math.ceil((p.width+2*Qe)*se)),wn=Math.max(2,Math.ceil((p.height+2*Qe)*se)),_t=performance.now();if((d||Et.live&&R||J.w!==Je||J.h!==wn||J.reach!==Qe)&&(J.due=!0),J.due&&J.w&&j&&!Et.live&&_t-J.at<le)J.busy=!0;else if(J.due&&J.w&&_t-J.at<ee)J.timer||(J.timer=window.setTimeout(()=>{ct.timer=0,ne.get(c)===ct&&(c.repaint=!0,$e())},ee-(_t-J.at)));else if(J.due){J.due=!1,(Y.canvas.width!==Je||Y.canvas.height!==wn)&&(Y.canvas.width=Je,Y.canvas.height=wn);let on=Y.ctx;on.setTransform(1,0,0,1,0,0),on.clearRect(0,0,Je,wn),on.setTransform(se,0,0,se,Qe*se,Qe*se),Et.paint(on,Qe),Oe=J,J.w=Je,J.h=wn,J.at=_t,J.left=p.left,J.top=p.top,J.reach=Qe,Q.push(J),pe=!1}M("uAroundBox",(J.left-p.left-J.reach)/F,(J.top-p.top-J.reach)/F,J.w/se/F,J.h/se/F),M("uAroundScale",se*F),M("uReach",Qe/F)}else M("uAroundBox",0,0,1,1),M("uAroundScale",1),M("uReach",0);M("uTextured",ve?1:0),M("uRefract",ve?.refract??0),M("uMag",ve?.magnify??0),M("uDisp",ve?.dispersion??0),M("uBlurCenter",ve?.blurCenter??0),M("uBlurEdge",ve?.blurEdge??0),M("uBlurShift",Math.log2(Math.max(F*W/2.27,.001))),M("uFrost",ve?.frost??0),M("uBackSkip",fe),M("uFrostBlur",Math.max(0,ve?.blur??0)/F),M("uFrostMix",X(ve?.blurMix??1));let K=Math.max(0,ve?.radial??0);M("uRadial",K*window.innerWidth/F,K*window.innerHeight/F);let I=ve?.bezel&&ve.bezel.depth>0?ve.bezel:void 0;M("uBezel",I?I.depth/F:0,I?I.bend/F:0,I?X(I.zoom??1,.25,8):1,I?Math.max(0,I.split??0):0),M("uBezelShine",I?X(I.shine??0):0),M("uCssPx",1/F),M("uSize",G,Z),M("uUnit",F*W),M("uDevicePx",1/(F*W)),M("uCenter",p.cx/F,p.cy/F),M("uHalf",Math.max(p.hx/F,.5),Math.max(p.hy/F,.5));let ae=Math.max(0,Math.min(p.radius,p.hx-.5,p.hy-.5)/F);M("uRadius",ae);let we=ve?I?I.depth/F:p.band??0:0;M("uBand",we);let Ne=J=>Math.min(Math.max(J,we),Math.max(0,(Math.min(p.hx,p.hy)-.5)/F));M("uFieldRadius",Ne(ae));let[We,oe,Ze,Ee]=p.corners?p.corners.map(J=>Math.max(0,Math.min(J,p.hx-.5,p.hy-.5)/F)):[ae,ae,ae,ae];M("uCorners",We,oe,Ze,Ee),M("uFieldCorners",Ne(We),Ne(oe),Ne(Ze),Ne(Ee)),M("uBodyX",p.bodyX/F),M("uDrop",(p.droplet?.x??0)/F,(p.droplet?.r??0)/F,(p.droplet?.k??0)/F);let ce=p.droplets,Be=ce?Math.min(Jo.length,ce.length):0;M("uDropCount",Be);for(let J=0;J<Be;J++)M(Jo[J],ce[J].x/F,ce[J].y/F,ce[J].r/F,ce[J].k/F);let ge=p.blob;M("uBlob",(ge?.x??0)/F,(ge?.y??0)/F,(ge?.hx??0)/F,(ge?.hy??0)/F),M("uBlobShape",(ge?.r??0)/F,(ge?.k??0)/F),M("uBlobNeck",(ge?.neck?.x??0)/F,(ge?.neck?.w??0)/F),M("uBlobFade",ge?.fade?.amount??0,ge?.fade?.reach??.5);let Pe=ge?.material;M("uBlobMat",X(Pe?.frost??0),Math.max(0,Pe?.blur??0)/F,Math.max(.05,Pe?.bendCurve??1.6),.35*Math.max(.05,Pe?.bendDepth??1)),M("uBlobLine",Math.max(0,Pe?.borderWidth??0)/F,X(Pe?.borderAlpha??0),Pe?1:0,X(Pe?.borderShade??1));let qe=Pe?.color??p.color;M("uBlobLook",qe[0],qe[1],qe[2],Math.max(0,Pe?.saturation??p.tune?.saturation??1)),M("uBevel",Math.max(p.bevel,2));let _e=p.tune??{};M("uRim",.55*p.strength*(_e.rim??1)),M("uCaustic",.08*p.strength*(_e.caustic??1)),M("uInner",.1*p.strength*(_e.inner??1)),M("uTopRefl",.3*p.strength*(_e.reflection??1)),M("uTopBase",.02*p.strength*(_e.reflection??1)),M("uRimWidth",Math.max(.05,_e.rimWidth??1)),M("uFresnel",.02*(_e.fresnel??1));let Xe=p.reflection?X(p.reflection.height*et.reach,et.reachMin,Math.max(et.reachMin,et.reachMax)):0,rn=Math.max(.01,et.depth)*Math.max(1,Math.min(p.hx,p.hy,Xe||1/0))/F;M("uMirror",X(et.line)*bt,et.band*bt,rn,X(et.dim)),M("uSoft",Math.max(0,et.soft)*Xe/F);let an=Math.max(et.near+et.mid+et.far,.001);M("uSeen",et.near/an,et.mid/an,et.far/an,Math.max(0,et.gain)),M("uBounce",Math.max(0,et.bounce),X(et.tint)*Ct),M("uFall",Math.max(.05,et.fall)),M("uUnder",Math.max(0,et.under),Math.max(et.under+.001,et.underFull)),M("uBendCurve",Math.max(.05,_e.bendCurve??1.6)),M("uEdgeBand",.35*Math.max(.05,_e.bendDepth??1)),M("uSaturation",Math.max(0,_e.saturation??1)),M("uFrostEdge",Math.max(.05,_e.frostEdge??1)),M("uShadow",p.shadow*p.strength),M("uShadowSoft",p.shadowSoftness),M("uShadowOffset",p.shadowOffset),M("uShadowFlush",p.shadowFlush?1:0),M("uSurface",...p.surface),M("uColor",...p.color),M("uEdgeClear",p.edgeClear),M("uBorder",...p.border??p.color);let mn=p.outline&&p.outline.alpha>0?Math.max(0,p.outline.width):0;M("uBorderWidth",p.border?(Math.max(0,p.borderWidth??1)+mn)/F:0),M("uOutline",...p.outline?.color??p.color,mn?X(p.outline.alpha):0),M("uOutlineWidth",mn/F),M("uBorderAlpha",X(p.borderAlpha??1));let{aim:Tn,mix:In}=N(p);M("uLightDir",Math.cos(Tn),Math.sin(Tn)),M("uLightMix",In);let Ut=p.glow??lt(c);M("uGlow",(Ut?.x??0)/F,(Ut?.y??0)/F,(Ut?.r??0)/F,Math.max(0,Ut?.amount??0)),M("uGlowHalo",Ut?.halo?Ut.halo.around==="blob"&&ge?2:1:0,X(Ut?.halo?.amount??0)),M("uGlowBlob",X(Ut?.blob??1));let Ve=Ge.get(c),gn=p.lightOf&&p.lightOf!==c?Ge.get(p.lightOf):void 0;if(gn)Ve={...gn,x:gn.x+gn.sx-gn.bodyX-p.screenX,y:gn.y+gn.sy-p.screenY};else if(sn.on&&p.pointerLight!==!1){if(!Ve){let ct=xt(c);Ve={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!ct&&getComputedStyle(ct).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Ge.set(c,Ve)}Ve.sx=p.screenX+p.bodyX,Ve.sy=p.screenY,Ve.hx=p.hx,Ve.hy=p.hy,Ve.bodyX=p.bodyX,Ve.blob=ge?{x:ge.x,y:ge.y,hx:ge.hx,hy:ge.hy}:null;let J=Ve.press||De.id!==-1&&Ke(c,Ve)&&Fe(c);J!==Ve.press&&(Ue=!0,J&&(Ve.x=De.x-p.screenX,Ve.y=De.y-p.screenY,Ve.onBlob=$t(Ve)&&(Math.abs(De.x-Ve.sx)>Ve.hx||Math.abs(De.y-Ve.sy)>Ve.hy))),Ve.press=J}let bn=Ve?be(Ve,p):null;bn?M("uLight",bn[0]/F,bn[1]/F,bn[2]/F,bn[3]):M("uLight",0,0,1,0);let yn=c.button===!0&&Gn.on?de.get(c):void 0,Jt=yn?Math.min(ie,yn.length/He):0;M("uNearCount",Jt),Jt&&M("uNearFade",Math.max(.01,Gn.lightFade));for(let J=0;J<Jt;J++){let ct=Le[J];for(let Qe=0;Qe<ct.length;Qe++){let Je=J*He+Qe*4;M(ct[Qe],yn[Je],yn[Je+1],yn[Je+2],yn[Je+3])}M(Ae[J],yn[J*He+He-2],yn[J*He+He-1])}if(pe&&E.sent.length===V.length&&V.every((J,ct)=>J===E.sent[ct]))return;E.sent=V.slice(),(e.width<G||e.height<Z)&&(e.width=Math.max(e.width,G),e.height=Math.max(e.height,Z)),t.viewport(0,0,G,Z),t.activeTexture(t.TEXTURE0),re&&Ie?re.held=h(re.back,Ie.back.canvas,!0,Tt):t.bindTexture(t.TEXTURE_2D,re?.back.tex??te.back),t.activeTexture(t.TEXTURE1),re&&Ie?.front&&gt?h(re.front,Ie.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,gt&&re?.front.tex||te.front),t.activeTexture(t.TEXTURE2),Oe?h(Oe.pic,Y.canvas,!0):t.bindTexture(t.TEXTURE_2D,Et&&ne.get(c)?.pic.tex||te.back),xe();let Dt=ve&&!ge?.material?Math.max(0,ve.blur??0)*Math.min(1,Math.max(.05,_e.frostEdge??1))*W:0,Rt=Dt>=L.sigma&&4*p.hx*p.hy*W*W>=L.area?Math.min(L.most,Math.floor(Dt/L.texel)):0,nt=Rt>=2?Math.ceil(G/Rt)+1:0,kn=Rt>=2?Math.ceil(Z/Rt)+1:0;if(Rt>=2&&ye(nt,kn)){let J=1/(Rt*z.w),ct=1/(Rt*z.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,te.front),t.bindFramebuffer(t.FRAMEBUFFER,z.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,nt,kn),t.uniform4f(B,1,Rt,J,ct),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,G,Z),t.bindTexture(t.TEXTURE_2D,z.tex),t.uniform4f(B,2,Rt,J,ct),H=2}else H&&(t.uniform4f(B,0,1,0,0),H=0);let ft=St(p,W,G,Z,Jt,!!Ut?.halo);ft&&(t.enable(t.SCISSOR_TEST),t.scissor(ft.x,Z-ft.y-ft.h,ft.w,ft.h)),t.drawArrays(t.TRIANGLES,0,3),c.ctx.clearRect(0,0,G,Z),ft?(t.disable(t.SCISSOR_TEST),c.ctx.drawImage(e,ft.x,e.height-Z+ft.y,ft.w,ft.h,ft.x,ft.y,ft.w,ft.h)):c.ctx.drawImage(e,0,e.height-Z,G,Z,0,0,G,Z),c.drawn?.()},nn=new Set,Zt=c=>{let d=!1;for(let R of[...nn])R(c)?d=!0:nn.delete(R);return d},Wt=!1,xn=0,Xt=c=>{let d=xn?Math.min((c-xn)/1e3,.03333333333333333):.016666666666666666;xn=c,Wt=Zt(d),Wt?requestAnimationFrame(Xt):xn=0},En=()=>{Wt||!nn.size||(Wt=!0,requestAnimationFrame(Xt))},qt=0,Vt=0,zn=c=>{if(qt=0,ot)return;let d=Vt?Math.min((c-Vt)/1e3,1/30):1/60;Vt=c;let R=Te.matches,S=Ce.active&&!R?1:0,p=Ce.mix;Ce.mix+=(S-Ce.mix)*Math.min(1,d*6),Math.abs(Ce.mix-S)<.002&&(Ce.mix=S);let E=Ce.moved||Ce.mix!==p;Ce.moved=!1;let A=Ce.mix!==S;j=D||A,Zt(d)&&(A=j=!0);let W=Gn.on;if(!W&&de.size){for(let F of de.keys())F.near=void 0,F.dirty=!0;de.clear()}let G=[],Z=kt;kt=!1;for(let F of je){let ve=F.step(d,R),pe=hn(F,d,R),re=ve||pe,Ie=ut(F,d,R),gt=Me(F,d,R),fe=Ie||gt;(re||fe)&&(A=j=!0);let Tt=W&&F.button===!0;if(Tt&&F.visible!==tt.has(F)&&(Z=!0),!F.visible)continue;let Ct=F.repaint===!0;if(re||fe||F.dirty||Ct||E){let bt=F.dirty;F.dirty=!1,F.repaint=!1,Tt?G.push({v:F,refresh:bt,repaint:re||bt||Ct}):zt(F,bt,re||bt||Ct)}}if(W&&(G.length||Z)){let F=new Map;for(let re of G)F.set(re.v,re.v.lens(re.refresh));let{changed:ve,regrouped:pe}=Se(F);for(let re of G)zt(re.v,re.refresh,re.repaint||pe.has(re.v),F.get(re.v));for(let re of ve)re.visible&&!G.some(Ie=>Ie.v===re)&&zt(re,!1,pe.has(re),F.get(re))}if(Ue&&(A=!0),Ue=!1,A)for(let F of Q)F.busy=!0;if(Q.length=0,D=A,A)$e();else{qt||(Vt=0);let F=!1;for(let[ve,pe]of ne)pe.busy&&(pe.busy=!1,pe.due=!0,pe.at=0,ve.repaint=!0,F=!0);F&&$e()}},$e=()=>{!qt&&!ot&&(qt=requestAnimationFrame(zn))},Mt=()=>{for(let c of je)c.dirty=!0;$e()};window.addEventListener("pointermove",c=>{c.pointerType==="mouse"&&(Ce.x=c.clientX,Ce.y=c.clientY,Ce.active=!0,Ce.moved=!0,$e())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Ce.active=!1,Ce.moved=!0,$e()}),window.addEventListener("pointerdown",c=>{if(!ht.on||c.button!==0||Te.matches||!(c.target instanceof Node)||Ba.has(c))return;let d=null,R=null;for(let E of je){let A=xt(E);if(!(E.pull!==!0||!A||!A.contains(c.target)||A.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(yt.get(E)?.by)return;(!R||R.contains(A))&&(d=E,R=A)}}if(!d||!R)return;let S=fn(d);if(!S.moved){let E=getComputedStyle(R).translate;S.own=!E||E==="none"?null:E.split(" ")}let p=Nt(R,S);S.by={id:c.pointerId,x:c.clientX,y:c.clientY,nowX:c.clientX,nowY:c.clientY,cx:p.x,cy:p.y,lastX:p.x,lastY:p.y,size:Math.max(R.offsetWidth,R.offsetHeight)},S.driftX=S.driftY=0,d.held=!0,$e()},{passive:!0,capture:!0}),window.addEventListener("pointermove",c=>{for(let d of yt.values())d.by?.id===c.pointerId&&(d.by.nowX=c.clientX,d.by.nowY=c.clientY,$e())},{passive:!0,capture:!0});let Un=c=>{for(let[d,R]of yt)R.by?.id===c.pointerId&&(vn(d,R),$e())};window.addEventListener("pointerup",Un,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Un,{passive:!0,capture:!0});let Rn=()=>{Ce.moved=!0,$e()};window.addEventListener("pointermove",c=>{!sn.on||c.pointerId!==De.id||(De.x=c.clientX,De.y=c.clientY,De.over=c.target,Rn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",c=>{!sn.on||c.button!==0||Ba.has(c)||(De.x=c.clientX,De.y=c.clientY,De.over=c.target,De.id=c.pointerId,Rn())},{passive:!0,capture:!0});let Hn=c=>{if(c.pointerId===De.id){De.id=-1;for(let d of Ge.values())d.press=!1;Rn()}};window.addEventListener("pointerup",Hn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Hn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",c=>{if(c.button!==0||Ba.has(c)||!(c.target instanceof Node))return;let d=c.target instanceof Element?c.target.closest(Ye):null,R=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,S=null,p=null;for(let A of je){let W=xt(A);!W||W.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(A.button===!0?!(A.pressArea??W).contains(c.target):!R||A.choices===!1||!A.visible||!W.contains(R))||(!p||p.contains(W))&&(S=A,p=W)}let E=S&&Lt(S,c.clientX,c.clientY,S.button===!0?void 0:R??void 0);E&&(E.by=c.pointerId)},{passive:!0,capture:!0});let Dn=c=>{for(let d of it.values())d.by===c.pointerId&&(d.by=-1,$e())};window.addEventListener("pointerup",Dn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Dn,{passive:!0,capture:!0});let _n=c=>{if(c.key!==" "&&c.key!=="Enter")return;let d=c.type==="keydown";if(d&&c.repeat)return;if(!d){for(let W of it.values())W.key=!1;return $e()}let R=document.activeElement;if(!R)return;let S=R.closest(Ye),p=S&&!S.matches('[data-disabled], [aria-disabled="true"]')?S:null,E=null,A=null;for(let W of je){let G=xt(W);if(!(!G||G.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(W.button===!0){if(!R.contains(W.canvas))continue;let Z=Lt(W);Z&&(Z.key=!0)}else p&&W.choices!==!1&&W.visible&&G.contains(p)&&(!A||A.contains(G))&&(E=W,A=G)}if(E&&p){let W=p.getBoundingClientRect(),G=Lt(E,W.left+W.width/2,W.top+W.height/2,p);G&&(G.key=!0)}$e()};window.addEventListener("keydown",_n,!0),window.addEventListener("keyup",_n,!0),window.addEventListener("focusout",()=>{for(let c of it.values())c.key=!1;$e()},!0);let Xn=c=>{if(c.key!==" "&&c.key!=="Enter")return;let d=c.type==="keydown";if(d&&(!sn.on||c.repeat))return;let R=document.activeElement;for(let[S,p]of Ge){let E=d&&!p.free&&!!R&&R.contains(S.canvas);E&&!p.key&&!p.press&&(p.x=p.bodyX,p.y=0),p.key=E}$e()};return window.addEventListener("keydown",Xn,!0),window.addEventListener("keyup",Xn,!0),window.addEventListener("focusout",()=>{for(let c of Ge.values())c.key=!1;$e()},!0),new MutationObserver(Mt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Mt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Mt),window.addEventListener("resize",Mt,{passive:!0}),e.addEventListener("webglcontextlost",()=>{ot=!0;for(let c of je)c.lost(),c.ctx.clearRect(0,0,c.canvas.width,c.canvas.height);for(let[c,d]of yt){let R=xt(c);c.held=!1,R&&d.moved&&(R.style.translate=""),R&&d.scaled&&(R.style.scale="")}yt.clear(),En(),Vr=void 0}),{add:c=>{je.add(c),kt=!0,$e()},remove:c=>{je.delete(c),Ge.delete(c),it.delete(c),c.button===!0&&(kt=!0,$e()),de.delete(c),tt.delete(c),c.near=void 0;let d=yt.get(c);if(d){yt.delete(c),c.held=!1;let p=xt(c);p&&d.moved&&(p.style.translate=""),p&&d.scaled&&(p.style.scale="")}let R=ne.get(c);R&&(ne.delete(c),clearTimeout(R.timer),t.deleteTexture(R.pic.tex));let S=x.get(c);S&&(x.delete(c),t.deleteTexture(S.back.tex),t.deleteTexture(S.front.tex))},wake:$e,light:(c,d)=>{c.button===!0||d?.press?Lt(c,void 0,void 0,void 0,d?.on,d?.press===!0&&c.button!==!0,d?.brief):Lt(c,void 0,void 0,d?.on??xt(c)??void 0,void 0,!1,d?.brief)},lit:c=>(it.get(c)?.glow.x??0)>.004||(Ge.get(c)?.glow.x??0)>.004,drive:c=>(nn.add(c),ot?En():$e(),()=>void nn.delete(c)),resolveColor:Ht}}var Vr;function Nn(){return typeof window>"u"?null:(Vr===void 0&&(Vr=Xl()),Vr)}var Kt=require("react/jsx-runtime"),es=1.08,ql=1.04,ts=.08,Vl=6,Kl=.25,ns=new WeakMap;var rs=.16,as=.15,Kr={x:24,y:20},Er={amount:.5,in:30,out:5,even:4,back:12},Yr={after:120,apart:50},os=0,ss=0;function Yl(e,t){let n=()=>{let r=Math.max(os,ss+Yr.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));os=performance.now()+Yr.apart,e(0),t()};e(window.setTimeout(n,Yr.after))}var _a=24,Ia=128,jl=`
${Qo}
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
`;function Oa(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((a,o)=>Oa(a,t[o]));if(!(0,It.isValidElement)(e)||!(0,It.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let a of new Set([...Object.keys(n),...Object.keys(r)])){let o=n[a],i=r[a];if(a==="children"){if(!Oa(o,i))return!1}else if((a==="icon"||(o===null||typeof o!="object")&&typeof o!="function"||(i===null||typeof i!="object")&&typeof i!="function")&&!Object.is(o,i)&&!(typeof o=="function"&&typeof i=="function"))return!1}return!0}function Rr({children:e}){let[t,n]=(0,It.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!Oa(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,Kt.jsx)(Kt.Fragment,{children:e.map((a,o)=>(0,Kt.jsx)(Rr,{children:a},o))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,Kt.jsx)(Kt.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let a=String(e);return(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("span",{"aria-hidden":!0,children:Array.from(a,(o,i)=>(0,Kt.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":i},children:o},i))},t.turn),(0,Kt.jsx)("span",{className:"sr-only",children:a})]})}return(0,Kt.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function Tr(){return(0,Kt.jsx)("style",{href:"liquid-glass",precedence:"default",children:jl})}function dr({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:a,live:o=!1,slack:i=0,except:s,trigger:u,disabled:l=!1,swell:f=!0,pulse:h,pulseHold:w,pull:b=!0,restHeight:C,optics:T}){let _=(0,It.useRef)(null),k=(0,It.useRef)(t);k.current=t;let m=Math.max(0,typeof i=="number"?i:i.x??0),v=Math.max(0,typeof i=="number"?i:i.y??0),g=typeof i=="object"&&!!i.fixedWidth,x=(0,It.useRef)({tint:n,blur:r,optics:T,restHeight:C});x.current={tint:n,blur:r,optics:T,restHeight:C};let Y=(0,It.useRef)(null);(0,It.useEffect)(()=>Y.current?.(),[t,n,r,T,C]);let Q=(0,It.useRef)(null),ne=(0,It.useRef)(w);ne.current=w;let se=(0,It.useRef)(null),ee=(0,It.useRef)(t);(0,It.useEffect)(()=>{let j=ee.current;ee.current=t,j!==t&&j!=="none"&&t!=="none"&&se.current?.()},[t]);let le=(0,It.useRef)(h);return(0,It.useEffect)(()=>{Object.is(le.current,h)||(le.current=h,Q.current?.())},[h]),(0,It.useEffect)(()=>{let j=_.current,D=j?.parentElement,te=j?.getContext("2d"),q=l?null:Nn();if(!j||!D||!te||!q)return;let L=e==="clear",B=0,H=0,z=!1,ye=null,he=null,O=[1,1,1],V=[[1,1,1],[1,1,1]],P=null,U=1,M=null,ke=!1,xe=1,Re=!1,je=!1,Te=!1,ot=!1,vt=!1,$={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Yt={x:0,v:0},pt={x:0,v:0},Ht={x:0,v:0},Ce={x:1,v:0},De={x:0,v:0},Ge=[],Ue=[],xt=(Se,Bt,mt,dt)=>{let Pt=`${Bt.toFixed(1)}|${mt.toFixed(3)}|${dt.toFixed(3)}`;if(Ue[Se]===Pt)return;Ue[Se]=Pt;let St=Ge[Se].el.style;St.setProperty("--glass-drop-x",`${Bt.toFixed(1)}px`),St.setProperty("--glass-drop-size",mt.toFixed(3)),St.setProperty("--glass-drop-out",dt.toFixed(3))},$t=0,Ke=0,Fe=[],ut=0,Ye=0,it=0,Ft=!1,Lt=()=>{Ft=!1,ot?(pt.v+=Kr.x,Ht.v+=Kr.y):it=rs},Me=0,lt=0,yt="",fn="",Nt="",vn=Se=>{yt!==Se&&(yt=Se,Se?D.style.setProperty("--glass-bend",Se):D.style.removeProperty("--glass-bend"))},hn=()=>1+2*Vl/Math.max(B,1),N={canvas:j,ctx:te,dirty:!0,visible:!1,button:f,pull:b&&f,grow:1,step:(Se,Bt)=>{if(Bt){Yt.x=pt.x=Ht.x=Yt.v=pt.v=Ht.v=0,De.x=z&&k.current==="apart"?1:0,De.v=0;for(let $e of Fe)$e.x=De.x,$e.v=0;return ut=De.x?0:1,lt=ot?1:0,Ye=it=Me=0,Ft=!1,vn(""),Ce.x=1,N.grow=1,xe!==1&&(N.dirty=!0),xe=1,!1}let mt=Ye>0;Ye=Math.max(0,Ye-Se);let dt=it>0;it=Math.max(0,it-Se);let Pt=ot||mt||dt?1:0,St=Te||f&&N.held===!0||mt,zt=St?Math.min(es,hn()):Pt?Math.min(ql,hn()):1,nn=At(Yt,St?1:0,Qt.press,Se),Zt=At(pt,Pt,Qt.hoverX,Se),Wt=At(Ht,Pt,Qt.hoverY,Se),xn=At(Ce,zt,Qt.press,Se),Xt=k.current==="apart"&&N.visible&&!Te,En=Ge.length>0,qt=z?At(De,Xt?1:0,En?Xt?Qt.budBody:Qt.budIn:Xt?Qt.dropletOut:Qt.dropletIn,Se):!1;Ke=En&&Xt?Ke+Se:0;for(let $e=0;$e<Ge.length;$e++){let Mt=Xt&&Ke>=Fn.wait+($e?Fn.lead+($e-1)*Fn.stagger:0);(At(Fe[$e]??={x:0,v:0},Mt?1:0,Mt?Qt.budOut:Qt.budIn,Se)||Xt&&!Mt)&&(qt=!0)}ut=X(ut+(Xt?-1:1)*Se*12),Ft&&(Xt||De.x<as)&&Lt(),Me=X(Me+((mt?1:0)-Me)*Math.min(1,Se*(mt?Er.in:Er.out))),!mt&&Me<.004&&(Me=0),lt=X(lt+(Pt-lt)*Math.min(1,Se*(Pt>lt?Er.even:Er.back)));let Vt=Me*Er.amount*2*ts;vn(Me?`${(1+Vt*(pt.x-lt)*H/Math.max(B,1)).toFixed(4)} ${(1+Vt*(Ht.x-lt)).toFixed(4)}`:""),N.grow=Ce.x;let zn=1-xe>.004;return xe=zn?xe+(1-xe)*Math.min(1,Se*14):1,nn||Zt||Wt||xn||qt||mt||dt||Ft||Me>0||zn||L&&o&&N.visible},lens:Se=>{if(Se){B=D.offsetWidth,H=D.offsetHeight;let Oe=getComputedStyle(D),K=oe=>oe.endsWith("%")?Math.min(B,H)*parseFloat(oe)/100:parseFloat(oe)||0,I=K(Oe.borderTopLeftRadius);ye=I>=Math.min(B,H)/2-.5?null:I;let ae=[I,K(Oe.borderTopRightRadius),K(Oe.borderBottomRightRadius),K(Oe.borderBottomLeftRadius)];he=ye!==null&&ae.some(oe=>Math.abs(oe-I)>.01)?ae:null;let we=z,Ne=k.current==="none"?[]:[...D.children].filter(oe=>oe.hasAttribute("data-glass-drop"));z=Ne.length>0,Ge=Ne.length>1?Ne.map(oe=>({x:oe.offsetLeft+D.clientLeft+oe.offsetWidth/2-B/2,y:oe.offsetTop+D.clientTop+oe.offsetHeight/2-H/2,r:oe.offsetWidth/2,el:oe})).sort((oe,Ze)=>oe.x-Ze.x).slice(0,4):[],Ue.length=0,$t=Ge.length?Math.max(0,B/2-(Ge[0].x-Ge[0].r-Math.max(0,Ge[1].x-Ge[1].r-Ge[0].x-Ge[0].r))):0,z!==we&&q.wake();let We=q.resolveColor($n(D.parentElement));if(O=[We[0],We[1],We[2]],L){let oe=x.current.optics,Ze=.2126*O[0]+.7152*O[1]+.0722*O[2],Ee=oe?.tintColor||getComputedStyle(D).getPropertyValue("--glass-tint").trim()||(Ze>.5?"":oe?.dark?.tintColor??""),ce=Ee?q.resolveColor(Ee):null,Be=ce?[ce[0],ce[1],ce[2]]:Ze>.5?[1,1,1]:[0,0,0],ge=.2126*Be[0]+.7152*Be[1]+.0722*Be[2]>.5?"light":"dark";D.dataset.glassTone!==ge&&(D.dataset.glassTone=ge),ke=ge==="dark",V=[Be,Be];let Pe=ke?{...oe,...oe?.dark}:oe,qe=Pe?.borderColor&&(Pe.borderAlpha??0)>0?q.resolveColor(Pe.borderColor):null;P=qe?[[qe[0],qe[1],qe[2]],[qe[0],qe[1],qe[2]]]:null,U=qe?X((Pe?.borderAlpha??0)*qe[3]):1;let _e=(Pe?.outlineAlpha??0)>0?q.resolveColor(Pe?.outlineColor||"#000000"):null;M=_e?{color:[_e[0],_e[1],_e[2]],alpha:X((Pe?.outlineAlpha??0)*_e[3])}:null,xe=1,je=!0}else{let oe="glassReady"in D.dataset,Ze=D.style.transition;D.style.transition="none",oe&&delete D.dataset.glassReady;let Ee=getComputedStyle(D),ce=q.resolveColor(Ee.backgroundColor),Be=Ee.borderTopStyle==="solid"&&parseFloat(Ee.borderTopWidth)||0,ge=q.resolveColor(Ee.borderTopColor),Pe=Ee.backgroundImage!=="none"||Ee.borderTopStyle!=="solid"&&Ee.borderTopStyle!=="none";oe&&(D.dataset.glassReady="",getComputedStyle(D).backgroundColor),D.style.transition=Ze;let qe=Vn(O,[ce[0],ce[1],ce[2]],ce[3]),_e=Be>0&&ge[3]>.02?Vn(qe,[ge[0],ge[1],ge[2]],ge[3]):null;Re=Pe||ce[3]<.02&&!_e;let Xe=je?Vn(V[0],V[1],xe):qe,rn=je&&P?Vn(P[0],P[1],xe):_e??qe,an=je&&(Xe.some((mn,Tn)=>Math.abs(mn-qe[Tn])>.004)||!!P!=!!_e);V=[Xe,qe],P=_e?[rn,_e]:null,xe=an?0:1,je=!0,an&&q.wake()}}if(B<2||H<2)return null;if(Re)return vt&&(vt=!1,delete D.dataset.glassReady),null;let Bt=X(Yt.x,-.12,1.15),mt=Math.max(.5,Ce.x),dt=at(1,Math.min(es,hn()),Bt)/mt,Pt=H*ts/mt,St=Ge.length>0,zt=z?X(De.x,0,St?1.2:1.06):0,nn=St?$t*zt:H*(1+Kl)*zt,Zt=Math.max(1,x.current.restHeight??H),Wt=H/2*dt+Pt*Ht.x,xn=(B/2-H/2)*dt+Pt*at(pt.x-Ht.x,pt.x*.5,Sn(0,.15,zt)),Xt=St?Math.ceil((Ge[Ge.length-1].x-(B/2-$t))*Fn.overshoot)+2:0,En=Math.max(B/2*dt+Pt*pt.x,!St&&zt>.001?xn+Wt:0),qt=N.pulled?.sx??1,Vt=N.pulled?.sy??1,zn=qt===1&&Vt===1?0:Math.max(B,H)<=ht.smallUntil?ht.smallStretchMax:ht.stretchMax,$e=f?Math.ceil(Da(H)/4)+3:0,Mt=x.current.optics,Un=(Mt?.shadow??1)>0,Rn=(f?34:34*.6)*Math.max(.05,Mt?.shadowSoftness??1)*1.5,Hn=((f?22:22*.5)*Math.max(0,Mt?.shadowOffset??1)*1.6+Rn)/ur,Dn=Un&&(Mt?.shadowSoftness??1)>1?Math.ceil(Zt*Rn/ur)+8:0,_n=Mt?.bendMode!=="bezel"?0:Mt.bendDepth===void 0?Math.min(.3*Math.min(B,H),36):X(Mt.bendDepth)*Math.min(B,H)/2,Xn=_n>0?{depth:_n,bend:(Mt?.refraction??2)*.5*_n,zoom:Mt?.zoom,split:.2*Math.max(0,Mt?.dispersion??.6),shine:Mt?.rimShine}:void 0,c=Xn&&Xn.bend<0?Math.ceil(-Xn.bend)+2:0,d=Math.max(8,Math.ceil(En*(1+zn)-B/2+2),$e,Xt,Dn,c),R=Math.max(10,Math.ceil(Wt*(1+zn)-H/2+2),$e,Math.ceil(Dn/3),c),S=Math.max(Un?Math.round(Zt*Math.max(.8,Hn+.08)+4)+(Dn?8:0):R,c),p=R+(m>0||v>0?(_a-(Math.ceil(H)+R+S)%_a)%_a:0),E=m>0&&!g?(Ia-(Math.ceil(B)+2*d)%Ia)%Ia:0,A=`${d+B/2}px ${p+H/2}px`,W=qt===1&&Vt===1?"":`${(1/qt).toFixed(6)} ${(1/Vt).toFixed(6)}`;(W!==fn||W&&A!==Nt)&&(j.style.transformOrigin=Nt=A,j.style.scale=fn=W);let G=D.getBoundingClientRect(),Z=X(Yt.x),F=Zt/ur,ve=at(ur*.42,62,Z),pe=ye===null?999:ye*(Wt/(H/2)),re=he?he.map(Oe=>Oe*(Wt/(H/2))):void 0,{tint:Ie,blur:gt,optics:fe}=x.current,Tt=Math.max(X(fe?.light??1,0,3),1e-4),Ct=H*.34*Vt*Sn(0,.15,zt)*(1-Sn(.8,1,zt)),bt=Math.hypot(Wt*Vt,nn*dt*qt/2)-Wt*Vt,Et=St?Ge.flatMap((Oe,K)=>{let I=Math.min(Fe[K]?.x??0,1+Fn.overshoot),ae=at(Fn.seed,1,Sn(0,Math.min(1,Fn.grown+K*Fn.grownStep),I)),we=at(at(Ge[0].x,Oe.x,X(Fn.from)),Oe.x,I);if(xt(K,we-Oe.x,ae,X(I)),I<=.001)return[];let Ne=Zt*Fn.softness*Sn(0,.15,I)*(1-Sn(.8,1,I));return[{x:we,y:Oe.y,r:Oe.r*ae,k:Ne*(1-.6*ut)}]}):void 0;return{left:-d-D.clientLeft,top:-p-D.clientTop,width:B+2*d+E,height:H+p+S,unit:F,cx:d+B/2,cy:p+H/2,hx:((B/2-nn/2)*dt+Pt*pt.x)*qt,hy:Wt*Vt,radius:pe,corners:re,bodyX:-nn/2*dt*qt,droplets:Et,droplet:!St&&zt>.001?{x:xn*qt,r:Wt*Vt,k:at(Ct,Math.min(Ct,4*bt),ut)}:void 0,bevel:(ye===null?ve:Math.min(ve,pe/F*1.2))*Math.max(.05,fe?.bevel??1),band:ye===null||z?void 0:ve*.35*Math.max(.05,fe?.bendDepth??1),shadow:.12*at(.55,1,Z)*Math.max(0,fe?.shadow??1)/Tt,shadowSoftness:34*at(.6,1,Z)*Math.max(.05,fe?.shadowSoftness??1),shadowOffset:22*at(.5,1,Z)*Math.max(0,fe?.shadowOffset??1),shadowFlush:fe?.shadowFlush,strength:Tt,tune:fe&&{rim:fe.rim,rimWidth:fe.rimWidth,fresnel:fe.fresnel,inner:fe.inner,reflection:fe.reflection,caustic:fe.caustic,mirror:fe.mirror,bendCurve:fe.bendCurve,bendDepth:fe.bendDepth,saturation:fe.saturation,frostEdge:fe.frostEdge},color:Vn(V[0],V[1],xe),border:P?Vn(P[0],P[1],xe):void 0,borderAlpha:L?U:void 0,borderWidth:L?fe?.borderWidth:void 0,outline:L&&M?{...M,width:Math.max(0,fe?.outlineWidth??1)}:void 0,surface:O,edgeClear:.2,cursorLight:fe?.cursorLight??!0,pointerLight:!0,reflection:L?{height:Zt,live:o,paint:(Oe,K)=>{let I=D.getBoundingClientRect(),ae={left:I.left+(I.width-B)/2-d,top:I.top+(I.height-H)/2-p,width:B+2*d+E,height:H+p+S};cr(Oe,(a?D.closest(a):null)??document.body,ae,K,{skip:we=>we===D||we.hasAttribute("data-glass-skip")||!!s&&we.matches(s),onStale:ie})}}:void 0,refraction:L?{paint:Oe=>{Oe.translate(d,p);let K=Mr(O),I=K!==$.fill;$.fill=K,Oe.fillStyle=K,Oe.fillRect(-d,-p,B+2*d+E,H+p+S);let ae=(a?D.closest(a):null)??document.body,we=D.getBoundingClientRect(),Ne=we.left+(we.width-B)/2,We=we.top+(we.height-H)/2,oe=Oe.canvas,Ze=`${oe.width}:${oe.height}:${Math.round(Ne*2)}:${Math.round(We*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Ee=performance.now();$.ctx||($.ctx=$.canvas.getContext("2d"));let ce={left:Ne-d,top:We-p,right:Ne+B+d,bottom:We+H+S},Be=Ne-$.lx+scrollX-$.sx,ge=We-$.ly+scrollY-$.sy,Pe=$.pinned.filter(Dt=>{let Rt=Dt.getBoundingClientRect();return Rt.width>0&&Rt.height>0&&Rt.right>ce.left&&Rt.left<ce.right&&Rt.bottom>ce.top&&Rt.top<ce.bottom}),qe=scrollX===$.sx&&scrollY===$.sy?Pe.every(Dt=>$.painted.includes(Dt)):$.rigid&&!Pe.length&&!$.pins.some(Dt=>Dt.right>Be-d&&Dt.left<Be+B+d&&Dt.bottom>ge-p&&Dt.top<ge+H+S),_e=!o&&qe&&$.size===`${oe.width}:${oe.height}`&&Math.abs(Be)<.05&&Math.abs(ge)<.05,Xe=Oe.getTransform(),rn=Ze!==$.key,an=!o&&$.ex+$.ey>0&&qe&&Xe.a===$.a&&Xe.d===$.d&&Be-d>$.box.left-.05&&ge-p>$.box.top-.05&&Be+B+d<$.box.right+.05&&ge+H+S<$.box.bottom+.05,mn=$.scrolled;$.scrolled=!1,$.near!==N.near&&($.near=N.near,$.stale=!0);let Tn=Ee-$.at>(o?12:120),In=_e&&mn,Ut=!!$.ctx&&($.stale||(an?I:rn&&!_e||Tn&&!In));if(clearTimeout($.timer),$.timer=0,$.ctx&&Ut){$.stale=!1,$.key=Ze,$.at=Ee,$.size=`${oe.width}:${oe.height}`,$.lx=Ne,$.ly=We,$.sx=scrollX,$.sy=scrollY;let Dt=o?0:m,Rt=o?0:v,nt=Math.round(Dt*Xe.a),kn=Math.round(Rt*Xe.d);$.ex=nt,$.ey=kn,$.a=Xe.a,$.d=Xe.d,$.e=Xe.e,$.f=Xe.f,$.box={left:-d-Dt,top:-p-Rt,right:B+d+Dt,bottom:H+S+Rt};let ft={left:ce.left-Dt,top:ce.top-Rt,right:ce.right+Dt,bottom:ce.bottom+Rt};($.canvas.width!==oe.width+2*nt||$.canvas.height!==oe.height+2*kn)&&($.canvas.width=oe.width+2*nt,$.canvas.height=oe.height+2*kn);let J=$.ctx;J.setTransform(1,0,0,1,0,0),J.clearRect(0,0,$.canvas.width,$.canvas.height),J.setTransform(Xe.a,Xe.b,Xe.c,Xe.d,Xe.e+nt,Xe.f+kn);let ct={pinned:[],touched:!1,loose:!1};Cn(J,ae,{origin:{left:Ne,top:We},region:ft,pinnedIn:ce,skip:Qe=>Qe===D||Qe.hasAttribute("data-glass-skip")||!!N.near?.includes(Qe)||!!s&&Qe.matches(s),onStale:()=>{$.stale=!0,N.dirty=!0,q.wake()},found:ct}),$.pinned=ct.pinned,$.rigid=!ct.loose,$.painted=[],$.pins=[];for(let Qe of ct.touched?ct.pinned:[]){let Je=Qe.getBoundingClientRect();Je.width>0&&Je.height>0&&Je.right>ce.left&&Je.left<ce.right&&Je.bottom>ce.top&&Je.top<ce.bottom&&($.painted.push(Qe),$.pins.push({left:Je.left-Ne,top:Je.top-We,right:Je.right-Ne,bottom:Je.bottom-We}))}}Oe.save(),Oe.setTransform(1,0,0,1,0,0);let Ve=an&&!Ut,gn=Ve?-Math.round($.ex+$.a*Be+$.e-Xe.e):-$.ex,bn=Ve?-Math.round($.ey+$.d*ge+$.f-Xe.f):-$.ey;Oe.drawImage($.canvas,gn,bn),Oe.restore(),(Ve?!_e||!mn&&Ee-$.at>Yr.after:In&&Tn&&!Ut)&&Yl(Dt=>$.timer=Dt,()=>{$.stale=!0,N.repaint=!0,q.wake()});let yn=`${oe.width}:${oe.height}:${gn}:${bn}`,Jt=yn!==$.read;return $.read=yn,Ve&&Jt&&(ss=Ee),Ut||I||Jt},refract:at(44,37,Z)*Math.max(0,fe?.refraction??1),magnify:Math.max(0,fe?.magnify??0),dispersion:Math.max(0,fe?.dispersion??.12),blurCenter:Math.max(0,fe?.clearBlur??.35),blurEdge:Math.max(0,fe?.clearBlurEdge??2.2),frost:X(ke?fe?.dark?.tint??Ie:Ie),blur:gt,blurMix:fe?.frostMix,radial:fe?.bendMode==="radial"?.065*Math.max(0,fe?.refraction??1):void 0,bezel:Xn}:void 0,screenX:G.left+G.width/2,screenY:G.top+G.height/2,scale:G.width/Math.max(B*qt,.001)}},drawn:()=>{vt||(vt=!0,D.dataset.glassReady="")},lost:()=>{delete D.dataset.glassReady,N.grow=1}},be=()=>D.matches(":disabled, [aria-disabled='true']"),ie=()=>{N.dirty=!0,q.wake()};Y.current=ie,se.current=()=>{!f||D.matches(":disabled")||(z&&k.current==="merged"&&De.x>=as?Ft=!0:Lt(),ie())},Q.current=()=>{!f||D.matches(":disabled")||(ot&&(pt.v+=Kr.x,Ht.v+=Kr.y),Ye=Math.max(0,ne.current??rs),q.light(N),ie())},ns.set(D,()=>{q.light(N),ie()});let Le=()=>ns.delete(D),Ae=()=>{!f||be()||(Te=!0,q.wake())},He=()=>{Te=!1,q.wake()},ue=Se=>{!f||Se.pointerType!=="mouse"||be()||(ot=!0,ie())},me=()=>{Te=!1,ot=!1,ie()},de=(u?D.closest(u):null)??D;de!==D&&(N.pressArea=de),de.addEventListener("pointerdown",Ae),de.addEventListener("pointerup",He),de.addEventListener("pointercancel",He),de.addEventListener("pointerenter",ue),de.addEventListener("pointerleave",me);let tt=new IntersectionObserver(([Se])=>{N.visible=Se.isIntersecting,ie()});tt.observe(D);let kt=new ResizeObserver(ie);kt.observe(D),D.addEventListener("glass-measure",ie);let pn=new MutationObserver(ie);pn.observe(D,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let jt=Se=>{let Bt=Se.target instanceof Element?Se.target:null;if(!Bt)$.scrolled=!0;else if(Bt.contains(D))$.stale=!0;else{let mt=Bt.getBoundingClientRect(),dt=j.getBoundingClientRect();if(!(mt.right>dt.left&&mt.left<dt.right&&mt.bottom>dt.top&&mt.top<dt.bottom))return}N.repaint=!0,q.wake()};return L&&addEventListener("scroll",jt,{passive:!0,capture:!0}),q.add(N),()=>{q.remove(N),clearTimeout($.timer),te.clearRect(0,0,j.width,j.height),tt.disconnect(),kt.disconnect(),D.removeEventListener("glass-measure",ie),pn.disconnect(),removeEventListener("scroll",jt,{capture:!0}),de.removeEventListener("pointerdown",Ae),de.removeEventListener("pointerup",He),de.removeEventListener("pointercancel",He),de.removeEventListener("pointerenter",ue),de.removeEventListener("pointerleave",me),delete D.dataset.glassReady,delete D.dataset.glassTone,D.style.removeProperty("--glass-bend");for(let Se of Ge)for(let Bt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Se.el.style.removeProperty(Bt);j.style.scale="",Y.current=null,Q.current=null,se.current=null,Le()}},[e,a,o,m,v,g,s,u,l,f,b]),(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)(Tr,{}),(0,Kt.jsx)("canvas",{ref:_,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var en={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Zl=120,Jl=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ql=`#version 300 es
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
}`,jr=.19;function ec(e,t,n,r){let a=s=>s*e*Math.exp(-s/n)+t*Math.exp(-2*s/n);if(e*n/Math.E+t*Math.exp(-96/n)<jr)return 0;if(a(r)>=jr)return r;let o=Math.min(n,r);if(a(o)<jr)return o;let i=r;for(let s=0;s<24;s++){let u=(o+i)/2;a(u)>=jr?o=u:i=u}return i}var fr;function ls(){if(fr!==void 0)return fr;fr=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let a=(f,h)=>{let w=t.createShader(f);return w?(t.shaderSource(w,h),t.compileShader(w),w):null},o=a(t.VERTEX_SHADER,Jl),i=a(t.FRAGMENT_SHADER,Ql),s=t.createProgram();if(!o||!i||!s)return null;if(t.attachShader(s,o),t.attachShader(s,i),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){for(let f of[o,i])t.getShaderParameter(f,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(f));return null}t.useProgram(s),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let u=t.getAttribLocation(s,"aPos");t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(s,"uPage"),0);let l={};for(let f of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])l[f]=t.getUniformLocation(s,f);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{hr?.end(),fr=null}),fr={canvas:e,gl:t,at:l,tex:null,tw:0,th:0,picture:n,ctx:r},fr}var hr=null;function tc(e,t,n,r){if(!nc())return null;let a=Nn(),o=ls();if(!a||!o)return null;let{canvas:i,gl:s,at:u,picture:l,ctx:f}=o,h=Math.max(120,t.span??en.span),w=h*en.reach,b=Math.max(0,Math.floor(e.x-w)),C=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-w)),T=Math.min(innerWidth,Math.ceil(e.x+w)),_=Math.min(innerHeight,Math.ceil(e.y+w)),k=T-b,m=_-C;if(k<8||m<8)return null;let v=Math.min(2,devicePixelRatio||1),g=hr?.gather??0;hr?.end();let x=M=>M.hasAttribute("data-glass-skip")||!!t.skip?.(M),Y=!1,Q=()=>{Y=!1,f.setTransform(v,0,0,v,0,0),f.fillStyle=$n(document.body),f.fillRect(0,0,k,m),Cn(f,document.body,{origin:{left:b,top:C},region:{left:b,top:C,right:T,bottom:_},skip:x,onStale:()=>void(Y=!0)}),s.texSubImage2D(s.TEXTURE_2D,0,0,0,s.RGBA,s.UNSIGNED_BYTE,l),s.generateMipmap(s.TEXTURE_2D)},ne=()=>document.getAnimations().some(M=>{if(M.playState!=="running")return!1;let ke=M.effect?.target;if(!ke)return!1;for(let Re=ke;Re;Re=Re.parentElement)if(x(Re))return!1;let xe=ke.getBoundingClientRect();return xe.width>0&&xe.height>0&&xe.right>b&&xe.left<T&&xe.bottom>C&&xe.top<_});l.width=Math.round(k*v),l.height=Math.round(m*v),i.width=l.width,i.height=l.height,i.style.left=`${b}px`,i.style.top=`${C}px`,i.style.width=`${k}px`,i.style.height=`${m}px`,s.viewport(0,0,i.width,i.height),s.activeTexture(s.TEXTURE0),!o.tex||o.tw!==l.width||o.th!==l.height?(o.tex&&s.deleteTexture(o.tex),o.tex=s.createTexture(),s.bindTexture(s.TEXTURE_2D,o.tex),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texStorage2D(s.TEXTURE_2D,Math.floor(Math.log2(Math.max(l.width,l.height)))+1,s.RGBA8,l.width,l.height),o.tw=l.width,o.th=l.height):s.bindTexture(s.TEXTURE_2D,o.tex),Q();let se=performance.now(),ee=X(h/600,.25,1),le=.5*w/Math.sqrt(en.tight);s.uniform2f(u.uRes,k,m),s.uniform1f(u.uDpr,v),s.uniform2f(u.uO,e.x-b,e.y-C),s.uniform1f(u.uSpan,h),s.uniform1f(u.uReach,w),s.uniform1f(u.uScale,ee),s.uniform1f(u.uWidth,le);let j=en.pull,D=en.falloff*h,te=(t.haze??en.haze)*ee;s.uniform2f(u.uLean,j,en.falloff),s.uniform4f(u.uWave,t.haze??en.haze,en.crest,en.trough,en.wake),s.uniform1f(u.uSplit,en.split);let q=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,L="",B=()=>{let M=t.keep?.getBoundingClientRect(),ke=M?`${M.left},${M.top},${M.width},${M.height}`:"";!M||ke===L||(L=ke,s.uniform4f(u.uKeep,M.left+M.width/2-b,M.top+M.height/2-C,M.width/2,M.height/2),s.uniform1f(u.uKeepR,Math.min(M.width/2,M.height/2,q)))};s.uniform4f(u.uKeep,0,0,0,0),s.uniform1f(u.uKeepR,0),B();let H=performance.now(),z=!1,ye=()=>{},he=()=>{z||(z=!0,ye(),removeEventListener("scroll",O,{capture:!0}),removeEventListener("resize",he),i.remove(),hr===V&&(hr=null))},O=()=>{r?.()||he()},V={end:he,gather:g};hr=V;let P=!0,U=()=>{if(z)return!1;let M=performance.now();r?.()||(Y?Q():M-se>=Zl&&(se=M,ne()&&Q())),t.keep?.isConnected&&!r?.()&&B();let ke=n(M-H,g,w);if(!ke)return he(),!1;V.gather=ke.gather;let xe=ke.ring>0?w:ec(Math.abs(ke.gather)*j,Math.abs(ke.haze)*te,D,w);if(xe<=0)return P||(P=!0,s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT)),!0;P=!1,s.uniform1f(u.uGather,ke.gather),s.uniform1f(u.uHaze,ke.haze),s.uniform1f(u.uFront,ke.front),s.uniform1f(u.uRing,ke.ring),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);let Re=Math.max(0,Math.floor((e.x-b-xe-1)*v)),je=Math.min(i.width,Math.ceil((e.x-b+xe+1)*v)),Te=Math.max(0,Math.floor((e.y-C-xe-1)*v)),ot=Math.min(i.height,Math.ceil((e.y-C+xe+1)*v)),vt=je-Re<i.width||ot-Te<i.height;return vt&&(s.enable(s.SCISSOR_TEST),s.scissor(Re,i.height-ot,Math.max(0,je-Re),Math.max(0,ot-Te))),s.drawArrays(s.TRIANGLES,0,3),vt&&s.disable(s.SCISSOR_TEST),!0};return addEventListener("scroll",O,{capture:!0,passive:!0}),addEventListener("resize",he),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),document.body.appendChild(i),ye=a.drive(U),{end:he,canvas:i}}function nc(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!Nn()&&!!ls()}var is=2;function cs(e,t={}){let n=0,r=0,a=0,o=0,i=!1,s=tc(e,t,(u,l,f)=>({gather:n,haze:r,front:a*f,ring:o}),()=>i);return s&&{lean:(u,l=u)=>{n=X(u,0,is),r=X(l)},ripple:(u,l)=>{a=X(u),o=X(l,0,is)},still:()=>void(i=!0),end:s.end,canvas:s.canvas}}var us={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function hs(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:us.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:us.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function $a(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Wa(e,t,n,r){let a=(o,i,s)=>{let u=1-o;return 3*u*u*o*i+3*u*o*o*s+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let i=0,s=1;for(let u=0;u<24;u++){let l=(i+s)/2;a(l,e,n)<o?i=l:s=l}return a((i+s)/2,t,r)}}var ps=Wa(.22,1,.36,1),Cr=[.22,1,.36,1],ds=ps;function rc(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,a=e.easeY2??1;return t===.22&&n===1&&r===.36&&a===1?ps:((t!==Cr[0]||n!==Cr[1]||r!==Cr[2]||a!==Cr[3])&&(Cr=[t,n,r,a],ds=Wa(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),a)),ds)}var fs=Wa(.42,0,.58,1),ln=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function Ua(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var pr=60,ac=1.4,oc=.22,sc=.5,ic=100,lc=.45,cc=.2,uc=.55;function ms(e,t,n,r,a,o,i){let s=$a(a),u=Math.min(Math.max(e,0),1)*s,l=u-a.anticipation,f=ln(0,Math.max(a.anticipation,.001),u),h=Math.min(Math.max(l/a.travel,0),1),w=rc(a)(h),b=a.type==="center",C=a.type==="horizontal",T=b?1:ac,_=t.x+t.w/2,k=t.y+t.h/2,m=Math.min(t.w,t.h)/2,v=C?t.h:t.w,g=b?0:Math.max(0,v/2-m),x=C?Math.PI/2:0,Y=Math.cos(x),Q=Math.sin(x),ne=0;if(!b&&o){let U=C?o.y-k:o.x-_;ne=Math.min(Math.max(U/Math.max(v/2,1),-1),1)}let se=ne*v/2*a.orientation,ee=ne*a.orientation*lc,le=x+ee,j=ln(0,.45,w),D=Math.cos(le),te=Math.sin(le),q=0;for(let U=0;U<4;U++){let M=(U&1?n:0)-_-se*Y,ke=(U&2?r:0)-k-se*Q;q=Math.max(q,Math.hypot((D*M+te*ke)*T,-te*M+D*ke))}let L=q+(a.swell+pr)*T,B=1-ln(cc,uc,h),H=m+Math.max(a.launchGap,0),z=l<0?H+a.inhale*(1-f):H+(L+ic-H)*w,ye=Math.min(sc*Math.max(a.gatherGlow,0),1),he=m-a.rimSoftness,O=q+(a.rimSoftness+a.swell)*T,V=i??Ua(),P=ln(0,.1,w);return V.ox=_+se*P*Y,V.oy=k+se*P*Q,V.tilt=x+ee*P,V.spine=g*(1-j),V.radius=z,V.moved=w,V.squash=1+(T-1)*ln(0,.5,w),V.time=u,V.energy=ln(0,.05,h)*B,V.swell=a.swell*ln(0,.3,w),V.width=n,V.height=r,V.gravity=a.pull*f*(1-ln(0,oc,l)),V.glow=l<0?ye*f:(ye+(1-ye)*ln(0,.07,h))*B,V.clearRadius=he+(O-he)*fs((l-a.linger)/Math.max(a.rimFade,.01)),V.hairClearRadius=he+(O-he)*fs((l-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),V.rim=a.rimStrength*ln(0,.1,h)*(1-ln(.9,1,u/s)),V.sparkle=ln(0,Math.max(a.anticipation,.001)*.35,u),V.flying=Math.max(l,0),V.launched=l>0,V.hasCleared=z>L,V.ring=b,V.sideways=C,V.hold=b?m:0,V}var er=7,dc=new Float32Array(er*3),Ga=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function gs(e,t,n,r,a){let o=Math.max(t/2-r,0),i=Math.max(n/2-r,0),s=4*(o+i+.5*Math.PI*r),u=dc;for(let l=0;l<er;l++){let f=Ga(l,12.9898,1.3),h=Ga(l,78.233,4.1),w=Ga(l,39.425,2.7),b=s*(l+.35*f)/er+e*(-22+44*h)*(1+2*a),C=s/er*(.2+.25*w),T=(.25+.3*a)*Math.sin(e*(1.1+1.2*f)*(1+a)+l*2.4);u[l*3]=b,u[l*3+1]=C,u[l*3+2]=(.2+2.6*h)*(1+T)}return u}var fc=.22,hc=.3,Zr=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function bs(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,a=i=>r*i%1,o=a(.5497004779);t.push({index:r,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*a(.6457513111)),size:e.particleSize*(.55+.45*o*o),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return t}function ws(e,t,n,r,a={x:0,y:0,a:0}){let o=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),i=e.brightness*(.7+.3*o),s=Math.min(Math.max(r.particleSpread,0),1),u=n.x+n.w/2,l=n.y+n.h/2;if(!t.launched){let v=t.time/e.hop+e.hopOffset,g=Math.floor(v),x=v-g,Y=ln(0,.25,x)*(1-ln(.55,1,x)),Q=1-ln(r.anticipation*.75,r.anticipation,t.time),ne=t.sparkle*Y*Q*i*r.gatherDots;if(t.ring){let V=Zr(e.index,g,1)*2*Math.PI,P=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,M=P+Math.max(r.particleReach-P,0)*Zr(e.index,g,2)-r.particleFlight*x*x;return a.x=u+Math.cos(V)*M,a.y=l+Math.sin(V)*M,a.a=ne,a}let se=(t.sideways?n.h:n.w)/2,ee=(t.sideways?n.w:n.h)/2,le=(Zr(e.index,g,1)*2-1)*(se+24),j=r.particleGap+r.particleFlight,D=j+Math.max(r.particleReach-j,0)*Zr(e.index,g,2),te=Math.min(n.w,n.h)/2,q=ee+D,L=Math.min(Math.max(le,-se+te),se-te),B=t.sideways?u+q:u+le,H=t.sideways?l+le:l-q,z=(t.sideways?u+ee:u+L)-B,ye=(t.sideways?l+L:l-ee)-H,he=Math.max(Math.hypot(z,ye),1),O=r.particleFlight*x*x;return a.x=B+z/he*O,a.y=H+ye/he*O,a.a=ne,a}let h=(1-ln(e.life*.55,e.life,t.flying))*i,w=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let v=Math.min(n.w,n.h)/2,g=v+((t.radius-v)*e.pace+e.drift*t.flying)*s,x=Math.cos(e.heading),Y=Math.sin(e.heading);return a.x=t.ox+x*g-Y*w,a.y=t.oy+Y*g+x*w,a.a=h,a}let b=Math.min(n.w,n.h)/2,C=1+fc*t.moved*e.pace*s,T=e.column*(t.sideways?n.h:n.w)/2*C+w,_=(b+(t.radius-b)*e.pace*s)*(1-hc*e.column*e.column)+e.drift*t.flying*s,k=Math.cos(t.tilt),m=Math.sin(t.tilt);return a.x=t.ox+k*T+m*_,a.y=t.oy+m*T-k*_,a.a=h,a}function Jr(e){let t=u=>{let l=u/255;return l<=.04045?l/12.92:Math.pow((l+.055)/1.055,2.4)},[n,r,a]=[t(e[0]),t(e[1]),t(e[2])],o=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*a),i=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*a),s=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*a);return[.2104542553*o+.793617785*i-.0040720468*s,1.9779984951*o-2.428592205*i+.4505937099*s,.0259040371*o+.7827717662*i-.808675766*s]}var Ha=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,pc=`#version 300 es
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
}`,mc=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,gc=`#version 300 es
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
}`,bc=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,wc=`#version 300 es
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
}`;function vs(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function Qr(e,t,n){let r=e.createProgram();if(e.attachShader(r,vs(e,e.VERTEX_SHADER,t)),e.attachShader(r,vs(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let a=new Map;return{p:r,loc:i=>(a.has(i)||a.set(i,e.getUniformLocation(r,i)),a.get(i))}}var vc=["uC0","uC1","uC2","uR0","uR1","uR2"],tr=7;function xs(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var ea=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Qr(r,Ha,gc),this.blur=Qr(r,Ha,pc),this.copy=Qr(r,Ha,mc),this.dot=Qr(r,bc,wc),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,a=!1){let o=this.gl,i=o.createTexture();return o.bindTexture(o.TEXTURE_2D,i),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),a&&o.generateMipmap(o.TEXTURE_2D),i}target(t,n){let r=this.gl,a=this.texture(t,n),o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0),{tex:a,fb:o,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,a,o){let i=this.gl,s=n/this.sizePt.w,u=a*s,l=Math.max(1,Math.round(u/5)),f=Math.max(1,Math.round(n/l)),h=Math.max(1,Math.round(r/l)),w=o;(!w||w.w!==f||w.h!==h)&&(this.drop(w),w=this.target(f,h));let b=this.scratch(f,h);i.viewport(0,0,f,h),i.bindFramebuffer(i.FRAMEBUFFER,w.fb),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.useProgram(this.copy.p),i.uniform1i(this.copy.loc("uTex"),0),i.uniform1f(this.copy.loc("uLod"),Math.log2(l)),this.quadDraw(this.copy);let C=u/l;return i.useProgram(this.blur.p),i.uniform1i(this.blur.loc("uTex"),0),i.uniform1f(this.blur.loc("uSigma"),Math.max(C,.01)),i.bindFramebuffer(i.FRAMEBUFFER,b.fb),i.bindTexture(i.TEXTURE_2D,w.tex),i.uniform2f(this.blur.loc("uStep"),1/f,0),this.quadDraw(this.blur),i.bindFramebuffer(i.FRAMEBUFFER,w.fb),i.bindTexture(i.TEXTURE_2D,b.tex),i.uniform2f(this.blur.loc("uStep"),0,1/h),this.quadDraw(this.blur),i.bindFramebuffer(i.FRAMEBUFFER,null),w}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,a=this.scratches.get(r);return a||(a=this.target(t,n),this.scratches.set(r,a)),a}setScreen(t,n,r,a,o="content"){if(!this.ok)return;let i=this.gl,{w:s,h:u}=xs(t);this.sizePt.w=n,this.sizePt.h=r;let l=this.screens[o];l&&(l.w!==s||l.h!==u)&&(this.dropScreen(l),l=null),l?(i.bindTexture(i.TEXTURE_2D,l.sharp),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,t),i.generateMipmap(i.TEXTURE_2D)):l={sharp:this.texture(s,u,t,!0),near:null,far:null,w:s,h:u},l.near=this.blurred(l.sharp,l.w,l.h,tr,l.near),l.far=this.blurred(l.sharp,l.w,l.h,Math.max(a,tr),l.far),this.screens[o]=l,this.farBlur=a}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,a){if(!this.ok)return;let o=this.screens[t];if(!o)return;let{w:i,h:s}=xs(n);if(r<0||a<0||r+i>o.w||a+s>o.h)return;let u=this.gl;u.bindTexture(u.TEXTURE_2D,o.sharp),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.texSubImage2D(u.TEXTURE_2D,0,r,a,u.RGBA,u.UNSIGNED_BYTE,n),u.generateMipmap(u.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,tr,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,tr),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,tr),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,a,o={}){if(!this.ok)return;let i=this.screens.content;if(!i&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let s=o.same?i:this.screens.revealed??i,u=this.gl,l=this.canvas.width,f=this.canvas.height;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,l,f),u.disable(u.BLEND);let h=this.main;u.useProgram(h.p);let w=i?null:this.blankTexture();for(let g=0;g<6;g++){let x=g<3?i:s,Y=x?g%3===0?x.sharp:g%3===1?x.near.tex:x.far.tex:w;u.activeTexture(u.TEXTURE0+g),u.bindTexture(u.TEXTURE_2D,Y),u.uniform1i(h.loc(vc[g]),g)}u.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),u.uniform2f(h.loc("uPx"),l,f);let b=!!t;if(u.uniform1i(h.loc("uLive"),b?1:0),!t){u.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}let C=i?Math.min(Math.max(o.gain??1,0),1):0,T=t.energy*C,_=t.gravity*C,k=this.field;k[0]=t.ox,k[1]=t.oy,k[2]=t.spine,k[3]=t.radius,k[4]=t.squash,k[5]=t.time,k[6]=T,k[7]=t.swell,k[8]=t.width,k[9]=t.height,k[10]=_,k[11]=t.glow,k[12]=t.clearRadius,k[13]=t.rim,k[14]=t.tilt,k[15]=t.ring?1:0,k[16]=t.hold,k[17]=t.launched?1:0,k[18]=t.hairClearRadius,u.uniform1fv(h.loc("uF"),k);let m=T>0;u.uniform1i(h.loc("uContent"),t.hasCleared?0:1),u.uniform1i(h.loc("uRevealed"),t.launched?1:0),u.uniform1i(h.loc("uLens"),m||_>0?1:0),u.uniform1i(h.loc("uSame"),o.same||s===i?1:0),u.uniform1i(h.loc("uRound"),o.round?1:0),u.uniform1f(h.loc("uFloor"),Math.min(Math.max(o.floor??(this.alpha?0:1),0),1)),u.uniform1f(h.loc("uRelease"),Math.max(o.release??0,0)),u.uniform1f(h.loc("uAmplitude"),n.amplitude),u.uniform1f(h.loc("uLensWidth"),n.lensWidth),u.uniform1f(h.loc("uAberration"),n.aberration),u.uniform1f(h.loc("uBlur"),m?Math.max(n.blur,tr):0),u.uniform1f(h.loc("uBlurAhead"),n.blurAhead),u.uniform1f(h.loc("uBlurBehind"),n.blurBehind),u.uniform1f(h.loc("uNear"),tr);let v=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let g=0;g<v;g++)this.pal.set(Jr(n.palette.colors[g]),g*3);this.ahead.set(Jr(n.palette.ahead)),this.behind.set(Jr(n.palette.behind))}if(u.uniform3fv(h.loc("uPal"),this.pal),u.uniform1i(h.loc("uPalCount"),Math.max(v,1)),u.uniform3fv(h.loc("uAhead"),this.ahead),u.uniform3fv(h.loc("uBehind"),this.behind),u.uniform1f(h.loc("uLead"),n.lead),u.uniform1f(h.loc("uTail"),n.tail),u.uniform1f(h.loc("uStrength"),n.strength),u.uniform1f(h.loc("uRimWidth"),n.rimWidth),u.uniform1f(h.loc("uRimSoftness"),n.rimSoftness),u.uniform1f(h.loc("uCorner"),n.cornerRadius),u.uniform1f(h.loc("uUneven"),n.rimUnevenness),u.uniform1f(h.loc("uPulse"),n.rimPulse),u.uniform1f(h.loc("uHairW"),n.hairlineWidth),u.uniform1f(h.loc("uHairO"),n.hairlineOpacity),u.uniform1f(h.loc("uHairWhite"),n.hairlineWhite),u.uniform3fv(h.loc("uLumps"),r),this.quadDraw(h),a&&a.count>0){let g=this.dot;u.enable(u.BLEND),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),u.useProgram(g.p),u.uniform2f(g.loc("uSize"),this.sizePt.w,this.sizePt.h);let x=l/this.sizePt.w;u.uniform1f(g.loc("uScale"),x),u.uniform1f(g.loc("uPoint"),Math.ceil((n.particleSize+1)*x)+2),u.bindBuffer(u.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(u.bufferData(u.ARRAY_BUFFER,a.data.byteLength,u.DYNAMIC_DRAW),this.dotsSize=a.data.length),u.bufferSubData(u.ARRAY_BUFFER,0,a.data,0,a.count*3),u.enableVertexAttribArray(0),u.vertexAttribPointer(0,3,u.FLOAT,!1,0,0),u.drawArrays(u.POINTS,0,a.count),u.disable(u.BLEND)}}prime(t,n,r,a,o={}){if(!this.ok)return;let i=this.gl;i.enable(i.SCISSOR_TEST),i.scissor(0,0,1,1),this.render(t,n,r,a,o),i.disable(i.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var xc=["top","bottom","left","right","center"],ks={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},yc=`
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
`,Ss=200,na=["pointerdown","wheel","keydown"],kc=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Sc=`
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
}`,mr;function Mc(){if(mr!==void 0)return mr;mr=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(u,l)=>{let f=t.createShader(u);return f?(t.shaderSource(f,l),t.compileShader(f),f):null},r=n(t.VERTEX_SHADER,kc),a=n(t.FRAGMENT_SHADER,Sc),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(a)),null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let i=t.getAttribLocation(o,"a");t.enableVertexAttribArray(i),t.vertexAttribPointer(i,2,t.FLOAT,!1,0,0);let s={};for(let u of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])s[u]=t.getUniformLocation(o,u);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),mr=void 0}),Ms(),mr={canvas:e,gl:t,at:s,hue:Math.random()*.4,born:performance.now()},mr}function Ms(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=yc,document.head.appendChild(e)}function ra(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),o=a.getPropertyValue("view-transition-name");o&&o!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=a.display!=="none"}n=r?t.nextNode():Ec(t)}}function Ec(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function Es(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var Ar,Rc=393*852,Tc=9e6,Cc={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Ac(){if(Ar!==void 0)return Ar;Ar=null;let e=document.createElement("canvas"),t=new ea(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let a of r.pictures)a.remove();Ar=void 0}),Ms();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let o=a.sheet;o&&(o.insertRule("html[data-sweep]::view-transition-old(root) {}",0),o.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[o.cssRules[0],o.cssRules[1]])}catch{}return Ar=r,r}var Lc=e=>{let[t,n,r]=Ts(e);return[t*255,n*255,r*255]},ta=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function Pc(e,t){if(e){let[r,a,o,i]=[0,1,2,3].map(s=>Lc(e[s%e.length]));return{colors:[a,o,r,i,a,ta(o,i,.5),ta(a,r,.5)],ahead:i,behind:r}}let n=r=>[0,1,2].map(a=>X(t.a[a]+t.b[a]*Math.cos(2*Math.PI*(t.c[a]*r+t.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:ta(n(.2),[255,255,255],.45),behind:ta(n(.7),[0,0,0],.3)}}function Fc({point:e,keep:t,under:n,span:r,above:a,work:o,change:i,S:s,from:u,colors:l,taken:f,engine:h,w}){nr=!0;let b=t instanceof HTMLElement?t:null,C=b?.contains(document.activeElement)?document.activeElement:null;b&&(b.inert=!0);let T=()=>{!b||!b.inert||(b.inert=!1,C?.isConnected&&document.activeElement===document.body&&C.focus({preventScroll:!0}))},{canvas:_,renderer:k,pictures:m}=w,v=document.documentElement,g=innerWidth,x=innerHeight,Y=f?.lean.canvas.isConnected?f:null,Q=Y?Y.lean:As(e,r,t,a),ne=Y?.gather??0,se=Y?.haze??0,ee=Ls(t,e,s.sink,ne),le=()=>s.beat>0?gr(s.beat):void 0,j=u==="center",D=j?"center":u==="left"||u==="right"?"horizontal":"vertical",te=u==="right",q=u==="top",L=X(Math.sqrt(g*x/Rc),.6,2.2),B=g/L,H=x/L,z=hs(D),ye=z;for(let[N,be]of Object.entries({...Cc,...s.wave}))typeof be=="number"&&Number.isFinite(be)&&(ye[N]=be);z.palette=Pc(l,s.palette),z.cornerRadius=0,z.hairlineWidth/=Math.sqrt(L),z.particleSize/=Math.sqrt(L);let he=$a(z),O=bs(z),V={data:new Float32Array(O.length*3),count:0},P=Ua(),U={x:0,y:0,a:0},M=j&&n?.isConnected?n.getBoundingClientRect():null,ke=te?g-e.x:e.x,xe=q?x-e.y:e.y,Re;if(j)Re=M&&M.width>0?{x:M.left,y:M.top,w:M.width,h:M.height}:{x:ke-29*L,y:xe-29*L,w:58*L,h:58*L};else if(D==="horizontal"){let N=Math.min(x*.5,240*L);Re={x:-20*L,y:xe-N/2,w:40*L,h:N}}else{let N=Math.min(g-48*L,345*L);Re={x:ke-N/2,y:x-20*L,w:N,h:40*L}}let je={x:Re.x/L,y:Re.y/L,w:Re.w/L,h:Re.h/L},Te=Math.min(2,devicePixelRatio||1,Math.sqrt(Tc/(g*x))),ot=Math.max(1,Math.round(g*Te)),vt=Math.max(1,Math.round(x*Te)),$=N=>N.hasAttribute("data-glass-skip")||N===t,Yt=(N,be)=>{let ie=m[N];ie.isConnected||document.body.appendChild(ie),(ie.width!==ot||ie.height!==vt)&&(ie.width=ot,ie.height=vt);let Le=ie.getContext("2d");return Le?(Le.setTransform(te?-Te:Te,0,0,q?-Te:Te,te?ot:0,q?vt:0),Le.globalAlpha=1,Le.fillStyle=$n(document.body),Le.fillRect(0,0,g,x),Cn(Le,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:g,bottom:x},skip:$}),k.setScreen(ie,B,H,z.blur,be),!0):!1};_.width=ot,_.height=vt,_.style.width=`${g}px`,_.style.height=`${x}px`,_.style.transform=te||q?`scale(${te?-1:1}, ${q?-1:1})`:"",k.clear();let pt=(N=0,be=0)=>{let ie=P.radius-pr;if(ie<=0)return"none";let Le=[],Ae=(me,de)=>Le.push(`${(me-N).toFixed(1)}px ${(de-be).toFixed(1)}px`);for(let[me,de]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Ae(me*g,de*x);let He=Math.cos(P.tilt),ue=Math.sin(P.tilt);for(let me=0;me<=56;me++){let de=me/56*Math.PI*2,tt=((Math.cos(de)>=0?P.spine:-P.spine)+ie*Math.cos(de))/P.squash,kt=ie*Math.sin(de),pn=(P.ox+He*tt-ue*kt)*L,jt=(P.oy+ue*tt+He*kt)*L;Ae(te?g-pn:pn,q?x-jt:jt)}return`polygon(evenodd, ${Le.join(", ")})`},Ht=pr+z.swell+12,Ce="waiting",De=performance.now(),Ge=0,Ue=0,xt=0,$t=1,Ke={gather:ne,haze:se},Fe=!1,ut=null,Ye=null,it=new Set,Ft=()=>{for(let N of w.cut??[])N.style.clipPath=""},Lt=()=>{let N=!!ut&&!P.hasCleared;ut?.skipTransition(),Q?.end(),Q=null,T(),N&&Fe&&(Fe=!1,Yt(1,"content"))},Me=N=>{Lt(),N instanceof PointerEvent&&N.isPrimary&&N.button===0&&Cs(N)},lt=()=>{ut=null,Ye?.cancel(),Ye=null,Ft();for(let N of na)removeEventListener(N,Me,!0);v.removeAttribute("data-sweep"),Es(it),t?.removeAttribute("data-sweep-kept"),Ce==="run"&&Lt()},yt=()=>{xt=performance.now(),$t=Ke.gather,Ce="run"},fn=N=>N.catch(()=>{}).then(()=>{Lt(),Fe=!1,Yt(0,"content"),requestAnimationFrame(yt)}),Nt=()=>{Ce="turn",Q?.still(),Yt(0,"content"),document.body.appendChild(_),ra(it),v.setAttribute("data-sweep",""),M&&t?.setAttribute("data-sweep-kept","");let N=Promise.resolve(),be=!1,ie=document.startViewTransition(async()=>{N=Promise.resolve().then(i),be=!await Promise.race([N.then(()=>!0,()=>!0),gr(Ss).then(()=>!1)]),be||(Fe=Yt(1,"revealed"),ra(it))});ut=ie,ie.finished.catch(()=>{}).then(lt),ie.ready.then(()=>{if(be){ie.skipTransition(),fn(N);return}if(M)try{Ye=v.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),Ye.pause()}catch{}for(let Le of na)addEventListener(Le,Me,{capture:!0,passive:!0});yt()},()=>void fn(N))},vn=()=>{Q?.end(),Q=null,ee.end(),ut?.skipTransition(),Ft(),k.lost||k.clear(),_.remove(),nr=!1,T()};Promise.all([o,gr(s.gather)]).then(le).then(()=>{Ge=performance.now(),Ue=Ke.gather,Ce="snap"},vn);let hn=M?Math.max(...[M.left,M.right].flatMap(N=>[M.top,M.bottom].map(be=>Math.hypot(N-(M.left+M.width/2),be-(M.top+M.height/2))))):0;return h.drive(()=>{if(!nr)return!1;let N=performance.now(),{gather:be,haze:ie}=Ke;if(Ce==="waiting"||Ce==="snap"){let Le=X((N-De)/(s.gather+s.beat));if(be=ne+Math.max(0,s.hold-ne)*An(Le)*Le,ie=se,Ce==="snap"){let Ae=Math.max(s.strike,Ue),He=Ae>0?s.snap*(1-Ue/Ae):0,ue=He>0?X((N-Ge)/He):1;if(be=Ue+(Ae-Ue)*Rs(ue),ie=se+(1-se)*An(ue),ue>=1)return Ke={gather:be,haze:ie},Q?.lean(be,ie),ee.to(be),Nt(),!0}}else if(Ce==="run"){if(k.lost)return vn(),!1;let Le=N-xt,Ae=X(Le/(he*1e3)),He=Math.max(0,1-Le/Math.max(1,s.letGo))**2;if(be=$t*He,ie=Math.min(1,$t)*He,Ae>=1)return vn(),!1;if(ms(Ae,je,B,H,z,null,P),ut){if(P.hasCleared)Lt();else if(w.cut){w.cut[0].style.clipPath=pt();let me=Q?.canvas.getBoundingClientRect();w.cut[1].style.clipPath=me?pt(me.left,me.top):""}Ye&&(Ye.currentTime=An(X((P.radius*L-hn-24)/(.3*x)))*1e3)}let ue=0;for(let me of O)ws(me,P,je,z,U),!(U.a<=.002)&&(V.data[ue*3]=U.x,V.data[ue*3+1]=U.y,V.data[ue*3+2]=Math.floor(me.size*10)+Math.min(U.a,.999),ue++);V.count=ue,k.setSize(B,H),k.setBlur(z.blur),k.render(P,z,gs(Ae*he,B,H,0,z.rimPulse),V,{floor:0,gain:1,round:!0,same:!Fe,release:Fe?Ht:0})}return Ke={gather:be,haze:ie},Q?.lean(be,ie),ee.to(be),!0}),!0}var An=e=>e*e*(3-2*e),Rs=e=>1-(1-e)**3,Ts=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},gr=e=>new Promise(t=>setTimeout(t,e));function Cs(e){let t=a=>{if(r(),a.target!==document.documentElement)return;let o=document.elementFromPoint(e.clientX,e.clientY);!(o instanceof HTMLElement)||o===document.documentElement||(a.stopImmediatePropagation(),o.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),o.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function Nc({zone:e,along:t,lag:n,center:r,sideways:a,far:o}){let u=n+e,l=Math.ceil((u+e+1.5*t)/4),f=l*4,h=document.createElement("canvas");h.width=a?l:96,h.height=a?96:l;let w=h.getContext("2d");if(!w)return null;let b=w.createImageData(h.width,h.height);for(let _=0;_<96;_++){let k=X(((_+.5)/96-r)/.5,-1,1),m=u-n*k*k;for(let v=0;v<l;v++){let g=X(((v+.5)*4-m+e)/(2*e)),x=o?l-1-v:v;b.data[(a?_*h.width+x:x*h.width+_)*4+3]=Math.round(255*g*g*(3-2*g))}}w.putImageData(b,0,0);let C=h.toDataURL("image/png"),T=new Image;return T.src=C,T.decode?.().catch(()=>{}),{url:C,length:f,crest:u,read:T}}var nr=!1,Bc=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,As=(e,t,n,r)=>cs(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(a=>a===n)});function Ls(e,t,n,r){let a=n>0&&e instanceof HTMLElement?e:null;if(!a)return{to:s=>{},end:()=>{}};let o=a.getBoundingClientRect(),i={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${t.x-o.left}px ${t.y-o.top}px`,{to:s=>void(a.style.transform=`scale(${(1/(1+n*en.pull*Math.max(0,s-r))).toFixed(4)})`),end:()=>{a.style.transformOrigin=i.origin,a.style.transform=i.transform}}}var ys=null;function Ps({at:e,keep:t,under:n=t,span:r,above:a,tune:o,work:i,change:s,...u}){let l={...ks,...o},f=u.from??l.from,h=u.colors!==void 0?u.colors:l.colors,w=ys;ys=null;let b=Bc()&&!nr?Nn():null,C=b&&l.look==="wave"?Ac():null;if(b&&C)return Fc({point:e,keep:t,under:n,span:r,above:a,work:i,change:s,S:l,from:f,colors:h?.length?h:null,taken:w,engine:b,w:C});let T=b&&Mc();if(!b||!T)return w?.lean.end(),!1;nr=!0;let _=t instanceof HTMLElement?t:null,k=_?.contains(document.activeElement)?document.activeElement:null;_&&(_.inert=!0);let{canvas:m,gl:v,at:g}=T,x=document.documentElement,Y=innerWidth,Q=innerHeight,ne=Math.min(2,devicePixelRatio||1),se=w?.lean.canvas.isConnected?w:null,ee=se?se.lean:As(e,r,t,a),le=se?.gather??0,j=se?.haze??0,D=Ls(t,e,l.sink,le),te=()=>l.beat>0?gr(l.beat):void 0,q=h?.length?h:null,L=f==="center",B=f==="left"||f==="right",H=f==="bottom"||f==="right",z=l.wake>0&&!!q,ye=Math.max(.2,l.linger),he=z?ye:Math.max(.2,Math.sqrt(4.6/l.tight)),O=Math.hypot(Math.max(e.x,Y-e.x),Math.max(e.y,Q-e.y))/Q,V=L?{start:0,end:O+he}:{start:-.2,end:1+he+l.curve},P=X(B?e.y/Q:e.x/Y),U=(N,be)=>{let ie=H?1-be:be;return B?[ie*Y,N*Q]:[N*Y,ie*Q]},M=(N,be=0,ie=0)=>{let Le=V.start+(V.end-V.start)*N,Ae=[],He=(ue,me)=>Ae.push(`${(ue-be).toFixed(1)}px ${(me-ie).toFixed(1)}px`);if(L){let ue=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[me,de]of ue)He(me*Y,de*Q);for(let me=0;me<=48;me++){let de=me/48*Math.PI*2;He(e.x+Math.cos(de)*Le*Q,e.y+Math.sin(de)*Le*Q)}return`polygon(evenodd, ${Ae.join(", ")})`}for(let ue=0;ue<=32;ue++){let me=-.02+1.04*ue/32,de=X((me-P)/.5,-1,1);He(...U(me,Le-l.curve*de*de))}return He(...U(1.02,Le+3)),He(...U(-.02,Le+3)),`polygon(${Ae.join(", ")})`},ke=B?Y:Q,xe=L?0:Math.max(0,l.soft)*.5*ke/Math.sqrt(l.tight),Re=xe>0?Nc({zone:xe,along:ke,lag:l.curve*ke,center:P,sideways:B,far:H}):null,je=((L?O:1+l.curve+xe/ke)-V.start)/(V.end-V.start);m.width=Math.round(Y*ne),m.height=Math.round(Q*ne),m.style.width=`${Y}px`,m.style.height=`${Q}px`,v.viewport(0,0,m.width,m.height),v.uniform2f(g.uRes,m.width,m.height),v.uniform1f(g.uTight,l.tight),v.uniform2f(g.uTravel,V.start,V.end),v.uniform1f(g.uHue,T.hue),v.uniform1f(g.uBrightness,x.getAttribute("data-theme")==="dark"?l.dim:l.brightness),v.uniform1f(g.uSwell,l.swell),v.uniform1f(g.uCurve,l.curve),v.uniform1f(g.uCenter,P),v.uniform1f(g.uFrom,xc.indexOf(f)),v.uniform2f(g.uOrigin,e.x*ne,e.y*ne),v.uniform1f(g.uEdge,l.edge*ne),v.uniform1f(g.uTones,l.tones),v.uniform1f(g.uWake,l.wake*ne),v.uniform1f(g.uLine,Math.max(.5,l.line)*ne),v.uniform1f(g.uDots,l.dots),v.uniform1f(g.uDpr,ne),v.uniform1f(g.uLinger,ye);let Te=L&&n?n.getBoundingClientRect():null,ot=()=>{let N=n?.isConnected?n.getBoundingClientRect():null;if(!n||!N||N.width<=0)return;let be=Math.min(N.width/2,N.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);v.uniform4f(g.uUnder,(N.left+N.width/2)*ne,(N.top+N.height/2)*ne,N.width/2*ne,N.height/2*ne),v.uniform1f(g.uUnderR,be*ne)};v.uniform4f(g.uUnder,0,0,0,0),Te&&ot();let vt=Te?Math.max(Math.hypot(Te.left-e.x,Te.top-e.y),Math.hypot(Te.right-e.x,Te.top-e.y),Math.hypot(Te.left-e.x,Te.bottom-e.y),Math.hypot(Te.right-e.x,Te.bottom-e.y)):0,$=[(vt+24)/(V.end*Q),(vt+24)/(V.end*Q)+.3/V.end].map(N=>X(N,0,.98)),Yt=N=>1-An(X((N-$[0])/Math.max(.001,$[1]-$[0])));if(v.uniform1f(g.uStops,q?1:0),q)for(let N=0;N<4;N++)v.uniform3f(g[`uC${N}`],...Ts(q[N%q.length]));let{a:pt,b:Ht,c:Ce,d:De}=l.palette;v.uniform3f(g.uPalA,pt[0],pt[1],pt[2]),v.uniform3f(g.uPalB,Ht[0],Ht[1],Ht[2]),v.uniform3f(g.uPalC,Ce[0],Ce[1],Ce[2]),v.uniform3f(g.uPalD,De[0],De[1],De[2]),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT),document.body.appendChild(m);let Ge=l.hold>=l.strike,Ue="waiting",xt=performance.now(),$t=0,Ke=0,Fe=0,ut=1,Ye=1,it={gather:le,haze:j,progress:0,strength:0},Ft=null,Lt=[],Me=new Set,lt=()=>{Ft?.skipTransition(),ee?.end(),ee=null},yt=N=>{lt(),N instanceof PointerEvent&&N.isPrimary&&N.button===0&&Cs(N)},fn=()=>{Ft=null;for(let N of Lt)N.cancel();Lt=[];for(let N of na)removeEventListener(N,yt,!0);x.removeAttribute("data-sweep"),Es(Me),t?.removeAttribute("data-sweep-kept"),Ue==="run"&&lt()},Nt=()=>{Fe=performance.now(),ut=it.strength,Ye=it.gather,Ue="run"},vn=()=>{Ue="turn",ee?.still(),ra(Me),x.setAttribute("data-sweep",""),Te&&t?.setAttribute("data-sweep-kept","");let N=Promise.resolve(),be=!1,ie=document.startViewTransition(async()=>{N=Promise.resolve().then(s),be=!await Promise.race([N.then(()=>!0,()=>!0),gr(Ss).then(()=>!1)]),be||ra(Me)});Ft=ie,ie.finished.catch(()=>{}).then(fn),ie.ready.then(()=>{if(be){ie.skipTransition(),N.catch(()=>{}).then(()=>{lt(),requestAnimationFrame(Nt)});return}let Le=(me,de=0,tt=0)=>{try{let kt=x.animate({clipPath:[M(0,de,tt),M(1,de,tt)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:me});kt.pause(),Lt.push(kt)}catch{}},Ae=(me,de=0,tt=0)=>{if(!Re)return!1;try{let kt=Bt=>{let mt=(V.start+(V.end-V.start)*Bt)*ke-Re.crest,dt=H?ke-mt-Re.length:mt;return B?`${(dt-de).toFixed(1)}px ${-tt}px`:`${-de}px ${(dt-tt).toFixed(1)}px`},pn=B?`${Re.length}px ${Q}px`:`${Y}px ${Re.length}px`,jt=`url("${Re.url}")`,Se=x.animate({maskImage:[jt,jt],maskSize:[pn,pn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[kt(0),kt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:me});return Se.pause(),Lt.push(Se),!0}catch{return!1}},He=(me,de=0,tt=0)=>void(Ae(me,de,tt)||Le(me,de,tt));He("::view-transition-old(root)");let ue=ee?.canvas.getBoundingClientRect();if(ue&&He("::view-transition-new(sweep-lean)",ue.left,ue.top),Te)try{let me=x.animate({opacity:[1,1,0,0],offset:[0,$[0],$[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});me.pause(),Lt.push(me)}catch{}for(let me of na)addEventListener(me,yt,{capture:!0,passive:!0});Nt()},()=>N.catch(()=>{}).then(()=>{lt(),Nt()}))},hn=()=>{ee?.end(),ee=null,D.end(),Ft?.skipTransition(),m.remove(),nr=!1,_&&(_.inert=!1,k?.isConnected&&document.activeElement===document.body&&k.focus({preventScroll:!0}))};return Promise.all([i,gr(l.gather)]).then(te).then(()=>{$t=performance.now(),Ke=it.gather,Ue="snap"},hn),b.drive(()=>{if(!nr)return!1;let N=performance.now(),{gather:be,haze:ie,progress:Le,strength:Ae}=it,He={along:0,ring:0};if(Ue==="waiting"||Ue==="snap"){let ue=X((N-xt)/(l.gather+l.beat));if(be=le+Math.max(0,l.hold-le)*An(ue)*ue,ie=Ge?Math.max(j,Math.min(1,be)):j,Ae=(Ge?1:.55)*An(ue),Le=l.peek*An(ue),Ue==="snap"){let me=Math.max(l.strike,Ke),de=me>0?l.snap*(1-Ke/me):0,tt=de>0?X((N-$t)/de):1;be=Ke+(me-Ke)*Rs(tt),ie=j+(1-j)*An(tt),Ae=Math.max(Ae,An(tt)),tt>=1&&vn()}}else if(Ue==="run"){let ue=N-Fe,me=X(ue/l.run),de=Math.max(0,1-ue/l.release)**2;be=Ye*de,ie=Math.min(1,Ye)*de;let tt=l.rippleRun>0?X(ue/l.rippleRun):1;He={along:en.peek+(1-en.peek)*(1-(1-tt)**2.4),ring:l.ripple*(1-tt)**1.2*An(X(ue/l.ramp))},Le=l.peek+(1-l.peek)*(1-(1-me)**2.4),Ae=(z?1-An(X((me-.7)/.3)):(1-me)**1.2)*(ut+(1-ut)*An(X(ue/l.ramp)));for(let kt of Lt)kt.currentTime=X(Le)*1e3;if(Ft&&Le>=je&&lt(),me>=1)return hn(),!1}return it={gather:be,haze:ie,progress:Le,strength:Ae},ee?.lean(be,ie),D.to(be),ee?.ripple(He.along,He.ring),v.uniform1f(g.uTime,(N-T.born)/1e3),v.uniform1f(g.uProgress,Le),v.uniform1f(g.uAlpha,X(Ae*l.alpha,0,1.5)),v.uniform1f(g.uUnderA,Ue==="run"?Yt(Le):1),v.uniform1f(g.uDusk,X(l.dusk)*X(be)),Te&&ot(),v.clear(v.COLOR_BUFFER_BIT),v.drawArrays(v.TRIANGLE_STRIP,0,4),!0}),!0}function Fs(e,t=ks.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),a={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},o=0;for(let f of document.querySelectorAll("[data-sweep-above]"))o=Math.max(o,f.getBoundingClientRect().bottom);let i=o<a.y?o:0,s=t==="top"?{x:a.x,y:i}:t==="bottom"?{x:a.x,y:innerHeight}:t==="left"?{x:0,y:a.y}:t==="right"?{x:innerWidth,y:a.y}:a,u=t==="center"&&o<a.y?(a.y-o)/en.reach:1/0,l=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:s,keep:e.closest("[data-sweep-keep]")??e,under:l,span:Math.min(innerWidth,innerHeight,u),above:i,from:t}}var wt=require("react/jsx-runtime"),zc={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},Dc=3,_c={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},Ns={duration:.25,gap:.01},Ic=.25,Oc=.54,Gc=.6,$c=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,aa=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,Wc={maskImage:`${aa("to right")},${aa("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${aa("to right")},${aa("to bottom")}`,WebkitMaskComposite:"source-in"},Bs={scale:"var(--glass-bend, 1)"},Xa="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",qa={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},Uc=()=>(0,wt.jsxs)("svg",{...qa,strokeWidth:"2",children:[(0,wt.jsx)("path",{d:"M4 12h14"}),(0,wt.jsx)("path",{d:"m11 5 7 7-7 7"})]}),Hc=()=>(0,wt.jsx)("svg",{...qa,strokeWidth:"2.5","data-glass-spin":"",children:(0,wt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),Xc=()=>(0,wt.jsx)("svg",{...qa,strokeWidth:"2.5",children:(0,wt.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function Va({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:a,errorLabel:o,resetAfter:i=0,resetKey:s,icon:u,sweep:l=!1,material:f="clear",size:h="md",tint:w,disabled:b=!1,className:C="",type:T="button",..._}){let k=zc[h],[m,v]=(0,cn.useState)("idle"),[g,x]=(0,cn.useState)(!1),[Y,Q]=(0,cn.useState)(!1),[ne,se]=(0,cn.useState)(),[ee,le]=(0,cn.useState)(0),j=(0,cn.useRef)(null),D=(0,cn.useRef)(!0),te=m==="pending"?r??e:m==="success"?a??e:g?o??e:e;(0,cn.useEffect)(()=>{let O=j.current;if(!O)return;let V=new ResizeObserver(()=>se(O.offsetWidth));return V.observe(O),()=>V.disconnect()},[]),(0,cn.useEffect)(()=>(D.current=!0,()=>{D.current=!1}),[]),(0,cn.useEffect)(()=>{if(m!=="success"||!i)return;let O=setTimeout(()=>v("idle"),i);return()=>clearTimeout(O)},[m,i]);let q=(0,cn.useRef)(0),L=(0,cn.useRef)(s);(0,cn.useEffect)(()=>{Object.is(L.current,s)||(L.current=s,q.current++,v("idle"),x(!1))},[s]);let B=O=>{if(m!=="idle"||b)return;let V=++q.current,P=()=>D.current&&V===q.current;Q(!0),x(!1),v("pending");let U=new Promise(Te=>Te(t())),M=()=>{P()&&(v("success"),le(Te=>Te+1))},ke=Te=>{P()&&(v("idle"),x(!0)),n?.(Te)},xe=l===!0?{}:l||null;if(!xe)return void U.then(M,ke);let Re=()=>{let Te;return(0,zs.flushSync)(()=>{M(),Te=xe.change?.()}),Te},je=Fs(O,xe.from);f==="clear"&&(je.under=null),Ps({...je,colors:xe.colors,tune:xe.tune,work:U,change:Re})?U.catch(ke):U.then(Re,ke)},H=Y?{"data-glass-in":""}:{},z=typeof te=="string",ye=Y?z?Ns.duration+Ns.gap*Math.max(0,Array.from(te).length-1):Ic:0,he=Math.max(ye,Y?Oc:0)+Gc;return(0,wt.jsxs)("button",{type:T,"data-glass-host":"","data-glass-tempo":"quick","data-state":m,"aria-busy":m==="pending","aria-disabled":m!=="idle"||void 0,disabled:b,onClick:O=>B(O.currentTarget),style:{paddingRight:k.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${k.host} ${_c[f]} ${C}`,..._,children:[(0,wt.jsx)(dr,{material:f,tint:w,droplet:m==="idle"?"apart":"merged",pulse:ee,pulseHold:he}),(0,wt.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:$c}),(0,wt.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${Xa}`,style:{width:ne,...Wc,...Bs},children:[(0,wt.jsx)("span",{ref:j,className:"invisible absolute",children:te}),z?(0,wt.jsx)("span",{children:Array.from(te,(O,V)=>(0,wt.jsx)("span",{...Y?{"data-glass-letter":""}:{},style:{"--glass-c":V},children:O},V))},m):(0,wt.jsx)("span",{...H,children:te},m)]}),(0,wt.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${Xa}`,style:{width:m==="idle"?k.apart-k.merged:0}}),m==="idle"&&(0,wt.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:k.cap}}),(0,wt.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${Xa} ${k.drop}`,style:{...Bs,translate:m==="idle"?void 0:`${-Dc}px`},children:(0,wt.jsx)("span",{className:"flex",...H,children:m==="pending"?(0,wt.jsx)(Hc,{}):m==="success"?(0,wt.jsx)(Xc,{}):u??(0,wt.jsx)(Uc,{})},m)}),(0,wt.jsx)("span",{className:"sr-only",children:e}),(0,wt.jsx)("span",{role:"status",className:"sr-only",children:m==="pending"?r??"":m==="success"?a??"":g?o??"":""})]})}var oa=require("react");var Ln=require("react/jsx-runtime"),Ya=80,Ka=Ya*1.35/120,qc=3.5,Vc=1.6;function Ds({children:e,dotColor:t,speed:n=.4,tint:r=.82,className:a=""}){let o=(0,oa.useRef)(null);return(0,oa.useEffect)(()=>{let i=o.current,s=i?.parentElement,u=i?.getContext("2d"),l=Nn();if(!i||!s||!u||!l)return;let f=0,h=0,w=[1,1,1],b="blue",C="white",T="white",_="600 12px sans-serif",k=0,m=!1,v=1,g=!1,x={canvas:document.createElement("canvas"),small:document.createElement("canvas"),stale:!0,at:0},Y=()=>{f=s.offsetWidth,h=s.offsetHeight;let te=l.resolveColor($n(s.parentElement));w=[te[0],te[1],te[2]];let q="glassReady"in s.dataset;q&&delete s.dataset.glassReady;let L=getComputedStyle(s),B=l.resolveColor(L.backgroundColor);q&&(s.dataset.glassReady=""),b=Mr([B[0],B[1],B[2]]),C=L.color,T=t??L.color,_=`${L.fontWeight} ${L.fontSize} ${L.fontFamily}`,x.stale=!0},Q={canvas:i,ctx:u,dirty:!0,visible:!1,step:(te,q)=>(m=q,q||!Q.visible?!1:(v+=((g?qc:1)-v)*Math.min(1,te*Vc),k+=te*n*v,!0)),lens:te=>{if((te||!f)&&Y(),f<2||h<2)return null;let q=6,L=8,B=Math.round(h*.9+6),H=s.getBoundingClientRect();return{left:-q,top:-L,width:f+2*q,height:h+L+B,unit:h/Ya,cx:q+f/2,cy:L+h/2,hx:f/2,hy:h/2,radius:999,bodyX:0,bevel:Ya*.42,shadow:.1,shadowSoftness:30*Ka,shadowOffset:12*Ka,strength:1,color:w,surface:w,edgeClear:0,refraction:{paint:z=>{let ye=z.getTransform().a;z.translate(q,L);let he=performance.now(),O=z.canvas.width,V=z.canvas.height;if(x.stale||he-x.at>500){x.stale=!1,x.at=he;let M=Math.max(1,Math.round(O/4)),ke=Math.max(1,Math.round(V/4));x.small.width=M,x.small.height=ke;let xe=x.small.getContext("2d");if(xe){xe.setTransform(ye/4,0,0,ye/4,q*ye/4,L*ye/4),xe.fillStyle=Mr(w),xe.fillRect(-q,-L,O,V);let Re=s.offsetParent??document.body;Cn(xe,Re,{origin:{left:H.left,top:H.top},region:{left:H.left-q,top:H.top-L,right:H.right+q,bottom:H.bottom+B},skip:je=>je===s,onStale:()=>{x.stale=!0,Q.dirty=!0,l.wake()}})}}z.save(),z.setTransform(1,0,0,1,0,0),z.imageSmoothingQuality="high",z.drawImage(x.small,0,0,O,V),z.restore(),z.globalAlpha=r,z.fillStyle=b,z.fillRect(-q,-L,f+2*q,h+L+B),z.globalAlpha=1,z.font=_,z.textBaseline="middle",z.fillStyle=C;let P=h/2+.5;if(m){z.textAlign="center",z.fillText(e,f/2,P);return}let U=z.measureText(e).width+12;z.textAlign="left";for(let M=-(k%1*U)-U;M<f+U;M+=U)z.fillStyle=C,z.fillText(e,M+6,P),z.fillStyle=T,z.fillRect(M-2,h/2-1.5,4,4)},refract:22*Ka,magnify:.1,dispersion:.12,blurCenter:0,blurEdge:2.2,frost:0},cursorLight:!0,pointerLight:!0,reflection:r>.6?void 0:{height:h,paint:(z,ye)=>{cr(z,document.body,{left:H.left-q,top:H.top-L,width:f+2*q,height:h+L+B},ye,{skip:he=>he===s||he.hasAttribute("data-glass-skip"),onStale:ne})}},screenX:H.left+f/2,screenY:H.top+h/2}},drawn:()=>{s.dataset.glassReady=""},lost:()=>{delete s.dataset.glassReady}},ne=()=>{Q.dirty=!0,l.wake()},se=new IntersectionObserver(([te])=>{Q.visible=te.isIntersecting,ne()});se.observe(s);let ee=new ResizeObserver(ne);ee.observe(s);let le=s.offsetParent;le&&ee.observe(le);let j=te=>{te.pointerType==="mouse"&&(g=!0)},D=()=>{g=!1};return le?.addEventListener("pointerenter",j),le?.addEventListener("pointerleave",D),l.add(Q),()=>{l.remove(Q),u.clearRect(0,0,i.width,i.height),se.disconnect(),ee.disconnect(),le?.removeEventListener("pointerenter",j),le?.removeEventListener("pointerleave",D),delete s.dataset.glassReady}},[e,t,n,r]),(0,Ln.jsxs)("span",{"data-glass-host":"",className:`pointer-events-none inline-flex h-[22px] w-16 items-center overflow-visible rounded-full bg-[#3291FF] text-xs leading-none font-semibold tracking-[-0.01em] [:where(&)]:text-white ${a}`,children:[(0,Ln.jsx)(Tr,{}),(0,Ln.jsx)("canvas",{ref:o,"aria-hidden":!0,style:{position:"absolute",maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,Ln.jsx)("span",{className:"sr-only",children:e}),(0,Ln.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"flex w-full overflow-hidden rounded-full [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_82%,transparent)] motion-reduce:hidden",children:(0,Ln.jsx)("span",{"data-glass-marquee":"",className:"flex w-max shrink-0 items-center",children:Array.from({length:4},(i,s)=>(0,Ln.jsxs)("span",{className:"flex items-center",children:[(0,Ln.jsx)("span",{className:"px-1",children:e}),(0,Ln.jsx)("span",{className:"size-1",style:{background:t??"currentColor"}})]},s))})}),(0,Ln.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"hidden w-full text-center motion-reduce:block",children:e})]})}var sa=e=>e.isTrusted;function Kc(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var _s=new WeakMap;function Yc(e,t){let n,r,a=!0,o=()=>{if(r){r.disconnect();for(let u=e.parentElement;u?.closest("fieldset");u=u.parentElement)r.observe(u,{childList:!0,attributeFilter:["disabled"]})}let s=Kc(e);s!==n&&t(n=s)},i=()=>{a&&(typeof MutationObserver<"u"&&(r=new MutationObserver(o)),o(),_s.set(e,o))};return e.isConnected?i():queueMicrotask(i),()=>{a=!1,r?.disconnect(),_s.delete(e)}}var br=e=>e.disabled||e.formDisabled,Is=(e,t)=>Yc(e,n=>t.set({formDisabled:n}));var Ot=!1;function Os(e,t){return e}var Gs=()=>!1;var jc=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),jn;function ia(e,t){if(jn==="agent")return jn;if(jc.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&jn?jn:n}return jn??"programmatic"}function Zn(e,t){let n=jn;jn=e;try{return t()}finally{jn=n}}var eu="Loading",tu=1e3,nu=new WeakSet;var ru=e=>!!e&&typeof e.then=="function"&&!nu.has(e),au=Symbol("canceled action");function Xs(e,t,n){let r=i=>{n.failed(i)},a=()=>Zn(t,n.done),o;try{o=e({source:t})}catch(i){return r(i)}if(o!==au){if(!ru(o))return a();n.pending(!0),o.then(()=>{n.pending(!1),a()},i=>{n.pending(!1),r(i)})}}function qs(e,t){let n=()=>{let i=e.options().pendingAnnouncement??eu;Promise.resolve().then(()=>(Hs(),Us)).then(({announce:s})=>a&&s(i),()=>{})},r,a=!1,o=e.store.subscribe(()=>{let i=t();i!==a&&(a=i,clearTimeout(r),i&&(r=setTimeout(n,tu)))});e.onDestroy(()=>{a=!1,clearTimeout(r),o()})}function ca(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function Vs(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function Ks(e,t){let n=e==="button",r=e==="unknown",a=n||r,o=t.disabled&&!t.focusable,s=o&&!a?"-1":e==="other"?"0":void 0;return{type:a?t.type:void 0,disabled:a&&o?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&o))?"true":void 0,tabindex:t.tabindex??s}}function Ys(e,t){sa(e)?Zn("keyboard",()=>t.click()):t.click()}function js(e,t){e.target!==t||ca(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||Ys(e,t)):e.key===" "&&e.preventDefault())}function Zs(e,t){e.target===t&&e.key===" "&&ca(t)==="other"&&Ys(e,t)}var Pr=new WeakMap,Jn,ua=!1,Js=0;function ei(e){Js++;try{e()}finally{Js--}}function ti(e){let t=Jn,n={starts:[]};Jn=n;let r;try{r=e()}finally{Jn=t}return Pr.set(r,n),t?t.starts.push(()=>(Lr(r),()=>Fr(r))):!ua&&typeof document<"u"&&Lr(r),r}function Za(e){let t=ua;ua=!0;try{return e()}finally{ua=t}}function da(e){Jn?Jn.starts.push(e):Ot&&void 0}function ni(e,t){let n=Jn,r={starts:[]};Jn=r;try{t()}finally{Jn=n}let a=Pr.get(e);if(a){a.starts.push(...r.starts);for(let o of a.stops?r.starts:[]){let i=o();i&&a.stops.push(i)}}}function Lr(e){let t=Pr.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let a=r();a&&n.push(a)}}function Fr(e){let t=Pr.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function ri(e){Fr(e),Pr.delete(e)}var ou=Symbol.for("ui-sdk.controller.attach"),su=Symbol.for("ui-sdk.controller.detach");function ai(e,t){e?.[ou]?.(t)}function oi(e,t){e?.[su]?.(t)}function si(e,t){let n=e.options().controller,r=!1;da(()=>(r=!0,ai(n,t),()=>{r=!1,oi(n,t)})),e.onOptions(({controller:a})=>{a!==n&&(oi(n,t),n=a,r&&ai(a,t))})}var iu=new WeakMap;function ii(e,t,n,r){let a=iu.get(e);if(!a)return n;let o=n??{};for(let i of a){if(!n&&i.from==="state")continue;let s={...r,...o},u=i.from==="state"?e.view(s,()=>i.derive(s)):i.derive(o,r,t);o={...o};for(let l of i.keys)u&&l in u?o[l]=u[l]:i.from==="state"&&(o[l]=s[l])}return n||Object.keys(o).length?o:void 0}var fa=new Set;function li(e){fa.add(e),queueMicrotask(()=>{fa.delete(e)&&e()})}function Ja(){for(let e of fa)fa.delete(e),e()}fi();mi();var ha=new WeakSet;function Bn(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||ha.has(e)||ha.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var gi=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function no(e,t){return to(e,t,void 0)}function to(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(gi(e)&&gi(t)))return!1;if(n){for(let o=0;o<n.length;o+=2)if(n[o]===e&&n[o+1]===t)return!0}let a=n??[];a.push(e,t);try{if(r){let u=e,l=t;if(u.length!==l.length||ha.has(u)||ha.has(l))return!1;for(let f=0;f<u.length;f++)if(!to(u[f],l[f],a))return!1;return!0}let o=e,i=t,s=Object.keys(o);if(s.length!==Object.keys(i).length)return!1;for(let u of s)if(!(u in i)||!to(o[u],i[u],a))return!1;return!0}finally{a.length-=2}}function bi(e,t){let n=e,r=0,a=0,o,i,s=!1,u,l=new Set,f=new Map,h,w={get(){return u??b()},set(T,_=!1){if(o&&!_&&!s){let g=b();if(g!==n){let x={...g};for(let Y in T)delete x[Y];w.set(x,!0)}}let k=[];for(let g in T)Bn(n[g],T[g])||k.push(g);if(!k.length)return;let m=n;n={...n,...T};let v=k.every(g=>t.includes(g));C(k,m,v,_)},subscribe(T){return l.add(T),()=>{l.delete(T)}},setFanout(T){h=T},follow(T){o=T},view(T,_){let k=u;u=T;try{return _()}finally{u=k}}};function b(){if(!o||s)return n;s=!0;let T;try{T=o(n)}finally{s=!1}if(!T)return n;if(i?.state===n&&i.over===T)return i.result;let _=n;for(let k in T)if(!Bn(n[k],T[k])){_={...n,...T};break}return i={state:n,over:T,result:_},_}function C(T,_,k,m){k||r++,m||a++;let v=g=>g(k,m,T);l.forEach(v);for(let[g,x]of f)(!T.length||T.some(Y=>!Object.hasOwn(g,Y)))&&x.forEach(v);h?.(T,_,v)}return rr.set(w,{state:()=>n,renders:()=>r,writes:()=>a,touch:()=>C([],n,!1,!1),skipping:f}),w}var rr=new WeakMap;function wi(e,t,n){return du(rr.get(e).skipping,t,n)}function du(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var Nr=e=>rr.get(e).state();var pa=e=>rr.get(e).renders(),vi=(e,t)=>{rr.set(e,rr.get(t))},xi=e=>rr.get(e).touch();var Qn=e=>e.owner,Pn=e=>Qn(e).slots[e.slot],wr=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),yi=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function Mi(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:a}=e;a.released.length||queueMicrotask(()=>Ri(a)),a.released.push(e)}}function Ei(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>Ri(t)),t.released.push(e)}function Ri(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function Br(e,t=e.props,n=e.store.get()){let r=Pn(e),a=wr(e,t),o=r.attrs?.(n,a),i=r.role,s=typeof i=="function"?i(n,a):i;Ot&&(e.slot,Qn(e).label,e.id,r.live?.read(n,a),void 0);let{name:u}=Qn(e),l={"data-slot":e.slot==="root"?u:`${u}-${e.slot}`,...i===void 0?void 0:{role:s},...o};return i!==void 0&&(l.role=s),mu(e,l)}var fu=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function ao(e,t){let n;for(let r in e)e[r]!==void 0&&fu.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}function ma(e,t=e.props,n=e.store.get()){return Pn(e).state?.(n,wr(e,t))??{}}function zr(e,t=e.props,n=e.store.get()){return Pn(e).present?.(n,wr(e,t))??!0}var oo=e=>Pn(e).direct?.names,so=(e,t=e.props)=>Pn(e).selects?.selection(e,t)??"";var hu={};function io(e,t,n=e.props){let r=Pn(e).selects,a=[Mi(e),r?r.subscribe(e,t,n):wi(e.store,hu,t)];return()=>a.forEach(o=>o())}function ga(e){let{on:t,press:n}=Pn(e),r={};for(let a in t){let o=t[a];r[a]=i=>{i.defaultPrevented||xu(i)||(Qn(e).sleeping?.wake(),o(i,yi(e)))}}return typeof n=="function"&&!r.click&&(r.click=a=>{a.defaultPrevented||(Qn(e).sleeping?.wake(),n(yi(e),a))}),r}function lo(e,t){e.props!==t&&(e.props=t,co(e))}function co(e){e.propsListeners?.forEach(t=>t())}var ki=new WeakMap;function pu(e){let t=Pn(e),n=ki.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),wr(e,e.props)),ki.set(t,n)),n}function Ti(e,t,n={by:"core"}){let r=e,{parts:a}=r.owner,o=`${e.slot}:${e.key}`;if(!e.el&&(a.get(o)??r)===r&&(a.delete(o),a.set(o,r)),Ot){Ci(e,e.el,t);let{focus:w}=Pn(e);typeof w=="function"&&w(e.store.get(),wr(e,e.props)),e.slot,Qn(e).label,e.id}let i={};e.el=t,r.binding=i;let s=[Mi(r)];pu(e)&&di(t.ownerDocument);for(let[w,b]of Object.entries(ga(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(w))&&s.push(hi(t,w,b));let u=Pn(e);u.live&&s.push(u.live.attach(e,t)),n.by==="framework"&&u.direct&&s.push(u.direct.attach(e,t));let l=u.asleep?.(t,e);l&&s.push(l);let f=()=>{let w=u.bind?.(t,e);w&&s.push(w)},{sleeping:h}=r.owner;return h&&u.bind?(h.binds.add(f),s.push(()=>h.binds.delete(f))):f(),u.attrs&&typeof MutationObserver<"u"&&s.push(bu(r,t)),()=>{s.forEach(w=>w()),r.binding===i&&(e.el=r.binding=void 0,r.own!==void 0&&ro(r))}}function Ci(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:a}=Qn(e);for(let o of r.values())if(o.el===t)return;`${e.slot}${e.key}`,e.id})}function ba(e,t){let n=e;if(n.ref)return n.ref;let r=null,a=()=>{};return n.ref=o=>{o!==r&&(Ot&&o&&Ci(e,r,o),a(),r=o,a=o?Ti(e,o,t):()=>{})}}var Si=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],Ai=e=>Pn(e).attrs?.(e.store.get(),wr(e,{...e.props,id:void 0})).id;function mu(e,t){let{owner:n}=e;if(!n.named?.size||!Si.some(o=>t[o]))return t;let r=gu(n,e.store);if(!r.size)return t;let a={...t};for(let o of Si){let i=a[o];i&&(a[o]=i.split(" ").map(s=>r.get(s)??s).join(" "))}return a}function gu(e,t){let n=pa(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let a of e.named){let o=Ai(a);o!==void 0&&o!==a.own&&r.set(o,a.own)}return e.aliases={version:n,map:r},r}function bu(e,t){(t.hasAttribute("id")||e.own!==void 0)&&ro(e);let n=new MutationObserver(()=>ro(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function ro(e){let{owner:t}=e;t.unread||(t.unread=new Set,li(()=>wu(t,e.store))),t.unread.add(e)}function wu(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let a of n)r=Li(a,a.el&&vu(a.el))||r;r&&xi(t)}var vu=e=>e.localName==="form"?e.getAttribute("id"):e.id;function uo(e,t){e.el||typeof t!="string"||!Pn(e).attrs||Li(e,t)&&(Qn(e).renamed=!0)}function Li(e,t){let n=Ai(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:a}=e;return e.own=r,a.named??=new Set,r===void 0?a.named.delete(e):a.named.add(e),a.aliases=void 0,n!==void 0}function xu(e){return(e.type==="keydown"||e.type==="keyup")&&pi(e)}var fo={},Dr=new Set,yu=new WeakMap;function Pi(e,t,n){let r,a,o=()=>{r?.(),r=void 0,a&&Dr.delete(a),a=void 0};da(()=>{if(fo.add)r=fo.add(e,t,n);else if(typeof document<"u"&&(Dr.add(a=new WeakRef(e)),yu.set(e,()=>r=fo.add?.(e,t,n)),Dr.size%1e3===0))for(let i of Dr)i.deref()||Dr.delete(i);return o})}function Ni(e){let t=e.slots(i=>i),n=e.name,r=e.label??n;Ot&&void 0;let a=i=>{let s=i,u=i.id,l=bi({...e.state(s),...e.sync?.(s)},e.live??[]),f=[],h=[],w={component:r,id:u},b=Ot?(e.controlled??["open","value","checked"]).filter(L=>L in l.get()):[];Ot&&void 0;let C=Object.create(Ot?Os(t,w):t),T=new Set;function _(L){T.has(L)||(T.add(L),Object.assign(C,L.slots),ee(),L.extend?.(ne))}let k={name:n,label:r,slots:C,parts:new Map,released:[]},{parts:m}=k;function v(L={}){return L.id??(L.value==null?"":String(L.value))}let g;function x(L,B={},H=!1){let z=v(B),ye=`${L}:${z}`,he=m.get(ye);if(!he)m.set(ye,he={slot:L,key:z,id:u,get api(){return ne},store:l,props:B,el:void 0,owner:k,leases:0}),H&&Ei(he);else if(H)return he;return he.props=B,co(he),he}function Y(L,B){if(B===void 0){for(let z of m.values())if(z.slot===L&&z.el?.isConnected)return z.el;return}let H=m.get(`${L}:${B}`)?.el;return H?.isConnected?H:void 0}let Q={id:u,label:r,store:l,options:()=>s,onOptions:L=>h.push(L),onDestroy:L=>f.push(L),parts:()=>m.values(),element:Y,props:(L,B="")=>{let H=g?.[L];return H&&v(H)===B?H:m.get(`${L}:${B}`)?.props}},ne;function se(){if(ne=e.api(Q),si(Q,ne),Ot)for(let L of e.agent?.actions??[])typeof ne[L]!="function"&&(`${L}`,void 0)}function ee(){let{sleeping:L}=k;if(L){k.sleeping=void 0,ni(q,se);for(let B of[...L.binds])B()}}e.asleep?.(s)?k.sleeping={wake:ee,binds:new Set}:se();let le=!1,j=!1,D=!1,te=(L,B)=>ii(l,L,e.sync?.(L),B),q={types:void 0,name:n,id:u,get:l.get,subscribe:l.subscribe,get api(){return ee(),ne},part:x,use:_,preview(L){let B=te({...L,id:u},l.get()),H=l.get();for(let z in B)if(!Bn(H[z],B[z]))return{...H,...B}},view(L,B,H){let z=g;g=H;try{return l.view(L,B)}finally{g=z}},setOptions(L){let B=Nr(l),H=L.id===u?L:{...L,id:u},z=Ot&&j?te(H,B):void 0;s=H,Ot&&void 0,k.sleeping&&!e.asleep(s)&&ee();let ye=te(s,B);if(Ot&&z){let O=Su(z,ye);O.length&&({...w},void 0)}let he;le=!0;try{for(let V of h)he=V(s,ye)??he;let O=Nr(l)===B?ye:te(s,Nr(l));O&&Zn(he,()=>l.set(O,!0))}finally{le=!1}},startState:L=>e.state({...L,id:u}),follow(L){j=!0;let B,H,z=(ye=Nr(l),he)=>{if(he)return te({...he,id:u},ye);if(D)return H;let O=L();return(B?.options!==O||B.state!==ye)&&(B={options:O,state:ye},H=te({...O,id:u},ye)),H};return l.follow(z),Ot&&l.subscribe((ye,he,O)=>{le&&!he&&!Gs()&&({...w,keys:[...O]},void 0)}),z},destroy(){D||(D=!0,ri(q),ei(()=>f.forEach(L=>L())),Ot&&({...w},void 0))}};return vi(q,l),Pi(q,m,e),Ot&&({...w},void 0),q},o=i=>ti(()=>a(i));return Object.defineProperty(o,"name",{value:n}),Object.assign(o,{options:e.options,slots:t})}function Su(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(o=>!Bn(n[o],r[o]))}var Fi=new WeakMap;function ho(e){let t=Fi.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,o.props??{}]))},Fi.set(e,t)}return t}var _r=e=>pa(e);function Eu(e,t,n,r,a){Ot&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${a})`)}function Bi(e,t,n,r){let a=r.source??ia(r.reason);Ot&&(e.label,e.id,r.reason,void 0),Eu(e,t,n,r.reason,a)}var go="pointer",po=!1,zi=!1;var bo=!1,Ir="mouse",mo=!1,Ru=()=>mo=!1,wa=null,Tu=()=>wa=null;function Ii(e){e.key!=="Enter"&&e.key!==" "||(wa=e.target,setTimeout(Tu))}function Cu(e){Ii(e),bo=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(go="keyboard")}function Di(e){if(go="pointer",bo=!1,!("pointerType"in e)){mo||(Ir="touch");return}mo=!0,setTimeout(Ru);let t=e.pointerType;Ir=$i(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function Oi(){po||typeof document>"u"||(po=!0,document.addEventListener("keydown",Cu,!0),document.addEventListener("keyup",Ii,!0),document.addEventListener("pointerdown",Di,!0),document.addEventListener("touchstart",Di,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(bo=!0)}))}function Gi(){po||zi||(zi=!0,queueMicrotask(Oi))}function $i(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function Au(e){return e.detail>0?Ir:!!wa&&wa.contains(e.target)?"keyboard":"virtual"}var _i=()=>go==="keyboard"?"keyboard":Ir;function Wi(e){if(Oi(),!e)return _i();if(!sa(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return Au(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?$i(e)?"virtual":t:"button"in e?Ir:_i()}var Lu=(e,t)=>ia(e,t&&(()=>Wi(t)));function Ui(){return Gi(),Lu}function Pu(e){let{store:t,options:n}=e,r=Ui(),a=(o,i,s)=>{Bn(t.get()[o],i)||(t.set({[o]:i}),Bi(e,o,i,{reason:"action",source:s}))};return qs(e,()=>t.get().pending),{internal:{press(o,i=s=>n().action?.(o,s)){let s=t.get();if(br(s)||s.pending)return o?.preventDefault();let u=r("action",o);a("error",void 0,u),Xs(i,u,{pending:l=>a("pending",l,u),done:()=>{},failed:l=>a("error",l,u)})}}}}var Fu=Pu,Nu=Ni({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>Fu(e),slots:e=>({root:e({...Vs(t=>t.element),focus:"tab-stop",state:t=>({disabled:br(t),pending:t.pending,error:t.error}),attrs:t=>({...Ks(t.element,{type:t.type,disabled:br(t),focusable:t.focusableWhenDisabled}),...t.pending&&!br(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":br(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>js(t,n),keyup:(t,{el:n})=>Zs(t,n)},bind(t,{store:n}){return n.set({element:ca(t)}),Is(t,n)}})})}),Hi=Nu;var st=Go(require("react"),1);var va=Go(require("react"),1);function Bu(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function vo(...e){let t={};for(let n of e)for(let r in n){let a=n[r];if(a===void 0)continue;let o=t[r];o===void 0?t[r]=a:r==="className"&&o?t.className=`${o} ${a}`:r==="style"&&o?t.style=zu(o,a):r==="ref"&&o?t.ref=qi(o,a):/^on[A-Z]/.test(r)&&typeof o=="function"&&typeof a=="function"?t[r]=(...i)=>{a(...i),Bu(i[0])||o(...i)}:t[r]=a}return t}function zu(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,a)=>typeof r=="function"?r(a):r;return r=>({...n(e,r),...n(t,r)})}var Xi=new WeakMap;function wo(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function qi(e,t){if(!e||!t)return e??t;let n=Xi.get(e);n||Xi.set(e,n=new WeakMap);let r=n.get(t);return r||(r=a=>{let o=[wo(e,a),wo(t,a)];return()=>o.forEach((i,s)=>typeof i=="function"?i():wo(s?t:e,null))},n.set(t,r)),r}function xo(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function xa(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let a=xo(n);return a?va.cloneElement(a,vo(t,a.props)):va.createElement(e,t)}var ji=require("react/jsx-runtime"),Zi=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),Ji={class:"className",for:"htmlFor",checked:"defaultChecked",...Zi("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},Du=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),ya=new Map;function _u(e){let t=ya.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let a=n.slice(0,r).trim();t[a.startsWith("--")?a:a.replace(/-(\w)/g,(o,i)=>i.toUpperCase())]=n.slice(r+1).trim()}return ya.size>=500&&ya.clear(),ya.set(e,t),t}var Qi=Object.assign(Zi("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),el={by:"framework",attaches:Object.keys(Qi)};function Iu(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[Ji[n]??n]=Du.has(n)?!0:n==="style"?_u(r):r)}return t}function tl(e,t){let n=`ui-sdk-${st.useId()}`,r=(C={})=>Za(()=>e({...t,...C,controller:void 0,id:n})),[a,o]=st.useState(()=>r());st.useLayoutEffect(()=>Lr(a),[a]);let i={...t,id:n},s=$u(t),u=a.get(),l=So(s,()=>a.preview(i)),f=l&&{options:i,outers:s,base:u,state:l,handed:!1,pending:new Set};st.useLayoutEffect(()=>{Ou(a,i,f,s)});let h=st.useRef({mounted:0,destroyed:!1});st.useEffect(()=>{let C=h.current;return C.mounted++,Or.delete(a),Vi?.unregister(C),C.destroyed&&(C.destroyed=!1,o(r(Hu(e,a,t)))),()=>{C.mounted--,queueMicrotask(()=>{if(C.mounted||C.destroyed)return;Fr(a);let T=()=>{C.destroyed=!0,a.destroy()};Eo.has(a)?Ro(a)?Uu(a,T):T():Vi?.register(C,a,C)})}},[a]),st.useEffect(()=>Ja());let w=st.useMemo(()=>({primitive:e,instance:a,get state(){return Mo(this)},get api(){return a.api}}),[a]);if(!f)return w;let b=Wu(w,{});return Gr.set(b,f),b}var Gr=new WeakMap,ka;function Ou(e,t,n,r){n&&(n.handed=!0);let a=ka;ka=n;try{So(r,()=>e.setOptions(t))}finally{ka=a}}var Gu=new WeakMap;function $u(e){let t;for(let n in e){let r=Gu.get(e[n]);r&&(t??=[]).push(r)}return t}function So(e,t){if(!e)return t();let n=t;for(let r of e){let a=n;n=()=>Sa(r,a)}return n()}function Wu(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>Mo(n),enumerable:!0}}),r=Gr.get(e);return r&&Gr.set(n,r),n}function Mo(e){let{instance:t}=e,n=t.get(),r=Gr.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=So(r.outers,()=>t.preview(r.options))),r.state??n)}function Sa(e,t,n){let r=Mo(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var Eo=new WeakMap,Ro=e=>!!Eo.get(e)?.isConnected,Vi=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),Or=new Map,yo;function Uu(e,t){Or.set(e,t),yo??=setInterval(()=>{for(let[n,r]of Or)Ro(n)||(Or.delete(n),r());Or.size||(clearInterval(yo),yo=void 0)},1e3)}function Hu(e,t,n){let r=ho(e).options,a=t.get(),o={};for(let i in a){let s=`default${i[0].toUpperCase()}${i.slice(1)}`;s in r&&n[i]===void 0&&(o[s]=a[i])}return o}var Ki=new WeakMap;function Xu(e){let t=Ki.get(e);if(t)return t;let n=ba(e,el),r=!1;return t=a=>{if(r=!a,a)return n(a);queueMicrotask(()=>{r&&n(null)})},Ki.set(e,t),t}function qu(e,t,n,r){uo(e,n.id);let a={};for(let[i,s]of Object.entries(ga(e))){let u=Qi[i];u&&(a[u]=l=>{s(l.nativeEvent),l.nativeEvent.defaultPrevented&&!l.isDefaultPrevented()&&l.preventDefault()})}let o=ao(Br(e,t,r),i=>n[Ji[i]??i]!=null);return vo(a,n,Iu(o),{id:n.id,ref:Xu(e)})}function Vu(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>e[a]===t[a]||n.includes(a))}var ko=new WeakMap;function Ku(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!Bn(e[n],t[n]))return!0;return!1}function Yu(e,t,n,r){let{instance:a}=e,[,o]=st.useReducer(b=>b+1,0),i=a.part(t,n,!0),s=Sa(e,b=>({handle:e,around:r,props:n,snapshot:ma(i,n,b),read:new Set,attrs:Br(i,n,b),present:zr(i,n,b),version:_r(a)}),r),u=new Proxy(s.snapshot,{get(b,C){return typeof C=="string"&&s.read.add(C),b[C]}}),l=st.useRef(s),f=Gr.get(e);f&&!f.handed&&f.pending.add(l);let h=st.useCallback((b,C=!1)=>{let T=l.current;Sa(T.handle,k=>{if(T.read.size){let v=ma(i,T.props,k);for(let g of T.read)if(!no(v[g],T.snapshot[g]))return T.snapshot=v,!0}let m=zr(i,T.props,k);return m!==T.present?!0:_r(a)===T.version&&!C?!1:(T.version=_r(a),m&&!Vu(Br(i,T.props,k),T.attrs,b?void 0:oo(i)))},T.around)&&o()},[a,i]);st.useLayoutEffect(()=>{let b=i.props!==n&&Ku(i.props,n);lo(i,n),f?.pending.delete(l),i.el&&!Ro(a)&&Eo.set(a,i.el),l.current=s,h(!0),b&&ko.get(a)?.forEach(C=>C())});let w=so(i,n);return st.useLayoutEffect(()=>{let b=()=>h(!0,!0),C=ko.get(a);C||ko.set(a,C=new Set),C.add(b);let T=io(i,()=>{ka?.pending.has(l)||h(!1)},l.current.props);return()=>{C.delete(b),T()}},[i,w,h]),u}var Yi=new WeakMap;function ju(e){let t=Yi.get(e);return t||Yi.set(e,t={context:st.createContext(null),provides:new Set,keyed:new Set}),t}function nl(e,t,n,r={},a="div"){let o=typeof e=="function"?e:e.primitive,{context:i,provides:s,keyed:u}=ju(o),l=st.useContext(i),f=typeof e=="function"?l?.handle:e;if(!f)throw new Error(`The ${o.name} ${t} part must be used inside its root.`);let{render:h,...w}=r,b=st.useMemo(()=>({handle:f,around:{}}),[f]),C=l?.handle===f?l:b,T=u.has(t)?{...n,value:n.id}:n,_=s.has(t)?{handle:f,around:{...C.around,[t]:T},shown:{...C.shown,[t]:n}}:C,k=Yu(f,t,n,_.shown),m=f.instance.part(t,n,!0);st.useLayoutEffect(()=>()=>ba(m,el)(null),[m]);let v=Sa(f,x=>{if(!zr(m,n,x))return;let Y=xo(h),Q=st.isValidElement(Y)?Y.props.id:void 0,ne=Q===void 0?w:{...w,id:Q};return qu(m,n,ne,x)},_.shown),g=v?xa(a,v,h,k):null;return _===l?g:(0,ji.jsx)(i.Provider,{value:_,children:g})}function rl({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a,onClick:o,render:i,...s}){let u=tl(Hi,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a}),l=f=>{u.api.internal.press(f.nativeEvent,h=>o?.(f,h)),f.nativeEvent.defaultPrevented&&!f.isDefaultPrevented()&&f.preventDefault()};return nl(u,"root",{},{...s,render:(f,h)=>xa("button",{...f,onClick:l},i,h)},"button")}var $r=require("react");var Wn=require("react/jsx-runtime"),Zu={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},Ju={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function tn({children:e,material:t="clear",size:n="md",icon:r,iconPosition:a="end",tint:o,pull:i=!0,asChild:s=!1,tempo:u,className:l="",type:f="button",...h}){let w=s?`${$r.Children.only(e).props.className??""} ${l}`:l,C=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(w)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Zu[n]} ${Ju[t]}`,T=_=>(0,Wn.jsxs)(Wn.Fragment,{children:[(0,Wn.jsx)(dr,{material:t,tint:o,pull:i}),r&&a==="start"&&(0,Wn.jsx)(Rr,{children:r}),(0,Wn.jsx)(Rr,{children:_}),r&&a==="end"&&(0,Wn.jsx)(Rr,{children:r})]});if(s){let _=$r.Children.only(e);return(0,$r.cloneElement)(_,{...h,"data-glass-host":"","data-glass-tempo":u,className:`${C} ${_.props.className??""} ${l}`},T(_.props.children))}return(0,Wn.jsx)(rl,{"data-glass-host":"","data-glass-tempo":u,type:f,className:`${C} ${l}`,...h,children:T(e)})}var ol=require("react");var Wr=require("react/jsx-runtime"),Qu={bendMode:"radial",borderColor:"#000000",borderAlpha:0,borderWidth:.95,outlineColor:"#000000",outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0},ed="0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)",al=.85,ar={tintColor:"#282828",tint:.62,borderColor:"#ffffff",borderAlpha:.45,outlineColor:"#000000",outlineAlpha:.17},td=3,nd={clear:"border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function sl({children:e,material:t="clear",tint:n,blur:r=td,live:a=!1,optics:o,className:i="",style:s,...u}){let l=/(^|\s)!?rounded-/.test(i)?"":"rounded-[28px]",f={"--glass-card-tint":`${Math.min(1,Math.max(0,n??al))*100}%`,"--glass-card-tint-dark":`${Math.min(1,Math.max(0,n??ar.tint))*100}%`,"--glass-card-blur":`${Math.max(0,r)}px`},h=(0,ol.useMemo)(()=>({...Qu,...o,dark:{tintColor:ar.tintColor,tint:n??ar.tint,borderColor:o?.borderColor??ar.borderColor,borderAlpha:o?.borderAlpha??ar.borderAlpha,outlineColor:o?.outlineColor??ar.outlineColor,outlineAlpha:o?.outlineAlpha??ar.outlineAlpha,...o?.dark}}),[o,n]);return(0,Wr.jsxs)("div",{"data-glass-host":"",className:`${l} ${nd[t]} ${i}`,style:{...f,...s},...u,children:[(0,Wr.jsx)(dr,{material:t,tint:n??al,blur:r,live:a,swell:!1,optics:h}),(0,Wr.jsx)("span",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 rounded-[inherit]",style:{zIndex:-2,boxShadow:ed}}),e]})}var un=require("react");var rt=require("react/jsx-runtime"),Lo=80,Ma={speed:.6,from:.5,window:80},Ea=Lo*1.35/120,il=.12,rd=.2,ad=.12,od={omega:17,zeta:.8},sd=.2,id=.74,ld=.043,cd=1.35,ud=.8,dd={omega:24,zeta:.32},fd=.78,To=16,hd=.75,pd=1.15,md=.2,gd=.6,bd="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",wd=.8,vd=6,Ra="inset(8px 0 round 999px)",xd=.9,yd=4200,Ur={seconds:2,spread:2,reach:75},kd=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*Ur.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},Sd=.6,Md={omega:18,zeta:1},Co={omega:40,zeta:1},Ed={omega:20,zeta:1},Rd={omega:30,zeta:1},ll=.25,cl=4,Td=.75,Cd=.09,ul=.12,Ad=29,Ld=18.7,Pd=.99,Fd={omega:13.4,zeta:1},Nd={omega:22,zeta:.75},Bd={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},Po={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},zd=[9.5,5.5,16,12,9.5,18.5],Dd=[4.5,12.75,10.5,18.75,19.5,5.25],Ao=e=>{let t=zd.map((n,r)=>+at(n,Dd[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},_d=()=>(0,rt.jsx)("svg",{...Po,strokeWidth:"2.5","data-glass-spin":"",children:(0,rt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function Fo({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:a,errorLabel:o,threshold:i=.9,resetAfter:s=0,hint:u=!0,shimmer:l=!0,icon:f,size:h="md",fillClassName:w="bg-[#3291FF] text-white",fill:b=!0,mirror:C=!1,disabled:T=!1,className:_=""}){let k=Bd[h],[m,v]=(0,un.useState)("idle"),[g,x]=(0,un.useState)(!1),[Y,Q]=(0,un.useState)(!1),ne=(0,un.useRef)(null),se=(0,un.useRef)(null),ee=(0,un.useRef)(null),le=(0,un.useRef)(!0),j=(0,un.useRef)(""),D=O=>{v("idle"),x(O),ee.current?.unlock()},te=async()=>{Q(!0),x(!1),v("pending");try{await t(),le.current&&v("success")}catch(O){le.current&&D(!0),n?.(O)}},q=g?o??e:e,L=l&&!g&&!T,B=(0,un.useRef)({run:te,threshold:i,hint:u,disabled:T,state:m,fill:b,mirror:C,shimmers:L});B.current={run:te,threshold:i,hint:u,disabled:T,state:m,fill:b,mirror:C,shimmers:L},(0,un.useEffect)(()=>(le.current=!0,()=>{le.current=!1}),[]),(0,un.useEffect)(()=>ee.current?.wake(),[m,L]),(0,un.useEffect)(()=>{if(m!=="success"||!s)return;let O=setTimeout(()=>D(!1),s);return()=>clearTimeout(O)},[m,s]),(0,un.useEffect)(()=>{let O=ne.current,V=se.current,P=V?.getContext("2d");if(!O||!V||!P)return;let U=K=>O.querySelector(`[data-glass-slide="${K}"]`),M=U("track"),ke=U("bed"),xe=U("label"),Re=U("fill"),je=U("copy"),Te=U("status"),ot=U("thumb"),vt=U("disc"),$=U("done"),Yt=U("mark"),pt=U("glyph"),Ht=U("spinner"),Ce=U("check");if(!M||!ke||!xe||!Re||!je||!Te||!ot||!vt||!$||!Yt||!Ht||!Ce)return;let De=Yt.querySelector('[data-glass-slide="ink"]'),Ge=Ce.querySelector("path"),Ue=Nn(),xt=window.matchMedia("(prefers-reduced-motion: reduce)"),$t=0,Ke=0,Fe=0,ut=0,Ye=1,it=[1,1,1],Ft=[.2,.57,1],Lt=[1,1,1],Me="none",lt=B.current.state!=="idle",yt=lt,fn=!1,Nt=0,vn=0,hn=-1,N=[],be=0,ie=0,Le=!1,Ae=!1,He="",ue={x:0,v:0},me={x:0,v:0},de=1,tt=1,kt=0,pn={x:0,v:0},jt=8,Se=8,Bt=!1,mt="",dt=!1,Pt=!1,St={x:0,v:0},zt={x:lt?1:0,v:0},nn={x:0,v:0},Zt={x:0,v:0},Wt={x:0,v:0},xn={x:0,v:0},Xt={x:0,v:0},En={x:0,v:0},qt=B.current.state==="success",Vt="",zn=!1,$e=!1,Mt=[],Un=()=>{let K=U("band"),I=K?.firstElementChild,ae=!!K&&!!I&&B.current.shimmers&&F.visible&&!zn&&!xt.matches;if(ae===$e||($e=ae,Mt.forEach(oe=>oe.cancel()),Mt=[],!ae||!K||!I))return;let we=`translateX(${Ur.reach}%)`,Ne=`translateX(${-Ur.reach}%)`,We={duration:Ur.seconds*1e3,iterations:1/0};Mt=[K.animate({transform:[Ne,we]},We),I.animate({transform:[we,Ne]},We)]},Rn=null,Hn=null,Dn="",_n=()=>void(Dn=""),Xn=(K,I)=>{let ae=$e?U("band"):null,we=ae?.firstElementChild;if(!ae||!we)return;let Ne=we.getBoundingClientRect(),We=ae.getBoundingClientRect(),oe=Math.ceil(Ne.width),Ze=Math.ceil(Ne.height),Ee=(Rn??=document.createElement("canvas")).getContext("2d"),ce=(Hn??=document.createElement("canvas")).getContext("2d");if(!Ee||!ce||!oe||!Ze)return;let Be=Math.min(2,window.devicePixelRatio||1);Rn.width=Math.ceil(oe*Be),Rn.height=Math.ceil(Ze*Be);let ge=getComputedStyle(we),Pe=`${oe}|${Ze}|${Be}|${we.textContent}|${ge.color}|${ge.font}|${ge.letterSpacing}|${ge.textTransform}|${ge.direction}|${document.documentElement.lang}`;Pe!==Dn&&(Dn=Pe,Hn.width=Rn.width,Hn.height=Rn.height,ce.setTransform(Be,0,0,Be,0,0),Cn(ce,we,{origin:Ne})),Ee.drawImage(Hn,0,0),Ee.setTransform(Be,0,0,Be,0,0);let qe=We.left+We.width/2-Ne.left,_e=Ur.spread*(we.textContent??"").length,Xe=Ee.createLinearGradient(qe-_e,0,qe+_e,0);if(Xe.addColorStop(0,"rgba(0,0,0,0)"),Xe.addColorStop(.5,"#000"),Xe.addColorStop(1,"rgba(0,0,0,0)"),Ee.globalCompositeOperation="destination-in",Ee.fillStyle=Xe,Ee.fillRect(0,0,oe,Ze),K.save(),mt!=="hidden"){let rn=Re.getBoundingClientRect().right-I.left;K.beginPath(),K.rect(rn,-1e4,2e4,2e4),K.clip()}K.globalAlpha=Number(xe.style.opacity||1),K.drawImage(Rn,Ne.left-I.left,Ne.top-I.top,oe,Ze),K.restore()},c=()=>{if($t=O.offsetWidth,Ke=O.offsetHeight,Fe=ot.offsetWidth,ut=(Ke-Fe)/2,Ye=Math.max(1,$t-Ke),jt=Math.max(0,-ke.offsetTop),Se=Math.max(0,ut-Re.offsetTop),O.style.setProperty("--glass-slide-ink",getComputedStyle(Re).color),je.style.width=`${$t-Ke}px`,yt&&Me==="none"&&(ue.x=me.x=Ye),Ue){let K=Ue.resolveColor(getComputedStyle(vt).backgroundColor);it=[K[0],K[1],K[2]];let I=Ue.resolveColor(getComputedStyle($).backgroundColor);Ft=[I[0],I[1],I[2]];let ae=Ue.resolveColor($n(O.parentElement));Lt=[ae[0],ae[1],ae[2]]}},d=()=>{let K=X(ue.x/Ye),I=X(zt.x),ae=I*Ye,we=Fe/2,Ne=Me==="drag"?0:Math.max(0,-ue.x),We=Math.min(md,pd*Ne/Fe),oe=Math.max(ue.x,-(ut+we*We));kt=oe;let Ze=Math.min(0,kt+we*We),Ee=Math.max(0,me.x-ae-Ze),ce=Math.max(0,kt-ae-Ze),Be=ce-Ee,ge=12*K,Pe=X(Math.abs(ue.v)/(22*Fe)),qe=Math.min(To,hd*Math.min(ut,Math.max(0,-oe))),_e=Math.min(To,fd*Math.max(0,oe-Ye));de=(1+rd*Pe)*(1-We)*(1+ul*Xt.x),tt=(1-ad*Pe)*(1+gd*We)*(1+ul*En.x),vt.style.scale=Math.abs(de-1)>.004||Math.abs(tt-1)>.004?`${de.toFixed(3)} ${tt.toFixed(3)}`:"";let Xe=String(+((1-.7*K)*(1-Sn(0,1/3,I))).toFixed(3)),rn=Math.max(0,pn.x)*ld*Ke*(1+ud*Pe),an=cd*Fe/2;ot.style.translate=`${kt.toFixed(2)}px`,M.style.left=`${(ae-qe).toFixed(2)}px`,M.style.right=`${(-_e).toFixed(2)}px`,Re.style.translate=`${(ae+Ze).toFixed(2)}px`,Re.style.width=`${(Math.max(Ee,ce)+Fe).toFixed(2)}px`;let mn=rn*wd;if(Be>.5||mn>.02){let nt=Ee+we,kn=ce+we,ft=On=>mn*Math.exp(-(((On-kn)/an)**2)),J=Math.max(1,Math.round((nt-we)/6)),ct="",Qe="";for(let On=0;On<=J;On++){let Kn=we+(nt-we)*On/J,xr=ft(Kn);ct+=`L${Kn.toFixed(1)} ${(Se-xr).toFixed(2)}`,Qe=`L${Kn.toFixed(1)} ${(Se+Fe+xr).toFixed(2)}${Qe}`}let Je=nt,wn="",_t="";if(Be>.5){let On=Math.min(sd*Be,id*we),Kn=(nt+Be/2).toFixed(1),xr=(Se+On).toFixed(2),_o=(Se+Fe-On).toFixed(2);wn=`C${Kn} ${xr} ${Kn} ${xr} ${kn.toFixed(1)} ${(Se-ft(kn)).toFixed(2)}`,_t=`C${Kn} ${_o} ${Kn} ${_o} ${nt.toFixed(1)} ${(Se+Fe+ft(nt)).toFixed(2)}`,Je=kn}let on=ft(we),sr=ft(Je),vr=On=>`A${we} ${(we+On).toFixed(2)} 0 0 1 `;Re.style.clipPath=`path('M${we} ${(Se-on).toFixed(2)}${ct}${wn}${vr(sr)}${Je.toFixed(1)} ${(Se+Fe+sr).toFixed(2)}${_t}${Qe}${vr(on)}${we} ${(Se-on).toFixed(2)}Z')`,Bt=!0}else Bt&&(Re.style.clipPath=Ra,Bt=!1);let Tn=Math.max(Ee,ce)-.5,In=B.current.fill?at(Ae?X(St.x):0,1,X(Tn/vd)):0,Ut=In<.01?"hidden":In>.99?"":String(+In.toFixed(3));Ut!==mt&&(mt=Ut,Re.style.visibility=Ut==="hidden"?"hidden":"",Re.style.opacity=Ut==="hidden"?"":Ut);let Ve=$t-ae+qe+_e;if(rn>.02&&Ve-Ke>1){let nt=Ke/2,kn=ut+kt+Fe/2-ae+qe,ft=on=>rn*Math.exp(-(((on-kn)/an)**2)),J=Math.max(2,Math.round((Ve-Ke)/6)),ct="",Qe="";for(let on=0;on<=J;on++){let sr=nt+(Ve-Ke)*on/J,vr=ft(sr);ct+=`L${sr.toFixed(1)} ${(jt-vr).toFixed(2)}`,Qe=`L${sr.toFixed(1)} ${(jt+Ke+vr).toFixed(2)}${Qe}`}let Je=ft(nt),wn=ft(Ve-nt),_t=on=>`A${nt} ${(nt+on).toFixed(2)} 0 0 1 `;ke.style.clipPath=`path('M${nt} ${(jt-Je).toFixed(2)}${ct}${_t(wn)}${(Ve-nt).toFixed(1)} ${(jt+Ke+wn).toFixed(2)}${Qe}${_t(Je)}${nt} ${(jt-Je).toFixed(2)}Z')`,Pt=!0}else Pt&&(ke.style.clipPath=Ra,Pt=!1);xe.style.translate=`${ge.toFixed(2)}px`,xe.style.opacity=Xe,zn=+Xe<.01,je.style.translate=`${(ge-ae-Ze).toFixed(2)}px`,je.style.opacity=Xe,Te.style.opacity=String(+Sn(.5,1,I).toFixed(3));let gn=+X(nn.x).toFixed(3),bn=+X(Zt.x).toFixed(3),yn=+X(Wt.x).toFixed(3),Jt=+X(xn.x).toFixed(3),Dt=`${gn} ${bn} ${yn} ${Jt} ${Ae}`;if(Dt!==Vt){if(Vt=Dt,$.style.opacity=Ae?"0":String(+Math.sqrt(bn).toFixed(3)),ke.style.opacity=bn>0?String(+(1-bn).toFixed(3)):"",vt.style.opacity=bn>0&&!Ae?String(+(1-bn).toFixed(3)):"",Yt.style.opacity=String(+((1-gn)*(1-Jt)).toFixed(3)),Ht.style.opacity=String(gn),Ce.style.opacity=String(+((1-gn)*Jt).toFixed(3)),De&&Ge){let nt=Ao(yn);De.setAttribute("d",nt),Ge.setAttribute("d",nt)}else if(pt){let nt=Jt>0&&Jt<1;pt.style.scale=nt?String(+at(1,ll,Jt).toFixed(3)):"",pt.style.filter=nt?`blur(${+(cl*Jt).toFixed(2)}px)`:"",Ce.style.scale=nt?String(+at(ll,1,Jt).toFixed(3)):"",Ce.style.filter=nt?`blur(${+(cl*(1-Jt)).toFixed(2)}px)`:""}}let Rt=String(Math.round(K*100));Rt!==He&&O.setAttribute("aria-valuenow",He=Rt)},R=()=>{Ae&&(Ae=!1,St.x=St.v=0,delete O.dataset.glassMoving,delete O.dataset.glassTraveling,F.dirty=!0)},S=()=>{Ae||!Ue||!F.visible||xt.matches||(c(),Ae=!0)},p=()=>{lt=!0,Me="none",O.style.cursor=""},E=(K,I)=>{let ae=lt?Ye:0;Me==="drag"?ae=Nt<0?ut*Nt/(Fe/2-Nt):Math.min(Nt,Ye):Me==="keys"?ae=ie*Ye:Me==="hold"&&(be=I?1:Math.min(1,be+K/xd),ae=be*Ye,be>=1&&p());let we=!1;if(I)ue.x=me.x=ae,ue.v=me.v=pn.x=pn.v=0,R();else{let _e=Me==="drag"||Me==="hold";Me!=="none"&&(dt=!1);let Xe=At(ue,ae,_e?Qt.drag:dt?Nd:Qt.slide,K);Xe||(dt=!1);let rn=Ae&&(_e||Math.abs(ue.x-ae)>Fe*.06),an=Ae&&At(St,rn?1:0,Qt.press,K);if(Ae){let In=lt&&Me==="none"&&!B.current.fill&&St.x>.5;!rn&&!In?delete O.dataset.glassTraveling:"glassMoving"in O.dataset&&(O.dataset.glassTraveling="")}let mn=At(me,ue.x,od,K),Tn=At(pn,_e?1:0,dd,K);we=Xe||an||mn||Tn}lt&&!yt&&!fn&&Math.abs(ue.x-Ye)<=Fe*.06&&(yt=!0,Le=!0,B.current.run());let Ne=yt?1:0,We=!1;I?(zt.x=Ne,zt.v=0):We=At(zt,Ne,Fd,K);let oe=!1;fn&&zt.x<=Cd&&(fn=lt=!1,oe=dt=!0);let Ze=B.current.state,Ee=Ze==="success"&&Me==="none"&&zt.x>Pd;Ee&&!qt&&!I&&(Xt.v+=Ad,En.v+=Ld,Ue?.light(F,{on:vt,press:!0,brief:!0})),qt=Ee;let ce=Ze==="pending"&&zt.x>Sd?1:0,Be=Ee||Ze!=="success"&&Zt.x>.5&&zt.x>Td?1:0,ge=Ee?1:0,Pe=!1;if(I)nn.x=ce,Zt.x=xn.x=Be,Wt.x=ge,Xt.x=En.x=0,nn.v=Zt.v=Wt.v=xn.v=Xt.v=En.v=0;else{let _e=At(nn,ce,ce?Md:Co,K),Xe=At(Zt,Be,Co,K),rn=At(Wt,ge,Ed,K),an=At(xn,Be,De?Co:Rd,K),mn=At(Xt,0,Qt.hoverX,K),Tn=At(En,0,Qt.hoverY,K);Pe=_e||Xe||rn||an||mn||Tn}d(),Un();let qe=$e&&Ae&&St.x>.05;return we||We||Pe||oe||qe||Me==="hold"&&!I},A=0,W=0,G=K=>{A=0;let I=W?Math.min((K-W)/1e3,1/30):1/60;W=K,E(I,xt.matches)?A=requestAnimationFrame(G):W=0},Z=()=>{Ue?Ue.wake():A||(A=requestAnimationFrame(G))},F={canvas:V,ctx:P,dirty:!1,visible:!1,step:E,lens:K=>{if(!Ae||!Ue)return null;K&&(c(),_n());let I=X(St.x,-.12,1.15),ae=X(St.x),we=1-ae,Ne=B.current.state!=="idle"?72:0,We=Math.round(Fe*.75+12)+To+Ne,oe=Math.round(Fe*.3+6)+Ne,Ze=Math.round(Fe*1.1+8)+Ne,Ee=O.getBoundingClientRect(),ce=ut+kt+Fe/2,Be=Ue;return{left:-We,top:-oe,width:$t+2*We,height:Ke+oe+Ze,unit:Fe/Lo,cx:We+ce,cy:oe+Ke/2,hx:Fe/2*(1+il*I)*de,hy:Fe/2*(1+il*I)*tt,radius:999,bodyX:0,bevel:at(Lo*.42,62*Ea,ae),shadow:.12*at(.55,1,ae),shadowSoftness:34*Ea*at(.6,1,ae),shadowOffset:22*Ea*at(.5,1,ae),strength:1,color:Vn(it,Ft,X(Zt.x)),surface:Lt,edgeClear:0,refraction:{paint:ge=>{ge.translate(We,oe),Cn(ge,O,{origin:Ee,skip:Pe=>Pe===V||Pe===ot||Pe.dataset.glassSlide==="band",onStale:()=>{F.dirty=!0,Be.wake()}}),Xn(ge,Ee)},refract:at(6,37,ae)*Ea*at(.06,1,ae),magnify:.12*ae,dispersion:.12*ae,blurCenter:at(.35,4,we),blurEdge:at(2.2,4,we),frost:we,part:!0},cursorLight:!0,pointerLight:!0,reflection:B.current.mirror?{height:Fe,paint:(ge,Pe)=>{cr(ge,document.body,{left:Ee.left-We,top:Ee.top-oe,width:$t+2*We,height:Ke+oe+Ze},Pe,{skip:qe=>qe===V||qe===ot||qe.hasAttribute("data-glass-skip"),onStale:()=>{F.dirty=!0,Be.wake()}})}}:void 0,screenX:Ee.left+ce,screenY:Ee.top+Ke/2}},drawn:()=>{!Ae||"glassMoving"in O.dataset||(O.dataset.glassMoving="",(Me!=="none"||St.x>.05)&&(O.dataset.glassTraveling=""))},lost:()=>{Ue=null,R(),Z()}},ve=()=>!lt&&!B.current.disabled&&B.current.state==="idle",pe=K=>K.clientX-O.getBoundingClientRect().left,re=K=>{if(Me!=="drag"||K.pointerId!==hn)return;Nt=pe(K)-vn;let I=K.timeStamp;for(N.push({x:Nt,t:I});N.length>2&&I-N[0].t>Ma.window;)N.shift();Nt>=Ye&&p(),Z()},Ie=K=>{if(Me!=="drag"||K.pointerId!==hn)return;hn=-1,O.style.cursor="";let I=X(Nt,0,Ye)/Ye,ae=N[0],we=ae&&K.timeStamp-ae.t>0&&K.timeStamp-ae.t<=Ma.window*2?(Nt-ae.x)/(K.timeStamp-ae.t):0;N=[],K.type==="pointerup"&&(I>=B.current.threshold||I>=Ma.from&&we>=Ma.speed)?p():Me="none",Z()},gt=K=>{if(K.button!==0||Me==="drag"||!ve())return;let I=pe(K),ae=ut+ue.x;if(!(I<ae-10||I>ae+Fe+10)){Le=!0,Me="drag",hn=K.pointerId,vn=I-ue.x,Nt=ue.x,N=[{x:ue.x,t:K.timeStamp}];try{O.setPointerCapture(K.pointerId)}catch{}O.style.cursor="grabbing",S(),Z()}},fe=K=>{if(!ve())return;let I=K.key,ae=I==="ArrowRight"||I==="ArrowUp"?.1:I==="ArrowLeft"||I==="ArrowDown"?-.1:I==="PageUp"?.25:I==="PageDown"?-.25:0,we=I===" "||I==="Enter";!ae&&!we&&I!=="Home"&&I!=="End"||(K.preventDefault(),!(Me==="drag"||we&&K.repeat)&&(Le=!0,we?(Me="hold",be=X(ue.x/Ye)):(ie=I==="Home"?0:I==="End"?1:X((Me==="keys"?ie:0)+ae),Me="keys",ie>=.999?p():ie<=.001&&(Me="none")),S(),Z()))},Tt=()=>{Me!=="hold"&&Me!=="keys"||(Me="none",Z())},Ct=K=>{Me==="hold"&&(K.key===" "||K.key==="Enter")&&Tt()};ee.current={unlock:()=>{lt&&(yt=!1,fn=!0,Me="none",Z())},wake:()=>{Un(),Z()}},O.addEventListener("pointerdown",gt),O.addEventListener("pointermove",re),O.addEventListener("pointerup",Ie),O.addEventListener("pointercancel",Ie),O.addEventListener("keydown",fe),O.addEventListener("keyup",Ct),O.addEventListener("blur",Tt);let bt=new IntersectionObserver(([K])=>{F.visible=K.isIntersecting,F.visible&&(S(),F.dirty=!0,Z()),Un()});bt.observe(O);let Et=new ResizeObserver(()=>{c(),d(),Ae&&(F.dirty=!0),Z()});Et.observe(O),document.fonts?.addEventListener("loadingdone",_n);let Oe=setInterval(()=>{Le||!B.current.hint||!ve()||Me!=="none"||!F.visible||xt.matches||document.hidden||(ue.v=8*Fe,Z())},yd);return c(),d(),Ue?.add(F),()=>{Ue?.remove(F),cancelAnimationFrame(A),clearInterval(Oe),Mt.forEach(K=>K.cancel()),P.clearRect(0,0,V.width,V.height),bt.disconnect(),Et.disconnect(),document.fonts?.removeEventListener("loadingdone",_n),O.removeEventListener("pointerdown",gt),O.removeEventListener("pointermove",re),O.removeEventListener("pointerup",Ie),O.removeEventListener("pointercancel",Ie),O.removeEventListener("keydown",fe),O.removeEventListener("keyup",Ct),O.removeEventListener("blur",Tt),O.style.cursor="",delete O.dataset.glassMoving,delete O.dataset.glassTraveling,O.style.removeProperty("--glass-slide-ink"),ee.current=null}},[]);let H=Y?{"data-glass-in":""}:{},z=m==="pending"?r??"":m==="success"?a??"":"";z&&(j.current=z);let ye="absolute flex items-center justify-center overflow-hidden px-2",he="absolute inset-0 flex items-center justify-center opacity-0";return(0,rt.jsxs)("div",{ref:ne,role:"slider",tabIndex:T?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":m==="idle"?0:100,"aria-valuetext":z||void 0,"aria-busy":m==="pending","aria-disabled":T||m!=="idle"||void 0,"data-glass-host":"","data-state":m,"data-disabled":T?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${k.host} ${_}`,children:[(0,rt.jsx)(Tr,{}),(0,rt.jsx)("canvas",{ref:se,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,rt.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,rt.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:Ra}}),(0,rt.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${w}`}),(0,rt.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,rt.jsx)("span",{...H,children:j.current},j.current)})]}),(0,rt.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${ye} inset-y-0 right-0 ${k.label} ${g?"text-red-600 dark:text-red-400":""}`,children:L?(0,rt.jsxs)("span",{className:"relative",children:[(0,rt.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:q}),(0,rt.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:kd(q.length),children:(0,rt.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:q})})]}):q}),(0,rt.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${k.fill} ${w}`,style:{clipPath:Ra},children:(0,rt.jsx)("span",{"data-glass-slide":"copy",className:`${ye} top-1 ${k.copy}`,children:q})}),(0,rt.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${b?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${k.thumb}`,children:[(0,rt.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,rt.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${C?bd:""}`,children:(0,rt.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:f??(0,rt.jsx)("svg",{...Po,strokeWidth:"2.25",children:(0,rt.jsx)("path",{"data-glass-slide":"ink",d:Ao(0)})})})}),(0,rt.jsx)("span",{"data-glass-slide":"spinner",className:he,children:(0,rt.jsx)(_d,{})}),(0,rt.jsx)("span",{"data-glass-slide":"check",className:`${he} text-[color:var(--glass-slide-ink)]`,children:(0,rt.jsx)("svg",{...Po,strokeWidth:f?2.5:2.25,children:(0,rt.jsx)("path",{d:Ao(1)})})})]}),(0,rt.jsx)("span",{role:"status",className:"sr-only",children:z||(g?o??"":"")})]})}var dl=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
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
`;var y=require("react/jsx-runtime"),dn="/plugins/dsh-muse-code",fl="conversation.input.left",Od="dsh-muse-code-toggle",hl="muse-code",wl="muse-code",pl="dsh-muse-code/panel.css",Gd=[5,10,25,50,100],ml=[{value:"none",short:"\u65E0"},{value:"minimal",short:"\u6781\u7B80"},{value:"low",short:"\u4F4E"},{value:"medium",short:"\u4E2D"},{value:"high",short:"\u9AD8"},{value:"xhigh",short:"\u8D85\u9AD8"},{value:"max",short:"\u6700\u5927"},{value:"ultra",short:"\u62C9\u6EE1"}],gl=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09",short:"\u6309\u9700\u5BA1\u6279"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE",short:"\u672A\u5339\u914D\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09",short:"\u5168\u90E8\u5141\u8BB8"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD",short:"\u672A\u5339\u914D\u62D2\u7EDD"}],$d=`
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
.mc-budget-fold {
	display: inline-flex; align-items: center; gap: 4px; flex: none; padding: 0;
	border: 0; background: transparent; color: var(--dsw-alias-label-tertiary, #999);
	font-size: 11px; cursor: pointer;
}
.mc-budget-fold:focus-visible { outline: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #4f7cff) 45%, transparent); outline-offset: 2px; border-radius: 4px; }
.mc-budget-fold .mc-fold-chevron { transition: transform 160ms ease; }
.mc-budget[data-open="false"] .mc-budget-fold .mc-fold-chevron { transform: rotate(-90deg); }
@media (prefers-reduced-motion: reduce) { .mc-fold-chevron, .mc-budget-fold .mc-fold-chevron { transition: none; } }
.mc-opt-row { display: flex; flex-wrap: wrap; gap: 8px; }
.mc-custom-row { display: flex; gap: 8px; align-items: center; }
.mc-custom-row .mc-input { flex: 1 1 auto; width: auto; }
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
`;function Wd(e,t,n){let r=(t===void 0||t===""?"text":t).split("."),a=e;for(let i=0;i<r.length-1;i+=1){let s=r[i],u=/^\d+$/.test(r[i+1]);(a[s]===void 0||a[s]===null||typeof a[s]!="object")&&(a[s]=u?[]:{}),a=a[s]}let o=r[r.length-1];if(/^\d+$/.test(o)){if(!Array.isArray(a))return;a[Number(o)]=String(a[Number(o)]??"")+n;return}a[o]=String(a[o]??"")+n}var Ud=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),Gt={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(this.source!==void 0)return;let e=new EventSource(dn+"/events");this.source=e,e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot},r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.item.itemId);r>=0?n[r]=e.item:n.push(e.item),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.itemId);if(r<0)return;let a={...n[r]};Wd(a,e.field,e.delta),n[r]=a,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function Mn(e,t){let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function or(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function Hd(e){switch(e){case"config":return"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function Xd(){return(0,y.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,y.jsx)("path",{d:"M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,y.jsx)("circle",{cx:13.1,cy:12.4,r:1.2,fill:"currentColor"})]})}function Ca(){let[e,t]=(0,ze.useState)(Gt.get());return(0,ze.useEffect)(()=>(t(Gt.get()),Gt.subscribe(t)),[]),e}function vl(e){let t=Ca(),[n,r]=(0,ze.useState)(!1),[a,o]=(0,ze.useState)(""),i=t.enabled===!0,s=t.approvals.length+t.questions.length,u=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,l=e?.sessionId;(0,ze.useEffect)(()=>{Gt.openPanel=()=>No(),Gt.closePanel=()=>bl(),t.enabled&&No()},[]);let f=(0,ze.useCallback)(()=>{if(n)return Promise.resolve();let w=!i;return r(!0),o(""),Mn(dn+"/enable",{enabled:w,sessionId:l}).then(b=>{let C=b?.snapshot;C!==void 0&&Gt.set({...Gt.get(),...C}),w?No():bl()}).catch(b=>o(b instanceof Error?b.message:String(b))).finally(()=>r(!1))},[n,i,l]),h=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":a!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${a}`:u?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":i?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,y.jsx)("span",{className:"dsw-mc-toggle-wrap",children:(0,y.jsxs)(tn,{size:"sm","aria-pressed":i,title:h,disabled:n,icon:n?(0,y.jsx)("span",{className:"dsw-mc-spinner"}):(0,y.jsx)(Xd,{}),iconPosition:"start",...u?{material:"tinted",className:"bg-rose-600 text-white"}:i?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>f(),children:["Muse",s>0?(0,y.jsx)("span",{className:"dsw-mc-badge",children:String(s)}):null]})})}function qd(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function Vd({item:e}){if(Ud.has(e.kind))return null;if(e.kind==="userMessage")return(0,y.jsx)("div",{className:"mc-item mc-user",children:(0,y.jsx)("div",{className:"mc-bubble",children:String(e.text??"")})});if(e.kind==="agentMessage")return(0,y.jsxs)("div",{className:"mc-item",children:[(0,y.jsx)("div",{className:"mc-who",children:e.status==="inProgress"?"Muse \xB7 \u751F\u6210\u4E2D":"Muse"}),(0,y.jsx)("div",{className:"mc-bubble",children:String(e.text??"")})]});if(e.kind==="reasoning"){let n=String(e.text??"")||(Array.isArray(e.summary)?e.summary.join(`
`):"");return n===""?null:(0,y.jsxs)("details",{className:"mc-reasoning",children:[(0,y.jsx)("summary",{children:"\u601D\u8003\u8FC7\u7A0B"}),(0,y.jsx)("div",{className:"mc-bubble",children:n})]})}if(e.kind==="toolCall"){let n=String(e.visibleOutput??"");return(0,y.jsxs)("details",{className:"mc-tool",children:[(0,y.jsxs)("summary",{children:[`${String(e.displayLabel??e.tool??"tool")} \xB7 ${String(e.status==="inProgress"?"\u8FD0\u884C\u4E2D":e.status??"")}`,e.statusLine===void 0?"":` \u2014 ${String(e.statusLine)}`]}),n===""?null:(0,y.jsx)("pre",{children:n})]})}if(e.kind==="userShell")return(0,y.jsxs)("div",{className:"mc-tool",children:[(0,y.jsx)("div",{children:`$ ${String(e.commandText??"")}`}),e.exitCode===void 0?null:(0,y.jsx)("div",{className:"mc-who",children:`exit ${String(e.exitCode)}`}),e.visibleOutput===void 0?null:(0,y.jsx)("pre",{children:String(e.visibleOutput)})]});if(e.kind==="compaction")return(0,y.jsx)("div",{className:"mc-who",children:"\u2014 \u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 \u2014"});let t=String(e.fallbackText??e.text??"");return t===""?null:(0,y.jsxs)("div",{className:"mc-item",children:[(0,y.jsx)("div",{className:"mc-who",children:String(e.kind)}),(0,y.jsx)("div",{className:"mc-bubble",children:t})]})}function xl({approval:e}){let[t,n]=(0,ze.useState)(""),[r,a]=(0,ze.useState)(""),[o,i]=(0,ze.useState)(""),s=Array.isArray(e.choices)?e.choices:[],u=s.some(f=>f.acceptsFeedback===!0),l=f=>(n(f.choiceId),a(""),Mn(dn+"/approval",{approvalId:e.approvalId,choiceId:f.choiceId,requirementId:e.requirementId,feedback:f.acceptsFeedback===!0&&o!==""?o:void 0}).catch(h=>a(h instanceof Error?h.message:String(h))).finally(()=>n("")));return(0,y.jsxs)("div",{className:"mc-card",children:[(0,y.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,y.jsx)("div",{className:"mc-card-body",children:qd(e.subject)}),u?(0,y.jsx)("input",{className:"mc-input",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:o,onChange:f=>i(f.target.value)}):null,(0,y.jsx)("div",{className:"mc-card-actions",children:s.map(f=>{let h=String(f.decision??"").startsWith("denied");return(0,y.jsx)(tn,{size:"sm",material:"tinted",className:h?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>l(f),children:t===f.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(f.label??f.decision)},f.choiceId)})}),r===""?null:(0,y.jsx)("div",{className:"mc-error",children:r})]})}function yl({question:e}){let[t,n]=(0,ze.useState)(!1),[r,a]=(0,ze.useState)(""),[o,i]=(0,ze.useState)({}),s=Array.isArray(e.questions)?e.questions:[],u=(k,m)=>i(v=>({...v,[k]:m})),l=k=>k?.selection?.mode==="multiple"&&(k.options??[]).length>0,f=k=>{let m=k?.selection?.minSelections;return typeof m=="number"&&m>=0?m:1},h=k=>{let m=k?.selection?.maxSelections;return typeof m=="number"&&m>0?m:void 0},w=k=>{let m=o[k.id];return m===void 0?!1:m.kind==="multiple"?m.labels.length>=f(k):m.kind==="text"?m.value.trim()!=="":typeof m.label=="string"&&m.label!==""},b=s.length>0&&s.every(w),C=(k,m)=>{if(t)return;if(!l(k)){u(k.id,{kind:"single",label:m.label});return}let v=o[k.id]?.kind==="multiple"?o[k.id].labels:[],g=v.includes(m.label),x=g?v.filter(Q=>Q!==m.label):[...v,m.label],Y=h(k);!g&&Y!==void 0&&x.length>Y||u(k.id,{kind:"multiple",labels:x})},T=(k,m)=>{let v=o[k.id];return v===void 0?!1:v.kind==="multiple"?v.labels.includes(m.label):v.kind==="single"&&v.label===m.label},_=()=>{if(t||!b)return Promise.resolve();let k=s.map(m=>{let v=o[m.id];return v.kind==="multiple"?{questionId:m.id,selectedLabels:v.labels}:v.kind==="text"?{questionId:m.id,freeText:v.value.trim()}:{questionId:m.id,selectedLabel:v.label}});return n(!0),a(""),Mn(dn+"/answer",{userInputId:e.userInputId,answers:k}).catch(m=>{throw a(m instanceof Error?m.message:String(m)),m}).finally(()=>n(!1))};return(0,y.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,y.jsx)("div",{className:"mc-card-title",children:s.length>1?`Muse \u5728\u95EE\u4F60\uFF08${s.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),s.map(k=>{let m=l(k),v=h(k),g=(k.options??[]).length===0?"":m?`\u53EF\u591A\u9009${v===void 0?"":`\uFF08\u6700\u591A ${v} \u9879\uFF09`}`:"\u5355\u9009";return(0,y.jsxs)("div",{className:"mc-card",children:[(0,y.jsx)("div",{className:"mc-card-body",children:`${k.header??""} ${k.question??""}`.trim()}),g===""?null:(0,y.jsx)("div",{className:"mc-who",children:g}),(k.options??[]).length>0?(0,y.jsx)("div",{className:"mc-card-actions",children:(k.options??[]).map(x=>(0,y.jsx)(tn,{size:"sm","aria-pressed":T(k,x),...T(k,x)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>C(k,x),children:String(x.label)},x.label))}):(0,y.jsx)("input",{className:"mc-input",placeholder:"\u8F93\u5165\u56DE\u7B54",value:o[k.id]?.kind==="text"?o[k.id].value:"",onChange:x=>u(k.id,{kind:"text",value:x.target.value}),onKeyDown:x=>{x.key==="Enter"&&(x.preventDefault(),_())}})]},k.id)}),(0,y.jsxs)("div",{className:"mc-card-actions",children:[(0,y.jsx)(Va,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!b,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>_(),onActionError:k=>a(k instanceof Error?k.message:String(k)),children:"\u63D0\u4EA4\u56DE\u7B54"}),b||s.length===0?null:(0,y.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,y.jsx)("div",{className:"mc-error",children:r})]})}function Bo({budget:e}){let[t,n]=(0,ze.useState)(!1),[r,a]=(0,ze.useState)(!1),[o,i]=(0,ze.useState)(""),[s,u]=(0,ze.useState)(""),[l,f]=(0,ze.useState)(""),h=Number(e?.capUsd??0);if((0,ze.useEffect)(()=>{i(String(h))},[h]),e==null)return null;let w=e.locked===!0,b=Number(e.capUsd??0),C=Number(e.spentUsd??0),T=Number(e.remainingUsd??0),_=Number(e.reservedUsd??0),k=b>0?Math.max(0,Math.min(1,C/b)):0,m=w?"danger":e.status==="near"?"warn":"ok",v=t||w,g=r||w,x=async(ee,le)=>{if(s!=="")return{ok:!0,skipped:!0};u(ee),f("");try{let j=await Mn(dn+"/budget",le);return j?.budget!==void 0&&Gt.patch({budget:j.budget}),{ok:!0}}catch(j){return f(j instanceof Error?j.message:String(j)),{ok:!1,error:j}}finally{u("")}},Y=ee=>x("set-cap",{action:"set-cap",capUsd:ee}),Q=()=>{let ee=Number(o);return!Number.isFinite(ee)||ee<=0||ee>1e5?(f("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):Y(ee)},ne=Math.max(100,Math.ceil(b)||100),se=Math.max(1,Math.min(ne,Math.round(Number(o)||b||10)));return(0,y.jsxs)("div",{className:"mc-budget","data-tone":m,"data-open":g,children:[(0,y.jsx)("div",{className:"mc-budget-backdrop","data-tone":m,"aria-hidden":!0}),(0,y.jsxs)(sl,{className:"mc-budget-card",children:[(0,y.jsxs)("div",{className:"mc-budget-head",children:[(0,y.jsx)("span",{className:"mc-budget-title",children:`\u82B1\u8D39 ${or(C)} / ${or(b)}`}),(0,y.jsx)("span",{className:"mc-budget-remain",children:`\u5269\u4F59 ${or(T)}`}),w?null:(0,y.jsxs)("button",{type:"button",className:"mc-budget-fold","data-fold":"\u82B1\u8D39","aria-expanded":g,"aria-controls":"mc-fold-budget","aria-label":g?"\u6536\u8D77\u82B1\u8D39\u9762\u677F":"\u5C55\u5F00\u82B1\u8D39\u9762\u677F",onClick:()=>a(!r),children:[(0,y.jsx)("span",{className:"mc-fold-chevron","aria-hidden":!0,children:"\u25BE"}),g?"\u6536\u8D77":"\u5C55\u5F00"]})]}),(0,y.jsx)("div",{className:"mc-budget-track",children:(0,y.jsx)("div",{className:"mc-budget-fill",style:{width:`${Math.round(k*1e4)/100}%`}})}),g?(0,y.jsxs)("div",{id:"mc-fold-budget",className:"mc-fold-body",children:[(0,y.jsx)("div",{className:"mc-budget-sub",children:`\u5B89\u5168\u9884\u7559 ${or(_)}\uFF08\u4E0B\u4E00\u6B21\u8C03\u7528\u6700\u574F\u6210\u672C\uFF09\xB7 \u5171 ${e.calls??0} \u6B21\u8C03\u7528 \xB7 \u4E0A\u9650\u6765\u6E90\uFF1A${Hd(e.capSource)}`}),w?(0,y.jsx)("div",{className:"mc-warn-body",children:`${String(e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650").replace(/。+$/,"")}\u3002\u8FBE\u5230\u4E0A\u9650\u540E Muse Code \u5DF2\u5F3A\u5236\u505C\u6B62\uFF0C\u7EDD\u4E0D\u518D\u53D1\u8D77\u6A21\u578B\u8C03\u7528\u3002\u628A\u4E0A\u9650\u63D0\u9AD8\u5230\u300C\u5DF2\u82B1\u8D39 + \u5B89\u5168\u9884\u7559\u300D\u4EE5\u4E0A\u5373\u53EF\u89E3\u9501\uFF0C\u6216\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002`}):null,v?(0,y.jsxs)(y.Fragment,{children:[e.capSource==="config"?(0,y.jsx)("div",{className:"mc-hint",children:"\u4E0A\u9650\u7531\u63D2\u4EF6\u914D\u7F6E capUsd \u56FA\u5B9A\uFF1A\u8FD9\u91CC\u8C03\u6574\u4F1A\u5728\u91CD\u542F\u540E\u88AB\u914D\u7F6E\u8986\u76D6\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\uFF08\u5220\u6389\u8BE5\u884C\u5373\u6062\u590D\u9762\u677F\u8C03\u6574\uFF09\u3002"}):null,(0,y.jsxs)("div",{className:"mc-presets",children:[(0,y.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),Gd.map(ee=>(0,y.jsx)(tn,{size:"sm","aria-pressed":b===ee,...b===ee?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:s!=="",onClick:()=>Y(ee),children:`$${ee}`},ee))]}),(0,y.jsx)("div",{className:"mc-hint",children:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09"}),(0,y.jsxs)("div",{className:"mc-cap-row",children:[(0,y.jsx)("input",{type:"range",className:"mc-range","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09\u6ED1\u6746",min:1,max:ne,step:1,value:se,disabled:s!=="",onChange:ee=>i(ee.target.value)}),(0,y.jsx)("div",{className:"mc-cap-input",children:(0,y.jsx)("input",{className:"mc-input",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:o,disabled:s!=="",onChange:ee=>i(ee.target.value)})})]}),(0,y.jsxs)("div",{className:"mc-budget-actions",children:[(0,y.jsx)(tn,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:s!=="",onClick:()=>Q(),children:s==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,y.jsx)(Fo,{size:"sm",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>x("reset",{action:"reset",confirm:!0}).then(ee=>{if(!ee.ok)throw ee.error}),onConfirmError:ee=>f(ee instanceof Error?ee.message:String(ee)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,y.jsxs)("div",{className:"mc-budget-hint",children:[(0,y.jsx)("span",{children:`\u4E0A\u9650 ${or(b)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,y.jsx)(tn,{size:"sm",disabled:s!=="",onClick:()=>n(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),(0,y.jsx)("div",{className:"mc-hint",children:"\u8FD9\u662F\u786C\u6027\u4E0A\u9650\uFF1A\u8FBE\u5230\u540E\u81EA\u52A8\u5F3A\u5236\u505C\u6B62 Muse Code\uFF0C\u4E0D\u4F1A\u518D\u6709\u65B0\u7684\u6A21\u578B\u8C03\u7528\u3002\u5B83\u7BA1\u4E0D\u5230\u4F60\u624B\u52A8\u5728\u7EC8\u7AEF\u91CC\u8FD0\u884C\u7684 muse\u3002"})]}):null,l===""?null:(0,y.jsx)("div",{className:"mc-error",children:l})]})]})}function Kd({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,y.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,y.jsx)("div",{className:"mc-error",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,y.jsxs)("div",{className:"mc-warn-body",children:[(0,y.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,y.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,y.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,y.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}function kl(){let e=Ca(),[t,n]=(0,ze.useState)(!1),[r,a]=(0,ze.useState)(""),[o,i]=(0,ze.useState)(null),s=e.host,u=async b=>{n(!0),a("");try{return await Mn(dn+"/options",{disableSandbox:b}),{ok:!0}}catch(C){return a(C instanceof Error?C.message:String(C)),{ok:!1,error:C}}finally{n(!1)}},l=()=>{o!==null&&o.phase==="running"||(i({phase:"running"}),Mn(dn+"/sandbox-check",{}).then(b=>i({phase:"done",stdout:String(b?.stdout??""),stderr:String(b?.stderr??""),exitCode:typeof b?.exitCode=="number"?b.exitCode:null,durationMs:typeof b?.durationMs=="number"?b.durationMs:void 0,passed:b?.passed===!0})).catch(b=>i({phase:"error",message:b instanceof Error?b.message:String(b)})))};if(s==null)return null;if(e.disableSandbox===!0)return(0,y.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,y.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,y.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,y.jsx)("div",{className:"mc-warn-actions",children:(0,y.jsx)(tn,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>u(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,y.jsx)("div",{className:"mc-error",children:r})]});if(s.sandbox==="available")return null;let f=s.sandboxReason===null||s.sandboxReason===void 0?"":` (${s.sandboxReason})`,h=o!==null&&o.phase==="running",w=String(s.platformFamily??"").includes("win");return(0,y.jsxs)("div",{className:"mc-warn",children:[(0,y.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,y.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(s.sandbox??"unavailable")}${f}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),(0,y.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,y.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",w?(0,y.jsxs)(y.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,y.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,y.jsx)(y.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,y.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,y.jsx)(Kd,{probe:o}),(0,y.jsx)("div",{className:"mc-warn-actions",children:(0,y.jsx)(tn,{size:"sm",disabled:h,onClick:()=>l(),children:h?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,y.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,y.jsx)(Fo,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>u(!0).then(b=>{if(!b.ok)throw b.error}),onConfirmError:b=>a(b instanceof Error?b.message:String(b)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,y.jsx)("div",{className:"mc-error",children:r})]})}function Ta({id:e,title:t,summary:n,open:r,onToggle:a,children:o}){return(0,y.jsxs)("div",{className:"mc-fold","data-open":r,children:[(0,y.jsxs)("button",{type:"button",className:"mc-fold-head","data-fold":t,"aria-expanded":r,"aria-controls":e,onClick:a,children:[(0,y.jsx)("span",{className:"mc-fold-chevron","aria-hidden":!0,children:"\u25BE"}),(0,y.jsx)("span",{className:"mc-fold-title",children:t}),n===""||n===null||n===void 0?null:(0,y.jsx)("span",{className:"mc-fold-summary",children:n}),(0,y.jsx)("span",{className:"mc-fold-action",children:r?"\u6536\u8D77":"\u5C55\u5F00"})]}),r?(0,y.jsx)("div",{className:"mc-fold-body",id:e,children:o}):null]})}function zo(){let e=Ca(),[t,n]=(0,ze.useState)(""),[r,a]=(0,ze.useState)(""),[o,i]=(0,ze.useState)(null),[s,u]=(0,ze.useState)(""),[l,f]=(0,ze.useState)(!1),[h,w]=(0,ze.useState)(!1),[b,C]=(0,ze.useState)(!1),[T,_]=(0,ze.useState)(!1),[k,m]=(0,ze.useState)(!1);(0,ze.useEffect)(()=>{let P=!0;return fetch(dn+"/auth",{credentials:"same-origin",cache:"no-store"}).then(U=>U.json()).then(U=>{P&&U?.ok===!0&&i({envKeyPresent:U.status?.envKeyPresent===!0,stored:U.status?.stored===!0})}).catch(()=>{}),()=>{P=!1}},[]);let v=e.budget,g=Array.isArray(v?.models)?v.models:[],x=e.session?.modelId??null,Y=e.modelIdPref??null,Q=e.session?.approvalMode,ne=e.status==="running",se=e.session?.workspaceRoot??e.workspacePref??null,ee=Q!=null;if(g.length===0&&!ee)return null;let le=x??Y??g.find(P=>P.isDefault)?.modelId??g[0]?.modelId??"",j=g.map(P=>({value:P.modelId,label:String(P.modelId)}));le!==""&&!j.some(P=>P.value===le)&&j.push({value:le,label:`${le}\uFF08\u5F53\u524D\uFF09`});let D=g.find(P=>P.modelId===le),te=P=>{P===""||P===le||(n(""),Mn(dn+"/model",{modelId:P}).then(U=>{U?.snapshot!==void 0&&Gt.set({...Gt.get(),...U.snapshot})}).catch(U=>n(U instanceof Error?U.message:String(U))))},q=()=>{let P=r.trim();P!==""&&(a(""),te(P))},L=P=>{P!==Q&&(n(""),Mn(dn+"/mode",{mode:P}).catch(U=>n(U instanceof Error?U.message:String(U))))},B=e.effort??e.session?.reasoningEffort??e.effortPref??"",H=P=>{P!==B&&(n(""),Mn(dn+"/effort",{effort:P}).then(U=>{U?.snapshot!==void 0&&Gt.set({...Gt.get(),...U.snapshot})}).catch(U=>n(U instanceof Error?U.message:String(U))))},z=()=>{let P=s.trim();P===""||l||(f(!0),n(""),Mn(dn+"/auth",{action:"set",apiKey:P}).then(U=>{u(""),U?.status!==void 0&&i({envKeyPresent:U.status.envKeyPresent===!0,stored:U.status.stored===!0})}).catch(U=>n(U instanceof Error?U.message:String(U))).finally(()=>f(!1)))},ye=()=>{l||(f(!0),n(""),Mn(dn+"/auth",{action:"clear"}).then(P=>{P?.status!==void 0&&i({envKeyPresent:P.status.envKeyPresent===!0,stored:P.status.stored===!0})}).catch(P=>n(P instanceof Error?P.message:String(P))).finally(()=>f(!1)))},he=gl.find(P=>P.value===Q)?.short??"",O=ml.find(P=>P.value===B)?.short??B,V=o===null?"\u72B6\u6001\u672A\u77E5\u2026":o.envKeyPresent?"\u73AF\u5883\u53D8\u91CF\u5DF2\u8BBE\u7F6E":o.stored?"\u5DF2\u4FDD\u5B58":"\u672A\u4FDD\u5B58";return(0,y.jsxs)("div",{className:"mc-mode",children:[(0,y.jsx)("div",{className:"mc-mode-backdrop","aria-hidden":!0}),(0,y.jsxs)("div",{className:"mc-mode-inner",children:[g.length===0?null:(0,y.jsxs)(Ta,{id:"mc-fold-model",title:"\u6A21\u578B",summary:le,open:h,onToggle:()=>w(!h),children:[(0,y.jsx)("div",{className:"mc-opt-row",children:j.map(P=>{let U=g.find(ke=>ke.modelId===P.value),M=P.value===le;return(0,y.jsx)(tn,{size:"sm","aria-pressed":M,title:U===void 0?P.label:`${P.label} \xB7 \u6700\u574F\u5355\u6B21\u9884\u7559 ${or(U.worstUsd)}${U.priced===!1?" \xB7 \u65E0\u76EE\u5F55\u4EF7\u683C\uFF08\u6309\u6700\u8D35\u9884\u7559\uFF09":""}`,...M?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:ne,onClick:()=>te(P.value),children:P.label},P.value)})}),(0,y.jsxs)("div",{className:"mc-custom-row",children:[(0,y.jsx)("input",{className:"mc-input",placeholder:"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D\uFF0C\u5982 muse-ember-1.1","aria-label":"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D",value:r,disabled:ne,onChange:P=>a(P.target.value),onKeyDown:P=>{P.key==="Enter"&&(P.preventDefault(),q())}}),(0,y.jsx)(tn,{size:"sm",disabled:ne||r.trim()==="",onClick:()=>q(),children:"\u4F7F\u7528\u81EA\u5B9A\u4E49"})]}),(0,y.jsx)("div",{className:"mc-mode-hint",children:"\u5207\u6362\u6A21\u578B\u4F1A\u91CD\u542F Muse \u4F1A\u8BDD\uFF08\u9762\u677F\u5386\u53F2\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8D26\u672C\u4FDD\u7559\uFF09\uFF1B\u76EE\u5F55\u91CC\u6CA1\u6709\u7684\u6A21\u578B\u6309\u6700\u8D35\u4EF7\u683C\u9884\u7559\u989D\u5EA6\u3002"})]}),ee?(0,y.jsx)(Ta,{id:"mc-fold-mode",title:"\u5BA1\u6279\u6A21\u5F0F",summary:he,open:b,onToggle:()=>C(!b),children:(0,y.jsx)("div",{className:"mc-opt-row",children:gl.map(P=>{let U=P.value===Q;return(0,y.jsx)(tn,{size:"sm","aria-pressed":U,title:P.label,...U?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>L(P.value),children:P.short},P.value)})})}):null,(0,y.jsx)(Ta,{id:"mc-fold-effort",title:"\u63A8\u7406\u6863\u4F4D",summary:O,open:T,onToggle:()=>_(!T),children:(0,y.jsx)("div",{className:"mc-opt-row",children:ml.map(P=>{let U=P.value===B;return(0,y.jsx)(tn,{size:"sm","aria-pressed":U,title:P.value,...U?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>H(P.value),children:P.short},P.value)})})}),(0,y.jsxs)(Ta,{id:"mc-fold-key",title:"Meta API \u5BC6\u94A5",summary:V,open:k,onToggle:()=>m(!k),children:[(0,y.jsx)("div",{className:"mc-mode-hint",children:o===null?"\u5BC6\u94A5\u72B6\u6001\u672A\u77E5\u2026":o.envKeyPresent?"\u73AF\u5883\u53D8\u91CF META_API_KEY \u5DF2\u8BBE\u7F6E\uFF08\u4F18\u5148\u4E8E\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF09\u3002":o.stored?"\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF08muse auth\uFF09\u3002":"\u672A\u4FDD\u5B58\u5BC6\u94A5 \u2014 \u5F53\u524D\u4F7F\u7528\u8D26\u53F7\u767B\u5F55\uFF1B\u4E5F\u53EF\u4EE5\u5728\u8FD9\u91CC\u7C98\u8D34 API \u5BC6\u94A5\u3002"}),(0,y.jsxs)("div",{className:"mc-custom-row",children:[(0,y.jsx)("input",{className:"mc-input",type:"password",placeholder:"\u7C98\u8D34 Meta API \u5BC6\u94A5","aria-label":"Meta API \u5BC6\u94A5",autoComplete:"off",value:s,disabled:l,onChange:P=>u(P.target.value),onKeyDown:P=>{P.key==="Enter"&&(P.preventDefault(),z())}}),(0,y.jsx)(tn,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:l||s.trim()==="",onClick:()=>z(),children:l?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BC6\u94A5"}),o!==null&&o.stored===!0?(0,y.jsx)(tn,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:l,onClick:()=>ye(),children:"\u6E05\u9664"}):null]}),(0,y.jsx)("div",{className:"mc-mode-hint",children:"\u5BC6\u94A5\u53EA\u7ECF\u672C\u673A\u56DE\u73AF\u901A\u8FC7 stdin \u4EA4\u7ED9 muse auth\uFF0C\u4E0D\u8D70\u547D\u4EE4\u884C\uFF1B\u4FDD\u5B58\u540E\u5BF9\u4E4B\u540E\u542F\u52A8\u7684\u4F1A\u8BDD\u751F\u6548\u3002"})]}),(0,y.jsxs)("div",{className:"mc-mode-hint",children:[se===null?null:`\u5DE5\u4F5C\u533A\uFF1A${se}`,D===void 0?null:` \u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 ${or(D.worstUsd)}`]}),t===""?null:(0,y.jsx)("div",{className:"mc-error",children:t})]})]})}function Yd(e){switch(e){case"running":return"Live";case"starting":return"Boot";case"error":return"Error";case"idle":return"Idle";default:return"Off"}}function Sl(e){let t=Ca(),[n,r]=(0,ze.useState)(""),[a,o]=(0,ze.useState)(""),i=(0,ze.useRef)(null),s=(0,ze.useRef)(!0),l=(e.useTabInfo??(()=>{}))();(0,ze.useEffect)(()=>{Gt.tabId=l?.tab?.id},[l?.tab?.id]);let f=t.items,h=t.budget,w=h!=null&&h.locked===!0,b=t.status==="running";(0,ze.useEffect)(()=>{let g=i.current;g===null||s.current!==!0||(g.scrollTop=g.scrollHeight)},[f,t.approvals.length,t.questions.length]);let C=()=>{let g=i.current;g!==null&&(s.current=g.scrollHeight-g.scrollTop-g.clientHeight<80)},T=()=>{let g=n.trim();return g===""||w?Promise.resolve():(o(""),Mn(dn+"/prompt",{text:g,steer:b,sessionId:e.sessionId}).then(()=>{r(""),Gt.patch({lastError:null}),s.current=!0}).catch(x=>{throw o(x instanceof Error?x.message:String(x)),x}))},_=t.usage,k=t.approvals.length+t.questions.length,m=t.needsRestart===!0,v=(0,y.jsxs)("div",{className:"mc-head",children:[(0,y.jsx)("span",{className:"mc-dot","data-status":t.status}),(0,y.jsx)("span",{className:"mc-head-title",children:"Muse Code"}),(0,y.jsx)(Ds,{children:Yd(t.status)}),(0,y.jsx)("span",{className:"mc-head-sub",children:t.enabled===!0?`${t.session?.modelId??"muse"} \xB7 ${b?"\u8FD0\u884C\u4E2D":t.status==="starting"?"\u542F\u52A8\u4E2D":"\u7A7A\u95F2"}`:"\u5DF2\u5173\u95ED"}),_==null?null:(0,y.jsx)("span",{className:"mc-usage",children:`${Math.round((_.usedTokens??0)/1e3)}k / ${_.windowTokens===null||_.windowTokens===void 0?"?":Math.round(_.windowTokens/1e3)+"k"}`}),k>0?(0,y.jsx)("span",{className:"dsw-mc-badge",children:String(k)}):null]});return t.enabled!==!0?(0,y.jsxs)("div",{className:"mc-root",children:[v,(0,y.jsx)(Bo,{budget:h}),(0,y.jsx)(zo,{}),(0,y.jsxs)("div",{className:"mc-off",children:[(0,y.jsx)("div",{children:w?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF0CMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002":m?"Muse \u4F1A\u8BDD\u5DF2\u7ED3\u675F\uFF0C\u53EF\u4EE5\u91CD\u65B0\u5F00\u59CB\u540C\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002":"Muse Code \u5F00\u5173\u662F\u5173\u95ED\u7684\u3002"}),(0,y.jsx)("div",{children:w?"\u5148\u5728\u4E0A\u65B9\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\uFF0C\u518D\u6253\u5F00\u8F93\u5165\u6846\u5DE6\u4FA7\u7684\u300CMuse\u300D\u5F00\u5173\u3002":m?"\u70B9\u51FB\u4E0B\u9762\u6309\u94AE\u91CD\u65B0\u542F\u52A8\uFF0C\u5DE5\u4F5C\u533A\u4E0E\u82B1\u8D39\u8D26\u672C\u4FDD\u6301\u4E0D\u53D8\u3002":"\u6253\u5F00\u8F93\u5165\u6846\u5DE6\u4FA7\u7684\u300CMuse\u300D\u5F00\u5173\uFF0C\u8FD9\u4E2A\u9762\u677F\u5C31\u4F1A\u63A5\u5165\u540C\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002"}),m&&!w?(0,y.jsx)(tn,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",onClick:()=>Mn(dn+"/enable",{enabled:!0,sessionId:e.sessionId}).then(g=>{let x=g?.snapshot;x!==void 0&&Gt.set({...Gt.get(),...x})}).catch(g=>o(g instanceof Error?g.message:String(g))),children:"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD"}):null,t.lastError===null||t.lastError===void 0?null:(0,y.jsx)("div",{className:"mc-error",children:String(t.lastError)}),a===""?null:(0,y.jsx)("div",{className:"mc-error",children:a})]})]}):(0,y.jsxs)("div",{className:"mc-root",children:[v,(0,y.jsx)(Bo,{budget:h}),(0,y.jsx)(zo,{}),(0,y.jsx)(kl,{}),k>0?(0,y.jsx)("div",{className:"mc-attention",children:[...t.approvals.map(g=>(0,y.jsx)(xl,{approval:g},g.approvalId)),...t.questions.map(g=>(0,y.jsx)(yl,{question:g},g.userInputId))]}):null,(0,y.jsxs)("div",{className:"mc-scroll",ref:i,onScroll:C,children:[f.length===0?(0,y.jsx)("div",{className:"mc-empty",children:"\u5728\u4E0B\u9762\u8F93\u5165\u4EFB\u52A1\uFF0CMuse Code \u4F1A\u5728\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u5F00\u59CB\u5DE5\u4F5C\uFF1B\u804A\u5929\u91CC\u7684\u5DE5\u5177\u4E0E\u8FD9\u91CC\u5171\u4EAB\u540C\u4E00\u4E2A\u4F1A\u8BDD\u3002"}):f.map(g=>(0,y.jsx)(Vd,{item:g},g.itemId)),b?(0,y.jsx)("div",{className:"mc-who",children:"Muse \u6B63\u5728\u8FD0\u884C\u2026"}):null]}),(0,y.jsxs)("div",{className:"mc-compose",children:[t.lastError===null||t.lastError===void 0?null:(0,y.jsx)("div",{className:"mc-error",children:String(t.lastError)}),a===""?null:(0,y.jsx)("div",{className:"mc-error",children:a}),(0,y.jsx)("textarea",{value:n,disabled:w,placeholder:w?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0CMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u540E\u624D\u80FD\u7EE7\u7EED\u3002":b?"Muse \u6B63\u5728\u8FD0\u884C\uFF1A\u56DE\u8F66\u628A\u8FD9\u6761\u6D88\u606F\u63D2\u8FDB\u5F53\u524D\u56DE\u5408\uFF08steer\uFF09":"\u4EA4\u7ED9 Muse Code \u7684\u4EFB\u52A1\uFF0C\u56DE\u8F66\u53D1\u9001\uFF08Shift+\u56DE\u8F66\u6362\u884C\uFF09",onChange:g=>r(g.target.value),onKeyDown:g=>{g.key!=="Enter"||g.shiftKey||(g.preventDefault(),T())}}),(0,y.jsxs)("div",{className:"mc-compose-row",children:[(0,y.jsx)(Va,{size:"md",material:"tinted",className:"bg-blue-600 text-white",disabled:w||n.trim()==="",pendingLabel:"\u53D1\u9001\u4E2D",successLabel:"\u5DF2\u53D1\u9001",resetAfter:1600,onAction:()=>T(),onActionError:g=>o(g instanceof Error?g.message:String(g)),children:b?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u53D1\u9001"}),b?(0,y.jsx)(tn,{size:"md",material:"tinted",className:"bg-rose-600 text-white",onClick:()=>Mn(dn+"/interrupt",{}).catch(g=>o(g instanceof Error?g.message:String(g))),children:"\u505C\u6B62"}):null,(0,y.jsx)("span",{className:"mc-hint",children:`\u4F1A\u8BDD ${String(t.session?.sessionId??"").slice(0,8)}`})]})]})]})}function No(){try{Do.get("sidebarRight")?.openTab?.(wl,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function bl(){try{let e=Do.get("sidebarRight");Gt.tabId!==void 0&&e?.close?.(Gt.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var Do;function jd(){if(document.getElementById(pl)!==null)return()=>{};let e=document.createElement("style");return e.id=pl,e.textContent=dl+`
`+$d,document.head.appendChild(e),()=>{e.remove()}}function Zd(e){Do=e,e.effect(jd,"muse-code styles"),e.effect(()=>()=>{Gt.source?.close(),Gt.source=void 0},"muse-code sse"),e.slots.inject(fl,()=>e.slots.register({name:fl,id:Od,order:-100},vl)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:hl,kind:wl,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:hl,inject:t=>({sessionId:t})},Sl))}var Jd=["slots"],Qd={store:Gt,Toggle:vl,Panel:Sl,ApprovalCard:xl,QuestionCard:yl,BudgetBar:Bo,SandboxNotice:kl,SettingsStrip:zo};

return module.exports;}})
