const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const menu=$('#menu')
function toggle(on){
 menu.setAttribute('aria-expanded',on)
 $('#links').classList.toggle('open',on)
}
menu.onclick=()=>toggle(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const gifts=[
 ['Мясной ящик',3850,'Мясные Ящики','2511','Розы из колбасок, сырная косичка, черри, перцы, зелёный лук и орешки. Деревянный ящик с канатной ручкой останется для инструментов и мелочей.',true],
 ['Зимний букет',2590,'Фруктовые','2710','Яблоки, мини-мандарины, груша, лукум, фундук в шоколаде и трюфели без сахара. Между фруктами вплетаем веточки пихты.'],
 ['Кофейный букет',1990,'Ореховые Сладкие','gc6 gc8','Кофе, чай, ассорти конфет, орехов и сухофруктов. Ленты подберём в тон упаковке.'],
 ['Конверт с чипсами',2800,'Мясные','2685 2686 2684','Чипсы в банке, два конуса с фисташками, колбаски и черри. Можно предложить свои три любимые закуски.'],
 ['Букет с матрёшкой',5000,'Ореховые Сладкие','2699 2697 2696','В центре прячется матрёшка с чаем. Вокруг неё орехи, сухофрукты, сублимированная клубника и лукум.'],
 ['Сыр и виноград',4300,'Мясные Ящики','g1','В деревянном ящике виноград и сыр с голубой плесенью, бекон и колбаски, орехи, перцы и черри.'],
 ['Ванильный зефир',1550,'Сладкие','g4','Лёгкий букет из ванильного зефира и маршмеллоу в матовой розовой упаковке.'],
 ['Фруктовый ящик',2750,'Ящики Фруктовые','2561 g8','Свежие фрукты с набором орешков в деревянном ящике ручной работы. Сверху прозрачная плёнка и бант.'],
 ['Ящик «Гурман»',3850,'Мясные Ящики','g0','Орешки в прозрачных конусах, перцы, колбаски, зелень, мини-мандарины и бутылочка колы. Напиток можно заменить по договорённости.'],
 ['Варенье из шишек',2970,'Ореховые','2600 2597','Орехи и сухофрукты с баночкой варенья из сосновых шишек. Букет стоит на собственной ножке.'],
 ['Мясные розы',3000,'Мясные','2559','Розочки из сырокопчёной нарезки, чешские колбаски, два вида сыра, черри, мясные кнуты и вяленое мясо. А ещё шоколад с клубникой. Этот букет заказали маме на день рождения.'],
 ['Манго и финики',2500,'Ореховые','2521','Вяленое манго, чернослив, сушёный киви, курага, грецкий орех, пекан, ананас и два вида фиников в сиренево-белой упаковке.'],
 ['Крафт с косичкой',2550,'Мясные','g2','Классический конверт из крафт-бумаги с колбасками, сыром-косичкой, орешками и помидорами черри.'],
 ['Фрукты с зефиром',2200,'Фруктовые Сладкие','2557','Вымытые фрукты и зефир в букете на ножке. Добавим мини-открытку и завернём букет в прозрачную плёнку.'],
 ['Камуфляж',2690,'Мясные','g6','Пикантные колбаски и орешки в конусах. Крафтовая упаковка с камуфляжным рисунком.'],
 ['Большое сердце',7500,'Сладкие','2603 2602','135 конфет Raffaello и 36 Ferrero Rocher. Второе фото показывает размер букета в руках.'],
 ['Букет для тренера',5200,'Мясные','2533 2535','Сервелат, колбаски, хамон, мясные кнуты, три вида сыра, аджика, черри, зелёный лук, фисташки и ореховый коктейль.'],
 ['Фрукты и маршмеллоу',2700,'Фруктовые Сладкие','2611','Свежие фрукты, Raffaello и маршмеллоу в букете на ножке. Такой букет легко поставить на стол без вазы.'],
 ['Конверт с орехами',2550,'Мясные','g5','Колбаски, орешки в прозрачных конусах и черри. Упакуем конверт в прозрачную плёнку и завяжем бант.'],
 ['Орехи и сухофрукты',2500,'Ореховые','2547','Букет на собственной ножке в сиреневой упаковке. Его удобно везти за город даже зимой.']
].map(([title,price,category,ids,text,from],id)=>({title,price,category,images:ids.split(' '),text,from,id}))
const money=n=>n.toLocaleString('ru-RU').replace(/(\d)(?=\d{3}$)/,'$1 ')+' ₽'
const cost=g=>(g.from?'от ':'')+money(g.price)
let filter='Все',all=false
for(const title of ['Все','Мясные','Фруктовые','Ореховые','Сладкие','Ящики']){
 const node=document.createElement('button')
 node.textContent=title
 node.onclick=()=>{filter=title;all=false;render()}
 $('#filters').append(node)
}
const more=$('#more')
function render(){
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter))
 const items=gifts.filter(g=>filter==='Все'||g.category.includes(filter))
 items.sort((a,b)=>(a.price-b.price)*Number($('#sort').value))
 $('#grid').innerHTML=items.slice(0,all?items.length:8).map(g=>`<button class="card" data-product="${g.id}"><span class="thumb"><img src="img/${g.images[0]}.webp" alt="" loading="lazy"></span><b>${g.title}</b><svg><use href="#arrow"/></svg><span>${cost(g)}</span></button>`).join('')
 more.hidden=all||items.length<=8
 more.textContent='Показать ещё '+(items.length-8)
}
$('#sort').onchange=render
more.onclick=()=>{all=true;render();$$('.card')[8]?.focus({preventScroll:true})}
render()
const detail=$('#detail'),order=$('#order'),form=$('#request'),fields=form.elements
let choice,origin,waiting=false
for(const d of [detail,order]){
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{
  const r=d.getBoundingClientRect()
  if(e.target===d&&!waiting&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
 }
}
function show(g){
 choice=g
 $('#productTitle').textContent=g.title
 $('#price').textContent=cost(g)
 $('#desc').textContent=g.text
 $('#change').hidden=g.id!==3
 const gallery=$('#gallery')
 gallery.innerHTML='<img id="mainImg" alt="">'+(g.images.length>1?'<div>'+g.images.map((k,i)=>`<button aria-label="Фото ${i+1}"><img src="img/${k}.webp" alt=""></button>`).join('')+'</div>':'')
 function display(i){
  $('#mainImg').src='img/'+g.images[i]+'.webp'
  $('#mainImg').alt=g.title+' · фото '+(i+1)
  $$('#gallery button').forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i))
 }
 $$('#gallery button').forEach((btn,i)=>btn.onclick=()=>display(i))
 display(0)
 detail.showModal()
 detail.scrollTop=0
}
document.addEventListener('click',e=>{
 const card=e.target.closest('[data-product]')
 if(card)show(gifts[Number(card.dataset.product)])
})
$('#change').onclick=()=>detail.close()
const zones=[['Самовывоз · Ласьвинская, 35',0],['Закамск',150],['Железнодорожный, Пролетарский',350],['Мысы, Краснокамск',450],['Левый берег Перми',700]]
zones.forEach(([district,n],i)=>{
 fields.zone.add(new Option(district+(n?' + '+money(n):''),i))
 if(i)$('#zones').insertAdjacentHTML('beforeend',`<div><span>${district}</span><b>${money(n)}</b></div>`)
})
function shipping(){
 const [district,fee]=zones[fields.zone.value]
 $('#address').hidden=!fee
 fields.address.disabled=!fee
 fields.address.required=!!fee
 const total=choice.price?(choice.from?'От ':'')+money(choice.price+fee):(fee?'Доставка '+money(fee)+' + стоимость сборки':'По договорённости')
 $('#total').textContent=(choice.price?'Итого · ':'')+total
 return [district,fee,total]
}
fields.zone.onchange=shipping
function perm(){return new Date(Date.now()+5*3600000).toISOString().slice(0,10)}
function dateText(date){return date.split('-').reverse().join('.')}
function schedule(){
 const day=fields.date.value,time=fields.time.value
 const timestamp=Date.parse(day+'T'+time+':00+05:00')
 const start=timestamp-5400000
 const problem=['2026-12-23','2026-12-27'].includes(day)?'На эту дату заказы закрыты. Выберите другой день.':start<=Date.now()?'До выдачи нужно больше полутора часов. Выберите время позже.':''
 const clock=isNaN(start)?'':new Date(start+18000000).toISOString().slice(11,16)
 const message=problem||(clock?(origin==='own'?'Согласуем время передачи продуктов отдельно.':'Закупка в '+clock+(time<'01:30'?' накануне':'')+'. Раньше '+time+' забрать не получится.'):'Укажите желаемое время. Мастер подтвердит его отдельно.')
 $('#when').textContent=message
 $('#when').classList.toggle('bad',!!problem)
 fields.time.setCustomValidity(problem)
 return clock
}
form.oninput=()=>{fields.name.setCustomValidity('');fields.phone.setCustomValidity('');fields.address.setCustomValidity('');schedule()}
function begin(g,source){
 detail.close()
 origin=source
 choice=g
 $('#chosen').textContent=g.title+(g.price?' · '+cost(g):'')
 $('#back').textContent=source==='item'?'К составу подарка':source==='own'?'К условиям':'Изменить закуски'
 fields.date.min=perm()
 $('#error').textContent=''
 schedule()
 shipping()
 order.showModal()
 order.scrollTop=0
}
$('#pick').onclick=()=>begin(choice,'item')
$('#back').onclick=()=>{order.close();if(origin==='item')show(choice)}
const snacks=$$('#snacks input')
snacks.forEach(input=>input.oninput=()=>input.setCustomValidity(''))
$('#custom').onclick=()=>{
 const blank=snacks.find(i=>!i.value.trim())
 if(blank){blank.setCustomValidity('Впишите любимый продукт');blank.reportValidity();return}
 const same=snacks.every(i=>i.value.trim()===i.defaultValue)
 begin({title:'Конверт · '+snacks.map(i=>i.value.trim()).join(', '),price:same?2800:0},'mix')
}
$('#own').onclick=()=>begin({title:'Сборка из продуктов заказчика',price:0},'own')
const LEAD_URL='https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec'
const submit=form.querySelector('[type=submit]')
const clean=s=>s.trim().replace(/\s*[\r\n]+\s*/g,' · ')
form.onsubmit=async e=>{
 e.preventDefault()
 if(waiting)return
 const name=fields.name.value.trim(),phone=fields.phone.value.trim(),digits=phone.replace(/\D/g,'')
 const [district,fee,total]=shipping(),clock=schedule()
 if(!/[а-яёa-z]/i.test(name))fields.name.setCustomValidity('Укажите имя')
 if(!/^[+\d\s()–-]+$/.test(phone)||!/^([78])?\d{10}$/.test(digits))fields.phone.setCustomValidity('Проверьте номер телефона')
 if(fee&&!fields.address.value.trim())fields.address.setCustomValidity('Укажите адрес')
 if(!form.reportValidity())return
 const details=['Макет orexbuket',choice.title,dateText(fields.date.value)+' к '+fields.time.value+' (Пермь)',origin==='own'?'':('Закупка '+clock+(fields.time.value<'01:30'?' накануне':'')),district,fee?((choice.price?'Доставка '+money(fee)+' · ':'')+fields.address.value.trim()):'',choice.price?'Итого '+total:total].filter(Boolean).join(', ')
 const data={site:location.hostname,name,phone,details:clean(details),comment:clean(fields.comment.value),website:fields.website.value}
 waiting=true
 $('#error').textContent=''
 submit.textContent='Отправляем…'
 const controls=[...form.elements,order.querySelector('.close')].filter(el=>!el.disabled)
 controls.forEach(el=>el.disabled=true)
 order.oncancel=e=>e.preventDefault()
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(30000)})
  if(!res.ok||!(await res.json()).ok)throw Error()
  form.hidden=true
  $('#done').hidden=false
  $('#done button').focus()
  form.reset()
  order.scrollTop=0
 }catch{
  $('#error').innerHTML='Отправку подтвердить не удалось. Данные сохранены в форме. Для заказа <a href="https://vk.ru/orexbuket" target="_blank" rel="noopener">откройте группу ВК</a> или <a href="tel:+79223110915">позвоните в мастерскую</a>.'
  $('#error').scrollIntoView({block:'nearest'})
 }finally{
  waiting=false
  controls.forEach(el=>el.disabled=false)
  submit.textContent='Отправить заявку'
  order.oncancel=null
 }
}
$('#done button').onclick=()=>order.close()
order.onclose=()=>{form.hidden=false;$('#done').hidden=true}
