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
 const details=['Макет polirovka43',...$('#recap').textContent.split('\n'),selected&&'Пример: '+selected,day.value&&'Дата: '+day.value,...all('#form [data-note]').filter(el=>clean(el.value)).map(el=>el.dataset.note+': '+clean(el.value))].filter(Boolean).join(', ');
 const payload={site:location.hostname,name:clean(f.name.value),phone:'+7'+phone.slice(-10),details:clean(details),comment:clean(f.comment.value),website:f.website.value};
 submit.disabled=true;submit.textContent='Отправляем…';err.textContent='';$('#fallback').hidden=true;
 try{
  const res=await fetch('https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
  if(!res.ok||(await res.json()).ok!==true)throw Error();
  submit.hidden=true;$('#sent').hidden=false;$('#sent').focus();
 }catch{ $('#fallback').hidden=false;err.textContent='Не удалось отправить. Проверьте соединение и попробуйте ещё раз.' }
 finally{submit.disabled=false;submit.textContent='Отправить заявку'}
});
const groups=['Кузов','Стёкла и оптика','Салон','Дополнительно'];
const jobs=[
 ['Полировка кузова',10000,0],['Керамика',12000,0],['Жидкое стекло',7000,0],['Бронирование кузова',1000,0],['Антикоррозийная обработка',0,0],
 ['Бронирование лобового стекла',15000,1],['Полировка фар',2000,1],['Бронирование фар',4000,1],['Антидождь',2000,1],['Тонировка',0,1],
 ['Химчистка',8000,2],['Озонирование салона',1000,2],['Шумоизоляция салона',0,2],
 ['Керамика колёсных дисков',2000,3],['Антихром',0,3],['Установка автосигнализации',0,3]
];
let active=0, angle=0;
$('#angle').onclick=()=>{angle=1-angle;$('.machine img').src=angle?'img/0.webp':'img/2.webp';$('.machine img').alt=angle?'Mazda CX-5 спереди':'Mazda CX-5, переднее крыло после полировки'};
groups.forEach((g,i)=>{let b=document.createElement('button');b.textContent=g;b.onclick=()=>{active=i;update()};$('#categories').append(b)});
$('#options').innerHTML=jobs.map(([name,price],i)=>'<label class="job"><input type="checkbox" value="'+i+'"><span>'+name+'</span><b>'+(price?(i===11?'':'от ')+money(price):'По запросу')+'</b></label>').join('');
const boxes=all('.job input');
boxes.forEach((box,i)=>box.onchange=()=>{if(box.checked&&[1,2].includes(i))boxes[3-i].checked=false;update()});
$('#car').oninput=update;
$('#reset').onclick=()=>{active=0;boxes.forEach(b=>b.checked=false);update()};
function update(){
 radio('#categories button',all('#categories button')[active]);
 boxes.forEach((box,i)=>box.parentElement.hidden=jobs[i][2]!==active);
 const chosen=jobs.filter((_,i)=>boxes[i].checked);
 const cost=chosen.reduce((n,j)=>n+j[1],0);
 const estimate=cost?((chosen.every(j=>j[0]==='Озонирование салона'||!j[1])?'':'от ')+money(cost)):'По запросу';
 const unpriced=chosen.filter(j=>!j[1]).map(j=>j[0]).join(', ');
 const list=chosen.map(j=>j[0]).join(', ')||'Нужна консультация';
 const note=unpriced?'Отдельно уточним стоимость: '+unpriced:'Итог зависит от состояния автомобиля и объёма работ.';
 $('#estimate').innerHTML=list+'<b>'+estimate+'</b><small>'+note+'</small>';
 $('#reset').hidden=!chosen.length;
 summary([clean($('#car').value),list,estimate,unpriced&&note])
}

update();
