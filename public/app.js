const $ = selector => document.querySelector(selector)
const photos = {
2:'Божья коровка 76 см, четыре разноцветных латексных шара, золотистый шар хром и 2 груза.',
3:'Серебряная звезда 46 см с надписью, семь двухслойных изумрудных шаров и грузик.',
80:'Экскаватор 79 см и леопард в очках 114 см, семь голубых, оранжевых и жёлтых шаров и 3 груза.',
37:'Сердитый кот в колпачке 89 см, три звезды, три двухслойных шара, шар цвета шампанского и 2 груза.',
120:'Девять двухслойных шаров, розовое сердце 46 см и прозрачный шар 60 см с надписью, перьями и фатином. Два груза.',
122:'Цифра 102 см, белая кошка 89 см, четыре сердца, два шара с конфетти, пять белых и розовых шаров и 4 груза.',
1:'Семь двухслойных розовых шаров с краской внутри на одном грузике.',
4:'Два бежевых и три чёрных шара из латекса, сердце 46 см с надписью и грузик.',
87:'Автомобиль с котятами 76 см, четыре разноцветных шара и грузик.',
85:'Мягкий мишка, сладости и шар с надписью. Коробка, мишка и оттенки зависят от наличия.',
79:'Бант 97 см, две бабочки по 94 см, бежевые и розовые латексные шары, три бежевых сердца по 46 см и 3 груза.',
178:'Карета и замок по 86 см, розовая цифра 102 см, 10 латексных шаров, прозрачный шар с надписью и розовой гортензией, 5 грузиков.',
92:'Прозрачный шар 60 см с листьями и надписью, три фольгированных сердца по 46 см, 6 латексных шаров в зелёной гамме и 2 грузика.',
73:'Самолёт 79 см, бежевая цифра 102 см, по пять бежевых и голубых шаров с конфетти и 3 груза.',
164:'Мишка в самолёте 112 см, 10 розовых сердец по 46 см, розовый шар с надписью и 3 груза.',
48:'Розовый шар 60 см с шестью бантами и надписью, ещё 7 двухслойных шаров с тремя бантиками на каждом и 2 грузика.',
93:'Букет из фигурных шаров с тюльпанами, ромашками и золотистым бантом. Оттенки зависят от наличия.',
88:'Букет из пудровых сердец с тёплыми словами в бумажной упаковке. Цвет можно изменить.',
81:'Мягкий мишка, сладости и шар с твоей надписью. Коробка, игрушка и оттенки зависят от наличия.',
40:'Бежевый шар с надписью 60 см, 10 белых и голубых шаров, облако 48 см и лошадка-качалка 104 см. В комплекте 3 груза.',
49:'Три сердца на грузике. Гранатовое, розовое и бежевое с надписью.',
77:'Пять розовых матовых сердец из фольги на грузике. Можно добавить надпись до 35 символов.',
19:'Семь белых двухслойных шаров, три золотистых шара хром, шар с золотой поталью и 2 груза.',
44:'Прозрачный шар с надписью и маленькими шарами внутри. Украшен атласной лентой.',
153:'Зелёный шар 60 см с надписью, два фольгированных круга по 46 см, два прозрачных шара по 45 см, три двухслойных шара и 2 грузика.',
71:'Розовый шар с надписью и фигурный шар в виде купальника для невесты.',
}
const sections = {
'Все':[178,92,164,93,73,48,49,81,40,44,88,153,19,71,77,2,3,80,37,120,122,1,4,87,85,79],
'День рождения':[178,73,48,153,92,44,2,80,37,120,122,87,79],
'На выписку':[164,40,81,120],
'Свадьба и девичник':[19,71,77],
'Для близких':[49,92,77,153,48,3,1,4],
'Букеты и боксы':[93,88,81,85]
}
const arrow='<svg class="ico" aria-hidden="true"><use href="#arrow"/></svg>'
const burger=$('#burger')
function menu(open){
  $('#menu').classList.toggle('open',open)
  burger.setAttribute('aria-expanded',open)
}
burger.onclick=()=>menu(!$('#menu').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
let active='Все',limit=8
const tabs=$('#tabs'),more=$('#more')
const hues={
  178:['Карета и замок • 86 см','e5adbc f3dfbd c49d56'],
  92:['Шар с листьями • 60 см','cdd884 91b49b ebdacb'],
  164:['Мишка • 112 см','cda3a0 e7c6bb 9b6747'],
  93:['Тюльпаны и ромашки','ba8ebc e7b495 94ac70'],
  73:['Цифра • 102 см','9bbfd1 e0cda9 b69c68'],
  48:['Шар с бантиками • 60 см','f1c0c6 eed9db 34252b'],
  49:['Три сердца','a5082b d7a2a3 e1d2b6'],
  81:['Мишка и сладости','abd1e7 c29972 ececec'],
  40:['Лошадка-качалка • 104 см','9ab1d5 eee0c1 b59560'],
  44:['Шар с наполнением','eac2ac f3e0b4 f3e8e4'],
  88:['Букет из сердец','dca5a3 eec9b4 d1ae8d'],
  153:['Шар с надписью • 60 см','b8d895 8eac98 e4dcc0'],
  19:['Шары с золотой поталью','f4f3ef c5a362 d9d1c7'],
  71:['Купальник и шар Bride','efbaba a90627 f5dddd'],
  77:['Пять матовых сердец','edb4c3 e9c6cd dca4b4'],
  2:['Божья коровка • 76 см','f1893a 355493 e7c086'],
  3:['Серебряная звезда • 46 см','1f6b51 12402f cbcacf'],
  80:['Леопард и экскаватор','e9ac3a e77921 9fbcd8'],
  37:['Сердитый кот • 89 см','285e9a c62527 cacad7'],
  120:['Шар с перьями • 60 см','efbfc2 a9c8d6 d9a4a6'],
  122:['Белая кошка • 89 см','e9b5b9 f7f4ed e7d4be'],
  1:['Семь мраморных шаров','dea7ae f0c8ce eee5dc'],
  4:['Сердце с надписью • 46 см','2f2c2d e6dabf efe8db'],
  87:['Автомобиль с котятами','da313a efcb4a 68a8c9'],
  85:['Мишка и сладости','b90d28 e4c078 e9d7bb'],
  79:['Бант и бабочки','eab2bb f3d5da eadfc7']
}
const budget=$('#budget')
function swatches(id){
  return '<i aria-hidden="true">'+hues[id][1].split(' ').map(hex=>'<b style="background:#'+hex+'"></b>').join('')+'</i>'
}
function resetLimit(){limit=8;render()}
budget.onchange=resetLimit
$('#clear').onclick=()=>{budget.value='0';resetLimit();budget.focus()}
function render(){
  const priceOf=id=>Number(items[id][1].replace(/\D/g,''))
  const data=sections[active].filter(id=>!Number(budget.value)||priceOf(id)<=Number(budget.value))
  if(Number(budget.value))data.sort((a,b)=>priceOf(a)-priceOf(b))
  $('#result').textContent='Найдено работ — '+data.length
  $('#none').hidden=!!data.length

  for(const tab of tabs.children)tab.setAttribute('aria-pressed',tab.innerText===active)
  $('.gallery').innerHTML=data.slice(0,limit).map(id=>{
    const [name,price]=items[id]
    return '<button class="card" data-id="'+id+'"><img src="img/'+id+'.webp" width="360" height="480" alt=""><strong>'+name+'</strong><small>'+hues[id][0]+'</small><span>'+price+swatches(id)+arrow+'</span></button>'
  }).join('')
  more.hidden=data.length<=8
  more.textContent=limit>=data.length?'Свернуть подборку':'Показать ещё '+(data.length-limit)
}
for(const name of Object.keys(sections)){
  const tab=document.createElement('button')
  tab.textContent=name
  tab.onclick=()=>{active=name;limit=8;render()}
  tabs.append(tab)
}
more.onclick=()=>{
  const opening=limit===8
  limit=opening?Infinity:8
  render()
  if(opening)$('.card:nth-child(9)').focus({preventScroll:true})
  else tabs.scrollIntoView()
}
render()
const search=$('#search'),kind=$('#kind')
const ids=Object.keys(items).filter(id=>id>=0)
const normalize=s=>s.trim().toLowerCase().replaceAll('ё','е')
for(const section of ['Все разделы',...new Set(ids.map(id=>items[id][2]))])kind.add(new Option(section))
function lookup(){
  const found=ids.filter(id=>(!kind.selectedIndex||kind.value===items[id][2])&&normalize(items[id][0]).includes(normalize(search.value)))
  $('#count').textContent=found.length?'Найдено позиций — '+found.length:'Совпадений нет. Измени запрос или выбери другой раздел.'
  $('#rows').innerHTML=found.map(id=>'<button class="row" data-id="'+id+'">'+items[id][0]+'<b>'+items[id][1]+'</b>'+arrow+'</button>').join('')
  $('#rows').scrollTop=0
}
search.oninput=kind.onchange=lookup
lookup()
const modal=$('#order'),form=$('form'),fields=form.elements
const error=$('#error')
let current, pending=false
const palettes=['Как на фото','Пудровая','Небесная','Фисташковая','Своя']
function step(two){
  $('#first').hidden=two
  $('#second').hidden=!two
  error.textContent=''
  $('.sheet').scrollTop=0
  $('.inside').scrollTop=two?$('#picture').offsetHeight:0
  if(two)fields.person.focus({preventScroll:true})
}
function openCard(id,fromDelivery){
  if(pending)return
  current=id
  const [name,price,group]=items[id]
  form.reset()
  form.hidden=false
  $('#thanks').hidden=true
  $('#title').textContent=name
  $('#sum').textContent=price
  $('#picture').innerHTML='<img src="img/'+(photos[id]?id:'logo')+'.webp" alt="'+(photos[id]?name:'Воздушные признания')+'">'
  $('#desc').textContent=photos[id]||(id===-1?'Расскажи о поводе и пожеланиях в комментарии на следующем шаге.':group+'. Уточню наличие и состав перед заказом. Количество можно указать в комментарии.')
  $('#event').hidden=id!==-2
  if(id===-2){
    $('#desc').textContent='Расскажи о площадке. Если размеры пока неизвестны, оставь поле пустым.'
    $('#picture').replaceChildren(snaps[zoneIndex].querySelector('img').cloneNode())
    $('#title').textContent='Фотозона «'+themes[zoneIndex][0]+'»'
  }
  $('.note').textContent=id<0?'Предложу варианты и уточню стоимость после обсуждения.':'Если захочешь изменить состав, уточню итоговую стоимость отдельно.'
  $('#num').hidden=![178,73,122].includes(id)&&group!=='Цифры'&&!(id===-2&&zoneIndex===2)
  $('#insc').hidden=id>=0&&![178,92,164,48,81,40,49,77,44,153,71,88,3,120,122,4,85].includes(id)
  fields.phrase.maxLength=id===77?35:80
  $('#custom').hidden=true
  const colors=['', '#edadbc','#a7d5f1','#c4dc7b','']
  $('#colors').innerHTML='<legend>Цветовая гамма</legend>'+palettes.map((label,i)=>'<label><input type="radio" name="shade" value="'+(i===0&&!photos[id]&&id!==-2?(id<0?'На выбор студии':'Как в каталоге'):label)+'" '+(!i?'checked':'')+'>'+(colors[i]?'<i style="background:'+colors[i]+'"></i>':'')+(i===0&&!photos[id]&&id!==-2?(id<0?'На выбор студии':'Как в каталоге'):label)+'</label>').join('')
  $('#colors').hidden=id>=0&&!photos[id]&&group!=='Композиции'
  $('#receive').hidden=id===-2
  if(fromDelivery){
    fields.area.value=place.value
    fields.period.selectedIndex=night
  }
  shipping()
  fields.date.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date())
  step(false)
  modal.showModal()
  $('.inside').scrollTop=$('.sheet').scrollTop=0
}
document.addEventListener('click',event=>{
  if(!event.target.closest('#burger'))menu(false)
  const button=event.target.closest('[data-id]')
  if(button)openCard(Number(button.dataset.id),button.id==='ship')
})
$('#colors').onchange=()=>{
  $('#custom').hidden=fields.shade.value!=='Своя'
  if(!$('#custom').hidden)fields.palette.focus()
}
modal.oncancel=e=>{if(pending)e.preventDefault()}
$('.close').onclick=$('#done').onclick=()=>{if(!pending)modal.close()}
modal.onclick=e=>{if(!pending&&e.target===modal)modal.close()}
function fail(field,message){
  error.textContent=message
  if(field)field.focus()
  error.scrollIntoView({block:'nearest'})
}
function clean(s){return s.replace(/\s+/g,' ').trim()}
function summary(){
  return [
    $('#title').textContent,items[current][1],
    current===-2&&clean(fields.occasion.value)&&'Повод — '+clean(fields.occasion.value),
    current===-2&&clean(fields.venue.value)&&'Место — '+clean(fields.venue.value),
    current===-2&&clean(fields.space.value)&&'Размер — '+clean(fields.space.value),
    !$('#num').hidden&&fields.age.value&&'Цифра '+fields.age.value,
    !$('#colors').hidden&&'Цвет — '+($('#custom').hidden?fields.shade.value:clean(fields.palette.value)),
    !$('#insc').hidden&&clean(fields.phrase.value)&&'Надпись — '+clean(fields.phrase.value),
    fields.date.value.split('-').reverse().join('.'),
    !$('#receive').hidden&&shipping()
  ].filter(Boolean).join(' · ')
}
function next(){
  if(!$('#num').hidden&&!fields.age.validity.valid)return fail(fields.age,'Укажи одну или две цифры.')
  if(!$('#custom').hidden&&!clean(fields.palette.value))return fail(fields.palette,'Укажи свои оттенки.')
  if(!fields.date.validity.valid)return fail(fields.date,'Выбери сегодняшнюю или будущую дату.')
  $('#total').textContent=summary()
  step(true)
}
$('#next').onclick=next
$('#back').onclick=()=>step(false)
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
form.onsubmit=async event=>{
  event.preventDefault()
  if(pending)return
  if($('#second').hidden)return next()
  const name=clean(fields.person.value),phone=clean(fields.phone.value)
  if(!/\p{L}.*\p{L}/u.test(name))return fail(fields.person,'Укажи имя, минимум две буквы.')
  if(!/^[+\d() -]+$/.test(phone)||!/^([78]\d{10}|9\d{9})$/.test(phone.replace(/\D/g,'')))return fail(fields.phone,'Проверь номер телефона, например +7 900 000-00-00.')
  if(!fields.agree.checked)return fail(fields.agree,'Подтверди согласие на обработку данных.')
  const payload={site:location.hostname,name,phone,details:'Макет vozpriz, '+summary(),comment:clean(fields.comment.value),website:fields.website.value}
  pending=true
  error.textContent=''
  $('#send').textContent='Отправляю…'
  form.querySelectorAll('input,textarea,button').forEach(el=>el.disabled=true)
  try{
    const response=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(24000)})
    if(!response.ok||(await response.json()).ok!==true)throw Error()
    form.hidden=true
    $('#thanks').hidden=false
    $('#done').focus()
  }catch{
    error.innerHTML='Не удалось подтвердить отправку. Данные сохранены в форме. Со студией можно связаться <a href="https://vk.ru/vozpriz" target="_blank" rel="noopener">в ВК</a> или <a href="tel:+79602906212">по телефону</a>.'
    error.scrollIntoView({block:'nearest'})
  }finally{
    pending=false
    $('#send').textContent='Отправить заявку'
    form.querySelectorAll('input,textarea,button').forEach(el=>el.disabled=false)
  }
}
const place=$('#place'), periods=[...document.querySelectorAll('.periods button')]
let night=0
for(const opt of [...fields.area.options].slice(2))place.add(opt.cloneNode(true))
place.add(fields.area.options[1].cloneNode(true))
function fare(index,time){
  return [0,0,250,300,300,300,350][index]*(time?2:1)
}
function quote(){
  const index=[...fields.area.options].findIndex(x=>x.value===place.value)
  $('.periods').hidden=index===1
  $('.cost span').textContent=index===1?'Самовывоз':'Стоимость доставки'
  $('.cost strong').textContent=fare(index,night)+' ₽'
  $('.terms').textContent=index===1?'С 8:00 до 23:00 по договорённости. Скидка 5% по промокоду ЗАБЕРУ.':'В праздники и для крупных заказов тариф выше. Обсудим его отдельно.'
  periods.forEach((b,i)=>b.setAttribute('aria-pressed',i===night))
}
place.onchange=quote
periods.forEach((b,i)=>b.onclick=()=>{night=i;quote()})
quote()
function shipping(){
  const index=fields.area.selectedIndex
  $('#when').hidden=index<2
  const cost=fare(index,fields.period.selectedIndex)
  $('#rate').textContent=index===0?'':index===1?'С 8:00 до 23:00 по договорённости. Скидка 5% по промокоду ЗАБЕРУ.':'Обычная доставка — '+cost+' ₽. В праздники и для крупных заказов тариф выше, уточню отдельно.'
  return 'Получение — '+fields.area.value+(index>=2?', '+fields.period.value+', базовый тариф '+cost+' ₽':'')
}
fields.area.onchange=fields.period.onchange=shipping
form.addEventListener('input',()=>{if(!error.querySelector('a'))error.textContent=''})

const themes=[
  ['Чёрный с золотом','На день рождения в стиле Black Party я собрала два фонтана с золотой поталью и конфетти. Поставь их по краям кадра, чтобы в центре осталось место для друзей.'],
  ['Именная звезда','Для любителя видеоигр — джойстик, красные шары на длинных лентах и звезда с именем. Шары можно расставить шире, если в кадре будет вся команда.'],
  ['Цифра и звёзды','Большая цифра показывает, сколько лет имениннику. Рядом — любимый герой, сверху — шары с лентами. Цвет и цифру подберу под твой праздник.']
]
let zoneIndex=0
const snaps=[...document.querySelectorAll('.snap')]
function changeZone(index){
  zoneIndex=(index+snaps.length)%snaps.length
  snaps.forEach((card,i)=>{
    const pos=(i-zoneIndex+snaps.length)%snaps.length
    card.dataset.pos=pos
    card.setAttribute('aria-label',(pos?'Показать пример ':'Обсудить фотозону ')+themes[i][0])
  })
  $('.turn span').textContent=(zoneIndex+1)+' / '+snaps.length
  $('.story h3').textContent=themes[zoneIndex][0]
  $('.story p').textContent=themes[zoneIndex][1]
}
$('#prev').onclick=()=>changeZone(zoneIndex-1)
$('#nextZone').onclick=()=>changeZone(zoneIndex+1)
snaps.forEach((card,i)=>card.onclick=()=>i===zoneIndex?openCard(-2):changeZone(i))
changeZone(0)

const stack=$('.stack')
let startTouch
stack.addEventListener('touchstart',event=>{
  startTouch=event.touches.length===1?event.touches[0]:null
},{passive:true})
stack.addEventListener('touchend',event=>{
  if(!startTouch)return
  const touch=event.changedTouches[0]
  const dx=touch.clientX-startTouch.clientX
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(touch.clientY-startTouch.clientY)){
    if(event.cancelable)event.preventDefault()
    changeZone(zoneIndex+(dx<0?1:-1))
  }
  startTouch=null
},{passive:false})
