const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const smooth = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
const rub = n => n.toLocaleString("ru-RU").replace(/ /g, " ") + " ₽";

/* tabs helper */
function tabs(box, list, onPick) {
  box.innerHTML = list.map(([k, t], i) => `<button type="button" role="tab" data-k="${k}" aria-selected="${i === 0}">${esc(t)}</button>`).join("");
  box.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    box.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x === b));
    onPick(b.dataset.k);
  });
}

/* menu */
const cards = $("#cards");
function drawCards(g) {
  cards.innerHTML = CAT.filter(c => g === "all" || c[1] === g).map(c => {
    const q = /\d/.test(c[3]) ? "" : " q";
    return `<button class="card" type="button" data-id="${c[0]}">
      <div class="card__ph"><img src="img/${c[5][0]}.jpg" alt="${esc(c[2])}" loading="lazy" width="380" height="380"></div>
      ${c[7] ? `<span class="card__tag">${esc(c[7])}</span>` : ""}
      <div class="card__b"><span class="card__t">${esc(c[2])}</span><span class="card__u">${esc(c[4])}</span><span class="card__p${q}">${esc(c[3])}</span></div>
    </button>`;
  }).join("");
}
tabs($("#tabs"), GROUPS, drawCards); drawCards("all");

/* item dialog */
const dlg = $("#dlg");
let cur = null;
cards.addEventListener("click", e => {
  const b = e.target.closest(".card"); if (!b) return;
  cur = CAT.find(c => c[0] === b.dataset.id);
  $("#dT").textContent = cur[2]; $("#dP").textContent = cur[3]; $("#dU").textContent = cur[4]; $("#dD").textContent = cur[6];
  const show = i => { $("#dImg").src = `img/${cur[5][i]}.jpg`; $("#dImg").alt = cur[2]; $("#dTh").querySelectorAll("button").forEach((x, j) => x.setAttribute("aria-current", i === j)); };
  $("#dTh").innerHTML = cur[5].length > 1 ? cur[5].map((p, i) => `<button type="button" data-i="${i}" aria-label="Фото ${i + 1}"><img src="img/${p}.jpg" alt=""></button>`).join("") : "";
  $("#dTh").onclick = e2 => { const t = e2.target.closest("button"); if (t) show(+t.dataset.i); };
  show(0); dlg.showModal();
});
dlg.querySelector(".dlg__x").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("#dOrder").addEventListener("click", () => { setWhat(cur[8]); dlg.close(); toOrder(); });

/* moti map */
const map = $("#mmMap"), tray = $("#mmTray");
let box = [];
map.insertAdjacentHTML("beforeend", MOTI.map((m, i) => `<button class="mo" type="button" data-i="${i}" style="left:${8 + m[2] * .84}%;top:${10 + m[3] * .8}%;--a:${m[4]};--b:${m[5]}" aria-label="${esc(m[0])}, добавить в коробку"><b></b><i></i><span>${esc(m[0])}</span></button>`).join(""));
$("#mmTiers").innerHTML = MOTI_TIERS.map((t, i) => `<div data-t="${i}"><b>${t[1]} ₽</b>${i < MOTI_TIERS.length - 1 ? `${t[0]}–${MOTI_TIERS[i + 1][0] - 1} шт.` : `от ${t[0]} шт.`}</div>`).join("");
const tierOf = n => MOTI_TIERS.reduce((a, t, i) => n >= t[0] ? i : a, 0);
function drawBox() {
  const n = box.length, ti = tierOf(n), price = MOTI_TIERS[ti][1];
  tray.innerHTML = n ? box.map((m, k) => `<i role="button" tabindex="0" data-k="${k}" aria-label="Убрать ${esc(MOTI[m][0])}" title="${esc(MOTI[m][0])}" style="--a:${MOTI[m][4]};--b:${MOTI[m][5]}"></i>`).join("") : `<p class="mm__empty">Нажмите на моти на карте, чтобы положить его в коробку.</p>`;
  map.querySelectorAll(".mo").forEach(b => { const c = box.filter(x => x === +b.dataset.i).length; b.classList.toggle("on", c > 0); b.querySelector("b").textContent = c; });
  $("#mmTiers").querySelectorAll("div").forEach((d, i) => d.classList.toggle("on", n > 0 && i === ti));
  $("#mmCount").textContent = `${n} шт. по ${price} ₽`;
  $("#mmTotal").textContent = rub(n * price);
  const nxt = MOTI_TIERS[ti + 1];
  $("#mmHint").textContent = !n ? "Наборы по 3, 4, 6, 8, 9, 10, 12, 16 и 20 штук." : nxt ? `Ещё ${nxt[0] - n} шт., и каждый моти будет по ${nxt[1]} ₽.` : "Максимальная скидка за количество.";
  $("#mmSend").disabled = !n;
}
map.addEventListener("click", e => { const b = e.target.closest(".mo"); if (!b) return; if (box.length >= 60) return; box.push(+b.dataset.i); drawBox(); });
const rm = t => { const i = t.closest("[data-k]"); if (!i) return; box.splice(+i.dataset.k, 1); drawBox(); };
tray.addEventListener("click", e => rm(e.target));
tray.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); rm(e.target); } });
$("#mmClear").addEventListener("click", () => { box = []; drawBox(); });
$("#mmRand").addEventListener("click", () => { const ids = MOTI.map((_, i) => i).sort(() => Math.random() - .5); box = ids.slice(0, 9).sort((a, b) => a - b); drawBox(); });
$("#mmSend").addEventListener("click", () => {
  const cnt = {}; box.forEach(i => cnt[MOTI[i][0]] = (cnt[MOTI[i][0]] || 0) + 1);
  const n = box.length;
  setWhat("Моти"); $("#fQty").value = `${n} шт.`;
  $("#fComment").value = `Коробка моти с сайта: ${Object.entries(cnt).map(([k, v]) => v > 1 ? `${k} ×${v}` : k).join(", ")}. Итого ${n} шт., ${rub(n * MOTI_TIERS[tierOf(n)][1])}`;
  toOrder();
});
drawBox();

/* fillings */
const FG = [["van", "Ванильные", "#fff1b8"], ["choc", "Шоколадные", "#8e5a3b"], ["acc", "С ярким вкусом", "#e8406a"], ["mer", "Меренговые торты", "#cfe6ff"]];
$("#fillCols").innerHTML = FG.map(([k, t, c]) => `<div class="fgrp"><h3><i style="--c:${c}"></i>${t}</h3><dl>${FILL[k].map(f => `<dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd>`).join("")}</dl></div>`).join("");

/* works */
const gal = $("#gal"), more = $("#more");
let wg = "all", shown = 12, gl = [];
function drawGal() {
  const all = WORKS.filter(w => wg === "all" || w[1] === wg);
  gl = all; const part = all.slice(0, shown);
  gal.innerHTML = part.map((w, i) => `<button type="button" data-i="${i}" aria-label="Увеличить: ${esc(w[2])}"><img src="img/t${w[0]}.jpg" alt="${esc(w[2])}" loading="lazy" width="420" height="420"><span>${esc(w[2])}</span></button>`).join("");
  more.hidden = all.length <= shown;
}
tabs($("#wtabs"), [["all", "Все"], ["torty", "Торты"], ["bento", "Бенто и наборы"], ["moti", "Моти и пирожные"]], k => { wg = k; shown = 12; drawGal(); });
more.addEventListener("click", () => { shown += 12; drawGal(); });
drawGal();
const lb = $("#lb"); let li = 0;
const lbShow = i => { li = (i + gl.length) % gl.length; $("#lbImg").src = `img/w${gl[li][0]}.jpg`; $("#lbImg").alt = gl[li][2]; };
gal.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; lbShow(+b.dataset.i); lb.showModal(); });
lb.querySelector(".dlg__x").addEventListener("click", () => lb.close());
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
$(".lb__prev").addEventListener("click", () => lbShow(li - 1));
$(".lb__next").addEventListener("click", () => lbShow(li + 1));
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lbShow(li - 1); if (e.key === "ArrowRight") lbShow(li + 1); });

/* reviews */
$("#revs").innerHTML = REV.map(r => `<article class="rev"><div class="rev__st" aria-label="5 из 5">★★★★★</div><p>${esc(r[2])}</p><footer><b>${esc(r[0])}</b>${esc(r[1])}, ВКонтакте</footer></article>`).join("");

/* form */
const what = $("#what");
what.innerHTML = ["Помогите выбрать", ...CAT.map(c => c[8]), "Другое"].map(x => `<option>${esc(x)}</option>`).join("");
function setWhat(t) { const o = [...what.options].find(o => o.text === t); if (o) what.value = o.text; }
const toOrder = () => $("#order").scrollIntoView({behavior: smooth()});
document.addEventListener("click", e => { const b = e.target.closest("[data-order]"); if (!b) return; setWhat(b.dataset.order); toOrder(); });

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
  const details = ["Макет chudo-na-desert", "что: " + f.what.value, f.when.value.trim() && "когда: " + f.when.value.trim(), f.qty.value.trim() && "вес/кол-во: " + f.qty.value.trim(), "получение: " + f.get.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});

/* floating button */
const fab = $(".fab");
const fabTick = () => { const o = $("#order").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 900 && o.top > innerHeight * .6); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();
