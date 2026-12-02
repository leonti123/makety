const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rub = n => n.toLocaleString("ru-RU").replace(/ |,/g, " ") + " ₽";

/* ---------- data ---------- */
const KIT_BENTO = "В комплекте: деревянная ложечка, свеча, чиркало, открытка и пакет.";
const KIT_CAKE = "В комплекте: свеча, чиркало, открытка и крафт-пакет.";
const BENTO_F = "Ягодная, Клубничный лимонад, Чёрный лес, Шоколадный латте, Сникерс, Карамельный банан, Воздушная малина, Экзотик, Молочный ломтик, Красный бархат, Тройной шоколад, Бабл-гам (от 1 кг)";
const CAT = [
  {id:"bento-s", c:"bento", t:"Бенто-стандарт", m:"450–500 г, 11 см, на 1–2 человек", p:"1 500 ₽", img:"p222_0", stock:1,
   d:["Маленький торт с надписью, который заменяет открытку.", "Начинки: " + BENTO_F + ".", "Можно собрать свой: бисквит и начинка на выбор.", KIT_BENTO]},
  {id:"bento-b", c:"bento", t:"Бенто-большой", m:"1–1,1 кг, 14 см, на 4–5 человек", p:"2 100 ₽", img:"p218_0",
   d:["Тот же бенто, но на компанию. Рисунок, персонаж или зверёк по вашей идее.", "Начинки: " + BENTO_F + ".", KIT_BENTO]},
  {id:"bento-med", c:"bento", t:"Бенто-медовик", m:"открытый, 300–350 г", p:"500 ₽", img:"m12730470_0",
   d:["Маленький медовик с крем-чизом, как у бабушки, только в формате на двоих.", "Украшение крем-чизом бесплатно."]},
  {id:"mer-bento", c:"bento", t:"Меренговый бенто", m:"около 500 г", p:"1 000 ₽", img:"m12730506_2",
   d:["Хрустящая меренга, крем-чиз и ягодная начинка покислее или послаще.", "Крем-чиз сверху входит в стоимость."]},
  {id:"roll-berry", c:"roll", t:"Ягодный меренговый рулет", m:"около 1 кг", p:"1 800 ₽", img:"p115_0", stock:1,
   d:["Самый любимый: воздушная меренга, нежный крем и ягоды с кислинкой.", "Украшение крем-чизом бесплатно. Свежие ягоды или цветы от 400 ₽."]},
  {id:"roll-pist", c:"roll", t:"Фисташковый меренговый рулет", m:"около 1 кг, с малиной", p:"2 000 ₽", img:"p214_0",
   d:["Фисташка и малина в каждом кусочке. Декор лаконичный, без лишнего.", "Ещё вкусы по 2 000 ₽: «Тирамису», «Ягодный милкшейк», «Бабл-гам», «шоколад и глинтвейн», ягодный шоколадный, ПП-рулет."]},
  {id:"roll-choc", c:"roll", t:"Шоколадный рулет с малиной", m:"около 1 кг", p:"2 000 ₽", img:"p16_2",
   d:["Шоколадная меренга и ягоды на выбор: малина, вишня, клубника или голубика.", "Осенью и зимой есть вариант «шоколад и глинтвейн» с пряностями."]},
  {id:"roll-bisk", c:"roll", t:"Бисквитный рулет «Клубничный мохито»", m:"890–930 г без декора", p:"2 000 ₽", img:"m12730518_0",
   d:["Бисквит, ягодное конфи из малины или клубники и клубничный ганаш."]},
  {id:"cake", c:"cake", t:"Торт от 1,5 кг", m:"на праздник и большую компанию", p:"от 1 700 ₽/кг", img:"p219_0",
   d:["11 вкусов по 1 700 ₽/кг: ягодный, Чёрный лес, Красный бархат, Карамельный банан, Бабл-гам, Тирамису, клубничный тирамису, шоколад-вишня, Клубничный лимонад, Сникерс, черника-лимон.", "Декор, форму и размер обсудим. Мастика, сахарная печать, персонажи.", KIT_CAKE]},
  {id:"cake-2000", c:"cake", t:"Торт с авторским вкусом", m:"от 1,5 кг", p:"2 000 ₽/кг", img:"m12730342_4",
   d:["Морковный с апельсиновой карамелью, малина-мята, шоколад-банан, Молочный ломтик, фисташка-малина, клубника-маракуйя, манго-маракуйя.", KIT_CAKE]},
  {id:"mer-cake", c:"cake", t:"Меренговый торт", m:"от 2 кг", p:"1 800 ₽/кг", img:"p194_0",
   d:["Слои меренги, крем-чиз и ягодная начинка. Если торт меньше 2 кг, цена 2 000 ₽/кг.", "Крем-чиз сверху входит в стоимость."]},
  {id:"trifle", c:"cup", t:"Трайфл в стаканчике", m:"от 2 штук", p:"300 ₽/шт", img:"p203_3", stock:1,
   d:["Бисквит, крем и ягодная начинка слоями. Удобно взять с собой и подарить.", "Вкусы: ягодный, Чёрный лес, лимонный, Сникерс, карамельный банан. Или <a href=\"#glass\">соберите свой</a>."]},
  {id:"mug", c:"cup", t:"Торт в кружке", m:"250–300 г, кружка остаётся", p:"2 000 ₽", img:"m13002696_1",
   d:["Подарок, который остаётся: каждое чаепитие напомнит о празднике.", "Бисквит и начинку выбираете сами. Крем-чиз с посыпкой в стоимости."]},
  {id:"burger", c:"salt", t:"Бенто-бургер", m:"1 кг", p:"3 500 ₽", img:"m12730538_1",
   d:["Выглядит как сладкий бенто, а внутри бургер: сырный бисквит, котлета из мраморной говядины, два соуса, помидор, лук, домашний плавленый сыр и солёный крем-чиз."]},
  {id:"meat", c:"salt", t:"Мясной торт", m:"2 кг", p:"5 100 ₽", img:"m12730538_3",
   d:["Большой солёный торт-бургер для мужской компании или папиного праздника."]},
  {id:"bento-love", c:"bento", t:"Бенто с вашей надписью", m:"450–500 г", p:"1 500 ₽", img:"m12730506_0",
   d:["Любая фраза от руки: «Мир начинается с мамы», «Терпи, ты сам меня выбрал» или своя.", "Рисунок или сахарная печать с фото по желанию."]},
];

const F = {
  bento: [
    ["Ягодная","ванильный бисквит, клубника, вишня, малина или клюква, сливочная пропитка, крем-чиз","#E2394F"],
    ["Клубничный лимонад","лимонный бисквит, лимонная пропитка, клубничная начинка, крем-чиз","#F4D23C"],
    ["Чёрный лес","шоколадный шифоновый бисквит, крем-чиз, вишнёвое, клубничное или малиновое конфи","#7E1426"],
    ["Шоколадный латте","шоколадный шифоновый бисквит, кофейная пропитка, крем-чиз, кофейный мусс","#B08060"],
    ["Сникерс","шоколадный бисквит, молочная пропитка, крем-чиз, домашняя солёная карамель с арахисом","#9A6235"],
    ["Карамельный банан","ванильный бисквит, молочная пропитка, крем-чиз, банан в карамели","#E0B060"],
    ["Воздушная малина или клубника","ванильный бисквит, ягодная пропитка, ягодный мусс, крем-чиз","#E58BA6"],
    ["Экзотик","ванильный бисквит, лимонная пропитка, конфи манго-маракуйя, крем-чиз","#F29A2E"],
    ["Молочный ломтик","шоколадный бисквит, молочная пропитка, шоколадный крем","#6B4030"],
    ["Красный бархат","бисквит красный бархат, вишнёвое конфи, крем-чиз","#A8273A"],
    ["Тройной шоколад","шоколадный бисквит, молочный мусс, шоколадный мусс, крем-чиз","#5A3428"],
    ["Бабл-гам, от 1 кг","клубничный бисквит, крем-чиз, банановый мусс, клубничный мусс","#F2A7B5"],
  ],
  c1700: [
    ["Ягодная","ванильные бисквиты, сливочная пропитка, крем-чиз, ягодная начинка покислее или послаще","#E2394F"],
    ["Чёрный лес","шоколадный шифоновый бисквит, крем-чиз, вишнёвый конфитюр","#7E1426"],
    ["Красный бархат","бисквит красный бархат, сливочная пропитка, крем-чиз, клубничная или вишнёвая начинка","#A8273A"],
    ["Карамельный банан","ванильный бисквит, молочная пропитка, крем-чиз, банан в карамели","#E0B060"],
    ["Бабл-гам","клубничный бисквит, крем-чиз, банановый мусс, клубничный мусс","#F2A7B5"],
    ["Тирамису","ванильный бисквит, кофейный мусс, кофейная пропитка, крем-чиз","#B08060"],
    ["Клубничный или малиновый тирамису","ванильный бисквит, ягодный мусс, ягодная пропитка, крем-чиз","#E58BA6"],
    ["Шоколад-вишня","шоколадный бисквит, вишнёвый конфитюр, шоколадный ганаш, крем-чиз","#5A3428"],
    ["Клубничный лимонад","лимонный бисквит, клубничное конфи, клубничный мусс, лимонная пропитка, крем-чиз","#F4D23C"],
    ["Сникерс","шоколадный бисквит, молочный ганаш, молочная пропитка, крем-чиз, солёная карамель с арахисом","#9A6235"],
    ["Черника-лимон","ванильный бисквит, черничный мусс, лимонный мусс, крем-чиз","#3E3A72"],
  ],
  c2000: [
    ["Морковный","морковный бисквит, апельсиновая карамель, крем-чиз","#F29A2E"],
    ["Малина-мята","ванильный бисквит, малиновая начинка, мятный крем, мятная пропитка, крем-чиз","#4F735C"],
    ["Шоколад-банан","шоколадный бисквит, хрустящий слой, банановый крем, ганаш на молочном шоколаде","#E0B060"],
    ["Молочный ломтик","шоколадный бисквит, ванильный мусс, шоколадный ганаш, шоколадный крем","#6B4030"],
    ["Фисташка-малина","фисташковый бисквит, фисташковый мусс, малиновое конфи, фисташковый крем","#8BAA5A"],
    ["Клубника-маракуйя","шоколадный бисквит, мусс из маракуйи, клубничное конфи, крем-чиз","#E2394F"],
    ["Манго-маракуйя","шоколадный бисквит, мусс маракуйя, конфи манго-маракуйя, крем-чиз","#F4B32E"],
  ],
};
const OWN_S = ["ванильный","шоколадный","красный бархат","клубничный","лимонный (для тортов)"];
const OWN_F = ["клубника","клюква","вишня","малина","кофейный мусс","сникерс","молочный шоколад","банан в карамели","клубнично-сливочный тирамису","банановый мусс","малиновый мусс","лимонный курд","апельсиновый курд","черника","чёрная смородина","брусника"];

const GAL = ["p235_0","p219_1","p226_0","p211_0","p203_0","p197_2","p195_3","p218_2","m12730342_3","p183_1","p179_0","p166_5",
  "p171_0","p164_1","p164_3","p115_2","p23_0","p20_4","p9_0","p8_0","p6_5","p5_1","p3_0","p1_0",
  "m12730342_0","m12730342_1","m12730470_1","m12881923_0","m12881923_4","m13002696_4","p230_0","p222_1","p214_2","m12707458_1","p194_2","p235_6"];

const REV = [
  ["Свет Лана","24 декабря 2025","Попробовала бисквитный рулет «Клубничный мохито»! Это нереально вкусно, нежно и ароматно! А всё упаковано?! Продумана каждая деталь! Галя просто волшебница с золотыми ручками. Всем рекомендую!"],
  ["Наталия Кузнецова","4 сентября 2025","Сегодня попробовали фисташковый меренговый рулет: безумно вкусный и нежный, не говоря уже о том, что даже без дополнительного декора рулет очаровательно украшен! Благодарю за красоту и вкусноту!"],
  ["Анастасия Касьянова-Паршина","9 июня 2025","Невероятный меренговый рулет. Нежнейшая меренга с хрустящей корочкой снаружи и мягкой, тающей серединкой внутри. Начинка идеальная: не приторно, с приятной кислинкой."],
  ["Дарья Наумова","18 марта 2025","Вкусно! Быстро! Красиво! Невероятной красоты и вкуса рулет. Свою стоимость оправдал на все 200%. Для меня ещё очень важной оказалась безотказность выполнить заказ в кратчайшие сроки."],
  ["Татьяна Муханова","21 января 2025","Огромное спасибо за чудесный рулет! Он не только красивый, праздничный, а ещё очень-очень вкусный. Чувствовалось, что приготовлен и украшен он с душой. Все гости в восторге!"],
  ["Маргарита Лескова","12 февраля","Заказывали тортик на день рождения бабушке, получилось очень вкусно! Начинка вишня с шоколадными коржами, идеально вписалась в наш праздник. Дизайн торта получился, как я и хотела."],
  ["Дарья Башлыкова","29 мая","Огромная благодарность за невероятный бенто-торт на день рождения мамы! Дизайн получился в точности таким, как мы и хотели. Торт очень нежный, в меру сладкий, с приятной кислинкой."],
  ["Дарья Ануфриева","23 апреля","Уже второй раз заказывали тортик у Галины, и это снова было мега вкусно! Самый вкусный сникерс из всех, что мы пробовали! Аккуратное оформление, точное исполнение задумки и вежливое общение."],
];

/* ---------- header ---------- */
const burger = $(".burger"), nav = $(".nav");
burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
$$(".nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

/* ---------- catalog ---------- */
const grid = $("#grid");
grid.innerHTML = CAT.map(x => `
  <article class="card" data-id="${x.id}" data-c="${x.c}" tabindex="0" aria-label="${x.t}, ${x.p}">
    ${x.stock ? '<span class="card__tag">бывает в наличии</span>' : ""}
    <div class="card__img"><img src="img/${x.img}.jpg" alt="${x.t}" loading="lazy" width="720" height="960"></div>
    <div class="card__b">
      <h3>${x.t}</h3>
      <p class="card__m">${x.m}</p>
      <div class="card__f"><span class="card__p">${x.p}</span><button class="card__more" type="button">Подробнее</button></div>
    </div>
  </article>`).join("");
$$("#menu .tab").forEach(b => b.addEventListener("click", () => {
  $$("#menu .tab").forEach(t => { t.classList.toggle("is-on", t === b); t.setAttribute("aria-selected", t === b); });
  $$(".card").forEach(c => c.classList.toggle("is-hidden", b.dataset.cat !== "all" && c.dataset.c !== b.dataset.cat));
}));

/* ---------- basket ---------- */
const cart = new Map();
const basket = $("#basket"), basketList = $("#basketList");
function renderBasket() {
  basket.hidden = !cart.size;
  basketList.innerHTML = [...cart].map(([k, v]) => `<li><span>${v}</span><button type="button" data-k="${k}" aria-label="Убрать">убрать</button></li>`).join("");
}
basketList.addEventListener("click", e => { const k = e.target.dataset.k; if (k) { cart.delete(k); renderBasket(); } });
function addToOrder(key, label, what) {
  cart.set(key, label); renderBasket();
  if (what) { const s = $("#fWhat"); const o = [...s.options].find(o => o.text === what); if (o) s.value = o.text; }
  $("#order").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
}
const WHAT = {bento:"Бенто-торт", roll:"Меренговый рулет", cake:"Торт от 1,5 кг", salt:"Бенто-бургер или мясной торт"};

/* ---------- item dialog ---------- */
const dlg = $("#dlg"); let cur = null;
function openItem(id) {
  cur = CAT.find(x => x.id === id); if (!cur) return;
  $("#dImg").src = `img/${cur.img}.jpg`; $("#dImg").alt = cur.t;
  $("#dTitle").textContent = cur.t; $("#dMeta").textContent = cur.m; $("#dPrice").textContent = cur.p;
  $("#dDesc").innerHTML = cur.d.map(s => `<p>${s}</p>`).join("");
  dlg.showModal();
}
grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openItem(c.dataset.id); });
grid.addEventListener("keydown", e => { if (e.key === "Enter") { const c = e.target.closest(".card"); if (c) openItem(c.dataset.id); } });
$("#dOrder").addEventListener("click", () => {
  dlg.close();
  const what = cur.id === "mer-cake" ? "Меренговый торт" : cur.id === "trifle" ? "Трайфлы" : cur.id === "mug" ? "Торт в кружке" : WHAT[cur.c];
  addToOrder(cur.id, `${cur.t}, ${cur.p}`, what);
});
[dlg, $("#lb")].forEach(d => {
  d.addEventListener("click", e => { if (e.target === d || e.target.classList.contains("dlg__x")) d.close(); });
});
$$("[data-order]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); addToOrder("roll", "Меренговый рулет, от 1 800 ₽", "Меренговый рулет"); }));

/* ---------- glass builder ---------- */
const SPONGE = [["ванильный","#F1D58E"],["шоколадный","#6B4030"],["красный бархат","#A8273A"],["клубничный","#F2A7B5"]];
const FILL = [["клубника","#E2394F"],["малина","#D23B6A"],["вишня","#7E1426"],["клюква","#B3203A"],["черника","#3E3A72"],["чёрная смородина","#2E2030"],["брусника","#C2333F"],["лимонный курд","#F4D23C"],["апельсиновый курд","#F29A2E"],["банан в карамели","#E0B060"],["банановый мусс","#F3E2A0"],["малиновый мусс","#E58BA6"],["клубничный тирамису","#F4BFC4"],["кофейный мусс","#B08060"],["молочный шоколад","#8A5A3C"],["сникерс","#9A6235"]];
const TOP = [["крем-чиз с посыпкой",0],["свежие ягоды",400],["сублимированные ягоды",300],["шоколадная фигурка",200]];
const FORMAT = [["Стаканчик","glass"],["Торт в кружке","mug"]];
const st = {f:"glass", s:0, fl:0, t:0, q:4};
const NS = "http://www.w3.org/2000/svg";
function pills(box, arr, key, withColor) {
  box.innerHTML = arr.map((a, i) => `<button type="button" class="pill" data-i="${i}" aria-pressed="${st[key] === i}">${withColor ? `<i style="background:${a[1]}"></i>` : ""}${a[0]}${!withColor && a[1] ? ` <small>+${a[1]} ₽</small>` : ""}</button>`).join("");
  box.addEventListener("click", e => { const b = e.target.closest(".pill"); if (!b) return; st[key] = +b.dataset.i; $$(".pill", box).forEach(p => p.setAttribute("aria-pressed", p === b)); draw(); });
}
const segBox = $("#optFormat");
segBox.innerHTML = FORMAT.map((f, i) => `<button type="button" data-f="${f[1]}" aria-pressed="${i === 0}">${f[0]}</button>`).join("");
segBox.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st.f = b.dataset.f; st.q = st.f === "glass" ? Math.max(2, st.q) : 1; $$("button", segBox).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
pills($("#optSponge"), SPONGE, "s", true);
pills($("#optFill"), FILL, "fl", true);
pills($("#optTop"), TOP, "t", false);
$("#qMinus").addEventListener("click", () => { st.q = Math.max(st.f === "glass" ? 2 : 1, st.q - 1); draw(); });
$("#qPlus").addEventListener("click", () => { st.q = Math.min(30, st.q + 1); draw(); });

function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; }
function draw() {
  const glass = st.f === "glass";
  const L = $("#layers"), T = $("#topper"); L.innerHTML = ""; T.innerHTML = "";
  const g = el("g", {"clip-path": glass ? "url(#clipGlass)" : "url(#clipMug)"}, L);
  const s = SPONGE[st.s][1], f = FILL[st.fl][1], cream = "#FFF8F0";
  const top = glass ? 62 : 92;
  const seq = [[s,46],[f,30],[cream,24],[s,44],[f,30],[cream,300]];
  let y = 300;
  el("rect", {x:0, y:0, width:260, height:320, fill: glass ? "rgba(255,255,255,.35)" : "#fff"}, g);
  seq.forEach(([c, h], i) => {
    const yy = Math.max(top, y - h);
    el("rect", {x:0, y:yy, width:260, height:y - yy, fill:c}, g);
    if (c === s) for (let k = 0; k < 9; k++) el("circle", {cx: 30 + k * 24 + (i % 2) * 10, cy: yy + 10 + (k % 3) * 11, r: 2.2, fill: "rgba(0,0,0,.12)"}, g);
    if (c === f && i > 0) el("path", {d:`M0 ${yy} Q 30 ${yy - 6} 60 ${yy} T 120 ${yy} T 180 ${yy} T 240 ${yy} T 300 ${yy}`, fill:c, stroke:"none"}, g);
    y = yy;
  });
  // cream dome
  const cx = glass ? 130 : 120, w = glass ? 150 : 150, base = top;
  for (const [dx, dy, r] of [[-48,0,30],[48,0,30],[-22,-12,34],[22,-12,34],[0,-30,34],[0,-52,22]])
    el("circle", {cx: cx + dx, cy: base + dy, r, fill: cream, stroke: "#EADBD3", "stroke-width": 1.5}, T);
  el("path", {d:`M${cx - 6} ${base - 74} q 6 -10 12 0`, fill:"none", stroke:"#EADBD3", "stroke-width":2}, T);
  const t = st.t;
  if (t === 0) { const cols = ["#E2394F","#F4D23C","#5BB3E0","#8BC46A","#F29A2E","#B57BD9"]; for (let k = 0; k < 22; k++) el("rect", {x: cx - 52 + (k * 37) % 104, y: base - 64 + (k * 23) % 62, width: 7, height: 2.6, rx: 1.3, fill: cols[k % 6], transform: `rotate(${k * 47 % 180} ${cx - 50 + (k * 37) % 104} ${base - 62 + (k * 23) % 62})`}, T); }
  if (t === 1) { el("circle", {cx: cx - 18, cy: base - 66, r: 14, fill: "#D9233F"}, T); el("path", {d:`M${cx - 22} ${base - 80} l4 -8 4 8z`, fill:"#4F735C"}, T); [[18,-58,9],[34,-44,8],[-40,-44,8]].forEach(([dx,dy,r]) => el("circle", {cx: cx + dx, cy: base + dy, r, fill: "#3E3A72"}, T)); el("circle", {cx: cx + 4, cy: base - 70, r: 11, fill: "#D23B6A"}, T); }
  if (t === 2) for (let k = 0; k < 16; k++) el("circle", {cx: cx - 46 + (k * 29) % 92, cy: base - 60 + (k * 17) % 50, r: 3 + (k % 3), fill: k % 2 ? "#D23B6A" : "#E58BA6"}, T);
  if (t === 3) { el("rect", {x: cx - 26, y: base - 92, width: 40, height: 30, rx: 4, fill: "#5A3428", transform: `rotate(-12 ${cx} ${base - 76})`}, T); el("path", {d:`M${cx - 18} ${base - 82} h22 M${cx - 18} ${base - 74} h22`, stroke:"#7A4A38", "stroke-width":2, transform:`rotate(-12 ${cx} ${base - 76})`}, T); el("circle", {cx: cx + 26, cy: base - 64, r: 11, fill: "#D9233F"}, T); }
  // vessel outline
  if (glass) {
    $("#shell").setAttribute("d", "M46 60 L60 292 Q62 304 76 304 L184 304 Q198 304 200 292 L214 60");
    $("#handle").setAttribute("d", ""); $("#shine").setAttribute("d", "M66 110 L74 270");
  } else {
    $("#shell").setAttribute("d", "M36 90 L36 270 Q36 304 70 304 L170 304 Q204 304 204 270 L204 90 Z");
    $("#handle").setAttribute("d", "M206 130 C254 128 254 244 206 240"); $("#shine").setAttribute("d", "M54 120 L54 250");
  }
  $("#qVal").textContent = st.q;
  const unit = glass ? 300 : 2000, add = TOP[st.t][1];
  const sum = unit * st.q + add;
  $("#bSum").textContent = (add ? "от " : "") + rub(sum);
  $("#bHint").textContent = glass ? "300 ₽ за стаканчик, от 2 шт" + (add ? ", добавка от " + add + " ₽" : "") : "2 000 ₽ за торт в кружке" + (add ? ", добавка от " + add + " ₽" : "");
  $("#bName").textContent = `${SPONGE[st.s][0]} · ${FILL[st.fl][0]}`;
}
draw();
$("#bAdd").addEventListener("click", () => {
  const glass = st.f === "glass";
  const label = `${glass ? "Трайфл" : "Торт в кружке"}: бисквит ${SPONGE[st.s][0]}, начинка ${FILL[st.fl][0]}, верх ${TOP[st.t][0]}, ${st.q} шт`;
  addToOrder("glass-" + Date.now(), label, glass ? "Трайфлы" : "Торт в кружке");
});

/* ---------- fillings ---------- */
const fills = $("#fills");
function showFills(k) {
  if (k === "own") {
    fills.classList.remove("is-cut"); $("#fillsMore").hidden = true;
    fills.innerHTML = `<div class="own"><div class="fill"><h3>Бисквит</h3><ul>${OWN_S.map(s => `<li>${s}</li>`).join("")}</ul></div><div class="fill"><h3>Начинка</h3><ul>${OWN_F.map(s => `<li>${s}</li>`).join("")}</ul></div></div>`;
    return;
  }
  fills.innerHTML = F[k].map(([n, d, c]) => `<div class="fill" style="--c:${c}"><h3>${n}</h3><p>${d}</p></div>`).join("");
  const cut = F[k].length > 6; fills.classList.toggle("is-cut", cut); $("#fillsMore").hidden = !cut;
}
$("#fillsMore").addEventListener("click", () => { fills.classList.remove("is-cut"); $("#fillsMore").hidden = true; });
$$(".tabs--f .tab").forEach(b => b.addEventListener("click", () => {
  $$(".tabs--f .tab").forEach(t => { t.classList.toggle("is-on", t === b); t.setAttribute("aria-selected", t === b); });
  showFills(b.dataset.f);
}));
showFills("bento");

/* ---------- gallery + lightbox ---------- */
const gal = $("#gal"), more = $("#galMore"); let shown = 0;
function addGal(n) {
  GAL.slice(shown, shown + n).forEach((id, i) => {
    const b = document.createElement("button"); b.type = "button"; b.dataset.i = shown + i; b.setAttribute("aria-label", "Открыть фото");
    b.innerHTML = `<img src="img/${id}.jpg" alt="Работа кондитера Галины" loading="lazy" width="720" height="960">`; gal.appendChild(b);
  });
  shown = Math.min(GAL.length, shown + n); more.hidden = shown >= GAL.length;
}
addGal(12); more.addEventListener("click", () => addGal(12));
const lb = $("#lb"), lbImg = $("#lbImg"); let li = 0;
const lbShow = i => { li = (i + GAL.length) % GAL.length; lbImg.src = `img/${GAL[li]}.jpg`; lbImg.alt = "Работа кондитера Галины"; };
gal.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; lbShow(+b.dataset.i); lb.showModal(); });
$(".lb__prev").addEventListener("click", () => lbShow(li - 1));
$(".lb__next").addEventListener("click", () => lbShow(li + 1));
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lbShow(li - 1); if (e.key === "ArrowRight") lbShow(li + 1); });

/* ---------- reviews ---------- */
const star = '<svg><use href="#star"/></svg>';
$("#revs").innerHTML = REV.map(([n, d, t]) => `<article class="rev"><div class="rev__stars" aria-label="5 из 5">${star.repeat(5)}</div><p>${t}</p><p class="rev__by">${n}<small>${d}</small></p></article>`).join("");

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
  const order = [...cart.values()].join("; ");
  const details = ["Макет vkusnyashka-psk", "что: " + (order || f.what.value), f.when.value.trim() && "когда: " + f.when.value.trim(), f.filling.value.trim() && "начинка: " + f.filling.value.trim(), f.text.value.trim() && "надпись: " + f.text.value.trim(), "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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

/* ---------- floating button ---------- */
const fab = $(".fab");
const fabTick = () => { const o = $("#order").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 900 && o.top > innerHeight * .6); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();
