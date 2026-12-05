const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));

/* ---------- menu ---------- */
const topEl = $(".top"), burger = $(".burger");
burger.addEventListener("click", () => { const o = topEl.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
$$(".nav a").forEach(a => a.addEventListener("click", () => { topEl.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

/* ---------- order prefill ---------- */
const fWhat = $("#fWhat"), fComment = $("#fComment"), fQty = $("#fQty");
function setWhat(v) { const o = [...fWhat.options].find(o => o.text === v); fWhat.value = o ? o.text : "Другое"; }
function toOrder(what, comment, qty) {
  if (what) setWhat(what);
  if (comment !== undefined) fComment.value = comment;
  if (qty) fQty.value = qty;
  $("#order").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  setTimeout(() => $('#form [name="name"]').focus({preventScroll: true}), 600);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-order]"); if (!b) return;
  toOrder(b.dataset.order, b.dataset.comment || "");
});

/* ---------- new year gingerbread ---------- */
$("#gbGrid").innerHTML = NY.map((g, i) => `
  <article class="gb">
    <img src="img/ny-${i}.jpg" alt="${esc(g[0])}, пряник ${esc(g[1])}" loading="lazy" width="512" height="640">
    <div class="gb__b">
      <h3>${esc(g[0])}</h3>
      <span class="gb__s">${esc(g[1])}, в пакетике с лентой</span>
      <div class="gb__p"><b>${rub(g[2])}</b>${g[3] ? `<span>${esc(g[3])}</span>` : ""}</div>
    </div>
  </article>`).join("");
$$(".gb").forEach((c, i) => { c.tabIndex = 0; c.setAttribute("role", "button"); c.setAttribute("aria-label", `Заказать: ${NY[i][0]} ${NY[i][1]}`);
  const go = () => toOrder("Новогодние пряники", `${NY[i][0]} (${NY[i][1]}), `, "");
  c.addEventListener("click", go); c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
});

/* ---------- paint a gingerbread ---------- */
const PAL = [["#FFFFFF", "белая"], ["#E7B9B4", "розовая"], ["#B5525A", "брусничная"], ["#D98C4A", "мандариновая"], ["#E6C766", "лимонная"], ["#A3B47E", "фисташковая"], ["#4F7A63", "еловая"], ["#6E8FB3", "голубичная"], ["#7E6491", "сливовая"], ["#6B4A36", "шоколадная"]];
const star = (cx, cy, R, r = R * .45) => "M" + Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; return `${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(" L") + "Z";
const circ = (cx, cy, r) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const FORMS = {
  mitten: {name: "варежка", price: "Варежка 12 см", regions: [
    ["thumb", "M140 178 C108 168 84 186 84 214 C84 246 112 262 140 252 Z", "большой палец"],
    ["body", "M140 300 L140 92 C140 52 168 30 205 30 L232 30 C272 30 296 56 296 96 L296 300 Z", "варежка"],
    ["band", "M140 104 H296 V132 H140 Z", "полоска"],
    ["heart", "M218 236 C172 204 166 168 192 160 C206 156 214 164 218 174 C222 164 230 156 244 160 C270 168 264 204 218 236 Z", "сердечко"],
    ["cuff", "M124 300 H312 a14 14 0 0 1 14 14 V372 a14 14 0 0 1 -14 14 H124 a14 14 0 0 1 -14 -14 V314 a14 14 0 0 1 14 -14 Z", "манжета"],
    ["d1", circ(158, 343, 13), "горошек"], ["d2", circ(198, 343, 13), "горошек"], ["d3", circ(238, 343, 13), "горошек"], ["d4", circ(278, 343, 13), "горошек"]],
    ice: ["M140 300 L140 92 C140 52 168 30 205 30 L232 30 C272 30 296 56 296 96 L296 300", "M140 178 C108 168 84 186 84 214 C84 246 112 262 140 252", "M124 300 H312 a14 14 0 0 1 14 14 V372 a14 14 0 0 1 -14 14 H124 a14 14 0 0 1 -14 -14 V314 a14 14 0 0 1 14 -14 Z"],
    lines: ["M140 104 L159 116 L178 104 L198 116 L218 104 L238 116 L257 104 L277 116 L296 104", "M140 132 L159 120 L178 132 L198 120 L218 132 L238 120 L257 132 L277 120 L296 132"]},
  ball: {name: "ёлочный шарик", price: "Ёлочный шарик 10 см", clip: circ(200, 262, 150), regions: [
    ["cap", "M170 86 h60 a6 6 0 0 1 6 6 v26 h-72 v-26 a6 6 0 0 1 6 -6 Z", "колпачок"],
    ["top", "M40 100 H360 V214 H40 Z", "верх", 1],
    ["b1", "M40 214 H360 V246 H40 Z", "полоса", 1],
    ["mid", "M40 246 H360 V284 H40 Z", "середина", 1],
    ["b2", "M40 284 H360 V316 H40 Z", "полоса", 1],
    ["bot", "M40 316 H360 V420 H40 Z", "низ", 1],
    ["star", star(200, 165, 32), "звезда"],
    ["s1", circ(140, 360, 11), "горошек"], ["s2", circ(200, 372, 11), "горошек"], ["s3", circ(260, 360, 11), "горошек"]],
    ice: [circ(200, 262, 150)], base: [circ(200, 262, 150), "M170 86 h60 a6 6 0 0 1 6 6 v26 h-72 v-26 a6 6 0 0 1 6 -6 Z"],
    lines: ["M52 214 H348", "M50 246 H350", "M50 284 H350", "M52 316 H348", "M200 86 C188 60 212 60 200 86", "M62 265 L82 255 L102 275 L122 255 L142 275 L162 255 L182 275 L202 255 L222 275 L242 255 L262 275 L282 255 L302 275 L322 255 L338 265"]},
  tree: {name: "ёлочка", price: "Ёлочка 10 см", regions: [
    ["trunk", "M176 356 h48 v48 a8 8 0 0 1 -8 8 h-32 a8 8 0 0 1 -8 -8 Z", "ствол"],
    ["t3", "M200 196 L340 360 L60 360 Z", "нижний ярус"],
    ["t2", "M200 112 L306 250 L94 250 Z", "средний ярус"],
    ["t1", "M200 52 L276 152 L124 152 Z", "верхний ярус"],
    ["o1", circ(176, 132, 11), "шарик"], ["o2", circ(232, 214, 12), "шарик"], ["o3", circ(150, 232, 12), "шарик"], ["o4", circ(120, 334, 13), "шарик"], ["o5", circ(204, 316, 13), "шарик"], ["o6", circ(282, 334, 13), "шарик"],
    ["star", star(200, 50, 30), "звезда"]],
    ice: ["M200 52 L276 152 L250 152 L306 250 L280 250 L340 360 L60 360 L120 250 L94 250 L150 152 L124 152 Z", "M176 356 h48 v48 a8 8 0 0 1 -8 8 h-32 a8 8 0 0 1 -8 -8 Z"],
    lines: ["M146 142 Q200 166 254 128", "M118 238 Q200 268 284 222", "M88 346 Q200 380 318 330"]}
};
const svg = $("#ginger"), pal = $("#pal"), pHint = $("#pHint");
let curForm = "mitten", curColor = PAL[2][0];
const fills = {};
pal.innerHTML = PAL.map(([c, n], i) => `<button type="button" class="sw${i === 2 ? " is-on" : ""}" role="radio" aria-checked="${i === 2}" aria-label="Глазурь ${n}" data-c="${c}" style="background:${c}"><span>${n}</span></button>`).join("");
pal.addEventListener("click", e => { const b = e.target.closest(".sw"); if (!b) return; curColor = b.dataset.c; $$(".sw", pal).forEach(s => { s.classList.toggle("is-on", s === b); s.setAttribute("aria-checked", s === b); }); });
function drawForm() {
  const F = FORMS[curForm], st = fills[curForm] || (fills[curForm] = {});
  const clipDef = (F.clip ? `<defs><clipPath id="clipBall"><path d="${F.clip}"/></clipPath></defs>` : "") + (F.base || F.ice).map(d => `<path class="base" d="${d}"/>`).join("");
  svg.innerHTML = clipDef + F.regions.map(([id, d, label, clip]) => `<path class="rg" data-id="${id}" d="${d}" ${clip ? 'clip-path="url(#clipBall)"' : ""} tabindex="0" role="button" aria-label="${label}" style="fill:${st[id] || ""}"/>`).join("")
    + F.lines.map(d => `<path class="line" d="${d}" ${F.clip ? 'clip-path="url(#clipBall)"' : ""}/>`).join("")
    + F.ice.map(d => `<path class="ice" d="${d}"/>`).join("");
  $("#ginger").setAttribute("aria-label", "Пряник для раскрашивания: " + F.name);
}
function paintRegion(el) {
  const st = fills[curForm]; st[el.dataset.id] = curColor; el.style.fill = curColor;
  const n = FORMS[curForm].regions.length, done = Object.keys(st).length;
  pHint.textContent = done >= n ? "Готово! Такой пряник можно заказать к празднику." : `Залито ${done} из ${n}. Продолжайте или выберите другой цвет.`;
}
svg.addEventListener("click", e => { const r = e.target.closest(".rg"); if (r) paintRegion(r); });
svg.addEventListener("keydown", e => { const r = e.target.closest(".rg"); if (r && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); paintRegion(r); } });
$$(".pf").forEach(b => b.addEventListener("click", () => {
  curForm = b.dataset.form; $$(".pf").forEach(x => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-checked", x === b); });
  drawForm(); pHint.textContent = "Нажмите на часть пряника, чтобы залить её глазурью.";
  $(".paint__cap").textContent = {mitten: "Варежка 12 см · 250 ₽, от 5 штук 230 ₽", ball: "Ёлочный шарик 10 см · 200 ₽", tree: "Ёлочка 10 см · 190 ₽"}[curForm];
}));
$("#pReset").addEventListener("click", () => { fills[curForm] = {}; drawForm(); pHint.textContent = "Пряник чистый, можно начинать заново."; });
$("#pOrder").addEventListener("click", () => {
  const F = FORMS[curForm], st = fills[curForm] || {};
  const used = [...new Set(Object.values(st))].map(c => (PAL.find(p => p[0] === c) || [c, c])[1]);
  toOrder("Новогодние пряники", `${F.price}, расписал(а) на сайте` + (used.length ? `, цвета: ${used.join(", ")}` : ""), "");
});
drawForm();
$(".paint__cap").textContent = "Варежка 12 см · 250 ₽, от 5 штук 230 ₽";

/* ---------- dialog ---------- */
const dlg = $("#dlg");
let dlgOrder = null;
function openDlg({img, title, price, list, note, btn, order}) {
  $("#dImg").src = img; $("#dImg").alt = title; $("#dTitle").textContent = title; $("#dPrice").textContent = price;
  $("#dComp").innerHTML = (list || []).map(x => `<li>${esc(x)}</li>`).join(""); $("#dComp").hidden = !(list && list.length);
  $("#dNote").textContent = note || ""; $("#dOrder").textContent = btn; dlgOrder = order;
  dlg.showModal();
}
$(".dlg__x").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("#dOrder").addEventListener("click", () => { dlg.close(); dlgOrder && dlgOrder(); });

/* ---------- fillings ---------- */
const fGrid = $("#fGrid"), fMore = $("#fMore");
let fCat = "all", fAll = false;
const DECOR = "Декор оплачивается отдельно: пряники, леденцы, живые цветы, сахарная печать, ягоды вне сезона.";
function drawFill() {
  const list = FILL.filter(f => fCat === "all" || f.c === fCat), show = fCat === "all" && !fAll ? list.slice(0, 12) : list;
  fGrid.innerHTML = show.map(f => `
    <button type="button" class="fc" data-id="${f.id}">
      <img src="img/f${f.id}.jpg" alt="Торт ${esc(f.t)} в разрезе" loading="lazy" width="512" height="640">
      <span class="fc__b"><span class="fc__t">${esc(f.t)}</span><span class="fc__s">${esc(f.s.join(", "))}</span><span class="fc__p">${rub(f.p)} <small>за кг</small></span></span>
    </button>`).join("");
  fMore.parentElement.hidden = !(fCat === "all" && list.length > 12);
  fMore.textContent = fAll ? "Свернуть" : `Показать все ${list.length} начинок`;
}
$$("#fTabs button").forEach(b => b.addEventListener("click", () => {
  fCat = b.dataset.c; fAll = false; $$("#fTabs button").forEach(x => x.setAttribute("aria-selected", x === b)); drawFill();
}));
fMore.addEventListener("click", () => { fAll = !fAll; drawFill(); if (!fAll) $("#cakes").scrollIntoView(); });
fGrid.addEventListener("click", e => {
  const c = e.target.closest(".fc"); if (!c) return; const f = FILL.find(x => x.id == c.dataset.id);
  openDlg({img: `img/f${f.id}.jpg`, title: f.t, price: `${rub(f.p)} за 1 кг`, list: f.s, note: DECOR, btn: "Заказать с этой начинкой",
    order: () => toOrder("Торт", `Начинка ${f.t}, `)});
});
drawFill();

/* ---------- calculator ---------- */
const cFill = $("#cFill"), cGuests = $("#cGuests");
cFill.innerHTML = FILL.map(f => `<option value="${f.id}">${esc(f.t)} · ${rub(f.p)}/кг</option>`).join("");
cFill.value = FILL.find(f => f.t.includes("с вишней и карамелью")).id;
let calcRes = {};
function calc() {
  const f = FILL.find(x => x.id == cFill.value), g = +cGuests.value;
  const w = Math.max(1, Math.round(g * .15 * 2) / 2);
  const urgent = $('input[name="cWhen"]:checked').value === "1", del = +$('input[name="cGet"]:checked').value;
  let cake = w * f.p; if (urgent) cake = Math.round(cake * 1.2);
  $("#cGuestsOut").textContent = g;
  $("#rW").textContent = w.toLocaleString("ru-RU") + " кг";
  $("#rCake").textContent = rub(cake);
  $("#rTotal").textContent = (del ? "от " : "") + rub(cake + del);
  calcRes = {f, g, w, urgent, del, total: $("#rTotal").textContent};
}
$("#calcForm").addEventListener("input", calc); calc();
$("#cOrder").addEventListener("click", () => {
  const r = calcRes;
  toOrder("Торт", `Расчёт с сайта: начинка ${r.f.t}, ${r.w.toLocaleString("ru-RU")} кг${r.urgent ? ", срочно +20%" : ""}${r.del ? ", доставка курьером" : ", самовывоз"}, примерно ${r.total}`, `${r.g} гостей`);
  if (r.del) $('#form input[name="get"][value="Доставка"]').checked = true;
});

/* ---------- desserts ---------- */
$("#dGrid").innerHTML = DES.map((d, i) => `
  <article class="dc">
    <img src="img/${d.img}.jpg" alt="${esc(d.t)}" loading="lazy" width="512" height="512">
    <div class="dc__b"><h3>${esc(d.t)}</h3><p>${esc(d.s)}</p>
      <div class="dc__f"><b>${esc(d.p)} <small style="font-weight:500;color:var(--soft)">${esc(d.u)}</small></b><button type="button" data-d="${i}">${d.f ? "Вкусы и заказ" : "Подробнее"}</button></div>
    </div>
  </article>`).join("");
$("#dGrid").addEventListener("click", e => {
  const b = e.target.closest("[data-d]"); if (!b) return; const d = DES[b.dataset.d];
  openDlg({img: `img/${d.img}.jpg`, title: d.t, price: `${d.p}, ${d.u}`, list: d.f, note: d.s, btn: "Заказать",
    order: () => toOrder(d.t.includes("тюльпан") ? "Зефирные тюльпаны" : "Пирожные и моти", `${d.t}, `)});
});

/* ---------- works ---------- */
const wGrid = $("#wGrid"), wMore = $("#wMore");
let wG = "all", wN = 12;
function drawWorks() {
  const list = WORKS.filter(w => wG === "all" || w.g === wG);
  wGrid.innerHTML = list.slice(0, wN).map(w => `<figure class="wi"><img src="img/${w.i}.jpg" alt="${esc(w.c || "Работа Юлии Доманиной")}" loading="lazy" width="507" height="760">${w.c ? `<figcaption>${esc(w.c)}</figcaption>` : ""}</figure>`).join("");
  wMore.parentElement.hidden = list.length <= wN;
}
$$("#wTabs button").forEach(b => b.addEventListener("click", () => { wG = b.dataset.g; wN = 12; $$("#wTabs button").forEach(x => x.setAttribute("aria-selected", x === b)); drawWorks(); }));
wMore.addEventListener("click", () => { wN += 12; drawWorks(); });
drawWorks();

/* ---------- year ---------- */
const mNow = new Date().getMonth() + 1;
$("#yCal").innerHTML = YEAR.map(y => `<li class="yc${y[4] === mNow ? " is-now" : ""}"><img src="img/${y[0]}.jpg" alt="${esc(y[2])}" loading="lazy" width="760" height="520"><span class="yc__m">${esc(y[1])}</span><h3>${esc(y[2])}</h3><p>${esc(y[3])}</p></li>`).join("");

/* ---------- reviews ---------- */
$("#rGrid").innerHTML = REV.map(r => `<blockquote class="rv"><p>${esc(r[0])}</p><footer>${r[2] ? `<img src="img/rev-${r[2]}.jpg" alt="Скриншот отзыва" loading="lazy" width="160" height="240">` : ""}<span>${esc(r[1])}</span></footer></blockquote>`).join("");

/* ---------- lead form ---------- */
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
  const details = ["Макет domanina-vrn", "что: " + f.what.value, f.when.value.trim() && "когда: " + f.when.value.trim(), f.qty.value.trim() && "количество: " + f.qty.value.trim(), "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});

/* ---------- floating button ---------- */
const fab = $(".fab");
const fabTick = () => { const o = $("#order").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 900 && o.top > innerHeight * .6); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();
