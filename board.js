/* แท่นโดเนทของจริง: ส่งชื่อเข้าคิว แล้วขึ้นแท่นหลังเจ้าของช่องกดยืนยันว่าเงินเข้า */
(()=>{
const API=C.api||(location.hostname==='localhost'&&location.port==='8793'?'/api':'');if(!API)return;
const post=q=>Promise.race([fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(q)}).then(r=>r.json()),wait(20000).then(()=>{throw Error('ช้า')})]);
const redraw=()=>{$('podium').remove();const p=document.createElement('div');p.className='podium';p.id='podium';$('rank').before(p);$('rank').textContent=$('podsub').textContent='';podium()};
const loadRank=()=>fetch(API).then(r=>r.json()).then(j=>{if(!j.ok||DEMO)return;RANK=j.rank;redraw()}).catch(()=>{});loadRank();
const newId=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join(''),hm=()=>new Date().toTimeString().slice(0,5);
let tx='',sent=false;
// กด "โอนแล้ว" = เริ่มรายการใหม่ จำเวลาไว้ให้เทียบกับแอปธนาคาร
$('done').addEventListener('click',()=>{tx=newId();sent=false;$('btime').value=hm()});
const f=$('board'),msg=$('bmsg'),btn=$('bsend');
const painted=()=>{f.hidden=!hasQR||!tx;if(f.hidden)return;$('bname').value=S.who;$('bamt').value=S.amt||'';msg.textContent='';btn.disabled=false;btn.textContent=sent?'ส่งข้อมูลที่แก้แล้ว':'ส่งชื่อขึ้นแท่น'};
new MutationObserver(()=>{if(!$('s5').hidden)painted()}).observe($('s5'),{attributes:true,attributeFilter:['hidden']});
const WHY={done:'รายการนี้ขึ้นแท่นไปแล้วครับ',full:'ตอนนี้คิวเต็มครับ อีกสักพักลองใหม่นะครับ',bad:'ใส่ชื่อกับยอดให้ครบก่อนครับ',busy:'คนส่งพร้อมกันเยอะ กดอีกทีครับ'};
f.onsubmit=async e=>{e.preventDefault();const name=$('bname').value.trim(),amount=+$('bamt').value.replace(/\D/g,'');if(!name||!amount){msg.textContent=WHY.bad;(name?$('bamt'):$('bname')).focus();return}
 btn.disabled=true;btn.textContent='กำลังส่ง…';msg.textContent='';
 try{const r=await post({a:'add',id:tx,name,amount,text:store.sign.text,gl:store.sign.gl,time:$('btime').value});if(!r.ok)throw r;sent=true;store={...store,tx};try{localStorage.setItem('khunfield-sign',JSON.stringify(store))}catch{}
  btn.textContent='ส่งแล้ว';msg.textContent='ส่งแล้วครับ ชื่อจะขึ้นแท่นหลังผมเช็กว่าเงินเข้า';say('รับเรื่องแล้วครับ ขอไปเช็กยอดก่อน','joy',5);SFX.yay();hop()}
 catch(x){btn.disabled=false;btn.textContent='ส่งชื่อขึ้นแท่น';msg.textContent=WHY[x.why]||'ส่งไม่ไป ลองเช็กเน็ตแล้วกดอีกทีครับ'}};
// กลับมาเปิดใหม่ ฟิลด์บอกให้ถ้าชื่อขึ้นแล้ว
if(store.tx)post({a:'status',id:store.tx}).then(r=>{if(r.state!=='yes')return;delete store.tx;try{localStorage.setItem('khunfield-sign',JSON.stringify(store))}catch{}const go=()=>setTimeout(()=>say('ชื่อคุณขึ้นแท่นแล้วครับ เลื่อนลงไปดูได้','joy',6),4500);intro.open?intro.addEventListener('close',go,{once:true}):go()}).catch(()=>{});
})();
