'use strict'
const $ = s => document.querySelector(s)
const sets = [
  {photo:'two', title:'2 пряника', size:'10 × 20 см', price:460, desc:'Две пряничные открытки в длинной коробке. На одной мальчик с ёлочкой, на другой подарок с тёплыми пожеланиями.'},
  {photo:'three', title:'3 пряника', size:'15 × 15 см', price:470, desc:'В квадратной коробке одна большая открытка с воспитательницей и детьми и две маленькие с новогодними пожеланиями.'}
]
const gifts = [
  ['house','Пряничный домик','Высота 18 см','Съедобный домик с яркой черепичной крышей и атласным бантом для праздничного стола.'],
  ['paint','Пряник-раскраска','10 × 14 см','Палитра из пищевых красителей уже на прянике. Смочите кисточку в воде и раскрасьте рисунок.'],
  ['man','Человечек и снежинки','Набор за 700 ₽','Пряничный человечек высотой 15 см и семь маленьких снежинок в коробке 15 × 15 см.',700],
  ['sheep','Овечка с ёлкой','10 × 10 см','Овечка с новогодней гирляндой. Для личного поздравления можно заказать вариант с ёлочным шариком и надписью.'],
  ['money','Новогодняя купюра','14 × 7 см','Шуточный подарок друзьям или коллегам. На фото два примера пожеланий к Новому году. Заказать можно поштучно.'],
  ['rocker','Козочка-качалка','10 × 9 см','Пряник с узорами в виде деревянной игрушки. Можно подарить отдельно или добавить в подарочный бокс.']
].map(([photo,title,size,desc,price])=>({photo,title,size,desc,price}))
const money = n => new Intl.NumberFormat('ru-RU').format(n)+' ₽'
const icon = id => '<svg class="icon" aria-hidden="true"><use href="#'+id+'"/></svg>'
const picture = item => '<img src="img/'+item.photo+'.webp" alt="'+item.title+'">'
$('#pair').innerHTML = sets.map((v,i)=>`<article class="box">
<button class="photo" aria-label="Рассмотреть набор на ${v.title}">${picture(v)}<span class="magnify">${icon('zoom')}</span></button>
<h3>${v.title}</h3><p>Коробка ${v.size}</p><strong class="price">${money(v.price)}</strong>
<div class="step"><button aria-label="Убрать коробку на ${v.title}">−</button>
<input type="number" value="0" min="0" max="999" inputmode="numeric" aria-label="Количество коробок на ${v.title}">
<button aria-label="Добавить коробку на ${v.title}">+</button></div>
</article>`).join('')
$('#shelf').innerHTML=gifts.map(v=>`<button class="item">${picture(v)}<h3>${v.title}</h3><span>${v.size}</span></button>`).join('')
const counts=[...document.querySelectorAll('.step input')]
const qty=()=>counts.map(x=>Math.min(999,Math.max(0,Math.floor(+x.value||0))))
const total=()=>qty().reduce((s,n,i)=>s+n*sets[i].price,0)
function refresh(){
  $('#sum').textContent='Коробок: '+(qty()[0]+qty()[1])+' · Итого '+money(total())
  $('#hint').textContent=''
}
function add(i,n){
  counts[i].value=Math.min(999,Math.max(0,qty()[i]+n))
  refresh()
}
counts.forEach((x,i)=>{
  x.previousElementSibling.onclick=()=>add(i,-1)
  x.nextElementSibling.onclick=()=>add(i,1)
  x.oninput=()=>{if(x.value && !/^\d{1,3}$/.test(x.value))add(i,0);else refresh()}
  x.onblur=()=>add(i,0)
})
refresh()
const detail=$('#detail'),request=$('#request'),form=$('#lead'),fields=form.elements
let chosen, busy=false
function menu(open){
  $('#menu').classList.toggle('show',open)
  $('.menu').setAttribute('aria-expanded',open)
}
document.addEventListener('click',e=>menu(!!e.target.closest('.menu')&&!$('#menu').classList.contains('show')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#menu').classList.contains('show')){menu(false);$('.menu').focus()}})
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close()
  dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()})
  dialog.addEventListener('click',e=>{
    if(busy||e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)dialog.close()
  })
})
function show(v,i){
  const pair=i!==undefined
  $('#view').innerHTML=picture(v)+`<section><h2 id="product">${v.title}</h2><p>${v.desc}</p>
  <div class="price">${pair?'Коробка '+v.size+' · '+money(v.price):v.size+(v.price?'':' · Цена по запросу')}</div>
  <button class="cta">${pair?'Добавить коробку':v.price?'Оставить заявку':'Уточнить стоимость'}</button></section>`
  $('#view button').onclick=()=>{
    detail.close()
    if(pair){add(i,1);counts[i].focus({preventScroll:true});$('.total').scrollIntoView({block:'nearest'})}
    else order(v)
  }
  detail.showModal()
  detail.scrollTop=0
}
document.querySelectorAll('.photo').forEach((el,i)=>el.onclick=()=>show(sets[i],i))
document.querySelectorAll('.item').forEach((el,i)=>el.onclick=()=>show(gifts[i]))
const lines=()=>sets.map((v,i)=>qty()[i]?`${v.title} (${v.size}) × ${qty()[i]} по ${v.price} ₽`:'').filter(Boolean)
function today(){
  let d=new Date()
  return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
}
function order(v){
  if(!v&&!total()){
    $('#hint').textContent='Добавьте хотя бы одну коробку кнопкой «+».'
    counts[0].focus({preventScroll:true})
    $('#pair').scrollIntoView({block:'center'})
    return
  }
  if(chosen!==v){fields.units.value=1;fields.comment.value=''}
  chosen=v
  fields.date.min=today()
  $('#error').textContent=''
  form.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'))
  $('#units').hidden=!v
  $('#items').innerHTML=v?v.title+' · '+v.size+(v.price?'':' · Цена по запросу'):lines().join('<br>')+'<br><b>Всего '+money(total())+'</b>'
  form.hidden=false
  $('#thanks').hidden=true
  request.setAttribute('aria-labelledby','caption')
  request.showModal()
  request.scrollTop=0
}
$('#order').onclick=()=>order()
$('#thanks button').onclick=()=>request.close()
const clean=s=>s.trim().replace(/\s+/gu,' ')
function error(x,text){
  $('#error').textContent=text
  x.setAttribute('aria-invalid','true')
  x.setAttribute('aria-describedby','error')
  x.focus()
}
form.oninput=e=>{
  if(e.target.hasAttribute('aria-invalid')){
    e.target.removeAttribute('aria-invalid')
    e.target.removeAttribute('aria-describedby')
    $('#error').textContent=''
  }
}
form.onsubmit=async e=>{
  e.preventDefault()
  if(busy||fields.website.value)return
  const {name,phone,date,units,comment}=fields
  form.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'))
  if(chosen&&(!units.value||!units.validity.valid))return error(units,'Укажите целое количество от 1 до 999.')
  if(date.validity.badInput||date.value&&date.value<today())return error(date,'Выберите сегодняшнюю или будущую дату.')
  if(!/[а-яёa-z]{2}/i.test(name.value))return error(name,'Укажите имя, минимум две буквы.')
  if(!/^\+?[\d\s()\-]+$/.test(phone.value.trim())||! /^(?:[78])?[3489]\d{9}$/.test(phone.value.replace(/\D/g,'')))return error(phone,'Проверьте телефон. Пример +7 999 123-45-67.')
  const list=chosen?[chosen.title,chosen.size,'Количество '+units.value,chosen.price?'Итого '+money(chosen.price*units.value):'Уточнить стоимость']:['Для воспитателей',...lines(),$('#sum').textContent]
  const data={site:location.hostname,name:clean(name.value),phone:clean(phone.value),details:['Макет zhannasyr',...list,'Дата '+(date.value?date.value.split('-').reverse().join('.'):'по договорённости')].join(', '),comment:clean(comment.value),website:''}
  busy=true
  $('#error').textContent=''
  const submit=form.querySelector('button')
  submit.textContent='Отправляем…'
  request.querySelectorAll('button,input,textarea').forEach(x=>x.disabled=true)
  try{
    const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(24000)})
    if(!res.ok||!(await res.json()).ok)throw Error()
    form.reset()
    form.hidden=true
    $('#thanks').hidden=false
    $('#thanks h2').id='received'
    request.setAttribute('aria-labelledby','received')
    if(!chosen){counts.forEach(x=>x.value=0);refresh()}
  }catch{
    $('#error').innerHTML='Отправку не удалось подтвердить. Данные сохранены в форме. Повторите позже. Для заказа у Жанны позвоните <a href="tel:+79123324518">+7 912 332-45-18</a>.'
  }finally{
    busy=false
    request.querySelectorAll('button,input,textarea').forEach(x=>x.disabled=false)
    submit.textContent='Отправить заявку'
    if(form.hidden)$('#thanks button').focus()
    else $('#error').scrollIntoView({block:'nearest'})
  }
}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
