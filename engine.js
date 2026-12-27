// เครื่องวาดฟิลด์และป้าย สร้างด้วย เครื่องมือ/build.py อย่าแก้ตรงนี้
window.FE=(()=>{
// คัดลอกจากเครื่องวาดเรื่อง 14 (24 ธ.ค.) ใช้กับเรื่อง 15 เท่านั้น
// หุ่นตัวละครเรื่อง 14: สัดส่วนราว 4 หัว แขนขาคำนวณข้อต่อจริง มือติดปลายแขนเสมอ
const INK='#2b1a22';// ลายเส้นประจำช่อง: BOLD เส้นใน  OUT เส้นรอบตัว  RIM เส้นแดงข้างเดียว  MARK แสงขีดคู่
let BRF=1;let LW=4.86,LK=1,g,BOLD=1.35,OUT=3.5,RIM=5,MARK=1;const RED='#f0312b';const inkStyle=(b,o,r,m)=>{BOLD=b;OUT=o;RIM=r;MARK=m;LW=3.6*b*LK};const thin=(k,fn)=>{const a=LW,b=LK;LW=3.6*BOLD*k;LK=k;fn();LW=a;LK=b};
const POOL=[];let DEP=0;
// วาดทั้งตัวลงแผ่นแยก แล้วปูเส้นหนารอบนอกและเส้นแดงไว้ข้างหลัง
function contour(fn){if(!OUT&&!RIM)return fn();const cw=g.canvas.width,ch=g.canvas.height,M=g.getTransform();let c=POOL[DEP];if(!c||c[0].width!==cw||c[0].height!==ch)c=POOL[DEP]=[0,1,2].map(()=>{const q=document.createElement('canvas');q.width=cw;q.height=ch;return q});const x=c.map(q=>{const k=q.getContext('2d');k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='source-over';k.globalAlpha=1;k.clearRect(0,0,cw,ch);return k}),out=g;DEP++;x[0].setTransform(M);g=x[0];try{fn()}finally{g=out;DEP--}
 const s=Math.sqrt(Math.abs(M.a*M.d-M.b*M.c))*LK,r=OUT*s,n=Math.max(10,Math.min(16,Math.ceil(r*2)));
 x[1].drawImage(c[0],0,0);for(let i=0;i<n;i++){const a=i/n*TAU;x[1].drawImage(c[0],Math.cos(a)*r,Math.sin(a)*r)}x[1].globalCompositeOperation='source-in';x[1].fillStyle=INK;x[1].fillRect(0,0,cw,ch);
 g.save();g.setTransform(1,0,0,1,0,0);if(RIM){x[2].drawImage(c[1],0,0);x[2].globalCompositeOperation='source-in';x[2].fillStyle=RED;x[2].fillRect(0,0,cw,ch);const m=Math.max(4,Math.ceil(RIM*s/2));for(let i=1;i<=m;i++)g.drawImage(c[2],RIM*s*i/m,RIM*s*.5*i/m)}g.drawImage(c[1],0,0);g.drawImage(c[0],0,0);g.restore()}
const TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,t)=>a+(b-a)*t,ez=t=>{t=cl(t);return t*t*(3-2*t)};
const PC={};const P=d=>PC[d]||(PC[d]=new Path2D(d));
const at=(x,y,s,r,fn)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(Array.isArray(s))g.scale(s[0],s[1]);else if(s!==1)g.scale(s,s);fn();g.restore()};
function sh(p,f,lw=LW,s=INK){if(typeof p==='string')p=P(p);if(f){g.fillStyle=f;g.fill(p)}if(lw){g.lineWidth=lw===LW?lw:lw*LK;g.strokeStyle=s;g.lineJoin=g.lineCap='round';g.stroke(p)}}
const ln=(d,lw=LW,s=INK)=>sh(d,null,lw,s);
const seg=(pts,w,c,cap='round')=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineWidth=w;g.strokeStyle=c;g.lineCap=cap;g.lineJoin='round';g.stroke()};
const el=(x,y,a,b,f,lw=0,r=0,s=INK)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);if(f){g.fillStyle=f;g.fill()}if(lw){g.lineWidth=lw===LW?lw:lw*LK;g.strokeStyle=s;g.stroke()}};
const rr=(x,y,w,h,r,f,lw=LW,s=INK)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(lw){g.lineWidth=lw===LW?lw:lw*LK;g.strokeStyle=s;g.lineJoin='round';g.stroke()}};
const clip=(p,fn)=>{g.save();g.clip(typeof p==='string'?P(p):p);fn();g.restore()};
const lin=(x0,y0,x1,y1,st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([a,c])=>q.addColorStop(a,c));return q};
const rad=(x,y,r0,r1,st)=>{const q=g.createRadialGradient(x,y,r0,x,y,r1);st.forEach(([a,c])=>q.addColorStop(a,c));return q};
const txt=(s,x,y,sz,f,{w=900,al='center',o=0,oc=INK,fm='K'}={})=>{g.font=`${w} ${sz}px ${fm}`;g.textAlign=al;g.textBaseline='middle';if(o){g.lineWidth=o;g.strokeStyle=oc;g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=f;g.fillText(s,x,y)};
const mix=(a,b,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(lp(v,B[i],t)).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.18)=>mix(c,'#3a1730',t),lt=(c,t=.2)=>mix(c,'#fff6dc',t);
// ---------- มือ (นิ้วชี้ไปทาง +x ข้อมืออยู่ที่ 0,0) แต่ละท่าคืนชิ้นหลังของและชิ้นหน้าของ
const cp=(a,b,c,d,w)=>({c:[[a,b],[c,d]],w});
const HANDS={
 relax:{b:[{p:'M-4,-9 C4,-12 12,-11 15,-8 C18,-3 18,5 14,8 C8,11 2,10 -4,9Z'},cp(12,-5,22,-3,7.5),cp(12,0,24,2,7.5),cp(11,5,21,7,7.5),cp(4,-8,12,-13,7)],l:'M13,-2 L20,-.6 M12,3.4 L19,4.8'},
 fist:{b:[{p:'M-4,-10 C6,-14 20,-13 22,-6 C24,2 22,10 14,12 C6,13 0,11 -4,10Z'},cp(5,-8,15,-10,8)],l:'M21,-4 L13,-3 M21,2 L13,2.5 M18,7.5 L12,7'},
 open:{b:[{p:'M-4,-9 C4,-13 13,-13 16,-9 C19,-3 19,5 15,10 C8,13 2,11 -4,9Z'},cp(13,-8,27,-13,7),cp(15,-3,31,-4,7),cp(15,3,30,5,7),cp(12,8,25,13,7),cp(3,-9,9,-20,7.4)]},
 point:{b:[{p:'M-4,-10 C6,-13 17,-12 19,-6 C21,2 19,10 12,12 C6,13 0,11 -4,10Z'},cp(13,-7,33,-9,7.6),cp(4,-8,12,-15,7.4)],l:'M19,-1 L11,0 M18,5 L11,5.5'},
 hold:{b:[{p:'M-4,-10 C4,-14 14,-14 17,-10 L17,11 C10,14 2,12 -4,10Z'}],f:[cp(12,-9,25,-9,7.6),cp(13,-2,27,-2,7.6),cp(13,5,26,5,7.6),cp(11,11.5,23,11.5,7)]},
 cup:{b:[{p:'M-4,-9 C4,-12 14,-12 18,-8 L18,8 C12,12 2,11 -4,9Z'},cp(14,-4,27,-6,8),cp(14,3,28,3,8)],f:[cp(4,-7,15,-15,7.6)]},
 two:{b:[{p:'M-4,-10 C6,-13 17,-12 19,-6 C21,2 19,10 12,12 C6,13 0,11 -4,10Z'},cp(13,-7,33,-13,7.4),cp(14,-1,34,3,7.4),cp(4,8,14,9,7.4)],l:'M17,6 L10,6'},
 flat:{b:[{p:'M-4,-7 C6,-9 18,-9 28,-5 C32,-2 31,4 26,6 C16,9 4,8 -4,7Z'},cp(4,-5,13,-11,6.6)],l:'M20,0 L29,.6'}};
const hp=(L,m,c)=>L.forEach(s=>{if(s.p){if(m){g.lineWidth=LW*2;g.strokeStyle=INK;g.lineJoin='round';g.stroke(P(s.p))}else{g.fillStyle=c;g.fill(P(s.p))}}else seg(s.c,s.w+(m?LW*2:0),m?INK:c)});
function ik(S,T,a,b,bend){let dx=T[0]-S[0],dy=T[1]-S[1],d=Math.hypot(dx,dy)||1;const m=(a+b)*.997;if(d>m){dx*=m/d;dy*=m/d;d=m}const mn=Math.abs(a-b)+6;if(d<mn){dx*=mn/d;dy*=mn/d;d=mn}const A=Math.atan2(dy,dx),q=Math.acos(cl((a*a+d*d-b*b)/(2*a*d),-1,1))*bend;return[[S[0]+Math.cos(A+q)*a,S[1]+Math.sin(A+q)*a],[S[0]+dx,S[1]+dy]]}
// แขน: ไหล่ > ศอก > ข้อมือ > มือ วาดเส้นขอบรวมกันก่อนแล้วค่อยลงสี จึงไม่มีรอยขาด
const off=(L,k)=>L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d;return[p[0]+nx*k,p[1]+ny*k]});
function arm(c,S,o){const wa=o.w||17,A=o.a||60,B=o.b||58;let bd=o.bend;
 if(!bd){const e1=ik(S,o.to,A,B,1)[0],e2=ik(S,o.to,A,B,-1)[0],up=o.to[1]<S[1]+58;bd=(up?e1[1]>e2[1]:o.i?e1[0]>e2[0]:e1[0]<e2[0])?1:-1}
 const[E,W]=ik(S,o.to,A,B,bd),an=o.ang??Math.atan2(W[1]-E[1],W[0]-E[0]),H=HANDS[o.h||'relax'],R=o.i,sk=R?dk(c.skin,.05):c.skin,fl=(o.fl??(R?1:0))?-1:1,hs=o.hs||1.02;
 const hand=fn=>at(W[0],W[1],[hs,hs*fl],an,fn);
 seg([S,E,W],wa+LW*2,INK);hand(()=>hp(H.b,1));seg([S,E,W],wa,sk);
 {const k=wa*.33*(E[0]*(W[1]-S[1])>0?1:1);seg(off([S,E,W],k*(R?-1:1)*(W[1]<E[1]&&!R?1:1)),wa*.3,dk(sk,.12),'butt')}
 hand(()=>{hp(H.b,0,sk);if(H.l)ln(H.l,2.2)});
 if(o.item)hand(()=>at(0,0,[1,fl],0,o.item));if(H.f)hand(()=>{hp(H.f,1);hp(H.f,0,sk)});
 const sl=o.sl??c.sleeve;if(sl){const sc=R?dk(c.top,c.sh??.13):c.top,L=sl<=1?[S,[lp(S[0],E[0],sl),lp(S[1],E[1],sl)]]:[S,E,[lp(E[0],W[0],sl-1),lp(E[1],W[1],sl-1)]],ws=wa+(sl<=1?10:7);const e=L[L.length-1],p=L[L.length-2],u=Math.hypot(e[0]-p[0],e[1]-p[1])||1,ex=[e[0]+(e[0]-p[0])/u*LW,e[1]+(e[1]-p[1])/u*LW];
  seg([...L.slice(0,-1),ex],ws+LW*2,INK,'butt');el(S[0],S[1],ws/2+LW,ws/2+LW,INK);if(sl>1)el(E[0],E[1],ws/2+LW,ws/2+LW,INK);seg(L,ws,sc,'butt');el(S[0],S[1],ws/2,ws/2,sc);if(sl>1)el(E[0],E[1],ws/2,ws/2,sc);
  if(!c.vest)seg([S,[S[0]+(R?-9:9),S[1]+7]],ws*.86,sc);
  const q=off(L,ws*.34*(R?-1:1));q[0]=[lp(q[0][0],q[1][0],.25),lp(q[0][1],q[1][1],.25)];seg(q,ws*.26,dk(sc,.13),'butt');
  if(sl>1&&L.length>2){const m=(W[0]-E[0]),n=(W[1]-E[1]),z=Math.hypot(m,n)||1;seg([[E[0]+m/z*4-n/z*ws*.1,E[1]+n/z*4+m/z*ws*.1],[E[0]+m/z*9-n/z*ws*.38,E[1]+n/z*9+m/z*ws*.38]],2,dk(sc,.4))}}
 if(o.over)hand(()=>at(0,0,[1,fl],0,o.over));return W}
// ---------- หัว (จุดกลางหน้า 0,0 สูงราว 112)
const HEAD='M-49,-8 C-50,-44 -28,-59 0,-59 C28,-59 50,-44 49,-8 C49,15 43,32 28,43 C18,50 8,53 0,53 C-8,53 -18,50 -28,43 C-43,32 -49,15 -49,-8Z';
function eye(x,y,k,o,c,far){const t=o.ey||'open',w=far?.82:1,L=o.look||[0,0],bl=o.blink?1:0;
 at(x,y,[w,1],0,()=>{
 if(t==='sleep'||bl){ln('M-10,2 C-5,7 5,7 10,2',3.4);if(c.lash)ln(k<0?'M-10,2 L-14,5':'M10,2 L14,5',2.6);return}
 if(t==='happy'){ln('M-10,4 C-6,-6 6,-6 10,4',3.8);return}
 if(t==='tight'){ln(k<0?'M-9,-4 L6,2 L-9,7':'M9,-4 L-6,2 L9,7',3.6);return}
 const ry=t==='wide'?14:t==='half'?9:t==='tired'?9.5:12,rx=t==='wide'?12:10.6;
 g.save();g.beginPath();g.ellipse(0,t==='half'||t==='tired'?2:0,rx,ry,0,0,TAU);g.fillStyle='#fffaf2';g.fill();g.clip();
 const ir=t==='wide'?6:8.6;el(L[0]*4,L[1]*4+1,ir,ir*1.12,c.iris||'#5b3524');el(L[0]*4,L[1]*4+1,ir*.55,ir*.65,'#1f1118');if(MARK&&o.refl)el(L[0]*4-3.4,L[1]*4-4.4,1.7,1.7,'#fff');else if(MARK)at(L[0]*4-1,L[1]*4-1.2,ir/8.6,.62,()=>{g.fillStyle='#fff';g.fillRect(-3.9,-6.6,4,8.6);g.fillRect(1.4,-5.6,1.9,6.6)});else{el(L[0]*4-2.6,L[1]*4-3,ir*.32,ir*.36,'#fff');el(L[0]*4+2.8,L[1]*4+4,ir*.16,ir*.16,'#ffffffcc')}if(o.refl)at(L[0]*4+.6,L[1]*4+1.6,1,.06,()=>{g.fillStyle='#bfe8ff';g.beginPath();g.roundRect(-1.7,-3,3.4,6,.7);g.fill();g.fillStyle='#4fd57b';g.fillRect(-.9,1.2,1.8,.9)});
 g.fillStyle='#3a173026';g.fillRect(-14,-16,28,8);if(t==='half'||t==='tired'){g.fillStyle=c.skin;g.fillRect(-14,-16,28,11)}g.restore();
 const ty=t==='half'||t==='tired'?-4.5:-ry;ln(t==='half'||t==='tired'?`M-11,-3 C-5,-6.5 5,-6.5 11,-3`:`M${-rx-.6},-3 C-7,${ty-2} 7,${ty-2} ${rx+.6},-3`,3.8);if(c.lash)ln(k<0?`M${-rx},-4 L${-rx-5},-8`:`M${rx},-4 L${rx+5},-8`,3);
 if(t==='wide'||t==='open')ln(`M-6,${ry} C-2,${ry+1.6} 2,${ry+1.6} 6,${ry}`,1.5);
 if(t==='tired'||c.bag)ln('M-7,14 C-2,17 3,17 7,14',1.8,dk(c.skin,.32));
 if(o.wet){el(0,ry-2.5,7,2.6,'#bfe6ffcc')}})}
const BROW={n:[0,0],up:[-6,0],sad:[-3,-.32],mad:[2,.34],worry:[-5,-.24],one:[0,0]};
function mouth(m,x,y,k=0){at(x,y,1,0,()=>{const op=(w,h)=>{const d=`M${-w},-3 C${-w*.4},${-1} ${w*.4},${-1} ${w},-3 C${w*.9},${h} ${w*.4},${h+3} 0,${h+3} C${-w*.4},${h+3} ${-w*.9},${h} ${-w},-3Z`;sh(d,'#7c2230',0);clip(d,()=>{el(0,h+3,w*.6,h*.45,'#e8737a');g.fillStyle='#fffaf0';g.fillRect(-w*.7,-4,w*1.4,4)});ln(d,3.2)};
 if(m==='smile')ln('M-9,-1 C-5,5 5,5 9,-1',3.4);else if(m==='soft')ln('M-6,1 C-3,3.4 3,3.4 6,1',3.2);else if(m==='flat')ln('M-7,1 L7,1',3.4);else if(m==='frown')ln('M-8,4 C-4,-2 4,-2 8,4',3.4);else if(m==='wob')ln('M-10,3 C-7,-2 -4,-2 -2,1 C0,4 3,4 5,1 C7,-2 9,0 10,3',3.2);
 else if(m==='o')el(0,2,5,6.4,'#7c2230',3.2);else if(m==='say'){const r=2.4+5*Math.abs(Math.sin(k));el(0,2,6.4,r,'#7c2230',3.2);if(r>5)el(0,2+r*.5,3.4,r*.3,'#e8737a')}else if(m==='talk')op(8,4+5*Math.abs(Math.sin(k)));else if(m==='grin')op(12,9);else if(m==='shout')op(12,15);else if(m==='snore'){el(0,3,5+Math.sin(k),4+Math.sin(k)*1.5,'#7c2230',3)}})}
function head(c,o,T=0){const t=o.turn||0,dx=t*13,back=o.back;const HB=HAIR[c.hair];
 if(!back&&HB.b)HB.b(c,t,T,o);
 if(!back){[-1,1].forEach(s=>{if(s*t>.55)return;at(s*49-t*5,6,[s,1],0,()=>{sh('M-4,-12 C8,-16 14,-8 12,2 C10,12 2,15 -4,12Z',c.skin);ln('M3,-6 C8,-6 8,2 3,5',2.2,dk(c.skin,.4))})});}
 sh(HEAD,c.skin);if(back){HB.k(c,t,T,o);return}
 clip(HEAD,()=>{g.fillStyle=dk(c.skin,.13);g.beginPath();g.moveTo(60,-60);g.lineTo(60,60);g.lineTo(-22,60);g.bezierCurveTo(26,44,44,14,37,-30);g.fill();
  const b=o.blush??.45;if(b){[-1,1].forEach(s=>el(dx+s*31,21,10.5,6.5,`rgba(240,96,96,${b*.55})`))}if(c.old){ln(`M${dx-23},33 C${dx-20},29 ${dx-18},27 ${dx-17},24`,2,dk(c.skin,.34));ln(`M${dx+23},33 C${dx+20},29 ${dx+18},27 ${dx+17},24`,2,dk(c.skin,.34));ln(`M${dx-36},10 L${dx-41},7 M${dx-36},14 L${dx-42},14`,1.8,dk(c.skin,.34));ln(`M${dx+36},10 L${dx+41},7 M${dx+36},14 L${dx+42},14`,1.8,dk(c.skin,.34))}if(c.stub){g.fillStyle='#4a30354a';g.beginPath();g.ellipse(dx,40,27,15,0,0,TAU);g.fill();el(dx,31,13,7,c.skin)}});
 ln(HEAD,LW);const sp=21*(1-Math.abs(t)*.13);
 eye(dx-sp,5,-1,o,c,t<-.2);eye(dx+sp,5,1,o,c,t>.2);
 const B=BROW[o.br||'n'];[-1,1].forEach(s=>at(dx+s*sp,-15+B[0]-(o.ey==='wide'?6:0)-(o.br==='one'&&s>0?8:0),[s,1],B[1]*(BRF?-s:1),()=>ln('M-9,1 C-3,-4 5,-4 10,1',c.bw||4.4,c.browc||c.hairc)));
 ln(`M${dx+t*4-2},17 C${dx+t*4+1},21 ${dx+t*4+4},20 ${dx+t*4+4},18`,2.6,dk(c.skin,.55));
 if(c.must)at(dx+t*2,28,1,0,()=>sh('M0,-3 C6,-8 18,-5 22,3 C14,4 6,5 0,2 C-6,5 -14,4 -22,3 C-18,-5 -6,-8 0,-3Z',c.must,3));
 mouth(o.mo||'smile',dx+t*2,c.must?38:34,o.k||T*9);
 if(o.tear)[-1,1].forEach(s=>{const f=(T*.55+(s>0?.4:0))%1;ln(`M${dx+s*(sp+3)},17 C${dx+s*(sp+7)},26 ${dx+s*(sp+6)},34 ${dx+s*(sp+3)},42`,4.4,'#c9ecffdd');el(dx+s*(sp+5),lp(18,46,f),3.6,5,'#e6f7ff',1.4,0,'#6fb6dd')});
 if(o.sweat)sh(`M${dx+42},-20 C${dx+48},-10 ${dx+47},-3 ${dx+41},-3 C${dx+35},-3 ${dx+36},-10 ${dx+42},-20Z`,'#d2f0ff',2.2);
 HB.f(c,t,T,o);
 if(c.glass&&!o.noGlass){[-1,1].forEach(s=>{el(dx+s*sp,6,16.5,15.5,'#ffffff2e',3.4,0,c.glass)});ln(`M${dx-sp+16},4 C${dx-3},0 ${dx+3},0 ${dx+sp-16},4`,3.2,c.glass);ln(`M${dx-sp-16},3 L-48,-2 M${dx+sp+16},3 L48,-2`,2.8,c.glass)}}
const hl=(d,w=5,a=.28)=>{if(!MARK)return ln(d,w,`rgba(255,240,225,${a})`);const q=d.match(/-?[\d.]+/g).map(Number),n=q.length,mx=(q[0]+3*q[2]+3*q[n-4]+q[n-2])/8,my=(q[1]+3*q[3]+3*q[n-3]+q[n-1])/8,L=Math.min(30,Math.hypot(q[n-2]-q[0],q[n-1]-q[1]))*.5;at(mx,my+3,1,.62,()=>{g.fillStyle=`rgba(255,244,232,${Math.min(.85,a+.42)})`;[[-w*.75,w*.95,1],[w*.75,w*.42,.72]].forEach(([x,b,k])=>{g.beginPath();g.moveTo(x-b/2,L*k);g.lineTo(x-b/2+w*.3,-L*k);g.lineTo(x+b/2+w*.3,-L*k);g.lineTo(x+b/2,L*k);g.fill()})})};
const HAIR={
 fah:{b:(c,t,T)=>{const w=Math.sin(T*1.4)*1.5;sh(`M-50,-22 C-64,-2 -65,24 ${-59+w},43 C-50,52 -34,50 -26,42 L26,42 C34,50 50,52 ${59+w},43 C65,24 64,-2 50,-22 C40,-62 -40,-62 -50,-22Z`,c.hairc);ln(`M-55,6 C-57,20 -56,32 -53,42 M55,6 C57,20 56,32 53,42`,2.4,c.hairh)},
  f:(c,t)=>{const d=t*8;sh(`M-53,8 C-62,-40 -34,-70 2,-69 C38,-70 62,-40 53,8 C50,-4 48,-14 44,-22 C30,-24 ${14+d},-32 ${6+d},-45 C${2+d},-28 -22,-18 -41,-15 C-46,-8 -50,0 -53,8Z`,c.hairc);ln(`M${6+d},-45 C${2+d},-54 -2,-60 -7,-64 M-20,-23 C-10,-28 0,-34 4,-41 M30,-28 C22,-33 14,-38 10,-43`,2.2,c.hairh);hl('M-36,-40 C-28,-53 -16,-58 -8,-59',6);hl('M26,-54 C33,-49 38,-42 40,-36',5,.2);ln('M2,-69 C6,-78 14,-80 17,-77',3.6,c.hairc);
   at(36,-27,1,.5,()=>rr(-10,-4,20,8,4,'#ffd23f',2.6))},
  k:c=>{sh('M-54,-20 C-58,-60 -30,-70 0,-70 C30,-70 58,-60 54,-20 C60,10 60,40 54,60 C20,68 -20,68 -54,60 C-60,40 -60,10 -54,-20Z',c.hairc);ln('M-20,-40 C-26,0 -24,40 -20,62 M10,-50 C10,0 10,40 8,64 M34,-30 C38,10 36,40 32,60',2.6,c.hairh);hl('M-36,-40 C-28,-53 -16,-58 -8,-59',6)}},
 mae:{b:c=>{[[-48,-6,16],[-52,14,14],[48,-6,16],[52,14,14],[-46,30,11],[46,30,11]].forEach(([x,y,r])=>el(x,y,r,r,c.hairc,LW))},
  f:(c,t)=>{const d=t*5,C=[[-46,-20,16],[-37,-39,18],[-18,-52,19],[4,-56,20],[25,-49,19],[40,-34,17],[47,-16,14],[-27+d,-31,14],[-8+d,-37,15],[13+d,-36,15],[31+d,-27,13]];C.forEach(([x,y,r])=>el(x,y,r,r,INK,LW*1.7));C.forEach(([x,y,r])=>el(x,y,r,r,c.hairc));C.forEach(([x,y,r],i)=>{ln(`M${x-r*.55},${y+r*.1} C${x-r*.5},${y-r*.6} ${x+r*.5},${y-r*.6} ${x+r*.45},${y+r*.05} C${x+r*.3},${y+r*.45} ${x-r*.15},${y+r*.35} ${x-r*.1},${y}`,2.4,i%3===1?'#b9aab4':c.hairh)})},
  k:c=>{const C=[];for(let i=0;i<13;i++){const a=i*TAU/13;C.push([Math.cos(a)*42,-8+Math.sin(a)*42,17])}for(let i=0;i<7;i++){const a=i*TAU/7+.3;C.push([Math.cos(a)*23,-8+Math.sin(a)*23,17])}C.push([0,-8,18]);C.forEach(([x,y,r])=>el(x,y,r,r,INK,LW*1.7));C.forEach(([x,y,r])=>el(x,y,r,r,c.hairc));C.forEach(([x,y,r],i)=>{ln(`M${x-r*.55},${y+r*.1} C${x-r*.5},${y-r*.6} ${x+r*.5},${y-r*.6} ${x+r*.45},${y+r*.05} C${x+r*.3},${y+r*.45} ${x-r*.15},${y+r*.35} ${x-r*.1},${y}`,2.4,i%3===1?'#b9aab4':c.hairh)})}},
 gift:{b:(c,t,T)=>{const w=Math.sin(T*2)*4;at(20-t*22,-58,1,.12+w*.02,()=>{sh('M-10,2 C-10,-28 32,-38 46,-12 C58,14 54,48 40,70 C38,52 28,46 24,30 C18,14 6,10 -10,2Z',c.hairc);ln('M14,-12 C30,-6 38,14 38,40',2.4,c.hairh)});sh('M-49,-10 C-58,10 -54,26 -48,32 L48,32 C54,26 58,10 49,-10Z',c.hairc)},
  f:(c,t)=>{const d=t*8;sh(`M-52,6 C-60,-40 -34,-68 2,-67 C38,-68 60,-40 52,6 C49,-8 45,-18 41,-24 C34,-22 28,-28 ${25+d},-34 C${20+d},-24 ${10+d},-22 ${2+d},-34 C${-4+d},-22 ${-14+d},-20 ${-20+d},-32 C-26,-22 -36,-20 -42,-20 C-47,-12 -50,-4 -52,6Z`,c.hairc);hl('M-34,-42 C-26,-54 -14,-58 -4,-59',6);at(22-t*16,-62,1,.5,()=>rr(-9,-5,18,10,5,'#ff8a3d',2.8))},k:c=>HAIR.fah.k(c)},
 hong:{b:c=>{el(0,-74,30,25,c.hairc,LW);ln('M-18,-82 C-8,-92 12,-90 18,-78 M-14,-70 C-2,-80 10,-76 14,-68',2.6,c.hairh);sh('M-50,-14 C-60,6 -56,22 -49,30 L49,30 C56,22 60,6 50,-14Z',c.hairc)},f:(c,t)=>{const d=t*6;sh(`M-53,10 C-64,-36 -38,-70 0,-70 C38,-70 64,-36 53,10 C50,-10 44,-24 ${28+d},-34 C${10+d},-42 ${-16+d},-40 ${-30+d},-30 C-44,-22 -50,-6 -53,10Z`,c.hairc);hl('M-38,-40 C-30,-54 -18,-60 -4,-61',7);ln('M34,-34 C40,-26 45,-14 47,-4 M-32,-32 C-40,-24 -45,-12 -48,-2',2.2,c.hairh);[-1,1].forEach(s=>el(s*52,22,4.4,5.4,'#ffd23f',2.2))},k:c=>HAIR.fah.k(c)},
 dam:{f:(c,t)=>{const d=t*7;sh(`M-52,2 C-62,-24 -56,-44 -44,-50 C-46,-60 -32,-70 -20,-64 C-12,-76 6,-76 12,-67 C24,-74 40,-66 40,-54 C56,-48 60,-22 52,2 C50,-6 48,-12 46,-18 L${36+d},-22 L${30+d},-10 L${18+d},-28 L${8+d},-12 L${-4+d},-30 L${-15+d},-12 L${-24+d},-27 L-38,-14 L-45,-18 C-48,-12 -50,-6 -52,2Z`,c.hairc);ln('M-26,-52 C-18,-60 -10,-62 -4,-60 M16,-58 C26,-60 32,-52 34,-46',2.6,c.hairh)},k:c=>HAIR.fah.k(c)},
 win:{f:(c,t)=>{const d=t*7;sh(`M-52,0 C-60,-44 -34,-70 2,-69 C40,-70 60,-42 52,0 C50,-10 47,-20 43,-26 C24,-24 ${-6+d},-30 ${-22+d},-42 C-28,-30 -38,-22 -44,-20 C-48,-14 -50,-6 -52,0Z`,c.hairc);ln(`M${-22+d},-42 C-18,-54 -10,-60 0,-63 M${-4+d},-36 C10,-32 24,-30 34,-30`,2.2,c.hairh);hl('M-2,-58 C14,-60 28,-54 36,-44',6)},k:c=>HAIR.fah.k(c)},
 man:{b:c=>{sh('M-50,-6 C-55,8 -52,20 -46,24 L-40,-6Z M50,-6 C55,8 52,20 46,24 L40,-6Z',c.hairc)},f:(c,t)=>{sh('M-55,-20 C-58,-60 -30,-76 0,-76 C30,-76 58,-60 55,-20 C30,-30 -30,-30 -55,-20Z','#a8895a');ln('M0,-76 L0,-29',2.4,'#7c6240');sh(`M${-46+t*14},-24 C-24,-38 24,-38 ${46+t*14},-24 C${40+t*18},-8 ${-40+t*18},-8 ${-46+t*14},-24Z`,'#8f7248');el(0,-50,9,9,'#ffd23f',2.8);hl('M-40,-46 C-32,-60 -20,-66 -10,-68',6)},k:c=>HAIR.fah.k(c)},
 kae:{b:(c,t,T)=>{[-1,1].forEach(s=>at(s*52,-4,[s,1],Math.sin(T*3+s)*.06,()=>{sh('M-6,-10 C14,-20 30,-4 26,20 C24,34 14,40 8,42 C10,26 0,14 -6,8Z',c.hairc);rr(-8,-10,11,16,5,'#ff5d6e',2.6)}))},f:(c,t)=>{const d=t*8;sh(`M-52,4 C-60,-40 -34,-68 0,-68 C34,-68 60,-40 52,4 C48,-6 46,-12 44,-18 C20,-14 -20,-14 -44,-18 C-46,-12 -48,-6 -52,4Z`,c.hairc);ln(`M${d},-68 L${d},-18 M-22,-20 L-21,-15 M20,-20 L20,-15`,2.2,c.hairh);hl('M-34,-42 C-26,-54 -16,-58 -8,-59',6)},k:c=>HAIR.fah.k(c)}};
// ---------- ตัว
const TOR={tee:'M-38,-287 C-26,-296 -16,-298 -13,-299 C-6,-290 6,-290 13,-299 C16,-298 26,-296 38,-287 C42,-262 37,-230 38,-196 C39,-182 41,-170 41,-160 C20,-153 -20,-153 -41,-160 C-41,-170 -39,-182 -38,-196 C-37,-230 -42,-262 -38,-287Z'};
function leg(c,H,F,col,w,o={}){const[K,A]=ik(H,[F[0],F[1]-12],o.a||84,o.b||80,o.bend??(F[0]<H[0]?1:-1)*.001);
 const sho=()=>at(A[0],A[1],1,o.fr||0,()=>{if(c.shoe)sh(`M-11,-4 L11,-4 C16,2 ${o.d>0?28:17},4 ${o.d>0?28:17},12 L${o.d<0?-28:-17},12 C${o.d<0?-28:-17},4 -16,2 -11,-4Z`,c.shoe);else{sh(`M-8,-6 L8,-6 C10,2 15,5 15,12 L-15,12 C-15,5 -10,2 -8,-6Z`,c.skin);ln('M-7,12 L-6,7 M0,12 L0,7 M7,12 L6,7',2)}});
 if(col){sho();seg([H,K,A],w+LW*2,INK,'butt');seg([H,K,A],w,col,'butt');el(K[0],K[1],w/2,w/2,col);seg([[H[0]+w*.28,H[1]],[K[0]+w*.28,K[1]],[A[0]+w*.28,A[1]]],w*.24,dk(col,.2),'butt');seg([[A[0]-w/2,A[1]-7],[A[0]+w/2,A[1]-7]],2,dk(col,.35))}
 else{seg([H,K,A],17+LW*2,INK);seg([H,K,A],17,c.skin);sho()}}
const flower=(x,y,s,a,b)=>{for(let i=0;i<5;i++){const q=i*TAU/5;el(x+Math.cos(q)*s,y+Math.sin(q)*s,s*.72,s*.72,a)}el(x,y,s*.55,s*.55,b)};
const CLO={
 fah:{low:(c,o)=>{const F=o.feet||[[-19,0],[19,0]];leg(c,[-17,-168],F[0],c.bot,30,{d:o.dir});leg(c,[17,-168],F[1],c.bot,30,{d:o.dir})},top:(c,o={})=>{sh(TOR.tee,c.top);clip(TOR.tee,()=>{g.fillStyle=dk(c.top,.13);g.fill(P('M44,-300 L44,-150 L8,-150 C22,-190 16,-240 4,-298Z'));if(o.back)return;ln('M-34,-206 C-24,-200 -14,-200 -6,-204 M-36,-182 C-20,-174 0,-174 12,-180',2.4,dk(c.top,.3));at(-4,-244,1,0,()=>{el(0,0,15,15,'#fff3c4');el(0,0,9,9,'#ff9f2e');for(let i=0;i<8;i++){const q=i*TAU/8;seg([[Math.cos(q)*12,Math.sin(q)*12],[Math.cos(q)*17,Math.sin(q)*17]],3,'#ff9f2e')}})});ln('M-13,-299 C-6,-288 6,-288 13,-299',5.5,dk(c.top,.3));ln('M-14,-300 C-6,-287 6,-287 14,-300',2.6)}},
 mae:{low:(c,o)=>{const F=o.feet||[[-15,0],[15,0]];F.forEach((f,i)=>leg(c,[i?13:-13,-60],[f[0],f[1]],null,0,{a:26,b:24}));const sw=o.sw||0,D=`M-36,-172 C-20,-166 20,-166 36,-172 C46,-130 ${44+sw},-70 ${42+sw},-20 C14,-11 -14,-11 ${-42+sw},-20 C${-44+sw},-70 -46,-130 -36,-172Z`;sh(D,c.bot);clip(D,()=>{for(let r=0;r<7;r++)for(let i=-3;i<4;i++)flower(i*24+(r%2)*12,-158+r*23,5,r%2?'#f0a24a':'#e56b8a','#fff0c8');g.fillStyle='#ffffff00';rr(-60,-42,120,30,0,dk(c.bot,.28),0);for(let i=-5;i<6;i++)sh(`M${i*11-5},-27 L${i*11},-37 L${i*11+5},-27 L${i*11},-17Z`,'#f3c94e',0);g.fillStyle='#2d123038';g.fill(P('M50,-180 L50,0 L10,0 C22,-60 22,-120 18,-180Z'));ln('M-4,-168 C-2,-120 2,-70 -2,-16',3,dk(c.bot,.45))});ln(D)},
  top:c=>{const D='M-30,-300 L-19,-300 C-18,-276 -10,-268 0,-268 C10,-268 18,-276 19,-300 L30,-300 C31,-284 36,-272 41,-262 C44,-230 42,-196 46,-162 C20,-153 -20,-153 -46,-162 C-42,-196 -44,-230 -41,-262 C-36,-272 -31,-284 -30,-300Z';sh('M-38,-288 C-26,-298 -14,-300 0,-300 C14,-300 26,-298 38,-288 C42,-276 42,-262 41,-250 L-41,-250 C-42,-262 -42,-276 -38,-288Z',c.skin);ln('M-14,-286 C-8,-282 -4,-282 -2,-280 M14,-286 C8,-282 4,-282 2,-280',2.2,dk(c.skin,.35));sh(D,c.top);clip(D,()=>{[[-26,-236],[4,-222],[28,-246],[-10,-190],[22,-186],[-32,-172],[-2,-252]].forEach(([x,y])=>flower(x,y,4.6,'#e7c8ff','#ffe28a'));g.fillStyle='#2d12302e';g.fill(P('M50,-300 L50,-150 L12,-150 C22,-190 18,-240 6,-300Z'))});ln('M-19,-300 C-18,-276 -10,-268 0,-268 C10,-268 18,-276 19,-300',6.6,'#fff1fb');ln('M-19,-300 C-18,-276 -10,-268 0,-268 C10,-268 18,-276 19,-300',2.4,'#b78ed0');ln(D);[-252,-236,-220].forEach(y=>el(0,y,2.8,2.8,'#fff1fb',1.6))}},
 gift:{low:(c,o)=>{const F=o.feet||[[-21,0],[20,0]];leg(c,[-17,-168],F[0],c.bot,31,{});if(o.cast!==0){const H=[17,-168],K=[21,-90];seg([H,K],31+LW*2,INK,'butt');seg([H,K],31,c.bot,'butt');sh('M2,-96 L40,-96 L38,-16 C46,-10 48,0 44,2 L4,2 C0,-10 4,-40 2,-96Z','#fbf7ec');ln('M6,-80 C16,-76 28,-76 38,-80 M5,-60 C16,-55 28,-55 38,-60 M5,-38 C16,-33 28,-33 38,-38',2,'#cfc6b4');txt('หายไวๆ',21,-68,8.6,'#e0465a',{});at(22,-26,1,0,()=>sh('M0,7 C-12,-2 -7,-11 0,-5 C7,-11 12,-2 0,7Z','#e0465a',0));sh('M14,2 L44,2 C47,-6 40,-10 34,-9Z',c.skin,3)}else leg(c,[17,-168],F[1],c.bot,31,{})},
  top:c=>{sh(TOR.tee,c.top);clip(TOR.tee,()=>{g.fillStyle=dk(c.top,.14);g.fill(P('M44,-300 L44,-150 L8,-150 C22,-190 16,-240 4,-298Z'));txt('สู้ชีวิต',-3,-246,19,'#fff6e0');txt('แต่ชีวิตสู้กลับ',-3,-229,9.6,'#fff6e0');ln('M-34,-200 C-20,-194 -10,-194 0,-198',2.4,dk(c.top,.3))});ln('M-14,-300 C-6,-287 6,-287 14,-300',4)}},
 hong:{low:(c,o)=>{leg(c,[-17,-168],[-18,0],c.bot,33);leg(c,[17,-168],[18,0],c.bot,33)},top:c=>{const D='M-38,-287 L-14,-299 L0,-272 L14,-299 L38,-287 C48,-250 46,-200 52,-146 C24,-134 -24,-134 -52,-146 C-46,-200 -48,-250 -38,-287Z';sh('M-14,-300 L14,-300 L0,-268Z',c.skin,0);sh(D,c.top);clip(D,()=>{for(let r=0;r<6;r++)for(let i=0;i<4;i++)flower(-41+i*27+(r%2)*13,-276+r*25,4.6,(i+r)%2?'#fff':'#ffd0e0','#ffcf4d');g.fillStyle=dk(c.top,.15)+'';g.globalAlpha=.55;g.fill(P('M56,-300 L56,-130 L16,-130 C24,-190 18,-240 4,-300Z'));g.globalAlpha=1});ln('M-14,-299 L0,-272 L14,-299 M0,-272 L0,-138',3);ln('M-15,-293 C-10,-270 10,-270 15,-293',4.6,INK);ln('M-15,-293 C-10,-270 10,-270 15,-293',2.6,'#ffd23f');el(0,-272,4.6,4.6,'#ffd23f',2)}},
 dam:{low:c=>{leg(c,[-18,-168],[-20,0],c.bot,33);leg(c,[18,-168],[20,0],c.bot,33)},top:c=>{sh(TOR.tee,c.top);clip(TOR.tee,()=>{g.fillStyle=dk(c.top,.22);g.fill(P('M44,-300 L44,-150 L10,-150 C22,-190 16,-240 4,-298Z'));rr(-31,-258,23,25,3,lt(c.top,.08),2.4);ln('M-31,-250 L-8,-250',2.2);seg([[-24,-262],[-24,-246]],4,'#e24b3b');seg([[-16,-264],[-16,-246]],4,'#ffd23f');el(24,-178,8,5,'#1d1428aa')});sh('M-15,-301 L0,-282 L-15,-268 L-26,-294Z',lt(c.top,.12),3);sh('M15,-301 L0,-282 L15,-268 L26,-294Z',lt(c.top,.12),3);ln('M0,-282 L0,-157',2.6);[-262,-238,-212,-186].forEach(y=>el(0,y,2.6,2.6,'#dfe6f5',1.4))}},
 win:{low:c=>{leg(c,[-16,-168],[-18,0],c.bot,30);leg(c,[16,-168],[18,0],c.bot,30)},top:c=>{sh(TOR.tee,'#8fc7e8');ln('M-14,-300 L0,-276 L14,-300',3);seg([[0,-276],[0,-206]],9,'#2f5d9e');const D=s=>`M${s*12},-300 L${s*38},-287 C${s*44},-240 ${s*46},-160 ${s*50},-88 C${s*36},-80 ${s*18},-80 ${s*6},-84 L${s*8},-250Z`;[-1,1].forEach(s=>{sh(D(s),'#fdfdfb');if(s>0)clip(D(s),()=>{g.fillStyle='#5a6b9a2e';g.fillRect(24,-300,40,240)})});sh('M-12,-300 L-8,-250 L-28,-270Z','#eef0f2',3);sh('M12,-300 L8,-250 L28,-270Z','#eef0f2',3);rr(-38,-150,20,24,3,'#fff',2.4);rr(18,-150,20,24,3,'#f2f3f5',2.4);rr(17,-252,20,13,2,'#e4f1ff',2);seg([[-15,-296],[-19,-262],[-12,-236]],4.4,'#33384c');seg([[15,-296],[18,-262],[10,-244]],4.4,'#33384c');el(-12,-232,6,6,'#aeb8c8',2.6)}},
 man:{low:c=>{leg(c,[-17,-168],[-19,0],c.bot,32);leg(c,[17,-168],[19,0],c.bot,32)},top:c=>{sh(TOR.tee,c.top);const D=s=>`M${s*13},-300 L${s*37},-289 C${s*41},-250 ${s*39},-200 ${s*42},-162 L${s*3},-158 L${s*4},-262Z`;[-1,1].forEach(s=>{sh(D(s),'#3fbf5f');clip(D(s),()=>{g.fillStyle='#f4ffb8';g.fillRect(-50,-222,100,13);g.fillRect(-50,-190,100,13);g.fillStyle='#d8dde0';g.fillRect(-50,-218,100,5);g.fillRect(-50,-186,100,5);g.fillRect(s>0?22:-31,-300,9,80);if(s>0){g.fillStyle='#1d3a2430';g.fillRect(24,-300,30,150)}});ln(D(s))});seg([[-10,-298],[-3,-262]],2.6,'#e8e8e8');seg([[10,-298],[-1,-262]],2.6,'#e8e8e8');rr(-9,-264,15,9,4,'#ff6b3d',2.4)}},
 kid:{low:c=>{leg(c,[-13,-100],[-13,0],null,0,{a:48,b:44});leg(c,[13,-100],[13,0],null,0,{a:48,b:44});sh('M-27,-134 L27,-134 L42,-72 C14,-64 -14,-64 -42,-72Z','#24407e');ln('M-14,-130 L-22,-70 M0,-130 L0,-67 M14,-130 L22,-70',2.4,'#172c5c')},top:c=>{const D='M-28,-190 C-16,-198 16,-198 28,-190 C32,-170 28,-150 29,-128 L-29,-128 C-28,-150 -32,-170 -28,-190Z';sh(D,'#fdfdfb');ln('M0,-188 L0,-130',2);sh('M-14,-196 L0,-182 L14,-196 L10,-176 L0,-182 L-10,-176Z','#24407e',2.6)}}};
// วาดคน: x,y คือจุดยืน s ขนาด o.L o.R แขนซ้าย/ขวาบนจอ พิกัดมืออิงตัวละคร (0,0 ที่พื้น ขึ้นบนเป็นลบ)
function man(c,x,y,s,o={},T=0){if(!o.noLow&&o.shadow!==0)at(x,y,s,0,()=>el(0,3,58,9,'#1a0f2038'));at(x,y,s,0,()=>contour(()=>at(0,0,1/s,0,()=>man0(c,0,0,s,o,T))))}
function man0(c,x,y,s,o={},T=0){at(x,y,[s*(o.flip?-1:1),s],o.rot||0,()=>{const C=CLO[c.clo],k=!!c.kid,hy=k?-222:-342,nk=k?-196:-300,br=Math.sin(T*2.1)*1.1;

 if(!o.noLow)C.low(c,o);
 const S0=k?[[-25,-181],[25,-181]]:[[-35,-278],[35,-278]];
 g.save();g.translate(0,k?-128:-165);g.rotate(o.lean||0);g.translate(0,k?128:165);
 const AR=(q,i)=>q&&arm(c,[S0[i][0],S0[i][1]+br*.5],{i,...(k?{a:36,b:34,w:13,hs:.8}:{}),...q});
 const dL={to:[-52,-176],...o.L},dR={to:[52,-176],...o.R};
 if(o.L!==null&&dL.bk)AR(dL,0);if(o.R!==null&&dR.bk)AR(dR,1);
 seg([[0,nk+10],[0,nk-14]],24+LW*2,INK,'butt');seg([[0,nk+12],[0,nk-14]],24,dk(c.skin,.2),'butt');
 C.top(c,o);if(o.hold)o.hold();
 const HD=()=>at(o.hx||0,hy+br+(o.hy||0),(k?.86:1)*(c.hs||1),o.tilt||0,()=>head(c,o,T));
 if(!o.armTop)HD();
 if(o.L!==null&&!dL.bk)AR(dL,0);if(o.R!==null&&!dR.bk)AR(dR,1);if(o.armTop)HD();if(o.after)o.after();
 g.restore()})}
const SK={a:'#f3c79c',b:'#e6b07f',c:'#c98f63',d:'#d9a274'};
const FAH={hair:'fah',clo:'fah',skin:SK.a,hairc:'#4a2b3d',hairh:'#7d5164',top:'#ffc928',bot:'#4a6a9c',sleeve:.62,lash:1,shoe:'#f4f1ea'};
const MAE={hair:'mae',clo:'mae',skin:SK.b,hairc:'#5b4552',hairh:'#8b7482',top:'#9a5cc6',bot:'#5a2f7a',sleeve:0,old:1,glass:'#8d3f63',lash:0,browc:'#5b4552',hs:.98};
const GIFT={hair:'gift',clo:'gift',sh:.14,skin:SK.d,hairc:'#403442',hairh:'#6a556c',top:'#f2702c',bot:'#6f7480',sleeve:.6,lash:1,shoe:'#ffffff'};
const HONG={hair:'hong',clo:'hong',sh:.15,skin:SK.a,hairc:'#6e2b33',hairh:'#a14d52',top:'#ff6fa3',bot:'#3a3446',sleeve:.72,lash:1,old:1,browc:'#5a2430',shoe:'#d63b5e'};
const DAM={hair:'dam',clo:'dam',sh:.22,skin:SK.d,hairc:'#3e3942',hairh:'#68606c',top:'#2c4a8a',bot:'#4d463f',sleeve:1.45,stub:1,bag:1,shoe:'#6b4a35'};
const WIN={hair:'win',clo:'win',sh:.04,skin:SK.a,hairc:'#3d3842',hairh:'#655c6c',top:'#fdfdfb',bot:'#59616e',sleeve:1.86,glass:'#3a3f55',shoe:'#3b2a26'};
const MAN={hair:'man',clo:'man',vest:1,skin:SK.c,hairc:'#e9e4da',hairh:'#bdb5a6',top:'#c9b07a',bot:'#7d6a45',sleeve:.7,old:1,must:'#f3efe6',browc:'#e9e4da',shoe:'#33262a'};
const KID={hair:'kae',clo:'kid',sh:.03,skin:SK.a,hairc:'#4b3542',hairh:'#765362',top:'#fdfdfb',bot:'#24407e',sleeve:.7,lash:1,shoe:'#2a2430'};

// เวที 16:9: กล้อง แสง เบลอ พื้นผิว
const W=1920,H=1080;let main,DD=1;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
const on=(c,fn)=>{const p=g;g=c.getContext('2d');try{fn()}finally{g=p}};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// ภาพนิ่งละเอียด วาดครั้งเดียวเก็บไว้
const ST={};function stat(k,x,y,w,h,fn,sc=1.4){if(!ST[k]){const c=mk(w*sc,h*sc);on(c,()=>{g.scale(sc,sc);g.translate(-x,-y);fn()});ST[k]=c}g.drawImage(ST[k],x,y,w,h)}
// เบลอ: วาดลงแผ่นเล็กแล้วขยาย
const BC={};function blur(px,fn,al=1){if(px<.8)return fn();const f=Math.max(1,px/2.2),w=W*DD/f,h=H*DD/f,k=Math.round(w)+'';let c=BC[k]||(BC[k]=[mk(w,h),mk(w,h)]);const[a,b]=c,M=g.getTransform();on(a,()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,a.width,a.height);g.setTransform(M.a/f,M.b/f,M.c/f,M.d/f,M.e/f,M.f/f);fn()});on(b,()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,b.width,b.height);g.filter='blur(1.7px)';g.drawImage(a,0,0);g.filter='none'});g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=al;g.imageSmoothingQuality='high';g.drawImage(b,0,0,W*DD,H*DD);g.restore()}
// กล้อง: จุดกลางภาพ x,y ซูม z เอียง r
const cam=(x,y,z,r,fn)=>{g.save();g.translate(W/2,H/2);if(r)g.rotate(r);g.scale(z,z);g.translate(-x,-y);fn();g.restore()};
// แสงจริง: แผ่นแสงคูณทับภาพ L=[x,y,รัศมี,สี,แรง,บีบแนวตั้ง]
let LMC;function light(base,L,glow=1){if(!LMC)LMC=mk(480,270);const M=g.getTransform(),CW=g.canvas.width,CH=g.canvas.height,f=CW/480;on(LMC,()=>{g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle=base;g.fillRect(0,0,480,270);g.setTransform(M.a/f,M.b/f,M.c/f,M.d/f,M.e/f,M.f/f);g.globalCompositeOperation='lighter';L.forEach(l=>{if(typeof l==='function')return l();const[x,y,r,c,a=1,sq=1]=l;g.save();g.translate(x,y);g.scale(1,sq);g.globalAlpha=a;g.fillStyle=rad(0,0,0,r,[[0,c],[.35,c+'a0'],[.7,c+'34'],[1,c+'00']]);g.fillRect(-r,-r,r*2,r*2);g.restore()})});
 g.save();g.setTransform(1,0,0,1,0,0);g.imageSmoothingQuality='high';g.globalCompositeOperation='multiply';g.drawImage(LMC,0,0,CW,CH);g.restore();
 if(glow){g.save();g.globalCompositeOperation='screen';L.forEach(l=>{if(typeof l==='function')return;const[x,y,r,c,a=1,sq=1]=l;g.save();g.translate(x,y);g.scale(1,sq);g.globalAlpha=a*.17*glow;g.fillStyle=rad(0,0,0,r*.8,[[0,c],[1,c+'00']]);g.fillRect(-r,-r,r*2,r*2);g.restore()});g.restore()}}
// แสงเฉพาะตัว: วาดของลงแผ่นแยก ใส่แสง แล้วแปะเฉพาะส่วนที่มีของ
let L1,L2;function lit(fn,base,L,glow=.5){if(!L1||L1.width!==W*DD){L1=mk(W*DD,H*DD);L2=mk(W*DD,H*DD)}const M=g.getTransform();const cl0=c=>on(c,()=>{g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,c.width,c.height)});cl0(L1);cl0(L2);on(L1,()=>{g.setTransform(M);fn()});on(L2,()=>{g.drawImage(L1,0,0);g.setTransform(M);light(base,L,glow);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';g.drawImage(L1,0,0);g.globalCompositeOperation='source-over'});g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(L2,0,0);g.restore()}
// ก้อนรูปทรงมือวาด
const blob=(R,x,y,rx,ry,n=10,j=.35)=>{const p=[];for(let i=0;i<n;i++){const a=i/n*TAU,k=1-j/2+R()*j;p.push([x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k])}const q=new Path2D();const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=m(p[n-1],p[0]);q.moveTo(...s);p.forEach((c,i)=>q.quadraticCurveTo(...c,...m(c,p[(i+1)%n])));q.closePath();return q};
// เนื้อกระดาษพิมพ์
let GR;function grain(t){if(!GR){GR=mk(512,512);on(GR,()=>{const R=rng(7),d=g.createImageData(512,512);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)})}g.save();g.setTransform(DD,0,0,DD,0,0);g.globalCompositeOperation='overlay';g.globalAlpha=.085;const k=Math.floor(t*8),ox=-(k*137%256),oy=-(k*91%256);for(let y=oy;y<H;y+=512)for(let x=ox;x<W;x+=512)g.drawImage(GR,x,y);g.restore()}
const vig=(a=.5,c='8,6,26')=>{g.save();g.setTransform(DD,0,0,DD,0,0);g.fillStyle=(()=>{const q=g.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,H*1.08);q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(1,`rgba(${c},${a})`);return q})();g.fillRect(0,0,W,H);g.restore()};
const VO={n:['#ffffff',''],f:['#ffe27a','ฟ้าใส'],m:['#e2cdff','แม่'],p:['#d9f3ff','แม่ในสาย']};
function sub(s,who,a=1){if(!s)return;g.save();g.setTransform(DD,0,0,DD,0,0);g.globalAlpha=a;const c=VO[who||'n'];g.font='600 48px K';const w=g.measureText(s).width;txt(s,W/2,992,48,c[0],{w:600,o:13,oc:'#150d1e'});if(c[1]){g.font='600 27px K';const v=g.measureText(c[1]).width+34;rr(W/2-v/2,920,v,38,19,'#150d1ecc',0);txt(c[1],W/2,940,27,c[0],{w:600})}g.restore()}
// เส้นด้ายเสียง: ภาพประจำเรื่อง เสียงจากสายไหลออกมาเป็นเส้นด้ายขาว
function thread(P,t,{p=1,w=3,amp=9,n=70,s=0,a=1}={}){const B=u=>{const m=P.length-1,i=Math.min(m-1,Math.floor(u*m)),f=u*m-i,q=k=>P[Math.max(0,Math.min(m,k))],h=d=>{const a0=q(i-1)[d],b=q(i)[d],c=q(i+1)[d],e=q(i+2)[d];return .5*(2*b+(c-a0)*f+(2*a0-5*b+4*c-e)*f*f+(3*b-a0-3*c+e)*f*f*f)};return[h(0),h(1)]};
 for(let k=0;k<3;k++){const L=[];for(let i=0;i<=n;i++){const u=i/n;if(u>p)break;const[x,y]=B(u),e=Math.sin(Math.PI*Math.min(1,u*1.02))**.6,q=u*16-t*3+k*2.1+s;L.push([x+Math.cos(q*.7)*amp*.6*e,y+Math.sin(q)*amp*e*(k?1:.8)])}if(L.length<2)return;g.save();g.globalAlpha=a;if(k===0){g.globalCompositeOperation='screen';seg(L,w*9,'#7fc4ff26');seg(L,w*4.4,'#cfe9ff3c')}seg(L,w,k===1?'#ffffff':k===2?'#ffe9bf':'#dff1ff');if(k===1)L.forEach((q,i)=>{if(i%11===5)el(q[0],q[1],w*1.7,w*1.7,'#fff')});g.restore()}}

// หน้าและผมคุณฟิลด์ คัดลอกจากลายน้ำช่องที่ใช้จริง (bn.js, bn2.js)
HAIR.field={f:(c,t)=>at(t*3,-5,.57,0,()=>{const w=LW/.57/LK;sh('M-95,10 L-104,26 C-122,-20 -116,-60 -86,-84 Q-92,-92 -104,-94 Q-74,-104 -58,-100 C-34,-120 -10,-118 4,-106 Q10,-116 24,-122 Q26,-112 34,-108 C70,-108 96,-88 102,-60 Q112,-62 120,-58 Q112,-40 110,-20 Q110,10 102,28 L95,10 Q96,-2 84,18 Q82,-6 70,-16 Q72,-4 64,4 Q60,-18 44,-30 Q46,-20 40,-12 Q30,-38 -4,-56 Q-12,-34 -34,-14 Q-36,-22 -34,-30 Q-52,-18 -60,6 Q-70,-4 -70,-16 Q-82,-4 -84,20 Q-96,-2 -95,10Z',c.hairc,w);hl('M-66,-52 C-56,-76 -40,-88 -20,-92',11);hl('M52,-84 C66,-78 76,-66 80,-54',9,.2)}),k:c=>HAIR.fah.k(c)};
BROW.hid=[-15,0];
const FIELD={hair:'field',clo:'field',sh:.1,skin:'#ffdcbc',hairc:'#2b2c3e',hairh:'#5a5d7c',top:'#fdfdff',bot:'#2f3f74',sleeve:1.86,shoe:'#fff',iris:'#3a2a3a',hs:1.16,bw:5};
{const e0=eye;eye=(x,y,k,o,c,far)=>{e0(x,y,k,o,c,far);const t=o['ey'+(k<0?'L':'R')]||o.ey||'open';if(!/open|wide|half/.test(t))return;const L=o.look||[0,0],ir=t==='wide'?6:8.6;at(x+L[0]*4,y+L[1]*4+1,1,0,()=>{g.save();g.beginPath();g.ellipse(0,0,ir,ir*1.12,0,0,TAU);g.clip();g.fillStyle=lin(0,0,0,ir*1.2,[[0,'#ffb07000'],[1,'#ffb070cc']]);g.fillRect(-ir,0,ir*2,ir*1.3);g.restore();el(ir*.42,ir*.5,ir*.17,ir*.17,'#ffffffdd')})}}
HAIR.field.f=(c,t)=>at(t*3,-5,.57,0,()=>{const w=LW/.57/LK,D='M-95,10 L-104,26 C-122,-20 -116,-60 -86,-84 Q-92,-92 -104,-94 Q-74,-104 -58,-100 C-34,-120 -10,-118 4,-106 Q10,-116 24,-122 Q26,-112 34,-108 C70,-108 96,-88 102,-60 Q112,-62 120,-58 Q112,-40 110,-20 Q110,10 102,28 L95,10 Q96,-2 84,18 Q82,-6 70,-16 Q72,-4 64,4 Q60,-18 44,-30 Q46,-20 40,-12 Q30,-38 -4,-56 Q-12,-34 -34,-14 Q-36,-22 -34,-30 Q-52,-18 -60,6 Q-70,-4 -70,-16 Q-82,-4 -84,20 Q-96,-2 -95,10Z';
 sh(D,'#2b2c3e',0);clip(D,()=>{g.fillStyle=lin(0,-120,0,30,[[0,'#4a5488'],[.45,'#2d3050'],[1,'#1b1b2c']]);g.fillRect(-130,-130,260,170);
  sh('M-100,-34 C-88,-66 -56,-82 -26,-84 L-34,-68 L-44,-76 L-54,-56 L-64,-66 L-74,-42 L-82,-52 L-92,-22Z','#8ea2e6aa',0);sh('M30,-86 C62,-84 86,-66 98,-36 L88,-46 L82,-34 L70,-58 L62,-50 L50,-72 L42,-64Z','#8ea2e688',0);
  ln('M4,-104 C-20,-90 -34,-66 -36,-30 M-6,-100 C-40,-92 -62,-64 -68,-22 M-40,-104 C-74,-92 -94,-56 -92,-6 M8,-104 C24,-84 34,-60 40,-20 M14,-104 C44,-94 60,-60 64,-6 M34,-104 C72,-94 88,-50 84,8 M60,-98 C92,-80 102,-40 100,10 M2,-100 C0,-84 0,-74 -4,-60',2.6,'#141524aa');
  ln('M-2,-98 C-28,-86 -44,-62 -48,-28 M20,-98 C42,-82 54,-54 56,-22 M-52,-98 C-78,-80 -86,-50 -82,-10',2,'#a9b6f266')});ln(D,w);});

// ตัวเอกประจำช่อง 3 แบบ
const FF={a:0};
// ---- หุ่นที่ปรับไหล่ คอ ขนาดหัว และมีของข้างหลังได้
function hero0(c,o={},T=0){at(0,0,[o.flip?-1:1,1],0,()=>{const br=Math.sin(T*2.1)*1.1,sx=c.shx||35,sy=c.shy||-278,w=c.aw||17;
 const S0=[[-sx,sy],[sx,sy]];g.save();g.translate(0,-165);g.rotate(o.lean||0);g.translate(0,165);if(c.behind)c.behind(c,o,T);g.restore();
 if(!o.noLow)c.low(c,o);g.save();g.translate(0,-165);g.rotate(o.lean||0);g.translate(0,165);
 const AR=(q,i)=>q&&arm(c,[S0[i][0],S0[i][1]+br*.5],{i,w,...q});if(o.L&&o.L.bk)AR(o.L,0);if(o.R&&o.R.bk)AR(o.R,1);
 const nw=c.nw||24;seg([[0,-288],[0,-318]],nw+LW*2,INK,'butt');seg([[0,-286],[0,-318]],nw,dk(c.skin,.2),'butt');
 c.topf(c,o,T);const h=c.hs2||[1.16,1.16];at(o.hx||0,(c.hy||-342)+br+(o.hy||0),h,o.tilt||0,()=>{(c.headf||head)(c,o,T);if(c.hat)c.hat(c,o,T)});
 if(c.scarf)c.scarf(c,o,T);
 if(o.L&&!o.L.bk)AR(o.L,0);if(o.R&&!o.R.bk)AR(o.R,1);g.restore()})}
// ---- แสงขอบ เงา เส้นแดงข้างเดียว (วิธีเดียวกับแบนเนอร์ช่อง)
function figure(fn,{dir=1,warm='#ffd08a',shade='#2a1036',rim=9,sh=.42,red=5,scr=.24,amb='#2a103600'}={}){const cw=g.canvas.width,ch=g.canvas.height,M=g.getTransform(),k=DD;const N=()=>mk(cw,ch),D=(c,f)=>{on(c,f);return c};
 const L=D(N(),()=>{g.setTransform(M);const r=RIM;RIM=0;fn();RIM=r;g.setTransform(1,0,0,1,0,0)});rim*=k;
 const cut=(dx,dy,col,b)=>{const a=D(N(),()=>{g.drawImage(L,0,0);g.globalCompositeOperation='destination-out';g.drawImage(L,dx,dy);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,cw,ch)});return D(N(),()=>{g.filter=`blur(${b*k}px)`;g.drawImage(a,0,0);g.filter='none';g.globalCompositeOperation='destination-in';g.drawImage(L,0,0)})};
 const hi=cut(-rim*dir,rim*.45,warm,2.4),lo=cut(rim*2.6*dir,-rim*.7,shade,9);
 on(L,()=>{g.globalCompositeOperation='multiply';g.globalAlpha=sh;g.drawImage(lo,0,0);g.globalCompositeOperation='overlay';g.globalAlpha=.85;g.drawImage(hi,0,0);g.globalCompositeOperation='screen';g.globalAlpha=scr;g.drawImage(hi,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-atop';g.fillStyle=amb;g.fillRect(0,0,cw,ch)});
 const tint=col=>D(N(),()=>{g.drawImage(L,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,cw,ch)});g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=.5;g.filter=`blur(${16*k}px)`;g.drawImage(tint('#08020f'),-14*dir*k,14*k);g.filter='none';g.globalAlpha=1;if(red){const q=tint(RED);for(let i=1;i<=red*k;i++)g.drawImage(q,i,i*.5)}g.drawImage(L,0,0);g.restore()}
const hero=(c,x,y,s,o={},T=.4,f={})=>{el(x,y+2,74*s*(c.fat||1),12*s,'#07020c66');el(x,y+2,52*s*(c.fat||1),7*s,'#07020c77');figure(()=>thin(.72,()=>at(x,y,s,0,()=>contour(()=>hero0(c,o,T)))),f)};
// ---- ป้ายห้าม: วงแดงเก่า มีภาพข้างในได้
const GL={phone:()=>{rr(-15,-27,30,54,6,INK,0);rr(-11,-20,22,34,2,'#fff',0);el(0,20,3,3,'#fff')},door:()=>{rr(-19,-29,38,58,2,INK,0);rr(-13,-23,26,46,1,'#fff',0);sh('M-13,-23 L6,-17 L6,29 L-13,23Z',INK,0);el(2,4,2.4,2.4,'#fff')},back:()=>{el(-4,-17,10,10,INK);sh('M-18,28 C-18,2 -12,-5 -4,-5 C4,-5 10,2 10,28Z',INK,0);ln('M12,-26 C26,-24 26,-6 14,-6',5);sh('M18,-14 L6,-5 L18,3Z',INK,0)},heart:()=>{sh('M0,26 C-34,2 -26,-24 -9,-22 C-3,-21 0,-16 0,-13 C0,-16 3,-21 9,-22 C26,-24 34,2 0,26Z',INK,0);ln('M2,-14 L-7,-2 L6,6 L-3,20',4,'#fff')},eye:()=>{sh('M-30,0 C-16,-22 16,-22 30,0 C16,22 -16,22 -30,0Z',INK,0);el(0,0,12,12,'#fff');el(0,0,6,6,INK)},bowl:()=>{sh('M-27,-2 L27,-2 C25,20 12,25 0,25 C-12,25 -25,20 -27,-2Z',INK,0);ln('M-10,-10 C-15,-18 -5,-20 -10,-28 M6,-10 C1,-18 11,-20 6,-28',4)},key:()=>key(0,0,.62,.7,INK,1),hand:()=>{rr(-15,-4,28,28,9,INK,0);[-12,-4,4,11].forEach((x,i)=>seg([[x,2],[x,[-18,-25,-23,-15][i]]],6.6,INK));seg([[13,10],[23,-2]],7,INK)},foot:()=>{at(-10,3,1,-.1,()=>{el(0,0,8,14,INK);el(0,20,6,7,INK)});at(12,-9,1,.1,()=>{el(0,0,8,14,INK);el(0,20,6,7,INK)})},clock:()=>{el(0,0,26,26,INK);el(0,0,20,20,'#fff');ln('M0,-13 L0,0 L4,-12',4.4)},cat:()=>{sh('M-22,24 L-22,-10 L-19,-27 L-7,-16 L7,-16 L19,-27 L22,-10 L22,24Z',INK,0);el(-8,0,3.4,4.6,'#fff');el(8,0,3.4,4.6,'#fff')},mouth:()=>{sh('M-27,0 C-14,-17 -6,-15 0,-9 C6,-15 14,-17 27,0 C14,22 -14,22 -27,0Z',INK,0);ln('M-18,1 L18,1',4,'#fff')},q:()=>txt('?',0,2,62,'#c9b8a4')};
function key(x,y,s,r,c,flat){at(x,y,s,r,()=>{const d=()=>{g.beginPath();g.arc(0,-22,17,0,TAU);g.arc(0,-24,7,0,TAU,true);g.fill();g.fillRect(-4.5,-8,9,50);g.fillRect(4,20,11,7);g.fillRect(4,32,8,7)};if(!flat){g.fillStyle='#0008';g.save();g.translate(3,4);d();g.restore();g.lineWidth=5;g.strokeStyle=INK;g.beginPath();g.arc(0,-22,17,0,TAU);g.moveTo(-4.5,-6);g.lineTo(-4.5,42);g.lineTo(4.5,42);g.lineTo(4.5,39);g.lineTo(12,39);g.lineTo(12,32);g.lineTo(4.5,32);g.lineTo(4.5,27);g.lineTo(15,27);g.lineTo(15,20);g.lineTo(4.5,20);g.lineTo(4.5,-6);g.stroke()}g.fillStyle=c;d();if(!flat){g.fillStyle='#ffffff55';g.fillRect(-3,-6,2.6,46);g.beginPath();g.arc(0,-22,14,3.4,4.9);g.lineWidth=3;g.strokeStyle='#ffffff77';g.stroke()}})}
function disc(x,y,r,rot,gl,o={}){at(x,y,r/50,rot,()=>{const lw=o.lw??4;el(0,0,50,50,o.red||'#e2312b',lw);el(0,0,o.in||36,o.in||36,o.wh||'#f7efe0',lw*.8);if(gl)at(0,0,.74,0,()=>GL[gl]());if(!o.blank)at(0,0,1,.785,()=>{g.fillStyle=INK;g.fillRect(-37,-7-lw*.45,74,14+lw*.9);g.fillStyle=o.red||'#e2312b';g.fillRect(-39,-7,78,14)});
 const p=new Path2D();p.arc(0,0,49,0,TAU);if(o.age){const R=rng(o.seed||3);clip(p,()=>{for(let i=0;i<7*o.age;i++){const a=R()*TAU,q=30+R()*22,X=Math.cos(a)*q,Y=Math.sin(a)*q;g.fillStyle=`rgba(${110+R()*40|0},${50+R()*20|0},20,${.25+R()*.4})`;g.fill(blob(R,X,Y,4+R()*11,3+R()*8,8,.8));if(R()>.55){g.fillStyle='#6b2f1444';g.fillRect(X-1.5,Y,3+R()*3,14+R()*30)}}g.fillStyle='#1a0a1433';g.fill(P('M60,-60 L60,60 L-34,60 C14,44 40,10 34,-60Z'))})}
 at(-26,-26,1,-.78,()=>{g.fillStyle='#ffffff88';g.fillRect(-9,-13,18,4);g.fillRect(-5,-6.5,10,2.4)});if(o.bolt!==0){el(0,-43,2.6,2.6,'#3a2a2a');el(0,43,2.6,2.6,'#3a2a2a')}})}
// ======== แบบ 1 ฟิลด์ คนติดป้ายห้าม
const boot=(x,c,k=1)=>at(x,0,[k,1],0,()=>{const D='M-18,-62 L18,-62 L17,-18 C26,-13 32,-8 32,0 L-19,0 C-21,-16 -19,-34 -18,-62Z';sh(D,c);clip(D,()=>{g.fillStyle=dk(c,.24);g.fill(P('M8,-64 L30,-64 L34,4 L10,4 C13,-20 11,-40 8,-64Z'));g.fillRect(-22,-7,60,8);g.fillStyle='#ffffff66';g.fillRect(-12,-52,4.4,30)});ln(D);ln('M-18,-53 L18,-53',2.4)});
// ปอยผมบอกอารมณ์
const TUFT={n:'M-15,2 C-20,-14 -12,-26 4,-29 C-2,-22 1,-17 8,-15 C16,-22 26,-20 31,-11 C22,-13 17,-6 16,4Z',up:'M-19,4 L-27,-20 L-15,-7 L-14,-37 L-5,-9 L1,-43 L6,-9 L16,-37 L16,-7 L28,-20 L20,4Z',mad:'M-12,4 L-20,-14 L-5,-14 L-13,-42 L17,-20 L4,-19 L15,4Z',joy:'M-9,4 C-11,-4 -7,-9 -2,-12 C-18,-15 -24,-29 -14,-36 C-7,-40 -1,-35 1,-29 C3,-35 9,-40 16,-36 C25,-29 18,-15 4,-12 C8,-9 11,-4 10,4Z',sad:'M-13,4 C-14,-9 -5,-15 6,-14 C20,-13 31,-4 33,13 C24,4 18,3 13,8Z'};
const F1={...FIELD,shx:36,sleeve:1.8,top:'#d8302b',sh:.2,bot:'#2b3560',
 behind:(c,o)=>{if(o.noDisc)return;seg([[6,-300],[30,-128]],11+LW*2,INK);seg([[6,-300],[30,-128]],11,'#c98f52');disc(o.dx||4,-376,114,.02,null,{lw:4.6,bolt:0,wh:'#fff8ea',in:40.5})},
 low:c=>{leg(c,[-17,-168],[-21,0],c.bot,31);leg(c,[17,-168],[21,0],c.bot,31);boot(-22,'#ffc21f',-1);boot(22,'#ffc21f',1)},
 topf:c=>{const D='M-40,-287 C-28,-297 -20,-299 -15,-301 L0,-262 L15,-301 C20,-299 28,-297 40,-287 C46,-262 42,-222 46,-148 C20,-139 -20,-139 -46,-148 C-42,-222 -46,-262 -40,-287Z';sh('M-22,-302 L22,-302 L10,-240 L-10,-240Z','#f6f3ff');ln('M0,-284 L0,-250',2);
  sh(D,c.top);clip(D,()=>{g.fillStyle=dk(c.top,.24);g.fill(P('M50,-300 L50,-130 L14,-130 C26,-180 22,-240 8,-300Z'));g.fillStyle='#efe9dc';g.fillRect(-60,-177,120,11);g.fillStyle='#bdb3b8';g.fillRect(8,-177,60,11);ln('M-60,-177 L60,-177 M-60,-166 L60,-166',2);ln('M-37,-206 C-28,-200 -20,-201 -14,-205 M-39,-190 C-30,-185 -22,-186 -16,-189 M40,-214 C34,-207 28,-206 22,-209 M-36,-256 C-32,-250 -29,-246 -24,-244',2,dk(c.top,.42));ln('M-41,-150 C-20,-143 20,-143 42,-150',2,dk(c.top,.4))});ln('M0,-262 L0,-142',3);ln('M3.5,-258 L3.5,-146',1.6,'#ffd98a');rr(-4,-246,8,12,2,'#ffd23f',2);
  clip(D,()=>{seg([[-37,-300],[60,-164]],15+LW*2,INK,'butt');seg([[-37,-300],[60,-164]],15,'#fff8ea','butt')});ln(D);at(6,-240,1,.957,()=>rr(-8,-10,16,20,3,'#ffd23f',2.6));
  rr(-34,-232,25,24,3,lt(c.top,.1),2.4);ln('M-34,-225 L-9,-225',2);seg([[-28,-241],[-28,-226]],4,'#2a62b8');seg([[-20,-243],[-20,-226]],4,'#ffc21f');
  sh('M-17,-303 L0,-280 L-14,-262 L-30,-293Z','#fff',2.8);sh('M17,-303 L0,-280 L14,-262 L30,-293Z','#e3e2f4',2.8)}};
{const f0=HAIR.field.f;HAIR.field.f=(c,t,T,o={})=>{at(t*4-1,-62,o.tz||1.05,(o.tf==='up'?Math.sin(T*30)*.04:0),()=>{const D=TUFT[o.tf||'n'];sh(D,'#2b2c3e');clip(D,()=>{g.fillStyle='#4a5488';g.fill(P('M-30,-60 L-4,-60 L-10,10 L-40,10Z'))});ln(D)});f0(c,t,T,o)}}
const bucket=()=>{ln('M-23,34 C-23,-4 23,-4 23,34',4.4+LW);ln('M-23,34 C-23,-4 23,-4 23,34',4,'#c8ccd4');const D='M-26,32 L26,32 L20,82 L-20,82Z';sh(D,'#aab2c0');clip(D,()=>{g.fillStyle='#6b7488';g.fillRect(8,20,30,70);g.fillStyle='#f6eedb';g.fill(P('M-30,28 L30,28 L28,40 C20,42 18,56 12,56 C8,56 10,42 2,42 C-6,42 -6,64 -12,64 C-18,64 -14,44 -28,42Z'))});ln(D);el(0,32,26,6.5,'#fff6e2',LW);txt('กาว',0,68,13,INK)};
const brush=()=>{seg([[0,34],[0,-34]],9+LW*2,INK);seg([[0,34],[0,-34]],9,'#d99a55');rr(-23,-52,46,19,4,'#8c4a2e');sh('M-21,-52 L21,-52 L24,-82 C12,-76 6,-88 -2,-80 C-10,-88 -16,-78 -24,-82Z','#f4e6c6');ln('M-12,-56 L-13,-74 M0,-56 L0,-74 M12,-56 L13,-72',2,'#b99a68')};
const PO1={ey:'half',mo:'flat',br:'hid',look:[.1,0],L:{to:[-64,-166],h:'hold',ang:1.57,item:()=>at(9,0,1,-1.57,bucket)},R:{to:[78,-236],h:'hold',ang:-.35,fl:0,item:()=>at(12,0,1,.42,brush)}};

// หน้าฟิลด์ตามรูปโปรไฟล์ช่อง ใส่บนชุดแดงเดิม (v: a เหมือนโปรไฟล์ / b ละมุน / c ละมุนมีแววตา)
const HD='M-95,10 L-104,26 C-122,-20 -116,-60 -86,-84 Q-92,-92 -104,-94 Q-74,-104 -58,-100 C-34,-120 -10,-118 4,-106 Q10,-116 24,-122 Q26,-112 34,-108 C70,-108 96,-88 102,-60 Q112,-62 120,-58 Q112,-40 110,-20 Q110,10 102,28 L95,10 Q96,-2 84,18 Q82,-6 70,-16 Q72,-4 64,4 Q60,-18 44,-30 Q46,-20 40,-12 Q30,-38 -4,-56 Q-12,-34 -34,-14 Q-36,-22 -34,-30 Q-52,-18 -60,6 Q-70,-4 -70,-16 Q-82,-4 -84,20 Q-96,-2 -95,10Z';
const VP={a:{f:'M-90,-8 C-90,-104 90,-104 90,-8 C97,76 48,84 0,84 C-48,84 -97,76 -90,-8Z',h:['#30323f','#2b2c3a','#23242f'],sk:'#ffe3cc'},
 b:{f:'M-89,-8 C-89,-104 89,-104 89,-8 C94,60 50,87 0,87 C-50,87 -94,60 -89,-8Z',h:['#3a3f5c','#2b2e44','#1d1e2c'],sk:'#ffdfc4'},
 c:{f:'M-88,-8 C-88,-104 88,-104 88,-8 C91,48 50,90 0,91 C-50,90 -91,48 -88,-8Z',h:['#46508a','#2d3154','#1b1c2e'],sk:'#ffdcbc'}};
VP.d=VP.e=VP.b; // d เบื่อโลก, e หน้านิ่ง (ปอยผมบอกอารมณ์แทน)
function headP(c,o,T=0){const Z=c.hv==='d',N=c.hv==='e',v=Z||N?'b':c.hv,V=VP[v],K=.6,q=n=>n/LK,W=LW/K/LK,X=o.xp||'calm',S=V.sk,lk=(o.look||[0,0])[0]*8;at(0,c.hdy||0,K,0,()=>{
 [-1,1].forEach(d=>{el(d*92,16,17,20,S,W);el(d*93,18,8,10,'#b4543a44')});
 sh(V.f,S,0);clip(V.f,()=>{g.fillStyle='#7a2f2020';g.beginPath();g.ellipse(58,74,122,46,-.3,0,TAU);g.fill();if(v!=='a')at(5,13,1,0,()=>{g.fillStyle='#b8604a26';g.fill(P(HD))});[-1,1].forEach(d=>el(d*(v==='a'?62:60),v==='a'?36:38,v==='a'?15:17,9.5,'#ff7a6a55'))});ln(V.f,W);
 const D=TUFT[X==='scared'?'up':X==='mad'?'mad':X==='joy'?'joy':'n'];at(0,-106,1.35,X==='scared'?Math.sin(T*30)*.04:0,()=>{sh(D,V.h[1],W/1.35)});
 sh(HD,V.h[1],0);clip(HD,()=>{g.fillStyle=lin(0,-120,0,30,[[0,V.h[0]],[.5,V.h[1]],[1,V.h[2]]]);g.fillRect(-130,-130,260,170);
  if(v==='a'){g.save();g.lineCap='round';g.strokeStyle='#ffffff2c';g.lineWidth=9;g.beginPath();g.ellipse(0,-30,70,44,0,3.5,5.6);g.stroke();g.restore()}
  else{g.save();g.lineCap='round';g.strokeStyle=v==='b'?'#ffffff33':'#93a6ee77';g.lineWidth=11;g.beginPath();g.ellipse(0,-26,78,54,0,3.45,4.35);g.stroke();g.beginPath();g.ellipse(0,-26,78,54,0,4.52,4.72);g.stroke();if(v==='c'){g.strokeStyle='#93a6ee44';g.beginPath();g.ellipse(0,-26,78,54,0,5.25,5.8);g.stroke()}g.restore();
   ln('M4,-104 C-14,-90 -30,-70 -35,-34 M-40,-104 C-66,-88 -72,-56 -69,-22 M8,-104 C26,-84 38,-62 42,-34 M40,-106 C66,-86 74,-54 71,-22',q(3.4),'#0d0e1a77')}});ln(HD,W);
 // ตา คิ้ว ปาก
 const E=d=>d*36+lk,ink='#2a1a1c';g.save();g.translate(0,(o.look||[0,0])[1]*6);[-1,1].forEach(d=>{const x=E(d);if(o.blink){ln(`M${x-17},9 C${x-8},14 ${x+8},14 ${x+17},9`,q(6));at(x,-23,[d,1],0,()=>ln('M-14,0 Q0,-3.5 15,0',q(7.4),V.h[2]));return}
  if(X==='scared'&&!N){el(x,8,22,24,'#fffdf4',W*.85);el(x+1,9,6.5,7.5,ink)}
  else if(X==='joy'&&!Z&&!N){g.save();g.lineCap='round';g.strokeStyle=INK;g.lineWidth=6.6;g.beginPath();g.arc(x,17,14.5,3.5,5.95);g.stroke();g.restore()}
  else if(v==='a'){if(X==='mad'){el(x,9,9,13,ink);el(x+3,4,3.6,4.2,'#fff')}else{el(x,9,9.6,9,ink);el(x+3.6,4.4,3.8,2.8,'#fff')}ln(`M${x-15},${X==='mad'?-6+(d<0?-3:5):0} L${x+15},${X==='mad'?-6+(d<0?5:-3):0}`,q(6.4))}
  else{const big=v==='b',top=N?(X==='scared'?-6:X==='mad'?4:2.5):Z?(X==='mad'?7:8):X==='mad'?-1:big?-1:-2;at(x,10,[d,1],0,()=>{
    if(!big)sh('M-17,2 C-16,-13 16,-15 18,1 C17,13 8,17 0,17 C-9,17 -16,12 -17,2Z','#fffdf6',0);
    g.save();g.beginPath();g.rect(-24,top-(N&&X!=='scared'?4.5:9),48,40);g.clip();const r=big?13.5:11.5;at(lk*.12,1,[d,1],0,()=>{el(0,0,r,r*1.18,'#241620');el(0,1.5,r*.84,r*.98,lin(0,-r,0,r,[[0,'#2a1a22'],[.55,big?'#4a2c2a':'#6a4030'],[1,big?'#8a5a40':'#c98a58']]));el(0,0,r*.42,r*.5,'#150c12');el(-r*.34,Z?r*.1:N&&X!=='scared'?-r*.12:-r*.36,r*(Z?.27:.33),r*(Z?.27:.36),'#fff');el(r*.36,r*.42,r*.18,r*.18,'#ffffffcc')});g.restore();
    if(Z){ln('M-9,21.5 Q1,25 11,20.5',q(2.6),'#c98a74');ln('M-13,-11 Q2,-16 16,-8',q(2.6),'#c98a74')}ln(N?(X==='scared'?'M-18,-5 C-10,-14 10,-14 19,-5':X==='mad'?'M-19,1.5 L20,-3':'M-19,-1.5 C-8,-3.5 8,-3.5 20,-1.5'):Z?(X==='mad'?'M-20,3 C-8,0 8,-5 21,-6':'M-20,-3 C-8,-5 8,-3 21,3'):X==='mad'?`M-20,${top-1} C-10,${top-8} 6,${top-13} 21,${top-12}`:`M-19,${top-3} C-10,${top-10} 8,${top-11} 20,${top-4}`,q(6.6))})}
  const by=v==='a'?-20:-23;at(x,by,[d,1],0,()=>ln(N?(X==='scared'?'M-14,-5 Q0,-9 15,-5':X==='mad'?'M-14,5 Q0,2 15,-1':'M-14,0 Q0,-3.5 15,0'):Z&&X==='calm'?'M-14,-5 Q1,-8 15,1':Z&&X==='joy'?'M-14,-8 Q1,-13 15,-5':X==='mad'?'M-15,9 Q0,-1 15,-7':X==='scared'?'M-14,-14 Q2,-15 14,-8':X==='joy'?'M-14,-3 Q0,-11 14,-4':'M-13,1 Q1,-6 14,0',q(v==='a'?8:7.4),V.h[2]))});
 if(v!=='a')ln(`M${lk*1.2-3},33 Q${lk*1.2+1},37 ${lk*1.2+5},33`,q(3.4),'#a8604e');
 const m=lk*1.1,y=v==='a'?48:53;
 if(o.talk>.15)el(m,y+1,8.5,2+7*o.talk,'#6d2422',W*.8);else if(N)ln(`M${m-10.5},${y} L${m+10.5},${y}`,q(6));else if(Z&&X==='calm')ln(`M${m-10},${y+2} Q${m-1},${y-1} ${m+11},${y+3}`,q(6));else if(Z&&X==='joy')ln(`M${m-11},${y-2} Q${m+1},${y+6} ${m+12},${y-3}`,q(6));else if(X==='joy'){const d=`M${m-17},${y-8} Q${m},${y-2} ${m+17},${y-8} Q${m+12},${y+17} ${m},${y+17} Q${m-12},${y+17} ${m-17},${y-8}Z`;sh(d,'#8a2c28',0);clip(d,()=>el(m,y+17,10,7,'#ff8a80'));ln(d,q(5.6))}
 else if(X==='scared')el(m,y+3,9,11,'#6d2422',W*.8);
 else if(X==='mad')ln(`M${m-11},${y+4} Q${m},${y-5} ${m+11},${y+4}`,q(6));
 else ln(v==='a'?`M${m-11},${y} L${m+11},${y}`:v==='b'?`M${m-10},${y-1} Q${m},${y+3} ${m+10},${y-1}`:`M${m-11},${y} Q${m+1},${y+5} ${m+12},${y-4}`,q(6));
 g.restore();if(X==='scared')at(-80,-2,1.5,0,()=>sh('M0,-9 C5,0 6,7 0,8 C-6,7 -5,0 0,-9Z','#d2f0ff',q(3)))})}
const F4=v=>({...F1,hv:v,headf:headP,skin:VP[v].sk,hdy:-4});
const XP=[['เฉย ๆ','calm'],['กลัวมาก','scared'],['โกรธ','mad'],['ดีใจ','joy']].map(([n,x])=>[n,{xp:x}]);

// ---------- ป้ายของคนโดเนท: วาดทีละส่วนตาม p เพื่อให้แปรงของฟิลด์ลากตามได้
const MAT={
 sketch:{ring:null},
 paper:{ring:'#d9483b',wh:'#f3e2c0',bar:'#d9483b',pl:'#e9d3a6',pt:'#5a2a22',pe:'#8a5a3a'},
 steel:{ring:'#e2312b',wh:'#fbf4e6',bar:'#e2312b',pl:'#e2312b',pt:'#fff8ea',pe:'#fff8ea'},
 neon:{ring:'#ff3b46',wh:'#1a1026',bar:'#ff3b46',pl:'#1a1026',pt:'#ffe36b',pe:'#36d7ff'},
 gold:{ring:'#e3a51d',wh:'#fff6d8',bar:'#e3a51d',pl:'#e8ae26',pt:'#4a2608',pe:'#fff0b0'}};
const FULL={ring:1,gl:1,bar:1,plate:1,text:1};
GL.cat=()=>{sh('M-27,6 C-27,-4 -25,-20 -22,-29 L-9,-17 C-3,-19 3,-19 9,-17 L22,-29 C25,-20 27,-4 27,6 C27,20 14,26 0,26 C-14,26 -27,20 -27,6Z',INK,0);el(-11,2,4.6,5.6,'#fff');el(11,2,4.6,5.6,'#fff');sh('M-3.4,11 L3.4,11 L0,15Z','#fff',0);ln('M-20,13 L-12,14',2.4,'#fff');ln('M20,13 L12,14',2.4,'#fff')};
// รูปแบบเส้นไฟ: ส่วนสีขาวในรูปเดิมกลายเป็นช่องโปร่ง
const NG={},nglyph=k=>{if(NG[k])return NG[k];const o=mk(260,260);on(o,()=>{g.scale(2,2);g.translate(65,65);GL[k]()});const c=o.getContext('2d'),d=c.getImageData(0,0,260,260),p=d.data;for(let i=0;i<p.length;i+=4){const l=p[i+1]/255;p[i+3]*=Math.max(0,Math.min(1,1.15-l*1.3));p[i]=191;p[i+1]=243;p[i+2]=255}c.putImageData(d,0,0);return NG[k]=o};
const JOIN=/^(เมื่อไหร่|เมื่อไร|อะไรก็ได้|เดี๋ยวก่อน|ตลอดเวลา|ทั้งวัน)/;const words=s=>{let a;try{a=[...new Intl.Segmenter('th',{granularity:'word'}).segment(s)].map(x=>x.segment)}catch{return[s]}const o=[];for(let i=0,p=0;i<a.length;){const m=JOIN.exec(s.slice(p));let t=a[i++];if(m)while(t.length<m[0].length&&i<a.length)t+=a[i++];if(o.length&&/^[ๆฯ]/.test(t))o[o.length-1]+=t;else o.push(t);p+=t.length}return o};
// ตัดคำไทยให้พอดีแผ่น ไม่เกิน 2 บรรทัด
function fitText(s,w,max,min=17){const m=z=>{g.font=`900 ${z}px K`;return t=>g.measureText(t).width};let f=m(max);if(f(s)<=w)return{l:[s],z:max};
 const W0=words(s);let best=[s],bw=1e9;for(let i=1;i<W0.length;i++){const a=W0.slice(0,i).join('').trim(),b=W0.slice(i).join('').trim(),q=Math.max(f(a),f(b));if(b&&q<bw){bw=q;best=[a,b]}}
 const one=f(s);if(best.length<2||w/one*max>=30)return{l:[s],z:Math.max(min,w/one*max)};return{l:best,z:Math.max(min,Math.min(max*.74,w/bw*max))}}
const SR=114,SI=88;// รัศมีป้ายบนขาตั้ง
function sign({mat='sketch',gl='q',text='',p=FULL,T=0,seed=4}){const M=MAT[mat],sk=mat==='sketch',neon=mat==='neon',gold=mat==='gold',paper=mat==='paper',R=SR,mid=(R+SI)/2,lw=R-SI;
 const glow=(c,b)=>{if(neon){g.shadowColor=c;g.shadowBlur=b*(g.getTransform().a||1)}},nog=()=>{g.shadowBlur=0;g.shadowColor='transparent'};
 const face=paper?blob(rng(seed),0,0,R*1.04,R*1.04,22,.05):(()=>{const q=new Path2D();q.arc(0,0,R,0,TAU);return q})();
 // แผ่นเปล่า
 sh(face,sk?'#fbf3df':neon?'#120a1c':gold?'#fff6d8':M.wh,6);
 if(sk){g.save();g.setLineDash([10,9]);g.lineWidth=4;g.strokeStyle='#a99a8c';g.beginPath();g.arc(0,0,SI,0,TAU);g.stroke();g.beginPath();g.moveTo(-62,-62);g.lineTo(62,62);g.stroke();g.restore();g.save();g.globalAlpha=.3;at(0,-8,1.5,0,()=>GL[gl]());g.restore()}
 else{
  if(p.gl>0){g.save();g.beginPath();g.rect(-R,-R,R*2,R*2*p.gl);g.clip();if(neon){glow('#36d7ff',16);g.filter='none';at(0,-8,1.5,0,()=>{g.drawImage(nglyph(gl),-65,-65,130,130)});nog()}else at(0,-8,1.5,0,()=>GL[gl]());g.restore()}
  if(p.bar>0){const L=mid*.99,a=-L*.707,e=a+L*1.414*p.bar;if(!neon)seg([[a,a],[e,e]],24,INK,'butt');glow(M.bar,18);seg([[a,a],[e,e]],neon?8:16,gold?lin(-60,-60,60,60,[[0,'#ffe07a'],[.5,'#d58f12'],[1,'#ffd75a']]):M.bar,'butt');nog()}
  if(p.ring>0){const A=-Math.PI/2,E=A+TAU*p.ring,arc=(w,c,r=mid)=>{g.beginPath();g.arc(0,0,r,A,E);g.lineWidth=w;g.strokeStyle=c;g.lineCap=p.ring<1?'round':'butt';g.stroke()};
   if(neon){glow(M.ring,24);arc(10,M.ring,mid);nog();arc(3.4,'#ffd9d6',mid)}else{arc(lw+4,INK);arc(lw-4,gold?lin(-90,-110,90,110,[[0,'#fff0a8'],[.3,'#e3a51d'],[.55,'#ffe98f'],[.8,'#b87408'],[1,'#f3c53c']]):M.ring);if(p.ring>=1){g.save();at(-R*.56,-R*.6,1,-.78,()=>{g.fillStyle='#ffffff90';g.fillRect(-20,-15,40,8);g.fillRect(-11,-2,22,5)});g.restore()}}}
  if(p.ring>=1&&(mat==='steel'||gold))[[0,-mid],[0,mid]].forEach(([x,y])=>{el(x,y,5,5,gold?'#7a4a08':'#4a2a2a');el(x-1,y-1.4,2,2,'#fff8')});
  if(paper)[[-70,-88,-.6],[72,-86,.6]].forEach(([x,y,r])=>at(x,y,1,r,()=>{g.fillStyle='#fff3c4bb';g.fillRect(-24,-9,48,18);g.fillStyle='#d9b86a44';g.fillRect(-24,-9,48,3)}))}
 // แผ่นชื่อข้อห้าม
 if(p.plate>0){const s=text||'…',w=312,h=86,f=fitText(s,w-40,42),y=118+(1-p.plate)*-60;g.save();g.globalAlpha=Math.min(1,p.plate*2);at(0,y,1+(1-p.plate)*.5,sk?0:-.025,()=>{
   if(paper){const q=new Path2D('M-156,-41 L-120,-44 L-60,-41 L10,-45 L80,-41 L157,-44 L154,-8 L158,20 L155,43 L90,41 L30,45 L-50,41 L-110,44 L-157,41 L-153,8Z');sh(q,M.pl,4.5);g.fillStyle='#0000000d';g.fillRect(-150,8,300,3)}
   else{rr(-w/2,-h/2,w,h,12,sk?'#fbf3df':gold?lin(-w/2,-h/2,w/2,h/2,[[0,'#ffe58a'],[.35,'#e3a51d'],[.55,'#fff0a8'],[.8,'#c98412'],[1,'#f5cb48']]):M.pl,5);if(!sk){glow(M.pe,16);rr(-w/2+8,-h/2+8,w-16,h-16,7,null,neon?3.4:2.6,M.pe);nog()}if(!sk&&!neon)[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>el(a*(w/2-15),b*(h/2-15),2.6,2.6,gold?'#7a4a08':'#8f1a18'))}
   g.save();if(p.text<1){g.beginPath();g.rect(-w/2,-h/2-10,w*p.text,h+20);g.clip()}
   f.l.forEach((t,i)=>{const yy=(i-(f.l.length-1)/2)*f.z*1.06+2;glow(M.pt,14);txt(t,0,yy,f.z,sk?(text?'#6b5b55':'#b3a598'):M.pt);nog()});g.restore()});g.restore()}
}
// ปลายแปรงควรอยู่ตรงไหนของป้าย ณ ตอนนั้น
const tipAt=(k,v)=>{const mid=(SR+SI)/2;if(k==='ring'){const a=-Math.PI/2+TAU*v;return[Math.cos(a)*mid,Math.sin(a)*mid]}if(k==='gl')return[Math.sin(v*22)*52,-60+v*120];if(k==='bar'){const L=mid*.7;return[-L+2*L*v,-L+2*L*v]}return[-130+260*v,118+Math.sin(v*40)*9]};
// ---------- ฟิลด์
const FD=F4('e'),bLit=(w,h)=>{g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=(()=>{const q=g.createLinearGradient(0,0,w,h*.25);q.addColorStop(0,'rgba(255,208,138,.2)');q.addColorStop(.42,'rgba(255,208,138,0)');q.addColorStop(.62,'rgba(42,16,54,0)');q.addColorStop(1,'rgba(42,16,54,.4)');return q})();g.fillRect(0,0,w,h);g.restore()};
// ชิ้นส่วนที่ไม่ขยับเก็บเป็นภาพไว้ เหลือวาดสดแค่แขนกับสีหน้าใหม่
let PS={},PW=0;const HK=[];
function part(key,x0,y0,x1,y1,s,fn,live){let p=PS[key];if(p&&!live)return p;const w=Math.ceil((x1-x0)*s),h=Math.ceil((y1-y0)*s);if(!p)p=PS[key]={x0,y0,x1,y1,f:mk(w,h),o:mk(w,h),r:mk(w,h)};
 const cx=['f','o','r'].map(k=>{const q=p[k].getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,w,h);return q}),pg=g;g=cx[0];g.setTransform(s,0,0,s,-x0*s,-y0*s);fn();g=pg;
 const r=OUT*s*.72,n=live?12:20,fill=(q,c)=>{q.globalCompositeOperation='source-in';q.fillStyle=c;q.fillRect(0,0,w,h)};for(let i=0;i<n;i++){const a=i/n*TAU;cx[1].drawImage(p.f,Math.cos(a)*r,Math.sin(a)*r)}fill(cx[1],INK);
 const R=RIM*s*.72,m=live?2:4;for(let i=1;i<=m;i++)cx[2].drawImage(p.o,R*i/m,R*.5*i/m);fill(cx[2],RED);return p}
return{setCtx:c=>{g=c},sign:(c,o)=>{g=c;sign(o)},tipAt,GL:Object.keys(GL).filter(k=>k!=='q'),glyph:(c,k)=>{g=c;GL[k]()},

 // วาดลงผืน 1240x1260 เท้าอยู่ที่ 760,1226
 field(c,o,T){const w=c.canvas.width,h=c.canvas.height,k=w/1240,s=k*2.38;if(PW!==w){PS={};HK.length=0;PW=w}g=c;
  thin(.72,()=>{const br=Math.sin(T*2.1)*1.1,xp=o.xp||'calm',qx=Math.round((o.look?.[0]||0)*4)/4,qy=Math.round((o.look?.[1]||0)*3)/3,tk=o.talk>.6?.9:o.talk>.15?.35:0,hk=['h',xp,o.blink?1:0,tk,qx,qy].join();
   const body=part('b',-128,-505,140,14,s,()=>{FD.behind(FD,{},0);FD.low(FD,{});seg([[0,-288],[0,-318]],24+LW*2,INK,'butt');seg([[0,-286],[0,-318]],24,dk(FD.skin,.2),'butt');FD.topf(FD,{},0)});
   const nw=!PS[hk],head=part(hk,-96,-112,96,72,s*1.16,()=>headP(FD,{xp,look:[qx,qy],blink:o.blink,talk:tk},0));if(nw){HK.push(hk);if(HK.length>40)delete PS[HK.shift()]}
   const arms=part('a',-262,-470,112,-52,s,()=>{const A=(q,i)=>arm(FD,[i?36:-36,-278+br*.5],{i,w:17,...q});A({to:o.hand,h:'hold',ang:o.ang,fl:1,item:()=>at(12,0,1,-o.ang+o.bt,brush)},0);A({to:[66,-166],h:'hold',ang:1.57,fl:0,item:()=>at(9,0,1,-1.57+(o.sw||0),bucket)},1)},1);
   g=c;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.setTransform(k,0,0,k,0,0);
   at(760,1226,[2.38*(o.sx||1),2.38*(o.sy||1)],0,()=>{const D=(p,l)=>g.drawImage(p[l],p.x0,p.y0,p.x1-p.x0,p.y1-p.y0),hd=l=>at(0,-346+br+4,[1.16,1.16],o.tilt||0,()=>D(head,l));for(const l of['r','o']){D(body,l);hd(l);D(arms,l)}D(body,'f');hd('f');D(arms,'f')})});bLit(w,h)}};

})();
