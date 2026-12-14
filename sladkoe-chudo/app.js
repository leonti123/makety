const $=s=>document.querySelector(s)
const menu=[
  ['Трайфлы-сюрпризы',300,4,'шт.','Стаканчики с кремом и начинкой под крышкой. К фруктам и ягодам можно добавить орехи или шоколад.','M12 17h24l-4 23H16z M14 23q5 4 10 0t10 0M15 31q5 4 10 0t8 0M9 17h30M24 16C6 13 19 2 24 16c5-14 18-3 0 0Z'],
  ['Моти',150,4,'шт.','Рисовая оболочка, творожный сыр, кокосовые сливки и белый шоколад без сахара.','M24 30C2 4 0 39 12 39h13 M22 36c0-20 21-20 21 0q-10 6-21 0ZM15 18Q22-1 35 17M28 34q5-13 10 0Z'],
  ['Капкейки',200,6,'шт.','Кремовые цветы на каждом капкейке. Можно выложить из них праздничную цифру.','M11 26l4 14h18l4-14zM19 30l1 7m9-7-1 7M10 26Q3 16 24 17t13 9M14 18C9 10 25 14 25 5q12 4 9 13'],
  ['Корпусные десерты',300,4,'шт.','Порционные десерты в форме ягод, фруктов или кофейных зёрен.','M24 18C8 8 3 28 24 41c21-13 16-33 0-23ZM24 16Q12 16 14 9q6 0 10 7Q21 5 26 5q4 5-2 11Q29 9 36 9q-2 8-12 7M18 22v2m6 2v2m6-6v2m-6 7v2'],
  ['Бенто-торт',1300,1,'шт.','Небольшой торт для личного поздравления. Оставьте фразу для надписи в пожеланиях.','M6 22q18-17 36 0v12q-18 12-36 0zm0 0q18 13 36 0M24 24q-12-8 0-6 12-2 0 6Z'],
  ['Торт на праздник',1600,1,'кг','Например, «Молочная девочка» с фруктами и ягодами или светлые коржи с кремом пломбир. Укажите желаемый вес, возможность заказа уточним.','M8 20h32v18H8zM8 25q4 8 8 0 4 8 8 0 4 8 8 0 4 8 8 0M4 39h40M24 20v-7m0-3q-5-3 0-7 5 5 0 7Z']
].map(([name,price,min,unit,desc,path])=>({name,price,min,unit,desc,path,n:0}))
const money=n=>n.toLocaleString('ru-RU')+' ₽'
let count=4
function update(){
 $('#less').disabled=count<=4
 $('#more').disabled=count>=999
 $('#guests').textContent=count+' шт.'
 $('#subtotal').textContent='от '+money(300*count)
 $('#take').firstChild.textContent=menu[0].n?'Обновить ':'В заказ '
}
$('#less').onclick=()=>{count--;update()}
$('#more').onclick=()=>{count++;update()}
$('#take').onclick=()=>{menu[0].n=count;render();$('#menu').scrollIntoView();$('#rows summary').focus({preventScroll:true})}
$('#rows').innerHTML=menu.map(({name,price,min,unit,desc,path},i)=>`<article>
<details><summary><svg viewBox="0 0 48 48" aria-hidden="true"><path d="${path}"/></svg>
<span>${name}<small>от ${money(price)} / ${unit}${min>1?' · от '+min+' шт.':''}</small></span></summary>
<p>${desc}</p></details>
<div class="qty"><button data-i="${i}" class="add" aria-label="Добавить ${name}">+ ${min} ${unit}</button>
<div class="counter" hidden><button data-i="${i}" class="minus" aria-label="Уменьшить — ${name}">−</button><strong></strong><button data-i="${i}" class="plus" aria-label="Увеличить — ${name}">+</button></div></div></article>`).join('')
const selected=()=>menu.filter(p=>p.n)
const total=()=>money(selected().reduce((a,p)=>a+p.price*p.n,0))
const line=p=>p.name+' × '+p.n+' '+p.unit+(p.style?' ('+p.style+')':'')
const ideas=[
 [176,5,'Ягоды и мята'],
 [180,2,'Радужный крем'],
 [185,5,'Кремовые розы'],
 [181,5,'Ягодный венок']
]
const gallery=$('.gallery'),photoBox=$('#photo')
gallery.innerHTML=ideas.map(([id,i,title])=>`<button data-photo="${id}" aria-haspopup="dialog"><img src="img/${id}.webp" width="810" height="1080" alt=""><span>${title}</span><small>${menu[i].name}</small></button>`).join('')
$('.dismiss').onclick=()=>photoBox.close()
gallery.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const [id,i,title]=ideas.find(x=>x[0]===+b.dataset.photo)
 const p=menu[i],image=$('#photo img')
 image.src=b.querySelector('img').src
 image.alt=p.name+' — '+title
 $('#sampleTitle').textContent=title
 $('#rate').textContent=p.name+' от '+money(p.price)+' / '+p.unit+' · '+(p.n||p.min)+' '+p.unit+' в заказе. Декор рассчитывается отдельно.'
 $('#pick').textContent=p.style?'Заменить образец':'Добавить в заказ'
 if(p.style===title)$('#pick').textContent='Перейти к заказу'
 $('#pick').onclick=()=>{
  p.style=title
  p.n=p.n||p.min
  render()
  photoBox.close()
  $('#order').scrollIntoView({block:'center'})
  $('#request').focus({preventScroll:true})
 }
 photoBox.showModal()
 photoBox.scrollTop=0
}
const swap=$('.swap')
swap.onclick=()=>{
 const wrapped=swap.getAttribute('aria-pressed')!=='true'
 swap.setAttribute('aria-pressed',wrapped)
 swap.setAttribute('aria-label',wrapped?'Показать трайфл со свечой':'Показать упаковку трайфлов')
 swap.querySelector('span').textContent=wrapped?'Со свечой':'Упаковка'
 $('.note span').innerHTML=wrapped?'Сюрприз<br>внутри!':'Загадайте<br>желание!'
 const photo=$('.portrait img'),thumb=swap.querySelector('img')
 ;[photo.src,thumb.src]=[thumb.src,photo.src]
 photo.alt=wrapped?'Пять закрытых стаканчиков с разноцветными лентами':'Трайфл с горящей свечой, маршмеллоу и цветной посыпкой'
}
function render(){
 $('.jump').hidden=!selected().length
 $('.jump').textContent='К заказу от '+total()+' ↓'
 document.querySelectorAll('article').forEach((a,i)=>{
   const p=menu[i]
   a.querySelector('.add').hidden=!!p.n
   a.querySelector('.counter').hidden=!p.n
   a.querySelector('.plus').disabled=p.n>=999
   a.querySelector('strong').textContent=p.n+' '+p.unit
   a.classList.toggle('chosen',!!p.n)
 })
 $('#summary').innerHTML=selected().length?selected().map(p=>`<div class="item"><span>${line(p)}</span><b>${money(p.price*p.n)}</b><button aria-label="Удалить ${p.name}" class="del" data-i="${menu.indexOf(p)}">×</button></div>`).join('')+`<div class="total">Итого от <b>${total()}</b></div>`:'<p>Нажмите на название, чтобы узнать подробности, и на плюс, чтобы добавить десерт.</p>'
 $('#request').disabled=!selected().length
 update()
}
$('#menu').onclick=e=>{
 const b=e.target.closest('button[data-i]')
 if(!b)return
 const i=+b.dataset.i,p=menu[i]
 if(b.matches('.add'))p.n=p.min
 else if(b.matches('.plus'))p.n++
 else if(b.matches('.del')||p.n===p.min)p.n=0
 else p.n--
 if(!p.n)p.style=null
 if(!i)count=p.n||4
 render()
 if(b.matches('.del'))($('#summary button')||$('#rows .add')).focus({preventScroll:true})
 else if(b.closest('[hidden]'))document.querySelectorAll('article')[i].querySelector(p.n?'.plus':'.add').focus({preventScroll:true})
}
render()
const nav=$('#links'),burger=$('#burger')
function toggle(on){nav.classList.toggle('open',on);burger.setAttribute('aria-expanded',on)}
document.addEventListener('click',e=>toggle(burger.contains(e.target)&&!nav.classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);burger.focus()}})
const box=$('#box'),form=$('form'),fields=form.elements,send=$('[type=submit]'),err=$('#error')
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date())
const formatDate=d=>d.split('-').reverse().join('.')
const summary=()=>selected().map(line).join(', ')+', итого от '+total()
$('#request').onclick=()=>{
 fields.date.min=today()
 $('#check').textContent=summary()
 $('#modalTitle').textContent='Заявка на заказ'
 form.hidden=false;$('#result').hidden=true
 err.textContent=''
 box.showModal();box.scrollTop=0
}
$('#done').onclick=$('.close').onclick=()=>box.close()
box.oncancel=e=>{if(send.disabled)e.preventDefault()}
const clean=s=>s.trim().replace(/\s+/g,' ')
function fail(field,msg){err.textContent=msg;field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby','error');field.focus()}
form.oninput=e=>{e.target.removeAttribute('aria-invalid');err.textContent=''}
form.onsubmit=async e=>{
 e.preventDefault()
 if(send.disabled||!selected().length)return
 const name=clean(fields.name.value),phone=clean(fields.phone.value),date=fields.date.value
 if(!/\p{L}.*\p{L}/u.test(name))return fail(fields.name,'Введите имя, минимум две буквы.')
 if(!/^\+?[\d\s()\-]+$/.test(phone)||!/^([78]\d{10}|9\d{9})$/.test(phone.replace(/\D/g,'')))return fail(fields.phone,'Проверьте номер телефона, например +7 900 000-00-00.')
 if(!fields.date.validity.valid||date&&date<today())return fail(fields.date,'Укажите сегодняшнюю или будущую дату.')
 err.textContent='';send.disabled=$('.close').disabled=true;send.textContent='Отправляем…'
 const body=JSON.stringify({site:location.hostname,name,phone,details:'Макет sladkoe-chudo, '+summary()+(date?', дата '+formatDate(date):''),comment:clean(fields.comment.value),website:fields.website.value})
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},signal:AbortSignal.timeout(25000),body})
  if(!res.ok||(await res.json()).ok!==true)throw Error()
  form.reset();form.hidden=true;$('#modalTitle').textContent='Спасибо, заявка принята!'
  $('#result').hidden=false;$('#done').focus()
  menu.forEach(p=>{p.n=0;p.style=null});count=4;render()
 }catch{
  err.innerHTML='Не удалось подтвердить отправку. Данные сохранены в форме. Можно повторить или <a href="tel:+79600103233">позвонить кондитеру</a>.'
 }finally{send.disabled=$('.close').disabled=false;send.textContent='Отправить тестовую заявку'}
}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
