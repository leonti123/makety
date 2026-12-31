'use strict';
const $=id=>document.getElementById(id);
const clean=s=>s.trim().replace(/\s+/g,' ');
const url='https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec';
const paints={'Вишнёвый':'#a32144','Шоколадный':'#4c2929','Черничный':'#604285','Зелёный':'#326345'};
let ink=Object.keys(paints)[0];
$('laceRing').innerHTML=Array.from({length:36},(_,i)=>'<use href="#lace" transform="rotate('+10*i+' 400 400)"/>').join('');
const ctx=document.createElement('canvas').getContext('2d');
function preview(){
 const value=clean($('phrase').value);
 $('count').textContent=$('phrase').value.length+'/32';
 $('clear').hidden=!$('phrase').value;
 let words=value.split(' ').flatMap(w=>Array.from(w).length>15?w.match(/.{1,12}/gu):[w]),size=91,lines;
 for(;size>=13;size--){
  ctx.font='700 '+size+'px Caveat';
  lines=[''];
  for(const word of words){
   const line=(lines.at(-1)+' '+word).trim();
   if(ctx.measureText(line).width<312)lines[lines.length-1]=line;
   else if(ctx.measureText(word).width<312)lines.push(word);
   else{lines=null; break}
  }
  if(lines&&lines.length<=3&&lines.length*size<238)break;
 }
 if(!lines)lines=[value];
 const tx=$('icingText');
 tx.replaceChildren();
 tx.style.color=paints[ink];
 tx.setAttribute('font-size',size);
 lines.forEach((s,i)=>{
  const t=document.createElementNS('http://www.w3.org/2000/svg','tspan');
  t.setAttribute('x',0);
  t.setAttribute('y',size*(.32+i-(lines.length-1)*.5));
  t.textContent=s;
  tx.append(t);
  if(t.getComputedTextLength()>310){t.setAttribute('lengthAdjust','spacingAndGlyphs');t.setAttribute('textLength',310)}
 });
 if(document.activeElement!==$("message"))$("message").value=$("phrase").value;
 $("note").firstChild.textContent=value?"Надпись · "+ink.toLowerCase()+" цвет":"Надпись на торте";
}
for(const [name,color] of Object.entries(paints)){
 const btn=document.createElement('button');
 btn.setAttribute('aria-label',name);btn.title=name;
 btn.style.setProperty('--color',color);
 btn.setAttribute('aria-pressed',name===ink);
 btn.onclick=()=>{ink=name;for(const b of $('colors').children)b.setAttribute('aria-pressed',b===btn);preview()};
 $('colors').append(btn);
}
$('phrase').oninput=preview;
$('phrase').onfocus=()=>{if($('phrase').value===$('phrase').defaultValue)$('phrase').select()};
$('clear').onclick=()=>{$('phrase').value='';preview();$('phrase').focus()};
$('message').oninput=()=>{$('phrase').value=$('message').value;preview()};
preview();
document.fonts.ready.then(preview);
function menu(show){$('menu').setAttribute('aria-expanded',show);$('links').classList.toggle('open',show)}
$('menu').onclick=()=>menu(!$('links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const groups=[
 ['Классические','2 100 ₽','milk','Диаметр 12 см, высота 5 см',[
 ['Молочный ломтик','Влажные шоколадные коржи и нежный молочный крем.'],
 ['Малиновый йогурт','Воздушный бисквит на йогурте с малиновым кремом.']]],
 ['Муссовые','2 300 ₽','mousse','Оформление согласуем при заказе',[
 ['Ягодное мороженое','Бисквит муале, ягодное конфи, мороженое и мусс со вкусом пломбира.'],
 ['Дубайский шоколад','Шоколадный бисквит и кремё, фисташковый мусс и хрустящий кранч.'],
 ['Сникерс','Шоколадный бисквит, карамель, муссы из арахиса и шоколада.'],
 ['Тропический чизкейк','Бисквит муале, тропическое конфи, кокосовое кремё и фруктовый мусс.']]],
 ['Праздничные','2 500 ₽','winter','У каждого вкуса своя форма',[
 ['Морозная ягода','Клубок из красного велюра. Внутри клюквенный чизкейк, конфитюр, ванильный бисквит и мусс.'],
 ['Мандариновый латте с халвой','Зелёный квадрат. Кофейный мусс, мандарины, крем с халвой и бисквит с цукатами.'],
 ['Пряный глинтвейн с вишней','Красная звезда. Вишнёвый ганаш, конфи со специями, мусс каркаде и апельсиновые цукаты.'],
 ['Синнабон с пеканом','Зелёное оригами. Бисквит с какао и корицей, карамельный крем, хрустящий пекан и ванильный мусс.']]],
 ['Другие вкусы','Цену уточню','','',['Три шоколада','Матча, манго и мандарин','Чизкейк','Черничный йогурт','Манго и матча','Матча и мандарин'].map(s=>[s,''])]
];
const works=[
 ['goose','Гусь с бокалом','',640,'62 209 278 278',1.04,'M71 347C73 279 133 220 202 219C270 219 329 280 329 346C328 415 271 476 200 476C129 476 72 415 71 347Z',['goose-side']],
 ['beads','Серебряные бусины','',640,'65 175 375 375',1.11,'M77 336C79 259 158 199 251 199C348 199 432 256 430 339Q429 374 395 448C346 549 179 560 125 452Q80 390 77 336Z',['beads-top','beads-fruit']],
 ['ribbons','Чёрные банты','',640,'-2 118 480 480',1.02,'M0 400L45 348 59 342 47 301Q47 289 60 292Q73 251 111 235Q107 217 123 219L148 225 173 222Q179 166 202 175Q228 184 194 216L214 209 232 212 261 207 286 214 303 222 319 228 352 242Q322 190 350 209Q358 220 361 249Q404 235 414 310L463 375 468 397 401 343 395 370 404 392 399 422 401 438 391 446 383 465 369 486 355 483 348 503 327 508 317 518 303 515 284 532 279 525 261 534 226 536 194 532 194 525 176 531 155 517 136 503 122 501 109 520 106 473 93 460 87 445 70 420 67 402 68 372 89 352Z M180 215Q182 159 210 187Z M65 290Q72 262 111 238L93 264 83 293Z M361 251Q399 236 402 308L393 294 394 280 363 269Z M65 300L84 333 70 326Z M110 355L144 353 153 369Z M321 415L328 398 342 392Z M368 366L390 330 404 326Z M341 209Q353 204 353 241Z'],
 ['lilac','Сиреневое сердце','',640,'62 233 340 340',1.17,'M73 401C74 315 145 246 230 246C317 246 383 316 382 401C382 489 316 556 230 557C145 557 75 488 73 401Z',['lilac-box']],
 ['fir','Новогодняя ёлка','',640,'15 86 452 452',1.02,'M27 303C28 206 124 120 241 120C361 120 455 194 455 281C452 403 363 508 245 508C130 510 27 403 27 303Z',['fir-side']],
 ['jubilee','С юбилеем','',640,'61 151 338 338',1.15,'M72 317C72 232 141 164 230 164C316 164 387 235 388 319C389 405 316 475 229 475C142 475 73 404 72 317Z',['jubilee-side','jubilee-turn','jubilee-wide']],
 ['fins','Маска и ласты','',640,'79 242 272 272',1.02,'M89 365C89 302 145 255 214 255C284 255 340 305 340 366L333 414C311 526 123 531 98 418Z'],
 ['my-love','My love','',640,'72 222 304 304',1.08,'M84 359C84 285 146 232 222 232C298 232 363 288 363 361C361 435 302 516 223 516C144 516 87 444 84 359Z'],
 ['daughter','Для дочки','',640,'108 220 262 262',1.01,'M117 343C117 278 169 229 239 229C306 229 360 275 360 332Q360 370 328 421C293 485 176 490 146 417Q117 365 117 343Z'],
 ['names','Два имени','',640,'123 226 248 248',1.09,'M131 336C131 280 184 235 245 235C306 235 362 280 362 333C359 406 319 472 247 472C182 472 132 413 131 336Z'],
 ['script','Алые завитки','',640,'75 173 298 298',1,'M84 309C84 240 147 184 222 184C300 184 365 235 364 309Q361 358 318 419C269 472 176 477 128 410Q85 360 84 309Z'],
 ['mama','Для мамы','',640,'114 178 244 244',1.2,'M124 293C124 235 173 188 235 188C296 188 348 235 348 290C348 352 299 414 235 414C171 414 126 354 124 293Z'],
 ['mountains','Горы и сердечки','Молочный ломтик',640,'76 131 353 353',1.01,'M86 305C84 213 155 141 244 142C347 143 415 213 419 307C421 397 344 476 254 475C159 470 89 399 86 305Z'],
 ['bow','Алые бантики','Манго и матча',720,'112 291 264 264',1.14,'M157 422L145 419 132 420 126 415 135 392Q125 362 150 383L156 399 157 374 168 356 178 354 192 341 202 336 184 335 192 322 203 322 227 330Q239 304 261 309L247 329 283 332 304 344 328 364 314 345Q299 319 330 328L333 365 359 379 354 386 364 407 360 426 360 465 353 477 354 434 346 410 345 426Q352 475 323 499L311 504 289 481 310 508 319 511Q268 545 202 517L188 531 184 542 182 526 192 514 169 494 168 466 166 491 148 519 159 480 158 447 152 441 147 420Z M135 398L147 412 137 414Z M311 337Q331 322 329 360Z'],
 ['kitty','Два котика','',640,'125 317 204 204',1.31,'M139 408C139 357 182 323 228 323C277 322 315 356 316 408L311 452C302 499 266 520 227 517C185 516 154 489 149 453Z'],
 ['pearl','Жемчужины','Дубайский шоколад',640,'92 165 280 280',1.13,'M99 286C99 222 162 178 225 176C297 176 361 226 364 280C365 300 360 326 344 350L327 390C295 455 163 446 132 389L112 342Q99 316 99 286Z'],
 ['passport','Первый паспорт','Чизкейк',640,'49 125 364 364',1.13,'M60 306C63 209 139 138 231 137C324 138 404 209 402 302C401 401 323 476 229 476C134 473 59 399 60 306Z'],
 ['heart','Шутка для двоих','Черничный йогурт',853,'42 234 377 377',1.04,'M56 389C56 302 143 248 231 247C323 246 406 316 406 386Q406 426 386 468C354 567 306 600 231 605C143 604 97 551 66 460Q54 417 56 389Z'],
 ['dragon','Новогодний шар','Матча, манго и мандарин',640,'47 144 366 366',1.15,'M58 325C60 232 138 156 229 157C324 158 400 232 402 320C405 410 322 499 230 498C138 499 55 421 58 325Z'],
 ['party-set','На девичник','Матча и мандарин',853,'108 296 272 272',1.12,'M120 425C121 361 178 306 246 306C313 307 368 365 369 428C370 499 308 561 244 561C176 558 119 502 120 425Z']
];
const pictures=[
 [['milk','Молочный ломтик','Шоколадные коржи и молочный крем.'],['berry','Малиновый йогурт','Йогуртовый бисквит и малиновый крем.']],
 [['mousse','Муссовые бенто','Пример градиентного покрытия. Декор согласуем отдельно.'],['pearl','Дубайский шоколад','Один из вариантов оформления с надписью.']],
 [['winter','Праздничные бенто','У каждой начинки свой цвет и форма.'],['inside','Бенто в разрезе','Слева пекан, справа мандарин, сверху клюква, снизу вишня.']]
];
const flavors=new Map();
const confirm='Обсудить с кондитером';
const rose='Розы из крема, как в примерке';
const standard='Форма выбранной начинки';
let preferred=rose;
const taste=$('taste'),look=$('look');
const festive=()=>flavors.get(taste.value)?.g===2;
taste.add(new Option(confirm,confirm));
let category=0, slide=0;
function showSlide(n){
 const set=pictures[category];
 slide=(n+set.length)%set.length;
 const [file,label]=set[slide];
 $('slice').src='images/'+file+'.webp';
 $('slice').alt=label;
 $('caption').textContent=label;
 $('zoom').dataset.file=file;
}
function showCategory(g){
 category=g;
 $('spread').dataset.group=g;
 $('subtitle').textContent=groups[g][3];
 [...$('categories').children].forEach((btn,i)=>{
  btn.setAttribute('aria-pressed',g===i);
  $('list'+i).hidden=g!==i;
 });
 showSlide(0);
}
$('next').onclick=()=>showSlide(slide+1);
$('prev').onclick=()=>showSlide(slide-1);
$('zoom').onclick=()=>{
 const see=()=>openPicture(...pictures[category][slide],category===2?(slide?'Смотреть оформление':'Смотреть разрез'):'Другое фото',()=>{
  showSlide(slide+1);
  see();
 });
 see();
};
groups.forEach(([kind,price,,,items],g)=>{
 const a=g===3?$('extra'):document.createElement('div');
 if(g!==3){
  const button=document.createElement('button');
  button.innerHTML='<span>'+kind+'</span><b>'+price+'</b>';
  button.onclick=()=>showCategory(g);
  $('categories').append(button);
  a.id='list'+g;
  $('options').append(a);
 }
 const opt=document.createElement('optgroup');opt.label=kind;
 for(const [name,info] of items){
  flavors.set(name,{price,g,info});
  const b=document.createElement('button');b.className='flavor';
  b.innerHTML='<span>'+name+(info?'<small>'+info+'</small>':'')+'</span>';
  b.onclick=()=>openForm(name);
  b.dataset.flavor=name;
  a.append(b);
  opt.append(new Option(name,name));
 }
 taste.append(opt);
});
showCategory(0);
function showPrice(){
 const f=flavors.get(taste.value),special=festive();
 $('summary').textContent=(f?.price||'Цену уточню')+' · 500 г. '+(special?'Фигурный бенто. Возможность надписи уточню отдельно.':'Декор и доставку согласуем отдельно.');
 look.replaceChildren();
 for(const n of special?[standard]:[rose,...works.map(w=>w[1]),confirm])look.add(new Option(n,n));
 look.disabled=special;
 look.value=special?standard:preferred;
 updateAngle();
 $('browse').hidden=special;
 $('selected').hidden=!f;
 $('chosen').textContent=f?taste.value+' · '+f.price:'';
 $('designHelp').textContent=special?'У праздничного бенто своя форма. Чтобы выбрать другой декор, сначала смените начинку.':'Выберите оформление по фото. Надпись можно заменить на свою.';
 for(const b of document.querySelectorAll('.flavor'))b.classList.toggle('picked',b.dataset.flavor===taste.value);
}
function updateAngle(){
 const work=works.find(w=>w[1]===look.value);
 $('chosenAngle').hidden=!work?.[7];
 $('chosenAngle').textContent=work?.[7]?'Фото '+(chosenAngle+1)+' из '+(work[7].length+1):'';
}
look.onchange=()=>{preferred=look.value;chosenAngle=0;updateAngle()};
taste.onchange=showPrice;
function openForm(flavor){
 $('date').min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
 if(flavor) taste.value=flavor;
 $('message').value=$('phrase').value;
 showPrice();
 $('request').showModal();$('request').scrollTop=0;
}
$('order').onclick=$('resume').onclick=()=>openForm();
$('browse').onclick=()=>{
 $('request').close();
 $('works').scrollIntoView();
 $('gallery').querySelector('.tile:not([hidden])').focus({preventScroll:true});
};
// Кадрирование дополнительных ракурсов в той же системе координат, что и у витрины.
const angles={
 'goose-side':[640,'1 197 427 427',1.04,'M76 332C78 270 140 218 217 218C291 218 358 268 358 332Q356 362 332 421Q303 478 240 489L243 496 245 509 237 508 228 523Q211 534 191 527L176 521Q175 550 166 562L157 592 149 602 148 617 141 607 137 598 125 592 126 570 133 542 134 520Q113 533 98 529L79 524 69 516 60 495 72 486 90 481 112 479Q99 458 99 428L105 427Q80 362 76 332Z'],
 'beads-top':[640,'42 170 408 408',1.09,'M56 389C56 288 141 209 245 209C350 209 433 289 433 388C433 482 347 557 245 557C139 557 56 484 56 389Z'],
 'beads-fruit':[640,'47 205 412 412',1.08,'M99 344C99 274 165 220 246 220C327 220 395 279 393 343Q390 385 355 425Q375 447 358 474L380 481 392 489 405 494 392 512Q374 533 337 515Q346 531 350 555L354 579 363 602 354 609 331 590Q308 579 295 545Q278 565 265 575L242 581 223 570Q232 545 251 520L236 515 223 492Q173 486 142 449Q99 388 99 344Z'],
 'lilac-box':[640,'74 266 303 303',1.18,'M85 400C85 334 150 278 226 278C303 278 365 332 365 400C364 483 306 558 225 558C142 558 86 484 85 400Z'],
 'fir-side':[853,'109 262 276 276',1.09,'M120 384C120 327 178 278 248 278C318 278 374 323 374 382L351 467C318 542 181 548 145 472Z'],
 'jubilee-side':[640,'86 140 288 288',1.14,'M96 276C96 208 156 152 228 152C301 152 363 210 363 277C363 354 302 420 231 420C156 420 96 352 96 276Z'],
 'jubilee-turn':[640,'71 128 322 322',1.1,'M83 281C83 206 151 142 230 142C317 142 381 205 381 279C381 358 312 432 232 432C149 432 83 362 83 281Z'],
 'jubilee-wide':[640,'84 174 288 288',1.13,'M94 315C94 248 156 190 226 190C301 190 360 245 360 311C358 387 298 454 226 454C154 454 94 389 94 315Z']
};
function plate(file,[h,view,brightness,path],id){
 return `<svg viewBox="0 0 800 800" aria-hidden="true" class="paper"><circle cx="400" cy="400" r="355" fill="#fffcf3"/><use href="#laceRing"/><circle cx="400" cy="400" r="329" fill="url(#shade)" stroke-dasharray="5 9" stroke="#dcadb2" stroke-width="3"/></svg>
 <svg class="sample" viewBox="${view}" aria-hidden="true"><clipPath id="${id}"><path d="${path}" clip-rule="evenodd"/></clipPath><image width="480" height="${h}" style="filter:brightness(${brightness}) saturate(1.09)" href="images/${file}.webp" clip-path="url(#${id})"/></svg>`;
}
let chosenAngle=0;
$('customText').onfocus=()=>{if($('customText').value===$('phrase').defaultValue)$('customText').select()};
function openPicture(file,title,caption,action,cb,work){
 const photos=[file,...(work?.[7]||[])];
 const popup=$('photo'),frame=$('frame'),expand=$('expand');
 let current=0,original=!work;
 popup.classList.toggle('design',!!work);
 $('angles').hidden=photos.length===1;
 $('photoTools').hidden=!work;
 $('customPhrase').hidden=!work||festive();
 $('customText').value=$('phrase').value;
 function display(){
  frame.classList.toggle('original',original);
  expand.textContent=original?'Крупный план':'Всё фото';
  expand.setAttribute('aria-pressed',original);
 }
 function showAngle(index){
  current=(index+photos.length)%photos.length;
  const src=photos[current];
  $('picture').src='images/'+src+'.webp';
  $('picture').alt=title;
  $('closeup').innerHTML=work?plate(src,current?angles[src]:work.slice(3),'detailCut'):'';
  $('closeup').setAttribute('aria-label',title);
  $('angleCount').textContent=(current+1)+' из '+photos.length;
  display();
 }
 expand.onclick=()=>{original=!original;display()};
 $('angleBack').onclick=()=>showAngle(current-1);
 $('angleNext').onclick=()=>showAngle(current+1);
 popup.onkeydown=e=>{
  if(photos.length<2||e.target.tagName==='INPUT')return;
  if(e.key==='ArrowRight')showAngle(current+1);
  if(e.key==='ArrowLeft')showAngle(current-1);
 };
 showAngle(work&&title===preferred?chosenAngle:0);
 $('pictureTitle').textContent=title;
 $('pictureCaption').textContent=caption;
 $('choosePhoto').textContent=action;
 $('choosePhoto').onclick=()=>{
  if(work&&!festive()){
   $('phrase').value=$('customText').value;
   preview();
   chosenAngle=current;
  }
  popup.close();
  cb();
 };
 popup.showModal();
 popup.scrollTop=0;
}
works.forEach((work,i)=>{
 const [file,title,flavor]=work;
 const b=document.createElement('button');b.className='tile';
 b.innerHTML=`<span class="tray">${plate(file,work.slice(3),'cut'+i)}</span>
 <span class="tileName">${title}</span>`;
 b.onclick=()=>{
  const text=(flavor?'На фото бенто «'+flavor+'». ':'')+(file==='party-set'?'Капкейки заказываются отдельно. ':'');
  const help=festive()?'У выбранного праздничного бенто своя форма. Для этого декора выберите другую начинку.':taste.value!==confirm?'Ваш выбор «'+taste.value+'» сохранится.':'Детали и стоимость декора согласуем.';
  openPicture(file,title,text+help,festive()?'Вернуться к заявке':'Выбрать оформление',()=>{
   if(!festive())preferred=title;
   openForm(taste.value===confirm?flavor:undefined);
  },work);
 };
 $('gallery').append(b);
});
const occasions={
 'Все':null,
 'День рождения':['goose','beads','ribbons','jubilee','fins','my-love','daughter','script','mama','bow','pearl'],
 'Для двоих':['lilac','my-love','names','mountains','kitty','heart'],
 'Новый год':['fir','dragon']
};
for(const [label,files] of Object.entries(occasions)){
 const button=document.createElement('button');
 button.textContent=label;
 button.setAttribute('aria-pressed',!files);
 button.onclick=()=>{
  for(const item of $('occasions').children)item.setAttribute('aria-pressed',item===button);
  [...$('gallery').children].forEach((tile,i)=>tile.hidden=!!files&&!files.includes(works[i][0]));
 };
 $('occasions').append(button);
}
for(const d of document.querySelectorAll('dialog')){
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{
 if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom||e.clientY<r.top)d.close()}};
}
$('client').oninput=()=>$('client').setCustomValidity(/\p{L}/u.test($('client').value)?'':'Укажите имя');
$('tel').oninput=()=>$('tel').setCustomValidity(/^[+\d ().-]+$/.test($('tel').value)&&/^(?:7|8)?\d{10}$/.test($('tel').value.replace(/\D/g,''))?'':'Введите номер телефона с кодом города или оператора');
$('lead').onsubmit=async e=>{
 e.preventDefault();
 if($('send').disabled)return;
 $('send').disabled=true;$('send').textContent='Отправляю…';$('error').hidden=true;
 const flavor=$('taste').value,txt=clean($('message').value);
 const details=['Макет milovanova-chef','Бенто 500 г',flavor,flavors.get(flavor)?.price||'Цена по запросу','Оформление: '+look.value+($('chosenAngle').hidden?'':' ('+$('chosenAngle').textContent+')'),txt?'Надпись: '+txt+' ('+ink+')':'Без надписи',$('date').value.split('-').reverse().join('.'),$('method').value].join(', ');
 const data={site:location.hostname,name:clean($('client').value),phone:clean($('tel').value),details,comment:clean($('comment').value),website:$('lead').elements.website.value};
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
 try{
  const res=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:controller.signal});
  if(!res.ok||!(await res.json()).ok)throw Error();
  $('lead').hidden=true;$('success').hidden=false;
  if(!$('request').open)$('request').showModal();
  $('request').scrollTop=0;
 }catch{
  $('error').hidden=false;$('send').disabled=false;$('send').textContent='Повторить отправку';
  $('error').scrollIntoView({block:'nearest'});
 }finally{clearTimeout(timer)}
};
$('request').addEventListener('close',()=>{
 if(!$('success').hidden){
  $('lead').reset();$('lead').hidden=false;$('success').hidden=true;
  $('send').disabled=false;$('send').textContent='Отправить заявку';
  preferred=rose;chosenAngle=0;taste.value=confirm;showPrice();$('phrase').value=$('phrase').defaultValue;$('colors').firstElementChild.click();
 }
});
