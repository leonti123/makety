const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NB = " ", rub = n => n.toLocaleString("ru-RU").replace(/\s/g, NB) + NB + "₽", im = k => `img/${k}.webp`;

/* ---------- надпись на торте ---------- */
const BASES = [
 {k:"b423", n:"Бенто в коробочке", w:1000, h:855, vb:"20 0 900 855", c:[470,415], r:[218,218], a:1, kind:"Бенто-торт"},
 {k:"b440", n:"Гладкий белый", w:910, h:940, vb:"0 30 910 900", c:[465,478], r:[285,285], a:0, kind:"Торт 1 кг"},
 {k:"b258", n:"Вид сбоку", w:940, h:880, vb:"0 0 940 880", c:[447,338], r:[262,134], a:-1, kind:"Торт 1 кг"},
 {k:"b265", n:"С красными розами", w:1000, h:1333, vb:"90 250 900 860", c:[552,612], r:[168,112], a:2, kind:"Торт 1,5 кг"},
 {k:"b256", n:"С жёлтыми розами", w:1000, h:1333, vb:"90 290 900 860", c:[540,579], r:[176,84], a:2, kind:"Торт 1 кг"}
];
const INK = [["Чёрный","#1d1a1c"],["Красный","#c8102e"],["Шоколад","#5a2a17"],["Золото","#b98a1d"],["Розовый","#e0427a"],["Синий","#1f55b5"]];
const HAND = [["Печатными","Neucha",1,1.02],["С завитками","Marck Script",0,1.02],["Пухлыми","Pacifico",0,1.22]];
const SIZES = [["Бенто 12 см","500–700 г",1600],["Бенто 14 см","600–800 г",1700],["Бенто 16 см","1–1,2 кг",2000],["Торт 1,5 кг","для компании",3100],["Торт 2 кг","большой праздник",4000]];
const st = {b:0, i:0, f:0, s:0};
const cv = document.createElement("canvas").getContext("2d");
const txt = $("#wtxt"), stage = $("#stage");

function wrap(words, size, fam, rx, ry, lh) {
  cv.font = `${size}px "${fam}"`;
  const step = size * lh;
  for (let n = 1; n <= 7; n++) {
    const ys = [...Array(n)].map((_, i) => (i - (n - 1) / 2) * step);
    const maxY = Math.abs(ys[0]) + size * .42;
    if (maxY > ry) return null;
    const lines = []; let k = 0;
    for (const y of ys) {
      const edge = Math.min(.999, (Math.abs(y) + size * .38) / ry), w = 2 * rx * Math.sqrt(1 - edge * edge);
      let l = "";
      while (k < words.length) { const t = l ? l + " " + words[k] : words[k]; if (cv.measureText(t).width > w) break; l = t; k++; }
      if (!l) break; lines.push([l, y]);
    }
    if (k === words.length && lines.length === n) return lines;
  }
  return null;
}
function draw() {
  const B = BASES[st.b], [, fam, up, lh] = HAND[st.f];
  let t = txt.value.trim().replace(/\s+/g, " ") || "Ваши слова"; if (up) t = t.toUpperCase();
  const words = t.split(" "), R = B.r[0] * .92; let size = R * .62, L = null;
  const ryv = B.r[1] < B.r[0] ? B.r[0] : B.r[1];
  for (; size > 12; size -= 2) { L = wrap(words, size, fam, R, ryv * .92, lh); if (L) break; }
  const sq = B.r[1] / B.r[0], esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  stage.setAttribute("viewBox", B.vb);
  stage.innerHTML = `<defs><filter id="cr" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="${Math.max(1, size * .035)}" stdDeviation="${Math.max(.8, size * .022)}" flood-color="#3a1a10" flood-opacity=".38"/></filter></defs>
   <image href="${im(B.k)}" width="${B.w}" height="${B.h}"/>
   <g transform="translate(${B.c[0]} ${B.c[1]}) rotate(${B.a}) scale(1 ${sq})" filter="url(#cr)" fill="${INK[st.i][1]}" stroke="${INK[st.i][1]}" stroke-width="${up ? size * .05 : size * .012}" stroke-linejoin="round" font-family="'${fam}'" font-size="${size}" text-anchor="middle">${(L || []).map(([l, y]) => `<text y="${y + size * .34}">${esc(l)}</text>`).join("")}</g>`;
  $("#wcnt").textContent = `${txt.value.length} из 60`;
  const S = SIZES[st.s];
  $("#wsum").textContent = "от " + rub(S[2]); $("#wwhat").textContent = `${S[0]}, ${S[1]}`;
}
const radios = (box, arr, key, html) => { box.innerHTML = arr.map((x, i) => `<button type="button" aria-pressed="${st[key] === i}" data-i="${i}">${html(x)}</button>`).join(""); box.onclick = e => { const b = e.target.closest("button"); if (!b) return; st[key] = +b.dataset.i; $$("button", box).forEach((x, i) => x.setAttribute("aria-pressed", i === st[key])); if (key === "b") { const want = [0, 2, 2, 3, 2][st.b]; st.s = want; $$("#wsize button").forEach((x, i) => x.setAttribute("aria-pressed", i === want)); } draw(); }; };
radios($("#wbase"), BASES, "b", x => `<img src="${im(x.k)}" alt=""><span>${x.n}</span>`);
radios($("#wink"), INK, "i", x => `<i style="background:${x[1]}"></i><span class="vh">${x[0]}</span>`);
radios($("#whand"), HAND, "f", x => `<span style="font-family:'${x[1]}'">${x[0]}</span>`);
radios($("#wsize"), SIZES, "s", x => `<b>${x[0]}</b><small>${x[1]}</small>`);
const PHR = ["Тому, кто может всё","Мы не решили, что написать","Доброму человеку приносит пользу его же доброта","Любимой дочке","С новосельем!","Всё только начинается","Наша мама как пуговка, на ней всё держится"];
$("#wphr").innerHTML = PHR.map(p => `<button type="button">${p}</button>`).join("");
$("#wphr").onclick = e => { const b = e.target.closest("button"); if (b) { txt.value = b.textContent; draw(); } };
txt.addEventListener("input", draw);
txt.value = PHR[0];
Promise.all(HAND.map(h => document.fonts.load(`40px "${h[1]}"`, "Тест"))).then(draw, draw); draw();
$("#wgo").onclick = () => { const S = SIZES[st.s]; ask(`${S[0]}, основа «${BASES[st.b].n}», надпись «${txt.value.trim()}», ${INK[st.i][0].toLowerCase()} крем, ${HAND[st.f][0].toLowerCase()}`); };

/* ---------- каталог ---------- */
const C = [
 {n:"Бенто-торт",p:"от 1 600 ₽",s:"12, 14 или 16 см",i:["423","109","357","064","286","136"],d:["Маленький торт в крафтовой коробочке. Надпись уже в цене.","12 см, 500–700 г — от 1 600 ₽","14 см, 600–800 г — 1 700 ₽","16 см, 1–1,2 кг — 2 000 ₽"]},
 {n:"Торт с декором",p:"от 2 000 ₽/кг",s:"ягоды, шоколад, печенье",i:["292","302","319","174","130","158"],d:["Шоколадные потёки, печенье, конфеты, свежие ягоды и мята.","Итог зависит от начинки и оформления, от 1 кг."]},
 {n:"Торт с топперами",p:"от 2 000 ₽/кг",s:"любая тема праздника",i:["434","421","304","159","163","268"],d:["Топперы, сахарная печать, шоколадные цифры под вашу тему.","Декор считается отдельно, стоимость назову до заказа."]},
 {n:"Торт с мастикой и цветами",p:"от 2 000 ₽/кг",s:"розы, листья, фигурки",i:["195","217","204","194","409","187"],d:["Цветы и листья из мастики, крема и шоколада.","Декор считается отдельно."]},
 {n:"Детский торт с пряниками",p:"от 2 000 ₽/кг",s:"пряничные топперы",i:["355","453","190","192"],d:["Имбирные пряники с рисунком, фигурки, облака и цифры.","Пряники и фигурки считаются отдельно."]},
 {n:"Торт на годовщину и свадьбу",p:"от 2 000 ₽/кг",s:"имена, ягоды, золото",i:["328","267","200","269"],d:["Свежие ягоды, сусальное золото, имена и даты.","Размер и вес подберём по числу гостей."]},
 {n:"Наполеон, 2 кг",p:"3 300 ₽",s:"классический или шоколадный",i:["f093","093"],d:["Крем на выбор: заварной, масляный или шоколадный."]},
 {n:"Медовик, 1,2 кг",p:"1 900 ₽",s:"медовые коржи и крем",i:["181","112"],d:["Медовик от 1 900 ₽. Сверху можно сделать надпись."]},
 {n:"ПП-торты и десерты",p:"по запросу",s:"без пшеничной муки",i:["256","053","052","059"],d:["Торт манго-маракуйя на кокосовых сливках, шоколад-вишня, чизкейк с клубникой.","Екатерина отдельно училась ПП-десертам."]},
 {n:"Капкейки",p:"200 ₽/шт",s:"в коробке с окошком",i:["106"],d:["Нежный бисквит, начинка и шапка крема. Собираю большие заказы, например по 24 штуки."]},
 {n:"Трайфлы",p:"250 ₽/шт",s:"от 3 шт одного вкуса",i:["124","185"],d:["«Клубничное облако»: бисквит, крем с клубничным шоколадом, клубничное конфи.","Ассорти вкусов от 4 шт — 300 ₽ за штуку. Декор отдельно: ягоды, печать, шоколад."]},
 {n:"Зефир в коробке",p:"от 300 ₽",s:"3, 6, 9 или 12 шт",i:["139","148","104","150","176","429"],d:["100% ягодное или фруктовое пюре, без ароматизаторов и красителей.","Вкусы: смородина, малина, клубника-банан, манго, яблоко-апельсин, ваниль, шоколад."]},
 {n:"Зефирные цветы",p:"по запросу",s:"в круглой коробке",i:["416","297","296","432","412"],d:["Пионы, розы и бутоны из зефира под прозрачной крышкой, с лентой и открыткой."]},
 {n:"Печенье мадлен",p:"от 500 ₽",s:"6, 9 или 12 шт",i:["216","177","224","427","178"],d:["С белым и молочным шоколадом.","6 шт — 500 ₽","9 шт — 750 ₽","12 шт — 1 000 ₽"]},
 {n:"Бельгийский шоколад",p:"600 ₽",s:"орехи и ягоды на выбор",i:["405","298","408","406","208"],d:["С орехами и сублимированными ягодами: малина, смородина, вишня, клюква, клубника, манго, брусника."]},
 {n:"Дубайский шоколад",p:"по запросу",s:"сертификат школы «Кейко»",i:["055"],d:["Молочный шоколад с хрустящей фисташковой начинкой, ручная роспись плитки."]},
 {n:"Пирожное «Картошка»",p:"по запросу",s:"фисташка-малина, на палочке",i:["307","326"],d:["В шоколаде и с малиной, в коробке с окошком."]},
 {n:"Имбирные пряники",p:"по запросу",s:"любое количество",i:["386"],d:["Для мастер-классов, праздников и подарков: имена, логотипы, рисунки."]}
];
$("#cat").innerHTML = C.map((c, i) => `<button class="card" type="button" data-c="${i}"><span class="ph"><img src="${im(c.i[0])}" alt="${c.n}" loading="lazy">${c.i.length > 1 ? `<em>${c.i.length} фото</em>` : ""}</span><b>${c.n}</b><small>${c.s}</small><span class="pr">${c.p.replace(/ /g, NB)}</span></button>`).join("");

/* ---------- начинки ---------- */
const F = [
 {n:"Медовик",k:"f181",p:2000},{n:"Шоколад-вишня",k:"111",p:2000},{n:"Экзотик",k:"f101",p:2100,d:"манго и маракуйя"},{n:"Красный бархат",k:"115",p:2100,d:"с вишней, бананом или пополам"},
 {n:"Черничный",k:"138",p:2100},{n:"Молочный ломтик",k:"167",p:2100,d:"с муссовой прослойкой"},{n:"Наполеон",k:"f093",p:2100,d:"заварной или масляный крем"},{n:"Трюфель",k:"261",p:2100,d:"торт от 1,5 кг"},
 {n:"Молочная девочка",k:"439",d:"с клубникой или вишней"},{n:"Шоколадная девочка",k:"f273",d:"классическая"},{n:"Крем-брюле",k:"f278",d:"шоколадная девочка"},{n:"Шоколад-малина",k:"220"}
];
$("#fil").innerHTML = F.map(f => `<button type="button" class="fc" data-fill="${f.n}"><img src="${im(f.k)}" alt="Разрез: ${f.n}" loading="lazy"><span><b>${f.n}</b>${f.d ? `<small>${f.d}</small>` : ""}</span><em>${f.p ? "от " + rub(f.p) + "/кг" : "цена по запросу"}</em></button>`).join("");
const F2 = ["Клубничное облако","Ягодный","Морковный","Чёрный лес","Цитрус","Сникерс","Наполеон шоколадный","Ореховый","Малина-кокос","Орео","Баунти","Пьяная вишня","Клубничное тирамису"];
$("#fil2").innerHTML = F2.map(f => `<button type="button" data-fill="${f}">${f}</button>`).join("");
document.addEventListener("click", e => { const b = e.target.closest("[data-fill]"); if (b) ask(`Торт, начинка «${b.dataset.fill}»`); const a = e.target.closest("[data-ask]"); if (a) ask(a.dataset.ask); });

/* ---------- работы ---------- */
const W = [
 ["457","Красный бархат с вишней, 1,5 кг","p"],["440","С вишней, 1 кг","t"],["453","Красный бархат с вишней, 2,5 кг","d"],["200","Шоколадный с вишней, 1,5 кг","l"],["315","С черникой, 2 кг","t"],["304","Трюфель, 2 кг","d"],["437","Молочная девочка, 1,5 кг","t"],["187","С птицей из крема","p"],["359","Ламбет, молочная девочка с клубникой","p"],["434","Молочная девочка с клубникой, 2 кг","d"],["302","Чёрный лес, 1,5 кг","p"],["125","Клубничное облако","t"],
 ["421","Шоколадный с вишней, 2 кг","d"],["109","Шоколадный бенто","t"],["328","На годовщину свадьбы","l"],["217","С кленовыми листьями","p"],["289","Молочный ломтик, 1,8 кг","t"],["355","Клубничное облако, 1,5 кг","d"],["195","Розы из мастики, 2 кг","l"],["258","Трюфель, 1 кг","t"],["190","Шоколадный, 1 кг","p"],["163","Шоколадный ломтик, 2 кг","d"],["262","Морковный, 1 кг","l"],["197","Молочная девочка с вишней, 1 кг","t"],["419","Ко Дню знаний","p"],["191","Клубничное облако, 2 кг","t"],["267","С именами и кольцами","l"],["159","Молочный ломтик, 4 кг","t"],["268","С бабочками","d"],["255","Молочный ломтик, 2 кг","t"],["269","С бантом","p"],["194","С черникой, 1 кг","d"],["064","Бенто love","l"],["126","С сердечками","t"],["128","С бабочками и мишкой","p"],["214","К 30-летию","t"],["113","Клубничное облако, 2 кг","p"],["192","Клубничное тирамису, 1,5 кг","d"],["409","К 90-летию","p"],["204","Бенто, шоколадный с вишней","p"]
];
const WF = [["","Все"],["t","С надписью"],["d","Детям"],["l","Любовь и свадьба"],["p","К празднику"]]; let wf = "", wn = 12;
$("#wfl").innerHTML = WF.map((f, i) => `<button type="button" aria-pressed="${!i}" data-f="${f[0]}">${f[1]}</button>`).join("");
function works() { const L = W.filter(w => !wf || w[2] === wf); $("#wrk").innerHTML = L.slice(0, wn).map(w => `<button type="button" class="wk" data-w="${w[0]}"><img src="${im(w[0])}" alt="${w[1]}" loading="lazy"><span>${w[1]}</span></button>`).join(""); $("#wmore").hidden = L.length <= wn; }
$("#wfl").onclick = e => { const b = e.target.closest("button"); if (!b) return; wf = b.dataset.f; wn = 12; $$("#wfl button").forEach(x => x.setAttribute("aria-pressed", x === b)); works(); };
$("#wmore").onclick = () => { wn += 12; works(); }; works();

/* ---------- коробочки ---------- */
const G = {z:{n:"Зефир",t:"Ягодное пюре вместо красителей. В коробке 3 шт один вкус, 6 шт — два, 9 шт — три.",i:["139","150","253","161"],v:[[3,300],[6,500],[9,750],[12,1000]]}, m:{n:"Мадлен",t:"Печенье с белым и молочным шоколадом.",i:["216","427","224","177"],v:[[6,500],[9,750],[12,1000]]}};
const RB = [["красная","#d8142f"],["розовая","#f4a9bd"],["синяя","#1f55b5"],["зелёная","#0f7a43"],["белая","#ffffff"]]; let gk = "z", gi = 1, gr = 0;
function gift() {
  const g = G[gk], [n, p] = g.v[gi] || g.v[0];
  $("#gtab").innerHTML = Object.entries(G).map(([k, x]) => `<button type="button" aria-pressed="${k === gk}" data-k="${k}">${x.n}</button>`).join("");
  $("#gcnt").innerHTML = g.v.map(([c, q], i) => `<button type="button" aria-pressed="${i === gi}" data-i="${i}"><b>${c}</b> шт<small>${rub(q)}</small></button>`).join("");
  $("#grb").innerHTML = RB.map((r, i) => `<button type="button" aria-pressed="${i === gr}" data-i="${i}" title="${r[0]}"><i style="background:${r[1]}"></i><span class="vh">${r[0]}</span></button>`).join("");
  $("#gph").innerHTML = g.i.map((k, i) => `<img class="g${i}" src="${im(k)}" alt="${g.n} в подарочной коробке" loading="lazy">`).join("");
  $("#gt").textContent = g.t; $("#gsum").textContent = rub(p); $("#gwhat").textContent = `${g.n}, ${n} шт, лента ${RB[gr][0]}`;
  const bx = $("#gbox"), cols = n === 3 ? 3 : n === 9 ? 3 : n === 6 ? 3 : 4; bx.style.setProperty("--c", cols); bx.style.setProperty("--rb", RB[gr][1]); bx.className = "gbox " + gk; bx.innerHTML = "<u></u>" + [...Array(n)].map((_, i) => `<i style="--k:${i % 3}"></i>`).join("");
}
$("#gtab").onclick = e => { const b = e.target.closest("button"); if (b) { gk = b.dataset.k; gi = Math.min(gi, G[gk].v.length - 1); gift(); } };
$("#gcnt").onclick = e => { const b = e.target.closest("button"); if (b) { gi = +b.dataset.i; gift(); } };
$("#grb").onclick = e => { const b = e.target.closest("button"); if (b) { gr = +b.dataset.i; gift(); } };
$("#ggo").onclick = () => ask($("#gwhat").textContent + ", " + $("#gsum").textContent); gift();

/* ---------- отзывы, вопросы ---------- */
const R = [
 ["Александра","Невероятный. Покупные больше не буду есть никогда.","111"],["Оксана","Торт очень вкусный! Пропитанный, нежный, разрез чёткий. Кайфанули максимально. Спасибо за такой приятный сюрприз."],["Ольга","Торт очень вкусный! Как я и ожидала. Хорошо пропитанный, не приторный. Катя, ещё раз большое спасибо!","133"],["Татьяна","Катя, спасибо за шикарный торт, дочь в восторге от оригинального дизайна и бомбического вкуса. Вы лучшая."],["Юля","Пол-тортика осталось. Он такой нежный, не сильно сладкий.","099"],["Людмила","Заказывали тортик с начинкой молочная девочка. Очень вкусный, нежный и красивый! Катя умничка, продолжай в том же духе. Будем заказывать ещё."],["Илья","Очень хорошие, вкусные и красивые торты! Так же попробовали дубайский шоколад, тоже очень понравился. Рекомендую!"],["Наталья","Спасибо вам огромное за такой вкусный и красивый торт. Теперь мы ваши постоянные клиенты."],["Лилия","Торт очень вкусный и получился как и хотелось, спасибо большое, всё очень понравилось."],["Наталья","Торт безумно вкусный! Всем гостям очень понравился. Спасибо большое, Екатерина."],["Татьяна","Торты очень вкусные, просто обалденные, и попробовали дубайский шоколад, очень понравился. Спасибо большое вам, Катя."],["Людмила","Спасибочки большое за такой красивый и мега вкусный тортик! Просто тает во рту. Ты умничка!","202"]
];
let rn = 6; const revs = () => { $("#rv").innerHTML = R.slice(0, rn).map(r => `<figure class="rc">${r[2] ? `<img src="${im(r[2])}" alt="Фото от клиента" loading="lazy">` : ""}<blockquote>${r[1]}</blockquote><figcaption>${r[0]}</figcaption></figure>`).join(""); $("#rmore").hidden = rn >= R.length; };
$("#rmore").onclick = () => { rn = R.length; revs(); }; revs();
const Q = [
 ["Надпись на торте платная?","На бенто надпись входит в цену. На больших тортах простую надпись кремом обсудим вместе с декором, цену назову сразу."],
 ["Сколько стоит торт?","Начинки от 2 000 или 2 100 ₽ за килограмм, бенто от 1 600 ₽. Итог зависит от веса и оформления. Сложный декор, топперы и пряники считаются отдельно."],
 ["Какой минимальный вес?","Торт от 1 кг, бенто от 500 г. Трюфель, малина-кокос, орео и баунти делаю от 1,5 кг, потому что тортики с муссовой прослойкой всегда больше килограмма."],
 ["Можно две начинки в одном торте?","Да. Например, красный бархат уже делала так: половина с бананом, половина с вишней."],
 ["Из чего зефир?","Из 100% ягодного или фруктового пюре, без ароматизаторов и красителей. В наличии бывают разные вкусы, спросите, какие есть сегодня."],
 ["Успеете, если торт нужен срочно?","Срочные заказы бывают. Напишите дату и вес, отвечу, есть ли место."],
 ["Как забрать заказ?","Самовывоз в Озерках, на улице Шидловского. Можно вызвать Яндекс Доставку: передам курьеру согласованный оплаченный заказ."]
];
$("#faq").innerHTML = Q.map((q, i) => `<details ${i ? "" : "open"}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("");

/* ---------- окно товара ---------- */
const dlg = $("#dlg"); let cur = "";
function open(t) { cur = t.n; $("#dn").textContent = t.n; $("#dp").textContent = t.p || ""; $("#dd").innerHTML = (t.d || []).map(x => `<p>${x}</p>`).join(""); $("#dimg").src = im(t.i[0]); $("#dimg").alt = t.n; $("#dth").innerHTML = t.i.length > 1 ? t.i.map((k, j) => `<button type="button" aria-pressed="${!j}" data-k="${k}"><img src="${im(k)}" alt=""></button>`).join("") : ""; dlg.showModal(); }
$("#cat").onclick = e => { const b = e.target.closest(".card"); if (b) open(C[b.dataset.c]); };
$("#wrk").onclick = e => { const b = e.target.closest(".wk"); if (b) { const w = W.find(x => x[0] === b.dataset.w); open({n:w[1], p:"Работа Екатерины", i:[w[0]], d:["Можно повторить, поменять надпись, цвет или начинку."]}); } };
$("#certs").onclick = e => { const b = e.target.closest("button"); if (b) open({n:b.dataset.n, p:b.dataset.p, i:[b.dataset.k]}); };
$("#dth").onclick = e => { const b = e.target.closest("button"); if (!b) return; $("#dimg").src = im(b.dataset.k); $$("#dth button").forEach(x => x.setAttribute("aria-pressed", x === b)); };
$(".x", dlg).onclick = () => dlg.close(); dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
$("#dask").onclick = () => { dlg.close(); ask(cur); };

/* ---------- заявка ---------- */
const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const form = $("#form"), sent = $("#sent"), failed = $("#failed"), sendBtn = form.querySelector('[type="submit"]');
function ask(t) { form.elements.kind.value = t; sent.hidden = failed.hidden = true; $("#lead").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); form.elements.kind.classList.add("hit"); setTimeout(() => form.elements.kind.classList.remove("hit"), 1600); }
form.addEventListener("input", e => { if (e.target.setCustomValidity) e.target.setCustomValidity(""); sent.hidden = failed.hidden = true; });
form.addEventListener("submit", async e => {
  e.preventDefault(); if (sendBtn.disabled) return;
  const f = form.elements;
  if (f.name.value.trim().length < 2) f.name.setCustomValidity("Укажите имя.");
  if (!/^(?:[78]\d{10}|\d{10})$/.test(f.phone.value.replace(/\D/g, ""))) f.phone.setCustomValidity("Проверьте номер телефона.");
  if (!form.reportValidity()) return;
  const comment = f.comment.value.trim().replace(/\s*\n\s*/g, "; ");
  const details = ["Макет sladkoezhka-vrn", f.kind.value.trim(), f.when.value.trim() && "когда: " + f.when.value.trim(), f.how.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    form.reset(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});
