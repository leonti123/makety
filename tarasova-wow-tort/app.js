const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rub = n => Math.round(n).toLocaleString("ru-RU") + " ₽";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));

/* ribbons: double the text so the loop is seamless on wide screens */
$$(".ribbon span").forEach(s => { s.textContent = s.textContent.repeat(2); });

/* ---------- catalog data ---------- */
const CAKES = [
  {t: "Свадебный торт", p: "от 21 500 ₽", tag: "Сезон 2026", img: "wed-2tier", d: "Ярусные свадебные торты от классики с живыми цветами до ретро с кремовыми рюшами и вишнями. Цена указана за торт на фото: 7 кг, вафельный декор, цветы и инициалы из золотого акрила.", li: ["Минимальный вес торта 2 кг", "Двухъярусные от 7 кг, трёхъярусные от 10 кг", "Декор рассчитывается по вашим пожеланиям", "При заказе от 8 кг дегустационный набор бесплатно"]},
  {t: "Шоу-торт, антигравитация", p: "от 8 000 ₽", tag: "Вау-эффект", img: "p11961274_2", d: "Торты, которые парят в воздухе: снитч на подставке, сердце в цветочной арке, жираф в полный рост. Такие торты вызывают вау-эффект и запоминаются надолго.", li: ["Цена за торт весом 2 кг", "Декор адаптирую под любой дизайн и стиль праздника", "Лучше заказывать заранее"]},
  {t: "Торт на праздник", p: "2 800 ₽ / кг", img: "p3257382_0", d: "Классические бисквитные торты на день рождения, юбилей, годовщину, гендер-пати и корпоратив. Простой кремовый декор с надписью или небольшим рисунком уже в цене.", li: ["Минимальный заказ от 1 кг", "Любая из 12 начинок", "В комплекте свеча и мини-открытка", "Акриловые топперы и сложная роспись отдельно"]},
  {t: "Детский торт", p: "2 800 ₽ / кг", img: "g304_0", d: "Мишки, зайки, Майнкрафт, Холодное сердце, роботы и супергерои. Как мама троих детей знаю, каким должен быть торт для ребёнка: яркий, понятный и вкусный до последнего кусочка.", li: ["Фигурки и картинки рассчитываю отдельно", "Подскажу начинку, которую любят дети", "В комплекте свеча и мини-открытка"]},
  {t: "Бенто-торт", p: "1 800 ₽", img: "g348_0", d: "Маленький торт на 1–2 человека с надписью или рисунком: фото на торте, смешные человечки, признания и поздравления.", li: ["Диаметр 11 см, высота 7 см, вес 450 г", "В комплекте свеча, мини-открытка, ложка, спички и чиркало", "6 начинок на выбор"]}
];
const SETS = [
  {t: "Дофаминовая картошка", p: "от 1 400 ₽", tag: "Новинка", img: "g374_0", d: "Яркие пирожные-картошка с начинкой внутри, в коробке как конфеты. Самый частый подарок ко Дню матери.", li: ["4 шт 1 400 ₽, 6 шт 2 000 ₽, 8 шт 2 600 ₽", "Фисташка-вишня, малиновый бархат с чизкейком, тирамису, киндер кантри"]},
  {t: "Корпусные пирожные", p: "450 ₽ / шт", img: "p13985126_0", d: "Снаружи тонкая хрустящая оболочка из шоколада, внутри нежный мусс, крем и ганаш с фруктовым, кофейным или карамельным центром.", li: ["Вкусы: лимон, манго, фисташка, попкорн, малина, кофе-тирамису, банан, черника", "Набор с дофаминовой картошкой 3 150 ₽"]},
  {t: "Чайная пара", p: "от 3 000 ₽", img: "g374_2", d: "Чашка с цветами из птичьего молока, а внутри нежнейший торт клубника-ваниль. Подарок, который сначала разглядывают, а потом съедают.", li: ["Из птичьего молока 3 000 ₽", "Из белого бельгийского шоколада, почти 500 г шоколада, 4 000 ₽"]},
  {t: "Картошка с грибами", p: "1 400 ₽", img: "p12620762_0", d: "Набор пирожных-картошка и грибочков из яблочного зефира, которые выглядят как настоящие. Отличное дополнение к чаю или подарок.", li: ["Пирожные в бельгийском шоколаде", "Грибы из нежного яблочного зефира"]},
  {t: "Пирожное Картошка", p: "200 ₽ / шт", img: "p8200599_0", d: "Сочный шоколадный бисквит и бельгийский шоколад. Настолько нежное, что тает во рту.", li: ["Вес одного пирожного 80–90 г", "Заказ от 4 шт"]},
  {t: "Чизкейк на палочке", p: "300 ₽ / шт", img: "p11524522_0", d: "Порционные чизкейки в шоколаде, удобно на кенди-бар и детский праздник.", li: ["Ферреро, Рафаэлло, лимон-смородина, фисташка-малина", "Заказ от 4 шт"]},
  {t: "Пирожное моти", p: "250 ₽ / шт", img: "p13984912_2", d: "Японский десерт из мягкого тягучего рисового теста с начинкой. Есть смелые вкусы для тех, кто любит необычное.", li: ["Клубника-пармезан, малиновый тирамису, инжир с козьим сыром, брусника-камамбер"]},
  {t: "Клубника в шоколаде", p: "от 1 900 ₽", img: "g122_1", d: "Сочная ягода и тонкий слой бельгийского шоколада. В коробочке или букетом, к 8 Марта и 14 февраля разбирают первой.", li: ["9 шт 1 900 ₽, 12 шт 2 300 ₽, 16 шт 3 800 ₽", "Букеты из клубники от 2 200 ₽ за 11 ягод"]}
];

const FILLS = {
  cake: [
    ["Клубничное облако", "f06", "Ванильный бисквит, клубничное конфи, крем на маскарпоне и клубничном пюре"],
    ["Бесконечная черника", "f07", "Бисквит с черникой, крем на маскарпоне и йогурте, черничное конфи"],
    ["Медовик", "f08", "Медовые коржи, сметанный крем"],
    ["Вишня-шоколад", "f09", "Шоколадный бисквит, шоколадный крем, вишнёвое конфи"],
    ["Шоколад-банан-карамель", "f10", "Шоколадный бисквит, мягкая карамель, банан, крем-чиз на сливках"],
    ["Красный бархат", "f11", "Бисквит красный бархат, крем-чиз на сливках, конфи из клубники и малины"],
    ["Молочная девочка", "f12", "Коржи на сгущённом молоке, крем на сливках и сгущёнке"],
    ["Фисташка-малина", "f13", "Фисташковый бисквит, фисташковый крем на маскарпоне, малиновое конфи"],
    ["Орео", "f14", "Бисквит с чёрным какао, шоколадный крем с печеньем орео, суфле с маршмеллоу"],
    ["Тропики", "f15", "Кокосовый бисквит, мусс из манго, компоте из ананаса, крем на кокосовом молоке"],
    ["Кокосовый трюфель", "f16", "Кокосовый бисквит, ганаш на белом шоколаде, хрустящий слой из миндаля, вафли и криспи"],
    ["Фундук-шоколад", "f17", "Шоколадный бисквит, хрустящий слой, мягкая карамель, крем на фундучном пралине"]
  ],
  bento: [
    ["Рафаэлло", "f00", "Кокосовые бисквиты, пропитка из кокосового молока, крем на маскарпоне и кокосовых сливках"],
    ["Клубника-ваниль", "f01", "Ванильные бисквиты, крем-чиз на маскарпоне и творожном сыре, клубничная начинка"],
    ["Сникерс", "f02", "Шоколадные бисквиты, сливочная карамель, солёный жареный арахис, сливочный крем"],
    ["Молочный ломтик", "f03", "Шоколадный бисквит и воздушный мусс с капелькой мёда"],
    ["Черничный йогурт", "f04", "Ванильный бисквит, крем на йогурте, маскарпоне и черничном джеме"],
    ["Малиновый тирамису", "f05", "Ванильные бисквиты, кофейная пропитка, малиновая начинка, крем на маскарпоне с какао"]
  ]
};

const GAL = [
  ["g135_0", "s", "Четырёхъярусный свадебный торт с золотом"], ["p11961274_0", "w", "Антигравитационный торт-снитч"], ["g381_0", "d", "Торт на день рождения малыша"], ["g380_0", "t", "Торт для девушки с бантами"],
  ["g236_0", "w", "Торт-цифра 7 с Ам Нямом"], ["g316_1", "t", "Винтажный торт Happy birthday"], ["g244_0", "s", "Свадебный торт с монограммой"], ["g253_1", "b", "Бенто на годовщину семьи"],
  ["g304_0", "d", "Торт на первый годик с мишкой"], ["g275_0", "t", "Торт с кремовыми пионами на 70 лет"], ["g348_5", "b", "Бенто ко Дню отца"], ["g289_0", "d", "Торт Майнкрафт на 5 лет"],
  ["g312_0", "s", "Торт на годовщину свадьбы"], ["g280_0", "s", "Двухъярусный свадебный торт с драпировкой"], ["p11961274_2", "w", "Антигравитационное сердце в цветочной арке"], ["g277_0", "t", "Торт-сердце с чёрными бантами"],
  ["g273_0", "d", "Торт Холодное сердце"], ["g301_0", "t", "Торт-сердце с атласными лентами"], ["g299_0", "d", "Торт с зайкой и мазками"], ["g351_0", "b", "Бенто для любимой бабушки"],
  ["g328_0", "t", "Торт шоколад-вишня с золотыми сферами"], ["g270_0", "d", "Торт с роботом на 6 лет"], ["g241_0", "d", "Торт с зайкой и сердечками"], ["g245_0", "d", "Торт-зайка"],
  ["g272_0", "t", "Торт с клубникой и лентами"], ["g337_0", "d", "Торт с Человеком-пауком на 7 лет"], ["g348_2", "b", "Бенто и капкейки с фото"], ["g340_1", "b", "Корпоративный бенто"],
  ["g309_0", "t", "Шоколадный торт на 10 лет"], ["g249_0", "b", "Сердце из зефирных роз"], ["g253_0", "b", "Бенто и капкейки с голубикой"], ["wed-2tier", "s", "Свадебный торт с живыми цветами"], ["nastya-giraffe", "w", "Антигравитационный жираф в полный рост"], ["g275_6", "t", "Кремовые пионы крупным планом"]
];

/* ---------- cards ---------- */
function cardHTML(it, i, kind) {
  return `<article class="card">
    <button class="card__ph" type="button" data-k="${kind}" data-i="${i}" aria-label="Подробнее: ${esc(it.t)}"><img src="img/${it.img}.webp" alt="${esc(it.t)}" loading="lazy">${it.tag ? `<span class="card__tag">${esc(it.tag)}</span>` : ""}</button>
    <div class="card__b"><h3>${esc(it.t)}</h3><p class="card__price">${esc(it.p)}</p><p class="card__d">${esc(it.d)}</p>
    <div class="card__btns"><button type="button" data-k="${kind}" data-i="${i}">Подробнее</button><button type="button" class="o" data-order="${esc(it.t)}">Заказать</button></div></div>
  </article>`;
}
$("#cakes").innerHTML = CAKES.map((c, i) => cardHTML(c, i, "c")).join("");
$("#sets").innerHTML = SETS.map((c, i) => cardHTML(c, i, "s")).join("");

const dlg = $("#dlg");
let cur = null;
function openItem(it) {
  cur = it;
  $("#dImg").src = "img/" + it.img + ".webp"; $("#dImg").alt = it.t;
  $("#dTitle").textContent = it.t; $("#dPrice").textContent = it.p; $("#dDesc").textContent = it.d;
  $("#dList").innerHTML = it.li.map(x => `<li>${esc(x)}</li>`).join("");
  dlg.showModal();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-k]");
  if (b) { openItem((b.dataset.k === "c" ? CAKES : SETS)[+b.dataset.i]); return; }
  const o = e.target.closest("[data-order]");
  if (o) setWhat(o.dataset.order);
});
$("#dOrder").addEventListener("click", () => { dlg.close(); setWhat(cur.t); });
$$(".dlg__x").forEach(x => x.addEventListener("click", () => x.closest("dialog").close()));
$$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

/* ---------- fillings ---------- */
function drawFills(k) {
  $("#fills").innerHTML = FILLS[k].map(([n, img, c]) => `<article class="fill"><div class="fill__cut" style="background-image:url(img/${img}.webp)" role="img" aria-label="Разрез начинки ${esc(n)}"></div><div class="fill__b"><h3>${esc(n)}</h3><p>${esc(c)}</p></div></article>`).join("");
}
$$("#nachinki .tab").forEach(t => t.addEventListener("click", () => {
  $$("#nachinki .tab").forEach(x => { x.classList.toggle("is-on", x === t); x.setAttribute("aria-selected", x === t); });
  drawFills(t.dataset.f);
}));
drawFills("cake");

/* ---------- tier constructor ---------- */
const RIB = {wine: ["#7a1c37", "винная"], emerald: ["#145444", "изумрудная"], white: ["#f7f2ea", "белая"], gold: ["#c7a46b", "золотая"]};
const st = {kg: 10, fills: [5, 0, 7], sel: 0, rib: "wine"};
const tierCount = kg => kg >= 10 ? 3 : kg >= 7 ? 2 : 1;
const TIER_W = [[100], [100, 70], [100, 76, 54]], TIER_H = [[170], [140, 118], [124, 106, 92]];
const POS = ["нижнего", "среднего", "верхнего"];
const kgTxt = kg => String(kg).replace(".", ",") + " кг";
function posName(i, n) { return n === 1 ? "" : i === 0 ? "нижнего" : i === n - 1 ? "верхнего" : "среднего"; }
function drawCake() {
  const n = tierCount(st.kg); if (st.sel >= n) st.sel = 0;
  const scale = .78 + Math.min(st.kg, 15) / 15 * .22;
  const tiers = [];
  for (let i = n - 1; i >= 0; i--) {
    const f = FILLS.cake[st.fills[i]];
    tiers.push(`<button type="button" class="tier${n > 1 && i === st.sel ? " is-sel" : ""}" data-t="${i}" style="width:${TIER_W[n - 1][i] * scale}%;height:${TIER_H[n - 1][i] * (n === 1 ? scale : 1)}px;--rib:${RIB[st.rib][0]}" aria-label="Ярус ${i + 1}: ${esc(f[0])}"><span class="tier__cut" style="background-image:url(img/${f[1]}.webp)"></span><span class="tier__name">${esc(f[0])}</span><span class="tier__rib"></span></button>`);
  }
  $("#cake").innerHTML = tiers.join("");
  $("#kgOut").textContent = kgTxt(st.kg);
  $("#guests").textContent = `Хватит на ${Math.floor(st.kg / .2)}–${Math.floor(st.kg / .15)} гостей при порции 150–200 г`;
  $("#price").textContent = rub(st.kg * 2800);
  $("#sumNote").textContent = (n === 1 ? "1 ярус. Двухъярусные торты от 7 кг, трёхъярусные от 10 кг." : n + " яруса, у каждого своя начинка, нажмите на ярус, чтобы сменить вкус.") + " Декор считается отдельно";
  $("#gift").hidden = st.kg < 8;
  $("#tierName").textContent = n === 1 ? "" : posName(st.sel, n);
  $("#tierName").parentElement.firstChild.textContent = n === 1 ? "Начинка " : "Начинка яруса ";
  $$("#fchips .fchip").forEach((c, i) => c.classList.toggle("is-on", i === st.fills[st.sel]));
}
$("#fchips").innerHTML = FILLS.cake.map(([n], i) => `<button type="button" class="fchip" data-f="${i}">${esc(n)}</button>`).join("");
$("#fchips").addEventListener("click", e => { const c = e.target.closest(".fchip"); if (!c) return; st.fills[st.sel] = +c.dataset.f; drawCake(); });
$("#cake").addEventListener("click", e => { const t = e.target.closest(".tier"); if (!t) return; st.sel = +t.dataset.t; drawCake(); });
$("#kg").addEventListener("input", e => { st.kg = +e.target.value; drawCake(); });
$("#rchips").addEventListener("click", e => {
  const r = e.target.closest(".rchip"); if (!r) return; st.rib = r.dataset.r;
  $$(".rchip").forEach(x => x.classList.toggle("is-on", x === r)); drawCake();
});
$("#toForm").addEventListener("click", () => {
  const n = tierCount(st.kg), f = [];
  for (let i = 0; i < n; i++) f.push(FILLS.cake[st.fills[i]][0]);
  setWhat(`Торт ${kgTxt(st.kg)}, ярусов: ${n}, начинки: ${f.join(" / ")}, лента ${RIB[st.rib][1]}`);
});
drawCake();

/* ---------- gallery ---------- */
const PAGE = 12; let gFilter = "all", gShown = PAGE;
function drawGal() {
  const list = GAL.filter(g => gFilter === "all" || g[1] === gFilter);
  $("#gal").innerHTML = list.slice(0, gShown).map(([img, , cap]) => `<button type="button" data-img="${img}" data-cap="${esc(cap)}"><img src="img/${img}.webp" alt="${esc(cap)}" loading="lazy"><span>${esc(cap)}</span></button>`).join("");
  $("#more").parentElement.hidden = list.length <= gShown;
}
$$("#gtabs .tab").forEach(t => t.addEventListener("click", () => {
  $$("#gtabs .tab").forEach(x => x.classList.toggle("is-on", x === t)); gFilter = t.dataset.g; gShown = PAGE; drawGal();
}));
$("#more").addEventListener("click", () => { gShown += PAGE; drawGal(); });
$("#gal").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $("#lbImg").src = "img/" + b.dataset.img + ".webp"; $("#lbImg").alt = b.dataset.cap; $("#lbCap").textContent = b.dataset.cap; $("#lb").showModal();
});
drawGal();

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
  const details = ["Макет tarasova-wow-tort", f.what.value.trim() && "что: " + clean(f.what.value), f.when.value && "дата: " + f.when.value.split("-").reverse().join("."), "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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
