'use strict';
const paints={'Вишнёвый':'#a32144','Шоколадный':'#4c2929','Черничный':'#604285','Зелёный':'#326345'};
let ink=Object.keys(paints)[0];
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
const groups=[
 ['Классические','1 800 ₽','milk','Диаметр 12 см, высота 5 см',[
 ['Молочный ломтик','Влажные шоколадные коржи и нежный молочный крем.'],
 ['Малиновый йогурт','Воздушный бисквит на йогурте с малиновым кремом.']]],
 ['Муссовые','2 000 ₽','mousse','Оформление согласуем при заказе',[
 ['Ягодное мороженое','Бисквит муале, ягодное конфи, мороженое и мусс со вкусом пломбира.'],
 ['Дубайский шоколад','Шоколадный бисквит и кремё, фисташковый мусс и хрустящий кранч.'],
 ['Сникерс','Шоколадный бисквит, карамель, муссы из арахиса и шоколада.'],
 ['Тропический чизкейк','Бисквит муале, тропическое конфи, кокосовое кремё и фруктовый мусс.']]],
 ['Праздничные','2 200 ₽','winter','У каждого вкуса своя форма',[
 ['Морозная ягода','Клубок из красного велюра. Внутри клюквенный чизкейк, конфитюр, ванильный бисквит и мусс.'],
 ['Мандариновый латте с халвой','Зелёный квадрат. Кофейный мусс, мандарины, крем с халвой и бисквит с цукатами.'],
 ['Пряный глинтвейн с вишней','Красная звезда. Вишнёвый ганаш, конфи со специями, мусс каркаде и апельсиновые цукаты.'],
 ['Синнабон с пеканом','Зелёное оригами. Бисквит с какао и корицей, карамельный крем, хрустящий пекан и ванильный мусс.']]],
 ['Ещё начинки','от 1 800 ₽','','',['Манго, матча и мандарин','Жёлтый бархат','Три шоколада','Чизкейк'].map(s=>[s,''])]
];
const works=[
 ['work-159','Котики в обнимку','Малиновый йогурт',640,'25 184 410 410',1.11,'M55 331C55 269 133 210 231 211C334 211 406 271 406 329L401 432C399 506 317 565 232 571C140 570 67 513 64 446Z'],
 ['work-157','Памятная дата','',853,'49 227 396 396',1.05,'M75 402C75 326 153 268 243 268C342 268 418 328 418 401Q418 422 393 485C354 604 139 614 93 482Q75 438 75 402Z'],
 ['goose','Гусь с бокалом','',640,'62 209 278 278',1.04,'M71 347C73 279 133 220 202 219C270 219 329 280 329 346C328 415 271 476 200 476C129 476 72 415 71 347Z',['goose-side']],
 ['beads','Серебряные бусины','',640,'65 175 375 375',1.11,'M77 336C79 259 158 199 251 199C348 199 432 256 430 339Q429 374 395 448C346 549 179 560 125 452Q80 390 77 336Z',['beads-top','beads-fruit']],
 ['ribbons-aligned','Чёрные банты','',640,'-2 118 480 480',1.02,'M0 400L45 348 59 342 47 301Q47 289 60 292Q73 251 111 235Q107 217 123 219L148 225 173 222Q179 166 202 175Q228 184 194 216L214 209 232 212 261 207 286 214 303 222 319 228 352 242Q322 190 350 209Q358 220 361 249Q404 235 414 310L463 375 468 397 401 343 395 370 404 392 399 422 401 438 391 446 383 465 369 486 355 483 348 503 327 508 317 518 303 515 284 532 279 525 261 534 226 536 194 532 194 525 176 531 155 517 136 503 122 501 109 520 106 473 93 460 87 445 70 420 67 402 68 372 89 352Z M180 215Q182 159 210 187Z M65 290Q72 262 111 238L93 264 83 293Z M361 251Q399 236 402 308L393 294 394 280 363 269Z M65 300L84 333 70 326Z M110 355L144 353 153 369Z M321 415L328 398 342 392Z M368 366L390 330 404 326Z M341 209Q353 204 353 241Z'],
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
 ['bow','Алые бантики','',720,'112 291 264 264',1.14,'M157 422L145 419 132 420 126 415 135 392Q125 362 150 383L156 399 157 374 168 356 178 354 192 341 202 336 184 335 192 322 203 322 227 330Q239 304 261 309L247 329 283 332 304 344 328 364 314 345Q299 319 330 328L333 365 359 379 354 386 364 407 360 426 360 465 353 477 354 434 346 410 345 426Q352 475 323 499L311 504 289 481 310 508 319 511Q268 545 202 517L188 531 184 542 182 526 192 514 169 494 168 466 166 491 148 519 159 480 158 447 152 441 147 420Z M135 398L147 412 137 414Z M311 337Q331 322 329 360Z'],
 ['kitty','Два котика','',640,'125 317 204 204',1.31,'M139 408C139 357 182 323 228 323C277 322 315 356 316 408L311 452C302 499 266 520 227 517C185 516 154 489 149 453Z'],
 ['pearl','Жемчужины','Дубайский шоколад',640,'92 165 280 280',1.13,'M99 286C99 222 162 178 225 176C297 176 361 226 364 280C365 300 360 326 344 350L327 390C295 455 163 446 132 389L112 342Q99 316 99 286Z'],
 ['passport','Первый паспорт','Чизкейк',640,'49 125 364 364',1.13,'M60 306C63 209 139 138 231 137C324 138 404 209 402 302C401 401 323 476 229 476C134 473 59 399 60 306Z'],
 ['heart','Шутка для двоих','',853,'42 234 377 377',1.04,'M56 389C56 302 143 248 231 247C323 246 406 316 406 386Q406 426 386 468C354 567 306 600 231 605C143 604 97 551 66 460Q54 417 56 389Z'],
 ['dragon','Новогодний шар','Манго, матча и мандарин',640,'47 144 366 366',1.15,'M58 325C60 232 138 156 229 157C324 158 400 232 402 320C405 410 322 499 230 498C138 499 55 421 58 325Z'],
 ["work-121","Ягоды для мамы","",636,"85 191 295 295",1.07,"M209 476 212 472 213 462 215 459 239 461 266 456 292 447 315 430 332 406 336 393 344 373 352 367 355 363 356 353 351 341 359 333 363 327 363 309 364 305 371 301 371 299 362 289 362 273 358 265 352 265 343 271 335 259 328 257 316 258 314 250 308 243 298 242 287 247 290 232 289 226 284 218 272 207 253 202 244 203 239 205 236 216 235 227 233 228 226 226 220 227 214 232 211 237 203 231 196 230 191 231 186 238 184 250 155 267 148 277 140 283 132 303 128 325 128 343 130 365 121 364 109 371 105 385 105 395 111 414 100 418 94 424 93 428 94 436 95 440 104 453 109 463 115 468 125 468 134 461 139 459 166 472 175 473 181 469 191 476 209 476Z"],
 ["work-106","Шоколадные буквы","",636,"95 213 272 272",1.08,"M105 341C105 275 161 222 227 221C298 220 355 267 357 331C358 356 349 376 340 402C306 495 159 500 124 405Q105 365 105 341Z"],
 ["work-124","Зелёные бусины","",636,"78 162 324 324",1.09,"M88 319C88 240 154 173 229 172Q309 175 349 220C402 274 404 348 357 404Q321 483 231 479Q144 476 112 396Q88 351 88 319Z"],
 ["work-138","Ты лучший","",640,"84 174 312 312",1.04,"M96 324C96 246 162 188 235 188Q285 189 319 211C387 248 401 343 368 389C302 514 171 486 120 400Q96 357 96 324Z"],
 ["work-142","Для принцессы","",640,"115 194 241 241",1.21,"M123 308C127 243 172 202 238 202C305 202 348 248 347 311Q345 365 308 399C266 442 183 436 149 378Q123 335 123 308Z"]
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
const customKind=()=>flavors.get(taste.value)?.g===3;
const selectedKind=()=>customKind()&&$('kind').value!==''?Number($('kind').value):flavors.get(taste.value)?.g;
const festive=()=>selectedKind()===2;
function bentoPrice(){
 const group=groups[selectedKind()];
 if(!group)return 'Вид и цену уточнить';
 if(customKind())return selectedKind()===3?'от 1 800 ₽, по согласованию':group[0]+' · цену уточню';
 return group[1];
}
$('kind').onchange=showPrice;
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
  $('kind').add(new Option(kind,g));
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
 $('kindRow').hidden=!customKind();
 $('summary').textContent=customKind()?'Возможность заказа и цену уточню.':bentoPrice()+' · 500 г. '+(special?'Фигурный бенто. Возможность надписи уточню отдельно.':'Декор и доставку согласуем отдельно.');
 look.replaceChildren();
 for(const n of special?[standard]:[rose,...works.map(w=>w[1]),confirm])look.add(new Option(n,n));
 look.disabled=special;
 look.value=special?standard:preferred;
 updateAngle();
 $('browse').hidden=special;
 $('selected').hidden=!f;
 $('chosen').textContent=f?taste.value+' · '+bentoPrice():'';
 $('designHelp').textContent=special?'У праздничного бенто своя форма. Чтобы выбрать другой декор, сначала смените начинку.':'Выберите оформление по фото. Надпись можно заменить на свою.';
 for(const b of document.querySelectorAll('.flavor'))b.classList.toggle('picked',b.dataset.flavor===taste.value);
}
function updateAngle(){
 const work=works.find(w=>w[1]===look.value);
 $('chosenAngle').hidden=!work?.[7];
 $('chosenAngle').textContent=work?.[7]?'Фото '+(chosenAngle+1)+' из '+(work[7].length+1):'';
}
look.onchange=()=>{preferred=look.value;chosenAngle=0;updateAngle()};
taste.onchange=()=>{$('kind').value='';showPrice()};
function openForm(flavor){
 $('date').min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
 if(flavor&&flavor!==taste.value){$('kind').value='';taste.value=flavor}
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
  resetMagnifier();
  frame.classList.toggle('original',original);
  expand.textContent=original?'Крупный план':'Всё фото';
  expand.setAttribute('aria-pressed',original);
 }
 function showAngle(index){
  current=(index+photos.length)%photos.length;
  const src=photos[current];
  $('picture').src='images/'+detailFile(src)+'.webp';
  $('picture').alt=title;
  $('closeup').innerHTML=work?plate(src,current?angles[src]:work.slice(3),'detailCut'):'';
  if(work)previewUntilReady($('closeup'));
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
  const text=(flavor?'На фото бенто «'+flavor+'». ':'');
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
 'День рождения':['work-159','work-157','goose','beads','ribbons-aligned','jubilee','fins','my-love','daughter','script','mama','bow','pearl','work-121','work-106','work-124'],
 'Для двоих':['work-159','work-157','lilac','my-love','names','mountains','kitty','heart','work-138','work-142'],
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
setupGallery('gallery');
bindOrder(()=>{
 const flavor=$('taste').value,txt=clean($('message').value);
 return ['Бенто 500 г',flavor,bentoPrice(),'Оформление: '+look.value+($('chosenAngle').hidden?'':' ('+$('chosenAngle').textContent+')'),txt?'Надпись: '+txt+' ('+ink+')':'Без надписи'];
},()=>{
  preferred=rose;chosenAngle=0;taste.value=confirm;showPrice();$('phrase').value=$('phrase').defaultValue;$('colors').firstElementChild.click();
});

const gifts=[
 [122,'Жёлтая лента'],[130,'Красная лента'],[118,'Орешки с сахарной пудрой'],[119,'Орешки в глазури']
];
function showGift(i){
 const [file,title]=gifts[i];
 const next=(i+1)%gifts.length;
 openPicture('gift-'+file,title,'Укажите в пожеланиях к заказу, какая упаковка или какие орешки вам понравились.','Дальше · '+gifts[next][1],()=>showGift(next));
}
$('wrapping').onclick=$('ribbons').onclick=()=>showGift(0);
$('nuts').onclick=()=>showGift(2);
