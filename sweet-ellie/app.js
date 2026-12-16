const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $ = s => document.querySelector(s);
const rub = n => n.toLocaleString('ru-RU').replace(/\u00a0/g,' ') + ' ₽';

const ITEMS = [
  {id:'buket-mix', f:'buket', t:'Букет микс', p:'2 500 ₽', d:'Розы, хризантемы, астры и бутоны из зефира, диаметр около 25 см. Упаковка в тон, лента.', hit:1},
  {id:'buket-pion', f:'buket', t:'Букет с пионами и эвкалиптом', p:'от 1 500 ₽', d:'Крупные зефирные пионы, голубые гортензии и веточки эвкалипта. Цена зависит от размера и упаковки.'},
  {id:'buket-tulip', f:'buket', t:'Букет тюльпанов', p:'1 800 ₽', d:'Зефирные тюльпаны в два цвета, нежная упаковка. Расцветку можно выбрать.'},
  {id:'buket-mini', f:'buket', t:'Мини-букетик', p:'400 ₽', d:'Тюльпаны в розовом конусе. Приятный комплимент учителю, коллеге или подруге.'},
  {id:'buket-lilac', f:'buket', t:'Букет «Сиреневый»', p:'от 1 500 ₽', d:'Белые и сиреневые розы в упаковке в горошек. Подходит на день рождения и выпускной.'},
  {id:'buket-zima', f:'buket', t:'Зимний букет', p:'2 500 ₽', d:'Букет из шишек, хлопка и зефирных розочек. Хорош к Новому году.'},
  {id:'box-heart', f:'box', t:'Коробочка-сердце', p:'1 800 ₽', old:'2 100 ₽', d:'Зефирные цветы в коробке-сердце с бантом. Нежный воздушный зефир, подарок к любому празднику.', hit:1},
  {id:'box-round', f:'box', t:'Круглая коробочка с окошком', p:'от 800 ₽', d:'Зефирные розы в круглой коробке 18 или 20 см. Цена зависит от размера.'},
  {id:'box-tulip', f:'box', t:'Тюльпаны в коробке', p:'1 200 ₽', old:'1 500 ₽', d:'Тюльпаны из яблочного или ягодного зефира. Коробочка 25 на 17 на 6 см.'},
  {id:'box-hex', f:'box', t:'Шестигранная коробка', p:'от 1 300 ₽', d:'Ассорти зефирных цветов в белой коробке с атласной лентой.'},
  {id:'box-grib', f:'box', t:'Зефирные грибочки', p:'600 ₽', d:'25 мягких нежных грибочков в коробочке 20 на 20 см. Удивит мужчину и ребёнка, сезон грибов круглый год.'},
  {id:'box-mel', f:'box', t:'Зефирные мелки', p:'от 250 ₽', d:'Мелки и пластилин из зефира к 1 сентября. Ассорти мелки и пластилин 700 ₽.'},
  {id:'tort-2yarus', f:'tort', t:'Двухъярусный торт', p:'2 500 ₽ / кг', d:'На юбилей или свадьбу. Начинка по договорённости, декор оплачивается отдельно.', hit:1},
  {id:'tort-merengue', f:'tort', t:'Меренговый торт', p:'1 800 ₽ / кг', d:'Меренговые коржи, сливочно-творожный крем, вишня, клубника или малина. Украшение зефиром или ягодами оплачивается отдельно.'},
  {id:'tort-napoleon', f:'tort', t:'Торт Наполеон', p:'1 800 ₽ / кг', d:'Классика с хрустящими коржами и нежным кремом. Элеонора советует попробовать.'},
  {id:'tort-medovik', f:'tort', t:'Медовик по-другому', p:'1 500 ₽ / кг', d:'Медовый бисквит и крем на сметане, сливках и творожном сыре. Можно кусочками.'},
  {id:'des-pot', f:'des', t:'Шоколадный горшочек', p:'360 ₽', old:'400 ₽', d:'Горшочек из молочного шоколада с бисквитом, ягодным конфи и крем-чиз, сверху зефирная фиалка. Заказ за 3–4 дня.', hit:1},
  {id:'des-bento', f:'des', t:'Муссовый бенто', p:'500 ₽', d:'Шоколадный бисквит, смородиновое конфи, сливочный мусс.'},
  {id:'des-milk', f:'des', t:'Бенто «Молочная девочка»', p:'800 ₽', d:'Маленький торт 400 г с сердечками. Подарок на один чай.'},
  {id:'des-heart', f:'des', t:'Муссовые сердечки', p:'220 ₽ / шт', d:'Клубничный мусс и клубничное конфи под зеркальной глазурью. Коробочка на 4 или 6 штук.'},
  {id:'des-rose', f:'des', t:'Муссовый торт «Роза»', p:'2 200 ₽', d:'Форма розы, мусс на выбор: ягодный, кофейный или сливочный. Вес 600–800 г.'},
  {id:'des-rulet', f:'des', t:'Меренговый рулет', p:'1 600 ₽', d:'Творожно-сливочный крем и ягодная кислинка. Фаворит среди десертов.'},
  {id:'des-trifle', f:'des', t:'Трайфл', p:'220 ₽', d:'Торт в стаканчике: бисквит, крем, ягодная или карамельная начинка. 180–200 г.'},
  {id:'des-zaika', f:'des', t:'Зайка из смородинового мусса', p:'180 ₽', d:'Насыщенный и лёгкий муссовый десерт в форме зайки.'},
  {id:'ny-snow', f:'ny', t:'Коробочка «Снежинки»', p:'700 ₽', d:'Белые и голубые зефирные снежинки в коробке с окошком и серебряной лентой.'},
  {id:'ny-assorti', f:'ny', t:'Новогоднее ассорти', p:'1 300 ₽', d:'Зефирные розы, шишки и ёлочки в шестигранной коробке с красным бантом.'},
  {id:'ny-bento', f:'ny', t:'Бенто с ёлочкой', p:'960 ₽', d:'Новогодний бенто-тортик 750 г в фирменной коробке. На корпоратив делает одинаковые и в то же время разные.'},
  {id:'ny-trifle', f:'ny', t:'Новогодние трайфлы', p:'600 ₽', d:'Коробочка из 4 трайфлов с венком из крема и снежинкой. Цена из прошлого сезона, уточните в сообщениях.'},
  {id:'koz-ves', f:'koz', t:'Козули на вес', p:'1 800 ₽ / кг', d:'Северный пряник на жжёном сахаре со специями. Расписные 2 400 ₽ за кг, коробочки от 250 г.', hit:1},
  {id:'koz-box', f:'koz', t:'Козули в коробке с лентой', p:'от 500 ₽', d:'Подарочный набор расписных козуль. Хранится до года, можно отправить почтой.'},
  {id:'koz-nabor', f:'koz', t:'Наборы к празднику', p:'от 500 ₽', d:'Несколько коробок с разной росписью: олени, сердечки, снежинки.'},
  {id:'koz-mini', f:'koz', t:'Маленькие коробочки', p:'от 150 ₽', d:'Ароматные козули в маленькой коробке, штучный пряник в упаковке от 60 ₽.'},
];

const PREVIEW = ['buket-mix','box-heart','des-pot','tort-2yarus','buket-pion','box-round','koz-ves','des-milk','buket-tulip','tort-merengue','box-grib','des-heart'];

const GAL = ['1155_2','1146_0','1135_0','1131_3','1123_0','1110_0','1107_1','1096_0','1069_0','1059_1','1052_0','1051_0','1046_0','1040_0','1037_0','1036_0','1028_0','1021_0','1020_0','1018_0','1009_0','1002_0','1001_0','992_0','991_1','988_0','985_0','979_0','977_1','973_0','947_0','941_1','939_0','937_0','935_0','930_0','921_0','913_0','916_0','896_0','892_0','864_0','859_0','848_2','845_1','838_0','828_0','827_1','819_1','822_8','598_0','589_1','554_0','539_0','565_2','1163_0','1164_0','1165_0','822_2','840_0','1151_0','1066_1'];

/* picked items */
const picked = new Map();
const fabN = $('#fabN');
function renderPicked(){
  const box = $('#picked');
  if(!picked.size){ box.innerHTML = '<p class="picked__empty">Пока ничего не отмечено. Можно просто описать подарок в пожеланиях.</p>'; fabN.hidden = true; return; }
  box.innerHTML = '<p class="picked__h">В заявке</p>' + [...picked].map(([k,v]) => `<span class="pick">${v}<button type="button" data-rm="${k}" aria-label="Убрать ${v}">×</button></span>`).join('');
  fabN.hidden = false; fabN.textContent = picked.size;
}
function toggle(it){
  picked.has(it.id) ? picked.delete(it.id) : picked.set(it.id, it.t+' '+it.p);
  renderPicked(); renderCards();
}

/* catalog */
let filter = 'all', full = false;
function renderCards(){
  let list = ITEMS.filter(i => filter==='all' || i.f===filter);
  const cut = filter==='all' && !full && list.length > 12;
  if(cut) list = PREVIEW.map(id => ITEMS.find(i => i.id===id));
  $('#allWrap').hidden = !cut;
  $('#all').textContent = 'Весь каталог, ' + ITEMS.length + ' позиций';
  $('#grid').innerHTML = list.map(card).join('');
  $('#nyGrid').innerHTML = ITEMS.filter(i => i.f==='ny').map(card).join('');
}
function card(i){ return `
    <article class="card${i.hit?' card--hit':''}">
      <button class="card__pic" data-open="${i.id}" aria-label="Подробнее: ${i.t}"><img src="img/c-${i.id}.webp" alt="${i.t}" loading="lazy" width="640" height="853"></button>
      <div class="card__b">
        <h3>${i.t}</h3>
        <p class="card__p"><b>${i.p}</b>${i.old?`<s>${i.old}</s>`:''}</p>
        <button class="card__add${picked.has(i.id)?' on':''}" data-add="${i.id}" aria-pressed="${picked.has(i.id)}">${picked.has(i.id)?'В заявке':'В заявку'}</button>
      </div>
    </article>`;
}
$('#tabs').onclick = e => {
  const b = e.target.closest('[data-f]'); if(!b) return;
  filter = b.dataset.f; full = false;
  document.querySelectorAll('#tabs [data-f]').forEach(x => x.setAttribute('aria-selected', x===b));
  renderCards();
};

$('#all').onclick = () => { full = true; renderCards(); };

/* dialog */
const dlg = $('#dlg');
function openItem(id){
  const i = ITEMS.find(x => x.id===id);
  $('#dlgBody').innerHTML = `<img src="img/c-${i.id}.webp" alt="${i.t}" width="640" height="853">
    <div class="dlg__txt"><h3>${i.t}</h3><p class="card__p"><b>${i.p}</b>${i.old?`<s>${i.old}</s>`:''}</p><p>${i.d}</p>
    <button class="btn" data-add="${i.id}" data-close>${picked.has(i.id)?'Убрать из заявки':'Добавить в заявку'}</button>
    <p class="dlg__hint">Точную цену Элеонора назовёт после уточнения размера и цветов.</p></div>`;
  dlg.showModal();
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-open],[data-add],[data-rm],[data-close]'); if(!t) return;
  if(t.dataset.open) openItem(t.dataset.open);
  if(t.dataset.add) toggle(ITEMS.find(x => x.id===t.dataset.add));
  if(t.dataset.rm){ picked.delete(t.dataset.rm); renderPicked(); renderCards(); }
  if(t.hasAttribute('data-close')) dlg.close();
});
dlg.addEventListener('click', e => { if(e.target===dlg) dlg.close(); });

/* gallery */
let shown = 12;
function renderGal(){
  $('#gal').innerHTML = GAL.slice(0,shown).map(g => `<img src="img/g-${g}.webp" alt="Работа Сладкой Элли" loading="lazy" width="700" height="1244">`).join('');
  $('#more').hidden = shown >= GAL.length;
}
$('#more').onclick = () => { shown += 12; renderGal(); };

/* kozulya painter */
let glaze = {c:'#fffaf3', n:'белая'};
const painted = new Map();
$('#glaze').onclick = e => {
  const b = e.target.closest('[data-c]'); if(!b) return;
  glaze = {c:b.dataset.c, n:b.dataset.n};
  document.querySelectorAll('#glaze [data-c]').forEach(x => x.setAttribute('aria-checked', x===b));
};
function kozSummary(){
  if(!painted.size) return 'Пока не расписано. Нажмите на рога, ошейник или узор на спине.';
  return 'Эскиз: ' + [...painted].map(([z,n]) => `${z}: ${n}`).join(', ') + '.';
}
function paint(g){
  const z = g.dataset.z;
  if(painted.get(z)===glaze.n){ painted.delete(z); g.style.removeProperty('--g'); g.classList.remove('on'); }
  else { painted.set(z, glaze.n); g.style.setProperty('--g', glaze.c); g.classList.add('on'); }
  $('#kozSum').textContent = kozSummary();
}
document.querySelectorAll('#deer .zone').forEach(g => {
  g.addEventListener('click', () => paint(g));
  g.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){ e.preventDefault(); paint(g); } });
});
$('#kozReset').onclick = () => { painted.clear(); document.querySelectorAll('#deer .zone').forEach(g => { g.classList.remove('on'); g.style.removeProperty('--g'); }); $('#kozSum').textContent = kozSummary(); };
$('#kozAdd').onclick = () => {
  const kg = $('#kozKg').selectedOptions[0].textContent;
  const txt = painted.size ? `Козули расписные ${kg}, 2 400 ₽ / кг (${[...painted].map(([z,n]) => z+': '+n).join(', ')})` : `Козули без росписи ${kg}, 1 800 ₽ / кг`;
  picked.set('koz-custom', txt); renderPicked();
  $('#kozSum').textContent = 'Добавлено в заявку. ' + kozSummary();
};

/* cake calculator */
const guests = $('#guests');
function calc(){
  const g = +guests.value, r = document.querySelector('[name=ct]:checked');
  const two = r.dataset.n.startsWith('Двух');
  let kg = Math.max(1, Math.ceil(g*0.15*2)/2); if(two) kg = Math.max(3, kg);
  $('#gOut').textContent = g;
  $('#cKg').textContent = String(kg).replace('.',',') + ' кг';
  $('#cSum').textContent = rub(kg * +r.value);
  $('#cNote').textContent = two && g*0.15 < 3 ? 'Ярусный торт делается от 3 кг, на столько гостей подойдёт одноярусный.' : 'Считаем около 150 г на гостя. Декор и фигурки оплачиваются отдельно.';
  return {kg, r};
}
guests.oninput = calc;
document.querySelectorAll('[name=ct]').forEach(r => r.onchange = calc);
$('#cAdd').onclick = () => {
  const {kg, r} = calc();
  picked.set('tort-calc', `${r.dataset.n} ${String(kg).replace('.',',')} кг на ${guests.value} гостей, около ${rub(kg * +r.value)}`);
  renderPicked();
  $('#cAdd').textContent = 'Торт в заявке';
  setTimeout(() => $('#cAdd').textContent = 'Добавить торт в заявку', 1800);
};

/* nav */
const nav = $('#nav'), burger = $('#burger');
burger.onclick = e => { e.stopPropagation(); const o = !nav.classList.contains('open'); nav.classList.toggle('open',o); burger.setAttribute('aria-expanded',o); };
nav.onclick = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded',false); };
document.addEventListener('click', e => { if(!nav.contains(e.target) && e.target!==burger){ nav.classList.remove('open'); burger.setAttribute('aria-expanded',false); } });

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
  const data = {site:location.hostname, name:clean(client.value), phone:clean(phone.value), website:'',
    details:['Макет sweet-ellie',...picked.values(),$('#day').value&&'К дате: '+$('#day').value.split('-').reverse().join('.'),$('#way').value].filter(Boolean).map(clean).join(', '),
    comment:clean($('#comment').value)};
  send.disabled = true; statusBox.textContent = 'Отправляем…';
  try{
    const r = await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(30000)});
    if(!r.ok || !(await r.json()).ok) throw Error();
    statusBox.textContent = 'Спасибо, заявка принята! Элеонора свяжется с вами.';
    form.reset(); picked.clear(); renderPicked(); renderCards();
  }catch{
    statusBox.innerHTML = 'Не удалось отправить. Попробуйте ещё раз, <a href="https://vk.me/sweet_ellie_29" target="_blank" rel="noopener">напишите в группу</a> или позвоните <a href="tel:+79532692060">+7 953 269-20-60</a>.';
  }finally{ send.disabled = false; }
};

const fab = $('#fab'), orderSec = $('#order');
const fabCheck = () => { const r = orderSec.getBoundingClientRect(); fab.classList.toggle('off', scrollY < 650 || (r.top < innerHeight && r.bottom > 0)); };
addEventListener('scroll', fabCheck, {passive:true}); fabCheck();

renderCards(); renderPicked(); renderGal(); calc();
