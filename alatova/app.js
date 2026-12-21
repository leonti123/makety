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
function render(cat=0){
  $('#tabs').innerHTML=['Все','Торты','Моти и макарон','Другие'].map((t,i)=>`<button data-cat="${i}" aria-pressed="${i===cat}">${t}</button>`).join('')
  $('#products').innerHTML=menu.map((p,i)=>cat&&cat!==p.group?'':`<button class="product" data-open="${i}">${photo(i===0?'heart':p.pics[0][0],p.name)}<strong>${p.name}</strong><small>${p.hint}</small><b>${p.price}</b></button>`).join('')
  $('#products button[data-open="0"]')?.setAttribute('data-pic','1')
}
render()
$('#taste').innerHTML=[['slice','Молочный ломтик',0,9],['carrot','Морковный',9,13],['ice','Шоколадное мороженое',13,21]].map(([img,alt,a,b])=>
  `<div class="tier"><img src="img/${img}.webp" alt="${alt} в разрезе"><h3>${a===13?'Премиум':a?'От 2 кг':'От 1,5 кг'}</h3><p>${a===13?'От 2 кг · 2 200':'2 000'} ₽/кг</p>${fillings.slice(a,b).map(([name],i)=>`<button data-open="0" data-f="${a+i}">${name}${svg('arrow')}</button>`).join('')}</div>`).join('')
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
function product(i,pic=0,f=0,edit=-1){
  returnToCart=edit>=0
  const old=cart[edit],p=menu[i],cake=i===0||i===4,mix=i===1||i===2
  let custom=old?.custom||false
  let size=old?.size??(i===1?1:0),extra=old?.extra??(i===1)
  let mixSet=new Set(old?.mix||[])
  const options=(list,id,sel)=>`<div class="choices" id="${id}">${list.map((n,j)=>`<button type="button" aria-pressed="${j===sel}" data-id="${j}">${n}</button>`).join('')}</div>`
  const names=i===0?fillings.map(v=>v[0]):p.flavors
  const minimum=()=>i===0&&f>=9?2:1.5
  const rate=()=>i===4||f>=13?2200:2000
  const mainPhoto=()=>i===1&&!extra?'plain':p.pics[pic][0]
  show(`<div class="item"><div class="visual"><img id="big" src="img/${mainPhoto()}.webp" alt="${p.name}">
    ${p.pics.length>1?`<div class="thumbs">${p.pics.map(([k,a],j)=>`<button type="button" data-thumb="${j}" aria-pressed="${j===pic}"><img src="img/${k}.webp" alt="${a}"></button>`).join('')}</div><small id="caption"></small>`:''}</div>
    <form class="params"><h2 id="dialogTitle">${p.name}</h2><p class="description">${p.desc}</p>
    ${i===0||i===3?'<label class="consent"><input type="checkbox" id="custom">Хочу свой вариант оформления</label>':''}
    ${names&&!mix?`<label for="flavor">Начинка</label><div class="selectWrap"><span id="chosen" aria-hidden="true">${names[f]}</span><select id="flavor">${opts(names,f)}</select></div>`:''}
    ${i===0?'<p class="fine" id="explain"></p>':''}
    ${cake?`<div class="line">${input('guests','Гостей','number',1,999,old?.guests||8)}${input('weight','Вес, кг','number',minimum(),999,old?.weight||minimum(),.1)}</div><p id="estimate" class="fine"></p>`:''}
    ${i===8?input('units','Количество, шт.','number',4,999,old?.units||4):''}
    ${p.sizes||mix?`<div class="label">${mix?'Штук в коробке':'Вариант'}</div>${options(mix?p.counts:p.sizes,'sizes',size)}`:''}
    ${i===1?'<label class="consent"><input type="checkbox" id="extra">Украсить шоколадом и ягодами</label>':''}
    ${i===3?'<label class="consent"><input type="checkbox" id="extra">Сложный рисунок или печать (+200 ₽)</label>':''}
    ${mix?`<div class="label">Какие вкусы положить?</div><p class="fine">Выберите любимые или оставьте ассорти. Состав и наличие на сегодня уточню при подтверждении.</p><div id="mix" class="choices"><button type="button" data-index="-1">Ассорти</button>${names.map((n,j)=>`<button type="button" data-index="${j}">${n}</button>`).join('')}</div><p role="status" id="limit" class="fine"></p>`:''}
    <label for="note">${i===1?'Подпись на открытке и пожелания':cake||i===3?'Надпись и пожелания к оформлению':'Пожелания'}</label><textarea id="note" rows="2" maxlength="160" placeholder="По желанию">${safe(old?.note||'')}</textarea>
    <div class="bottom"><button class="btn" type="submit" id="add"></button></div></form></div>`,'item')
  const weight=$('#weight'),guests=$('#guests')
  function choose(){
    $('#big').src='img/'+mainPhoto()+'.webp'
    if($('#caption')){
      $('#caption').textContent=custom?'Свой вариант · фото для примера':i===1&&!extra?'Классические моти':p.pics[pic][1]
      document.querySelectorAll('[data-thumb]').forEach((b,j)=>b.setAttribute('aria-pressed',!custom&&j===pic&&(i!==1||extra)))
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
    }else if(mix){
      const count=p.counts[size]
      price=i===1&&!extra?p.costs[size]:count*200
      lines.push(count+' шт.')
      if(i===1)lines.push(extra?'с оформлением ('+p.pics[pic][1]+')':'без оформления')
      lines.push(mixSet.size?Array.from(mixSet,j=>names[j]).join(' + '):'Ассорти')
      document.querySelectorAll('[data-index]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.index===-1?!mixSet.size:mixSet.has(+b.dataset.index)))
      $('#limit').textContent=mixSet.size===count?'Выбрано максимум вкусов для этой коробки. Снимите один, чтобы заменить.':''
    }else if(i===8){
      price=null;lines.push($('#units').value+' шт.')
    }else{
      price=p.costs[size]+(extra?200:0)
      lines.push(p.sizes[size])
      if(extra)lines.push('рисунок или печать')
    }
    if(i===0||i===3)lines.unshift(custom?'Свой вариант оформления':p.pics[pic][1])
    if(!mix&&names)lines.unshift(names[f])
    $('#add').textContent=(old?'Сохранить':'Добавить в заказ')+(price?' · '+rub(price):'')
    return {i,pic,f,custom,size,extra,mix:[...mixSet],weight:weight?.value,guests:guests?.value,units:$('#units')?.value,note:clean($('#note').value),img:mainPhoto(),price,lines}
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
    if(i===1){extra=true;$('#extra').checked=true}
    choose();update()
  })
  document.querySelectorAll('#sizes button').forEach((b,j)=>b.onclick=()=>{
    size=j
    if(mix&&mixSet.size>p.counts[j])mixSet=new Set([...mixSet].slice(0,p.counts[j]))
    document.querySelectorAll('#sizes button').forEach((el,n)=>el.setAttribute('aria-pressed',n===j))
    update()
  })
  document.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>{
    const k=+b.dataset.index
    if(k===-1)mixSet.clear()
    else if(mixSet.has(k))mixSet.delete(k)
    else if(mixSet.size<p.counts[size])mixSet.add(k)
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
