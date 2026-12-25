const items = [
  ['school',0,'Роспись для класса','500 ₽','За 30–60 минут распишем пряники глазурью и украсим посыпками. Материалы и упаковку Мария привезёт в класс.','school'],
  ['flower',0,'Ромашка в подарок','По запросу','Нарисуем белые лепестки, добавим яркую серединку и соберём пряничный букет. Каждый заберёт подарок с собой.','flowers'],
  ['winter',0,'Новогодняя роспись','По запросу','Овечка в пушистой шубке и домик под снегом. Научимся рисовать глазурью мелкие детали.','winter'],
  ['company',0,'Корпоратив','500 ₽','Роспись фирменных пряников. На один пряник уходит около 20 минут. Можем работать с группами по 20 человек.','tulip'],
  ['spring',0,'Масленица и Пасха','400–500 ₽','Расписываем весенние фигурки. Для школьной пасхальной программы хватит одного урока. Комплект и цену уточним для вашей группы.','spring'],
  ['solo',0,'От теста до росписи','5 000 ₽','Индивидуальный урок. Раскатаем тесто, испечём и распишем пряники. Обсудим хранение, упаковку и себестоимость.','box'],
  ['newyear',0,'Снеговик и медвежонок','500 ₽','Два новогодних пряника за 40 минут. От 4 лет, от 10 до 40 участников одновременно.','snowpair'],
  ['feb',0,'К 23 февраля','500 ₽','За 40 минут распишем по контуру два пряника. Для малышей есть пряничные сказки и загадки. От трёх лет.','planes'],
  ['may',0,'Ко Дню Победы','500 ₽','Украсим тематические пряники к 9 Мая. Цветную глазурь, посыпки и упаковку привезу.','may'],
  ['june',0,'Ко Дню России','200 ₽','Один пряник, материалы и упаковка. На группу нужно 20–30 минут. Минимальная стоимость выезда 5 000 ₽.','june'],
  ['candy',1,'Карамель и леденцы','300 ₽ за участника','Сварим карамель, разольём по формам и украсим леденцы. Готовые сладости упакуем в пакетики. Рецепт можно забрать.','candy'],
  ['wax',1,'Свечи из вощины','300 ₽','Сделаем свечу из листа медовой вощины. Можно участвовать с трёх лет. Подойдёт и для большой группы.','wax'],
  ['tea',1,'Купаж чая','450 ₽','За 30–40 минут каждый соберёт свою чайную смесь и упакует её для домашнего чаепития.','tea'],
  ['choco',1,'Шоколадная колбаска','5 500 ₽','Приготовим десерт из печенья и какао, завернём в пергамент и заберём вместе с рецептом. 40–60 минут, удобно для 8–12 гостей.','choco'],
  ['kit',2,'Набор для росписи','1 900 ₽','15 пряников, глазурь разных цветов и посыпки для домашнего занятия. Формы можно выбрать.','start'],
  ['color',2,'Пряничные раскраски','300 ₽ за штуку','Раскраска с кисточкой в коробке. Два пряника в одной коробке стоят 500 ₽. Есть рисунки к 23 февраля.','color'],
  ['lolly',2,'Леденцы ручной работы','50 ₽','Малиновые леденцы на палочке. Для компании можно обсудить оформление с логотипом.','lolly'],
  ['ginger',2,'Медово-имбирные пряники','900 ₽','Пряники ручной работы. Состав набора и оформление обсудим перед заказом.','ginger'],
  ['mitten',2,'Варежка с логотипом','180 ₽','Пряник в форме варежки с вашей символикой для коллег и партнёров.','mitten'],
  ['tree',2,'Ёлочка и варежка','180 ₽','Новогодние пряники высотой 11 см. Ёлочка в прозрачном пакетике с бантом.','tree'],
  ['eight',2,'Восьмёрка к 8 Марта','180 ₽','Пряник с весенним рисунком. Вариант принта выберем перед заказом.','eight'],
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
const isIcon=id=>['wax','tea','choco'].includes(id)
const imageOf=item=>'img/'+item[5]+(isIcon(item[0])?'.svg':'.webp')
const tabs=[...document.querySelectorAll('.filters button')]
let chosen=items.find(a=>a[0]===url.searchParams.get('idea'))||items[0]
function toggle(open){
  $('#menu').classList.toggle('open',open)
  $('#burger').setAttribute('aria-expanded',open)
}
$('#burger').onclick=()=>toggle(!$('#menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const compact=matchMedia('(max-width: 840px)')
const cards=$('#cards')
const panel=document.createElement('section')
panel.id='detail'
panel.setAttribute('aria-label','Подробности')
const pairs={
  school:['school','paint','Материалы','На занятии'],
  flower:['flowers','daisy','Ромашки','В упаковке'],
  winter:['winter','snow','Домик и овечка','Другие фигурки'],
  spring:['spring','eggs','Петушки','Пасхальные яйца'],
  tree:['tree','glove','Ёлочка','Варежка']
}
let example=pairs[chosen[0]]&&url.searchParams.get('photo')==='2'?1:0
function exampleLabel(){
  const pair=pairs[chosen[0]]
  return pair?pair[example+2]:''
}
function rememberPhoto(){
  if(!pairs[chosen[0]])return
  $('#sample').src='img/'+pairs[chosen[0]][example]+'.webp'
  $('#variant').textContent=exampleLabel()
}
let preview
function positionDetail(){
  const row=cards.querySelector('[aria-expanded=true]')
  panel.hidden=!row
  if(!row)return
  if(compact.matches)row.after(panel)
  else $('#reader').append(panel)
}
compact.addEventListener('change',()=>{
  if(!compact.matches&&!cards.querySelector('[aria-expanded=true]'))expand(preview)
  else positionDetail()
})
function expand(item,focusRow=false){
  preview=item
  if(item!==chosen){
    show(item)
    if(location.protocol==='https:')history.replaceState(null,'',location.pathname+'?idea='+item[0]+'#programs')
  }
  const [id,group,title,price,description]=item
  const row=cards.querySelector('[data-id="'+id+'"]')
  const collapse=focusRow&&compact.matches&&row.getAttribute('aria-expanded')==='true'
  for(const button of cards.querySelectorAll('.pick'))button.setAttribute('aria-expanded',button===row&&!collapse)
  const src=imageOf(item), pair=pairs[id]
  panel.innerHTML=`
    <div class="showcase">
      ${isIcon(id)?'<img class="pictogram" alt="" src="'+src+'">':'<button type="button" class="closer" aria-label="Увеличить фото" aria-haspopup="dialog"><img src="'+src+'" alt="'+title+'"></button>'}
    </div>
    ${pair?'<div class="variants"><button aria-pressed="true">'+pair[2]+'</button><button aria-pressed="false">'+pair[3]+'</button></div>':''}
    <div class="info"><h3>${title}</h3><p>${description}</p>
    <div class="bookEnd"><strong>${price}</strong><button class="btn" id="choose">${group===2?'Выбрать подарок':'Выбрать дату'} <span>↓</span></button></div></div>`
  positionDetail()
  const larger=panel.querySelector('.closer')
  if(larger)larger.onclick=()=>view(larger.firstChild.src,larger.firstChild.alt)
  if(pair){
    const choices=panel.querySelectorAll('.variants button')
    function selectPhoto(i){
      example=i
      const photo=larger.firstChild
      photo.src='img/'+pair[i]+'.webp'
      photo.alt=title+' · '+pair[i+2]
      choices.forEach((c,j)=>c.setAttribute('aria-pressed',j===i))
      rememberPhoto()
    }
    choices.forEach((b,i)=>b.onclick=()=>{
      selectPhoto(i)
      cleanResult()
    })
    selectPhoto(example)
  }
  panel.querySelector('#choose').onclick=()=>{
    if(form.dataset.busy)return
    if(location.protocol==='https:')history.replaceState(null,'',location.pathname+'?idea='+id+(example?'&photo=2':'')+'#plan')
    $('#plan').scrollIntoView()
    $('#plan').focus({preventScroll:true})
  }
  if(focusRow&&compact.matches)row.scrollIntoView({block:collapse?'nearest':'start'})
}
function render(n){
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
  const list=items.filter(a=>a[1]===n)
  panel.remove()
  cards.innerHTML=list.map(item=>{
    const [id,,title,price]=item
    return `<button class="pick" type="button" data-id="${id}" aria-controls="detail" aria-expanded="false">
      <img src="${imageOf(item)}" alt=""><span>${title}</span><b>${price}</b><i aria-hidden="true"></i>
    </button>`
  }).join('')
  expand(chosen[1]===n?chosen:list[0])
}
tabs.forEach((b,n)=>b.onclick=()=>render(n))
cards.onclick=e=>{
  const button=e.target.closest('.pick')
  if(button&&!form.dataset.busy)expand(items.find(a=>a[0]===button.dataset.id),true)
}
$('#plan .simple').onclick=()=>render(chosen[1])
function cleanResult(){
  $('#planerror').textContent=$('#sent').textContent=$('#error').textContent=''
  $('#fallback').hidden=true
  $('form button').hidden=false
}
function show(next){
  const [id,group,title,price,description,picture]=next

  const gift=group===2, solo=id==='solo'
  if((chosen[1]===2)!==gift||chosen[0]==='solo'||solo)qty.value=''
  if(chosen!==next){comment.value='';consent.checked=false;example=0}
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
  $('#enlarge').hidden=!picture||isIcon(id)
  $('#ideaIcon').hidden=!isIcon(id)
  if(isIcon(id))$('#ideaIcon').src=imageOf(next)
  $('#variant').textContent=''
  if(pairs[id])rememberPhoto()
  else if(picture&&!isIcon(id))$('#sample').src=imageOf(next)
  $('#sharetitle').textContent=gift||solo||id==='company'?'Поделиться идеей':'Для родительского чата'
  $('#plan .simple').textContent=gift?'Другой подарок':'Другая программа'
  $('.sharebox p').textContent=gift?'Скопируйте описание со ссылкой для обсуждения. Имя и телефон не попадут в сообщение.':'В тексте будут программа и ссылка на ваш выбор. Имя и телефон останутся в форме.'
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
  if(example)link.searchParams.set('photo','2')
  if(day.value)link.searchParams.set('date',day.value)
  if(qty.value)link.searchParams.set('qty',qty.value)
  link.hash='plan'
  msg.value=[chosen[1]===2?'Как вам идея подарка?':'Как вам такой мастер-класс в Ярославле?',chosen[2]+'. '+chosen[4],exampleLabel()?'Пример «'+exampleLabel()+'».':'',day.value?'Предлагаю дату '+dateText()+'.':'',qty.value?qtyText()+'.':'',chosen[3]==='По запросу'?'Цену нужно уточнить у Марии.':'Ориентир из витрины — '+chosen[3]+'. Итог уточним у Марии.','Дата пока не согласована.',link.href].filter(Boolean).join('\n')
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
function view(src,alt){
  $('#zoom img').src=src
  $('#zoom img').alt=alt
  zoom.showModal()
}
document.querySelectorAll('.stepPhoto').forEach(button=>{
  const img=button.querySelector('img')
  button.onclick=()=>view(img.src,img.alt)
})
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
  const body=JSON.stringify({site:location.hostname,name:oneLine(person.value),phone:phone.value.trim(),website:form.elements.website.value,details:['Макет yartoys',chosen[2],exampleLabel()?'Пример — '+exampleLabel():'',chosen[3],'Желаемая дата '+dateText(),qtyText()].filter(Boolean).join(', '),comment:oneLine(comment.value)})
  const controls=[...form.elements,...document.querySelectorAll('.book button,.filters button')].filter(a=>!a.disabled)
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
