const $=selector=>document.querySelector(selector);
const money=n=>n.toLocaleString('ru-RU')+' ₽';
const photo=id=>'img/'+id+'.webp';
const types=[
 {name:'Картошка',image:12732672,sizes:[6],cost:1200,taste:['Смородина и шоколад','Морковь и вишня','Рафаэлло','Красный бархат','Киндер Кантри','Ягодная любовь','Печёная колбаска']},
 {name:'Моти',image:11367295,sizes:[4,6,9],unit:150,taste:['Танго-манго','Клубничное мохито','Крем-брюле','Лаванда и черника','Фисташка и малина','Вишнёвый мусс','Тирамису','Сливочная ежевика']},
 {name:'Орешки',image:14106611,sizes:[9],cost:800,taste:['Варёная сгущёнка','Смородина и шампанское','Фисташка и малина','Апельсин и шоколад','Вишня и шоколад','Банановая ириска','Ягодная нежность','Рафаэлло']}
];
const goods=[
[11279751,'Флаффи','Малиновый крем с белым шоколадом и сливками, персик в апельсиновом соке и нежный бисквит.',1800],
[11279749,'Прага','Шоколадный бисквит, абрикос и маракуйя. В креме тёмный шоколад и творожный сыр.',1800],
[11279773,'Фисташка и малина','Фисташковый бисквит и крем с прослойкой из малины.',1900],
[11279767,'Манго, маракуйя и смородина','Ванильный бисквит с двумя кремами из чёрной смородины и маракуйи.',1700],
[13495323,'Фресса','Клубника и белый шоколад на нежном бисквите. В середине хрустящая прослойка.',1800],
[11279777,'Черника и лимон','Лимонный бисквит с черничной начинкой и лимонным кремом. Снаружи крем-чиз.',1700],
[11279761,'Три шоколада','Шоколадный бисквит, крем из двух видов шоколада и прослойка из белого. Сверху взбитый ганаш.',1900],
[11279747,'Руби','Маковые коржи, конфи из клюквы и клубники, крем с маскарпоне и безе. Витражная роспись.',1700],
[11279786,'Цифра','Медовые коржи, ягодная начинка и сливочно-творожный крем. Напишите нужную цифру в пожеланиях.',1700],
[11279772,'Чиприани','Подрумяненная меренга, ванильный бисквит и лимонный крем с кислинкой.',1600],
[11279764,'Красный бархат','Бисквит с нотками шоколада, вишнёвая начинка и сливочная карамель.',1700],
[11279762,'Молочная девочка','Тонкие коржи и крем на сгущённом молоке, клубничная начинка и покрытие из крем-чиза.',1700],
[11279760,'Рафаэлло','Кокос и миндаль в бисквите, заварной крем с белым шоколадом, маскарпоне и хрустящий слой.',1900],
[11279753,'Мак, лимон и груша','Маковый бисквит с лимоном, белым шоколадом и грушевой начинкой.',1600],
[11263962,'Сникерс','Шоколадный бисквит, арахисовый крем, солёная карамель и арахис. Покрытие из ганаша или крем-чиза.',1800],
[13650738,'Воздушная малина','Ванильный бисквит, малина в ягодном муссе и творожно-сливочный крем.',1300],
[13650736,'Тёмный шоколад','Шоколадный бисквит со сливочной начинкой из тёмного шоколада и творожным кремом.',1300],
[13650735,'Вишня и ряженка','Миндальный бисквит с вишней, лёгкий мусс на ряженке и сливочный крем с бобами тонка.',1800],
[11367045,'Клубничные','Клубничная начинка под шапочкой из сливочно-творожного крема.',260],
[11367189,'Сникерс','Шоколадные капкейки со сливочной карамелью, дроблёным арахисом и творожным кремом.',260],
[11367199,'Лимонные','Лимонная начинка и шапочка из сливочно-творожного крема.',260],
[11373648,'Клубничный','Клубничный соус, бисквит со сливочным кремом и клубника в желе.',2600],
[11615525,'Кофе, фундук и шоколад','Кофейный бисквит, крем и желе. В центре шоколад с фундуком.',2700],
[11373652,'Меренговый','С клубникой, малиной и фисташкой, манго, вишней или смородиной.',1700],
[11615530,'Черника и смородина','Бисквит с рисунком и крем из черники и смородины.',1800],
[11373623,'Вишня и шоколад','Шоколадный бисквит с шоколадной сердцевиной и вишнёвым соусом.',2600],
[11373499,'Макарон','Солёная карамель, смородина с белым шоколадом, жасмин с манго, клубника с лаймом и мятой или фисташка с малиной.',120],
[14106627,'Творожные сырки','Классические, малиновые, «Сникерс» и лимон со смородиной. Заказ от четырёх штук.',250],
[14106592,'Синнабон','Булочка с корицей. Есть классическая, с апельсином или с карамелью и пеканом.',450],
[12732672,'Картошка · 6 шт.','Набор из шести пирожных. Выберите любимые начинки или соберите ассорти.',1200,0],
[14106668,'Пирожное «Картошка»','Отдельная позиция витрины. Укажите количество и вкусы в пожеланиях.',260],
[14106611,'Орешки · 9 шт.','Хрустящие орешки с начинкой на выбор. Заказ от девяти штук.',800,2],
[11367295,'Моти «Танго-манго»','С манговой начинкой. Коробочка от четырёх штук.',150,1],
[11367262,'Моти «Клубничное мохито»','Клубника и мята. Коробочка от четырёх штук.',150,1],
[11367292,'Моти «Крем-брюле»','Со вкусом сливочного мороженого. Коробочка от четырёх штук.',150,1],
[602,'Белые лепестки','Свадебный торт в два яруса с рельефным цветочным декором. Укажите дату и число гостей.'],
[583,'Прозрачный ярус','Свадебный торт с золотыми линиями, цветами и инициалами пары.'],
[586,'Золотой юбилей','Два яруса в сливочных тонах с золотыми шарами и цифрами.'],
['post414-2','Порционные чизкейки','Брауни с апельсином, «Рафаэлло» и «Ферреро». По отдельности или набором.'],
['post412-0','Чизкейк на палочке','Ягодный, лимонный или «Твикс». Уточните доступные вкусы на вашу дату.'],
['post415-0','Донаты','Мак с варёной сгущёнкой, лимонный чизкейк или вишня с халвой. Наличие на дату уточняется.'],
['post423-0','Шоколадная ёлочка','Сезонная работа. Печенье, кедровые орешки, апельсиновая цедра, корица и тягучая карамель. Высота 21 см.'],
['post417-0','Зимняя коробочка','Пример сезонного набора с домашней карамелью, печеньем и шоколадом. Состав меняется каждый год.']
];
const cuts=[479,478,482,484,480,473,481,474,null,483,471,477,472,476,469];
const groups=['Торты','Бенто','Капкейки','Рулеты','Другие десерты','Коробочки','Ярусные'];
const group=i=>i<15?0:i<18?1:i<21?2:i<26?3:i<29?4:i<35?5:i<38?6:4;
const control=(str,fn,cls='')=>{
 const b=document.createElement('button');b.className=cls;b.innerHTML=str;b.type='button';b.onclick=fn;return b
};
function pressed(id,idx){[...$(id).children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)))}
function menu(open){$('#links').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open)}
$('#burger').onclick=()=>menu(!$('#links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
let t=0,size,counts,editing=null;
const cart=[];
const bag=$('#bag');
const drafts=new Map();
const labels=[
 ['Смородина','Морковь','Рафаэлло','Бархат','Киндер','Ягоды','Колбаска'],
 ['Манго','Мохито','Брюле','Лаванда','Фисташка','Вишня','Тирамису','Ежевика'],
 ['Сгущёнка','Смородина','Фисташка','Апельсин','Вишня','Ириска','Ягоды','Рафаэлло']
];
// The same photos as the shop, with a circular crop for each kind of pastry.
const pieces=[
 ['12732672 418.6 24.8 50.0', '14106668 600.0 23.0 84.1', '12732672 433.7 51.1 32.9', '14106668 692.3 51.3 26.0', '12732672 439.0 85.3 83.2', '14106668 837.2 64.8 32.7', '14106668 720.0 44.8 84.2'],
 ['11367295 230.8 91.2 43.2', '11367262 324.3 48.4 82.3', 'post411-0 500.0 26.0 86.3', 'post411-0 521.7 73.7 52.2', '11367295 219.5 29.6 87.0', 'post411-0 500.0 46.9 71.4', '11367262 467.5 62.4 50.1', 'post411-0 500.0 95.5 35.7'],
 ['14106611 500.0 75.7 32.4', '14106611 500.0 45.8 32.4', '14106611 500.0 10.1 47.4', '14106611 500.0 14.2 33.1', '14106611 500.0 78.5 47.5', '14106611 500.0 44.8 63.7', '14106611 500.0 11.5 64.4', '14106611 500.0 81.9 64.6']
];
function renderTray(){
 const tray=$('#tray'), type=types[t];
 tray.dataset.size=size;
 const choices=counts.flatMap((n,index)=>Array(n).fill(index));
 $('#trayCount').textContent=choices.length+' из '+size+' шт. · '+money(amount());
 const prev=tray.querySelector(':focus')?.dataset.slot;
 const nodes=Array.from({length:size},(_,slot)=>{
 const j=choices[slot],key=[t,j].join('-');
 if(tray.children[slot]?.dataset.key===key)return tray.children[slot];
 let cell;
 if(j===undefined){
 cell=document.createElement('span');cell.className='empty';cell.setAttribute('aria-hidden','true');
 }else{
 const [id,zoom,x,y]=pieces[t][j].split(' ');
 cell=control('<i></i><span>'+labels[t][j]+'</span>',()=>{counts[j]--;update()},'piece');
 cell.setAttribute('aria-label','Убрать из коробочки · '+type.taste[j]);
 cell.title=type.taste[j];
 cell.dataset.slot=slot;
 cell.style.setProperty('--tone',tones[t][j]);
 cell.firstChild.style.backgroundImage='url('+photo(id)+')';
 cell.firstChild.style.backgroundSize=zoom+'% auto';
 cell.firstChild.style.backgroundPosition=x+'% '+y+'%';
 }
 cell.dataset.key=key;
 return cell;
 });
 nodes.forEach((node,i)=>{if(!tray.children[i])tray.append(node);else if(node!==tray.children[i])tray.children[i].replaceWith(node)});
 while(tray.children.length>size)tray.lastChild.remove();
 if(prev!==undefined)(tray.children[Math.min(prev,choices.length-1)]||$('#mix')).focus({preventScroll:true});
 $('.trayNote').textContent=choices.length?'Нажмите на десерт, чтобы убрать его':'Добавьте первый вкус кнопкой «+»';
}
const count=()=>counts.reduce((sum,n)=>sum+n,0);
const amount=()=>types[t].cost||types[t].unit*size;
const tones=[
 ['#803d73','#ea7e3b','#dbb266','#c42f41','#a46941','#ee6699','#65392d'],
 ['#eda214','#e74775','#b37040','#9672de','#7eae43','#a02544','#673d2e','#5c4994'],
 ['#bb7a3d','#8357ba','#84a645','#e88130','#ad264a','#dfbd4c','#eb7190','#c8ae89']
];
types.forEach((v,i)=>$('#types').append(control('<img alt="" src="'+photo(v.image)+'">'+v.name,()=>{if(i!==t){if(!editing)drafts.set(t,{size,counts});start(i,drafts.get(i))}})));
function start(i,restore){
 editing=cart.includes(restore)?restore:null;
 $('#add').textContent=editing?'Сохранить':'В заказ';
 $('#cancel').hidden=!editing;
 t=i;const v=types[t];pressed('#types',t);
 size=restore?.size||v.sizes[0];counts=restore?[...restore.counts]:v.taste.map(()=>0);
 $('#boxPhoto').src=photo(v.image);$('#boxPhoto').dataset.index=t;$('#boxPhoto').alt=v.name;
 $('#sizes').replaceChildren();$('#flavors').replaceChildren();
 if(v.sizes.length===1)$('#sizes').textContent='Коробочка на '+size+' шт.';
 else v.sizes.forEach(n=>$('#sizes').append(control(n+' шт.',()=>{
 if(n<count()){
 $('#sizeError').textContent='Уберите ещё '+(count()-n)+' шт., чтобы выбрать эту коробочку.';
 return
 }
 size=n;update()
 })));
 v.taste.forEach((name,j)=>{
 const row=document.createElement('div');row.className='row';
 row.innerHTML='<i style="--c:'+tones[t][j]+'"></i><span>'+name+'</span>';
 for(let d of [-1,1]){
 const b=control(d===1?'+':'−',()=>{counts[j]+=d;update()});
 b.setAttribute('aria-label',(d===1?'Добавить ':'Убрать ')+name);
 row.append(b);if(d===-1)row.append(document.createElement('b'))
 }
 $('#flavors').append(row)
 });update()
}
function update(msg){
 $('#sizeError').textContent='';
 const total=count();
 pressed('#sizes',types[t].sizes.indexOf(size));
 $('#caption').textContent=types[t].name;renderTray();
 [...$('#flavors').children].forEach((r,j)=>{
 r.querySelector('b').textContent=counts[j];r.querySelector('button').disabled=!counts[j];r.lastChild.disabled=total>=size
 });
 $('#score').textContent='Выбрано '+total+' из '+size;
 $('#cost').textContent='Ориентир '+money(amount());
 $('#mix').textContent=total===size?'Сбросить выбор':'Собрать ассорти';
 $('#hint').textContent=msg||'На фото примеры оформления. Вкусы и итоговую сумму подтвердит Олеся.';
}
$('#mix').onclick=()=>{
 if(count()===size)counts.fill(0);
 else while(count()<size)counts[counts.indexOf(Math.min(...counts))]++;
 update()
};
$('#cancel').onclick=()=>{start(t);jump('#order')};
$('#add').onclick=()=>{
 if(count()!==size)return update('Осталось выбрать ещё '+(size-count())+' шт. Можно нажать «Собрать ассорти».');
 const name=types[t].name+' · '+size+' шт.';
 const tastes=counts.map((n,j)=>n?types[t].taste[j]+' × '+n:'').filter(Boolean).join(', ');
 pick({t,size,counts:[...counts],name,description:tastes,sum:amount(),image:types[t].image},editing);
 drafts.delete(t);start(t)
};
start(0);
const dialog=$('dialog');
const prefix=['Торт','Бенто','Капкейки','Рулет','','','Торт'];
function view(i){
 const [id,name,desc,price,type]=goods[i];
 const title=prefix[group(i)]?prefix[group(i)]+' «'+name+'»':name;
 $('#product').textContent=title;$('#big').src=photo(id);$('#big').alt=title;
 $('#desc').textContent=desc;
 const toggle=$('#inside');
 toggle.hidden=!cuts[i];toggle.textContent='Показать разрез';
 let inside=false;
 toggle.onclick=()=>{
 inside=!inside;$('#big').src=photo(inside?cuts[i]:id);$('#big').alt=title+(inside?' в разрезе':'');
 toggle.textContent=inside?'Показать торт целиком':'Показать разрез';
 };
 if(showCuts&&group(i)===0&&cuts[i])toggle.click();
 $('#price').textContent=!price?'По согласованию':money(price)+(type===1?' за штуку':type===undefined?' в витрине ВК. Итог по согласованию.':' за коробочку');
 $('#choose').textContent=type===undefined?'Добавить в заказ':'Выбрать начинки';
 $('#choose').onclick=()=>{
 dialog.close();
 if(type===undefined)pick({name:title,description:price?'В витрине ВК '+money(price):'По согласованию',image:id});
 else{
 start(type);
 if(type===1){counts[[11367295,11367262,11367292].indexOf(id)]=1;update()}
 jump('#box')
 }
 };
 dialog.showModal();dialog.scrollTop=0
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{
 if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
let showCuts=false;
function list(k){
 pressed('#filters',k);$('#goods').replaceChildren();$('#goods').dataset.group=k;
 $('.modes').hidden=k!==0;
 const sliced=showCuts&&k===0;
 pressed('#switch',sliced?1:0);
 goods.forEach(([id,name,desc,price,type],i)=>{
 if(group(i)!==k||(sliced&&!cuts[i]))return;
 const main=sliced?cuts[i]:id;
 const inset=k===0&&cuts[i]?'<img class="inset" src="'+photo(sliced?id:cuts[i])+'" alt="">':'';
 const product=control('<div class="picture"><img class="mainPhoto '+(sliced?'slice':'item'+i)+'" src="'+photo(main)+'" alt="">'+inset+'</div><b>'+name+'</b><span>'+(price?money(price):'По согласованию')+(type===1?' / шт.':'')+'</span><em aria-hidden="true">↗</em>',()=>view(i),'good');
 $('#goods').append(product)
 });
}
[...$('#switch').children].forEach((b,j)=>b.onclick=()=>{showCuts=Boolean(j);list(0)});
groups.forEach((g,i)=>$('#filters').append(control(g,()=>list(i))));
list(0);
document.querySelector('.pitch .more').onclick=()=>{showCuts=false;list(0)};
function jump(id){if(location.hash===id)$(id).scrollIntoView();else location.hash=id}
const subtotal=()=>cart.reduce((s,item)=>s+(item.sum||0)*item.qty,0);
function bagPosition(){
 const box=$('#box').getBoundingClientRect();
 bag.hidden=!cart.length||$('#order').getBoundingClientRect().top<innerHeight-30||(box.bottom>innerHeight*.45&&box.top<innerHeight*.6);
}
addEventListener('scroll',bagPosition,{passive:true});
addEventListener('resize',bagPosition);
function summary(){
 const box=$('#summary');box.replaceChildren();
 const units=cart.reduce((s,item)=>s+item.qty,0);
 $('#bag b').textContent=units;
 $('#toOrder').hidden=!units;
 $('#toOrder').textContent='Мой заказ ('+units+')';
 bagPosition();
 if(!cart.length){box.textContent='Расскажите, что хотите заказать, или выберите десерт на витрине.';return}
 for(const item of cart){
 const {name,image,description,t,qty}=item;
 const row=document.createElement('div');row.className='picked';
 row.innerHTML='<img alt="" src="'+photo(image)+'"><div><strong>'+name+'</strong>'+description+(item.sum?'<b>≈ '+money(qty*item.sum)+'</b>':'')+'</div>';
 const actions=document.createElement('div');actions.className='actions';
 const change=d=>{const idx=cart.indexOf(item);item.qty+=d;summary();const buttons=box.children[idx].querySelectorAll('button');buttons[d>0||item.qty===1?1:0].focus({preventScroll:true})};
 const minus=control('−',()=>change(-1),'minus'),plus=control('+',()=>change(1),'plus');
 minus.disabled=qty<=1;
 minus.setAttribute('aria-label','Уменьшить количество · '+name);
 plus.setAttribute('aria-label','Увеличить количество · '+name);
 const num=document.createElement('b');num.textContent=qty;
 actions.append(minus,num,plus);
 if(t!==undefined)actions.append(control('Изменить',()=>{start(t,item);jump('#box')},'edit'));
 actions.append(control('Убрать',()=>{
 if(item===editing)start(t);
 cart.splice(cart.indexOf(item),1);summary()
 },'remove'));
 row.lastChild.append(actions);box.append(row)
 }
 const total=document.createElement('div');total.className='bill';
 const hasOther=cart.some(item=>!item.sum);
 total.innerHTML=(subtotal()?'<b>За коробочки ≈ '+money(subtotal())+'</b>':'')+
 '<small>'+(hasOther?(subtotal()?'Остальные десерты считаются отдельно. ':'')+'Олеся уточнит вес, оформление и итоговую стоимость.':'Точный состав и стоимость подтвердит Олеся.')+'</small>';
 box.append(total)
}
function pick(item,replace=null){
 const same=cart.find(x=>x!==replace&&x.image===item.image&&x.description===item.description);
 const qty=replace?.qty||1;
 if(same){
 same.qty+=qty;
 if(replace)cart.splice(cart.indexOf(replace),1)
 }else if(replace)cart.splice(cart.indexOf(replace),1,{...item,qty});
 else cart.push({...item,qty});
 summary();$('#status').textContent='';jump('#order')
}
summary();
const form=$('form'),fields=form.elements,statusBox=$('#status');
const send=form.querySelector('button');
const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Samara'});
fields.day.min=today;
const flat=s=>s.trim().replace(/\s+/g,' ');
function fail(field,message){field.setAttribute('aria-invalid','true');statusBox.textContent=message;field.focus()}
form.oninput=e=>{e.target.removeAttribute('aria-invalid');if(!send.disabled)statusBox.textContent=''};
form.onsubmit=async e=>{
 e.preventDefault();if(send.disabled)return;
 const name=flat(fields.name.value);let phone=flat(fields.phone.value);
 if((name.match(/\p{L}/gu)||[]).length<2)return fail(fields.name,'Укажите имя, минимум две буквы.');
 if(!/^[+\d ()-]+$/.test(phone)||!/^([78])?\d{10}$/.test(phone.replace(/\D/g,'')))return fail(fields.phone,'Проверьте номер телефона. Нужны 10 цифр или 11 с семёркой или восьмёркой.');
 if(phone.replace(/\D/g,'').length===10)phone='+7 '+phone;
 if(!fields.day.validity.valid)return fail(fields.day,'Укажите дату не раньше сегодняшней.');
 let comment=flat(fields.comment.value);
 if(!cart.length&&!comment)return fail(fields.comment,'Напишите, какой десерт вам нужен, или выберите его на витрине.');
 const orders=cart.map(item=>(item.qty>1?item.qty+' × ':'')+item.name+(item.sum?' ('+item.description+')':''));
 const day=fields.day.value?'Дата '+fields.day.value.split('-').reverse().join('.'):'Дата не выбрана';
 const parts=['Макет cake-panarina',day,...(orders.length?orders:['Индивидуальный заказ'])];
 if(subtotal())parts.push('За коробочки ≈ '+money(subtotal()));
 let details=flat(parts.join(' • '));
 // The demo endpoint truncates both fields beyond 500 characters.
 if(details.length>500){
 const boundary=details.lastIndexOf(' • ',500);
 const split=boundary>0 && details.length-boundary+comment.length<472 ? boundary : details.lastIndexOf(' ',500);
 comment='Продолжение заказа · '+details.slice(split+1).replace(/^• /,'')+(comment?' • '+comment:'');
 details=details.slice(0,split);
 if(comment.length>500)return fail(fields.comment,'Вся заявка не помещается. Сократите пожелания или разделите заказ на две заявки.');
 }
 const data={site:location.hostname,name,phone,details:flat(details),comment,website:fields.website.value};
 document.querySelectorAll('main>section:not(#order),#summary,.back,form label').forEach(el=>el.inert=true);
 send.disabled=true;send.textContent='Отправляем…';statusBox.textContent='';
 const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),25000);
 try{
 const response=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:stop.signal});
 if(!response.ok||!(await response.json()).ok)throw Error();
 statusBox.textContent='Спасибо, заявка принята! Тест отправлен Леонтию.';
 form.reset();cart.length=0;drafts.clear();summary();start(0);statusBox.scrollIntoView({block:"center"});
 }catch{
 statusBox.innerHTML='Не удалось подтвердить отправку. Данные сохранены в форме. Можно связаться с Олесей <a href="https://vk.ru/cake_panarina" target="_blank" rel="noopener">в ВК</a> или по телефону <a href="tel:+79171392343">+7 917 139-23-43</a>.'
 }finally{clearTimeout(timer);document.querySelectorAll('main>section:not(#order),#summary,.back,form label').forEach(el=>el.inert=false);send.disabled=false;send.textContent='Отправить тестовую заявку'}
};
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
