import{r as co,a as wa,F as Ka}from"./index-DWitO3qA.js";import{h as Ja}from"./shell-DvwSUy3l.js";/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */const Qa=["TopLeft","TopRight","BottomRight","BottomLeft"];function xa(o,e,l){const f=o.borderRadius;if(f&&!f.includes("%")&&!f.includes(" ")&&!f.includes("/"))return Math.min(parseFloat(f)||0,e/2,l/2);const i=o.borderTopLeftRadius;return!i.includes("%")&&!i.includes(" ")&&i===o.borderTopRightRadius&&i===o.borderBottomRightRadius&&i===o.borderBottomLeftRadius?Math.min(parseFloat(i)||0,e/2,l/2):Qa.map(u=>{const[d="0",b=d]=o[`border${u}Radius`].split(" ");return{x:Math.max(0,Ct(d,e)),y:Math.max(0,Ct(b,l))}})}const Pa=o=>typeof o=="number"?o>0:o.some(e=>e.x>0&&e.y>0),Za=(o,e)=>typeof o=="number"?Math.max(0,o-e):o.map(l=>({x:Math.max(0,l.x-e),y:Math.max(0,l.y-e)})),Vt=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function dt(o,e){const l=[];let f=0,i=0;for(let u=0;u<o.length;u++){const d=o[u];d==="("?f++:d===")"?f--:d===e&&f===0&&(l.push(o.slice(i,u)),i=u+1)}return l.push(o.slice(i)),l.map(u=>u.trim()).filter(Boolean)}const Ct=(o,e)=>o.endsWith("%")?e*parseFloat(o)/100:parseFloat(o)||0;function Dt(o,e){if(!o)return e/2;const l=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(o);return l?e*Number(l[1])/100+(l[2]==="-"?-1:1)*Number(l[3]):/^-?[\d.]/.test(o)?Ct(o,e):o==="left"||o==="top"?0:o==="right"||o==="bottom"?e:e/2}function No(o,e,l){let[f,i,u,d]=dt(o," ");return d?[f==="right"?e-Dt(i,e):Dt(i,e),u==="bottom"?l-Dt(d,l):Dt(d,l)]:((f==="top"||f==="bottom"||i==="left"||i==="right")&&([f,i]=[i,f]),[Dt(f,e),Dt(i,l)])}const va=new WeakMap;function Ot(o,e=""){const l=va.get(o);if(l&&l.key===e)return l.ok;let f=!1;try{const i=document.createElement("canvas");i.width=i.height=1;const u=i.getContext("2d",{willReadFrequently:!0});u&&(u.drawImage(o,0,0,1,1),u.getImageData(0,0,1,1),f=!0)}catch{}return va.set(o,{key:e,ok:f}),f}const Bo=new WeakMap;function Po(o,e){if(o.complete)return o.naturalWidth>0;if(!e)return!1;let l=Bo.get(o);if(!l){const f=l=new Set;Bo.set(o,f),o.addEventListener("load",()=>{Bo.delete(o),f.forEach(i=>i())},{once:!0})}return l.add(e),!1}const en=o=>{try{const e=new URL(o,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},ho=new Map;function Ia(o){let e=ho.get(o);return e||(ho.size>200&&ho.clear(),e=new Image,en(o)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=o,ho.set(o,e)),e}function ba(o,e,l,f,i,u,d){const b=d.objectFit;let T=i.w,M=i.h;if(b!=="fill"){const S=Math.min(i.w/l,i.h/f),I=b==="cover"?Math.max(i.w/l,i.h/f):b==="none"?1:b==="scale-down"?Math.min(1,S):S;T=l*I,M=f*I}const[h,p]=No(d.objectPosition,i.w-T,i.h-M),m=Pa(u)||T>i.w+.5||M>i.h+.5;m&&(o.save(),o.beginPath(),o.roundRect(i.x,i.y,i.w,i.h,u),o.clip()),o.drawImage(e,i.x+h,i.y+p,T,M),m&&o.restore()}const ya=new WeakMap;let Ma=!1;function tn(o,e,l,f,i,u){if(Ma)return;const d=`${l}|${u}|${Math.round(f.w)}x${Math.round(f.h)}`;let b=ya.get(e);if(!b||b.key!==d){const T=e.cloneNode(!0),M=[e,...e.querySelectorAll("*")],h=[T,...T.querySelectorAll("*")];M.forEach((m,S)=>{const I=getComputedStyle(m),O=h[S];O.removeAttribute("class"),O.style.fill=I.fill,O.style.stroke=I.stroke,O.style.animation="none"}),T.setAttribute("xmlns","http://www.w3.org/2000/svg"),T.setAttribute("width",String(f.w)),T.setAttribute("height",String(f.h)),T.style.color=l;const p=new Image;p.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(T))}`,b={key:d,image:p},ya.set(e,b)}Po(b.image,i)&&(Ot(b.image)?o.drawImage(b.image,f.x,f.y,f.w,f.h):Ma=!0)}function Sa(o,e){const l=[];for(const f of o){const i=dt(f," "),u=[];for(;i.length&&/^-?[\d.]+(%|px)$/.test(i[i.length-1]);)u.unshift(i.pop());if(!i.length)continue;const d=i.join(" ").replace(/currentcolor/gi,e);u.length||l.push({color:d,at:null,px:!1});for(const b of u)l.push({color:d,at:parseFloat(b),px:b.endsWith("px")})}return l.length>1?l:null}function Da(o,e){var I;const l=/^url\((['"]?)(.*)\1\)$/.exec(o);if(l)return{kind:"url",src:l[2]};const f=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(o);if(!f)return null;const i=!!f[1],u=dt(f[3],","),d=u[0]??"",b=d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),T=b===""&&d!=="";if(f[2]==="linear"){let O=Math.PI,G="",_=T;if(/^to\s/.test(b)){const x=/top/.test(b)?"t":/bottom/.test(b)?"b":"",v=/left/.test(b)?"l":/right/.test(b)?"r":"";x&&v?G=x+v:O={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[x||v]??Math.PI,_=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(b)){const x=parseFloat(b);O=b.endsWith("turn")?x*Math.PI*2:b.endsWith("grad")?x*Math.PI/200:b.endsWith("rad")?x:x*Math.PI/180,_=!0}const $=Sa(_?u.slice(1):u,e);return $&&{kind:"linear",repeating:i,stops:$,angle:O,corner:G}}const M=T||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(b),[h="",p="center"]=M?b.split(/\s*\bat\s+/):[],m=h.match(/-?[\d.]+(px|%)/g)??[],S=Sa(M?u.slice(1):u,e);return S&&{kind:"radial",repeating:i,stops:S,circle:/circle/.test(h)||m.length===1,extent:((I=/(closest|farthest)-(side|corner)/.exec(h))==null?void 0:I[0])??"farthest-corner",size:m,at:p}}const uo=new Map;function on(o){const e=o.backgroundImage,l=/currentcolor/i.test(e)?`${e}|${o.color}`:e;let f=uo.get(l);return f||(uo.size>300&&uo.clear(),f=dt(e,",").map(i=>Da(i,o.color)),uo.set(l,f)),f}function Ta(o){const e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(o);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;const l=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(o);return l?`${l[1]} / 0)`:o}function Ea(o,e,l,f=1){const i=o.map(h=>h.at===null?null:h.px?h.at/Math.max(e,1e-6):h.at/100);i[0]===null&&(i[0]=0),i[i.length-1]===null&&(i[i.length-1]=1);for(let h=1;h<i.length;h++){if(i[h]===null){let p=h;for(;i[p]===null;)p++;const m=i[h-1],S=Math.max(i[p],m);for(let I=h;I<p;I++)i[I]=m+(S-m)*(I-h+1)/(p-h+1)}i[h]=Math.max(i[h],i[h-1])}let u=[];o.forEach((h,p)=>{const m=i[p],S=o[p-1],I=o[p+1],O=!Vt(h.color),G=O&&!!S&&Vt(S.color),_=O&&!!I&&Vt(I.color);G&&u.push([m,Ta(S.color)]),_&&u.push([m,Ta(I.color)]),!G&&!_&&u.push([m,h.color])});let d=u[0][0],b=u[u.length-1][0];const T=b-d;if(l&&T>1e-4){const h=Math.floor(-d/T),p=Math.ceil((f-d)/T)-h;if(p>200)return null;const m=u;u=[];for(let S=h;S<h+p;S++)for(const[I,O]of m)u.push([I+S*T,O]);d+=h*T,b=d+p*T}const M=Math.max(b-d,.02/Math.max(e,1e-6));return{from:d,to:d+M,stops:u.map(([h,p])=>[Math.min(1,Math.max(0,(h-d)/M)),p])}}function za(o,e,l,f){if(e.kind==="linear"){let I=e.angle;if(e.corner){const C=Math.atan2(f,l);I={tr:C,br:Math.PI-C,bl:Math.PI+C,tl:-C}[e.corner]??C}const O=Math.sin(I),G=Math.cos(I),_=Math.abs(l*O)+Math.abs(f*G),$=Ea(e.stops,_,e.repeating);if(!$)return;const x=C=>l/2+O*_*(C-.5),v=C=>f/2-G*_*(C-.5),Y=o.createLinearGradient(x($.from),v($.from),x($.to),v($.to));for(const[C,re]of $.stops)Y.addColorStop(C,re);o.fillStyle=Y,o.fillRect(0,0,l,f);return}const[i,u]=No(e.at,l,f),d=[Math.abs(i),Math.abs(l-i)],b=[Math.abs(u),Math.abs(f-u)],T=e.extent.startsWith("closest")?Math.min:Math.max;let M=T(...d),h=T(...b);if(e.size.length?(M=Ct(e.size[0],l),h=e.size[1]?Ct(e.size[1],f):M):e.circle?M=h=e.extent.endsWith("corner")?Math.hypot(M,h):T(M,h):e.extent.endsWith("corner")&&(M*=Math.SQRT2,h*=Math.SQRT2),M<.01||h<.01)return;const p=Ea(e.stops,M,e.repeating,Math.hypot(Math.max(...d)/M,Math.max(...b)/h));if(!p)return;const m=Math.max(0,M*p.from),S=o.createRadialGradient(0,0,m,0,0,Math.max(M*p.to,m+.001));for(const[I,O]of p.stops)S.addColorStop(I,O);o.save(),o.translate(i,u),o.scale(1,h/M),o.fillStyle=S,o.fillRect(-i,-u*M/h,l,f*M/h),o.restore()}function an(o,e,l,f,i){const u=on(e),d=dt(e.backgroundSize,","),b=dt(e.backgroundPosition,","),T=dt(e.backgroundRepeat,",");for(let M=u.length-1;M>=0;M--){const h=u[M];if(!h)continue;let p=null,m=l.w,S=l.h;if(h.kind==="url"){if(p=Ia(h.src),!Po(p,i)||!Ot(p))continue;m=p.naturalWidth,S=p.naturalHeight}const I=d[M%d.length]??"auto";if(I==="cover"||I==="contain"){const oe=(I==="cover"?Math.max:Math.min)(l.w/m,l.h/S);m*=oe,S*=oe}else{const[oe="auto",le="auto"]=dt(I," "),ae=m/S;oe!=="auto"&&(m=Ct(oe,l.w)),le!=="auto"&&(S=Ct(le,l.h)),p&&oe!=="auto"&&le==="auto"&&(S=m/ae),p&&oe==="auto"&&le!=="auto"&&(m=S*ae)}if(!(m>=.5&&S>=.5))continue;const[O,G]=No(b[M%b.length]??"0% 0%",l.w-m,l.h-S),_=T[M%T.length]??"repeat",[$,x=$]=_.split(" "),v=_!=="repeat-y"&&$!=="no-repeat",Y=_!=="repeat-x"&&x!=="no-repeat",C=l.x+O,re=l.y+G,V=v?Math.floor((f.x-C)/m):0,Z=v?Math.floor((f.x+f.w-C-.01)/m):0,ie=Y?Math.floor((f.y-re)/S):0,me=Y?Math.floor((f.y+f.h-re-.01)/S):0;if(!((Z-V+1)*(me-ie+1)>400))try{for(let oe=ie;oe<=me;oe++)for(let le=V;le<=Z;le++)o.save(),o.translate(C+le*m,re+oe*S),p?o.drawImage(p,0,0,m,S):za(o,h,m,S),o.restore()}catch{o.restore()}}}function nn(o,e,l,f,i,u,d,b){const T=e.textContent??"";let M=T.replace(/\s+/g," ").trim();if(!M)return;b.selectNodeContents(e);const h=[...b.getClientRects()].filter(x=>x.width>.5);if(!h.some(d))return;const p=l.textTransform;p==="uppercase"?M=M.toLocaleUpperCase(u):p==="lowercase"?M=M.toLocaleLowerCase(u):p==="capitalize"&&(M=M.replace(/(^|\s)(\S)/g,(x,v,Y)=>v+Y.toUpperCase()));const m=l.direction==="rtl";o.font=`${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`,"letterSpacing"in o&&(o.letterSpacing=l.letterSpacing==="normal"?"0px":l.letterSpacing),o.direction=m?"rtl":"ltr",o.textAlign="left",o.fillStyle=l.color,o.textBaseline="alphabetic";const S=o.measureText("Hgİş"),I=S.fontBoundingBoxAscent,O=S.fontBoundingBoxDescent,G=o.measureText(" ").width,_=M.split(" ");let $=0;h.forEach((x,v)=>{let Y="";if(v===h.length-1)Y=_.slice($).join(" ");else for(;$<_.length;){const V=Y?`${Y} ${_[$]}`:_[$];if(Y&&o.measureText(V).width>x.width+1)break;Y=V,$++}if(!Y||!d(x))return;const C=v===0&&!m&&/^\s/.test(T)&&x.width-o.measureText(Y).width>G*.5?G:0,re=x.top-i+(x.height-(I+O))/2+I;o.fillText(Y,x.left-f+C,re)})}let ut;function rn(o,e,l,f){const i=o.getTransform(),u=i.a,d=i.d,b=Math.max(0,Math.floor(e.x*u+i.e)),T=Math.max(0,Math.floor(e.y*d+i.f)),M=Math.min(o.canvas.width,Math.ceil((e.x+e.w)*u+i.e))-b,h=Math.min(o.canvas.height,Math.ceil((e.y+e.h)*d+i.f))-T;if(M<1||h<1)return;const p=Math.ceil(f*u*3);ut??(ut=document.createElement("canvas")),ut.width=M+2*p,ut.height=h+2*p;const m=ut.getContext("2d");m&&(m.imageSmoothingEnabled=!1,m.drawImage(o.canvas,b,T,M,h,p,p,M,h),m.drawImage(ut,p,p,1,h,0,p,p,h),m.drawImage(ut,p+M-1,p,1,h,p+M,p,p,h),m.drawImage(ut,0,p,M+2*p,1,0,0,M+2*p,p),m.drawImage(ut,0,p+h-1,M+2*p,1,0,p+h,M+2*p,p),o.save(),o.beginPath(),o.roundRect(e.x,e.y,e.w,e.h,l),o.clip(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.clearRect(b,T,M,h),o.filter=`blur(${f*u}px)`,o.drawImage(ut,b-p,T-p),o.restore())}function sn(o,e){const l=o.maskImage||o.webkitMaskImage;if(!l||l==="none"||!l.includes("gradient(")||dt(l,",").length!==1)return null;const f=o.maskSize||"auto",i=o.maskPosition||"0% 0%";if(f!=="auto"&&f!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(i))return null;const d=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(l)?e.w:e.h,b=l.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(M,h,p,m)=>`${d*Number(h)/100+(p==="-"?-1:1)*Number(m)}px`);if(b.includes("calc("))return null;const T=Da(b,o.color);return T&&T.kind!=="url"?T:null}const Co=[];let qt=0;function ln(o,e,l,f){const i=o.getTransform(),u=Math.max(0,Math.floor(e.x*i.a+i.e)),d=Math.max(0,Math.floor(e.y*i.d+i.f)),b=Math.min(o.canvas.width,Math.ceil((e.x+e.w)*i.a+i.e))-u,T=Math.min(o.canvas.height,Math.ceil((e.y+e.h)*i.d+i.f))-d;if(b<1||T<1)return;const M=Co[qt]??(Co[qt]=[document.createElement("canvas"),document.createElement("canvas")]),h=M.map(S=>(S.width=b,S.height=T,S.getContext("2d"))),[p,m]=h;if(!p||!m)return void f();p.drawImage(o.canvas,u,d,b,T,0,0,b,T),o.save(),o.beginPath(),o.rect(e.x,e.y,e.w,e.h),o.clip(),qt++;try{f()}finally{qt--,o.restore()}m.drawImage(o.canvas,u,d,b,T,0,0,b,T);try{for(const[S,I]of[[p,"destination-out"],[m,"destination-in"]])S.globalCompositeOperation=I,S.setTransform(i.a,0,0,i.d,i.e-u+e.x*i.a,i.f-d+e.y*i.d),za(S,l,e.w,e.h),S.setTransform(1,0,0,1,0,0),S.globalCompositeOperation="source-over"}catch{return}o.save(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.filter="none",o.clearRect(u,d,b,T),o.drawImage(M[0],u,d),o.globalCompositeOperation="lighter",o.drawImage(M[1],u,d),o.restore()}function cn(o,e){const l=o.position!=="static",f=(l||e)&&o.zIndex!=="auto"&&parseInt(o.zIndex,10)||0;return f?[f<0?0:3,f]:[l||o.opacity!=="1"||o.transform!=="none"||o.filter!=="none"||o.isolation==="isolate"||(o.backdropFilter||"none")!=="none"?2:1,0]}function hn(o,e){if(!o||o==="none")return null;const l=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(o);if(l){const O=new Path2D;return O.addPath(new Path2D(l[1]),new DOMMatrix().translate(e.x,e.y)),O}const f=/^inset\((.*)\)$/s.exec(o);if(!f)return null;const[i,u=""]=f[1].split(/\s+round\s+/),d=(O,G)=>O.endsWith("%")?parseFloat(O)/100*G:parseFloat(O)||0,b=i.trim().split(/\s+/),T=d(b[0],e.h),M=d(b[1]??b[0],e.w),h=d(b[2]??b[0],e.h),p=d(b[3]??b[1]??b[0],e.w),m=Math.max(0,e.w-p-M),S=Math.max(0,e.h-T-h),I=new Path2D;return I.roundRect(e.x+p,e.y+T,m,S,Math.min(u?d(u.trim().split(/\s+/)[0],Math.min(m,S)):0,m/2,S/2)),I}const un=["Top","Right","Bottom","Left"],zt=(o,e)=>[2*o[0]-e[0],2*o[1]-e[1]],Ra=o=>o.width<=0||o.height<=0||o.width<=1&&o.height<=1;let jt;function dn(o){if((jt==null?void 0:jt.of)===o)return jt.is;let e;try{e=Intl.getCanonicalLocales(o)[0]}catch{}return jt={of:o,is:e},e}function fn(o,e,l){const{origin:f,region:i,pinnedIn:u,skip:d,onStale:b,cacheKey:T=document.documentElement.className,found:M}=l,h=f.left,p=f.top,m=[],S=x=>!i||x.right>i.left&&x.left<i.right&&x.bottom>i.top&&x.top<i.bottom,I=dn(document.documentElement.lang),O=document.createRange(),G=(x,v,Y=!1,C=getComputedStyle(x),re)=>{if(d!=null&&d(x))return;const V=C.display;if(V==="none"||C.visibility==="hidden")return;const Z=v*Number(C.opacity);if(Z<.01)return;const ie=Y||x===e?"":C.position;if(ie==="fixed"||ie==="sticky"){m.push({element:x,opacity:v}),M==null||M.pinned.push(x);return}const me=()=>{const J=/flex|grid/.test(V),K=[];if(C.contentVisibility==="hidden")return;const Ee=x instanceof HTMLDetailsElement&&!x.open?x.querySelector(":scope > summary"):void 0;for(const ne of x.childNodes){if(Ee!==void 0&&ne!==Ee)continue;if(!(ne instanceof Element)){K.push({node:ne,childStyle:null,layer:1,z:0});continue}const Q=getComputedStyle(ne);let ee;const Pe=Q.position;if(Pe!=="fixed"&&Pe!=="sticky"&&Q.display!=="contents"&&(ee=ne.getBoundingClientRect(),Ra(ee)||!S(ee)))continue;const[Ie,Je]=cn(Q,J);K.push({node:ne,childStyle:Q,layer:Ie,z:Je,rect:ee})}K.sort((ne,Q)=>ne.layer-Q.layer||ne.z-Q.z);for(const{node:ne,childStyle:Q,rect:ee}of K)Q?G(ne,Z,!1,Q,ee):ne.nodeType===Node.TEXT_NODE&&(o.globalAlpha=Z,nn(o,ne,C,h,p,I,S,O))};if(V==="contents"){me();return}const oe=re??x.getBoundingClientRect();if(Ra(oe)||!S(oe))return;if(M){if(Y)M.touched=!0;else if(!M.loose){const J=x.style;M.loose=C.animationName!=="none"||C.backgroundImage!=="none"&&C.backgroundAttachment.includes("fixed")||!!J&&!!(J.transform||J.translate||J.rotate||J.scale)}}const le={x:oe.left-h,y:oe.top-p,w:oe.width,h:oe.height},ae=hn(C.clipPath,le);ae&&(o.save(),o.clip(ae));try{const J=sn(C,le);J?ln(o,le,J,()=>$(x,C,oe,le,Z,me,V==="inline")):$(x,C,oe,le,Z,me,V==="inline")}finally{ae&&o.restore()}},_=(x,v,Y)=>{const C=x.backgroundClip!=="text",re=C?x.backgroundColor:"";if(C&&Vt(re)&&(o.beginPath(),o.roundRect(v.x,v.y,v.w,v.h,Y()),o.fillStyle=re,o.fill()),C&&x.backgroundImage!=="none"){const V={...v};i&&(V.x=Math.max(v.x,i.left-h),V.y=Math.max(v.y,i.top-p),V.w=Math.min(v.x+v.w,i.right-h)-V.x,V.h=Math.min(v.y+v.h,i.bottom-p)-V.y);const Z=x.backgroundAttachment.includes("fixed")?{x:-h,y:-p,w:innerWidth,h:innerHeight}:v;o.save(),o.beginPath(),o.roundRect(v.x,v.y,v.w,v.h,Y()),o.clip(),an(o,x,Z,V,b),o.restore()}if(x.borderWidth!=="0px"){const V=un.map(K=>({width:parseFloat(x[`border${K}Width`])||0,line:x[`border${K}Style`],color:x[`border${K}Color`]})),[Z,ie,me,oe]=V.map(K=>K.width),le=V.every(K=>K.width===Z&&K.line===V[0].line&&K.color===V[0].color),ae=[[v.x,v.y],[v.x+v.w,v.y],[v.x+v.w,v.y+v.h],[v.x,v.y+v.h]],J=[[v.x+oe,v.y+Z],[v.x+v.w-ie,v.y+Z],[v.x+v.w-ie,v.y+v.h-me],[v.x+oe,v.y+v.h-me]];V.forEach(({width:K,line:Ee,color:ne},Q)=>{if(!(!(K>0)||Ee==="none"||!Vt(ne)||le&&Q>0)){if(o.save(),o.beginPath(),le)o.roundRect(v.x+K/2,v.y+K/2,v.w-K,v.h-K,Za(Y(),K/2));else{const[ee,Pe,Ie,Je]=[ae[Q],ae[(Q+1)%4],J[(Q+1)%4],J[Q]];Pa(Y())&&(o.roundRect(v.x,v.y,v.w,v.h,Y()),o.clip(),o.beginPath());for(const[je,Qe]of[zt(ee,Je),zt(Pe,Ie),zt(Ie,Pe),zt(Je,ee)])o.lineTo(je,Qe);o.clip(),o.beginPath();const qe=[(ee[0]+Je[0])/2,(ee[1]+Je[1])/2],ft=[(Pe[0]+Ie[0])/2,(Pe[1]+Ie[1])/2];o.moveTo(...zt(qe,ft)),o.lineTo(...zt(ft,qe))}o.lineWidth=K,o.strokeStyle=ne,o.setLineDash(Ee==="dashed"?[4,3]:[]),o.stroke(),o.restore()}})}},$=(x,v,Y,C,re,V,Z)=>{let ie;const me=()=>ie??(ie=xa(v,Y.width,Y.height)),oe=/blur\(([\d.]+)px\)/.exec(v.backdropFilter);oe&&rn(o,C,me(),Number(oe[1])),o.globalAlpha=re;const le=Z?x.getClientRects():void 0;if(le&&le.length>1){const J=(v.boxDecorationBreak||v.getPropertyValue("-webkit-box-decoration-break"))==="clone",K=v.direction==="rtl";let Ee=0;for(const Q of le)Ee+=Q.width;let ne=0;for(const Q of le){const ee={x:Q.left-h,y:Q.top-p,w:Q.width,h:Q.height};o.save(),o.beginPath(),o.rect(ee.x,ee.y,ee.w,ee.h),o.clip(),J||(ee.x-=K?Ee-ne-Q.width:ne,ee.w=Ee),ne+=Q.width;let Pe;_(v,ee,()=>Pe??(Pe=xa(v,ee.w,ee.h))),o.restore()}}else _(v,C,me);if(x instanceof SVGSVGElement){tn(o,x,v.color,C,b,T);return}if(x instanceof HTMLCanvasElement){x.width&&x.height&&Ot(x)&&o.drawImage(x,C.x,C.y,C.w,C.h);return}if(x instanceof HTMLImageElement){const J=x.currentSrc||x.src;if(!J)return;const K=x.complete&&x.naturalWidth&&Ot(x,J)?x:Ia(J);Po(K,b)&&Ot(K,J)&&ba(o,K,K.naturalWidth,K.naturalHeight,C,me(),v);return}if(x instanceof HTMLVideoElement){x.readyState>=2&&x.videoWidth&&Ot(x,x.currentSrc)&&ba(o,x,x.videoWidth,x.videoHeight,C,me(),v);return}const ae=x!==e&&v.overflow!=="visible"&&x!==document.body&&x!==document.documentElement;ae&&(o.save(),o.beginPath(),o.roundRect(C.x,C.y,C.w,C.h,me()),o.clip()),V(),ae&&o.restore()};G(e,1);for(let x=0;x<m.length;x++){if(u){const v=m[x].element.getBoundingClientRect();if(!(v.right>u.left&&v.left<u.right&&v.bottom>u.top&&v.top<u.bottom))continue}G(m[x].element,m[x].opacity,!0)}o.globalAlpha=1}function gn(o,e,l,f,i){fn(o,e,{...i,origin:l,region:{left:l.left-f,top:l.top-f,right:l.left+l.width+f,bottom:l.top+l.height+f}})}/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */function Ke(o,e,{omega:l,zeta:f},i){const u=o.x-e;if(f>.9995){const T=o.v+l*u,M=Math.exp(-l*i);o.x=e+(u+T*i)*M,o.v=(o.v-l*T*i)*M}else{const T=l*Math.sqrt(1-f*f),M=(o.v+f*l*u)/T,h=Math.exp(-f*l*i),p=Math.cos(T*i),m=Math.sin(T*i),S=(u*p+M*m)*h;o.x=e+S,o.v=h*T*(M*p-u*m)-f*l*S}const d=Math.max(1,Math.abs(e)),b=Math.abs(o.x-e)<5e-4*d&&Math.abs(o.v)<.005*d;return b&&(o.x=e,o.v=0),!b}const Kt={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},te={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Ao={...Kt,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},pn={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10};({...Kt});({...Ao});const nt={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},fo={press:{omega:16,zeta:.6},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Me={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Mt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function mn(o){return Math.min(Math.max(Mt.reach*o,Mt.reachMin),Math.max(Mt.reachMin,Mt.reachMax))}const Lo=new WeakSet;function ka(o,e,l=.55){return e>0?Math.sign(o)*e*(1-1/(Math.abs(o)*l/e+1)):0}const _e=(o,e,l)=>o+(e-o)*l,j=(o,e=0,l=1)=>Math.max(e,Math.min(l,o)),go=(o,e,l)=>{const f=j((l-o)/(e-o));return f*f*(3-2*f)},wn=120,Ba=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],xn=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,vn=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,bn=`#version 300 es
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
`;function yn(){const o=document.createElement("canvas"),e=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;const l=(t,a)=>{const r=e.createShader(t);return r?(e.shaderSource(r,a),e.compileShader(r),r):null},f=l(e.VERTEX_SHADER,xn),i=l(e.FRAGMENT_SHADER,bn),u=e.createProgram();if(!f||!i||!u)return null;if(e.attachShader(u,f),e.attachShader(u,i),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){for(const t of[f,i])e.getShaderParameter(t,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(t));return null}e.useProgram(u),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const d=e.getAttribLocation(u,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0),e.viewport(0,0,1,1),e.drawArrays(e.TRIANGLES,0,3),e.flush();const b=(t=!1)=>{const a=document.createElement("canvas");return{canvas:a,ctx:a.getContext("2d",{willReadFrequently:t})}},T=t=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},M=t=>{const a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),T(t),t&&e.generateMipmap(e.TEXTURE_2D),a},h=b(),p=(t,a,r,s)=>t.tex&&t.w===a&&t.h===r?(e.bindTexture(e.TEXTURE_2D,t.tex),!1):(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),T(s),e.texStorage2D(e.TEXTURE_2D,s?Math.floor(Math.log2(Math.max(a,r)))+1:1,e.RGBA8,a,r),t.w=a,t.h=r,!0),m=(t,a,r,s)=>{const g=a.width,c=a.height;if(p(t,g,c,r)&&(s=null),s&&h.ctx){const n=Math.min(g,Math.max(h.canvas.width,s.w)),E=Math.min(c,Math.max(h.canvas.height,s.h));(h.canvas.width!==n||h.canvas.height!==E)&&(h.canvas.width=n,h.canvas.height=E),s={x:Math.min(s.x,g-n),y:Math.min(s.y,c-E),w:n,h:E};const L=h.ctx;L.globalCompositeOperation="copy",L.imageSmoothingEnabled=!1,L.drawImage(a,s.x,s.y,s.w,s.h,0,0,s.w,s.h),e.texSubImage2D(e.TEXTURE_2D,0,s.x,c-s.y-s.h,e.RGBA,e.UNSIGNED_BYTE,h.canvas)}else s=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,a);return r&&e.generateMipmap(e.TEXTURE_2D),s??null},S=b(),I=b();if(!S.ctx||!I.ctx)return null;const O=12,G=new Map;let _=0;const $=(t,a)=>{const r=b();return r.canvas.width=t,r.canvas.height=a,r},x=(t,a,r,s)=>{const g=`${t}x${a}|${r}x${s}`;let c=G.get(g);if(!c){if(G.size>=O){let n="",E=1/0;for(const[D,U]of G)U.used<E&&([n,E]=[D,U.used]);const L=G.get(n);for(const D of L?[L.back,L.front]:[])D&&(D.canvas.width=D.canvas.height=0);G.delete(n)}G.set(g,c={back:$(t,a),front:null,used:0})}return r&&!c.front&&(c.front=$(r,s)),c.used=++_,c},v={most:2},Y=(t,a)=>{var g,c;const r=t.refraction;if(!r||(g=t.blob)!=null&&g.material||j(r.blurMix??1)<1)return 0;const s=Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,((c=t.tune)==null?void 0:c.frostEdge)??1))*a;return s>0?j(Math.floor(Math.log2(s*.8)-.5),0,v.most):0},C=new Map,re=b(!0);if(!re.ctx)return null;const V=[],Z=new Map,ie=.5,me=new Set,oe=.25,le=2,ae=document.createElement("canvas"),J=ae.getContext("2d",{willReadFrequently:!0}),K=t=>{if(!J)return null;const a=Math.max(1,Math.round(t.width*oe)),r=Math.max(1,Math.round(t.height*oe));return(ae.width<a||ae.height<r)&&(ae.width=Math.max(ae.width,a),ae.height=Math.max(ae.height,r)),J.globalCompositeOperation="copy",J.imageSmoothingQuality="high",J.drawImage(t,0,0,t.width,t.height,0,0,a,r),J.getImageData(0,0,a,r).data},Ee=(t,a)=>{if(t.length!==a.length)return!0;for(let r=0;r<t.length;r++)if(Math.abs(t[r]-a[r])>le)return!0;return!1};let ne;const Q=()=>{if(ne!==void 0)return ne;ne=null;const t=l(e.FRAGMENT_SHADER,vn),a=e.createProgram(),r=e.createFramebuffer();return!t||!a||!r||(e.attachShader(a,f),e.attachShader(a,t),e.bindAttribLocation(a,d,"a"),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))?null:(e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"uWas"),4),e.uniform1i(e.getUniformLocation(a,"uNext"),5),e.useProgram(u),ne={program:a,at:e.getUniformLocation(a,"uMix"),fbo:r,sure:!1})},ee=t=>{[t.pic,t.next]=[t.next,t.pic],t.since=0},Pe=(t,a,r,s)=>{const g=Q();if(!g)return ee(t);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,t.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,t.next.tex),e.activeTexture(e.TEXTURE2),p(t.pic,t.w,t.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,g.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.pic.tex,0),!g.sure&&(g.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),ne=null,ee(t);e.viewport(0,0,t.w,t.h),e.useProgram(g.program),e.uniform4f(g.at,t.dx,t.dy,a,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(u),e.viewport(0,0,r,s),e.generateMipmap(e.TEXTURE_2D)},Ie=400,Je=2e3;let qe=!1,ft=!1;const je={back:M(!0),front:M(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,je.front),e.activeTexture(e.TEXTURE0);const Qe=120,Lt={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(u,"uBack"),0),e.uniform1i(e.getUniformLocation(u,"uFront"),1),e.uniform1i(e.getUniformLocation(u,"uAround"),2);const St={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(u,"uFrostPic"),3);const Be=e.getUniformLocation(u,"uFrostPass");let rt=0;const ce={tex:null,fbo:null,w:0,h:0,broken:!1},Jt=(t,a)=>{if(ce.broken)return!1;if(ce.tex&&ce.w>=t&&ce.h>=a)return!0;const r=Math.max(ce.w,t),s=Math.max(ce.h,a);return ce.tex&&e.deleteTexture(ce.tex),ce.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ce.tex),T(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,r,s),ce.fbo??(ce.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,ce.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ce.tex,0),ce.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),ce.w=r,ce.h=s,!ce.broken},Tt=new Map,Ut=t=>(Tt.has(t)||Tt.set(t,e.getUniformLocation(u,t)),Tt.get(t)??null),$e=[],Ze=[],gt=[],k=(t,a,r,s,g)=>{Ze.push(t),gt.push(r===void 0?1:s===void 0?2:g===void 0?3:4),$e.push(a,r??0,s??0,g??0)},Xt=new Map,Qt=()=>{for(let t=0;t<Ze.length;t++){const a=t*4,r=$e[a],s=$e[a+1],g=$e[a+2],c=$e[a+3];let n=Xt.get(Ze[t]);if(n&&n[0]===r&&n[1]===s&&n[2]===g&&n[3]===c)continue;n?[n[0],n[1],n[2],n[3]]=[r,s,g,c]:Xt.set(Ze[t],n=[r,s,g,c]);const E=Ut(Ze[t]);gt[t]===1?e.uniform1f(E,r):gt[t]===2?e.uniform2f(E,r,s):gt[t]===3?e.uniform3f(E,r,s,g):e.uniform4f(E,r,s,g,c)}},Et=new WeakMap,We=new Set,st=window.matchMedia("(prefers-reduced-motion: reduce)");let Rt=!1;const At=document.createElement("canvas");At.width=At.height=1;const pt=At.getContext("2d",{willReadFrequently:!0}),xo=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,kt=new Map,Zt=t=>{if(!pt)return[1,1,1,1];const a=xo.test(t)&&!/currentcolor/i.test(t),r=a?kt.get(t):void 0;if(r)return[r[0],r[1],r[2],r[3]];const s=document.createElement("span");s.style.color=t,document.body.appendChild(s);const g=getComputedStyle(s).color;s.remove(),pt.clearRect(0,0,1,1),pt.fillStyle=g,pt.fillRect(0,0,1,1);const[c,n,E,L]=pt.getImageData(0,0,1,1).data;return a&&(kt.size>400&&kt.clear(),kt.set(t,[c/255,n/255,E/255,L/255])),[c/255,n/255,E/255,L/255]},he={x:0,y:0,active:!1,moved:!1,mix:0},w={x:0,y:0,over:null,id:-1},F=new Map;let N=!1;const P=t=>t.canvas.parentElement,X=t=>!!t.blob&&Math.abs(w.x-(t.sx-t.bodyX+t.blob.x))<=t.blob.hx&&Math.abs(w.y-(t.sy+t.blob.y))<=t.blob.hy,Ce=(t,a)=>{if((Math.abs(w.x-a.sx)>a.hx||Math.abs(w.y-a.sy)>a.hy)&&!X(a))return!1;if(a.free)return!0;const r=P(t);return!!r&&w.over instanceof Node&&r.contains(w.over)&&!r.matches(':disabled, [data-disabled], [aria-disabled="true"]')},ue=t=>{const a=P(t);for(const[r,s]of F){const g=P(r);if(r!==t&&!s.free&&r.visible&&a&&g&&g!==a&&a.contains(g)&&Ce(r,s))return!1}return!0},Se=(t,a,r)=>{const s=F.get(t);if(!s)return!1;const g=s.press||s.key,c=g?nt.press:0;if(r){const n=s.glow.x!==c;return s.glow.x=c,s.glow.v=0,n}return Ke(s.glow,c,g?{omega:2*Math.PI/Math.max(nt.rise,.01),zeta:j(1-nt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(nt.fade,.01),zeta:1},a)},Le=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Re=new Map,De=(t,a=!1)=>{if(a)return{...De(t),...pn};if(t<=0)return Kt;if(t>=1)return Ao;const r={...Kt};for(const s of Object.keys(r))r[s]=_e(Kt[s],Ao[s],t);return r},ze=(t,a,r,s,g,c=!1,n=!1)=>{const E=P(t);if(!E)return null;let L=Re.get(t);L||Re.set(t,L={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const D=E.getBoundingClientRect();L.glow.x<.08&&(L.spread.x=L.spread.v=0),L.x=a===void 0?0:j(a-(D.left+D.width/2),-D.width/2,D.width/2),L.y=r===void 0?0:j(r-(D.top+D.height/2),-D.height/2,D.height/2),L.choice=!!s,L.halo=c,L.brief=n,L.height=(s??g??E).offsetHeight,L.small=s?0:1-go(2,2.4,(g??E).offsetWidth/Math.max(L.height,1));const U=De(L.small,L.brief);return L.level=Math.min(Math.max(L.glow.x,0)+(s?U.select:1),U.stack),L.hold=U.hold,we(),L},ot=(t,a,r)=>{const s=Re.get(t);if(!s)return!1;if(r){const D=s.glow.x!==0;return s.glow.x=s.glow.v=s.spread.x=s.spread.v=s.hold=0,D}const g=s.by!==-1||s.key||s.hold>0,c=s.hold>0;s.hold=Math.max(0,s.hold-a);const n=De(s.small,s.brief),E=Ke(s.glow,g?s.level:0,{omega:g?n.riseSpeed:n.fadeSpeed,zeta:1},a),L=Ke(s.spread,g||s.glow.x>.004?1:0,{omega:n.spreadSpeed,zeta:1},a);return c||E||L&&s.glow.x>.004},mt=t=>{const a=Re.get(t);if(!a||a.glow.x<=.004)return;const r=De(a.small,a.brief),s=Math.max(.5,t.grow??1),g=j(a.spread.x),c=a.choice?r.selectReach+r.selectSpread*g:r.reach+r.spread*g;return{x:a.x/s,y:a.y/s,r:a.height*c,amount:Math.max(0,a.glow.x)*r.amount,blob:1,halo:a.halo?{around:"body",amount:r.halo}:void 0}},Ae=new Map,it=t=>{let a=Ae.get(t);return a||Ae.set(t,a={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),a},wt=(t,a)=>{const r=t.getBoundingClientRect();return{x:r.left+r.width/2-a.x.x,y:r.top+r.height/2-a.y.x}},at=(t,a)=>{a.by=null,t.held=!1},lt=(t,a,r)=>{const s=Ae.get(t);if(!s&&t.grow===void 0)return!1;const g=P(t);if(!g)return!1;const c=s??it(t);c.by&&t.pull!==!0&&at(t,c);let n=1,E=1,L=!1;if(r)c.x.x=c.x.v=c.y.x=c.y.v=c.driftX=c.driftY=0;else if(c.by||c.x.x!==0||c.y.x!==0||c.x.v!==0||c.y.v!==0||c.driftX!==0||c.driftY!==0){const ve=Math.max(g.offsetWidth,1),ge=Math.max(g.offsetHeight,1),Oe=Math.max(ve,ge),xe=Oe<=Me.smallUntil;let be=0,Te=0;const q=c.by;if(q){const ke=wt(g,c),Nt=xe?q.nowX-q.x-(ke.x-q.cx):q.nowX-j(q.nowX,ke.x-ve/2,ke.x+ve/2),Pt=xe?q.nowY-q.y-(ke.y-q.cy):q.nowY-j(q.nowY,ke.y-ge/2,ke.y+ge/2),Ht=xe?Me.smallReach+Me.smallReachPerPx*Oe:Math.min(Me.reachMax,Me.reach+Me.reachPerPx*Oe);be=ka(Nt,Ht,Me.resistance),Te=ka(Pt,Ht,Me.resistance),a>0&&(c.driftX+=((ke.x-q.lastX)/a-c.driftX)*Math.min(1,a*Me.driftIn),c.driftY+=((ke.y-q.lastY)/a-c.driftY)*Math.min(1,a*Me.driftIn)),q.lastX=ke.x,q.lastY=ke.y}else c.driftX=Math.abs(c.driftX)<1?0:c.driftX*Math.exp(-a*Me.driftOut),c.driftY=Math.abs(c.driftY)<1?0:c.driftY*Math.exp(-a*Me.driftOut);const vt=q?{omega:2*Math.PI/(Me.follow+Me.followPerPx*q.size),zeta:1}:{omega:2*Math.PI/Me.release,zeta:1-Me.releaseBounce},Ye=Ke(c.x,be,vt,a),bt=Ke(c.y,Te,vt,a),io=xe?Me.smallStretchMax:Me.stretchMax,Ue=(ke,Nt,Pt)=>Math.min(io,Me.stretch*Math.abs(ke.x)/Nt+Me.stretchPerSpeed*Math.abs(ke.v)+Me.stretchPerDrift*Math.abs(Pt)),ct=Ue(c.x,ve,c.driftX),$t=Ue(c.y,ge,c.driftY);n=(1+ct)/Math.sqrt(1+$t),E=(1+$t)/Math.sqrt(1+ct),L=!!q||Ye||bt||c.driftX!==0||c.driftY!==0}const D=Math.abs(c.x.x)>.01||Math.abs(c.y.x)>.01,U=`${c.x.x.toFixed(3)}px`,A=`${c.y.x.toFixed(3)}px`,R=D?c.own?`calc(${c.own[0]} + ${U}) calc(${c.own[1]??"0px"} + ${A})`:`${U} ${A}`:"",B=t.grow??1,z=Math.abs(n-1)<1e-4&&Math.abs(E-1)<1e-4,W=z?B===1?"":B.toFixed(4):`${(B*n).toFixed(5)} ${(B*E).toFixed(5)}`;(R!==c.moved||W!==c.scaled)&&(L=!0),R!==c.moved&&(g.style.translate=c.moved=R),W!==c.scaled&&(g.style.scale=c.scaled=W);const fe=t.pulled??(t.pulled={x:0,y:0,sx:1,sy:1});return fe.x=D?c.x.x:0,fe.y=D?c.y.x:0,fe.sx=z?1:n,fe.sy=z?1:E,L},_t=t=>{const a=he.x-t.screenX,r=he.y-t.screenY,s=Math.hypot(a,r),g=t.cursorLight?he.mix:0;return{aim:g>0&&s>.5?Math.round(Math.atan2(r,a)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:g}},Io=(t,a)=>{const r=a.pointerLight!==!1?j(t.glow.x):0;if(r<=0)return null;const s=.2126*a.surface[0]+.7152*a.surface[1]+.0722*a.surface[2],g=t.onBlob&&t.blob?Math.max(t.blob.hx,t.blob.hy):Math.max(a.hx,a.hy),c=j(nt.size*2*g,nt.sizeMin,Math.max(nt.sizeMin,nt.sizeMax));return[t.x,t.y,c,r*j(_e(nt.strengthDark,nt.strength,go(.25,.6,s)))]},eo=4,Do=Array.from({length:eo},(t,a)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(r=>`${r}[${a}]`)),Ua=Array.from({length:eo},(t,a)=>`uNearPair[${a}]`),Ft=Do[0].length*4+2,vo=t=>{var a;return t.refraction?t.strength*Math.max(0,((a=t.tune)==null?void 0:a.mirror)??1)*j((1-t.refraction.frost)/.4):0},Xa=t=>{const a=t.reflection?j(t.reflection.height*te.reach,te.reachMin,Math.max(te.reachMin,te.reachMax)):0;return{deep:Math.max(.01,te.depth)*Math.max(1,Math.min(t.hx,t.hy,a||1/0)),reach:vo(t)>0&&t.reflection?a:0,soft:Math.max(0,te.soft)*a}},xt=new Map;let bo=new Set,to=!1;const _a=(t,a)=>{const r=P(t);if(!r||!a||a.width<2||a.height<2)return null;const s=a.scale&&a.scale>0?a.scale:1,g=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)),c=a.refraction?(a.band??0)*a.unit:0;return{v:t,m:a,host:r,g:s,sx:a.screenX,sy:a.screenY,x:a.screenX+a.bodyX*s,y:a.screenY,hx:Math.max(a.hx,.5*a.unit)*s,hy:Math.max(a.hy,.5*a.unit)*s,r:g*s,fr:Math.min(Math.max(g,c),Math.max(0,Math.min(a.hx,a.hy)-.5))*s,rest:wn*a.unit*s,du:a.unit*s}},zo=t=>Number.parseInt(getComputedStyle(t).zIndex)||0,Wa=(t,a,r,s,g)=>{const c=1/t.du,n=a.m,E=n.refraction,L=n.border?Math.max(0,n.borderWidth??1):0,D=n.border??n.color;g.push((a.x-t.sx)*c,(a.y-t.sy)*c,a.hx*c,a.hy*c),g.push(a.r*c,a.fr*c,Math.max(r*c,.001),Math.max(n.bevel,2)*a.du*c),g.push(n.color[0],n.color[1],n.color[2],E?j(E.frost):0),g.push(D[0],D[1],D[2],L>0?j(n.borderAlpha??1):0),g.push(((E==null?void 0:E.refract)??0)*a.du*c,E?1:0,L*a.g*c,_t(n).aim),g.push(n.shadow*n.strength,n.shadowSoftness*a.du*c,n.shadowOffset*a.du*c,a.du*c);const U=Xa(n),A=vo(t.m);g.push(U.deep*a.g*c,U.reach*a.g*c,U.soft*a.g*c,A>0?vo(n)/A:0);const R=n.glow??mt(a.v);R?g.push((a.sx+R.x*a.g-t.sx)*c,(a.sy+R.y*a.g-t.sy)*c,R.r*a.g*c,Math.max(0,R.amount)):g.push(0,0,1,0);const B=F.get(a.v),z=B?Io(B,n):null;z?g.push((a.sx+z[0]*a.g-t.sx)*c,(a.sy+z[1]*a.g-t.sy)*c,z[2]*a.g*c,z[3]):g.push(0,0,1,0);const[W,fe]=[zo(t.host),zo(a.host)];g.push((W!==fe?fe>W:t.host.compareDocumentPosition(a.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,s)},Ga=t=>{const a=[],r=new Set;for(const n of We){if(n.button!==!0||!n.visible)continue;r.add(n);let E=t.get(n);E===void 0&&t.set(n,E=n.lens(!1));const L=_a(n,E);L&&a.push(L)}bo=r;const s=new Set,g=new Set,c=new Set;for(const n of a){const E=[];for(const R of a){if(R===n||n.host.contains(R.host)||R.host.contains(n.host))continue;const B=mn(Math.min(n.rest,R.rest));if(B<=0)continue;const z=Math.max(Math.abs(R.x-n.x)-n.hx-R.hx,Math.abs(R.y-n.y)-n.hy-R.hy),W=B*(1-go(.5,1,z/B));W>.05&&E.push({b:R,gap:z,k:W,join:(1-go(B/4,B/2,z))*j(Mt.light)})}E.sort((R,B)=>R.gap-B.gap);const L=[],D=[];for(const{b:R,k:B,join:z}of E.slice(0,eo))Wa(n,R,B,z,L),D.push(R.host);const U=xt.get(n.v);(((U==null?void 0:U.length)??0)!==L.length||L.some((R,B)=>R!==U[B]))&&s.add(n.v),L.length?(xt.set(n.v,L),c.add(n.v)):xt.delete(n.v);const A=n.v.near??[];(A.length!==D.length||D.some(R=>!A.includes(R)))&&(n.v.near=D.length?D:void 0,g.add(n.v))}for(const n of[...xt.keys()])c.has(n)||(xt.delete(n),s.add(n));return{changed:s,regrouped:g}},yo={grain:32,most:.85},$a=(t,a,r,s,g,c)=>{var Oe,xe;const n=a.refraction;if(!(n!=null&&n.part)||c||(n.blur??0)>0||(n.radial??0)>0||n.bezel&&n.bezel.depth>0||n.magnify<=-1||a.blob||a.droplet&&a.droplet.r>0||(Oe=a.droplets)!=null&&Oe.length||t.button===!0&&Mt.on&&((xe=xt.get(t))!=null&&xe.length))return null;const E=a.unit,L=n.magnify>=0?1:1/(1+n.magnify),D=Math.max(a.hx,E/2)+2,U=Math.max(a.hy,E/2)+2,A=Math.abs(n.refract)*(1+.35*Math.abs(n.dispersion))*E,R=Math.max(n.blurCenter,n.blurEdge)+Math.log2(Math.max(E*r/2.27,.001)),B=2**(Math.ceil(Math.max(R,0))+2)+4,z=(be,Te,q)=>{const vt=Math.max(0,Math.floor(j(be*r,0,q)-B)),Ye=Math.min(q,Math.ceil(j(Te*r,0,q)+B)),bt=Math.min(q,Math.ceil((Ye-vt)/yo.grain)*yo.grain);return[Math.max(0,Math.min(vt,q-bt)),bt]},[W,fe]=z(a.cx+Math.min(0,L*(a.bodyX-D))-A,a.cx+Math.max(0,L*(a.bodyX+D))+A,s),[ve,ge]=z(a.cy-L*U-A,a.cy+L*U+A,g);return fe*ge<yo.most*s*g?{x:W,y:ve,w:fe,h:ge}:null},Ha=(t,a)=>!t||!!a&&t.x<=a.x&&t.y<=a.y&&t.x+t.w>=a.x+a.w&&t.y+t.h>=a.y+a.h,Wt={pad:3,most:.85},Ya=(t,a,r,s,g,c)=>{var Oe;if(g||c||t.blob||t.droplet&&t.droplet.r>0||(Oe=t.droplets)!=null&&Oe.length)return null;const n=t.unit,E=Math.max(t.hx/n,.5),L=Math.max(t.hy/n,.5);let D=E,U=L,A=L;if(t.shadow*t.strength>0){const xe=t.shadowSoftness,be=t.shadowOffset;if(!(xe>0)||!Number.isFinite(be))return null;D=E+1.5*xe,U=L+Math.max(0,xe-be,1.5*xe-1.6*be),A=L+Math.max(0,xe+be,1.5*xe+1.6*be)}const R=n*a,B=(t.cx+t.bodyX)/n,z=t.cy/n,W=Math.max(0,Math.floor((B-D)*R)-Wt.pad),fe=Math.min(r,Math.ceil((B+D)*R)+Wt.pad),ve=Math.max(0,Math.floor((z-U)*R)-Wt.pad),ge=Math.min(s,Math.ceil((z+A)*R)+Wt.pad);return fe>W&&ge>ve&&(fe-W)*(ge-ve)<Wt.most*r*s?{x:W,y:ve,w:fe-W,h:ge-ve}:null},Mo=(t,a,r,s,g=!1,c=!1)=>{var ta,oa,aa,na,ra,sa,ia,la,ca,ha,ua,da,fa,ga;const n=s!==void 0?s:t.lens(a);let E=Et.get(t);if(E||Et.set(t,E={sent:[],box:""}),!n||n.width<2||n.height<2){t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height),E.sent.length=0;return}const L=`${n.left}|${n.top}|${n.width}|${n.height}`;if(L!==E.box){E.box=L;const y=t.canvas.style;y.left=`${n.left}px`,y.top=`${n.top}px`,y.width=`${n.width}px`,y.height=`${n.height}px`}const D=Math.min(window.devicePixelRatio||1,2),U=Math.max(2,Math.round(n.width*D)),A=Math.max(2,Math.round(n.height*D));(t.canvas.width!==U||t.canvas.height!==A)&&(t.canvas.width=U,t.canvas.height=A,E.sent.length=0);const R=n.unit,B=n.refraction;let z=!0,W,fe;const ve=!!B&&B.paint.length>1,ge=Y(n,D),Oe=B!=null&&B.part?$a(t,n,D,U,A,ge):null;if(B){W=C.get(t),W||C.set(t,W={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});const y=performance.now(),Ne=W.w===U&&W.h===A&&W.skip===ge,Fe=Ha(W.held,Oe);he.active&&Math.abs(he.x-n.screenX)<=n.width/2+Lt.reach&&Math.abs(he.y-n.screenY)<=n.height/2+Lt.reach&&(W.near=y);const Ge=c&&y-W.near>Lt.after;if(z=!r&&Ne&&Fe&&(g||Ge||y-W.at<Qe),!z){const et=ge?Math.max(2,Math.ceil(U/2**ge)):U,tt=ge?Math.max(2,Math.ceil(A/2**ge)):A,ye=x(et,tt,ve?U:0,ve?A:0);ye.back.ctx.setTransform(1,0,0,1,0,0),ye.back.ctx.clearRect(0,0,et,tt),ge?ye.back.ctx.setTransform(et/n.width,0,0,tt/n.height,0,0):ye.back.ctx.setTransform(D,0,0,D,0,0),ve&&ye.front&&(ye.front.ctx.setTransform(1,0,0,1,0,0),ye.front.ctx.clearRect(0,0,U,A),ye.front.ctx.setTransform(D,0,0,D,0,0)),z=B.paint(ye.back.ctx,(ye.front??I).ctx)===!1&&Ne&&Fe,z||(fe=ye,W.w=U,W.h=A,W.skip=ge,W.at=y)}}$e.length=Ze.length=gt.length=0;const xe=B?j((1-B.frost)/.4):0,be=n.strength*Math.max(0,((ta=n.tune)==null?void 0:ta.mirror)??1)*xe,Te=be>.001?n.reflection:void 0;if(a&&n.reflection&&!Te){const y=Z.get(t);y&&(y.due=!0)}let q,vt=!1,Ye,bt=-1;if(Te){let y=Z.get(t);y||(Q(),Z.set(t,y={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Ye=y;const Ne=y,Fe=j(Te.height*te.reach,te.reachMin,Math.max(te.reachMin,te.reachMax)),Ge=Math.max(2,Math.ceil((n.width+2*Fe)*ie)),et=Math.max(2,Math.ceil((n.height+2*Fe)*ie)),tt=performance.now();if((a||Te.live&&r||y.w!==Ge||y.h!==et||y.reach!==Fe)&&(y.due=!0),!(y.due&&y.w&&t.around==="moving"&&!Te.live)){if(y.due&&y.w&&qe&&!Te.live&&tt-y.at<Je)y.busy=!0;else if(y.due&&y.w&&tt-y.at<Ie)y.timer||(y.timer=window.setTimeout(()=>{Ne.timer=0,Z.get(t)===Ne&&(t.repaint=!0,we())},Ie-(tt-y.at)));else if(y.due){y.due=!1,(re.canvas.width!==Ge||re.canvas.height!==et)&&(re.canvas.width=Ge,re.canvas.height=et);const ye=re.ctx;ye.setTransform(1,0,0,1,0,0),ye.clearRect(0,0,Ge,et),ye.setTransform(ie,0,0,ie,Fe*ie,Fe*ie),Te.paint(ye,Fe),q=y,y.since&&tt-y.since>=y.over&&ee(y);const pa=Math.max(0,Te.live?Math.min(te.fade,Ie):te.fade),ma=y.pic.tex!==null&&y.w===Ge&&y.h===et&&y.reach===Fe,ko=pa>0?K(re.canvas):null;ma&&ko&&y.glance&&Ee(ko,y.glance)&&Q()?(vt=!0,y.since=tt,y.over=pa,y.even=!!Te.live,y.dx=(n.left-y.left)*ie/Ge,y.dy=-(n.top-y.top)*ie/et):ma||(y.since=0),y.glance=ko,y.w=Ge,y.h=et,y.at=tt,y.left=n.left,y.top=n.top,y.reach=Fe,V.push(y),z=!1}}if(y.since){z=!1;const ye=(tt-y.since)/y.over;bt=ye>=1?1:y.even?ye:.5-.5*Math.cos(Math.PI*ye),ye<1&&me.add(t)}k("uAroundBox",(y.left-n.left-y.reach)/R,(y.top-n.top-y.reach)/R,y.w/ie/R,y.h/ie/R),k("uAroundScale",ie*R),k("uReach",Fe/R)}else k("uAroundBox",0,0,1,1),k("uAroundScale",1),k("uReach",0);k("uTextured",B?1:0),k("uRefract",(B==null?void 0:B.refract)??0),k("uMag",(B==null?void 0:B.magnify)??0),k("uDisp",(B==null?void 0:B.dispersion)??0),k("uBlurCenter",(B==null?void 0:B.blurCenter)??0),k("uBlurEdge",(B==null?void 0:B.blurEdge)??0),k("uBlurShift",Math.log2(Math.max(R*D/2.27,.001))),k("uFrost",(B==null?void 0:B.frost)??0),k("uBackSkip",ge),k("uFrostBlur",Math.max(0,(B==null?void 0:B.blur)??0)/R),k("uFrostMix",j((B==null?void 0:B.blurMix)??1));const io=Math.max(0,(B==null?void 0:B.radial)??0);k("uRadial",io*window.innerWidth/R,io*window.innerHeight/R);const Ue=B!=null&&B.bezel&&B.bezel.depth>0?B.bezel:void 0;k("uBezel",Ue?Ue.depth/R:0,Ue?Ue.bend/R:0,Ue?j(Ue.zoom??1,.25,8):1,Ue?Math.max(0,Ue.split??0):0),k("uBezelShine",Ue?j(Ue.shine??0):0),k("uCssPx",1/R),k("uSize",U,A),k("uRoom",Math.max(0,((oa=n.room)==null?void 0:oa.x)??0)*D,Math.max(0,((aa=n.room)==null?void 0:aa.top)??0)*D),k("uUnit",R*D),k("uDevicePx",1/(R*D)),k("uCenter",n.cx/R,n.cy/R),k("uHalf",Math.max(n.hx/R,.5),Math.max(n.hy/R,.5));const ct=Math.max(0,Math.min(n.radius,n.hx-.5,n.hy-.5)/R);k("uRadius",ct);const $t=B?Ue?Ue.depth/R:n.band??0:0;k("uBand",$t);const ke=y=>Math.min(Math.max(y,$t),Math.max(0,(Math.min(n.hx,n.hy)-.5)/R));k("uFieldRadius",ke(ct));const[Nt,Pt,Ht,jo]=n.corners?n.corners.map(y=>Math.max(0,Math.min(y,n.hx-.5,n.hy-.5)/R)):[ct,ct,ct,ct];k("uCorners",Nt,Pt,Ht,jo),k("uFieldCorners",ke(Nt),ke(Pt),ke(Ht),ke(jo)),k("uBodyX",n.bodyX/R),k("uDrop",(((na=n.droplet)==null?void 0:na.x)??0)/R,(((ra=n.droplet)==null?void 0:ra.r)??0)/R,(((sa=n.droplet)==null?void 0:sa.k)??0)/R);const It=n.droplets,Vo=It?Math.min(Ba.length,It.length):0;k("uDropCount",Vo);for(let y=0;y<Vo;y++)k(Ba[y],It[y].x/R,It[y].y/R,It[y].r/R,It[y].k/R);const H=n.blob;k("uBlob",((H==null?void 0:H.x)??0)/R,((H==null?void 0:H.y)??0)/R,((H==null?void 0:H.hx)??0)/R,((H==null?void 0:H.hy)??0)/R),k("uBlobShape",((H==null?void 0:H.r)??0)/R,((H==null?void 0:H.k)??0)/R),k("uBlobNeck",(((ia=H==null?void 0:H.neck)==null?void 0:ia.x)??0)/R,(((la=H==null?void 0:H.neck)==null?void 0:la.w)??0)/R),k("uBlobFade",((ca=H==null?void 0:H.fade)==null?void 0:ca.amount)??0,((ha=H==null?void 0:H.fade)==null?void 0:ha.reach)??.5);const se=H==null?void 0:H.material;k("uBlobMat",j((se==null?void 0:se.frost)??0),Math.max(0,(se==null?void 0:se.blur)??0)/R,Math.max(.05,(se==null?void 0:se.bendCurve)??1.6),.35*Math.max(.05,(se==null?void 0:se.bendDepth)??1)),k("uBlobLine",Math.max(0,(se==null?void 0:se.borderWidth)??0)/R,j((se==null?void 0:se.borderAlpha)??0),se?1:0,j((se==null?void 0:se.borderShade)??1));const To=(se==null?void 0:se.color)??n.color;k("uBlobLook",To[0],To[1],To[2],Math.max(0,(se==null?void 0:se.saturation)??((ua=n.tune)==null?void 0:ua.saturation)??1)),k("uBevel",Math.max(n.bevel,2));const Ve=n.tune??{};k("uRim",.55*n.strength*(Ve.rim??1)),k("uCaustic",.08*n.strength*(Ve.caustic??1)),k("uInner",.1*n.strength*(Ve.inner??1)),k("uTopRefl",.3*n.strength*(Ve.reflection??1)),k("uTopBase",.02*n.strength*(Ve.reflection??1)),k("uRimWidth",Math.max(.05,Ve.rimWidth??1)),k("uFresnel",.02*(Ve.fresnel??1));const Ko=n.reflection?j(n.reflection.height*te.reach,te.reachMin,Math.max(te.reachMin,te.reachMax)):0,ja=Math.max(.01,te.depth)*Math.max(1,Math.min(n.hx,n.hy,Ko||1/0))/R;k("uMirror",j(te.line)*be,te.band*be,ja,j(te.dim)),k("uSoft",Math.max(0,te.soft)*Ko/R);const Eo=Math.max(te.near+te.mid+te.far,.001);k("uSeen",te.near/Eo,te.mid/Eo,te.far/Eo,Math.max(0,te.gain)),k("uBounce",Math.max(0,te.bounce),j(te.tint)*xe),k("uFall",Math.max(.05,te.fall)),k("uUnder",Math.max(0,te.under),Math.max(te.under+.001,te.underFull)),k("uBendCurve",Math.max(.05,Ve.bendCurve??1.6)),k("uEdgeBand",.35*Math.max(.05,Ve.bendDepth??1)),k("uSaturation",Math.max(0,Ve.saturation??1)),k("uFrostEdge",Math.max(.05,Ve.frostEdge??1)),k("uShadow",n.shadow*n.strength),k("uShadowSoft",n.shadowSoftness),k("uShadowOffset",n.shadowOffset),k("uShadowFlush",n.shadowFlush?1:0),k("uSurface",...n.surface),k("uColor",...n.color),k("uEdgeClear",n.edgeClear),k("uBorder",...n.border??n.color);const Ro=n.outline&&n.outline.alpha>0?Math.max(0,n.outline.width):0;k("uBorderWidth",n.border?(Math.max(0,n.borderWidth??1)+Ro)/R:0),k("uOutline",...((da=n.outline)==null?void 0:da.color)??n.color,Ro?j(n.outline.alpha):0),k("uOutlineWidth",Ro/R),k("uBorderAlpha",j(n.borderAlpha??1));const{aim:Jo,mix:Va}=_t(n);k("uLightDir",Math.cos(Jo),Math.sin(Jo)),k("uLightMix",Va);const de=n.glow??mt(t);k("uGlow",((de==null?void 0:de.x)??0)/R,((de==null?void 0:de.y)??0)/R,((de==null?void 0:de.r)??0)/R,Math.max(0,(de==null?void 0:de.amount)??0)),k("uGlowHalo",de!=null&&de.halo?de.halo.around==="blob"&&H?2:1:0,j(((fa=de==null?void 0:de.halo)==null?void 0:fa.amount)??0)),k("uGlowBlob",j((de==null?void 0:de.blob)??1));let pe=F.get(t);const Bt=n.lightOf&&n.lightOf!==t?F.get(n.lightOf):void 0;if(Bt)pe={...Bt,x:Bt.x+Bt.sx-Bt.bodyX-n.screenX,y:Bt.y+Bt.sy-n.screenY};else if(n.pointerLight!==!1){if(!pe){const Ne=P(t);pe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ne&&getComputedStyle(Ne).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},F.set(t,pe)}pe.sx=n.screenX+n.bodyX,pe.sy=n.screenY,pe.hx=n.hx,pe.hy=n.hy,pe.bodyX=n.bodyX,pe.blob=H?{x:H.x,y:H.y,hx:H.hx,hy:H.hy}:null;const y=pe.press||w.id!==-1&&Ce(t,pe)&&ue(t);y!==pe.press&&(N=!0,y&&(pe.x=w.x-n.screenX,pe.y=w.y-n.screenY,pe.onBlob=X(pe)&&(Math.abs(w.x-pe.sx)>pe.hx||Math.abs(w.y-pe.sy)>pe.hy))),pe.press=y}const Yt=pe?Io(pe,n):null;Yt?k("uLight",Yt[0]/R,Yt[1]/R,Yt[2]/R,Yt[3]):k("uLight",0,0,1,0);const yt=t.button===!0&&Mt.on?xt.get(t):void 0,lo=yt?Math.min(eo,yt.length/Ft):0;k("uNearCount",lo),lo&&k("uNearFade",Math.max(.01,Mt.lightFade));for(let y=0;y<lo;y++){const Ne=Do[y];for(let Fe=0;Fe<Ne.length;Fe++){const Ge=y*Ft+Fe*4;k(Ne[Fe],yt[Ge],yt[Ge+1],yt[Ge+2],yt[Ge+3])}k(Ua[y],yt[y*Ft+Ft-2],yt[y*Ft+Ft-1])}if(z&&E.sent.length===$e.length&&$e.every((y,Ne)=>y===E.sent[Ne]))return;E.sent=$e.slice(),(o.width<U||o.height<A)&&(o.width=Math.max(o.width,U),o.height=Math.max(o.height,A)),e.viewport(0,0,U,A),e.activeTexture(e.TEXTURE0),W&&fe?W.held=m(W.back,fe.back.canvas,!0,Oe):e.bindTexture(e.TEXTURE_2D,(W==null?void 0:W.back.tex)??je.back),e.activeTexture(e.TEXTURE1),W&&(fe!=null&&fe.front)&&ve?m(W.front,fe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ve&&(W==null?void 0:W.front.tex)||je.front),q&&vt?([q.pic,q.was]=[q.was,q.pic],e.activeTexture(e.TEXTURE5),m(q.next,re.canvas,!0)):q&&(e.activeTexture(q.since?e.TEXTURE5:e.TEXTURE2),m(q.since?q.next:q.pic,re.canvas,!0)),Ye!=null&&Ye.since&&(bt>=1?ee(Ye):Pe(Ye,bt,U,A)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,(Ye==null?void 0:Ye.pic.tex)||je.back),Qt();const Qo=B&&!(H!=null&&H.material)?Math.max(0,B.blur??0)*Math.min(1,Math.max(.05,Ve.frostEdge??1))*D:0,ht=Qo>=St.sigma&&4*n.hx*n.hy*D*D>=St.area?Math.min(St.most,Math.floor(Qo/St.texel)):0,Zo=ht>=2?Math.ceil(U/ht)+1:0,ea=ht>=2?Math.ceil(A/ht)+1:0;if(ht>=2&&Jt(Zo,ea)){const y=1/(ht*ce.w),Ne=1/(ht*ce.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,je.front),e.bindFramebuffer(e.FRAMEBUFFER,ce.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Zo,ea),e.uniform4f(Be,1,ht,y,Ne),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,U,A),e.bindTexture(e.TEXTURE_2D,ce.tex),e.uniform4f(Be,2,ht,y,Ne),rt=2}else rt&&(e.uniform4f(Be,0,1,0,0),rt=0);const Xe=Ya(n,D,U,A,lo,!!(de!=null&&de.halo));Xe&&(e.enable(e.SCISSOR_TEST),e.scissor(Xe.x,A-Xe.y-Xe.h,Xe.w,Xe.h)),e.drawArrays(e.TRIANGLES,0,3),t.ctx.clearRect(0,0,U,A),Xe?(e.disable(e.SCISSOR_TEST),t.ctx.drawImage(o,Xe.x,o.height-A+Xe.y,Xe.w,Xe.h,Xe.x,Xe.y,Xe.w,Xe.h)):t.ctx.drawImage(o,0,o.height-A,U,A,0,0,U,A),(ga=t.drawn)==null||ga.call(t)},Gt=new Set,Oo=t=>{let a=!1;for(const r of[...Gt])r(t)?a=!0:Gt.delete(r);return a};let oo=!1,ao=0;const Uo=t=>{const a=ao?Math.min((t-ao)/1e3,.03333333333333333):.016666666666666666;ao=t,oo=Oo(a),oo?requestAnimationFrame(Uo):ao=0},Xo=()=>{oo||!Gt.size||(oo=!0,requestAnimationFrame(Uo))};let no=0,ro=0;const qa=t=>{if(no=0,Rt)return;const a=ro?Math.min((t-ro)/1e3,1/30):1/60;ro=t;const r=st.matches,s=he.active&&!r?1:0,g=he.mix;he.mix+=(s-he.mix)*Math.min(1,a*6),Math.abs(he.mix-s)<.002&&(he.mix=s);const c=he.moved||he.mix!==g;he.moved=!1;let n=he.mix!==s;qe=ft||n,Oo(a)&&(n=qe=!0);const E=[];let L=!1,D=!1,U=to;to=!1;for(const A of We){const R=A.step(a,r),B=lt(A,a,r),z=R||B,W=Se(A,a,r),fe=ot(A,a,r),ve=W||fe;(z||ve)&&(n=qe=!0);const ge=A.button===!0;ge&&A.visible!==bo.has(A)&&(U=!0);let Oe=me.delete(A);if(!A.visible)continue;const xe=A.repaint===!0;if(A.around==="changed"){const be=Z.get(A);be&&L?D=!0:(A.around=void 0,be&&(L=Oe=be.due=!0))}if(z||ve||A.dirty||xe||c||Oe){const be=!(z||ve||A.dirty||xe||c),Te=A.dirty;A.dirty=!1,A.repaint=!1;const q=!(z||ve||Te||xe);ge?E.push({v:A,refresh:Te,repaint:z||Te||xe,kept:be,lightOnly:q}):Mo(A,Te,z||Te||xe,void 0,be,q)}}if(E.length||U){const A=new Map;for(const z of E)A.set(z.v,z.v.lens(z.refresh));const{changed:R,regrouped:B}=Ga(A);for(const z of E)Mo(z.v,z.refresh,z.repaint||B.has(z.v),A.get(z.v),z.kept,z.lightOnly&&!R.has(z.v)&&!B.has(z.v));for(const z of R)z.visible&&!E.some(W=>W.v===z)&&Mo(z,!1,B.has(z),A.get(z))}if(N&&(n=!0),N=!1,n)for(const A of V)A.busy=!0;if(V.length=0,ft=n,n)we();else{no||(ro=0);let A=!1;for(const[R,B]of Z)B.busy&&(B.busy=!1,B.due=!0,B.at=0,R.repaint=!0,A=!0);A&&we()}(me.size||D)&&we()},we=()=>{!no&&!Rt&&(no=requestAnimationFrame(qa))},so=()=>{for(const t of We)t.dirty=!0;we()},_o=120,He={at:0,timer:0,boxes:new Set,beside:new Set},Wo=()=>{const t=_o-(performance.now()-He.at);if(t>1){He.timer=window.setTimeout(Wo,t);return}He.timer=0,He.boxes.clear();let a=!1;for(const r of He.beside)We.has(r)&&(r.around="changed",a=!0);He.beside.clear(),a&&we()};window.addEventListener("scroll",t=>{const a=t.target instanceof Element?t.target:null;if(!(!a||!Z.size)){if(!He.boxes.has(a)){He.boxes.add(a);let r;for(const[s,g]of Z){if(!s.visible||!g.w||He.beside.has(s)||a.contains(s.canvas))continue;r??(r=a.getBoundingClientRect());const c=s.canvas.getBoundingClientRect();r.right>c.left-g.reach&&r.left<c.right+g.reach&&r.bottom>c.top-g.reach&&r.top<c.bottom+g.reach&&(He.beside.add(s),s.around="moving")}}He.at=t.timeStamp,He.timer||(He.timer=window.setTimeout(Wo,_o))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(he.x=t.clientX,he.y=t.clientY,he.active=!0,he.moved=!0,we())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{he.active=!1,he.moved=!0,we()}),window.addEventListener("pointerdown",t=>{var c;if(t.button!==0||st.matches||!(t.target instanceof Node)||Lo.has(t))return;let a=null,r=null;for(const n of We){const E=P(n);if(!(n.pull!==!0||!E||!E.contains(t.target)||E.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if((c=Ae.get(n))!=null&&c.by)return;(!r||r.contains(E))&&(a=n,r=E)}}if(!a||!r)return;const s=it(a);if(!s.moved){const n=getComputedStyle(r).translate;s.own=!n||n==="none"?null:n.split(" ")}const g=wt(r,s);s.by={id:t.pointerId,x:t.clientX,y:t.clientY,nowX:t.clientX,nowY:t.clientY,cx:g.x,cy:g.y,lastX:g.x,lastY:g.y,size:Math.max(r.offsetWidth,r.offsetHeight)},s.driftX=s.driftY=0,a.held=!0,we()},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{var a;for(const r of Ae.values())((a=r.by)==null?void 0:a.id)===t.pointerId&&(r.by.nowX=t.clientX,r.by.nowY=t.clientY,we())},{passive:!0,capture:!0});const Go=t=>{var a;for(const[r,s]of Ae)((a=s.by)==null?void 0:a.id)===t.pointerId&&(at(r,s),we())};window.addEventListener("pointerup",Go,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Go,{passive:!0,capture:!0});const So=()=>{he.moved=!0,we()};window.addEventListener("pointermove",t=>{t.pointerId===w.id&&(w.x=t.clientX,w.y=t.clientY,w.over=t.target,So())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{t.button!==0||Lo.has(t)||(w.x=t.clientX,w.y=t.clientY,w.over=t.target,w.id=t.pointerId,So())},{passive:!0,capture:!0});const $o=t=>{if(t.pointerId===w.id){w.id=-1;for(const a of F.values())a.press=!1;So()}};window.addEventListener("pointerup",$o,{passive:!0,capture:!0}),window.addEventListener("pointercancel",$o,{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{if(t.button!==0||Lo.has(t)||!(t.target instanceof Node))return;const a=t.target instanceof Element?t.target.closest(Le):null,r=a&&!a.matches('[data-disabled], [aria-disabled="true"]')?a:null;let s=null,g=null;for(const n of We){const E=P(n);!E||E.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(n.button===!0?!(n.pressArea??E).contains(t.target):!r||n.choices===!1||!n.visible||!E.contains(r))||(!g||g.contains(E))&&(s=n,g=E)}const c=s&&ze(s,t.clientX,t.clientY,s.button===!0?void 0:r??void 0);c&&(c.by=t.pointerId)},{passive:!0,capture:!0});const Ho=t=>{for(const a of Re.values())a.by===t.pointerId&&(a.by=-1,we())};window.addEventListener("pointerup",Ho,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ho,{passive:!0,capture:!0});const Yo=t=>{if(t.key!==" "&&t.key!=="Enter")return;const a=t.type==="keydown";if(a&&t.repeat)return;if(!a){for(const E of Re.values())E.key=!1;return we()}const r=document.activeElement;if(!r)return;const s=r.closest(Le),g=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null;let c=null,n=null;for(const E of We){const L=P(E);if(!(!L||L.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(E.button===!0){if(!r.contains(E.canvas))continue;const D=ze(E);D&&(D.key=!0)}else g&&E.choices!==!1&&E.visible&&L.contains(g)&&(!n||n.contains(L))&&(c=E,n=L)}if(c&&g){const E=g.getBoundingClientRect(),L=ze(c,E.left+E.width/2,E.top+E.height/2,g);L&&(L.key=!0)}we()};window.addEventListener("keydown",Yo,!0),window.addEventListener("keyup",Yo,!0),window.addEventListener("focusout",()=>{for(const t of Re.values())t.key=!1;we()},!0);const qo=t=>{if(t.key!==" "&&t.key!=="Enter")return;const a=t.type==="keydown";if(a&&t.repeat)return;const r=document.activeElement;for(const[s,g]of F){const c=a&&!g.free&&!!r&&r.contains(s.canvas);c&&!g.key&&!g.press&&(g.x=g.bodyX,g.y=0),g.key=c}we()};return window.addEventListener("keydown",qo,!0),window.addEventListener("keyup",qo,!0),window.addEventListener("focusout",()=>{for(const t of F.values())t.key=!1;we()},!0),new MutationObserver(so).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(so).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",so),window.addEventListener("resize",so,{passive:!0}),o.addEventListener("webglcontextlost",()=>{Rt=!0;for(const t of We)t.lost(),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height);for(const[t,a]of Ae){const r=P(t);t.held=!1,r&&a.moved&&(r.style.translate=""),r&&a.scaled&&(r.style.scale="")}Ae.clear(),Xo(),mo=void 0}),{add:t=>{We.add(t),to=!0,we()},remove:t=>{We.delete(t),F.delete(t),Re.delete(t),t.button===!0&&(to=!0,we()),xt.delete(t),bo.delete(t),t.near=void 0;const a=Ae.get(t);if(a){Ae.delete(t),t.held=!1;const g=P(t);g&&a.moved&&(g.style.translate=""),g&&a.scaled&&(g.style.scale="")}const r=Z.get(t);r&&(Z.delete(t),me.delete(t),clearTimeout(r.timer),e.deleteTexture(r.pic.tex),e.deleteTexture(r.was.tex),e.deleteTexture(r.next.tex));const s=C.get(t);s&&(C.delete(t),e.deleteTexture(s.back.tex),e.deleteTexture(s.front.tex))},wake:we,light:(t,a)=>{t.button===!0||a!=null&&a.press?ze(t,void 0,void 0,void 0,a==null?void 0:a.on,(a==null?void 0:a.press)===!0&&t.button!==!0,a==null?void 0:a.brief):ze(t,void 0,void 0,(a==null?void 0:a.on)??P(t)??void 0,void 0,!1,a==null?void 0:a.brief)},lit:t=>{var a,r;return(((a=Re.get(t))==null?void 0:a.glow.x)??0)>.004||(((r=F.get(t))==null?void 0:r.glow.x)??0)>.004},drive:t=>(Gt.add(t),Rt?Xo():we(),()=>void Gt.delete(t)),resolveColor:Zt}}let mo;function Mn(){return typeof window>"u"?null:(mo===void 0&&(mo=yn()),mo)}function Sn(o,e){const l=o&&getComputedStyle(o).getPropertyValue("--under").trim(),f=[];l&&f.push(e(l));for(let u=o;u&&!(f.length&&f[f.length-1][3]>.99);u=u.parentElement){const d=e(getComputedStyle(u).backgroundColor);d[3]>0&&f.push(d)}const i=getComputedStyle(document.documentElement).colorScheme.includes("dark");return f.reduceRight((u,d)=>[0,1,2].map(b=>u[b]+(d[b]-u[b])*d[3]),i?[0,0,0]:[1,1,1])}const Fo=80,po=Fo*1.35/120,Tn=.12,En=.35,Rn=100,kn=80,wo=o=>o.currentCSSZoom||1;function Ca(o,e,l){const f=getComputedStyle(o).borderTopLeftRadius;return f.endsWith("%")?Math.min(e,l)*parseFloat(f)/100:(parseFloat(f)||0)*wo(o)}const La=new WeakMap;function Aa(o,e,l,f,i,u,d,b){let T=La.get(e);T||La.set(e,T=new Map);let M=T.get(l);if(!M){const h=e.cloneNode(!0);h.removeAttribute("class"),h.setAttribute("xmlns","http://www.w3.org/2000/svg"),h.setAttribute("width",String(u)),h.setAttribute("height",String(d)),h.style.color=l,M=new Image,M.onload=b,M.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(h))}`,T.set(l,M)}M.complete&&M.naturalWidth&&o.drawImage(M,f,i,u,d)}function Oa(o,e,l,f,i,u){var I;if(!e.startsWith("linear-gradient("))return null;const d=[...e.matchAll(/(rgba?\([^)]*\)|color\([^)]*\))(?:\s+([\d.]+)%)?/g)];if(d.length<2)return null;const b=parseFloat(((I=/^linear-gradient\((-?[\d.]+)deg/.exec(e))==null?void 0:I[1])??"180")*Math.PI/180,[T,M]=[Math.sin(b),-Math.cos(b)],h=(Math.abs(i*T)+Math.abs(u*M))/2,[p,m]=[l+i/2,f+u/2],S=o.createLinearGradient(p-T*h,m-M*h,p+T*h,m+M*h);return d.forEach((O,G)=>S.addColorStop(O[2]?Math.min(1,parseFloat(O[2])/100):G/(d.length-1),O[1])),S}const Fa=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function Bn(o,e,l,f,i,u){const d=l.getBoundingClientRect(),b=wo(l);let T;try{T=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}const M=(h,p=!1)=>{var G;if(h instanceof HTMLCanvasElement||h.hasAttribute("data-glass-highlight"))return;const m=getComputedStyle(h);if(m.display==="none"||m.visibility==="hidden")return;const S=h.getBoundingClientRect(),I=S.left-d.left,O=S.top-d.top;if(h instanceof SVGSVGElement){if(S.width<1||S.height<1)return;Aa(o,h,p?m.color:i(m.color),I,O,S.width,S.height,u),Aa(e,h,p?m.color:f,I,O,S.width,S.height,u);return}if(m.display!=="contents"&&S.width>1&&S.height>1){const _=Math.min((parseFloat(m.borderTopLeftRadius)||0)*b,S.width/2,S.height/2);Fa(m.backgroundColor)&&(o.beginPath(),o.roundRect(I,O,S.width,S.height,_),o.fillStyle=m.backgroundColor,o.fill());const $=Oa(o,m.backgroundImage,I,O,S.width,S.height);if($){p=!0;for(const v of[o,e])v.beginPath(),v.roundRect(I,O,S.width,S.height,m.borderTopLeftRadius.endsWith("%")?Math.min(S.width,S.height)*parseFloat(m.borderTopLeftRadius)/100:_),v.fillStyle=$,v.fill()}const x=(parseFloat(m.borderTopWidth)||0)*b;x>0&&m.borderTopStyle!=="none"&&Fa(m.borderTopColor)&&(o.beginPath(),o.roundRect(I+x/2,O+x/2,S.width-x,S.height-x,Math.max(0,_-x/2)),o.lineWidth=x,o.strokeStyle=m.borderTopColor,o.stroke())}for(const _ of h.childNodes)if(_ instanceof Element)M(_,p);else if(_.nodeType===Node.TEXT_NODE&&((G=_.textContent)!=null&&G.trim())){const $=document.createRange();$.selectNodeContents(_);const x=$.getBoundingClientRect();if(x.width<1)continue;const v=_.textContent.trim(),Y=m.textTransform==="uppercase"?v.toLocaleUpperCase(T):m.textTransform==="lowercase"?v.toLocaleLowerCase(T):v;for(const[C,re]of[[o,p?m.color:i(m.color)],[e,p?m.color:f]]){C.font=`${m.fontStyle} ${m.fontWeight} ${parseFloat(m.fontSize)*b}px ${m.fontFamily}`,C.letterSpacing=m.letterSpacing==="normal"?"0px":`${parseFloat(m.letterSpacing)*b}px`,C.textAlign="left",C.textBaseline="alphabetic";const V=C.measureText(Y);C.fillStyle=re,C.fillText(Y,x.left-d.left,x.top-d.top+(x.height-V.fontBoundingBoxAscent-V.fontBoundingBoxDescent)/2+V.fontBoundingBoxAscent)}}};M(l)}function Na({value:o,orientation:e,disabled:l=!1}){const f=co.useRef(null),i=co.useRef(null);return co.useEffect(()=>{const u=f.current,d=u==null?void 0:u.parentElement,b=u==null?void 0:u.getContext("2d"),T=l?null:Mn();if(!u||!d||!b||!T)return;const M=window.matchMedia("(prefers-reduced-motion: reduce)");let h=null,p=!1,m=!1,S=!1,I=-1,O=!1,G=null,_=null,$=!1,x=!1,v=0,Y=0,C=null,re=[0,0,0],V=[1,1,1],Z="white",ie=[1,1,1];const me=w=>{const[F,N,P]=w.map(X=>X<=.04045?X/12.92:((X+.055)/1.055)**2.4);return .2126*F+.7152*N+.0722*P},oe=w=>{const F=T.resolveColor(w),N=me([0,1,2].map(X=>_e(ie[X],F[X],F[3]))),P=me(ie);return(Math.max(N,P)+.05)/(Math.min(N,P)+.05)},le=w=>oe(Z)>=oe(w)?Z:w,ae={x:0,v:0},J={x:0,v:0},K={x:0,v:0},Ee={x:0,v:0},ne={x:0,v:0},Q={x:0,v:0},ee={x:1,v:0},Pe=w=>{ae.x=w.x,J.x=w.y,K.x=w.w,Ee.x=w.h,ne.x=w.r??Math.min(w.w,w.h)/2,ae.v=J.v=K.v=Ee.v=ne.v=0},Ie=()=>[...d.querySelectorAll('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]')].map(w=>{const F=d.getBoundingClientRect(),N=w.getBoundingClientRect();return{el:w,x:N.left-F.left+N.width/2,y:N.top-F.top+N.height/2,w:N.width,h:N.height}}),Je=w=>w.length>=2&&Math.min(...w.map(F=>F.x+F.w/2))>Math.max(...w.map(F=>F.x-F.w/2))&&Math.max(...w.map(F=>F.y))-Math.min(...w.map(F=>F.y))>.5,qe=()=>{if(e==="vertical"||e==="horizontal")m=e==="vertical";else{const w=d.getAttribute("aria-orientation")??d.getAttribute("data-orientation");m=w==="vertical"||w==="horizontal"?w==="vertical":Je(Ie())}d.style.touchAction=m?"pan-x":"pan-y"},ft=(w,F,N,P,X)=>{if(m){const ue=N.map(Se=>Se.y);return{x:P.x,y:j(F,Math.min(...ue),Math.max(...ue)),w:P.w,h:P.h,r:X}}const Ce=N.map(ue=>ue.x);return{x:j(w,Math.min(...Ce),Math.max(...Ce)),y:P.y,w:P.w,h:P.h,r:X}},je=(w,F,N=Ie())=>{const P=m&&Je(N);let X=null,Ce=1/0;for(const ue of N){const Se=m?Math.abs(ue.y-F)+(P?0:Math.max(0,Math.abs(ue.x-w)-ue.w/2)*4):Math.abs(ue.x-w)+Math.abs(ue.y-F)*4;Se<Ce&&(Ce=Se,X=ue)}return X},Qe=()=>{p=!1,Q.x=Q.v=0,$=x=!1,ee.x=1,ee.v=0,C==null||C.cancel(),C=null,h&&Pe(h),delete d.dataset.glassMoving,delete d.dataset.glassTraveling,Be.dirty=!0,setTimeout(()=>{var F;const w=(F=d.querySelector("[data-glass-highlight]"))==null?void 0:F.parentElement;!p&&w&&(Z=getComputedStyle(w).color)},400)};let Lt=!1;const St=()=>{p||!h||(Pe(h),p=!0)},Be={canvas:u,ctx:b,dirty:!1,visible:!1,step:(w,F)=>{if(!p||!h)return!1;if(F)return Qe(),!1;let N=h;const P=G!==null||_!==null;if(P){const it=Ie(),wt=G??ae.x,at=_??J.x,lt=je(wt,at,it);lt&&it.length&&(N=ft(wt,at,it,lt,h.r))}else $&&(N={x:ae.x,y:J.x,w:K.x,h:Ee.x,r:h.r});const X=P?fo.drag:fo.slide,Ce=Ke(ae,N.x,X,w),ue=Ke(J,N.y,X,w),Se=Ke(K,N.w,X,w),Le=Ke(Ee,N.h,X,w),Re=N.r!==null&&Ke(ne,N.r,X,w),De=!P&&Math.hypot(ae.x-N.x,J.x-N.y)>(m?h.h:h.w)*.06;Lt&&!De&&!S&&!$&&!x&&T.light(Be,{brief:!0}),Lt=De;const ze=S||De||$;!ze||x?delete d.dataset.glassTraveling:"glassMoving"in d.dataset&&(d.dataset.glassTraveling="");const ot=Ke(Q,ze?1:0,fo.press,w),mt=Ke(ee,x?0:1,fo.press,w);if(x&&ee.x<.02)return Qe(),!1;const Ae=Ce||ue||Se||Le||ot||Re||mt;return!Ae&&!S&&!$&&!T.lit(Be)&&Qe(),Ae},lens:()=>{if(!p||!h)return null;const w=j(ee.x,0,1.15);if(w<.02)return null;ce();const F=j(Q.x,-.12,1.15),N=j(Q.x),P=1-N,X=16,Ce=Math.max(h.h,Ee.x),ue=Math.round(Ce*.3+6),Se=Math.round(Ce*1.1+8),Le=d.getBoundingClientRect();u.style.zoom=String(1/wo(d));const Re=Ee.x/Fo*w,De=1+En*F,ze=K.x/2*(1+Tn*F)*w,ot=Ee.x/2*De*w,mt=_e(Fo*.42,62*po,N),Ae=h.r===null,it="glassCalm"in d.dataset?.3:1,wt=Ae?999:Math.min(ne.x*De*w,ze,ot);return{left:-X,top:-ue,width:Le.width+2*X,height:Le.height+ue+Se,unit:Re,cx:X+ae.x,cy:ue+J.x,hx:ze,hy:ot,radius:wt,bodyX:0,bevel:Ae?mt:Math.min(mt,wt/Re*1.2),band:Ae?void 0:mt*.35,shadow:.12*_e(.55,1,N),shadowSoftness:34*po*_e(.6,1,N),shadowOffset:22*po*_e(.5,1,N),strength:N,color:re,surface:V,edgeClear:0,refraction:{paint:(at,lt)=>{at.translate(X,ue),lt.translate(X,ue),Bn(at,lt,d,Z,le,()=>{Be.dirty=!0,T.wake()})},refract:_e(6,37,N)*po*_e(.06,1,N)*it,magnify:.12*N,dispersion:.12*N*it,blurCenter:_e(.35,4,P),blurEdge:_e(2.2,4,P),frost:P},cursorLight:!0,pointerLight:!0,reflection:{height:Ce,paint:(at,lt)=>{gn(at,document.body,{left:Le.left-X,top:Le.top-ue,width:Le.width+2*X,height:Le.height+ue+Se},lt,{skip:_t=>_t===u||_t.hasAttribute("data-glass-skip"),onStale:()=>{Be.dirty=!0,T.wake()}})}},screenX:Le.left+ae.x,screenY:Le.top+J.x}},drawn:()=>{!p||"glassMoving"in d.dataset||(d.dataset.glassMoving="",d.dataset.glassTraveling="")},lost:()=>{clearTimeout(v),clearTimeout(Y),S=!1,I=-1,G=_=null,Qe()}};let rt=null;const ce=()=>{if(!(rt!=null&&rt.isConnected))return;const w=T.resolveColor(getComputedStyle(rt).backgroundColor);re=[w[0],w[1],w[2]]},Jt=()=>{const w=d.querySelector("[data-glass-highlight]"),F=w==null?void 0:w.parentElement;if(!w||!F)return null;const N=d.getBoundingClientRect(),P=F.getBoundingClientRect();if(P.width<2||P.height<2)return null;rt=w,ce();const X=Sn(d.parentElement,T.resolveColor),Ce=getComputedStyle(d),ue=d.classList.contains("g"),Se=T.resolveColor(ue?Ce.getPropertyValue("--g-tint").trim():Ce.backgroundColor);if(ue)for(const ot of[0,1,2])X[ot]=_e(X[ot],Se[ot],Se[3]);V=[X[0],X[1],X[2]],ie=[_e(X[0],Se[0],Se[3]),_e(X[1],Se[1],Se[3]),_e(X[2],Se[2],Se[3])];const Le=getComputedStyle(F);p||(Z=Le.color);let Re=Ca(w,P.width,P.height);(Le.overflowX!=="visible"||Le.overflowY!=="visible")&&(Re=Math.max(Re,Ca(F,P.width,P.height)));const De=P.width,ze=P.height;return{x:P.left-N.left+De/2,y:P.top-N.top+ze/2,w:De,h:ze,r:Re>=Math.min(De,ze)/2-.5?null:Re}},Tt=w=>{const F=Z,N=h,P=Jt();if(!(P&&N&&Math.abs(P.x-N.x)<.5&&Math.abs(P.y-N.y)<.5&&Math.abs(P.w-N.w)<.5&&Math.abs(P.h-N.h)<.5&&P.r===N.r)){if($&&($=x=!1,clearTimeout(Y),C==null||C.cancel(),C=null),!w||O||!P||!N||!Be.visible||M.matches){h=P,p&&!S&&Qe(),Be.visible||b.clearRect(0,0,u.width,u.height);return}Z=F,St(),h=P,T.wake()}};i.current=Tt,Tt(!1);let Ut=0,$e=0,Ze=!1;const gt=w=>w.clientX-d.getBoundingClientRect().left,k=w=>w.clientY-d.getBoundingClientRect().top,Xt=()=>{if(v=0,!S||p||!h||!Be.visible)return;const w=Ie();if(!w.length)return;const F=G??Ut,N=_??$e,P=je(F,N,w);if(!P)return;Pe(ft(F,N,w,P,h.r)),ee.x=ee.v=0,Q.x=1,Q.v=0,$=p=!0,G=F,_=N;const X=d.querySelector("[data-glass-highlight]");C=(X==null?void 0:X.animate([{opacity:getComputedStyle(X).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"}))??null,T.wake()},Qt=()=>{Y=0,!(!$||S)&&(x=!0,C==null||C.reverse(),T.wake())};let Et=null;const We=w=>{var X;if(w.pointerId!==I)return;const F=gt(w),N=k(w);if(!Ze&&Math.abs(m?N-$e:F-Ut)<4)return;Ze=!0,m?_=N:G=F,v&&(clearTimeout(v),Xt());const P=((X=je(G??ae.x,_??J.x))==null?void 0:X.el)??null;Et&&P!==Et&&Ja("selection"),Et=P,T.wake()},st=w=>{if(w.pointerId===I){if(I=-1,removeEventListener("pointermove",We),removeEventListener("pointerup",st),removeEventListener("pointercancel",st),clearTimeout(v),v=0,S=!1,Ze&&(G!==null||_!==null)&&w.type==="pointerup"){const F=je(G??ae.x,_??J.x);F&&!F.el.querySelector("[data-glass-highlight]")?(F.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),F.el.click()):$=!1}$&&(w.type==="pointercancel"?Qt():Y=window.setTimeout(Qt,kn)),G=_=null,T.wake()}},Rt=w=>{if(O=!1,w.button!==0||I!==-1||M.matches||!h||!Be.visible)return;const F=w.target instanceof Element?w.target.closest('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]'):null;if(!F)return;clearTimeout(v),clearTimeout(Y),x&&Qe(),qe(),p||(h=Jt()??h),S=!0,I=w.pointerId,Ze=!1,Et=null,Ut=gt(w),$e=k(w),!p&&!F.querySelector("[data-glass-highlight]")&&!F.matches(':disabled, [aria-disabled="true"], [data-disabled]')?v=window.setTimeout(Xt,Rn):St(),addEventListener("pointermove",We),addEventListener("pointerup",st),addEventListener("pointercancel",st),T.wake()},At=()=>{O=!0},pt=w=>{I!==-1&&w.preventDefault()};d.addEventListener("pointerdown",Rt),d.addEventListener("keydown",At,{capture:!0}),d.addEventListener("dragstart",pt);const xo=d.style.touchAction;qe();const kt=new MutationObserver(()=>qe());kt.observe(d,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});const Zt=new IntersectionObserver(([w])=>{Be.visible=w.isIntersecting,!Be.visible&&!S&&(p&&Qe(),b.clearRect(0,0,u.width,u.height))});Zt.observe(d);const he=new ResizeObserver(()=>{qe(),p||Tt(!1)});return he.observe(d),T.add(Be),()=>{T.remove(Be),b.clearRect(0,0,u.width,u.height),Zt.disconnect(),he.disconnect(),kt.disconnect(),d.removeEventListener("pointerdown",Rt),d.removeEventListener("keydown",At,{capture:!0}),d.removeEventListener("dragstart",pt),removeEventListener("pointermove",We),removeEventListener("pointerup",st),removeEventListener("pointercancel",st),clearTimeout(v),clearTimeout(Y),C==null||C.cancel(),d.style.touchAction=xo,i.current=null,delete d.dataset.glassMoving,delete d.dataset.glassTraveling}},[l,e]),co.useEffect(()=>{var u;(u=i.current)==null||u.call(i,!0)},[o]),wa(Ka,{children:wa("canvas",{ref:f,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}const An=Object.freeze(Object.defineProperty({__proto__:null,GlassLens:Na,default:Na,gradientOf:Oa,zoomOf:wo},Symbol.toStringTag,{value:"Module"}));export{fo as S,An as a,j as c,Mn as g,_e as l,Ke as s,Sn as u,wo as z};
