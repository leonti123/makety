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
  $('#note').textContent='Выход по вашему желанию — '+moments[moment].textContent.toLowerCase()+'. Согласуем детали с аниматором.'
  $('#choose').onclick=()=>{
    selected=hero;winter=false;dialog.close();update();gallery()
    location.hash='price'
  }
  dialog.showModal()
}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}}
function list(){
  $('#tabs').innerHTML=groups.map(([name],i)=>'<button aria-pressed="'+(category===i)+'">'+name+'</button>').join('')
  $$('#tabs button').forEach((b,i)=>b.onclick=()=>{category=i;list();$$('#tabs button')[i].focus({preventScroll:true})})
  $('#list').innerHTML=groups[category][1].map(id=>{
    const [name,price,desc]=goods[id]
    return '<button class="row" data-id="'+id+'"><b>'+name+'</b><span>'+price+'</span><small>'+desc+'</small><i aria-hidden="true"></i></button>'
  }).join('')
  update()
}
$('#list').onclick=e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  let id=Number(btn.dataset.id)
  if(winter)winter=false
  if(picked.has(id))picked.delete(id)
  else picked.add(id)
  update()
}
function entries(){
  if(winter)return ['Дед Мороз и Снегурочка на дом']
  return [selected?selected[1]:'Помогите выбрать героя','Выход — '+moments[moment].textContent.toLowerCase(),...[...picked].map(id=>goods[id][0]+' · '+goods[id][1])]
}
function update(){
  $$('.row').forEach(b=>{
    const chosen=picked.has(+b.dataset.id)
    pressed(b,chosen)
    b.querySelector('i').textContent=chosen?'✓':'+'
  })
  const rows=entries()
  $('#choice').hidden=!selected
  if(selected)$('#choice').innerHTML='<img src="img/457239'+selected[0]+'.webp" alt=""><div><b>'+rows[0]+'</b><br>'+rows[1]+'</div><a href="#order">К заявке ↓</a>'
  $('#picks').innerHTML=rows.map((item,i)=>'<div>'+item+(i===1||(!i&&!selected&&!winter)?'':'<button class="remove" data-index="'+i+'" aria-label="Убрать '+item+'">×</button>')+'</div>').join('')+
    (winter?'':'<a href="#heroes">'+(selected?'Другой герой':'Выбрать героя')+'</a><a href="#top">Изменить выход</a>')
  if($('#summary'))$('#summary').innerHTML=rows.join('<br>')+'<br><a href="#price">Изменить выбор</a>'
}
$('#picks').onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const i=+b.dataset.index
  if(i===0){winter=false;selected=null;gallery()}
  else picked.delete([...picked][i-2])
  update()
}
$('#winter').onclick=()=>{winter=true;selected=null;picked.clear();gallery();update();location.hash='order'}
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
  const err=$('#error'), submit=form.querySelector('button')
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
