const items = [
  ['school',0,'Роспись для класса','500 ₽','Распишем имбирные пряники глазурью и украсим посыпками. За 30–60 минут каждый сделает свой подарок. Материалы и упаковка входят в занятие.','school'],
  ['flower',0,'Ромашка в подарок','По запросу','Весенняя роспись. Нарисуем белые лепестки, добавим яркую серединку и соберём пряничный подарок.','flowers'],
  ['winter',0,'Новогодняя роспись','По запросу','Овечка в пушистой шубке и домик под снегом. Научимся рисовать глазурью мелкие детали.','winter'],
  ['company',0,'Корпоратив','500 ₽','Роспись фирменных пряников. На один пряник уходит около 20 минут. Можем работать с группами по 20 человек.','tulip'],
  ['spring',0,'Масленица и Пасха','400–500 ₽','Расписываем весенние фигурки. Для школьной пасхальной программы хватит одного урока. Комплект и цену уточним для вашей группы.','spring'],
  ['solo',0,'От теста до росписи','5 000 ₽','Индивидуальный урок. Раскатаем тесто, испечём и распишем пряники. Обсудим хранение, упаковку и себестоимость.','box'],
  ['newyear',0,'Снеговик и медвежонок','500 ₽','Два новогодних пряника за 40 минут. От 4 лет, от 10 до 40 участников одновременно.','snow'],
  ['feb',0,'К 23 февраля','500 ₽','Роспись пряников по готовому контуру для детей и взрослых. Цвета и посыпки каждый выбирает сам.'],
  ['may',0,'Ко Дню Победы','500 ₽','Украсим тематические пряники к 9 Мая. Цветную глазурь, посыпки и упаковку привезу.'],
  ['june',0,'Ко Дню России','200 ₽','Один пряник, материалы и упаковка. На группу нужно 20–30 минут. Минимальная стоимость выезда 5 000 ₽.'],
  ['candy',1,'Карамель и леденцы','300 ₽ за участника','Сварим карамель, разольём по формам и украсим леденцы. Готовые сладости упакуем в пакетики. Рецепт можно забрать.','candy'],
  ['wax',1,'Свечи из вощины','300 ₽','Сделаем свечу из листа медовой вощины. Можно участвовать с трёх лет. Подойдёт и для большой группы.'],
  ['tea',1,'Купаж чая','450 ₽','За 30–40 минут каждый соберёт свою чайную смесь и упакует её для домашнего чаепития.'],
  ['choco',1,'Шоколадная колбаска','5 500 ₽','Приготовим десерт из печенья и какао, завернём в пергамент и заберём вместе с рецептом. 40–60 минут, удобно для 8–12 гостей.'],
  ['kit',2,'Набор для росписи','1 900 ₽','15 пряников, глазурь разных цветов и посыпки для домашнего занятия. Формы можно выбрать.','start'],
  ['color',2,'Пряничные раскраски','300 ₽ за штуку','Раскраска с кисточкой в коробке. Два пряника в одной коробке стоят 500 ₽. Есть рисунки к 23 февраля.','color'],
  ['lolly',2,'Леденцы ручной работы','50 ₽','Малиновые леденцы на палочке. Для компании можно обсудить оформление с логотипом.','lolly'],
  ['ginger',2,'Медово-имбирные пряники','900 ₽','Пряники ручной работы. Состав набора и оформление обсудим перед заказом.','ginger'],
  ['mitten',2,'Варежка с логотипом','180 ₽','Пряник в форме варежки с вашей символикой для коллег и партнёров.','mitten'],
  ['tree',2,'Ёлочка и варежка','180 ₽','Новогодние пряники высотой 11 см. Ёлочка в прозрачном пакетике с бантом.','tree'],
  ['eight',2,'Восьмёрка к 8 Марта','180 ₽','Пряник с весенним рисунком. Вариант принта выберем перед заказом.'],
  ['schoolgift',2,'Пятёрка для школьника','200 ₽','Красная пряничная пятёрка с белым узором к началу учебного года или окончанию четверти.','five'],
  ['car',2,'Машинка','200 ₽','Фигурный пряник в виде машинки. Детали оформления можно уточнить при заказе.','car'],
  ['autumn',2,'Осенняя коробочка','1 000 ₽','Подарочный набор с осенними мотивами в коробке с прозрачной крышкой.','autumn']
]
const $ = s=>document.querySelector(s)
const form=$('form'), {day,qty,phone,comment,consent}=form.elements
const person=form.elements.namedItem('name')
const share=$('dialog'), msg=$('#message')
const url=new URL(location.href)
const today=new Date()
day.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-')
const imageOf=item=>'img/'+(item[5]||'master')+'.webp'
const tabs=[...document.querySelectorAll('.filters button')]
let chosen=items.find(a=>a[0]===url.searchParams.get('idea'))||items[0]
function toggle(open){
  $('#menu').classList.toggle('open',open)
  $('#burger').setAttribute('aria-expanded',open)
}
$('#burger').onclick=()=>toggle(!$('#menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function render(n){
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
  const list=items.filter(a=>a[1]===n).sort((a,b)=>Number(!!b[5])-Number(!!a[5]))
  const cards=list.map(([id,,title,price,details,picture])=>
    `<article class="card ${picture?'':'text'}">${picture?'<img src="img/'+picture+'.webp" alt="">':''}<h3>${title}</h3><p>${details}</p><button data-id="${id}" aria-label="Выбрать — ${title}, ${price}">${price}<span>Выбрать ↗</span></button></article>`)
  $('#cards').innerHTML=cards.join('')
}
tabs.forEach((b,n)=>b.onclick=()=>render(n))
function cleanResult(){
  $('#planerror').textContent=$('#sent').textContent=$('#error').textContent=''
  $('#fallback').hidden=true
  $('form button').hidden=false
}
function show(next){
  const [id,group,title,price,description,picture]=next
  if(next!==chosen&&location.protocol==='https:')history.replaceState(null,'',location.pathname+'?idea='+id+'#plan')
  const gift=group===2, solo=id==='solo'
  if((chosen[1]===2)!==gift||chosen[0]==='solo'||solo)qty.value=''
  if(chosen!==next){comment.value='';consent.checked=false}
  chosen=next
  cleanResult()
  qty.disabled=solo
  if(solo)qty.value=1
  $('#subject').textContent=title
  $('#rate').textContent=price
  $('#info').textContent=description
  $('#amount').textContent=gift?'Количество':'Участников'
  comment.placeholder=gift?'Оформление, упаковка, пожелания':'Возраст ребят, район, пожелания к теме'
  $('#request').textContent=gift?'Уточнить заказ':'Уточнить свободную дату'
  $('#enlarge').hidden=!picture
  if(picture)$('#sample').src=id==='flower'?'img/daisy.webp':imageOf(next)
  $('#sharetitle').textContent=gift||solo||id==='company'?'Поделиться идеей':'Для родительского чата'
  $('.sharebox p').textContent=gift?'Скопируйте описание со ссылкой для обсуждения. Имя и телефон не попадут в сообщение.':'Скопируйте программу со ссылкой на пример. Имя и телефон в сообщение не попадут.'
}
$('#cards').onclick=e=>{
  const button=e.target.closest('button')
  if(!button||form.dataset.busy)return
  show(items.find(a=>a[0]===button.dataset.id))
  $('#plan').scrollIntoView()
  $('#plan').focus({preventScroll:true})
}
render(chosen[1])
show(chosen)
day.value=url.searchParams.get('date')||''
if(!day.validity.valid)day.value=''
if(!qty.disabled&&/^\d{1,4}$/.test(url.searchParams.get('qty')))qty.value=Number(url.searchParams.get('qty'))||''
const dateText=()=>day.value.split('-').reverse().join('.')
const qtyText=()=>$('#amount').textContent+' — '+qty.value
function validPlan(optional=false){
  $('#planerror').textContent=''
  if(day.validity.badInput||(!optional||day.value)&&!day.validity.valid)return fail(day,'Выберите сегодняшнюю или будущую дату')
  if(qty.validity.badInput||(!optional||qty.value)&&!qty.validity.valid)return fail(qty,'Введите целое число от 1 до 9999')
  return true
}
function fail(input,message){
  $(input===day||input===qty?'#planerror':'#error').textContent=message
  input.focus()
  return false
}
$('#share').onclick=()=>{
  if(!validPlan(true))return
  $('#planerror').textContent=''
  const link=new URL('https://demo.leontiweb.ru/yartoys/')
  link.searchParams.set('idea',chosen[0])
  if(day.value)link.searchParams.set('date',day.value)
  if(qty.value)link.searchParams.set('qty',qty.value)
  link.hash='plan'
  msg.value=[chosen[1]===2?'Как вам идея подарка?':'Как вам такой мастер-класс в Ярославле?',chosen[2]+'. '+chosen[4],day.value?'Предлагаю дату '+dateText()+'.':'',qty.value?qtyText()+'.':'',chosen[3]==='По запросу'?'Цену нужно уточнить у Марии.':'Ориентир из витрины — '+chosen[3]+'. Итог уточним у Марии.','Дата пока не согласована.',link.href].filter(Boolean).join('\n')
  $('#status').textContent=''
  share.showModal()
}
$('#close').onclick=()=>share.close()
$('#copy').onclick=async()=>{
  msg.select()
  try{await navigator.clipboard.writeText(msg.value);$('#status').textContent='Скопировано. Теперь вставьте текст в чат.'}
  catch{$('#status').textContent='Текст выделен. Выберите «Копировать» на устройстве.'}
}
const oneLine=s=>s.trim().replace(/\s*\n\s*/g,', ').replace(/\s+/g,' ')
form.oninput=day.oninput=qty.oninput=cleanResult
const zoom=$('#zoom')
$('#enlarge').onclick=()=>{
  $('#zoom img').src=$('#sample').src
  $('#zoom img').alt=chosen[2]
  zoom.showModal()
}
$('#zoom button').onclick=()=>zoom.close()
for(const dialog of [zoom,share])dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return
  const r=dialog.getBoundingClientRect()
  if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)dialog.close()
})
form.onsubmit=async e=>{
  e.preventDefault()
  if(form.dataset.busy)return
  cleanResult()
  if(!validPlan())return
  if(!/\p{L}.*\p{L}/u.test(person.value))return fail(person,'Введите имя')
  if(!/^[+\d ().-]+$/.test(phone.value)||!/^([78])\d{10}$/.test(phone.value.replace(/\D/g,'')))return fail(phone,'Введите номер из 11 цифр с +7 или 8')
  if(!consent.checked)return fail(consent,'Подтвердите согласие на обработку данных')
  const body=JSON.stringify({site:location.hostname,name:oneLine(person.value),phone:phone.value.trim(),website:form.elements.website.value,details:['Макет yartoys',chosen[2],chosen[3],'Желаемая дата '+dateText(),qtyText()].join(', '),comment:oneLine(comment.value)})
  const controls=[...form.elements,...document.querySelectorAll('#cards button,.filters button')].filter(a=>!a.disabled)
  const submit=$('form button')
  controls.forEach(c=>c.disabled=true)
  form.dataset.busy='1'
  submit.textContent='Отправляем…'
  try{
    const response=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body,signal:AbortSignal.timeout(25000)})
    if(!response.ok||(await response.json()).ok!==true)throw Error()
    $('#sent').textContent='Спасибо, заявка принята!'
    submit.hidden=true
  }catch{$('#fallback').hidden=false}
  finally{
    delete form.dataset.busy
    controls.forEach(c=>c.disabled=false)
    submit.textContent='Отправить заявку'
  }
}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
