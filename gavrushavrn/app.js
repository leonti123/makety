'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const pressed=(button,value)=>button.setAttribute('aria-pressed',String(value))
const burger=$('#burger'), menu=$('#menu')
function toggleNav(on){menu.classList.toggle('open',on);burger.setAttribute('aria-expanded',on)}
burger.onclick=()=>toggleNav(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!burger.contains(e.target))toggleNav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)})

let selected=null, moment=1, winter=false, category=0, start=0, expanded=false
const picked=new Set(), moments=$$('.toggle button'), dialog=$('dialog')
moments.forEach((b,i)=>b.onclick=()=>{
  winter=false
  moment=i
  moments.forEach((btn,j)=>pressed(btn,i===j))
  const pic=$('#scene')
  pic.src='img/'+(i?'457240099':'457240100')+'.webp'
  pic.alt=i?'Бэтмен держит торт, именинник задувает свечу':'Дети и Бэтмен складывают руки вместе перед игрой'
  pic.classList.toggle('game',!i)
  update()
})
const normalize=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'')
const perPage=()=>innerWidth<=760?4:innerWidth<=1120?4:6
const matches=()=>heroes.filter(([,name,tags])=>normalize(name+' '+(tags||'')).includes(normalize($('#query').value)))
function gallery(){
  const data=matches(), count=data.length, size=expanded?count:perPage()
  if(start>=count)start=0
  $('#range').textContent=count?(start+1)+'–'+Math.min(start+size,count)+' из '+count:'Нет совпадений'
  $('.pager').hidden=expanded||count<=size
  $('#all').textContent=expanded?'Свернуть':$('#query').value?'Сбросить поиск':'Все герои'
  $('#gallery').innerHTML=count?data.slice(start,start+size).map(([id,name])=>
    '<button class="character '+(selected?.[0]===id?'chosen':'')+'" data-id="'+id+'"><img src="img/457239'+id+'.webp" alt="">'+name+'</button>'
  ).join(''):'<p style="grid-column:1/-1">Попробуйте другое имя или напишите, кого ищете, в пожеланиях.</p>'
}
$('#prev').onclick=()=>{start=start>0?start-perPage():Math.floor((matches().length-1)/perPage())*perPage();gallery()}
$('#next').onclick=()=>{start+=perPage();gallery()}
$('#query').oninput=()=>{expanded=false;start=0;gallery()}
$('#all').onclick=()=>{
  const back=expanded
  expanded=$('#query').value?false:!expanded
  $('#query').value='';start=0;gallery()
  if(back)$('#heroes').scrollIntoView()
}
let size=perPage()
window.addEventListener('resize',()=>{if(size!==perPage()){size=perPage();start=0;gallery()}})
$('#gallery').onclick=e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  const hero=heroes.find(a=>a[0]===btn.dataset.id)
  $('#name').textContent=hero[1]
  $('#portrait').src=btn.querySelector('img').src
  $('#portrait').alt=hero[1]
  const first=pairings[hero[0]][0]
  const invite=first===15?'Квест «Семь волшебных свитков» или час с принцессой.':first===21?'Можно пригласить на часовую программу с играми и танцами.':''
  $('#note').textContent='Выход по вашему желанию — '+moments[moment].textContent.toLowerCase()+'. '+(invite||'Согласуем детали с аниматором.')
  $('#choose').onclick=()=>{
    dialog.close();chooseHero(hero)
    location.hash='price'
    $('#price').scrollIntoView()
  }
  dialog.showModal()
}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}}

// Первый вариант в каждой подборке связан с программой или тематикой костюма.
// Варианты без отдельного тарифа остаются пожеланиями к празднику.
const pairings = {
 '048':[21,35,10,18], '050':[21,35,10,31], '053':[21,35,18,14], '403':[21,35,17,10],
 '043':[15,39,33,30,31], '052':[15,39,33,31,30], '057':[15,39,33,3,36], '199':[15,39,3,31,27],
 '051':[22,3,36,7], '046':[24,10,31,19], '060':[23,35,18,31],
 '044':[26,31,10,27], '672':[26,31,27,38],
 '670':[18,20,7,30], '821':[16,18,11,7], '045':[20,7,18,10],
 '042':[36,10,31,19], '047':[31,10,19,27], '049':[36,31,3,30],
 '054':[17,20,18,7], '055':[33,36,3,31], '056':[3,1,7,20], '058':[35,20,17,18],
 '059':[33,31,36,3], '158':[11,16,18,17], '159':[14,17,28,34],
 '200':[31,3,36,30], '218':[19,17,18,20], '279':[36,10,19,31],
 '307':[31,10,19,36], '393':[30,31,10,38], '405':[36,20,18,3],
 '406':[31,10,14,27], '428':[17,20,18,11], '575':[36,31,10,27],
 '671':[36,33,30,3], '673':[36,20,17,30], '675':[36,10,31,38],
 '741':[34,3,31,27], '929':[36,3,20,7]
}
const themed=new Set([0,8,9,15,21,22,23,24,25,26,29,39])
const compatible=id=>!selected||!themed.has(id)||pairings[selected[0]].includes(id)
let changed=''
function chooseHero(hero){
  const clearing=selected&&!hero
  selected=hero
  winter=false
  const dropped=[...picked].filter(id=>!compatible(id)||(clearing&&themed.has(id)))
  dropped.forEach(id=>picked.delete(id))
  changed=dropped.length?'Из заявки убрали «'+dropped.map(id=>item(id)[0]).join(', ')+'» после смены героя.':''
  category=hero?-1:0
  gallery()
  list()
}
function item(id){
  if(selected&&id===21&&['048','050'].includes(selected[0]))
    return ['Супергерои','3 000 ₽','Игры, конкурсы и танцы. Часовая программа с выбранным героем.']
  return goods[id]
}
function sections(){
  const tabs=groups.map(([name,ids],i)=>[i,name,ids.filter(compatible)]).filter(x=>x[2].length)
  if(selected)tabs.unshift([-1,'Подборка',pairings[selected[0]]])
  return tabs
}
function list(){
  const tabs=sections()
  const current=tabs.find(([id])=>id===category)||tabs[0]
  category=current[0]
  $('#tabs').innerHTML=tabs.map(([i,name])=>'<button data-tab="'+i+'" aria-pressed="'+(category===i)+'">'+name+'</button>').join('')
  $('#guide').textContent=selected?'Выберите, что добавить к празднику. Доступность и итоговую стоимость уточним с аниматором.':'Выберите программу и добавьте к ней шоу или мастер-класс. Стоимость уточним для вашей компании.'
  $('#list').innerHTML=current[2].map(id=>{
    const [name,price,desc]=item(id)
    return '<button class="row" data-id="'+id+'">'+thumbnail(id)+'<strong>'+name+'</strong><span class="fee">'+price+'</span><small>'+desc+'</small><i aria-hidden="true"></i></button>'
  }).join('')
  update()
}
$('#tabs').onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  category=Number(b.dataset.tab)
  list()
  $('#tabs [aria-pressed=true]').focus({preventScroll:true})
}
$('#list').onclick=e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  const id=Number(btn.dataset.id)
  winter=false
  changed=''
  if(picked.has(id))picked.delete(id)
  else{
    if(themed.has(id)){
      for(const old of picked)if(themed.has(old)){
        changed='Заменили «'+item(old)[0]+'» на «'+item(id)[0]+'».'
        picked.delete(old)
      }
    }
    picked.add(id)
  }
  update()
}
function entries(){
  if(winter)return ['Дед Мороз и Снегурочка на дом']
  return [selected?selected[1]:'Помогите выбрать героя','Выход — '+moments[moment].textContent.toLowerCase(),...[...picked].map(id=>item(id)[0]+' · '+item(id)[1])]
}
function update(){
  $$('.row').forEach(b=>{
    const chosen=picked.has(+b.dataset.id)
    pressed(b,chosen)
    b.querySelector('i').textContent=chosen?'✓':'+'
  })
  const rows=entries()
  $('#choice').hidden=!selected||winter
  if(selected&&!winter)$('#choice').innerHTML='<img src="img/457239'+selected[0]+'.webp" alt=""><div><b>'+rows[0]+'</b><br>'+rows[1]+'</div><a href="#order">К заявке ↓</a><button type="button" aria-label="Убрать героя и показать все программы">×</button>'
  $('#switchInfo').hidden=!changed&&!winter
  $('#switchInfo').textContent=winter?'Выбрано новогоднее поздравление. Выберите программу, чтобы вернуться к сборке дня рождения.':changed
  $('#picks').innerHTML=rows.map((entry,i)=>'<div>'+entry+(i===1||(!i&&!selected&&!winter)?'':'<button class="remove" data-index="'+i+'" aria-label="Убрать '+entry+'">×</button>')+'</div>').join('')+
    (winter?'':'<a href="#heroes">'+(selected?'Другой герой':'Выбрать героя')+'</a><a href="#top">Изменить выход</a>')
  if($('#summary'))$('#summary').innerHTML=rows.join('<br>')+
    (winter?'<button type="button" class="restore">Вернуться к дню рождения</button>':'<br><a href="#price">Изменить выбор</a>')
}
function restore(){
  winter=false
  changed=''
  list()
}
$('#choice').onclick=e=>{if(e.target.closest('button'))chooseHero(null)}
$('#summary').onclick=e=>{if(e.target.closest('.restore'))restore()}
$('#picks').onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const i=+b.dataset.index
  if(winter)return restore()
  if(i===0)return chooseHero(null)
  picked.delete([...picked][i-2])
  update()
}
$('#winter').onclick=()=>{winter=true;changed='';update();location.hash='order'}
gallery();list()
const form=$('form'), field=name=>form.elements.namedItem(name)
const clean=s=>s.trim().replace(/[\r\n\u2028\u2029]+/g,', ').replace(/\s+/g,' ')
const value=name=>clean(field(name).value)
const today=new Date()
field('date').min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10)
let busy=false
form.onsubmit=async e=>{
  e.preventDefault()
  if(busy||value('website'))return
  const err=$('#error'), submit=form.querySelector('[type=submit]')
  function fail(key,msg){err.textContent=msg;field(key).focus()}
  if(!/[а-яёa-z]{2}/i.test(value('name')))return fail('name','Укажите ваше имя.')
  if(!/^[+\d ().-]+$/.test(value('phone'))||!/^([78])?\d{10}$/.test(value('phone').replace(/\D/g,'')))return fail('phone','Проверьте номер. Укажите 10 цифр или 11 с кодом 7 или 8.')
  if(!field('date').validity.valid)return fail('date','Выберите сегодняшнюю или будущую дату.')
  if(!field('count').validity.valid)return fail('count','Укажите целое число детей от 1 до 999.')
  const details=['Макет gavrushavrn',...entries(),value('city'),value('date').split('-').reverse().join('.'),value('age')&&'возраст '+value('age'),value('count')&&'детей '+value('count')].filter(Boolean).join(', ')
  const payload={site:location.hostname,name:value('name'),phone:value('phone'),details,comment:value('comment'),website:''}
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),30000)
  err.textContent='';busy=true;submit.disabled=true;submit.textContent='Отправляем…'
  try{
    const response=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:controller.signal})
    if(!response.ok||!(await response.json()).ok)throw Error()
    form.innerHTML='<h3 tabindex="-1" role="status">Спасибо, заявка принята!</h3><p class="notice">Тест отправлен разработчику. Для бронирования напишите в ВК или позвоните аниматорам.</p>'
    form.querySelector('h3').focus()
  }catch{
    err.textContent='Не удалось подтвердить отправку. Попробуйте ещё раз или свяжитесь с нами в ВК или по телефону +7 951 555-33-13.'
    submit.disabled=false;submit.textContent='Отправить тест'
  }finally{clearTimeout(timer);busy=false}
}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";

function thumbnail(id){
  if(id===34&&category===4)return '<span class="workshop"><img src="img/pop257.webp" alt="Девочка раскладывает конфеты"><img src="img/pop258.webp" alt="Форма поп-ит со сладостями"><img src="img/pop261.webp" alt="Дети украшают шоколад"></span>'
  const photo=id===39?'457239'+selected[0]:servicePhotos[id]
  if(photo)return '<img class="tile" alt="" src="img/'+photo+'.webp">'
  const [color,shape]=icons[id]
  return '<span class="tile" style="background:'+color+'" aria-hidden="true"><svg viewBox="0 0 32 32">'+shape+'</svg></span>'
}
