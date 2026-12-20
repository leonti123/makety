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
 const details=['Макет aformi-perm',...$('#recap').textContent.split('\n'),selected&&'Пример: '+selected,day.value&&'Дата: '+day.value,...all('#form [data-note]').filter(el=>clean(el.value)).map(el=>el.dataset.note+': '+clean(el.value))].filter(Boolean).join(', ');
 const payload={site:location.hostname,name:clean(f.name.value),phone:'+7'+phone.slice(-10),details:clean(details),comment:clean(f.comment.value),website:f.website.value};
 submit.disabled=true;submit.textContent='Отправляем…';err.textContent='';$('#fallback').hidden=true;
 try{
  const res=await fetch('https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
  if(!res.ok||(await res.json()).ok!==true)throw Error();
  submit.hidden=true;$('#sent').hidden=false;$('#sent').focus();
 }catch{ $('#fallback').hidden=false;err.textContent='Не удалось отправить. Проверьте соединение и попробуйте ещё раз.' }
 finally{submit.disabled=false;submit.textContent='Отправить заявку'}
});
const colors=[
 ['Терракота у реки','49',['#92421d','#ce8b59','#eddcc9'],'Тёплая драпировка и осенняя флористика на свадьбе Ирины и Дмитрия. В зале продолжили тему яблоками и свечами.'],
 ['Белый сад','airy',['#f8f6e8','#d0d5c7','#384532'],'Белый текстиль и цветы на тонких стойках оставляют открытым вид на зелень.'],
 ['Голубой и гранат','40',['#879cb1','#e1dfd4','#64122b'],'Серо-голубые складки ткани, молочные цветы и акценты бордо в творческом проекте студии.']
];
let palette=0;
colors.forEach(([name,src,dots],i)=>{
 const btn=document.createElement('button');
 btn.innerHTML='<span class="dots">'+dots.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>'+name;
 btn.onclick=()=>{palette=i;update()};$('#palettes').append(btn);
});
const guests=$('#guests'),town=$('#town'),scope=$('#scope');
[guests,town,scope].forEach(el=>el.oninput=update);
$('.consult .cta').onclick=e=>{if(!guests.reportValidity())e.preventDefault()};
form.addEventListener('submit',e=>{if(!guests.reportValidity()){e.preventDefault();e.stopImmediatePropagation()}},true);
function update(){
 const [name,src,dots,note]=colors[palette];
 radio('#palettes button',all('#palettes button')[palette]);
 $('.scene img').src='img/'+src+'.webp';$('.scene img').alt=name;
 $('#description').textContent=note;
 const n=Number(guests.value),out=town.selectedIndex,zone=scope.selectedIndex;
 let sum=0;
 if(n<=30&&!out&&zone===0)sum=25000;
 if(n>=40&&n<=50&&!out&&zone<=1)sum=zone?90000:70000;
 if(n>=50&&n<=60&&out&&zone===1)sum=120000;
 const price=!guests.validity.valid?'Проверьте число гостей':sum?'от '+money(sum):'Индивидуальная смета';
 $('#estimate').innerHTML='<b>'+price+'</b><small>'+(sum?'Ориентир из прайса. Смету уточним после обсуждения площадки.':'В прайсе нет точного совпадения. Для расчёта обсудим площадку и зоны декора.')+'</small>';
 summary([name,town.value+' · '+scope.value,guests.validity.valid&&'Гостей: '+n,price])
}

update();
