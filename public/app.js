'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const items=[
['Королевская корзина',4400,1,'Грецкие орехи, миндаль, кешью и фундук в пакетиках с лентами. В центре финики, курага, инжир, чернослив и ягоды.'],
['Орехи и сухофрукты',3100,1,'Каждый сорт орехов упакую отдельно. К ним добавлю вяленую хурму, инжир, финики и киви.'],
['Букет из фисташек',2400,3,'Фисташковые колоски, красный перец чили и веточки лавра в крафтовой бумаге.'],
['Корзина с топпером на выбор',3100,1,'Сухофрукты в белой плетёной корзине. Можно добавить поздравительную надпись на шпажке. Базовая цена указана без неё.'],
['Сумочка с сухофруктами',1800,1,'Небольшая сумочка с фруктовой розочкой. Цвет упаковки подберём при заказе.'],
['Розы в деревянном ящике',3800,1,'Сухофрукты и цукаты в деревянном ящике с верёвочной ручкой и бантом.'],
['Розовая сумочка',2400,1,'Композиция с розами из сухофруктов в прозрачной упаковке с атласной лентой.'],
['Корзина с розами',3100,1,'В середине две жёлтые розы из сухофруктов. Вокруг них разноцветные цукаты и ягоды. На белой ручке розовый бант.'],
['Сладости в розовом букете',3500,2,'Мармелад, жевательные конфеты и шоколадные батончики. Можно выбрать любимые вкусы.'],
['Закуски в деревянном ящике',4000,3,'Розочки из мясной нарезки и сыр на шпажках. Текст для топпера можно предложить в заявке.'],
['Большая корзина с бантом',5000,1,'Сухофрукты и орехи в тёмной корзине с бордовым бантом. Цена на момент публикации, уточню её перед сборкой.'],
['Сердце из 60 Raffaello',4000,2,'Выложу конфеты в форме сердца и обрамлю розовой бумагой. Оформление центра обсудим отдельно.'],
['Конверт с закусками',3000,3,'Мясные и сырные закуски, хрустящие снеки в отдельных кулёчках. Упаковка с газетным рисунком.'],
['Чипсы и шоколад',1900,2,'В одном букете шоколадные батончики, чипсы и газировка. Укажите любимые вкусы.'],
['Букет с фруктовой розой',3500,1,'Роза в центре, а вокруг неё круги из сухофруктов и орехов.'],
['Корзина с сыром и колбасками',2700,3,'Сырные шарики и мясные закуски в плетёной корзинке. Размер M.'],
['Протеиновый букет',4200,2,'Букет из разных протеиновых батончиков с голубой и розовой лентами.'],
['Букет к ужину',3300,3,'Паста, масло, специи и другие продукты в одном букете. Можно собрать под любимое блюдо.'],
['Рыбка и снеки',2200,3,'К рыбе добавлю солёные закуски в отдельных пакетиках.'],
['Детский букет',1600,2,'Вафли, шоколадные батончики и конфеты с большим светлым бантом.'],
['Букет сладостей XL',4500,2,'Большой круглый букет с разноцветными сладостями. Расскажите, какие конфеты любит ребёнок.'],
['Сердце из мини-батончиков',2700,2,'Конфеты из молочного шоколада в форме сердца. На фото миниатюрные Snickers, Mars и Twix.'],
['Круглый букет из конфет',2100,2,'Белые фантики по центру и яркое красное обрамление по краю.'],
['Мясной букет с перцем',5500,3,'Колбаски, орехи, лайм и острый перец. Точный состав и оформление согласуем отдельно.'],
['Сырная корзина с орехами',4500,3,'Плетёная корзина с сыром, мясными закусками и орехами в порционных пакетиках.'],
['Букет с лимоном и сыром',5000,3,'Сыр, колбаски, лимон и фисташковые колоски в светлой упаковке с красной лентой.'],
['Конфета 90–100 см',2300,2,'Что положить внутрь? От выбора зависят размер и цена.','candy'],
['Конфета 140–150 см',3000,2,'Что положить внутрь? От выбора зависят размер и цена.','candy'],
['Торт из снеков с боксом',0,3,'Соберу ярусы из напитков, чипсов и сухариков, а рядом положу бокс с любимыми снеками.'],
['Своя идея',0,0,'Опишите, кому готовите подарок, какие продукты добавить и на какой бюджет ориентироваться.','20'],
['Свежие фрукты в корзине',0,1,'Виноград, бананы, яблоки и цитрусовые. Подберём фрукты по сезону.']
].map(([name,price,cat,desc,pic],id)=>({id,name,price,cat,desc,pic,src:'img/'+(pic||String(id).padStart(2,'0'))+'.webp'}));
const sequence=[0,2,19,16,5,12,4,7,26,27,1,30,3,14,9,21,28,8,6,15,20,22,18,17,10,13,11,24,23,25];
const money=n=>n?n.toLocaleString('ru-RU')+' ₽':'По запросу';
const filters=['Все','Фрукты и орехи','Сладости','Закуски'];
const saved=new Set();
try{
 for(const id of JSON.parse(sessionStorage.getItem('reginka:gifts')||'[]'))if(sequence.includes(id))saved.add(id);
}catch{}
const heart='<svg class="icon" aria-hidden="true"><use href="#heart"/></svg>';
let category=0,expanded=false,onlySaved=false;
$('.filters').innerHTML=filters.map((s,i)=>'<button data-category="'+i+'">'+s+'</button>').join('');
function counts(){
 $$('.count').forEach(el=>{el.textContent=saved.size;el.hidden=!saved.size});
 $('.saved').setAttribute('aria-pressed',String(onlySaved));
 $('.favorites').setAttribute('aria-pressed',String(onlySaved));
}
function tile(o,first){
 const isSaved=saved.has(o.id);
 return `<article class="tile${first?' spotlight':''}">
 <button class="card" data-id="${o.id}"><span class="frame">${o.pic==='candy'?'<svg aria-hidden="true"><use href="#parcel"/></svg>':'<img src="'+o.src+'" alt="">'}</span>
 <span class="cardcopy">
 ${first?'<svg class="flourish" aria-hidden="true"><use href="#scribble"/></svg>':''}
 <h3>${o.name}</h3>
 ${first?'<span class="ingredients">Четыре вида орехов, финики, курага и инжир</span>':''}
 <span class="bottom"><b>${money(o.price)}</b><i aria-hidden="true">↗</i></span>
 </span></button>
 <button class="save" aria-pressed="${isSaved}" data-save="${o.id}" aria-label="В избранное · ${o.name}">${heart}</button></article>`;
}
function render(){
 const max=+$('#budget').value;
 const found=sequence.map(i=>items[i]).filter(o=>(!onlySaved||saved.has(o.id))&&(!category||o.cat===category)&&(!max||o.price&&o.price<=max));
 const featured=found[0]?.id===0&&!onlySaved;
 const limit=featured?7:8;
 $$('.filters button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===category)));
 counts();
 $('.grid').innerHTML=found.slice(0,expanded?found.length:limit).map((o,i)=>tile(o,featured&&i===0)).join('')||
 '<div class="empty"><p>'+(onlySaved&&!saved.size?'Нажмите на сердечко у подарка, чтобы вернуться к нему здесь.':'Подходящих подарков пока нет. Попробуйте другой состав или бюджет.')+'</p><button class="outline reset">Все подарки</button></div>';
 $('.more').hidden=found.length<=limit;
 $('.more').textContent=expanded?'Свернуть каталог':'Показать ещё ('+(found.length-limit)+')';
}
function resetFilters(favorites){
 onlySaved=favorites;category=0;expanded=false;$('#budget').value='0';render();
}
function toCatalog(favorites){
 resetFilters(favorites);
 $('#catalog').scrollIntoView();
}
$('.grid').onclick=e=>{
 if(e.target.closest('.reset'))return toCatalog(false);
 const button=e.target.closest('.save');if(!button)return;
 const id=+button.dataset.save;
 if(saved.has(id))saved.delete(id);else saved.add(id);
 try{sessionStorage.setItem('reginka:gifts',JSON.stringify([...saved]))}catch{}
 button.setAttribute('aria-pressed',String(saved.has(id)));
 if(onlySaved){render();($('.grid .save')||$('.reset')).focus({preventScroll:true})}else counts();
};
$('.saved').onclick=()=>resetFilters(!onlySaved);
$('.favorites').onclick=()=>toCatalog(true);
$('.upCatalog').onclick=()=>toCatalog(false);
$('.filters').onclick=e=>{if(e.target.matches('button')){category=+e.target.dataset.category;expanded=false;render()}};
$('#budget').onchange=()=>{expanded=false;render()};
$('.more').onclick=()=>{
 const previous=$$('.card').length;
 expanded=!expanded;render();
 if(expanded)$$('.card')[previous]?.focus({preventScroll:true});
 else $('#catalog').scrollIntoView();
};
render();
const height=$('#height'),slider=$('#slider');
function compare(){
 const n=height.valueAsNumber,ok=height.validity.valid&&Number.isInteger(n);
 $('.result').textContent=ok?[[90,100,'Средняя'],[140,150,'Большая']].map(([a,b,label])=>label+(n<a?' выше на '+(a-n)+'–'+(b-n)+' см':n>b?' ниже на '+(n-b)+'–'+(n-a)+' см':' примерно в рост')+'.').join(' '):'Укажите целое число от 50 до 200 см.';
 $('#cm').textContent=ok?n+' см':'—';
 $('.comparePic').style.setProperty('--growth',ok?n/2+'%':'0%');
 if(ok)slider.value=n;
 $$('.choose button').forEach((b,i)=>{
  const distanceA=Math.abs(n-95),distanceB=Math.abs(n-145);
  const closest=ok&&(i?distanceB<distanceA:distanceA<distanceB);
  b.classList.toggle('closest',closest);
  b.querySelector('.hint')?.remove();
  if(closest)b.insertAdjacentHTML('beforeend','<span class="hint">Ближе к росту</span>');
 });
 $$('.choose button').forEach(b=>b.disabled=!ok);
}
slider.oninput=()=>{height.value=slider.value;compare()};
height.oninput=compare;compare();
const dialog=$('#detail'),form=$('form'),fields=form.elements;
let active,sending=false,fromScale=false;
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',String(open))}
document.addEventListener('click',e=>{
 if(e.target.closest('#menu'))return menu(!$('#links').classList.contains('open'));
 menu(false);
 const b=e.target.closest('button[data-id]');
 if(b)show(items[+b.dataset.id],!!b.closest('.choose'));
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const candy=()=>active.id===26||active.id===27;
const options=()=>$$('#options input:checked').map(i=>i.value);
function total(){return money(active.price+(active.id===3&&options().length?100:0))}
function show(o,fit){
 active=o;fromScale=fit;dialog.removeAttribute('aria-label');
 $('#success').hidden=form.hidden=true;$('.view').hidden=false;
 $('#thumb').src=$('#photo').src=o.src;dialog.dataset.id=o.id;$('#photo').alt=o.name;
 $('#product').textContent=o.name;$('#desc').textContent=o.desc;
 $('#sizing').hidden=!candy()||fit;
 const opts=candy()?['Леденцы','Мармелад','Шоколад','Чипсы','Сок','Кола','Тесто для лепки']:o.id===3?['Топпер (+100 ₽)']:[];
 $('#options').innerHTML=opts.map(s=>'<label><input type="checkbox" value="'+s+'">'+s+'</label>').join('');
 $('#cost').textContent=total();form.reset();
 dialog.setAttribute('aria-labelledby','product');dialog.showModal();dialog.scrollTop=0;
}
$('#options').onchange=()=>$('#cost').textContent=total();
$('.close').onclick=$('#success button').onclick=()=>dialog.close();
dialog.oncancel=e=>{if(sending)e.preventDefault()};
dialog.onclick=e=>{if(e.target===dialog&&!sending){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
function selection(){return [active.name,fromScale?'рост '+height.value+' см':'',...options(),total()].filter(Boolean).join(', ')}
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
$('#order').onclick=()=>{
 $('.view').hidden=true;form.hidden=false;$('#choice').textContent=selection();$('#error').textContent='';
 fields.date.min=today();dialog.setAttribute('aria-label','Заявка на подарок');dialog.removeAttribute('aria-labelledby');
 dialog.scrollTop=0;$('.back').focus({preventScroll:true});
};
$('.back').onclick=()=>{$('.view').hidden=false;form.hidden=true;dialog.removeAttribute('aria-label');dialog.setAttribute('aria-labelledby','product');dialog.scrollTop=0;$('#order').focus({preventScroll:true})};
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
form.oninput=()=>{$('#error').textContent=''};
form.onsubmit=async e=>{
 e.preventDefault();if(sending)return;
 const error=$('#error');
 function invalid(input,msg){error.textContent=msg;input.focus();error.scrollIntoView({block:'nearest'})}
 const clean=s=>s.replace(/\s+/g,' ').trim();
 const name=clean(fields.name.value),phone=clean(fields.phone.value);
 if((name.match(/\p{L}/gu)||[]).length<2)return invalid(fields.name,'Укажите имя, минимум две буквы.');
 if(!/^\+?[\d\s()-]+$/.test(phone)||!/^([78]?\d{10})$/.test(phone.replace(/\D/g,'')))return invalid(fields.phone,'Проверьте номер телефона. Пример +7 999 123-45-67.');
 if(!fields.date.validity.valid)return invalid(fields.date,'Проверьте дату. Выберите сегодня или более поздний день.');
 const details=['Макет reginka',selection(),fields.city.value,fields.how.value,fields.date.value.split('-').reverse().join('.')].filter(Boolean).join(', ');
 const payload={site:location.hostname,name,phone,details,comment:clean(fields.comment.value),website:fields.website.value};
 sending=true;error.textContent='';
 const controls=$$('form button,form input,form textarea,form select,.close');
 controls.forEach(b=>b.disabled=true);$('#submit').textContent='Отправляю…';
 try{
 const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)});
 if(!res.ok||!(await res.json()).ok)throw Error();
 draft=null;$('.quick span').textContent='Оставить заявку';form.hidden=true;$('#success').hidden=false;$('#success').focus();dialog.scrollTop=0;
 }catch{
 error.innerHTML='Не удалось подтвердить отправку. Можно <a href="https://vk.ru/im/convo/-233020636" target="_blank" rel="noopener">написать Регине в ВК</a> или <a href="tel:+79603378349">позвонить</a>.';
 }finally{sending=false;controls.forEach(b=>b.disabled=false);$('#submit').textContent='Отправить тестовую заявку'}
};

// Сообщения из публикации 165. Номера соответствуют порядку вложений.
const notes=[
 [0,'Спасибо большое за такую вкусную, такую свежую корзину с сухофруктами. Не только маме понравилось, но и мне. Успехов тебе!'],
 [2,'Спасибо большое, вживую корзина смотрится еще круче'],
 [3,'Золотые руки, прям оч хорошо с доставкой. Буду обращаться. Оч удобно'],
 [8,'Спасибо Вам большое, маме очень понравилось'],
 [6,'Здравствуйте, спасибо большое за красоту такую']
];
let current=0;
function turn(step){
 current=(current+step+notes.length)%notes.length;
 $('blockquote').textContent=notes[current][1];
 $('#counter').textContent=(current+1)+' / '+notes.length;
}
$('#prev').onclick=()=>turn(-1);$('#next').onclick=()=>turn(1);turn(0);
let touch;
$('.quote').addEventListener('touchstart',e=>{touch=e.touches[0].clientX},{passive:true});
$('.quote').addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-touch;if(Math.abs(delta)>56)turn(delta<0?1:-1)});
const zoom=$('#zoom');
function inspectPhoto(file,label){
 $('#caption').textContent=label;$('#proof').src='img/'+file+'.webp';$('#proof').alt=label;
 zoom.showModal();
}
$('.original').onclick=()=>inspectPhoto('note'+notes[current][0],'Отзыв из переписки');
$('.enlarge').onclick=()=>inspectPhoto('candy','Конфета с розовым бантом');
$('.closeZoom').onclick=()=>zoom.close();
zoom.onclick=e=>{if(e.target===zoom){const box=zoom.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)zoom.close()}};

// Панель появляется только после основного действия на обложке.
const smallScreen=matchMedia('(max-width:760px)');
function dock(){
 $('.dock').hidden=!smallScreen.matches||$('.intro .actions').getBoundingClientRect().bottom>=0;
}
addEventListener('scroll',dock,{passive:true});
addEventListener('resize',dock);dock();
let draft=null;
function keepDraft(){
 if(!form.hidden&&active){
  draft={item:active,cm:fromScale?height.value:'',opts:options(),values:new FormData(form)};
  $('.quick span').textContent='К заявке';
 }
}
dialog.addEventListener('close',keepDraft);
$('.quick').onclick=()=>{
 if(draft?.cm){height.value=draft.cm;compare()}
 show(draft?.item||items[29],!!draft?.cm);
 if(draft){
  for(const field of $$('#options input'))field.checked=draft.opts.includes(field.value);
  $('#cost').textContent=total();
  for(const [key,value] of draft.values)if(fields[key])fields[key].value=value;
 }
 $('#order').click();
};

$('#sizing').onclick=()=>{
 dialog.close();$('#fit').scrollIntoView();height.focus({preventScroll:true});
};
