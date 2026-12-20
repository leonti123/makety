'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const money=n=>n.toLocaleString('ru-RU')+' ₽';
const form=$('#form'), f=form.elements, viewer=$('#viewer'), pictures=all('.frame');
let selected='',shown=0;
function menu(open){
 $('#nav').classList.toggle('open',open);
 $('#burger').setAttribute('aria-expanded',open);
 $('#burger').textContent=open?'Закрыть':'Меню';
}
$('#burger').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#burger').focus()}});
function radio(sel,b){all(sel).forEach(i=>i.setAttribute('aria-pressed',String(i===b)))}
function openPicture(index){
 shown=(index+pictures.length)%pictures.length;
 const el=pictures[shown], im=el.querySelector('img');
 $('#full').src=im.src;$('#full').alt=im.alt;
 $('#caption').textContent=el.querySelector('b').textContent;
 $('#story').textContent=el.querySelector('small').textContent;
 $('#count').textContent=(shown+1)+' / '+pictures.length;
 if(!viewer.open)viewer.showModal();
 viewer.scrollTop=0;
}
pictures.forEach((b,i)=>b.onclick=()=>openPicture(i));
$('#prev').onclick=()=>openPicture(shown-1);
$('#next').onclick=()=>openPicture(shown+1);
$('#close').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
viewer.onkeydown=e=>{if(e.key==='ArrowRight')openPicture(shown+1);if(e.key==='ArrowLeft')openPicture(shown-1)};
$('#use').onclick=()=>{
 selected=$('#caption').textContent;
 $('#ref').src=$('#full').src;$('#ref').alt=$('#full').alt;
 $('#refName').textContent=selected;$('#chosen').hidden=false;
 viewer.close();$('#plan').scrollIntoView();update();
};
$('#remove').onclick=()=>{selected='';$('#chosen').hidden=true;update()};
const clean=s=>String(s).replace(/\s+/g,' ').trim();
const day=f.date;
day.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
function summary(parts){$('#recap').textContent=parts.filter(Boolean).join('\n')}
form.addEventListener('input',()=>{$('#err').textContent='';update()});
form.addEventListener('submit',async e=>{
 e.preventDefault();
 const submit=$('#submit'),err=$('#err');
 if(submit.disabled||submit.hidden)return;
 function fail(message,el){err.textContent=message;el.focus()}
 if(!form.reportValidity())return;
 if(clean(f.name.value).length<2||!/[а-яёa-z]/i.test(f.name.value))return fail('Укажите имя',f.name);
 const phone=f.phone.value.replace(/\D/g,'');
 if(!/^(?:7|8)?\d{10}$/.test(phone)||/[^\d ()+-]/.test(f.phone.value))return fail('Введите номер с кодом города или оператора',f.phone);
 update();
 const details=['Макет tot-samyi-day',...$('#recap').textContent.split('\n'),selected&&'Пример: '+selected,day.value&&'Дата: '+day.value,...all('#form [data-note]').filter(el=>clean(el.value)).map(el=>el.dataset.note+': '+clean(el.value))].filter(Boolean).join(', ');
 const payload={site:location.hostname,name:clean(f.name.value),phone:'+7'+phone.slice(-10),details:clean(details),comment:clean(f.comment.value),website:f.website.value};
 submit.disabled=true;submit.textContent='Отправляем…';err.textContent='';$('#fallback').hidden=true;
 try{
  const res=await fetch('https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
  if(!res.ok||(await res.json()).ok!==true)throw Error();
  submit.hidden=true;$('#sent').hidden=false;$('#sent').focus();
 }catch{ $('#fallback').hidden=false;err.textContent='Не удалось отправить. Проверьте соединение и попробуйте ещё раз.' }
 finally{submit.disabled=false;submit.textContent='Отправить заявку'}
});
const groups=['Квесты','Герои','Вечеринки','Малышам','Новый год','Ещё идеи','Дополнения'];
const services=[
 ['Мудрый квест',5500,0,' / час'],['Котопират и затерянный клад',5000,0],['Квест в сундуке',6500,0],
 ['Единорожка',5000,1],['Щенячий патруль',5000,1],['Человек-паук',5000,1],['Леди Баг и Суперкот',5000,1],['Суперкот',6500,1],['Прогулка с героем',3500,1],
 ['Школа блогера',5500,2],['Айфон движуха',5500,2],['Майнкрафт',5500,2],['Among Us',5000,2],['Хоррор-вечеринка GAME OVER 8+',9000,2],['Slime Bar',8000,2],['Серебряное шоу',8000,2],['Неоновое шоу',9000,2],
 ['Спектакли и малышники',0,3],['Курочка Ряба',0,3],
 ['Квартирник «О’ВЕЧном»',6000,4],['Новогодние малышники 0–3 года',0,4],
 ['Живые открытки',3500,5],['Уличные программы',0,5],['Мастер-класс',0,5],['Выпускной',0,5],['Гендер-пати',0,5],['Праздник в лагере',0,5],['Открытие заведения',0,5],
 ['Лазерное оборудование',800,6],['Светомузыка',500,6],['Генератор мыльных пузырей',500,6],['Дымовая завеса',500,6],['Блеск-тату',150,6],['Видеограф',3000,6,' / час'],['Фотограф',4000,6,' / час']
];
let group=0,main=0;
const extras=new Set();
groups.forEach((g,i)=>{const b=document.createElement('button');b.textContent=g;b.onclick=()=>{group=i;update()};$('#categories').append(b)});
services.forEach(([label,price,cat,unit],i)=>{
 const b=document.createElement('button');b.className='job';
 b.innerHTML='<span>'+label+'</span><b>'+(price?(cat===4?'от ':'')+money(price)+(unit||''):'По запросу')+'</b>';
 b.onclick=()=>{if(cat===6){if(extras.has(i))extras.delete(i);else extras.add(i)}else main=i;update()};
 $('#programs').append(b);
});
$('#reset').onclick=()=>{main=group=0;extras.clear();update()};
function update(){
 radio('#categories button',all('#categories button')[group]);
 all('.job').forEach((b,i)=>{b.hidden=services[i][2]!==group;b.setAttribute('aria-pressed',String(main===i||extras.has(i)))});
 const [name,price,cat,unit]=services[main];
 const list=[main,...extras].map(i=>services[i][0]+(services[i][3]?' · 1 час':''));
 const add=[...extras].reduce((s,i)=>s+services[i][1],0);
 const total=price?(cat===4?'от ':'')+money(price+add):'По запросу'+(add?' + '+money(add)+' за дополнения':'');
 const note=price?'Предварительная сумма. Длительность и выезд уточним.':'Стоимость основной программы уточним отдельно.';
 $('#estimate').innerHTML=list.join('<br>')+'<b>'+total+'</b><small>'+note+'</small>';
 summary([list.join(', '),total])
}

update();
