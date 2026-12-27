const $=i=>document.getElementById(i),C=window.DONATE,B=document.body,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ez=t=>t*t*(3-2*t),wait=ms=>new Promise(r=>setTimeout(r,ms)),pick=a=>a[Math.random()*a.length|0];
const replay=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
const THB=n=>n.toLocaleString('en-US');
let store={};try{store=JSON.parse(localStorage.getItem('khunfield-sign')||'{}')}catch{}

/* ---------- ฉาก: วางห้องให้เห็นขาตั้งกับฟิลด์เสมอ ---------- */
const intro=$('intro'),wcv=$('wf'),wctx=wcv.getContext('2d');
const stage=$('stage'),scene=$('scene'),fcv=$('field'),fctx=fcv.getContext('2d'),fx=$('fx'),fxc=fx.getContext('2d');
let up=false,V={k:1,x:0,y:0,w:1,h:1},quality=1;
function fit(){const w=stage.clientWidth,h=stage.clientHeight-6,k=Math.max(w>600?Math.min(w/860,h/900):Math.min(w/740,h/(B.dataset.step==='1'?870:700)),w/1920,h/1080),vw=w/k,vh=h/k;
 V={k,w,h,x:cl(528-vw/2,0,1920-vw),y:cl(up?150:1066-vh,0,Math.max(0,1080-vh))};scene.style.transform=`scale(${k}) translate(${-V.x}px,${-V.y}px)`;scene.style.setProperty('--k',k);
 const d=Math.min(devicePixelRatio||1,2);fx.width=w*d;fx.height=h*d;const cw=Math.round(Math.min(1100,708*k*d)*quality);if(Math.abs(cw-fcv.width)>8){fcv.width=cw;fcv.height=Math.round(cw*1260/1240);dirty=true}}
let dirty=true;new ResizeObserver(fit).observe(stage);

/* ---------- เสียงสั้น ๆ สร้างสดในเครื่อง ---------- */
let ac=null,sound=false;
const tone=(f,f2,t,ty='sine',v=.2,at=0)=>{if(!sound)return;const n=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+t)};
let nb;const noise=(f,t,v=.12,at=0,q=1)=>{if(!sound)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const n=ac.currentTime+at,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(b).connect(g).connect(ac.destination);s.start(n,Math.random()*.4);s.stop(n+t)};
const SFX={thud:()=>{tone(150,45,.22,'sine',.5);noise(300,.1,.25)},clank:()=>{[820,1310,2090].forEach((f,i)=>tone(f,f*.97,.5-i*.1,'triangle',.07))},tick:()=>noise(2600,.03,.08),brush:()=>noise(1500+Math.random()*900,.19,.1,0,.7),pop:()=>tone(300,720,.1,'sine',.18),click:()=>{noise(3200,.02,.2);tone(190,80,.07,'square',.06)},yay:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.42,'triangle',.13,i*.1))};
$('snd').onclick=()=>{sound=!sound;if(sound){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();SFX.pop()}$('snd').setAttribute('aria-pressed',sound);$('snd').textContent=sound?'ปิดเสียง':'เปิดเสียง'};

/* ---------- ฟิลด์: ขยับสดทุกเฟรม ---------- */
const REST={hand:[-84,-236],bt:-.1,ang:3.45};
const F={fx:900,tx:0,y:0,vy:0,hand:[...REST.hand],bt:REST.bt,ang:REST.ang,look:[0,0],lt:[0,0],tilt:0,tt:0,sx:1,sy:1,xp:'calm',xt:0,blink:0,nb:2,talk:0,mode:'rest',sw:0,swv:0};
const mood=(x,s=2.6)=>{F.xp=x;F.xt=s;dirty=true};
const hop=(v=520)=>{if(!RM&&F.y===0)F.vy=-v};
let sayId=0;
async function say(t,x,s=3){if(x)mood(x,s);const id=++sayId,inn=intro.open,e=$(inn?'isay':'say');e.classList.add('off');await wait(120);if(id!==sayId)return;
 let seg;try{seg=[...new Intl.Segmenter('th',{granularity:'grapheme'}).segment(t)].map(q=>q.segment)}catch{seg=[t]}
 e.textContent=t;const w=e.offsetWidth;e.style.bottom='';const tp=e.offsetTop-V.y-8;if(tp<0&&!inn)e.style.bottom=604+tp+'px';e.style.width=w+1+'px';e.setAttribute('aria-label',t);e.textContent='';const a=document.createElement('span'),b=document.createElement('span');b.style.visibility='hidden';e.append(a,b);e.classList.remove('off');
 if(RM){a.textContent=t;e.style.width='';return}
 for(let i=1;i<=seg.length;i++){if(id!==sayId)return;a.textContent=seg.slice(0,i).join('');b.textContent=seg.slice(i).join('');F.talk=i%4<2?.9:.35;if(i%3===0)SFX.tick();await wait(30)}F.talk=0;e.style.width=''}
let ptr=null,idleLook=0;
addEventListener('pointermove',e=>{ptr=[e.clientX,e.clientY];idleLook=2.5},{passive:true});addEventListener('pointerdown',e=>{ptr=[e.clientX,e.clientY];idleLook=3},{passive:true});
let gyro=null;addEventListener('deviceorientation',e=>{if(e.gamma!=null)gyro=[cl(e.gamma/28,-1,1),cl((e.beta-45)/35,-1,1)]});
const par=[0,0],DEP=[-7,-11,-17,-17,-25];

let last=0,T=0,cost=0,cn=0,act=null,parts=[],seen=true;
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(stage);
function frame(now){requestAnimationFrame(frame);if(!seen||document.hidden)return;const dt=Math.min(.05,(now-last)/1000);if(dt<.028&&!act)return;last=now;T+=dt;const e=n=>1-Math.exp(-dt*n);
 // มองตามนิ้วหรือเมาส์
 if(act)F.lt=act.look||[-1,.5];else if(B.classList.contains('typing'))F.lt=[-1,.7];else if(ptr&&(idleLook-=dt)>0){const r=intro.open?wcv.getBoundingClientRect():0,hx=r?r.left+r.width*.61:(690+F.fx-V.x)*V.k,hy=r?r.top+r.height*.31:(535-V.y)*V.k;F.lt=[cl((ptr[0]-hx)/260,-1,1),cl((ptr[1]-hy)/260,-1,1)]}else if(Math.random()<dt*.4)F.lt=pick([[0,0],[0,0],[-1,.5],[.8,-.2],[0,1]]);
 F.look[0]=lp(F.look[0],F.lt[0],e(9));F.look[1]=lp(F.look[1],F.lt[1],e(9));
 F.nb-=dt;if(F.nb<0){F.blink=.13;F.nb=2+Math.random()*3.4}F.blink=Math.max(0,F.blink-dt);
 if(F.xt>0&&(F.xt-=dt)<=0)F.xp='calm';
 const H=F.tgt||REST,s=act?26:8;F.hand[0]=lp(F.hand[0],H.hand[0],e(s));F.hand[1]=lp(F.hand[1],H.hand[1],e(s));F.bt=lp(F.bt,H.bt,e(act?14:8));F.ang=lp(F.ang,H.ang,e(8));
 const ox=F.fx;F.fx=lp(F.fx,F.tx,e(act?7:5));const v=(F.fx-ox)/Math.max(dt,.001);F.swv+=(-F.sw*60-F.swv*4+v*.012)*dt*4;F.sw=cl(F.sw+F.swv*dt*4,-.5,.5);
 F.tilt=lp(F.tilt,F.tt+cl(v*-.00022,-.09,.09)+F.look[0]*.018,e(8));
 if(!intro.open&&(F.vy||F.y<0)){F.vy+=2600*dt;F.y+=F.vy*dt;if(F.y>=0){F.y=0;if(F.vy>260){F.sy=.94;F.sx=1.04;if(F.vy>900){replay(stage,'quake');SFX.thud();dust()}}F.vy=0}else F.sy=lp(F.sy,1.03,e(12))}else{F.sy=lp(F.sy,1,e(10));F.sx=lp(F.sx,1,e(10))}
 const t0=performance.now();
 FE.field(intro.open?wctx:fctx,{xp:F.xp,look:F.look,blink:F.blink>0,talk:F.talk,tilt:F.tilt,hand:F.hand,bt:F.bt,ang:F.ang,sw:F.sw,sx:F.sx,sy:F.sy*(1+Math.sin(T*2.1)*.004)},T);
 if(intro.open)return;cost+=performance.now()-t0;if(++cn===30){if(cost/30>24&&quality>.55){quality-=.2;fit()}cost=cn=0}
 fcv.style.transform=$('hat').style.transform=`translate(${F.fx}px,${F.y}px)`;$('poke').style.transform=`translateX(${F.fx}px)`;
 // ชั้นภาพเลื่อนคนละระยะ
 const g=gyro||(ptr&&idleLook>0?[cl(ptr[0]/V.w*2-1,-1,1),cl(ptr[1]/V.h*2-1,-1,1)]:[Math.sin(T*.35)*.5,0]);par[0]=lp(par[0],g[0],e(3));par[1]=lp(par[1],g[1],e(3));if(!RM)DEP.forEach((d,i)=>$('l'+i).style.transform=`translate(${par[0]*d}px,${par[1]*d*.3}px)`);
 particles(dt)}

/* ---------- สีหยด ฝุ่น กระดาษโปรย ---------- */
const room=(x,y)=>[(x-V.x)*V.k,(y-V.y)*V.k];
const add=(x,y,o)=>{if(!RM&&parts.length<260)parts.push({x,y,vx:0,vy:0,g:900,r:6,c:'#e2312b',l:1,a:1,rot:0,vr:0,t:'dot',...o})};
const dust=()=>{for(let i=0;i<16;i++)add(690+F.fx+(Math.random()-.5)*150,1016,{vx:(Math.random()-.5)*420,vy:-Math.random()*90,g:-40,r:8+Math.random()*13,c:'#cbb3a6',l:.55,a:.45})};
const burst=(x,y,cs,n=70,p=1)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,s=(180+Math.random()*560)*p;add(x,y,{vx:Math.cos(a)*s,vy:Math.sin(a)*s-240*p,r:5+Math.random()*9,c:pick(cs),l:1.1+Math.random()*.9,t:pick(['dot','no','bar','bar']),vr:(Math.random()-.5)*12})}};
let hadFx=false;
function particles(dt){if(!parts.length){if(hadFx){fxc.clearRect(0,0,fx.width,fx.height);hadFx=false}return}hadFx=true;const d=fx.width/V.w;fxc.setTransform(1,0,0,1,0,0);fxc.clearRect(0,0,fx.width,fx.height);
 parts=parts.filter(p=>(p.l-=dt)>0);for(const p of parts){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;p.vx*=1-dt*.9;const[X,Y]=room(p.x,p.y),R=p.r*V.k*1.15;fxc.setTransform(d,0,0,d,X*d,Y*d);fxc.rotate(p.rot);fxc.globalAlpha=Math.min(1,p.l*3)*p.a;fxc.fillStyle=fxc.strokeStyle=p.c;
  if(p.t==='bar')fxc.fillRect(-R,-R*.4,R*2,R*.8);else if(p.t==='no'){fxc.lineWidth=R*.45;fxc.beginPath();fxc.arc(0,0,R,0,6.3);fxc.moveTo(-R*.7,-R*.7);fxc.lineTo(R*.7,R*.7);fxc.stroke()}else{fxc.beginPath();fxc.arc(0,0,R,0,6.3);fxc.fill()}}fxc.globalAlpha=1}

/* ---------- ป้ายที่แขวนบนผนัง ---------- */
const WALL=[[664,262,46],[782,258,44],[884,322,40],[196,452,30],[960,250,50],[1010,430,46],[1090,300,58],[1240,250,50],[1200,450,52],[1360,350,56],[1500,240,50],[1520,450,48],[1660,320,60],[1810,240,50],[1810,470,50],[60,330,40]];
let clanks=0;const swing=(e,a)=>{e.style.setProperty('--a',a+'deg');replay(e,'sw');SFX.clank()};
WALL.forEach(([x,y,r])=>{const b=document.createElement('button'),X=x-r*1.12,Y=y-r*1.9;b.className='hang';b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.style.cssText=`left:${X}px;top:${Y}px;width:${r*2.24}px;height:${r*3.05}px;background-position:${-X}px ${-Y}px;transform-origin:50% ${r*.2}px`;b.onclick=()=>{swing(b,(Math.random()<.5?-1:1)*(12+Math.random()*10));if(++clanks===3)say('แขวนไว้ตรงแล้วครับ อย่าเพิ่งเขี่ย','mad')};$('signs').append(b)});
const mine=document.createElement('canvas');mine.width=300;mine.height=330;mine.className='hang mine';mine.style.cssText='left:478px;top:180px;width:150px;height:165px;transform-origin:50% 8px;display:none';mine.onclick=()=>{swing(mine,14);say('ใบนี้ของคุณครับ ผมแขวนเอง','joy')};$('signs').append(mine);
function hangMine(){const s=store.sign;if(!s)return;const c=mine.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,300,330);c.strokeStyle='#d9b98a';c.lineWidth=4;c.beginPath();c.moveTo(95,70);c.lineTo(150,16);c.lineTo(205,70);c.stroke();c.fillStyle='#c9b8a4';c.beginPath();c.arc(150,16,7,0,7);c.fill();c.translate(150,158);c.scale(.88,.88);FE.sign(c,{mat:s.mat,gl:s.gl,text:s.text});mine.style.display=''}

/* ---------- ป้ายบนขาตั้ง ---------- */
let busy=false;const S={gl:'bowl',ban:'',who:store.who||'',amt:0,mat:'sketch'},ez2d=$('easel').getContext('2d');
const label=()=>S.ban.trim()?'ห้าม'+S.ban.trim():'';
const emat=()=>{const n=+B.dataset.step;return busy||(n>1&&n<5)?S.mat:'sketch'};
function easel(o){const c=ez2d,m=emat();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,800,720);c.setTransform(2,0,0,2,400,260);FE.sign(c,{mat:m,gl:S.gl,text:m==='sketch'?'ห้าม…':label()||'ห้ามทักตอนหิว',...o})}
const flip=()=>{replay($('easel'),'flip');stage.classList.toggle('neon',emat()==='neon')};
function shades(){document.querySelectorAll('#amts button').forEach(b=>{const c=b.querySelector('canvas').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,300,270);c.setTransform(.86,0,0,.86,150,110);FE.sign(c,{mat:b.dataset.m,gl:S.gl,text:label()||'ห้ามทักตอนหิว'})})}

/* ---------- เดินหน้าทีละขั้น ---------- */
const HI={1:null,2:['เลือกได้เลยครับ มีครบทุกวัสดุ','calm'],3:['เช็กยอดก่อนกดโอนนะครับ','calm'],4:['ขอบคุณครับ ทีนี้บอกมาว่าห้ามอะไร','joy']};
const look=u=>{if(up===u)return;up=u;scene.style.transition=RM?'':'transform .8s cubic-bezier(.5,0,.2,1)';fit();setTimeout(()=>scene.style.transition='',850)};
function go(n,quiet){n=+n;look(n===5);B.dataset.step=n;fit();for(let i=1;i<=5;i++)$('s'+i).hidden=i!==n;$('prog').hidden=n===1||n===5;[...$('prog').children].forEach((l,i)=>l.classList.toggle('on',i<=n-2));
 if(n===2){shades();if(!S.amt)setAmt(50,'steel',true)}flip();easel();if(n===3)pay();if(n===1)podium();
 if(HI[n]&&!quiet)say(...(hasQR?HI[n]:{...HI,3:['ยังไม่เปิดรับเงินครับ ทำป้ายเล่นก่อนได้','calm'],4:['บอกมาเลยครับ ว่าห้ามอะไร','joy']}[n]));if(!quiet){scrollTo({top:0,behavior:'instant'});const h=$('s'+n).querySelector('h2');if(h&&n>1)h.focus({preventScroll:true})}SFX.pop()}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));

/* กฎ 3 ข้อ */
$('rules').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(!b.classList.contains('ok')){b.classList.add('ok');SFX.thud();replay(stage,'quake')}
 document.querySelectorAll('#rules .ok').length===3?say('อ่านครบแล้ว โดเนทได้ครับ','joy',4):say(b.dataset.s,b.dataset.x)};

/* แท่นโดเนท: รายชื่อจริงมาจาก ranks.js เท่านั้น เปิดด้วย ?demo=1 เพื่อดูตัวอย่างตอนมีคนเต็ม */
const DEMO=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&new URLSearchParams(location.search).has('demo'),matOf=n=>n>=300?'gold':n>=100?'neon':n>=50?'steel':'paper';
let RANK=(DEMO?[{name:'ตัวอย่าง ก',amount:500,text:'ห้ามปลุกแมว',gl:'cat'},{name:'ตัวอย่าง ข',amount:200,text:'ห้ามทักตอนหิว',gl:'bowl'},{name:'ตัวอย่าง ค',amount:60,text:'ห้ามเล่าตอนจบ',gl:'mouth'},{name:'ตัวอย่าง ง',amount:50,text:'ห้ามแอบดูจอ',gl:'eye'},{name:'ตัวอย่าง จ',amount:20,text:'ห้ามยืมแล้วลืมคืน',gl:'hand'}]:window.RANKS||[]).slice().sort((a,b)=>b.amount-a.amount);
const faceOf=d=>{const i=new Image();i.className='pf';i.alt='';i.src='data:image/jpeg;base64,'+d.pic;return i};
function podium(){if($('podium').firstChild)return;const sub=$('podsub');if(DEMO){const t=document.createElement('span');t.className='demo';t.textContent='ชื่อตัวอย่าง ยังไม่ใช่คนโดเนทจริง';sub.append(t)}else sub.textContent=RANK.length?'กดที่ป้ายเพื่อดูว่าฟิลด์จำใครได้':'ยังไม่มีใครขึ้นแท่น คนแรกอาจเป็นคุณ';
 [2,1,3].forEach(p=>{const d=RANK[p-1],b=document.createElement('button');b.className='spot p'+p;const mk=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x!=null)e.textContent=x;return e};
  if(p===1)b.insertAdjacentHTML('beforeend','<svg class="crown" viewBox="0 0 60 38" aria-hidden="true"><path d="M5 33 L3 9 L18 19 L30 4 L42 19 L57 9 L55 33Z" fill="#ffd75a" stroke="#1b1220" stroke-width="5" stroke-linejoin="round"/></svg>');
  const c=document.createElement('canvas');c.width=330;c.height=290;const x=c.getContext('2d');x.setTransform(1.0,0,0,1.0,165,120);x.scale(.98,.98);FE.sign(x,d?{mat:matOf(d.amount),gl:d.gl||'bowl',text:d.text}:{mat:'sketch',gl:'heart',text:'ที่ของคุณ'});
  const box=mk('span','box');if(d&&d.pic){b.classList.add('haspic');box.append(faceOf(d))}box.append(mk('span','n',p),mk('span','nm',d?d.name:'ยังว่าง'));if(d)box.append(mk('span','am',THB(d.amount)+' บาท'));b.append(c,box);
  b.setAttribute('aria-label',d?`อันดับ ${p} ${d.name} ${d.amount} บาท ป้าย ${d.text}`:`อันดับ ${p} ยังว่าง`);
  b.onclick=()=>{replay(b,'hey');SFX.clank();hop(300);d?say(p===1?`${d.name} อยู่ชั้นบนสุดครับ`:`ป้ายของ ${d.name} ผมจำได้ครับ`,'joy'):say(p===1?'ตรงนี้ยังว่างครับ ผมปัดฝุ่นรอแล้ว':'ยังไม่มีใครยืนตรงนี้เลยครับ','calm')};$('podium').append(b)});
 RANK.slice(3,10).forEach((d,i)=>{const l=document.createElement('li'),n=document.createElement('span'),m=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),a=document.createElement('span');n.className='n';n.textContent=i+4;b.textContent=d.name;s.textContent=d.text;if(d.pic)m.append(faceOf(d));m.append(b,s);a.textContent=THB(d.amount)+' บาท';l.append(n,m,a);$('rank').append(l)});
 if(!RM){$('podium').style.visibility='hidden';new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!intro.open){o.disconnect();$('podium').style.visibility='';$('podium').classList.add('in');setTimeout(()=>SFX.thud(),500);say('แท่นนี้ผมต่อเองครับ','calm')}},{threshold:.1}).observe($('podium'))}}

/* พิมพ์ข้อห้าม: ฟิลด์อ่านแล้วตอบ */
const REPLY=[[/หิว|กิน|ข้าว|นม|ชา|ขนม|หมู/,'เรื่องของกินคือเรื่องใหญ่ครับ','scared'],[/แม่/,'ถ้าแม่โทรมา ดูนาฬิกาก่อนรับนะครับ','scared'],[/เลิก/,'ห้ามบอกเลิก ผมเคยติดไปแล้วครับ','scared'],[/แฟน|รัก|โสด|คิดถึง|แต่งงาน/,'ผมไม่ถามนะครับ ว่าหมายถึงใคร','calm'],[/ยืม|เงิน|หนี้|หวย/,'ใบนี้ติดหน้าบ้านได้เลยครับ','joy'],[/นอน|ปลุก|ตื่น|ง่วง/,'ผมขอทำไว้เองอีกใบครับ','joy'],[/งาน|ประชุม|หัวหน้า|โอที/,'ห้ามส่งให้หัวหน้าดูนะครับ','scared'],[/หลัง/,'เรื่องหันหลัง ผมไม่อยากพูดถึงครับ','scared'],[/โดเนท/,'ใบนั้นของผมครับ','mad'],[/แมว|หมา/,'แมวอ่านไม่ออกครับ แต่ผมจะติดให้','calm']];
const IDEAS=[['ทักตอนหิว','bowl'],['ถามว่าเมื่อไหร่จะแต่ง','heart'],['แตะแก้วชาฉัน','hand'],['ปลุกก่อนเที่ยง','clock'],['ยืมแล้วลืมคืน','hand'],['ตอบว่าอะไรก็ได้','mouth'],['เล่าตอนจบ','mouth'],['อ่านแล้วไม่ตอบ','phone'],['เปิดประตูไม่เคาะ','door'],['ว่าแมวฉันอ้วน','cat'],['บอกว่าใกล้ถึงแล้ว','clock'],['แอบดูจอฉัน','eye']];
let lastR=-1,typeT;
function typed(){S.ban=$('ban').value.replace(/^\s*ห้าม/,'');easel();clearTimeout(typeT);typeT=setTimeout(()=>{const i=REPLY.findIndex(r=>r[0].test(S.ban));if(i>=0&&i!==lastR){lastR=i;say(REPLY[i][1],REPLY[i][2])}},520)}
$('ban').oninput=typed;$('who').oninput=()=>S.who=$('who').value.trim();$('who').value=S.who;
$('dice').onclick=()=>{let q;do q=pick(IDEAS);while(q[0]===S.ban);$('ban').value=S.ban=q[0];S.gl=q[1];marks();easel();replay($('easel'),'flip');lastR=-1;SFX.pop();say(pick(['อันนี้ผมเจอมากับตัว','ใบนี้ขายดีครับ ถ้าผมขาย','เอาแบบนี้ไหมครับ','มีคนโดนมาก่อนแน่นอน']),'calm')};
FE.GL.forEach(k=>{const b=document.createElement('button'),c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=110;x.translate(55,55);x.scale(1.02,1.02);FE.glyph(x,k);b.dataset.k=k;b.setAttribute('aria-label','รูป '+({phone:'โทรศัพท์',door:'ประตู',back:'หันหลัง',heart:'หัวใจ',eye:'ตา',bowl:'ชามข้าว',key:'กุญแจ',hand:'มือ',foot:'เท้า',clock:'นาฬิกา',cat:'แมว',mouth:'ปาก'}[k]||k));b.append(c);b.onclick=()=>{S.gl=k;marks();easel();SFX.pop();hop(300)};$('gls').append(b)});
const marks=()=>document.querySelectorAll('#gls button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.gl));marks();
[...document.querySelectorAll('main input:not([type=range])')].forEach(i=>{i.onfocus=()=>B.classList.add('typing');i.onblur=()=>B.classList.remove('typing');i.onkeydown=e=>{if(e.key==='Enter')i.blur()}});

/* เลือกยอด = เลือกวัสดุ */
const MSAY={paper:['กระดาษก็ติดแน่นครับ กาวผมดี','calm'],steel:['เหล็กแท้ ฝนตกไม่กลัว','calm'],neon:['ขอหรี่ไฟแป๊บครับ จะได้เห็นชัด','scared'],gold:['ผมต้องใส่ถุงมือไหมครับ','scared']};
function setAmt(a,m,quiet){S.amt=a;const ch=S.mat!==m;S.mat=m;document.querySelectorAll('#amts button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.a===a));$('to3').disabled=!a;if(ch)flip();easel();if(!quiet){a>=1000?say('ใจเย็นครับ กลับไปอ่านกฎข้อ 1 ก่อน','scared',4):ch&&say(...MSAY[m]);if(ch){SFX.clank();if(m==='gold')burst(330,600,['#ffd75a','#fff0a8','#e3a51d'],26,.6)}}}
$('amts').onclick=e=>{const b=e.target.closest('button');if(b){$('own').value='';setAmt(+b.dataset.a,b.dataset.m)}};
$('own').oninput=()=>{const n=+($('own').value=$('own').value.replace(/\D/g,'').replace(/^0+/,''));setAmt(n,n>=300?'gold':n>=100?'neon':n>=50?'steel':'paper')};

/* หน้าโอน */
let hasQR=false;const im=new Image();im.alt='QR รับเงินของคุณฟิลด์';im.onload=()=>{hasQR=true;$('qr').replaceChildren(im);$('save').href=C.qr;$('save').hidden=false;pay()};im.src=C.qr;
function pay(){const h=$('how'),b=t=>{const e=document.createElement('b');e.textContent=t;return e};h.textContent='';h.append('สแกนแล้วพิมพ์ยอด ',b(THB(S.amt)+' บาท'),' ในแอปธนาคาร');if(C.payee)h.append(document.createElement('br'),'ชื่อผู้รับต้องเป็น ',b(C.payee));$('done').textContent=hasQR?'โอนแล้ว ไปรับป้าย':'ลองทำป้ายเล่นก่อน';$('payh').textContent=hasQR?'สแกน QR นี้':'ช่องรับเงินยังไม่เปิด';h.hidden=$('paynote').hidden=!hasQR}

/* ---------- โชว์: ฟิลด์วาดป้ายสด ๆ ---------- */
const R2=1.359,EX=330,EY=600;
function reach(tx,ty,bt){const x=(EX+tx-697.6-F.fx)/R2,y=(EY+ty-1018)/R2;return{hand:[x-Math.sin(bt)*85,y+Math.cos(bt)*85],bt,ang:3.3}}
async function stroke(k,ms,P,col){const t0=performance.now();let n=0;await new Promise(done=>{(function f(){const u=cl((performance.now()-t0)/ms,0,1),v=ez(u);P[k]=v;const[tx,ty]=FE.tipAt(k,v);F.tx=-118+tx*.55;F.tgt=reach(tx,ty,-1.15);act.look=[-1,cl(ty/110,-.6,1)];easel({p:P});
  if(performance.now()-n>95){n=performance.now();SFX.brush();add(EX+tx,EY+ty,{vx:(Math.random()-.5)*160,vy:-40,r:3+Math.random()*4,c:col,l:.8});if(Math.random()<.4)add(EX+tx,EY+ty,{vy:30,g:500,r:3.4,c:col,l:.9})}
  u<1?requestAnimationFrame(f):done()})()})}
async function show(){if(busy)return;busy=true;B.classList.add('show');scrollTo({top:0,behavior:'instant'});const P={ring:0,gl:0,bar:0,plate:0,text:0},col={paper:'#d9483b',steel:'#e2312b',neon:'#ff5a62',gold:'#f0bd3a'}[S.mat];if(!label()){S.ban='ทักตอนหิว';$('ban').value=S.ban}
 if(!RM)await cutin(S.mat);
 if(!RM){act={look:[-1,.4]};easel({p:P});replay($('easel'),'flip');say(pick(['ขอเวลาแป๊บเดียวครับ','อย่าเพิ่งขยับนะครับ ผมเกร็ง']));F.tx=-118;F.tgt=reach(0,-101,-1.15);await wait(900);
  await stroke('ring',1900,P,col);await stroke('gl',900,P,'#2b1a22');await stroke('bar',620,P,col);
  F.tgt={hand:[-120,-330],bt:-.5,ang:3.7};await wait(330);const t0=performance.now();await new Promise(d=>(function f(){const u=cl((performance.now()-t0)/190,0,1);P.plate=u;easel({p:P});u<1?requestAnimationFrame(f):d()})());SFX.thud();replay(stage,'quake');for(let i=0;i<10;i++)add(EX+(Math.random()-.5)*300,EY+118,{vx:(Math.random()-.5)*380,vy:-150,r:6,c:'#cbb3a6',l:.5,a:.6});await wait(220);
  await stroke('text',1500,P,S.mat==='gold'?'#4a2608':'#fff1c9');act=null}
 easel();F.tx=0;F.tgt={hand:[-74,-345],bt:-.05,ang:4.2};mood('joy',6);hop(760);SFX.yay();burst(EX,EY,{paper:['#e2312b','#f3e2c0','#ffc21f'],steel:['#e2312b','#fff6e6','#ffc21f'],neon:['#ff3b46','#36d7ff','#ffe36b'],gold:['#ffd75a','#fff0a8','#e3a51d']}[S.mat]);finale(S.mat);say('เสร็จแล้วครับ ใบนี้ของคุณคนเดียว','joy',6);
 store={...store,who:S.who,sign:{mat:S.mat,gl:S.gl,text:label()}};try{localStorage.setItem('khunfield-sign',JSON.stringify(store))}catch{}
 const card=makeCard();await wait(RM?100:1700);F.tgt=null;look(true);
 if(!RM){const a=$('easel').animate([{transform:'none'},{transform:'translate(60px,-190px) scale(.8) rotate(-8deg)',offset:.4},{transform:'translate(223px,-352px) scale(.44) rotate(4deg)'}],{duration:720,easing:'cubic-bezier(.4,0,.3,1)'});await a.finished}
 hangMine();swing(mine,16);await card;B.classList.remove('show');stage.classList.remove('neon');busy=false;go(5,true);scrollTo({top:0,behavior:'instant'});$('s5h').focus({preventScroll:true});$('s5h').textContent=S.who?`ป้ายของ ${S.who} เสร็จแล้ว`:'ป้ายของคุณเสร็จแล้ว'}
$('paint').onclick=show;

/* ---------- การ์ดรูปให้เก็บ 1080x1350 ---------- */
const load=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u});let file=null,url='';
async function makeCard(){const s=store.sign,c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d'),[bg,fi]=await Promise.all([load('back.webp'),load('field3.webp')]);await document.fonts.load('900 40px K','ก');
 const kk=bg.width/1920;x.drawImage(bg,560*kk,60*kk,600*kk,750*kk,0,0,1080,1350);x.fillStyle=s.mat==='neon'?'#0c0520b8':'#12081866';x.fillRect(0,0,1080,1350);let q=x.createRadialGradient(540,460,60,540,460,640);q.addColorStop(0,s.mat==='neon'?'#ff3b4644':'#ffd79a77');q.addColorStop(1,'#ffd79a00');x.fillStyle=q;x.fillRect(0,0,1080,1100);
 x.strokeStyle='#d9b98a';x.lineWidth=9;x.beginPath();x.moveTo(400,190);x.lineTo(540,56);x.lineTo(680,190);x.stroke();x.fillStyle='#c9b8a4';x.strokeStyle='#2b1a22';x.lineWidth=5;x.beginPath();x.arc(540,56,14,0,7);x.fill();x.stroke();
 x.save();x.shadowColor='#000a';x.shadowBlur=34;x.shadowOffsetY=18;const sg=document.createElement('canvas');sg.width=1080;sg.height=1000;const y=sg.getContext('2d');y.translate(540,440);y.scale(2.75,2.75);FE.sign(y,{mat:s.mat,gl:s.gl,text:s.text});x.drawImage(sg,0,0);x.restore();
 x.fillStyle='#1b1220';x.fillRect(0,1010,1080,340);x.fillStyle='#e2312b';x.fillRect(0,1010,1080,10);x.save();x.beginPath();x.rect(0,820,470,530);x.clip();x.drawImage(fi,-10,846,560,784);x.restore();
 const t=(m,X,Y,z,col,w=900)=>{x.font=`${w} ${z}px K`;const k=Math.min(1,560/x.measureText(m).width);x.font=`${w} ${z*k}px K`;x.fillStyle=col;x.textAlign='left';x.textBaseline='middle';x.fillText(m,X,Y)};
 t(s.who||store.who?'ป้ายประจำตัวของ':'ป้ายประจำตัว',480,1076,34,'#cdb8ba',600);t(store.who||'คนที่ทำตามกฎ',480,1136,62,'#fff6e6');t('ติดโดย ฟิลด์ คนติดป้ายห้าม',480,1210,34,'#ffc21f',600);t(new Date().toLocaleDateString('th-TH',{day:'numeric',month:'long',year:'numeric'}),480,1258,30,'#cdb8ba',600);t('การ์ตูนไทย YouTube: คุณฟิลด์',480,1304,30,'#cdb8ba',600);
 const b=await new Promise(r=>c.toBlob(r,'image/png'));if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);$('cardimg').src=$('dl').href=url;file=new File([b],'khunfield-sign.png',{type:'image/png'});$('share').hidden=!(navigator.canShare&&navigator.canShare({files:[file]}))}
$('share').onclick=()=>navigator.share({files:[file],text:store.sign.text+' ป้ายนี้ฟิลด์วาดให้'}).catch(()=>{});
$('card').onpointermove=e=>{const r=$('card').getBoundingClientRect();$('card').style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*22+'deg');$('card').style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*18+'deg')};$('card').onpointerleave=()=>{$('card').style.setProperty('--ry','0deg');$('card').style.setProperty('--rx','0deg')};

/* ---------- ลูกเล่นในห้อง ---------- */
const plates=[...C.stories,['ดูทุกเรื่องใน|YouTube',C.youtube,1],['ติดตามใน|TikTok',C.tiktok,1]];['past'].forEach(id=>plates.forEach(([t,u,all])=>{const a=document.createElement('a');a.className='plate'+(all?' all':'');a.href=u;a.target='_blank';a.rel='noopener';t.split('|').forEach((s,i)=>{if(i)a.append(document.createElement('br'));a.append(s)});a.onpointerenter=()=>SFX.clank();$(id).append(a)}));

/* ---------- หน้าต่างเปิดเว็บ: ฟิลด์สอน 3 ขั้น ---------- */
let tour=0;const TOUR=[['เลือกยอดก่อนครับ เท่าไหร่ก็ได้','calm',{hand:[-120,-330],bt:-.5,ang:3.7}],['เปิดแอปธนาคาร แล้วสแกน','calm',null],['เดี๋ยวผมวาดป้ายให้ครับ','joy',{hand:[-74,-345],bt:-.05,ang:4.2}]];
async function openIntro(){if(intro.open||busy)return;F.y=F.vy=F.fx=F.tx=0;$('isay').classList.add('off');intro.showModal();const d=Math.min(devicePixelRatio||1,2);wcv.width=Math.min(1000,Math.round(wcv.clientWidth*d));wcv.height=Math.round(wcv.width*1260/1240);replay(intro,'go');$('inow').focus({preventScroll:true});intro.scrollTop=0;
 const id=++tour,li=[...$('how3').children],on=n=>li.forEach((l,i)=>l.classList.toggle('on',i===n));on(-1);if(RM){say('ทำตาม 3 ขั้นนี้ครับ');return}
 await wait(2100);for(let r=0;r<3;r++)for(let i=0;i<3;i++){if(id!==tour)return;on(i);F.tgt=TOUR[i][2];say(TOUR[i][0],TOUR[i][1],2.6);await wait(3100)}if(id===tour){on(-1);F.tgt=null}}
intro.onclose=()=>{tour++;sayId++;F.talk=0;F.tgt=null;const n=nextStep;nextStep=0;if(!RM&&!n){F.y=-900;F.vy=200}if(n)go(n);else setTimeout(()=>say(store.sign?'ป้ายของคุณยังแขวนอยู่ครับ ผมปัดฝุ่นให้ทุกวัน':'ตามสบายครับ แต่อย่าปิดไฟ',store.sign?'joy':'calm'),RM?0:900);
 if(+B.dataset.step===1){$('podium').remove();const p=document.createElement('div');p.className='podium';p.id='podium';$('rank').before(p);$('rank').textContent=$('podsub').textContent='';podium()}};
let nextStep=0;$('inow').onclick=()=>{nextStep=2;intro.close()};$('ilook').onclick=()=>intro.close();$('howto').onclick=openIntro;intro.onclick=e=>{if(e.target===intro)intro.close()};

/* ---------- เปิดหน้า ---------- */
(async()=>{fit();await Promise.race([Promise.all([document.fonts.load('900 20px K','ก'),document.fonts.load('600 20px K','ก')]),wait(2500)]);easel();hangMine();requestAnimationFrame(t=>{last=t;frame(t)});F.fx=0;openIntro()})();
