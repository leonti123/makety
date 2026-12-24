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
 [0,'Мойка у окна',43,29,73,2],
 [1,'Подсветка острова',24,60,44,1],
 [2,'Мягкая ниша',58,39,54,0],
 [5,'Открытые полки',22,33,53,2]
]
let active=0, project=0, shot=0
function nextSlide(step){
 active=(active+step+slides.length)%slides.length
 stage.classList.toggle("changed",active!==0)
 const [id,feature,x,y,pos]=slides[active],item=projects[id]
 $('#mainPhoto').src=photo(item.pics[0])
 $('#mainPhoto').alt=item.title
 $('#mainPhoto').style.objectPosition='50% '+pos+'%'
 $('#number').textContent='0'+(active+1)
 $('.counter').style.setProperty('--progress',25*(active+1)+'%')
 $('#projectTitle').textContent=item.title
 $('#detail').style.left=x+'%'
 $('#detail').style.top=y+'%'
 $('#detail b').textContent=feature
 $('#detail').setAttribute('aria-label','Посмотреть деталь — '+feature)
}
gestures(stage,nextSlide)
$('#projectTitle').onclick=()=>showProject(slides[active][0])
$('#detail').onclick=()=>showProject(slides[active][0],slides[active][5])
$('#mainPhoto').onclick=$('#projectTitle').onclick
let limit=6,current='Все'
function gallery(){
 const list=projects.filter(p=>current==='Все'||current===p.room)
 $('#gallery').innerHTML=list.slice(0,limit).map(p=>'<button class="tile" data-id="'+projects.indexOf(p)+'"><span><img src="'+photo(p.pics[0])+'" alt=""><small>'+p.room+'</small></span><span class="cardLabel">'+p.title+arrow+'</span></button>').join('')
 $('#more').hidden=list.length<=limit
 $('#more').textContent='Показать ещё '+Math.min(6,list.length-limit)
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===current))
}
for(const room of ['Все',...rooms]){
 let b=document.createElement('button')
 b.textContent=room
 b.onclick=()=>{current=room;limit=6;gallery()}
 $('#filters').append(b)
}
$('#more').onclick=()=>{let n=limit;limit+=6;gallery();$$('.tile')[n]?.focus({preventScroll:true});$$('.tile')[n]?.scrollIntoView({block:'start'})}
gallery()
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-id]')
 if(button)showProject(+button.dataset.id)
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
let layout=''
const params=[['Ширина кухни',360,160,1000],['Глубина гарнитура',60,30,120],['Ширина острова',90,40,200]]
$('#dimensions').innerHTML=params.map(([name,value,min,max])=>'<label>'+name+'<input type="number" inputmode="numeric" min="'+min+'" max="'+max+'" required value="'+value+'"> см</label>').join('')
function draw(){
 const inputs=$$('#dimensions input'), bad=inputs.findIndex(el=>!el.validity.valid)
 let [width,depth,island]=inputs.map(el=>el.valueAsNumber),gap=(width-depth-island)/2
 const msg=$('#result'),plan=$('#map')
 layout='';$('#withPlan').disabled=true
 if(bad!==-1||gap<=0){
  plan.hidden=true;plan.style.display='none'
  msg.textContent=bad!==-1?params[bad][0]+' — укажите от '+params[bad][2]+' до '+params[bad][3]+' см целым числом.':'Места для проходов нет. Уменьшите глубину гарнитура или ширину острова.'
  return
 }
 plan.style.display='block';plan.hidden=false
 const scale=456/width,d=depth*scale,g=gap*scale,w=island*scale,x=22+d+g
 const cm=n=>n.toLocaleString('ru')+' см'
 const dim=(a,b,y,n)=>'<path d="M'+a+' '+y+'H'+b+'m-5 -5 5 5-5 5M'+a+' '+y+'l5 -5m-5 5 5 5"/><text class="dim" x="'+(a+b)/2+'" y="'+(y-12)+'">'+cm(n)+'</text>'
 plan.innerHTML='<rect x="22" y="58" width="456" height="213"/><rect x="22" y="58" width="'+d+'" height="213" fill="#cdddbb"/><path d="M22 114h'+d+'M22 215h'+d+'"/><rect x="'+x+'" y="95" width="'+w+'" height="140" rx="3" fill="#dfc09a"/>'+dim(22,478,40,width)+
 '<text transform="translate('+(22+d/2+6)+' 165) rotate(-90)" style="font-size:'+Math.min(17,d*.76)+'px">Гарнитур</text><text transform="translate('+(x+w/2+6)+' 165) rotate(-90)">Остров</text>'+
 (g>76?dim(22+d,x,180,gap)+dim(x+w,478,180,gap):'')
 msg.textContent='Два прохода по '+cm(gap)
 layout='Ширина кухни '+cm(width)+', гарнитур '+cm(depth)+', остров '+cm(island)+', проходы по '+cm(gap)
 $('#withPlan').disabled=false
}
$('#dimensions').oninput=draw;draw()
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
  button.innerHTML='<span>'+name+'</span><b>'+rub(price)+'</b>'
  button.onclick=()=>typeof target==='number'?showProject(target):order(null,'Расчёт стоимости',name+' · '+rub(price),target||['Кухня','Шкаф','Ванная'][i])
  detail.append(button)
 })
 $('#examples').append(detail)
})
