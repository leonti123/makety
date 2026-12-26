const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=id=>document.getElementById(id);
const menu=state=>{
  $('menu').classList.toggle('open',state);
  $('burger').setAttribute('aria-expanded',state);
};
$('burger').onclick=()=>menu(!$('menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

const clean=s=>s.replace(/\s+/gu,' ').trim();
const sample='С днём рождения!';
const ink=$('ink'), greeting=$('greeting');
let personalized=false;
function write(){
  const message=clean(greeting.value);
  $('count').textContent=greeting.value.length+'/36';
  ink.textContent=message===sample?'С днём\nрождения!':message;
  const mini=$('mini');
  if(mini){mini.textContent=message;mini.style.fontSize=message.length>21?"3cqw":"4cqw";}
  const box=ink.parentElement;
  let size=box.clientWidth*(message.length>21?.154:.195);
  ink.style.fontFamily=message.length>21?'Display, serif':'Pen, cursive';
  do {
    ink.style.fontSize=size+'px';
    size-=.4;
  }while(size>5&&(ink.scrollHeight>box.clientHeight*.92||ink.scrollWidth>box.clientWidth));
}
greeting.oninput=()=>{personalized=true;write()};
greeting.onfocus=()=>{if(!personalized)greeting.select()};
new ResizeObserver(write).observe(ink.parentElement);
document.fonts.ready.then(write);
document.fonts.addEventListener('loadingdone',write);
write();

const types=['Все','Букеты','Корзины','Сумочки','Зимние'];
const goods=[
 ['223',1,'Розы с эвкалиптом'],['357',2,'Персиковая корзинка'],['177',1,'Розы и альстромерии'],
 ['441',3,'Зимняя сумочка'],['360',1,'Кремовые розы с хвоей'],['432',2,'Корзина с открыткой'],
 ['362',4,'Хвоя и ягоды'],['358',1,'Розы и гвоздики'],['060',2,'Белая корзинка'],
 ['444',3,'Сумочка цвета фуксии'],['052',1,'Букет с мишкой'],['286',1,'Розы в крафте'],
 ['365',4,'Ёлка в стаканчике','600–1 200 ₽'],['431',2,'Розы и хризантемы'],['220',1,'Алые розы с бусинами'],
 ['053',3,'Сиреневая сумочка'],['361',1,'Розы в пудровой бумаге'],['440',4,'Хвоя в стаканчике'],
 ['062',1,'Вишнёвые розы'],['222',1,'Альстромерии'],['363',4,'Ёлка с апельсинами','По высоте и декору'],
 ['287',1,'Букет в голубом'],['445',1,'Разноцветные розы'],['366',4,'Ёлка с ягодами','По высоте и декору'],
 ['073',1,'Розы в золотой бумаге']
];
let type=0,limit=6;
const filters=document.querySelector('.filters');
types.forEach((text,i)=>{
  const button=document.createElement('button');
  button.textContent=text;
  button.onclick=()=>{type=i;limit=6;render()};
  filters.append(button);
});
function render(){
  [...filters.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===type));
  const items=goods.filter(row=>!type||row[1]===type);
  $('goods').innerHTML=items.slice(0,limit).map(([id,t,title,cost])=>
    '<button class="product" data-order="'+id+'"><img alt="" src="img/'+id+'.webp"><strong>'+title+'</strong><small>'+(cost||'Уточнить стоимость')+'</small></button>').join('');
  $('more').hidden=items.length<=limit;
}
$('more').onclick=()=>{const from=limit;limit+=6;render();$('goods').children[from]?.focus({preventScroll:true})};
render();

const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Yekaterinburg'}).format(new Date());
$('day').min=today;
$('holiday').hidden=today>'2027-01-03';
const deal=today<'2027-01-15';
if(!deal)$('offer').textContent='Выберите количество и любимый оттенок. Флорист уточнит стоимость и наличие.';
if(today>'2027-03-08'){
  $('spring').hidden=true;
  document.querySelector('a[href="#spring"]').hidden=true;
}
function estimate(){
 const n=Number($('qty').value);
 const ok=Number.isInteger(n)&&n>=1&&n<=9999;
 $('total').textContent=ok?(deal?n+' × 150 ₽ = '+(n*150).toLocaleString('ru-RU')+' ₽':'По запросу'):'Введите от 1 до 9 999';
 return ok;
}
$('qty').oninput=estimate;estimate();

const form=$('request'), modal=$('order'), error=$('error');
let current='',item='',info='',busy=false;
function openOrder(id){
 if(busy)return;
 const flowers=id==='tulip';
 if(flowers&&!estimate()){$('qty').focus();return}
 if(current!==id){
   $('wish').value='';
   $('day').value=flowers?'2027-03-08':'';
   $('extra').selectedIndex=0;
 }
 current=id;
 const product=goods.find(row=>row[0]===id);
 item=flowers?'Тюльпаны к 8 Марта':product?.[2]||'Свой букет';
 info=flowers?$('qty').value+' шт. · '+$('shade').value+' · '+$('total').textContent:
   ['363','366'].includes(id)?'30–40 см от 2 000 до 3 000 ₽, 50–60 см от 3 800 до 7 000 ₽. Укажите высоту в пожеланиях.':
   product?.[3]||'Состав и стоимость уточнит флорист.';
 $('nameOf').textContent=item;
 $('description').textContent=info;
 document.querySelector('.chosen .frame')?.remove();
 $('photo').hidden=id==='432';
 if(id==='432'){
   const clone=document.querySelector('#portrait .frame').cloneNode(true);
   clone.querySelector('span').id='mini';
   clone.querySelector('span').style.cssText='';
   $('photo').after(clone);
 }
 $('photo').src='img/'+(product?id:'flower')+'.webp';
 $('photo').alt=product?item:'';
 $('card').value=personalized||id==='432'?clean(greeting.value):'';
 write();
 $('card').oninput=()=>{personalized=true;greeting.value=$('card').value;write()};
 form.hidden=false;$('thanks').hidden=true;error.textContent='';
 modal.showModal();modal.scrollTop=0;
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-order]');
 if(target)openOrder(target.dataset.order);
});
function closeOrder(){if(!busy)modal.close()}
document.querySelector('.close').onclick=$('back').onclick=closeOrder;
modal.onclick=e=>{if(e.target===modal)closeOrder()};
modal.onclose=()=>{
 if(!$('thanks').hidden){
   personalized=false;
   greeting.value=sample;
   write();
 }
};
modal.oncancel=e=>{if(busy)e.preventDefault()};
function problem(id,text){
 error.textContent=text;$(id).focus();
}
form.onsubmit=async e=>{
 e.preventDefault();
 if(busy)return;
 const name=clean($('person').value),phone=clean($('phone').value),date=$('day').value;
 if(!/\p{L}/u.test(name))return problem('person','Введите имя.');
 if(!/^\+?[\d\s()-]+$/.test(phone)||!/^[78]\d{10}$/.test(phone.replace(/\D/g,'')))return problem('phone','Укажите 11 цифр телефона, начиная с 7 или 8.');
 if(!$('day').validity.valid||date&&date<today)return problem('day','Укажите сегодняшнюю или будущую дату.');
 const details=['Макет edel-flowers74',item,goods.some(x=>x[0]===current)?'Фото 457239'+current:'',info,$('how').value,date&&date.split('-').reverse().join('.'),$('extra').value,clean($('card').value)&&'Открытка «'+clean($('card').value)+'»'].filter(Boolean).join(', ');
 const body=JSON.stringify({site:location.hostname,name,phone,details,comment:clean($('wish').value),website:form.elements.website.value});
 busy=true;error.textContent='';
 const send=$('send');send.textContent='Отправляем…';
 for(const el of form.elements)el.disabled=true;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
 try{
   const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body,signal:controller.signal});
   if(!res.ok||!(await res.json()).ok)throw Error();
   form.reset();form.hidden=true;$('thanks').hidden=false;current='';
   $('back').focus();
 }catch{
   error.innerHTML='Отправка не подтверждена. Данные сохранены в форме. Телефон лавки <a href="tel:+79220190510">+7 922 019-05-10</a>.';
 }finally{
   clearTimeout(timer);busy=false;send.textContent='Отправить заявку';
   for(const el of form.elements)el.disabled=false;
 }
};
