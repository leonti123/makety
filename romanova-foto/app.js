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
 const details=['Макет romanova-foto',...$('#recap').textContent.split('\n'),selected&&'Пример: '+selected,day.value&&'Дата: '+day.value,...all('#form [data-note]').filter(el=>clean(el.value)).map(el=>el.dataset.note+': '+clean(el.value))].filter(Boolean).join(', ');
 const payload={site:location.hostname,name:clean(f.name.value),phone:'+7'+phone.slice(-10),details:clean(details),comment:clean(f.comment.value),website:f.website.value};
 submit.disabled=true;submit.textContent='Отправляем…';err.textContent='';$('#fallback').hidden=true;
 try{
  const res=await fetch('https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
  if(!res.ok||(await res.json()).ok!==true)throw Error();
  submit.hidden=true;$('#sent').hidden=false;$('#sent').focus();
 }catch{ $('#fallback').hidden=false;err.textContent='Не удалось отправить. Проверьте соединение и попробуйте ещё раз.' }
 finally{submit.disabled=false;submit.textContent='Отправить заявку'}
});
const types=[
 ['ЗАГС','7 500 ₽','До часа · от 100 кадров · до 3 недель','С мая по октябрь по пятницам и субботам минимальная съёмка составляет 3 часа.'],
 ['До 3 часов','21 000 ₽','Wedding 1 · от 150 кадров · до 4 недель','Для церемонии и прогулки. Ранняя бронь на летние месяцы недоступна.'],
 ['5 часов','35 000 ₽','Wedding 2 · от 250 кадров · до 4 недель','Включены консультация, помощь с позированием и резервное хранение готовой серии на год.'],
 ['До 10 часов','65 000 ₽','Wedding 3 · от 500 кадров · до 2 месяцев','Первые 30 кадров в течение недели. Помогу спланировать свадебный день.'],
 ['12 часов','75 000 ₽','Wedding 4 · от 600 кадров · до 2 месяцев','Первые 50 снимков в течение недели. Резервное хранение готовой серии в течение года.'],
 ['Love Story','6 500 ₽','От 40 кадров · до 3 недель','Съёмка для двоих. Помогу с позированием.'],
 ['Семейная','6 500 ₽','От 40 кадров · до 3 недель','Укажите в пожеланиях, кого планируете взять на съёмку.'],
 ['Индивидуальная','6 000 ₽','От 40 кадров · до 3 недель','Портретная съёмка с подсказками по позированию.'],
 ['Репортаж','По запросу','Концерт, показ или частное событие','Расскажите о площадке и длительности события.']
];
let choice=2;
types.forEach(([label],i)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>{choice=i;update()};$('#types').append(b)});
function update(){
 const [label,price,details,note]=types[choice];
 radio('#types button',all('#types button')[choice]);
 $('#estimate').innerHTML='<b>'+price+'</b>'+details+'<small>'+note+'</small>';
 summary([label+' · '+price,details,choice<2?note:'']);
}

update();
