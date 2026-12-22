  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const garden=document.documentElement.classList.contains('garden')
const series=[
 ['При свете свечей','Графит','при свете свечей','Высокие свечи, серебро и белые цветы для вечерней церемонии и ужина.','Белые свечи отражаются в серебристых складках ткани. Чёрные салфетки подчёркивают блеск хрусталя.','302c29 877767 b9b7b1 f9f2df c78845',[931,921,923,918,933,922,927,932],923,933,'Aura Grand Hall · Фото @annakochneva_photo · Совместный проект Green Decor и vk.ru/club214624819'],
 ['Зимняя сказка','Белый и зелёный','в зимнем лесу','Белые тюльпаны и прозрачное стекло для камерной свадьбы за городом.','На белой скатерти стоят тонкие вазы с тюльпанами. Зелень листьев повторяется в складках салфеток.','faf9f2 deded4 aab19c 596748 785741',[961,965,963,960],965,961,'Зимняя церемония'],
 ['Зефирный сад','Персик','в цветущем саду','Цветочная арка и сервировка в одной палитре, от персиковых роз до бантов на салфетках.','Персиковая дорожка проходит через центр стола. Банты на тарелках подобраны в тон розам.','f8f2e7 e8bda8 e79585 c49f6d 485538',[863,864,869,870],869,863,'Евгений и Карина · 16 августа 2026'],
 ['Шёлковые складки','Бежевый','в оттенках льна','Мягкие драпировки, белые цветы и тёплый свет настольных ламп.','Стол молодожёнов обрамляют волны бежевой ткани. На гостевых столах светятся небольшие лампы среди цветов.','efe9df d2bda6 907565 54473e a5adba',[882,886,883,887],887,886,'Александр и Полина · 2 октября 2026'],
 ['Август в цвету','Цитрус','под берёзами','Белая ткань на ветвях, яркая фотозона и корзины апельсинов у входа.','Цветы и цитрусы у зеркала встречают гостей. В зале апельсиновый цвет повторяется в сервировке.','fff9ec edcf6a e07822 b43c17 718144',[975,981,974,978,982],982,981,'Антон и Евгения · 26 августа 2026']
]
const src=id=>'i/'+id+'.webp'
const swatches=i=>'<div class="swatches" aria-hidden="true">'+series[i][5].split(' ').map(c=>'<span style="background:#'+c+'"></span>').join('')+'</div>'
const loop=(i,n)=>(i+n)%n
const sequence=garden?[2,4,1,3,0]:[0,1,2,3,4]
let current=0, choice=null,selected=new Set(),pkg=false
function hero(delta=0){
 current=loop(current+delta,5)
 const s=series[sequence[current]]
 $('#scene source').srcset=src(s[8])
 $('#cover').src=src(s[6][0])
 $('#cover').alt=s[0]+' — '+s[3]
 $('#mood').textContent=s[2]
 $('#lead').textContent=s[3]
 if(delta){
  const i=sequence[current]
  if(choice===null)compare.splice(0,2,i,i===0?1:0)
  else if(i!==choice)compare[compare[0]===choice?1:0]=i
  palettes()
 }
 $('#counter').textContent='0'+(current+1)
 $('.pager i').style.setProperty('--progress',20*(current+1)+'%')
}
hero()
function arrows(q,fn){
 $(q+' .prev').onclick=()=>fn(-1)
 $(q+' .next').onclick=()=>fn(1)
}
arrows('.hero',hero)
function menu(open){
 $('#menu').classList.toggle('show',open)
 $('#burger').setAttribute('aria-expanded',open)
}
$('#burger').onclick=()=>menu(!$('#menu').classList.contains('show'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const compare=garden?[2,0]:[0,1]
function palettes(){
 $('#picked').textContent=choice===null?'':'В заявке сохранена палитра «'+series[choice][1]+'»'
 $('.duo').innerHTML=compare.map((i,k)=>`<div class="compare">
 <select aria-label="Палитра ${k+1}">${series.slice(0,5).map((s,j)=>`<option value="${j}" ${i===j?'selected':''}>${s[1]}</option>`).join('')}</select>
 <button class="zoom" aria-label="Увеличить фото, ${series[i][1]}"><img loading="lazy" src="${src(series[i][7])}" alt="${series[i][4]}"></button>
 ${swatches(i)}<p>${series[i][4]}</p><button class="btn choose" aria-pressed="${choice===i}">${choice===i?'Выбрано ✓':'Выбрать'}</button></div>`).join('')
 all('.compare').forEach((el,k)=>{
 const i=compare[k]
 el.querySelector('select').onchange=e=>{
  let j=Number(e.target.value)
  if(j!==i&&(j===compare[1-k]||choice===i))compare[1-k]=i
  compare[k]=j;palettes();summary();all('.compare select')[k].focus({preventScroll:true})
 }
 el.querySelector('.zoom').onclick=()=>show(i,series[i][6].indexOf(series[i][7]))
 el.querySelector('.choose').onclick=()=>choose(i)
 })
}
function choose(i){
 choice=i
 if(!compare.includes(i))compare[0]=i
 palettes();summary()
 if(location.hash!=='#contact') location.hash='contact';else $('#contact').scrollIntoView()
}
palettes()
$('#grid').innerHTML=series.map(s=>`<button class="project"><div><img loading="lazy" src="${src(s[6][0])}" alt="${s[3]}"><b aria-hidden="true">↗</b></div>${s[0]}</button>`).join('')
let active=0,frame=0
const dialog=$('dialog')
function slide(delta){
 const s=series[active],images=s[6]
 frame=loop(frame+delta,images.length)
 $('#big').src=src(images[frame])
 savedButton()
 $('#big').alt=s[0]+', фотография '+(frame+1)
 $('#number').textContent='Фото '+(frame+1)+' из '+images.length
}
function show(i,j=0){
 active=i;frame=j;slide(0)
 const s=series[i]
 $('#title').textContent=s[0];$('#colors').innerHTML=i<5?swatches(i):''
 $('#description').textContent=s[4];$('#credit').textContent=s[9]
 $('#pick').textContent=i<5?'Выбрать палитру':'Перейти к заявке'
 dialog.showModal();dialog.scrollTop=0
}
$('#pick').onclick=()=>{dialog.close();if(active<5)choose(active);else if(location.hash!=='#contact')location.hash='contact';else $('#contact').scrollIntoView()}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onkeydown=e=>{if(e.key==='ArrowRight')slide(1);if(e.key==='ArrowLeft')slide(-1)}
arrows('.photo',slide)
let touch
$('.photo').ontouchstart=e=>touch=e.touches[0].clientX
$('.photo').ontouchend=e=>{let dx=e.changedTouches[0].clientX-touch;if(Math.abs(dx)>55)slide(dx>0?-1:1)}
all('.project').forEach((b,i)=>b.onclick=()=>show(i))
$('#album').onclick=()=>show(sequence[current])
const saved=new Map()
function savedButton(){
 const id=series[active][6][frame]
 const added=saved.has(id)
 $('#save').setAttribute('aria-pressed',added)
 $('#save').textContent=added?'✓ Фото в заявке':'♡ Добавить фото в заявку'
 $('#saveNote').textContent=added?'Нажмите ещё раз, чтобы убрать снимок.':saved.size===3?'Выбрано три фото. Уберите одно, чтобы добавить другое.':'Можно выбрать до трёх фотографий.'
 $('#save').disabled=!added&&saved.size===3
}
$('#save').onclick=()=>{
 const id=series[active][6][frame]
 if(saved.has(id))saved.delete(id)
 else if(saved.size<3){
  const photoID=typeof id==='number'?'457243'+id:sourceIds[id]
  saved.set(id,{title:series[active][0],link:'https://vk.ru/photo-185078979_'+photoID,active,frame})
 }
 savedButton();summary()
}
function renderSaved(){
 $('#favorites').textContent='Мои фото · '+saved.size
 $('#favorites').hidden=!saved.size
 $('#saved').replaceChildren()
 for(const [id,item] of saved){
  const row=document.createElement('div')
  row.innerHTML='<button type="button" class="inspect"><img src="'+src(id)+'" alt="">'+item.title+'</button><button type="button" class="remove" aria-label="Убрать фото из заявки">×</button>'
  row.querySelector('.inspect').onclick=()=>show(item.active,item.frame)
  row.querySelector('.remove').onclick=()=>{saved.delete(id);summary()}
  $('#saved').append(row)
 }
}
const venueSelect=$('#venueList')
for(const [name,caption,ids] of venues){
 venueSelect.add(new Option(name,series.length))
 series.push([name,'','',caption,caption,'',ids,null,null,'Green Decor · Пермский край'])
}
const storyIndex=series.length
Object.assign(sourceIds,{'778-1':'457242831','778-2':'457242832','778-3':'457242833'})
series.push(['Водопад в Aura Grand Hall','','','','Ниспадающие слои ткани повторяют движение воды. Между складками спрятаны цветы из бумаги, собранные вручную.','',['14-17','778-1','778-2','778-3'],null,null,'Green Decor · 2025'])
$('#story').onclick=()=>show(storyIndex)
function venueButton(){
 const name=series[Number(venueSelect.value)][0]
 const value=$('input[name=venue]').value.trim()
 const same=value===name
 $('#venueSummary').hidden=!value
 $('#venueSummary').textContent=value?'Площадка · '+value:''
 $('#useVenue').textContent=same?'В заявке ✓':$('input[name=venue]').value?'Заменить площадку':'Указать в заявке'
}
const horizontal=new Set(["10-0", "10-22", "11-2", "11-4", "13-7", "14-11", "16-1", "17-12", "18-3", "2-14", "2-9", "20-12", "21-2", "23-13", "23-4", "24-8", "25-15", "4-13", "6-16", "7-5", "8-2"])
function venueShow(step=0){
 venueSelect.selectedIndex=loop(venueSelect.selectedIndex+step,venues.length)
 const i=Number(venueSelect.value),s=series[i]
 $('#venueDesc').textContent=s[4]
 $('#venuePhotos').innerHTML=s[6].map((id,j)=>'<button class="zoom '+(horizontal.has(id)?'wideShot':'')+'" aria-label="Открыть фото '+(j+1)+' · '+s[0]+'"><img src="'+src(id)+'" loading="lazy" alt="'+s[0]+', оформление Green Decor"></button>').join('')
 all('#venuePhotos button').forEach((b,j)=>b.onclick=()=>show(i,j))
 venueButton()
}
function mode(byVenue){
 $('#grid').hidden=byVenue
 $('#venues').hidden=!byVenue
 $('#styles').setAttribute('aria-pressed',!byVenue)
 $('#places').setAttribute('aria-pressed',byVenue)
 if(byVenue)venueShow()
}
$('#styles').onclick=()=>mode(false)
$('#places').onclick=()=>mode(true)
venueSelect.onchange=()=>venueShow()
arrows('.venuehead',venueShow)
$('#useVenue').onclick=()=>{
 const field=$('input[name=venue]'),name=series[Number(venueSelect.value)][0]
 if(field.value!==name){field.value=name;field.dispatchEvent(new Event('input',{bubbles:true}))}
 location.hash='contact'
}

const items=[
 [12097196,1,'Арка «Гардения»','25 000 ₽','Высота 2,1 м. Цвет на выбор. Без доставки.'],
 [12122434,2,'Президиум «Драпировки»','20 000 ₽','Фон 3 × 2,5 м, бежевый или айвори. Без доставки и установки.'],
 [8079303,1,'Стойки «Соло»','18 000 ₽','Четыре металлические стойки с оформлением.'],
 [12122446,2,'Президиум Green','10 000 ₽','Текстиль и выбор расположения цветов. Без доставки и монтажа.'],
 [8079281,1,'Свадебная фотозона','27 000 ₽','3,1 × 2,1 м. Доставка, монтаж и демонтаж включены.'],
 [8079278,2,'Президиум «Корея»','25 000 ₽','Каркасный фон, скатерть и композиция из живых цветов.'],
 [10927731,1,'Приветственное зеркало','7 500 ₽','Зеркало для фото с надписью в стиле свадьбы.'],
 [8079333,3,'Цветы в вазочках','3 500 ₽','Композиция из живых цветов в 3–5 мини-вазах.'],
 ['27-25',3,'Букет «Трендовый»','8 000 ₽','Состав букета невесты подбираем индивидуально.'],
 ['15-0',4,'План рассадки «Мольберт»','6 500 ₽','Белый мольберт, дизайн и печать на пластике.'],
 ['28-14',2,'Бежевые салфетки','150 ₽','Два оттенка бежевого. Количество уточним при заказе.'],
 ['15-11',4,'Именные карточки','от 100 ₽ за шт.','Индивидуальный дизайн для каждого гостя.'],
 ['7-2',2,'Раннер','900 ₽','Дорожка на стол из жатой ткани. Оттенок на выбор.'],
 [12662434,3,'Новогодний венок','2 990 ₽','Диаметр 70 см.']
]
let filter=0
const groups=['Все','Церемония и фотозоны','Столы и текстиль','Флористика','Полиграфия']
function catalog(){
 $('#filters').innerHTML=groups.map((g,i)=>`<button aria-pressed="${i===filter}">${g}</button>`).join('')
 all('#filters button').forEach((b,i)=>b.onclick=()=>{filter=i;catalog();all('#filters button')[i].focus({preventScroll:true})})
 $('#catalog').innerHTML=items.map(([id,g,n,p,d],i)=>filter&&filter!==g?'':`<button class="item" data-id="${i}" aria-pressed="${selected.has(i)}"><img loading="lazy" alt="" src="${src(id)}"><div><b>${n}</b><span>${d}</span>${p}</div><i aria-hidden="true">${selected.has(i)?'✓':'+'}</i></button>`).join('')
 all('.item').forEach(btn=>btn.onclick=()=>{
  const i=Number(btn.dataset.id)
  if(selected.has(i))selected.delete(i);else selected.add(i)
  btn.setAttribute('aria-pressed',selected.has(i));btn.querySelector('i').textContent=selected.has(i)?'✓':'+'
  summary()
 })
}
$('#pack').onclick=()=>{pkg=!pkg;summary()}
function choices(){
 const list=[]
 if(choice!==null)list.push(['Палитра «'+series[choice][1]+'»',()=>choice=null])
 if(pkg)list.push(['Пакет Medium',()=>pkg=false])
 for(const i of selected)list.push([items[i][2],()=>selected.delete(i)])
 return list
}
function summary(){
 renderSaved()
 $('#pack').textContent=pkg?'Пакет выбран ✓':'Выбрать пакет'
 $('#pack').setAttribute('aria-pressed',pkg)
 const list=choices()
 $('#count').textContent=(list.length+saved.size)?'В заявке — '+(list.length+saved.size):'Обсудить детали'
 $('#chosen').replaceChildren()
 $('.back a').textContent=choice===null?'Выбрать палитру':'Изменить палитру'
 for(const [name,remove] of list){
  const b=document.createElement('button')
  b.type='button';b.textContent=name+' ×';b.setAttribute('aria-label','Убрать '+name)
  b.onclick=()=>{remove();summary();catalog();palettes()}
  $('#chosen').append(b)
 }
}
catalog();summary()
const quotes=[
 ['Лера Савельева · июнь 2022','Всегда шла навстречу, заказала специально для нашей свадьбы золотые вазы на столы гостей, отправляла репетиционную сборку оформления столов и президиума.'],
 ['Таня Гапиенко · июль 2026','За неделю до свадьбы решили, что будут необходимы прозрачные зонты, так как по погоде стоял дождь. Тут тоже очень оперативно все решилось и нам предоставили зонты.'],
 ['Алёна Злобина · июль 2022','Мы с ней несколько раз переделывали президиум и фотозону, она уточняла все до мелочей.'],
 ['Дарья Мартынова · июль 2026','После того, как увидели работы Green Decor, определились с выбором. Проделанная работа превзошла наши ожидания.']
]
let review=1
function quote(d){
 review=loop(review+d,quotes.length)
 $('#quote').innerHTML='<blockquote>«'+quotes[review][1]+'»</blockquote>'+quotes[review][0]
}
quote(0);arrows('.review',quote)
const form=$('form'),send=$('form .btn'),fields=form.elements
const clean=s=>s.trim().replace(/\s*[\r\n]+\s*/g,', ').replace(/\s+/g,' ')
const now=new Date()
fields.day.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
form.onsubmit=async e=>{
 e.preventDefault()
 if(send.disabled||fields.website.value)return
 const name=clean(fields.name.value),phone=fields.phone.value.trim(),day=fields.day.value
 function error(message,input){$('#error').textContent=message;input.focus()}
 if(!/\p{L}.*\p{L}/u.test(name))return error('Введите имя',fields.name)
 if(!/^\+?[\d\s()\-]+$/.test(phone)||! /^[78]\d{10}$/.test(phone.replace(/\D/g,'')))return error('Укажите 11 цифр номера, начиная с +7 или 8',fields.phone)
 if(!fields.day.validity.valid)return error('Проверьте дату события',fields.day)
 if(!fields.guests.validity.valid)return error('Укажите число гостей от 1 до 9999',fields.guests)
 if(!fields.consent.checked)return error('Подтвердите согласие на обработку данных',fields.consent)
 const details=['Макет greendecorperm',...choices().map(x=>x[0]),...Array.from(saved.values(),x=>x.title+' '+x.link),day&&'Дата '+day.split('-').reverse().join('.'),fields.guests.value&&'Гостей '+fields.guests.value,fields.venue.value&&'Площадка '+clean(fields.venue.value)].filter(Boolean).join(', ')
 const body=JSON.stringify({name,phone,site:location.hostname,details,comment:clean(fields.comment.value),website:''})
 $('#error').textContent='';$('#success').textContent=''
 send.disabled=true;const label=send.innerHTML;send.textContent='Отправляем…'
 const pending=setTimeout(()=>{$('#success').textContent='Ждём подтверждения. Повторно отправлять заявку не нужно.'},9000)
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body,signal:AbortSignal.timeout(60000)})
  if(!res.ok||(await res.json()).ok!==true)throw Error()
  form.reset();saved.clear();venueButton();choice=null;pkg=false;selected.clear();palettes();catalog();summary()
  $('#success').textContent='Спасибо, заявка принята!'
  send.hidden=true
 }catch{
  $('#success').textContent=''
  $('#error').innerHTML='Нет подтверждения. Тест мог дойти до разработчика. Данные остались в форме. Для бронирования <a style="text-decoration:underline" href="tel:+79922190014">позвоните в студию</a>.'
 }finally{clearTimeout(pending);send.disabled=false;send.innerHTML=label}
}
form.oninput=()=>{venueButton();if(!send.disabled){send.hidden=false;$('#success').textContent='';$('#error').textContent=''}}
