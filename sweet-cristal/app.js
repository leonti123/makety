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
 {id:'bento',cat:'cake',name:'Бенто-торт',price:1200,from:1,tags:['cream','choc'],imgs:['mini-1','mini-2','mini-3','bento','bento2','bento3'],desc:'Десерт для одного, максимум для двоих. Бисквит: ванильный, шоколадный или морковный. Крем на выбор, можно добавить ягодные, фруктовые или ореховые слои.'},
 {id:'smuzi',cat:'cake',name:'Ягодный смузи со смородиной',price:2000,unit:'за 1 кг',tags:['berry'],imgs:['berry-1','berry-2','smuzi','smuzi2'],desc:'Нежные бисквиты, ягодная панна-котта, ягодный мусс и конфи из натуральных ягод. Ягод много не бывает.'},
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
 {id:'swan',cat:'cake',name:'Муссовый торт «Лебедь» или «Букет цветов»',price:1800,from:1,unit:'500 или 700 г',tags:['cream','choc','berry'],imgs:['swan-2','swan-1','swan-3'],desc:'Нежный мусс на основе сливок, шоколада и фруктово-ягодного пюре.',choices:[['Лебедь, 500 г',1800],['Лебедь, 700 г',2500],['Букет цветов, 500 г',1800],['Букет цветов, 700 г',2500]]},
 // рулеты
 {id:'japan',cat:'roll',name:'Японские бисквитные рулеты',ask:1,tags:['cream'],imgs:['japan-1','japan-2','japan-3'],desc:'Воздушный бисквит с нежным кремом и ярким вкусовым акцентом.'},
 {id:'mer-ass',cat:'roll',name:'Меренговый рулет, ассорти',price:2000,unit:'30 см',tags:['berry','cream'],imgs:['roll-6','roll-1','roll-2','roll-4','roll-7','roll-9'],desc:'Воздушная меренга с миндальными лепестками, лёгкий сливочный крем и яркая начинка из ягод, фруктов или шоколада. Попробуешь раз и захочется ещё.'},
 {id:'mer-vishnya',cat:'roll',name:'Рулет «Вишнёвое облако»',price:2000,unit:'30 см',tags:['berry','cream'],imgs:['mer-vishnya'],desc:'Меренговое суфле с миндальными лепестками, лёгкий сливочный крем и вишнёвая начинка.'},
 {id:'mer-kofe',cat:'roll',name:'Рулет «Кофе-бэйлис»',price:2000,unit:'26 см',tags:['coffee','choc'],imgs:['roll-5','roll-3','roll-8'],desc:'Меренговое суфле с тонким кофейным ароматом, лёгкий сливочный крем и нежный ганаш из молочного шоколада.'},
 {id:'mer-fista',cat:'roll',name:'Рулет «Фисташка-малина»',price:2000,unit:'30 см',tags:['berry','nut','cream'],imgs:['mer-fista2','mer-fista'],desc:'Меренга с дроблёными фисташками, крем на маскарпоне, шоколадный ганаш, ореховое пралине и малиновый соус.'},
 {id:'biskvit',cat:'roll',name:'Бисквитный рулет из детства',price:1300,tags:['berry','cream'],imgs:['biskvit'],desc:'Ванильный сливочный крем и яркая начинка. Вкус из тех времён, когда деревья были большими.'},
 {id:'sirny',cat:'savory',name:'Сырный рулет',price:1600,unit:'≈1,2 кг',tags:[],imgs:['sirny'],desc:'Ничего лишнего, только вкус и польза. Целый рулет около 1,2 кг. Идеально на завтрак.'},
 // пирожные
 {id:'mochi',cat:'sweet',name:'Моти',price:150,unit:'за 1 шт.',tags:['cream','choc','berry'],imgs:['mochi-1','mochi-2','mochi-3'],desc:'Японские пирожные с начинкой на основе сливок, шоколада, сливочного сыра, фруктов и ягод.'},
 {id:'shu',cat:'sweet',name:'Шу',price:130,unit:'за 1 шт.',tags:['cream'],imgs:['shu-2','shu-3','shu-1','shu-4'],desc:'Заварные пирожные под хрустящим кракелином с пломбирным кремом.'},
 {id:'rings',cat:'sweet',name:'Заварные кольца',ask:1,tags:['cream'],imgs:['rings-2','rings-1','rings-3'],desc:'Кольца из заварного теста с пломбирным кремом.'},
 {id:'korp',cat:'sweet',name:'Корпусные пирожные',price:350,tags:['berry','citrus','cream'],imgs:['korp','korp2','korp3'],desc:'Хит сезона: нежный сливочный крем и сочная начинка под хрустким шоколадным корпусом в форме любимых фруктов и ягод.'},
 {id:'pavlova',cat:'sweet',name:'Десерт «Павлова»',price:250,tags:['berry','cream'],imgs:['pavlova'],desc:'Воздушное суфле, нежный сливочный крем, яркая начинка и красивая подача.'},
 {id:'makaron',cat:'sweet',name:'Макарон',price:180,unit:'за 1 шт, от 5 шт',tags:['choc','berry','cream'],imgs:['makaron','makaron2','makaron3'],desc:'Лёгкие французские пирожные с миндальными крышечками и нежной начинкой на основе шоколада и сливок. Идеальны в подарок близким и себе.'},
 {id:'tart',cat:'sweet',name:'Тарты',price:300,tags:['berry','cream'],imgs:['tart','tart2'],desc:'Песочная основа на сливочном масле и миндальной муке, ягодная начинка, сливочный крем или панакота и разнообразный декор.'},
 {id:'pirozh',cat:'sweet',name:'Пирожные: Мохито, Киев и ещё три',price:300,tags:['mint','citrus','nut','berry'],imgs:[],list:['Мохито: мятный бисквит, цитрусовый заварной крем, мусс с лаймом и мятой','Киев: ореховый бисквит, сливочный крем, ганаш и хрустящая меренга','Карамельное яблоко: хрустящий слой, сливочный мусс и кислинка зелёного яблока','Малиновый вкус: бисквит, мусс и крем с малиной в разных видах','Манго-апельсин-базилик: манго, красный апельсин, базилик и сливки'],desc:'Пять авторских вкусов в формате пирожного. Цена за одно пирожное.'},
 // выпечка
 {id:'kex-exo',cat:'bake',name:'Кекс «Экзотик»',price:240,tags:['citrus'],imgs:['kex-exo'],desc:'Нежный кекс с кокосом и маракуйей. Лёгкое воздушное угощение для любителей изысканных десертов.'},
 {id:'kex-mak',cat:'bake',name:'Кекс «Лимонный мак»',price:240,tags:['citrus'],imgs:['kex-mak'],desc:'Мак и лимон: сочетание, которое стало трендом у французских кондитеров. Ароматный и лёгкий.'},
 {id:'kex-apel',cat:'bake',name:'Кекс «Апельсиновый»',price:240,tags:['citrus','nut'],imgs:['kex-apel'],desc:'Ароматный кекс с орехами и домашними апельсиновыми цукатами. Украсит чаепитие.'},
 {id:'kex-choc',cat:'bake',name:'Кекс «Шоколадный с трюфелем»',price:240,tags:['choc','nut'],imgs:['kex-choc'],desc:'Основа из тёмного шоколада, внутри трюфель и орехи. Любимец тех, кто ценит настоящие вкусы.'},
 {id:'oreshki',cat:'bake',name:'Домашние орешки со сгущёнкой',price:750,unit:'за 0,5 кг',tags:['nut','choc'],imgs:['oreshki','oreshki2','oreshki3'],desc:'Знакомый с детства вкус: орешки с варёной сгущёнкой. В ассортименте классические, шоколадные и карамельные.'},
 {id:'kurnik',cat:'savory',name:'Курник с грибами',price:2500,unit:'≈1,6 кг',tags:[],imgs:['pie-1','pie-2'],desc:'Курица и грибы в сливочной начинке под нежным слоёным тестом. Цена за целый курник.'},
 {id:'osetin',cat:'savory',name:'Осетинские пироги',price:1000,unit:'за пирог ≈1 кг',tags:[],imgs:['osetin-2','osetin-1'],desc:'Две начинки на выбор.',choices:[['С творогом, сыром и зеленью',1000],['С картофелем и сыром',1000]]},
 {id:'syrniki',cat:'frozen',name:'Сырники',price:480,unit:'за упаковку 8 шт.',tags:[],imgs:['curd-3','curd-4','curd-5','curd-1','curd-2'],desc:'Из натурального творога 9%. Продаются замороженными.',choices:['Ванильные','С курагой','С вяленой вишней','С вяленой клюквой','С домашними цитрусовыми цукатами'].map(name=>[name,480])},
 {id:'manty',cat:'frozen',name:'Манты',price:850,unit:'за 1 кг',tags:[],imgs:['manty-1','manty-2'],desc:'Сочные манты из домашнего фарша с луком и тыквой. Много начинки и бульона.'},
 {id:'varen',cat:'frozen',name:'Домашние вареники',price:450,from:1,unit:'за 1 кг',tags:[],imgs:['varen-3','varen-4','varen-5','varen-1','varen-2'],desc:'Сладкие и сытные начинки. Цены указаны за килограмм.',choices:[['С картофелем',450],['С капустой',450],['С картофелем и грибами',500],['С картофелем и беконом',500],['С сырым картофелем',500],['С вишней',700],['С клубникой',700],['С творогом',700]]},
 {id:'zapek',cat:'frozen',name:'Творожные запеканки',ask:1,tags:[],imgs:[],desc:'Домашняя заготовка для тех, у кого мало времени. Вес и цену уточняйте при заказе.'},
];
const byId=Object.fromEntries(P.map(p=>[p.id,p]));
const img=k=>`img/${k}.webp`;
const ART={
 zapek:['#FFE3CB','<path d="M12 44h76v12a14 14 0 01-14 14H26a14 14 0 01-14-14z" fill="#FF8A2B"/><path d="M18 44c0-14 12-20 32-20s32 6 32 20z" fill="#FFF6DF"/><path d="M34 36l6-5M48 38l6-6M62 37l6-5M4 44h92"/>'],
};
const art=(id,w)=>`<svg viewBox="0 0 100 100" width="${w}" aria-hidden="true" fill="none" stroke="#2D1E44" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="align-self:center">${ART[id][1]}</svg>`;
const priceStr=p=>p.ask?'цена по запросу':(p.from?'от ':'')+fmt(p.price);

/* Объявление. Для текста без кнопки можно оставить category пустым. */
const notice={title:'К чаю',text:'Моти с ягодами за 150 ₽ и шу с пломбирным кремом за 130 ₽',category:'sweet',action:'Смотреть'};
const panel=$('.notice');
if(notice.text){
  $('b',panel).textContent=notice.title;
  $('span',panel).textContent=notice.text;
  const btn=$('button',panel);
  if(notice.category){
    btn.textContent=notice.action;
    btn.hidden=false;
    btn.onclick=()=>{
      $(`[data-cat="${notice.category}"]`).click();
      $('#tabs').scrollIntoView();
    };
  }
  panel.hidden=false;
}
$('#totalProducts').textContent=P.length;
const fillings=['smuzi','mango','tviks','klub','malina','lomtik','plombir','medovik','skazka','molochnaya','grusha','roshe','vishnya','oreh','medovoe','raduga'].map(id=>byId[id]);
const tea=[
  ['makaron','makaron2','Малиновый макарон в разрезе'],
  ['shu','shu-2','Шу с пломбирным кремом'],
  ['mochi','mochi-1','Моти в разрезе'],
  ['korp','korp3','Пирожное в форме клубники в разрезе']
];
let teaIndex=0;
function showTea(step){
  teaIndex=(teaIndex+step+tea.length)%tea.length;
  const [id,key,alt]=tea[teaIndex],p=byId[id];
  const btn=$('#teaOpen');
  btn.dataset.open=id;
  btn.dataset.photo=key;
  $('#teaPhoto').src=img(key);
  $('#teaPhoto').alt=alt;
  $('.caption strong').textContent=p.name;
  $('.caption small').textContent=fmt(p.price)+' за штуку'+(id==='makaron'?' · от 5 шт.':'');
  $('.tea-nav span').textContent=(teaIndex+1)+' / '+tea.length;
}
$$('.tea-nav button').forEach((btn,i)=>btn.onclick=()=>showTea(i?1:-1));
showTea(0);

const groups=[['all','Все'],['berry','Ягоды'],['choc','Шоколад'],['nut','С орехами'],['cream','Сливочные'],['honey','Медовые']];
const fillImage={mango:'mango2',tviks:'tviks2',smuzi:'berry-1'};
const hasFlavor=(f,key)=>key==='all'||f.tags.includes(key);
$('.fill-tools').innerHTML=groups.map(([key,title])=>
  `<button type="button" data-flavor="${key}" aria-pressed="${key==='all'}">${title} <small>${fillings.filter(f=>hasFlavor(f,key)).length}</small></button>`
).join('');
$('#fillList').innerHTML=fillings.map(f=>{
  const key=fillImage[f.id]||f.imgs[0];
  return `<article>
    <button class="fill-open" type="button" data-open="${f.id}" data-photo="${key}">
      <img src="${img(key)}" loading="lazy" alt=""><b>${esc(f.name)}</b>
    </button>
    <p>${esc(f.desc)}</p>
    <div><strong>${priceStr(f)}${f.unit?' '+f.unit:''}</strong><button type="button" class="add" data-add="${f.id}">В заявку</button></div>
  </article>`;
}).join('');
$$('[data-flavor]').forEach(btn=>btn.onclick=()=>{
  $$('[data-flavor]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  $$('#fillList article').forEach((el,i)=>el.hidden=!hasFlavor(fillings[i],btn.dataset.flavor));
  $('#fillList').scrollTop=0;
});
let rollType='all';
function matchesRoll(p){
  return p.cat!=='roll'||rollType==='all'||(rollType==='mer')===p.id.startsWith('mer-');
}
function resetRoll(type='all'){
  rollType=type;
  $$('[data-roll]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.roll===type)));
}
$$('[data-roll]').forEach(btn=>btn.onclick=()=>{
  resetRoll(btn.dataset.roll);
  renderGrid();
});

/* У каждого варианта свой ключ в заявке. */
const variants=new Map();
for(const p of P){
  p.choices?.forEach(([name,price],index)=>{
    const unit=p.id==='swan'?'':' '+p.unit;
    const label=(p.id==='swan'?'Муссовый торт':p.name)+' · '+name+' · '+fmt(price)+unit;
    variants.set(p.id+':'+index,label);
  });
}
const designs=['розовый с пуговицами','белый с зелёными цветами','белый с золотой надписью','с цветами и ресничками','пастельные мазки','розовый и оранжевый'];
let designIndex=null;
const designLabel=i=>'фото '+(i+1)+' ('+designs[i]+')';
const itemName=id=>id==='bento'&&designIndex!==null?'Бенто-торт · '+designLabel(designIndex):variants.get(id)||byId[id].name;
function removeItem(id){
  picked.delete(id);
  if(id==='bento')designIndex=null;
}
function updateDesign(){
  const quick=$('#grid [data-add=bento]');
  if(quick&&designIndex!==null){
    const same=designIndex===bentoIndex;
    quick.textContent=same?'✓':'…';
    quick.setAttribute('aria-label',same?'Убрать бенто из заявки':'Сменить оформление бенто');
  }
  const box=$('.example');
  if(!box)return;
  const used=designIndex!==null;
  $('span',box).textContent=used?'В заявке '+designLabel(designIndex):'В заявку попадёт фото '+(bentoIndex+1)+' как пример оформления.';
  const change=$('button',box);
  change.hidden=!used||designIndex===bentoIndex;
  change.onclick=()=>{designIndex=bentoIndex;syncPicked()};
}

const picked=new Set();
function syncPicked(){
  const next=$('#dlOrder');
  if(next)next.textContent=picked.has($('.dl-act button').dataset.add)?'К заявке':'Заказать';
  const n=picked.size;
  $('#cart').hidden=!n;
  $('#cartN').textContent=n;
  $('#picked').innerHTML=n?`<ul>${[...picked].map(id=>`<li>${id==='bento'?`<img src="${img(byId.bento.imgs[designIndex])}" alt="">`:''}${esc(itemName(id))}<button type="button" data-rm="${id}" aria-label="Убрать ${esc(itemName(id))}">×</button></li>`).join('')}</ul>`:'<p class="none">Пока ничего не выбрано. Добавьте что-нибудь из каталога или подбора по вкусу.</p>';
  $$('[data-add]').forEach(b=>{
    const id=b.dataset.add;
    const options=byId[id]?.choices;
    const on=options?[...picked].some(k=>k.startsWith(id+':')):picked.has(id);
    b.classList.toggle('on',on);
    if(b.classList.contains('qa')){
      b.textContent=on?'✓':'+';
      b.setAttribute('aria-label',(options?'Выбрать вариант: ':on?'Убрать из заявки: ':'Добавить в заявку: ')+itemName(id));
    }else b.textContent=options?(on?'Выбрано ✓':'Выбрать'):on?'В заявке ✓':'В заявку';
    if(!options)b.setAttribute('aria-pressed',String(on));
  });
  updateDesign();
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]');
  if(a){
    const id=a.dataset.add;
    if(byId[id]?.choices){openDlg(id);return}
    if(id==='bento'&&picked.has(id)&&designIndex!==bentoIndex&&a.classList.contains('qa')){
      openDlg(id);return;
    }
    if(picked.has(id))removeItem(id);
    else {
      picked.add(id);
      if(id==='bento')designIndex=bentoIndex;
    }
    syncPicked();return;
  }
  const r=e.target.closest('[data-rm]');if(r){removeItem(r.dataset.rm);syncPicked();return}
  const o=e.target.closest('[data-open]');if(o){openDlg(o.dataset.open,o.dataset.photo);return}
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
let bentoIndex=0;
function carouselButtons(n,index){
  return `<div class="slides"><button type="button" data-step="-1" aria-label="Предыдущее фото">‹</button><span aria-live="polite">${index+1} / ${n}</span><button type="button" data-step="1" aria-label="Следующее фото">›</button></div>`;
}
function slide(el,step){
  const root=el.closest('[data-slider]');
  const id=root.dataset.slider,p=byId[id],n=p.imgs.length;
  const index=(Number(root.dataset.index)+step+n)%n;
  root.dataset.index=index;
  $('img',root).src=img(p.imgs[index]);
  $('.slides span',root).textContent=(index+1)+' / '+n;
  if(root.classList.contains('dl-ph')){
    $$('[data-th]',root).forEach((b,i)=>b.setAttribute('aria-current',i===index));
  }
  if(id==='swan'){
    const select=$('#variant');
    const style=index===2?2:0;
    if(select&&Number(select.value)-Number(select.value)%2!==style){
      select.value=style+Number(select.value)%2;
      select.dispatchEvent(new Event('change'));
    }
  }
  if(id==='bento'){
    bentoIndex=index;
    updateDesign();
    const card=$('.card[data-slider]');
    if(card&&card!==root)slide(card,index-Number(card.dataset.index));
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-step]');
  if(b)slide(b,Number(b.dataset.step));
});
let start;
document.addEventListener('touchstart',e=>{
  const target=e.target.closest('[data-slider] .ph,.dl-main');
  start=target?.closest('[data-slider]')&&{target,x:e.touches[0].clientX,y:e.touches[0].clientY};
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)slide(start.target,dx<0?1:-1);
  start=null;
},{passive:true});

let cat='cake',lim=10;
function renderTabs(){
  $('#tabs').innerHTML=CATS.map(c=>`<button class="tab" role="tab" aria-selected="${c.id===cat}" data-cat="${c.id}">${c.name}<small>${P.filter(p=>p.cat===c.id).length}</small></button>`).join('');
}
function renderGrid(){
  $('#fillings').hidden=cat!=='cake';
  $('#rollCover').hidden=cat!=='roll';
  const list=P.filter(p=>p.cat===cat&&matchesRoll(p)),shown=list.slice(0,lim);
  $('#grid').innerHTML=shown.map(p=>p.imgs[0]?
   `<div class="card"><button type="button" class="card-open" data-open="${p.id}" style="all:unset;display:block;cursor:pointer;width:100%"><div class="ph"><img src="${img(p.imgs[0])}" alt="${esc(p.name)}" loading="lazy"><span class="tag">${priceStr(p)}</span></div><h3>${esc(p.name)}</h3>${p.unit?`<p>${esc(p.unit)}</p>`:''}</button><button type="button" class="qa" data-add="${p.id}" aria-label="Добавить в заявку: ${esc(p.name)}">+</button></div>`:
   `<div class="card txt"><button type="button" data-open="${p.id}" style="all:unset;display:block;cursor:pointer;width:100%"><div class="ph"${ART[p.id]?` style="background:${ART[p.id][0]}"`:''}>${p.list?`<b>Пять вкусов на выбор</b>${p.list.map(l=>`<span>${esc(l.split(':')[0])}</span>`).join('')}`:art(p.id,104)}<span class="tag" style="position:static;transform:none;white-space:nowrap;align-self:${p.list?'flex-start':'center'};margin-top:6px;background:#fff">${priceStr(p)}</span></div><h3>${esc(p.name)}</h3></button><button type="button" class="qa" data-add="${p.id}" aria-label="Добавить в заявку: ${esc(p.name)}">+</button></div>`).join('');
  const first=$('[data-open="bento"]',$('#grid'));
  if(first){
    const card=first.closest('.card');
    card.dataset.slider='bento';
    card.dataset.index=bentoIndex;
    $('img',card).src=img(byId.bento.imgs[bentoIndex]);
    card.insertAdjacentHTML('beforeend',carouselButtons(byId.bento.imgs.length,bentoIndex));
  }
  $('#catMore').innerHTML=list.length>lim?`<button type="button" class="btn sm ghost" id="catAll">Показать ещё ${list.length-lim}</button>`:'';
  syncPicked();
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-cat]');if(t){cat=t.dataset.cat;lim=10;resetRoll();renderTabs();renderGrid();return}
  if(e.target.id==='catAll'){lim=99;renderGrid()}
});

/* разрезы */
const sliceIds=['swan','raduga','mango','plombir','klub','malina','medovik','tviks'];
const SLICES=[
 ['swan-1','Лебедь','Муссовый торт с фруктово-ягодным пюре','#DCD0F8'],
 ['raduga','Радужный пони','Разноцветные бисквиты и пломбирный крем','#F7A1BF'],
 ['mango2','Манго-малина','Шпинатный бисквит и манговый чизкейк','#C8E73B'],
 ['plombir','Ягодный пломбир','Миндальный бисквит, пломбирный мусс, клубника','#FFB366'],
 ['klub','Клубничный смузи','Нотки лайма, конфи и мусс из клубники','#F7A1BF'],
 ['malina','Малиновое облако','Банановый крем и малиновый мусс','#C8E73B'],
 ['medovik','Медовик «Пьяная вишня»','Шоколадные коржи и вишня в бренди','#A58BE8'],
 ['tviks2','Торт «Твикс»','Песочные коржи, карамель, шоколадный крем','#FFB366']
];
$('#row').innerHTML=SLICES.map((s,i)=>`<figure class="slice" style="--c:${s[3]};margin:0"><button type="button" class="ph" data-open="${sliceIds[i]}" data-photo="${s[0]}"><img src="${img(s[0])}" alt="${esc(s[1])} в разрезе" loading="lazy"><span aria-hidden="true">↗</span></button><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p></figure>`).join('');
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
  if(/Гостей: \d+, ориентир по торту: [\d,]+ кг\./.test(c.value))c.value=c.value.replace(/Гостей: \d+, ориентир по торту: [\d,]+ кг\./,t);else c.value=(c.value?c.value+'\n':'')+t;
  $('#calcAdd').textContent='Добавлено в заявку ✓';setTimeout(()=>{$('#calcAdd').textContent='Добавить расчёт в заявку'},2200);
};

/* галерея */
const GAL=[['cifra','Торт-цифра с печеньем и попкорном'],['lambet','Торт в стиле Ламбет'],['bento','Бенто-торт с цветами из крема'],['smuzi2','Торт на полгодика'],['tviks','Торт «Твикс»'],['makaron','Макарон в коробке'],['tart','Тарт с меренгой'],['roll-6','Рулет с ягодами'],['roll-5','Меренговый рулет'],['korp2','Корпусное пирожное'],['medovoe','Медовое чудо'],['bento2','Бенто-торт'],
 ['bento3','Бенто-торты в коробочках'],['makaron2','Макарон малиновый'],['makaron3','Макарон шоколадный'],['tart2','Тарт в разрезе'],['roll-cover','Рулет с клубникой'],['roll-8','Рулет в разрезе'],['mer-fista2','Рулет «Фисташка-малина» целиком'],['oreshki2','Шоколадные орешки'],['oreshki3','Орешки со сгущёнкой'],['pie-2','Курник с грибами'],['korp3','Пирожное-клубничка'],['skazka','Торт «Сказка»']];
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
function openDlg(id,photo){
  const p=byId[id];
  const index=id==='bento'?bentoIndex:Math.max(0,p.imgs.indexOf(photo));
  const n=p.imgs.length;
  const ph=n?`<div class="dl-ph" ${n>1?`data-slider="${id}" data-index="${index}"`:''}>
      <div class="dl-main"><img id="dlImg" src="${img(p.imgs[index])}" alt="${esc(p.name)}">
      ${n>1?carouselButtons(n,index):''}</div>
      ${n>1?`<div class="dl-th">${p.imgs.map((k,i)=>`<button type="button" data-th="${i}" aria-label="Фото ${i+1}" aria-current="${i===index}"><img src="${img(k)}" alt=""></button>`).join('')}</div>`:''}</div>`:
    '<div class="dl-ph" style="background:'+(ART[p.id]?ART[p.id][0]:'var(--lime)')+';padding:28px;justify-content:center;gap:12px">'+(p.list?'<b>Пять вкусов</b>':art(p.id,170))+(p.list||[]).map(l=>`<span>${esc(l.split(':')[0])}</span>`).join('')+'</div>';
  const choices=p.choices?`<label class="choice">${id==='swan'?'Оформление и вес':id==='syrniki'?'Вкус':'Начинка'}
    <select id="variant">${p.choices.map(([name,price],i)=>`<option value="${i}">${esc(name)} · ${fmt(price)}</option>`).join('')}</select></label>`:'';
  $('#dlBody').innerHTML=`${ph}<div class="dl-body"><h3>${esc(p.name)}</h3>
    <div class="dl-pr" aria-live="polite">${priceStr(p)}${p.unit?`<small>${esc(p.unit)}</small>`:''}</div>
    <p>${esc(p.desc)}</p>${choices}
    ${p.list?`<ul style="padding-left:18px;display:grid;gap:6px;font-size:15.5px">${p.list.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`:''}
    ${p.tags.length?`<div class="dl-tags">${p.tags.map(t=>`<span style="--c:${FL[t].c}"><i></i>${FL[t].name}</span>`).join('')}</div>`:''}
    ${id==='bento'?'<div class="example"><span></span><button type="button" hidden>Выбрать это фото</button></div>':''}
    <div class="dl-act"><button type="button" class="btn sm lime" data-add="${id}">В заявку</button><a class="btn sm ghost" href="#order" id="dlOrder">К заявке</a></div></div>`;
  if(p.choices){
    const select=$('#variant');
    const chosen=!photo&&[...picked].reverse().find(key=>key.startsWith(id+':'));
    if(chosen)select.value=chosen.split(':')[1];
    const change=()=>{
      const i=+select.value;
      $('.dl-act button').dataset.add=id+':'+i;
      $('.dl-pr').innerHTML=fmt(p.choices[i][1])+'<small>'+esc(id==='swan'?p.choices[i][0].split(', ')[1]:p.unit)+'</small>';
      if(id==='swan'){
        const current=Number($('.dl-ph').dataset.index);
        if((i<2)!==(current<2))slide($('.dl-ph'),(i<2?0:2)-current);
      }
      syncPicked();
    };
    select.onchange=change;
    change();
  }else syncPicked();
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=0;
}
dlg.addEventListener('keydown',e=>{
  if(e.target.matches('select')||!$('[data-slider]',dlg))return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();slide($('.dl-ph'),e.key==='ArrowLeft'?-1:1);
  }
});
dlg.addEventListener('click',e=>{
  if(e.target===dlg)dlg.close();
  const th=e.target.closest('[data-th]');
  if(th)slide(th,Number(th.dataset.th)-Number($('.dl-ph').dataset.index));
  if(e.target.closest('#dlOrder')){
    const add=$('.dl-act button');
    if(!picked.has(add.dataset.add))add.click();
    dlg.close();
  }
});
$('#dlx').onclick=()=>dlg.close();
/* шапка */
const burger=$('#burger'),nav=$('#nav');
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}));

/* форма */
const form=$('#leadForm');
const cartObserver=new IntersectionObserver(([entry])=>{
  $('#cart').classList.toggle('at-order',entry.isIntersecting);
});
cartObserver.observe($('#order'));
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const {name,phone}=form.elements;
  name.setCustomValidity(name.value.trim()?'':'Укажите имя');
  phone.setCustomValidity(/^[+0-9() .-]+$/.test(phone.value)&&/^\d{10,15}$/.test(phone.value.replace(/\D/g,''))?'':'Укажите номер с кодом города или оператора');
  if($('#submitBtn').disabled||!$('#sent').hidden||!form.reportValidity())return;
  const btn=$('#submitBtn');btn.disabled=true;btn.textContent='Отправляем...';$('#fallback').hidden=true;
  const clean=s=>String(s||'').trim().replace(/\s*\n\s*/g,'; ');
  const items=[...picked].map(itemName);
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
