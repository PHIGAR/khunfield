/* ลูกเล่นใหญ่ของเว็บโดเนท: ฉากอนิเมะ ป้ายถล่ม สติกเกอร์ ไฟฉาย สาดสี ความลับ 6 อย่าง */
(()=>{
const el=(t,c,p)=>{const e=document.createElement(t);if(c)e.className=c;(p||document.body).append(e);return e},rnd=(a,b)=>a+Math.random()*(b-a);
const NOPLATE={ring:1,gl:1,bar:1,plate:0,text:0},discs={};
const disc=(mat,gl)=>{const k=mat+gl;if(discs[k])return discs[k];const c=document.createElement('canvas');c.width=c.height=150;const x=c.getContext('2d');x.translate(75,75);x.scale(.57,.57);FE.sign(x,{mat,gl,text:'',p:NOPLATE});return discs[k]=c};

/* ---------- ชั้นภาพเต็มจอ: ป้ายถล่ม (ชนกันได้ ปัดได้) กับของโปรย ---------- */
const big=el('canvas');big.id='big';const bx=big.getContext('2d');let bodies=[],bits=[],bigOn=false,floorT=0,bl=0;
function bigRun(){if(bigOn||RM)return;bigOn=true;bl=performance.now();const d=Math.min(devicePixelRatio||1,1.5);big.width=innerWidth*d;big.height=innerHeight*d;
 requestAnimationFrame(function f(now){const dt=Math.min(.033,(now-bl)/1000),W=innerWidth,H=innerHeight;bl=now;floorT-=dt;
  for(let s=0;s<2;s++){const h=dt/2;for(const b of bodies){b.vy+=2100*h;b.x+=b.vx*h;b.y+=b.vy*h;b.a+=b.va*h;if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*.5}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)*.5}
    if(floorT>0&&b.y>H-b.r){if(b.vy>380){SFX.clank()}b.y=H-b.r;b.vy*=-.34;b.vx*=.94;b.va=b.vx/b.r}}
   for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){const a=bodies[i],b=bodies[j],dx=b.x-a.x,dy=b.y-a.y,R=a.r+b.r,q=dx*dx+dy*dy;if(q<R*R&&q>.01){const l=Math.sqrt(q),nx=dx/l,ny=dy/l,o=(R-l)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0){const m=v*.62;a.vx+=nx*m;a.vy+=ny*m;b.vx-=nx*m;b.vy-=ny*m}}}}
  bodies=bodies.filter(b=>b.y<H+140);bits=bits.filter(p=>(p.l-=dt)>0&&p.y<H+60);
  bx.setTransform(1,0,0,1,0,0);bx.clearRect(0,0,big.width,big.height);
  for(const p of bits){p.vy+=p.g*dt;if(p.fl){p.vy=Math.min(p.vy,p.fl);p.vx+=Math.sin(now/260+p.s)*14}p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;const c=Math.cos(p.a)*d,s=Math.sin(p.a)*d,k=p.fl?Math.cos(now/330+p.s):1;bx.setTransform(c*k,s*k,-s,c,p.x*d,p.y*d);bx.globalAlpha=Math.min(1,p.l*2);bx.fillStyle=p.c;
   if(p.t==='sheet'){bx.fillRect(-p.r,-p.r*.62,p.r*2,p.r*1.24);bx.fillStyle='#d9483b';bx.font=`900 ${p.r*.8}px K`;bx.textAlign='center';bx.textBaseline='middle';bx.fillText('ห้าม',0,0)}else if(p.t==='spark')bx.fillRect(-p.r*2.4,-1.4,p.r*4.8,2.8);else bx.fillRect(-p.r,-p.r*.5,p.r*2,p.r)}bx.globalAlpha=1;
  for(const b of bodies){bx.setTransform(Math.cos(b.a)*d,Math.sin(b.a)*d,-Math.sin(b.a)*d,Math.cos(b.a)*d,b.x*d,b.y*d);bx.drawImage(b.i,-b.r*1.1,-b.r*1.1,b.r*2.2,b.r*2.2)}
  if(bodies.length||bits.length)requestAnimationFrame(f);else{bigOn=false;bx.setTransform(1,0,0,1,0,0);bx.clearRect(0,0,big.width,big.height)}})}
function avalanche(mat,gl,n=innerWidth<700?18:30){if(RM)return;floorT=6.5;const m=innerWidth<700?1:1.35;for(let i=0;i<n;i++)setTimeout(()=>{bodies.push({x:rnd(40,innerWidth-40),y:-70,vx:rnd(-220,220),vy:rnd(100,600),a:rnd(0,6),va:rnd(-6,6),r:rnd(24,46)*m,i:disc(mat,i%3?gl:pick(FE.GL))});bigRun()},i*75)}
let lx=0,ly=0;addEventListener('pointermove',e=>{const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;if(!bodies.length||Math.abs(dx)+Math.abs(dy)>220)return;for(const b of bodies)if(Math.hypot(b.x-lx,b.y-ly)<b.r+26){b.vx+=dx*26;b.vy+=dy*26-60;b.va+=dx*.4}},{passive:true});
const bit=o=>{if(!RM&&bits.length<220)bits.push({x:0,y:0,vx:0,vy:0,g:900,r:6,c:'#e2312b',l:3,a:rnd(0,6),va:rnd(-5,5),s:rnd(0,6),...o})};
const pop=(x,y,cs,n=26)=>{for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(120,560);bit({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-220,c:pick(cs),l:1.3,r:rnd(3,7)})}bigRun()};
document.addEventListener('click',e=>{const b=e.target.closest('.btn.red');if(b&&!b.disabled){const r=b.getBoundingClientRect();if(intro.open)return;pop(e.clientX||r.left+r.width/2,e.clientY||r.top,['#e2312b','#ffc21f','#fff6e6'],22)}});

/* ---------- เปลี่ยนหน้า: ป้ายยักษ์กลิ้งผ่านจอ ---------- */
const wipe=el('div');wipe.id='wipe';wipe.innerHTML='<canvas width="600" height="600"></canvas><b></b>';
const WORD={1:'ห้ามลืมปิดไฟ',2:'ห้ามกดผิดยอด',3:'ห้ามโอนผิดคน',4:'ห้ามคิดนาน'};let wiping=false;const go0=go;
go=function(n,quiet){n=+n;if(quiet||RM||!WORD[n])return go0(n,quiet);if(wiping)return;wiping=true;const c=wipe.firstChild,x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,600,600);x.setTransform(2.45,0,0,2.45,300,300);FE.sign(x,{mat:'steel',gl:{1:'eye',2:'hand',3:'phone',4:'clock'}[n],text:'',p:NOPLATE});wipe.lastChild.textContent=WORD[n];
 wipe.style.visibility='visible';noiseWhoosh();const o={duration:1050,easing:'cubic-bezier(.45,.05,.4,.95)'};
 const a=wipe.animate([{transform:'translateX(-125vw)'},{transform:'translateX(0)',offset:.42},{transform:'translateX(4vw)',offset:.6},{transform:'translateX(130vw)'}],{...o,easing:'linear'});c.animate([{transform:'rotate(-420deg)'},{transform:'rotate(0)',offset:.42},{transform:'rotate(8deg)',offset:.6},{transform:'rotate(420deg)'}],{duration:1050});
 setTimeout(()=>go0(n),500);a.onfinish=()=>{wipe.style.visibility='';wiping=false}};
const noiseWhoosh=()=>{noise(500,.5,.2,0,.6);noise(1400,.35,.12,.25,.6)};

/* ---------- ฉากตัดหน้าแบบอนิเมะ ---------- */
const cut=el('div');cut.id='cut';cut.setAttribute('aria-hidden','true');cut.innerHTML='<div class="band"><i class="spd"></i><canvas width="820" height="620"></canvas></div><b class="big1"></b><b class="big2"></b>';
const CUT={paper:['แปะ!','#d9483b'],steel:['ตอก!','#e2312b'],neon:['เสียบปลั๊ก!','#2a1b8f'],gold:['หลอมทอง!','#d58f12']};
async function cutin(mat){const t=document.createElement('canvas');t.width=1488;t.height=1512;FE.field(t.getContext('2d'),{xp:'mad',look:[-.3,0],hand:[-120,-330],bt:-.5,ang:3.7},0);const c=cut.querySelector('canvas'),x=c.getContext('2d');x.clearRect(0,0,820,620);x.drawImage(t,(395)*1.2,20*1.2,684*1.2,517*1.2,0,0,820,620);
 cut.style.setProperty('--c',CUT[mat][1]);cut.querySelector('.big1').textContent=S.who?S.who+' สั่งมา':'มีคนสั่งมา';cut.querySelector('.big2').textContent=CUT[mat][0];cut.className='on';noiseWhoosh();setTimeout(()=>{SFX.thud();navigator.vibrate&&navigator.vibrate(60)},620);await wait(1950);cut.className='on out';await wait(330);cut.className=''}

/* ---------- ฉากจบตามวัสดุ ---------- */
const rays=document.createElement('div');rays.id='rays';$('l3').before(rays);
function finale(mat){const W=innerWidth,H=innerHeight;rays.className='on '+mat;setTimeout(()=>rays.className='',7000);avalanche(mat,S.gl);navigator.vibrate&&navigator.vibrate([80,60,80]);
 if(mat==='paper')for(let i=0;i<46;i++)setTimeout(()=>{bit({t:'sheet',x:rnd(0,W),y:-30,vy:80,g:240,fl:rnd(130,230),r:rnd(17,28),c:pick(['#f3e2c0','#fff6e6','#e9d3a8']),l:8,va:rnd(-1.4,1.4)});bigRun()},i*80);
 if(mat==='steel')[0,420,840].forEach(t=>setTimeout(()=>{replay(stage,'quake');SFX.thud();SFX.clank();for(let i=0;i<34;i++){const a=rnd(-2.9,-.2),v=rnd(300,1000);bit({t:'spark',x:W*.3,y:H*.25,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:pick(['#fff6e6','#ffc21f','#ff8a3c']),l:.9,a:a,va:0})}bigRun()},t));
 if(mat==='neon')for(let i=0;i<70;i++)setTimeout(()=>{bit({x:rnd(0,W),y:H+20,vy:rnd(-980,-560),vx:rnd(-90,90),g:480,c:pick(['#ff3b46','#36d7ff','#ffe36b','#b6ff7a']),r:rnd(4,8),l:3});bigRun()},i*45);
 if(mat==='gold'){gild(7000);for(let i=0;i<120;i++)setTimeout(()=>{bit({x:rnd(0,W),y:-14,vy:60,g:300,fl:rnd(170,330),c:pick(['#ffd75a','#fff0a8','#e3a51d']),r:rnd(4,9),l:7});bigRun()},i*42)}}
let gildT;function gild(ms){fcv.classList.add('gilt');clearTimeout(gildT);if(ms)gildT=setTimeout(()=>{if(!sec.gold)fcv.classList.remove('gilt')},ms)}

/* ---------- ความลับ 6 อย่าง ---------- */
const SEC=[['poke','จิ้มจนเขาทนไม่ไหว','จิ้มใครบางคนรัว ๆ'],['eyes','ในห้องไม่ได้มีเราแค่สองคน','ปิดไฟ แล้วส่องหาตาให้ครบ 5 คู่'],['paint','ผนังนี้เพิ่งทาใหม่','แตะผนังว่าง ๆ หลายที'],['swing','วงดนตรีป้ายเหล็ก','เขี่ยป้ายบนผนัง 3 ใบรวดเดียว'],['crown','ขอยืมก่อนครับ','ของบนหัวที่ 1 หยิบได้'],['word','ใบนั้นของผม','ทำป้ายห้ามโดเนท']];
let sec={};try{sec=JSON.parse(localStorage.getItem('khunfield-secret')||'{}')}catch{}
const bar=el('div','chips',stage),bS=el('button','chip',bar),bL=el('button','chip',bar),nSec=()=>SEC.filter(s=>sec[s[0]]).length;bL.textContent='ปิดไฟ';
const dl=el('dialog');dl.id='secd';dl.setAttribute('aria-labelledby','sech');
function drawSec(){const n=nSec();bS.textContent=`ความลับ ${n}/6`;dl.innerHTML=`<h2 id="sech">ความลับในห้องนี้ ${n}/6</h2><ul>${SEC.map(s=>`<li class="${sec[s[0]]?'ok':''}"><b>${sec[s[0]]?s[1]:'ยังไม่เจอ'}</b><small>${sec[s[0]]?'เจอแล้ว':'ใบ้: '+s[2]}</small></li>`).join('')}</ul><p>${n===6?'ครบแล้วครับ ฟิลด์ทองเป็นของคุณ':'เจอครบ 6 อย่าง ฟิลด์จะกลายเป็นทอง'}</p>${n===6?'<button class="btn line" data-g>สลับฟิลด์ทอง</button>':''}<button class="btn red" data-x>ปิด</button>`;
 dl.querySelector('[data-x]').onclick=()=>dl.close();const g=dl.querySelector('[data-g]');if(g)g.onclick=()=>{sec.gold=!sec.gold;fcv.classList.toggle('gilt',sec.gold);saveSec();dl.close();say(sec.gold?'ตัวหนักขึ้นนิดหน่อยครับ':'สบายตัวแล้วครับ','calm')}}
const saveSec=()=>{try{localStorage.setItem('khunfield-secret',JSON.stringify(sec))}catch{}};
bS.onclick=()=>{drawSec();dl.showModal()};dl.onclick=e=>{if(e.target===dl)dl.close()};
const toast=el('div');toast.id='toast';toast.setAttribute('role','status');
function found(k){if(sec[k])return;sec[k]=1;const n=nSec();if(n===6)sec.gold=true;saveSec();drawSec();toast.innerHTML=`<small>เจอความลับ ${n}/6</small><b>${SEC.find(s=>s[0]===k)[1]}</b>`;replay(toast,'on');SFX.yay();pop(innerWidth/2,innerHeight*.4,['#ffc21f','#e2312b','#fff6e6'],40);
 if(n===6)setTimeout(()=>{gild();say('ครบทุกอย่างแล้วครับ ผมเป็นทองไปแล้ว','joy',6);hop(760);avalanche('gold','heart',18)},1800)}
drawSec();if(sec.gold)gild();

/* จิ้มรัว = ฟิลด์แปะสติกเกอร์เต็มจอ */
const stk=el('div');stk.id='stk';const cmb=el('b','',stage);cmb.id='cmb';let combo=0,cT,cd=0;
const SAY=[['ครับ','calm'],['ผมยืนอยู่เฉย ๆ เองครับ','calm'],['จิ้มอีกแล้วครับ','mad'],['กาวหกครับ','scared'],['ผมนับอยู่นะครับ','mad'],['อีกทีเดียวพอครับ','mad']];
$('poke').onclick=()=>{if(busy)return;combo++;clearTimeout(cT);cT=setTimeout(()=>combo=0,2200);hop(300+combo*55);SFX.pop();F.tilt=(combo%2?1:-1)*(.05+combo*.018);if(combo>1){cmb.textContent='x'+combo;cmb.style.fontSize=26+combo*5+'px';replay(cmb,'on')}
 if(combo>=8&&Date.now()>cd){combo=0;cd=Date.now()+9000;stickers()}else if(combo<2||combo%2)say(...SAY[Math.min(5,combo-1)])};
async function stickers(){say('พอครับ ผมมีกาว','mad',6);found('poke');if(RM)return;const im=document.createElement('canvas');im.width=300;im.height=300;const x=im.getContext('2d');x.setTransform(.92,0,0,.92,150,122);FE.sign(x,{mat:'paper',gl:'hand',text:'ห้ามจิ้ม'});const u=im.toDataURL();await wait(500);const N=innerWidth<700?15:26,cols=innerWidth<700?3:6;let left=N;
 for(let i=0;i<N;i++){const b=el('button','',stk),z=innerWidth<700?rnd(120,165):rnd(170,230),rw=Math.ceil(N/cols);b.setAttribute('aria-label','แกะสติกเกอร์');b.style.cssText=`width:${z}px;height:${z}px;left:${(i%cols+.5)/cols*innerWidth-z/2+rnd(-22,22)}px;top:${((i/cols|0)+.5)/rw*innerHeight-z/2+rnd(-24,24)}px;background-image:url(${u});--r:${rnd(-24,24)}deg`;b.style.order=i;SFX.thud();
  const off=()=>{if(b.dataset.o)return;b.dataset.o=1;noise(1800,.16,.16);b.classList.add('off');setTimeout(()=>b.remove(),650);if(--left===0)say('แกะเก่งครับ','calm')};b.onclick=off;b.onpointerenter=e=>{if(e.buttons)off()};setTimeout(off,5200+i*90);await wait(60)}}

/* ปิดไฟ = ไฟฉาย */
let off=false,offT,eyesN=0;const dk=$('dark');[[1180,560],[250,300]].forEach((p,i)=>{const e=el('i','ex',dk);e.style.cssText=`left:${p[0]}px;top:${p[1]}px;animation-delay:${i*.9}s`});[[610,400],[820,560]].forEach((p,i)=>{const e=el('i','ex m',dk);e.style.cssText=`left:${p[0]}px;top:${p[1]+260}px`});
const EY=[...dk.querySelectorAll('.ex')];
function lights(){if(busy)return;replay($('cord'),'pull');SFX.click();off=!off;dk.classList.toggle('on',off);bL.textContent=off?'เปิดไฟ':'ปิดไฟ';clearTimeout(offT);if(off){eyesN=0;let vis=0;EY.forEach(e=>{const x=e.offsetLeft,y=e.offsetTop,ok=vis<5&&x>V.x+20&&x<V.x+V.w/V.k-60&&y>V.y+20&&y<V.y+V.h/V.k-70;e.style.display=ok?'':'none';e.classList.remove('gone');if(ok)vis++});
  // ถ้าจอแคบจนเห็นไม่ครบ ย้ายตาที่เหลือเข้ามาในจอ
  EY.forEach((e,i)=>{if(e.style.display==='none'&&vis<5){e.style.left=V.x+60+(i*137%Math.max(80,V.w/V.k-160))+'px';e.style.top=V.y+90+(i*211%Math.max(80,V.h/V.k-220))+'px';e.style.display='';vis++}});
  beam(V.x+V.w/V.k*.5,V.y+V.h/V.k*.8);say('ใครปิดไฟครับ','scared',4);offT=setTimeout(()=>off&&lights(),16000)}else say(pick(['อย่าทำแบบนั้นอีกนะครับ','เห็นไหมครับ ว่ามีตามากกว่าสองคู่']),'scared',4)}
function beam(x,y){dk.style.setProperty('--mx',x+'px');dk.style.setProperty('--my',y+'px');dk.classList.toggle('lit',Math.hypot(x-690,y-545)<210);EY.forEach(e=>{if(e.style.display!=='none'&&!e.classList.contains('gone')&&Math.hypot(e.offsetLeft+22-x,e.offsetTop+7-y)<105){e.classList.add('gone');SFX.pop();if(++eyesN===5)found('eyes')}})}
const aim=e=>{if(!off)return;const r=stage.getBoundingClientRect();beam((e.clientX-r.left)/V.k+V.x,(e.clientY-r.top)/V.k+V.y)};stage.addEventListener('pointermove',aim);stage.addEventListener('pointerdown',aim);
$('cord').onclick=bL.onclick=lights;

/* แตะผนัง = ฟิลด์สาดสี */
const sp=document.createElement('canvas');sp.width=1152;sp.height=648;sp.id='splat';$('l2').before(sp);const sx=sp.getContext('2d');sx.scale(.6,.6);let nSp=0,totSp=0;
stage.addEventListener('click',e=>{if(off||busy||e.target.closest('button,.hang'))return;const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/V.k+V.x,y=(e.clientY-r.top)/V.k+V.y;if(y>740)return;const c=pick(['#e2312b','#ffc21f','#fff0d8','#36a7ff']);
 F.tgt={hand:[-130,-345],bt:-1.3,ang:3.4};const fx0=600+F.fx,fy0=560;setTimeout(()=>F.tgt=null,330);noise(900,.18,.14);const t0=performance.now(),blob=el('i','',scene);blob.className='blob';blob.style.background=c;blob.animate([{transform:`translate(${fx0}px,${fy0}px) scale(.6)`},{transform:`translate(${(fx0+x)/2}px,${Math.min(fy0,y)-70}px) scale(1.5)`,offset:.5},{transform:`translate(${x}px,${y}px) scale(1)`}],{duration:RM?1:260}).onfinish=()=>{blob.remove();splat(x,y,c)}});
function splat(x,y,c){SFX.thud();sx.fillStyle=c;const n=11,R=rnd(38,62);sx.beginPath();for(let i=0;i<=n*2;i++){const a=i/(n*2)*6.283,q=R*(i%2?rnd(.55,.75):rnd(.95,1.4));sx[i?'quadraticCurveTo':'moveTo'](...(i?[x+Math.cos(a-.14)*q*.8,y+Math.sin(a-.14)*q*.8]:[]),x+Math.cos(a)*q,y+Math.sin(a)*q)}sx.fill();
 for(let i=0;i<12;i++){const a=rnd(0,6.28),q=rnd(1.2,2.3)*R;sx.beginPath();sx.arc(x+Math.cos(a)*q,y+Math.sin(a)*q,rnd(3,9),0,7);sx.fill()}sx.fillStyle='#ffffff55';sx.beginPath();sx.ellipse(x-R*.3,y-R*.35,R*.2,R*.1,-.6,0,7);sx.fill();
 for(let i=0;i<7;i++)add(x,y,{vx:rnd(-280,280),vy:rnd(-320,60),c,r:rnd(4,9),l:.8});
 for(let i=0;i<4;i++){const dx=x+rnd(-R*.7,R*.7),L=Math.min(rnd(50,170),760-y),w=rnd(5,10);let d=0;(function f(){d+=2.2;sx.fillStyle=c;sx.fillRect(dx-w/2,y,w,d);sx.beginPath();sx.arc(dx,y+d,w*.62,0,7);sx.fill();if(d<L)requestAnimationFrame(f)})()}
 nSp++;totSp++;if(totSp===5)found('paint');if(nSp===3)say('ผนังนี้ผมเพิ่งทาครับ','mad');if(nSp>=9){nSp=0;say('เดี๋ยวผมทาทับให้ครับ','mad');setTimeout(()=>{sp.animate([{opacity:1},{opacity:0}],{duration:900}).onfinish=()=>sx.clearRect(0,0,1920,1080)},1600)}}

/* เขี่ยป้าย 4 ใบรวด เขย่ามือถือ มงกุฎ คำลับ */
let sw=[];$('signs').addEventListener('click',e=>{const t=Date.now(),h=e.target.closest('.hang');if(!h)return;sw=sw.filter(s=>t-s[1]<5000&&s[0]!==h);sw.push([h,t]);if(sw.length>=3){sw=[];all();found('swing')}});
function all(){[...$('signs').children].forEach((h,i)=>setTimeout(()=>swing(h,i%2?22:-22),i*70))}
let shk=0;addEventListener('devicemotion',e=>{const a=e.accelerationIncludingGravity;if(!a||a.x==null||Date.now()<shk||busy)return;if(Math.hypot(a.x,a.y,a.z)>27){shk=Date.now()+3500;all();replay(stage,'quake');hop(700);say('แผ่นดินไหวครับ เกาะผมไว้','scared',4)}});
document.addEventListener('click',e=>{const c=e.target.closest('.crown');if(!c||c.closest('#hat'))return;e.stopPropagation();e.preventDefault();const a=c.getBoundingClientRect(),h=$('hat').firstElementChild;$('hat').classList.add('on');const b=h.getBoundingClientRect(),f=c.cloneNode(true);f.style.cssText=`position:fixed;z-index:70;left:${a.left}px;top:${a.top}px;width:${a.width}px;margin:0;animation:none`;document.body.append(f);c.style.visibility='hidden';h.style.visibility='hidden';SFX.pop();
 f.animate([{transform:'none'},{transform:`translate(${(b.left-a.left)/2+40}px,${(b.top-a.top)-70}px) rotate(300deg) scale(1.5)`,offset:.55},{transform:`translate(${b.left-a.left}px,${b.top-a.top}px) rotate(378deg) scale(${b.width/a.width})`}],{duration:RM?1:900,easing:'ease-in-out'}).onfinish=()=>{f.remove();h.style.visibility='';hop(460);say('ใส่แป๊บเดียวครับ เดี๋ยวคืนที่ 1','joy',4);found('crown');setTimeout(()=>{$('hat').classList.remove('on');c.style.visibility=''},14000)}},true);
$('ban').addEventListener('input',()=>{if(/โดเนท|โดเนต/.test($('ban').value))found('word')});
Object.assign(window,{cutin,finale,lights,stickers,splat,all,beam});})();
