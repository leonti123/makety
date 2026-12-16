const find = selector => document.querySelector(selector);
const byId = id => desserts.find(item => item.id === id);
const photo = id => 'img/' + id + '.webp';
const formatPrice = amount => amount.toLocaleString('ru-RU') + ' ₽';
const nameOf = item => item.kind === 'Донат-кейки' ? 'Донат-кейк «' + item.title + '»' : item.title;
const order = find('#order');
const product = find('#product');
const form = find('form');
const statusText = find('#status');
const submit = find('.submit');
const cart = new Map();
const today = new Date().toLocaleDateString('sv-SE', {timeZone:'Asia/Irkutsk'});
form.elements.date.min = today;
const nav = find('nav');
const menu = find('.menu');

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false);
});
for (const modal of [order,product]) {
  modal.querySelector('.close').onclick = () => modal.close();
  modal.onclick = event => {
    if (event.target !== modal || submit.disabled) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  };
}

function openProduct(item) {
  const img = product.querySelector('img');
  img.src = photo(item.id);
  img.alt = nameOf(item);
  find('#productName').textContent = nameOf(item);
  const weight = item.weight ? ' Вес торта на фото — ' + item.weight + '.' : '';
  product.querySelector('p').textContent = item.text + weight + (item.price ? ' Цена за коробку — ' + formatPrice(item.price) + '.' : '');
  find('#add').onclick = () => {
    product.close();
    changeQuantity(item, 1);
    showOrder();
  };
  product.showModal();
  product.scrollTop = 0;
}

const slides = ['1220-1','1218-2','milka','honey'].map(byId);
let slide = 0;
function showSlide(direction) {
  slide = (slide + direction + slides.length) % slides.length;
  const item = slides[slide];
  find('#feature').src = photo(item.id);
  find('#feature').alt = item.title;
  find('.heroPhoto').setAttribute('aria-label','Открыть торт ' + item.title);
  find('#title').textContent = item.title + ' · ' + item.weight;
}
find('.next').onclick = () => showSlide(1);
find('.prev').onclick = () => showSlide(-1);
find('.heroPhoto').onclick = find('#title').onclick = () => openProduct(slides[slide]);

function optionButton(container, label, action) {
  const button = document.createElement('button');
  button.textContent = label;
  button.setAttribute('aria-pressed','false');
  button.onclick = () => {
    for (const other of container.children) other.setAttribute('aria-pressed',String(other === button));
    action();
  };
  container.append(button);
}
const categories = ['Все','Торты','Бенто','Донат-кейки','ПП-десерты','К чаю'];
const cards = find('.cards');
const more = find('#more');
let filtered = desserts;
function appendCards() {
  const start = cards.childElementCount;
  for (const item of filtered.slice(start,start+8)) {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = '<button class="preview"><img loading="lazy" alt=""><span></span></button><div class="cardLine"><span></span><button class="addSmall">+</button></div>';
    card.querySelector('img').src = photo(item.id);
    card.querySelector('.preview span').textContent = item.title;
    card.querySelector('.preview').onclick = () => openProduct(item);
    card.querySelector('.cardLine span').textContent = item.price ? formatPrice(item.price) : item.kind;
    const add = card.querySelector('.addSmall');
    add.setAttribute('aria-label','Добавить в заказ ' + nameOf(item));
    add.onclick = () => {
      changeQuantity(item,1);
      showOrder();
    };
    cards.append(card);
  }
  more.hidden = cards.childElementCount === filtered.length;
}
for (const kind of categories) {
  optionButton(find('.filters'),kind,() => {
    filtered = kind === 'Все' ? desserts : desserts.filter(item => item.kind === kind);
    cards.replaceChildren();
    appendCards();
  });
}
find('.filters button').click();
more.onclick = appendCards;

for (const id of ['frambini','dubai','1224-1','1223-1']) {
  const item = byId(id);
  optionButton(find('#flavors'),item.title,() => {
    find('#slice').src = photo(item.slice);
    find('#slice').style.objectPosition = item.id === '1223-1' ? 'center 84%' : '';
    find('#slice').alt = nameOf(item) + ' в разрезе';
    find('#taste').textContent = item.text;
    find('#choose').textContent = 'Выбрать «' + item.title + '»';
    find('#choose').onclick = () => openProduct(item);
  });
}
find('#flavors button').click();

function changeQuantity(item, delta) {
  const quantity = (cart.get(item) || 0) + delta;
  if (quantity > 0) cart.set(item,quantity);
  else cart.delete(item);
  statusText.textContent = '';
  form.elements.comment.setCustomValidity('');
  renderOrder();
}
function renderOrder() {
  const items = find('#items');
  items.replaceChildren();
  let total = 0;
  let count = 0;
  for (const [item,quantity] of cart) {
    count += quantity;
    const row = document.createElement('div');
    row.className = 'item';
    row.innerHTML = '<img alt=""><span></span><div class="counter"><button>−</button><output></output><button>+</button></div>';
    row.querySelector('img').src = photo(item.id);
    row.querySelector('span').textContent = nameOf(item) + (item.price ? ' · ' + formatPrice(item.price*quantity) : '');
    if (item.price) total += item.price * quantity;
    row.querySelector('output').textContent = quantity;
    const [minus,plus] = row.querySelectorAll('button');
    minus.setAttribute('aria-label',(quantity === 1 ? 'Удалить ' : 'Уменьшить количество ') + nameOf(item));
    plus.setAttribute('aria-label','Увеличить количество ' + nameOf(item));
    minus.onclick = () => changeQuantity(item,-1);
    plus.onclick = () => changeQuantity(item,1);
    plus.disabled = quantity >= 99;
    items.append(row);
  }
  if (total) {
    const subtotal = document.createElement('strong');
    subtotal.textContent = 'Итого за орешки — ' + formatPrice(total);
    items.append(subtotal);
  }
  if ([...cart.keys()].some(item => !item.price)) items.append('Стоимость индивидуальных позиций уточнит Анна.');
  if (!count) items.append('Выберите десерт в каталоге или опишите свой заказ ниже.');
  for (const badge of document.querySelectorAll('[data-order] b')) badge.textContent = count;
  document.body.classList.toggle('hasOrder', count > 0);
  find('#back').textContent = count ? 'Выбрать ещё' : 'Перейти в каталог';
  const inscription = form.elements.message;
  inscription.disabled = count > 0 && ![...cart.keys()].some(item => ['Бенто','Торты'].includes(item.kind));
  inscription.parentElement.hidden = inscription.disabled;
  if (inscription.disabled || !count) inscription.value = '';
}
function showOrder() {
  if (!submit.disabled) statusText.textContent = '';
  order.classList.remove('received');
  order.showModal();
  order.scrollTop = 0;
}
find('#back').onclick = () => {
  order.close();
  find('#catalog').scrollIntoView();
};
for (const button of document.querySelectorAll('[data-order]')) button.onclick = showOrder;
renderOrder();

const singleLine = value => value.trim().replace(/\s+/g,' ');
form.addEventListener('input', event => {
  event.target.setCustomValidity('');
  form.elements.comment.setCustomValidity('');
  statusText.textContent = '';
});
function setSending(sending) {
  for (const control of document.querySelectorAll('#order button,form input,form textarea')) control.disabled = sending;
  order.oncancel = event => { if (sending) event.preventDefault() };

}
form.onsubmit = async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const fields = form.elements;
  const name = singleLine(fields.name.value);
  const phone = fields.phone.value.trim();
  if (!/\p{L}.*\p{L}/u.test(name)) fields.name.setCustomValidity('Введите имя, минимум две буквы.');
  if (!/^[+\d\s()\-]+$/.test(phone) || !/^\d{10,15}$/.test(phone.replace(/\D/g,''))) fields.phone.setCustomValidity('Введите номер из 10–15 цифр.');
  if (!cart.size && !singleLine(fields.comment.value) && !singleLine(fields.message.value)) {
    fields.comment.setCustomValidity('Опишите, какой десерт вам нужен, или выберите его в каталоге.');
  }
  if (!form.reportValidity()) return;
  const details = ['Макет tortivanova'];
  for (const [item,quantity] of cart) details.push(nameOf(item) + ' × ' + quantity + (item.price ? ' (' + formatPrice(quantity*item.price) + ')' : ''));
  if (!cart.size) details.push('Индивидуальный заказ');
  if (fields.date.value) details.push('Дата ' + fields.date.value.split('-').reverse().join('.'));
  if (fields.guests.value) details.push('Гостей ' + fields.guests.value);
  if (!fields.message.disabled && singleLine(fields.message.value)) details.push('Надпись «' + singleLine(fields.message.value) + '»');
  const payload = {site:location.hostname,name,phone,details:details.join(', '),comment:singleLine(fields.comment.value),website:fields.website.value};
  setSending(true);
  statusText.textContent = 'Отправляем заявку…';
  let success = false;
  try {
    const response = await fetch('https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(30000)});
    if (!response.ok || !(await response.json()).ok) throw Error('delivery');
    cart.clear();
    form.reset();
    success = true;
  } catch {
    statusText.textContent = 'Не удалось подтвердить отправку. Попробуйте ещё раз или напишите в группу Анны.';
  } finally {
    setSending(false);
    renderOrder();
    if (success) {
      order.classList.add('received');
      statusText.textContent = 'Спасибо, заявка принята!';
    }
    statusText.scrollIntoView({block:'nearest'});
  }
};
