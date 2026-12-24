import{r as co,a as wa,F as Va}from"./index-n76CTEJF.js";import{h as Ka}from"./shell-CJalUlDL.js";/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */const Ja=["TopLeft","TopRight","BottomRight","BottomLeft"];function xa(o,e,l){const d=o.borderRadius;if(d&&!d.includes("%")&&!d.includes(" ")&&!d.includes("/"))return Math.min(parseFloat(d)||0,e/2,l/2);const i=o.borderTopLeftRadius;return!i.includes("%")&&!i.includes(" ")&&i===o.borderTopRightRadius&&i===o.borderBottomRightRadius&&i===o.borderBottomLeftRadius?Math.min(parseFloat(i)||0,e/2,l/2):Ja.map(h=>{const[f="0",v=f]=o[`border${h}Radius`].split(" ");return{x:Math.max(0,Ct(f,e)),y:Math.max(0,Ct(v,l))}})}const Pa=o=>typeof o=="number"?o>0:o.some(e=>e.x>0&&e.y>0),Qa=(o,e)=>typeof o=="number"?Math.max(0,o-e):o.map(l=>({x:Math.max(0,l.x-e),y:Math.max(0,l.y-e)})),Vt=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function dt(o,e){const l=[];let d=0,i=0;for(let h=0;h<o.length;h++){const f=o[h];f==="("?d++:f===")"?d--:f===e&&d===0&&(l.push(o.slice(i,h)),i=h+1)}return l.push(o.slice(i)),l.map(h=>h.trim()).filter(Boolean)}const Ct=(o,e)=>o.endsWith("%")?e*parseFloat(o)/100:parseFloat(o)||0;function Dt(o,e){if(!o)return e/2;const l=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(o);return l?e*Number(l[1])/100+(l[2]==="-"?-1:1)*Number(l[3]):/^-?[\d.]/.test(o)?Ct(o,e):o==="left"||o==="top"?0:o==="right"||o==="bottom"?e:e/2}function No(o,e,l){let[d,i,h,f]=dt(o," ");return f?[d==="right"?e-Dt(i,e):Dt(i,e),h==="bottom"?l-Dt(f,l):Dt(f,l)]:((d==="top"||d==="bottom"||i==="left"||i==="right")&&([d,i]=[i,d]),[Dt(d,e),Dt(i,l)])}const va=new WeakMap;function Ot(o,e=""){const l=va.get(o);if(l&&l.key===e)return l.ok;let d=!1;try{const i=document.createElement("canvas");i.width=i.height=1;const h=i.getContext("2d",{willReadFrequently:!0});h&&(h.drawImage(o,0,0,1,1),h.getImageData(0,0,1,1),d=!0)}catch{}return va.set(o,{key:e,ok:d}),d}const Bo=new WeakMap;function Po(o,e){if(o.complete)return o.naturalWidth>0;if(!e)return!1;let l=Bo.get(o);if(!l){const d=l=new Set;Bo.set(o,d),o.addEventListener("load",()=>{Bo.delete(o),d.forEach(i=>i())},{once:!0})}return l.add(e),!1}const Za=o=>{try{const e=new URL(o,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},ho=new Map;function Ia(o){let e=ho.get(o);return e||(ho.size>200&&ho.clear(),e=new Image,Za(o)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=o,ho.set(o,e)),e}function ba(o,e,l,d,i,h,f){const v=f.objectFit;let E=i.w,M=i.h;if(v!=="fill"){const B=Math.min(i.w/l,i.h/d),D=v==="cover"?Math.max(i.w/l,i.h/d):v==="none"?1:v==="scale-down"?Math.min(1,B):B;E=l*D,M=d*D}const[u,g]=No(f.objectPosition,i.w-E,i.h-M),y=Pa(h)||E>i.w+.5||M>i.h+.5;y&&(o.save(),o.beginPath(),o.roundRect(i.x,i.y,i.w,i.h,h),o.clip()),o.drawImage(e,i.x+u,i.y+g,E,M),y&&o.restore()}const ya=new WeakMap;let Ma=!1;function en(o,e,l,d,i,h){if(Ma)return;const f=`${l}|${h}|${Math.round(d.w)}x${Math.round(d.h)}`;let v=ya.get(e);if(!v||v.key!==f){const E=e.cloneNode(!0),M=[e,...e.querySelectorAll("*")],u=[E,...E.querySelectorAll("*")];M.forEach((y,B)=>{const D=getComputedStyle(y),Y=u[B];Y.removeAttribute("class"),Y.style.fill=D.fill,Y.style.stroke=D.stroke,Y.style.animation="none"}),E.setAttribute("xmlns","http://www.w3.org/2000/svg"),E.setAttribute("width",String(d.w)),E.setAttribute("height",String(d.h)),E.style.color=l;const g=new Image;g.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(E))}`,v={key:f,image:g},ya.set(e,v)}Po(v.image,i)&&(Ot(v.image)?o.drawImage(v.image,d.x,d.y,d.w,d.h):Ma=!0)}function Sa(o,e){const l=[];for(const d of o){const i=dt(d," "),h=[];for(;i.length&&/^-?[\d.]+(%|px)$/.test(i[i.length-1]);)h.unshift(i.pop());if(!i.length)continue;const f=i.join(" ").replace(/currentcolor/gi,e);h.length||l.push({color:f,at:null,px:!1});for(const v of h)l.push({color:f,at:parseFloat(v),px:v.endsWith("px")})}return l.length>1?l:null}function Da(o,e){var D;const l=/^url\((['"]?)(.*)\1\)$/.exec(o);if(l)return{kind:"url",src:l[2]};const d=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(o);if(!d)return null;const i=!!d[1],h=dt(d[3],","),f=h[0]??"",v=f.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),E=v===""&&f!=="";if(d[2]==="linear"){let Y=Math.PI,U="",_=E;if(/^to\s/.test(v)){const x=/top/.test(v)?"t":/bottom/.test(v)?"b":"",b=/left/.test(v)?"l":/right/.test(v)?"r":"";x&&b?U=x+b:Y={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[x||b]??Math.PI,_=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(v)){const x=parseFloat(v);Y=v.endsWith("turn")?x*Math.PI*2:v.endsWith("grad")?x*Math.PI/200:v.endsWith("rad")?x:x*Math.PI/180,_=!0}const H=Sa(_?h.slice(1):h,e);return H&&{kind:"linear",repeating:i,stops:H,angle:Y,corner:U}}const M=E||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(v),[u="",g="center"]=M?v.split(/\s*\bat\s+/):[],y=u.match(/-?[\d.]+(px|%)/g)??[],B=Sa(M?h.slice(1):h,e);return B&&{kind:"radial",repeating:i,stops:B,circle:/circle/.test(u)||y.length===1,extent:((D=/(closest|farthest)-(side|corner)/.exec(u))==null?void 0:D[0])??"farthest-corner",size:y,at:g}}const uo=new Map;function tn(o){const e=o.backgroundImage,l=/currentcolor/i.test(e)?`${e}|${o.color}`:e;let d=uo.get(l);return d||(uo.size>300&&uo.clear(),d=dt(e,",").map(i=>Da(i,o.color)),uo.set(l,d)),d}function Ta(o){const e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(o);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;const l=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(o);return l?`${l[1]} / 0)`:o}function Ea(o,e,l,d=1){const i=o.map(u=>u.at===null?null:u.px?u.at/Math.max(e,1e-6):u.at/100);i[0]===null&&(i[0]=0),i[i.length-1]===null&&(i[i.length-1]=1);for(let u=1;u<i.length;u++){if(i[u]===null){let g=u;for(;i[g]===null;)g++;const y=i[u-1],B=Math.max(i[g],y);for(let D=u;D<g;D++)i[D]=y+(B-y)*(D-u+1)/(g-u+1)}i[u]=Math.max(i[u],i[u-1])}let h=[];o.forEach((u,g)=>{const y=i[g],B=o[g-1],D=o[g+1],Y=!Vt(u.color),U=Y&&!!B&&Vt(B.color),_=Y&&!!D&&Vt(D.color);U&&h.push([y,Ta(B.color)]),_&&h.push([y,Ta(D.color)]),!U&&!_&&h.push([y,u.color])});let f=h[0][0],v=h[h.length-1][0];const E=v-f;if(l&&E>1e-4){const u=Math.floor(-f/E),g=Math.ceil((d-f)/E)-u;if(g>200)return null;const y=h;h=[];for(let B=u;B<u+g;B++)for(const[D,Y]of y)h.push([D+B*E,Y]);f+=u*E,v=f+g*E}const M=Math.max(v-f,.02/Math.max(e,1e-6));return{from:f,to:f+M,stops:h.map(([u,g])=>[Math.min(1,Math.max(0,(u-f)/M)),g])}}function za(o,e,l,d){if(e.kind==="linear"){let D=e.angle;if(e.corner){const L=Math.atan2(d,l);D={tr:L,br:Math.PI-L,bl:Math.PI+L,tl:-L}[e.corner]??L}const Y=Math.sin(D),U=Math.cos(D),_=Math.abs(l*Y)+Math.abs(d*U),H=Ea(e.stops,_,e.repeating);if(!H)return;const x=L=>l/2+Y*_*(L-.5),b=L=>d/2-U*_*(L-.5),G=o.createLinearGradient(x(H.from),b(H.from),x(H.to),b(H.to));for(const[L,ae]of H.stops)G.addColorStop(L,ae);o.fillStyle=G,o.fillRect(0,0,l,d);return}const[i,h]=No(e.at,l,d),f=[Math.abs(i),Math.abs(l-i)],v=[Math.abs(h),Math.abs(d-h)],E=e.extent.startsWith("closest")?Math.min:Math.max;let M=E(...f),u=E(...v);if(e.size.length?(M=Ct(e.size[0],l),u=e.size[1]?Ct(e.size[1],d):M):e.circle?M=u=e.extent.endsWith("corner")?Math.hypot(M,u):E(M,u):e.extent.endsWith("corner")&&(M*=Math.SQRT2,u*=Math.SQRT2),M<.01||u<.01)return;const g=Ea(e.stops,M,e.repeating,Math.hypot(Math.max(...f)/M,Math.max(...v)/u));if(!g)return;const y=Math.max(0,M*g.from),B=o.createRadialGradient(0,0,y,0,0,Math.max(M*g.to,y+.001));for(const[D,Y]of g.stops)B.addColorStop(D,Y);o.save(),o.translate(i,h),o.scale(1,u/M),o.fillStyle=B,o.fillRect(-i,-h*M/u,l,d*M/u),o.restore()}function on(o,e,l,d,i){const h=tn(e),f=dt(e.backgroundSize,","),v=dt(e.backgroundPosition,","),E=dt(e.backgroundRepeat,",");for(let M=h.length-1;M>=0;M--){const u=h[M];if(!u)continue;let g=null,y=l.w,B=l.h;if(u.kind==="url"){if(g=Ia(u.src),!Po(g,i)||!Ot(g))continue;y=g.naturalWidth,B=g.naturalHeight}const D=f[M%f.length]??"auto";if(D==="cover"||D==="contain"){const oe=(D==="cover"?Math.max:Math.min)(l.w/y,l.h/B);y*=oe,B*=oe}else{const[oe="auto",le="auto"]=dt(D," "),ne=y/B;oe!=="auto"&&(y=Ct(oe,l.w)),le!=="auto"&&(B=Ct(le,l.h)),g&&oe!=="auto"&&le==="auto"&&(B=y/ne),g&&oe==="auto"&&le!=="auto"&&(y=B*ne)}if(!(y>=.5&&B>=.5))continue;const[Y,U]=No(v[M%v.length]??"0% 0%",l.w-y,l.h-B),_=E[M%E.length]??"repeat",[H,x=H]=_.split(" "),b=_!=="repeat-y"&&H!=="no-repeat",G=_!=="repeat-x"&&x!=="no-repeat",L=l.x+Y,ae=l.y+U,Z=b?Math.floor((d.x-L)/y):0,Q=b?Math.floor((d.x+d.w-L-.01)/y):0,ie=G?Math.floor((d.y-ae)/B):0,me=G?Math.floor((d.y+d.h-ae-.01)/B):0;if(!((Q-Z+1)*(me-ie+1)>400))try{for(let oe=ie;oe<=me;oe++)for(let le=Z;le<=Q;le++)o.save(),o.translate(L+le*y,ae+oe*B),g?o.drawImage(g,0,0,y,B):za(o,u,y,B),o.restore()}catch{o.restore()}}}function an(o,e,l,d,i,h,f,v){const E=e.textContent??"";let M=E.replace(/\s+/g," ").trim();if(!M)return;v.selectNodeContents(e);const u=[...v.getClientRects()].filter(x=>x.width>.5);if(!u.some(f))return;const g=l.textTransform;g==="uppercase"?M=M.toLocaleUpperCase(h):g==="lowercase"?M=M.toLocaleLowerCase(h):g==="capitalize"&&(M=M.replace(/(^|\s)(\S)/g,(x,b,G)=>b+G.toUpperCase()));const y=l.direction==="rtl";o.font=`${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`,"letterSpacing"in o&&(o.letterSpacing=l.letterSpacing==="normal"?"0px":l.letterSpacing),o.direction=y?"rtl":"ltr",o.textAlign="left",o.fillStyle=l.color,o.textBaseline="alphabetic";const B=o.measureText("Hgİş"),D=B.fontBoundingBoxAscent,Y=B.fontBoundingBoxDescent,U=o.measureText(" ").width,_=M.split(" ");let H=0;u.forEach((x,b)=>{let G="";if(b===u.length-1)G=_.slice(H).join(" ");else for(;H<_.length;){const Z=G?`${G} ${_[H]}`:_[H];if(G&&o.measureText(Z).width>x.width+1)break;G=Z,H++}if(!G||!f(x))return;const L=b===0&&!y&&/^\s/.test(E)&&x.width-o.measureText(G).width>U*.5?U:0,ae=x.top-i+(x.height-(D+Y))/2+D;o.fillText(G,x.left-d+L,ae)})}let ut;function nn(o,e,l,d){const i=o.getTransform(),h=i.a,f=i.d,v=Math.max(0,Math.floor(e.x*h+i.e)),E=Math.max(0,Math.floor(e.y*f+i.f)),M=Math.min(o.canvas.width,Math.ceil((e.x+e.w)*h+i.e))-v,u=Math.min(o.canvas.height,Math.ceil((e.y+e.h)*f+i.f))-E;if(M<1||u<1)return;const g=Math.ceil(d*h*3);ut??(ut=document.createElement("canvas")),ut.width=M+2*g,ut.height=u+2*g;const y=ut.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(o.canvas,v,E,M,u,g,g,M,u),y.drawImage(ut,g,g,1,u,0,g,g,u),y.drawImage(ut,g+M-1,g,1,u,g+M,g,g,u),y.drawImage(ut,0,g,M+2*g,1,0,0,M+2*g,g),y.drawImage(ut,0,g+u-1,M+2*g,1,0,g+u,M+2*g,g),o.save(),o.beginPath(),o.roundRect(e.x,e.y,e.w,e.h,l),o.clip(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.clearRect(v,E,M,u),o.filter=`blur(${d*h}px)`,o.drawImage(ut,v-g,E-g),o.restore())}function sn(o,e){const l=o.maskImage||o.webkitMaskImage;if(!l||l==="none"||!l.includes("gradient(")||dt(l,",").length!==1)return null;const d=o.maskSize||"auto",i=o.maskPosition||"0% 0%";if(d!=="auto"&&d!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(i))return null;const f=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(l)?e.w:e.h,v=l.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(M,u,g,y)=>`${f*Number(u)/100+(g==="-"?-1:1)*Number(y)}px`);if(v.includes("calc("))return null;const E=Da(v,o.color);return E&&E.kind!=="url"?E:null}const Co=[];let qt=0;function rn(o,e,l,d){const i=o.getTransform(),h=Math.max(0,Math.floor(e.x*i.a+i.e)),f=Math.max(0,Math.floor(e.y*i.d+i.f)),v=Math.min(o.canvas.width,Math.ceil((e.x+e.w)*i.a+i.e))-h,E=Math.min(o.canvas.height,Math.ceil((e.y+e.h)*i.d+i.f))-f;if(v<1||E<1)return;const M=Co[qt]??(Co[qt]=[document.createElement("canvas"),document.createElement("canvas")]),u=M.map(B=>(B.width=v,B.height=E,B.getContext("2d"))),[g,y]=u;if(!g||!y)return void d();g.drawImage(o.canvas,h,f,v,E,0,0,v,E),o.save(),o.beginPath(),o.rect(e.x,e.y,e.w,e.h),o.clip(),qt++;try{d()}finally{qt--,o.restore()}y.drawImage(o.canvas,h,f,v,E,0,0,v,E);try{for(const[B,D]of[[g,"destination-out"],[y,"destination-in"]])B.globalCompositeOperation=D,B.setTransform(i.a,0,0,i.d,i.e-h+e.x*i.a,i.f-f+e.y*i.d),za(B,l,e.w,e.h),B.setTransform(1,0,0,1,0,0),B.globalCompositeOperation="source-over"}catch{return}o.save(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.filter="none",o.clearRect(h,f,v,E),o.drawImage(M[0],h,f),o.globalCompositeOperation="lighter",o.drawImage(M[1],h,f),o.restore()}function ln(o,e){const l=o.position!=="static",d=(l||e)&&o.zIndex!=="auto"&&parseInt(o.zIndex,10)||0;return d?[d<0?0:3,d]:[l||o.opacity!=="1"||o.transform!=="none"||o.filter!=="none"||o.isolation==="isolate"||(o.backdropFilter||"none")!=="none"?2:1,0]}function cn(o,e){if(!o||o==="none")return null;const l=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(o);if(l){const Y=new Path2D;return Y.addPath(new Path2D(l[1]),new DOMMatrix().translate(e.x,e.y)),Y}const d=/^inset\((.*)\)$/s.exec(o);if(!d)return null;const[i,h=""]=d[1].split(/\s+round\s+/),f=(Y,U)=>Y.endsWith("%")?parseFloat(Y)/100*U:parseFloat(Y)||0,v=i.trim().split(/\s+/),E=f(v[0],e.h),M=f(v[1]??v[0],e.w),u=f(v[2]??v[0],e.h),g=f(v[3]??v[1]??v[0],e.w),y=Math.max(0,e.w-g-M),B=Math.max(0,e.h-E-u),D=new Path2D;return D.roundRect(e.x+g,e.y+E,y,B,Math.min(h?f(h.trim().split(/\s+/)[0],Math.min(y,B)):0,y/2,B/2)),D}const hn=["Top","Right","Bottom","Left"],zt=(o,e)=>[2*o[0]-e[0],2*o[1]-e[1]],Ra=o=>o.width<=0||o.height<=0||o.width<=1&&o.height<=1;let jt;function un(o){if((jt==null?void 0:jt.of)===o)return jt.is;let e;try{e=Intl.getCanonicalLocales(o)[0]}catch{}return jt={of:o,is:e},e}function dn(o,e,l){const{origin:d,region:i,pinnedIn:h,skip:f,onStale:v,cacheKey:E=document.documentElement.className,found:M}=l,u=d.left,g=d.top,y=[],B=x=>!i||x.right>i.left&&x.left<i.right&&x.bottom>i.top&&x.top<i.bottom,D=un(document.documentElement.lang),Y=document.createRange(),U=(x,b,G=!1,L=getComputedStyle(x),ae)=>{if(f!=null&&f(x))return;const Z=L.display;if(Z==="none"||L.visibility==="hidden")return;const Q=b*Number(L.opacity);if(Q<.01)return;const ie=G||x===e?"":L.position;if(ie==="fixed"||ie==="sticky"){y.push({element:x,opacity:b}),M==null||M.pinned.push(x);return}const me=()=>{const K=/flex|grid/.test(Z),V=[];if(L.contentVisibility==="hidden")return;const Ee=x instanceof HTMLDetailsElement&&!x.open?x.querySelector(":scope > summary"):void 0;for(const se of x.childNodes){if(Ee!==void 0&&se!==Ee)continue;if(!(se instanceof Element)){V.push({node:se,childStyle:null,layer:1,z:0});continue}const J=getComputedStyle(se);let ee;const Pe=J.position;if(Pe!=="fixed"&&Pe!=="sticky"&&J.display!=="contents"&&(ee=se.getBoundingClientRect(),Ra(ee)||!B(ee)))continue;const[Ie,Je]=ln(J,K);V.push({node:se,childStyle:J,layer:Ie,z:Je,rect:ee})}V.sort((se,J)=>se.layer-J.layer||se.z-J.z);for(const{node:se,childStyle:J,rect:ee}of V)J?U(se,Q,!1,J,ee):se.nodeType===Node.TEXT_NODE&&(o.globalAlpha=Q,an(o,se,L,u,g,D,B,Y))};if(Z==="contents"){me();return}const oe=ae??x.getBoundingClientRect();if(Ra(oe)||!B(oe))return;if(M){if(G)M.touched=!0;else if(!M.loose){const K=x.style;M.loose=L.animationName!=="none"||L.backgroundImage!=="none"&&L.backgroundAttachment.includes("fixed")||!!K&&!!(K.transform||K.translate||K.rotate||K.scale)}}const le={x:oe.left-u,y:oe.top-g,w:oe.width,h:oe.height},ne=cn(L.clipPath,le);ne&&(o.save(),o.clip(ne));try{const K=sn(L,le);K?rn(o,le,K,()=>H(x,L,oe,le,Q,me,Z==="inline")):H(x,L,oe,le,Q,me,Z==="inline")}finally{ne&&o.restore()}},_=(x,b,G)=>{const L=x.backgroundClip!=="text",ae=L?x.backgroundColor:"";if(L&&Vt(ae)&&(o.beginPath(),o.roundRect(b.x,b.y,b.w,b.h,G()),o.fillStyle=ae,o.fill()),L&&x.backgroundImage!=="none"){const Z={...b};i&&(Z.x=Math.max(b.x,i.left-u),Z.y=Math.max(b.y,i.top-g),Z.w=Math.min(b.x+b.w,i.right-u)-Z.x,Z.h=Math.min(b.y+b.h,i.bottom-g)-Z.y);const Q=x.backgroundAttachment.includes("fixed")?{x:-u,y:-g,w:innerWidth,h:innerHeight}:b;o.save(),o.beginPath(),o.roundRect(b.x,b.y,b.w,b.h,G()),o.clip(),on(o,x,Q,Z,v),o.restore()}if(x.borderWidth!=="0px"){const Z=hn.map(V=>({width:parseFloat(x[`border${V}Width`])||0,line:x[`border${V}Style`],color:x[`border${V}Color`]})),[Q,ie,me,oe]=Z.map(V=>V.width),le=Z.every(V=>V.width===Q&&V.line===Z[0].line&&V.color===Z[0].color),ne=[[b.x,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h],[b.x,b.y+b.h]],K=[[b.x+oe,b.y+Q],[b.x+b.w-ie,b.y+Q],[b.x+b.w-ie,b.y+b.h-me],[b.x+oe,b.y+b.h-me]];Z.forEach(({width:V,line:Ee,color:se},J)=>{if(!(!(V>0)||Ee==="none"||!Vt(se)||le&&J>0)){if(o.save(),o.beginPath(),le)o.roundRect(b.x+V/2,b.y+V/2,b.w-V,b.h-V,Qa(G(),V/2));else{const[ee,Pe,Ie,Je]=[ne[J],ne[(J+1)%4],K[(J+1)%4],K[J]];Pa(G())&&(o.roundRect(b.x,b.y,b.w,b.h,G()),o.clip(),o.beginPath());for(const[je,Qe]of[zt(ee,Je),zt(Pe,Ie),zt(Ie,Pe),zt(Je,ee)])o.lineTo(je,Qe);o.clip(),o.beginPath();const qe=[(ee[0]+Je[0])/2,(ee[1]+Je[1])/2],ft=[(Pe[0]+Ie[0])/2,(Pe[1]+Ie[1])/2];o.moveTo(...zt(qe,ft)),o.lineTo(...zt(ft,qe))}o.lineWidth=V,o.strokeStyle=se,o.setLineDash(Ee==="dashed"?[4,3]:[]),o.stroke(),o.restore()}})}},H=(x,b,G,L,ae,Z,Q)=>{let ie;const me=()=>ie??(ie=xa(b,G.width,G.height)),oe=/blur\(([\d.]+)px\)/.exec(b.backdropFilter);oe&&nn(o,L,me(),Number(oe[1])),o.globalAlpha=ae;const le=Q?x.getClientRects():void 0;if(le&&le.length>1){const K=(b.boxDecorationBreak||b.getPropertyValue("-webkit-box-decoration-break"))==="clone",V=b.direction==="rtl";let Ee=0;for(const J of le)Ee+=J.width;let se=0;for(const J of le){const ee={x:J.left-u,y:J.top-g,w:J.width,h:J.height};o.save(),o.beginPath(),o.rect(ee.x,ee.y,ee.w,ee.h),o.clip(),K||(ee.x-=V?Ee-se-J.width:se,ee.w=Ee),se+=J.width;let Pe;_(b,ee,()=>Pe??(Pe=xa(b,ee.w,ee.h))),o.restore()}}else _(b,L,me);if(x instanceof SVGSVGElement){en(o,x,b.color,L,v,E);return}if(x instanceof HTMLCanvasElement){x.width&&x.height&&Ot(x)&&o.drawImage(x,L.x,L.y,L.w,L.h);return}if(x instanceof HTMLImageElement){const K=x.currentSrc||x.src;if(!K)return;const V=x.complete&&x.naturalWidth&&Ot(x,K)?x:Ia(K);Po(V,v)&&Ot(V,K)&&ba(o,V,V.naturalWidth,V.naturalHeight,L,me(),b);return}if(x instanceof HTMLVideoElement){x.readyState>=2&&x.videoWidth&&Ot(x,x.currentSrc)&&ba(o,x,x.videoWidth,x.videoHeight,L,me(),b);return}const ne=x!==e&&b.overflow!=="visible"&&x!==document.body&&x!==document.documentElement;ne&&(o.save(),o.beginPath(),o.roundRect(L.x,L.y,L.w,L.h,me()),o.clip()),Z(),ne&&o.restore()};U(e,1);for(let x=0;x<y.length;x++){if(h){const b=y[x].element.getBoundingClientRect();if(!(b.right>h.left&&b.left<h.right&&b.bottom>h.top&&b.top<h.bottom))continue}U(y[x].element,y[x].opacity,!0)}o.globalAlpha=1}function fn(o,e,l,d,i){dn(o,e,{...i,origin:l,region:{left:l.left-d,top:l.top-d,right:l.left+l.width+d,bottom:l.top+l.height+d}})}/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */function Ke(o,e,{omega:l,zeta:d},i){const h=o.x-e;if(d>.9995){const E=o.v+l*h,M=Math.exp(-l*i);o.x=e+(h+E*i)*M,o.v=(o.v-l*E*i)*M}else{const E=l*Math.sqrt(1-d*d),M=(o.v+d*l*h)/E,u=Math.exp(-d*l*i),g=Math.cos(E*i),y=Math.sin(E*i),B=(h*g+M*y)*u;o.x=e+B,o.v=u*E*(M*g-h*y)-d*l*B}const f=Math.max(1,Math.abs(e)),v=Math.abs(o.x-e)<5e-4*f&&Math.abs(o.v)<.005*f;return v&&(o.x=e,o.v=0),!v}const Kt={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},te={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Ao={...Kt,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},gn={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10};({...Kt});({...Ao});const nt={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},fo={press:{omega:16,zeta:.6},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Me={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Mt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function pn(o){return Math.min(Math.max(Mt.reach*o,Mt.reachMin),Math.max(Mt.reachMin,Mt.reachMax))}const Lo=new WeakSet;function ka(o,e,l=.55){return e>0?Math.sign(o)*e*(1-1/(Math.abs(o)*l/e+1)):0}const _e=(o,e,l)=>o+(e-o)*l,j=(o,e=0,l=1)=>Math.max(e,Math.min(l,o)),go=(o,e,l)=>{const d=j((l-o)/(e-o));return d*d*(3-2*d)},mn=120,Ba=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],wn=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,xn=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,vn=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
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
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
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
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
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
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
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
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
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
`;function bn(){const o=document.createElement("canvas"),e=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;const l=(t,a)=>{const s=e.createShader(t);return s?(e.shaderSource(s,a),e.compileShader(s),s):null},d=l(e.VERTEX_SHADER,wn),i=l(e.FRAGMENT_SHADER,vn),h=e.createProgram();if(!d||!i||!h)return null;if(e.attachShader(h,d),e.attachShader(h,i),e.linkProgram(h),!e.getProgramParameter(h,e.LINK_STATUS)){for(const t of[d,i])e.getShaderParameter(t,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(t));return null}e.useProgram(h),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const f=e.getAttribLocation(h,"a");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0);const v=()=>{const t=document.createElement("canvas");return{canvas:t,ctx:t.getContext("2d")}},E=t=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},M=t=>{const a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),E(t),t&&e.generateMipmap(e.TEXTURE_2D),a},u=v(),g=(t,a,s,r)=>t.tex&&t.w===a&&t.h===s?(e.bindTexture(e.TEXTURE_2D,t.tex),!1):(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),E(r),e.texStorage2D(e.TEXTURE_2D,r?Math.floor(Math.log2(Math.max(a,s)))+1:1,e.RGBA8,a,s),t.w=a,t.h=s,!0),y=(t,a,s,r)=>{const p=a.width,c=a.height;if(g(t,p,c,s)&&(r=null),r&&u.ctx){const n=Math.min(p,Math.max(u.canvas.width,r.w)),S=Math.min(c,Math.max(u.canvas.height,r.h));(u.canvas.width!==n||u.canvas.height!==S)&&(u.canvas.width=n,u.canvas.height=S),r={x:Math.min(r.x,p-n),y:Math.min(r.y,c-S),w:n,h:S};const C=u.ctx;C.globalCompositeOperation="copy",C.imageSmoothingEnabled=!1,C.drawImage(a,r.x,r.y,r.w,r.h,0,0,r.w,r.h),e.texSubImage2D(e.TEXTURE_2D,0,r.x,c-r.y-r.h,e.RGBA,e.UNSIGNED_BYTE,u.canvas)}else r=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,a);return s&&e.generateMipmap(e.TEXTURE_2D),r??null},B=v(),D=v();if(!B.ctx||!D.ctx)return null;const Y=12,U=new Map;let _=0;const H=(t,a)=>{const s=v();return s.canvas.width=t,s.canvas.height=a,s},x=(t,a,s,r)=>{const p=`${t}x${a}|${s}x${r}`;let c=U.get(p);if(!c){if(U.size>=Y){let n="",S=1/0;for(const[I,O]of U)O.used<S&&([n,S]=[I,O.used]);const C=U.get(n);for(const I of C?[C.back,C.front]:[])I&&(I.canvas.width=I.canvas.height=0);U.delete(n)}U.set(p,c={back:H(t,a),front:null,used:0})}return s&&!c.front&&(c.front=H(s,r)),c.used=++_,c},b={most:2},G=(t,a)=>{var p,c;const s=t.refraction;if(!s||(p=t.blob)!=null&&p.material||j(s.blurMix??1)<1)return 0;const r=Math.max(0,s.blur??0)*Math.min(1,Math.max(.05,((c=t.tune)==null?void 0:c.frostEdge)??1))*a;return r>0?j(Math.floor(Math.log2(r*.8)-.5),0,b.most):0},L=new Map,ae=v();if(!ae.ctx)return null;const Z=[],Q=new Map,ie=.5,me=new Set,oe=.25,le=2,ne=document.createElement("canvas"),K=ne.getContext("2d",{willReadFrequently:!0}),V=t=>{if(!K)return null;const a=Math.max(1,Math.round(t.width*oe)),s=Math.max(1,Math.round(t.height*oe));return(ne.width<a||ne.height<s)&&(ne.width=Math.max(ne.width,a),ne.height=Math.max(ne.height,s)),K.globalCompositeOperation="copy",K.imageSmoothingQuality="high",K.drawImage(t,0,0,t.width,t.height,0,0,a,s),K.getImageData(0,0,a,s).data},Ee=(t,a)=>{if(t.length!==a.length)return!0;for(let s=0;s<t.length;s++)if(Math.abs(t[s]-a[s])>le)return!0;return!1};let se;const J=()=>{if(se!==void 0)return se;se=null;const t=l(e.FRAGMENT_SHADER,xn),a=e.createProgram(),s=e.createFramebuffer();return!t||!a||!s||(e.attachShader(a,d),e.attachShader(a,t),e.bindAttribLocation(a,f,"a"),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))?null:(e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"uWas"),4),e.uniform1i(e.getUniformLocation(a,"uNext"),5),e.useProgram(h),se={program:a,at:e.getUniformLocation(a,"uMix"),fbo:s,sure:!1})},ee=t=>{[t.pic,t.next]=[t.next,t.pic],t.since=0},Pe=(t,a,s,r)=>{const p=J();if(!p)return ee(t);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,t.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,t.next.tex),e.activeTexture(e.TEXTURE2),g(t.pic,t.w,t.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,p.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.pic.tex,0),!p.sure&&(p.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),se=null,ee(t);e.viewport(0,0,t.w,t.h),e.useProgram(p.program),e.uniform4f(p.at,t.dx,t.dy,a,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(h),e.viewport(0,0,s,r),e.generateMipmap(e.TEXTURE_2D)},Ie=400,Je=2e3;let qe=!1,ft=!1;const je={back:M(!0),front:M(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,je.front),e.activeTexture(e.TEXTURE0);const Qe=120,Lt={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(h,"uBack"),0),e.uniform1i(e.getUniformLocation(h,"uFront"),1),e.uniform1i(e.getUniformLocation(h,"uAround"),2);const St={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(h,"uFrostPic"),3);const Be=e.getUniformLocation(h,"uFrostPass");let st=0;const ce={tex:null,fbo:null,w:0,h:0,broken:!1},Jt=(t,a)=>{if(ce.broken)return!1;if(ce.tex&&ce.w>=t&&ce.h>=a)return!0;const s=Math.max(ce.w,t),r=Math.max(ce.h,a);return ce.tex&&e.deleteTexture(ce.tex),ce.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ce.tex),E(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,s,r),ce.fbo??(ce.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,ce.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ce.tex,0),ce.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),ce.w=s,ce.h=r,!ce.broken},Tt=new Map,Ut=t=>(Tt.has(t)||Tt.set(t,e.getUniformLocation(h,t)),Tt.get(t)??null),$e=[],Ze=[],gt=[],R=(t,a,s,r,p)=>{Ze.push(t),gt.push(s===void 0?1:r===void 0?2:p===void 0?3:4),$e.push(a,s??0,r??0,p??0)},Xt=new Map,Qt=()=>{for(let t=0;t<Ze.length;t++){const a=t*4,s=$e[a],r=$e[a+1],p=$e[a+2],c=$e[a+3];let n=Xt.get(Ze[t]);if(n&&n[0]===s&&n[1]===r&&n[2]===p&&n[3]===c)continue;n?[n[0],n[1],n[2],n[3]]=[s,r,p,c]:Xt.set(Ze[t],n=[s,r,p,c]);const S=Ut(Ze[t]);gt[t]===1?e.uniform1f(S,s):gt[t]===2?e.uniform2f(S,s,r):gt[t]===3?e.uniform3f(S,s,r,p):e.uniform4f(S,s,r,p,c)}},Et=new WeakMap,We=new Set,rt=window.matchMedia("(prefers-reduced-motion: reduce)");let Rt=!1;const At=document.createElement("canvas");At.width=At.height=1;const pt=At.getContext("2d",{willReadFrequently:!0}),xo=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,kt=new Map,Zt=t=>{if(!pt)return[1,1,1,1];const a=xo.test(t)&&!/currentcolor/i.test(t),s=a?kt.get(t):void 0;if(s)return[s[0],s[1],s[2],s[3]];const r=document.createElement("span");r.style.color=t,document.body.appendChild(r);const p=getComputedStyle(r).color;r.remove(),pt.clearRect(0,0,1,1),pt.fillStyle=p,pt.fillRect(0,0,1,1);const[c,n,S,C]=pt.getImageData(0,0,1,1).data;return a&&(kt.size>400&&kt.clear(),kt.set(t,[c/255,n/255,S/255,C/255])),[c/255,n/255,S/255,C/255]},he={x:0,y:0,active:!1,moved:!1,mix:0},m={x:0,y:0,over:null,id:-1},F=new Map;let N=!1;const P=t=>t.canvas.parentElement,X=t=>!!t.blob&&Math.abs(m.x-(t.sx-t.bodyX+t.blob.x))<=t.blob.hx&&Math.abs(m.y-(t.sy+t.blob.y))<=t.blob.hy,Ce=(t,a)=>{if((Math.abs(m.x-a.sx)>a.hx||Math.abs(m.y-a.sy)>a.hy)&&!X(a))return!1;if(a.free)return!0;const s=P(t);return!!s&&m.over instanceof Node&&s.contains(m.over)&&!s.matches(':disabled, [data-disabled], [aria-disabled="true"]')},ue=t=>{const a=P(t);for(const[s,r]of F){const p=P(s);if(s!==t&&!r.free&&s.visible&&a&&p&&p!==a&&a.contains(p)&&Ce(s,r))return!1}return!0},Se=(t,a,s)=>{const r=F.get(t);if(!r)return!1;const p=r.press||r.key,c=p?nt.press:0;if(s){const n=r.glow.x!==c;return r.glow.x=c,r.glow.v=0,n}return Ke(r.glow,c,p?{omega:2*Math.PI/Math.max(nt.rise,.01),zeta:j(1-nt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(nt.fade,.01),zeta:1},a)},Le=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Re=new Map,De=(t,a=!1)=>{if(a)return{...De(t),...gn};if(t<=0)return Kt;if(t>=1)return Ao;const s={...Kt};for(const r of Object.keys(s))s[r]=_e(Kt[r],Ao[r],t);return s},ze=(t,a,s,r,p,c=!1,n=!1)=>{const S=P(t);if(!S)return null;let C=Re.get(t);C||Re.set(t,C={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const I=S.getBoundingClientRect();C.glow.x<.08&&(C.spread.x=C.spread.v=0),C.x=a===void 0?0:j(a-(I.left+I.width/2),-I.width/2,I.width/2),C.y=s===void 0?0:j(s-(I.top+I.height/2),-I.height/2,I.height/2),C.choice=!!r,C.halo=c,C.brief=n,C.height=(r??p??S).offsetHeight,C.small=r?0:1-go(2,2.4,(p??S).offsetWidth/Math.max(C.height,1));const O=De(C.small,C.brief);return C.level=Math.min(Math.max(C.glow.x,0)+(r?O.select:1),O.stack),C.hold=O.hold,we(),C},ot=(t,a,s)=>{const r=Re.get(t);if(!r)return!1;if(s){const I=r.glow.x!==0;return r.glow.x=r.glow.v=r.spread.x=r.spread.v=r.hold=0,I}const p=r.by!==-1||r.key||r.hold>0,c=r.hold>0;r.hold=Math.max(0,r.hold-a);const n=De(r.small,r.brief),S=Ke(r.glow,p?r.level:0,{omega:p?n.riseSpeed:n.fadeSpeed,zeta:1},a),C=Ke(r.spread,p||r.glow.x>.004?1:0,{omega:n.spreadSpeed,zeta:1},a);return c||S||C&&r.glow.x>.004},mt=t=>{const a=Re.get(t);if(!a||a.glow.x<=.004)return;const s=De(a.small,a.brief),r=Math.max(.5,t.grow??1),p=j(a.spread.x),c=a.choice?s.selectReach+s.selectSpread*p:s.reach+s.spread*p;return{x:a.x/r,y:a.y/r,r:a.height*c,amount:Math.max(0,a.glow.x)*s.amount,blob:1,halo:a.halo?{around:"body",amount:s.halo}:void 0}},Ae=new Map,it=t=>{let a=Ae.get(t);return a||Ae.set(t,a={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),a},wt=(t,a)=>{const s=t.getBoundingClientRect();return{x:s.left+s.width/2-a.x.x,y:s.top+s.height/2-a.y.x}},at=(t,a)=>{a.by=null,t.held=!1},lt=(t,a,s)=>{const r=Ae.get(t);if(!r&&t.grow===void 0)return!1;const p=P(t);if(!p)return!1;const c=r??it(t);c.by&&t.pull!==!0&&at(t,c);let n=1,S=1,C=!1;if(s)c.x.x=c.x.v=c.y.x=c.y.v=c.driftX=c.driftY=0;else if(c.by||c.x.x!==0||c.y.x!==0||c.x.v!==0||c.y.v!==0||c.driftX!==0||c.driftY!==0){const ve=Math.max(p.offsetWidth,1),ge=Math.max(p.offsetHeight,1),Oe=Math.max(ve,ge),xe=Oe<=Me.smallUntil;let be=0,Te=0;const q=c.by;if(q){const ke=wt(p,c),Nt=xe?q.nowX-q.x-(ke.x-q.cx):q.nowX-j(q.nowX,ke.x-ve/2,ke.x+ve/2),Pt=xe?q.nowY-q.y-(ke.y-q.cy):q.nowY-j(q.nowY,ke.y-ge/2,ke.y+ge/2),Ht=xe?Me.smallReach+Me.smallReachPerPx*Oe:Math.min(Me.reachMax,Me.reach+Me.reachPerPx*Oe);be=ka(Nt,Ht,Me.resistance),Te=ka(Pt,Ht,Me.resistance),a>0&&(c.driftX+=((ke.x-q.lastX)/a-c.driftX)*Math.min(1,a*Me.driftIn),c.driftY+=((ke.y-q.lastY)/a-c.driftY)*Math.min(1,a*Me.driftIn)),q.lastX=ke.x,q.lastY=ke.y}else c.driftX=Math.abs(c.driftX)<1?0:c.driftX*Math.exp(-a*Me.driftOut),c.driftY=Math.abs(c.driftY)<1?0:c.driftY*Math.exp(-a*Me.driftOut);const vt=q?{omega:2*Math.PI/(Me.follow+Me.followPerPx*q.size),zeta:1}:{omega:2*Math.PI/Me.release,zeta:1-Me.releaseBounce},Ye=Ke(c.x,be,vt,a),bt=Ke(c.y,Te,vt,a),io=xe?Me.smallStretchMax:Me.stretchMax,Ue=(ke,Nt,Pt)=>Math.min(io,Me.stretch*Math.abs(ke.x)/Nt+Me.stretchPerSpeed*Math.abs(ke.v)+Me.stretchPerDrift*Math.abs(Pt)),ct=Ue(c.x,ve,c.driftX),$t=Ue(c.y,ge,c.driftY);n=(1+ct)/Math.sqrt(1+$t),S=(1+$t)/Math.sqrt(1+ct),C=!!q||Ye||bt||c.driftX!==0||c.driftY!==0}const I=Math.abs(c.x.x)>.01||Math.abs(c.y.x)>.01,O=`${c.x.x.toFixed(3)}px`,A=`${c.y.x.toFixed(3)}px`,T=I?c.own?`calc(${c.own[0]} + ${O}) calc(${c.own[1]??"0px"} + ${A})`:`${O} ${A}`:"",k=t.grow??1,z=Math.abs(n-1)<1e-4&&Math.abs(S-1)<1e-4,W=z?k===1?"":k.toFixed(4):`${(k*n).toFixed(5)} ${(k*S).toFixed(5)}`;(T!==c.moved||W!==c.scaled)&&(C=!0),T!==c.moved&&(p.style.translate=c.moved=T),W!==c.scaled&&(p.style.scale=c.scaled=W);const fe=t.pulled??(t.pulled={x:0,y:0,sx:1,sy:1});return fe.x=I?c.x.x:0,fe.y=I?c.y.x:0,fe.sx=z?1:n,fe.sy=z?1:S,C},_t=t=>{const a=he.x-t.screenX,s=he.y-t.screenY,r=Math.hypot(a,s),p=t.cursorLight?he.mix:0;return{aim:p>0&&r>.5?Math.round(Math.atan2(s,a)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:p}},Io=(t,a)=>{const s=a.pointerLight!==!1?j(t.glow.x):0;if(s<=0)return null;const r=.2126*a.surface[0]+.7152*a.surface[1]+.0722*a.surface[2],p=t.onBlob&&t.blob?Math.max(t.blob.hx,t.blob.hy):Math.max(a.hx,a.hy),c=j(nt.size*2*p,nt.sizeMin,Math.max(nt.sizeMin,nt.sizeMax));return[t.x,t.y,c,s*j(_e(nt.strengthDark,nt.strength,go(.25,.6,r)))]},eo=4,Do=Array.from({length:eo},(t,a)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(s=>`${s}[${a}]`)),Oa=Array.from({length:eo},(t,a)=>`uNearPair[${a}]`),Ft=Do[0].length*4+2,vo=t=>{var a;return t.refraction?t.strength*Math.max(0,((a=t.tune)==null?void 0:a.mirror)??1)*j((1-t.refraction.frost)/.4):0},Ua=t=>{const a=t.reflection?j(t.reflection.height*te.reach,te.reachMin,Math.max(te.reachMin,te.reachMax)):0;return{deep:Math.max(.01,te.depth)*Math.max(1,Math.min(t.hx,t.hy,a||1/0)),reach:vo(t)>0&&t.reflection?a:0,soft:Math.max(0,te.soft)*a}},xt=new Map;let bo=new Set,to=!1;const Xa=(t,a)=>{const s=P(t);if(!s||!a||a.width<2||a.height<2)return null;const r=a.scale&&a.scale>0?a.scale:1,p=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)),c=a.refraction?(a.band??0)*a.unit:0;return{v:t,m:a,host:s,g:r,sx:a.screenX,sy:a.screenY,x:a.screenX+a.bodyX*r,y:a.screenY,hx:Math.max(a.hx,.5*a.unit)*r,hy:Math.max(a.hy,.5*a.unit)*r,r:p*r,fr:Math.min(Math.max(p,c),Math.max(0,Math.min(a.hx,a.hy)-.5))*r,rest:mn*a.unit*r,du:a.unit*r}},zo=t=>Number.parseInt(getComputedStyle(t).zIndex)||0,_a=(t,a,s,r,p)=>{const c=1/t.du,n=a.m,S=n.refraction,C=n.border?Math.max(0,n.borderWidth??1):0,I=n.border??n.color;p.push((a.x-t.sx)*c,(a.y-t.sy)*c,a.hx*c,a.hy*c),p.push(a.r*c,a.fr*c,Math.max(s*c,.001),Math.max(n.bevel,2)*a.du*c),p.push(n.color[0],n.color[1],n.color[2],S?j(S.frost):0),p.push(I[0],I[1],I[2],C>0?j(n.borderAlpha??1):0),p.push(((S==null?void 0:S.refract)??0)*a.du*c,S?1:0,C*a.g*c,_t(n).aim),p.push(n.shadow*n.strength,n.shadowSoftness*a.du*c,n.shadowOffset*a.du*c,a.du*c);const O=Ua(n),A=vo(t.m);p.push(O.deep*a.g*c,O.reach*a.g*c,O.soft*a.g*c,A>0?vo(n)/A:0);const T=n.glow??mt(a.v);T?p.push((a.sx+T.x*a.g-t.sx)*c,(a.sy+T.y*a.g-t.sy)*c,T.r*a.g*c,Math.max(0,T.amount)):p.push(0,0,1,0);const k=F.get(a.v),z=k?Io(k,n):null;z?p.push((a.sx+z[0]*a.g-t.sx)*c,(a.sy+z[1]*a.g-t.sy)*c,z[2]*a.g*c,z[3]):p.push(0,0,1,0);const[W,fe]=[zo(t.host),zo(a.host)];p.push((W!==fe?fe>W:t.host.compareDocumentPosition(a.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,r)},Wa=t=>{const a=[],s=new Set;for(const n of We){if(n.button!==!0||!n.visible)continue;s.add(n);let S=t.get(n);S===void 0&&t.set(n,S=n.lens(!1));const C=Xa(n,S);C&&a.push(C)}bo=s;const r=new Set,p=new Set,c=new Set;for(const n of a){const S=[];for(const T of a){if(T===n||n.host.contains(T.host)||T.host.contains(n.host))continue;const k=pn(Math.min(n.rest,T.rest));if(k<=0)continue;const z=Math.max(Math.abs(T.x-n.x)-n.hx-T.hx,Math.abs(T.y-n.y)-n.hy-T.hy),W=k*(1-go(.5,1,z/k));W>.05&&S.push({b:T,gap:z,k:W,join:(1-go(k/4,k/2,z))*j(Mt.light)})}S.sort((T,k)=>T.gap-k.gap);const C=[],I=[];for(const{b:T,k,join:z}of S.slice(0,eo))_a(n,T,k,z,C),I.push(T.host);const O=xt.get(n.v);(((O==null?void 0:O.length)??0)!==C.length||C.some((T,k)=>T!==O[k]))&&r.add(n.v),C.length?(xt.set(n.v,C),c.add(n.v)):xt.delete(n.v);const A=n.v.near??[];(A.length!==I.length||I.some(T=>!A.includes(T)))&&(n.v.near=I.length?I:void 0,p.add(n.v))}for(const n of[...xt.keys()])c.has(n)||(xt.delete(n),r.add(n));return{changed:r,regrouped:p}},yo={grain:32,most:.85},Ga=(t,a,s,r,p,c)=>{var Oe,xe;const n=a.refraction;if(!(n!=null&&n.part)||c||(n.blur??0)>0||(n.radial??0)>0||n.bezel&&n.bezel.depth>0||n.magnify<=-1||a.blob||a.droplet&&a.droplet.r>0||(Oe=a.droplets)!=null&&Oe.length||t.button===!0&&Mt.on&&((xe=xt.get(t))!=null&&xe.length))return null;const S=a.unit,C=n.magnify>=0?1:1/(1+n.magnify),I=Math.max(a.hx,S/2)+2,O=Math.max(a.hy,S/2)+2,A=Math.abs(n.refract)*(1+.35*Math.abs(n.dispersion))*S,T=Math.max(n.blurCenter,n.blurEdge)+Math.log2(Math.max(S*s/2.27,.001)),k=2**(Math.ceil(Math.max(T,0))+2)+4,z=(be,Te,q)=>{const vt=Math.max(0,Math.floor(j(be*s,0,q)-k)),Ye=Math.min(q,Math.ceil(j(Te*s,0,q)+k)),bt=Math.min(q,Math.ceil((Ye-vt)/yo.grain)*yo.grain);return[Math.max(0,Math.min(vt,q-bt)),bt]},[W,fe]=z(a.cx+Math.min(0,C*(a.bodyX-I))-A,a.cx+Math.max(0,C*(a.bodyX+I))+A,r),[ve,ge]=z(a.cy-C*O-A,a.cy+C*O+A,p);return fe*ge<yo.most*r*p?{x:W,y:ve,w:fe,h:ge}:null},$a=(t,a)=>!t||!!a&&t.x<=a.x&&t.y<=a.y&&t.x+t.w>=a.x+a.w&&t.y+t.h>=a.y+a.h,Wt={pad:3,most:.85},Ha=(t,a,s,r,p,c)=>{var Oe;if(p||c||t.blob||t.droplet&&t.droplet.r>0||(Oe=t.droplets)!=null&&Oe.length)return null;const n=t.unit,S=Math.max(t.hx/n,.5),C=Math.max(t.hy/n,.5);let I=S,O=C,A=C;if(t.shadow*t.strength>0){const xe=t.shadowSoftness,be=t.shadowOffset;if(!(xe>0)||!Number.isFinite(be))return null;I=S+1.5*xe,O=C+Math.max(0,xe-be,1.5*xe-1.6*be),A=C+Math.max(0,xe+be,1.5*xe+1.6*be)}const T=n*a,k=(t.cx+t.bodyX)/n,z=t.cy/n,W=Math.max(0,Math.floor((k-I)*T)-Wt.pad),fe=Math.min(s,Math.ceil((k+I)*T)+Wt.pad),ve=Math.max(0,Math.floor((z-O)*T)-Wt.pad),ge=Math.min(r,Math.ceil((z+A)*T)+Wt.pad);return fe>W&&ge>ve&&(fe-W)*(ge-ve)<Wt.most*s*r?{x:W,y:ve,w:fe-W,h:ge-ve}:null},Mo=(t,a,s,r,p=!1,c=!1)=>{var ta,oa,aa,na,sa,ra,ia,la,ca,ha,ua,da,fa,ga;const n=r!==void 0?r:t.lens(a);let S=Et.get(t);if(S||Et.set(t,S={sent:[],box:""}),!n||n.width<2||n.height<2){t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height),S.sent.length=0;return}const C=`${n.left}|${n.top}|${n.width}|${n.height}`;if(C!==S.box){S.box=C;const w=t.canvas.style;w.left=`${n.left}px`,w.top=`${n.top}px`,w.width=`${n.width}px`,w.height=`${n.height}px`}const I=Math.min(window.devicePixelRatio||1,2),O=Math.max(2,Math.round(n.width*I)),A=Math.max(2,Math.round(n.height*I));(t.canvas.width!==O||t.canvas.height!==A)&&(t.canvas.width=O,t.canvas.height=A,S.sent.length=0);const T=n.unit,k=n.refraction;let z=!0,W,fe;const ve=!!k&&k.paint.length>1,ge=G(n,I),Oe=k!=null&&k.part?Ga(t,n,I,O,A,ge):null;if(k){W=L.get(t),W||L.set(t,W={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});const w=performance.now(),Ne=W.w===O&&W.h===A&&W.skip===ge,Fe=$a(W.held,Oe);he.active&&Math.abs(he.x-n.screenX)<=n.width/2+Lt.reach&&Math.abs(he.y-n.screenY)<=n.height/2+Lt.reach&&(W.near=w);const Ge=c&&w-W.near>Lt.after;if(z=!s&&Ne&&Fe&&(p||Ge||w-W.at<Qe),!z){const et=ge?Math.max(2,Math.ceil(O/2**ge)):O,tt=ge?Math.max(2,Math.ceil(A/2**ge)):A,ye=x(et,tt,ve?O:0,ve?A:0);ye.back.ctx.setTransform(1,0,0,1,0,0),ye.back.ctx.clearRect(0,0,et,tt),ge?ye.back.ctx.setTransform(et/n.width,0,0,tt/n.height,0,0):ye.back.ctx.setTransform(I,0,0,I,0,0),ve&&ye.front&&(ye.front.ctx.setTransform(1,0,0,1,0,0),ye.front.ctx.clearRect(0,0,O,A),ye.front.ctx.setTransform(I,0,0,I,0,0)),z=k.paint(ye.back.ctx,(ye.front??D).ctx)===!1&&Ne&&Fe,z||(fe=ye,W.w=O,W.h=A,W.skip=ge,W.at=w)}}$e.length=Ze.length=gt.length=0;const xe=k?j((1-k.frost)/.4):0,be=n.strength*Math.max(0,((ta=n.tune)==null?void 0:ta.mirror)??1)*xe,Te=be>.001?n.reflection:void 0;if(a&&n.reflection&&!Te){const w=Q.get(t);w&&(w.due=!0)}let q,vt=!1,Ye,bt=-1;if(Te){let w=Q.get(t);w||(J(),Q.set(t,w={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Ye=w;const Ne=w,Fe=j(Te.height*te.reach,te.reachMin,Math.max(te.reachMin,te.reachMax)),Ge=Math.max(2,Math.ceil((n.width+2*Fe)*ie)),et=Math.max(2,Math.ceil((n.height+2*Fe)*ie)),tt=performance.now();if((a||Te.live&&s||w.w!==Ge||w.h!==et||w.reach!==Fe)&&(w.due=!0),!(w.due&&w.w&&t.around==="moving"&&!Te.live)){if(w.due&&w.w&&qe&&!Te.live&&tt-w.at<Je)w.busy=!0;else if(w.due&&w.w&&tt-w.at<Ie)w.timer||(w.timer=window.setTimeout(()=>{Ne.timer=0,Q.get(t)===Ne&&(t.repaint=!0,we())},Ie-(tt-w.at)));else if(w.due){w.due=!1,(ae.canvas.width!==Ge||ae.canvas.height!==et)&&(ae.canvas.width=Ge,ae.canvas.height=et);const ye=ae.ctx;ye.setTransform(1,0,0,1,0,0),ye.clearRect(0,0,Ge,et),ye.setTransform(ie,0,0,ie,Fe*ie,Fe*ie),Te.paint(ye,Fe),q=w,w.since&&tt-w.since>=w.over&&ee(w);const pa=Math.max(0,Te.live?Math.min(te.fade,Ie):te.fade),ma=w.pic.tex!==null&&w.w===Ge&&w.h===et&&w.reach===Fe,ko=pa>0?V(ae.canvas):null;ma&&ko&&w.glance&&Ee(ko,w.glance)&&J()?(vt=!0,w.since=tt,w.over=pa,w.even=!!Te.live,w.dx=(n.left-w.left)*ie/Ge,w.dy=-(n.top-w.top)*ie/et):ma||(w.since=0),w.glance=ko,w.w=Ge,w.h=et,w.at=tt,w.left=n.left,w.top=n.top,w.reach=Fe,Z.push(w),z=!1}}if(w.since){z=!1;const ye=(tt-w.since)/w.over;bt=ye>=1?1:w.even?ye:.5-.5*Math.cos(Math.PI*ye),ye<1&&me.add(t)}R("uAroundBox",(w.left-n.left-w.reach)/T,(w.top-n.top-w.reach)/T,w.w/ie/T,w.h/ie/T),R("uAroundScale",ie*T),R("uReach",Fe/T)}else R("uAroundBox",0,0,1,1),R("uAroundScale",1),R("uReach",0);R("uTextured",k?1:0),R("uRefract",(k==null?void 0:k.refract)??0),R("uMag",(k==null?void 0:k.magnify)??0),R("uDisp",(k==null?void 0:k.dispersion)??0),R("uBlurCenter",(k==null?void 0:k.blurCenter)??0),R("uBlurEdge",(k==null?void 0:k.blurEdge)??0),R("uBlurShift",Math.log2(Math.max(T*I/2.27,.001))),R("uFrost",(k==null?void 0:k.frost)??0),R("uBackSkip",ge),R("uFrostBlur",Math.max(0,(k==null?void 0:k.blur)??0)/T),R("uFrostMix",j((k==null?void 0:k.blurMix)??1));const io=Math.max(0,(k==null?void 0:k.radial)??0);R("uRadial",io*window.innerWidth/T,io*window.innerHeight/T);const Ue=k!=null&&k.bezel&&k.bezel.depth>0?k.bezel:void 0;R("uBezel",Ue?Ue.depth/T:0,Ue?Ue.bend/T:0,Ue?j(Ue.zoom??1,.25,8):1,Ue?Math.max(0,Ue.split??0):0),R("uBezelShine",Ue?j(Ue.shine??0):0),R("uCssPx",1/T),R("uSize",O,A),R("uRoom",Math.max(0,((oa=n.room)==null?void 0:oa.x)??0)*I,Math.max(0,((aa=n.room)==null?void 0:aa.top)??0)*I),R("uUnit",T*I),R("uDevicePx",1/(T*I)),R("uCenter",n.cx/T,n.cy/T),R("uHalf",Math.max(n.hx/T,.5),Math.max(n.hy/T,.5));const ct=Math.max(0,Math.min(n.radius,n.hx-.5,n.hy-.5)/T);R("uRadius",ct);const $t=k?Ue?Ue.depth/T:n.band??0:0;R("uBand",$t);const ke=w=>Math.min(Math.max(w,$t),Math.max(0,(Math.min(n.hx,n.hy)-.5)/T));R("uFieldRadius",ke(ct));const[Nt,Pt,Ht,jo]=n.corners?n.corners.map(w=>Math.max(0,Math.min(w,n.hx-.5,n.hy-.5)/T)):[ct,ct,ct,ct];R("uCorners",Nt,Pt,Ht,jo),R("uFieldCorners",ke(Nt),ke(Pt),ke(Ht),ke(jo)),R("uBodyX",n.bodyX/T),R("uDrop",(((na=n.droplet)==null?void 0:na.x)??0)/T,(((sa=n.droplet)==null?void 0:sa.r)??0)/T,(((ra=n.droplet)==null?void 0:ra.k)??0)/T);const It=n.droplets,Vo=It?Math.min(Ba.length,It.length):0;R("uDropCount",Vo);for(let w=0;w<Vo;w++)R(Ba[w],It[w].x/T,It[w].y/T,It[w].r/T,It[w].k/T);const $=n.blob;R("uBlob",(($==null?void 0:$.x)??0)/T,(($==null?void 0:$.y)??0)/T,(($==null?void 0:$.hx)??0)/T,(($==null?void 0:$.hy)??0)/T),R("uBlobShape",(($==null?void 0:$.r)??0)/T,(($==null?void 0:$.k)??0)/T),R("uBlobNeck",(((ia=$==null?void 0:$.neck)==null?void 0:ia.x)??0)/T,(((la=$==null?void 0:$.neck)==null?void 0:la.w)??0)/T),R("uBlobFade",((ca=$==null?void 0:$.fade)==null?void 0:ca.amount)??0,((ha=$==null?void 0:$.fade)==null?void 0:ha.reach)??.5);const re=$==null?void 0:$.material;R("uBlobMat",j((re==null?void 0:re.frost)??0),Math.max(0,(re==null?void 0:re.blur)??0)/T,Math.max(.05,(re==null?void 0:re.bendCurve)??1.6),.35*Math.max(.05,(re==null?void 0:re.bendDepth)??1)),R("uBlobLine",Math.max(0,(re==null?void 0:re.borderWidth)??0)/T,j((re==null?void 0:re.borderAlpha)??0),re?1:0,j((re==null?void 0:re.borderShade)??1));const To=(re==null?void 0:re.color)??n.color;R("uBlobLook",To[0],To[1],To[2],Math.max(0,(re==null?void 0:re.saturation)??((ua=n.tune)==null?void 0:ua.saturation)??1)),R("uBevel",Math.max(n.bevel,2));const Ve=n.tune??{};R("uRim",.55*n.strength*(Ve.rim??1)),R("uCaustic",.08*n.strength*(Ve.caustic??1)),R("uInner",.1*n.strength*(Ve.inner??1)),R("uTopRefl",.3*n.strength*(Ve.reflection??1)),R("uTopBase",.02*n.strength*(Ve.reflection??1)),R("uRimWidth",Math.max(.05,Ve.rimWidth??1)),R("uFresnel",.02*(Ve.fresnel??1));const Ko=n.reflection?j(n.reflection.height*te.reach,te.reachMin,Math.max(te.reachMin,te.reachMax)):0,qa=Math.max(.01,te.depth)*Math.max(1,Math.min(n.hx,n.hy,Ko||1/0))/T;R("uMirror",j(te.line)*be,te.band*be,qa,j(te.dim)),R("uSoft",Math.max(0,te.soft)*Ko/T);const Eo=Math.max(te.near+te.mid+te.far,.001);R("uSeen",te.near/Eo,te.mid/Eo,te.far/Eo,Math.max(0,te.gain)),R("uBounce",Math.max(0,te.bounce),j(te.tint)*xe),R("uFall",Math.max(.05,te.fall)),R("uUnder",Math.max(0,te.under),Math.max(te.under+.001,te.underFull)),R("uBendCurve",Math.max(.05,Ve.bendCurve??1.6)),R("uEdgeBand",.35*Math.max(.05,Ve.bendDepth??1)),R("uSaturation",Math.max(0,Ve.saturation??1)),R("uFrostEdge",Math.max(.05,Ve.frostEdge??1)),R("uShadow",n.shadow*n.strength),R("uShadowSoft",n.shadowSoftness),R("uShadowOffset",n.shadowOffset),R("uShadowFlush",n.shadowFlush?1:0),R("uSurface",...n.surface),R("uColor",...n.color),R("uEdgeClear",n.edgeClear),R("uBorder",...n.border??n.color);const Ro=n.outline&&n.outline.alpha>0?Math.max(0,n.outline.width):0;R("uBorderWidth",n.border?(Math.max(0,n.borderWidth??1)+Ro)/T:0),R("uOutline",...((da=n.outline)==null?void 0:da.color)??n.color,Ro?j(n.outline.alpha):0),R("uOutlineWidth",Ro/T),R("uBorderAlpha",j(n.borderAlpha??1));const{aim:Jo,mix:ja}=_t(n);R("uLightDir",Math.cos(Jo),Math.sin(Jo)),R("uLightMix",ja);const de=n.glow??mt(t);R("uGlow",((de==null?void 0:de.x)??0)/T,((de==null?void 0:de.y)??0)/T,((de==null?void 0:de.r)??0)/T,Math.max(0,(de==null?void 0:de.amount)??0)),R("uGlowHalo",de!=null&&de.halo?de.halo.around==="blob"&&$?2:1:0,j(((fa=de==null?void 0:de.halo)==null?void 0:fa.amount)??0)),R("uGlowBlob",j((de==null?void 0:de.blob)??1));let pe=F.get(t);const Bt=n.lightOf&&n.lightOf!==t?F.get(n.lightOf):void 0;if(Bt)pe={...Bt,x:Bt.x+Bt.sx-Bt.bodyX-n.screenX,y:Bt.y+Bt.sy-n.screenY};else if(n.pointerLight!==!1){if(!pe){const Ne=P(t);pe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ne&&getComputedStyle(Ne).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},F.set(t,pe)}pe.sx=n.screenX+n.bodyX,pe.sy=n.screenY,pe.hx=n.hx,pe.hy=n.hy,pe.bodyX=n.bodyX,pe.blob=$?{x:$.x,y:$.y,hx:$.hx,hy:$.hy}:null;const w=pe.press||m.id!==-1&&Ce(t,pe)&&ue(t);w!==pe.press&&(N=!0,w&&(pe.x=m.x-n.screenX,pe.y=m.y-n.screenY,pe.onBlob=X(pe)&&(Math.abs(m.x-pe.sx)>pe.hx||Math.abs(m.y-pe.sy)>pe.hy))),pe.press=w}const Yt=pe?Io(pe,n):null;Yt?R("uLight",Yt[0]/T,Yt[1]/T,Yt[2]/T,Yt[3]):R("uLight",0,0,1,0);const yt=t.button===!0&&Mt.on?xt.get(t):void 0,lo=yt?Math.min(eo,yt.length/Ft):0;R("uNearCount",lo),lo&&R("uNearFade",Math.max(.01,Mt.lightFade));for(let w=0;w<lo;w++){const Ne=Do[w];for(let Fe=0;Fe<Ne.length;Fe++){const Ge=w*Ft+Fe*4;R(Ne[Fe],yt[Ge],yt[Ge+1],yt[Ge+2],yt[Ge+3])}R(Oa[w],yt[w*Ft+Ft-2],yt[w*Ft+Ft-1])}if(z&&S.sent.length===$e.length&&$e.every((w,Ne)=>w===S.sent[Ne]))return;S.sent=$e.slice(),(o.width<O||o.height<A)&&(o.width=Math.max(o.width,O),o.height=Math.max(o.height,A)),e.viewport(0,0,O,A),e.activeTexture(e.TEXTURE0),W&&fe?W.held=y(W.back,fe.back.canvas,!0,Oe):e.bindTexture(e.TEXTURE_2D,(W==null?void 0:W.back.tex)??je.back),e.activeTexture(e.TEXTURE1),W&&(fe!=null&&fe.front)&&ve?y(W.front,fe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ve&&(W==null?void 0:W.front.tex)||je.front),q&&vt?([q.pic,q.was]=[q.was,q.pic],e.activeTexture(e.TEXTURE5),y(q.next,ae.canvas,!0)):q&&(e.activeTexture(q.since?e.TEXTURE5:e.TEXTURE2),y(q.since?q.next:q.pic,ae.canvas,!0)),Ye!=null&&Ye.since&&(bt>=1?ee(Ye):Pe(Ye,bt,O,A)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,(Ye==null?void 0:Ye.pic.tex)||je.back),Qt();const Qo=k&&!($!=null&&$.material)?Math.max(0,k.blur??0)*Math.min(1,Math.max(.05,Ve.frostEdge??1))*I:0,ht=Qo>=St.sigma&&4*n.hx*n.hy*I*I>=St.area?Math.min(St.most,Math.floor(Qo/St.texel)):0,Zo=ht>=2?Math.ceil(O/ht)+1:0,ea=ht>=2?Math.ceil(A/ht)+1:0;if(ht>=2&&Jt(Zo,ea)){const w=1/(ht*ce.w),Ne=1/(ht*ce.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,je.front),e.bindFramebuffer(e.FRAMEBUFFER,ce.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Zo,ea),e.uniform4f(Be,1,ht,w,Ne),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,O,A),e.bindTexture(e.TEXTURE_2D,ce.tex),e.uniform4f(Be,2,ht,w,Ne),st=2}else st&&(e.uniform4f(Be,0,1,0,0),st=0);const Xe=Ha(n,I,O,A,lo,!!(de!=null&&de.halo));Xe&&(e.enable(e.SCISSOR_TEST),e.scissor(Xe.x,A-Xe.y-Xe.h,Xe.w,Xe.h)),e.drawArrays(e.TRIANGLES,0,3),t.ctx.clearRect(0,0,O,A),Xe?(e.disable(e.SCISSOR_TEST),t.ctx.drawImage(o,Xe.x,o.height-A+Xe.y,Xe.w,Xe.h,Xe.x,Xe.y,Xe.w,Xe.h)):t.ctx.drawImage(o,0,o.height-A,O,A,0,0,O,A),(ga=t.drawn)==null||ga.call(t)},Gt=new Set,Oo=t=>{let a=!1;for(const s of[...Gt])s(t)?a=!0:Gt.delete(s);return a};let oo=!1,ao=0;const Uo=t=>{const a=ao?Math.min((t-ao)/1e3,.03333333333333333):.016666666666666666;ao=t,oo=Oo(a),oo?requestAnimationFrame(Uo):ao=0},Xo=()=>{oo||!Gt.size||(oo=!0,requestAnimationFrame(Uo))};let no=0,so=0;const Ya=t=>{if(no=0,Rt)return;const a=so?Math.min((t-so)/1e3,1/30):1/60;so=t;const s=rt.matches,r=he.active&&!s?1:0,p=he.mix;he.mix+=(r-he.mix)*Math.min(1,a*6),Math.abs(he.mix-r)<.002&&(he.mix=r);const c=he.moved||he.mix!==p;he.moved=!1;let n=he.mix!==r;qe=ft||n,Oo(a)&&(n=qe=!0);const S=[];let C=!1,I=!1,O=to;to=!1;for(const A of We){const T=A.step(a,s),k=lt(A,a,s),z=T||k,W=Se(A,a,s),fe=ot(A,a,s),ve=W||fe;(z||ve)&&(n=qe=!0);const ge=A.button===!0;ge&&A.visible!==bo.has(A)&&(O=!0);let Oe=me.delete(A);if(!A.visible)continue;const xe=A.repaint===!0;if(A.around==="changed"){const be=Q.get(A);be&&C?I=!0:(A.around=void 0,be&&(C=Oe=be.due=!0))}if(z||ve||A.dirty||xe||c||Oe){const be=!(z||ve||A.dirty||xe||c),Te=A.dirty;A.dirty=!1,A.repaint=!1;const q=!(z||ve||Te||xe);ge?S.push({v:A,refresh:Te,repaint:z||Te||xe,kept:be,lightOnly:q}):Mo(A,Te,z||Te||xe,void 0,be,q)}}if(S.length||O){const A=new Map;for(const z of S)A.set(z.v,z.v.lens(z.refresh));const{changed:T,regrouped:k}=Wa(A);for(const z of S)Mo(z.v,z.refresh,z.repaint||k.has(z.v),A.get(z.v),z.kept,z.lightOnly&&!T.has(z.v)&&!k.has(z.v));for(const z of T)z.visible&&!S.some(W=>W.v===z)&&Mo(z,!1,k.has(z),A.get(z))}if(N&&(n=!0),N=!1,n)for(const A of Z)A.busy=!0;if(Z.length=0,ft=n,n)we();else{no||(so=0);let A=!1;for(const[T,k]of Q)k.busy&&(k.busy=!1,k.due=!0,k.at=0,T.repaint=!0,A=!0);A&&we()}(me.size||I)&&we()},we=()=>{!no&&!Rt&&(no=requestAnimationFrame(Ya))},ro=()=>{for(const t of We)t.dirty=!0;we()},_o=120,He={at:0,timer:0,boxes:new Set,beside:new Set},Wo=()=>{const t=_o-(performance.now()-He.at);if(t>1){He.timer=window.setTimeout(Wo,t);return}He.timer=0,He.boxes.clear();let a=!1;for(const s of He.beside)We.has(s)&&(s.around="changed",a=!0);He.beside.clear(),a&&we()};window.addEventListener("scroll",t=>{const a=t.target instanceof Element?t.target:null;if(!(!a||!Q.size)){if(!He.boxes.has(a)){He.boxes.add(a);let s;for(const[r,p]of Q){if(!r.visible||!p.w||He.beside.has(r)||a.contains(r.canvas))continue;s??(s=a.getBoundingClientRect());const c=r.canvas.getBoundingClientRect();s.right>c.left-p.reach&&s.left<c.right+p.reach&&s.bottom>c.top-p.reach&&s.top<c.bottom+p.reach&&(He.beside.add(r),r.around="moving")}}He.at=t.timeStamp,He.timer||(He.timer=window.setTimeout(Wo,_o))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(he.x=t.clientX,he.y=t.clientY,he.active=!0,he.moved=!0,we())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{he.active=!1,he.moved=!0,we()}),window.addEventListener("pointerdown",t=>{var c;if(t.button!==0||rt.matches||!(t.target instanceof Node)||Lo.has(t))return;let a=null,s=null;for(const n of We){const S=P(n);if(!(n.pull!==!0||!S||!S.contains(t.target)||S.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if((c=Ae.get(n))!=null&&c.by)return;(!s||s.contains(S))&&(a=n,s=S)}}if(!a||!s)return;const r=it(a);if(!r.moved){const n=getComputedStyle(s).translate;r.own=!n||n==="none"?null:n.split(" ")}const p=wt(s,r);r.by={id:t.pointerId,x:t.clientX,y:t.clientY,nowX:t.clientX,nowY:t.clientY,cx:p.x,cy:p.y,lastX:p.x,lastY:p.y,size:Math.max(s.offsetWidth,s.offsetHeight)},r.driftX=r.driftY=0,a.held=!0,we()},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{var a;for(const s of Ae.values())((a=s.by)==null?void 0:a.id)===t.pointerId&&(s.by.nowX=t.clientX,s.by.nowY=t.clientY,we())},{passive:!0,capture:!0});const Go=t=>{var a;for(const[s,r]of Ae)((a=r.by)==null?void 0:a.id)===t.pointerId&&(at(s,r),we())};window.addEventListener("pointerup",Go,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Go,{passive:!0,capture:!0});const So=()=>{he.moved=!0,we()};window.addEventListener("pointermove",t=>{t.pointerId===m.id&&(m.x=t.clientX,m.y=t.clientY,m.over=t.target,So())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{t.button!==0||Lo.has(t)||(m.x=t.clientX,m.y=t.clientY,m.over=t.target,m.id=t.pointerId,So())},{passive:!0,capture:!0});const $o=t=>{if(t.pointerId===m.id){m.id=-1;for(const a of F.values())a.press=!1;So()}};window.addEventListener("pointerup",$o,{passive:!0,capture:!0}),window.addEventListener("pointercancel",$o,{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{if(t.button!==0||Lo.has(t)||!(t.target instanceof Node))return;const a=t.target instanceof Element?t.target.closest(Le):null,s=a&&!a.matches('[data-disabled], [aria-disabled="true"]')?a:null;let r=null,p=null;for(const n of We){const S=P(n);!S||S.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(n.button===!0?!(n.pressArea??S).contains(t.target):!s||n.choices===!1||!n.visible||!S.contains(s))||(!p||p.contains(S))&&(r=n,p=S)}const c=r&&ze(r,t.clientX,t.clientY,r.button===!0?void 0:s??void 0);c&&(c.by=t.pointerId)},{passive:!0,capture:!0});const Ho=t=>{for(const a of Re.values())a.by===t.pointerId&&(a.by=-1,we())};window.addEventListener("pointerup",Ho,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ho,{passive:!0,capture:!0});const Yo=t=>{if(t.key!==" "&&t.key!=="Enter")return;const a=t.type==="keydown";if(a&&t.repeat)return;if(!a){for(const S of Re.values())S.key=!1;return we()}const s=document.activeElement;if(!s)return;const r=s.closest(Le),p=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null;let c=null,n=null;for(const S of We){const C=P(S);if(!(!C||C.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(S.button===!0){if(!s.contains(S.canvas))continue;const I=ze(S);I&&(I.key=!0)}else p&&S.choices!==!1&&S.visible&&C.contains(p)&&(!n||n.contains(C))&&(c=S,n=C)}if(c&&p){const S=p.getBoundingClientRect(),C=ze(c,S.left+S.width/2,S.top+S.height/2,p);C&&(C.key=!0)}we()};window.addEventListener("keydown",Yo,!0),window.addEventListener("keyup",Yo,!0),window.addEventListener("focusout",()=>{for(const t of Re.values())t.key=!1;we()},!0);const qo=t=>{if(t.key!==" "&&t.key!=="Enter")return;const a=t.type==="keydown";if(a&&t.repeat)return;const s=document.activeElement;for(const[r,p]of F){const c=a&&!p.free&&!!s&&s.contains(r.canvas);c&&!p.key&&!p.press&&(p.x=p.bodyX,p.y=0),p.key=c}we()};return window.addEventListener("keydown",qo,!0),window.addEventListener("keyup",qo,!0),window.addEventListener("focusout",()=>{for(const t of F.values())t.key=!1;we()},!0),new MutationObserver(ro).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ro).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ro),window.addEventListener("resize",ro,{passive:!0}),o.addEventListener("webglcontextlost",()=>{Rt=!0;for(const t of We)t.lost(),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height);for(const[t,a]of Ae){const s=P(t);t.held=!1,s&&a.moved&&(s.style.translate=""),s&&a.scaled&&(s.style.scale="")}Ae.clear(),Xo(),mo=void 0}),{add:t=>{We.add(t),to=!0,we()},remove:t=>{We.delete(t),F.delete(t),Re.delete(t),t.button===!0&&(to=!0,we()),xt.delete(t),bo.delete(t),t.near=void 0;const a=Ae.get(t);if(a){Ae.delete(t),t.held=!1;const p=P(t);p&&a.moved&&(p.style.translate=""),p&&a.scaled&&(p.style.scale="")}const s=Q.get(t);s&&(Q.delete(t),me.delete(t),clearTimeout(s.timer),e.deleteTexture(s.pic.tex),e.deleteTexture(s.was.tex),e.deleteTexture(s.next.tex));const r=L.get(t);r&&(L.delete(t),e.deleteTexture(r.back.tex),e.deleteTexture(r.front.tex))},wake:we,light:(t,a)=>{t.button===!0||a!=null&&a.press?ze(t,void 0,void 0,void 0,a==null?void 0:a.on,(a==null?void 0:a.press)===!0&&t.button!==!0,a==null?void 0:a.brief):ze(t,void 0,void 0,(a==null?void 0:a.on)??P(t)??void 0,void 0,!1,a==null?void 0:a.brief)},lit:t=>{var a,s;return(((a=Re.get(t))==null?void 0:a.glow.x)??0)>.004||(((s=F.get(t))==null?void 0:s.glow.x)??0)>.004},drive:t=>(Gt.add(t),Rt?Xo():we(),()=>void Gt.delete(t)),resolveColor:Zt}}let mo;function yn(){return typeof window>"u"?null:(mo===void 0&&(mo=bn()),mo)}function Mn(o,e){const l=o&&getComputedStyle(o).getPropertyValue("--under").trim(),d=[];l&&d.push(e(l));for(let h=o;h&&!(d.length&&d[d.length-1][3]>.99);h=h.parentElement){const f=e(getComputedStyle(h).backgroundColor);f[3]>0&&d.push(f)}const i=getComputedStyle(document.documentElement).colorScheme.includes("dark");return d.reduceRight((h,f)=>[0,1,2].map(v=>h[v]+(f[v]-h[v])*f[3]),i?[0,0,0]:[1,1,1])}const Fo=80,po=Fo*1.35/120,Sn=.12,Tn=.35,En=100,Rn=80,wo=o=>o.currentCSSZoom||1;function Ca(o,e,l){const d=getComputedStyle(o).borderTopLeftRadius;return d.endsWith("%")?Math.min(e,l)*parseFloat(d)/100:(parseFloat(d)||0)*wo(o)}const La=new WeakMap;function Aa(o,e,l,d,i,h,f,v){let E=La.get(e);E||La.set(e,E=new Map);let M=E.get(l);if(!M){const u=e.cloneNode(!0);u.removeAttribute("class"),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(h)),u.setAttribute("height",String(f)),u.style.color=l,M=new Image,M.onload=v,M.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(u))}`,E.set(l,M)}M.complete&&M.naturalWidth&&o.drawImage(M,d,i,h,f)}const Fa=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function kn(o,e,l,d,i,h){const f=l.getBoundingClientRect(),v=wo(l);let E;try{E=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}const M=u=>{var Y;if(u instanceof HTMLCanvasElement||u.hasAttribute("data-glass-highlight"))return;const g=getComputedStyle(u);if(g.display==="none"||g.visibility==="hidden")return;const y=u.getBoundingClientRect(),B=y.left-f.left,D=y.top-f.top;if(u instanceof SVGSVGElement){if(y.width<1||y.height<1)return;Aa(o,u,i(g.color),B,D,y.width,y.height,h),Aa(e,u,d,B,D,y.width,y.height,h);return}if(g.display!=="contents"&&y.width>1&&y.height>1){const U=Math.min((parseFloat(g.borderTopLeftRadius)||0)*v,y.width/2,y.height/2);Fa(g.backgroundColor)&&(o.beginPath(),o.roundRect(B,D,y.width,y.height,U),o.fillStyle=g.backgroundColor,o.fill());const _=(parseFloat(g.borderTopWidth)||0)*v;_>0&&g.borderTopStyle!=="none"&&Fa(g.borderTopColor)&&(o.beginPath(),o.roundRect(B+_/2,D+_/2,y.width-_,y.height-_,Math.max(0,U-_/2)),o.lineWidth=_,o.strokeStyle=g.borderTopColor,o.stroke())}for(const U of u.childNodes)if(U instanceof Element)M(U);else if(U.nodeType===Node.TEXT_NODE&&((Y=U.textContent)!=null&&Y.trim())){const _=document.createRange();_.selectNodeContents(U);const H=_.getBoundingClientRect();if(H.width<1)continue;const x=U.textContent.trim(),b=g.textTransform==="uppercase"?x.toLocaleUpperCase(E):g.textTransform==="lowercase"?x.toLocaleLowerCase(E):x;for(const[G,L]of[[o,i(g.color)],[e,d]]){G.font=`${g.fontStyle} ${g.fontWeight} ${parseFloat(g.fontSize)*v}px ${g.fontFamily}`,G.letterSpacing=g.letterSpacing==="normal"?"0px":`${parseFloat(g.letterSpacing)*v}px`,G.textAlign="left",G.textBaseline="alphabetic";const ae=G.measureText(b);G.fillStyle=L,G.fillText(b,H.left-f.left,H.top-f.top+(H.height-ae.fontBoundingBoxAscent-ae.fontBoundingBoxDescent)/2+ae.fontBoundingBoxAscent)}}};M(l)}function Na({value:o,orientation:e,disabled:l=!1}){const d=co.useRef(null),i=co.useRef(null);return co.useEffect(()=>{const h=d.current,f=h==null?void 0:h.parentElement,v=h==null?void 0:h.getContext("2d"),E=l?null:yn();if(!h||!f||!v||!E)return;const M=window.matchMedia("(prefers-reduced-motion: reduce)");let u=null,g=!1,y=!1,B=!1,D=-1,Y=!1,U=null,_=null,H=!1,x=!1,b=0,G=0,L=null,ae=[0,0,0],Z=[1,1,1],Q="white",ie=[1,1,1];const me=m=>{const[F,N,P]=m.map(X=>X<=.04045?X/12.92:((X+.055)/1.055)**2.4);return .2126*F+.7152*N+.0722*P},oe=m=>{const F=E.resolveColor(m),N=me([0,1,2].map(X=>_e(ie[X],F[X],F[3]))),P=me(ie);return(Math.max(N,P)+.05)/(Math.min(N,P)+.05)},le=m=>oe(Q)>=oe(m)?Q:m,ne={x:0,v:0},K={x:0,v:0},V={x:0,v:0},Ee={x:0,v:0},se={x:0,v:0},J={x:0,v:0},ee={x:1,v:0},Pe=m=>{ne.x=m.x,K.x=m.y,V.x=m.w,Ee.x=m.h,se.x=m.r??Math.min(m.w,m.h)/2,ne.v=K.v=V.v=Ee.v=se.v=0},Ie=()=>[...f.querySelectorAll('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]')].map(m=>{const F=f.getBoundingClientRect(),N=m.getBoundingClientRect();return{el:m,x:N.left-F.left+N.width/2,y:N.top-F.top+N.height/2,w:N.width,h:N.height}}),Je=m=>m.length>=2&&Math.min(...m.map(F=>F.x+F.w/2))>Math.max(...m.map(F=>F.x-F.w/2))&&Math.max(...m.map(F=>F.y))-Math.min(...m.map(F=>F.y))>.5,qe=()=>{if(e==="vertical"||e==="horizontal")y=e==="vertical";else{const m=f.getAttribute("aria-orientation")??f.getAttribute("data-orientation");y=m==="vertical"||m==="horizontal"?m==="vertical":Je(Ie())}f.style.touchAction=y?"pan-x":"pan-y"},ft=(m,F,N,P,X)=>{if(y){const ue=N.map(Se=>Se.y);return{x:P.x,y:j(F,Math.min(...ue),Math.max(...ue)),w:P.w,h:P.h,r:X}}const Ce=N.map(ue=>ue.x);return{x:j(m,Math.min(...Ce),Math.max(...Ce)),y:P.y,w:P.w,h:P.h,r:X}},je=(m,F,N=Ie())=>{const P=y&&Je(N);let X=null,Ce=1/0;for(const ue of N){const Se=y?Math.abs(ue.y-F)+(P?0:Math.max(0,Math.abs(ue.x-m)-ue.w/2)*4):Math.abs(ue.x-m)+Math.abs(ue.y-F)*4;Se<Ce&&(Ce=Se,X=ue)}return X},Qe=()=>{g=!1,J.x=J.v=0,H=x=!1,ee.x=1,ee.v=0,L==null||L.cancel(),L=null,u&&Pe(u),delete f.dataset.glassMoving,delete f.dataset.glassTraveling,Be.dirty=!0,setTimeout(()=>{var F;const m=(F=f.querySelector("[data-glass-highlight]"))==null?void 0:F.parentElement;!g&&m&&(Q=getComputedStyle(m).color)},400)};let Lt=!1;const St=()=>{g||!u||(Pe(u),g=!0)},Be={canvas:h,ctx:v,dirty:!1,visible:!1,step:(m,F)=>{if(!g||!u)return!1;if(F)return Qe(),!1;let N=u;const P=U!==null||_!==null;if(P){const it=Ie(),wt=U??ne.x,at=_??K.x,lt=je(wt,at,it);lt&&it.length&&(N=ft(wt,at,it,lt,u.r))}else H&&(N={x:ne.x,y:K.x,w:V.x,h:Ee.x,r:u.r});const X=P?fo.drag:fo.slide,Ce=Ke(ne,N.x,X,m),ue=Ke(K,N.y,X,m),Se=Ke(V,N.w,X,m),Le=Ke(Ee,N.h,X,m),Re=N.r!==null&&Ke(se,N.r,X,m),De=!P&&Math.hypot(ne.x-N.x,K.x-N.y)>(y?u.h:u.w)*.06;Lt&&!De&&!B&&!H&&!x&&E.light(Be,{brief:!0}),Lt=De;const ze=B||De||H;!ze||x?delete f.dataset.glassTraveling:"glassMoving"in f.dataset&&(f.dataset.glassTraveling="");const ot=Ke(J,ze?1:0,fo.press,m),mt=Ke(ee,x?0:1,fo.press,m);if(x&&ee.x<.02)return Qe(),!1;const Ae=Ce||ue||Se||Le||ot||Re||mt;return!Ae&&!B&&!H&&!E.lit(Be)&&Qe(),Ae},lens:()=>{if(!g||!u)return null;const m=j(ee.x,0,1.15);if(m<.02)return null;ce();const F=j(J.x,-.12,1.15),N=j(J.x),P=1-N,X=16,Ce=Math.max(u.h,Ee.x),ue=Math.round(Ce*.3+6),Se=Math.round(Ce*1.1+8),Le=f.getBoundingClientRect();h.style.zoom=String(1/wo(f));const Re=Ee.x/Fo*m,De=1+Tn*F,ze=V.x/2*(1+Sn*F)*m,ot=Ee.x/2*De*m,mt=_e(Fo*.42,62*po,N),Ae=u.r===null,it="glassCalm"in f.dataset?.3:1,wt=Ae?999:Math.min(se.x*De*m,ze,ot);return{left:-X,top:-ue,width:Le.width+2*X,height:Le.height+ue+Se,unit:Re,cx:X+ne.x,cy:ue+K.x,hx:ze,hy:ot,radius:wt,bodyX:0,bevel:Ae?mt:Math.min(mt,wt/Re*1.2),band:Ae?void 0:mt*.35,shadow:.12*_e(.55,1,N),shadowSoftness:34*po*_e(.6,1,N),shadowOffset:22*po*_e(.5,1,N),strength:N,color:ae,surface:Z,edgeClear:0,refraction:{paint:(at,lt)=>{at.translate(X,ue),lt.translate(X,ue),kn(at,lt,f,Q,le,()=>{Be.dirty=!0,E.wake()})},refract:_e(6,37,N)*po*_e(.06,1,N)*it,magnify:.12*N,dispersion:.12*N*it,blurCenter:_e(.35,4,P),blurEdge:_e(2.2,4,P),frost:P},cursorLight:!0,pointerLight:!0,reflection:{height:Ce,paint:(at,lt)=>{fn(at,document.body,{left:Le.left-X,top:Le.top-ue,width:Le.width+2*X,height:Le.height+ue+Se},lt,{skip:_t=>_t===h||_t.hasAttribute("data-glass-skip"),onStale:()=>{Be.dirty=!0,E.wake()}})}},screenX:Le.left+ne.x,screenY:Le.top+K.x}},drawn:()=>{!g||"glassMoving"in f.dataset||(f.dataset.glassMoving="",f.dataset.glassTraveling="")},lost:()=>{clearTimeout(b),clearTimeout(G),B=!1,D=-1,U=_=null,Qe()}};let st=null;const ce=()=>{if(!(st!=null&&st.isConnected))return;const m=E.resolveColor(getComputedStyle(st).backgroundColor);ae=[m[0],m[1],m[2]]},Jt=()=>{const m=f.querySelector("[data-glass-highlight]"),F=m==null?void 0:m.parentElement;if(!m||!F)return null;const N=f.getBoundingClientRect(),P=F.getBoundingClientRect();if(P.width<2||P.height<2)return null;st=m,ce();const X=Mn(f.parentElement,E.resolveColor),Ce=getComputedStyle(f),ue=f.classList.contains("g"),Se=E.resolveColor(ue?Ce.getPropertyValue("--g-tint").trim():Ce.backgroundColor);if(ue)for(const ot of[0,1,2])X[ot]=_e(X[ot],Se[ot],Se[3]);Z=[X[0],X[1],X[2]],ie=[_e(X[0],Se[0],Se[3]),_e(X[1],Se[1],Se[3]),_e(X[2],Se[2],Se[3])];const Le=getComputedStyle(F);g||(Q=Le.color);let Re=Ca(m,P.width,P.height);(Le.overflowX!=="visible"||Le.overflowY!=="visible")&&(Re=Math.max(Re,Ca(F,P.width,P.height)));const De=P.width,ze=P.height;return{x:P.left-N.left+De/2,y:P.top-N.top+ze/2,w:De,h:ze,r:Re>=Math.min(De,ze)/2-.5?null:Re}},Tt=m=>{const F=Q,N=u,P=Jt();if(!(P&&N&&Math.abs(P.x-N.x)<.5&&Math.abs(P.y-N.y)<.5&&Math.abs(P.w-N.w)<.5&&Math.abs(P.h-N.h)<.5&&P.r===N.r)){if(H&&(H=x=!1,clearTimeout(G),L==null||L.cancel(),L=null),!m||Y||!P||!N||!Be.visible||M.matches){u=P,g&&!B&&Qe(),Be.visible||v.clearRect(0,0,h.width,h.height);return}Q=F,St(),u=P,E.wake()}};i.current=Tt,Tt(!1);let Ut=0,$e=0,Ze=!1;const gt=m=>m.clientX-f.getBoundingClientRect().left,R=m=>m.clientY-f.getBoundingClientRect().top,Xt=()=>{if(b=0,!B||g||!u||!Be.visible)return;const m=Ie();if(!m.length)return;const F=U??Ut,N=_??$e,P=je(F,N,m);if(!P)return;Pe(ft(F,N,m,P,u.r)),ee.x=ee.v=0,J.x=1,J.v=0,H=g=!0,U=F,_=N;const X=f.querySelector("[data-glass-highlight]");L=(X==null?void 0:X.animate([{opacity:getComputedStyle(X).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"}))??null,E.wake()},Qt=()=>{G=0,!(!H||B)&&(x=!0,L==null||L.reverse(),E.wake())};let Et=null;const We=m=>{var X;if(m.pointerId!==D)return;const F=gt(m),N=R(m);if(!Ze&&Math.abs(y?N-$e:F-Ut)<4)return;Ze=!0,y?_=N:U=F,b&&(clearTimeout(b),Xt());const P=((X=je(U??ne.x,_??K.x))==null?void 0:X.el)??null;Et&&P!==Et&&Ka("selection"),Et=P,E.wake()},rt=m=>{if(m.pointerId===D){if(D=-1,removeEventListener("pointermove",We),removeEventListener("pointerup",rt),removeEventListener("pointercancel",rt),clearTimeout(b),b=0,B=!1,Ze&&(U!==null||_!==null)&&m.type==="pointerup"){const F=je(U??ne.x,_??K.x);F&&!F.el.querySelector("[data-glass-highlight]")?(F.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),F.el.click()):H=!1}H&&(m.type==="pointercancel"?Qt():G=window.setTimeout(Qt,Rn)),U=_=null,E.wake()}},Rt=m=>{if(Y=!1,m.button!==0||D!==-1||M.matches||!u||!Be.visible)return;const F=m.target instanceof Element?m.target.closest('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]'):null;if(!F)return;clearTimeout(b),clearTimeout(G),x&&Qe(),qe(),g||(u=Jt()??u),B=!0,D=m.pointerId,Ze=!1,Et=null,Ut=gt(m),$e=R(m),!g&&!F.querySelector("[data-glass-highlight]")&&!F.matches(':disabled, [aria-disabled="true"], [data-disabled]')?b=window.setTimeout(Xt,En):St(),addEventListener("pointermove",We),addEventListener("pointerup",rt),addEventListener("pointercancel",rt),E.wake()},At=()=>{Y=!0},pt=m=>{D!==-1&&m.preventDefault()};f.addEventListener("pointerdown",Rt),f.addEventListener("keydown",At,{capture:!0}),f.addEventListener("dragstart",pt);const xo=f.style.touchAction;qe();const kt=new MutationObserver(()=>qe());kt.observe(f,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});const Zt=new IntersectionObserver(([m])=>{Be.visible=m.isIntersecting,!Be.visible&&!B&&(g&&Qe(),v.clearRect(0,0,h.width,h.height))});Zt.observe(f);const he=new ResizeObserver(()=>{qe(),g||Tt(!1)});return he.observe(f),E.add(Be),()=>{E.remove(Be),v.clearRect(0,0,h.width,h.height),Zt.disconnect(),he.disconnect(),kt.disconnect(),f.removeEventListener("pointerdown",Rt),f.removeEventListener("keydown",At,{capture:!0}),f.removeEventListener("dragstart",pt),removeEventListener("pointermove",We),removeEventListener("pointerup",rt),removeEventListener("pointercancel",rt),clearTimeout(b),clearTimeout(G),L==null||L.cancel(),f.style.touchAction=xo,i.current=null,delete f.dataset.glassMoving,delete f.dataset.glassTraveling}},[l,e]),co.useEffect(()=>{var h;(h=i.current)==null||h.call(i,!0)},[o]),wa(Va,{children:wa("canvas",{ref:d,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}const Ln=Object.freeze(Object.defineProperty({__proto__:null,GlassLens:Na,default:Na,zoomOf:wo},Symbol.toStringTag,{value:"Module"}));export{fo as S,Ln as a,j as c,yn as g,_e as l,Ke as s,Mn as u,wo as z};
