const tags=['Все','День рождения','Свадьба','Для близких','Выписка','Гендер-пати','Оформление']
const ask='По запросу', card='от 1 700 ₽'
const works=[
['a456240175','На встречу малыша','4',ask,'Сердце с благодарностью маме, имя новорождённого и первые важные цифры на шарах. Украшаем и комнату к приезду семьи.'],
['p14765827','Цифры и бабочка','1','3 000–5 000 ₽','Готовые наборы на день рождения с фольгированными цифрами, фигурами и латексными шарами. Укажите возраст и любимые цвета.'],
['a456240179','Букет с пожеланиями','23',ask,'Мягкий розовый цвет, серебряные звёзды и короткие пожелания на сердцах. Напишите, что сказать близкому человеку.'],
['a456240181','Фотозона с облаком','146',ask,'Объёмная стена из шаров с золотыми акцентами. Для расчёта укажите ширину свободного места и дату праздника.'],
['a456240173','Открытка с сердцами','13',card,'Тёплые слова и букет красных сердец на большой открытке. Можно заменить силуэт фотографией или шаржем.'],
['a456240172','Первый день рождения','1','1 500–3 000 ₽','В детских наборах можно сочетать пастельные цвета, цифру и шар с именем. Указан диапазон для детской серии, точную стоимость примера уточним.'],
['p11258701','Роза в шаре','23',ask,'Роза внутри прозрачного шара. Цвет оформления, декор и фразу на шаре подберём для получателя.'],
['w1271-456240224','Коробка для гендер-пати','5',ask,'Под крышкой спрятаны шары нужного цвета. На коробке можно написать два варианта отчества, как в этом заказе.'],
['p15282760','Свадебная открытка','2',card,'Имена пары, дата свадьбы и силуэт молодожёнов. Оформим в оттенках торжества.'],
['p15036927','Сердце с фотографиями','13','от 5 500 ₽','Большие цифры, фотографии и личная надпись на шаре-сердце. В пожеланиях укажите возраст и текст.'],
['p10061625','Фонтан из шаров','12346','от 300 ₽','Гелиевые шары на разной высоте держатся на одном грузике. Фонтан легко перенести со стола подарков в фотозону.'],
['p10080165','Мальчик или девочка?','5',ask,'Внутри большого чёрного шара спрятано конфетти розового или голубого цвета.'],
['a456240174','Мишка в шаре','134',ask,'Прозрачный шар с игрушкой, атласным бантом и именной коробкой.'],
['p10075094','Коробка-сюрприз','135','от 1 350 ₽','Снимите крышку, и шары взлетят вверх. Размеры коробок от 30 × 30 до 70 × 70 см.'],
['p10061599','Прозрачный шар баблс','13','от 1 650 ₽','Добавим внутрь маленькие шары, блёстки или перья. Снаружи можно написать имя, поздравление или дату.'],
['a456240177','Любимый герой','1',ask,'Цифра и фигура из любимого мультфильма. Напишите, кого любит ребёнок, чтобы мы проверили наличие.'],
['a456240178','Открытка для молодожёнов','2',card,'Поздравление, имена и конверт для подарка в одной композиции с шарами и бабочками.'],
['a456240171','Для лучшей мамы','3',ask,'Красные сердца и нежный рисунок на большом белом шаре. Подберём слова для вашей мамы.'],
['p11236384','Стойка с цифрой','16',ask,'Объёмная композиция на основании из шаров. Подберём цифру и фигуру в тему дня рождения.'],
['p10083339','Воздушный шар','13','от 1 500 ₽','Шар с надписью над корзинкой. Наполнитель можно выбрать, здесь внутри сладости.'],
['p10086871','Розовое облако','4',ask,'Фольгированные сердечки и фигуры в окружении розовых и белых шаров на выписку.'],
['p10061649','Фольгированные цифры','16',ask,'Высота цифры с гелием 102 см. Укажите нужное число, и мы рассчитаем набор.'],
['p11236399','Букет из сердец','13',ask,'На каждом фольгированном сердце своё пожелание. Можно собрать букет из признаний для подруги.'],
['a456240176','Тюльпаны и ромашки','3',ask,'Букет из воздушных шаров с большим белым бантом.'],
['p10061496','Латексные шары','12346',ask,'Шары 30 см с гелием. Пастельные, зеркальные, с рисунком или конфетти. Обработка для долгого полёта включена.'],
['w1269-456240207','Сиреневый набор с именем','1',ask,'В заказе для Вероники на одной стороне шара написано имя, на другой указан возраст.'],
['p10086861','Фигуры из фольги','1',ask,'От строительной техники до сказочных героев. Наличие вашей фигуры лучше уточнить заранее.'],
['a456239109','Оформление зала','126',ask,'Крупные звёзды, прозрачные шары и небольшие группы у пола. Для расчёта напишите размеры зала.'],
['p11236409','Выпускной','6',ask,'Арки, колонны и фигуры из шаров для праздника в школе или детском саду. Укажите год выпуска.'],
['a456239017','Золото и конфетти','1236',ask,'Зеркальные шары рядом с прозрачными шарами, наполненными золотым конфетти.']
]
let active=0,expanded=false,choice,source
const arrow='<svg aria-hidden="true"><use href="#next"/></svg>'
const extras=[['Пневмохлопушка 20 см','300 ₽','Розовое конфетти'],['Огнетушитель с краской Холи','2 500 ₽','Для цветного облака на фотосессии'],['Футбольный мяч для гендер-пати','1 990 ₽','Мяч и два пакета краски Холи']]
function showModal(dialog){dialog.showModal();dialog.scrollTop=0}
const shades={
 'Белый':'#fffefa','Жемчуг':'#f1e4ce','Золото':'#cf9b46','Серебро':'#cccdd2','Графит':'#35313a',
 'Лаванда':'#c5b4e2','Розовый':'#efafbf','Пудра':'#eec7bd','Голубой':'#a8def4','Бирюза':'#48afa9','Синий':'#3965a6',
 'Красный':'#c51f31','Персик':'#fec1a3','Зелёный':'#8ba95c','Бордовый':'#78243c','Жёлтый':'#ffce38','Бронза':'#b37437'
}
const palettes=[
 'Белый Золото Жемчуг','Розовый Голубой Лаванда','Пудра Серебро Белый','Розовый Золото Белый',
 'Красный Белый Графит','Жемчуг Лаванда Белый','Белый Красный Золото','Белый Золото',
 'Розовый Серебро Белый','Пудра Жемчуг Розовый','Розовый Жемчуг Серебро','Графит Розовый Голубой',
 'Жемчуг Белый Золото','Графит Серебро Белый','Золото Бронза Персик','Лаванда Синий Голубой',
 'Пудра Серебро Белый','Красный Белый','Бронза Красный Жёлтый','Бордовый Жемчуг Золото',
 'Розовый Белый Пудра','Серебро Графит Белый','Красный Белый','Персик Белый Зелёный',
 'Лаванда Серебро Белый','Лаванда Жемчуг','Жёлтый Голубой Синий','Бирюза Серебро Белый',
 'Жёлтый Красный Голубой','Золото Жемчуг'
]
function swatches(row,names=false){
 const colors=palettes[works.indexOf(row)].split(' ')
 return '<span class="swatches" aria-hidden="true">'+colors.map(c=>'<i style="--paint:'+shades[c]+'"></i>').join('')+'</span>'+
 (names?colors.join(', ').toLowerCase():'')
}
const storageKey='nevesomost35.saves'
const saved=new Set()
try{
 const ids=JSON.parse(localStorage.getItem(storageKey))
 for(const w of works)if(ids?.includes(w[0]))saved.add(w[0])
}catch{}
let onlySaved=false, viewing, sequence
const heartIcon='<svg aria-hidden="true"><use href="#heart"/></svg>'
function heartState(button,row){
 const on=saved.has(row[0]),title=on?'Убрать из избранного':'В избранное'
 button.setAttribute('aria-pressed',String(on))
 button.setAttribute('aria-label',title+' · '+row[1])
 if(button.querySelector('span'))button.querySelector('span').textContent=title
}
function countSaved(){
 $('#saved b').textContent=saved.size
 $('#saved').setAttribute('aria-pressed',String(onlySaved))
}
function toggle(row){
 if(saved.has(row[0]))saved.delete(row[0])
 else saved.add(row[0])
 try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{}
 countSaved()
 const btn=$('#fav-'+row[0])
 if(btn)heartState(btn,row)
 if($('#detail').open)heartState($('.saveDetail'),row)
 else if(onlySaved){
  const pos=all('.fav').indexOf(btn)
  render()
  const hearts=all('.fav')
  const target=hearts[pos]||hearts.at(-1)||$('#browse')
  target.focus({preventScroll:true})
 }
}
function pickWork(row){
 const [img,title,tag,price,desc]=row
 viewing=row
 $('#large').src='img/'+img+'.webp';$('#large').alt=title
 $('#name').textContent=title;$('#cost').textContent=price;$('#desc').textContent=desc
 $('#position').textContent=(sequence.indexOf(row)+1)+' из '+sequence.length
 $('.pager').hidden=sequence.length===1
 $('#colors').innerHTML=swatches(row,true)
 heartState($('.saveDetail'),row)
 $('#select').onclick=()=>{$('#detail').close();order([title,price],$('#large').src)}
 if(!$('#detail').open)showModal($('#detail'))
 $('#detail').scrollTop=0
}
function moveWork(step){
 pickWork(sequence[(sequence.indexOf(viewing)+step+sequence.length)%sequence.length])
}
$('#prev').onclick=()=>moveWork(-1)
$('#nextWork').onclick=()=>moveWork(1)
$('#detail').onkeydown=e=>{
 if(e.key==='ArrowRight')moveWork(1)
 if(e.key==='ArrowLeft')moveWork(-1)
}
$('.saveDetail').onclick=()=>toggle(viewing)
$('#detail').onclose=()=>{
 if(onlySaved&&sequence.some(row=>!saved.has(row[0])))render()
}
function render(){
 countSaved()
 all('.filters button').forEach((el,i)=>el.setAttribute('aria-pressed',!onlySaved&&active===i))
 const rows=works.filter(w=>onlySaved?saved.has(w[0]):!active||w[2].includes(active))
 $('#empty').hidden=!!rows.length
 $('.grid').replaceChildren()
 for(let row of rows.slice(0,expanded||active||onlySaved?rows.length:8)){
  const article=document.createElement('article')
  article.className='product'
  const b=document.createElement('button')
  b.className='item'
  if(['p10061625','p10061496','p11236384','p10083339','p11236409','a456239109'].includes(row[0]))b.classList.add('whole')
  b.innerHTML='<img loading="lazy" src="img/'+row[0]+'.webp" alt=""><span class="title">'+row[1]+'</span><small>'+row[3]+'</small>'+swatches(row)+arrow
  b.onclick=()=>{sequence=rows;pickWork(row)}
  const fav=document.createElement('button')
  fav.id='fav-'+row[0];fav.className='fav';fav.innerHTML=heartIcon
  heartState(fav,row);fav.onclick=()=>toggle(row)
  article.append(b,fav)
  $('.grid').append(article)
 }
 if(!onlySaved&&(active===5||(!active&&expanded))){
  let extra=document.createElement('div')
  extra.className='extras'
  extra.innerHTML='<h3>Ещё для гендер-пати</h3>'
  for(let [title,price,desc] of extras){
   let b=document.createElement('button')
   b.innerHTML='<span>'+title+'<small>'+desc+'</small></span><b>'+price+'</b>'+arrow
   b.onclick=()=>order([title,price,desc])
   extra.append(b)
  }
  $('.grid').append(extra)
 }
 $('#expand').hidden=!!active||onlySaved
 $('#expand').textContent=expanded?'Свернуть каталог':'Показать все работы ('+works.length+')'
}
tags.forEach((s,i)=>{
 let b=document.createElement('button')
 b.textContent=s;b.onclick=()=>{onlySaved=false;active=i;expanded=false;render()}
 $('.filters').append(b)
})
$('#saved').onclick=()=>{onlySaved=!onlySaved;render()}
$('#browse').onclick=()=>{onlySaved=false;active=0;expanded=false;render();$('#saved').focus()}
$('#expand').onclick=()=>{expanded=!expanded;render();if(!expanded)$('#catalog').scrollIntoView()}
render()
function menu(on){$('#menu').classList.toggle('open',on);$('#burger').setAttribute('aria-expanded',on)}
$('#burger').onclick=()=>menu(!$('#menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
for(const b of all('.close,.closeDone'))b.onclick=()=>b.closest('dialog').close()
for(const d of all('dialog'))d.onclick=e=>{if(e.target===d&&!$('#send').disabled){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
function resetPhoto(){
 portrait=null
 if(source)URL.revokeObjectURL(source)
 source=null
 $('#crop').hidden=$('#remove').hidden=true
 $('#file').value=''
 $('#pick span').textContent='Загрузить фото'
 $('#zoom').value=1;$('#x').value=$('#y').value=50
 $('#hint').textContent='Фото останется на вашем устройстве.'
 draw()
}
$('#remove').onclick=resetPhoto
$('#file').onchange=async e=>{
 const file=e.target.files[0]
 if(!file)return
 resetPhoto()
 if(!/^image\/(jpeg|png|webp|gif|avif|bmp|heic|heif)$/i.test(file.type)||file.size>20*1024*1024){$('#hint').textContent='Выберите фото JPG, PNG или WebP до 20 МБ.';return}
 const img=new Image(),url=URL.createObjectURL(file)
 source=url;img.src=url
 try{await img.decode()}catch{if(source===url){resetPhoto();$('#hint').textContent='Не удалось открыть фото. Попробуйте JPG или PNG.'}return}
 if(source!==url)return
 portrait=img;$('#crop').hidden=$('#remove').hidden=false
 $('#pick span').textContent='Заменить фото';draw()
}
for(const el of all('#words,#crop input'))el.oninput=draw
all('[name=kind]').forEach(r=>r.onchange=()=>{$('#mode').textContent=r.value==='Шарж'?'Шарж нарисует мастер по фотографии. На эскизе виден исходный снимок.':'Показан пример расположения фото и текста. Цвет шаров можно изменить при заказе.'})
$('#big').onclick=()=>showModal($('#zoomed'))
$('#save').onclick=()=>{
 const link=document.createElement('a')
 link.href=$('#preview').toDataURL();link.download='nevesomost.png';link.click()
}
$('#choose').onclick=()=>{
 const msg=$('#words').value.trim()
 order(['Открытка-гигант',card,$('[name=kind]:checked').value,'Надпись «'+msg+'»',portrait?'Фото примерено, файл отдельно':'Без загруженного фото'],$('#preview').toDataURL())
}
const form=$('#lead'),send=$('#send'),fields=form.elements
$('#custom').onclick=()=>order(['Индивидуальное оформление'])
function order(selection,image){
 if(image)$('#chosen').src=image
 else $('#chosen').removeAttribute('src')
 $('#chosen').hidden=!image
 fields.comment.placeholder=selection[0]==='Индивидуальное оформление'?'Какой праздник, для кого и в каких цветах?':'Например, белые и золотые шары'
 if(choice&&choice[0]!==selection[0])fields.comment.value=''
 choice=selection
 $('#summary').textContent=selection.join(' · ')
 $('#done').hidden=$('#error').hidden=true;form.hidden=false
 const now=new Date()
 fields.date.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
 showModal($('#order'))
}
fields.phone.oninput=()=>fields.phone.setCustomValidity('')
$('#order').oncancel=e=>{if(send.disabled)e.preventDefault()}
const clean=s=>s.trim().replace(/[\r\n\u2028\u2029]+/g,' / ')
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
$('#order').addEventListener('close',()=>$('#chosen').removeAttribute('src'))
form.onsubmit=async e=>{
 e.preventDefault()
 if(send.disabled||fields.website.value)return
 const tel=fields.phone.value.trim()
 if(!/^\+?[\d() -]+$/.test(tel)||!/^([78])?\d{10}$/.test(tel.replace(/\D/g,''))){
  fields.phone.setCustomValidity('Введите 10 цифр или 11 цифр с 7 или 8 в начале')
  fields.phone.reportValidity();return
 }
 const data={site:location.hostname,name:clean(fields.person.value),phone:tel,details:['Макет nevesomost35',...choice.map(clean),'Дата '+fields.date.value.split('-').reverse().join('.')].join(', '),comment:clean(fields.comment.value),website:''}
 send.disabled=$('#order .close').disabled=true;send.textContent='Отправляем…';$('#error').hidden=true
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),24000)
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:ctrl.signal})
  if(!res.ok||!(await res.json()).ok)throw Error()
  form.reset();form.hidden=true;$('#done').hidden=false;$('.closeDone').focus()
 }catch{$('#error').hidden=false;$('#error').scrollIntoView({block:'nearest'})}
 finally{clearTimeout(timeout);send.disabled=$('#order .close').disabled=false;send.textContent='Отправить тестовую заявку'}
}

// Keep the picture and field together in the visible area above the mobile keyboard.
const writing=$('.writeArea'), words=$('#words'), viewport=window.visualViewport
const smallScreen=matchMedia('(max-width:760px)')
function fitEditor(){
 if(!writing.classList.contains('editing'))return
 if(!smallScreen.matches){endWriting();return}
 const height=viewport?.height||innerHeight
 writing.style.setProperty('--visible',height+'px')
 writing.style.setProperty('--offset',(viewport?.offsetTop||0)+'px')
 writing.classList.toggle('compact',height<370)
}
function endWriting(){
 if(!writing.classList.contains('editing'))return
 writing.classList.remove('editing','compact')
 $('.writeSlot').style.height=''
 if(document.activeElement===words)words.blur()
}
words.addEventListener('focus',()=>{
 if(!smallScreen.matches)return
 $('.writeSlot').style.height=writing.offsetHeight+'px'
 writing.classList.add('editing')
 fitEditor()
 requestAnimationFrame(fitEditor)
})
writing.addEventListener('focusout',e=>{
 if(!writing.contains(e.relatedTarget))endWriting()
})
writing.addEventListener('keydown',e=>{if(e.key==='Escape')endWriting()})
$('#finish').onclick=endWriting
// Replace only the original example when the buyer starts typing.
const initialText=words.defaultValue
words.addEventListener('focus',()=>{
 if(words.value===initialText)words.select()
})
viewport?.addEventListener('resize',fitEditor)
viewport?.addEventListener('scroll',fitEditor)
window.addEventListener('resize',fitEditor)
