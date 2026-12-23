import{r as co,a as wa,F as Va}from"./index-Dg_ND2Yj.js";/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */const Ka=["TopLeft","TopRight","BottomRight","BottomLeft"];function xa(o,e,l){const u=o.borderRadius;if(u&&!u.includes("%")&&!u.includes(" ")&&!u.includes("/"))return Math.min(parseFloat(u)||0,e/2,l/2);const i=o.borderTopLeftRadius;return!i.includes("%")&&!i.includes(" ")&&i===o.borderTopRightRadius&&i===o.borderBottomRightRadius&&i===o.borderBottomLeftRadius?Math.min(parseFloat(i)||0,e/2,l/2):Ka.map(d=>{const[f="0",b=f]=o[`border${d}Radius`].split(" ");return{x:Math.max(0,Rt(f,e)),y:Math.max(0,Rt(b,l))}})}const Pa=o=>typeof o=="number"?o>0:o.some(e=>e.x>0&&e.y>0),Ja=(o,e)=>typeof o=="number"?Math.max(0,o-e):o.map(l=>({x:Math.max(0,l.x-e),y:Math.max(0,l.y-e)})),qt=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function ht(o,e){const l=[];let u=0,i=0;for(let d=0;d<o.length;d++){const f=o[d];f==="("?u++:f===")"?u--:f===e&&u===0&&(l.push(o.slice(i,d)),i=d+1)}return l.push(o.slice(i)),l.map(d=>d.trim()).filter(Boolean)}const Rt=(o,e)=>o.endsWith("%")?e*parseFloat(o)/100:parseFloat(o)||0;function Pt(o,e){if(!o)return e/2;const l=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(o);return l?e*Number(l[1])/100+(l[2]==="-"?-1:1)*Number(l[3]):/^-?[\d.]/.test(o)?Rt(o,e):o==="left"||o==="top"?0:o==="right"||o==="bottom"?e:e/2}function Fo(o,e,l){let[u,i,d,f]=ht(o," ");return f?[u==="right"?e-Pt(i,e):Pt(i,e),d==="bottom"?l-Pt(f,l):Pt(f,l)]:((u==="top"||u==="bottom"||i==="left"||i==="right")&&([u,i]=[i,u]),[Pt(u,e),Pt(i,l)])}const va=new WeakMap;function Dt(o,e=""){const l=va.get(o);if(l&&l.key===e)return l.ok;let u=!1;try{const i=document.createElement("canvas");i.width=i.height=1;const d=i.getContext("2d",{willReadFrequently:!0});d&&(d.drawImage(o,0,0,1,1),d.getImageData(0,0,1,1),u=!0)}catch{}return va.set(o,{key:e,ok:u}),u}const ko=new WeakMap;function No(o,e){if(o.complete)return o.naturalWidth>0;if(!e)return!1;let l=ko.get(o);if(!l){const u=l=new Set;ko.set(o,u),o.addEventListener("load",()=>{ko.delete(o),u.forEach(i=>i())},{once:!0})}return l.add(e),!1}const Qa=o=>{try{const e=new URL(o,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},ho=new Map;function Ia(o){let e=ho.get(o);return e||(ho.size>200&&ho.clear(),e=new Image,Qa(o)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=o,ho.set(o,e)),e}function ba(o,e,l,u,i,d,f){const b=f.objectFit;let E=i.w,M=i.h;if(b!=="fill"){const B=Math.min(i.w/l,i.h/u),I=b==="cover"?Math.max(i.w/l,i.h/u):b==="none"?1:b==="scale-down"?Math.min(1,B):B;E=l*I,M=u*I}const[h,g]=Fo(f.objectPosition,i.w-E,i.h-M),y=Pa(d)||E>i.w+.5||M>i.h+.5;y&&(o.save(),o.beginPath(),o.roundRect(i.x,i.y,i.w,i.h,d),o.clip()),o.drawImage(e,i.x+h,i.y+g,E,M),y&&o.restore()}const ya=new WeakMap;let Ma=!1;function Za(o,e,l,u,i,d){if(Ma)return;const f=`${l}|${d}|${Math.round(u.w)}x${Math.round(u.h)}`;let b=ya.get(e);if(!b||b.key!==f){const E=e.cloneNode(!0),M=[e,...e.querySelectorAll("*")],h=[E,...E.querySelectorAll("*")];M.forEach((y,B)=>{const I=getComputedStyle(y),Y=h[B];Y.removeAttribute("class"),Y.style.fill=I.fill,Y.style.stroke=I.stroke,Y.style.animation="none"}),E.setAttribute("xmlns","http://www.w3.org/2000/svg"),E.setAttribute("width",String(u.w)),E.setAttribute("height",String(u.h)),E.style.color=l;const g=new Image;g.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(E))}`,b={key:f,image:g},ya.set(e,b)}No(b.image,i)&&(Dt(b.image)?o.drawImage(b.image,u.x,u.y,u.w,u.h):Ma=!0)}function Sa(o,e){const l=[];for(const u of o){const i=ht(u," "),d=[];for(;i.length&&/^-?[\d.]+(%|px)$/.test(i[i.length-1]);)d.unshift(i.pop());if(!i.length)continue;const f=i.join(" ").replace(/currentcolor/gi,e);d.length||l.push({color:f,at:null,px:!1});for(const b of d)l.push({color:f,at:parseFloat(b),px:b.endsWith("px")})}return l.length>1?l:null}function Da(o,e){var I;const l=/^url\((['"]?)(.*)\1\)$/.exec(o);if(l)return{kind:"url",src:l[2]};const u=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(o);if(!u)return null;const i=!!u[1],d=ht(u[3],","),f=d[0]??"",b=f.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),E=b===""&&f!=="";if(u[2]==="linear"){let Y=Math.PI,X="",W=E;if(/^to\s/.test(b)){const x=/top/.test(b)?"t":/bottom/.test(b)?"b":"",v=/left/.test(b)?"l":/right/.test(b)?"r":"";x&&v?X=x+v:Y={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[x||v]??Math.PI,W=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(b)){const x=parseFloat(b);Y=b.endsWith("turn")?x*Math.PI*2:b.endsWith("grad")?x*Math.PI/200:b.endsWith("rad")?x:x*Math.PI/180,W=!0}const H=Sa(W?d.slice(1):d,e);return H&&{kind:"linear",repeating:i,stops:H,angle:Y,corner:X}}const M=E||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(b),[h="",g="center"]=M?b.split(/\s*\bat\s+/):[],y=h.match(/-?[\d.]+(px|%)/g)??[],B=Sa(M?d.slice(1):d,e);return B&&{kind:"radial",repeating:i,stops:B,circle:/circle/.test(h)||y.length===1,extent:((I=/(closest|farthest)-(side|corner)/.exec(h))==null?void 0:I[0])??"farthest-corner",size:y,at:g}}const uo=new Map;function en(o){const e=o.backgroundImage,l=/currentcolor/i.test(e)?`${e}|${o.color}`:e;let u=uo.get(l);return u||(uo.size>300&&uo.clear(),u=ht(e,",").map(i=>Da(i,o.color)),uo.set(l,u)),u}function Ta(o){const e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(o);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;const l=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(o);return l?`${l[1]} / 0)`:o}function Ea(o,e,l,u=1){const i=o.map(h=>h.at===null?null:h.px?h.at/Math.max(e,1e-6):h.at/100);i[0]===null&&(i[0]=0),i[i.length-1]===null&&(i[i.length-1]=1);for(let h=1;h<i.length;h++){if(i[h]===null){let g=h;for(;i[g]===null;)g++;const y=i[h-1],B=Math.max(i[g],y);for(let I=h;I<g;I++)i[I]=y+(B-y)*(I-h+1)/(g-h+1)}i[h]=Math.max(i[h],i[h-1])}let d=[];o.forEach((h,g)=>{const y=i[g],B=o[g-1],I=o[g+1],Y=!qt(h.color),X=Y&&!!B&&qt(B.color),W=Y&&!!I&&qt(I.color);X&&d.push([y,Ta(B.color)]),W&&d.push([y,Ta(I.color)]),!X&&!W&&d.push([y,h.color])});let f=d[0][0],b=d[d.length-1][0];const E=b-f;if(l&&E>1e-4){const h=Math.floor(-f/E),g=Math.ceil((u-f)/E)-h;if(g>200)return null;const y=d;d=[];for(let B=h;B<h+g;B++)for(const[I,Y]of y)d.push([I+B*E,Y]);f+=h*E,b=f+g*E}const M=Math.max(b-f,.02/Math.max(e,1e-6));return{from:f,to:f+M,stops:d.map(([h,g])=>[Math.min(1,Math.max(0,(h-f)/M)),g])}}function za(o,e,l,u){if(e.kind==="linear"){let I=e.angle;if(e.corner){const A=Math.atan2(u,l);I={tr:A,br:Math.PI-A,bl:Math.PI+A,tl:-A}[e.corner]??A}const Y=Math.sin(I),X=Math.cos(I),W=Math.abs(l*Y)+Math.abs(u*X),H=Ea(e.stops,W,e.repeating);if(!H)return;const x=A=>l/2+Y*W*(A-.5),v=A=>u/2-X*W*(A-.5),G=o.createLinearGradient(x(H.from),v(H.from),x(H.to),v(H.to));for(const[A,ae]of H.stops)G.addColorStop(A,ae);o.fillStyle=G,o.fillRect(0,0,l,u);return}const[i,d]=Fo(e.at,l,u),f=[Math.abs(i),Math.abs(l-i)],b=[Math.abs(d),Math.abs(u-d)],E=e.extent.startsWith("closest")?Math.min:Math.max;let M=E(...f),h=E(...b);if(e.size.length?(M=Rt(e.size[0],l),h=e.size[1]?Rt(e.size[1],u):M):e.circle?M=h=e.extent.endsWith("corner")?Math.hypot(M,h):E(M,h):e.extent.endsWith("corner")&&(M*=Math.SQRT2,h*=Math.SQRT2),M<.01||h<.01)return;const g=Ea(e.stops,M,e.repeating,Math.hypot(Math.max(...f)/M,Math.max(...b)/h));if(!g)return;const y=Math.max(0,M*g.from),B=o.createRadialGradient(0,0,y,0,0,Math.max(M*g.to,y+.001));for(const[I,Y]of g.stops)B.addColorStop(I,Y);o.save(),o.translate(i,d),o.scale(1,h/M),o.fillStyle=B,o.fillRect(-i,-d*M/h,l,u*M/h),o.restore()}function tn(o,e,l,u,i){const d=en(e),f=ht(e.backgroundSize,","),b=ht(e.backgroundPosition,","),E=ht(e.backgroundRepeat,",");for(let M=d.length-1;M>=0;M--){const h=d[M];if(!h)continue;let g=null,y=l.w,B=l.h;if(h.kind==="url"){if(g=Ia(h.src),!No(g,i)||!Dt(g))continue;y=g.naturalWidth,B=g.naturalHeight}const I=f[M%f.length]??"auto";if(I==="cover"||I==="contain"){const oe=(I==="cover"?Math.max:Math.min)(l.w/y,l.h/B);y*=oe,B*=oe}else{const[oe="auto",ce="auto"]=ht(I," "),se=y/B;oe!=="auto"&&(y=Rt(oe,l.w)),ce!=="auto"&&(B=Rt(ce,l.h)),g&&oe!=="auto"&&ce==="auto"&&(B=y/se),g&&oe==="auto"&&ce!=="auto"&&(y=B*se)}if(!(y>=.5&&B>=.5))continue;const[Y,X]=Fo(b[M%b.length]??"0% 0%",l.w-y,l.h-B),W=E[M%E.length]??"repeat",[H,x=H]=W.split(" "),v=W!=="repeat-y"&&H!=="no-repeat",G=W!=="repeat-x"&&x!=="no-repeat",A=l.x+Y,ae=l.y+X,Z=v?Math.floor((u.x-A)/y):0,Q=v?Math.floor((u.x+u.w-A-.01)/y):0,le=G?Math.floor((u.y-ae)/B):0,pe=G?Math.floor((u.y+u.h-ae-.01)/B):0;if(!((Q-Z+1)*(pe-le+1)>400))try{for(let oe=le;oe<=pe;oe++)for(let ce=Z;ce<=Q;ce++)o.save(),o.translate(A+ce*y,ae+oe*B),g?o.drawImage(g,0,0,y,B):za(o,h,y,B),o.restore()}catch{o.restore()}}}function on(o,e,l,u,i,d,f,b){const E=e.textContent??"";let M=E.replace(/\s+/g," ").trim();if(!M)return;b.selectNodeContents(e);const h=[...b.getClientRects()].filter(x=>x.width>.5);if(!h.some(f))return;const g=l.textTransform;g==="uppercase"?M=M.toLocaleUpperCase(d):g==="lowercase"?M=M.toLocaleLowerCase(d):g==="capitalize"&&(M=M.replace(/(^|\s)(\S)/g,(x,v,G)=>v+G.toUpperCase()));const y=l.direction==="rtl";o.font=`${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`,"letterSpacing"in o&&(o.letterSpacing=l.letterSpacing==="normal"?"0px":l.letterSpacing),o.direction=y?"rtl":"ltr",o.textAlign="left",o.fillStyle=l.color,o.textBaseline="alphabetic";const B=o.measureText("Hgİş"),I=B.fontBoundingBoxAscent,Y=B.fontBoundingBoxDescent,X=o.measureText(" ").width,W=M.split(" ");let H=0;h.forEach((x,v)=>{let G="";if(v===h.length-1)G=W.slice(H).join(" ");else for(;H<W.length;){const Z=G?`${G} ${W[H]}`:W[H];if(G&&o.measureText(Z).width>x.width+1)break;G=Z,H++}if(!G||!f(x))return;const A=v===0&&!y&&/^\s/.test(E)&&x.width-o.measureText(G).width>X*.5?X:0,ae=x.top-i+(x.height-(I+Y))/2+I;o.fillText(G,x.left-u+A,ae)})}let ct;function an(o,e,l,u){const i=o.getTransform(),d=i.a,f=i.d,b=Math.max(0,Math.floor(e.x*d+i.e)),E=Math.max(0,Math.floor(e.y*f+i.f)),M=Math.min(o.canvas.width,Math.ceil((e.x+e.w)*d+i.e))-b,h=Math.min(o.canvas.height,Math.ceil((e.y+e.h)*f+i.f))-E;if(M<1||h<1)return;const g=Math.ceil(u*d*3);ct??(ct=document.createElement("canvas")),ct.width=M+2*g,ct.height=h+2*g;const y=ct.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(o.canvas,b,E,M,h,g,g,M,h),y.drawImage(ct,g,g,1,h,0,g,g,h),y.drawImage(ct,g+M-1,g,1,h,g+M,g,g,h),y.drawImage(ct,0,g,M+2*g,1,0,0,M+2*g,g),y.drawImage(ct,0,g+h-1,M+2*g,1,0,g+h,M+2*g,g),o.save(),o.beginPath(),o.roundRect(e.x,e.y,e.w,e.h,l),o.clip(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.clearRect(b,E,M,h),o.filter=`blur(${u*d}px)`,o.drawImage(ct,b-g,E-g),o.restore())}function nn(o,e){const l=o.maskImage||o.webkitMaskImage;if(!l||l==="none"||!l.includes("gradient(")||ht(l,",").length!==1)return null;const u=o.maskSize||"auto",i=o.maskPosition||"0% 0%";if(u!=="auto"&&u!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(i))return null;const f=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(l)?e.w:e.h,b=l.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(M,h,g,y)=>`${f*Number(h)/100+(g==="-"?-1:1)*Number(y)}px`);if(b.includes("calc("))return null;const E=Da(b,o.color);return E&&E.kind!=="url"?E:null}const Bo=[];let Ht=0;function sn(o,e,l,u){const i=o.getTransform(),d=Math.max(0,Math.floor(e.x*i.a+i.e)),f=Math.max(0,Math.floor(e.y*i.d+i.f)),b=Math.min(o.canvas.width,Math.ceil((e.x+e.w)*i.a+i.e))-d,E=Math.min(o.canvas.height,Math.ceil((e.y+e.h)*i.d+i.f))-f;if(b<1||E<1)return;const M=Bo[Ht]??(Bo[Ht]=[document.createElement("canvas"),document.createElement("canvas")]),h=M.map(B=>(B.width=b,B.height=E,B.getContext("2d"))),[g,y]=h;if(!g||!y)return void u();g.drawImage(o.canvas,d,f,b,E,0,0,b,E),o.save(),o.beginPath(),o.rect(e.x,e.y,e.w,e.h),o.clip(),Ht++;try{u()}finally{Ht--,o.restore()}y.drawImage(o.canvas,d,f,b,E,0,0,b,E);try{for(const[B,I]of[[g,"destination-out"],[y,"destination-in"]])B.globalCompositeOperation=I,B.setTransform(i.a,0,0,i.d,i.e-d+e.x*i.a,i.f-f+e.y*i.d),za(B,l,e.w,e.h),B.setTransform(1,0,0,1,0,0),B.globalCompositeOperation="source-over"}catch{return}o.save(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.filter="none",o.clearRect(d,f,b,E),o.drawImage(M[0],d,f),o.globalCompositeOperation="lighter",o.drawImage(M[1],d,f),o.restore()}function rn(o,e){const l=o.position!=="static",u=(l||e)&&o.zIndex!=="auto"&&parseInt(o.zIndex,10)||0;return u?[u<0?0:3,u]:[l||o.opacity!=="1"||o.transform!=="none"||o.filter!=="none"||o.isolation==="isolate"||(o.backdropFilter||"none")!=="none"?2:1,0]}function ln(o,e){if(!o||o==="none")return null;const l=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(o);if(l){const Y=new Path2D;return Y.addPath(new Path2D(l[1]),new DOMMatrix().translate(e.x,e.y)),Y}const u=/^inset\((.*)\)$/s.exec(o);if(!u)return null;const[i,d=""]=u[1].split(/\s+round\s+/),f=(Y,X)=>Y.endsWith("%")?parseFloat(Y)/100*X:parseFloat(Y)||0,b=i.trim().split(/\s+/),E=f(b[0],e.h),M=f(b[1]??b[0],e.w),h=f(b[2]??b[0],e.h),g=f(b[3]??b[1]??b[0],e.w),y=Math.max(0,e.w-g-M),B=Math.max(0,e.h-E-h),I=new Path2D;return I.roundRect(e.x+g,e.y+E,y,B,Math.min(d?f(d.trim().split(/\s+/)[0],Math.min(y,B)):0,y/2,B/2)),I}const cn=["Top","Right","Bottom","Left"],It=(o,e)=>[2*o[0]-e[0],2*o[1]-e[1]],Ra=o=>o.width<=0||o.height<=0||o.width<=1&&o.height<=1;let Yt;function hn(o){if((Yt==null?void 0:Yt.of)===o)return Yt.is;let e;try{e=Intl.getCanonicalLocales(o)[0]}catch{}return Yt={of:o,is:e},e}function un(o,e,l){const{origin:u,region:i,pinnedIn:d,skip:f,onStale:b,cacheKey:E=document.documentElement.className,found:M}=l,h=u.left,g=u.top,y=[],B=x=>!i||x.right>i.left&&x.left<i.right&&x.bottom>i.top&&x.top<i.bottom,I=hn(document.documentElement.lang),Y=document.createRange(),X=(x,v,G=!1,A=getComputedStyle(x),ae)=>{if(f!=null&&f(x))return;const Z=A.display;if(Z==="none"||A.visibility==="hidden")return;const Q=v*Number(A.opacity);if(Q<.01)return;const le=G||x===e?"":A.position;if(le==="fixed"||le==="sticky"){y.push({element:x,opacity:v}),M==null||M.pinned.push(x);return}const pe=()=>{const J=/flex|grid/.test(Z),V=[];if(A.contentVisibility==="hidden")return;const Ee=x instanceof HTMLDetailsElement&&!x.open?x.querySelector(":scope > summary"):void 0;for(const ne of x.childNodes){if(Ee!==void 0&&ne!==Ee)continue;if(!(ne instanceof Element)){V.push({node:ne,childStyle:null,layer:1,z:0});continue}const K=getComputedStyle(ne);let ee;const Ne=K.position;if(Ne!=="fixed"&&Ne!=="sticky"&&K.display!=="contents"&&(ee=ne.getBoundingClientRect(),Ra(ee)||!B(ee)))continue;const[Pe,Ke]=rn(K,J);V.push({node:ne,childStyle:K,layer:Pe,z:Ke,rect:ee})}V.sort((ne,K)=>ne.layer-K.layer||ne.z-K.z);for(const{node:ne,childStyle:K,rect:ee}of V)K?X(ne,Q,!1,K,ee):ne.nodeType===Node.TEXT_NODE&&(o.globalAlpha=Q,on(o,ne,A,h,g,I,B,Y))};if(Z==="contents"){pe();return}const oe=ae??x.getBoundingClientRect();if(Ra(oe)||!B(oe))return;if(M){if(G)M.touched=!0;else if(!M.loose){const J=x.style;M.loose=A.animationName!=="none"||A.backgroundImage!=="none"&&A.backgroundAttachment.includes("fixed")||!!J&&!!(J.transform||J.translate||J.rotate||J.scale)}}const ce={x:oe.left-h,y:oe.top-g,w:oe.width,h:oe.height},se=ln(A.clipPath,ce);se&&(o.save(),o.clip(se));try{const J=nn(A,ce);J?sn(o,ce,J,()=>H(x,A,oe,ce,Q,pe,Z==="inline")):H(x,A,oe,ce,Q,pe,Z==="inline")}finally{se&&o.restore()}},W=(x,v,G)=>{const A=x.backgroundClip!=="text",ae=A?x.backgroundColor:"";if(A&&qt(ae)&&(o.beginPath(),o.roundRect(v.x,v.y,v.w,v.h,G()),o.fillStyle=ae,o.fill()),A&&x.backgroundImage!=="none"){const Z={...v};i&&(Z.x=Math.max(v.x,i.left-h),Z.y=Math.max(v.y,i.top-g),Z.w=Math.min(v.x+v.w,i.right-h)-Z.x,Z.h=Math.min(v.y+v.h,i.bottom-g)-Z.y);const Q=x.backgroundAttachment.includes("fixed")?{x:-h,y:-g,w:innerWidth,h:innerHeight}:v;o.save(),o.beginPath(),o.roundRect(v.x,v.y,v.w,v.h,G()),o.clip(),tn(o,x,Q,Z,b),o.restore()}if(x.borderWidth!=="0px"){const Z=cn.map(V=>({width:parseFloat(x[`border${V}Width`])||0,line:x[`border${V}Style`],color:x[`border${V}Color`]})),[Q,le,pe,oe]=Z.map(V=>V.width),ce=Z.every(V=>V.width===Q&&V.line===Z[0].line&&V.color===Z[0].color),se=[[v.x,v.y],[v.x+v.w,v.y],[v.x+v.w,v.y+v.h],[v.x,v.y+v.h]],J=[[v.x+oe,v.y+Q],[v.x+v.w-le,v.y+Q],[v.x+v.w-le,v.y+v.h-pe],[v.x+oe,v.y+v.h-pe]];Z.forEach(({width:V,line:Ee,color:ne},K)=>{if(!(!(V>0)||Ee==="none"||!qt(ne)||ce&&K>0)){if(o.save(),o.beginPath(),ce)o.roundRect(v.x+V/2,v.y+V/2,v.w-V,v.h-V,Ja(G(),V/2));else{const[ee,Ne,Pe,Ke]=[se[K],se[(K+1)%4],J[(K+1)%4],J[K]];Pa(G())&&(o.roundRect(v.x,v.y,v.w,v.h,G()),o.clip(),o.beginPath());for(const[Je,tt]of[It(ee,Ke),It(Ne,Pe),It(Pe,Ne),It(Ke,ee)])o.lineTo(Je,tt);o.clip(),o.beginPath();const Ye=[(ee[0]+Ke[0])/2,(ee[1]+Ke[1])/2],ut=[(Ne[0]+Pe[0])/2,(Ne[1]+Pe[1])/2];o.moveTo(...It(Ye,ut)),o.lineTo(...It(ut,Ye))}o.lineWidth=V,o.strokeStyle=ne,o.setLineDash(Ee==="dashed"?[4,3]:[]),o.stroke(),o.restore()}})}},H=(x,v,G,A,ae,Z,Q)=>{let le;const pe=()=>le??(le=xa(v,G.width,G.height)),oe=/blur\(([\d.]+)px\)/.exec(v.backdropFilter);oe&&an(o,A,pe(),Number(oe[1])),o.globalAlpha=ae;const ce=Q?x.getClientRects():void 0;if(ce&&ce.length>1){const J=(v.boxDecorationBreak||v.getPropertyValue("-webkit-box-decoration-break"))==="clone",V=v.direction==="rtl";let Ee=0;for(const K of ce)Ee+=K.width;let ne=0;for(const K of ce){const ee={x:K.left-h,y:K.top-g,w:K.width,h:K.height};o.save(),o.beginPath(),o.rect(ee.x,ee.y,ee.w,ee.h),o.clip(),J||(ee.x-=V?Ee-ne-K.width:ne,ee.w=Ee),ne+=K.width;let Ne;W(v,ee,()=>Ne??(Ne=xa(v,ee.w,ee.h))),o.restore()}}else W(v,A,pe);if(x instanceof SVGSVGElement){Za(o,x,v.color,A,b,E);return}if(x instanceof HTMLCanvasElement){x.width&&x.height&&Dt(x)&&o.drawImage(x,A.x,A.y,A.w,A.h);return}if(x instanceof HTMLImageElement){const J=x.currentSrc||x.src;if(!J)return;const V=x.complete&&x.naturalWidth&&Dt(x,J)?x:Ia(J);No(V,b)&&Dt(V,J)&&ba(o,V,V.naturalWidth,V.naturalHeight,A,pe(),v);return}if(x instanceof HTMLVideoElement){x.readyState>=2&&x.videoWidth&&Dt(x,x.currentSrc)&&ba(o,x,x.videoWidth,x.videoHeight,A,pe(),v);return}const se=x!==e&&v.overflow!=="visible"&&x!==document.body&&x!==document.documentElement;se&&(o.save(),o.beginPath(),o.roundRect(A.x,A.y,A.w,A.h,pe()),o.clip()),Z(),se&&o.restore()};X(e,1);for(let x=0;x<y.length;x++){if(d){const v=y[x].element.getBoundingClientRect();if(!(v.right>d.left&&v.left<d.right&&v.bottom>d.top&&v.top<d.bottom))continue}X(y[x].element,y[x].opacity,!0)}o.globalAlpha=1}function dn(o,e,l,u,i){un(o,e,{...i,origin:l,region:{left:l.left-u,top:l.top-u,right:l.left+l.width+u,bottom:l.top+l.height+u}})}/*! Liquid Glass UI, (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass at eb79ea7. Licence: public/licences/liquid-glass.txt */function Ve(o,e,{omega:l,zeta:u},i){const d=o.x-e;if(u>.9995){const E=o.v+l*d,M=Math.exp(-l*i);o.x=e+(d+E*i)*M,o.v=(o.v-l*E*i)*M}else{const E=l*Math.sqrt(1-u*u),M=(o.v+u*l*d)/E,h=Math.exp(-u*l*i),g=Math.cos(E*i),y=Math.sin(E*i),B=(d*g+M*y)*h;o.x=e+B,o.v=h*E*(M*g-d*y)-u*l*B}const f=Math.max(1,Math.abs(e)),b=Math.abs(o.x-e)<5e-4*f&&Math.abs(o.v)<.005*f;return b&&(o.x=e,o.v=0),!b}const jt={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},te={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Lo={...jt,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},fn={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10};({...jt});({...Lo});const nt={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},fo={press:{omega:16,zeta:.6},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},ye={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},xt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function gn(o){return Math.min(Math.max(xt.reach*o,xt.reachMin),Math.max(xt.reachMin,xt.reachMax))}const Co=new WeakSet;function ka(o,e,l=.55){return e>0?Math.sign(o)*e*(1-1/(Math.abs(o)*l/e+1)):0}const Ue=(o,e,l)=>o+(e-o)*l,j=(o,e=0,l=1)=>Math.max(e,Math.min(l,o)),go=(o,e,l)=>{const u=j((l-o)/(e-o));return u*u*(3-2*u)},pn=120,Ba=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],mn=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,wn=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,xn=`#version 300 es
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
`;function vn(){const o=document.createElement("canvas"),e=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;const l=(t,a)=>{const s=e.createShader(t);return s?(e.shaderSource(s,a),e.compileShader(s),s):null},u=l(e.VERTEX_SHADER,mn),i=l(e.FRAGMENT_SHADER,xn),d=e.createProgram();if(!u||!i||!d)return null;if(e.attachShader(d,u),e.attachShader(d,i),e.linkProgram(d),!e.getProgramParameter(d,e.LINK_STATUS)){for(const t of[u,i])e.getShaderParameter(t,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(t));return null}e.useProgram(d),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const f=e.getAttribLocation(d,"a");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0);const b=()=>{const t=document.createElement("canvas");return{canvas:t,ctx:t.getContext("2d")}},E=t=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},M=t=>{const a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),E(t),t&&e.generateMipmap(e.TEXTURE_2D),a},h=b(),g=(t,a,s,r)=>t.tex&&t.w===a&&t.h===s?(e.bindTexture(e.TEXTURE_2D,t.tex),!1):(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),E(r),e.texStorage2D(e.TEXTURE_2D,r?Math.floor(Math.log2(Math.max(a,s)))+1:1,e.RGBA8,a,s),t.w=a,t.h=s,!0),y=(t,a,s,r)=>{const p=a.width,c=a.height;if(g(t,p,c,s)&&(r=null),r&&h.ctx){const n=Math.min(p,Math.max(h.canvas.width,r.w)),S=Math.min(c,Math.max(h.canvas.height,r.h));(h.canvas.width!==n||h.canvas.height!==S)&&(h.canvas.width=n,h.canvas.height=S),r={x:Math.min(r.x,p-n),y:Math.min(r.y,c-S),w:n,h:S};const L=h.ctx;L.globalCompositeOperation="copy",L.imageSmoothingEnabled=!1,L.drawImage(a,r.x,r.y,r.w,r.h,0,0,r.w,r.h),e.texSubImage2D(e.TEXTURE_2D,0,r.x,c-r.y-r.h,e.RGBA,e.UNSIGNED_BYTE,h.canvas)}else r=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,a);return s&&e.generateMipmap(e.TEXTURE_2D),r??null},B=b(),I=b();if(!B.ctx||!I.ctx)return null;const Y=12,X=new Map;let W=0;const H=(t,a)=>{const s=b();return s.canvas.width=t,s.canvas.height=a,s},x=(t,a,s,r)=>{const p=`${t}x${a}|${s}x${r}`;let c=X.get(p);if(!c){if(X.size>=Y){let n="",S=1/0;for(const[P,U]of X)U.used<S&&([n,S]=[P,U.used]);const L=X.get(n);for(const P of L?[L.back,L.front]:[])P&&(P.canvas.width=P.canvas.height=0);X.delete(n)}X.set(p,c={back:H(t,a),front:null,used:0})}return s&&!c.front&&(c.front=H(s,r)),c.used=++W,c},v={most:2},G=(t,a)=>{var p,c;const s=t.refraction;if(!s||(p=t.blob)!=null&&p.material||j(s.blurMix??1)<1)return 0;const r=Math.max(0,s.blur??0)*Math.min(1,Math.max(.05,((c=t.tune)==null?void 0:c.frostEdge)??1))*a;return r>0?j(Math.floor(Math.log2(r*.8)-.5),0,v.most):0},A=new Map,ae=b();if(!ae.ctx)return null;const Z=[],Q=new Map,le=.5,pe=new Set,oe=.25,ce=2,se=document.createElement("canvas"),J=se.getContext("2d",{willReadFrequently:!0}),V=t=>{if(!J)return null;const a=Math.max(1,Math.round(t.width*oe)),s=Math.max(1,Math.round(t.height*oe));return(se.width<a||se.height<s)&&(se.width=Math.max(se.width,a),se.height=Math.max(se.height,s)),J.globalCompositeOperation="copy",J.imageSmoothingQuality="high",J.drawImage(t,0,0,t.width,t.height,0,0,a,s),J.getImageData(0,0,a,s).data},Ee=(t,a)=>{if(t.length!==a.length)return!0;for(let s=0;s<t.length;s++)if(Math.abs(t[s]-a[s])>ce)return!0;return!1};let ne;const K=()=>{if(ne!==void 0)return ne;ne=null;const t=l(e.FRAGMENT_SHADER,wn),a=e.createProgram(),s=e.createFramebuffer();return!t||!a||!s||(e.attachShader(a,u),e.attachShader(a,t),e.bindAttribLocation(a,f,"a"),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))?null:(e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"uWas"),4),e.uniform1i(e.getUniformLocation(a,"uNext"),5),e.useProgram(d),ne={program:a,at:e.getUniformLocation(a,"uMix"),fbo:s,sure:!1})},ee=t=>{[t.pic,t.next]=[t.next,t.pic],t.since=0},Ne=(t,a,s,r)=>{const p=K();if(!p)return ee(t);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,t.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,t.next.tex),e.activeTexture(e.TEXTURE2),g(t.pic,t.w,t.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,p.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.pic.tex,0),!p.sure&&(p.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),ne=null,ee(t);e.viewport(0,0,t.w,t.h),e.useProgram(p.program),e.uniform4f(p.at,t.dx,t.dy,a,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(d),e.viewport(0,0,s,r),e.generateMipmap(e.TEXTURE_2D)},Pe=400,Ke=2e3;let Ye=!1,ut=!1;const Je={back:M(!0),front:M(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Je.front),e.activeTexture(e.TEXTURE0);const tt=120,kt={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(d,"uBack"),0),e.uniform1i(e.getUniformLocation(d,"uFront"),1),e.uniform1i(e.getUniformLocation(d,"uAround"),2);const vt={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(d,"uFrostPic"),3);const Ie=e.getUniformLocation(d,"uFrostPass");let st=0;const he={tex:null,fbo:null,w:0,h:0,broken:!1},Vt=(t,a)=>{if(he.broken)return!1;if(he.tex&&he.w>=t&&he.h>=a)return!0;const s=Math.max(he.w,t),r=Math.max(he.h,a);return he.tex&&e.deleteTexture(he.tex),he.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,he.tex),E(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,s,r),he.fbo??(he.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,he.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he.tex,0),he.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),he.w=s,he.h=r,!he.broken},bt=new Map,zt=t=>(bt.has(t)||bt.set(t,e.getUniformLocation(d,t)),bt.get(t)??null),Ge=[],Qe=[],dt=[],R=(t,a,s,r,p)=>{Qe.push(t),dt.push(s===void 0?1:r===void 0?2:p===void 0?3:4),Ge.push(a,s??0,r??0,p??0)},Ot=new Map,Kt=()=>{for(let t=0;t<Qe.length;t++){const a=t*4,s=Ge[a],r=Ge[a+1],p=Ge[a+2],c=Ge[a+3];let n=Ot.get(Qe[t]);if(n&&n[0]===s&&n[1]===r&&n[2]===p&&n[3]===c)continue;n?[n[0],n[1],n[2],n[3]]=[s,r,p,c]:Ot.set(Qe[t],n=[s,r,p,c]);const S=zt(Qe[t]);dt[t]===1?e.uniform1f(S,s):dt[t]===2?e.uniform2f(S,s,r):dt[t]===3?e.uniform3f(S,s,r,p):e.uniform4f(S,s,r,p,c)}},Bt=new WeakMap,ke=new Set,Ut=window.matchMedia("(prefers-reduced-motion: reduce)");let yt=!1;const Ct=document.createElement("canvas");Ct.width=Ct.height=1;const Mt=Ct.getContext("2d",{willReadFrequently:!0}),Jt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,St=new Map,Qt=t=>{if(!Mt)return[1,1,1,1];const a=Jt.test(t)&&!/currentcolor/i.test(t),s=a?St.get(t):void 0;if(s)return[s[0],s[1],s[2],s[3]];const r=document.createElement("span");r.style.color=t,document.body.appendChild(r);const p=getComputedStyle(r).color;r.remove(),Mt.clearRect(0,0,1,1),Mt.fillStyle=p,Mt.fillRect(0,0,1,1);const[c,n,S,L]=Mt.getImageData(0,0,1,1).data;return a&&(St.size>400&&St.clear(),St.set(t,[c/255,n/255,S/255,L/255])),[c/255,n/255,S/255,L/255]},m={x:0,y:0,active:!1,moved:!1,mix:0},C={x:0,y:0,over:null,id:-1},N=new Map;let O=!1;const z=t=>t.canvas.parentElement,Be=t=>!!t.blob&&Math.abs(C.x-(t.sx-t.bodyX+t.blob.x))<=t.blob.hx&&Math.abs(C.y-(t.sy+t.blob.y))<=t.blob.hy,ie=(t,a)=>{if((Math.abs(C.x-a.sx)>a.hx||Math.abs(C.y-a.sy)>a.hy)&&!Be(a))return!1;if(a.free)return!0;const s=z(t);return!!s&&C.over instanceof Node&&s.contains(C.over)&&!s.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Me=t=>{const a=z(t);for(const[s,r]of N){const p=z(s);if(s!==t&&!r.free&&s.visible&&a&&p&&p!==a&&a.contains(p)&&ie(s,r))return!1}return!0},Ae=(t,a,s)=>{const r=N.get(t);if(!r)return!1;const p=r.press||r.key,c=p?nt.press:0;if(s){const n=r.glow.x!==c;return r.glow.x=c,r.glow.v=0,n}return Ve(r.glow,c,p?{omega:2*Math.PI/Math.max(nt.rise,.01),zeta:j(1-nt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(nt.fade,.01),zeta:1},a)},qe=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Se=new Map,Xe=(t,a=!1)=>{if(a)return{...Xe(t),...fn};if(t<=0)return jt;if(t>=1)return Lo;const s={...jt};for(const r of Object.keys(s))s[r]=Ue(jt[r],Lo[r],t);return s},_e=(t,a,s,r,p,c=!1,n=!1)=>{const S=z(t);if(!S)return null;let L=Se.get(t);L||Se.set(t,L={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const P=S.getBoundingClientRect();L.glow.x<.08&&(L.spread.x=L.spread.v=0),L.x=a===void 0?0:j(a-(P.left+P.width/2),-P.width/2,P.width/2),L.y=s===void 0?0:j(s-(P.top+P.height/2),-P.height/2,P.height/2),L.choice=!!r,L.halo=c,L.brief=n,L.height=(r??p??S).offsetHeight,L.small=r?0:1-go(2,2.4,(p??S).offsetWidth/Math.max(L.height,1));const U=Xe(L.small,L.brief);return L.level=Math.min(Math.max(L.glow.x,0)+(r?U.select:1),U.stack),L.hold=U.hold,me(),L},Tt=(t,a,s)=>{const r=Se.get(t);if(!r)return!1;if(s){const P=r.glow.x!==0;return r.glow.x=r.glow.v=r.spread.x=r.spread.v=r.hold=0,P}const p=r.by!==-1||r.key||r.hold>0,c=r.hold>0;r.hold=Math.max(0,r.hold-a);const n=Xe(r.small,r.brief),S=Ve(r.glow,p?r.level:0,{omega:p?n.riseSpeed:n.fadeSpeed,zeta:1},a),L=Ve(r.spread,p||r.glow.x>.004?1:0,{omega:n.spreadSpeed,zeta:1},a);return c||S||L&&r.glow.x>.004},rt=t=>{const a=Se.get(t);if(!a||a.glow.x<=.004)return;const s=Xe(a.small,a.brief),r=Math.max(.5,t.grow??1),p=j(a.spread.x),c=a.choice?s.selectReach+s.selectSpread*p:s.reach+s.spread*p;return{x:a.x/r,y:a.y/r,r:a.height*c,amount:Math.max(0,a.glow.x)*s.amount,blob:1,halo:a.halo?{around:"body",amount:s.halo}:void 0}},Ce=new Map,ft=t=>{let a=Ce.get(t);return a||Ce.set(t,a={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),a},ot=(t,a)=>{const s=t.getBoundingClientRect();return{x:s.left+s.width/2-a.x.x,y:s.top+s.height/2-a.y.x}},at=(t,a)=>{a.by=null,t.held=!1},Zt=(t,a,s)=>{const r=Ce.get(t);if(!r&&t.grow===void 0)return!1;const p=z(t);if(!p)return!1;const c=r??ft(t);c.by&&t.pull!==!0&&at(t,c);let n=1,S=1,L=!1;if(s)c.x.x=c.x.v=c.y.x=c.y.v=c.driftX=c.driftY=0;else if(c.by||c.x.x!==0||c.y.x!==0||c.x.v!==0||c.y.v!==0||c.driftX!==0||c.driftY!==0){const xe=Math.max(p.offsetWidth,1),fe=Math.max(p.offsetHeight,1),De=Math.max(xe,fe),we=De<=ye.smallUntil;let ve=0,Te=0;const q=c.by;if(q){const Re=ot(p,c),At=we?q.nowX-q.x-(Re.x-q.cx):q.nowX-j(q.nowX,Re.x-xe/2,Re.x+xe/2),Ft=we?q.nowY-q.y-(Re.y-q.cy):q.nowY-j(q.nowY,Re.y-fe/2,Re.y+fe/2),Gt=we?ye.smallReach+ye.smallReachPerPx*De:Math.min(ye.reachMax,ye.reach+ye.reachPerPx*De);ve=ka(At,Gt,ye.resistance),Te=ka(Ft,Gt,ye.resistance),a>0&&(c.driftX+=((Re.x-q.lastX)/a-c.driftX)*Math.min(1,a*ye.driftIn),c.driftY+=((Re.y-q.lastY)/a-c.driftY)*Math.min(1,a*ye.driftIn)),q.lastX=Re.x,q.lastY=Re.y}else c.driftX=Math.abs(c.driftX)<1?0:c.driftX*Math.exp(-a*ye.driftOut),c.driftY=Math.abs(c.driftY)<1?0:c.driftY*Math.exp(-a*ye.driftOut);const pt=q?{omega:2*Math.PI/(ye.follow+ye.followPerPx*q.size),zeta:1}:{omega:2*Math.PI/ye.release,zeta:1-ye.releaseBounce},He=Ve(c.x,ve,pt,a),mt=Ve(c.y,Te,pt,a),io=we?ye.smallStretchMax:ye.stretchMax,ze=(Re,At,Ft)=>Math.min(io,ye.stretch*Math.abs(Re.x)/At+ye.stretchPerSpeed*Math.abs(Re.v)+ye.stretchPerDrift*Math.abs(Ft)),it=ze(c.x,xe,c.driftX),Wt=ze(c.y,fe,c.driftY);n=(1+it)/Math.sqrt(1+Wt),S=(1+Wt)/Math.sqrt(1+it),L=!!q||He||mt||c.driftX!==0||c.driftY!==0}const P=Math.abs(c.x.x)>.01||Math.abs(c.y.x)>.01,U=`${c.x.x.toFixed(3)}px`,F=`${c.y.x.toFixed(3)}px`,T=P?c.own?`calc(${c.own[0]} + ${U}) calc(${c.own[1]??"0px"} + ${F})`:`${U} ${F}`:"",k=t.grow??1,D=Math.abs(n-1)<1e-4&&Math.abs(S-1)<1e-4,_=D?k===1?"":k.toFixed(4):`${(k*n).toFixed(5)} ${(k*S).toFixed(5)}`;(T!==c.moved||_!==c.scaled)&&(L=!0),T!==c.moved&&(p.style.translate=c.moved=T),_!==c.scaled&&(p.style.scale=c.scaled=_);const de=t.pulled??(t.pulled={x:0,y:0,sx:1,sy:1});return de.x=P?c.x.x:0,de.y=P?c.y.x:0,de.sx=D?1:n,de.sy=D?1:S,L},Po=t=>{const a=m.x-t.screenX,s=m.y-t.screenY,r=Math.hypot(a,s),p=t.cursorLight?m.mix:0;return{aim:p>0&&r>.5?Math.round(Math.atan2(s,a)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:p}},Io=(t,a)=>{const s=a.pointerLight!==!1?j(t.glow.x):0;if(s<=0)return null;const r=.2126*a.surface[0]+.7152*a.surface[1]+.0722*a.surface[2],p=t.onBlob&&t.blob?Math.max(t.blob.hx,t.blob.hy):Math.max(a.hx,a.hy),c=j(nt.size*2*p,nt.sizeMin,Math.max(nt.sizeMin,nt.sizeMax));return[t.x,t.y,c,s*j(Ue(nt.strengthDark,nt.strength,go(.25,.6,r)))]},eo=4,Do=Array.from({length:eo},(t,a)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(s=>`${s}[${a}]`)),Oa=Array.from({length:eo},(t,a)=>`uNearPair[${a}]`),Lt=Do[0].length*4+2,xo=t=>{var a;return t.refraction?t.strength*Math.max(0,((a=t.tune)==null?void 0:a.mirror)??1)*j((1-t.refraction.frost)/.4):0},Ua=t=>{const a=t.reflection?j(t.reflection.height*te.reach,te.reachMin,Math.max(te.reachMin,te.reachMax)):0;return{deep:Math.max(.01,te.depth)*Math.max(1,Math.min(t.hx,t.hy,a||1/0)),reach:xo(t)>0&&t.reflection?a:0,soft:Math.max(0,te.soft)*a}},gt=new Map;let vo=new Set,to=!1;const Xa=(t,a)=>{const s=z(t);if(!s||!a||a.width<2||a.height<2)return null;const r=a.scale&&a.scale>0?a.scale:1,p=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)),c=a.refraction?(a.band??0)*a.unit:0;return{v:t,m:a,host:s,g:r,sx:a.screenX,sy:a.screenY,x:a.screenX+a.bodyX*r,y:a.screenY,hx:Math.max(a.hx,.5*a.unit)*r,hy:Math.max(a.hy,.5*a.unit)*r,r:p*r,fr:Math.min(Math.max(p,c),Math.max(0,Math.min(a.hx,a.hy)-.5))*r,rest:pn*a.unit*r,du:a.unit*r}},zo=t=>Number.parseInt(getComputedStyle(t).zIndex)||0,_a=(t,a,s,r,p)=>{const c=1/t.du,n=a.m,S=n.refraction,L=n.border?Math.max(0,n.borderWidth??1):0,P=n.border??n.color;p.push((a.x-t.sx)*c,(a.y-t.sy)*c,a.hx*c,a.hy*c),p.push(a.r*c,a.fr*c,Math.max(s*c,.001),Math.max(n.bevel,2)*a.du*c),p.push(n.color[0],n.color[1],n.color[2],S?j(S.frost):0),p.push(P[0],P[1],P[2],L>0?j(n.borderAlpha??1):0),p.push(((S==null?void 0:S.refract)??0)*a.du*c,S?1:0,L*a.g*c,Po(n).aim),p.push(n.shadow*n.strength,n.shadowSoftness*a.du*c,n.shadowOffset*a.du*c,a.du*c);const U=Ua(n),F=xo(t.m);p.push(U.deep*a.g*c,U.reach*a.g*c,U.soft*a.g*c,F>0?xo(n)/F:0);const T=n.glow??rt(a.v);T?p.push((a.sx+T.x*a.g-t.sx)*c,(a.sy+T.y*a.g-t.sy)*c,T.r*a.g*c,Math.max(0,T.amount)):p.push(0,0,1,0);const k=N.get(a.v),D=k?Io(k,n):null;D?p.push((a.sx+D[0]*a.g-t.sx)*c,(a.sy+D[1]*a.g-t.sy)*c,D[2]*a.g*c,D[3]):p.push(0,0,1,0);const[_,de]=[zo(t.host),zo(a.host)];p.push((_!==de?de>_:t.host.compareDocumentPosition(a.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,r)},Wa=t=>{const a=[],s=new Set;for(const n of ke){if(n.button!==!0||!n.visible)continue;s.add(n);let S=t.get(n);S===void 0&&t.set(n,S=n.lens(!1));const L=Xa(n,S);L&&a.push(L)}vo=s;const r=new Set,p=new Set,c=new Set;for(const n of a){const S=[];for(const T of a){if(T===n||n.host.contains(T.host)||T.host.contains(n.host))continue;const k=gn(Math.min(n.rest,T.rest));if(k<=0)continue;const D=Math.max(Math.abs(T.x-n.x)-n.hx-T.hx,Math.abs(T.y-n.y)-n.hy-T.hy),_=k*(1-go(.5,1,D/k));_>.05&&S.push({b:T,gap:D,k:_,join:(1-go(k/4,k/2,D))*j(xt.light)})}S.sort((T,k)=>T.gap-k.gap);const L=[],P=[];for(const{b:T,k,join:D}of S.slice(0,eo))_a(n,T,k,D,L),P.push(T.host);const U=gt.get(n.v);(((U==null?void 0:U.length)??0)!==L.length||L.some((T,k)=>T!==U[k]))&&r.add(n.v),L.length?(gt.set(n.v,L),c.add(n.v)):gt.delete(n.v);const F=n.v.near??[];(F.length!==P.length||P.some(T=>!F.includes(T)))&&(n.v.near=P.length?P:void 0,p.add(n.v))}for(const n of[...gt.keys()])c.has(n)||(gt.delete(n),r.add(n));return{changed:r,regrouped:p}},bo={grain:32,most:.85},Ga=(t,a,s,r,p,c)=>{var De,we;const n=a.refraction;if(!(n!=null&&n.part)||c||(n.blur??0)>0||(n.radial??0)>0||n.bezel&&n.bezel.depth>0||n.magnify<=-1||a.blob||a.droplet&&a.droplet.r>0||(De=a.droplets)!=null&&De.length||t.button===!0&&xt.on&&((we=gt.get(t))!=null&&we.length))return null;const S=a.unit,L=n.magnify>=0?1:1/(1+n.magnify),P=Math.max(a.hx,S/2)+2,U=Math.max(a.hy,S/2)+2,F=Math.abs(n.refract)*(1+.35*Math.abs(n.dispersion))*S,T=Math.max(n.blurCenter,n.blurEdge)+Math.log2(Math.max(S*s/2.27,.001)),k=2**(Math.ceil(Math.max(T,0))+2)+4,D=(ve,Te,q)=>{const pt=Math.max(0,Math.floor(j(ve*s,0,q)-k)),He=Math.min(q,Math.ceil(j(Te*s,0,q)+k)),mt=Math.min(q,Math.ceil((He-pt)/bo.grain)*bo.grain);return[Math.max(0,Math.min(pt,q-mt)),mt]},[_,de]=D(a.cx+Math.min(0,L*(a.bodyX-P))-F,a.cx+Math.max(0,L*(a.bodyX+P))+F,r),[xe,fe]=D(a.cy-L*U-F,a.cy+L*U+F,p);return de*fe<bo.most*r*p?{x:_,y:xe,w:de,h:fe}:null},$a=(t,a)=>!t||!!a&&t.x<=a.x&&t.y<=a.y&&t.x+t.w>=a.x+a.w&&t.y+t.h>=a.y+a.h,Xt={pad:3,most:.85},Ha=(t,a,s,r,p,c)=>{var De;if(p||c||t.blob||t.droplet&&t.droplet.r>0||(De=t.droplets)!=null&&De.length)return null;const n=t.unit,S=Math.max(t.hx/n,.5),L=Math.max(t.hy/n,.5);let P=S,U=L,F=L;if(t.shadow*t.strength>0){const we=t.shadowSoftness,ve=t.shadowOffset;if(!(we>0)||!Number.isFinite(ve))return null;P=S+1.5*we,U=L+Math.max(0,we-ve,1.5*we-1.6*ve),F=L+Math.max(0,we+ve,1.5*we+1.6*ve)}const T=n*a,k=(t.cx+t.bodyX)/n,D=t.cy/n,_=Math.max(0,Math.floor((k-P)*T)-Xt.pad),de=Math.min(s,Math.ceil((k+P)*T)+Xt.pad),xe=Math.max(0,Math.floor((D-U)*T)-Xt.pad),fe=Math.min(r,Math.ceil((D+F)*T)+Xt.pad);return de>_&&fe>xe&&(de-_)*(fe-xe)<Xt.most*s*r?{x:_,y:xe,w:de-_,h:fe-xe}:null},yo=(t,a,s,r,p=!1,c=!1)=>{var ta,oa,aa,na,sa,ra,ia,la,ca,ha,ua,da,fa,ga;const n=r!==void 0?r:t.lens(a);let S=Bt.get(t);if(S||Bt.set(t,S={sent:[],box:""}),!n||n.width<2||n.height<2){t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height),S.sent.length=0;return}const L=`${n.left}|${n.top}|${n.width}|${n.height}`;if(L!==S.box){S.box=L;const w=t.canvas.style;w.left=`${n.left}px`,w.top=`${n.top}px`,w.width=`${n.width}px`,w.height=`${n.height}px`}const P=Math.min(window.devicePixelRatio||1,2),U=Math.max(2,Math.round(n.width*P)),F=Math.max(2,Math.round(n.height*P));(t.canvas.width!==U||t.canvas.height!==F)&&(t.canvas.width=U,t.canvas.height=F,S.sent.length=0);const T=n.unit,k=n.refraction;let D=!0,_,de;const xe=!!k&&k.paint.length>1,fe=G(n,P),De=k!=null&&k.part?Ga(t,n,P,U,F,fe):null;if(k){_=A.get(t),_||A.set(t,_={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});const w=performance.now(),Fe=_.w===U&&_.h===F&&_.skip===fe,Le=$a(_.held,De);m.active&&Math.abs(m.x-n.screenX)<=n.width/2+kt.reach&&Math.abs(m.y-n.screenY)<=n.height/2+kt.reach&&(_.near=w);const We=c&&w-_.near>kt.after;if(D=!s&&Fe&&Le&&(p||We||w-_.at<tt),!D){const Ze=fe?Math.max(2,Math.ceil(U/2**fe)):U,et=fe?Math.max(2,Math.ceil(F/2**fe)):F,be=x(Ze,et,xe?U:0,xe?F:0);be.back.ctx.setTransform(1,0,0,1,0,0),be.back.ctx.clearRect(0,0,Ze,et),fe?be.back.ctx.setTransform(Ze/n.width,0,0,et/n.height,0,0):be.back.ctx.setTransform(P,0,0,P,0,0),xe&&be.front&&(be.front.ctx.setTransform(1,0,0,1,0,0),be.front.ctx.clearRect(0,0,U,F),be.front.ctx.setTransform(P,0,0,P,0,0)),D=k.paint(be.back.ctx,(be.front??I).ctx)===!1&&Fe&&Le,D||(de=be,_.w=U,_.h=F,_.skip=fe,_.at=w)}}Ge.length=Qe.length=dt.length=0;const we=k?j((1-k.frost)/.4):0,ve=n.strength*Math.max(0,((ta=n.tune)==null?void 0:ta.mirror)??1)*we,Te=ve>.001?n.reflection:void 0;if(a&&n.reflection&&!Te){const w=Q.get(t);w&&(w.due=!0)}let q,pt=!1,He,mt=-1;if(Te){let w=Q.get(t);w||(K(),Q.set(t,w={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),He=w;const Fe=w,Le=j(Te.height*te.reach,te.reachMin,Math.max(te.reachMin,te.reachMax)),We=Math.max(2,Math.ceil((n.width+2*Le)*le)),Ze=Math.max(2,Math.ceil((n.height+2*Le)*le)),et=performance.now();if((a||Te.live&&s||w.w!==We||w.h!==Ze||w.reach!==Le)&&(w.due=!0),!(w.due&&w.w&&t.around==="moving"&&!Te.live)){if(w.due&&w.w&&Ye&&!Te.live&&et-w.at<Ke)w.busy=!0;else if(w.due&&w.w&&et-w.at<Pe)w.timer||(w.timer=window.setTimeout(()=>{Fe.timer=0,Q.get(t)===Fe&&(t.repaint=!0,me())},Pe-(et-w.at)));else if(w.due){w.due=!1,(ae.canvas.width!==We||ae.canvas.height!==Ze)&&(ae.canvas.width=We,ae.canvas.height=Ze);const be=ae.ctx;be.setTransform(1,0,0,1,0,0),be.clearRect(0,0,We,Ze),be.setTransform(le,0,0,le,Le*le,Le*le),Te.paint(be,Le),q=w,w.since&&et-w.since>=w.over&&ee(w);const pa=Math.max(0,Te.live?Math.min(te.fade,Pe):te.fade),ma=w.pic.tex!==null&&w.w===We&&w.h===Ze&&w.reach===Le,Ro=pa>0?V(ae.canvas):null;ma&&Ro&&w.glance&&Ee(Ro,w.glance)&&K()?(pt=!0,w.since=et,w.over=pa,w.even=!!Te.live,w.dx=(n.left-w.left)*le/We,w.dy=-(n.top-w.top)*le/Ze):ma||(w.since=0),w.glance=Ro,w.w=We,w.h=Ze,w.at=et,w.left=n.left,w.top=n.top,w.reach=Le,Z.push(w),D=!1}}if(w.since){D=!1;const be=(et-w.since)/w.over;mt=be>=1?1:w.even?be:.5-.5*Math.cos(Math.PI*be),be<1&&pe.add(t)}R("uAroundBox",(w.left-n.left-w.reach)/T,(w.top-n.top-w.reach)/T,w.w/le/T,w.h/le/T),R("uAroundScale",le*T),R("uReach",Le/T)}else R("uAroundBox",0,0,1,1),R("uAroundScale",1),R("uReach",0);R("uTextured",k?1:0),R("uRefract",(k==null?void 0:k.refract)??0),R("uMag",(k==null?void 0:k.magnify)??0),R("uDisp",(k==null?void 0:k.dispersion)??0),R("uBlurCenter",(k==null?void 0:k.blurCenter)??0),R("uBlurEdge",(k==null?void 0:k.blurEdge)??0),R("uBlurShift",Math.log2(Math.max(T*P/2.27,.001))),R("uFrost",(k==null?void 0:k.frost)??0),R("uBackSkip",fe),R("uFrostBlur",Math.max(0,(k==null?void 0:k.blur)??0)/T),R("uFrostMix",j((k==null?void 0:k.blurMix)??1));const io=Math.max(0,(k==null?void 0:k.radial)??0);R("uRadial",io*window.innerWidth/T,io*window.innerHeight/T);const ze=k!=null&&k.bezel&&k.bezel.depth>0?k.bezel:void 0;R("uBezel",ze?ze.depth/T:0,ze?ze.bend/T:0,ze?j(ze.zoom??1,.25,8):1,ze?Math.max(0,ze.split??0):0),R("uBezelShine",ze?j(ze.shine??0):0),R("uCssPx",1/T),R("uSize",U,F),R("uRoom",Math.max(0,((oa=n.room)==null?void 0:oa.x)??0)*P,Math.max(0,((aa=n.room)==null?void 0:aa.top)??0)*P),R("uUnit",T*P),R("uDevicePx",1/(T*P)),R("uCenter",n.cx/T,n.cy/T),R("uHalf",Math.max(n.hx/T,.5),Math.max(n.hy/T,.5));const it=Math.max(0,Math.min(n.radius,n.hx-.5,n.hy-.5)/T);R("uRadius",it);const Wt=k?ze?ze.depth/T:n.band??0:0;R("uBand",Wt);const Re=w=>Math.min(Math.max(w,Wt),Math.max(0,(Math.min(n.hx,n.hy)-.5)/T));R("uFieldRadius",Re(it));const[At,Ft,Gt,jo]=n.corners?n.corners.map(w=>Math.max(0,Math.min(w,n.hx-.5,n.hy-.5)/T)):[it,it,it,it];R("uCorners",At,Ft,Gt,jo),R("uFieldCorners",Re(At),Re(Ft),Re(Gt),Re(jo)),R("uBodyX",n.bodyX/T),R("uDrop",(((na=n.droplet)==null?void 0:na.x)??0)/T,(((sa=n.droplet)==null?void 0:sa.r)??0)/T,(((ra=n.droplet)==null?void 0:ra.k)??0)/T);const Nt=n.droplets,Vo=Nt?Math.min(Ba.length,Nt.length):0;R("uDropCount",Vo);for(let w=0;w<Vo;w++)R(Ba[w],Nt[w].x/T,Nt[w].y/T,Nt[w].r/T,Nt[w].k/T);const $=n.blob;R("uBlob",(($==null?void 0:$.x)??0)/T,(($==null?void 0:$.y)??0)/T,(($==null?void 0:$.hx)??0)/T,(($==null?void 0:$.hy)??0)/T),R("uBlobShape",(($==null?void 0:$.r)??0)/T,(($==null?void 0:$.k)??0)/T),R("uBlobNeck",(((ia=$==null?void 0:$.neck)==null?void 0:ia.x)??0)/T,(((la=$==null?void 0:$.neck)==null?void 0:la.w)??0)/T),R("uBlobFade",((ca=$==null?void 0:$.fade)==null?void 0:ca.amount)??0,((ha=$==null?void 0:$.fade)==null?void 0:ha.reach)??.5);const re=$==null?void 0:$.material;R("uBlobMat",j((re==null?void 0:re.frost)??0),Math.max(0,(re==null?void 0:re.blur)??0)/T,Math.max(.05,(re==null?void 0:re.bendCurve)??1.6),.35*Math.max(.05,(re==null?void 0:re.bendDepth)??1)),R("uBlobLine",Math.max(0,(re==null?void 0:re.borderWidth)??0)/T,j((re==null?void 0:re.borderAlpha)??0),re?1:0,j((re==null?void 0:re.borderShade)??1));const So=(re==null?void 0:re.color)??n.color;R("uBlobLook",So[0],So[1],So[2],Math.max(0,(re==null?void 0:re.saturation)??((ua=n.tune)==null?void 0:ua.saturation)??1)),R("uBevel",Math.max(n.bevel,2));const je=n.tune??{};R("uRim",.55*n.strength*(je.rim??1)),R("uCaustic",.08*n.strength*(je.caustic??1)),R("uInner",.1*n.strength*(je.inner??1)),R("uTopRefl",.3*n.strength*(je.reflection??1)),R("uTopBase",.02*n.strength*(je.reflection??1)),R("uRimWidth",Math.max(.05,je.rimWidth??1)),R("uFresnel",.02*(je.fresnel??1));const Ko=n.reflection?j(n.reflection.height*te.reach,te.reachMin,Math.max(te.reachMin,te.reachMax)):0,qa=Math.max(.01,te.depth)*Math.max(1,Math.min(n.hx,n.hy,Ko||1/0))/T;R("uMirror",j(te.line)*ve,te.band*ve,qa,j(te.dim)),R("uSoft",Math.max(0,te.soft)*Ko/T);const To=Math.max(te.near+te.mid+te.far,.001);R("uSeen",te.near/To,te.mid/To,te.far/To,Math.max(0,te.gain)),R("uBounce",Math.max(0,te.bounce),j(te.tint)*we),R("uFall",Math.max(.05,te.fall)),R("uUnder",Math.max(0,te.under),Math.max(te.under+.001,te.underFull)),R("uBendCurve",Math.max(.05,je.bendCurve??1.6)),R("uEdgeBand",.35*Math.max(.05,je.bendDepth??1)),R("uSaturation",Math.max(0,je.saturation??1)),R("uFrostEdge",Math.max(.05,je.frostEdge??1)),R("uShadow",n.shadow*n.strength),R("uShadowSoft",n.shadowSoftness),R("uShadowOffset",n.shadowOffset),R("uShadowFlush",n.shadowFlush?1:0),R("uSurface",...n.surface),R("uColor",...n.color),R("uEdgeClear",n.edgeClear),R("uBorder",...n.border??n.color);const Eo=n.outline&&n.outline.alpha>0?Math.max(0,n.outline.width):0;R("uBorderWidth",n.border?(Math.max(0,n.borderWidth??1)+Eo)/T:0),R("uOutline",...((da=n.outline)==null?void 0:da.color)??n.color,Eo?j(n.outline.alpha):0),R("uOutlineWidth",Eo/T),R("uBorderAlpha",j(n.borderAlpha??1));const{aim:Jo,mix:ja}=Po(n);R("uLightDir",Math.cos(Jo),Math.sin(Jo)),R("uLightMix",ja);const ue=n.glow??rt(t);R("uGlow",((ue==null?void 0:ue.x)??0)/T,((ue==null?void 0:ue.y)??0)/T,((ue==null?void 0:ue.r)??0)/T,Math.max(0,(ue==null?void 0:ue.amount)??0)),R("uGlowHalo",ue!=null&&ue.halo?ue.halo.around==="blob"&&$?2:1:0,j(((fa=ue==null?void 0:ue.halo)==null?void 0:fa.amount)??0)),R("uGlowBlob",j((ue==null?void 0:ue.blob)??1));let ge=N.get(t);const Et=n.lightOf&&n.lightOf!==t?N.get(n.lightOf):void 0;if(Et)ge={...Et,x:Et.x+Et.sx-Et.bodyX-n.screenX,y:Et.y+Et.sy-n.screenY};else if(n.pointerLight!==!1){if(!ge){const Fe=z(t);ge={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Fe&&getComputedStyle(Fe).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},N.set(t,ge)}ge.sx=n.screenX+n.bodyX,ge.sy=n.screenY,ge.hx=n.hx,ge.hy=n.hy,ge.bodyX=n.bodyX,ge.blob=$?{x:$.x,y:$.y,hx:$.hx,hy:$.hy}:null;const w=ge.press||C.id!==-1&&ie(t,ge)&&Me(t);w!==ge.press&&(O=!0,w&&(ge.x=C.x-n.screenX,ge.y=C.y-n.screenY,ge.onBlob=Be(ge)&&(Math.abs(C.x-ge.sx)>ge.hx||Math.abs(C.y-ge.sy)>ge.hy))),ge.press=w}const $t=ge?Io(ge,n):null;$t?R("uLight",$t[0]/T,$t[1]/T,$t[2]/T,$t[3]):R("uLight",0,0,1,0);const wt=t.button===!0&&xt.on?gt.get(t):void 0,lo=wt?Math.min(eo,wt.length/Lt):0;R("uNearCount",lo),lo&&R("uNearFade",Math.max(.01,xt.lightFade));for(let w=0;w<lo;w++){const Fe=Do[w];for(let Le=0;Le<Fe.length;Le++){const We=w*Lt+Le*4;R(Fe[Le],wt[We],wt[We+1],wt[We+2],wt[We+3])}R(Oa[w],wt[w*Lt+Lt-2],wt[w*Lt+Lt-1])}if(D&&S.sent.length===Ge.length&&Ge.every((w,Fe)=>w===S.sent[Fe]))return;S.sent=Ge.slice(),(o.width<U||o.height<F)&&(o.width=Math.max(o.width,U),o.height=Math.max(o.height,F)),e.viewport(0,0,U,F),e.activeTexture(e.TEXTURE0),_&&de?_.held=y(_.back,de.back.canvas,!0,De):e.bindTexture(e.TEXTURE_2D,(_==null?void 0:_.back.tex)??Je.back),e.activeTexture(e.TEXTURE1),_&&(de!=null&&de.front)&&xe?y(_.front,de.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,xe&&(_==null?void 0:_.front.tex)||Je.front),q&&pt?([q.pic,q.was]=[q.was,q.pic],e.activeTexture(e.TEXTURE5),y(q.next,ae.canvas,!0)):q&&(e.activeTexture(q.since?e.TEXTURE5:e.TEXTURE2),y(q.since?q.next:q.pic,ae.canvas,!0)),He!=null&&He.since&&(mt>=1?ee(He):Ne(He,mt,U,F)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,(He==null?void 0:He.pic.tex)||Je.back),Kt();const Qo=k&&!($!=null&&$.material)?Math.max(0,k.blur??0)*Math.min(1,Math.max(.05,je.frostEdge??1))*P:0,lt=Qo>=vt.sigma&&4*n.hx*n.hy*P*P>=vt.area?Math.min(vt.most,Math.floor(Qo/vt.texel)):0,Zo=lt>=2?Math.ceil(U/lt)+1:0,ea=lt>=2?Math.ceil(F/lt)+1:0;if(lt>=2&&Vt(Zo,ea)){const w=1/(lt*he.w),Fe=1/(lt*he.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Je.front),e.bindFramebuffer(e.FRAMEBUFFER,he.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Zo,ea),e.uniform4f(Ie,1,lt,w,Fe),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,U,F),e.bindTexture(e.TEXTURE_2D,he.tex),e.uniform4f(Ie,2,lt,w,Fe),st=2}else st&&(e.uniform4f(Ie,0,1,0,0),st=0);const Oe=Ha(n,P,U,F,lo,!!(ue!=null&&ue.halo));Oe&&(e.enable(e.SCISSOR_TEST),e.scissor(Oe.x,F-Oe.y-Oe.h,Oe.w,Oe.h)),e.drawArrays(e.TRIANGLES,0,3),t.ctx.clearRect(0,0,U,F),Oe?(e.disable(e.SCISSOR_TEST),t.ctx.drawImage(o,Oe.x,o.height-F+Oe.y,Oe.w,Oe.h,Oe.x,Oe.y,Oe.w,Oe.h)):t.ctx.drawImage(o,0,o.height-F,U,F,0,0,U,F),(ga=t.drawn)==null||ga.call(t)},_t=new Set,Oo=t=>{let a=!1;for(const s of[..._t])s(t)?a=!0:_t.delete(s);return a};let oo=!1,ao=0;const Uo=t=>{const a=ao?Math.min((t-ao)/1e3,.03333333333333333):.016666666666666666;ao=t,oo=Oo(a),oo?requestAnimationFrame(Uo):ao=0},Xo=()=>{oo||!_t.size||(oo=!0,requestAnimationFrame(Uo))};let no=0,so=0;const Ya=t=>{if(no=0,yt)return;const a=so?Math.min((t-so)/1e3,1/30):1/60;so=t;const s=Ut.matches,r=m.active&&!s?1:0,p=m.mix;m.mix+=(r-m.mix)*Math.min(1,a*6),Math.abs(m.mix-r)<.002&&(m.mix=r);const c=m.moved||m.mix!==p;m.moved=!1;let n=m.mix!==r;Ye=ut||n,Oo(a)&&(n=Ye=!0);const S=[];let L=!1,P=!1,U=to;to=!1;for(const F of ke){const T=F.step(a,s),k=Zt(F,a,s),D=T||k,_=Ae(F,a,s),de=Tt(F,a,s),xe=_||de;(D||xe)&&(n=Ye=!0);const fe=F.button===!0;fe&&F.visible!==vo.has(F)&&(U=!0);let De=pe.delete(F);if(!F.visible)continue;const we=F.repaint===!0;if(F.around==="changed"){const ve=Q.get(F);ve&&L?P=!0:(F.around=void 0,ve&&(L=De=ve.due=!0))}if(D||xe||F.dirty||we||c||De){const ve=!(D||xe||F.dirty||we||c),Te=F.dirty;F.dirty=!1,F.repaint=!1;const q=!(D||xe||Te||we);fe?S.push({v:F,refresh:Te,repaint:D||Te||we,kept:ve,lightOnly:q}):yo(F,Te,D||Te||we,void 0,ve,q)}}if(S.length||U){const F=new Map;for(const D of S)F.set(D.v,D.v.lens(D.refresh));const{changed:T,regrouped:k}=Wa(F);for(const D of S)yo(D.v,D.refresh,D.repaint||k.has(D.v),F.get(D.v),D.kept,D.lightOnly&&!T.has(D.v)&&!k.has(D.v));for(const D of T)D.visible&&!S.some(_=>_.v===D)&&yo(D,!1,k.has(D),F.get(D))}if(O&&(n=!0),O=!1,n)for(const F of Z)F.busy=!0;if(Z.length=0,ut=n,n)me();else{no||(so=0);let F=!1;for(const[T,k]of Q)k.busy&&(k.busy=!1,k.due=!0,k.at=0,T.repaint=!0,F=!0);F&&me()}(pe.size||P)&&me()},me=()=>{!no&&!yt&&(no=requestAnimationFrame(Ya))},ro=()=>{for(const t of ke)t.dirty=!0;me()},_o=120,$e={at:0,timer:0,boxes:new Set,beside:new Set},Wo=()=>{const t=_o-(performance.now()-$e.at);if(t>1){$e.timer=window.setTimeout(Wo,t);return}$e.timer=0,$e.boxes.clear();let a=!1;for(const s of $e.beside)ke.has(s)&&(s.around="changed",a=!0);$e.beside.clear(),a&&me()};window.addEventListener("scroll",t=>{const a=t.target instanceof Element?t.target:null;if(!(!a||!Q.size)){if(!$e.boxes.has(a)){$e.boxes.add(a);let s;for(const[r,p]of Q){if(!r.visible||!p.w||$e.beside.has(r)||a.contains(r.canvas))continue;s??(s=a.getBoundingClientRect());const c=r.canvas.getBoundingClientRect();s.right>c.left-p.reach&&s.left<c.right+p.reach&&s.bottom>c.top-p.reach&&s.top<c.bottom+p.reach&&($e.beside.add(r),r.around="moving")}}$e.at=t.timeStamp,$e.timer||($e.timer=window.setTimeout(Wo,_o))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(m.x=t.clientX,m.y=t.clientY,m.active=!0,m.moved=!0,me())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{m.active=!1,m.moved=!0,me()}),window.addEventListener("pointerdown",t=>{var c;if(t.button!==0||Ut.matches||!(t.target instanceof Node)||Co.has(t))return;let a=null,s=null;for(const n of ke){const S=z(n);if(!(n.pull!==!0||!S||!S.contains(t.target)||S.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if((c=Ce.get(n))!=null&&c.by)return;(!s||s.contains(S))&&(a=n,s=S)}}if(!a||!s)return;const r=ft(a);if(!r.moved){const n=getComputedStyle(s).translate;r.own=!n||n==="none"?null:n.split(" ")}const p=ot(s,r);r.by={id:t.pointerId,x:t.clientX,y:t.clientY,nowX:t.clientX,nowY:t.clientY,cx:p.x,cy:p.y,lastX:p.x,lastY:p.y,size:Math.max(s.offsetWidth,s.offsetHeight)},r.driftX=r.driftY=0,a.held=!0,me()},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{var a;for(const s of Ce.values())((a=s.by)==null?void 0:a.id)===t.pointerId&&(s.by.nowX=t.clientX,s.by.nowY=t.clientY,me())},{passive:!0,capture:!0});const Go=t=>{var a;for(const[s,r]of Ce)((a=r.by)==null?void 0:a.id)===t.pointerId&&(at(s,r),me())};window.addEventListener("pointerup",Go,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Go,{passive:!0,capture:!0});const Mo=()=>{m.moved=!0,me()};window.addEventListener("pointermove",t=>{t.pointerId===C.id&&(C.x=t.clientX,C.y=t.clientY,C.over=t.target,Mo())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{t.button!==0||Co.has(t)||(C.x=t.clientX,C.y=t.clientY,C.over=t.target,C.id=t.pointerId,Mo())},{passive:!0,capture:!0});const $o=t=>{if(t.pointerId===C.id){C.id=-1;for(const a of N.values())a.press=!1;Mo()}};window.addEventListener("pointerup",$o,{passive:!0,capture:!0}),window.addEventListener("pointercancel",$o,{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{if(t.button!==0||Co.has(t)||!(t.target instanceof Node))return;const a=t.target instanceof Element?t.target.closest(qe):null,s=a&&!a.matches('[data-disabled], [aria-disabled="true"]')?a:null;let r=null,p=null;for(const n of ke){const S=z(n);!S||S.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(n.button===!0?!(n.pressArea??S).contains(t.target):!s||n.choices===!1||!n.visible||!S.contains(s))||(!p||p.contains(S))&&(r=n,p=S)}const c=r&&_e(r,t.clientX,t.clientY,r.button===!0?void 0:s??void 0);c&&(c.by=t.pointerId)},{passive:!0,capture:!0});const Ho=t=>{for(const a of Se.values())a.by===t.pointerId&&(a.by=-1,me())};window.addEventListener("pointerup",Ho,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ho,{passive:!0,capture:!0});const Yo=t=>{if(t.key!==" "&&t.key!=="Enter")return;const a=t.type==="keydown";if(a&&t.repeat)return;if(!a){for(const S of Se.values())S.key=!1;return me()}const s=document.activeElement;if(!s)return;const r=s.closest(qe),p=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null;let c=null,n=null;for(const S of ke){const L=z(S);if(!(!L||L.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(S.button===!0){if(!s.contains(S.canvas))continue;const P=_e(S);P&&(P.key=!0)}else p&&S.choices!==!1&&S.visible&&L.contains(p)&&(!n||n.contains(L))&&(c=S,n=L)}if(c&&p){const S=p.getBoundingClientRect(),L=_e(c,S.left+S.width/2,S.top+S.height/2,p);L&&(L.key=!0)}me()};window.addEventListener("keydown",Yo,!0),window.addEventListener("keyup",Yo,!0),window.addEventListener("focusout",()=>{for(const t of Se.values())t.key=!1;me()},!0);const qo=t=>{if(t.key!==" "&&t.key!=="Enter")return;const a=t.type==="keydown";if(a&&t.repeat)return;const s=document.activeElement;for(const[r,p]of N){const c=a&&!p.free&&!!s&&s.contains(r.canvas);c&&!p.key&&!p.press&&(p.x=p.bodyX,p.y=0),p.key=c}me()};return window.addEventListener("keydown",qo,!0),window.addEventListener("keyup",qo,!0),window.addEventListener("focusout",()=>{for(const t of N.values())t.key=!1;me()},!0),new MutationObserver(ro).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ro).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ro),window.addEventListener("resize",ro,{passive:!0}),o.addEventListener("webglcontextlost",()=>{yt=!0;for(const t of ke)t.lost(),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height);for(const[t,a]of Ce){const s=z(t);t.held=!1,s&&a.moved&&(s.style.translate=""),s&&a.scaled&&(s.style.scale="")}Ce.clear(),Xo(),mo=void 0}),{add:t=>{ke.add(t),to=!0,me()},remove:t=>{ke.delete(t),N.delete(t),Se.delete(t),t.button===!0&&(to=!0,me()),gt.delete(t),vo.delete(t),t.near=void 0;const a=Ce.get(t);if(a){Ce.delete(t),t.held=!1;const p=z(t);p&&a.moved&&(p.style.translate=""),p&&a.scaled&&(p.style.scale="")}const s=Q.get(t);s&&(Q.delete(t),pe.delete(t),clearTimeout(s.timer),e.deleteTexture(s.pic.tex),e.deleteTexture(s.was.tex),e.deleteTexture(s.next.tex));const r=A.get(t);r&&(A.delete(t),e.deleteTexture(r.back.tex),e.deleteTexture(r.front.tex))},wake:me,light:(t,a)=>{t.button===!0||a!=null&&a.press?_e(t,void 0,void 0,void 0,a==null?void 0:a.on,(a==null?void 0:a.press)===!0&&t.button!==!0,a==null?void 0:a.brief):_e(t,void 0,void 0,(a==null?void 0:a.on)??z(t)??void 0,void 0,!1,a==null?void 0:a.brief)},lit:t=>{var a,s;return(((a=Se.get(t))==null?void 0:a.glow.x)??0)>.004||(((s=N.get(t))==null?void 0:s.glow.x)??0)>.004},drive:t=>(_t.add(t),yt?Xo():me(),()=>void _t.delete(t)),resolveColor:Qt}}let mo;function bn(){return typeof window>"u"?null:(mo===void 0&&(mo=vn()),mo)}function yn(o,e){const l=o&&getComputedStyle(o).getPropertyValue("--under").trim(),u=[];l&&u.push(e(l));for(let d=o;d&&!(u.length&&u[u.length-1][3]>.99);d=d.parentElement){const f=e(getComputedStyle(d).backgroundColor);f[3]>0&&u.push(f)}const i=getComputedStyle(document.documentElement).colorScheme.includes("dark");return u.reduceRight((d,f)=>[0,1,2].map(b=>d[b]+(f[b]-d[b])*f[3]),i?[0,0,0]:[1,1,1])}const Ao=80,po=Ao*1.35/120,Mn=.12,Sn=.35,Tn=100,En=80,wo=o=>o.currentCSSZoom||1;function Ca(o,e,l){const u=getComputedStyle(o).borderTopLeftRadius;return u.endsWith("%")?Math.min(e,l)*parseFloat(u)/100:(parseFloat(u)||0)*wo(o)}const La=new WeakMap;function Aa(o,e,l,u,i,d,f,b){let E=La.get(e);E||La.set(e,E=new Map);let M=E.get(l);if(!M){const h=e.cloneNode(!0);h.removeAttribute("class"),h.setAttribute("xmlns","http://www.w3.org/2000/svg"),h.setAttribute("width",String(d)),h.setAttribute("height",String(f)),h.style.color=l,M=new Image,M.onload=b,M.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(h))}`,E.set(l,M)}M.complete&&M.naturalWidth&&o.drawImage(M,u,i,d,f)}const Fa=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function Rn(o,e,l,u,i,d){const f=l.getBoundingClientRect(),b=wo(l);let E;try{E=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}const M=h=>{var Y;if(h instanceof HTMLCanvasElement||h.hasAttribute("data-glass-highlight"))return;const g=getComputedStyle(h);if(g.display==="none"||g.visibility==="hidden")return;const y=h.getBoundingClientRect(),B=y.left-f.left,I=y.top-f.top;if(h instanceof SVGSVGElement){if(y.width<1||y.height<1)return;Aa(o,h,i(g.color),B,I,y.width,y.height,d),Aa(e,h,u,B,I,y.width,y.height,d);return}if(g.display!=="contents"&&y.width>1&&y.height>1){const X=Math.min((parseFloat(g.borderTopLeftRadius)||0)*b,y.width/2,y.height/2);Fa(g.backgroundColor)&&(o.beginPath(),o.roundRect(B,I,y.width,y.height,X),o.fillStyle=g.backgroundColor,o.fill());const W=(parseFloat(g.borderTopWidth)||0)*b;W>0&&g.borderTopStyle!=="none"&&Fa(g.borderTopColor)&&(o.beginPath(),o.roundRect(B+W/2,I+W/2,y.width-W,y.height-W,Math.max(0,X-W/2)),o.lineWidth=W,o.strokeStyle=g.borderTopColor,o.stroke())}for(const X of h.childNodes)if(X instanceof Element)M(X);else if(X.nodeType===Node.TEXT_NODE&&((Y=X.textContent)!=null&&Y.trim())){const W=document.createRange();W.selectNodeContents(X);const H=W.getBoundingClientRect();if(H.width<1)continue;const x=X.textContent.trim(),v=g.textTransform==="uppercase"?x.toLocaleUpperCase(E):g.textTransform==="lowercase"?x.toLocaleLowerCase(E):x;for(const[G,A]of[[o,i(g.color)],[e,u]]){G.font=`${g.fontStyle} ${g.fontWeight} ${parseFloat(g.fontSize)*b}px ${g.fontFamily}`,G.letterSpacing=g.letterSpacing==="normal"?"0px":`${parseFloat(g.letterSpacing)*b}px`,G.textAlign="left",G.textBaseline="alphabetic";const ae=G.measureText(v);G.fillStyle=A,G.fillText(v,H.left-f.left,H.top-f.top+(H.height-ae.fontBoundingBoxAscent-ae.fontBoundingBoxDescent)/2+ae.fontBoundingBoxAscent)}}};M(l)}function Na({value:o,orientation:e,disabled:l=!1}){const u=co.useRef(null),i=co.useRef(null);return co.useEffect(()=>{const d=u.current,f=d==null?void 0:d.parentElement,b=d==null?void 0:d.getContext("2d"),E=l?null:bn();if(!d||!f||!b||!E)return;const M=window.matchMedia("(prefers-reduced-motion: reduce)");let h=null,g=!1,y=!1,B=!1,I=-1,Y=!1,X=null,W=null,H=!1,x=!1,v=0,G=0,A=null,ae=[0,0,0],Z=[1,1,1],Q="white",le=[1,1,1];const pe=m=>{const[C,N,O]=m.map(z=>z<=.04045?z/12.92:((z+.055)/1.055)**2.4);return .2126*C+.7152*N+.0722*O},oe=m=>{const C=E.resolveColor(m),N=pe([0,1,2].map(z=>Ue(le[z],C[z],C[3]))),O=pe(le);return(Math.max(N,O)+.05)/(Math.min(N,O)+.05)},ce=m=>oe(Q)>=oe(m)?Q:m,se={x:0,v:0},J={x:0,v:0},V={x:0,v:0},Ee={x:0,v:0},ne={x:0,v:0},K={x:0,v:0},ee={x:1,v:0},Ne=m=>{se.x=m.x,J.x=m.y,V.x=m.w,Ee.x=m.h,ne.x=m.r??Math.min(m.w,m.h)/2,se.v=J.v=V.v=Ee.v=ne.v=0},Pe=()=>[...f.querySelectorAll('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]')].map(m=>{const C=f.getBoundingClientRect(),N=m.getBoundingClientRect();return{el:m,x:N.left-C.left+N.width/2,y:N.top-C.top+N.height/2,w:N.width,h:N.height}}),Ke=m=>m.length>=2&&Math.min(...m.map(C=>C.x+C.w/2))>Math.max(...m.map(C=>C.x-C.w/2))&&Math.max(...m.map(C=>C.y))-Math.min(...m.map(C=>C.y))>.5,Ye=()=>{if(e==="vertical"||e==="horizontal")y=e==="vertical";else{const m=f.getAttribute("aria-orientation")??f.getAttribute("data-orientation");y=m==="vertical"||m==="horizontal"?m==="vertical":Ke(Pe())}f.style.touchAction=y?"pan-x":"pan-y"},ut=(m,C,N,O,z)=>{if(y){const ie=N.map(Me=>Me.y);return{x:O.x,y:j(C,Math.min(...ie),Math.max(...ie)),w:O.w,h:O.h,r:z}}const Be=N.map(ie=>ie.x);return{x:j(m,Math.min(...Be),Math.max(...Be)),y:O.y,w:O.w,h:O.h,r:z}},Je=(m,C,N=Pe())=>{const O=y&&Ke(N);let z=null,Be=1/0;for(const ie of N){const Me=y?Math.abs(ie.y-C)+(O?0:Math.max(0,Math.abs(ie.x-m)-ie.w/2)*4):Math.abs(ie.x-m)+Math.abs(ie.y-C)*4;Me<Be&&(Be=Me,z=ie)}return z},tt=()=>{g=!1,K.x=K.v=0,H=x=!1,ee.x=1,ee.v=0,A==null||A.cancel(),A=null,h&&Ne(h),delete f.dataset.glassMoving,delete f.dataset.glassTraveling,Ie.dirty=!0,setTimeout(()=>{var C;const m=(C=f.querySelector("[data-glass-highlight]"))==null?void 0:C.parentElement;!g&&m&&(Q=getComputedStyle(m).color)},400)};let kt=!1;const vt=()=>{g||!h||(Ne(h),g=!0)},Ie={canvas:d,ctx:b,dirty:!1,visible:!1,step:(m,C)=>{if(!g||!h)return!1;if(C)return tt(),!1;let N=h;const O=X!==null||W!==null;if(O){const Ce=Pe(),ft=X??se.x,ot=W??J.x,at=Je(ft,ot,Ce);at&&Ce.length&&(N=ut(ft,ot,Ce,at,h.r))}else H&&(N={x:se.x,y:J.x,w:V.x,h:Ee.x,r:h.r});const z=O?fo.drag:fo.slide,Be=Ve(se,N.x,z,m),ie=Ve(J,N.y,z,m),Me=Ve(V,N.w,z,m),Ae=Ve(Ee,N.h,z,m),qe=N.r!==null&&Ve(ne,N.r,z,m),Se=!O&&Math.hypot(se.x-N.x,J.x-N.y)>(y?h.h:h.w)*.06;kt&&!Se&&!B&&!H&&!x&&E.light(Ie,{brief:!0}),kt=Se;const Xe=B||Se||H;!Xe||x?delete f.dataset.glassTraveling:"glassMoving"in f.dataset&&(f.dataset.glassTraveling="");const _e=Ve(K,Xe?1:0,fo.press,m),Tt=Ve(ee,x?0:1,fo.press,m);if(x&&ee.x<.02)return tt(),!1;const rt=Be||ie||Me||Ae||_e||qe||Tt;return!rt&&!B&&!H&&!E.lit(Ie)&&tt(),rt},lens:()=>{if(!g||!h)return null;const m=j(ee.x,0,1.15);if(m<.02)return null;he();const C=j(K.x,-.12,1.15),N=j(K.x),O=1-N,z=16,Be=Math.max(h.h,Ee.x),ie=Math.round(Be*.3+6),Me=Math.round(Be*1.1+8),Ae=f.getBoundingClientRect();d.style.zoom=String(1/wo(f));const qe=Ee.x/Ao*m,Se=1+Sn*C,Xe=V.x/2*(1+Mn*C)*m,_e=Ee.x/2*Se*m,Tt=Ue(Ao*.42,62*po,N),rt=h.r===null,Ce="glassCalm"in f.dataset?.3:1,ft=rt?999:Math.min(ne.x*Se*m,Xe,_e);return{left:-z,top:-ie,width:Ae.width+2*z,height:Ae.height+ie+Me,unit:qe,cx:z+se.x,cy:ie+J.x,hx:Xe,hy:_e,radius:ft,bodyX:0,bevel:rt?Tt:Math.min(Tt,ft/qe*1.2),band:rt?void 0:Tt*.35,shadow:.12*Ue(.55,1,N),shadowSoftness:34*po*Ue(.6,1,N),shadowOffset:22*po*Ue(.5,1,N),strength:N,color:ae,surface:Z,edgeClear:0,refraction:{paint:(ot,at)=>{ot.translate(z,ie),at.translate(z,ie),Rn(ot,at,f,Q,ce,()=>{Ie.dirty=!0,E.wake()})},refract:Ue(6,37,N)*po*Ue(.06,1,N)*Ce,magnify:.12*N,dispersion:.12*N*Ce,blurCenter:Ue(.35,4,O),blurEdge:Ue(2.2,4,O),frost:O},cursorLight:!0,pointerLight:!0,reflection:{height:Be,paint:(ot,at)=>{dn(ot,document.body,{left:Ae.left-z,top:Ae.top-ie,width:Ae.width+2*z,height:Ae.height+ie+Me},at,{skip:Zt=>Zt===d||Zt.hasAttribute("data-glass-skip"),onStale:()=>{Ie.dirty=!0,E.wake()}})}},screenX:Ae.left+se.x,screenY:Ae.top+J.x}},drawn:()=>{!g||"glassMoving"in f.dataset||(f.dataset.glassMoving="",f.dataset.glassTraveling="")},lost:()=>{clearTimeout(v),clearTimeout(G),B=!1,I=-1,X=W=null,tt()}};let st=null;const he=()=>{if(!(st!=null&&st.isConnected))return;const m=E.resolveColor(getComputedStyle(st).backgroundColor);ae=[m[0],m[1],m[2]]},Vt=()=>{const m=f.querySelector("[data-glass-highlight]"),C=m==null?void 0:m.parentElement;if(!m||!C)return null;const N=f.getBoundingClientRect(),O=C.getBoundingClientRect();if(O.width<2||O.height<2)return null;st=m,he();const z=yn(f.parentElement,E.resolveColor),Be=getComputedStyle(f),ie=f.classList.contains("g"),Me=E.resolveColor(ie?Be.getPropertyValue("--g-tint").trim():Be.backgroundColor);if(ie)for(const _e of[0,1,2])z[_e]=Ue(z[_e],Me[_e],Me[3]);Z=[z[0],z[1],z[2]],le=[Ue(z[0],Me[0],Me[3]),Ue(z[1],Me[1],Me[3]),Ue(z[2],Me[2],Me[3])];const Ae=getComputedStyle(C);g||(Q=Ae.color);let qe=Ca(m,O.width,O.height);(Ae.overflowX!=="visible"||Ae.overflowY!=="visible")&&(qe=Math.max(qe,Ca(C,O.width,O.height)));const Se=O.width,Xe=O.height;return{x:O.left-N.left+Se/2,y:O.top-N.top+Xe/2,w:Se,h:Xe,r:qe>=Math.min(Se,Xe)/2-.5?null:qe}},bt=m=>{const C=Q,N=h,O=Vt();if(!(O&&N&&Math.abs(O.x-N.x)<.5&&Math.abs(O.y-N.y)<.5&&Math.abs(O.w-N.w)<.5&&Math.abs(O.h-N.h)<.5&&O.r===N.r)){if(H&&(H=x=!1,clearTimeout(G),A==null||A.cancel(),A=null),!m||Y||!O||!N||!Ie.visible||M.matches){h=O,g&&!B&&tt();return}Q=C,vt(),h=O,E.wake()}};i.current=bt,bt(!1);let zt=0,Ge=0,Qe=!1;const dt=m=>m.clientX-f.getBoundingClientRect().left,R=m=>m.clientY-f.getBoundingClientRect().top,Ot=()=>{if(v=0,!B||g||!h||!Ie.visible)return;const m=Pe();if(!m.length)return;const C=X??zt,N=W??Ge,O=Je(C,N,m);if(!O)return;Ne(ut(C,N,m,O,h.r)),ee.x=ee.v=0,K.x=1,K.v=0,H=g=!0,X=C,W=N;const z=f.querySelector("[data-glass-highlight]");A=(z==null?void 0:z.animate([{opacity:getComputedStyle(z).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"}))??null,E.wake()},Kt=()=>{G=0,!(!H||B)&&(x=!0,A==null||A.reverse(),E.wake())},Bt=m=>{if(m.pointerId!==I)return;const C=dt(m),N=R(m);!Qe&&Math.abs(y?N-Ge:C-zt)<4||(Qe=!0,y?W=N:X=C,v&&(clearTimeout(v),Ot()),E.wake())},ke=m=>{if(m.pointerId===I){if(I=-1,removeEventListener("pointermove",Bt),removeEventListener("pointerup",ke),removeEventListener("pointercancel",ke),clearTimeout(v),v=0,B=!1,Qe&&(X!==null||W!==null)&&m.type==="pointerup"){const C=Je(X??se.x,W??J.x);C&&!C.el.querySelector("[data-glass-highlight]")?(C.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),C.el.click()):H=!1}H&&(m.type==="pointercancel"?Kt():G=window.setTimeout(Kt,En)),X=W=null,E.wake()}},Ut=m=>{if(Y=!1,m.button!==0||I!==-1||M.matches||!h||!Ie.visible)return;const C=m.target instanceof Element?m.target.closest('[role="radio"], [role="tab"], [aria-pressed], [data-glass-option]'):null;if(!C)return;clearTimeout(v),clearTimeout(G),x&&tt(),Ye(),g||(h=Vt()??h),B=!0,I=m.pointerId,Qe=!1,zt=dt(m),Ge=R(m),!g&&!C.querySelector("[data-glass-highlight]")&&!C.matches(':disabled, [aria-disabled="true"], [data-disabled]')?v=window.setTimeout(Ot,Tn):vt(),addEventListener("pointermove",Bt),addEventListener("pointerup",ke),addEventListener("pointercancel",ke),E.wake()},yt=()=>{Y=!0},Ct=m=>{I!==-1&&m.preventDefault()};f.addEventListener("pointerdown",Ut),f.addEventListener("keydown",yt,{capture:!0}),f.addEventListener("dragstart",Ct);const Mt=f.style.touchAction;Ye();const Jt=new MutationObserver(()=>Ye());Jt.observe(f,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});const St=new IntersectionObserver(([m])=>{Ie.visible=m.isIntersecting});St.observe(f);const Qt=new ResizeObserver(()=>{Ye(),g||bt(!1)});return Qt.observe(f),E.add(Ie),()=>{E.remove(Ie),b.clearRect(0,0,d.width,d.height),St.disconnect(),Qt.disconnect(),Jt.disconnect(),f.removeEventListener("pointerdown",Ut),f.removeEventListener("keydown",yt,{capture:!0}),f.removeEventListener("dragstart",Ct),removeEventListener("pointermove",Bt),removeEventListener("pointerup",ke),removeEventListener("pointercancel",ke),clearTimeout(v),clearTimeout(G),A==null||A.cancel(),f.style.touchAction=Mt,i.current=null,delete f.dataset.glassMoving,delete f.dataset.glassTraveling}},[l,e]),co.useEffect(()=>{var d;(d=i.current)==null||d.call(i,!0)},[o]),wa(Va,{children:wa("canvas",{ref:u,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}const Bn=Object.freeze(Object.defineProperty({__proto__:null,GlassLens:Na,default:Na,zoomOf:wo},Symbol.toStringTag,{value:"Module"}));export{fo as S,Bn as a,j as c,bn as g,Ue as l,Ve as s,yn as u,wo as z};
