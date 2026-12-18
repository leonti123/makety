(()=>{
const LEAD_URL="https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const items=window.ITEMS,byId=Object.fromEntries(items.map(x=>[x.id,x]));
const fmt=n=>n.toLocaleString('ru-RU').replace(/\u00a0/g,' ')+' ₽';
const num=n=>String(Math.round(n*10)/10).replace('.',',');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ориентиры по типам композиций: место на полу (м), высота, минуты монтажа
const T={
 bouquet:{w:.5,d:.5,h:'1,2–1,6 м',mont:0},
 single:{w:.5,d:.5,h:'1,6–2 м',mont:5},
 fountain:{w:.5,d:.5,h:'1,6–1,9 м',mont:10},
 set2:{w:1.2,d:.5,h:'до 2 м',mont:15},
 set3:{w:2,d:.6,h:'до 2,2 м',mont:25},
 ceiling:{w:0,d:0,h:'под потолок',mont:0},
 photozone:{w:2.5,d:2.3,h:'до 2,4 м',mont:60},
 hall:{w:3,d:2,h:'зал целиком',mont:90}
};
const FLOOR={13521695:[.6,.6],12702845:[.6,.6],12702816:[.5,.5]};
function spec(it){
 const t=T[it.type];let w=t.w,d=t.d,mont=t.mont;
 if(FLOOR[it.id])[w,d]=FLOOR[it.id];
 const ceil=it.ceil?Math.round(it.ceil*.12*10)/10:0;
 if(it.ceil)mont+=Math.round((10+it.ceil*.3)/5)*5;
 return {w,d,h:t.h,mont,ceil,floor:Math.round(w*d*100)/100,lead:mont?mont+20:0};
}
const specLine=it=>{const s=spec(it);
 const place=s.floor?`${num(s.w)} × ${num(s.d)} м`:`${num(s.ceil)} м² потолка`;
 const time=s.mont?`монтаж ${s.mont} мин`:'без монтажа';
 return `<span><svg><use href="#i-area"/></svg>${place}</span><span><svg><use href="#i-clock"/></svg>${time}</span>`};

/* ---------- cards ---------- */
const chosen=[];// {id,x,y}
function card(it){
 const p=it.pics[0][0],sale=it.old?`<span class="sale">−${Math.round((1-it.price/it.old)*100)}%</span>`:'';
 const on=chosen.some(c=>c.id===it.id);
 return `<article class="card" data-id="${it.id}">
 <button class="ph" type="button" data-open="${it.id}" aria-label="Подробнее: ${esc(it.name)}"><img src="img/p/${p}s.webp" alt="${esc(it.name)}" loading="lazy" width="420" height="525">${sale}</button>
 <div class="body"><h3><button type="button" data-open="${it.id}">${esc(it.name)}</button></h3>
 <div class="specs">${specLine(it)}</div>
 <div class="cfoot"><span class="price">${fmt(it.price)}${it.old?`<s>${fmt(it.old)}</s>`:''}</span>
 <button class="add${on?' on':''}" type="button" data-add="${it.id}" aria-pressed="${on}"><svg><use href="#i-plus"/></svg><span>${on?'На плане':'На план'}</span></button></div></div></article>`}
$('[data-grid=ny]').innerHTML=items.filter(x=>x.cat==='ny').map(card).join('');

const CATS=[['all','Все'],['kids','Детям'],['baby','Выписка'],['adult','Взрослым'],['love','Любимым'],['ceil','Под потолок'],['zone','Фотозоны и залы'],['bq','Букеты'],['ny','Новый год']];
let cat='all',shown=12;
const tabs=$('.tabs');
tabs.innerHTML=CATS.map(([k,n])=>`<button type="button" role="tab" data-cat="${k}" aria-selected="${k===cat}">${n}<small>${k==='all'?items.length:items.filter(x=>x.cat===k).length}</small></button>`).join('');
function renderCat(){
 const list=cat==='all'?[...items.filter(x=>x.cat!=='ny'),...items.filter(x=>x.cat==='ny')]:items.filter(x=>x.cat===cat);
 $('[data-grid=cat]').innerHTML=list.slice(0,shown).map(card).join('');
 $('#more').hidden=list.length<=shown;
}
tabs.onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;cat=b.dataset.cat;shown=12;$$('[data-cat]').forEach(x=>x.setAttribute('aria-selected',x===b));renderCat()};
$('#more').onclick=()=>{shown+=12;renderCat()};
renderCat();

/* ---------- dialog ---------- */
const dlg=$('#dlg'),dlgIn=$('#dlgIn');
function openItem(id){
 const it=byId[id];if(!it)return;const s=spec(it),on=chosen.some(c=>c.id===id);
 dlg.classList.remove('lb');
 dlgIn.innerHTML=`<div class="d-pics">${it.pics.map(p=>`<img src="img/p/${p[0]}.webp" alt="${esc(it.name)}" width="900" height="${Math.round(900*p[1])}">`).join('')}</div>
 <div class="d-body"><h3>${esc(it.name)}</h3>
 <p class="d-price">${fmt(it.price)}${it.old?`<s>${fmt(it.old)}</s>`:''}</p>
 ${it.desc.length?`<ul class="d-list">${it.desc.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p class="d-note">Набор как на фото. Цвет шаров и надписи можно поменять.</p>'}
 <div class="d-spec">
  <div>Место на полу<b>${s.floor?`${num(s.w)} × ${num(s.d)} м`:'не занимает'}</b></div>
  <div>Высота<b>${s.h}</b></div>
  <div>${it.ceil?'Под потолком':'Монтаж'}<b>${it.ceil?`${it.ceil} шаров, около ${num(s.ceil)} м²`:(s.mont?`${s.mont} мин`:'не нужен')}</b></div>
  <div>Пустить декоратора<b>${s.lead?`за ${s.lead} мин до начала`:'привезём к началу'}</b></div>
 </div>
 <p class="d-note">Размеры и время ориентировочные, по нашим похожим заказам. По фото площадки скажем точнее.</p>
 <div class="d-act"><button class="btn" type="button" data-add="${id}" data-close-after>${on?'Уже на плане':'Добавить на план площадки'}</button><a class="btn btn-ghost" href="${it.vk}" target="_blank" rel="noopener">В витрине ВК</a></div></div>`;
 dlg.showModal();dlgIn.parentElement.scrollTop=0;
}
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});

/* ---------- plan ---------- */
const room=$('#room'),venueDefaults={flat:[5,4,2.7],cafe:[10,7,3.2],office:[6,5,3],school:[8,6,3.2]};
const NOTES={flat:'Декоратор заходит с шарами в квартиру, на установку нужен свободный проход от двери до места композиции.',
 cafe:'Предупредите администратора кафе, во сколько придёт декоратор, и уточните, можно ли крепить грузики и ленты.',
 office:'Если в здании пропускной режим, закажите пропуск для декоратора на это время.',
 school:'Для школы и сада согласуйте с администрацией, во сколько пустят декоратора, лучше до прихода детей.'};
const st={venue:'flat',W:5,L:4,H:2.7};
let scale=60;
function venue(){return $('input[name=venue]:checked').value}
function addItem(id,silent){
 if(chosen.some(c=>c.id===id)){ if(!silent){removeItem(id)} return }
 const it=byId[id],s=spec(it);
 const pos=place(s);chosen.push({id,x:pos[0],y:pos[1]});
 sync();
}
function removeItem(id){const i=chosen.findIndex(c=>c.id===id);if(i>=0)chosen.splice(i,1);sync()}
function dims(c){const s=spec(byId[c.id]);if(s.floor)return [s.w,s.d,false];const r=Math.max(.6,Math.sqrt(s.ceil));return [r,r,true]}
function place(s){
 const w=s.floor?s.w:Math.max(.6,Math.sqrt(s.ceil)),d=s.floor?s.d:w;
 const occ=chosen.map(c=>{const [cw,cd,ce]=dims(c);return {x:c.x,y:c.y,w:cw,d:cd,ce}}).filter(o=>!!s.floor!==o.ce);
 for(let y=.2;y<=st.L-d-.1;y+=.25)for(let x0=.2;x0<=st.W-w-.1;x0+=.25){
  const x=s.floor?x0:st.W-w-x0;
  if(!occ.some(o=>x<o.x+o.w+.15&&x+w+.15>o.x&&y<o.y+o.d+.15&&y+d+.15>o.y))return [x,y]}
 return [Math.max(0,(st.W-w)/2),Math.max(0,(st.L-d)/2)];
}
function drawRoom(){
 const pw=room.parentElement,cs=getComputedStyle(pw);
 const box=pw.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-6;
 const maxH=Math.min(460,window.innerHeight*.55);
 scale=Math.max(14,Math.min(box/st.W,maxH/st.L));
 room.style.width=Math.round(st.W*scale)+'px';room.style.height=Math.round(st.L*scale)+'px';
 room.style.backgroundSize=`${scale}px ${scale}px`;
 $('#roomSize').textContent=`${num(st.W)} × ${num(st.L)} м, потолок ${num(st.H)} м`;
 $$('.piece',room).forEach(p=>p.remove());
 chosen.forEach((c,i)=>{
  const it=byId[c.id],[w,d,ce]=dims(c);
  c.x=Math.min(Math.max(0,c.x),Math.max(0,st.W-w));c.y=Math.min(Math.max(0,c.y),Math.max(0,st.L-d));
  const el=document.createElement('div');
  el.className='piece'+(ce?' ceil':'')+(it.type==='photozone'||it.type==='hall'?' zone':'')+(it.type==='bouquet'?' hand':'');
  el.style.cssText=`left:${c.x*scale}px;top:${c.y*scale}px;width:${Math.max(18,w*scale)}px;height:${Math.max(18,d*scale)}px;z-index:${ce?1:2}`;
  el.innerHTML=`<img src="img/p/${it.pics[0][0]}s.webp" alt=""><b>${i+1}</b>`;
  el.title=it.name;el.tabIndex=0;el.setAttribute('role','img');el.setAttribute('aria-label',`${i+1}. ${it.name}`);
  drag(el,c,w,d);room.appendChild(el);
 });
}
function drag(el,c,w,d){
 let sx,sy,ox,oy;
 el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;ox=c.x;oy=c.y;el.classList.add('dragging')});
 el.addEventListener('pointermove',e=>{if(!el.hasPointerCapture(e.pointerId))return;
  c.x=Math.min(Math.max(0,ox+(e.clientX-sx)/scale),Math.max(0,st.W-w));c.y=Math.min(Math.max(0,oy+(e.clientY-sy)/scale),Math.max(0,st.L-d));
  el.style.left=c.x*scale+'px';el.style.top=c.y*scale+'px'});
 const up=e=>{el.classList.remove('dragging')};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 el.addEventListener('keydown',e=>{const k={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowUp:[0,-.25],ArrowDown:[0,.25]}[e.key];if(!k)return;e.preventDefault();
  c.x=Math.min(Math.max(0,c.x+k[0]),Math.max(0,st.W-w));c.y=Math.min(Math.max(0,c.y+k[1]),Math.max(0,st.L-d));el.style.left=c.x*scale+'px';el.style.top=c.y*scale+'px'});
}
const pad=n=>String(n).padStart(2,'0');
const hm=m=>{m=((m%1440)+1440)%1440;return pad(Math.floor(m/60))+':'+pad(m%60)};
function calc(){
 let floor=0,ceil=0,mont=0;
 chosen.forEach(c=>{const s=spec(byId[c.id]);floor+=s.floor;ceil+=s.ceil;mont+=s.mont});
 const buf=st.venue==='flat'?20:30;
 const [h,m]=($('#ptime').value||'18:00').split(':').map(Number),start=h*60+m;
 const arrive=mont?Math.floor((start-mont-buf)/5)*5:start-15,ready=mont?start-buf:start-15;
 return {floor,ceil,mont,buf,start,arrive,ready,area:st.W*st.L};
}
function sync(){
 st.venue=venue();
 const r=calc();
 $('#mFloor').textContent=num(r.floor)+' м²';
 $('#mCeil').textContent=num(r.ceil)+' м²';
 $('#mFree').textContent=Math.max(0,Math.round(100-r.floor/r.area*100))+'%';
 $('#cnt').textContent=chosen.length;
 $('#timeline').innerHTML=chosen.length?(r.mont?
  `<li><b>${hm(r.arrive)}</b>декоратор приезжает, монтаж около ${r.mont} мин</li><li><b>${hm(r.ready)}</b>всё готово, запас ${r.buf} мин</li><li><b>${hm(r.start)}</b>начало праздника</li>`:
  `<li><b>${hm(r.arrive)}</b>курьер привозит шары</li><li><b>${hm(r.ready)}</b>монтаж не нужен</li><li><b>${hm(r.start)}</b>начало праздника</li>`)
  :`<li><b>—</b>добавьте композиции</li><li><b>—</b>посчитаем монтаж</li><li><b>${hm(r.start)}</b>начало праздника</li>`;
 let note=NOTES[st.venue];
 if(chosen.some(c=>byId[c.id].ceil)&&st.H>3.2)note+=` Потолок ${num(st.H)} м, подберём длину лент для шаров под потолок.`;
 if(r.floor>r.area*.35)note='Композиции займут больше трети пола. Возможно, стоит выбрать меньше наборов или поставить их вдоль стен. '+note;
 $('#venueNote').textContent=note;
 $('#chosenList').innerHTML=chosen.length?chosen.map((c,i)=>{const it=byId[c.id],s=spec(it);
  return `<li><img src="img/p/${it.pics[0][0]}s.webp" alt=""><span>${i+1}. ${esc(it.name)}<small>${fmt(it.price)}, ${s.floor?num(s.w)+' × '+num(s.d)+' м':num(s.ceil)+' м² потолка'}</small></span><button type="button" data-rm="${c.id}" aria-label="Убрать ${esc(it.name)}">×</button></li>`}).join(''):'<li class="empty">Нажмите «На план» в каталоге или выберите ниже.</li>';
 $$('[data-add]').forEach(b=>{const on=chosen.some(c=>c.id===b.dataset.add);
  if(b.classList.contains('add')){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);const sp=b.querySelector('span');if(sp)sp.textContent=on?'На плане':'На план'}
  else if(b.hasAttribute('data-quick'))b.classList.toggle('on',on);
  else b.textContent=on?'Уже на плане':'Добавить на план площадки'});
 drawRoom();summary();
}
$('#quick').innerHTML=[['11827291','Фонтан из 10 шаров'],['12551581','15 под потолок'],['10950309','Цифра и фонтан'],['11641003','Фотозона 30']].map(([id,n])=>`<button type="button" data-add="${id}" data-quick>+ ${n}</button>`).join('');
document.addEventListener('click',e=>{
 const o=e.target.closest('[data-open]');if(o){e.preventDefault();openItem(o.dataset.open);return}
 const a=e.target.closest('[data-add]');
 if(a){const id=a.dataset.add;
  if(a.hasAttribute('data-quick')){addItem(id,true);return}
  addItem(id);
  if(a.hasAttribute('data-close-after')&&chosen.some(c=>c.id===id)){dlg.close();$('#plan').scrollIntoView({behavior:'smooth'})}
  return}
 const r=e.target.closest('[data-rm]');if(r)removeItem(r.dataset.rm);
});
$$('input[name=venue]').forEach(i=>i.onchange=()=>{const [w,l,h]=venueDefaults[venue()];$('#rw').value=w;$('#rl').value=l;$('#rh').value=h;readRoom()});
function readRoom(){
 const v=(el,min,max,def)=>{const x=parseFloat(String(el.value).replace(',','.'));return isFinite(x)?Math.min(max,Math.max(min,x)):def};
 st.W=v($('#rw'),2,30,5);st.L=v($('#rl'),2,30,4);st.H=v($('#rh'),2.2,8,2.7);sync();
}
['#rw','#rl','#rh'].forEach(s=>$(s).addEventListener('input',readRoom));
// date/time sync
const tomorrow=new Date(Date.now()+864e5),iso=`${tomorrow.getFullYear()}-${pad(tomorrow.getMonth()+1)}-${pad(tomorrow.getDate())}`;
$('#pdate').value=iso;$('#fdate').value=iso;$('#ftime').value=$('#ptime').value;
$('#pdate').oninput=()=>{$('#fdate').value=$('#pdate').value;summary()};
$('#ptime').oninput=()=>{$('#ftime').value=$('#ptime').value;sync()};
$('#fdate').oninput=()=>{$('#pdate').value=$('#fdate').value;summary()};
$('#ftime').oninput=()=>{$('#ptime').value=$('#ftime').value;sync()};
// venue photo
let photoName='';
$('#venuePhoto').onchange=e=>{const f=e.target.files[0];if(!f)return;photoName=f.name;
 const url=URL.createObjectURL(f);$('#photoPrev').src=url;$('#photoPrev').hidden=false;$('#roomPhoto').style.backgroundImage=`url("${url}")`;
 $('#photoName').textContent=f.name+', фото лежит под планом';summary()};
window.addEventListener('resize',()=>{clearTimeout(window.__rt);window.__rt=setTimeout(drawRoom,120)});
$('#toOrder').onclick=()=>{$('#order').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#form [name=name]').focus({preventScroll:true}),600)};

const VN={flat:'квартира',cafe:'кафе или зал',office:'офис или магазин',school:'школа или сад'};
function planText(){
 const r=calc();const parts=[`площадка: ${VN[st.venue]} ${num(st.W)}×${num(st.L)} м, потолок ${num(st.H)} м`];
 if(chosen.length){parts.push(`на полу ${num(r.floor)} м²`);if(r.ceil)parts.push(`под потолком ${num(r.ceil)} м²`);
  parts.push(r.mont?`декоратор в ${hm(r.arrive)}, монтаж ${r.mont} мин`:`курьер к ${hm(r.arrive)}`)}
 parts.push(photoName?`фото площадки приложено (${photoName})`:'фото площадки нет');
 return parts.join(', ');
}
function summary(){
 const box=$('#sum');
 if(!chosen.length){box.innerHTML=`<p class="sum-empty">Композиции пока не выбраны. Можно просто описать идею в комментарии.</p><p>${esc(planText())}</p>`;return}
 const total=chosen.reduce((a,c)=>a+byId[c.id].price,0);
 box.innerHTML=`<p class="sum-h">Выбрано на ${fmt(total)}</p><ul>${chosen.map(c=>`<li>${esc(byId[c.id].name)}, ${fmt(byId[c.id].price)}</li>`).join('')}</ul><p>${esc(planText())}</p>`;
}
['10950309','12551581'].forEach(id=>addItem(id,true));
sync();

/* ---------- gallery ---------- */
const gal=$('#gal'),G=window.GALLERY||[];let gShown=12;
function renderGal(){gal.innerHTML=G.slice(0,gShown).map((g,i)=>`<button type="button" data-g="${i}" aria-label="Открыть фото ${i+1}"><img src="img/g/${g[0]}s.webp" alt="Работа студии Праздник Проказник" loading="lazy" width="420" height="${Math.round(420*g[1])}"></button>`).join('');$('#galMore').hidden=G.length<=gShown}
$('#galMore').onclick=()=>{gShown+=12;renderGal()};
gal.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=G[+b.dataset.g];dlgIn.innerHTML=`<img src="img/g/${g[0]}.webp" alt="Работа студии Праздник Проказник">`;dlg.classList.add('lb');dlg.showModal()};
dlg.addEventListener('close',()=>dlg.classList.remove('lb'));
renderGal();

/* ---------- menu ---------- */
const top=$('.top'),burger=$('.burger');
burger.onclick=()=>{const o=top.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$$('.nav a').forEach(a=>a.addEventListener('click',()=>{top.classList.remove('open');burger.setAttribute('aria-expanded',false)}));

/* ---------- form ---------- */
const form=$('#form'),statusBox=$('#status'),send=$('#form button[type=submit]');
form.onsubmit=async e=>{
 e.preventDefault();if(send.disabled)return;
 const {name,phone,comment,website,date,time,addr}=form.elements;
 const digits=phone.value.replace(/\D/g,'');
 const bad=(el,t)=>{statusBox.textContent=t;el.focus()};
 if(!/\p{L}{2}/u.test(name.value))return bad(name,'Укажите имя, минимум две буквы.');
 if(!/^(?:7|8)?\d{10}$/.test(digits)||!/^[+\d ()-]+$/.test(phone.value.trim()))return bad(phone,'Проверьте номер. Пример: +7 900 000-00-00');
 if(website.value)return;
 const list=chosen.map(c=>`${byId[c.id].name} ${fmt(byId[c.id].price)}`).join('; ');
 const when=[date.value&&date.value.split('-').reverse().join('.'),time.value].filter(Boolean).join(' ');
 const details=['Макет prazdnik-prokazdnik',list||'композиция не выбрана',when&&'праздник '+when,addr.value.trim()&&'адрес '+addr.value.trim(),planText()].filter(Boolean).join(', ').replace(/\s*\n\s*/g,' ');
 const payload={name:name.value.trim(),phone:phone.value.trim(),website:'',site:location.hostname,details,comment:comment.value.trim().replace(/\s*\n\s*/g,'; ')};
 form.inert=true;send.disabled=true;statusBox.textContent='Отправляем…';
 try{
  const r=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(60000)});
  if(!r.ok||!(await r.json()).ok)throw Error();
  form.reset();$('#fdate').value=$('#pdate').value;$('#ftime').value=$('#ptime').value;
  statusBox.textContent='Спасибо, заявка принята! Ульяна или Елена скоро свяжутся с вами.';
 }catch{
  statusBox.innerHTML='Не получилось отправить заявку. Данные остались в форме. <a href="tel:+79128719419">Позвоните Ульяне</a> или <a href="https://vk.ru/im?sel=-208532951" target="_blank" rel="noopener">напишите во ВКонтакте</a>.';
 }finally{form.inert=false;send.disabled=false}
};
})();
