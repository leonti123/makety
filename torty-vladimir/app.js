const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const smooth = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";

/* ---------- menu ---------- */
const nav = $("#nav"), burger = $("#burger");
burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* ---------- order helpers ---------- */
const form = $("#form");
function toOrder(what, comment, guests) {
  const f = form.elements;
  if (what) f.what.value = what;
  if (comment) f.comment.value = comment;
  if (guests) f.guests.value = guests;
  $("#zakaz").scrollIntoView({behavior: smooth()});
  setTimeout(() => f.name.focus({preventScroll: true}), 600);
}
$$("[data-order]").forEach(b => b.addEventListener("click", () => toOrder(b.dataset.order, "")));

/* ---------- dialog ---------- */
const dlg = $("#dlg");
let dlgOrder = {};
function openDlg(img, title, text, price, order) {
  $("#dImg").src = "img/" + img + ".jpg"; $("#dImg").alt = title;
  $("#dTitle").textContent = title; $("#dText").textContent = text || "";
  $("#dPrice").textContent = price || ""; $("#dPrice").hidden = !price;
  dlgOrder = order; dlg.showModal();
}
$(".dlg__x").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("#dOrder").addEventListener("click", () => { dlg.close(); toOrder(dlgOrder.what, dlgOrder.comment); });

/* ---------- catalog ---------- */
const PRICE = {k: "от 2 200 ₽/кг + декор", m: "от 2 200 ₽/кг + декор", c: "320–380 ₽/шт."};
const CAKE_PRICE = "2 200–2 500 ₽ за кг, оформление обсуждаем отдельно";
const PRICE_LONG = {k: CAKE_PRICE, m: CAKE_PRICE, c: "320–380 ₽ за штуку, наборы по 6, 9 и 12 штук"};
const WHAT = {svad: "Свадебный торт", deti: "Детский торт", yub: "Торт на юбилей", lyub: "Торт на день рождения", kap: "Капкейки"};
let cT = "svad", cN = 8;
function drawCat() {
  const list = CAT.filter(c => c[0] === cT);
  $("#cat").innerHTML = list.slice(0, cN).map(c => `<li><button type="button" class="card" data-i="${CAT.indexOf(c)}"><span class="card__ph"><img src="img/${c[1]}.jpg" alt="${esc(c[2])}" loading="lazy" width="480" height="640"></span><span class="card__b"><b>${esc(c[2])}</b><span>${esc(c[3])}</span><em>${PRICE[c[4]]}</em></span></button></li>`).join("");
  $("#cMore").parentElement.hidden = list.length <= cN;
}
$("#cat").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const c = CAT[b.dataset.i];
  openDlg(c[1], c[2], c[3], PRICE_LONG[c[4]], {what: WHAT[c[0]], comment: "Хочу похожий торт: " + c[2]});
});
$$("#cTabs button").forEach(b => b.addEventListener("click", () => { cT = b.dataset.t; cN = 8; $$("#cTabs button").forEach(x => x.setAttribute("aria-selected", x === b)); drawCat(); }));
$("#cMore").addEventListener("click", () => { cN += 8; drawCat(); });
drawCat();

/* ---------- stories ---------- */
$("#stories").innerHTML = STORIES.map((s, i) => `<li${i === 0 ? ' class="big"' : ""}><button type="button" data-i="${i}"><img src="img/${s[0]}.jpg" alt="${esc(s[1])}" loading="lazy" width="560" height="760"><span class="stories__b"><b>${esc(s[1])}</b><span>${esc(s[2])}</span></span></button></li>`).join("");
$("#stories").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const s = STORIES[b.dataset.i];
  openDlg(s[0], s[1], s[2], PRICE_LONG.m, {what: "Торт на день рождения", comment: "Хочу торт по своей идее, как " + s[1].toLowerCase()});
});

/* ---------- reviews ---------- */
$("#revs").innerHTML = REV.map(r => `<blockquote class="rv"><p>${esc(r[0])}</p><footer><b>${esc(r[1])}</b><span>${esc(r[2])}</span></footer></blockquote>`).join("");

/* ---------- calculator (signature) ---------- */
const cf = $("#cf"), cake = $("#cake");
const EX = {svad: ["w6829", "w6942", "w6865", "w6887"], dr: ["w6843", "w6837", "w6861", "w6887"], deti: ["w6849", "w6897", "w6861", "w6887"], yub: ["w6907", "w6837", "w6861", "w6887"]};
const OCC = {svad: "Свадебный торт", dr: "Торт на день рождения", deti: "Детский торт", yub: "Торт на юбилей"};
const TIER_W = [236, 180, 132, 92], TIER_H = [66, 58, 50, 44];
let lastT = 0, calc = {};
function wave(x, y, w, amp) {
  const n = Math.max(4, Math.round(w / 26)), step = w / n;
  let d = `M${x} ${y}`;
  for (let i = 0; i < n; i++) d += ` q${step / 2} ${amp * 2} ${step} 0`;
  return d;
}
function topDeco(occ, cx, y) {
  if (occ === "svad") return `<g class="deco"><path d="M${cx - 30} ${y - 6}q12-14 24-4" class="leaf"/><path d="M${cx + 30} ${y - 6}q-12-14-24-4" class="leaf"/><circle cx="${cx - 16}" cy="${y - 12}" r="11" class="fl1"/><circle cx="${cx + 14}" cy="${y - 13}" r="12" class="fl2"/><circle cx="${cx}" cy="${y - 22}" r="13" class="fl1"/><circle cx="${cx}" cy="${y - 22}" r="4" class="fl3"/></g>`;
  if (occ === "dr") return `<g class="deco">${[-22, 0, 22].map(dx => `<rect x="${cx + dx - 3}" y="${y - 30}" width="6" height="30" rx="2" class="cdl"/><path d="M${cx + dx} ${y - 44}c5 5 5 9 0 11-5-2-5-6 0-11z" class="flm"/>`).join("")}</g>`;
  if (occ === "deti") return `<g class="deco"><path d="M${cx} ${y - 48}l7 14 15 2-11 10 3 15-14-7-14 7 3-15-11-10 15-2z" class="star"/><circle cx="${cx - 34}" cy="${y - 9}" r="8" class="ball1"/><circle cx="${cx + 34}" cy="${y - 9}" r="8" class="ball2"/></g>`;
  return `<g class="deco"><rect x="${cx - 30}" y="${y - 30}" width="60" height="22" rx="4" class="plq"/><circle cx="${cx - 40}" cy="${y - 7}" r="7" class="bry"/><circle cx="${cx + 40}" cy="${y - 7}" r="7" class="bry"/><circle cx="${cx + 30}" cy="${y - 4}" r="5" class="bry2"/><circle cx="${cx - 30}" cy="${y - 4}" r="5" class="bry2"/></g>`;
}
function drawCalc() {
  const v = Object.fromEntries(new FormData(cf));
  const n = +v.n;
  const w = Math.max(2, Math.ceil(n * 0.15 * 2) / 2);
  const t = w <= 3.5 ? 1 : w <= 7 ? 2 : w <= 12 ? 3 : 4;
  const p = Math.round(w * 22) * 100, q = Math.round(w * 25) * 100;
  const range = p.toLocaleString("ru-RU") + "–" + rub(q);
  $("#cfNo").textContent = n;
  $("#rW").textContent = String(w).replace(".", ",") + " кг";
  $("#rT").textContent = t;
  $("#rP").textContent = range;
  const cx = 180, base = 268;
  let y = base, g = `<ellipse cx="${cx}" cy="${base + 6}" rx="${TIER_W[0] / 2 + 34}" ry="13" class="board"/>`;
  for (let i = 0; i < t; i++) {
    const tw = TIER_W[i] * (t === 1 ? 1.08 : 1), th = TIER_H[i] * (t === 1 ? 1.25 : 1), x = cx - tw / 2;
    y -= th;
    g += `<g class="tier${i >= lastT ? " grow" : ""}" style="animation-delay:${(i - lastT) * 90}ms"><rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="9" class="tk${i % 2 ? " alt" : ""}"/><path d="${wave(x + 4, y + 13, tw - 8, 6)}" class="drip"/><path d="M${x + 10} ${y + th - 9}h${tw - 20}" class="dots"/></g>`;
  }
  g += topDeco(v.occ, cx, y);
  cake.innerHTML = cake.querySelector("title").outerHTML + g;
  lastT = t;
  const ex = EX[v.occ][t - 1], c = CAT.find(x => x[1] === ex);
  $("#exImg").src = "img/" + ex + ".jpg"; $("#exImg").alt = c[2]; $("#exT").textContent = c[2];
  calc = {occ: v.occ, n, w, t, range};
}
cf.addEventListener("input", drawCalc);
drawCalc();
$("#cfGo").addEventListener("click", () => {
  const c = calc;
  toOrder(OCC[c.occ], `Расчёт на сайте: ${c.n} гостей, около ${String(c.w).replace(".", ",")} кг, ярусов ${c.t}, ${c.range} без оформления`, c.n);
});

/* ---------- date min: tomorrow ---------- */
const d1 = new Date(); d1.setDate(d1.getDate() + 1);
$("#fWhen").min = d1.toISOString().slice(0, 10);

/* ---------- lead form ---------- */
const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const sent = $("#sent"), failed = $("#failed"), sendBtn = form.querySelector('[type="submit"]');
form.addEventListener("input", e => { if (e.target.setCustomValidity) e.target.setCustomValidity(""); sent.hidden = failed.hidden = true; });
form.addEventListener("submit", async e => {
  e.preventDefault(); if (sendBtn.disabled) return;
  const f = form.elements;
  if (f.name.value.trim().length < 2) f.name.setCustomValidity("Укажите имя.");
  if (!/^(?:[78]\d{10}|\d{10})$/.test(f.phone.value.replace(/\D/g, ""))) f.phone.setCustomValidity("Проверьте номер телефона.");
  if (!form.reportValidity()) return;
  const comment = f.comment.value.trim().replace(/\s*\n\s*/g, "; ");
  const details = ["Макет torty-vladimir", "что: " + f.what.value, f.when.value && "дата: " + f.when.value.split("-").reverse().join("."), f.guests.value && "гостей: " + f.guests.value, f.filling.value && "начинка: " + f.filling.value, "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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
const fabTick = () => { const o = $("#zakaz").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 900 && o.top > innerHeight * .6); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();

/* ---------- fillings ---------- */
$$("[data-fill]").forEach(b => b.addEventListener("click", () => { form.elements.filling.value = b.dataset.fill; toOrder(); }));

/* ---------- MAX: ссылки на профиль нет, копируем номер ---------- */
$$("[data-max]").forEach(b => b.addEventListener("click", async () => {
  const t = b.textContent;
  try { await navigator.clipboard.writeText("+79046530945"); } catch { return; }
  b.textContent = "Номер скопирован, найдите нас в MAX";
  setTimeout(() => b.textContent = t, 2500);
}));
