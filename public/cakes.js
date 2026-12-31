'use strict';
// Вес относится к работе на фото. Стоимость и итоговый вес согласует кондитер.
const cakes=[
 ['napoleon','Наполеон','2 кг','Клубника, голубика и физалис по краю. В центре осталось место для имени и возраста.',640,'10 139 448 448',1.04,'M28 334L46 287Q48 263 82 242L98 235L63 224L80 212L116 217Q116 185 137 167L154 204Q170 194 193 189Q211 166 232 190L244 177L245 164L253 175Q281 176 283 194Q313 201 328 215Q371 230 398 291L404 312L424 321L439 330L424 329L404 342Q400 376 389 403Q367 464 345 490L310 504Q263 549 207 544L163 531L145 522C145 550 119 553 100 545L91 540Q94 556 81 557Q63 557 68 538Q72 527 84 528C70 528 53 519 61 502L69 493Q71 473 87 474L57 433Q29 379 28 334Z'],
 ['raspberry','Шоколад и малина','1,2 кг','Тёмная глазурь, золотистые шары и два тонких паруса по краям.',720,'-18 92 520 520',1.08,'M61 389Q58 352 79 333Q76 319 84 314L75 313L78 286L82 227L94 173L92 145L106 139L128 154L140 151L165 175L183 208L175 239Q197 249 196 283L230 283C226 246 276 243 272 280L265 293Q291 299 317 315Q346 313 345 347L340 356L346 367Q379 330 397 262C410 224 441 199 479 199L479 214L443 242L412 264L402 280L399 319L375 417C435 416 439 499 383 504Q351 503 339 473L330 492Q356 501 336 521C355 559 301 582 286 551L283 532Q249 547 219 544L211 548L202 543L195 548L185 541L173 545L162 537L156 541L142 528L124 521L121 523L103 512L89 500L80 503L68 471L66 424Q47 417 61 400Z'],
 ['velvet','Красный бархат','1,3 кг','Шоколадный гляссаж отражает свет. На гладкой поверхности хорошо видна светлая надпись.',640,'20 108 370 370',1.06,'M35 289C35 209 110 129 211 129C301 127 374 195 373 272Q372 311 360 346L350 368L339 390L342 404L324 414L295 434Q242 467 172 455L145 450L131 445L106 431L91 415L86 398L66 375Q35 333 35 289Z'],
 ['honey','Медовик','3 кг','Прямоугольный торт с розовым кремовым бортиком, ягодами и цифрой в центре.',720,'-14 145 520 520',1.06,'M22 344Q25 329 41 342Q32 318 49 319L70 306L83 308L92 303L108 310Q96 286 116 289L132 293Q123 276 147 277Q154 260 170 271L178 267L191 248Q199 244 206 255L226 233Q237 228 242 245L251 232L272 220L280 220L281 185L296 201L330 191L314 214L330 219L338 232L348 234L355 244L368 248L371 258L384 260L391 273L398 273Q411 260 420 273L423 288L428 292L428 259L444 264L453 280Q465 264 480 264L480 300L467 304L480 313L480 325Q467 318 468 326L472 337L462 343L468 351L463 366L480 383L480 405L456 422L452 430L435 437L430 446L408 462L385 482L365 493L351 508L326 522L309 539L289 548L260 571L242 581L218 600L198 606L190 617L151 621L129 611L118 594L107 590L94 562L89 559L85 541L62 510L47 478L39 455L22 426L20 397L26 378L31 375Z'],
 ['berry-banana','Ягоды и банан','1 кг','Под свежей клубникой и голубикой скрываются шоколадный бисквит, сырный крем и банан.',372,'47 -37 388 388',1,'M80 184Q69 164 93 152L86 146Q67 144 87 126L83 116L107 103L99 97L94 90L109 86L120 82Q98 67 127 61L159 48L164 39L173 45L183 41L185 32L198 29L205 23L219 27L230 10L225 24L241 23Q251 13 265 23L274 34L282 30L292 40L309 34L322 40L329 53Q348 52 349 64L365 74Q390 82 371 94Q384 99 381 111Q401 108 402 131L383 125Q397 152 382 166L383 179L373 201Q369 244 338 269C259 332 138 318 102 234L93 206L77 211L82 200Z'],
 ['choux','Профитроли и малина','2 кг','Внутри малиновое конфи. За шоколадным бортиком профитроли, клубника и мята.',640,'-6 108 500 500',1.07,'M54 271C51 250 56 239 77 226Q81 217 98 215L101 211L115 206L131 195L133 204Q155 193 170 191L184 191L199 184L203 180L211 181L219 181C240 143 300 135 330 173L337 176L342 181L358 183L339 189L343 197Q371 202 388 213C426 223 457 240 468 277Q474 295 466 324L460 339L453 353L466 371L471 387L457 383L451 401L434 406L430 402Q427 425 413 449L422 452L434 458L448 466L448 474L454 483L446 481C446 505 420 508 402 491Q414 514 397 515Q372 510 391 484C359 510 283 529 222 523L215 527L226 537L214 537C207 569 164 571 163 538Q162 519 175 508C136 491 86 471 76 431L68 398Q65 416 52 411Q43 407 47 396C27 401 9 378 24 362L20 357L31 357L44 350L46 354Q52 353 58 359L47 309L39 302L31 306L27 301L33 286L37 264L47 269L46 278Z'],
 ['pink','Бисквит с малиной','2 кг','Розовая глазурь, клубника и перламутровые шары. Цифры можно подобрать к дню рождения.',640,'44 134 407 407',1.07,'M88 293Q75 280 82 266L79 259L85 261Q90 249 101 248C95 227 107 209 126 206Q139 176 163 195C164 158 216 147 232 182L235 192L248 192L248 177L237 177L234 173L260 161Q266 159 265 167L266 184Q277 165 294 172L309 171Q318 168 316 179L316 204L338 217C369 205 384 231 368 252L374 282C409 287 414 349 366 342L359 377Q373 384 368 410C411 438 382 504 317 475Q321 501 303 497L271 491Q265 505 252 509L251 519L243 508L233 512L228 507L220 515L219 497C210 516 169 530 154 489C114 512 69 479 85 436L76 439L85 428L72 428L84 418Q91 392 122 407L99 349Q89 317 88 293Z'],
 ['bear','Карамельный медовик','2,5 кг','Голубой велюр, мишка в колпачке и лошадка для первого дня рождения.',720,'1 234 420 420',1.07,'M114 373L115 341Q116 326 130 324L125 311L147 302L162 296Q158 260 184 263Q199 261 207 277L218 277Q222 254 241 260L249 264L258 262L273 249L278 271Q282 275 282 278Q299 265 306 284C354 287 398 323 395 369L385 473Q377 513 331 537L343 533Q354 531 352 543C315 587 256 614 219 619Q207 615 218 602L215 591Q193 597 195 586Q197 574 217 573L230 566Q232 551 224 550Q210 560 205 548Q184 552 173 541Q151 544 144 524Q126 520 126 505Q114 501 110 477Q92 470 105 458C65 469 59 419 87 410Q81 376 114 373Z M245 595Q280 579 317 548L326 554Q296 582 245 595Z M221 584L231 577L226 592Z'],
 ['currant','Бархат со смородиной','3 кг','Красный бархат с чёрной смородиной. Вместо традиционного поздравления можно написать вашу шутку.',640,'55 149 386 386',1.05,'M75 332C75 255 152 183 245 183C338 182 424 254 423 326C419 412 351 504 247 504C146 504 81 417 75 332Z'],
 ['rose-velvet','Бархат с розой','2 кг','Красный бархат с золотистой розой, голубикой и бутонами на алой крошке.',720,'48 234 380 380',1.07,'M69 394Q80 325 138 300L155 292L184 280L183 270L199 275Q245 264 280 274C364 284 407 348 406 402L403 440L394 491Q376 509 356 539L329 554Q271 590 205 579L178 580L150 561L129 555L108 531L88 501L84 464Q68 431 69 394Z']
];
const order=['choux','pink','napoleon','bear','raspberry','berry-banana','currant','rose-velvet','honey','velvet'];
cakes.sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]));
const wrap=i=>(i+cakes.length)%cakes.length;
let currentOrder=0,featured=0,detail=0,chosen=0;
function renderPlate(el,i,id){
 const [file,name,weight,description,...frame]=cakes[i]||specials[i-cakes.length];
 el.innerHTML=plate(file,frame,id);
 if(file==='market-chocolate')inscription(el,el===$('dish')?$('wish').value:$('message').value);
}
function feature(i){
 currentOrder=featured=wrap(i);
 const [,name,weight,info]=cakes[featured];
 renderPlate($('featured'),featured,'mainCut');
 $('featured').setAttribute('aria-label','Рассмотреть торт «'+name+'»');
 $('weight').textContent=weight;
 $('cakeTitle').textContent=name;
 $('description').textContent=info;
}
$('back').onclick=()=>feature(featured-1);
$('forward').onclick=()=>feature(featured+1);
$('featured').onclick=()=>showDetail(featured);
$('ask').onclick=()=>orderCake(featured);
$('order').onclick=()=>orderCake(currentOrder);
function full(on){
 $('frame').classList.toggle('original',on);
 $('expand').setAttribute('aria-pressed',on);
 $('expand').textContent=on?'Крупный план':'Всё фото';
}
function showDetail(i){
 detail=wrap(i);
 const [file,name,weight,description]=cakes[detail];
 $('pictureTitle').textContent=name;
 $('pictureCaption').textContent='На фото '+weight+'. '+description;
 $('picture').src='images/'+file+'.webp';
 $('picture').alt=name;
 $('position').textContent=(detail+1)+' из '+cakes.length;
 renderPlate($('closeup'),detail,'detailCut');
 full(false);
 if(!$('photo').open)$('photo').showModal();
 $('photo').scrollTop=0;
}
$('expand').onclick=()=>full(!$('frame').classList.contains('original'));
$('angleBack').onclick=()=>showDetail(detail-1);
$('angleNext').onclick=()=>showDetail(detail+1);
$('photo').onkeydown=e=>{
 if(e.key==='ArrowLeft')showDetail(detail-1);
 if(e.key==='ArrowRight')showDetail(detail+1);
};
$('choosePhoto').onclick=()=>{$('photo').close();orderCake(detail)};
function orderCake(i){
 const isMenu=i>=menuStart;
 if(chosen===menuStart+1&&i!==chosen)$('message').value=previousNote;
 if(i===menuStart+1){
  if(chosen!==i)previousNote=$('message').value;
  $('message').value=$('wish').value;
 }
 currentOrder=chosen=i;
 if(!isMenu)feature(i);
 $('orderTitle').textContent=isMenu?specials[i-menuStart][1]:cakes[i][1];
 $('orderCost').hidden=!isMenu;
 $('orderCost').textContent=isMenu?quote(i):'';
 $('changeCake').textContent=isMenu?'Изменить выбор':'Выбрать другой торт';
 $('message').maxLength=i===menuStart+1?48:80;
 renderPlate($('previewCake'),i,'orderCut');
 $('date').min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
 $('request').showModal();
 $('request').scrollTop=0;
}
$('changeCake').onclick=()=>{
 $('request').close();
 if(chosen>=menuStart){
  $('prices').scrollIntoView();
  $(special?'cocoa':'fruit').focus({preventScroll:true});
  return;
 }
 $('collection').scrollIntoView();
 $('allCakes').children[chosen].focus({preventScroll:true});
};
cakes.forEach(([,name,weight],i)=>{
 const b=document.createElement('button');
 b.className='tile';
 b.innerHTML='<span class="tray"></span><span class="tileName">'+name+'</span><small>На фото '+weight+'</small>';
 renderPlate(b.firstElementChild,i,'cake'+i);
 b.onclick=()=>showDetail(i);
 $('allCakes').append(b);
});
feature(0);
let previousNote='';
$('message').oninput=()=>{
 if(chosen!==menuStart+1)return;
 $('wish').value=$('message').value;
 showMenu(1);
 renderPlate($('previewCake'),chosen,'orderCut');
};
// Карточки ВК 1094682 и 13952815. У других оформлений индивидуальная цена.
const specials=[
 ['market-berry','Ягодный',null,null,344,'61 -10 380 380',1.04,'M96 167L92 138Q97 107 124 105Q131 71 154 78L157 69L178 72L185 59L207 59L225 55Q242 41 251 57L288 53L305 44L309 56L315 38L329 59L344 47Q366 37 359 67Q379 59 378 84Q398 77 395 101Q413 111 409 134L404 153L410 172L403 188L407 233Q393 295 247 303Q113 308 97 231Z'],
 ['market-chocolate','Шоколад и малина',null,null,853,'33 286 406 406',1.04,'M51 474C51 385 131 315 233 308C334 307 422 387 420 476C417 578 330 657 232 659C141 658 51 589 51 474Z']
];
const menuStart=cakes.length;
let special=0,halfKilos=4;
const money=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₽';
const mass=()=>String(halfKilos/2).replace('.',',')+' кг';
function quote(index){
 return index===menuStart ? mass()+' · '+money(halfKilos*1250)+' + стоимость ягод' : '1,5 кг · '+money(5000);
}
function inscription(el,str){
 const svg=el.querySelector('.sample');
 const id=svg.querySelector('clipPath').id+'icing';
 svg.insertAdjacentHTML('beforeend',`<defs><radialGradient id="${id}" cx="68%" cy="24%" r="80%"><stop stop-color="#47261c"/><stop offset="1" stop-color="#1b110e"/></radialGradient></defs>
 <ellipse cx="235" cy="464" rx="178" ry="150" fill="url(#${id})"/>
 <text text-anchor="middle" class="cream" transform="translate(235 460) scale(1 .88)"></text>`);
 const text=svg.querySelector('.cream');
 const words=clean(str).split(' ').flatMap(w=>w.match(/.{1,14}/gu)||[]);
 let lines=[],size=62;
 const ctx=document.createElement('canvas').getContext('2d');
 for(;size>14;size--){
  lines=[''];
  ctx.font='600 '+size+'px Caveat';
  for(const word of words){
   const line=(lines.at(-1)+' '+word).trim();
   if(ctx.measureText(line).width<258)lines[lines.length-1]=line;
   else lines.push(word);
  }
  if(lines.length<=4&&lines.length*size<=213&&lines.every(s=>ctx.measureText(s).width<258))break;
 }
 text.setAttribute('font-size',size);
 lines.forEach((s,i)=>{
  const t=document.createElementNS(svg.namespaceURI,'tspan');
  t.setAttribute('x',0);
  t.setAttribute('y',size*(.32+i-(lines.length-1)*.5));
  t.textContent=s;
  text.append(t);
 });
}
function showMenu(index){
 special=index;
 $('berryPrice').hidden=!!index;
 $('chocPrice').hidden=!index;
 $('fruit').setAttribute('aria-pressed',!index);
 $('cocoa').setAttribute('aria-pressed',!!index);
 $('kg').textContent=mass();
 $('less').disabled=halfKilos<=4;
 $('rate').textContent=index?'За 1,5 кг':mass()+' × 2 500 ₽/кг';
 $('sum').textContent=money(index?5000:halfKilos*1250);
 $('terms').textContent=index?'За другой вес и декор цену уточню отдельно.':'Ягоды оплачиваются отдельно.';
 renderPlate($('dish'),menuStart+index,'priceCut');
 $('dish').setAttribute('aria-label',specials[index][1]+(index?' '+clean($('wish').value):''));
}
$('cocoa').onclick=()=>{currentOrder=menuStart+1;showMenu(1)};
$('fruit').onclick=()=>{currentOrder=menuStart;showMenu(0)};
$('less').onclick=()=>{currentOrder=menuStart;halfKilos=Math.max(4,halfKilos-1);showMenu(0)};
$('plus').onclick=()=>{currentOrder=menuStart;halfKilos++;showMenu(0)};
$('wish').onfocus=()=>{if($('wish').value===$('wish').defaultValue)$('wish').select()};
$('wish').oninput=()=>{currentOrder=menuStart+1;showMenu(1)};
$('fromMenu').onclick=()=>orderCake(menuStart+special);
document.fonts.ready.then(()=>showMenu(special));
showMenu(0);

bindOrder(()=>{
 const [,name,weight]=cakes[chosen]||specials[chosen-menuStart],guests=$('guests').value,txt=clean($('message').value);
 return ['Большой торт',name,chosen>=menuStart?quote(chosen):'Вес на фото '+weight,guests?'Гостей: '+guests:'Число гостей уточнить',chosen>=menuStart?'Подтвердить итоговую сумму':'Вес и цену согласовать',txt?'Надпись: '+txt:'Без надписи'];
},()=>{
 chosen=featured;
 previousNote='';
 currentOrder=featured;
 $('wish').value=$('wish').defaultValue;
 halfKilos=4;
 showMenu(0);
});
