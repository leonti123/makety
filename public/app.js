'use strict'
const $=id=>document.getElementById(id)
const money=n=>n.toLocaleString('ru-RU')+' ₽'
const clean=s=>s.replace(/\s+/g,' ').trim()
const gifts=[
 ['Фруктовая сумочка',800,'около 2,5 кг','Гранат, виноград, мандарины, киви, яблоки и груши. Цвет сумочки можно обсудить.',266,1],
 ['Корзинка с ананасом',1100,'около 2,4 кг','Сочный ананас, виноград, яблоки, груши, киви и мандарины.',269,1],
 ['Корзина с орехами',1850,'вес уточним','Ананас, яблоки, груши, хурма, киви, мандарины и грецкие орехи.',239],
 ['Новогодняя сумочка',1500,'2–2,5 кг','Фруктовый микс с гирляндой, праздничным декором, открыткой и конвертом.',0,1],
 ['Тропическая корзинка',1800,'вес уточним','Питахайя, маракуйя, мангостан, авокадо, манго, кумкват, мандарины и киви.'],
 ['Большая корзина',4500,'около 9 кг','Для всей семьи. Ананас, манго, гранат, виноград, цитрусовые, грецкие орехи и другие плоды.',0,2],
 ['Букет из мандаринов',1490,'вес уточним','Сладкие мандарины в подарочной упаковке. Уточним, можно ли повторить букет к вашей дате.']
].map(([name,price,unit,desc,img,weight],id)=>({name,price,unit,desc,img,weight,id,gift:true}))
const stock=[
 ['Клубника',550,'около 300 г',1,256],['Манго',550,'корзинка, около 5 шт.',1,274],['Ананас Golden',400,'1 шт.',1,121],
 ['Голубика',200,'100 г'],['Виноград Шайн Мускат',350,'упаковка 800 г – 1 кг'],['Киви из Ирана',250,'корзинка'],['Мандарины Листочек',150,'1 кг'],['Гранат из Азербайджана',100,'1 шт.'],['Финики в шоколаде',350,'упаковка',3],
 ['Гранатовый сок',350,'1 л, стекло',4],['Фисташки солёные',800,'500 г',3],['Хурма Шиш-бурун',150,'1 кг'],['Манго поштучно',200,'1 шт.'],['Виноград кишмиш',250,'1 кг'],['Авокадо',100,'1 шт.'],['Ананас из Вьетнама',200,'1 шт.'],['Питахайя',200,'1 шт.'],['Кокос питьевой',500,'1 шт.'],['Кокос',500,'1 шт.'],['Мангостан',100,'1 шт.'],['Помело молочный',600,'1 шт.'],['Арбуз из Бразилии',500,'1 шт.'],['Гранат с мягкой косточкой',250,'1 шт.'],['Гранат с косточкой',250,'1 шт.'],['Лимон',50,'1 шт.'],['Лайм',50,'1 шт.'],['Груши Дюшес',250,'1 кг'],['Яблоки Зимний банан',1300,'ящик 8–9 кг'],['Яблоки Гала',0,'цена за кг по запросу'],['Яблоки Венгерка',0,'фасовка по запросу'],['Хурма Ромашка',0,'самовывоз от 2 кг, доставка ящиком'],['Мандарины Бэбики',0,'фасовка по запросу'],['Апельсины',300,'2 кг, по 150 ₽ за кг'],['Мандарины из Абхазии',750,'5 кг, по 150 ₽ за кг'],
 ['Тыква Улыбка',70,'1 кг',2],['Картофель Гала',0,'45 ₽ за кг, сетка от 30 кг',2],['Картофель красный',0,'45 ₽ за кг, сетка 30–33 кг',2],
 ['Финики Бэбики',350,'упаковка',3],['Кокосовое желе',300,'упаковка',3],['Финики из Ирана',250,'500 г',3],['Грецкие орехи',250,'1 кг',3],['Арахис в шоколаде',300,'1 кг',3],['Семечки для жарки',250,'1 кг',3],['Гранатовый соус',250,'330 г, стекло',4],
 ['Маракуйя',0,'по запросу'],['Кумкват',0,'по запросу'],['Дыня',0,'по запросу'],['Грейпфрут',0,'по запросу'],['Помело красный',0,'по запросу'],['Помело медовый',0,'по запросу'],['Морковь',0,'от 2 кг',2],['Пахлава',0,'по запросу',3]
].map(([name,price,unit,cat=1,img],i)=>({name,price,unit,cat,img,id:i+gifts.length}))
const items=gifts.concat(stock)
const whiteBag=items.length
items.push({...gifts[0],name:'Сумочка, белая',id:whiteBag,img:107})
items[0]={...gifts[0],name:'Сумочка, розовая'}
const photos=[[270,$('heroPic').alt],[266,'Розовая сумочка с фруктами и открыткой'],[268,'Корзина с грецкими орехами и розовым бантом'],[267,'Плетёные корзины с фруктами и персиковыми лентами']]
let slide=0,expanded=false,busy=false
const cart=new Map(), modal=$('modal')
function roll(d){
 slide=(slide+d+photos.length)%photos.length
 document.querySelector(".feature").dataset.slide=slide
 $('heroPic').src='img/'+photos[slide][0]+'.webp'
 $('heroPic').alt=photos[slide][1]
 $('heroPic').style.objectPosition=slide===0?'50% 73%':'center'
 $('heroPic').style.objectFit=slide===0?'cover':'contain'
 $('position').textContent=(slide+1)+' / '+photos.length
}
$('prev').onclick=()=>roll(-1)
$('next').onclick=()=>roll(1)
function menu(open){$('menu').setAttribute('aria-expanded',open);$('nav').classList.toggle('open',open)}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function cost(p){return p.price?money(p.price):'Уточнить'}
const add='<span class="plus" aria-hidden="true">+</span>'
function tile(p){
 const tag='<span class="tag">'+p.unit+'</span>'
 return '<button class="tile '+(p.img?'':'compact')+'" data-id="'+p.id+'">'+(p.img?'<img src="img/'+p.img+'.webp" alt="">':'')+
 '<span class="body">'+(p.gift?tag:'')+'<span class="title">'+p.name+'</span><span class="desc">'+(p.desc||p.unit)+'</span><span class="add">'+cost(p)+add+'</span></span></button>'
}
function filter(){
 const max=+$('budget').value,w=+$('weight').value
 const list=gifts.filter(p=>(!max||p.price<=max)&&(!w||p.weight===w))
 $('giftGrid').innerHTML=list.map(tile).join('')||'<div class="empty">С таким весом и бюджетом подарков нет.<button id="reset" class="outline">Сбросить фильтры</button></div>'
 if($('reset'))$('reset').onclick=()=>{$('weight').value=$('budget').value='0';filter()}
}
$('weight').onchange=$('budget').onchange=filter
filter()
$('fresh').innerHTML=stock.slice(0,3).map(tile).join('')
function market(){
 const q=clean($('search').value).toLowerCase().replaceAll('ё','е'),cat=$('category').selectedIndex
 const list=stock.filter(p=>(!cat||p.cat===cat)&&p.name.toLowerCase().replaceAll('ё','е').includes(q))
 const plain=!q&&!cat
 $('fresh').hidden=!plain
 const shown=list.slice(plain?3:0)
 $('all').hidden=shown.length<=6
 $('all').textContent=expanded?'Свернуть список':'Показать ещё '+(shown.length-6)
 $('goods').innerHTML=shown.slice(0,expanded?undefined:6).map(p=>'<button class="line" data-id="'+p.id+'"><span>'+p.name+'<small>'+p.unit+'</small></span><strong>'+cost(p)+'</strong>'+add+'</button>').join('')||'<p>Ничего не нашлось. Измените запрос или категорию.</p>'
}
$('all').onclick=()=>{expanded=!expanded;market();if(!expanded)$('market').scrollIntoView()}
$('search').oninput=$('category').onchange=()=>{expanded=false;market()}
market()
function note(v){
 $('note').value=$('cardText').value=v
 $('length').textContent=v.length+' / 120'
 $('mini').hidden=!clean(v)
 $('mini').textContent=clean(v)
 $('preview').textContent=clean(v)||'Пусть каждый день будет сладким!'
}
$('note').oninput=$('cardText').oninput=e=>note(e.target.value)
$('reviews').innerHTML=[
 ['Ирина','Большой ассортимент свежих фруктов, качественных орехов. Цены приемлемые, арбузы очень вкусные, яблоки сочные, мандарины мягкие и сладкие.'],
 ['Диана','Покупали инжир, виноград, мандарины и яблоки — всё просто восторг! Фрукты сочные, сладкие и качественные, всё очень понравилось.'],
 ['Евгения','Прекрасные овощи и фрукты, спелые и очень сладкие. Сегодня очередной раз приобрела товар. Все качественно. Спасибо.']
].map(([n,t])=>'<blockquote class="quote">«'+t+'»<b>'+n+'</b></blockquote>').join('')
function show(product){
 $('product').hidden=!product
 $('checkout').hidden=product
 modal.setAttribute('aria-labelledby',product?'modalName':'orderTitle')
 if(!modal.open)modal.showModal()
 $('close').focus({preventScroll:true})
 modal.scrollTop=0
}
function item(p){
 $('product').innerHTML='<h2 id="modalName">'+p.name+'</h2>'+(p.img?'<img src="img/'+p.img+'.webp" alt="'+p.name+'">':'')+
 (p.id===0?'<button id="another" class="second">Показать белую сумочку</button>':'')+'<div class="price">'+(p.price?cost(p):'Цена по запросу')+' · '+p.unit+'</div><p>'+(p.desc||'Наличие и дату получения подтвердим при заказе.')+'</p>'+
 (p.gift?'<p>Оформление и состав зависят от сезона. Укажите пожелания и текст открытки в заказе.</p>':'')+
 '<button id="put" class="btn">Добавить в заказ</button>'
 if($('another'))$('another').onclick=()=>{
  const img=$('product').querySelector('img')
  $('another').textContent=img.src.endsWith('266.webp')?'Показать розовую сумочку':'Показать белую сумочку'
  $('modalName').textContent=img.src.endsWith('266.webp')?'Сумочка, белая':'Сумочка, розовая'
  img.alt=$('modalName').textContent
  img.src=img.src.endsWith('266.webp')?'img/107.webp':'img/266.webp'
 }
 $('put').onclick=()=>{
  change(p.id===0&&$('product').querySelector('img').src.endsWith('107.webp')?whiteBag:p.id,1);show(false)
 }
 show(true)
}
document.querySelector('main').addEventListener('click',e=>{
 const target=e.target.closest('[data-id]')
 if(target)item(items[+target.dataset.id])
})
function change(id,by){
 if(busy)return
 const n=(cart.get(id)||0)+by
 if(n>0)cart.set(id,n);else {cart.delete(id);}
 render()
}
function entries(){return [...cart].map(([id,n])=>[items[id],n])}
function total(){return entries().reduce((s,[p,n])=>s+p.price*n,0)}
function render(){
 $('count').textContent=[...cart.values()].reduce((a,b)=>a+b,0)
 $('form').hidden=!cart.size
 $('withNote').hidden=!entries().some(([p])=>p.gift)
 $("checkNote").textContent=$("withNote").hidden?"Выбрать подарок":"К заказу"
 $('orderTitle').textContent='Ваш заказ'
 $('lines').innerHTML=entries().map(([p,n])=>'<div class="line"><div>'+p.name+'<small>'+p.unit+'</small></div><strong>'+(p.price?money(p.price*n):'Уточнить')+'</strong><div class="counter"><button aria-label="Уменьшить количество, '+p.name+'" data-minus="'+p.id+'">−</button><span>'+n+'</span><button aria-label="Увеличить количество, '+p.name+'" data-plus="'+p.id+'">+</button></div></div>').join('')||'<p class="empty">Пока пусто. <a href="#gifts">Выберите подарок</a> или <a href="#market">посмотрите привоз</a>.</p>'
 $('sum').innerHTML=(total()?'Предварительно '+money(total()):'Сумму уточним')+'<small>Без доставки'+(entries().some(([p])=>!p.price)?' и позиций по запросу':'')+'. Окончательную сумму подтвердим отдельно.</small>'
}
$('lines').onclick=e=>{
 const b=e.target.dataset
 if(b.plus||b.minus){
  change(+(b.plus||b.minus),b.plus?1:-1)
  $('lines').querySelector('[data-'+(b.plus?'plus':'minus')+'="'+(b.plus||b.minus)+'"]')?.focus({preventScroll:true})
 }
}
$('cart').onclick=()=>{render();show(false)}
$('close').onclick=()=>{if(!busy)modal.close()}
modal.oncancel=e=>{if(busy)e.preventDefault()}
modal.onclick=e=>{
 if(busy){if(e.target.closest('a'))e.preventDefault();return}
 if(e.target===modal||e.target.closest('a[href^="#"]'))modal.close()
}
const dates=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Yekaterinburg'})
$('date').min=dates.format(new Date())
function method(){
 const del=$('method').selectedIndex===1
 $('where').hidden=del
 $('townField').hidden=!del
 if(!del)$('town').value=''
}
$('method').onchange=method
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
$('form').onsubmit=async e=>{
 e.preventDefault()
 if(busy||!cart.size)return
 const name=clean($('client').value),phone=clean($('tel').value),date=$('date').value,del=$('method').selectedIndex===1,town=clean($('town').value)
 const err=(id,t)=>{$('error').textContent=t;$(id).focus()}
 $('fallback').hidden=true
 if(!date||date<dates.format(new Date()))return err('date','Выберите сегодняшнюю или будущую дату')
 if(del&&town.length<2)return err('town','Укажите населённый пункт')
 if(name.length<2||!/[а-яёa-z]/i.test(name))return err('client','Укажите имя')
 if(!/^[+\d\s()-]+$/.test(phone)||! /^[78]\d{10}$/.test(phone.replace(/\D/g,'')))return err('tel','Проверьте телефон. Нужны 11 цифр с 7 или 8')
 if(!$('consent').checked)return err('consent','Подтвердите согласие')
 const card=$('withNote').hidden?'':clean($('note').value)
 const details=['Макет freshsezon59',...entries().map(([p,n])=>p.name+' ('+p.unit+') × '+n+' — '+(p.price?money(p.price*n):'по запросу')),total()?'Рассчитано '+money(total()):'Цена по запросу',card&&'Открытка — '+card, date.split('-').reverse().join('.'),del?'Доставка в '+town:'Самовывоз, Карпинского, 136'].filter(Boolean).join(', ')
 const data={site:location.hostname,name,phone,details,comment:clean($('comment').value),website:$('form').elements.website.value}
 $('error').textContent=''
 busy=true
 $('submit').textContent='Отправляем…'
 modal.querySelectorAll('button,input,textarea,select').forEach(el=>el.disabled=true)
 let ok=false
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(25000)})
  ok=res.ok&&(await res.json()).ok===true
 }catch{}
 busy=false
 modal.querySelectorAll('button,input,textarea,select').forEach(el=>el.disabled=false)
 $('submit').textContent='Отправить заявку'
 if(!ok){$('fallback').hidden=false;$('fallback').scrollIntoView({block:'nearest'});return}
 cart.clear()
 $('form').reset();method();note('');render()
 $('orderTitle').textContent='Спасибо, заявка принята!'
 $('lines').innerHTML='<p>Тестовая заявка отправлена Леонтию. Магазин её не получит.</p>'
 modal.scrollTop=0
}
$('checkNote').onclick=()=>{
 if(!entries().some(([p])=>p.gift)){
  $('gifts').scrollIntoView()
  $('budget').focus({preventScroll:true})
 }else $('cart').click()
}
