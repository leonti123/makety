  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $ = s=>document.querySelector(s)
const cakes = [
 [791,'Мой космос','С надписью',58],
 [808,'Бабочки','Нежные',65],
 [781,'Хомячок','Детские',48],
 [839,'Для мамы','С ягодами',79],
 [835,'Котики в два яруса','Детские',34],
 [769,'Люблю тебя','Бенто',79],
 [752,'Атласные банты','Нежные',86],
 [798,'Автолюбитель','Детские',61],
 [754,'Всё только начинается','Бенто',79],
 [832,'Лягушонок','Детские',67],
 [788,'Малина и голубика','С ягодами',59],
 [829,'Розовый винтаж','С надписью',72]
]
const tastes=[
 ['Три шоколада','1 700','Шоколадный бисквит и бельгийский шоколад.'],
 ['Лаванда','1 600','Бисквит с цветками лаванды, сливочный крем-чиз и смородиновый конфитюр.'],
 ['Вишня-шоколад','1 500','Шоколадный бисквит, крем-чиз и вишнёвое конфи.'],
 ['Молочный ломтик','1 600','Шоколадный бисквит и молочное суфле. Можно добавить шоколадный мусс.'],
 ['Ванильный бархат с малиной','1 500','Нежный бисквит и малиновое конфи.'],
 ['Красный бархат','1 500','Бисквит и крем-чиз на сливках. По желанию добавлю малину или клубнику.'],
 ['Нежность','1 500','Классический бисквит, крем-чиз и конфи из вишни, клубники, малины или смеси ягод.'],
 ['Молочная девочка','1 550','Коржи на сгущённом молоке. Крем на выбор, можно добавить ягодное конфи.'],
 ['Восторг','1 500','Шоколадный бисквит на кефире, сметанно-сливочный крем и шоколадная стружка.'],
 ['Клубничный бум','1 450','Ванильный бисквит, клубничный йогурт с кусочками ягод.'],
 ['Медовик','1 600','Медовые коржи, сметанно-сливочный или сметанно-шоколадный крем с грецким орехом.']
]
const reviews=[
 [791,'Марина','Наш тортик, вживую ещё лучше. Очень вкусный, за тортиками обращаемся только к Насте!'],
 [832,'Олька','Спасибо большое, тортики замечательные, очень вкусно, сочно, красиво!!!'],
 [798,'Олька','Спасибо огромное за такую красоту!!! А вкус бесподобный!!! Вишня в начинке обалденная!!!']
]
const arrow='<svg aria-hidden="true"><use href="#right"/></svg>'
const menu=$('.menu'),nav=$('#nav')
function showMenu(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
}
menu.onclick=()=>showMenu(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false)})
document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)})
const phrase=$('#phrase')
const clean=s=>s.replace(/\s+/gu,' ').trim()
function preview(){
 const value=clean(phrase.value)
 $('#count').textContent=phrase.value.length+' / 32'
 const g=$('#icing')
 g.replaceChildren()
 if(!value)return
 const ctx=document.createElement('canvas').getContext('2d')
 ctx.font='700 40px Onest'
 const measure=s=>ctx.measureText(s).width
 let best={size:0}
 for(let k=1;k<=3;k++){
  const chars=Array.from(value)
  let lines=[]
  for(let i=k;i>0&&chars.length;i--){
   let mid=Math.ceil(chars.length/i)
   if(i>1){
    const spaces=chars.map((c,j)=>c===' '?j:0).filter(j=>j>0&&Math.abs(j-mid)<=Math.max(3,mid*.4))
    if(spaces.length)mid=spaces.sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid))[0]
   }
   lines.push(chars.splice(0,mid).join('').trim())
   if(chars[0]===' ')chars.shift()
  }
  const size=Math.min(48,142/lines.length,...lines.map(x=>40*193/measure(x)))
  if(size>best.size)best={lines,size}
 }
 best.lines.forEach((line,i)=>{
  const t=document.createElementNS(g.namespaceURI,'text')
  t.textContent=line
  t.setAttribute('y',(i-(best.lines.length-1)/2)*best.size*1.08+best.size*.33)
  t.style.fontSize=best.size+'px'
  g.append(t)
 })
}
phrase.oninput=()=>{phrase.value=phrase.value.replace(/[\n\r]/g,' ');preview()}
document.fonts.ready.then(preview)
$('.ideas').onclick=e=>{if(e.target.matches('button')){phrase.value=e.target.textContent;preview()}}
const filters=['Все',...new Set(cakes.map(c=>c[2]))]
$('#filters').innerHTML=filters.map(f=>'<button>'+f+'</button>').join('')
function gallery(filter){
 document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter))
 $('#gallery').innerHTML=cakes.filter(c=>filter==='Все'||filter===c[2]).map(([id,title,,pos])=>
 '<button class="card" data-order="'+id+'"><img loading="lazy" src="img/'+id+'.webp" style="object-position:50% '+pos+'%" alt=""><span>'+title+arrow+'</span></button>').join('')
}
gallery('Все')
$('#filters').onclick=e=>{if(e.target.matches('button'))gallery(e.target.textContent)}
$('#list').innerHTML=tastes.map(([name,price,desc],i)=>'<button class="taste" data-order="0" data-taste="'+i+'"><span>'+name+'</span><b>'+price+' ₽</b><small>'+desc+'</small>'+arrow+'</button>').join('')
$('#reviews').innerHTML=reviews.map(([id,name,text])=>'<blockquote><div><img loading="lazy" src="img/'+id+'.webp" alt="'+cakes.find(c=>c[0]===id)[1]+'"><b>'+name+'<small>Комментарий в ВК</small></b></div>'+text+'</blockquote>').join('')
const dialog=$('#order'),form=$('#request'),design=$('#design'),flavor=$('#flavor'),size=$('#size'),words=$('#words'),send=$('#send'),error=$('#error')
design.add(new Option('Своя идея','0'))
cakes.forEach(([id,name,type])=>design.add(new Option((type==='Бенто'?'Бенто · ':'')+name,id)))
flavor.add(new Option('Обсудить с кондитером',''))
tastes.forEach(([name],i)=>flavor.add(new Option(name,i)))
const date=$('#date')
date.min=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'})
const isBento=()=>['769','754'].includes(design.value)
function showTaste(){
 $('#inside').textContent=flavor.value===''?'':tastes[flavor.value][2]
}
function showSize(){
 $('#spec').textContent=isBento()?size.selectedOptions[0].textContent+' · начинку согласуем отдельно':'Стоимость зависит от веса и декора.'
}
function selectCake(){
 const [id,title,,pos]=cakes.find(c=>c[0]===Number(design.value))||[0,'Своя идея',null,50]
 $('#type').textContent=isBento()?'Бенто':'Торт на заказ'
 $('#orderTitle').textContent=title
 const img=$('#chosen')
 img.src='img/'+(id||'marti')+'.webp'
 img.alt=title
 img.style.objectPosition='50% '+pos+'%'
 $('#kg').hidden=isBento()
 $('#cm').hidden=!isBento()
 $('#weight').value=''
 size.value='10'
 words.value=id===829?clean(phrase.value):''
 words.maxLength=id===829?32:70
 showSize()
 showTaste()
}
words.oninput=()=>{if(design.value==='829'){phrase.value=words.value;preview()}}
design.onchange=selectCake
size.onchange=showSize
flavor.onchange=showTaste
function closeOrder(){if(!send.disabled)dialog.close()}
$('.close').onclick=closeOrder
$('#sent button').onclick=closeOrder
dialog.oncancel=e=>{if(send.disabled)e.preventDefault()}
dialog.addEventListener('click',e=>{
 const r=dialog.getBoundingClientRect()
 if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closeOrder()
})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-order]')
 if(!b)return
 form.reset()
 error.textContent=''
 form.hidden=false
 $('#sent').hidden=true
 design.value=b.dataset.order
 flavor.value=b.dataset.taste??''
 selectCake()
 size.value=b.dataset.size??'10'
 showSize()
 dialog.showModal()
 dialog.scrollTop=0
})
function invalid(input,message){
 error.textContent=message
 input.setCustomValidity(message);input.reportValidity();input.setCustomValidity('')
 input.focus()
}
form.onsubmit=async e=>{
 e.preventDefault()
 if(send.disabled)return
 const f=form.elements
 const name=clean(f.namedItem('name').value),phone=clean(f.phone.value)
 error.textContent=''
 if(!/\p{L}/u.test(name))return invalid(f.namedItem('name'),'Укажите имя.')
 if(!/^[+]?[- ()0-9]+$/.test(phone)||!/^([78]?\d{10})$/.test(phone.replace(/\D/g,'')))return invalid(f.phone,'Проверьте номер телефона, например +7 900 000-00-00.')
 if(!date.validity.valid)return invalid(date,'Выберите сегодняшнюю или будущую дату.')
 const parts=['Макет marti-cakes',design.selectedOptions[0].textContent]
 if(design.value!=='0')parts.push('работа №'+design.value)
 if(isBento())parts.push(size.selectedOptions[0].textContent)
 else if(clean($('#weight').value))parts.push('вес '+clean($('#weight').value))
 if(date.value)parts.push(date.value.split('-').reverse().join('.'))
 if(flavor.value!=='')parts.push('начинка '+tastes[flavor.value][0])
 if(clean(words.value))parts.push('надпись «'+clean(words.value)+'»')
 const data={site:location.hostname,name,phone,details:parts.join(', '),comment:clean(f.comment.value),website:f.website.value}
 send.disabled=true;send.textContent='Отправляю…'
 const fields=[...form.querySelectorAll('input,textarea,select')]
 fields.forEach(x=>x.disabled=true)
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(20000)})
  if(!res.ok||!(await res.json()).ok)throw Error()
  form.hidden=true;$('#sent').hidden=false;dialog.scrollTop=0;$('#sent button').focus()
 }catch{
  error.innerHTML='Не удалось подтвердить отправку. Попробуйте ещё раз или <a target="_blank" rel="noopener" href="https://vk.ru/marti_cakes">напишите в ВК</a>.'
  error.scrollIntoView({block:'nearest'})
 }finally{
  send.disabled=false;send.textContent='Отправить тестовую заявку'
  fields.forEach(x=>x.disabled=false)
 }
}
