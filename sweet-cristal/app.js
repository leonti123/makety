const leadUrl='https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fmt=n=>n.toLocaleString('ru-RU').replace(/ /g,' ')+' ₽';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* вкусы */
const FLAVORS=[
 {id:'berry',name:'Малина и ягоды',c:'#F7A1BF',svg:'<circle cx="9" cy="14" r="4.2"/><circle cx="16" cy="14" r="4.2"/><circle cx="12.500" cy="8.500" r="4.200"/><path d="M12.500 4.300c0-1.500.8-2.300 2-2.800"/>'},
 {id:'citrus',name:'Манго и цитрус',c:'#FFB366',svg:'<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16M6.300 6.300l11.400 11.400M17.700 6.300L6.300 17.700"/>'},
 {id:'mint',name:'Лайм и мята',c:'#C8E73B',svg:'<path d="M4 20C4 10 10 4 21 4c0 10-6 16-15 16"/><path d="M4 20c3-6 7-10 12-12"/>'},
 {id:'choc',name:'Шоколад',c:'#C9A18B',svg:'<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M5 9h14M5 15h14M12 3v18"/>'},
 {id:'nut',name:'Орех и карамель',c:'#F2C879',svg:'<path d="M12 3c5 3 7 8 5 13-1.500 3.500-8.500 3.500-10 0-2-5 0-10 5-13z"/><path d="M12 3c-1 6-1 11 0 17"/>'},
 {id:'coffee',name:'Кофе',c:'#BDA7E8',svg:'<ellipse cx="12" cy="12" rx="6.500" ry="9" transform="rotate(35 12 12)"/><path d="M8.500 5.500c3 2 4 6 1.500 8.500s-1 3 3.500 5"/>'},
 {id:'honey',name:'Мёд и сметана',c:'#FFD84D',svg:'<path d="M12 3l7.500 4.300v9.400L12 21l-7.500-4.300V7.300z"/><path d="M12 8v8M8.500 10l7 4M15.500 10l-7 4"/>'},
 {id:'cream',name:'Ваниль и сливки',c:'#DCD0F8',svg:'<path d="M7 14c-2.500 0-4-1.700-4-3.700 0-2 1.700-3.500 3.800-3.300C7.500 4.500 9.500 3 12 3s4.500 1.500 5.200 4c2.200-.2 3.800 1.300 3.800 3.300 0 2-1.500 3.700-4 3.700"/><path d="M6 14l1.500 6h9l1.500-6z"/>'}
];
const FL=Object.fromEntries(FLAVORS.map(f=>[f.id,f]));

/* каталог */
const CATS=[{id:'cake',name:'Торты'},{id:'roll',name:'Рулеты'},{id:'sweet',name:'Пирожные и десерты'},{id:'bake',name:'Кексы и сладкая выпечка'},{id:'savory',name:'Сытная выпечка'},{id:'frozen',name:'Для занятых: полуфабрикаты'}];
const P=[
 // торты
 {id:'raduga',cat:'cake',name:'Радужный пони',price:2000,from:1,tags:['cream'],imgs:['raduga'],desc:'Яркие разноцветные бисквиты и лёгкий пломбирный крем. Торт, который радует ещё до первого куска.'},
 {id:'mango',cat:'cake',name:'Манго-малина',price:2000,unit:'за 1 кг',tags:['citrus','berry','mint'],imgs:['mango','mango2','mango3'],desc:'Шпинатный бисквит с манговым чизкейком и малиновым конфи. Яркий вкус и натуральные цвета для любителей новых ощущений.'},
 {id:'tviks',cat:'cake',name:'Торт «Твикс»',price:2000,unit:'за 1 кг',tags:['choc','nut'],imgs:['tviks','tviks2'],desc:'По мотивам любимого батончика: хрустящие песочные коржи, карамель и шоколадный крем. Для настоящих сладкоежек.'},
 {id:'klub',cat:'cake',name:'Клубничный смузи',price:2000,from:1,tags:['berry','mint'],imgs:['klub'],desc:'Влажный бисквит с нотками лайма, клубничное конфи и клубничный мусс.'},
 {id:'malina',cat:'cake',name:'Малиновое облако',price:2000,from:1,tags:['berry','cream'],imgs:['malina'],desc:'Ванильный бисквит, банановый крем, яркое малиновое конфи и малиновый мусс.'},
 {id:'lomtik',cat:'cake',name:'Молочный ломтик',price:2000,from:1,tags:['choc','cream'],imgs:['lomtik'],desc:'Насыщенный влажный шоколадный бисквит и нежный сливочный крем.'},
 {id:'plombir',cat:'cake',name:'Ягодный пломбир',price:3000,from:1,tags:['berry','cream'],imgs:['plombir'],desc:'Муссовый торт: лёгкий миндальный бисквит, нежнейший пломбирный мусс и клубничная начинка под зеркальной глазурью.'},
 {id:'lambet',cat:'cake',name:'Торт в стиле Ламбет',price:2000,from:1,tags:['cream'],imgs:['lambet'],desc:'Нарядный рельефный торт, который стал трендом сезона. Украшение любого праздника.'},
 {id:'cifra',cat:'cake',name:'Торт-цифра',price:2000,from:1,tags:['honey','berry'],imgs:['cifra'],desc:'Ароматные медовые коржи, сливочно-сметанный крем и ягодная прослойка. Декор подбираем под возраст и повод.'},
 {id:'medovik',cat:'cake',name:'Медовик «Пьяная вишня»',price:2000,from:1,tags:['honey','choc','berry'],imgs:['medovik'],desc:'Шоколадные медовые коржи, нежный сметанный крем и вишня, вымоченная в бренди.'},
 {id:'skazka',cat:'cake',name:'Торт «Сказка»',price:2000,from:1,tags:['choc','cream'],imgs:['skazka'],desc:'Любимый вкус детства: влажные коржи, шоколадный и сливочный масляный кремы.'},
 {id:'molochnaya',cat:'cake',name:'Молочная девочка',price:2000,from:1,tags:['cream'],imgs:['molochnaya'],desc:'Нежные тонкие коржи и лёгчайший сливочный крем.'},
 {id:'grusha',cat:'cake',name:'Карамельная груша',price:2000,from:1,tags:['nut','cream'],imgs:['grusha'],desc:'Миндальный бисквит, карамелизированные груши с домашней карамелью и пломбирный крем.'},
 {id:'roshe',cat:'cake',name:'Торт «Роше»',price:2500,from:1,tags:['nut','choc'],imgs:['roshe'],desc:'Ароматный фундучный бисквит, хрустящий слой, домашняя карамель и взбитый ганаш с фундучным пралине. Можно в виде торта или пирожных.'},
 {id:'vishnya',cat:'cake',name:'Вишня-шоколад',price:2500,from:1,tags:['choc','berry'],imgs:['vishnya'],desc:'Нежный шоколадный бисквит, яркая вишнёвая начинка, изысканный заварной крем и шоколадный мусс.'},
 {id:'oreh',cat:'cake',name:'Ореховый брейк-данс',price:2500,from:1,tags:['nut','coffee'],imgs:['oreh'],desc:'Фундучный бисквит, сливочная карамель, нежный мусс с фундучным пралине и кофейное кремю.'},
 {id:'medovoe',cat:'cake',name:'Медовое чудо',price:2000,from:1,tags:['honey','cream'],imgs:['medovoe'],desc:'Тонкие нежные медовые коржи и сметанно-сливочный крем. Любимый вкус детства, торт тает во рту.'},
 {id:'smuzi',cat:'cake',name:'Ягодный смузи',price:2000,unit:'за 1 кг',tags:['berry'],imgs:['smuzi','smuzi2'],desc:'Нежные бисквиты, ягодная паннакота, ягодный мусс и конфи из натуральных ягод. Ягод много не бывает.'},
 {id:'bento',cat:'cake',name:'Бенто-торт',price:1200,from:1,tags:['cream','choc'],imgs:['bento','bento2','bento3'],desc:'Десерт для одного, максимум для двоих. Бисквит: ванильный, шоколадный или морковный. Крем на выбор, можно добавить ягодные, фруктовые или ореховые слои.'},
 // рулеты
 {id:'mer-ass',cat:'roll',name:'Меренговый рулет, ассорти',price:2000,unit:'30 см',tags:['berry','cream'],imgs:['mer-ass','mer-ass2'],desc:'Воздушная меренга с миндальными лепестками, лёгкий сливочный крем и яркая начинка из ягод, фруктов или шоколада. Попробуешь раз и захочется ещё.'},
 {id:'mer-vishnya',cat:'roll',name:'Рулет «Вишнёвое облако»',price:2000,unit:'30 см',tags:['berry','cream'],imgs:['mer-vishnya'],desc:'Меренговое суфле с миндальными лепестками, лёгкий сливочный крем и вишнёвая начинка.'},
 {id:'mer-kofe',cat:'roll',name:'Рулет «Кофе-бэйлис»',price:2000,unit:'26 см',tags:['coffee','choc'],imgs:['mer-kofe','mer-kofe2'],desc:'Меренговое суфле с тонким кофейным ароматом, лёгкий сливочный крем и нежный ганаш из молочного шоколада.'},
 {id:'mer-fista',cat:'roll',name:'Рулет «Фисташка-малина»',price:2000,unit:'30 см',tags:['berry','nut','cream'],imgs:['mer-fista','mer-fista2'],desc:'Меренга с дроблёными фисташками, крем на маскарпоне, шоколадный ганаш, ореховое пралине и малиновый соус.'},
 {id:'biskvit',cat:'roll',name:'Бисквитный рулет из детства',price:1300,tags:['berry','cream'],imgs:['biskvit'],desc:'Ванильный сливочный крем и яркая начинка. Вкус из тех времён, когда деревья были большими.'},
 {id:'sirny',cat:'savory',name:'Сырный рулет',price:1600,unit:'≈1,2 кг',tags:[],imgs:['sirny'],desc:'Ничего лишнего, только вкус и польза. Целый рулет около 1,2 кг. Идеально на завтрак.'},
 // пирожные
 {id:'korp',cat:'sweet',name:'Корпусные пирожные',price:350,tags:['berry','citrus','cream'],imgs:['korp','korp2','korp3'],desc:'Хит сезона: нежный сливочный крем и сочная начинка под хрустким шоколадным корпусом в форме любимых фруктов и ягод.'},
 {id:'pavlova',cat:'sweet',name:'Десерт «Павлова»',price:250,tags:['berry','cream'],imgs:['pavlova'],desc:'Воздушное суфле, нежный сливочный крем, яркая начинка и красивая подача.'},
 {id:'makaron',cat:'sweet',name:'Макарон',price:150,unit:'за 1 шт, от 5 шт',tags:['choc','berry','cream'],imgs:['makaron','makaron2','makaron3'],desc:'Лёгкие французские пирожные с миндальными крышечками и нежной начинкой на основе шоколада и сливок. Идеальны в подарок близким и себе.'},
 {id:'tart',cat:'sweet',name:'Тарты',price:300,tags:['berry','cream'],imgs:['tart','tart2'],desc:'Песочная основа на сливочном масле и миндальной муке, ягодная начинка, сливочный крем или панакота и разнообразный декор.'},
 {id:'pirozh',cat:'sweet',name:'Пирожные: Мохито, Киев и ещё три',price:300,tags:['mint','citrus','nut','berry'],imgs:[],list:['Мохито: мятный бисквит, цитрусовый заварной крем, мусс с лаймом и мятой','Киев: ореховый бисквит, сливочный крем, ганаш и хрустящая меренга','Карамельное яблоко: хрустящий слой, сливочный мусс и кислинка зелёного яблока','Малиновый вкус: бисквит, мусс и крем с малиной в разных видах','Манго-апельсин-базилик: манго, красный апельсин, базилик и сливки'],desc:'Пять авторских вкусов в формате пирожного. Цена за одно пирожное.'},
 // выпечка
 {id:'kex-exo',cat:'bake',name:'Кекс «Экзотик»',price:240,tags:['citrus'],imgs:['kex-exo'],desc:'Нежный кекс с кокосом и маракуйей. Лёгкое воздушное угощение для любителей изысканных десертов.'},
 {id:'kex-mak',cat:'bake',name:'Кекс «Лимонный мак»',price:240,tags:['citrus'],imgs:['kex-mak'],desc:'Мак и лимон: сочетание, которое стало трендом у французских кондитеров. Ароматный и лёгкий.'},
 {id:'kex-apel',cat:'bake',name:'Кекс «Апельсиновый»',price:240,tags:['citrus','nut'],imgs:['kex-apel'],desc:'Ароматный кекс с орехами и домашними апельсиновыми цукатами. Украсит чаепитие.'},
 {id:'kex-choc',cat:'bake',name:'Кекс «Шоколадный с трюфелем»',price:240,tags:['choc','nut'],imgs:['kex-choc'],desc:'Основа из тёмного шоколада, внутри трюфель и орехи. Любимец тех, кто ценит настоящие вкусы.'},
 {id:'oreshki',cat:'bake',name:'Домашние орешки со сгущёнкой',price:750,unit:'за 0,5 кг',tags:['nut','choc'],imgs:['oreshki','oreshki2','oreshki3'],desc:'Знакомый с детства вкус: орешки с варёной сгущёнкой. В ассортименте классические, шоколадные и карамельные.'},
 {id:'kurnik',cat:'savory',name:'Курник с грибами',price:2500,unit:'≈1,7 кг',tags:[],imgs:['kurnik','kurnik2'],desc:'Курица, грибы и сливки в слоёном тесте. Цена указана за один курник, вес готового около 1,7 кг.'},
 {id:'syrniki',cat:'frozen',name:'Сырники',price:180,tags:[],imgs:['syrniki'],desc:'Один из самых любимых вариантов для завтрака. Продаются замороженными.'},
 {id:'zapek',cat:'frozen',name:'Творожные запеканки',ask:1,tags:[],imgs:[],desc:'Домашняя заготовка для тех, у кого мало времени. Вес и цену уточняйте при заказе.'},
 {id:'varen',cat:'frozen',name:'Вареники с вишней, клубникой и творогом',ask:1,tags:[],imgs:[],desc:'Три начинки на выбор: вишня, клубника или творог. Выручат, когда готовить некогда. Вес и цену уточняйте при заказе.'},
 {id:'osetin',cat:'savory',name:'Осетинские пироги',ask:1,tags:[],imgs:[],desc:'Сытная выпечка на заказ. Начинки, размер и цену уточняйте при заказе.'}
];
const byId=Object.fromEntries(P.map(p=>[p.id,p]));
const img=k=>`img/${k}.webp`;
const ART={
 zapek:['#FFE3CB','<path d="M12 44h76v12a14 14 0 01-14 14H26a14 14 0 01-14-14z" fill="#FF8A2B"/><path d="M18 44c0-14 12-20 32-20s32 6 32 20z" fill="#FFF6DF"/><path d="M34 36l6-5M48 38l6-6M62 37l6-5M4 44h92"/>'],
 varen:['#FBD3E1','<path d="M8 50a27 27 0 0154 0z" fill="#FFF6DF"/><path d="M14 50l3-7M24 50l2-8M35 50v-9M46 50l-2-8M56 50l-3-7"/><path d="M38 76a27 27 0 0154 0z" fill="#fff"/><path d="M44 76l3-7M54 76l2-8M65 76v-9M76 76l-2-8M86 76l-3-7"/><circle cx="76" cy="30" r="8" fill="#FF8A2B"/><path d="M76 22c0-7 4-11 10-13"/>'],
 osetin:['#DCD0F8','<ellipse cx="50" cy="66" rx="42" ry="14" fill="#fff"/><path d="M16 52v8c0 8 15 14 34 14s34-6 34-14v-8z" fill="#C9814A"/><ellipse cx="50" cy="52" rx="34" ry="14" fill="#F2C879"/><ellipse cx="50" cy="52" rx="5" ry="2.5" fill="#C9814A"/><path d="M30 50l7 2M63 52l7-2M42 44l3 3M58 44l-3 3M38 30c-4-5 4-8 0-13M50 30c-4-5 4-8 0-13M62 30c-4-5 4-8 0-13"/>']
};
const art=(id,w)=>`<svg viewBox="0 0 100 100" width="${w}" aria-hidden="true" fill="none" stroke="#2D1E44" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="align-self:center">${ART[id][1]}</svg>`;
const priceStr=p=>p.ask?'цена по запросу':(p.from?'от ':'')+fmt(p.price);

/* заявка */
const picked=new Set();
const toggle=id=>{picked.has(id)?picked.delete(id):picked.add(id);syncPicked()};
function syncPicked(){
  const n=picked.size,cart=$('#cart');
  cart.hidden=n===0;$('#cartN').textContent=n;
  const box=$('#picked');
  box.innerHTML=n?`<ul>${[...picked].map(id=>`<li>${esc(byId[id].name)}<button type="button" data-rm="${id}" aria-label="Убрать ${esc(byId[id].name)}">×</button></li>`).join('')}</ul>`:'<p class="none">Пока ничего не выбрано. Добавьте десерты из каталога или подбора по вкусу.</p>';
  $$('[data-add]').forEach(b=>{const on=picked.has(b.dataset.add);b.classList.toggle('on',on);if(b.classList.contains('qa')){b.textContent=on?'✓':'+';b.setAttribute('aria-label',(on?'Убрать из заявки: ':'Добавить в заявку: ')+byId[b.dataset.add].name)}else b.textContent=on?'В заявке ✓':'В заявку'});
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]');if(a){e.preventDefault();e.stopPropagation();toggle(a.dataset.add);return}
  const r=e.target.closest('[data-rm]');if(r){picked.delete(r.dataset.rm);syncPicked();return}
  const o=e.target.closest('[data-open]');if(o){openDlg(o.dataset.open);return}
  const nt=e.target.closest('[data-note]');if(nt){const c=$('#leadForm').elements.comment;if(!c.value.includes(nt.dataset.note))c.value=(c.value?c.value+'\n':'')+nt.dataset.note}
});

/* подбор по вкусу */
const sel=new Set(['berry']);let showAll=false;
function renderFlavors(){
  $('#flv').innerHTML=FLAVORS.map(f=>`<button type="button" class="fl-chip" style="--c:${f.c}" data-fl="${f.id}" aria-pressed="${sel.has(f.id)}"><span class="i"><svg viewBox="0 0 24 24" aria-hidden="true">${f.svg}</svg></span>${f.name}</button>`).join('');
}
function renderRes(){
  const list=P.map(p=>({p,m:p.tags.filter(t=>sel.has(t))})).filter(x=>x.m.length).sort((a,b)=>b.m.length-a.m.length);
  const hint=$('#cmpHint');
  hint.textContent=sel.size?`Выбрано: ${[...sel].map(i=>FL[i].name.toLowerCase()).join(', ')}`:'Выберите хотя бы один вкус';
  const shown=showAll?list:list.slice(0,6);
  const thumb=p=>p.imgs[0]?`<img src="${img(p.imgs[0])}" alt="" loading="lazy">`:'<div class="ph"><svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l15 11-15 23L5 14z" fill="#fff" stroke="#2D1E44" stroke-width="2.4" stroke-linejoin="round"/></svg></div>';
  $('#res').innerHTML=`<div class="res-top"><b>${list.length?`Подходит: ${list.length}`:'Пока пусто'}</b><span>${sel.size>1?'сначала те, где совпало больше вкусов':'из каталога'}</span></div>`+
   (list.length?`<ul>${shown.map(({p,m})=>`<li>${thumb(p)}<div><button type="button" class="nm" data-open="${p.id}">${esc(p.name)}</button><span class="dots" aria-hidden="true">${m.map(t=>`<i style="--c:${FL[t].c}"></i>`).join('')}</span><span class="pr">${priceStr(p)}${p.unit?', '+p.unit:''}</span></div><button type="button" class="add" data-add="${p.id}">В заявку</button></li>`).join('')}</ul>${list.length>6?`<div class="more"><button type="button" class="add" id="resAll">${showAll?'Свернуть':'Показать все '+list.length}</button></div>`:''}`:'<p class="empty">Выберите вкус слева, и здесь появятся десерты.</p>');
  syncPicked();
}
document.addEventListener('click',e=>{
  const c=e.target.closest('[data-fl]');
  if(c){const id=c.dataset.fl;if(sel.has(id))sel.delete(id);else if(sel.size<3)sel.add(id);else{$('#cmpHint').textContent='Можно выбрать не больше трёх вкусов. Снимите один, чтобы добавить другой.';return}showAll=false;renderFlavors();renderRes();return}
  if(e.target.id==='resAll'){showAll=!showAll;renderRes()}
});

/* каталог */
let cat='cake',lim=10;
function renderTabs(){
  $('#tabs').innerHTML=CATS.map(c=>`<button class="tab" role="tab" aria-selected="${c.id===cat}" data-cat="${c.id}">${c.name}<small>${P.filter(p=>p.cat===c.id).length}</small></button>`).join('');
}
function renderGrid(){
  const list=P.filter(p=>p.cat===cat),shown=list.slice(0,lim);
  $('#grid').innerHTML=shown.map(p=>p.imgs[0]?
   `<div class="card"><button type="button" class="card-open" data-open="${p.id}" style="all:unset;display:block;cursor:pointer;width:100%"><div class="ph"><img src="${img(p.imgs[0])}" alt="${esc(p.name)}" loading="lazy"><span class="tag">${priceStr(p)}</span></div><h3>${esc(p.name)}</h3>${p.unit?`<p>${esc(p.unit)}</p>`:''}</button><button type="button" class="qa" data-add="${p.id}" aria-label="Добавить в заявку: ${esc(p.name)}">+</button></div>`:
   `<div class="card txt"><button type="button" data-open="${p.id}" style="all:unset;display:block;cursor:pointer;width:100%"><div class="ph"${ART[p.id]?` style="background:${ART[p.id][0]}"`:''}>${p.list?`<b>Пять вкусов за ${fmt(p.price)}</b>${p.list.map(l=>`<span>${esc(l.split(':')[0])}</span>`).join('')}`:art(p.id,104)}<span class="tag" style="position:static;transform:none;white-space:nowrap;align-self:${p.list?'flex-start':'center'};margin-top:6px;background:#fff">${priceStr(p)}</span></div><h3>${esc(p.name)}</h3></button><button type="button" class="qa" data-add="${p.id}" aria-label="Добавить в заявку: ${esc(p.name)}">+</button></div>`).join('');
  $('#catMore').innerHTML=list.length>lim?`<button type="button" class="btn sm ghost" id="catAll">Показать ещё ${list.length-lim}</button>`:'';
  syncPicked();
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-cat]');if(t){cat=t.dataset.cat;lim=10;renderTabs();renderGrid();return}
  if(e.target.id==='catAll'){lim=99;renderGrid()}
});

/* разрезы */
const SLICES=[
 ['raduga','Радужный пони','Разноцветные бисквиты и пломбирный крем','#F7A1BF'],
 ['mango2','Манго-малина','Шпинатный бисквит и манговый чизкейк','#C8E73B'],
 ['plombir','Ягодный пломбир','Миндальный бисквит, пломбирный мусс, клубника','#FFB366'],
 ['klub','Клубничный смузи','Нотки лайма, конфи и мусс из клубники','#F7A1BF'],
 ['malina','Малиновое облако','Банановый крем и малиновый мусс','#C8E73B'],
 ['medovik','Медовик «Пьяная вишня»','Шоколадные коржи и вишня в бренди','#A58BE8'],
 ['tviks2','Торт «Твикс»','Песочные коржи, карамель, шоколадный крем','#FFB366']
];
$('#row').innerHTML=SLICES.map(s=>`<figure class="slice" style="--c:${s[3]};margin:0"><div class="ph"><img src="${img(s[0])}" alt="${esc(s[1])} в разрезе" loading="lazy"></div><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p></figure>`).join('');
$('#prev').onclick=()=>$('#row').scrollBy({left:-260,behavior:'smooth'});
$('#next').onclick=()=>$('#row').scrollBy({left:260,behavior:'smooth'});

/* калькулятор */
const gIn=$('#guests');
function calc(){
  const g=+gIn.value,per=+$('input[name=kind]:checked').value;
  const kg=Math.max(1,Math.ceil(g*per/500)/2);
  const pcs=g*2;
  $('#gOut').textContent=g+' чел.';
  $('#calcRes').innerHTML=`<div><b>${String(kg).replace('.',',')} кг</b><span>торта хватит ${per} г на гостя</span></div><div><b>${fmt(Math.round(kg*2000))}</b><span>ориентир, если торт по 2 000 ₽ за кг</span></div><div><b>${pcs} шт.</b><span>макарон или пирожных вместо торта, по 2 на гостя</span></div>`;
  return {g,kg};
}
gIn.addEventListener('input',calc);$$('input[name=kind]').forEach(r=>r.addEventListener('change',calc));
$('#calcAdd').onclick=()=>{
  const {g,kg}=calc();const c=form.elements.comment,t=`Гостей: ${g}, ориентир по торту: ${String(kg).replace('.',',')} кг.`;
  if(!c.value.includes('Гостей:'))c.value=(c.value?c.value+'\n':'')+t;
  $('#calcAdd').textContent='Добавлено в заявку ✓';setTimeout(()=>{$('#calcAdd').textContent='Добавить расчёт в заявку'},2200);
};

/* галерея */
const GAL=[['cifra','Торт-цифра с печеньем и попкорном'],['lambet','Торт в стиле Ламбет'],['bento','Бенто-торт с цветами из крема'],['smuzi2','Торт на полгодика'],['tviks','Торт «Твикс»'],['makaron','Макарон в коробке'],['tart','Тарт с меренгой'],['mer-fista','Рулет «Фисташка-малина»'],['mer-kofe','Рулет «Кофе-бэйлис»'],['korp2','Корпусное пирожное'],['medovoe','Медовое чудо'],['bento2','Бенто-торт'],
 ['bento3','Бенто-торты в коробочках'],['makaron2','Макарон малиновый'],['makaron3','Макарон шоколадный'],['tart2','Тарт в разрезе'],['mer-ass2','Меренговый рулет с клубникой'],['mer-kofe2','Рулет «Кофе-бэйлис» в разрезе'],['mer-fista2','Рулет «Фисташка-малина» целиком'],['oreshki2','Шоколадные орешки'],['oreshki3','Орешки со сгущёнкой'],['kurnik2','Курник с грибами'],['korp3','Пирожное-клубничка'],['skazka','Торт «Сказка»']];
let galN=12;
function renderGal(){
  $('#masonry').innerHTML=GAL.slice(0,galN).map(([k,a])=>`<button type="button" data-lb="${k}" aria-label="${esc(a)}"><img src="${img(k)}" alt="${esc(a)}" loading="lazy"></button>`).join('');
  $('#galMore').innerHTML=GAL.length>galN?`<button type="button" class="btn sm ghost" id="galAll">Показать ещё ${GAL.length-galN}</button>`:'';
}
document.addEventListener('click',e=>{
  if(e.target.id==='galAll'){galN=99;renderGal();return}
  const l=e.target.closest('[data-lb]');if(l){const i=$('#lbImg');i.src=img(l.dataset.lb);i.alt=l.getAttribute('aria-label');$('#lb').showModal()}
});
$('#lb').addEventListener('click',e=>{if(e.target===$('#lb')||e.target.id==='lbx')$('#lb').close()});

/* карточка */
const dlg=$('#dlg');
function openDlg(id){
  const p=byId[id];
  const ph=p.imgs.length?`<div class="dl-ph"><div class="dl-main"><img id="dlImg" src="${img(p.imgs[0])}" alt="${esc(p.name)}"></div>${p.imgs.length>1?`<div class="dl-th">${p.imgs.map((k,i)=>`<button type="button" data-th="${k}" aria-label="Фото ${i+1}" aria-current="${i===0}"><img src="${img(k)}" alt=""></button>`).join('')}</div>`:''}</div>`:'<div class="dl-ph" style="background:'+(ART[p.id]?ART[p.id][0]:'var(--lime)')+';padding:28px;justify-content:center;gap:12px">'+(p.list?'<b style="font-family:var(--head);font-size:20px;line-height:1.2">Пять вкусов</b>':art(p.id,170))+(p.list||[]).map(l=>`<span style="font-weight:800">${esc(l.split(':')[0])}</span>`).join('')+'</div>';
  $('#dlBody').innerHTML=`${ph}<div class="dl-body"><h3>${esc(p.name)}</h3><div class="dl-pr">${priceStr(p)}${p.unit?`<small>${esc(p.unit)}</small>`:''}</div><p>${esc(p.desc)}</p>${p.list?`<ul style="padding-left:18px;display:grid;gap:6px;font-size:15.5px">${p.list.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`:''}${p.tags.length?`<div class="dl-tags">${p.tags.map(t=>`<span style="--c:${FL[t].c}"><i></i>${FL[t].name}</span>`).join('')}</div>`:''}<div class="dl-act"><button type="button" class="btn sm lime" data-add="${p.id}">В заявку</button><a class="btn sm ghost" href="#order" id="dlOrder">К заявке</a></div></div>`;
  syncPicked();
  if(!dlg.open)dlg.showModal();
}
dlg.addEventListener('click',e=>{
  if(e.target===dlg)dlg.close();
  const th=e.target.closest('[data-th]');
  if(th){$('#dlImg').src=img(th.dataset.th);$$('.dl-th button').forEach(b=>b.setAttribute('aria-current',b===th))}
  if(e.target.closest('#dlOrder'))dlg.close();
});
$('#dlx').onclick=()=>dlg.close();

/* шапка */
const burger=$('#burger'),nav=$('#nav');
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}));

/* форма */
const form=$('#leadForm');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  const btn=$('#submitBtn');btn.disabled=true;btn.textContent='Отправляем...';$('#fallback').hidden=true;
  const clean=s=>String(s||'').trim().replace(/\s*\n\s*/g,'; ');
  const items=[...picked].map(id=>byId[id].name);
  const details=['Макет sweet-cristal',items.length?'Выбрано: '+items.join(', '):'',form.elements.date.value?`Дата: ${form.elements.date.value}`:'',`Связь: ${form.elements.way.value}`].filter(Boolean).join(', ');
  let ok=false;
  try{
    const res=await fetch(leadUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},signal:AbortSignal.timeout(20000),body:JSON.stringify({site:location.hostname,name:clean(form.elements.name.value),phone:clean(form.elements.phone.value),details,comment:clean(form.elements.comment.value),website:form.elements.website.value})});
    ok=(await res.json()).ok===true;
  }catch(err){}
  btn.disabled=false;btn.textContent='Отправить заявку';
  if(ok){btn.hidden=true;$('#sent').hidden=false}else $('#fallback').hidden=false;
});

renderFlavors();renderRes();renderTabs();renderGrid();renderGal();calc();syncPicked();
