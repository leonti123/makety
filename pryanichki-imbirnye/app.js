const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rub = n => n.toLocaleString('ru-RU') + ' ₽';
const img = n => 'img/' + n + '.webp';

/* ---------- icons for the garland ---------- */
const W = 'fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
const ICON = {
  ny: `<svg viewBox="0 0 48 48"><path d="M24 5l10 14h-5l9 12h-6l7 9H9l7-9h-6l9-12h-5z" fill="#fff"/><circle cx="20" cy="27" r="2.4" fill="#e2263f"/><circle cx="28" cy="34" r="2.4" fill="#ffc83d"/><circle cx="26" cy="19" r="2" fill="#1d8be0"/></svg>`,
  love: `<svg viewBox="0 0 48 48"><path d="M24 41S7 30 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 23-17 23z" fill="#fff"/><path d="M15 19q3-4 6 0" ${W.replace('#fff','#e2263f')}/></svg>`,
  feb23: `<svg viewBox="0 0 48 48"><path d="M24 5l5.6 12 13 1.4-9.8 8.8 2.8 12.8L24 33.4 12.4 40l2.8-12.8L5.4 18.4l13-1.4z" fill="#fff"/><path d="M15 25h18" stroke="#1d8be0" stroke-width="3"/><path d="M17 30h14" stroke="#e2263f" stroke-width="3"/></svg>`,
  mar8: `<svg viewBox="0 0 48 48"><circle cx="24" cy="15" r="8" ${W} stroke-width="5"/><circle cx="24" cy="32" r="10" ${W} stroke-width="5"/><path d="M31 6c3 2 4 6 1 8" ${W}/></svg>`,
  easter: `<svg viewBox="0 0 48 48"><path d="M24 5c9 0 15 14 15 23a15 15 0 0 1-30 0C9 19 15 5 24 5z" fill="#fff"/><path d="M11 25l5 3 4-3 4 3 4-3 4 3 5-3" ${W.replace('#fff','#ef5d98')}/><circle cx="18" cy="34" r="2" fill="#259a52"/><circle cx="30" cy="34" r="2" fill="#1d8be0"/></svg>`,
  school: `<svg viewBox="0 0 48 48"><path d="M24 4l4 9 9-3-3 9 9 4-9 5 3 9-9-3-4 9-4-9-9 3 3-9-9-5 9-4-3-9 9 3z" fill="#fff"/><path d="M24 20v24" stroke="#c97b3a" stroke-width="3" stroke-linecap="round"/></svg>`,
  wed: `<svg viewBox="0 0 48 48"><circle cx="18" cy="27" r="10" ${W} stroke-width="4"/><circle cx="30" cy="27" r="10" ${W} stroke-width="4"/><path d="M27 10l3-4 3 4-3 4z" fill="#fff"/></svg>`,
  kids: `<svg viewBox="0 0 48 48"><circle cx="24" cy="26" r="15" fill="#fff"/><path d="M24 11v30" stroke="#2a1911" stroke-width="2.4"/><circle cx="17" cy="22" r="3" fill="#2a1911"/><circle cx="31" cy="30" r="3" fill="#2a1911"/><circle cx="18" cy="33" r="2.4" fill="#2a1911"/><circle cx="30" cy="20" r="2.4" fill="#2a1911"/><path d="M19 8l3 4M29 8l-3 4" ${W}/></svg>`,
  corp: `<svg viewBox="0 0 48 48"><rect x="7" y="15" width="34" height="25" rx="4" fill="#fff"/><path d="M18 15v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" ${W}/><path d="M7 25h34" stroke="#2a1911" stroke-width="2.4"/><rect x="21" y="22" width="6" height="6" rx="1.5" fill="#ffc83d"/></svg>`
};

/* ---------- occasions ---------- */
const OCC = [
  {id:'ny', name:'Новый год', when:'декабрь', full:'Новый год и Рождество', c:'#259a52', d:[12,31], h:16,
   text:'Домики с кружевной росписью, ёлки, снежинки с именами, Дед Мороз и снеговики. Пряник можно повесить на ёлку, а потом съесть.',
   pics:['ny-houses','ny-box','ny-pyramid','ny-snowflakes','ny-snowman','ny-girl','ny-mittens'],
   prices:[['Пряничный домик','1 800 ₽'],['Набор из 4 пряников в коробке','800 ₽'],['Набор: 3 ёлочки и 3 варежки','900 ₽'],['Дед Мороз, помощник и шарик','500 ₽'],['Ёлочки, человечки, снеговики','от 170 ₽']],
   note:'Свободные даты выпечки к Новому году ещё есть, но их становится меньше с каждым днём.'},
  {id:'love', name:'14 февраля', when:'февраль', full:'День влюблённых', c:'#e2263f', d:[2,14], h:34,
   text:'Сердца с именами, мишки в кружке, валентинки с надписью. Получить такой пряник очень приятно, и запомнится он надолго.',
   pics:['lv-lace','lv-bearcup','lv-love','lv-names','lv-hearts','lv-xo'],
   prices:[['Мишка в кружке, 11 см, в коробочке','170 ₽'],['Мишки с сердцем, 11 см','170 ₽/шт'],['Два сердца 11 см с именами в коробочке','400 ₽'],['Набор сердец 11 см в коробке','1 000 ₽']],
   note:'Имена и надписи пишу на каждом прянике.'},
  {id:'feb23', name:'23 февраля', when:'февраль', full:'День защитника Отечества', c:'#1d8be0', d:[2,23], h:44,
   text:'Звёзды, танки, самолёты и флажки для пап, дедушек и коллег. Можно подписать каждого.',
   pics:['m-planes','m-stars','m-tank','m-flags','m-plane'],
   prices:[['Звезда с поздравлением','220 ₽/шт'],['Танк, 11–12 см, в упаковке','200 ₽/шт']],
   note:'Наборы для всего отдела соберу под бюджет.'},
  {id:'mar8', name:'8 Марта', when:'март', full:'8 Марта', c:'#ef5d98', d:[3,8], h:40,
   text:'Восьмёрки с тюльпанами, ромашки, мишки и зайки. Презенты для девушек, мам и бабушек.',
   pics:['w-8','w-tulip','w-bear','w-bunny','w-8box','w-eights'],
   prices:[['Пряник к 8 Марта в коробочке','400 ₽/шт'],['Набор под ваш бюджет','по запросу']],
   note:'К 8 Марта даты разбирают за пару недель.'},
  {id:'easter', name:'Пасха', when:'весна', full:'Пасха', c:'#f2a400', d:null, easter:true, h:30,
   text:'Яйца в горошек, курочки, куличи и цыплята. Красиво на пасхальном столе и в подарок.',
   pics:['e-eggs','e-hens','e-kulich','e-xv','e-basket','e-chicks'],
   prices:[['Пасхальные пряники','от 170 ₽/шт'],['Набор в коробке','по запросу']],
   note:'Можно добавить надпись ХВ или имя.'},
  {id:'school', name:'1 сентября', when:'август – октябрь', full:'1 сентября и День учителя', c:'#e8772a', d:[9,1], h:18,
   text:'Кленовые листья, подсолнухи, грибочки, «С Днём знаний» и «С Днём учителя». Для учителей и воспитателей.',
   pics:['s-leaf','s-teacher','s-sun','s-mush','s-autumn','s-leaves'],
   prices:[['Пряник учителю или воспитателю','250 ₽/шт'],['Набор от вашего бюджета','по запросу']],
   note:'Принимаю заявки от родительских комитетов на весь класс.'},
  {id:'wed', name:'Свадьба, юбилей', when:'круглый год', full:'Свадьба и юбилей', c:'#a0662f', d:null, h:30,
   text:'Сердца с кольцами, именами и датой, кружевная белая роспись. Комплименты гостям и подарок к годовщине.',
   pics:['j-rings','p-jub','j-heart','j-lace','p-web'],
   prices:[['Юбилейный пряник с именами','750 ₽'],['Паутинка, кружевное сердце','450 ₽'],['Сердце 20×16 см с надписью','250 ₽']],
   note:'Комплименты гостям упакую каждому отдельно.'},
  {id:'kids', name:'Детям', when:'круглый год', full:'День рождения и детям', c:'#d93a64', d:null, h:42,
   text:'Первый зубик, божьи коровки, дракончики, зайки и матрёшки. Игрушка, которую можно съесть.',
   pics:['k-ladybug','k-tooth','k-dragon','k-bunnies','k-matr','k-chickens'],
   prices:[['Божья коровка','350 ₽'],['Зайки, мишки, человечки','от 170 ₽/шт']],
   note:'Сделаю пряник с именем и возрастом.'},
  {id:'corp', name:'С логотипом', when:'круглый год', full:'Пряники для компаний', c:'#3d2518', d:null, h:22,
   text:'Ёлки и сердца с логотипом, названием компании или поздравлением. Сувенир для партнёров и сотрудников.',
   pics:['c-varvara','c-proekt','c-logo','hexbox','ny-houses2'],
   prices:[['Ёлка с вашим логотипом','230 ₽'],['20 пряников','за 4 дня']],
   note:'Пришлите логотип, и я покажу, как он ляжет на пряник.'}
];
function easterDate(y){ // Orthodox Easter, Gregorian
  const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7;
  const m=Math.floor((d+e+114)/31),day=((d+e+114)%31)+1;
  const jul=new Date(y,m-1,day); jul.setDate(jul.getDate()+13); return jul;
}
function nearest(){
  const now=new Date(); now.setHours(0,0,0,0); let best=null;
  for(const o of OCC){
    let dt=null;
    for(const y of [now.getFullYear(),now.getFullYear()+1]){
      const t=o.easter?easterDate(y):o.d?new Date(y,o.d[0]-1,o.d[1]):null;
      if(t&&t>=now){dt=t;break}
    }
    if(dt&&(!best||dt<best.dt))best={o,dt};
  }
  return best&&best.o.id;
}

const tokens=$('#tokens'), occ=$('#occ'), soon=nearest();
OCC.forEach(o=>{
  const b=document.createElement('button');
  b.type='button';b.className='tok';b.role='tab';b.id='tok-'+o.id;b.setAttribute('aria-controls','occ');
  b.style.setProperty('--c',o.c);b.style.setProperty('--h',o.h+'px');
  b.innerHTML=`<span class="tok__string"></span><span class="tok__orn">${ICON[o.id]}</span><span class="tok__name">${o.name}</span><span class="tok__when">${o.when}</span>${o.id===soon?'<span class="tok__soon">скоро</span>':''}`;
  b.onclick=()=>showOcc(o.id,true);
  tokens.append(b);
});
function showOcc(id,user){
  const o=OCC.find(x=>x.id===id);
  $$('.tok').forEach(t=>t.setAttribute('aria-selected',t.id==='tok-'+id));
  occ.style.setProperty('--oc',o.c);
  occ.setAttribute('aria-labelledby','tok-'+id);
  occ.innerHTML=`<div class="mosaic">${o.pics.slice(0,6).map((p,i)=>`<button type="button" data-photo="${p}" aria-label="Открыть фото ${i+1}"><img src="${img(p)}" alt="${o.full}: работа ${i+1}" loading="lazy"></button>`).join('')}</div>
  <div><h3>${o.full}</h3><p class="occ__when">${o.when==='круглый год'?'Заказывают круглый год':'Сезон: '+o.when}</p><p>${o.text}</p>
  <ul class="prices">${o.prices.map(([n,p])=>`<li><span>${n}</span><b>${p}</b></li>`).join('')}</ul>
  <p class="occ__note">${o.note}</p>
  <a class="btn btn--red" href="#order" data-occ="${o.id}">Заказать: ${o.name}</a></div>`;
  if(user){const t=$('#tok-'+id);t.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}
}
showOcc(soon||'ny');
setTimeout(()=>{const t=$('#tok-'+(soon||'ny'));tokens.scrollLeft=t.offsetLeft-tokens.clientWidth/2+t.clientWidth/2},50);

/* ---------- catalog ---------- */
const CAT = [
  {id:'house',t:'Пряничный домик',p:1800,c:'ny',im:'p-house',d:'Сказочный имбирный домик с белой кружевной росписью. Украшение стола и подарок, который пахнет имбирём и корицей на весь дом.'},
  {id:'nyset',t:'Новогодний праздничный набор',p:1500,c:'ny set',im:'p-nyset',d:'Шестигранная коробка с ассорти: Дед Мороз, варежки, ёлки, человечки. Прекрасный подарок для детишек на Новый год.'},
  {id:'box4',t:'Набор из 4 пряников в коробке',p:800,c:'ny set',im:'p-box420',d:'Четыре имбирных пряника с росписью в подарочной коробке.'},
  {id:'mittens',t:'Набор: 3 ёлочки и 3 варежки',p:900,c:'ny set',im:'ny-mittens',d:'Белые ёлочки и серые варежки с нежной росписью, в прозрачной коробке.'},
  {id:'dm',t:'Дед Мороз, помощник и шарик',p:500,c:'ny set',im:'ny-set',d:'Набор из трёх пряников: Дед Мороз, его верный помощник и ёлочный шар. Яркая роспись и блестящие детали.'},
  {id:'box420',t:'Набор в коробке с Дедом Морозом',p:420,c:'ny set',im:'p-box420',d:'Имбирные пряники ручной работы в коробочке с бумажной стружкой.',more:['p-box420b','p-box420c']},
  {id:'set500',t:'Новогодний набор в белой коробке',p:500,c:'ny set',im:'p-set500',d:'Снежинки и ёлка с белой росписью, коробка с атласной лентой.'},
  {id:'snow',t:'Снежинка в коробочке',p:350,c:'ny one',im:'p-snow',d:'Большая снежинка с кружевной росписью. Мёд, корица, имбирь.'},
  {id:'blue',t:'Ёлка на подставке',p:350,c:'ny one',im:'p-blue',d:'Голубая ёлка, которая стоит сама. Презент друзьям и коллегам.'},
  {id:'trees',t:'Ёлочки в горошек',p:180,c:'ny one',im:'p-trees',d:'Ароматный пряник с яркой росписью.'},
  {id:'santa',t:'Дед Мороз и друзья',p:170,c:'ny one',im:'p-santa',d:'Натуральный мёд, сливочное масло, сахар, корица, имбирь, какао, яйцо.'},
  {id:'snowmen',t:'Снеговики и человечки',p:170,c:'ny one',im:'p-snowmen',d:'Весёлые пряники для детишек.'},
  {id:'mini',t:'Мини-прянички',p:170,c:'ny one',im:'p-mini',d:'Маленькие пряники для угощения и украшения ёлки.'},
  {id:'deer',t:'Пряник в индивидуальной упаковке',p:170,c:'ny one',im:'p-deer',d:'Мёд, сливочное масло, сахар, имбирь, корица, какао, яйцо.'},
  {id:'jub',t:'Юбилейный пряник',p:750,c:'hol one',im:'p-jub',d:'Большое белое сердце с жемчужинами и именами юбиляров.'},
  {id:'web',t:'Паутинка',p:450,c:'hol one',im:'p-web',d:'Кружевное сердце с тонкой сеткой из глазури.'},
  {id:'pink',t:'Сердце «Для тебя», 20×16 см',p:250,c:'hol one',im:'lv-pink',d:'Большое сердце с надписью. Текст можно выбрать свой.'},
  {id:'bearcup',t:'Мишка в кружке, 11 см',p:170,c:'hol one',im:'lv-bearcup',d:'В индивидуальной упаковке и подарочной коробочке.'},
  {id:'pair',t:'Два сердца с именами',p:400,c:'hol set',im:'lv-pair',d:'Сердца 11 см в индивидуальной упаковке и подарочной коробочке.'},
  {id:'mix',t:'Мишки и сердечки',p:170,c:'hol one',im:'p-mix',d:'Ароматные прянички, цена за штуку.'},
  {id:'star',t:'Звезда к 23 февраля',p:220,c:'hol one',im:'m-stars',d:'Звезда с поздравлением, цена за штуку.'},
  {id:'tank',t:'Танк, 11–12 см',p:200,c:'hol one',im:'m-tank',d:'В индивидуальной упаковке, цена за штуку.'},
  {id:'w8',t:'Пряник к 8 Марта',p:400,c:'hol one',im:'w-8',d:'Восьмёрка с тюльпанами и ромашкой в коробочке.'},
  {id:'teach',t:'Пряник учителю',p:250,c:'hol one',im:'s-leaf',d:'«С Днём знаний», «С Днём учителя» или ваша надпись.'},
  {id:'lady',t:'Божья коровка',p:350,c:'hol one',im:'k-ladybug',d:'Большой яркий пряник для детей.'},
  {id:'logo',t:'Ёлка с вашим логотипом',p:230,c:'corp one',im:'c-varvara',d:'Логотип или название компании на ёлочной игрушке.'}
];
const FILTERS=[['all','Все'],['ny','Новый год'],['set','Наборы'],['one','Штучные'],['hol','К праздникам'],['corp','С логотипом']];
let fil='all', catOpen=false; const CAT_LIMIT=12;
const picked=new Map();
const filters=$('#filters');
FILTERS.forEach(([k,n])=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',k===fil);b.onclick=()=>{fil=k;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderCat()};filters.append(b)});
function renderCat(){
  const list=CAT.filter(x=>fil==='all'||x.c.split(' ').includes(fil));
  const show=catOpen||fil!=='all'?list:list.slice(0,CAT_LIMIT);
  $('#grid').innerHTML=show.map(x=>`<article class="card"><button class="card__ph" type="button" data-item="${x.id}" aria-label="Подробнее: ${x.t}"><img src="${img(x.im)}" alt="${x.t}" loading="lazy">${x.c.includes('set')?'<span class="card__tag">набор</span>':''}</button>
  <div class="card__b"><h3>${x.t}</h3><p>${x.d.length>70?x.d.slice(0,x.d.lastIndexOf(' ',68))+'…':x.d}</p><div class="card__row"><span class="price">${rub(x.p)}</span><button class="add" type="button" data-add="${x.id}" aria-pressed="${picked.has(x.t)}">${picked.has(x.t)?'В заявке':'В заявку'}</button></div></div></article>`).join('');
  $('#moreCat').hidden=catOpen||fil!=='all'||list.length<=CAT_LIMIT;
}
$('#moreCat').onclick=()=>{catOpen=true;renderCat()};
renderCat();

/* ---------- picked items in the form ---------- */
function toggleItem(name,price){
  if(picked.has(name))picked.delete(name);else picked.set(name,price);
  renderPicked();renderCat();
}
function renderPicked(){
  $('#picked').hidden=!picked.size;
  $('#pickedList').innerHTML=[...picked].map(([n,p])=>`<li><span>${n}${p?', '+p:''}</span><button type="button" data-rm="${n.replace(/"/g,'&quot;')}">убрать</button></li>`).join('');
}

/* ---------- gallery ---------- */
const GAL=['hero-house','ny-snowflakes','lv-lace','k-matr','ny-pyramid','e-eggs','j-rings','s-teacher','ny-houses2','k-tooth','w-tulip','c-proekt',
 'hero-tree','ny-snake','lv-love','k-dragon','ny-snowman','e-hens','s-sun','j-heart','house-blue','k-matr2','m-planes','lv-names',
 'ny-girls','k-bunnies','e-kulich','s-autumn','deer','ny-bluehouses','w-eights','lv-xo','k-chickens','ny-sock','s-mush','snowflake-names'];
let galN=12;
function renderGal(){
  $('#gal').innerHTML=GAL.slice(0,galN).map((p,i)=>`<button type="button" data-photo="${p}" aria-label="Открыть работу ${i+1}"><img src="${img(p)}" alt="Работа мастерской ${i+1}" loading="lazy"></button>`).join('');
  $('#moreGal').hidden=galN>=GAL.length;
}
$('#moreGal').onclick=()=>{galN=Math.min(GAL.length,galN+12);renderGal()};
renderGal();

/* ---------- dialog ---------- */
const dlg=$('#dlg');
function openPhoto(p){dlg.className='dlg dlg--photo';$('#dlgBody').innerHTML=`<div class="dlg__img"><img src="${img(p)}" alt="Работа мастерской Маринольки"></div>`;dlg.showModal()}
function openItem(id){
  const x=CAT.find(i=>i.id===id);dlg.className='dlg';
  $('#dlgBody').innerHTML=`<div class="dlg__img"><img src="${img(x.im)}" alt="${x.t}"></div><div class="dlg__info"><h3>${x.t}</h3><span class="price">${rub(x.p)}</span><p>${x.d}</p><p class="occ__note">Можно изменить рисунок, надпись или цвет глазури. Хранится 3 месяца.</p><button class="btn btn--red" type="button" data-add="${x.id}" data-close>${picked.has(x.t)?'Уже в заявке':'Добавить в заявку'}</button></div>`;
  dlg.showModal();
}
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

/* ---------- budget ---------- */
const bSum=$('#bSum'),bPeople=$('#bPeople');
const GB=c=>`<svg viewBox="0 0 40 44"><path d="M20 2a7 7 0 0 1 5 12h8a4 4 0 0 1 0 8h-6l3 14a4 4 0 0 1-7.6 2.4L20 32l-2.4 6.4A4 4 0 0 1 10 36l3-14H7a4 4 0 0 1 0-8h8a7 7 0 0 1 5-12z" fill="${c}"/><path d="M6 16.5l2 2 2-2M30 16.5l2 2 2-2" stroke="#fff" stroke-width="1.4" fill="none"/><circle cx="20" cy="20" r="1.6" fill="#fff"/></svg>`;
const COLS=['#c97b3a','#e2263f','#259a52','#1d8be0','#ef5d98','#ffc83d'];
let calcText='';
function calc(){
  const sum=+bSum.value,people=+bPeople.value,price=+document.querySelector('[name=bsize]:checked').value;
  const n=Math.floor(sum/price),each=Math.floor(n/people);
  $('#bOut').textContent=rub(sum);$('#pOut').textContent=people;
  const size={170:'маленьких',250:'средних',450:'больших'}[price];
  $('#tray').innerHTML=Array.from({length:Math.min(n,48)},(_,i)=>GB(COLS[i%COLS.length])).join('')+(n>48?`<b style="align-self:center;font-size:20px">+${n-48}</b>`:'');
  if(each<1){$('#resBig').textContent=`Хватит на ${n} из ${people}`;$('#resSmall').textContent='Добавьте бюджет или выберите маленькие пряники, чтобы досталось каждому.'}
  else{$('#resBig').textContent=`Около ${n} ${plural(n,'пряника','пряников','пряников')}`;
    $('#resSmall').textContent=people>1?`По ${each} ${plural(each,'прянику','пряника','пряников')} на каждого из ${people}, все ${size}, каждый в своей упаковке.`:`Все ${size}, в подарочной упаковке.`}
  calcText=`Набор под бюджет: ${rub(sum)}, человек ${people}, ${size} (~${price} ₽), около ${n} шт.`;
}
function plural(n,a,b,c){n=Math.abs(n)%100;const m=n%10;if(n>10&&n<20)return c;if(m>1&&m<5)return b;if(m===1)return a;return c}
['input','change'].forEach(ev=>$('#calc').addEventListener(ev,calc));calc();
$('#calcOrder').onclick=()=>{picked.set(calcText,'');renderPicked();$('#qty').value=Math.floor(+bSum.value/+document.querySelector('[name=bsize]:checked').value)||'';goOrder()};

/* ---------- form ---------- */
const sel=$('#occasion');
OCC.forEach(o=>sel.add(new Option(o.full,o.full)));
sel.add(new Option('Без повода, просто подарок','Без повода'));
function goOrder(){$('#order').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#client').focus({preventScroll:true}),600)}

document.addEventListener('click',e=>{
  const t=e.target.closest('[data-add],[data-photo],[data-item],[data-rm],[data-occ],[data-pre],[data-close]');
  if(!t)return;
  if(t.dataset.add){const x=CAT.find(i=>i.id===t.dataset.add);if(!(t.closest('.dlg')&&picked.has(x.t)))toggleItem(x.t,rub(x.p))}
  if(t.dataset.photo)openPhoto(t.dataset.photo);
  if(t.dataset.item)openItem(t.dataset.item);
  if(t.dataset.rm){picked.delete(t.dataset.rm);renderPicked();renderCat()}
  if(t.dataset.occ){const o=OCC.find(x=>x.id===t.dataset.occ);sel.value=o.full}
  if(t.dataset.pre){picked.set(t.dataset.pre,'');renderPicked()}
  if(t.hasAttribute('data-close'))dlg.close();
});

const form=$('#form'),client=$('#client'),phone=$('#phone'),statusBox=$('#status'),send=$('#send');
form.oninput=()=>{client.setCustomValidity('');phone.setCustomValidity('')};
form.onsubmit=async e=>{
  e.preventDefault();
  if(send.disabled||$('#website').value)return;
  if(!client.value.trim())client.setCustomValidity('Введите имя');
  if(!/^[+\d ()-]+$/.test(phone.value)||!/^([78])?\d{10}$/.test(phone.value.replace(/\D/g,'')))phone.setCustomValidity('Проверьте номер телефона');
  if(!form.reportValidity())return;
  const clean=s=>s.trim().replace(/\s*\n\s*/g,'; ').replace(/\s+/g,' ');
  const items=[...picked].map(([n,p])=>p?n+' '+p:n);
  const data={site:location.hostname,name:clean(client.value),phone:clean(phone.value),website:'',
    details:['Макет pryanichki-imbirnye',sel.value&&'Повод: '+sel.value,...items,$('#qty').value&&'Пряников: '+$('#qty').value,$('#day').value&&'К дате: '+$('#day').value.split('-').reverse().join('.'),$('#way').value].filter(Boolean).map(clean).join(', '),
    comment:clean($('#comment').value)};
  send.disabled=true;statusBox.textContent='Отправляем…';
  try{
    const r=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(30000)});
    if(!r.ok||!(await r.json()).ok)throw Error();
    statusBox.textContent='Спасибо, заявка принята! Ольга свяжется с вами.';
    form.reset();picked.clear();renderPicked();renderCat();
  }catch{statusBox.innerHTML='Не удалось отправить. Попробуйте ещё раз, <a href="https://vk.me/pryanichki_imbirnye" target="_blank" rel="noopener">напишите в группу</a> или позвоните <a href="tel:+79278926754">+7 927 892-67-54</a>.'}
  finally{send.disabled=false}
};
