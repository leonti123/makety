const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=id=>document.getElementById(id);
const menu=state=>{
  $('menu').classList.toggle('open',state);
  $('burger').setAttribute('aria-expanded',state);
};
$('burger').onclick=()=>menu(!$('menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

const clean=s=>s.replace(/\s+/gu,' ').trim();
const sample='С днём рождения!';
const ink=$('ink'), greeting=$('greeting');
let personalized=false;
function write(){
  const message=clean(greeting.value);
  $('count').textContent=greeting.value.length+'/36';
  ink.textContent=message===sample?'С днём\nрождения!':message;
  const mini=$('mini');
  if(mini){mini.textContent=message;mini.style.fontSize=message.length>21?"3cqw":"4cqw";}
  const box=ink.parentElement;
  let size=box.clientWidth*(message.length>21?.154:.195);
  ink.style.fontFamily=message.length>21?'Display, serif':'Pen, cursive';
  do {
    ink.style.fontSize=size+'px';
    size-=.4;
  }while(size>5&&(ink.scrollHeight>box.clientHeight*.92||ink.scrollWidth>box.clientWidth));
}
greeting.oninput=()=>{personalized=true;write()};
greeting.onfocus=()=>{if(!personalized)greeting.select()};
new ResizeObserver(write).observe(ink.parentElement);
document.fonts.ready.then(write);
document.fonts.addEventListener('loadingdone',write);
write();

const types=['Все','Букеты','Корзины','Сумочки','Зимние'];
const goods=[
 ['488',1,'Зимний букет в голубом'],['489',1,'Розы с хлопком и хвоей'],['223',1,'Розы с эвкалиптом'],['357',2,'Персиковая корзинка'],['177',1,'Розы и альстромерии'],
 ['441',3,'Зимняя сумочка'],['491',1,'Белые хризантемы и розы'],['432',2,'Корзина с открыткой'],
 ['362',4,'Хвоя и ягоды'],['358',1,'Розы и гвоздики'],['060',2,'Белая корзинка'],
 ['444',3,'Сумочка цвета фуксии'],['286',1,'Розы в крафте'],
 ['365',4,'Ёлка в стаканчике','600–1 200 ₽'],['431',2,'Розы и хризантемы'],['220',1,'Алые розы с бусинами'],
 ['053',3,'Сиреневая сумочка'],['361',1,'Розы в пудровой бумаге'],['440',4,'Хвоя в стаканчике'],
 ['062',1,'Вишнёвые розы'],['222',1,'Альстромерии'],['363',4,'Ёлка с апельсинами','По высоте и декору'],
 ['287',1,'Букет в голубом'],['366',4,'Ёлка с ягодами','По высоте и декору'],
 ['073',1,'Розы в золотой бумаге']
];
const palette=[
 ['Все оттенки',''],['Розовые','#e59eac'],['Светлые','#efe7ce'],['Красные','#a72544'],['Яркие','#dc8757'],['Зелёные','#4c6446']
];
const tags={
 '223':[1,'Пудровые розы и веточки эвкалипта'],
 '357':[1,'Персиковые цветы под воздушным бантом'],
 '177':[3,'Бордовые розы с белыми альстромериями'],
 '441':[2,'Кремовые розы с хвоей в розовой сумочке'],
 '491':[2,'Белые хризантемы, кремовые розы и хвоя'],
 '488':[4,'Персиковые розы, голубые хризантемы, хвоя и ягоды'],
 '489':[2,'Кремовые розы, хлопок и веточки хвои'],
 '432':[4,'Жёлтые и розовые розы с открыткой'],
 '362':[5,'Красные ягоды и хвоя в бархатной коробке'],
 '358':[1,'Нежно-розовые гвоздики с кремовыми розами'],
 '060':[2,'Плетёная корзинка с жемчужным бантом'],
 '444':[4,'Яркие розы и белые хризантемы'],
 '286':[3,'Красные розы в зелёной упаковке с крафтом'],
 '365':[5,'Хвоя с серебристыми бусами'],
 '431':[1,'Пастельные розы с хвоей в плетёной корзине'],
 '220':[3,'Красные розы с белой нитью бус'],
 '053':[1,'Розовые и белые хризантемы'],
 '361':[4,'Ярко-розовые гвоздики и светлые розы'],
 '440':[5,'Хвоя, корица и новогодний декор'],
 '062':[3,'Бордовая упаковка с белым бантом'],
 '222':[1,'Розовый букет в полупрозрачной бумаге'],
 '363':[5,'Цитрусовые дольки и розовые ягоды'],
 '287':[2,'Светлые альстромерии с зеленью'],
 '366':[5,'Красные ягоды на ветках нобилиса'],
 '073':[3,'Алые розы на фоне золотистой бумаги']
};

const gifts=[
 ['490','Овечка в шапке'],['085','Мишка с сердцем'],['089','Мишка с розой'],['135','Воздушные шары'],
 ['100','Топперы'],['304','Стёганые пакеты'],['120','Пакеты с цветами'],['121','Коробки с бантом']
];
$('gifts').innerHTML=gifts.map(([id,title])=>'<button data-order="'+id+'"><img src="img/'+id+'.webp" width="640" height="707" alt="" loading="lazy"><span>'+title+'</span></button>').join('');

let type=0,tone=0,limit=5;
const filters=document.querySelector('.filters'),tones=$('tones');
function filterButton(host,label,handle){
 const b=document.createElement('button');
 b.textContent=label;b.onclick=handle;host.append(b);return b;
}
types.forEach((text,i)=>filterButton(filters,text,()=>{
 type=i;
 if(tone&&!goods.some(([id,t])=>(!type||t===type)&&tags[id][0]===tone))tone=0;
 limit=5;render();
}));
palette.forEach(([text,color],i)=>{
 const b=filterButton(tones,text,()=>{tone=i;limit=5;render()});
 if(color)b.style.setProperty('--swatch',color);
});
function render(){
 [...filters.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===type));
 const category=goods.filter(row=>!type||row[1]===type);
 [...tones.children].forEach((el,i)=>{
   el.setAttribute('aria-pressed',i===tone);
   el.hidden=i&&!category.some(([id])=>tags[id][0]===i);
 });
 const items=category.filter(([id])=>!tone||tags[id][0]===tone);
 $('goods').className='grid '+(items.length>=5?'mosaic':'count'+items.length);
 $('goods').innerHTML=items.slice(0,limit).map(([id,t,title,cost],index)=>{
   const caption=tags[id][1];
   const lead=index===0&&items.length>=5;
   return '<button class="product'+(lead?' featured':'')+'" data-order="'+id+'">'+
    '<img src="img/'+id+'.webp" alt="'+caption+'">'+
    '<span class="caption"><strong>'+title+'</strong>'+
    (cost||lead?'<small>'+(cost||'Выбрать эту работу')+'</small>':'')+'</span></button>';
 }).join('');
 const left=items.length-limit;
 $('more').hidden=left<=0;
 $('more').textContent='Показать ещё '+Math.min(left,8);
 $('shown').textContent='Показано '+Math.min(limit,items.length)+' из '+items.length;
}
$('more').onclick=()=>{const from=limit;limit+=8;render();$('goods').children[from]?.focus({preventScroll:true})};
render();

const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Yekaterinburg'}).format(new Date());
$('day').min=today;
$('holiday').hidden=today>'2027-01-03';
const deal=today<='2027-02-15';
if(!deal)$('offer').textContent='Выберите количество и любимый оттенок. Флорист уточнит стоимость и наличие.';
if(today>'2027-03-08'){
  $('spring').hidden=true;
  document.querySelector('a[href="#spring"]').hidden=true;
}
const shades=[
 ['#eb8498','#fbd5cd'],['#fbfaf1','#ece4cc'],['#bd2137','#ee6250'],
 ['#fada99','#fffaea'],['#94559b','#c58dc2'],['#ea7899','#fffbea'],
 ['#bf293e','#fffcee'],['#dc3422','#ffdb62']
];
const mix=[0,3,2,1,4,0,3];
const swatch=i=>i===8?'conic-gradient(#ebaec4,#ebb468,#fffaea,#a65793,#ebaec4)':
 'linear-gradient(125deg,'+shades[i][0]+' 38%,'+shades[i][1]+' '+(i<5?'100%':'43%')+')';
const shade=$('shade'),qty=$('qty');
qty.onfocus=()=>qty.select();
Array.from(shade.options).forEach(({value},i)=>{
 const btn=filterButton($('colors'),'',()=>{shade.selectedIndex=i;estimate()});
 btn.title=value;btn.setAttribute('aria-label',value);
 btn.style.setProperty('--swatch',swatch(i));
});
for(const n of [7,15,25,51]){
 filterButton($('sizes'),n,()=>{qty.value=n;estimate()});
}
function bouquet(n,index){
 // Each marker represents one requested stem up to 101. For larger orders show a colour sample.
 const count=n>101?15:n;
 const rows=Math.max(1,Math.round(Math.sqrt(count*.56)));
 let points=[],offset=0;
 for(let r=0;r<rows;r++){
   const h=rows===1?.45:r/(rows-1);
   const length=Math.ceil((count-offset)/(rows-r));
   const width=Math.min(315,(length-1)*68)*(1-.16*h);
   for(let j=0;j<length;j++){
     let u=length>1?j/(length-1)-.5:0;
     const x=210+width*u+((r%2)-.5)*Math.min(16,width*.2);
     const y=95+h*135+u*u*185+Math.sin(j*4+r*6)*5;
     points.push({x,y,angle:(x-210)*.23+Math.sin(j*9+r)*5,scale:Math.min(1.23,5.9/length,3.8/rows),i:offset+j});
   }
   offset+=length;
 }
 let back='<defs>'+shades.map(([a,b],k)=>'<linearGradient id="petal'+k+'" x1="0" y1="0" x2=".64" y2="1"><stop stop-color="'+b+'"/><stop offset=".34" stop-color="'+a+'"/><stop offset=".87" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>').join('')+'</defs>',front='';
 for(const {x,y,angle,scale,i} of points){
   const color=index===8?mix[i%mix.length]:index;
   const [a,b]=shades[color];
   const green=['#60805b','#81905b','#47664c'][i%3];
   const d=(x-210)/6;
   const stem='M'+x+' '+y+' Q'+(x-d)+' 258 '+(210+d)+' 350 L'+(210+d*1.6)+' '+(399+8*Math.sin(i));
   back+='<path d="'+stem+'" stroke="'+green+'" stroke-width="'+(scale*6)+'" fill="none"/><path d="'+stem+'" stroke="#f4efae" opacity=".3" stroke-width="'+scale+'" fill="none"/>';
   const dir=x<210?-1:1;
   const tipX=Math.max(16,Math.min(404,x+dir*56));
   const tipY=Math.min(y+34,230);
   const cx=(tipX+210)/2,cy=(tipY+347)/2;
   if(i%2===0||count<10){
     back+='<path d="M210 347 Q'+(cx+dir*30)+' '+(cy+30)+' '+tipX+' '+tipY+' Q'+(cx-dir*4)+' '+(cy-9)+' 210 347" fill="'+green+'"/>';
     back+='<path d="M210 347 Q'+(cx+dir*12)+' '+(cy+15)+' '+tipX+' '+tipY+' Q'+(cx-dir*4)+' '+(cy-9)+' 210 347" fill="#eceba2" opacity=".22"/>';
   }
   const petal='url(#petal'+color+')';
   front+='<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+scale+')" stroke="#663921" stroke-opacity=".19" stroke-width=".8">'+
     '<path d="M-19 1Q-28-26-10-33Q-9-37 0-35Q7-40 16-29L20-10L4 14Z" fill="'+b+'"/>'+
     '<path d="M-13 9C-24-4-10-30 6-37C19-35 22-4 12 11Z" fill="'+petal+'"/>'+
     '<path d="M0 26C-31 16-23-8-22-32C7-30 17 10 5 24Z" fill="'+petal+'"/>'+
     '<path d="M-19-28Q-20 1-5 20Q-11 0-19-28M-14-26Q-1-18 2 4Q-4-14-14-26" fill="'+b+'" stroke="none" opacity=".58"/>'+
     '<path d="M-4 25C4 7-6-21 25-32C20-20 31 16 2 26Z" fill="'+petal+'"/>'+
     '<path d="M-2 23Q12-16 21-26Q5-15-2 23M1 22Q14 15 20-15Q11 14 1 22" fill="'+b+'" stroke="none" opacity=".7"/>'+
     '<path d="M-13-19Q-7-10-4 14M14-14Q7-1 5 12M-20-19Q-22 4-10 15M20-20Q24 6 11 17" fill="none" stroke="#8f4242" stroke-opacity=".18"/>'+
     '</g>';
 }
 $('stems').innerHTML=back+front;
 $('tied').style.display=count?'':'none';
 $('diagramLabel').textContent=n>101?'Образец оттенка':'Схема букета';
 $('arrangement').textContent=!n?'Выберите количество':n>101?shade.value:shade.value+' · '+n+' шт.';
}
function estimate(){
 const n=Number(qty.value),ok=Number.isInteger(n)&&n>=1&&n<=9999;
 $('total').textContent=ok?(deal?n+' × 150 ₽ = '+(n*150).toLocaleString('ru-RU')+' ₽':'По запросу'):'Введите от 1 до 9 999';
 $('colorName').textContent=shade.value;
 [...$('colors').children].forEach((el,i)=>el.setAttribute('aria-pressed',shade.selectedIndex===i));
 [...$('sizes').children].forEach(el=>el.setAttribute('aria-pressed',n===Number(el.textContent)));
 bouquet(ok?n:0,shade.selectedIndex);
 return ok;
}
shade.onchange=qty.oninput=estimate;estimate();

const letters=[
 ['407','Надежда · 12 декабря 2026','День в день чётко сделали то, что я представляла в голове на 100%. Прекрасное место с отзывчивым коллективом','Белые розы, гипсофила и колоски'],
 ['406','Доставка букета · декабрь 2026','Заказывала доставку букета, очень быстро доставили, вложили открытку с текстом. Большой выбор как букетов, так и цветов, к тому же всегда свежие цветы!','Разноцветные хризантемы в крафтовой бумаге'],
 ['403','4 декабря 2026','Спасибо девочкам за прекрасный букет. Ксения, отличный флорист. Прикрепила фото, просто восторг. Цветочки все свежие, стояли долго.','Хризантемы с эвкалиптом'],
 ['405','11 ноября 2026','Прекрасный букет мне собрали в этой цветочной студии, быстро и с учетом пожеланий! Девушка-флорист настоящий профессионал, очень внимательна к деталям)','Орхидея в букете'],
 ['404','Подарок коллеге · декабрь 2026','Очень рада, что такая чудесная цветочная лавка открылась рядом. Большой выбор цветов, и девочки всегда готовы составить букет по моим предпочтениям. Выбрала красивый новогодний букет в подарок коллеге!','Персиковые розы с хвойными веточками']
];
let letterIndex=0;
function showLetter(i){
 letterIndex=(i+letters.length)%letters.length;
 const [id,date,body,alt]=letters[letterIndex];
 $('storyPhoto').src='img/r'+id+'.webp';$('storyPhoto').alt=alt;
 $('quote').textContent=body;
 $('signature').textContent=date;
 $('page').textContent=letterIndex+1+' / '+letters.length;
}
$('prev').onclick=()=>showLetter(letterIndex-1);
$('next').onclick=()=>showLetter(letterIndex+1);
const album=$('album');
let touch;
album.ontouchstart=e=>{touch=e.touches[0]};
album.ontouchend=e=>{
 if(!touch)return;
 const x=e.changedTouches[0].clientX-touch.clientX,y=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.5)showLetter(letterIndex+(x<0?1:-1));
 touch=null;
};
showLetter(0);

const form=$('request'), modal=$('order'), error=$('error');
let current='',item='',info='',busy=false;
function openOrder(id){
 if(busy)return;
 const flowers=id==='tulip';
 if(flowers&&!estimate()){$('qty').focus();return}
 if(current!==id){
   $('wish').value='';
   $('day').value=flowers?'2027-03-08':'';
   $('extra').selectedIndex=0;
 }
 current=id;
 const gift=gifts.find(row=>row[0]===id);
 const product=goods.find(row=>row[0]===id)||(gift&&[id,0,gift[1],'Добавим к букету или соберём отдельным подарком. Наличие и цену уточнит флорист.']);
 item=flowers?'Тюльпаны к 8 Марта':product?.[2]||'Свой букет';
 info=flowers?$('qty').value+' шт. · '+$('shade').value+' · '+(deal?(Number(qty.value)*150).toLocaleString('ru-RU')+' ₽ за цветы':'Цена по запросу'):
   ['363','366'].includes(id)?'30–40 см от 2 000 до 3 000 ₽, 50–60 см от 3 800 до 7 000 ₽. Укажите высоту в пожеланиях.':
   product?.[3]||'Состав и стоимость уточнит флорист.';
 if(product&&!product[3])info=tags[id][1]+'. Соберём такой же или похожий, стоимость уточнит флорист.';
 $('nameOf').textContent=item;
 $('description').textContent=info;
 document.querySelector('.chosen .frame')?.remove();
 document.querySelector('.chosen .study')?.remove();
 $('photo').hidden=id==='432'||flowers;
 if(flowers){
   const diagram=document.querySelector('#spring .study').cloneNode(true);
   diagram.querySelectorAll('[id]:not(linearGradient)').forEach(el=>el.removeAttribute('id'));
   diagram.querySelectorAll('linearGradient').forEach(el=>el.id='order-'+el.id);
   diagram.querySelectorAll('[fill^="url"]').forEach(el=>el.setAttribute('fill',el.getAttribute('fill').replace('#petal','#order-petal')));
   $('photo').after(diagram);
 }
 if(id==='432'){
   const clone=document.querySelector('#portrait .frame').cloneNode(true);
   clone.querySelector('span').id='mini';
   clone.querySelector('span').style.cssText='';
   $('photo').after(clone);
 }
 $('photo').src='img/'+(product?id:'flower')+'.webp';
 $('photo').alt=product?item:'';
 $('card').value=personalized||id==='432'?clean(greeting.value):'';
 write();
 $('card').oninput=()=>{personalized=true;greeting.value=$('card').value;write()};
 form.hidden=false;$('thanks').hidden=true;error.textContent='';
 modal.showModal();modal.scrollTop=0;
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-order]');
 if(target)openOrder(target.dataset.order);
});
function closeOrder(){if(!busy)modal.close()}
document.querySelector('.close').onclick=$('back').onclick=closeOrder;
modal.onclick=e=>{if(e.target===modal)closeOrder()};
modal.onclose=()=>{
 if(!$('thanks').hidden){
   personalized=false;
   greeting.value=sample;
   write();
 }
};
modal.oncancel=e=>{if(busy)e.preventDefault()};
function problem(id,text){
 error.textContent=text;$(id).focus();
}
form.onsubmit=async e=>{
 e.preventDefault();
 if(busy)return;
 const name=clean($('person').value),phone=clean($('phone').value),date=$('day').value;
 if(!/\p{L}/u.test(name))return problem('person','Введите имя.');
 if(!/^\+?[\d\s()-]+$/.test(phone)||!/^[78]\d{10}$/.test(phone.replace(/\D/g,'')))return problem('phone','Укажите 11 цифр телефона, начиная с 7 или 8.');
 if(!$('day').validity.valid||date&&date<today)return problem('day','Укажите сегодняшнюю или будущую дату.');
 const details=['Макет edel-flowers74',item,goods.concat(gifts).some(x=>x[0]===current)?'Фото 457239'+current:'',info,$('how').value,date&&date.split('-').reverse().join('.'),$('extra').value,clean($('card').value)&&'Открытка «'+clean($('card').value)+'»'].filter(Boolean).join(', ');
 const body=JSON.stringify({site:location.hostname,name,phone,details,comment:clean($('wish').value),website:form.elements.website.value});
 busy=true;error.textContent='';
 const send=$('send');send.textContent='Отправляем…';
 for(const el of form.elements)el.disabled=true;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
 try{
   const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body,signal:controller.signal});
   if(!res.ok||!(await res.json()).ok)throw Error();
   form.reset();form.hidden=true;$('thanks').hidden=false;current='';
   $('back').focus();
 }catch{
   error.innerHTML='Отправка не подтверждена. Данные сохранены в форме. Телефон лавки <a href="tel:+79220190510">+7 922 019-05-10</a>.';
 }finally{
   clearTimeout(timer);busy=false;send.textContent='Отправить заявку';
   for(const el of form.elements)el.disabled=false;
 }
};
