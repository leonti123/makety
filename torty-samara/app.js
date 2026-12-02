const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const im = k => "img/" + k + ".jpg";
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- кому дарим ---------- */
const BENTO = "Бенто 450 г на 1–2 человека";
const WHO = [
  {k: "mama", t: "Маме и бабушке", items: [
    ["w348_1", "Самой лучшей маме на свете", BENTO, 1500],
    ["w268_1", "Мам, ты как вино: с годами только лучше", BENTO, 1500],
    ["w343_0", "Мамулик, вот таааак любим", "Набор: бенто и 5 капкейков", 3100],
    ["w112_0", "Самой лучшей маме и бабушке на свете", BENTO, 1500],
    ["w341_0", "В любой новой жизни я бы искала и нашла именно тебя, мам", "Набор: бенто и 5 капкейков", 3100],
    ["w110_0", "Любимой мамочке", "Набор: бенто и 5 капкейков", 3100]]},
  {k: "man", t: "Мужчине", items: [
    ["m14697315_0", "Рождённый дедом стареть не может", BENTO, 1500],
    ["w342_0", "Это торт… потому что, к сожалению, в пиво свечи не втыкаются", BENTO, 1500],
    ["w338_0", "Лучшему в мире мужчине. Год как дома", BENTO, 1500],
    ["w346_1", "МАМ, ПАП и сердечки в крестиках-ноликах", BENTO, 1500],
    ["w135_1", "Самому лучшему мужчине на свете", BENTO, 1500],
    ["w274_0", "Будь как Формула: всегда №1", BENTO, 1700]]},
  {k: "love", t: "Любимым", items: [
    ["w130_1", "Уровень моей любви к тебе", BENTO, 1500],
    ["w133_3", "Слаще чем этот торт только ты", BENTO, 1500],
    ["w132_1", "Я люблю тебя, и ваше фото сверху", "Бенто с фотографией", 1800],
    ["w130_4", "Я люблю тебя каждый день", BENTO, 1500]]},
  {k: "friend", t: "Подруге", items: [
    ["w144_3", "Ты как беляш с вокзала: горячая, сочная и такая опасная!", BENTO, 1500],
    ["w137_0", "Будущей миллионерше", BENTO, 1500],
    ["m14650674_0", "Фамилия до и после свадьбы на девичник", BENTO, 1500],
    ["w281_3", "Всё ещё впереди, хи-хи-хи", BENTO, 1500]]},
  {k: "work", t: "Коллеге", items: [
    ["w346_2", "С повышением, солнышко", BENTO, 1500],
    ["w222_0", "Ты сделяль это, и диплом в руках", BENTO, 1500],
    ["w339_1", "Happy Birthday на чёрном креме", BENTO, 1500]]},
  {k: "kid", t: "Ребёнку", items: [
    ["w296_0", "1 годик", BENTO, 1500],
    ["w296_1", "6 месяцев, и ёжик", BENTO, 1500],
    ["w325_0", "Полгодика, и котёнок", BENTO, 1500],
    ["w332_0", "Тимофею Александровичу 3 года", "Торт от 1 кг, рисунок по вашей идее", 0]]}
];
let wi = 0, gi = 0;
const who = $("#who"), gimg = $("#gimg");
who.innerHTML = WHO.map((w, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-i="${i}">${w.t}<i>${w.items.length}</i></button>`).join("");
function showGift(swap = true) {
  const w = WHO[wi], it = w.items[gi];
  const set = () => { gimg.src = im("g-" + it[0]); gimg.alt = "Торт с надписью: " + it[1]; gimg.classList.remove("fade"); };
  if (swap && !calm) { gimg.classList.add("fade"); setTimeout(set, 160); } else set();
  $("#gk").textContent = w.t + ", " + (gi + 1) + " из " + w.items.length;
  $("#gq").textContent = "«" + it[1] + "»";
  $("#gm").innerHTML = it[3] ? `${it[2]}, <b>${rub(it[3])}</b>` : `${it[2]}, цену назову по эскизу`;
  $("#gth").innerHTML = w.items.map((x, i) => `<button type="button" data-i="${i}" aria-label="${x[1]}" aria-current="${i === gi}"><img src="${im("g-" + x[0])}" alt="" loading="lazy"></button>`).join("");
}
who.onclick = e => { const b = e.target.closest("button"); if (!b) return; wi = +b.dataset.i; gi = 0; $$("button", who).forEach(x => x.setAttribute("aria-selected", x === b)); showGift(); };
$("#gth").onclick = e => { const b = e.target.closest("button"); if (!b) return; gi = +b.dataset.i; showGift(); };
$(".gp").onclick = () => { gi = (gi - 1 + WHO[wi].items.length) % WHO[wi].items.length; showGift(); };
$(".gn").onclick = () => { gi = (gi + 1) % WHO[wi].items.length; showGift(); };
$("#gorder").onclick = () => { const it = WHO[wi].items[gi]; ask(it[2].startsWith("Бенто 450") ? "Бенто" : it[2], it[1]); };
$("#gown").onclick = () => ask("Бенто, подарок: " + WHO[wi].t.toLowerCase(), "");
showGift(false);

/* ---------- каталог ---------- */
const EXTRA = [
  {c: "cup", n: "Трайфлы, 4 шт", p: 1720, i: ["w-w195_1"], w: "по 200 г", tr: 1},
  {c: "cup", n: "Трайфлы, 6 шт", p: 2490, i: ["w-w12_0", "w-w7_0"], w: "по 200 г", tr: 1},
  {c: "cake", n: "Торт с вашим дизайном", p: 0, i: ["w-w239_0", "w-w262_0", "w-w140_0"], w: "от 1 кг", own: 1}
];
const ITEMS = CAT.concat(EXTRA);
const KIND = {bento: "Бенто-торт", set: "Набор с капкейками", cup: "Капкейки и трайфлы", cake: "Торты и рулеты"};
const FILLS = ["Сникерс", "Красный бархат", "Вишня шоколад"];
function desc(x) {
  if (x.c === "bento") return "Маленький торт на 1–2 человека. Упаковываю в коробку, перевязываю лентой и кладу в пакет. Открытку с пожеланием добавлю, если напишете текст.";
  if (x.c === "set") return "Готовый подарок в одной коробке: бенто с вашим посланием и капкейки из шоколадного бисквита с карамелью и шапочкой из крем-чиза. Надпись можно изменить.";
  if (x.tr) return "Трайфл — порционный десерт в стаканчике, по весу как полноценный кусок торта. Можно собрать ассорти вкусов.";
  if (x.c === "cup") return "Шоколадный бисквит с карамелью и ванильный с клубникой, сверху нежный крем-чиз. Хранятся в холодильнике до 72 часов.";
  if (/Медовик/.test(x.n)) return "Тонкие медовые коржи с натуральным мёдом и сметанно-сливочный крем. Тот самый вкус из детства.";
  if (/рулет/i.test(x.n)) return "Хрустящая воздушная меренга и нежный освежающий крем с апельсином. Хорош и к столу, и в подарок.";
  if (x.own) return "Торт на праздник от 1 кг: герой мультфильма, цифра, ягоды, банты или логотип компании. Пришлите пример, и я назову цену.";
  return "Торт 1 кг на 5–6 гостей. Дизайн повторю или сделаем свой.";
}
const priceTxt = x => x.p ? rub(x.p) : "по эскизу";
let kc = "bento", kn = 12;
const kgrid = $("#kgrid"), kmore = $("#kmore");
function renderCat() {
  const list = ITEMS.filter(x => x.c === kc);
  kgrid.innerHTML = list.slice(0, kn).map(x => `<button class="card" type="button" data-k="${ITEMS.indexOf(x)}">
    <span class="ph"><img src="${im(x.i[0])}" alt="${x.n}" loading="lazy"></span>
    <span class="tx"><span class="nm">${x.n}</span><span class="mt">${x.c === "bento" ? "бенто, " : ""}${x.w || ""}</span><span class="pr">${priceTxt(x)}<span>Подробнее</span></span></span></button>`).join("");
  kmore.parentElement.hidden = list.length <= kn;
  kmore.textContent = "Показать ещё " + Math.min(12, list.length - kn);
}
$("#ktabs").onclick = e => { const b = e.target.closest("button"); if (!b) return; kc = b.dataset.c; kn = 12; $$("#ktabs button").forEach(x => x.setAttribute("aria-selected", x === b)); renderCat(); };
kmore.onclick = () => { kn += 12; renderCat(); };
renderCat();

/* ---------- карточка ---------- */
const dlg = $("#dlg"); let cur = null;
kgrid.onclick = e => { const b = e.target.closest(".card"); if (b) openItem(ITEMS[+b.dataset.k]); };
function openItem(x) {
  cur = x;
  $("#dk").textContent = KIND[x.c];
  $("#dn").textContent = x.c === "bento" ? "Бенто «" + x.n + "»" : x.n;
  $("#dp").innerHTML = priceTxt(x) + (x.w ? ` <small>${x.w}</small>` : "");
  $("#dd").textContent = desc(x);
  $("#dimg").src = im(x.i[0]); $("#dimg").alt = x.n;
  $("#dth").innerHTML = x.i.length > 1 ? x.i.map((k, j) => `<button type="button" data-k="${k}" aria-pressed="${j === 0}" aria-label="Фото ${j + 1}"><img src="${im(k)}" alt=""></button>`).join("") : "";
  const hasFill = x.c === "bento" || x.c === "set" || x.own || x.n.includes("Доллар");
  $("#dfw").hidden = !hasFill;
  $("#dfill").innerHTML = FILLS.map((f, j) => `<label><input type="radio" name="dfill" value="${f}" ${j ? "" : "checked"}><span>${f}</span></label>`).join("");
  dlg.showModal();
}
$("#dth").onclick = e => { const b = e.target.closest("button"); if (!b) return; $("#dimg").src = im(b.dataset.k); $$("#dth button").forEach(x => x.setAttribute("aria-pressed", x === b)); };
$(".x", dlg).onclick = () => dlg.close();
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
$("#dask").onclick = () => {
  const f = $("#dfw").hidden ? null : ($('input[name="dfill"]:checked') || {}).value;
  dlg.close();
  ask((cur.c === "bento" ? "Бенто «" + cur.n + "»" : cur.n) + ", " + priceTxt(cur), "", f);
};

/* ---------- торт по весу ---------- */
const TIERS = [
  [2200, [["Ваниль клубника", "ванильный бисквит, клубничная прослойка, крем-чиз"], ["Вишня шоколад", "шоколадный бисквит, вишнёвая прослойка, крем-чиз"], ["Молочная девочка", "нежные коржи на сгущённом молоке, малиновая прослойка, сливочно-творожный крем с маскарпоне"], ["Красный бархат", "сочные коржи, клубничная прослойка, крем-чиз"], ["Шоколадный баноффи", "шоколадные коржи, банан в карамели, крем-чиз"]]],
  [2300, [["Сникерс", "шоколадные коржи, сливочная карамель с дроблёным арахисом, ганаш на молочном шоколаде, крем-чиз"], ["Чёрный лес", "шоколадный бисквит, вишнёвая прослойка, ганаш на молочном шоколаде, крем-чиз"], ["Тирамису", "ванильный бисквит с кофейной пропиткой, кофейный мусс на молочном шоколаде, крем на маскарпоне"], ["Чёрная смородина", "ванильный бисквит, прослойка чёрной смородины, мусс на белом шоколаде со смородиной, крем-чиз"], ["Морковь апельсин", "ароматные коржи с морковью, грецким орехом, изюмом и корицей, апельсиновая карамель, крем-чиз"]]]
];
const kgTxt = k => String(k).replace(".", ",") + " кг";
let pf = TIERS[0][1][0][0], pr = TIERS[0][0], pkg = 1.5;
TIERS.forEach(([p, list], t) => {
  $("#pt" + (t + 1)).innerHTML = list.map(([n], j) => `<label><input type="radio" name="pfl" value="${n}" data-p="${p}" ${t || j ? "" : "checked"}><span>${n}</span></label>`).join("");
});
function calc() {
  const it = TIERS.flatMap(x => x[1]).find(x => x[0] === pf);
  $("#psost").innerHTML = `<b>${pf}:</b> ${it[1]}`;
  $("#pkg").textContent = kgTxt(pkg);
  const g = Math.round(pkg / 0.15);
  $("#pguest").textContent = `примерно на ${g - 2}–${g} гостей`;
  $("#psum").textContent = rub(Math.round(pr * pkg));
  $("#pminus").disabled = pkg <= 1.5; $("#pplus").disabled = pkg >= 6;
}
$("#nachinki").addEventListener("change", e => { if (e.target.name === "pfl") { pf = e.target.value; pr = +e.target.dataset.p; calc(); } });
$("#pminus").onclick = () => { pkg = Math.max(1.5, pkg - 0.5); calc(); };
$("#pplus").onclick = () => { pkg = Math.min(6, pkg + 0.5); calc(); };
$("#pask").onclick = () => ask(`Торт ${kgTxt(pkg)}, ${rub(Math.round(pr * pkg))} + декор`, undefined, pf);
$("#pmaxi").onclick = () => ask("Бенто макси 1 кг, 2 400 ₽");
calc();

/* ---------- работы ---------- */
const WORKS = {
  cake: "w224_0 w251_0 w239_0 w246_0 w262_0 w254_0 w336_0 w323_1 w294_0 w288_0 w319_0 w276_0 w48_0 w19_1 w140_0 w138_1 w105_1 w100_0 w331_0 w237_0 w264_0 w306_0 w304_0 w113_0 w95_0 w93_0 w80_0 w72_0 w128_1 w90_0 w234_1 w97_0 w243_0 w169_1",
  bento: "w345_0 w211_0 w208_0 w171_0 w283_1 w315_0 w317_1 w322_1 w232_0",
  cup: "w321_0 w258_0 w310_0 w195_1 w209_0 w134_1 w67_0 w61_0 w115_0 w119_0 w12_0 w7_0 w166_0"
};
const ALLW = [];
{ const a = Object.entries(WORKS).map(([c, s]) => s.split(" ").map(k => ({c, k}))); const n = Math.max(...a.map(x => x.length));
  for (let i = 0; i < n; i++) for (const g of [a[0], a[0], a[1], a[2]]) { const x = g.shift(); if (x) ALLW.push(x); } }
let wf = "all", wn = 12;
const wgrid = $("#wgrid"), wmore = $("#wmore");
function renderWorks() {
  const l = wf === "all" ? ALLW : ALLW.filter(x => x.c === wf);
  wgrid.innerHTML = l.slice(0, wn).map(x => `<figure><img src="${im("w-" + x.k)}" alt="${{cake: "Торт", bento: "Бенто", cup: "Капкейки или трайфлы"}[x.c]} кондитера Татьяны" loading="lazy"></figure>`).join("");
  wmore.parentElement.hidden = l.length <= wn;
}
$("#wflt").onclick = e => { const b = e.target.closest("button"); if (!b) return; wf = b.dataset.f; wn = 12; $$("#wflt button").forEach(x => x.setAttribute("aria-pressed", x === b)); renderWorks(); };
wmore.onclick = () => { wn += 12; renderWorks(); };
renderWorks();

/* ---------- отзывы ---------- */
const REV = [
  ["Таня, это невероятно вкусно, не приторно, так много крема, а вишня внутри такой шик, кислинка очень кстати. Все очень довольны, у тебя золотые ручки, спасибо!", "Ольга", "сообщение после праздника", "ahearts"],
  ["Торт просто нереально вкусный, каждый гость на празднике заценил и сделал кучу комплиментов вкусу и дизайну тортика. Мне он тоже невероятно понравился, я в восторге. Благодарю вас!", "Заказчица торта на день рождения", "сообщение после праздника", "w63_0"],
  ["Танечка, капкейки просто божественные! Невероятно вкусные! Крем такой классный, густой и нежный. И сами кексики приятные. Спасибо тебе большущее! Ты мастер!", "Заказчица капкейков", "сообщение", "acup"],
  ["Попробовали тортик, просто чудесный, очень плотный, невероятно вкусный! Дизайн как и просила, очень аккуратно, и чудесная упаковка. Спасибо, Татьяна", "Заказчица торта", "WhatsApp", "apink"],
  ["Татьяна, спасибо вам ещё раз! Второй раз выручаете нас, берёте заказ на воскресенье. Капкейки безумно вкусные! Преподаватели остались довольны.", "Студенты", "WhatsApp", "w61_0"],
  ["Благодарю вас очень, торт безумно вкусный!", "Заказчица бенто «Будущей миллионерше»", "сообщение", "amill"],
  ["Как всегда красивый и вкусненький. В этот раз сюрприз с начинкой на выбор кондитера: муссовый клубника-лайм, всем понравилось. Огромное спасибо за твой труд!", "Постоянная заказчица", "история в Instagram", "w84_0"],
  ["Перевела, бенто сразу слопали, очень вкусный.", "Заказчица бенто «Красный бархат»", "сообщение", "aprin"],
  ["Танюш, привет! Тортик очень вкусный, нежный. Всем понравился, весь съели.", "Заказчица торта с орео", "WhatsApp", "w35_0"]
];
$("#rgrid").innerHTML = REV.map(r => `<article class="rc"><p>${r[0]}</p><footer><img src="img/r-${r[3]}.jpg" alt="Торт из отзыва" loading="lazy"><span><b>${r[1]}</b>${r[2]}</span></footer></article>`).join("");

/* ---------- вопросы ---------- */
const Q = [
  ["За сколько дней заказывать?", "Лучше за 3 дня до праздника, чтобы дата точно была свободна. Срочные заказы тоже беру, если есть окно, просто напишите."],
  ["Сколько весит бенто и на сколько человек?", "Бенто весит около 450 г, диаметр 12 см, хватает на 1–3 человек. Бенто макси весит 1 кг и рассчитан на 5–6 человек. Наборы с капкейками весят 700 г и 1 кг."],
  ["Можно напечатать фото на торте?", "Да. Бенто с фото стоит 1 800 ₽, на больших тортах печатаю картинки, фото, надписи и даже мемы."],
  ["Делаете свадебные и ярусные торты?", "Да, я сертифицированный специалист по многоярусным и свадебным тортам. Цену назову по эскизу и весу."],
  ["А торт для коллег с логотипом?", "Конечно. Украшу торт логотипом компании или сделаю в фирменных цветах."],
  ["Как оплатить заказ?", "Дату закрепляет предоплата. Остаток оплачиваете, когда десерт готов."],
  ["Можно добавить открытку?", "Да, напишите текст пожелания в заявке или в сообщениях, вложу открытку в пакет."],
  ["Сколько хранится десерт?", "В холодильнике при +4…+6 °C: бенто и торты до 48 часов, капкейки и наборы до 72 часов."]
];
$("#faq").innerHTML = Q.map((q, i) => `<details ${i ? "" : "open"}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("");

/* ---------- заявка ---------- */
const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const form = $("#form"), sent = $("#sent"), failed = $("#failed"), sendBtn = form.querySelector('[type="submit"]');
function ask(kind, text, fill) {
  const f = form.elements;
  f.kind.value = kind; if (text !== undefined) f.text.value = text;
  if (fill) {
    let r = $$('input[name="fill"]', form).find(x => x.value === fill);
    if (!r) { const l = document.createElement("label"); l.innerHTML = '<input type="radio" name="fill"><span></span>'; r = l.firstChild; r.value = fill; l.lastChild.textContent = fill; $("#pfill").insertBefore(l, $("#pfill").lastElementChild); }
    r.checked = true;
  }
  sent.hidden = failed.hidden = true;
  $("#zakaz").scrollIntoView({behavior: calm ? "auto" : "smooth"});
  f.kind.classList.add("hit"); setTimeout(() => f.kind.classList.remove("hit"), 1600);
}
form.addEventListener("input", e => { if (e.target.setCustomValidity) e.target.setCustomValidity(""); sent.hidden = failed.hidden = true; });
form.addEventListener("submit", async e => {
  e.preventDefault(); if (sendBtn.disabled) return;
  const f = form.elements;
  if (f.name.value.trim().length < 2) f.name.setCustomValidity("Укажите имя.");
  if (!/^(?:[78]\d{10}|\d{10})$/.test(f.phone.value.replace(/\D/g, ""))) f.phone.setCustomValidity("Проверьте номер телефона.");
  if (!form.reportValidity()) return;
  const comment = f.comment.value.trim().replace(/\s*\n\s*/g, "; ");
  const details = ["Макет torty-samara", f.kind.value.trim(), f.text.value.trim() && "надпись: " + f.text.value.trim(), f.fill.value && "начинка: " + f.fill.value, f.when.value.trim() && "когда: " + f.when.value.trim(), f.how.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});
