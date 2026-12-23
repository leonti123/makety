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
const memories=[
 ['bubbles','Поймать пузырь'],['lady','В гостях у Леди Баг'],['friends','На батуте с подругой'],['wizards','Праздник в Хогвартсе'],
 ['tiger','В бассейне с шариками'],['giant','Внутри большого пузыря'],['cafe','Игра в кафе'],['candles','Задуть свечи']
]
const albums=[memories,room],zoom=$('#zoom')
let album=0,photo=0
function showPhoto(n){
 const list=albums[album]
 photo=(n+list.length)%list.length
 const [file,name]=list[photo]
 $('#zoom img').src='img/'+file+'.webp'
 $('#zoom img').alt=name
 $('#photoTitle').textContent=name
 $('#photoCount').textContent=(photo+1)+' / '+list.length
}
function showAlbum(index){
 album=index
 $('#gallery').replaceChildren()
 for(const [n,[id,title]] of albums[album].entries()){
  const btn=document.createElement('button')
  btn.innerHTML='<img loading="lazy" src="img/'+id+'.webp" alt="'+title+'">'
  btn.onclick=()=>{showPhoto(n);zoom.showModal()}
  $('#gallery').append(btn)
 }
 $$('[data-album]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)))
}
$$('[data-album]').forEach((el,i)=>el.onclick=()=>showAlbum(i))
showAlbum(0)
$('#prev').onclick=()=>showPhoto(photo-1)
$('#next').onclick=()=>showPhoto(photo+1)
zoom.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight')showPhoto(photo+1)
 if(e.key==='ArrowLeft')showPhoto(photo-1)
})
function swipe(node,move){
 let x,y
 node.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
 node.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1)
 },{passive:true})
}
swipe($('#zoom img'),by=>showPhoto(photo+by))
swipe($('#mainpic'),by=>$('[data-step="'+by+'"]').click())
for(const dlg of $$('dialog')){
 dlg.querySelector('.close').onclick=()=>dlg.close()
 dlg.addEventListener('click',e=>{const r=dlg.getBoundingClientRect()
  if(!pending && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dlg.close()})
}
const money=n=>String(n).replace(/(\d)(?=(\d{3})+$)/g,'$1 ')+' ₽'
const services=[
 ['anim','Аниматор',4000,'Игры, танцы, конкурсы и аквагрим · 1 час','img/face.webp'],
 ['craft','Мастер-класс',2500,'Эбру, мыловарение, слайм и ещё два занятия.','img/craft.webp'],
 ['dance','Серебряная дискотека',2000,'Танцы под любимые треки со светомузыкой · 30 мин','img/dance.webp'],
 ['show','Шоу мыльных пузырей',3800,'Пенные башни и погружение в гигантский пузырь · 30–40 мин','img/bubbles.webp']
]
const crafts=['Эбру · 30 мин','Мыловарение · 30 мин','Слайм','Рисунок песком','Роспись фигурок и подвесок']
for(const [key,title,price,detail,img] of services){
 let wrap=document.createElement('div')
 wrap.innerHTML='<label class="addon"><img loading="lazy" alt="" src="'+img+'"><span>'+title+'<small>'+detail+'</small><b>+ '+money(price)+'</b></span><input id="'+key+'" type="checkbox"></label>'
 if(key==='craft')wrap.innerHTML+='<label class="extraOpt" hidden>Какой мастер-класс?<select id="work">'+crafts.map(t=>'<option>'+t+'</option>').join('')+'</select></label>'
 if(key==='anim'){
  const heroes=[['cake','Бэтмен'],['elsa','Эльза'],['lady','Леди Баг'],['potter','Гарри Поттер']]
  wrap.innerHTML+='<div class="extraOpt" hidden><b>Кого пригласим?</b><div class="heroes">'+heroes.map(([file,name])=>'<button type="button" aria-pressed="false"><img src="img/'+file+'.webp" alt="">'+name+'</button>').join('')+'</div><label>Любимый герой <small>по желанию</small><input type="text" maxlength="60" placeholder="Или впишите свой вариант" id="character"></label><small>Уточним, свободен ли герой в ваш день.</small></div>'
 }
 $('#extras').append(wrap)
}
let kids=8,rate=0,details='',total=0
const date=$('#date'),rates=$$('[data-rate]'),character=$('#character'),work=$('#work')
for(const button of $$('.heroes button'))button.onclick=()=>{
 character.value=character.value===button.textContent?'':button.textContent
 update()
}
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date())
date.min=today()
const clean=s=>s.trim().replace(/\s+/g,' ')
const start=$('#start')
const clock=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
for(let m=660;m<=1020;m+=30)start.add(new Option(clock(m),m))
start.oninput=update
function schedule(){
 const t=Number(start.value||840),end=t+180
 const anim=$('#anim').checked,craft=$('#craft').checked,show=$('#show').checked,dance=$('#dance').checked
 const unknown=craft&&work.selectedIndex>=2
 const free=180-(anim?60:0)-(craft&&!unknown?30:0)-(show?40:0)-(dance?30:0)
 const slots=[]
 if(anim)slots.push(['anim','Игры с аниматором',60])
 if(craft&&!unknown)slots.push(['craft',work.value.split(' · ')[0],30])
 if(show)slots.push(['show','Шоу пузырей',40])
 slots.push(['break',unknown?work.value+', игры и торт':'Свободные игры и торт',free])
 if(dance)slots.push(['dance','Серебряная дискотека',30])
 $('#tape').replaceChildren()
 $('#agenda').replaceChildren()
 let m=t

 for(const [key,name,duration] of slots){
  const part=document.createElement('span')
  part.style.flex=duration
  part.className='slot '+key
  $('#tape').append(part)
  const li=document.createElement('li')
  li.className=key
  const when=clock(m)+'–'+clock(m+duration)
  li.innerHTML='<span>'+when+'</span><b></b>'
  li.lastElementChild.textContent=name
  $('#agenda').append(li)
  m+=duration
 }
 const windowText=clock(t)+'–'+clock(end)
 $('#period').textContent=windowText
 $('#planHint').textContent=(start.value?'Желаемое время. Доступность подтвердит администратор.':'Для примера взяли начало в 14:00. Выберите своё время выше.')+(show?' На шоу заложили 40 минут из заявленных 30–40.':'')+(unknown?' Длительность мастер-класса уточним. Он делит время с играми и чаепитием.':'')
 $('#time').textContent='Детей — '+kids+(start.value?' · '+windowText:'')+'. '+(unknown?'На мастер-класс, игры и торт вместе '+free+' мин.':free<180?'На игры и торт '+free+' мин.':'Все три часа в вашем распоряжении.')
 $('#time').classList.toggle('tight',free<=30)
 $('#note').hidden=free>30
 $('#prep').textContent=clock(t-15)
 return start.value?'Желаемое время '+windowText:''
}
function update(){
 for(const button of $$('.heroes button'))button.setAttribute('aria-pressed',String(character.value===button.textContent))
 $('#kids').textContent=kids
 $('#more').disabled=kids===14
 $('#less').disabled=kids===1
 rates.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===rate)))
 $('#explain').textContent=(date.value?'Выбранная дата определяет тариф. Смена тарифа сбросит дату. ':'')+'До 8 детей включено. С девятого ребёнка доплата 350 ₽ за каждого. За детским столом до 14 мест.'
 const day=date.value?date.value.split('-').reverse().join('.')+' ('+['Вс','Пн','Вт','Ср','Чт','Пт','Сб'][date.valueAsDate.getUTCDay()]+')':(rate?'Пт – Вс':'Пн – Чт')
 const rows=[['Лофт на 3 часа · '+day,rate?6800:5800]]
 if(kids>8)rows.push(['Доплата за детей ('+(kids-8)+' × 350 ₽)',(kids-8)*350])
 for(const [key,title,price] of services){
  let box=$('#'+key),opt=box.closest('.addon').nextElementSibling
  if(opt)opt.hidden=!box.checked
  if(!box.checked)continue
  let text=title
  if(key==='craft'){
   text+=' · '+work.value
  }
  if(key==='anim'&&clean(character.value))text+=' · '+clean(character.value)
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
 const selectedTime=schedule()
 details=['Детей — '+kids,selectedTime,...rows.map(([t,v])=>t+' '+money(v)),'итого '+money(total)].filter(Boolean).join(', ')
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
 kids=8;rate=0;date.value='';start.value='';character.value='';work.selectedIndex=0
 $$('.addon input').forEach(el=>el.checked=false);update()
}
$('#mini button').onclick=()=>{
 const next=$('.schedule').getBoundingClientRect().top>110?'.schedule':'.bill'
 $(next).scrollIntoView({block:'start'})
}
function sticky(){
 const label=$('.schedule').getBoundingClientRect().top>110?'К плану ↓':'К расчёту ↓'
 if($('#mini button').textContent!==label)$('#mini button').textContent=label
 $('#mini').hidden=innerWidth>900||$('#calc').getBoundingClientRect().top>110||$('.bill').getBoundingClientRect().top<innerHeight-95
}
new ResizeObserver(sticky).observe($('.options'))
addEventListener('scroll',sticky,{passive:true});addEventListener('resize',sticky);update();sticky()
const form=$('#lead'),nameField=form.elements.name,phone=form.elements.phone,send=form.querySelector('button')
$('#request').onclick=()=>{
 date.min=today();if(!date.reportValidity())return
 update()
 $('#choice').replaceChildren('Детей — '+kids+(start.value?' · '+$('#period').textContent:''),...[...$('#rows').children].map(r=>r.cloneNode(true)))
 $('#amount').textContent='Итого '+money(total)
 $('#order').showModal()
}
nameField.oninput=()=>nameField.setCustomValidity('')
phone.oninput=()=>phone.setCustomValidity('')
const rejectedText=$('#error').textContent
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
  if(!res.ok)throw Error('http')
  const result=await res.json()
  if(result?.ok!==true){
   $('#error').textContent=rejectedText
   $('#error').hidden=false
   return
  }
  form.hidden=true;$('#thanks').hidden=false;$('#title').textContent='Заявка отправлена'
  form.elements.comment.value=nameField.value=phone.value=''
 }catch{
  $('#error').textContent='Ответ не получен. Заявка могла дойти. Чтобы избежать дубля, уточните у Леонтия, получил ли он её. Введённые данные сохранены в форме.'
  $('#error').hidden=false
 }
 finally{pending=false;send.disabled=$('#order .close').disabled=false;send.textContent='Отправить тестовую заявку'}
}
$('#order').onclose=()=>{form.hidden=false;$('#error').hidden=$('#thanks').hidden=true;$('#title').textContent='Уточнить дату'}
$('#example').onclick=()=>{
 $('#anim').checked=$('#craft').checked=$('#dance').checked=true
 $('#show').checked=false
 update()
 $('.options h3:nth-of-type(2)').scrollIntoView({block:'start'})
}
