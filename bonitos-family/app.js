'use strict';
const products = [
  ['11091093','Бенто с надписью','Бенто','550–600 г','Торт в прозрачной коробочке. В наборе мини-открытка, свечка, десертная вилочка, праздничное оформление и пакет. Начинку и надпись согласуем к вашей дате.'],
  ['12127940','Меренговый рулет','Десерты','Вкусы в ассортименте','Нежный рулет из меренги. На фотографии — оформление с ягодами. Спросите, какие вкусы доступны к вашему празднику.'],
  ['13886846','Свадебный торт','Торты','Карта свадебных начинок','Для молодожёнов у кондитерской есть отдельная карта популярных начинок. Сообщите дату свадьбы и количество гостей, чтобы обсудить вес и оформление.'],
  ['11410226','Пирожное «Картошка»','Десерты','от 150 ₽','Батончики, эскимо, кейк-попсы или пирожное в форме настоящей картошки. Стоимость зависит от выбранного варианта.'],
  ['10633378','Бенто для двоих','Бенто','400–450 г · 1–2 порции','Торт на одну-две порции в бенто-боксе, с мини-открыткой, свечкой и десертной вилочкой. В комплекте праздничное оформление и пакет.'],
  ['13282008','Торт с вашим декором','Торты','от 1,5 кг','Классический торт на заказ с начинкой на выбор. В заявке можно указать тему, желаемый вес или количество гостей.'],
  ['13282002','Капкейки','Десерты','Вкусы в ассортименте','Порционные десерты с кремовыми шапочками. Количество, вкус и цвет оформления можно обсудить при заказе.'],
  ['11587317','Зефир','Десерты','от 6 шт.','Зефир на натуральных ингредиентах. Доступны разные вкусы, минимальный заказ — шесть штук.'],
  ['11410083','Бенто с капкейками','Бенто','Подарочный набор','Торт и капкейки в одной коробке. Выберите вкусы и добавьте в пожелания слова, которые хотите увидеть на торте.'],
  ['13372461','Чизкейк на палочке','Десерты','Фисташка и малина','Холодный порционный чизкейк на палочке со вкусом фисташки и малины.'],
  ['12127175','Праздничный торт','Торты','850–900 г','Торт в подарочной упаковке. В комплекте мини-открытка, свечка, вилочка, праздничное оформление и пакет.'],
  ['13372452','Мини-чизкейк','Десерты','Порционный формат','Чизкейк в маленьком формате. Вкусы в ассортименте, наличие можно уточнить при заказе.'],
  ['10959260','Торт в стакане','Десерты','250 г','Порционный торт в стакане весом 250 г. Кондитерская предлагает несколько вкусов.']
].map(([id,title,category,meta,description])=>({id,title,category,meta,description}));
const $=id=>document.getElementById(id);
const form=$('lead'), dialog=$('detail');
let category='Все', visible=8, selected;
function moveToForm(){
  location.hash='order';
  form.scrollIntoView({block:'start'});
  form.elements.name.focus({preventScroll:true});
}
function showProduct(product){
  selected=product;
  $('d-photo').src='img/'+product.id+'.webp';
  $('d-photo').alt=product.title;
  $('d-title').textContent=product.title;
  $('d-type').textContent=product.category;
  $('d-meta').textContent=product.meta;
  $('d-text').textContent=product.description;
  dialog.showModal();
}
function render(){
  const list=products.filter(p=>category==='Все'||p.category===category);
  $('items').replaceChildren(...list.slice(0,visible).map(p=>{
    const button=document.createElement('button');
    button.type='button';button.className='card';button.setAttribute('aria-haspopup','dialog');
    button.innerHTML='<img alt="" src="img/'+p.id+'.webp"><span class="open" aria-hidden="true">+</span><span class="caption"><strong>'+p.title+'</strong><small>'+p.meta+'</small></span>';
    button.onclick=()=>showProduct(p);
    return button;
  }));
  $('more').hidden=list.length<=visible;
  $('more').textContent='Показать ещё '+(list.length-visible);
}
for(const name of ['Все','Бенто','Торты','Десерты']){
  const b=document.createElement('button');
  b.type='button';b.textContent=name;b.setAttribute('aria-pressed',String(name===category));
  b.onclick=()=>{category=name;visible=8;for(const btn of $('filters').children)btn.setAttribute('aria-pressed',String(b===btn));render()};
  $('filters').append(b);
}
$('more').onclick=()=>{visible=products.length;render();$('items').children[8]?.focus({preventScroll:true})};
$('close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
$('choose').onclick=()=>{if(!selected)return;$('product').value=selected.title;dialog.close();moveToForm()};
for(const p of products)$('product').add(new Option(p.title,p.title));
render();
function preview(){$('preview').textContent=$('greeting').value.trim()||'Ваша надпись'}
$('greeting').addEventListener('input',preview);
for(const button of document.querySelectorAll('.suggestions button'))button.onclick=()=>{$('greeting').value=button.textContent;preview()};
$('use-note').onclick=()=>{form.elements.inscription.value=$('greeting').value.trim();moveToForm()};
const localDate=new Date();localDate.setMinutes(localDate.getMinutes()-localDate.getTimezoneOffset());form.elements.date.min=localDate.toISOString().slice(0,10);
const LEAD_URL='https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec';
const clean=s=>s.trim().replace(/\s+/g,' ');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const f=form.elements, digits=f.phone.value.replace(/\D/g,'');
  if(!/^[78]\d{10}$/.test(digits)){f.phone.setCustomValidity('Введите номер из 11 цифр с 7 или 8');f.phone.reportValidity();return}
  if(!f.name.value.trim()){f.name.setCustomValidity('Укажите имя');f.name.reportValidity();return}
  const submit=form.querySelector('[type=submit]');
  if(submit.disabled)return;
  submit.disabled=true;$('fallback').hidden=true;$('status').textContent='Отправляем…';
  const details=['Макет bonitos-family (Бонито Пастель)','Десерт: '+f.product.value,'Дата: '+f.date.value,'Получение: '+f.how.value];
  if(f.inscription.value.trim())details.push('Надпись: '+clean(f.inscription.value));
  try{
    const response=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({site:location.hostname,name:clean(f.name.value),phone:f.phone.value.trim(),details:details.join(', '),comment:clean(f.comment.value),website:f.website.value}),signal:AbortSignal.timeout(25000)});
    if(!response.ok||(await response.json()).ok!==true)throw Error('send');
    $('status').textContent='Спасибо, заявка принята!';form.reset();
  }catch{ $('status').textContent='Не удалось отправить заявку. Попробуйте ещё раз или свяжитесь с кондитерской.';$('fallback').hidden=false }
  finally{submit.disabled=false}
});
for(const f of [form.elements.phone,form.elements.name])f.addEventListener('input',()=>f.setCustomValidity(''));
const mobileNav=document.querySelector('.mobile-nav');
mobileNav.addEventListener('click',e=>{if(e.target.closest('a'))mobileNav.open=false});
document.addEventListener('click',e=>{if(mobileNav.open&&!mobileNav.contains(e.target))mobileNav.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobileNav.open){mobileNav.open=false;mobileNav.querySelector('summary').focus()}});
