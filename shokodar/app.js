const $ = s => document.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const rub = n => String(n).replace(/\B(?=(\d{3})+$)/g, " ") + " ₽";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const by = Object.fromEntries(ITEMS.map(x => [x.n, x]));
const src = (x, k = 0) => "img/" + x.i[k] + ".webp";
const CATS = {ng: "Новый год", buk: "Букеты из конфет", tort: "Торты из конфет", muj: "Мужские и колбасные", oreh: "Орехи и сухофрукты", shok: "Шоколад и клубника", uch: "Учителям и врачам", foto: "С вашим фото", baby: "Торты из подгузников", svad: "Свадьба", prof: "По профессии", decor: "Топиарии"};

/* paper cup */
(() => { let d = ""; const N = 32, R = 98, r = 92.5; for (let i = 0; i < N * 2; i++) { const a = i * Math.PI / N, q = i % 2 ? r : R; d += (i ? "L" : "M") + (100 + q * Math.cos(a)).toFixed(1) + " " + (100 + q * Math.sin(a)).toFixed(1); } $("#cupP").setAttribute("d", d + "Z");
  const s = document.getElementById("cup"); for (let i = 0; i < N; i++) { const a = (i * 2) * Math.PI / N, l = document.createElementNS("http://www.w3.org/2000/svg", "path"); l.setAttribute("d", `M${100 + 74 * Math.cos(a)} ${100 + 74 * Math.sin(a)}L${100 + 96 * Math.cos(a)} ${100 + 96 * Math.sin(a)}`); l.setAttribute("stroke", "#fff"); l.setAttribute("stroke-opacity", ".45"); l.setAttribute("stroke-width", "2.5"); s.append(l); } })();
const CUP = c => `<svg class="cup" style="color:${c}"><use href="#cup"/></svg>`;

/* hero box */
const BOX = [["buk", 28, "Букеты", "#c4163f"], ["tort", 11, "Торты из конфет", "#8a4a1c"], ["oreh", 24, "Орехи и фрукты", "#d98b0c"], ["muj", 111, "Мужчинам", "#5c3a21"], ["j"], ["shok", 68, "Шоколад, клубника", "#e8567e"], ["baby", 157, "Малышам", "#e78fa8"], ["foto", 265, "С фото", "#3c7a4e"], ["ng", 4, "Новый год", "#0f5a3c"]];
BOX.forEach(([c, n, t, col]) => {
  if (c === "j") { const a = el("a", "cell j", `<span class="pc">${CUP("#ffc23d")}<img src="img/julia.webp" alt="Юлия Голосова"></span><span>Юлия, мастер</span>`); a.href = "#o-mne"; return $("#box").append(a); }
  const b = el("button", "cell", `<span class="pc">${CUP(col)}<img src="${HERO[c] || src(by[n])}" alt=""></span><span>${t}</span><small>от ${rub(Math.min(...ITEMS.filter(x => x.c === c).map(x => x.p)))}</small>`);
  b.type = "button"; b.onclick = () => goCat(c); $("#box").append(b);
});

/* request list */
let pick = [];
try { pick = JSON.parse(localStorage.getItem("shokodar") || "[]").filter(n => by[n]); } catch {}
function save() { try { localStorage.setItem("shokodar", JSON.stringify(pick)); } catch {} drawPick(); }
function toggle(n) { pick = pick.includes(n) ? pick.filter(x => x !== n) : [...pick, n]; save(); }
const sumP = () => pick.reduce((a, n) => a + by[n].p, 0);
function drawPick() {
  const P = $("#picked"); P.textContent = "";
  pick.forEach(n => { const x = by[n], d = el("div", "", `<img src="${src(x)}" alt=""><span>${x.t}</span><b>${rub(x.p)}</b>`), b = el("button", "", "×"); b.type = "button"; b.setAttribute("aria-label", "Убрать " + x.t); b.onclick = () => toggle(n); d.append(b); P.append(d); });
  if (pick.length > 1) P.append(el("p", "", "Вместе " + rub(sumP())));
  const B = $("#bar"); B.hidden = !pick.length; B.textContent = `В заявке ${pick.length}, ${rub(sumP())}`;
  document.querySelectorAll(".ad").forEach(b => { const on = pick.includes(+b.dataset.n); b.classList.toggle("in", on); b.textContent = on ? "✓" : "+"; b.setAttribute("aria-label", on ? "Убрать из заявки" : "Добавить в заявку"); });
}
new IntersectionObserver(e => { $("#bar").style.visibility = e[0].isIntersecting ? "hidden" : ""; }, {threshold: .05}).observe($("#zayavka"));

/* card */
function card(x) {
  const c = el("article", "card"), o = el("button", "op", `<span class="pic"><img src="${src(x)}" alt="${x.t}" loading="lazy">${x.i.length > 1 ? `<em>${x.i.length} фото</em>` : ""}</span><span class="tx"><strong>${rub(x.p)}</strong><b>${x.t}</b></span>`);
  o.type = "button"; o.onclick = () => open(x);
  const a = el("button", "ad", "+"); a.type = "button"; a.dataset.n = x.n; a.onclick = () => toggle(x.n);
  c.append(o, a); return c;
}

/* new year */
$("#ngbig").onclick = () => open(by[5]);
[6, 190, 105, 10, 211, 221, 58, 0].forEach(n => $("#ngrow").append(card(by[n])));
document.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => goCat(b.dataset.cat));

/* three candies */
const WHO = [["w", "Любимой или маме"], ["m", "Мужчине"], ["t", "Учителю"], ["k", "Ребёнку"], ["s", "Молодожёнам"], ["b", "Новорождённому"], ["v", "Врачу"], ["n", "К Новому году"]];
const COL = [["#c4163f", "#e24a6b"], ["#e79a12", "#ffc23d"], ["#5f8a2b", "#8fb544"]];
let who = "w", seen = [];
WHO.forEach(([k, t], i) => { const b = el("button", "", t); b.type = "button"; b.setAttribute("aria-pressed", !i); b.onclick = () => { who = k; seen = []; [...$("#who").children].forEach(z => z.setAttribute("aria-pressed", z === b)); spin(); }; $("#who").append(b); });
const bud = $("#bud");
bud.max = Math.ceil(Math.max(...ITEMS.map(item => item.p)) / Number(bud.step)) * Number(bud.step);
$("#budgetMax").textContent = rub(Number(bud.max));
function budV() { $("#budV").textContent = rub(+bud.value); bud.style.setProperty("--p", (bud.value - bud.min) / (bud.max - bud.min) * 100 + "%"); }
bud.oninput = () => { budV(); seen = []; }; budV();
COL.forEach(([a, b]) => { const c = el("div", "cdy", `<div class="in"></div><div class="wr" style="--c1:${a};--c2:${b}">${["h1", "h2"].map(h => `<div class="half ${h}"><span class="t l"></span><span class="t r"></span><span class="b"></span></div>`).join("")}<span class="q">?</span></div>`); $("#candies").append(c); });
let spinT;
function spin() {
  let L = ITEMS.filter(x => x.g.includes(who) && x.p <= +bud.value);
  const total = L.length, fresh = L.filter(x => !seen.includes(x.n)); if (fresh.length >= 3) L = fresh; else seen = [];
  L.sort((a, b) => b.p - a.p);
  const n = Math.max(3, Math.ceil(L.length * .6)); L = L.slice(0, n);
  const R = []; while (R.length < 3 && L.length) R.push(L.splice(Math.floor(Math.random() * L.length), 1)[0]);
  seen.push(...R.map(x => x.n));
  const C = [...$("#candies").children]; C.forEach(c => c.classList.remove("on")); clearTimeout(spinT);
  const fill = () => C.forEach((c, i) => { const I = c.querySelector(".in"); I.textContent = ""; if (R[i]) { I.append(card(R[i])); I.querySelector("img").loading = "eager"; } else I.append(el("p", "", "")); drawPick(); setTimeout(() => R[i] && c.classList.add("on"), calm ? 0 : 250 + i * 260); });
  spinT = setTimeout(fill, calm ? 0 : 420);
  $("#podN").textContent = !total ? "На такой бюджет готовой работы нет. Прибавьте немного или напишите мне, придумаем." : total <= 3 ? "Это все варианты на такой бюджет." : `Подходит работ: ${total}. Разверните ещё раз, и конфеты поменяются.`;
}
$("#spin").onclick = spin;
let spun; new IntersectionObserver((e, o) => { if (e[0].isIntersecting && !spun) { spun = 1; spin(); o.disconnect(); } }, {threshold: .25}).observe($("#candies"));

/* catalogue */
const STEP = innerWidth > 1120 ? 15 : 12;
let cat = "all", shown = STEP;
const MIX = (() => { const G = Object.keys(CATS).map(k => ITEMS.filter(x => x.c === k)), o = []; for (let i = 0; o.length < ITEMS.length; i++) G.forEach(g => g[i] && o.push(g[i])); return o; })();
[["all", "Все"], ...Object.entries(CATS)].forEach(([k, t]) => { const b = el("button", "", `${t} <i>${k === "all" ? ITEMS.length : ITEMS.filter(x => x.c === k).length}</i>`); b.type = "button"; b.dataset.k = k; b.onclick = () => setCat(k); $("#tabs").append(b); });
function setCat(k) { cat = k; shown = STEP; draw(); }
function goCat(k) { setCat(k); $("#katalog").scrollIntoView({behavior: calm ? "auto" : "smooth"}); const b = $(`#tabs [data-k=${k}]`), T = $("#tabs"); T.scrollTo({left: b.offsetLeft - 20}); }
function draw() {
  [...$("#tabs").children].forEach(b => b.setAttribute("aria-pressed", b.dataset.k === cat));
  const L = cat === "all" ? MIX : ITEMS.filter(x => x.c === cat), g = $("#grid"); g.textContent = "";
  L.slice(0, shown).forEach(x => g.append(card(x)));
  $("#more").hidden = shown >= L.length; $("#more").textContent = `Показать ещё ${Math.min(STEP, L.length - shown)}`; drawPick();
}
$("#more").onclick = () => { shown += STEP; draw(); };
draw();

/* dialog */
const dlg = $("#dlg"); let cur;
function open(x) {
  cur = x; $("#dCat").textContent = CATS[x.c]; $("#dName").textContent = x.t; $("#dPrice").textContent = rub(x.p); $("#dNote").textContent = x.d;
  const I = $("#dImg"), T = $("#dTh"); I.src = src(x); I.alt = x.t; T.textContent = "";
  if (x.i.length > 1) x.i.forEach((n, k) => { const b = el("button", "", `<img src="${src(x, k)}" alt="">`); b.type = "button"; b.setAttribute("aria-label", "Фото " + (k + 1)); b.setAttribute("aria-pressed", !k); b.onclick = () => { I.src = src(x, k); [...T.children].forEach(z => z.setAttribute("aria-pressed", z === b)); }; T.append(b); });
  dA(); dlg.showModal(); dlg.scrollTop = 0;
}
const dA = () => { $("#dAdd").textContent = pick.includes(cur.n) ? "Убрать из заявки" : "Добавить в заявку"; };
$("#dAdd").onclick = () => { toggle(cur.n); dA(); };
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$(".dlg-x").onclick = () => dlg.close();

/* paper flower */
const PAPER = [["розовый", "#f08aa4", "#d9587c", "#ffc2d0"], ["красный", "#d11f3f", "#970d28", "#f05a70"], ["персиковый", "#ffb58a", "#ee8452", "#ffd9bf"], ["жёлтый", "#ffcf3f", "#eaa314", "#ffe894"], ["сиреневый", "#b796e0", "#8761bd", "#d9c6f5"], ["кремовый", "#fff0d6", "#e9cfa4", "#fffaf0"], ["голубой", "#8ec5ec", "#5b98cb", "#c5e4fb"]];
const CANDY = [["Ferrero Rocher", "#e2a72e", "#8a5a12", "foil"], ["Раффаэлло", "#fffdf8", "#d9d2c4", "coco"], ["«Осенний вальс»", "#b5482a", "#6f2413", "stripe"], ["Вишня в шоколаде", "#7c1230", "#46071a", "stripe"], ["Трюфель", "#5d3520", "#321a0e", "coco"], ["Киндер-сюрприз", "#ffffff", "#f0682a", "egg"]];
let pp = 0, cc = 0, opn = false;
function rose() {
  const [, a, b, e] = PAPER[pp], [, c, d, kind] = CANDY[cc]; let s = `<defs><radialGradient id="pg" cx="50%" cy="85%" r="85%"><stop offset="0" stop-color="${b}"/><stop offset=".3" stop-color="${b}"/><stop offset=".72" stop-color="${a}"/><stop offset=".92" stop-color="${a}"/><stop offset="1" stop-color="${e}"/></radialGradient><radialGradient id="cg" cx="36%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".28" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient></defs>`;
  for (let i = 0; i < 5; i++) s += `<path transform="rotate(${i * 72 + 20} 200 200)" d="M200 200C170 120 180 60 200 18c20 42 30 102 0 182z" fill="#7da43c" stroke="#5f8a2b" stroke-width="2"/>`;
  const ring = (n, R, w, off, k, ring) => { for (let i = 0; i < n; i++) { const an = i * 360 / n + off, o = opn ? ring.o : ring.c, y = 200 - R;
    s += `<g transform="rotate(${an} 200 200)"><g class="pt" style="transform:scale(${o})"><path d="M200 205C${200 - w * .7} 190 ${200 - w * 1.2} ${y + 50} ${200 - w} ${y + 16}c${w * .3}-16 ${w * .6}-4 ${w}-14 ${w * .4} 10 ${w * .7}-2 ${w} 14C${200 + w * 1.2} ${y + 50} ${200 + w * .7} 190 200 205z" fill="url(#pg)" stroke="${b}" stroke-opacity=".55" stroke-width="1.5"/>${[-.6, -.3, 0, .3, .6].map(q => `<path d="M200 196Q${200 + w * q * .7} ${y + 80} ${200 + w * q * 1.15} ${y + 16}" fill="none" stroke="${b}" stroke-opacity=".4" stroke-width="1.5"/>`).join("")}</g></g>`; } };
  ring(9, 172, 48, 0, 0, {o: 1, c: .9}); ring(8, 142, 44, 22, 0, {o: 1, c: .86}); ring(7, 112, 38, 8, 0, {o: 1, c: .88});
  const fill = kind === "foil" ? Array.from({length: 26}, (_, i) => { const an = i * 2.4, q = 8 + Math.sqrt(i) * 8; return `<path d="M${200 + q * Math.cos(an)} ${200 + q * Math.sin(an)}l9-5 2 8z" fill="#fff" opacity=".35"/>`; }).join("") : kind === "coco" ? Array.from({length: 70}, (_, i) => { const an = i * 2.4, q = Math.sqrt(i) * 6.1; return `<path d="M${(200 + q * Math.cos(an)).toFixed(1)} ${(200 + q * Math.sin(an)).toFixed(1)}l5 ${i % 2 ? 3 : -3}" stroke="${i % 3 ? "#fff" : d}" stroke-width="2.4" stroke-linecap="round"/>`; }).join("") : kind === "egg" ? `<path d="M149 206c14 10 88 10 102 0 0 30-22 46-51 46s-51-16-51-46z" fill="#e5352b"/>` : `<path d="M160 168l70 70M180 154l66 66M150 190l58 58" stroke="#ffd98a" stroke-width="5" opacity=".75"/>`;
  s += `<g style="cursor:pointer"><circle cx="200" cy="206" r="54" fill="#000" opacity=".2"/>${`<circle cx="200" cy="200" r="52" fill="url(#cg)"/>`}<g clip-path="circle(52px at 200px 200px)">${fill}</g></g>`;
  ring(6, 92, 52, 30, 0, {o: 0.0, c: 1}); ring(4, 62, 44, 12, 0, {o: 0.0, c: 1});
  $("#rose").innerHTML = s; $("#open").textContent = opn ? "Закрыть бутон" : "Раскрыть бутон";
  const t = `${PAPER[pp][0]} бутон, внутри ${CANDY[cc][0]}`; $("#flR").textContent = "Ваш цветок: " + t;
}
function anim() { const G = [...document.querySelectorAll("#rose .pt")]; opn = !opn; const O = [9, 8, 7, 6, 4], st = [[1, .9], [1, .86], [1, .88], [0, 1], [0, 1]]; let k = 0; O.forEach((n, r) => { for (let i = 0; i < n; i++) G[k++].style.transform = `scale(${opn ? st[r][0] : st[r][1]})`; }); $("#open").textContent = opn ? "Закрыть бутон" : "Раскрыть бутон"; }
PAPER.forEach(([t, a, b], i) => { const q = el("button"); q.type = "button"; q.title = t; q.setAttribute("aria-label", t); q.style.background = `linear-gradient(135deg,${a},${b})`; q.setAttribute("aria-pressed", !i); q.onclick = () => { pp = i; [...$("#sw").children].forEach(z => z.setAttribute("aria-pressed", z === q)); rose(); }; $("#sw").append(q); });
CANDY.forEach(([t], i) => { const q = el("button", "", t); q.type = "button"; q.setAttribute("aria-pressed", !i); q.onclick = () => { cc = i; [...$("#cnd").children].forEach(z => z.setAttribute("aria-pressed", z === q)); rose(); if (!opn) setTimeout(anim, 60); }; $("#cnd").append(q); });
rose(); $("#open").onclick = anim; $("#rose").onclick = anim;
$("#flGo").onclick = () => { const c = $("#form").elements.comment; c.value = `Букет: ${PAPER[pp][0]} цвет, конфеты ${CANDY[cc][0]}`; };
new IntersectionObserver((e, o) => { if (e[0].isIntersecting && !opn) { setTimeout(anim, 500); o.disconnect(); } }, {threshold: .5}).observe($("#rose"));

/* professions */
const PROF = [["Бухгалтер", 45], ["Музыкант", 113], ["Водитель", 382], ["Врач", 414], ["Инспектор ДПС", 340], ["Художник", 202], ["Актёр", 415], ["Пожарный", 432], ["Программист", 593], ["Скрипач", 465], ["Футболист", 471], ["Пловец", 339], ["Рыбак", 92], ["Военный", 171], ["Лётчик", 412], ["Фитнес-тренер", 236]];
let pcur;
function prof(t, n) { const x = pcur = by[n]; $("#pImg").src = src(x); $("#pImg").alt = x.t; $("#pWho").textContent = t; $("#pName").textContent = x.t; $("#pNote").textContent = x.d; $("#pPrice").textContent = rub(x.p); [...$("#plist").children].forEach(b => b.setAttribute("aria-pressed", b.dataset.n == n)); pB(); }
const pB = () => { $("#pAdd").textContent = pick.includes(pcur.n) ? "Убрать из заявки" : "Добавить в заявку"; };
PROF.forEach(([t, n]) => { const b = el("button", "", `<img src="${src(by[n])}" alt="" loading="lazy"><span>${t}</span>`); b.type = "button"; b.dataset.n = n; b.onclick = () => { prof(t, n); if (innerWidth < 900) $(".pcard").scrollIntoView({behavior: "smooth", block: "nearest"}); }; $("#plist").append(b); });
prof(...PROF[0]); $("#pAdd").onclick = () => { toggle(pcur.n); pB(); }; $("#pOpen").onclick = () => open(pcur);

/* reviews */
const REV = [
  ["Татьяна Козлова", "январь 2025", "Юлия профессионал своего дела! Все букеты сделаны с огромной любовью, в каждом своя изюминка! Заказываю постоянно и всегда что-то разное! Всегда всё вовремя и в срок. Молодец!", 5],
  ["Заказ в Барнаул", "октябрь 2025", "Юлечка, огромное вам спасибо за эту красоту! Спасибо, что не отказали выслать мне посылку в г. Барнаул. Получила всё в целости и сохранности! Ручки у вас золотые! Деревце просто класс! В реальности оно намного красивее, чем на фото!"],
  ["Ирина Пономаренко", "январь 2025", "Приобрела корзиночку, подарок подруге. Моя подруга, я и все остались в полнейшем неописуемом восторге! Красивый дизайн, интересное оформление с потрясающе вкусным содержимым. Первый раз приобрела у Вас подарок, но теперь знаю, что не последний!", 5],
  ["Светлана Табакова", "январь 2025", "Неоднократно сотрудничали с Юлией, каждый подарок, сделанный её волшебными руками, это всегда восторг и множество счастливых моментов! Красиво, вкусно, стильно, нетривиально! Ты Мастер и выручалочка на любой праздник.", 5],
  ["Тамара Темирова", "февраль 2025", "Прекрасный мастер. Уже не первый раз заказываю подарки родным в Мытищи, потому что сама из другого города. Рекомендую!", 5],
  ["Заказ рояля", "февраль 2025", "Юля, добрый день! Вчера вручили рояль, сестра была в восторге! Потрясающий подарок и останется на память. Спасибо Вам большое!"],
  ["Подарки учителям", "октябрь 2022", "Юлия, спасибо вам огромное за ваш труд. Учителя в восторге. Даже родители из других классов сразу обратили внимание. Ооо, говорят, какая красота и оригинально."],
  ["Букеты к 1 сентября", "сентябрь 2022", "Спасибо огромное золотым рукам Юлии за эти прекрасные букеты. Второй год носим на 1 сентября такую красоту нашим любимым учителям. Букеты сделаны от души!"],
  ["Машина в подарок", "август 2020", "Хочется поблагодарить Юлию за такую волшебно-великолепную работу! Ребёнок, увидев такую любимую машину, был просто в восторге! Есть один минус: жалко есть шоколад."],
  ["Родительский комитет", "март 2023", "Юля, огромная Вам благодарность от всего родительского комитета группы «Солнышко» детского сада «Теремок», ну и лично от меня большое спасибо! Вы настоящая фея!"],
  ["Подснежники", "март 2020", "Спасибо за замечательные букеты подснежников! Превосходный способ сделать приятное близким людям, когда вы находитесь в 1000 км друг от друга! У Юлии просто золотые руки и доброе сердце!"],
  ["Оксана", "декабрь 2018", "Большое спасибо, Юля-мастерица! Шикарная новогодняя корзина! Как всегда сделано всё безупречно и вовремя! Прекрасный подарок!"]];
let rn = innerWidth < 620 ? 4 : 9;
function revs() { const R = $("#revs"); R.textContent = ""; REV.slice(0, rn).forEach(([n, d, t, s]) => R.append(el("article", "", `${s ? "<i>★★★★★</i>" : ""}<p>${t}</p><b>${n}</b><small>${d}, ВКонтакте</small>`))); $("#revMore").hidden = rn >= REV.length; }
$("#revMore").onclick = () => { rn = REV.length; revs(); }; revs();

/* form */
const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const form = $("#form"), msg = $("#msg"), btn = form.querySelector("[type=submit]");
$("#form [name=date]").min = new Date().toISOString().slice(0, 10);
form.addEventListener("input", e => { e.target.classList.remove("bad"); msg.textContent = ""; });
const say = (t, err) => { msg.className = "msg" + (err ? " err" : ""); msg.innerHTML = t; };
form.addEventListener("submit", async e => {
  e.preventDefault(); if (btn.disabled) return;
  const f = form.elements, bad = (x, t) => { x.classList.add("bad"); x.focus(); say(t, 1); };
  if (f.name.value.trim().length < 2) return bad(f.name, "Напишите, как к вам обращаться.");
  if (!/^(?:[78]\d{10}|\d{10})$/.test(f.phone.value.replace(/\D/g, ""))) return bad(f.phone, "Проверьте номер телефона, в нём 11 цифр.");
  if (!f.agree.checked) return say("Отметьте согласие на обработку данных.", 1);
  const comment = f.comment.value.trim().replace(/\s*\n\s*/g, "; ");
  const date = f.date.value && f.date.value.split("-").reverse().join(".");
  const items = pick.map(n => `${by[n].t} ${rub(by[n].p)}`).join(", ");
  const details = ["Макет shokodar", items, date && "к дате " + date, f.budget.value.trim() && "бюджет " + f.budget.value.trim(), "связь: " + f.via.value, comment].filter(Boolean).join(", ");
  btn.disabled = true; btn.textContent = "Отправляем…";
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify({site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: ""}), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw 0;
    form.reset(); pick = []; save(); say("Спасибо, заявка принята! Я свяжусь с вами и уточню детали.");
  } catch { say('Заявка не отправилась. Напишите <a href="https://vk.me/buketkonfet_vkusno" target="_blank" rel="noopener">в ВК</a> или позвоните <a href="tel:+79164611470">8 916 461-14-70</a>.', 1); }
  finally { btn.disabled = false; btn.textContent = "Отправить заявку"; }
});
drawPick();

/* menu */
const nav = $(".nav"), bg = $("#burger"), menu = on => { nav.classList.toggle("open", on); bg.setAttribute("aria-expanded", on); };
bg.onclick = () => menu(!nav.classList.contains("open"));
nav.addEventListener("click", () => menu(false));
