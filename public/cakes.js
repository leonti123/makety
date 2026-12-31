'use strict';
// Вес относится к работе на фото. Стоимость и итоговый вес согласует кондитер.
const cakes=[
 ['napoleon','Наполеон','2 кг','Клубника, голубика и физалис по краю. В центре осталось место для имени и возраста.',640,'10 139 448 448',1.04,'M28 331Q40 275 81 240L99 237L65 224L78 212L116 217L119 183L137 168L154 209L193 189Q211 166 232 188L246 176L245 163L255 176Q275 176 284 194Q376 213 402 300L413 314L439 330L403 342Q400 411 350 488L286 527L229 545L174 534L145 522Q137 553 103 548L96 542Q76 572 67 544L76 527Q40 515 71 481L86 474L55 433Q29 379 28 331Z'],
 ['raspberry','Шоколад и малина','1,2 кг','Тёмная глазурь, золотистые шары и два тонких паруса по краям.',720,'-18 92 520 520',1.08,'M61 389Q57 360 78 330L83 311L73 310L81 227L94 173L97 145L107 140L124 153L141 151L157 168L182 205L177 238Q201 247 195 284L230 284Q226 252 252 254Q284 258 263 293L317 316Q351 310 344 354L351 361Q375 325 398 259Q418 200 479 198L476 214L422 257L402 280L398 324L375 417Q434 418 419 475Q390 533 338 480L335 496L346 512L337 524Q346 565 308 565Q283 560 284 530Q217 571 84 499L69 472Z'],
 ['velvet','Красный бархат','1,3 кг','Шоколадный гляссаж отражает свет. На гладкой поверхности хорошо видна светлая надпись.',640,'20 108 370 370',1.06,'M34 290C34 207 115 131 212 129C301 126 375 193 373 273L360 348Q326 449 192 457L133 447L85 408L59 369Q32 334 34 290Z'],
 ['honey','Медовик','3 кг','Прямоугольный торт с розовым кремовым бортиком, ягодами и цифрой в центре.',720,'-14 145 520 520',1.06,'M22 342L43 319L53 321L86 302L102 304L111 290L127 293L143 278L163 265L174 270L195 247L206 250L235 231L251 233L268 219L281 219L280 185L299 201L330 191L314 216L341 232L372 258L401 273L419 276L426 294L428 259L449 272L479 263L479 339L466 345L464 366L478 384L478 406L209 606L158 622L114 590L24 416L19 383L28 370Z'],
 ['berry-banana','Ягоды и банан','1 кг','Под свежей клубникой и голубикой скрываются шоколадный бисквит, сырный крем и банан.',372,'47 -37 388 388',1,'M74 161L95 145L75 125L94 102L86 92L116 78L115 65L165 46L188 28L230 19L246 24Q265 10 276 38L309 30L331 46L346 59L375 88L381 111Q405 108 401 130L380 128L386 142L374 211Q330 308 213 311Q102 301 94 204L73 209Z'],
 ['choux','Профитроли и малина','2 кг','Внутри малиновое конфи. За шоколадным бортиком профитроли, клубника и мята.',640,'-6 108 500 500',1.07,'M52 265Q47 235 85 220L101 211L131 195L140 201L200 183L218 181Q268 118 332 172L346 175L341 184L363 184L342 190L346 197Q454 215 470 279L466 337L455 357L471 388L455 383L450 401L434 408L417 448L438 459L454 481Q434 515 404 495Q401 519 385 508L385 494Q325 531 222 523Q209 583 166 551L164 505Q91 465 76 435L66 402Q45 418 44 394Q13 395 22 367L36 352L57 355L47 309L27 304L36 260Z'],
 ['pink','Бисквит с малиной','2 кг','Розовая глазурь, клубника и перламутровые шары. Цифры можно подобрать к дню рождения.',640,'44 134 407 407',1.07,'M82 287Q74 253 101 247Q96 218 125 205Q140 178 164 195Q174 142 224 171L235 192L247 191L245 178L233 175L263 161L267 181Q277 165 315 172L317 206L340 219Q385 208 369 252L374 282Q422 307 388 339L366 343L357 379L370 406Q406 447 377 476Q354 493 318 481Q316 505 272 491L255 518L246 508L232 516L216 495Q182 535 151 486Q93 517 82 465L88 436L71 428L86 416Q95 390 120 404L94 343Z'],
 ['bear','Карамельный медовик','2,5 кг','Голубой велюр, мишка в колпачке и лошадка для первого дня рождения.',720,'1 234 420 420',1.07,'M114 373L116 340L129 306L164 294Q166 245 207 276L219 275Q227 254 246 263L275 248L278 271Q296 268 306 284Q392 294 395 362L383 485Q371 516 331 537L348 533L353 544Q310 597 217 619L222 600L205 592L194 591L198 577L232 569L232 544L207 553L148 531L110 476L110 458Q60 465 75 419L86 410Q83 372 114 373Z'],
 ['currant','Бархат со смородиной','3 кг','Красный бархат с чёрной смородиной. Вместо традиционного поздравления можно написать вашу шутку.',640,'55 149 386 386',1.05,'M75 332C75 258 145 184 245 183C348 181 425 263 423 327C420 411 342 504 247 504C141 504 85 411 75 332Z'],
 ['rose-velvet','Бархат с розой','2 кг','Красный бархат с золотистой розой, голубикой и бутонами на алой крошке.',720,'48 234 380 380',1.07,'M69 393Q85 302 187 277L188 269L205 274C308 248 427 323 404 424L393 497Q342 580 235 584Q134 578 89 494Z']
];
const order=['choux','pink','napoleon','bear','raspberry','berry-banana','currant','rose-velvet','honey','velvet'];
cakes.sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]));
const wrap=i=>(i+cakes.length)%cakes.length;
let featured=0,detail=0,chosen=0;
function renderPlate(el,i,id){
 const [file,name,weight,description,...frame]=cakes[i];
 el.innerHTML=plate(file,frame,id);
}
function feature(i){
 featured=wrap(i);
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
$('order').onclick=()=>orderCake(featured);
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
 chosen=i;
 feature(i);
 $('orderTitle').textContent=cakes[i][1];
 renderPlate($('previewCake'),i,'orderCut');
 $('date').min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
 $('request').showModal();
 $('request').scrollTop=0;
}
$('changeCake').onclick=()=>{
 $('request').close();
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
bindOrder(()=>{
 const [,name,weight]=cakes[chosen],guests=$('guests').value,txt=clean($('message').value);
 return ['Большой торт',name,'Вес на фото '+weight,guests?'Гостей: '+guests:'Число гостей уточнить','Вес и цену согласовать',txt?'Надпись: '+txt:'Без надписи'];
},()=>{});
