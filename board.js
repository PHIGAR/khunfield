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
// รูปโปรไฟล์: ตัดเป็นสี่เหลี่ยมจัตุรัสและย่อในเครื่องคนโดเนทก่อนส่ง (ข้อมูลที่ติดมากับรูป เช่น สถานที่ถ่าย หายไปด้วย)
const cv=$('bcv'),zoom=$('bzoom');let im=null,cx=.5,cy=.5;
const face=(c,n)=>{const x=c.getContext('2d'),w=im.naturalWidth,h=im.naturalHeight,s=Math.min(w,h)/zoom.value,k=(v,m)=>Math.min(1-s/m/2,Math.max(s/m/2,v));cx=k(cx,w);cy=k(cy,h);x.fillStyle='#fff6e6';x.fillRect(0,0,n,n);x.imageSmoothingQuality='high';x.drawImage(im,cx*w-s/2,cy*h-s/2,s,s,0,0,n,n)};
const show=()=>{for(const i of['bpick','bempty'])$(i).hidden=!!im;for(const i of['bcv','bfull'])$(i).hidden=!im;if(im)face(cv,240)};
const pic=()=>{if(!im)return'';for(const n of[120,96,72])for(let q=.86;q>.4;q-=.08){const c=document.createElement('canvas');c.width=c.height=n;face(c,n);const s=c.toDataURL('image/jpeg',q).split(',')[1];if(s.length<=5500)return s}return''};
const edited=()=>{if(sent){btn.disabled=false;btn.textContent='ส่งข้อมูลที่แก้แล้ว'}};
$('bpick').onclick=$('bswap').onclick=()=>$('bfile').click();$('bdel').onclick=()=>{im=null;show();edited()};
$('bfile').onchange=()=>{const file=$('bfile').files[0];$('bfile').value='';if(!file)return;const i=new Image(),u=URL.createObjectURL(file),end=()=>URL.revokeObjectURL(u);i.onload=()=>{im=i;zoom.value=1;cx=.5;cy=i.naturalHeight>i.naturalWidth?.4:.5;msg.textContent='';show();edited();setTimeout(end,0)};i.onerror=()=>{end();msg.textContent='เปิดรูปนี้ไม่ได้ครับ ลองรูปอื่น หรือถ่ายหน้าจอรูปนั้นแทน'};i.src=u};
zoom.oninput=()=>{face(cv,240);edited()};
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);let px=e.clientX,py=e.clientY;const r=cv.clientWidth;cv.onpointermove=m=>{const s=Math.min(im.naturalWidth,im.naturalHeight)/zoom.value/r;cx-=(m.clientX-px)*s/im.naturalWidth;cy-=(m.clientY-py)*s/im.naturalHeight;px=m.clientX;py=m.clientY;face(cv,240)};cv.onpointerup=cv.onpointercancel=()=>{cv.onpointermove=null;edited()}};
const WHY={done:'รายการนี้ขึ้นแท่นไปแล้วครับ',full:'ตอนนี้คิวเต็มครับ อีกสักพักลองใหม่นะครับ',bad:'ใส่ชื่อกับยอดให้ครบก่อนครับ',busy:'คนส่งพร้อมกันเยอะ กดอีกทีครับ'};
f.onsubmit=async e=>{e.preventDefault();const name=$('bname').value.trim(),amount=+$('bamt').value.replace(/\D/g,'');if(!name||!amount){msg.textContent=WHY.bad;(name?$('bamt'):$('bname')).focus();return}
 btn.disabled=true;btn.textContent='กำลังส่ง…';msg.textContent='';
 try{const r=await post({a:'add',id:tx,name,amount,text:store.sign.text,gl:store.sign.gl,time:$('btime').value,pic:pic()});if(!r.ok)throw r;sent=true;store={...store,tx};try{localStorage.setItem('khunfield-sign',JSON.stringify(store))}catch{}
  btn.textContent='ส่งแล้ว';msg.textContent=im&&r.pic===false?'ส่งชื่อแล้วครับ แต่ที่เก็บรูปเต็ม เลยขึ้นแค่ชื่อ':'ส่งแล้วครับ '+(im?'ชื่อกับรูป':'ชื่อ')+'จะขึ้นแท่นหลังผมเช็กว่าเงินเข้า';say('รับเรื่องแล้วครับ ขอไปเช็กยอดก่อน','joy',5);SFX.yay();hop()}
 catch(x){btn.disabled=false;btn.textContent='ส่งชื่อขึ้นแท่น';msg.textContent=WHY[x.why]||'ส่งไม่ไป ลองเช็กเน็ตแล้วกดอีกทีครับ'}};
// กลับมาเปิดใหม่ ฟิลด์บอกให้ถ้าชื่อขึ้นแล้ว
if(store.tx)post({a:'status',id:store.tx}).then(r=>{if(r.state!=='yes')return;delete store.tx;try{localStorage.setItem('khunfield-sign',JSON.stringify(store))}catch{}const go=()=>setTimeout(()=>say('ชื่อคุณขึ้นแท่นแล้วครับ เลื่อนลงไปดูได้','joy',6),4500);intro.open?intro.addEventListener('close',go,{once:true}):go()}).catch(()=>{});
})();
