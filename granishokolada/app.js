  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const escapeHTML=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=v=>v?v.toLocaleString('ru-RU').replace(/^(\d)(\d{3})$/,'$1 $2')+' ₽':'По запросу'
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const sizes={4:750,5:900,6:1080,8:1400,9:1590,10:1750,12:2090,15:2600,16:2810,24:4150,25:4300,40:6750,48:8180}
const flavours=[
 ['Синий шар','Чёрная смородина и выдержанный бурбон'],
 ['Белый шар','Вишня и нежная фисташка'],
 ['Голубая сосулька','Облепиха, карамельный шоколад, жареный кедр и хвойный джин'],
 ['Мраморный шестигранник','Облепиха, карамельный шоколад, жареный кедр и хвойный джин']]
const points=[[10.5,58,2],[19.4,27,0],[28,50,3],[36.7,74,1],[42.5,20.5,1],[49,51,2],[59.7,71,2],[70.4,45,0],[78,82,3],[83.5,28,3],[91.3,65,2]]
const modal=$('#modal'), box=$('#body'),catalog=$('#items'),basket=[],draft={}
const mapURL='https://leonti123.github.io/makety/granishokolada/#map'
const special={
 corp:{id:'corp',name:'Корпоративные подарки',text:'Укажите тираж, дату и пожелания по начинке или упаковке. Если нужен логотип, напишите об этом в комментарии.'},
 mk:{id:'mk',name:'Мастер-класс «ЭтоНеМандарины»',text:'Видеоурок с обратной связью. Включает рецептуры, технологические карты, сборку, упаковку и хранение.',options:[['Подписчик ВК',1800],['Без подписки',3000]]},
 course:{id:'course',name:'Шоколатье на миллион',text:'Индивидуальный очный курс с сертификатом. Стоимость зависит от программы.',range:'15 000–20 000 ₽'}}
function drawBoard(root){
 const board=root.querySelector('.tree'),reply=root.querySelector('.taste')
 board.innerHTML='<div class="case"><div class="board">'+points.map(([x,y,type],i)=>'<button class="sweet '+(type===2?'long':'')+'" aria-pressed="false" aria-label="'+flavours[type][0]+', конфета '+(i+1)+'" style="left:'+x+'%;top:'+y+'%"></button>').join('')+'</div></div>'
 reply.innerHTML=icon('hand')+' Нажмите на конфету, чтобы узнать вкус'
 const candies=board.querySelectorAll('.sweet')
 candies.forEach((b,i)=>b.onclick=()=>{
  candies.forEach((c,j)=>c.setAttribute('aria-pressed',i===j))
  board.querySelector('.lift')?.remove()
  let float=document.createElement('span')
  float.className='lift shape'+points[i][2]
  float.setAttribute('aria-hidden','true')
  float.style.setProperty('--pos',points[i][0]+'% '+points[i][1]+'%')
  const [x,y,t]=points[i]
  if(t===2||t===3){
   const outline=t===2?[[-1,-16],[1,-16],[2,-13],[2.5,-10],[4.5,-8],[6,-4],[6,-1],[5,3],[2.5,8],[1,13],[.4,17],[-.4,17],[-1,13],[-2.5,8],[-5,3],[-6,-1],[-6,-4],[-4.5,-8],[-2.5,-10],[-2,-13]]:[[-2.9,-8],[3.3,-8],[6,0],[3,8],[-3,8],[-6,0]]
   float.style.clipPath='polygon('+outline.map(([a,b])=>(x+a)+'% '+(y+b)+'%').join(',')+')'
  }
  board.querySelector('.board').append(float)
  let [title,text]=flavours[points[i][2]]
  reply.innerHTML='<div><b>'+title+'</b><span>'+text+'</span></div>'
 })
}
$('#box').className='tree'
drawBoard($('.magic'))
function menu(open){$('#menu').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open)}
$('#burger').onclick=()=>menu(!$('#menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function show(html,cls=''){
 modal.className=cls;box.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;$('.close').focus({preventScroll:true})
}
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(!$(".close").disabled&&e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
modal.onclose=()=>{if(!modal.open&&location.hash==='#map')history.replaceState(null,'',location.pathname+location.search)}
function giftMap(){
 show('<div class="brand">'+icon('gem')+'Грани Шоколада</div><h2 id="modalName">Карта вкусов</h2><p>Какая игрушка вам приглянулась?</p><div class="tree"></div><div class="taste" aria-live="polite"></div><button class="gold" id="toSite">На сайт мастерской</button>','giftView')
 drawBoard(box)
 $('#toSite').onclick=()=>modal.close()
}
if(location.hash==='#map')giftMap()
window.addEventListener('hashchange',()=>{if(location.hash==='#map')giftMap();else if(modal.classList.contains('giftView'))modal.close()})
$('.share').onclick=()=>{
 show('<h2 id="modalName">Карта вкусов</h2><p>Вложите QR-код в коробку или отправьте ссылку вместе с поздравлением. Получатель увидит конфеты и их начинки без цен.</p><img src="img/qr.png" alt="QR-код карты вкусов"><a href="img/qr.png" download="grani-shokolada-qr.png">Скачать QR-код</a><button class="solid" id="copy">Скопировать ссылку</button><input id="link" aria-label="Ссылка на карту" readonly hidden value="'+mapURL+'"><button id="preview" class="back">Открыть карту</button>','gift')
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(mapURL);$('#copy').textContent='Ссылка скопирована'}catch{$('#link').hidden=false;$('#link').select()}}
 $('#preview').onclick=()=>{location.hash='map'}
}
const tabs=['Все подарки','Новый год','Конфеты','Цветы','Учителям','Зимний архив','Ягоды и десерты','Другие подарки']
const saved=new Set(),key='granishokolada.favorite'
try{for(const id of JSON.parse(localStorage.getItem(key)||'[]'))if(goods.some(a=>a.id===id))saved.add(id)}catch{}
let onlySaved=false,limit=12
$('#category').innerHTML=tabs.map((t,i)=>'<option value="'+(i||'')+'">'+t+'</option>').join('')
const normal=t=>t.toLowerCase().replaceAll('ё','е')
function pic(src,alt='',lazy=true){return src?'<img '+(lazy?'loading="lazy" ':'')+'src="img/'+src+'.webp" alt="'+escapeHTML(alt)+'">':'<span class="missing">'+icon('gem')+'Фото по запросу</span>'}
const byId=id=>goods.find(x=>x.id===id)
const minimum=a=>a.price*(a.minimum||1)
const curated=['495','8520606','482','12552749','13306276','12542494','476','8890331','12544493','487','12211442','10754796']
const selection=[...curated.map(byId),...goods.filter(x=>!curated.includes(x.id))]
const pick=a=>a.tastes?builder(a):product(a)
$('.mixes').innerHTML=goods.filter(a=>a.tastes).map((a,i)=>'<button data-mix="'+a.id+'">'+pic(a.pics[[8,0,0][i]])+'<span><b>'+a.name+'</b><small>'+['10 начинок','7 начинок','2 начинки'][i]+' · от '+money(a.price)+'</small></span><i>↗</i></button>').join('')
$$('[data-mix]').forEach(b=>b.onclick=()=>pick(byId(b.dataset.mix)))
function render(){
 const q=normal($('#search').value.trim()),max=+$('#budget').value,sort=+$('#sort').value,filter=+$('#category').value,who=$('#recipient').value
 let list=selection.filter(a=>(!onlySaved||saved.has(a.id))&&(!filter||a.cat===filter)&&(!who||a.for?.includes(who))&&(!(max>0)||(minimum(a)&&minimum(a)<=max))&&(!q||normal([a.name,a.text,tabs[a.cat],...(a.tastes||[])].join(' ')).includes(q)))
 if(sort)list.sort((a,b)=>a.price&&b.price?(minimum(a)-minimum(b))*sort:!!b.price-!!a.price)
 $('#saved span').textContent=saved.size
 $('#saved').setAttribute('aria-pressed',onlySaved)
 $('#result').textContent=Math.min(limit,list.length)+' из '+list.length
 const info=$('#info')
 info.textContent=!list.length?(onlySaved&&!saved.size?'Нажмите на сердечко у подарка, чтобы сохранить его здесь.':'Ничего не нашлось. Измените запрос или сбросьте фильтры.'):filter===5?'Примеры прошлых лет. Повтор и стоимость уточняются.':max>0?'Показаны варианты с известной ценой в пределах бюджета.':''
 info.hidden=!info.textContent
 catalog.innerHTML=list.slice(0,limit).map(a=>'<div class="tile"><button class="card" data-id="'+a.id+'"><span class="photo">'+pic(a.pics[0]&&Number(a.pics[0])<500?'small-'+a.pics[0]:a.pics[0],'',limit>12)+(a.cat===5?'<small>Архив</small>':'')+'</span><span class="name">'+escapeHTML(a.name)+'</span><span class="price">'+(a.sizes?'от ':'')+money(minimum(a))+(a.minimum?' за 5 шт.':'')+'</span></button><button class="like" aria-label="В избранное · '+escapeHTML(a.name)+'" aria-pressed="'+saved.has(a.id)+'" data-save="'+a.id+'">'+icon('heart')+'</button></div>').join('')
 $('#more').hidden=limit>=list.length
 $('#reset').hidden=!(q||max||filter||sort||who||onlySaved)
}
function refresh(){limit=12;render()}
for(const el of $$('.tools input,.tools select,#sort'))el.oninput=refresh
function reset(keep){onlySaved=keep;$$('.tools input,.tools select,#sort').forEach(el=>el.value='');refresh()}
$('#saved').onclick=()=>reset(!onlySaved)
$('#reset').onclick=()=>reset(false)
$('#more').onclick=()=>{const old=limit;limit+=24;render();$$('.card')[old]?.focus({preventScroll:true})}
catalog.onclick=e=>{
 const heart=e.target.closest('.like')
 if(heart){
  const id=heart.dataset.save
  if(saved.has(id))saved.delete(id);else saved.add(id)
  try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{}
  heart.setAttribute('aria-pressed',saved.has(id));$('#saved span').textContent=saved.size
  if(onlySaved)render()
 }else{
  const b=e.target.closest('.card')
  if(b)pick(byId(b.dataset.id))
 }
}
let review=0
function quote(move){
 const rows=$$('blockquote')
 review=(review+move+rows.length)%rows.length
 rows.forEach((r,i)=>r.hidden=review!==i)
 $('#index').textContent=(review+1)+' / '+rows.length
}
$('#prev').onclick=()=>quote(-1)
$('#next').onclick=()=>quote(1)
quote(0)
render()
function builder(a,editing){
 const amounts=editing?[...editing.amounts]:a.tastes.map(()=>0)
 let size=editing?.size||4
 show('<div class="buildHead"><h2 id="modalName">'+a.name+'</h2><label>Размер коробки<select id="opt">'+Object.entries(sizes).map(([k,v])=>'<option value="'+k+'">'+k+' шт. · '+money(v)+'</option>').join('')+'</select></label></div>'+
 '<p>Укажите, сколько конфет каждого вкуса положить. Наличие начинок подтвердит Марина.</p>'+
 '<div class="choices">'+a.tastes.map((t,i)=>'<div class="choice">'+pic(a.pics[i],t,false)+'<b>'+t+'</b><div class="adjust"><button aria-label="Убрать · '+t+'">−</button><span>0</span><button aria-label="Добавить · '+t+'">+</button></div></div>').join('')+'</div>'+
 '<div class="buildFoot"><div class="progress"></div><div class="figures" aria-live="polite"><b id="fill"></b><span id="remain"></span></div><div class="actions"><button id="return">'+(editing?'Отмена':'Вернуться')+'</button><button class="solid" id="add">'+(editing?'Сохранить':'В заказ')+' · <span id="cost"></span></button></div></div>','builder')
 const opt=$('#opt'),rows=$$('.choice')
 opt.value=size
 function refreshBox(){
  const n=amounts.reduce((x,y)=>x+y,0)
  $('#fill').textContent=n+' из '+size
  $('#remain').textContent=n===size?'Коробка собрана':n?'На выбор Марины ещё '+(size-n)+' шт.':'Все вкусы выберет Марина'
  $('#cost').textContent=money(sizes[size])
  $('.progress').style.setProperty('--done',100*n/size+'%')
  for(const item of opt.options)item.disabled=+item.value<n
  rows.forEach((row,i)=>{
   const [minus,label,plus]=row.querySelector('.adjust').children
   label.textContent=amounts[i];minus.disabled=!amounts[i];plus.disabled=n>=size
   row.classList.toggle('chosen',amounts[i]>0)
  })
 }
 rows.forEach((row,i)=>{
  const [minus,,plus]=row.querySelector('.adjust').children
  minus.onclick=()=>{amounts[i]--;refreshBox()}
  plus.onclick=()=>{amounts[i]++;refreshBox()}
 })
 opt.onchange=()=>{size=+opt.value;refreshBox()}
 refreshBox()
 $('#return').onclick=()=>editing?cart():modal.close()
 $('#add').onclick=()=>{
  const parts=a.tastes.flatMap((t,i)=>amounts[i]?[t+' × '+amounts[i]]:[])
  const left=size-amounts.reduce((x,y)=>x+y,0)
  if(left)parts.push('На выбор Марины × '+left)
  const detail=parts.join(', '),label=a.name+' · '+size+' шт.'
  const line={id:a.id,label,detail,size,amounts,src:a.pics[Math.max(0,amounts.findIndex(n=>n>0))],price:sizes[size],qty:editing?.qty||1}
  const same=basket.find(it=>it!==editing&&it.label===label&&it.detail===detail)
  if(editing)basket.splice(basket.indexOf(editing),1,line)
  else if(same&&same.qty<999)same.qty++
  else basket.push(line)
  cart()
 }
}
$('#orderTree').onclick=()=>product(goods[0])
$$('[data-special]').forEach(b=>b.onclick=()=>product(special[b.dataset.special]))
function product(a){
 let options=a.sizes?Object.entries(a.prices||sizes).map(([k,v])=>[k+' шт.',v]):a.options
 const images=a.pics||[],name=escapeHTML(a.name)
 const gallery=a.pics?'<div class="gallery">'+(images.length?'<img width="300" height="360" src="img/'+images[0]+'.webp" id="mainshot" alt="'+name+'">':pic(''))+(images.length>1?'<div class="thumbs">'+images.map((src,i)=>'<button aria-label="Фото '+(i+1)+'" aria-pressed="'+(i===0)+'">'+pic(src,'',false)+'</button>').join('')+'</div>':'')+'</div>':''
 const title=a.cat===5?'Пример прошлых лет. Уточните возможность повтора и стоимость.':a.cat===1?'Лимитированная коллекция. Наличие уточняется.':a.pics?'Стоимость по витрине ВК. Оформление и наличие согласуем.':''
 show(gallery+'<div class="desc"><h2 id="modalName">'+name+'</h2><p>'+escapeHTML(a.text)+'</p><p><small>'+title+'</small></p>'+(options?'<label>'+(a.sizes?'Конфет в коробке':'Условия участия')+'<select id="opt">'+options.map(([t,v])=>'<option>'+t+' · '+money(v)+'</option>').join('')+'</select></label>':'')+'<strong id="cost"></strong><button class="solid" id="add">'+(a.id==='corp'?'Указать тираж':a.id==='course'?'Запросить программу':'Добавить в заказ')+'</button><button class="back" id="return">Вернуться</button></div>',a.pics?'product':'special')
 let photo=0,price=a.price||0,detail=''
 function update(){
  if(options)[detail,price]=options[$('#opt').selectedIndex]
  else if(images.length>1&&a.id!=='8598774')detail='вариант '+(photo+1)
  $('#cost').textContent=a.range||(a.minimum?money(price*a.minimum)+' за 5 шт.':money(price))
 }
 if(options)$('#opt').onchange=update
 $$('.thumbs button').forEach((b,i)=>b.onclick=()=>{
  photo=i;$('#mainshot').src='img/'+images[i]+'.webp'
  $$('.thumbs button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
  update()
 })
 update()
 $('#return').onclick=()=>modal.close()
 $('#add').onclick=()=>{
  let src=images[photo],label=a.name+(a.cat===5?' (архив)':'')+(detail?' · '+detail:'')
  const existing=basket.find(it=>it.id===a.id&&it.label===label&&it.src===src)
  if(existing){if(!['mk','course'].includes(a.id))existing.qty=Math.min(999,existing.qty+(a.minimum||1))}
  else basket.push({id:a.id,label,src,price,qty:a.minimum||1,min:a.minimum,range:a.range})
  cart()
 }
}
const clean=s=>s.trim().replace(/[\r\n\u2028\u2029]+/g,', ').replace(/\s+/g,' ')
const sum=()=>basket.reduce((s,x)=>s+x.price*x.qty,0)
const count=()=>basket.reduce((s,x)=>s+x.qty,0)
function total(){
 $('#count').textContent=count()
 $('#dock').hidden=!count()
 $('#dock b').textContent=count()
 if(!$('#total'))return
 let unknown=basket.some(x=>!x.price)
 $('#total').textContent=sum()?(unknown?'По известным ценам ':'Предварительно ')+money(sum())+(unknown?' + расчёт по запросу':''):'Стоимость уточняется'
}
$$('.basket').forEach(b=>b.onclick=cart)
function cart(){
 total()
 if(!basket.length){
  show('<h2 id="modalName">Мой заказ</h2><p>Пока ничего не выбрано.</p><button class="solid continue">Выбрать подарок</button>')
 }else{
 show('<h2 id="modalName">Мой заказ</h2>'+basket.map((x,i)=>'<div class="lineitem">'+(x.src?pic(x.src,'',false):'')+'<div><b>'+escapeHTML(x.label)+'</b>'+
 (x.detail?'<div class="details">'+escapeHTML(x.detail)+'</div><button class="edit">Изменить состав</button>':'')+
 '<small>'+(x.range||money(x.price))+(x.id==='corp'?' · тираж в штуках':x.min?' за штуку · минимум '+x.min+' шт.':'')+'</small><div class="step"><button aria-label="Уменьшить количество">−</button><input aria-label="Количество" type="number" min="'+(x.min||1)+'" max="999" value="'+x.qty+'"><button aria-label="Увеличить количество">+</button><button class="remove">Убрать</button></div></div></div>').join('')+
 '<div class="bill"><strong class="total" id="total" aria-live="polite"></strong><button class="solid" id="checkout">Перейти к оформлению</button><button class="continue">Продолжить выбор</button></div>','summary')
 total()
 $$('.lineitem').forEach((row,i)=>{
  const [less,input,more,remove]=row.querySelector('.step').children
  const x=basket[i],min=x.min||1
  const set=n=>{x.qty=Math.min(999,Math.max(min,Math.floor(+n)||min));input.value=x.qty;less.disabled=x.qty<=min;more.disabled=x.qty>=999;total()}
  set(x.qty)
  if(x.id==='course'||x.id==='mk')less.hidden=more.hidden=input.hidden=true
  if(x.detail)row.querySelector('.edit').onclick=()=>builder(byId(x.id),x)
  input.onchange=()=>set(input.value)
  less.onclick=()=>set(x.qty-1);more.onclick=()=>set(x.qty+1)
  remove.onclick=()=>{basket.splice(i,1);cart()}
 })
 $('#checkout').onclick=checkout
 }
 $('.continue').onclick=()=>{modal.close();if(!basket.length)$('#collection').scrollIntoView()}
}
function checkout(){
 const shipping=basket.some(a=>!['mk','course'].includes(a.id))
 show('<button class="edit" id="revise">← Мой заказ</button><h2 id="modalName">Оформление</h2><strong id="total"></strong><p>Демо-заявку получит разработчик Леонтий. Введите вымышленные данные. Заказ в мастерской не оформляется.</p>'+
 '<form class="form" novalidate autocomplete="off"><label>Имя<input name="name" maxlength="60" required></label><label>Телефон<input type="tel" placeholder="+7 900 000-00-00" name="phone" maxlength="23" required></label>'+
 (shipping?'<label class="wide">Как получить<select name="delivery"><option>Самовывоз в Нижнем Новгороде</option><option>Курьер по городу</option><option>Личная доставка</option><option>Пункт выдачи Ozon</option><option>Почта России</option></select></label><label class="wide" id="town" hidden>Город получения<input name="town" maxlength="80"></label><small class="wide">Доставка рассчитывается отдельно.</small>':'')+
 '<label class="wide">Желаемая дата<input name="date" type="date"></label><label class="wide">Пожелания<textarea name="comment" rows="2" maxlength="400" placeholder="Например, надпись или упаковка"></textarea></label><input type="hidden" name="website" value=""><label class="check wide"><input type="checkbox" name="consent" required>Согласен на передачу данных разработчику для проверки формы</label><p class="err wide" role="alert"></p><button class="solid wide" type="submit">Отправить демо-заявку</button></form>','checkout')
 total()
 $('#revise').onclick=cart
 const f=$('.form'),el=f.elements
 for(let k of Object.keys(draft))if(el[k])el[k].value=draft[k]
 const town=()=>{if(shipping)$('#town').hidden=el.delivery.selectedIndex<3}
 town()
 f.oninput=e=>{const x=e.target;if(x.type!=='checkbox')draft[x.name]=x.value;town()}
 f.onsubmit=async e=>{
  e.preventDefault()
  const err=$('.err'),button=f.querySelector('button')
  if(button.disabled)return
  const bad=(input,msg)=>{err.textContent=msg;input.focus()}
  if(!/[а-яёa-z]/i.test(el.name.value)||clean(el.name.value).length<2)return bad(el.name,'Укажите имя')
  if(!/^[+\d() -]+$/.test(el.phone.value)||!/[78]/.test(el.phone.value)||!/^[78]\d{10}$/.test(el.phone.value.replace(/\D/g,'')))return bad(el.phone,'Проверьте телефон. Нужны 11 цифр с 7 или 8.')
  if(el.date.validity.badInput)return bad(el.date,'Проверьте дату')
  if(el.date.value&&el.date.value<new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date()))return bad(el.date,'Выберите сегодняшнюю или будущую дату')
  const other=shipping&&!$('#town').hidden
  if(other&&!clean(el.town.value))return bad(el.town,'Укажите город')
  if(!el.consent.checked)return bad(el.consent,'Подтвердите согласие на передачу данных')
  const lines=basket.map(x=>x.label+' × '+x.qty+(x.detail?' ['+x.detail+']':'')+' ('+(x.range||money(x.price*x.qty))+(Number(x.id)>10000?', ВК '+x.id:'')+(x.src&&x.src!==x.id&&!x.src.startsWith('g')?', фото '+x.src:'')+')')
  const details=['Макет granishokolada',...lines,$('#total').textContent,el.date.value&&'Дата '+el.date.value,shipping&&el.delivery.value,other&&el.town.value].filter(Boolean).map(clean).join(' | ')
  if(details.length>2950)return bad(el.comment,'Слишком много разных позиций. Разделите список на две заявки.')
  const payload={site:location.hostname,name:clean(el.name.value),phone:clean(el.phone.value),details,comment:clean(el.comment.value),website:el.website.value}
  err.textContent='';button.textContent='Отправляем…'
  const controls=$$('dialog button,dialog input,dialog select,dialog textarea')
  controls.forEach(x=>x.disabled=true);modal.oncancel=e=>e.preventDefault()
  let ok=false
  try{
   const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(28000)})
   ok=res.ok&&(await res.json()).ok===true
  }catch{}
  modal.oncancel=null;controls.forEach(x=>x.disabled=false);button.textContent='Отправить демо-заявку'
  if(ok){
   basket.length=0;Object.keys(draft).forEach(k=>delete draft[k]);total()
   show('<h2 id="modalName">Спасибо, заявка принята!</h2><p>Это тест для разработчика. Заказ у Марины не оформлен.</p><button class="solid" id="done">Закрыть</button>')
   $('#done').onclick=()=>modal.close()
  }else{
   err.innerHTML='Не удалось подтвердить отправку. Данные сохранены в форме. Для заказа можно <a class="line" href="https://vk.ru/im/convo/-206861514" target="_blank" rel="noopener">написать в мастерскую ВК ↗</a>'
   err.scrollIntoView({block:'nearest'})
  }
 }
 }
