const $=s=>document.querySelector(s)
const on=(s,fn)=>$(s).addEventListener('click',fn)
const img=id=>'img/'+id+'.webp'
const services=[
 ['Ремонт целиком','Квартира, дом или отдельная комната'],
 ['Укладка плитки','Раскладка по дизайн-проекту, подбор плитки Kerama Marazzi','от 2 500 ₽'],
 ['Душевой поддон','Устройство поддона на месте под размеры душевой','от 45 000 ₽'],
 ['Штукатурные и малярные работы','Цементная и гипсовая штукатурка, подготовка стен под покраску','от 600 ₽'],
 ['Декоративная покраска','Эффект песка, шёлка или травертина, аэрография','от 850 ₽'],
 ['Натяжные потолки','Полотна со световыми линиями или точечными светильниками','от 6 000 ₽'],
 ['Установка дверей','Замер проёма и монтаж межкомнатных дверей','от 3 000 ₽'],
 ['Сварочные работы','Откатные ворота, калитки, заборы из профлиста','30–1 300 ₽'],
 ['Полки из керамогранита','Подготовка заготовок в мастерской и монтаж на объекте'],
 ['Укладка ламината','Напольное покрытие и установка плинтусов'],
 ['Сантехника и коммуникации','Установка сантехники, канализация, вентиляция и проверка труб под давлением'],
 ['Загородное строительство','Строительство и отделка частных домов, бетонные работы'],
 ['Другая задача','']
]
const groups=['Все','Санузлы','Клинкер','Комнаты','Детали']
const works=[
 ['Камин в гостиной',2,1,'Клинкер на стене и вокруг топки','Клинкер уложен на термоклей. На втором снимке видна облицовка до затирки швов.',[127,'85-2'],55],
 ['Ванная с нишами',1,1,'Три ниши и фигурный рисунок плитки','В перегородке у ванны три полки с золотистой окантовкой. Рисунок пола повторяется узкой полосой на стенах. В конце серии можно рассмотреть раскладку плитки до укладки.',[133,134,136,135,'89-2','89-0'],48],
 ['Покраска с эффектом песка',3,4,'Нанесение покрытия и готовая фактура','В боковом свете хорошо виден рельеф. На снимках можно сравнить покрытие во время нанесения и после отделки угла.',['81-2','81-0','81-3'],41],
 ['Полка из керамогранита',4,8,'От каркаса до стыка двух плоскостей','Заготовки для полок режем в мастерской. На объекте подгоняем их по ширине ниши. В серии видны каркас, основание и кромка крупным планом.',['134-4','134-3','134-2','134-7','132-0'],50],
 ['Световые линии',3,5,'Натяжной потолок вдоль стены из клинкера','Две линии идут вдоль коридора. На повороте свет очерчивает угол и подчёркивает фактуру кирпичной кладки.',[126,125],27],
 ['Фартук на кухне',3,1,'Белая плитка на двух стенах','Белую плитку уложили со смещением. Фартук продолжается за мойкой и доходит до края угловой столешницы.',[123],55],
 ['Клинкер в прихожей',2,1,'Облицовка проёма и наружного угла','До укладки здесь нужно было рассчитать ряды над дверью и по обе стороны от неё. Посмотрите, как плитка огибает угол у коробки.',['93-0','93-1','93-2'],37],
 ['Межкомнатные двери',4,6,'Два варианта полотен','В одной прихожей установили тёмные двери со светлыми вставками. На последнем снимке другой вариант в процессе монтажа, до установки наличников.',[154,155,156],46],
 ['Ванна с верхним душем',1,10,'Монтаж душевой стойки','Светлая облицовка стен, плитка под дерево на полу. Здесь ещё предстоит закрыть пространство под ванной.',[143,140],50],
 ['Ламинат в комнате',3,9,'Светлый плинтус по периметру','Уложили ламинат, поставили плинтусы и обновили розетки. На втором снимке видно примыкание пола к стене.',['94-0','94-1','94-2'],78],
 ['Орнамент на стенах',1,1,'Отделка небольшого туалета','Внизу плитка под камень, над ней мелкий орнамент. На втором фото видно, как ряды сходятся в углу.',['37-4','37-0'],45],
 ['Порог частного дома',4,1,'Эпоксидная затирка на крыльце','Плиткой закрыты площадка перед дверью и торец ступени. Для швов применили эпоксидную затирку.',[137],63],
 ['Небольшая кухня',3,0,'Акцентная стена и светлый пол','На одной стене геометрический рисунок. Соседние стены оставили однотонными. Два ракурса от двери и от окна.',['18-3','18-1'],44],
 ['Стеклохолст под покраску',4,3,'Подготовка стен','Приклеиваем стеклохолст и разравниваем его у откосов. Для подготовки стен на этом объекте использовали материалы Danogips.',['106-2','106-1'],33],
 ['Опрессовка труб',4,10,'Проверка системы перед заливкой','Пока трубы открыты, проверяем герметичность системы под давлением. На фото ручной опрессовочный насос.',['108-0'],68],
 ['Свет над душевой',1,5,'Точечное освещение','Три светильника в натяжном потолке над душевой кабиной.',[122],40]
]
const project=$('#project'),ask=$('#ask'),form=$('#lead'),fields=form.elements
const menu=$('#menu')
function toggle(open){menu.setAttribute('aria-expanded',open);$('#nav').classList.toggle('open',open)}
on('#menu',()=>toggle(menu.getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggle(false)
 if(project.open&&['ArrowRight','ArrowLeft'].includes(e.key))move(e.key==='ArrowRight'?1:-1)
})
for(const el of document.querySelectorAll('dialog')){
 el.querySelector('.close').onclick=()=>el.close()
 el.addEventListener('click',e=>{
 const b=el.getBoundingClientRect()
 if(e.target===el&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))el.close()
 })
}
let slide=0
const featured=[[1,'Встроенные ниши',34,32,40],[0,'Облицовка камина',42,51,50],[4,'Световые линии',24,23,22]]
function show(n){
 slide=(n+featured.length)%featured.length
 const [idx,tip,left,top,pos]=featured[slide],w=works[idx]
 const pic=$('#mainPic')
 pic.src=img(w[5][0]);pic.alt=w[0];pic.style.objectPosition='50% '+pos+'%'
 $('#point b').textContent=tip
 $('#point').style.left=left+'%';$('#point').style.top=top+'%'
 $('#inspect small').textContent='0'+(slide+1)+' / 03'
 $('#inspect span').textContent=slide===0?'Совмещённый санузел':w[0]
}
on('.stage .prev',()=>show(slide-1))
on('.stage .next',()=>show(slide+1))
for(const el of ['#inspect','#point'])on(el,()=>openWork(featured[slide][0]))
function swipe(selector,fn){
 let x,y
 $(selector).addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
 $(selector).addEventListener('touchend',e=>{const d=x-e.changedTouches[0].clientX;if(Math.abs(d)>55&&Math.abs(d)>Math.abs(y-e.changedTouches[0].clientY)*1.5)fn(Math.sign(d))})
}
swipe('.stage',d=>show(slide+d))
let filter=0,all=false,job,frame
const arrow='<svg class="up"><use href="#arr"/></svg>'
groups.forEach((g,i)=>{
 const b=document.createElement('button');b.textContent=g;b.className='filter'
 b.onclick=()=>{filter=i;all=false;gallery()}
 $('#filters').append(b)
})
function gallery(){
 document.querySelectorAll('.filter').forEach((b,i)=>{b.classList.toggle('active',i===filter);b.setAttribute('aria-pressed',i===filter)})
 const grid=$('#gallery'),more=$('#more')
 grid.replaceChildren()
 const list=works.map((w,i)=>i).filter(i=>!filter||works[i][1]===filter)
 for(let idx of list.slice(0,all?list.length:6)){
  const [name,,,sub,,photos,pos]=works[idx],b=document.createElement('button')
  b.className='card'
  b.innerHTML='<span class="cover"><img alt="" src="'+img(photos[0])+'" style="object-position:50% '+pos+'%"><i>'+arrow+'</i>'+(photos.length>1?'<em>'+photos.length+' фото</em>':'')+'</span><strong>'+name+'</strong><small>'+sub+'</small>'
  b.onclick=()=>openWork(idx)
  grid.append(b)
 }
 more.hidden=list.length<=6
 more.textContent=all?'Свернуть работы':'Ещё '+(list.length-6)+' работ'
}
gallery()
on('#more',()=>{all=!all;gallery();if(!all)$('#work').scrollIntoView();else $('#gallery').children[6].focus({preventScroll:true})})
function openWork(idx){
 job=works[idx]
 $('#jobTitle').textContent=job[0];$('#jobDesc').textContent=job[4]
 $('#thumbs').replaceChildren()
 $('.viewer .arrows').hidden=$('#thumbs').hidden=$('#frame').hidden=job[5].length===1
 job[5].forEach((pic,k)=>{
  const b=document.createElement('button')
  b.innerHTML='<img alt="Фото '+(k+1)+'" src="'+img(pic)+'">'
  b.onclick=()=>setFrame(k)
  $('#thumbs').append(b)
 })
 setFrame(0)
 project.showModal();project.scrollTop=0
}
function setFrame(k){
 frame=k;const photos=job[5]
 $('#fullPic').src=img(photos[k]);$('#fullPic').alt=job[0]+', фото '+(k+1)
 $('#frame').textContent='Фото '+(k+1)+' из '+photos.length
 Array.from($('#thumbs').children).forEach((b,i)=>b.setAttribute('aria-pressed',k===i))
}
function move(d){setFrame((frame+d+job[5].length)%job[5].length)}
on('.viewer .next',()=>move(1));on('.viewer .prev',()=>move(-1));swipe('.viewer',move)
services.forEach(([name,desc,price],i)=>{
 fields.service.add(new Option(name,name))
 if(i===0||!desc)return
 const b=document.createElement('button')
 b.className='service'
 b.innerHTML='<span><strong>'+name+'</strong><small>'+desc+'</small></span><em>'+(price||'По запросу')+'</em><b>'+arrow+'</b>'
 b.onclick=()=>request(i)
 $('#prices').append(b)
})
let example='',busy=false
function clearSample(){example='';$('#sample').hidden=true}
function resetDetails(){
 fields.area.value='';fields.comment.value=''
 fields.place.selectedIndex=fields.service.selectedIndex===11?1:0
 clearSample()
 $('#error').textContent=''
}
fields.service.onchange=resetDetails
on('#sample button',clearSample)
function request(i,photo=false){
 if(!busy){
 fields.service.selectedIndex=i
 resetDetails()
 if(photo){
  $('#sample').hidden=false
  $('#sample img').src=img(job[5][frame])
  const label=job[0]+', фото '+(frame+1)
  $('#sample span').textContent=label
  example=label+' '+new URL(img(job[5][frame]),location.href).href
  if([137,127].includes(job[5][0]))fields.place.selectedIndex=1
 }
 form.hidden=false;$('#sent').hidden=true
 }
 ask.showModal();ask.scrollTop=0
}
on('#like',()=>{project.close();request(job[2],true)})
for(const b of ['#start','#whole','#end'])on(b,()=>request(0))
const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec"
const clean=s=>s.trim().replace(/\s+/g,' ')
form.addEventListener('submit',async e=>{
 e.preventDefault()
 if(busy)return
 const err=$('#error')
 function invalid(field,msg){err.textContent=msg;field.focus();field.setAttribute('aria-invalid','true')}
 for(const f of form.elements)f.removeAttribute('aria-invalid')
 const area=clean(fields.area.value),name=clean(fields.name.value),phone=clean(fields.phone.value)
 if(area&&(!/^\d{1,5}([.,]\d{1,2})?$/.test(area)||+area.replace(',','.')<=0))return invalid(fields.area,'Укажите площадь числом больше нуля или оставьте поле пустым.')
 if(!/\p{L}.*\p{L}/u.test(name))return invalid(fields.name,'Введите имя, минимум две буквы.')
 if(!/^\+?[\d\s()–-]+$/.test(phone)||!/^([78])?\d{10}$/.test(phone.replace(/\D/g,'')))return invalid(fields.phone,'Проверьте номер. Например, +7 900 000-00-00.')
 const details=['Макет rem-spb-rf',fields.service.value,fields.place.value,area&&area+' м²',example].filter(Boolean).join(', ')
 const payload={site:location.hostname,name,phone,details,comment:clean(fields.comment.value),website:fields.website.value}
 err.textContent='';busy=true
 const send=$('#lead [type=submit]')
 const saved=send.innerHTML
 send.textContent='Отправляем…'
 for(const f of form.elements)f.disabled=true
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)})
  if(!res.ok||!(await res.json()).ok)throw Error()
  form.reset();form.hidden=true;$('#sent').hidden=false
 }catch{
  err.innerHTML='Не удалось подтвердить отправку. Данные сохранены в форме. Попробуйте ещё раз или <a href="tel:+79216536328">позвоните Дмитрию</a>.'
 }finally{
  busy=false;send.innerHTML=saved
  for(const f of form.elements)f.disabled=false
 }
})
on('#technique',()=>{openWork(2);setFrame(1)})
