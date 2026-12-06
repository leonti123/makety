const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const form = $("#form");

/* ---------- mobile menu ---------- */
const burger = $(".burger"), mnav = $("#mnav");
burger.addEventListener("click", () => { const o = mnav.hidden; mnav.hidden = !o; burger.setAttribute("aria-expanded", o); });
mnav.addEventListener("click", e => { if (e.target.closest("a")) { mnav.hidden = true; burger.setAttribute("aria-expanded", "false"); } });

/* ---------- order helper ---------- */
function toOrder({what, fill, comment} = {}) {
  const f = form.elements;
  if (what) { const o = [...f.what.options].find(o => o.text === what); if (o) f.what.value = o.text; }
  if (fill) f.fill.value = fill;
  if (comment && !f.comment.value) f.comment.value = comment;
  $("#order").scrollIntoView({behavior: reduce ? "auto" : "smooth"});
  setTimeout(() => f.name.focus({preventScroll: true}), 650);
}

/* ---------- catalog ---------- */
const whatFor = c => c.tab === "pp" ? "ПП-десерт без сахара" : c.tab === "gifts" ? "Подарочный набор" : /Бенто/.test(c.name) ? "Бенто-торт" : /шар/.test(c.name) ? "Торт-шар с сюрпризом" : c.tab === "small" ? "Капкейки, трайфлы, пирожные" : "Торт";
function renderCards(tab) {
  $("#cards").innerHTML = CATALOG.map((c, i) => c.tab !== tab ? "" :
    `<li class="card" data-i="${i}">${/шар/.test(c.name) ? '<span class="card__tag">с сюрпризом</span>' : c.tab === "pp" ? '<span class="card__tag">без сахара</span>' : ""}<img src="img/${c.img}.jpg" alt="${esc(c.name)}" loading="lazy" width="800" height="860"><div class="card__b"><h3>${esc(c.name)}</h3><div class="card__p"><b>${esc(c.price)}</b><button type="button" aria-label="Подробнее: ${esc(c.name)}">Подробнее</button></div></div></li>`).join("");
}
renderCards("cakes");
$$(".tabs button").forEach(b => b.addEventListener("click", () => {
  $$(".tabs button").forEach(x => x.setAttribute("aria-selected", x === b)); renderCards(b.dataset.tab);
}));
const dlg = $("#dlg"); let cur = null;
$("#cards").addEventListener("click", e => {
  const li = e.target.closest(".card"); if (!li) return;
  cur = CATALOG[li.dataset.i];
  $("#dlgImg").src = `img/${cur.img}.jpg`; $("#dlgImg").alt = cur.name;
  $("#dlgT").textContent = cur.name; $("#dlgP").textContent = cur.price; $("#dlgD").textContent = cur.text;
  dlg.showModal();
});
$("#dlgOrder").addEventListener("click", () => { dlg.close(); toOrder({what: whatFor(cur), comment: cur.name + ". "}); });
$$("dialog").forEach(d => {
  d.querySelector(".dlg__x").addEventListener("click", () => d.close());
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
});

/* ---------- fillings ---------- */
const price = f => f.kg ? rub(f.kg) + " за кг" : "цена у Анны";
$("#fFill").insertAdjacentHTML("beforeend", FILLINGS.map(f => `<option>${esc(f.name)}</option>`).join(""));
$("#slices").innerHTML = FILLINGS.map(f => `<li class="slice" data-kind="${f.kind}">${f.hit ? '<span class="hit">любимая</span>' : ""}<img src="img/${f.img}.jpg" alt="Срез торта: ${esc(f.name)}" loading="lazy" width="700" height="700"><div class="slice__b"><h3>${esc(f.name)}</h3><p>${esc(f.text)}</p><div class="slice__f"><b class="${f.kg ? "" : "ask"}">${price(f)}</b><button type="button" data-fill="${esc(f.name)}">Выбрать</button></div></div></li>`).join("");
$("#slices").addEventListener("click", e => {
  const b = e.target.closest("[data-fill]"); if (!b) return;
  form.elements.fill.value = b.dataset.fill;
  $$("#slices [data-fill]").forEach(x => { x.classList.toggle("on", x === b); x.textContent = x === b ? "В заявке" : "Выбрать"; });
});
$$("#fills .filter button").forEach(b => b.addEventListener("click", () => {
  $$("#fills .filter button").forEach(x => x.setAttribute("aria-pressed", x === b));
  $$("#slices .slice").forEach(li => li.hidden = b.dataset.kind !== "all" && li.dataset.kind !== b.dataset.kind);
  if (b.dataset.kind !== "all") { $("#slices").classList.remove("cut"); $("#allFills").parentNode.hidden = true; }
}));

$("#allFills").addEventListener("click", e => { $("#slices").classList.remove("cut"); e.target.parentNode.hidden = true; });

/* ---------- chocolate ball ---------- */
const stage = $("#stage"), hit = $("#hit"), hint = $("#hitHint"), prize = $("#prize");
let hits = 0, last = null;
function pick() {
  const t = document.querySelector('input[name="taste"]:checked').value;
  const pool = FILLINGS.filter(f => (t === "all" || f.kind === t) && f !== last);
  return last = pool[Math.floor(Math.random() * pool.length)];
}
function showPrize() {
  const f = pick();
  $("#prizeImg").src = `img/${f.img}.jpg`; $("#prizeImg").alt = "Срез: " + f.name;
  $("#prizeName").textContent = f.name; $("#prizeText").textContent = f.text; $("#prizePrice").textContent = f.kg ? rub(f.kg) + " за килограмм" : "Цену подскажет Анна";
  prize.hidden = false; requestAnimationFrame(() => stage.classList.add("open"));
  hit.textContent = "Собрать шар заново"; hint.textContent = "Внутри: " + f.name + ".";
}
hit.addEventListener("click", () => {
  if (stage.classList.contains("open")) { reset(); return; }
  hits++;
  stage.classList.add("swing", "shake", "h" + Math.min(hits, 3));
  setTimeout(() => stage.classList.remove("swing", "shake"), 330);
  if (hits < 3) { hint.textContent = hits === 1 ? "Ещё два удара." : "Последний удар!"; }
  else setTimeout(showPrize, reduce ? 0 : 380);
});
function reset() {
  hits = 0; stage.className = "stage"; prize.hidden = true;
  hit.textContent = "Ударить молоточком"; hint.textContent = "Нужно три удара.";
}
$("#again").addEventListener("click", () => { stage.classList.remove("open"); setTimeout(() => { prize.hidden = true; showPrize(); }, reduce ? 0 : 250); });
$("#prizeTake").addEventListener("click", () => toOrder({fill: last.name}));
$$('input[name="taste"]').forEach(r => r.addEventListener("change", () => { if (stage.classList.contains("open")) reset(); }));

/* ---------- gallery ---------- */
const SHOW = 12; let occ = "all", shown = SHOW;
$("#arches").innerHTML = GALLERY.map(([img, o, cap]) => `<li data-occ="${o}"><button class="arch" type="button" data-img="${img}" data-cap="${esc(cap)}"><img src="img/${img}.jpg" alt="${esc(cap)}" loading="lazy" width="600" height="800"><span>${esc(cap)}</span></button></li>`).join("");
function paintGallery() {
  let n = 0;
  $$("#arches li").forEach(li => { const ok = occ === "all" || li.dataset.occ === occ; li.hidden = !ok || ++n > shown; });
  const total = $$("#arches li").filter(li => occ === "all" || li.dataset.occ === occ).length;
  $("#moreWorks").hidden = shown >= total;
}
paintGallery();
$("#moreWorks").addEventListener("click", () => { shown += SHOW; paintGallery(); });
$$("#works .filter button").forEach(b => b.addEventListener("click", () => {
  $$("#works .filter button").forEach(x => x.setAttribute("aria-pressed", x === b)); occ = b.dataset.occ; shown = SHOW; paintGallery();
}));
const lb = $("#lb");
$("#arches").addEventListener("click", e => {
  const b = e.target.closest(".arch"); if (!b) return;
  $("#lbImg").src = `img/${b.dataset.img}.jpg`; $("#lbImg").alt = b.dataset.cap; $("#lbCap").textContent = b.dataset.cap; lb.showModal();
});

/* ---------- reviews ---------- */
$("#allRevs").addEventListener("click", e => { $("#revs").classList.remove("cut"); e.target.parentNode.hidden = true; });
$("#revs").innerHTML = REVIEWS.map(r => `<blockquote class="rv"><span class="stars" aria-label="5 из 5">★★★★★</span><p>${esc(r.text)}</p><footer><b>${esc(r.who)}</b><span>${esc(r.src)}</span></footer></blockquote>`).join("");

/* ---------- date min ---------- */
const d2 = new Date(); d2.setDate(d2.getDate() + 2);
$("#fWhen").min = d2.toISOString().slice(0, 10);

/* ---------- lead form ---------- */
const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const sent = $("#sent"), failed = $("#failed"), sendBtn = form.querySelector('[type="submit"]');
form.addEventListener("input", e => { if (e.target.setCustomValidity) e.target.setCustomValidity(""); sent.hidden = failed.hidden = true; });
form.addEventListener("submit", async e => {
  e.preventDefault(); if (sendBtn.disabled) return;
  const f = form.elements;
  if (f.name.value.trim().length < 2) f.name.setCustomValidity("Укажите имя.");
  if (!/^(?:[78]\d{10}|\d{10})$/.test(f.phone.value.replace(/\D/g, ""))) f.phone.setCustomValidity("Проверьте номер телефона.");
  if (!form.reportValidity()) return;
  const comment = f.comment.value.trim().replace(/\s*\n\s*/g, "; ");
  const details = ["Макет annushka-kirov", "что: " + f.what.value, "начинка: " + f.fill.value, "вес: " + f.weight.value,
    f.when.value && "дата: " + f.when.value.split("-").reverse().join("."), "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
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
