'use strict'
const $ = s => document.querySelector(s)
const groups = ['Букеты','В коробке','Новый год']
const products = [
 [13784201,0,'Георгины',3000,'Розовые и кремовые георгины из зефира в зелёной упаковке.'],
 [12481927,0,'Элегантность',4000,'Пионы и розы из яблочного зефира. Диаметр по цветам 25 см.'],
 [12855579,0,'Тюльпаны',2000,'Букет из яблочного зефира диаметром 18–20 см. Оттенки тюльпанов можно выбрать.'],
 [12481541,0,'Солнечное очарование',4000,'Рыжие пионы и маленькие ромашки. Диаметр по цветам 25 см.'],
 [457240837,1,'Морозное утро',2500,'Голубая гортензия и белые цветы амариллиса из яблочного зефира. Коробка диаметром 21 см.'],
 [13312551,1,'Ранункулюсы и незабудки',2000,'Цветы из яблочного зефира, ленты и открытка. Размер коробки 24 × 14 × 7 см.'],
 [13685853,1,'Цветок в коробке',750,'Один цветок или мини-композиция. Цена за одну коробочку диаметром 12 см.'],
 [12242133,1,'Пионы и клематисы',2500,'Синие клематисы и светлые пионы из зефира. Коробка диаметром 16 см.'],
 [13685763,1,'Подсолнухи',2500,'Подсолнухи из яблочного зефира в круглой коробке диаметром 21 см.'],
 [316,2,'Мини-мандарины',300,'Зефирные мандарины в небольшой коробочке 10 × 8 см.'],
 [317,2,'Овечка в куполе',400,'Одна фигурка под прозрачным куполом. Вместо овечки можно попросить ёлочку или шишку.'],
 [321,2,'Зимний цветок',500,'Белый цветок в подарочной коробке 11 × 11 см.'],
 [320,2,'Хвойная композиция',1100,'Зефирные мандарины и ёлочка в коробке 20 × 12 см.'],
 [323,2,'Зимний букет',2500,'Белые и голубые цветы со снежками в круглой коробке диаметром 21 см.']
].map(([id,group,name,price,description])=>({id,group,name,price:price.toLocaleString('ru-RU')+' ₽',description}))
const figures = {none:'Без фигурки',frog:'Лягушонок',turtle:'Черепашка'}
const arrow = '<svg aria-hidden="true"><use href="#arr"/></svg>'
const popup = $('#card'), inside = $('.inside'), grid = $('.grid')
let preferred = 'none', current = 0, pending = false
function menu(open){
 $('#burger').setAttribute('aria-expanded',open)
 $('#menu').classList.toggle('show',open)
}
$('#burger').onclick=()=>menu(!$('#menu').classList.contains('show'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function choices(parent,selected,change){
 parent.innerHTML=Object.entries(figures).map(([id,name])=>`<button type="button" class="choice" data-fig="${id}" aria-pressed="${selected===id}">${id==='none'?'':`<img alt="" src="img/${id}.webp">`}${name}</button>`).join('')
 parent.onclick=e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  for(const b of parent.children)b.setAttribute('aria-pressed',b===btn)
  change(btn.dataset.fig)
 }
}
function selectGroup(i){
 current=i
 if(i===2)preferred='none'
 Array.from($('.tabs').children).forEach((el,k)=>el.setAttribute('aria-pressed',i===k))
 $('#picked')?.remove()
 if(preferred!=='none'){
  grid.insertAdjacentHTML('beforebegin',`<div id="picked">К цветам · ${figures[preferred]} <button>Убрать</button></div>`)
  $('#picked button').onclick=()=>{preferred='none';selectGroup(i)}
 }
 grid.innerHTML=products.filter(p=>p.group===i).map(p=>`<button class="tile" data-item="${p.id}"><img src="img/${p.id}.webp" alt=""><span class="name">${p.name}</span><span class="price">${p.price} ${arrow}</span></button>`).join('')
}
$('.tabs').innerHTML=groups.map((s,i)=>`<button data-index="${i}">${s}</button>`).join('')
$('.tabs').onclick=e=>{if(e.target.matches('button'))selectGroup(+e.target.dataset.index)}
selectGroup(0)
let animal='frog'
choices($('#pick'),animal,id=>{animal=id;$('#choose').textContent=id==='none'?'Выбрать букет':'Выбрать букет для фигурки'})
$('#choose').onclick=()=>{preferred=animal;selectGroup(0);$('#collection').scrollIntoView()}
function show(content,order=false){
 popup.classList.toggle('order',order)
 inside.innerHTML=content
 if(!popup.open)popup.showModal()
 popup.scrollTop=0
 $('.close').focus({preventScroll:true})
}
$('.close').onclick=()=>{if(!pending)popup.close()}
popup.oncancel=e=>{if(pending)e.preventDefault()}
popup.onclick=e=>{if(e.target===popup&&!pending){const r=popup.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()}}
function openItem(p,figure='none'){
 const winter=p.group===2
 if(winter)figure='none'
 show(`<div class="preview"><img src="img/${p.id}.webp" alt="${p.name}"></div>
 <div class="copy"><h2 id="product">${p.name}</h2><b>${p.price}</b>
 <p>${p.description}</p>
 ${winter?'<small>Наличие на выбранную дату уточню при заказе.</small>':'<p>Добавить фигурку?</p><div class="options"></div><small>Возможность и стоимость добавления фигурки уточню отдельно.</small>'}
 <button class="btn" id="next">Перейти к заявке ${arrow}</button></div>`)
 if(!winter)choices($('.options'),figure,v=>figure=v)
 $('#next').onclick=()=>order(p,figure)
}
document.addEventListener('click',e=>{
 const item=e.target.closest('[data-item]')
 if(item)openItem(products.find(p=>p.id===Number(item.dataset.item)),item.closest('.grid')?preferred:'none')
})
$('#custom').onclick=()=>order(null,'none')
function order(p,figure){
 const title=p?p.name+' · '+p.price:'Индивидуальный заказ'
 const result=title+(figure==='none'?'':' · '+figures[figure]+' (по согласованию)')
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'})
 show(`${p?'<button class="back">← Вернуться к выбору</button>':''}
 <h2 id="product">Заявка на заказ</h2>
 <div class="summary">${p?`<img src="img/${p.id}.webp" alt="">`:''}${result}</div>
 <form novalidate>
 <label>Имя<input name="name" autocomplete="given-name" maxlength="60" required></label>
 <label>Телефон<input type="tel" name="phone" autocomplete="tel" placeholder="+7 900 000-00-00" maxlength="22" required></label>
 <label>К какой дате нужен подарок?<input type="date" name="day" min="${today}" required></label>
 <label>Пожелания<textarea name="comment" rows="2" placeholder="Цветы, оттенки, повод или доставка" maxlength="400"></textarea></label>
 <input type="hidden" name="website" autocomplete="off" tabindex="-1">
 <small>Демо-форма. Заявку получит только разработчик Леонтий. Для настоящего заказа напишите Ирине ВКонтакте.</small>
 <div role="alert"></div><button class="btn" type="submit">Отправить заявку</button>
 </form>`,true)
 if(p)$('.back').onclick=()=>openItem(p,figure)
 const form=$('form'), msg=$('[role=alert]')
 form.onsubmit=async e=>{
  e.preventDefault()
  if(pending)return
  const data=Object.fromEntries(new FormData(form))
  const clean=s=>s.trim().replace(/\s*[\r\n]+\s*/g,', ')
  const invalid=(field,text)=>{msg.textContent=text;form.elements[field].focus()}
  if(!/[а-яёa-z]{2}/i.test(data.name))return invalid('name','Укажите имя, хотя бы две буквы.')
  if(!/^[+\d\s()–-]+$/.test(data.phone)||!/^([78]?\d{10})$/.test(data.phone.replace(/\D/g,'')))return invalid('phone','Проверьте номер телефона. Например, +7 900 000-00-00.')
  if(!data.day||!form.elements.day.validity.valid)return invalid('day','Выберите сегодняшнюю или будущую дату.')
  const details='Макет zefirinka-pskov, '+result+', дата '+data.day.split('-').reverse().join('.')
  pending=true
  const submit=$('form button')
  popup.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=true)
  msg.textContent='';submit.textContent='Отправляю…'
  try{
   const response=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},signal:AbortSignal.timeout(25000),body:JSON.stringify({site:location.hostname,name:clean(data.name),phone:clean(data.phone),details,comment:clean(data.comment),website:data.website})})
   if(!response.ok||!(await response.json()).ok)throw Error()
   show('<h2 id="product">Спасибо, заявка принята!</h2><p>Тестовая заявка отправлена разработчику. Дата у Ирины не забронирована.</p>',true)
   preferred='none';selectGroup(current)
  }catch{
   msg.innerHTML='Не удалось подтвердить отправку. Попробуйте ещё раз или <a target="_blank" rel="noopener" href="https://vk.ru/im/convo/-224104387">напишите Ирине ВКонтакте</a>.'
   submit.textContent='Отправить заявку'
  }finally{pending=false;popup.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=false)}
 }
}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
