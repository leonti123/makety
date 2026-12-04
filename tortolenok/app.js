const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const rub = n => Math.round(n).toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";
const kg = n => (Math.round(n * 10) / 10).toString().replace(".", ",") + " кг";
const smooth = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/* ---------- menu ---------- */
const nav = $(".nav"), burger = $(".burger");
burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
$$(".nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

/* ---------- catalog ---------- */
const catGrid = $("#catGrid");
catGrid.innerHTML = CAT.map(c => `<button class="card" data-id="${c.id}" data-g="${c.g}">
  <span class="ph"><img src="img/${c.img}.jpg" alt="${esc(c.t)}" loading="lazy" width="570" height="760"></span>
  ${c.id === "donut" ? '<span class="bowtag">Есть только у меня</span>' : ""}${c.id === "bento" ? '<span class="bowtag">Можно за полдня</span>' : ""}
  <span class="ct"><h3>${esc(c.t)}</h3><span class="pr"><b>${esc(c.p)}</b><small>${esc(c.min)}</small></span></span></button>`).join("");
$$(".tabs button").forEach(b => b.addEventListener("click", () => {
  $$(".tabs button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
  $$(".card", catGrid).forEach(c => c.hidden = b.dataset.g !== "all" && c.dataset.g !== b.dataset.g);
}));
const dlg = $("#dlg");
catGrid.addEventListener("click", e => {
  const b = e.target.closest(".card"); if (!b) return;
  const c = CAT.find(x => x.id === b.dataset.id);
  $("#dImg").src = `img/${c.img}.jpg`; $("#dImg").alt = c.t;
  $("#dT").textContent = c.t; $("#dP").textContent = c.p; $("#dMin").textContent = c.min; $("#dD").textContent = c.d;
  $("#dLi").innerHTML = c.li.map(x => `<li>${esc(x)}</li>`).join("");
  $("#dOrder").dataset.order = c.t; dlg.showModal();
});
$$(".dlg-x").forEach(x => x.addEventListener("click", () => x.closest("dialog").close()));
$$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

/* ---------- fillings ---------- */
const COL = {choco: "#7a4a2e", berry: "#ec3d8c", fruit: "#ffb21f", pistachio: "#7bb547", caramel: "#d58a2a", classic: "#7a2fc4", kids: "#4ea8f5", coffee: "#6b4a3a", nut: "#a0703a"};
const fGrid = $("#fillGrid");
fGrid.innerHTML = FIL.map(f => `<article class="fil" data-t="${f[3].join(" ")}" style="--c:${COL[f[3][0]] || "#ec3d8c"}">
  <div class="fil-h"><h3>${esc(f[0])}${f[5] ? '<span class="new">новинка</span>' : ""}</h3><span class="pk">${rub(f[1])}/кг</span></div>
  <span class="mw">от ${kg(f[2])}${f[3].includes("nonut") ? " · без орехов" : ""}</span><p>${esc(f[4])}</p></article>`).join("");
$("#fTags").innerHTML = FTAGS.map((t, i) => `<button class="${i ? "" : "on"}" data-t="${t[0]}">${t[1]}</button>`).join("");
$("#fillMore").addEventListener("click", () => fGrid.classList.remove("clip"));
$("#fTags").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; fGrid.classList.remove("clip");
  $$("#fTags button").forEach(x => x.classList.toggle("on", x === b));
  $$(".fil", fGrid).forEach(f => f.hidden = b.dataset.t !== "all" && !f.dataset.t.split(" ").includes(b.dataset.t));
});

/* ---------- gallery ---------- */
const ALL = []; { const ks = Object.keys(GAL).filter(k => k !== "ny"); const mx = Math.max(...ks.map(k => GAL[k].length));
  for (let i = 0; i < mx; i++) ks.forEach(k => GAL[k][i] !== undefined && ALL.push(GAL[k][i])); ALL.push(...GAL.ny); }
let gTag = "all", gShown = 12;
$("#gTags").innerHTML = GTAGS.map((t, i) => `<button class="${i ? "" : "on"}" data-t="${t[0]}">${t[1]}</button>`).join("");
function renderGal() {
  const list = gTag === "all" ? ALL : GAL[gTag];
  $("#gal").innerHTML = list.slice(0, gShown).map(i => `<button data-src="img/g${i}.jpg" aria-label="Открыть фото работы"><img src="img/g${i}.jpg" alt="Торт ТортоЛенок" loading="lazy" width="615" height="820"></button>`).join("");
  $("#more").hidden = gShown >= list.length;
}
$("#gTags").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("#gTags button").forEach(x => x.classList.toggle("on", x === b)); gTag = b.dataset.t; gShown = 12; renderGal(); });
$("#more").addEventListener("click", () => { gShown += 12; renderGal(); });
renderGal();
const lb = $("#lb");
document.addEventListener("click", e => { const b = e.target.closest("#gal button, .shot"); if (!b) return; $("#lbImg").src = b.dataset.src; lb.showModal(); });

/* ---------- reviews ---------- */
const RC = ["#ec3d8c", "#7a2fc4", "#14a98b", "#ffc43d", "#4ea8f5"];
$("#revGrid").innerHTML = REV.map((r, i) => `<article class="rev" style="--c:${RC[i % 5]}"><div class="stars" aria-label="5 из 5">★★★★★</div><p>${esc(r.t)}</p>
  <footer>${r.img ? `<button class="shot" data-src="img/${r.img}.jpg" aria-label="Открыть скриншот отзыва"><img src="img/${r.img}.jpg" alt="" loading="lazy"></button>` : ""}<span><b>${esc(r.n)}</b>${esc(r.s)}</span></footer></article>`).join("");

$("#revMore").addEventListener("click", () => $("#revGrid").classList.remove("clip"));

/* ---------- праздничный чек ---------- */
const fSel = $("#filSel");
fSel.innerHTML = FIL.map((f, i) => `<option value="${i}">${esc(f[0])} · ${rub(f[1])}/кг, от ${kg(f[2])}</option>`).join("");
const val = n => ($(`input[name="${n}"]:checked`) || {}).value;
let lastCheck = null;
function calc() {
  const kind = val("kind"), guests = +$("#guests").value;
  $("#guestsOut").textContent = guests;
  $$(".q[data-for]").forEach(q => q.hidden = !q.dataset.for.split(" ").includes(kind));
  const lines = [], fil = FIL[+fSel.value];
  let sub = 0, weight = 0, note = "Декор по фото или эскизу посчитаю отдельно.", title = "", filling = "", freeDel = false;
  const want = guests * 0.15;
  if (kind === "cake" || kind === "tier" || kind === "number") {
    const per = kind === "tier" ? 3000 : kind === "number" ? 2500 : fil[1];
    const min = kind === "tier" ? Math.max(4, fil[2]) : kind === "number" ? 1.2 : fil[2];
    weight = Math.max(min, Math.round(want * 10) / 10);
    title = kind === "tier" ? "Ярусный торт" : kind === "number" ? "Торт-цифра" : "Торт";
    filling = kind === "number" ? "Медовые коржи, крем-чиз" : fil[0];
    lines.push([`${title}, ${filling}`, ""], [`${kg(weight)} × ${rub(per)}`, rub(weight * per)]);
    sub = weight * per;
    $("#weightHint").textContent = weight > want + .05 ? `Минимальный вес ${kg(min)}, хватит на ${Math.floor(weight / .15)} гостей` : `≈ 150 г на гостя, торт ${kg(weight)}`;
    const cv = kind === "number" ? "cream" : val("cover");
    if (cv === "ganache") { lines.push(["Покрытие ганаш", rub(weight * 100)]); sub += weight * 100; }
    if (cv === "velour") { lines.push(["Покрытие велюр", rub(700)]); sub += 700; }
    if (kind === "tier") { freeDel = true; note = "В цене конструкция с осью и опорами, коробка и доставка по городу. Декор посчитаю по эскизу."; }
    if (weight >= 10) freeDel = true;
  } else if (kind === "bento" || kind === "bentobig") {
    title = kind === "bento" ? "Бенто 500 г" : "Бенто 1–1,5 кг";
    if (kind === "bento") { weight = .5; sub = 1800; lines.push(["Бенто 500 г, надпись до 6 слов", rub(1800)]); }
    else { weight = Math.min(1.5, Math.max(1, Math.round(want * 10) / 10)); sub = weight * 2400; lines.push([`Бенто ${kg(weight)} × ${rub(2400)}`, rub(sub)]);
      $("#weightHint").textContent = `Бенто ${kg(weight)}, на ${Math.max(4, Math.floor(weight / .15))}–${Math.ceil(weight / .12)} гостей`; }
    $$("#bentoAdd input:checked").forEach(c => { const [p, t] = c.value.split("|"); lines.push([t, "+" + rub(+p)]); sub += +p; });
    note = "Ягоды и топперы на бенто не ставлю. Кремовый рисунок от 200 до 400 ₽, по сложности.";
  } else if (kind === "bomb") {
    const [p, d, w] = val("bomb").split("|"); title = "Торт-бомба";
    lines.push([`Торт-бомба d${d} см, ${w} кг`, rub(+p)]); sub = +p;
    note = "В цене тубус, молоточек, бенгальский огонь, топпер и декор. Сахарная печать и фигуры отдельно.";
  }
  const urg = +val("when");
  if (urg) { const a = sub * urg / 100; lines.push([urg === 15 ? "Заказ за сутки +15%" : "Срочно в выходные +20%", "+" + rub(a)]); sub += a; }
  const [dp, dt] = val("cget").split("|");
  let del = +dp;
  if (del && freeDel && dp !== "1000") { lines.push([dt.replace(" (от)", ""), "бесплатно"]); del = 0; }
  else if (del) lines.push([dt.replace(" (от)", ""), "от " + rub(del)]);
  else lines.push(["Самовывоз, ЖК Фаворит", "0 ₽"]);
  const total = Math.round((sub + del) / 10) * 10;
  $("#rLines").innerHTML = lines.map(l => `<div class="r-line${l[1] ? "" : " muted"}"><span>${esc(l[0])}</span><b>${esc(l[1])}</b></div>`).join("");
  $("#rTotal").textContent = (del ? "от " : "") + rub(total);
  $("#rDep").textContent = rub(Math.round(total * .3 / 10) * 10);
  $("#rNote").textContent = note;
  $("#rTotal").classList.remove("flash"); void $("#rTotal").offsetWidth; $("#rTotal").classList.add("flash");
  lastCheck = {kind, title, filling, weight, guests, total, lines};
}
$("#check").addEventListener("input", calc); $("#check").addEventListener("change", calc);
calc();

/* ---------- order ---------- */
const what = $("#what");
what.innerHTML = ["Помогите выбрать", ...CAT.map(c => c.t), "Свадебный торт", "Ярусный торт"].map(x => `<option>${esc(x)}</option>`).join("");
$("#filling").innerHTML = ["Помогите выбрать", ...FIL.map(f => f[0]), "Начинка для бенто", "Начинка для торта-бомбы", "Торт-цифра: медовые коржи"].map(x => `<option>${esc(x)}</option>`).join("");
const setSel = (sel, t) => { const o = [...sel.options].find(o => o.text === t); if (o) sel.value = o.text; };
function toOrder() { $("#order").scrollIntoView({behavior: smooth()}); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-order]"); if (!b) return;
  setSel(what, b.dataset.order); if (dlg.open) dlg.close(); toOrder();
});
const KMAP = {cake: "Торт на день рождения", bento: "Бенто-торт 500 г", bentobig: "Бенто 1–1,5 кг", bomb: "Торт-бомба", tier: "Ярусный торт", number: "Торт-цифра или буква"};
$("#sendCheck").addEventListener("click", () => {
  const c = lastCheck; if (!c) return;
  setSel(what, KMAP[c.kind]);
  if (c.kind === "cake" || c.kind === "tier") setSel($("#filling"), c.filling);
  else if (c.kind === "number") setSel($("#filling"), "Торт-цифра: медовые коржи");
  else if (c.kind === "bomb") setSel($("#filling"), "Начинка для торта-бомбы"); else setSel($("#filling"), "Начинка для бенто");
  if (c.kind !== "bomb" && c.kind !== "bento") $("#fGuests").value = `${c.guests} гостей, ${kg(c.weight)}`;
  if (val("cget") && !val("cget").startsWith("0")) $('input[name="get"][value="Доставка"]', $("#form")).checked = true;
  $("#fComment").value = "Расчёт: " + c.lines.filter(l => l[1]).map(l => `${l[0]} ${l[1]}`).join("; ") + `; итого ${$("#rTotal").textContent}`;
  toOrder();
});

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
  const details = ["Макет tortolenok", "что: " + f.what.value, f.when.value.trim() && "когда: " + f.when.value.trim(), f.guests.value.trim() && "гостей/вес: " + f.guests.value.trim(), "начинка: " + f.filling.value, "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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
