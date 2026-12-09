const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rub = n => n.toLocaleString("ru-RU") + " ₽";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));

/* ---------- pearl strings ---------- */
$$("svg.pearls").forEach(sv => {
  const p = sv.querySelector("path"), L = p.getTotalLength();
  for (let d = 6; d < L; d += 17) { const pt = p.getPointAtLength(d), c = document.createElementNS("http://www.w3.org/2000/svg", "circle"); c.setAttribute("cx", pt.x); c.setAttribute("cy", pt.y); c.setAttribute("r", 6.5); sv.appendChild(c); }
});

/* ---------- data ---------- */
const CAKES = [
  {t: "Бенто-торт", p: "от 1 200 ₽", img: "p12651279_1", d: "Мини-торт 400–600 г в коробочке с ложкой: на одного или на двоих, к чаю или в подарок без повода. Самая сильная деталь здесь надпись, высокие фигурки в коробку не помещаются.", li: ["Бисквит ванильный или шоколадный", "Начинки: манго, маракуйя-кокос, клубника, малина, абрикос, вишня", "По желанию свечка и открытка", "Заказ минимум за 4 дня"]},
  {t: "Бисквитный торт с декором", p: "от 1 400 ₽/кг", img: "p12655337_0", d: "Торт с декором по вашей идее: от минимализма с надписью до ярусного торта с цветами. Начинка любая из списка, декор сверх базового считается отдельно.", li: ["Цена зависит от начинки", "Надписи, цифры, подтёки и посыпка входят в цену", "Заказ минимум за 4 дня"]},
  {t: "Детский торт", p: "от 1 400 ₽/кг", img: "w395_0", d: "Любимые герои, машинки, автобусы, принцессы и единороги. Помогу подобрать дизайн и вкус, который понравится ребёнку, а для малышей обязательно предупрежу про несъедобный декор.", li: ["Популярно: Молочная девочка с клубникой, Шоколадное мороженое", "Фигурки из мастики или топперы", "Радужные коржи по запросу"]},
  {t: "Медовик", p: "1 400 ₽/кг", img: "p13225021_0", d: "Медовые коржи и сливочно-сметанный крем. Не приторный, такой, как любят все от детей до бабушек.", li: ["Минимальный заказ от 1 кг", "Есть шоколадный медовик", "Можно добавить бананы или карамель"]},
  {t: "Муссовый «Три шоколада»", p: "1 600 ₽/кг", img: "p12651260_0", d: "Шоколадный бисквит и три воздушных слоя мусса из тёмного, молочного и белого шоколада, уложенные омбре. Нежно тает во рту.", li: ["Минимальный заказ от 1,5 кг", "Украшу ягодами, шоколадом или печеньем"]},
  {t: "Торт-бомба", p: "от 4 500 ₽", img: "p12651255_0", d: "Идеально круглый торт в шоколадной сфере с велюром и бенгальским огнём. Верхнюю половину разбивают молоточком, а внутри подарок, цветы, ягоды, деньги или признание.", li: ["Можно заполнить обе половины начинкой", "Или оставить верх пустым для сюрприза", "Попробуйте собрать свою бомбу ниже"]},
  {t: "Торт «Цветочная коробка»", p: "от 3 000 ₽", img: "p12859456_0", d: "Торт 2 в 1: живые цветы и нежный торт. Корпус из шоколада, сверху бархатистый велюр.", li: ["Цена зависит от начинки", "Цветы оплачиваются по чеку из цветочного магазина"]},
  {t: "Бенто «Цветущий горшок»", p: "цена в сообщениях", img: "w389_1", d: "Съедобный горшочек с живым цветком внутри. Его особенно любят на 8 Марта и День матери, и он отлично смотрится на фото.", li: ["Цветок подбираю под повод", "Надпись на боку"]},
  {t: "Торт для гендер-пати", p: "от 1 400 ₽/кг", img: "w371_0", d: "Снаружи нейтральный, внутри розовый или голубой крем. Передайте мне конверт от врача, и секрет узнаете вместе с гостями, когда разрежете торт.", li: ["Сердечки, бутылочки, облачка в декоре", "Можно сделать торт-бомбу с цветным конфетти"]},
  {t: "Торт-шар с сюрпризом", p: "цена по начинке", img: "w51_0", d: "Бисквит с кремом в форме шоколадного шара. В шар можно положить игрушку, чтобы при разбивании получился вау-эффект.", li: ["Любая начинка из списка", "Хорош для тематических праздников"]},
  {t: "Свадебный торт", p: "от 1 400 ₽/кг", img: "w55_2", d: "Торт и порционные трайфлы в одном стиле. Перед заказом можно взять дегустационный набор трайфлов, чтобы выбрать вкус.", li: ["Пример: торт 2 кг и 55 трайфлов", "Дегустация 200 ₽ за начинку", "Лучше бронировать заранее"]},
  {t: "Торт с прикольной надписью", p: "от 1 400 ₽/кг", img: "w435_0", d: "«В душе 18, остальное стаж», «Ну да, женаты», «Ты скоро станешь стареньким». Люблю заказчиков с юмором, надпись придумаем вместе.", li: ["Белый крем, подтёки, ягоды и печенье", "Внутри, например, Молочная девочка"]}
];

const FILLS = [
  {n: "Молочная девочка", k: 1500, m: 1, c: "Нежные сливочные коржи, крем на основе сливок и сгущённого молока, ягодная прослойка по желанию", L: ["#f2d9a8", "#fff8ec", "#e2465d", "#f2d9a8", "#fff8ec", "#f2d9a8"]},
  {n: "Медовик", k: 1400, m: 1, c: "Медовые коржи, сливочно-сметанный крем", L: ["#d9a15b", "#fff3dc", "#d9a15b", "#fff3dc", "#d9a15b", "#fff3dc", "#d9a15b"]},
  {n: "Шоколадный медовик", k: 1600, m: 1, c: "Тонкие медово-шоколадные коржи на домашнем мёде, шоколадно-сметанный крем. Можно добавить бананы, карамель или банан в карамели", L: ["#6b3d26", "#c79a7a", "#6b3d26", "#c79a7a", "#6b3d26", "#c79a7a", "#6b3d26"]},
  {n: "Красный бархат", k: 1550, m: 1.5, c: "Красные коржи с бархатистой влажной текстурой, сливочный крем-чиз, клубничная, малиновая или вишнёвая прослойка", L: ["#b3192f", "#fff8ef", "#b3192f", "#e65a78", "#fff8ef", "#b3192f"]},
  {n: "Банан-карамель", k: 1550, m: 1, c: "Карамельный бисквит на тростниковом сахаре, ванильный сливочный крем-чиз, свежий банан в мягкой карамели", L: ["#d8a868", "#fff6e3", "#e9b44c", "#d8a868", "#fff6e3", "#d8a868"]},
  {n: "Три шоколада", k: 1600, m: 1.5, c: "Шоколадный бисквит и три слоя мусса: тёмный, молочный и белый шоколад", L: ["#f3e6d4", "#a8755a", "#5a321f", "#2e1810"]},
  {n: "Чёрный лес", k: 1700, m: 1.5, c: "Шоколадный бисквит, нежный крем-чиз, вишнёвая прослойка с кусочками ягод", L: ["#3b2117", "#fff8ef", "#8e1730", "#3b2117", "#fff8ef", "#3b2117"]},
  {n: "Сникерс", k: 1750, m: 2, c: "Шоколадный бисквит, крем-чиз, карамельно-арахисовая прослойка", L: ["#3b2117", "#fff8ef", "#c88a3c", "#3b2117", "#fff8ef", "#3b2117"]},
  {n: "Шоколадное мороженое", k: 1800, m: 1, c: "Шоколадный бисквит, крем-чиз с кусочками молочного бельгийского шоколада, муссовая начинка из двух видов шоколада", L: ["#3b2117", "#fffaf2", "#3b2117", "#fffaf2", "#7a4a33", "#3b2117"]},
  {n: "Малиновый пломбир", k: 1850, m: 2, c: "Ванильный бисквит, нежный крем-чиз, малиновое конфи, пломбирный мусс", L: ["#efd29b", "#fff9ef", "#c8234a", "#fdf3df", "#efd29b", "#c8234a", "#efd29b"]},
  {n: "Вишня-шоколад", k: 1900, m: 2, c: "Шоколадный бисквит, крем-чиз, вишнёвый мусс, шоколадный чизкейк, прослойка с кусочками вишни", L: ["#2f1a12", "#d36a86", "#2f1a12", "#7a4a33", "#2f1a12", "#d36a86", "#2f1a12"]},
  {n: "Тропический рай", k: 1900, m: 2, c: "Кокосовый бисквит, крем-чиз, хрустящий слой с молочным шоколадом, конфи манго-маракуйя", L: ["#f6e7c4", "#fffaf0", "#f59e1b", "#f6e7c4", "#c08b5c", "#f6e7c4"]},
  {n: "Фисташковое мороженое", k: 2100, m: 2, c: "Фисташковый бисквит, крем-чиз, хрустящий слой с молочным шоколадом, ягодное конфи", L: ["#b8cf7a", "#fffaf0", "#c8234a", "#b8cf7a", "#e9f0d2", "#b8cf7a"]}
];

const DESS = [
  {t: "Пирожные шу", p: "250 ₽/шт", img: "p12876171_0", d: "Заварное тесто с хрустящей корочкой-кракелином и кремом внутри.", li: ["Малина, ваниль, клубника, шоколад, солёная карамель", "От 5–6 шт одной начинки"]},
  {t: "Трайфлы", p: "от 250 ₽/шт", img: "w299_0", d: "Порционный торт в стаканчике: бисквит, крем и ягоды. Удобно на выпускной, юбилей и свадьбу, никто не режет торт.", li: ["Сникерс, Три шоколада, Тропический рай, Чёрный лес, Красный бархат, Молочная девочка, Шоколадное мороженое", "От 2 шт"]},
  {t: "Нарезные муссовые пирожные", p: "от 200 ₽/шт", img: "p12876130_0", d: "Муссовые пирожные с ягодами для фуршета и кофе-брейка.", li: ["Фисташка-малина, два шоколада, вишня-шоколад, нежная клубника, орео, мак-брусника", "От 5 шт одной начинки"]},
  {t: "Меренговый рулет", p: "1 200 ₽", img: "p12876149_0", d: "Воздушная меренга, сливочный крем и кисло-сладкая ягодная начинка.", li: ["Клубника, малина, вишня, манго, маракуйя-манго", "От 1 шт"]},
  {t: "Мадлены", p: "100 ₽/шт", img: "p12688665_0", d: "Золотистые ракушки с лимонным ароматом в белом шоколаде.", li: ["Набор 12 шт за 1 000 ₽", "От 6 шт"]},
  {t: "Кейк-попсы", p: "100 ₽/шт", img: "w291_1", d: "Бисквит на палочке в глазури, можно в стиле праздника: миньоны, цыплята, сердечки.", li: ["Ванильный или шоколадный бисквит", "От 4 шт"]},
  {t: "Пирожное «Эскимо»", p: "230 ₽/шт", img: "p12782987_1", d: "Бисквитное пирожное на палочке 120–160 г, ярко и весело на детском столе.", li: ["От 4 шт по 190 ₽", "Иногда можно день в день"]},
  {t: "Муссовые зайки", p: "от 180 ₽/шт", img: "p12780216_1", d: "Мусс на белом шоколаде и маскарпоне с ягодно-фруктовой начинкой.", li: ["Мини 20–30 г: 180 ₽, набор 6 шт 800 ₽", "Макси 50–60 г: 240 ₽, набор 6 шт 1 000 ₽", "Манго-маракуйя, клубника, вишня, абрикос"]},
  {t: "Дубайский шоколад", p: "700 ₽", img: "p12859144_1", d: "Тесто катаифи, 100% фисташковая паста, бельгийский молочный шоколад и тахини. Плитка 200 г в подарочной упаковке.", li: ["Охладите 15–20 минут перед подачей", "Можно набор с конфетами"]},
  {t: "Конфеты ручной работы", p: "от 500 ₽", img: "p12651268_1", d: "Конфеты из какао-масла, орехов, сублимированных ягод и фруктов, без кондитерской глазури. Сразу в подарочной коробке.", li: ["Тематические наборы к 8 Марта, Дню матери, Новому году", "Заказ за 2–3 дня"]},
  {t: "Дегустационный набор", p: "200 ₽ за начинку", img: "w41_0", d: "Набор трайфлов разных вкусов для невест, чтобы спокойно выбрать начинку свадебного торта.", li: ["Соберу любые начинки из списка"]},
  {t: "Подарочный бенто с ложкой", p: "от 1 200 ₽", img: "w262_2", d: "Бенто, упакованный как подарок: лента, конфетти, ложечка. Удобно передать курьером или взять в гости.", li: ["Надпись на ваш выбор"]}
];

const GAL = [
  ["w435_0", "v", "Торт с голубикой и надписью"], ["w395_0", "k", "Торт с электробусом"], ["w353_0", "b", "Полтортика на полгодика"], ["w429_0", "d", "Шу ко Дню матери"],
  ["w432_2", "v", "Юбилейный торт с жемчугом"], ["w298_0", "k", "Торт «Три кота»"], ["w389_0", "v", "Цветочная коробка"], ["w299_0", "d", "Трайфлы на выпускной"],
  ["w375_0", "v", "Торт с рюшами «23»"], ["w323_0", "k", "Торт с Машей и Медведем"], ["w352_0", "b", "Бенто «Всё только начинается»"], ["w291_1", "d", "Кейк-попсы миньоны"],
  ["w356_0", "v", "Розовый Happy Birthday"], ["w96_0", "k", "Пиратский торт"], ["w285_1", "b", "Бенто с сюрпризом"], ["w14_1", "d", "Эскимо к Пасхе"],
  ["w359_0", "v", "Торт с розовыми цветами"], ["w319_0", "k", "Торт с автобусом"], ["w276_1", "b", "Бенто с бантами"], ["w4_0", "d", "Мадлены"],
  ["w293_0", "v", "Юбилей 70"], ["w274_0", "k", "Торт на годик"], ["w262_2", "b", "Бенто в подарок"], ["w47_1", "d", "Трайфл Сникерс"],
  ["w320_0", "v", "Торт с бабочками"], ["w82_0", "k", "Торт с тачками"], ["w255_0", "b", "Я просто люблю тебя"], ["w24_1", "d", "Дубайский шоколад"],
  ["w325_0", "v", "Торт любимому мужу"], ["w269_0", "k", "Торт к каникулам"], ["w62_0", "b", "Ну да, женаты"], ["w6_1", "d", "Пасхальные зайки"],
  ["w312_0", "v", "Торт-благодарность"], ["w67_0", "k", "Торт для принцессы"], ["w389_1", "b", "Цветущий горшок"], ["w41_0", "d", "Дегустационные трайфлы"],
  ["w286_0", "v", "Самому лучшему на свете"], ["w252_0", "k", "Нежный торт для малышки"], ["w54_0", "d", "Трайфлы с ягодами"], ["w66_1", "v", "Свадебный набор"],
  ["w98_0", "v", "Торт с сердечками"], ["w35_0", "k", "Торт с паспортом на 14 лет"], ["w18_0", "d", "Торт с гусями в тубусе"], ["w371_0", "v", "Гендер-пати"],
  ["w97_0", "v", "Торт на 18-летие"], ["w93_0", "v", "Новогодний 2026"], ["w90_0", "v", "Лёгкий торт без повода"], ["w83_0", "v", "Медовик минимализм"],
  ["w76_0", "v", "Три шоколада"], ["w74_0", "v", "Торт с горами"], ["w73_0", "v", "Торт на встречу из аэропорта"], ["w69_0", "v", "Ты мой самый лучший выбор"],
  ["w68_0", "v", "Любимому мужу и папе"], ["w61_0", "v", "Торт с бантиками"], ["w60_0", "v", "Торт на венчание"], ["w56_0", "v", "Торт на месяц"],
  ["w55_2", "v", "Свадебный торт с ягодами"], ["w50_0", "v", "Медовик с пчёлками"], ["w39_0", "v", "Розовый торт с меренгами"], ["w99_0", "v", "Любимому папе"],
  ["w51_0", "v", "Торт-шар"], ["w301_0", "v", "Где есть семья"], ["w271_0", "v", "Happy Birthday"], ["w375_1", "v", "Торт с рюшами"]
];
const TABS = [["all", "Все"], ["v", "Для взрослых"], ["k", "Детские"], ["b", "Бенто"], ["d", "Десерты"]];

const REVS = [
  {n: "Юлия Т.", t: "Заказывала торт на выписку из роддома. Понравилось, что Ольга учла все мелочи и подсказала, как будет лучше. Всё сделано в срок, результат обалденный! Не приторно сладкий, нежный, не сухой, всё гармонично."},
  {n: "Дмитрий Б.", t: "Заказывал на детское чаепитие трайфлы, мадлены и меренговый рулет. Все дети были в восторге. Всё выглядело потрясающе, ингредиенты свежайшие. Будем брать ещё, рекомендую."},
  {n: "Ольга Д.", t: "Вот такое чудо я получила в подарок на День рождения: торт и на нём букетик живых цветов! Вкус ошеломляющий: вишня, шоколадный бисквит, нежный мусс, и всё покрыто белым шоколадом.", img: "r53456852_39_0"},
  {n: "Ирина П.", t: "Спасибо большое за тортик. Очень нежный, отличный вкус. Дети оценили цветные коржи!", img: "r53456852_47_1"},
  {n: "Ирина Н.", t: "Тортики просто очень вкусные, гостям понравились, один торт я даже попробовать не успела. Теперь мы твои клиенты, будем заказывать только у тебя."},
  {n: "Александр П.", t: "Хочу поблагодарить за торт, всем гостям очень понравился. Торт был очень вкусный!"},
  {n: "Людмила З.", t: "Ольга, благодарим за тортик, деткам очень понравился. На любые праздники будем заказывать теперь только тебе."},
  {n: "Надежда Л.", t: "Оля, спасибо большое, детям очень понравилось, очень вкусно.", img: "r53456852_66_0"}
];

const BOMB = [
  {k: "berries", t: "Ягоды"}, {k: "flowers", t: "Цветы"}, {k: "candy", t: "Конфеты"}, {k: "money", t: "Деньги"},
  {k: "note", t: "Записка"}, {k: "bear", t: "Мишка"}, {k: "girl", t: "Девочка"}, {k: "boy", t: "Мальчик"}
];

/* ---------- cards + dialog ---------- */
const dlg = $("#dlg");
let dlgWhat = "";
function card(o, i, set) {
  return `<button class="card" type="button" data-set="${set}" data-i="${i}">
    <span class="card__img"><img src="img/${o.img}.webp" alt="${esc(o.t)}" loading="lazy"></span>
    <span class="card__t">${esc(o.t)}</span><span class="card__p">${esc(o.p)}</span></button>`;
}
$("#cakes").innerHTML = CAKES.map((o, i) => card(o, i, "c")).join("");
$("#desserts").innerHTML = DESS.map((o, i) => card(o, i, "d")).join("");
function openItem(o) {
  $("#dImg").src = "img/" + o.img + ".webp"; $("#dImg").alt = o.t;
  $("#dTitle").textContent = o.t; $("#dPrice").textContent = o.p;
  $("#dDesc").innerHTML = (o.d ? `<p>${esc(o.d)}</p>` : "") + (o.li ? `<ul class="ticks">${o.li.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
  dlgWhat = o.what || o.t;
  dlg.showModal();
}
document.addEventListener("click", e => {
  const c = e.target.closest(".card"); if (!c) return;
  openItem((c.dataset.set === "c" ? CAKES : DESS)[+c.dataset.i]);
});
$(".dlg__x").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("#dOrder").addEventListener("click", () => { dlg.close(); setWhat(dlgWhat); });

/* ---------- fillings calculator ---------- */
let fi = 0;
$("#fills").innerHTML = FILLS.map((f, i) => `<button class="fchip${i ? "" : " on"}" type="button" role="radio" aria-checked="${!i}" data-i="${i}">
  <span class="fchip__l">${f.L.map(c => `<i style="background:${c}"></i>`).join("")}</span>
  <span class="fchip__n">${f.n}</span><span class="fchip__p">${rub(f.k)}/кг · от ${String(f.m).replace(".", ",")} кг</span></button>`).join("");
const kgTxt = k => String(k).replace(".", ",") + " кг";
function calc() {
  const f = FILLS[fi], g = +$("#guests").value;
  const kg = Math.max(f.m, Math.ceil(g * 0.17 / 0.5) * 0.5);
  $("#gOut").textContent = g;
  $("#cName").textContent = f.n; $("#cComp").textContent = f.c;
  $("#cKg").textContent = kgTxt(kg); $("#cSum").textContent = rub(Math.round(kg * f.k));
  $("#cNote").textContent = kg === f.m && g * 0.17 < f.m ? `Минимальный вес для этой начинки ${kgTxt(f.m)}, хватит примерно на ${Math.round(f.m / 0.17)} гостей.` : `Примерно 170 г на гостя. Декор сверх базового и ягоды считаются отдельно.`;
  $("#slice").innerHTML = f.L.map(c => `<i style="background:${c}"></i>`).join("");
  return {f, g, kg};
}
$("#fills").addEventListener("click", e => {
  const b = e.target.closest(".fchip"); if (!b) return;
  fi = +b.dataset.i;
  $$(".fchip").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
  calc();
});
$("#guests").addEventListener("input", calc);
calc();
$("#cOrder").addEventListener("click", () => { const r = calc(); setWhat(`торт ${kgTxt(r.kg)}, начинка ${r.f.n}, гостей ${r.g}`); });

/* ---------- gallery ---------- */
let tab = "all", shown = 12;
$("#galTabs").innerHTML = TABS.map(([k, t], i) => `<button type="button" role="tab" aria-selected="${!i}" data-k="${k}">${t}</button>`).join("");
function gal() {
  const L = GAL.filter(g => tab === "all" || g[1] === tab);
  $("#gal").innerHTML = L.slice(0, shown).map(g => `<button class="gal__i" type="button" data-img="${g[0]}" data-t="${esc(g[2])}"><img src="img/${g[0]}.webp" alt="${esc(g[2])}" loading="lazy"></button>`).join("");
  $("#galMore").hidden = shown >= L.length;
}
$("#galTabs").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  tab = b.dataset.k; shown = 12;
  $$("#galTabs button").forEach(x => x.setAttribute("aria-selected", x === b));
  gal();
});
$("#galMore").addEventListener("click", () => { shown += 12; gal(); });
$("#gal").addEventListener("click", e => {
  const b = e.target.closest(".gal__i"); if (!b) return;
  openItem({t: b.dataset.t, p: "Цену посчитаю по весу и начинке", img: b.dataset.img, d: "Сделаю похожий торт под ваш праздник: поменяем надпись, цвета или героев.", what: "как на фото: " + b.dataset.t});
});
gal();

/* ---------- reviews ---------- */
$("#revs").innerHTML = REVS.map(r => `<figure class="rev${r.img ? " rev--pic" : ""}">${r.img ? `<img src="img/${r.img}.webp" alt="Фото от ${esc(r.n)}" loading="lazy">` : ""}<blockquote>${esc(r.t)}</blockquote><figcaption>${esc(r.n)}</figcaption></figure>`).join("");

/* ---------- bomb ---------- */
const NS = "http://www.w3.org/2000/svg";
const sel = new Set(["berries"]);
$("#bombOpts").innerHTML = BOMB.map(b => `<button type="button" class="opt${sel.has(b.k) ? " on" : ""}" aria-pressed="${sel.has(b.k)}" data-k="${b.k}">${b.t}</button>`).join("");
const ART = {
  berries: `<circle cx="168" cy="214" r="13" fill="#d61f45"/><circle cx="190" cy="206" r="11" fill="#2f3f8f"/><circle cx="182" cy="222" r="9" fill="#3b56b0"/><path d="M162 203l6 6 6-6" stroke="#3f7d2c" stroke-width="3" fill="none"/><circle cx="156" cy="222" r="9" fill="#e23a5c"/>`,
  flowers: `<g><path d="M232 232v-34" stroke="#3f7d2c" stroke-width="4"/><circle cx="232" cy="192" r="14" fill="#f48fb1"/><circle cx="232" cy="192" r="6" fill="#ffd54f"/><path d="M250 232v-26" stroke="#3f7d2c" stroke-width="4"/><circle cx="252" cy="202" r="11" fill="#fff"/><circle cx="252" cy="202" r="4" fill="#f6c744"/><ellipse cx="240" cy="214" rx="9" ry="4" fill="#5c9b3a" transform="rotate(-30 240 214)"/></g>`,
  candy: `<g><rect x="196" y="210" width="26" height="16" rx="8" fill="#e5336b"/><path d="M196 218l-9-7v14zM222 218l9-7v14z" fill="#e5336b"/><rect x="206" y="198" width="22" height="13" rx="6.5" fill="#f6c744"/><path d="M206 204l-7-5v11zM228 204l7-5v11z" fill="#f6c744"/></g>`,
  money: `<g><rect x="136" y="190" width="34" height="44" rx="3" fill="#7cb36a" transform="rotate(-12 153 212)"/><rect x="142" y="192" width="34" height="44" rx="3" fill="#94c784" transform="rotate(6 159 214)"/><circle cx="159" cy="214" r="8" fill="none" stroke="#3f7d2c" stroke-width="2.5"/></g>`,
  note: `<g><rect x="262" y="194" width="40" height="34" rx="3" fill="#fffaf0" stroke="#c9b8a6" stroke-width="2" transform="rotate(10 282 211)"/><path d="M282 218c-8-6-10-10-6-13 3-2 6 0 6 3 0-3 3-5 6-3 4 3 2 7-6 13z" fill="#e5336b" transform="rotate(10 282 211)"/></g>`,
  bear: `<g><circle cx="210" cy="196" r="17" fill="#c89a6b"/><circle cx="196" cy="181" r="7" fill="#c89a6b"/><circle cx="224" cy="181" r="7" fill="#c89a6b"/><ellipse cx="210" cy="201" rx="7" ry="5" fill="#ecd3b4"/><circle cx="204" cy="192" r="2" fill="#3b2117"/><circle cx="216" cy="192" r="2" fill="#3b2117"/><ellipse cx="210" cy="226" rx="20" ry="13" fill="#c89a6b"/></g>`
};
function drawInside() {
  const g = $("#inside");
  const gender = sel.has("girl") ? "#f48fb1" : sel.has("boy") ? "#7fb3e8" : null;
  $("#rimFill").setAttribute("fill", gender || "#f6e3cf");
  g.innerHTML = `<g transform="translate(210 236) scale(1.7) translate(-210 -230)">${Object.keys(ART).filter(k => sel.has(k)).map(k => ART[k]).join("")}</g>`;
  const cr = $("#crumbs"); cr.innerHTML = "";
  if (gender) for (let i = 0; i < 26; i++) {
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", 110 + Math.random() * 200); c.setAttribute("cy", 60 + Math.random() * 150);
    c.setAttribute("r", 3 + Math.random() * 3); c.setAttribute("fill", i % 3 ? gender : "#fff");
    cr.appendChild(c);
  }
}
$("#bombOpts").addEventListener("click", e => {
  const b = e.target.closest(".opt"); if (!b) return;
  const k = b.dataset.k;
  if (sel.has(k)) sel.delete(k); else {
    sel.add(k);
    if (k === "girl") sel.delete("boy"); if (k === "boy") sel.delete("girl");
  }
  $$("#bombOpts .opt").forEach(x => { const on = sel.has(x.dataset.k); x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
  drawInside();
});
$("#bombText").addEventListener("input", e => { $("#topper").textContent = e.target.value || " "; });
const svg = $("#bombSvg");
$("#bombHit").addEventListener("click", () => {
  if (svg.classList.contains("open")) { svg.classList.remove("open", "hit"); $("#bombHit").textContent = "Разбить молоточком"; $("#bombHint").textContent = "можно выбрать другой сюрприз"; return; }
  svg.classList.add("hit");
  setTimeout(() => { svg.classList.add("open"); $("#bombHint").textContent = sel.size ? "сюрприз!" : "пусто, выберите, что положить"; $("#bombHit").textContent = "Собрать заново"; }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420);
});
$("#bombOrder").addEventListener("click", () => {
  const inside = BOMB.filter(b => sel.has(b.k)).map(b => b.t.toLowerCase()).join(", ");
  const t = $("#bombText").value.trim();
  setWhat(`торт-бомба${inside ? ", внутри: " + inside : ""}${t ? ", надпись: " + t : ""}`);
});
drawInside();

/* ---------- order prefill ---------- */
function setWhat(t) { $("#fWhat").value = t; $("#zakaz").scrollIntoView({behavior: "smooth"}); setTimeout(() => $("#fName").focus({preventScroll: true}), 700); }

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
  const details = ["Макет nezhno-berezniki", f.what.value.trim() && "что: " + clean(f.what.value), f.when.value && "дата: " + f.when.value.split("-").reverse().join("."), "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});

/* ---------- menu + floating button ---------- */
const burger = $(".burger");
burger.addEventListener("click", () => { const o = document.body.classList.toggle("menu"); burger.setAttribute("aria-expanded", o); });
$$(".nav a").forEach(a => a.addEventListener("click", () => { document.body.classList.remove("menu"); burger.setAttribute("aria-expanded", false); }));
const fab = $(".fab");
const fabTick = () => { const o = $("#zakaz").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 700 && o.top > innerHeight * .7); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();
