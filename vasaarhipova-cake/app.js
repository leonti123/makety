const LEAD_URL = 'https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec';
const $ = s=>document.querySelector(s);
const card=$('#card'), form=$('#request'), fields=form.elements;
const nav=$('#nav'), toggle=$('.toggle');
const items=[
 {id:'ice',title:'Ягодное мороженое',group:'Муссовые',price:6300,size:'1,5 кг',photos:['ice','stand'],options:['Сверху','Сбоку'],text:'Под шоколадным велюром — сливочный и клубничный муссы, малиновое компоте и ванильный бисквит с малиной. Розы и бутоны слеплены из сахарной пасты.',note:'Цена торта с букетом на фото. Перед нарезкой снимите цветы вместе с креплениями.'},
 {id:'napoleon',title:'Наполеон',group:'Праздничные',kg:1800,photos:['napoleon','garden'],options:['Ягодная горка','Цветы из крема'],text:'Слоёные коржи на сливочном масле и нежный заварной крем с шоколадом, сливками и творожным сыром. Выберите оформление и вес торта.'},
 {id:'pink',title:'Розовый шёлк',group:'Праздничные',kg:2500,text:'Бисквитный торт по мотивам этой работы. Волны белково-заварного крема на итальянской меренге, розы и золотые акценты. Начинку подберём вместе.'},
 {id:'mini',title:'Муссовые пирожные',group:'Наборы',price:1850,size:'6 шт.',text:'Сердечки и цветы под розовым шоколадным велюром. Внутри клубника, шоколад и тонкий ванильный бисквит.'},
 {id:'cherry',title:'Черри V',group:'Муссовые',price:6200,size:'1,5 кг',text:'Шоколадный бисквит с хрустящим слоем, шоколадный мусс и кислинка вишни. Сверху букет из сахарной пасты.',note:'Перед подачей снимите цветы. В основании стеблей есть проволока.'},
 {id:'bear',title:'Мишки в облаках',group:'Праздничные',price:7000,size:'2–2,2 кг',text:'Два яруса с песочными коржами, шоколадным кремом с маскарпоне и хрустящей вафельной крошкой. Мишки из желе и шоколада.'},
 {id:'orange',title:'Апельсиновые капкейки',group:'Наборы',price:1500,size:'6 шт.',text:'Ванильный бисквит, апельсиновый джем и воздушный сливочный крем. В коробке шесть капкейков. Для большой компании укажите нужное количество в пожеланиях.'},
 {id:'tree',title:'Новогодний торт',group:'Праздничные',options:['Ёлка с бантом','Венок','Жемчужная ёлка'],photos:['tree','wreath','pearl'],text:'Выберите идею для праздничного стола. В пожеланиях напишите, сколько будет гостей и какие вкусы вы любите.',note:'Вес, начинку и стоимость оформления обсудим индивидуально.'},
 {id:'rose',title:'Розы «Помпонелла»',group:'Декор',price:2500,size:'Букет',text:'Отдельный букет из сахарной пасты для украшения вашего торта. Каждый лепесток и листик делаю вручную.',note:'Цена за букет без торта. Перед нарезкой снимите цветы вместе с креплениями.'}
];
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const unit=i=>i.kg?money(i.kg)+'/кг':i.price?money(i.price)+' · '+i.size:'Цена по запросу';
const filters=$('#filters'), list=$('#list');
for(const t of ['Все','Муссовые','Праздничные','Наборы']){
 const button=document.createElement('button');
 button.textContent=t;button.onclick=()=>filter(t);filters.append(button);
}
function filter(t){
 for(const b of filters.children)b.setAttribute('aria-pressed',b.textContent===t);
 list.innerHTML=items.filter(i=>t==='Все'?i.group!=='Декор':t===i.group).map(i=>`<button class="tile" data-id="${i.id}"><img width="320" height="340" src="img/${i.id}.webp" class="${i.id}" alt=""><b>${i.title}</b><span>${unit(i)} <svg aria-hidden="true"><use href="#arrow"/></svg></span></button>`).join('');
}
filter('Все');
function showNav(active){
 nav.classList.toggle('open',active);toggle.setAttribute('aria-expanded',active)
}
toggle.onclick=()=>showNav(!nav.classList.contains('open'));
document.addEventListener('click',e=>{
 if(!e.target.closest('.toggle'))showNav(false);
 const button=e.target.closest('[data-id]');
 if(button)openItem(items.find(i=>i.id===button.dataset.id))
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')showNav(false)});
let current,weight,variant,waiting=false;
const photo=()=>current.photos?.[variant]||current.id;
const choice=()=>current.title+(current.options&&current.id!=='ice'?' · '+current.options[variant]:'');
const price=()=>current.kg?weight.toLocaleString('ru-RU')+' кг · '+money(weight*current.kg)+' без декора':unit(current);
function update(){
 $('#large').src='img/'+photo()+'.webp';
 $('#large').alt=choice()+(current.id==='ice'?' · '+current.options[variant]:'');
 Array.from($('#variants').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===variant));
 $('#mass').hidden=!current.kg;
 $('#weight').textContent=weight.toLocaleString('ru-RU')+' кг';
 $('#mass button').disabled=weight<=2;
 $('#cost').textContent=price();
 $('#note').textContent=current.kg?unit(current)+' от 2 кг. Стоимость декора уточним отдельно.':current.note||'Пример стоимости работы на фото. Итог согласуем перед заказом.';
}
const panels=['view','request','done'];
function panel(name){
 panels.forEach(n=>$('#'+n).hidden=n!==name);$('.inner').scrollTop=0;
}
function openItem(i){
 current=i;weight=2;variant=0;form.reset();clearError();
 $('#product').textContent=i.title;
 $('#description').textContent=i.text;
 $('#variants').replaceChildren();
 i.options?.forEach((s,j)=>{
  const b=document.createElement('button');b.textContent=s;
  b.onclick=()=>{variant=j;update()};$('#variants').append(b)
 });
 $('#writing').hidden=['Декор','Наборы'].includes(i.group);
 update();panel('view');card.showModal()
}
$('#mass button').onclick=()=>{weight=Math.max(2,weight-.5);update()};
$('#mass button:last-child').onclick=()=>{weight+=.5;update()};
$('.close').onclick=()=>card.close();

$('#done button').onclick=()=>{card.close();location.hash='menu'};
$('#order').onclick=()=>{
 $('#summary').textContent=choice();
 $('#total').textContent=price();$('#thumb').src=$('#large').src;
 const now=new Date();
 fields.date.min=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
 panel('request');$('.back').focus({preventScroll:true})
};
$('.back').onclick=()=>{panel('view');$('#order').focus({preventScroll:true})};
function clearError(){
 $('#error').textContent='';
 form.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'))
}
function invalid(f,msg){
 $('#error').textContent=msg;f.setAttribute('aria-invalid','true');f.focus();
}
const line=s=>s.trim().replace(/\s+/gu,' ');
form.onsubmit=async e=>{
 e.preventDefault();if(waiting)return;clearError();
 const {name,phone,date,method,comment,inscription,website}=fields;
 if(!/\p{L}.*\p{L}/u.test(name.value.trim()))return invalid(name,'Укажите имя, минимум две буквы.');
 if(!/^\+?[\d\s()–-]+$/.test(phone.value.trim())||!/^([78]\d{10}|\d{10})$/.test(phone.value.replace(/\D/g,'')))return invalid(phone,'Проверьте номер. Пример +7 900 000 00 00.');
 if(!date.value||!date.validity.valid)return invalid(date,'Выберите сегодняшнюю или будущую дату.');
 const detail=['Макет vasaarhipova-cake',choice(),price(),date.value.split('-').reverse().join('.'),method.value];
 if(!$('#writing').hidden&&line(inscription.value))detail.push('Надпись «'+line(inscription.value)+'»');
 const body=JSON.stringify({name:line(name.value),phone:line(phone.value),site:location.hostname,details:detail.join(', '),comment:line(comment.value),website:website.value});
 const submit=form.querySelector('[type=submit]');
 waiting=true;submit.textContent='Отправляем…';
 for(const c of [...fields,$('.close')])c.disabled=true;
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body,signal:AbortSignal.timeout(25000)});
  if(!res.ok||(await res.json()).ok!==true)throw Error();
  panel('done');$('#done button').focus({preventScroll:true})
 }catch{
  $('#error').innerHTML='Отправка не подтверждена. Данные сохранены в форме. Повторите попытку или <a href="https://vk.ru/im/convo/-212678473" target="_blank" rel="noopener">напишите кондитеру в ВК</a>.';
 }finally{
  waiting=false;for(const c of [...fields,$('.close')])c.disabled=false;
  submit.textContent='Отправить заявку'
 }
};
card.oncancel=e=>{if(waiting)e.preventDefault()};
card.onclick=e=>{if(e.target===card&&!waiting)card.close()};
