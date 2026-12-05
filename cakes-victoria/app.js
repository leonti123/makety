const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const smooth = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";
const kg = w => (Math.round(w * 10) / 10).toString().replace(".", ",") + " кг";

/* menu */
const burger = $(".burger"), nav = $(".nav");
burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* catalog */
const card = c => `<button class="card${c[0] === "3d" ? " card--3d" : ""}" type="button" data-id="${c[0]}">
  <span class="card__ph"><img src="img/${c[5][0]}.jpg" alt="${esc(c[2])}" loading="lazy">${c[5].length > 1 ? `<span class="card__n">${c[5].length} фото</span>` : ""}</span>
  <span class="card__b"><strong class="ct">${esc(c[2])}</strong><span class="card__d">${esc(c[6])}</span><span class="price"><b>${esc(c[3])}</b><span>${esc(c[4])}</span></span></span></button>`;
$("#cakes").innerHTML = CAT.filter(c => c[1] === "cakes").map(card).join("");
$("#des").innerHTML = CAT.filter(c => c[1] === "des").map(card).join("");
const dlg = $("#dlg");
function openItem(id) {
  const c = CAT.find(x => x[0] === id); if (!c) return;
  $("#dT").textContent = c[2]; $("#dP").textContent = c[3]; $("#dU").textContent = c[4]; $("#dD").textContent = c[6];
  const show = i => { $("#dImg").src = `img/${c[5][i]}.jpg`; $("#dImg").alt = c[2]; $$("#dTh button").forEach((b, k) => b.classList.toggle("on", k === i)); };
  $("#dTh").innerHTML = c[5].length > 1 ? c[5].map((p, i) => `<button type="button" aria-label="Фото ${i + 1}"><img src="img/${p}.jpg" alt=""></button>`).join("") : "";
  $$("#dTh button").forEach((b, i) => b.addEventListener("click", () => show(i)));
  show(0); $("#dO").dataset.order = c[7]; dlg.showModal();
}
document.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openItem(c.dataset.id); });
$$("dialog").forEach(d => {
  d.addEventListener("click", e => { if (e.target === d || e.target.closest(".dlg__x")) d.close(); });
});

/* calculator */
const WTS = WT.map(w => ({kg: w[0], img: w[1], t: w[2], f: w[3], h: w[4], wed: w[5]}));
const st = {g: 20, k: "bisk", p: 2800, por: 150};
const seg = (id, fn) => $$(`#${id} button`).forEach(b => b.addEventListener("click", () => {
  $$(`#${id} button`).forEach(x => x.setAttribute("aria-checked", x === b)); fn(b); calc();
}));
seg("kind", b => { st.k = b.dataset.k; st.p = +b.dataset.p; });
seg("portion", b => { st.por = +b.dataset.g; });
$("#guests").addEventListener("input", e => { st.g = +e.target.value; calc(); });
const TIER_COL = ["#fff3f8", "#ffe1ee", "#f9cfe3", "#f4bfd9", "#eeb0cf"];
let last = null;
function tiers(w) { return w <= 3.5 ? 1 : w <= 7 ? 2 : w <= 12 ? 3 : w <= 18 ? 4 : 5; }
function calc() {
  const w = Math.max(2, st.g * st.por / 1000), n = tiers(w), price = Math.round(w * st.p / 100) * 100;
  $("#gOut").textContent = st.g; $("#rW").textContent = kg(w); $("#rT").textContent = n; $("#rP").textContent = rub(price);
  // draw stack
  const base = 300, H = n === 1 ? 70 : 54, maxW = 220, minW = n === 1 ? 150 : 90;
  const widths = Array.from({length: n}, (_, i) => n === 1 ? Math.min(maxW, 130 + w * 14) : maxW - (maxW - minW) * i / (n - 1));
  let y = base, svg = `<defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".25" stop-color="#fff" stop-opacity=".45"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  svg += `<ellipse cx="160" cy="${base + 8}" rx="130" ry="12" fill="#f0b13a" opacity=".9"/><rect x="40" y="${base}" width="240" height="8" rx="4" fill="#f7cd73"/>`;
  widths.forEach((tw, i) => {
    const x = 160 - tw / 2; y -= H;
    svg += `<rect x="${x}" y="${y}" width="${tw}" height="${H}" rx="8" fill="${TIER_COL[i]}" stroke="#e3197c" stroke-opacity=".25"/>`;
    svg += `<rect x="${x}" y="${y}" width="${tw}" height="${H}" rx="8" fill="url(#tg)"/>`;
    svg += `<path d="M${x + 4} ${y + 10} q ${tw / 8} 10 ${tw / 4} 0 t ${tw / 4} 0 t ${tw / 4} 0 t ${tw / 4 - 8} 0" stroke="#e3197c" stroke-width="3" fill="none" opacity=".55"/>`;
    if (i === n - 1) svg += `<circle cx="${160 - 12}" cy="${y - 7}" r="7" fill="#e3197c"/><circle cx="${160 + 6}" cy="${y - 9}" r="8" fill="#8b6bff"/><circle cx="${160 + 20}" cy="${y - 5}" r="5" fill="#2fe0b5"/>`;
  });
  const hcm = Math.round(n === 1 ? 14 : n * 13 + 4);
  svg += `<line x1="300" y1="${base}" x2="300" y2="${y}" stroke="#2fe0b5" stroke-width="2"/><line x1="292" y1="${y}" x2="308" y2="${y}" stroke="#2fe0b5" stroke-width="2"/><line x1="292" y1="${base}" x2="308" y2="${base}" stroke="#2fe0b5" stroke-width="2"/>`;
  svg += `<text x="294" y="${(base + y) / 2}" fill="#fff" font-size="15" font-weight="700" text-anchor="end" font-family="Manrope">≈${hcm} см</text>`;
  const top = y - 62;
  svg += `<text x="20" y="${top + 26}" fill="#fff" font-size="16" font-weight="700" font-family="Manrope">${n} ${n === 1 ? "ярус" : n < 5 ? "яруса" : "ярусов"}, ${kg(w)}</text>`;
  $("#stack").innerHTML = svg; $("#stack").setAttribute("viewBox", `0 ${top} 320 ${base + 26 - top}`);
  // twin: nearest real cake (wedding only when wedding chosen)
  const pool = st.k === "wed" ? WTS.filter(x => x.wed || x.kg >= 9) : WTS;
  const t = pool.reduce((a, b) => Math.abs(b.kg - w) < Math.abs(a.kg - w) ? b : a);
  if ($("#twImg").getAttribute("src") !== `img/${t.img}.jpg`) $("#twImg").src = `img/${t.img}.jpg`;
  $("#twImg").alt = t.t; $("#twT").textContent = t.t;
  $("#twF").textContent = `${kg(t.kg)}${t.h ? ", высота " + t.h + " см" : ""}. Начинка: ${t.f}`;
  last = {w, n, price};
}
calc();

/* fillings */
const LC = [[/шокол|брауни|какао|ганаш на тёмном|джоконда/i, "#6b3a22"], [/вишн/i, "#9b1838"], [/малин/i, "#e0306a"], [/клубник/i, "#f0506a"], [/фисташ/i, "#9dc46b"], [/манго|маракуй|апельсин|морков/i, "#f5a524"], [/кокос|ванил|пломбир|сливоч|маскарпоне|крем чиз|сыр/i, "#fff4e0"], [/черник|смородин|ежевик|лесные/i, "#4b3a8f"], [/лимон|лайм/i, "#f3df4a"], [/карамел|груш|орех|фундук|арахис|латте|кофе/i, "#c98a3e"], [/матча|мят/i, "#6fbf8e"], [/бисквит|корж|женуаз|муале/i, "#f2d29b"], [/банан/i, "#f7e27a"], [/мак/i, "#5a5266"], [/ягод/i, "#c2305a"]];
const lay = c => c.split(/,\s*/).slice(0, 6).map(p => (LC.find(([r]) => r.test(p)) || [0, "#f6e7d3"])[1]);
let fillOpen = false;
function fills(t) {
  const lim = !fillOpen && innerWidth < 700 ? 6 : 99;
  $("#fillMore").hidden = FILL[t].length <= lim;
  $("#fillMore").textContent = `Показать все ${FILL[t].length} начинок`;
  $("#fills").innerHTML = FILL[t].slice(0, lim).map(f => `<div class="fcard"><span class="layers" aria-hidden="true">${lay(f.c).map(c => `<i style="background:${c}"></i>`).join("")}</span><div>${t === "b" ? `<em>${esc(f.g)}</em>` : ""}<b>${esc(f.n)}</b><p>${esc(f.c)}</p>${f.w ? `<small>торт ${f.d} см, ${f.w.replace("-", "–")} кг</small>` : ""}</div></div>`).join("");
}
$$(".tabs button").forEach(b => b.addEventListener("click", () => { $$(".tabs button").forEach(x => x.setAttribute("aria-selected", x === b)); fills(b.dataset.t); }));
$("#fillMore").addEventListener("click", () => { fillOpen = true; fills($('.tabs [aria-selected="true"]').dataset.t); });
fills("b");

/* gallery */
const PAGE = 12; let gf = "all", shown = PAGE, gl = [];
function gal() {
  gl = GAL.filter(g => gf === "all" || g[1] === gf);
  $("#gal").innerHTML = gl.slice(0, shown).map((g, i) => `<button type="button" data-i="${i}" aria-label="Открыть фото"><img src="img/${g[0]}.jpg" alt="Торт Виктории Хименковой" loading="lazy"></button>`).join("");
  $("#more").hidden = shown >= gl.length;
}
$("#filters").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("#filters button").forEach(x => x.classList.toggle("on", x === b)); gf = b.dataset.f; shown = PAGE; gal(); });
$("#more").addEventListener("click", () => { shown += PAGE; gal(); });
gal();
const lb = $("#lb"); let li = 0;
const lbShow = i => { li = (i + gl.length) % gl.length; $("#lbImg").src = `img/${gl[li][0]}.jpg`; };
$("#gal").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; lbShow(+b.dataset.i); lb.showModal(); });
$(".lb__prev").addEventListener("click", () => lbShow(li - 1));
$(".lb__next").addEventListener("click", () => lbShow(li + 1));
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lbShow(li - 1); if (e.key === "ArrowRight") lbShow(li + 1); });

/* reviews */
$("#revs").innerHTML = REV.map(r => `<article class="rev"><div class="rev__st" aria-label="5 из 5">★★★★★</div><p>${esc(r[2])}</p><footer><b>${esc(r[0])}</b>${esc([r[1], r[3]].filter(Boolean).join(", "))}</footer></article>`).join("");

/* form */
const what = $("#what");
what.innerHTML = ["Помогите выбрать", ...CAT.map(c => c[7]), "Торт-цифра", "Синнабоны", "Пирожные «Павлова»"].map(x => `<option>${esc(x)}</option>`).join("");
$("#filling").innerHTML = ["Помогите выбрать", ...FILL.b.map(f => f.n), ...FILL.m.map(f => f.n + " (муссовый)"), "Другая начинка"].map(x => `<option>${esc(x)}</option>`).join("");
const setSel = (sel, t) => { const o = [...sel.options].find(o => o.text === t); if (o) sel.value = o.text; };
const toOrder = () => $("#order").scrollIntoView({behavior: smooth()});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-order]"); if (!b) return;
  setSel(what, b.dataset.order); if (dlg.open) dlg.close(); toOrder();
});
$("#sendCalc").addEventListener("click", () => {
  const K = {bisk: "Бисквитный торт", muss: "Муссовый торт", wed: "Свадебный торт"};
  setSel(what, K[st.k]);
  $("#fGuests").value = `${st.g} гостей, ${kg(last.w)}`;
  $("#fComment").value = `Расчёт на сайте: ${st.g} гостей по ${st.por} г, ${kg(last.w)}, ярусов ${last.n}, от ${rub(last.price)}`;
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
  const details = ["Макет cakes-victoria", "что: " + f.what.value, f.when.value.trim() && "когда: " + f.when.value.trim(), f.guests.value.trim() && "гостей/вес: " + f.guests.value.trim(), "начинка: " + f.filling.value, "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});

/* floating button */
const fab = $(".fab");
const fabTick = () => { const o = $("#order").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 900 && o.top > innerHeight * .6); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();
