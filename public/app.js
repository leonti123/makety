'use strict'
const $=s=>document.querySelector(s)
const menu=$('#menu')
function collapse(){menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))collapse()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')collapse()})
const goods=[
 ['Торты','от 2 500 ₽/кг','Рисунок, цветы или декор по увлечению именинника. Оформление рассчитывается отдельно.',['rosa','portrait','flowers','choco','puppy','sakura','dog','game']],
 ['Бенто','2 200 ₽','Небольшой торт с рисунком, цветами или короткой надписью. Оставьте свою фразу в пожеланиях.',['bento','rose','lion']],
 ['Велюровые торты','3 000 ₽/кг','Бархатистое покрытие, ягоды и шоколадные детали. Декор рассчитывается отдельно.',['blue','berry']],
 ['Трайфлы','400 ₽/шт.','Порционные тортики в стаканчиках. В одном наборе можно сочетать несколько вкусов.',['trifle']],
 ['Капкейки','350 ₽/шт.','Наборы от шести штук. Шоколадный или ванильный бисквит, красный бархат. Внутри ягоды, банан или солёная карамель.',['cupcake']],
 ['Торт-бомба','Цена по запросу','Внутри шоколадной сферы можно спрятать сюрприз или торт. В комплекте маленький молоточек.',['ball']],
 ['Муссовые торты','2 200 ₽','Попробуйте муссовый бенто «Три шоколада».',[]],
 ['Корпусные десерты','400 ₽','Кофе, малина, манго, банан или фисташка.',[]]
]
const pics={sakura:'Сакура',game:'Для геймера',dog:'Портрет питомца',lion:'Лев',portrait:'Золотой силуэт',rosa:'Розовый рельеф',flowers:'Белые цветы',choco:'Шоколадные соты',puppy:'Щенок с бабочками',blue:'Велюр с голубикой',berry:'Велюр с клубникой',bento:'Кремовые цветы',rose:'Рисованные тюльпаны',trifle:'Ягодные трайфлы',cupcake:'Капкейки с цветами',ball:'Шоколадный шар'}
const cuts=[
 ['green','С зелёным бисквитом и ягодами',322],['layers','С шоколадными сотами',328],['red','С красным бисквитом',342],['banana','С бананом',344],
 ['honey','С тонкими слоями крема',341],['dark','С тёмным бисквитом',343],['milk','С ягодной прослойкой',345]
]
const flavors=['Фисташка с малиной','Медовик','Красный бархат с малиной','Кофе и банан','Молочная девочка с брусникой','Сникерс','Шварцвальд','Морковный с апельсином','Клубничный пломбир','Молочная девочка с клубникой']
const sweets={
 3:['Ваниль и малина','Красный бархат','Кофе и банан','Сникерс','Ассорти'],
 4:['Ягоды','Банан','Солёная карамель','Ассорти'],
 6:['Три шоколада'],
 7:['Кофе','Малина','Манго','Банан','Фисташка','Ассорти']
}
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
const src=k=>'img/'+k+'.webp'
const cards=goods.map(([name,price,desc,images],i)=>{
 const btn=document.createElement('button')
 btn.className='card'
 btn.innerHTML=(images.length?'<span class="frame"><img src="'+src(images[0])+'" alt="'+pics[images[0]]+'"></span>':'')+'<strong class="name">'+name+'</strong><small>'+price+'</small>'+arrow+(images.length?'':'<p>'+desc+'</p>')
 if(!images.length){
  const symbol=document.createElement('span')
  symbol.className='emblem'
  const drawing=i===6?
   '<ellipse cx="49" cy="73" rx="44" ry="12"/><path d="M17 37v32c0 12 64 12 64 0V37M17 48c0 13 64 13 64 0M17 59c0 13 64 13 64 0M49 32Q28 1 32 21M53 33Q89-2 68 32"/><ellipse cx="49" cy="37" rx="32" ry="9"/><circle cx="40" cy="29" r="6"/><circle cx="55" cy="34" r="5"/>':
   '<path d="M15 47C4 70 27 89 47 74c11-8 12-33-4-38Q23 27 15 47Zm9-3q-8 10-2 19M39 35Q54 15 68 14Q67 33 39 35Q12 31 16 15Q36 15 39 35ZM63 78c-3-7-11-6-10-19s13-21 24-19 18 17 10 29S66 92 63 78ZM58 62q0-13 13-16M77 40q0-12 9-16"/>'
  symbol.innerHTML='<svg aria-hidden="true" viewBox="0 0 100 100">'+drawing+'</svg>'
  btn.prepend(symbol)
 }
 btn.onclick=()=>openItem(i)
 return btn
})
const box=document.createElement('div')
box.className='specials'
box.append(...cards.slice(6))
$('.goods').append(...cards.slice(0,6),box)
const tabs=[...document.querySelectorAll('.tabs button')]
tabs.forEach((tab,i)=>tab.onclick=()=>{
 tabs.forEach(b=>b.setAttribute('aria-pressed',b===tab))
 cards.forEach((c,j)=>c.hidden=i!==0&&([3,4,7].includes(j)?2:1)!==i)
 box.style.gridTemplateColumns=i?'1fr':''
})
const modal=$('dialog'),form=$('form'),fields=form.elements
const product=fields.product,flavor=fields.flavor,cut=fields.cut
const title=$('#title'),photo=$('#photo'),thumbs=$('#thumbs'),detail=$('#detail'),choose=$('#choose')
const error=$('#error'),fallback=$('#fallback'),send=$('[type=submit]')
let selected='',busy=false
modal.oncancel=e=>{if(busy)e.preventDefault()}
function prepare(){
 if(busy)return false
 modal.classList.remove("fullCut")
 form.hidden=true
 detail.hidden=false
 $('#success').hidden=true
 error.textContent=''
 fallback.hidden=true
 form.reset()
 thumbs.replaceChildren()
 return true
}
function show(){
 modal.showModal()
 modal.scrollTop=0
}
function paint(key,alt){
 modal.classList.toggle('plain',!key)
 if(key){photo.src=src(key);photo.alt=alt}
 else photo.removeAttribute('src')
}
function decor(key){
 selected=key
 $('#look').textContent=key?'Оформление · '+pics[key]:''
 paint(key,pics[key])
 for(const b of thumbs.children)b.setAttribute('aria-pressed',b.dataset.key===key)
}
function configure(i,key){
 product.value=i
 const [name,price,desc,images]=goods[i]
 $('#price').textContent=price+([0,2].includes(i)?' · Декор отдельно':'')
 thumbs.replaceChildren()
 if(images.length>1)for(const k of images){
  const b=document.createElement('button')
  b.dataset.key=k
  b.innerHTML='<img src="'+src(k)+'" alt="'+pics[k]+'">'
  b.onclick=()=>decor(k)
  thumbs.append(b)
 }
 decor(key||images[0]||'')
 if(images.length>1){
  const own=document.createElement('button')
  own.className='own'
  own.textContent='Свой декор'
  own.onclick=()=>{
   if(!cut.value)$('#sliceThumb').hidden=true
   selected=''
   for(const b of thumbs.children)b.setAttribute('aria-pressed',b===own)
   $('#look').textContent='Опишите свою идею в пожеланиях'
   if(cut.value)previewCut()
   else {photo.src=src(images[0]);photo.alt='Пример работы'}
  }
  thumbs.append(own)
 }
 $('#choices').hidden=![0,1,2].includes(i)
 $('#dessert').hidden=!sweets[i]
 fields.dessertTaste.replaceChildren(new Option('Подобрать вместе',''))
 for(const t of sweets[i]||[])fields.dessertTaste.add(new Option(t,t))
 if(i===6)fields.dessertTaste.value='Три шоколада'
 fields.portion.value='200'
 flavor.value=cut.value=''
 $('#sliceThumb').hidden=true
 const byPiece=[3,4,7].includes(i)
 $('#amount').textContent=byPiece?'Штук'+(i===4?' (от 6)':''):'Гостей'
 fields.count.min=i===4?6:1
 fields.count.value=''
 updateTotal()
 const d=new Date(Date.now()+3*3600000)
 d.setUTCDate(d.getUTCDate()+(byPiece?0:3))
 fields.date.min=d.toISOString().slice(0,10)
 if(fields.date.value<fields.date.min)fields.date.value=''
}
function toForm(){
 modal.classList.remove("fullCut")
 detail.hidden=true
 form.hidden=false
 title.textContent='Ваш заказ'
 modal.scrollTop=0
 product.focus({preventScroll:true})
}
function openItem(i=0,key,quick=false){
 if(!prepare())return
 configure(i,key)
 title.textContent=goods[i][0]
 $('#description').textContent=goods[i][1]+'. '+goods[i][2]
 choose.textContent='Перейти к заявке'
 choose.onclick=toForm
 if(quick){thumbs.querySelector('.own')?.click();toForm()}
 show()
}
function previewCut(){
 if(cut.value){
  const [key,name]=cuts[Number(cut.value)]
  if(!selected&&detail.hidden)$('#look').textContent='Разрез для примера · Фото '+(Number(cut.value)+1)
  if(!selected)paint(key,name)
  $('#sliceThumb').src=src(key)
  $('#sliceThumb').alt=name
  $('#sliceThumb').hidden=false
 }else{ $('#sliceThumb').hidden=true;decor(selected) }
}
function openCut(i){
 if(!prepare())return
 configure(0)
 selected=''
 $('#look').textContent=''
 for(const b of thumbs.children)b.setAttribute('aria-pressed','false')
 cut.value=i
 previewCut()
 modal.classList.add("fullCut")
 thumbs.hidden=true
 title.textContent='Разрез '+(i+1)+' из '+cuts.length
 $('#description').textContent='Добавьте фото к заявке, чтобы показать желаемую толщину слоёв. Вкус можно выбрать на следующем шаге.'
 choose.textContent='Выбрать разрез'
 choose.onclick=()=>{thumbs.hidden=false;toForm();previewCut()}
 show()
}
modal.addEventListener('close',()=>{thumbs.hidden=false})
$('.close').onclick=()=>{if(!busy)modal.close()}
modal.onclick=e=>{if(e.target===modal&&!busy)modal.close()}
goods.forEach(([name],i)=>product.add(new Option(name,i)))
product.onchange=()=>configure(Number(product.value))
cut.onchange=()=>{
 if(!cut.value&&!selected){thumbs.querySelector('.own')?.click();return}
 previewCut()
}
cut.add(new Option('Без примера',''))
let currentCut=0
function showCut(i){
 currentCut=i
 const [k,desc]=cuts[i]
 $('#slice').src=src(k)
 $('#slice').alt='Разрез '+(i+1)+'. '+desc
 $('#caption').textContent='Разрез '+(i+1)+' из '+cuts.length+' · Нажмите на фото, чтобы увеличить'
 for(const [j,btn] of [...$('.cuts').children].entries())btn.setAttribute('aria-pressed',j===i)
}
cuts.forEach(([k,desc],i)=>{
 cut.add(new Option('Фото '+(i+1)+' · '+desc,i))
 const b=document.createElement('button')
 b.className='cut'
 b.setAttribute('aria-label','Разрез '+(i+1)+'. '+desc)
 b.innerHTML='<img src="'+src(k)+'" alt="">'
 b.onclick=()=>showCut(i)
 $('.cuts').append(b)
})
showCut(0)
$('.enlarge').onclick=()=>openCut(currentCut)
let touchX
$('#slice').addEventListener('touchstart',e=>{touchX=e.touches[0].clientX},{passive:true})
$('#slice').addEventListener('touchend',e=>{
 const distance=touchX-e.changedTouches[0].clientX
 if(Math.abs(distance)>50)showCut((currentCut+Math.sign(distance)+cuts.length)%cuts.length)
},{passive:true})
flavor.add(new Option('Подобрать вместе',''))
flavors.forEach(name=>{
 flavor.add(new Option(name,name))
 const b=document.createElement('button')
 b.innerHTML='<span>'+name+'</span>'+arrow
 b.onclick=()=>{
  openItem(0,'',true)
  flavor.value=name
  if($('#include').checked){cut.value=currentCut;previewCut()}
 }
 $('#options').append(b)
})
const examples=[
 ['sakura',0,'Фисташка с малиной'],
 ['blue',2,'Сникерс'],
 ['game',0,'Красный бархат с малиной'],
 ['dog',0,'Сникерс']
]
let example=0,portion=200
const guests=$('#guests')
function estimate(type,n,grams){
 if(![0,2].includes(type)||!Number.isInteger(n)||n<1||n>9999)return null
 const kg=n*grams/1000
 const cost=Math.round(kg*(type===0?2500:3000))
 return {
  weight:kg.toLocaleString('ru-RU')+' кг',
  price:(type===0?'от ':'')+String(cost).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₽'
 }
}
function updateTotal(){
 const amount=fields.count
 const result=estimate(+product.value,amount.valueAsNumber,+fields.portion.value)
 $('#weight').hidden=!result
 $('#total').textContent=result?result.weight+' · '+result.price+' без декора и доставки':''
 return result
}
function recalc(){
 const [key,type,taste]=examples[example]
 const result=estimate(type,guests.valueAsNumber,portion)
 $('#minus').disabled=guests.valueAsNumber<=1
 $('#plus').disabled=guests.valueAsNumber>=9999
 $('#calculate').disabled=!result
 $('#summary').innerHTML=result?'<div>Вес торта<strong>'+result.weight+'</strong></div><div>Стоимость<strong>'+result.price+'</strong></div>':'Укажите число гостей от 1 до 9999.'
}
function selectExample(i){
 example=i
 const [key,type,taste]=examples[i]
 $('#examplePhoto').src=src(key)
 $('#examplePhoto').alt=pics[key]
 $('#exampleName').textContent=pics[key]+' · '+taste
 $('#exampleTaste').textContent=(type===2?'Велюровый торт':'Торт на заказ')+' · '+goods[type][1]
 for(const [j,button] of [...$('.examplesList').children].entries())button.setAttribute('aria-pressed',i===j)
 recalc()
}
examples.forEach(([key],i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<img src="'+src(key)+'" alt="'+pics[key]+'">'
 btn.onclick=()=>selectExample(i)
 $('.examplesList').append(btn)
})
selectExample(0)
guests.oninput=recalc
$('#plus').onclick=()=>{guests.stepUp();recalc()}
$('#minus').onclick=()=>{guests.stepDown();recalc()}
for(const b of $('#sizes').children)b.onclick=()=>{
 portion=Number(b.dataset.size)
 for(const other of $('#sizes').children)other.setAttribute('aria-pressed',other===b)
 recalc()
}
$('#calculate').onclick=()=>{
 const [key,type,taste]=examples[example]
 if(!estimate(type,guests.valueAsNumber,portion))return
 if(!prepare())return
 configure(type,key)
 flavor.value=taste
 fields.count.value=guests.value
 fields.portion.value=portion
 updateTotal()
 toForm()
 show()
}
fields.count.oninput=updateTotal
fields.portion.onchange=updateTotal
$('#mainCake').onclick=()=>openItem(0,'portrait')
document.querySelectorAll('[data-order]').forEach(b=>b.onclick=()=>openItem(0,'',true))
const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec"
const clean=s=>s.trim().replace(/\s*[\r\n]+\s*/g,', ')
function invalid(field,message){
 error.textContent=message
 field.focus()
 field.setAttribute('aria-invalid','true')
 field.setAttribute('aria-describedby','error')
}
form.oninput=e=>{e.target.removeAttribute('aria-invalid');error.textContent=''}
form.onsubmit=async e=>{
 e.preventDefault()
 if(busy)return
 const i=Number(product.value)
 const date=fields.date,count=fields.count,phone=fields.phone
 const name=clean(fields.namedItem('name').value)
 fallback.hidden=true
 if(!date.validity.valid)return invalid(date,'Выберите дату не раньше '+date.min.split('-').reverse().join('.')+'.')
 if(!count.validity.valid)return invalid(count,'Укажите целое число от '+count.min+' до 9999.')
 if(!/\p{L}/u.test(name)||name.length<2)return invalid(fields.namedItem('name'),'Укажите ваше имя.')
 if(!/^[+\d\s()\-]+$/.test(phone.value)||!/^([78])?\d{10}$/.test(phone.value.replace(/\D/g,'')))return invalid(phone,'Проверьте номер телефона. Нужно 10 цифр или 11 с кодом 7 или 8.')
 const parts=['Макет sidorovacake',goods[i][0],goods[i][1]]
 if(selected)parts.push('Пример: '+pics[selected])
 else if(thumbs.querySelector('.own[aria-pressed=true]'))parts.push('Свой декор')
 if(!$('#choices').hidden){
  parts.push('Начинка: '+(flavor.value||'подобрать вместе'))
  if(cut.value){
   const [,label,id]=cuts[Number(cut.value)]
   parts.push('Разрез: '+label+' https://vk.ru/photo-221007724_457239'+id)
  }
 }
 if(sweets[i]&&fields.dessertTaste.value)parts.push('Вкус: '+fields.dessertTaste.value)
 const result=updateTotal()
 if(result)parts.push('Порция: '+fields.portion.value+' г','Вес: '+result.weight,'Расчёт: '+result.price+' без декора и доставки')
 if(date.value)parts.push('Дата: '+date.value.split('-').reverse().join('.'))
 if(count.value)parts.push($('#amount').textContent.split(' ')[0]+': '+count.value)
 const data={site:location.hostname,name,phone:phone.value.trim(),details:parts.join(', '),comment:clean(fields.comment.value),website:fields.website.value}
 error.textContent=''
 busy=true
 $('.close').disabled=send.disabled=true
 send.textContent='Отправляю…'
 const controls=[...form.querySelectorAll('input,textarea,select'),...thumbs.children]
 controls.forEach(el=>el.disabled=true)
 try{
  const result=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(26000)})
  if(!result.ok||!(await result.json()).ok)throw Error()
  form.hidden=true
  $('#success').hidden=false
  thumbs.replaceChildren()
  $('#look').textContent=''
  modal.scrollTop=0
 }catch{
  error.textContent='Отправку не удалось подтвердить. Попробуйте ещё раз или свяжитесь с Маргаритой.'
  fallback.hidden=false
 }finally{
  controls.forEach(el=>el.disabled=false)
  busy=$('.close').disabled=send.disabled=false
  send.textContent='Отправить заявку'
 }
}
