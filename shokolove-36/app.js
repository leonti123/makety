const $ = s => document.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const rub = n => n.toLocaleString("ru-RU").replace(/ | /g, " ") + " ₽";
const kg = n => String(n).replace(".", ",") + "\u00a0кг";
const src = n => "img/" + n + ".webp";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const CAT = {god: "Годик и выписка", girl: "Девочкам", boy: "Мальчикам", lamb: "Ламбет и девушкам", wed: "Свадьба и юбилей", man: "Мужчинам", krest: "Крещение"};
const byFill = Object.fromEntries(FILL.map(f => [f.t, f]));
const pr = c => [c.f && c.f[0].toUpperCase() + c.f.slice(1), c.kg && kg(c.kg)].filter(Boolean).join(", ");

const POS = {c243726: "50% 21%", c243727: "50% 21%", c243728: "50% 21%", c243584: "50% 40%", c244121: "50% 45%", c243365: "50% 35%", c242640: "50% 50%", c244143: "50% 45%"};
const pos = n => POS[n] || "";

const job = new WeakMap();
async function swap(A, B, scene, name, alt, then) {
  const t = {}; job.set(A, t);
  const im = new Image(); im.src = src(name);
  try { await im.decode(); } catch {}
  if (job.get(A) !== t) return;
  B.style.objectPosition = A.style.objectPosition; B.src = A.getAttribute("src") || ""; B.classList.remove("out"); void B.offsetWidth;
  A.style.objectPosition = pos(name); A.src = src(name); A.alt = alt; B.classList.add("out");
  if (!calm) { scene.classList.remove("rustle"); void scene.offsetWidth; scene.classList.add("rustle"); }
  if (then) then();
}
function tabs(box, list, on) {
  list.forEach(([k, t], i) => {
    const b = el("button", "", t); b.type = "button"; b.setAttribute("aria-pressed", i === 0);
    b.onclick = () => { box.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); on(k); };
    box.append(b);
  });
}

/* hero */
const HERO = [["Годик", 2085], ["Девочке", 2408], ["Мальчику", 2402], ["Ламбет", 2319], ["Свадьба", 2058], ["Крещение", 2414]];
const find = id => CAKES.find(c => c.id === id);
function hero(id, first) {
  const c = find(id);
  const cap = () => { $("#hT").textContent = c.t; $("#hN").textContent = pr(c); };
  if (first) cap(); else swap($("#hA"), $("#hB"), $("#hScene"), c.img[0], c.t, cap);
}
let hTimer;
tabs($("#hTabs"), HERO.map(h => [h[1], h[0]]), id => { clearInterval(hTimer); hero(id); });
$("#hA").style.objectPosition = pos("c243726"); hero(2085, true);
if (!calm) { let i = 0; hTimer = setInterval(() => { if (document.hidden || scrollY > 700) return; i = (i + 1) % HERO.length; hero(HERO[i][1]); [...$("#hTabs").children].forEach((b, n) => b.setAttribute("aria-pressed", n === i)); }, 4500); }

/* vitrina */
const STEP = innerWidth > 1180 ? 15 : 12;
let cat = "all", shown = STEP;
tabs($("#tabs"), [["all", "Все"], ...Object.entries(CAT)].map(([k, t]) => [k, t + ` <i>${k === "all" ? CAKES.length : CAKES.filter(c => c.c === k).length}</i>`]), k => { cat = k; shown = STEP; draw(); });
function draw() {
  const list = CAKES.filter(c => cat === "all" || c.c === cat), g = $("#grid"); g.textContent = "";
  list.slice(0, shown).forEach(c => {
    const b = el("button", "card", `<span class="pic"><img src="${src(c.img[0])}" alt="${c.t}" loading="lazy" style="object-position:${pos(c.img[0])}">${c.img.length > 1 ? `<em>${c.img.length} фото</em>` : ""}</span><b>${c.t}</b><span>${pr(c) || CAT[c.c]}</span>`);
    b.type = "button"; b.onclick = () => openCake(c); g.append(b);
  });
  $("#more").hidden = shown >= list.length;
}
$("#more").onclick = () => { shown += STEP; draw(); };
draw();

/* dialog */
const dlg = $("#dlg");
function gal(imgs, t) {
  const I = $("#dImg"), T = $("#dThumbs"); T.textContent = ""; I.src = src(imgs[0]); I.style.objectPosition = pos(imgs[0]); I.alt = t;
  if (imgs.length > 1) imgs.forEach((n, i) => {
    const b = el("button", "", `<img src="${src(n)}" alt="">`); b.type = "button"; b.setAttribute("aria-label", "Фото " + (i + 1)); b.setAttribute("aria-pressed", i === 0);
    b.onclick = () => { I.src = src(n); I.style.objectPosition = pos(n); [...T.children].forEach(x => x.setAttribute("aria-pressed", x === b)); }; T.append(b);
  });
}
function openCake(c) {
  gal(c.img, c.t); $("#dName").textContent = c.t;
  const f = byFill[c.k];
  let h = `<dl><div><dt>Повод</dt><dd>${CAT[c.c]}</dd></div>`;
  if (c.f) h += `<div><dt>Начинка на фото</dt><dd>${c.f}</dd></div>`;
  if (c.kg) h += `<div><dt>Вес на фото</dt><dd>${kg(c.kg)}</dd></div>`;
  h += f && c.kg ? `<div><dt>Торт такого веса</dt><dd><b>${rub(f.p * c.kg)}</b> плюс декор</dd></div>` : `<div><dt>Цена</dt><dd><b>2 000–2 400 ₽ за кг</b> плюс декор</dd></div>`;
  $("#dDesc").innerHTML = h + `</dl><p>Начинку и вес можно поменять на любые, а детали дизайна обсудим.</p>`;
  $("#dOrder").onclick = () => { $("#f-kind").value = "Торт как «" + c.t + "»" + (pr(c) ? " (" + pr(c) + ")" : ""); dlg.close(); };
  $("#dCalc").hidden = false; $("#dCalc").onclick = () => { setCake(c); dlg.close(); };
  dlg.showModal();
}
function openDes(d) {
  gal(d.img, d.t); $("#dName").textContent = d.t;
  $("#dDesc").innerHTML = `<dl><div><dt>Цена</dt><dd><b>${d.p}</b></dd></div></dl><p>${d.n}</p>`;
  $("#dOrder").onclick = () => { $("#f-kind").value = d.t; dlg.close(); };
  $("#dCalc").hidden = true; dlg.showModal();
}
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$(".dlg-x").onclick = () => dlg.close();

/* calculator */
const CALC = [2353, 2388, 2058, 2363, 2085, 2351, 2291, 2398, 2069, 2064, 2041, 2317].map(find).filter(Boolean);
let cc, cf, ck = 2;
function setCake(c) {
  if (!cc) { $("#cA").src = src(c.img[0]); $("#cA").alt = c.t; $("#cA").style.objectPosition = pos(c.img[0]); } else if (cc !== c) swap($("#cA"), $("#cB"), $("#cScene"), c.img[0], c.t);
  cc = c; if (c.k) cf = byFill[c.k]; else cf = cf || FILL[0];
  ck = Math.min(8, Math.max(2, c.kg || 2)); $("#cKg").value = ck;
  $("#cWas").innerHTML = `<b>${c.t}</b>${pr(c) ? " На фото: " + pr(c).toLowerCase() : ""}`;
  [...$("#strip").children].forEach(b => b.setAttribute("aria-pressed", b.dataset.id == c.id)); sum();
}
CALC.forEach(c => { const b = el("button", "", `<img src="${src(c.img[0])}" alt="${c.t}" loading="lazy">`); b.type = "button"; b.dataset.id = c.id; b.onclick = () => setCake(c); $("#strip").append(b); });
FILL.forEach(f => { const b = el("button", "", f.t); b.type = "button"; b.dataset.t = f.t; b.onclick = () => { cf = f; sum(); }; $("#cFill").append(b); });
$("#cKg").oninput = e => { ck = +e.target.value; sum(); };
function sum() {
  [...$("#cFill").children].forEach(b => b.setAttribute("aria-pressed", b.dataset.t === cf.t));
  $("#cKgV").textContent = kg(ck);
  $("#cPor").textContent = `примерно ${Math.floor(ck * 1000 / 200)}–${Math.floor(ck * 1000 / 150)} порций`;
  $("#cKg").style.setProperty("--p", (ck - 2) / 6 * 100 + "%");
  $("#cName").textContent = `${cf.t}, ${rub(cf.p)} за кг`;
  $("#cSum").textContent = rub(cf.p * ck);
}
$("#cOrder").onclick = () => { $("#f-kind").value = `Торт как «${cc.t}», ${cf.t.toLowerCase()}, ${kg(ck)}, ${rub(cf.p * ck)} плюс декор`; };
setCake(CALC[0]);

/* fillings */
const L = {b5: ["#4b2a20", 18, 1], b1: ["#f3d9a0", 18, 1], b3: ["#a3203a", 18, 1], b4: ["#9fb05a", 18, 1], b6: ["#e26a8d", 18, 1], vi: ["#8c1330", 6], kl: ["#d9324f", 6], ma: ["#b5174a", 7], ka: ["#c8792a", 7, 2], gh: ["#7a4a33", 13, 2], sh: ["#a9785c", 9], or: ["#f4efe9", 13, 3], ga: ["#5a3324", 7], ba: ["#f2d36b", 8], w1: ["#f6ead6", 15], m1: ["#b98662", 15], d1: ["#6b4330", 15], pk: ["#a8a83c", 8, 2], cr: ["#fff8ee", 10], cf: ["#e9edc9", 10], mg: ["#f5b84a", 10], mf: ["#ee8f2b", 7], bm: ["#f6e49a", 11], km: ["#f2a7bd", 11], gr: ["#d9a75a", 9, 2], kv: ["#c9976b", 11], km2: ["#d99a55", 6, 2], kf: ["#b78f6f", 11], pr: ["#b9793c", 6, 2], me: ["#e4cda6", 16, 2], sc: ["#fff3df", 11], h: ["#c98a3c", 5, 1], s: ["#fff3de", 5], h2: ["#c67f33", 14, 1], kc: ["#fbe6c4", 8], mk: ["#f1d7a3", 6, 1], pe: ["#f3b661", 5]};
function slice(f) {
  const tot = f.l.reduce((a, k) => a + L[k][1], 0), s = 92 / tot; let y = 14, out = "", r = f.t.length * 7919;
  const rnd = () => (r = (r * 16807 + 11) % 2147483647) / 2147483647;
  f.l.forEach((k, i) => {
    const [c, h0, sp] = L[k], h = h0 * s, w = 1.2 + rnd();
    out += `<path d="M14 ${y.toFixed(1)}c22 ${w} 44 -${w} 66 0s44 ${w} 66 0v${(h + 2).toFixed(1)}h-132z" fill="${c}"/>`;
    if (sp) for (let n = 0; n < 16; n++) { const x = 16 + rnd() * 126, yy = y + 2 + rnd() * Math.max(1, h - 4); out += sp === 1 ? `<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="${(.6 + rnd() * .9).toFixed(1)}" fill="#000" opacity=".13"/>` : sp === 2 ? `<ellipse cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" rx="2.4" ry="1.5" fill="#fbe9c8" opacity=".75"/>` : `<rect x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="3.4" height="2.4" fill="#2c2220" transform="rotate(${(rnd() * 90) | 0} ${x.toFixed(1)} ${yy.toFixed(1)})"/>`; }
    y += h;
  });
  const id = "s" + FILL.indexOf(f);
  return `<svg viewBox="0 0 160 122" aria-hidden="true"><defs><clipPath id="${id}"><path d="M14 20c0-6 4-8 8-8h116c5 0 8 2 8 8v82c0 3-2 5-5 5H19c-3 0-5-2-5-5z"/></clipPath></defs><ellipse cx="80" cy="111" rx="76" ry="8" fill="#fff"/><ellipse cx="80" cy="111" rx="76" ry="8" fill="none" stroke="#dcd6e0"/><g clip-path="url(#${id})">${out}<path d="M14 8h132v13c-8 5-14 5-22 0s-14 5-22 0-14 5-22 0-14 5-22 0-14 5-22 0-14 5-22 0z" fill="#fffaf7"/><path d="M128 8h18v100h-18z" fill="#000" opacity=".06"/></g></svg>`;
}
const FT = {all: "Все", berry: "Ягодные и фруктовые", choc: "Шоколадные", nut: "Орехи и карамель", honey: "Медовые и молочные"};
const fg = k => { $("#fGrid").textContent = ""; FILL.filter(f => k === "all" || f.g === k).forEach(f => {
  const b = el("button", "fc " + f.g, `${slice(f)}<span><b>${f.t}</b><em>${rub(f.p)} за кг</em><small>${f.n}</small></span>`);
  b.type = "button"; b.title = "Посчитать торт с этой начинкой"; b.onclick = () => { cf = f; sum(); $("#cena").scrollIntoView({behavior: calm ? "auto" : "smooth"}); }; $("#fGrid").append(b); }); };
tabs($("#fTabs"), Object.entries(FT), fg); fg("all");

/* desserts */
const DT = {all: "Все", bento: "Бенто", table: "К столу", gift: "Подарки"};
const dg = k => { $("#dGrid").textContent = ""; DES.filter(d => k === "all" || d.g === k).forEach(d => {
  const b = el("button", "dc", `<span class="pic"><img src="${src(d.img[0])}" alt="${d.t}" loading="lazy">${d.img.length > 1 ? `<em>${d.img.length} фото</em>` : ""}</span><b>${d.t}</b><strong>${d.p}</strong><small>${d.n}</small>`);
  b.type = "button"; b.onclick = () => openDes(d); $("#dGrid").append(b); }); };
tabs($("#dTabs"), Object.entries(DT), dg); dg("all");

/* care */
const CARE = {
  road: ["В дорогу", ["Ставьте торт в багажник или на пол у переднего сиденья, ровно. На сиденье он съедет.", "Берите коробку снизу. Лента держит только красоту, торт тяжелее 2 кг за неё не поднимают.", "Кондиционер на охлаждение, без прямого солнца и резких торможений.", "Крышку двойной коробки снимайте строго вверх."]],
  cold: ["Хранение", ["Только в холодильнике, не больше 36 часов.", "Уберите подальше колбасу, чеснок и салаты: торт впитывает запахи.", "Разрезанный торт не держите в тепле дольше 2–3 часов.", "Свежие ягоды на торте живут сутки, а безе, карамель и фотопечать 2–4 часа."]],
  serve: ["Подача", ["Достаньте торт за 10–15 минут до чая, так вкус раскроется.", "Снимите объёмный декор: в фигурках из мастики бывают деревянные шпажки.", "Протирайте нож влажной салфеткой после каждого куска.", "Внутри многоярусного торта есть ось и подложки между ярусами."]]
};
const kl = k => { $("#kList").innerHTML = CARE[k][1].map(t => `<li>${t}</li>`).join(""); };
tabs($("#kTabs"), Object.entries(CARE).map(([k, v]) => [k, v[0]]), kl); kl("road");

/* leaves follow pointer a little */
if (!calm && matchMedia("(hover:hover)").matches) $("#hero").addEventListener("pointermove", e => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  $("#hero").style.setProperty("--mx", x.toFixed(3)); $("#hero").style.setProperty("--my", y.toFixed(3));
});

/* float button */
const fl = $(".float-cta"), near = new Set();
const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? near.add(e.target) : near.delete(e.target)); fl.classList.toggle("hide", near.size > 0); });
[$(".hero"), $(".order"), $(".foot")].forEach(n => io.observe(n));

/* lead form */
const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const form = $("#form"), sent = $("#sent"), failed = $("#failed"), sendBtn = form.querySelector('[type="submit"]');
form.addEventListener("input", e => { if (e.target.setCustomValidity) e.target.setCustomValidity(""); sent.hidden = failed.hidden = true; });
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (sendBtn.disabled) return;
  const f = form.elements;
  if (f.name.value.trim().length < 2) f.name.setCustomValidity("Укажите имя.");
  const digits = f.phone.value.replace(/\D/g, "");
  if (!/^(?:[78]\d{10}|\d{10})$/.test(digits)) f.phone.setCustomValidity("Проверьте номер телефона.");
  if (!form.reportValidity()) return;
  const comment = f.comment.value.trim().replace(/\s*\n\s*/g, "; ");
  const details = ["Макет shokolove-36", f.kind.value.trim(), f.when.value.trim() && "когда: " + f.when.value.trim(), f.how.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});
