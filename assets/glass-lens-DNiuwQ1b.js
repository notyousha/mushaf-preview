import{r as ro,j as To}from"./index-C5I-tnpS.js";/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */const Va=["TopLeft","TopRight","BottomRight","BottomLeft"];function wa(o,e,l){const u=o.borderRadius;if(u&&!u.includes("%")&&!u.includes(" ")&&!u.includes("/"))return Math.min(parseFloat(u)||0,e/2,l/2);const i=o.borderTopLeftRadius;return!i.includes("%")&&!i.includes(" ")&&i===o.borderTopRightRadius&&i===o.borderBottomRightRadius&&i===o.borderBottomLeftRadius?Math.min(parseFloat(i)||0,e/2,l/2):Va.map(d=>{const[f="0",v=f]=o[`border${d}Radius`].split(" ");return{x:Math.max(0,Tt(f,e)),y:Math.max(0,Tt(v,l))}})}const Na=o=>typeof o=="number"?o>0:o.some(e=>e.x>0&&e.y>0),Ka=(o,e)=>typeof o=="number"?Math.max(0,o-e):o.map(l=>({x:Math.max(0,l.x-e),y:Math.max(0,l.y-e)})),jt=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function lt(o,e){const l=[];let u=0,i=0;for(let d=0;d<o.length;d++){const f=o[d];f==="("?u++:f===")"?u--:f===e&&u===0&&(l.push(o.slice(i,d)),i=d+1)}return l.push(o.slice(i)),l.map(d=>d.trim()).filter(Boolean)}const Tt=(o,e)=>o.endsWith("%")?e*parseFloat(o)/100:parseFloat(o)||0;function Pt(o,e){if(!o)return e/2;const l=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(o);return l?e*Number(l[1])/100+(l[2]==="-"?-1:1)*Number(l[3]):/^-?[\d.]/.test(o)?Tt(o,e):o==="left"||o==="top"?0:o==="right"||o==="bottom"?e:e/2}function Lo(o,e,l){let[u,i,d,f]=lt(o," ");return f?[u==="right"?e-Pt(i,e):Pt(i,e),d==="bottom"?l-Pt(f,l):Pt(f,l)]:((u==="top"||u==="bottom"||i==="left"||i==="right")&&([u,i]=[i,u]),[Pt(u,e),Pt(i,l)])}const xa=new WeakMap;function Dt(o,e=""){const l=xa.get(o);if(l&&l.key===e)return l.ok;let u=!1;try{const i=document.createElement("canvas");i.width=i.height=1;const d=i.getContext("2d",{willReadFrequently:!0});d&&(d.drawImage(o,0,0,1,1),d.getImageData(0,0,1,1),u=!0)}catch{}return xa.set(o,{key:e,ok:u}),u}const Eo=new WeakMap;function Ao(o,e){if(o.complete)return o.naturalWidth>0;if(!e)return!1;let l=Eo.get(o);if(!l){const u=l=new Set;Eo.set(o,u),o.addEventListener("load",()=>{Eo.delete(o),u.forEach(i=>i())},{once:!0})}return l.add(e),!1}const Ja=o=>{try{const e=new URL(o,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},io=new Map;function Pa(o){let e=io.get(o);return e||(io.size>200&&io.clear(),e=new Image,Ja(o)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=o,io.set(o,e)),e}function va(o,e,l,u,i,d,f){const v=f.objectFit;let T=i.w,y=i.h;if(v!=="fill"){const C=Math.min(i.w/l,i.h/u),I=v==="cover"?Math.max(i.w/l,i.h/u):v==="none"?1:v==="scale-down"?Math.min(1,C):C;T=l*I,y=u*I}const[h,g]=Lo(f.objectPosition,i.w-T,i.h-y),b=Na(d)||T>i.w+.5||y>i.h+.5;b&&(o.save(),o.beginPath(),o.roundRect(i.x,i.y,i.w,i.h,d),o.clip()),o.drawImage(e,i.x+h,i.y+g,T,y),b&&o.restore()}const ba=new WeakMap;let ya=!1;function Qa(o,e,l,u,i,d){if(ya)return;const f=`${l}|${d}|${Math.round(u.w)}x${Math.round(u.h)}`;let v=ba.get(e);if(!v||v.key!==f){const T=e.cloneNode(!0),y=[e,...e.querySelectorAll("*")],h=[T,...T.querySelectorAll("*")];y.forEach((b,C)=>{const I=getComputedStyle(b),q=h[C];q.removeAttribute("class"),q.style.fill=I.fill,q.style.stroke=I.stroke,q.style.animation="none"}),T.setAttribute("xmlns","http://www.w3.org/2000/svg"),T.setAttribute("width",String(u.w)),T.setAttribute("height",String(u.h)),T.style.color=l;const g=new Image;g.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(T))}`,v={key:f,image:g},ba.set(e,v)}Ao(v.image,i)&&(Dt(v.image)?o.drawImage(v.image,u.x,u.y,u.w,u.h):ya=!0)}function Ma(o,e){const l=[];for(const u of o){const i=lt(u," "),d=[];for(;i.length&&/^-?[\d.]+(%|px)$/.test(i[i.length-1]);)d.unshift(i.pop());if(!i.length)continue;const f=i.join(" ").replace(/currentcolor/gi,e);d.length||l.push({color:f,at:null,px:!1});for(const v of d)l.push({color:f,at:parseFloat(v),px:v.endsWith("px")})}return l.length>1?l:null}function Ia(o,e){var I;const l=/^url\((['"]?)(.*)\1\)$/.exec(o);if(l)return{kind:"url",src:l[2]};const u=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(o);if(!u)return null;const i=!!u[1],d=lt(u[3],","),f=d[0]??"",v=f.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),T=v===""&&f!=="";if(u[2]==="linear"){let q=Math.PI,X="",W=T;if(/^to\s/.test(v)){const w=/top/.test(v)?"t":/bottom/.test(v)?"b":"",x=/left/.test(v)?"l":/right/.test(v)?"r":"";w&&x?X=w+x:q={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[w||x]??Math.PI,W=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(v)){const w=parseFloat(v);q=v.endsWith("turn")?w*Math.PI*2:v.endsWith("grad")?w*Math.PI/200:v.endsWith("rad")?w:w*Math.PI/180,W=!0}const Y=Ma(W?d.slice(1):d,e);return Y&&{kind:"linear",repeating:i,stops:Y,angle:q,corner:X}}const y=T||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(v),[h="",g="center"]=y?v.split(/\s*\bat\s+/):[],b=h.match(/-?[\d.]+(px|%)/g)??[],C=Ma(y?d.slice(1):d,e);return C&&{kind:"radial",repeating:i,stops:C,circle:/circle/.test(h)||b.length===1,extent:((I=/(closest|farthest)-(side|corner)/.exec(h))==null?void 0:I[0])??"farthest-corner",size:b,at:g}}const lo=new Map;function Za(o){const e=o.backgroundImage,l=/currentcolor/i.test(e)?`${e}|${o.color}`:e;let u=lo.get(l);return u||(lo.size>300&&lo.clear(),u=lt(e,",").map(i=>Ia(i,o.color)),lo.set(l,u)),u}function Sa(o){const e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(o);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;const l=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(o);return l?`${l[1]} / 0)`:o}function Ta(o,e,l,u=1){const i=o.map(h=>h.at===null?null:h.px?h.at/Math.max(e,1e-6):h.at/100);i[0]===null&&(i[0]=0),i[i.length-1]===null&&(i[i.length-1]=1);for(let h=1;h<i.length;h++){if(i[h]===null){let g=h;for(;i[g]===null;)g++;const b=i[h-1],C=Math.max(i[g],b);for(let I=h;I<g;I++)i[I]=b+(C-b)*(I-h+1)/(g-h+1)}i[h]=Math.max(i[h],i[h-1])}let d=[];o.forEach((h,g)=>{const b=i[g],C=o[g-1],I=o[g+1],q=!jt(h.color),X=q&&!!C&&jt(C.color),W=q&&!!I&&jt(I.color);X&&d.push([b,Sa(C.color)]),W&&d.push([b,Sa(I.color)]),!X&&!W&&d.push([b,h.color])});let f=d[0][0],v=d[d.length-1][0];const T=v-f;if(l&&T>1e-4){const h=Math.floor(-f/T),g=Math.ceil((u-f)/T)-h;if(g>200)return null;const b=d;d=[];for(let C=h;C<h+g;C++)for(const[I,q]of b)d.push([I+C*T,q]);f+=h*T,v=f+g*T}const y=Math.max(v-f,.02/Math.max(e,1e-6));return{from:f,to:f+y,stops:d.map(([h,g])=>[Math.min(1,Math.max(0,(h-f)/y)),g])}}function Da(o,e,l,u){if(e.kind==="linear"){let I=e.angle;if(e.corner){const A=Math.atan2(u,l);I={tr:A,br:Math.PI-A,bl:Math.PI+A,tl:-A}[e.corner]??A}const q=Math.sin(I),X=Math.cos(I),W=Math.abs(l*q)+Math.abs(u*X),Y=Ta(e.stops,W,e.repeating);if(!Y)return;const w=A=>l/2+q*W*(A-.5),x=A=>u/2-X*W*(A-.5),G=o.createLinearGradient(w(Y.from),x(Y.from),w(Y.to),x(Y.to));for(const[A,ne]of Y.stops)G.addColorStop(A,ne);o.fillStyle=G,o.fillRect(0,0,l,u);return}const[i,d]=Lo(e.at,l,u),f=[Math.abs(i),Math.abs(l-i)],v=[Math.abs(d),Math.abs(u-d)],T=e.extent.startsWith("closest")?Math.min:Math.max;let y=T(...f),h=T(...v);if(e.size.length?(y=Tt(e.size[0],l),h=e.size[1]?Tt(e.size[1],u):y):e.circle?y=h=e.extent.endsWith("corner")?Math.hypot(y,h):T(y,h):e.extent.endsWith("corner")&&(y*=Math.SQRT2,h*=Math.SQRT2),y<.01||h<.01)return;const g=Ta(e.stops,y,e.repeating,Math.hypot(Math.max(...f)/y,Math.max(...v)/h));if(!g)return;const b=Math.max(0,y*g.from),C=o.createRadialGradient(0,0,b,0,0,Math.max(y*g.to,b+.001));for(const[I,q]of g.stops)C.addColorStop(I,q);o.save(),o.translate(i,d),o.scale(1,h/y),o.fillStyle=C,o.fillRect(-i,-d*y/h,l,u*y/h),o.restore()}function en(o,e,l,u,i){const d=Za(e),f=lt(e.backgroundSize,","),v=lt(e.backgroundPosition,","),T=lt(e.backgroundRepeat,",");for(let y=d.length-1;y>=0;y--){const h=d[y];if(!h)continue;let g=null,b=l.w,C=l.h;if(h.kind==="url"){if(g=Pa(h.src),!Ao(g,i)||!Dt(g))continue;b=g.naturalWidth,C=g.naturalHeight}const I=f[y%f.length]??"auto";if(I==="cover"||I==="contain"){const ae=(I==="cover"?Math.max:Math.min)(l.w/b,l.h/C);b*=ae,C*=ae}else{const[ae="auto",he="auto"]=lt(I," "),re=b/C;ae!=="auto"&&(b=Tt(ae,l.w)),he!=="auto"&&(C=Tt(he,l.h)),g&&ae!=="auto"&&he==="auto"&&(C=b/re),g&&ae==="auto"&&he!=="auto"&&(b=C*re)}if(!(b>=.5&&C>=.5))continue;const[q,X]=Lo(v[y%v.length]??"0% 0%",l.w-b,l.h-C),W=T[y%T.length]??"repeat",[Y,w=Y]=W.split(" "),x=W!=="repeat-y"&&Y!=="no-repeat",G=W!=="repeat-x"&&w!=="no-repeat",A=l.x+q,ne=l.y+X,ee=x?Math.floor((u.x-A)/b):0,Z=x?Math.floor((u.x+u.w-A-.01)/b):0,ce=G?Math.floor((u.y-ne)/C):0,pe=G?Math.floor((u.y+u.h-ne-.01)/C):0;if(!((Z-ee+1)*(pe-ce+1)>400))try{for(let ae=ce;ae<=pe;ae++)for(let he=ee;he<=Z;he++)o.save(),o.translate(A+he*b,ne+ae*C),g?o.drawImage(g,0,0,b,C):Da(o,h,b,C),o.restore()}catch{o.restore()}}}function tn(o,e,l,u,i,d,f,v){const T=e.textContent??"";let y=T.replace(/\s+/g," ").trim();if(!y)return;v.selectNodeContents(e);const h=[...v.getClientRects()].filter(w=>w.width>.5);if(!h.some(f))return;const g=l.textTransform;g==="uppercase"?y=y.toLocaleUpperCase(d):g==="lowercase"?y=y.toLocaleLowerCase(d):g==="capitalize"&&(y=y.replace(/(^|\s)(\S)/g,(w,x,G)=>x+G.toUpperCase()));const b=l.direction==="rtl";o.font=`${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`,"letterSpacing"in o&&(o.letterSpacing=l.letterSpacing==="normal"?"0px":l.letterSpacing),o.direction=b?"rtl":"ltr",o.textAlign="left",o.fillStyle=l.color,o.textBaseline="alphabetic";const C=o.measureText("Hgİş"),I=C.fontBoundingBoxAscent,q=C.fontBoundingBoxDescent,X=o.measureText(" ").width,W=y.split(" ");let Y=0;h.forEach((w,x)=>{let G="";if(x===h.length-1)G=W.slice(Y).join(" ");else for(;Y<W.length;){const ee=G?`${G} ${W[Y]}`:W[Y];if(G&&o.measureText(ee).width>w.width+1)break;G=ee,Y++}if(!G||!f(w))return;const A=x===0&&!b&&/^\s/.test(T)&&w.width-o.measureText(G).width>X*.5?X:0,ne=w.top-i+(w.height-(I+q))/2+I;o.fillText(G,w.left-u+A,ne)})}let it;function on(o,e,l,u){const i=o.getTransform(),d=i.a,f=i.d,v=Math.max(0,Math.floor(e.x*d+i.e)),T=Math.max(0,Math.floor(e.y*f+i.f)),y=Math.min(o.canvas.width,Math.ceil((e.x+e.w)*d+i.e))-v,h=Math.min(o.canvas.height,Math.ceil((e.y+e.h)*f+i.f))-T;if(y<1||h<1)return;const g=Math.ceil(u*d*3);it??(it=document.createElement("canvas")),it.width=y+2*g,it.height=h+2*g;const b=it.getContext("2d");b&&(b.imageSmoothingEnabled=!1,b.drawImage(o.canvas,v,T,y,h,g,g,y,h),b.drawImage(it,g,g,1,h,0,g,g,h),b.drawImage(it,g+y-1,g,1,h,g+y,g,g,h),b.drawImage(it,0,g,y+2*g,1,0,0,y+2*g,g),b.drawImage(it,0,g+h-1,y+2*g,1,0,g+h,y+2*g,g),o.save(),o.beginPath(),o.roundRect(e.x,e.y,e.w,e.h,l),o.clip(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.clearRect(v,T,y,h),o.filter=`blur(${u*d}px)`,o.drawImage(it,v-g,T-g),o.restore())}function an(o,e){const l=o.maskImage||o.webkitMaskImage;if(!l||l==="none"||!l.includes("gradient(")||lt(l,",").length!==1)return null;const u=o.maskSize||"auto",i=o.maskPosition||"0% 0%";if(u!=="auto"&&u!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(i))return null;const f=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(l)?e.w:e.h,v=l.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(y,h,g,b)=>`${f*Number(h)/100+(g==="-"?-1:1)*Number(b)}px`);if(v.includes("calc("))return null;const T=Ia(v,o.color);return T&&T.kind!=="url"?T:null}const Ro=[];let Yt=0;function nn(o,e,l,u){const i=o.getTransform(),d=Math.max(0,Math.floor(e.x*i.a+i.e)),f=Math.max(0,Math.floor(e.y*i.d+i.f)),v=Math.min(o.canvas.width,Math.ceil((e.x+e.w)*i.a+i.e))-d,T=Math.min(o.canvas.height,Math.ceil((e.y+e.h)*i.d+i.f))-f;if(v<1||T<1)return;const y=Ro[Yt]??(Ro[Yt]=[document.createElement("canvas"),document.createElement("canvas")]),h=y.map(C=>(C.width=v,C.height=T,C.getContext("2d"))),[g,b]=h;if(!g||!b)return void u();g.drawImage(o.canvas,d,f,v,T,0,0,v,T),o.save(),o.beginPath(),o.rect(e.x,e.y,e.w,e.h),o.clip(),Yt++;try{u()}finally{Yt--,o.restore()}b.drawImage(o.canvas,d,f,v,T,0,0,v,T);try{for(const[C,I]of[[g,"destination-out"],[b,"destination-in"]])C.globalCompositeOperation=I,C.setTransform(i.a,0,0,i.d,i.e-d+e.x*i.a,i.f-f+e.y*i.d),Da(C,l,e.w,e.h),C.setTransform(1,0,0,1,0,0),C.globalCompositeOperation="source-over"}catch{return}o.save(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.filter="none",o.clearRect(d,f,v,T),o.drawImage(y[0],d,f),o.globalCompositeOperation="lighter",o.drawImage(y[1],d,f),o.restore()}function sn(o,e){const l=o.position!=="static",u=(l||e)&&o.zIndex!=="auto"&&parseInt(o.zIndex,10)||0;return u?[u<0?0:3,u]:[l||o.opacity!=="1"||o.transform!=="none"||o.filter!=="none"||o.isolation==="isolate"||(o.backdropFilter||"none")!=="none"?2:1,0]}function rn(o,e){if(!o||o==="none")return null;const l=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(o);if(l){const q=new Path2D;return q.addPath(new Path2D(l[1]),new DOMMatrix().translate(e.x,e.y)),q}const u=/^inset\((.*)\)$/s.exec(o);if(!u)return null;const[i,d=""]=u[1].split(/\s+round\s+/),f=(q,X)=>q.endsWith("%")?parseFloat(q)/100*X:parseFloat(q)||0,v=i.trim().split(/\s+/),T=f(v[0],e.h),y=f(v[1]??v[0],e.w),h=f(v[2]??v[0],e.h),g=f(v[3]??v[1]??v[0],e.w),b=Math.max(0,e.w-g-y),C=Math.max(0,e.h-T-h),I=new Path2D;return I.roundRect(e.x+g,e.y+T,b,C,Math.min(d?f(d.trim().split(/\s+/)[0],Math.min(b,C)):0,b/2,C/2)),I}const ln=["Top","Right","Bottom","Left"],It=(o,e)=>[2*o[0]-e[0],2*o[1]-e[1]],Ea=o=>o.width<=0||o.height<=0||o.width<=1&&o.height<=1;let qt;function cn(o){if((qt==null?void 0:qt.of)===o)return qt.is;let e;try{e=Intl.getCanonicalLocales(o)[0]}catch{}return qt={of:o,is:e},e}function hn(o,e,l){const{origin:u,region:i,pinnedIn:d,skip:f,onStale:v,cacheKey:T=document.documentElement.className,found:y}=l,h=u.left,g=u.top,b=[],C=w=>!i||w.right>i.left&&w.left<i.right&&w.bottom>i.top&&w.top<i.bottom,I=cn(document.documentElement.lang),q=document.createRange(),X=(w,x,G=!1,A=getComputedStyle(w),ne)=>{if(f!=null&&f(w))return;const ee=A.display;if(ee==="none"||A.visibility==="hidden")return;const Z=x*Number(A.opacity);if(Z<.01)return;const ce=G||w===e?"":A.position;if(ce==="fixed"||ce==="sticky"){b.push({element:w,opacity:x}),y==null||y.pinned.push(w);return}const pe=()=>{const Q=/flex|grid/.test(ee),K=[];if(A.contentVisibility==="hidden")return;const Te=w instanceof HTMLDetailsElement&&!w.open?w.querySelector(":scope > summary"):void 0;for(const se of w.childNodes){if(Te!==void 0&&se!==Te)continue;if(!(se instanceof Element)){K.push({node:se,childStyle:null,layer:1,z:0});continue}const J=getComputedStyle(se);let te;const Ae=J.position;if(Ae!=="fixed"&&Ae!=="sticky"&&J.display!=="contents"&&(te=se.getBoundingClientRect(),Ea(te)||!C(te)))continue;const[Fe,Ve]=sn(J,Q);K.push({node:se,childStyle:J,layer:Fe,z:Ve,rect:te})}K.sort((se,J)=>se.layer-J.layer||se.z-J.z);for(const{node:se,childStyle:J,rect:te}of K)J?X(se,Z,!1,J,te):se.nodeType===Node.TEXT_NODE&&(o.globalAlpha=Z,tn(o,se,A,h,g,I,C,q))};if(ee==="contents"){pe();return}const ae=ne??w.getBoundingClientRect();if(Ea(ae)||!C(ae))return;if(y){if(G)y.touched=!0;else if(!y.loose){const Q=w.style;y.loose=A.animationName!=="none"||A.backgroundImage!=="none"&&A.backgroundAttachment.includes("fixed")||!!Q&&!!(Q.transform||Q.translate||Q.rotate||Q.scale)}}const he={x:ae.left-h,y:ae.top-g,w:ae.width,h:ae.height},re=rn(A.clipPath,he);re&&(o.save(),o.clip(re));try{const Q=an(A,he);Q?nn(o,he,Q,()=>Y(w,A,ae,he,Z,pe,ee==="inline")):Y(w,A,ae,he,Z,pe,ee==="inline")}finally{re&&o.restore()}},W=(w,x,G)=>{const A=w.backgroundClip!=="text",ne=A?w.backgroundColor:"";if(A&&jt(ne)&&(o.beginPath(),o.roundRect(x.x,x.y,x.w,x.h,G()),o.fillStyle=ne,o.fill()),A&&w.backgroundImage!=="none"){const ee={...x};i&&(ee.x=Math.max(x.x,i.left-h),ee.y=Math.max(x.y,i.top-g),ee.w=Math.min(x.x+x.w,i.right-h)-ee.x,ee.h=Math.min(x.y+x.h,i.bottom-g)-ee.y);const Z=w.backgroundAttachment.includes("fixed")?{x:-h,y:-g,w:innerWidth,h:innerHeight}:x;o.save(),o.beginPath(),o.roundRect(x.x,x.y,x.w,x.h,G()),o.clip(),en(o,w,Z,ee,v),o.restore()}if(w.borderWidth!=="0px"){const ee=ln.map(K=>({width:parseFloat(w[`border${K}Width`])||0,line:w[`border${K}Style`],color:w[`border${K}Color`]})),[Z,ce,pe,ae]=ee.map(K=>K.width),he=ee.every(K=>K.width===Z&&K.line===ee[0].line&&K.color===ee[0].color),re=[[x.x,x.y],[x.x+x.w,x.y],[x.x+x.w,x.y+x.h],[x.x,x.y+x.h]],Q=[[x.x+ae,x.y+Z],[x.x+x.w-ce,x.y+Z],[x.x+x.w-ce,x.y+x.h-pe],[x.x+ae,x.y+x.h-pe]];ee.forEach(({width:K,line:Te,color:se},J)=>{if(!(!(K>0)||Te==="none"||!jt(se)||he&&J>0)){if(o.save(),o.beginPath(),he)o.roundRect(x.x+K/2,x.y+K/2,x.w-K,x.h-K,Ka(G(),K/2));else{const[te,Ae,Fe,Ve]=[re[J],re[(J+1)%4],Q[(J+1)%4],Q[J]];Na(G())&&(o.roundRect(x.x,x.y,x.w,x.h,G()),o.clip(),o.beginPath());for(const[Ke,Ze]of[It(te,Ve),It(Ae,Fe),It(Fe,Ae),It(Ve,te)])o.lineTo(Ke,Ze);o.clip(),o.beginPath();const Ge=[(te[0]+Ve[0])/2,(te[1]+Ve[1])/2],ct=[(Ae[0]+Fe[0])/2,(Ae[1]+Fe[1])/2];o.moveTo(...It(Ge,ct)),o.lineTo(...It(ct,Ge))}o.lineWidth=K,o.strokeStyle=se,o.setLineDash(Te==="dashed"?[4,3]:[]),o.stroke(),o.restore()}})}},Y=(w,x,G,A,ne,ee,Z)=>{let ce;const pe=()=>ce??(ce=wa(x,G.width,G.height)),ae=/blur\(([\d.]+)px\)/.exec(x.backdropFilter);ae&&on(o,A,pe(),Number(ae[1])),o.globalAlpha=ne;const he=Z?w.getClientRects():void 0;if(he&&he.length>1){const Q=(x.boxDecorationBreak||x.getPropertyValue("-webkit-box-decoration-break"))==="clone",K=x.direction==="rtl";let Te=0;for(const J of he)Te+=J.width;let se=0;for(const J of he){const te={x:J.left-h,y:J.top-g,w:J.width,h:J.height};o.save(),o.beginPath(),o.rect(te.x,te.y,te.w,te.h),o.clip(),Q||(te.x-=K?Te-se-J.width:se,te.w=Te),se+=J.width;let Ae;W(x,te,()=>Ae??(Ae=wa(x,te.w,te.h))),o.restore()}}else W(x,A,pe);if(w instanceof SVGSVGElement){Qa(o,w,x.color,A,v,T);return}if(w instanceof HTMLCanvasElement){w.width&&w.height&&Dt(w)&&o.drawImage(w,A.x,A.y,A.w,A.h);return}if(w instanceof HTMLImageElement){const Q=w.currentSrc||w.src;if(!Q)return;const K=w.complete&&w.naturalWidth&&Dt(w,Q)?w:Pa(Q);Ao(K,v)&&Dt(K,Q)&&va(o,K,K.naturalWidth,K.naturalHeight,A,pe(),x);return}if(w instanceof HTMLVideoElement){w.readyState>=2&&w.videoWidth&&Dt(w,w.currentSrc)&&va(o,w,w.videoWidth,w.videoHeight,A,pe(),x);return}const re=w!==e&&x.overflow!=="visible"&&w!==document.body&&w!==document.documentElement;re&&(o.save(),o.beginPath(),o.roundRect(A.x,A.y,A.w,A.h,pe()),o.clip()),ee(),re&&o.restore()};X(e,1);for(let w=0;w<b.length;w++){if(d){const x=b[w].element.getBoundingClientRect();if(!(x.right>d.left&&x.left<d.right&&x.bottom>d.top&&x.top<d.bottom))continue}X(b[w].element,b[w].opacity,!0)}o.globalAlpha=1}function un(o,e,l,u,i){hn(o,e,{...i,origin:l,region:{left:l.left-u,top:l.top-u,right:l.left+l.width+u,bottom:l.top+l.height+u}})}/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */function je(o,e,{omega:l,zeta:u},i){const d=o.x-e;if(u>.9995){const T=o.v+l*d,y=Math.exp(-l*i);o.x=e+(d+T*i)*y,o.v=(o.v-l*T*i)*y}else{const T=l*Math.sqrt(1-u*u),y=(o.v+u*l*d)/T,h=Math.exp(-u*l*i),g=Math.cos(T*i),b=Math.sin(T*i),C=(d*g+y*b)*h;o.x=e+C,o.v=h*T*(y*g-d*b)-u*l*C}const f=Math.max(1,Math.abs(e)),v=Math.abs(o.x-e)<5e-4*f&&Math.abs(o.v)<.005*f;return v&&(o.x=e,o.v=0),!v}const Vt={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},oe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Bo={...Vt,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},dn={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10};({...Vt});({...Bo});const at={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},co={press:{omega:16,zeta:.6},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Me={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},bt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function fn(o){return Math.min(Math.max(bt.reach*o,bt.reachMin),Math.max(bt.reachMin,bt.reachMax))}const ko=new WeakSet;function Ra(o,e,l=.55){return e>0?Math.sign(o)*e*(1-1/(Math.abs(o)*l/e+1)):0}const Ue=(o,e,l)=>o+(e-o)*l,V=(o,e=0,l=1)=>Math.max(e,Math.min(l,o)),ho=(o,e,l)=>{const u=V((l-o)/(e-o));return u*u*(3-2*u)},gn=120,ka=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],pn=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,mn=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,wn=`#version 300 es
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
`;function xn(){const o=document.createElement("canvas"),e=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;const l=(t,a)=>{const s=e.createShader(t);return s?(e.shaderSource(s,a),e.compileShader(s),s):null},u=l(e.VERTEX_SHADER,pn),i=l(e.FRAGMENT_SHADER,wn),d=e.createProgram();if(!u||!i||!d)return null;if(e.attachShader(d,u),e.attachShader(d,i),e.linkProgram(d),!e.getProgramParameter(d,e.LINK_STATUS)){for(const t of[u,i])e.getShaderParameter(t,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(t));return null}e.useProgram(d),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const f=e.getAttribLocation(d,"a");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0);const v=()=>{const t=document.createElement("canvas");return{canvas:t,ctx:t.getContext("2d")}},T=t=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},y=t=>{const a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),T(t),t&&e.generateMipmap(e.TEXTURE_2D),a},h=v(),g=(t,a,s,r)=>t.tex&&t.w===a&&t.h===s?(e.bindTexture(e.TEXTURE_2D,t.tex),!1):(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),T(r),e.texStorage2D(e.TEXTURE_2D,r?Math.floor(Math.log2(Math.max(a,s)))+1:1,e.RGBA8,a,s),t.w=a,t.h=s,!0),b=(t,a,s,r)=>{const p=a.width,c=a.height;if(g(t,p,c,s)&&(r=null),r&&h.ctx){const n=Math.min(p,Math.max(h.canvas.width,r.w)),M=Math.min(c,Math.max(h.canvas.height,r.h));(h.canvas.width!==n||h.canvas.height!==M)&&(h.canvas.width=n,h.canvas.height=M),r={x:Math.min(r.x,p-n),y:Math.min(r.y,c-M),w:n,h:M};const L=h.ctx;L.globalCompositeOperation="copy",L.imageSmoothingEnabled=!1,L.drawImage(a,r.x,r.y,r.w,r.h,0,0,r.w,r.h),e.texSubImage2D(e.TEXTURE_2D,0,r.x,c-r.y-r.h,e.RGBA,e.UNSIGNED_BYTE,h.canvas)}else r=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,a);return s&&e.generateMipmap(e.TEXTURE_2D),r??null},C=v(),I=v();if(!C.ctx||!I.ctx)return null;const q=12,X=new Map;let W=0;const Y=(t,a)=>{const s=v();return s.canvas.width=t,s.canvas.height=a,s},w=(t,a,s,r)=>{const p=`${t}x${a}|${s}x${r}`;let c=X.get(p);if(!c){if(X.size>=q){let n="",M=1/0;for(const[P,U]of X)U.used<M&&([n,M]=[P,U.used]);const L=X.get(n);for(const P of L?[L.back,L.front]:[])P&&(P.canvas.width=P.canvas.height=0);X.delete(n)}X.set(p,c={back:Y(t,a),front:null,used:0})}return s&&!c.front&&(c.front=Y(s,r)),c.used=++W,c},x={most:2},G=(t,a)=>{var p,c;const s=t.refraction;if(!s||(p=t.blob)!=null&&p.material||V(s.blurMix??1)<1)return 0;const r=Math.max(0,s.blur??0)*Math.min(1,Math.max(.05,((c=t.tune)==null?void 0:c.frostEdge)??1))*a;return r>0?V(Math.floor(Math.log2(r*.8)-.5),0,x.most):0},A=new Map,ne=v();if(!ne.ctx)return null;const ee=[],Z=new Map,ce=.5,pe=new Set,ae=.25,he=2,re=document.createElement("canvas"),Q=re.getContext("2d",{willReadFrequently:!0}),K=t=>{if(!Q)return null;const a=Math.max(1,Math.round(t.width*ae)),s=Math.max(1,Math.round(t.height*ae));return(re.width<a||re.height<s)&&(re.width=Math.max(re.width,a),re.height=Math.max(re.height,s)),Q.globalCompositeOperation="copy",Q.imageSmoothingQuality="high",Q.drawImage(t,0,0,t.width,t.height,0,0,a,s),Q.getImageData(0,0,a,s).data},Te=(t,a)=>{if(t.length!==a.length)return!0;for(let s=0;s<t.length;s++)if(Math.abs(t[s]-a[s])>he)return!0;return!1};let se;const J=()=>{if(se!==void 0)return se;se=null;const t=l(e.FRAGMENT_SHADER,mn),a=e.createProgram(),s=e.createFramebuffer();return!t||!a||!s||(e.attachShader(a,u),e.attachShader(a,t),e.bindAttribLocation(a,f,"a"),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))?null:(e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"uWas"),4),e.uniform1i(e.getUniformLocation(a,"uNext"),5),e.useProgram(d),se={program:a,at:e.getUniformLocation(a,"uMix"),fbo:s,sure:!1})},te=t=>{[t.pic,t.next]=[t.next,t.pic],t.since=0},Ae=(t,a,s,r)=>{const p=J();if(!p)return te(t);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,t.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,t.next.tex),e.activeTexture(e.TEXTURE2),g(t.pic,t.w,t.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,p.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.pic.tex,0),!p.sure&&(p.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),se=null,te(t);e.viewport(0,0,t.w,t.h),e.useProgram(p.program),e.uniform4f(p.at,t.dx,t.dy,a,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(d),e.viewport(0,0,s,r),e.generateMipmap(e.TEXTURE_2D)},Fe=400,Ve=2e3;let Ge=!1,ct=!1;const Ke={back:y(!0),front:y(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ke.front),e.activeTexture(e.TEXTURE0);const Ze=120,Et={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(d,"uBack"),0),e.uniform1i(e.getUniformLocation(d,"uFront"),1),e.uniform1i(e.getUniformLocation(d,"uAround"),2);const yt={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(d,"uFrostPic"),3);const Ne=e.getUniformLocation(d,"uFrostPass");let zt=0;const le={tex:null,fbo:null,w:0,h:0,broken:!1},Ot=(t,a)=>{if(le.broken)return!1;if(le.tex&&le.w>=t&&le.h>=a)return!0;const s=Math.max(le.w,t),r=Math.max(le.h,a);return le.tex&&e.deleteTexture(le.tex),le.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,le.tex),T(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,s,r),le.fbo??(le.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,le.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,le.tex,0),le.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),le.w=s,le.h=r,!le.broken},Mt=new Map,Rt=t=>(Mt.has(t)||Mt.set(t,e.getUniformLocation(d,t)),Mt.get(t)??null),$e=[],nt=[],ht=[],R=(t,a,s,r,p)=>{nt.push(t),ht.push(s===void 0?1:r===void 0?2:p===void 0?3:4),$e.push(a,s??0,r??0,p??0)},kt=new Map,ut=()=>{for(let t=0;t<nt.length;t++){const a=t*4,s=$e[a],r=$e[a+1],p=$e[a+2],c=$e[a+3];let n=kt.get(nt[t]);if(n&&n[0]===s&&n[1]===r&&n[2]===p&&n[3]===c)continue;n?[n[0],n[1],n[2],n[3]]=[s,r,p,c]:kt.set(nt[t],n=[s,r,p,c]);const M=Rt(nt[t]);ht[t]===1?e.uniform1f(M,s):ht[t]===2?e.uniform2f(M,s,r):ht[t]===3?e.uniform3f(M,s,r,p):e.uniform4f(M,s,r,p,c)}},Ut=new WeakMap,Xe=new Set,Xt=window.matchMedia("(prefers-reduced-motion: reduce)");let Bt=!1;const Ct=document.createElement("canvas");Ct.width=Ct.height=1;const dt=Ct.getContext("2d",{willReadFrequently:!0}),Kt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,E=new Map,z=t=>{if(!dt)return[1,1,1,1];const a=Kt.test(t)&&!/currentcolor/i.test(t),s=a?E.get(t):void 0;if(s)return[s[0],s[1],s[2],s[3]];const r=document.createElement("span");r.style.color=t,document.body.appendChild(r);const p=getComputedStyle(r).color;r.remove(),dt.clearRect(0,0,1,1),dt.fillStyle=p,dt.fillRect(0,0,1,1);const[c,n,M,L]=dt.getImageData(0,0,1,1).data;return a&&(E.size>400&&E.clear(),E.set(t,[c/255,n/255,M/255,L/255])),[c/255,n/255,M/255,L/255]},k={x:0,y:0,active:!1,moved:!1,mix:0},N={x:0,y:0,over:null,id:-1},O=new Map;let xe=!1;const $=t=>t.canvas.parentElement,Ce=t=>!!t.blob&&Math.abs(N.x-(t.sx-t.bodyX+t.blob.x))<=t.blob.hx&&Math.abs(N.y-(t.sy+t.blob.y))<=t.blob.hy,Re=(t,a)=>{if((Math.abs(N.x-a.sx)>a.hx||Math.abs(N.y-a.sy)>a.hy)&&!Ce(a))return!1;if(a.free)return!0;const s=$(t);return!!s&&N.over instanceof Node&&s.contains(N.over)&&!s.matches(':disabled, [data-disabled], [aria-disabled="true"]')},et=t=>{const a=$(t);for(const[s,r]of O){const p=$(s);if(s!==t&&!r.free&&s.visible&&a&&p&&p!==a&&a.contains(p)&&Re(s,r))return!1}return!0},He=(t,a,s)=>{const r=O.get(t);if(!r)return!1;const p=r.press||r.key,c=p?at.press:0;if(s){const n=r.glow.x!==c;return r.glow.x=c,r.glow.v=0,n}return je(r.glow,c,p?{omega:2*Math.PI/Math.max(at.rise,.01),zeta:V(1-at.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(at.fade,.01),zeta:1},a)},ft=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ze=new Map,tt=(t,a=!1)=>{if(a)return{...tt(t),...dn};if(t<=0)return Vt;if(t>=1)return Bo;const s={...Vt};for(const r of Object.keys(s))s[r]=Ue(Vt[r],Bo[r],t);return s},Ye=(t,a,s,r,p,c=!1,n=!1)=>{const M=$(t);if(!M)return null;let L=ze.get(t);L||ze.set(t,L={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const P=M.getBoundingClientRect();L.glow.x<.08&&(L.spread.x=L.spread.v=0),L.x=a===void 0?0:V(a-(P.left+P.width/2),-P.width/2,P.width/2),L.y=s===void 0?0:V(s-(P.top+P.height/2),-P.height/2,P.height/2),L.choice=!!r,L.halo=c,L.brief=n,L.height=(r??p??M).offsetHeight,L.small=r?0:1-ho(2,2.4,(p??M).offsetWidth/Math.max(L.height,1));const U=tt(L.small,L.brief);return L.level=Math.min(Math.max(L.glow.x,0)+(r?U.select:1),U.stack),L.hold=U.hold,me(),L},gt=(t,a,s)=>{const r=ze.get(t);if(!r)return!1;if(s){const P=r.glow.x!==0;return r.glow.x=r.glow.v=r.spread.x=r.spread.v=r.hold=0,P}const p=r.by!==-1||r.key||r.hold>0,c=r.hold>0;r.hold=Math.max(0,r.hold-a);const n=tt(r.small,r.brief),M=je(r.glow,p?r.level:0,{omega:p?n.riseSpeed:n.fadeSpeed,zeta:1},a),L=je(r.spread,p||r.glow.x>.004?1:0,{omega:n.spreadSpeed,zeta:1},a);return c||M||L&&r.glow.x>.004},ot=t=>{const a=ze.get(t);if(!a||a.glow.x<=.004)return;const s=tt(a.small,a.brief),r=Math.max(.5,t.grow??1),p=V(a.spread.x),c=a.choice?s.selectReach+s.selectSpread*p:s.reach+s.spread*p;return{x:a.x/r,y:a.y/r,r:a.height*c,amount:Math.max(0,a.glow.x)*s.amount,blob:1,halo:a.halo?{around:"body",amount:s.halo}:void 0}},ke=new Map,pt=t=>{let a=ke.get(t);return a||ke.set(t,a={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),a},Fo=(t,a)=>{const s=t.getBoundingClientRect();return{x:s.left+s.width/2-a.x.x,y:s.top+s.height/2-a.y.x}},No=(t,a)=>{a.by=null,t.held=!1},za=(t,a,s)=>{const r=ke.get(t);if(!r&&t.grow===void 0)return!1;const p=$(t);if(!p)return!1;const c=r??pt(t);c.by&&t.pull!==!0&&No(t,c);let n=1,M=1,L=!1;if(s)c.x.x=c.x.v=c.y.x=c.y.v=c.driftX=c.driftY=0;else if(c.by||c.x.x!==0||c.y.x!==0||c.x.v!==0||c.y.v!==0||c.driftX!==0||c.driftY!==0){const ve=Math.max(p.offsetWidth,1),fe=Math.max(p.offsetHeight,1),Pe=Math.max(ve,fe),we=Pe<=Me.smallUntil;let be=0,Se=0;const j=c.by;if(j){const Ee=Fo(p,c),At=we?j.nowX-j.x-(Ee.x-j.cx):j.nowX-V(j.nowX,Ee.x-ve/2,Ee.x+ve/2),Ft=we?j.nowY-j.y-(Ee.y-j.cy):j.nowY-V(j.nowY,Ee.y-fe/2,Ee.y+fe/2),$t=we?Me.smallReach+Me.smallReachPerPx*Pe:Math.min(Me.reachMax,Me.reach+Me.reachPerPx*Pe);be=Ra(At,$t,Me.resistance),Se=Ra(Ft,$t,Me.resistance),a>0&&(c.driftX+=((Ee.x-j.lastX)/a-c.driftX)*Math.min(1,a*Me.driftIn),c.driftY+=((Ee.y-j.lastY)/a-c.driftY)*Math.min(1,a*Me.driftIn)),j.lastX=Ee.x,j.lastY=Ee.y}else c.driftX=Math.abs(c.driftX)<1?0:c.driftX*Math.exp(-a*Me.driftOut),c.driftY=Math.abs(c.driftY)<1?0:c.driftY*Math.exp(-a*Me.driftOut);const wt=j?{omega:2*Math.PI/(Me.follow+Me.followPerPx*j.size),zeta:1}:{omega:2*Math.PI/Me.release,zeta:1-Me.releaseBounce},We=je(c.x,be,wt,a),xt=je(c.y,Se,wt,a),no=we?Me.smallStretchMax:Me.stretchMax,Ie=(Ee,At,Ft)=>Math.min(no,Me.stretch*Math.abs(Ee.x)/At+Me.stretchPerSpeed*Math.abs(Ee.v)+Me.stretchPerDrift*Math.abs(Ft)),st=Ie(c.x,ve,c.driftX),Gt=Ie(c.y,fe,c.driftY);n=(1+st)/Math.sqrt(1+Gt),M=(1+Gt)/Math.sqrt(1+st),L=!!j||We||xt||c.driftX!==0||c.driftY!==0}const P=Math.abs(c.x.x)>.01||Math.abs(c.y.x)>.01,U=`${c.x.x.toFixed(3)}px`,F=`${c.y.x.toFixed(3)}px`,S=P?c.own?`calc(${c.own[0]} + ${U}) calc(${c.own[1]??"0px"} + ${F})`:`${U} ${F}`:"",B=t.grow??1,D=Math.abs(n-1)<1e-4&&Math.abs(M-1)<1e-4,_=D?B===1?"":B.toFixed(4):`${(B*n).toFixed(5)} ${(B*M).toFixed(5)}`;(S!==c.moved||_!==c.scaled)&&(L=!0),S!==c.moved&&(p.style.translate=c.moved=S),_!==c.scaled&&(p.style.scale=c.scaled=_);const de=t.pulled??(t.pulled={x:0,y:0,sx:1,sy:1});return de.x=P?c.x.x:0,de.y=P?c.y.x:0,de.sx=D?1:n,de.sy=D?1:M,L},Po=t=>{const a=k.x-t.screenX,s=k.y-t.screenY,r=Math.hypot(a,s),p=t.cursorLight?k.mix:0;return{aim:p>0&&r>.5?Math.round(Math.atan2(s,a)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:p}},Io=(t,a)=>{const s=a.pointerLight!==!1?V(t.glow.x):0;if(s<=0)return null;const r=.2126*a.surface[0]+.7152*a.surface[1]+.0722*a.surface[2],p=t.onBlob&&t.blob?Math.max(t.blob.hx,t.blob.hy):Math.max(a.hx,a.hy),c=V(at.size*2*p,at.sizeMin,Math.max(at.sizeMin,at.sizeMax));return[t.x,t.y,c,s*V(Ue(at.strengthDark,at.strength,ho(.25,.6,r)))]},Jt=4,Do=Array.from({length:Jt},(t,a)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(s=>`${s}[${a}]`)),Oa=Array.from({length:Jt},(t,a)=>`uNearPair[${a}]`),Lt=Do[0].length*4+2,po=t=>{var a;return t.refraction?t.strength*Math.max(0,((a=t.tune)==null?void 0:a.mirror)??1)*V((1-t.refraction.frost)/.4):0},Ua=t=>{const a=t.reflection?V(t.reflection.height*oe.reach,oe.reachMin,Math.max(oe.reachMin,oe.reachMax)):0;return{deep:Math.max(.01,oe.depth)*Math.max(1,Math.min(t.hx,t.hy,a||1/0)),reach:po(t)>0&&t.reflection?a:0,soft:Math.max(0,oe.soft)*a}},mt=new Map;let mo=new Set,Qt=!1;const Xa=(t,a)=>{const s=$(t);if(!s||!a||a.width<2||a.height<2)return null;const r=a.scale&&a.scale>0?a.scale:1,p=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)),c=a.refraction?(a.band??0)*a.unit:0;return{v:t,m:a,host:s,g:r,sx:a.screenX,sy:a.screenY,x:a.screenX+a.bodyX*r,y:a.screenY,hx:Math.max(a.hx,.5*a.unit)*r,hy:Math.max(a.hy,.5*a.unit)*r,r:p*r,fr:Math.min(Math.max(p,c),Math.max(0,Math.min(a.hx,a.hy)-.5))*r,rest:gn*a.unit*r,du:a.unit*r}},zo=t=>Number.parseInt(getComputedStyle(t).zIndex)||0,_a=(t,a,s,r,p)=>{const c=1/t.du,n=a.m,M=n.refraction,L=n.border?Math.max(0,n.borderWidth??1):0,P=n.border??n.color;p.push((a.x-t.sx)*c,(a.y-t.sy)*c,a.hx*c,a.hy*c),p.push(a.r*c,a.fr*c,Math.max(s*c,.001),Math.max(n.bevel,2)*a.du*c),p.push(n.color[0],n.color[1],n.color[2],M?V(M.frost):0),p.push(P[0],P[1],P[2],L>0?V(n.borderAlpha??1):0),p.push(((M==null?void 0:M.refract)??0)*a.du*c,M?1:0,L*a.g*c,Po(n).aim),p.push(n.shadow*n.strength,n.shadowSoftness*a.du*c,n.shadowOffset*a.du*c,a.du*c);const U=Ua(n),F=po(t.m);p.push(U.deep*a.g*c,U.reach*a.g*c,U.soft*a.g*c,F>0?po(n)/F:0);const S=n.glow??ot(a.v);S?p.push((a.sx+S.x*a.g-t.sx)*c,(a.sy+S.y*a.g-t.sy)*c,S.r*a.g*c,Math.max(0,S.amount)):p.push(0,0,1,0);const B=O.get(a.v),D=B?Io(B,n):null;D?p.push((a.sx+D[0]*a.g-t.sx)*c,(a.sy+D[1]*a.g-t.sy)*c,D[2]*a.g*c,D[3]):p.push(0,0,1,0);const[_,de]=[zo(t.host),zo(a.host)];p.push((_!==de?de>_:t.host.compareDocumentPosition(a.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,r)},Wa=t=>{const a=[],s=new Set;for(const n of Xe){if(n.button!==!0||!n.visible)continue;s.add(n);let M=t.get(n);M===void 0&&t.set(n,M=n.lens(!1));const L=Xa(n,M);L&&a.push(L)}mo=s;const r=new Set,p=new Set,c=new Set;for(const n of a){const M=[];for(const S of a){if(S===n||n.host.contains(S.host)||S.host.contains(n.host))continue;const B=fn(Math.min(n.rest,S.rest));if(B<=0)continue;const D=Math.max(Math.abs(S.x-n.x)-n.hx-S.hx,Math.abs(S.y-n.y)-n.hy-S.hy),_=B*(1-ho(.5,1,D/B));_>.05&&M.push({b:S,gap:D,k:_,join:(1-ho(B/4,B/2,D))*V(bt.light)})}M.sort((S,B)=>S.gap-B.gap);const L=[],P=[];for(const{b:S,k:B,join:D}of M.slice(0,Jt))_a(n,S,B,D,L),P.push(S.host);const U=mt.get(n.v);(((U==null?void 0:U.length)??0)!==L.length||L.some((S,B)=>S!==U[B]))&&r.add(n.v),L.length?(mt.set(n.v,L),c.add(n.v)):mt.delete(n.v);const F=n.v.near??[];(F.length!==P.length||P.some(S=>!F.includes(S)))&&(n.v.near=P.length?P:void 0,p.add(n.v))}for(const n of[...mt.keys()])c.has(n)||(mt.delete(n),r.add(n));return{changed:r,regrouped:p}},wo={grain:32,most:.85},Ga=(t,a,s,r,p,c)=>{var Pe,we;const n=a.refraction;if(!(n!=null&&n.part)||c||(n.blur??0)>0||(n.radial??0)>0||n.bezel&&n.bezel.depth>0||n.magnify<=-1||a.blob||a.droplet&&a.droplet.r>0||(Pe=a.droplets)!=null&&Pe.length||t.button===!0&&bt.on&&((we=mt.get(t))!=null&&we.length))return null;const M=a.unit,L=n.magnify>=0?1:1/(1+n.magnify),P=Math.max(a.hx,M/2)+2,U=Math.max(a.hy,M/2)+2,F=Math.abs(n.refract)*(1+.35*Math.abs(n.dispersion))*M,S=Math.max(n.blurCenter,n.blurEdge)+Math.log2(Math.max(M*s/2.27,.001)),B=2**(Math.ceil(Math.max(S,0))+2)+4,D=(be,Se,j)=>{const wt=Math.max(0,Math.floor(V(be*s,0,j)-B)),We=Math.min(j,Math.ceil(V(Se*s,0,j)+B)),xt=Math.min(j,Math.ceil((We-wt)/wo.grain)*wo.grain);return[Math.max(0,Math.min(wt,j-xt)),xt]},[_,de]=D(a.cx+Math.min(0,L*(a.bodyX-P))-F,a.cx+Math.max(0,L*(a.bodyX+P))+F,r),[ve,fe]=D(a.cy-L*U-F,a.cy+L*U+F,p);return de*fe<wo.most*r*p?{x:_,y:ve,w:de,h:fe}:null},$a=(t,a)=>!t||!!a&&t.x<=a.x&&t.y<=a.y&&t.x+t.w>=a.x+a.w&&t.y+t.h>=a.y+a.h,_t={pad:3,most:.85},Ha=(t,a,s,r,p,c)=>{var Pe;if(p||c||t.blob||t.droplet&&t.droplet.r>0||(Pe=t.droplets)!=null&&Pe.length)return null;const n=t.unit,M=Math.max(t.hx/n,.5),L=Math.max(t.hy/n,.5);let P=M,U=L,F=L;if(t.shadow*t.strength>0){const we=t.shadowSoftness,be=t.shadowOffset;if(!(we>0)||!Number.isFinite(be))return null;P=M+1.5*we,U=L+Math.max(0,we-be,1.5*we-1.6*be),F=L+Math.max(0,we+be,1.5*we+1.6*be)}const S=n*a,B=(t.cx+t.bodyX)/n,D=t.cy/n,_=Math.max(0,Math.floor((B-P)*S)-_t.pad),de=Math.min(s,Math.ceil((B+P)*S)+_t.pad),ve=Math.max(0,Math.floor((D-U)*S)-_t.pad),fe=Math.min(r,Math.ceil((D+F)*S)+_t.pad);return de>_&&fe>ve&&(de-_)*(fe-ve)<_t.most*s*r?{x:_,y:ve,w:de-_,h:fe-ve}:null},xo=(t,a,s,r,p=!1,c=!1)=>{var ta,oa,aa,na,sa,ra,ia,la,ca,ha,ua,da,fa,ga;const n=r!==void 0?r:t.lens(a);let M=Ut.get(t);if(M||Ut.set(t,M={sent:[],box:""}),!n||n.width<2||n.height<2){t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height),M.sent.length=0;return}const L=`${n.left}|${n.top}|${n.width}|${n.height}`;if(L!==M.box){M.box=L;const m=t.canvas.style;m.left=`${n.left}px`,m.top=`${n.top}px`,m.width=`${n.width}px`,m.height=`${n.height}px`}const P=Math.min(window.devicePixelRatio||1,2),U=Math.max(2,Math.round(n.width*P)),F=Math.max(2,Math.round(n.height*P));(t.canvas.width!==U||t.canvas.height!==F)&&(t.canvas.width=U,t.canvas.height=F,M.sent.length=0);const S=n.unit,B=n.refraction;let D=!0,_,de;const ve=!!B&&B.paint.length>1,fe=G(n,P),Pe=B!=null&&B.part?Ga(t,n,P,U,F,fe):null;if(B){_=A.get(t),_||A.set(t,_={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});const m=performance.now(),Le=_.w===U&&_.h===F&&_.skip===fe,Be=$a(_.held,Pe);k.active&&Math.abs(k.x-n.screenX)<=n.width/2+Et.reach&&Math.abs(k.y-n.screenY)<=n.height/2+Et.reach&&(_.near=m);const Oe=c&&m-_.near>Et.after;if(D=!s&&Le&&Be&&(p||Oe||m-_.at<Ze),!D){const Je=fe?Math.max(2,Math.ceil(U/2**fe)):U,Qe=fe?Math.max(2,Math.ceil(F/2**fe)):F,ye=w(Je,Qe,ve?U:0,ve?F:0);ye.back.ctx.setTransform(1,0,0,1,0,0),ye.back.ctx.clearRect(0,0,Je,Qe),fe?ye.back.ctx.setTransform(Je/n.width,0,0,Qe/n.height,0,0):ye.back.ctx.setTransform(P,0,0,P,0,0),ve&&ye.front&&(ye.front.ctx.setTransform(1,0,0,1,0,0),ye.front.ctx.clearRect(0,0,U,F),ye.front.ctx.setTransform(P,0,0,P,0,0)),D=B.paint(ye.back.ctx,(ye.front??I).ctx)===!1&&Le&&Be,D||(de=ye,_.w=U,_.h=F,_.skip=fe,_.at=m)}}$e.length=nt.length=ht.length=0;const we=B?V((1-B.frost)/.4):0,be=n.strength*Math.max(0,((ta=n.tune)==null?void 0:ta.mirror)??1)*we,Se=be>.001?n.reflection:void 0;if(a&&n.reflection&&!Se){const m=Z.get(t);m&&(m.due=!0)}let j,wt=!1,We,xt=-1;if(Se){let m=Z.get(t);m||(J(),Z.set(t,m={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),We=m;const Le=m,Be=V(Se.height*oe.reach,oe.reachMin,Math.max(oe.reachMin,oe.reachMax)),Oe=Math.max(2,Math.ceil((n.width+2*Be)*ce)),Je=Math.max(2,Math.ceil((n.height+2*Be)*ce)),Qe=performance.now();if((a||Se.live&&s||m.w!==Oe||m.h!==Je||m.reach!==Be)&&(m.due=!0),!(m.due&&m.w&&t.around==="moving"&&!Se.live)){if(m.due&&m.w&&Ge&&!Se.live&&Qe-m.at<Ve)m.busy=!0;else if(m.due&&m.w&&Qe-m.at<Fe)m.timer||(m.timer=window.setTimeout(()=>{Le.timer=0,Z.get(t)===Le&&(t.repaint=!0,me())},Fe-(Qe-m.at)));else if(m.due){m.due=!1,(ne.canvas.width!==Oe||ne.canvas.height!==Je)&&(ne.canvas.width=Oe,ne.canvas.height=Je);const ye=ne.ctx;ye.setTransform(1,0,0,1,0,0),ye.clearRect(0,0,Oe,Je),ye.setTransform(ce,0,0,ce,Be*ce,Be*ce),Se.paint(ye,Be),j=m,m.since&&Qe-m.since>=m.over&&te(m);const pa=Math.max(0,Se.live?Math.min(oe.fade,Fe):oe.fade),ma=m.pic.tex!==null&&m.w===Oe&&m.h===Je&&m.reach===Be,So=pa>0?K(ne.canvas):null;ma&&So&&m.glance&&Te(So,m.glance)&&J()?(wt=!0,m.since=Qe,m.over=pa,m.even=!!Se.live,m.dx=(n.left-m.left)*ce/Oe,m.dy=-(n.top-m.top)*ce/Je):ma||(m.since=0),m.glance=So,m.w=Oe,m.h=Je,m.at=Qe,m.left=n.left,m.top=n.top,m.reach=Be,ee.push(m),D=!1}}if(m.since){D=!1;const ye=(Qe-m.since)/m.over;xt=ye>=1?1:m.even?ye:.5-.5*Math.cos(Math.PI*ye),ye<1&&pe.add(t)}R("uAroundBox",(m.left-n.left-m.reach)/S,(m.top-n.top-m.reach)/S,m.w/ce/S,m.h/ce/S),R("uAroundScale",ce*S),R("uReach",Be/S)}else R("uAroundBox",0,0,1,1),R("uAroundScale",1),R("uReach",0);R("uTextured",B?1:0),R("uRefract",(B==null?void 0:B.refract)??0),R("uMag",(B==null?void 0:B.magnify)??0),R("uDisp",(B==null?void 0:B.dispersion)??0),R("uBlurCenter",(B==null?void 0:B.blurCenter)??0),R("uBlurEdge",(B==null?void 0:B.blurEdge)??0),R("uBlurShift",Math.log2(Math.max(S*P/2.27,.001))),R("uFrost",(B==null?void 0:B.frost)??0),R("uBackSkip",fe),R("uFrostBlur",Math.max(0,(B==null?void 0:B.blur)??0)/S),R("uFrostMix",V((B==null?void 0:B.blurMix)??1));const no=Math.max(0,(B==null?void 0:B.radial)??0);R("uRadial",no*window.innerWidth/S,no*window.innerHeight/S);const Ie=B!=null&&B.bezel&&B.bezel.depth>0?B.bezel:void 0;R("uBezel",Ie?Ie.depth/S:0,Ie?Ie.bend/S:0,Ie?V(Ie.zoom??1,.25,8):1,Ie?Math.max(0,Ie.split??0):0),R("uBezelShine",Ie?V(Ie.shine??0):0),R("uCssPx",1/S),R("uSize",U,F),R("uRoom",Math.max(0,((oa=n.room)==null?void 0:oa.x)??0)*P,Math.max(0,((aa=n.room)==null?void 0:aa.top)??0)*P),R("uUnit",S*P),R("uDevicePx",1/(S*P)),R("uCenter",n.cx/S,n.cy/S),R("uHalf",Math.max(n.hx/S,.5),Math.max(n.hy/S,.5));const st=Math.max(0,Math.min(n.radius,n.hx-.5,n.hy-.5)/S);R("uRadius",st);const Gt=B?Ie?Ie.depth/S:n.band??0:0;R("uBand",Gt);const Ee=m=>Math.min(Math.max(m,Gt),Math.max(0,(Math.min(n.hx,n.hy)-.5)/S));R("uFieldRadius",Ee(st));const[At,Ft,$t,jo]=n.corners?n.corners.map(m=>Math.max(0,Math.min(m,n.hx-.5,n.hy-.5)/S)):[st,st,st,st];R("uCorners",At,Ft,$t,jo),R("uFieldCorners",Ee(At),Ee(Ft),Ee($t),Ee(jo)),R("uBodyX",n.bodyX/S),R("uDrop",(((na=n.droplet)==null?void 0:na.x)??0)/S,(((sa=n.droplet)==null?void 0:sa.r)??0)/S,(((ra=n.droplet)==null?void 0:ra.k)??0)/S);const Nt=n.droplets,Vo=Nt?Math.min(ka.length,Nt.length):0;R("uDropCount",Vo);for(let m=0;m<Vo;m++)R(ka[m],Nt[m].x/S,Nt[m].y/S,Nt[m].r/S,Nt[m].k/S);const H=n.blob;R("uBlob",((H==null?void 0:H.x)??0)/S,((H==null?void 0:H.y)??0)/S,((H==null?void 0:H.hx)??0)/S,((H==null?void 0:H.hy)??0)/S),R("uBlobShape",((H==null?void 0:H.r)??0)/S,((H==null?void 0:H.k)??0)/S),R("uBlobNeck",(((ia=H==null?void 0:H.neck)==null?void 0:ia.x)??0)/S,(((la=H==null?void 0:H.neck)==null?void 0:la.w)??0)/S),R("uBlobFade",((ca=H==null?void 0:H.fade)==null?void 0:ca.amount)??0,((ha=H==null?void 0:H.fade)==null?void 0:ha.reach)??.5);const ie=H==null?void 0:H.material;R("uBlobMat",V((ie==null?void 0:ie.frost)??0),Math.max(0,(ie==null?void 0:ie.blur)??0)/S,Math.max(.05,(ie==null?void 0:ie.bendCurve)??1.6),.35*Math.max(.05,(ie==null?void 0:ie.bendDepth)??1)),R("uBlobLine",Math.max(0,(ie==null?void 0:ie.borderWidth)??0)/S,V((ie==null?void 0:ie.borderAlpha)??0),ie?1:0,V((ie==null?void 0:ie.borderShade)??1));const bo=(ie==null?void 0:ie.color)??n.color;R("uBlobLook",bo[0],bo[1],bo[2],Math.max(0,(ie==null?void 0:ie.saturation)??((ua=n.tune)==null?void 0:ua.saturation)??1)),R("uBevel",Math.max(n.bevel,2));const qe=n.tune??{};R("uRim",.55*n.strength*(qe.rim??1)),R("uCaustic",.08*n.strength*(qe.caustic??1)),R("uInner",.1*n.strength*(qe.inner??1)),R("uTopRefl",.3*n.strength*(qe.reflection??1)),R("uTopBase",.02*n.strength*(qe.reflection??1)),R("uRimWidth",Math.max(.05,qe.rimWidth??1)),R("uFresnel",.02*(qe.fresnel??1));const Ko=n.reflection?V(n.reflection.height*oe.reach,oe.reachMin,Math.max(oe.reachMin,oe.reachMax)):0,qa=Math.max(.01,oe.depth)*Math.max(1,Math.min(n.hx,n.hy,Ko||1/0))/S;R("uMirror",V(oe.line)*be,oe.band*be,qa,V(oe.dim)),R("uSoft",Math.max(0,oe.soft)*Ko/S);const yo=Math.max(oe.near+oe.mid+oe.far,.001);R("uSeen",oe.near/yo,oe.mid/yo,oe.far/yo,Math.max(0,oe.gain)),R("uBounce",Math.max(0,oe.bounce),V(oe.tint)*we),R("uFall",Math.max(.05,oe.fall)),R("uUnder",Math.max(0,oe.under),Math.max(oe.under+.001,oe.underFull)),R("uBendCurve",Math.max(.05,qe.bendCurve??1.6)),R("uEdgeBand",.35*Math.max(.05,qe.bendDepth??1)),R("uSaturation",Math.max(0,qe.saturation??1)),R("uFrostEdge",Math.max(.05,qe.frostEdge??1)),R("uShadow",n.shadow*n.strength),R("uShadowSoft",n.shadowSoftness),R("uShadowOffset",n.shadowOffset),R("uShadowFlush",n.shadowFlush?1:0),R("uSurface",...n.surface),R("uColor",...n.color),R("uEdgeClear",n.edgeClear),R("uBorder",...n.border??n.color);const Mo=n.outline&&n.outline.alpha>0?Math.max(0,n.outline.width):0;R("uBorderWidth",n.border?(Math.max(0,n.borderWidth??1)+Mo)/S:0),R("uOutline",...((da=n.outline)==null?void 0:da.color)??n.color,Mo?V(n.outline.alpha):0),R("uOutlineWidth",Mo/S),R("uBorderAlpha",V(n.borderAlpha??1));const{aim:Jo,mix:ja}=Po(n);R("uLightDir",Math.cos(Jo),Math.sin(Jo)),R("uLightMix",ja);const ue=n.glow??ot(t);R("uGlow",((ue==null?void 0:ue.x)??0)/S,((ue==null?void 0:ue.y)??0)/S,((ue==null?void 0:ue.r)??0)/S,Math.max(0,(ue==null?void 0:ue.amount)??0)),R("uGlowHalo",ue!=null&&ue.halo?ue.halo.around==="blob"&&H?2:1:0,V(((fa=ue==null?void 0:ue.halo)==null?void 0:fa.amount)??0)),R("uGlowBlob",V((ue==null?void 0:ue.blob)??1));let ge=O.get(t);const St=n.lightOf&&n.lightOf!==t?O.get(n.lightOf):void 0;if(St)ge={...St,x:St.x+St.sx-St.bodyX-n.screenX,y:St.y+St.sy-n.screenY};else if(n.pointerLight!==!1){if(!ge){const Le=$(t);ge={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Le&&getComputedStyle(Le).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},O.set(t,ge)}ge.sx=n.screenX+n.bodyX,ge.sy=n.screenY,ge.hx=n.hx,ge.hy=n.hy,ge.bodyX=n.bodyX,ge.blob=H?{x:H.x,y:H.y,hx:H.hx,hy:H.hy}:null;const m=ge.press||N.id!==-1&&Re(t,ge)&&et(t);m!==ge.press&&(xe=!0,m&&(ge.x=N.x-n.screenX,ge.y=N.y-n.screenY,ge.onBlob=Ce(ge)&&(Math.abs(N.x-ge.sx)>ge.hx||Math.abs(N.y-ge.sy)>ge.hy))),ge.press=m}const Ht=ge?Io(ge,n):null;Ht?R("uLight",Ht[0]/S,Ht[1]/S,Ht[2]/S,Ht[3]):R("uLight",0,0,1,0);const vt=t.button===!0&&bt.on?mt.get(t):void 0,so=vt?Math.min(Jt,vt.length/Lt):0;R("uNearCount",so),so&&R("uNearFade",Math.max(.01,bt.lightFade));for(let m=0;m<so;m++){const Le=Do[m];for(let Be=0;Be<Le.length;Be++){const Oe=m*Lt+Be*4;R(Le[Be],vt[Oe],vt[Oe+1],vt[Oe+2],vt[Oe+3])}R(Oa[m],vt[m*Lt+Lt-2],vt[m*Lt+Lt-1])}if(D&&M.sent.length===$e.length&&$e.every((m,Le)=>m===M.sent[Le]))return;M.sent=$e.slice(),(o.width<U||o.height<F)&&(o.width=Math.max(o.width,U),o.height=Math.max(o.height,F)),e.viewport(0,0,U,F),e.activeTexture(e.TEXTURE0),_&&de?_.held=b(_.back,de.back.canvas,!0,Pe):e.bindTexture(e.TEXTURE_2D,(_==null?void 0:_.back.tex)??Ke.back),e.activeTexture(e.TEXTURE1),_&&(de!=null&&de.front)&&ve?b(_.front,de.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ve&&(_==null?void 0:_.front.tex)||Ke.front),j&&wt?([j.pic,j.was]=[j.was,j.pic],e.activeTexture(e.TEXTURE5),b(j.next,ne.canvas,!0)):j&&(e.activeTexture(j.since?e.TEXTURE5:e.TEXTURE2),b(j.since?j.next:j.pic,ne.canvas,!0)),We!=null&&We.since&&(xt>=1?te(We):Ae(We,xt,U,F)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,(We==null?void 0:We.pic.tex)||Ke.back),ut();const Qo=B&&!(H!=null&&H.material)?Math.max(0,B.blur??0)*Math.min(1,Math.max(.05,qe.frostEdge??1))*P:0,rt=Qo>=yt.sigma&&4*n.hx*n.hy*P*P>=yt.area?Math.min(yt.most,Math.floor(Qo/yt.texel)):0,Zo=rt>=2?Math.ceil(U/rt)+1:0,ea=rt>=2?Math.ceil(F/rt)+1:0;if(rt>=2&&Ot(Zo,ea)){const m=1/(rt*le.w),Le=1/(rt*le.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ke.front),e.bindFramebuffer(e.FRAMEBUFFER,le.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Zo,ea),e.uniform4f(Ne,1,rt,m,Le),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,U,F),e.bindTexture(e.TEXTURE_2D,le.tex),e.uniform4f(Ne,2,rt,m,Le),zt=2}else zt&&(e.uniform4f(Ne,0,1,0,0),zt=0);const De=Ha(n,P,U,F,so,!!(ue!=null&&ue.halo));De&&(e.enable(e.SCISSOR_TEST),e.scissor(De.x,F-De.y-De.h,De.w,De.h)),e.drawArrays(e.TRIANGLES,0,3),t.ctx.clearRect(0,0,U,F),De?(e.disable(e.SCISSOR_TEST),t.ctx.drawImage(o,De.x,o.height-F+De.y,De.w,De.h,De.x,De.y,De.w,De.h)):t.ctx.drawImage(o,0,o.height-F,U,F,0,0,U,F),(ga=t.drawn)==null||ga.call(t)},Wt=new Set,Oo=t=>{let a=!1;for(const s of[...Wt])s(t)?a=!0:Wt.delete(s);return a};let Zt=!1,eo=0;const Uo=t=>{const a=eo?Math.min((t-eo)/1e3,.03333333333333333):.016666666666666666;eo=t,Zt=Oo(a),Zt?requestAnimationFrame(Uo):eo=0},Xo=()=>{Zt||!Wt.size||(Zt=!0,requestAnimationFrame(Uo))};let to=0,oo=0;const Ya=t=>{if(to=0,Bt)return;const a=oo?Math.min((t-oo)/1e3,1/30):1/60;oo=t;const s=Xt.matches,r=k.active&&!s?1:0,p=k.mix;k.mix+=(r-k.mix)*Math.min(1,a*6),Math.abs(k.mix-r)<.002&&(k.mix=r);const c=k.moved||k.mix!==p;k.moved=!1;let n=k.mix!==r;Ge=ct||n,Oo(a)&&(n=Ge=!0);const M=[];let L=!1,P=!1,U=Qt;Qt=!1;for(const F of Xe){const S=F.step(a,s),B=za(F,a,s),D=S||B,_=He(F,a,s),de=gt(F,a,s),ve=_||de;(D||ve)&&(n=Ge=!0);const fe=F.button===!0;fe&&F.visible!==mo.has(F)&&(U=!0);let Pe=pe.delete(F);if(!F.visible)continue;const we=F.repaint===!0;if(F.around==="changed"){const be=Z.get(F);be&&L?P=!0:(F.around=void 0,be&&(L=Pe=be.due=!0))}if(D||ve||F.dirty||we||c||Pe){const be=!(D||ve||F.dirty||we||c),Se=F.dirty;F.dirty=!1,F.repaint=!1;const j=!(D||ve||Se||we);fe?M.push({v:F,refresh:Se,repaint:D||Se||we,kept:be,lightOnly:j}):xo(F,Se,D||Se||we,void 0,be,j)}}if(M.length||U){const F=new Map;for(const D of M)F.set(D.v,D.v.lens(D.refresh));const{changed:S,regrouped:B}=Wa(F);for(const D of M)xo(D.v,D.refresh,D.repaint||B.has(D.v),F.get(D.v),D.kept,D.lightOnly&&!S.has(D.v)&&!B.has(D.v));for(const D of S)D.visible&&!M.some(_=>_.v===D)&&xo(D,!1,B.has(D),F.get(D))}if(xe&&(n=!0),xe=!1,n)for(const F of ee)F.busy=!0;if(ee.length=0,ct=n,n)me();else{to||(oo=0);let F=!1;for(const[S,B]of Z)B.busy&&(B.busy=!1,B.due=!0,B.at=0,S.repaint=!0,F=!0);F&&me()}(pe.size||P)&&me()},me=()=>{!to&&!Bt&&(to=requestAnimationFrame(Ya))},ao=()=>{for(const t of Xe)t.dirty=!0;me()},_o=120,_e={at:0,timer:0,boxes:new Set,beside:new Set},Wo=()=>{const t=_o-(performance.now()-_e.at);if(t>1){_e.timer=window.setTimeout(Wo,t);return}_e.timer=0,_e.boxes.clear();let a=!1;for(const s of _e.beside)Xe.has(s)&&(s.around="changed",a=!0);_e.beside.clear(),a&&me()};window.addEventListener("scroll",t=>{const a=t.target instanceof Element?t.target:null;if(!(!a||!Z.size)){if(!_e.boxes.has(a)){_e.boxes.add(a);let s;for(const[r,p]of Z){if(!r.visible||!p.w||_e.beside.has(r)||a.contains(r.canvas))continue;s??(s=a.getBoundingClientRect());const c=r.canvas.getBoundingClientRect();s.right>c.left-p.reach&&s.left<c.right+p.reach&&s.bottom>c.top-p.reach&&s.top<c.bottom+p.reach&&(_e.beside.add(r),r.around="moving")}}_e.at=t.timeStamp,_e.timer||(_e.timer=window.setTimeout(Wo,_o))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(k.x=t.clientX,k.y=t.clientY,k.active=!0,k.moved=!0,me())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{k.active=!1,k.moved=!0,me()}),window.addEventListener("pointerdown",t=>{var c;if(t.button!==0||Xt.matches||!(t.target instanceof Node)||ko.has(t))return;let a=null,s=null;for(const n of Xe){const M=$(n);if(!(n.pull!==!0||!M||!M.contains(t.target)||M.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if((c=ke.get(n))!=null&&c.by)return;(!s||s.contains(M))&&(a=n,s=M)}}if(!a||!s)return;const r=pt(a);if(!r.moved){const n=getComputedStyle(s).translate;r.own=!n||n==="none"?null:n.split(" ")}const p=Fo(s,r);r.by={id:t.pointerId,x:t.clientX,y:t.clientY,nowX:t.clientX,nowY:t.clientY,cx:p.x,cy:p.y,lastX:p.x,lastY:p.y,size:Math.max(s.offsetWidth,s.offsetHeight)},r.driftX=r.driftY=0,a.held=!0,me()},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{var a;for(const s of ke.values())((a=s.by)==null?void 0:a.id)===t.pointerId&&(s.by.nowX=t.clientX,s.by.nowY=t.clientY,me())},{passive:!0,capture:!0});const Go=t=>{var a;for(const[s,r]of ke)((a=r.by)==null?void 0:a.id)===t.pointerId&&(No(s,r),me())};window.addEventListener("pointerup",Go,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Go,{passive:!0,capture:!0});const vo=()=>{k.moved=!0,me()};window.addEventListener("pointermove",t=>{t.pointerId===N.id&&(N.x=t.clientX,N.y=t.clientY,N.over=t.target,vo())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{t.button!==0||ko.has(t)||(N.x=t.clientX,N.y=t.clientY,N.over=t.target,N.id=t.pointerId,vo())},{passive:!0,capture:!0});const $o=t=>{if(t.pointerId===N.id){N.id=-1;for(const a of O.values())a.press=!1;vo()}};window.addEventListener("pointerup",$o,{passive:!0,capture:!0}),window.addEventListener("pointercancel",$o,{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{if(t.button!==0||ko.has(t)||!(t.target instanceof Node))return;const a=t.target instanceof Element?t.target.closest(ft):null,s=a&&!a.matches('[data-disabled], [aria-disabled="true"]')?a:null;let r=null,p=null;for(const n of Xe){const M=$(n);!M||M.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(n.button===!0?!(n.pressArea??M).contains(t.target):!s||n.choices===!1||!n.visible||!M.contains(s))||(!p||p.contains(M))&&(r=n,p=M)}const c=r&&Ye(r,t.clientX,t.clientY,r.button===!0?void 0:s??void 0);c&&(c.by=t.pointerId)},{passive:!0,capture:!0});const Ho=t=>{for(const a of ze.values())a.by===t.pointerId&&(a.by=-1,me())};window.addEventListener("pointerup",Ho,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ho,{passive:!0,capture:!0});const Yo=t=>{if(t.key!==" "&&t.key!=="Enter")return;const a=t.type==="keydown";if(a&&t.repeat)return;if(!a){for(const M of ze.values())M.key=!1;return me()}const s=document.activeElement;if(!s)return;const r=s.closest(ft),p=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null;let c=null,n=null;for(const M of Xe){const L=$(M);if(!(!L||L.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(M.button===!0){if(!s.contains(M.canvas))continue;const P=Ye(M);P&&(P.key=!0)}else p&&M.choices!==!1&&M.visible&&L.contains(p)&&(!n||n.contains(L))&&(c=M,n=L)}if(c&&p){const M=p.getBoundingClientRect(),L=Ye(c,M.left+M.width/2,M.top+M.height/2,p);L&&(L.key=!0)}me()};window.addEventListener("keydown",Yo,!0),window.addEventListener("keyup",Yo,!0),window.addEventListener("focusout",()=>{for(const t of ze.values())t.key=!1;me()},!0);const qo=t=>{if(t.key!==" "&&t.key!=="Enter")return;const a=t.type==="keydown";if(a&&t.repeat)return;const s=document.activeElement;for(const[r,p]of O){const c=a&&!p.free&&!!s&&s.contains(r.canvas);c&&!p.key&&!p.press&&(p.x=p.bodyX,p.y=0),p.key=c}me()};return window.addEventListener("keydown",qo,!0),window.addEventListener("keyup",qo,!0),window.addEventListener("focusout",()=>{for(const t of O.values())t.key=!1;me()},!0),new MutationObserver(ao).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ao).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ao),window.addEventListener("resize",ao,{passive:!0}),o.addEventListener("webglcontextlost",()=>{Bt=!0;for(const t of Xe)t.lost(),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height);for(const[t,a]of ke){const s=$(t);t.held=!1,s&&a.moved&&(s.style.translate=""),s&&a.scaled&&(s.style.scale="")}ke.clear(),Xo(),fo=void 0}),{add:t=>{Xe.add(t),Qt=!0,me()},remove:t=>{Xe.delete(t),O.delete(t),ze.delete(t),t.button===!0&&(Qt=!0,me()),mt.delete(t),mo.delete(t),t.near=void 0;const a=ke.get(t);if(a){ke.delete(t),t.held=!1;const p=$(t);p&&a.moved&&(p.style.translate=""),p&&a.scaled&&(p.style.scale="")}const s=Z.get(t);s&&(Z.delete(t),pe.delete(t),clearTimeout(s.timer),e.deleteTexture(s.pic.tex),e.deleteTexture(s.was.tex),e.deleteTexture(s.next.tex));const r=A.get(t);r&&(A.delete(t),e.deleteTexture(r.back.tex),e.deleteTexture(r.front.tex))},wake:me,light:(t,a)=>{t.button===!0||a!=null&&a.press?Ye(t,void 0,void 0,void 0,a==null?void 0:a.on,(a==null?void 0:a.press)===!0&&t.button!==!0,a==null?void 0:a.brief):Ye(t,void 0,void 0,(a==null?void 0:a.on)??$(t)??void 0,void 0,!1,a==null?void 0:a.brief)},lit:t=>{var a,s;return(((a=ze.get(t))==null?void 0:a.glow.x)??0)>.004||(((s=O.get(t))==null?void 0:s.glow.x)??0)>.004},drive:t=>(Wt.add(t),Bt?Xo():me(),()=>void Wt.delete(t)),resolveColor:z}}let fo;function vn(){return typeof window>"u"?null:(fo===void 0&&(fo=xn()),fo)}function bn(o,e){const l=o&&getComputedStyle(o).getPropertyValue("--under").trim(),u=[];l&&u.push(e(l));for(let d=o;d&&!(u.length&&u[u.length-1][3]>.99);d=d.parentElement){const f=e(getComputedStyle(d).backgroundColor);f[3]>0&&u.push(f)}const i=getComputedStyle(document.documentElement).colorScheme.includes("dark");return u.reduceRight((d,f)=>[0,1,2].map(v=>d[v]+(f[v]-d[v])*f[3]),i?[0,0,0]:[1,1,1])}const Co=80,uo=Co*1.35/120,yn=.12,Mn=.35,Sn=100,Tn=80,go=o=>o.currentCSSZoom||1;function Ba(o,e,l){const u=getComputedStyle(o).borderTopLeftRadius;return u.endsWith("%")?Math.min(e,l)*parseFloat(u)/100:(parseFloat(u)||0)*go(o)}const Ca=new WeakMap;function La(o,e,l,u,i,d,f,v){let T=Ca.get(e);T||Ca.set(e,T=new Map);let y=T.get(l);if(!y){const h=e.cloneNode(!0);h.removeAttribute("class"),h.setAttribute("xmlns","http://www.w3.org/2000/svg"),h.setAttribute("width",String(d)),h.setAttribute("height",String(f)),h.style.color=l,y=new Image,y.onload=v,y.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(h))}`,T.set(l,y)}y.complete&&y.naturalWidth&&o.drawImage(y,u,i,d,f)}const Aa=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function En(o,e,l,u,i,d){const f=l.getBoundingClientRect(),v=go(l);let T;try{T=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}const y=h=>{var q;if(h instanceof HTMLCanvasElement||h.hasAttribute("data-glass-highlight"))return;const g=getComputedStyle(h);if(g.display==="none"||g.visibility==="hidden")return;const b=h.getBoundingClientRect(),C=b.left-f.left,I=b.top-f.top;if(h instanceof SVGSVGElement){if(b.width<1||b.height<1)return;La(o,h,i(g.color),C,I,b.width,b.height,d),La(e,h,u,C,I,b.width,b.height,d);return}if(g.display!=="contents"&&b.width>1&&b.height>1){const X=Math.min((parseFloat(g.borderTopLeftRadius)||0)*v,b.width/2,b.height/2);Aa(g.backgroundColor)&&(o.beginPath(),o.roundRect(C,I,b.width,b.height,X),o.fillStyle=g.backgroundColor,o.fill());const W=(parseFloat(g.borderTopWidth)||0)*v;W>0&&g.borderTopStyle!=="none"&&Aa(g.borderTopColor)&&(o.beginPath(),o.roundRect(C+W/2,I+W/2,b.width-W,b.height-W,Math.max(0,X-W/2)),o.lineWidth=W,o.strokeStyle=g.borderTopColor,o.stroke())}for(const X of h.childNodes)if(X instanceof Element)y(X);else if(X.nodeType===Node.TEXT_NODE&&((q=X.textContent)!=null&&q.trim())){const W=document.createRange();W.selectNodeContents(X);const Y=W.getBoundingClientRect();if(Y.width<1)continue;const w=X.textContent.trim(),x=g.textTransform==="uppercase"?w.toLocaleUpperCase(T):g.textTransform==="lowercase"?w.toLocaleLowerCase(T):w;for(const[G,A]of[[o,i(g.color)],[e,u]]){G.font=`${g.fontStyle} ${g.fontWeight} ${parseFloat(g.fontSize)*v}px ${g.fontFamily}`,G.letterSpacing=g.letterSpacing==="normal"?"0px":`${parseFloat(g.letterSpacing)*v}px`,G.textAlign="left",G.textBaseline="alphabetic";const ne=G.measureText(x);G.fillStyle=A,G.fillText(x,Y.left-f.left,Y.top-f.top+(Y.height-ne.fontBoundingBoxAscent-ne.fontBoundingBoxDescent)/2+ne.fontBoundingBoxAscent)}}};y(l)}function Fa({value:o,orientation:e,disabled:l=!1}){const u=ro.useRef(null),i=ro.useRef(null);return ro.useEffect(()=>{const d=u.current,f=d==null?void 0:d.parentElement,v=d==null?void 0:d.getContext("2d"),T=l?null:vn();if(!d||!f||!v||!T)return;const y=window.matchMedia("(prefers-reduced-motion: reduce)");let h=null,g=!1,b=!1,C=!1,I=-1,q=!1,X=null,W=null,Y=!1,w=!1,x=0,G=0,A=null,ne=[0,0,0],ee=[1,1,1],Z="white",ce=[1,1,1];const pe=E=>{const[z,k,N]=E.map(O=>O<=.04045?O/12.92:((O+.055)/1.055)**2.4);return .2126*z+.7152*k+.0722*N},ae=E=>{const z=T.resolveColor(E),k=pe([0,1,2].map(O=>Ue(ce[O],z[O],z[3]))),N=pe(ce);return(Math.max(k,N)+.05)/(Math.min(k,N)+.05)},he=E=>ae(Z)>=ae(E)?Z:E,re={x:0,v:0},Q={x:0,v:0},K={x:0,v:0},Te={x:0,v:0},se={x:0,v:0},J={x:0,v:0},te={x:1,v:0},Ae=E=>{re.x=E.x,Q.x=E.y,K.x=E.w,Te.x=E.h,se.x=E.r??Math.min(E.w,E.h)/2,re.v=Q.v=K.v=Te.v=se.v=0},Fe=()=>[...f.querySelectorAll('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]')].map(E=>{const z=f.getBoundingClientRect(),k=E.getBoundingClientRect();return{el:E,x:k.left-z.left+k.width/2,y:k.top-z.top+k.height/2,w:k.width,h:k.height}}),Ve=E=>E.length>=2&&Math.min(...E.map(z=>z.x+z.w/2))>Math.max(...E.map(z=>z.x-z.w/2))&&Math.max(...E.map(z=>z.y))-Math.min(...E.map(z=>z.y))>.5,Ge=()=>{if(e==="vertical"||e==="horizontal")b=e==="vertical";else{const E=f.getAttribute("aria-orientation")??f.getAttribute("data-orientation");b=E==="vertical"||E==="horizontal"?E==="vertical":Ve(Fe())}f.style.touchAction=b?"pan-x":"pan-y"},ct=(E,z,k,N,O)=>{if(b){const $=k.map(Ce=>Ce.y);return{x:N.x,y:V(z,Math.min(...$),Math.max(...$)),w:N.w,h:N.h,r:O}}const xe=k.map($=>$.x);return{x:V(E,Math.min(...xe),Math.max(...xe)),y:N.y,w:N.w,h:N.h,r:O}},Ke=(E,z,k=Fe())=>{const N=b&&Ve(k);let O=null,xe=1/0;for(const $ of k){const Ce=b?Math.abs($.y-z)+(N?0:Math.max(0,Math.abs($.x-E)-$.w/2)*4):Math.abs($.x-E)+Math.abs($.y-z)*4;Ce<xe&&(xe=Ce,O=$)}return O},Ze=()=>{g=!1,J.x=J.v=0,Y=w=!1,te.x=1,te.v=0,A==null||A.cancel(),A=null,h&&Ae(h),delete f.dataset.glassMoving,delete f.dataset.glassTraveling,Ne.dirty=!0,setTimeout(()=>{var z;const E=(z=f.querySelector("[data-glass-highlight]"))==null?void 0:z.parentElement;!g&&E&&(Z=getComputedStyle(E).color)},400)};let Et=!1;const yt=()=>{g||!h||(Ae(h),g=!0)},Ne={canvas:d,ctx:v,dirty:!1,visible:!1,step:(E,z)=>{if(!g||!h)return!1;if(z)return Ze(),!1;let k=h;const N=X!==null||W!==null;if(N){const gt=Fe(),ot=X??re.x,ke=W??Q.x,pt=Ke(ot,ke,gt);pt&&gt.length&&(k=ct(ot,ke,gt,pt,h.r))}else Y&&(k={x:re.x,y:Q.x,w:K.x,h:Te.x,r:h.r});const O=N?co.drag:co.slide,xe=je(re,k.x,O,E),$=je(Q,k.y,O,E),Ce=je(K,k.w,O,E),Re=je(Te,k.h,O,E),et=k.r!==null&&je(se,k.r,O,E),He=!N&&Math.hypot(re.x-k.x,Q.x-k.y)>(b?h.h:h.w)*.06;Et&&!He&&!C&&!Y&&!w&&T.light(Ne,{brief:!0}),Et=He;const ft=C||He||Y;!ft||w?delete f.dataset.glassTraveling:"glassMoving"in f.dataset&&(f.dataset.glassTraveling="");const ze=je(J,ft?1:0,co.press,E),tt=je(te,w?0:1,co.press,E);if(w&&te.x<.02)return Ze(),!1;const Ye=xe||$||Ce||Re||ze||et||tt;return!Ye&&!C&&!Y&&!T.lit(Ne)&&Ze(),Ye},lens:()=>{if(!g||!h)return null;const E=V(te.x,0,1.15);if(E<.02)return null;const z=V(J.x,-.12,1.15),k=V(J.x),N=1-k,O=16,xe=Math.max(h.h,Te.x),$=Math.round(xe*.3+6),Ce=Math.round(xe*1.1+8),Re=f.getBoundingClientRect();d.style.zoom=String(1/go(f));const et=Te.x/Co*E,He=1+Mn*z,ft=K.x/2*(1+yn*z)*E,ze=Te.x/2*He*E,tt=Ue(Co*.42,62*uo,k),Ye=h.r===null,gt=Ye?999:Math.min(se.x*He*E,ft,ze);return{left:-O,top:-$,width:Re.width+2*O,height:Re.height+$+Ce,unit:et,cx:O+re.x,cy:$+Q.x,hx:ft,hy:ze,radius:gt,bodyX:0,bevel:Ye?tt:Math.min(tt,gt/et*1.2),band:Ye?void 0:tt*.35,shadow:.12*Ue(.55,1,k),shadowSoftness:34*uo*Ue(.6,1,k),shadowOffset:22*uo*Ue(.5,1,k),strength:k,color:ne,surface:ee,edgeClear:0,refraction:{paint:(ot,ke)=>{ot.translate(O,$),ke.translate(O,$),En(ot,ke,f,Z,he,()=>{Ne.dirty=!0,T.wake()})},refract:Ue(6,37,k)*uo*Ue(.06,1,k),magnify:.12*k,dispersion:.12*k,blurCenter:Ue(.35,4,N),blurEdge:Ue(2.2,4,N),frost:N},cursorLight:!0,pointerLight:!0,reflection:{height:xe,paint:(ot,ke)=>{un(ot,document.body,{left:Re.left-O,top:Re.top-$,width:Re.width+2*O,height:Re.height+$+Ce},ke,{skip:pt=>pt===d||pt.hasAttribute("data-glass-skip"),onStale:()=>{Ne.dirty=!0,T.wake()}})}},screenX:Re.left+re.x,screenY:Re.top+Q.x}},drawn:()=>{!g||"glassMoving"in f.dataset||(f.dataset.glassMoving="",f.dataset.glassTraveling="")},lost:()=>{clearTimeout(x),clearTimeout(G),C=!1,I=-1,X=W=null,Ze()}},zt=()=>{const E=f.querySelector("[data-glass-highlight]"),z=E==null?void 0:E.parentElement;if(!E||!z)return null;const k=f.getBoundingClientRect(),N=z.getBoundingClientRect();if(N.width<2||N.height<2)return null;const O=T.resolveColor(getComputedStyle(E).backgroundColor);ne=[O[0],O[1],O[2]];const xe=bn(f.parentElement,T.resolveColor);ee=[xe[0],xe[1],xe[2]];const $=T.resolveColor(getComputedStyle(f).backgroundColor);ce=[Ue(xe[0],$[0],$[3]),Ue(xe[1],$[1],$[3]),Ue(xe[2],$[2],$[3])];const Ce=getComputedStyle(z);g||(Z=Ce.color);let Re=Ba(E,N.width,N.height);(Ce.overflowX!=="visible"||Ce.overflowY!=="visible")&&(Re=Math.max(Re,Ba(z,N.width,N.height)));const et=N.width,He=N.height;return{x:N.left-k.left+et/2,y:N.top-k.top+He/2,w:et,h:He,r:Re>=Math.min(et,He)/2-.5?null:Re}},le=E=>{const z=Z,k=h,N=zt();if(!(N&&k&&Math.abs(N.x-k.x)<.5&&Math.abs(N.y-k.y)<.5&&Math.abs(N.w-k.w)<.5&&Math.abs(N.h-k.h)<.5&&N.r===k.r)){if(Y&&(Y=w=!1,clearTimeout(G),A==null||A.cancel(),A=null),!E||q||!N||!k||!Ne.visible||y.matches){h=N,g&&!C&&Ze();return}Z=z,yt(),h=N,T.wake()}};i.current=le,le(!1);let Ot=0,Mt=0,Rt=!1;const $e=E=>E.clientX-f.getBoundingClientRect().left,nt=E=>E.clientY-f.getBoundingClientRect().top,ht=()=>{if(x=0,!C||g||!h||!Ne.visible)return;const E=Fe();if(!E.length)return;const z=X??Ot,k=W??Mt,N=Ke(z,k,E);if(!N)return;Ae(ct(z,k,E,N,h.r)),te.x=te.v=0,J.x=1,J.v=0,Y=g=!0,X=z,W=k;const O=f.querySelector("[data-glass-highlight]");A=(O==null?void 0:O.animate([{opacity:getComputedStyle(O).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"}))??null,T.wake()},R=()=>{G=0,!(!Y||C)&&(w=!0,A==null||A.reverse(),T.wake())},kt=E=>{if(E.pointerId!==I)return;const z=$e(E),k=nt(E);!Rt&&Math.abs(b?k-Mt:z-Ot)<4||(Rt=!0,b?W=k:X=z,x&&(clearTimeout(x),ht()),T.wake())},ut=E=>{if(E.pointerId===I){if(I=-1,removeEventListener("pointermove",kt),removeEventListener("pointerup",ut),removeEventListener("pointercancel",ut),clearTimeout(x),x=0,C=!1,Rt&&(X!==null||W!==null)&&E.type==="pointerup"){const z=Ke(X??re.x,W??Q.x);z&&!z.el.querySelector("[data-glass-highlight]")?(z.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),z.el.click()):Y=!1}Y&&(E.type==="pointercancel"?R():G=window.setTimeout(R,Tn)),X=W=null,T.wake()}},Ut=E=>{if(q=!1,E.button!==0||I!==-1||y.matches||!h||!Ne.visible)return;const z=E.target instanceof Element?E.target.closest('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]'):null;if(!z)return;clearTimeout(x),clearTimeout(G),w&&Ze(),Ge(),C=!0,I=E.pointerId,Rt=!1,Ot=$e(E),Mt=nt(E),!g&&!z.querySelector("[data-glass-highlight]")&&!z.matches(':disabled, [aria-disabled="true"], [data-disabled]')?x=window.setTimeout(ht,Sn):yt(),addEventListener("pointermove",kt),addEventListener("pointerup",ut),addEventListener("pointercancel",ut),T.wake()},Xe=()=>{q=!0},Xt=E=>{I!==-1&&E.preventDefault()};f.addEventListener("pointerdown",Ut),f.addEventListener("keydown",Xe,{capture:!0}),f.addEventListener("dragstart",Xt);const Bt=f.style.touchAction;Ge();const Ct=new MutationObserver(()=>Ge());Ct.observe(f,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});const dt=new IntersectionObserver(([E])=>{Ne.visible=E.isIntersecting});dt.observe(f);const Kt=new ResizeObserver(()=>{Ge(),g||le(!1)});return Kt.observe(f),T.add(Ne),()=>{T.remove(Ne),v.clearRect(0,0,d.width,d.height),dt.disconnect(),Kt.disconnect(),Ct.disconnect(),f.removeEventListener("pointerdown",Ut),f.removeEventListener("keydown",Xe,{capture:!0}),f.removeEventListener("dragstart",Xt),removeEventListener("pointermove",kt),removeEventListener("pointerup",ut),removeEventListener("pointercancel",ut),clearTimeout(x),clearTimeout(G),A==null||A.cancel(),f.style.touchAction=Bt,i.current=null,delete f.dataset.glassMoving,delete f.dataset.glassTraveling}},[l,e]),ro.useEffect(()=>{var d;(d=i.current)==null||d.call(i,!0)},[o]),To.jsx(To.Fragment,{children:To.jsx("canvas",{ref:u,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}const kn=Object.freeze(Object.defineProperty({__proto__:null,GlassLens:Fa,default:Fa,zoomOf:go},Symbol.toStringTag,{value:"Module"}));export{co as S,kn as a,V as c,vn as g,Ue as l,je as s,bn as u,go as z};
