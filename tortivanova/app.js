const flavors = {
  frambini: {name:'Фрамбини', caption:'Малина и шоколад', description:'Шоколадный донат-кейк с малиновой начинкой.'},
  dubai: {name:'Дубай', caption:'Шоколад и катаифи', description:'Шоколадный бисквит, мусс на молочном шоколаде и хрустящий слой катаифи.'}
};
const collection = [
  ['honey','Медовик','Медовые коржи, сметанно-сливочный крем и крем-чиз с белым шоколадом. На фото торт весом 4,3 кг.'],
  ['milka','Милка','Торт ко дню рождения Даши в красном оформлении. Вес этой работы — 1,9 кг.'],
  ['truffle','ПП-трюфели','Фундук и карамель в подарочной коробке.'],
  ['nuts9','Орешки, 9 штук','Набор в коробочке · 850 ₽'],
  ['nuts18','Орешки, 18 штук','Большой подарочный набор · 1 600 ₽']
];
const select = document.querySelector('#dessert');
const form = document.querySelector('form');
const statusText = document.querySelector('#status');
const submit = document.querySelector('.submit');
let flavor = 'frambini';
function flavorName(key){return 'Донат-кейк «'+flavors[key].name+'»'}
for(const name of ['Хочу обсудить заказ',...Object.keys(flavors).map(flavorName),...collection.map(item=>item[1])]){
  select.add(new Option(name,name));
}
function choose(name){
  select.value=name;
  document.querySelector('#order').scrollIntoView();
  select.focus({preventScroll:true});
}
for(const [image,name,description] of collection){
  const card=document.createElement('article');
  card.className='card';
  card.innerHTML='<img loading="lazy" src="img/'+image+'.webp" alt="'+name+'"><h3>'+name+'</h3><p>'+description+'</p><button class="pick" type="button" aria-label="Выбрать: '+name+'">Выбрать</button>';
  card.querySelector('button').onclick=()=>choose(name);
  document.querySelector('#cards').append(card);
}
for(const button of document.querySelectorAll('[data-flavor]')){
  button.onclick=()=>{
    flavor=button.dataset.flavor;
    const item=flavors[flavor];
    document.querySelector('#feature').src='img/'+flavor+'.webp';
    document.querySelector('#feature').alt='Разрез донат-кейка '+item.name+' на подставке в форме белого медведя';
    document.querySelector('#caption').textContent=item.caption;
    document.querySelector('#taste').textContent=item.description;
    document.querySelector('#choose').textContent='Выбрать «'+item.name+'»';
    document.querySelectorAll('[data-flavor]').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===button)));
  };
}
document.querySelector('#choose').onclick=()=>choose(flavorName(flavor));
form.addEventListener('input',event=>{event.target.setCustomValidity?.('');statusText.textContent=''});
const singleLine = value=>value.trim().replace(/\s+/g,' ');
form.onsubmit=async event=>{
  event.preventDefault();
  if(submit.disabled)return;
  const fields=form.elements;
  if(singleLine(fields.name.value).length<2)fields.name.setCustomValidity('Введите имя, минимум две буквы.');
  const phone=fields.phone.value.trim();
  if(!/^[+\d\s()\-]+$/.test(phone)||!/^\d{10,15}$/.test(phone.replace(/\D/g,'')))fields.phone.setCustomValidity('Введите номер из 10–15 цифр.');
  if(!form.reportValidity())return;
  const details=['Макет tortivanova', select.value];
  if(fields.date.value)details.push('Дата '+fields.date.value.split('-').reverse().join('.'));
  const payload={site:location.hostname,name:singleLine(fields.name.value),phone,details:details.join(', '),comment:singleLine(fields.comment.value),website:fields.website.value};
  submit.disabled=true;
  statusText.textContent='Отправляем заявку…';
  try{
    const response=await fetch('https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(30000)});
    if(!response.ok||!(await response.json()).ok)throw Error('delivery');
    form.reset();
    statusText.textContent='Спасибо, заявка принята!';
  }catch{statusText.textContent='Не удалось подтвердить отправку. Данные сохранены в форме. Можно повторить попытку или написать в группу Анны.'}
  finally{submit.disabled=false}
};
