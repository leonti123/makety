const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rub = n => n.toLocaleString("ru-RU").replace(/[\s  ]/g, " ") + " ₽";
const im = k => `img/${k}.webp`;

/* tulip field along section edges */
const COL = ["#d3156b", "#fff", "#6a3fc4", "#ff7a3d", "#f7a3c8", "#d3156b", "#b98bf0", "#fff", "#e8306f"];
$$(".field").forEach((f, fi) => {
  const n = 64; let h = "";
  for (let i = 0; i < n; i++) {
    const s = [1, .78, .92, .7, .86][i % 5], c0 = COL[(i * 4 + (i % 3)) % COL.length], c = fi === 1 && c0 === "#fff" || fi === 2 && (c0 === "#d3156b" || c0 === "#e8306f") ? "#ffcc2e" : c0;
    h += `<svg style="color:${c};height:${s * 100}%;transform:rotate(${[-5, 3, -2, 6, 0, -4][i % 6]}deg)" viewBox="0 0 60 120"><use href="#tul"/></svg>`;
  }
  f.innerHTML = h;
});

/* catalogue */
const CARD = "Открытка в подарок, напишите для кого букет.";
const C = [
 {c:"tul", n:"Тюльпаны XS", p:1300, s:"шапка 16–18 см", i:["m7932894_0","m7932894_1","m7932894_2","m7932894_3"], d:["Нежные тюльпаны, гамма на ваш выбор.","Можно собрать такой же букет с другими цветами."]},
 {c:"tul", n:"Тюльпаны S", p:1800, s:"шапка 20–25 см", i:["m8300428_0","m8300428_1","m8300428_2","w2397_0"], d:["Тюльпаны из зефира, гамма на ваш выбор."]},
 {c:"tul", n:"Тюльпаны M", p:2300, s:"шапка 23–27 см", hit:"Любимый размер", i:["m8888358_0","m8888358_1","w2453_0"], d:["Тюльпаны из зефира, гамма на ваш выбор."]},
 {c:"tul", n:"Тюльпаны L", p:2600, s:"шапка 25–28 см", i:["m7581497_3","m7581497_0","m7581497_1","w2407_1"], d:["Большой букет тюльпанов из зефира."]},
 {c:"tul", n:"Тюльпаны XL", p:3300, s:"шапка 30–35 см", i:["m7099141_1","m7099141_2","m7099141_3","w2444_1"], d:["Самый пышный букет тюльпанов, такой заказывают на юбилей и свадьбу."]},
 {c:"buk", n:"Букет S", p:2200, s:"шапка 20–25 см", i:["m6245996_0","m6245996_1","m6245996_2","m6245996_3"], d:["Розы, хризантемы и мелкие цветы из зефира."]},
 {c:"buk", n:"Букет M", p:2500, s:"шапка 25–30 см", hit:"Часто берут", i:["m7098746_1","m7098746_2","m7098746_0"], d:["Букет из разных зефирных цветов."]},
 {c:"buk", n:"Букет L", p:3000, s:"шапка 27–32 см", i:["m7192007_1","m7192007_0","m7192007_3","m7192007_4"], d:["Лилии, розы, гортензии и хризантемы из зефира."]},
 {c:"buk", n:"Букет XL", p:4000, s:"шапка 30–35 см", i:["m7098781_4","m7098781_0","m7098781_1"], d:["Большой букет из разных цветов."]},
 {c:"buk", n:"Букет XL с широким основанием", p:4300, s:"30–35 см по основанию", i:["m8232525_0","m8232525_1","m8232525_3"], d:["Размер считается по диаметру основания, сам букет получается ещё пышнее."]},
 {c:"buk", n:"Букет XXL", p:5300, s:"шапка 38–40 см", hit:"Самый большой", i:["m7938278_0","m7938278_3","m7938278_4"], d:["Букет, с которым фотографируются все гости."]},
 {c:"buk", n:"Пионы M", p:2800, s:"шапка 27–30 см", i:["m9787673_0","m9787673_1","m9787673_4"], d:["Пышные пионы, гамма может быть любой."]},
 {c:"buk", n:"Пионы L", p:3500, s:"шапка 30–35 см", i:["m8888640_0","m8888640_2","m8888640_3"], d:["Пышные пионы, расцветка на ваш выбор."]},
 {c:"buk", n:"Хризантемы M", p:2800, s:"шапка 25–28 см", i:["m8381682_4","m8381682_1","m8381682_3","m8381682_0"], d:["Игольчатые хризантемы, гамма на ваш выбор."]},
 {c:"buk", n:"Садовые цветы L", p:3500, s:"шапка 30–35 см", i:["m9787683_1","m9787683_2","m9787683_4"], d:["Цинии, люпины и пионы из зефира."]},
 {c:"buk", n:"Розы XS", p:1500, s:"шапка 18–20 см", i:["m8381643_0","m8381643_1"], d:["Небольшой букет роз. Можно собрать с другими цветами."]},
 {c:"buk", n:"Букет с мишкой", p:3500, s:"27–30 см", i:["m8729451_3","m8729451_0"], d:["Зефирные цветы и мишка. Гамма и цветы любые."], v:[["27–30 см",3500],["35–40 см",4000]]},
 {c:"buk", n:"Букет-валентинка", p:2400, from:1, s:"сердце, основание 20 см", i:["m7539878_1","m7539878_0"], d:["Букет в виде сердца. Готовый букет больше основания."], v:[["С тюльпанами",2400],["С розами",2800]]},
 {c:"buk", n:"Мужской букет M", p:2500, s:"шапка 25–28 см", i:["m7367814_0","m7367814_1"], d:["Композиция, которую не стыдно подарить мужчине."]},
 {c:"box", n:"Шляпная коробка 18 см", p:1500, from:1, s:"тюльпаны или другие цветы", i:["m7641769_0","m7641769_2","m7641769_4"], d:["Букет в коробке с прозрачной крышкой и бантом."], v:[["С тюльпанами",1500],["С другими цветами",1800]]},
 {c:"box", n:"Шляпная коробка 21 см", p:1900, from:1, s:"тюльпаны или другие цветы", i:["m7231267_0","m7231267_3","m7231267_4"], d:["Любой понравившийся букет можно собрать в коробке."], v:[["С тюльпанами",1900],["С другими цветами",2300]]},
 {c:"box", n:"Шляпная коробка 25 см", p:2600, from:1, s:"тюльпаны или другие цветы", i:["m8888322_0","m8888322_2","m8888322_3"], d:["Большая коробка с прозрачной крышкой."], v:[["С тюльпанами",2600],["С другими цветами",3000]]},
 {c:"box", n:"Коробка 30 см или сердце", p:3500, from:1, s:"круглая или сердце", i:["m10959117_1","m10959117_0","m10959117_3"], d:["Самая большая коробка: круглая или в виде сердца."], v:[["Круглая, тюльпаны",3500],["Круглая, другие цветы",4000],["Сердце, тюльпаны",3700],["Сердце, другие цветы",4200]]},
 {c:"box", n:"Тюльпаны в коробке", p:1000, from:1, s:"16×16 или 22×8 см", hit:"Удобно на команду", i:["m12244481_0","m12244481_1","m12244481_4","w2462_4"], d:["Тюльпаны в квадратной или длинной коробке."], v:[["16×16 см",1000],["16×16, от 3 шт",950],["16×16, от 5 шт",900],["22×8 см",1300],["22×8, от 3 шт",1200]]},
 {c:"box", n:"Маленькая коробочка", p:450, s:"18,5×6 или 10×10×10 см", i:["m8911878_2","m8911878_0","m8911878_3"], d:["Небольшая композиция с тюльпанами. В обычные дни от 3 штук, перед праздниками от одной."], v:[["1 шт",450],["от 5 шт",430],["от 10 шт",400]]},
 {c:"box", n:"Цветок в колбе", p:350, s:"колба 9 см, от 5 шт", i:["m6245511_1","m6245511_0","m6245511_3"], d:["Один зефирный цветок под прозрачным куполом. От 5 штук или любое количество к букету, расцветка любая."], v:[["от 5 шт",350],["больше 10 шт",330]]},
 {c:"box", n:"Коробочка с зефиром", p:300, from:1, s:"от 8 половинок", i:["m7247498_0","m7247498_1","m7247498_3"], d:["Зефирные завитки. Вкусы и наличие коробок уточняйте, на большой заказ дополнительная скидка."], v:[["12×20 см, 8 половинок",300],["20×20 см, 16 половинок",600],["26×26 см, 25 половинок",900],["19×19 см, 32 половинки",1200]]},
 {c:"box", n:"Грибы с ёжиком", p:1500, s:"коробка 16×16×10 см", hit:"Детям", i:["m8381768_2","m8381768_0","m8381768_1"], d:["Ёжики и грибочки из зефира в коробке. Расцветки коробок по наличию."]},
 {c:"bas", n:"Букет в цилиндре 12 см", p:1800, from:1, s:"шапка 18–20 см", i:["m7935872_3","m7935872_4","m7935872_0"], d:["Букет в шляпном цилиндре."], v:[["С тюльпанами",1800],["Ассорти",2500]]},
 {c:"bas", n:"Букет в цилиндре 18 см", p:2800, from:1, s:"шапка 20–23 см", i:["m10959129_2","m10959129_0","m10959129_3"], d:["Объёмная шапка, гамма на ваш выбор."], v:[["С тюльпанами",2800],["Ассорти",3500]]},
 {c:"bas", n:"Букет в цилиндре 21 см", p:3500, from:1, s:"шапка 25 см", i:["m10959119_0","m10959119_1"], d:["Объёмная шапка, гамма на ваш выбор."], v:[["С тюльпанами",3500],["Ассорти",4500]]},
 {c:"bas", n:"Цветы в корзине", p:2200, from:1, s:"тюльпаны, герберы, пионы", i:["m10959187_3","m10959187_1","m10959187_2","m10959187_4"], d:["Цена зависит от корзины и цветов, наличие корзин уточняйте."]},
 {c:"bas", n:"Корзина с розами", p:8000, s:"диаметр 38 см", i:["m7584278_0","m7584278_1"], d:["Большая корзина красных роз из зефира."]},
 {c:"bas", n:"Грибы в корзине", p:2500, from:1, s:"какао на шляпках", hit:"Мужчинам", i:["m8017128_1","m8017128_3","m8017128_0"], d:["Грибы из зефира с какао. Цена зависит от размера корзины."]},
 {c:"bas", n:"Фрукты из зефира", p:0, s:"коробка-сумочка или корзина", i:["w2417_1","w2437_1","w2417_3"], d:["Зефирные бананы, яблоки и ягоды. Цену назову под ваш размер."]},
 {c:"bas", n:"Композиция Premium", p:2000, from:1, s:"рояль, кукла, ваша идея", i:["m10959193_3","m10959193_0","m10959193_2"], d:["Ваша фантазия, моё исполнение. Цена индивидуальная, заказ минимум за 7 дней."]},
];
const TABS = [["all","Все"],["tul","Тюльпаны"],["buk","Букеты"],["box","В коробке"],["bas","Корзины и цилиндры"]];
const price = c => c.p ? (c.from ? "от " : "") + rub(c.p) : "по запросу";
let tab = "all", all = false;
$("#tabs").innerHTML = TABS.map(([k, n]) => `<button type="button" data-t="${k}" aria-pressed="${k === tab}">${n}<i>${k === "all" ? C.length : C.filter(c => c.c === k).length}</i></button>`).join("");
const MIX = [2,6,19,11,31,27,10,4,13,23,33,22];
function draw(){
  const list = tab === "all" ? [...MIX.map(i => C[i]), ...C.filter((_, i) => !MIX.includes(i))] : C.filter(c => c.c === tab);
  const vis = all ? list : list.slice(0, 12);
  $("#grid").innerHTML = vis.map(c => { const i = C.indexOf(c); return `<article class="card"><button class="pic" type="button" data-o="${i}" aria-label="Подробнее: ${c.n}"><img src="${im(c.i[0])}" alt="${c.n} из зефира" loading="lazy">${c.hit ? `<span class="tag">${c.hit}</span>` : ""}</button><div class="cb"><h3>${c.n}</h3><p>${c.s}</p><div class="cf"><b>${price(c)}</b><button type="button" data-b="${i}">Заказать</button></div></div></article>`; }).join("");
  $("#more").hidden = all || list.length <= 12;
  $("#more").textContent = `Показать ещё ${list.length - 12}`;
}
draw();
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; tab = b.dataset.t; all = false; $$("#tabs button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
$("#more").addEventListener("click", () => { all = true; draw(); });
$("#grid").addEventListener("click", e => {
  const o = e.target.closest("[data-o]"), b = e.target.closest("[data-b]");
  if (b) return fill(C[+b.dataset.b].n);
  if (o) openDlg(C[+o.dataset.o]);
});
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
function fill(kind, com){
  if (kind) $("#f-kind").value = kind;
  if (com) { const t = $("#f-com"); t.value = com; }
  $("#zakaz").scrollIntoView({behavior: calm ? "auto" : "smooth"});
}
document.addEventListener("click", e => { const b = e.target.closest("[data-order]"); if (b) fill(b.dataset.order); });

/* dialog */
const dlg = $("#dlg");
function openDlg(c){
  const show = n => { $("#dImg").src = im(c.i[n]); $("#dImg").alt = c.n; $$("#dThumbs button").forEach((b, k) => b.setAttribute("aria-current", k === n)); };
  $("#dName").textContent = c.n;
  $("#dPrices").innerHTML = c.v ? c.v.map(([n, p]) => `<span>${n}<b>${rub(p)}</b></span>`).join("") : c.p !== undefined ? `<span>${c.s}<b>${price(c)}</b></span>` : "";
  $("#dDesc").innerHTML = c.d.map(x => `<p>${x}</p>`).join("") + (c.c ? `<p>${CARD} Композиция и упаковка могут немного отличаться от фото.</p>` : "");
  $("#dThumbs").innerHTML = c.i.length > 1 ? c.i.map((k, n) => `<button type="button" aria-label="Фото ${n + 1}"><img src="${im(k)}" alt=""></button>`).join("") : "";
  $$("#dThumbs button").forEach((b, k) => b.addEventListener("click", () => show(k)));
  show(0);
  $("#dOrder").onclick = e => { e.preventDefault(); dlg.close(); fill(c.ord || c.n); };
  dlg.showModal();
}
$(".dlg-x").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

/* bouquet to scale: stage is 50 cm wide */
const S = {
  "Тюльпаны":[["XS",16,18,1300,"c-w2397_0"],["S",20,25,1800,"c-b84"],["M",23,27,2300,"c-b114"],["L",25,28,2600,"c-m10959119_1"],["XL",30,35,3300,"c-m7099141_3"]],
  "Разные цветы":[["S",20,25,2200,"c-b59"],["M",25,30,2500,"c-b54"],["L",27,32,3000,"c-b33"],["XL",30,35,4000,"c-b34"],["XXL",38,40,5300,"c-b108"]],
  "Пионы":[["M",27,30,2800,"c-m9787673_4"],["L",30,35,3500,"c-m8888640_0"]],
  "Розы":[["XS",18,20,1500,"c-m7935872_3"]],
  "Хризантемы":[["M",25,28,2800,"c-m8381682_4"]],
};
let kind = "Тюльпаны", size = 3;
$("#sKind").innerHTML = Object.keys(S).map(k => `<button type="button" data-k="${k}">${k}</button>`).join("");
function drawSize(){
  const list = S[kind]; if (size >= list.length) size = list.length - 1;
  const [l, a, b, p, pic] = list[size], d = (a + b) / 2;
  $$("#sKind button").forEach(x => x.setAttribute("aria-pressed", x.dataset.k === kind));
  $("#sSize").innerHTML = list.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === size}"><b>${x[0]}</b><small>${x[1]}–${x[2]} см</small></button>`).join("");
  $("#stage").style.setProperty("--d", d);
  $("#sImg").src = im(pic);
  $("#sDim").textContent = `${a}–${b} см`;
  $("#sName").textContent = `${kind}, ${l}`;
  const plate = d < 24 ? "меньше обеденной тарелки" : d <= 28 ? "с обеденную тарелку" : d < 36 ? "больше обеденной тарелки" : "в полтора раза больше тарелки";
  $("#sNote").textContent = `Шапка ${a}–${b} см, ${plate}`;
  $("#sPrice").textContent = rub(p);
  $("#sOrder").onclick = e => { e.preventDefault(); fill(`${kind} ${l}, ${a}–${b} см, ${rub(p)}`); };
}
$("#sKind").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; kind = b.dataset.k; drawSize(); });
$("#sSize").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; size = +b.dataset.i; drawSize(); });
drawSize();

/* garden */
const FL = [["tulip","Тюльпан"],["rose","Роза"],["peony","Пион"],["chrys","Хризантема"],["gerbera","Гербера"],["lily","Лилия"],["sunflower","Подсолнух"],["anemone","Ранункулюс"],["hydra","Гортензия"],["zinnia","Циния"],["mush","Грибы"],["hedge","Ёжик"]];
const GM = [["Нежная","#f8c6d8","#fff","#d9c8f5"],["Яркая","#e0187a","#ffb800","#6a3fc4"],["Солнечная","#ffcc2e","#ff8a3d","#fff0b8"],["Сиреневая","#6a3fc4","#b98bf0","#eee2ff"],["Красная","#b5122b","#e8306f","#fff"],["Белая с зеленью","#fff","#dfeccf","#3f8f55"]];
const pf = new Set(); let gm = "";
$("#flGrid").innerHTML = FL.map(([k, n]) => `<button type="button" class="flw" data-n="${n}" aria-pressed="false"><span><img src="img/f-${k}.webp" alt="" loading="lazy"></span>${n}</button>`).join("");
$("#gam").innerHTML = GM.map(([n, ...c]) => `<button type="button" data-g="${n}" aria-pressed="false"><i>${c.map(x => `<em style="background:${x}"></em>`).join("")}</i>${n}</button>`).join("");
const wish = () => [pf.size ? [...pf].map(x => x.toLowerCase()).join(", ") : "", gm ? `гамма ${gm.toLowerCase()}` : ""].filter(Boolean).join("; ");
function drawG(){ $("#gText").textContent = wish() ? "Выбрано: " + wish() : "Пока ничего не выбрано"; }
$("#flGrid").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const n = b.dataset.n; pf.has(n) ? pf.delete(n) : pf.add(n); b.setAttribute("aria-pressed", pf.has(n)); drawG(); });
$("#gam").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; gm = gm === b.dataset.g ? "" : b.dataset.g; $$("#gam button").forEach(x => x.setAttribute("aria-pressed", x.dataset.g === gm)); drawG(); });
$("#gOrder").addEventListener("click", e => { e.preventDefault(); fill("", wish() ? "Хочу в букет: " + wish() : ""); });

/* small gifts: price steps */
const K = [
  {n:"Коробочка 18,5×6", min:3, t:[[1,450],[5,430],[10,400]]},
  {n:"Цветок в колбе", min:5, t:[[1,350],[11,330]]},
  {n:"Коробка 16×16", min:1, t:[[1,1000],[3,950],[5,900]]},
  {n:"Коробка 22×8", min:1, t:[[1,1300],[3,1200]]},
];
let ki = 0, kq = 10;
$("#kOpt").innerHTML = K.map((k, i) => `<button type="button" data-i="${i}">${k.n}</button>`).join("");
function drawK(){
  const k = K[ki]; kq = Math.max(k.min, Math.min(60, kq));
  const each = k.t.filter(x => kq >= x[0]).pop()[1];
  $("#kQty").textContent = kq; $("#kTotal").textContent = rub(each * kq);
  $("#kEach").textContent = `по ${rub(each)} за штуку` + (k.min > 1 ? `, заказ от ${k.min} шт` : "");
  $$("#kOpt button").forEach((b, i) => b.setAttribute("aria-pressed", i === ki));
  $("#kMinus").disabled = kq <= k.min;
}
$("#kOpt").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; ki = +b.dataset.i; drawK(); });
$("#kMinus").addEventListener("click", () => { kq--; drawK(); });
$("#kPlus").addEventListener("click", () => { kq++; drawK(); });
$("#kOrder").addEventListener("click", e => { e.preventDefault(); fill(`${K[ki].n}, ${kq} шт, ${$("#kTotal").textContent}`); });
drawK();

/* fillings: layers colours, from bottom to top */
const F = {t:[
 ["Молочная девочка","Нежные молочные коржи и крем пломбир",["#f3d79b","#fffdf6"]],
 ["Морковный","Коржи с грецким орехом, томлёной грушей и нотками апельсина, сливочный крем-чиз",["#c9782f","#fff6e4"]],
 ["Бабл гам","Клубничные коржи, клубничный и банановый муссы, крем с маскарпоне",["#f39ab5","#ffe9a8"]],
 ["Молочный ломтик","Шоколадные коржи и пропитка, ванильный и шоколадный мусс, крем-чиз",["#4a2716","#fff8ee"]],
 ["Сникерс","Шоколадные коржи, шоколадный крем-чиз, домашняя карамель, арахис и нуга",["#4a2716","#d08a3a"]],
 ["Ферреро","Шоколадно-ореховые коржи, ганаш и хрустящий слой",["#5d331d","#a8703f"]],
 ["Клубничный милкшейк","Классический бисквит, сливочный крем и яркое клубничное конфи",["#f3d79b","#e8355f"]],
 ["Медовый","Карамельно-медовые коржи, сметанно-сливочный или заварной крем",["#cf8a35","#fff3d6"]],
 ["Тирамису","Ванильный шифоновый бисквит, кофейная пропитка, шоколадно-кофейная карамель, маскарпоне",["#ecd3a4","#6b4226"]],
],b:[
 ["Клубника-ваниль","Ванильный бисквит, клубника, ганаш на белом шоколаде, крем-чиз",["#f3d79b","#e8355f"]],
 ["Вишня-шоколад","Шоколадный бисквит, вишня, ганаш на молочном шоколаде, крем-чиз",["#4a2716","#a3123a"]],
 ["Цитрусовый","Цитрусовый бисквит, лимонный курд, лимонный крем-чиз",["#f5dd8a","#ffd21f"]],
 ["Сникерс","Шоколадный бисквит, карамель, арахис, арахисовый крем-чиз",["#4a2716","#d08a3a"]],
]};
function drawF(k){ $("#fill").innerHTML = F[k].map(([n, d, [a, b]]) => `<div class="fi"><svg viewBox="0 0 64 56" aria-hidden="true"><path d="M4 18L46 4l14 10v30L12 54 4 44z" fill="${a}"/><path d="M4 25l8 9 48-9v6l-48 9-8-9zM4 36l8 9 48-9v5l-48 9-8-9z" fill="${b}"/><path d="M4 18L46 4l14 10-48 12z" fill="#fff" stroke="#e8d9ee"/></svg><p><b>${n}</b>${d}</p></div>`).join(""); }
drawF("t");
$$(".fill-tabs button").forEach(b => b.addEventListener("click", () => { $$(".fill-tabs button").forEach(x => x.setAttribute("aria-pressed", x === b)); drawF(b.dataset.f); }));

/* cake gallery */
const G = [["d29","Сундук с монетами"],["t50","Корзина с герберами"],["w2457_0","Котик, морковный торт, 3 кг"],["d14","Кастрюля пельменей"],["w2425_0","Торт с короной, сникерс, 2,4 кг"],["d36","Бургер"],["t92","Торт с кактусами"],["w2345_1","Пчела Жужа, ягодный микс, 3 кг"],["t100","Торт с ягодами для выпускного"],["d39","Сова"],["w2306_0","Фиалка в горшочке"],["d58","Торт-сковорода"],
 ["w2454_0","Слонёнок, шоколад с орехами, 3 кг"],["t84","Клубничный торт"],["d42","Сумочка на цепочке"],["t42","Торт с розами"],["d15","Рюкзак футболиста"],["t112","Цветочный торт"],["t108","Торт с клавишами"],["d47","Рыба на удочке"],["v22","Бенто с лавандой"],["v24","Бенто с котиком"],["d0","Чемодан с деньгами"],["w2309_0","Торт с пионами"]];
let gAll = false;
function drawGal(){ $("#gal").innerHTML = (gAll ? G : G.slice(0, 12)).map(([k, n]) => `<button type="button" data-k="${k}" data-n="${n}"><img src="${im(k)}" alt="${n}" loading="lazy"><span>${n}</span></button>`).join(""); $("#galMore").hidden = gAll; }
drawGal();
$("#galMore").addEventListener("click", () => { gAll = true; drawGal(); });
$("#gal").addEventListener("click", e => { const b = e.target.closest("button"); if (b) openDlg({n: b.dataset.n, i: [b.dataset.k], d: ["Хотите похожий торт? Напишите дату, вес и что изменить."], ord: "Торт как на фото: " + b.dataset.n}); });

/* reviews */
const R = [
 ["Огромное спасибо за Ваш невероятный букет! На нашем празднике он стал не только украшением, с которым все фотографировались, но ещё и вкусным угощением к концу вечера!","Анна","Авито"],
 ["Букет просто ЧУДО! Невероятная детализация каждого лепестка, мама и все гости в восторге.","Катерина","Авито"],
 ["Отличный букет, для подарка самое то. Обычным букетом уже никого не удивишь, а тут и красиво, и вкусно. Я обратилась за 2 дня, и она всё сделала в срок.","Дина","Авито"],
 ["Мы с детьми только открыли коробку, аромат вкусноты сразу напал на нас. Даже папу не дождались с работы, разрезали торт. В оформлении Айгуль учла все пожелания.","Анна Солдатова","ВКонтакте"],
 ["Каждый раз получаю только хорошие эмоции от заказов. Скорость ответа и приготовления, красиво, вкусно, удобно упаковано. Каждый раз рекомендую только её.","Дина Мальвина","ВКонтакте"],
 ["Имениннице и гостям букет очень понравился. Тут же и был съеден, оказался столь же вкусен, сколь красив.","Из переписки",""],
 ["Такой шикарный букет! Заказывали на свадьбу, всем пришлось объяснять, что цветы не настоящие.","Анна Волчкова","Авито"],
 ["Маме очень понравился подарок. Умеренное количество сахара оказалось шикарным бонусом, уже несколько человек попросили ссылку на ваш аккаунт.","Из переписки",""],
 ["Замечательный продавец, учла всё, что хотели. Айгуль мастер своего дела, не каждому дано так творить.","Айгуль","Авито"],
];
$("#rev").innerHTML = R.map(([t, n, s]) => `<figure><blockquote>${t}</blockquote><figcaption><b>${n}</b>${s}</figcaption></figure>`).join("");

/* floating CTA */
const fc = $(".float-cta"), seen = new Set([0]);
const io = new IntersectionObserver(es => { es.forEach(x => x.isIntersecting ? seen.add(x.target) : seen.delete(x.target)); seen.delete(0); fc.classList.toggle("hide", seen.size > 0); }, {threshold: .05});
[$("#zakaz"), $(".hero"), $(".foot")].forEach(x => io.observe(x));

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
  const details = ["Макет gayanova-desserts", f.kind.value.trim(), f.when.value.trim() && "когда: " + f.when.value.trim(), f.how.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});
