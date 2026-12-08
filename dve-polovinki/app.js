"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";

/* ---------- flavours of oreshki ---------- */
const FLV = [
  {k: "classic", name: "Классика", c: "#e9c27f", kcal: 83, t: "Варёная сгущёнка, сваренная дома до карамельного цвета. Тот самый вкус из детства."},
  {k: "pear", name: "Сливочная груша", c: "#86b337", kcal: 76, t: "Грушевое конфи и крем из белого шоколада, сливок и варёной сгущёнки. В одной половинке фруктовая свежесть, в другой сливочная нежность."},
  {k: "velvet", name: "Красный бархат с клубникой", c: "#e3243b", kcal: 77, t: "Клубничное конфи и крем из белого шоколада и сливок. Сначала яркая кислинка, следом шелковистый крем."},
  {k: "lemon", name: "Лимон и мак", c: "#f6c31c", kcal: 92, t: "Мак в тесте и в начинке, крем из белого шоколада, в центре лимонный гель с цедрой."},
  {k: "snickers", name: "Сникерс", c: "#7a4a33", kcal: 95, t: "Шоколадное тесто, молочный шоколад, сливки, варёная сгущёнка, арахисовая паста и обжаренный арахис."},
  {k: "tropic", name: "Тропический", c: "#f5841f", kcal: 0, w: "carrot", t: "Нежный кокосовый ганаш, а в центре яркий гель из пюре манго и маракуйи."},
  {k: "currant", name: "Чёрная смородина", c: "#6a2a63", kcal: 88, t: "Ганаш из белого шоколада, сливок и черносмородинового пюре. Ярко, свежо, с кислинкой."}
];
const NUT = 80, SIZES = [6, 9, 12, 18, 25];

$$(".nutrow").forEach(r => r.innerHTML = FLV.map(f => `<svg style="color:${f.c}"><use href="#nut"/></svg>`).join(""));

let cur = FLV[0], size = 9, box = [];
const flavors = $("#flavors");
flavors.innerHTML = FLV.map((f, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-k="${f.k}" style="--c:${f.c}"><img src="img/n-${f.w || f.k}-w.webp" alt="" width="60" height="56" loading="lazy"><span>${esc(f.name)}</span></button>`).join("");
const stage = $("#stage"), halfW = $("#halfW"), halfC = $("#halfC");
function showFlavor(f, anim = true) {
  cur = f;
  $$("button", flavors).forEach(b => b.setAttribute("aria-checked", b.dataset.k === f.k));
  const go = () => {
    halfW.src = `img/n-${f.w || f.k}-w.webp`; halfC.src = `img/n-${f.k}-c.webp`;
    halfW.alt = f.name + ", целый орешек"; halfC.alt = f.name + ", орешек в разрезе с начинкой";
    $("#flvName").textContent = f.name; $("#flvText").textContent = f.t;
    $("#flvKcal").textContent = f.kcal ? `≈ ${f.kcal} ккал` : "новый вкус";
    stage.style.setProperty("--c", f.c);
    requestAnimationFrame(() => stage.classList.add("open"));
  };
  if (!anim || matchMedia("(prefers-reduced-motion: reduce)").matches) { stage.classList.add("open"); go(); return; }
  stage.classList.remove("open"); setTimeout(go, 260);
}
flavors.addEventListener("click", e => { const b = e.target.closest("button"); if (b) showFlavor(FLV.find(f => f.k === b.dataset.k)); });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { showFlavor(cur); io.disconnect(); } }), {threshold: .45});
io.observe(stage);

const sizes = $("#sizes");
sizes.innerHTML = SIZES.map(n => `<button type="button" role="radio" aria-checked="${n === size}" data-n="${n}">${n}<small>${rub(n * NUT)}</small></button>`).join("");
sizes.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; size = +b.dataset.n; box = box.slice(0, size); $$("button", sizes).forEach(x => x.setAttribute("aria-checked", x === b)); drawBox(); });
function drawBox() {
  const g = $("#boxGrid"); g.style.setProperty("--cols", size <= 6 ? 3 : size <= 12 ? (size === 9 ? 3 : 4) : size === 18 ? 6 : 5);
  g.innerHTML = Array.from({length: size}, (_, i) => {
    const f = box[i] && FLV.find(x => x.k === box[i]);
    return f ? `<button type="button" class="cell full" data-i="${i}" title="Убрать: ${esc(f.name)}"><img src="img/n-${f.w || f.k}-w.webp" alt="${esc(f.name)}"></button>` : `<span class="cell"></span>`;
  }).join("");
  $("#boxSum").textContent = rub(size * NUT);
  $("#boxCount").textContent = `${box.length} из ${size}`;
}
$("#boxGrid").addEventListener("click", e => { const b = e.target.closest(".full"); if (b) { box.splice(+b.dataset.i, 1); drawBox(); } });
$("#addNut").addEventListener("click", () => {
  if (box.length >= size) { const btn = $("#addNut"); btn.textContent = "Коробочка полная"; setTimeout(() => btn.textContent = "Положить в коробочку", 1400); return; }
  box.push(cur.k); drawBox();
  const last = $$("#boxGrid .full").pop(); if (last) last.classList.add("pop");
});
$("#boxMix").addEventListener("click", () => { box = Array.from({length: size}, (_, i) => FLV[i % FLV.length].k); drawBox(); });
$("#boxClear").addEventListener("click", () => { box = []; drawBox(); });
$("#boxOrder").addEventListener("click", () => {
  const cnt = {}; box.forEach(k => cnt[k] = (cnt[k] || 0) + 1);
  const list = Object.entries(cnt).map(([k, n]) => FLV.find(f => f.k === k).name.toLowerCase() + " ×" + n).join(", ");
  prefill(`Коробочка на ${size} орешков, ${rub(size * NUT)}` + (list ? `: ${list}` : ", вкусы на ваш выбор") + (box.length && box.length < size ? ` (ещё ${size - box.length} на ваш выбор)` : ""));
});
drawBox();

/* ---------- catalog ---------- */
const TABS = [["nabory", "Орешки в коробочках"], ["kartoshka", "Пирожное «Картошка»"], ["mini", "Мини корпусные"], ["deti", "Детям"]];
const ITEMS = [
  {tab: "nabory", t: "Коробочка на 6 орешков", p: "480 ₽", s: "Вкусы на ваш выбор", img: ["b6", "b6b"], d: "Шесть орешков, наполнение вкусов на ваш выбор. Хороший вариант, чтобы попробовать или взять в гости к чаю."},
  {tab: "nabory", t: "Коробочка на 9 орешков", p: "720 ₽", s: "Вкусы на выбор", img: ["b9", "b9b"], d: "Девять орешков в коробочке с окошком. Соберу из любимых вкусов или сделаю ассорти."},
  {tab: "nabory", t: "Коробочка на 12 орешков", p: "960 ₽", s: "Вкусы по вашему желанию", img: ["b12", "b12b"], d: "Двенадцать орешков, вкусы соберём по вашему желанию. Перевязываю лентой, получается готовый подарок."},
  {tab: "nabory", t: "Набор на 18 орешков", p: "1 440 ₽", s: "Большой подарок на компанию", img: ["b18", "b18b", "b18c"], d: "Когда хочется угостить всех и сразу. Внутри: сливочная груша, красный бархат с клубникой, лимон и мак, сникерс по 3 шт. и классика 6 шт. Классики чуть больше, это самый любимый вкус. Можно собрать и свой состав.\nУпаковываю в большую коробку и перевязываю лентой."},
  {tab: "nabory", t: "Коробочка на 25 орешков", p: "2 000 ₽", s: "Все цвета и вкусы", img: ["b25", "b25b", "b25c"], d: "Двадцать пять орешков, вкусы собираю те, что вам больше нравятся. С этой коробочкой доставка по Вологде бесплатная."},
  {tab: "nabory", t: "Комбо: орешки и «Картошка»", p: "1 640 ₽", s: "7 орешков + 6 картошек", img: ["combo", "combob"], d: "Орешки 7 штук и пирожное «Картошка» 6 штук. Вкусы какие захотите."},
  {tab: "kartoshka", t: "Дубайская", p: "200 ₽", s: "Катаифи и фисташка", img: ["k-dubai", "k-box"], d: "Шоколадная бисквитная крошка со сливочным кремом и молочным шоколадом. Внутри начинка как в дубайском шоколаде: тесто катаифи, фисташковая паста и белый шоколад.\nВес без украшения 66–70 г. Упаковываю в коробочки на 3, 4 или 6 штук."},
  {tab: "kartoshka", t: "Медовик с малиной и брусникой", p: "200 ₽", s: "Новый вкус", img: ["k-med", "k-box"], d: "Мягкая медовая крошка со сливочным кремом со сметаной. Внутри йогуртовая начинка с малиной и брусникой.\nВес без украшения 66–70 г."},
  {tab: "kartoshka", t: "Сникерс", p: "200 ₽", s: "Солёная карамель и арахис", img: ["k-snick", "k-snick-cut"], d: "Шоколадный бисквит со сливочным шоколадным кремом и арахисовой пастой. Внутри шоколадный крем, солёная карамель и ядра арахиса.\nВес без украшения 66–70 г."},
  {tab: "kartoshka", t: "Красный бархат с вишней", p: "200 ₽", s: "С вишнёвым центром", img: ["k-velvet", "k-velvet-cut"], d: "Ванильный бисквит со сливочным кремом и пюре вишни. Внутри ванильная сливочная начинка и вишнёвый центр.\nВес без украшения 66–70 г."},
  {tab: "kartoshka", t: "Рафаэлло", p: "200 ₽", s: "Кокос и миндаль", img: ["k-raff", "k-raff-cut"], d: "Ванильный бисквит с кокосово-сливочным кремом. Внутри центр из белого шоколада, пюре кокоса и ядро миндаля.\nВес без украшения 66–70 г."},
  {tab: "kartoshka", t: "Орео", p: "200 ₽", s: "Шоколадная, с печеньем", img: ["k-oreo", "k-oreo-cut"], d: "Шоколадный бисквит со сливочным кремом и молочным шоколадом. Внутри сливочная начинка с шоколадной крошкой и рубленым печеньем Орео.\nВес без украшения 66–70 г."},
  {tab: "mini", t: "Малина", p: "200 ₽", s: "~40 г, с кислинкой", img: ["m-rasp", "m-plate"], d: "Ванильный ганаш и малиновая начинка с приятной кислинкой в хрустящем шоколадном корпусе. Мини-формат, буквально на пару укусов."},
  {tab: "mini", t: "Манго", p: "200 ₽", s: "~40 г, манго и маракуйя", img: ["m-mango", "m-plate"], d: "Ганаш с пюре манго, в центре начинка из мангового пюре и маракуйи с ноткой цедры лайма. Всё в хрустящем шоколадном корпусе."},
  {tab: "mini", t: "Банан", p: "200 ₽", s: "~37 г, солёная карамель", img: ["m-banana", "m-box"], d: "Кофейно-банановый ганаш, солёная карамель и шоколадный бисквит с грецким орехом."},
  {tab: "mini", t: "Попкорн", p: "200 ₽", s: "~57 г, пралине", img: ["m-popcorn", "m-box"], d: "Ганаш с попкорном, пралине из карамелизированного попкорна и орехов (миндаль, кешью), шоколадная карамель."},
  {tab: "mini", t: "Арахис", p: "250 ₽", s: "~58 г, хрустящий центр", img: ["m-pean", "m-plate"], d: "Арахисовый ганаш, в центре солёная карамель и хрустящая крошка из молочного шоколада, теста катаифи и жареного арахиса."},
  {tab: "mini", t: "Кофейное зерно", p: "300 ₽", s: "~58 г, брауни внутри", img: ["m-coffee", "m-box"], d: "Кофейный ганаш с молочным шоколадом, в центре кофейно-шоколадный брауни и фундучное пралине."},
  {tab: "deti", t: "Собери свой орешек", p: "650 ₽", s: "Набор для маленьких кондитеров", img: ["kids", "kidsb", "kidsd", "kidsc"], d: "В наборе 24 готовых скорлупки (12 орешков) и 2 мешочка с густой домашней варёной сгущёнкой.\nРебёнок наполняет орешки сам, аккуратно и весело. Не нужно ничего варить, печь и отмерять, занятие на 20–30 минут и вкусный результат: «Я сам!»\nЦвет скорлупок может отличаться от фото."},
  {tab: "deti", t: "Коробочка-ассорти к детскому празднику", p: "от 480 ₽", s: "Орешки и «Картошка»", img: ["combo", "b9"], d: "Детям чаще всего нравятся сникерс и красный бархат. Соберу коробочку на 6, 9 или 12 орешков, можно добавить «Картошку». Напишите, сколько гостей, подскажу размер."}
];
let tab = "nabory";
$("#tabs").innerHTML = TABS.map(([k, n]) => `<button type="button" role="tab" aria-selected="${k === tab}" data-t="${k}">${n}</button>`).join("");
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; tab = b.dataset.t; $$("#tabs button").forEach(x => x.setAttribute("aria-selected", x === b)); drawCards(); });
function drawCards() {
  $("#cards").innerHTML = ITEMS.map((it, i) => it.tab !== tab ? "" : `<article class="card"><button type="button" class="card__btn" data-i="${i}"><span class="card__img"><img src="img/${it.img[0]}.webp" alt="${esc(it.t)}" loading="lazy" width="540" height="720"></span><span class="card__b"><b>${esc(it.t)}</b><small>${esc(it.s)}</small><span class="card__p">${it.p}</span></span></button></article>`).join("");
}
drawCards();

const dlg = $("#dlg"); let dItem = null;
$("#cards").addEventListener("click", e => { const b = e.target.closest(".card__btn"); if (b) openItem(ITEMS[+b.dataset.i]); });
function openItem(it) {
  dItem = it;
  $("#dlgTitle").textContent = it.t; $("#dlgPrice").textContent = it.p + (it.tab === "kartoshka" || it.tab === "mini" ? " за штуку" : "");
  $("#dlgText").innerHTML = it.d.split("\n").map(p => `<p>${esc(p)}</p>`).join("");
  const setImg = n => { $("#dlgImg").src = `img/${n}.webp`; $("#dlgImg").alt = it.t; $$("#dlgThumbs button").forEach(x => x.classList.toggle("on", x.dataset.n === n)); };
  $("#dlgThumbs").innerHTML = it.img.length > 1 ? it.img.map(n => `<button type="button" data-n="${n}"><img src="img/${n}.webp" alt="" loading="lazy"></button>`).join("") : "";
  $("#dlgThumbs").onclick = e => { const b = e.target.closest("button"); if (b) setImg(b.dataset.n); };
  setImg(it.img[0]);
  dlg.showModal();
}
$("#dlgOrder").addEventListener("click", () => { dlg.close(); prefill(`${dItem.t}, ${dItem.p}`); });
$$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]")) d.close(); }));

/* ---------- occasions ---------- */
const OCC = [
  {img: "o-ny", t: "Коллегам к Новому году", d: "Маленькие коробочки по 3 орешка каждому. Мило, презентабельно и никого не забыли.", occ: "Подарок коллегам", what: "Коробочки по 3 орешка коллегам"},
  {img: "o-school", t: "Учителям и воспитателям", d: "Коробочка орешков и «Картошки» вместо очередной кружки. Так говорят «спасибо».", occ: "Учителю или воспитателю", what: ""},
  {img: "o-mom", t: "Маме и любимой", d: "Знакомые вкусы, которые любит мама, или несколько разных для семейной дегустации.", occ: "Маме или любимой", what: ""},
  {img: "o-guests", t: "Гостям на свадьбу", d: "Коробочки на 3 орешка как комплимент каждому гостю, в цветах вашего праздника.", occ: "Свадьба, гостям", what: "Коробочки по 3 орешка для гостей"},
  {img: "o-bday", t: "На день рождения", d: "Большая коробка на компанию или комбо из орешков и «Картошки» к праздничному чаю.", occ: "День рождения", what: ""},
  {img: "o-kids", t: "Детский праздник", d: "Набор «Собери свой орешек»: дети наполняют скорлупки сгущёнкой сами.", occ: "Детский праздник", what: "Набор «Собери свой орешек», 650 ₽"}
];
$("#occ").innerHTML = OCC.map((o, i) => `<article class="oc"><img src="img/${o.img}.webp" alt="" loading="lazy" width="570" height="760"><div class="oc__b"><h3>${esc(o.t)}</h3><p>${esc(o.d)}</p><button type="button" class="link link--light" data-i="${i}">Заказать к этому поводу</button></div></article>`).join("");
$("#occ").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const o = OCC[+b.dataset.i]; $("#fOcc").value = o.occ; prefill(o.what, true); });

/* ---------- gallery ---------- */
const GAL = "207_0 238_0 366_3 362_3 357_0 350_0 347_1 338_0 311_0 312_0 199_0 116_0 116_2 115_1 102_0 46_1 36_2 352_1 342_0 191_0 409_2 414_1 414_7 381_0".split(" ");
let galN = 12;
function drawGal() {
  $("#gal").innerHTML = GAL.slice(0, galN).map((g, i) => `<button type="button" data-i="${i}"><img src="img/g-${g}.webp" alt="Заказ «Две половинки»" loading="lazy" width="570" height="760"></button>`).join("");
  $("#galMore").hidden = galN >= GAL.length;
}
drawGal();
$("#galMore").addEventListener("click", () => { galN = GAL.length; drawGal(); });
const lb = $("#lb"); let lbI = 0;
const lbShow = i => { lbI = (i + GAL.length) % GAL.length; $("#lbImg").src = `img/g-${GAL[lbI]}.webp`; $("#lbImg").alt = "Заказ «Две половинки»"; };
$("#gal").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { lbShow(+b.dataset.i); lb.showModal(); } });
$(".lb__prev").addEventListener("click", () => lbShow(lbI - 1));
$(".lb__next").addEventListener("click", () => lbShow(lbI + 1));
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lbShow(lbI - 1); if (e.key === "ArrowRight") lbShow(lbI + 1); });

/* ---------- reviews ---------- */
const REV = [
  ["Дарья", "декабрь", "Заказывала орешки с разными начинками и корпусные десерты. Начинки не приторные, десерты аккуратные и нежные. Понравилась упаковка: коробочки с лентой, выглядит как готовый подарок. Видно, что делает с душой."],
  ["Светлана", "июль", "Заказала у Ани орешки и пирожные дочери на день рождения. Пили чай всей семьёй! Обалденно вкусные рафаэлло! Мне очень понравились лимонные орешки, детям сникерс и красный бархат. Всё сделано и упаковано с душой."],
  ["Ксения", "ноябрь", "Очень вкусные десерты, съели за вечер. Орешки с нестандартными начинками, интересно, вкусно. Корпусные десерты малышки, все вкусы нам понравились."],
  ["Елизавета", "август", "Анна замечательный человек, вежливая, всё сделала раньше срока. Орешки очень вкусные и красивые. Обязательно обращусь ещё не раз."],
  ["Юля", "июнь", "Упаковка и вкус на наивысший балл. Берёшь пакетик в руки, развязываешь бантик, берёшь орешек в рот, и он тает. А ещё внутри лежит презентик, за это огромный плюс."],
  ["Ирина", "апрель", "От души хочу поблагодарить Анну! Оформление продумано до мелочей. Яркие, притягивающие взгляд орешки, сочетание вкусов нежнейшее. Невозможно остановиться."],
  ["Кристина", "апрель", "Удивительное сочетание чего-то привычного с детства и необычной новизны вкусов. Понравились абсолютно все, пять минут, и их уже как не было."],
  ["Арина", "март", "Самые вкусные орешки в моей жизни! Вкусное тесто, интересные начинки. Хотела попробовать одну штучку, но съела всё."]
];
$("#revs").innerHTML = REV.map((r, i) => `<figure class="rev" style="--c:${FLV[i % FLV.length].c}"><svg class="rev__nut" aria-hidden="true"><use href="#nut"/></svg><blockquote>${esc(r[2])}</blockquote><figcaption><b>${esc(r[0])}</b><span>★★★★★ ${r[1]}</span></figcaption></figure>`).join("");

/* ---------- FAQ ---------- */
const FAQ = [
  ["Можно собрать коробочку из своих вкусов?", "Да. Любую коробочку собираю из вкусов на ваш выбор: можно все семь по чуть-чуть, а можно побольше классики, как многие и просят."],
  ["Есть что-то в наличии, чтобы забрать сегодня?", "Часто да: что-то из орешков и «Картошки» бывает готово сразу, что-то делаю под заказ. Напишите во ВКонтакте, подскажу, что есть сегодня."],
  ["Как хранить и сколько стоят на столе?", "Орешки и десерты хранятся в холодильнике, так они остаются нежными и свежими. Достаньте за 10–15 минут до чая."],
  ["Сколько калорий в одном орешке?", "Я посчитала по каждому вкусу: от ≈ 76 ккал у сливочной груши до ≈ 95 ккал у сникерса. Состав и КБЖУ для «Картошки» тоже есть, спросите в сообщениях."],
  ["Что внутри набора «Собери свой орешек»?", "24 готовых скорлупки на 12 орешков и 2 мешочка домашней варёной сгущёнки. Ребёнок наполняет сам, занятие на 20–30 минут, грязной посуды после нет."],
  ["Как работает доставка?", "Самовывоз в Лукьяново, ул. Михаила Поповича, 22а, или доставка по Вологде. При заказе от 2000 ₽ доставка бесплатная, для заказа поменьше стоимость обсудим."],
  ["Можно заказать к празднику и для гостей?", "Да, делаю маленькие коробочки по 3 орешка для гостей на свадьбу и коллегам к Новому году, а также большие коробки на компанию. К праздникам лучше написать заранее, чтобы занять дату."]
];
$("#faqList").innerHTML = FAQ.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("");

/* ---------- form ---------- */
const form = $("#form");
function prefill(what, keepIfEmpty) {
  if (what || !keepIfEmpty) { const w = $("#fWhat"); if (what) w.value = w.value && !w.value.includes(what) ? w.value + "; " + what : what; }
  $("#zakaz").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  setTimeout(() => $("#fName").focus({preventScroll: true}), 700);
}
const d1 = new Date(); d1.setDate(d1.getDate() + 1); $("#fWhen").min = d1.toISOString().slice(0, 10);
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
  const details = ["Макет dve-polovinki", f.what.value.trim() && "что: " + clean(f.what.value), f.occ.value && "повод: " + f.occ.value, f.when.value && "дата: " + f.when.value.split("-").reverse().join("."), "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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
