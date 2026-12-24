'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const photo=id=>'img/'+id+'.webp', arrow='<svg><use href="#arrow"/></svg>'
const prices={0:330000,2:210000,12:110000,13:780000}
const rub=n=>n.toLocaleString('ru')+' ₽'
const stage=$('.stage'),card=$('#card'),lead=$('#lead'),form=$('form'),fields=form.elements
function menu(open){
 $('#menu').classList.toggle('open',open)
 $('#toggle').setAttribute('aria-expanded',open)
}
$('#toggle').onclick=()=>menu(!$('#menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))menu(false)})
function gestures(el,fn){
 let start
 el.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
 el.addEventListener('touchend',e=>{
  let t=e.changedTouches[0],x=t.clientX-start.clientX
  if(Math.abs(x)>55&&Math.abs(x)>1.3*Math.abs(t.clientY-start.clientY))fn(x<0?1:-1)
 })
 el.querySelector('.prev').onclick=()=>fn(-1)
 el.querySelector('.next').onclick=()=>fn(1)
}
const slides=[
 [0,'Столешница у окна',34,42,50,7,1287,[['Фасады',4],['Столешница',7],['Мойка',2]]],
 [1,'Подсветка острова',22,62,47,1,1336,[['Остров',1],['Ящики',2],['Мойка',4]]],
 [2,'Мягкая ниша',54,41,54,0,1292,[['Сиденье',0],['Шкаф',1]]],
 [5,'Открытые полки',26,44,53,2,1375,[['Ящики',1],['Полки',2],['Подсветка',3]]]
]
let active=0, project=0, shot=0
function nextSlide(step){
 active=(active+step+slides.length)%slides.length
 stage.classList.toggle('changed',active!==0)
 const [id,feature,x,y,pos,detail,cover,samples]=slides[active],item=projects[id]
 $('#mainPhoto').src=photo(cover)
 $('#mainPhoto').alt=item.title
 $('#mainPhoto').style.objectPosition='50% '+pos+'%'
 $('#number').textContent='0'+(active+1)
 $('.counter').style.setProperty('--progress',25*(active+1)+'%')
 $('#projectTitle').textContent=item.title
 $('#detail').style.left=x+'%'
 $('#detail').style.top=y+'%'
 $('#detail b').textContent=feature
 $('#detail').setAttribute('aria-label','Посмотреть деталь — '+feature)
 $('.samples').replaceChildren()
 for(const [name,index] of samples){
  const button=document.createElement('button')
  button.innerHTML='<img alt="" src="'+photo(item.pics[index])+'"><span>'+name+'</span>'
  button.onclick=()=>showProject(id,index)
  $('.samples').append(button)
 }
}
nextSlide(0)
gestures(stage,nextSlide)
$('#projectTitle').onclick=()=>showProject(slides[active][0])
$('#detail').onclick=()=>showProject(slides[active][0],slides[active][5])
$('#mainPhoto').onclick=$('#projectTitle').onclick
let limit=5,current='Все'
const interiors={1:2,4:1,5:1,6:1,7:1,9:1,10:2,11:3,12:1,19:2}
const features=['Столешница вместо подоконника','Камень и золотистая мойка','Фасады Egger','Стеклянная витрина и акрил','Зеркала в полный рост','Компакт-плита Eterno','Выдвижные секции для обуви','Тумба под ТВ и шкафы','Стол во всю ширину окна','Встроенная техника и профиль Gola','Хозяйственная секция внутри','Столешница под мрамор','Скрытые коммуникации','Встроенное освещение','Фрезеровка «Волна»','Белый МДФ и декор Egger','Встроенный холодильник','Фасады Eterno','Столешница 38 мм','Фартук под камень']
function gallery(){
 const list=projects.filter(p=>current==='Все'||current===p.room)
 const shown=list.slice(0,limit)
 $('#gallery').innerHTML=shown.map((p,j)=>{
  const id=projects.indexOf(p),inside=interiors[id]
  const wide=j%5<2&&shown.length-j+j%5!==3
  const alternate=inside?'<button type="button" class="inside" aria-pressed="false" aria-label="Заглянуть внутрь — '+p.title+'"><svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zM12 5v14M9 10v4m6-4v4"/></svg><span>Заглянуть внутрь</span></button>':''
  return '<article class="work '+(wide?'wide':'')+'"><button class="tile" data-id="'+id+'"><span class="cover"><img src="'+photo(p.pics[0])+'" alt="">'+(wide&&!inside&&p.pics.length>1?'<img src="'+photo(p.pics[id===0?3:1])+'" alt="">':'')+'<small>'+p.pics.length+' фото</small></span><span class="cardLabel">'+p.title+arrow+'</span><span class="extra">'+features[id]+(prices[id]?'<b>'+rub(prices[id])+'</b>':'')+'</span></button>'+alternate+'</article>'
 }).join('')
 $$('.inside').forEach(button=>button.onclick=()=>{
  const tile=button.previousElementSibling,id=Number(tile.dataset.id)
  const pressed=button.getAttribute('aria-pressed')!=='true'
  button.setAttribute('aria-pressed',pressed)
  button.querySelector('span').textContent=pressed?'Вернуть общий вид':'Заглянуть внутрь'
  tile.dataset.shot=pressed?interiors[id]:0
  tile.querySelector('img').src=photo(projects[id].pics[+tile.dataset.shot])
 })
 $('#more').hidden=list.length<=limit
 $('#more').textContent='Показать ещё '+Math.min(5,list.length-limit)+' ↓'
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===current))
}
for(const room of ['Все',...rooms]){
 let b=document.createElement('button')
 b.textContent=room
 b.onclick=()=>{current=room;limit=5;gallery()}
 $('#filters').append(b)
}
$('#more').onclick=()=>{let n=limit;limit+=5;gallery();$$('.tile')[n]?.focus({preventScroll:true});$$('.tile')[n]?.scrollIntoView({block:'start'})}
gallery()
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-id]')
 if(button)showProject(+button.dataset.id,Number(button.dataset.shot||0))
})
function changePhoto(delta){
 const item=projects[project],pics=item.pics
 shot=(shot+delta+pics.length)%pics.length
 $('#big').src=photo(pics[shot])
 $('#big').alt=item.title+' — фото '+(shot+1)
 $('#count').textContent=(shot+1)+' / '+pics.length
 $$('#thumbs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===shot))
}
function showProject(id,index=0){
 project=id;shot=index
 const item=projects[id],multi=item.pics.length>1
 $('#cardTitle').textContent=item.title
 $('#desc').textContent=item.desc
 $('#price').hidden=!prices[id]
 $('#price').textContent=prices[id]?rub(prices[id])+' за этот проект в каталоге ВК':''
 $('#toPlan').hidden=id!==1
 for(const el of $$('.viewer .arrows,#count,#thumbs'))el.hidden=!multi
 $('#thumbs').replaceChildren()
 item.pics.forEach((n,i)=>{
  let b=document.createElement('button')
  b.innerHTML='<img alt="Фото '+(i+1)+'" src="'+photo(n)+'">'
  b.onclick=()=>changePhoto(i-shot)
  $('#thumbs').append(b)
 })
 changePhoto(0)
 $('#similar').hidden=lead.open
 $('#toPlan').hidden=lead.open||id!==1
 card.showModal()
 card.scrollTop=0
}
gestures($('.viewer'),changePhoto)
$('#toPlan').onclick=()=>card.close()
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false)
 if(card.open&&e.key.startsWith('Arrow')&&['Left','Right'].includes(e.key.slice(5)))changePhoto(e.key==='ArrowRight'?1:-1)
})
for(const modal of [lead,card]){
 modal.querySelector('.x').onclick=()=>modal.close()
 modal.onclick=e=>{
  let box=modal.getBoundingClientRect()
  if(e.target===modal&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))modal.close()
 }
}
let layout='', offset=0, dragging=null, travel=0
const params=[['Ширина кухни',360,160,1000],['Глубина гарнитура',60,30,120],['Ширина острова',90,40,200]]
$('#dimensions').innerHTML=params.map(([name,value,min,max])=>'<label>'+name+'<input type="number" inputmode="numeric" min="'+min+'" max="'+max+'" required value="'+value+'"> см</label>').join('')
const slider=$('#shift'),map=$('#map'),center=$('#center')
const cm=n=>n.toLocaleString('ru')+' см'
function draw(){
 const inputs=$$('#dimensions input'), bad=inputs.findIndex(el=>!el.validity.valid)
 let [width,depth,island]=inputs.map(el=>el.valueAsNumber)
 const space=width-depth-island
 const msg=$('#result'),invalid=bad!==-1||space<=0
 layout='';$('#withPlan').disabled=invalid
 map.style.display=invalid?'none':'block'
 $('#move').hidden=invalid;center.disabled=invalid
 if(invalid){
  msg.textContent=bad!==-1?params[bad][0]+' — укажите от '+params[bad][2]+' до '+params[bad][3]+' см целым числом.':'Места для проходов нет. Уменьшите глубину гарнитура или ширину острова.'
  return
 }
 const half=space/2,max=Math.floor(half-.5)
 offset=Math.min(max,Math.max(-max,offset))
 slider.min=-max;slider.max=max;slider.value=offset
 const left=half+offset,right=space-left
 const scale=472/width,d=depth*scale,g=left*scale,w=island*scale,x=24+d+g
 travel=scale
 function dim(a,b,y,n){
  if(b-a<74)return ''
  return '<path d="M'+a+' '+y+'H'+b+'m-6 -4 5 4-5 4M'+a+' '+y+'l6 -4m-6 4 6 4" stroke="#37533e" stroke-width="1.5"/><text class="dim" x="'+(a+b)/2+'" y="'+(y-10)+'">'+cm(n)+'</text>'
 }
 const burners=[[.29,81],[.71,81],[.29,112],[.71,112]].map(([u,v])=>'<circle cx="'+(24+u*d)+'" cy="'+v+'" r="'+Math.max(1,Math.min(11,d*.16))+'"/>').join('')
 map.innerHTML=`
 <defs>
 <pattern id="tile" width="57" height="57" patternUnits="userSpaceOnUse"><rect stroke="none" width="57" height="57" fill="#f3f1e7"/><path d="M0 57V0H57" stroke="#d7d6c9"/></pattern>
 <pattern id="wood" width="23" height="134" patternUnits="userSpaceOnUse"><rect width="23" height="134" fill="#dabb93"/><path d="M1 0v134M5 0Q14 20 7 50T5 134M12 0C24 50 4 101 12 134M18 0Q10 51 18 98T18 134" stroke="#a98158" opacity=".29" fill="none" stroke-width=".8"/></pattern>
 <filter id="shade" x="-60%" y="-25%" width="220%" height="155%"><feDropShadow dx="3" dy="6" stdDeviation="3" flood-opacity=".2"/></filter>
 </defs>
 <g stroke="none">
 <rect x="22" y="58" width="476" height="235" fill="url(#tile)" stroke="#5b725c" stroke-width="4"/>
 <rect x="24" y="60" width="${d}" height="231" fill="#b9c9ad" filter="url(#shade)"/>
 <rect x="${24+d*.085}" y="66" width="${d*.83}" height="61" rx="3" fill="#334138"/>
 <g stroke="#cdd7cb" stroke-width="1.2">${burners}</g>
 <path d="M24 144h${d}M24 206h${d}" stroke="#859a79"/>
 <rect x="${24+d*.15}" y="223" width="${d*.76}" height="55" rx="6" fill="#526457" stroke="#e8ece8" stroke-width="3"/>
 <circle cx="${24+d*.53}" cy="250" r="3" fill="#bec3bd"/><path d="M${24+d*.1} 250h${d*.28}" stroke="#fff" stroke-width="4"/>
 <g data-island="true" filter="url(#shade)">
 <rect x="${x}" y="96" width="${w}" height="162" rx="5" fill="url(#wood)" stroke="#b48c68"/>
 <g transform="translate(${x+w/2},123) scale(${Math.min(1,w/53)})"><circle r="20" fill="#ebe1c7" stroke="#fdf9ec" stroke-width="3"/><circle cx="-6" cy="-6" r="8" fill="#8bac55"/><circle cx="7" cy="0" r="8" fill="#d59743"/><circle cx="-4" cy="8" r="7" fill="#6a954b"/></g>
 <g transform="translate(${x+w/2},179)"><circle r="${Math.min(19,w*.45)}" fill="#214335"/><path transform="scale(${Math.min(1,w/38)})" d="M-11 0h22m-6-5 6 5-6 5M-6-5l-5 5 5 5" fill="none" stroke="white" stroke-width="1.8"/></g>
 <text x="${x+w/2}" y="231" style="font-size:${Math.min(16,w*.21)}px">Остров</text></g>
 </g>${dim(24,496,43,width)}${dim(24+d,x,181,left)}${dim(x+w,496,181,right)}`
 const result=left===right?'Два прохода по '+cm(left):'У гарнитура '+cm(left)+' · у стены '+cm(right)
 msg.textContent=result;slider.setAttribute('aria-valuetext',result)
 layout='Ширина кухни '+cm(width)+', гарнитур '+cm(depth)+', остров '+cm(island)+', '+(left===right?'проходы по '+cm(left):result)
}
$('#dimensions').oninput=()=>{offset=0;draw()}
slider.oninput=()=>{offset=Number(slider.value);draw()}
center.onclick=()=>{offset=0;draw()}
map.onpointerdown=e=>{
 if(!e.target.closest('[data-island]'))return
 dragging={start:e.clientX,offset,id:e.pointerId}
 map.setPointerCapture(e.pointerId)
}
map.onpointermove=e=>{
 if(!dragging||e.pointerId!==dragging.id)return
 offset=dragging.offset+Math.round((e.clientX-dragging.start)*520/map.getBoundingClientRect().width/travel)
 draw()
}
map.onlostpointercapture=map.onpointercancel=map.onpointerup=()=>{dragging=null}
draw()
const types=['Кухня','Шкаф','Прихожая','Гостиная','Детская','Гардеробная','Спальня','Ванная','Кабинет','Другая мебель']
types.forEach(t=>fields.namedItem('item').add(new Option(t,t)))
let selection='',busy=false
function clearChoice(){
 selection='';$('#choice').replaceChildren()
}
fields.namedItem('item').onchange=()=>{
 clearChoice()
 if($('#leadTitle').textContent==='Кухня с островом')$('#leadTitle').textContent='Расчёт стоимости'
}
function order(id=null,mode='Расчёт стоимости',text='',type='Кухня'){
 if(busy)return
 if(card.open)card.close()
 clearChoice()
 $('#leadTitle').textContent=mode
 fields.namedItem('item').value=id===null?type:types[rooms.indexOf(projects[id].room)]
 $('#success').hidden=true
 form.hidden=false;$('#error').replaceChildren()
 selection=id!==null?projects[id].title+(prices[id]?' · '+rub(prices[id]):''):text
 if(selection){
  $('#choice').innerHTML='<div class="choice">'+(id===null?'<span></span>':'<button type="button" data-id="'+id+'"><img src="'+photo(projects[id].pics[0])+'" alt=""><span></span></button>')+'<button type="button" id="clear">Убрать</button></div>'
  $('#choice span').textContent=selection
  $('#clear').onclick=fields.namedItem('item').onchange
 }
 lead.showModal()
 lead.scrollTop=0
}
$('#similar').onclick=()=>order(project)
$('#visit').onclick=()=>order(null,'Выезд дизайнера')
$('#withPlan').onclick=()=>order(null,'Кухня с островом',layout)
$$('[data-order]').forEach(b=>b.onclick=()=>order())
const clean=s=>s.trim().replace(/\s*[\n\r]+\s*/g,', ').replace(/\s+/g,' ')
const LEAD_URL='https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec'
form.onsubmit=async e=>{
 e.preventDefault()
 if(busy)return
 const name=clean(fields.name.value),phone=fields.phone.value.trim(),error=$('#error')
 if(!/[a-zа-яё]{2}/i.test(name)){error.textContent='Укажите имя.';fields.name.focus();return}
 if(!/^\+?[\d() -]+$/.test(phone)||!/^([78])?\d{10}$/.test(phone.replace(/\D/g,''))){error.textContent='Проверьте номер телефона, например +7 999 000-00-00.';fields.phone.focus();return}
 const body={site:location.hostname,name,phone,details:['Макет iskusstvo-mebeli19',$('#leadTitle').textContent,fields.namedItem('item').value,selection].filter(Boolean).join(', '),comment:clean(fields.comment.value),website:fields.website.value}
 error.replaceChildren();busy=true
 const submit=form.querySelector('[type=submit]')
 const controls=[...form.elements,lead.querySelector('.x')]
 controls.forEach(c=>c.disabled=true)
 submit.textContent='Отправляем…'
 const timer=new AbortController(),timeout=setTimeout(()=>timer.abort(),25000)
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),signal:timer.signal})
  if(!res.ok||!(await res.json()).ok)throw Error()
  form.reset();form.hidden=true;$('#success').hidden=false
 }catch{
  error.innerHTML='Не удалось подтвердить отправку. Позвоните <a href="tel:+79831539999">+7 983 153-99-99</a> или откройте <a target="_blank" rel="noopener" href="https://vk.ru/iskusstvo_mebeli19">группу ВКонтакте</a>.'
 }finally{
  clearTimeout(timeout);controls.forEach(c=>c.disabled=false);submit.textContent='Отправить заявку';busy=false
 }
}
lead.oncancel=e=>{if(busy)e.preventDefault()}
lead.addEventListener('click',e=>{if(busy)e.stopImmediatePropagation()},true)
const examples=[
 ['Кухни',[
 ['Зелёная кухня у окна',330000,0],['Прямая кухня со столешницей Slotex',298970],['Радиусная кухня',295000],['Двухуровневая кухня до потолка',290000],['Угловая двухуровневая кухня',350000],['Угловая кухня с крашеными фасадами',380000],['Кухня со стеклянными антресолями',780000,13]]],
 ['Шкафы и прихожие',[
 ['Прихожая в частном доме',110000,12],['Прихожая с мягкой нишей',210000,2],['Шкаф-купе',176245],['Распашной шкаф в прихожую',150000,'Шкаф'],['Гардеробная',54200,'Гардеробная'],['Подвесная обувница',96000,'Прихожая'],['Шкаф для салона красоты',62500]]],
 ['Ванные комнаты',[
 ['Тумба под раковину и шкаф',42100],['Шкаф из ЛДСП Egger и УВА',47360],['Мебель для ванной с глянцевыми фасадами',90000]]],
 ['Жилые комнаты и кабинет',[
 ['Гостиная с распашными фасадами',185000,'Гостиная'],['Спальня с фасадами из МДФ',165000,'Спальня'],['Рабочее место и стеллажи',130000,'Кабинет'],['Детская мебель',76400,'Детская'],['Комната подростка со шкафом и столом',211000,'Детская']]]
]
examples.forEach(([title,list],i)=>{
 const detail=document.createElement('details')
 detail.innerHTML='<summary>'+title+'</summary>'
 detail.open=i===0
 list.forEach(([name,price,target])=>{
  const button=document.createElement('button')
  button.innerHTML=(typeof target==='number'?'<img alt="" width="54" height="54" loading="lazy" src="'+photo(projects[target].pics[0])+'">':'')+'<span>'+name+'</span><b>'+rub(price)+'</b>'
  button.onclick=()=>typeof target==='number'?showProject(target):order(null,'Расчёт стоимости',name+' · '+rub(price),target||['Кухня','Шкаф','Ванная'][i])
  detail.append(button)
 })
 $('#examples').append(detail)
})
const stories=[
 ['Долго искала где заказать гарнитур, но постоянно возвращалась сюда и ни капли не пожалела. Здесь работают настоящие профессионалы своего дела. От макета до установки.','Галина Митрухина','Кухня · ВКонтакте, 17 января 2025'],
 ['Заказывала шкафы в детскую. Ожидание совпало с реальностью. Отличное исполнение. Очень внимательный и аккуратный мастер-сборщик, он действительно любит то, чем занимается.','Анна Русакова','Шкафы · 2ГИС, 29 октября 2023'],
 ['При изготовлении гардеробной были учтены все пожелания, даны рекомендации, огромный выбор материалов, точны в сроках, аккуратны при установке, вежливы.','Заказчик гардеробной','Из обсуждения ВКонтакте'],
 ['Помогли с дизайном, на замеры привезли все образцы материалов для наглядности. Выполнили работу в лучшем виде! После завершения установки убрали за собой мусор, пропылесосили.','Заказчик детской','Детская комната · 2ГИС, 19 октября 2023'],
 ['Заказывали ранее в «Искусство мебели» всю мебель для новой квартиры. Поэтому не было ни малейших сомнений, куда обратиться за мебелью в баню.','Zohan Z','Мебель для бани · 2ГИС, 29 октября 2023']
]
let story=0
function moveStory(delta){
 story=(story+stories.length+delta)%stories.length
 const [text,person,source]=stories[story]
 $('#quote').textContent=text
 $('#person').textContent=person
 const byline=document.createElement('span')
 byline.textContent=source;$('#person').append(byline)
 $('#origin').href=story?'https://vk.ru/topic-210994986_48358588':'https://vk.ru/reviews-210994986'
 $('#origin').textContent=story?'В обсуждении ВК ↗':'Оригинал в ВК ↗'
 $('#reviewCount').textContent=(story+1)+' / '+stories.length
}
gestures($('#stories'),moveStory);moveStory(0)
const mobile=matchMedia('(max-width:740px)')
function alignSamples(){
 const holder=mobile.matches?$('.hero'):$('.intro')
 holder.append($('.samples'))
}
alignSamples()
mobile.addEventListener('change',alignSamples)
