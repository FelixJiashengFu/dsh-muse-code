window.__ModuleLoader__.load({id:'dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var rw=Object.create;var vs=Object.defineProperty;var ow=Object.getOwnPropertyDescriptor;var aw=Object.getOwnPropertyNames;var sw=Object.getPrototypeOf,iw=Object.prototype.hasOwnProperty;var jt=(e,t)=>()=>(e&&(t=e(e=0)),t);var ws=(e,t)=>{for(var n in t)vs(e,n,{get:t[n],enumerable:!0})},Gd=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of aw(t))!iw.call(e,o)&&o!==n&&vs(e,o,{get:()=>t[o],enumerable:!(r=ow(t,o))||r.enumerable});return e};var Or=(e,t,n)=>(n=e!=null?rw(sw(e)):{},Gd(t||!e||!e.__esModule?vs(n,"default",{value:e,enumerable:!0}):n,e)),lw=e=>Gd(vs({},"__esModule",{value:!0}),e);function yt(e,t,{omega:n,zeta:r},o){let a=e.x-t;if(r>.9995){let l=e.v+n*a,c=Math.exp(-n*o);e.x=t+(a+l*o)*c,e.v=(e.v-n*l*o)*c}else{let l=n*Math.sqrt(1-r*r),c=(e.v+r*n*a)/l,u=Math.exp(-r*n*o),f=Math.cos(l*o),d=Math.sin(l*o),p=(a*f+c*d)*u;e.x=t+p,e.v=u*l*(c*f-a*d)-r*n*p}let s=Math.max(1,Math.abs(t)),i=Math.abs(e.x-t)<5e-4*s&&Math.abs(e.v)<.005*s;return i&&(e.x=t,e.v=0),!i}function Cl(e){return Mr.on?Math.min(Math.max(Mr.reach*e,Mr.reachMin),Math.max(Mr.reachMin,Mr.reachMax)):0}function jd(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}function ir(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(Sw(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}function Ew(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(y,v)=>{let q=t.createShader(y);return q?(t.shaderSource(q,v),t.compileShader(q),q):null},r=n(t.VERTEX_SHADER,kw),o=n(t.FRAGMENT_SHADER,Mw),a=t.createProgram();if(!r||!o||!a)return null;if(t.attachShader(a,r),t.attachShader(a,o),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS)){for(let y of[r,o])t.getShaderParameter(y,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(y));return null}t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let s=t.getAttribLocation(a,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i=()=>{let y=document.createElement("canvas");return{canvas:y,ctx:y.getContext("2d")}},l=y=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,y?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=y=>{let v=t.createTexture();return t.bindTexture(t.TEXTURE_2D,v),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),l(y),y&&t.generateMipmap(t.TEXTURE_2D),v},u=i(),f=(y,v,q,U)=>{let D=v.width,ee=v.height;if(!y.tex||y.w!==D||y.h!==ee?(y.tex&&t.deleteTexture(y.tex),y.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,y.tex),l(q),t.texStorage2D(t.TEXTURE_2D,q?Math.floor(Math.log2(Math.max(D,ee)))+1:1,t.RGBA8,D,ee),y.w=D,y.h=ee,U=null):t.bindTexture(t.TEXTURE_2D,y.tex),U&&u.ctx){let z=Math.min(D,Math.max(u.canvas.width,U.w)),re=Math.min(ee,Math.max(u.canvas.height,U.h));(u.canvas.width!==z||u.canvas.height!==re)&&(u.canvas.width=z,u.canvas.height=re),U={x:Math.min(U.x,D-z),y:Math.min(U.y,ee-re),w:z,h:re};let te=u.ctx;te.globalCompositeOperation="copy",te.imageSmoothingEnabled=!1,te.drawImage(v,U.x,U.y,U.w,U.h,0,0,U.w,U.h),t.texSubImage2D(t.TEXTURE_2D,0,U.x,ee-U.y-U.h,t.RGBA,t.UNSIGNED_BYTE,u.canvas)}else U=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,v);return q&&t.generateMipmap(t.TEXTURE_2D),U??null},d=i(),p=i();if(!d.ctx||!p.ctx)return null;let w=12,k=new Map,E=0,b=(y,v)=>{let q=i();return q.canvas.width=y,q.canvas.height=v,q},m=(y,v,q,U)=>{let D=`${y}x${v}|${q}x${U}`,ee=k.get(D);if(!ee){if(k.size>=w){let z="",re=1/0;for(let[xe,ie]of k)ie.used<re&&([z,re]=[xe,ie.used]);let te=k.get(z);for(let xe of te?[te.back,te.front]:[])xe&&(xe.canvas.width=xe.canvas.height=0);k.delete(z)}k.set(D,ee={back:b(y,v),front:null,used:0})}return q&&!ee.front&&(ee.front=b(q,U)),ee.used=++E,ee},x={most:2},C=(y,v)=>{let q=y.refraction;if(!q||y.blob?.material||le(q.blurMix??1)<1)return 0;let U=Math.max(0,q.blur??0)*Math.min(1,Math.max(.05,y.tune?.frostEdge??1))*v;return U>0?le(Math.floor(Math.log2(U*.8)-.5),0,x.most):0},g=new Map,S=i();if(!S.ctx)return null;let I=[],A=new Map,B=.5,$=400,T=2e3,O=!1,G=!1,K={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,K.front),t.activeTexture(t.TEXTURE0);let _=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(a,"uBack"),0),t.uniform1i(t.getUniformLocation(a,"uFront"),1),t.uniform1i(t.getUniformLocation(a,"uAround"),2);let V={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(a,"uFrostPic"),3);let P=t.getUniformLocation(a,"uFrostPass"),X=0,H={tex:null,fbo:null,w:0,h:0,broken:!1},de=(y,v)=>{if(H.broken)return!1;if(H.tex&&H.w>=y&&H.h>=v)return!0;let q=Math.max(H.w,y),U=Math.max(H.h,v);return H.tex&&t.deleteTexture(H.tex),H.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,H.tex),l(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,q,U),H.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,H.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,H.tex,0),H.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),H.w=q,H.h=U,!H.broken},he=new Map,W=y=>(he.has(y)||he.set(y,t.getUniformLocation(a,y)),he.get(y)??null),j=[],Q=[],se=[],M=(y,v,q,U,D)=>{Q.push(y),se.push(q===void 0?1:U===void 0?2:D===void 0?3:4),j.push(v,q??0,U??0,D??0)},h=new Map,R=()=>{for(let y=0;y<Q.length;y++){let v=y*4,q=j[v],U=j[v+1],D=j[v+2],ee=j[v+3],z=h.get(Q[y]);if(z&&z[0]===q&&z[1]===U&&z[2]===D&&z[3]===ee)continue;z?[z[0],z[1],z[2],z[3]]=[q,U,D,ee]:h.set(Q[y],z=[q,U,D,ee]);let re=W(Q[y]);se[y]===1?t.uniform1f(re,q):se[y]===2?t.uniform2f(re,q,U):se[y]===3?t.uniform3f(re,q,U,D):t.uniform4f(re,q,U,D,ee)}},L=new WeakMap,Y=new Set,ne=window.matchMedia("(prefers-reduced-motion: reduce)"),F=!1,Z=document.createElement("canvas");Z.width=Z.height=1;let N=Z.getContext("2d",{willReadFrequently:!0}),ve=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,fe=new Map,ge=y=>{if(!N)return[1,1,1,1];let v=ve.test(y)&&!/currentcolor/i.test(y),q=v?fe.get(y):void 0;if(q)return[q[0],q[1],q[2],q[3]];let U=document.createElement("span");U.style.color=y,document.body.appendChild(U);let D=getComputedStyle(U).color;U.remove(),N.clearRect(0,0,1,1),N.fillStyle=D,N.fillRect(0,0,1,1);let[ee,z,re,te]=N.getImageData(0,0,1,1).data;return v&&(fe.size>400&&fe.clear(),fe.set(y,[ee/255,z/255,re/255,te/255])),[ee/255,z/255,re/255,te/255]},we={x:0,y:0,active:!1,moved:!1,mix:0},Se={x:0,y:0,over:null,id:-1},ke=new Map,We=!1,Ye=y=>y.canvas.parentElement,St=y=>!!y.blob&&Math.abs(Se.x-(y.sx-y.bodyX+y.blob.x))<=y.blob.hx&&Math.abs(Se.y-(y.sy+y.blob.y))<=y.blob.hy,ft=(y,v)=>{if((Math.abs(Se.x-v.sx)>v.hx||Math.abs(Se.y-v.sy)>v.hy)&&!St(v))return!1;if(v.free)return!0;let q=Ye(y);return!!q&&Se.over instanceof Node&&q.contains(Se.over)&&!q.matches(':disabled, [data-disabled], [aria-disabled="true"]')},ae=y=>{let v=Ye(y);for(let[q,U]of ke){let D=Ye(q);if(q!==y&&!U.free&&q.visible&&v&&D&&D!==v&&v.contains(D)&&ft(q,U))return!1}return!0},Fe=(y,v,q)=>{let U=ke.get(y);if(!U)return!1;let D=U.press||U.key,ee=Dt.on&&D?Dt.press:0;if(q){let z=U.glow.x!==ee;return U.glow.x=ee,U.glow.v=0,z}return yt(U.glow,ee,D?{omega:2*Math.PI/Math.max(Dt.rise,.01),zeta:le(1-Dt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Dt.fade,.01),zeta:1},v)},Ze=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",tt=new Map,pt=(y,v=!1)=>{if(v)return{...pt(y),...yw};if(y<=0)return go;if(y>=1)return Ta;let q={...go};for(let U of Object.keys(q))q[U]=Oe(go[U],Ta[U],y);return q},at=(y,v,q,U,D,ee=!1,z=!1)=>{let re=Ye(y);if(!re)return null;let te=tt.get(y);te||tt.set(y,te={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let xe=re.getBoundingClientRect();te.glow.x<.08&&(te.spread.x=te.spread.v=0),te.x=v===void 0?0:le(v-(xe.left+xe.width/2),-xe.width/2,xe.width/2),te.y=q===void 0?0:le(q-(xe.top+xe.height/2),-xe.height/2,xe.height/2),te.choice=!!U,te.halo=ee,te.brief=z,te.height=(U??D??re).offsetHeight,te.small=U?0:1-kt(2,2.4,(D??re).offsetWidth/Math.max(te.height,1));let ie=pt(te.small,te.brief);return te.level=Math.min(Math.max(te.glow.x,0)+(U?ie.select:1),ie.stack),te.hold=ie.hold,Pe(),te},Xe=(y,v,q)=>{let U=tt.get(y);if(!U)return!1;if(q){let xe=U.glow.x!==0;return U.glow.x=U.glow.v=U.spread.x=U.spread.v=U.hold=0,xe}let D=U.by!==-1||U.key||U.hold>0,ee=U.hold>0;U.hold=Math.max(0,U.hold-v);let z=pt(U.small,U.brief),re=yt(U.glow,D?U.level:0,{omega:D?z.riseSpeed:z.fadeSpeed,zeta:1},v),te=yt(U.spread,D||U.glow.x>.004?1:0,{omega:z.spreadSpeed,zeta:1},v);return ee||re||te&&U.glow.x>.004},Mt=y=>{let v=tt.get(y);if(!v||v.glow.x<=.004)return;let q=pt(v.small,v.brief),U=Math.max(.5,y.grow??1),D=le(v.spread.x),ee=v.choice?q.selectReach+q.selectSpread*D:q.reach+q.spread*D;return{x:v.x/U,y:v.y/U,r:v.height*ee,amount:Math.max(0,v.glow.x)*q.amount,blob:1,halo:v.halo?{around:"body",amount:q.halo}:void 0}},Pt=new Map,kn=y=>{let v=Pt.get(y);return v||Pt.set(y,v={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),v},_t=(y,v)=>{let q=y.getBoundingClientRect();return{x:q.left+q.width/2-v.x.x,y:q.top+q.height/2-v.y.x}},vn=(y,v)=>{v.by=null,y.held=!1},wn=(y,v,q)=>{let U=Pt.get(y);if(!U&&y.grow===void 0)return!1;let D=Ye(y);if(!D)return!1;let ee=U??kn(y);ee.by&&(y.pull!==!0||!en.on)&&vn(y,ee);let z=1,re=1,te=!1;if(q)ee.x.x=ee.x.v=ee.y.x=ee.y.v=ee.driftX=ee.driftY=0;else if(ee.by||ee.x.x!==0||ee.y.x!==0||ee.x.v!==0||ee.y.v!==0||ee.driftX!==0||ee.driftY!==0){let Kt=Math.max(D.offsetWidth,1),Ne=Math.max(D.offsetHeight,1),Ke=Math.max(Kt,Ne),ot=Ke<=en.smallUntil,Ue=0,ye=0,me=ee.by;if(me){let Ge=_t(D,ee),bt=ot?me.nowX-me.x-(Ge.x-me.cx):me.nowX-le(me.nowX,Ge.x-Kt/2,Ge.x+Kt/2),je=ot?me.nowY-me.y-(Ge.y-me.cy):me.nowY-le(me.nowY,Ge.y-Ne/2,Ge.y+Ne/2),vt=ot?en.smallReach+en.smallReachPerPx*Ke:Math.min(en.reachMax,en.reach+en.reachPerPx*Ke);Ue=jd(bt,vt,en.resistance),ye=jd(je,vt,en.resistance),v>0&&(ee.driftX+=((Ge.x-me.lastX)/v-ee.driftX)*Math.min(1,v*en.driftIn),ee.driftY+=((Ge.y-me.lastY)/v-ee.driftY)*Math.min(1,v*en.driftIn)),me.lastX=Ge.x,me.lastY=Ge.y}else ee.driftX=Math.abs(ee.driftX)<1?0:ee.driftX*Math.exp(-v*en.driftOut),ee.driftY=Math.abs(ee.driftY)<1?0:ee.driftY*Math.exp(-v*en.driftOut);let Te=me?{omega:2*Math.PI/(en.follow+en.followPerPx*me.size),zeta:1}:{omega:2*Math.PI/en.release,zeta:1-en.releaseBounce},Be=yt(ee.x,Ue,Te,v),et=yt(ee.y,ye,Te,v),st=ot?en.smallStretchMax:en.stretchMax,Le=(Ge,bt,je)=>Math.min(st,en.stretch*Math.abs(Ge.x)/bt+en.stretchPerSpeed*Math.abs(Ge.v)+en.stretchPerDrift*Math.abs(je)),wt=Le(ee.x,Kt,ee.driftX),rt=Le(ee.y,Ne,ee.driftY);z=(1+wt)/Math.sqrt(1+rt),re=(1+rt)/Math.sqrt(1+wt),te=!!me||Be||et||ee.driftX!==0||ee.driftY!==0}let xe=Math.abs(ee.x.x)>.01||Math.abs(ee.y.x)>.01,ie=`${ee.x.x.toFixed(3)}px`,_e=`${ee.y.x.toFixed(3)}px`,Ae=xe?ee.own?`calc(${ee.own[0]} + ${ie}) calc(${ee.own[1]??"0px"} + ${_e})`:`${ie} ${_e}`:"",Re=y.grow??1,dt=Math.abs(z-1)<1e-4&&Math.abs(re-1)<1e-4,Tt=dt?Re===1?"":Re.toFixed(4):`${(Re*z).toFixed(5)} ${(Re*re).toFixed(5)}`;(Ae!==ee.moved||Tt!==ee.scaled)&&(te=!0),Ae!==ee.moved&&(D.style.translate=ee.moved=Ae),Tt!==ee.scaled&&(D.style.scale=ee.scaled=Tt);let He=y.pulled??(y.pulled={x:0,y:0,sx:1,sy:1});return He.x=xe?ee.x.x:0,He.y=xe?ee.y.x:0,He.sx=dt?1:z,He.sy=dt?1:re,te},pe=y=>{let v=we.x-y.screenX,q=we.y-y.screenY,U=Math.hypot(v,q),D=y.cursorLight?we.mix:0;return{aim:D>0&&U>.5?Math.round(Math.atan2(q,v)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:D}},$e=(y,v)=>{let q=Dt.on&&v.pointerLight!==!1?le(y.glow.x):0;if(q<=0)return null;let U=.2126*v.surface[0]+.7152*v.surface[1]+.0722*v.surface[2],D=y.onBlob&&y.blob?Math.max(y.blob.hx,y.blob.hy):Math.max(v.hx,v.hy),ee=le(Dt.size*2*D,Dt.sizeMin,Math.max(Dt.sizeMin,Dt.sizeMax));return[y.x,y.y,ee,q*le(Oe(Dt.strengthDark,Dt.strength,kt(.25,.6,U)))]},Ie=4,ze=Array.from({length:Ie},(y,v)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(q=>`${q}[${v}]`)),ct=Array.from({length:Ie},(y,v)=>`uNearPair[${v}]`),Et=ze[0].length*4+2,Ve=y=>y.refraction?y.strength*Math.max(0,y.tune?.mirror??1)*le((1-y.refraction.frost)/.4):0,Qe=y=>{let v=y.reflection?le(y.reflection.height*Bt.reach,Bt.reachMin,Math.max(Bt.reachMin,Bt.reachMax)):0;return{deep:Math.max(.01,Bt.depth)*Math.max(1,Math.min(y.hx,y.hy,v||1/0)),reach:Ve(y)>0&&y.reflection?v:0,soft:Math.max(0,Bt.soft)*v}},qe=new Map,Ft=new Set,Xt=!1,yn=(y,v)=>{let q=Ye(y);if(!q||!v||v.width<2||v.height<2)return null;let U=v.scale&&v.scale>0?v.scale:1,D=Math.max(0,Math.min(v.radius,v.hx-.5,v.hy-.5)),ee=v.refraction?(v.band??0)*v.unit:0;return{v:y,m:v,host:q,g:U,sx:v.screenX,sy:v.screenY,x:v.screenX+v.bodyX*U,y:v.screenY,hx:Math.max(v.hx,.5*v.unit)*U,hy:Math.max(v.hy,.5*v.unit)*U,r:D*U,fr:Math.min(Math.max(D,ee),Math.max(0,Math.min(v.hx,v.hy)-.5))*U,rest:qo*v.unit*U,du:v.unit*U}},hn=(y,v,q,U,D)=>{let ee=1/y.du,z=v.m,re=z.refraction,te=z.border?Math.max(0,z.borderWidth??1):0,xe=z.border??z.color;D.push((v.x-y.sx)*ee,(v.y-y.sy)*ee,v.hx*ee,v.hy*ee),D.push(v.r*ee,v.fr*ee,Math.max(q*ee,.001),Math.max(z.bevel,2)*v.du*ee),D.push(z.color[0],z.color[1],z.color[2],re?le(re.frost):0),D.push(xe[0],xe[1],xe[2],te>0?le(z.borderAlpha??1):0),D.push((re?.refract??0)*v.du*ee,re?1:0,te*v.g*ee,pe(z).aim),D.push(z.shadow*z.strength,z.shadowSoftness*v.du*ee,z.shadowOffset*v.du*ee,v.du*ee);let ie=Qe(z),_e=Ve(y.m);D.push(ie.deep*v.g*ee,ie.reach*v.g*ee,ie.soft*v.g*ee,_e>0?Ve(z)/_e:0);let Ae=z.glow??Mt(v.v);Ae?D.push((v.sx+Ae.x*v.g-y.sx)*ee,(v.sy+Ae.y*v.g-y.sy)*ee,Ae.r*v.g*ee,Math.max(0,Ae.amount)):D.push(0,0,1,0);let Re=ke.get(v.v),dt=Re?$e(Re,z):null;dt?D.push((v.sx+dt[0]*v.g-y.sx)*ee,(v.sy+dt[1]*v.g-y.sy)*ee,dt[2]*v.g*ee,dt[3]):D.push(0,0,1,0),D.push(y.host.compareDocumentPosition(v.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,U)},lt=y=>{let v=[],q=new Set;for(let z of Y){if(z.button!==!0||!z.visible)continue;q.add(z);let re=y.get(z);re===void 0&&y.set(z,re=z.lens(!1));let te=yn(z,re);te&&v.push(te)}Ft=q;let U=new Set,D=new Set,ee=new Set;for(let z of v){let re=[];for(let Ae of v){if(Ae===z||z.host.contains(Ae.host)||Ae.host.contains(z.host))continue;let Re=Cl(Math.min(z.rest,Ae.rest));if(Re<=0)continue;let dt=Math.max(Math.abs(Ae.x-z.x)-z.hx-Ae.hx,Math.abs(Ae.y-z.y)-z.hy-Ae.hy),Tt=Re*(1-kt(.5,1,dt/Re));Tt>.05&&re.push({b:Ae,gap:dt,k:Tt,join:(1-kt(Re/4,Re/2,dt))*le(Mr.light)})}re.sort((Ae,Re)=>Ae.gap-Re.gap);let te=[],xe=[];for(let{b:Ae,k:Re,join:dt}of re.slice(0,Ie))hn(z,Ae,Re,dt,te),xe.push(Ae.host);let ie=qe.get(z.v);((ie?.length??0)!==te.length||te.some((Ae,Re)=>Ae!==ie[Re]))&&U.add(z.v),te.length?(qe.set(z.v,te),ee.add(z.v)):qe.delete(z.v);let _e=z.v.near??[];(_e.length!==xe.length||xe.some(Ae=>!_e.includes(Ae)))&&(z.v.near=xe.length?xe:void 0,D.add(z.v))}for(let z of[...qe.keys()])ee.has(z)||(qe.delete(z),U.add(z));return{changed:U,regrouped:D}},tn={grain:32,most:.85},qt=(y,v,q,U,D,ee)=>{let z=v.refraction;if(!z?.part||ee||(z.blur??0)>0||(z.radial??0)>0||z.bezel&&z.bezel.depth>0||z.magnify<=-1||v.blob||v.droplet&&v.droplet.r>0||v.droplets?.length||y.button===!0&&Mr.on&&qe.get(y)?.length)return null;let re=v.unit,te=z.magnify>=0?1:1/(1+z.magnify),xe=Math.max(v.hx,re/2)+2,ie=Math.max(v.hy,re/2)+2,_e=Math.abs(z.refract)*(1+.35*Math.abs(z.dispersion))*re,Ae=Math.max(z.blurCenter,z.blurEdge)+Math.log2(Math.max(re*q/2.27,.001)),Re=2**(Math.ceil(Math.max(Ae,0))+2)+4,dt=(Ke,ot,Ue)=>{let ye=Math.max(0,Math.floor(le(Ke*q,0,Ue)-Re)),me=Math.min(Ue,Math.ceil(le(ot*q,0,Ue)+Re)),Te=Math.min(Ue,Math.ceil((me-ye)/tn.grain)*tn.grain);return[Math.max(0,Math.min(ye,Ue-Te)),Te]},[Tt,He]=dt(v.cx+Math.min(0,te*(v.bodyX-xe))-_e,v.cx+Math.max(0,te*(v.bodyX+xe))+_e,U),[Kt,Ne]=dt(v.cy-te*ie-_e,v.cy+te*ie+_e,D);return He*Ne<tn.most*U*D?{x:Tt,y:Kt,w:He,h:Ne}:null},Ht=(y,v)=>!y||!!v&&y.x<=v.x&&y.y<=v.y&&y.x+y.w>=v.x+v.w&&y.y+y.h>=v.y+v.h,nn={pad:3,most:.85},Zt=(y,v,q,U,D,ee)=>{if(D||ee||y.blob||y.droplet&&y.droplet.r>0||y.droplets?.length)return null;let z=y.unit,re=Math.max(y.hx/z,.5),te=Math.max(y.hy/z,.5),xe=re,ie=te,_e=te;if(y.shadow*y.strength>0){let Ke=y.shadowSoftness,ot=y.shadowOffset;if(!(Ke>0)||!Number.isFinite(ot))return null;xe=re+1.5*Ke,ie=te+Math.max(0,Ke-ot,1.5*Ke-1.6*ot),_e=te+Math.max(0,Ke+ot,1.5*Ke+1.6*ot)}let Ae=z*v,Re=(y.cx+y.bodyX)/z,dt=y.cy/z,Tt=Math.max(0,Math.floor((Re-xe)*Ae)-nn.pad),He=Math.min(q,Math.ceil((Re+xe)*Ae)+nn.pad),Kt=Math.max(0,Math.floor((dt-ie)*Ae)-nn.pad),Ne=Math.min(U,Math.ceil((dt+_e)*Ae)+nn.pad);return He>Tt&&Ne>Kt&&(He-Tt)*(Ne-Kt)<nn.most*q*U?{x:Tt,y:Kt,w:He-Tt,h:Ne-Kt}:null},Qt=(y,v,q,U)=>{let D=U!==void 0?U:y.lens(v),ee=L.get(y);if(ee||L.set(y,ee={sent:[],box:""}),!D||D.width<2||D.height<2){y.ctx.clearRect(0,0,y.canvas.width,y.canvas.height),ee.sent.length=0;return}let z=`${D.left}|${D.top}|${D.width}|${D.height}`;if(z!==ee.box){ee.box=z;let Ce=y.canvas.style;Ce.left=`${D.left}px`,Ce.top=`${D.top}px`,Ce.width=`${D.width}px`,Ce.height=`${D.height}px`}let re=Math.min(window.devicePixelRatio||1,2),te=Math.max(2,Math.round(D.width*re)),xe=Math.max(2,Math.round(D.height*re));(y.canvas.width!==te||y.canvas.height!==xe)&&(y.canvas.width=te,y.canvas.height=xe,ee.sent.length=0);let ie=D.unit,_e=D.refraction,Ae=!0,Re,dt,Tt=!!_e&&_e.paint.length>1,He=C(D,re),Kt=_e?.part?qt(y,D,re,te,xe,He):null;if(_e){Re=g.get(y),Re||g.set(y,Re={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let Ce=performance.now(),Yt=Re.w===te&&Re.h===xe&&Re.skip===He,Nt=Ht(Re.held,Kt);if(Ae=!q&&Yt&&Nt&&Ce-Re.at<_,!Ae){let Ot=He?Math.max(2,Math.ceil(te/2**He)):te,Hn=He?Math.max(2,Math.ceil(xe/2**He)):xe,un=m(Ot,Hn,Tt?te:0,Tt?xe:0);un.back.ctx.setTransform(1,0,0,1,0,0),un.back.ctx.clearRect(0,0,Ot,Hn),He?un.back.ctx.setTransform(Ot/D.width,0,0,Hn/D.height,0,0):un.back.ctx.setTransform(re,0,0,re,0,0),Tt&&un.front&&(un.front.ctx.setTransform(1,0,0,1,0,0),un.front.ctx.clearRect(0,0,te,xe),un.front.ctx.setTransform(re,0,0,re,0,0)),Ae=_e.paint(un.back.ctx,(un.front??p).ctx)===!1&&Yt&&Nt,Ae||(dt=un,Re.w=te,Re.h=xe,Re.skip=He,Re.at=Ce)}}j.length=Q.length=se.length=0;let Ne=_e?le((1-_e.frost)/.4):0,Ke=D.strength*Math.max(0,D.tune?.mirror??1)*Ne,ot=Ke>.001?D.reflection:void 0;if(v&&D.reflection&&!ot){let Ce=A.get(y);Ce&&(Ce.due=!0)}let Ue;if(ot){let Ce=A.get(y);Ce||A.set(y,Ce={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let Yt=Ce,Nt=le(ot.height*Bt.reach,Bt.reachMin,Math.max(Bt.reachMin,Bt.reachMax)),Ot=Math.max(2,Math.ceil((D.width+2*Nt)*B)),Hn=Math.max(2,Math.ceil((D.height+2*Nt)*B)),un=performance.now();if((v||ot.live&&q||Ce.w!==Ot||Ce.h!==Hn||Ce.reach!==Nt)&&(Ce.due=!0),Ce.due&&Ce.w&&O&&!ot.live&&un-Ce.at<T)Ce.busy=!0;else if(Ce.due&&Ce.w&&un-Ce.at<$)Ce.timer||(Ce.timer=window.setTimeout(()=>{Yt.timer=0,A.get(y)===Yt&&(y.repaint=!0,Pe())},$-(un-Ce.at)));else if(Ce.due){Ce.due=!1,(S.canvas.width!==Ot||S.canvas.height!==Hn)&&(S.canvas.width=Ot,S.canvas.height=Hn);let Fn=S.ctx;Fn.setTransform(1,0,0,1,0,0),Fn.clearRect(0,0,Ot,Hn),Fn.setTransform(B,0,0,B,Nt*B,Nt*B),ot.paint(Fn,Nt),Ue=Ce,Ce.w=Ot,Ce.h=Hn,Ce.at=un,Ce.left=D.left,Ce.top=D.top,Ce.reach=Nt,I.push(Ce),Ae=!1}M("uAroundBox",(Ce.left-D.left-Ce.reach)/ie,(Ce.top-D.top-Ce.reach)/ie,Ce.w/B/ie,Ce.h/B/ie),M("uAroundScale",B*ie),M("uReach",Nt/ie)}else M("uAroundBox",0,0,1,1),M("uAroundScale",1),M("uReach",0);M("uTextured",_e?1:0),M("uRefract",_e?.refract??0),M("uMag",_e?.magnify??0),M("uDisp",_e?.dispersion??0),M("uBlurCenter",_e?.blurCenter??0),M("uBlurEdge",_e?.blurEdge??0),M("uBlurShift",Math.log2(Math.max(ie*re/2.27,.001))),M("uFrost",_e?.frost??0),M("uBackSkip",He),M("uFrostBlur",Math.max(0,_e?.blur??0)/ie),M("uFrostMix",le(_e?.blurMix??1));let ye=Math.max(0,_e?.radial??0);M("uRadial",ye*window.innerWidth/ie,ye*window.innerHeight/ie);let me=_e?.bezel&&_e.bezel.depth>0?_e.bezel:void 0;M("uBezel",me?me.depth/ie:0,me?me.bend/ie:0,me?le(me.zoom??1,.25,8):1,me?Math.max(0,me.split??0):0),M("uBezelShine",me?le(me.shine??0):0),M("uCssPx",1/ie),M("uSize",te,xe),M("uUnit",ie*re),M("uDevicePx",1/(ie*re)),M("uCenter",D.cx/ie,D.cy/ie),M("uHalf",Math.max(D.hx/ie,.5),Math.max(D.hy/ie,.5));let Te=Math.max(0,Math.min(D.radius,D.hx-.5,D.hy-.5)/ie);M("uRadius",Te);let Be=_e?me?me.depth/ie:D.band??0:0;M("uBand",Be);let et=Ce=>Math.min(Math.max(Ce,Be),Math.max(0,(Math.min(D.hx,D.hy)-.5)/ie));M("uFieldRadius",et(Te));let[st,Le,wt,rt]=D.corners?D.corners.map(Ce=>Math.max(0,Math.min(Ce,D.hx-.5,D.hy-.5)/ie)):[Te,Te,Te,Te];M("uCorners",st,Le,wt,rt),M("uFieldCorners",et(st),et(Le),et(wt),et(rt)),M("uBodyX",D.bodyX/ie),M("uDrop",(D.droplet?.x??0)/ie,(D.droplet?.r??0)/ie,(D.droplet?.k??0)/ie);let Ge=D.droplets,bt=Ge?Math.min(Zd.length,Ge.length):0;M("uDropCount",bt);for(let Ce=0;Ce<bt;Ce++)M(Zd[Ce],Ge[Ce].x/ie,Ge[Ce].y/ie,Ge[Ce].r/ie,Ge[Ce].k/ie);let je=D.blob;M("uBlob",(je?.x??0)/ie,(je?.y??0)/ie,(je?.hx??0)/ie,(je?.hy??0)/ie),M("uBlobShape",(je?.r??0)/ie,(je?.k??0)/ie),M("uBlobNeck",(je?.neck?.x??0)/ie,(je?.neck?.w??0)/ie),M("uBlobFade",je?.fade?.amount??0,je?.fade?.reach??.5);let vt=je?.material;M("uBlobMat",le(vt?.frost??0),Math.max(0,vt?.blur??0)/ie,Math.max(.05,vt?.bendCurve??1.6),.35*Math.max(.05,vt?.bendDepth??1)),M("uBlobLine",Math.max(0,vt?.borderWidth??0)/ie,le(vt?.borderAlpha??0),vt?1:0,le(vt?.borderShade??1));let Ct=vt?.color??D.color;M("uBlobLook",Ct[0],Ct[1],Ct[2],Math.max(0,vt?.saturation??D.tune?.saturation??1)),M("uBevel",Math.max(D.bevel,2));let gt=D.tune??{};M("uRim",.55*D.strength*(gt.rim??1)),M("uCaustic",.08*D.strength*(gt.caustic??1)),M("uInner",.1*D.strength*(gt.inner??1)),M("uTopRefl",.3*D.strength*(gt.reflection??1)),M("uTopBase",.02*D.strength*(gt.reflection??1)),M("uRimWidth",Math.max(.05,gt.rimWidth??1)),M("uFresnel",.02*(gt.fresnel??1));let Rt=D.reflection?le(D.reflection.height*Bt.reach,Bt.reachMin,Math.max(Bt.reachMin,Bt.reachMax)):0,Ln=Math.max(.01,Bt.depth)*Math.max(1,Math.min(D.hx,D.hy,Rt||1/0))/ie;M("uMirror",le(Bt.line)*Ke,Bt.band*Ke,Ln,le(Bt.dim)),M("uSoft",Math.max(0,Bt.soft)*Rt/ie);let Pn=Math.max(Bt.near+Bt.mid+Bt.far,.001);M("uSeen",Bt.near/Pn,Bt.mid/Pn,Bt.far/Pn,Math.max(0,Bt.gain)),M("uBounce",Math.max(0,Bt.bounce),le(Bt.tint)*Ne),M("uFall",Math.max(.05,Bt.fall)),M("uUnder",Math.max(0,Bt.under),Math.max(Bt.under+.001,Bt.underFull)),M("uBendCurve",Math.max(.05,gt.bendCurve??1.6)),M("uEdgeBand",.35*Math.max(.05,gt.bendDepth??1)),M("uSaturation",Math.max(0,gt.saturation??1)),M("uFrostEdge",Math.max(.05,gt.frostEdge??1)),M("uShadow",D.shadow*D.strength),M("uShadowSoft",D.shadowSoftness),M("uShadowOffset",D.shadowOffset),M("uShadowFlush",D.shadowFlush?1:0),M("uSurface",...D.surface),M("uColor",...D.color),M("uEdgeClear",D.edgeClear),M("uBorder",...D.border??D.color);let Gn=D.outline&&D.outline.alpha>0?Math.max(0,D.outline.width):0;M("uBorderWidth",D.border?(Math.max(0,D.borderWidth??1)+Gn)/ie:0),M("uOutline",...D.outline?.color??D.color,Gn?le(D.outline.alpha):0),M("uOutlineWidth",Gn/ie),M("uBorderAlpha",le(D.borderAlpha??1));let{aim:Jn,mix:Sr}=pe(D);M("uLightDir",Math.cos(Jn),Math.sin(Jn)),M("uLightMix",Sr);let gn=D.glow??Mt(y);M("uGlow",(gn?.x??0)/ie,(gn?.y??0)/ie,(gn?.r??0)/ie,Math.max(0,gn?.amount??0)),M("uGlowHalo",gn?.halo?gn.halo.around==="blob"&&je?2:1:0,le(gn?.halo?.amount??0)),M("uGlowBlob",le(gn?.blob??1));let Lt=ke.get(y),Wn=D.lightOf&&D.lightOf!==y?ke.get(D.lightOf):void 0;if(Wn)Lt={...Wn,x:Wn.x+Wn.sx-Wn.bodyX-D.screenX,y:Wn.y+Wn.sy-D.screenY};else if(Dt.on&&D.pointerLight!==!1){if(!Lt){let Yt=Ye(y);Lt={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Yt&&getComputedStyle(Yt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},ke.set(y,Lt)}Lt.sx=D.screenX+D.bodyX,Lt.sy=D.screenY,Lt.hx=D.hx,Lt.hy=D.hy,Lt.bodyX=D.bodyX,Lt.blob=je?{x:je.x,y:je.y,hx:je.hx,hy:je.hy}:null;let Ce=Lt.press||Se.id!==-1&&ft(y,Lt)&&ae(y);Ce!==Lt.press&&(We=!0,Ce&&(Lt.x=Se.x-D.screenX,Lt.y=Se.y-D.screenY,Lt.onBlob=St(Lt)&&(Math.abs(Se.x-Lt.sx)>Lt.hx||Math.abs(Se.y-Lt.sy)>Lt.hy))),Lt.press=Ce}let _n=Lt?$e(Lt,D):null;_n?M("uLight",_n[0]/ie,_n[1]/ie,_n[2]/ie,_n[3]):M("uLight",0,0,1,0);let Xn=y.button===!0&&Mr.on?qe.get(y):void 0,Tn=Xn?Math.min(Ie,Xn.length/Et):0;M("uNearCount",Tn),Tn&&M("uNearFade",Math.max(.01,Mr.lightFade));for(let Ce=0;Ce<Tn;Ce++){let Yt=ze[Ce];for(let Nt=0;Nt<Yt.length;Nt++){let Ot=Ce*Et+Nt*4;M(Yt[Nt],Xn[Ot],Xn[Ot+1],Xn[Ot+2],Xn[Ot+3])}M(ct[Ce],Xn[Ce*Et+Et-2],Xn[Ce*Et+Et-1])}if(Ae&&ee.sent.length===j.length&&j.every((Ce,Yt)=>Ce===ee.sent[Yt]))return;ee.sent=j.slice(),(e.width<te||e.height<xe)&&(e.width=Math.max(e.width,te),e.height=Math.max(e.height,xe)),t.viewport(0,0,te,xe),t.activeTexture(t.TEXTURE0),Re&&dt?Re.held=f(Re.back,dt.back.canvas,!0,Kt):t.bindTexture(t.TEXTURE_2D,Re?.back.tex??K.back),t.activeTexture(t.TEXTURE1),Re&&dt?.front&&Tt?f(Re.front,dt.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,Tt&&Re?.front.tex||K.front),t.activeTexture(t.TEXTURE2),Ue?f(Ue.pic,S.canvas,!0):t.bindTexture(t.TEXTURE_2D,ot&&A.get(y)?.pic.tex||K.back),R();let cn=_e&&!je?.material?Math.max(0,_e.blur??0)*Math.min(1,Math.max(.05,gt.frostEdge??1))*re:0,on=cn>=V.sigma&&4*D.hx*D.hy*re*re>=V.area?Math.min(V.most,Math.floor(cn/V.texel)):0,$t=on>=2?Math.ceil(te/on)+1:0,Kn=on>=2?Math.ceil(xe/on)+1:0;if(on>=2&&de($t,Kn)){let Ce=1/(on*H.w),Yt=1/(on*H.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,K.front),t.bindFramebuffer(t.FRAMEBUFFER,H.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,$t,Kn),t.uniform4f(P,1,on,Ce,Yt),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,te,xe),t.bindTexture(t.TEXTURE_2D,H.tex),t.uniform4f(P,2,on,Ce,Yt),X=2}else X&&(t.uniform4f(P,0,1,0,0),X=0);let Jt=Zt(D,re,te,xe,Tn,!!gn?.halo);Jt&&(t.enable(t.SCISSOR_TEST),t.scissor(Jt.x,xe-Jt.y-Jt.h,Jt.w,Jt.h)),t.drawArrays(t.TRIANGLES,0,3),y.ctx.clearRect(0,0,te,xe),Jt?(t.disable(t.SCISSOR_TEST),y.ctx.drawImage(e,Jt.x,e.height-xe+Jt.y,Jt.w,Jt.h,Jt.x,Jt.y,Jt.w,Jt.h)):y.ctx.drawImage(e,0,e.height-xe,te,xe,0,0,te,xe),y.drawn?.()},En=new Set,Mn=y=>{let v=!1;for(let q of[...En])q(y)?v=!0:En.delete(q);return v},J=!1,ce=0,ue=y=>{let v=ce?Math.min((y-ce)/1e3,.03333333333333333):.016666666666666666;ce=y,J=Mn(v),J?requestAnimationFrame(ue):ce=0},be=()=>{J||!En.size||(J=!0,requestAnimationFrame(ue))},Me=0,De=0,Ee=y=>{if(Me=0,F)return;let v=De?Math.min((y-De)/1e3,1/30):1/60;De=y;let q=ne.matches,U=we.active&&!q?1:0,D=we.mix;we.mix+=(U-we.mix)*Math.min(1,v*6),Math.abs(we.mix-U)<.002&&(we.mix=U);let ee=we.moved||we.mix!==D;we.moved=!1;let z=we.mix!==U;O=G||z,Mn(v)&&(z=O=!0);let re=Mr.on;if(!re&&qe.size){for(let ie of qe.keys())ie.near=void 0,ie.dirty=!0;qe.clear()}let te=[],xe=Xt;Xt=!1;for(let ie of Y){let _e=ie.step(v,q),Ae=wn(ie,v,q),Re=_e||Ae,dt=Fe(ie,v,q),Tt=Xe(ie,v,q),He=dt||Tt;(Re||He)&&(z=O=!0);let Kt=re&&ie.button===!0;if(Kt&&ie.visible!==Ft.has(ie)&&(xe=!0),!ie.visible)continue;let Ne=ie.repaint===!0;if(Re||He||ie.dirty||Ne||ee){let Ke=ie.dirty;ie.dirty=!1,ie.repaint=!1,Kt?te.push({v:ie,refresh:Ke,repaint:Re||Ke||Ne}):Qt(ie,Ke,Re||Ke||Ne)}}if(re&&(te.length||xe)){let ie=new Map;for(let Re of te)ie.set(Re.v,Re.v.lens(Re.refresh));let{changed:_e,regrouped:Ae}=lt(ie);for(let Re of te)Qt(Re.v,Re.refresh,Re.repaint||Ae.has(Re.v),ie.get(Re.v));for(let Re of _e)Re.visible&&!te.some(dt=>dt.v===Re)&&Qt(Re,!1,Ae.has(Re),ie.get(Re))}if(We&&(z=!0),We=!1,z)for(let ie of I)ie.busy=!0;if(I.length=0,G=z,z)Pe();else{Me||(De=0);let ie=!1;for(let[_e,Ae]of A)Ae.busy&&(Ae.busy=!1,Ae.due=!0,Ae.at=0,_e.repaint=!0,ie=!0);ie&&Pe()}},Pe=()=>{!Me&&!F&&(Me=requestAnimationFrame(Ee))},mt=()=>{for(let y of Y)y.dirty=!0;Pe()};window.addEventListener("pointermove",y=>{y.pointerType==="mouse"&&(we.x=y.clientX,we.y=y.clientY,we.active=!0,we.moved=!0,Pe())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{we.active=!1,we.moved=!0,Pe()}),window.addEventListener("pointerdown",y=>{if(!en.on||y.button!==0||ne.matches||!(y.target instanceof Node)||Ir.has(y))return;let v=null,q=null;for(let ee of Y){let z=Ye(ee);if(!(ee.pull!==!0||!z||!z.contains(y.target)||z.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Pt.get(ee)?.by)return;(!q||q.contains(z))&&(v=ee,q=z)}}if(!v||!q)return;let U=kn(v);if(!U.moved){let ee=getComputedStyle(q).translate;U.own=!ee||ee==="none"?null:ee.split(" ")}let D=_t(q,U);U.by={id:y.pointerId,x:y.clientX,y:y.clientY,nowX:y.clientX,nowY:y.clientY,cx:D.x,cy:D.y,lastX:D.x,lastY:D.y,size:Math.max(q.offsetWidth,q.offsetHeight)},U.driftX=U.driftY=0,v.held=!0,Pe()},{passive:!0,capture:!0}),window.addEventListener("pointermove",y=>{for(let v of Pt.values())v.by?.id===y.pointerId&&(v.by.nowX=y.clientX,v.by.nowY=y.clientY,Pe())},{passive:!0,capture:!0});let ut=y=>{for(let[v,q]of Pt)q.by?.id===y.pointerId&&(vn(v,q),Pe())};window.addEventListener("pointerup",ut,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ut,{passive:!0,capture:!0});let ht=()=>{we.moved=!0,Pe()};window.addEventListener("pointermove",y=>{!Dt.on||y.pointerId!==Se.id||(Se.x=y.clientX,Se.y=y.clientY,Se.over=y.target,ht())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",y=>{!Dt.on||y.button!==0||Ir.has(y)||(Se.x=y.clientX,Se.y=y.clientY,Se.over=y.target,Se.id=y.pointerId,ht())},{passive:!0,capture:!0});let Je=y=>{if(y.pointerId===Se.id){Se.id=-1;for(let v of ke.values())v.press=!1;ht()}};window.addEventListener("pointerup",Je,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Je,{passive:!0,capture:!0}),window.addEventListener("pointerdown",y=>{if(y.button!==0||Ir.has(y)||!(y.target instanceof Node))return;let v=y.target instanceof Element?y.target.closest(Ze):null,q=v&&!v.matches('[data-disabled], [aria-disabled="true"]')?v:null,U=null,D=null;for(let z of Y){let re=Ye(z);!re||re.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(z.button===!0?!(z.pressArea??re).contains(y.target):!q||z.choices===!1||!z.visible||!re.contains(q))||(!D||D.contains(re))&&(U=z,D=re)}let ee=U&&at(U,y.clientX,y.clientY,U.button===!0?void 0:q??void 0);ee&&(ee.by=y.pointerId)},{passive:!0,capture:!0});let At=y=>{for(let v of tt.values())v.by===y.pointerId&&(v.by=-1,Pe())};window.addEventListener("pointerup",At,{passive:!0,capture:!0}),window.addEventListener("pointercancel",At,{passive:!0,capture:!0});let Ut=y=>{if(y.key!==" "&&y.key!=="Enter")return;let v=y.type==="keydown";if(v&&y.repeat)return;if(!v){for(let re of tt.values())re.key=!1;return Pe()}let q=document.activeElement;if(!q)return;let U=q.closest(Ze),D=U&&!U.matches('[data-disabled], [aria-disabled="true"]')?U:null,ee=null,z=null;for(let re of Y){let te=Ye(re);if(!(!te||te.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(re.button===!0){if(!q.contains(re.canvas))continue;let xe=at(re);xe&&(xe.key=!0)}else D&&re.choices!==!1&&re.visible&&te.contains(D)&&(!z||z.contains(te))&&(ee=re,z=te)}if(ee&&D){let re=D.getBoundingClientRect(),te=at(ee,re.left+re.width/2,re.top+re.height/2,D);te&&(te.key=!0)}Pe()};window.addEventListener("keydown",Ut,!0),window.addEventListener("keyup",Ut,!0),window.addEventListener("focusout",()=>{for(let y of tt.values())y.key=!1;Pe()},!0);let sn=y=>{if(y.key!==" "&&y.key!=="Enter")return;let v=y.type==="keydown";if(v&&(!Dt.on||y.repeat))return;let q=document.activeElement;for(let[U,D]of ke){let ee=v&&!D.free&&!!q&&q.contains(U.canvas);ee&&!D.key&&!D.press&&(D.x=D.bodyX,D.y=0),D.key=ee}Pe()};return window.addEventListener("keydown",sn,!0),window.addEventListener("keyup",sn,!0),window.addEventListener("focusout",()=>{for(let y of ke.values())y.key=!1;Pe()},!0),new MutationObserver(mt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(mt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",mt),window.addEventListener("resize",mt,{passive:!0}),e.addEventListener("webglcontextlost",()=>{F=!0;for(let y of Y)y.lost(),y.ctx.clearRect(0,0,y.canvas.width,y.canvas.height);for(let[y,v]of Pt){let q=Ye(y);y.held=!1,q&&v.moved&&(q.style.translate=""),q&&v.scaled&&(q.style.scale="")}Pt.clear(),be(),Ss=void 0}),{add:y=>{Y.add(y),Xt=!0,Pe()},remove:y=>{Y.delete(y),ke.delete(y),tt.delete(y),y.button===!0&&(Xt=!0,Pe()),qe.delete(y),Ft.delete(y),y.near=void 0;let v=Pt.get(y);if(v){Pt.delete(y),y.held=!1;let D=Ye(y);D&&v.moved&&(D.style.translate=""),D&&v.scaled&&(D.style.scale="")}let q=A.get(y);q&&(A.delete(y),clearTimeout(q.timer),t.deleteTexture(q.pic.tex));let U=g.get(y);U&&(g.delete(y),t.deleteTexture(U.back.tex),t.deleteTexture(U.front.tex))},wake:Pe,light:(y,v)=>{y.button===!0||v?.press?at(y,void 0,void 0,void 0,v?.on,v?.press===!0&&y.button!==!0,v?.brief):at(y,void 0,void 0,v?.on??Ye(y)??void 0,void 0,!1,v?.brief)},lit:y=>(tt.get(y)?.glow.x??0)>.004||(ke.get(y)?.glow.x??0)>.004,drive:y=>(En.add(y),F?be():Pe(),()=>void En.delete(y)),resolveColor:ge}}function jn(){return typeof window>"u"?null:(Ss===void 0&&(Ss=Ew()),Ss)}var go,Bt,Ta,yw,ks,Qd,Dt,dn,en,Mr,gr,Ir,Ca,xw,Rl,Ms,Jd,it,ln,Oe,le,kt,br,bo,Sw,qo,Zd,kw,Mw,Ss,qr=jt(()=>{go={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Bt={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Ta={...go,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},yw={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ks={...go,stack:3.5,hold:.5},Qd={...Ta,stack:ks.stack,hold:ks.hold},Dt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},dn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},en={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Mr={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};gr={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Ir=new WeakSet,Ca={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},xw="default",Rl=e=>e??xw,Ms=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;Jd={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},it={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},ln={open:.94,openBounce:.18,close:.56,closeBounce:.1,lead:1.6,follow:1.4,round:.34,roundFrom:.35,roundUntil:.8,labelFrom:.02,labelTo:.3,labelBlur:3,contentFrom:.4,contentTo:.9,closeFade:.12,contentBlur:6,frostFrom:0,frostTo:.3},Oe=(e,t,n)=>e+(t-e)*n,le=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),kt=(e,t,n)=>{let r=le((n-e)/(t-e));return r*r*(3-2*r)},br=(e,t,n)=>[Oe(e[0],t[0],n),Oe(e[1],t[1],n),Oe(e[2],t[2],n)],bo=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Sw=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);qo=120,Zd=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],kw=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Mw=`#version 300 es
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
`});var ec={};ws(ec,{announce:()=>Jl,prepareAnnouncements:()=>Hy,setAnnouncer:()=>_y});function _y(e){Vs=e}function Ql(e,t){let n=tp.get(e);n||tp.set(e,n={});let r=n[t];if(r?.isConnected)return r;let o=e.createElement("div");return o.setAttribute("role",t==="assertive"?"alert":"status"),o.setAttribute("aria-live",t),o.setAttribute("aria-atomic","true"),o.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),o.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(o),n[t]=o,o}function Hy(e){Vs||!e.body||(Ql(e,"polite"),Ql(e,"assertive"))}function Jl(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(Vs)return Vs(e,t);if(!n?.body)return;let r=Ql(n,t);r.textContent="",clearTimeout(np[t]),np[t]=setTimeout(()=>{r.textContent=e},100)}var tp,Vs,np,qs=jt(()=>{tp=new WeakMap,np={}});function Qr(e,t,n){let r=e.style.getPropertyValue(t),o=e.style.getPropertyPriority(t);e.style.setProperty(t,n);let a=e.style.getPropertyValue(t);return()=>{e.style.getPropertyValue(t)===a&&(r?e.style.setProperty(t,r,o):e.style.removeProperty(t))}}function lc(e){if(!(typeof CSS>"u"||!CSS.registerProperty)){for(let t of e)if(!Mp.has(t)){Mp.add(t);try{CSS.registerProperty({name:t,syntax:"*",inherits:!1})}catch{}}}}function Tp(e){if(sc.has(e))return sc.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return sc.set(e,n),n}function ea(e,t,n){if(!e.head)return;let r=e.defaultView;Tp(e)===""&&r&&"adoptedStyleSheets"in e?Qy(e,r,t,n):Zy(e,t,n)}function Zy(e,t,n){let r=e.getElementById(t);if(r){if(ic.get(r)===n)return;r.textContent!==n&&(r.textContent=n),ic.set(r,n);return}let o=e.createElement("style");o.id=t;let a=Tp(e);a&&(o.nonce=a),o.textContent=n,ic.set(o,n);let s=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');s.length?s[s.length-1].after(o):e.head.prepend(o)}function Qy(e,t,n,r){let o=Ep().get(e);o||Ep().set(e,o=new Map);let a=o.get(n);a||o.set(n,a={sheet:new t.CSSStyleSheet,css:""}),a.css!==r&&(a.sheet.replaceSync(r),a.css=r),e.adoptedStyleSheets.includes(a.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,a.sheet])}function cc(e){ea(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}function $a(e){typeof window>"u"||(performance.getEntriesByType("paint").length?Ba?Ba.push(e):(Ba=[e],(window.requestIdleCallback??setTimeout)(()=>{let t=Ba;Ba=void 0,t.forEach(n=>n())})):e())}function Cp(e){let t,n=requestAnimationFrame(()=>{t=setTimeout(e)});return()=>{cancelAnimationFrame(n),clearTimeout(t)}}var Mp,Ep,sc,ic,Ba,Jr=jt(()=>{Mp=new Set;Ep=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,sc=new WeakMap;ic=new WeakMap});function nt(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function eo(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var Un=jt(()=>{});function pi(){return In&&(/iP(hone|ad|od)/.test(navigator.platform)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}function Ao(e){return!!e&&In&&getComputedStyle(e).direction==="rtl"}var In,Br=jt(()=>{In=typeof window<"u"&&typeof document<"u"});function qa(e,t=!1){return e==="start"?t?"right":"left":e==="end"?t?"left":"right":e}var Ei,Ti=jt(()=>{Ei={top:"bottom",bottom:"top",left:"right",right:"left"}});function Ai(e){return e.towardMore?!e.atLargest&&e.expandOnScroll?"sheet":"scroll":e.scrollAtStart?"sheet":"scroll"}var iu=jt(()=>{});function $1(e,t){return e*t/(1-t)}function lu(e){let{extent:t,velocity:n,candidates:r}=e;if(Math.abs(n)<e.minFlingVelocity)return zr(r,t);let o=t+$1(n,e.rate),a=z1(r,t,Math.sign(n)),s=zr(r,o);return(n>0?r[s]<=t+.5:r[s]>=t-.5)&&a!==-1&&(s=a),!e.skipSnapPoints&&a!==-1&&(s=n>0?Math.min(s,a):Math.max(s,a)),s}function zr(e,t){let n=0;for(let r=1;r<e.length;r++)Math.abs(e[r]-t)<Math.abs(e[n]-t)&&(n=r);return n}function z1(e,t,n){if(n>0)return e.findIndex(r=>r>t+.5);for(let r=e.length-1;r>=0;r--)if(e[r]<t-.5)return r;return-1}var Li=jt(()=>{});function uu(e,t,n=cu){return e<=0?0:(1-1/(e*n/t+1))*t}function Pi(e,t,n=cu){return e<=0?0:(1/(1-Math.min(e/t,.999999))-1)*t/n}function Kh(e,t,n=cu){if(e<=0)return 1;let r=e*n/t+1;return n/(r*r)}var cu,Yh=jt(()=>{cu=.55});function ua(e,t,n,r){let o=2*Math.PI/(e*1e3),a=t;return Math.abs(a-1)<1e-6?W1(o,n,r):a<1?G1(o,a,n,r):_1(o,a,n,r)}function G1(e,t,n,r){let o=t*e,a=e*Math.sqrt(1-t*t),s=(r+o*n)/a;return{position:i=>Math.exp(-o*i)*(n*Math.cos(a*i)+s*Math.sin(a*i)),velocity:i=>{let l=Math.cos(a*i),c=Math.sin(a*i);return Math.exp(-o*i)*((s*a-o*n)*l-(n*a+o*s)*c)}}}function W1(e,t,n){let r=n+e*t;return{position:o=>Math.exp(-e*o)*(t+r*o),velocity:o=>Math.exp(-e*o)*(r-e*(t+r*o))}}function _1(e,t,n,r){let o=Math.sqrt(t*t-1),a=-e*(t+o),s=-e*(t-o),i=(r-a*n)/(s-a),l=n-i;return{position:c=>i*Math.exp(s*c)+l*Math.exp(a*c),velocity:c=>i*s*Math.exp(s*c)+l*a*Math.exp(a*c)}}function Fi(e,{positionTolerance:t=.5,velocityTolerance:n=.02,step:r=1,limit:o=1e4}={}){for(let a=0;a<=o;a+=r)if(Math.abs(e.position(a))<=t&&Math.abs(e.velocity(a))<=n)return a;return o}function Oi(e,t,n,r,o=1e3/120){let a=n-t;if(Math.abs(a)<1e-6)return"linear";let s=[];for(let i=0;i<r;i+=o)s.push(H1(1+e.position(i)/a));return s.push("1"),`linear(${s.join(", ")})`}function H1(e){return String(Math.round(e*1e4)/1e4)}var Di=jt(()=>{});function An(e,t){return{phase:"idle",extent:e,restingIndex:t}}function Ii(e,t,n){switch(t.type){case"down":return V1(e,t,n);case"move":return q1(e,t,n);case"up":return Y1(e,t,n);case"settled":return j1(e);case"rest":return Z1(e,t,n);case"snap-to":return Q1(e,t,n);case"nudge":return J1(e,t,n);case"close":return Oo(e,n,{targetIndex:-1,motion:du(e,t.time),time:t.time,reason:"imperative",outcome:{type:"dismiss",reason:"imperative"}})}}function du(e,t){if(e.phase!=="settling")return{extent:e.extent,velocity:0};let n=ua(e.response,e.dampingRatio,e.from-e.to,e.velocity),r=Math.max(0,t-e.startTime);return{extent:e.to+n.position(r),velocity:n.velocity(r)}}function V1(e,t,n){let r=t.pointer==="mouse"?n.physics.mouseSlop:n.physics.touchSlop;if(e.phase==="idle"&&e.restingIndex>=0)return{state:{...e,phase:"pending",originX:t.x,originY:t.y,slop:r},effects:dr};if(e.phase!=="settling")return{state:e,effects:dr};let{extent:o}=du(e,t.time);return{state:{phase:"dragging",extent:o,restingIndex:e.restingIndex,anchorY:t.y,anchorExtent:e2(o,n),lastY:t.y,isScrollingContent:!1},effects:[{type:"move",extent:o}]}}function q1(e,t,n){return e.phase==="pending"?X1(e,t,n):e.phase==="scrolling"&&n.contentScroll?n.contentScroll.move(e,t):e.phase==="dragging"?K1(e,t,n):{state:e,effects:dr}}function X1(e,t,n){let r=t.x-e.originX,o=t.y-e.originY;if(Math.max(Math.abs(r),Math.abs(o))<e.slop)return{state:e,effects:dr};if(Math.abs(r)>Math.abs(o))return{state:An(e.extent,e.restingIndex),effects:dr};let a=n.contentScroll?.claim(e,t,o<0,n);if(a)return{state:a,effects:dr};let s={...fu(e,e.originY+Math.sign(o)*e.slop),lastY:t.y},i=jh(s.anchorExtent+(s.anchorY-t.y),n);return{state:{...s,extent:i},effects:[{type:"move",extent:i}]}}function fu(e,t){return{phase:"dragging",extent:e.extent,restingIndex:e.restingIndex,anchorY:t,anchorExtent:e.extent,lastY:t,isScrollingContent:!1}}function K1(e,t,n){let r=e.lastY-t.y,o=e.isScrollingContent?{anchorY:e.lastY,anchorExtent:e.extent}:e,a=o.anchorExtent+(o.anchorY-t.y),s=n.contentScroll?.drag(e,t,r,a,n);if(s)return s;let i=jh(a,n);return{state:{...e,anchorY:o.anchorY,anchorExtent:o.anchorExtent,extent:i,lastY:t.y,isScrollingContent:!1},effects:[{type:"move",extent:i}]}}function Y1(e,t,n){if(e.phase==="pending"||e.phase==="scrolling")return{state:An(e.extent,e.restingIndex),effects:dr};if(e.phase!=="dragging")return{state:e,effects:dr};let r=n.contentScroll?.release(e,t,n);if(r)return r;let o=-t.velocity*t2(e.extent,n),a=[0,...Zh(n)],s=n.physics,i={candidates:a,rate:s.projectionRate,minFlingVelocity:s.minFlingVelocity,skipSnapPoints:s.skipSnapPoints},l=lu({...i,extent:e.extent,velocity:o}),c={motion:{extent:e.extent,velocity:o},time:t.time,reason:"swipe"};if(n.dismissible)return l>0?Oo(e,n,{...c,targetIndex:l-1}):Oo(e,n,{...c,targetIndex:-1,outcome:{type:"dismiss",reason:"swipe"}});let u=e.anchorExtent+(e.anchorY-e.lastY),f=lu({...i,extent:u,velocity:-t.velocity})===0,d=Math.max(0,l-1);return f?Oo(e,n,{...c,targetIndex:0,outcome:{type:"attempt-dismiss",reason:"swipe"}}):Oo(e,n,{...c,targetIndex:d})}function j1(e){return e.phase!=="settling"?{state:e,effects:dr}:{state:An(e.to,e.targetIndex),effects:dr}}function Z1(e,t,n){if(t.extent<1&&n.dismissible)return{state:An(0,-1),effects:[{type:"dismiss",reason:"swipe"}]};let r=zr(Zh(n),t.extent),o=r===e.restingIndex?[]:[{type:"snap",id:n.snapPoints[r].id,reason:"swipe"}];return{state:An(t.extent,r),effects:o}}function Q1(e,t,n){let r=n.snapPoints.findIndex(o=>o.id===t.id);return r===-1||e.phase==="dragging"?{state:e,effects:dr}:Oo(e,n,{targetIndex:r,motion:du(e,t.time),time:t.time,reason:t.reason})}function J1(e,t,n){return e.phase!=="idle"||e.restingIndex<0?{state:e,effects:dr}:Oo(e,n,{targetIndex:e.restingIndex,motion:{extent:e.extent,velocity:-U1},time:t.time,reason:"imperative"})}function Oo(e,t,n){let{targetIndex:r,motion:o,time:a,reason:s}=n,i=t.physics,l=r<0?0:t.snapPoints[r].extent,u=Math.abs(o.velocity)>=i.minFlingVelocity?i.momentumDampingRatio:i.dampingRatio,f={phase:"settling",extent:o.extent,restingIndex:e.restingIndex,targetIndex:r,from:o.extent,to:l,velocity:o.velocity,response:i.response,dampingRatio:u,startTime:a},d=[{type:"settle",from:o.extent,to:l,velocity:o.velocity,response:i.response,dampingRatio:u}];return r>=0&&r!==e.restingIndex&&d.push({type:"snap",id:t.snapPoints[r].id,reason:s}),n.outcome&&d.push(n.outcome),{state:f,effects:d}}function jh(e,t){let n=da(t),{coefficient:r,dimension:o}=pu(t);if(e>n)return n+uu(e-n,o,r);if(t.dismissible)return Math.max(0,e);let a=t.snapPoints[0].extent;return e<a?a-uu(a-e,o,r):e}function e2(e,t){let n=da(t),{coefficient:r,dimension:o}=pu(t);if(e>n)return n+Pi(e-n,o,r);let a=t.snapPoints[0].extent;return!t.dismissible&&e<a?a-Pi(a-e,o,r):e}function pu(e){return{coefficient:e.physics.rubberBand,dimension:e.physics.rubberBandDimension??e.dimension}}function t2(e,t){let{coefficient:n,dimension:r}=pu(t),o=da(t),a=t.snapPoints[0].extent,s=e>o?e-o:!t.dismissible&&e<a?a-e:0;return s<=0?1:Kh(Pi(s,r,n),r,n)}function da(e){return e.snapPoints[e.snapPoints.length-1].extent}function Zh(e){return e.snapPoints.map(t=>t.extent)}var dr,U1,Ni=jt(()=>{Li();Yh();Di();dr=[],U1=1});var Qh,Jh,eg=jt(()=>{iu();Ni();Qh=[],Jh={claim(e,t,n,r){if(!(!t.scroll||Ai({towardMore:n,scrollAtStart:t.scroll.atStart,atLargest:e.extent>=da(r)-.5,expandOnScroll:r.expandOnScroll})!=="scroll"))return{phase:"scrolling",extent:e.extent,restingIndex:e.restingIndex,lastY:t.y}},move(e,t){return t.y>e.lastY&&t.scroll?.atStart?{state:fu(e,t.y),effects:Qh}:{state:{...e,lastY:t.y},effects:Qh}},drag(e,t,n,r,o){let a=t.scroll;if(!a)return;if(e.isScrollingContent&&(n>0?!a.atEnd:!a.atStart)){let c=[{type:"scroll",delta:n}];return{state:{...e,lastY:t.y},effects:c}}let s=da(o);if(!(n>0&&r>s&&e.extent<=s&&!a.atEnd))return;let i=[{type:"scroll",delta:r-s}];return e.extent!==s&&i.unshift({type:"move",extent:s}),{state:{...e,extent:s,anchorY:t.y,anchorExtent:s,lastY:t.y,isScrollingContent:!0},effects:i}},release(e,t,n){if(!e.isScrollingContent)return;let r=n.snapPoints.length-1,o=[{type:"fling-scroll",velocity:-t.velocity}];return e.restingIndex!==r&&o.push({type:"snap",id:n.snapPoints[r].id,reason:"swipe"}),{state:An(e.extent,r),effects:o}}}});var Bi,tg=jt(()=>{Bi={ios:{response:.34,dampingRatio:1,momentumDampingRatio:.88,projectionRate:.99,minFlingVelocity:.5,skipSnapPoints:!0,rubberBand:1.9,rubberBandDimension:24,touchSlop:8,mouseSlop:4,dim:.2,velocityHorizon:70}}});function n2(e){return String(e)}function r2(e,t){if(typeof e=="number")return e<=1?e*t.container:e;if(e==="content")return t.content;let n=parseFloat(e);return e.endsWith("rem")?n*t.rootFontSize:e.endsWith("%")?n/100*t.container:e.endsWith("px")?n:NaN}function ng(e,t){let n=e.map((o,a)=>({value:o,index:a,extent:Math.min(r2(o,t),t.content)})).filter(o=>o.extent>0).sort((o,a)=>o.extent-a.extent||o.index-a.index),r=[];for(let o of n){let a=n2(o.value),s=r[r.length-1];if(s&&o.extent-s.extent<1){s.ids.push(a),o.index>s.index&&Object.assign(s,{id:a,value:o.value,index:o.index}),s.extent=Math.max(s.extent,o.extent);continue}r.push({id:a,value:o.value,extent:Math.round(o.extent*100)/100,ids:[a],index:o.index})}return r.map(({index:o,...a})=>a)}function Do(e,t){if(t==null)return-1;let n=String(t);return e.findIndex(r=>r.ids.includes(n))}function rg(e,t,n){let r=Do(e,n),o=Do(e,t);return r>=0&&o>=0&&o<=r}var og=jt(()=>{});function o2(e,t,n){let r=Math.max(0,t.layoutHeight-t.offsetTop-t.height);return Math.abs(t.height-t.layoutHeight)<=1&&ag.set(e,t.scale),n>0?Math.round(Math.min(n,r)):t.scale>(ag.get(e)??1)+.01?0:Math.round(r)}function sg(e,t){let n=e.ownerDocument.defaultView,r=n?.visualViewport;if(!n||!r)return()=>{};let o=null,a=l=>{let c=o2(n,l,0),u=o!==null&&c!==o;o=c,u&&t?.before(),e.style.setProperty("--keyboard-inset",`${c}px`),e.style.setProperty("--visual-viewport-height",`${Math.round(l.height)}px`),c>0?e.setAttribute("data-keyboard",""):e.removeAttribute("data-keyboard"),u&&t?.after()},s=i2.get(n);a(s&&s.layoutHeight-s.offsetTop-s.height<=1?s:ig(n,r));let i=s2(n,r,a);return()=>{i(),e.style.removeProperty("--keyboard-inset"),e.style.removeProperty("--visual-viewport-height"),e.removeAttribute("data-keyboard")}}function ig(e,t){return{width:t.width,layoutHeight:e.innerHeight,height:t.height,offsetTop:t.offsetTop,scale:t.scale}}function a2(e,t){let n=new Set,r=s=>{let i=ig(e,t);for(let l of n)l(i,s)};t.addEventListener("resize",r),t.addEventListener("scroll",r);let a={followers:n,stop:()=>{t.removeEventListener("resize",r),t.removeEventListener("scroll",r),mu.delete(t)}};return mu.set(t,a),a}function s2(e,t,n){let{followers:r,stop:o}=mu.get(t)??a2(e,t);return r.add(n),()=>{r.delete(n)&&!r.size&&o()}}var ag,mu,i2,lg=jt(()=>{ag=new WeakMap;mu=new WeakMap;i2=new WeakMap});function hu(e,t){return qa(e,e==="start"||e==="end"?Ao(t):!1)}function Io(e,t,n,r){let o=Gr(e);return r.y=(o?n:t)*cg(e),r.x=o?t:n,r}function Xa(e,t){let n=`${Math.round(t*cg(e)*100)/100}px`;return Gr(e)?`0 ${n}`:`${n} 0`}function ug(e,t){return Gr(t)?e.offsetHeight:e.offsetWidth}function dg(e,t,n){let r=gu(e,t,n);if(!r)return null;let{start:o,end:a}=c2(r,n);return{atStart:o,atEnd:a,area:r}}function gu(e,t,n){let r=t.ownerDocument.defaultView;if(!r||!(e instanceof Element)||!t.contains(e))return null;let o=Gr(n);for(let a=e;a&&a!==t.parentElement;a=a.parentElement){if(!(o?a.scrollHeight>a.clientHeight+1:a.scrollWidth>a.clientWidth+1)||!(a instanceof HTMLElement))continue;let i=o?r.getComputedStyle(a).overflowY:r.getComputedStyle(a).overflowX;if(/auto|scroll/.test(i))return a}return null}function l2(e,t){if(Gr(t)){let a=e.scrollHeight-e.clientHeight;return{position:t==="bottom"?e.scrollTop:a-e.scrollTop,max:a}}let n=e.scrollWidth-e.clientWidth,r=Math.abs(e.scrollLeft),o=Ao(e)?n-r:r;return{position:t==="right"?o:n-o,max:n}}function c2(e,t){let{position:n,max:r}=l2(e,t);return{start:n<=.5,end:n>=r-1}}function bu(e,t,n){if(Gr(t))e.scrollTop+=t==="bottom"?n:-n;else{let r=t==="right"?n:-n;e.scrollLeft+=Ao(e)?-r:r}}var Gr,cg,vu=jt(()=>{Br();Ti();Gr=e=>e==="bottom"||e==="top",cg=e=>e==="bottom"||e==="right"?1:-1});function zi(e,t){e.requestAnimationFrame(()=>e.requestAnimationFrame(t))}function Gi(e){return e==="bottom"?-lo:-32}function Wi(e,t){let n=[];for(let r=0;r<e.duration;r+=1e3/60)n.push(t(e.extentAt(r)));return n.push(t(e.extentAt(e.duration))),n}function No(e,t){let n=Object.entries(t).map(([r,o])=>Qr(e,r,o));return()=>n.forEach(r=>r())}var $i,lo,fg,pg,_i=jt(()=>{Jr();$i=1e3;lo=120;fg=200,pg=150});function mg(e,t,n=-1){let r=n<0?0:t[n],o=n<0?t[0]:t[n+1];return o===void 0||o<=r?e>r?1:0:wu((e-r)/(o-r))}function hg(e,t){let n=t[t.length-1],r=t.length>1?t[t.length-2]:0;return n<=r?e>=n?1:0:wu((e-r)/(n-r))}function gg(e,t){let n=t[t.length-1];return n>0?wu(e/n):0}var wu,bg=jt(()=>{wu=e=>Math.max(0,Math.min(1,e))});function Sg(e){let t=e.defaultView?.CSS;if(!(xu.has(e)||!t?.registerProperty)){xu.add(e);for(let n of yu)try{t.registerProperty({name:n,syntax:"<number>",inherits:!1,initialValue:"0"})}catch{}}}function kg(){typeof document<"u"&&!xu.has(document)&&$a(()=>Sg(document))}function Mg(e){Sg(e.sheet.ownerDocument);let t=[1],n=-1,r=[],o=new Map,a={dim:0,progress:0,expand:0},s;function i(A){t=A.snapExtents.length?A.snapExtents:[1],n=A.undimmedIndex}function l(A,B=a){return B.dim=Hi(mg(A,t,n)),B.progress=Hi(gg(A,t)),B.expand=Hi(hg(A,t)),B}let c=!1;function u(A,{rest:B=!1}={}){if(!c){g(),l(A),f(a.dim),w(e.sheet,a),p(a.progress);for(let $ of e.outlets())w($.el,a),$.keyframes&&k($,a.expand,B);B&&e.themeColor?.(a.dim)}}function f(A){let B=e.backdrop();B&&(B.style.opacity=String(A));let $=d();$&&($.currentTime=A*1e3)}function d(){return!e.dimmed||s||(s=e.dimmed.animate({opacity:[0,1]},{...wg,duration:1e3,fill:"both"}),s.pause(),s.currentTime=0),s}function p(A){let B=e.ancestors();for(let $=0;$<B.length;$++)B[$].style.setProperty("--drawer-stack",String($+A))}function w(A,{dim:B,progress:$,expand:T}){A.style.setProperty("--drawer-progress",String($)),A.style.setProperty("--drawer-dim",String(B)),A.style.setProperty("--drawer-expand",String(T))}function k(A,B,$){let T=o.get(A.el);T||(T=A.el.animate(yg(A.keyframes),{duration:1e3,fill:"both"}),T.pause(),o.set(A.el,T)),T.currentTime=B*1e3,$&&(T.commitStyles?.(),T.cancel(),o.delete(A.el))}function E(A){if(c)return;if(g(),S(),!Ka())return u(A.type==="settle"?A.extentAt(A.duration):0,{rest:!0});let B=x(A);d();let $=A.type==="settle"?{duration:Math.max(1,A.duration),fill:"both"}:{timeline:A.timeline,fill:"both"},T=(_,V,P,X)=>{let H=_.animate(V,{...$,...X,easing:u2(P)});A.type==="settle"&&(H.startTime=A.startTime),r.push(H)},O=e.backdrop();O&&T(O,{opacity:[0,1]},B.dim),e.dimmed&&T(e.dimmed,{opacity:[0,1]},B.dim,wg),b(e.sheet,B,T),e.ancestors().forEach((_,V)=>T(_,{"--drawer-stack":[V,V+1]},B.progress));for(let _ of e.outlets())b(_.el,B,T),_.keyframes&&T(_.el,yg(_.keyframes),B.expand);if(A.type!=="settle")return;let G=A.extentAt(A.duration);m(G);let K=r;K[0]&&(K[0].onfinish=()=>r===K&&g())}function b(A,B,$){$(A,{"--drawer-progress":[0,1]},B.progress),$(A,{"--drawer-dim":[0,1]},B.dim),$(A,{"--drawer-expand":[0,1]},B.expand)}function m(A){let B=l(A,{dim:0,progress:0,expand:0});f(B.dim),w(e.sheet,B),p(B.progress);for(let $ of e.outlets())if(w($.el,B),!!$.keyframes)for(let[T,O]of Object.entries($.keyframes)){let G=O[B.expand>=.5?O.length-1:0];$.el.style.setProperty(xg(T),String(G))}e.themeColor?.(B.dim)}function x(A){let B={dim:[],progress:[],expand:[]},$={dim:0,progress:0,expand:0},T=A.type==="settle"?Math.max(2,Math.ceil(A.duration/vg)+1):61;for(let O=0;O<T;O++){let G=O/(T-1),K=A.type==="settle"?A.extentAt(Math.min(A.duration,O*vg)):A.extentAt(G);l(K,$),B.dim.push($.dim),B.progress.push($.progress),B.expand.push($.expand)}return B}function C(A){for(let B of r)B.startTime=A}function g(){if(r.length){for(let A of r)A.cancel();r=[]}}function S(){for(let A of o.values())A.cancel();o.clear()}function I(){c=!0,g(),S(),e.backdrop()?.style.removeProperty("opacity"),s?.cancel();for(let A of yu.slice(0,3))e.sheet.style.removeProperty(A);for(let A of e.outlets()){for(let B of yu.slice(0,3))A.el.style.removeProperty(B);for(let B of Object.keys(A.keyframes??{}))A.el.style.removeProperty(xg(B))}}return{configure:i,compute:l,apply:u,play:E,sync:C,follow:E,stop:g,destroy:I}}function u2(e){return`linear(${e.map(Hi).join(", ")})`}function xg(e){return e.startsWith("--")?e:e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}var vg,yu,xu,Ka,Hi,wg,yg,Ya=jt(()=>{bg();Jr();vg=1e3/60,yu=["--drawer-progress","--drawer-dim","--drawer-expand","--drawer-stack"],xu=new WeakSet;Ka=()=>typeof CSS<"u"&&CSS.supports("animation-timing-function","linear(0, 1)"),Hi=e=>Math.round(e*1e4)/1e4;wg={pseudoElement:"::backdrop"};yg=e=>e});function f2(e,t,n=0,r=e.length){let o=r-n;if(o<2)return 0;let a=e[r-1];if(o<4)return Eg(e,t,n,r);let s=0,i=0,l=0,c=0,u=0,f=0,d=0,p=0;for(let E=n;E<r;E++){let b=e[E]-a,m=t[E],x=b*b;s+=1,i+=b,l+=x,c+=x*b,u+=x*x,f+=m,d+=m*b,p+=m*x}let w=s*(l*u-c*c)-i*(i*u-c*l)+l*(i*c-l*l);return Math.abs(w)<1e-9?Eg(e,t,n,r):(s*(d*u-c*p)-f*(i*u-c*l)+l*(i*p-d*l))/w}function Eg(e,t,n,r){let o=0,a=0,s=r-n;for(let c=n;c<r;c++)o+=e[c]/s,a+=t[c]/s;let i=0,l=0;for(let c=n;c<r;c++){let u=e[c]-o;i+=u*(t[c]-a),l+=u*u}return l>0?i/l:0}function Tg(e={}){let{horizon:t,staleAfter:n,maxSpeed:r,capacity:o}={...d2,...e},a=new Float64Array(o),s=new Float64Array(o),i=new Float64Array(o),l=new Float64Array(o),c=0,u=-1;function f(w,k){c>0&&w<=a[u]||(u=(u+1)%o,a[u]=w,s[u]=k,c=Math.min(c+1,o))}function d(w){if(c<2)return 0;let k=a[u];if(w-k>n)return 0;let E=0;for(let m=c-1;m>=0;m--){let x=(u-m+o)%o;k-a[x]>t||(i[E]=a[x],l[E]=s[x],E++)}let b=f2(i,l,0,E);return Math.max(-r,Math.min(r,b))}function p(){c=0,u=-1}return{add:f,velocity:d,reset:p}}var d2,Cg=jt(()=>{d2={horizon:70,staleAfter:40,maxSpeed:8,capacity:20}});function p2(e,t,n){Ag.add(t);let r=e.ownerDocument.defaultView??window,o=t.pointerId,a=0,s=!1,i={x:0,y:0,movementX:0,movementY:0,locked:!1,event:t},l=t.clientX,c=t.clientY,u=!n.threshold&&!n.onStart,f=!1,d=()=>{try{e.setPointerCapture(o)}catch{}};n.threshold||d();let p=()=>e.ownerDocument.pointerLockElement===e,w=()=>{a=0,s&&(s=!1,n.onMove(i),i.movementX=0,i.movementY=0)},k=S=>{if(S.pointerId!==o)return;if(S.pointerType==="mouse"&&S.buttons===0)return g(S,!1);if(!u){let A=n.threshold??0,B=Math.abs(S.clientX-t.clientX),$=Math.abs(S.clientY-t.clientY);if(A&&B<A&&$<A)return;if(u=!0,n.onStart?.(S)===!1)return C();A&&d(),n.cancelOnEscape&&e.ownerDocument.addEventListener("keydown",m,!0)}!f&&Pg(S.clientX-t.clientX,S.clientY-t.clientY)&&(f=!0,n.lock&&t.pointerType==="mouse"&&h2(e));let I=p();i.movementX+=I?S.movementX:S.clientX-l,i.movementY+=I?S.movementY:S.clientY-c,i.x=l=S.clientX,i.y=c=S.clientY,i.locked=I,i.event=S,s=!0,a||=r.requestAnimationFrame(w)},E=S=>{S.pointerId===o&&(f&&ja(e.ownerDocument),g(S,!1))},b=S=>{S.pointerId===o&&g(S,!0)},m=S=>{S.key==="Escape"&&(S.preventDefault(),S.stopPropagation(),f&&ja(e.ownerDocument,!0,o),g(i.event,!0))},x=[["pointermove",k],["pointerup",E],["pointercancel",b]];for(let[S,I]of x)e.ownerDocument.addEventListener(S,I);u&&n.cancelOnEscape&&e.ownerDocument.addEventListener("keydown",m,!0);function C(){a&&r.cancelAnimationFrame(a),a=0;for(let[S,I]of x)e.ownerDocument.removeEventListener(S,I);e.ownerDocument.removeEventListener("keydown",m,!0),e.hasPointerCapture?.(o)&&e.releasePointerCapture(o),p()&&e.ownerDocument.exitPointerLock()}function g(S,I){w(),C(),n.onEnd(S,I)}return C}function Lg(e){let t;e?.(()=>t?.cancel());let n={accepts(r){return r.button!==0||m2(r)||r.defaultPrevented?!1:(t&&t.down!==r&&t.down.pointerType===r.pointerType&&t.cancel(),!t)},start(r,o,a){let s=()=>{t===c&&(t=void 0)},i=a.onStart,l=p2(r,o,{...a,onStart:i&&(u=>{let f=i(u);return f===!1&&s(),f}),onEnd(u,f){s(),a.onEnd(u,f)}}),c={down:o,cancel(){s(),l(),a.onEnd(o,!0)}};t=c},startOnMove(r,o,{pick:a,onTap:s,...i}){let l=r.ownerDocument,c=p=>p.pointerId===o.pointerId,u=()=>{f.forEach(p=>p()),t===d&&(t=void 0)},f=[nt(l,"pointermove",p=>{if(!c(p))return;let w=a(p);w!==void 0&&(u(),w&&n.start(r,p,{...i,onEnd(k,E){let b=m=>Pg(k.clientX-m.clientX,k.clientY-m.clientY);!E&&b(o)&&!b(p)&&ja(l),i.onEnd(k,E)}}))}),nt(l,"pointerup",p=>{c(p)&&(u(),s?.(p))}),nt(l,"pointercancel",p=>c(p)&&u())],d={down:o,cancel:u};t=d},cancel:()=>t?.cancel()};return n}function Pg(e,t){return Math.abs(e)>=Rg||Math.abs(t)>=Rg}function h2(e){if(typeof e.requestPointerLock=="function")try{let t=e.requestPointerLock();t instanceof Promise&&t.catch(()=>{})}catch{}}function ja(e,t=!1,n){let r=e.defaultView??window,o=c=>n===void 0||!("pointerId"in c)||c.pointerId===n,a=c=>{o(c)&&(c.preventDefault(),c.stopPropagation(),e.removeEventListener("click",a,!0))},s=()=>{e.removeEventListener("click",a,!0),e.removeEventListener("pointerdown",i,!0),e.removeEventListener("pointerup",l,!0),e.removeEventListener("pointercancel",l,!0)},i=c=>o(c)&&s(),l=c=>o(c)&&r.setTimeout(s);if(e.addEventListener("click",a,!0),e.addEventListener("pointerdown",i,!0),!t)return r.setTimeout(s);e.addEventListener("pointerup",l,!0),e.addEventListener("pointercancel",l,!0)}var Ag,Ui,m2,Rg,Su=jt(()=>{Un();Ag=new WeakSet,Ui=e=>Ag.has(e),m2=e=>!e.isPrimary&&e.pointerType!=="mouse"&&e.pointerType!=="";Rg=3});function Fg(e){let{sheet:t}=e,n=t.ownerDocument,r=n.defaultView??window,o=An(0,-1),a=0,s=null,i=0,l=0,c=null,u=null,f=null,d=null,p=null,w=null,k=null,E=!1,b=!1,m=null,x=null,C=null,g={x:0,y:0},S=Tg({horizon:e.config().physics.velocityHorizon}),I=[nt(n,"touchstart",W,{capture:!0,passive:!0}),nt(n,"touchmove",j,{capture:!0,passive:!1}),nt(n,"touchend",se,{capture:!0,passive:!0}),nt(n,"touchcancel",se,{capture:!0,passive:!0}),nt(t,"pointerdown",h)],A=!1;function B(F){A||(t.style.translate=Xa(e.side(),e.size()-F),a=F)}function $(F,Z){if(A)return;let N=Ii(o,F,e.config());o=N.state;let ve="time"in F?F.time:performance.now();for(let ge of N.effects)T(ge,ve,Z);let fe=o.phase==="dragging";fe!==E&&(E=fe,e.onDragChange(E))}function T(F,Z,N){switch(F.type){case"move":c?(_(),B(F.extent),e.onFrame(F.extent)):(s=F.extent,P());return;case"settle":return O(F,Z);case"scroll":return i+=F.delta,P();case"fling-scroll":return p&&(d={velocity:F.velocity,startTime:Z,startScroll:0,area:p}),P();case"snap":return x=F.id,e.onSnap(F.id,F.reason,N);case"dismiss":return F.reason!=="swipe"?void 0:(f="swipe",e.onDismiss(N));case"attempt-dismiss":return e.onDismissAttempt(N)}}function O(F,Z){_(),s=null;let N=e.closedExtent(),ve=F.from<=0?N:F.from,fe=F.to<=0?N:F.to,ge=e.reducedMotion()&&(ve===N||fe===N),we=e.reducedMotion()?K(ve,fe,ge):G(ve,fe,F);if(B(ge?Math.max(fe,0):fe),Math.abs(fe-ve)<.5&&F.velocity===0||we.duration===0)return V();let Se=e.size(),ke=e.side();c=ge?t.animate({opacity:ve===N?[0,1]:[1,0]},{duration:we.duration,fill:"both"}):Math.abs(fe-ve)<1||!Ka()?t.animate({translate:Wi(we,Ye=>Xa(ke,Se-Ye))},{duration:we.duration,fill:"backwards"}):t.animate({translate:[Xa(ke,Se-ve),Xa(ke,Se-fe)]},{duration:we.duration,easing:we.easing,fill:"backwards"}),ge&&(u=c);let We=c;c.onfinish=()=>{c===We&&V()},c.startTime=Z,e.onMotion({type:"settle",extentAt:we.extentAt,startTime:Z,duration:we.duration})}function G(F,Z,N){let ve=ua(N.response,N.dampingRatio,F-Z,N.velocity),fe=Fi(ve);return{duration:fe,easing:Oi(ve,F,Z,fe),extentAt:ge=>Z+ve.position(ge)}}function K(F,Z,N){let ve=N?pg:fg,fe=ge=>1-(1-ge)**3;return{duration:ve,easing:"cubic-bezier(0.33, 1, 0.68, 1)",extentAt:ge=>F+(Z-F)*fe(Math.min(1,ge/ve))}}function _(){c?.cancel(),c=null,u&&(u.cancel(),u=null)}function V(){if(_(),$({type:"settled"}),o.phase==="idle"){if(o.restingIndex<0)return f=null,x=null,e.onRest(null);x=e.config().snapPoints[o.restingIndex].id,e.onRest(x)}}function P(){l||=r.requestAnimationFrame(X)}function X(F){l=0,i&&p&&(bu(p,e.side(),i),i=0),d&&H(F),s!==null&&(B(s),s=null,e.onFrame(a))}function H(F){if(!d)return;let Z=Math.max(0,F-d.startTime),N=d.velocity*(ku**Z-1)/Math.log(ku);bu(d.area,e.side(),N-d.startScroll),d.startScroll=N,Math.abs(d.velocity*ku**Z)<.01?d=null:P()}function de(F){return F instanceof Element&&F.closest(g2)!==null}function he(F){let Z=dg(F,t,e.side());return p=Z?.area??null,Z&&{atStart:Z.atStart,atEnd:Z.atEnd}}function W(F){let Z=m!==null&&Ui(m);if(m=null,w||F.touches.length>1||f||Z||!e.owns(F.target)||de(F.target))return;let N=F.changedTouches[0];w={id:N.identifier,originX:N.clientX,originY:N.clientY},d=null,S.reset(),Io(e.side(),N.clientX,N.clientY,g),S.add(F.timeStamp,g.y),$({type:"down",time:F.timeStamp,x:g.x,y:g.y,pointer:"touch"},F)}function j(F){let Z=M(F.changedTouches);if(!Z)return;Io(e.side(),Z.clientX,Z.clientY,g),S.add(F.timeStamp,g.y);let N=o.phase==="dragging",ve=he(F.target);if($({type:"move",time:F.timeStamp,x:g.x,y:g.y,scroll:ve},F),o.phase==="pending")return Q(F,Z,ve);o.phase==="dragging"&&(F.cancelable?F.preventDefault():!N&&p&&(p.style.overscrollBehavior="none"))}function Q(F,Z,N){if(!F.cancelable||!w)return;let ve=Io(e.side(),w.originX,w.originY,{x:0,y:0});if(Math.abs(g.y-ve.y)<Math.abs(g.x-ve.x))return;let fe=e.config().snapPoints.at(-1)?.extent??0;(N?Ai({towardMore:g.y<ve.y,scrollAtStart:N.atStart,atLargest:a>=fe-.5,expandOnScroll:e.config().expandOnScroll}):"sheet")==="sheet"&&F.preventDefault()}function se(F){if(!M(F.changedTouches))return;w=null,p&&p.style.removeProperty("overscroll-behavior");let Z=F.type==="touchcancel"?0:S.velocity(F.timeStamp);$({type:"up",time:F.timeStamp,velocity:Z},F)}function M(F){if(!w)return null;for(let Z=0;Z<F.length;Z++)if(F[Z].identifier===w.id)return F[Z];return null}function h(F){if(m=F,F.pointerType==="touch"||F.button!==0||k!==null||f)return;let Z=F.target;if(!e.owns(Z)||de(Z)||!(Z instanceof Element)||!e.canMouseDrag(Z))return;k=F.pointerId,b=!1,C=o.phase==="settling"&&o.targetIndex>=0?x:null,d=null,S.reset(),Io(e.side(),F.clientX,F.clientY,g),S.add(F.timeStamp,g.y),R=[nt(n,"pointermove",L,{capture:!0}),nt(n,"pointerup",Y,{capture:!0}),nt(n,"pointercancel",Y,{capture:!0})];let N=F.pointerType==="pen"?"pen":"mouse";$({type:"down",time:F.timeStamp,x:g.x,y:g.y,pointer:N},F)}let R=[];function L(F){if(F.pointerId!==k)return;if(m&&Ui(m))return ne(F,0,C);let Z=F.getCoalescedEvents?.();for(let N of Z?.length?Z:[F])S.add(N.timeStamp,Io(e.side(),N.clientX,N.clientY,g).y);if(Io(e.side(),F.clientX,F.clientY,g),$({type:"move",time:F.timeStamp,x:g.x,y:g.y,scroll:he(F.target)},F),!(o.phase!=="dragging"||b)){b=!0,n.getSelection()?.removeAllRanges(),t.style.userSelect="none";try{t.setPointerCapture(F.pointerId)}catch{}}}function Y(F){if(F.pointerId===k){if(m&&Ui(m))return ne(F,0,C);ne(F,F.type==="pointercancel"?0:S.velocity(F.timeStamp))}}function ne(F,Z,N=null){k=null,m=null,R.forEach(ge=>ge()),R=[],t.style.removeProperty("user-select");let ve=F.timeStamp,fe=e.config().snapPoints.findIndex(ge=>ge.id===N);N!==null&&fe>=0?(o=An(o.extent,fe),$({type:"snap-to",time:ve,id:N,reason:"imperative"})):$({type:"up",time:ve,velocity:Z},F),b&&ja(n)}return{open(F,Z){f=null,x=F,_();let N=e.config().snapPoints.findIndex(fe=>fe.id===F);if(!Z&&N>=0)return o=An(e.config().snapPoints[N].extent,N),B(o.extent),e.onRest(F);o=An(0,-1),B(e.closedExtent()),$({type:"snap-to",time:performance.now()+$i,id:F,reason:"imperative"});let ve=c;ve&&zi(r,fe=>{c!==ve||o.phase!=="settling"||(ve.startTime=fe,o={...o,startTime:fe},e.onMotionStart(fe))})},close(){let F=f;f="close",F||$({type:"close",time:performance.now()})},snapTo(F,Z){f!=="close"&&(f=null,$({type:"snap-to",time:performance.now(),id:F,reason:Z}))},nudge(){!f&&!e.reducedMotion()&&$({type:"nudge",time:performance.now()})},relayout(F,Z){let N=e.config().snapPoints;if(f||x===null||o.phase==="dragging"||o.phase==="pending")return B(a);let ve=N.findIndex(ke=>ke.id===x),fe=N.findIndex(ke=>ke.id===Z),ge=ve>=0?ve:fe>=0?fe:zr(N.map(ke=>ke.extent),a),{id:we,extent:Se}=N[ge];if(o.phase==="idle"&&(o=An(a,ve),F||Math.abs(Se-a)<.5))return o=An(Se,ge),B(Se),F?(we!==x&&T({type:"snap",id:we,reason:"content-resize"},performance.now()),e.onRest(we)):void 0;$({type:"snap-to",time:performance.now(),id:we,reason:"content-resize"})},target:()=>f?null:x,isMoving:()=>o.phase!=="idle",destroy(){A=!0,_(),l&&r.cancelAnimationFrame(l),I.forEach(F=>F()),R.forEach(F=>F()),E&&e.onDragChange(!1);for(let F of["translate","user-select","opacity"])t.style.removeProperty(F)}}}var ku,g2,Og=jt(()=>{iu();Ni();Li();Di();Cg();Un();Su();vu();_i();Ya();ku=.998,g2='input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-drawer-no-drag]'});function Ig(e){let{sheet:t,host:n}=e,r=t.ownerDocument,o=r.defaultView??window,a=An(0,-1),s=0,i=[],l=null,c=!1,u=!1,f=!1,d=null,p=0,w=0,k=null,E=new Map,b=null,m=No(n,{inset:`0 0 calc(var(--keyboard-inset, 0px) - ${lo}px) 0`,display:"block","overflow-y":"scroll","overflow-x":"hidden","scroll-snap-type":"y mandatory","scrollbar-width":"none","overscroll-behavior":"contain","pointer-events":"auto"}),x=No(t,{position:"absolute",left:"0",right:"0"}),C="onscrollend"in n,g=o.ScrollTimeline,S=[nt(n,"scroll",K,{passive:!0}),...C?[nt(n,"scrollend",X)]:[],nt(n,"touchstart",()=>{c=!0,u=!1,l&&!d&&de()},{passive:!0}),nt(n,"touchend",V,{passive:!0}),nt(n,"touchcancel",V,{passive:!0})],I=new IntersectionObserver(H,{root:n,rootMargin:"0px 0px -1px 0px",threshold:0});I.observe(t);let A=()=>e.config().dimension,B=()=>e.config().snapPoints.at(-1)?.extent??0,$=()=>B()+b2-s,T=()=>Math.min(n.scrollTop+s,B());function O(){let h=e.config();s=h.dismissible?-lo:h.snapPoints[0].extent,t.style.top=`${A()-s}px`;for(let Y of i)Y.remove();let R=h.snapPoints.map(Y=>Y.extent);i=(h.dismissible?[s,...R]:R).map(Y=>G(Y-s,"start")),i.push(G($()+n.clientHeight-1,"none")),n.append(...i);for(let Y of E.keys())t.contains(Y)||E.delete(Y);for(let Y of v2(t))E.has(Y)||E.set(Y,[Y.style.getPropertyValue("overflow-y"),Y.style.getPropertyPriority("overflow-y")])}function G(h,R){let L=r.createElement("div");return L.setAttribute("aria-hidden","true"),L.style.cssText=`position:absolute;left:0;width:1px;height:1px;top:${h}px;scroll-snap-align:${R};pointer-events:none`,L}function K(){l||d||(b&&c&&Math.abs(n.scrollTop-b.offsetTop)>1&&he(),c&&!f&&P(!0),g||(w||=o.requestAnimationFrame(_)),o.clearTimeout(p),!C&&!c&&(p=o.setTimeout(X,Dg)))}function _(){w=0,e.onFrame(T())}function V(){if(c=!1,P(!1),b){he();let h=e.config().snapPoints,R=zr(h.map(L=>L.extent),T());return M(h[R].id,"swipe")}!e.config().dismissible&&n.scrollTop<-2&&e.onDismissAttempt(),(u||!C)&&(p=o.setTimeout(X,Dg)),u=!1}function P(h){f!==h&&(f=h,e.onDragChange(h))}function X(){if(c){u=!0;return}if(l||d)return;let h=e.config(),R=Ii(a,{type:"rest",extent:T()},h);a=R.state;for(let L of R.effects)L.type==="snap"&&(k=L.id,e.onSnap(L.id,L.reason));a.restingIndex>=0&&Q(h.snapPoints[a.restingIndex].id)}function H(h){h[h.length-1].isIntersecting||l||d||k===null||!e.config().dismissible||(d="swipe",k=null,e.onDismiss())}function de(){if(!l)return;let h=Math.max(0,l.extentAt(performance.now()-l.startTime)-s);j(),b=G(h,"start"),n.append(b),n.scrollTop=h,_(),se()}function he(){b?.remove(),b=null}function W(h,R,L,Y){j();let ne=e.config().physics,F=ua(ne.response,ne.dampingRatio,R-h,0),Z=Math.max(1,Fi(F)),N=Math.max(s,h);n.scrollTop=N-s;let ve=Se=>h+F.position(Math.max(0,Se)),fe=Math.abs(h-R)<.5,ge=!fe&&!Ka(),we=t.animate({translate:ge?Wi({duration:Z,extentAt:ve},Se=>`0 ${N-Se}px`):[`0 ${N-R}px`,`0 ${N-h}px`]},{duration:Z,easing:fe||ge?"linear":Oi(F,R,h,Z),fill:"both"});we.startTime=L,l={animation:we,to:h,extentAt:ve,startTime:L},e.onMotion({type:"settle",extentAt:ve,startTime:L,duration:Z}),we.onfinish=()=>{l?.animation===we&&(l=null,Y(),we.cancel())}}function j(){l?.animation.cancel(),l=null}function Q(h){let R=e.config(),L=R.snapPoints.findIndex(ne=>ne.id===h);a=An(R.snapPoints[L].extent,L),k=h,n.style.pointerEvents=e.isInteractive(h)?"none":"auto";let Y=L===R.snapPoints.length-1;for(let[ne,[F,Z]]of E)Y?ne.style.setProperty("overflow-y",F,Z):ne.style.overflowY="hidden";e.onRest(h),se()}function se(){if(!g)return;let h=$(),R=new g({source:n,axis:"block"});e.onMotion({type:"timeline",timeline:R,extentAt:L=>Math.min(B(),L*h+s)})}function M(h,R){let L=e.config().snapPoints.find(ne=>ne.id===h);if(!L||d==="close")return;d=null,h!==k&&(k=h,e.onSnap(h,R));let Y=l?l.extentAt(performance.now()-l.startTime):T();W(L.extent,Y,performance.now(),()=>Q(h))}return{open(h,R){d=null,k=h,O();let L=e.config().snapPoints.find(ne=>ne.id===h);if(!L)return;if(!R)return n.scrollTop=L.extent-s,Q(h);W(L.extent,-lo,performance.now()+$i,()=>Q(h));let Y=l;zi(o,ne=>{!Y||l!==Y||(Y.animation.startTime=ne,Y.startTime=ne,e.onMotionStart(ne))})},close(){let h=d;if(d="close",h)return;k=null;let R=l?l.extentAt(performance.now()-l.startTime):T();W(-lo,R,performance.now(),()=>e.onRest(null))},snapTo:M,nudge(){if(d||e.reducedMotion()||k===null)return;let h=e.config().snapPoints.find(R=>R.id===k);h&&W(h.extent,h.extent-20,performance.now(),()=>Q(h.id))},relayout(h,R){if(d||c)return;let L=e.config().snapPoints,Y=L.findIndex(ve=>ve.id===k),ne=L.findIndex(ve=>ve.id===R),F=Y>=0?Y:ne>=0?ne:zr(L.map(ve=>ve.extent),T()),Z=s;O();let N=L[F];if(N.id!==k&&(k=N.id,e.onSnap(N.id,"content-resize")),l){let ve=l,fe=performance.now();(ve.to!==N.extent||s!==Z)&&(W(N.extent,ve.extentAt(fe-ve.startTime),Math.max(fe,ve.startTime),()=>Q(N.id)),l=Object.assign(ve,l));return}n.scrollTop=N.extent-s,Q(N.id)},target:()=>d?null:k,isMoving:()=>!!l||f,destroy(){j(),he(),o.clearTimeout(p),w&&o.cancelAnimationFrame(w),I.disconnect(),S.forEach(h=>h());for(let h of i)h.remove();for(let[h,[R,L]]of E)h.style.setProperty("overflow-y",R,L);f&&e.onDragChange(!1),t.style.removeProperty("top"),x(),m()}}}function v2(e){let t=e.ownerDocument.defaultView??window;return Array.from(e.querySelectorAll("*")).filter(n=>/auto|scroll/.test(t.getComputedStyle(n).overflowY))}var Dg,b2,Ng=jt(()=>{Ni();Li();Di();Un();_i();Ya();Dg=120,b2=24});function w2(e){let t=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(e);return t?[t[1],t[2],t[3]].map(Number):null}function Bg(e,t){let n=Array.from(e.querySelectorAll('meta[name="theme-color"]')),r=n.map(l=>l.content),o=r.map(l=>w2(y2(e,l))),a=-1;function s(l){let c=Math.round(l*t*100)/100;c!==a&&(a=c,n.forEach((u,f)=>{let d=o[f];d&&(u.content=c?`rgb(${d.map(p=>Math.round(p*(1-c))).join(" ")})`:r[f])}))}function i(){n.forEach((l,c)=>l.content=r[c]),a=-1}return{write:s,restore:i}}function y2(e,t){let n=e.createElement("span");n.style.color=t,n.style.display="none",e.body.append(n);let r=e.defaultView?.getComputedStyle(n).color??t;return n.remove(),r}var $g=jt(()=>{});function k2(e){return{side:()=>"bottom",snapPoints:()=>["content"],snapPoint:()=>null,dismissible:()=>!0,modalAbove:()=>{},driver:()=>"auto",expandOnScroll:()=>!0,physics:()=>{},backdrop:()=>{},hostBackdrop:!1,outlets:()=>[],parent:()=>{},themeColor:()=>!1,preventEdgeSwipe:()=>!1,canMouseDrag:S2,onSnap:Za,onRest:Za,onDismissAttempt:Za,onDragChange:Za,onLayout:Za,...M2(e)}}function M2(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}function Wg(e){for(let t=e.parent;t;t=t.parent){let n=Vi.get(t);if(n)return n}}function E2(e){for(let t=e instanceof Element?e:null;t;){if(Mu.has(t))return t;let n=t.getRootNode();t=t.parentElement??(n instanceof ShadowRoot?n.host:null)}return null}function T2(e,t){let n=t.driver();return n!=="auto"?n==="scroll-snap":t.modalAbove()===void 0&&t.expandOnScroll()&&!!e.matchMedia?.("(hover: none) and (pointer: coarse)").matches}function _g(e,t){let n=k2(t),{host:r}=n,o=e.ownerDocument,a=o.defaultView??window,s=a.matchMedia?.("(prefers-reduced-motion: reduce)"),i=hu(n.side(),e),l=[],c=0,u,f=Bi.ios,d,p,w={snapPoints:[],dimension:0,dismissible:!0,expandOnScroll:!0,physics:f,contentScroll:Jh},k=i==="bottom"&&T2(a,n);Mu.add(e);let E=[Gg(r,i,e),R2(e)],b=[],m=Mg({sheet:e,backdrop:n.backdrop,dimmed:n.hostBackdrop?r:void 0,outlets:n.outlets,ancestors:()=>b,themeColor:h=>d?.write(h)});function x(){let h=n.physics();return h!==u&&(u=h,f=h?{...Bi.ios,...h}:Bi.ios),w.physics=f,w.dismissible=n.dismissible(),w.expandOnScroll=n.expandOnScroll(),w}let C=!1;function g(){C=!0;let h=hu(n.side(),e);h!==i&&(i=h,E[0](),E[0]=Gg(r,i,e));let R=(Gr(i)?r.clientHeight:r.clientWidth)-(k?lo:0);K??=a.visualViewport?.height,c=ug(e,i);let L=parseFloat(a.getComputedStyle(o.documentElement).fontSize)||16,Y=ng(n.snapPoints(),{container:R,content:c,rootFontSize:L});Y.length||Y.push({id:"content",value:"content",extent:c,ids:["content"]});let ne=R!==w.dimension||Y.length!==l.length||Y.some((F,Z)=>F.id!==l[Z].id||Math.abs(F.extent-l[Z].extent)>=.5);return l=Y,w.dimension=R,w.snapPoints=l.map(({id:F,extent:Z})=>({id:F,extent:Z})),m.configure({snapExtents:w.snapPoints.map(F=>F.extent),undimmedIndex:Do(l,n.modalAbove())}),ne&&$(),ne}let S=!1,I=h=>h===null?null:l.find(R=>R.id===h)?.value??null,A={sheet:e,host:r,side:()=>i,config:x,size:()=>c,closedExtent:()=>Gi(i),reducedMotion:()=>!!s?.matches,owns:h=>E2(h)===e,canMouseDrag:n.canMouseDrag,onSnap:(h,R,L)=>{let Y=I(h);Y!==null&&n.onSnap(Y,R,L)},onRest(h){if(S)return;let R=l.find(L=>L.id===h);m.apply(R?.extent??Gi(i),{rest:!0}),n.onRest(I(h)),he&&h!==null&&j(),he=!1},onDismiss:n.onDismiss,onDismissAttempt:n.onDismissAttempt,onDragChange:n.onDragChange,isInteractive:h=>M.isInteractiveAt(I(h)),onFrame:h=>S||m.apply(h),onMotion:h=>S||m.play(h),onMotionStart:h=>S||m.sync(h)},B=!0;function $(){if(!B)return n.onLayout({side:i,snapPoints:l});queueMicrotask(()=>S||n.onLayout({side:i,snapPoints:l}))}x();let T=k?Ig(A):Fg(A);e.setAttribute("data-driver",k?"scroll-snap":"pointer"),B=!1;let O=new ResizeObserver(()=>{Q(!1)});O.observe(e),O.observe(r);let G=0,K,_=null,P=[sg(r,{before:()=>G=e.getBoundingClientRect().top,after:X}),...n.preventEdgeSwipe()?[nt(o,"touchstart",H,{capture:!0,passive:!1})]:[],...pi()?[nt(o,"touchend",de,{capture:!0,passive:!1})]:[],nt(e,"focusin",W)];function X(){Q(!0),j();let h=a.visualViewport?.height;if(h===K)return;K=h,_?.cancel(),_=null;let R=G-e.getBoundingClientRect().top;Math.abs(R)<1||s?.matches||(_=r.animate({translate:[`0 ${R}px`,"0 0"]},C2))}function H(h){if(!h.cancelable)return;let R=h.touches[0];if(!R||R.clientX>zg&&R.clientX<a.innerWidth-zg)return;let L=h.target;L&&(r.contains(L)||n.backdrop()?.contains(L))&&h.preventDefault()}function de(h){let R=h.target;(R instanceof HTMLInputElement||R instanceof HTMLTextAreaElement)&&(!e.contains(R)||R===o.activeElement||T.isMoving()||!h.cancelable||(h.preventDefault(),R.focus({preventScroll:!0})))}let he=!1;function W(){T.isMoving()?he=!0:j()}function j(){let h=o.activeElement;if(!(h instanceof HTMLElement)||!e.contains(h)||h===e)return;let R=gu(h,e,"bottom");if(!R)return;let L=a.visualViewport,Y=Math.min(R.getBoundingClientRect().bottom,L?L.offsetTop+L.height:a.innerHeight),{top:ne,bottom:F}=h.getBoundingClientRect(),Z=16,N=R.getBoundingClientRect().top,ve=F+Z>Y?F+Z-Y:ne-Z<N?ne-Z-N:0;ve&&R.scrollBy({top:ve,behavior:s?.matches?"instant":"smooth"})}function Q(h){let R=!C;g()&&!R&&T.relayout(h,l[Do(l,n.snapPoint())]?.id)}function se(h){let R=Do(l,h);return l[R>=0?R:0]?.id}let M={element:e,parent:n.parent,open(h){if(S)return;b=[];for(let L=n.parent();L;L=L.parent())b.push(L.element);g(),x(),n.themeColor()&&(d??=Bg(o,f.dim)),h&&m.apply(Gi(i)),p?.();let R=n.backdrop();p=R&&No(R,{"will-change":"opacity"}),T.open(se(n.snapPoint()),h)},close:()=>S||T.close(),snapTo(h,R){let L=Do(l,h);L>=0&&l[L].id!==T.target()&&T.snapTo(l[L].id,R)},nudge:()=>T.nudge(),snapPoints:()=>l,target:()=>I(T.target()),isInteractiveAt:h=>rg(l,h,n.modalAbove()),refresh(){Q(!1)},destroy(){S=!0,O.disconnect(),_?.cancel(),P.forEach(h=>h()),T.destroy(),m.destroy(),p?.(),d?.restore(),E.forEach(h=>h()),e.removeAttribute("data-driver"),Mu.delete(e)}};return M}function Gg(e,t,n){let r=Gr(t),o=r?t==="bottom":t==="right"!=(n.ownerDocument.defaultView?.getComputedStyle(e).direction==="rtl");return No(e,{position:"fixed",inset:"0 0 var(--keyboard-inset, 0px) 0",width:"auto",height:"auto","max-width":"none","max-height":"none",margin:"0",padding:"0",border:"0",background:"transparent",color:"inherit",overflow:"visible",display:"flex","flex-direction":r?"column":"row","justify-content":o?"flex-end":"flex-start","pointer-events":"none"})}function R2(e){return No(e,{"pointer-events":"auto","overscroll-behavior":"contain","will-change":"translate"})}var x2,S2,Za,Mu,Vi,zg,C2,Hg=jt(()=>{eg();tg();og();Un();lg();Br();vu();_i();Ya();Og();Ng();$g();x2='a[href], button, label, summary, [role="button"], [role="link"], [role="slider"], [tabindex]:not([tabindex="-1"])',S2=e=>!e.closest(x2),Za=()=>{};Mu=new WeakSet,Vi=new WeakMap;zg=24;C2={duration:250,easing:"cubic-bezier(0.38, 0.7, 0.125, 1)"}});var Ug={};ws(Ug,{prepareVariables:()=>kg,presentSheet:()=>F2});function A2(e){let t=e.getAttribute("data-slot");t&&ea(e.ownerDocument,`ui-sdk-sheet-${t}`,`@layer ui-sdk { :where([data-slot="${t}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`)}function L2(e,t){let n=[],r=o=>{for(let a of Array.from(o.children))t.includes(a)||(t.some(s=>s&&a.contains(s))?r(a):a instanceof HTMLElement&&n.push(Qr(a,"display","none")))};return r(e),()=>n.forEach(o=>o())}function P2(e,t,n){let r,o=t.bind(e,{...n,position:void 0,inline:!0,onShow(){let[a,s]=n.drillIn();return a&&(r=L2(a,[e,s])),()=>r?.()},onClose(){r?.(),r=Qr(e,"display","none")}});return()=>{o(),r?.()}}function F2(e,t,n){if(n.drillIn)return P2(e,t,n);let r=e.parentElement;if(!r)return;A2(r);let o;return t.bind(e,{...n,position:void 0,host:()=>r,onShow(a){let s=O2(e,r,t,n,a);return o=s.sheet,()=>{s.hide(),o=void 0}},onClose:()=>o?.close()})}function O2(e,t,n,r,o){let a=null,s=Wg(o),i=!r.backdrop?.(),l=_g(e,{host:t,snapPoints:()=>r.snapPoints??["content"],snapPoint:()=>a,backdrop:r.backdrop,hostBackdrop:i,dismissible:r.dismissible,onDismissAttempt:r.onDismissAttempt,parent:()=>s?.(),onSnap:f=>a=f,onDismiss(f){n.requestClose("swipe",f),requestAnimationFrame(()=>{let d=a??l.snapPoints()[0]?.value;o.active()&&d!==void 0&&l.snapTo(d,"imperative")})}});Vi.set(o,()=>l),r.onSheet?.(l);let c=nt(e,"focusin",f=>{let d=l.snapPoints().at(-1);d&&l.snapPoints().length>1&&f.target.matches("input, textarea")&&l.snapTo(d.value,"imperative")}),u=i?getComputedStyle(e).getPropertyValue("--sheet-backdrop"):"transparent";return u&&t.style.setProperty("--sheet-backdrop",u),o.active()&&l.open(n.opener()!=="initial"),{sheet:l,hide(){c(),Vi.delete(o),l.destroy(),r.onSheet?.(void 0),t.style.removeProperty("--sheet-backdrop")}}}var Vg=jt(()=>{Un();Jr();Hg();Ya()});function Fv(e){let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var Pv,Ov=jt(()=>{Pv={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}}});var $v={};ws($v,{getGlassRuntime:()=>DM});function AM(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}function Iv(){let e=document.createElement("canvas");return e.width=2,e.height=2,e}function Nv(e){let t=e.closest("[data-theme]")?.getAttribute("data-theme");return t?t==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function Pd(e,t){let[n,r,o]=Fv(t);e[0]=n,e[1]=r,e[2]=o}async function OM(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)throw new Error("WebGL2 is not available");let n=t,r=0,o=0,a,s=new Float32Array(0),i=!1;function l(){let T=(P,X)=>{let H=n.createShader(P);return n.shaderSource(H,X),n.compileShader(H),H},O=T(n.VERTEX_SHADER,PM),G=T(n.FRAGMENT_SHADER,FM),K=n.createProgram();if(n.attachShader(K,O),n.attachShader(K,G),n.bindAttribLocation(K,0,"aPos"),n.bindAttribLocation(K,1,"aUv"),n.linkProgram(K),!n.getProgramParameter(K,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let P of[O,G])n.getShaderParameter(P,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(P));throw new Error("The glass shader did not link")}n.useProgram(K),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,LM,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let _=n.getUniformBlockIndex(K,"Lens");n.uniformBlockBinding(K,_,0);let V=n.getActiveUniforms(K,n.getUniformIndices(K,[...Dv]),n.UNIFORM_OFFSET);return a=Object.fromEntries(Dv.map((P,X)=>[P,V[X]/4])),s=new Float32Array(n.getActiveUniformBlockParameter(K,_,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,s.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(K,"uBack"),0),n.uniform1i(n.getUniformLocation(K,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}i=l();function c(T,O,G,K){return n.activeTexture(n.TEXTURE0+O),T?n.bindTexture(n.TEXTURE_2D,T):(T=n.createTexture(),n.bindTexture(n.TEXTURE_2D,T),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,K?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,G),K&&n.generateMipmap(n.TEXTURE_2D),T}let u=new Set,f=window.matchMedia("(prefers-reduced-motion: reduce)"),d=0,p=()=>{d||(d=requestAnimationFrame($))};e.addEventListener("webglcontextlost",T=>{T.preventDefault(),i=!1}),e.addEventListener("webglcontextrestored",()=>{for(let T of u)T.bgTex=T.fgTex=null,T.dirty=!0;r=e.width,o=e.height,i=l(),p()});let w=new IntersectionObserver(T=>{for(let O of T)for(let G of u)G.canvas===O.target&&(G.visible=O.isIntersecting,G.visible&&(G.dirty=!0));p()}),k=()=>{u.forEach(T=>T.dirty=!0),p()};new MutationObserver(k).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(k).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function E(T,O){let G=Math.min(window.devicePixelRatio||1,2),K=Math.max(2,Math.round(O.width*G)),_=Math.max(2,Math.round(O.height*G));if(!(K===T.devW&&_===T.devH&&G===T.dpr)){T.devW=K,T.devH=_,T.dpr=G,T.canvas.width=K,T.canvas.height=_;for(let V of[T.bgCanvas,T.fgCanvas])V.width=K,V.height=_}}let b={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",T=>{b.x=T.clientX,b.y=T.clientY,b.active=!0,b.moved=!0,p()},{passive:!0}),window.addEventListener("scroll",()=>{b.moved=!0,p()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{b.active=!1,b.moved=!0,p()});for(let T of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(T,p,{passive:!0,capture:!0});let m={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",T=>{!Dt.on||T.pointerId!==m.id||(m.x=T.clientX,m.y=T.clientY,m.over=T.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",T=>{!Dt.on||T.button!==0||Ir.has(T)||(m.x=T.clientX,m.y=T.clientY,m.over=T.target,m.id=T.pointerId)},{passive:!0,capture:!0});let x=T=>{if(T.pointerId===m.id){m.id=-1;for(let O of u)O.light.press=!1}};window.addEventListener("pointerup",x,{passive:!0,capture:!0}),window.addEventListener("pointercancel",x,{passive:!0,capture:!0});let C=T=>{if(T.key!==" "&&T.key!=="Enter")return;let O=T.type==="keydown";if(O&&(!Dt.on||T.repeat))return;let G=document.activeElement;for(let K of u){let _=K.canvas.parentElement,V=O&&!!G&&!!_&&(_.contains(G)||G.contains(_));V&&!K.light.key&&!K.light.press&&(K.light.x=K.light.y=0),K.light.key=V}p()};window.addEventListener("keydown",C,!0),window.addEventListener("keyup",C,!0),window.addEventListener("focusout",()=>{for(let T of u)T.light.key=!1;p()},!0);function g(T,O,G,K){let _=T.light,V=T.u.light;if(!Dt.on&&_.glow.x===0&&V[3]===0)return{changed:!1,moving:!1};if(Dt.on&&T.lensHx>0&&m.id!==-1&&!_.press){let se=T.canvas.getBoundingClientRect(),M=se.left+T.lensX*O.unit,h=se.top+T.lensY*O.unit,R=T.canvas.parentElement;Math.abs(m.x-M)<=T.lensHx*O.unit&&Math.abs(m.y-h)<=T.lensHy*O.unit&&!!R&&m.over instanceof Node&&R.contains(m.over)&&!R.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(_.press=!0,_.x=m.x-M,_.y=m.y-h)}let P=_.press||_.key,X=Dt.on&&P?Dt.press:0,H=!1;K?(_.glow.x=X,_.glow.v=0):H=yt(_.glow,X,P?{omega:2*Math.PI/Math.max(Dt.rise,.01),zeta:Math.min(1,Math.max(.05,1-Dt.riseBounce))}:{omega:2*Math.PI/Math.max(Dt.fade,.01),zeta:1},G);let de=Math.min(1,Math.max(0,_.glow.x)),he=Nv(T.canvas)==="dark"?Dt.strengthDark:Dt.strength,W=Math.min(Math.max(Dt.sizeMin,Dt.sizeMax),Math.max(Dt.sizeMin,Dt.size*2*Math.max(T.lensHx,T.lensHy)*O.unit)),j=de>0?[_.x/O.unit,_.y/O.unit,W/O.unit,de*Math.min(1,Math.max(0,he))]:[0,0,1,0],Q=j[0]!==V[0]||j[1]!==V[1]||j[2]!==V[2]||j[3]!==V[3];if(Q)for(let se=0;se<4;se++)V[se]=j[se];return{changed:Q,moving:H}}function S(T,O){let G=T.canvas.getBoundingClientRect(),K=b.x-(G.left+T.lensX*O.unit),_=b.y-(G.top+T.lensY*O.unit),P=Math.hypot(K,_)>.5?Math.round(Math.atan2(_,K)*(360/Math.PI)):T.aim,X=O.cursorLight?b.mix:0,H=X===T.u.lightMix&&(X===0||P===T.aim);return P!==T.aim&&(T.aim=P,T.u.lightDir[0]=Math.cos(P*Math.PI/360),T.u.lightDir[1]=Math.sin(P*Math.PI/360)),T.u.lightMix=X,!H}function I(T){if(!i||!T.bgTex||!T.fgTex)return;(r<T.devW||o<T.devH)&&(r=e.width=Math.max(r,T.devW),o=e.height=Math.max(o,T.devH)),n.viewport(0,o-T.devH,T.devW,T.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,T.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,T.fgTex);let O=T.u;s.set(O.size,a.uSize),s[a.uUnit]=O.unit,s[a.uDevicePx]=O.devicePx,s[a.uBlurShift]=O.blurShift,s.set(O.center,a.uCenter),s.set(O.half,a.uHalf),s[a.uRadius]=O.radius,s[a.uBevel]=O.bevel,s[a.uRefract]=O.refract,s[a.uMag]=O.mag,s[a.uDisp]=O.disp,s[a.uBlurC]=O.blurC,s[a.uBlurE]=O.blurE,s[a.uFrost]=O.frost,s[a.uRim]=O.rim,s[a.uCaustic]=O.caustic,s[a.uInner]=O.inner,s[a.uTopRefl]=O.topRefl,s[a.uShOp]=O.shOp,s[a.uShSoft]=O.shSoft,s[a.uShOff]=O.shOff,s.set(O.stretch,a.uStretch),s.set(O.shift,a.uShift),s.set(O.frostCenter,a.uFrostCenter),s.set(O.frostEdge,a.uFrostEdge),s.set(O.surface,a.uSurface),s[a.uLensOn]=O.lensOn,s.set(O.lightDir,a.uLightDir),s[a.uLightMix]=O.lightMix,s.set(O.light,a.uLight),s[a.uFgHide]=O.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,s),n.drawArrays(n.TRIANGLES,0,6),T.ctx.clearRect(0,0,T.devW,T.devH),T.ctx.drawImage(e,0,0,T.devW,T.devH,0,0,T.devW,T.devH)}function A(T,O){let G=performance.now(),K=T.spec();E(T,K);let _=Nv(T.canvas),V=Pv[_],P=T.bgCanvas.getContext("2d"),X=T.fgCanvas.getContext("2d");for(let he of[P,X])he.setTransform(1,0,0,1,0,0),he.clearRect(0,0,T.devW,T.devH),he.setTransform(T.dpr,0,0,T.dpr,0,0);let H=K.draw(P,X,V,_);i&&(T.bgTex=c(T.bgTex,0,T.bgCanvas,!0),T.fgTex=c(T.fgTex,1,T.fgCanvas,!1));let de=T.u;de.size[0]=T.devW,de.size[1]=T.devH,de.unit=K.unit*T.dpr,de.devicePx=1/(K.unit*T.dpr),de.blurShift=Math.log2(Math.max(K.unit*T.dpr/RM,.001)),de.center[0]=H.x,de.center[1]=H.y,de.half[0]=Math.max(H.hx,.5),de.half[1]=Math.max(H.hy,.5),de.radius=Math.max(0,Math.min(H.radius,Math.min(H.hx,H.hy)-.5)),de.bevel=Math.max(H.bevel,1),de.refract=H.refract,de.mag=H.mag,de.disp=H.disp,de.blurC=H.blurCenter,de.blurE=H.blurEdge,de.frost=H.frost,de.rim=H.rim,de.caustic=H.caustic,de.inner=H.inner,de.topRefl=H.topRefl,de.shOp=H.shadowOpacity,de.shSoft=H.shadowSoftness,de.shOff=H.shadowOffset,de.stretch[0]=H.stretchX,de.stretch[1]=H.stretchY,de.shift[0]=H.shiftX,de.shift[1]=0,Pd(de.frostCenter,H.frostCenter??V.frostCenter),Pd(de.frostEdge,H.frostEdge??V.frostEdge),(O||!T.surface)&&(T.surface=getComputedStyle(T.canvas).getPropertyValue("--glass-surface").trim()||V.surface),Pd(de.surface,T.surface.startsWith("#")?T.surface:V.surface),de.lensOn=H.visible===!1?0:1,de.fgHide=K.fgUnderLens??0,T.lensX=H.x,T.lensY=H.y,T.lensHx=H.visible===!1?0:H.hx*H.stretchX,T.lensHy=H.visible===!1?0:H.hy*H.stretchY,S(T,K),I(T),T.renders++,T.renderMs+=performance.now()-G}let B=0;function $(T){d=0;let O=B?Math.min((T-B)/1e3,1/30):1/60;B=T;let G=b.active?1:0,K=b.mix;b.mix=f.matches?G:b.mix+(G-b.mix)*Math.min(1,O*6),Math.abs(b.mix-G)<.002&&(b.mix=G);let _=b.moved||b.mix!==K;b.moved=!1;let V=b.mix!==G;for(let P of u){let X=P.spec(),H=X.step?.(O,f.matches)??!1;if(H&&(V=!0),!P.visible)continue;let de=g(P,X,O,f.matches);if(de.moving&&(V=!0),H||P.dirty||X.alwaysRender){let he=P.dirty;P.dirty=!1,A(P,he),X.alwaysRender&&(V=!0)}else if(_&&P.devW>0){let he=P.spec();(he.cursorLight&&S(P,he)||de.changed)&&I(P)}else de.changed&&P.devW>0&&I(P)}V?d=requestAnimationFrame($):B=0}return p(),{async createView(T,O){let G={canvas:T,ctx:T.getContext("2d",{willReadFrequently:!1}),spec:O,bgCanvas:Iv(),fgCanvas:Iv(),bgTex:null,fgTex:null,u:AM(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return u.add(G),w.observe(T),E(G,O()),p(),{invalidate:()=>{G.dirty=!0,p()},stats:()=>({renders:G.renders,ms:G.renderMs}),dispose:()=>{u.delete(G),w.unobserve(T),n.deleteTexture(G.bgTex),n.deleteTexture(G.fgTex)}}}}}function DM(){return Bv??=OM(),Bv}var RM,LM,PM,FM,Dv,Bv,zv=jt(()=>{qr();Ov();RM=2.27;LM=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),PM=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,FM=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  sdfDir = normalize( vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) ) );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( ( local.y / 30.0 ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,Dv=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];Bv=null});var tE={};ws(tE,{__test:()=>eE,apply:()=>QM,inject:()=>JM});module.exports=lw(tE);var Wt=require("react");var Dn=require("react"),Nf=require("react-dom");var fn=require("react");var Ma=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function Ur(e,t){let n=[],r=0,o=0;for(let a=0;a<e.length;a++){let s=e[a];s==="("?r++:s===")"?r--:s===t&&r===0&&(n.push(e.slice(o,a)),o=a+1)}return n.push(e.slice(o)),n.map(a=>a.trim()).filter(Boolean)}var Ea=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Uo(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?Ea(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function El(e,t,n){let[r,o,a,s]=Ur(e," ");return s?[r==="right"?t-Uo(o,t):Uo(o,t),a==="bottom"?n-Uo(s,n):Uo(s,n)]:((r==="top"||r==="bottom"||o==="left"||o==="right")&&([r,o]=[o,r]),[Uo(r,t),Uo(o,n)])}var Wd=new WeakMap;function Vo(e,t=""){let n=Wd.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let o=document.createElement("canvas");o.width=o.height=1;let a=o.getContext("2d",{willReadFrequently:!0});a&&(a.drawImage(e,0,0,1,1),a.getImageData(0,0,1,1),r=!0)}catch{}return Wd.set(e,{key:t,ok:r}),r}var kl=new WeakMap;function Tl(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=kl.get(e);if(!n){let r=n=new Set;kl.set(e,r),e.addEventListener("load",()=>{kl.delete(e),r.forEach(o=>o())},{once:!0})}return n.add(t),!1}var cw=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},ys=new Map;function Yd(e){let t=ys.get(e);return t||(ys.size>200&&ys.clear(),t=new Image,cw(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,ys.set(e,t)),t}function _d(e,t,n,r,o,a,s){let i=s.objectFit,l=o.w,c=o.h;if(i!=="fill"){let p=Math.min(o.w/n,o.h/r),w=i==="cover"?Math.max(o.w/n,o.h/r):i==="none"?1:i==="scale-down"?Math.min(1,p):p;l=n*w,c=r*w}let[u,f]=El(s.objectPosition,o.w-l,o.h-c),d=a>0||l>o.w+.5||c>o.h+.5;d&&(e.save(),e.beginPath(),e.roundRect(o.x,o.y,o.w,o.h,a),e.clip()),e.drawImage(t,o.x+u,o.y+f,l,c),d&&e.restore()}var Hd=new WeakMap,Ud=!1;function uw(e,t,n,r,o,a){if(Ud)return;let s=`${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`,i=Hd.get(t);if(!i||i.key!==s){let l=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],u=[l,...l.querySelectorAll("*")];c.forEach((d,p)=>{let w=getComputedStyle(d),k=u[p];k.removeAttribute("class"),k.style.fill=w.fill,k.style.stroke=w.stroke,k.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(r.w)),l.setAttribute("height",String(r.h)),l.style.color=n;let f=new Image;f.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,i={key:s,image:f},Hd.set(t,i)}Tl(i.image,o)&&(Vo(i.image)?e.drawImage(i.image,r.x,r.y,r.w,r.h):Ud=!0)}function Vd(e,t){let n=[];for(let r of e){let o=Ur(r," "),a=[];for(;o.length&&/^-?[\d.]+(%|px)$/.test(o[o.length-1]);)a.unshift(o.pop());if(!o.length)continue;let s=o.join(" ").replace(/currentcolor/gi,t);a.length||n.push({color:s,at:null,px:!1});for(let i of a)n.push({color:s,at:parseFloat(i),px:i.endsWith("px")})}return n.length>1?n:null}function dw(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let o=!!r[1],a=Ur(r[3],","),s=a[0]??"",i=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=i===""&&s!=="";if(r[2]==="linear"){let w=Math.PI,k="",E=l;if(/^to\s/.test(i)){let m=/top/.test(i)?"t":/bottom/.test(i)?"b":"",x=/left/.test(i)?"l":/right/.test(i)?"r":"";m&&x?k=m+x:w={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[m||x]??Math.PI,E=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){let m=parseFloat(i);w=i.endsWith("turn")?m*Math.PI*2:i.endsWith("grad")?m*Math.PI/200:i.endsWith("rad")?m:m*Math.PI/180,E=!0}let b=Vd(E?a.slice(1):a,t);return b&&{kind:"linear",repeating:o,stops:b,angle:w,corner:k}}let c=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[u="",f="center"]=c?i.split(/\s*\bat\s+/):[],d=u.match(/-?[\d.]+(px|%)/g)??[],p=Vd(c?a.slice(1):a,t);return p&&{kind:"radial",repeating:o,stops:p,circle:/circle/.test(u)||d.length===1,extent:/(closest|farthest)-(side|corner)/.exec(u)?.[0]??"farthest-corner",size:d,at:f}}var xs=new Map;function fw(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=xs.get(n);return r||(xs.size>300&&xs.clear(),r=Ur(t,",").map(o=>dw(o,e.color)),xs.set(n,r)),r}function qd(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Xd(e,t,n,r=1){let o=e.map(u=>u.at===null?null:u.px?u.at/Math.max(t,1e-6):u.at/100);o[0]===null&&(o[0]=0),o[o.length-1]===null&&(o[o.length-1]=1);for(let u=1;u<o.length;u++){if(o[u]===null){let f=u;for(;o[f]===null;)f++;let d=o[u-1],p=Math.max(o[f],d);for(let w=u;w<f;w++)o[w]=d+(p-d)*(w-u+1)/(f-u+1)}o[u]=Math.max(o[u],o[u-1])}let a=[];e.forEach((u,f)=>{let d=o[f],p=e[f-1],w=e[f+1],k=!Ma(u.color),E=k&&!!p&&Ma(p.color),b=k&&!!w&&Ma(w.color);E&&a.push([d,qd(p.color)]),b&&a.push([d,qd(w.color)]),!E&&!b&&a.push([d,u.color])});let s=a[0][0],i=a[a.length-1][0],l=i-s;if(n&&l>1e-4){let u=Math.floor(-s/l),f=Math.ceil((r-s)/l)-u;if(f>200)return null;let d=a;a=[];for(let p=u;p<u+f;p++)for(let[w,k]of d)a.push([w+p*l,k]);s+=u*l,i=s+f*l}let c=Math.max(i-s,.02/Math.max(t,1e-6));return{from:s,to:s+c,stops:a.map(([u,f])=>[Math.min(1,Math.max(0,(u-s)/c)),f])}}function pw(e,t,n,r){if(t.kind==="linear"){let w=t.angle;if(t.corner){let S=Math.atan2(r,n);w={tr:S,br:Math.PI-S,bl:Math.PI+S,tl:-S}[t.corner]??S}let k=Math.sin(w),E=Math.cos(w),b=Math.abs(n*k)+Math.abs(r*E),m=Xd(t.stops,b,t.repeating);if(!m)return;let x=S=>n/2+k*b*(S-.5),C=S=>r/2-E*b*(S-.5),g=e.createLinearGradient(x(m.from),C(m.from),x(m.to),C(m.to));for(let[S,I]of m.stops)g.addColorStop(S,I);e.fillStyle=g,e.fillRect(0,0,n,r);return}let[o,a]=El(t.at,n,r),s=[Math.abs(o),Math.abs(n-o)],i=[Math.abs(a),Math.abs(r-a)],l=t.extent.startsWith("closest")?Math.min:Math.max,c=l(...s),u=l(...i);if(t.size.length?(c=Ea(t.size[0],n),u=t.size[1]?Ea(t.size[1],r):c):t.circle?c=u=t.extent.endsWith("corner")?Math.hypot(c,u):l(c,u):t.extent.endsWith("corner")&&(c*=Math.SQRT2,u*=Math.SQRT2),c<.01||u<.01)return;let f=Xd(t.stops,c,t.repeating,Math.hypot(Math.max(...s)/c,Math.max(...i)/u));if(!f)return;let d=Math.max(0,c*f.from),p=e.createRadialGradient(0,0,d,0,0,Math.max(c*f.to,d+.001));for(let[w,k]of f.stops)p.addColorStop(w,k);e.save(),e.translate(o,a),e.scale(1,u/c),e.fillStyle=p,e.fillRect(-o,-a*c/u,n,r*c/u),e.restore()}function mw(e,t,n,r,o){let a=fw(t),s=Ur(t.backgroundSize,","),i=Ur(t.backgroundPosition,","),l=Ur(t.backgroundRepeat,",");for(let c=a.length-1;c>=0;c--){let u=a[c];if(!u)continue;let f=null,d=n.w,p=n.h;if(u.kind==="url"){if(f=Yd(u.src),!Tl(f,o)||!Vo(f))continue;d=f.naturalWidth,p=f.naturalHeight}let w=s[c%s.length]??"auto";if(w==="cover"||w==="contain"){let O=(w==="cover"?Math.max:Math.min)(n.w/d,n.h/p);d*=O,p*=O}else{let[O="auto",G="auto"]=Ur(w," "),K=d/p;O!=="auto"&&(d=Ea(O,n.w)),G!=="auto"&&(p=Ea(G,n.h)),f&&O!=="auto"&&G==="auto"&&(p=d/K),f&&O==="auto"&&G!=="auto"&&(d=p*K)}if(!(d>=.5&&p>=.5))continue;let[k,E]=El(i[c%i.length]??"0% 0%",n.w-d,n.h-p),b=l[c%l.length]??"repeat",[m,x=m]=b.split(" "),C=b!=="repeat-y"&&m!=="no-repeat",g=b!=="repeat-x"&&x!=="no-repeat",S=n.x+k,I=n.y+E,A=C?Math.floor((r.x-S)/d):0,B=C?Math.floor((r.x+r.w-S-.01)/d):0,$=g?Math.floor((r.y-I)/p):0,T=g?Math.floor((r.y+r.h-I-.01)/p):0;if(!((B-A+1)*(T-$+1)>400))try{for(let O=$;O<=T;O++)for(let G=A;G<=B;G++)e.save(),e.translate(S+G*d,I+O*p),f?e.drawImage(f,0,0,d,p):pw(e,u,d,p),e.restore()}catch{e.restore()}}}function hw(e,t,n,r,o,a,s,i){let l=t.textContent??"",c=l.replace(/\s+/g," ").trim();if(!c)return;i.selectNodeContents(t);let u=[...i.getClientRects()].filter(x=>x.width>.5);if(!u.some(s))return;let f=n.textTransform;f==="uppercase"?c=c.toLocaleUpperCase(a):f==="lowercase"?c=c.toLocaleLowerCase(a):f==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(x,C,g)=>C+g.toUpperCase()));let d=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=d?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let p=e.measureText("Hg\u0130\u015F"),w=p.fontBoundingBoxAscent,k=p.fontBoundingBoxDescent,E=e.measureText(" ").width,b=c.split(" "),m=0;u.forEach((x,C)=>{let g="";if(C===u.length-1)g=b.slice(m).join(" ");else for(;m<b.length;){let A=g?`${g} ${b[m]}`:b[m];if(g&&e.measureText(A).width>x.width+1)break;g=A,m++}if(!g||!s(x))return;let S=C===0&&!d&&/^\s/.test(l)&&x.width-e.measureText(g).width>E*.5?E:0,I=x.top-o+(x.height-(w+k))/2+w;e.fillText(g,x.left-r+S,I)})}var Dr;function gw(e,t,n,r){let o=e.getTransform(),a=o.a,s=o.d,i=Math.max(0,Math.floor(t.x*a+o.e)),l=Math.max(0,Math.floor(t.y*s+o.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*a+o.e))-i,u=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s+o.f))-l;if(c<1||u<1)return;let f=Math.ceil(r*a*3);Dr??=document.createElement("canvas"),Dr.width=c+2*f,Dr.height=u+2*f;let d=Dr.getContext("2d");d&&(d.imageSmoothingEnabled=!1,d.drawImage(e.canvas,i,l,c,u,f,f,c,u),d.drawImage(Dr,f,f,1,u,0,f,f,u),d.drawImage(Dr,f+c-1,f,1,u,f+c,f,f,u),d.drawImage(Dr,0,f,c+2*f,1,0,0,c+2*f,f),d.drawImage(Dr,0,f+u-1,c+2*f,1,0,f+u,c+2*f,f),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(i,l,c,u),e.filter=`blur(${r*a}px)`,e.drawImage(Dr,i-f,l-f),e.restore())}function bw(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function vw(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let k=new Path2D;return k.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),k}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[o,a=""]=r[1].split(/\s+round\s+/),s=(k,E)=>k.endsWith("%")?parseFloat(k)/100*E:parseFloat(k)||0,i=o.trim().split(/\s+/),l=s(i[0],t.h),c=s(i[1]??i[0],t.w),u=s(i[2]??i[0],t.h),f=s(i[3]??i[1]??i[0],t.w),d=Math.max(0,t.w-f-c),p=Math.max(0,t.h-l-u),w=new Path2D;return w.roundRect(t.x+f,t.y+l,d,p,Math.min(a?s(a.trim().split(/\s+/)[0],Math.min(d,p)):0,d/2,p/2)),w}var Kd=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Ml;function ww(e){if(Ml?.of===e)return Ml.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Ml={of:e,is:t},t}function Yn(e,t,n){let{origin:r,region:o,pinnedIn:a,skip:s,onStale:i,cacheKey:l=document.documentElement.className,found:c}=n,u=r.left,f=r.top,d=[],p=m=>!o||m.right>o.left&&m.left<o.right&&m.bottom>o.top&&m.top<o.bottom,w=ww(document.documentElement.lang),k=document.createRange(),E=(m,x,C=!1,g=getComputedStyle(m),S)=>{if(s?.(m)||g.display==="none"||g.visibility==="hidden")return;let I=x*Number(g.opacity);if(I<.01)return;if(!C&&m!==t&&(g.position==="fixed"||g.position==="sticky")){d.push({element:m,opacity:x}),c?.pinned.push(m);return}let A=()=>{let O=/flex|grid/.test(g.display),G=[];for(let K of m.childNodes){if(!(K instanceof Element)){G.push({node:K,childStyle:null,layer:1,z:0});continue}let _=getComputedStyle(K),V;if(_.position!=="fixed"&&_.position!=="sticky"&&_.display!=="contents"&&(V=K.getBoundingClientRect(),Kd(V)||!p(V)))continue;let[P,X]=bw(_,O);G.push({node:K,childStyle:_,layer:P,z:X,rect:V})}G.sort((K,_)=>K.layer-_.layer||K.z-_.z);for(let{node:K,childStyle:_,rect:V}of G)_?E(K,I,!1,_,V):K.nodeType===Node.TEXT_NODE&&(e.globalAlpha=I,hw(e,K,g,u,f,w,p,k))};if(g.display==="contents"){A();return}let B=S??m.getBoundingClientRect();if(Kd(B)||!p(B))return;if(c){if(C)c.touched=!0;else if(!c.loose){let O=m.style;c.loose=g.animationName!=="none"||g.backgroundImage!=="none"&&g.backgroundAttachment.includes("fixed")||!!O&&!!(O.transform||O.translate||O.rotate||O.scale)}}let $={x:B.left-u,y:B.top-f,w:B.width,h:B.height},T=vw(g.clipPath,$);T&&(e.save(),e.clip(T));try{b(m,g,B,$,I,A)}finally{T&&e.restore()}},b=(m,x,C,g,S,I)=>{let A=Math.min(parseFloat(x.borderTopLeftRadius)||0,C.width/2,C.height/2),B=/blur\(([\d.]+)px\)/.exec(x.backdropFilter);B&&gw(e,g,A,Number(B[1])),e.globalAlpha=S;let $=x.backgroundClip!=="text";if($&&Ma(x.backgroundColor)&&(e.beginPath(),e.roundRect(g.x,g.y,g.w,g.h,A),e.fillStyle=x.backgroundColor,e.fill()),$&&x.backgroundImage!=="none"){let G={...g};o&&(G.x=Math.max(g.x,o.left-u),G.y=Math.max(g.y,o.top-f),G.w=Math.min(g.x+g.w,o.right-u)-G.x,G.h=Math.min(g.y+g.h,o.bottom-f)-G.y);let K=x.backgroundAttachment.includes("fixed")?{x:-u,y:-f,w:innerWidth,h:innerHeight}:g;e.save(),e.beginPath(),e.roundRect(g.x,g.y,g.w,g.h,A),e.clip(),mw(e,x,K,G,i),e.restore()}let T=parseFloat(x.borderTopWidth)||0;if(T>0&&x.borderTopStyle!=="none"&&Ma(x.borderTopColor)&&(e.beginPath(),e.roundRect(g.x+T/2,g.y+T/2,g.w-T,g.h-T,Math.max(0,A-T/2)),e.lineWidth=T,e.strokeStyle=x.borderTopColor,e.setLineDash(x.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),m instanceof SVGSVGElement){uw(e,m,x.color,g,i,l);return}if(m instanceof HTMLCanvasElement){m.width&&m.height&&Vo(m)&&e.drawImage(m,g.x,g.y,g.w,g.h);return}if(m instanceof HTMLImageElement){let G=m.currentSrc||m.src;if(!G)return;let K=m.complete&&m.naturalWidth&&Vo(m,G)?m:Yd(G);Tl(K,i)&&Vo(K,G)&&_d(e,K,K.naturalWidth,K.naturalHeight,g,A,x);return}if(m instanceof HTMLVideoElement){m.readyState>=2&&m.videoWidth&&Vo(m,m.currentSrc)&&_d(e,m,m.videoWidth,m.videoHeight,g,A,x);return}let O=m!==t&&x.overflow!=="visible"&&m!==document.body&&m!==document.documentElement;O&&(e.save(),e.beginPath(),e.roundRect(g.x,g.y,g.w,g.h,A),e.clip()),I(),O&&e.restore()};E(t,1);for(let m=0;m<d.length;m++){if(a){let x=d[m].element.getBoundingClientRect();if(!(x.right>a.left&&x.left<a.right&&x.bottom>a.top&&x.top<a.bottom))continue}E(d[m].element,d[m].opacity,!0)}e.globalAlpha=1}function Vr(e,t,n,r,o){Yn(e,t,{...o,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}qr();var xn=require("react/jsx-runtime"),ef=1.08,Tw=1.04,tf=.08,Cw=6,Rw=.25,nf=new WeakMap;var rf=.16,of=.15,Es={x:24,y:20},Ra={amount:.5,in:30,out:5,even:4,back:12},Ts={after:120,apart:50},af=0,sf=0;function Fl(e,t){let n=()=>{let r=Math.max(af,sf+Ts.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));af=performance.now()+Ts.apart,e(0),t()};e(window.setTimeout(n,Ts.after))}var Al=24,Ll=128,Aw=`
${Ms}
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
`;function Pl(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((o,a)=>Pl(o,t[a]));if(!(0,fn.isValidElement)(e)||!(0,fn.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let o of new Set([...Object.keys(n),...Object.keys(r)])){let a=n[o],s=r[o];if(o==="children"){if(!Pl(a,s))return!1}else if((o==="icon"||(a===null||typeof a!="object")&&typeof a!="function"||(s===null||typeof s!="object")&&typeof s!="function")&&!Object.is(a,s)&&!(typeof a=="function"&&typeof s=="function"))return!1}return!0}function Aa({children:e}){let[t,n]=(0,fn.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!Pl(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,xn.jsx)(xn.Fragment,{children:e.map((o,a)=>(0,xn.jsx)(Aa,{children:o},a))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,xn.jsx)(xn.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let o=String(e);return(0,xn.jsxs)(xn.Fragment,{children:[(0,xn.jsx)("span",{"aria-hidden":!0,children:Array.from(o,(a,s)=>(0,xn.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":s},children:a},s))},t.turn),(0,xn.jsx)("span",{className:"sr-only",children:o})]})}return(0,xn.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function vo(){return(0,xn.jsx)("style",{href:"liquid-glass",precedence:"default",children:Aw})}function Xr({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:o,live:a=!1,slack:s=0,except:i,trigger:l,disabled:c=!1,swell:u=!0,pulse:f,pulseHold:d,pull:p=!0,restHeight:w,optics:k}){let E=(0,fn.useRef)(null),b=(0,fn.useRef)(t);b.current=t;let m=Math.max(0,typeof s=="number"?s:s.x??0),x=Math.max(0,typeof s=="number"?s:s.y??0),C=typeof s=="object"&&!!s.fixedWidth,g=(0,fn.useRef)({tint:n,blur:r,optics:k,restHeight:w});g.current={tint:n,blur:r,optics:k,restHeight:w};let S=(0,fn.useRef)(null);(0,fn.useEffect)(()=>S.current?.(),[t,n,r,k,w]);let I=(0,fn.useRef)(null),A=(0,fn.useRef)(d);A.current=d;let B=(0,fn.useRef)(null),$=(0,fn.useRef)(t);(0,fn.useEffect)(()=>{let O=$.current;$.current=t,O!==t&&O!=="none"&&t!=="none"&&B.current?.()},[t]);let T=(0,fn.useRef)(f);return(0,fn.useEffect)(()=>{Object.is(T.current,f)||(T.current=f,I.current?.())},[f]),(0,fn.useEffect)(()=>{let O=E.current,G=O?.parentElement,K=O?.getContext("2d"),_=c?null:jn();if(!O||!G||!K||!_)return;let V=e==="clear",P=0,X=0,H=!1,de=null,he=null,W=[1,1,1],j=[[1,1,1],[1,1,1]],Q=null,se=1,M=null,h=!1,R=1,L=!1,Y=!1,ne=!1,F=!1,Z=!1,N={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},ve={x:0,v:0},fe={x:0,v:0},ge={x:0,v:0},we={x:1,v:0},Se={x:0,v:0},ke=[],We=[],Ye=(lt,tn,qt,Ht)=>{let nn=`${tn.toFixed(1)}|${qt.toFixed(3)}|${Ht.toFixed(3)}`;if(We[lt]===nn)return;We[lt]=nn;let Zt=ke[lt].el.style;Zt.setProperty("--glass-drop-x",`${tn.toFixed(1)}px`),Zt.setProperty("--glass-drop-size",qt.toFixed(3)),Zt.setProperty("--glass-drop-out",Ht.toFixed(3))},St=0,ft=0,ae=[],Fe=0,Ze=0,tt=0,pt=!1,at=()=>{pt=!1,F?(fe.v+=Es.x,ge.v+=Es.y):tt=rf},Xe=0,Mt=0,Pt="",kn="",_t="",vn=lt=>{Pt!==lt&&(Pt=lt,lt?G.style.setProperty("--glass-bend",lt):G.style.removeProperty("--glass-bend"))},wn=()=>1+2*Cw/Math.max(P,1),pe={canvas:O,ctx:K,dirty:!0,visible:!1,button:u,pull:p&&u,grow:1,step:(lt,tn)=>{if(tn){ve.x=fe.x=ge.x=ve.v=fe.v=ge.v=0,Se.x=H&&b.current==="apart"?1:0,Se.v=0;for(let Pe of ae)Pe.x=Se.x,Pe.v=0;return Fe=Se.x?0:1,Mt=F?1:0,Ze=tt=Xe=0,pt=!1,vn(""),we.x=1,pe.grow=1,R!==1&&(pe.dirty=!0),R=1,!1}let qt=Ze>0;Ze=Math.max(0,Ze-lt);let Ht=tt>0;tt=Math.max(0,tt-lt);let nn=F||qt||Ht?1:0,Zt=ne||u&&pe.held===!0||qt,Qt=Zt?Math.min(ef,wn()):nn?Math.min(Tw,wn()):1,En=yt(ve,Zt?1:0,dn.press,lt),Mn=yt(fe,nn,dn.hoverX,lt),J=yt(ge,nn,dn.hoverY,lt),ce=yt(we,Qt,dn.press,lt),ue=b.current==="apart"&&pe.visible&&!ne,be=ke.length>0,Me=H?yt(Se,ue?1:0,be?ue?dn.budBody:dn.budIn:ue?dn.dropletOut:dn.dropletIn,lt):!1;ft=be&&ue?ft+lt:0;for(let Pe=0;Pe<ke.length;Pe++){let mt=ue&&ft>=gr.wait+(Pe?gr.lead+(Pe-1)*gr.stagger:0);(yt(ae[Pe]??={x:0,v:0},mt?1:0,mt?dn.budOut:dn.budIn,lt)||ue&&!mt)&&(Me=!0)}Fe=le(Fe+(ue?-1:1)*lt*12),pt&&(ue||Se.x<of)&&at(),Xe=le(Xe+((qt?1:0)-Xe)*Math.min(1,lt*(qt?Ra.in:Ra.out))),!qt&&Xe<.004&&(Xe=0),Mt=le(Mt+(nn-Mt)*Math.min(1,lt*(nn>Mt?Ra.even:Ra.back)));let De=Xe*Ra.amount*2*tf;vn(Xe?`${(1+De*(fe.x-Mt)*X/Math.max(P,1)).toFixed(4)} ${(1+De*(ge.x-Mt)).toFixed(4)}`:""),pe.grow=we.x;let Ee=1-R>.004;return R=Ee?R+(1-R)*Math.min(1,lt*14):1,En||Mn||J||ce||Me||qt||Ht||pt||Xe>0||Ee||V&&a&&pe.visible},lens:lt=>{if(lt){P=G.offsetWidth,X=G.offsetHeight;let Ue=getComputedStyle(G),ye=Le=>Le.endsWith("%")?Math.min(P,X)*parseFloat(Le)/100:parseFloat(Le)||0,me=ye(Ue.borderTopLeftRadius);de=me>=Math.min(P,X)/2-.5?null:me;let Te=[me,ye(Ue.borderTopRightRadius),ye(Ue.borderBottomRightRadius),ye(Ue.borderBottomLeftRadius)];he=de!==null&&Te.some(Le=>Math.abs(Le-me)>.01)?Te:null;let Be=H,et=b.current==="none"?[]:[...G.children].filter(Le=>Le.hasAttribute("data-glass-drop"));H=et.length>0,ke=et.length>1?et.map(Le=>({x:Le.offsetLeft+G.clientLeft+Le.offsetWidth/2-P/2,y:Le.offsetTop+G.clientTop+Le.offsetHeight/2-X/2,r:Le.offsetWidth/2,el:Le})).sort((Le,wt)=>Le.x-wt.x).slice(0,4):[],We.length=0,St=ke.length?Math.max(0,P/2-(ke[0].x-ke[0].r-Math.max(0,ke[1].x-ke[1].r-ke[0].x-ke[0].r))):0,H!==Be&&_.wake();let st=_.resolveColor(ir(G.parentElement));if(W=[st[0],st[1],st[2]],V){let Le=g.current.optics,wt=.2126*W[0]+.7152*W[1]+.0722*W[2],rt=Le?.tintColor||getComputedStyle(G).getPropertyValue("--glass-tint").trim()||(wt>.5?"":Le?.dark?.tintColor??""),Ge=rt?_.resolveColor(rt):null,bt=Ge?[Ge[0],Ge[1],Ge[2]]:wt>.5?[1,1,1]:[0,0,0],je=.2126*bt[0]+.7152*bt[1]+.0722*bt[2]>.5?"light":"dark";G.dataset.glassTone!==je&&(G.dataset.glassTone=je),h=je==="dark",j=[bt,bt];let vt=h?{...Le,...Le?.dark}:Le,Ct=vt?.borderColor&&(vt.borderAlpha??0)>0?_.resolveColor(vt.borderColor):null;Q=Ct?[[Ct[0],Ct[1],Ct[2]],[Ct[0],Ct[1],Ct[2]]]:null,se=Ct?le((vt?.borderAlpha??0)*Ct[3]):1;let gt=(vt?.outlineAlpha??0)>0?_.resolveColor(vt?.outlineColor||"#000000"):null;M=gt?{color:[gt[0],gt[1],gt[2]],alpha:le((vt?.outlineAlpha??0)*gt[3])}:null,R=1,Y=!0}else{let Le="glassReady"in G.dataset,wt=G.style.transition;G.style.transition="none",Le&&delete G.dataset.glassReady;let rt=getComputedStyle(G),Ge=_.resolveColor(rt.backgroundColor),bt=rt.borderTopStyle==="solid"&&parseFloat(rt.borderTopWidth)||0,je=_.resolveColor(rt.borderTopColor),vt=rt.backgroundImage!=="none"||rt.borderTopStyle!=="solid"&&rt.borderTopStyle!=="none";Le&&(G.dataset.glassReady="",getComputedStyle(G).backgroundColor),G.style.transition=wt;let Ct=br(W,[Ge[0],Ge[1],Ge[2]],Ge[3]),gt=bt>0&&je[3]>.02?br(Ct,[je[0],je[1],je[2]],je[3]):null;L=vt||Ge[3]<.02&&!gt;let Rt=Y?br(j[0],j[1],R):Ct,Ln=Y&&Q?br(Q[0],Q[1],R):gt??Ct,Pn=Y&&(Rt.some((Gn,Jn)=>Math.abs(Gn-Ct[Jn])>.004)||!!Q!=!!gt);j=[Rt,Ct],Q=gt?[Ln,gt]:null,R=Pn?0:1,Y=!0,Pn&&_.wake()}}if(P<2||X<2)return null;if(L)return Z&&(Z=!1,delete G.dataset.glassReady),null;let tn=le(ve.x,-.12,1.15),qt=Math.max(.5,we.x),Ht=Oe(1,Math.min(ef,wn()),tn)/qt,nn=X*tf/qt,Zt=ke.length>0,Qt=H?le(Se.x,0,Zt?1.2:1.06):0,En=Zt?St*Qt:X*(1+Rw)*Qt,Mn=Math.max(1,g.current.restHeight??X),J=X/2*Ht+nn*ge.x,ce=(P/2-X/2)*Ht+nn*Oe(fe.x-ge.x,fe.x*.5,kt(0,.15,Qt)),ue=Zt?Math.ceil((ke[ke.length-1].x-(P/2-St))*gr.overshoot)+2:0,be=Math.max(P/2*Ht+nn*fe.x,!Zt&&Qt>.001?ce+J:0),Me=pe.pulled?.sx??1,De=pe.pulled?.sy??1,Ee=Me===1&&De===1?0:Math.max(P,X)<=en.smallUntil?en.smallStretchMax:en.stretchMax,Pe=u?Math.ceil(Cl(X)/4)+3:0,mt=g.current.optics,ut=(mt?.shadow??1)>0,ht=(u?34:34*.6)*Math.max(.05,mt?.shadowSoftness??1)*1.5,Je=((u?22:22*.5)*Math.max(0,mt?.shadowOffset??1)*1.6+ht)/qo,At=ut&&(mt?.shadowSoftness??1)>1?Math.ceil(Mn*ht/qo)+8:0,Ut=mt?.bendMode!=="bezel"?0:mt.bendDepth===void 0?Math.min(.3*Math.min(P,X),36):le(mt.bendDepth)*Math.min(P,X)/2,sn=Ut>0?{depth:Ut,bend:(mt?.refraction??2)*.5*Ut,zoom:mt?.zoom,split:.2*Math.max(0,mt?.dispersion??.6),shine:mt?.rimShine}:void 0,y=sn&&sn.bend<0?Math.ceil(-sn.bend)+2:0,v=Math.max(8,Math.ceil(be*(1+Ee)-P/2+2),Pe,ue,At,y),q=Math.max(10,Math.ceil(J*(1+Ee)-X/2+2),Pe,Math.ceil(At/3),y),U=Math.max(ut?Math.round(Mn*Math.max(.8,Je+.08)+4)+(At?8:0):q,y),D=q+(m>0||x>0?(Al-(Math.ceil(X)+q+U)%Al)%Al:0),ee=m>0&&!C?(Ll-(Math.ceil(P)+2*v)%Ll)%Ll:0,z=`${v+P/2}px ${D+X/2}px`,re=Me===1&&De===1?"":`${(1/Me).toFixed(6)} ${(1/De).toFixed(6)}`;(re!==kn||re&&z!==_t)&&(O.style.transformOrigin=_t=z,O.style.scale=kn=re);let te=G.getBoundingClientRect(),xe=le(ve.x),ie=Mn/qo,_e=Oe(qo*.42,62,xe),Ae=de===null?999:de*(J/(X/2)),Re=he?he.map(Ue=>Ue*(J/(X/2))):void 0,{tint:dt,blur:Tt,optics:He}=g.current,Kt=Math.max(le(He?.light??1,0,3),1e-4),Ne=X*.34*De*kt(0,.15,Qt)*(1-kt(.8,1,Qt)),Ke=Math.hypot(J*De,En*Ht*Me/2)-J*De,ot=Zt?ke.flatMap((Ue,ye)=>{let me=Math.min(ae[ye]?.x??0,1+gr.overshoot),Te=Oe(gr.seed,1,kt(0,Math.min(1,gr.grown+ye*gr.grownStep),me)),Be=Oe(Oe(ke[0].x,Ue.x,le(gr.from)),Ue.x,me);if(Ye(ye,Be-Ue.x,Te,le(me)),me<=.001)return[];let et=Mn*gr.softness*kt(0,.15,me)*(1-kt(.8,1,me));return[{x:Be,y:Ue.y,r:Ue.r*Te,k:et*(1-.6*Fe)}]}):void 0;return{left:-v-G.clientLeft,top:-D-G.clientTop,width:P+2*v+ee,height:X+D+U,unit:ie,cx:v+P/2,cy:D+X/2,hx:((P/2-En/2)*Ht+nn*fe.x)*Me,hy:J*De,radius:Ae,corners:Re,bodyX:-En/2*Ht*Me,droplets:ot,droplet:!Zt&&Qt>.001?{x:ce*Me,r:J*De,k:Oe(Ne,Math.min(Ne,4*Ke),Fe)}:void 0,bevel:(de===null?_e:Math.min(_e,Ae/ie*1.2))*Math.max(.05,He?.bevel??1),band:de===null||H?void 0:_e*.35*Math.max(.05,He?.bendDepth??1),shadow:.12*Oe(.55,1,xe)*Math.max(0,He?.shadow??1)/Kt,shadowSoftness:34*Oe(.6,1,xe)*Math.max(.05,He?.shadowSoftness??1),shadowOffset:22*Oe(.5,1,xe)*Math.max(0,He?.shadowOffset??1),shadowFlush:He?.shadowFlush,strength:Kt,tune:He&&{rim:He.rim,rimWidth:He.rimWidth,fresnel:He.fresnel,inner:He.inner,reflection:He.reflection,caustic:He.caustic,mirror:He.mirror,bendCurve:He.bendCurve,bendDepth:He.bendDepth,saturation:He.saturation,frostEdge:He.frostEdge},color:br(j[0],j[1],R),border:Q?br(Q[0],Q[1],R):void 0,borderAlpha:V?se:void 0,borderWidth:V?He?.borderWidth:void 0,outline:V&&M?{...M,width:Math.max(0,He?.outlineWidth??1)}:void 0,surface:W,edgeClear:.2,cursorLight:He?.cursorLight??!0,pointerLight:!0,reflection:V?{height:Mn,live:a,paint:(Ue,ye)=>{let me=G.getBoundingClientRect(),Te={left:me.left+(me.width-P)/2-v,top:me.top+(me.height-X)/2-D,width:P+2*v+ee,height:X+D+U};Vr(Ue,(o?G.closest(o):null)??document.body,Te,ye,{skip:Be=>Be===G||Be.hasAttribute("data-glass-skip")||!!i&&Be.matches(i),onStale:Ie})}}:void 0,refraction:V?{paint:Ue=>{Ue.translate(v,D);let ye=bo(W),me=ye!==N.fill;N.fill=ye,Ue.fillStyle=ye,Ue.fillRect(-v,-D,P+2*v+ee,X+D+U);let Te=(o?G.closest(o):null)??document.body,Be=G.getBoundingClientRect(),et=Be.left+(Be.width-P)/2,st=Be.top+(Be.height-X)/2,Le=Ue.canvas,wt=`${Le.width}:${Le.height}:${Math.round(et*2)}:${Math.round(st*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,rt=performance.now();N.ctx||(N.ctx=N.canvas.getContext("2d"));let Ge={left:et-v,top:st-D,right:et+P+v,bottom:st+X+U},bt=et-N.lx+scrollX-N.sx,je=st-N.ly+scrollY-N.sy,vt=N.pinned.filter(cn=>{let on=cn.getBoundingClientRect();return on.width>0&&on.height>0&&on.right>Ge.left&&on.left<Ge.right&&on.bottom>Ge.top&&on.top<Ge.bottom}),Ct=scrollX===N.sx&&scrollY===N.sy?vt.every(cn=>N.painted.includes(cn)):N.rigid&&!vt.length&&!N.pins.some(cn=>cn.right>bt-v&&cn.left<bt+P+v&&cn.bottom>je-D&&cn.top<je+X+U),gt=!a&&Ct&&N.size===`${Le.width}:${Le.height}`&&Math.abs(bt)<.05&&Math.abs(je)<.05,Rt=Ue.getTransform(),Ln=wt!==N.key,Pn=!a&&N.ex+N.ey>0&&Ct&&Rt.a===N.a&&Rt.d===N.d&&bt-v>N.box.left-.05&&je-D>N.box.top-.05&&bt+P+v<N.box.right+.05&&je+X+U<N.box.bottom+.05,Gn=N.scrolled;N.scrolled=!1,N.near!==pe.near&&(N.near=pe.near,N.stale=!0);let Jn=rt-N.at>(a?12:120),Sr=gt&&Gn,gn=!!N.ctx&&(N.stale||(Pn?me:Ln&&!gt||Jn&&!Sr));if(clearTimeout(N.timer),N.timer=0,N.ctx&&gn){N.stale=!1,N.key=wt,N.at=rt,N.size=`${Le.width}:${Le.height}`,N.lx=et,N.ly=st,N.sx=scrollX,N.sy=scrollY;let cn=a?0:m,on=a?0:x,$t=Math.round(cn*Rt.a),Kn=Math.round(on*Rt.d);N.ex=$t,N.ey=Kn,N.a=Rt.a,N.d=Rt.d,N.e=Rt.e,N.f=Rt.f,N.box={left:-v-cn,top:-D-on,right:P+v+cn,bottom:X+U+on};let Jt={left:Ge.left-cn,top:Ge.top-on,right:Ge.right+cn,bottom:Ge.bottom+on};(N.canvas.width!==Le.width+2*$t||N.canvas.height!==Le.height+2*Kn)&&(N.canvas.width=Le.width+2*$t,N.canvas.height=Le.height+2*Kn);let Ce=N.ctx;Ce.setTransform(1,0,0,1,0,0),Ce.clearRect(0,0,N.canvas.width,N.canvas.height),Ce.setTransform(Rt.a,Rt.b,Rt.c,Rt.d,Rt.e+$t,Rt.f+Kn);let Yt={pinned:[],touched:!1,loose:!1};Yn(Ce,Te,{origin:{left:et,top:st},region:Jt,pinnedIn:Ge,skip:Nt=>Nt===G||Nt.hasAttribute("data-glass-skip")||!!pe.near?.includes(Nt)||!!i&&Nt.matches(i),onStale:()=>{N.stale=!0,pe.dirty=!0,_.wake()},found:Yt}),N.pinned=Yt.pinned,N.rigid=!Yt.loose,N.painted=[],N.pins=[];for(let Nt of Yt.touched?Yt.pinned:[]){let Ot=Nt.getBoundingClientRect();Ot.width>0&&Ot.height>0&&Ot.right>Ge.left&&Ot.left<Ge.right&&Ot.bottom>Ge.top&&Ot.top<Ge.bottom&&(N.painted.push(Nt),N.pins.push({left:Ot.left-et,top:Ot.top-st,right:Ot.right-et,bottom:Ot.bottom-st}))}}Ue.save(),Ue.setTransform(1,0,0,1,0,0);let Lt=Pn&&!gn,Wn=Lt?-Math.round(N.ex+N.a*bt+N.e-Rt.e):-N.ex,_n=Lt?-Math.round(N.ey+N.d*je+N.f-Rt.f):-N.ey;Ue.drawImage(N.canvas,Wn,_n),Ue.restore(),(Lt?!gt||!Gn&&rt-N.at>Ts.after:Sr&&Jn&&!gn)&&Fl(cn=>N.timer=cn,()=>{N.stale=!0,pe.repaint=!0,_.wake()});let Xn=`${Le.width}:${Le.height}:${Wn}:${_n}`,Tn=Xn!==N.read;return N.read=Xn,Lt&&Tn&&(sf=rt),gn||me||Tn},refract:Oe(44,37,xe)*Math.max(0,He?.refraction??1),magnify:Math.max(0,He?.magnify??0),dispersion:Math.max(0,He?.dispersion??.12),blurCenter:Math.max(0,He?.clearBlur??.35),blurEdge:Math.max(0,He?.clearBlurEdge??2.2),frost:le(h?He?.dark?.tint??dt:dt),blur:Tt,blurMix:He?.frostMix,radial:He?.bendMode==="radial"?.065*Math.max(0,He?.refraction??1):void 0,bezel:sn}:void 0,screenX:te.left+te.width/2,screenY:te.top+te.height/2,scale:te.width/Math.max(P*Me,.001)}},drawn:()=>{Z||(Z=!0,G.dataset.glassReady="")},lost:()=>{delete G.dataset.glassReady,pe.grow=1}},$e=()=>G.matches(":disabled, [aria-disabled='true']"),Ie=()=>{pe.dirty=!0,_.wake()};S.current=Ie,B.current=()=>{!u||G.matches(":disabled")||(H&&b.current==="merged"&&Se.x>=of?pt=!0:at(),Ie())},I.current=()=>{!u||G.matches(":disabled")||(F&&(fe.v+=Es.x,ge.v+=Es.y),Ze=Math.max(0,A.current??rf),_.light(pe),Ie())},nf.set(G,()=>{_.light(pe),Ie()});let ze=()=>nf.delete(G),ct=()=>{!u||$e()||(ne=!0,_.wake())},Et=()=>{ne=!1,_.wake()},Ve=lt=>{!u||lt.pointerType!=="mouse"||$e()||(F=!0,Ie())},Qe=()=>{ne=!1,F=!1,Ie()},qe=(l?G.closest(l):null)??G;qe!==G&&(pe.pressArea=qe),qe.addEventListener("pointerdown",ct),qe.addEventListener("pointerup",Et),qe.addEventListener("pointercancel",Et),qe.addEventListener("pointerenter",Ve),qe.addEventListener("pointerleave",Qe);let Ft=new IntersectionObserver(([lt])=>{pe.visible=lt.isIntersecting,Ie()});Ft.observe(G);let Xt=new ResizeObserver(Ie);Xt.observe(G),G.addEventListener("glass-measure",Ie);let yn=new MutationObserver(Ie);yn.observe(G,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let hn=lt=>{let tn=lt.target instanceof Element?lt.target:null;if(!tn)N.scrolled=!0;else if(tn.contains(G))N.stale=!0;else{let qt=tn.getBoundingClientRect(),Ht=O.getBoundingClientRect();if(!(qt.right>Ht.left&&qt.left<Ht.right&&qt.bottom>Ht.top&&qt.top<Ht.bottom))return}pe.repaint=!0,_.wake()};return V&&addEventListener("scroll",hn,{passive:!0,capture:!0}),_.add(pe),()=>{_.remove(pe),clearTimeout(N.timer),K.clearRect(0,0,O.width,O.height),Ft.disconnect(),Xt.disconnect(),G.removeEventListener("glass-measure",Ie),yn.disconnect(),removeEventListener("scroll",hn,{capture:!0}),qe.removeEventListener("pointerdown",ct),qe.removeEventListener("pointerup",Et),qe.removeEventListener("pointercancel",Et),qe.removeEventListener("pointerenter",Ve),qe.removeEventListener("pointerleave",Qe),delete G.dataset.glassReady,delete G.dataset.glassTone,G.style.removeProperty("--glass-bend");for(let lt of ke)for(let tn of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])lt.el.style.removeProperty(tn);O.style.scale="",S.current=null,I.current=null,B.current=null,ze()}},[e,o,a,m,x,C,i,l,c,u,p]),(0,xn.jsxs)(xn.Fragment,{children:[(0,xn.jsx)(vo,{}),(0,xn.jsx)("canvas",{ref:E,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}qr();qr();var Cn={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Lw=120,Pw=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Fw=`#version 300 es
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
}`,Cs=.19;function Ow(e,t,n,r){let o=i=>i*e*Math.exp(-i/n)+t*Math.exp(-2*i/n);if(e*n/Math.E+t*Math.exp(-96/n)<Cs)return 0;if(o(r)>=Cs)return r;let a=Math.min(n,r);if(o(a)<Cs)return a;let s=r;for(let i=0;i<24;i++){let l=(a+s)/2;o(l)>=Cs?a=l:s=l}return s}var Xo;function cf(){if(Xo!==void 0)return Xo;Xo=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let o=(u,f)=>{let d=t.createShader(u);return d?(t.shaderSource(d,f),t.compileShader(d),d):null},a=o(t.VERTEX_SHADER,Pw),s=o(t.FRAGMENT_SHADER,Fw),i=t.createProgram();if(!a||!s||!i)return null;if(t.attachShader(i,a),t.attachShader(i,s),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS)){for(let u of[a,s])t.getShaderParameter(u,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(u));return null}t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let l=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(i,"uPage"),0);let c={};for(let u of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])c[u]=t.getUniformLocation(i,u);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{Ko?.end(),Xo=null}),Xo={canvas:e,gl:t,at:c,tex:null,tw:0,th:0,picture:n,ctx:r},Xo}var Ko=null;function Dw(e,t,n,r){if(!Iw())return null;let o=jn(),a=cf();if(!o||!a)return null;let{canvas:s,gl:i,at:l,picture:c,ctx:u}=a,f=Math.max(120,t.span??Cn.span),d=f*Cn.reach,p=Math.max(0,Math.floor(e.x-d)),w=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-d)),k=Math.min(innerWidth,Math.ceil(e.x+d)),E=Math.min(innerHeight,Math.ceil(e.y+d)),b=k-p,m=E-w;if(b<8||m<8)return null;let x=Math.min(2,devicePixelRatio||1),C=Ko?.gather??0;Ko?.end();let g=M=>M.hasAttribute("data-glass-skip")||!!t.skip?.(M),S=!1,I=()=>{S=!1,u.setTransform(x,0,0,x,0,0),u.fillStyle=ir(document.body),u.fillRect(0,0,b,m),Yn(u,document.body,{origin:{left:p,top:w},region:{left:p,top:w,right:k,bottom:E},skip:g,onStale:()=>void(S=!0)}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,c),i.generateMipmap(i.TEXTURE_2D)},A=()=>document.getAnimations().some(M=>{if(M.playState!=="running")return!1;let h=M.effect?.target;if(!h)return!1;for(let L=h;L;L=L.parentElement)if(g(L))return!1;let R=h.getBoundingClientRect();return R.width>0&&R.height>0&&R.right>p&&R.left<k&&R.bottom>w&&R.top<E});c.width=Math.round(b*x),c.height=Math.round(m*x),s.width=c.width,s.height=c.height,s.style.left=`${p}px`,s.style.top=`${w}px`,s.style.width=`${b}px`,s.style.height=`${m}px`,i.viewport(0,0,s.width,s.height),i.activeTexture(i.TEXTURE0),!a.tex||a.tw!==c.width||a.th!==c.height?(a.tex&&i.deleteTexture(a.tex),a.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,a.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(c.width,c.height)))+1,i.RGBA8,c.width,c.height),a.tw=c.width,a.th=c.height):i.bindTexture(i.TEXTURE_2D,a.tex),I();let B=performance.now(),$=le(f/600,.25,1),T=.5*d/Math.sqrt(Cn.tight);i.uniform2f(l.uRes,b,m),i.uniform1f(l.uDpr,x),i.uniform2f(l.uO,e.x-p,e.y-w),i.uniform1f(l.uSpan,f),i.uniform1f(l.uReach,d),i.uniform1f(l.uScale,$),i.uniform1f(l.uWidth,T);let O=Cn.pull,G=Cn.falloff*f,K=(t.haze??Cn.haze)*$;i.uniform2f(l.uLean,O,Cn.falloff),i.uniform4f(l.uWave,t.haze??Cn.haze,Cn.crest,Cn.trough,Cn.wake),i.uniform1f(l.uSplit,Cn.split);let _=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,V="",P=()=>{let M=t.keep?.getBoundingClientRect(),h=M?`${M.left},${M.top},${M.width},${M.height}`:"";!M||h===V||(V=h,i.uniform4f(l.uKeep,M.left+M.width/2-p,M.top+M.height/2-w,M.width/2,M.height/2),i.uniform1f(l.uKeepR,Math.min(M.width/2,M.height/2,_)))};i.uniform4f(l.uKeep,0,0,0,0),i.uniform1f(l.uKeepR,0),P();let X=performance.now(),H=!1,de=()=>{},he=()=>{H||(H=!0,de(),removeEventListener("scroll",W,{capture:!0}),removeEventListener("resize",he),s.remove(),Ko===j&&(Ko=null))},W=()=>{r?.()||he()},j={end:he,gather:C};Ko=j;let Q=!0,se=()=>{if(H)return!1;let M=performance.now();r?.()||(S?I():M-B>=Lw&&(B=M,A()&&I())),t.keep?.isConnected&&!r?.()&&P();let h=n(M-X,C,d);if(!h)return he(),!1;j.gather=h.gather;let R=h.ring>0?d:Ow(Math.abs(h.gather)*O,Math.abs(h.haze)*K,G,d);if(R<=0)return Q||(Q=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;Q=!1,i.uniform1f(l.uGather,h.gather),i.uniform1f(l.uHaze,h.haze),i.uniform1f(l.uFront,h.front),i.uniform1f(l.uRing,h.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let L=Math.max(0,Math.floor((e.x-p-R-1)*x)),Y=Math.min(s.width,Math.ceil((e.x-p+R+1)*x)),ne=Math.max(0,Math.floor((e.y-w-R-1)*x)),F=Math.min(s.height,Math.ceil((e.y-w+R+1)*x)),Z=Y-L<s.width||F-ne<s.height;return Z&&(i.enable(i.SCISSOR_TEST),i.scissor(L,s.height-F,Math.max(0,Y-L),Math.max(0,F-ne))),i.drawArrays(i.TRIANGLES,0,3),Z&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",W,{capture:!0,passive:!0}),addEventListener("resize",he),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(s),de=o.drive(se),{end:he,canvas:s}}function Iw(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!jn()&&!!cf()}var lf=2;function uf(e,t={}){let n=0,r=0,o=0,a=0,s=!1,i=Dw(e,t,(l,c,u)=>({gather:n,haze:r,front:o*u,ring:a}),()=>s);return i&&{lean:(l,c=l)=>{n=le(l,0,lf),r=le(c)},ripple:(l,c)=>{o=le(l),a=le(c,0,lf)},still:()=>void(s=!0),end:i.end,canvas:i.canvas}}var df={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function mf(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:df.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:df.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Dl(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Il(e,t,n,r){let o=(a,s,i)=>{let l=1-a;return 3*l*l*a*s+3*l*a*a*i+a*a*a};return a=>{if(a<=0)return 0;if(a>=1)return 1;let s=0,i=1;for(let l=0;l<24;l++){let c=(s+i)/2;o(c,e,n)<a?s=c:i=c}return o((s+i)/2,t,r)}}var hf=Il(.22,1,.36,1),La=[.22,1,.36,1],ff=hf;function Nw(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,o=e.easeY2??1;return t===.22&&n===1&&r===.36&&o===1?hf:((t!==La[0]||n!==La[1]||r!==La[2]||o!==La[3])&&(La=[t,n,r,o],ff=Il(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),o)),ff)}var pf=Il(.42,0,.58,1),On=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function Nl(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Yo=60,Bw=1.4,$w=.22,zw=.5,Gw=100,Ww=.45,_w=.2,Hw=.55;function gf(e,t,n,r,o,a,s){let i=Dl(o),l=Math.min(Math.max(e,0),1)*i,c=l-o.anticipation,u=On(0,Math.max(o.anticipation,.001),l),f=Math.min(Math.max(c/o.travel,0),1),d=Nw(o)(f),p=o.type==="center",w=o.type==="horizontal",k=p?1:Bw,E=t.x+t.w/2,b=t.y+t.h/2,m=Math.min(t.w,t.h)/2,x=w?t.h:t.w,C=p?0:Math.max(0,x/2-m),g=w?Math.PI/2:0,S=Math.cos(g),I=Math.sin(g),A=0;if(!p&&a){let se=w?a.y-b:a.x-E;A=Math.min(Math.max(se/Math.max(x/2,1),-1),1)}let B=A*x/2*o.orientation,$=A*o.orientation*Ww,T=g+$,O=On(0,.45,d),G=Math.cos(T),K=Math.sin(T),_=0;for(let se=0;se<4;se++){let M=(se&1?n:0)-E-B*S,h=(se&2?r:0)-b-B*I;_=Math.max(_,Math.hypot((G*M+K*h)*k,-K*M+G*h))}let V=_+(o.swell+Yo)*k,P=1-On(_w,Hw,f),X=m+Math.max(o.launchGap,0),H=c<0?X+o.inhale*(1-u):X+(V+Gw-X)*d,de=Math.min(zw*Math.max(o.gatherGlow,0),1),he=m-o.rimSoftness,W=_+(o.rimSoftness+o.swell)*k,j=s??Nl(),Q=On(0,.1,d);return j.ox=E+B*Q*S,j.oy=b+B*Q*I,j.tilt=g+$*Q,j.spine=C*(1-O),j.radius=H,j.moved=d,j.squash=1+(k-1)*On(0,.5,d),j.time=l,j.energy=On(0,.05,f)*P,j.swell=o.swell*On(0,.3,d),j.width=n,j.height=r,j.gravity=o.pull*u*(1-On(0,$w,c)),j.glow=c<0?de*u:(de+(1-de)*On(0,.07,f))*P,j.clearRadius=he+(W-he)*pf((c-o.linger)/Math.max(o.rimFade,.01)),j.hairClearRadius=he+(W-he)*pf((c-o.linger-o.hairlineLinger)/Math.max(o.hairlineFade,.01)),j.rim=o.rimStrength*On(0,.1,f)*(1-On(.9,1,l/i)),j.sparkle=On(0,Math.max(o.anticipation,.001)*.35,l),j.flying=Math.max(c,0),j.launched=c>0,j.hasCleared=H>V,j.ring=p,j.sideways=w,j.hold=p?m:0,j}var wo=7,Uw=new Float32Array(wo*3),Ol=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function bf(e,t,n,r,o){let a=Math.max(t/2-r,0),s=Math.max(n/2-r,0),i=4*(a+s+.5*Math.PI*r),l=Uw;for(let c=0;c<wo;c++){let u=Ol(c,12.9898,1.3),f=Ol(c,78.233,4.1),d=Ol(c,39.425,2.7),p=i*(c+.35*u)/wo+e*(-22+44*f)*(1+2*o),w=i/wo*(.2+.25*d),k=(.25+.3*o)*Math.sin(e*(1.1+1.2*u)*(1+o)+c*2.4);l[c*3]=p,l[c*3+1]=w,l[c*3+2]=(.2+2.6*f)*(1+k)}return l}var Vw=.22,qw=.3,Rs=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function vf(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,o=s=>r*s%1,a=o(.5497004779);t.push({index:r,column:(o(.7548776662)*2-1)*.92,heading:o(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(o(.8191725134)),drift:15+50*o(.6710436067),sway:3+11*o(.4142135624),swayRate:2.5+3.5*o(.7320508076),twinkleRate:8+12*o(.2360679775),phase:o(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*o(.6457513111)),size:e.particleSize*(.55+.45*a*a),brightness:.3+.7*o(.6055512755),hop:.16+.14*o(.1231056256),hopOffset:o(.472135955)})}return t}function wf(e,t,n,r,o={x:0,y:0,a:0}){let a=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),s=e.brightness*(.7+.3*a),i=Math.min(Math.max(r.particleSpread,0),1),l=n.x+n.w/2,c=n.y+n.h/2;if(!t.launched){let x=t.time/e.hop+e.hopOffset,C=Math.floor(x),g=x-C,S=On(0,.25,g)*(1-On(.55,1,g)),I=1-On(r.anticipation*.75,r.anticipation,t.time),A=t.sparkle*S*I*s*r.gatherDots;if(t.ring){let j=Rs(e.index,C,1)*2*Math.PI,Q=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,M=Q+Math.max(r.particleReach-Q,0)*Rs(e.index,C,2)-r.particleFlight*g*g;return o.x=l+Math.cos(j)*M,o.y=c+Math.sin(j)*M,o.a=A,o}let B=(t.sideways?n.h:n.w)/2,$=(t.sideways?n.w:n.h)/2,T=(Rs(e.index,C,1)*2-1)*(B+24),O=r.particleGap+r.particleFlight,G=O+Math.max(r.particleReach-O,0)*Rs(e.index,C,2),K=Math.min(n.w,n.h)/2,_=$+G,V=Math.min(Math.max(T,-B+K),B-K),P=t.sideways?l+_:l+T,X=t.sideways?c+T:c-_,H=(t.sideways?l+$:l+V)-P,de=(t.sideways?c+V:c-$)-X,he=Math.max(Math.hypot(H,de),1),W=r.particleFlight*g*g;return o.x=P+H/he*W,o.y=X+de/he*W,o.a=A,o}let f=(1-On(e.life*.55,e.life,t.flying))*s,d=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let x=Math.min(n.w,n.h)/2,C=x+((t.radius-x)*e.pace+e.drift*t.flying)*i,g=Math.cos(e.heading),S=Math.sin(e.heading);return o.x=t.ox+g*C-S*d,o.y=t.oy+S*C+g*d,o.a=f,o}let p=Math.min(n.w,n.h)/2,w=1+Vw*t.moved*e.pace*i,k=e.column*(t.sideways?n.h:n.w)/2*w+d,E=(p+(t.radius-p)*e.pace*i)*(1-qw*e.column*e.column)+e.drift*t.flying*i,b=Math.cos(t.tilt),m=Math.sin(t.tilt);return o.x=t.ox+b*k+m*E,o.y=t.oy+m*k-b*E,o.a=f,o}function As(e){let t=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[n,r,o]=[t(e[0]),t(e[1]),t(e[2])],a=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*o),s=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*o),i=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*o);return[.2104542553*a+.793617785*s-.0040720468*i,1.9779984951*a-2.428592205*s+.4505937099*i,.0259040371*a+.7827717662*s-.808675766*i]}var Bl=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Xw=`#version 300 es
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
}`,Kw=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Yw=`#version 300 es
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
uniform vec3 uLumps[${wo}];
out vec4 outColor;

const float coverZone = ${Yo.toFixed(1)};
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
  for (int i = 0; i < ${wo}; i++) {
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
}`,jw=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Zw=`#version 300 es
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
}`;function yf(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function Ls(e,t,n){let r=e.createProgram();if(e.attachShader(r,yf(e,e.VERTEX_SHADER,t)),e.attachShader(r,yf(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let o=new Map;return{p:r,loc:s=>(o.has(s)||o.set(s,e.getUniformLocation(r,s)),o.get(s))}}var Qw=["uC0","uC1","uC2","uR0","uR1","uR2"],yo=7;function xf(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var Ps=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Ls(r,Bl,Yw),this.blur=Ls(r,Bl,Xw),this.copy=Ls(r,Bl,Kw),this.dot=Ls(r,jw,Zw),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,o=!1){let a=this.gl,s=a.createTexture();return a.bindTexture(a.TEXTURE_2D,s),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r):a.texImage2D(a.TEXTURE_2D,0,a.RGBA,t,n,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,o?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),o&&a.generateMipmap(a.TEXTURE_2D),s}target(t,n){let r=this.gl,o=this.texture(t,n),a=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0),{tex:o,fb:a,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,o,a){let s=this.gl,i=n/this.sizePt.w,l=o*i,c=Math.max(1,Math.round(l/5)),u=Math.max(1,Math.round(n/c)),f=Math.max(1,Math.round(r/c)),d=a;(!d||d.w!==u||d.h!==f)&&(this.drop(d),d=this.target(u,f));let p=this.scratch(u,f);s.viewport(0,0,u,f),s.bindFramebuffer(s.FRAMEBUFFER,d.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let w=l/c;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(w,.01)),s.bindFramebuffer(s.FRAMEBUFFER,p.fb),s.bindTexture(s.TEXTURE_2D,d.tex),s.uniform2f(this.blur.loc("uStep"),1/u,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,d.fb),s.bindTexture(s.TEXTURE_2D,p.tex),s.uniform2f(this.blur.loc("uStep"),0,1/f),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),d}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,o=this.scratches.get(r);return o||(o=this.target(t,n),this.scratches.set(r,o)),o}setScreen(t,n,r,o,a="content"){if(!this.ok)return;let s=this.gl,{w:i,h:l}=xf(t);this.sizePt.w=n,this.sizePt.h=r;let c=this.screens[a];c&&(c.w!==i||c.h!==l)&&(this.dropScreen(c),c=null),c?(s.bindTexture(s.TEXTURE_2D,c.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)):c={sharp:this.texture(i,l,t,!0),near:null,far:null,w:i,h:l},c.near=this.blurred(c.sharp,c.w,c.h,yo,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(o,yo),c.far),this.screens[a]=c,this.farBlur=o}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,o){if(!this.ok)return;let a=this.screens[t];if(!a)return;let{w:s,h:i}=xf(n);if(r<0||o<0||r+s>a.w||o+i>a.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,a.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,r,o,l.RGBA,l.UNSIGNED_BYTE,n),l.generateMipmap(l.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,yo,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,yo),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,yo),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,o,a={}){if(!this.ok)return;let s=this.screens.content;if(!s&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let i=a.same?s:this.screens.revealed??s,l=this.gl,c=this.canvas.width,u=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,c,u),l.disable(l.BLEND);let f=this.main;l.useProgram(f.p);let d=s?null:this.blankTexture();for(let C=0;C<6;C++){let g=C<3?s:i,S=g?C%3===0?g.sharp:C%3===1?g.near.tex:g.far.tex:d;l.activeTexture(l.TEXTURE0+C),l.bindTexture(l.TEXTURE_2D,S),l.uniform1i(f.loc(Qw[C]),C)}l.uniform2f(f.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(f.loc("uPx"),c,u);let p=!!t;if(l.uniform1i(f.loc("uLive"),p?1:0),!t){l.uniform1i(f.loc("uRevealed"),0),this.quadDraw(f);return}let w=s?Math.min(Math.max(a.gain??1,0),1):0,k=t.energy*w,E=t.gravity*w,b=this.field;b[0]=t.ox,b[1]=t.oy,b[2]=t.spine,b[3]=t.radius,b[4]=t.squash,b[5]=t.time,b[6]=k,b[7]=t.swell,b[8]=t.width,b[9]=t.height,b[10]=E,b[11]=t.glow,b[12]=t.clearRadius,b[13]=t.rim,b[14]=t.tilt,b[15]=t.ring?1:0,b[16]=t.hold,b[17]=t.launched?1:0,b[18]=t.hairClearRadius,l.uniform1fv(f.loc("uF"),b);let m=k>0;l.uniform1i(f.loc("uContent"),t.hasCleared?0:1),l.uniform1i(f.loc("uRevealed"),t.launched?1:0),l.uniform1i(f.loc("uLens"),m||E>0?1:0),l.uniform1i(f.loc("uSame"),a.same||i===s?1:0),l.uniform1i(f.loc("uRound"),a.round?1:0),l.uniform1f(f.loc("uFloor"),Math.min(Math.max(a.floor??(this.alpha?0:1),0),1)),l.uniform1f(f.loc("uRelease"),Math.max(a.release??0,0)),l.uniform1f(f.loc("uAmplitude"),n.amplitude),l.uniform1f(f.loc("uLensWidth"),n.lensWidth),l.uniform1f(f.loc("uAberration"),n.aberration),l.uniform1f(f.loc("uBlur"),m?Math.max(n.blur,yo):0),l.uniform1f(f.loc("uBlurAhead"),n.blurAhead),l.uniform1f(f.loc("uBlurBehind"),n.blurBehind),l.uniform1f(f.loc("uNear"),yo);let x=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let C=0;C<x;C++)this.pal.set(As(n.palette.colors[C]),C*3);this.ahead.set(As(n.palette.ahead)),this.behind.set(As(n.palette.behind))}if(l.uniform3fv(f.loc("uPal"),this.pal),l.uniform1i(f.loc("uPalCount"),Math.max(x,1)),l.uniform3fv(f.loc("uAhead"),this.ahead),l.uniform3fv(f.loc("uBehind"),this.behind),l.uniform1f(f.loc("uLead"),n.lead),l.uniform1f(f.loc("uTail"),n.tail),l.uniform1f(f.loc("uStrength"),n.strength),l.uniform1f(f.loc("uRimWidth"),n.rimWidth),l.uniform1f(f.loc("uRimSoftness"),n.rimSoftness),l.uniform1f(f.loc("uCorner"),n.cornerRadius),l.uniform1f(f.loc("uUneven"),n.rimUnevenness),l.uniform1f(f.loc("uPulse"),n.rimPulse),l.uniform1f(f.loc("uHairW"),n.hairlineWidth),l.uniform1f(f.loc("uHairO"),n.hairlineOpacity),l.uniform1f(f.loc("uHairWhite"),n.hairlineWhite),l.uniform3fv(f.loc("uLumps"),r),this.quadDraw(f),o&&o.count>0){let C=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(C.p),l.uniform2f(C.loc("uSize"),this.sizePt.w,this.sizePt.h);let g=c/this.sizePt.w;l.uniform1f(C.loc("uScale"),g),l.uniform1f(C.loc("uPoint"),Math.ceil((n.particleSize+1)*g)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<o.data.length&&(l.bufferData(l.ARRAY_BUFFER,o.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=o.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,o.data,0,o.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,o.count),l.disable(l.BLEND)}}prime(t,n,r,o,a={}){if(!this.ok)return;let s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(t,n,r,o,a),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var Jw=["top","bottom","left","right","center"],kf={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},ey=`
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
`,Mf=200,Os=["pointerdown","wheel","keydown"],ty=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,ny=`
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
}`,jo;function ry(){if(jo!==void 0)return jo;jo=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(l,c)=>{let u=t.createShader(l);return u?(t.shaderSource(u,c),t.compileShader(u),u):null},r=n(t.VERTEX_SHADER,ty),o=n(t.FRAGMENT_SHADER,ny),a=t.createProgram();if(!r||!o||!a)return null;if(t.attachShader(a,r),t.attachShader(a,o),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(o)),null;t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(a,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])i[l]=t.getUniformLocation(a,l);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),jo=void 0}),Ef(),jo={canvas:e,gl:t,at:i,hue:Math.random()*.4,born:performance.now()},jo}function Ef(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=ey,document.head.appendChild(e)}function Ds(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let o=getComputedStyle(n),a=o.getPropertyValue("view-transition-name");a&&a!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=o.display!=="none"}n=r?t.nextNode():oy(t)}}function oy(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function Tf(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var Pa,ay=393*852,sy=9e6,iy={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function ly(){if(Pa!==void 0)return Pa;Pa=null;let e=document.createElement("canvas"),t=new Ps(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let o=document.createElement("canvas");return o.setAttribute("aria-hidden","true"),o.setAttribute("data-glass-skip",""),o.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",o},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let o of r.pictures)o.remove();Pa=void 0}),Ef();try{let o=document.createElement("style");o.setAttribute("data-sweep-cut",""),document.head.appendChild(o);let a=o.sheet;a&&(a.insertRule("html[data-sweep]::view-transition-old(root) {}",0),a.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[a.cssRules[0],a.cssRules[1]])}catch{}return Pa=r,r}var cy=e=>{let[t,n,r]=Rf(e);return[t*255,n*255,r*255]},Fs=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function uy(e,t){if(e){let[r,o,a,s]=[0,1,2,3].map(i=>cy(e[i%e.length]));return{colors:[o,a,r,s,o,Fs(a,s,.5),Fs(o,r,.5)],ahead:s,behind:r}}let n=r=>[0,1,2].map(o=>le(t.a[o]+t.b[o]*Math.cos(2*Math.PI*(t.c[o]*r+t.d[o])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:Fs(n(.2),[255,255,255],.45),behind:Fs(n(.7),[0,0,0],.3)}}function dy({point:e,keep:t,under:n,span:r,above:o,work:a,change:s,S:i,from:l,colors:c,taken:u,engine:f,w:d}){xo=!0;let p=t instanceof HTMLElement?t:null,w=p?.contains(document.activeElement)?document.activeElement:null;p&&(p.inert=!0);let k=()=>{!p||!p.inert||(p.inert=!1,w?.isConnected&&document.activeElement===document.body&&w.focus({preventScroll:!0}))},{canvas:E,renderer:b,pictures:m}=d,x=document.documentElement,C=innerWidth,g=innerHeight,S=u?.lean.canvas.isConnected?u:null,I=S?S.lean:Lf(e,r,t,o),A=S?.gather??0,B=S?.haze??0,$=Pf(t,e,i.sink,A),T=()=>i.beat>0?Zo(i.beat):void 0,O=l==="center",G=O?"center":l==="left"||l==="right"?"horizontal":"vertical",K=l==="right",_=l==="top",V=le(Math.sqrt(C*g/ay),.6,2.2),P=C/V,X=g/V,H=mf(G),de=H;for(let[pe,$e]of Object.entries({...iy,...i.wave}))typeof $e=="number"&&Number.isFinite($e)&&(de[pe]=$e);H.palette=uy(c,i.palette),H.cornerRadius=0,H.hairlineWidth/=Math.sqrt(V),H.particleSize/=Math.sqrt(V);let he=Dl(H),W=vf(H),j={data:new Float32Array(W.length*3),count:0},Q=Nl(),se={x:0,y:0,a:0},M=O&&n?.isConnected?n.getBoundingClientRect():null,h=K?C-e.x:e.x,R=_?g-e.y:e.y,L;if(O)L=M&&M.width>0?{x:M.left,y:M.top,w:M.width,h:M.height}:{x:h-29*V,y:R-29*V,w:58*V,h:58*V};else if(G==="horizontal"){let pe=Math.min(g*.5,240*V);L={x:-20*V,y:R-pe/2,w:40*V,h:pe}}else{let pe=Math.min(C-48*V,345*V);L={x:h-pe/2,y:g-20*V,w:pe,h:40*V}}let Y={x:L.x/V,y:L.y/V,w:L.w/V,h:L.h/V},ne=Math.min(2,devicePixelRatio||1,Math.sqrt(sy/(C*g))),F=Math.max(1,Math.round(C*ne)),Z=Math.max(1,Math.round(g*ne)),N=pe=>pe.hasAttribute("data-glass-skip")||pe===t,ve=(pe,$e)=>{let Ie=m[pe];Ie.isConnected||document.body.appendChild(Ie),(Ie.width!==F||Ie.height!==Z)&&(Ie.width=F,Ie.height=Z);let ze=Ie.getContext("2d");return ze?(ze.setTransform(K?-ne:ne,0,0,_?-ne:ne,K?F:0,_?Z:0),ze.globalAlpha=1,ze.fillStyle=ir(document.body),ze.fillRect(0,0,C,g),Yn(ze,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:C,bottom:g},skip:N}),b.setScreen(Ie,P,X,H.blur,$e),!0):!1};E.width=F,E.height=Z,E.style.width=`${C}px`,E.style.height=`${g}px`,E.style.transform=K||_?`scale(${K?-1:1}, ${_?-1:1})`:"",b.clear();let fe=(pe=0,$e=0)=>{let Ie=Q.radius-Yo;if(Ie<=0)return"none";let ze=[],ct=(Qe,qe)=>ze.push(`${(Qe-pe).toFixed(1)}px ${(qe-$e).toFixed(1)}px`);for(let[Qe,qe]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])ct(Qe*C,qe*g);let Et=Math.cos(Q.tilt),Ve=Math.sin(Q.tilt);for(let Qe=0;Qe<=56;Qe++){let qe=Qe/56*Math.PI*2,Ft=((Math.cos(qe)>=0?Q.spine:-Q.spine)+Ie*Math.cos(qe))/Q.squash,Xt=Ie*Math.sin(qe),yn=(Q.ox+Et*Ft-Ve*Xt)*V,hn=(Q.oy+Ve*Ft+Et*Xt)*V;ct(K?C-yn:yn,_?g-hn:hn)}return`polygon(evenodd, ${ze.join(", ")})`},ge=Yo+H.swell+12,we="waiting",Se=performance.now(),ke=0,We=0,Ye=0,St=1,ft={gather:A,haze:B},ae=!1,Fe=null,Ze=null,tt=new Set,pt=()=>{for(let pe of d.cut??[])pe.style.clipPath=""},at=()=>{let pe=!!Fe&&!Q.hasCleared;Fe?.skipTransition(),I?.end(),I=null,k(),pe&&ae&&(ae=!1,ve(1,"content"))},Xe=pe=>{at(),pe instanceof PointerEvent&&pe.isPrimary&&pe.button===0&&Af(pe)},Mt=()=>{Fe=null,Ze?.cancel(),Ze=null,pt();for(let pe of Os)removeEventListener(pe,Xe,!0);x.removeAttribute("data-sweep"),Tf(tt),t?.removeAttribute("data-sweep-kept"),we==="run"&&at()},Pt=()=>{Ye=performance.now(),St=ft.gather,we="run"},kn=pe=>pe.catch(()=>{}).then(()=>{at(),ae=!1,ve(0,"content"),requestAnimationFrame(Pt)}),_t=()=>{we="turn",I?.still(),ve(0,"content"),document.body.appendChild(E),Ds(tt),x.setAttribute("data-sweep",""),M&&t?.setAttribute("data-sweep-kept","");let pe=Promise.resolve(),$e=!1,Ie=document.startViewTransition(async()=>{pe=Promise.resolve().then(s),$e=!await Promise.race([pe.then(()=>!0,()=>!0),Zo(Mf).then(()=>!1)]),$e||(ae=ve(1,"revealed"),Ds(tt))});Fe=Ie,Ie.finished.catch(()=>{}).then(Mt),Ie.ready.then(()=>{if($e){Ie.skipTransition(),kn(pe);return}if(M)try{Ze=x.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),Ze.pause()}catch{}for(let ze of Os)addEventListener(ze,Xe,{capture:!0,passive:!0});Pt()},()=>void kn(pe))},vn=()=>{I?.end(),I=null,$.end(),Fe?.skipTransition(),pt(),b.lost||b.clear(),E.remove(),xo=!1,k()};Promise.all([a,Zo(i.gather)]).then(T).then(()=>{ke=performance.now(),We=ft.gather,we="snap"},vn);let wn=M?Math.max(...[M.left,M.right].flatMap(pe=>[M.top,M.bottom].map($e=>Math.hypot(pe-(M.left+M.width/2),$e-(M.top+M.height/2))))):0;return f.drive(()=>{if(!xo)return!1;let pe=performance.now(),{gather:$e,haze:Ie}=ft;if(we==="waiting"||we==="snap"){let ze=le((pe-Se)/(i.gather+i.beat));if($e=A+Math.max(0,i.hold-A)*lr(ze)*ze,Ie=B,we==="snap"){let ct=Math.max(i.strike,We),Et=ct>0?i.snap*(1-We/ct):0,Ve=Et>0?le((pe-ke)/Et):1;if($e=We+(ct-We)*Cf(Ve),Ie=B+(1-B)*lr(Ve),Ve>=1)return ft={gather:$e,haze:Ie},I?.lean($e,Ie),$.to($e),_t(),!0}}else if(we==="run"){if(b.lost)return vn(),!1;let ze=pe-Ye,ct=le(ze/(he*1e3)),Et=Math.max(0,1-ze/Math.max(1,i.letGo))**2;if($e=St*Et,Ie=Math.min(1,St)*Et,ct>=1)return vn(),!1;if(gf(ct,Y,P,X,H,null,Q),Fe){if(Q.hasCleared)at();else if(d.cut){d.cut[0].style.clipPath=fe();let Qe=I?.canvas.getBoundingClientRect();d.cut[1].style.clipPath=Qe?fe(Qe.left,Qe.top):""}Ze&&(Ze.currentTime=lr(le((Q.radius*V-wn-24)/(.3*g)))*1e3)}let Ve=0;for(let Qe of W)wf(Qe,Q,Y,H,se),!(se.a<=.002)&&(j.data[Ve*3]=se.x,j.data[Ve*3+1]=se.y,j.data[Ve*3+2]=Math.floor(Qe.size*10)+Math.min(se.a,.999),Ve++);j.count=Ve,b.setSize(P,X),b.setBlur(H.blur),b.render(Q,H,bf(ct*he,P,X,0,H.rimPulse),j,{floor:0,gain:1,round:!0,same:!ae,release:ae?ge:0})}return ft={gather:$e,haze:Ie},I?.lean($e,Ie),$.to($e),!0}),!0}var lr=e=>e*e*(3-2*e),Cf=e=>1-(1-e)**3,Rf=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Zo=e=>new Promise(t=>setTimeout(t,e));function Af(e){let t=o=>{if(r(),o.target!==document.documentElement)return;let a=document.elementFromPoint(e.clientX,e.clientY);!(a instanceof HTMLElement)||a===document.documentElement||(o.stopImmediatePropagation(),a.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),a.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function fy({zone:e,along:t,lag:n,center:r,sideways:o,far:a}){let l=n+e,c=Math.ceil((l+e+1.5*t)/4),u=c*4,f=document.createElement("canvas");f.width=o?c:96,f.height=o?96:c;let d=f.getContext("2d");if(!d)return null;let p=d.createImageData(f.width,f.height);for(let E=0;E<96;E++){let b=le(((E+.5)/96-r)/.5,-1,1),m=l-n*b*b;for(let x=0;x<c;x++){let C=le(((x+.5)*4-m+e)/(2*e)),g=a?c-1-x:x;p.data[(o?E*f.width+g:g*f.width+E)*4+3]=Math.round(255*C*C*(3-2*C))}}d.putImageData(p,0,0);let w=f.toDataURL("image/png"),k=new Image;return k.src=w,k.decode?.().catch(()=>{}),{url:w,length:u,crest:l,read:k}}var xo=!1,py=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Lf=(e,t,n,r)=>uf(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(o=>o===n)});function Pf(e,t,n,r){let o=n>0&&e instanceof HTMLElement?e:null;if(!o)return{to:i=>{},end:()=>{}};let a=o.getBoundingClientRect(),s={origin:o.style.transformOrigin,transform:o.style.transform};return o.style.transformOrigin=`${t.x-a.left}px ${t.y-a.top}px`,{to:i=>void(o.style.transform=`scale(${(1/(1+n*Cn.pull*Math.max(0,i-r))).toFixed(4)})`),end:()=>{o.style.transformOrigin=s.origin,o.style.transform=s.transform}}}var Sf=null;function Ff({at:e,keep:t,under:n=t,span:r,above:o,tune:a,work:s,change:i,...l}){let c={...kf,...a},u=l.from??c.from,f=l.colors!==void 0?l.colors:c.colors,d=Sf;Sf=null;let p=py()&&!xo?jn():null,w=p&&c.look==="wave"?ly():null;if(p&&w)return dy({point:e,keep:t,under:n,span:r,above:o,work:s,change:i,S:c,from:u,colors:f?.length?f:null,taken:d,engine:p,w});let k=p&&ry();if(!p||!k)return d?.lean.end(),!1;xo=!0;let E=t instanceof HTMLElement?t:null,b=E?.contains(document.activeElement)?document.activeElement:null;E&&(E.inert=!0);let{canvas:m,gl:x,at:C}=k,g=document.documentElement,S=innerWidth,I=innerHeight,A=Math.min(2,devicePixelRatio||1),B=d?.lean.canvas.isConnected?d:null,$=B?B.lean:Lf(e,r,t,o),T=B?.gather??0,O=B?.haze??0,G=Pf(t,e,c.sink,T),K=()=>c.beat>0?Zo(c.beat):void 0,_=f?.length?f:null,V=u==="center",P=u==="left"||u==="right",X=u==="bottom"||u==="right",H=c.wake>0&&!!_,de=Math.max(.2,c.linger),he=H?de:Math.max(.2,Math.sqrt(4.6/c.tight)),W=Math.hypot(Math.max(e.x,S-e.x),Math.max(e.y,I-e.y))/I,j=V?{start:0,end:W+he}:{start:-.2,end:1+he+c.curve},Q=le(P?e.y/I:e.x/S),se=(pe,$e)=>{let Ie=X?1-$e:$e;return P?[Ie*S,pe*I]:[pe*S,Ie*I]},M=(pe,$e=0,Ie=0)=>{let ze=j.start+(j.end-j.start)*pe,ct=[],Et=(Ve,Qe)=>ct.push(`${(Ve-$e).toFixed(1)}px ${(Qe-Ie).toFixed(1)}px`);if(V){let Ve=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[Qe,qe]of Ve)Et(Qe*S,qe*I);for(let Qe=0;Qe<=48;Qe++){let qe=Qe/48*Math.PI*2;Et(e.x+Math.cos(qe)*ze*I,e.y+Math.sin(qe)*ze*I)}return`polygon(evenodd, ${ct.join(", ")})`}for(let Ve=0;Ve<=32;Ve++){let Qe=-.02+1.04*Ve/32,qe=le((Qe-Q)/.5,-1,1);Et(...se(Qe,ze-c.curve*qe*qe))}return Et(...se(1.02,ze+3)),Et(...se(-.02,ze+3)),`polygon(${ct.join(", ")})`},h=P?S:I,R=V?0:Math.max(0,c.soft)*.5*h/Math.sqrt(c.tight),L=R>0?fy({zone:R,along:h,lag:c.curve*h,center:Q,sideways:P,far:X}):null,Y=((V?W:1+c.curve+R/h)-j.start)/(j.end-j.start);m.width=Math.round(S*A),m.height=Math.round(I*A),m.style.width=`${S}px`,m.style.height=`${I}px`,x.viewport(0,0,m.width,m.height),x.uniform2f(C.uRes,m.width,m.height),x.uniform1f(C.uTight,c.tight),x.uniform2f(C.uTravel,j.start,j.end),x.uniform1f(C.uHue,k.hue),x.uniform1f(C.uBrightness,g.getAttribute("data-theme")==="dark"?c.dim:c.brightness),x.uniform1f(C.uSwell,c.swell),x.uniform1f(C.uCurve,c.curve),x.uniform1f(C.uCenter,Q),x.uniform1f(C.uFrom,Jw.indexOf(u)),x.uniform2f(C.uOrigin,e.x*A,e.y*A),x.uniform1f(C.uEdge,c.edge*A),x.uniform1f(C.uTones,c.tones),x.uniform1f(C.uWake,c.wake*A),x.uniform1f(C.uLine,Math.max(.5,c.line)*A),x.uniform1f(C.uDots,c.dots),x.uniform1f(C.uDpr,A),x.uniform1f(C.uLinger,de);let ne=V&&n?n.getBoundingClientRect():null,F=()=>{let pe=n?.isConnected?n.getBoundingClientRect():null;if(!n||!pe||pe.width<=0)return;let $e=Math.min(pe.width/2,pe.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);x.uniform4f(C.uUnder,(pe.left+pe.width/2)*A,(pe.top+pe.height/2)*A,pe.width/2*A,pe.height/2*A),x.uniform1f(C.uUnderR,$e*A)};x.uniform4f(C.uUnder,0,0,0,0),ne&&F();let Z=ne?Math.max(Math.hypot(ne.left-e.x,ne.top-e.y),Math.hypot(ne.right-e.x,ne.top-e.y),Math.hypot(ne.left-e.x,ne.bottom-e.y),Math.hypot(ne.right-e.x,ne.bottom-e.y)):0,N=[(Z+24)/(j.end*I),(Z+24)/(j.end*I)+.3/j.end].map(pe=>le(pe,0,.98)),ve=pe=>1-lr(le((pe-N[0])/Math.max(.001,N[1]-N[0])));if(x.uniform1f(C.uStops,_?1:0),_)for(let pe=0;pe<4;pe++)x.uniform3f(C[`uC${pe}`],...Rf(_[pe%_.length]));let{a:fe,b:ge,c:we,d:Se}=c.palette;x.uniform3f(C.uPalA,fe[0],fe[1],fe[2]),x.uniform3f(C.uPalB,ge[0],ge[1],ge[2]),x.uniform3f(C.uPalC,we[0],we[1],we[2]),x.uniform3f(C.uPalD,Se[0],Se[1],Se[2]),x.clearColor(0,0,0,0),x.clear(x.COLOR_BUFFER_BIT),document.body.appendChild(m);let ke=c.hold>=c.strike,We="waiting",Ye=performance.now(),St=0,ft=0,ae=0,Fe=1,Ze=1,tt={gather:T,haze:O,progress:0,strength:0},pt=null,at=[],Xe=new Set,Mt=()=>{pt?.skipTransition(),$?.end(),$=null},Pt=pe=>{Mt(),pe instanceof PointerEvent&&pe.isPrimary&&pe.button===0&&Af(pe)},kn=()=>{pt=null;for(let pe of at)pe.cancel();at=[];for(let pe of Os)removeEventListener(pe,Pt,!0);g.removeAttribute("data-sweep"),Tf(Xe),t?.removeAttribute("data-sweep-kept"),We==="run"&&Mt()},_t=()=>{ae=performance.now(),Fe=tt.strength,Ze=tt.gather,We="run"},vn=()=>{We="turn",$?.still(),Ds(Xe),g.setAttribute("data-sweep",""),ne&&t?.setAttribute("data-sweep-kept","");let pe=Promise.resolve(),$e=!1,Ie=document.startViewTransition(async()=>{pe=Promise.resolve().then(i),$e=!await Promise.race([pe.then(()=>!0,()=>!0),Zo(Mf).then(()=>!1)]),$e||Ds(Xe)});pt=Ie,Ie.finished.catch(()=>{}).then(kn),Ie.ready.then(()=>{if($e){Ie.skipTransition(),pe.catch(()=>{}).then(()=>{Mt(),requestAnimationFrame(_t)});return}let ze=(Qe,qe=0,Ft=0)=>{try{let Xt=g.animate({clipPath:[M(0,qe,Ft),M(1,qe,Ft)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Qe});Xt.pause(),at.push(Xt)}catch{}},ct=(Qe,qe=0,Ft=0)=>{if(!L)return!1;try{let Xt=tn=>{let qt=(j.start+(j.end-j.start)*tn)*h-L.crest,Ht=X?h-qt-L.length:qt;return P?`${(Ht-qe).toFixed(1)}px ${-Ft}px`:`${-qe}px ${(Ht-Ft).toFixed(1)}px`},yn=P?`${L.length}px ${I}px`:`${S}px ${L.length}px`,hn=`url("${L.url}")`,lt=g.animate({maskImage:[hn,hn],maskSize:[yn,yn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Xt(0),Xt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Qe});return lt.pause(),at.push(lt),!0}catch{return!1}},Et=(Qe,qe=0,Ft=0)=>void(ct(Qe,qe,Ft)||ze(Qe,qe,Ft));Et("::view-transition-old(root)");let Ve=$?.canvas.getBoundingClientRect();if(Ve&&Et("::view-transition-new(sweep-lean)",Ve.left,Ve.top),ne)try{let Qe=g.animate({opacity:[1,1,0,0],offset:[0,N[0],N[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});Qe.pause(),at.push(Qe)}catch{}for(let Qe of Os)addEventListener(Qe,Pt,{capture:!0,passive:!0});_t()},()=>pe.catch(()=>{}).then(()=>{Mt(),_t()}))},wn=()=>{$?.end(),$=null,G.end(),pt?.skipTransition(),m.remove(),xo=!1,E&&(E.inert=!1,b?.isConnected&&document.activeElement===document.body&&b.focus({preventScroll:!0}))};return Promise.all([s,Zo(c.gather)]).then(K).then(()=>{St=performance.now(),ft=tt.gather,We="snap"},wn),p.drive(()=>{if(!xo)return!1;let pe=performance.now(),{gather:$e,haze:Ie,progress:ze,strength:ct}=tt,Et={along:0,ring:0};if(We==="waiting"||We==="snap"){let Ve=le((pe-Ye)/(c.gather+c.beat));if($e=T+Math.max(0,c.hold-T)*lr(Ve)*Ve,Ie=ke?Math.max(O,Math.min(1,$e)):O,ct=(ke?1:.55)*lr(Ve),ze=c.peek*lr(Ve),We==="snap"){let Qe=Math.max(c.strike,ft),qe=Qe>0?c.snap*(1-ft/Qe):0,Ft=qe>0?le((pe-St)/qe):1;$e=ft+(Qe-ft)*Cf(Ft),Ie=O+(1-O)*lr(Ft),ct=Math.max(ct,lr(Ft)),Ft>=1&&vn()}}else if(We==="run"){let Ve=pe-ae,Qe=le(Ve/c.run),qe=Math.max(0,1-Ve/c.release)**2;$e=Ze*qe,Ie=Math.min(1,Ze)*qe;let Ft=c.rippleRun>0?le(Ve/c.rippleRun):1;Et={along:Cn.peek+(1-Cn.peek)*(1-(1-Ft)**2.4),ring:c.ripple*(1-Ft)**1.2*lr(le(Ve/c.ramp))},ze=c.peek+(1-c.peek)*(1-(1-Qe)**2.4),ct=(H?1-lr(le((Qe-.7)/.3)):(1-Qe)**1.2)*(Fe+(1-Fe)*lr(le(Ve/c.ramp)));for(let Xt of at)Xt.currentTime=le(ze)*1e3;if(pt&&ze>=Y&&Mt(),Qe>=1)return wn(),!1}return tt={gather:$e,haze:Ie,progress:ze,strength:ct},$?.lean($e,Ie),G.to($e),$?.ripple(Et.along,Et.ring),x.uniform1f(C.uTime,(pe-k.born)/1e3),x.uniform1f(C.uProgress,ze),x.uniform1f(C.uAlpha,le(ct*c.alpha,0,1.5)),x.uniform1f(C.uUnderA,We==="run"?ve(ze):1),x.uniform1f(C.uDusk,le(c.dusk)*le($e)),ne&&F(),x.clear(x.COLOR_BUFFER_BIT),x.drawArrays(x.TRIANGLE_STRIP,0,4),!0}),!0}function Of(e,t=kf.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),o={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},a=0;for(let u of document.querySelectorAll("[data-sweep-above]"))a=Math.max(a,u.getBoundingClientRect().bottom);let s=a<o.y?a:0,i=t==="top"?{x:o.x,y:s}:t==="bottom"?{x:o.x,y:innerHeight}:t==="left"?{x:0,y:o.y}:t==="right"?{x:innerWidth,y:o.y}:o,l=t==="center"&&a<o.y?(o.y-a)/Cn.reach:1/0,c=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:i,keep:e.closest("[data-sweep-keep]")??e,under:c,span:Math.min(innerWidth,innerHeight,l),above:s,from:t}}var rn=require("react/jsx-runtime"),my={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},hy=3,gy={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},Df={duration:.25,gap:.01},by=.25,vy=.54,wy=.6,yy=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,Is=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,xy={maskImage:`${Is("to right")},${Is("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${Is("to right")},${Is("to bottom")}`,WebkitMaskComposite:"source-in"},If={scale:"var(--glass-bend, 1)"},$l="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",zl={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},Sy=()=>(0,rn.jsxs)("svg",{...zl,strokeWidth:"2",children:[(0,rn.jsx)("path",{d:"M4 12h14"}),(0,rn.jsx)("path",{d:"m11 5 7 7-7 7"})]}),ky=()=>(0,rn.jsx)("svg",{...zl,strokeWidth:"2.5","data-glass-spin":"",children:(0,rn.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),My=()=>(0,rn.jsx)("svg",{...zl,strokeWidth:"2.5",children:(0,rn.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function Gl({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:o,errorLabel:a,resetAfter:s=0,resetKey:i,icon:l,sweep:c=!1,material:u="clear",size:f="md",tint:d,disabled:p=!1,className:w="",type:k="button",...E}){let b=my[f],[m,x]=(0,Dn.useState)("idle"),[C,g]=(0,Dn.useState)(!1),[S,I]=(0,Dn.useState)(!1),[A,B]=(0,Dn.useState)(),[$,T]=(0,Dn.useState)(0),O=(0,Dn.useRef)(null),G=(0,Dn.useRef)(!0),K=m==="pending"?r??e:m==="success"?o??e:C?a??e:e;(0,Dn.useEffect)(()=>{let W=O.current;if(!W)return;let j=new ResizeObserver(()=>B(W.offsetWidth));return j.observe(W),()=>j.disconnect()},[]),(0,Dn.useEffect)(()=>(G.current=!0,()=>{G.current=!1}),[]),(0,Dn.useEffect)(()=>{if(m!=="success"||!s)return;let W=setTimeout(()=>x("idle"),s);return()=>clearTimeout(W)},[m,s]);let _=(0,Dn.useRef)(0),V=(0,Dn.useRef)(i);(0,Dn.useEffect)(()=>{Object.is(V.current,i)||(V.current=i,_.current++,x("idle"),g(!1))},[i]);let P=W=>{if(m!=="idle"||p)return;let j=++_.current,Q=()=>G.current&&j===_.current;I(!0),g(!1),x("pending");let se=new Promise(ne=>ne(t())),M=()=>{Q()&&(x("success"),T(ne=>ne+1))},h=ne=>{Q()&&(x("idle"),g(!0)),n?.(ne)},R=c===!0?{}:c||null;if(!R)return void se.then(M,h);let L=()=>{let ne;return(0,Nf.flushSync)(()=>{M(),ne=R.change?.()}),ne},Y=Of(W,R.from);u==="clear"&&(Y.under=null),Ff({...Y,colors:R.colors,tune:R.tune,work:se,change:L})?se.catch(h):se.then(L,h)},X=S?{"data-glass-in":""}:{},H=typeof K=="string",de=S?H?Df.duration+Df.gap*Math.max(0,Array.from(K).length-1):by:0,he=Math.max(de,S?vy:0)+wy;return(0,rn.jsxs)("button",{type:k,"data-glass-host":"","data-glass-tempo":"quick","data-state":m,"aria-busy":m==="pending","aria-disabled":m!=="idle"||void 0,disabled:p,onClick:W=>P(W.currentTarget),style:{paddingRight:b.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${b.host} ${gy[u]} ${w}`,...E,children:[(0,rn.jsx)(Xr,{material:u,tint:d,droplet:m==="idle"?"apart":"merged",pulse:$,pulseHold:he}),(0,rn.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:yy}),(0,rn.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${$l}`,style:{width:A,...xy,...If},children:[(0,rn.jsx)("span",{ref:O,className:"invisible absolute",children:K}),H?(0,rn.jsx)("span",{children:Array.from(K,(W,j)=>(0,rn.jsx)("span",{...S?{"data-glass-letter":""}:{},style:{"--glass-c":j},children:W},j))},m):(0,rn.jsx)("span",{...X,children:K},m)]}),(0,rn.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${$l}`,style:{width:m==="idle"?b.apart-b.merged:0}}),m==="idle"&&(0,rn.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:b.cap}}),(0,rn.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${$l} ${b.drop}`,style:{...If,translate:m==="idle"?void 0:`${-hy}px`},children:(0,rn.jsx)("span",{className:"flex",...X,children:m==="pending"?(0,rn.jsx)(ky,{}):m==="success"?(0,rn.jsx)(My,{}):l??(0,rn.jsx)(Sy,{})},m)}),(0,rn.jsx)("span",{className:"sr-only",children:e}),(0,rn.jsx)("span",{role:"status",className:"sr-only",children:m==="pending"?r??"":m==="success"?o??"":C?a??"":""})]})}var Ns=require("react");qr();var cr=require("react/jsx-runtime"),_l=80,Wl=_l*1.35/120,Ey=3.5,Ty=1.6;function Bf({children:e,dotColor:t,speed:n=.4,tint:r=.82,className:o=""}){let a=(0,Ns.useRef)(null);return(0,Ns.useEffect)(()=>{let s=a.current,i=s?.parentElement,l=s?.getContext("2d"),c=jn();if(!s||!i||!l||!c)return;let u=0,f=0,d=[1,1,1],p="blue",w="white",k="white",E="600 12px sans-serif",b=0,m=!1,x=1,C=!1,g={canvas:document.createElement("canvas"),small:document.createElement("canvas"),stale:!0,at:0},S=()=>{u=i.offsetWidth,f=i.offsetHeight;let K=c.resolveColor(ir(i.parentElement));d=[K[0],K[1],K[2]];let _="glassReady"in i.dataset;_&&delete i.dataset.glassReady;let V=getComputedStyle(i),P=c.resolveColor(V.backgroundColor);_&&(i.dataset.glassReady=""),p=bo([P[0],P[1],P[2]]),w=V.color,k=t??V.color,E=`${V.fontWeight} ${V.fontSize} ${V.fontFamily}`,g.stale=!0},I={canvas:s,ctx:l,dirty:!0,visible:!1,step:(K,_)=>(m=_,_||!I.visible?!1:(x+=((C?Ey:1)-x)*Math.min(1,K*Ty),b+=K*n*x,!0)),lens:K=>{if((K||!u)&&S(),u<2||f<2)return null;let _=6,V=8,P=Math.round(f*.9+6),X=i.getBoundingClientRect();return{left:-_,top:-V,width:u+2*_,height:f+V+P,unit:f/_l,cx:_+u/2,cy:V+f/2,hx:u/2,hy:f/2,radius:999,bodyX:0,bevel:_l*.42,shadow:.1,shadowSoftness:30*Wl,shadowOffset:12*Wl,strength:1,color:d,surface:d,edgeClear:0,refraction:{paint:H=>{let de=H.getTransform().a;H.translate(_,V);let he=performance.now(),W=H.canvas.width,j=H.canvas.height;if(g.stale||he-g.at>500){g.stale=!1,g.at=he;let M=Math.max(1,Math.round(W/4)),h=Math.max(1,Math.round(j/4));g.small.width=M,g.small.height=h;let R=g.small.getContext("2d");if(R){R.setTransform(de/4,0,0,de/4,_*de/4,V*de/4),R.fillStyle=bo(d),R.fillRect(-_,-V,W,j);let L=i.offsetParent??document.body;Yn(R,L,{origin:{left:X.left,top:X.top},region:{left:X.left-_,top:X.top-V,right:X.right+_,bottom:X.bottom+P},skip:Y=>Y===i,onStale:()=>{g.stale=!0,I.dirty=!0,c.wake()}})}}H.save(),H.setTransform(1,0,0,1,0,0),H.imageSmoothingQuality="high",H.drawImage(g.small,0,0,W,j),H.restore(),H.globalAlpha=r,H.fillStyle=p,H.fillRect(-_,-V,u+2*_,f+V+P),H.globalAlpha=1,H.font=E,H.textBaseline="middle",H.fillStyle=w;let Q=f/2+.5;if(m){H.textAlign="center",H.fillText(e,u/2,Q);return}let se=H.measureText(e).width+12;H.textAlign="left";for(let M=-(b%1*se)-se;M<u+se;M+=se)H.fillStyle=w,H.fillText(e,M+6,Q),H.fillStyle=k,H.fillRect(M-2,f/2-1.5,4,4)},refract:22*Wl,magnify:.1,dispersion:.12,blurCenter:0,blurEdge:2.2,frost:0},cursorLight:!0,pointerLight:!0,reflection:r>.6?void 0:{height:f,paint:(H,de)=>{Vr(H,document.body,{left:X.left-_,top:X.top-V,width:u+2*_,height:f+V+P},de,{skip:he=>he===i||he.hasAttribute("data-glass-skip"),onStale:A})}},screenX:X.left+u/2,screenY:X.top+f/2}},drawn:()=>{i.dataset.glassReady=""},lost:()=>{delete i.dataset.glassReady}},A=()=>{I.dirty=!0,c.wake()},B=new IntersectionObserver(([K])=>{I.visible=K.isIntersecting,A()});B.observe(i);let $=new ResizeObserver(A);$.observe(i);let T=i.offsetParent;T&&$.observe(T);let O=K=>{K.pointerType==="mouse"&&(C=!0)},G=()=>{C=!1};return T?.addEventListener("pointerenter",O),T?.addEventListener("pointerleave",G),c.add(I),()=>{c.remove(I),l.clearRect(0,0,s.width,s.height),B.disconnect(),$.disconnect(),T?.removeEventListener("pointerenter",O),T?.removeEventListener("pointerleave",G),delete i.dataset.glassReady}},[e,t,n,r]),(0,cr.jsxs)("span",{"data-glass-host":"",className:`pointer-events-none inline-flex h-[22px] w-16 items-center overflow-visible rounded-full bg-[#3291FF] text-xs leading-none font-semibold tracking-[-0.01em] [:where(&)]:text-white ${o}`,children:[(0,cr.jsx)(vo,{}),(0,cr.jsx)("canvas",{ref:a,"aria-hidden":!0,style:{position:"absolute",maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,cr.jsx)("span",{className:"sr-only",children:e}),(0,cr.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"flex w-full overflow-hidden rounded-full [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_82%,transparent)] motion-reduce:hidden",children:(0,cr.jsx)("span",{"data-glass-marquee":"",className:"flex w-max shrink-0 items-center",children:Array.from({length:4},(s,i)=>(0,cr.jsxs)("span",{className:"flex items-center",children:[(0,cr.jsx)("span",{className:"px-1",children:e}),(0,cr.jsx)("span",{className:"size-1",style:{background:t??"currentColor"}})]},i))})}),(0,cr.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"hidden w-full text-center motion-reduce:block",children:e})]})}var Cy=4,vr=(e,t)=>!!(e.compareDocumentPosition(t)&Cy),Hl=(e,t)=>vr(e,t)?-1:1,Ry=16,Ay=32;function Ul(e){let t=e.length<Ry?null:e[0].el.parentNode;for(;t&&!e.every(({el:n})=>t.contains(n));)t=t.parentNode;if(t){let n=new Map(e.map(s=>[s.el,s])),r=[],o=e[0].el.ownerDocument.createTreeWalker(t,1),a=e.length*Ay;for(let s=t;s&&a--;s=o.nextNode()){let i=n.get(s);if(i&&r.push(i)===e.length)return r}}return e.sort((n,r)=>Hl(n.el,r.el))}function $f(){let e=new Map,t,n=[],r=!1,o,a=new Set,s=u=>e.get(u.key)===u;function i(u,f){o??=new MutationObserver(()=>t=void 0);let d=f[f.length-1]?.el;for(let{el:p}of u)for(let w=p.parentNode;w&&!a.has(w)&&(a.add(w),o.observe(w,{childList:!0}),!w.contains(d));w=w.parentNode);}function l(){let u=[...e.values()],f=Ul(u.filter(d=>d.el.isConnected));return f.length<u.length?f:(typeof MutationObserver<"u"&&(o?.disconnect(),a.clear(),i(f,f)),t=f)}function c(u){let f=n.filter(s);if(f.some(p=>!p.el.isConnected))return;let d=u.filter(s);if(!(f.length*Math.log2(d.length+2)>d.length)){for(let p of f){let w=0,k=d.length;for(;w<k;){let E=w+k>>1;vr(d[E].el,p.el)?w=E+1:k=E}d.splice(w,0,p)}return o&&i(f,d),d}}return{list(){return o?.takeRecords().length&&(t=void 0),t&&(n.length||r)&&(t=c(t)),n=[],r=!1,t??l()},add(u){return t&&e.has(u.key)&&(r=!0),e.set(u.key,u),t&&n.push(u),()=>{s(u)&&(e.delete(u.key),r=!0,e.size||(o?.disconnect(),a.clear(),t=void 0))}},get:u=>e.get(u),size:()=>e.size}}var Kr=e=>e.isTrusted;var Bs=new WeakMap;function zf(e){return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),"value")}function So(e,t){setTimeout(()=>{e.defaultPrevented||t()})}var Ly=new Set;function Kl(e){for(let t=e;t;t=t.parentElement)if(Ly.has(t))return!0;return!1}function ko(e,t,n){n?.asUser&&!Kl(e)?(zf(e).set.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))):e.value!==t&&(e.value=t)}function Vl(e,t){Bs.get(e)?.forEach(n=>n(t))}function $s(e,t){let n=Bs.get(e);return n||(n=new Set,Bs.set(e,n),Py(e)),n.add(t),()=>{n.delete(t),!n.size&&(Bs.delete(e),Fy(e))}}var Xl=new WeakMap,ql=new WeakMap;function Py(e){let t=ql.get(e);if(!t||!Object.getOwnPropertyDescriptor(e,"value")){let s=Object.getOwnPropertyDescriptor(e,"value"),i=s??zf(e),l={configurable:!0,enumerable:i.enumerable,get(){return i.get.call(e)},set(c){i.set.call(e,c),Vl(e,"write")}};Object.defineProperty(e,"value",l),t={wrapper:l,unwrap:()=>{s?Object.defineProperty(e,"value",s):delete e.value}},ql.set(e,t)}let{wrapper:n,unwrap:r}=t,o=()=>Vl(e,"input"),a=s=>{s.target===e.form&&So(s,()=>Vl(e,"reset"))};e.addEventListener("input",o),e.ownerDocument.addEventListener("reset",a,!0),Xl.set(e,()=>{e.removeEventListener("input",o),e.ownerDocument.removeEventListener("reset",a,!0),Object.getOwnPropertyDescriptor(e,"value")?.set===n.set&&(r(),ql.delete(e))})}function Fy(e){Xl.get(e)?.(),Xl.delete(e)}function zs(e,t){return e!==void 0&&t===void 0}var jl=new WeakMap,Oy=new WeakMap;function Dy(e){let t=Oy.get(e);t?t():e.focus()}var Gs=new WeakSet;function _f(e,t){let n=t??e.ownerDocument;Gs.has(n)||(Gs.add(n),setTimeout(()=>Gs.delete(n)),Dy(e))}function Hf(e,t){return Gs.has(t??e.ownerDocument)}function ur(e){return e?jl.get(e)?.internals:void 0}var Yl=new Map;function Uf(e){if(typeof document>"u")return"";if(!Yl.has(e)){let t=e==="select"?document.createElement("select"):Object.assign(document.createElement("input"),{type:e});t.name="message",t.required=!0,Yl.set(e,t.validationMessage)}return Yl.get(e)}var Gf=new Set;function Vf(e){return Gf.add(e),()=>{Gf.delete(e)}}var Iy=new WeakMap;function qf(e){let t=Iy.get(e);return t&&e.validationMessage===t.message?t.flag:void 0}function Fa(e,t=["input","change"]){!e||Kl(e)||queueMicrotask(()=>{e.isConnected&&(t.includes("input")&&e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),t.includes("change")&&e.dispatchEvent(new Event("change",{bubbles:!0})))})}function Ny(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var Xf="position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";function By(e,t){let n=[],r=a=>{a.target===e.form&&So(a,()=>{t.reset(),t.write()})};e.ownerDocument.addEventListener("reset",r,!0),n.push(()=>e.ownerDocument.removeEventListener("reset",r,!0));let o=()=>t.focus();return e.addEventListener("focus",o),n.push(()=>e.removeEventListener("focus",o)),n.push(Qo(e,t.disabled)),()=>n.forEach(a=>a())}var Wf=new WeakMap;function Qo(e,t){let n,r,o=!0,a=()=>{if(r){r.disconnect();for(let l=e.parentElement;l?.closest("fieldset");l=l.parentElement)r.observe(l,{childList:!0,attributeFilter:["disabled"]})}let i=Ny(e);i!==n&&t(n=i)},s=()=>{o&&(typeof MutationObserver<"u"&&(r=new MutationObserver(a)),a(),Wf.set(e,a))};return e.isConnected?s():queueMicrotask(s),()=>{o=!1,r?.disconnect(),Wf.delete(e)}}var zt=e=>e.disabled||e.formDisabled,Kf=(e,t)=>Qo(e,n=>t.set({formDisabled:n}));function Ws(e,t){let n=()=>ko(e,t.value());n();let r=a=>{!Kr(a)||e.value===t.value()||(t.autofill?.(e.value),n())};e.addEventListener("change",r);let o=[t.subscribe(n),By(e,{...t,write:n}),()=>e.removeEventListener("change",r)];return()=>o.forEach(a=>a())}function _s(e,t){let n=jl.get(e);return n?n.bind(e,n.internals,t):()=>{}}var $y=0,Nr=e=>`${e}-control`;function Yf(e){return e instanceof HTMLButtonElement||e instanceof HTMLInputElement||e instanceof HTMLSelectElement||e instanceof HTMLTextAreaElement||e instanceof HTMLMeterElement||e instanceof HTMLOutputElement||e instanceof HTMLProgressElement||jl.has(e)}function jf(e,t=e){return ur(e)?zy(t,()=>Zl(e),e):()=>{}}function Zl(e){let t=[],n=e.closest("label");return n?.control===e&&t.push(n),e.id&&e.getRootNode().querySelectorAll(`label[for="${CSS.escape(e.id)}"]`).forEach(o=>{o!==n&&o.control===e&&t.push(o)}),t.sort(Hl)}function zy(e,t,n=e){let r,o=()=>{let a=e.getAttribute("aria-labelledby");if(e.hasAttribute("aria-label")||a!==null&&a!==r)return;let s=t();for(let l of s)l.id||(l.id=`ui-sdk-label-${++$y}`);let i=s.map(l=>l.id).join(" ");if(!i){r!==void 0&&e.removeAttribute("aria-labelledby"),r=void 0;return}r=i,a!==i&&e.setAttribute("aria-labelledby",i)};return queueMicrotask(o),n.addEventListener("focusin",o),()=>n.removeEventListener("focusin",o)}var xt=!1;function Zf(e,t){return e}function Qf(e){e()}var Jf=()=>!1;var Gy=["escape-key","outside-press","focus-out","window-blur","back","swipe"];function ep(e){return Gy.includes(e)}var Wy=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),Yr;function Hs(e,t){if(Yr==="agent")return Yr;if(Wy.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&Yr?Yr:n}return Yr??"programmatic"}function Er(e,t){let n=Yr;Yr=e;try{return t()}finally{Yr=n}}function Us(e,t,n=!0){if(!n)return{...e,source:t};let r=!1;return{...e,source:t,cancel:()=>{r=!0},get canceled(){return r}}}var Uy="Loading",Vy=1e3,rp=new WeakSet,tc=e=>(rp.add(e),e),qy=e=>!!e&&typeof e.then=="function"&&!rp.has(e),Xy=Symbol("canceled action");function op(e,t,n){let r=s=>{n.failed(s)},o=()=>Er(t,n.done),a;try{a=e({source:t})}catch(s){return r(s)}if(a!==Xy){if(!qy(a))return o();n.pending(!0),a.then(()=>{n.pending(!1),o()},s=>{n.pending(!1),r(s)})}}function ap(e,t){let n=()=>{let s=e.options().pendingAnnouncement??Uy;Promise.resolve().then(()=>(qs(),ec)).then(({announce:i})=>o&&i(s),()=>{})},r,o=!1,a=e.store.subscribe(()=>{let s=t();s!==o&&(o=s,clearTimeout(r),s&&(r=setTimeout(n,Vy)))});e.onDestroy(()=>{o=!1,clearTimeout(r),a()})}function Xs(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function sp(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function ip(e,t){let n=e==="button",r=e==="unknown",o=n||r,a=t.disabled&&!t.focusable,i=a&&!o?"-1":e==="other"?"0":void 0;return{type:o?t.type:void 0,disabled:o&&a?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&a))?"true":void 0,tabindex:t.tabindex??i}}function lp(e,t){Kr(e)?Er("keyboard",()=>t.click()):t.click()}function cp(e,t){e.target!==t||Xs(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||lp(e,t)):e.key===" "&&e.preventDefault())}function up(e,t){e.target===t&&e.key===" "&&Xs(t)==="other"&&lp(e,t)}var Ia=new WeakMap,jr,Ks=!1,nc=0;function dp(e){nc++;try{e()}finally{nc--}}var fp=()=>nc>0;function pp(e){let t=jr,n={starts:[]};jr=n;let r;try{r=e()}finally{jr=t}return Ia.set(r,n),t?t.starts.push(()=>(Oa(r),()=>Na(r))):!Ks&&typeof document<"u"&&Oa(r),r}function rc(e){let t=Ks;Ks=!0;try{return e()}finally{Ks=t}}function Jo(e){jr?jr.starts.push(e):xt&&void 0}function mp(e,t){let n=jr,r={starts:[]};jr=r;try{t()}finally{jr=n}let o=Ia.get(e);if(o){o.starts.push(...r.starts);for(let a of o.stops?r.starts:[]){let s=a();s&&o.stops.push(s)}}}function Oa(e){let t=Ia.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let o=r();o&&n.push(o)}}function Na(e){let t=Ia.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function hp(e){Na(e),Ia.delete(e)}var vp=Symbol.for("ui-sdk.controller.attach"),wp=Symbol.for("ui-sdk.controller.detach"),Ky=Symbol.for("ui-sdk.controller.attached");function gp(e,t){e?.[vp]?.(t)}function bp(e,t){e?.[wp]?.(t)}var Yy=e=>typeof e=="string"&&/^[a-z]/.test(e)&&!/^(internal|then|toJSON)$/.test(e)&&!(e in{}),jy=e=>typeof e=="string"&&/^(is|get|has|can)[A-Z]/.test(e);function yp(){let e,t=!1,n=new Map,r=i=>i==="internal"?void 0:e?.[i],o=i=>{let l=n.get(i);if(l)return l;let c=!1;return l=(...u)=>{let f=r(i);if(typeof f=="function")return f.apply(e,u);xt&&!t&&!c&&!jy(i)&&(c=!0,`${String(i)}`,void 0)},n.set(i,l),l},a=i=>{if(!e)return Yy(i)?o(i):void 0;let l=r(i);return typeof l=="function"?o(i):l},s=i=>i!=="internal"&&!!e&&Object.hasOwn(e,i);return new Proxy(Object.create(null),{get(i,l){return l===vp?c=>{e=c,xt&&(t=!0)}:l===Ky?e!==void 0:l===wp?c=>{e===c&&(e=void 0)}:a(l)},has:(i,l)=>s(l),ownKeys:()=>e?Reflect.ownKeys(e).filter(s):[],getOwnPropertyDescriptor:(i,l)=>s(l)?{value:a(l),enumerable:!0,configurable:!0}:void 0})}function xp(e,t){let n=e.options().controller,r=!1;Jo(()=>(r=!0,gp(n,t),()=>{r=!1,bp(n,t)})),e.onOptions(({controller:o})=>{o!==n&&(bp(n,t),n=o,r&&gp(o,t))})}var oc=new WeakMap;function Sp(e,t){let n=oc.get(e);n||oc.set(e,n=[]),n.push(t)}function Zr(e,t,n){Sp(e.store,{from:"options",keys:t,derive:n})}function Ys(e,t,n,{live:r=!0}={}){let{store:o}=e;Sp(o,{from:"state",keys:t,derive:n}),o.subscribe(a=>{if(a&&!r)return;let s=n(o.get());s&&o.set(s)})}function kp(e,t,n,r){let o=oc.get(e);if(!o)return n;let a=n??{};for(let s of o){if(!n&&s.from==="state")continue;let i={...r,...a},l=s.from==="state"?e.view(i,()=>s.derive(i)):s.derive(a,r,t);a={...a};for(let c of s.keys)l&&c in l?a[c]=l[c]:s.from==="state"&&(a[c]=i[c])}return n||Object.keys(a).length?a:void 0}var js=new Set;function er(e){js.add(e),queueMicrotask(()=>{js.delete(e)&&e()})}function ac(){for(let e of js)js.delete(e),e()}Jr();Un();var Zs=new WeakSet;function an(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||Zs.has(e)||Zs.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var Rp=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function dc(e,t){return uc(e,t,void 0)}function uc(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(Rp(e)&&Rp(t)))return!1;if(n){for(let a=0;a<n.length;a+=2)if(n[a]===e&&n[a+1]===t)return!0}let o=n??[];o.push(e,t);try{if(r){let l=e,c=t;if(l.length!==c.length||Zs.has(l)||Zs.has(c))return!1;for(let u=0;u<l.length;u++)if(!uc(l[u],c[u],o))return!1;return!0}let a=e,s=t,i=Object.keys(a);if(i.length!==Object.keys(s).length)return!1;for(let l of i)if(!(l in s)||!uc(a[l],s[l],o))return!1;return!0}finally{o.length-=2}}function Ap(e,t){let n=e,r=0,o=0,a,s,i=!1,l,c=new Set,u=new Map,f,d={get(){return l??p()},set(k,E=!1){if(a&&!E&&!i){let C=p();if(C!==n){let g={...C};for(let S in k)delete g[S];d.set(g,!0)}}let b=[];for(let C in k)an(n[C],k[C])||b.push(C);if(!b.length)return;let m=n;n={...n,...k};let x=b.every(C=>t.includes(C));w(b,m,x,E)},subscribe(k){return c.add(k),()=>{c.delete(k)}},setFanout(k){f=k},follow(k){a=k},view(k,E){let b=l;l=k;try{return E()}finally{l=b}}};function p(){if(!a||i)return n;i=!0;let k;try{k=a(n)}finally{i=!1}if(!k)return n;if(s?.state===n&&s.over===k)return s.result;let E=n;for(let b in k)if(!an(n[b],k[b])){E={...n,...k};break}return s={state:n,over:k,result:E},E}function w(k,E,b,m){b||r++,m||o++;let x=C=>C(b,m,k);c.forEach(x);for(let[C,g]of u)(!k.length||k.some(S=>!Object.hasOwn(C,S)))&&g.forEach(x);f?.(k,E,x)}return Mo.set(d,{state:()=>n,renders:()=>r,writes:()=>o,touch:()=>w([],n,!1,!1),skipping:u}),d}var Mo=new WeakMap;function Qs(e,t,n){return Js(Mo.get(e).skipping,t,n)}function Js(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var Eo=e=>Mo.get(e).state();var ei=e=>Mo.get(e).renders(),Lp=(e,t)=>{Mo.set(e,Mo.get(t))},Pp=e=>Mo.get(e).touch();var ti=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Fp=new WeakMap;function Dp(e){let t=Fp.get(e);if(t)return t;let n={selectors:new Map,selecting:new Map};return Fp.set(e,n),e.setFanout((r,o,a)=>{let s=e.get();for(let i of r){let l=n.selecting.get(i);if(!l)continue;let c=f=>n.selectors.get(`${String(i)}:${f}`)?.forEach(a),u=o[i];for(let[f,d]of l)f(u,s[i],c)===!0&&d.forEach(a)}}),n}function za(e){let t=Object.entries(e).filter(([,o])=>ti(o)||typeof o=="function"||o.length>0),n=(o,a)=>ti(o)?o.values(a):typeof o=="function"?o(a):o,r=(o,a)=>{let s=Tr(o,a);return t.map(([i,l])=>[i,n(l,s)])};return{reading(o,a){let s=Tr(o,a);return new Map(Object.entries(e).flatMap(([i,l])=>ti(l)?[]:[[i,n(l,s)]]))},selection(o,a){let s=r(o,a);return s.length?JSON.stringify(s):""},subscribe(o,a,s){let i=[Qs(o.store,e,a)];for(let[l,c]of r(o,s)){let u=e[l],f=ti(u)?u.moved:fc;i.push(...c.map(d=>Jy(o.store,l,d,a,f))),f!==fc&&i.push(Ip(o.store,l,f,a))}return()=>i.forEach(l=>l())}}}function Jy(e,t,n,r,o=fc){let a=Ip(e,t,o,()=>{}),s=Js(Dp(e).selectors,`${String(t)}:${n}`,r);return()=>{s(),a()}}function Ip(e,t,n,r){let{selecting:o}=Dp(e),a=o.get(t);a||o.set(t,a=new Map);let s=Js(a,n,r);return()=>{s(),!a.size&&o.get(t)===a&&o.delete(t)}}function fc(e,t,n){if(e==null?e=Op(t,e):t==null&&(t=Op(e,t)),pc(e)&&pc(t)){for(let a in e)(!Object.hasOwn(t,a)||!Object.is(e[a],t[a]))&&n(a);for(let a in t)Object.hasOwn(e,a)||n(a);return}if(!Array.isArray(e)||!Array.isArray(t))return[e,t].forEach(n);let r=0,o=0;for(;r<e.length&&e[r]===t[r];)r++;for(;o<e.length-r&&o<t.length-r&&e[e.length-1-o]===t[t.length-1-o];)o++;for(let a of[e,t])for(let s=r;s<a.length-o;s++)n(a[s])}var pc=e=>!!e&&Object.getPrototypeOf(e)===Object.prototype,ex=[],tx={},Op=(e,t)=>Array.isArray(e)?ex:pc(e)?tx:t;var to=e=>e.owner,tr=e=>to(e).slots[e.slot],Tr=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),Np=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function $p(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:o}=e;o.released.length||queueMicrotask(()=>Gp(o)),o.released.push(e)}}function zp(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>Gp(t)),t.released.push(e)}function Gp(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function no(e,t=e.props,n=e.store.get()){let r=tr(e),o=Tr(e,t),a=r.attrs?.(n,o),s=r.role,i=typeof s=="function"?s(n,o):s;xt&&(e.slot,to(e).label,e.id,r.live?.read(n,o),void 0);let{name:l}=to(e),c={"data-slot":e.slot==="root"?l:`${l}-${e.slot}`,...s===void 0?void 0:{role:i},...a};return s!==void 0&&(c.role=i),Xp(e,c)}var ri=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function hc(e,t){let n;for(let r in e)e[r]!==void 0&&ri.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}var To=e=>typeof e=="string"&&e.split(/\s+/).every(t=>t.startsWith("ui-sdk-"));function oi(e,t=e.props,n=e.store.get()){return tr(e).state?.(n,Tr(e,t))??{}}function ta(e,t=e.props,n=e.store.get()){return tr(e).present?.(n,Tr(e,t))??!0}var Wp=e=>e.leases>0;function _p(e,t=e.props){return Xp(e,tr(e).live?.read(e.store.get(),Tr(e,t))??{})}var gc=e=>tr(e).direct?.names,bc=(e,t=e.props)=>tr(e).selects?.selection(e,t)??"";var nx={};function ro(e,t,n=e.props){let r=tr(e).selects,o=[$p(e),r?r.subscribe(e,t,n):Qs(e.store,nx,t)];return()=>o.forEach(a=>a())}function ai(e){let{on:t,press:n}=tr(e),r={};for(let o in t){let a=t[o];r[o]=s=>{s.defaultPrevented||lx(s)||(to(e).sleeping?.wake(),a(s,Np(e)))}}return typeof n=="function"&&!r.click&&(r.click=o=>{o.defaultPrevented||(to(e).sleeping?.wake(),n(Np(e),o))}),r}function vc(e,t){e.props!==t&&(e.props=t,wc(e))}function wc(e){e.propsListeners?.forEach(t=>t())}function Hp(e,t){let n=e.propsListeners??=new Set;return n.add(t),()=>{n.delete(t)}}var Bp=new WeakMap;function rx(e){let t=tr(e),n=Bp.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),Tr(e,e.props)),Bp.set(t,n)),n}function Up(e,t,n={by:"core"}){let r=e,{parts:o}=r.owner,a=`${e.slot}:${e.key}`;if(!e.el&&(o.get(a)??r)===r&&(o.delete(a),o.set(a,r)),xt){Vp(e,e.el,t);let{focus:d}=tr(e);typeof d=="function"&&d(e.store.get(),Tr(e,e.props)),e.slot,to(e).label,e.id}let s={};e.el=t,r.binding=s;let i=[$p(r)];rx(e)&&cc(t.ownerDocument);for(let[d,p]of Object.entries(ai(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(d))&&i.push(nt(t,d,p));let l=tr(e);l.live&&i.push(l.live.attach(e,t)),n.by==="framework"&&l.direct&&i.push(l.direct.attach(e,t));let c=l.asleep?.(t,e);c&&i.push(c);let u=()=>{let d=l.bind?.(t,e);d&&i.push(d)},{sleeping:f}=r.owner;return f&&l.bind?(f.binds.add(u),i.push(()=>f.binds.delete(u))):u(),l.attrs&&typeof MutationObserver<"u"&&i.push(ax(r,t)),()=>{i.forEach(d=>d()),r.binding===s&&(e.el=r.binding=void 0,r.own!==void 0&&mc(r))}}function Vp(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:o}=to(e);for(let a of r.values())if(a.el===t)return;`${e.slot}${e.key}`,e.id})}function si(e,t){let n=e;if(n.ref)return n.ref;let r=null,o=()=>{};return n.ref=a=>{a!==r&&(xt&&a&&Vp(e,r,a),o(),r=a,o=a?Up(e,a,t):()=>{})}}var ni=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],qp=e=>tr(e).attrs?.(e.store.get(),Tr(e,{...e.props,id:void 0})).id;function Xp(e,t){let{owner:n}=e;if(!n.named?.size||!ni.some(a=>t[a]))return t;let r=ox(n,e.store);if(!r.size)return t;let o={...t};for(let a of ni){let s=o[a];s&&(o[a]=s.split(" ").map(i=>r.get(i)??i).join(" "))}return o}function ox(e,t){let n=ei(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let o of e.named){let a=qp(o);a!==void 0&&a!==o.own&&r.set(a,o.own)}return e.aliases={version:n,map:r},r}function ax(e,t){(t.hasAttribute("id")||e.own!==void 0)&&mc(e);let n=new MutationObserver(()=>mc(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function mc(e){let{owner:t}=e;t.unread||(t.unread=new Set,er(()=>sx(t,e.store))),t.unread.add(e)}function sx(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let o of n)r=Kp(o,o.el&&ix(o.el))||r;r&&Pp(t)}var ix=e=>e.localName==="form"?e.getAttribute("id"):e.id;function yc(e,t){e.el||typeof t!="string"||!tr(e).attrs||Kp(e,t)&&(to(e).renamed=!0)}function Kp(e,t){let n=qp(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:o}=e;return e.own=r,o.named??=new Set,r===void 0?o.named.delete(e):o.named.add(e),o.aliases=void 0,n!==void 0}function lx(e){return(e.type==="keydown"||e.type==="keyup")&&eo(e)}var Co={},Ga=new Set,cx=new WeakMap;function Yp(e,t,n){let r,o,a=()=>{r?.(),r=void 0,o&&Ga.delete(o),o=void 0};Jo(()=>{if(Co.add)r=Co.add(e,t,n);else if(typeof document<"u"&&(Ga.add(o=new WeakRef(e)),cx.set(e,()=>r=Co.add?.(e,t,n)),Ga.size%1e3===0))for(let s of Ga)s.deref()||Ga.delete(s);return a})}function wr(e){let t=e.slots(s=>s),n=e.name,r=e.label??n;xt&&void 0;let o=s=>{let i=s,l=s.id,c=Ap({...e.state(i),...e.sync?.(i)},e.live??[]),u=[],f=[],d={component:r,id:l},p=xt?(e.controlled??["open","value","checked"]).filter(V=>V in c.get()):[];xt&&void 0;let w=Object.create(xt?Zf(t,d):t),k=new Set;function E(V){k.has(V)||(k.add(V),Object.assign(w,V.slots),$(),V.extend?.(A))}let b={name:n,label:r,slots:w,parts:new Map,released:[]},{parts:m}=b;function x(V={}){return V.id??(V.value==null?"":String(V.value))}let C;function g(V,P={},X=!1){let H=x(P),de=`${V}:${H}`,he=m.get(de);if(!he)m.set(de,he={slot:V,key:H,id:l,get api(){return A},store:c,props:P,el:void 0,owner:b,leases:0}),X&&zp(he);else if(X)return he;return he.props=P,wc(he),he}function S(V,P){if(P===void 0){for(let H of m.values())if(H.slot===V&&H.el?.isConnected)return H.el;return}let X=m.get(`${V}:${P}`)?.el;return X?.isConnected?X:void 0}let I={id:l,label:r,store:c,options:()=>i,onOptions:V=>f.push(V),onDestroy:V=>u.push(V),parts:()=>m.values(),element:S,props:(V,P="")=>{let X=C?.[V];return X&&x(X)===P?X:m.get(`${V}:${P}`)?.props}},A;function B(){if(A=e.api(I),xp(I,A),xt)for(let V of e.agent?.actions??[])typeof A[V]!="function"&&(`${V}`,void 0)}function $(){let{sleeping:V}=b;if(V){b.sleeping=void 0,mp(_,B);for(let P of[...V.binds])P()}}e.asleep?.(i)?b.sleeping={wake:$,binds:new Set}:B();let T=!1,O=!1,G=!1,K=(V,P)=>kp(c,V,e.sync?.(V),P),_={types:void 0,name:n,id:l,get:c.get,subscribe:c.subscribe,get api(){return $(),A},part:g,use:E,preview(V){let P=K({...V,id:l},c.get()),X=c.get();for(let H in P)if(!an(X[H],P[H]))return{...X,...P}},view(V,P,X){let H=C;C=X;try{return c.view(V,P)}finally{C=H}},setOptions(V){let P=Eo(c),X=V.id===l?V:{...V,id:l},H=xt&&O?K(X,P):void 0;i=X,xt&&void 0,b.sleeping&&!e.asleep(i)&&$();let de=K(i,P);if(xt&&H){let W=ux(H,de);W.length&&({...d},void 0)}let he;T=!0;try{for(let j of f)he=j(i,de)??he;let W=Eo(c)===P?de:K(i,Eo(c));W&&Er(he,()=>c.set(W,!0))}finally{T=!1}},startState:V=>e.state({...V,id:l}),follow(V){O=!0;let P,X,H=(de=Eo(c),he)=>{if(he)return K({...he,id:l},de);if(G)return X;let W=V();return(P?.options!==W||P.state!==de)&&(P={options:W,state:de},X=K({...W,id:l},de)),X};return c.follow(H),xt&&c.subscribe((de,he,W)=>{T&&!he&&!Jf()&&({...d,keys:[...W]},void 0)}),H},destroy(){G||(G=!0,hp(_),dp(()=>u.forEach(V=>V())),xt&&({...d},void 0))}};return Lp(_,c),Yp(_,m,e),xt&&({...d},void 0),_},a=s=>pp(()=>o(s));return Object.defineProperty(a,"name",{value:n}),Object.assign(a,{options:e.options,slots:t})}function ux(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(a=>!an(n[a],r[a]))}var jp=new WeakMap;function ii(e){let t=jp.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([o,a])=>[o,a.props??{}]))},jp.set(e,t)}return t}var Ro=e=>ei(e);var dx=e=>`${e[0].toUpperCase()}${e.slice(1)}`,li=(e,t)=>`on${dx(e)}${t}`;function Zp(e,t,n,r,o){xt&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${o})`)}function Qp(e,t){let{store:n,options:r}=e,o=new Map,a=new Map,s=new Map;return e.onOptions((i,l)=>{if(xt&&void 0,!l)return;let c;for(let[u,f]of o)u in l&&(an(l[u],f.value)&&(c=f.source),o.delete(u));return c}),xt&&e.onDestroy(()=>void 0),(i,l,c)=>{if(s.has(i)&&an(s.get(i),l))return!1;let u=(a.get(i)??0)+1;a.set(i,u);let f=n.get()[i];if(an(f,l))return!1;let{reason:d,event:p}=c,w=Us(c,c.source??t(d,p));xt&&(e.label,e.id,void 0),Zp(e,i,l,d,w.source);let k=r(),E=k[i]!==void 0,b=s.has(i),m=s.get(i);s.set(i,l);try{Er(w.source,()=>{let x=li(i,"Change"),C=k[x];if(typeof C=="function"){let S=xt&&!!p?.defaultPrevented;C(l,w),xt&&(e.label,e.id,void 0)}let g=a.get(i)!==u;!w.canceled&&!E&&!g&&n.set({[i]:l})})}finally{b?s.set(i,m):s.delete(i)}return xt&&(e.label,e.id,w.source,w.canceled,void 0),w.canceled?!1:(Co.change?.(e.id,i,l,w,f),E&&(o.set(i,{value:l,source:w.source}),xt&&(e.label,e.id,w.source,void 0)),!0)}}function Jp(e,t,n,r){let o=r.source??Hs(r.reason);xt&&(e.label,e.id,r.reason,void 0),Zp(e,t,n,r.reason,o)}var Mc="pointer",Sc=!1,em=!1,tm=!1,nm=!1,Ec=!1,Wa="mouse",kc=!1,fx=()=>kc=!1,ci=null,px=()=>ci=null;function am(e){e.key!=="Enter"&&e.key!==" "||(ci=e.target,setTimeout(px))}function mx(e){am(e),Ec=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(Mc="keyboard")}function rm(e){if(Mc="pointer",Ec=!1,!("pointerType"in e)){kc||(Wa="touch");return}kc=!0,setTimeout(fx);let t=e.pointerType;Wa=sm(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function ui(){Sc||typeof document>"u"||(Sc=!0,document.addEventListener("keydown",mx,!0),document.addEventListener("keyup",am,!0),document.addEventListener("pointerdown",rm,!0),document.addEventListener("touchstart",rm,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(Ec=!0)}))}function di(){Sc||em||(em=!0,queueMicrotask(ui))}function sm(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function hx(e){return e.detail>0?Wa:!!ci&&ci.contains(e.target)?"keyboard":"virtual"}var om=()=>Mc==="keyboard"?"keyboard":Wa;function na(e){if(ui(),!e)return om();if(!Kr(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return hx(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?sm(e)?"virtual":t:"button"in e?Wa:om()}function im(e){ui(),tm=!0;try{e.focus({preventScroll:!0})}finally{tm=!1}}function lm(e){ui(),nm=!0;try{e.focus({preventScroll:!0})}finally{nm=!1}}var cm=e=>e==="pointer"||e==="touch"?"pointer":"keyboard";function um(e,t,n=()=>[]){let r=t,o,a=u=>{r=u,e.getAttribute("data-modality")!==u&&e.setAttribute("data-modality",u)};a(t);let s=u=>{u.metaKey||u.ctrlKey||/^(Meta|Control|Alt|Shift)$/.test(u.key)||a("keyboard")},i=()=>a("pointer"),l=u=>{let f={x:u.clientX,y:u.clientY},d=o&&Math.hypot(f.x-o.x,f.y-o.y)>2;o=f,d&&r!=="pointer"&&a("pointer")},c=[e,...n().filter(u=>!!u)];for(let u of c)u.addEventListener("keydown",s,!0);return e.addEventListener("pointerdown",i,!0),e.addEventListener("pointermove",l,!0),()=>{for(let u of c)u.removeEventListener("keydown",s,!0);e.removeEventListener("pointerdown",i,!0),e.removeEventListener("pointermove",l,!0),e.removeAttribute("data-modality")}}var fi=(e,t)=>Hs(e,t&&(()=>na(t)));function ra(){return di(),fi}function oo(e,t=ra()){return Qp(e,t)}function dm(e,t=ra()){return(n,r,o)=>{if(fp())return;let a=Us(o,t(o.reason,o.event),!1),i=e.options()[li(n,"Commit")];i&&Er(a.source,()=>i(r,a)),xt&&(e.label,e.id,o.reason,a.source,void 0),Co.commit?.(e.id,n,r,a)}}function gx(e){let{store:t,options:n}=e,r=ra(),o=(a,s,i)=>{an(t.get()[a],s)||(t.set({[a]:s}),Jp(e,a,s,{reason:"action",source:i}))};return ap(e,()=>t.get().pending),{internal:{press(a,s=i=>n().action?.(a,i)){let i=t.get();if(zt(i)||i.pending)return a?.preventDefault();let l=r("action",a);o("error",void 0,l),op(s,l,{pending:c=>o("pending",c,l),done:()=>{},failed:c=>o("error",c,l)})}}}}var bx=gx,vx=wr({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>bx(e),slots:e=>({root:e({...sp(t=>t.element),focus:"tab-stop",state:t=>({disabled:zt(t),pending:t.pending,error:t.error}),attrs:t=>({...ip(t.element,{type:t.type,disabled:zt(t),focusable:t.focusableWhenDisabled}),...t.pending&&!zt(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":zt(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>cp(t,n),keyup:(t,{el:n})=>up(t,n)},bind(t,{store:n}){return n.set({element:Xs(t)}),Kf(t,n)}})})}),fm=vx;Br();function mi(){return In&&typeof HTMLElement.prototype.showPopover=="function"}function Tc(e){return e||(In&&!mi()?document.body:null)}function Rn(e=document){let t=e.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}function _a(e){let t=[e],n=e;for(;n;){let r=n.assignedSlot??n.parentNode??n.host;r&&r!==n.parentNode&&t.push(r),n=r}return t}function nr(e,t){return _a(t).some(n=>e.contains(n))}function mm(e,t){for(let n of _a(e)){let r=n.closest?.(t);if(r)return r}return null}var pm;var wx;function Cc(){return pm?pm==="apple":wx??=In&&/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent)}function hm(e){try{return Intl.getCanonicalLocales(e?e.split(/[.@]/)[0].replaceAll("_","-"):[])[0]}catch{}}function Rc(){if(!(typeof navigator>"u"))return hm(navigator.languages?.[0]??navigator.language)}function yx(e){if(typeof document>"u")return;let t=(e??document.documentElement).closest("[lang]")?.getAttribute("lang");return hm(t)??Rc()}function hi(e,t){let n=()=>t(yx(e)??null);e.isConnected?n():queueMicrotask(n)}var Ha=e=>e.locale??e.pageLocale??"en-US";var xx="abcdefghijklmnopqrstuvwxyz",Sx=/\p{Diacritic}/gu,kx=/\p{Script=Latin}/u,Mx=/^[\u0000-\u007f]*$/,Ex=/^(tr|az|lt)\b/i;function Tx(e){let t=new Intl.Collator(e,{sensitivity:"base",usage:"search"}),n=Ex.test(e??"")?i=>i.toLocaleLowerCase(e):i=>i.toLowerCase(),r=new Map,o=new Map;function a(i){let l=r.get(i);if(l!==void 0)return l;let c=n(i);if(i<"\x80")return r.set(i,c),c;let u=n(i.normalize("NFD").replace(Sx,""));return u.length===i.length&&u!==c&&t.compare(i,u)===0?l=u:kx.test(i)&&(l=[...xx].find(f=>t.compare(i,f)===0)),l??=c.length===i.length?c:i,r.set(i,l),l}function s(i){let l=o.get(i);if(l!==void 0)return l;if(Mx.test(i))l=n(i);else{l="";for(let c of i)l+=a(c)}return o.size>5e4&&o.clear(),o.set(i,l),l}return{locale:e,fold:s}}var gi,gm=!1;function Cx(){return gi||(!gm&&typeof window<"u"&&(gm=!0,window.addEventListener("languagechange",()=>gi=void 0)),gi=Tx(Rc()))}var Lo=e=>Cx().fold(e);function Ac(e){let t=0;for(;t<e.length&&e.charCodeAt(t)<=32;)t++;return t}var Rx=new Set([" ","-","_","/",".",":",",","(",")","[","]","@","#"]),Ax=(e,t)=>t===0||Rx.has(e[t-1]);function bm(e,t,n){let r=Lo(t.trim());if(!r)return[];let o=Lo(e),a=o.indexOf(r);if(n==="startsWith"){let s=Ac(o);return o.startsWith(r,s)?[{start:s,end:s+r.length}]:[]}if(a!==-1){let s=n==="fuzzy"?Lx(o,r,a):a;return[{start:s,end:s+r.length}]}return n==="fuzzy"?Px(o,r):[]}function Lx(e,t,n){for(let r=n;r!==-1;r=e.indexOf(t,r+1))if(Ax(e,r))return r;return n}function Px(e,t){let n=[],r=0;for(let o of t){if(o===" ")continue;let a=e.indexOf(o,r);if(a===-1)return[];let s=n.at(-1);s&&s.end===a?s.end=a+1:n.push({start:a,end:a+1}),r=a+1}return n}function vm(e,t){if(!t.length)return[{text:e,match:!1}];let n=[],r=0;for(let{start:o,end:a}of t)o>r&&n.push({text:e.slice(r,o),match:!1}),n.push({text:e.slice(o,a),match:!0}),r=a;return r<e.length&&n.push({text:e.slice(r),match:!1}),n}var wm=e=>Lo(e).trim();function Lc(e){return e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey}function Fx(e){let t="",n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(;n.nextNode();){let r=n.currentNode,o=r.parentElement?.closest('[aria-hidden="true"], [hidden]');o&&e.contains(o)&&(o!==e||o.getAttribute("aria-hidden")==="true")||(t+=r.textContent)}return t}function xm(e){return Fx(e).replace(/\s+/g," ").trim()||(e.getAttribute("aria-label")??"")}function ym(e,t){return t.length===1?e+1:Math.max(e,0)}function Sm(e=500){let t="",n="",r=!1,o;function a(){t="",n="",r=!1,clearTimeout(o)}function s(l,c,u){let f=l.length;for(let d=0;d<f;d++){let p=((u+d)%f+f)%f;if(wm(l[p]).startsWith(c))return p}return-1}function i(l,c,u){if(l.length!==1||l===" "&&!t)return-1;clearTimeout(o),o=setTimeout(a,e);let f=wm(l)||l;if(r=f===n&&(r||t.length===1),n=f,t+=f,r){let d=s(c,t,Math.max(u,0));return d!==-1?d:s(c,f,ym(u,f))}return s(c,t,ym(u,t))}return Object.assign(i,{reset:a,active:()=>t.length>0})}var km=(e,t)=>e==="horizontal"||e==="vertical"?e:t;function Pc(e,t,n,r){if(t==="first")return 0;if(t==="last")return n-1;let o=e+t;return r?(o%n+n)%n:Math.max(0,Math.min(n-1,o))}function Mm(e,t,n,r,o=0,a=0){return n-o<e?Math.max(0,n-o):n+r+a>e+t?Math.max(0,n+r+a-t):e}function Oc(e,t){if(e==null)return"";if(t)return t(e);if(typeof e=="string")return e;if(typeof e=="object"){let n=e.value??e.id;if(n!=null&&typeof n!="object")return String(n)}return String(e)}function ao(e){return typeof e=="string"?{value:e,label:e}:e}var bi=e=>typeof e=="object"&&"type"in e&&e.type==="group",vi=e=>typeof e=="object"&&"type"in e&&e.type==="separator";function Fc(e,t){let n=[];return e.forEach((r,o)=>{if(!vi(r)){if(bi(r)){for(let a of r.items)n.push(Em(ao(a),t,`group-${o}`));return}n.push(Em(ao(r),t))}}),n}function Em(e,t,n){return{key:t(e.value),value:e.value,label:e.label,keywords:e.keywords,disabled:!!e.disabled,group:n}}function wi(e,t){for(let n=e.parentElement;n;n=n.parentElement){let r=getComputedStyle(n);if(/(auto|scroll)/.test(r.overflowY)&&n.scrollHeight>n.clientHeight){let o=e.getBoundingClientRect().top-n.getBoundingClientRect().top-n.clientTop+n.scrollTop,a=parseFloat(r.scrollPaddingTop)||0,s=parseFloat(r.scrollPaddingBottom)||0,i=Mm(n.scrollTop,n.clientHeight,o,e.offsetHeight,a,s),l=Math.min(i,n.scrollHeight-n.clientHeight);l!==n.scrollTop&&(n.scrollTop=l);return}if(n===t)return}}function Tm(e,t){let{store:n}=e,r=typeof e.focus=="function"?e.focus:()=>e.focus,o=$f(),a=new Map,s=Sm(),i=new Set,l,c,u,f,d=0,p=0,w=(h,R)=>{if(R?.data===h)return R;let L=Fc(h,e.toKey);return{data:h,flat:L,byKey:new Map(L.map(Y=>[Y.key,Y]))}};function k(){let h=e.items();if(h)return l=w(h,l)}function E(){let h=e.emptyItems?.();return h&&(c=w(h,c))}function b(){if(!(!e.items()||!(e.showEmpty?.()??!e.query().trim())))return E()}function m(h){return k()?.byKey.get(h)??E()?.byKey.get(h)}function x(){let h=b()??k();if(!h)return;let R=e.query(),L=e.filter(),Y=e.rank?.()??!1;if(u?.data!==h.data||u.query!==R||u.filter!==L||u.rank!==Y){let ne=t.data(h.data,R,L,{rank:Y});u={data:h.data,query:R,filter:L,rank:Y,list:ne,flat:Fc(ne,e.toKey)}}return u}function C(h,R){let L=o.get(h)?.el;if(!L||L===R||!L.isConnected)return;let Y=R.getAttribute("data-slot")??"";`${h}`,Y.replace(/-item$/,"")}function g(h,R){let L=R.meta(),Y=L.label??xm(R.el);if(L.pinned)return Y;let ne=a.get(h);return ne?.label!==Y&&(a.set(h,{...ne,label:Y,value:L.value}),d++),Y}function S(h,R){let L=R.meta();return{key:h,value:L.value,label:g(h,R),keywords:L.keywords,get disabled(){return!!R.meta().disabled},group:L.group,pinned:L.pinned}}let I=new Map,A=(h,R)=>!!k()||$(h,R);function B(h,R){return I.set(h,R),A(h,R)}function $(h,R){let L=o.get(h),Y=R.label??(L?g(h,L):a.get(h)?.label)??(typeof R.value=="string"?R.value:"");return t.matches({value:R.value,label:Y,keywords:R.keywords},e.query(),e.filter())}function T(h){if(!i.size)return h;let R=h.length?o.get(h[0].key)?.el:void 0,L=[],Y=[];for(let ne of i){let F=o.get(ne);if(!F?.el.isConnected)continue;(!!R?.isConnected&&vr(F.el,R)?L:Y).push(S(ne,F))}return L.length||Y.length?[...L,...h,...Y]:h}function O(){let h=o.list(),R=e.query(),L=e.filter();if(f?.order===h&&f.query===R&&f.filter===L&&f.version===d)return f.list;let Y=h.map(ne=>S(ne.key,ne)).filter((ne,F)=>h[F].meta().pinned||$(ne.key,ne));return f={order:h,query:R,filter:L,version:d,list:Y},Y}function G(){let h=x();return h?T(h.flat):O()}let K=h=>h.disabled||!!e.blocked?.(h);function _(h){if(h===null)return;let R=m(h);if(R)return R;let L=o.get(h);if(L)return S(h,L);let Y=a.get(h);if(Y)return{key:h,value:Y.value,label:Y.label,disabled:!1}}function V(h,R){r()==="real"&&R&&e.active()&&h.focus({preventScroll:!0}),e.keepInView?.()!==!1&&wi(h,(e.scrollRoot??e.container)?.())}function P(h,{focus:R=!0,event:L}={}){n.set({highlighted:h});let Y=G(),ne=h===null?-1:Y.findIndex(N=>N.key===h);e.onHighlight?.(h,ne,L);let F=Y.length-1;if(e.skipDisabled)for(;F>0&&Y[F].disabled;)F--;if(ne!==-1&&ne===F&&e.onLastReached?.(),h===null)return;let Z=o.get(h)?.el;Z?.isConnected&&V(Z,R)}function X(h,{loop:R=e.loop()&&Math.abs(Number(h))===1}={}){let L=G(),Y=e.skipDisabled?L.filter(N=>!N.disabled):L;if(!Y.length)return;let ne=n.get().highlighted,F=Y.findIndex(N=>N.key===ne);if(F!==-1||typeof h!="number")return Y[Pc(F,h,Y.length,R)].key;let Z=L.findIndex(N=>N.key===ne);if(Z!==-1){let N=L.slice(0,Z).filter(ve=>!ve.disabled).length;return Y[Pc(h>0?N-1:N,h,Y.length,R)].key}return Y[h>0?0:Y.length-1].key}function H(h,R){let L=X(h);L!==void 0&&P(L,{event:R})}function de(h,R){let L=G().filter(ne=>!ne.pinned),Y=s(h,L.map(ne=>K(ne)?"":ne.label),L.findIndex(ne=>ne.key===R));return Y===-1?void 0:L[Y]}function he(h){let R=h.ownerDocument;return!R.activeElement||R.activeElement===R.body}let W=typeof MutationObserver>"u"?void 0:new MutationObserver(j);function j(){let h=n.get().highlighted,R=h===null?void 0:o.get(h)?.el;R?.isConnected&&he(R)&&V(R,!0)}function Q(h,R){let L=()=>n.get().highlighted===h&&e.active();r()!=="real"||!L()||R.ownerDocument.activeElement===R||queueMicrotask(()=>{L()&&R.isConnected&&V(R,!0)})}function se(h,R,L){p++,xt&&C(h,R);let Y={key:h,el:R,meta:L},ne=o.add(Y),F=L();if(F.pinned)i.add(h);else{let Z=a.get(h);F.label!==void 0&&Z?.label!==F.label&&d++,a.set(h,{...Z,label:F.label??Z?.label??"",value:F.value,keywords:F.keywords,group:F.group})}return queueMicrotask(()=>{o.get(h)!==Y||!Y.el.isConnected||(g(h,Y),Y.el.parentNode&&W?.observe(Y.el.parentNode,{childList:!0}))}),e.onRegister?.(h),Q(h,R),()=>{o.get(h)===Y&&(ne(),p++,i.delete(h),o.size()||W?.disconnect(),e.onRegister?.(h),queueMicrotask(()=>M(h,R)))}}function M(h,R){o.get(h)||m(h)||n.get().highlighted!==h||(n.set({highlighted:null}),e.onHighlight?.(null,-1),r()==="real"&&e.active()&&he(R)&&e.container?.()?.focus({preventScroll:!0}))}return{entries:G,visibleData:x,dataItems:()=>k()?.flat,find:_,disabled:K,isItemDisabled:h=>!!_(h)?.disabled,highlight:P,move:H,stepKey:X,firstEnabled:()=>G().find(h=>!h.pinned&&!K(h))?.key,search:de,register:se,typing:()=>s.active(),resetTyping:()=>s.reset(),labelOf(h){let R=m(h);if(R)return R.label;let L=o.get(h);return L?g(h,L):a.get(h)?.label},valueOf(h){let R=m(h);return R?R.value:o.get(h)?.meta().value??a.get(h)?.value},matches:B,listing(h){let R={},L,ne=!k()&&!!e.query().trim()?new Set(O().map(Z=>Z.key)):void 0,F=(Z,N,ve)=>{if(typeof R[Z]=="string")return;let fe=o.get(Z),ge=ve?N:fe?.meta()??N,Se=!ne||ne.has(Z)||!fe?.el.isConnected&&$(Z,ge)?"":"-";ge.index!==void 0&&(Se+=L??=G().length),h&&(Se+=h(Z,ge.value)),R[Z]=Se};for(let[Z,N]of I)F(Z,N,!0);for(let[Z,N]of a)F(Z,N,!1);for(let Z of k()?.flat??[])F(Z.key,Z,!1);for(let Z of E()?.flat??[])F(Z.key,Z,!1);return R},listingInputs:()=>[e.items()?i.size:p,e.items()?0:d,e.query(),e.filter(),e.items(),e.emptyItems?.(),e.showEmpty?.(),e.rank?.()],selectable(h){let R=[];for(let L of G())L.pinned||L.disabled||h!==void 0&&(o.get(L.key)?.meta().group??L.group)!==h||R.push(L.key);return R},count(){let h=0;for(let R of G())R.pinned||h++;return h},groupMatches(h){return k()?!0:o.list().some(R=>R.meta().group===h&&$(R.key,R.meta()))},element:h=>o.get(h)?.el,labelsVersion:()=>d,remember(h,R,L,Y){let ne=a.get(h),F=ne?.keywords,Z=ne?.label===R&&(!Y||F?.length===Y.length&&Y.every((N,ve)=>N===F[ve]));if(ne&&Z){ne.value!==L&&a.set(h,{...ne,value:L});return}a.set(h,{...ne,label:R,value:L,...Y&&{keywords:Y}}),d++}}}function Ox(e,t,n){let r=Lo(t.trim());if(!r)return!0;let o=Lo(e);return n==="startsWith"?o.startsWith(r,Ac(o)):o.includes(r)}function Dc(e,t,n){if(n===!1||n===void 0||!t.trim())return 1;if(typeof n=="function"){let r=n(e,t);return typeof r=="number"?Math.max(0,r):r?1:0}return[e.label,...e.keywords??[]].some(r=>Ox(r,t,n))?1:0}function Ic(e,t,n){return Dc(e,t,n)>0}function Dx(e,t,n,{rank:r=!1}={}){if(n===!1||n===void 0||!t.trim())return e;if(r)return Ix(e,t,n);let o=[],a,s=i=>{a&&o.length&&o.push(a),a=void 0,o.push(i)};for(let i of e){if(vi(i)){a=i;continue}if(bi(i)){let l=i.items.filter(c=>Ic(ao(c),t,n));l.length&&s({...i,items:l});continue}Ic(ao(i),t,n)&&s(i)}return o}var Cm=(e,t)=>t.score-e.score;function Ix(e,t,n){let r=[],o,a=(i,l)=>{r.push({entry:i,score:l,separator:r.length?o:void 0}),o=void 0};for(let i of e){if(vi(i)){o=i;continue}if(bi(i)){let c=[];for(let u of i.items){let f=Dc(ao(u),t,n);f>0&&c.push({entry:u,score:f})}if(!c.length)continue;c.sort(Cm),a({...i,items:c.map(u=>u.entry)},c[0].score);continue}let l=Dc(ao(i),t,n);l>0&&a(i,l)}let s=[...r].sort(Cm);return s.some((i,l)=>i!==r[l])?s.map(i=>i.entry):r.flatMap(i=>i.separator?[i.separator,i.entry]:[i.entry])}var Nx={data:Dx,matches:Ic};function Rm(e){return Tm(e,Nx)}function Am(e,t){return n=>{if(n!==null)return n==="false"?!1:e.includes(n)?n:t}}var Lm=10;function Pm(e,{apple:t}){let{key:n}=e;if(n==="ArrowDown")return e.metaKey?"last":1;if(n==="ArrowUp")return e.metaKey?"first":-1;if(n==="PageDown")return Lm;if(n==="PageUp")return-Lm;let r=t&&e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey;if(r&&n==="n")return 1;if(r&&n==="p")return-1}function Po(e){return{"data-open":e?"":void 0,"data-closed":e?void 0:""}}function Fo(e){return e.replace(/[\s%]/g,encodeURIComponent)}Un();Un();function Bx(e,t){let{x:n,y:r}=e,{borders:o}=t,a=n>=o.left&&n<t.width-o.right&&r>=o.top&&r<t.height-o.bottom,s=n>=t.clientLeft&&n<t.clientLeft+t.clientWidth&&r>=t.clientTop&&r<t.clientTop+t.clientHeight;return a&&!s}function Fm(e,t){if(!(t instanceof Element))return!1;let n=t.ownerDocument;if(t===n.documentElement)return e.clientX>=t.clientWidth||e.clientY>=t.clientHeight;if(t.clientWidth===0&&t.clientHeight===0)return!1;let r=t.getBoundingClientRect(),o=getComputedStyle(t);return Bx({x:e.clientX-r.left,y:e.clientY-r.top},{width:r.width,height:r.height,clientLeft:t.clientLeft,clientTop:t.clientTop,clientWidth:t.clientWidth,clientHeight:t.clientHeight,borders:{top:parseFloat(o.borderTopWidth)||0,right:parseFloat(o.borderRightWidth)||0,bottom:parseFloat(o.borderBottomWidth)||0,left:parseFloat(o.borderLeftWidth)||0}})}var bn=globalThis[Symbol.for("ui-sdk.layers@2")]??={stack:[],listening:new Map};function Dm(){return bn.persistent??=new Set}function $x(e){for(let t of Dm())if(nr(t,e))return!0;return!1}function Im(){return[...Dm()].filter(e=>e.isConnected)}function Nm(){return bn.pushed??0}function Nc(e){return oa().some(t=>(t.order??0)>e)}function oa(){return bn.stack.filter(e=>e.active())}function xi(){return oa()}function Bm(){return bn.escapeAt??-1/0}function yi(e,t,n){return $m(e,_a(t),n)}function $m(e,t,n){return t.some(r=>e.contains(r,n))?!0:oa().some(r=>r.parent===e&&$m(r,t,n))}function zx(e,t){let n=!1,r,o;function a(d,p,w){let k=[],E=!1;if($x(p))return{dismissed:k,consume:E};for(let b of[...bn.stack].reverse())if(b.active()){if(yi(b,p,d)||(b.modal!==!1&&(E=!0),k.push(b),b.shield))break}else if(b.exiting?.()){if(yi(b,p,d))break;if(b.modal===!1)continue;b.overBackdrop?.(w.x,w.y)&&(E=!0);break}return{dismissed:k,consume:E}}function s(d,p,w){let{dismissed:k,consume:E}=a(d,p,w);for(let b of k)b.onOutsidePress?.(d);return E}let i=nt(t,"pointerdown",d=>{n=!1;let p=d.composedPath()[0];if(d.pointerType==="touch"){r={x:d.clientX,y:d.clientY,target:p};return}if(r=void 0,o=void 0,Fm(d,p))return;let w={x:d.clientX,y:d.clientY},{dismissed:k,consume:E}=a(d,p,w);if(k[0]?.outsidePress==="click"){if(d.button!==0)return;o={layer:k[0],target:p,point:w},E&&(d.preventDefault(),n=!0);return}E&&(d.preventDefault(),n=!0);for(let b of k)b.onOutsidePress?.(d)},{capture:!0}),l=nt(t,"pointerup",d=>{let p=o;o=void 0,!(!p||!p.layer.active())&&(yi(p.layer,d.composedPath()[0],d)||s(d,p.target,p.point))},{capture:!0}),c=nt(t,"click",d=>{if(n&&d.detail){n=!1,d.preventDefault(),d.stopPropagation();return}if(n=!1,!r)return;let p=r;r=void 0,!(Math.hypot(d.clientX-p.x,d.clientY-p.y)>10)&&s(d,p.target,{x:p.x,y:p.y})&&(d.preventDefault(),d.stopPropagation())},{capture:!0}),u=nt(e,"keydown",d=>Gm(e,d)),f=nt(t,"blur",d=>{for(let p of oa().reverse())p.onBlur?.(d)});return()=>{if(i(),l(),u(),f(),!n)return c();let d=()=>(c(),p(),w()),p=nt(t,"pointerdown",d,{capture:!0}),w=nt(t,"click",d,{capture:!0})}}function Bc(e,t){return yi(e,t)}function Ua(e){let t=_a(e);return oa().reverse().find(n=>t.some(r=>n.contains(r)))}function zm(e){bn.closed=e,setTimeout(()=>{bn.closed===e&&(bn.closed=void 0)})}function $c(){return bn.closed}function Om(){xt&&(bn.stack.map(e=>({component:e.component??"popup",id:e.id??"",modal:e.modal,blocking:!!e.blocking,el:e.el})),void 0)}function Gx(e){let t=e.defaultView;if(!t)return()=>{};let n=bn.listening.get(e);n||bn.listening.set(e,n={layers:0,stop:zx(e,t)});let r=n;return r.layers++,()=>{--r.layers>0||(bn.listening.delete(e),r.stop())}}function zc(e){return e.el?.ownerDocument??document}function Gm(e,t,n){if(t.key!=="Escape"||t.defaultPrevented||eo(t))return;let r=oa().filter(o=>zc(o)===e).at(-1);!r?.onEscape||n&&r!==n||(bn.escapeAt=performance.now(),r.onEscape(t))}function Wm(e,t){Gm(zc(e),t,e)}function _m(e){bn.pushed=(bn.pushed??0)+1,e.order=bn.pushed,bn.stack.push(e);let t=Gx(zc(e));Om();let n=!1;return()=>{if(n)return;n=!0;let r=bn.stack.indexOf(e);r!==-1&&bn.stack.splice(r,1),t(),Om()}}Un();Br();Jr();var Cr=globalThis[Symbol.for("ui-sdk.modal@2")]??={holders:new WeakMap,thaw:new WeakMap,inert:new WeakMap};function Vm(e=document,t){let n={},r=Cr.holders.get(e);r||Cr.holders.set(e,r=new Set),r.size||Cr.thaw.set(e,_x(e)),r.add(n);let o=t&&pi()?Zx(t):void 0;return()=>{r.delete(n)&&(o?.(),!r.size&&(Cr.thaw.get(e)?.(),Cr.thaw.delete(e)))}}function Wx({scrollbar:e,gutter:t,padding:n}){let r={overflow:"hidden","scroll-behavior":"auto"};return e>0&&(t?r["scrollbar-gutter"]="stable":r["padding-right"]=`${n+e}px`),r}function _x(e){let{scroller:t,gutter:n,padding:r}=Hx.get(e)??Ux(e),o=Wx({scrollbar:n,gutter:typeof CSS<"u"&&CSS.supports("scrollbar-gutter","stable"),padding:r}),a=Object.entries(o).map(([s,i])=>Qr(t,s,i));return n>0&&a.push(Qr(e.documentElement,"--scrollbar-width",`${n}px`)),()=>a.forEach(s=>s())}var Hx=new WeakMap;function Ux(e){let t=e.defaultView??window,n=Vx(e,t),r=t.getComputedStyle(n);return{scroller:n,gutter:qx(n,e,t,r),padding:parseFloat(r.paddingRight)||0}}function Vx(e,t){let{body:n,documentElement:r}=e;return!n||t.getComputedStyle(r).overflowY==="visible"?r:/auto|scroll/.test(t.getComputedStyle(n).overflowY)?n:r}function qx(e,t,n,r){if(e===t.documentElement)return n.innerWidth-e.clientWidth;let o=(parseFloat(r.borderLeftWidth)||0)+(parseFloat(r.borderRightWidth)||0);return e.offsetWidth-e.clientWidth-o}function Xx(e,t){let n=t.getComputedStyle(e),r=/auto|scroll/.test(n.overflowY)&&e.scrollHeight>e.clientHeight,o=/auto|scroll/.test(n.overflowX)&&e.scrollWidth>e.clientWidth;return r||o}function Kx(e,t){let{body:n,documentElement:r}=e.ownerDocument;for(let o=e;o&&o!==n&&o!==r;o=o.parentElement)if(Xx(o,t))return!0;return!1}function Yx(e){return e.fingers>1||e.zoomed?"browser":e.scroller||e.slider||e.selecting?"element":"page"}var jx="@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";function Zx(e){let t=e.ownerDocument,n=t.defaultView??window;ea(t,"ui-sdk-scroll-guard",jx);let r=!e.hasAttribute("data-scroll-guard");r&&e.setAttribute("data-scroll-guard","");let o="browser",a=nt(t,"touchstart",i=>{let l=i.target instanceof Element?i.target:null;o=Yx({fingers:i.touches.length,zoomed:(n.visualViewport?.scale??1)!==1,scroller:!!l&&Kx(l,n),slider:!!l?.closest('input[type="range"]'),selecting:t.getSelection()?.type==="Range"})},{capture:!0,passive:!0}),s=nt(t,"touchmove",i=>{o==="page"&&i.cancelable&&i.preventDefault()},{passive:!1});return()=>{a(),s(),r&&e.removeAttribute("data-scroll-guard")}}var Qx='[aria-live]:not([aria-live="off"]):not([data-slot="carousel-content"]),[role="status"],[role="alert"],[role="log"],output';function Hm(e){let t=e.parentNode;return t instanceof ShadowRoot?t.host:t}function Um(e){let t=e[0]?.ownerDocument??document,n=[...e,...Array.from(t.querySelectorAll(Qx)),...Im()],r=n.filter(s=>!n.some(i=>i!==s&&i.contains(s))),o=new Set;for(let s of r)for(let i=s;i;i=Hm(i))o.add(i);let a=[];for(let s of r)for(let i=s;i&&i!==t.body;i=Hm(i))for(let l of Array.from(i.parentNode?.children??[])){if(o.has(l)||!(l instanceof HTMLElement))continue;let c=Cr.inert.get(l)??(l.inert?1/0:0);c===0&&(l.inert=!0),c!==1/0&&Cr.inert.set(l,c+1),a.push(l)}return()=>{for(let s of a){let i=Cr.inert.get(s);i!==void 0&&(i<=1?(s.inert=!1,Cr.inert.delete(s)):Cr.inert.set(s,i-1))}}}function qm(e){let t=e,n=Um(t),r=!1,o=a=>{let s=n;t=a,n=Um(a),s()};return Object.assign(()=>{r||(r=!0,n())},{keep(a){return r?()=>{}:(o([...t,a]),()=>{r||o(t.filter(s=>s!==a))})}})}Br();Jr();var $r={tab:"close",blur:"always",outsidePress:"pointerdown",shield:!1,keepTrigger:!0,focusOnMount:!1,dismissOnFocusLoss:!0,closeWatcher:!1,blocking:!1,movesFocus:!0},Xm=e=>e.trapFocus?"trap":"flow",Jx={menu:$r,select:$r,combobox:{...$r,tab:"native"},popover:{...$r,tab:Xm,blur:"iframe"},dialog:{...$r,tab:Xm,blur:"never",outsidePress:"click",shield:!0,keepTrigger:!1,focusOnMount:!0,dismissOnFocusLoss:!1,closeWatcher:!0,blocking:e=>e.inertAndLock},tooltip:{...$r,tab:"native",movesFocus:!1},hoverCard:{...$r,tab:"flow"},navigationMenu:{...$r,tab:"flow",blur:"never"}};function Km(e,t){let n={...Jx[e]};for(let r of Object.keys($r)){let o=t[r];o!==void 0&&Object.assign(n,{[r]:o})}return n}var e1=()=>globalThis[Symbol.for("ui-sdk.popup-elements@1")]??=new WeakMap;function aa(e){let t=e1();t.set(e,(t.get(e)??0)+1);let n=!1;return()=>{if(n)return;n=!0;let r=(t.get(e)??1)-1;r>0?t.set(e,r):t.delete(e)}}function Ym(e,t,n=`[data-slot="${e.getAttribute("data-slot")}"]`){return t.target.closest(n)===e}Un();var jm=["a[href]","area[href]","button","input:not([type='hidden'])","select","textarea","iframe","summary","audio[controls]","video[controls]","[contenteditable]:not([contenteditable='false'])","[tabindex]"].join(",");function Gc(e){return!(e instanceof HTMLElement)||e.tabIndex<0||e.matches(":disabled")||e.closest("[inert]")||(e.checked?[]:Wc(e)).some(n=>n.checked&&Gc(n))?!1:typeof e.checkVisibility=="function"?e.checkVisibility({visibilityProperty:!0}):e.getClientRects().length>0&&getComputedStyle(e).visibility!=="hidden"}function Wc(e){return!(e instanceof HTMLInputElement)||e.type!=="radio"||!e.name?[]:(e.form?Array.from(e.form.elements):Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter(n=>n instanceof HTMLInputElement&&n.type==="radio"&&n.name===e.name&&n.form===e.form)}function so(e){return Array.from(e.querySelectorAll(jm)).filter(Gc)}function _c(e){let t=o=>[...o.filter(a=>a.index>0).sort((a,s)=>a.index-s.index),...o.filter(a=>a.index<=0)].flatMap(a=>a.stops),n=(o,a)=>{for(let s of o){let i=s.hasAttribute("tabindex")?s.tabIndex:0;if(s.hasAttribute("inert")||s.shadowRoot&&i<0)continue;let l=s.matches(jm)&&!s.shadowRoot?.delegatesFocus&&Gc(s)?[s]:[],c=s instanceof HTMLSlotElement?s.assignedElements():[];if(s.shadowRoot||c.length){let u=[];n(s.shadowRoot?.children??c,u),a.push({index:i,stops:[...l,...t(u)]})}else a.push({index:i,stops:l}),n(s.children,a)}},r=[];return n(e.children,r),r.flatMap(o=>o.stops)}function Zm(e,t){let n=r=>{for(let o=r;o&&o!==t;o=o.parentElement)if(o.assignedSlot)return!0;return!1};return e.filter(r=>r.tabIndex>0&&!n(r)).sort((r,o)=>r.tabIndex-o.tabIndex)}function Qm(e,t){let n=e.ownerDocument??document;return so(n.body).find(r=>!r.contains(e)&&!t?.contains(r)&&vr(e,r))}var t1="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";function Jm(e,t){let n=e.ownerDocument,r,o=[],a=()=>{o.forEach(d=>d.remove()),o=[],r=void 0},s=()=>{let d=n.createElement("span");return d.tabIndex=0,d.setAttribute("aria-hidden","true"),d.style.cssText=t1,d},i=()=>{let d=n.activeElement;o.length||!t()||!(d instanceof HTMLIFrameElement)||!e.contains(d)||(r=d,o=[s(),s()],d.before(o[0]),d.after(o[1]))},l=()=>{i(),setTimeout(i)},c=nt(n.defaultView??window,"blur",l),u=nt(n,"focusout",l),f=nt(n,"focusin",d=>{let p=o.indexOf(d.target),w=r;if(a(),p<0||!w)return;let k=so(e),E=p===0?-1:1;(k.at((k.indexOf(w)+E)%k.length)??e).focus({preventScroll:!0})});return()=>{c(),u(),f(),a()}}var Si=new WeakMap;function sa(e,t){Si.get(e)?.();let n=e.getAnimations?.({subtree:!0}).filter(eh),r=n?.every(i=>Hc(i)!==e);if(e.setAttribute("data-starting-style",""),n&&r)for(let i of e.getAnimations({subtree:!0}))eh(i)&&!n.some(l=>n1(i,l))&&i.finish();let o,a,s=requestAnimationFrame(()=>a=setTimeout(()=>{e.removeAttribute("data-starting-style"),t&&(o=rh(e,t))}));return()=>{cancelAnimationFrame(s),clearTimeout(a),o?.(),e.removeAttribute("data-starting-style")}}var eh=e=>"transitionProperty"in e,Hc=e=>e.effect?.target,n1=(e,t)=>Hc(e)===Hc(t)&&e.transitionProperty===t.transitionProperty;function th(e){return e.split(",").map(t=>{let n=parseFloat(t)||0;return t.trim().endsWith("ms")?n/1e3:n})}function r1(e){return Math.max(nh(getComputedStyle(e)),nh(getComputedStyle(e,"::backdrop")))}function nh(e){let t=(n,r,o="1")=>{let a=th(n),s=th(r),i=o.split(",").map(l=>l.trim()==="infinite"?1:parseFloat(l)||1);return a.map((l,c)=>(l*(i[c%i.length]??1)+(s[c%s.length]??0))*1e3)};return Math.max(0,...t(e.transitionDuration,e.transitionDelay),...t(e.animationDuration,e.animationDelay,e.animationIterationCount))}function o1(e){let t=0;for(let n of e){let r=n.effect?.getComputedTiming(),o=Number(r?.endTime);!r||!Number.isFinite(o)||(t=Math.max(t,o-(Number(r.localTime)||0)))}return t}function rh(e,t){let n=!1,r=e.getAnimations({subtree:!0}),o=()=>{n||(n=!0,clearTimeout(a),t())},a=r.length?setTimeout(o,Math.max(r1(e),o1(r))+50):void 0;return r.length?Promise.allSettled(r.map(s=>s.finished)).then(o):Qf(o),()=>{n=!0,clearTimeout(a)}}function Uc(e,t){e.toggleAttribute("data-open",t),e.toggleAttribute("data-closed",!t)}function oh(e,t){Si.get(e)?.(),e.removeAttribute("data-starting-style"),e.setAttribute("data-ending-style","");let n=e.hasAttribute("inert");e.setAttribute("inert","");let r=e.ownerDocument?.defaultView?.MutationObserver,o=!1,a=r&&new r(()=>o=!0);a?.observe(e,{attributeFilter:["inert"]});let s=0,i=()=>{cancelAnimationFrame(s),Si.delete(e),e.removeAttribute("data-ending-style"),o||=!!a?.takeRecords().length,a?.disconnect(),o||e.toggleAttribute("inert",n)},l=!1,c=rh(e,()=>{if(!l)return i(),t();Si.set(e,i),s=requestAnimationFrame(()=>{s=requestAnimationFrame(i)}),t()});return l=!0,()=>{c(),i()}}function dh(e){return{consumeOutsidePress:e===!0||e==="pointer",trapFocus:e===!0||e==="trap-focus",inertAndLock:e===!0}}var a1={mouse:"pointer",pen:"pointer",touch:"touch",keyboard:"keyboard",virtual:"keyboard",programmatic:"imperative",agent:"imperative"},fh=e=>e?a1[na(e)]:"imperative";function s1(e){return e==="initial"||e==="hover"?"none":e==="touch"?"popup":"auto"}function i1(e){return e.focusable&&!e.consumed?!1:e.type==="pointerdown"?"later":!0}var l1=new Set(["text","search","url","tel","email","password"]);function c1(e){e.localName==="input"&&l1.has(e.type)&&e.value&&e.getAttribute("aria-expanded")!=="true"&&e.select()}function ah(e,t){for(let n of e){let r=n();if(r&&t(r))return r}}function Xc(e,t,n){Zr(e,t,(r,o)=>"open"in r&&r.open!==o.open?n(!!r.open,o):void 0)}function ph(e,t){return{id:`${t}-content`,tabindex:"-1",hidden:e.mounted?void 0:"",...Po(e.open)}}var u1="a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";function d1(e,t){return typeof e=="function"?e()??void 0:typeof e=="string"?t.querySelector(e)??void 0:e}function ki(e){return e.isConnected&&!e.closest("[inert]")}function sh(e){let t=e.getRangeAt(0).cloneRange(),n=!t.collapsed&&e.anchorNode===t.endContainer&&e.anchorOffset===t.endOffset;return{range:t,backward:n}}function Vc(){let e=Rn();return!e||e===e.ownerDocument.body||!ki(e)||e.checkVisibility?.()===!1}function qc(e,t){return e.x<t.left||e.x>t.right||e.y<t.top||e.y>t.bottom}function ih(e){return e.getRootNode().activeElement}function f1(e){let t=globalThis.CloseWatcher;if(!t||!/Android/.test(navigator.userAgent))return;let n;try{n=new t}catch{return}return n.addEventListener("close",r=>{performance.now()-Bm()<100||e(r)}),()=>n?.destroy()}var lh=new WeakMap,Mi=new WeakSet,ch=new WeakMap;function uh(e,t){for(let n=e;n;n=n.parent)if(n===t||Mi.has(n)&&(n.order??0)>(t.order??0))return!0;return!1}function mh(e){let t=Km(e.preset,e),n=()=>typeof t.tab=="function"?t.tab(e.modal()):t.tab,{store:r}=e,o,a,s,i,l,c,u=r.get().open?"initial":"imperative",f=t.focusOnMount&&r.get().open,d=!1,p=!1,w=!1,k=!0,E,b,m=r.get().open,x=()=>{},C=[],g=e.returnTrigger??e.trigger,S,I,A,B,$=(M,h)=>e.onOpenChangeComplete?.(M,h),T=M=>M||!!a?.el&&In;Xc({store:r},["mounted"],M=>T(M)===M?{mounted:M}:void 0);function O(M){E=M;let h=M?.isContentEditable?M.ownerDocument.getSelection():null;b=h?.rangeCount&&M.contains(h.anchorNode)?sh(h):void 0;let R=E&&Ua(E),L=R?void 0:$c();x=R?.returnTarget??(()=>L)}let G=r.get().open;r.subscribe(()=>{let{open:M}=r.get();if(M===G)return;if(G=M,M){if(B?.(!0),e.onOpenChange?.(!0),i?.(),i=void 0,a)for(let ae of[a.el,a.backdrop])ae&&Uc(ae,!0);f=!0,d=!0,k=!0;let Ye=In?Rn():null;O(Ye&&Ye!==Ye.ownerDocument.body?Ye:void 0);let St=g();m=u==="imperative"||w&&!!E&&!Ua(E)&&!$c()&&!(St&&nr(St,E));let ft=!!a;r.set({mounted:!0}),o?(ft&&Q(),he()):In||(d=!1,$(!0));return}let h=t.movesFocus&&k;k=!0,f=!1,d=!1,u="imperative",w=!1;let R=B?.(!1),L=a?.el;s&&zm(V());let Y=x,ne=b;if(b=void 0,!L||!In){e.onOpenChange?.(!1,R),r.set({mounted:!1}),$(!1,R);return}let F=Rn(),Z=e.trigger(),N=!F||F===L.ownerDocument.body||nr(L,F)||!!s&&Bc(s,F)&&!(Z&&nr(Z,F));e.onOpenChange?.(!1,R),o?.config.onClose?.();let ve=Nm(),fe=[L,...a?.backdrop?[a.backdrop]:[]],ge=fe.length,we=fe.map(Ye=>(Uc(Ye,!1),oh(Ye,()=>{--ge>0||(i=void 0,r.set({mounted:!1}),Q(),$(!1,R))})));if(ge>0&&(i=()=>we.forEach(Ye=>Ye())),l?.(),l=void 0,c?.(),c=void 0,!h||!N)return;if(h===!0){X(L,Y,!1,ne);let Ye=Rn();setTimeout(()=>{Ye&&!Ye.isConnected&&Vc()&&!Nc(ve)&&X(L,Y)});return}if(h==="unless-moved"){queueMicrotask(()=>{let Ye=Rn();!(!!Ye&&Ye!==L.ownerDocument.body&&!nr(L,Ye))&&!Nc(ve)&&X(L,Y,!1,ne)});return}let Se=()=>{ke(),clearTimeout(We),setTimeout(()=>{let Ye=Rn();(!Ye||Ye===L.ownerDocument.body)&&X(L,Y,!1,ne)})},ke=nt(window,"pointerup",Se,{capture:!0}),We=setTimeout(Se,1e3)});function K(M,h,R=x,L=!1){let Y=()=>R(h,L),ne=()=>P(M,L);return m?[()=>E,Y,g,ne,e.trigger]:[g,()=>E,Y,ne,e.trigger]}let _=!1;function V(M=ki,h=!1){if(!_){_=!0;try{return ah(K(a?.el,M,x,h),M)}finally{_=!1}}}function P(M,h=!1){let R=C[0]?.node;if(R?.isConnected&&!M?.contains(R)){for(let ge of[...C.slice(1).map(we=>we.node),R.ownerDocument.body]){let we=so(ge).filter(ke=>!M?.contains(ke)),Se=we.find(ke=>vr(R,ke)&&!R.contains(ke))??we.filter(ke=>vr(ke,R)).pop();if(Se)return Se}return}let L=C.findIndex((ge,we)=>!ge.node.isConnected&&C[we+1]?.node.isConnected);if(L===-1)return;let{next:Y,previous:ne}=C[L],F=C[L+1].node,Z=ge=>!!ge?.isConnected&&ge.parentNode===F,N=Z(Y)?Y.previousElementSibling===ne:!Y&&(ne?Z(ne)&&!ne.nextElementSibling:!F.firstElementChild);if(h&&!N)return;let ve=(ge,we)=>ge.contains(we)||vr(ge,we),fe=Z(Y)?ge=>ve(Y,ge):Z(ne)?ge=>vr(ne,ge)&&!ne.contains(ge):ge=>ve(F,ge);for(let{node:ge}of C.slice(L+1)){let we=so(ge).filter(We=>!M?.contains(We)),Se=Z(ne)?we.filter(We=>!ve(ne,We)||ne.contains(We)).pop():void 0,ke=we.find(fe)??Se??we[0];if(ke)return ke}}function X(M,h,R=!1,L,Y=e.finalFocus?.()??"trigger"){if(Y==="none")return;let ne=Z=>{if(!ki(Z)||M.contains(Z))return!1;let N=Z.ownerDocument.getSelection(),ve=L&&Z===E?N?.rangeCount&&Z.contains(N.anchorNode)?sh(N):L:void 0;if(im(Z),Rn()!==Z)return!1;if(ve&&Z.contains(ve.range.startContainer)){let{startContainer:fe,startOffset:ge,endContainer:we,endOffset:Se}=ve.range;ve.backward?N?.setBaseAndExtent(we,Se,fe,ge):N?.setBaseAndExtent(fe,ge,we,Se)}return!0},F=K(M,ne,h,R);Y!=="trigger"&&F.unshift(()=>d1(Y,M.ownerDocument)),ah(F,ne)}function H(M){if(!f||!a||!r.get().open||!t.movesFocus)return;f=!1;let h=u==="initial"&&t.focusOnMount?"auto":s1(u);if(h==="none")return;let R=()=>{if(!a||!r.get().open)return;let L=h==="popup"?a.el:M?.();L&&(lm(L),c1(L))};p?requestAnimationFrame(()=>{let L=Rn();(!a||!L||!nr(a.el,L))&&R()}):R()}function de(M,h){let R=[],L=e.trigger(),Y=h.host?.()??M;if(u==="initial"&&!E){let ae=Rn();O(ae&&ae!==ae.ownerDocument.body&&!nr(M,ae)?ae:void 0)}M.removeAttribute("hidden"),Y.removeAttribute("hidden");let ne=a?.backdrop;if(ne){let ae=W(ne,h.inline);R.push(()=>{ae(),j(ne)})}if(!h.inline){Y.setAttribute("popover","manual");try{Y.showPopover()}catch{}}if(h.position&&e.position){let ae=e.position(()=>h.anchor?.()??e.trigger(),M,h.position);S=ae.place,I=ae.follow,R.push(ae,()=>S=I=void 0),h.rendered&&R.push(h.rendered(ae.follow))}!h.inline&&!mi()&&!Y.style.zIndex&&(Y.style.zIndex="2147483000"),R.push(sa(M,d?()=>{d=!1,$(!0)}:void 0)),di();let F=e.modal(),Z=t.blur,N=e.persistent?.()??[],ve=(ae,Fe)=>ae===M&&!!Fe&&"clientX"in Fe&&qc({x:Fe.clientX,y:Fe.clientY},M.getBoundingClientRect()),fe=g()??(!L&&E?.isConnected?E:void 0);(fe||!L)&&(C=[]);for(let ae=fe??null;ae&&ae!==M.ownerDocument.body;ae=ae.parentElement)C.push({node:ae,next:ae.nextElementSibling,previous:ae.previousElementSibling});let ge={parent:e.parent?.()??(L&&Ua(L)),active:()=>r.get().open,exiting:()=>!r.get().open&&r.get().mounted,modal:F.consumeOutsidePress,blocking:typeof t.blocking=="function"?t.blocking(F):t.blocking,outsidePress:t.outsidePress,shield:t.shield,component:e.owner?.component,id:e.owner?.id,el:M,contains:(ae,Fe)=>M.contains(ae)&&!ve(ae,Fe)||N.some(Ze=>Ze.contains(ae))||(e.contains?e.contains(ae,Fe):!!e.trigger()?.contains(ae)),overBackdrop:(ae,Fe)=>!!a?.backdrop&&!qc({x:ae,y:Fe},a.backdrop.getBoundingClientRect())&&qc({x:ae,y:Fe},M.getBoundingClientRect()),returnTarget:V,onOutsidePress:ae=>{let Fe=ae.composedPath()[0];e.close("outside-press",{event:ae,focus:i1({type:ae.type,focusable:!!Fe?.closest?.(u1),consumed:F.consumeOutsidePress})})},onEscape:ae=>{ae.preventDefault(),e.onEscape?e.onEscape(ae):e.close("escape-key",{event:ae,focus:!0})},onBlur:Z==="never"?void 0:Z==="always"?ae=>e.close("window-blur",{event:ae,focus:!1}):(ae=>setTimeout(()=>{let Fe=ih(M)??M.ownerDocument.activeElement;Fe?.tagName==="IFRAME"&&!M.contains(Fe)&&e.close("focus-out",{event:ae,focus:!1})}))};s=ge,lh.set(ge,[M,...ne?[ne]:[]]),R.push(_m(ge)),ch.set(ge,{inside:ae=>ae.contains(M)||!!L&&ae.contains(L),again:()=>{let ae=Rn();Q();for(let Fe of[Y,ne])try{Fe?.hidePopover()}catch{}he(),ae&&ae!==Rn()&&ae.focus({preventScroll:!0})}}),F.inertAndLock&&Mi.add(ge);for(let ae of[e.onShow,h.onShow]){let Fe=ae?.(ge);Fe&&R.push(Fe)}let we,Se,ke,We=()=>{let ae=[M,...a?.backdrop?[a.backdrop]:[],...N];L&&t.keepTrigger&&ae.push(L);for(let Ze of xi())Ze!==ge&&uh(Ze,ge)&&ae.push(...lh.get(Ze)??[]);we=Vm(M.ownerDocument,M);let Fe=qm(ae);ge.keep=Fe.keep,l=Se=Fe},Ye=()=>{ke?.(),Se?.(),we?.(),l===Se&&(l=void 0),Se=we=ge.keep=void 0};F.inertAndLock&&(ke=Cp(()=>{if(ke=void 0,!r.get().open)return;let ae=Rn();We(),n()==="trap"&&ae&&!ki(ae)&&(f=!0,H(h.initialFocus))})),A=()=>{let ae=e.modal();ge.modal=ae.consumeOutsidePress,ge.blocking=typeof t.blocking=="function"?t.blocking(ae):t.blocking,ae.inertAndLock?Mi.add(ge):Mi.delete(ge),ae.inertAndLock&&!F.inertAndLock&&r.get().open?We():!ae.inertAndLock&&F.inertAndLock&&Ye(),F=ae},R.push(Ye,()=>A=void 0);let St=new Set(xi());for(let ae=ge.parent;ae;ae=ae.parent)St.add(ae);St.delete(ge);for(let ae of St)if(ae.keep&&uh(ge,ae))for(let Fe of[M,...ne?[ne]:[]])R.push(ae.keep(Fe));if(n()==="flow"&&t.dismissOnFocusLoss){let ae;R.push(nt(M.ownerDocument,"mousedown",Fe=>{ae=Fe,setTimeout(()=>{ae===Fe&&(ae=void 0)})},{capture:!0}),nt(M.ownerDocument,"focusin",Fe=>{let Ze=ih(M)??Fe.target;!r.get().open||Bc(ge,Ze)||ae&&ge.contains(Ze,ae)||e.close("focus-out",{event:Fe,focus:!1})}))}if(R.push(Jm(M,()=>n()==="trap")),t.closeWatcher){let ae=f1(Fe=>e.close("back",{event:Fe,focus:!0}));ae&&(c=ae,R.push(()=>{ae(),c===ae&&(c=void 0)}))}let ft=ae=>{let Fe=ae.target,Ze=ae.submitter;(Ze?.getAttribute("formmethod")??Fe.getAttribute("method"))?.toLowerCase()!=="dialog"||Ua(Fe)!==ge||(ae.preventDefault(),e.close("close-press",{event:ae,focus:!0,returnValue:Ze?.value||void 0}))};M.addEventListener("submit",ft),R.push(()=>M.removeEventListener("submit",ft)),r.get().open&&!f&&n()==="trap"&&Vc()&&(f=!0);for(let ae of xi()){let Fe=ch.get(ae);ae!==ge&&Fe?.inside(M)&&Fe.again()}return queueMicrotask(()=>H(h.initialFocus)),()=>{if(R.forEach(ae=>ae()),s===ge&&(s=void 0),!r.get().mounted&&!h.inline)try{Y.hidePopover()}catch{}}}function he(){if(!o||a)return;let{el:M,config:h}=o;a={el:M,cleanup:()=>{},backdrop:h.backdrop?.()},a.cleanup=de(M,h)}function W(M,h=!1){if(M.removeAttribute("hidden"),h)return sa(M);M.setAttribute("popover","manual");try{M.showPopover()}catch{}return!mi()&&!M.style.zIndex&&(M.style.zIndex="2147483000"),sa(M)}function j(M){if(!r.get().mounted)try{M.hidePopover()}catch{}}function Q(){if(!a)return;let{cleanup:M}=a;a=void 0,M()}function se(M){if(M.key==="Escape"&&s)return Wm(s,M);let h=a?.el;if(M.key!=="Tab"||!h)return;let R=n();if(R==="native")return;if(R==="close")return e.close("focus-out",{event:M,focus:!1});let L=so(h),Y=_c(h),ne=Y[0],F=Y.at(-1),Z=Rn(),N=!ne||Z===ne||Z===h,ve=!F||Z===F,fe=R==="trap"?Zm(L,h):[];if(fe.length){let we=[...fe,...L.filter(ft=>!fe.includes(ft))],Se=we.indexOf(Z),ke=Z===h?we.at(M.shiftKey?-1:0):we.at((Se+(M.shiftKey?-1:1))%we.length),We=fe.includes(Z)||!!ke&&fe.includes(ke),Ye=Z?.shadowRoot,St=!M.shiftKey&&!!Ye&&so(Ye).length>0;if(Z!==h&&(Se<0||!We||St))return;M.preventDefault(),ke?.focus({preventScroll:!0});return}if(R==="trap"){if(M.shiftKey?N:ve){M.preventDefault(),((M.shiftKey?F:ne)??h).focus({preventScroll:!0});return}let we=L.indexOf(Z),Se=we<0?void 0:L[we+(M.shiftKey?-1:1)],ke=Se&&!Se.checked?Wc(Se):[];ke.some(We=>We.checked)&&!ke.includes(Z)&&(M.preventDefault(),Se?.focus({preventScroll:!0}));return}let ge=e.trigger();if(ge){if(M.shiftKey&&N)M.preventDefault(),ge.focus({preventScroll:!0});else if(!M.shiftKey&&ve){let we=Qm(ge,h);if(!we)return;M.preventDefault(),we.focus()}}}return{bind(M,h={}){let R=!1,L=aa(M),Y=()=>{o={el:M,config:h},r.get().mounted&&(a&&a.el!==M&&Q(),he())};return M.isConnected?Y():queueMicrotask(()=>{!R&&M.isConnected&&Y()}),()=>{R=!0;let ne=e.finalFocus?.()??"trigger";if(L(),o?.el===M&&(o=void 0,a?.el===M)){let F=Rn(),Z=r.get().open&&t.movesFocus&&(!F||F===M.ownerDocument.body||nr(M,F)),N=x;if(Q(),Z){let ve=b;b=void 0,queueMicrotask(()=>{!o&&!M.isConnected&&Vc()&&X(M,N,!0,ve,ne)})}}}},keydown:se,triggerKeydown(M){let h=a?.el;M.key!=="Tab"||M.shiftKey||!h||!r.get().open||n()==="flow"&&(M.preventDefault(),(_c(h)[0]??h).focus({preventScroll:!0}))},opening(M,h){u=M,p=h?.type==="pointerdown",w=h?.type==="keydown"},opener:()=>u,observe(M){B=M},requestClose:(M,h)=>e.close(M,{event:h,focus:!0}),returnFocus(M){k=M},initialFocus:H,place:()=>S?.(),checkPlacement:()=>I?.(),updateModal:()=>A?.(),layer:()=>s,element:()=>a?.el,mountedAs:T,backdrop(M){if(!a||a.backdrop===M)return()=>{};let{el:h}=a,R=o?.config.host?.()??h,L=!!o?.config.inline;a.backdrop=M;let Y=W(M,L),ne=Rn();if(!L)try{R.hidePopover(),R.showPopover()}catch{}ne&&ne!==Rn()&&ne.focus({preventScroll:!0});let F=s?.keep?.(M);return()=>{F?.(),Y(),a?.backdrop===M&&(a.backdrop=void 0),j(M)}}}}var hh=new Map;function Kc(e,{maxLabels:t,getMoreLabel:n}={},r="en-US"){if(t===void 0)return e.join(", ");let o=e.length>t?[...e.slice(0,t),(n??(i=>`${i} more`))(e.length-t)]:e;if(typeof Intl.ListFormat!="function")return o.join(", ");let a=n?r:"en-US",s=hh.get(a);return s||hh.set(a,s=new Intl.ListFormat(a,{type:"conjunction"})),s.format(o)}function Va(e){return Array.isArray(e)?e:e==null?[]:[e]}var p1=(e,t)=>Array.isArray(t)?an(e.values,t):e.value===t;function gh(e){let{store:t,options:n,listbox:r,toKey:o,onDestroy:a}=e,s,i=!1,l=!1,c=[],u,f,d=!1;a(w),Zr({store:t},["value","initial"],(S,I,A)=>{if(S.multiple===void 0||S.multiple===I.multiple)return;let B=$=>S.multiple?Va($):Array.isArray($)?$[0]??null:$;return{initial:B(I.initial),...A.value===void 0&&{value:B(I.value)}}});function p(S){let I=n(),{itemToValue:A}=I,B=u?.value===S?u:void 0,$=s?.restoring===B?s:void 0;if($&&$.value===S&&$.options===I)return $;if($&&$.itemToValue===A&&p1($,S))return $.value=S,$.options=I,$;let T=[...Va(S)],O=T.map((G,K)=>B?.keys.get(K)??o(G));return s={value:S,options:I,itemToValue:A,values:T,keys:O,set:new Set(O),restoring:B}}function w(){f?.(),f=u=void 0}function k(){let S=u;if(!S)return;if(t.get().value!==S.value)return w();let I=[...Va(S.value)],A=new Map(S.keys);for(let[$,T]of S.keys){let O=r.valueOf(T);O!==void 0&&(I[$]=O,A.delete($))}if(A.size===S.keys.size)return;let B=Array.isArray(S.value)?I:I[0];A.size?u={value:B,keys:A}:w(),d=!0;try{t.set({value:B})}finally{d=!1}}let E=()=>p(t.get().value).values,b=()=>p(t.get().value).keys;function m(S,I){let A=n().isItemEqualToValue;return A&&I!==void 0?E().some(B=>A(I,B)):p(t.get().value).set.has(S)}function x(S){let I=n().itemToLabel;if(I)return I(S);let A=r.labelOf(o(S));return A!==void 0?A:typeof S=="string"?S:o(S)}function C(){i||(i=!0,queueMicrotask(()=>{i=!1,t.set({labels:r.labelsVersion()})}))}let g=()=>b().filter(S=>r.labelOf(S)===void 0);return{values:E,keys:b,keysOf:S=>p(S).keys,isSelected:m,labelOf:x,labels(){let S=E().map(x);return(S.length!==c.length||S.some((I,A)=>I!==c[A]))&&(c=S),c},queueLabels:C,learn(S){if(n().itemToLabel)return!1;let I=new Set(b().filter($=>!r.element($)));if(!I.size)return!1;let A=r.labelsVersion();for(let{value:$,label:T}of S(I))r.remember(o($),T,$);let B=r.labelsVersion()!==A;return B&&l&&C(),l=!0,B},needsItems:S=>g().length>0||S&&b().length>0,toggled(S,I){return m(S,I)?E().filter(A=>o(A)!==S):[...E(),I]},without:S=>E().filter(I=>o(I)!==S),empty:()=>t.get().multiple?[]:null,restore(S,I){w();let A=[];try{let _=JSON.parse(S);Array.isArray(_)&&(A=_)}catch{}let{multiple:B}=t.get();B||(A=A.slice(0,1));let $=new Map,T=A.map((_,V)=>{let P=r.valueOf(_);return P===void 0&&$.set(V,_),P??_}),O=B?T:T[0]??null;if(!$.size)return I(O);let G={value:O,keys:$};if(u=G,I(O),u!==G)return;let K=t.get().value;if(!an(K,O))return w();u={value:K,keys:$},f=t.subscribe(k)},stopRestoring:w,isFilling:()=>d}}var Yc=new WeakMap;function jc(e,t){let n=Yc.get(e);if(n)return void n.push(t);let r=[t];Yc.set(e,r),er(()=>{Yc.delete(e);let o={};for(let a of r)a(o);e.set(o)})}function bh(e,t,n){let r=s=>jc(e,i=>{i[t]=s(i[t]??e.get()[t])}),o=!0,a=!1;return r(s=>o?(a=!0,[...s,n]):s),()=>{o=!1,r(s=>{if(!a)return s;let i=s.indexOf(n);return i===-1?s:s.filter((l,c)=>c!==i)})}}function Zc(e,t,{now:n=!1}={}){let r=o=>n?e.set({[t]:o}):jc(e,a=>a[t]=o);return r(!0),()=>r(!1)}function vh(e,t){jc(e,n=>{n[t]===void 0&&e.get()[t]===null&&(n[t]=!1)})}function ia(e,t){let n=[...e.parts()].filter(r=>r.slot===t&&!!r.el?.isConnected);return Ul(n).map(({el:r,key:o,props:a})=>({el:r,key:o,props:a}))}function wh(e,t){return tc(Promise.resolve({reason:e,source:fi(e,t)}))}function yh(e){let{popup:t,store:n,rules:r={}}=e,o="imperative",a="trigger-press",s,i,l;t.observe(k=>{let E=k?void 0:i??{reason:o,source:"programmatic"};if(i=void 0,!!E)return s?.resolve(E),s=void 0,E}),e.onDestroy(()=>{s?.resolve({reason:"unmount",source:"programmatic"}),s=void 0});function c(k){if(!s){let E;s={promise:tc(new Promise(m=>E=m)),resolve:E}}if(k&&!k.aborted){let E=()=>t.requestClose("imperative");k.addEventListener("abort",E,{once:!0}),s.promise.then(()=>k.removeEventListener("abort",E))}return s.promise}function u(k={},E){return f(k,E).result}function f(k,E){let{event:b,signal:m}=k;if(m?.aborted)return{opened:!1,result:wh(o)};let x=k.reason??(b?a:o),C=E??x,g={...k,reason:C,payloadReason:x},S=!1,I=(A=k.by??"imperative")=>{l=k.anchor;let B=e.payload?.opening(k.trigger,k.payload,{reason:x,event:b});return t.opening(A,b),S=e.change(!0,{reason:C,event:b}),S||B?.(),S};return n.get().open?(t.opener()==="hover"&&k.by!=="hover"&&t.opening(k.by??"imperative",b),k.trigger===void 0&&e.payload?.reopening(k,{reason:x})&&k.anchor&&(l=k.anchor),r.reopen?.(g,I),{opened:S,result:c(m)}):(r.open?r.open(g,I):I(),{opened:S,result:S?c(m):wh(C,b)})}function d(k={}){if(!n.get().open)return!1;let{event:E,returnValue:b}=k,m=k.reason??o;if(e.dismissal&&!e.dismissal.allows(m,E))return!1;let x=!1,C=()=>{i={reason:m,source:fi(m,E),returnValue:b},t.returnFocus(k.focus??e.returnFocus??!0);let g=e.change(!1,{reason:m,event:E,...b!==void 0&&{returnValue:b}});return g||(t.returnFocus(!0),i=void 0),x=g,g};return r.close?r.close({...k,reason:m},C):C(),x}function p({trigger:k,payload:E,anchor:b,reason:m,event:x}){l=b,e.payload?.handOver(k,E,{reason:m,event:x})}let w=(k,E)=>f({reason:o,event:E},k).opened;return{api:{isOpen:()=>n.get().open,setOpen:(k,{reason:E,event:b}={})=>k?w(E,b):d({reason:E,event:b}),open:(k={})=>u({...k,reason:k.reason??o}),close:({reason:k,event:E,returnValue:b}={})=>d({reason:k,event:E,returnValue:b}),toggle:({reason:k,event:E}={})=>n.get().open?d({reason:k,event:E}):w(k,E)},show:u,attempt:f,hide:d,takeOver:p,result:c,anchor:()=>l}}function xh(e,t){let n=e,{store:r,element:o,options:a}=n,{preset:s}=t,i=t.slot??"content",l=t.trigger??"trigger",c=oo(n),u=P=>P!==void 0&&n.props(i,P)||ia(n,i)[0]?.props||n.props(i)||{},f=()=>{if(b?.trigger)return b.trigger();let P=r.get().trigger;return P!==null&&o(l,P)||o(l)},d=null,p,w=()=>{let P=r.get().trigger;if(b?.trigger||P===null||P===d)return f();let X=p??ia(n,l).length<=1;return o(l,P)??(X?o(l):void 0)},k=r.get().open;r.subscribe(()=>{let{open:P,trigger:X}=r.get();P!==k&&(k=P,P&&(d=X!==null&&!o(l,X)?X:null,p=ia(n,l).length<=1))});let E={label:n.label,role:t.role??s.role,store:r,options:a,onOptions:n.onOptions,onDestroy:n.onDestroy,element:o,parts:n.parts,preset:s,get popup(){return O},get control(){return G},triggerElement:f,triggerSlot:l,triggerDisabled:P=>!!n.props(l,P)?.disabled,contentProps:u},b=E.rules=t.rules?.(E),m=s.dismissal?.(a,b),x=s.presentation?.(E,m),C=s.press?.(E),g=s.group?.(E),S=s.hover?.(E,g),I=s.focus?.(E),A=s.triggerName?.(E);s.resetStyles?.prepare(n.label,i),s.placement?.prepare();function B(P,X){if(s.modal!==void 0)return{modal:P.modal??(X.presentation==="sheet"?!0:s.modal)}}function $(){let P=B(a(),r.get());P&&r.set(P)}function T(P,X){b?.dismiss?b.dismiss(P,X):G.hide({reason:P,...X})}let O=mh({...t.behavior,preset:s.behavior,position:s.placement?.position,owner:{component:n.label,id:n.id},store:r,trigger:f,returnTrigger:w,contains:(P,X)=>b?.contains?b.contains(P,X):!!f()?.contains(P)||!!C?.contains(P,X),close:T,modal:()=>b?.modal?.()??dh(r.get().modal),parent:()=>b?.parent?.(),persistent:()=>b?.persistent?.()??[],finalFocus:()=>u().finalFocus,onEscape:P=>b?.onEscape?b.onEscape(P):T("escape-key",{event:P,focus:!0}),onShow:P=>b?.onShow?.(P),onOpenChange(P,X){if(b?.onOpenChange?.(P,X),g?.change(P),P){x?.open(),$();return}S?.clear(),I?.clear()},onOpenChangeComplete(P,X){b?.onOpenChangeComplete?.(P,X),a().onOpenChangeComplete?.(P)}}),G=yh({dismissal:m,popup:O,store:r,payload:s.payload?.(r,(P,X)=>c("payload",P,X)),change:(P,X)=>c("open",P,{...X,...b?.details?.()}),onDestroy:n.onDestroy,get returnFocus(){return b?.returnFocus},rules:{open(P,X){S?.clear(),g?.opening(P.event),b?.open?b.open(P,X):X()},reopen(P){if(S?.clear(),b?.reopen)return b.reopen(P);let{trigger:X,payload:H,payloadReason:de,event:he}=P;X!==void 0&&X!==r.get().trigger&&G.takeOver({trigger:X,payload:H,reason:de,event:he})},close:(P,X)=>b?.close?b.close(P,X):X()}});$(),Zr(n,["modal"],(P,X,H)=>B(H,{...X,...P}));let K=r.get().modal;r.subscribe(()=>{let{modal:P}=r.get();P!==K&&(K=P,O.updateModal())});let _={dismissal:m,presentation:x,press:C,group:g,hover:S,focus:I,triggerName:A,rules:b};return{...{...G.api,getPayload:()=>r.get().payload,focus:()=>f()?.focus()},internal:Object.assign(E,_)}}function Sh(e,t={}){let n=()=>e().dismissible!==!1,r=(o,a)=>e().onDismissAttempt?.({reason:o,event:a});return{allows(o,a){let s=t.refusal?.(o)??(ep(o)&&!n()?"attempt":void 0);return s?(s==="attempt"&&o!=="focus-out"&&o!=="window-blur"&&(r(o,a),t.refused?.(o)),!1):!0},sheet:{dismissible:n,onDismissAttempt:o=>r("swipe",o)}}}Ti();var kh;function m1(){return kh??=typeof CSS<"u"&&typeof CSS.supports=="function"&&["position-anchor: --a","position-try-fallbacks: flip-y","position-visibility: always"].every(e=>CSS.supports(e)),kh}var Jc=e=>{let t=document.documentElement;return!e.x&&!e.y&&Math.abs(e.width-t.clientWidth)<1&&Math.abs(e.height-t.clientHeight)<1};function Mh(e,t,n,r,o){if(!m1()||e.getRootNode()!==n.getRootNode()||!(t.width||t.height)||!Jc(o))return!1;let a=s=>s.split(",").some(i=>parseFloat(i)>0);return!a(r.transitionDuration)&&(r.animationName==="none"||!a(r.animationDuration))}function Eh(e,t,n,r,o){let{sideOffset:a,alignOffset:s,collisionPadding:i}=r,l=t==="top"||t==="bottom",[c,u]=l?["left","right"]:["top","bottom"],f=l?o.width:o.height,d=n==="start"?`anchor(${c}) + ${s}px`:n==="end"?`anchor(${u}) - ${f+s}px`:`anchor(center) - ${f/2-s}px`,p=Ei[t];return{[p]:`round(anchor(${t}), 1px)`,[t]:"auto",[`margin-${p}`]:`${a}px`,[`margin-${t}`]:`${i}px`,[c]:`round(min(max(${d}, min(${i}px, anchor(${u}))), max(100% - ${f+i}px, anchor(${c}) - ${f}px)), 1px)`,"position-anchor":e,"position-try-fallbacks":l?"flip-y":"flip-x","position-visibility":"always"}}var Qc=new WeakMap,h1=0;function eu(e){let t=Qc.get(e);if(t||(t=`--ui-anchor-${++h1}`,Qc.set(e,t)),!e.style.getPropertyValue("anchor-name").split(",").some(r=>r.trim()===t)){let r=getComputedStyle(e).getPropertyValue("anchor-name");e.style.setProperty("anchor-name",r&&r!=="none"?`${r}, ${t}`:t)}return t}function Th(e){let t=Qc.get(e),n=e.style.getPropertyValue("anchor-name").split(",").map(r=>r.trim()).filter(r=>r&&r!==t);n.length?e.style.setProperty("anchor-name",n.join(", ")):e.style.removeProperty("anchor-name"),e.getAttribute("style")||e.removeAttribute("style")}var la=new Map,Ch=()=>{},tu=Ch,Rh=e=>la.forEach((t,n)=>e.target instanceof Node&&t?.contains(e.target)||n()),Ah=e=>la.forEach((t,n)=>e.some(r=>r.attributeName!="aria-activedescendant"&&!t?.contains(r.target))&&n());function g1(){let e=new AbortController,t={capture:!0,passive:!0,signal:e.signal},n=[[document,["scroll","load","input","pointermove","focusin","transitionstart","animationstart"]],[window,["resize"]],[window.visualViewport,["resize","scroll"]],[document.fonts,["loadingdone"]]];for(let[o,a]of n)for(let s of a)o?.addEventListener(s,Rh,t);let r=new MutationObserver(Ah);return r.observe(document,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{e.abort(),r.disconnect()}}var Ci=new Map;function b1(e){let t=new AbortController,n={capture:!0,passive:!0,signal:t.signal};for(let o of["scroll","load","transitionstart","animationstart"])e.addEventListener(o,Rh,n);let r=new MutationObserver(Ah);return r.observe(e,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{t.abort(),r.disconnect()}}function Lh(e){let t=[];for(let n=e;n;)n.nodeType===11&&"host"in n?(t.push(n),n=n.host):n=n.assignedSlot??n.parentNode;return t}function Ph(e){let t=[...e];for(let n of t){let r=Ci.get(n)??{count:0,stop:b1(n)};r.count++,Ci.set(n,r)}return()=>{for(let n of t.splice(0)){let r=Ci.get(n);--r.count||(r.stop(),Ci.delete(n))}}}function Fh(e,t){la.size||(tu=g1());let n=typeof ResizeObserver=="function"?new ResizeObserver(e):void 0;return t&&n?.observe(t),la.set(e,n&&t),()=>{n?.disconnect(),la.delete(e),!la.size&&(tu(),tu=Ch)}}Ti();Jr();function v1(e){let t=e;if(!e.getClientRects().length&&(getComputedStyle(e).display!=="contents"||(t=e.ownerDocument.createRange(),t.selectNodeContents(e),!t.getClientRects().length)))return;let{x:n,y:r,width:o,height:a}=t.getBoundingClientRect();return{x:n,y:r,width:o,height:a}}function w1(e){let t="getBoundingClientRect"in e?e.getBoundingClientRect():{width:0,height:0,...e};return{x:t.x,y:t.y,width:t.width,height:t.height,left:t.x,top:t.y,right:t.x+t.width,bottom:t.y+t.height}}var ca=e=>e==="top"||e==="bottom";function Oh(e,t,n,r,o){let{sideOffset:a,alignOffset:s}=o,i=n==="top"||n==="bottom",l=0,c=0;return n==="bottom"&&(c=e.y+e.height+a),n==="top"&&(c=e.y-t.height-a),n==="right"&&(l=e.x+e.width+a),n==="left"&&(l=e.x-t.width-a),i?(r==="start"&&(l=e.x+s),r==="center"&&(l=e.x+e.width/2-t.width/2+s),r==="end"&&(l=e.x+e.width-t.width-s)):(r==="start"&&(c=e.y+s),r==="center"&&(c=e.y+e.height/2-t.height/2+s),r==="end"&&(c=e.y+e.height-t.height-s)),{x:l,y:c}}function nu(e,t,n,r,o){return e==="bottom"?t.y+n.height-(r.y+r.height-o):e==="top"?r.y+o-t.y:e==="right"?t.x+n.width-(r.x+r.width-o):r.x+o-t.x}function y1(e,t,n,r){let{sideOffset:o,collisionPadding:a}=r,s=e==="bottom"?n.y+n.height-a-(t.y+t.height+o):e==="top"?t.y-o-a-n.y:n.height-a*2,i=e==="right"?n.x+n.width-a-(t.x+t.width+o):e==="left"?t.x-o-a-n.x:n.width-a*2;return{width:Math.max(0,i),height:Math.max(0,s)}}var $h=(e,t,n=!1)=>n&&ca(e)&&t!=="center"?t==="start"?"end":"start":t,io=(e,t,n)=>Math.min(Math.max(e,t),Math.max(t,n));function Dh(e,t,n,r){let o={x:0,y:0,...n},a={...r,side:qa(r.side,r.rtl)},s=$h(a.side,a.align,a.rtl),i=a.side,l=Oh(e,t,i,s,a),c=nu(i,l,t,o,a.collisionPadding);if(c>0){let d=Ei[i],p=Oh(e,t,d,s,a);nu(d,p,t,o,a.collisionPadding)<c&&(i=d,l=p)}let u=a.collisionPadding,f=y1(i,e,o,a);if(nu(i,l,t,o,u)>0&&((i==="top"||i==="bottom")&&t.height&&e.height>=t.height?(l.y=io(io(l.y,o.y+u,o.y+o.height-t.height-u),e.y,e.y+e.height-t.height),f.height=Math.max(0,o.height-u*2)):(i==="left"||i==="right")&&t.width&&e.width>=t.width&&(l.x=io(io(l.x,o.x+u,o.x+o.width-t.width-u),e.x,e.x+e.width-t.width),f.width=Math.max(0,o.width-u*2))),i==="top"||i==="bottom"){let d=io(l.x,o.x+u,o.x+o.width-t.width-u);l.x=d===l.x?d:io(d,e.x-t.width,e.x+e.width)}else{let d=io(l.y,o.y+u,o.y+o.height-t.height-u);l.y=d===l.y?d:io(d,e.y-t.height,e.y+e.height)}return{...l,side:i,align:a.align,available:f}}var x1=3,S1=500,zh=["--available-height","--available-width"],Ih=!1;function Gh(){Ih||(Ih=!0,$a(()=>lc(zh)))}function Nh(e){let t=new Map,n=(r,o)=>t.get(r)===o?!1:(t.set(r,o),!0);return{style(r,o){n(`style:${r}`,o)&&e.style.setProperty(r,o)},attribute(r,o){n(r,o)&&(o===null?e.removeAttribute(r):e.setAttribute(r,o))},reset:()=>t.clear()}}function k1(){let e=window.visualViewport;return{x:e?.offsetLeft??0,y:e?.offsetTop??0,width:e?.width??document.documentElement.clientWidth,height:e?.height??document.documentElement.clientHeight}}function Wh(e,t,n={}){let r=()=>typeof n=="function"?n():n,o=()=>typeof e=="function"?e():e,a=P=>({side:P.side??"bottom",align:P.align??"start",sideOffset:Number(P.sideOffset??4),alignOffset:Number(P.alignOffset??0),collisionPadding:Number(P.collisionPadding??8)});lc(zh),Object.assign(t.style,{position:"fixed",inset:"auto",margin:"0",left:"0",top:"0"});let s=Nh(t),i=getComputedStyle(t),l,c="",u=!1,f=!1,d=!1,p=[],w=()=>{},k=!1,E,b={left:"0",top:"0"},m,x=new Set;function C(P={left:"0",top:"0"}){E&&Th(E.anchor),E=void 0;for(let X of x)s.style(X,"");x.clear(),c="",s.style("inset","auto"),s.style("margin","0"),s.style("left",P.left),s.style("top",P.top)}function g(){if(d)return!1;let P=r(),X=a(P),H=Number(P.arrowPadding??6),de=o();if(!de)return!1;let he="nodeType"in de?de:void 0,W=he&&v1(he);if(he&&u&&(!he.isConnected||!W))return E&&C(b),!1;let j=he?Lh(he):[];(j.length!==p.length||j.some((tt,pt)=>tt!==p[pt]))&&(w(),p=j,w=Ph(j)),f=!he&&"getBoundingClientRect"in de;let Q=k1();if(E&&(he!==E.anchor||!Jc(Q))&&C(),k)E&&eu(E.anchor);else if(k=!0,he&&W&&Mh(he,W,t,i,Q))E={anchor:he,name:eu(he)};else for(let tt of M1)t.style.getPropertyValue(tt)&&t.style.removeProperty(tt);let se=!u,M=t.style.transition;se&&(t.style.transition="none");let h=w1(W??de),R={width:t.offsetWidth,height:t.offsetHeight},L=ru(P),Y=L?{width:L.offsetWidth,height:L.offsetHeight}:void 0,ne=[h.x,h.y,h.width,h.height,R.width,R.height,Q.x,Q.y,Q.width,Q.height,Y?.width,Y?.height,...Object.values(X),H].join();if(ne===c&&(!L||L===l?.el))return!1;c=ne;let F={left:t.clientLeft,top:t.clientTop,width:t.clientWidth,height:t.clientHeight},Z=i.direction==="rtl",N=E1(i,R);if(E){let tt=qa(X.side,Z),pt=Eh(E.name,tt,$h(tt,X.align,Z),X,N);for(let[at,Xe]of Object.entries(pt))x.add(at),s.style(at,Xe)}let ve=C1(t.getBoundingClientRect(),N,i),{scale:fe}=ve,ge={width:N.width*fe.x,height:N.height*fe.y},we={...X,sideOffset:X.sideOffset*(ca(X.side)?fe.y:fe.x),alignOffset:X.alignOffset*(ca(X.side)?fe.x:fe.y),rtl:Z},Se={x:h.x,y:h.y,width:h.width,height:h.height},ke=Dh(Se,ge,Q,we),We=m;m=Se;let Ye=tt=>Math.abs(ve.x-tt.x)<=1&&Math.abs(ve.y-tt.y)<=1;if(E){let tt=Ye(ke),pt=!tt&&!!We&&Ye(Dh(We,ge,Q,we));if(!tt&&!pt)return C(),t.style.transition=M,g();pt&&(c=""),b={left:`${parseFloat(i.left)+parseFloat(i.marginLeft)}px`,top:`${parseFloat(i.top)+parseFloat(i.marginTop)}px`}}else{let tt={x:ve.x-(parseFloat(i.left)||0)*fe.x,y:ve.y-(parseFloat(i.top)||0)*fe.y},pt=t.ownerDocument.defaultView?.devicePixelRatio||1,at=Xe=>Math.round(Xe*pt)/pt;s.style("left",`${at((ke.x-tt.x)/fe.x)}px`),s.style("top",`${at((ke.y-tt.y)/fe.y)}px`)}let St=ca(ke.side)?fe.x:fe.y;se&&(u=!0,i.left,t.style.transition=M),s.attribute("data-side",ke.side),s.attribute("data-align",ke.align),s.style("--available-height",`${ke.available.height/fe.y}px`),s.style("--available-width",`${ke.available.width/fe.x}px`),s.style("--anchor-width",`${h.width/fe.x}px`),s.style("--anchor-height",`${h.height/fe.y}px`);let[ft,ae]=L1(ke.side,ke.align,Z,h,ge,ke);s.style("--transform-origin",`${Math.round(ft/fe.x)}px ${Math.round(ae/fe.y)}px`);let Fe={x:ke.x+F.left*fe.x,y:ke.y+F.top*fe.y,width:F.width*fe.x,height:F.height*fe.y},Ze=A1(h,Fe,ke.side,H*St);if(s.style("--arrow-offset",`${Math.round(Ze/St)}px`),L&&Y){let tt={...Fe,...ge},pt={width:Y.width*fe.x,height:Y.height*fe.y},at=R1(h,tt,pt,ke.side,H*St),Xe=Math.round(at.offset/St);l?.el!==L&&(l={el:L,write:Nh(L)});let{write:Mt}=l;Mt.style("position","absolute"),Mt.style("left",ca(ke.side)?`${Xe}px`:""),Mt.style("top",ca(ke.side)?"":`${Xe}px`),Mt.attribute("data-side",ke.side),Mt.attribute("data-align",ke.align),Mt.attribute("data-arrow-clamped",at.clamped?"":null)}return!0}let S=0,I=0;function A(){S=0,I=g()?0:I+1,(I<x1||f)&&(S=requestAnimationFrame(A))}function B(){I=0,S||=requestAnimationFrame(A)}let $=Fh(B,t),T=setInterval(()=>S||g()&&B(),S1);g(),B();let O=()=>{cancelAnimationFrame(S),clearInterval(T),$(),w(),p=[],d=!0},G=r(),K=Bh(G),_=ru(G);function V(){let P=r(),X=Bh(P),H=ru(P);X===K&&H===_||(K=X,_=H,B())}return Object.assign(O,{follow:V,place(){u=!1,c="",s.reset(),l?.write.reset(),g()}})}var M1=["position-anchor","position-try-fallbacks","position-visibility"],ru=e=>typeof e.arrow=="function"?e.arrow():e.arrow,Bh=e=>[e.side,e.align,e.sideOffset,e.alignOffset,e.collisionPadding,e.arrowPadding].join();function E1(e,t){let n=i=>parseFloat(e.getPropertyValue(i))||0,r=(i,l)=>e.boxSizing==="border-box"?0:n(`padding-${i}`)+n(`padding-${l}`)+n(`border-${i}-width`)+n(`border-${l}-width`),o=parseFloat(e.width)+r("left","right"),a=parseFloat(e.height)+r("top","bottom"),s={width:Math.abs(o-t.width)<1,height:Math.abs(a-t.height)<1};return{width:s.width?o:t.width,height:s.height?a:t.height,exact:s}}var T1=e=>{let t=parseFloat(e)||0;return e.endsWith("turn")?t*2*Math.PI:e.endsWith("grad")?t*Math.PI/200:e.endsWith("rad")?t:t*Math.PI/180};function C1(e,t,n){let[r=0,o=0]=n.transformOrigin.split(" ").map(h=>parseFloat(h)||0),a=(h,R)=>h?h.endsWith("%")?parseFloat(h)/100*R:parseFloat(h)||0:0,s=n.translate&&n.translate!=="none"?n.translate.split(" "):[],i=a(s[0],t.width),l=a(s[1],t.height),c=n.rotate&&n.rotate!=="none"?n.rotate.split(" "):[],u={x:[1,0,0],y:[0,1,0],z:[0,0,1]}[c[0]],[f,d,p]=u??(c.length===4?c.slice(0,3).map(parseFloat):[0,0,1]),w=Math.hypot(f,d,p)||1,[k,E,b]=[f/w,d/w,p/w],m=c.length?T1(c[c.length-1]):0,[x,C]=[Math.cos(m),Math.sin(m)],g=[x+(1-x)*k*k,(1-x)*k*E-C*b,(1-x)*k*E+C*b,x+(1-x)*E*E],[S=1,I=S]=n.scale&&n.scale!=="none"?n.scale.split(" ").map(parseFloat):[],A=/^matrix(3d)?\((.*)\)$/.exec(n.transform??""),B=A?.[2].split(",").map(parseFloat)??[],[$,T,O,G,K,_,V,P,X]=A?A[1]?[B[0],B[1],B[4],B[5],B[12],B[13],B[3],B[7],B[15]]:[...B,0,0,1]:[1,0,0,1,0,0,0,0,1],H=(h,R)=>{let[L,Y]=[h-r,R-o],ne=V*L+P*Y+X||1,F=S*($*L+O*Y+K)/ne,Z=I*(T*L+G*Y+_)/ne;return[r+i+g[0]*F+g[1]*Z,o+l+g[2]*F+g[3]*Z]},de=[H(0,0),H(t.width,0),H(0,t.height),H(t.width,t.height)],he=de.map(([h])=>h),W=de.map(([,h])=>h),j=Math.min(...he),Q=Math.min(...W),se=(h,R,L=!1)=>R>.01&&Math.abs(h-R)>=(L?.05:1)?h/R:1,M={x:se(e.width,Math.max(...he)-j,t.exact?.width),y:se(e.height,Math.max(...W)-Q,t.exact?.height)};return{x:e.x-M.x*j,y:e.y-M.y*Q,scale:M}}function R1(e,t,n,r,o){let a=r==="top"||r==="bottom",s=a?n.width:n.height,l=(a?e.x+e.width/2-t.x:e.y+e.height/2-t.y)-s/2,c=(a?t.width:t.height)-s-o,u=Math.max(o,Math.min(l,c));return{offset:Math.round(u),clamped:Math.abs(u-l)>.5}}function A1(e,t,n,r){let o=n==="top"||n==="bottom",a=o?e.x+e.width/2-t.x:e.y+e.height/2-t.y,s=o?t.width:t.height;return Math.round(Math.min(Math.max(a,r),Math.max(r,s-r)))}function L1(e,t,n,r,o,a){if(e==="top"||e==="bottom"){let i=n?r.right-a.x:r.left-a.x,l=n?r.left-a.x:r.right-a.x;return[t==="center"?r.left+r.width/2-a.x:t==="start"?i:l,e==="bottom"?0:o.height]}let s=t==="center"?r.top+r.height/2-a.y:t==="start"?r.top-a.y:r.bottom-a.y;return[e==="right"?0:o.width,s]}var P1=[["button","button"],["a[href]","link"],["input[type=checkbox][switch]","switch"],["input[type=checkbox]","checkbox"],["input[type=radio]","radio"],["input[type=range]","slider"],["dialog","dialog"],["h1, h2, h3, h4, h5, h6","heading"]],F1=new Set(["button","cell","checkbox","columnheader","gridcell","heading","link","menuitem","menuitemcheckbox","menuitemradio","option","radio","row","rowheader","switch","tab","treeitem"]);function O1(e){let t=e.getAttribute("role")?.trim().split(/\s+/)[0];return t||(P1.find(([n])=>e.matches(n))?.[1]??"")}function _h(e){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true")return!0;let t=e.ownerDocument.defaultView?.getComputedStyle(e);return t?.display==="none"||t?.visibility==="hidden"}function D1(e,t){return e.getRootNode().getElementById?.(t)??null}function Hh(e){return(e.getAttribute("aria-labelledby")??"").split(/\s+/).map(t=>t&&D1(e,t)).filter(t=>!!t).map(t=>t.getAttribute("aria-label")??Ri(t,!0)).join(" ")}function Uh(e){return e.localName==="img"?e.getAttribute("alt")??"":e.localName!=="svg"?"":[...e.children].find(t=>t.localName==="title")?.textContent??""}function I1(e,t,n){if(e.matches("input, select, textarea"))return"";let r=!t&&Hh(e)||e.getAttribute("aria-label")?.trim()||Uh(e);if(r)return` ${r} `;if(e.localName==="svg")return"";let o=Ri(e,t,n),a=e.getAttribute("title");return o||(a?` ${a} `:"")}function Ri(e,t=!1,n=_h(e)){let r="";for(let o of e.childNodes)o.nodeType===Node.TEXT_NODE?r+=o.nodeValue:o.nodeType===Node.ELEMENT_NODE&&(n||!_h(o))&&(r+=I1(o,t,n));return r}var N1=e=>e.replace(/\s+/g," ").trim(),ou=e=>[...e.labels??[]].map(t=>Ri(t)).join(" "),Vh=[Hh,e=>e.getAttribute("aria-label")??"",ou,Uh,e=>F1.has(O1(e))?Ri(e):"",e=>e.getAttribute("title")??""],PR=[...Vh.filter(e=>e!==ou),ou];function B1(e,t){for(let n of t){let r=N1(n(e));if(r)return r}return""}function qh(e){return B1(e,Vh)}function au(e,t,n){if(typeof t!="string")return t??n();let r=e.getRootNode();return(r===e.ownerDocument?null:r.querySelector(t))??e.ownerDocument.querySelector(t)}function su(e,t,n){return{side:e.side??t.side??"bottom",align:e.align??t.align,sideOffset:e.sideOffset??t.sideOffset??4,alignOffset:e.alignOffset??t.alignOffset??0,collisionPadding:e.collisionPadding,arrow:n,arrowPadding:e.arrowPadding}}var Xh={position:Wh,prepare:()=>Jo(Gh),anchor:au,options:su};Br();var Kg,qg=()=>Kg??=Promise.resolve().then(()=>(Vg(),Ug)),Xg=e=>In&&matchMedia(e).matches;function Yg(e,t,n,r,o){let a=()=>{let l=n(),c=l==="auto"&&Xg("(max-width: 640px) and (pointer: coarse)");return l==="sheet"||c?"sheet":r},s=()=>e.set({presentation:a()}),i=n();return i==="sheet"&&s(),In&&!Kg&&(i==="sheet"||i==="auto"&&Xg("(pointer: coarse)"))&&(window.requestIdleCallback??setTimeout)(()=>qg().then(l=>l.prepareVariables())),{open:s,resolve:a,bind(l,c){let u=t();if(n()==="auto"&&u.opener()==="initial"&&e.get().open&&queueMicrotask(s),e.get().presentation!=="sheet")return u.bind(l,c);let f,d=!1,p=()=>l.hidden||(l.hidden=!0),w=new MutationObserver(p),k=b=>{w.disconnect(),d||(f=b())};qg().then(({presentSheet:b})=>k(()=>b(l,u,{...o?.sheet,...c})),()=>k(()=>u.bind(l,c))),p(),w.observe(l,{attributeFilter:["hidden"]});let E=aa(l);return()=>{d=!0,w.disconnect(),E(),f?.()}}}}function D2(e,t){let n=e.preset.behavior==="dialog";return n&&e.store.set({presentation:"dialog"}),Yg(e.store,()=>e.popup,()=>e.rules?.presentation?e.rules.presentation():e.options().presentation,n?"dialog":"popover",t)}var jg={behavior:"select",modal:"pointer",dismissal:Sh,placement:Xh,presentation:D2};var Zg={};function Qg(e,t,n){let r;Ys({store:e},["listing"],o=>{let a=[...t.listingInputs(),...n?.inputs()??[]];if(!r||!an(a,r.inputs)){let s=t.listing(n?.entry);r={inputs:a,listing:I2(o.listing,s)?o.listing:s}}return{listing:r.listing}},{live:!1})}function I2(e,t){for(let n in e)if(e[n]!==t[n])return!1;for(let n in t)if(typeof e[n]!="string")return!1;return!0}Br();var Jg=[],qi=["ArrowDown","ArrowUp","PageDown","PageUp","ctrl+n","ctrl+p"],Xi=e=>zt(e)||e.readOnly,Ki=e=>({"data-disabled":zt(e)?"":void 0,"data-readonly":e.readOnly?"":void 0,"data-required":e.required?"":void 0});function N2(e,t,n){let r=e.ownerDocument.createDocumentFragment(),o=()=>{t()&&r.childNodes.length?e.append(r):!t()&&e.childNodes.length&&r.append(...Array.from(e.childNodes))};o();let a=n(o);return()=>{a(),r.childNodes.length&&e.append(r)}}function Eu(e,t,n,r=()=>!1){In&&setTimeout(()=>{!e.isConnected||r()||e.getAttribute("aria-labelledby")||e.getAttribute("aria-label")||Zl(e).length||void 0},300)}function e0(e,t){return e===void 0?{}:{"aria-posinset":String(e+1),"aria-setsize":String(t.entries().length)}}function B2(e,{api:t,key:n,props:r}){return t.internal.listbox.register(n,e,()=>{let o=t.internal.itemProps(n)??r;return{value:o.value,label:o.label,keywords:o.keywords,disabled:o.disabled,group:o.group,index:o.index}})}function t0(e,{api:t,key:n,props:r}){let o=B2(e,{api:t,key:n,props:r});return t.internal.selection.isSelected(n,r.value)&&t.internal.selection.queueLabels(),o}function n0(){return{props:{id:"id"},role:"group",attrs:(e,{id:t,key:n,api:r})=>({"aria-labelledby":$2(e,t,n),hidden:r.internal.listbox.groupMatches(n)?void 0:""})}}var $2=(e,t,n)=>e.groupLabels.includes(n)?`${t}-group-${Fo(n)}`:void 0;function r0(){return{role:"none",attrs:(e,{api:t})=>({"aria-hidden":"true",hidden:t.internal.filterQuery()&&!e.items?"":void 0})}}function o0(){let e=(t,n)=>n.internal.isEmpty(t);return{props:{stash:"boolean"},state:(t,{api:n})=>({loading:t.status==="loading",empty:e(t,n),query:t.query}),role:"status",attrs:(t,{api:n})=>({"aria-live":"polite","aria-atomic":"true","data-empty":e(t,n)?"":void 0,"data-loading":t.status==="loading"?"":void 0}),bind(t,{api:n,store:r,props:o}){if(o.stash)return N2(t,()=>e(r.get(),n),r.subscribe)}}}function a0(){return{state:(e,{api:t})=>({status:e.status,loading:e.status==="loading",count:t.internal.itemCount()}),role:"status",attrs:e=>({"aria-live":"polite","aria-atomic":"true","data-loading":e.status==="loading"?"":void 0})}}function s0({focusOnSelfClick:e}){return{attrs:t=>({...Ki(t),...Po(t.open)}),bind:(t,n)=>z2(t,n,{focusOnSelfClick:e})}}function z2(e,{api:t,store:n},{focusOnSelfClick:r}){let{selection:o}=t.internal,a=_s(e,{value:()=>{let l=o.keys();return n.get().multiple?l:l[0]??null},name:()=>n.get().name,state:()=>JSON.stringify(o.keys()),restore:t.internal.restore,valueMissing:()=>n.get().required&&o.keys().length===0,message:()=>Uf("select"),anchor:t.internal.controlElement,focus:t.focus,reset:t.internal.reset,disabled:t.internal.setFormDisabled,subscribe:n.subscribe}),s=()=>{};queueMicrotask(()=>{let l=t.internal.controlElement();l&&(s=jf(e,l))});let i=l=>{l.target===e&&t.focus()};return r&&e.addEventListener("click",i),()=>{a(),s(),e.removeEventListener("click",i)}}function i0(e){return{attrs:(t,{id:n,api:r})=>{let o=r.internal.selection.keysOf(t.value);return{id:`${n}-${e}`,name:t.multiple?void 0:t.name,value:t.multiple?o.join(","):o[0]??"",form:t.form,autocomplete:t.autoComplete,required:t.required?"":void 0,disabled:t.disabled?"":void 0,"aria-hidden":"true",tabindex:"-1",style:Xf}},bind:(t,{api:n,store:r})=>Ws(t,{value:()=>{let o=n.internal.selection.keys();return r.get().multiple?o.join(","):o[0]??""},subscribe:r.subscribe,focus:n.focus,autofill:n.internal.autofill,reset:n.internal.reset,disabled:n.internal.setFormDisabled})}}function l0(){return{props:{value:"string"},attrs:(e,{props:t})=>({type:"hidden",name:e.name,value:t.value,form:e.form,disabled:zt(e)?"":void 0})}}function c0(){return{props:{item:{kind:"string",from:"item.value",required:!0},keepMounted:"boolean",id:"id"},present:(e,{props:t,api:n})=>!!t.keepMounted||n.internal.selection.isSelected(t.item),state:(e,{props:t,api:n})=>({selected:n.internal.selection.isSelected(t.item)}),attrs:(e,{props:t,api:n})=>({"aria-hidden":"true","data-selected":n.internal.selection.isSelected(t.item)?"":void 0}),bind:(e,{api:t,props:n})=>t.internal.selection.isSelected(n.item)?sa(e):void 0}}function u0(){return{props:{id:{kind:"string",from:"group.id",required:!0},group:{kind:"string",from:"group.id",required:!0}},attrs:(e,{id:t,props:n})=>({id:`${t}-group-${Fo(n.group)}`}),bind:(e,{store:t,props:n})=>bh(t,"groupLabels",n.group)}}function d0(){return{state:e=>({open:e.open}),attrs:e=>({"aria-hidden":"true",...Po(e.open)}),bind(e,{api:t}){t.internal.popup.checkPlacement()}}}qs();function G2(e){return e.type==="removed"?`${e.label} removed`:e.loading?"Loading":e.count?e.count===1?"1 result":`${e.count} results`:"No results"}function f0(e){return e==="contains"||e==="startsWith"||e==="fuzzy"?e:void 0}var W2=e=>({segments:[{text:e,match:!1}],matched:!1});function p0(){let e=new WeakMap,t=(n,r,o)=>{let{matchQuery:a,matchMode:s}=n.internal,i=s()?a():"",l=e.get(n);l||e.set(n,l=new Map);let c=l.get(r);if(c&&c.text===o&&c.query===i)return c.state;let u=i.trim()?bm(o,i,s()):[],f=u.length?{segments:vm(o,u),matched:!0}:c&&!c.state.matched&&c.text===o?c.state:W2(o);return l.set(r,{text:o,query:i,state:f}),f};return{props:{text:"string",write:"boolean",id:"id"},state:(n,{api:r,key:o,props:a})=>t(r,o,a.text),attrs:(n,{api:r,key:o,props:a})=>({"data-matched":t(r,o,a.text).matched?"":void 0}),bind(n,{api:r,key:o,props:a,store:s}){if(!a.write)return;let i,l=()=>{let u=t(r,o,a.text);u!==i&&(i=u,n.replaceChildren(...u.segments.map(({text:f,match:d})=>{if(!d)return f;let p=n.ownerDocument.createElement("mark");return p.textContent=f,p})))};l();let c=s.subscribe(l);return()=>{c(),n.textContent=a.text}}}}var m0=e=>!!e&&Kr(e)&&na(e)==="virtual",_2=500;function h0({store:e,query:t,count:n,loading:r,shown:o,silent:a,announcement:s}){let i,l=t(),c=r(),u=!1,f=()=>{if(i=void 0,!o()||a()||!t().trim())return;let d={type:"results",count:n(),query:t(),loading:r()},p=(s()??G2)(d);p&&Jl(p),u=d.loading};e.subscribe(()=>{let d=t(),p=r(),w=d!==l,k=c&&!p&&u;l=d,c=p,!(!w&&!k)&&(clearTimeout(i),i=setTimeout(f,_2))})}function g0({count:e,status:t,onLoadMore:n}){let r=-1;function o(){let s=n(),i=t();!s||i==="loading"||e()===r&&i!=="error"||(r=e(),s())}function a(s){let i=l=>{let c=l.target;c instanceof HTMLElement&&c.scrollTop+c.clientHeight>=c.scrollHeight-40&&o()};return s.addEventListener("scroll",i,{capture:!0,passive:!0}),()=>s.removeEventListener("scroll",i,{capture:!0})}return{reached:o,bind:a}}var H2="\0select-all";var Tu=e=>e.startsWith(H2);function b0(e,t){return t.startsWith("\0")?`${e}-${t.slice(1).replace(/[^\w-]/g,"-")}`:`${e}-option-${Fo(t)}`}var U2='input, textarea, select, [contenteditable]:not([contenteditable="false"])';function Cu(e,{el:t}){let n=e.target.closest(U2);n&&!n.contains(t??null)||e.preventDefault()}function v0(e,t,n,r,o){let{aligned:a}=o,s=!0;er(()=>s&&n.set({settled:!0}));let i=r.loadMore.bind(e),l=r.presentation.bind(e,{snapPoints:o.snapPoints,anchor:()=>au(e,r.contentProps(t).anchor,()=>a?.()||o.anchor()),position:()=>{let c=r.contentProps(t),u=a?.()?{...c,side:"bottom",align:"start",sideOffset:0}:c;return su(u,{align:"start"},r.arrowElement())},rendered:c=>Hp(o.part,c),initialFocus:r.initialFocus});return()=>{s=!1,i(),l(),n.set({settled:!1})}}function Yi(e){return{read:e,attach(t,n){let r=`live:${t.id}`,o=()=>y0(n,_p(t),r);o();let a=ro(t,o);return()=>{a(),y0(n,{},r)}}}}function Au(e){let t=new WeakMap;return{names:e,attach:(n,r)=>{let o=no(n),a=t.get(r)??new Map;t.set(r,a);for(let[i,l]of a)o[i]===void 0&&r.getAttribute(i)===l&&r.removeAttribute(i);a.clear();let s=()=>{let i=no(n);for(let l of e){let c=i[l];if(c===void 0){o[l]!==void 0&&r.getAttribute(l)===o[l]&&r.removeAttribute(l);continue}let u=r.getAttribute(l);u!==c&&(ri.has(l)&&u!==null&&u!==o[l]||(r.setAttribute(l,c),a.set(l,c)))}o=i};return s(),ro(n,s)}}}var w0=new WeakMap,Qa=new WeakMap,Ru;function y0(e,t,n="render"){V2(e,t,n,!1)}function V2(e,t,n,r){let o=Ru;Ru=e;try{q2(e,t,n,r)}finally{Ru=o}}function q2(e,t,n,r){let o=w0.get(e)??{},a=o[n]??new Map,s=new Map,i=t.style===void 0?[]:j2(t.style);for(let[d,p]of i)s.set(`style:${d}`,p);for(let[d,p]of Object.entries(t))p!==void 0&&d!=="style"&&s.set(d,p);let l=s.has("id")||a.has("id")?e.getAttribute("id"):null,c=K2(l,o,n);c&&s.delete("id");let u=new Set,f=new Map;for(let d of new Set([...s.keys(),...a.keys()])){if(!ri.has(d))continue;let p=e.getAttribute(d);f.set(d,p),!(p===null||p===s.get(d)||d==="aria-labelledby"&&To(p))&&(Object.values(o).some(w=>w.get(d)===p)||u.add(d))}for(let d of u)s.delete(d);for(let d of a.keys()){if(s.has(d)||u.has(d)||d==="id"&&c)continue;if(d.startsWith("style:")){e.style.removeProperty(d.slice(6));continue}if(!r){e.removeAttribute(d),x0(e,n,d,null);continue}let p=e.getAttribute(d);if(p!==a.get(d))continue;let w=Qa.get(e)?.[n]?.get(d);w===void 0?e.removeAttribute(d):p!==w&&e.setAttribute(d,w)}for(let[d,p]of i)e.style.getPropertyValue(d)!==p&&e.style.setProperty(d,p);for(let[d,p]of Object.entries(t)){if(p===void 0||!s.has(d))continue;let w=d==="id"?l:f.has(d)?f.get(d):e.getAttribute(d);w!==(a.get(d)??null)&&x0(e,n,d,w),w!==p&&(d==="value"&&Y2(e)&&e.value!==p&&(e.value=p),e.setAttribute(d,p))}o[n]=s,w0.set(e,o),r&&delete Qa.get(e)?.[n]}function x0(e,t,n,r){let o=r==null||n==="id"?void 0:ni.includes(n)?X2(r):r;if(o===void 0)return void Qa.get(e)?.[t]?.delete(n);let a=Qa.get(e);a||Qa.set(e,a={}),(a[t]??=new Map).set(n,o)}var X2=e=>e.split(/\s+/).filter(t=>t&&!t.startsWith("ui-sdk-")).join(" ")||void 0;function K2(e,t,n){return e===null||e===t[n]?.get("id")?!1:!e.startsWith("ui-sdk-")||Object.values(t).some(r=>r.get("id")===e)}var Y2=e=>e.localName==="textarea"||e.localName==="input"&&e.type!=="file";function j2(e){let t=[];for(let n of e.split(";")){let r=n.indexOf(":");r>0&&t.push([n.slice(0,r).trim(),n.slice(r+1).trim()])}return t}Un();var Z2=200,Q2=4;function k0({store:e,listbox:t,selection:n,show:r,hide:o,choose:a,setValue:s,prepare:i,searchElement:l,popupKeyDown:c}){let u=!1;function f(g){let S=e.get();if(S.multiple||S.readOnly||zt(S))return!1;let I=t.search(g.key,n.keys()[0]??null);if(!I)return g.key!==" ";let A=t.find(I.key)??I;return t.remember(A.key,A.label,A.value),s(A.value,{reason:"list-navigation",event:g}),!0}function d(g,S){let{open:I,virtualFocus:A,searchable:B,focusInList:$}=e.get();if(I){A&&!B&&!$&&w(g,S);return}if(g.key===" "&&t.typing()&&(g.preventDefault(),f(g)))return;let T=J2(g.key);if(T){g.preventDefault(),r({event:g,by:"keyboard",focus:T});return}if(!(S?.tagName==="BUTTON")&&(g.key==="Enter"||g.key===" ")){g.preventDefault(),r({event:g,by:"keyboard"});return}Lc(g)&&g.key!==" "&&(i(),f(g)&&g.preventDefault())}function p(g){if(g.target===l())return k(g);w(g)}function w(g,S){let{highlighted:I}=e.get();if(g.altKey&&g.key==="ArrowDown")return;if(g.altKey&&g.key==="ArrowUp")return b(g);let A=S0(g,{field:!1});if(A!==void 0)return E(g,A);switch(g.key){case"Tab":return S?o({reason:"focus-out",event:g,focus:!1}):c(g);case"Escape":return c(g);case"Enter":case" ":return m(g,I)}Lc(g)&&x(g,I)}function k(g){if(eo(g))return;let{highlighted:S}=e.get();if(g.altKey&&g.key==="ArrowUp")return b(g);let I=S0(g,{field:!0});if(I!==void 0)return E(g,I);switch(g.key){case"Tab":case"Escape":return c(g);case"Enter":return g.preventDefault(),S===null?void 0:t.element(S)?.matches("a[href]")?t.element(S)?.click():a(S,g)}}function E(g,S){g.preventDefault(),t.move(S,g)}function b(g){let{highlighted:S,multiple:I}=e.get();g.preventDefault(),S!==null&&!I?a(S,g):o({reason:"item-press",event:g})}function m(g,S){if(g.key===" "&&t.typing()){if(x(g,S))return;t.resetTyping()}if(g.preventDefault(),S===null)return;let I=t.element(S);if(I?.matches("a[href]"))return I.click();a(S,g)}function x(g,S){let I=t.search(g.key,S);return I?(g.preventDefault(),t.highlight(I.key,{event:g}),!0):!1}function C(g,S){u=!0;let I=!e.get().open;I?r({event:S,by:"pointer"}):o({reason:"trigger-press",event:S});let A={x:S.clientX,y:S.clientY,time:performance.now()},B=nt(window,"pointerup",$=>{B();let T=$.composedPath()[0];if(nr(g,T)||(u=!1),!I)return;let O=performance.now()-A.time>=Z2,G=Math.hypot($.clientX-A.x,$.clientY-A.y)>Q2;if(!O&&!G||nr(g,T))return;let K=mm(T,'[role="option"]'),_=K&&t.entries().find(V=>t.element(V.key)===K);_&&a(_.key,$)})}return{onTriggerKeyDown:d,onContentKeyDown:p,pointerPress:C,consumePressClick(){let g=u;return u=!1,g}}}function S0(e,{field:t}){return e.key==="PageUp"||!t&&e.key==="Home"?"first":e.key==="PageDown"||!t&&e.key==="End"?"last":Pm(e,{apple:Cc()})}function J2(e){if(e==="ArrowDown"||e==="ArrowUp")return"selected";if(e==="Home")return"first";if(e==="End")return"last"}var Ja=e=>(e.searchable||e.virtualFocus)&&!e.focusInList;function M0(e){let t=()=>e.multiple?[]:null;return{open:e.defaultOpen??!1,mounted:e.open??e.defaultOpen??!1,payload:void 0,titled:!1,described:!1,modal:!1,value:e.value!==void 0?e.value:e.defaultValue??t(),initial:e.defaultValue??t(),highlighted:null,trigger:null,prepared:!1,listed:!1,labeled:null,multiple:!!e.multiple,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,autoComplete:e.autoComplete,formDisabled:!1,placeholder:e.placeholder,items:e.items,labels:0,icons:0,pageLocale:null,query:e.query??e.defaultQuery??"",searchable:!1,focusInList:!1,virtualFocus:!!e.virtualFocus,status:e.status??"idle",mounts:0,settled:!1,presentation:"popover",groupLabels:[],listing:Zg}}function E0(e){return{multiple:!!e.multiple,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,virtualFocus:!!e.virtualFocus,name:e.name,form:e.form,autoComplete:e.autoComplete,placeholder:e.placeholder,items:e.items,status:e.status??"idle",...e.defaultValue===void 0?{}:{initial:e.defaultValue},...e.open===void 0?{}:{open:e.open},...e.value===void 0?{}:{value:e.value},...e.query===void 0?{}:{query:e.query}}}function eS(e){let{id:t,store:n,options:r,element:o}=e;Xc(e,["highlighted","prepared"],W=>W?void 0:{highlighted:null,prepared:!0});let a=oo(e),s="selected",i,l="imperative",c=!1,u=W=>Oc(W,r().itemToValue),f=()=>o("trigger"),d=W=>f()?.focus(W),p=()=>I.element()??o("content"),w=()=>o("input"),k=()=>Ja(n.get()),E=()=>{let{searchable:W,mounted:j,query:Q}=n.get();return W&&j?Q:""},b=g0({count:()=>m.count(),status:()=>n.get().status,onLoadMore:()=>r().onLoadMore}),m=Rm({store:n,focus:()=>k()?"virtual":"real",items:()=>n.get().items,emptyItems:()=>r().emptyItems,showEmpty:()=>n.get().searchable&&n.get().mounted&&!n.get().query.trim(),toKey:u,filter:()=>n.get().searchable?r().filter??"contains":void 0,rank:()=>typeof r().filter=="function",query:E,loop:()=>r().loop??!0,skipDisabled:!0,active:()=>n.get().open,onHighlight:(W,j,Q)=>r().onHighlight?.(W===null||Tu(W)?null:m.valueOf(W)??null,{index:j,event:Q}),onLastReached:b.reached,container:()=>o("list")??p(),scrollRoot:p,onRegister(){c||(c=!0,er(()=>{c=!1,n.set({mounts:n.get().mounts+1})}))}}),x=gh({store:n,options:r,listbox:m,toKey:u,onDestroy:e.onDestroy});Qg(n,m,{entry:(W,j)=>x.isSelected(W,j)?"s":"",inputs:()=>[n.get().value]});let C={},g=xh(e,{preset:jg,rules:()=>({dismiss(W,{event:j,focus:Q}){if(W==="focus-out")return f()?.focus({preventScroll:!0}),$({reason:W,event:j,focus:!1});$({reason:W,event:j,focus:Q})},onOpenChange(W){W||(i=void 0,m.resetTyping(),n.set({highlighted:null}))},onOpenChangeComplete(W,j){j&&(n.set({focusInList:!1}),n.get().query&&G("",j.reason))},onShow(){n.get().presentation==="sheet"&&queueMicrotask(T);let W=o("content");if(W)return um(W,cm(l),()=>n.get().virtualFocus?[f()]:[])},open(W,j){let{event:Q,by:se}=W;if(zt(n.get()))return;s=W.focus??"selected";let M=m0(Q);n.set({focusInList:M}),l=M?"keyboard":se??fh(Q),j(l)}})}),{control:S,popup:I}=g.internal,A=g.internal.presentation,{show:B,hide:$}=S;function T(){let W=m.entries().find(Q=>x.isSelected(Q.key,Q.value)),j=W&&m.element(W.key);j&&wi(j,p())}function O(){let W=m.entries().filter(se=>!se.pinned&&!m.disabled(se)),j=W.find(se=>x.isSelected(se.key,se.value)),Q=s==="last"?W.at(-1):s==="first"?W[0]:j??W[0];return s="selected",Q&&m.highlight(Q.key,{focus:!1}),k()?w()??(n.get().virtualFocus?f():void 0)??p():Q?m.element(Q.key)??p():p()}function G(W,j,Q){if(!a("query",W,{reason:j,event:Q}))return!1;if(!n.get().open)return!0;let se=m.firstEnabled()??null;return n.get().highlighted!==se&&m.highlight(se,{focus:!1,event:Q}),!0}let K=()=>{let W=o("root");return ur(W)?W:o("form-input")};function _(W,{reason:j="imperative",event:Q}={}){let se=n.get();if(j!=="reset"&&(zt(se)||se.readOnly))return!1;x.stopRestoring();let M=a("value",W,{reason:j,event:Q});return M&&j!=="reset"&&j!=="restore"&&Fa(K()),M}function V(W,j){let Q=n.get();if(Tu(W)){!zt(Q)&&!Q.readOnly&&C.choose?.(W,j);return}let se=m.find(W);if(!(!se||m.disabled(se)||zt(Q)||Q.readOnly)){if(m.remember(W,se.label,se.value),Q.multiple){_(x.toggled(W,se.value),{reason:"item-press",event:j});return}_(se.value,{reason:"item-press",event:j}),$({reason:"item-press",event:j})}}function P(){n.get().prepared||n.set({prepared:!0})}let X=k0({store:n,listbox:m,selection:x,show:B,hide:$,choose:V,setValue:_,prepare:P,searchElement:w,popupKeyDown:W=>I.keydown(W)});h0({store:n,query:E,count:()=>m.count(),loading:()=>n.get().status==="loading",shown:()=>n.get().open&&n.get().searchable,silent:()=>ia(e,"status").length>0,announcement:()=>r().announcement});function H(W){let j=f();if(!j||I.opener()==="touch")return null;let Q=m.entries().find(ne=>x.isSelected(ne.key,ne.value)),se=Q&&m.element(Q.key);if(!se)return null;let M=j.getBoundingClientRect(),h=W.getBoundingClientRect(),R=se.getBoundingClientRect();i??=R.top-h.top+R.height/2;let L=M.top+M.height/2-i,Y=W.ownerDocument.documentElement;return L<8||L+h.height>Y.clientHeight-8?null:{getBoundingClientRect:()=>({x:M.x,y:L,width:M.width,height:0})}}let de=n.get().value;return n.subscribe(()=>{let{value:W,items:j,prepared:Q}=n.get();W!==de&&(de=W,!(Q||j||r().itemToLabel)&&x.needsItems(!1)&&n.set({prepared:!0}))}),{id:t,...g,getValue:()=>n.get().value,setValue:(W,{reason:j,event:Q}={})=>_(W,{reason:j,event:Q}),clear:({reason:W,event:j}={})=>_(x.empty(),{reason:W,event:j}),getQuery:()=>n.get().query,setQuery:(W,{reason:j="imperative",event:Q}={})=>G(W,j,Q),focus:()=>d(),internal:{focusTrigger:d,options:r,listbox:m,selection:x,hooks:C,store:n,get icons(){return C.icons},changeValue:_,popup:I,presentation:A,show:B,hide:$,choose:V,hasValueIcon:()=>e.props("value-icon")!==void 0,prepare:P,initialFocus:O,loadMore:b,searchElement:w,filterQuery:E,matchQuery:E,matchMode:()=>f0(r().filter??"contains"),typed:W=>G(W.target.value,"input-change",W),hover(W,j){let{open:Q,highlighted:se}=n.get();if(j.pointerType==="touch"||!Q||m.isItemDisabled(W))return;let M=m.element(W),h=k()||M?.ownerDocument.activeElement===M;(se!==W||!h)&&m.highlight(W,{event:j})},isEmpty:W=>(!!W.items||W.settled)&&m.count()===0,itemCount:()=>m.count(),activeDescendant(W){let{highlighted:j}=W;if(!(!W.open||W.focusInList||j===null)&&m.element(j)?.isConnected)return b0(t,j)},alignedAnchor:H,triggerElement:f,controlElement:f,formElement:K,onContentKeyDown:X.onContentKeyDown,onTriggerKeyDown:X.onTriggerKeyDown,pointerPress:X.pointerPress,consumePressClick:X.consumePressClick,keyOf:u,isSelected:x.isSelected,labels:x.labels,queueLabels:x.queueLabels,learnLabels:x.learn,serialized:x.keys,arrowElement:()=>o("arrow"),itemProps:W=>e.props("item",W),contentProps:W=>g.internal.contentProps(W),adoptValue:W=>n.set({value:W}),reset(){zs(r().value,r().defaultValue)||_(n.get().initial,{reason:"reset"})},setFormDisabled(W){n.set({formDisabled:W})},autofill(W){let j=W.toLowerCase(),Q=m.entries().find(se=>se.key.toLowerCase()===j||se.label.toLowerCase()===j);Q&&!n.get().multiple&&_(Q.value,{reason:"item-press"})},restore(W){x.restore(W,j=>a("value",j,{reason:"restore"}))}}}}var T0=eS;var Lu=e=>Va(e.value).length>0;function C0(e,t){return{open:e.open,disabled:zt(e)||!!t.disabled,readOnly:e.readOnly,required:e.required,placeholder:!Lu(e)}}function R0(e,t,n,r){return{highlighted:e.highlighted===t,selected:r.internal.selection.isSelected(t,n.value),disabled:!!n.disabled}}function A0(e,{api:t}){return{open:e.open,presentation:e.presentation,multiple:e.multiple,items:t.internal.listbox.visibleData()?.list??Jg,status:e.status}}function L0(e,t,n){if(e.labeled)return{"aria-labelledby":`${t}-label`};let r=e.open&&e.labeled===!1?n.internal.triggerElement():void 0,o=r&&qh(r)||void 0;return{"aria-labelledby":o?void 0:`${t}-trigger`,"aria-label":o}}var tS={open:[],mounted:[],value:[],initial:[],trigger:[],prepared:[],listed:[],labeled:[],multiple:[],disabled:[],readOnly:[],required:[],name:[],form:[],autoComplete:[],formDisabled:[],placeholder:[],items:[],labels:[],icons:[],pageLocale:[],query:[],searchable:[],focusInList:[],virtualFocus:[],status:[],mounts:[],settled:[],presentation:[],groupLabels:[],payload:[],titled:[],described:[],modal:[]},nS=e=>e.searchable&&!e.focusInList,P0=e=>({root:e(s0({focusOnSelfClick:!0})),label:e({attrs:(t,{id:n})=>({id:`${n}-label`,...Ki(t)}),press:({api:t})=>t.focus(),bind:(t,{store:n})=>Zc(n,"labeled")}),trigger:e({role:"combobox",focus:"native",keys:t=>t.virtualFocus?[...qi,"Home","End","Enter"," ","Tab","typeahead"]:["ArrowDown","ArrowUp","Home","End","Enter"," ","typeahead"],props:{disabled:"boolean",named:{kind:"boolean",from:"field"}},state:(t,{props:n})=>C0(t,n),attrs:(t,{id:n,props:r})=>{let{disabled:o,placeholder:a}=C0(t,r);return{id:`${n}-trigger`,type:"button","aria-haspopup":"listbox","aria-expanded":String(t.open),"aria-controls":t.mounted?`${n}-${t.listed?"list":"content"}`:void 0,"aria-labelledby":t.labeled||t.labeled===null&&!r.named?`${n}-label`:void 0,"aria-readonly":t.readOnly?"true":void 0,"aria-required":t.required?"true":void 0,disabled:o?"":void 0,"data-placeholder":a?"":void 0,...Po(t.open),...Ki(t),"data-disabled":o?"":void 0}},direct:Au(["aria-labelledby"]),live:Yi((t,{api:n})=>({"aria-activedescendant":t.virtualFocus&&!t.searchable?n.internal.activeDescendant(t):void 0})),on:{keydown:(t,{api:n,el:r})=>n.internal.onTriggerKeyDown(t,r),pointerdown(t,{api:n,el:r,props:o,store:a}){t.button!==0||t.pointerType==="touch"||o.disabled||zt(a.get())||n.internal.pointerPress(r,t)},pointerenter:(t,{api:n})=>n.internal.prepare(),focusin:(t,{api:n})=>n.internal.prepare()},press({api:t,props:n,store:r},o){n.disabled||t.internal.consumePressClick()||(r.get().open?t.internal.hide({reason:"trigger-press",event:o}):t.internal.show({event:o,reason:"trigger-press"}))},bind(t,{api:n,id:r,store:o}){vh(o,"labeled"),hi(t,a=>o.set({pageLocale:a})),!o.get().items&&!n.internal.options().itemToLabel&&queueMicrotask(()=>n.internal.selection.needsItems(n.internal.hasValueIcon())&&n.internal.prepare()),xt&&Eu(t,"The trigger has no accessible name. Add a SelectLabel, a Field label or an aria-label.",{component:"select",id:r},()=>!!o.get().labeled)}}),value:e({props:{placeholder:"string",maxLabels:"number",getMoreLabel:"value",text:"boolean"},state:(t,{api:n,props:r})=>{let o=n.internal.selection.labels();return{value:t.value,label:Kc(o,r,Ha(t)),labels:o,placeholder:o.length===0}},attrs:(t,{id:n})=>({id:`${n}-value`,"data-placeholder":Lu(t)?void 0:""}),bind(t,{api:n,store:r,props:o}){if(!o.text)return;let a=()=>{let s=n.internal.selection.labels(),i=s.length?Kc(s,o,Ha(r.get())):o.placeholder??r.get().placeholder??"";t.textContent!==i&&(t.textContent=i)};return a(),r.subscribe(a)}}),content:e({props:{side:"string",align:"string",sideOffset:"number",alignOffset:"number",collisionPadding:"number",arrowPadding:"number",container:"value",anchor:"string",alignItemWithTrigger:"boolean",keepMounted:"boolean"},connect:aa,state:A0,present:(t,{props:n})=>t.mounted||!!n.keepMounted||t.prepared,role:t=>t.listed?void 0:"listbox",roles:["listbox"],keys:t=>nS(t)?[...qi,"Enter","Tab"]:[...qi,"Home","End","Enter"," ","Tab","typeahead"],attrs:(t,{id:n,api:r})=>({...ph(t,n),"aria-multiselectable":!t.listed&&t.multiple?"true":void 0,...t.listed?void 0:L0(t,n,r),"aria-busy":!t.listed&&t.status==="loading"?"true":void 0,"data-presentation":t.presentation}),on:{keydown(t,{api:n,el:r}){Ym(r,t)&&n.internal.onContentKeyDown(t)}},bind(t,n){let{internal:r}=n.api;return v0(t,n.key,n.store,r,{part:n,anchor:r.triggerElement,aligned:()=>!!r.contentProps(n.key).alignItemWithTrigger&&r.alignedAnchor(t)})}}),viewport:e({present:t=>t.presentation==="sheet"}),list:e({role:"listbox",keys:{none:"The content around it handles them."},state:A0,attrs:(t,{id:n,api:r})=>({id:`${n}-list`,"aria-multiselectable":t.multiple?"true":void 0,...L0(t,n,r),"aria-busy":t.status==="loading"?"true":void 0}),bind:(t,{store:n})=>Zc(n,"listed")}),input:e({role:"combobox",focus:"native",keys:{none:"The content around it handles them as they bubble from the field."},state:t=>({open:t.open,disabled:zt(t)}),attrs:(t,{id:n})=>({id:`${n}-input`,type:"text",value:t.query,autocomplete:"off",autocapitalize:"none",spellcheck:"false","aria-autocomplete":"list","aria-expanded":String(t.open),"aria-controls":`${n}-list`,disabled:zt(t)?"":void 0}),live:Yi((t,{api:n})=>({"aria-activedescendant":n.internal.activeDescendant(t)})),on:{input:(t,{api:n})=>n.internal.typed(t)},bind(t,{api:n,id:r,store:o}){o.set({searchable:!0});let a=t,s=()=>{a.value!==o.get().query&&(a.value=o.get().query)};s(),xt&&Eu(t,"The search field has no accessible name. Add an aria-label.",{component:"select",id:r});let i=o.subscribe(s);return()=>{i(),queueMicrotask(()=>!n.internal.searchElement()&&o.set({searchable:!1}))}}}),item:e({role:"option",focus:t=>Ja(t)?"active-descendant":"roving",props:{label:"string",disabled:"boolean",index:"number",value:"key",group:{kind:"string",from:"group.id"}},selects:za({highlighted:({key:t})=>[t],listing:({key:t})=>[t],...tS}),state:(t,{key:n,props:r,api:o})=>R0(t,n,r,o),attrs:(t,{id:n,key:r,props:o,api:a})=>{let{selected:s,disabled:i}=R0(t,r,o,a);return{id:`${n}-option-${Fo(r)}`,tabindex:"-1","aria-selected":String(s),"aria-disabled":i?"true":void 0,...e0(o.index,a.internal.listbox),hidden:a.internal.listbox.matches(r,o)?void 0:"","data-selected":s?"":void 0,"data-disabled":i?"":void 0}},direct:Au(["hidden"]),live:Yi((t,{key:n})=>({"data-highlighted":t.highlighted===n?"":void 0})),on:{pointermove:(t,{api:n,key:r})=>n.internal.hover(r,t),pointerdown:(t,n)=>Ja(n.store.get())&&Cu(t,n),mousedown:(t,n)=>Ja(n.store.get())&&Cu(t,n)},press:({api:t,key:n},r)=>t.internal.choose(n,r),bind(t,n){return t0(t,n)}}),"item-text":e(p0()),"item-indicator":e(c0()),group:e(n0()),"group-label":e(u0()),separator:e(r0()),empty:e(o0()),status:e(a0()),clear:e({props:{keepMounted:"boolean"},present:(t,{props:n})=>!!n.keepMounted||Lu(t)&&!Xi(t),state:t=>({disabled:Xi(t)}),attrs:t=>({type:"button",disabled:zt(t)?"":void 0,"data-disabled":Xi(t)?"":void 0}),press({api:t}){t.internal.focusTrigger({preventScroll:!0}),t.clear({reason:"clear-press"})}}),arrow:e(d0()),"form-input":e(i0("form-input")),"value-input":e(l0())});var Fu={disabled:!1,required:!1,focused:!1,invalid:!1,valid:!1,message:""},Ou=e=>({"data-slot":`field-${e}`});var rS=1e3,F0=new WeakSet,Pu=e=>e instanceof HTMLLabelElement?!!e.control||e.htmlFor!=="":!1,oS=e=>{let t=(e.textContent??"").replace(/\s+/g," ").trim();return t.length>40?`${t.slice(0,40)}\u2026`:t};function aS(e,t){let n=new MutationObserver(()=>{Pu(e)&&o()});n.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["for"]});let r,o=()=>{n.disconnect(),clearTimeout(r)},a=0,s=()=>{r=setTimeout(()=>{if(Pu(e))return o();if(!e.isConnected)return++a<10?s():o();o(),`${oS(e)}${t}`},rS)};s()}function ji(e,t,n="Put the control inside it, or point its `for` at the control."){if(!(!xt||!e||F0.has(e)||typeof MutationObserver>"u")){if(F0.add(e),t==="control")return void 0;t==="label"&&!Pu(e)&&aS(e,n)}}function Vn(e,t,n){return Math.min(Math.max(e,t),n)}function Zi(e){if(!Number.isFinite(e)||Number.isInteger(e))return 0;let[t,n]=String(e).toLowerCase().split("e"),r=(t.split(".")[1]??"").length;return Math.max(0,r-Number(n??0))}function Qi(e,t){return Number(e.toFixed(Math.min(t,100)))}function Du(e,t){return Number((e/t).toPrecision(15))}function Ji(e){return Number.isFinite(e.min)?e.min:0}function el(e){return Math.max(Zi(e.step),Zi(Ji(e)))}function tl(e){if(!Number.isFinite(e.max)||!(e.step>0))return e.max;let t=Ji(e),n=Math.floor(Du(e.max-t,e.step));return Qi(t+n*e.step,el(e))}function sS(e,t,n=Math.round){if(!(t.step>0))return e;let r=Ji(t);return Qi(r+n(Du(e-r,t.step))*t.step,el(t))}function Iu(e,t){return t.step>0?Qi(Vn(sS(e,t),t.min,tl(t)),el(t)):Vn(e,t.min,t.max)}function O0(e,t,n){if(!(n.step>0))return Vn(e+t,n.min,n.max);let r=Ji(n),o=Du(e-r,n.step),s=Number.isInteger(o)?o:t>0?Math.floor(o):Math.ceil(o),i=r+(s+t)*n.step;return Qi(Vn(i,n.min,tl(n)),el(n))}function D0(e,t,n){return t.size==="large"?Iu(Vn(e+t.direction*(n.largeStep??n.step*10),n.min,n.max),n):t.size==="small"&&n.smallStep?O0(e,t.direction,{...n,step:n.smallStep}):O0(e,t.direction,n)}var I0=new Map;function B0(e,t={}){let n=`${e??""}|${JSON.stringify(t)}`,r=I0.get(n);return r||(r=new Intl.NumberFormat(e,t),I0.set(n,r)),r}var N0=new WeakMap;function iS(e){let t=B0(void 0,e),n=N0.get(t);return n===void 0&&(n=t.resolvedOptions().maximumFractionDigits??0,N0.set(t,n)),n}function $0(e,t){let n={...e};if(n.maximumFractionDigits===void 0&&n.maximumSignificantDigits===void 0){let r=Zi(t)+(n.style==="percent"?-2:0);n.maximumFractionDigits=Math.max(n.minimumFractionDigits??0,r,iS(e))}return n}function z0(e,t,n){if(e===null||!Number.isFinite(e))return"";if(typeof n=="function")return n(e);let r=B0(t,n),o=r.format(e);if(e<0&&!r.formatToParts(e).some(a=>a.type==="integer")){let a=r.formatToParts(-3),s=a.findIndex(i=>i.type==="minusSign");return`${a.slice(0,s+1).map(i=>i.value).join("")}${o}`}return o}function nl(e){let t=e.split("/").map(n=>n.trim()===""?NaN:Number(n));return t.every(Number.isFinite)?t:null}var It=Or(require("react"),1);var rl=Or(require("react"),1);function cS(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function es(...e){let t={};for(let n of e)for(let r in n){let o=n[r];if(o===void 0)continue;let a=t[r];a===void 0?t[r]=o:r==="className"&&a?t.className=`${a} ${o}`:r==="style"&&a?t.style=uS(a,o):r==="ref"&&a?t.ref=ol(a,o):/^on[A-Z]/.test(r)&&typeof a=="function"&&typeof o=="function"?t[r]=(...s)=>{o(...s),cS(s[0])||a(...s)}:t[r]=o}return t}function uS(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,o)=>typeof r=="function"?r(o):r;return r=>({...n(e,r),...n(t,r)})}var G0=new WeakMap;function Nu(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function ol(e,t){if(!e||!t)return e??t;let n=G0.get(e);n||G0.set(e,n=new WeakMap);let r=n.get(t);return r||(r=o=>{let a=[Nu(e,o),Nu(t,o)];return()=>a.forEach((s,i)=>typeof s=="function"?s():Nu(i?t:e,null))},n.set(t,r)),r}function ts(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function rr(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let o=ts(n);return o?rl.cloneElement(o,es(t,o.props)):rl.createElement(e,t)}var ll=require("react/jsx-runtime"),V0=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),q0={class:"className",for:"htmlFor",checked:"defaultChecked",...V0("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},dS=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),al=new Map;function fS(e){let t=al.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let o=n.slice(0,r).trim();t[o.startsWith("--")?o:o.replace(/-(\w)/g,(a,s)=>s.toUpperCase())]=n.slice(r+1).trim()}return al.size>=500&&al.clear(),al.set(e,t),t}var X0=Object.assign(V0("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),K0={by:"framework",attaches:Object.keys(X0)};function pS(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[q0[n]??n]=dS.has(n)?!0:n==="style"?fS(r):r)}return t}function fr(e,t){let n=`ui-sdk-${It.useId()}`,r=(w={})=>rc(()=>e({...t,...w,controller:void 0,id:n})),[o,a]=It.useState(()=>r());It.useLayoutEffect(()=>Oa(o),[o]);let s={...t,id:n},i=gS(t),l=o.get(),c=Wu(i,()=>o.preview(s)),u=c&&{options:s,outers:i,base:l,state:c,handed:!1,pending:new Set};It.useLayoutEffect(()=>{mS(o,s,u,i)});let f=It.useRef({mounted:0,destroyed:!1});It.useEffect(()=>{let w=f.current;return w.mounted++,ns.delete(o),W0?.unregister(w),w.destroyed&&(w.destroyed=!1,a(r(vS(e,o,t)))),()=>{w.mounted--,queueMicrotask(()=>{if(w.mounted||w.destroyed)return;Na(o);let k=()=>{w.destroyed=!0,o.destroy()};Hu.has(o)?Uu(o)?bS(o,k):k():W0?.register(w,o,w)})}},[o]),It.useEffect(()=>ac());let d=It.useMemo(()=>({primitive:e,instance:o,get state(){return _u(this)},get api(){return o.api}}),[o]);if(!u)return d;let p=os(d,{});return rs.set(p,u),p}var rs=new WeakMap,il;function mS(e,t,n,r){n&&(n.handed=!0);let o=il;il=n;try{Wu(r,()=>e.setOptions(t))}finally{il=o}}var hS=new WeakMap;function gS(e){let t;for(let n in e){let r=hS.get(e[n]);r&&(t??=[]).push(r)}return t}function Wu(e,t){if(!e)return t();let n=t;for(let r of e){let o=n;n=()=>co(r,o)}return n()}function os(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>_u(n),enumerable:!0}}),r=rs.get(e);return r&&rs.set(n,r),n}function Y0(e,t,n){let r=e.instance.part(t,n);return co(e,o=>ta(r,r.props,o))}function fa(e,t,n,r={}){let o=e.instance.part(t,n);return co(e,a=>j0(o,o.props,r,a))}function _u(e){let{instance:t}=e,n=t.get(),r=rs.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=Wu(r.outers,()=>t.preview(r.options))),r.state??n)}function co(e,t,n){let r=_u(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var Hu=new WeakMap,Uu=e=>!!Hu.get(e)?.isConnected,W0=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),ns=new Map,Bu;function bS(e,t){ns.set(e,t),Bu??=setInterval(()=>{for(let[n,r]of ns)Uu(n)||(ns.delete(n),r());ns.size||(clearInterval(Bu),Bu=void 0)},1e3)}function vS(e,t,n){let r=ii(e).options,o=t.get(),a={};for(let s in o){let i=`default${s[0].toUpperCase()}${s.slice(1)}`;i in r&&n[s]===void 0&&(a[i]=o[s])}return a}var _0=new WeakMap;function wS(e){let t=_0.get(e);if(t)return t;let n=si(e,K0),r=!1;return t=o=>{if(r=!o,o)return n(o);queueMicrotask(()=>{r&&n(null)})},_0.set(e,t),t}function j0(e,t,n,r){yc(e,n.id);let o={};for(let[s,i]of Object.entries(ai(e))){let l=X0[s];l&&(o[l]=c=>{i(c.nativeEvent),c.nativeEvent.defaultPrevented&&!c.isDefaultPrevented()&&c.preventDefault()})}let a=hc(no(e,t,r),s=>n[q0[s]??s]!=null);return es(o,n,pS(a),{id:n.id,ref:wS(e)})}function yS(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(o=>e[o]===t[o]||n.includes(o))}var $u=new WeakMap;function xS(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!an(e[n],t[n]))return!0;return!1}function SS(e,t,n,r){let{instance:o}=e,[,a]=It.useReducer(p=>p+1,0),s=o.part(t,n,!0),i=co(e,p=>({handle:e,around:r,props:n,snapshot:oi(s,n,p),read:new Set,attrs:no(s,n,p),present:ta(s,n,p),version:Ro(o)}),r),l=new Proxy(i.snapshot,{get(p,w){return typeof w=="string"&&i.read.add(w),p[w]}}),c=It.useRef(i),u=rs.get(e);u&&!u.handed&&u.pending.add(c);let f=It.useCallback((p,w=!1)=>{let k=c.current;co(k.handle,b=>{if(k.read.size){let x=oi(s,k.props,b);for(let C of k.read)if(!dc(x[C],k.snapshot[C]))return k.snapshot=x,!0}let m=ta(s,k.props,b);return m!==k.present?!0:Ro(o)===k.version&&!w?!1:(k.version=Ro(o),m&&!yS(no(s,k.props,b),k.attrs,p?void 0:gc(s)))},k.around)&&a()},[o,s]);It.useLayoutEffect(()=>{let p=s.props!==n&&xS(s.props,n);vc(s,n),u?.pending.delete(c),s.el&&!Uu(o)&&Hu.set(o,s.el),c.current=i,f(!0),p&&$u.get(o)?.forEach(w=>w())});let d=bc(s,n);return It.useLayoutEffect(()=>{let p=()=>f(!0,!0),w=$u.get(o);w||$u.set(o,w=new Set),w.add(p);let k=ro(s,()=>{il?.pending.has(c)||f(!1)},c.current.props);return()=>{w.delete(p),k()}},[s,d,f]),l}var zu=e=>typeof e=="object"?e.kind:e,H0=(e,t)=>{if(typeof e!="object")return;let[n,r=t]=e.from.split(".");return{slot:n,prop:r}},sl=e=>e.replace(/(^|-)(\w)/g,(t,n,r)=>r.toUpperCase());function Gu(e,t){let n={},r={};for(let o in e)(o in t?n:r)[o]=e[o];return[n,r]}var U0=new WeakMap;function cl(e){let t=U0.get(e);return t||U0.set(e,t={context:It.createContext(null),provides:new Set,keyed:new Set}),t}function as({handle:e,children:t}){let{context:n}=cl(e.primitive),r=It.useMemo(()=>({handle:e,around:{}}),[e]);return(0,ll.jsx)(n.Provider,{value:r,children:t})}function ss(e){return It.useContext(cl(e).context)?.handle}function Z0(e){let t=ss(e);if(!t)throw new Error(`The ${e.name} parts must be used inside their root.`);return t}function pn(e,t,n,r={},o="div"){let a=typeof e=="function"?e:e.primitive,{context:s,provides:i,keyed:l}=cl(a),c=It.useContext(s),u=typeof e=="function"?c?.handle:e;if(!u)throw new Error(`The ${a.name} ${t} part must be used inside its root.`);let{render:f,...d}=r,p=It.useMemo(()=>({handle:u,around:{}}),[u]),w=c?.handle===u?c:p,k=l.has(t)?{...n,value:n.id}:n,E=i.has(t)?{handle:u,around:{...w.around,[t]:k},shown:{...w.shown,[t]:n}}:w,b=SS(u,t,n,E.shown),m=u.instance.part(t,n,!0);It.useLayoutEffect(()=>()=>si(m,K0)(null),[m]);let x=co(u,g=>{if(!ta(m,n,g))return;let S=ts(f),I=It.isValidElement(S)?S.props.id:void 0,A=I===void 0?d:{...d,id:I};return j0(m,n,A,g)},E.shown),C=x?rr(o,x,f,b):null;return E===c?C:(0,ll.jsx)(s.Provider,{value:E,children:C})}function pa(e,t){let n=ii(e),{context:r,provides:o,keyed:a}=cl(e);for(let[c,u]of Object.entries(n.slots))for(let f in u){let d=H0(u[f],f);d&&o.add(d.slot),zu(u[f])==="key"&&a.add(c)}let s=sl(e.name??""),i={};function l(c){let[u,f]=Gu(c,n.options),d=fr(e,u);return t.root?pn(d,"root",...Gu(f,n.slots.root??{}),t.root):(0,ll.jsx)(as,{handle:d,children:c.children})}l.displayName=s,i.Root=l;for(let[c,u]of Object.entries(t)){if(c==="root")continue;let f=n.slots[c]??{},d=Object.keys(f).filter(k=>zu(f[k])==="id"),p=Object.keys(f).find(k=>zu(f[k])==="key"),w=k=>{let[E,b]=Gu(k,f);k.id!==void 0&&(b.id=k.id);for(let x of d){let C=It.useId();E[x]??=C}let m=It.useContext(r);p&&(E.id??=m?.handle.api?.internal.keyOf(E[p]));for(let x in f){let C=f[x],g=H0(C,x);if(!g||E[x]!==void 0)continue;let S=m?.around[g.slot];if(!S&&C.required)throw new Error(`<${w.displayName}> must be used inside <${s}${sl(g.slot)}>.`);E[x]=S?.[g.prop]}return pn(e,c,E,b,u)};w.displayName=s+sl(c),i[sl(c)]=w}return i}function Q0({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:o,onClick:a,render:s,...i}){let l=fr(fm,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:o}),c=u=>{l.api.internal.press(u.nativeEvent,f=>a?.(u,f)),u.nativeEvent.defaultPrevented&&!u.isDefaultPrevented()&&u.preventDefault()};return pn(l,"root",{},{...i,render:(u,f)=>rr("button",{...u,onClick:c},s,f)},"button")}var is=require("react");var Rr=require("react/jsx-runtime"),kS={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},MS={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function yr({children:e,material:t="clear",size:n="md",icon:r,iconPosition:o="end",tint:a,pull:s=!0,asChild:i=!1,tempo:l,className:c="",type:u="button",...f}){let d=i?`${is.Children.only(e).props.className??""} ${c}`:c,w=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(d)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${kS[n]} ${MS[t]}`,k=E=>(0,Rr.jsxs)(Rr.Fragment,{children:[(0,Rr.jsx)(Xr,{material:t,tint:a,pull:s}),r&&o==="start"&&(0,Rr.jsx)(Aa,{children:r}),(0,Rr.jsx)(Aa,{children:E}),r&&o==="end"&&(0,Rr.jsx)(Aa,{children:r})]});if(i){let E=is.Children.only(e);return(0,is.cloneElement)(E,{...f,"data-glass-host":"","data-glass-tempo":l,className:`${w} ${E.props.className??""} ${c}`},k(E.props.children))}return(0,Rr.jsx)(Q0,{"data-glass-host":"","data-glass-tempo":l,type:u,className:`${w} ${c}`,...f,children:k(e)})}var eb=require("react");var ls=require("react/jsx-runtime"),ES={bendMode:"radial",borderColor:"#000000",borderAlpha:0,borderWidth:.95,outlineColor:"#000000",outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0},TS="0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)",J0=.85,Bo={tintColor:"#282828",tint:.62,borderColor:"#ffffff",borderAlpha:.45,outlineColor:"#000000",outlineAlpha:.17},CS=3,RS={clear:"border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function tb({children:e,material:t="clear",tint:n,blur:r=CS,live:o=!1,optics:a,className:s="",style:i,...l}){let c=/(^|\s)!?rounded-/.test(s)?"":"rounded-[28px]",u={"--glass-card-tint":`${Math.min(1,Math.max(0,n??J0))*100}%`,"--glass-card-tint-dark":`${Math.min(1,Math.max(0,n??Bo.tint))*100}%`,"--glass-card-blur":`${Math.max(0,r)}px`},f=(0,eb.useMemo)(()=>({...ES,...a,dark:{tintColor:Bo.tintColor,tint:n??Bo.tint,borderColor:a?.borderColor??Bo.borderColor,borderAlpha:a?.borderAlpha??Bo.borderAlpha,outlineColor:a?.outlineColor??Bo.outlineColor,outlineAlpha:a?.outlineAlpha??Bo.outlineAlpha,...a?.dark}}),[a,n]);return(0,ls.jsxs)("div",{"data-glass-host":"",className:`${c} ${RS[t]} ${s}`,style:{...u,...i},...l,children:[(0,ls.jsx)(Xr,{material:t,tint:n??J0,blur:r,live:o,swell:!1,optics:f}),(0,ls.jsx)("span",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 rounded-[inherit]",style:{zIndex:-2,boxShadow:TS}}),e]})}var nb='[data-slot="slider"],[data-slot="color-picker"],[data-slot="date-input"],[data-slot="time-input"],input:not([type="hidden"]):not([aria-hidden="true"]),select,textarea,[data-slot="checkbox-group"],[role="checkbox"],[role="switch"],[role="radiogroup"],[role="radio"],[role="combobox"],[role="slider"],[role="spinbutton"],[role="textbox"],[role="listbox"],[data-slot="file-input-trigger"]',rb=e=>e.matches('[data-slot="slider"]')&&!e.querySelector('[data-slot="slider-thumb"][data-index="1"]'),AS=e=>e.matches(nb)&&!rb(e);function ob(e,t=()=>!0){if(AS(e))return e;for(let n of Array.from(e.querySelectorAll(nb)))if(t(n)&&!rb(n))return n}function ab(e,t){let n=e.getAttribute("role"),r=n==="checkbox"||n==="switch"||n==="radio"||e instanceof HTMLInputElement&&(e.type==="checkbox"||e.type==="radio"),o=e instanceof HTMLButtonElement&&!n;r||o||n==="radiogroup"?e.click():n==="group"?(e.querySelector("input:not([type='hidden'])")??e.querySelector('[tabindex="0"]'))?.focus():e.focus(),t?.preventDefault()}var Vu=["valueMissing","typeMismatch","patternMismatch","tooLong","tooShort","rangeUnderflow","rangeOverflow","stepMismatch","badInput","customError"],qu={valid:!0,flags:{},message:""};function LS(e){return e instanceof HTMLInputElement||e instanceof HTMLSelectElement||e instanceof HTMLTextAreaElement||!!ur(e)||PS(e)}function PS(e){return!!e.constructor.formAssociated&&"validity"in e}function cs(e){return Array.from(e.querySelectorAll("*")).filter(t=>LS(t)&&t.type!=="hidden"&&t.closest('[data-slot="field"]')===e)}function sb(e){let n=ur(e)??e;return{willValidate:n.willValidate,validity:n.validity,message:n.validationMessage}}var ib=e=>e.hasAttribute("required")||e.getAttribute("aria-required")==="true";function uo(e,t){let n=t.shown(),r=t.invalid();return{disabled:t.disabled(),required:e.required,focused:e.focused,invalid:n&&r,valid:e.external===void 0&&n&&!r}}function ma(e,t){let{disabled:n,required:r,focused:o,invalid:a,valid:s}=uo(e,t);return{"data-disabled":n?"":void 0,"data-required":r?"":void 0,"data-focused":o?"":void 0,"data-invalid":a?"":void 0,"data-valid":s?"":void 0}}function lb(e,t){return{...uo(e,t),message:e.validity.message}}function us(e,t,n){return typeof n.match=="boolean"?n.match:t.disabled()||!t.shown()||!t.invalid()?!1:typeof n.match=="string"?e.external===void 0&&!!e.validity.flags[n.match]:!0}function cb(e,t){return e.bound?e:{labels:[`${t.id}-label`],descriptions:[`${t.id}-description`],errors:us(e,t,{})?[`${t.id}-error`]:[]}}function Xu(e,t,n,r){let{invalid:o}=uo(e,t),{labels:a,descriptions:s,errors:i}=cb(e,t),l=[n.describedBy,...s,...i].filter(Boolean),c=n.id??r,u=e.namedByContent&&a.length?[...a,c]:a;return{id:c,"aria-labelledby":u.length?u.join(" "):void 0,"aria-describedby":l.length?l.join(" "):void 0,"aria-invalid":o?"true":void 0,disabled:e.disabled?"":void 0,...ma(e,t)}}function ub(e,t,n){let r,o=new Map,a=new Set,s,i=()=>{let p=r;if(!p||!e.contains(p)||t.internal.hasControlPart())return;let w=n.get(),k=(p.getAttribute("aria-describedby")??"").split(/\s+/).filter(A=>A&&!a.has(A)).join(" "),{id:E,...b}=Xu(w,t,{id:p.id,describedBy:k},Nr(t.id)),{descriptions:m,errors:x}=cb(w,t);a=new Set([...m,...x]);let C=new Map;for(let[A,B]of Object.entries(b)){if(B===void 0){o.has(A)&&p.removeAttribute(A);continue}let $=p.getAttribute(A);A==="aria-labelledby"&&$!==null&&$!==o.get(A)&&!To($)||(C.set(A,B),$!==B&&p.setAttribute(A,B))}o=C;let g=w.name,S=FS(p,e),I=S?.getAttribute("name");!S||I!=null&&(s?.el!==S||I!==s.name)||(g?S.setAttribute("name",g):I!=null&&S.removeAttribute("name"),s={el:S,name:g})},l=p=>{p.id||(p.id=Nr(t.id)),t.internal.adopt(p)},c=typeof MutationObserver>"u"?void 0:new MutationObserver(p=>{r&&p.some(w=>w.attributeName==="id")&&l(r),i()}),u=()=>{if(t.internal.hasControlPart())return;let p=t.control();p===r||p===void 0||(r=p,a=new Set,l(p),c?.disconnect(),c?.observe(p,{attributeFilter:["aria-describedby","id"]}),i())};queueMicrotask(u);let f=n.subscribe(()=>{u(),i()}),d=typeof MutationObserver>"u"?void 0:new MutationObserver(u);return d?.observe(e,{childList:!0,subtree:!0}),()=>{f(),d?.disconnect(),c?.disconnect()}}function FS(e,t){for(let n=e;n&&n!==t;n=n.parentElement)if(ur(n))return n;return e.matches("input, select, textarea")?e:void 0}function db(e,t,n){let r=[...e].find(o=>o.slot==="description")?.key;return!n||r===n?`${t}-description`:`${t}-description-${n}`}function ul(e,t){let n=e.id,r=t(n);if(typeof MutationObserver>"u")return()=>r();let o=new MutationObserver(()=>{e.id!==n&&(n=e.id,r(),r=t(n))});return o.observe(e,{attributeFilter:["id"]}),()=>{o.disconnect(),r()}}Un();var OS=e=>e===null?void 0:e===""||e==="true"?!0:e==="false"?!1:e,DS=e=>t=>t.closest('[data-slot="field"]')===e;function IS(e){let{id:t,store:n,element:r,parts:o}=e,a,s=()=>n.get().external??n.get().revealed,i=()=>n.get().disabled||n.get().formDisabled,l=()=>n.get().external??!n.get().validity.valid,c=()=>{let g=n.get();for(let S of o())if(!(S.slot!=="error"||!Wp(S)||S.el?.isConnected===!1)&&us(g,b,S.props))return!0;return!1},u,f=(g,S)=>{let I=u??[...o()].find(A=>A.slot==="error"&&A.props.id===void 0&&us(g,b,A.props))?.key;return!S||I===S?`${t}-error`:`${t}-error-${S}`},d=[],p=!0,w;function k(){p=!0,clearTimeout(w),w=setTimeout(()=>p=!1)}function E(g){d=g;let S=qu;for(let B of g){let{willValidate:$,validity:T,message:O}=sb(B);if(!$||T.valid)continue;let G={};for(let _ of Vu)T[_]&&(G[_]=!0);let K=qf(B);K&&G.customError&&(delete G.customError,G[K]=!0),S={valid:!1,flags:G,message:O};break}let I=g.some(ib);I!==n.get().required&&n.set({required:I});let A=n.get().validity;(A.valid!==S.valid||A.message!==S.message||Vu.some(B=>!!A.flags[B]!=!!S.flags[B]))&&n.set({validity:S})}let b={id:t,shown:s,disabled:i,invalid:l,control:()=>r("control")??(a?ob(a,DS(a)):void 0),activate(g){let S=b.control();S&&!i()&&ab(S,g)},internal:{errorId:f,descriptionId:g=>db(o(),t,g),bindRoot(g){return a=g,C(g)},register(g,S){let I=!0,A=!1;return er(()=>{I&&(A=!0,n.set({[g]:[...n.get()[g],S]}))}),()=>{I=!1,er(()=>{let B=n.get()[g],$=B.indexOf(S);A&&$!==-1&&n.set({[g]:B.filter((T,O)=>O!==$)})})}},holdError(g,S){return g.id!==`${t}-error`?()=>{}:(u=S,()=>queueMicrotask(()=>{u===S&&!g.isConnected&&(u=void 0)}))},message:()=>n.get().validity.message,hasControlPart:()=>!!r("control"),announce(g){if(typeof MutationObserver>"u")return()=>{};let S=()=>g.textContent?.replace(/\s+/g," ").trim()??"",I=p,A="",B=()=>{let O=S();!O||O===A||(A=O,!I&&Promise.resolve().then(()=>(qs(),ec)).then(({announce:G})=>g.isConnected&&G(O,{doc:g.ownerDocument}),()=>{}))},$=setTimeout(()=>{I&&(A=S()),I=!1,B()}),T=new MutationObserver(B);return T.observe(g,{childList:!0,characterData:!0,subtree:!0}),()=>{clearTimeout($),T.disconnect()}},adopt(g){let S=g instanceof HTMLButtonElement&&!g.hasAttribute("role");er(()=>n.set({controlId:g.id||null,labelable:Yf(g)&&!S,namedByContent:S}))}}},m=!1,x=()=>{m||(m=!0,queueMicrotask(()=>{m=!1,a&&E(cs(a))}))};function C(g){x(),k(),er(()=>n.set({bound:!0}));let S=()=>{let O=cs(g)[0];return ur(O)?.form??O?.form??g.closest("form")},I=[Qo(g,O=>n.set({formDisabled:O})),nt(g,"focusin",()=>n.set({focused:!0})),nt(g,"focusout",O=>{O.relatedTarget instanceof Node&&g.contains(O.relatedTarget)||n.set({focused:!1})})],A=O=>{O.target instanceof Node&&g.contains(O.target)&&x()};for(let O of["input","change"])g.ownerDocument.addEventListener(O,A),I.push(()=>g.ownerDocument.removeEventListener(O,A));let B=O=>{let G=O.target;if(k(),n.set({revealed:!0}),E(cs(g)),!c()){Hf(G,S())&&O.preventDefault();return}O.preventDefault(),_f(G,S())};g.addEventListener("invalid",B,!0),I.push(()=>g.removeEventListener("invalid",B,!0));let $=O=>{O.target===S()&&So(O,()=>{n.set({revealed:!1}),E(cs(g))})};g.ownerDocument.addEventListener("reset",$,!0),I.push(()=>g.ownerDocument.removeEventListener("reset",$,!0));let T=n.get().external;if(I.push(n.subscribe(()=>{let O=n.get().external;if(O===void 0==(T===void 0)){T=O;return}T=O,n.set({revealed:!1}),x()})),I.push(Vf(O=>{g.contains(O)&&x()})),typeof MutationObserver<"u"){let O=new MutationObserver(G=>{(d.some(_=>!g.contains(_))||G.some(_=>_.type==="attributes"))&&x()});O.observe(g,{subtree:!0,childList:!0,attributeFilter:["required","aria-required","disabled","pattern"]}),I.push(()=>O.disconnect())}return()=>{clearTimeout(w),I.forEach(O=>O())}}return b}var NS=IS,BS=wr({name:"field",options:{name:"string",disabled:"boolean",invalid:"boolean"},state:e=>({disabled:!!e.disabled,name:e.name,external:e.invalid,focused:!1,revealed:!1,formDisabled:!1,validity:qu,labels:[],descriptions:[],errors:[],bound:!1,controlId:null,labelable:!0,namedByContent:!1,required:!1}),sync:e=>({disabled:!!e.disabled,name:e.name,external:e.invalid}),api:e=>NS(e),slots:e=>({root:e({state:(t,{api:n})=>uo(t,n),attrs:(t,{api:n})=>ma(t,n),bind:(t,{api:n,store:r})=>{let o=[n.internal.bindRoot(t)];return n.internal.hasControlPart()||o.push(ub(t,n,r)),()=>o.forEach(a=>a())}}),label:e({props:{id:"string"},state:(t,{api:n})=>uo(t,n),attrs:(t,{id:n,props:r,api:o})=>({id:r.id??`${n}-label`,for:t.labelable?t.controlId??Nr(n):void 0,...ma(t,o)}),press({api:t,el:n},r){n instanceof HTMLLabelElement&&n.control||t.activate(r)},bind:(t,{api:n})=>ul(t,r=>n.internal.register("labels",r))}),description:e({props:{id:"string",value:{kind:"string",from:"field"}},state:(t,{api:n})=>uo(t,n),attrs:(t,{key:n,props:r,api:o})=>({id:r.id??o.internal.descriptionId(n),...ma(t,o)}),bind:(t,{api:n})=>ul(t,r=>n.internal.register("descriptions",r))}),error:e({props:{id:"id",match:OS,value:{kind:"string",from:"field"}},present:(t,{props:n,api:r})=>us(t,r,n),state:(t,{api:n})=>lb(t,n),attrs:(t,{id:n,key:r,props:o,api:a})=>({id:o.id??a.internal.errorId(t,r),...ma(t,a)}),bind:(t,{api:n,key:r})=>{let o=ul(t,i=>n.internal.register("errors",i)),a=n.internal.holdError(t,r),s=n.internal.announce(t);return()=>{o(),a(),s()}}}),control:e({props:{id:"string",describedBy:"string"},state:(t,{api:n})=>uo(t,n),attrs:(t,{id:n,props:r,api:o})=>Xu(t,o,r,Nr(n)),bind:(t,{api:n})=>(n.internal.adopt(t),()=>{})})}),agent:{shown:e=>!!e.errors.length}}),fb=BS;var Go=Or(require("react"),1);var Nn=Or(require("react"),1);var ds=Nn.createContext(null),$S=()=>()=>{},zS=()=>0;function $o(e){return GS(Nn.useContext(ds),e)}function GS(e,t){let n=e?()=>Ro(e.instance):zS;return Nn.useSyncExternalStore(e?e.instance.subscribe:$S,n,n),e?{name:e.name,disabled:e.disabled,props:r=>{let o=r["aria-labelledby"],a=fa(e,"control",{id:(t??r).id,describedBy:r["aria-describedby"]},{...r,id:void 0,"aria-labelledby":To(o)?void 0:o});return{...a,"aria-labelledby":a["aria-labelledby"]??o,"data-slot":r["data-slot"]}}}:null}function pb(e,t){let n=ts(t),r=Nn.isValidElement(n)?n.props["aria-describedby"]:void 0;if(r===void 0||!Nn.isValidElement(n))return[e,n];let o=Nn.cloneElement(n,{"aria-describedby":void 0});return[{...e,"aria-describedby":r},o]}function zo(e,t,n,r){return!e&&!r?n:(o,a)=>{let[s,i]=e?pb(o,n):[o,n];return Nn.createElement(Nn.Fragment,null,rr(t,e?e.props(s):s,i,a),r)}}function mb(){let e=Nn.useContext(ds);return e?Nr(e.api.id):void 0}var dl=require("react/jsx-runtime"),WS=Go.createContext(null),_S={label:e=>ji(e,"label","Put the control inside it, or point its `htmlFor` at the control."),control:e=>ji(e,"control")};function HS(e,t,{render:n,...r}){let o=_S[e];return rr(t,es(Ou(e),r,{ref:o}),n,Fu)}function US({field:e,slot:t,part:n,props:r,tag:o}){return pn(e,t,n,r,o)}function hb({name:e,disabled:t,invalid:n,debug:r,...o}){let a=fr(fb,{name:e,disabled:t,invalid:n,debug:r}),s=Go.useMemo(()=>os(a,{name:e,disabled:t}),[a,e,t]);return(0,dl.jsx)(ds.Provider,{value:s,children:(0,dl.jsx)(WS.Provider,{value:a,children:pn(a,"root",{},o,"div")})})}function gb(e){let t=Go.useContext(ds);return t?(0,dl.jsx)(US,{field:t,slot:"label",part:{id:e.id},props:e,tag:"label"}):HS("label","label",e)}Un();var fl=new WeakMap,bb=e=>{let t=e.value??e.defaultValue??"";return{value:t,filled:t!==""}},vb=e=>e.value===void 0?{}:{value:e.value,filled:e.value!==""};function wb({store:e,options:t,element:n},r,o){let a=()=>n(o),s=()=>t().value!==void 0,i=!1,l=d=>e.set({value:d,filled:d!==""});function c(d,p,w){if(!r("value",d,{reason:p,event:w}))return!1;s()||l(d);let k=a();return!k||k.value===d||(i=!0,ko(k,d,{asUser:!0}),i=!1),!0}function u(d,p){if(i)return;let w=e.get().value,k=d.value;if(k===w)return;if(r("value",k,{reason:"input-change",event:p})){s()||l(k);return}if(p.isComposing)return;let E=k.length-w.length,b=Math.max(0,(d.selectionStart??k.length)-E);d.value=w,d.setSelectionRange?.(b,b)}let f={getValue:()=>e.get().value,setValue:(d,{reason:p="imperative",event:w}={})=>c(d,p,w),clear:({reason:d="imperative",event:p}={})=>c("",d,p),focus:()=>a()?.focus(),internal:{clearPress:d=>c("","clear-press",d),bind(d){fl.set(d,f),s()||(d.value===""&&d.defaultValue===""&&ko(d,e.get().value),l(d.value));let p=[$s(d,w=>{w==="write"&&!s()&&l(d.value)}),nt(d,"input",w=>u(d,w)),nt(d,"compositionend",w=>u(d,w)),nt(d.ownerDocument,"reset",w=>{w.target===d.form&&So(w,()=>{let k=t().defaultValue??d.value,E=b=>{d.value!==b&&(d.value=b)};if(k===e.get().value){E(k);return}r("value",k,{reason:"reset"})?s()||(E(k),l(k)):E(e.get().value)})},{capture:!0})];return()=>{fl.delete(d),p.forEach(w=>w())}}}};return f}function yb(e,t,n){let r=e?.target;if(!(r instanceof Element)||!t||!n)return;let o=r.closest("button, a[href], input, textarea, select, label, [tabindex]");o&&t.contains(o)||n.focus()}function Ku(){return yp()}function VS(e,t){return{filled:e.filled,disabled:!!t.disabled,readOnly:!!t.readOnly,required:!!t.required}}function qS(e,t){return{"data-filled":e.filled?"":void 0,"data-disabled":t.disabled?"":void 0,"data-readonly":t.readOnly?"":void 0,"data-required":t.required?"":void 0}}var XS=wr({name:"input",options:{value:"string",defaultValue:"string",onValueChange:"callback",controller:"value"},state:e=>bb(e),live:["value"],sync:vb,api:e=>wb(e,oo(e),"root"),slots:e=>({root:e({props:{disabled:"boolean",readOnly:"boolean",required:"boolean"},state:(t,{props:n})=>VS(t,n),attrs:(t,{props:n})=>qS(t,n),bind:(t,{api:n})=>n.internal.bind(t)})}),agent:{actions:["setValue","clear"]}}),Sb=XS;var KS='input:not([type="hidden"]), textarea';function xb(e){return{"data-filled":e.filled?"":void 0,"data-disabled":e.disabled?"":void 0,"data-readonly":e.readOnly?"":void 0}}var YS=wr({name:"input",state:e=>({filled:!1,disabled:!1,readOnly:!1}),api:({store:e,element:t})=>{ra();let n=()=>t("group")?.querySelector(KS)??void 0;return{control:n,clear(r){let o=n();if(!o||e.get().disabled||e.get().readOnly)return;let a=fl.get(o);a?a.internal.clearPress(r):ko(o,"",{asUser:!0}),o.focus()},internal:{update:r=>e.set(r)}}},slots:e=>({group:e({state:t=>t,attrs:t=>xb(t),press:({api:t,el:n},r)=>yb(r,n,t.control()),bind:(t,{store:n,api:r})=>{let o,a=!1,s=[],i=!0,l=()=>{o&&n.set({filled:o.value!=="",disabled:o.disabled||a,readOnly:o.readOnly})},c=()=>{if(!i)return;let f=r.control();if(f===o||(s.forEach(p=>p()),s=[],o=f,!o))return;let d=new MutationObserver(l);d.observe(o,{attributeFilter:["disabled","readonly"]}),s=[$s(o,l),Qo(o,p=>{a=p,l()}),()=>d.disconnect()],l()};queueMicrotask(c);let u=new MutationObserver(c);return u.observe(t,{childList:!0,subtree:!0}),()=>{i=!1,u.disconnect(),s.forEach(f=>f())}}}),clear:e({present:t=>t.filled&&!t.disabled&&!t.readOnly,state:t=>t,attrs:t=>({type:"button",...xb(t)}),press:({api:t},n)=>t.clear(n)})}),agent:{shown:()=>!1}}),Yu=YS;var jS=()=>{};function kb(e,t){return{disabled:e.disabled||t?.disabled,readOnly:e.readOnly,required:e.required}}function Mb(e,t,n,r){return{name:t?.name,...e,value:n,defaultValue:r,onChange:e.onChange??(n===void 0?void 0:jS)}}function Eb({value:e,defaultValue:t,onValueChange:n,controller:r,debug:o,render:a,...s}){let i=$o(),l=fr(Sb,{value:e,defaultValue:t,onValueChange:n,controller:r,debug:o}),c={...Mb(s,i,e,t),render:zo(i,"input",a)};return pn(l,"root",kb(s,i),c,"input")}var ZS=pa(Yu,{clear:"button"});function Tb({debug:e,...t}){return pn(fr(Yu,{debug:e}),"group",{},t,"div")}var BP=ZS.Clear;var Ar=require("react");var Bn=require("react/jsx-runtime"),QS={sm:{h:32,pad:12,text:"text-[16px] sm:text-[13px]",icon:"[&_svg]:size-3.5"},md:{h:40,pad:16,text:"text-[16px] sm:text-sm",icon:"[&_svg]:size-4"},lg:{h:48,pad:18,text:"text-[16px]",icon:"[&_svg]:size-[18px]"}},JS=1.25,Cb={outlineColor:"#000000",outlineAlpha:.13,outlineWidth:.85,inner:.25,reflection:.25,caustic:.25,rim:.75,mirror:.25,saturation:2,shadow:1.74,shadowSoftness:4.17,shadowOffset:1.82,shadowFlush:!0},ek={clear:"border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},Rb="ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",ju={x:[0,-2,2,-2,2,0],ms:200,ease:"cubic-bezier(.42,0,1,1)"};var tk=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function nk(e){let t=document.timeline.currentTime;return t!==null&&(e.startTime=t),e}var rk=()=>(0,Bn.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.25,strokeLinecap:"round","aria-hidden":!0,children:(0,Bn.jsx)("path",{d:"M7 7l10 10M17 7 7 17"})});function pl({size:e="md",start:t,end:n,clearable:r=!0,clearLabel:o="Clear",shake:a=!0,material:s="clear",tint:i=.74,blur:l=3.5,optics:c,className:u="",inputClassName:f="",controller:d,value:p,defaultValue:w,onValueChange:k,disabled:E,readOnly:b,...m}){let x=QS[e],C=(0,Ar.useMemo)(()=>({...Cb,...c,dark:{...Cb.dark,...c?.dark}}),[c]),[g]=(0,Ar.useState)(Ku),S=d??g,[I,A]=(0,Ar.useState)(()=>(w??"")!==""),$=r&&(p!==void 0?p!=="":I)&&!E&&!b,T=K=>{S.clear({reason:"clear-press",event:K.nativeEvent}),S.focus()},O=(0,Ar.useRef)(null);(0,Ar.useEffect)(()=>{let K=O.current,_=K?.querySelector("input"),V=K?.closest('[data-slot="field"]')??K;if(!V||!_||!a)return;let P,X=()=>{tk()||P?.playState==="running"&&Number(P.currentTime??0)<60||(P?.cancel(),P=nk(V.animate(ju.x.map(he=>({transform:`translateX(${he}px)`,easing:ju.ease})),{duration:ju.ms})))},H=_.getAttribute("aria-invalid")==="true",de=new MutationObserver(()=>{let he=_.getAttribute("aria-invalid")==="true";he&&!H&&X(),H=he});return de.observe(_,{attributes:!0,attributeFilter:["aria-invalid"]}),_.addEventListener("invalid",X),()=>{de.disconnect(),_.removeEventListener("invalid",X),P?.cancel()}},[a]);let G=/(^|\s)!?(w-|max-w-full)/.test(u)?"":"w-72 max-w-full";return(0,Bn.jsxs)(Tb,{ref:O,"data-glass-host":"",style:{height:x.h,paddingLeft:x.pad,paddingRight:x.pad},className:`group/glass relative inline-flex shrink-0 cursor-text items-center gap-2 rounded-full has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-40 ${x.text} ${x.icon} ${G} ${ek[s]} ${u}`,children:[(0,Bn.jsx)(Xr,{material:s,tint:i,blur:l,swell:!1,droplet:r?$?"apart":"merged":"none",optics:C}),t&&(0,Bn.jsx)("span",{className:"flex shrink-0 items-center whitespace-nowrap opacity-60 select-none",children:t}),(0,Bn.jsx)(Eb,{controller:S,value:p,defaultValue:w,disabled:E,readOnly:b,onValueChange:(K,_)=>{k?.(K,_),queueMicrotask(()=>A(S.getValue()!==""))},className:`h-full min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${f}`,...m}),n&&(0,Bn.jsx)("span",{className:"flex shrink-0 items-center whitespace-nowrap opacity-60 select-none",children:n}),r&&(0,Bn.jsxs)(Bn.Fragment,{children:[(0,Bn.jsx)("span",{"aria-hidden":!0,className:`-ml-2 shrink-0 transition-[width] duration-300 ${Rb}`,style:{width:$?x.h*JS-x.pad/2:0}}),(0,Bn.jsx)("button",{type:"button","data-glass-drop":"","aria-label":o,"aria-hidden":!$||void 0,tabIndex:$?0:-1,onClick:T,style:{width:x.h,height:x.h},className:`absolute top-1/2 -translate-y-1/2 ${s==="clear"?"-right-px":"right-0"} grid cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${$?"":"pointer-events-none"}`,children:(0,Bn.jsx)("span",{"aria-hidden":!0,className:`grid place-items-center transition-[opacity,scale,filter] ${Rb} ${$?"scale-100 opacity-70 blur-none delay-150 duration-300":"scale-[.4] opacity-0 blur-[6px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"}`,children:(0,Bn.jsx)(rk,{})})})]})]})}function Ab(e){if(e!==null)return e==="false"?!1:e==="pointer"?"pointer":!0}var ok=wr({name:"select",options:{container:"value",value:"string",defaultValue:"string",onValueChange:"callback",open:"boolean",defaultOpen:"boolean",onOpenChange:"callback",onOpenChangeComplete:"callback",multiple:"boolean",items:"value",emptyItems:"value",query:"string",defaultQuery:"string",onQueryChange:"callback",filter:Am(["contains","startsWith"],"contains"),status:"string",onLoadMore:"callback",announcement:"value",placeholder:"string",itemToValue:"value",itemToLabel:"value",isItemEqualToValue:"value",onHighlight:"callback",loop:"boolean",virtualFocus:"boolean",modal:Ab,presentation:"string",disabled:"boolean",readOnly:"boolean",required:"boolean",name:"string",form:"string",autoComplete:"string",controller:"value",dismissible:"boolean",onDismissAttempt:"callback"},state:M0,live:["highlighted","labels"],controlled:["open","value","query"],sync:E0,api:T0,slots:e=>P0(e),agent:{actions:["setOpen","setValue","clear","setQuery"],closed:!0}}),fo=ok;var rd=Or(require("react"),1);var $n=Or(require("react"),1);function Zu(e,t){for(let n of $n.Children.toArray(e))if($n.isValidElement(n)&&(n.type===t||Zu(n.props.children,t)))return!0;return!1}var Lb=$n.createContext(null);function Pb(e){let[t,n]=$n.useState(0),r=$n.useCallback(()=>(n(o=>o+1),()=>n(o=>o-1)),[]);return[t>0,e?r:null]}var Qu=Lb.Provider;function Fb(){let e=$n.useContext(Lb);$n.useLayoutEffect(()=>e?.(),[e])}var ak=Symbol.for("ui-sdk.not-label");function Ob(e,t,n){e.learnLabels(r=>{let o=[],a=i=>typeof i=="string"||typeof i=="number"?String(i):Array.isArray(i)?i.map(a).join(""):$n.isValidElement(i)&&!n.has(i.type)&&!i.type[ak]&&!i.props["aria-hidden"]?a(i.props.children):"",s=i=>{if(Array.isArray(i))return i.forEach(s);if(!$n.isValidElement(i))return;let{value:l,label:c,children:u}=i.props;if(l===void 0||typeof i.type=="string"||!r.has(e.keyOf(l)))return s(u);let f=typeof c=="string"?c:a(u).replace(/\s+/g," ").trim();f&&o.push({value:l,label:f})};return s(t),o})}var Zn=Or(require("react"),1),Ib=require("react-dom");var ha=Or(require("react"),1),Ju=new WeakMap;function Db(e){let t=Ju.get(e);return t||Ju.set(e,t={value:void 0,listeners:new Set}),t}var sk=()=>()=>{};function ed(e,t){let n=ha.useCallback(o=>{if(!e)return()=>{};let{listeners:a}=Db(e);return a.add(o),()=>{a.delete(o)}},[e]);return ha.useSyncExternalStore(e?n:sk,()=>e?Ju.get(e)?.value:void 0,()=>{})??t}function td(e,t){ha.useLayoutEffect(()=>{if(!e)return;let n=Db(e);return n.value=t,n.listeners.forEach(r=>r()),()=>{n.value===t&&(n.value=void 0,n.listeners.forEach(r=>r()))}},[e,t])}var Lr=require("react/jsx-runtime"),Nb=Zn.createContext(void 0);function Bb(e){let t=Zn.useContext(Nb);return e??t}function $b(e,t){let n=Zn.useContext(t);return e??n}function zb(e,t){return(0,Lr.jsx)(ik,{element:e,container:t})}function ik({element:e,container:t}){let n=Tc(t),[r]=Zn.useState(lk);Zn.useInsertionEffect(()=>{n&&r.placed(n)},[r,n]);let o=e,a=Zn.cloneElement(o,{ref:ol(o.props.ref??null,r.track)}),s=t?(0,Lr.jsx)(Nb.Provider,{value:t,children:a}):a;return(0,Lr.jsxs)(Lr.Fragment,{children:[(0,Lr.jsx)(ck,{tree:r,target:n}),n?(0,Ib.createPortal)(s,n):s]})}function lk(){let e=[],t=!1,n,r=null,o=()=>queueMicrotask(()=>{if(e=e.filter(i=>i.isConnected),t||n)return;let s=e.map(uk);s.length&&(n=()=>s.forEach(i=>i()))}),a=s=>{s instanceof HTMLElement&&!e.includes(s)&&(e=[...e.filter(i=>i.isConnected),s])};return{track:a,placing(s){r=s.lastChild},placed(s){if(s.lastChild===r)return;let i=r?r.parentNode===s?r.nextSibling:s.lastChild:s.firstChild;for(let l=i;l;l=l.nextSibling)a(l);t||o()},shown(){t=!0,n?.(),n=void 0},hidden(){t=!1,o()}}}function ck({tree:e,target:t}){return Zn.useInsertionEffect(()=>{t&&e.placing(t)},[e,t]),Zn.useLayoutEffect(()=>(e.shown(),e.hidden),[e]),null}function uk(e){let t=e.ownerDocument;e.contains(t.activeElement)&&t.activeElement.blur();for(let a of[e,...e.querySelectorAll("[popover]")])try{a.hidePopover()}catch{}let{style:n}=e;if(n.display==="none")return()=>{};let r=n.getPropertyValue("display"),o=n.getPropertyPriority("display");return n.setProperty("display","none","important"),()=>n.setProperty("display",r,o)}function Gb(e,t){return(n,r)=>{let o=rr("div",n,t,r);return Y0(e,"viewport")?(0,Lr.jsx)("div",{...fa(e,"viewport",{}),children:o}):o}}function Wb({primitive:e,controller:t,fallback:n,children:r}){let o=ss(e),a=ed(t,o);return a?t?(0,Lr.jsx)(as,{handle:a,children:r}):r:n()}var Wo=require("react/jsx-runtime");function _b({handle:e}){return pn(e,"form-input",{},{render:({value:n,...r})=>(0,Wo.jsxs)(Wo.Fragment,{children:[(0,Wo.jsx)("textarea",{...r,defaultValue:n}),e.state.multiple&&co(e,()=>e.api.internal.serialized()).map(o=>{let{value:a,...s}=fa(e,"value-input",{id:o,value:o});return(0,Wo.jsx)("input",{...s,defaultValue:a},o)})]})},"textarea")}var po=require("react/jsx-runtime");function nd({items:e,parts:t,keyOf:n}){let{Item:r,Group:o,GroupLabel:a,Separator:s}=t;return e.map((i,l)=>{if(typeof i=="string")return(0,po.jsx)(r,{value:i,children:i},i);if("type"in i&&i.type==="separator")return(0,po.jsx)(s,{},`separator-${l}`);if("type"in i&&i.type==="group")return(0,po.jsxs)(o,{children:[i.label&&(0,po.jsx)(a,{children:i.label}),(0,po.jsx)(nd,{items:i.items,parts:t,keyOf:n})]},`group-${i.label??l}`);let{value:c,label:u,disabled:f,keywords:d}=i;return(0,po.jsx)(r,{value:c,label:u,disabled:f,...d&&{keywords:d},children:u},n(c))})}var qn=require("react/jsx-runtime"),Pr=pa(fo,{label:"div",input:"input",status:"div",item:"div","item-indicator":"span",group:"div","group-label":"div",separator:"div",clear:"button",arrow:"div"}),Hb=rd.createContext(void 0);function od(){return Z0(fo)}function Ub({children:e,container:t,...n}){let r=$o(),o=fr(fo,{...n,name:n.name??r?.name,disabled:n.disabled||r?.disabled});td(n.controller,o),Ob(o.api.internal,e,gk);let a=Zu(e,ml),[s,i]=Pb(!!n.items&&!a),l=s||a;return(0,qn.jsx)(as,{handle:o,children:(0,qn.jsxs)(Hb.Provider,{value:t,children:[(0,qn.jsx)(Qu,{value:i,children:e}),(0,qn.jsx)(Qu,{value:null,children:n.items&&!l&&(0,qn.jsx)(ml,{})}),(0,qn.jsx)(_b,{handle:o})]})})}var Vb=Pr.Label;function qb({disabled:e,controller:t,render:n,...r}){let o=$o(r);return(0,qn.jsx)(Wb,{primitive:fo,controller:t,fallback:()=>rr("button",{type:"button",disabled:e,...r},zo(o,"button",n),{open:!1,disabled:!!e,readOnly:!1,required:!1,placeholder:!0}),children:(0,qn.jsx)(dk,{field:o,disabled:e,render:n,...r})})}function dk({field:e,disabled:t,render:n,children:r=(0,qn.jsx)(ad,{}),...o}){let a={...o,children:r,render:zo(e,"button",n)};return pn(fo,"trigger",{disabled:t,named:!!e||o["aria-labelledby"]!=null},a,"button")}var fk={value:null,label:"",labels:[],placeholder:!0};function ad({placeholder:e,maxLabels:t,getMoreLabel:n,render:r,children:o,...a}){return ss(fo)?(0,qn.jsx)(pk,{part:{placeholder:e,maxLabels:t,getMoreLabel:n},render:r,props:a,children:o}):rr("span",{...a,children:o??e??null},r,fk)}function pk({part:e,render:t,props:n,children:r}){let o=od(),{placeholder:a}=e;return pn(o,"value",e,{...n,children:i=>typeof r=="function"?r(i):r??(i.placeholder?a??o.state.placeholder??null:i.label),render:t},"span")}function ml({side:e,align:t,sideOffset:n,alignOffset:r,collisionPadding:o,arrowPadding:a,anchor:s,alignItemWithTrigger:i,keepMounted:l,container:c,render:u,children:f,...d}){Fb();let p=od(),w=Bb($b(c,Hb)),b=pn(p,"content",{side:e,align:t,sideOffset:n,alignOffset:r,collisionPadding:o,arrowPadding:a,anchor:s,alignItemWithTrigger:i,keepMounted:l},{...d,children:m=>typeof f=="function"?f(m):f??(m.items&&p.state.items&&(0,qn.jsx)(Kb,{items:m.items})),render:Gb(p,u)});return b&&zb(b,w)}function Xb({children:e=mk,...t}){return pn(fo,"list",{},{...t,children:e})}var mk=e=>(0,qn.jsx)(Kb,{items:e.items}),hF=Pr.Input;var gF=Pr.Status,sd=Pr.Item;var hk=Pr.ItemIndicator;var gk=new Set([hk]);var bk=Pr.Group,vk=Pr.GroupLabel,wk=Pr.Separator,bF=Pr.Clear,vF=Pr.Arrow;function Kb({items:e}){let t=od();return(0,qn.jsx)(nd,{items:e,parts:yk,keyOf:t.api.internal.keyOf})}var yk={Item:sd,Group:bk,GroupLabel:vk,Separator:wk};var or=require("react");qr();var ar=require("react/jsx-runtime"),Yb=120,jb=.6,mn={tint:.6,darkTint:.6,dark:[0,0,0],blur:10.25,frostMix:.89,frostEdge:1.15,saturation:1.5,bendCurve:12,bendDepth:.7},xk=.92,Wr={alpha:.08,darkAlpha:.79,width:.3},kF={tint:mn.tint,blur:mn.blur,optics:{borderColor:"#000000",borderAlpha:Wr.alpha,borderWidth:Wr.width,frostMix:mn.frostMix,frostEdge:mn.frostEdge,saturation:mn.saturation,bendDepth:mn.bendDepth,bendCurve:mn.bendCurve,dark:{tintColor:"#000000",borderColor:"#ffffff",borderAlpha:Wr.darkAlpha}}},hl=16,Sk=1,id=28,kk=56,Vt=Jd,ld=":is([role=option],[role=menuitem],[data-glass-item])",Zb=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Mk=":is([role=listbox],[role=menu],[data-glass-list])",Qb=.07,rv=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],Ek={omega:28,zeta:1},Tk={omega:16,zeta:1},Ck=.3,Jb=1.08,Rk=1.04,Ak=.08,Lk=6,Pk=.16,ev=.7,cd={lift:.55,bloom:7,alpha:.65},ud={duration:.4,gap:.01,blur:10},gl=1.06,Fk=2,tv=(e,t)=>e*(window.devicePixelRatio||1)>=Fk?`blur(${e.toFixed(t)}px)`:"";function Ok(e,t,n,r,o){let a=Math.min(e.r,e.hx,e.hy),s=c=>{let u=Math.abs(t*c)+r*c,f=Math.abs(n*c)+o*c;if(u>e.hx+.5||f>e.hy+.5)return!1;let d=u-(e.hx-a),p=f-(e.hy-a);return d<=0||p<=0||d*d+p*p<=(a+.5)*(a+.5)};if(s(1))return 1;let i=.2,l=1;for(let c=0;c<12;c++){let u=(i+l)/2;s(u)?i=u:l=u}return i}var Dk=`
${Ms}
${[...rv,"--glass-list-lit"].map(e=>`@property ${e}{syntax:'*';inherits:false}`).join(`
`)}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - var(--glass-i,0) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${ud.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${ud.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${ud.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`,nv=()=>({canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",left:0,top:0,sx:0,sy:0,pinned:[],rigid:!1,scrolled:!1,timer:0});function Ik(e,t,n){let r,o=()=>Rl(r)==="quick",a=t==="morph",s=t==="grow",i=n==="bottom"?-1:1,l=null,c=null,u=null,f=null,d=null,p=null,w={x:0,v:0},k={x:0,v:0},E={x:0,v:0},b={x:0,v:0},m={x:0,v:0},x=0,C={x:0,v:0},g=0,S=!1,I={x:0,v:0},A={x:0,v:0},B={x:0,v:0},$={x:1,v:0},T={x:0,v:0},O={x:0,v:0},G={x:0,y:0},K=0,_=!1,V=!1,P="",X=J=>{P!==J&&(P=J,c&&(J?c.dataset.glassLabel=J:delete c.dataset.glassLabel))},H=0,de=(J,ce)=>1-kt(2,2.4,J/Math.max(ce,1)),he=()=>{let J=a?ks:go,ce=a?Qd:Ta;if(H<=0)return J;if(H>=1)return ce;let ue={...J};for(let be of Object.keys(ue))ue[be]=Oe(J[be],ce[be],H);return ue},W=0,j=!1,Q=!1,se=!1,M=!1,h=0,R=!0,L=!1,Y=!1,ne=!1,F=!1,Z=!1,N=[],ve=0,fe=null,ge=!1,we=!1,Se=1,ke=[1,1,1],We=[1,1,1],Ye=jb,St=mn.tint,ft=[1,1,1],ae=!0,Fe=24,Ze=()=>!!u&&u.hasAttribute("data-open")&&!u.hasAttribute("data-ending-style"),tt=()=>f?.getAnimations().forEach(J=>J.finish()),pt=0,at=0,Xe=-1,Mt=-1,Pt=(J,ce,ue,be)=>{if(!u)return!1;if(s){let ht=ue?J:kt(ln.contentFrom,Math.max(ln.contentTo,ln.contentFrom+.01),le(w.x));at=!ue&&!J?Math.min(ht,Math.max(0,at-ce/Math.max(ln.closeFade,.01))):ht,pt=at>0?99:0}else if(a){let ht=ue?J:kt(0,Math.max(it.contentFade,.01),le(m.x));at=!ue&&!J&&it.closeSoft>.5?Math.min(ht,Math.max(0,at-ce/Math.max(it.closeFade,.01))):ht,pt=at>0?99:0}else be!==void 0?(pt=be,at=Math.max(0,at-ce/Qb)):ue?(pt=J?99:0,at=J):J?(at=1,w.x>Vt.itemsAt&&(pt=Math.min(pt+ce,99))):(at=Math.max(0,at-ce/Qb),at||(pt=0));let Me=u.style,De=(ht,Je)=>{Me.getPropertyValue(ht)!==Je&&Me.setProperty(ht,Je)},Ee=u.querySelectorAll(ld),Pe=Ee.length;if(pt===0)Xe=-1;else if(Xe<0||Pe!==Mt){Xe=0,Mt=Pe;for(let ht of Ee)Xe=Math.max(Xe,parseFloat(ht.style.getPropertyValue("--glass-i")||getComputedStyle(ht).getPropertyValue("--glass-i"))||0)}let mt=Math.max(Vt.itemsFade,.01);De("--glass-items",(Xe<0?pt:Math.min(pt,Math.max(Xe,Pe)*Vt.itemsGap+mt)).toFixed(3)),De("--glass-out",at.toFixed(3)),De("--glass-gap",String(Vt.itemsGap)),De("--glass-fade",String(mt));let ut=!a&&!s&&(!!J||be!==void 0)&&pt<Pe*Vt.itemsGap+Vt.itemsFade;return ut!=="glassArriving"in u.dataset&&(ut?u.dataset.glassArriving="":delete u.dataset.glassArriving),a||s?!1:J?ut:at>0},kn=new WeakMap,_t=(J,ce,ue)=>{let be=kn.get(J);be||kn.set(J,be={}),be[ce]!==ue&&(be[ce]=ue,J.style.setProperty(ce,ue))},vn=null,wn=()=>vn?.isConnected&&u?.contains(vn)?vn:vn=u?.querySelector(Mk)??null,pe=()=>{let J=u?.getBoundingClientRect();return J&&J.width>2&&J.height>2?J:null},$e=!1,Ie=()=>{if(!a||!c||it.closeSoft>.5)return;let J=pe(),ce=c.getBoundingClientRect(),ue=J?J.top+J.height/2-(ce.top+ce.height/2):0;E.x=0,E.v=(ue<-4?1:-1)*it.kick*it.closeKick/Math.max(it.weight,.1),$e=E.v!==0},ze=()=>{d&&(d.dirty=!0),p&&(p.dirty=!0),l?.wake()},ct=(J,ce,ue=1,be=!1,Me=!be&&!Ze())=>{if(!c||s&&be)return;s&&(Me=!1);let De=c.getBoundingClientRect();T.x<.08&&(O.x=O.v=0);let Ee=be?1/0:.5;G.x=J===void 0?0:le(J-(De.left+De.width/2),-De.width*Ee,De.width*Ee),G.y=ce===void 0?0:le(ce-(De.top+De.height/2),-De.height*Ee,De.height*Ee),H=de(c.offsetWidth,c.offsetHeight);let Pe=he();W=Math.min(Math.max(T.x,0)+ue*(be?Pe.select:1),Pe.stack),_=Me,V=be,K=Pe.hold},Et=J=>{let ce=_&&Ze(),ue=he(),be=ce?w.x<ue.coverUntil:Q||d?.held===!0||K>0;K=Math.max(0,K-J);let Me=yt(T,be?W:0,{omega:be?ue.riseSpeed:ce?ue.coverFadeSpeed:ue.fadeSpeed,zeta:1},J),De=yt(O,be||T.x>.004?1:0,{omega:ue.spreadSpeed,zeta:1},J);return K>0||Me||De&&T.x>.004},Ve=()=>1+2*Lk/Math.max(c?.offsetWidth??1,1),Qe=(J,ce)=>{if(!c)return!1;let ue=!Ze()&&w.x<.004;if(ce)return I.x=A.x=B.x=I.v=A.v=B.v=$.v=0,$.x=1,T.x=T.v=O.x=O.v=K=0,d&&(d.grow=1),h=0,R=ue,X(""),!1;ue&&!R&&(a&&it.closeSoft>.5||(h=Pk),a&&it.closeSoft<=.5&&T.x<ev&&ct(void 0,void 0,ev-Math.max(T.x,0),!1,!1),a&&X("in")),ue||X(""),R=ue;let be=h>0;h=Math.max(0,h-J);let Me=(j||be)&&ue?1:0;d&&(d.pull=ue);let De=(Q||d?.held===!0)&&ue,Ee=De?Math.min(Jb,Ve()):Me?Math.min(Rk,Ve()):1,Pe=yt(I,De?1:0,dn.press,J),mt=yt(A,Me,dn.hoverX,J),ut=yt(B,Me,dn.hoverY,J),ht=yt($,Ee,dn.press,J);d&&(d.grow=$.x);let Je=Et(J);return Pe||mt||ut||ht||Je||be},qe=()=>({frost:St,blur:mn.blur,bendCurve:mn.bendCurve,bendDepth:mn.bendDepth,borderAlpha:ae?Wr.alpha:Wr.darkAlpha,borderWidth:Wr.width,color:ft,saturation:mn.saturation,borderShade:ae?0:1}),Ft=()=>{if(!c)return null;let J=c.getBoundingClientRect(),ce=Math.max(.5,Number($.x.toFixed(4))),ue={x:d?.pulled?.sx??1,y:d?.pulled?.sy??1},be=ce===1&&ue.x===1&&ue.y===1?J:new DOMRect(J.left+(J.width-c.offsetWidth)/2,J.top+(J.height-c.offsetHeight)/2,c.offsetWidth,c.offsetHeight);if(be.width<2||be.height<2)return null;H=de(be.width,be.height);let Me=Oe(1,Math.min(Jb,Ve()),le(I.x,-.12,1.15)),De=be.height*Ak,Ee=pe(),Pe=le(k.x,0,1.1),mt=Math.round(E.x*128)/128,ut=a?0:mt;Ee&&(Se=Ee.top<be.top?-1:1);let ht=Ee?Pe*kt(0,.6,le(w.x)):0,Je={cx:be.left+be.width/2,cy:be.top+be.height/2+Se*(Vt.triggerSag*ht-Vt.triggerJolt*ut)+(a?i*it.throw*mt:0),hx:(be.width/2*Me+De*A.x)*ue.x-1.5*ht+3.2*ut,hy:(be.height/2*Me+De*B.x)*ue.y+ht-2*ut},At,Ut=0;if(Y=!1,Ee&&!a&&!s){let Ne=le(w.x,-.04,1.08),Ke=le(Ne),ot=Se<0?be.top:be.bottom,Ue=Se<0?Ee.bottom:Ee.top,ye=Se<0?Ee.top:Ee.bottom,me=Se*Vt.panelJolt*ut*kt(0,.35,Ke),Te=Oe(ot-Se*6,Ue-Se*Vt.neckPull*Pe,kt(0,Ck,Ke))+me,Be=Oe(ot-Se,ye,Ne)+me*.5,et=Oe(be.width*.3,Ee.width/2,Ne)*(1-.012*ut),st=Math.max(Math.abs(Be-Te)/2,.5);Ut=kt(0,48,Se*(Be-ot));let Le=1-kt(2,2.4,be.width/be.height),wt=Math.max(Oe(Vt.neckSoftness,Vt.smallNeckSoftness,Le)*Pe*kt(0,90,Se*(Be-ot)),.05);Y=wt>2*Math.max(Se*(Te-(Je.cy+Se*Je.hy)),0),At={x:Oe(Je.cx,Ee.left+Ee.width/2,Ke)-Je.cx,y:(Te+Be)/2-Je.cy,hx:et,hy:st,r:Math.min(Oe(Fe,Fe*1.8,Pe),et,st),k:wt,neck:{x:0,w:Math.max(be.width*Oe(.2,.6,le(Pe)),Le*be.height*Oe(Vt.smallNeck,Vt.smallNeckWide,le(Pe)))},fade:{amount:le(Vt.smallEdgeFade)*Le,reach:Vt.smallEdgeReach},material:qe()}}let sn;if(Ee&&a&&u){let Ne=Math.abs(Ee.height-be.height)>=Math.abs(Ee.width-be.width),Ke=w.x,ot=b.x,Ue=le(1-it.pinch*(Ke-ot),.5,1.3),ye=Math.max(Oe(Oe(Math.min(Je.hx,Je.hy),Je.hx,le(it.seed)),Ee.width/2,Ne?ot:Ke)*(Ne?Ue:1),1),me=Math.max(Oe(Je.hy,Ee.height/2,Ne?Ke:ot)*(Ne?1:Ue),1),Te=Oe(Je.cx,Ee.left+Ee.width/2,Ne?ot:Ke),Be=Oe(Je.cy,Ee.top+Ee.height/2,Ne?Ke:ot)-i*it.drop*(le(Ke)-Math.min(C.x,le(Ke))),et=Math.min(Oe(Math.min(ye,me),Fe,kt(Math.min(it.cornersFrom,.99),1,le(m.x))),ye,me),st=wn();Ut=kt(0,48,2*Math.max(ye-Je.hx,me-Je.hy)),At={x:Te-Je.cx,y:Be-Je.cy,hx:ye,hy:me,r:et,k:it.gooey>.5?Math.max(it.softness,.05):.05,material:qe()};let Le=ye/(Ee.width/2),wt=me/(Ee.height/2),rt=Math.sqrt(Le*wt);sn={cx:Te,cy:Be,hx:ye,hy:me,r:et,zoomX:Oe(1,le(rt*le(Le/rt,1/gl,gl),.1,1.5),le(it.zoom)),zoomY:Oe(1,le(rt*le(wt/rt,1/gl,gl),.1,1.5),le(it.zoom)),list:st&&{L:Ee.left+u.clientLeft+st.offsetLeft,T:Ee.top+u.clientTop+st.offsetTop,W:st.offsetWidth,H:st.offsetHeight}}}let y;if(Ee&&s&&u){let Ne=w.x,Ke=Ee.top>=be.bottom-.5||Ee.bottom<=be.top+.5,ot=Ee.left>=be.right-.5||Ee.right<=be.left+.5,Ue=Math.abs(Ee.left+Ee.width/2-Je.cx)/Math.max(Ee.width,1),ye=Math.abs(Ee.top+Ee.height/2-Je.cy)/Math.max(Ee.height,1),me=Ke===ot?ye>=Ue:Ke,Te=Rt=>Ne>=1?Ne:Rt?1-(1-Math.max(Ne,0))**ln.lead:Math.max(Ne,0)**ln.follow,Be=Te(!me),et=Te(me),st=Math.max(Oe(Je.hx,Ee.width/2,Be),.5),Le=Math.max(Oe(Je.hy,Ee.height/2,et),.5),wt=Oe(Je.cx,Ee.left+Ee.width/2,Be),rt=Oe(Je.cy,Ee.top+Ee.height/2,et),Ge=Math.min(st,Le),bt=le(Ne),je=Oe(Math.min(Je.hx,Je.hy),Math.min(Fe,Ge),bt),vt=Math.min(Ge,Math.max(je,2*ln.round*Ge)),Ct=Math.min(Ge,Oe(je,vt,1-kt(ln.roundFrom,Math.max(ln.roundUntil,ln.roundFrom+.01),bt))),gt=wn();Ut=kt(0,48,2*Math.max(st-Je.hx,Le-Je.hy)),At={x:wt-Je.cx,y:rt-Je.cy,hx:st,hy:Le,r:Ct,k:.05,material:qe()},y={cx:wt,cy:rt,hx:st,hy:Le,r:Ct,list:gt&&{L:Ee.left+u.clientLeft+gt.offsetLeft,T:Ee.top+u.clientTop+gt.offsetTop,W:gt.offsetWidth,H:gt.offsetHeight}}}let v=le(w.x),q=Ee?s?kt(ln.frostFrom,Math.max(ln.frostTo,ln.frostFrom+.01),v):a?kt(it.frostFrom,Math.max(it.frostTo,it.frostFrom+.01),le(m.x)):(1-kt(0,.35,le(Pe)))*kt(.35,.8,v):0,U={y:Je.cy-(be.top+be.height/2),sx:1+(3.2*ut-1.5*ht)/(be.width/2),sy:1+(ht-2*ut)/(be.height/2)},D=Ee?.75*Se*Vt.panelJolt*ut*kt(0,.35,le(w.x)):0,ee=he(),z=_&&At&&ee.cover>0?kt(0,1,v):0,re=le(O.x),te=a&&V&&it.closeSoft>.5&&!Ze(),xe=te?1-kt(0,1,v):0,ie=be.height*ce*(V?ee.selectReach+ee.selectSpread*re:ee.reach+ee.spread*re),_e=T.x>.004?{x:Oe(Oe(G.x,0,xe),At?.x??0,z),y:Oe(Oe(G.y-U.y,0,xe),At?.y??0,z),r:Oe(Oe(ie,Math.min(ie,be.height*ce*it.closeGlowReach),xe),Math.max(ie,2*ee.cover*Math.hypot(At?.hx??0,At?.hy??0)),z),amount:Math.max(0,T.x)*ee.amount*(V&&!te?kt(Math.min(ee.selectLeave,.99),1,v):1),blob:_||V?1:0,spill:ee.halo}:void 0,Ae={hostLeft:c.clientLeft,hostTop:c.clientTop,left:u?.clientLeft??0,top:u?.clientTop??0},Re=!!sn&&ge&&(v>=.004||Ze()),dt=window.devicePixelRatio||1,Tt=Ne=>Math.round(Ne*dt)/dt,He={left:Tt(be.left),top:Tt(be.top),right:Tt(be.right),bottom:Tt(be.bottom)},Kt=!!y&&q>=.999&&v>=ln.labelTo;return{a:be,c:Ee,sc:ce,stretch:ue,seam:He,body:Je,blob:At,t:v,card:q,out:Ut,sway:U,ride:D,lit:_e,edge:Ae,morph:sn,grow:y,onPanel:Re,parted:s?Kt:a?!!At&&q>=.999:q>0&&!Y}},Xt=null,yn=!1,hn=()=>(yn||(yn=!0,Xt=Ft(),queueMicrotask(()=>yn=!1)),Xt),lt=J=>{let ce=(v,q,U,D)=>{v&&(U===D?v.style.removeProperty(q):v.style.getPropertyValue(q)!==U&&v.style.setProperty(q,U))},ue=wn();if(ce(c,"--glass-sway-y",`${J.sway.y.toFixed(2)}px`,"0.00px"),ce(c,"--glass-sway-sx",J.sway.sx.toFixed(4),"1.0000"),ce(c,"--glass-sway-sy",J.sway.sy.toFixed(4),"1.0000"),s){let v=J.grow?kt(ln.labelFrom,Math.max(ln.labelTo,ln.labelFrom+.01),J.t):0;c&&v>0!="glassMorphing"in c.dataset&&(v>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),ce(c,"--glass-label",(1-v).toFixed(3),"1.000"),ce(c,"--glass-label-blur",`${(ln.labelBlur*v).toFixed(2)}px`,"0.00px");let q=J.grow,U=q?.list,D=q&&U?[q.cy-q.hy-U.T,U.L+U.W-(q.cx+q.hx),U.T+U.H-(q.cy+q.hy),q.cx-q.hx-U.L]:null,ee=!!q&&!!D&&at>0&&D.some(re=>re>.5);ce(ue,"--glass-clip",ee?`inset(${D.map(re=>`${re.toFixed(1)}px`).join(" ")} round ${q.r.toFixed(1)}px)`:"","");let z=at>0&&at<1?ln.contentBlur*(1-at):0;ce(ue,"--glass-soft",tv(z,1),"");return}if(!a)return ce(ue,"--glass-ride-y",`${J.ride.toFixed(2)}px`,"0.00px");let be=kt(0,it.labelOut,J.t);c&&be>0!="glassMorphing"in c.dataset&&(be>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),ce(c,"--glass-label",(1-be).toFixed(3),"1.000"),ce(c,"--glass-label-blur",`${(it.labelBlur*be).toFixed(2)}px`,"0.00px");let Me=J.morph,De=Me?.list,Ee=(v,q)=>{if(!J.lit)return"";let U=Math.hypot(v-J.lit.x,q-J.lit.y)/Math.max(J.lit.r,1),D=J.lit.amount*Math.exp(-U*U);return D<.02?"":`brightness(${(1+D*cd.lift).toFixed(3)}) drop-shadow(0 0 ${(cd.bloom*Math.min(D,1)).toFixed(1)}px rgb(255 255 255 / ${(cd.alpha*Math.min(D/2,1)).toFixed(3)}))`};if(ce(c,"--glass-lit",Ee(0,0),""),ce(ue,"--glass-list-lit",Me&&J.lit?.blob?Ee(Me.cx-J.body.cx,Me.cy-J.body.cy):"",""),!Me||!De||!J.c||Math.abs(w.x-1)<.001&&Math.abs(b.x-1)<.001&&m.x>.999&&C.x>.9995){for(let v of rv)ce(ue,v,"","");return}let Pe=Ok(Me,(De.L+De.W/2-(J.c.left+J.c.width/2))*Me.zoomX,(De.T+De.H/2-(J.c.top+J.c.height/2))*Me.zoomY,De.W/2*Me.zoomX,De.H/2*Me.zoomY),mt=Me.zoomX*Pe,ut=Me.zoomY*Pe,ht=De.L+De.W/2,Je=De.T+De.H/2,At=Me.cx+(ht-(J.c.left+J.c.width/2))*mt,Ut=Me.cy+(Je-(J.c.top+J.c.height/2))*ut,sn=[De.H/2+(Me.cy-Me.hy-Ut)/ut,De.W/2-(Me.cx+Me.hx-At)/mt,De.H/2-(Me.cy+Me.hy-Ut)/ut,De.W/2+(Me.cx-Me.hx-At)/mt],y=it.contentBlur*(1-kt(0,1,le(m.x)));ce(ue,"--glass-ride-x",`${(At-ht).toFixed(2)}px`,""),ce(ue,"--glass-ride-y",`${(Ut-Je).toFixed(2)}px`,""),ce(ue,"--glass-zoom",`${mt.toFixed(4)} ${ut.toFixed(4)}`,""),ce(ue,"--glass-clip",`inset(${sn.map(v=>`${v.toFixed(1)}px`).join(" ")} round ${(Me.r/mt).toFixed(1)}px / ${(Me.r/ut).toFixed(1)}px)`,""),ce(ue,"--glass-soft",tv(y,2),"")},tn=(J,ce,ue,be,Me=0)=>{let De=ce.a.height*ce.sc/Yb;return{width:J.W,height:J.H,unit:De,cx:ce.body.cx-J.L,cy:ce.body.cy-J.T,hx:ce.body.hx,hy:ce.body.hy,radius:999,bodyX:0,blob:ce.blob,bevel:Yb*.42,shadow:.12*Oe(.55,1,ce.t),shadowSoftness:34*Oe(.6,1,ce.t),shadowOffset:22*Oe(.5,1,ce.t),strength:1-Me,tune:{bendCurve:Oe(1.6,mn.bendCurve,Me),bendDepth:Oe(1,mn.bendDepth,Me),saturation:Oe(1,mn.saturation,Me),frostEdge:mn.frostEdge,fresnel:1-Me},color:Me>0?br(We,ft,Me):We,border:Me>0?ae?[0,0,0]:[1,1,1]:void 0,borderAlpha:Me>0?Me*(ae?Wr.alpha:Wr.darkAlpha):void 0,borderWidth:Me>0?Wr.width:void 0,surface:ke,edgeClear:.2,cursorLight:Me<.5,glow:ce.lit&&(ce.blob&&!ce.parted&&ce.lit.blob?{...ce.lit,halo:{around:"blob",amount:ce.out*ce.lit.spill}}:ce.lit),refraction:{paint:Ee=>{let Pe=bo(ke),mt=Pe!==ue.fill;ue.fill=Pe,Ee.fillStyle=Pe,Ee.fillRect(0,0,J.W,J.H);let ut=Ee.canvas,ht=`${ut.width}:${ut.height}:${J.L}:${J.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Je=performance.now();ue.ctx||(ue.ctx=ue.canvas.getContext("2d"));let At={left:J.L,top:J.T,right:J.L+J.W,bottom:J.T+J.H},Ut=ue.rigid&&ue.size===`${ut.width}:${ut.height}`&&Math.abs(J.L-ue.left+scrollX-ue.sx)<.05&&Math.abs(J.T-ue.top+scrollY-ue.sy)<.05&&!ue.pinned.some(q=>{let U=q.getBoundingClientRect();return U.width>0&&U.height>0&&U.right>At.left&&U.left<At.right&&U.bottom>At.top&&U.top<At.bottom}),sn=Je-ue.at>120,y=Ut&&ue.scrolled;ue.scrolled=!1;let v=!!ue.ctx&&(ue.stale||ht!==ue.key&&!Ut||!L&&sn&&!y);if(clearTimeout(ue.timer),ue.timer=0,y&&sn&&!v&&!L&&Fl(q=>ue.timer=q,()=>{ue.stale=!0,d&&(d.repaint=!0),p&&(p.repaint=!0),l?.wake()}),ue.ctx&&v){ue.stale=!1,ue.key=ht,ue.at=Je,ue.size=`${ut.width}:${ut.height}`,ue.left=J.L,ue.top=J.T,ue.sx=scrollX,ue.sy=scrollY,(ue.canvas.width!==ut.width||ue.canvas.height!==ut.height)&&(ue.canvas.width=ut.width,ue.canvas.height=ut.height),ue.ctx.setTransform(1,0,0,1,0,0),ue.ctx.clearRect(0,0,ut.width,ut.height),ue.ctx.setTransform(Ee.getTransform());let q={pinned:[],touched:!1,loose:!1};Yn(ue.ctx,document.body,{origin:{left:J.L,top:J.T},region:At,skip:U=>U===c||U===u||U.hasAttribute("data-glass-skip"),onStale:()=>{ue.stale=!0,be()},found:q}),ue.pinned=q.pinned,ue.rigid=!q.loose&&!q.touched}return Ee.save(),Ee.setTransform(1,0,0,1,0,0),Ee.drawImage(ue.canvas,0,0),Ee.restore(),v||mt},refract:44,magnify:0,dispersion:Oe(.12,0,Me),blurCenter:.35,blurEdge:2.2,frost:Oe(Ye,St,Me),blur:mn.blur*Me,blurMix:mn.frostMix},screenX:ce.body.cx,screenY:ce.body.cy}},qt=(J,ce)=>({height:ce,paint:(ue,be)=>{Vr(ue,document.body,{left:J.L,top:J.T,width:J.W,height:J.H},be,{skip:Me=>Me===c||Me===u||Me.hasAttribute("data-glass-skip"),onStale:ze})}}),Ht=(J,ce)=>J.grow&&J.blob?{cx:J.grow.cx-ce.L,cy:J.grow.cy-ce.T,hx:J.grow.hx,hy:J.grow.hy,radius:J.grow.r,blob:void 0,glow:J.lit&&{...J.lit,x:J.lit.x-J.blob.x,y:J.lit.y-J.blob.y,halo:void 0},screenX:J.grow.cx,screenY:J.grow.cy}:null,nn=()=>{if(!c||!l)return;let J=l.resolveColor(ir(c.parentElement));ke=[J[0],J[1],J[2]];let ce=.2126*J[0]+.7152*J[1]+.0722*J[2]>.5;if(We=ce?[1,1,1]:[0,0,0],Ye=jb,St=ce?mn.tint:mn.darkTint,ft=ce?[1,1,1]:mn.dark,"glassFill"in c.dataset){let be="glassReady"in c.dataset;be&&delete c.dataset.glassReady;let Me=l.resolveColor(getComputedStyle(c).backgroundColor);be&&(c.dataset.glassReady=""),Me[3]>.02&&(We=[Me[0],Me[1],Me[2]],Ye=1,St=xk,ft=We,ce=.2126*We[0]+.7152*We[1]+.0722*We[2]>.5)}ae=ce;let ue=ce?"light":"dark";if(c.dataset.glassTone!==ue&&(c.dataset.glassTone=ue),u){u.dataset.glassTone!==ue&&(u.dataset.glassTone=ue),Fe=parseFloat(getComputedStyle(u).borderTopLeftRadius)||24;let be=`${c.offsetWidth}px`;e&&u.style.width!==be&&(u.style.width=be)}},Zt=J=>{let ce=J?.parentElement,ue=J?.getContext("2d");if(l=jn(),!J||!ce||!ue||!l)return()=>{};let be=l;c=ce,ce.dataset.glassAnchor="",r&&(ce.dataset.glassTempo=r);let Me=nv(),De=[Me],Ee=(z,re)=>{let te=Ze()?1:0,xe=!!pe();if(re)return w.x=b.x=m.x=C.x=te,w.v=b.v=m.v=C.v=k.x=k.v=E.x=E.v=0,$e=!1,Pt(te,z,!0),N=[],fe=null,te||tt(),L=!1;if(te&&w.x===0&&!F){!Q&&!K&&T.x<.08&&ct(void 0,void 0,1,!1,!0);for(let Ne of[...De,Qt])Ne&&(Ne.stale=!0);N=[],ve=0}if(s){if(F=!!te,te&&!xe)return L=!0;let Ne=te?{omega:2*Math.PI/Math.max(o()?Ca.menu.open:ln.open,.05),zeta:1-le(ln.openBounce,0,.95)}:{omega:2*Math.PI/Math.max(o()?Ca.menu.close:ln.close,.05),zeta:1-le(ln.closeBounce,0,.95)};return L=yt(w,te,Ne,z),Pt(te,z,!1),!te&&w.x<=.012&&Math.abs(w.v)<=.15?(w.x=w.v=0,S||(S=!0,Pt(0,z,!0),tt(),ze()),L=!1):S=!1,L}if(o()){let Ne=a?Ca.morph:Ca.stretch;z*=te?Ne.open:Ne.close}if(te)g=0,$e=!1;else if(a&&fe===null&&w.x>.004&&g<it.closeDelay)return g+=z,L=!0;let ie=a&&it.closeSoft>.5;if(!te&&fe===null&&N.length>1&&w.x>.004&&!ie){let Ne=(u?.querySelectorAll(ld).length??0)*Vt.itemsGap+Vt.itemsFade,Ke=N.length-1,ot=Ue=>a?Math.abs(Ue.open-1)<.012&&Math.abs(Ue.cross-1)<.012&&Ue.calm>.95&&Math.abs(Ue.rc)<.01&&Ue.drop>.995:Ue.open>=.995&&Ue.bridge<=.02&&Ue.reveal>=Ne;for(;Ke>0&&ot(N[Ke]);)Ke--;fe=N[Math.min(Ke+1,N.length-1)].t}if(te&&fe!==null){let Ne=fe;N=N.filter(Ke=>Ke.t<=Ne),ve=Ne,fe=null,w.v=b.v=m.v=k.v=E.v=0,F=w.x>.02}if(fe!==null){if(fe-=z*(a?it.closePace:Vt.closeSpeed/Math.max(Vt.openSpeed,.1)),fe<=0)return fe=null,N=[],w.x=w.v=b.x=b.v=m.x=m.v=C.x=C.v=k.x=k.v=E.x=E.v=0,F=Z=ne=!1,Pt(0,z,!0),Ie(),tt(),ze(),L=$e;let Ne=N.length-2;for(;Ne>0&&N[Ne].t>fe;)Ne--;let Ke=N[Ne],ot=N[Ne+1],Ue=le((fe-Ke.t)/Math.max(ot.t-Ke.t,1e-4));return w.x=Oe(Ke.open,ot.open,Ue),k.x=Oe(Ke.bridge,ot.bridge,Ue),E.x=Oe(Ke.rc,ot.rc,Ue),b.x=Oe(Ke.cross,ot.cross,Ue),m.x=Oe(Ke.calm,ot.calm,Ue),C.x=Oe(Ke.drop,ot.drop,Ue),C.v=0,w.v=b.v=m.v=k.v=E.v=0,Z=Ke.snapped,ne=Y,Pt(0,z,!1,Oe(Ke.reveal,ot.reveal,Ue)),L=!0}if(a){let Ne={omega:ie?it.closeSpeed:it.openSpeed*1.5,zeta:1},Ke=Math.max(it.weight,.1);te&&!F&&(F=!0,w.x>.02?x=Math.max(it.openDelay,it.dropDelay):(x=0,E.v+=it.kick/Ke)),te||(F=!1);let ot=te===1&&x<it.openDelay;te&&(x+=z);let Ue=ot||yt(w,te,te?{omega:it.openSpeed,zeta:it.openDamping}:Ne,z),ye=ot||yt(b,te,te?{omega:it.crossSpeed,zeta:it.crossDamping}:Ne,z),me=ot||yt(m,te,te?{omega:it.calmSpeed,zeta:1}:Ne,z),Te=te===1&&x>=it.dropDelay,Be=te===1&&!Te||yt(C,Te?1:te,te?{omega:it.dropSpeed,zeta:Math.min(it.dropDamping,1)}:Ne,z),et=yt(E,0,te||$e?{omega:it.swingSpeed/Math.sqrt(Ke),zeta:Math.min(it.swingDamping,.999)}:Ne,z);return et&&Math.abs(E.x)<.006&&Math.abs(E.v)<.02&&(E.x=E.v=0,et=!1),Pt(te,z,!1),!te&&Math.max(w.x,b.x,m.x)<.004?((w.x||b.x||m.x)&&(Ie(),et=$e),w.x=w.v=b.x=b.v=m.x=m.v=C.x=C.v=0,et||(E.x=E.v=0,$e=!1),($e||!S)&&(tt(),ze()),S=!$e,L=$e):(S=!1,L=Ue||ye||me||et||Be,te&&L&&N.length<1500&&(ve+=z,N.push({t:ve,open:w.x,bridge:0,rc:E.x,reveal:pt,snapped:!1,cross:b.x,calm:m.x,drop:C.x})),L)}let _e=Math.max(Vt.weight,.1),Ae=Vt.kick/_e,Re=yt(w,te,te?{omega:Vt.openSpeed,zeta:Vt.openDamping}:{omega:Vt.closeSpeed,zeta:.7},z),dt=xe&&(te?w.x<Vt.detachAt:!0),Tt=yt(k,dt?1:0,dt||!te?Ek:Z?Tk:{omega:Vt.snapSpeed,zeta:1},z);te&&!F&&w.x>.02&&(F=!0,E.v+=Ae*.5),te||(F=Z=!1),ne&&!Y&&te&&!Z&&(Z=!0,E.v+=Ae),!ne&&Y&&!te&&(E.v+=Ae*.5),ne=Y;let He=yt(E,0,{omega:Vt.recoilSpeed/Math.sqrt(_e),zeta:Math.min(Vt.recoilDamping,.999)},z);He&&Math.abs(E.x)<.006&&Math.abs(E.v)<.02&&(E.x=E.v=0,He=!1);let Kt=Pt(te,z,!1);return!te&&w.x<.004&&tt(),L=Re||Tt||He||Kt,te&&L&&N.length<1500&&(ve+=z,N.push({t:ve,open:w.x,bridge:k.x,rc:E.x,reveal:pt,snapped:Z,cross:0,calm:0,drop:0})),L},Pe={canvas:J,ctx:ue,dirty:!0,visible:!1,choices:s,pull:!0,grow:1,step:(z,re)=>{let te=Ze(),xe=re||te!==M&&se;M=te;let ie=Ee(z,xe);return Qe(z,xe)||ie},lens:z=>{z&&nn();let re=hn();if(!re||(lt(re),re.onPanel||re.grow&&re.parted&&ge))return null;let{a:te}=re,xe=a?Math.ceil(Math.abs(it.throw)*it.kick/(Math.sqrt(Math.max(it.weight,.1))*Math.max(it.swingSpeed,1))):0,ie=Math.ceil(Math.max(0,re.stretch.x-1)*te.width*.5),_e=Math.ceil(Math.max(0,re.stretch.y-1)*te.height*.5),Ae={L:Math.floor(te.left-hl-ie),T:Math.floor(te.top-hl-xe-_e),W:Math.ceil(te.width+2*(hl+ie))+1,H:Math.ceil(te.height*1.8+2*(hl+_e)+xe)+1},Re=re.sc*re.stretch.x,dt=re.sc*re.stretch.y;_t(J,"transform-origin",`${te.left+te.width/2-Ae.L}px ${te.top+te.height/2-Ae.T}px`),_t(J,"scale",Re===1&&dt===1?"":Re===dt?(1/Re).toFixed(6):`${(1/Re).toFixed(6)} ${(1/dt).toFixed(6)}`);let Tt=Sk;return _t(J,"clip-path",re.c&&ge&&!re.parted?`inset(${re.seam.top-Ae.T-Tt}px ${Ae.L+Ae.W-re.seam.right-Tt}px ${Ae.T+Ae.H-re.seam.bottom-Tt}px ${re.seam.left-Ae.L-Tt}px)`:""),{...tn(Ae,re,Me,ze,re.grow?re.card:0),reflection:qt(Ae,te.height),blob:re.parted?void 0:re.blob,...Ht(re,Ae),left:Ae.L-te.left-re.edge.hostLeft,top:Ae.T-te.top-re.edge.hostTop}},drawn:()=>{we||(we=!0,ce.dataset.glassReady="")},lost:()=>{we=!1,delete ce.dataset.glassReady,Pe.grow=1,delete ce.dataset.glassMorphing,u&&(u.dataset.glassOff=""),tt()}};d=Pe;let mt=()=>ce.matches(":disabled, [aria-disabled='true']"),ut=z=>{mt()||z.button>0||Ir.has(z)||(Q=!0,ct(z.clientX,z.clientY),ze())},ht=()=>{Q=!1,ze()},Je=null,At=z=>{if(Ir.has(z)||z.button!==0||z.pointerType==="touch"||!(z.target instanceof Element))return;let re=z.target.closest("[aria-haspopup]");!re||!ce.contains(re)||re.matches(":disabled, [data-disabled], [aria-disabled='true']")||re.getAttribute("aria-expanded")==="true"||Ze()||(z.stopPropagation(),Je={id:z.pointerId,control:re},ut(z))},Ut=z=>{let re=Je;if(!re||z.pointerId!==re.id||(Je=null,Q=!1,ze(),z.type!=="pointerup"||!(z.target instanceof Node)||!re.control.contains(z.target)))return;let te=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:z.pointerId,pointerType:z.pointerType,isPrimary:z.isPrimary,button:0,buttons:1,pressure:.5,width:z.width,height:z.height,clientX:z.clientX,clientY:z.clientY,screenX:z.screenX,screenY:z.screenY,ctrlKey:z.ctrlKey,shiftKey:z.shiftKey,altKey:z.altKey,metaKey:z.metaKey});Ir.add(te),re.control.dispatchEvent(te),ze()},sn=z=>{z.pointerType!=="mouse"||mt()||(j=!0,ze())},y=()=>{Q=j=!1,ze()},v=()=>{se=!0},q=()=>{se=!1};addEventListener("keydown",v,{capture:!0}),addEventListener("pointerdown",q,{capture:!0}),ce.addEventListener("pointerdown",At,{capture:!0}),addEventListener("pointerup",Ut,{capture:!0}),addEventListener("pointercancel",Ut,{capture:!0}),ce.addEventListener("pointerdown",ut),ce.addEventListener("pointerup",ht),ce.addEventListener("pointercancel",ht),ce.addEventListener("pointerenter",sn),ce.addEventListener("pointerleave",y);let U=new IntersectionObserver(([z])=>{Pe.visible=z.isIntersecting,ze()});U.observe(ce);let D=new ResizeObserver(ze);D.observe(ce);let ee=z=>{if(!(z.target instanceof Element))for(let re of[...De,Qt])re&&(re.scrolled=!0);d&&(d.repaint=!0),p&&(p.repaint=!0),be.wake()};return addEventListener("scroll",ee,{passive:!0,capture:!0}),be.add(Pe),()=>{removeEventListener("keydown",v,{capture:!0}),removeEventListener("pointerdown",q,{capture:!0}),ce.removeEventListener("pointerdown",At,{capture:!0}),removeEventListener("pointerup",Ut,{capture:!0}),removeEventListener("pointercancel",Ut,{capture:!0}),ce.removeEventListener("pointerdown",ut),ce.removeEventListener("pointerup",ht),ce.removeEventListener("pointercancel",ht),ce.removeEventListener("pointerenter",sn),ce.removeEventListener("pointerleave",y);for(let z of["--glass-sway-y","--glass-sway-sx","--glass-sway-sy","--glass-label","--glass-label-blur","--glass-lit"])ce.style.removeProperty(z);delete ce.dataset.glassAnchor,delete ce.dataset.glassMorphing,X(""),Q=j=!1,be.remove(Pe),ue.clearRect(0,0,J.width,J.height),U.disconnect(),D.disconnect(),removeEventListener("scroll",ee,{capture:!0});for(let z of De)clearTimeout(z.timer);delete ce.dataset.glassReady,delete ce.dataset.glassTone,d=null,c=null}},Qt=null;return{setTrigger:Zt,setPanel:(J,ce,ue)=>{let be=J?.parentElement,Me=J?.getContext("2d");if(!J||!be||!Me)return()=>{};let De=jn();if(!De)return be.dataset.glassOff="",()=>{};l=De,u=be,f=ce;let Ee=Qt=nv(),Pe={canvas:J,ctx:Me,dirty:!0,visible:be.hasAttribute("data-open"),choices:s,step:()=>L,lens:y=>{y&&nn();let v=hn();if(!v?.c||v.t<.004&&!Ze())return ge=!1,null;let{a:q,c:U}=v,D=Math.floor(Math.min(q.left,U.left)-id),ee=a?i*it.drop:0,z=Math.floor(Math.min(q.top,U.top)-id-Math.max(ee,0)),re={L:D,T:z,W:Math.ceil(Math.max(q.right,U.right)+id-D),H:Math.ceil(Math.max(q.bottom,U.bottom)+kk+Math.max(-ee,0)-z)},te=v.seam.left-D,xe=v.seam.top-z;if(_t(J,"clip-path",v.parted||v.morph?"":`path(evenodd,"M0 0H${re.W}V${re.H}H0Z M${te} ${xe}H${v.seam.right-D}V${v.seam.bottom-z}H${te}Z")`),ue&&v.blob){let Ae=v.body.cx+v.blob.x,Re=v.body.cy+v.blob.y;_t(ue,"inset",`${(Re-v.blob.hy-U.top-v.edge.top).toFixed(1)}px ${(U.right-Ae-v.blob.hx-v.edge.left).toFixed(1)}px ${(U.bottom-Re-v.blob.hy-v.edge.top).toFixed(1)}px ${(Ae-v.blob.hx-U.left-v.edge.left).toFixed(1)}px`),_t(ue,"border-radius",`${v.blob.r.toFixed(1)}px`),_t(ue,"opacity",v.out.toFixed(3))}let ie=v.parted&&v.blob&&!v.grow?{cx:v.body.cx+v.blob.x-re.L,cy:v.body.cy+v.blob.y-re.T,hx:v.blob.hx,hy:v.blob.hy,radius:v.blob.r,blob:void 0,glow:v.lit&&v.lit.blob?{...v.lit,x:v.lit.x-v.blob.x,y:v.lit.y-v.blob.y,halo:{around:"body",amount:v.out*v.lit.spill}}:void 0,screenX:v.body.cx+v.blob.x,screenY:v.body.cy+v.blob.y}:{},_e=!v.parted&&!v.morph&&d?d:void 0;return v.grow?{...tn(re,v,Ee,ze,v.card),...Ht(v,re),reflection:v.parted?void 0:qt(re,q.height),lightOf:_e,left:D-U.left-v.edge.left,top:z-U.top-v.edge.top}:{...tn(re,v,Ee,ze,v.parted?1:v.morph?v.card:0),...ie,lightOf:_e,left:D-U.left-v.edge.left,top:z-U.top-v.edge.top}},drawn:()=>{ge||(ge=!0,d&&(d.dirty=!0))},lost:()=>{be.dataset.glassOff=""}};p=Pe;let mt=y=>!!y&&!y.matches("[data-disabled], [aria-disabled='true']"),ut=y=>{y.button>0||!(y.target instanceof Element)||!mt(y.target.closest(Zb))||(ct(y.clientX,y.clientY,1,!0),ze())},ht=y=>{if(y.key!=="Enter"&&y.key!==" ")return;let v=document.activeElement?.closest(Zb)??be.querySelector(`${ld}[data-highlighted]`);if(!mt(v)||!be.contains(v))return;let q=v.getBoundingClientRect();ct(q.left+q.width/2,q.top+q.height/2,1,!0),ze()};be.addEventListener("pointerdown",ut),be.addEventListener("keydown",ht);let Je=/--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g,At=new MutationObserver(y=>{let v=(be.getAttribute("style")??"").replace(Je,"");if(y.every(q=>q.attributeName==="style")){y.some(q=>(q.oldValue??"").replace(Je,"")!==v)&&(d&&(d.repaint=!0),Pe.repaint=!0,De.wake());return}Ze()&&(Pe.visible=!0),ze()});At.observe(be,{attributes:!0,attributeOldValue:!0,attributeFilter:["data-open","data-closed","data-ending-style","data-side","style"]});let Ut=new ResizeObserver(ze);Ut.observe(be);let sn=new IntersectionObserver(([y])=>{Pe.visible=y.isIntersecting,ze()});return sn.observe(be),De.add(Pe),ze(),()=>{De.remove(Pe),be.removeEventListener("pointerdown",ut),be.removeEventListener("keydown",ht),Me.clearRect(0,0,J.width,J.height),At.disconnect(),Ut.disconnect(),sn.disconnect(),delete be.dataset.glassTone,p=null,clearTimeout(Ee.timer),Qt=null,ge=!1,u=null,f=null,ze()}},setTempo:J=>{r=J,c&&(J?c.dataset.glassTempo=J:delete c.dataset.glassTempo)}}}var MF=(0,or.createContext)(null),ov={position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0};function av({popup:e}){let t=(0,or.useRef)(null),n=(0,or.useRef)(null),r=(0,or.useRef)(null);return(0,or.useEffect)(()=>e.setPanel(t.current,n.current,r.current),[e]),(0,ar.jsxs)(ar.Fragment,{children:[(0,ar.jsx)("canvas",{ref:t,"aria-hidden":!0,style:ov}),(0,ar.jsx)("span",{ref:n,"aria-hidden":!0,"data-glass-hold":""}),(0,ar.jsx)("span",{ref:r,"aria-hidden":!0,"data-glass-card-shadow":""})]})}function sv({popup:e}){let t=(0,or.useRef)(null);return(0,or.useEffect)(()=>e.setTrigger(t.current),[e]),(0,ar.jsxs)(ar.Fragment,{children:[(0,ar.jsx)(vo,{}),(0,ar.jsx)("style",{href:"liquid-glass-popup",precedence:"default",children:Dk}),(0,ar.jsx)("canvas",{ref:t,"aria-hidden":!0,style:ov})]})}function iv({matchWidth:e=!1,opening:t="stretch",from:n="top",tempo:r}={}){let o=(0,or.useMemo)(()=>Ik(e,t,n),[e,t,n]);return o.setTempo(r),o}var Qn=require("react/jsx-runtime");function dd({label:e,options:t,value:n,defaultValue:r,onValueChange:o,placeholder:a,disabled:s,name:i,tempo:l,className:c=""}){let u=iv({matchWidth:!0,tempo:l});return(0,Qn.jsxs)(Ub,{...n!==void 0?{value:n}:{},...r!==void 0?{defaultValue:r}:{},onValueChange:p=>o?.(p??null),placeholder:a,disabled:s,name:i,children:[(0,Qn.jsxs)("div",{className:`flex w-64 flex-col gap-2 ${c}`,children:[(0,Qn.jsx)(Vb,{className:"text-sm font-medium text-neutral-900 dark:text-white",children:e}),(0,Qn.jsxs)(qb,{"data-glass-host":"",className:"flex h-12 w-full cursor-pointer items-center justify-between rounded-full border border-black/10 bg-white/60 pr-4 pl-5 text-[15px] font-medium text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",children:[(0,Qn.jsx)(sv,{popup:u}),(0,Qn.jsx)(ad,{}),(0,Qn.jsx)("svg",{"aria-hidden":!0,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:"size-4 shrink-0 opacity-60",children:(0,Qn.jsx)("path",{d:"m6 9 6 6 6-6"})})]})]}),(0,Qn.jsxs)(ml,{"data-glass-popup":"","data-glass-skip":"",sideOffset:12,className:"rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",children:[(0,Qn.jsx)(av,{popup:u}),(0,Qn.jsx)(Xb,{className:"max-h-72 overflow-y-auto rounded-[18px] outline-none",children:t.map((p,w)=>(0,Qn.jsx)(sd,{value:p.value,disabled:p.disabled,style:{"--glass-i":w},className:"relative flex h-10 cursor-pointer items-center rounded-2xl px-3.5 font-medium outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-black/8 data-[selected]:font-semibold dark:data-[highlighted]:bg-white/12",children:p.label},p.value))})]})]})}var zn=require("react");qr();var Gt=require("react/jsx-runtime"),hd=80,bl={speed:.6,from:.5,window:80},vl=hd*1.35/120,lv=.12,Nk=.2,Bk=.12,$k={omega:17,zeta:.8},zk=.2,Gk=.74,Wk=.043,_k=1.35,Hk=.8,Uk={omega:24,zeta:.32},Vk=.78,fd=16,qk=.75,Xk=1.15,Kk=.2,Yk=.6,jk="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",Zk=.8,Qk=6,wl="inset(8px 0 round 999px)",Jk=.9,eM=4200,fs={seconds:2,spread:2,reach:75},tM=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*fs.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},nM=.6,rM={omega:18,zeta:1},pd={omega:40,zeta:1},oM={omega:20,zeta:1},aM={omega:30,zeta:1},cv=.25,uv=4,sM=.75,iM=.09,dv=.12,lM=29,cM=18.7,uM=.99,dM={omega:13.4,zeta:1},fM={omega:22,zeta:.75},pM={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},gd={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},mM=[9.5,5.5,16,12,9.5,18.5],hM=[4.5,12.75,10.5,18.75,19.5,5.25],md=e=>{let t=mM.map((n,r)=>+Oe(n,hM[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},gM=()=>(0,Gt.jsx)("svg",{...gd,strokeWidth:"2.5","data-glass-spin":"",children:(0,Gt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function bd({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:o,errorLabel:a,threshold:s=.9,resetAfter:i=0,hint:l=!0,shimmer:c=!0,icon:u,size:f="md",fillClassName:d="bg-[#3291FF] text-white",fill:p=!0,mirror:w=!1,disabled:k=!1,className:E=""}){let b=pM[f],[m,x]=(0,zn.useState)("idle"),[C,g]=(0,zn.useState)(!1),[S,I]=(0,zn.useState)(!1),A=(0,zn.useRef)(null),B=(0,zn.useRef)(null),$=(0,zn.useRef)(null),T=(0,zn.useRef)(!0),O=(0,zn.useRef)(""),G=W=>{x("idle"),g(W),$.current?.unlock()},K=async()=>{I(!0),g(!1),x("pending");try{await t(),T.current&&x("success")}catch(W){T.current&&G(!0),n?.(W)}},_=C?a??e:e,V=c&&!C&&!k,P=(0,zn.useRef)({run:K,threshold:s,hint:l,disabled:k,state:m,fill:p,mirror:w,shimmers:V});P.current={run:K,threshold:s,hint:l,disabled:k,state:m,fill:p,mirror:w,shimmers:V},(0,zn.useEffect)(()=>(T.current=!0,()=>{T.current=!1}),[]),(0,zn.useEffect)(()=>$.current?.wake(),[m,V]),(0,zn.useEffect)(()=>{if(m!=="success"||!i)return;let W=setTimeout(()=>G(!1),i);return()=>clearTimeout(W)},[m,i]),(0,zn.useEffect)(()=>{let W=A.current,j=B.current,Q=j?.getContext("2d");if(!W||!j||!Q)return;let se=ye=>W.querySelector(`[data-glass-slide="${ye}"]`),M=se("track"),h=se("bed"),R=se("label"),L=se("fill"),Y=se("copy"),ne=se("status"),F=se("thumb"),Z=se("disc"),N=se("done"),ve=se("mark"),fe=se("glyph"),ge=se("spinner"),we=se("check");if(!M||!h||!R||!L||!Y||!ne||!F||!Z||!N||!ve||!ge||!we)return;let Se=ve.querySelector('[data-glass-slide="ink"]'),ke=we.querySelector("path"),We=jn(),Ye=window.matchMedia("(prefers-reduced-motion: reduce)"),St=0,ft=0,ae=0,Fe=0,Ze=1,tt=[1,1,1],pt=[.2,.57,1],at=[1,1,1],Xe="none",Mt=P.current.state!=="idle",Pt=Mt,kn=!1,_t=0,vn=0,wn=-1,pe=[],$e=0,Ie=0,ze=!1,ct=!1,Et="",Ve={x:0,v:0},Qe={x:0,v:0},qe=1,Ft=1,Xt=0,yn={x:0,v:0},hn=8,lt=8,tn=!1,qt="",Ht=!1,nn=!1,Zt={x:0,v:0},Qt={x:Mt?1:0,v:0},En={x:0,v:0},Mn={x:0,v:0},J={x:0,v:0},ce={x:0,v:0},ue={x:0,v:0},be={x:0,v:0},Me=P.current.state==="success",De="",Ee=!1,Pe=!1,mt=[],ut=()=>{let ye=se("band"),me=ye?.firstElementChild,Te=!!ye&&!!me&&P.current.shimmers&&ie.visible&&!Ee&&!Ye.matches;if(Te===Pe||(Pe=Te,mt.forEach(Le=>Le.cancel()),mt=[],!Te||!ye||!me))return;let Be=`translateX(${fs.reach}%)`,et=`translateX(${-fs.reach}%)`,st={duration:fs.seconds*1e3,iterations:1/0};mt=[ye.animate({transform:[et,Be]},st),me.animate({transform:[Be,et]},st)]},ht=null,Je=null,At="",Ut=()=>void(At=""),sn=(ye,me)=>{let Te=Pe?se("band"):null,Be=Te?.firstElementChild;if(!Te||!Be)return;let et=Be.getBoundingClientRect(),st=Te.getBoundingClientRect(),Le=Math.ceil(et.width),wt=Math.ceil(et.height),rt=(ht??=document.createElement("canvas")).getContext("2d"),Ge=(Je??=document.createElement("canvas")).getContext("2d");if(!rt||!Ge||!Le||!wt)return;let bt=Math.min(2,window.devicePixelRatio||1);ht.width=Math.ceil(Le*bt),ht.height=Math.ceil(wt*bt);let je=getComputedStyle(Be),vt=`${Le}|${wt}|${bt}|${Be.textContent}|${je.color}|${je.font}|${je.letterSpacing}|${je.textTransform}|${je.direction}|${document.documentElement.lang}`;vt!==At&&(At=vt,Je.width=ht.width,Je.height=ht.height,Ge.setTransform(bt,0,0,bt,0,0),Yn(Ge,Be,{origin:et})),rt.drawImage(Je,0,0),rt.setTransform(bt,0,0,bt,0,0);let Ct=st.left+st.width/2-et.left,gt=fs.spread*(Be.textContent??"").length,Rt=rt.createLinearGradient(Ct-gt,0,Ct+gt,0);if(Rt.addColorStop(0,"rgba(0,0,0,0)"),Rt.addColorStop(.5,"#000"),Rt.addColorStop(1,"rgba(0,0,0,0)"),rt.globalCompositeOperation="destination-in",rt.fillStyle=Rt,rt.fillRect(0,0,Le,wt),ye.save(),qt!=="hidden"){let Ln=L.getBoundingClientRect().right-me.left;ye.beginPath(),ye.rect(Ln,-1e4,2e4,2e4),ye.clip()}ye.globalAlpha=Number(R.style.opacity||1),ye.drawImage(ht,et.left-me.left,et.top-me.top,Le,wt),ye.restore()},y=()=>{if(St=W.offsetWidth,ft=W.offsetHeight,ae=F.offsetWidth,Fe=(ft-ae)/2,Ze=Math.max(1,St-ft),hn=Math.max(0,-h.offsetTop),lt=Math.max(0,Fe-L.offsetTop),W.style.setProperty("--glass-slide-ink",getComputedStyle(L).color),Y.style.width=`${St-ft}px`,Pt&&Xe==="none"&&(Ve.x=Qe.x=Ze),We){let ye=We.resolveColor(getComputedStyle(Z).backgroundColor);tt=[ye[0],ye[1],ye[2]];let me=We.resolveColor(getComputedStyle(N).backgroundColor);pt=[me[0],me[1],me[2]];let Te=We.resolveColor(ir(W.parentElement));at=[Te[0],Te[1],Te[2]]}},v=()=>{let ye=le(Ve.x/Ze),me=le(Qt.x),Te=me*Ze,Be=ae/2,et=Xe==="drag"?0:Math.max(0,-Ve.x),st=Math.min(Kk,Xk*et/ae),Le=Math.max(Ve.x,-(Fe+Be*st));Xt=Le;let wt=Math.min(0,Xt+Be*st),rt=Math.max(0,Qe.x-Te-wt),Ge=Math.max(0,Xt-Te-wt),bt=Ge-rt,je=12*ye,vt=le(Math.abs(Ve.v)/(22*ae)),Ct=Math.min(fd,qk*Math.min(Fe,Math.max(0,-Le))),gt=Math.min(fd,Vk*Math.max(0,Le-Ze));qe=(1+Nk*vt)*(1-st)*(1+dv*ue.x),Ft=(1-Bk*vt)*(1+Yk*st)*(1+dv*be.x),Z.style.scale=Math.abs(qe-1)>.004||Math.abs(Ft-1)>.004?`${qe.toFixed(3)} ${Ft.toFixed(3)}`:"";let Rt=String(+((1-.7*ye)*(1-kt(0,1/3,me))).toFixed(3)),Ln=Math.max(0,yn.x)*Wk*ft*(1+Hk*vt),Pn=_k*ae/2;F.style.translate=`${Xt.toFixed(2)}px`,M.style.left=`${(Te-Ct).toFixed(2)}px`,M.style.right=`${(-gt).toFixed(2)}px`,L.style.translate=`${(Te+wt).toFixed(2)}px`,L.style.width=`${(Math.max(rt,Ge)+ae).toFixed(2)}px`;let Gn=Ln*Zk;if(bt>.5||Gn>.02){let $t=rt+Be,Kn=Ge+Be,Jt=kr=>Gn*Math.exp(-(((kr-Kn)/Pn)**2)),Ce=Math.max(1,Math.round(($t-Be)/6)),Yt="",Nt="";for(let kr=0;kr<=Ce;kr++){let Hr=Be+($t-Be)*kr/Ce,ka=Jt(Hr);Yt+=`L${Hr.toFixed(1)} ${(lt-ka).toFixed(2)}`,Nt=`L${Hr.toFixed(1)} ${(lt+ae+ka).toFixed(2)}${Nt}`}let Ot=$t,Hn="",un="";if(bt>.5){let kr=Math.min(zk*bt,Gk*Be),Hr=($t+bt/2).toFixed(1),ka=(lt+kr).toFixed(2),zd=(lt+ae-kr).toFixed(2);Hn=`C${Hr} ${ka} ${Hr} ${ka} ${Kn.toFixed(1)} ${(lt-Jt(Kn)).toFixed(2)}`,un=`C${Hr} ${zd} ${Hr} ${zd} ${$t.toFixed(1)} ${(lt+ae+Jt($t)).toFixed(2)}`,Ot=Kn}let Fn=Jt(Be),Ho=Jt(Ot),Sa=kr=>`A${Be} ${(Be+kr).toFixed(2)} 0 0 1 `;L.style.clipPath=`path('M${Be} ${(lt-Fn).toFixed(2)}${Yt}${Hn}${Sa(Ho)}${Ot.toFixed(1)} ${(lt+ae+Ho).toFixed(2)}${un}${Nt}${Sa(Fn)}${Be} ${(lt-Fn).toFixed(2)}Z')`,tn=!0}else tn&&(L.style.clipPath=wl,tn=!1);let Jn=Math.max(rt,Ge)-.5,Sr=P.current.fill?Oe(ct?le(Zt.x):0,1,le(Jn/Qk)):0,gn=Sr<.01?"hidden":Sr>.99?"":String(+Sr.toFixed(3));gn!==qt&&(qt=gn,L.style.visibility=gn==="hidden"?"hidden":"",L.style.opacity=gn==="hidden"?"":gn);let Lt=St-Te+Ct+gt;if(Ln>.02&&Lt-ft>1){let $t=ft/2,Kn=Fe+Xt+ae/2-Te+Ct,Jt=Fn=>Ln*Math.exp(-(((Fn-Kn)/Pn)**2)),Ce=Math.max(2,Math.round((Lt-ft)/6)),Yt="",Nt="";for(let Fn=0;Fn<=Ce;Fn++){let Ho=$t+(Lt-ft)*Fn/Ce,Sa=Jt(Ho);Yt+=`L${Ho.toFixed(1)} ${(hn-Sa).toFixed(2)}`,Nt=`L${Ho.toFixed(1)} ${(hn+ft+Sa).toFixed(2)}${Nt}`}let Ot=Jt($t),Hn=Jt(Lt-$t),un=Fn=>`A${$t} ${($t+Fn).toFixed(2)} 0 0 1 `;h.style.clipPath=`path('M${$t} ${(hn-Ot).toFixed(2)}${Yt}${un(Hn)}${(Lt-$t).toFixed(1)} ${(hn+ft+Hn).toFixed(2)}${Nt}${un(Ot)}${$t} ${(hn-Ot).toFixed(2)}Z')`,nn=!0}else nn&&(h.style.clipPath=wl,nn=!1);R.style.translate=`${je.toFixed(2)}px`,R.style.opacity=Rt,Ee=+Rt<.01,Y.style.translate=`${(je-Te-wt).toFixed(2)}px`,Y.style.opacity=Rt,ne.style.opacity=String(+kt(.5,1,me).toFixed(3));let Wn=+le(En.x).toFixed(3),_n=+le(Mn.x).toFixed(3),Xn=+le(J.x).toFixed(3),Tn=+le(ce.x).toFixed(3),cn=`${Wn} ${_n} ${Xn} ${Tn} ${ct}`;if(cn!==De){if(De=cn,N.style.opacity=ct?"0":String(+Math.sqrt(_n).toFixed(3)),h.style.opacity=_n>0?String(+(1-_n).toFixed(3)):"",Z.style.opacity=_n>0&&!ct?String(+(1-_n).toFixed(3)):"",ve.style.opacity=String(+((1-Wn)*(1-Tn)).toFixed(3)),ge.style.opacity=String(Wn),we.style.opacity=String(+((1-Wn)*Tn).toFixed(3)),Se&&ke){let $t=md(Xn);Se.setAttribute("d",$t),ke.setAttribute("d",$t)}else if(fe){let $t=Tn>0&&Tn<1;fe.style.scale=$t?String(+Oe(1,cv,Tn).toFixed(3)):"",fe.style.filter=$t?`blur(${+(uv*Tn).toFixed(2)}px)`:"",we.style.scale=$t?String(+Oe(cv,1,Tn).toFixed(3)):"",we.style.filter=$t?`blur(${+(uv*(1-Tn)).toFixed(2)}px)`:""}}let on=String(Math.round(ye*100));on!==Et&&W.setAttribute("aria-valuenow",Et=on)},q=()=>{ct&&(ct=!1,Zt.x=Zt.v=0,delete W.dataset.glassMoving,delete W.dataset.glassTraveling,ie.dirty=!0)},U=()=>{ct||!We||!ie.visible||Ye.matches||(y(),ct=!0)},D=()=>{Mt=!0,Xe="none",W.style.cursor=""},ee=(ye,me)=>{let Te=Mt?Ze:0;Xe==="drag"?Te=_t<0?Fe*_t/(ae/2-_t):Math.min(_t,Ze):Xe==="keys"?Te=Ie*Ze:Xe==="hold"&&($e=me?1:Math.min(1,$e+ye/Jk),Te=$e*Ze,$e>=1&&D());let Be=!1;if(me)Ve.x=Qe.x=Te,Ve.v=Qe.v=yn.x=yn.v=0,q();else{let gt=Xe==="drag"||Xe==="hold";Xe!=="none"&&(Ht=!1);let Rt=yt(Ve,Te,gt?dn.drag:Ht?fM:dn.slide,ye);Rt||(Ht=!1);let Ln=ct&&(gt||Math.abs(Ve.x-Te)>ae*.06),Pn=ct&&yt(Zt,Ln?1:0,dn.press,ye);if(ct){let Sr=Mt&&Xe==="none"&&!P.current.fill&&Zt.x>.5;!Ln&&!Sr?delete W.dataset.glassTraveling:"glassMoving"in W.dataset&&(W.dataset.glassTraveling="")}let Gn=yt(Qe,Ve.x,$k,ye),Jn=yt(yn,gt?1:0,Uk,ye);Be=Rt||Pn||Gn||Jn}Mt&&!Pt&&!kn&&Math.abs(Ve.x-Ze)<=ae*.06&&(Pt=!0,ze=!0,P.current.run());let et=Pt?1:0,st=!1;me?(Qt.x=et,Qt.v=0):st=yt(Qt,et,dM,ye);let Le=!1;kn&&Qt.x<=iM&&(kn=Mt=!1,Le=Ht=!0);let wt=P.current.state,rt=wt==="success"&&Xe==="none"&&Qt.x>uM;rt&&!Me&&!me&&(ue.v+=lM,be.v+=cM,We?.light(ie,{on:Z,press:!0,brief:!0})),Me=rt;let Ge=wt==="pending"&&Qt.x>nM?1:0,bt=rt||wt!=="success"&&Mn.x>.5&&Qt.x>sM?1:0,je=rt?1:0,vt=!1;if(me)En.x=Ge,Mn.x=ce.x=bt,J.x=je,ue.x=be.x=0,En.v=Mn.v=J.v=ce.v=ue.v=be.v=0;else{let gt=yt(En,Ge,Ge?rM:pd,ye),Rt=yt(Mn,bt,pd,ye),Ln=yt(J,je,oM,ye),Pn=yt(ce,bt,Se?pd:aM,ye),Gn=yt(ue,0,dn.hoverX,ye),Jn=yt(be,0,dn.hoverY,ye);vt=gt||Rt||Ln||Pn||Gn||Jn}v(),ut();let Ct=Pe&&ct&&Zt.x>.05;return Be||st||vt||Le||Ct||Xe==="hold"&&!me},z=0,re=0,te=ye=>{z=0;let me=re?Math.min((ye-re)/1e3,1/30):1/60;re=ye,ee(me,Ye.matches)?z=requestAnimationFrame(te):re=0},xe=()=>{We?We.wake():z||(z=requestAnimationFrame(te))},ie={canvas:j,ctx:Q,dirty:!1,visible:!1,step:ee,lens:ye=>{if(!ct||!We)return null;ye&&(y(),Ut());let me=le(Zt.x,-.12,1.15),Te=le(Zt.x),Be=1-Te,et=P.current.state!=="idle"?72:0,st=Math.round(ae*.75+12)+fd+et,Le=Math.round(ae*.3+6)+et,wt=Math.round(ae*1.1+8)+et,rt=W.getBoundingClientRect(),Ge=Fe+Xt+ae/2,bt=We;return{left:-st,top:-Le,width:St+2*st,height:ft+Le+wt,unit:ae/hd,cx:st+Ge,cy:Le+ft/2,hx:ae/2*(1+lv*me)*qe,hy:ae/2*(1+lv*me)*Ft,radius:999,bodyX:0,bevel:Oe(hd*.42,62*vl,Te),shadow:.12*Oe(.55,1,Te),shadowSoftness:34*vl*Oe(.6,1,Te),shadowOffset:22*vl*Oe(.5,1,Te),strength:1,color:br(tt,pt,le(Mn.x)),surface:at,edgeClear:0,refraction:{paint:je=>{je.translate(st,Le),Yn(je,W,{origin:rt,skip:vt=>vt===j||vt===F||vt.dataset.glassSlide==="band",onStale:()=>{ie.dirty=!0,bt.wake()}}),sn(je,rt)},refract:Oe(6,37,Te)*vl*Oe(.06,1,Te),magnify:.12*Te,dispersion:.12*Te,blurCenter:Oe(.35,4,Be),blurEdge:Oe(2.2,4,Be),frost:Be,part:!0},cursorLight:!0,pointerLight:!0,reflection:P.current.mirror?{height:ae,paint:(je,vt)=>{Vr(je,document.body,{left:rt.left-st,top:rt.top-Le,width:St+2*st,height:ft+Le+wt},vt,{skip:Ct=>Ct===j||Ct===F||Ct.hasAttribute("data-glass-skip"),onStale:()=>{ie.dirty=!0,bt.wake()}})}}:void 0,screenX:rt.left+Ge,screenY:rt.top+ft/2}},drawn:()=>{!ct||"glassMoving"in W.dataset||(W.dataset.glassMoving="",(Xe!=="none"||Zt.x>.05)&&(W.dataset.glassTraveling=""))},lost:()=>{We=null,q(),xe()}},_e=()=>!Mt&&!P.current.disabled&&P.current.state==="idle",Ae=ye=>ye.clientX-W.getBoundingClientRect().left,Re=ye=>{if(Xe!=="drag"||ye.pointerId!==wn)return;_t=Ae(ye)-vn;let me=ye.timeStamp;for(pe.push({x:_t,t:me});pe.length>2&&me-pe[0].t>bl.window;)pe.shift();_t>=Ze&&D(),xe()},dt=ye=>{if(Xe!=="drag"||ye.pointerId!==wn)return;wn=-1,W.style.cursor="";let me=le(_t,0,Ze)/Ze,Te=pe[0],Be=Te&&ye.timeStamp-Te.t>0&&ye.timeStamp-Te.t<=bl.window*2?(_t-Te.x)/(ye.timeStamp-Te.t):0;pe=[],ye.type==="pointerup"&&(me>=P.current.threshold||me>=bl.from&&Be>=bl.speed)?D():Xe="none",xe()},Tt=ye=>{if(ye.button!==0||Xe==="drag"||!_e())return;let me=Ae(ye),Te=Fe+Ve.x;if(!(me<Te-10||me>Te+ae+10)){ze=!0,Xe="drag",wn=ye.pointerId,vn=me-Ve.x,_t=Ve.x,pe=[{x:Ve.x,t:ye.timeStamp}];try{W.setPointerCapture(ye.pointerId)}catch{}W.style.cursor="grabbing",U(),xe()}},He=ye=>{if(!_e())return;let me=ye.key,Te=me==="ArrowRight"||me==="ArrowUp"?.1:me==="ArrowLeft"||me==="ArrowDown"?-.1:me==="PageUp"?.25:me==="PageDown"?-.25:0,Be=me===" "||me==="Enter";!Te&&!Be&&me!=="Home"&&me!=="End"||(ye.preventDefault(),!(Xe==="drag"||Be&&ye.repeat)&&(ze=!0,Be?(Xe="hold",$e=le(Ve.x/Ze)):(Ie=me==="Home"?0:me==="End"?1:le((Xe==="keys"?Ie:0)+Te),Xe="keys",Ie>=.999?D():Ie<=.001&&(Xe="none")),U(),xe()))},Kt=()=>{Xe!=="hold"&&Xe!=="keys"||(Xe="none",xe())},Ne=ye=>{Xe==="hold"&&(ye.key===" "||ye.key==="Enter")&&Kt()};$.current={unlock:()=>{Mt&&(Pt=!1,kn=!0,Xe="none",xe())},wake:()=>{ut(),xe()}},W.addEventListener("pointerdown",Tt),W.addEventListener("pointermove",Re),W.addEventListener("pointerup",dt),W.addEventListener("pointercancel",dt),W.addEventListener("keydown",He),W.addEventListener("keyup",Ne),W.addEventListener("blur",Kt);let Ke=new IntersectionObserver(([ye])=>{ie.visible=ye.isIntersecting,ie.visible&&(U(),ie.dirty=!0,xe()),ut()});Ke.observe(W);let ot=new ResizeObserver(()=>{y(),v(),ct&&(ie.dirty=!0),xe()});ot.observe(W),document.fonts?.addEventListener("loadingdone",Ut);let Ue=setInterval(()=>{ze||!P.current.hint||!_e()||Xe!=="none"||!ie.visible||Ye.matches||document.hidden||(Ve.v=8*ae,xe())},eM);return y(),v(),We?.add(ie),()=>{We?.remove(ie),cancelAnimationFrame(z),clearInterval(Ue),mt.forEach(ye=>ye.cancel()),Q.clearRect(0,0,j.width,j.height),Ke.disconnect(),ot.disconnect(),document.fonts?.removeEventListener("loadingdone",Ut),W.removeEventListener("pointerdown",Tt),W.removeEventListener("pointermove",Re),W.removeEventListener("pointerup",dt),W.removeEventListener("pointercancel",dt),W.removeEventListener("keydown",He),W.removeEventListener("keyup",Ne),W.removeEventListener("blur",Kt),W.style.cursor="",delete W.dataset.glassMoving,delete W.dataset.glassTraveling,W.style.removeProperty("--glass-slide-ink"),$.current=null}},[]);let X=S?{"data-glass-in":""}:{},H=m==="pending"?r??"":m==="success"?o??"":"";H&&(O.current=H);let de="absolute flex items-center justify-center overflow-hidden px-2",he="absolute inset-0 flex items-center justify-center opacity-0";return(0,Gt.jsxs)("div",{ref:A,role:"slider",tabIndex:k?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":m==="idle"?0:100,"aria-valuetext":H||void 0,"aria-busy":m==="pending","aria-disabled":k||m!=="idle"||void 0,"data-glass-host":"","data-state":m,"data-disabled":k?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${b.host} ${E}`,children:[(0,Gt.jsx)(vo,{}),(0,Gt.jsx)("canvas",{ref:B,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,Gt.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,Gt.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:wl}}),(0,Gt.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${d}`}),(0,Gt.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,Gt.jsx)("span",{...X,children:O.current},O.current)})]}),(0,Gt.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${de} inset-y-0 right-0 ${b.label} ${C?"text-red-600 dark:text-red-400":""}`,children:V?(0,Gt.jsxs)("span",{className:"relative",children:[(0,Gt.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:_}),(0,Gt.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:tM(_.length),children:(0,Gt.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:_})})]}):_}),(0,Gt.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${b.fill} ${d}`,style:{clipPath:wl},children:(0,Gt.jsx)("span",{"data-glass-slide":"copy",className:`${de} top-1 ${b.copy}`,children:_})}),(0,Gt.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${p?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${b.thumb}`,children:[(0,Gt.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,Gt.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${w?jk:""}`,children:(0,Gt.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:u??(0,Gt.jsx)("svg",{...gd,strokeWidth:"2.25",children:(0,Gt.jsx)("path",{"data-glass-slide":"ink",d:md(0)})})})}),(0,Gt.jsx)("span",{"data-glass-slide":"spinner",className:he,children:(0,Gt.jsx)(gM,{})}),(0,Gt.jsx)("span",{"data-glass-slide":"check",className:`${he} text-[color:var(--glass-slide-ink)]`,children:(0,Gt.jsx)("svg",{...gd,strokeWidth:u?2.5:2.25,children:(0,Gt.jsx)("path",{d:md(1)})})})]}),(0,Gt.jsx)("span",{role:"status",className:"sr-only",children:H||(C?a??"":"")})]})}function yl(e){let t="";for(let n in e){let r=e[n];r!==void 0&&(t+=`${t?";":""}${n}:${r}`)}return t}Su();Br();Un();function fv(e,{orientation:t="horizontal",dir:n="ltr",arrows:r="all"}={}){if(eo(e))return null;if(e.key==="Home")return{bound:"min"};if(e.key==="End")return{bound:"max"};if(e.key==="PageUp"||e.key==="PageDown")return{direction:e.key==="PageUp"?1:-1,size:"large"};let o=n==="rtl"&&t==="horizontal"?-1:1,a=r==="horizontal"?0:e.key==="ArrowUp"?1:e.key==="ArrowDown"?-1:0,s=r==="vertical"?0:e.key==="ArrowRight"?o:e.key==="ArrowLeft"?-o:0,i=a||s;return i?{direction:i,size:e.shiftKey?"large":e.altKey?"small":"step"}:null}function xl(e,t,n){return vd(t>0?e[t-1]:void 0,e[t+1],n)}function vd(e,t,n){let r=n.minStepsBetweenThumbs*n.step,o=tl(n),a=Vn(e===void 0?n.min:e+r,n.min,o),s=Vn(t===void 0?o:t-r,a,o);return{lower:a,upper:s}}function ga(e,t,n,r){let{lower:o,upper:a}=xl(e,t,r),s=Vn(Iu(n,r),o,a);if(s===e[t])return e;let i=e.slice();return i[t]=s,i}function pv(e,t){return e.map(n=>Vn(n,t.min,t.max)).sort((n,r)=>n-r)}function mv(e,{shiftKey:t=!1,rtl:n=!1,orientation:r="horizontal"}={},o,a,s){let i=fv({key:e,shiftKey:t},{orientation:r,dir:n?"rtl":"ltr"});return i?"bound"in i?i.bound==="min"?a.lower:a.upper:D0(o,i,s):null}function hv(e,t){let n=0;for(let o=1;o<e.length;o++)Math.abs(e[o]-t)<Math.abs(e[n]-t)&&(n=o);let r=wd(e,n);return r.length===1?{index:n,stack:r}:t<e[n]?{index:r[0],stack:r}:t>e[n]?{index:r[r.length-1],stack:r}:{index:null,stack:r}}function wd(e,t){let n=[];for(let r=0;r<e.length;r++)e[r]===e[t]&&n.push(r);return n}function gv(e,t){return t<0?e[0]:e[e.length-1]}function ps(e,t){return t.max>t.min?bM((Vn(e,t.min,t.max)-t.min)/(t.max-t.min)*100):0}function bM(e){return Math.round(e*1e4)/1e4}function bv(e,t,{rtl:n=!1,vertical:r=!1}={}){let o=r?(t.top+t.height-e.y)/t.height:n?(t.left+t.width-e.x)/t.width:(e.x-t.left)/t.width;return Number.isFinite(o)?Vn(o,0,1):0}function vv(e,t){return t.min+Vn(e,0,1)*(t.max-t.min)}var yd=e=>zt(e)||e.readOnly,mo=e=>Array.isArray(e)?e:[e];function Sd(e){let t={};return mo(e).forEach((n,r)=>t[r]=n),t}function vM(e,t){return Array.isArray(t)?e[t.length]===void 0&&t.every((n,r)=>Object.is(e[r],n)):Object.is(e[0],t)&&e[1]===void 0}var xd=(e,t)=>Array.isArray(t)?e:e[0];function ba(e){return{min:e.min,max:e.max,step:e.step,largeStep:e.largeStep,minStepsBetweenThumbs:e.minStepsBetweenThumbs}}function kd(e){let t=e.min??0,n=e.max??100,r=e.step&&e.step>0?e.step:1;return{min:t,max:n,step:r}}function _o(e,t){let n=kd(t);return Array.isArray(e)?pv(e,n):Vn(e,n.min,n.max)}function Md(e){let t=kd(e);return{...t,largeStep:e.largeStep??t.step*10,minStepsBetweenThumbs:e.minStepsBetweenThumbs??0,orientation:km(e.orientation,"horizontal"),disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,format:e.format,locale:e.locale}}function Ed(e,t){let n=typeof t.format=="function"?t.format:$0(t.format,t.step);return z0(e,Ha(t),n)}function wM(e){return e.join("/")}function ms(e){return Array.isArray(e.value)?wM(e.value):String(e.value)}function yM(e){let{store:t,options:n,element:r}=e,o=oo(e),a=dm(e),s=Lg(e.onDestroy),i,l,c=()=>ba(t.get()),u=()=>mo(t.get().value),f=()=>{let m=r("root");return ur(m)?m:r("input")};function d(m,x,C,g,S=!0){if(m===u())return!1;let I=o("value",xd(m,t.get().value),{reason:x,event:C,thumb:g});return I&&(g!==null&&t.set({last:g}),S&&Fa(f(),["input"])),I}function p(m,x,C,g=null,S=!0){let I=t.get().value;an(m,I)||(a("value",I,{reason:x,event:C,thumb:g}),S&&Fa(f(),["change"]))}let w=m=>r("thumb-input",String(m));function k(m,x,C){let g=mo(_o(m,n())),S=g.reduce((I,A,B)=>ga(I,B,A,c()),g);return an(S,u())?!1:o("value",xd(S.slice(),t.get().value),{reason:x,event:C,thumb:null})}let E={getValue:()=>t.get().value,setValue:(m,{reason:x="imperative",event:C}={})=>!yd(t.get())&&k(m,x,C),focus:(m=0)=>w(m)?.focus(),internal:{press(m,x){if(!s.accepts(m)||yd(t.get())||i)return;let C=(r("track")??x).getBoundingClientRect(),g=Ao(x),S=t.get().orientation==="vertical",I=(T,O)=>vv(bv({x:T,y:O},C,{rtl:g,vertical:S}),c()),A=m.target.closest('[data-slot="slider-thumb"]'),B=A&&x.contains(A)?Number(A.getAttribute("data-index")??0):null;m.preventDefault();let $=E.internal.begin(I(m.clientX,m.clientY),B,m);w($)?.focus({preventScroll:!0}),s.start(x,m,{onMove:T=>E.internal.move(I(T.x,T.y),T.event),onEnd:T=>E.internal.end(T)})},begin(m,x,C){let g=t.get().value,S,I,A=0;x!==null?(I=wd(u(),x),S=I.length>1?null:x,A=m-u()[x]):({index:S,stack:I}=hv(u(),m),S!==null&&d(ga(u(),S,m,c()),"track-press",C,S));let B=S??I[0];return i={index:S,stack:I,offset:A,start:g,reason:"track-press",event:C},t.set({active:B}),B},move(m,x){if(!i)return;let C=m-i.offset;if(i.index===null){let g=Math.sign(C-u()[i.stack[0]]);if(g===0)return;i.index=gv(i.stack,g),w(i.index)?.focus({preventScroll:!0}),t.set({active:i.index})}d(ga(u(),i.index,C,c()),"drag",x,i.index)&&(i.reason="drag",i.event=x)},end(m){let x=i;i=void 0,t.set({active:null}),x&&p(x.start,x.reason,m,x.index)},adjust(m,x,C){if(t.get().readOnly)return;let g=t.get().value;d(ga(u(),m,x,c()),"accessibility-adjust",C,m,!1),p(g,"accessibility-adjust",C,m,!1)},keydown(m,x,C){let g=t.get();if(zt(g))return;let S=u()[x]??g.min,I=mv(m.key,{shiftKey:m.shiftKey,rtl:Ao(C),orientation:g.orientation},S,xl(u(),x,c()),c());I!==null&&(m.preventDefault(),!g.readOnly&&(l??={start:g.value,thumb:x},l.event=m,d(ga(u(),x,I,c()),"step-key",m,x)))},commitKeys(m){if(!l)return;let{start:x,thumb:C,event:g}=l;l=void 0,p(x,"step-key",m??g,C)},reset(){zs(n().value,n().defaultValue)||o("value",t.get().initial,{reason:"reset",thumb:null})},restore(m){let x=nl(m);x&&k(xd(x,t.get().value),"restore")},setFormDisabled(m){t.set({formDisabled:m})},submitted:()=>t.get().name===void 0?null:ms(t.get()),syncInput(m,x){let{lower:C,upper:g}=xl(u(),x,c()),S=String(C),I=String(g),A=String(u()[x]??t.get().min);m.min!==S&&(m.min=S),m.max!==I&&(m.max=I),m.value!==A&&(m.value=A)}}};Zr(e,["value"],(m,x,C)=>{let{min:g,max:S}=kd(C);if(C.value!==void 0||!(g<=S))return;let I=_o(x.value,C);if(!an(I,x.value))return{value:I}});let b={value:t.get().value,thumbValues:t.get().thumbValues};return Ys(e,["thumbValues"],({value:m})=>{if(!vM(Eo(t).thumbValues,m))return an(m,b.value)||(b={value:m,thumbValues:Sd(m)}),{thumbValues:b.thumbValues}}),t.subscribe(()=>{!i||!yd(t.get())||(s.cancel(),E.internal.end())}),E}var wv=yM;function yv(e){let t=e===null?null:nl(e);if(t)return t.length===1?t[0]:t}function hs(e){return{value:e.value,...Sv(e)}}function Sv(e){return{disabled:zt(e),readOnly:e.readOnly,required:e.required,dragging:e.active!==null,orientation:e.orientation}}var Td=(e,t)=>e.thumbValues[t]??e.min;function va(e){return{"data-orientation":e.orientation,"data-disabled":zt(e)?"":void 0,"data-readonly":e.readOnly?"":void 0,"data-required":e.required?"":void 0,"data-dragging":e.active!==null?"":void 0}}function xM(e,t,n){n||=0;let r=e.orientation==="vertical";return yl({position:"absolute",...r?{bottom:`${n}%`,left:"50%",translate:"-50% 50%"}:{"inset-inline":`calc(${n}% - 50%) calc(50% - ${n}%)`,"margin-inline":"auto","justify-self":"center",top:"50%",translate:"0 -50%"},"z-index":e.active===t?2:e.last===t?1:void 0,"--slider-thumb-position":`${n}%`})}function SM(e){let t=ba(e),n=mo(e.value),r=n.length>1?ps(n[0],t):0,o=ps(n[n.length-1],t),a=Math.round((o-r)*1e4)/1e4,s=e.orientation==="vertical";return yl({position:"absolute",[s?"bottom":"inset-inline-start"]:`${r}%`,[s?"height":"width"]:`${a}%`,...s?{left:0,right:0}:{top:0,bottom:0},"--slider-indicator-start":`${r}%`,"--slider-indicator-size":`${a}%`})}var kM=yl({position:"absolute",inset:0,width:"100%",height:"100%",margin:0,padding:0,border:0,opacity:0,overflow:"hidden","clip-path":"inset(50%)","white-space":"nowrap","pointer-events":"none"}),xv=(e,t,n)=>n===0&&e.thumbInputId||`${t}-thumb-${n}`,MM=wr({name:"slider",options:{value:yv,defaultValue:yv,onValueChange:"callback",onValueCommit:"callback",min:"number",max:"number",step:"number",largeStep:"number",minStepsBetweenThumbs:"number",orientation:"string",disabled:"boolean",readOnly:"boolean",required:"boolean",name:"string",form:"string",format:"value",locale:"string",controller:"value",thumbInputId:"string"},state:e=>{let t=_o(e.value??e.defaultValue??e.min??0,e);return{...Md(e),value:t,initial:_o(e.defaultValue??t,e),formDisabled:!1,pageLocale:null,active:null,last:null,thumbValues:Sd(t),thumbInputId:e.thumbInputId??null}},sync:e=>({...Md(e),...e.defaultValue===void 0?{}:{initial:_o(e.defaultValue,e)},...e.value===void 0?{}:{value:_o(e.value,e)},...e.thumbInputId===void 0?{}:{thumbInputId:e.thumbInputId}}),commits:["value"],api:wv,slots:e=>({root:e({role:"group",state:hs,attrs:(t,{id:n})=>({id:t.thumbInputId&&mo(t.value).length>1?`${n}-group`:void 0,...va(t)}),bind:(t,{api:n,store:r})=>(hi(t,o=>r.set({pageLocale:o})),_s(t,{value:n.internal.submitted,state:()=>ms(r.get()),restore:n.internal.restore,valueMissing:()=>!1,message:()=>"",anchor:()=>t.querySelector('[data-slot="slider-thumb-input"]')??t,focus:()=>n.focus(),reset:n.internal.reset,disabled:n.internal.setFormDisabled,subscribe:r.subscribe}))}),control:e({state:hs,attrs:t=>({...va(t),style:"touch-action:none"}),on:{pointerdown:(t,{api:n,el:r})=>r&&n.internal.press(t,r)}}),track:e({state:hs,attrs:t=>({...va(t),style:"position:relative"})}),indicator:e({state:hs,attrs:t=>({...va(t),style:SM(t)})}),thumb:e({props:{index:"number"},selects:za({value:[],thumbValues:({props:t})=>[String(t.index??0)],last:({props:t})=>[t.index??0]}),state:(t,{props:n})=>{let r=n.index??0,o=Td(t,r);return{...Sv(t),index:r,thumbValue:o,percent:ps(o,ba(t))}},attrs:(t,{props:n})=>{let r=n.index??0,o=ps(Td(t,r),ba(t));return{...va(t),"data-index":String(r),"data-dragging":t.active===r?"":void 0,style:xM(t,r,o)}}}),"thumb-input":e({role:"slider",focus:"native",keys:["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","shift+ArrowUp","shift+ArrowDown","shift+ArrowLeft","shift+ArrowRight","PageUp","PageDown","Home","End"],props:{index:{kind:"number",from:"thumb"}},selects:za({value:[],thumbValues:({props:t})=>{let n=t.index??0;return[String(n-1),String(n),String(n+1)]},active:[],last:[]}),attrs:(t,{id:n,props:r})=>{let o=r.index??0,a=Td(t,o),{lower:s,upper:i}=vd(t.thumbValues[o-1],t.thumbValues[o+1],ba(t));return{type:"range",id:xv(t,n,o),min:String(s),max:String(i),step:String(t.step),value:String(a),"aria-valuenow":void 0,"aria-valuetext":Ed(a,t),"aria-orientation":t.orientation,disabled:zt(t)?"":void 0,"aria-readonly":t.readOnly?"true":void 0,"data-disabled":zt(t)?"":void 0,"data-readonly":t.readOnly?"":void 0,style:kM}},on:{keydown:(t,{api:n,el:r,props:o})=>r&&n.internal.keydown(t,o.index??0,r),keyup:(t,{api:n})=>n.internal.commitKeys(t),focusout:(t,{api:n})=>n.internal.commitKeys(),input:(t,{api:n,el:r,props:o})=>{let a=r;n.internal.adjust(o.index??0,a.valueAsNumber,t),n.internal.syncInput(a,o.index??0)}},bind:(t,n)=>{let{api:r,props:o}=n,a=t,s=o.index??0,i=()=>r.internal.syncInput(a,s);i();let l=[ro(n,i)];return()=>l.forEach(c=>c())}}),value:e({role:"status",state:t=>({...hs(t),text:mo(t.value).map(n=>Ed(n,t)).join(" \u2013 ")}),attrs:(t,{id:n})=>({for:mo(t.value).map((r,o)=>xv(t,n,o)).join(" "),"aria-live":"off",...va(t)})}),input:e({attrs:t=>({type:"hidden",name:t.name,value:ms(t),form:t.form,disabled:t.disabled?"":void 0}),bind:(t,{api:n,store:r})=>Ws(t,{value:()=>ms(r.get()),subscribe:r.subscribe,focus:()=>n.focus(),reset:n.internal.reset,disabled:n.internal.setFormDisabled})})}),agent:{actions:["setValue"]}}),wa=MM;var ya=Or(require("react"),1);var _r=require("react/jsx-runtime"),Cd=pa(wa,{control:"div",track:"div",indicator:"div",value:"output"}),kv=ya.createContext(null);function EM(e){let t=ya.useContext(kv);if(!t)throw new Error(`${e} must be used inside <Slider>.`);return t}function Mv(e,t){return n=>(0,_r.jsxs)(_r.Fragment,{children:[typeof e=="function"?e(n):e,t]})}function Ev({value:e,defaultValue:t,onValueChange:n,onValueCommit:r,min:o,max:a,step:s,largeStep:i,minStepsBetweenThumbs:l,orientation:c,disabled:u,readOnly:f,required:d,name:p,form:w,format:k,locale:E,controller:b,debug:m,render:x,children:C,...g}){let S=$o(),I=mb(),A=fr(wa,{value:e,defaultValue:t,onValueChange:n,onValueCommit:r,min:o,max:a,step:s,largeStep:i,minStepsBetweenThumbs:l,orientation:c,disabled:u||S?.disabled,readOnly:f,required:d,name:p??S?.name,form:w,format:k,locale:E,controller:b,debug:m,thumbInputId:I}),B=e??t,$=Array.isArray(B)&&B.length>1,T=ya.useMemo(()=>os(A,{field:$?null:S}),[A,$,S]),O={...g,children:Mv(C,(0,_r.jsx)(TM,{})),render:zo($?S:null,"div",x)};return(0,_r.jsx)(kv.Provider,{value:T,children:pn(A,"root",{},O)})}function TM(){return pn(wa,"input",{},{},"input")}var fO=Cd.Control,Tv=Cd.Track,pO=Cd.Indicator;function Cv({index:e=0,children:t,"aria-label":n,"aria-labelledby":r,"aria-describedby":o,...a}){let s={index:e,id:String(e)},i=(0,_r.jsx)(CM,{...s,"aria-label":n,"aria-labelledby":r,"aria-describedby":o});return pn(wa,"thumb",s,{...a,children:Mv(t,i)})}function CM({index:e,id:t,...n}){let{field:r}=EM("SliderThumb");return pn(wa,"thumb-input",{index:e,id:t},{...n,render:a=>{let{value:s,...i}=r?r.props(a):a;return(0,_r.jsx)("input",{...i,defaultValue:s})}},"input")}var Dd=require("react");function Rv(e,t,n,r,o,a){let s=Math.max(0,Math.min(a,r/2,o/2));e.beginPath(),e.roundRect(t,n,Math.max(r,0),Math.max(o,0),s)}function Av(e,t){let{x:n,y:r,length:o,height:a,fillEnd:s}=t;Rv(e,n,r-a/2,o,a,a/2),e.fillStyle=t.track,e.fill();let i=Math.max(n+a,s);s<=n||(t.fillOpacity??1)<=0||(e.save(),e.globalAlpha=t.fillOpacity??1,Rv(e,n,r-a/2,i-n,a,a/2),e.fillStyle=t.accent,e.fill(),e.restore())}function Rd(e,t,n,r,o){let a=e.x-t;if(r>.9995){let i=e.v+n*a,l=Math.exp(-n*o);e.x=t+(a+i*o)*l,e.v=(e.v-n*i*o)*l}else{let i=n*Math.sqrt(1-r*r),l=(e.v+r*n*a)/i,c=Math.exp(-r*n*o),u=Math.cos(i*o),f=Math.sin(i*o),d=(a*u+l*f)*c;e.x=t+d,e.v=c*i*(l*u-a*f)-r*n*d}let s=Math.abs(e.x-t)<5e-4*Math.max(1,Math.abs(t))&&Math.abs(e.v)<.005;return s&&(e.x=t,e.v=0),!s}var Ad={omega:16,zeta:.6};var pr=(e,t,n)=>e+(t-e)*n,gs=e=>Math.max(0,Math.min(1,e)),Ld={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function Lv(e,t,n,r,o=Ld){let a=Math.max(-.12,Math.min(1.15,e)),s=gs(e),i=pr(t.w/2,n.w/2,a),l=pr(t.h/2,n.h/2,a),c=r*(1-s),u=1-c;return{hx:i,hy:l,radius:Math.min(pr(t.h/2,o.cornerRadius,s),Math.min(i,l)-1),bevel:Math.max(pr(t.h*.42,o.bevelWidth,s),2),refract:pr(o.restRefraction,o.refraction,s)*pr(.06,1,u),mag:o.magnification*s,disp:o.dispersion*u,blurCenter:pr(o.blurCenter,o.frostBlur,c),blurEdge:pr(o.blurEdge,o.frostBlur,c),frost:c,rim:o.rimIntensity*pr(.04,1,u),caustic:o.causticStrength*u,inner:o.innerShading*u,topRefl:o.topReflection*u,shadowOpacity:o.shadowOpacity*pr(.55,1,s)*u,shadowSoftness:o.shadowSoftness*pr(.6,1,s),shadowOffset:o.shadowOffset*pr(.5,1,s)}}var Fr=require("react");function Gv(e){let t=(0,Fr.useRef)(null),n=(0,Fr.useRef)(e);n.current=e;let r=(0,Fr.useRef)(null);(0,Fr.useEffect)(()=>{let s=t.current;if(!s)return;let i=!1;return Promise.resolve().then(()=>(zv(),$v)).then(({getGlassRuntime:l})=>l()).then(l=>l.createView(s,()=>n.current)).then(l=>{i?l.dispose():r.current=l}).catch(l=>console.warn("Liquid glass renderer unavailable",l)),()=>{i=!0,r.current?.dispose(),r.current=null}},[]),(0,Fr.useEffect)(()=>{r.current?.invalidate()});let o=(0,Fr.useCallback)(()=>r.current?.invalidate(),[]),a=(0,Fr.useCallback)(()=>r.current?.stats()??{renders:0,ms:0},[]);return{canvasRef:t,invalidate:o,stats:a}}var bs=require("react/jsx-runtime");var IM={sun:{circles:[[12,12,4]],paths:["M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"]},moon:{paths:["M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"]},plus:{paths:["M12 5v14M5 12h14"]},minus:{paths:["M5 12h14"]},check:{paths:["m5 12.5 4.5 4.5L19 7.5"]},close:{paths:["M6 6l12 12M18 6 6 18"]},search:{circles:[[11,11,6.5]],paths:["m16 16 4.5 4.5"]},"arrow-right":{paths:["M4.5 12h15M13.5 6l6 6-6 6"]},"chevron-down":{paths:["m6 9 6 6 6-6"]},settings:{circles:[[12,12,3]],paths:["M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"]},bell:{paths:["M18 8.5a6 6 0 1 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5Z","M13.7 20.5a2 2 0 0 1-3.4 0"]},volume:{paths:["M11 5 6 9H2.5v6H6l5 4V5Z","M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"]},sparkle:{paths:["M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z"]}};function Fd({name:e="sparkle",size:t=15,strokeWidth:n=2,className:r}){let o=IM[e];return(0,bs.jsxs)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",className:r,children:[o.circles?.map(([a,s,i])=>(0,bs.jsx)("circle",{cx:a,cy:s,r:i},`${a}-${s}-${i}`)),o.paths.map(a=>(0,bs.jsx)("path",{d:a},a))]})}var ho=require("react");function Wv(e,t){let[n,r]=(0,ho.useState)(e);return(0,ho.useEffect)(()=>r(e),[e]),[n,a=>{r(a),t?.(a)}]}function _v(){let e=(0,ho.useRef)(null),[t,n]=(0,ho.useState)({width:0,height:0});return(0,ho.useEffect)(()=>{let r=e.current;if(!r)return;let o=()=>n({width:r.offsetWidth,height:r.offsetHeight});o();let a=new ResizeObserver(o);return a.observe(r),()=>a.disconnect()},[]),[e,t]}var mr=require("react/jsx-runtime"),Hv=32,NM={w:245,h:120},Uv={w:132,h:68},BM=22,sr={x:80,top:80,bottom:220},Od={sm:8,md:12,lg:18,xl:26};function Vv({value:e=50,onChange:t,min:n=0,max:r=100,step:o=1,label:a="Volume",name:s,theme:i,color:l,size:c="md",startIcon:u="none",endIcon:f="none",showValue:d=!0,restFrost:p=1,refraction:w=37,dispersion:k=.12,rimIntensity:E=.55,magnification:b=0,motionStretch:m=3,motionSmoothing:x=30,pressSpeed:C=Ad.omega,pressBounce:g=1-Ad.zeta}){let[S,I]=Wv(e,t),[A,{width:B}]=_v(),$=Od[c]/Hv,T=Math.max(B/$,1),O=Uv.h*$+8,G=r>n?gs((S-n)/(r-n)):0,K=(0,Dd.useRef)({value:{x:G,v:0},press:{x:0,v:0},stretch:0,pressed:!1}),_=(0,Dd.useRef)(null),V={...Ld,refraction:w,dispersion:k,rimIntensity:E,magnification:b},P=()=>{let Q=K.current,se=Lv(Q.press.x,Uv,NM,p,V),M=gs(Q.press.x),h=se.hx*(1-.44*M);return{lens:se,x:Math.min(T-h,Math.max(h,Q.value.x*T-BM*M))}},{canvasRef:X}=Gv({width:B+sr.x*2*$,height:(sr.top+sr.bottom)*$,unit:$,cursorLight:!0,step(Q,se){let M=K.current,h=M.pressed?1:0;if(se)return M.value={x:G,v:0},M.press={x:h,v:0},M.stretch=0,!1;let R=Rd(M.value,G,Math.max(x,.01),1,Q),L=M.value.v*T,Y=Math.max(-.04,Math.min(.04,L*3e-5*m));M.stretch+=(Y-M.stretch)*Math.min(1,Q*18);let ne=Math.min(1,Math.max(.05,1-g)),F=Rd(M.press,h,Math.max(C,.01),ne,Q);return R||F||Math.abs(M.stretch)>1e-4},draw(Q,se,M){let h=K.current;Av(Q,{x:sr.x*$,y:sr.top*$,length:B,height:Hv*$,fillEnd:(sr.x+h.value.x*T)*$,track:M.track,accent:l??M.accent});let{lens:R,x:L}=P();return{...R,x:sr.x+L,y:sr.top,stretchX:1+Math.abs(h.stretch),stretchY:1-Math.abs(h.stretch)*.45,shiftX:h.stretch*-60,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}),H=Q=>{let se=n+gs(Q)*(r-n);I(Math.min(r,Math.max(n,Math.round(se/o)*o)))},de=Q=>Q.clientX-Q.currentTarget.getBoundingClientRect().left,he=Q=>{if(Q.button!==0||_.current)return;Q.currentTarget.setPointerCapture(Q.pointerId),K.current.pressed=!0;let se=de(Q),{lens:M,x:h}=P(),R=G;Math.abs(se/$-h)>M.hx+8&&(R=se/B,H(R)),_.current={id:Q.pointerId,startX:se,startFraction:R,before:S,moved:!1},Q.preventDefault()},W=Q=>{let se=_.current;if(!se||Q.pointerId!==se.id)return;let M=de(Q)-se.startX;Math.abs(M)>3&&(se.moved=!0),H(se.startFraction+M/B)},j=Q=>{let se=_.current;se&&Q.pointerId!==se.id||(se&&Q.type==="pointercancel"&&!se.moved&&I(se.before),_.current=null,K.current.pressed=!1)};return(0,mr.jsxs)(hb,{"data-theme":i,className:"flex w-full max-w-md flex-col gap-2",children:[(a||d)&&(0,mr.jsxs)("div",{className:"flex items-center justify-between px-1 text-[13px] font-medium",children:[(0,mr.jsx)(gb,{className:"text-neutral-900 dark:text-white",children:a}),d&&(0,mr.jsx)("span",{className:"text-neutral-500 tabular-nums",children:Math.round(S)})]}),(0,mr.jsxs)(Ev,{value:S,onValueChange:Q=>I(Q),min:n,max:r,step:o,largeStep:(r-n)/10,name:s,className:"flex items-center gap-4 text-neutral-500",children:[u!=="none"&&(0,mr.jsx)(Fd,{name:u,size:Math.max(14,Od[c]+4),className:"relative z-10"}),(0,mr.jsxs)(Tv,{ref:A,onPointerDown:he,onPointerMove:W,onPointerUp:j,onPointerCancel:j,className:"relative flex-1 cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full select-none active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#3291FF]",style:{height:O},children:[(0,mr.jsx)("canvas",{ref:X,"aria-hidden":"true",className:"pointer-events-none absolute",style:{left:-sr.x*$,top:O/2-sr.top*$,width:B+sr.x*2*$,height:(sr.top+sr.bottom)*$}}),(0,mr.jsx)(Cv,{className:"pointer-events-none size-px"})]}),f!=="none"&&(0,mr.jsx)(Fd,{name:f,size:Math.max(14,Od[c]+4),className:"relative z-10"})]})]})}var qv=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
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
`;var oe=require("react/jsx-runtime"),hr="/plugins/dsh-muse-code",Xv="conversation.input.left",zM="dsh-muse-code-toggle",Kv="muse-code",Zv="muse-code",Yv="dsh-muse-code/panel.css",GM=[5,10,25,50,100],WM=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD"}],_M=`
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
.mc-mode-select svg { flex: none; }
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
.mc-mode-inner { position: relative; display: flex; flex-direction: column; gap: 10px; }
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
`;function HM(e,t,n){let r=(t===void 0||t===""?"text":t).split("."),o=e;for(let s=0;s<r.length-1;s+=1){let i=r[s],l=/^\d+$/.test(r[s+1]);(o[i]===void 0||o[i]===null||typeof o[i]!="object")&&(o[i]=l?[]:{}),o=o[i]}let a=r[r.length-1];if(/^\d+$/.test(a)){if(!Array.isArray(o))return;o[Number(a)]=String(o[Number(a)]??"")+n;return}o[a]=String(o[a]??"")+n}var UM=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),Sn={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(this.source!==void 0)return;let e=new EventSource(hr+"/events");this.source=e,e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot},r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.item.itemId);r>=0?n[r]=e.item:n.push(e.item),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.itemId);if(r<0)return;let o={...n[r]};HM(o,e.field,e.delta),n[r]=o,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function xr(e,t){let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function xa(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function VM(e){switch(e){case"config":return"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function qM(){return(0,oe.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,oe.jsx)("path",{d:"M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("circle",{cx:13.1,cy:12.4,r:1.2,fill:"currentColor"})]})}function Sl(){let[e,t]=(0,Wt.useState)(Sn.get());return(0,Wt.useEffect)(()=>(t(Sn.get()),Sn.subscribe(t)),[]),e}function Qv(e){let t=Sl(),[n,r]=(0,Wt.useState)(!1),[o,a]=(0,Wt.useState)(""),s=t.enabled===!0,i=t.approvals.length+t.questions.length,l=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,c=e?.sessionId;(0,Wt.useEffect)(()=>{Sn.openPanel=()=>Id(),Sn.closePanel=()=>jv(),t.enabled&&Id()},[]);let u=(0,Wt.useCallback)(()=>{if(n)return Promise.resolve();let d=!s;return r(!0),a(""),xr(hr+"/enable",{enabled:d,sessionId:c}).then(p=>{let w=p?.snapshot;w!==void 0&&Sn.set({...Sn.get(),...w}),d?Id():jv()}).catch(p=>a(p instanceof Error?p.message:String(p))).finally(()=>r(!1))},[n,s,c]),f=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":o!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${o}`:l?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":s?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,oe.jsx)("span",{className:"dsw-mc-toggle-wrap",children:(0,oe.jsxs)(yr,{size:"sm","aria-pressed":s,title:f,disabled:n,icon:n?(0,oe.jsx)("span",{className:"dsw-mc-spinner"}):(0,oe.jsx)(qM,{}),iconPosition:"start",...l?{material:"tinted",className:"bg-rose-600 text-white"}:s?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>u(),children:["Muse",i>0?(0,oe.jsx)("span",{className:"dsw-mc-badge",children:String(i)}):null]})})}function XM(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function KM({item:e}){if(UM.has(e.kind))return null;if(e.kind==="userMessage")return(0,oe.jsx)("div",{className:"mc-item mc-user",children:(0,oe.jsx)("div",{className:"mc-bubble",children:String(e.text??"")})});if(e.kind==="agentMessage")return(0,oe.jsxs)("div",{className:"mc-item",children:[(0,oe.jsx)("div",{className:"mc-who",children:e.status==="inProgress"?"Muse \xB7 \u751F\u6210\u4E2D":"Muse"}),(0,oe.jsx)("div",{className:"mc-bubble",children:String(e.text??"")})]});if(e.kind==="reasoning"){let n=String(e.text??"")||(Array.isArray(e.summary)?e.summary.join(`
`):"");return n===""?null:(0,oe.jsxs)("details",{className:"mc-reasoning",children:[(0,oe.jsx)("summary",{children:"\u601D\u8003\u8FC7\u7A0B"}),(0,oe.jsx)("div",{className:"mc-bubble",children:n})]})}if(e.kind==="toolCall"){let n=String(e.visibleOutput??"");return(0,oe.jsxs)("details",{className:"mc-tool",children:[(0,oe.jsxs)("summary",{children:[`${String(e.displayLabel??e.tool??"tool")} \xB7 ${String(e.status==="inProgress"?"\u8FD0\u884C\u4E2D":e.status??"")}`,e.statusLine===void 0?"":` \u2014 ${String(e.statusLine)}`]}),n===""?null:(0,oe.jsx)("pre",{children:n})]})}if(e.kind==="userShell")return(0,oe.jsxs)("div",{className:"mc-tool",children:[(0,oe.jsx)("div",{children:`$ ${String(e.commandText??"")}`}),e.exitCode===void 0?null:(0,oe.jsx)("div",{className:"mc-who",children:`exit ${String(e.exitCode)}`}),e.visibleOutput===void 0?null:(0,oe.jsx)("pre",{children:String(e.visibleOutput)})]});if(e.kind==="compaction")return(0,oe.jsx)("div",{className:"mc-who",children:"\u2014 \u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 \u2014"});let t=String(e.fallbackText??e.text??"");return t===""?null:(0,oe.jsxs)("div",{className:"mc-item",children:[(0,oe.jsx)("div",{className:"mc-who",children:String(e.kind)}),(0,oe.jsx)("div",{className:"mc-bubble",children:t})]})}function Jv({approval:e}){let[t,n]=(0,Wt.useState)(""),[r,o]=(0,Wt.useState)(""),[a,s]=(0,Wt.useState)(""),i=Array.isArray(e.choices)?e.choices:[],l=i.some(u=>u.acceptsFeedback===!0),c=u=>(n(u.choiceId),o(""),xr(hr+"/approval",{approvalId:e.approvalId,choiceId:u.choiceId,requirementId:e.requirementId,feedback:u.acceptsFeedback===!0&&a!==""?a:void 0}).catch(f=>o(f instanceof Error?f.message:String(f))).finally(()=>n("")));return(0,oe.jsxs)("div",{className:"mc-card",children:[(0,oe.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,oe.jsx)("div",{className:"mc-card-body",children:XM(e.subject)}),l?(0,oe.jsx)(pl,{size:"sm",className:"w-full",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:a,onChange:u=>s(u.target.value)}):null,(0,oe.jsx)("div",{className:"mc-card-actions",children:i.map(u=>{let f=String(u.decision??"").startsWith("denied");return(0,oe.jsx)(yr,{size:"sm",material:"tinted",className:f?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>c(u),children:t===u.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(u.label??u.decision)},u.choiceId)})}),r===""?null:(0,oe.jsx)("div",{className:"mc-error",children:r})]})}function ew({question:e}){let[t,n]=(0,Wt.useState)(!1),[r,o]=(0,Wt.useState)(""),[a,s]=(0,Wt.useState)({}),i=Array.isArray(e.questions)?e.questions:[],l=(b,m)=>s(x=>({...x,[b]:m})),c=b=>b?.selection?.mode==="multiple"&&(b.options??[]).length>0,u=b=>{let m=b?.selection?.minSelections;return typeof m=="number"&&m>=0?m:1},f=b=>{let m=b?.selection?.maxSelections;return typeof m=="number"&&m>0?m:void 0},d=b=>{let m=a[b.id];return m===void 0?!1:m.kind==="multiple"?m.labels.length>=u(b):m.kind==="text"?m.value.trim()!=="":typeof m.label=="string"&&m.label!==""},p=i.length>0&&i.every(d),w=(b,m)=>{if(t)return;if(!c(b)){l(b.id,{kind:"single",label:m.label});return}let x=a[b.id]?.kind==="multiple"?a[b.id].labels:[],C=x.includes(m.label),g=C?x.filter(I=>I!==m.label):[...x,m.label],S=f(b);!C&&S!==void 0&&g.length>S||l(b.id,{kind:"multiple",labels:g})},k=(b,m)=>{let x=a[b.id];return x===void 0?!1:x.kind==="multiple"?x.labels.includes(m.label):x.kind==="single"&&x.label===m.label},E=()=>{if(t||!p)return Promise.resolve();let b=i.map(m=>{let x=a[m.id];return x.kind==="multiple"?{questionId:m.id,selectedLabels:x.labels}:x.kind==="text"?{questionId:m.id,freeText:x.value.trim()}:{questionId:m.id,selectedLabel:x.label}});return n(!0),o(""),xr(hr+"/answer",{userInputId:e.userInputId,answers:b}).catch(m=>{throw o(m instanceof Error?m.message:String(m)),m}).finally(()=>n(!1))};return(0,oe.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,oe.jsx)("div",{className:"mc-card-title",children:i.length>1?`Muse \u5728\u95EE\u4F60\uFF08${i.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),i.map(b=>{let m=c(b),x=f(b),C=(b.options??[]).length===0?"":m?`\u53EF\u591A\u9009${x===void 0?"":`\uFF08\u6700\u591A ${x} \u9879\uFF09`}`:"\u5355\u9009";return(0,oe.jsxs)("div",{className:"mc-card",children:[(0,oe.jsx)("div",{className:"mc-card-body",children:`${b.header??""} ${b.question??""}`.trim()}),C===""?null:(0,oe.jsx)("div",{className:"mc-who",children:C}),(b.options??[]).length>0?(0,oe.jsx)("div",{className:"mc-card-actions",children:(b.options??[]).map(g=>(0,oe.jsx)(yr,{size:"sm","aria-pressed":k(b,g),...k(b,g)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>w(b,g),children:String(g.label)},g.label))}):(0,oe.jsx)(pl,{size:"sm",className:"w-full",placeholder:"\u8F93\u5165\u56DE\u7B54",value:a[b.id]?.kind==="text"?a[b.id].value:"",onChange:g=>l(b.id,{kind:"text",value:g.target.value}),onKeyDown:g=>{g.key==="Enter"&&(g.preventDefault(),E())}})]},b.id)}),(0,oe.jsxs)("div",{className:"mc-card-actions",children:[(0,oe.jsx)(Gl,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!p,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>E(),onActionError:b=>o(b instanceof Error?b.message:String(b)),children:"\u63D0\u4EA4\u56DE\u7B54"}),p||i.length===0?null:(0,oe.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,oe.jsx)("div",{className:"mc-error",children:r})]})}function Nd({budget:e}){let[t,n]=(0,Wt.useState)(!1),[r,o]=(0,Wt.useState)(""),[a,s]=(0,Wt.useState)(""),[i,l]=(0,Wt.useState)(""),c=Number(e?.capUsd??0);if((0,Wt.useEffect)(()=>{o(String(c))},[c]),e==null)return null;let u=e.locked===!0,f=Number(e.capUsd??0),d=Number(e.spentUsd??0),p=Number(e.remainingUsd??0),w=Number(e.reservedUsd??0),k=f>0?Math.max(0,Math.min(1,d/f)):0,E=u?"danger":e.status==="near"?"warn":"ok",b=E==="danger"?"#ff375f":E==="warn"?"#ff9f0a":"#0a84ff",m=t||u,x=async(A,B)=>{if(a!=="")return{ok:!0,skipped:!0};s(A),l("");try{let $=await xr(hr+"/budget",B);return $?.budget!==void 0&&Sn.patch({budget:$.budget}),{ok:!0}}catch($){return l($ instanceof Error?$.message:String($)),{ok:!1,error:$}}finally{s("")}},C=A=>x("set-cap",{action:"set-cap",capUsd:A}),g=()=>{let A=Number(r);return!Number.isFinite(A)||A<=0||A>1e5?(l("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):C(A)},S=Math.max(100,Math.ceil(f)||100),I=Math.max(1,Math.min(S,Math.round(Number(r)||f||10)));return(0,oe.jsxs)("div",{className:"mc-budget","data-tone":E,children:[(0,oe.jsx)("div",{className:"mc-budget-backdrop","data-tone":E,"aria-hidden":!0}),(0,oe.jsxs)(tb,{className:"mc-budget-card",children:[(0,oe.jsxs)("div",{className:"mc-budget-head",children:[(0,oe.jsx)("span",{className:"mc-budget-title",children:`\u82B1\u8D39 ${xa(d)} / ${xa(f)}`}),(0,oe.jsx)("span",{className:"mc-budget-remain",children:`\u5269\u4F59 ${xa(p)}`})]}),(0,oe.jsx)("div",{className:"mc-budget-track",children:(0,oe.jsx)("div",{className:"mc-budget-fill",style:{width:`${Math.round(k*1e4)/100}%`}})}),(0,oe.jsx)("div",{className:"mc-budget-sub",children:`\u5B89\u5168\u9884\u7559 ${xa(w)}\uFF08\u4E0B\u4E00\u6B21\u8C03\u7528\u6700\u574F\u6210\u672C\uFF09\xB7 \u5171 ${e.calls??0} \u6B21\u8C03\u7528 \xB7 \u4E0A\u9650\u6765\u6E90\uFF1A${VM(e.capSource)}`}),u?(0,oe.jsx)("div",{className:"mc-warn-body",children:`${String(e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650").replace(/。+$/,"")}\u3002\u8FBE\u5230\u4E0A\u9650\u540E Muse Code \u5DF2\u5F3A\u5236\u505C\u6B62\uFF0C\u7EDD\u4E0D\u518D\u53D1\u8D77\u6A21\u578B\u8C03\u7528\u3002\u628A\u4E0A\u9650\u63D0\u9AD8\u5230\u300C\u5DF2\u82B1\u8D39 + \u5B89\u5168\u9884\u7559\u300D\u4EE5\u4E0A\u5373\u53EF\u89E3\u9501\uFF0C\u6216\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002`}):null,m?(0,oe.jsxs)(oe.Fragment,{children:[e.capSource==="config"?(0,oe.jsx)("div",{className:"mc-hint",children:"\u4E0A\u9650\u7531\u63D2\u4EF6\u914D\u7F6E capUsd \u56FA\u5B9A\uFF1A\u8FD9\u91CC\u8C03\u6574\u4F1A\u5728\u91CD\u542F\u540E\u88AB\u914D\u7F6E\u8986\u76D6\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\uFF08\u5220\u6389\u8BE5\u884C\u5373\u6062\u590D\u9762\u677F\u8C03\u6574\uFF09\u3002"}):null,(0,oe.jsxs)("div",{className:"mc-presets",children:[(0,oe.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),GM.map(A=>(0,oe.jsx)(yr,{size:"sm","aria-pressed":f===A,...f===A?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:a!=="",onClick:()=>C(A),children:`$${A}`},A))]}),(0,oe.jsxs)("div",{className:"mc-cap-row",children:[(0,oe.jsx)("div",{className:"mc-cap-slider",children:(0,oe.jsx)(Vv,{label:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",showValue:!1,color:b,min:1,max:S,step:1,value:I,onChange:A=>o(String(A))})}),(0,oe.jsx)("div",{className:"mc-cap-input",children:(0,oe.jsx)(pl,{size:"md",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:r,onChange:A=>o(A.target.value)})})]}),(0,oe.jsxs)("div",{className:"mc-budget-actions",children:[(0,oe.jsx)(yr,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:a!=="",onClick:()=>g(),children:a==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,oe.jsx)(bd,{size:"sm",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>x("reset",{action:"reset",confirm:!0}).then(A=>{if(!A.ok)throw A.error}),onConfirmError:A=>l(A instanceof Error?A.message:String(A)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,oe.jsxs)("div",{className:"mc-budget-hint",children:[(0,oe.jsx)("span",{children:`\u4E0A\u9650 ${xa(f)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,oe.jsx)(yr,{size:"sm",disabled:a!=="",onClick:()=>n(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),(0,oe.jsx)("div",{className:"mc-hint",children:"\u8FD9\u662F\u786C\u6027\u4E0A\u9650\uFF1A\u8FBE\u5230\u540E\u81EA\u52A8\u5F3A\u5236\u505C\u6B62 Muse Code\uFF0C\u4E0D\u4F1A\u518D\u6709\u65B0\u7684\u6A21\u578B\u8C03\u7528\u3002\u5B83\u7BA1\u4E0D\u5230\u4F60\u624B\u52A8\u5728\u7EC8\u7AEF\u91CC\u8FD0\u884C\u7684 muse\u3002"}),i===""?null:(0,oe.jsx)("div",{className:"mc-error",children:i})]})]})}function YM({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,oe.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,oe.jsx)("div",{className:"mc-error",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,oe.jsxs)("div",{className:"mc-warn-body",children:[(0,oe.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,oe.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,oe.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,oe.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}function tw(){let e=Sl(),[t,n]=(0,Wt.useState)(!1),[r,o]=(0,Wt.useState)(""),[a,s]=(0,Wt.useState)(null),i=e.host,l=async p=>{n(!0),o("");try{return await xr(hr+"/options",{disableSandbox:p}),{ok:!0}}catch(w){return o(w instanceof Error?w.message:String(w)),{ok:!1,error:w}}finally{n(!1)}},c=()=>{a!==null&&a.phase==="running"||(s({phase:"running"}),xr(hr+"/sandbox-check",{}).then(p=>s({phase:"done",stdout:String(p?.stdout??""),stderr:String(p?.stderr??""),exitCode:typeof p?.exitCode=="number"?p.exitCode:null,durationMs:typeof p?.durationMs=="number"?p.durationMs:void 0,passed:p?.passed===!0})).catch(p=>s({phase:"error",message:p instanceof Error?p.message:String(p)})))};if(i==null)return null;if(e.disableSandbox===!0)return(0,oe.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,oe.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,oe.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,oe.jsx)("div",{className:"mc-warn-actions",children:(0,oe.jsx)(yr,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>l(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,oe.jsx)("div",{className:"mc-error",children:r})]});if(i.sandbox==="available")return null;let u=i.sandboxReason===null||i.sandboxReason===void 0?"":` (${i.sandboxReason})`,f=a!==null&&a.phase==="running",d=String(i.platformFamily??"").includes("win");return(0,oe.jsxs)("div",{className:"mc-warn",children:[(0,oe.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,oe.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(i.sandbox??"unavailable")}${u}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),(0,oe.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,oe.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",d?(0,oe.jsxs)(oe.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,oe.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,oe.jsx)(oe.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,oe.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,oe.jsx)(YM,{probe:a}),(0,oe.jsx)("div",{className:"mc-warn-actions",children:(0,oe.jsx)(yr,{size:"sm",disabled:f,onClick:()=>c(),children:f?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,oe.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,oe.jsx)(bd,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>l(!0).then(p=>{if(!p.ok)throw p.error}),onConfirmError:p=>o(p instanceof Error?p.message:String(p)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,oe.jsx)("div",{className:"mc-error",children:r})]})}function Bd(){let e=Sl(),[t,n]=(0,Wt.useState)(""),r=e.budget,o=Array.isArray(r?.models)?r.models:[],a=e.session?.modelId??null,s=e.modelIdPref??null,i=e.session?.approvalMode,l=e.status==="running",c=e.session?.workspaceRoot??e.workspacePref??null,u=i!=null;if(o.length===0&&!u)return null;let f=a??s??o.find(E=>E.isDefault)?.modelId??o[0]?.modelId??"",d=o.map(E=>({value:E.modelId,label:String(E.modelId)}));f!==""&&!d.some(E=>E.value===f)&&d.push({value:f,label:`${f}\uFF08\u5F53\u524D\uFF09`});let p=o.find(E=>E.modelId===f),w=E=>{E===null||E===""||E===f||(n(""),xr(hr+"/model",{modelId:E}).then(b=>{b?.snapshot!==void 0&&Sn.set({...Sn.get(),...b.snapshot})}).catch(b=>n(b instanceof Error?b.message:String(b))))},k=E=>{E===null||E===i||(n(""),xr(hr+"/mode",{mode:E}).catch(b=>n(b instanceof Error?b.message:String(b))))};return(0,oe.jsxs)("div",{className:"mc-mode",children:[(0,oe.jsx)("div",{className:"mc-mode-backdrop","aria-hidden":!0}),(0,oe.jsxs)("div",{className:"mc-mode-inner",children:[o.length===0?null:(0,oe.jsx)(dd,{label:"\u6A21\u578B",className:"mc-mode-select",options:d,value:f,disabled:l,onValueChange:w}),u?(0,oe.jsx)(dd,{label:"\u5BA1\u6279\u6A21\u5F0F",className:"mc-mode-select",options:WM,value:i,onValueChange:k}):null,(0,oe.jsxs)("div",{className:"mc-mode-hint",children:[c===null?null:`\u5DE5\u4F5C\u533A\uFF1A${c}`,p===void 0?null:` \u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 ${xa(p.worstUsd)}`,o.length===0?null:" \u5207\u6362\u6A21\u578B\u4F1A\u91CD\u542F Muse \u4F1A\u8BDD\uFF08\u9762\u677F\u5386\u53F2\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8D26\u672C\u4FDD\u7559\uFF09\u3002"]}),t===""?null:(0,oe.jsx)("div",{className:"mc-error",children:t})]})]})}function jM(e){switch(e){case"running":return"Live";case"starting":return"Boot";case"error":return"Error";case"idle":return"Idle";default:return"Off"}}function nw(e){let t=Sl(),[n,r]=(0,Wt.useState)(""),[o,a]=(0,Wt.useState)(""),s=(0,Wt.useRef)(null),i=(0,Wt.useRef)(!0),c=(e.useTabInfo??(()=>{}))();(0,Wt.useEffect)(()=>{Sn.tabId=c?.tab?.id},[c?.tab?.id]);let u=t.items,f=t.budget,d=f!=null&&f.locked===!0,p=t.status==="running";(0,Wt.useEffect)(()=>{let C=s.current;C===null||i.current!==!0||(C.scrollTop=C.scrollHeight)},[u,t.approvals.length,t.questions.length]);let w=()=>{let C=s.current;C!==null&&(i.current=C.scrollHeight-C.scrollTop-C.clientHeight<80)},k=()=>{let C=n.trim();return C===""||d?Promise.resolve():(a(""),xr(hr+"/prompt",{text:C,steer:p,sessionId:e.sessionId}).then(()=>{r(""),Sn.patch({lastError:null}),i.current=!0}).catch(g=>{throw a(g instanceof Error?g.message:String(g)),g}))},E=t.usage,b=t.approvals.length+t.questions.length,m=t.needsRestart===!0,x=(0,oe.jsxs)("div",{className:"mc-head",children:[(0,oe.jsx)("span",{className:"mc-dot","data-status":t.status}),(0,oe.jsx)("span",{className:"mc-head-title",children:"Muse Code"}),(0,oe.jsx)(Bf,{children:jM(t.status)}),(0,oe.jsx)("span",{className:"mc-head-sub",children:t.enabled===!0?`${t.session?.modelId??"muse"} \xB7 ${p?"\u8FD0\u884C\u4E2D":t.status==="starting"?"\u542F\u52A8\u4E2D":"\u7A7A\u95F2"}`:"\u5DF2\u5173\u95ED"}),E==null?null:(0,oe.jsx)("span",{className:"mc-usage",children:`${Math.round((E.usedTokens??0)/1e3)}k / ${E.windowTokens===null||E.windowTokens===void 0?"?":Math.round(E.windowTokens/1e3)+"k"}`}),b>0?(0,oe.jsx)("span",{className:"dsw-mc-badge",children:String(b)}):null]});return t.enabled!==!0?(0,oe.jsxs)("div",{className:"mc-root",children:[x,(0,oe.jsx)(Nd,{budget:f}),(0,oe.jsx)(Bd,{}),(0,oe.jsxs)("div",{className:"mc-off",children:[(0,oe.jsx)("div",{children:d?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF0CMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002":m?"Muse \u4F1A\u8BDD\u5DF2\u7ED3\u675F\uFF0C\u53EF\u4EE5\u91CD\u65B0\u5F00\u59CB\u540C\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002":"Muse Code \u5F00\u5173\u662F\u5173\u95ED\u7684\u3002"}),(0,oe.jsx)("div",{children:d?"\u5148\u5728\u4E0A\u65B9\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\uFF0C\u518D\u6253\u5F00\u8F93\u5165\u6846\u5DE6\u4FA7\u7684\u300CMuse\u300D\u5F00\u5173\u3002":m?"\u70B9\u51FB\u4E0B\u9762\u6309\u94AE\u91CD\u65B0\u542F\u52A8\uFF0C\u5DE5\u4F5C\u533A\u4E0E\u82B1\u8D39\u8D26\u672C\u4FDD\u6301\u4E0D\u53D8\u3002":"\u6253\u5F00\u8F93\u5165\u6846\u5DE6\u4FA7\u7684\u300CMuse\u300D\u5F00\u5173\uFF0C\u8FD9\u4E2A\u9762\u677F\u5C31\u4F1A\u63A5\u5165\u540C\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002"}),m&&!d?(0,oe.jsx)(yr,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",onClick:()=>xr(hr+"/enable",{enabled:!0,sessionId:e.sessionId}).then(C=>{let g=C?.snapshot;g!==void 0&&Sn.set({...Sn.get(),...g})}).catch(C=>a(C instanceof Error?C.message:String(C))),children:"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD"}):null,t.lastError===null||t.lastError===void 0?null:(0,oe.jsx)("div",{className:"mc-error",children:String(t.lastError)}),o===""?null:(0,oe.jsx)("div",{className:"mc-error",children:o})]})]}):(0,oe.jsxs)("div",{className:"mc-root",children:[x,(0,oe.jsx)(Nd,{budget:f}),(0,oe.jsx)(Bd,{}),(0,oe.jsx)(tw,{}),b>0?(0,oe.jsx)("div",{className:"mc-attention",children:[...t.approvals.map(C=>(0,oe.jsx)(Jv,{approval:C},C.approvalId)),...t.questions.map(C=>(0,oe.jsx)(ew,{question:C},C.userInputId))]}):null,(0,oe.jsxs)("div",{className:"mc-scroll",ref:s,onScroll:w,children:[u.length===0?(0,oe.jsx)("div",{className:"mc-empty",children:"\u5728\u4E0B\u9762\u8F93\u5165\u4EFB\u52A1\uFF0CMuse Code \u4F1A\u5728\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u5F00\u59CB\u5DE5\u4F5C\uFF1B\u804A\u5929\u91CC\u7684\u5DE5\u5177\u4E0E\u8FD9\u91CC\u5171\u4EAB\u540C\u4E00\u4E2A\u4F1A\u8BDD\u3002"}):u.map(C=>(0,oe.jsx)(KM,{item:C},C.itemId)),p?(0,oe.jsx)("div",{className:"mc-who",children:"Muse \u6B63\u5728\u8FD0\u884C\u2026"}):null]}),(0,oe.jsxs)("div",{className:"mc-compose",children:[t.lastError===null||t.lastError===void 0?null:(0,oe.jsx)("div",{className:"mc-error",children:String(t.lastError)}),o===""?null:(0,oe.jsx)("div",{className:"mc-error",children:o}),(0,oe.jsx)("textarea",{value:n,disabled:d,placeholder:d?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0CMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u540E\u624D\u80FD\u7EE7\u7EED\u3002":p?"Muse \u6B63\u5728\u8FD0\u884C\uFF1A\u56DE\u8F66\u628A\u8FD9\u6761\u6D88\u606F\u63D2\u8FDB\u5F53\u524D\u56DE\u5408\uFF08steer\uFF09":"\u4EA4\u7ED9 Muse Code \u7684\u4EFB\u52A1\uFF0C\u56DE\u8F66\u53D1\u9001\uFF08Shift+\u56DE\u8F66\u6362\u884C\uFF09",onChange:C=>r(C.target.value),onKeyDown:C=>{C.key!=="Enter"||C.shiftKey||(C.preventDefault(),k())}}),(0,oe.jsxs)("div",{className:"mc-compose-row",children:[(0,oe.jsx)(Gl,{size:"md",material:"tinted",className:"bg-blue-600 text-white",disabled:d||n.trim()==="",pendingLabel:"\u53D1\u9001\u4E2D",successLabel:"\u5DF2\u53D1\u9001",resetAfter:1600,onAction:()=>k(),onActionError:C=>a(C instanceof Error?C.message:String(C)),children:p?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u53D1\u9001"}),p?(0,oe.jsx)(yr,{size:"md",material:"tinted",className:"bg-rose-600 text-white",onClick:()=>xr(hr+"/interrupt",{}).catch(C=>a(C instanceof Error?C.message:String(C))),children:"\u505C\u6B62"}):null,(0,oe.jsx)("span",{className:"mc-hint",children:`\u4F1A\u8BDD ${String(t.session?.sessionId??"").slice(0,8)}`})]})]})]})}function Id(){try{$d.get("sidebarRight")?.openTab?.(Zv,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function jv(){try{let e=$d.get("sidebarRight");Sn.tabId!==void 0&&e?.close?.(Sn.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var $d;function ZM(){if(document.getElementById(Yv)!==null)return()=>{};let e=document.createElement("style");return e.id=Yv,e.textContent=qv+`
`+_M,document.head.appendChild(e),()=>{e.remove()}}function QM(e){$d=e,e.effect(ZM,"muse-code styles"),e.effect(()=>()=>{Sn.source?.close(),Sn.source=void 0},"muse-code sse"),e.slots.inject(Xv,()=>e.slots.register({name:Xv,id:zM,order:-100},Qv)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:Kv,kind:Zv,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:Kv,inject:t=>({sessionId:t})},nw))}var JM=["slots"],eE={store:Sn,Toggle:Qv,Panel:nw,ApprovalCard:Jv,QuestionCard:ew,BudgetBar:Nd,SandboxNotice:tw,SettingsStrip:Bd};

return module.exports;}})
