  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $ = s=>document.querySelector(s)
const products=[
 ['cone','Шишка','Шоколадный мусс, бисквит, карамель и цельный фундук.',350],
 ['citrus','Мандаринка','Под тонкой оранжевой оболочкой нежный мусс и сочная цитрусовая серединка.',300],
 ['tree','Бенто «Ёлочка»','Сливочно-шоколадный мусс с мандариновой начинкой. Вес 550–600 г.',950],
 ['box','Коробка ассорти','',1850],
 ['snickers','Торт «Сникерс»'],
 ['ferrero','Торт «Ферреро Роше»']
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
const flavors=[
 ['Кофейное зерно','Кофейный мусс и печенье савоярди под хрустящим бельгийским шоколадом.', '68 213 160 160','M100 309C94 270 113 228 146 228C177 224 198 263 196 292Q191 351 158 358Q109 358 100 309Z'],
 ['Сыр','Пирожное в форме кусочка сыра.', '189 186 162 162','M210 219Q209 201 239 204Q253 214 266 204Q334 201 330 231Q327 253 300 288L283 318Q272 333 250 328Q232 335 226 299Z'],
 ['Мандарин','Нежный мусс с цитрусовой серединкой.', '338 200 155 155','M356 287C350 244 383 219 419 219C451 215 482 246 482 280Q481 323 414 335Q367 331 356 287Z'],
 ['Голубика','Муссовое пирожное в форме ягоды голубики.', '167 318 186 186','M181 416C181 364 217 336 257 336C304 333 337 370 337 416Q331 465 287 476Q232 496 200 455Q184 440 181 416Z'],
 ['Манго','Мусс манго-маракуйя, манговая начинка и хрустящий шоколад.', '345 330 214 214','M382 440C376 383 403 345 458 346C541 347 559 463 481 508Q420 545 392 518Q379 490 382 440Z'],
 ['Банан','Сливочный мусс, карамелизированный банан и бельгийский шоколад.', '4 414 252 252','M167 437C145 499 143 543 175 599Q204 646 173 653C101 669 56 577 76 510Q92 451 134 432Q170 420 167 437Z'],
 ['Малина','Малиновый мусс и начинка из малины под бельгийским шоколадом.', '195 461 228 228','M220 570Q227 510 269 491Q292 471 324 483C379 505 409 563 396 622Q391 658 324 669Q277 667 238 634Q216 611 220 570Z']
]
const initial=flavors.map((_,i)=>i)
let contents=[...initial], active=0
const defs=document.createElementNS('http://www.w3.org/2000/svg','defs')
defs.innerHTML=flavors.map(([, ,view,path],i)=>'<clipPath id="cut'+i+'"><path d="'+path+'"/></clipPath>').join('')
$('.icons').append(defs)
function sweet(i){
 return '<svg aria-hidden="true" viewBox="'+flavors[i][2]+'"><image href="img/box.webp" width="540" height="720" clip-path="url(#cut'+i+')"/></svg>'
}
const counts=()=>initial.map(i=>contents.filter(v=>i===v).length)
const assortment=()=>counts().map((n,i)=>n?flavors[i][0]+' × '+n:'').filter(Boolean).join(', ')
function renderBox(){
 const totals=counts()
 for(const i of initial){
  const spot=$('#tray').children[i],choice=$('#flavors').children[i]
  spot.innerHTML=sweet(contents[i])
  spot.ariaLabel='Место '+(i+1)+', '+flavors[contents[i]][0]
  spot.ariaPressed=String(i===active)
  choice.ariaPressed=String(i===contents[active])
  choice.querySelector('b').textContent=totals[i]||''
 }
 $('#recipe').textContent=flavors[contents[active]][1]
 $('.restore').disabled=contents.every((v,i)=>i===v)
}
flavors.forEach(([name],i)=>{
 const slot=document.createElement('button')
 slot.onclick=()=>{active=i;renderBox()}
 $('#tray').append(slot)
 const choice=document.createElement('button')
 choice.innerHTML=sweet(i)+'<span>'+name+'</span><b></b>'
 choice.onclick=()=>{contents[active]=i;renderBox()}
 $('#flavors').append(choice)
})
const example=document.createElement('button')
example.className='example'
example.innerHTML='<img src="img/box.webp" alt=""><span>Фото набора</span>'
example.onclick=()=>$('#example').showModal()
$('#flavors').append(example)
$('.closeExample').onclick=()=>$('#example').close()
$('.restore').onclick=()=>{contents=[...initial];active=0;renderBox()}
renderBox()
const gift={id:'giftOrder',name:'Подбор подарков',qty:0}
const pieces=$('#pieces'),budget=$('#budget'),recipient=$('#recipient')
const money=n=>n.toLocaleString('ru')+' ₽'
function giftDetails(){
 return [pieces.value+' шт.', 'до '+money(+budget.value)+' за подарок','всего до '+money(pieces.value*budget.value),recipient.value.trim()].filter(Boolean).join(', ')
}
function estimate(){
 const ok=[pieces,budget].every(el=>el.value && el.validity.valid)
 $('#estimate').textContent=ok?'Общий бюджет до '+money(pieces.value*budget.value):''
 if(gift.qty && !ok)toggleGift(false)
}
function toggleGift(on){
 gift.qty=Number(on)
 $('.removeGift').hidden=!on
 $('.requestGift').textContent=on?'К заявке с подбором':'Попросить подобрать подарки'
 refresh()
}
pieces.oninput=budget.oninput=estimate
$('.requestGift').onclick=()=>{
 for(const el of [pieces,budget]){
  el.required=true
  if(!el.reportValidity())return
 }
 toggleGift(true)
 openCart()
}
$('.removeGift').onclick=()=>toggleGift(false)

products.forEach(p=>{
 const el=document.createElement('article')
 el.className=p.id
 const image='<img src="img/'+p.id+'.webp" alt="'+p.name+'">'
 const target=p.id==='box'?$('#boxStep'):el
 const step='<div class="step"><button disabled aria-label="Убрать, '+p.name+'">−</button><output>0</output><button aria-label="Добавить, '+p.name+'">+</button></div>'
 if(p.id==='box')target.innerHTML=step
 else{
  const face=p.desc?'<button class="photo" aria-pressed="false">'+image+'<span>В разрезе</span></button>':image
  const price=p.price?money(p.price):'По запросу'
  el.innerHTML=face+'<div class="info"><h3>'+p.name+'</h3>'+(p.desc?'<p>'+p.desc+'</p>':'')+'<div class="line"><strong>'+price+'</strong>'+step+'</div></div>'
  $(p.desc?'#items':'#cakeList').append(el)
 }
 const photo=el.querySelector('.photo')
 if(photo)photo.onclick=()=>{
  const cut=photo.ariaPressed!=='true'
  photo.ariaPressed=String(cut)
  showCut(photo.querySelector('img'),p,cut)
  photo.querySelector('span').textContent=cut?'Целиком':'В разрезе'
 }
 const [minus,plus]=target.querySelectorAll('.step button')
 p.set=n=>{
  p.qty=n
  target.querySelector('output').value=n
  if(p.id==='box'){
   $('.addBox').hidden=!!n
   target.hidden=!n
   $('.terms').textContent=(n?'Все коробки одинаковые. ':'')+'Стоимость с заменами уточнит Татьяна.'
  }
  minus.disabled=!n
  plus.disabled=n>=999
  refresh()
 }
 minus.onclick=()=>p.set(p.qty-1)
 plus.onclick=()=>p.set(p.qty+1)
})
$('.addBox').onclick=()=>{
 products.find(p=>p.id==='box').set(1)
 $('#boxStep button:last-child').focus({preventScroll:true})
}
const picked=()=>[...products,gift].filter(p=>p.qty)
const amount=()=>picked().reduce((n,p)=>n+p.qty,0)
const extra=p=>p===gift?giftDetails():p.id==='box'?'В каждой коробке — '+assortment():''
const label=p=>p===gift?p.name:p.name+' × '+p.qty
function refresh(){
 $('#count').textContent=amount()
 floating.hidden=!amount()
 byBox.hidden=!amount()
 positionBasket()
 byBox.textContent=floating.textContent='Мой набор ('+amount()+')  ·  К заявке'
}
function openCart(){
 $('#heading').textContent='Мой набор'
 $('#sent').hidden=true
 $('#summary').replaceChildren()
 for(const p of picked()){
  const row=document.createElement('div')
  row.className='summaryRow'
  const title=document.createElement('span')
  title.textContent=label(p)
  const remove=document.createElement('button')
  remove.textContent='Убрать'
  remove.ariaLabel='Убрать из набора, '+p.name
  remove.onclick=()=>{
   if(p===gift)toggleGift(false)
   else p.set(0)
   openCart()
   $('.back').focus()
  }
  row.append(title,remove)
  if(p===gift || p.id==='box'){
   const edit=document.createElement('button')
   edit.className='edit'
   edit.textContent=p===gift?'Изменить бюджет':'Изменить вкусы'
   edit.onclick=()=>{cart.close();$(p===gift?'#presents':'#assortment').scrollIntoView()}
   row.append(edit)
  }
  if(extra(p)){
   const info=document.createElement('p')
   info.textContent=extra(p)
   row.append(info)
  }
  $('#summary').append(row)
 }
 $('#error').textContent=''
 $('#fallback').hidden=true
 form.hidden=!amount()
 if(!amount())$('#summary').textContent='Выберите десерты и добавьте их кнопкой «+».'
 $('.back').hidden=false
 $('.back').textContent=amount()?'Изменить состав':'Выбрать десерты'
 if(!cart.open)cart.showModal()
 cart.scrollTop=0
}
$('.basket').onclick=$('.order').onclick=floating.onclick=openCart
$('.close').onclick=()=>cart.close()
$('.back').onclick=()=>{
 cart.close()
 const first=picked()[0]
 $(first===gift?'#presents':first?.id==='box'?'#assortment':first && !first.price?'#cakes':'#collection').scrollIntoView()
}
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
 const details=['Макет mousse-tagil',...picked().map(p=>clean(label(p)+(extra(p)?' ('+extra(p)+')':''))),'Самовывоз '+dateInput.value.split('-').reverse().join('.')].join(', ')
 const data={site:location.hostname,name:clean(f.customer.value),phone:clean(f.phone.value),details,comment:clean(f.comment.value),website:''}
 btn.textContent='Отправляем…'
 const locked=[...f,...cart.querySelectorAll('#summary button')]
 for(const field of locked)field.disabled=true
 $('.close').disabled=$('.back').disabled=true
 const lock=e=>e.preventDefault()
 cart.addEventListener('cancel',lock)
 let ok=false
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(60000)})
  ok=res.ok&&(await res.json()).ok===true
 }catch{}
 cart.removeEventListener('cancel',lock)
 for(const field of locked)field.disabled=false
 $('.close').disabled=$('.back').disabled=false
 btn.textContent='Отправить заявку'
 if(ok){
  form.hidden=$('.back').hidden=true
  $('#sent').hidden=false
  form.reset()
  products.forEach(p=>p.set(0))
  pieces.value=budget.value=recipient.value=''
  toggleGift(false)
  estimate()
  contents=[...initial]
  active=0
  renderBox()
  $('#summary').replaceChildren()
  cart.scrollTop=0
  $('.close').focus()
 }else{
  $('#fallback').hidden=false
  $('#fallback a').focus()
 }
}
const byBox=$('.byBox')
byBox.onclick=openCart
function positionBasket(){
 const line=$('.box.line').getBoundingClientRect()
 const order=$('.order').getBoundingClientRect()
 const nearBox=matchMedia('(max-width:760px)').matches && line.top<innerHeight+30 && byBox.getBoundingClientRect().bottom>innerHeight-70
 const nearOrder=order.top<innerHeight && order.bottom>0
 floating.style.visibility=nearBox||nearOrder?'hidden':'visible'
}
addEventListener('scroll',positionBasket,{passive:true})
addEventListener('resize',positionBasket)
positionBasket()
