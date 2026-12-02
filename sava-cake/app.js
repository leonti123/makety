const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const heart = '<svg aria-hidden="true"><use href="#h"/></svg>';

/* ---------- catalog ---------- */
const CAT = [
  {id:"bento", t:"Бенто с надписью", m:"500 г, на 1–2 человека", p:"от 1 600 ₽", img:"c-nadpis", tag:"чаще всего берут",
   d:"Маленький торт в ланч-боксе: ваша надпись кремом и сердечки вручную. Идеально на годовщину, день рождения или просто так.",
   li:["Начинки: Ягодный, Сникерс, Молочная девочка, Вишня-шоколад","Надпись на русском или английском","Можно добавить капкейки в набор"]},
  {id:"bento-ris", t:"Бенто с рисунком", m:"500 г, рисунок кремом", p:"1 800 ₽", img:"c-risunok",
   d:"Рисую кремом от руки: мем, котика, персонажа или ваш эскиз. В витрине группы есть вариант с начинкой пекан-карамель.",
   li:["Пришлите картинку, перенесу на торт","Начинки как у бенто с надписью","Пекан-карамель по запросу"]},
  {id:"bento-pic", t:"Бенто с картинкой", m:"500 г, декор под тему", p:"от 1 800 ₽", img:"c-kartinka",
   d:"Тематический бенто: картинка и объёмный декор из крема. Майнкрафт, мультфильмы, игры, любимые герои.",
   li:["Тему и картинку обсудим в сообщениях","Цена зависит от сложности декора"]},
  {id:"banty", t:"Торт с бантами", m:"от 1,5 кг, на 6–8 человек", p:"от 2 900 ₽ / кг", img:"c-banty",
   d:"Винтажная обвязка из крема, атласные банты и надпись. Любимый формат на день рождения девочкам любого возраста.",
   li:["Цвет бантов на выбор","Любая начинка из одиннадцати","Надпись и сердечки входят в цену"]},
  {id:"yagody", t:"Торт с ягодами", m:"от 1,5 кг", p:"от 2 900 ₽ / кг", img:"c-yagody",
   d:"Белый крем-чиз и шапка из свежей голубики или клубники. Выглядит просто и очень по-летнему в любое время года.",
   li:["Голубика, клубника или ягодный микс","Хорошо сочетается с Ягодным и Молочной девочкой"]},
  {id:"yarus", t:"Ярусный торт", m:"от 3 кг, на юбилей", p:"от 2 900 ₽ / кг", img:"c-yarus",
   d:"Два и больше ярусов для юбилея или большого праздника. Кремовая обвязка, ягоды, топпер с надписью.",
   li:["Дизайн согласуем заранее","Бронировать лучше за 1–2 недели"]},
  {id:"foto", t:"Торт с фото", m:"от 1,5 кг, фото-топпер", p:"от 2 900 ₽ / кг", img:"c-foto",
   d:"Фото именинника на топпере и надпись кремом. Самый смешной подарок, если выбрать правильную фотографию.",
   li:["Пришлите фото в хорошем качестве","Надпись на боку или сверху"]},
  {id:"nabor", t:"Бенто и капкейки", m:"бенто + 6 капкейков", p:"от 2 750 ₽", img:"c-nabor",
   d:"Бенто с надписью и капкейки с клубникой в одной коробке. Хватит на небольшую компанию.",
   li:["Можно 4 или 6 капкейков","Надпись на бенто любая"]},
  {id:"kapkeyki", t:"Капкейки с клубникой", m:"коробка на 4 или 6 штук", p:"250 ₽ / шт", img:"c-kapkeyki",
   d:"Шоколадный капкейк, сливочная шапка и половинка свежей клубники.",
   li:["Коробка на 4 штуки 1 000 ₽","Коробка на 6 штук 1 500 ₽"]},
  {id:"degust", t:"Дегустационный сет", m:"8 вкусов по 200 г, 1,6 кг", p:"2 500 ₽", img:"c-degust", tag:"попробовать всё",
   d:"Восемь кусочков разных начинок: полноценный торт на 6–8 человек и способ выбрать любимый вкус.",
   li:["В наборе ложечка, карточка со вкусами, шкала вкуса","Чай в пакетиках и салфетки","Выдача по датам, которые объявляю в группе"]},
];
const cart = new Map();
const cat = $("#cat");
cat.innerHTML = CAT.map(c => `
  <article class="card" data-id="${c.id}" tabindex="0" aria-label="${c.t}, ${c.p}">
    ${c.tag ? `<span class="card__tag">${c.tag}</span>` : ""}
    <div class="card__img"><img src="img/${c.img}.jpg" alt="${c.t}" loading="lazy" width="700" height="900"></div>
    <div class="card__b"><h3>${c.t}</h3><span class="card__m">${c.m}</span>
      <div class="card__f"><span class="card__p">${c.p}</span><button class="add" type="button" data-add="${c.id}" aria-label="Добавить в заявку: ${c.t}">+</button></div>
    </div>
  </article>`).join("");

const dlg = $("#dlg");
function openItem(id){
  const c = CAT.find(x => x.id === id);
  $("#dlgBody").innerHTML = `<img src="img/${c.img}.jpg" alt="${c.t}">
    <div class="dlg__t"><h3>${c.t}</h3><p class="m">${c.m}</p><p class="pr">${c.p}</p><p>${c.d}</p>
    <ul>${c.li.map(x => `<li>${x}</li>`).join("")}</ul>
    <button class="btn btn--red" type="button" data-order="${c.id}">Заказать</button></div>`;
  dlg.showModal();
}
cat.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) { toggleCart(add.dataset.add); return; }
  const card = e.target.closest(".card"); if (card) openItem(card.dataset.id);
});
cat.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList.contains("card")) openItem(e.target.dataset.id); });
dlg.addEventListener("click", e => {
  const o = e.target.closest("[data-order]");
  if (o) { if (!cart.has(o.dataset.order)) toggleCart(o.dataset.order); $("#what").value = o.dataset.order; dlg.close(); $("#form-sec").scrollIntoView(); }
  else if (e.target === dlg) dlg.close();
});
function toggleCart(id){
  cart.has(id) ? cart.delete(id) : cart.set(id, 1);
  $$(`[data-add="${id}"]`).forEach(b => { b.classList.toggle("on", cart.has(id)); b.textContent = cart.has(id) ? "✓" : "+"; });
  if (cart.has(id)) $("#what").value = id;
  renderBasket();
}
function renderBasket(){
  $("#basket").hidden = !cart.size;
  $("#basketList").innerHTML = [...cart.keys()].map(id => { const c = CAT.find(x => x.id === id); return `<li>${c.t}, ${c.p}</li>`; }).join("");
}

/* ---------- inscription builder ---------- */
const OCC = {
  "Годовщина": [["1 год! Продлевать будем?",1],["Год лапка об лапку",1],["2 years of love",1],["1.5 years любимая",1],["2 года любви",1],["Ещё год терпеть друг друга",0]],
  "День рождения": [["Вааааляя уже 20",1],["С днём рождения, моя мармеладка",1],["С днём рождения, принцесса",1],["Тому, кто может всё",1],["Happy birthday",1],["25, а всё ещё милашка",0]],
  "Любимым": [["С твоим днём, моя любовь",1],["Ты моё всё",0],["Люблю тебя больше, чем торты",0],["Ты лучше всех",0]],
  "Маме": [["Мама, ты лучшая",0],["Спасибо за всё, мам",0],["Лучшей маме в мире",0],["Мамуля, с праздником",0]],
  "Учителю": [["Спасибо за ваш труд",0],["Лучшему учителю",0],["Пятёрка за терпение",0],["Спасибо, что не выгнали",0]],
  "Просто так": [["Это торт. Просто так",0],["Сегодня без диет",0],["Съешь меня полностью",0],["Ты справишься",0]],
};
const INKS = [["#d21f3c","красный"],["#232637","чёрный"],["#e77d98","розовый"],["#3d8fd6","голубой"]];
let curOcc = "Годовщина", curText = OCC[curOcc][0][0], curInk = INKS[0][0];
const occ = $("#occ"), ideas = $("#ideas"), own = $("#ownText"), txt = $("#cakeTxt");
occ.innerHTML = Object.keys(OCC).map(k => `<button class="tab" role="tab" type="button" aria-selected="${k === curOcc}">${k}</button>`).join("");
$("#ink").innerHTML = INKS.map(([c, n], i) => `<button class="sw" type="button" role="radio" aria-checked="${i === 0}" aria-label="${n}" style="background:${c}" data-ink="${c}"></button>`).join("");
function renderIdeas(){
  ideas.innerHTML = OCC[curOcc].map(([t, real]) => `<button class="idea${t === curText ? " on" : ""}" type="button" data-t="${t}" ${real ? 'title="Такую надпись я уже делал"' : ""}><span>${t}</span>${real ? heart : ""}</button>`).join("");
}
function paint(){
  txt.textContent = curText || "Ваша надпись";
  const n = (curText || "").length;
  txt.style.fontSize = n > 26 ? "clamp(24px,3.4vw,40px)" : n > 16 ? "clamp(28px,3.9vw,46px)" : "";
  txt.style.color = curInk;
}
occ.addEventListener("click", e => {
  const b = e.target.closest(".tab"); if (!b) return;
  curOcc = b.textContent; $$(".tab").forEach(x => x.setAttribute("aria-selected", x === b));
  curText = OCC[curOcc][0][0]; own.value = ""; renderIdeas(); paint();
});
ideas.addEventListener("click", e => {
  const b = e.target.closest(".idea"); if (!b) return;
  curText = b.dataset.t; own.value = ""; renderIdeas(); paint();
});
own.addEventListener("input", () => { curText = own.value.trim() || OCC[curOcc][0][0]; $$(".idea").forEach(x => x.classList.remove("on")); paint(); });
$("#ink").addEventListener("click", e => {
  const b = e.target.closest(".sw"); if (!b) return;
  curInk = b.dataset.ink; $$(".sw").forEach(x => x.setAttribute("aria-checked", x === b)); paint();
});
// piped hearts: ring near the edge, like on his cakes
const HP = [[50,7],[72,12],[88,28],[93,50],[88,72],[72,88],[50,93],[28,88],[12,72],[7,50],[12,28],[28,12],[36,26],[66,74],[24,58],[76,40]];
$("#cakeHearts").innerHTML = HP.map(([x, y], i) => `<svg style="left:${x - 2.5}%;top:${y - 2.5}%;transform:rotate(${(i * 37) % 50 - 25}deg)"><use href="#h"/></svg>`).join("");
$("#hearts").addEventListener("change", e => { $("#cakeHearts").style.display = e.target.checked ? "" : "none"; });
$("#takeIns").addEventListener("click", () => {
  if (!cart.has("bento")) toggleCart("bento");
  $("#what").value = "bento"; $("#fText").value = curText;
  const ink = INKS.find(x => x[0] === curInk)[1];
  const c = $("#form").elements.comment;
  const line = `Цвет надписи: ${ink}${$("#hearts").checked ? ", с сердечками" : ", без сердечек"}`;
  if (!c.value.includes("Цвет надписи")) c.value = (c.value ? c.value + "\n" : "") + line;
});
renderIdeas(); paint();

/* ---------- fillings ---------- */
const F = [
  ["Ягодный с клубникой","ванильный бисквит, сливочная пропитка, крем-чиз на сливках, клубничная начинка",1,["#f3e2b8","#fff6ea","#d9324a","#fff6ea","#f3e2b8"]],
  ["Сникерс","шоколадный бисквит, крем с тёмным шоколадом, шоколадная пропитка, солёная карамель, арахис",1,["#4a2a1e","#8a5a3c","#c98b45","#8a5a3c","#4a2a1e"]],
  ["Молочная девочка с вишней","коржи на сгущённом молоке, сливочно-сметанный крем, вишнёвая начинка",1,["#f4e6c8","#fffaf0","#9c1f35","#fffaf0","#f4e6c8"]],
  ["Вишня-шоколад","шоколадный бисквит, ганаш на молочном шоколаде, сливочный крем с шоколадом, вишня с цельной ягодой",1,["#3d2219","#7b4a35","#8e1630","#7b4a35","#3d2219"]],
  ["Белый сникерс","ванильный бисквит, крем с белым шоколадом, сливочная пропитка, солёная карамель, жареный арахис",0,["#f1dcae","#fffaf0","#d3954e","#fffaf0","#f1dcae"]],
  ["Манго-маракуйя","ванильный бисквит, сливочный крем, конфи манго-маракуйя",0,["#f2d99a","#fff8e8","#f5b324","#fff8e8","#f2d99a"]],
  ["Манго-малина","ванильный бисквит, конфи манго, конфи малина",0,["#f2d99a","#f5b324","#fff8e8","#c3214f","#f2d99a"]],
  ["Морковный с карамелью","пряный морковный бисквит, сливочный крем, сливочная карамель",0,["#a8682f","#fff6ea","#c58a3d","#fff6ea","#a8682f"]],
  ["Медовик","медовые коржи, сметанный крем",0,["#c88a3e","#fff4df","#c88a3e","#fff4df","#c88a3e"]],
  ["Птичье молоко","тонкий корж, нежное суфле, шоколадная помадка",0,["#3a2018","#fffaf2","#fffaf2","#e9dcc5"]],
  ["Пекан-карамель","начинка из витрины группы: бисквит, карамель, орех пекан",1,["#e8cfa0","#b8763a","#fff6ea","#b8763a","#e8cfa0"]],
];
$("#fill").innerHTML = F.map(([n, s, b, c]) => `<article class="fi"><div class="fi__s" aria-hidden="true">${c.map(x => `<i style="background:${x}"></i>`).join("")}</div>
  <h3>${n}${b ? '<span class="bt">для бенто</span>' : ""}</h3><p>${s}</p></article>`).join("") +
  `<article class="fi fi--set"><h3>Не знаете, что выбрать?</h3><p>Дегустационный сет: восемь вкусов по 200 г в одной коробке.</p><button class="btn btn--red btn--sm" type="button" data-set>Хочу сет</button></article>`;
$("[data-set]").addEventListener("click", () => openItem("degust"));
$("#filling").insertAdjacentHTML("beforeend", F.map(([n]) => `<option>${n}</option>`).join(""));
$("#what").innerHTML = CAT.map(c => `<option value="${c.id}">${c.t}</option>`).join("") + '<option value="desert">Десерты: картошка, эклеры, трайфлы</option><option value="other">Другое</option>';

/* ---------- gallery ---------- */
const G = Array.from({length: 17}, (_, i) => `g${String(i + 1).padStart(2, "0")}`);
const GA = ["Бенто 1 год! Продлевать будем?","Бенто с днём рождения, моя мармеладка","Бенто 1.5 years любимая","Бенто это торт","Бенто с днём рождения, принцесса","Бенто с твоим днём, моя любовь","Бенто с мемом на 22","Бенто 25 с кремовой обвязкой","Торт 2 года любви с бантами","Торт с розовыми бантами","Торт с клубничками","Торт с клубникой на 22","Торт Happy birthday с бантами","Торт с голубикой","Торт с цифрой 19","Шоколадный торт с крошкой","Дегустационные наборы","Бенто год лапка об лапку","Бенто Happy birthday 19"];
const gal = $("#gal");
gal.innerHTML = G.map((g, i) => `<button type="button" class="${i >= 12 ? "hid" : ""}" data-g="${g}"><img src="img/${g}.jpg" alt="${GA[i]}" loading="lazy" width="720" height="960"></button>`).join("");
$("#more").addEventListener("click", e => { $$(".gal .hid").forEach(b => b.classList.remove("hid")); e.currentTarget.remove(); });
const lb = $("#lb");
gal.addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (!b) return; $("#lbImg").src = `img/${b.dataset.g}.jpg`; $("#lbImg").alt = b.querySelector("img").alt; lb.showModal(); });
lb.addEventListener("click", e => { if (e.target === lb || e.target.id === "lbImg") lb.close(); });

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
  const whatTxt = f.what.options[f.what.selectedIndex].text;
  const order = [...cart.keys()].map(id => CAT.find(x => x.id === id).t).join("; ");
  const details = ["Макет sava-cake", "что: " + (order || whatTxt), f.when.value.trim() && "когда: " + f.when.value.trim(), f.filling.value && "начинка: " + f.filling.value, f.text.value.trim() && "надпись: " + f.text.value.trim(), "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); [...cart.keys()].forEach(toggleCart); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});
renderBasket();

/* floating order button: only after the hero, hidden near the form */
const fab = $(".fab");
const fabTick = () => { const f = $("#form-sec").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 900 && f.top > innerHeight * .6); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();
