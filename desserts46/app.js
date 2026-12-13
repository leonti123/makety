'use strict'
const $=selector=>document.querySelector(selector)
const recipes={
  "Фруктовый тропик": [
    "1 900 ₽",
    "Ванильный бисквит, конфи из ананаса и персика, крем-чиз."
  ],
  "Фисташка-малина": [
    "1 900 ₽",
    "Фисташковый бисквит, малиновое конфи, крем-чиз с фисташковой пастой."
  ],
  "Баунти": [
    "1 900 ₽",
    "Шоколадный\nбисквит, заварной крем c\nдобавлением\nсливок, белого шоколада, творожного\nсыра и кокосовой стружки."
  ],
  "Манго-малина": [
    "1 900 ₽",
    "Ванильный бисквит, крем-чиз, конфи из малины, конфи из манго."
  ],
  "Сникерс": [
    "1 900 ₽",
    "Шоколадный бисквит, домашняя карамель, дроблёный арахис, шоколадный и классический крем-чиз."
  ],
  "Манго-маракуйя": [
    "1 900 ₽",
    "Ванильный бисквит, конфи из манго, конфи из маракуйи, крем-чиз."
  ],
  "Персиковая нежность": [
    "1 800 ₽",
    "Ванильный бисквит, пропитка на основе спирта из персика, конфи из персика, крем-чиз."
  ],
  "Чёрный лес": [
    "1 900 ₽",
    "Шоколадный бисквит, вишнёвый мусс, вишнёвое конфи, крем-чиз."
  ],
  "Бананы в карамели": [
    "1 900 ₽",
    "Шоколадный бисквит, домашняя солёная карамель, карамелизированные бананы, крем-чиз."
  ],
  "Орео": [
    "1 900 ₽",
    "Шоколадный бисквит, классический крем-чиз с печеньем\n«орео», хрустящие шарики криспи, шоколадный крем-чиз."
  ],
  "Красный бархат": [
    "1 900 ₽",
    "Влажный бисквит с добавлением какао, клубничный или вишнёвый мусс, клубничное или вишнёвое конфи, крем-чиз."
  ],
  "Ананасовый рай": [
    "1 900 ₽",
    "Ванильный бисквит, конфитюр с кусочками ананаса, пропитка на основе ананасового сиропа, крем-чиз."
  ],
  "Молочная девочка": [
    "1 900 ₽",
    "Коржи на сгущённом молоке, сметанно-сливочный крем и на выбор малина, вишня, клубника или персик."
  ],
  "Клубничный поцелуй": [
    "1 900 ₽",
    "Ванильный бисквит, клубничный мусс, клубничное конфи, крем-чиз."
  ],
  "Шоколадная фантазия": [
    "1 800 ₽",
    "Насыщенный шоколадный бисквит, шоколадный крем на основе молочного шоколада, какао пропитка."
  ],
  "Шоколадная черника": [
    "1 800 ₽",
    "Шоколадный бисквит, черничное конфи, крем-чиз."
  ],
  "Прага": [
    "1 800 ₽",
    "Шоколадный бисквит, масляный шоколадный крем на молочном шоколаде, абрикосовое конфи."
  ],
  "Шоколадная вишня": [
    "1 800 ₽",
    "Шоколадный бисквит, вишнёвое конфи, крем-чиз."
  ],
  "Малиновый": [
    "1 800 ₽",
    "Ванильный бисквит, малиновое конфи, крем-чиз."
  ],
  "Клубничный": [
    "1 800 ₽",
    "Ванильный бисквит, клубничное конфи, крем-чиз."
  ]
}
const bento=["Малина со сливками", "Чёрный лес", "Клубника со сливками", "Сникерс", "Шоколадный бум", "Орео", "Шоколадный", "Вишня со сливками", "Бананы в карамели"]
const flavors=['Клубничный','Бананы в карамели','Малиновый','Шоколадная черника','Красный бархат','Молочная девочка']
const cakes=[
  {id:'cat',name:'Котик Пушин',kind:'Торты',taste:'Клубничный',weight:'2 кг'},
  {id:'flowers',name:'Бенто с ромашками',kind:'Бенто',taste:'Бананы в карамели',box:'box'},
  {id:'auto',name:'Чёрный BMW',kind:'Торты',taste:'Шоколадная черника',weight:'3 кг'},
  {id:'set',name:'Бенто с капкейками',kind:'Наборы',taste:'Шоколад с малиной',box:'pack'},
  {id:'roll',name:'Меренговый рулет',kind:'Десерты',taste:'Клубника'},
  {id:'hearts',name:'С новой фамилией',kind:'Торты',taste:'Красный бархат',weight:'1,5 кг'},
  {id:'trifle',name:'Трайфлы',kind:'Десерты',taste:'Шоколад с вишней'},
  {id:'honey',name:'Открытый медовик',kind:'Торты',taste:'Клубника',weight:'2 кг'},
  {id:'age',name:'Бенто «Снова 18»',kind:'Бенто',taste:'Сникерс'},
  {id:'star',name:'На крещение',kind:'Торты',taste:'Фруктовый тропик',weight:'2 кг'},
  {id:'cups',name:'Капкейки',kind:'Десерты',taste:'Сникерс'},
  {id:'love',name:'Золотые слова',kind:'Торты',taste:'Молочная девочка',weight:'1,5 кг'}
]
const special=['Клубника','Вишня','Малина','Ананас','Черника','Персик']
const small=['Ваниль','Шоколад'].flatMap(x=>['с клубникой','с вишней','с карамелью','с малиной','с бананами в карамели'].map(y=>x+' '+y)).concat('Сникерс')
const sets=['Бенто + 2 капкейка · 2 000 ₽','Бенто + 5 капкейков · 2 700 ₽','Бенто + 8 капкейков · 3 500 ₽']
const boxes=['4 шт.','6 шт.','9 шт.','12 шт.']
function config(c){
  if(c.kind==='Бенто')return [bento,[],'1 600 ₽ · 700–800 г · 13 см · На 2–4 человека']
  if(c.id==='set')return [small,sets,'На фото набор с двумя капкейками. Декор отдельно.']
  if(c.id==='roll')return [special,[],'Рулет весит 1–1,5 кг. В прайсе ВК 2 300 ₽. Декор отдельно.']
  if(c.id==='honey')return [['Клубника','Вишня','Малина','Карамель'],['Цифра','Круг','Квадрат','Сердце','Своя форма'],'Медовые коржи и крем-чиз. В прайсе ВК 1 900 ₽. Декор отдельно.']
  if(c.kind==='Десерты')return [small,boxes,'В прайсе ВК '+(c.id==='cups'?'250':'350')+' ₽. Стоимость коробки и декора уточню.']
  return [Object.keys(recipes),c.kind?['2 кг','2,5 кг','3 кг','3,5 кг','4 кг','Другой вес от 2 кг']:[],c.kind?'Заказ от 2 кг. Декор отдельно.':'']
}
const idea={id:'idea',name:'Своя идея'}
const arrow='<svg class="line" aria-hidden="true"><use href="#arrow"/></svg>'
const description=c=>[c.taste,c.weight?.replace(' ',' ')].filter(Boolean).join(' · ')
const menu=$('#menu')
function showMenu(open){menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>showMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{
  if(!menu.contains(e.target))showMenu(false)
  const order=e.target.closest('[data-order]')
  if(order)openOrder(order.dataset.order)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){showMenu(false);menu.focus()}
})
const filters=$('#filters')
for(const kind of ['Все','Торты','Бенто','Наборы','Десерты']){
  const button=document.createElement('button')
  button.textContent=kind
  button.onclick=()=>{
    for(const node of filters.children)node.setAttribute('aria-pressed',node===button)
    $('#gallery').innerHTML=cakes.filter(c=>kind==='Все'||kind===c.kind).map(c=>
      `<button class="card" data-order="${c.id}"><span class="shot"><img class="${c.id}" src="img/${c.id}.webp" alt=""></span><strong>${c.name}</strong><small>${description(c)}</small><span class="rate">${c.kind==='Бенто'?'1 600 ₽ · 700–800 г':c.id==='set'?'от 2 000 ₽':c.id==='roll'?'1–1,5 кг':c.kind==='Десерты'?'4, 6, 9 или 12 шт.':c.id==='honey'?'Форма на выбор':'Заказ от 2 кг'}</span><span class="go">${arrow}</span></button>`).join('')
  }
  filters.append(button)
}
filters.firstChild.click()
const modal=$('dialog'),form=$('form'),design=$('#design'),taste=$('#taste'),day=$('#day'),swap=$('#swap'),preview=$('#preview'),submit=$('[type=submit]'),err=$('#error')
const custom={id:'custom',name:'Торт по своей идее',kind:'Торты'}
for(const c of [idea,custom,...cakes])design.add(new Option(c.name,c.id))
const size=$('#size'),meta=$('#meta')
flavors.forEach((f,i)=>{

  const button=document.createElement('button')
  button.innerHTML=`<img src="img/f${i}.svg" alt="">${f}${arrow}`
  button.onclick=()=>openOrder('custom',f)
  $('#flavors').append(button)
})
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'})
let current,packed,pending=false,chosenFlavor=''
function picture(){
  const id=packed?current.box:[idea,custom].includes(current)?'box':current.id
  preview.dataset.img=id
  preview.src='img/'+id+'.webp'
  preview.alt=packed||[idea,custom].includes(current)?'Подарочная упаковка':current.name
  swap.hidden=!current.box
  swap.textContent=packed?'Посмотреть десерт':'Посмотреть упаковку'
}
function selectCake(){
  current=[custom,...cakes].find(c=>c.id===design.value)||idea
  packed=false
  picture()
  $('#title').textContent=current===idea?'Ваш десерт':current.name
  $('#subtitle').textContent=[idea,custom].includes(current)?'Расскажите, для кого готовим и чем его удивить.':'На фото · '+description(current)+'. Вкус можно изменить.'
  const [options,sizes]=config(current)
  taste.replaceChildren(new Option('Подобрать вместе',''),...options.map(t=>new Option(t,t)))
  taste.value=chosenFlavor&&options.includes(chosenFlavor)?chosenFlavor:current.taste||''
  if(!options.includes(chosenFlavor))chosenFlavor=''
  size.replaceChildren(...sizes.map(s=>new Option(s,s)))
  if(sizes.includes(current.weight))size.value=current.weight
  if(current.id==='trifle')size.value='9 шт.'
  if(current.id==='cups')size.value='6 шт.'
  $('#sizeLabel').hidden=!sizes.length
  $('#sizeText').textContent=current.id==='set'?'Состав набора':current.id==='honey'?'Форма':current.kind==='Десерты'?'В коробке':'Желаемый вес'
  updateInfo()
}
function updateInfo(){
  const price=recipes[taste.value]
  const cake=current.kind==='Торты'&&current.id!=='honey'
  meta.textContent=[cake&&price?price[1]+' В прайсе ВК '+price[0]+'. Итог зависит от веса.':'',config(current)[2],current.id==='set'?'Без декора '+size.value.split(' · ')[1]+'.':''].filter(Boolean).join(' ')
}
taste.onchange=()=>{chosenFlavor=taste.value;updateInfo()}
size.onchange=updateInfo
swap.onclick=()=>{packed=!packed;picture()}
design.onchange=selectCake
function openOrder(id,flavor=''){
  if(pending)return
  form.reset()
  form.hidden=false
  err.replaceChildren()
  form.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'))
  chosenFlavor=flavor
  design.value=id
  day.min=today()
  selectCake()
  modal.showModal()
  modal.scrollTop=0
}
$('.close').onclick=()=>modal.close()
modal.oncancel=e=>{if(pending)e.preventDefault()}
modal.onclick=e=>{
  const r=modal.getBoundingClientRect()
  if(!pending&&e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()
}
const clean=str=>str.trim().replace(/\s*[\n\r]+\s*/g,', ').replace(/\s+/g,' ')
function invalid(field,message){
  field.setAttribute('aria-invalid','true')
  err.textContent=message
  field.focus()
}
form.oninput=e=>{e.target.removeAttribute('aria-invalid');err.replaceChildren()}
form.onsubmit=async e=>{
  e.preventDefault()
  if(pending||form.website.value)return
  const customer=$('#customer'),tel=$('#tel')
  const name=clean(customer.value),phone=tel.value.trim()
  if(!/\p{L}{2}/u.test(name))return invalid(customer,'Укажите имя, не меньше двух букв.')
  if(!/^\+?[\d\s()\-]+$/.test(phone)||!/^([78])?\d{10}$/.test(phone.replace(/\D/g,'')))return invalid(tel,'Проверьте номер. Например, +7 900 000-00-00.')
  if(day.validity.badInput||day.value&&day.value<today())return invalid(day,'Выберите сегодняшнюю или будущую дату.')
  const details=['Макет desserts46',current.name,size.value,'начинка '+(taste.value||'подобрать вместе'),day.value?day.value.split('-').reverse().join('.'):'дата не выбрана',$('#how').value].filter(Boolean).join(', ')
  const payload={site:location.hostname,name,phone,details:clean(details),comment:clean($('#notes').value),website:''}
  pending=true
  $('.close').disabled=true
  submit.textContent='Отправляю…'
  for(const el of form.elements)el.disabled=true
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000)
  try{
    const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},signal:controller.signal,body:JSON.stringify(payload)})
    if(!res.ok||(await res.json()).ok!==true)throw Error()
    $('#title').textContent='Спасибо, заявка принята!'
    $('#subtitle').textContent='Тест отправлен автору макета. Бронирования нет. Для заказа свяжитесь с кондитером напрямую.'
    form.hidden=true
    modal.scrollTop=0
  }catch{
    err.innerHTML='Не удалось подтвердить отправку. Данные сохранены в форме. <a href="tel:+79103186498">Позвонить</a> или <a href="https://vk.ru/desserts46" target="_blank" rel="noopener">открыть ВКонтакте</a>.'
  }finally{
    clearTimeout(timer)
    pending=false
    $('.close').disabled=false
    for(const el of form.elements)el.disabled=false
    submit.innerHTML='Узнать стоимость '+arrow
  }
}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
