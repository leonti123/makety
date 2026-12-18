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
const paths={
 R:'M30 35H295V80H77V146H30Z M77 35V80M117 35V80M166 35V80M205 35V80M250 35V80M30 110H77M40 77h26v26H40zM46 83h14v14H46z M124 41h35v32h-35Z M126 48h31m-31 16h31',
 L:'M30 35H295V146H248V80H30Z M76 35V80M121 35V80M164 35V80M208 35V80M248 35V80M248 103H295 M215 43h26v29h-26zM221 49h12v17h-12z M128 41h29v32h-29Z M130 48h25m-25 16h25',
 U:'M30 35H295V79H78V103H255V146H30Z M78 35V79M125 35V79M172 35V79M219 35V79M43 52h24v30H43zM134 42h30v29h-30z',
 I:'M30 35H295V146H30Z M65 35V146M260 35V146 M65 60H260M65 83H121V60M162 60V83H260M65 110H260M65 114H260M120 110V146H163V110M126 120h31v20h-31zM98 114v32m98-32v32m29-32v32M140 60v14l-13 9h30l-13-9V60M213 110v-9q6-8 9 0',
 W:'M30 35H295V146H30Z M32 40H293M32 141H293M116 40V141M121 40V141M204 40V141M209 40V141M61 94l22-22M66 100l22-22M151 94l22-22M156 100l22-22M240 94l22-22M245 100l22-22',
 B:'M30 35H295V146H30Z M85 35V146M240 35V146M85 62H240M85 77H240M162 35V62M30 111H85M30 123H85M30 135H85M240 111H295M240 123H295M240 135H295M95 146V93H230V146M95 118H230M95 128H230M162 93V118'}
const groups=['Кухни','Кухни','Прихожие','Кухни','Спальни','Кухни']
function add(group,title,story,id,photos,key,size,path){
 groups.push(group)
 projects.push([title,story,id,photos,key,size])
 paths[key]=path
}
add('Ванные','Прачечная в ванной','Под общей столешницей разместили ящики и стиральную машину. Для столешницы взяли влагостойкую плиту толщиной 38 мм. В шкафу над инсталляцией спрятали водонагреватель и оставили место для полок.',5373,[0,1,3],'bath',[136,90],'M30 35H295V146H30Z M30 42H295M161 42V146M30 94H161M161 63H295M46 35v19h100V35M205 50h20 M258 104a30 30 0 1 1-60 0a30 30 0 1 1 60 0M251 104a23 23 0 1 1-46 0a23 23 0 1 1 46 0')
add('Детские','Комната школьника','У окна поставили длинный письменный стол с тумбой посередине. Над ним закрепили книжную полку, а на противоположной стороне комнаты поставили кровать с ящиками. На схеме показано рабочее место.',5422,[0,2,1],'desk',[210,180],'M30 35H295V64H30ZM95 35V64M165 35V64M230 35V64M30 93H295V99H30ZM30 99V146H35V99M290 99V146H295V99M132 99V146H193V99M132 114H193M132 129H193')
add('Прихожие','Прихожая с банкеткой','Хозяева выбрали для шкафа оттенок «Муссон», а для открытой секции со скамьёй — «Кейптаун». Поставили крючки для повседневной одежды и разделили антресоли и нижние двери чёрным профилем.',5424,[1,0],'entry',[300,260],'M30 35H295V146H30ZM95 35V146M159 35V146M222 35V146M30 70H222M30 73H222M222 63H295M222 119H295M222 124H295M258 124V146M237 73v9h-5m25-9v9h-5m25-9v9h-5')
add('Гостиные','Подвесная ТВ-зона','Для гостиной заказчики выбрали два подвесных модуля. Под телевизором разместили тумбу с тремя секциями, а для сервировочной посуды сделали узкий шкаф со стеклянными полками.',4913,[0,1],'tv',[260,180],'M30 35H83V146H30ZM37 41H76V86H37ZM37 94H76V140H37ZM83 112H295V146H83ZM153 112V146M224 112V146M153 124H224M121 39H255V99H121Z')
add('Шкафы','Гардеробная за зеркалом','За раздвижными дверями разместили гардеробную. Внутри сделали полки для сложенных вещей и ящики для мелочей. В узком проходе разместили зеркало в полный рост.',4615,[0,1,2],'closet',[260,245],'M30 35H295V146H30ZM112 35V146M217 35V146M112 54H217M112 74H217M112 94H217M112 114H217M112 130H217M159 54V146M51 89l21-21M57 96l21-21M246 89l21-21M252 96l21-21')
add('Кухни','Студия с барной стойкой','Виктория купила студию в новостройке и хотела кухню с барной стойкой. Мы продолжили рабочую поверхность в сторону комнаты, а сверху оставили свободное пространство.',5332,[0,1,2],'U',[210,180],paths.U)
add('Шкафы','Шкаф с антресолями','Шкаф встроили в простенок. Верхние секции открываются отдельно, поэтому до вещей на каждый день можно добраться, не трогая сезонные.',5445,[0,1],'tall',[190,260],'M30 35H295V146H30ZM30 64H295M95 35V146M162 35V146M228 35V146M91 96V124M166 96V124M224 96V124')
add('Гостиные','Комод с восемью ящиками','Ящики разделили чёрным профилем. С каждой стороны по четыре ящика, поэтому вещи двух человек удобно хранить отдельно.',5405,[0,1],'chest',[140,90],'M30 35H295V146H30ZM30 40H295M162 40V139M30 65H295M30 90H295M30 115H295M30 139H295')
add('Перегородки','Матовое стекло','Четыре раздвижные створки отделяют одну часть комнаты от другой и пропускают свет. Для предварительного расчёта нужны ширина и высота проёма.',4600,[1,0],'glass',[350,255],'M30 35H295V146H30ZM96 35V146M162 35V146M228 35V146M63 35V146M129 35V146M195 35V146M261 35V146M30 72H295M30 109H295')
add('Для бизнеса','Пункт выдачи заказов','Для пункта выдачи Ozon сделали стойку и две примерочные с зеркалами. На схеме стойка со столом для сотрудника и высокой частью со стороны посетителя.',4910,[1,0],'counter',[170,115],'M30 75H118V35H295V146H30ZM118 75V146M30 81H118M118 42H295')
add('Детские','Комната с машинками','Вдоль стены с машинками поставили кровать с выдвижными ящиками. Для игрушек сделали низкий стеллаж с цветными коробами. На схеме можно указать размер стеллажа.',5417,[0,1],'toys',[115,115],'M30 35H295V146H30ZM118 35V146M206 35V146M30 72H295M30 109H295M40 118H108V141H40ZM128 118H196V141H128ZM216 118H285V141H216Z')
add('Детские','Стол у окна','Столешницу подвели к окну. Рядом с ней уместили две секции для книг, шкафчики и тумбу с ящиками. Розетку оставили открытой над рабочим местом.',4267,[0,1],'study',[160,200],'M30 35H170V146H30ZM99 35V146M30 66H170M30 90H170M30 106H295V146H289V111H99M30 126H99')
add('Детские','Спальня в Емельяново','В загородном доме обставили комнату школьника. Кровать поместили вдоль стены, шкаф для одежды встал у окна. На схеме укажите габариты шкафа.',5353,[1,0],'compact',[100,220],'M30 35H295V146H30ZM162 35V146M156 85V101M168 85V101')
add('Для бизнеса','Витрины для пекарни','Для пекарни сделали стеклянные витрины в несколько ярусов. За прилавком разместили полки для хлеба, а посередине оставили место для весов.',4233,[0,1],'store',[235,125],'M30 35H295V146H30ZM30 108H295M30 60H295M30 84H295M118 35V146M207 35V146')
add('Гостиные','Тумба под телевизор','Белые дверцы открываются нажатием, в центре две открытые полки. Ширина готовой тумбы 130,5 см, высота 42,5 см, глубина 45,5 см. Корпус в цвете «Дуб сонома» толщиной 32 мм.',4148,[0,2],'unit',['130,5','42,5'],'M30 35H295V146H30ZM37 42H288V139H37ZM119 42V139M126 42V139M199 42V139M206 42V139M126 88H199V94H126Z')
const order=[5434,5424,5422,5335,4913,5373,5443,5445,5393,5438,4615,5417,5444,5405,4600,5332,4267,5353,4910,4233,4148]
const portfolioSize=projects.length
const categories=['Все','Кухни','Шкафы','Прихожие','Детские','Спальни','Гостиные','Ванные','Перегородки','Для бизнеса']
const matches=(i,filter)=>filter==='Все'||groups[i]===filter||(filter==='Шкафы'&&[5335,5393,5424].includes(projects[i][2]))
$('#filters').innerHTML=categories.map((t,i)=>'<button aria-pressed="'+(i===0)+'">'+t+'</button>').join('')
$('.cards').innerHTML=order.map(id=>projects.findIndex(p=>p[2]===id)).map(i=>{const p=projects[i];return '<button class="card" data-id="'+p[2]+'"><img loading="lazy" src="'+img(i,0)+'" alt=""><b>'+p[0]+arrow+'</b><span>'+p[1].split('. ')[0]+'.</span><em>Фото и схема</em></button>'}).join('')
$$('.card').forEach((c,i)=>c.onclick=()=>openProject(projects.findIndex(p=>p[2]===order[i])))
let current='Все',limit=6
function renderGallery(){
 let seen=0
 $$('.card').forEach((el,i)=>el.hidden=!matches(projects.findIndex(p=>p[2]===order[i]),current)||++seen>limit)
 $('#more').hidden=seen<=limit
 $('#more').textContent='Показать ещё '+Math.min(6,seen-limit)+' из '+(seen-limit)
}
$('#more').onclick=()=>{limit+=6;renderGallery()}
$$('#filters button').forEach((b,k)=>b.onclick=()=>{
 $$('#filters button').forEach(el=>el.ariaPressed=String(el===b))
 current=categories[k];limit=6;renderGallery()
})
renderGallery()
const priceGroups=['Кухни','Шкафы','Шкафы-купе','Прихожие','Детские','Перегородки','Столы']
const priceCategory=t=>priceGroups[({'Кухонный гарнитур':0,'Шкаф':1,'Шкаф-купе':2,'Прихожая':3,'Детский уголок':4,'Детская кровать':4,'Перегородки':5,'Рабочий стол':6})[t]]
const catalog=[["8567513", "Шкаф", null, "Зеркало и дерево"], ["8567499", "Кухонный гарнитур", 102000, "Графит с подсветкой"], ["8567483", "Кухонный гарнитур", 139000, "Пенал для техники"], ["8567480", "Кухонный гарнитур", 143000, "Белая классика"], ["8567457", "Кухонный гарнитур", 98000, "Кухня с открытой нишей"], ["8567456", "Шкаф", 23000, "Зеркальная секция"], ["8567432", "Шкаф", 59000, "Угловой шкаф"], ["8484990", "Кухонный гарнитур", 157000, "Фасады под бетон"], ["8484986", "Кухонный гарнитур", 136000, "Кухня с антресолями"], ["8484982", "Кухонный гарнитур", 162000, "Контурная подсветка"], ["8484972", "Кухонный гарнитур", 124000, "Тёмный фартук"], ["8484945", "Прихожая", 12000, "Банкетка и рейки"], ["8484927", "Шкаф-купе", 24000, "Двери под дерево"], ["8484911", "Шкаф-купе", 26000, "Белые двери"], ["8484905", "Шкаф-купе", 27000, "Зеркало по центру"], ["8451734", "Прихожая", 32000, "Тумба с комодом"], ["8451724", "Перегородки", 18000, "Матовое стекло"], ["8451711", "Кухонный гарнитур", 132000, "Встроенная техника"], ["8451708", "Кухонный гарнитур", 134000, "Открытая полка"], ["8451700", "Кухонный гарнитур", 140000, "Два яруса шкафов"], ["8451695", "Кухонный гарнитур", 89000, "Кухня у окна"], ["8451692", "Шкаф", 19000, "Светлое дерево"], ["8451688", "Шкаф", 22000, "Шкаф с ящиками"], ["8451683", "Шкаф-купе", 26000, "Три светлые двери"], ["8451673", "Детский уголок", 34000, "Шкафы над диваном"], ["8451638", "Шкаф-купе", 25000, "Торцевые полки"], ["8451622", "Прихожая", 49000, "Белая прихожая"], ["8451612", "Прихожая", 52000, "Угловая прихожая"], ["8451587", "Шкаф", 38000, "Две штанги"], ["8451561", "Кухонный гарнитур", 138000, "Угловая кухня"], ["8443865", "Рабочий стол", 12000, "Стол с тумбой"], ["8443855", "Детская кровать", 16000, "Кровать с ящиками"]]
catalog.sort((a,b)=>(a[2]??Infinity)-(b[2]??Infinity))
catalog.forEach(([id,t,cost],i)=>{
 const title=catalog[i][3],prefix=id==='8451561'?'':'от '
 projects.push([title,t+'. '+(cost?'В каталоге ВК '+prefix+cost.toLocaleString('ru-RU')+' ₽.':'Стоимость по запросу.')+' Итог зависит от размеров, материалов и наполнения. Укажите примерные размеры, если они уже известны.',id,[0],'item',['','']])
})
$('#kinds').innerHTML=priceGroups.map((s,i)=>'<button aria-pressed="'+(!i)+'">'+s+'</button>').join('')
$('#offers').innerHTML=catalog.map(([id,t,cost],i)=>'<button class="item"><img loading="eager" src="'+img(portfolioSize+i,0)+'" alt=""><span>'+projects[portfolioSize+i][0]+'</span><b>'+(cost?(id==='8451561'?'':'от ')+cost.toLocaleString('ru-RU')+' ₽':'По запросу')+' '+arrow+'</b></button>').join('')
$$('.item').forEach((el,i)=>el.onclick=()=>openProject(portfolioSize+i))
function prices(k){
 $$('#kinds button').forEach((el,i)=>el.ariaPressed=String(k===i))
 $$('.item').forEach((el,i)=>el.hidden=priceCategory(catalog[i][1])!==priceGroups[k])
}
$$('#kinds button').forEach((el,k)=>el.onclick=()=>prices(k))
prices(0)

function draw(){
 if(active>=portfolioSize)return

 const p=projects[active],v=$$('#fields input').map((e,i)=>e.value.replace('.',',')||p[5][i])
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
 dialog.classList.toggle('product',i>=portfolioSize)
 const p=projects[i]
 $('.editor small').textContent=p[2]===4148?'Размеры готовой тумбы. Для расчёта укажите свои в сантиметрах.':'Схема условная. Цифры для примера, укажите свои размеры в сантиметрах.'
 $('#heading').textContent=p[0]
 $('#story').textContent=p[1].replaceAll(' см',' см')
 $('#fields').innerHTML=['Ширина','LUR'.includes(p[4])?'Боковая стена':'Высота'].map((t,j)=>'<label>'+t+', см<input type="number" step="0.1" inputmode="decimal" min="10" max="2000" placeholder="'+p[5][j]+'" value="'+(choice?.i===i?choice.vals[j]:'')+'"></label>').join('')
 draw();dialog.showModal();dialog.scrollTop=0;$('.modal').scrollTop=0
}
$('#fields').oninput=draw
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')if(e.target.tagName!=='INPUT')showFrame(e.key==='ArrowRight'?1:-1)}
function summary(){
 if(!choice)return 'Свой проект'
 const p=projects[choice.i],v=choice.vals
 return [p[0]+(choice.i>=portfolioSize?' (ВК '+p[2]+(catalog[choice.i-portfolioSize][2]?', '+(p[2]==='8451561'?'':'от ')+catalog[choice.i-portfolioSize][2]+' ₽':'')+')':''),v[0]&&'ширина '+v[0]+' см',v[1]&&('LUR'.includes(p[4])?'боковая стена ':'высота ')+v[1]+' см'].filter(Boolean).join(', ')
}
function preview(){
 $('#chosen').innerHTML=choice?'<button id="edit"><img alt="" src="'+img(choice.i,choice.i>=portfolioSize?0:1)+'"><span>'+summary().replaceAll(' см',' см')+'<em>Изменить размеры</em></span></button><button id="remove" aria-label="Убрать проект">×</button>':'<a href="#projects">Выбрать проект ↑</a>'
 if(choice){
 $('#edit').onclick=()=>openProject(choice.i,choice.i>=portfolioSize?0:1)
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
