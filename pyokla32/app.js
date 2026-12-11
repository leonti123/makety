const leadUrl = 'https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec';
const state = {size:'600 г',price:950,flavor:'Красный бархат с малиновым конфи',bentoActive:false,items:[]};
const seasonal = new Map();
const $ = s => document.querySelector(s);
const bentoLine = () => {const note=$('#inscription').value.trim().replace(/\s*\n\s*/g,'; ');return `Бенто ${state.size}, ${state.flavor}, ${state.price} ₽`+(note?`, надпись: ${note}`:'')};
const allItems = () => [...(state.bentoActive?[bentoLine()]:[]),...state.items,...[...seasonal.values()].map(item=>item.line)];
function render(){
  $('#resultText').textContent = `${state.size} · ${state.flavor}`;
  $('#resultPrice').textContent = `${state.price.toLocaleString('ru-RU')} ₽`;
  const items=allItems();
  $('#selectedItems').textContent = items.length ? items.join('\n') : 'Пока ничего не выбрано';
  const total=[...seasonal.values()].reduce((sum,item)=>sum+item.price,0);
  $('#seasonalCount').textContent = seasonal.size ? `${seasonal.size} ${seasonal.size===1?'пирожное':'пирожных'} · ${total.toLocaleString('ru-RU')} ₽` : 'Пока ничего не выбрано';
}
function pickIn(group, button){group.querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b===button));}
$('#sizeChoices').addEventListener('click',e=>{const b=e.target.closest('button[data-size]');if(!b)return;pickIn($('#sizeChoices'),b);state.size=b.dataset.size;state.price=Number(b.dataset.price);state.bentoActive=true;render()});
$('#flavorChoices').addEventListener('click',e=>{const b=e.target.closest('button[data-flavor]');if(!b)return;pickIn($('#flavorChoices'),b);state.flavor=b.dataset.flavor;state.bentoActive=true;render()});
$('#inscription').addEventListener('input',()=>{state.bentoActive=true;render()});
$('#addBento').addEventListener('click',()=>{state.bentoActive=true;render();$('#order').scrollIntoView({behavior:'smooth'})});
document.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{const name=b.dataset.pick;if(!state.items.includes(name))state.items.push(name);render();$('#order').scrollIntoView({behavior:'smooth'})}));
document.querySelectorAll('[data-seasonal-name]').forEach(b=>b.addEventListener('click',()=>{const name=b.dataset.seasonalName;const chosen=seasonal.has(name);if(chosen)seasonal.delete(name);else seasonal.set(name,{line:`Новогоднее пирожное «${name}» — ${b.dataset.seasonalPrice} ₽`,price:Number(b.dataset.seasonalPrice)});b.setAttribute('aria-pressed',String(!chosen));b.querySelector('strong').textContent=chosen?'Добавить +':'Убрать −';render()}));
document.querySelectorAll('[data-flavor-pick]').forEach(b=>b.addEventListener('click',()=>{const option=[...document.querySelectorAll('#flavorChoices button')].find(x=>x.dataset.flavor===b.dataset.flavorPick);option?.click();$('#bento').scrollIntoView({behavior:'smooth'})}));
const menu=$('#menuToggle');menu.addEventListener('click',()=>{let open=$('.nav').classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню')});document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{$('.nav').classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const form=$('#leadForm');form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;const btn=$('#submitBtn');btn.disabled=true;btn.textContent='Отправляем...';$('#fallback').hidden=true;const clean=s=>String(s||'').trim().replace(/\s*\n\s*/g,'; ');let details=['Макет pyokla32',...allItems(),form.elements.date.value?`Дата: ${form.elements.date.value}`:''].filter(Boolean).join(', ');let ok=false;try{const res=await fetch(leadUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},signal:AbortSignal.timeout(20000),body:JSON.stringify({site:location.hostname,name:clean(form.elements.name.value),phone:clean(form.elements.phone.value),details,comment:clean(form.elements.comment.value),website:form.elements.website.value})});ok=(await res.json()).ok===true}catch(err){}btn.disabled=false;btn.textContent='Отправить заявку ↗';if(ok){btn.hidden=true;$('#sent').hidden=false}else $('#fallback').hidden=false});
render();
