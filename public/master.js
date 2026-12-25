// Режим мастера. Меняет site, страницу перерисовывает paint() из app.js.
{
const PAGE={gifts:'#catalog',gift:'#catalog',cats:'#catalog',mix:'#mix',delivery:'#delivery',reviews:'#reviews',contacts:'#contacts'}
const undo=[]
let last=JSON.stringify(site),burst=0,dirty=false,editing=true,view='home',arg=null,bubble=null,paintSoon=0,typing=null
const svg=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
const ICON={up:'M12 20V5m-7 7 7-7 7 7',down:'M12 4v15m-7-7 7 7 7-7',del:'M5 7h14M10 7V4h4v3m3 0-1 13H8L7 7',back:'M20 12H5m7-7-7 7 7 7',x:'M5 5l14 14M19 5 5 19',undo:'M9 7H4V2m0 5c3-4 9-5 13-2s4 9 0 13-9 3-12 0',menu:'M4 6h16M4 12h16M4 18h16',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm7 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0',hidden:'M3 3l18 18M6 7c-3 2-4 5-4 5s4 7 10 7c2 0 4-1 5-2M10 5c7-1 12 7 12 7l-2 3',go:'m9 5 7 7-7 7'}
function el(tag,props={},...kids){
 const node=document.createElement(tag)
 for(const [k,v] of Object.entries(props)){
  if(k==='html')node.innerHTML=v
  else if(k==='class')node.className=v
  else if(k.startsWith('on')||k in node)node[k]=v
  else node.setAttribute(k,v)
 }
 node.append(...kids.flat().filter(k=>k!=null&&k!==false))
 return node
}
const icon=(name,label,onclick,extra={})=>el('button',{type:'button',class:'mIcon',title:label,'aria-label':label,html:svg(ICON[name]),onclick,...extra})
const button=(text,onclick,cls='')=>el('button',{type:'button',class:'mBtn '+cls,textContent:text,onclick})
const note=text=>el('p',{class:'mNote',textContent:text})

/* Каркас */
const toast=el('div',{id:'mToast',role:'status'}),status=el('span',{id:'mStatus',role:'status'})
const panelTitle=el('h2'),body=el('div',{class:'mBody'}),back=icon('back','Назад',()=>go(view==='gift'?'gifts':'home'))
const panel=el('aside',{id:'mPanel','aria-label':'Режим мастера'},el('div',{class:'mHead'},back,panelTitle,icon('x','Закрыть панель',()=>openPanel(false))),body)
const menuBtn=el('button',{type:'button',class:'mBtn',html:svg(ICON.menu)+'<span>Разделы</span>',onclick:()=>{const on=panel.hidden;if(on)go('home');else openPanel(false)}})
const modeBtn=el('button',{type:'button',class:'mBtn',onclick:()=>setEditing(!editing)})
const undoBtn=icon('undo','Отменить последнюю правку',back1)
const saveBtn=button('Сохранить',save,'mMain')
const bar=el('div',{id:'mBar'},menuBtn,modeBtn,undoBtn,status,saveBtn,el('button',{type:'button',class:'mBtn mExit','aria-label':'Выйти',html:svg(ICON.x)+'<span>Выйти</span>',onclick:leave}))
const picker=el('dialog',{id:'mPicker','aria-label':'Выбор фотографии'})
document.body.append(bar,panel,toast,picker)
let toastTimer
function say2(text){
 toast.textContent=text;toast.classList.add('on')
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('on'),5200)
}
window.masterNote=say2

/* Правки, черновик, отмена */
function refresh(){
 clearTimeout(paintSoon)
 paintSoon=0
 try{paint()}catch(e){console.error(e)}
}
function state(){
 status.textContent=dirty?'Есть несохранённые правки':'Всё сохранено'
 saveBtn.disabled=!dirty
 undoBtn.disabled=!undo.length
}
function settle(){
 clearTimeout(burst);burst=0
 last=JSON.stringify(site)
 store.set('draft',dirty?JSON.parse(last):null).catch(()=>say2('Браузер не даёт хранить черновик. Проверьте, что это не приватное окно.'))
}
function change(work,redraw){
 if(burst&&(redraw||document.activeElement!==typing))settle()
 typing=document.activeElement
 if(!burst){undo.push(last);if(undo.length>80)undo.shift()}
 clearTimeout(burst)
 work()
 dirty=true
 burst=setTimeout(settle,600)
 if(redraw){settle();refresh();draw()}
 else if(!paintSoon)paintSoon=setTimeout(refresh,120)
 state()
}
function back1(){
 if(burst)settle()
 if(!undo.length)return
 site=JSON.parse(undo.pop())
 dirty=true
 settle();closeBubble();refresh()
 if(view==='gift'&&!gift(arg))go('gifts',null,false);else draw()
 state()
}
const isInt=(n,min=0)=>Number.isInteger(n)&&n>=min&&n<=1000000
const okLink=u=>link(u)||site.sections.some(s=>'#'+s.id===u)||u==='#contacts'
function problem(){
 for(const g of site.gifts){
  const name='«'+(g.title.trim()||'Подарок без названия')+'»'
  if(!g.title.trim())return ['Впишите название подарка','gift',g.id]
  if(!isInt(g.price,1))return ['Укажите цену в карточке '+name,'gift',g.id]
  if(!g.images.length)return ['Добавьте фото в карточку '+name,'gift',g.id]
 }
 if(!site.gifts.some(g=>!g.hidden))return ['В каталоге нужен хотя бы один видимый подарок','gifts']
 for(const [i,r] of site.recipes.entries())if(!r.label.trim()||r.defaults.some(x=>!x.trim()))return ['В примере нужны название и три вкуса','mix',i]
 if(site.zones.some(z=>!z.name.trim()||!isInt(z.fee)))return ['Проверьте названия и цены доставки','delivery']
 if(site.reviews.some(r=>!r.name.trim()||!r.text.trim()))return ['Впишите имя и текст отзыва','reviews']
 const c=site.contacts
 if(!/^[78]\d{10}$/.test(c.phone.replace(/\D/g,'')))return ['Проверьте номер телефона, нужно 11 цифр','contacts']
 if([c.vk,c.map,c.reviews].some(u=>u&&!link(u))||c.links.some(x=>!x.name.trim()||!link(x.url)))return ['Ссылки должны начинаться с https://','contacts']
 for(const s of site.sections)if(s.own&&(!s.title.trim()||s.button&&!okLink(s.url)))return [s.title.trim()?'Проверьте ссылку кнопки в разделе «'+s.title+'»':'Впишите заголовок своего раздела','sections']
}
async function save(){
 const bad=problem()
 if(bad){go(bad[1],bad[2]??null);say2(bad[0]);return}
 settle()
 saveBtn.disabled=true
 try{
  const history=await store.get('history')||[],before=await store.get('published')||base
  history.unshift({time:Date.now(),site:before})
  await store.set('history',history.slice(0,12))
  await store.set('published',JSON.parse(last))
  localStorage.setItem(EDITED,'1')
  dirty=false
  await store.set('draft',null)
  say2('Сохранено. В демо правки видны только в этом браузере.')
  if(view==='versions')draw()
 }catch(e){console.error(e);say2('Сохранить не получилось. Проверьте свободное место на устройстве и повторите.')}
 state()
}
function leave(){
 if(burst)settle()
 store.run('site','readonly',s=>s.count()).catch(()=>{}).then(()=>{
  history.replaceState(null,'',location.pathname+location.search)
  location.reload()
 })
}
function setEditing(on){
 editing=on
 document.body.classList.toggle('mEditing',on)
 modeBtn.innerHTML=svg(ICON.eye)+'<span>'+(on?'Просмотр':'Править')+'</span>'
 modeBtn.setAttribute('aria-label',on?'Посмотреть глазами покупателя':'Вернуться к правкам')
 closeBubble()
 if(!on)openPanel(false)
 for(const d of [detail,order])if(d.open)d.close()
}
function openPanel(on){
 panel.hidden=!on
 menuBtn.setAttribute('aria-expanded',on)
}
function go(name,value=null,scroll=true){
 closeBubble()
 if(!editing)setEditing(true)
 view=name;arg=value
 openPanel(true)
 draw()
 body.scrollTop=0
 const target=scroll&&PAGE[name]&&$(PAGE[name])
 if(target&&!target.hidden&&innerWidth>740)target.scrollIntoView({block:'start'})
}
function draw(){
 const top=body.scrollTop
 const [title,make]=VIEWS[view]
 panelTitle.textContent=title
 back.hidden=view==='home'
 body.replaceChildren(...[make()].flat().filter(Boolean))
 body.scrollTop=top
}

/* Поля */
function field(label,value,set,{rows,max=600,hint,...rest}={}){
 const input=el(rows?'textarea':'input',{value:value??'',maxLength:max,...(rows?{rows}:{}),...(hint?{'aria-label':label}:{}),...rest})
 input.oninput=()=>change(()=>set(input.value))
 return el('label',{class:'mField'},el('span',{textContent:label}),input,hint&&el('small',{textContent:hint}))
}
function number(label,value,set,opt={}){
 const f=field(label,value,()=>{}, {inputMode:'numeric',max:7,...opt}),input=f.querySelector('input')
 input.oninput=()=>{
  const n=input.value.replace(/\D/g,'')
  if(n!==input.value)input.value=n
  change(()=>set(n===''?-1:Number(n)))
 }
 return f
}
function check(label,value,set){
 const input=el('input',{type:'checkbox',checked:value})
 input.onchange=()=>change(()=>set(input.checked),true)
 return el('label',{class:'mCheck'},input,el('span',{textContent:label}))
}
function select(label,options,value,set){
 const input=el('select',{'aria-label':label},options.map(([v,t])=>new Option(t,v)))
 input.value=String(value)
 input.onchange=()=>change(()=>set(input.value),true)
 return el('label',{class:'mField'},el('span',{textContent:label}),input)
}
function arrows(list,i,remove){
 const swap=j=>change(()=>{[list[i],list[j]]=[list[j],list[i]]},true)
 return el('span',{class:'mTools'},icon('up','Выше',()=>swap(i-1),{disabled:!i}),icon('down','Ниже',()=>swap(i+1),{disabled:i===list.length-1}),remove&&icon('del','Удалить',remove))
}
const drop=(list,i,name)=>()=>{change(()=>list.splice(i,1),true);say2(name+' удалено. Вернуть можно стрелкой отмены.')}
const box=(title,tools,...kids)=>el('div',{class:'mBox'},el('div',{class:'mBoxHead'},el('b',{textContent:title}),tools),...kids)
const giftOptions=()=>site.gifts.map(g=>[g.id,g.title+(g.hidden?' (скрыт)':'')])

/* Фотографии */
async function convert(file){
 let image
 try{image=await createImageBitmap(file)}catch{
  const url=URL.createObjectURL(file)
  try{image=new Image;image.src=url;await image.decode()}catch{throw Error('Файл «'+file.name+'» не открылся. Подойдёт фото JPG, PNG или WebP.')}finally{URL.revokeObjectURL(url)}
 }
 const k=Math.min(1,1600/Math.max(image.width,image.height)),canvas=el('canvas',{width:Math.round(image.width*k),height:Math.round(image.height*k)})
 const pen=canvas.getContext('2d')
 pen.drawImage(image,0,0,canvas.width,canvas.height)
 const make=type=>new Promise(r=>canvas.toBlob(r,type,.85))
 let blob=await make('image/webp')
 if(blob?.type!=='image/webp'){
  pen.globalCompositeOperation='destination-over';pen.fillStyle='#fff';pen.fillRect(0,0,canvas.width,canvas.height)
  blob=await make('image/jpeg')
 }
 const id='up:'+Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,'0')).join('')
 await store.addPhoto(id,blob)
 return id
}
function upload(label,done,multiple=false){
 const input=el('input',{type:'file',accept:'image/*',multiple})
 input.onchange=async()=>{
  const files=[...input.files],ids=[]
  input.value=''
  say2(files.length>1?'Готовлю фотографии…':'Готовлю фото…')
  let trouble=''
  for(const f of files)try{ids.push(await convert(f))}catch(e){trouble=e.message||'Фото не сохранилось. Проверьте свободное место.'}
  if(ids.length)done(ids)
  say2(trouble||(ids.length>1?'Фотографии добавлены':'Фото добавлено'))
 }
 return el('label',{class:'mBtn mMain mUpload'},label,input)
}
function choosePhoto(title,done,reset){
 const all=new Set([...base.gifts,...site.gifts].flatMap(g=>g.images).concat(Object.values(base.images),Object.values(site.images),[...photos.keys()]).filter(Boolean))
 const pick=id=>{picker.close();done(id)}
 picker.replaceChildren(
  el('div',{class:'mHead'},el('h2',{textContent:title}),icon('x','Закрыть',()=>picker.close())),
  el('div',{class:'mRow'},upload('Загрузить своё фото',ids=>pick(ids[0])),reset&&button('Вернуть исходное',()=>pick(null))),
  el('div',{class:'mPhotos'},[...all].map((k,i)=>el('button',{type:'button','aria-label':'Фото '+(i+1),onclick:()=>pick(k)},el('img',{src:pic(k),alt:'',loading:'lazy'})))))
 picker.showModal()
}
const SPOTS={hero:'Главный экран',logo:'Логотип',wall:'Фактура тёмного фона',reviews:'Фото рядом с отзывами',shop:'Фото рядом с адресом'}
const spot=k=>choosePhoto(SPOTS[k],id=>change(()=>{site.images[k]=id??base.images[k]},true),site.images[k]!==base.images[k])

/* Разделы панели */
const thumb=k=>el('img',{class:'mThumb',src:pic(k),alt:'',loading:'lazy'})
function addGift(){
 const id=Math.max(-1,...site.gifts.map(g=>g.id),...base.gifts.map(g=>g.id))+1
 change(()=>site.gifts.unshift({id,title:'',price:-1,from:false,cats:site.categories.includes(filter)?[filter]:[],note:'',text:'',images:[],hidden:false}))
 go('gift',id)
 body.querySelector('input')?.focus()
}
function giftView(){
 const g=gift(arg)
 if(!g)return note('Этого подарка уже нет.')
 const used=[site.heroGift===g.id&&'на первом экране',...site.recipes.filter(r=>r.gift===g.id).map(r=>'в примере «'+r.label+'»')].filter(Boolean)
 return [
  field('Название',g.title,v=>{g.title=v},{max:65}),
  el('div',{class:'mPair'},number('Цена, ₽',g.price<0?'':g.price,v=>{g.price=v}),check('Писать «от»',g.from,v=>{g.from=v})),
  el('div',{class:'mField'},el('span',{textContent:'Фотографии, первая стоит на обложке'}),
   el('div',{class:'mShots'},g.images.map((k,i)=>el('div',{},thumb(k),el('span',{class:'mTools'},
    icon('back','Раньше',()=>change(()=>{[g.images[i-1],g.images[i]]=[g.images[i],g.images[i-1]]},true),{disabled:!i}),
    icon('del','Убрать фото',()=>change(()=>g.images.splice(i,1),true)))))),
   el('div',{class:'mRow'},upload('Добавить фото',ids=>change(()=>g.images.push(...ids),true),true),button('Выбрать с сайта',()=>choosePhoto('Фото для подарка',id=>change(()=>g.images.push(id),true))))),
  field('Коротко под названием',g.note,v=>{g.note=v},{max:70}),
  field('Описание и состав',g.text,v=>{g.text=v},{rows:5,max:900}),
  el('div',{class:'mField'},el('span',{textContent:'Категории'}),el('div',{class:'mTags'},site.categories.map(c=>check(c,g.cats.includes(c),on=>{g.cats=site.categories.filter(x=>x===c?on:g.cats.includes(x))})))),
  check('Скрыть из каталога',g.hidden,v=>{g.hidden=v}),
  el('div',{class:'mRow'},
   button('Сделать копию',()=>{
    const id=Math.max(...site.gifts.map(x=>x.id),...base.gifts.map(x=>x.id))+1
    change(()=>site.gifts.splice(site.gifts.indexOf(g)+1,0,{...structuredClone(g),id,title:(g.title+' (копия)').slice(0,65)}))
    go('gift',id)
   }),
   button('Удалить подарок',()=>{
    if(used.length)return say2('Подарок стоит '+used.join(' и ')+'. Сначала выберите там другой или просто скройте этот из каталога.')
    change(()=>site.gifts.splice(site.gifts.indexOf(g),1));go('gifts')
    say2('Подарок удалён. Вернуть можно стрелкой отмены.')
   },'mDanger'))]
}
const TEXT_GROUPS=[['Шапка и меню',['brand','nav.']],['Первый экран',['hero.','strip.']],['Каталог',['catalog.','empty.','gift.','say.all','say.more']],['Антизефирный отдел',['mix.','say.same','say.other']],['Доставка',['delivery.','address']],['Отзывы',['reviews.']],['Контакты',['contacts.']],['Заявка',['order.','done.','say.']]]
const setText=(key,initial)=>v=>{if(v===initial)delete site.texts[key];else site.texts[key]=v}
const VIEWS={
 home:['Что поменять',()=>[
  note('Нажмите на текст или фото прямо на странице, и рядом откроется правка. Подарки, цены и всё остальное есть в разделах ниже.'),
  el('nav',{class:'mMenu'},[
   ['gifts','Подарки и цены',site.gifts.filter(g=>!g.hidden).length+' в каталоге'],['cats','Категории',site.categories.join(', ')],['mix','Примеры в антизефирном отделе',site.recipes.map(r=>r.label).join(', ')],
   ['delivery','Доставка, время, выходные','Районы, стоимость, закрытые даты'],['reviews','Отзывы',site.reviews.length+' на сайте'],['contacts','Контакты','Телефон, ВК, карта, мессенджеры'],
   ['photos','Фотографии оформления','Главный экран, логотип, фон'],['look','Цвета, шрифт, объявление','Пять готовых сочетаний'],['sections','Разделы страницы','Порядок, скрытие, свои разделы'],['texts','Все тексты списком','Включая форму заявки'],['versions','Версии и файл правок','Вернуть прошлую, скачать']
  ].map(([k,t,d])=>el('button',{type:'button',onclick:()=>go(k)},el('b',{textContent:t}),el('small',{textContent:d}),el('i',{html:svg(ICON.go)})))),
  note('Это демо. Сохранённые правки видны только в этом браузере, покупатели их не увидят. На готовом сайте вход будет по паролю, а правки появятся у всех.')]],
 gifts:['Подарки и цены',()=>[
  button('Добавить подарок',addGift,'mMain mWide'),
  ...site.gifts.map((g,i)=>{
   const price=el('input',{value:g.price<0?'':g.price,inputMode:'numeric',maxLength:7,'aria-label':'Цена, '+g.title})
   price.oninput=()=>{const n=price.value.replace(/\D/g,'');price.value=n;change(()=>{g.price=n===''?-1:Number(n)})}
   return el('div',{class:'mGift'+(g.hidden?' off':'')},
    el('button',{type:'button',class:'mOpen',onclick:()=>go('gift',g.id)},thumb(g.images[0]),el('span',{textContent:g.title||'Без названия'})),
    el('label',{class:'mPrice'},price,'₽'),
    el('span',{class:'mTools'},icon(g.hidden?'hidden':'eye',g.hidden?'Показать в каталоге':'Скрыть из каталога',()=>change(()=>{g.hidden=!g.hidden},true)),...arrows(site.gifts,i).childNodes))
  })]],
 gift:['Карточка подарка',giftView],
 cats:['Категории',()=>[
  note('Пустая категория в каталоге не показывается.'),
  ...site.categories.map((c,i)=>{
   const input=el('input',{value:c,maxLength:28,'aria-label':'Название категории'})
   input.onchange=()=>{
    const v=input.value.trim()
    if(!v||site.categories.some((x,j)=>x===v&&j!==i)){input.value=c;return say2(v?'Такая категория уже есть':'Название не может быть пустым')}
    if(v!==c)change(()=>{site.categories[i]=v;for(const g of site.gifts)g.cats=g.cats.map(x=>x===c?v:x);if(filter===c)filter=v},true)
   }
   return el('div',{class:'mLine'},input,arrows(site.categories,i,()=>{change(()=>{site.categories.splice(i,1);for(const g of site.gifts)g.cats=g.cats.filter(x=>x!==c)},true);say2('Категория убрана, подарки остались.')}))
  }),
  button('Добавить категорию',()=>{
   let name='Новая категория',n=2
   while(site.categories.includes(name))name='Новая категория '+n++
   change(()=>site.categories.push(name),true)
   const inputs=body.querySelectorAll('.mLine input');inputs[inputs.length-1].select()
  },'mWide')]],
 mix:['Примеры состава',()=>[
  ...site.recipes.map((r,i)=>{
   const node=box(r.label||'Пример',arrows(site.recipes,i,()=>{change(()=>{site.recipes.splice(i,1);drafts={}},true);say2('Пример удалён. Вернуть можно стрелкой отмены.')}),
    field('Кнопка',r.label,v=>{r.label=v},{max:24}),
    select('Подарок и фото',giftOptions(),r.gift,v=>{r.gift=Number(v)}),
    field('Надпись над заголовком',r.script,v=>{r.script=v},{max:40}),
    field('Подпись на фото',r.caption,v=>{r.caption=v},{rows:2,max:60}),
    field('История',r.story,v=>{r.story=v},{rows:4,max:260}),
    ...r.defaults.map((d,j)=>field('Вкус '+(j+1),d,v=>{r.defaults[j]=v;drafts={}},{max:44})))
   node.addEventListener('focusin',()=>{if(active!==i)paintRecipe(i)})
   node.dataset.row=i
   return node
  }),
  button('Добавить пример',()=>change(()=>{site.recipes.push({label:'Новый',script:'',gift:site.heroGift,defaults:['','',''],caption:'',story:''});active=site.recipes.length-1},true),'mWide')]],
 delivery:['Доставка и время',()=>[
  box('Подготовка заказа',null,number('Сколько минут нужно до выдачи',site.lead,v=>{site.lead=Math.max(0,Math.min(v,1439))},{max:4,hint:'По этому времени форма считает закупку. Рассказ про полтора часа в разделе доставки меняется отдельно, нажатием на текст.'})),
  box('Когда заказы закрыты',null,
   el('div',{class:'mTags'},site.closed.map((d,i)=>el('button',{type:'button',class:'mChip',textContent:dateText(d)+' ×','aria-label':'Открыть дату '+dateText(d),onclick:()=>change(()=>site.closed.splice(i,1),true)}))),
   (()=>{const day=el('input',{type:'date','aria-label':'Дата'});return el('div',{class:'mRow'},day,button('Закрыть дату',()=>{
    if(!day.value)return say2('Выберите дату')
    if(!site.closed.includes(day.value))change(()=>{site.closed.push(day.value);site.closed.sort()},true)
   }))})()),
  ...site.zones.map((z,i)=>box(z.pickup?'Самовывоз':'Доставка',arrows(site.zones,i,site.zones.length>1?drop(site.zones,i,'Направление'):null),
   field('Название',z.name,v=>{z.name=v},{max:70}),
   !z.pickup&&number('Стоимость, ₽',z.fee<0?'':z.fee,v=>{z.fee=v},{hint:'0 означает бесплатно'}),
   check('Это самовывоз, адрес не спрашивать',!!z.pickup,v=>{z.pickup=v;if(v)z.fee=0}))),
  button('Добавить район',()=>change(()=>site.zones.push({name:'Новый район',fee:300,pickup:false}),true),'mWide')]],
 reviews:['Отзывы',()=>[
  button('Добавить отзыв',()=>change(()=>{site.reviews.unshift({name:'',date:'',text:''});current=0},true),'mMain mWide'),
  ...site.reviews.map((r,i)=>{
   const node=box(r.name||'Новый отзыв',arrows(site.reviews,i,()=>{change(()=>{site.reviews.splice(i,1);current=0},true);say2('Отзыв удалён. Вернуть можно стрелкой отмены.')}),
    field('Имя',r.name,v=>{r.name=v},{max:60}),field('Дата',r.date,v=>{r.date=v},{max:40}),field('Текст',r.text,v=>{r.text=v},{rows:4,max:700}))
   node.addEventListener('focusin',()=>{if(current!==i){current=i;review(0)}})
   node.dataset.row=i
   return node
  }),
  note('Оценку и число отзывов у заголовка можно поменять нажатием на странице.')]],
 contacts:['Контакты',()=>{
  const c=site.contacts
  return [
   field('Телефон',c.phone,v=>{c.phone=v},{max:24,type:'tel'}),
   field('Группа ВК',c.vk,v=>{c.vk=v.trim()},{max:300,type:'url'}),
   field('Ссылка на карту',c.map,v=>{c.map=v.trim()},{max:900,type:'url'}),
   field('Ссылка на отзывы',c.reviews,v=>{c.reviews=v.trim()},{max:300,type:'url'}),
   field('Адрес',wording('address'),setText('address',words.address),{rows:3,max:200}),
   ...c.links.map((x,i)=>box(x.name||'Кнопка',arrows(c.links,i,drop(c.links,i,'Кнопка')),field('Название',x.name,v=>{x.name=v},{max:30}),field('Ссылка',x.url,v=>{x.url=v.trim()},{max:300,type:'url',placeholder:'https://'}))),
   button('Добавить мессенджер или ссылку',()=>change(()=>c.links.push({name:'MAX',url:''}),true),'mWide')]
 }],
 photos:['Фотографии оформления',()=>[
  select('Подарок на первом экране',giftOptions(),site.heroGift,v=>{site.heroGift=Number(v)}),
  ...Object.keys(SPOTS).map(k=>el('button',{type:'button',class:'mSpot',onclick:()=>spot(k)},thumb(site.images[k]||{hero:'2511',wall:'2696'}[k]),el('span',{},el('b',{textContent:SPOTS[k]}),el('small',{textContent:'Заменить'})))),
  note('Своё фото на первом экране встанет в белой рамке. Исходный ящик вырезан по контуру, его можно вернуть в любой момент.')]],
 look:['Цвета, шрифт, объявление',()=>{
  const sets=[['Мята',base.look],['Лаванда',{mint:'#d9c8ff',green:'#54398a',wall:'#262230',paper:'#faf8fd'}],['Абрикос',{mint:'#ffd0a1',green:'#98431c',wall:'#2b2420',paper:'#fdf9f3'}],['Небо',{mint:'#a9e1ff',green:'#195578',wall:'#1d262d',paper:'#f6fafc'}],['Клюква',{mint:'#ffc2cb',green:'#8e2039',wall:'#2b2023',paper:'#fdf7f6'}]]
  return [
   field('Объявление над шапкой',site.banner,v=>{site.banner=v},{rows:2,max:160,placeholder:'31 декабря работаем до 16:00'}),
   el('div',{class:'mField'},el('span',{textContent:'Готовые сочетания'}),el('div',{class:'mSets'},sets.map(([name,c])=>el('button',{type:'button','aria-pressed':String(['mint','green','wall','paper'].every(k=>c[k]===site.look[k])),onclick:()=>change(()=>{for(const k of ['mint','green','wall','paper'])site.look[k]=c[k]},true)},el('i',{style:`background:linear-gradient(90deg,${c.wall} 34%,${c.mint} 34% 67%,${c.green} 67%)`}),name)))),
   el('div',{class:'mColors'},[['mint','Кнопки и ценники'],['green','Акценты'],['wall','Тёмный фон'],['paper','Светлый фон']].map(([k,t])=>field(t,site.look[k],v=>{site.look[k]=v},{type:'color'}))),
   select('Шрифт заголовков',[['Oswald','Афишный, как сейчас'],['Golos','Спокойный'],['Caveat','Рукописный']],site.look.font,v=>{site.look.font=v}),
   field('Название во вкладке и поиске',site.title,v=>{site.title=v},{rows:2,max:110})]
 }],
 sections:['Разделы страницы',()=>[
  check('Полоса с тремя преимуществами',!site.stripOff,v=>{site.stripOff=!v}),
  ...site.sections.map((s,i)=>box({catalog:'Каталог',mix:'Антизефирный отдел',delivery:'Доставка',reviews:'Отзывы'}[s.id]||s.title||'Свой раздел',arrows(site.sections,i,s.own?drop(site.sections,i,'Раздел'):null),
   check('Показывать',s.on,v=>{s.on=v}),
   ...(s.own?[field('Заголовок',s.title,v=>{s.title=v},{max:80}),field('Текст',s.text,v=>{s.text=v},{rows:5,max:1500}),
    field('Надпись на кнопке',s.button,v=>{s.button=v},{max:40}),field('Куда ведёт кнопка',s.url,v=>{s.url=v.trim()},{max:300,placeholder:'https:// или #catalog'}),
    el('div',{class:'mRow'},s.image&&thumb(s.image),button(s.image?'Заменить фото':'Добавить фото',()=>choosePhoto('Фото раздела',id=>change(()=>{s.image=id},true))),s.image&&button('Убрать',()=>change(()=>{s.image=''},true)))]:[]))),
  button('Добавить свой раздел',()=>{
   const id='own-'+Date.now().toString(36)
   change(()=>site.sections.push({id,on:true,own:true,title:'Новый раздел',text:'',button:'',url:'',image:''}),true)
   document.getElementById(id).scrollIntoView({block:'center'})
  },'mWide'),
  note('Шапка, первый экран и контакты всегда на месте.')]],
 texts:['Все тексты',()=>{
  const keys=[...Object.keys(words),...Object.keys(phrases).map(k=>'say.'+k)],taken=new Set()
  return [note('Слова в фигурных скобках сайт заменит сам, их лучше оставить.'),...TEXT_GROUPS.map(([name,starts])=>{
   const list=keys.filter(k=>!taken.has(k)&&starts.some(s=>k===s||s.endsWith('.')&&k.startsWith(s)))
   list.forEach(k=>taken.add(k))
   return el('details',{class:'mBox'},el('summary',{textContent:name}),list.map(k=>{
    const phrase=k.startsWith('say.')&&phrases[k.slice(4)],initial=phrase?phrase[1]:words[k],value=site.texts[k]??initial
    return field(phrase?phrase[0]:initial.replace(/\n/g,' ').slice(0,48),value,setText(k,initial),{rows:Math.min(6,Math.ceil(value.length/40)+value.split('\n').length-1)||1})
   }))
  })]
 }],
 versions:['Версии и файл правок',()=>{
  const list=el('div',{},note('Загружаю…'))
  store.get('history').then(rows=>{
   list.replaceChildren(...(rows?.length?rows.map(r=>el('div',{class:'mLine'},el('span',{textContent:'До сохранения '+new Date(r.time).toLocaleString('ru-RU',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}),button('Вернуть',()=>{change(()=>{site=complete(r.site)},true);say2('Версия открыта. Чтобы оставить её, нажмите «Сохранить».')}))):[note('Прошлые версии появятся после первого сохранения.')]))
  }).catch(()=>list.replaceChildren(note('Браузер не даёт доступ к сохранённым версиям.')))
  const file=el('input',{type:'file',accept:'.json,application/json'})
  file.onchange=()=>{const f=file.files[0];file.value='';if(f)load(f)}
  return [list,
   button('Вернуть исходный сайт',()=>{change(()=>{site=structuredClone(base)},true);say2('Открыт исходный вариант. Прошлые правки вернёт стрелка отмены.')},'mWide'),
   box('Файл правок',null,note('Скачайте файл и пришлите его Леонтию, чтобы правки из демо попали на готовый сайт. Фотографии входят в файл.'),el('div',{class:'mRow'},button('Скачать правки',download,'mMain'),el('label',{class:'mBtn mUpload'},'Открыть файл',file)))]
 }]
}

/* Перенос правок файлом */
const usedPhotos=data=>[...new Set(JSON.stringify(data).match(/up:[a-f0-9]{24}/g)||[])]
async function download(){
 const pack={kind:'orexbuket',v:1,site,photos:{}}
 for(const id of usedPhotos(site))if(photos.has(id))pack.photos[id]=await new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(photos.get(id).blob)})
 const a=el('a',{href:URL.createObjectURL(new Blob([JSON.stringify(pack)],{type:'application/json'})),download:'orexbuket-'+new Date().toISOString().slice(0,10)+'.json'})
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
// Форма данных из файла должна совпадать с исходной
function fits(a,b){
 if(Array.isArray(b))return Array.isArray(a)&&a.length<400&&(!b.length||a.every(x=>fits(x,b[0])))
 if(b&&typeof b==='object')return !!a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(b).every(k=>k in a&&fits(a[k],b[k]))
 return typeof a===typeof b
}
async function load(file){
 try{
  const pack=JSON.parse(await file.text()),data=complete(pack.site),ids=new Set(data.gifts.map(g=>g.id))
  const good=pack.kind==='orexbuket'&&fits(data,base)&&ids.size===data.gifts.length&&ids.has(data.heroGift)&&data.recipes.every(r=>ids.has(r.gift)&&r.defaults.length===3)&&data.zones.length
   &&['catalog','mix','delivery','reviews'].every(id=>data.sections.filter(s=>s.id===id).length===1)&&data.sections.every(s=>['catalog','mix','delivery','reviews'].includes(s.id)?!s.own:s.own&&/^own-[a-z0-9]+$/.test(s.id)&&['title','text','button','url','image'].every(k=>typeof s[k]==='string'))
   &&['mint','green','wall','paper'].every(k=>/^#[0-9a-f]{6}$/i.test(data.look[k]))&&data.contacts.links.every(x=>typeof x?.name==='string'&&typeof x.url==='string')&&Object.values(data.texts).every(t=>typeof t==='string')
  if(!good)throw 0
  for(const [id,url] of Object.entries(pack.photos||{}))if(/^up:[a-f0-9]{24}$/.test(id)&&/^data:image\/(webp|jpeg|png);base64,/.test(url)&&!photos.has(id))await store.addPhoto(id,await(await fetch(url)).blob())
  change(()=>{site=data},true)
  say2('Правки из файла открыты. Проверьте страницу и нажмите «Сохранить».')
 }catch{say2('Этот файл не подошёл. Нужен файл, скачанный из режима мастера.')}
}

/* Правка нажатием на страницу */
function closeBubble(){
 bubble?.remove();bubble=null
 $$('.mNow').forEach(n=>n.classList.remove('mNow'))
}
function editText(target,key){
 closeBubble()
 if(innerWidth<=740)openPanel(false)
 const area=el('textarea',{value:wording(key),maxLength:900,rows:Math.min(7,Math.ceil(wording(key).length/34)+wording(key).split('\n').length-1)||1,'aria-label':'Текст'})
 area.oninput=()=>{change(()=>setText(key,words[key])(area.value));reset.hidden=!(key in site.texts)}
 area.onkeydown=e=>{if(e.key==='Escape')closeBubble()}
 const reset=button('Исходный текст',()=>{change(()=>{delete site.texts[key]});area.value=words[key];reset.hidden=true})
 reset.hidden=!(key in site.texts)
 bubble=el('div',{id:'mBubble',role:'dialog','aria-label':'Правка текста'},area,el('div',{class:'mRow'},button('Готово',closeBubble,'mMain'),reset))
 document.body.append(bubble)
 target.classList.add('mNow')
 if(innerWidth>740){
  const r=target.getBoundingClientRect(),h=bubble.offsetHeight,w=bubble.offsetWidth
  const under=r.bottom+12+h<innerHeight
  bubble.style.left=Math.max(12,Math.min(r.left,innerWidth-w-12-(panel.hidden?0:panel.offsetWidth)))+'px'
  bubble.style.top=Math.max(72,Math.min(under?r.bottom+12:r.top-h-12,innerHeight-h-12))+'px'
 }else target.scrollIntoView({block:'center'})
 area.focus({preventScroll:true})
}
addEventListener('scroll',()=>{if(bubble&&innerWidth>740&&!bubble.contains(document.activeElement))closeBubble()},{passive:true})
document.addEventListener('click',e=>{
 if(!editing||e.target.closest('#mBar,#mPanel,#mBubble,#mPicker,#mToast'))return
 const hit=s=>e.target.closest(s)
 const stop=()=>{e.preventDefault();e.stopPropagation()}
 const text=hit('[data-t]'),card=hit('.gift,[data-product]'),image=hit('[data-img]'),own=hit('[data-section]'),area=hit('[data-panel]'),anchor=hit('a')
 if(text){stop();return editText(text,text.dataset.t)}
 if(card){stop();return go('gift',Number((card.querySelector('[data-product]')||card).dataset.product),false)}
 if(image){stop();return spot(image.dataset.img)}
 if(own){stop();return go('sections')}
 if(hit('.recipes button')){openRow('mix',[...hit('.recipes').children].indexOf(hit('button')));return}
 if(area){
  stop()
  const name=area.dataset.panel
  return name==='mix'?openRow('mix',active):name==='reviews'?openRow('reviews',current):go(name,null,false)
 }
 if(anchor){
  if(anchor.closest('.reach')){stop();return go('contacts',null,false)}
  if(anchor.getAttribute('href')==='#master'||!anchor.getAttribute('href').startsWith('#'))stop()
  return
 }
 // Кнопки заявки в правке только открывают текст, сама форма доступна в просмотре
 if(hit('#custom,#own,#example,#snacks')){stop();if(hit('#snacks'))openRow('mix',active)}
},true)
function openRow(name,i){
 go(name,null,false)
 body.querySelector('[data-row="'+i+'"]')?.scrollIntoView({block:'start'})
}

;(async()=>{
 try{
  await store.loadPhotos()
  const draft=await store.get('draft')
  if(draft){site=complete(draft);dirty=true;last=JSON.stringify(site);refresh();say2('Открыт черновик с прошлого раза.')}
 }catch{say2('В приватном окне правки не сохранятся. Откройте сайт в обычном.')}
 document.body.classList.add('mReady')
 setEditing(true);state()
 if(innerWidth>740)go('home');else openPanel(false)
})()
}
