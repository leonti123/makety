const LEAD_URL = 'https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec';
const BERRY_ID = '19347638';
const flavors = ['Малина','Клубника','Смородина','Черника','Ежевика'];
const noPreference = 'Подобрать с Ириной';
const PAGE = 12;
const get = id => document.getElementById(id);
const byId = Object.fromEntries(ITEMS.map(p => [p.id, p]));
const catName = Object.fromEntries(CATS);
const photo = (p, k = 0) => 'img/p' + p.id + '-' + p.i[k] + '.webp';
const form = get('lead');
const fields = form.elements;
const dialog = get('detail');
let current, category = 'all', shown = PAGE;

/* форма: список товаров по разделам */
fields.product.options[0].value = 'Помогите выбрать';
for (const [key, name] of CATS) {
  const group = document.createElement('optgroup');
  group.label = name;
  for (const p of ITEMS.filter(x => x.c === key)) group.append(new Option(p.t + ' — ' + p.p, p.t));
  fields.product.append(group);
}
for (const name of [noPreference, ...flavors]) fields.flavor.add(new Option(name, name));
function syncFlavor() {
  const selected = ITEMS.find(p => p.t === fields.product.value);
  get('flavor-row').hidden = !selected || selected.id !== BERRY_ID;
  if (get('flavor-row').hidden) fields.flavor.value = noPreference;
  const price = get('selection-price');
  price.hidden = !selected;
  price.textContent = selected ? [selected.p, selected.m].filter(Boolean).join(' · ') : '';
}
fields.product.addEventListener('change', syncFlavor);
function selectForOrder(p, flavor = noPreference) {
  fields.product.value = p.t;
  syncFlavor();
  if (p.id === BERRY_ID) fields.flavor.value = flavor;
  get('order').scrollIntoView({block: 'start'});
  fields.name.focus({preventScroll: true});
}

/* карточка товара */
for (const flavor of flavors) {
  const label = document.createElement('label');
  label.className = 'berry-option';
  const radio = document.createElement('input');
  radio.type = 'radio'; radio.name = 'berry'; radio.value = flavor;
  label.append(radio, flavor);
  get('berries').querySelector('div').append(label);
}
function showPhoto(p, k) {
  get('d-img').src = photo(p, k);
  get('d-img').alt = p.t;
  for (const b of get('d-thumbs').children) b.setAttribute('aria-pressed', String(+b.dataset.k === k));
}
function openProduct(p) {
  current = p;
  get('d-title').textContent = p.t;
  get('d-cat').textContent = catName[p.c];
  get('d-price').textContent = p.p;
  get('d-unit').textContent = p.m || '';
  get('d-text').textContent = p.d;
  const thumbs = get('d-thumbs');
  thumbs.replaceChildren();
  if (p.i.length > 1) p.i.forEach((_, k) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.k = k; b.setAttribute('aria-label', 'Фото ' + (k + 1));
    b.innerHTML = '<img alt="" src="' + photo(p, k) + '">';
    b.onclick = () => showPhoto(p, k);
    thumbs.append(b);
  });
  showPhoto(p, 0);
  const berry = p.id === BERRY_ID;
  get('berries').hidden = !berry;
  for (const r of get('berries').querySelectorAll('input')) r.checked = r.value === fields.flavor.value;
  dialog.showModal();
  dialog.scrollTop = 0;
}
get('choose').onclick = () => {
  const berry = get('berries').querySelector('input:checked')?.value;
  dialog.close();
  selectForOrder(current, berry);
};
get('close').onclick = () => dialog.close();
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
document.querySelector('.taste').onclick = () => openProduct(byId[BERRY_ID]);

/* каталог */
function ordered(cat) {
  if (cat !== 'all') return ITEMS.filter(p => p.c === cat);
  const order = ['gift', 'ny', 'pas', 'sweet', 'dry'].map(c => ITEMS.filter(p => p.c === c));
  const out = [];
  for (let i = 0; order.some(l => i < l.length); i++) for (const l of order) if (l[i]) out.push(l[i]);
  return out;
}
function render() {
  const list = ordered(category);
  const cards = list.slice(0, shown).map(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'card'; b.setAttribute('aria-haspopup', 'dialog');
    b.innerHTML = '<span class="card-photo"><img loading="lazy" alt="" src="' + photo(p) + '"><i aria-hidden="true">+</i></span><strong>' + p.t + '</strong><small><b>' + p.p + '</b>' + (p.m || '') + '</small>';
    b.onclick = () => openProduct(p);
    return b;
  });
  get('items').replaceChildren(...cards);
  get('more').hidden = shown >= list.length;
}
const filters = get('filters');
function addFilter(key, name, n) {
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.cat = key;
  b.innerHTML = name + '<small>' + n + '</small>';
  b.setAttribute('aria-pressed', String(key === category));
  b.onclick = () => setCategory(key);
  filters.append(b);
}
function setCategory(key) {
  category = key; shown = PAGE;
  for (const b of filters.children) b.setAttribute('aria-pressed', String(b.dataset.cat === key));
  render();
}
addFilter('all', 'Все', ITEMS.length);
for (const [key, name] of CATS) addFilter(key, name, ITEMS.filter(p => p.c === key).length);
get('more').onclick = () => { shown += PAGE; render(); };
render();
for (const a of document.querySelectorAll('[data-cat]')) if (a.tagName === 'A') a.addEventListener('click', () => setCategory(a.dataset.cat));

/* новогодние карточки и обратный отсчёт */
for (const id of ['19432856', '15203428', '17932800', '15211573']) {
  const p = byId[id];
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'nycard';
  b.innerHTML = '<img loading="lazy" alt="" src="' + photo(p) + '"><span><b>' + p.t + '</b><em>' + p.p + '</em></span>';
  b.onclick = () => openProduct(p);
  get('ny-cards').append(b);
}
(function countdown() {
  const now = new Date();
  const end = new Date(now.getFullYear(), 11, 25, 23, 59, 59);
  const days = Math.ceil((end - now) / 864e5);
  if (days >= 1 && days <= 40) get('ny-days').textContent = 'ещё ' + days + ' ' + (days % 10 === 1 && days !== 11 ? 'день' : (days % 10 >= 2 && days % 10 <= 4 && (days < 12 || days > 14) ? 'дня' : 'дней'));
})();

/* подбор по бюджету */
const budget = get('budget');
function showBudget(k) {
  const b = BUDGETS.find(x => x.k === k);
  for (const btn of budget.children) btn.setAttribute('aria-pressed', String(btn.dataset.k === k));
  get('budget-note').textContent = b.note;
  get('picks').replaceChildren(...b.ids.map(id => {
    const p = byId[id];
    const card = document.createElement('article');
    card.className = 'pick';
    card.innerHTML = '<img loading="lazy" alt="" src="' + photo(p) + '"><div><h3>' + p.t + '</h3><span class="price">' + p.p + ' · ' + (p.m || '') + '</span><p>' + p.d.split('. ')[0].replace(/\.$/, '') + '.</p><button type="button">Подробнее</button></div>';
    card.querySelector('button').onclick = () => openProduct(p);
    return card;
  }));
}
for (const b of BUDGETS) {
  const btn = document.createElement('button');
  btn.type = 'button'; btn.dataset.k = b.k; btn.textContent = b.label;
  btn.onclick = () => showBudget(b.k);
  budget.append(btn);
}
showBudget('b2');

/* меню на телефоне */
const mobile = document.querySelector('.mobile');
mobile.onclick = e => { if (e.target.closest('a')) mobile.open = false; };
document.addEventListener('click', e => { if (!mobile.contains(e.target)) mobile.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && mobile.open) { mobile.open = false; mobile.querySelector('summary').focus(); } });

/* заявка */
const clean = value => value.trim().replace(/\s+/g, ' ');
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!fields.name.value.trim()) fields.name.setCustomValidity('Введите ваше имя');
  if (!/^[78]\d{10}$/.test(fields.phone.value.replace(/\D/g, ''))) fields.phone.setCustomValidity('Введите номер из 11 цифр с 7 или 8');
  if (!form.reportValidity()) return;
  const submit = form.querySelector('[type=submit]');
  if (submit.disabled) return;
  submit.disabled = true;
  get('status').textContent = 'Отправляем…';
  get('fallback').hidden = true;
  const details = ['Макет pastila-polessk', 'Выбор: ' + fields.product.value];
  if (!get('flavor-row').hidden) details.push('Ягода: ' + fields.flavor.value);
  const payload = {site: location.hostname, name: clean(fields.name.value), phone: clean(fields.phone.value), details: details.join(', '), comment: clean(fields.comment.value), website: fields.website.value};
  try {
    const response = await fetch(LEAD_URL, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(payload), signal: AbortSignal.timeout(30000)});
    if (!response.ok || !(await response.json()).ok) throw Error('send');
    form.reset();
    syncFlavor();
    get('status').textContent = 'Спасибо, заявка принята!';
  } catch {
    get('status').textContent = 'Не удалось отправить заявку. Попробуйте ещё раз или напишите Ирине в ВК.';
    get('fallback').hidden = false;
  } finally { submit.disabled = false; }
});
for (const field of [fields.name, fields.phone]) field.oninput = () => field.setCustomValidity('');
