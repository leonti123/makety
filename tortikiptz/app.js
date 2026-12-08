const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const form = $("#zakaz");

/* ---------- menu ---------- */
const burger = $("#burger"), nav = $("#nav");
burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
$$("#nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

/* ---------- order helper ---------- */
function toOrder(what, comment, guests) {
  if (what) form.elements.what.value = what;
  if (comment) form.elements.comment.value = comment;
  if (guests) form.elements.guests.value = guests;
  form.elements.kind.value = /Мастер-класс/.test(what || "") ? "Мастер-класс" : "Торт или десерты";
  $("#kontakty").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  setTimeout(() => form.elements.name.focus({preventScroll: true}), 600);
}
$$("[data-order]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); toOrder(a.dataset.order); }));

/* ---------- new year ---------- */
$("#nyGrid").innerHTML = NEWYEAR.map(n => `<article class="nyc"><img src="img/${n.img}.webp" alt="${esc(n.name)}" loading="lazy"><div><h3>${esc(n.name)}</h3><p>${esc(n.text)}</p><b>${esc(n.price)}</b></div></article>`).join("");

/* ---------- catalog + dialog ---------- */
$("#catGrid").innerHTML = CATALOG.map(c => `<button class="card" type="button" data-id="${c.id}"><img src="img/${c.img}.webp" alt="${esc(c.name)}" loading="lazy"><span class="card__b"><h3>${esc(c.name)}</h3><span class="card__s">${esc(c.short)}</span><span class="card__p"><b>${esc(c.price)}</b><span>Подробнее</span></span></span></button>`).join("");
const dlg = $("#dlg");
$$("#catGrid .card").forEach(b => b.addEventListener("click", () => {
  const c = CATALOG.find(x => x.id === b.dataset.id);
  $("#dlgBody").innerHTML = `<img src="img/${c.img}.webp" alt="${esc(c.name)}"><div class="dlg__in"><h3>${esc(c.name)}</h3><p class="dlg__price">${esc(c.price)}</p><p>${esc(c.text)}</p><table>${c.rows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</table><button class="btn btn--pink btn--wide" type="button" id="dlgGo">Заказать ${esc(c.name.toLowerCase())}</button></div>`;
  $("#dlgGo").addEventListener("click", () => { dlg.close(); toOrder(c.fill); });
  dlg.showModal();
}));
[dlg, $("#lb")].forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

/* ---------- sweet table planner ---------- */
const PL = [
  {k:"tort", n:"Торт", img:"c-tort", kg:2000, on:true},
  {k:"cup", n:"Капкейки", img:"c-cup", p:200, min:4, on:true},
  {k:"trifle", n:"Трайфлы 200 г", img:"c-trifle", p:280, min:4, on:true},
  {k:"honey", n:"Медовые пирожные", img:"c-honey", p:230, min:4},
  {k:"pops", n:"Кейк-попсы", img:"c-pops", p:150, min:5},
  {k:"madlen", n:"Мадлен", img:"c-madlen", p:95, min:5},
  {k:"beze", n:"Безе на палочке", img:"c-beze", p:100, min:5},
  {k:"kart", n:"Картошка", img:"c-kart", p:75, min:4}
];
$("#picks").insertAdjacentHTML("beforeend", PL.map(x => `<label class="pick"><input type="checkbox" value="${x.k}" ${x.on ? "checked" : ""}><img src="img/${x.img}.webp" alt=""><span>${x.n}<small>${x.kg ? "от " + rub(x.kg) + " за кг" : rub(x.p) + " за шт"}</small></span></label>`).join(""));
const gIn = $("#gIn"), gOut = $("#gOut");
let plan = null;
function drawPlan() {
  const g = +gIn.value; gOut.textContent = g;
  const sel = $$("#picks input:checked").map(i => PL.find(x => x.k === i.value));
  const cake = sel.find(x => x.kg), small = sel.filter(x => !x.kg);
  const per = cake ? 1 : 2;
  const rows = [];
  if (cake) { const w = Math.max(1, Math.ceil(g * 0.15 * 2) / 2); rows.push({x:cake, label:String(w).replace(".", ",") + " кг", sum:Math.round(w * cake.kg), q:w, size:150}); }
  small.forEach(x => { const q = Math.max(x.min, Math.ceil(g * per / small.length)); rows.push({x, label:"×" + q, sum:q * x.p, q, size:Math.min(116, 78 + q)}); });
  const del = $("#pDel").checked ? 400 : 0;
  const total = rows.reduce((a, r) => a + r.sum, 0) + del;
  $("#tableCloth").innerHTML = rows.length ? rows.map(r => `<div class="plate"><img src="img/${r.x.img}.webp" alt="" style="width:${r.size}px;height:${r.size}px"><b>${r.label}</b><small>${r.x.n}</small></div>`).join("") : `<p class="table__empty">Отметьте хотя бы один десерт</p>`;
  $("#pList").innerHTML = rows.map(r => `<li><span>${r.x.n}, ${r.x.kg ? r.label : r.q + " шт"}</span><span>${rub(r.sum)}</span></li>`).join("") + (del ? `<li><span>Доставка по городу</span><span>${rub(del)}</span></li>` : "");
  $("#pTotal").textContent = total ? "≈ " + rub(total) : "0 ₽";
  plan = {g, rows, total, del};
}
$("#stol").addEventListener("input", drawPlan);
drawPlan();
$("#pGo").addEventListener("click", () => {
  if (!plan.rows.length) return;
  const txt = plan.rows.map(r => `${r.x.n} ${r.x.kg ? r.label : r.q + " шт"}`).join(", ");
  if (plan.del) form.elements.get.value = "доставка";
  toOrder("Сладкий стол", `Расчёт на сайте: ${plan.g} гостей. ${txt}. Примерно ${rub(plan.total)}`, plan.g);
});

/* ---------- fillings ---------- */
$("#fFill").insertAdjacentHTML("beforeend", FILLINGS.map(f => `<option>${esc(f.n)}</option>`).join(""));
$("#fillGrid").innerHTML = FILLINGS.map(f => `<article class="fill"><span class="fill__cut" aria-hidden="true">${f.c.map((c, i) => `<i style="background:${c};flex:${i === 0 ? 1.6 : 1}"></i>`).join("")}</span><div><h3>${esc(f.n)}</h3><ul>${f.l.map(l => `<li>${esc(l)}</li>`).join("")}</ul><button type="button" data-fill="${esc(f.n)}">Хочу с этой начинкой</button></div></article>`).join("");
$$("[data-fill]").forEach(b => b.addEventListener("click", () => { form.elements.filling.value = b.dataset.fill; toOrder(form.elements.what.value || "Торт"); }));

/* ---------- master classes ---------- */
$("#mkGrid").innerHTML = MK.map(m => `<article class="mkc"><img src="img/${m.img}.webp" alt="${esc(m.name)}" loading="lazy"><div><h3>${esc(m.name)}</h3><p>${esc(m.text)}</p><div class="mkc__meta"><span class="pr">${m.price}</span><span>${m.time}</span>${m.group ? `<span>${m.group}</span>` : ""}</div></div></article>`).join("");
$$("#mkGrid .mkc").forEach((c, i) => { c.style.cursor = "pointer"; c.addEventListener("click", () => toOrder("Мастер-класс: " + MK[i].name)); });

/* ---------- gallery ---------- */
let gCat = "all", gShown = 12;
$("#galTabs").innerHTML = GAL_CATS.map(([k, n]) => `<button type="button" role="tab" data-c="${k}" aria-selected="${k === "all"}">${n}</button>`).join("");
function drawGal() {
  const list = GALLERY.filter(g => gCat === "all" || g[1] === gCat);
  $("#galGrid").innerHTML = list.slice(0, gShown).map(g => `<button type="button" data-src="${g[0]}" data-cap="${esc(g[2])}"><img src="img/${g[0]}.webp" alt="${esc(g[2])}" loading="lazy"><span>${esc(g[2])}</span></button>`).join("");
  $("#galMore").hidden = list.length <= gShown;
}
$("#galTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; gCat = b.dataset.c; gShown = 12; $$("#galTabs button").forEach(x => x.setAttribute("aria-selected", x === b)); drawGal(); });
$("#galMore").addEventListener("click", () => { gShown += 12; drawGal(); });
$("#galGrid").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $("#lbImg").src = `img/${b.dataset.src}.webp`; $("#lbImg").alt = b.dataset.cap; $("#lbCap").textContent = b.dataset.cap; $("#lb").showModal(); });
drawGal();

/* ---------- reviews, faq ---------- */
$("#revGrid").innerHTML = REVIEWS.map(r => `<article class="rev"><div class="rev__stars" aria-label="5 из 5">★★★★★</div><p>${esc(r[0])}</p><footer>${esc(r[1])}<small>${esc(r[2])}, отзыв ВКонтакте</small></footer></article>`).join("");
$("#faqList").innerHTML = FAQ.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("");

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
  const details = ["Макет tortikiptz", f.kind.value, f.what.value && "что: " + f.what.value, f.when.value && "дата: " + f.when.value.split("-").reverse().join("."), f.guests.value && "гостей: " + f.guests.value, f.filling.value && "начинка: " + f.filling.value, "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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
const fabTick = () => { const o = $("#kontakty").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 900 && o.top > innerHeight * .6); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();

/* ---------- MAX: профиля нет, копируем номер ---------- */
$$("[data-max]").forEach(b => b.addEventListener("click", async () => {
  const span = b.querySelector("span"), t = span.textContent;
  try { await navigator.clipboard.writeText(PHONE); } catch { return; }
  span.textContent = "номер скопирован, найдите в MAX";
  setTimeout(() => span.textContent = t, 2500);
}));
