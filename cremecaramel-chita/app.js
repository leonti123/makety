const $=s=>document.querySelector(s)
const products=[
 ['velvet','Торты','Красный бархат','2 500 ₽ / кг','4495_2','Внутри вишнёвая начинка и крем-чиз. Сверху свежая клубника, зёрна граната и золотая табличка с поздравлением. На фото торт весом 2 кг.'],
 ['mac','Макарон','Миндальные макарон','150 ₽ / шт.','4480_0','Миндальная мука, бельгийский шоколад и пониженное содержание сахара. Вкусы на выбор — лесные ягоды, кофе с карамелью или клубника со сливками.'],
 ['gift','Конфеты','Конфеты и батончик','1 700 ₽','4226_0','Подарочная коробка с девятью шоколадными конфетами и батончиком ручной росписи.'],
 ['roll','Десерты','Рулет с вишней','2 100 ₽','4483_0','Меренговый рулет с вишнёвой начинкой, шоколадом и ягодами. Можно обсудить другой декор.'],
 ['bento','Торты','Черника-шоколад','2 000 ₽','4486_0','Бенто весом около 1 кг. Два шоколадных бисквита, черничный чизкейк, крем-чиз с шоколадной крошкой и черничное конфи. Сверху свежая голубика.'],
 ['ruby','Конфеты','Розовый трюфель','По запросу','4249_0','Внутри шоколад Ruby, ягодное пюре и сублимированные ягоды. Снаружи розовый шоколад и хрустящие бусины.'],
 ['cup','Десерты','Капкейки','от 220 ₽ / шт.','4340_0','Ванильные капкейки с ягодной начинкой. Можно подобрать оформление к основному торту.'],
 ['tube','Макарон','Пять макарон в тубусе','800 ₽','4428_0','Соберите пять пирожных для подарка. Прозрачная упаковка с лентой входит в стоимость.'],
 ['honey','Торты','Медовик','2 300 ₽ / кг','4462_3','Тонкие медовые коржи с нежным кремом. Орехи можно убрать. Цена за начинку, декор рассчитывается отдельно.'],
 ['tropic','Торты','Тропический торт','2 500 ₽ / кг','4364_0','Ванильный бисквит с кокосовой пропиткой, манговый чизкейк и ананас. От 1,5 кг. На фото разрез высокого торта с двумя слоями чизкейка.'],
 ['nut','Конфеты','Миндальный трюфель','По запросу','4255_0','Конфета ручной работы в обсыпке из шоколадной вермишели. Укажите в пожеланиях, сколько штук хотите заказать.'],
 ['glass','Десерты','Трайфлы','от 300 ₽','4301_0','Бисквит, начинка и крем в порционных стаканчиках. Клубника или шоколад с карамелью и вишней. 200 мл за 300 ₽, 300 мл за 350 ₽.'],
 ['cherry','Торты','Шоколад и вишня','По запросу','4448_0','Шоколад, вишня и карамель. На фото торт весом 1,5 кг с шоколадными подтёками и венком из свежих ягод.'],
 ['snickers','Торты','Сникерс','По запросу','4460_0','Торт в форме сердца с красными бантами, надписью и маленькими сердечками. Вес на фото 1 кг.'],
 ['carrot','Торты','Морковный торт','По запросу','4440_0','Нежно-розовое и голубое оформление для праздника, на котором гости узнают пол малыша. Вес на фото 1,5 кг.'],
 ['choco','Торты','Шоколадный торт','2 500 ₽ / кг','4434_0','Шоколадный бисквит, карамель с обжаренным фундуком и шоколадный крем-чиз. Торт весом 1 кг со свежими ягодами, шоколадом и поздравлением.']
]
const form=$('#request'), fields=form.elements, product=fields.product, modal=$('#card')
const flavours=['Лесные ягоды','Кофе-карамель','Клубника со сливками']
const lookup=id=>products.find(p=>p[0]===id)
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Chita'}).format(new Date())
fields.date.min=today()
product.add(new Option('Помогите выбрать десерт','help'))
product.add(new Option('Что есть сегодня?','today'))
for(const [id,,name] of products)product.add(new Option(name,id))
let category='Все', expanded=false, picked=null
for(const cat of ['Все','Торты','Макарон','Конфеты','Десерты']){
 const b=document.createElement('button')
 b.textContent=cat
 b.onclick=()=>{category=cat;expanded=false;render()}
 $('#tabs').append(b)
}
function render(){
 for(const b of $('#tabs').children)b.setAttribute('aria-pressed',b.textContent===category)
 const list=products.filter(p=>category==='Все'||p[1]===category)
 $('#grid').innerHTML=list.slice(0,expanded?list.length:8).map(([id,,name,price,pic])=>
  `<button class="item" data-p="${id}"><span class="frame"><img alt="" src="img/${pic}.webp"></span><strong>${name}</strong><em>${price}</em><b aria-hidden="true">↗</b></button>`).join('')
 $('#more').hidden=list.length<=8||expanded
}
render()
$('#more').onclick=()=>{expanded=true;render();$('#grid').children[8].focus({preventScroll:true})}
function openCard(id){
 const [,,name,price,pic,copy]=lookup(id)
 $('#inside').innerHTML=`<img src="img/${id==='velvet'?'4495_1':pic}.webp" alt="${name}"><div><h2 id="cardTitle">${name}</h2><p>${copy}</p><strong>${price}</strong><br><button class="btn" data-choose="${id}">${id==='tube'?'Собрать набор':'Выбрать для заказа'}</button>${id==='mac'?'<p><button class="under" data-choose="tube">Собрать тубус из пяти</button></p>':''}</div>`
 modal.showModal();modal.scrollTop=0
}
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
modal.onclick=e=>{if(e.target===modal)modal.close()}
const toggleMenu=open=>{$('#menu').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 toggleMenu(b===$('#burger')&&!$('#menu').classList.contains('open'))
 if(!b)return
 if(b.dataset.p)openCard(b.dataset.p)
 if('today' in b.dataset)choose('today')
 if(b.dataset.choose){
  modal.close()
  if(b.dataset.choose==='tube')jump('mix')
  else choose(b.dataset.choose)
 }
})
function jump(id){document.getElementById(id).scrollIntoView()}
function choose(id){product.value=id;selection();jump('order')}
function resetStatus(){
 $('#status').textContent=''
 form.querySelector('[type=submit]').hidden=false
}
function selection(){
 resetStatus()
 if(product.value==='today'){fields.date.value=today();fields.date.readOnly=true}
 else{if(fields.date.readOnly)fields.date.value='';fields.date.readOnly=false}
 updateSummary()
}
product.onchange=selection
form.oninput=resetStatus
let amounts=[0,0,0]
const total=()=>amounts.reduce((a,b)=>a+b,0)
const composition=()=>flavours.map((f,i)=>amounts[i]?f+' × '+amounts[i]:'').filter(Boolean).join(', ')
function updateSummary(){
 const box=$('#summary')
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
$('#addMix').onclick=()=>choose('tube')
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
form.onsubmit=async e=>{
 e.preventDefault()
 const status=$('#status'), send=form.querySelector('button'), data=new FormData(form)
 if(send.disabled||send.hidden)return
 if(product.value==='tube'&&total()!==5){status.textContent='Выберите все пять макарон в разделе выше.';return}
 const phone=data.get('phone').replace(/\D/g,'')
 if(!/^[78]\d{10}$/.test(phone)){status.textContent='Укажите 11 цифр номера, начиная с 7 или 8.';fields.phone.focus();return}
 if(data.get('name').trim().length<2){status.textContent='Укажите имя.';fields.name.focus();return}
 const details=['Макет cremecaramel-chita',product.selectedOptions[0].text,product.value==='tube'?composition()+' (800 ₽)':'',product.value==='photo'&&picked?picked.name+', фото https://vk.ru/photo-203485170_'+picked.pid:'',data.get('date'),data.get('how')].filter(Boolean).join(', ')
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
let cat=CATALOG[0], shown=0, cur=0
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
 cur=(i+cat.photos.length)%cat.photos.length
 $('#big').src=`img/cat/${cat.photos[cur]}.webp`;$('#big').alt=`${cat.name}, фото ${cur+1}`
 $('#pcount').textContent=`${cat.name} · ${cur+1} из ${cat.photos.length}`
 if(!photo.open)photo.showModal()
}
$('#gallery').onclick=e=>{const b=e.target.closest('[data-i]');if(b)openPhoto(+b.dataset.i)}
photo.querySelector('.prev').onclick=()=>openPhoto(cur-1)
photo.querySelector('.next').onclick=()=>openPhoto(cur+1)
photo.onclick=e=>{if(e.target===photo)photo.close()}
photo.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')openPhoto(cur-1);if(e.key==='ArrowRight')openPhoto(cur+1)})
let x0=null
photo.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true})
photo.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>45)openPhoto(cur+(dx<0?1:-1));x0=null})
$('#want').onclick=()=>{
 picked={pid:cat.photos[cur],name:cat.name,n:cur+1}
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
