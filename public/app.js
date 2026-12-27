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
let t=0,size,counts,selection=null;
const count=()=>counts.reduce((sum,n)=>sum+n,0);
const amount=()=>types[t].cost||types[t].unit*size;
const palette=['#994768','#ed9264','#edd5af','#d15367','#916250','#da7eaa','#ab8656','#9877c6'];
types.forEach((v,i)=>$('#types').append(control('<img alt="" src="'+photo(v.image)+'">'+v.name,()=>{if(i!==t)start(i)})));
function start(i,restore){
 t=i;const v=types[t];pressed('#types',t);
 size=restore?.size||v.sizes[0];counts=restore?[...restore.counts]:v.taste.map(()=>0);
 $('#boxPhoto').src=photo(v.image);$('#boxPhoto').dataset.index=t;$('#boxPhoto').alt=v.name;
 $('#sizes').replaceChildren();$('#flavors').replaceChildren();
 if(v.sizes.length===1)$('#sizes').textContent='Коробочка на '+size+' шт.';
 else v.sizes.forEach(n=>$('#sizes').append(control(n+' шт.',()=>{
 if(n<count())return update('Сначала уберите лишние десерты кнопками «−».');
 size=n;update()
 })));
 v.taste.forEach((name,j)=>{
 const row=document.createElement('div');row.className='row';
 row.innerHTML='<i style="--c:'+palette[j]+'"></i><span>'+name+'</span>';
 for(let d of [-1,1]){
 const b=control(d===1?'+':'−',()=>{counts[j]+=d;update()});
 b.setAttribute('aria-label',(d===1?'Добавить ':'Убрать ')+name);
 row.append(b);if(d===-1)row.append(document.createElement('b'))
 }
 $('#flavors').append(row)
 });update()
}
function update(msg){
 const total=count();
 pressed('#sizes',types[t].sizes.indexOf(size));
 $('#caption').textContent=types[t].name+' · '+size+' шт. · '+money(amount());
 [...$('#flavors').children].forEach((r,j)=>{
 r.querySelector('b').textContent=counts[j];r.querySelector('button').disabled=!counts[j];r.lastChild.disabled=total>=size
 });
 $('#score').textContent='Выбрано '+total+' из '+size;
 $('#cost').textContent='Ориентир '+money(amount());
 $('#mix').textContent=total===size?'Сбросить выбор':'Собрать ассорти';
 $('#hint').textContent=msg||'Состав ассорти и точную сумму Олеся подтвердит при согласовании.';
}
$('#mix').onclick=()=>{
 if(count()===size)counts.fill(0);
 else while(count()<size)counts[counts.indexOf(Math.min(...counts))]++;
 update()
};
$('#add').onclick=()=>{
 if(count()!==size)return update('Осталось выбрать ещё '+(size-count())+' шт. Можно нажать «Собрать ассорти».');
 const name=types[t].name+' · '+size+' шт.';
 const tastes=counts.map((n,j)=>n?types[t].taste[j]+' × '+n:'').filter(Boolean).join(', ');
 pick({t,size,counts:[...counts],name,description:tastes+'. Ориентир '+money(amount()),image:types[t].image})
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
 $('#price').textContent=!price?'По согласованию':money(price)+(type===1?' за штуку':type===undefined?' в витрине ВК. Итог по согласованию.':' за коробочку');
 $('#choose').textContent=type===undefined?'Выбрать для заявки':'Выбрать начинки';
 $('#choose').onclick=()=>{
 dialog.close();
 if(type===undefined)pick({name:title,description:!price?'По согласованию':'Ориентир в ВК '+money(price)+'. Объём и итог уточним.',image:id});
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
function list(k){
 pressed('#filters',k);$('#goods').replaceChildren();$('#goods').dataset.group=k;
 goods.forEach(([id,name,desc,price,type],i)=>{
 if(group(i)!==k)return;
 $('#goods').append(control('<div><img class="item'+i+'" src="'+photo(id)+'" alt=""></div><b>'+name+'</b><span>'+(price?money(price):'По согласованию')+(type===1?' / шт.':'')+'</span><em aria-hidden="true">+</em>',()=>view(i),'good'))
 })
}
groups.forEach((g,i)=>$('#filters').append(control(g,()=>list(i))));
list(0);
document.querySelectorAll('a[href="#menu"]').forEach(a=>a.addEventListener('click',()=>{if(a.closest('.pitch'))list(0)}));
document.querySelector('#about a').onclick=()=>{selection=null;summary()};
function jump(id){if(location.hash===id)$(id).scrollIntoView();else location.hash=id}
function summary(){
 const box=$('#summary');box.replaceChildren();
 if(!selection){box.textContent='Расскажите, что хотите заказать, или выберите десерт на витрине.';return}
 const {name,image,description,t}=selection;
 const row=document.createElement('div');row.className='picked';
 row.innerHTML='<img alt="" src="'+photo(image)+'"><div><strong>'+name+'</strong>'+description+'<br></div>';
 if(t!==undefined)row.lastChild.append(control('Изменить',()=>{start(t,selection);jump('#box')}));
 row.lastChild.append(control('Убрать',()=>{selection=null;summary()}));box.append(row)
}
function pick(item){selection=item;summary();$('#status').textContent='';jump('#order')}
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
 const name=flat(fields.name.value),phone=flat(fields.phone.value);
 if((name.match(/\p{L}/gu)||[]).length<2)return fail(fields.name,'Укажите имя, минимум две буквы.');
 if(!/^[+\d ()-]+$/.test(phone)||!/^([78])?\d{10}$/.test(phone.replace(/\D/g,'')))return fail(fields.phone,'Проверьте номер телефона. Нужны 10 цифр или 11 с семёркой или восьмёркой.');
 if(!fields.day.validity.valid)return fail(fields.day,'Укажите дату не раньше сегодняшней.');
 const comment=flat(fields.comment.value);
 if(!selection&&!comment)return fail(fields.comment,'Напишите, какой десерт вам нужен, или выберите его на витрине.');
 const details=['Макет cake-panarina',selection?selection.name+', '+selection.description:'Индивидуальный заказ',fields.day.value?'Дата '+fields.day.value.split('-').reverse().join('.'):'Дата не выбрана'].join(', ');
 const data={site:location.hostname,name,phone,details:flat(details),comment,website:fields.website.value};
 send.disabled=true;send.textContent='Отправляем…';statusBox.textContent='';
 const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),25000);
 try{
 const response=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:stop.signal});
 if(!response.ok||!(await response.json()).ok)throw Error();
 statusBox.textContent='Спасибо, заявка принята! Тест отправлен Леонтию.';
 form.reset();selection=null;summary();start(0);
 }catch{
 statusBox.innerHTML='Не удалось подтвердить отправку. Данные сохранены в форме. Можно связаться с Олесей <a href="https://vk.ru/cake_panarina" target="_blank" rel="noopener">в ВК</a> или по телефону <a href="tel:+79171392343">+7 917 139-23-43</a>.'
 }finally{clearTimeout(timer);send.disabled=false;send.textContent='Отправить тестовую заявку'}
};
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
