  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const projects=[
 ['Кухня на Судостроительной','Семья Анастасии заказала мебель сразу для всей квартиры. Мойку вынесли на короткую сторону кухни. Рядом с холодильником встроили технику в пенал, а под потолком добавили ещё ряд шкафов.',5434,[0,1,2,4],'R',[320,170],[[49,23,'Верхний ряд для редко используемой посуды'],[44,52,'Фартук и столешница в одном тоне'],[68,60,'Встроенная техника в пенале']]],
 ['Графит и дерево','Вся кухня уместилась вдоль одной стены. Между плитой и мойкой оставили место для готовки, а верхние шкафы расположили по обе стороны от вытяжки.',5443,[0,2,1],'I',[340,255],[[67,30,'Два ряда шкафов до потолка'],[33,47,'Вытяжка прямо над варочной панелью'],[70,73,'Мойка у края рабочей зоны']]],
 ['Три зеркала в прихожей','Хозяева попросили сделать все три двери зеркальными, чтобы видеть себя в полный рост. За раздвижными полотнами спрятали полки и выдвижные ящики.',5335,[1,3],'W',[240,250]],
 ['Кухня с полуостровом','Столешницу развернули в сторону комнаты. Теперь у кухни есть место для завтрака, а рядом с плитой осталось пространство для готовки.',5438,[0,1,2],'U',[240,190],[[36,37,'Угловой верхний шкаф'],[38,66,'Полуостров с местом для стульев']]],
 ['Шкафы вокруг кровати','Заказчик хотел разместить в спальне и кровать, и шкафы. Мы обрамили мягкое изголовье секциями для одежды, а над кроватью оставили открытую полку.',5393,[0,1],'B',[360,260]],
 ['Светлая угловая кухня','В этой кухне мойка встала в угол. Рядом с духовкой сделали выдвижные ящики разной глубины, от узкого для приборов до высокого для кастрюль.',5444,[0,1,3],'L',[290,145]]
]
const img=(i,n)=>'img/'+projects[i][2]+'-'+projects[i][3][n]+'.webp'
const arrow='<svg><use href="#arrow"/></svg>'
function arrows(node,fn){
 node.innerHTML=['Назад','Вперёд'].map(t=>'<button aria-label="'+t+'">'+arrow+'</button>').join('')
 ;[...node.children].forEach((el,i)=>el.onclick=()=>fn(i?1:-1))
}
let slide=0,active=0,frame=0,choice=null
const slides=[0,1,3]
function showSlide(step){
 slide=(slide+step+3)%3
 const i=slides[slide],p=projects[i]
 $('#cover').src=img(i,1)
 $('#cover').alt=p[0]
 $('#name').textContent=p[0]
 $('#count').textContent='0'+(slide+1)+'   /   03'
 $('#marks').innerHTML=p[6].map(([x,y,t])=>'<button class="mark" style="left:'+x+'%;top:'+y+'%" aria-expanded="false" aria-label="'+t+'"><span style="'+(x>54?'right:-14px':'left:-14px')+'">'+t+'</span></button>').join('')
 $$('.mark').forEach(m=>m.onclick=()=>{let on=m.ariaExpanded==='true';hideTips();m.ariaExpanded=String(!on)})
}
function hideTips(){$$('.mark').forEach(m=>m.ariaExpanded='false')}
document.addEventListener('click',e=>{if(!e.target.closest('.mark'))hideTips();if(!e.target.closest('#menu'))$('#menu').ariaExpanded='false'})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hideTips();$('#menu').ariaExpanded='false'}})
$('#menu').onclick=()=>$('#menu').ariaExpanded=String($('#menu').ariaExpanded!=='true')
arrows($('.scene .arrows'),showSlide)
showSlide(0)
$('#scheme').onclick=()=>openProject(slides[slide],1)
const isKitchen=p=>'ILUR'.includes(p[4])
$('#filters').innerHTML=['Все','Кухни','Шкафы'].map((t,i)=>'<button aria-pressed="'+(i===0)+'">'+t+'</button>').join('')
$('.cards').innerHTML=projects.map((p,i)=>'<button class="card"><img loading="lazy" src="'+img(i,0)+'" alt=""><b>'+p[0]+arrow+'</b><span>'+p[1].split('. ')[0]+'.</span><em>Фото и схема</em></button>').join('')
$$('.card').forEach((c,i)=>c.onclick=()=>openProject(i))
$$('#filters button').forEach((b,k)=>b.onclick=()=>{
 $$('#filters button').forEach(el=>el.ariaPressed=String(el===b))
 $$('.card').forEach((el,i)=>el.hidden=!!k&&isKitchen(projects[i])!==(k===1))
})
const paths={
 R:'M30 35H295V80H77V146H30Z M77 35V80M117 35V80M166 35V80M205 35V80M250 35V80M30 110H77M40 77h26v26H40zM46 83h14v14H46z M124 41h35v32h-35Z M126 48h31m-31 16h31',
 L:'M30 35H295V146H248V80H30Z M76 35V80M121 35V80M164 35V80M208 35V80M248 35V80M248 103H295 M215 43h26v29h-26zM221 49h12v17h-12z M128 41h29v32h-29Z M130 48h25m-25 16h25',
 U:'M30 35H295V79H78V103H255V146H30Z M78 35V79M125 35V79M172 35V79M219 35V79M43 52h24v30H43zM134 42h30v29h-30z',
 I:'M30 35H295V146H30Z M65 35V146M260 35V146 M65 60H260M65 83H121V60M162 60V83H260M65 110H260M65 114H260M120 110V146H163V110M126 120h31v20h-31zM98 114v32m98-32v32m29-32v32M140 60v14l-13 9h30l-13-9V60M213 110v-9q6-8 9 0',
 W:'M30 35H295V146H30Z M32 40H293M32 141H293M116 40V141M121 40V141M204 40V141M209 40V141M61 94l22-22M66 100l22-22M151 94l22-22M156 100l22-22M240 94l22-22M245 100l22-22',
 B:'M30 35H295V146H30Z M85 35V146M240 35V146M85 62H240M85 77H240M162 35V62M30 111H85M30 123H85M30 135H85M240 111H295M240 123H295M240 135H295M95 146V93H230V146M95 118H230M95 128H230M162 93V118'}
function draw(){
 const p=projects[active],v=$$('#fields input').map((e,i)=>e.value||p[5][i])
 $('#drawing').innerHTML='<svg viewBox="0 0 360 170" role="img" aria-label="Условная схема"><path fill="#ffffffb0" d="'+paths[p[4]]+'"/><path stroke-width=".8" d="M30 30V12m265 18V12M24 20H135m53 0H301M26 24l8-8m257 8 8-8M302 35h23m-23 111h23m-9-116v35m0 50v36m-4-112 8-8m-8 119 8-8"/><text x="162" y="24">'+v[0]+' см</text><text x="316" y="95">'+v[1]+' см</text><text x="162" y="164">'+('ULR'.includes(p[4])?'Вид сверху':'Вид спереди')+'</text></svg>'
}
function showFrame(step){
 const p=projects[active]
 frame=(frame+step+p[3].length)%p[3].length
 $('#photo').src=img(active,frame)
 $('#photo').alt=frame===3?'Прихожая на Судостроительной':p[0]
 $('.gallery small').textContent=(frame===3?'Прихожая · ':'')+(frame+1)+' / '+p[3].length
}
arrows($('.gallery .arrows'),showFrame)
const dialog=$('dialog')
function openProject(i,n=0){
 active=i;frame=n;showFrame(0)
 const p=projects[i]
 $('#heading').textContent=p[0]
 $('#story').textContent=p[1]
 $('#fields').innerHTML=['Ширина','LUR'.includes(p[4])?'Боковая стена':'Высота'].map((t,j)=>'<label>'+t+', см<input type="number" step="1" inputmode="numeric" min="10" max="2000" placeholder="'+p[5][j]+'" value="'+(choice?.i===i?choice.vals[j]:'')+'"></label>').join('')
 draw();dialog.showModal();dialog.scrollTop=0;$('.modal').scrollTop=0
}
$('#fields').oninput=draw
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')if(e.target.tagName!=='INPUT')showFrame(e.key==='ArrowRight'?1:-1)}
function summary(){
 if(!choice)return 'Свой проект'
 const p=projects[choice.i],v=choice.vals
 return [p[0],v[0]&&'ширина '+v[0]+' см',v[1]&&('LUR'.includes(p[4])?'боковая стена ':'высота ')+v[1]+' см'].filter(Boolean).join(', ')
}
function preview(){
 $('#chosen').innerHTML=choice?'<button id="edit"><img alt="" src="'+img(choice.i,1)+'"><span>'+summary()+'<em>Изменить размеры</em></span></button><button id="remove" aria-label="Убрать проект">×</button>':'<a href="#projects">Выбрать проект ↑</a>'
 if(choice){
 $('#edit').onclick=()=>openProject(choice.i,1)
 $('#remove').onclick=()=>{choice=null;preview()}
 }
}
preview()
$('#choose').onclick=()=>{
 const fields=$$('#fields input')
 if(!fields.every(e=>e.reportValidity()))return
 choice={i:active,vals:fields.map(el=>el.value)}
 preview();dialog.close();$('#request').scrollIntoView()
}
const form=$('form'),statusBox=$('#status'),send=$('form button')
form.onsubmit=async e=>{
 e.preventDefault()
 if(send.disabled)return
 const {name,phone,comment,website}=form.elements
 const digits=phone.value.replace(/\D/g,'')
 function invalid(el,text){statusBox.textContent=text;el.focus()}
 if(!/\p{L}{2}/u.test(name.value))return invalid(name,'Укажите имя, минимум две буквы.')
 if(!/^(?:7|8)?\d{10}$/.test(digits)||!/^[+\d ()-]+$/.test(phone.value))return invalid(phone,'Проверьте номер. Пример +7 900 000-00-00')
 if(!choice&&!comment.value.trim())return invalid(comment,'Опишите мебель или выберите проект.')
 if(website.value)return
 const payload={name:name.value.trim(),phone:phone.value.trim(),website:'',site:location.hostname,details:'Макет davaimebel, '+summary(),comment:comment.value.trim().replace(/\s*\n\s*/g,' / ')}
 form.inert=true;$('#chosen').inert=true;$('#choose').disabled=true;send.disabled=true;statusBox.textContent='Отправляем…'
 try{
 const r=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)})
 if(!r.ok||!(await r.json()).ok)throw Error()
 form.reset();choice=null;preview()
 statusBox.textContent='Спасибо, заявка принята!'
 }catch{
 statusBox.innerHTML='Не удалось подтвердить отправку. Данные сохранены в форме. <a href="tel:+79029249514">Позвонить Ивану</a> или <a target="_blank" rel="noopener" href="https://vk.ru/davaimebel">открыть ВК</a>.'
 }finally{$('#choose').disabled=false;form.inert=false;$('#chosen').inert=false;send.disabled=false}
}
