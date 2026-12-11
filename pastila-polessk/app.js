const LEAD_URL = 'https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec';
const products = [
  {id:'berry', title:'Ягодная белёвка', category:'Пастила', price:'250 ₽', portion:'Вес порции уточню при заказе.', text:'Мягкая слоистая пастила из яблочно-ягодного пюре и пастеризованного белка. Ирина собирает её слоями и сушит около десяти часов. Без добавления сахара.'},
  {id:'duet', title:'Душевный дуэт', category:'Наборы', price:'900 ₽', text:'Несколько кусочков белёвской пастилы и авторский чайный сбор в одной коробке. Пастила из взбитого яблочного пюре, пастеризованного белка и ягод.'},
  {id:'rolls', title:'Безупречная пастила', category:'Наборы', price:'1 900 ₽', text:'Коробка фруктово-ягодной пастилы, свёрнутой в разноцветные рулетики. Набор для тех, кому хочется за одним чаепитием попробовать разные сочетания фруктов и ягод.'},
  {id:'classic', title:'Полесская белёвочка', category:'Пастила', price:'200 ₽ за 100 г', text:'Воздушная пастила из пюре печёных яблок и взбитого пастеризованного белка. Ирина готовит её без добавления сахара и рекомендует к чаю или кофе.'},
  {id:'mufty', title:'Весенние муфтики', category:'Пастила', price:'400 ₽', text:'Хрустящая заварная пастила из яблок, ягод и белка. Маленькие разноцветные муфтики упакованы в коробочку с прозрачным окошком.'},
  {id:'smokva', title:'Смочный презент', category:'Наборы', price:'600 ₽', text:'200 г мармеладной смоквы в коробке с окошком. Смоква напоминает плотный фруктовый мармелад. Размер коробки 11 × 11 см.'},
  {id:'gift', title:'Вот это подарок!', category:'Наборы', price:'2 400 ₽', text:'950 г мягкой белёвской пастилы в подарочной коробке. Основа из печёных яблок и пастеризованного белка. Возможны добавки ягод, цедры, ванили, какао или корицы.'},
  {id:'big', title:'Великан', category:'Наборы', price:'5 000 ₽', text:'Большая коробка с маленькими наборами внутри. Ирина собирает ассорти из пастилы, смоквы, мармелада, фруктовых чипсов, козинаков и авторского чая. Состав уточняется при заказе.'}
];
const gifts = {
  rolls: {
    image: 'roll-box', alt: 'Открытая коробка с розочками из фруктовой и ягодной пастилы',
    description: 'Сворачиваю тонкие фруктовые и ягодные пласты в маленькие розы. В одной коробке можно попробовать сразу несколько вкусов.'
  },
  duet: {
    image: 'duet', alt: 'Кусочки белёвки и пакетик авторского чая в коробке с жёлтой лентой',
    description: 'К нескольким кусочкам белёвской пастилы кладу пакетик своего чайного сбора. Остаётся только заварить чай.'
  }
};
const flavors = ['Малина','Клубника','Смородина','Черника','Ежевика'];
const get = id => document.getElementById(id);
const form = get('lead');
const dialog = get('detail');
const fields = form.elements;
const noPreference = 'Подобрать с Ириной';
let current;
fields.product.options[0].value = 'Помогите выбрать';
for (const p of products) fields.product.add(new Option(p.title,p.title));
for (const name of [noPreference,...flavors]) fields.flavor.add(new Option(name,name));
for (const flavor of flavors) {
  const label = document.createElement('label');
  label.className = 'berry-option';
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'berry';
  radio.value = flavor;
  label.append(radio,flavor);
  get('berries').querySelector('div').append(label);
}
function syncFlavor() {
  get('flavor-row').hidden = fields.product.value !== products[0].title;
  if (get('flavor-row').hidden) fields.flavor.value = noPreference;
  const selected = products.find(p => p.title === fields.product.value);
  const price = get('selection-price');
  price.hidden = !selected;
  price.textContent = selected ? [selected.price, selected.portion].filter(Boolean).join(' · ') : '';
}
fields.product.addEventListener('change',syncFlavor);
function openProduct(p) {
  current = p;
  get('d-title').textContent = p.title;
  get('d-cat').textContent = p.category;
  get('d-price').textContent = p.price;
  get('d-text').textContent = [p.text, p.portion].filter(Boolean).join(' ');
  get('d-img').src = 'img/'+p.id+'.webp';
  get('d-img').alt = p.title;
  get('berries').hidden = p.id !== 'berry';
  for (const radio of get('berries').querySelectorAll('input')) radio.checked = radio.value === fields.flavor.value;
  dialog.showModal();
  dialog.scrollTop = 0;
}
function render(category) {
  const cards = products.filter(p => category === 'Все' || p.category === category).map(p => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card';
    button.setAttribute('aria-haspopup','dialog');
    button.innerHTML = '<span class="card-photo"><img loading="lazy" alt="" src="img/'+p.id+'.webp"><i aria-hidden="true">+</i></span><strong>'+p.title+'</strong><small>'+p.price+'</small>';
    button.onclick = () => openProduct(p);
    return button;
  });
  get('items').replaceChildren(...cards);
}
const filters = document.querySelector('.filters');
for (const name of ['Все','Пастила','Наборы']) {
  const button = document.createElement('button');
  button.textContent = name;
  button.setAttribute('aria-pressed',String(name === 'Все'));
  button.onclick = () => {
    for (const el of filters.children) el.setAttribute('aria-pressed',String(el === button));
    render(name);
  };
  filters.append(button);
}
render('Все');
document.querySelector('.taste').onclick = () => openProduct(products[0]);
get('close').onclick = () => dialog.close();
dialog.addEventListener('click',e => { if(e.target === dialog) dialog.close(); });
function selectForOrder(product, flavor = noPreference) {
  fields.product.value = product.title;
  syncFlavor();
  if (product.id === 'berry') fields.flavor.value = flavor;
  form.scrollIntoView({block:'start'});
  fields.product.focus({preventScroll:true});
}
get('choose').onclick = () => {
  const berry = get('berries').querySelector('input:checked')?.value;
  dialog.close();
  selectForOrder(current, berry);
};

const giftButtons = [...document.querySelectorAll('[data-gift]')];
let selectedGift;
function showGift(id) {
  selectedGift = products.find(p => p.id === id);
  const gift = gifts[id];
  const photo = get('gift-image');
  photo.src = 'img/' + gift.image + '.webp';
  photo.alt = gift.alt;
  photo.dataset.product = id;
  get('gift-name').textContent = selectedGift.title;
  get('gift-price').textContent = selectedGift.price + ' за набор';
  get('gift-description').textContent = gift.description;
  for (const button of giftButtons) button.setAttribute('aria-pressed', String(button.dataset.gift === id));
}
for (const button of giftButtons) button.onclick = () => showGift(button.dataset.gift);
showGift('rolls');
get('order-gift').onclick = () => selectForOrder(selectedGift);

const mobile = document.querySelector('.mobile');
mobile.onclick = e => { if(e.target.closest('a')) mobile.open = false; };
document.addEventListener('click',e => { if(!mobile.contains(e.target)) mobile.open = false; });
document.addEventListener('keydown',e => { if(e.key === 'Escape' && mobile.open){mobile.open = false;mobile.querySelector('summary').focus();} });
const clean = value => value.trim().replace(/\s+/g,' ');
form.addEventListener('submit',async e => {
  e.preventDefault();
  if (!fields.name.value.trim()) fields.name.setCustomValidity('Введите ваше имя');
  if (!/^[78]\d{10}$/.test(fields.phone.value.replace(/\D/g,''))) fields.phone.setCustomValidity('Введите номер из 11 цифр с 7 или 8');
  if (!form.reportValidity()) return;
  const submit = form.querySelector('[type=submit]');
  if (submit.disabled) return;
  submit.disabled = true;
  get('status').textContent = 'Отправляем…';
  get('fallback').hidden = true;
  const details = ['Макет pastila-polessk','Десерт: '+fields.product.value];
  if (!get('flavor-row').hidden) details.push('Ягода: '+fields.flavor.value);
  const payload = {site:location.hostname,name:clean(fields.name.value),phone:clean(fields.phone.value),details:details.join(', '),comment:clean(fields.comment.value),website:fields.website.value};
  try {
    const response = await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(30000)});
    if (!response.ok || !(await response.json()).ok) throw Error('send');
    form.reset();
    syncFlavor();
    get('status').textContent = 'Спасибо, заявка принята!';
  } catch {
    get('status').textContent = 'Не удалось отправить заявку. Попробуйте ещё раз или напишите Ирине в ВК.';
    get('fallback').hidden = false;
  } finally { submit.disabled = false; }
});
for (const field of [fields.name,fields.phone]) field.oninput = () => field.setCustomValidity('');
