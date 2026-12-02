const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rub = n => Math.round(n).toLocaleString("ru-RU").replace(/\s/g, "\u00a0") + "\u00a0₽";
const kgTxt = w => String(Math.round(w * 10) / 10).replace(".", ",") + " кг";
const esc = s => s.replace(/"/g, "&quot;");

/* ---------- меню ---------- */
const narrow = matchMedia("(max-width: 640px)");
function renderMenu(cat, full) {
  const list = MENU.map((m, i) => ({m, i})).filter(({m}) => cat === "all" || m.cat === cat);
  const cut = cat === "all" && narrow.matches && !full ? 8 : list.length;
  $("#menuMore").hidden = cut >= list.length;
  $("#menuMore").textContent = `Показать все ${list.length}`;
  $("#grid").innerHTML = list.slice(0, cut).map(({m, i}) =>
    `<article class="card"><button class="open" data-i="${i}" aria-label="Подробнее: ${esc(m.t)}"><img src="img/${m.img}.jpg" width="1000" height="1000" alt="${esc(m.t)}" loading="lazy"><span class="pt">${m.p}</span></button>
    <div class="cb"><h3>${m.t}</h3><p>${m.s}</p><a class="add" href="#zakaz" data-kind="${esc(m.t)}">Заказать</a></div></article>`).join("");
}
function tabs(box, onPick) {
  box.addEventListener("click", e => {
    const b = e.target.closest("button[data-cat]"); if (!b) return;
    $$("button", box).forEach(x => x.setAttribute("aria-selected", x === b));
    onPick(b.dataset.cat);
  });
}
renderMenu("all");
tabs($("#menu .tabs"), c => renderMenu(c));
$("#menuMore").addEventListener("click", () => renderMenu("all", true));

const dlg = $("#dlg");
$("#grid").addEventListener("click", e => {
  const b = e.target.closest("button.open"); if (!b) return;
  const m = MENU[b.dataset.i];
  $("#dlgImg").src = `img/${m.img}.jpg`; $("#dlgImg").alt = m.t;
  $("#dlgT").textContent = m.t; $("#dlgP").textContent = m.p; $("#dlgS").textContent = m.s; $("#dlgD").textContent = m.d;
  $("#dlgGo").dataset.kind = m.t;
  dlg.showModal();
});
$("#dlgX").addEventListener("click", () => dlg.close());
$("#dlgGo").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

/* заказ из карточки: дописываем в комментарий формы */
function addToComment(txt) {
  const c = $("#form").elements.comment;
  if (!c.value.includes(txt)) c.value = (c.value ? c.value + "\n" : "") + txt;
  setTimeout(() => c.focus({preventScroll: true}), calm ? 0 : 700);
}
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-kind]"); if (a) addToComment(a.dataset.kind + ": ");
});

/* ---------- весы праздника ---------- */
const sel = $("#fill");
sel.innerHTML = Object.entries(FGROUP).map(([g, name]) => `<optgroup label="${name}">${FILL.filter(f => f.g === g).map(f => `<option value="${f.id}"${f.id === "mya" ? " selected" : ""}>${f.n}, ${rub(f.kg)}/кг</option>`).join("")}</optgroup>`).join("");
const F = id => FILL.find(f => f.id === id);

// деления циферблата 0..10 кг
const CX = 210, CY = 360, R = 50, A0 = -120, A1 = 120;
const ang = kg => A0 + (A1 - A0) * Math.min(kg, 10) / 10;
$("#ticks").innerHTML = Array.from({length: 11}, (_, k) => {
  const a = (ang(k) - 90) * Math.PI / 180, r1 = k % 5 ? R - 6 : R - 12;
  const x1 = CX + Math.cos(a) * r1, y1 = CY + Math.sin(a) * r1, x2 = CX + Math.cos(a) * R, y2 = CY + Math.sin(a) * R;
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#234a3c" stroke-width="${k % 5 ? 2 : 3}"/>`;
}).join("");

function tierSvg(x, y, w, h, f, ribbon) {
  const id = "p" + Math.round(w);
  const stripes = Array.from({length: 4}, (_, i) => `<rect x="${x + 6}" y="${y + 16 + i * (h - 22) / 4}" width="${w - 12}" height="${(h - 22) / 8}" fill="${f.c[1]}" opacity=".9"/>`).join("");
  return `<g class="tier">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${f.c[0]}" stroke="#e7cfd6" stroke-width="2"/>
    ${stripes}
    <rect x="${x}" y="${y}" width="${w}" height="15" rx="9" fill="#ffd3e0"/>
    ${Array.from({length: Math.floor((w - 16) / 16) + 1}, (_, i) => `<ellipse cx="${x + 8 + i * 16}" cy="${y + 15}" rx="6" ry="${[7, 11, 6, 13, 8][i % 5]}" fill="#ffd3e0"/>`).join("")}
    ${ribbon ? `<rect x="${x}" y="${y + h - 16}" width="${w}" height="12" fill="#d7194f"/><rect x="${x}" y="${y + h - 14}" width="${w}" height="2" fill="#fff" opacity=".35"/>` : ""}
  </g>`;
}
function drawCake(w, f) {
  const tiers = w < 3 ? 1 : w < 6 ? 2 : 3;
  let dims;
  if (tiers === 1) { const wd = Math.min(180 + (w - 1.5) * 45, 250); dims = [[wd, 96 + (w - 1.5) * 8]]; }
  else if (tiers === 2) dims = [[200 + (w - 3) * 12, 72], [140 + (w - 3) * 8, 64]];
  else dims = [[Math.min(236 + (w - 6) * 4, 260), 70], [176, 62], [118, 56]];
  let y = 250, out = "";
  dims.forEach(([wd, h], i) => { y -= h; out += tierSvg(210 - wd / 2, y, wd, h, f, i === 0); });
  out += `<use href="#bow" x="182" y="${y - 30}" width="56" height="36" style="color:#d7194f"/>`;
  if ($("#surp").checked) out += `<text x="${210}" y="${y - 40}" text-anchor="middle" style="font:700 22px Caveat,cursive;fill:#234a3c">сюрприз!</text>`;
  $("#cake").innerHTML = out;
  return tiers;
}
let last = null;
function calc() {
  const g = +$("#guests").value, f = F(sel.value), surp = $("#surp").checked;
  let w = Math.max(1.5, Math.round(g * 0.17 * 10) / 10);
  const tiers = drawCake(w, f);
  $("#gOut").textContent = g;
  $("#needle").setAttribute("transform", `rotate(${ang(w)} ${CX} ${CY})`);
  $("#scKg").textContent = kgTxt(w);
  const base = w * f.kg, disc = w >= 7 ? .15 : w >= 5 ? .1 : 0, price = Math.round(base * (1 - disc) / 50) * 50;
  $("#rW").textContent = kgTxt(w); $("#rT").textContent = tiers; $("#rP").textContent = rub(price);
  $("#rD").textContent = disc ? `скидка ${disc * 100}% за большой торт` : w >= 4 ? "от 5 кг скидка 10%" : "";
  $("#fDesc").textContent = f.d;
  $("#rNote").textContent = surp ? "Оформление в подарок. Фигурки, цветы, ягоды и топперы оплачиваются отдельно." : "Цена за торт с простым кремовым оформлением. Декор по вашей идее считается отдельно.";
  last = `Расчёт: ${g} гостей, ${kgTxt(w)}, ${tiers} ${tiers === 1 ? "ярус" : "яруса"}, начинка ${f.n}${surp ? ", Дизайн-сюрприз" : ""}, примерно ${rub(price)}`;
}
["input", "change"].forEach(ev => { $("#guests").addEventListener(ev, calc); sel.addEventListener(ev, calc); $("#surp").addEventListener(ev, calc); });
$("#toOrder").addEventListener("click", () => addToComment(last));
calc();

/* ---------- начинки ---------- */
const ft = $("#ftabs");
ft.innerHTML = `<button role="tab" aria-selected="true" data-cat="all">Все</button>` + Object.entries(FGROUP).map(([g, n]) => `<button role="tab" aria-selected="false" data-cat="${g}">${n}</button>`).join("");
function renderFills(g, full) {
  const list = FILL.filter(f => g === "all" || f.g === g), cut = narrow.matches && !full ? 6 : list.length;
  $("#fillMore").hidden = cut >= list.length; $("#fillMore").textContent = `Показать все ${list.length}`;
  $("#fgrid").innerHTML = list.slice(0, cut).map(f => {
    const lay = f.ph ? `<img src="img/${f.ph}.jpg" width="1000" height="1000" alt="Разрез торта ${esc(f.n)}" loading="lazy">` : "";
    const bg = f.ph ? "" : ` style="background:repeating-linear-gradient(180deg,${f.c[0]} 0 18px,${f.c[1]} 18px 26px,#fff 26px 30px)"`;
    return `<article class="fc"><div class="lay"${bg} aria-hidden="${f.ph ? "false" : "true"}">${lay}</div><div class="fb"><h3>${f.n}<small>${rub(f.kg)}/кг</small></h3><p>${f.d}</p>${f.hit ? `<span class="hit">хит сезона</span>` : ""}</div></article>`;
  }).join("");
}
let fCat = "all";
renderFills("all");
tabs(ft, c => renderFills(fCat = c));
$("#fillMore").addEventListener("click", () => renderFills(fCat, true));

/* ---------- работы ---------- */
$("#gal").innerHTML = GALLERY.map(([f, t], i) => `<button data-big="img/${f}.jpg" class="${i >= 12 ? "hid" : ""}" aria-label="${esc(t)}"><img src="img/${f}.jpg" width="1000" height="1000" alt="${esc(t)}" loading="lazy"></button>`).join("");
$("#more").addEventListener("click", e => { $$("#gal .hid").forEach(b => b.classList.remove("hid")); e.currentTarget.parentElement.remove(); });
const lb = $("#lb");
$("#gal").addEventListener("click", e => {
  const b = e.target.closest("button[data-big]"); if (!b) return;
  $("#lbImg").src = b.dataset.big; $("#lbImg").alt = b.getAttribute("aria-label"); lb.showModal();
});
$("#lbX").addEventListener("click", () => lb.close());
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });

$("#revs").innerHTML = REVIEWS.map(([n, t]) => `<figure class="rev"><p>${t}</p><cite>${n}</cite></figure>`).join("");
$("#faqs").innerHTML = FAQ.map((q, i) => `<details ${i ? "" : "open"}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("");

/* нижняя панель прячется у формы */
const bar = $("#bar");
new IntersectionObserver(([en]) => bar.style.visibility = en.isIntersecting ? "hidden" : "visible").observe($("#zakaz"));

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
  const details = ["Макет tortiki-kamyshlov", f.when.value.trim() && "когда: " + f.when.value.trim(), f.how.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});
