'use strict';
const $ = s=>document.querySelector(s);
const money = n=>n.toLocaleString('ru-RU').replace(/^(\d)(\d{3})$/, '$1 $2')+' ₽';
const common=['Яблоко','Клубника','Чёрная смородина','Вишня','Мандарин','Клубничный мохито'];
// Фото и цены из витрины Валентины. Вкус и изменения состава согласуются отдельно.
const gifts=[
 [14423790,'Ромашки и гортензии',3000,1,'В круглой коробке два слоя. Сверху ромашки и розовые гортензии, а под ними классические завитки. Можно сделать только ромашки.',['Ванильно-сливочный']],
 [11990936,'Мини-розы',1850,1,'Букет в небольшой коробке. На фото вариант для учителя. Оформление подберём под ваш повод.'],
 [14386473,'Пионы в коробке',6750,1,'В коробке диаметром 30 см под белыми и сиреневыми пионами спрятан второй слой классического зефира. Оттенки лепестков можно изменить. Закажите за 3–4 дня.'],
 [14985234,'Зефир и шоколад',1350,2,'Молочный шоколад и зефир с кокосовой стружкой в коробке 17,5 × 17,5 см. Рисунок на упаковке может отличаться.',null,'50% 91%'],
 [14050762,'Тюльпаны и мимоза',2200,1,'Яблочное пюре с ягодами на выбор. Коробка с прозрачным окошком, диаметр 20 см. На приготовление нужно два дня.',['Клубника','Чёрная смородина','Вишня']],
 [14927497,'Зефирный бенто',500,3,'Маленький торт из зефира. На фото вариант с поздравлением для мамы.',null],
 [11548157,'Мандаринки',2950,2,'Круглая коробка зефирных мандаринок на фруктовом пюре. Готовлю за два дня.',null,'50% 90%'],
 [9434936,'Роза в куполе',300,1,'Один зефирный бутон в индивидуальной упаковке. Напишите в пожеланиях, какой оттенок хотите.',null,'50% 62%'],
 [11940392,'Цветочное ассорти',2700,1,'Белые бутоны и голубые гортензии в коробке 21 см. Состав букета и вкус выберем вместе.',common,'91% 50%'],
 [11605820,'Кокосовые снежки',1350,2,'Яблочный зефир в кокосовой стружке. Можно обсудить индивидуальную упаковку.',null,'50% 95%'],
 [9420005,'Корзинка с грибами',600,3,'Зефирные грибочки в маленькой плетёной корзинке.',null],
 [13457171,'Ёлочки',850,2,'Зефирные ёлочки в коробке с окошком. Количество праздничных наборов ограничено.',null],
 [10644767,'Цветы в корзине',3500,1,'Розы и гортензии в плетёной корзине. Можно выбрать цвет лепестков и фруктовую или ягодную основу.',['Яблоко','Клубника','Смородина','Апельсин'],'50% 76%'],
 [11414973,'Ретрооткрытка',750,2,'Одна зефирная открытка со съедобной картинкой на сахарной бумаге. На фото несколько вариантов оформления.',['Яблоко','Мандарин','Кофе','Крем-брюле'],'50% 90%'],
 [9823313,'Розы в шляпной коробке',2300,1,'Розы можно сделать белыми, розовыми, жёлтыми, оранжевыми или сиреневыми.',['Яблоко','Вишня','Смородина','Ананас'],'50% 63%'],
 [9832114,'Зефирные пельмешки',800,3,'Пельмешки из зефира в коробке. Если нужны подарки для коллег, напишите, на сколько человек.',null,'50% 86%']
].map(([id,name,price,type,desc,flavours=common,pos='50% 50%'])=>({id,name,price,type,desc,flavours,pos,src:'img/'+id+'.webp'}));

const burger=$('#burger'), nav=$('nav');
function menu(on){
 nav.classList.toggle('open',on);
 burger.setAttribute('aria-expanded',on);
 burger.querySelector('svg').innerHTML=on?'<use href="#close"/>':'<path d="M2 6h20M2 12h20M2 18h20"/>';
}
document.addEventListener('click',e=>menu(burger.contains(e.target)&&!nav.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});

let current=0,filter=0;
const slides=[2,0,4],names=['Пионы в коробке','Ромашки','Тюльпаны'];
function slide(delta){
 current=(current+delta+slides.length)%slides.length;
 const g=gifts[slides[current]];
 $('.intro p').textContent=[
  'Пионы из яблок и ягод. Под лепестками ещё один слой зефира — нежные завитки.',
  'Ромашки и гортензии на слое завитков из яблочного зефира.',
  'Тюльпаны и веточки мимозы из яблочного пюре. Выберите ягоды по вкусу.'
 ][current];
 $('#heroImg').src=g.src;
 $('#heroImg').alt=g.name;
 $('#featured').innerHTML=names[current]+' <span>'+money(g.price)+'</span>';
}
$('#next').onclick=()=>slide(1);
$('#prev').onclick=()=>slide(-1);
$('#featured').onclick=()=>openGift(slides[current]);
let start;
$('.picture').ontouchstart=e=>{start=e.touches[0]};
$('.picture').ontouchend=e=>{
 const end=e.changedTouches[0], dx=start.clientX-end.clientX;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(start.clientY-end.clientY))slide(Math.sign(dx));
};
const categories=['Все','Цветы','Новый год','Фигурный зефир','До 1 000 ₽'];
$('#filters').innerHTML=categories.map(t=>'<button>'+t+'</button>').join('');
const imageOf=g=>'<img src="'+g.src+'" style="--pos:'+g.pos+'" alt="">';
function showAll(expand=false){
 document.querySelectorAll('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i===filter));
 const indices=gifts.map((g,i)=>i).filter(i=>!filter||filter===gifts[i].type||filter===4&&gifts[i].price<=1000);
 $('#more').hidden=expand||indices.length<=8;
 $('#grid').innerHTML=indices.slice(0,expand?undefined:8).map(i=>{
  const g=gifts[i];
  return '<button class="card" data-id="'+i+'"><div>'+imageOf(g)+'<span class="round" aria-hidden="true">+</span></div><strong>'+g.name+'</strong><span class="price">'+money(g.price)+'</span></button>';
 }).join('');
}
$('#more').onclick=()=>{showAll(true);$('.card:nth-child(9)').focus()};
document.querySelectorAll('#filters button').forEach((b,i)=>b.onclick=()=>{filter=i;showAll()});
$('#grid').onclick=e=>{const el=e.target.closest('.card');if(el)openGift(+el.dataset.id)};
showAll();

const item=$('#item'), checkout=$('#checkout'), form=$('form'),fields=form.elements;
const cart=[];
let sending=false;
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.oncancel=e=>{if(sending)e.preventDefault()};
 d.onclick=e=>{if(e.target===d&&!sending){
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
 }};
});
function openGift(i){
 const g=gifts[i];
 const choice=g.flavours?'<label>Пожелание по вкусу<select id="taste">'+g.flavours.concat('Обсудить с Валентиной').map(v=>'<option>'+v+'</option>').join('')+'</select></label>':'';
 $('#product').innerHTML=imageOf(g)+'<div class="inside"><h2 id="productTitle">'+g.name+'</h2><span class="price">'+money(g.price)+'</span><p>'+g.desc+'</p>'+choice+
 '<label class="check"><input id="egg" type="checkbox">Обсудить вариант без яичного белка</label><button class="primary" id="add">Добавить в заказ</button></div>';
 item.showModal();item.scrollTop=0;
 $('#add').onclick=()=>{
  const taste=$('#taste')?.value||'',egg=$('#egg').checked;
  const existing=cart.find(c=>c.i===i&&c.taste===taste&&c.egg===egg);
  if(existing)existing.qty++;else cart.push({i,taste,egg,qty:1});
  item.close();openOrder();
 };
}
function params(c){return [c.taste,c.egg?'Обсудить без яичного белка':''].filter(Boolean).join(', ')}
function total(){return money(cart.reduce((sum,c)=>sum+gifts[c.i].price*c.qty,0))}
function shipping(){
 $('#shipping').textContent=(cart.some(c=>c.i===2)?'На пионы нужно 3–4 дня. ':'Обычно нужно 2–3 дня. ')+(fields.delivery.selectedIndex?'Доставка оплачивается отдельно.':'Москва, Бескудниково.')+' Дату и сумму подтверждает Валентина.';
}
fields.delivery.onchange=shipping;
function drawCart(){
 form.hidden=!cart.length;
 const n=cart.reduce((sum,c)=>sum+c.qty,0),badge=$('#basket b');
 badge.hidden=!n;badge.textContent=n;
 $('#basket').classList.toggle('full',n>0);
 $('#basket').setAttribute('aria-label','Открыть заказ, позиций '+n);
 $('#items').innerHTML=n?cart.map((c,j)=>{
  const g=gifts[c.i];
  return '<div class="line">'+imageOf(g)+'<div><strong>'+g.name+'</strong><small>'+params(c)+'</small><b class="price">'+money(g.price*c.qty)+'</b></div><div class="counter"><button data-d="-1" data-index="'+j+'" aria-label="Убрать один товар, '+g.name+'">−</button>'+c.qty+'<button data-d="1" data-index="'+j+'" aria-label="Ещё один товар, '+g.name+'">+</button></div></div>';
 }).join('')+'<div class="total">За подарки <span>'+total()+'</span></div>':'<p>Выберите подарок и добавьте его в заказ.</p>';
 shipping();
}
$('#items').onclick=e=>{
 const b=e.target.closest('button');
 if(!b||sending)return;
 const j=+b.dataset.index;
 if((cart[j].qty+=+b.dataset.d)<1)cart.splice(j,1);
 drawCart();
 const buttons=$('#items').querySelectorAll('button[data-d="'+b.dataset.d+'"]');
 (buttons[Math.min(j,buttons.length-1)]||$('#back')).focus({preventScroll:true});
};
function openOrder(){
 $('#success').hidden=true;$('#error').textContent='';$('#fallback').hidden=true;
 drawCart();checkout.showModal();checkout.scrollTop=0;
}
$('#back').onclick=()=>checkout.close();
$('#basket').onclick=openOrder;
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
fields.date.min=today();
const clean=s=>s.trim().replace(/\s*[\n\r]+\s*/g,', ');
function orderDetails(){
 return ['Макет zefirnayfantazy',...cart.map(c=>[gifts[c.i].name,params(c),c.qty+' шт.',money(gifts[c.i].price*c.qty)].filter(Boolean).join(' · ')),'Итого '+total(),fields.date.value.split('-').reverse().join('.'),fields.delivery.value].join(', ');
}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
form.onsubmit=async e=>{
 e.preventDefault();
 if(sending||!cart.length)return;
 const err=$('#error'), submit=form.querySelector('button');
 err.textContent='';$('#fallback').hidden=true;
 const fail=(field,msg)=>{err.textContent=msg;field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby','error');field.focus();err.scrollIntoView({block:'nearest'})};
 for(const f of fields){f.removeAttribute('aria-invalid');f.removeAttribute('aria-describedby')}
 if(!fields.date.value||fields.date.value<today())return fail(fields.date,'Выберите дату получения, начиная с сегодняшнего дня.');
 if(!/^[\p{L}][\p{L} .’'-]*\p{L}$/u.test(fields.name.value.trim()))return fail(fields.name,'Введите имя, минимум две буквы.');
 const phone=fields.phone.value.trim();
 if(!/^(?:\+7|7|8)[\d ()-]+$/.test(phone)||!/^[78]\d{10}$/.test(phone.replace(/\D/g,'')))return fail(fields.phone,'Укажите номер из 11 цифр, начиная с +7 или 8.');
 if(!fields.consent.checked)return fail(fields.consent,'Подтвердите согласие на обработку данных.');
 const data={site:location.hostname,name:clean(fields.name.value),phone,details:orderDetails(),comment:clean(fields.comment.value),website:fields.website.value};
 sending=true;
 checkout.querySelectorAll('input,button,select,textarea').forEach(el=>el.disabled=true);
 $('#back').hidden=true;
 submit.textContent='Отправляем…';
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);
 try{
  const r=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:controller.signal});
  if(!r.ok||(await r.json()).ok!==true)throw Error();
  cart.length=0;form.reset();drawCart();$('#items').textContent='';
  $('#success').hidden=false;checkout.scrollTop=0;
 }catch{
  err.textContent='Нет подтверждения отправки. Данные сохранены в форме. Повторите попытку позже. Для настоящего заказа свяжитесь с Валентиной.';
  $('#fallback').hidden=false;err.scrollIntoView({block:'center'});
 }finally{
  clearTimeout(timer);sending=false;
  checkout.querySelectorAll('input,button,select,textarea').forEach(el=>el.disabled=false);
  $('#back').hidden=false;submit.textContent='Отправить заявку';
 }
};
