'use strict';
const by=id=>document.getElementById(id);
let card, qty=1, editing, pendingPhoto, nonce, previewURL;
const money=x=>x.toLocaleString('ru-RU')+' ₽';
async function api(path,body) {
  const r=await fetch('api/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'});
  if(!r.ok) throw Object.assign(new Error(),{status:r.status});
  return r.json();
}
function message(e) {
  return ({400:'Проверь поля и формат фотографии.',401:'Войди с паролем мастера.',409:'Карточка изменилась. Обнови страницу перед повтором.',413:'Фотография слишком большая.',429:'Слишком много попыток. Попробуй позже.'})[e.status]||'Нет ответа от сервера. Попробуй ещё раз.';
}
function paint(){
  by('title').textContent=card.title;
  by('photo').src=card.photo?'api/photo/'+card.photo:'neva.svg';
  by('quantity').textContent=qty;
  by('price').textContent=money(card.price*qty);
  by('minus').disabled=qty<=1;
  by('plus').disabled=qty>=99;
}
for(const id of ['plus','minus']) by(id).onclick=()=>{qty+=id==='plus'?1:-1;nonce=null;paint()};
by('send').onclick=async()=>{
  by('send').disabled=true;
  by('minus').disabled=by('plus').disabled=true;
  try{
    nonce=nonce||crypto.randomUUID();
    let result=await api('lead',{base:card.rev,event:nonce,qty});
    by('info').textContent='Заявка №'+result.id+' сохранена. Проверь её в режиме мастера.';
    nonce=null;
  }catch(e){by('info').textContent=message(e)}
  finally{by('send').disabled=false;paint()}
};
function tab(inbox){
  by('editor').hidden=inbox;
  by('inbox').hidden=!inbox;
  by('edit').setAttribute('aria-pressed',String(!inbox));
  by('orders').setAttribute('aria-pressed',String(inbox));
  by('msg').textContent='';
}
function lock(){
  by('list').replaceChildren();by('inside').hidden=true;by('login').hidden=false;
  by('login').reset();by('login').elements.password.focus();
}
function resetEditor(){
  editing=card.rev; pendingPhoto=undefined;
  by('file').value='';by('name').value=card.title;by('rub').value=card.price;
  by('preview').src=by('photo').src;
}
function dateLabel(t){return new Date(t*1000).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'})}
function failure(e){
  if(e.status===401) lock();
  by('msg').textContent=message(e);
}
async function refresh(){
  try{
    const {items}=await api('inbox');
    by('list').replaceChildren();
    by('orders').textContent='Заявки ('+items.filter(x=>!x.done).length+')';
    if(!items.length) by('list').textContent='Заявок пока нет.';
    for(const entry of items){
      const row=document.createElement('article');
      const label=document.createElement('small');
      label.textContent='№'+entry.id+' · '+dateLabel(entry.created)+(entry.done?' · Обработана':' · Новая');
      const value=document.createElement('p');
      value.textContent=entry.title+' × '+entry.qty+' · '+money(entry.qty*entry.price);
      const mark=document.createElement('button');
      mark.className='link';mark.textContent=entry.done?'Вернуть в новые':'Отметить обработанной';
      mark.onclick=async()=>{try{await api('mark',{id:entry.id,done:!entry.done});await refresh()}catch(e){failure(e)}};
      row.append(label,value,mark);by('list').append(row);
    }
    return true;
  }catch(e){failure(e);return false}
}
async function unlock(){
  if(!await refresh()){if(!by('login').hidden)by('msg').textContent='';return}
  try{card=await api('card');paint()}catch(e){failure(e);return}
  by('login').hidden=true;by('inside').hidden=false;tab(false);resetEditor();
}
async function openMaster(){
  if(location.hash!=='#master')return;
  if(!by('panel').open)by('panel').showModal();
  by('msg').textContent='';
  by('inside').hidden=by('login').hidden=true;
  if(!card){by('msg').textContent='Карточка ещё загружается.';return}
  await unlock();
}
by('close').onclick=()=>by('panel').close();
by('panel').onclose=()=>{history.replaceState(null,'',location.pathname);by('login').reset();by('list').replaceChildren();if(previewURL)URL.revokeObjectURL(previewURL)};
by('login').onsubmit=async ev=>{
  ev.preventDefault();const pw=ev.target.elements.password.value;ev.target.reset();
  try{await api('login',{pw});await unlock()}catch(e){failure(e);if(e.status===401)by('msg').textContent='Неверный пароль'}
};
by('edit').onclick=()=>tab(false);
by('orders').onclick=()=>{tab(true);refresh()};
by('refresh').onclick=()=>refresh();
by('out').onclick=async()=>{try{await api('logout',{});lock();by('panel').close()}catch(e){failure(e)}};
by('file').onchange=()=>{
  const f=by('file').files[0];if(!f)return;
  by('msg').textContent='';
  if(f.size>2800000){by('msg').textContent='Выбери фото до 2,8 МБ.';by('file').value='';pendingPhoto=undefined;by('preview').src=by('photo').src;return}
  if(previewURL)URL.revokeObjectURL(previewURL);
  pendingPhoto=f;by('preview').src=previewURL=URL.createObjectURL(f);
};
by('reset').onclick=()=>{pendingPhoto=null;by('file').value='';by('preview').src='neva.svg'};
by('editor').onsubmit=async ev=>{
  ev.preventDefault();const submit=ev.target.querySelector('.major');submit.disabled=true;
  try{
    const payload={base:editing,title:by('name').value.trim(),price:Number(by('rub').value),reset:pendingPhoto===null};
    if(pendingPhoto)payload.image=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result.split(',')[1]);reader.onerror=fail;reader.readAsDataURL(pendingPhoto)});
    card=await api('save',payload);paint();resetEditor();by('msg').textContent='Изменения опубликованы.';
  }catch(e){failure(e)}finally{submit.disabled=false}
};
window.addEventListener('hashchange',()=>{if(location.hash==='#master')openMaster();else by('panel').close()});
api('card').then(x=>{card=x;paint();by('send').disabled=false;openMaster()}).catch(e=>{by('info').textContent=message(e);by('msg').textContent=message(e)});
