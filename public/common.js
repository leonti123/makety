'use strict';
const $=id=>document.getElementById(id);
const clean=s=>s.trim().replace(/\s+/g,' ');
const url='https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec';
function menu(show){$('menu').setAttribute('aria-expanded',show);$('links').classList.toggle('open',show)}
$('menu').onclick=()=>menu(!$('links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
// Размер и положение подложки в процентах от кадра. Высоким тортам нужна узкая подложка.
const boards={
 'air-side':[95,48,0],'napoleon-side':[94,63,3],'cheesecake-side':[96,82,3],'yogurt-front':[76,30,4],
 156:[95,59,9],157:[95,73,4],158:[95,59,8],159:[94,70,2],
 'market-berry':[85,53,14],'market-chocolate':[89,76,7],
 108:[86,55,5,-2.5],133:[73,37,5,0],131:[90,56],30:[94,27],81:[72,39,5,-2],
 56:[86,48],20:[87,63],26:[70,24,5],77:[74,39,8],88:[95,49,3,1],140:[90,80,5],66:[56,23,5,-1],143:[98,61,8],144:[90,56,4,0],145:[87,55,6,-3],146:[96,53,10,-1],148:[96,68,6],149:[97,51,4],150:[93,57,4],151:[95,59,4],152:[94,60,5],153:[97,58,4],154:[96,59,9],82:[86,55],
 38:[84,67,5],32:[91,60,8],105:[89,52,9],111:[71,38,5],115:[90,60],135:[85,59,5,-3],129:[86,50],
 47:[82,49],48:[79,39,5,2],78:[71,37,5],136:[83,47],95:[86,53],141:[88,58],
 128:[80,48],18:[82,28,5],24:[77,42,5,-2]
};
// Коррекция экспозиции, насыщенности и контраста при показе работ из разных съёмок.
const daylight={
 108:[1.1,1.05,1.025],30:[1.01,.94,1.01],50:[1.025,.9,1.02],52:[1.01,1.12,1.14],
 20:[1.1,.94,1.1],22:[1.14,.98,1.06],24:[1.02,.92,1.03],47:[1.03,.96,1.03],16:[1.01,.81,.975],86:[1.09,1,1.03],38:[1.01,.95,1.01],26:[1.11,1,1.08],82:[1.1,1.02,1.07],93:[1.03,.96,1.02],
 125:[1.09,.98],115:[1.14,1.03,1.04],129:[1.12,1.09,1.09],111:[1.12,1.06,1.05],
 95:[1.09,1,1.05],89:[1.1,.98,1.04],135:[1.1,1.05,1.05],18:[1.1,1.04,1.04]
};
// Карточка и её ракурсы используют один источник. В списке подменяем только видимые миниатюры.
const detailed=new Set('fir fir-side jubilee-turn jubilee jubilee-wide jubilee-side lilac-box lilac beads-top beads-fruit beads fins script my-love daughter names goose goose-side mama mountains kitty bow passport heart pearl dragon'.split(' '));
function detailFile(file){return detailed.has(file)?'detail/'+file:file}
function enhanceGallery(gallery){
 const near=new Set(),pending=new WeakSet();
 function sharpen(tile){
  const pic=tile.querySelector('image');
  if(!pic||pending.has(pic))return;
  const href=pic.getAttribute('href');
  const file=href.split('/').pop().slice(0,-5);
  const target='images/'+detailFile(file)+'.webp';
  if(href===target)return;
  const svg=pic.ownerSVGElement;
  const pixels=svg.getBoundingClientRect().width*window.devicePixelRatio;
  const available=(href.includes('/preview/')?440:1080)*svg.viewBox.baseVal.width/480;
  if(!gallery.classList.contains('large')&&pixels<available*.96)return;
  pending.add(pic);
  const img=new Image();
  img.src=target;
  img.decode().then(()=>pic.setAttribute('href',target)).catch(()=>{}).finally(()=>pending.delete(pic));
 }
 const observer=new IntersectionObserver(entries=>{
  for(const {isIntersecting,target} of entries){
   if(isIntersecting){near.add(target);sharpen(target)}
   else near.delete(target);
  }
 },{rootMargin:'160px 0px'});
 for(const tile of gallery.children)observer.observe(tile);
 new ResizeObserver(()=>near.forEach(sharpen)).observe(gallery);
}
// Показываем уже загруженный кадр из сетки, пока браузер читает полное фото.
function previewUntilReady(container){
 const image=container.querySelector('image');
 if(!image)return;
 const full=image.getAttribute('href');
 const preview=full.replace('images/detail/','images/').replace('images/work-','images/preview/work-');
 if(preview===full)return;
 const placeholder=image.cloneNode();
 placeholder.setAttribute('href',preview);
 image.after(placeholder);
 image.addEventListener('load',()=>placeholder.remove(),{once:true});
 image.addEventListener('error',()=>image.remove(),{once:true});
}

function plate(file,[h,view,brightness,path],id,base){
 const n=file.startsWith('work-')?Number(file.slice(5)):0;
 if(n&&(id==='orderCut'||/^(cake(?:Quick)?|cut)\d+$/.test(id)))file="preview/"+file;
 if(id==='detailCut')file=detailFile(file);
 const [w,t,b=4,x=0]=boards[n||file]||[91,92-2*(base??6)];
 const [light=brightness,sat=1.05,contrast=1.01]=daylight[n]||[];
 const board=base==='own'?'':'<span class="paper" style="width:'+w+'%;height:'+t+'%;bottom:'+b+'%;left:'+((100-w)/2+x)+'%"></span>';
 return board+`<svg class="sample" viewBox="${view}" aria-hidden="true"><clipPath id="${id}"><path d="${path}" clip-rule="evenodd"/></clipPath><image width="480" height="${h}" style="filter:brightness(${light}) saturate(${sat}) contrast(${contrast})" href="images/${file}.webp" clip-path="url(#${id})"/></svg>`;
}

for(const d of document.querySelectorAll('dialog')){
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{
 if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom||e.clientY<r.top)d.close()}};
}
$('client').oninput=()=>$('client').setCustomValidity(/\p{L}/u.test($('client').value)?'':'Укажите имя');
$('tel').oninput=()=>$('tel').setCustomValidity(/^[+\d ().-]+$/.test($('tel').value)&&/^(?:7|8)?\d{10}$/.test($('tel').value.replace(/\D/g,''))?'':'Введите номер телефона с кодом города или оператора');
function bindOrder(getDetails, resetSelection){
$('lead').onsubmit=async e=>{
 e.preventDefault();
 if($('send').disabled)return;
 $('send').disabled=true;$('send').textContent='Отправляю…';$('error').hidden=true;
 const details=['Макет milovanova-chef',...getDetails(),$('date').value.split('-').reverse().join('.'),$('method').value].join(', ');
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
  resetSelection();
 }
});
}

// На узком экране меняем представление тех же карточек, сохраняя выбор и позицию.
function setupGallery(id){
 const gallery=$(id), picker=$('groupPicker'), tabs=[...$('occasions').children];
 const grid=[...gallery.children];
 enhanceGallery(gallery);
 const mobile=matchMedia('(max-width:700px)');
 const bar=picker.closest('.galleryTools');
 const first=()=>grid.find(t=>!t.hidden);
 function align(tile){
  if(!tile)return;
  const offset=tile.getBoundingClientRect().top-bar.offsetHeight-10;
  window.scrollBy({top:offset,behavior:'instant'});
 }
 function sync(){
  const index=tabs.findIndex(t=>t.getAttribute('aria-pressed')==='true');
  picker.selectedIndex=index;
  picker.options[index].text=tabs[index].textContent+' · '+grid.filter(t=>!t.hidden).length;
 }
 tabs.forEach((tab,i)=>{
  picker.add(new Option(tab.textContent,i));
  tab.addEventListener('click',sync);
 });
 sync();
 new MutationObserver(sync).observe($('occasions'),{attributes:true,attributeFilter:['aria-pressed'],subtree:true});
 picker.onchange=()=>{
  const pinned=bar.getBoundingClientRect().top<=1;
  tabs[picker.selectedIndex].click();
  if(pinned)align(first());
 };
 function resize(large){
  const pinned=bar.getBoundingClientRect().top<=1;
  const limit=bar.offsetHeight+20;
  const anchor=grid.find(t=>!t.hidden&&t.getBoundingClientRect().bottom>limit)||first();
  $('largeSize').setAttribute('aria-pressed',large);
  $('normalSize').setAttribute('aria-pressed',!large);
  gallery.classList.toggle('large',large);
  if(mobile.matches&&pinned)align(anchor);
 }
 $('normalSize').onclick=()=>resize(false);
 $('largeSize').onclick=()=>resize(true);
}

// Увеличение фрагмента фотографии. При смене ракурса снова показываем весь кадр.
function photoViewer(){
 const frame=$('frame'),dialog=$('photo'),button=$('magnify');
 let active=false,drag=null,x=50,y=50;
 const clamp=n=>Math.min(100,Math.max(0,n));
 function move(a,b){
  x=clamp(a);y=clamp(b);
  frame.style.setProperty('--origin',x+'% '+y+'%');
 }
 function zoom(on,a=50,b=50){
  active=on;drag=null;
  move(a,b);
  frame.classList.toggle('magnified',on);
  button.setAttribute('aria-pressed',on);
  button.setAttribute('aria-label',on?'Уменьшить фото':'Увеличить фото');
 }
 button.onclick=()=>zoom(!active);
 frame.onpointerdown=e=>{
  if(!dialog.classList.contains('design')||e.target.closest('button')||e.button!==0||!e.isPrimary)return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:x,b:y};
  frame.setPointerCapture(e.pointerId);
 };
 frame.onpointermove=e=>{
  if(!active||drag?.id!==e.pointerId)return;
  move(drag.a-(e.clientX-drag.x)*100/frame.clientWidth,drag.b-(e.clientY-drag.y)*100/frame.clientHeight);
 };
 frame.onpointercancel=()=>{drag=null};
 frame.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y,rect=frame.getBoundingClientRect();
  drag=null;
  if(Math.hypot(dx,dy)<8)zoom(!active,100*(e.clientX-rect.left)/rect.width,100*(e.clientY-rect.top)/rect.height);
  else if(!active&&!$('angles').hidden&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)$(dx<0?'angleNext':'angleBack').click();
 };
 frame.addEventListener('keydown',e=>{
  if(!active)return;
  const step={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,-15],ArrowDown:[0,15]}[e.key];
  if(step){e.preventDefault();e.stopPropagation();move(x+step[0],y+step[1])}
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();zoom(false)}
 });
 dialog.addEventListener('close',()=>zoom(false));
 return ()=>zoom(false);
}
const resetMagnifier=photoViewer();

$('classPhotos').onclick=()=>$('classes').showModal();
