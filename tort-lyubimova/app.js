const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const img=id=>'img/'+id+'.webp'
const works=[
 ['568_0','Мишка в облаках','Детские','2 000 ₽','Мишка с воздушным шариком, облака, бабочки и большой розовый бант. Цвет и надпись подберём для именинника.','Мишку'],
 ['523_0','Радужный единорог','Детские','2 000 ₽','Мятный торт с сахарными картинками, бабочками и сердечками из изомальта.','Единорога'],
 ['504_0','Зайчик в розовом','Детские','2 000 ₽','Фигурка в пушистой шубке, розовые и молочные шарики, имя ребёнка на торте.','Зайчика'],
 ['560_0','Свадебный','Праздничные','2 100 ₽/кг','Два яруса с фактурным кремом, тонкие золотые линии и кольца на верхушке.'],
 ['539_0','Клубника в глазури','Праздничные','2 100 ₽','Бисквитный торт с шоколадными подтёками и ягодами в белом и молочном шоколаде.'],
 ['m7','Бенто с надписью','Праздничные','1 500 ₽','Небольшой торт в коробочке. Выберите один из восьми вкусов и напишите свою фразу в пожеланиях.'],
 ['m2','Капкейки','Десерты','250 ₽','С шоколадным или ванильным бисквитом. К ним можно подобрать крем и ягоды в цвет основного торта.'],
 ['481_0','С короной','Детские','2 000 ₽','Под россыпью жемчужин — красный бархат. Корона из сахарной мастики.'],
 ['531_0','Медовик с ягодами','Праздничные','','Малина и лимон внутри, сверху клубника и голубика.'],
 ['m9','Торт-цифра','Праздничные','1 900 ₽','Медовые коржи, крем и свежие ягоды. Укажите число в пожеланиях.'],
 ['518_0','Торт «Бомба»','Праздничные','3 000 ₽','Под шоколадной оболочкой скрывается торт с начинкой на ваш выбор.'],
 ['488_0','Цветочная поляна','Праздничные','','Молочная девочка с клубникой. На светлом креме — маленькие разноцветные цветы.'],
 ['m8','Клубника в шоколаде','Десерты','1 350 ₽','Ягоды в темперированном бельгийском шоколаде. Можно выбрать белый, молочный или тёмный.'],
 ['m5','Шоколадный мишка','Фигурки','500 ₽','Фигурка медвежонка из бельгийского шоколада для украшения торта.'],
 ['m10','Сахарная кукла','Фигурки','1 500 ₽','Съедобная фигурка ручной работы из сахарной мастики.']
]
let hero=0, product=0
function controls(el,options,select,initial=0){
 el.replaceChildren()
 const buttons=options.map((label,i)=>{
  const b=document.createElement('button')
  b.innerHTML=label
  b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));select(i)}
  el.append(b)
  return b
 })
 buttons[initial].click()
}
controls($('#heroes'),works.slice(0,3).map(w=>'<img alt="" src="'+img(["bear","pony","bunny"][works.indexOf(w)])+'">'+w[5]),i=>{
 hero=i
 $('#mainPhoto').src=img(works[i][0])
 $('#mainPhoto').alt=works[i][4]
 $('#caption').textContent=works[i][1]
})
$('#heroOrder').onclick=()=>order(works[hero])
const categories=['Все','Детские','Праздничные','Десерты','Фигурки']
const list=[4,0,3,5,6,7,9,8,1,2,10,11,12,13,14]
function render(filter,limit){
 const matches=list.filter(i=>!filter||works[i][2]===categories[filter])
 $('#catalog').innerHTML=matches.slice(0,limit).map(i=>{
 const [src,title,,price]=works[i]
 return '<button class="tile" data-id="'+i+'"><img src="'+img(src)+'" alt=""><b>'+title+'</b><span>'+(price||'По запросу')+'</span></button>'
 }).join('')
 $('#more').hidden=matches.length<=limit
 $('#more').textContent='Ещё '+(matches.length-limit)+' работ'
 all('.tile').forEach(b=>b.onclick=()=>{
  product=+b.dataset.id
  const [src,title,,price,description]=works[product]
  $('#full').src=img(src)
  $('#full').alt=title
  $('#productTitle').textContent=title
  $('#price').textContent=price?'В витрине ВК · '+price:'Стоимость по запросу'
  $('#description').textContent=description
  $('#angles').replaceChildren()
  if(product===0)controls($('#angles'),['Весь торт','Бант','Мишка'],i=>{
   $('#full').src=img('568_'+i)
   $('#full').alt=[title,'Большой розовый бант','Мишка и облака крупным планом'][i]
  })
  $('#card').showModal()
  $('#card').scrollTop=0
 })
}
controls($('#filters'),categories,i=>render(i,8))
$('#more').onclick=()=>render(0,list.length)
$('#pick').onclick=()=>{$('#card').close();order(works[product])}
const sizes=[[40,'4,3'],[55,'6'],[75,'8'],[90,'10']]
let size
controls($('#lengths'),sizes.map(s=>s[0]+' см'),i=>{
 const [length,weight]=sizes[i]
 size=length+' × 15 см · около '+weight+' кг'
 $('#size').textContent=size
 $('.ruler i').style.width=length/90*100+'%'
})
$('#longOrder').onclick=()=>order(['other','Длинный тирамису, '+size,'Специальные'])
const flavors=[
 ['Сникерс','Шоколадный бисквит, два крема, домашняя карамель и арахис.'],
 ['Красный бархат','Красные коржи с какао и кремом маскарпоне. Можно добавить ягоды.'],
 ['Клубничное мороженое','Ванильный бисквит, клубничный джем и крем на клубничном шоколаде.'],
 ['Киви и апельсин','Шпинатный бисквит, желе из киви и апельсиновый курд.'],
 ['Чёрный лес','Шоколадный бисквит, вишня в сиропе, сливки и тёмный ганаш.'],
 ['Черника и фиалка','Йогуртовый бисквит, черничное конфи, чизкейк-суфле и белый шоколад.'],
 ['Морковный','Морковный бисквит с пряностями, грецкий орех и крем маскарпоне.'],
 ['Наполеон','Тонкие слоёные коржи с заварным кремом и сливочным маслом.']
]
$('#flavors').innerHTML=flavors.map(([name,desc])=>'<details><summary>'+name+'</summary><p>'+desc+'</p><button class="text" data-taste="'+name+'">Выбрать начинку</button></details>').join('')
all('[data-taste]').forEach(b=>b.onclick=()=>order(['','Торт на заказ','Торты'],b.dataset.taste))
const regular=['Прага','Киевский',...flavors.map(x=>x[0]),'Молочная девочка с клубникой','Медовик малина-лимон']
const bento=['Ваниль и солёная карамель','Ваниль и клубника','Ваниль и вишня','Шоколад, солёная карамель и арахис','Шоколад и вишня','Красный бархат','Шоколад и манго-маракуйя','Ваниль и манго-маракуйя']
const form=$('#request'), f=form.elements, modal=$('#order')
let pending=false
function order(item,taste=''){
 if(pending){modal.showModal();return}
 const [id,title,category]=item||['','Индивидуальный заказ','Торты']
 $('#thumb').hidden=!id
 if(id)$('#thumb').src=img(id)
 $('#chosen').textContent=title
 $('#ageLabel').hidden=category!=='Детские'
 const count=['Фигурки','Десерты'].includes(category)?'Количество':'Сколько гостей'
 if($('#countLabel span').textContent!==count)f.guests.value=''
 $('#countLabel span').textContent=count
 const choices=id==='m7'?bento:id==='m2'?['Сникерс','Ваниль с малиной','Шоколад с вишней']:['Специальные','Фигурки','Десерты'].includes(category)||id==='m9'?[]:regular
 $('#tasteLabel').hidden=!choices.length
 f.taste.replaceChildren(new Option('Подобрать вместе',''),...choices.map(x=>new Option(x,x)))
 f.taste.value=taste||({'481_0':'Красный бархат','531_0':'Медовик малина-лимон','488_0':'Молочная девочка с клубникой'}[id]||'')
 f.day.min=new Date(Date.now()+10800000).toISOString().slice(0,10)
 $('#success').hidden=$('#error').hidden=true
 form.hidden=false
 modal.showModal()
 modal.scrollTop=0
}
all('[data-order]').forEach(b=>b.onclick=()=>order())
all('.close,.closeSuccess').forEach(b=>b.onclick=()=>b.closest('dialog').close())
all('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d&&!(e.clientX>=d.getBoundingClientRect().left&&e.clientX<=d.getBoundingClientRect().right&&e.clientY>=d.getBoundingClientRect().top&&e.clientY<=d.getBoundingClientRect().bottom))d.close()}))
const LEAD_URL='https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec'
function payload(){
 let info=['Макет tort-lyubimova',$('#chosen').textContent]
 if(f.day.value)info.push(f.day.value.split('-').reverse().join('.'))
 if(f.guests.value)info.push($('#countLabel span').textContent+' '+f.guests.value)
 if(!$('#ageLabel').hidden&&f.age.value.trim())info.push('Возраст '+f.age.value.trim())
 if(f.taste.value)info.push('Начинка '+f.taste.value)
 return {site:location.hostname,name:f.customer.value.trim(),phone:f.phone.value.trim(),details:info.join(', '),comment:f.comment.value.trim().replace(/\s*\n\s*/g,', '),website:f.website.value}
}
for(const input of [f.customer,f.phone])input.oninput=()=>input.setCustomValidity('')
form.onsubmit=async e=>{
 e.preventDefault()
 if(pending)return
 if(!f.customer.value.trim())f.customer.setCustomValidity('Введите имя')
 if(!/^\+?[\d\s()\-]+$/.test(f.phone.value.trim())||!/^\d{10,15}$/.test(f.phone.value.replace(/\D/g,'')))f.phone.setCustomValidity('Проверьте номер телефона')
 if(!form.reportValidity())return
 const button=form.querySelector('[type=submit]')
 const data=payload()
 pending=button.disabled=true
 button.textContent='Отправляю…'
 $('#error').hidden=true
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(25000)})
  if(!(await res.json()).ok)throw Error()
  form.reset()
  form.hidden=true
  $('#success').hidden=false
  modal.scrollTop=0
 }catch{
  $('#error').hidden=false
  $('#error').scrollIntoView({block:'nearest'})
 }finally{pending=button.disabled=false;button.textContent='Отправить заявку'}
}
function menu(show){
 $('#nav').classList.toggle('open',show)
 $('#menu').setAttribute('aria-expanded',String(show))
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
