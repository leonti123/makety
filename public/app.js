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
const texts={send:'Кнопка заявки',select:'Выбор работы',faq:'Заголовок вопросов',reviews:'Заголовок отзывов',contact:'Заголовок контактов',info:'Подпись под кнопкой'};
const blocks={gallery:'Галерея',faq:'Вопросы',reviews:'Отзывы',contact:'Контакты',footer:'Подвал'};
let previews=[],shots=[],processing=false,inline=false,baseline,clockId;
function previewShots(){
  previews.forEach(src=>URL.revokeObjectURL(src));previews=[];by('photos').replaceChildren();nonce=null;
  shots.forEach((src,i)=>{
    const b=node('button'),im=node('img');im.alt='Фото '+(i+1);const binary=Uint8Array.from(atob(src.split(',')[1]),x=>x.charCodeAt(0));
    im.src=URL.createObjectURL(new Blob([binary],{type:'image/jpeg'}));previews.push(im.src);b.type='button';
    b.setAttribute('aria-label','Удалить фото '+(i+1));b.append(im,node('span','×'));
    b.onclick=()=>{shots.splice(i,1);previewShots()};by('photos').append(b)
  })
}
async function reducePhoto(file){
  if(!['image/jpeg','image/webp','image/png'].includes(file.type)||file.size>15000000)throw Error();
  const im=await createImageBitmap(file,{imageOrientation:'from-image'});
  try{
    const c=document.createElement('canvas'),ratio=Math.min(1,1280/Math.max(im.width,im.height));
    c.width=Math.max(1,Math.round(im.width*ratio));c.height=Math.max(1,Math.round(im.height*ratio));
    const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);
    for(const q of [.84,.72,.56,.4]){
      const src=c.toDataURL('image/jpeg',q);if(src.length<1120000)return src;
    }
    throw Error()
  }finally{im.close()}
}
by('files').onchange=async e=>{
  const files=[...e.target.files];e.target.value='';
  if(shots.length+files.length>3){by('info').textContent='Можно приложить до трёх фотографий.';return}
  processing=true;by('files').disabled=by('send').disabled=true;
  try{
    for(const f of files){shots.push(await reducePhoto(f));previewShots()}
    by('info').textContent='Проверь фото перед отправкой.'
  }catch{by('info').textContent='Выбери JPG, PNG или WebP до 15 МБ.'}
  finally{processing=false;by('files').disabled=false;by('send').disabled=!card}
};
function applyTheme(){
  clearInterval(clockId);
  const s=card.schedule||{},date=Date.now(),until=Date.parse(s.end+'T23:59:59+03:00');
  const on=date>=Date.parse(s.start+'T00:00:00+03:00')&&date<=until;
  document.documentElement.dataset.theme=on?s.theme:card.theme;
  document.documentElement.dataset.font=card.font||'classic';
  const notice=by('notice');
  function tick(){
    const left=until-Date.now();
    if(on&&left<0){applyTheme();return}
    const timer=on&&s.countdown?'Осталось '+Math.floor(left/86400000)+' дн. '+Math.floor(left/3600000)%24+' ч. '+Math.floor(left/60000)%60+' мин.':'';
    notice.textContent=[(on&&s.message)||card.banner,timer].filter(Boolean).join(' · ');
    notice.hidden=!notice.textContent
  }
  tick();if(on&&s.countdown)clockId=setInterval(tick,30000)
}
function updateVariants(){
  const v=by('variant'),list=active().variants||[];
  v.replaceChildren(new Option('Основной · '+money(active().price),''));
  list.forEach((x,i)=>v.add(new Option(x.label+' · '+money(x.price),String(i))));
  by('variantWrap').hidden=!list.length;
}
by('variant').onchange=()=>{nonce=null;paint()};
function optionsEditor(root,owner){
  root.replaceChildren();
  owner.variants??=[];
  owner.variants.forEach((x,i)=>{
    const row=node('div'),label=node('input'),price=node('input');row.className='optionline';
    label.required=true;label.placeholder='Размер или форма';label.maxLength=80;label.value=x.label;label.setAttribute('aria-label','Вариант '+(i+1));
    price.type='number';price.required=true;price.min=1;price.max=1000000;price.value=x.price;price.setAttribute('aria-label','Цена варианта '+(i+1));
    label.oninput=()=>x.label=label.value;price.oninput=()=>x.price=Number(price.value);
    const remove=action('×',()=>{owner.variants.splice(i,1);optionsEditor(root,owner);draft()});remove.setAttribute('aria-label','Удалить вариант '+(i+1));
    row.append(label,price,remove);root.append(row)
  });
  root.append(action('Добавить вариант',()=>{owner.variants.push({label:'',price:owner.price||100});optionsEditor(root,owner);draft();root.lastChild.previousSibling.firstChild.focus()}))
}
function categoryControls(){
  const box=by('categories');box.replaceChildren();
  for(const name of new Set(model.items.map(i=>i.category).filter(Boolean))){
    const items=model.items.filter(i=>i.category===name),hidden=items.every(i=>i.hidden);
    box.append(action((hidden?'Показать раздел «':'Скрыть раздел «')+name+'»',()=>{
      items.forEach(item=>item.hidden=!hidden);list('items');categoryControls();draft()
    }))
  }
}
function dataControls(){
  categoryControls();const s=model.schedule||{};
  by('timed').checked=!!s.start;by('dates').disabled=!s.start;
  by('start').value=s.start||'';by('end').value=s.end||'';by('special').value=s.theme||'winter';
  by('countdown').checked=!!s.countdown;by('holiday').value=s.message||'';
  by('sectionFields').replaceChildren();by('labelFields').replaceChildren();
  for(const [k,v] of Object.entries(blocks)){
    const label=node('label','Показывать раздел «'+v+'»'),input=node('input');
    input.type='checkbox';input.id='show-'+k;input.checked=!model.sections?.includes(k);label.prepend(input);by('sectionFields').append(label)
  }
  for(const [k,v] of Object.entries(texts)){
    const label=node('label',v),input=node('input');input.maxLength=90;input.id='txt-'+k;input.value=model.labels?.[k]||'';label.append(input);by('labelFields').append(label)
  }
  optionsEditor(by('variants'),model)
}
by('timed').oninput=()=>{by('dates').disabled=!by('timed').checked};
function moreData(){
  model.schedule=by('timed').checked?{start:by('start').value,end:by('end').value,theme:by('special').value,message:by('holiday').value,countdown:by('countdown').checked}:{};
  model.sections=Object.keys(blocks).filter(k=>!by('show-'+k).checked);
  model.labels=Object.fromEntries(Object.keys(texts).map(k=>[k,by('txt-'+k).value.trim()]))
}
function editable(el,key,placeholder,max,object=model){
  el.contentEditable='plaintext-only';el.dataset.placeholder=placeholder;
  el.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();el.blur()}};
  el.oninput=()=>{
    const value=el.textContent.replace(/\s+/g,' ').slice(0,max);
    if(el.textContent.length>max)el.textContent=value;
    object[key]=value.trim();
    const id=Object.keys(fields).find(f=>fields[f]===key);
    if(id&&object===model)by(id).value=value;
    if(object===model.labels)by('txt-'+key).value=value;
    draft()
  };
}
by('inlineOpen').onclick=()=>{
  readForm();baseline=card;selection='';inline=true;
  publishView(model);by('panel').close();by('inlineBar').hidden=false;
  by('inlinePhoto').hidden=false;
  if(pendingPhoto&&by('target').value==='main')by('photo').src=by('preview').src;
  by('price').textContent=String(model.price);
  by('price').contentEditable='plaintext-only';
  by('price').inputMode='numeric';
  by('price').oninput=()=>{
    by('rub').value=by('price').textContent.replace(/[^0-9]/g,'').slice(0,7);draft()
  };
  by('price').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}};
  by('quantity').textContent='Цена за штуку, ₽';
  by('inlinePhoto').onclick=()=>{
    if(by('target').value!=='main'&&pendingPhoto&&!confirm('Заменить выбранное фото?'))return;
    by('target').value='main';by('file').click()
  };
  document.body.classList.add('direct');
  for(const id of ['enter','request','selectWrap','variantWrap','plus','minus','info'])by(id).hidden=true;
  for(const [sel,key,help,n] of [['#brand','brand','Название сайта',60],['#title','title','Главная работа',65],['.caption','caption','Описание',450],['.series','series','Подзаголовок',110],['footer','footer','Подвал',250]])editable(document.querySelector(sel),key,help,n);
  for(const el of document.querySelectorAll('#more [data-key]')){
    const {key,index,field}=el.dataset;
    if(field)editable(el,field,field==='text'?'Текст':'Заголовок',field==='text'?700:100,model[key][Number(index)]);
    else if(key==='contactText')editable(el,'contact','Контакты',180);
    else editable(el,key,'Заголовок',90,model.labels)
  }
  window.scrollTo(0,0)
};
function endInline(save){
  for(const el of document.querySelectorAll('[contenteditable]')){el.removeAttribute('contenteditable');el.oninput=el.onkeydown=null}
  for(const id of ['enter','request','plus','minus','info'])by(id).hidden=false;
  document.body.classList.remove('direct');by('inlinePhoto').hidden=true;inline=false;by('inlineBar').hidden=true;publishView(baseline);
  list('faq');list('reviews');by('panel').showModal();tab(false);
  if(save)by('editor').requestSubmit()
}
by('leaveInline').onclick=()=>endInline(false);
by('applyInline').onclick=()=>endInline(true);
by('changePassword').onsubmit=async ev=>{
  ev.preventDefault();const f=ev.target, b=Object.fromEntries(new FormData(f));f.reset();
  if(b.next!==b.repeat||b.next===b.current){by('msg').textContent='Проверь повтор и выбери другой пароль.';return}
  try{await api('password',{current:b.current,next:b.next});clearDraft();lock();model=null;by('msg').textContent='Пароль изменён. Войди заново.'}
  catch(e){if(e.status===403)by('msg').textContent='Проверь текущий пароль.';else failure(e)}
};

function publishView(data){
  card={...data,items:data.items.filter(i=>!i.hidden)};
  if(!card.items.some(i=>i.id===selection))selection='';
  const hidden=card.sections||[], labels=card.labels||{};
  applyTheme();updateVariants();
  by('send').textContent=labels.send||(card.demo?'Отправить тестовую заявку':'Отправить заявку');
  by('info').textContent=labels.info||(card.demo?'Это пробный заказ. Оплаты и доставки нет.':'');
  by('selectWrap').firstChild.textContent=labels.select||'Выберите работу';
  document.querySelector('footer').hidden=hidden.includes('footer');
  by('brand').textContent=card.brand; document.title=card.brand;
  document.querySelector('.series').textContent=card.series;
  document.querySelector('footer').textContent=card.footer;
  by('selectWrap').hidden=!card.items.length;
  by('choose').replaceChildren();
  for(const entry of [card,...card.items])by('choose').add(new Option((entry.category?entry.category+' · ':'')+entry.title,entry.id||''));
  by('choose').value=selection;
  by('choose').onchange=()=>{selection=by('choose').value;qty=1;nonce=null;updateVariants();paint()};
  by('buyer').hidden=by('buyer').disabled=card.demo;

  const more=by('more');more.replaceChildren();
  function heading(key,title){const h=node('h2',labels[key]||title);h.dataset.key=key;more.append(h)}
  if(!hidden.includes('gallery'))for(const id of card.gallery){const pic=node('img');pic.alt='Работа из галереи';pic.loading='lazy';pic.src=img(id);more.append(pic)}
  for(const k of ['faq','reviews']){
    if(hidden.includes(k)||!card[k].length)continue;
    heading(k,k==='faq'?'Вопросы и ответы':'Отзывы');
    card[k].forEach((x,i)=>{
      const row=node(k==='faq'?'details':'blockquote');
      for(const field of (k==='faq'?['label','text']:['text','label'])){
        const el=node(k==='faq'&&field==='label'?'summary':'p',x[field]);
        Object.assign(el.dataset,{key:k,index:i,field});row.append(el)
      }
      more.append(row)
    })
  }
  if(card.contact&&!hidden.includes('contact')){heading('contact','Контакты');const el=node('p',card.contact);el.dataset.key='contactText';more.append(el)}
  more.hidden=!more.childElementCount;
  paint();
}
const fields={banner:'banner',font:'font',name:'title',rub:'price',brandField:'brand',series:'series',caption:'caption',category:'category',footer:'footer',contact:'contact',theme:'theme'};
function readForm(){moreData();for(const [id,k] of Object.entries(fields))model[k]=id==='rub'?Number(by(id).value):by(id).value.trim()}
function draft(){
  if(!model)return;
  readForm(); dirty=true;
  try{localStorage.setItem(draftKey,JSON.stringify(model))}catch{}
}
function clearDraft(){try{localStorage.removeItem(draftKey)}catch{} dirty=false}
by('editor').oninput=draft;
by('editor').addEventListener('invalid',e=>{const box=e.target.closest('details');if(box)box.open=true},true);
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
      control.oninput=()=>{item[key]=kind==='checkbox'?control.checked:kind==='number'?Number(control.value):control.value;if(key==='title')targets();if(key==='category'||key==='hidden')categoryControls()};
      row.append(label)
    };
    if(k==='items'){
      field('Товар '+(index+1),'title',65);field('Цена, ₽','price',7,'number');field('Описание','caption',450);field('Раздел','category',50);field('Временно скрыть','hidden',0,'checkbox');
      const choices=node('div');optionsEditor(choices,item);row.append(choices);
      if(item.photo)row.append(action('Сбросить фото товара',()=>{item.photo=null;draft();list(k)}));
    }else if(k==='gallery'){
      const photo=node('img');photo.src=img(item);photo.alt='Фото '+(index+1);row.append(photo);
    }else{field(k==='faq'?'Вопрос':'Автор','label',100);field(k==='faq'?'Ответ':'Отзыв','text',700)}
    const change=move=>{
      if(k==='items'){by('target').value='main';by('target').onchange()}
      const group=model[k];group.splice(index,1);if(move)group.splice(index+move,0,item);
      draft();list(k);targets();categoryControls();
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
  dataControls();for(const k of ['items','faq','reviews','gallery'])list(k);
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
  by('price').textContent=money((product.variants?.[by('variant').value]?.price??product.price)*qty);
  by('minus').disabled=qty<=1;
  by('plus').disabled=qty>=99;
}
for(const id of ['plus','minus']) by(id).onclick=()=>{qty+=id==='plus'?1:-1;nonce=null;paint()};
by('request').oninput=()=>{nonce=null};
by('request').onsubmit=async ev=>{ev.preventDefault();if(processing||inline)return;
  by('variant').disabled=by('files').disabled=by('send').disabled=true;
  by('choose').disabled=by('minus').disabled=by('plus').disabled=true;
  try{
    nonce=nonce||crypto.randomUUID();
    let result=await api('lead',{base:card.rev,event:nonce,qty,item:selection,variant:by('variant').value===''?null:Number(by('variant').value),images:shots.map(src=>src.split(',')[1]),...Object.fromEntries(new FormData(ev.target))});
    by('info').textContent='Заявка №'+result.id+(card.demo?' сохранена. Проверь её в режиме мастера.':' принята. Мы свяжемся с вами.');
    shots=[];previewShots();
  }catch(e){by('info').textContent=message(e)}
  finally{by('variant').disabled=by('files').disabled=by('choose').disabled=by('send').disabled=false;paint()}
};
function tab(inbox){
  by('access').hidden=by('editor').hidden=inbox;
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
      for(let i=0;i<entry.images;i++){
        const a=node('a'),pic=node('img');pic.src=a.href='api/order-image/'+entry.id+'/'+i;
        a.target='_blank';a.rel='noopener';pic.alt='Фото к заявке '+entry.id;pic.className='orderPic';pic.loading='lazy';a.append(pic);row.append(a)
      }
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
  if(inline||demoHost||location.hash!=='#master')return;
  if(!by('panel').open)by('panel').showModal();
  by('msg').textContent='';
  by('inside').hidden=by('login').hidden=true;
  if(!card){by('msg').textContent='Карточка ещё загружается.';return}
  await unlock();
}
by('close').onclick=()=>by('panel').close();
by('panel').onclose=()=>{if(demoHost)return;by('changePassword').reset();history.replaceState(null,'',location.pathname);by('login').reset();by('list').replaceChildren();if(!inline&&previewURL)URL.revokeObjectURL(previewURL)};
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
  if(f.size>2800000){if(inline)alert('Выбери фото до 2,8 МБ.');by('msg').textContent='Выбери фото до 2,8 МБ.';by('file').value='';pendingPhoto=undefined;by('target').onchange();return}
  if(previewURL)URL.revokeObjectURL(previewURL);
  pendingPhoto=f;by('preview').src=previewURL=URL.createObjectURL(f);if(inline)by('photo').src=previewURL;
};
by('reset').onclick=()=>{pendingPhoto=null;by('file').value='';by('preview').src='neva.svg'};
by('editor').onsubmit=async ev=>{
  ev.preventDefault();const submit=ev.target.querySelector('.major');submit.disabled=true;
  try{
    readForm();
    if(model.schedule.start>model.schedule.end){by('msg').textContent='Проверь даты праздника.';return}
    const target=by('target').value;
    const payload={base:editing,title:model.title,price:model.price,page:model,target:/^\d+$/.test(target)?Number(target):target,reset:pendingPhoto===null};
    if(pendingPhoto)payload.image=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result.split(',')[1]);reader.onerror=fail;reader.readAsDataURL(pendingPhoto)});
    const next=await api('save',payload);clearDraft();publishView(next);editView(next);by('msg').textContent='Изменения опубликованы.';
  }catch(e){failure(e)}finally{submit.disabled=false}
};
window.addEventListener('hashchange',()=>{if(location.hash==='#master')openMaster();else by('panel').close()});
api('card').then(x=>{publishView(x);by('send').disabled=false;openMaster()}).catch(e=>{by('info').textContent=message(e);by('msg').textContent=message(e)});
