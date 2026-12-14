'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const works=[
[13835312,1,'Нежный букет',3500,'Розовые бутоны в тон обёртке. Ширина съедобной части 22–25 см, высота букета 45 см.'],
[13751009,2,'Нежные пионы',1800,'Два оттенка пионов и маленькие розы в круглой коробке 21 × 7 см.'],
[15730893,1,'Букет на заказ',6000,'Розовые и молочные цветы в светлой бумаге. Ширина съедобной части 35 см. Можно выбрать свои оттенки.'],
[15874006,2,'Половинки',1700,'Два вида зефирных роз в коробочке в форме сердца.'],
[13862483,1,'Гортензии',2500,'Голубые и сиреневые гортензии. Ширина съедобной части 20–22 см. За доплату можно собрать букет побольше.'],
[13900751,2,'Пионы микс',1800,'Пионы в персиковых и сливочных тонах. Коробочка с окошком 21 × 7 см.'],
[13802968,1,'Яркий букет',4500,'Красные и белые пионы с нежно-розовой гортензией. Ширина съедобной части 28–30 см, высота букета 45–50 см.'],
[13802971,2,'Яркая коробочка',1500,'Красный пион с бутонами, роза и гортензия в коробочке 18 × 6 см.'],
[15954385,1,'Букет тюльпанов',4000,'Маленькие и средние тюльпаны. Ширина съедобной части 35 см. Можно поменять цвет или собрать букет поменьше.'],
[15873980,2,'Романтик',1600,'Белые зефирные розы в коробке в форме сердца.'],
[15876425,1,'Кремовые пионы',4200,'Кремовые бутоны с тёмной зеленью на стеблях, перевязанных атласной лентой.'],
[13742866,2,'Пионы и розы',1500,'Розовые пионы и белые розы. Коробочка с окошком 18 × 6 см.'],
[14147643,1,'Белый букет',6000,'Белые цветы с зелёными акцентами. Размер 30 × 45 см.'],
[13742780,2,'Нежная коробочка',1500,'Цветы пастельных оттенков в коробочке с прозрачным окошком 18 × 6 см.'],
[13899124,1,'Пионы и хризантемы',3500,'Зефирные пионы, хризантемы и розы. Ширина съедобной части 23–25 см.']
].map(([id,type,title,price,desc])=>({id,type,title,price:price.toLocaleString('ru-RU')+' ₽',desc,src:'img/m'+id+'.webp'}))
const custom={title:'Свой букет',price:'По договорённости',desc:'Укажите любимые оттенки, цветы и бюджет. На фото пример работы.',src:works[2].src}
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
for(const el of $$('.social')) el.innerHTML='<a href="https://vk.ru/zefirodannost" aria-label="ВКонтакте" target="_blank" rel="noopener">'+icon('vk')+'</a><a href="https://t.me/ZefiroDannost" aria-label="Telegram" target="_blank" rel="noopener">'+icon('tg')+'</a>'
function menu(open){
 $('#menu').classList.toggle('on',open)
 $('.menu').setAttribute('aria-expanded',open)
}
document.addEventListener('click',e=>menu(!!e.target.closest('.menu')&&!$('#menu').classList.contains('on')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#menu').classList.contains('on')){menu(false);$('.menu').focus()}})
const toggle=(selector,i)=>$$(selector).forEach((el,n)=>el.setAttribute('aria-pressed',i===n))
let featured=works[0],category=0,expanded=false
$$('.shades button').forEach((btn,i)=>btn.onclick=()=>{
 featured=works[[0,4,6][i]]
 toggle('.shades button',i)
 const photo=$('#bouquet')
 photo.src=featured.src
 photo.alt=featured.title+' из зефира'
 photo.className=['rose','lilac','berry'][i]
 $('.current span').textContent=featured.title
 $('.current b').textContent=featured.price
})
$('.current').onclick=()=>openWork(featured)
$('.custom').onclick=()=>openWork(custom)
function catalog(){
 const items=works.filter(w=>!category||w.type===category)
 const grid=$('.grid')
 grid.replaceChildren()
 for(const w of items.slice(0,expanded?items.length:8)){
  const card=document.createElement('button')
  card.className='card'
  card.innerHTML='<div><img width="360" height="480" src="'+w.src+'" alt=""></div><strong>'+w.title+'</strong><span>'+w.price+icon('arrow')+'</span>'
  card.onclick=()=>openWork(w)
  grid.append(card)
 }
 $('#catalog .more').hidden=expanded||items.length<=8
}
$$('.filters button').forEach((btn,i)=>btn.onclick=()=>{
 category=i
 expanded=false
 toggle('.filters button',i)
 catalog()
})
$('#catalog .more').onclick=()=>{expanded=true;catalog();$$('.card')[8].focus({preventScroll:true});$$('.card')[8].scrollIntoView({block:'center'})}
catalog()
const modal=$('dialog'),form=$('form'),fields=form.elements
let chosen,pending=false
function palette(){
 const show=chosen===custom||fields.palette.value==='Своя гамма'
 $('#shade').hidden=!show
 fields.colors.disabled=!show
 fields.colors.required=show
 if(!show)fields.colors.value=''
}
form.addEventListener('change',e=>{if(e.target.name==='palette')palette()})
function openWork(w){
 chosen=w
 form.reset()
 $('#err').textContent=''
 $('#sample').src=w.src
 $('#sample').alt=w===custom?'Пример индивидуального букета':w.title
 $('#title').textContent=w.title
 $('#desc').textContent=w.desc
 $('#price').textContent=w.price
 $('#tones').hidden=w===custom
 const d=new Date()
 fields.day.min=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
 palette()
 form.hidden=false
 $('#thanks').hidden=true
 modal.showModal()
 modal.scrollTop=0
}
$('.close').onclick=()=>{if(!pending)modal.close()}
modal.addEventListener('cancel',e=>{if(pending)e.preventDefault()})
modal.onclick=e=>{if(e.target===modal&&!pending)modal.close()}
$('#thanks button').onclick=()=>{modal.close();$('#catalog').scrollIntoView()}
const clean=s=>s.trim().replace(/\s+/g,' ')
const LEAD_URL = 'https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec'
form.onsubmit=async e=>{
 e.preventDefault()
 if(pending||fields.website.value)return
 const err=$('#err'),submit=$('.submit')
 const invalid=(el,msg)=>{err.textContent=msg;el.focus();el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby','err')}
 for(const el of form.elements)el.removeAttribute('aria-invalid')
 err.textContent=''
 const name=clean(fields.name.value),phone=clean(fields.phone.value),digits=phone.replace(/\D/g,'')
 if(!fields.colors.disabled&&clean(fields.colors.value).length<2)return invalid(fields.colors,'Напишите, какие оттенки вам нравятся.')
 if(!fields.day.validity.valid)return invalid(fields.day,'Проверьте дату. Выберите сегодня или более поздний день.')
 if(!/\p{L}.*\p{L}/u.test(name))return invalid(fields.name,'Введите имя, минимум две буквы.')
 if(!/^\+?[\d\s()–-]+$/.test(phone)||!/^([78])?\d{10}$/.test(digits)||/^(\d)\1{9}$/.test(digits.slice(-10)))return invalid(fields.phone,'Проверьте телефон. Нужны 10 цифр или 11 с кодом 7 или 8.')
 const date=fields.day.value.split('-').reverse().join('.')||'уточнить'
 const details=['Макет zefirodannost',chosen.title,chosen===custom?'индивидуально':'пример '+chosen.id+' за '+chosen.price,'Палитра: '+(fields.colors.disabled?'как на фото':clean(fields.colors.value)),'Дата: '+date,fields.method.value].join(', ')
 const body=JSON.stringify({site:location.hostname,name,phone,details,comment:clean(fields.comment.value),website:''})
 pending=true
 submit.disabled=true
 submit.textContent='Отправляю…'
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),22000)
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body,signal:ctrl.signal})
  if(!res.ok||!(await res.json()).ok)throw Error()
  form.hidden=true
  $('#thanks').hidden=false
  $('#thanks button').focus()
 }catch{
  err.innerHTML='Не удалось подтвердить отправку. Попробуйте ещё раз. Для заказа можно написать во ВКонтакте или <a href="tel:+79922935011">позвонить Данате</a>.'
  err.scrollIntoView({block:'nearest'})
 }finally{
  clearTimeout(timeout)
  pending=false
  submit.disabled=false
  submit.innerHTML='Отправить заявку '+icon('arrow')
 }
}
