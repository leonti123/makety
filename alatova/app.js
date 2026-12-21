  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=s=>document.querySelector(s)
const svg=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`
const photo=(key,alt,icon='plus')=>`<span class="photo"><img src="img/${key}.webp" alt="${alt}">${svg(icon)}</span>`
const rub=v=>v.toLocaleString('ru-RU')+' ₽'
const kg=v=>v.toLocaleString('ru-RU')+' кг'
const safe=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const clean=s=>s.trim().replace(/\s+/g,' ')
const dialog=$('#modal'), box=$('#body')
const burger=$('#burger'), nav=$('#nav')
function menuOpen(show){
  burger.setAttribute('aria-expanded',show)
  nav.classList.toggle('open',show)
}
burger.onclick=()=>menuOpen(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuOpen(false)})
const prompts=['Собрать торт','Собрать коробку','Собрать коробку','Выбрать бенто','Выбрать начинку','Выбрать начинку','Выбрать вкус','Выбрать набор','Выбрать вкус','Выбрать набор']
function render(cat=0){
  $('#tabs').innerHTML=['Все','Торты','Моти и макарон','Другие'].map((t,i)=>`<button data-cat="${i}" aria-pressed="${i===cat}">${t}</button>`).join('')
  const products=$('#products')
  products.dataset.filter=cat
  products.innerHTML=menu.map((p,i)=>{
    if(cat&&cat!==p.group)return ''
    const img=i===0?'heart':p.pics[0][0]
    const featured=i<3
    return `<button class="product ${featured?'signature':''}" data-open="${i}" data-pic="${i===0?1:0}">
      <span class="cover"><img src="img/${img}.webp" alt="">${featured?`<span class="ribbon">${p.hint.split(' · ')[0]}</span>`:''}</span>
      <span class="info"><strong>${p.name}</strong><small>${featured?['Оформление на выбор · от 1,5 кг','4, 6, 9 или 12 штук','От 5 штук · 200 ₽ за штуку'][i]:p.hint}</small>
      <b>${p.price}</b><span class="go">${prompts[i]}${svg('arrow')}</span></span></button>`
  }).join('')
}
render()
const cuts=[
 ['slice','Молочный ломтик',[5]],['summer','Ягодный мусс',[2,3]],['ice','Шоколадное мороженое',[13]],
 ['stripe','Ягодная прослойка',[2,7]],['carrot','Морковный',[12]],['dark','Тёмные коржи',[4,16]]
]
const styles=[
 ['Все 21',fillings.map((_,k)=>k)],['Шоколадные',[0,4,5,6,7,9,13,15,16,18]],['С ягодами и фруктами',[2,3,7,10,14,19]],
 ['Орехи и кокос',[4,9,12,16,19,20]],['Нежные и сливочные',[1,2,5,8,10,11,13,17,19,20]]
]
const rateText=k=>(k<9?'от 1,5 кг':'от 2 кг')+' · '+rub(k<13?2000:2200)+'/кг'
$('#taste').innerHTML=`<div class="cuts">${cuts.map(([img,n],i)=>`<button data-cut="${i}" aria-label="Увеличить разрез · ${n}"><img src="img/${img}.webp" alt="${n}"><span>${svg('plus')}</span></button>`).join('')}</div>
  <div class="filters tabs">${styles.map(([t],i)=>`<button data-style="${i}" aria-pressed="${i===0}">${t}</button>`).join('')}</div>
  <div id="variants">${fillings.map(([name,desc],k)=>`<article><button data-open="0" data-f="${k}"><span><strong>${name}</strong><small>${rateText(k)}</small></span>${svg('arrow')}</button><p>${desc}</p></article>`).join('')}</div>`
document.querySelectorAll('[data-style]').forEach((el,j)=>el.onclick=()=>{
  document.querySelectorAll('[data-style]').forEach((b,k)=>b.setAttribute('aria-pressed',j===k))
  document.querySelectorAll('#variants article').forEach((v,k)=>v.hidden=!styles[j][1].includes(k))
})
function openCut(j){
  const [img,title,similar]=cuts[j]
  const matched=similar.length===1
  const actions=similar.map(k=>`<button class="pair" data-open="0" data-f="${k}"><span>${matched?'Выбрать начинку':fillings[k][0]}<small>${rateText(k)}</small></span>${svg('arrow')}</button>`).join('')
  show(`<div class="cutDetail"><img src="img/${img}.webp" alt="${title}">
  <div><h2 id="dialogTitle">${title}</h2><p>${matched?fillings[similar[0]][1]:'Пример из моего альбома. Если вам нравится такой разрез, посмотрите похожие начинки.'}</p>
  ${actions}<div class="browse"><button data-prev aria-label="Предыдущий разрез">${svg('arrow')}</button><span>${j+1} из ${cuts.length}</span><button data-next aria-label="Следующий разрез">${svg('arrow')}</button></div></div></div>`,'cut')
  $('[data-prev]').onclick=()=>openCut((j+cuts.length-1)%cuts.length)
  $('[data-next]').onclick=()=>openCut((j+1)%cuts.length)
}
document.querySelectorAll('[data-cut]').forEach((el,j)=>el.onclick=()=>openCut(j))
$('#works').innerHTML=works.map(([key,title],i)=>`<button data-pic="${i}" data-open="0" class="work">${photo(key,title,'arrow')}${title}</button>`).join('')
function gallery(expanded){
  document.querySelectorAll('.work').forEach((el,i)=>el.hidden=!expanded&&i>=(innerWidth<=1020?4:5))
  $('#more').textContent=expanded?'Свернуть':'Ещё работы'
  $('#more').setAttribute('aria-expanded',expanded)
}
gallery(false)
$('#more').onclick=()=>{const collapse=$('#more').getAttribute('aria-expanded')==='true';gallery(!collapse);if(collapse)$('#gallery').scrollIntoView()}
const cart=[]
let draft={date:'',receive:'Самовывоз',name:'',phone:'',comment:'',consent:false},busy=false,screen='',returnToCart=false
const total=()=>cart.reduce((sum,c)=>sum+(c.price||0),0)
const money=()=>total()?rub(total())+(cart.some(c=>!c.price)?' + уточнение':''):'По запросу'
function refresh(){
  $('#num').textContent=cart.length
  $('#float').hidden=!cart.length
  $('#float').textContent='Мой заказ · '+money()
}
function show(html,view){
  screen=view
  box.innerHTML=html
  if(!dialog.open)dialog.showModal()
  box.scrollTop=0
  $('.close').focus({preventScroll:true})
}
function close(){
  if(busy)return
  if(screen==='item'&&returnToCart)checkout()
  else dialog.close()
}
$('.close').onclick=close
dialog.oncancel=e=>{e.preventDefault();close()}
dialog.onclick=e=>{if(e.target===dialog)close()}
document.addEventListener('click',e=>{
  if(!burger.contains(e.target))menuOpen(false)
  const el=e.target.closest('button')
  if(!el)return
  const {cat,open,pic,f}=el.dataset
  if(cat!=null){render(+cat);$('[data-cat="'+cat+'"]').focus({preventScroll:true})}
  if(open!=null)product(+open,+pic||0,+f||0)
})
const opts=(values,sel)=>values.map((name,i)=>`<option value="${i}" ${sel===i?'selected':''}>${name}</option>`).join('')
const input=(id,label,type,min,max,value,step=1)=>`<div><label for="${id}">${label}</label><input id="${id}" type="${type}" min="${min}" max="${max}" step="${step}" value="${value}" required></div>`
// Координаты центров разрезов в фотографиях Екатерины
const bitePhotos=[
  {0:['fruit',22,82,3.3],1:['mochicuts',76,81,3.3],2:['dubai',55,55,1.8],3:['lotus',48,58,1.9],
   4:['milk',47,56,1.5],5:['fruit',74,33,3.5],6:['blackcurrant',50,55,1.9],7:['nuts',50,52,1.5],11:['cherry',50,62,1.7],8:['apricot',52,59,1.9],
   10:['straw',53,60,1.65],12:['fruit',74,81,3.2],13:['fruit',24,33,3.3],14:['raspberrycut',50,55,1.9],
   15:['mochicuts',76,30,3.2],16:['crisp',50,51,1.65],17:['citrus',50,53,1.5],18:['double',50,50,1.45]},
  {3:['macuts',54,30,3.7],6:['macuts',66,62,3.7],8:['macuts',31,42,3.6]}
]
const shades=[
 ['b67540','9e5633','a4793c','c59467','f0c4ae','ed9455','b85a95','afbe80','dbe488','99bd85','ec8c96','c54c66','ffd273','dd7461','ffdaa8','dfb681','accbe7','ffe88f','f5ebd7'],
 ['80432b','ffc765','ba8760','ad623e','d89747','ffe4b2','afcb60','ec6973','b169aa','f6e5cb','90c999','f8db6b','b493ca']
]
function buildBox(i,edit){
  const old=cart[edit],p=menu[i],isMochi=i===1,names=p.flavors,colors=shades[i-1]
  let size=old?.size??(isMochi?1:0),extra=old?.extra??isMochi
  let pieces=old?[...old.mix]:[]
  const max=()=>p.counts[size]
  const price=()=>isMochi&&!extra?p.costs[size]:max()*200
  const flavorCount=k=>pieces.filter(v=>v===k).length
  const color=k=>'--tone:#'+colors[k]
  function circle(k){
    const img=bitePhotos[i-1][k]
    if(!img)return `<span class="bonbon" style="${color(k)}"><i></i></span>`
    const [file,x,y,z]=img
    return `<span class="sample"><img src="img/${file}.webp" alt="" style="width:${z*100}%;transform:translate(-${x}%,-${y}%)"></span>`
  }
  show(`<div class="builder ${isMochi?'mo':'ma'}">
    <div class="packing">
      <h2 id="dialogTitle">${p.name}</h2>
      <div class="packsize"><strong>Штук в коробке</strong><div id="sizes" class="choices">${p.counts.map((n,k)=>`<button data-id="${k}">${n}</button>`).join('')}</div></div>
      <div class="trayWrap"><div id="tray"></div></div>
      <div class="trayStatus"><b id="progress" role="status"></b><button id="empty">Сбросить</button></div>
      <p class="fine">Нажмите на пирожное в коробке, чтобы убрать его. Наличие уточню на вашу дату.</p>
    </div>
    <div class="pick">
      <div class="scrollPick">
        <h3>Соберите коробку</h3>
        <p class="fine">Добавляйте вкусы по одному. На свободные места я подберу ассорти. Цвета на схеме условные.</p>
        <div class="boxExample"><img id="big" src="" alt=""><div>${isMochi?
        '<strong>Моти с открыткой</strong><label class="consent"><input type="checkbox" id="extra">Декор из шоколада и ягод</label>':
        '<strong>Миндальные макарон</strong><p class="fine">Диаметр 4,5–5 см · 200 ₽ за штуку</p>'}</div></div>
        <div class="pickList">${names.map((n,k)=>`<div class="tasteRow" style="${color(k)}">
          <button data-index="${k}" aria-label="Добавить · ${n}">${circle(k)}<span>${n}</span></button>
          <div class="step"><button data-less="${k}" aria-label="Убрать · ${n}">−</button><b>0</b><button data-plus="${k}" aria-label="Ещё одно · ${n}">+</button></div></div>`).join('')}
        </div>
        <label for="note">${isMochi?'Подпись на открытке и пожелания':'Пожелания'}</label><textarea id="note" rows="2" maxlength="160" placeholder="По желанию">${safe(old?.note||'')}</textarea>
      </div>
      <div class="finishBox"><button id="repeat" class="textlink">Повторить вкусы до полной коробки</button><button class="btn" id="add"></button></div>
    </div>
  </div>`,'item')
  const bigPhoto=()=>isMochi?(extra?'mochi':'plain'):'macaron'
  const tray=$('#tray'),rows=[...document.querySelectorAll('.tasteRow')]
  function paint(){
    const n=max(),rest=n-pieces.length,cols=({4:2,5:5,6:3,9:3,10:5,12:4,15:5,25:5,36:6})[n]
    tray.dataset.count=n
    tray.style.setProperty('--cols',cols)
    tray.style.setProperty('--rows',n/cols)
    tray.classList.toggle('dressed',extra)
    tray.innerHTML=Array.from({length:n},(_,j)=>{
      const k=pieces[j]
      if(k==null)return '<span class="free" aria-hidden="true">✧</span>'
      return `<button class="bonbon" style="${color(k)}" data-slot="${j}" aria-label="Убрать ${names[k]}, место ${j+1}" title="${names[k]}"><i></i></button>`
    }).join('')
    $('#big').src='img/'+bigPhoto()+'.webp'
    $('#big').alt=isMochi?(extra?'Моти с декором':'Классические моти'):'Набор макарон'
    $('#progress').textContent=pieces.length?(rest?'Выбрано '+pieces.length+' из '+n+' · ассорти '+rest:'Коробка собрана · '+n+' из '+n):'Ассорти · '+n+' шт.'
    $('#empty').disabled=!pieces.length
    const repeat=$('#repeat')
    repeat.disabled=!rest||!pieces.length
    repeat.textContent=!rest?'Чтобы заменить вкус, уберите один':!pieces.length?'Выберите вкусы или оставьте ассорти':'Повторить вкусы до полной коробки'
    $('#add').textContent=(old?'Сохранить':pieces.length?'Добавить в заказ':'Добавить ассорти')+' · '+rub(price())
    document.querySelectorAll('#sizes button').forEach((el,k)=>el.setAttribute('aria-pressed',k===size))
    rows.forEach((row,k)=>{
      const count=flavorCount(k)
      row.classList.toggle('picked',count>0)
      row.querySelector('b').textContent=count
      row.querySelector('[data-less]').disabled=!count
      row.querySelector('[data-plus]').disabled=!rest
      row.querySelector('[data-index]').disabled=!rest
    })
  }
  function append(k){if(pieces.length<max()){pieces.push(k);paint()}}
  function remove(j){if(j>=0){pieces.splice(j,1);paint()}}
  tray.onclick=e=>{
    const slot=e.target.closest('button')
    if(!slot)return
    const at=+slot.dataset.slot
    remove(at)
    ;(tray.children[Math.min(at,pieces.length-1)]||$('#add')).focus({preventScroll:true})
  }
  rows.forEach((row,k)=>{
    row.querySelector('[data-index]').onclick=row.querySelector('[data-plus]').onclick=()=>append(k)
    row.querySelector('[data-less]').onclick=()=>remove(pieces.lastIndexOf(k))
  })
  document.querySelectorAll('#sizes button').forEach((el,k)=>el.onclick=()=>{
    size=k
    pieces=pieces.slice(0,max())
    paint()
  })
  $('#empty').onclick=()=>{pieces=[];paint()}
  $('#repeat').onclick=()=>{
    const chosen=pieces.slice()
    if(chosen.length)while(pieces.length<max())pieces.push(chosen[pieces.length%chosen.length])
    paint()
  }
  if(isMochi){
    $('#extra').checked=extra
    $('#extra').onchange=e=>{extra=e.target.checked;paint()}
  }
  $('#add').onclick=()=>{
    const lines=[max()+' шт.']
    if(isMochi)lines.push(extra?'с оформлением':'без оформления')
    for(const k of new Set(pieces))lines.push(names[k]+' × '+flavorCount(k))
    if(pieces.length<max())lines.push('Ассорти × '+(max()-pieces.length))
    const entry={i,size,extra,mix:[...pieces],lines,img:bigPhoto(),price:price(),note:clean($('#note').value)}
    if(old)cart[edit]=entry
    else cart.push(entry)
    refresh();checkout()
  }
  paint()
}
function product(i,pic=0,f=0,edit=-1){
  returnToCart=edit>=0
  if(i===1||i===2)return buildBox(i,edit)
  const old=cart[edit],p=menu[i],cake=i===0||i===4
  let custom=old?.custom||false
  let size=old?.size??0,extra=old?.extra??false
  const options=(list,id,sel)=>`<div class="choices" id="${id}">${list.map((n,j)=>`<button type="button" aria-pressed="${j===sel}" data-id="${j}">${n}</button>`).join('')}</div>`
  const names=i===0?fillings.map(v=>v[0]):p.flavors
  const minimum=()=>i===0&&f>=9?2:1.5
  const rate=()=>i===4||f>=13?2200:2000
  const mainPhoto=()=>p.pics[pic][0]
  show(`<div class="item"><div class="visual"><img id="big" src="img/${mainPhoto()}.webp" alt="${p.name}">
    ${p.pics.length>1?`<div class="thumbs">${p.pics.map(([k,a],j)=>`<button type="button" data-thumb="${j}" aria-pressed="${j===pic}"><img src="img/${k}.webp" alt="${a}"></button>`).join('')}</div><small id="caption"></small>`:''}</div>
    <form class="params"><h2 id="dialogTitle">${p.name}</h2><p class="description">${p.desc}</p>
    ${i===0||i===3?'<label class="consent"><input type="checkbox" id="custom">Хочу свой вариант оформления</label>':''}
    ${names?`<label for="flavor">Начинка</label><div class="selectWrap"><span id="chosen" aria-hidden="true">${names[f]}</span><select id="flavor">${opts(names,f)}</select></div>`:''}
    ${i===0?'<p class="fine" id="explain"></p>':''}
    ${cake?`<div class="line">${input('guests','Гостей','number',1,999,old?.guests||8)}${input('weight','Вес, кг','number',minimum(),999,old?.weight||minimum(),.1)}</div><p id="estimate" class="fine"></p>`:''}
    ${i===8?input('units','Количество, шт.','number',4,999,old?.units||4):''}
    ${p.sizes?`<div class="label">Вариант</div>${options(p.sizes,'sizes',size)}`:''}
    ${i===3?'<label class="consent"><input type="checkbox" id="extra">Сложный рисунок или печать (+200 ₽)</label>':''}
    <label for="note">${cake||i===3?'Надпись и пожелания к оформлению':'Пожелания'}</label><textarea id="note" rows="2" maxlength="160" placeholder="По желанию">${safe(old?.note||'')}</textarea>
    <div class="bottom"><button class="btn" type="submit" id="add"></button></div></form></div>`,'item')
  const weight=$('#weight'),guests=$('#guests')
  function choose(){
    $('#big').src='img/'+mainPhoto()+'.webp'
    if($('#caption')){
      $('#caption').textContent=custom?'Свой вариант · фото для примера':p.pics[pic][1]
      document.querySelectorAll('[data-thumb]').forEach((b,j)=>b.setAttribute('aria-pressed',!custom&&j===pic))
    }
  }
  function update(){
    let price,lines=[]
    if(cake){
      const count=+guests.value,v=+weight.value
      if(i===0)$('#explain').textContent=fillings[f][1]
      $('#estimate').textContent='На '+count+' чел. ориентир '+kg(count*.15)+' – '+kg(count*.2)+'. Минимум '+kg(minimum())+' по '+rub(rate())+'/кг. Декор отдельно.'+(v>=4?' Доставка в подарок.':'')
      price=weight.validity.valid?Math.round(v*rate()):0
      lines.push(kg(v),count+' чел.')
    }else if(i===8){
      price=null;lines.push($('#units').value+' шт.')
    }else{
      price=p.costs[size]+(extra?200:0)
      lines.push(p.sizes[size])
      if(extra)lines.push('рисунок или печать')
    }
    if(i===0||i===3)lines.unshift(custom?'Свой вариант оформления':p.pics[pic][1])
    if(names)lines.unshift(names[f])
    $('#add').textContent=(old?'Сохранить':'Добавить в заказ')+(price?' · '+rub(price):'')
    return {i,pic,f,custom,size,extra,weight:weight?.value,guests:guests?.value,units:$('#units')?.value,note:clean($('#note').value),img:mainPhoto(),price,lines}
  }
  function recommend(){if(guests.validity.valid)weight.value=Math.max(minimum(),Math.round(+guests.value*1.75)/10)}
  if(cake){
    if(!old)recommend()
    guests.oninput=()=>{recommend();update()}
    weight.oninput=()=>update()
  }
  if($('#flavor'))$('#flavor').onchange=e=>{
    f=+e.target.value;$("#chosen").textContent=names[f]
    if(cake){const auto=+weight.value===Math.max(+weight.min,Math.round(+guests.value*1.75)/10);weight.min=minimum();if(auto)recommend();if(+weight.value<minimum())weight.value=minimum()}
    update()
  }
  if($('#custom')){
    $('#custom').checked=custom
    $('#custom').onchange=e=>{custom=e.target.checked;choose()}
  }
  if($('#extra')){
    $('#extra').checked=extra
    $('#extra').onchange=e=>{extra=e.target.checked;choose();update()}
  }
  document.querySelectorAll('[data-thumb]').forEach((b,j)=>b.onclick=()=>{
    pic=j
    if($("#custom")){custom=false;$("#custom").checked=false}
    choose();update()
  })
  document.querySelectorAll('#sizes button').forEach((b,j)=>b.onclick=()=>{
    size=j
    document.querySelectorAll('#sizes button').forEach((el,n)=>el.setAttribute('aria-pressed',n===j))
    update()
  })
  choose();update()
  if($('.thumbs'))$('.thumbs').scrollLeft=Math.max(0,pic*60-90)
  $('.params').onsubmit=e=>{
    e.preventDefault()
    if(old)cart[edit]=update()
    else cart.push(update())
    refresh();checkout()
  }
}
const today=()=>new Date(Date.now()+5*3600000).toISOString().slice(0,10)
function checkout(){
  if(!cart.length){
    show('<div class="checkout"><h2 id="dialogTitle">Мой заказ</h2><p class="description">Здесь появятся выбранные десерты.</p><button class="btn" id="again">Выбрать десерт</button></div>','cart')
  }else{
    show(`<div class="checkout"><h2 id="dialogTitle">Мой заказ</h2>
      ${cart.map((item,k)=>`<div class="entry"><img src="img/${item.img}.webp" alt=""><div><strong>${menu[item.i].name}</strong>
      <p class="fine">${item.lines.join(' · ')}</p>${item.note?`<p>${safe(item.note)}</p>`:''}
      <b>${item.price?rub(item.price):'Стоимость по запросу'}</b><br><button data-edit="${k}">Изменить</button><button data-remove="${k}">Удалить</button></div></div>`).join('')}
      <p class="total">Ориентир · ${money()}</p><p class="fine">Дополнительный декор и доставка в сумму не входят.</p>
      <button class="textlink" id="again">+ Добавить ещё десерт</button>
      <form novalidate id="request">
      <div class="line"><div><label for="date">На какую дату?</label><input type="date" id="date" name="date" min="${today()}" required></div>
      <div><label for="receive">Получение</label><select name="receive" id="receive"><option>Самовывоз</option><option>Доставка</option></select></div></div>
      <div class="line"><div><label for="name">Имя</label><input id="name" name="name" autocomplete="given-name" maxlength="60" required></div>
      <div><label for="phone">Телефон</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="+7 900 000-00-00" maxlength="22" required></div></div>
      <label for="comment">Комментарий</label><textarea id="comment" name="comment" rows="2" placeholder="Например, к какому времени нужен заказ" maxlength="350"></textarea>
      <input type="text" name="website" tabindex="-1" hidden autocomplete="off">
      <p class="fine"><strong>Это демо.</strong> Заявку получит только разработчик Леонтий, заказ у Екатерины не оформится. Для проверки используйте вымышленные данные.</p>
      <label class="consent"><input type="checkbox" name="consent" id="consent" required>Согласен на передачу данных разработчику для тестовой заявки</label>
      <div role="alert" class="error" id="status"></div><button class="btn" type="submit">Отправить заявку</button></form></div>`,'cart')
    const form=$('#request')
    for(const k in draft) form.elements[k][k==='consent'?'checked':'value']=draft[k]
    form.oninput=()=>{
      for(const k in draft)draft[k]=form.elements[k][k==='consent'?'checked':'value']
      $('#status').textContent=''
    }
    form.onsubmit=send
    document.querySelectorAll('[data-edit]').forEach((el,k)=>el.onclick=()=>{
      const c=cart[k];product(c.i,c.pic,c.f,k)
    })
    document.querySelectorAll('[data-remove]').forEach((el,k)=>el.onclick=()=>{
      cart.splice(k,1);refresh();checkout()
    })
  }
  $('#again').onclick=()=>{dialog.close();location.hash='catalog';$('#catalog').scrollIntoView()}
}
$('#bagBtn').onclick=$('#float').onclick=checkout
async function send(e){
  e.preventDefault()
  if(busy)return
  const form=e.target,field=form.elements,err=$('#status'),submit=form.querySelector('button')
  function fail(k,message){err.textContent=message;field[k].focus();err.scrollIntoView({block:'nearest'})}
  form.oninput()
  const name=clean(draft.name),phone=clean(draft.phone),digits=phone.replace(/\D/g,'')
  if(!draft.date||draft.date<today()||!field.date.validity.valid)return fail('date','Укажите дату, начиная с сегодняшнего дня.')
  if(!/^[а-яёa-z][а-яёa-z .'-]+$/iu.test(name)||name.replace(/[^а-яёa-z]/giu,'').length<2)return fail('name','Укажите имя, хотя бы две буквы.')
  if(!/^(?:7|8)\d{10}$/.test(digits)||!/^\+?[\d ()-]+$/.test(phone))return fail('phone','Проверьте телефон. Нужны 11 цифр, начиная с 7 или 8.')
  if(!draft.consent)return fail('consent','Подтвердите согласие.')
  const details=['Макет alatova',draft.date.split('-').reverse().join('.'),draft.receive,...cart.map(c=>[menu[c.i].name,...c.lines,c.note,c.price?rub(c.price):'уточнить'].filter(Boolean).join(' / ')),'Ориентир '+money()].join(', ')
  const payload={site:location.hostname,name,phone,details:clean(details),comment:clean(draft.comment),website:field.website.value}
  busy=true;box.inert=true;submit.disabled=true;submit.textContent='Отправляем…'
  let ok=false
  try{
    const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(22000)})
    ok=res.ok&&(await res.json()).ok===true
  }catch{}
  busy=false;box.inert=false
  if(!ok){
    submit.disabled=false;submit.textContent='Повторить отправку'
    err.innerHTML='Не удалось подтвердить отправку. Данные сохранены в форме. Для настоящего заказа можно <a href="https://vk.ru/im/convo/-212083669" target="_blank" rel="noopener">написать Екатерине</a> или <a href="tel:+79129742505">позвонить</a>.'
    err.scrollIntoView({block:'nearest'})
    return
  }
  cart.length=0;refresh()
  draft={date:'',receive:'Самовывоз',name:'',phone:'',comment:'',consent:false}
  show('<div class="checkout"><h2 id="dialogTitle">Спасибо, заявка принята!</h2><p class="description">Тест отправлен разработчику. Дата у кондитера не забронирована.</p><button class="btn" id="finish">Закрыть</button></div>','done')
  $('#finish').onclick=close
}
