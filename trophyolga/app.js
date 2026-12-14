const $=s=>document.querySelector(s)
const groups=['Шоколадные наборы','Пастила и фрипсы','Пряники']
const categories=[['Все наборы','К Новому году','В знак благодарности','Цветы'],['Всё','Пастила','Фрипсы','Наборы'],['Все пряники','С картинкой','Раскраски']]
const sizes=['5 × 5 см, 1 шт.','5 × 5 см, 3 шт.','7 × 7 см','9 × 9 см','11 × 11 см, коробка']
const products=[]
function product(group,sub,img,title,cost,desc,options={},photos=[]){
 products.push({id:products.length,group,sub,img,title,cost,desc,options,photos})
}
product(0,1,'806','Конфеты с росписью',0,'Выберите вкус и роспись. В каждой конфете 25–30 г, длина 7,5 см. Состав коробки обсудим вместе.',{
 'Начинка':['Яркая · малина и рисовые шарики','Амаретто · вишня и миндаль','Новогодняя · цукаты и печенье'],
 'Шоколад':['Молочный','Тёмный'],
 'Роспись':['Лиса и снеговик','Ёлка и олень']
},['806','805'])
product(0,1,'335','Набор «Русский»',550,'Символ года, петушки, кокошник и гармошка из белого и молочного шоколада. Для корпоративных подарков можно добавить на коробку логотип.')
product(0,1,'762','Шоколад «Тройка»',500,'Шоколадная картина с ручной росписью. Под крышкой есть крепления для вашей открытки.',{'Шоколад':['Молочный','Тёмный под заказ'],'Вид':['Роспись','Коробка']},['762','763'])
product(0,1,'723','Новогодний мини',200,'Шоколадные фигурки с сублимированными фруктами и мягким драже в маленькой красной коробочке.')
product(0,2,'865','Спасибо за ваш труд',700,'Шоколадная открытка, белый и молочный шоколад с фруктами, атласная лента. Укажите в пожеланиях, кому адресовать надпись.')
product(0,2,'744','Благодарность за труд',1100,'Большой набор из молочного и белого шоколада со словами благодарности для учителя, тренера или воспитателя.')
product(0,3,'037','Шоколадный пион',150,'Цветок из белого итальянского шоколада Ariba в маленькой сумочке.')
product(0,1,'346','Пять фигурок',400,'Молочный и белый шоколад. Для начинки можно выбрать фрукты, орехи, семечки или мягкое драже.')
product(0,1,'796','Коробочка «Ёлочка»',0,'Шоколадные игрушки с орехами, семечками и сублимированными фруктами. Наличие фигурной коробки уточню при заказе.')
product(1,1,'478','Роза из пастилы',0,'Лепестки этой розы свёрнуты из тонкой фруктовой пастилы. Цвет зависит от выбранного вкуса.')
product(1,1,'790','Семь вкусов для мамы',0,'Коробочка с семью рулетиками пастилы и поздравлением для мамы. Доступные вкусы уточню перед заказом.')
product(1,2,'888','Фруктовое ассорти',0,'Тонкие ломтики фруктов и ягоды без добавления сахара. Подберём состав и вес пакета.',{'Вид':['Ассорти','В упаковке']},['888','891'])
product(1,2,'739','Яблочные колечки',0,'Перед сушкой смачиваю дольки соком клюквы, чёрной смородины или сиропом топинамбура. Обваливаю в орешках, кокосе или цедре апельсина.')
product(1,2,'890','Грушевые фрипсы',0,'Тонко нарезанная сушёная груша. Укажите в пожеланиях желаемый вес упаковки.')
product(1,1,'368','Пять вкусов пастилы',0,'Фруктовая и ягодная пастила без сахара, красителей и консервантов. Пять вкусов на одной шпажке.')
product(1,3,'522','Фруктовые розы и шоколад',0,'Розы из фруктовых чипсов, пастила и поздравление из шоколада в круглой коробке. Подпись обсудим вместе.')
product(1,3,'791','Апельсины для мамы',0,'Апельсиновые дольки в белом и молочном шоколаде с поздравлением для мамы.')
product(1,3,'786','Фруктовые конфеты',0,'Набор без сахара. Ягоды в малине, груша в апельсине, яблоко с корицей в семечках, абрикос в кунжуте и апельсин в рисовых шариках.')
product(2,1,'810','Пряник с поздравлением',[70,150,200,250,350],'Имбирный пряник в пакетике, а размер 11 × 11 см — в коробке. От 10 пряников одного варианта скидка 10%. Другие рисунки и логотипы по согласованию.',{'Размер и упаковка':sizes,'Рисунок':['Дед Мороз','Зимний домик','Свой рисунок по согласованию']})
product(2,2,'819','Пряник-раскраска',300,'Вместе с пряником в наборе есть палитра, кисточка и инструкция. Остаётся налить немного воды.',{'Рисунок':['Козлёнок с подарком','Снегурочка','Козлёнок с шариком']})
product(2,1,'823','Новогодняя козочка',200,'Фигурный имбирно-медовый пряник в прозрачной упаковке с праздничным шнурком.',{'Вид':['Вместе','Крупным планом']},['823','824'])

const rub=n=>n?n.toLocaleString('ru-RU')+' ₽':'Уточнить цену'
const costLabel=p=>Array.isArray(p.cost)?'от '+rub(p.cost[0]):rub(p.cost)
const item=$('#item'),basket=$('#basket'),form=$('form'),cart=[]
let current,group=0,busy=false
function render(g,s=0){
 group=g
 $('#heading').textContent=groups[g]
 document.querySelectorAll('[data-group]').forEach((b,i)=>b.setAttribute('aria-pressed',i===g))
 $('#sub').innerHTML=categories[g].map((x,i)=>`<button aria-pressed="${i===s}" data-filter="${i}">${x}</button>`).join('')
 $('#grid').dataset.section=g
 $('#grid').innerHTML=products.filter(p=>p.group===g&&(!s||p.sub===s)).map(p=>`<button class="card" data-id="${p.id}"><div><img src="img/${p.img}.webp" width="320" height="320" alt="" style="height:auto"></div><strong>${p.title}</strong><div class="price">${costLabel(p)}<span aria-hidden="true">↗</span></div></button>`).join('')
}
render(0)
document.querySelectorAll('[data-group]').forEach((b,i)=>b.onclick=()=>{render(i);$('#catalog').scrollIntoView()})
$('#sub').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const i=+b.dataset.filter
 render(group,i)
 $('#sub').children[i].focus({preventScroll:true})
}
$('#grid').onclick=e=>{const b=e.target.closest('button');if(b)openProduct(products[b.dataset.id])}
$('#taste').onclick=()=>openProduct(products[0])
const setMenu=open=>{$('#menu').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open)}
$('#burger').onclick=()=>setMenu(!$('#menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))setMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)})
for(const d of [item,basket]){
 d.querySelector('.close').onclick=()=>d.close()
 d.addEventListener('click',e=>{if(e.target!==d||busy)return
 const {left,right,top,bottom}=d.getBoundingClientRect()
 if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)d.close()})
}
function openProduct(p){
 current={p,n:1,choices:{}}
 $('#name').textContent=p.title
 $('#desc').textContent=p.desc
 $('#options').innerHTML=Object.entries(p.options).map(([k,a])=>`<label>${k}<select data-option="${k}">${a.map(x=>'<option>'+x+'</option>').join('')}</select></label>`).join('')
 updateProduct()
 item.showModal()
 item.scrollTop=0
}
function price({p,choices,n}){
 const size=sizes.indexOf(choices['Размер и упаковка'])
 if(size<0)return n*p.cost
 return Math.round(n*p.cost[size]*(n*(size===1?3:1)>=10 ? 0.9 : 1))
}
function step(n,id=''){
 return `<div class="step" data-index="${id}"><button aria-label="Уменьшить количество" data-delta="-1" ${n===1?'disabled':''}>−</button><output>${n}</output><button aria-label="Увеличить количество" data-delta="1" ${n===999?'disabled':''}>+</button></div>`
}
function updateProduct(){
 const {p,n}=current
 let photo=p.img
 document.querySelectorAll('#options select').forEach(sel=>{
 const key=sel.dataset.option
 if(key==='Вид'||key==='Роспись')photo=p.photos[sel.selectedIndex]
 if(key!=='Вид')current.choices[key]=sel.value
 })
 current.photo=photo
 $('#preview').innerHTML=`<img alt="${p.title}" src="img/${photo}.webp">`
 if(p.img==='819'||p.img==='810'){
 const coords=p.img==='819'?[[7,34,35,60,-24],[39,35,34,59,-22],[58,0,35,59,-29]]:[[1,49,29,42,3],[29,51,33,45,-4]]
 const motif=coords[p.options['Рисунок'].indexOf(current.choices['Рисунок'])]
 const box=$('#preview')
 const frame=document.createElement('figure')
 frame.append(box.firstChild)
 if(motif){
  const [x,y,w,h,rotate]=motif
  frame.innerHTML+='<span class="focus" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;transform:rotate('+rotate+'deg)"></span>'
 }
 box.append(frame)
 }
 $('#amount').innerHTML=step(n)+'<span>'+rub(price(current))+'</span>'
}
$('#options').onchange=updateProduct
$('#amount').onclick=e=>{
 if(!e.target.dataset.delta)return
 current.n+=Number(e.target.dataset.delta)
 updateProduct()
}
const count=()=>cart.reduce((s,x)=>s+x.n,0)
$('#add').onclick=()=>{
 const existing=cart.find(x=>x.p===current.p&&JSON.stringify(x.choices)===JSON.stringify(current.choices))
 if(existing&&existing.n+current.n<=999)existing.n+=current.n
 else cart.push(current)
 item.close()
 openCart()
}
const caption=x=>[x.p.title,...Object.values(x.choices)].join(', ')
function draw(){
 $('#bag span').textContent=count()
 $('#quick').textContent='Корзина · '+count()
 updateQuick()
 $('#bag').setAttribute('aria-label','Открыть корзину, товаров '+count())
 $('#lines').innerHTML=cart.map((x,i)=>`<div class="itemLine"><div><b>${x.p.title}</b><br>${Object.values(x.choices).join(', ')}<br><button class="remove" data-remove="${i}">Убрать</button></div>${step(x.n,i)}<span>${rub(price(x))}</span></div>`).join('')||'<p>Пока в корзине пусто.</p>'
 let sum=cart.reduce((a,x)=>a+price(x),0)
 const unknown=cart.some(x=>!price(x))
 $('#total').textContent=!cart.length?'':unknown?(sum?'Товары с указанной ценой — '+rub(sum)+'. ':'')+'Итог уточним при подтверждении.':'Итого без доставки '+rub(sum)
 form.hidden=!cart.length
}
$('#lines').onclick=e=>{
 if(busy)return
 const b=e.target
 if(b.hasAttribute('data-remove'))cart.splice(+b.dataset.remove,1)
 else if(b.dataset.delta)cart[b.parentElement.dataset.index].n+=Number(b.dataset.delta)
 else return
 draw()
}
function openCart(){
 $('#cartTitle').textContent='Ваши подарки'
 draw()
 basket.showModal()
 basket.scrollTop=0
}
function updateQuick(){$('#quick').hidden=!cart.length||scrollY<180}
window.addEventListener('scroll',updateQuick,{passive:true})
$('#quick').onclick=openCart
$('#bag').onclick=openCart
$('#back').onclick=()=>{basket.close();$('#catalog').scrollIntoView()}
const leadURL="https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec"
const f=form.elements
const date=new Date()
f.date.min=new Date(date-date.getTimezoneOffset()*60000).toISOString().slice(0,10)
const clean=s=>s.trim().replace(/\s+/g,' ')
const error=$('#error')
form.onsubmit=async e=>{
 e.preventDefault()
 if(busy||!cart.length||f.website.value)return
 const digits=f.phone.value.replace(/\D/g,'')
 error.textContent=''
 const fail=(field,msg)=>{error.textContent=msg;field.focus();field.setAttribute('aria-invalid','true')}
 for(const el of form.elements)el.removeAttribute('aria-invalid')
 if(!/[а-яёa-z]{2}/i.test(f.name.value))return fail(f.name,'Укажите имя')
 if(!/^(?:7|8)?\d{10}$/.test(digits)||!/^[+\d ()-]+$/.test(f.phone.value))return fail(f.phone,'Проверьте номер телефона')
 if(!f.date.validity.valid)return fail(f.date,'Проверьте дату заказа')
 const details=['Макет trophyolga',...cart.map(x=>caption(x)+' × '+x.n+' ('+rub(price(x))+')'),$('#total').textContent,f.method.value,f.date.value&&'К '+f.date.value.split('-').reverse().join('.')].filter(Boolean).join(' | ')
 const payload={site:location.hostname,name:clean(f.name.value),phone:clean(f.phone.value),details:clean(details),comment:clean(f.comment.value),website:''}
 const send=form.querySelector('button')
 busy=true
 send.textContent='Отправляю…'
 for(const el of basket.querySelectorAll('button,input,textarea,select'))el.disabled=true
 basket.oncancel=ev=>ev.preventDefault()
 try{
 const res=await fetch(leadURL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)})
 if(!res.ok||!(await res.json()).ok)throw Error()
 cart.length=0
 draw()
 form.reset()
 $('#cartTitle').textContent='Спасибо, заявка принята!'
 $('#lines').textContent='Тест отправлен разработчику. Реальный заказ не оформлен.'
 basket.scrollTop=0
 }catch{
 error.innerHTML='Не удалось отправить. Попробуйте ещё раз. Для заказа <a href="tel:+79202459715">позвоните Ольге</a> или <a target="_blank" rel="noopener" href="https://vk.ru/im/convo/-105946449">напишите в ВК</a>.'
 }finally{
 busy=false
 basket.oncancel=null
 send.textContent='Отправить тестовую заявку'
 for(const el of basket.querySelectorAll('button,input,textarea,select'))el.disabled=false
 if(cart.length)draw()
 }
}
