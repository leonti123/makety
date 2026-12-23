  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const menu=open=>{$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>menu(!!e.target.closest('#menu')&&!$('#nav').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const slides=[
 ['party','Все в сборе!','Дети с аквагримом и аниматор у фотозоны Happy House','62%'],
 ['face','Время аквагрима','Аниматор рисует узор на лице девочки','45%'],
 ['team','Суперкоманда','Бэтмен и ребята с мечами из шаров','66%'],
 ['cake','А вот и торт!','Бэтмен выносит именинный торт','24%'],
 ['candles','Загадай желание!','Девочка задувает свечи на торте','48%']
]
let slide=0
for(const button of $$('[data-step]'))button.onclick=()=>{
 slide=(slide+Number(button.dataset.step)+slides.length)%slides.length
 const [file,text,alt,y]=slides[slide]
 $('#mainpic').src='img/'+file+'.webp'
 $('#mainpic').alt=alt
 $('#mainpic').style.objectPosition=slide?'50% '+y:''
 $('#cap').textContent=text
}
const room=[
 [457241850,'Общий вид игровой с горкой'],[457243815,'Лабиринт с сухим бассейном'],[457242441,'Стол для родителей'],[457241849,'Батут и игровые домики'],
 [457241485,'Детская лавка'],[457241487,'Гараж с заправкой'],[457241488,'Игрушечная больница'],[457241852,'Игровая улица и столы']
]
for(const [id,title] of room){
 let btn=document.createElement('button')
 btn.innerHTML='<img loading="lazy" src="img/'+id+'.webp" alt="'+title+'">'
 btn.onclick=()=>{$('#zoom img').src=btn.firstChild.src;$('#zoom img').alt=title;$('#zoom').showModal()}
 $('#gallery').append(btn)
}
for(const dlg of $$('dialog')){
 dlg.querySelector('.close').onclick=()=>dlg.close()
 dlg.addEventListener('click',e=>{const r=dlg.getBoundingClientRect()
  if(!pending && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dlg.close()})
}
const money=n=>String(n).replace(/(\d)(?=(\d{3})+$)/g,'$1 ')+' ₽'
const services=[
 ['anim','Аниматор',4000,'Игры, танцы, конкурсы и аквагрим · 1 час','img/face.webp',60],
 ['craft','Мастер-класс',2500,'Выберите занятие. Поделку можно забрать домой.','paint.svg',0],
 ['dance','Серебряная дискотека',2000,'Танцы под любимые треки со светомузыкой · 30 мин','disco.svg',30],
 ['show','Шоу мыльных пузырей',3800,'Пенные башни и погружение в гигантский пузырь · 30–40 мин','img/bubbles.webp',40]
]
const crafts=['Эбру · 30 мин','Мыловарение · 30 мин','Слайм','Рисунок песком','Роспись фигурок и подвесок']
for(const [key,title,price,detail,img] of services){
 let wrap=document.createElement('div')
 wrap.innerHTML='<label class="addon"><img loading="lazy" alt="" src="'+img+'"><span>'+title+'<small>'+detail+'</small><b>+ '+money(price)+'</b></span><input id="'+key+'" type="checkbox"></label>'
 if(key==='craft')wrap.innerHTML+='<label class="extraOpt" hidden>Какой мастер-класс?<select id="work">'+crafts.map(t=>'<option>'+t+'</option>').join('')+'</select></label>'
 if(key==='anim')wrap.innerHTML+='<label class="extraOpt" hidden>Любимый герой <small>по желанию</small><input type="text" maxlength="60" placeholder="Например, Бэтмен" id="character"></label>'
 $('#extras').append(wrap)
}
let kids=8,rate=0,details='',total=0
const date=$('#date'),rates=$$('[data-rate]'),character=$('#character'),work=$('#work')
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date())
date.min=today()
const clean=s=>s.trim().replace(/\s+/g,' ')
function update(){
 $('#kids').textContent=kids
 $('#more').disabled=kids===14
 $('#less').disabled=kids===1
 rates.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===rate)))
 $('#explain').textContent=(date.value?'Выбранная дата определяет тариф. Смена тарифа сбросит дату. ':'')+'До 8 детей включено. С девятого ребёнка доплата 350 ₽ за каждого. За детским столом до 14 мест.'
 const day=date.value?date.value.split('-').reverse().join('.')+' ('+['Вс','Пн','Вт','Ср','Чт','Пт','Сб'][date.valueAsDate.getUTCDay()]+')':(rate?'Пт – Вс':'Пн – Чт')
 const rows=[['Лофт на 3 часа · '+day,rate?6800:5800]]
 if(kids>8)rows.push(['Доплата за детей ('+(kids-8)+' × 350 ₽)',(kids-8)*350])
 let duration=0,unknown=false
 for(const [key,title,price,,,minutes] of services){
  let box=$('#'+key),opt=box.closest('.addon').nextElementSibling
  if(opt)opt.hidden=!box.checked
  if(!box.checked)continue
  let text=title
  if(key==='craft'){
   text+=' · '+work.value
   if(work.selectedIndex<2)duration+=30
   else unknown=true
  }
  if(key==='anim'&&clean(character.value))text+=' · '+clean(character.value)
  duration+=minutes
  rows.push([text,price])
 }
 total=rows.reduce((s,row)=>s+row[1],0)
 $('#rows').replaceChildren()
 for(const [title,price] of rows){
  const row=document.createElement('div');row.className='line'
  const name=document.createElement('span'),value=document.createElement('b')
  name.textContent=title;value.textContent=money(price);row.append(name,value);$('#rows').append(row)
 }
 $('#sum').textContent=$('#mini b').textContent=money(total)
 $('#time').textContent='Детей — '+kids+'. '+(unknown?'Уточним длительность мастер-класса и время на чаепитие.':duration?'На игры и стол останется '+($('#show').checked?'около ':'')+(180-duration)+' мин без учёта перерывов.':'Всё время в вашем распоряжении.')
 details='Детей — '+kids+', '+rows.map(([t,v])=>t+' '+money(v)).join(', ')+', итого '+money(total)
}
rates.forEach((b,i)=>b.onclick=()=>{if(rate!==i)date.value='';rate=i;update()})
date.oninput=()=>{if(date.value)rate=Number([0,5,6].includes(date.valueAsDate.getUTCDay()));update()}
$('#more').onclick=()=>{kids=Math.min(14,kids+1);update()}
$('#less').onclick=()=>{kids=Math.max(1,kids-1);update()}
$('#extras').oninput=e=>{
 if(!$('#anim').checked)character.value=''
 if(!$('#craft').checked)work.selectedIndex=0
 update()
}
$('#reset').onclick=()=>{
 kids=8;rate=0;date.value='';character.value='';work.selectedIndex=0
 $$('.addon input').forEach(el=>el.checked=false);update()
}
$('#mini button').onclick=()=>$('.bill').scrollIntoView({block:'center'})
function sticky(){
 $('#mini').hidden=innerWidth>900||$('#calc').getBoundingClientRect().top>110||$('.bill').getBoundingClientRect().top<innerHeight-35
}
addEventListener('scroll',sticky,{passive:true});addEventListener('resize',sticky);update();sticky()
const form=$('#lead'),nameField=form.elements.name,phone=form.elements.phone,send=form.querySelector('button')
$('#request').onclick=()=>{
 date.min=today();if(!date.reportValidity())return
 update()
 $('#choice').replaceChildren('Детей — '+kids,...[...$('#rows').children].map(r=>r.cloneNode(true)))
 $('#amount').textContent='Итого '+money(total)
 $('#order').showModal()
}
nameField.oninput=()=>nameField.setCustomValidity('')
phone.oninput=()=>phone.setCustomValidity('')
let pending=false
$('#order').addEventListener('cancel',e=>{if(pending)e.preventDefault()})
form.onsubmit=async e=>{
 e.preventDefault()
 if(pending)return
 if(!/\p{L}/u.test(nameField.value)){nameField.setCustomValidity('Введите имя');nameField.reportValidity();return}
 if(!/^[+\d\s()\-]+$/.test(phone.value)||!/^([78]?\d{10})$/.test(phone.value.replace(/\D/g,''))){phone.setCustomValidity('Введите номер из 10 цифр или 11 цифр с 7 или 8');phone.reportValidity();return}
 const payload={site:location.hostname,name:clean(nameField.value),phone:clean(phone.value),details:clean('Макет happyhouse67, '+details),comment:clean(form.elements.comment.value),website:form.elements.website.value}
 pending=true;send.disabled=$('#order .close').disabled=true;$('#error').hidden=true
 send.textContent='Отправляем…'
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)})
  if(!res.ok||!(await res.json()).ok)throw Error('delivery')
  form.hidden=true;$('#thanks').hidden=false;$('#title').textContent='Заявка отправлена'
  form.elements.comment.value=nameField.value=phone.value=''
 }catch{$('#error').hidden=false}
 finally{pending=false;send.disabled=$('#order .close').disabled=false;send.textContent='Отправить тестовую заявку'}
}
$('#order').onclose=()=>{form.hidden=false;$('#error').hidden=$('#thanks').hidden=true;$('#title').textContent='Уточнить дату'}
