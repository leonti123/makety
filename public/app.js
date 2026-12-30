'use strict';
const $=id=>document.getElementById(id), form=document.querySelector('form'), field=form.elements;
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const photo=id=>'img/'+id+'.webp';
const types=['Все работы','Свадебные','Детские','Бенто','3D-торты','Десерты'];
const drawings=[
'M4 28h32M6 28c0-19 28-19 28 0M3 32h34M20 14v-4m-3 0q3-7 6 0z',
'M5 33h30M8 33V22h24v11M12 22V12h16v10M8 25q4 8 8 0 4 8 8 0 4 8 8 0M20 12C9 4 19 2 20 7c2-6 10-2 0 5Z',
'M10 15C0 7 12 1 15 11m10 0c4-10 15-3 6 5M8 22a12 12 0 1 1 24 0q0 11-12 11T8 22M15 25a5 4 0 1 1 10 0 5 4 0 1 1-10 0M15 18v1m10-1v1m-6 4h2l-1 2z',
'M5 17c0-9 30-9 30 0s-30 9-30 0v10c0 9 30 9 30 0V17M20 20c-11-6-2-8 0-5 3-3 10 0 0 5Z',
'M20 3 35 12V28L20 37 5 28V12ZM5 12l15 9 15-9M20 21v16M12 8l15 9v9',
'M11 23h18l-3 11H14zM10 23c-6-1-3-7 1-7-2-6 6-5 8-12 7 1 10 8 9 10 6 1 8 7 2 9M11 16q9 2 17-2M16 23l1 11m7-11-1 11'
];
const estimate='По индивидуальному расчёту',ask='Стоимость по запросу';
const cakes=[
['initials',1,'Золотые инициалы','Три яруса с полупрозрачными парусами. Напишите в пожеланиях, какие буквы поставить на торте. Классический вариант на 1–3 яруса стоит 2 300 ₽/кг, буквы и паруса считаются отдельно.', 'Основа 2 300 ₽/кг + декор'],
['bear',2,'Мишка на воздушном шаре','Фигурка из пластичного шоколада. Укажите возраст ребёнка и любимые цвета, чтобы подобрать детали.',estimate],
['bento',3,'Бенто с надписью','450–480 г в коробочке с лентой. Рисунок, ягоды и фигурки оплачиваются отдельно. Текст можно оставить в пожеланиях.','1 400 ₽'],
['hoop',4,'Баскетбольный мяч','Съедобный мяч на кончиках пальцев. В расчёт входят вес, сложность конструкции и упаковка.',estimate],
['float',1,'Парящий ярус','Между ярусами остаётся просвет, а по краю поднимается белая ветвь. Конструкцию спроектирую под вашу свадьбу.',estimate],
['lady',2,'На пятилетие','Торт с фигуркой и цифрой. Можно подобрать другую героиню, возраст и цвета.',estimate],
['fire',3,'Бенто с огнём','Под верхним слоем можно спрятать послание. Фото, рисунок или индивидуальную надпись обсудим отдельно.','1 500 ₽'],
['cups',5,'Капкейки','Порционные пирожные с кремовыми шапочками и бабочками. Укажите нужное количество.',ask],
['pearl',1,'Жемчужные нити','Авторский свадебный торт. Согласуем эскиз, фактуру и цвет с учётом оформления зала.','2 400–2 700 ₽/кг'],
['mermaid',2,'Русалочка','Шоколадная фигурка на торт. Цена зависит от размера и сложности лепки. Закажите минимум за три дня.',estimate],
['bird',4,'Птицы над клеткой','Объёмная композиция с парящими птицами и золотыми деталями.',estimate],
['ginger',5,'Расписные пряники','Мёд с домашней пасеки, сливочное масло и имбирь. Срок изготовления три дня. Цена зависит от размера и рисунка.',estimate],
['blue',1,'Синие лепестки','Глубокий синий оттенок у основания переходит в голубой к верхнему ярусу. Оттенки подберём под зал.',estimate],
['ballerina',2,'Маленькая балерина','Фигурка ручной лепки из пластичного шоколада. Уточните высоту и цвет платья.',estimate],
['car',4,'Внедорожник','Объёмный торт в форме автомобиля с горящими фарами. Укажите модель и цвет.',estimate],
['choc',5,'Шоколадное кашпо','Съедобное кашпо из тёмного шоколада и цветок ручной лепки. В коробочке с лентой.','1 600 ₽'],
['wings',1,'Белая птица','Многоярусный торт с подсветкой и белыми перьями. Высоту и подачу обсудим заранее.',estimate],
['ball',2,'Торт-бомба','Шоколадная сфера около 2 кг, диаметр 18 см. Внутри можно спрятать небольшой сюрприз. Молоточек и упаковка входят в цену.','6 500 ₽'],
['bag',4,'Сумочка с розами','Объёмный торт в форме сумочки с жемчужной ручкой и кремовыми розами.',estimate],
['sticks',5,'Пирожное эскимо','Пирожное Картошка на палочке. Укажите количество порций и цвета оформления.',ask],
['heart',1,'Два сердца','Белый торт с золотыми деталями и сердцами для небольшого праздника.',estimate],
['dumpling',5,'Шоколадные пельмешки','Внутри оболочки из белого шоколада прячутся шоколадный бисквит и вишня на коньяке.','10 шт. 1 000 ₽ · 15 шт. 1 500 ₽'],
['bar',5,'Подарочный шоколад','Плитка с ягодами, орехами и надписью. Текст и количество укажите в пожеланиях.',ask],
['lessons',5,'Мастер-класс','Роспись пряников для детей и взрослых или индивидуальный урок по оформлению бенто. Напишите, сколько будет участников.',ask]
];
const flavors=[
[2,'Клубничное облако','Ягодные','Ванильный бисквит с клубничным соком, клубничный мусс и маскарпоне.'],
[0,'Малина и фисташка','Ореховые','Фисташковый бисквит, малиновое конфи и крем с фисташковой пастой.'],
[30,'Молочная девочка','Сливочные','Тонкие коржи на сгущёнке и заварной пломбир. От 2 кг.'],
[1,'Малина в шоколаде','Шоколадные','Красный бархат, мусс из шоколада, малина и маскарпоне.'],
[6,'Тирамису','Сливочные','Ванильный бисквит, кофейная пропитка, мусс и крем с маскарпоне.'],
[7,'Шоколад и мята','Шоколадные','Мятный бисквит, белый шоколад с мятой и тёмный ганаш.'],
[8,'Банан в творожных сливках','Шоколадные','Шоколадный бисквит, сливочно-творожный крем и кусочки банана.'],
[9,'Малина и облепиха','Ягодные','Ванильный бисквит, малиновое кули и облепиховый крем.'],
[11,'Медовый Пух','Сливочные','Заварные медовые коржи с классическим заварным кремом. От 2 кг. Оформление отдельно.'],
[13,'Ферреро Роше','Ореховые','Шоколадный бисквит с какао, ореховая паста и жареный фундук.'],
[14,'Малина и шампанское','Ягодные','Ванильный бисквит, желе из шампанского, малина и сливочный крем.'],
[16,'Фисташка и мак','Ореховые','Фисташковый бисквит с молочной пропиткой, мак и мусс на белом шоколаде.'],
[17,'Вишня в шоколадном муссе','Шоколадные','Воздушный шоколадный бисквит, шоколадный мусс и вишня.'],
[18,'Рафаэлло','Ореховые','Миндально-кокосовый бисквит, вафельная крошка и кокосовый крем.'],
[19,'Манго и маракуйя','Фруктовые','Ванильный бисквит, фруктовое кремё, сливочный мусс и пропитка из маракуйи.'],
[20,'Маковый','Ягодные','Маковый бисквит, хрустящее безе и микс ягод с лёгкой кислинкой.'],
[21,'Малина и йогурт','Ягодные','Малиновая прослойка, йогурт, ванильный бисквит и крем-чиз. Вместо малины можно выбрать персик.'],
[22,'Черника и ваниль','Ягодные','Ванильный бисквит, черничное кремё, конфи и сливочно-творожный крем.'],
[23,'Смородиновый взрыв','Ягодные','Шоколадный бисквит со смородиновым кремом и ягодным ганашем.'],
[24,'Клубника и лайм','Ягодные','Ванильный бисквит, лаймовый мусс и клубничное кули.'],
[25,'Шоколад и банан','Шоколадные','Шоколадные коржи, два крема и хрустящий вафельный слой.'],
[26,'Апельсиновый пломбир','Фруктовые','Шоколадные коржи, апельсиновый мусс и ванильный мусс на белом шоколаде.'],
[27,'Сникерс','Ореховые','Шоколадные коржи, арахисовый крем, нуга, солёная карамель и дроблёный арахис.'],
[28,'Вишня в тёмном шоколаде','Шоколадные','Шоколадные коржи с вишнёвым соком, крем-чиз и ягоды вишни.'],
[29,'Молочный ломтик','Сливочные','Медово-шоколадные заварные коржи и ванильный мусс со сгущёнкой.']
];
const rates=["2 100 ₽", "2 100 ₽", "2 000 ₽", "2 900 ₽", "2 400 ₽", "400 ₽", "2 000 ₽", "2 000 ₽", "1 950 ₽", "2 000 ₽", "1 500 ₽", "1 950 ₽", "2 500 ₽", "2 100 ₽", "2 000 ₽", "2 300 ₽", "1 950 ₽", "2 000 ₽", "2 000 ₽", "2 000 ₽", "2 000 ₽", "2 000 ₽", "1 950 ₽", "1 950 ₽", "1 950 ₽", "2 000 ₽", "2 100 ₽", "2 100 ₽", "1 950 ₽", "1 950 ₽", "1 950 ₽", "1 000 ₽", "6 500 ₽", "1 000 ₽", "1 600 ₽", "1 400 ₽"];
const tastes=['Все вкусы',...new Set(flavors.map(f=>f[2]))];
const fills=flavors.map(([id,n,t,d])=>['f'+id,t,n,d,rates[id]+(id===30?'/кг':'')]);
const switchMenu=on=>{$('menu').setAttribute('aria-expanded',on);$('nav').classList.toggle('open',on)};
$('menu').onclick=()=>switchMenu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))switchMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')switchMenu(false)});
let slide=0;
const slides=[0,2,4,20];
function move(step){
 slide=(slide+step+slides.length)%slides.length;
 let [id,,title]=cakes[slides[slide]];
 $('feature').src=photo(id);$('feature').alt=title;$('caption').textContent=title;
}
$('next').onclick=()=>move(1);$('prev').onclick=()=>move(-1);
$('caption').onclick=$('heroCake').onclick=()=>show(cakes[slides[slide]]);
const guides=[
 'Выберите работу за основу. Цвета, надпись и детали декора подберём под ваш праздник.',
 'Классические торты от одного до трёх ярусов, авторские эскизы и конструкции с парящим ярусом.',
 'Выберите сюжет для торта или отдельную фигурку из пластичного шоколада. Укажите возраст и любимые цвета ребёнка.',
 'Напишите несколько слов на торте или спрячьте послание под огненным слоем.',
 'От мяча на кончиках пальцев до автомобиля с фарами. Стоимость каждой конструкции считаю отдельно.',
 'Для подарка, праздничного стола или мастер-класса. В пожеланиях укажите количество порций или участников.'
];
const notes={
 f2:'Клубничный мусс, ваниль и маскарпоне', f0:'Фисташковый бисквит и малиновое конфи',
 f30:'Коржи на сгущёнке и крем-пломбир',f1:'Красный бархат, мусс и ягоды',f6:'Кофе, ваниль и маскарпоне',
 f7:'Мятный бисквит и тёмный ганаш',f8:'Творожный крем и кусочки банана',f9:'Малиновое кули и облепиховый крем',
 f11:'Медовые коржи и заварной крем',f13:'Какао, ореховая паста и фундук',f14:'Желе из шампанского и ягоды',
 f16:'Маковая прослойка и белый шоколад',f17:'Шоколадный бисквит, мусс и вишня',f18:'Миндаль, кокос и хрустящие вафли',
 f19:'Тропический мусс и ваниль',f20:'Безе, мак и ягодный микс',f21:'Йогурт, крем-чиз и малиновый слой',
 f22:'Черничное конфи и крем-чиз',f23:'Смородиновый крем и ягодный ганаш',f24:'Лаймовый мусс и клубничное кули',
 f25:'Банановый крем и вафельный хруст',f26:'Апельсин, ваниль и белый шоколад',f27:'Арахис, нуга и солёная карамель',
 f28:'Вишня, шоколадные коржи и крем-чиз',f29:'Медово-шоколадные коржи и мусс'
};
const swatches={
 f8:[39,49,4.6],f9:[47,53,2.5],f16:[44,65,1.9],f17:[42,44,2.4],
 f21:[52,39,3.1],f22:[62,37,4.0],f23:[63,57,2.3],f24:[44,34,3.5],f28:[55,48,1.8]
};
function swatch(id){
 const [x,y,z]=swatches[id]||[50,50,1.03];
 return '<i class="swatch"><img alt="" src="'+photo(id)+'" style="--x:'+x+'%;--y:'+y+'%;--zoom:'+z+'"></i>'
}
function listing(data,filters,bar,grid,more,isCake){
 let idx=0,limit=8;
 function draw(){
  const rows=data.filter(a=>!idx||a[1]===(isCake?idx:filters[idx]));
  if(isCake){
   $('collection').textContent=idx?filters[idx]:'Торты и десерты';
   $('guide').textContent=guides[idx];
  }
  $(bar).innerHTML=filters.map((n,i)=>'<button aria-pressed="'+(i===idx)+'">'+(isCake?'<svg viewBox="0 0 40 40"><path d="'+drawings[i]+'"/></svg>':'')+n+'</button>').join('');
  [...$(bar).children].forEach((el,i)=>el.onclick=()=>{
   idx=i;limit=8;draw();$(bar).children[i].focus({preventScroll:true});$(bar).scrollIntoView({block:'start'})
  });
  $(grid).innerHTML=rows.slice(0,limit).map(([id,k,n,d,p])=>{
   const media=isCake?'<i class="work"><img src="'+photo(id)+'" alt=""></i>':swatch(id);
   const detail=isCake?p:notes[id];
   return '<button class="card">'+media+'<span>'+n+'</span><small>'+detail+'</small>'+(isCake?icon('arr'):'<b>'+p+'</b>')+'</button>'
  }).join('');
  [...$(grid).children].forEach((el,i)=>el.onclick=()=>show(rows[i],!isCake,rows));
  $(more).hidden=rows.length<=8;
  $(more).textContent=limit>=rows.length?'Свернуть':(isCake?'Все работы':'Все начинки')+' ('+rows.length+')';
 }
 $(more).onclick=()=>{let less=limit>8;limit=less?8:data.length;draw();if(less)$(bar).scrollIntoView();else $(grid).children[8]?.focus({preventScroll:true})};
 draw()
}
listing(cakes,types,'types','items','more',true);
listing(fills,tastes,'taste','slices','expand',false);
const dlg=document.querySelector('dialog'),product=$('product'),fill=$('fill');
function show(row,inside=false,rows=inside?fills:cakes){
 const [id,,title,desc,price]=row;
 const pos=rows.indexOf(row);
 $('where').textContent=(pos+1)+' из '+rows.length;
 const step=inc=>show(rows[(pos+inc+rows.length)%rows.length],inside,rows);
 $('backWork').onclick=()=>step(-1);
 $('forwardWork').onclick=()=>step(1);
 dlg.onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};
 $('large').src=photo(id);$('large').alt=title;$('modalName').textContent=title;
 $('desc').textContent=desc;$('price').textContent=price+(inside&&id!=='f30'?' по прайсу ВК. Итог зависит от веса и декора.':'');
 $('try').hidden=!['heart','initials'].includes(id);
 $('try').onclick=()=>{dlg.close();$('monogram').scrollIntoView({block:'center'});$('one').focus({preventScroll:true})};
 $('pick').textContent=inside&&!options().includes(title)?'Сменить заказ на торт':inside?'Выбрать начинку':'Выбрать этот вариант';
 $('pick').onclick=()=>{
  if(form.hidden)restart();
  if(inside){
   if(!options().includes(title)){product.value='';sync()}
   fill.value=title;
  }else{product.value=id;sync()}
  summary();dlg.close();$('order').scrollIntoView();
 };
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0
}
$('close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
let monogram='',metal=0;
const initials=[$('one'),$('two')];
const metalButtons=[...$('metals').children];
function preview(){
 const a=initials[0].value||'А',b=initials[1].value||'М';
 $('letters').classList.toggle('graphite',metal===1);
 const glyph=(letter,tag)=>{let el=document.createElement(tag);el.textContent=letter;return el};
 $('letters').replaceChildren(glyph(a,'span'),glyph('&','b'),glyph(b,'span'));
 metalButtons.forEach((el,i)=>el.setAttribute('aria-pressed',i===metal))
}
initials.forEach((el,i)=>{
 el.oninput=()=>{
  const text=el.value.toUpperCase().replace(/[^А-ЯЁA-Z]/g,'').slice(0,1);
  $('letterError').textContent=el.value&&!text?'Используйте буквы кириллицы или латиницы.':'';
  el.value=text;preview();
 };
 el.onfocus=()=>el.select()
});
metalButtons.forEach((b,i)=>b.onclick=()=>{metal=i;preview()});
preview();
$('useLetters').onclick=()=>{
 const blank=initials.find(el=>!el.value);
 if(blank){$('letterError').textContent='Введите обе буквы для своего торта.';blank.focus();return}
 if(form.hidden)restart();
 monogram=initials.map(el=>el.value).join(' и ')+', '+metalButtons[metal].textContent.toLowerCase();
 product.value='heart';sync();$('order').scrollIntoView()
};
$('removeLetters').onclick=()=>{monogram='';summary();product.focus({preventScroll:true})};
const feedback=[
 ['Виктория','11 декабря','Заказала тортик клубничное облако, ну какой он вкусный и нежный, все гости остались в восторге, именинница осталась довольна, это самое главное.',2],
 ['Маргарита','2 ноября','Заказывали торт на 1 год дочке, выбрали начинку манго-маракуя, с дизайном договорились и наши ожидания и реальность полностью совпали. Торт всем гостям понравился, очень вкусный. Всем рекомендую.',19],
 ['Алёна','31 января','Очень приятный кондитер, всё рассказала и проконсультировала. Сама доставила заказ. Торт внешне очень красивый, заказывала в подарок, очень понравился. В восторге, будем заказывать еще обязательно!'],
 ['Валерия','1 ноября','Спасибо огромное. Все сделали в кратчайший срок. Очень вкусный и самое главное красивый тортик.'],
 ['Арина','17 декабря 2025','Очень вкусный торт, начинка просто потрясающая, мужу очень понравилось, а дизайн торта еще красивее выглядит, чем на фото, будем еще заказывать еще!'],
 ['Евгения','10 июня 2025','Ваш торт — это не просто десерт, это настоящий шедевр! Спасибо за вашу фантазию и креативность, это было потрясающе.'],
 ['Наталья','22 ноября','Торт оооочень вкусный, спасибо!!!']
];
let reviewIndex=0;
function reviews(delta=0){
 const count=feedback.length;
 reviewIndex=(reviewIndex+delta+count)%count;
 $('counter').textContent=(reviewIndex+1)+' / '+count;
 $('quotes').replaceChildren();
 for(let offset=0;offset<2;offset++){
  const [name,date,quote,id]=feedback[(reviewIndex+offset)%count];
  const el=document.createElement('blockquote');
  el.innerHTML='<cite>'+name+'</cite><small>'+date+'</small><p>'+quote+'</p>';
  if(id!==undefined){
   let flavor=fills.find(f=>f[0]==='f'+id);
   let action=document.createElement('button');
   action.innerHTML=swatch(flavor[0])+'<span>Начинка «'+flavor[2]+'»</span>'+icon('arr');
   action.onclick=()=>show(flavor,true);
   el.append(action)
  }
  $('quotes').append(el)
 }
}
$('older').onclick=()=>reviews(-1);$('newer').onclick=()=>reviews(1);reviews();
product.add(new Option('Свой вариант',''));
for(const [id,,name] of cakes)product.add(new Option(name,id));
const selected=()=>cakes.find(a=>a[0]===product.value);
function options(){
 const id=product.value;
 if(id==='bento')return ['Ваниль и ягода','Карамель'];
 if(id==='choc')return ['Шоколад и вишня','Ваниль и клубника'];
 if(['ballerina','mermaid','fire'].includes(id)||selected()?.[1]===5)return [];
 return fills.map(a=>a[2])
}
function sync(){
 const old=fill.value,list=options();
 fill.replaceChildren(new Option('Обсудить с кондитером',''));
 list.forEach(n=>fill.add(new Option(n,n)));
 if(list.includes(old))fill.value=old;
 $('fillLabel').hidden=!list.length;summary()
}
function summary(){
 if(product.value!=='heart')monogram='';
 $('monoNote').hidden=!monogram;
 $('monoNote').querySelector('span').textContent='Инициалы '+monogram;
 const cake=selected(),fl=fills.find(a=>a[2]===fill.value);
 $('summary').hidden=!cake&&!fl;
 $('summary').innerHTML=[cake,fl].filter(Boolean).map(a=>'<img alt="" src="'+photo(a[0])+'">').join('')+'<span>'+[cake?.[2],fill.value].filter(Boolean).join(' · ')+'</span>'
}
product.onchange=sync;fill.onchange=summary;sync();
const fmt=(d,o)=>d.toLocaleDateString('ru-RU',o);
function today(){
 const s=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Yekaterinburg'}).format(new Date());
 return new Date(s+'T12:00:00')
}
function startMonth(){const d=today();if(d.getDate()>25)d.setDate(d.getDate()+7);d.setDate(1);return d}
let when=null,alternative=null,editingSecond=false,view=startMonth();
function editDate(second){
 editingSecond=second;
 const target=second?alternative:when;
 if(target){view=new Date(target);view.setDate(1)}
 calendar()
}
$('primary').onclick=()=>editDate(false);
$('backup').onclick=()=>editDate(true);
$('removeBackup').onclick=()=>{alternative=null;editDate(false)};
function calendar(){
 let now=today(),y=view.getFullYear(),m=view.getMonth();
 $('before').disabled=y===now.getFullYear()&&m===now.getMonth();
 $('month').textContent=fmt(view,{month:'long'})+' '+y;
 $('days').innerHTML=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>'<span>'+d+'</span>').join('');
 for(let i=1;i<=new Date(y,m+1,0).getDate();i++){
  let b=document.createElement('button'),d=new Date(y,m,i,12);
  const primary=+d===+when,other=+d===+alternative;
  b.type='button';b.textContent=i;b.disabled=d<now;
  b.classList.toggle('weekend',d.getDay()===0||d.getDay()===6);
  b.classList.toggle('other',other);
  b.setAttribute('aria-pressed',primary||other);
  b.setAttribute('aria-label',fmt(d,{dateStyle:'long'})+(primary?', основная дата':other?', запасная дата':''));
  if(i===1)b.style.gridColumnStart=(d.getDay()+6)%7+1;
  b.onclick=()=>{
   if(editingSecond?primary:other){$('hint').textContent='Эта дата уже выбрана. Отметьте другой день.';return}
   if(editingSecond){alternative=d;editingSecond=false}else when=d;
   calendar();$('days').querySelectorAll('button')[i-1].focus({preventScroll:true});$('error').textContent=''
  };
  $('days').append(b)
 }
 const showDay=d=>fmt(d,{day:'numeric',month:'long',year:'numeric'}).replace(' г.','');
 $('primary').setAttribute('aria-pressed',!editingSecond);
 $('backup').setAttribute('aria-pressed',editingSecond);
 $('backup').disabled=!when;
 $('chosen').textContent=when?showDay(when):'Выберите день';
 $('second').textContent=alternative?showDay(alternative):'+ Добавить';
 $('removeBackup').hidden=!alternative&&!editingSecond;
 $('removeBackup').textContent=alternative?'Убрать запасную дату':'Отменить выбор запасной даты';
 const urgent=when&&(+when-+now)<=86400000;
 $('hint').textContent=editingSecond?'Выберите в календаре ещё один подходящий день.':
 !when?'Золотым выделены выходные. Свободные даты уточняйте у Светланы.':
 urgent?'Срочный заказ на сегодня или завтра лучше уточнить по телефону.':
 alternative?'Обе даты будут в заявке. Приоритет у основной.':'Добавьте запасную дату, если подойдёт и другой день.'
}
$('before').onclick=()=>{view.setMonth(view.getMonth()-1);calendar()};
$('after').onclick=()=>{view.setMonth(view.getMonth()+1);calendar()};calendar();
function restart(){
 form.reset();when=null;alternative=null;editingSecond=false;monogram='';view=startMonth();calendar();sync();form.hidden=false;$('success').hidden=true
}
$('again').onclick=restart;
const LEAD_URL="https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const clean=s=>s.trim().replace(/\s*[\r\n]+\s*/g,', ');
form.onsubmit=async e=>{
 e.preventDefault();
 const send=$('submit'),err=$('error'),phone=field.phone.value.trim(),name=field.name.value.trim();
 if(send.disabled||form.hidden)return;
 err.textContent='';$('fallback').hidden=true;
 function invalid(msg,el){err.textContent=msg;el.focus();el.scrollIntoView({block:'center'})}
 if(!when||when<today()){editDate(false);$('hint').textContent='Выберите дату в календаре';return invalid('Выберите дату в календаре',$('primary'))}
 if(alternative&&alternative<today())return invalid('Обновите запасную дату',$('backup'));
 if(name.length<2||!/[а-яёa-z]/i.test(name))return invalid('Укажите имя',field.name);
 if(!/^[+\d\s()\-]+$/.test(phone)||! /^[78]\d{10}$/.test(phone.replace(/\D/g,'')))return invalid('Проверьте телефон. Нужны 11 цифр, начиная с 7 или 8.',field.phone);
 if(!field.guests.validity.valid)return invalid('Укажите число гостей',field.guests);
 if(!field.consent.checked)return invalid('Подтвердите согласие на обработку данных',field.consent);
 const details=['Макет solopysha-cake',selected()?.[2]||'Свой вариант',!$('fillLabel').hidden&&'Начинка: '+(fill.value||'обсудить'),monogram&&'Инициалы: '+monogram,'Дата: '+fmt(when,{dateStyle:'long'}),alternative&&'Запасная дата: '+fmt(alternative,{dateStyle:'long'}),field.guests.value&&'Гостей: '+field.guests.value,field.how.value].filter(Boolean).join(', ');
 const payload={site:location.hostname,name:clean(name),phone,details,comment:clean(field.comment.value),website:field.website.value};
 send.disabled=true;send.textContent='Отправляем…';form.inert=true;
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(22000)});
  if(!res.ok||(await res.json()).ok!==true)throw Error();
  form.hidden=true;$('success').hidden=false;$('success').focus();
 }catch{
  err.textContent='Не удалось подтвердить отправку. Вы можете связаться со Светланой напрямую.';$('fallback').hidden=false;
 }finally{send.disabled=false;send.innerHTML='Отправить заявку '+icon('arr');form.inert=false}
};
