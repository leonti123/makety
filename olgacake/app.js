const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";
const BF = '<svg aria-hidden="true"><use href="#bf"/></svg>';

/* ---------- fillings (из прайса Ольги) ---------- */
const FILL = [
  {n: "Сникерс", p: 2200, m: 1.5, g: "15", d: "Шоколадный бисквит, крем чиз с арахисовой пастой, взбитый шоколадный ганаш, солёная карамель, арахис"},
  {n: "Шоколад-вишня", p: 2200, m: 1.5, g: "15", d: "Шоколадный бисквит, взбитый шоколадный ганаш, вишнёвое конфи, крем чиз"},
  {n: "Молочная девочка", p: 2300, m: 1.5, g: "15", d: "Тонкие коржи на сгущённом молоке, крем чиз на сливках, солёная карамель или клубничное конфи"},
  {n: "Молочный ломтик", p: 2400, m: 1.5, g: "15", d: "Влажные шоколадные коржи, лёгкий крем чиз на белом шоколаде, шоколадная пропитка"},
  {n: "Манго-клубника", p: 2200, m: 2, g: "2", d: "Лимонный бисквит, клубничное конфи, манговый крем, крем чиз"},
  {n: "Лавандовый", p: 2200, m: 2, g: "2", d: "Лавандовый бисквит, черничное конфи, лимонный курд, крем чиз"},
  {n: "Кофе-груша", p: 2400, m: 2, g: "2", d: "Кофейный мусс, топлёная груша, солёная карамель, шоколадный крем чиз, шоколадный бисквит"},
  {n: "Апельсин в шоколаде", p: 2400, m: 2, g: "2", d: "Шоколадный бисквит на сметане, крем чиз с тёмным шоколадом, апельсиновый шоколад"},
  {n: "Фисташка-малина", p: 2400, m: 2, g: "2 w", d: "Фисташковый бисквит, малиновое конфи, фисташковый крем"},
  {n: "Мятный", p: 2400, m: 2, g: "2", d: "Ванильный бисквит, мармелад из чёрной смородины, мятный мусс, крем чиз с чёрной смородиной"},
  {n: "Киндер Кантри", p: 2400, m: 2, g: "2", d: "Шоколадный бисквит, прослойка из белого шоколада и воздушной пшеницы, мусс на белом шоколаде, шоколадный крем чиз"},
  {n: "Молочный шоколад-банан", p: 2400, m: 2, g: "2 w", d: "Бисквит на молочном шоколаде, взбитый ганаш, банановый карамельный крем, хрустящий слой"},
  {n: "Цитрусовый взрыв", p: 2400, m: 2, g: "2", d: "Шоколадный бисквит, мандариновый мусс, цитрусовый жем, крем чиз"},
  {n: "Смородина-лаванда-лайм", p: 2700, m: 3.5, g: "w", d: "Смородиновый бисквит, смородиновый ганаш, лаймовый гель", from: true},
  {n: "Базилик-манго-персик", p: 2700, m: 3.5, g: "w", d: "Базиликовый бисквит, манговый ганаш, персиковое конфи", from: true},
  {n: "Красный бархат", p: 2700, m: 3.5, g: "w", d: "Классика с вишней или клубникой, которая не выходит из моды", from: true},
  {n: "Бенто 500 г", p: 1400, g: "b", fix: "1 400 ₽ за 500 г", d: "Ванильное наслаждение с вишней, клубникой или малиной, Ягодный бум, Шоколад-вишня, Сникерс"},
  {n: "Бенто 1 кг", p: 2400, g: "b", fix: "2 400 ₽ за 1 кг", d: "Молочный ломтик, Клубничный лимонад, Ягодный бум, Сникерс, Шоколад-вишня, Манго-клубника, ванильная ягода"}
];
const CAKE_FILL = FILL.filter(f => f.g !== "b");

/* ---------- catalog ---------- */
const CARDS = [
  {t: "Бенто-торты", img: "g-p9494135_1", tag: "500 г и 1 кг", d: "Маленький торт с рисунком и надписью в бенто-боксе, с ложечкой и свечкой", price: "1 400 ₽", unit: "за 500 г",
   pics: ["g-p9494135_1", "g-782_1", "g-p9494135_0", "g-782_3"],
   text: "<p>Бенто размером S весит 500 г, M весит 1 кг. В цену входит простой рисунок и надпись в 2–4 слова, сложный рисунок или длинная надпись +100–200 ₽. Сахарные картинки и ягоды оплачиваются отдельно.</p><ul><li>S, 500 г: 1 400 ₽</li><li>M, 1 кг: 2 400 ₽</li><li>Наборы: бенто S и 5 или 8 капкейков</li></ul>"},
  {t: "Детские торты", img: "g-786_4", tag: "от 1,5 кг", d: "Динозавры, мультгерои, зайки и машинки: торт, который ребёнок запомнит", price: "от 2 200 ₽", unit: "за кг",
   pics: ["g-786_4", "g-875_4", "g-p7762429_0", "g-875_2"],
   text: "<p>Детский торт должен выглядеть так, как хочется именно ребёнку. Минимальный вес 1,5–1,7 кг.</p><ul><li>Сникерс, Шоколад-вишня: 2 200 ₽/кг</li><li>Молочная девочка: 2 300 ₽/кг</li><li>Молочный ломтик, Киндер Кантри, Апельсин в шоколаде: 2 400 ₽/кг</li></ul><p>Фигурки из мастики и шоколада, сахарные картинки и ягоды считаются отдельно.</p>"},
  {t: "Мужские торты", img: "g-p7471207_1", tag: "любой дизайн", d: "Танки, машины, рыба, надписи с юмором и строгий чёрный шоколад", price: "от 2 200 ₽", unit: "за кг",
   pics: ["g-p7471207_1", "g-p7471207_2", "g-p7471207_4", "g-p7471207_0"],
   text: "<p>Мужские торты с любым оформлением на ваш вкус. Популярные начинки: Кофе-груша, Сникерс, Шоколад-вишня, Апельсин в шоколаде.</p><ul><li>Начинки от 1,5 кг: 2 200–2 400 ₽/кг</li><li>Начинки от 2 кг: 2 200–2 400 ₽/кг</li></ul>"},
  {t: "Женские и юбилейные", img: "g-721_0", tag: "торт-книга, короны", d: "Короны, цветы, губы, торт-книга на 85 лет и смешная Гусыня", price: "от 2 200 ₽", unit: "за кг",
   pics: ["g-721_0", "g-814_0", "g-823_4", "g-857_0"],
   text: "<p>Торты на день рождения, юбилей и годовщину. Ольга продумывает идею вместе с вами: надпись, цвета, фигурки.</p><ul><li>Торт-книга на 85 лет: 2,3 кг, Молочная девочка с клубникой</li><li>Гусыня: 4 кг без оформления</li></ul>"},
  {t: "Свадебные торты", img: "g-p6089045_1", tag: "эскиз заранее", d: "Эскиз до начала работы, сборка и доставка на площадку", price: "от 2 700 ₽", unit: "за кг",
   pics: ["g-p6089045_1", "g-823_1", "g-p6089045_3", "g-821_0"],
   text: "<p>Ольга заранее рисует эскиз, и вы обсуждаете каждую деталь до начала работы. Прямоугольный торт 13 × 42 см весит около 8 кг и подходит для свадьбы до 30 гостей.</p><ul><li>Смородина-лаванда-лайм, Базилик-манго-персик</li><li>Фисташка-малина, Молочный шоколад-банан</li><li>Красный бархат с вишней или клубникой</li></ul><p>При заказе от 8 кг набор из 6 начинок в подарок.</p>"},
  {t: "Ярусные торты", img: "g-p11286941_1", tag: "от 3,5 кг", d: "Два и три яруса для больших праздников, любая начинка из прайса", price: "от 2 700 ₽", unit: "за кг",
   pics: ["g-p11286941_1", "g-p11286941_0", "g-p11286941_3", "g-p6089045_4"],
   text: "<p>Ярусные торты можно сделать от 3,5 кг. Внутри любая начинка из списка: от Кофе-груши до Цитрусового взрыва. Сколько ярусов нужно на ваших гостей, покажет расчёт ниже.</p>"},
  {t: "Капкейки", img: "g-p7471460_1", tag: "наборы", d: "Кекс с начинкой и шапочкой крем чиз, оформление на любой вкус", price: "1 000 ₽", unit: "за 4 шт",
   pics: ["g-p7471460_1", "g-p7471460_0", "g-p7471460_3", "g-p7471460_4"],
   text: "<p>Бисквит ванильный, шоколадный, лимонный, красный бархат или кокосовый. Начинки: вишня, клубника, малина, манго, карамель, груша, ганаш на молочном шоколаде, лимонный курд, персик, абрикос.</p><ul><li>4 шт: 1 000 ₽</li><li>6 шт: 1 500 ₽</li><li>12 шт: 3 000 ₽</li></ul><p>Минимальный декор входит в цену, картинки, фигурки и пряники отдельно.</p>"},
  {t: "Пирожные и моти", img: "g-752_1", tag: "от 4 шт", d: "Муссовые яйца, Арбузики, сердца и японские моти", price: "от 200 ₽", unit: "за шт",
   pics: ["g-752_1", "g-p7471441_0", "g-673_0", "g-p7471441_2"],
   text: "<ul><li>Муссовые яйца, ваниль-манго или шоколад-вишня: 250 ₽/шт</li><li>Арбузики, фисташковый мусс с маком и малиной: 360 ₽/шт</li><li>Муссовые сердца, мандарин-шампанское или три шоколада: 250 ₽/шт</li><li>Моти, ваниль-клубника, шоколад, маракуйя, орео: 200 ₽/шт</li></ul><p>Пирожные заказываются от 4 штук.</p>"},
  {t: "Шоколад и конфеты", img: "g-665_2", tag: "в подарок", d: "Дубайский шоколад, Киндер Кантри и конфеты в коробке", price: "1 600 ₽", unit: "за плитку",
   pics: ["g-665_2", "g-665_3", "g-663_0", "g-p7471441_3"],
   text: "<ul><li>Шоколад Kinder Country, тёмный или молочный: 1 600 ₽</li><li>Дубайский шоколад с катаифи и фисташковой пастой: 1 600 ₽</li><li>Конфеты птичье молоко, шоколадные, фисташковые, малиновые, маракуйя</li></ul><p>Красиво упакую для подарка.</p>"},
  {t: "Шоколадные фигурки", img: "g-715_0", tag: "в подарок", d: "Реалистичные пельмени, сигары и шоколадная колбаса из шоколада", price: "по запросу", unit: "",
   pics: ["g-715_0", "g-p7471441_3"], noprice: true,
   text: "<p>Набор шоколадных фигурок: реалистичные шоколадные пельмени, стильные сигары и шоколадная колбаса. Подходит как подарок мужчине или дополнение к торту.</p>"},
  {t: "Торт-сюрприз", img: "g-795_0", tag: "−20%", d: "Раз в месяц: торт 2 кг, дизайн придумывает Ольга", price: "−20%", unit: "к цене",
   pics: ["g-795_0"],
   text: "<p>Каждый месяц Ольга делает один торт со скидкой 20%. Условие одно: вы не выбираете дизайн, она творит. Вес торта 2 кг.</p>"},
  {t: "Мастер-класс", img: "g-786_0", tag: "индивидуально", d: "Готовим торт вместе у вас дома или у Ольги", price: "по запросу", unit: "",
   pics: ["g-786_0"], noprice: true,
   text: "<p>Вместе печём бисквит, выравниваем, украшаем и обсуждаем детали. Ольга показывает техники, которые использует в работе, и объясняет, как добиться аккуратности и баланса во вкусе.</p>"}
];
$("#cards").innerHTML = CARDS.map((c, i) => `<button class="card" type="button" data-i="${i}">
  <div class="card__img"><img src="img/${c.img}.webp" alt="${c.t}" loading="lazy" width="380" height="475"><span class="card__tag">${c.tag}</span></div>
  <div class="card__b"><h3>${c.t}</h3><p class="card__d">${c.d}</p><p class="card__p">${c.price}${c.unit ? " " + c.unit : ""}<span>Подробнее</span></p></div></button>`).join("");

const dlg = $("#dlg");
const openCard = i => {
  const c = CARDS[i];
  $("#dTitle").textContent = c.t;
  $("#dPrice").textContent = c.noprice ? "" : c.price + (c.unit ? " " + c.unit : "");
  $("#dText").innerHTML = c.text;
  const show = k => { $("#dImg").src = `img/${c.pics[k]}.webp`; $("#dImg").alt = c.t; $$("#dThumbs button").forEach((b, j) => b.setAttribute("aria-current", j === k)); };
  $("#dThumbs").innerHTML = c.pics.length > 1 ? c.pics.map((p, k) => `<button type="button" data-k="${k}"><img src="img/${p}.webp" alt=""></button>`).join("") : "";
  $$("#dThumbs button").forEach(b => b.onclick = () => show(+b.dataset.k));
  show(0);
  $("#dGo").onclick = () => { setWhat(c.t); dlg.close(); };
  dlg.showModal();
};
$("#cards").addEventListener("click", e => { const b = e.target.closest(".card"); if (b) openCard(+b.dataset.i); });
$(".dlg__x", dlg).onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

/* ---------- calculator ---------- */
let pick = CAKE_FILL[0];
const fp = $("#fpick");
fp.innerHTML = CAKE_FILL.map((f, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-i="${i}">${f.n}<small>${f.from ? "от " : ""}${(f.p / 1000).toFixed(1).replace(".", ",")}к</small></button>`).join("");
fp.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; choose(+b.dataset.i); });
const choose = i => { pick = CAKE_FILL[i]; $$("button", fp).forEach((b, j) => b.setAttribute("aria-checked", j === i)); calc(); };
const range = $("#guests"), cake = $("#cake");
const TIER = [{c: "#ffffff", s: "#cfe3f2"}, {c: "#eaf6fd", s: "#b9dcf1"}, {c: "#d4ecfa", s: "#9fcde9"}];
const fmtKg = w => (Math.round(w * 10) / 10).toString().replace(".", ",") + " кг";
let last = {};
function calc() {
  const g = +range.value;
  range.style.setProperty("--p", ((g - range.min) / (range.max - range.min) * 100) + "%");
  $("#gOut").textContent = g;
  let w = Math.max(g * 0.15, pick.m || 1.5);
  w = Math.round(w * 10) / 10;
  const tiers = w < 3.5 ? 1 : w <= 6 ? 2 : 3;
  const price = Math.round(w * pick.p / 100) * 100;
  $("#rW").textContent = fmtKg(w);
  $("#rT").textContent = tiers;
  $("#rP").textContent = (pick.from ? "от " : "") + rub(price);
  const notes = [];
  if (g * 0.15 < (pick.m || 1.5)) notes.push(`У начинки «${pick.n}» минимальный вес ${fmtKg(pick.m)}.`);
  notes.push("Цена без декора: фигурки, ягоды и картинки считаются отдельно.");
  $("#rNote").textContent = notes.join(" ");
  last = {g, w, tiers, price, f: pick.n};
  draw(w, tiers);
}
function draw(w, tiers) {
  // bottom tier width grows with weight
  const base = Math.min(330, 190 + w * 16);
  const parts = [];
  const plate = 330;
  let y = 318, wd = base;
  const hs = tiers === 1 ? [Math.min(120, 70 + w * 14)] : tiers === 2 ? [96, 82] : [90, 76, 64];
  const ws = tiers === 1 ? [base] : tiers === 2 ? [base, base * .68] : [base, base * .72, base * .48];
  parts.push(`<ellipse cx="200" cy="330" rx="${plate / 2 + 6}" ry="16" fill="#16325e" opacity=".12"/><rect x="${200 - plate / 2}" y="318" width="${plate}" height="12" rx="6" fill="#fff" stroke="#b9dcf1"/>`);
  for (let i = 0; i < tiers; i++) {
    const h = hs[i]; wd = ws[i]; const x = 200 - wd / 2; y -= h; const t = TIER[i];
    let drips = "";
    const n = Math.max(4, Math.round(wd / 34));
    for (let k = 0; k < n; k++) { const dx = x + 10 + (wd - 20) * (k + .5) / n, dl = 10 + ((k * 7 + i * 3) % 4) * 6; drips += `<path d="M${dx - 7} ${y + 6} v${dl} a7 7 0 0 0 14 0 v-${dl}z" fill="#d3203f"/>`; }
    let beads = "";
    for (let k = 0; k < n * 2; k++) beads += `<circle cx="${x + 6 + (wd - 12) * k / (n * 2 - 1)}" cy="${y + h - 4}" r="4.2" fill="#fff" stroke="${t.s}"/>`;
    parts.push(`<g class="tier"><rect x="${x}" y="${y}" width="${wd}" height="${h}" rx="12" fill="${t.c}" stroke="${t.s}" stroke-width="2"/><rect x="${x}" y="${y}" width="${wd}" height="12" rx="6" fill="#d3203f"/>${drips}${beads}</g>`);
  }
  // cherries + butterfly topper
  const topW = ws[tiers - 1];
  parts.push(`<use href="#cherry" x="${200 - 26}" y="${y - 44}" width="52" height="52" color="#d3203f"/>`);
  parts.push(`<use href="#bf" x="${200 + topW / 2 - 30}" y="${y - 54}" width="50" height="40" color="#5fb4e0" transform="rotate(14 ${200 + topW / 2 - 5} ${y - 34})"/>`);
  parts.push(`<use href="#bf" x="${200 - topW / 2 - 12}" y="${y + 30}" width="34" height="28" color="#8ccbea" transform="rotate(-18 ${200 - topW / 2} ${y + 44})"/>`);
  cake.innerHTML = parts.join("");
}
range.addEventListener("input", calc);
$("#calcGo").addEventListener("click", () => {
  setWhat(`Торт ${fmtKg(last.w)} на ${last.g} гостей, ${last.tiers} ${last.tiers === 1 ? "ярус" : "яруса"}, начинка ${last.f}, примерно ${rub(last.price)}`);
});
calc();

/* ---------- fillings list ---------- */
const fl = $("#flist");
const renderF = g => {
  fl.innerHTML = FILL.filter(f => g === "all" ? true : f.g.split(" ").includes(g)).map(f => {
    const ci = CAKE_FILL.indexOf(f);
    return `<li>${BF}<b>${f.n}${f.m && f.g !== "w" ? `<span class="min">от ${String(f.m).replace(".", ",")} кг</span>` : ""}</b><span class="pr">${f.fix || (f.from ? "от " : "") + rub(f.p) + "/кг"}</span><p>${f.d}</p>${ci >= 0 ? `<button class="use" type="button" data-ci="${ci}">Посчитать торт с этой начинкой</button>` : ""}</li>`;
  }).join("");
};
renderF("all");
$(".ftabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$(".ftabs button").forEach(x => x.setAttribute("aria-selected", x === b)); renderF(b.dataset.g); });
fl.addEventListener("click", e => { const b = e.target.closest(".use"); if (!b) return; choose(+b.dataset.ci); $("#raschet").scrollIntoView({behavior: "smooth"}); });

/* ---------- gallery ---------- */
const GAL = {
  "Детские": "875_0 875_4 786_4 875_2 p7762429_0 786_2 875_6 875_3 786_5 718_0 875_7 p7762429_4 786_3 764_1 875_5 786_6 782_4 p7762429_1 p7762429_3 875_8",
  "Взрослым": "865_0 823_4 820_0 857_0 868_1 814_0 811_0 p7471207_1 721_0 795_0 763_0 p7471207_2 764_0 p7471207_4 717_0 823_3 823_5 p7471207_0 p7471207_3",
  "Свадебные и ярусные": "823_1 p6089045_1 821_0 851_0 p6089045_3 790_0 p11286941_1 p6089045_0 806_1 p11286941_0 p6089045_4 p11286941_3 780_0",
  "Бенто": "p9494135_1 782_1 p9494135_0 782_3 871_0 782_0 p9494135_2 719_0 782_2 p9494135_3 823_2 716_0 782_5 p9494135_4",
  "Десерты": "p7471460_1 752_1 673_0 p7471441_0 665_2 p7471460_3 p7471441_2 715_0 p7471460_0 665_3 p7471441_1 p7471460_4 663_0 871_1 p7471441_4 690_0 p7471441_3"
};
const keys = Object.keys(GAL);
let gCat = keys[0], gShown = 12;
$("#gtabs").innerHTML = keys.map((k, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-k="${k}">${k}</button>`).join("");
const gal = $("#gal"), more = $("#galMore");
const renderG = () => {
  const ids = GAL[gCat].split(" ");
  gal.innerHTML = ids.slice(0, gShown).map(id => `<button type="button" data-src="img/g-${id}.webp"><img src="img/g-${id}.webp" alt="${gCat}: работа Ольги" loading="lazy" width="300" height="400"></button>`).join("");
  more.hidden = ids.length <= gShown;
};
renderG();
$("#gtabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; gCat = b.dataset.k; gShown = 12; $$("#gtabs button").forEach(x => x.setAttribute("aria-selected", x === b)); renderG(); });
more.onclick = () => { gShown += 12; renderG(); };
const lb = document.createElement("dialog"); lb.className = "lb"; lb.innerHTML = '<button class="dlg__x" type="button" aria-label="Закрыть">×</button><img alt="">'; document.body.appendChild(lb);
gal.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $("img", lb).src = b.dataset.src; lb.showModal(); });
lb.addEventListener("click", () => lb.close());

/* ---------- free dates (из поста 9 декабря) ---------- */
const FREE = [12, 14, 17, 20, 21, 22, 26, 27], Y = 2026, M = 11;
const today = new Date(); const todayN = (today.getFullYear() === Y && today.getMonth() === M) ? today.getDate() : (today > new Date(Y, M, 31) ? 32 : 0);
const grid = $("#calGrid");
const first = (new Date(Y, M, 1).getDay() + 6) % 7, days = 31;
let cells = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map(d => `<span class="dw">${d}</span>`).join("");
for (let i = 0; i < first; i++) cells += "<span></span>";
for (let d = 1; d <= days; d++) {
  const free = FREE.includes(d) && d >= todayN, past = d < todayN;
  cells += free ? `<button type="button" class="d free" data-d="${d}" aria-label="${d} декабря свободно">${d}</button>` : `<span class="d${past ? " past" : ""}">${d}</span>`;
}
grid.innerHTML = cells;
grid.addEventListener("click", e => {
  const b = e.target.closest(".free"); if (!b) return;
  $$(".d.on", grid).forEach(x => x.classList.remove("on")); b.classList.add("on");
  const d = String(b.dataset.d).padStart(2, "0");
  $("#fWhen").value = `${Y}-12-${d}`;
  $("#calHint").textContent = `${b.dataset.d} декабря добавлено в заявку.`;
});

/* ---------- order prefill ---------- */
function setWhat(t) { $("#fWhat").value = t; $("#zakaz").scrollIntoView({behavior: "smooth"}); }
$$("[data-what]").forEach(a => a.addEventListener("click", () => setWhat(a.dataset.what)));

/* ---------- lead form ---------- */
const form = $("#form");
const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const sent = $("#sent"), failed = $("#failed"), sendBtn = form.querySelector('[type="submit"]');
form.addEventListener("input", e => { if (e.target.setCustomValidity) e.target.setCustomValidity(""); sent.hidden = failed.hidden = true; });
form.addEventListener("submit", async e => {
  e.preventDefault(); if (sendBtn.disabled) return;
  const f = form.elements;
  if (f.name.value.trim().length < 2) f.name.setCustomValidity("Укажите имя.");
  if (!/^(?:[78]\d{10}|\d{10})$/.test(f.phone.value.replace(/\D/g, ""))) f.phone.setCustomValidity("Проверьте номер телефона.");
  if (!form.reportValidity()) return;
  const clean = s => s.trim().replace(/\s*\n\s*/g, "; ");
  const comment = clean(f.comment.value);
  const details = ["Макет olgacake", f.what.value.trim() && "что: " + clean(f.what.value), f.when.value && "дата: " + f.when.value.split("-").reverse().join("."), "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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
const fabTick = () => { const o = $("#zakaz").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 700 && o.top > innerHeight * .7); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();
