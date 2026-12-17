  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $ = s=>document.querySelector(s)
const products=[
 ['cone','Шишка','Шоколадный мусс, бисквит, карамель и цельный фундук.',350],
 ['citrus','Мандаринка','Под тонкой оранжевой оболочкой нежный мусс и сочная цитрусовая серединка.',300],
 ['tree','Бенто «Ёлочка»','Сливочно-шоколадный мусс с мандариновой начинкой. Вес 550–600 г.',950],
 ['box','Коробка ассорти','Семь корпусных пирожных. На фото мандарин, голубика, манго, малина, банан, сыр и кофейное зерно. Другие пожелания по составу оставьте в заявке.',1850]
].map(([id,name,desc,price])=>({id,name,desc,price,qty:0}))
const stars=document.createElement('div')
stars.className='stars'
stars.ariaHidden=true
for(let i=0;i<110;i++){
 const dot=document.createElement('i')
 dot.style.cssText='left:'+((i*73.61)%100)+'%;top:'+((i*i*17.27)%100)+'%;width:'+(1+i%3)+'px;aspect-ratio:1;opacity:'+(0.22+(i%6)/10)
 stars.append(dot)
}
$('.hero').prepend(stars)
function showCut(img,p,cut){
 img.src='img/'+p.id+(cut?'-cut':'')+'.webp'
 img.alt=p.name+(cut?' в разрезе':'')
 img.classList.toggle('inside',cut)
}
$('.reveal').onclick=e=>{
 const cut=e.target.ariaPressed!=='true'
 e.target.ariaPressed=String(cut)
 e.target.textContent=cut?'Целиком':'Что внутри?'
 document.querySelectorAll('.orb img').forEach((img,i)=>showCut(img,products[i],cut))
}
const cart=$('#cart'),form=$('form'),floating=$('.floating')
const dateInput=form.elements.day
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Yekaterinburg'})
dateInput.min=today()
products.forEach(p=>{
 const el=document.createElement('article')
 el.className=p.id
 const image='<img src="img/'+p.id+'.webp" alt="'+p.name+'">'
 el.innerHTML=(p.id==='box'?image:'<button class="photo" aria-pressed="false">'+image+'<span>В разрезе</span></button>')+
 '<div class="info"><h3>'+p.name+'</h3><p>'+p.desc+'</p><div class="line"><strong>'+p.price.toLocaleString('ru')+' ₽</strong><div class="step"><button disabled aria-label="Убрать, '+p.name+'">−</button><output>0</output><button aria-label="Добавить, '+p.name+'">+</button></div></div></div>'
 const photo=el.querySelector('.photo')
 if(photo)photo.onclick=()=>{
  const cut=photo.ariaPressed!=='true'
  photo.ariaPressed=String(cut)
  showCut(photo.querySelector('img'),p,cut)
  photo.querySelector('span').textContent=cut?'Целиком':'В разрезе'
 }
 const [minus,plus]=el.querySelectorAll('.step button')
 function set(n){
  p.qty=n
  el.querySelector('output').value=n
  minus.disabled=!n
  refresh()
 }
 minus.onclick=()=>set(p.qty-1)
 plus.onclick=()=>set(p.qty+1)
 $('#items').append(el)
})
const picked=()=>products.filter(p=>p.qty)
const amount=()=>products.reduce((n,p)=>n+p.qty,0)
function refresh(){
 $('#count').textContent=amount()
 floating.hidden=!amount()
 floating.textContent='Мой набор ('+amount()+')  ·  К заявке'
}
function openCart(){
 $('#heading').textContent='Мой набор'
 $('#sent').hidden=true
 $('#summary').replaceChildren()
 for(const p of picked()){
  const row=document.createElement('div')
  row.className='summaryRow'
  row.innerHTML='<span>'+p.name+'</span><span>× '+p.qty+'</span>'
  $('#summary').append(row)
 }
 form.hidden=!amount()
 if(!amount())$('#summary').textContent='Выберите десерты и добавьте их кнопкой «+».'
 $('.back').hidden=false
 $('.back').textContent=amount()?'Изменить состав':'Выбрать десерты'
 cart.showModal()
 cart.scrollTop=0
}
$('.basket').onclick=$('.order').onclick=floating.onclick=openCart
$('.close').onclick=()=>cart.close()
$('.back').onclick=()=>{cart.close();$('#collection').scrollIntoView()}
$('#fallback a').onclick=()=>cart.close()
const clean=s=>s.trim().replace(/[\r\n\u2028\u2029]+/g,', ')
form.oninput=()=>{$('#error').textContent=''}
form.onsubmit=async e=>{
 e.preventDefault()
 const f=form.elements,btn=form.querySelector('button'),err=$('#error')
 if(btn.disabled||!amount()||f.website.value)return
 const fail=(field,msg)=>{err.textContent=msg;field.focus()}
 $('#fallback').hidden=true
 err.textContent=''
 if(!dateInput.value||dateInput.value<today()||!dateInput.validity.valid)return fail(dateInput,'Выберите сегодняшнюю или будущую дату')
 if(!/\p{L}.*\p{L}/u.test(f.customer.value))return fail(f.customer,'Укажите имя')
 if(!/^[+\d ()-]+$/.test(f.phone.value)||!/^([78]\d{10}|\d{10})$/.test(f.phone.value.replace(/\D/g,'')))return fail(f.phone,'Проверьте номер телефона')
 if(!f.consent.checked)return fail(f.consent,'Подтвердите согласие на обработку данных')
 const details=['Макет mousse-tagil',...picked().map(p=>p.name+' × '+p.qty),'Самовывоз '+dateInput.value.split('-').reverse().join('.')].join(', ')
 const data={site:location.hostname,name:clean(f.customer.value),phone:clean(f.phone.value),details,comment:clean(f.comment.value),website:''}
 btn.textContent='Отправляем…'
 for(const field of f)field.disabled=true
 $('.close').disabled=$('.back').disabled=true
 const lock=e=>e.preventDefault()
 cart.addEventListener('cancel',lock)
 let ok=false
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(60000)})
  ok=res.ok&&(await res.json()).ok===true
 }catch{}
 cart.removeEventListener('cancel',lock)
 for(const field of f)field.disabled=false
 $('.close').disabled=$('.back').disabled=false
 btn.textContent='Отправить заявку'
 if(ok){
  form.hidden=$('.back').hidden=true
  $('#sent').hidden=false
  form.reset()
  products.forEach(p=>p.qty=0)
  document.querySelectorAll('output').forEach(o=>o.value=0)
  document.querySelectorAll('.step button:first-child').forEach(b=>b.disabled=true)
  refresh()
  $('.close').focus()
 }else{
  $('#fallback').hidden=false
  $('#fallback a').focus()
 }
}
new IntersectionObserver(([entry])=>{
 floating.style.visibility=entry.isIntersecting?'hidden':'visible'
},{rootMargin:'0px 0px -65px 0px'}).observe($('.order'))
