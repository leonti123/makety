const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";

/* ---------- menu ---------- */
const nav = $("#nav"), burger = $("#burger");
burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* ---------- dialog ---------- */
const dlg = $("#dlg");
let dlgOrder = "";
function openDlg(img, title, text, price, order) {
  $("#dImg").src = "img/" + img + ".jpg"; $("#dImg").alt = title;
  $("#dTitle").textContent = title; $("#dText").textContent = text || "";
  $("#dPrice").textContent = price || ""; $("#dPrice").hidden = !price;
  dlgOrder = order; dlg.showModal();
}
$(".dlg__x").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("#dOrder").addEventListener("click", () => { dlg.close(); toOrder(dlgOrder.what, dlgOrder.comment); });

/* ---------- works ---------- */
const wGrid = $("#works-grid"), wMore = $("#wMore");
let wG = "all", wN = 12;
function drawWorks() {
  const list = WORKS.filter(w => wG === "all" || w[2].split(" ").includes(wG));
  wGrid.innerHTML = list.slice(0, wN).map(w => `<li><button type="button" data-i="${WORKS.indexOf(w)}"><img src="img/${w[0]}.jpg" alt="${esc(w[1])}" loading="lazy" width="675" height="900"><span>${esc(w[1])}</span></button></li>`).join("");
  wMore.parentElement.hidden = list.length <= wN;
}
wGrid.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const w = WORKS[b.dataset.i];
  openDlg(w[0], w[1], "Похожий торт сделаю под ваш праздник: подберём начинку, вес и цвета.", "", {what: "Торт на праздник", comment: "Хочу похожий торт: " + w[1]});
});
$$("#wTabs button").forEach(b => b.addEventListener("click", () => { wG = b.dataset.g; wN = 12; $$("#wTabs button").forEach(x => x.setAttribute("aria-selected", x === b)); drawWorks(); }));
wMore.addEventListener("click", () => { wN += 12; drawWorks(); });
drawWorks();

/* ---------- catalog ---------- */
const WHAT = {"sugar-pic": "Торт с сахарной картинкой", "tiramisu": "Малиновый тирамису", "basque": "Баскский чизкейк", "moti": "Моти-чизкейки", "bento-lera": "Бенто-торт", "cupcakes-guests": "Капкейки", "cupcake-roses": "Капкейки"};
let cT = "cake";
function drawCat() {
  const list = CAT.filter(c => c[0] === cT);
  $("#cat").innerHTML = list.map(c => { const ask = c[5] === "по запросу"; return `<li><button type="button" data-i="${CAT.indexOf(c)}"><img src="img/${c[1]}.jpg" alt="${esc(c[2])}" loading="lazy" width="675" height="900"><div class="cat__b"><h3>${esc(c[2])}</h3><p>${esc(c[3])}</p><div class="cat__f"><span class="cat__w">${esc(c[4])}</span><span class="cat__p${ask ? " cat__p--ask" : ""}">${esc(c[5])}</span></div></div></button></li>`; }).join("");
  $("#cNote").hidden = cT !== "season";
}
$("#cat").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const c = CAT[b.dataset.i];
  const price = c[5] === "по запросу" ? "Цена по запросу" : c[5] + (c[4] && c[4] !== "по запросу" ? ", " + c[4] : "");
  openDlg(c[1], c[2], c[3], price, {what: WHAT[c[1]] || (c[0] === "cake" ? "Торт на праздник" : "Другое"), comment: "Хочу заказать: " + c[2]});
});
$$("#cTabs button").forEach(b => b.addEventListener("click", () => { cT = b.dataset.t; $$("#cTabs button").forEach(x => x.setAttribute("aria-selected", x === b)); drawCat(); }));
drawCat();

/* ---------- note for Elena ---------- */
const nf = $("#noteForm"), guests = $("#guests");
const WHO = {girl: "для дочки", boy: "для сына", her: "для неё", him: "для него", family: "для всей семьи"};
const MOOD = {soft: "нежный", bright: "яркий", berry: "с ягодами", choco: "шоколадный", calm: "лаконичный"};
const GET = {"0": "заберу в Яреге", "300": "доставка в Шудаяг", "500": "доставка в Ухту"};
const kgTxt = k => String(k).replace(".", ",") + " кг";
let noteSummary = "";
function drawNote() {
  const v = Object.fromEntries(new FormData(nf));
  const g = +guests.value;
  $("#gOut").textContent = g;
  const kg = Math.max(1.5, Math.ceil(g * 0.15 * 2) / 2);
  const rate = +v.fill, del = +v.get;
  $("#tW").textContent = kgTxt(kg);
  $("#tP").textContent = rate ? "≈ " + rub(kg * rate) : "от " + rub(kg * 2400);
  $("#tD").textContent = del ? rub(del) : "бесплатно";
  $("#wHint").textContent = g * 0.15 < 1.5 ? "Минимальный вес торта 1,5 кг, этого хватит с запасом" : "Около 150 г торта на гостя";
  const fillTxt = rate === 2500 ? "начинка с чизкейком внутри" : rate ? "классическая начинка" : "начинку посоветуйте";
  const txt = `Торт ${WHO[v.who]} на ${v.why === "без повода" ? "праздник без повода" : v.why}, гостей ${g}, настроение ${MOOD[v.mood]}, ${fillTxt}, ${GET[v.get]}.`;
  $("#tagText").textContent = txt;
  noteSummary = `${txt} Примерно ${kgTxt(kg)}.`;
  const kidish = v.who === "girl" || v.who === "boy";
  const scored = WORKS.filter(w => w[2] !== "season").map((w, i) => {
    let s = 0; if (w[3].split(" ").includes(v.mood)) s += 3;
    const to = w[4].split(" ");
    if (to.includes(v.who)) s += 2; if (kidish && to.includes("kid")) s += 1;
    return [s, i, w];
  }).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, 3);
  $("#tagPics").innerHTML = scored.map(([, , w]) => `<li><img src="img/${w[0]}.jpg" alt="${esc(w[1])}" title="${esc(w[1])}" loading="lazy" width="200" height="200"></li>`).join("");
}
nf.addEventListener("change", drawNote); guests.addEventListener("input", drawNote);
drawNote();
$("#noteSend").addEventListener("click", () => {
  const get = new FormData(nf).get("get");
  toOrder("Торт на праздник", "Записка: " + noteSummary, {"0": "самовывоз Ярега", "300": "доставка Шудаяг", "500": "доставка Ухта"}[get]);
});

/* ---------- order helpers ---------- */
const form = $("#form");
function toOrder(what, comment, get) {
  const f = form.elements;
  if (what) f.what.value = what;
  if (comment) f.comment.value = comment;
  if (get) $$('#form input[name="get"]').forEach(r => r.checked = r.value === get);
  $("#order").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  setTimeout(() => f.name.focus({preventScroll: true}), 600);
}
$$("[data-order]").forEach(b => b.addEventListener("click", () => toOrder(b.dataset.order, b.dataset.order === "Новогодний бокс" ? "Хочу записаться на новогодний бокс, количество: " : "")));

/* ---------- date min: 5 days ahead ---------- */
const d5 = new Date(); d5.setDate(d5.getDate() + 5);
$("#fWhen").min = d5.toISOString().slice(0, 10);

/* ---------- fillings ---------- */
$("#fills").innerHTML = FILL.map(f => `<li><img src="img/${f[0]}.jpg" alt="Разрез: ${esc(f[1])}" loading="lazy" width="700" height="440"><div><h3>${esc(f[1])}${f[3] === "cheese" ? ' <span class="fl-badge">2 500 ₽ за кг</span>' : f[3] === "new" ? ' <span class="fl-badge fl-badge--new">новинка</span>' : ""}</h3><p>${esc(f[2])}</p></div></li>`).join("");
$("#fmore").innerHTML = FILL_MORE.map(x => `<li>${esc(x)}</li>`).join("");

/* ---------- reviews ---------- */
$("#revs").innerHTML = REV.map(r => `<blockquote class="rv"><span class="stars" aria-label="5 из 5">★★★★★</span><p>${esc(r[0])}</p><footer><b>${esc(r[1])}</b><span>${esc(r[2])}</span></footer></blockquote>`).join("");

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
  const details = ["Макет torty-uhta", "что: " + f.what.value, f.when.value && "дата: " + f.when.value.split("-").reverse().join("."), "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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
