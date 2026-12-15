  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const rub=n=>n.toLocaleString('ru-RU')+'\u00a0₽'
const flavors=['Тёмный · классика','Тёмный · мята','Тёмный · пармезан, корица и чили','Тёмный и молочный · лимончелло','Тёмный · изюм в коньяке','Молочный · клубника и бальзамик','Белый · пармезан и цедра лимона','Белый · пармезан и орешки','Белый · клубника и шампанское']
const lines=['Без сахара','Классика']
const data=[
 {name:'Мендианты',pic:'discs',summary:'Диски из трёх видов шоколада с орехами и ягодами',desc:'Тёмный, молочный и белый шоколад без сахара. Сверху грецкий орех, тыквенные семечки, изюм и сублимированные ягоды.',sizes:{4:390,5:480,6:560,8:740,10:890,12:1060,14:1250,16:1400,18:1580,20:1700,22:1890}},
 {name:'Трюфели',pic:'truffles',summary:'Девять вкусов поштучно или в коробочке ассорти',desc:'Трюфели на тёмном, молочном или белом шоколаде без сахара. Один вкус или ассорти. Есть начинки с алкоголем. Наличие уточним.',sizes:{1:150,3:550,5:850,6:1000,8:1300,9:1450,12:1900,16:2500}},
 {name:'Коза с подарком',pic:'goat',summary:'Шоколадная фигурка на одном, двух или трёх дисках',desc:'Фигурка в прозрачной коробочке с лентой. Выберите основание из шоколадных дисков. Вид шоколада согласуем отдельно.',sizes:{'1 диск · 120 г':950,'2 диска · 150 г':1300,'3 диска · 180 г':1500}},
 {name:'Козлёнок в венке',pic:'wreath',summary:'Шоколадная подвеска в коробочке с окошком',desc:'Подвеска из шоколада в подарочной упаковке. Вид шоколада уточним при заказе.',sizes:{'60 г':450}},
 {name:'Мендианты',pic:'gift',summary:'Подбор коробочки на классическом шоколаде',desc:'Шоколадные диски с орехами и ягодами. Напишите, какой шоколад и какие добавки любите. Точный состав, размер коробки и цену Марина подтвердит в ответ.'},
 {name:'Трюфели',pic:'truffles',summary:'Подбор трюфелей на классическом шоколаде',desc:'Выберите любимый вид шоколада. Вкусы, состав начинок и стоимость коробки Марина предложит в ответ на заявку.'}
]
const product=$('#product'),order=$('#order'),form=$('#lead'),basket=[]
function cards(ids){
 return ids.map(id=>{
 const d=data[id],price=d.sizes? (Object.keys(d.sizes).length>1?'от ':'')+rub(Object.values(d.sizes)[0]):'Цена по запросу'
 return `<button class="card" data-id="${id}"><img src="img/${d.pic}.webp" alt=""><span class="info"><strong>${d.name}</strong><span>${d.summary}</span><b>${price}</b><i>${!d.sizes?'Подобрать':id===1?'Выбрать вкус':id===3?'Подробнее':'Выбрать размер'} ↗</i></span></button>`
 }).join('')
}
function change(mode){
 all('.switch button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.mode==mode))
 $('#items').innerHTML=cards(mode?[4,5]:[0,1])
 $('#note').textContent=mode?'Классический шоколад. Состав и цену подберём по вашим пожеланиям.':'На шоколаде без сахара. Цены по декабрьскому прайсу, итог подтвердит Марина.'
}
function menu(show){
 $('#toggle').setAttribute('aria-expanded',show)
 $('#menu').classList.toggle('show',show)
}
$('#toggle').onclick=()=>menu(!$('#menu').classList.contains('show'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{
 if(!e.target.closest('#toggle'))menu(false)
 const m=e.target.closest('[data-mode]'),card=e.target.closest('.card')
 if(m)change(+m.dataset.mode)
 if(card)openItem(+card.dataset.id)
 if(e.target.closest('.close'))e.target.closest('dialog').close()
})
change(0)
$('#gifts').innerHTML=cards([2,3])
const options=a=>a.map(v=>'<option>'+v+'</option>').join('')
function openItem(id){
 const d=data[id],sizes=Object.keys(d.sizes||{}),tag=id<2?lines[0]:id>3?lines[1]:'Новогодние подарки'
 let count=1
 const sizeText=x=>id<2?x+' шт.':x
 $('#view').innerHTML=`<img alt="${d.name}, пример оформления" src="img/${d.pic}.webp"><div class="fields">
 <small>${tag} · Пример оформления</small><h2 id="title">${d.name}</h2><p>${d.desc}</p>
 ${!d.sizes?'<label>Какой шоколад предпочитаете?<select id="pref">'+options(['На выбор Марины','Тёмный','Молочный','Белый','Ассорти'])+'</select></label>':sizes.length===1?'<b>'+sizes[0]+'</b>':'<label>'+(id<2?'Размер набора':'Основание')+'<select id="size">'+sizes.map(x=>'<option value="'+x+'">'+sizeText(x)+' · '+rub(d.sizes[x])+'</option>').join('')+'</select></label>'}
 ${id===1?'<label>Пожелание по вкусу<select id="taste"></select></label>':''}
 <div class="count">Количество<div class="count"><button id="minus" aria-label="Уменьшить количество">−</button><b id="quantity">1</b><button id="plus" aria-label="Увеличить количество">+</button></div></div>
 <div class="foot"><b id="price" aria-live="polite"></b><button class="solid" id="add">В заказ</button></div></div>`
 if(id<2)$('#size').value=id===1?'9':'8'
 const size=()=>$('#size')?.value||sizes[0]
 const amount=()=>d.sizes?d.sizes[size()]*count:null
 function render(){
 $('#minus').disabled=count===1
 $('#plus').disabled=count===99
 $('#quantity').textContent=count
 $('#price').textContent=d.sizes?rub(amount()):'По запросу'
 if(id===1){
 const last=$('#taste').value
 const list=size()==='1'?flavors:['Ассорти',...flavors]
 $('#taste').innerHTML=options(list)
 if(list.includes(last)&&!(size()!=='1'&&$('#taste').dataset.last==='1'))$('#taste').value=last
 $('#taste').dataset.last=size()
 }
 }
 if($('#size'))$('#size').onchange=render
 $('#plus').onclick=()=>{count++;render()}
 $('#minus').onclick=()=>{count--;render()}
 $('#add').onclick=()=>{
 basket.push({d,count,amount:amount(),detail:[tag,d.sizes?sizeText(size()):$('#pref').value,$('#taste')?.value].filter(Boolean).join(', ')})
 product.close()
 showOrder()
 }
 render()
 product.showModal()
 product.scrollTop=0
}
function badge(){$('#num').textContent=basket.reduce((sum,x)=>sum+x.count,0)}
function display(x){return x.detail+' × '+x.count+' — '+(x.amount?rub(x.amount):'по запросу')}
function total(){
 const sum=basket.reduce((s,x)=>s+x.amount,0)
 return (sum?'По прайсу '+rub(sum):'')+(basket.some(x=>!x.amount)?(sum?' + подбор по запросу':'Стоимость по запросу'):'')
}
function showOrder(){
 badge()
 $('#sent').hidden=true
 $('#error').hidden=true
 form.hidden=false
 $('#orderTitle').textContent=basket.length?'Мой заказ':'Подобрать набор'
 $('#rows').innerHTML=basket.map((x,i)=>`<div class="row"><img alt="" src="img/${x.d.pic}.webp"><div>${x.d.name}<small>${display(x)}</small></div><button class="remove" aria-label="Убрать ${x.d.name}" data-index="${i}">×</button></div>`).join('')+(basket.length?'<b>'+total()+'</b>':'Расскажите в пожеланиях, для кого выбираете подарок.')
 all('.remove').forEach(b=>b.onclick=()=>{basket.splice(+b.dataset.index,1);showOrder()})
 if(!order.open)order.showModal()
 order.scrollTop=0
}
$('#bag').onclick=$('#ask').onclick=showOrder
$('#more').onclick=()=>{order.close();location.hash='catalog';$('#catalog').scrollIntoView()}
const phone=form.elements.phone,send=$('form button')
phone.oninput=()=>phone.setCustomValidity(/^[+\d\s()\-]+$/.test(phone.value)&&/^(?:7|8)?\d{10}$/.test(phone.value.replace(/\D/g,''))?'':'Введите телефон из 10 цифр или 11 цифр с 7 или 8')
const clean=s=>s.trim().replace(/\s*[\r\n]+\s*/g,', ')
form.onsubmit=async e=>{
 e.preventDefault()
 if(send.disabled)return
 phone.oninput()
 if(!form.reportValidity())return
 const details=['Макет mbchocolate',...basket.map(x=>x.d.name+' '+display(x)),total()||'Подобрать набор'].join(' | ')
 const payload={site:location.hostname,name:clean(form.elements.name.value),phone:phone.value.trim(),details,comment:clean(form.elements.comment.value),website:form.elements.website.value}
 order.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=true)
 send.textContent='Отправляем…'
 $('#error').hidden=true
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),30000)
 try{
 const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:ctrl.signal})
 if(!res.ok||!(await res.json()).ok)throw Error()
 basket.length=0
 badge()
 form.reset()
 form.hidden=true
 $('#rows').innerHTML=''
 $('#orderTitle').textContent='Заявка отправлена'
 $('#sent').hidden=false
 }catch{
 $('#error').hidden=false
 $('#error').scrollIntoView({block:'nearest'})
 }finally{
 clearTimeout(timer)
 order.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=false)
 send.textContent='Отправить заявку'
 }
}
order.addEventListener('cancel',e=>{if(send.disabled)e.preventDefault()})
