const $=s=>document.querySelector(s)
const cakes='Торты',bento='Бенто',sweets='Десерты',eventCakes='К празднику'
const items=[
 ['Морковный','391-2',cakes,'1 250 ₽','Морковный бисквит с корицей и апельсиновой цедрой, крем-чиз и клубнично-вишнёвое конфи.'],
 ['Шоколадная вишня','381-1',cakes,'Уточнить цену','Шоколадные коржи, вишнёвое конфи и ганаш на тёмном шоколаде. Венок из голубики и шоколадные подтёки.'],
 ['Медовик','367-2',cakes,'от 950 ₽/кг','Медовые коржи с пломбирным кремом, малина, мята и маленькие шоколадные плитки.',['Ванильный пломбир, 1 100 ₽/кг','Заварной крем, 950 ₽/кг']],
 ['Фисташка и малина','345-1',cakes,'1 800 ₽','Фисташковый бисквит, мусс и крем с маскарпоне, внутри малиновое конфи. Вязаные сердечки, малина и мята.'],
 ['Донат-кейки','390-2',sweets,'350 ₽','Выберите вкус или соберите ассорти. Состав набора укажите в пожеланиях.',['Малина в шоколаде','Сникерс','Буэно','Дубайский','Лимонный чиз','Малиновый чизкейк','Ассорти']],
 ['Красный бархат','388-1',bento,'от 1 300 ₽','Бенто с клубничным конфи и крем-чизом. Короткую надпись можно оставить в пожеланиях.'],
 ['Ягодный портрет','366-1',eventCakes,'Уточнить цену','Торт «Малиновая девочка». Причёску бабушки я собрала из малины с листочками мяты, а по краю добавила поздравление.'],
 ['Свадебный торт','292-1',eventCakes,'от 1 500 ₽','Два яруса с белыми цветами из мастики и вафельной бумаги. На фото торт весом 5,5 кг. Форму, число ярусов и начинку подберём под ваш праздник.'],
 ['Ягодный поцелуй','379-1',bento,'Уточнить цену','Большой бенто весом 1,2 кг. Ванильный бисквит, шоколадный ганаш и малиновый мусс. Сверху рисунок шоколадом и причёски из ягод.'],
 ['Муссовые фрукты','398-1',sweets,'350 ₽ за штуку','Муссовое пирожное в тонкой глазури. Варианты с малиной, манго и фисташкой. Стоимость набора уточню по количеству.',['Малина','Манго','Фисташка','Ассорти']],
 ['Наполеон','367-1',cakes,'от 950 ₽/кг','Слоёные коржи и крем на выбор. На фото вариант с малиной, мятой и розовыми сердечками.',['Заварной крем, 950 ₽/кг','Ванильная намелака, 1 200 ₽/кг','Пломбирный, цену уточнить']],
 ['Единорог','375-1',eventCakes,'от 1 500 ₽','Детский торт «Клубничная молочная девочка». Нежные коржи, клубничное конфи и крем-чиз. Имя и возраст можно изменить.'],
 ['Черника и лимон','374-1',cakes,'Уточнить цену','Ванильный бисквит с лимонной пропиткой, лимонный мусс и черничный мусс на белом шоколаде.'],
 ['Карамельный банан','397-1',bento,'от 1 300 ₽','Ванильный бисквит, молочная пропитка, банан в карамели и крем-чиз.'],
 ['Кокосовые капкейки','360-1',sweets,'от 4 штук','Кокосовый бисквит, шапочки из крем-чиза и начинка на выбор. Стоимость набора зависит от декора.',['Клубника и манго','Вишня','Груша','Карамель']],
 ['Ягодный подарок','349-1',eventCakes,'Уточнить цену','Бисквит «Красный бархат», шоколадный мусс, малиновое конфи и крем-чиз. Клубника и малина под большим белым бантом.'],
 ['Молочная девочка','369-1',bento,'от 1 300 ₽','Пломбирный мусс и малиново-клубничное конфи под розовым шоколадным велюром.'],
 ['Трайфлы','365-1',sweets,'Уточнить цену','Десерты в стаканчиках. Шоколадный бисквит с карамелью и орехами или нежные молочные коржи с персиком.',['Сникерс','Молочная девочка','Ассорти']],
 ['Тирамису','392-1',cakes,'1 400 ₽/кг','Ванильный бисквит с кофейной пропиткой, молочно-кофейный мусс, ганаш и крем с маскарпоне.']
].map(([name,img,type,price,text,options],id)=>({name,img,type,price,text,options,id}))
const menu=$('#menu'),links=$('nav'),modal=$('dialog'),inside=$('#inside')
function toggle(open){
 links.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
}
menu.onclick=()=>toggle(!links.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
let current=0
function showCake(delta){
 current=(current+delta+3)%3
 const item=items[current]
 $('#featured').src=`img/${item.img}.webp`
 $('#featured').alt=item.name+' с ягодным венком'
 $('#featured').style.objectPosition=current===0?'50% 77%':current===2?'50% 66%':'50% 33%'
 $('#taste').textContent=item.name
 $('#recipe').textContent=item.text
}
$('.back').onclick=()=>showCake(-1)
$('.next').onclick=()=>showCake(1)
$('#choose').onclick=()=>product(items[current])
showCake(0)
const categories=['Все',cakes,bento,sweets,eventCakes]
const arrow='<svg class="icon" aria-hidden="true"><use href="#arr"/></svg>'
$('.filters').innerHTML=categories.map(t=>`<button>${t}</button>`).join('')
let expanded=false,active=0
function render(){
 const list=items.filter(item=>!active||item.type===categories[active])
 document.querySelectorAll('.filters button').forEach((el,i)=>{
  el.setAttribute('aria-pressed',active===i)
  el.onclick=()=>{active=i;expanded=false;render()}
 })
 $('.grid').innerHTML=list.slice(0,expanded?list.length:8).map(item=>`<button class="product" data-id="${item.id}"><span><img src="img/${item.img}.webp" alt=""></span><strong>${item.name}</strong><span class="price">${item.price}${arrow}</span></button>`).join('')
 $('#more').hidden=list.length<=8||expanded
 $('#more').textContent='Показать ещё '+(list.length-8)
}
$('#more').onclick=()=>{expanded=true;render();document.querySelectorAll('.product')[8].focus({preventScroll:true})}
$('.grid').onclick=e=>{const el=e.target.closest('button');if(el)product(items[el.dataset.id])}
render()
function openBox(html,wide=false){
 modal.classList.toggle('wide',wide)
 inside.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 $('#modalTitle').focus({preventScroll:true})
}
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&& !inside.contains(e.target))modal.close()}
const title=t=>`<h2 tabindex="-1" id="modalTitle">${t}</h2>`
const select=(id,label,opts)=>`<label>${label}<select id="${id}">${opts.map(v=>`<option>${v}</option>`).join('')}</select></label>`
const radio=(name,label,opts)=>`<fieldset><legend>${label}</legend><div class="opts">${opts.map((v,i)=>`<label><input type="radio" name="${name}" value="${i}" ${!i?'checked':''}><span>${v}</span></label>`).join('')}</div></fieldset>`
function product(item,saved=''){
 const {name,img,type,price,text,options,id}=item
 const note=[0,3,4,7,11].includes(id)?'Цена из витрины ВК. Итог за нужный размер и декор уточню при заказе.':type===bento?(id===8?'Стоимость зависит от оформления.':'Бенто от 450 г. Декор рассчитывается отдельно.'):type===sweets?'Количество и состав набора уточним при заказе.':'Декор рассчитывается отдельно. Итог зависит от веса и оформления.'
 openBox(`<div class="detail"><img id="photo" src="img/${img}.webp" alt="${name}"><div class="pad"><strong>${type}</strong>${title(name)}<strong>${price}</strong><p>${text}</p>${options?select('option',type===cakes?'Крем':'Вкус',options):''}
 <p class="note">${note}</p><button id="take" class="solid">Выбрать для заказа</button></div></div>`,true)
 const opt=$('#option')
 if(opt){
  if(saved)opt.value=saved
  opt.onchange=()=>{
   const alt=(id===4&&opt.selectedIndex===1)||(id===9&&opt.selectedIndex===2)
   $('#photo').src=`img/${alt?(id===4?'390-1':'398-2'):img}.webp`
   $('#photo').alt=name+(alt?' • '+opt.value:'')
   if(id===4||id===9){
    const sample=id===4?(alt?'Сникерс':'Малина в шоколаде'):(alt?'Фисташка':'Малина и манго')
    $('.detail .note').textContent='На фото «'+sample+'». Состав и стоимость набора уточним при заказе.'
   }
  }
  opt.onchange()
 }
 $('#take').onclick=()=>{
  const flavor=opt?.value||''
  order([type,name,flavor||price].filter(Boolean).join(' • '),()=>product(item,flavor))
 }
}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const types=['Торт','Открытый торт','Бенто']
const dates=['29 декабря','30 декабря','31 декабря']
const formats=[
 {cost:1650,flavors:['Сникерс','Молочный ломтик','Шоколад-вишня'],design:['Еловая веточка','Ёлочка','Тихая зима','Ёлка и лента','Праздничный стол'],desc:'Базовый декор «Еловая веточка» или «Ёлочка» входит в цену.'},
 {cost:1450,flavors:['Медовик классический','Медовик шоколадный'],design:['Рождественский венок','Ёлочка'],desc:'Декор рассчитывается отдельно.'},
 {cost:1450,desc:'Около 450 г на 1–2 человек. Начинку уточню при заказе.'}
]
const decorNotes=['','','Молочный крем, еловая веточка, шары и тонкая надпись.','Глубокий зелёный, бусины и звезда.','Зимний венок из крема, бусины и шоколадные подтёки.']
const number=n=>n.toLocaleString('ru-RU')+' ₽'
const picked=name=>+$(`[name="${name}"]:checked`).value
let draft={}
function winter(saved={}){
 openBox(`<div class="pad configurator">${title('Торт к Новому году')}<p class="note">Бронь до 25 декабря 2026 по предоплате 30%. Время выдачи согласуем отдельно.</p>
 ${radio('format','Формат',types)}<div id="variants"></div>
 ${radio('day','Дата выдачи',dates)}
 <p id="time" class="note"></p>
 <div class="total" aria-live="polite"></div><button id="proceed" class="solid">Перейти к заявке</button></div>`)
 let result=''
 function recalc(){
  const index=picked('format'),cfg=formats[index],day=picked('day')
  const weight=index===2?1:Number($('#kg').value.replace(',','.').split(' ')[0])
  const cost=cfg.cost*weight
  const extra=index===1||(index===0&&$('#decor').selectedIndex>1)
  const detail=index===2?($('#writing').value.trim()||'Надпись уточнить'):[$('#kg').value,$('#filling').value,$('#decor').value].join(' • ')
  if(index===0)$('#designInfo').textContent=decorNotes[$('#decor').selectedIndex]
  $('#time').textContent='Самовывоз на Юдина, 24б. Доставка по согласованию '+(day===2?'до 15:00.':'до 20:00.')
  $('.total').innerHTML=`<b>${index===2?'Бенто':$('#kg').value+' × '+number(cfg.cost)+'/кг'} = ${number(cost)}</b>${extra?'Плюс декор по согласованию. ':''}Доставка в расчёт не входит.`
  result=['Новый год',types[index],detail,dates[day]+' 2026',number(cost)+(extra?' без декора':'')].join(' • ')
 }
 function variant(){
  const i=picked('format'),cfg=formats[i]
  $('#variants').innerHTML=`<p class="note">${cfg.desc}</p>`+(i===2?
   '<label>Короткая надпись<input id="writing" maxlength="32" value="С Новым 2027 годом!"></label>':
   `<div class="pair">${select('kg','Вес',['1 кг','1,5 кг','2 кг','2,5 кг','3 кг','3,5 кг','4 кг'])}${select('filling','Начинка',cfg.flavors)}</div>${select('decor','Декор',cfg.design)}<div id="designInfo" class="note"></div>`)
 }
 if(saved.format!=null){
  $(`[name=format][value="${saved.format}"]`).checked=true
  $(`[name=day][value="${saved.day}"]`).checked=true
 }
 variant()
 for(const id of ['kg','filling','decor','writing'])if(saved[id]!=null)$('#'+id).value=saved[id]
 recalc()
 $('#inside .pad').oninput=e=>{if(e.target.name==='format')variant();recalc()}
 $('#proceed').onclick=()=>{
  recalc()
  const keep={format:picked('format'),day:picked('day')}
  for(const id of ['kg','filling','decor','writing'])keep[id]=$('#'+id)?.value
  order(result,()=>winter(keep),true)
 }
}
$('#build').onclick=()=>winter()
const clean=t=>t.trim().replace(/\s*\n\s*/g,', ')
function order(item='',back=null,ny=false){
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Novokuznetsk'})
 openBox(`<form class="pad" novalidate>
 ${back?'<button type="button" class="return">Изменить выбор</button>':''}
 ${title('Заявка на заказ')}
 <strong id="summary"></strong>
 <p class="note">Это демо. Тестовую заявку получит только разработчик сайта. Для заказа свяжитесь с Антониной напрямую.</p>
 <div class="pair"><label>Имя<input name="customer" autocomplete="given-name" required maxlength="45"></label>
 <label>Телефон<input type="tel" name="phone" placeholder="+7 900 000-00-00" autocomplete="tel" required maxlength="23"></label></div>
 ${ny?'':'<div class="pair"><label>Желаемая дата<input name="date" type="date" min="'+today+'"></label><label>Вес или количество<input name="amount" maxlength="40" placeholder="Например, 2 кг"></label></div>'}
 ${select('delivery','Получение',['Самовывоз, Юдина, 24б','Доставка по Новокузнецку','Решу позже'])}
 <label>Пожелания<textarea rows="2" name="comment" maxlength="320" placeholder="Надпись, оформление, время получения"></textarea></label>
 <input name="website" hidden autocomplete="off" tabindex="-1">
 <p role="alert" class="error"></p>
 <button class="solid" type="submit">Отправить заявку</button></form>`)
 $('#summary').textContent=item||'Подобрать торт или десерт'
 const form=$('form'),fields=form.elements
 for(const [k,v] of Object.entries(draft))if(fields[k])fields[k].value=v
 if(back)$('.return').onclick=()=>{
  draft=Object.fromEntries(new FormData(form))
  back()
 }
 const err=$('.error'),btn=$('form .solid')
 const invalid=(msg,input)=>{err.textContent=msg;input.focus()}
 form.onsubmit=async e=>{
  e.preventDefault()
  if(btn.disabled||fields.website.value)return
  const name=fields.customer.value.trim(),phone=fields.phone.value.trim()
  if(!/\p{L}.*\p{L}/u.test(name))return invalid('Укажите имя, минимум две буквы.',fields.customer)
  if(!/^[+()\d\s-]+$/.test(phone)||!/^([78]?\d{10})$/.test(phone.replace(/\D/g,'')))return invalid('Проверьте номер. Пример +7 900 123-45-67.',fields.phone)
  if(!ny&&!fields.date.validity.valid)return invalid('Выберите сегодняшнюю или будущую дату.',fields.date)
  const details=['Макет torty-nvkz',$('#summary').textContent,fields.date?.value?.split('-').reverse().join('.'),fields.amount?.value,$('#delivery').value].filter(Boolean).map(clean).join(', ')
  const payload={site:location.hostname,name,phone,details,comment:clean(fields.comment.value),website:''}
  err.textContent=''
  btn.disabled=true;btn.textContent='Отправляю…'
  if(back)$('.return').disabled=true
  try{
   const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)})
   if(!res.ok||!(await res.json()).ok)throw Error()
   if(!modal.open||!form.isConnected)return
   draft={}
   openBox(`<div class="pad" role="status">${title('Спасибо, заявка принята!')}<p>Тестовая заявка отправлена разработчику. Для реального заказа позвоните Антонине.</p><button class="solid" id="done">Закрыть</button></div>`)
   $('#done').onclick=()=>modal.close()
  }catch{
   err.innerHTML='Не удалось подтвердить отправку. <a href="tel:+79059606778">Позвоните Антонине</a> или <a target="_blank" rel="noopener" href="https://vk.ru/club237090252">напишите в группу ВК</a>.'
   btn.disabled=false;btn.textContent='Повторить отправку'
   if(back)form.querySelector('.return').disabled=false
  }
 }
}
modal.onclose=()=>{draft={}}
document.querySelectorAll('[data-order]').forEach(el=>el.onclick=()=>order())
