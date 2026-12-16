  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $ = s=>document.querySelector(s), $$ = s=>[...document.querySelectorAll(s)]
const form=$('form'),{client,phone,day,way,comment,website}=form.elements
const statusBox=$('[role=status]'),send=$('form button'),modal=$('dialog'),basket=$('#basket')
const titles = [...goods.map(x=>x[0]),...flavors.map(x=>x[0])]
const N=goods.length, qty=titles.map(()=>0)
const money=n=>n?n.toLocaleString('ru')+' ₽':'Цена по запросу'
const img=(src,alt='')=>`<img src="${src}.webp" alt="${alt}">`
let current=0,limit=8,course=false,items=[],selected=-1,hasOrder=false,lock=false
const controls=(i,label='')=>`<div class="step" data-for="${i}"><button data-i="${i}" data-d="-1" aria-label="Убрать один — ${titles[i]}">−</button><b></b><button data-i="${i}" data-d="1" aria-label="Добавить — ${titles[i]}">+</button></div>`+(label?`<button class="buy" data-i="${i}" data-d="1" aria-label="Добавить — ${titles[i]}">${label}</button>`:'')
$('#cats').innerHTML=categories.map((s,i)=>`<button data-cat="${i}">${s}</button>`).join('')
function catalog(){
 const max=+$('#budget').value
 const list=goods.map((g,i)=>i).filter(i=>(!current||goods[i][3].includes(String(current)))&&(!max||goods[i][1]&&goods[i][1]<=max))
 $$('[data-cat]').forEach((el,i)=>el.setAttribute('aria-pressed',i===current))
 $('#cards').innerHTML=list.slice(0,limit).map(i=>{
  const [name,price,images,cat,desc,tip]=goods[i]
  return `<article><button class="preview" data-open="${i}"><span class="cover">${img(images[0])}<span class="zoom" aria-hidden="true">↗</span></span><span class="name">${name}</span></button><p>${tip}</p><div class="cost"><strong>${money(price)}</strong><div class="slot">${controls(i,'В заказ')}</div></div></article>`
 }).join('')
 $('.toMix').hidden=current!==1
 $('#empty').hidden=!!list.length
 $('#more').hidden=list.length<=limit
 $('#more').textContent='Показать ещё '+Math.min(8,list.length-limit)+' ↓'
 render()
}
function filters(){limit=8;catalog()}
$('#budget').onchange=filters
$('#more').onclick=()=>{
 const next=limit
 limit+=8;catalog()
 $$('.preview')[next]?.focus({preventScroll:true})
}
function openItem(i,slide=0){
 selected=i
 const [name,price,images,cat,desc]=goods[i]
 $('#productName').textContent=name
 $('#price').textContent=money(price)
 $('#kind').textContent=categories[cat[0]]
 $('#desc').textContent=desc
 $('#photo').innerHTML=img(images[slide],name)+(images.length>1?`<div class="thumbs">${images.map((x,j)=>`<button data-photo="${j}" aria-label="Фото ${j+1}" aria-pressed="${j===slide}">${img(x)}</button>`).join('')}</div>`:'')
 $('#choose').innerHTML=controls(i,'Добавить в заказ')
 render();modal.showModal();modal.scrollTop=0
}
$('.close').onclick=()=>modal.close()
$('.go').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
const taste=(f,i)=>`<div class="row taste"><div><strong><span style="background:${f[2]}"></span>${f[0]}</strong>${f[1]?'<br>'+f[1]:''}</div>${controls(i+N)}</div>`
$('#flavors').innerHTML=flavors.map(taste).slice(0,3).join('')
$('#classic').innerHTML=flavors.map(taste).slice(3).join('')
$('#related').innerHTML=[0,2,goods.findIndex(x=>x[0]==='Морошковая карамель')].map(i=>`<button class="row" data-open="${i}">${goods[i][0]}<span>${money(goods[i][1])} ↗</span></button>`).join('')
const classicCount=()=>qty.slice(N+3).reduce((a,b)=>a+b,0)
$('.toMix').onclick=()=>{$('#other').open=true}
$('#other').ontoggle=()=>{$('#sampleSet').hidden=$('#other').open}
function displayBox(){
 let icons='',n=0
 flavors.forEach(([name,desc,color],j)=>{
   let v=qty[N+j]
   if(!v)return
   icons+=`<i style="--c:${color}"></i>`.repeat(Math.min(v,Math.max(0,12-n)))
   n+=v
 })
 $('#box').innerHTML=icons+(n>12?`<span>+ ${n-12}</span>`:'<i class="ghost"></i>'.repeat(Math.max(0,6-n)))
 $('#count').textContent=n?'Макарон в наборе — '+n:'Выберите вкусы'
 $('.clear').disabled=!n
 $('#sampleSet').disabled=qty.slice(N,N+3).every(x=>x===2)
}
function basketPosition(){
 basket.hidden=!hasOrder||$('#order').getBoundingClientRect().top<innerHeight-60||modal.open
}
window.addEventListener('scroll',basketPosition,{passive:true})
window.addEventListener('resize',basketPosition)
modal.onclose=basketPosition
function render(){
 items=[]
 let sum=0,unknown=false,custom=0,units=0,rows=''
 qty.forEach((v,i)=>{
   if(!v)return
   const cost=i<N?goods[i][1]:i>=N+3?220:0
   if(i<N){units+=v;sum+=cost*v;if(!cost)unknown=true}
   else {custom+=v;sum+=cost*v}
   const name=(i<N?'':'Макарон · ')+titles[i]
   items.push(name+' × '+v)
   rows+=`<div class="row lineitem"><span>${name}<small>${cost?money(cost*v):'По запросу'}</small></span>${controls(i)}</div>`
 })
 if(course){
  items.push('Запрос на мастер-класс')
  rows+='<div class="row lineitem">Мастер-класс по шоколаду<button class="drop" aria-label="Убрать мастер-класс">×</button></div>'
 }
 $('#classRow').hidden=!course
 $('#people').disabled=!course
 way.closest('label').hidden=course&&items.length===1
 const extra=unknown||qty.slice(N,N+3).some(Boolean)||course
 const classic=classicCount()
 $('#amount').textContent=classic?'Классика · '+classic+' шт. на '+money(classic*220)+(classic<6?' · минимум 6 шт.':''):''
 $('#sampleSet').hidden=$('#other').open
 if(classic>0&&classic<6)rows+='<a href="#other" class="warn">Добавьте ещё '+(6-classic)+' шт. в классический набор</a>'
 $('#summary').innerHTML=rows||'Выберите подарок или опишите заказ в пожеланиях.'
 $('#total').textContent=[sum?(extra?'По указанным ценам ':'Сумма ')+money(sum):'',extra?'Итог согласуем после уточнения заказа':'',!way.closest('label').hidden&&way.value==='Доставка'?'Доставка рассчитывается отдельно':''].filter(Boolean).join('. ')
 hasOrder=!!items.length
 basket.firstElementChild.textContent=classic&&classic<6?'Классика · '+classic+' из 6':units?'В заказе · '+units+(custom?' + набор':''):custom?'Макарон · '+custom:'Мастер-класс'
 basket.querySelector('strong').textContent=sum?money(sum)+(extra?' +':''):''
 $('#detail .go').hidden=!hasOrder
 $$('.step').forEach(el=>{
  const v=qty[+el.dataset.for]
  el.querySelector('b').textContent=v
  el.firstElementChild.disabled=!v
  el.lastElementChild.disabled=v>=99
  const buy=el.nextElementSibling
  if(buy?.matches('.buy')){buy.hidden=!!v;el.hidden=!v}
 })
 displayBox();basketPosition()
}
function nav(on){$('.toggle').setAttribute('aria-expanded',on);$('#nav').classList.toggle('show',on)}
$('.toggle').onclick=()=>nav(!$('#nav').classList.contains('show'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)})
document.addEventListener('click',e=>{
 if(!e.target.closest('.toggle'))nav(false)
 const b=e.target.closest('button')
 if(e.target.closest('.warn'))$('#other').open=true
 if(!b||lock)return
 const {cat,open,i,d,photo}=b.dataset
 if(cat!=null){current=+cat;filters();return}
 if(open!=null){openItem(+open,Number(b.dataset.slide||0));return}
 if(photo!=null){
  $('#photo>img').src=goods[selected][2][photo]+'.webp'
  $$('[data-photo]').forEach(x=>x.setAttribute('aria-pressed',x===b))
  return
 }
 const row=b.closest('.lineitem')
 if(i!=null)qty[i]=Math.max(0,Math.min(99,qty[i]+Number(d)))
 else if(b.matches('.clear'))qty.fill(0,N)
 else if(b.id==='sampleSet')qty.fill(2,N,N+3)
 else if(b.id==='learn')course=true
 else if(b.matches('.drop')){course=false;$('#people').value=''}
 else return
 statusBox.textContent=''
 render()
 if(b.id==='learn'){location.hash='order';$('#order').scrollIntoView()}
 if(row&&qty[i])$('#summary [data-i="'+i+'"][data-d="'+d+'"]').focus({preventScroll:true})
})
day.min=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'})
way.onchange=render
catalog()
form.oninput=()=>{client.setCustomValidity('');phone.setCustomValidity('');statusBox.textContent=''}
form.onsubmit=async e=>{
e.preventDefault()
if(send.disabled||website.value)return
if(!client.value.trim())client.setCustomValidity('Введите имя')
if(!/^[+\d ()-]+$/.test(phone.value)||!/^([78])?\d{10}$/.test(phone.value.replace(/\D/g,'')))phone.setCustomValidity('Проверьте номер телефона')
if(!form.reportValidity())return
if(classicCount()&&classicCount()<6){$('#other').open=true;statusBox.innerHTML='<a href="#other">Выберите минимум 6 классических макарон</a>';return}
if(!items.length&&!comment.value.trim()){statusBox.textContent='Выберите подарок или напишите пожелания.';return}
const clean=s=>s.trim().replace(/\s+/g,' ')
const data={site:location.hostname,name:clean(client.value),phone:clean(phone.value),website:'',details:['Макет bonmacaron51',...items,$('#total').textContent,day.value,way.closest('label').hidden?'':way.value,course&&$('#people').value?'Участников '+$('#people').value:''].filter(Boolean).join(', '),comment:clean(comment.value)}
send.disabled=lock=true;document.querySelector('main').inert=true;statusBox.textContent='Отправляем…'
try{
let r=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(30000)})
if(!r.ok||!(await r.json()).ok)throw Error()
statusBox.textContent='Спасибо, заявка принята!'
form.reset();course=false;qty.fill(0);render()
}catch{statusBox.innerHTML='Не удалось отправить. Попробуйте снова или <a href="#faq">свяжитесь с Заирой</a>.'}
finally{document.querySelector('main').inert=false;send.disabled=lock=false;statusBox.scrollIntoView({block:'center'})}
}
