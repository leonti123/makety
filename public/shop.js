const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $ = s=>document.querySelector(s)
const money = v=>v ? v.toLocaleString('ru-RU').replace(/^(\d)(\d{3})$/,'$1 $2')+' ₽' : 'Цена по запросу'
const img = file=>'img/'+file+'.webp'
const items = new Map(catalog.map(row=>[row[0],row]))
const special = [
 [911,'911-457253359','Бигуди в корзине',0,4,'911-457253360','Винные хризантемы с эвкалиптом и лилией. Запросите бронь на нужную дату.'],
 [917,'917-457253427','Букет с Бигуди',0,4,'917-457253428','Винные хризантемы и кремовые розы. Наличие и бронь подтвердит флорист.'],
 [919,'919-457253432','Упаковка подарка',0,4,'919-457253431','Укажите размеры подарка и повод. Подарок нужно принести в бутик.'],
 [922,'922-457253510','Цветочная подписка',0,4,'922-457253509','Размеры отличаются количеством цветов. Доставка по будням. Укажите дату первой доставки. Число букетов согласуем с вами.']
]
special.forEach(row=>items.set(row[0],row))
const slides=[20,6,917]
let current=0
function slide(delta){
 current=(current+delta+slides.length)%slides.length
 const [id,file,title,price]=items.get(slides[current])
 const hero=$('#cut img')
 hero.src=img(file)
 hero.className='h'+id
 hero.alt=title
 $('#featured').innerHTML=title+'<b>'+(price?money(price):'Запросить бронь')+' ↗</b>'
 $('#featured').dataset.item=id
}
slide(0)
$('#prev').onclick=()=>slide(-1)
$('#next').onclick=()=>slide(1)
let touch
$('.show').ontouchstart=e=>touch=e.touches[0].clientX
$('.show').ontouchend=e=>{
 const x=touch-e.changedTouches[0].clientX
 if(Math.abs(x)>55)slide(Math.sign(x))
}
function menu(open){
 $('#links').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const types=['Все','Букеты','Композиции','Игрушки']
let type=0,limit=12
const normalize=s=>s.toLowerCase().replace(/ё/g,'е').trim()
const matchBudget=[()=>true,p=>p<=2000,p=>p>2000&&p<=3500,p=>p>3500]
const notes={
 6:'Хризантемы, гортензия и пушистый лагурус.',
 14:'Орхидеи, хризантема, кустовые и одноголовые розы.',
 20:'Белые хризантемы и розовые розы в светлой упаковке.',
 18:'Дендробиум и кустовой диантус.'
}
function showItems(reset=true){
 if(reset)limit=12
 const terms=normalize($('#search').value).split(/\s+/).map(s=>s.length>=4?s.replace(/(ые|ов|ы|а|и|я|у|е)$/,''):s)
 const rows=catalog.filter(([id,file,title,p,t])=>(!type||t===type)&&matchBudget[$('#budget').value](p)&&terms.every(q=>normalize([title,notes[id],types[t],t===3?'мягкая игрушка':'',file.split('-')[1]].join(' ')).includes(q)))
 if(+$('#sort').value)rows.sort((a,b)=>(a[3]-b[3])*$('#sort').value)
 document.querySelectorAll('#types button').forEach((el,k)=>el.setAttribute('aria-pressed',type===k))
 const shown=rows.slice(0,limit)
 $('#list').innerHTML=shown.map(([id,file,title,p])=>`<button class="card" data-item="${id}"><span class="frame"><img src="${img(file)}" alt=""></span><span class="round"><svg><use href="#arrow"/></svg></span><strong>${title}</strong><b>${money(p)}</b></button>`).join('')
 $('#count').textContent=rows.length?'Показано '+shown.length+' из '+rows.length:'Ничего не найдено'
 $('#more').hidden=rows.length>0&&rows.length<=limit
 $('#more').textContent=rows.length?'Показать ещё '+Math.min(rows.length-shown.length,12):'Сбросить фильтры'
 $('#more').onclick=()=>{
  if(!rows.length){
   type=0;$('#search').value='';$('#budget').value=$('#sort').value=0
   showItems()
  }else{
   limit+=12;showItems(false)
   $('#list').children[limit-12]?.focus({preventScroll:true})
  }
 }
}
types.forEach((s,i)=>{
 const b=document.createElement('button')
 b.textContent=s;b.onclick=()=>{type=i;showItems()}
 $('#types').append(b)
})
for(const el of ['#search','#budget','#sort'])$(el).oninput=()=>showItems()
showItems()
const modal=$('#order'),form=$('#request'),fields=form.elements
let choice,sending=false
document.addEventListener('click',event=>{
 if(!event.target.closest('#menu'))menu(false)
 const btn=event.target.closest('[data-item]')
 if(btn)openItem(+btn.dataset.item)
})
function openItem(id){
 const [key,file,title,p,t,alt,desc]=choice=items.get(id)
 form.reset()
 $('#subscription').hidden=id!==922
 fields.size.onchange=()=>{$('#price').textContent=fields.size.value.split(' · ')[1]}
 $('#error').textContent=''
 $('#thanks').hidden=true
 form.hidden=false
 $('#name').textContent=title
 if(id===922)fields.size.onchange();else $('#price').textContent=money(p)
 $('#desc').textContent=desc||[notes[id],t===3?'Наличие игрушки уточнит флорист.':'Флорист подтвердит состав и стоимость на выбранную дату.'].filter(Boolean).join(' ')
 $('#big').src=img(file)
 $('#big').alt=title
 $('#swap').hidden=!alt
 $('#swap').onclick=()=>{$('#big').src=img($('#big').src.endsWith(img(file))?alt:file)}
 fields.method.value=id===919?'Самовывоз':'Доставка'
 $('#how').hidden=id===919||id===922
 fields.note.placeholder=({919:'Размеры, повод и пожелания',922:'Любимые цветы и предпочтения'})[id]||'Оттенки, повод, район доставки'
 fields.day.min=new Date(Date.now()+10800000).toISOString().slice(0,10)
 modal.showModal();modal.scrollTop=0
}
$('#close').onclick=$('#done').onclick=()=>{if(!sending)modal.close()}
modal.oncancel=e=>{if(sending)e.preventDefault()}
modal.onclick=e=>{if(e.target===modal&&!sending)modal.close()}
const clean=s=>s.trim().replace(/[\r\n\u2028\u2029]+/g,', ')
form.onsubmit=async e=>{
 e.preventDefault()
 if(sending)return
 const err=$('#error')
 function invalid(field,msg){err.textContent=msg;field.focus()}
 const name=clean(fields.client.value),phone=fields.phone.value.trim(),day=fields.day.value
 if(!/\p{L}/u.test(name)||name.length<2)return invalid(fields.client,'Пожалуйста, укажите имя.')
 if(!/^\+?[\d\s()–-]+$/.test(phone)||!/^([78])\d{10}$/.test(phone.replace(/\D/g,'')))return invalid(fields.phone,'Введите 11 цифр номера, начиная с 7 или 8.')
 if(!fields.day.validity.valid)return invalid(fields.day,'Проверьте дату. Выберите сегодня или более поздний день.')
 const [id,file,title,p]=choice
 if(id===922&&day&&[0,6].includes(new Date(day).getUTCDay()))return invalid(fields.day,'Для подписки выберите будний день.')
 const terms=id===922?[fields.size.value,fields.freq.value]:[money(p)]
 const details=['Макет rascvetay40',title,id<900?'товар ВК №'+file.split('-')[1]:'пост ВК №'+(id===922?456:id),...terms,id===919?'В бутике':fields.method.value,day?day.split('-').reverse().join('.'):'Дата по согласованию'].join(', ')
 const data={site:location.hostname,name,phone,details,comment:clean(fields.note.value),website:fields.website.value}
 sending=true
 $('#fields').disabled=$('#close').disabled=true;err.textContent=''
 const submit=$('form button')
 submit.textContent='Отправляем…'
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},signal:AbortSignal.timeout(20000),body:JSON.stringify(data)})
  if(!res.ok||(await res.json()).ok!==true)throw Error()
  form.hidden=true;$('#thanks').hidden=false
  $('#done').focus()
 }catch{
  err.innerHTML='Отправка не подтверждена. Данные сохранены в форме. Для заказа свяжитесь с бутиком <a href="https://vk.ru/rascvetay40">в ВК</a> или <a href="tel:+79190372344">по телефону</a>.'
 }finally{
  sending=false;$('#fields').disabled=$('#close').disabled=false
  submit.textContent='Отправить заявку'
 }
}
