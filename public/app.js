const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const sizes=['Мини · 10 см · ≈ 400 г','Стандарт · 12 см · ≈ 650 г','Макси · 14 см · ≈ 900 г']
const tastes=['Ваниль-клубника','Медовик с вишней','Сникерс','Карамельный пломбир','Вишня-шоколад']
const slices=['Сникерс','Морковный','Красный бархат','Ваниль-клубника','Латте']
const fruit=[
 ['Черника',550,209,'6,7','15','11'],['Манго',590,289,'10,3','18','21'],['Малина',550,182,'5,6','12,9','10'],['Банан',490,100,'3,5','6,8','13'],['Кофе',550,224,'7,33','15','16'],['Маракуйя',590,203,'6,6','13,5','14']
]
const fixedVK = new Set([2,3,5,6,13,14,15,17])
const categories=['Всё','Бенто','Наборы','Корпусные','Капкейки','Большие торты','Другие десерты']
// Номер, фото, раздел, название, подпись, цена, подробности
const items=[
[18,8849290,1,'Динозаврик','Бенто с вашей фразой','от 2 000 ₽','Примерьте надпись по дуге. Наличие начинки на ближайший час и стоимость декора я подтвержу.'],
[25,'fruits',3,'Корпусные десерты','6 протеиновых вкусов','от 490 ₽','Можно взять по одному или заказать набор. Банан состоит из двух половинок и считается одним десертом.'],
[7,10618210,2,'Люблю','Бенто и 5 капкейков · 900 г','3 190 ₽','Бенто с шоколадом и карамелью, ванильные капкейки с клубникой. На каждом капкейке по букве.'],
[2,12222430,1,'Маме','Кремовые волны · 400 г','1 990 ₽','Надпись под золото и кремовая кайма в стиле ламбет. Ваниль с клубникой или шоколад с карамелью.'],
[10,9038337,6,'Чизкейки на палочке','Ассорти в шоколаде','1 790 ₽','Четыре муссовых вкуса в одной коробке. Тропики, шоколад с вишней, фисташка с клубникой и фереро.'],
[17,8849292,4,'Шоколадные капкейки','Солёная карамель · 6 шт.','1 790 ₽','Внутри солёная карамель. Сверху шоколадно-творожный крем, мини-плитки и сердечки.'],
[23,7538054,5,'Торт к празднику','5 начинок · от 2 кг','1 900–2 500 ₽/кг','Для свадьбы, дня рождения или семейного праздника. В пожеланиях укажите число гостей и идею оформления. Килограмм стоит от 1 900 до 2 500 ₽. Декор согласуем отдельно.'],
[16,8904002,6,'Манго и клубника','Меренговый рулет','2 800 ₽','Меренга со сливочным крем-чизом и конфи из манго и клубники. Упакую в коробку с прозрачной крышкой и атласной лентой.'],
[24,7697134,1,'Ваш дизайн','Надпись и простой рисунок','от 2 000 ₽','Выберите размер, цвет крема и текст. Идею рисунка опишите в пожеланиях. Стоимость декора и срок согласуем отдельно.'],
[1,12222460,4,'Ванильные капкейки','С клубникой · 4 шт.','1 490 ₽','Под кремовыми розами ванильный бисквит с клубничной серединкой.'],
[0,12222496,2,'Любимой маме','Мадлен и макарон','1 790 ₽','Ванильные мадлен и макарон со вкусами клубники и кокоса, в подарочной коробке.'],
[3,12222387,1,'Маме с любовью','Розовый мазок · 400 г','1 890 ₽','Золотистая надпись на ярком кремовом мазке. Сливочный крем на творожном сыре.'],
[9,9746328,6,'Дубайский шоколад','Фисташковая начинка','1 200 ₽','Под слоем шоколада хрустящая фисташковая начинка.'],
[21,1696800,1,'Королева месяца','Бенто с короной','от 2 000 ₽','Укажите месяц рождения или напишите свой вариант фразы.'],
[8,9965187,2,'Лучшему папе','Бенто и эскимо','2 890 ₽','Шоколадно-карамельный бенто и пирожные картошка с Бейлисом на палочках.'],
[19,1696817,6,'Солёная карамель','2 баночки по 200 г','1 200 ₽','К блинчикам, оладьям или просто к чаю. Хранить в холодильнике до 7 дней.','Очень вкусная карамель!'],
[13,8939608,1,'Пульс','Шоколад и карамель','1 890 ₽','Рисунок остаётся как на фото. Цвет линии можно указать в пожеланиях.'],
[11,8939678,2,'Ритм сердца','Бенто и 5 капкейков','3 000 ₽','Шоколадно-карамельный бенто с сердцем и ванильные капкейки с клубникой и сахарными сердечками.'],
[14,8939605,1,'Love','Шоколад и карамель','1 890 ₽','Надпись остаётся как на фото. Можно попросить другой цвет в пожеланиях.'],
[12,8939649,2,'Пять сердечек','Бенто и 5 капкейков','3 000 ₽','Бенто с шоколадом и карамелью, капкейки с клубникой под сливочным кремом. Надпись можно заменить.'],
[15,8939597,1,'Пук любви','Шоколад и карамель','1 890 ₽','Шуточный рисунок с красными сердечками. В комплекте свечка и ложечка.'],
[5,10744405,1,'Ты мой герой','Шоколад и карамель','1 890 ₽','Надпись на зелёном кремовом мазке. Ложечка и свеча в комплекте.'],
[4,10744418,2,'К 23 февраля','Бенто и 5 капкейков','3 190 ₽','В бенто шоколад и карамель, в капкейках ваниль и клубника.'],
[6,10743527,1,'С 23 февраля!','Бенто с рисунком','2 100 ₽','Праздничный рисунок с кружкой и надписью. Уточню варианты начинки на вашу дату.']
]
const cake=edit=>`<svg class="cake" viewBox="143 402 520 517" role="img" aria-label="Бенто с динозавриком в жёлтом колпаке">
<defs><clipPath id="cut${edit}"><path d="M149 652 C154 515 269 404 401 407 C540 408 657 523 659 664 C658 790 543 913 404 914 C270 912 148 796 149 652Z"/></clipPath></defs>
<g clip-path="url(#cut${edit})"><image width="1080" height="1440" href="img/8849290.webp"/>
${edit?`<defs><linearGradient id="icing" x2="1" y2="0"><stop stop-color="#f2e9cf"/><stop offset="1" stop-color="#f5edcf"/></linearGradient><filter id="soft" filterUnits="userSpaceOnUse" x="143" y="402" width="520" height="517"><feGaussianBlur stdDeviation="6"/></filter></defs>
<path d="M268 497 A211 211 0 0 1 613 652" fill="none" stroke="url(#icing)" stroke-width="95" stroke-linecap="round" filter="url(#soft)"/>
<path id="arc" d="M221.58 725.67 A192 192 0 1 1 582.42 725.67" fill="none" transform="rotate(18 402 660)"/>
<text font-family="C" font-weight="700" text-anchor="middle" id="icingText"><textPath href="#arc" startOffset="50%"></textPath></text>`:''}</g></svg>`
$('#heroCake').innerHTML=cake(false)
const modal=$('#modal'),form=$('#order'),el=form.elements,phrase=$('#phrase'),grid=$('#grid')
let current,filter=0,limit=8,delivery=false,ink,sending=false
function pressed(button){
 for(let b of button.parentNode.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===button))
}
function menu(show){$('#burger').setAttribute('aria-expanded',show);$('#links').classList.toggle('open',show)}
$('#burger').onclick=()=>menu(!$('#links').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{
 if(!e.target.closest('#burger'))menu(false)
 const b=e.target.closest('[data-open]')
 if(b)show(Number(b.dataset.open))
})
const filters=$('#filters'),other=$('#otherSelect')
function display(){
 const list=items.filter(x=>!filter||filter===x[2])
 const onlyFruit=filter===3
 grid.hidden=onlyFruit
 $('#shop').classList.toggle('onlyFruit',onlyFruit)
 grid.innerHTML=onlyFruit?'':list.slice(0,limit).map(([id,img,,title,note,price])=>{
  const content=`<figure><img src="img/${img}.webp" alt=""></figure><strong>${title}</strong><small>${note}</small><div>${price}<svg><use href="#next"/></svg></div>`
  return id===25?`<a class="card" href="#assortment">${content}</a>`:`<button class="card" data-open="${id}">${content}</button>`
 }).join('')
 $('#more').hidden=list.length<=limit
}
function filterBy(i){
 filter=i;limit=8
 pressed(filters.children[i])
 other.value=i>1&&i!==3?String(i):''
 other.parentElement.classList.toggle('selected',!!other.value)
 $('.others span').textContent=({2:'Наборы',4:'Капкейки',5:'Торты',6:'Другие'})[i]||'Ещё'
 display()
}
categories.forEach((c,i)=>{
 const b=document.createElement('button')
 b.textContent=c;b.setAttribute('aria-pressed',i===0)
 b.onclick=()=>filterBy(i)
 filters.append(b)
 if(i>1&&i!==3)other.add(new Option(c,i))
})
other.onchange=()=>filterBy(Number(other.value))
display()
$('#more').onclick=()=>{let start=limit;limit+=8;display();grid.children[start].focus({preventScroll:true})}
function paint(){
 const t=phrase.value.trim(),node=$('#icingText'),path=node.querySelector('textPath')
 path.textContent=t;node.setAttribute('fill',ink.style.getPropertyValue('--ink'))
 node.setAttribute('font-size',57)
 const width=path.getComputedTextLength()
 if(width>673)node.setAttribute('font-size',57*673/width)
 $('#count').textContent=phrase.value.length+' / 26'
 for(let b of $$('#ideas button'))b.setAttribute('aria-pressed',b.textContent===t)
}
phrase.oninput=paint
for(let b of $$('#ideas button'))b.onclick=()=>{phrase.value=b.textContent;paint()}
for(let b of $$('#inks button'))b.onclick=()=>{ink=b;pressed(b);paint()}
const select=(id,label,arr)=>`<label>${label}<select id="${id}">${arr.map(x=>'<option>'+x+'</option>').join('')}</select></label>`
function update(){
 const cost=$('#price')
 if($('#kg')){
  const kg=$('#kg')
  cost.textContent=kg.validity.valid?money(1900*kg.value)+' – '+money(2500*kg.value)+' за '+kg.value+' кг':current[5]
 }
 if($('#size'))cost.textContent=['от 2 000 ₽','от 2 800 ₽','от 3 500 ₽'][$('#size').selectedIndex]
}
// Поштучные позиции и два набора имеют разные цены в меню.
const bundles=[['6 шт. · все вкусы',2990],['12 шт. · микс',5790]]
const money=n=>n.toLocaleString('ru-RU',{useGrouping:'always'})+' ₽'
const icons=[
 '<g fill="#7580ae"><circle cx="19" cy="27" r="13"/><circle cx="33" cy="30" r="12"/></g><path fill="#8d995d" d="M25 15Q22 3 39 5Q37 17 25 15Z"/><path d="M12 22l6 2 4-5-1 6 4 2-6 1-3 5-1-6-4-1zM31 26l5 4 4-4M36 30l-1 5"/>',
 '<path fill="#f3a342" d="M39 22C42 37 25 46 12 41Q3 37 10 29C15 23 14 8 25 8Q36 7 39 22Z"/><path fill="#91aa69" d="M29 9Q33 1 43 7Q41 15 29 9Z"/><path d="M29 8l-1-5M31 33q5-4 4-10"/>',
 '<g fill="#e1686b"><circle cx="24" cy="36" r="7"/><circle cx="17" cy="30" r="7"/><circle cx="31" cy="30" r="7"/><circle cx="14" cy="21" r="7"/><circle cx="34" cy="21" r="7"/><circle cx="24" cy="28" r="6"/><circle cx="24" cy="18" r="7"/></g><path fill="#a2af66" d="M24 13Q13 16 10 7Q17 5 23 10L24 4L27 10Q31 5 40 6Q32 17 24 13Z"/>',
 '<path fill="#f9ca54" d="M6 34Q30 34 31 12L29 6L34 4L36 10Q49 24 36 36Q24 47 6 37Z"/><path d="M9 35Q30 40 36 16M30 10L35 8"/>',
 '<g fill="#bf815c"><ellipse cx="17" cy="20" rx="11" ry="16" transform="rotate(32 17 20)"/><ellipse cx="32" cy="30" rx="10" ry="15" transform="rotate(37 32 30)"/></g><path d="M25 7C11 13 22 25 9 32M41 18Q30 20 32 30T24 41"/>',
 '<path fill="#a85468" d="M25 35C1 45-3 6 18 7Q32 7 33 23Z"/><path fill="#ffe5ae" d="M40 11Q53 26 39 39Q29 49 17 39Q11 36 13 29Z"/><ellipse cx="27" cy="25" rx="17" ry="10" fill="#ffb638" transform="rotate(-33 27 25)"/><path d="M20 24h1m4-3h1m7-3h1m-13 12h1m4-4h1m5-2h1m-4 6h1"/>'
]
const counts=fruit.map(()=>0)
let basketChoice
const sum=arr=>arr.reduce((s,n)=>s+n,0)
const orderLine=()=>fruit.map(([n],i)=>counts[i]?n+' × '+counts[i]:'').filter(Boolean).join(', ')
const fullSet=()=>counts.every(n=>n===1)
function renderMix(){
 const total=fullSet()?bundles[0][1]:sum(counts.map((n,i)=>n*fruit[i][1]))
 const quantity=sum(counts)
 $('#subtotal').textContent=quantity?(fullSet()?'Набор · ':quantity+' шт. · ')+money(total):'Выберите вкусы'
 $('#mix').disabled=!quantity
 $$('.flavor').forEach((row,i)=>{
  row.classList.toggle('picked',!!counts[i])
  row.querySelector('output').textContent=counts[i]
  row.querySelector('.minus').disabled=!counts[i]
  row.querySelector('.plus').disabled=counts[i]>=99
 })
 return total
}
$('#flavors').innerHTML=fruit.map(([name,rub,k,p,f,c],i)=>`
 <div class="flavor">
 <svg viewBox="0 0 48 48" aria-hidden="true">${icons[i]}</svg>
 <div class="flName"><strong>${name}</strong><small>${rub} ₽ · ${k} ккал</small></div>
 <div class="step"><button class="minus" aria-label="Убрать один десерт, ${name}">−</button><output aria-label="${name}, штук">0</output><button class="plus" aria-label="Добавить один десерт, ${name}">+</button></div>
 <div class="nutrients" hidden>Б ${p} г · Ж ${f} г · У ${c} г</div>
 </div>`).join('')
$$('.flavor').forEach((row,i)=>{
 row.querySelector('.minus').onclick=()=>{counts[i]--;renderMix()}
 row.querySelector('.plus').onclick=()=>{counts[i]++;renderMix()}
})
renderMix()
$('#macros').onclick=function(){
 const hide=this.getAttribute('aria-pressed')==='true'
 this.setAttribute('aria-pressed',String(!hide))
 this.textContent=hide?'Показать БЖУ':'Скрыть БЖУ'
 for(const n of $$('.nutrients'))n.hidden=hide
}
function pickDesserts(index){
 const [name,price]=index===undefined?['Поштучно · '+sum(counts)+' шт.',renderMix()]:bundles[index]
 const contents=index===undefined?orderLine():index===0?fruit.map(a=>a[0]).join(', '):'Ассорти из 12 десертов'
 basketChoice=[name,contents,money(price)]
 show(25)
}
$('#mix').onclick=()=>pickDesserts(fullSet()?0:undefined)
$$('[data-bundle]').forEach((b,i)=>b.onclick=()=>pickDesserts(i))

function show(id){
 const key=id===25?basketChoice.join('|'):id
 if(form.dataset.product!==String(key)){
  el.comment.value='';el.time.value='';el.date.value=''
  form.dataset.product=String(key)
 }

 current=items.find(a=>a[0]===id)
 if(id===25){
  $('#done').hidden=true
  openOrder()
  modal.showModal()
  modal.scrollTop=0
  return
 }
 const [,img,,title,,price,desc,review]=current,edit=id===18,custom=[18,21,24].includes(id)
 $("#product").hidden=false;form.hidden=true;$('#done').hidden=true
 modal.setAttribute('aria-labelledby','modalName')
 $('#modalName').textContent=title
 $('#price').textContent=price
 $('#desc').textContent=desc+(fixedVK.has(id)?' Цена по витрине ВК. Подтвержу её при заказе.':'')
 $('#edit').hidden=!edit
 $('#view').className=edit?'preview':''
 $('#view').innerHTML=edit?cake(true):`<img alt="${title}" src="img/${img}.webp">`
 let html=custom?select('size','Размер',sizes):''
 if(custom||[2,3,23].includes(id))html+=select('taste','Желаемая начинка',custom?tastes:id===23?slices:['Ваниль-клубника','Шоколад-карамель'])
 if(id===24)html+='<label>Цвет крема<input id="cream" maxlength="35" placeholder="Например, молочный"></label>'
 if(id===23)html+='<label>Вес, кг<input id="kg" type="number" step="0.5" min="2" value="2" required></label>'
 if([21,24,11,12].includes(id))html+='<label>Своя надпись<input id="line" maxlength="60" placeholder="Напишите фразу"></label>'
 if(review)html+='<p>«'+review+'»<br><small>Отзыв на карамель в ВК · 13.01.2024</small></p>'
 $('#choices').innerHTML=html
 $('#choices').onchange=update
 if(id===23)$('#kg').oninput=update
 update()
 modal.showModal();modal.scrollTop=0
 if(edit){phrase.value='С днём рождения!';$('#inks button').click();document.fonts.ready.then(()=>{if($('#icingText'))paint()})}
}
function selected(){
 if(current[0]===25)return [current[3],...basketChoice].join(' · ')
 let a=[current[3],current[4],$('#price').textContent]
 if(current[0]===18)a.push('Надпись «'+(phrase.value.trim()||'без текста')+'»',ink.getAttribute('aria-label')+' цвет')
 for(const field of $$('#choices input,#choices select'))if(field.id!=='kg'&&field.value.trim())a.push((field.id==='cream'?'Крем — ':field.id==='line'?'Надпись — ':'')+field.value.trim())
 return a.join(' · ')
}
function localNow(){
 return new Date(Date.now()+7*3600000).toISOString()
}
$('#soon').onclick=()=>{
 const time=new Date(Date.now()+8*3600000).toISOString()
 el.date.value=time.slice(0,10)
 el.time.value=time.slice(11,16)
 el.date.removeAttribute('aria-invalid');el.time.removeAttribute('aria-invalid')
 $('#error').textContent=''
}
$('#choose').onclick=()=>{
 update()
 if($('#kg')&&!$('#kg').reportValidity())return
 openOrder()
}
function openOrder(){
 $('#recap').textContent=selected()
 $('#error').textContent=''
 for(const field of form.elements)field.removeAttribute('aria-invalid')
 $('#product').hidden=true;form.hidden=false;modal.classList.add('narrow')
 $('#soon').hidden=current[2]!==1
 el.date.min=localNow().slice(0,10)
 modal.setAttribute('aria-labelledby','orderTitle')
 $('.back').textContent=current[0]===25?'← К выбору вкусов':'← Изменить выбор'
 modal.scrollTop=0;$('.back').focus({preventScroll:true})
}
$('.back').onclick=()=>{
 if(current[0]===25){closeModal();return}
 form.hidden=true;$('#product').hidden=false;modal.classList.remove('narrow')
 modal.setAttribute('aria-labelledby','modalName')
 modal.scrollTop=0;$('#choose').focus({preventScroll:true})
}
function closeModal(){if(!sending){modal.close();modal.classList.remove('narrow')}}
$('.close').onclick=closeModal
modal.oncancel=e=>{e.preventDefault();closeModal()}
modal.onclick=e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closeModal()}
$('#done button').onclick=()=>{closeModal();location.hash='shop';$('#shop').scrollIntoView()}
$$('#how button').forEach((b,i)=>b.onclick=()=>{delivery=i===1;pressed(b);$('#address').hidden=!delivery})
$('#how button').click()
form.oninput=e=>{if(e.target.getAttribute('aria-invalid')){$('#error').textContent='';e.target.removeAttribute('aria-invalid')}}
const clean=v=>v.replace(/[\r\n\u2028\u2029]+/g,' ').trim()
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
form.onsubmit=async e=>{
 e.preventDefault()
 if(sending)return
 const error=$('#error')
 function invalid(field,msg){error.textContent=msg;field.setAttribute('aria-invalid','true');field.focus()}
 for(const field of form.elements)field.removeAttribute('aria-invalid')
 const now=localNow()
 if(!el.date.value||el.date.value<now.slice(0,10))return invalid(el.date,'Выберите сегодняшнюю или будущую дату.')
 if(!el.time.value||el.date.value+'T'+el.time.value<=now.slice(0,16))return invalid(el.time,'Выберите будущее время по Красноярску.')
 if(delivery&&el.place.value.trim().length<4)return invalid(el.place,'Укажите адрес доставки.')
 if(!/[а-яёa-z]/i.test(el.customer.value))return invalid(el.customer,'Введите имя.')
 if(!/^[+\d ()-]+$/.test(el.phone.value)||!/^[78]\d{10}$/.test(el.phone.value.replace(/\D/g,'')))return invalid(el.phone,'Введите 11 цифр телефона, начиная с 7 или 8.')
 const details=['Макет bond-tort',selected(),el.date.value.split('-').reverse().join('.')+' в '+el.time.value+' (Красноярск)',delivery?'Доставка, '+el.place.value:'Самовывоз'].map(clean).join(', ')
 const payload={site:location.hostname,name:clean(el.customer.value),phone:el.phone.value.trim(),details,comment:clean(el.comment.value),website:el.website.value}
 sending=true;error.textContent=''
 const submit=$('#order [type=submit]')
 submit.textContent='Отправляю…'
 const controls=[...form.elements,$('.close')]
 controls.forEach(b=>b.disabled=true)
 try{
 const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)})
 if(!res.ok||!(await res.json()).ok)throw Error()
 form.hidden=true;$('#done').hidden=false;modal.setAttribute('aria-labelledby','successTitle')
 form.reset();delete form.dataset.product;modal.scrollTop=0
 if(current[0]===25){counts.fill(0);renderMix()}
 }catch{
 error.innerHTML='Не удалось подтвердить отправку. Попробуйте ещё раз, <a href="https://vk.ru/im/convo/-54302742" target="_blank" rel="noopener">напишите в ВК</a> или <a href="tel:+79964281973">позвоните</a>.'
 error.scrollIntoView({block:'nearest'})
 }finally{
 sending=false;controls.forEach(b=>b.disabled=false);submit.textContent='Отправить заявку'
 if(!$('#done').hidden){$('#how button').click();$('#done button').focus()}
 }
}
