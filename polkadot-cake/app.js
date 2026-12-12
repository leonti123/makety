const WORKS=[{"id": "w01", "cat": "bento", "title": "Бенто с лягушкой", "desc": "Подарочный бенто-торт на 800 г. Рисунок кремом, имя на заказ."}, {"id": "w02", "cat": "wedding", "title": "Трёхъярусный торт с вишнями", "desc": "Нарядный ретро-декор кремом и вишенки на каждом ярусе."}, {"id": "w03", "cat": "kids", "title": "Девочковый торт с леденцами", "desc": "Торт на 3 кг, сверху леденцы и облачка из маршмеллоу. Спереди оставлено место для свечки."}, {"id": "w04", "cat": "party", "title": "Торт с росписью кремом", "desc": "Нежное оформление кремовой росписью: ромашки и веточки, надпись."}, {"id": "w05", "cat": "bento", "title": "Бенто «1 годик»", "desc": "Торт на 1,5 кг в стиле бенто с гусем из крема."}, {"id": "w06", "cat": "kids", "title": "Торт Леди Баг", "desc": "Торт на 2 кг. Внутри красный бархат с клубникой, снаружи красный крем и чёрные шарики."}, {"id": "w07", "cat": "party", "title": "Чёрный торт с ягодами", "desc": "Торт с ежевикой, клубникой и золотыми шариками, топпер Happy Birthday."}, {"id": "w08", "cat": "wedding", "title": "Свадебный торт с зеленью", "desc": "Три яруса, веточки зелени и монограмма на золотой подложке."}, {"id": "w09", "cat": "bento", "title": "Бенто с кремовым бортиком", "desc": "Бортик из крема и надпись Happy Birthday."}, {"id": "w10", "cat": "kids", "title": "Мишки на первый день рождения", "desc": "Фигурки мишек, цветные шарики и золотая цифра."}, {"id": "w11", "cat": "party", "title": "Радужные сердечки", "desc": "Торт, расписанный кремом: сердечки, радуги и поздравление."}, {"id": "w12", "cat": "wedding", "title": "Двухъярусный торт с инициалами", "desc": "Два яруса, золотые инициалы и воздушный декор сбоку."}, {"id": "w13", "cat": "bento", "title": "Бенто «8 месяцев»", "desc": "Мини-торт с мишкой на облаке, рисунок выполнен кремом."}, {"id": "w14", "cat": "kids", "title": "Динозавр на четыре года", "desc": "Торт со съедобными листьями, шоколадным динозавром и цифрой."}, {"id": "w15", "cat": "party", "title": "Торт с зайкой и бусинами", "desc": "Фигурка зайки, бусины из шоколада и имя шоколадными буквами."}, {"id": "w16", "cat": "wedding", "title": "Трёхъярусный белый торт", "desc": "Три яруса, цветы по краю. Ярусы можно делать с разными начинками."}, {"id": "w17", "cat": "bento", "title": "Бенто для мамы", "desc": "Бортик из крема и тёплая надпись."}, {"id": "w18", "cat": "kids", "title": "Торт с мишкой на год", "desc": "Мишка с зайкой, облачка и воздушные шары, имя золотом."}, {"id": "w19", "cat": "party", "title": "Торт с цветами из крема", "desc": "Лёгкая роспись цветами и листьями на кремовом торте."}, {"id": "w20", "cat": "wedding", "title": "Торт с сухоцветами", "desc": "Два яруса, пампасная трава и золотые инициалы."}, {"id": "w21", "cat": "bento", "title": "Бенто с капибарой", "desc": "Милая капибара в праздничном колпачке."}, {"id": "w22", "cat": "kids", "title": "Торт «Три кота»", "desc": "Яркий торт с героями любимого мультфильма и цифрой."}, {"id": "w23", "cat": "party", "title": "Малиновый торт с бантами", "desc": "Свежая малина сверху и белые банты из ленты."}, {"id": "w24", "cat": "wedding", "title": "Двухъярусный торт с живыми цветами", "desc": "Нежно-розовый нижний ярус, цветы сверху."}, {"id": "w25", "cat": "bento", "title": "Бенто с горами", "desc": "Надпись для того, кто покоряет вершины."}, {"id": "w26", "cat": "kids", "title": "Торт с пожарной машиной", "desc": "Яркие шарики, пожарная машина и цифра."}, {"id": "w27", "cat": "party", "title": "Торт из роз", "desc": "Розы из крема по всему торту и золотые свечи."}, {"id": "w28", "cat": "wedding", "title": "Торт с маками", "desc": "Два яруса с рисунком маков и фигурками котов."}, {"id": "w29", "cat": "bento", "title": "Бенто с тыковками", "desc": "Осенний рисунок и надпись для маленького именинника."}, {"id": "w30", "cat": "kids", "title": "Торт для гонщика", "desc": "Шоколадные квадроциклы, цифра и ягоды."}, {"id": "w31", "cat": "party", "title": "Ретро-торт на 21", "desc": "Кружево из крема и фигурки героев аниме."}, {"id": "w32", "cat": "wedding", "title": "Торт с гипсофилой", "desc": "Одноярусный торт с венком из гипсофилы и зелени."}, {"id": "w33", "cat": "bento", "title": "Бенто с сердцем", "desc": "Шоколадное сердце и сахарная посыпка."}, {"id": "w34", "cat": "kids", "title": "Торт Among Us", "desc": "Яркие полосы крема, клубника и герои игры."}, {"id": "w35", "cat": "party", "title": "Торт с розами и бабочками", "desc": "Роспись кремом и нежные бабочки."}, {"id": "w36", "cat": "party", "title": "Серебряный торт в стиле Ламбет", "desc": "Серебряный крем, вишенки и тонкая выпечка по краю."}, {"id": "w37", "cat": "bento", "title": "Бенто «Сколько бы ни стукнуло»", "desc": "Весёлая надпись с рисунком."}, {"id": "w38", "cat": "kids", "title": "Торт с зайкой и флажками", "desc": "Розовый торт с гирляндой и именем."}, {"id": "w39", "cat": "party", "title": "Торт с чёрными бантами", "desc": "Белый торт с сердечками, цифрой и чёрными лентами."}, {"id": "w40", "cat": "kids", "title": "Лесной торт с грибами", "desc": "Мох из бисквита, ягоды и грибочки."}, {"id": "w41", "cat": "party", "title": "Малиновый красный бархат", "desc": "Бархатное покрытие и малина по бокам."}, {"id": "w42", "cat": "party", "title": "Торт «Не муж, а золото»", "desc": "Чёрный торт с золотыми шариками и надписью."}, {"id": "w43", "cat": "bento", "title": "Бенто с гусями", "desc": "Два мини-торта в боксах с аистами и надписью."}];
const leadUrl='https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fmt=n=>Math.round(n).toLocaleString('ru-RU').replace(/ | /g,' ')+' ₽';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* начинки */
const FILL=[
 {id:'choc',name:'Шоколадно-шоколадный',price:2100,min:1.5,c:'#5B3A29',d:'Влажные шоколадные коржи и лёгкий крем из взбитых сливок с маскарпоне, как подтаявшая мороженка.'},
 {id:'berry',name:'Ягодный (клубника с ванилью)',price:1900,min:1.5,c:'#E27C95',d:'Классика: ванильные коржи, прослойки клубники и крем из сливок и маскарпоне.'},
 {id:'mango',name:'Манго-маракуйя',price:2100,min:1.5,c:'#F4A93B',d:'Манговые коржи, прослойка из спелых манго и маракуйи, пломбирный крем-чиз.'},
 {id:'oreo',name:'Орео кейк',price:2100,min:2,c:'#6E6A68',d:'Бисквит брауни, прослойка чизкейка с печеньем Орео и крем-чиз с шоколадной крошкой.'},
 {id:'bubble',name:'Бабл гам',price:2100,min:2,c:'#F29BC4',d:'Клубничные бисквиты, банановый и клубничный муссы. По вкусу как бананово-клубничный лимонад.'},
 {id:'velvet',name:'Красный бархат',price:1900,min:1.5,c:'#B3262F',d:'Влажные коржи с шоколадным послевкусием, крем из творожного сыра и кисло-сладкая клубника.'},
 {id:'snick',name:'Сникерс',price:2200,min:1.5,c:'#B07A3C',d:'Шоколадные коржи, карамельный крем-чиз, шоколадный крем, солёная карамель и арахис.'},
 {id:'spin',name:'Шпинат-малина',price:2000,min:1.5,c:'#7FA06A',d:'Нежные зелёные коржи с лимонной цедрой, малина и крем со вкусом мороженого.'},
 {id:'bounty',name:'Баунти',price:2200,min:2,c:'#C9B79E',d:'Шоколадные коржи, трюфельный крем на тёмном шоколаде и кокосовый крем со стружкой.'},
 {id:'lime',name:'Ежевика-лайм',price:2100,min:2,c:'#5C4A7A',d:'Ванильные коржи на йогурте, мусс-суфле из ежевики и малины, лайм и пломбирный крем-чиз.'},
 {id:'carrot',name:'Морковно-апельсиновый',price:2000,min:1.5,c:'#E8832F',d:'Морковные коржи с корицей, красный апельсин и лёгкий крем-чиз. Морковь в бисквите не чувствуется.'}
];
const FB=Object.fromEntries(FILL.map(f=>[f.id,f]));

const CATS=[{id:'all',name:'Все работы'},{id:'bento',name:'Бенто'},{id:'kids',name:'Детские'},{id:'wedding',name:'Свадебные'},{id:'party',name:'Праздничные'}];
const CATN={bento:'Бенто-торт',kids:'Детский торт',wedding:'Свадебный торт',party:'Праздничный торт'};
const STEP=12;
let cat='all',shown=STEP;

/* галерея */
function renderTabs(){
  $('#tabs').innerHTML=CATS.map(c=>`<button class="tab" role="tab" data-c="${c.id}" aria-selected="${c.id===cat}">${c.name}</button>`).join('');
  $$('#tabs .tab').forEach(b=>b.onclick=()=>{cat=b.dataset.c;shown=STEP;renderTabs();renderGrid()});
}
function renderGrid(){
  const list=WORKS.filter(w=>cat==='all'||w.cat===cat);
  $('#wgrid').innerHTML=list.map((w,i)=>`<button class="wcard" type="button" data-id="${w.id}" ${i>=shown?'hidden':''}><span class="pic"><img src="img/${w.id}-s.webp" alt="${esc(w.title)}" width="520" height="520" loading="lazy"></span><span>${esc(w.title)}</span></button>`).join('');
  $$('#wgrid .wcard').forEach(b=>b.onclick=()=>openW(b.dataset.id));
  $('#moreBtn').hidden=shown>=list.length;
}
$('#moreBtn').onclick=()=>{shown+=STEP;renderGrid()};

const dlg=$('#dlg');let cur=null;
function openW(id){
  cur=WORKS.find(w=>w.id===id);
  $('#dImg').src=`img/${cur.id}.webp`;$('#dImg').alt=cur.title;
  $('#dCat').textContent=CATN[cur.cat];$('#dTitle').textContent=cur.title;$('#dDesc').textContent=cur.desc;
  dlg.showModal();
}
$('#dlgX').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
$('#dWant').onclick=()=>{
  dlg.close();
  const kind=cur.cat==='bento'?'Бенто-торт':cur.cat==='wedding'?'Свадебный торт':'Торт';
  $('#leadForm').elements.kind.value=kind;
  const cm=$('#leadForm').elements.comment;
  const line=`Хочу как на фото: ${cur.title}`;
  cm.value=cm.value?cm.value+'; '+line:line;
  $('#lead').scrollIntoView({behavior:'smooth'});
};

/* карточки начинок */
$('#fgrid').innerHTML=FILL.map(f=>`<article class="fcard" style="--c:${f.c}"><i class="sw"></i><h3>${f.name}</h3><p>${f.d}</p><div class="fp"><b>${fmt(f.price)}</b><small>за кг, от ${String(f.min).replace('.',',')} кг</small></div><button type="button" data-f="${f.id}">В расчёт</button></article>`).join('');
$('#fgrid').insertAdjacentHTML('beforeend','<article class="fcard own"><i class="sw"></i><h3>Нужен другой вкус</h3><p>Если в списке нет вашего вкуса, напишите мастеру. Начинку можно обсудить под ваш повод.</p><div class="fp"><b>Обсудим</b><small>цену назовут при заказе</small></div><a class="btn sm dark" href="#lead">Написать</a></article>');
$$('#fgrid button').forEach(b=>b.onclick=()=>{setFill(b.dataset.f);$('#calc').scrollIntoView({behavior:'smooth'})});

/* калькулятор */
let fid='choc';
$('#fpick').innerHTML=FILL.map(f=>`<label style="--c:${f.c}"><input type="radio" name="fp" value="${f.id}" ${f.id===fid?'checked':''}><span>${f.name.replace(' (клубника с ванилью)','')}</span></label>`).join('');
$$('#fpick input').forEach(i=>i.onchange=()=>{fid=i.value;calc()});
$('#guests').oninput=calc;
function setFill(id){fid=id;const i=$(`#fpick input[value="${id}"]`);if(i)i.checked=true;calc()}
let last={};
function calc(){
  const f=FB[fid],g=+$('#guests').value;
  const need=g*0.15;
  let kg=Math.max(f.min,Math.ceil(need*2)/2);
  const tiers=kg<=3?1:kg<=6?2:3;
  const price=kg*f.price;
  $('#gOut').textContent=g;
  $('#rW').textContent=String(kg).replace('.',',')+' кг';
  $('#rT').textContent=tiers;
  $('#rP').textContent=fmt(price);
  $('#rNote').textContent=kg>need+0.01&&kg===f.min?`Для этой начинки минимальный вес ${String(f.min).replace('.',',')} кг, поэтому порции получатся больше.`:'Без оформления. Итоговую цену и вес называют при заказе.';
  last={f:f.name,g,kg,tiers,price};
  drawCake(tiers,f.c);drawDots(g,f.c);
}
function drawCake(t,c){
  const W=t===1?[196]:t===2?[210,140]:[220,152,98],H=t===1?128:t===2?84:64;
  const total=W.length*H+(W.length-1)*0;
  const base=272,svg=$('#cakeSvg');
  let s=`<defs><pattern id="pp" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3.2" fill="${c}"/><circle cx="18" cy="18" r="3.2" fill="${c}"/></pattern></defs>`;
  s+=`<ellipse cx="180" cy="${base+4}" rx="${W[0]/2+34}" ry="9" fill="#DBC0AB" opacity=".95"/><ellipse cx="180" cy="${base+9}" rx="${W[0]/2+34}" ry="9" fill="#EADBCD" opacity=".5"/>`;
  W.forEach((w,i)=>{
    const y=base-(i+1)*H;
    s+=`<rect x="${180-w/2}" y="${y}" width="${w}" height="${H}" rx="14" fill="#F4EFE9" stroke="#DBC0AB" stroke-width="1.5"/>`;
    s+=`<rect x="${180-w/2}" y="${y}" width="${w}" height="${H}" rx="14" fill="url(#pp)" opacity=".5"/>`;
    s+=`<path d="M${180-w/2+10} ${y+14}q${w/6} 10 ${w/3} 0t${w/3} 0t${w/3-20} 0" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>`;
  });
  const topY=base-W.length*H;
  s+=`<circle cx="180" cy="${topY-12}" r="12" fill="#B3262F"/><path d="M180 ${topY-24}q4-12 14-14" fill="none" stroke="#7FA06A" stroke-width="3" stroke-linecap="round"/>`;
  svg.innerHTML=s;
}
function drawDots(g,c){
  const box=$('#dotgrid');box.style.setProperty('--c',c);
  box.innerHTML=Array.from({length:g},(_,i)=>`<i style="animation-delay:${Math.min(i*12,500)}ms"></i>`).join('');
}
$('#toLead').addEventListener('click',()=>{
  const t=`${last.f}, ${last.g} гостей, около ${String(last.kg).replace('.',',')} кг, ${last.tiers} ярус., ориентир ${fmt(last.price)}`;
  $('#pickBox').hidden=false;$('#pickTxt').textContent=t;$('#leadForm').dataset.calc=t;
  $('#leadForm').elements.kind.value='Торт';
});

/* отзывы */
const REV=[
 {n:'Валентина',t:'Маша создаёт вкусняшки со вкусом волшебства, с нотками любви и послевкусием счастья. Все мои эстетические и вкусовые пожелания были исполнены и даже больше.',c:'#DBC0AB'},
 {n:'Анна',t:'Заказали торт-остров: невозможно передать словами восторг гостей и детей от этого произведения искусства. Спасибо за подаренные эмоции и райское настроение!',c:'#F2C9D1'},
 {n:'Наталья',t:'До сих пор вспоминаем ваш торт. Безумно вкусный и пропитанный, все гости были довольны.',c:'#CFE0C4'},
 {n:'Владимир',t:'Благодарим за шикарный тортик: сделали быстро, все пожелания учли. Низкий поклон от именинника.',c:'#F6D9A8'},
 {n:'София',t:'Спасибо за вкусный торт. Дизайн просто отличный, в точности как я и просила. Обязательно закажем ещё на другие праздники.',c:'#D4CBE6'},
 {n:'Януся',t:'Заказала капкейки на 8 марта, вся семья в восторге. Кажется, я нашла своего кондитера-фею.',c:'#DBC0AB'}
];
$('#rgrid').innerHTML=REV.map(r=>`<article class="rv" style="--c:${r.c}"><p>${esc(r.t)}</p><footer><i>${r.n[0]}</i>${r.n}</footer></article>`).join('');

/* меню */
const burger=$('#burger'),nav=$('#nav');
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}));

/* форма */
const form=$('#leadForm');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  const btn=$('#submitBtn');btn.disabled=true;btn.textContent='Отправляем...';$('#fallback').hidden=true;
  const clean=s=>String(s||'').trim().replace(/\s*\n\s*/g,'; ');
  const details=['Макет polkadot-cake',`Нужно: ${form.elements.kind.value}`,form.dataset.calc?`Расчёт: ${form.dataset.calc}`:'',form.elements.date.value?`Дата: ${form.elements.date.value}`:'',`Связь: ${form.elements.way.value}`].filter(Boolean).join(', ');
  let ok=false;
  try{
    const res=await fetch(leadUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},signal:AbortSignal.timeout(20000),body:JSON.stringify({site:location.hostname,name:clean(form.elements.name.value),phone:clean(form.elements.phone.value),details,comment:clean(form.elements.comment.value),website:form.elements.website.value})});
    ok=(await res.json()).ok===true;
  }catch(err){}
  btn.disabled=false;btn.textContent='Отправить заявку';
  if(ok){btn.hidden=true;$('#sent').hidden=false}else $('#fallback').hidden=false;
});

renderTabs();renderGrid();calc();
