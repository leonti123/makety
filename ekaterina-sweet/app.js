const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));

/* ---------- data ---------- */
const NY = [
  ["Ёлочные шары", "Буэно, манго-маракуйя, Твикс, тёмный шоколад-вишня, йогурт-кокос-лайм. От 4 шт.", "от 300 ₽/шт"],
  ["Корпусные мандарины", "Наборы от 4 штук", "400 ₽/шт"],
  ["Ёлка из пряничного теста", "С нежным кремом и клубничным конфи", "2 300 ₽"],
  ["Орешки со сгущёнкой", "Двойная малина, трюфель, лайм-мята-клубника, солёная карамель, кофе-кардамон. Наборы от 6 шт.", "от 50 ₽/шт"],
  ["Шоколадные ёлки", "Пряничная с карамелью, малиновый мармелад, чокопай", "от 800 ₽"],
  ["Медовая ёлка и мини-бенто", "Медовая с кремом и конфи или шоколадно-медовая с карамелью. Ёлка ~850 г, бенто ~550 г.", "от 1 400 ₽"],
  ["Шоколадные игрушки", "Игрушки и шишки, козлики с мишкой, новогодние плитки", "500–650 ₽"]
];

const MONTHS = [
  {m: "Январь", ic: "cake", t: "Дни рождения после праздников", d: "Небольшие муссовые торты с малиной и ванилью, бенто и классические торты для зимних именинников.", img: ["w340_1", "w341_0"], items: [["Бенто-торт, 530 г", "2 400 ₽"], ["Торт от 2 кг", "от 1 800 ₽/кг"]], w: "торт на день рождения"},
  {m: "Февраль", ic: "heart", t: "14 и 23 февраля", d: "Сердечки для любимых и наборы для защитников: капкейки с военной темой, эскимо на палочке и шоколадные наборы с шутками.", img: ["w339_1", "w345_3"], items: [["Капкейки, от 4 шт", "260 ₽/шт"], ["Эскимо: малина, вишня, фисташка-малина, манго-кокос", "210 ₽/шт"], ["Шоколадные наборы к 23 Февраля", "510–600 ₽"]], w: "набор к 23 февраля"},
  {m: "Март", ic: "tulip", t: "8 Марта", d: "Открытые песочные торты и медовики, наборы печенья мадлен с девятью вкусами и шоколадные наборы.", img: ["w353_0", "w351_3"], items: [["Мадлен, 4 / 6 / 9 / 12 шт", "640–1 752 ₽"], ["Открытый медовик, мини 800 ₽", "1 600 ₽"], ["Песочный торт Кофе-Бейлис, 1,2 кг", "2 100 ₽"]], w: "набор к 8 Марта"},
  {m: "Апрель", ic: "egg", t: "Пасха", d: "Куличи с настоящим шоколадом и глазурью, пасхальные десерты и готовые наборчики в красивой упаковке.", img: ["w379_0", "w380_1"], items: [["Наборы куличей", "цена в сообщениях"], ["Пасхальные десерты", "цена в сообщениях"]], w: "куличи к Пасхе"},
  {m: "Май", ic: "cap", t: "Выпускные и День кондитера", d: "Наборы муссовых пирожных на 12–14 штук для выпускного в саду или школе, пирожные картошка с разными вкусами.", img: ["w96_1", "w102_0"], items: [["Муссовые пирожные набором", "цена в сообщениях"], ["Картошка, от 6 шт", "200 ₽/шт"]], w: "пирожные на выпускной"},
  {m: "Июнь", ic: "fruit", t: "Корпусные пирожные", d: "Банан, малина, кокос, фисташка с пралине. Хрустящая шоколадная оболочка, внутри мусс и ягодный акцент.", img: ["w421_6", "w425_1"], items: [["Набор корпусных пирожных", "цена в сообщениях"], ["Можно собрать разные вкусы", ""]], w: "набор корпусных пирожных"},
  {m: "Июль", ic: "wave", t: "Летние торты", d: "Торт-остров с тирамису, наборы корпусных пирожных с кокосом, чёрной смородиной и фисташкой.", img: ["w430_0", "w432_0"], items: [["Торт-остров Тирамису", "7 500 ₽"], ["Торт от 2 кг", "от 1 800 ₽/кг"]], w: "торт-остров"},
  {m: "Август", ic: "rings", t: "Свадьбы и юбилеи", d: "Изящные свадебные торты, которых хватит всем гостям, и торты-истории для юбиляров.", img: ["w444_0", "w437_0"], items: [["Свадебный торт Киндер криспи, 3 кг", "8 700 ₽"], ["Торт от 2 кг", "от 1 800 ₽/кг"]], w: "свадебный торт"},
  {m: "Сентябрь", ic: "pencil", t: "1 сентября и День учителя", d: "Корпусные пирожные с шоколадными карандашами, линейкой и листьями, мадлен и эскимо с деталями из математики и английского.", img: ["w465_0", "w461_0"], items: [["Наборы для учителей", "цена в сообщениях"], ["Бенто с надписью для учителя", "от 2 400 ₽"]], w: "набор ко Дню учителя"},
  {m: "Октябрь", ic: "star", t: "Юбилеи", d: "Большие торты с историей: торт-остров на 6 кг с кораблями и маяком, нарядные торты на 35 лет.", img: ["w467_0", "w466_0"], items: [["Молочная девочка", "4 900 ₽"], ["Торт от 2 кг", "от 1 800 ₽/кг"]], w: "торт на юбилей"},
  {m: "Ноябрь", ic: "heart", t: "День матери", d: "Наборы корпусных пирожных для мамы: банан, яблоко, вишня, черника и малина с открыткой.", img: ["w489_1", "w484_0"], items: [["Набор корпусных пирожных", "цена в сообщениях"], ["Пирожные-эскимо Чёрный лес", "цена в сообщениях"]], w: "набор ко Дню матери"},
  {m: "Декабрь", ic: "tree", t: "Новый год", d: "Ёлочные шары, корпусные мандарины, медовые и шоколадные ёлки, орешки и шоколадные игрушки. Заказы до 21 декабря, выдача 27–30 декабря.", img: ["w492_3", "w492_4"], items: [["Ёлка из пряничного теста", "2 300 ₽"], ["Ёлочные шары, от 4 шт", "от 300 ₽/шт"], ["Корпусные мандарины, от 4 шт", "400 ₽/шт"]], w: "новогодний набор"}
];

const ICONS = {
  cake: '<path d="M6 30h28v6H6zM8 20h24v10H8z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 24c3 2 5 2 8 0s5-2 8 0 5 2 8 0" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 12v8" stroke="currentColor" stroke-width="2"/><path d="M20 6c2 2 2 4 0 6-2-2-2-4 0-6z" fill="currentColor"/>',
  heart: '<path d="M20 33S7 25 7 16a7 7 0 0113-3.5A7 7 0 0133 16c0 9-13 17-13 17z" fill="none" stroke="currentColor" stroke-width="2"/>',
  tulip: '<path d="M13 9l4 5 3-6 3 6 4-5v9a7 7 0 01-14 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M20 25v10M20 31c-3-3-6-3-8-2M20 31c3-3 6-3 8-2" fill="none" stroke="currentColor" stroke-width="2"/>',
  egg: '<path d="M20 6c6 0 11 10 11 17a11 11 0 01-22 0C9 16 14 6 20 6z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 22l4-3 4 3 4-3 4 3 4-3" fill="none" stroke="currentColor" stroke-width="2"/>',
  cap: '<path d="M4 16l16-7 16 7-16 7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 19v8c5 4 13 4 18 0v-8M34 17v9" fill="none" stroke="currentColor" stroke-width="2"/>',
  fruit: '<path d="M9 14c3 14 19 18 25 8-8 3-17-1-21-10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13 12l-3-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  wave: '<path d="M4 26c4-4 8-4 12 0s8 4 12 0 6-3 8-2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 22V8l9 7-9 1" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 22h16" stroke="currentColor" stroke-width="2"/>',
  rings: '<circle cx="15" cy="22" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="25" cy="22" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M22 9l3-3 3 3-3 3z" fill="currentColor"/>',
  pencil: '<path d="M9 31l2-7 15-15 5 5-15 15z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M23 12l5 5" stroke="currentColor" stroke-width="2"/>',
  star: '<path d="m20 6 4 8.5 9.3 1.2-6.8 6.4 1.7 9.2L20 26.9l-8.2 4.4 1.7-9.2-6.8-6.4 9.3-1.2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  tree: '<path d="M20 5l7 10h-4l6 8h-4l6 8H9l6-8h-4l6-8h-4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M20 31v5" stroke="currentColor" stroke-width="2"/>'
};

const SWEETS = [
  {t: "Корпусные пирожные", p: "цена по запросу", d: "Банан, яблоко, вишня, мандарин, черника. Оболочка из темперированного шоколада, мусс на натуральном пюре.", img: "w484_1"},
  {t: "Пирожные-эскимо", p: "от 250 ₽/шт", d: "Стандартные от 250 ₽, большие от 320 ₽. Малина, вишня, фисташка-малина, манго-кокос-шоколад, Чёрный лес. От 6 шт.", img: "w488_0"},
  {t: "Капкейки и трайфлы", p: "от 260 ₽/шт", d: "Трайфлы от 260 ₽, капкейки 270 ₽. Чайная груша, лимонный курд, клубничный пломбир, карамель-фундук. От 6 шт.", img: "w147_1"},
  {t: "Бенто-торт", p: "от 2 400 ₽", d: "Около 530 г, на 2–4 человек. Надпись или рисунок на ваш выбор. Мини-бенто от 1 400 ₽.", img: "w487_0"},
  {t: "Меренговый рулет", p: "от 1 600 ₽", d: "От 770 г, 14 начинок: груша-дорблю, лаванда-ежевика, пина колада, тархун и другие.", img: "w258_0"},
  {t: "Макаронс", p: "200 ₽/шт", d: "Фисташка, манго-маракуйя, лимонный курд, Рафаэлло. От 6 шт.", img: "w239_1"},
  {t: "Пирожное картошка", p: "от 220 ₽/шт", d: "Киндер Кантри, Баунти, клубника-ваниль. От 6 шт.", img: "w346_0"},
  {t: "Орешки со сгущёнкой", p: "от 50 ₽/шт", d: "Рафаэлло, трюфель, двойная малина, кофе-кардамон, Дубай. Наборы от 6 шт.", img: "w307_0"},
  {t: "Печенье мадлен", p: "от 640 ₽", d: "Набор из 4 шт. Медовик, баноффи, вишня-шоколад, роза-малина, фисташка.", img: "w353_3"},
  {t: "Шоколадные наборы", p: "от 500 ₽", d: "Фигурки, плитки и надписи из шоколада к любому празднику, наборы от 4 до 12 шт.", img: "w345_0"}
];

const FILL = [
  {p: "1 800", n: ["Классический медовик", "Ягодный медовик", "Классический наполеон", "Клубничный тирамису", "Маково-ягодное безе", "Манго-маракуйя", "Молочный шоколад с бананом", "Малина-мята", "Вишня с шоколадным муссом", "Клубника с лаймовым муссом", "Морковный с грецким орехом и карамелью", "Красный бархат", "Чёрная смородина", "Миндаль-вишня", "Малиновый пломбир", "Молочная девочка с йогуртовой начинкой", "Молочная девочка с цитрусовой начинкой"]},
  {p: "1 900", n: ["Птичье молоко", "Цитрус", "Молочная девочка с клубникой и малиной", "Тирамису", "Апельсиновый трюфель", "Вишня пломбир-шоколад", "Шоколадный медовик", "Медовик с малиной", "Фрамбини", "Шоколадная молочная девочка", "Молочная девочка тропиканка", "Молочная девочка фисташка-малина", "Клубничный пломбир"]},
  {p: "2 000–2 100", n: ["Рафаэлло", "Прага", "Три шоколада", "Чёрный лес", "Фисташка-малина", "Карамельный медовик", "Сникерс", "Тоффи", "Малиновый рафаэлло", "Клубника-банан", "Бабл-гам"]}
];

const WORKS = {
  "Торты": "w485_1 w466_0 w463_0 w459_0 w383_0 w384_0 w389_0 w434_0 w354_0 w375_0 w416_0 w460_0 w117_0 w11_0 w291_0 w349_0 w294_0 w457_0 w467_1 w388_0 w17_0 w486_0",
  "Бенто": "w493_0 w487_0 w461_2 w253_0 w253_1 w249_0 w340_0 w462_0 w392_0",
  "Пирожные и наборы": "w489_0 w490_0 w465_0 w465_2 w428_0 w432_0 w425_1 w421_8 w345_4 w139_0 w135_1 w96_1 w214_0 w351_2 w310_0 w229_0 w125_1 w110_0 w217_0 w233_1 w92_0",
  "Праздники": "w492_2 w492_5 w492_9 w380_1 w379_0 w378_0 w297_0 w297_4 w311_1 w464_1 w293_0 w290_0"
};

const REVS = [
  {n: "Siouxsie", s: "ВКонтакте, апрель 2025", t: "Заказывала торт на первый день рождения дочки. Екатерина очень внимательно подошла к процессу, вместе обсудили самые безопасные ингредиенты, чтобы мой ребёнок попробовал свой первый тортик. Вкус потрясающий, тортик очень нежный! Рекомендую!"},
  {n: "Алексей", s: "ВКонтакте, январь 2025", t: "Очень вкусный меренговый торт с вишней. У меня непереносимость лактозы, и Екатерина смогла подобрать ингредиенты, чтобы я не остался без торта на свой день рождения. Всем гостям понравились вкус и дизайн."},
  {n: "Ольга", s: "ВКонтакте, декабрь 2024", t: "Заказала торт на день рождения сыну. Доставили строго по времени, в надёжной коробке, начинка необыкновенно нежная, сверху белый шоколад, красивый декор. Ребёнок и гости были в восторге."},
  {n: "Людмила", s: "ВКонтакте, апрель 2025", t: "Великолепные куличи. Совершенно не сухие, каждый кусочек наслаждение. В дизайне настоящий вкусный шоколад, шикарная глазурь! Цена и качество идеальные."},
  {n: "Александра", s: "ВКонтакте, январь 2025", t: "Заказывала меренговый рулет на день рождения. Красивый, нежный и очень вкусный. Съели быстро. Жалею, что не заказала больше по размеру!"},
  {n: "Заказчица корпусных бананов", s: "переписка, июнь 2026", t: "Бананы просто вау! Сладкоежек у нас нет, но вся коробка улетела за 4 минуты, теперь просят добавки."},
  {n: "Татьяна", s: "переписка в MAX", t: "Огромное спасибо! Очень-очень вкусно. Сразу встаю в очередь на 8 сентября на Прагу."},
  {n: "Крестная", s: "переписка в MAX", t: "Тортик очень вкусный! Не приторный! Фундук чувствуется! Спасибо!"},
  {n: "Заказчица пирожных", s: "переписка в MAX", t: "Пирожные просто огонь! Домашние в полном восторге! Корпус хрустящий, начинка нежная и сладость в самый раз, не приторно. Очень ждём новые вкусы."},
  {n: "Зять именинницы", s: "пост в группе, декабрь 2025", t: "Спасибо за такую красоту! Мама была в восторге и аж заплакала от радости. И отдельное спасибо за то, что одна пирожинка была отдельно на пробу."}
];

/* ---------- order prefill ---------- */
function setWhat(t, when) {
  $("#fWhat").value = t;
  if (when) $("#fWhen").value = when;
  $("#zakaz").scrollIntoView({behavior: "smooth"});
}
document.addEventListener("click", e => { const a = e.target.closest("[data-what]"); if (a) { e.preventDefault(); setWhat(a.dataset.what); } });

/* ---------- New Year list ---------- */
$("#nyList").innerHTML = NY.map(([t, d, p]) => `<li><div><b>${t}</b><span>${d}</span></div><em>${p}</em></li>`).join("") +
  `<li class="ny__cta"><a class="btn btn--gold" href="#zakaz" data-what="Новогодний набор: ">Собрать новогодний набор</a></li>`;

/* ---------- Sweet year (signature) ---------- */
const calbox = $("#calbox"), month = $("#month");
const NOW = new Date().getMonth();
calbox.innerHTML = MONTHS.map((x, i) => `<button class="cal${i === NOW ? " cal--now" : ""}" role="tab" type="button" data-i="${i}" aria-selected="false"><svg viewBox="0 0 40 40" aria-hidden="true">${ICONS[x.ic]}</svg><b>${x.m}</b>${i === NOW ? "<i>сейчас</i>" : ""}</button>`).join("");
function openMonth(i, focus) {
  const x = MONTHS[i];
  $$(".cal", calbox).forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
  month.classList.remove("show"); void month.offsetWidth;
  month.innerHTML = `<div class="month__pics">${x.img.map(s => `<img src="img/${s}.webp" alt="${esc(x.t)}" loading="lazy">`).join("")}</div>
    <div class="month__text"><p class="month__m">${x.m}</p><h3>${x.t}</h3><p>${x.d}</p>
    <ul>${x.items.map(([a, b]) => `<li><span>${a}</span>${b ? `<b>${b}</b>` : ""}</li>`).join("")}</ul>
    <a class="btn btn--cherry" href="#zakaz" data-what="${esc(x.w[0].toUpperCase() + x.w.slice(1))}">Заказать ${x.w}</a></div>`;
  month.classList.add("show");
  if (focus) month.focus?.();
}
calbox.addEventListener("click", e => { const b = e.target.closest(".cal"); if (b) openMonth(+b.dataset.i); });
calbox.addEventListener("keydown", e => {
  const k = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!k) return;
  const cur = $$(".cal", calbox).findIndex(b => b === document.activeElement); if (cur < 0) return;
  const n = (cur + k + 12) % 12; $$(".cal", calbox)[n].focus(); openMonth(n);
});
openMonth(NOW);

/* ---------- cakes ---------- */
const cg = $("#cakeGrid");
cg.innerHTML = CAKES.map((c, i) => `<button class="card" type="button" data-c="${i}"><span class="card__img"><img src="img/${c.img[0]}.webp" alt="" loading="lazy"></span><span class="card__t">${esc(c.t)}</span><span class="card__p">${c.p}</span></button>`).join("") +
  `<a class="card card--cta" href="#zakaz" data-what="Торт по моей идее: "><b>Свой торт</b><span>Пришлите идею или фото, Екатерина подберёт начинку и рассчитает вес</span><em>от 1 800 ₽/кг</em></a>`;
const dlg = $("#dlg");
cg.addEventListener("click", e => {
  const b = e.target.closest("[data-c]"); if (!b) return;
  const c = CAKES[+b.dataset.c];
  $("#dTitle").textContent = c.t; $("#dPrice").textContent = c.p; $("#dDesc").textContent = c.d;
  $("#dImg").src = `img/${c.img[0]}.webp`; $("#dImg").alt = c.t;
  $("#dThumbs").innerHTML = c.img.length > 1 ? c.img.map((s, k) => `<button type="button" class="${k ? "" : "on"}" data-s="${s}"><img src="img/${s}.webp" alt=""></button>`).join("") : "";
  $("#dOrder").onclick = () => { dlg.close(); setWhat(`Торт ${c.t}`); };
  dlg.showModal();
});
$("#dThumbs").addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (!b) return; $("#dImg").src = `img/${b.dataset.s}.webp`; $$("#dThumbs button").forEach(x => x.classList.toggle("on", x === b)); });

/* ---------- fillings ---------- */
$("#fillGrid").innerHTML = FILL.map(f => `<div class="tier"><p class="tier__p"><b>${f.p} ₽</b><span>за кг</span></p><ul>${f.n.map(n => `<li><button type="button" data-fill="${esc(n)}">${n}</button></li>`).join("")}</ul></div>`).join("");
$("#fillGrid").addEventListener("click", e => { const b = e.target.closest("[data-fill]"); if (b) setWhat(`Торт от 2 кг, начинка ${b.dataset.fill}`); });

/* ---------- sweets ---------- */
$("#sweetGrid").innerHTML = SWEETS.map(s => `<article class="sw"><span class="card__img"><img src="img/${s.img}.webp" alt="${esc(s.t)}" loading="lazy"></span><h3>${s.t}</h3><p>${s.d}</p><div class="sw__foot"><b${/\d/.test(s.p) ? "" : ' class="ask"'}>${s.p}</b><a href="#zakaz" data-what="${esc(s.t)}">Заказать</a></div></article>`).join("");

/* ---------- gallery ---------- */
const tabs = ["Все", ...Object.keys(WORKS)];
const ALL = Object.values(WORKS).flatMap(v => v.split(" "));
const mix = []; { const cols = Object.values(WORKS).map(v => v.split(" ")); for (let i = 0; mix.length < ALL.length; i++) cols.forEach(c => c[i] && mix.push(c[i])); }
let tab = "Все", shown = 12;
$("#workTabs").innerHTML = tabs.map(t => `<button type="button" role="tab" class="chip${t === tab ? " on" : ""}" data-t="${t}">${t}</button>`).join("");
function drawGal() {
  const list = tab === "Все" ? mix : WORKS[tab].split(" ");
  $("#gal").innerHTML = list.slice(0, shown).map(s => `<button type="button" class="gal__i" data-p="${s}"><img src="img/${s}.webp" alt="Работа Екатерины" loading="lazy"></button>`).join("");
  $("#more").hidden = shown >= list.length;
}
$("#workTabs").addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (!b) return; tab = b.dataset.t; shown = 12; $$(".chip", $("#workTabs")).forEach(x => x.classList.toggle("on", x === b)); drawGal(); });
$("#more").addEventListener("click", () => { shown += 12; drawGal(); });
drawGal();
const ph = $("#ph");
$("#gal").addEventListener("click", e => { const b = e.target.closest("[data-p]"); if (!b) return; $("#phImg").src = `img/${b.dataset.p}.webp`; $("#phCap").textContent = ""; ph.showModal(); });

/* ---------- reviews ---------- */
$("#revs").innerHTML = REVS.map(r => `<figure class="rev"><blockquote>${esc(r.t)}</blockquote><figcaption><b>${esc(r.n)}</b><span>${r.s}</span></figcaption></figure>`).join("");

/* ---------- dialogs ---------- */
$$("dialog").forEach(d => {
  d.addEventListener("click", e => { if (e.target === d || e.target.closest(".dlg__x")) d.close(); });
});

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
  const details = ["Макет ekaterina-sweet", f.what.value.trim() && "что: " + clean(f.what.value), f.when.value && "дата: " + f.when.value.split("-").reverse().join("."), "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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
