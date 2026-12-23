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
const demoHost=location.hostname==='demo.leontiweb.ru';
const draftKey='lw-draft:'+location.pathname;
let model,selection='',dirty=false;
function node(tag,text){const e=document.createElement(tag);if(text!=null)e.textContent=text;return e}
function action(text,fn){const b=node('button',text);b.type='button';b.className='link';b.onclick=fn;return b}
function active(){return card.items.find(x=>x.id===selection)||card}
function img(id){return id?'api/photo/'+id:'neva.svg'}
function publishView(data){
  card={...data,items:data.items.filter(i=>!i.hidden)};
  if(!card.items.some(i=>i.id===selection))selection='';
  document.documentElement.dataset.theme=card.theme;
  by('brand').textContent=card.brand; document.title=card.brand;
  document.querySelector('.series').textContent=card.series;
  document.querySelector('footer').textContent=card.footer;
  by('selectWrap').hidden=!card.items.length;
  by('choose').replaceChildren();
  for(const entry of [card,...card.items])by('choose').add(new Option((entry.category?entry.category+' · ':'')+entry.title,entry.id||''));
  by('choose').value=selection;
  by('choose').onchange=()=>{selection=by('choose').value;qty=1;nonce=null;paint()};
  by('buyer').hidden=by('buyer').disabled=card.demo;
  if(!card.demo){by('send').textContent='Отправить заявку';by('info').textContent=''}
  const more=by('more');more.replaceChildren();
  for(const id of card.gallery){const pic=node('img');pic.alt='Работа из галереи';pic.loading='lazy';pic.src=img(id);more.append(pic)}
  if(card.faq.length)more.append(node('h2','Вопросы и ответы'));
  for(const x of card.faq){const d=node('details');d.append(node('summary',x.label),node('p',x.text));more.append(d)}
  if(card.reviews.length)more.append(node('h2','Отзывы'));
  for(const x of card.reviews){const q=node('blockquote',x.text);q.append(node('p',x.label));more.append(q)}
  if(card.contact)more.append(node('h2','Контакты'),node('p',card.contact));
  more.hidden=!more.childElementCount;
  paint();
}
const fields={name:'title',rub:'price',brandField:'brand',series:'series',caption:'caption',category:'category',footer:'footer',contact:'contact',theme:'theme'};
function readForm(){for(const [id,k] of Object.entries(fields))model[k]=id==='rub'?Number(by(id).value):by(id).value.trim()}
function draft(){
  if(!model)return;
  readForm(); dirty=true;
  try{localStorage.setItem(draftKey,JSON.stringify(model))}catch{}
}
function clearDraft(){try{localStorage.removeItem(draftKey)}catch{} dirty=false}
by('editor').oninput=draft;
function targets(){
  const target=by('target'),value=target.value;
  target.replaceChildren(new Option('Главная работа','main'),new Option('Галерея','gallery'));
  model.items.forEach((v,i)=>target.add(new Option(v.title||'Товар '+(i+1),String(i))));
  if([...target.options].some(o=>o.value===value))target.value=value;
}
function list(k){
  const root=by(k);root.replaceChildren();
  model[k].forEach((item,index)=>{
    const row=node('article');
    const field=(title,key,n,kind='text')=>{
      const label=node('label',title), control=node(n>200?'textarea':'input');
      if(control.tagName==='INPUT')control.type=kind;
      if(kind==='checkbox'){control.checked=!!item[key];label.prepend(control)}
      else{control.value=item[key]||'';control.maxLength=n;label.append(control);control.required=!['caption','category'].includes(key)}
      if(kind==='number'){control.min=1;control.max=1000000;control.step=1}
      control.oninput=()=>{item[key]=kind==='checkbox'?control.checked:kind==='number'?Number(control.value):control.value;if(key==='title')targets()};
      row.append(label)
    };
    if(k==='items'){
      field('Товар '+(index+1),'title',65);field('Цена, ₽','price',7,'number');field('Описание','caption',450);field('Раздел','category',50);field('Временно скрыть','hidden',0,'checkbox');
      if(item.photo)row.append(action('Сбросить фото товара',()=>{item.photo=null;draft();list(k)}));
    }else if(k==='gallery'){
      const photo=node('img');photo.src=img(item);photo.alt='Фото '+(index+1);row.append(photo);
    }else{field(k==='faq'?'Вопрос':'Автор','label',100);field(k==='faq'?'Ответ':'Отзыв','text',700)}
    const change=move=>{
      if(k==='items'){by('target').value='main';by('target').onchange()}
      const group=model[k];group.splice(index,1);if(move)group.splice(index+move,0,item);
      draft();list(k);targets();
    };
    if(index)row.append(action('Выше',()=>change(-1)));
    if(index+1<model[k].length)row.append(action('Ниже',()=>change(1)));
    row.append(action('Удалить',()=>change(0)));root.append(row)
  })
}
for(const [id,k] of [['addItem','items'],['addFaq','faq'],['addReview','reviews']]){
  by(id).onclick=()=>{model[k].push(k==='items'?{title:'',price:100,hidden:false,photo:null}:{label:'',text:''});list(k);targets();draft();by(k).lastChild.querySelector('input').focus()}
}
by('target').onchange=()=>{
  pendingPhoto=undefined;by('file').value='';
  const v=by('target').value;by('reset').hidden=v!=='main';
  by('preview').src=img(v==='main'?model.photo:model.items[Number(v)]?.photo)
};
function editView(data,resume=false){
  editing=data.rev; model=structuredClone(data);
  if(resume){
    try{
      const cached=JSON.parse(localStorage.getItem(draftKey));
      if(cached?.rev===editing && confirm('Продолжить работу с черновиком? Фотографию нужно будет выбрать заново.'))model=cached;else clearDraft()
    }catch{}
  }
  for(const [id,k] of Object.entries(fields))by(id).value=model[k];
  for(const k of ['items','faq','reviews','gallery'])list(k);
  targets();by('target').value='main';by('target').onchange();
  by('versions').replaceChildren();
  for(const v of data.history.slice(1)){
    by('versions').append(action('№'+v.rev+' · '+dateLabel(v.created)+' · '+v.title,async()=>{
      if(!confirm('Вернуть эту версию сайта? Текущая публикация останется в истории.'))return;
      try{const x=await api('restore',{rev:v.rev,base:editing});clearDraft();publishView(x);editView(x);by('msg').textContent='Версия восстановлена.'}catch(e){failure(e)}
    }))
  }
  if(data.history.length<2)by('versions').textContent='Здесь появятся предыдущие публикации.'
}
if(demoHost){by('enter').href='https://leonti.naumov.fvds.ru/pilot/#master';by('login').remove()}

function paint(){
  const product=active();
  document.querySelector('.caption').textContent=product.caption;
  by('photo').alt=product.title;
  by('title').textContent=product.title;
  by('photo').src=img(product.photo);
  by('quantity').textContent=qty;
  by('price').textContent=money(product.price*qty);
  by('minus').disabled=qty<=1;
  by('plus').disabled=qty>=99;
}
for(const id of ['plus','minus']) by(id).onclick=()=>{qty+=id==='plus'?1:-1;nonce=null;paint()};
by('request').onsubmit=async ev=>{ev.preventDefault();
  by('send').disabled=true;
  by('choose').disabled=by('minus').disabled=by('plus').disabled=true;
  try{
    nonce=nonce||crypto.randomUUID();
    let result=await api('lead',{base:card.rev,event:nonce,qty,item:selection,...Object.fromEntries(new FormData(ev.target))});
    by('info').textContent='Заявка №'+result.id+(card.demo?' сохранена. Проверь её в режиме мастера.':' принята. Мы свяжемся с вами.');
    nonce=null;
  }catch(e){by('info').textContent=message(e)}
  finally{by('choose').disabled=by('send').disabled=false;paint()}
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
function dateLabel(t){return new Date(t*1000).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'})}
function failure(e){
  if(e.status===401) lock();
  by('msg').textContent=message(e);
}
async function refresh(){
  try{
    const {items,delivery=[]}=await api('inbox');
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
      row.append(label,value);
      for(const field of ['name','phone','details'])if(entry[field])row.append(node('p',entry[field]));
      for(const d of delivery.filter(x=>x.lead===entry.id))row.append(node('p',(d.channel==='vk'?'ВК':'MAX')+' · '+(d.delivered?'Отправлено':d.attempts>=8?'Не доставлено':'Ожидает отправки')));
      row.append(mark);by('list').append(row);
    }
    return true;
  }catch(e){failure(e);return false}
}
async function unlock(){
  if(!await refresh()){if(!by('login').hidden)by('msg').textContent='';return}
  let latest;try{latest=await api('editor');publishView(latest)}catch(e){failure(e);return}
  by('login').hidden=true;by('inside').hidden=false;tab(false);editView(latest,true);
}
async function openMaster(){
  if(demoHost||location.hash!=='#master')return;
  if(!by('panel').open)by('panel').showModal();
  by('msg').textContent='';
  by('inside').hidden=by('login').hidden=true;
  if(!card){by('msg').textContent='Карточка ещё загружается.';return}
  await unlock();
}
by('close').onclick=()=>by('panel').close();
by('panel').onclose=()=>{if(demoHost)return;history.replaceState(null,'',location.pathname);by('login').reset();by('list').replaceChildren();if(previewURL)URL.revokeObjectURL(previewURL)};
if(!demoHost)by('login').onsubmit=async ev=>{
  ev.preventDefault();const pw=ev.target.elements.password.value;ev.target.reset();
  try{await api('login',{pw});await unlock()}catch(e){failure(e);if(e.status===401)by('msg').textContent='Неверный пароль'}
};
by('edit').onclick=()=>tab(false);
by('orders').onclick=()=>{tab(true);refresh()};
by('refresh').onclick=()=>refresh();
by('out').onclick=async()=>{try{await api('logout',{});clearDraft();lock();by('panel').close();by('editor').reset();model=null}catch(e){failure(e)}};
by('file').onchange=()=>{
  const f=by('file').files[0];if(!f)return;
  by('msg').textContent='';
  if(f.size>2800000){by('msg').textContent='Выбери фото до 2,8 МБ.';by('file').value='';pendingPhoto=undefined;by('target').onchange();return}
  if(previewURL)URL.revokeObjectURL(previewURL);
  pendingPhoto=f;by('preview').src=previewURL=URL.createObjectURL(f);
};
by('reset').onclick=()=>{pendingPhoto=null;by('file').value='';by('preview').src='neva.svg'};
by('editor').onsubmit=async ev=>{
  ev.preventDefault();const submit=ev.target.querySelector('.major');submit.disabled=true;
  try{
    readForm();
    const target=by('target').value;
    const payload={base:editing,title:model.title,price:model.price,page:model,target:/^\d+$/.test(target)?Number(target):target,reset:pendingPhoto===null};
    if(pendingPhoto)payload.image=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result.split(',')[1]);reader.onerror=fail;reader.readAsDataURL(pendingPhoto)});
    const next=await api('save',payload);clearDraft();publishView(next);editView(next);by('msg').textContent='Изменения опубликованы.';
  }catch(e){failure(e)}finally{submit.disabled=false}
};
window.addEventListener('hashchange',()=>{if(location.hash==='#master')openMaster();else by('panel').close()});
api('card').then(x=>{publishView(x);by('send').disabled=false;openMaster()}).catch(e=>{by('info').textContent=message(e);by('msg').textContent=message(e)});
