const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $ = s=>document.querySelector(s)
const money = v=>v ? v.toLocaleString('ru-RU').replace(/^(\d)(\d{3})$/,'$1 $2')+' ₽' : 'Цена по запросу'
const img = file=>'img/'+file+'.webp'+(/^(25|29|3[0-9]|4[0-9]|5[01])-/.test(file)?'?v=3':'')
const items = new Map(catalog.map(row=>[row[0],row]))
const special = [
 [911,'911-457253359','Бигуди в корзине',0,2,'911-457253360','Винные хризантемы с эвкалиптом и лилией. Запросите бронь на нужную дату.'],
 [917,'917-457253427','Букет с Бигуди',0,1,'917-457253428','Винные хризантемы и кремовые розы. Наличие и бронь подтвердит флорист.'],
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
const dimensions={"30": "10 × 18 см", "32": "10 × 18 см", "33": "10 × 19 см", "35": "22 см", "36": "40 см", "38": "12 × 18 см", "40": "17 × 25 см", "41": "40 см", "44": "50 см", "49": "17 × 25 см", "50": "18 × 28 см", "29": "30 × 40 см"}
const notes={
 48:'Для детей старше 3 лет.',
 6:'Хризантемы, гортензия и пушистый лагурус.',
 14:'Орхидеи, хризантема, кустовые и одноголовые розы.',
 20:'Белые хризантемы и розовые розы в светлой упаковке.',
 18:'Дендробиум и кустовой диантус.'
}
const front=[6,4,25,5,14,917,20,911,2,0,9,22]
const flowers=[...front.map(i=>items.get(i)),...catalog.filter(([id,,,,t])=>!front.includes(id)&&t!==3)]
const firstToys=[33,45,29,37,51,40,36,39]
const toys=[...firstToys.map(i=>items.get(i)),...catalog.filter(([id,,,,t])=>t===3&&!firstToys.includes(id))]
const shelf=[...flowers.slice(0,20),...toys.slice(0,4),...flowers.slice(20),...toys.slice(4)]
const previews=new Set([0,1,2,4,5,6,9,14,16,18,20,22,25,63,911,917,919,922])
const thumbnail=([id,file])=>previews.has(id)?'thumb/'+file+'.webp':img(file)
const matchBudget=[()=>true,p=>p>0&&p<=2000,p=>p>2000&&p<=3500,p=>p>3500]
const aliases={
 4:'корзинка хризантемы',6:'пудровый',14:'коробка',18:'орхидея сумочка',20:'нежные пудровые',22:'пионовидные розы',
 33:'мишка медведь',38:'собака щенок',45:'зайка заяц',51:'заяц зайчик',52:'кустовые',99:'корзинка',
 911:'редкие сорта хризантема Бигуди корзинка бронь',917:'редкие сорта хризантема Бигуди бронь',919:'упаковать подарок',922:'сертификат'
}
function words(s){
 return s.toLowerCase().replace(/ё/g,'е').match(/[а-яa-z0-9]+/g)||[]
}
function stem(s){
 if(s==='бигуди')return s
 if(/^роз(а|ы|у|е|ой|ам|ами|ах)?$/.test(s))return 'роза'
 if(/^миш(к|ек)|^медв/.test(s))return 'медведь'
 if(/^зай/.test(s))return 'заяц'
 if(/^кот(ик|ен|а|ы|$)|^кош/.test(s))return 'кот'
 if(/^корзин/.test(s))return 'корзин'
 return s.length<4?s:s.replace(/(иями|ами|ями|ии|ия|ий|ие|ые|ой|ый|ая|ей|ов|ах|ых|ы|а|и|я|у|е)$/,'')
}
const index=new Map()
for(const [id,file,title,p,t] of items.values()){
 const info=[title,notes[id],dimensions[id],aliases[id],types[t],t===3?'мягкая игрушка подарок':t===4?'услуга':'цветы',file.split('-')[1]]
 index.set(id,words(info.join(' ')).map(stem))
}
function searchFor(value){
 const keys=words(value).filter(q=>!['с','и','в','из','для','на'].includes(q)).map(stem)
 return ([id])=>keys.every(q=>index.get(id).some(word=>word.startsWith(q)))
}
function sortByPrice(rows,direction){
 if(direction)rows.sort((a,b)=>a[3]&&b[3]?(a[3]-b[3])*direction:Number(!a[3])-Number(!b[3]))
 return rows
}
function resetFilters(){
 type=0
 $('#budget').value='0'
 showItems()
}
$('#searchHint button').onclick=resetFilters
function showItems(reset=true){
 if(reset)limit=12
 const query=$('#search').value.trim()
 const matches=(query?[...shelf,...special.filter(row=>row[4]===4)]:shelf).filter(searchFor(query))
 const rows=sortByPrice(matches.filter(([id,file,title,p,t])=>(!type||t===type)&&matchBudget[$('#budget').value](p)),+$('#sort').value)
 const filtered=matches.length-rows.length
 $('#searchHint').hidden=!query||!filtered
 $('#searchHint span').textContent='Скрыто фильтрами — '+filtered
 document.querySelectorAll('#types button').forEach((el,k)=>el.setAttribute('aria-pressed',type===k))
 const shown=rows.slice(0,limit)
 $('#list').innerHTML=shown.map(row=>{
  const [id,file,title,p]=row
  return `<button class="card" data-item="${id}"><span class="frame"><img src="${thumbnail(row)}" alt=""></span><span class="round"><svg><use href="#arrow"/></svg></span><strong>${labelFor(row)}</strong><b>${id===922?'от '+money(8000):money(p)}</b></button>`
 }).join('')
 $('#count').textContent=rows.length?'Показано '+shown.length+' из '+rows.length:filtered?'Нет подходящих вариантов':'Ничего не найдено'
 $('#more').hidden=rows.length>0&&rows.length<=limit
 $('#more').textContent=rows.length?'Показать ещё '+Math.min(rows.length-shown.length,12):'Сбросить всё'
 $('#more').onclick=()=>{
  if(!rows.length){
   $('#search').value='';$('#sort').value=0
   resetFilters()
  }else{
   const firstNew=limit
   limit+=12;showItems(false)
   const first=$('#list').children[firstNew]
   first.focus({preventScroll:true})
   first.scrollIntoView({block:'start'})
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
const picker=$('#picker')
function labelFor([id,file,title]){
 return dimensions[id]?title+' · '+dimensions[id]:title
}
let addon=null
const toyFirst=()=>choice[4]===3
const pricedTogether=()=>choice[3]&&(!addon||addon[3])
const subtotal=()=>pricedTogether()?choice[3]+(addon?.[3]||0):null
function refreshTotal(){
 const total=subtotal()
 $('#amount').textContent=addon?(total?'Вместе '+money(total):'Сумму уточнит флорист'):''
 $('#shipping').textContent=fields.method.value==='Самовывоз'?'Самовывоз в бутике':
  total>=5000?'Бесплатная доставка по Калуге':'Бесплатная доставка от '+money(5000)
 $('#submit').textContent=addon&&total?'Отправить заявку · '+money(total):'Отправить заявку'
}
function refreshBundle(){
 const eligible=choice[4]!==4
 $('#bundle').hidden=!eligible
 $('#submit').textContent='Отправить заявку'
 if(!eligible)return
 const flowersNext=toyFirst()
 const photos=addon?[addon]:(flowersNext?[6,4,917]:firstToys.slice(0,3)).map(id=>items.get(id))
 $('#previews').innerHTML=photos.map(row=>`<img alt="" src="${thumbnail(row)}">`).join('')
 $('#remove').setAttribute('aria-label',toyFirst()?'Убрать цветы':'Убрать игрушку')
 $('#extras strong').textContent=addon?labelFor(addon):flowersNext?'Добавить цветы':'Добавить игрушку'
 $('#extras span').textContent=addon?(addon[3]?'+ '+money(addon[3]):'Цена по запросу')+' · Заменить':
  flowersNext?'Букеты и композиции':toys.length+' на выбор от '+money(Math.min(...toys.map(t=>t[3])))
 $('#remove').hidden=!addon
 $('#pickIcon').hidden=!!addon
 refreshTotal()
}
fields.method.onchange=refreshTotal
function renderOptions(){
 const rows=sortByPrice((toyFirst()?flowers:toys).filter(searchFor($('#query').value)),+$('#pickSort').value)
 $('#options').innerHTML=rows.map(row=>{
  const [id,,,p]=row
  return `<button data-option="${id}" aria-pressed="${addon===row}"><span class="frame"><img loading="lazy" src="${thumbnail(row)}" alt=""></span><span>${labelFor(row)}</span><b>${p?'+ '+money(p):'Цена по запросу'}</b></button>`
 }).join('')
 $('#empty').hidden=!!rows.length
 picker.scrollTop=0
}
$('#add').onclick=()=>{
 $('#pickTitle').textContent=toyFirst()?'Цветы к игрушке':'Игрушка к цветам'
 $('#base').textContent=choice[2]+' · '+money(choice[3])
 $('#query').value=''
 $('#query').placeholder=toyFirst()?'Название цветка':'Мишка, кот, зайка…'
 $('#pickSort').value='0'
 renderOptions()
 picker.showModal()
 picker.scrollTop=0
}
$('#pickClose').onclick=()=>picker.close()
picker.onclick=e=>{if(e.target===picker)picker.close()}
$('#query').oninput=$('#pickSort').onchange=renderOptions
$('#empty button').onclick=()=>{$('#query').value='';renderOptions();$('#query').focus()}
$('#options').onclick=e=>{
 const b=e.target.closest('button[data-option]')
 if(!b)return
 addon=items.get(+b.dataset.option)
 picker.close()
 refreshBundle()
 $('#pairing').scrollIntoView({block:'nearest'})
}
$('#remove').onclick=()=>{addon=null;refreshBundle();$('#add').focus({preventScroll:true})}
function lineItem([id,file,title,p]){
 return [title,id<900?'товар ВК №'+file.split('-')[1]:'пост ВК №'+(id===922?456:id),
 ...(id===922?[fields.size.value,fields.freq.value]:[money(p)])].join(', ')
}

document.addEventListener('click',event=>{
 if(!event.target.closest('#menu'))menu(false)
 const btn=event.target.closest('[data-item]')
 if(btn)openItem(+btn.dataset.item)
})
function openItem(id){
 const [,file,title,p,t,alt,desc]=choice=items.get(id)
 form.reset()
 addon=null
 $('#subscription').hidden=id!==922
 fields.size.onchange=()=>{$('#price').textContent=fields.size.value.split(' · ')[1]}
 $('#error').textContent=''
 $('#thanks').hidden=true
 form.hidden=false
 $('#name').textContent=title
 if(id===922)fields.size.onchange();else $('#price').textContent=money(p)
 $('#desc').textContent=desc||[dimensions[id]?'Размер '+dimensions[id]+'.':notes[id],t===3?'Наличие игрушки уточнит флорист.':'Флорист подтвердит состав и стоимость на выбранную дату.'].filter(Boolean).join(' ')
 $('#big').src=img(file)
 $('#big').alt=title
 $('#swap').hidden=!alt
 $('#swap').onclick=()=>{$('#big').src=img($('#big').src.endsWith(img(file))?alt:file)}
 fields.method.value=id===919?'Самовывоз':'Доставка'
 $('#how').hidden=id===919||id===922
 fields.note.placeholder=t===3?'Повод, район доставки, ваши пожелания':({919:'Размеры, повод и пожелания',922:'Любимые цветы и предпочтения'})[id]||'Оттенки, повод, район доставки'
 fields.day.min=new Date(Date.now()+10800000).toISOString().slice(0,10)
 refreshBundle()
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
 const id=choice[0]
 if(id===922&&day&&[0,6].includes(new Date(day).getUTCDay()))return invalid(fields.day,'Для подписки выберите будний день.')
 const details=['Макет rascvetay40',lineItem(choice),
  ...(addon?['Дополнение '+lineItem(addon),subtotal()?'Вместе '+money(subtotal()):'Сумма по запросу']:[]),
  id===919?'В бутике':fields.method.value,day?day.split('-').reverse().join('.'):'Дата по согласованию'].join(', ')
 const data={site:location.hostname,name,phone,details,comment:clean(fields.note.value),website:fields.website.value}
 sending=true
 $('#fields').disabled=$('#close').disabled=true;err.textContent=''
 const submit=$('#submit'),caption=submit.textContent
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
  submit.textContent=caption
 }
}
