'use strict'
const $=s=>document.querySelector(s)
const menu=$('#menu')
function collapse(){menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))collapse()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')collapse()})
const goods=[
 ['Торты','от 2 500 ₽/кг','Рисунок, цветы или декор по увлечению именинника. Оформление рассчитывается отдельно.',['rosa','portrait','flowers','choco','puppy']],
 ['Бенто','2 200 ₽','Небольшой торт с рисунком, цветами или короткой надписью. Оставьте свою фразу в пожеланиях.',['bento','rose']],
 ['Велюровые торты','3 000 ₽/кг','Бархатистое покрытие, ягоды и шоколадные детали. Декор рассчитывается отдельно.',['blue','berry']],
 ['Трайфлы','400 ₽/шт.','Порционные тортики в стаканчиках. В одном наборе можно сочетать несколько вкусов.',['trifle']],
 ['Капкейки','350 ₽/шт.','Наборы от шести штук. Шоколадный или ванильный бисквит, красный бархат. Внутри ягоды, банан или солёная карамель.',['cupcake']],
 ['Торт-бомба','Цена по запросу','Внутри шоколадной сферы можно спрятать сюрприз или торт. В комплекте маленький молоточек.',['ball']],
 ['Муссовые торты','2 200 ₽','Попробуйте муссовый бенто «Три шоколада».',[]],
 ['Корпусные десерты','400 ₽','Кофе, малина, манго, банан или фисташка.',[]]
]
const pics={portrait:'Золотой силуэт',rosa:'Розовый рельеф',flowers:'Белые цветы',choco:'Шоколадные соты',puppy:'Щенок с бабочками',blue:'Велюр с голубикой',berry:'Велюр с клубникой',bento:'Кремовые цветы',rose:'Рисованные тюльпаны',trifle:'Ягодные трайфлы',cupcake:'Капкейки с цветами',ball:'Шоколадный шар'}
const cuts=[
 ['green','Зелёный бисквит',322],['layers','Светлый крем',328],['red','Красные коржи',342],['banana','С бананом',344],
 ['honey','Тонкие коржи',341],['dark','Тёмные коржи',343],['milk','Ягодные слои',345]
]
const flavors=['Фисташка с малиной','Медовик','Красный бархат с малиной','Кофе и банан','Молочная девочка с брусникой','Сникерс','Шварцвальд','Морковный с апельсином','Клубничный пломбир','Молочная девочка с клубникой']
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
const src=k=>'img/'+k+'.webp'
const cards=goods.map(([name,price,desc,images],i)=>{
 const btn=document.createElement('button')
 btn.className='card'
 btn.innerHTML=(images.length?'<span class="frame"><img src="'+src(images[0])+'" alt="'+pics[images[0]]+'"></span>':'')+'<strong class="name">'+name+'</strong><small>'+price+'</small>'+arrow+(images.length?'':'<p>'+desc+'</p>')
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
 flavor.value=cut.value=''
 $('#sliceThumb').hidden=true
 const byPiece=[3,4,7].includes(i)
 $('#amount').textContent=byPiece?'Штук'+(i===4?' (от 6)':''):'Гостей'
 fields.count.min=i===4?6:1
 fields.count.value=''
 const d=new Date(Date.now()+3*3600000)
 d.setUTCDate(d.getUTCDate()+(byPiece?0:3))
 fields.date.min=d.toISOString().slice(0,10)
 if(fields.date.value<fields.date.min)fields.date.value=''
}
function toForm(){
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
  paint(key,name)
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
 thumbs.hidden=true
 title.textContent=cuts[i][1]
 $('#description').textContent='Разрез для примера. Добавлю эту фотографию к заявке, а точный состав согласуем вместе.'
 choose.textContent='Выбрать разрез'
 choose.onclick=()=>{thumbs.hidden=false;toForm()}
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
cuts.forEach(([k,name],i)=>{
 cut.add(new Option(name,i))
 const b=document.createElement('button')
 b.className='cut'
 b.innerHTML='<span class="frame"><img src="'+src(k)+'" alt=""></span><span class="name">'+name+arrow+'</span>'
 b.onclick=()=>openCut(i)
 $('.cuts').append(b)
})
flavor.add(new Option('Подобрать вместе',''))
flavors.forEach(name=>{
 flavor.add(new Option(name,name))
 const b=document.createElement('button')
 b.textContent=name
 b.onclick=()=>{openItem(0,'',true);flavor.value=name}
 $('#options').append(b)
})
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
   const [key,label,id]=cuts[Number(cut.value)]
   parts.push('Разрез: '+label+' https://vk.ru/photo-221007724_457239'+id)
  }
 }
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
