const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";
const ALL = {};
Object.entries(FLAVORS).forEach(([k, g]) => g.items.forEach(it => ALL[it.id] = {...it, size: k}));
ALL.kartoshka = {...KARTOSHKA, size: "kart"};
const sizeName = {xl: "XL", mini: "mini", pp: "без сахара", kart: ""};
const label = it => it.name + (sizeName[it.size] ? ", " + sizeName[it.size] : "");
const kbjuTxt = k => k ? `${Math.round(k[0])} ккал, Б ${String(k[1]).replace(".", ",")}, Ж ${String(k[2]).replace(".", ",")}, У ${String(k[3]).replace(".", ",")}` : "";

/* ---------- корзина ---------- */
const cart = new Map(); // id -> qty
let inOrder = false;
function syncButtons() {
  $$(".add[data-id]").forEach(b => {
    const on = cart.has(b.dataset.id);
    b.classList.toggle("in", on);
    b.textContent = on ? `В заказе: ${cart.get(b.dataset.id)} шт` : "В заказ";
  });
}
function renderBasket() {
  const box = $("#basket");
  let sum = 0, cnt = 0;
  const rows = [...cart].map(([id, q]) => {
    const it = ALL[id]; sum += it.price * q; cnt += q;
    return `<div class="b-row"><span>${label(it)}</span><span class="q"><button type="button" data-d="-1" data-id="${id}" aria-label="Меньше">−</button>${q}<button type="button" data-d="1" data-id="${id}" aria-label="Больше">+</button></span><b>${rub(it.price * q)}</b></div>`;
  });
  box.innerHTML = rows.length ? rows.join("") + `<div class="b-tot"><span>${cnt} шт</span><b>${rub(sum)}</b></div>` : `<p class="b-empty">Вкусы пока не выбраны. Добавьте их из каталога или опишите в комментарии.</p>`;
  const bar = $("#bar");
  bar.hidden = !cnt || inOrder;
  $("#barTxt").textContent = `В заказе ${cnt} шт на ${rub(sum)}`;
  syncButtons();
}
function addItem(id, q = 1) { cart.set(id, (cart.get(id) || 0) + q); renderBasket(); }
$("#basket").addEventListener("click", e => {
  const b = e.target.closest("button[data-d]"); if (!b) return;
  const n = (cart.get(b.dataset.id) || 0) + +b.dataset.d;
  n > 0 ? cart.set(b.dataset.id, n) : cart.delete(b.dataset.id);
  renderBasket();
});
document.addEventListener("click", e => {
  const b = e.target.closest(".add[data-id]"); if (!b) return;
  addItem(b.dataset.id);
});
new IntersectionObserver(es => es.forEach(x => { inOrder = x.isIntersecting; renderBasket(); })).observe($("#zakaz"));

/* ---------- каталог ---------- */
function card(it) {
  return `<article class="card">
    <button class="ph" data-open="${it.id}" aria-label="Подробнее: ${it.name}"><img src="img/${it.img}.jpg" width="480" height="480" alt="Корпусный десерт ${it.name}" loading="lazy"></button>
    <span class="tag-price">${rub(it.price)}</span>
    <h3>${it.name}</h3><p>${it.desc}</p>
    ${it.kbju ? `<span class="kb">${kbjuTxt(it.kbju)}</span>` : ""}
    <button class="add" data-id="${it.id}">В заказ</button></article>`;
}
function showTab(k) {
  $$(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === k));
  $("#tabNote").textContent = FLAVORS[k].note;
  const its = FLAVORS[k].items;
  $("#grid").classList.toggle("g5", its.length === 9);
  $("#grid").innerHTML = its.map(card).join("") + (its.length === 9 ? `<div class="ask"><h3>Нужен другой вкус?</h3><p>Под заказ собираю вкусы вне прайса: вишня, лимон, мандарин, арахис. Напишите, что любит именинник.</p><a class="btn btn-mango" href="https://wa.me/79226339596" target="_blank" rel="noopener">Спросить в WhatsApp</a></div>` : "");
  syncButtons();
}
$$(".tabs button").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));
showTab("xl");
$("#kartList").innerHTML = KARTOSHKA.flavors.map(f => `<li>${f}</li>`).join("");
$$("[data-tabgo]").forEach(a => a.addEventListener("click", () => showTab(a.dataset.tabgo)));

/* ---------- диалоги ---------- */
const dlg = $("#dlg"), dlgBody = $("#dlgBody");
function openDlg(html) { dlgBody.innerHTML = html; dlg.showModal(); syncButtons(); }
dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".x")) dlg.close(); });
document.addEventListener("click", e => {
  const o = e.target.closest("[data-open]");
  if (o) {
    const it = ALL[o.dataset.open];
    openDlg(`<div class="d-item"><img src="img/${it.img}.jpg" width="480" height="480" alt="Корпусный десерт ${it.name}"><div>
      <h3>${it.name}</h3><span class="tag-price">${rub(it.price)}</span><p>${it.desc}</p>
      ${it.kbju ? `<p class="kb">КБЖУ на 1 шт (около 100 г): ${kbjuTxt(it.kbju)}</p>` : ""}
      <p>Размер: ${sizeName[it.size]}. Собираю в подарочную коробку от двух штук, вкусы можно смешивать.</p>
      <button class="add" data-id="${it.id}">В заказ</button></div></div>`);
    return;
  }
  const g = e.target.closest("[data-big]");
  if (g) openDlg(`<div class="d-img"><img src="${g.dataset.big}" alt="${g.querySelector("img").alt}"></div>`);
});

/* ---------- подбор набора ---------- */
const POOL = {
  berry: ["xl-raspberry", "xl-blueberry", "xl-apple", "xl-strawberry", "mini-lemon", "mini-currant"],
  trop: ["xl-mango", "xl-coconut", "xl-banana", "mini-mandarin", "xl-apple", "xl-strawberry"],
  nut: ["xl-pistachio", "xl-hazelnut", "xl-coconut", "xl-banana", "xl-mango", "xl-raspberry"],
  pp: ["pp-raspberry", "pp-cherry", "pp-mango", "pp-pear", "pp-coffee", "pp-pina", "pp-cacao", "pp-strawberry"]
};
const WHO = {mama: "для мамы", work: "для коллег", kids: "для детей", me: "к чаю"};
const NOTE = {
  mama: "Коробка с лентой, открытка и топпер «Маме».",
  work: "Коробка с лентой и открыткой, можно подписать топпер.",
  kids: "Для детей беру вкусы, которые хвалят в отзывах.",
  me: "Простая красивая коробка, без лишнего."
};
let ans = [];
function qStep(i) {
  $$(".q-panel").forEach(p => p.hidden = +p.dataset.q !== i);
  $(".q-res").hidden = i < 3;
  $$("#qSteps li").forEach((li, k) => { li.classList.toggle("on", k === i); li.classList.toggle("done", k < i); });
}
let picked = [];
function qResult() {
  const [who, taste, n] = [ans[0], ans[1], +ans[2]];
  let pool = [...POOL[taste]];
  if (who === "kids" && taste !== "pp") pool = [...new Set(["xl-banana", "xl-strawberry", "xl-mango", "xl-apple", ...pool])];
  picked = Array.from({length: n}, (_, i) => pool[i % pool.length]);
  const cols = n <= 2 ? 2 : n === 4 ? 2 : 3;
  $("#qBox").style.gridTemplateColumns = `repeat(${cols},1fr)`;
  $("#qBox").style.maxWidth = cols === 2 ? "240px" : "330px";
  $("#qBox").innerHTML = picked.map(id => `<img src="img/${ALL[id].img}.jpg" width="480" height="480" alt="${ALL[id].name}">`).join("");
  const counts = {}; picked.forEach(id => counts[id] = (counts[id] || 0) + 1);
  $("#qList").innerHTML = Object.entries(counts).map(([id, c]) => `<li>${label(ALL[id])}${c > 1 ? " ×" + c : ""}</li>`).join("");
  $("#qTitle").textContent = `Набор ${WHO[who]} на ${n} шт`;
  $("#qNote").textContent = NOTE[who];
  $("#qSum").textContent = rub(picked.reduce((s, id) => s + ALL[id].price, 0));
  qStep(3);
}
$$(".q-panel").forEach(p => p.addEventListener("click", e => {
  const b = e.target.closest("button[data-v]"); if (!b) return;
  ans[+p.dataset.q] = b.dataset.v;
  +p.dataset.q < 2 ? qStep(+p.dataset.q + 1) : qResult();
}));
$("#qAgain").addEventListener("click", () => { ans = []; qStep(0); });
$("#qAdd").addEventListener("click", () => {
  picked.forEach(id => addItem(id));
  const c = $("#form").elements.comment;
  if (!c.value.includes("Подбор:")) c.value = (c.value ? c.value + "\n" : "") + "Подбор: " + $("#qTitle").textContent.toLowerCase();
  $("#qAdd").textContent = "Добавлено в заказ";
  setTimeout(() => $("#qAdd").textContent = "Добавить набор в заказ", 2200);
});

/* ---------- наборы, торты, галерея, отзывы, FAQ ---------- */
$("#sets").innerHTML = SETS.map(s => `<article class="set"><img src="img/${s.img}.jpg" width="720" height="1080" alt="${s.title}" loading="lazy"><div><h3>${s.title}</h3><p>${s.sub}</p><span class="tag-price">${s.price}</span><a class="add" href="#zakaz" data-kind="${s.kind}" style="text-align:center;text-decoration:none">Хочу такой</a></div></article>`).join("");
$("#cakes").innerHTML = CAKES.map(c => `<article class="cake"><img src="img/${c.img}.jpg" width="800" height="1200" alt="${c.title}" loading="lazy"><div><h3>${c.title}</h3><p>${c.sub}</p><div class="row"><span class="tag-price">${c.price}</span><a class="add" href="#zakaz" data-kind="${c.title}" style="text-decoration:none">Обсудить</a></div></div></article>`).join("");
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-kind]"); if (!a) return;
  const c = $("#form").elements.comment;
  if (!c.value.includes(a.dataset.kind)) c.value = (c.value ? c.value + "\n" : "") + a.dataset.kind + ": ";
  setTimeout(() => c.focus({preventScroll: true}), calm ? 0 : 600);
});
$("#gal").innerHTML = GALLERY.map(([f, t], i) => `<button data-big="img/${f}.jpg" class="${i >= 12 ? "hid" : ""}"><img src="img/${f}.jpg" width="720" height="1080" alt="${t}" loading="lazy"></button>`).join("");
$("#more").addEventListener("click", e => { $$("#gal .hid").forEach(b => b.classList.remove("hid")); e.currentTarget.remove(); });
$("#revs").innerHTML = REVIEWS.map(([n, t]) => `<figure class="rev"><p>${t}</p><cite>${n}</cite></figure>`).join("");
$("#faq").innerHTML = FAQ.map((q, i) => `<details ${i ? "" : "open"}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("");
$("#kbju").innerHTML = FLAVORS.pp.items.filter(i => i.kbju).map(i => `<tr><td>${i.name}</td>${i.kbju.map(v => `<td>${String(Math.round(v * 10) / 10).replace(".", ",")}</td>`).join("")}</tr>`).join("");

/* ---------- заявка ---------- */
const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const form = $("#form"), sent = $("#sent"), failed = $("#failed"), sendBtn = form.querySelector('[type="submit"]');
form.addEventListener("input", e => { if (e.target.setCustomValidity) e.target.setCustomValidity(""); sent.hidden = failed.hidden = true; });
form.addEventListener("submit", async e => {
  e.preventDefault(); if (sendBtn.disabled) return;
  const f = form.elements;
  if (f.name.value.trim().length < 2) f.name.setCustomValidity("Укажите имя.");
  if (!/^(?:[78]\d{10}|\d{10})$/.test(f.phone.value.replace(/\D/g, ""))) f.phone.setCustomValidity("Проверьте номер телефона.");
  if (!form.reportValidity()) return;
  const comment = f.comment.value.trim().replace(/\s*\n\s*/g, "; ");
  let sum = 0;
  const order = [...cart].map(([id, q]) => { sum += ALL[id].price * q; return `${label(ALL[id])} ×${q}`; }).join("; ");
  const details = ["Макет korpus-chel", order && `состав: ${order} (${rub(sum)})`, f.when.value.trim() && "когда: " + f.when.value.trim(), f.how.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); cart.clear(); renderBasket(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});
renderBasket();
