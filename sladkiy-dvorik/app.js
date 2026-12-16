const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $ = s => document.querySelector(s);
const rub = n => n.toLocaleString('ru-RU') + ' ₽';

const ITEMS = [
  {id:'mandarin',cat:'ny',t:'Трюфельный мандарин',p:320,u:'',d:'Шоколадный трюфель с лёгкой цитрусовой ноткой в оболочке цвета мандарина. В новогодней упаковке с лентой, готов к вручению.',badge:'Фаворит'},
  {id:'shishka',cat:'ny',t:'Муссовая шишка',p:350,u:'',d:'Небольшой приятный комплимент для коллеги, учителя или знакомого. Шоколадные чешуйки, внутри нежный мусс.'},
  {id:'elka',cat:'ny',t:'Шоколадная ёлка с карамелью',p:900,u:'',d:'Молочный шоколад, солёная карамель и тёплый кардамон в бисквите. Пряный акцент для тех, кто не любит приторно-сладкое. В треугольной коробке с бантом.',badge:'Новинка'},
  {id:'vne',cat:'ny',t:'Коробочка «Вне времени»',p:700,u:'',d:'Орешки со сгущёнкой и пирожное «Картошка». Вкус, проверенный десятилетиями: такой подарок точно не передарят.'},
  {id:'nyb',cat:'ny',t:'Новогодняя коробка вкусняшек',p:1800,u:'',d:'Круглая подарочная коробка: нежная карамель, классические орешки, конфеты, линцерское и американское печенье с шоколадом.'},

  {id:'orehki',cat:'kid',t:'Орешки со сгущёнкой',p:46,u:'за штуку',d:'Хрустящее песочное тесто и начинка на выбор: варёная сгущёнка, шоколадно-сливочная с кокосовой пастой или ягодная. Можно поштучно или набором.',badge:'Хит'},
  {id:'trubochki',cat:'kid',t:'Набор трубочек со сгущёнкой',p:600,u:'',d:'Вафельные трубочки с варёной сгущёнкой. Окунитесь в советское детство.'},
  {id:'kartoshka',cat:'kid',t:'Пирожное «Картошка»',p:73,u:'за штуку',d:'То самое пирожное из детства, можно поштучно или набором.'},
  {id:'eskimo',cat:'kid',t:'Эскимо «Картошка»',p:540,u:'набор из 3',d:'Нежный бисквит, кремовая текстура и шоколадная глазурь на палочке. Знакомый вкус в аккуратной современной подаче.'},
  {id:'vyhodnye',cat:'kid',t:'Набор «Когда впереди выходные»',p:1100,u:'',d:'10 трубочек и 15 орешков со сгущёнкой в коробке с бантом. К чаю на всю семью.'},
  {id:'kapkeiki',cat:'kid',t:'Капкейки классические',p:250,u:'за штуку',d:'Классические капкейки с шапочкой крема и посыпкой. Удобно взять с собой в гости или на работу.'},

  {id:'napoleon',cat:'cake',t:'Торт «Наполеон»',p:2000,u:'',d:'Тончайшие слоёные коржи и заварной крем, сверху свежие ягоды. Тот самый король семейных застолий.'},
  {id:'chashka',cat:'cake',t:'Торт в кружке',p:1800,u:'',d:'Чайная пара, а внутри тортик: шоколадные коржи, вишнёвая или клубничная начинка и нежный крем. В подарочной коробке с открыткой.',badge:'Под подарок'},
  {id:'para',cat:'cake',t:'Шоколадная чайная пара',p:1100,u:'',d:'Чашка с блюдцем из шоколада, внутри бисквит, крем и конфитюр.'},

  {id:'rozy',cat:'gift',t:'Розы с орешком внутри',p:1200,u:'от, 9 штук',d:'Каждый орешек спрятан в розу из белого шоколада. Начинка на выбор: трюфель с цитрусовой ноткой, апельсиновое кули или варёная сгущёнка.'},
  {id:'cvetok',cat:'gift',t:'Цветок в горшочке',p:600,u:'',d:'Шоколадный горшочек с «землёй» и розой. Цветок, который не завянет.'},
  {id:'kolbaska',cat:'gift',t:'Шоколадная колбаса и орешки',p:730,u:'',d:'Колбаска и 4 орешка со сгущёнкой. С 8 орешками 900 ₽. Подарок к 23 февраля или просто к чаю.'},
  {id:'dlyanego',cat:'gift',t:'Набор «Для него»',p:1800,u:'',d:'Шоколадный виски и сигары. Набор, который удивит вашего мужчину.'}
];
const FIGS = [
  {id:'m',t:'Мандарин',p:320,svg:'<svg viewBox="0 0 60 60"><defs><radialGradient id="gm" cx=".35" cy=".35"><stop offset="0" stop-color="#FFB054"/><stop offset=".7" stop-color="#F07A1A"/><stop offset="1" stop-color="#C85A0C"/></radialGradient></defs><circle cx="30" cy="33" r="22" fill="url(#gm)"/><g fill="#C85A0C" opacity=".35"><circle cx="22" cy="40" r="1"/><circle cx="36" cy="44" r="1"/><circle cx="40" cy="30" r="1"/><circle cx="25" cy="28" r="1"/></g><path d="M30 10l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#2F5D46"/></svg>'},
  {id:'s',t:'Шишка',p:350,svg:'<svg viewBox="0 0 60 60"><path d="M30 6C18 18 14 30 16 42c2 8 8 12 14 12s12-4 14-12c2-12-2-24-14-36z" fill="#6B3A1E"/><g fill="none" stroke="#3F1F0E" stroke-width="2" stroke-linecap="round"><path d="M22 20q8 5 16 0M18 30q12 6 24 0M17 40q13 6 26 0M22 49q8 3 16 0"/><path d="M26 15q4 3 8 0"/></g><g fill="#fff" opacity=".7"><circle cx="24" cy="23" r="1.3"/><circle cx="36" cy="33" r="1.3"/><circle cx="28" cy="43" r="1.3"/></g></svg>'},
  {id:'o',t:'Орешек',p:46,svg:'<svg viewBox="0 0 60 60"><path d="M30 8C17 8 9 18 9 30s9 22 21 22 21-10 21-22S43 8 30 8z" fill="#E9B868"/><path d="M30 8C17 8 9 18 9 30s9 22 21 22" fill="#D79A48" opacity=".6"/><path d="M30 8v44" stroke="#8A4B1F" stroke-width="2.4"/><path d="M19 12c-4 11-4 25 0 36M41 12c4 11 4 25 0 36M24 9c-2 13-2 28 0 42M36 9c2 13 2 28 0 42" fill="none" stroke="#B5743A" stroke-width="1.6" stroke-linecap="round"/></svg>'},
  {id:'k',t:'Картошка',p:73,svg:'<svg viewBox="0 0 60 60"><path d="M14 22c4-12 26-14 34-4 7 9 3 24-8 28-9 4-22 2-27-6-3-5-2-12 1-18z" fill="#6E3F22"/><path d="M18 24c5-8 20-10 26-3" fill="none" stroke="#8C5530" stroke-width="3" stroke-linecap="round"/><g fill="#FBF1DC"><ellipse cx="26" cy="20" rx="3" ry="2"/><ellipse cx="38" cy="23" rx="3" ry="2"/><ellipse cx="32" cy="17" rx="2.4" ry="1.6"/></g></svg>'},
  {id:'e',t:'Эскимо',p:180,svg:'<svg viewBox="0 0 60 60"><rect x="27" y="40" width="6" height="16" rx="2" fill="#E2C18A"/><rect x="15" y="6" width="30" height="38" rx="15" fill="#7A4425"/><path d="M15 20c6 3 12-3 18 0s8 2 12-1" stroke="#9A5B33" stroke-width="3" fill="none"/><g fill="#D9506B"><circle cx="22" cy="14" r="1.6"/><circle cx="34" cy="12" r="1.4"/><circle cx="28" cy="30" r="1.6"/><circle cx="38" cy="26" r="1.2"/></g></svg>'}
];

/* cards */
const picked = new Map();
function card(it){
  const has = picked.has(it.t);
  return `<article class="card">${it.badge?`<span class="badge">${it.badge}</span>`:''}
  <button class="card-ph" data-item="${it.id}" aria-label="Подробнее: ${it.t}"><img src="img/c-${it.id}.webp" alt="${it.t}" loading="lazy" width="720" height="900"></button>
  <div class="card-b"><h3>${it.t}</h3><p>${it.d}</p>
  <div class="card-f"><b>${rub(it.p)}${it.u?`<small style="display:block;font:400 12px Golos,sans-serif;color:var(--muted)">${it.u}</small>`:''}</b>
  <button class="add${has?' in':''}" data-add="${it.t}|${it.p}" aria-label="${has?'Убрать из заявки':'Добавить в заявку'}: ${it.t}">${has?'✓':'+'}</button></div></div></article>`;
}
let cat = 'kid';
function renderCards(){
  $('#nyCards').innerHTML = ITEMS.filter(i=>i.cat==='ny').map(card).join('');
  $('#menuCards').innerHTML = ITEMS.filter(i=>i.cat===cat).map(card).join('');
}
$('#tabs').onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  cat = b.dataset.cat;
  document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on', x===b));
  renderCards();
};

/* picked list */
function renderPicked(){
  const box = $('#picked');
  box.hidden = !picked.size;
  $('#pickedList').innerHTML = [...picked].map(([n,v])=>`<li><span>${n}${v?` <small style="color:var(--muted)">${v}</small>`:''}</span><button type="button" data-rm="${n}" aria-label="Убрать ${n}">×</button></li>`).join('');
  const n = picked.size;
  $('#fabN').hidden = !n; $('#fabN').textContent = n;
}
function toggleItem(name, price){
  if(picked.has(name)) picked.delete(name); else picked.set(name, price ? rub(+price) : '');
  renderPicked(); renderCards();
}

/* cut view on phones */
document.querySelector('.cut-grid').dataset.view = 'whole';
document.querySelector('.cut-tabs').onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  document.querySelector('.cut-grid').dataset.view = b.dataset.view;
  document.querySelectorAll('.cut-tabs button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});
};

/* box builder */
let size = 4; const box = ['m','s','o','m'];
$('#figs').innerHTML = FIGS.map(f=>`<button class="fig" data-fig="${f.id}" aria-label="Положить: ${f.t}, ${rub(f.p)}">${f.svg}<span>${f.t}</span><b>${rub(f.p)}</b></button>`).join('');
function renderBox(){
  const crate = $('#crate'); crate.dataset.size = size;
  let html = '';
  for(let i=0;i<size;i++){
    const f = FIGS.find(x=>x.id===box[i]);
    html += f ? `<button class="slot full" data-slot="${i}" aria-label="Убрать: ${f.t}">${f.svg}</button>` : `<div class="slot"></div>`;
  }
  $('#slots').innerHTML = html;
  const total = box.reduce((s,id)=>s+FIGS.find(x=>x.id===id).p,0);
  $('#boxCount').textContent = `${box.length} из ${size}`;
  $('#boxTotal').textContent = rub(total);
  $('#boxSend').disabled = !box.length;
  $('#boxHint').textContent = box.length===size ? 'Коробка заполнена. Можно отправить состав или выбрать коробку побольше.' : 'Нажмите на фигурку, чтобы положить её в коробку. Нажмите на ячейку, чтобы убрать.';
}
document.querySelector('.sizes').onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  size = +b.dataset.size; box.length = Math.min(box.length,size);
  document.querySelectorAll('.sizes button').forEach(x=>x.classList.toggle('on',x===b));
  renderBox();
};
$('#figs').onclick = e => {
  const b = e.target.closest('[data-fig]'); if(!b) return;
  if(box.length < size){ box.push(b.dataset.fig); renderBox(); }
};
$('#slots').onclick = e => {
  const b = e.target.closest('[data-slot]'); if(!b) return;
  box.splice(+b.dataset.slot,1); renderBox();
};
$('#boxClear').onclick = () => { box.length = 0; renderBox(); };
$('#boxSend').onclick = () => {
  const cnt = {}; box.forEach(id=>cnt[id]=(cnt[id]||0)+1);
  const list = Object.entries(cnt).map(([id,n])=>FIGS.find(x=>x.id===id).t.toLowerCase()+' '+n+' шт').join(', ');
  const total = box.reduce((s,id)=>s+FIGS.find(x=>x.id===id).p,0);
  for(const k of [...picked.keys()]) if(k.startsWith('Зимняя коробка')) picked.delete(k);
  picked.set(`Зимняя коробка на ${size}: ${list}`, rub(total));
  renderPicked();
  $('#contacts').scrollIntoView({behavior:'smooth'});
};
renderBox();

/* gallery */
const GAL = ['186_0','196_0','174_0','157_0','311_2','166_0','193_0','177_2','146_0','290_3','341_0','390_0','354_3','247_0','171_0','308_1','239_5','226_0','312_0','390_1'];
let shown = 12;
function renderGal(){
  $('#gal').innerHTML = GAL.slice(0,shown).map(g=>`<button data-photo="img/g-${g}.webp" aria-label="Открыть фото"><img src="img/g-${g}.webp" alt="Десерт Марины из группы ВКонтакте" loading="lazy" width="820" height="820"></button>`).join('');
  $('#galMore').hidden = shown >= GAL.length;
}
$('#galMore').onclick = () => { shown = GAL.length; renderGal(); };
renderGal();

/* dialog */
const dlg = $('#dlg');
function openItem(id){
  const it = ITEMS.find(x=>x.id===id); const has = picked.has(it.t);
  $('#dlgBody').innerHTML = `<div class="dlg-item"><img src="img/c-${it.id}.webp" alt="${it.t}"><div class="dlg-txt"><h3>${it.t}</h3><p>${it.d}</p><div class="pr">${rub(it.p)} <small style="font:400 14px Golos,sans-serif;color:var(--muted)">${it.u||''}</small></div><button class="btn" data-add="${it.t}|${it.p}" data-close>${has?'Убрать из заявки':'Добавить в заявку'}</button><a class="btn btn-ghost" href="https://vk.me/club222982263" target="_blank" rel="noopener">Спросить в ВК</a></div></div>`;
  dlg.showModal();
}
function openPhoto(src){
  $('#dlgBody').innerHTML = `<div class="dlg-photo"><img src="${src}" alt="Фото крупно"></div>`;
  dlg.showModal();
}
dlg.addEventListener('click', e => { if(e.target===dlg) dlg.close(); });

document.addEventListener('click', e => {
  const t = e.target.closest('[data-add],[data-item],[data-photo],[data-rm],[data-close]'); if(!t) return;
  if(t.dataset.add){ const [n,p] = t.dataset.add.split('|'); toggleItem(n,p); }
  if(t.dataset.item) openItem(t.dataset.item);
  if(t.dataset.photo) openPhoto(t.dataset.photo);
  if(t.dataset.rm){ picked.delete(t.dataset.rm); renderPicked(); renderCards(); }
  if(t.hasAttribute('data-close')) dlg.close();
});

/* nav */
const nav = $('#nav'), burger = $('#burger');
burger.onclick = e => { e.stopPropagation(); const o = !nav.classList.contains('open'); nav.classList.toggle('open',o); burger.setAttribute('aria-expanded',o); };
nav.onclick = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded',false); };
document.addEventListener('click', e => { if(!nav.contains(e.target) && e.target!==burger){ nav.classList.remove('open'); } });

/* form */
const form = $('#form'), client = $('#client'), phone = $('#phone'), statusBox = $('#status'), send = $('#send');
$('#day').min = new Date().toISOString().slice(0,10);
form.oninput = () => { client.setCustomValidity(''); phone.setCustomValidity(''); };
form.onsubmit = async e => {
  e.preventDefault();
  if(send.disabled || $('#website').value) return;
  if(!client.value.trim()) client.setCustomValidity('Введите имя');
  if(!/^[+\d ()-]+$/.test(phone.value) || !/^([78])?\d{10}$/.test(phone.value.replace(/\D/g,''))) phone.setCustomValidity('Проверьте номер телефона');
  if(!form.reportValidity()) return;
  const clean = s => s.trim().replace(/\s*\n\s*/g,'; ').replace(/\s+/g,' ');
  const items = [...picked].map(([n,p]) => p ? n+' '+p : n);
  const data = {site:location.hostname, name:clean(client.value), phone:clean(phone.value), website:'',
    details:['Макет sladkiy-dvorik',...items,$('#day').value&&'К дате: '+$('#day').value.split('-').reverse().join('.'),$('#way').value].filter(Boolean).map(clean).join(', '),
    comment:clean($('#comment').value)};
  send.disabled = true; statusBox.textContent = 'Отправляем…';
  try{
    const r = await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(30000)});
    if(!r.ok || !(await r.json()).ok) throw Error();
    statusBox.textContent = 'Спасибо, заявка принята! Марина свяжется с вами.';
    form.reset(); picked.clear(); renderPicked(); renderCards();
  }catch{
    statusBox.innerHTML = 'Не удалось отправить. Попробуйте ещё раз, <a href="https://vk.me/club222982263" target="_blank" rel="noopener">напишите в группу</a> или позвоните <a href="tel:+79091478564">+7 909 147-85-64</a>.';
  }finally{ send.disabled = false; }
};

renderCards(); renderPicked();
