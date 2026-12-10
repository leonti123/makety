const products = [
  {id:'praga', title:'Шоколадная «Прага»', price:3500, unit:' / 500 г', category:'Торты и тарты', about:'Бенто 500 г стоит 3 500 ₽, торт 1 кг — 6 200 ₽. Бисквиты с джемом из кураги, абрикосовая карамель, крем с кешью и шоколадная глазурь. Без глютена, лактозы и белого сахара.'},
  {id:'truffles', title:'Ассорти трюфелей', price:3900, unit:' / набор', category:'Конфеты', about:'Можно выбрать вкусы и коробочку: крафтовую, белую или шоколадную. Среди начинок есть пряная вишня, облепиха, лимон, чёрная смородина и ромовый изюм.'},
  {id:'currant', title:'RAW-тарт «Смородина — сливки»', price:550, unit:' / 100 г', category:'Торты и тарты', about:'Миндальный корж, ферментированный кешью и чёрная смородина. Минимальный заказ — тарт диаметром 22 см, около 800–900 г, либо два бенто по 450 г.'},
  {id:'prostory', title:'Конфеты «Родные просторы»', price:2900, unit:' / 9 шт.', category:'Конфеты', about:'Ванильное пралине из кешью, тёмный шоколад и хрустящий амарант. В коробочке девять конфет примерно по 25 г. На вес — 1 100 ₽ за 100 г.'},
  {id:'apple', title:'Тарт «Карамельное яблоко»', price:2800, unit:' / тарт', category:'Торты и тарты', about:'Карамельные яблоки с корицей, мускатом и кардамоном на креме и песочном корже. Диаметр 22 см, вес около 800–850 г.'},
  {id:'snickers', title:'ПП-сникерс', price:750, unit:' / 100 г', category:'К чаю', about:'Арахис, карамель, какао-масло и соль Fleur de Sel. Минимальная партия — 16 конфет по 20–25 г. Можно приготовить батончиками примерно по 50 г.'},
  {id:'kolbaska', title:'Шоколадная колбаска', price:800, unit:' / 150 г', category:'К чаю', about:'Хрустящее печенье, тёртое какао, миндаль и финики. Одна колбаска весит 150 г. Минимальный заказ — три штуки.'},
  {id:'brigadeiro', title:'Бригадейро с фисташкой', price:1200, unit:' / 100 г', category:'Конфеты', about:'Бразильские трюфели с кешью, какао и пряностями в фисташковой обсыпке. От девяти конфет примерно по 20 г.'},
  {id:'halva', title:'Халва в тёмном шоколаде', price:900, unit:' / 100 г', category:'Конфеты', about:'Пророщенная зелёная гречка, фундук и финики под слоем тёмного шоколада ручной работы. От 18 конфет примерно по 20 г.'},
  {id:'fudge', title:'Шоколадно-апельсиновый фадж', price:1200, unit:' / 100 г', category:'Конфеты', about:'Помадка с какао-маслом, миндальной пастой, цедрой апельсина и специями. От девяти конфет примерно по 30 г.'},
  {id:'easter', title:'Пасха «Тирамису»', price:1950, category:'Мастер-класс', about:'Видеоурок, PDF-рецепт, подбор ингредиентов и поддержка Натальи. В программе шоколадный корпус, веганский творог из зелёной гречки и RAW-печенье. Уточните даты следующего набора.'},
  {id:'course', title:'Трюфели-суперфуды', price:14000, category:'Курс', about:'Семь авторских начинок, глазирование, хранение и упаковка трюфелей. В комплекте видеоуроки, PDF-рецепты и доступ к чату с Натальей.'}
];
const $ = selector => document.querySelector(selector);
const money = value => value.toLocaleString('ru-RU') + ' ₽';
const priceLabel = product => money(product.price) + (product.unit || '');
const form = $('#lead');
const dialog = $('#item');
let current;
function openProduct(product) {
  current = product;
  $('#itemPhoto').src = 'img/' + product.id + '.webp';
  $('#itemPhoto').alt = product.title;
  $('#itemCat').textContent = product.category;
  $('#itemName').textContent = product.title;
  $('#itemAbout').textContent = product.about;
  $('#itemPrice').textContent = priceLabel(product);
  dialog.showModal();
}
function card(product) {
  const button = document.createElement('button');
  button.className = 'card';
  button.type = 'button';
  button.innerHTML = '<img loading="lazy" alt=""><span class="copy"><span class="name"></span><span class="price"></span></span>';
  button.querySelector('img').src = 'img/' + product.id + '.webp';
  button.querySelector('.name').textContent = product.title;
  button.querySelector('.price').textContent = priceLabel(product);
  button.addEventListener('click', () => openProduct(product));
  return button;
}
const desserts = products.filter(product => !['Курс','Мастер-класс'].includes(product.category));
function showCategory(category) {
  const list = category === 'Все десерты' ? desserts : desserts.filter(product => product.category === category);
  $('#grid').replaceChildren(...list.map(card));
  $('#count').textContent = 'На витрине · ' + list.length;
}
for (const product of products) {
  form.elements.product.add(new Option(product.title, product.title));
  if (!desserts.includes(product)) $('#lessons').append(card(product));
}
showCategory('Все десерты');
for (const filter of document.querySelectorAll('.filters button')) {
  filter.onclick = () => {
    document.querySelector('.filters [aria-pressed=true]').setAttribute('aria-pressed', false);
    filter.setAttribute('aria-pressed', true);
    showCategory(filter.textContent);
  };
}
for (const button of document.querySelectorAll('[data-feature]')) {
  button.onclick = () => {
    const product = products.find(item => item.id === button.dataset.feature);
    document.querySelector('.tastes [aria-pressed=true]').setAttribute('aria-pressed', false);
    button.setAttribute('aria-pressed', true);
    $('#featureTitle').textContent = product.title;
    $('#featurePrice').textContent = priceLabel(product);
    $('#featurePhoto').src = 'img/' + product.id + '.webp';
    $('#featurePhoto').alt = product.title;
  };
}
$('.close').onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
const mix = $('#mix');
mix.onsubmit = event => {
  event.preventDefault();
  const tastes = new FormData(mix).getAll('taste');
  form.elements.product.value = 'Ассорти трюфелей';
  $('#flavors').textContent = tastes.length ? 'Выбранные вкусы: ' + tastes.join(', ') : '';
  location.hash = 'order';
  form.elements.name.focus({preventScroll:true});
  form.scrollIntoView({block:'center'});
};
function clearFlavors() {
  $('#flavors').textContent = '';
}
form.elements.product.addEventListener('change', clearFlavors);
$('#choose').onclick = () => {
  clearFlavors();
  form.elements.product.value = current.title;
  dialog.close();
  location.hash = 'order';
  form.elements.name.focus({preventScroll:true});
  form.scrollIntoView({block:'center'});
};
const phone = form.elements.phone;
phone.addEventListener('input', () => phone.setCustomValidity(''));
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!/^\d{10,15}$/.test(phone.value.replace(/\D/g,''))) {
    phone.setCustomValidity('Введите номер телефона с кодом города или страны');
    phone.reportValidity();
    return;
  }
  const submit = form.querySelector('[type=submit]');
  submit.disabled = true;
  $('#fallback').hidden = true;
  $('#status').textContent = 'Отправляем…';
  try {
    const response = await fetch('https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec', {
      method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, signal:AbortSignal.timeout(20000),
      body:JSON.stringify({site:location.hostname,name:form.elements.name.value.trim(),phone:phone.value,
        details:['Макет pp-desserts-msk', form.elements.product.value, $('#flavors').textContent].filter(Boolean).join(', '),
        comment:form.elements.comment.value.trim().replace(/\s*\n\s*/g,' '),website:''})
    });
    if (!(await response.json()).ok) throw new Error('Rejected');
    form.reset();
    clearFlavors();
    $('#status').textContent = 'Спасибо, заявка принята!';
  } catch {
    $('#status').textContent = 'Не удалось отправить заявку. Попробуйте ещё раз или напишите мастерской.';
    $('#fallback').hidden = false;
  } finally { submit.disabled = false; }
});
