'use strict';
const $=id=>document.getElementById(id);
const clean=s=>s.trim().replace(/\s+/g,' ');
const url='https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec';
$('laceRing').innerHTML=Array.from({length:36},(_,i)=>'<use href="#lace" transform="rotate('+10*i+' 400 400)"/>').join('');
function menu(show){$('menu').setAttribute('aria-expanded',show);$('links').classList.toggle('open',show)}
$('menu').onclick=()=>menu(!$('links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function plate(file,[h,view,brightness,path],id){
 return `<svg viewBox="0 0 800 800" aria-hidden="true" class="paper"><circle cx="400" cy="400" r="355" fill="#fffcf3"/><use href="#laceRing"/><circle cx="400" cy="400" r="329" fill="url(#shade)" stroke-dasharray="5 9" stroke="#dcadb2" stroke-width="3"/></svg>
 <svg class="sample" viewBox="${view}" aria-hidden="true"><clipPath id="${id}"><path d="${path}" clip-rule="evenodd"/></clipPath><image width="480" height="${h}" style="filter:brightness(${brightness}) saturate(1.09)" href="images/${file}.webp" clip-path="url(#${id})"/></svg>`;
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
