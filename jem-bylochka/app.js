const GAL = {"fest":[["p712_457240777",520,646],["p696_457240716",520,548],["p703_457240743",520,588],["p669_457240660",520,538],["p648_457240587",520,688],["p187_457239745",520,518],["p113_457239503",520,505],["p729_457240825",520,650],["p741_457240838",520,562],["p728_457240823",520,666],["p731_457240827",520,924],["p739_457240833",520,630],["p651_457240589",520,672],["p639_457240577",520,576],["p723_457240818",520,693],["p656_457240621",520,581],["p633_457240563",520,600],["p647_457240584",520,610],["p170_457239579",520,774],["p184_457239729",520,650],["p657_457240630",520,759],["p626_457240547",520,555],["p173_457239583",520,693],["p124_457239515",520,520]],"kids":[["kids_457240396",520,686],["kids_457240397",520,702],["kids_457240398",520,574],["kids_457240399",520,658],["kids_457240401",520,723],["kids_457240402",520,646],["kids_457240403",520,681],["kids_457240404",520,596],["kids_457240405",520,589],["kids_457240406",520,651],["kids_457240407",520,590],["kids_457240408",520,692],["kids_457240409",520,656],["kids_457240410",520,688],["kids_457240411",520,586],["kids_457240412",520,600],["kids_457240413",520,721],["kids_457240415",520,613],["kids_457240416",520,683],["kids_457240417",520,555],["kids_457240418",520,630],["kids_457240419",520,608],["kids_457240420",520,573],["kids_457240421",520,594],["kids_457240422",520,622],["kids_457240423",520,610],["kids_457240424",520,582],["kids_457240425",520,661],["kids_457240426",520,657],["kids_457240427",520,599],["kids_457240447",520,569],["kids_457240448",520,606],["kids_457240449",520,589]],"wed":[["wed_457239591",520,693],["wed_457239594",520,924],["wed_457239595",520,693],["wed_457239596",520,693],["wed_457239597",520,647],["wed_457239598",520,924],["wed_457239599",520,693],["wed_457239600",520,821],["wed_457239602",520,693],["wed_457239603",520,693],["wed_457239610",520,693],["wed_457239611",520,626],["wed_457239612",520,636],["wed_457239614",520,638],["wed_457239616",520,693],["wed_457239617",520,654],["wed_457239619",520,693],["wed_457239620",520,693],["wed_457239621",520,780],["wed_457239623",520,694],["wed_457239625",520,693],["wed_457239626",520,693],["wed_457239774",520,495],["wed_457239775",520,591],["wed_457239776",520,722],["wed_457239777",520,595],["wed_457239778",520,693],["wed_457239779",520,778],["wed_457239780",520,693],["wed_457239781",520,538],["wed_457240207",520,778],["wed_457240208",520,851],["wed_457240209",520,927],["wed_457240210",520,692]],"pir":[["pir_457239903",520,693],["pir_457239904",520,693],["pir_457239905",520,693],["pir_457239906",520,693],["pir_457239907",520,693],["pir_457239908",520,771],["pir_457239909",520,693],["pir_457239910",520,693],["pir_457239911",520,693],["pir_457239912",520,693],["pir_457239913",520,948],["pir_457239914",520,693],["pir_457239915",520,693],["pir_457239916",520,693],["pir_457239917",520,924],["pir_457239918",520,848],["pir_457239919",438,1040],["pir_457239920",520,693],["pir_457239921",520,693],["pir_457239922",520,693],["pir_457239923",520,693],["pir_457239924",520,733],["pir_457239925",520,870],["pir_457239926",520,812],["pir_457239927",520,693],["pir_457239928",520,693],["pir_457239929",520,693],["pir_457239930",520,693],["pir_457239932",520,693],["pir_457239933",520,693],["pir_457239934",520,693]],"rul":[["rul_457240211",520,774],["rul_457240212",520,924],["rul_457240213",481,1040],["rul_457240214",520,871],["rul_457240215",520,762],["rul_457240216",520,756],["rul_457240217",481,1040],["rul_457240218",481,1040],["rul_457240219",481,1040],["rul_457240220",520,840],["rul_457240221",520,665],["rul_457240222",520,693],["rul_457240223",520,769],["rul_457240224",520,735],["rul_457240225",520,924],["rul_457240226",520,693],["rul_457240227",520,693],["rul_457240228",520,693],["rul_457240229",520,693],["rul_457240230",520,641],["rul_457240231",520,693],["rul_457240232",520,694],["rul_457240233",520,821],["rul_457240234",520,717],["rul_457240235",520,630],["rul_457240236",520,650],["rul_457240237",520,772],["rul_457240238",520,693]]};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- catalog ---------- */
const CAT = [
  {id:"torty", t:"Торты на праздник", s:"День рождения, юбилей, просто так. От 1,5 кг.", p:"от 2 400 ₽ за кг", ph:["c-torty","d-torty2"], d:"Классические торты с кремовым декором, ягодами, цветами и надписями. Начинку выбираете из меню, можно собрать две начинки в одном торте.", l:["Вес от 1,5 кг, обычно 2–3 кг","Надпись кремом входит в цену","Свежие ягоды и цветы по сезону"]},
  {id:"kids", t:"Детские торты", s:"Любимые герои, игры, машинки и единорожки.", p:"от 2 600 ₽ за кг", ph:["c-kids","d-kids2"], d:"Декор придумываю по увлечениям ребёнка: персонажи, спорт, мультфильмы. Фигурки и леденцы из изомальта делаю сама, леденцы удобно раздать гостям.", l:["Фигурки ручной работы оцениваются отдельно","Мягкие начинки без алкоголя","Подскажу, как снять задувание свечей"]},
  {id:"wed", t:"Свадебные торты", s:"Ярусные торты, живые цветы, монограммы.", p:"от 2 600 ₽ за кг", ph:["c-wed","d-wed2"], d:"Продумаем форму и декор под стиль свадьбы и рассчитаем вес с запасом на памятный разрез. В сезон даты бронируют за несколько месяцев.", l:["Заказ за 2–3 недели, в сезон раньше","Доставка и установка на площадке","Капкейки и пирожные к торту в одном стиле"]},
  {id:"figure", t:"Фигурные торты", s:"Чемодан с деньгами, книга, сумка, паспорт.", p:"от 3 000 ₽ за кг", ph:["c-figure","d-fig2","d-fig3"], d:"Торт в виде предмета: чемодан, книга, кошелёк, сумка, рубашка. Сложный декор, поэтому заказывайте заранее.", l:["Заказ минимум за неделю","Вес от 2,5 кг","Внутри любая начинка из меню"]},
  {id:"bento", t:"Бенто-торт", s:"Маленький торт на 500 г для двоих.", p:"от 1 500 ₽", ph:["c-bento","d-bento2"], d:"Комплимент, свидание, маленький повод. На бенто можно написать фразу, понятную только вам двоим, или нарисовать картинку.", l:["Вес около 500 г","Можно заказать накануне","Коробочка и ложечка в комплекте"]},
  {id:"set", t:"Бенто + капкейки", s:"Когда бенто мало, а 2 кг торта много.", p:"от 2 400 ₽", ph:["c-set","d-set2","c-cup"], d:"Набор в одной коробке: бенто-торт и капкейки в едином оформлении. Удобный формат для небольшой компании или подарка.", l:["Бенто 500 г и 4–6 капкейков","Единый декор и надпись","Капкейки можно заказать отдельно"]},
  {id:"rulet", t:"Меренговый рулет", s:"Хрустящая корочка и нежный крем внутри.", p:"от 1 900 ₽", ph:["c-rulet","d-rul2"], d:"Мой любимый десерт: хрустящая снаружи и тающая внутри меренга, крем на маскарпоне, свежие ягоды, фрукты или фисташка.", l:["Вес около 1 кг, на 6–8 человек","Начинки: малина, клубника, манго, маракуйя","Красивая подарочная упаковка"]},
  {id:"pir", t:"Корпусные пирожные", s:"Наборы в коробках с бантом.", p:"от 1 200 ₽ за набор", ph:["c-pir","d-pir2"], d:"Пирожные в шоколадной оболочке с разной начинкой: тирамису, манго, клубника, фисташка. Собираю в подарочные коробки с лентой и открыткой.", l:["Наборы по 3, 4 и 6 штук","Подходят на 8 Марта, День учителя, корпоратив","Можно разные вкусы в одной коробке"]},
  {id:"ptichka", t:"Птичье молоко", s:"Коробочки с суфле, моно и ассорти.", p:"от 750 ₽", ph:["c-ptichka","d-pti2"], d:"Универсальный подарок себе, коллегам или на корпоратив. Вкусы: классическая сливочная птичка, фундук с шоколадом, фисташка, крем-брюле.", l:["Коробочка с одним вкусом или ассорти","Отличный комплимент к празднику","Можно заказать несколько коробочек"]},
  {id:"box", t:"Сладкие боксы", s:"Печенье, брауни, пирожные к кофе.", p:"от 1 200 ₽", ph:["c-box","d-box2","d-box3"], d:"Подарочные коробки с американским печеньем, брауни, инжиром и орехами. Хорошо дополняют букет или заменяют его.", l:["Состав собираю под повод","Добавлю открытку с вашими словами","Доставка вместе с цветами"]},
];
$("#cat").innerHTML = CAT.map((c, i) => `<button class="card" type="button" data-i="${i}"><img src="img/${c.ph[0]}.jpg" alt="${c.t}" loading="lazy" width="700" height="740"><span class="card__b"><h3>${c.t}</h3><p>${c.s}</p><span class="card__p">${c.p}</span></span></button>`).join("");
const dlg = $("#dlg"); let cur = null;
$("#cat").addEventListener("click", e => {
  const b = e.target.closest(".card"); if (!b) return; cur = CAT[+b.dataset.i];
  $("#dlgPh").innerHTML = cur.ph.map(p => `<img src="img/${p}.jpg" alt="${cur.t}">`).join("");
  $("#dlgT").textContent = cur.t; $("#dlgP").textContent = cur.p; $("#dlgD").textContent = cur.d;
  $("#dlgL").innerHTML = cur.l.map(x => `<li>${x}</li>`).join("");
  dlg.showModal();
});
$("#dlgGo").addEventListener("click", () => { dlg.close(); setWhat(cur.t); location.hash = "order"; });
$$("dialog").forEach(d => { d.querySelector(".dlg__x").addEventListener("click", () => d.close()); d.addEventListener("click", e => { if (e.target === d) d.close(); }); });

/* ---------- table calculator ---------- */
const st = {ad: 8, ch: 4};
const board = $("#board"), cake = $("#cake");
const fmtKg = x => String(x).replace(".", ",");
let shown = {ad: 0, ch: 0};
function calc() {
  const sweet = $("#t-sweet").checked, wed = $("#t-wed").checked, sum = $("#t-sum").checked;
  let kg = st.ad * (sweet ? .15 : .18) + st.ch * (sweet ? .09 : .115);
  if (wed) kg *= 1.15; if (sum) kg *= .9;
  kg = Math.ceil(kg * 2) / 2;
  let fmt, note = "";
  if (kg <= 0) { fmt = "Добавьте гостей за столом"; }
  else if (kg <= .5) { kg = .5; fmt = "Бенто-торт на 500 г, как раз на двоих"; note = "Можно заказать накануне."; }
  else if (kg <= 1) { fmt = "Два бенто или набор «Бенто + капкейки»"; note = "Или меренговый рулет около килограмма."; }
  else {
    kg = Math.max(kg, 1.5);
    const cm = Math.round(Math.sqrt(kg) * 12.5 / 2) * 2;
    if (kg <= 4.5) fmt = `Одноярусный торт, около ${cm} см в диаметре`;
    else if (kg <= 8) fmt = "Высокий одноярусный или двухъярусный торт";
    else if (kg <= 14) fmt = "Двухъярусный торт";
    else fmt = "Трёхъярусный торт или торт с капкейками";
    note = wed ? "Вес уже с запасом на памятный разрез." : kg >= 3 ? "Можно собрать две разные начинки в одном торте." : "Перевес 200–300 г будет в подарок.";
  }
  const k = fmtKg(kg);
  $("#resKg").textContent = k; $("#cakeKg").textContent = kg > 0 ? k + " кг" : "";
  $("#resFmt").textContent = fmt; $("#resNote").textContent = note;
  $("#resBtn").textContent = kg > 0 ? `Заказать торт на ${k} кг` : "Оставить заявку";
  $("#resBtn").dataset.kg = kg > 0 ? `${k} кг (${st.ad} взр., ${st.ch} дет.)` : "";
  cake.style.width = kg > 0 ? Math.min(48, 17 + Math.sqrt(kg) * 8) + "%" : "14%";
  cake.classList.toggle("tier2", kg > 4.5);
  $("#ad").textContent = st.ad; $("#ch").textContent = st.ch;
  seats();
}
function seats() {
  $$(".seat").forEach(s => s.remove());
  const n = st.ad + st.ch; if (!n) return;
  const r = n > 26 ? 44 : 41, scale = Math.min(1, 22 / Math.max(n, 1));
  for (let i = 0; i < n; i++) {
    const isAd = i < st.ad, a = -Math.PI / 2 + i * 2 * Math.PI / n;
    const s = document.createElement("span");
    s.className = "seat " + (isAd ? "seat--ad" : "seat--ch");
    if ((isAd && i >= shown.ad) || (!isAd && i - st.ad >= shown.ch)) s.classList.add("new");
    s.style.left = 50 + r * Math.cos(a) + "%"; s.style.top = 50 + r * Math.sin(a) + "%";
    s.style.width = (isAd ? 12 : 8.5) * Math.max(scale, .55) + "%";
    board.appendChild(s);
  }
  shown = {ad: st.ad, ch: st.ch};
}
$$(".step button").forEach(b => b.addEventListener("click", () => {
  const k = b.dataset.k; st[k] = Math.max(0, Math.min(k === "ad" ? 40 : 30, st[k] + +b.dataset.d)); calc();
}));
$$(".tgl input").forEach(i => i.addEventListener("change", calc));
$("#resBtn").addEventListener("click", () => { if ($("#resBtn").dataset.kg) $("#weight").value = $("#resBtn").dataset.kg; });
calc();

/* ---------- fillings ---------- */
const FIL = [
  ["Летнее настроение", "nach_457240186", ["ванильный бисквит","клубничный мусс","малиновый конфи","сырный крем на белом шоколаде"], "berry"],
  ["Шоколадная девочка", "nach_457240187", ["бисквит на сгущёнке с какао","крем из сливок, сгущёнки и маскарпоне","можно добавить ягоды"], "choc kids"],
  ["Молочный ломтик", "nach_457240188", ["шоколадные коржи с мёдом","сливочный мусс со сгущёнкой"], "kids choc", "самый детский торт, как известный десерт Kinder"],
  ["Клубника в облаках", "nach_457240189", ["лёгкий ванильный бисквит","клубника","сливочный мусс со сгущёнкой"], "berry kids"],
  ["Пряный медовик", "nach_457240190", ["медовые коржи","сметанно-сливочный крем","лимонный курд"], "classic"],
  ["Сникерс", "nach_457240191", ["шоколадный бисквит","шоколадный сливочно-сырный крем","солёная карамель с арахисом","крем с арахисовой пастой"], "choc kids"],
  ["Карамельная груша", "nach_457240192", ["ванильный бисквит с карамельной пропиткой","крем на маскарпоне","пряная томлёная груша","жареный кедровый орех","взбитая карамель"], "classic"],
  ["Морковный", "nach_457240193", ["бисквит со специями, морковью и грецким орехом","сметанно-сливочный крем","апельсиновая карамель"], "classic"],
  ["Клубника в шоколаде", "nach_457240195", ["насыщенный шоколадный бисквит","крем на молочном шоколаде","клубничный конфи"], "choc berry"],
  ["Молочная девочка", "nach_457240196", ["тонкие коржи на сгущёнке","сливочный крем с маскарпоне и сгущёнкой","персики"], "kids classic", "нежный, воздушный, в меру сладкий"],
  ["Яркое лето", "nach_457240199", ["бисквит на шпинате","мусс с лаймом","конфи из клубники","сливочный кремчиз"], "berry"],
  ["Кофе Черри", "nach_457240200", ["кофейный бисквит","вишня","сливочная карамель","кремчиз"], "berry choc"],
  ["Дуэт", "nach_457240202", ["кофейный бисквит","абрикос","малина","кремчиз на сливочной карамели"], "berry"],
  ["Красный бархат", "nach_457240203", ["коржи с шоколадным послевкусием","сливочно-сырный крем","ягодная начинка на выбор"], "classic berry", "американская классика"],
  ["Ягодный акцент", "nach_457240204", ["шоколадный бисквит","малиновое желе","ганаш на молочном шоколаде","вишнёвое конфи","сливочный кремчиз"], "choc berry"],
  ["Ягодный медовик", "nach_457240205", ["медовые коржи","нежный сливочный крем","кисло-сладкие ягоды"], "classic berry"],
  ["Милка", "nach_457240446", ["ультрашоколадный бисквит","сливочный крем-мусс с белым шоколадом","ганаш на молочном шоколаде"], "choc kids", "нравится всем без исключения"],
];
$("#fmenu").innerHTML = FIL.map(([t, ph, l, c, tag], i) => `<div class="mi" data-c="${c}"><button type="button" data-i="${i}" aria-label="${t}: фото в разрезе"><h3>${t}</h3><span class="mi__cut">в разрезе</span></button>${tag ? `<span class="mi__tag">${tag}</span>` : ""}<ul>${l.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("");
$$("#fillings .fil button").forEach(b => b.addEventListener("click", () => {
  $$("#fillings .fil button").forEach(x => x.classList.toggle("on", x === b));
  const f = b.dataset.f; $$(".mi").forEach(m => m.hidden = f !== "all" && !m.dataset.c.split(" ").includes(f));
  const cut = f === "all" && !$("#fmenu").dataset.open; $("#fmenu").classList.toggle("cut", cut); $("#fmore").hidden = !cut;
}));
$("#fmore").addEventListener("click", () => { $("#fmenu").dataset.open = 1; $("#fmenu").classList.toggle("cut", false); $("#fmore").hidden = true; });

/* ---------- lightbox ---------- */
const lb = $("#lb"), lbImg = $("#lbImg"); let LIST = [], li = 0;
const lbShow = i => { li = (i + LIST.length) % LIST.length; const [src, cap] = LIST[li]; lbImg.src = src; lbImg.alt = cap; $("#lbCap").textContent = cap; };
$("#fmenu").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  LIST = FIL.map(f => [`img/gl/${f[1]}.jpg`, "Начинка «" + f[0] + "»"]); lbShow(+b.dataset.i); lb.showModal();
});
$(".lb__prev").addEventListener("click", () => lbShow(li - 1));
$(".lb__next").addEventListener("click", () => lbShow(li + 1));
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lbShow(li - 1); if (e.key === "ArrowRight") lbShow(li + 1); });

/* ---------- works gallery ---------- */
const TABS = [["fest", "Праздничные"], ["kids", "Детские"], ["wed", "Свадебные"], ["pir", "Пирожные"], ["rul", "Меренговые рулеты"]];
let tab = "fest", lim = 12;
$("#wtabs").innerHTML = TABS.map(([k, t]) => `<button type="button" data-k="${k}" class="${k === tab ? "on" : ""}">${t}</button>`).join("");
const capOf = () => TABS.find(t => t[0] === tab)[1] + " торты и десерты Ирады";
function renderGal() {
  const items = GAL[tab];
  $("#gal").innerHTML = items.slice(0, lim).map(([s, w, h], i) => `<button type="button" data-i="${i}"><img src="img/g/${s}.jpg" width="${w}" height="${h}" alt="${capOf()}" loading="lazy"></button>`).join("");
  $("#more").hidden = items.length <= lim;
  $("#more").textContent = `Показать ещё ${Math.min(12, items.length - lim)}`;
}
$("#wtabs").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; tab = b.dataset.k; lim = 12;
  $$("#wtabs button").forEach(x => x.classList.toggle("on", x === b)); renderGal();
});
$("#more").addEventListener("click", () => { lim += 12; renderGal(); });
$("#gal").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  LIST = GAL[tab].map(([s]) => [`img/gl/${s}.jpg`, capOf()]); lbShow(+b.dataset.i); lb.showModal();
});
renderGal();

/* ---------- burger ---------- */
const nav = $(".nav"), burger = $(".burger");
burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* ---------- form ---------- */
const what = $("#what");
what.innerHTML = ["Помогите выбрать", ...CAT.map(c => c.t)].map(x => `<option>${x}</option>`).join("");
$("#filling").innerHTML = ["Помогите выбрать", ...FIL.map(f => f[0])].map(x => `<option>${x}</option>`).join("");
function setWhat(t) { what.value = t; }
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
  const details = ["Макет jem-bylochka", "что: " + f.what.value, f.when.value.trim() && "когда: " + f.when.value.trim(), f.weight.value.trim() && "вес: " + f.weight.value.trim(), "начинка: " + f.filling.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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
const fabTick = () => { const o = $("#order").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 900 && o.top > innerHeight * .6); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();
