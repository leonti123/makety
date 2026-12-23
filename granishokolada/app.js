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
modal.onclose=()=>{if(location.hash==='#map')history.replaceState(null,'',location.pathname+location.search)}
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
const tabs=['Все','Новый год','Конфеты','Цветы','Учителям','Зимний архив','Ягоды и десерты','Другие подарки']
let filter=0,limit=12
$('#tabs').innerHTML=tabs.map(t=>'<button>'+t+'</button>').join('')
const normal=t=>t.toLowerCase().replaceAll('ё','е')
function pic(src,alt='',lazy=true){return src?'<img '+(lazy?'loading="lazy" ':'')+'src="img/'+src+'.webp" alt="'+escapeHTML(alt)+'">':'<span class="missing">'+icon('gem')+'Фото по запросу</span>'}
function render(){
 const q=normal($('#search').value.trim()),max=+$('#budget').value,sort=+$('#sort').value
 let list=goods.filter(a=>(!filter||a.cat===filter)&&(!max||(a.price&&a.price<=max))&&(!q||normal(a.name+' '+a.text+' '+tabs[a.cat]).includes(q)))
 if(!filter&&!sort&&!q&&!max) {
  const curated=['476','495','482','487','12165063','12203346','12203650','13306276','470','484','493','486']
  list=[...curated.map(id=>list.find(x=>x.id===id)).filter(Boolean),...list.filter(x=>!curated.includes(x.id))]
 }
 if(sort)list.sort((a,b)=>a.price&&b.price?(a.price-b.price)*sort:!!b.price-!!a.price)
 $$('#tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',filter===i))
 $('#result').textContent=list.length?'Показано '+Math.min(limit,list.length)+' из '+list.length+(filter===5?' · Примеры прошлых лет. Повтор и стоимость уточняются.':''):'Подарков с такими условиями нет. Попробуйте изменить запрос.'
 catalog.innerHTML=list.slice(0,limit).map(a=>'<button class="card" data-id="'+a.id+'"><span class="photo">'+pic(a.pics[0]&&Number(a.pics[0])<500?'small-'+a.pics[0]:a.pics[0],'',limit>12)+(a.cat===5?'<small>Архив</small>':'')+'</span><span class="name">'+escapeHTML(a.name)+'</span><span class="price">'+(a.sizes?'от ':'')+money(a.price)+'</span></button>').join('')
 $('#more').hidden=limit>=list.length
 $('#reset').hidden=!(q||max||filter||sort)
}
function refresh(){limit=12;render()}
$$('#tabs button').forEach((b,i)=>b.onclick=()=>{filter=i;refresh()})
for(const el of $$('.tools input,.tools select'))el.oninput=refresh
$('#reset').onclick=()=>{filter=0;$$('.tools input,.tools select').forEach(el=>el.value='');refresh()}
$('#more').onclick=()=>{const old=limit;limit+=24;render();$$('.card')[old]?.focus({preventScroll:true})}
catalog.onclick=e=>{let b=e.target.closest('.card');if(b)product(goods.find(x=>x.id===b.dataset.id))}
render()
$('#orderTree').onclick=()=>product(goods[0])
$$('[data-special]').forEach(b=>b.onclick=()=>product(special[b.dataset.special]))
function product(a){
 let options=a.sizes?Object.entries(sizes).map(([k,v])=>[k+' шт.',v]):a.options
 const images=a.pics||[],name=escapeHTML(a.name)
 const gallery=a.pics?'<div class="gallery">'+(images.length?'<img width="300" height="360" src="img/'+images[0]+'.webp" id="mainshot" alt="'+name+'">':pic(''))+(images.length>1?'<div class="thumbs">'+images.map((src,i)=>'<button aria-label="Фото '+(i+1)+'" aria-pressed="'+(i===0)+'">'+pic(src,'',false)+'</button>').join('')+'</div>':'')+'</div>':''
 const title=a.cat===5?'Пример прошлых лет. Уточните возможность повтора и стоимость.':a.cat===1?'Лимитированная коллекция. Наличие уточняется.':a.pics?'Стоимость по витрине ВК. Оформление и наличие согласуем.':''
 show(gallery+'<div class="desc"><h2 id="modalName">'+name+'</h2><p>'+escapeHTML(a.text)+'</p><p><small>'+title+'</small></p>'+(options?'<label>'+(a.sizes?'Конфет в коробке':'Условия участия')+'<select id="opt">'+options.map(([t,v])=>'<option>'+t+' · '+money(v)+'</option>').join('')+'</select></label>':'')+'<strong id="cost"></strong><button class="solid" id="add">'+(a.id==='corp'?'Указать тираж':a.id==='course'?'Запросить программу':'Добавить в заказ')+'</button><button class="back" id="return">Вернуться</button></div>',a.pics?'product':'special')
 let photo=0,price=a.price||0,detail=''
 function update(){
  if(options)[detail,price]=options[$('#opt').selectedIndex]
  else if(images.length>1)detail='вариант '+(photo+1)
  $('#cost').textContent=a.range||money(price)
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
  if(existing)existing.qty=Math.min(999,existing.qty+1)
  else basket.push({id:a.id,label,src,price,qty:1,range:a.range})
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
 if(!basket.length){
  $('#count').textContent=0;$('#dock').hidden=true
  show('<h2 id="modalName">Мой заказ</h2><p>Пока ничего не выбрано.</p><button class="solid continue">Выбрать подарок</button>')
 }else{
 const shipping=basket.some(a=>!['mk','course'].includes(a.id))
 show('<h2 id="modalName">Мой заказ</h2>'+basket.map((x,i)=>'<div class="lineitem">'+(x.src?pic(x.src,'',false):'')+'<div><b>'+escapeHTML(x.label)+'</b><small>'+(x.range||money(x.price))+(x.id==='corp'?' · тираж в штуках':'')+'</small><div class="step"><button aria-label="Уменьшить количество">−</button><input aria-label="Количество" type="number" min="1" max="999" value="'+x.qty+'"><button aria-label="Увеличить количество">+</button><button class="remove">Убрать</button></div></div></div>').join('')+
 '<strong class="total" id="total"></strong><br><button class="back continue">Добавить ещё подарок</button><p>Демо-заявку получит разработчик Леонтий. Для проверки используйте вымышленные данные. Заказ в мастерской не оформляется.</p>'+
 '<form class="form" novalidate><label>Ваше имя<input name="name" autocomplete="off" maxlength="60" required></label><label>Телефон<input type="tel" placeholder="+7 900 000-00-00" name="phone" maxlength="23" required></label><label>Желаемая дата<input name="date" type="date"></label>'+
 (shipping?'<label>Как получить<select name="delivery"><option>Самовывоз в Нижнем Новгороде</option><option>Курьер по городу</option><option>Личная доставка</option><option>Пункт выдачи Ozon</option><option>Почта России</option></select></label><label id="town" hidden>Город получения<input name="town" maxlength="80"></label><small>Доставка рассчитывается отдельно.</small>':'')+
 '<label>Пожелания<textarea name="comment" rows="3" maxlength="400" placeholder="Начинки, надпись или бюджет"></textarea></label><input type="hidden" name="website" value=""><label class="check"><input type="checkbox" name="consent" required>Согласен на передачу данных разработчику для проверки формы</label><p class="err" role="alert"></p><button class="solid" type="submit">Отправить демо-заявку</button></form>')
 total()
 const f=$('.form'),el=f.elements
 for(let k of Object.keys(draft))if(el[k])el[k].value=draft[k]
 const town=()=>{if(shipping)$('#town').hidden=el.delivery.selectedIndex<3}
 town()
 f.oninput=e=>{const x=e.target;if(x.type!=='checkbox')draft[x.name]=x.value;town()}
 $$('.step').forEach((row,i)=>{
  const [less,input,more,remove]=row.children
  const set=n=>{basket[i].qty=Math.min(999,Math.max(1,Math.floor(+n)||1));input.value=basket[i].qty;total()}
  input.onchange=()=>set(input.value)
  less.onclick=()=>set(basket[i].qty-1);more.onclick=()=>set(basket[i].qty+1)
  remove.onclick=()=>{basket.splice(i,1);cart()}
 })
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
  const lines=basket.map(x=>x.label+' × '+x.qty+' ('+(x.range||money(x.price*x.qty))+(Number(x.id)>10000?', ВК '+x.id:'')+(x.src&&x.src!==x.id?', фото '+x.src:'')+')')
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
 $('.continue').onclick=()=>{modal.close();$('#collection').scrollIntoView()}
}
