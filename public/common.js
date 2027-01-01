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
 'market-berry':[85,53,14],'market-chocolate':[89,76,7],
 108:[86,55,5,-2.5],133:[73,37,5,0],131:[90,56],30:[94,27],81:[72,39,5,-2],
 56:[86,48],20:[84,61],26:[70,24,5],77:[75,39,6],88:[87,47],82:[86,55],
 105:[90,53,6],111:[71,38,5],115:[90,60],135:[85,59,5,-3],129:[86,50],
 47:[82,49],48:[79,39,5,2],78:[71,37,5],136:[83,47],95:[86,53],141:[88,58],
 128:[80,48],18:[82,28,5],24:[77,42,5,-2]
};
// Коррекция экспозиции, насыщенности и контраста при показе работ из разных съёмок.
const daylight={
 108:[1.1,1.05,1.025],30:[1.045,1,1.02],50:[1,1.03,1.05],52:[1.01,1.12,1.14],
 20:[1.09,.94,1.04],26:[1.105,1,1.03],82:[1.1,1.02,1.07],93:[1.03,.96,1.02],
 125:[1.09,.98],115:[1.14,1.03,1.04],129:[1.12,1.09,1.09],111:[1.12,1.06,1.05],
 95:[1.09,1,1.05],89:[1.1,.98,1.04],135:[1.1,1.05,1.05],18:[1.1,1.04,1.04]
};
function plate(file,[h,view,brightness,path],id,base){
 const n=file.startsWith('work-')?Number(file.slice(5)):0;
 if(n&&/^(cake(?:Quick)?|cut)\d+$/.test(id))file="preview/"+file;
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
