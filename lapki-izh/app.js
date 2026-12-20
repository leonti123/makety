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
 const details=['Макет lapki-izh',...$('#recap').textContent.split('\n'),selected&&'Пример: '+selected,day.value&&'Дата: '+day.value,...all('#form [data-note]').filter(el=>clean(el.value)).map(el=>el.dataset.note+': '+clean(el.value))].filter(Boolean).join(', ');
 const payload={site:location.hostname,name:clean(f.name.value),phone:'+7'+phone.slice(-10),details:clean(details),comment:clean(f.comment.value),website:f.website.value};
 submit.disabled=true;submit.textContent='Отправляем…';err.textContent='';$('#fallback').hidden=true;
 try{
  const res=await fetch('https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
  if(!res.ok||(await res.json()).ok!==true)throw Error();
  submit.hidden=true;$('#sent').hidden=false;$('#sent').focus();
 }catch{ $('#fallback').hidden=false;err.textContent='Не удалось отправить. Проверьте соединение и попробуйте ещё раз.' }
 finally{submit.disabled=false;submit.textContent='Отправить заявку'}
});
const dogs=[
 ['Шпиц',2000,14,'Цезарь, шпиц'],['Йоркширский терьер',2000,12,'Марсик, йорк'],['Спаниель',2500],['Ши-тцу',2500],['Мальтезе',2000,33,'Кокос, мальтиец'],['Пекинес',2500],['Сиба-ину или акита-ину',3000],['Маламут или хаски',3500],['Пудель',3000],['Крупная порода',3500],['Другая порода',0]
];
let cat=false;
const breed=$('#breed'),care=$('#care');
dogs.forEach(d=>breed.add(new Option(d[0])));
all('#toggle button').forEach((b,i)=>b.onclick=()=>{
 const img=$('.portrait img'),mini=$('.mini img');
 if(b.getAttribute('aria-pressed')==='true')return;
 [img.src,mini.src]=[mini.src,img.src];[img.alt,mini.alt]=[mini.alt,img.alt];
 $('.mini b').textContent=i?'До':'После';radio('#toggle button',b)
});
all('#pet button').forEach((b,i)=>b.onclick=()=>{cat=!!i;setCare()});
function setCare(){
 const n=breed.selectedIndex;
 const variants=cat?['Подобрать уход','Вычёсывание','Гигиена','Стрижка']:[n<2?'Грумер-комплекс':'Уход по породе',...(n===1?['Гигиена']:[]),'Экспресс-линька','Подобрать уход'];
 care.replaceChildren(...variants.map(x=>new Option(x)));update()
}
function update(){
 radio('#pet button',all('#pet button')[+cat]);
 $('#breedbox').hidden=cat;
 const [breedName,price,pic,caption]=dogs[breed.selectedIndex];
 const service=care.value, taxi=$('#ride').checked;
 const sum=cat||service==='Подобрать уход'?0:service==='Экспресс-линька'?2000:price;
 const item=cat?'Кошка':breedName, cost=sum?money(sum):'Цена по запросу';
 const img=$('.showdog'), label=cat?'Кошка на вычёсывании':caption||'Пример ухода · Мира, лабрадор';
 img.src='img/'+(cat?0:pic??4)+'.webp';img.alt=label;$('figcaption').textContent=label;
 $('#estimate').innerHTML='<b>'+cost+'</b>'+item+' · '+service+'<small>'+(taxi?'Зоотакси рассчитывается отдельно. ':'')+'Стоимость уточним по состоянию шерсти.</small>';
 summary([item+' · '+service,cost,taxi&&'Зоотакси в обе стороны, стоимость отдельно']);
}
breed.onchange=setCare;care.onchange=update;$('#ride').onchange=update;setCare();

update();
