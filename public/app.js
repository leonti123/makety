  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=s=>document.querySelector(s)
const products={
 milky:['Милки',1800,'Букеты','Milky Way и розовые звёзды','Пять белых медвежат выглядывают из розовой упаковки. Между ними батончики Milky Way и три блестящие звезды. Внизу фиолетовая лента.','bottom'],
 light:['Корзина с огоньками',3140,'Корзины','Raffaello, мишки и гирлянда','Пять мишек, конфеты Raffaello, розы и натуральный хлопок. Среди них спрятали сердечки и гирлянду с тёплым светом. Мишек можно снять и носить как брелоки.','center',true],
 mini:['Мини Мишки',1443,'Букеты','Пять мишек и мини-конфеты','Больше ста маленьких конфет без сахара с витамином C. Пять плюшевых мишек в окружении сиреневых сухоцветов, бабочек и ромашек на прозрачной обёртке.','65%'],
 sour:['Кислинка с мишками',1780,'Корзины','Конфеты с кислинкой и хлопок','Пять медвежат среди конфет «Кислинка», сиреневого хлопка и декоративных ягод. У коробки две ручки, чтобы подарок было удобно нести.'],
 heart:['Любимое Раффаэлло',2150,'Букеты','Raffaello и алые сердца','Красная бумага, блестящие шары в форме сердец и белые фантики кокосовых конфет. Для тех, кто любит сладости без мягких игрушек.','65%'],
 caramel:['Карамель и Вдохновение',2350,'Корзины','Клубника, солёная карамель и арахис','Карамель со вкусом клубники и конфеты «Вдохновение» с солёной карамелью и арахисом. В корзинке ещё и плюшевые медведи, хлопок, декоративные цветы и сухоцветы.','45%',true],
 party:['Рафаэлло Праздник',2340,'Корзины','Raffaello и бронзовые звёзды','В белой сумочке с ручками собрали медвежат, Raffaello, надувные звёзды, хлопок и сухоцветы. Между ними красные декоративные ягоды.','42%'],
 football:['Футбольный бокс',5000,'Боксы','Шоколадные батончики и мячи','Snickers, Mars, Twix и другие сладости в деревянном ящике с футбольными мячиками и декоративными пауками. 5 000 ₽ стоил этот заказ. Стоимость повтора уточним при выборе наполнения.','bottom'],
 choco:['ЧокоМишки',0,'Букеты','Семь мишек и Choco Pie','Персиковые Choco Pie, маленькие конфеты без сахара и семь белых мишек. Между декоративными цветами порхают объёмные бабочки.','bottom'],
 happy:['С днём рождения',0,'Корзины','Ritter Sport и цветной хлопок','В центре золотистая надпись Happy Birthday. Рядом мишки, мини-шоколадки, конфеты и пушистые коробочки хлопка. На ручке кружевной бант.','bottom',true],
 cloud:['Мягкое облако',0,'Букеты','Milky Way и Raffaello','Белые мишки с сердечками, молочные батончики, Raffaello и нежные декоративные цветы в сиреневой упаковке.','center',true],
 star:['Тёплый свет',0,'Корзины','Мишки, звёзды и огоньки','Медвежонок в зелёной шапочке, мягкий розовый цветок и мини-шоколадки. Гирлянда подсвечивает звёзды и хлопок.']
}
const money=n=>n?n.toLocaleString('ru-RU').replace(/^(\d)(\d{3})$/,'$1 $2')+' ₽':'По запросу'
const img=(id,alt='')=>`<img src="img/${id}.webp" alt="${alt}" style="object-position:50% ${products[id]?.[5]||'center'}">`
const arrow='<svg class="icon" aria-hidden="true"><use href="#arr"/></svg>'
const cats=['Все','Букеты','Корзины','Боксы']
const savedKey='byketkonfet1-favorites'
let saved=new Set(),category='Все'
try{saved=new Set(JSON.parse(localStorage.getItem(savedKey)||'[]').filter(id=>Object.hasOwn(products,id)))}catch{}
const love='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13Z"/></svg>'
const daisy='<svg class="daisy" aria-hidden="true"><use href="#flower"/></svg>'
const sample=id=>`<span class="sample ${id}" aria-hidden="true">${daisy+daisy}<span>${img(id==='light'?'light2':id)}</span></span>`
const favButton=id=>`<button class="save" aria-pressed="${saved.has(id)}" aria-label="В избранное, ${products[id][0]}" data-save="${id}">${love}</button>`
function filter(next){
 category=next
 $('.filters').innerHTML=cats.map(c=>`<button aria-pressed="${c===category}" data-filter="${c}">${c}</button>`).join('')+`<button class="saved" data-filter="Избранное" aria-label="Избранное, ${saved.size}" aria-pressed="${category==='Избранное'}">${love}<span>${saved.size}</span></button>`
 $('.grid').innerHTML=Object.entries(products).filter(([id,p])=>category==='Все'||p[2]===category||category==='Избранное'&&saved.has(id)).map(([id,[name,price,,intro]])=>`
 <article class="item"><button class="card" data-product="${id}">${sample(id)}<h3>${name}</h3><p>${intro}</p><span class="line">${id==='football'?'Пример · ':''}${money(price)}<i aria-hidden="true">↗</i></span></button>${favButton(id)}</article>`).join('')||'<div class="empty">Нажмите на сердечко у подарка, чтобы сохранить его здесь.<button data-filter="Все">Посмотреть все подарки</button></div>'
}
function toggleSaved(id){
 if(saved.has(id))saved.delete(id)
 else saved.add(id)
 try{localStorage.setItem(savedKey,JSON.stringify([...saved]))}catch{}
 filter(category)
 ;($('[data-save="'+id+'"]')||$('.saved')).focus({preventScroll:true})
}
filter('Все')
const modal=$('dialog'), view=$('#view')
let chosen='',fromPicker=false,who=0,kind=0,pending=false
const people=['Ребёнку','Маме','Любимому человеку','Друзьям','Коллеге']
const tastes=['Мишки и конфеты','Только сладости','Мишки и огоньки','Закуски']
const examples=[['milky','football','star'],['party','heart','light'],['mini','heart','light'],['sour','football','star'],['caramel','heart','star']]
function display(content,mode='',focus=''){
 modal.className=mode
 view.innerHTML=content
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 const target=focus?$(focus):$('#modalTitle')
 if(target){target.tabIndex=focus?0:-1;target.focus({preventScroll:true})}
}
function product(id,picked=false,time='day'){
 chosen=id;fromPicker=picked
 let [name,price,,intro,text,,two]=products[id]
 const evening=id==='light'&&time==='night'
 const shots=id==='light'?['Днём','Сверху','Вечером']:['Фото 1','Фото 2']
 const gallery=two?`<div class="angles">${shots.map((shot,n)=>`<button data-angle="${n}" aria-pressed="${evening?n===2:n===0}">${shot}</button>`).join('')}</div>`:''
 display(`<div class="photo">${img(evening?'night':id,evening?'Корзина с огоньками вечером':intro)}${gallery}</div>
 <div class="copy">${picked?'<button class="return" data-back>К подбору</button>':''}<h2 id="modalTitle">${name}</h2><strong class="price">${money(price)}</strong><p>${text}</p>
 <button class="primary" data-order>Хочу такой подарок</button><small>Доставка по Ярославлю или самовывоз</small></div>`,'product')
}
function angle(n){
 const image=$('.photo img')
 image.src='img/'+[chosen,chosen+'2','night'][n]+'.webp'
 image.alt=products[chosen][0]+', '+$('.angles [data-angle="'+n+'"]').innerText.toLowerCase()
 document.querySelectorAll('[data-angle]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.angle===n))
}
function options(arr,index,group){
 return '<div class="options">'+arr.map((x,i)=>`<button aria-pressed="${i===index}" data-${group}="${i}">${x}</button>`).join('')+'</div>'
}
const budgets=[0,2000,2500,3500,5000]
const snacks=['Брускетты','Орехи','Цитрусы']
const fillings=[['milky','light','mini','sour','caramel','party','choco','happy','cloud','star'],['heart','football'],['light','star'],[]]
let limit=0,position=0
const ingredients=new Set()
function picker(focus){
 fromPicker=true
 const preferred=examples[who][kind]
 const matches=fillings[kind].filter(id=>!limit||(products[id][1]&&products[id][1]<=limit))
 if(matches.includes(preferred))matches.unshift(...matches.splice(matches.indexOf(preferred),1))
 position=matches.length?(position+matches.length)%matches.length:0
 chosen=matches[position]||''
 const suggestion=products[chosen]
 const multiple=matches.length>1
 const oldTop=focus?modal.scrollTop:0
 const prev='<button class="step" data-step="-1" aria-label="Предыдущий подарок">'+arrow+'</button>'
 const next='<button class="step" data-step="1" aria-label="Следующий подарок">'+arrow+'</button>'
 const result=suggestion?`<div class="result">
  ${multiple?prev:''}
  <button data-detail class="proposed">${sample(chosen)}<b>${suggestion[0]}</b><span>${chosen==='football'?'Пример · ':''}${money(suggestion[1])}</span><u>Что внутри?</u></button>
  ${multiple?next:''}
  <small>${position+1} из ${matches.length}</small>
 </div>`:`<div class="result request"><img src="bear.svg" alt="">
  ${kind===3?`<b>Букет с закусками</b><p>Что добавить в букет?</p><div class="options">${snacks.map((name,i)=>`<button data-snack="${i}" aria-pressed="${ingredients.has(name)}">${name}</button>`).join('')}</div>
  <small>Можно выбрать несколько. Точный состав и стоимость согласуем.</small>`:`<b>Индивидуальный заказ</b><p>В этом бюджете пока нет примера с указанной ценой.</p><small>Уточним, что получится собрать до ${money(limit)}.</small>`}
 </div>`
 display(`<h2 id="modalTitle">Подбор подарка</h2><div class="pair">
 <div class="settings">
 <div class="label">Кому дарите?</div>${options(people,who,'who')}
 <div class="label">Что положить внутрь?</div>${options(tastes,kind,'kind')}
 <label class="budget">Бюджет<select name="budget">${budgets.map(n=>`<option value="${n}" ${n===limit?'selected':''}>${n?'До '+money(n):'Любой'}</option>`).join('')}</select></label>
 </div>
 <div class="ideas" aria-live="polite">${result}</div>
 </div><button class="primary" data-order>${chosen?'Хочу такой подарок':'Обсудить состав'}</button>`,'finder')
 if(focus){
  $(focus)?.focus({preventScroll:true})
  modal.scrollTop=oldTop
 }
}
document.addEventListener('change',e=>{
 if(e.target.name==='budget'){
  limit=Number(e.target.value)
  position=0
  picker('[name=budget]')
 }
})
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date())
function preference(){
 const productName=chosen?products[chosen][0]+' · '+(chosen==='football'?'пример за ':'')+money(products[chosen][1]):kind===3?'Букет с закусками':'Индивидуальный заказ'
 if(!fromPicker)return productName
 return [people[who],tastes[kind],productName,kind===3?[...ingredients].join(', '):'',limit?'Бюджет до '+money(limit):''].filter(Boolean).join(' · ')
}
const draft={}
function order(){
 display(`<h2 id="modalTitle">Заявка на подарок</h2>
 <div class="note">${preference()} <button data-change>Изменить</button></div>
 <form><input type="hidden" name="website" value="">
 <div class="row"><label>Ваше имя<input name="name" autocomplete="given-name" required minlength="2" maxlength="60" placeholder="Например, Анна"></label>
 <label>Телефон<input type="tel" name="phone" autocomplete="tel" placeholder="+7 999 123-45-67" maxlength="24" required></label></div>
 <div class="row"><label>Дата подарка<input type="date" name="day" required min="${today()}"></label>
 <label>Как получить<select name="how"><option>Доставка</option><option>Самовывоз</option></select></label></div>
 <p class="tip"></p>
 <label>Пожелания<textarea name="comment" rows="2" maxlength="360" placeholder="Любимые вкусы, цвет упаковки, бюджет"></textarea></label>
 <small>Это демо. Заявка придёт только Леонтию, автору макета. В магазине заказ не оформляется.</small>
 <div role="alert" id="error"></div><button class="primary" id="send">Отправить заявку</button></form>`)
 const form=$('form')
 form.elements.comment.value=draft[preference()]||''
 for(const field of form.elements)if(Object.hasOwn(draft,field.name))field.value=draft[field.name]
 const tip=()=>$('.tip').textContent=form.elements.how.value==='Доставка'?'По Ярославлю от 2–3 часов. Время и стоимость согласуем отдельно.':'Место и время встречи в Ярославле согласуем при заказе.'
 tip()
 form.oninput=e=>{
  const el=e.target
  el.setCustomValidity('')
  if(el.name==='comment')draft[preference()]=el.value
  if(el.name!=='website'&&el.name!=='comment')draft[el.name]=el.value
  tip()
 }
 form.onsubmit=submit
}
const clean=str=>str.replace(/\s+/g,' ').trim()
async function submit(e){
 e.preventDefault()
 if(pending)return
 const f=e.target.elements, name=clean(f.name.value), phone=clean(f.phone.value)
 if(!/\p{L}.*\p{L}/u.test(name)){f.name.setCustomValidity('Введите ваше имя');return f.name.reportValidity()}
 if(!/^[+\d ()-]+$/.test(phone)||!/^([78])?\d{10}$/.test(phone.replace(/\D/g,''))){f.phone.setCustomValidity('Введите номер с кодом города или оператора');return f.phone.reportValidity()}
 const date=f.day.value.split('-').reverse().join('.')
 const payload={site:location.hostname,name,phone,details:['Макет byketkonfet1',preference(),date,f.how.value].map(clean).join(', '),comment:clean(f.comment.value),website:f.website.value}
 pending=true
 const btn=$('#send')
 btn.disabled=true;btn.textContent='Отправляем…'
 $('.close').disabled=true;$('[data-change]').disabled=true
 $('#error').textContent=''
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)})
  if(!res.ok||!(await res.json()).ok)throw Error()
  Object.keys(draft).forEach(k=>delete draft[k])
  display('<h2 id="modalTitle">Спасибо, заявка принята!</h2><p>Тестовая заявка отправлена Леонтию.</p><button class="primary" data-done>Вернуться на сайт</button>')
 }catch{
  $('#error').innerHTML='Не удалось подтвердить отправку. Данные сохранены в форме. Для заказа можно <a href="tel:+79301036112">позвонить</a> или <a target="_blank" rel="noopener" href="https://vk.ru/im/convo/-240980368">написать в ВК</a>.'
  btn.disabled=false;btn.textContent='Отправить заявку'
  $('[data-change]').disabled=false
 }finally{pending=false;$('.close').disabled=false}
}
function menu(open){
 $('#links').classList.toggle('open',open)
 $('.menu').setAttribute('aria-expanded',open)
}
modal.oncancel=e=>{if(pending)e.preventDefault()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 menu(Boolean(b?.matches('.menu')&&!$('#links').classList.contains('open')))
 if(!b||pending)return
 const d=b.dataset
 if(b.matches('.close,[data-done]'))modal.close()
 if(d.filter){filter(d.filter);$(`[data-filter="${d.filter}"]`).focus({preventScroll:true})}
 if(d.save)toggleSaved(d.save)
 if(d.product)product(d.product,false,b.closest('.story')?.dataset.time)
 if('angle' in d)angle(d.angle)
 if('pick'in d){who=kind=position=limit=0;ingredients.clear();picker()}
 if('who'in d){who=+d.who;position=0;picker('[data-who="'+who+'"]')}
 if('kind'in d){kind=+d.kind;position=0;ingredients.clear();picker('[data-kind="'+kind+'"]')}
 if(d.step){
  position+=Number(d.step)
  picker('[data-step="'+d.step+'"]')
 }
 if('snack'in d){
  const snack=snacks[d.snack]
  if(ingredients.has(snack))ingredients.delete(snack)
  else ingredients.add(snack)
  b.setAttribute('aria-pressed',ingredients.has(snack))
 }
 if('detail'in d)product(chosen,true)
 if('back'in d)picker()
 if('change'in d){
  if(fromPicker)picker()
  else{modal.close();$('#shop').scrollIntoView()}
 }
 if('order'in d)order()
})

document.querySelectorAll('[data-hour]').forEach(button=>{
 button.addEventListener('click',()=>{
  const time=button.dataset.hour
  $('.story').dataset.time=time
  document.querySelectorAll('[data-hour]').forEach(b=>b.setAttribute('aria-pressed',b===button))
  document.querySelectorAll('.frame img').forEach((image,i)=>image.setAttribute('aria-hidden',i!==(time==='night'?1:0)))
 })
})
