const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const menu=$('#menu')
function toggle(on){
 menu.setAttribute('aria-expanded',on)
 $('#links').classList.toggle('open',on)
}
menu.onclick=()=>toggle(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const EDITED='orexbuket:edited'
const base=window.SITE
let site=structuredClone(base)
// Правки демо живут в браузере, фотографии в той же базе
const photos=new Map()
const store={
 open(){return this.ready??=new Promise((ok,no)=>{
  const q=indexedDB.open('orexbuket-master',1)
  q.onupgradeneeded=()=>{q.result.createObjectStore('site');q.result.createObjectStore('photos')}
  q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)
 })},
 async run(name,mode,work){
  const base=await this.open()
  return new Promise((ok,no)=>{
   const tx=base.transaction(name,mode),q=work(tx.objectStore(name))
   tx.oncomplete=()=>ok(q?.result);tx.onerror=tx.onabort=()=>no(tx.error)
  })
 },
 get(key){return this.run('site','readonly',s=>s.get(key))},
 set(key,value){return this.run('site','readwrite',s=>s.put(value,key))},
 async loadPhotos(){
  const keys=await this.run('photos','readonly',s=>s.getAllKeys()),blobs=await this.run('photos','readonly',s=>s.getAll())
  keys.forEach((k,i)=>{if(!photos.has(k))photos.set(k,{blob:blobs[i],url:URL.createObjectURL(blobs[i])})})
 },
 async addPhoto(id,blob){
  await this.run('photos','readwrite',s=>s.put(blob,id))
  photos.set(id,{blob,url:URL.createObjectURL(blob)})
 }
}
const complete=data=>({...structuredClone(base),...data})
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const pic=k=>!k?'mark.svg':k.startsWith('up:')?photos.get(k)?.url||'mark.svg':'img/'+k+'.webp'
const link=url=>/^https:\/\/[^\s"<>]+$/i.test(url||'')
const gift=id=>site.gifts.find(g=>g.id===Number(id))
// Тексты, которые появляются по ходу заказа
const phrases={
 all:['Кнопка со всеми подарками','Все'],
 more:['Кнопка под каталогом','Показать ещё {число}'],
 same:['Состав как на фото','Как на фото — {цена}. Можно вписать свои продукты.'],
 other:['Состав с заменами','Фото для примера. Цену с заменами уточним до сборки.'],
 when:['До выбора времени','Укажите желаемое время. Мастер подтвердит его отдельно.'],
 buy:['После выбора времени','Закупка в {закупка}. Раньше {выдача} забрать не получится.'],
 soon:['Слишком близкое время','До выдачи нужно больше {срок}. Выберите время позже.'],
 closed:['Закрытая дата','На эту дату заказы закрыты. Выберите другой день.'],
 own:['Название сборки из продуктов заказчика','Сборка из продуктов заказчика'],
 ownTime:['Время для сборки из продуктов заказчика','Согласуем время передачи продуктов отдельно.'],
 deal:['Цена по договорённости','По договорённости']
}
const say=(key,values={})=>(site.texts['say.'+key]??phrases[key][1]).replace(/\{([а-яё]+)\}/g,(m,k)=>values[k]??m)
const readText=el=>[...el.childNodes].map(n=>n.nodeName==='BR'?'\n':n.textContent).join('').replace(/[ \t]*\n[ \t]*/g,'\n').trim()
function writeText(el,text){
 const now=text.split('\n').flatMap((line,i)=>i?[document.createElement('br'),line]:[line])
 el.replaceChildren(...now)
}
const words={}
$$('[data-t]').forEach(el=>{words[el.dataset.t]??=readText(el)})
const wording=key=>site.texts[key]??words[key]
const money=n=>n.toLocaleString('ru-RU').replace(/(\d)(?=\d{3}$)/,'$1 ')+' ₽'
const cost=g=>(g.from?'от ':'')+money(g.price)
const key='orexbuket:saved:v1'
let liked=new Set()
try{
 const ids=JSON.parse(localStorage.getItem(key)||'[]')
 liked=new Set(ids.filter(Number.isInteger))
}catch{}
const heart='<svg aria-hidden="true"><use href="#heart"/></svg>'
let shown,filter='',all=false,onlySaved=false
const more=$('#more'), saved=$('#saved')
function paintHeart(btn,g){
 const on=liked.has(g.id)
 btn.setAttribute('aria-pressed',String(on))
 btn.setAttribute('aria-label',(on?'Убрать из избранного · ':'В избранное · ')+g.title)
}
function updateSaved(){
 saved.querySelector('span').textContent=site.gifts.filter(g=>!g.hidden&&liked.has(g.id)).length
 saved.setAttribute('aria-pressed',String(onlySaved))
}
function favorite(g){
 if(liked.has(g.id))liked.delete(g.id)
 else liked.add(g.id)
 try{localStorage.setItem(key,JSON.stringify([...liked]))}catch{}
 updateSaved()
 const btn=$('.heart[data-id="'+g.id+'"]')
 if(btn)paintHeart(btn,g)
 paintHeart($('#wish'),g)
 if(onlySaved){
  const pos=$$('#grid .heart').indexOf(btn)
  render()
  if(!$('#detail').open)($$('#grid .heart')[pos]||$$('#grid .heart').at(-1)||$('#browse')).focus({preventScroll:true})
 }
}
function paintFilters(){
 const used=site.categories.filter(c=>site.gifts.some(g=>!g.hidden&&g.cats.includes(c)))
 if(!used.includes(filter))filter=''
 $('#filters').replaceChildren(...['',...used].map(title=>{
  const node=document.createElement('button')
  node.textContent=title||say('all')
  node.dataset.cat=title
  node.onclick=()=>{filter=title;all=false;onlySaved=false;render()}
  return node
 }))
}
function render(){
 updateSaved()
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',!onlySaved&&b.dataset.cat===filter))
 const items=site.gifts.filter(g=>!g.hidden&&(onlySaved?liked.has(g.id):!filter||g.cats.includes(filter)))
 items.sort((a,b)=>(a.price-b.price)*Number($('#sort').value))
 const limit=all||onlySaved?items.length:8
 const html=items.slice(0,limit).map(g=>`<article class="gift">
 <button class="card" data-product="${g.id}">
 <span class="thumb"><img src="${esc(pic(g.images[0]))}" alt="" loading="lazy"><strong>${cost(g)}</strong></span>
 <b>${esc(g.title)}</b><span class="ingredients">${esc(g.note)}</span>
 <svg class="openIcon" aria-hidden="true"><use href="#arrow"/></svg>
 </button><button class="heart" data-id="${g.id}">${heart}</button></article>`).join('')
 if(html!==shown)$('#grid').innerHTML=shown=html
 $$('#grid .heart').forEach(btn=>{
  const g=gift(btn.dataset.id)
  paintHeart(btn,g)
  btn.onclick=()=>favorite(g)
 })
 $('#empty').hidden=!onlySaved||!!items.length
 more.hidden=items.length<=limit
 more.textContent=say('more',{число:items.length-limit})
}
saved.onclick=()=>{onlySaved=!onlySaved;render()}
$('#browse').onclick=()=>{$('#filters button').click();$('#filters button').focus()}
$('#sort').onchange=render
more.onclick=()=>{all=true;render();$$('.card')[8]?.focus({preventScroll:true})}
const detail=$('#detail'),order=$('#order'),form=$('#request'),fields=form.elements
let choice,origin,waiting=false
for(const d of [detail,order]){
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{
  const r=d.getBoundingClientRect()
  if(e.target===d&&!waiting&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
 }
}
function show(g){
 choice=g
 $('#productTitle').textContent=g.title
 $('#price').textContent=cost(g)
 $('#desc').textContent=g.text
 paintHeart($('#wish'),g)
 $('#wish').onclick=()=>favorite(g)
 $('#change').hidden=!site.recipes.some(r=>r.gift===g.id)||!site.sections.find(s=>s.id==='mix').on
 const gallery=$('#gallery')
 gallery.innerHTML='<img id="mainImg" alt="">'+(g.images.length>1?'<div>'+g.images.map((k,i)=>`<button aria-label="Фото ${i+1}"><img src="${esc(pic(k))}" alt=""></button>`).join('')+'</div>':'')
 function display(i){
  $('#mainImg').src=pic(g.images[i])
  $('#mainImg').alt=g.title+' · фото '+(i+1)
  $$('#gallery button').forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i))
 }
 $$('#gallery button').forEach((btn,i)=>btn.onclick=()=>display(i))
 display(0)
 detail.showModal()
 detail.scrollTop=0
}
document.addEventListener('click',e=>{
 const card=e.target.closest('[data-product]')
 if(card)show(gift(card.dataset.product))
})
$('#change').onclick=()=>{
 detail.close()
 selectRecipe(site.recipes.findIndex(r=>r.gift===choice.id))
}
function paintZones(){
 const chosen=fields.zone.value||0
 fields.zone.replaceChildren(...site.zones.map((z,i)=>new Option(z.name+(z.fee?' + '+money(z.fee):''),i)))
 fields.zone.value=site.zones[chosen]?chosen:0
 $('#zones').innerHTML=site.zones.filter(z=>!z.pickup).map(z=>`<div><span>${esc(z.name)}</span><b>${z.fee?money(z.fee):'бесплатно'}</b></div>`).join('')
}
function shipping(){
 const {name:district,fee,pickup}=site.zones[fields.zone.value]
 $('#address').hidden=pickup
 fields.address.disabled=pickup
 fields.address.required=!pickup
 const total=choice.price?(choice.from?'От ':'')+money(choice.price+fee):(fee?'Доставка '+money(fee)+' + стоимость сборки':say('deal'))
 $('#total').textContent=(choice.price?'Итого · ':'')+total
 return [district,fee,total,pickup]
}
fields.zone.onchange=shipping
function perm(){return new Date(Date.now()+5*3600000).toISOString().slice(0,10)}
function dateText(date){return date.split('-').reverse().join('.')}
function span(n){
 if(n===90)return 'полутора часов'
 const h=Math.floor(n/60),m=n%60
 return [h?h+(h%10===1&&h%100!==11?' часа':' часов'):'',m?m+' минут':''].filter(Boolean).join(' ')
}
const before=time=>Number(time.slice(0,2))*60+Number(time.slice(3))<site.lead
function schedule(){
 const day=fields.date.value,time=fields.time.value
 const timestamp=Date.parse(day+'T'+time+':00+05:00')
 const start=timestamp-site.lead*60000
 const problem=site.closed.includes(day)?say('closed'):start<=Date.now()?say('soon',{срок:span(site.lead)}):''
 const clock=isNaN(start)?'':new Date(start+18000000).toISOString().slice(11,16)
 const message=problem||(clock?(origin==='own'?say('ownTime'):say('buy',{закупка:clock+(before(time)?' накануне':''),выдача:time})):say('when'))
 $('#when').textContent=message
 $('#when').classList.toggle('bad',!!problem)
 fields.time.setCustomValidity(problem)
 return clock
}
form.oninput=()=>{fields.name.setCustomValidity('');fields.phone.setCustomValidity('');fields.address.setCustomValidity('');schedule()}
function begin(g,source){
 detail.close()
 origin=source
 choice=g
 $('#chosen').textContent=g.title+(g.price?' · '+cost(g):'')
 $('#back').textContent=source==='item'?'К составу подарка':source==='own'?'К условиям':'Изменить состав'
 fields.date.min=perm()
 $('#error').textContent=''
 schedule()
 shipping()
 order.showModal()
 order.scrollTop=0
}
$('#pick').onclick=()=>begin(choice,'item')
$('#back').onclick=()=>{order.close();if(origin==='item')show(choice)}
const snacks=$$('#snacks input')
let active=0,drafts={}
function priceMix(){
 const recipe=site.recipes[active], g=gift(recipe.gift)
 const same=snacks.every((el,i)=>el.value.trim()===recipe.defaults[i])
 $('#resetMix').hidden=same
 $('#quote').textContent=same?say('same',{цена:cost(g)}):say('other')
 return same
}
function selectRecipe(index){
 if(index<0)return
 drafts[active]=snacks.map(el=>el.value)
 paintRecipe(index)
}
function paintRecipe(index){
 active=site.recipes[index]?index:0
 const r=site.recipes[active]
 $('.recipes').replaceChildren(...site.recipes.map((x,i)=>{
  const tab=document.createElement('button')
  tab.textContent=x.label
  tab.setAttribute('aria-pressed',String(i===active))
  tab.onclick=()=>{selectRecipe(i);$$('.recipes button')[i].focus({preventScroll:true})}
  return tab
 }))
 if(!r)return
 const g=gift(r.gift)
 $('#sample').src=pic(g.images[0])
 $('#sample').alt=g.title
 $('.mixHead .script').textContent=r.script
 writeText($('#caption'),r.caption)
 $('#story').textContent=r.story
 snacks.forEach((el,i)=>{
  el.value=(drafts[active]||r.defaults)[i]
  el.setCustomValidity('')
 })
 priceMix()
}
snacks.forEach(el=>el.oninput=()=>{el.setCustomValidity('');priceMix()})
$('#resetMix').onclick=()=>{
 snacks.forEach((el,i)=>{el.value=site.recipes[active].defaults[i];el.setCustomValidity('')})
 priceMix()
 snacks[0].focus({preventScroll:true})
}
$('#example').onclick=()=>show(gift(site.recipes[active].gift))
$('#custom').onclick=()=>{
 const blank=snacks.find(i=>!i.value.trim())
 if(blank){blank.setCustomValidity('Впишите любимый продукт');blank.reportValidity();return}
 const same=priceMix(),g=gift(site.recipes[active].gift)
 const title=(same?g.title:'По образцу «'+g.title+'»')+' · '+snacks.map(i=>i.value.trim()).join(', ')
 begin({title,price:same?g.price:0,from:g.from},'mix')
}
let current=0
function review(step){
 const reviews=site.reviews
 if(!reviews.length)return
 current=(Math.min(current,reviews.length-1)+step+reviews.length)%reviews.length
 const {name,date,text:quote}=reviews[current]
 $('#num').textContent=(current+1)+' / '+reviews.length
 $('blockquote p').textContent='«'+quote+'»'
 $('blockquote cite').textContent=name
 $('blockquote small').textContent=date
}
$('#prev').onclick=()=>review(-1)
$('#next').onclick=()=>review(1)
let start
$('blockquote').addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
$('blockquote').addEventListener('touchend',e=>{
 if(!start)return
 const dx=e.changedTouches[0].clientX-start.clientX
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY)*2)review(dx<0?1:-1)
 start=null
},{passive:true})
$('#own').onclick=()=>begin({title:say('own'),price:0},'own')
const LEAD_URL='https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec'
const submit=form.querySelector('[type=submit]')
const clean=s=>s.trim().replace(/\s*[\r\n]+\s*/g,' · ')
form.onsubmit=async e=>{
 e.preventDefault()
 if(waiting)return
 if(window.masterMode)return masterNote('В режиме мастера заявки не отправляются. Проверить форму можно на обычной странице.')
 const name=fields.name.value.trim(),phone=fields.phone.value.trim(),digits=phone.replace(/\D/g,'')
 const [district,fee,total,pickup]=shipping(),clock=schedule()
 if(!/[а-яёa-z]/i.test(name))fields.name.setCustomValidity('Укажите имя')
 if(!/^[+\d\s()–-]+$/.test(phone)||!/^([78])?\d{10}$/.test(digits))fields.phone.setCustomValidity('Проверьте номер телефона')
 if(!pickup&&!fields.address.value.trim())fields.address.setCustomValidity('Укажите адрес')
 if(!form.reportValidity())return
 const details=['Макет orexbuket',choice.title,dateText(fields.date.value)+' к '+fields.time.value+' (Пермь)',origin==='own'?'':('Закупка '+clock+(before(fields.time.value)?' накануне':'')),district,pickup?'':((choice.price?'Доставка '+(fee?money(fee):'бесплатно')+' · ':'')+fields.address.value.trim()),choice.price?'Итого '+total:total].filter(Boolean).join(', ')
 const data={site:location.hostname,name,phone,details:clean(details),comment:clean(fields.comment.value),website:fields.website.value}
 waiting=true
 $('#error').textContent=''
 submit.textContent='Отправляем…'
 const controls=[...form.elements,order.querySelector('.close')].filter(el=>!el.disabled)
 controls.forEach(el=>el.disabled=true)
 order.oncancel=e=>e.preventDefault()
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(30000)})
  if(!res.ok||!(await res.json()).ok)throw Error()
  form.hidden=true
  $('#done').hidden=false
  $('#done button').focus()
  form.reset()
  order.scrollTop=0
 }catch{
  $('#error').innerHTML='Отправку подтвердить не удалось. Данные сохранены в форме. Для заказа <a href="'+esc(site.contacts.vk)+'" target="_blank" rel="noopener">откройте группу ВК</a> или <a href="tel:'+dial()+'">позвоните в мастерскую</a>.'
  $('#error').scrollIntoView({block:'nearest'})
 }finally{
  waiting=false
  controls.forEach(el=>el.disabled=false)
  writeText(submit,wording('order.btn'))
  order.oncancel=null
 }
}
$('#done button').onclick=()=>order.close()
order.onclose=()=>{form.hidden=false;$('#done').hidden=true}
// Вся страница собирается из site
const dial=()=>{
 const n=site.contacts.phone.replace(/\D/g,'')
 return '+'+(n.length===11&&n[0]==='8'?'7'+n.slice(1):n)
}
const fonts={Oswald:'Os,Impact,sans-serif',Golos:'G,Arial,sans-serif',Caveat:'C,cursive'}
const light=hex=>[1,3,5].reduce((sum,i,j)=>{
 const v=parseInt(hex.slice(i,i+2),16)/255
 return sum+[.2126,.7152,.0722][j]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
},0)
const contrast=hex=>light(hex)>.3?'#1d2723':'#ffffff'
function paintLook(){
 const css=document.documentElement.style,{mint,green,wall,paper,font}=site.look
 css.cssText=''
 if(['mint','green','wall','paper'].some(k=>site.look[k]!==base.look[k])){
  css.setProperty('--mint',mint);css.setProperty('--green',green);css.setProperty('--wall',wall);css.setProperty('--paper',paper)
  css.setProperty('--on-mint',contrast(mint));css.setProperty('--on-green',contrast(green))
  css.setProperty('--wall-light',`color-mix(in srgb,${wall} 72%,white)`)
  css.setProperty('--paint',`color-mix(in srgb,${mint} 68%,${green})`)
  css.setProperty('--tint',`color-mix(in srgb,${mint} 30%,white)`)
  css.setProperty('--hover',`color-mix(in srgb,${mint} 84%,black)`)
 }
 if(font!==base.look.font)css.setProperty('--head',fonts[font]||fonts.Oswald)
 document.body.dataset.head=font
 if(site.images.wall)css.setProperty('--wallpic','url("'+new URL(pic(site.images.wall),location.href)+'")')
}
function paintSections(){
 const foot=$('#contacts')
 $$('.ownSection').forEach(el=>el.remove())
 for(const row of site.sections){
  let el=document.getElementById(row.id)
  if(row.own){
   el=document.createElement('section')
   el.id=row.id;el.className='wrap section ownSection'+(row.image?'':' plain');el.dataset.section=row.id
   el.innerHTML='<div><h2></h2><p></p></div>'
   writeText(el.querySelector('h2'),row.title)
   writeText(el.querySelector('p'),row.text)
   if(row.button&&(link(row.url)||/^#[\w-]+$/.test(row.url))){
    const a=document.createElement('a')
    a.className='btn dark';a.href=row.url;a.textContent=row.button
    if(link(row.url)){a.target='_blank';a.rel='noopener'}
    el.firstChild.append(a)
   }
   if(row.image){const im=new Image;im.src=pic(row.image);im.alt=row.title;im.loading='lazy';el.append(im)}
  }
  el.hidden=!row.on||row.id==='mix'&&!site.recipes.length||row.id==='reviews'&&!site.reviews.length
  foot.before(el)
  const a=$('#links a[href="#'+row.id+'"]')
  if(a){a.hidden=el.hidden;$('#links a[href="#contacts"]').before(a)}
 }
 $$('.actions a').forEach(a=>{a.hidden=$(a.getAttribute('href')).hidden})
 $('#strip').hidden=!!site.stripOff
}
function paintContacts(){
 const c=site.contacts
 $$('a[href^="tel:"]').forEach(a=>{a.href='tel:'+dial();a.setAttribute('aria-label','Позвонить '+c.phone)})
 $$('.num').forEach(el=>{el.textContent=c.phone})
 for(const [sel,url] of [['.vk,.reach a[href*="vk."],.reach .vkLink',c.vk],['.map',c.map],['#reviewsLink',c.reviews]])$$(sel).forEach(a=>{
  if(a.closest('.reach'))a.classList.add('vkLink')
  a.hidden=!link(url)
  if(link(url))a.href=url
 })
 $$('.reach .extra').forEach(a=>a.remove())
 for(const x of c.links)if(link(x.url)){
  const a=document.createElement('a')
  a.className='btn outline extra';a.href=x.url;a.target='_blank';a.rel='noopener';a.textContent=x.name
  $('.reach').append(a)
 }
}
// Знак перекрашивается вместе с палитрой
let markSource
function tintedMark(){
 if(site.look.mint===base.look.mint)return 'mark.svg'
 if(markSource)return 'data:image/svg+xml,'+encodeURIComponent(markSource.replace(/#[0-9a-f]{6}/gi,site.look.mint))
 fetch('mark.svg').then(r=>r.text()).then(t=>{markSource=t;paint()}).catch(()=>{})
 return 'mark.svg'
}
function paint(){
 document.title=site.title
 $$('[data-t]').forEach(el=>{
  const text=wording(el.dataset.t)
  if(readText(el)!==text)writeText(el,text)
  el.classList.toggle('blank',!text)
 })
 $('#banner').hidden=!site.banner
 $('#banner').textContent=site.banner
 const im=site.images,logo=im.logo?pic(im.logo):tintedMark()
 $$('[data-img=logo]').forEach(el=>{el.src=logo})
 $('link[rel=icon]').href=logo
 $('#heroPhoto').hidden=!im.hero
 $('.crate').style.display=im.hero?'none':''
 if(im.hero)$('#heroPhoto').src=pic(im.hero)
 for(const k of ['reviews','shop'])$('[data-img='+k+']').src=pic(im[k])
 const g=gift(site.heroGift),tag=$('.tag')
 tag.dataset.product=g.id
 tag.querySelector('span').textContent=g.title
 tag.querySelector('strong').textContent=cost(g)
 tag.setAttribute('aria-label',g.title+', '+cost(g)+', посмотреть состав')
 paintLook();paintSections();paintContacts();paintFilters();paintZones();render();paintRecipe(active);review(0)
}
function openMaster(){
 if(window.masterMode||location.hash!=='#master')return
 window.masterMode=true
 const css=document.createElement('link'),js=document.createElement('script')
 css.rel='stylesheet';css.href='master.css?v=3';js.src='master.js?v=3'
 js.onerror=()=>{window.masterMode=false}
 document.head.append(css,js)
}
async function boot(){
 let edited=false
 try{edited=!!localStorage.getItem(EDITED)}catch{}
 if(edited)try{
  const own=await store.get('published')
  if(own){await store.loadPhotos();site=complete(own)}
 }catch{}
 try{paint()}catch(e){console.error(e);site=structuredClone(base);paint()}
 openMaster()
}
window.addEventListener('hashchange',openMaster)
boot()
