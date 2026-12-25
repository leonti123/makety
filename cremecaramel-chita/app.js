const $=s=>document.querySelector(s)
const rub=n=>n.toLocaleString('ru-RU')+' ₽'
// Меню Ирины (прайс из MAX 15.12): [название, состав, цена, от кг]
const MENU=[
 {id:'biscuit',tab:'Торты',name:'Бисквитный торт',short:'Бисквитный',works:['457242670','457242669','457242619','457242615','457242617','457242614'],pic:'roll-cherry-h',land:1,cut:'302738780',unit:'kg',album:'278509310',items:[
  ['Красный бархат','Классический бисквит красный бархат, вишнёвая начинка, крем-чиз. Ягоды по желанию можно заменить',2500],
  ['Сникерс','Шоколадный бисквит, сливочная карамель с арахисом, крем-чиз',2400],
  ['Фисташка-малина','Бисквит с фисташкой, малиновая начинка, крем-чиз с фисташковой пастой',2500],
  ['Малиновый поцелуй','Ванильный бисквит со сливочно-ягодной пропиткой, ягодная начинка, карамельный крем-чиз',2300],
  ['Шоколад, вишня, карамель','Шоколадный бисквит, карамельное кремю, вишнёвая начинка, шоколадный крем-чиз',2500,1.5],
  ['Апельсин-миндаль','Самый вкусный торт в меню. Миндальный бисквит с сиропом на амаретто, хрустящий слой с белым шоколадом, апельсиновая начинка, крем-чиз на белом шоколаде',2600],
  ['Дубайский шоколад','Шоколадный бисквит, фирменная дубайская начинка, муссовая начинка с фисташкой, шоколадный мусс',3300,1.5],
  ['Клубничный пломбир','Чизкейк внутри: ванильные коржи, клубничная начинка, прослойка классического чизкейка, крем-чиз с клубникой',2500],
  ['Шоколадный','Шоколадный бисквит, сливочная карамель с фундуком, шоколадный крем-чиз',2500],
  ['Орео','Чизкейк внутри: шоколадный бисквит, чизкейк с печеньем Орео, крем-чиз с печеньем Орео',2500,1.5],
  ['Морковный','Морковный бисквит с кардамоном и жареным арахисом, апельсиновая начинка, мусс на творожном сыре и белом шоколаде',2600],
  ['Тропический','Кокосовый бисквит, начинка со свежим ананасом, кокосовый крем-чиз',2400]]},
 {id:'mousse',tab:'Торты',name:'Муссовый торт',short:'Муссовый',works:['457244279','457244278','457244276','457243555','457243554','457243553'],pic:'cat/457244279',unit:'',album:'280300140',note:'Муссовый торт от 1 кг.',items:[
  ['Апельсин и тёмный шоколад','',2500,0,0,'от '],['Кофе-амаретто','',2500,0,0,'от '],['Фисташка-малина','',2500,0,0,'от '],['Манго','',2500,0,0,'от '],
  ['Подобрать вкус с Ириной','Напишите в пожеланиях, что любите: ягоды, шоколад, орехи, цитрус',0]]},
 {id:'bomba',tab:'Торты',name:'Торт бомба',short:'Торт бомба',works:['457242501','457244320','457244291','457242618'],pic:'bomba',pos:'50% 34%',unit:'in',label:'Какой шар',album:'bomba',note:'Шар из бельгийского шоколада, внутри любой торт из меню весом около 1,5 кг.',items:[
  ['Торт бомба','Шар диаметром 20 см, украшен шоколадным велюром. Топпер можно сделать по вашему заказу. Бенгальская свеча и молоточек в подарок',7500],
  ['Торт-шар из белого шоколада','Белый бельгийский шоколад, декор может быть любым. На фото шар с воланами в виде фантазийного цветка',7500]]},
 {id:'mac',name:'Макарон',short:'Макарон',works:['457244283','457244282','457244281','457244241','457244240','457243952'],pic:'4480_0',unit:'pc',min:1,album:'280302962',note:'Поштучно из наличия. На заказ один вкус — от 10 штук, ассорти — по согласованию с Ириной.',items:[
  ['Из наличия','Уточните доступные вкусы у Ирины',150],['Ассорти по согласованию','Укажите желаемые вкусы в пожеланиях',150,2],['Кофе-карамель','',150,10],['Фисташка','',150,10],['Апельсин-шоколад','',150,10],['Лесные ягоды','',150,10],['Клубника со сливками','',150,10],['Шоколад','',150,10],['Пять макарон в тубусе','Вкусы из наличия по согласованию с Ириной',800,0,'tube']]},
 {id:'candy',name:'Конфеты',short:'Конфеты',works:['457244039','457244038','457244037','457243387','457243386','457243385'],pic:'4226_0',unit:'pc',min:8,album:'280302902',items:[
  ['Ассорти: трюфели и корпусные конфеты','Шоколадные трюфели и корпусные конфеты ручной работы, коробочки от 8 штук',130]]},
 {id:'roll',name:'Меренговый рулет',short:'Рулет',works:['457244265','457244264','457243957','457243956','457243173','457241863'],pic:'4483_0',unit:'pc',word:'рулет',album:'280302544',items:[
  ['Смородина','Меренговый рулет со смородиной',2100],['Малина','Меренговый рулет с малиной',2100],['Вишня','Меренговый рулет с вишней',2100],['Фисташка-малина','Меренговый рулет с фисташкой и малиной',2350]]},
 {id:'cup',name:'Капкейки',short:'Капкейки',pic:'cup2',works:['457243955','457243177','457242516','457242515','457242220','457241865'],unit:'pc',min:6,album:'280302544',items:[
  ['Ванильные с ягодной начинкой','',220],['Красный бархат с вишней','',250],['Апельсиновые','',230],['Шоколадные с карамелью','',250]]},
 {id:'gift',name:'Подарочный набор',short:'Подарочный набор',pic:'gift-sets',unit:'',label:'Какой набор',album:'283421800',works:['max-g3','max-g1','457243121','457242855','457242854','457242603'],items:[
  ['Подарочный набор десертов','Макарон, конфеты, капкейки и другие десерты в одной коробке, состав по согласованию с Ириной',550,0,0,'от '],['Подарочный набор конфет','Коробка с девятью конфетами и батончиком ручной росписи',1700]]},
 {id:'glass',name:'Торт в стакане',short:'Торт в стакане',pic:'cat/457241692',label:'Объём',unit:'pc',min:1,album:'280302544',works:['457241695','457241693','457241692','457241691','457241517','457243176'],items:[
  ['Торт в стакане 200 мл','',300],['Торт в стакане 300 мл','',350]]},
 {id:'cheese',name:'Чизкейк',short:'Чизкейк',pic:'cat/457243355',unit:'size',sizes:[['Маленький 14 см',2000],['Средний 16 см',2500],['Большой 18 см',3000]],album:'291395714',works:['457243356','457243355','457242142','457242083','457241147','457241146'],note:'Маленький 14 см от 2 000 ₽, средний 16 см от 2 500 ₽, большой 18 см от 3 000 ₽.',items:[
  ['Классический','',2000,0,0,'от '],['Апельсиновый','',2000,0,0,'от '],['Фисташка-малина','',2000,0,0,'от '],['Сникерс','',2000,0,0,'от '],['Кокос-вишня','',2000,0,0,'от '],['Черника-шоколад','',2000,0,0,'от '],['Орео','',2000,0,0,'от ']]},
 {id:'zefir',name:'Зефир',short:'Зефир',pic:'cat/457242579',unit:'pc',album:'284847476',note:'Коробка при заказе до 10 штук +50 ₽.',works:['457242579','457242493','457240496','457240495','457240494','457239918'],items:[
  ['Клюква','Зефир из яблочного пюре с клюквой',100],['Чёрная смородина','Зефир из яблочного пюре с чёрной смородиной',100],['Брусника','Зефир из яблочного пюре с брусникой',100]]},
 {id:'other',name:'Другие десерты',short:'Другие десерты',pic:'eskimo',label:'Какой десерт',unit:'pc',album:'280302544',works:['max-eskimo','457243389','457243388','457243390','457242136','457243954'],items:[
  ['Пирожное эскимо','Пирожное на палочке в шоколадной глазури с росписью',0],['Зефирный сэндвич','Песочное печенье и ягодный зефир',100]]}
]
const form=$('#request'), fields=form.elements, product=fields.product
const flavours=['Лесные ягоды','Кофе-карамель','Клубника со сливками']
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Chita'}).format(new Date())
const priceText=(c,it)=>!it[2]?'Цену назовёт Ирина':(it[5]||'')+rub(it[2])+(c.unit==='kg'?' / кг':c.unit==='pc'&&!it[4]&&c.id!=='roll'?' / шт.':'')+(it[3]?' · от '+String(it[3]).replace('.',',')+(c.unit==='kg'?' кг':' шт.'):'')
fields.date.min=today()
product.add(new Option('Помогите выбрать десерт','help'))
product.add(new Option('Что есть сегодня?','today'))
for(const c of MENU)product.add(new Option(c.name,c.id))
// Меню по категориям
let category=MENU[0].id, picked=null
for(const c of MENU){
 if(c.tab&&MENU.find(m=>m.tab===c.tab)!==c)continue
 const b=document.createElement('button');b.setAttribute('role','tab');b.textContent=c.tab||c.short;b.dataset.m=c.tab||c.id
 b.onclick=()=>{category=c.id;renderMenu()}
 $('#tabs').append(b)
}
function renderMenu(){
 const c=MENU.find(m=>m.id===category)
 for(const b of $('#tabs').children)b.setAttribute('aria-selected',b.dataset.m===(c.tab||c.id))
 const sub=c.tab?`<div class="msub">${MENU.filter(m=>m.tab===c.tab).map(m=>`<button data-sub="${m.id}" aria-pressed="${m.id===c.id}">${m.short}</button>`).join('')}</div>`:''
 const cut=c.cut&&CATALOG.find(a=>a.id===c.cut)
 const works=(c.works||[]).map(pid=>`<button data-work="${pid}" aria-label="${c.name}: открыть фото работы"><img loading="lazy" src="img/cat/${pid}.webp" alt=""></button>`).join('')
 $('#menuBox').innerHTML=`${sub}<figure class="mpic${c.land?' land':''}"><img src="img/${c.pic}.webp" alt="${c.name}"${c.pos?` style="object-position:${c.pos}"`:''}>${works?`<div class="works">${works}</div>`:''}${cut?`<a class="under tocut" href="#cut">Торт в разрезе ↓</a><div class="cut" id="cut"><h4>Торт в разрезе</h4><div class="cutrow">${cut.photos.slice(0,7).map(pid=>`<button data-work="${pid}" data-album="${cut.id}" aria-label="Торт в разрезе: открыть фото"><img loading="lazy" src="img/cat/${pid}.webp" alt=""></button>`).join('')}</div></div>`:''}<a class="under" href="#catalog" data-cat="${cut?cut.id:c.album}">${cut?'Все торты в разрезе':'Все фото работ в каталоге'} ↓</a></figure><div class="mlist"><h3>${c.name}</h3>${c.note?`<p class="mnote">${c.note}</p>`:''}${c.items.map((it,i)=>`<div class="mrow"><div><strong>${it[0]}</strong>${it[1]?`<small>${it[1]}</small>`:''}</div><em>${priceText(c,it)}</em><button class="pick" data-pick="${c.id}|${i}" aria-label="Выбрать: ${c.name}, ${it[0]}">Выбрать</button></div>`).join('')}</div>`
 $('#menuBox').querySelector('[data-cat]').onclick=e=>showCat(e.currentTarget.dataset.cat)
 $('#menuBox').querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{category=b.dataset.sub;renderMenu()})
 $('#menuBox').querySelectorAll('[data-work]').forEach(b=>b.onclick=()=>{showCat(b.dataset.album||c.album,false);openPhoto(cat.photos.indexOf(b.dataset.work))})
}
renderMenu()
$('#fillings a[href="#shop"]').onclick=()=>{
 category='biscuit'
 renderMenu()
 $('#tabs').scrollLeft=0
}
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
const toggleMenu=open=>{$('#menu').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 toggleMenu(b===$('#burger')&&!$('#menu').classList.contains('open'))
 if(!b)return
 if('today' in b.dataset)choose('today')
 if(b.dataset.pick){const [cid,i]=b.dataset.pick.split('|');const it=MENU.find(m=>m.id===cid).items[i];if(it[4]==='tube')jump('mix');else choose(cid,+i)}
})
function jump(id){document.getElementById(id).scrollIntoView()}
function choose(id,item){product.value=id;selection(item);jump('order')}
function resetStatus(){
 $('#status').textContent=''
 form.querySelector('[type=submit]').hidden=false
}
const cur=()=>MENU.find(m=>m.id===product.value)
function selection(item){
 resetStatus()
 if(product.value==='today'){fields.date.value=today();fields.date.readOnly=true}
 else{if(fields.date.readOnly)fields.date.value='';fields.date.readOnly=false}
 const c=cur(), it=fields.filling
 $('#itemBox').hidden=!c||c.items.length<2&&!c.items[0][2]
 it.innerHTML=''
 $('#itemLabel').textContent=c?.label||'Начинка или вкус'
 if(c)c.items.forEach((x,i)=>{if(x[4]!=='tube')it.add(new Option(x[0]+(x[2]&&c.unit!=='in'?' · '+priceText(c,x):''),i))})
 if(c&&item!==undefined)it.value=item
 sizes()
}
function sizes(){
 const c=cur(), s=fields.size, box=$('#sizeBox')
 box.hidden=!c||!c.unit
 s.innerHTML=''
 if(!c||!c.unit){updateSummary();return}
 const x=c.items[+fields.filling.value||0]
 if(c.unit==='kg'){
  $('#sizeLabel').textContent='Вес, кг'
  for(const k of [1,1.5,2,2.5,3,3.5,4,5,6])if(k>=(x[3]||1))s.add(new Option(String(k).replace('.',',')+' кг',k))
 }else if(c.unit==='in'){
  $('#sizeLabel').textContent='Торт внутри'
  for(const [t] of MENU[0].items)s.add(new Option(t,t))
 }else if(c.unit==='size'){
  $('#sizeLabel').textContent='Размер'
  for(const [t,p] of c.sizes)s.add(new Option(t+' · от '+rub(p),p))
 }else{
  $('#sizeLabel').textContent=c.id==='roll'?'Сколько рулетов':'Сколько штук'
  const base=x[3]||c.min||1
  for(const n of c.id==='mac'?Array.from({length:30},(_,i)=>i+1):c.id==='roll'?[1,2,3]:c.id==='candy'?[8,16,24,32]:c.id==='cup'?[6,9,12,18,24]:[1,5,10,15,20,30])if(n>=base)s.add(new Option(n,n))
 }
 updateSummary()
}
fields.filling.onchange=sizes
fields.size.onchange=updateSummary
product.onchange=()=>selection()
function receiptInfo(){
 $('#receipt').textContent=['Самовывоз на ул. Новобульварной, 30.','Доставка по Чите оплачивается отдельно, от 200 ₽. В пожеланиях укажите адрес, время и номер телефона получателя.',''][fields.how.selectedIndex]
}
fields.how.onchange=receiptInfo
receiptInfo()
form.oninput=resetStatus
function estimate(){
 const c=cur();if(!c||!c.unit)return ''
 const x=c.items[+fields.filling.value||0];if(!x[2])return ''
 const n=+fields.size.value
 if(c.unit==='in')return x[0]+', внутри '+fields.size.value+' ≈ '+rub(x[2])
 if(c.unit==='size')return x[0]+', '+c.sizes.find(z=>z[1]===n)[0].toLowerCase()+' ≈ от '+rub(n)
 return x[0]+', '+fields.size.selectedOptions[0].text+(c.unit==='kg'?'':' шт.')+' ≈ '+rub(Math.round(x[2]*n))+(c.unit==='kg'?' без декора':'')
}
let amounts=[0,0,0]
const total=()=>amounts.reduce((a,b)=>a+b,0)
const composition=()=>flavours.map((f,i)=>amounts[i]?f+' × '+amounts[i]:'').filter(Boolean).join(', ')
function updateSummary(){
 const box=$('#summary'), calc=$('#calc'), e=estimate()
 calc.hidden=!e;calc.textContent=e?'Примерно: '+e.split(' ≈ ')[1]+(cur().unit==='kg'?'. Ярусный торт +15%, сложный декор отдельно':''):''
 if(product.value==='photo'&&picked){box.hidden=false;box.innerHTML=`<img src="img/cat/${picked.pid}.webp" alt="">${picked.name}, фото ${picked.n} · <a href="#catalog">Выбрать другое</a>`;return}
 box.hidden=product.value!=='tube'
 box.innerHTML=(total()===5?composition()+' · 800 ₽':'Выберите пять макарон')+' · <a href="#mix">Изменить состав</a>'
}
$('#mixRows').innerHTML=flavours.map((fl,i)=>`<div class="row"><i class="flavour f${i}"></i>${fl}<div class="step"><button aria-label="Убрать ${fl}">−</button><output>0</output><button aria-label="Добавить ${fl}">+</button></div></div>`).join('')
const steps=[...document.querySelectorAll('.step')]
steps.forEach((s,i)=>[...s.querySelectorAll('button')].forEach((b,j)=>b.onclick=()=>{
 amounts[i]+=j?1:-1;updateMix();if(product.value==='tube')resetStatus()
}))
function updateMix(){
 const n=total()
 steps.forEach((s,i)=>{
  s.children[0].disabled=!amounts[i];s.children[1].value=amounts[i];s.children[2].disabled=n===5
 })
 $('#picks').innerHTML=amounts.map((v,i)=>`<i class="filled f${i}"></i>`.repeat(v)).join('')+'<i></i>'.repeat(5-n)
 $('#counter').textContent=n+' из 5'+(n===5?' · 800 ₽':'')
 $('#addMix').disabled=n!==5
 updateSummary()
}
updateMix()
$('#addMix').onclick=()=>{if(![...product.options].some(o=>o.value==='tube'))product.add(new Option('Пять макарон в тубусе','tube'),2);choose('tube')}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
form.onsubmit=async e=>{
 e.preventDefault()
 const status=$('#status'), send=form.querySelector('button'), data=new FormData(form)
 if(send.disabled||send.hidden)return
 if(product.value==='tube'&&total()!==5){status.textContent='Выберите все пять макарон в разделе выше.';return}
 const phone=data.get('phone').replace(/\D/g,'')
 if(!/^[78]\d{10}$/.test(phone)){status.textContent='Укажите 11 цифр номера, начиная с 7 или 8.';fields.phone.focus();return}
 if(data.get('name').trim().length<2){status.textContent='Укажите имя.';fields.name.focus();return}
 const c0=cur(), it0=c0&&!$('#itemBox').hidden?c0.items[+fields.filling.value||0][0]:''
 const details=['Макет cremecaramel-chita',product.selectedOptions[0].text,estimate()||it0,product.value==='tube'?composition()+' (800 ₽)':'',product.value==='photo'&&picked?picked.name+', фото '+(picked.pid.startsWith('max-')?'с сайта img/cat/'+picked.pid+'.webp':'https://vk.ru/photo-203485170_'+picked.pid):'',data.get('date'),data.get('how')].filter(Boolean).join(', ')
 const payload={site:location.hostname,name:data.get('name').trim(),phone:data.get('phone'),comment:data.get('comment').replace(/\s+/g,' ').trim(),details,website:data.get('website')}
 send.disabled=true;send.textContent='Отправляем…';status.textContent=''
 try{
  const r=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(24000)})
  if(!(await r.json()).ok)throw Error()
  send.hidden=true
  status.textContent='Спасибо, заявка принята! Тестовая заявка отправлена разработчику.'
 }catch{
  status.innerHTML='Заявка не отправлена. <a href="https://vk.ru/im/convo/-203485170" target="_blank" rel="noopener">Напишите в ВК</a> или <a href="tel:+79144738467">позвоните Ирине</a>.'
 }finally{send.disabled=false;send.textContent='Отправить заявку'}
}
document.querySelectorAll('.hero video').forEach(v=>{
 v.muted=true;
 const box=v.parentElement,btn=document.createElement('button');
 btn.className='vplay';btn.type='button';btn.setAttribute('aria-label','Включить видео');btn.innerHTML='<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
 box.appendChild(btn);
 const go=()=>v.play().then(()=>box.classList.remove('stopped')).catch(()=>box.classList.add('stopped'));
 btn.onclick=e=>{e.preventDefault();e.stopPropagation();go()};
 v.addEventListener('playing',()=>box.classList.remove('stopped'));
 go();
 ['touchstart','click','scroll'].forEach(t=>addEventListener(t,()=>{if(v.paused)go()},{once:true,passive:true}));
})

// Каталог по альбомам ВКонтакте
let cat=CATALOG[0], shown=0, pos=0
const STEP=()=>innerWidth<700?12:16
CATALOG.forEach(c=>{
 const b=document.createElement('button');b.setAttribute('role','tab');b.dataset.c=c.id
 b.innerHTML=`${c.name}<small>${c.photos.length}</small>`
 b.onclick=()=>showCat(c.id)
 $('#cats').append(b)
})
function showCat(id,scroll){
 cat=CATALOG.find(c=>c.id===id)||CATALOG[0];shown=0;$('#gallery').innerHTML=''
 for(const b of $('#cats').children){b.setAttribute('aria-selected',b.dataset.c===cat.id);if(b.dataset.c===cat.id&&scroll!==false)b.scrollIntoView({block:'nearest',inline:'center'})}
 more()
}
function more(){
 const next=cat.photos.slice(shown,shown+STEP())
 $('#gallery').insertAdjacentHTML('beforeend',next.map((pid,i)=>`<button data-i="${shown+i}" aria-label="${cat.name}, фото ${shown+i+1}"><img loading="lazy" decoding="async" src="img/cat/${pid}.webp" alt=""></button>`).join(''))
 shown+=next.length
 const left=cat.photos.length-shown
 $('#moreCat').hidden=!left
 $('#moreCat').textContent=`Показать ещё ${Math.min(left,STEP())} из ${left}`
}
$('#moreCat').onclick=more
showCat(cat.id,false)
const photo=$('#photo')
function openPhoto(i){
 pos=(i+cat.photos.length)%cat.photos.length
 $('#big').src=`img/cat/${cat.photos[pos]}.webp`;$('#big').alt=`${cat.name}, фото ${pos+1}`
 const label=cat.names?.[cat.photos[pos]]
 $('#pcount').textContent=`${cat.name}${label?' · '+label:''} · ${pos+1} из ${cat.photos.length}`
 if(!photo.open)photo.showModal()
}
$('#gallery').onclick=e=>{const b=e.target.closest('[data-i]');if(b)openPhoto(+b.dataset.i)}
photo.querySelector('.prev').onclick=()=>openPhoto(pos-1)
photo.querySelector('.next').onclick=()=>openPhoto(pos+1)
photo.onclick=e=>{if(e.target===photo)photo.close()}
photo.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')openPhoto(pos-1);if(e.key==='ArrowRight')openPhoto(pos+1)})
let x0=null
photo.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true})
photo.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>45)openPhoto(pos+(dx<0?1:-1));x0=null})
$('#want').onclick=()=>{
 picked={pid:cat.photos[pos],name:cat.name,n:pos+1}
 if(![...product.options].some(o=>o.value==='photo'))product.add(new Option('Как на фото из каталога','photo'),2)
 photo.close();choose('photo')
 if(!fields.comment.value)fields.comment.placeholder='Что изменить в оформлении? Сколько гостей?'
}
document.querySelectorAll('[data-cat]').forEach(a=>a.addEventListener('click',()=>showCat(a.dataset.cat)))
const REELS=[
 ['456239163','Роспись конфет'],['456239109','Конфеты в формах'],['456239158','Зеркальная глазурь'],['456239086','Покрытие муссового торта'],
 ['456239090','Покрытие глазурью'],['456239098','Шоколадная глазурь'],['456239094','Сборка торта'],['456239114','Муссовый торт с декором']
]
$('#reels').innerHTML=REELS.map(([id,t])=>`<a href="https://vk.ru/clip-203485170_${id}" target="_blank" rel="noopener"><img loading="lazy" src="img/reels/${id}.webp" alt=""><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><strong>${t}</strong></a>`).join('')
// Видео-ответы: со звуком, одно за раз
const answerVids=[...document.querySelectorAll('.ans video')]
answerVids.forEach(v=>{
 const box=v.parentElement
 box.querySelector('.aplay').onclick=()=>{answerVids.forEach(o=>{if(o!==v)o.pause()});v.controls=true;box.classList.add('on');v.play().catch(()=>{})}
 v.addEventListener('play',()=>{answerVids.forEach(o=>{if(o!==v)o.pause()});document.querySelectorAll('.hero video').forEach(h=>h.muted=true)})
})
