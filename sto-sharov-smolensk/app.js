'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const money=n=>n.toLocaleString('ru-RU')+' ₽', clean=s=>s.trim().replace(/\s*\n\s*/g,', ').replace(/\s+/g,' '),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const lookup=i=>[...products,...gallery].find(x=>x.i==i) || occasions.flat().find(x=>x.i==i);
const modal=$('#modal'),panel=$('#panel'),cart=[];
let busy=false,cat='Все',limit=8,customer={},focusBefore;
function extraNav(on){
 $('#moreNav').setAttribute('aria-expanded',on)
 $('#moreLinks').classList.toggle('open',on)
}
$('#moreNav').onclick=()=>extraNav(!$('#moreLinks').classList.contains('open'))
$("#menu").addEventListener("focusout",e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))extraNav(false)})
function toggleMenu(on){
 if(!on)extraNav(false)
 $('#menu').classList.toggle('on',on);$('#burger').setAttribute('aria-expanded',on)
}
$('#burger').onclick=()=>toggleMenu(!$('#menu').classList.contains('on'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger, #moreNav'))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#moreLinks').classList.contains('open'))$('#moreNav').focus();toggleMenu(false)}})
function show(html,cls=''){
 if(!modal.open)focusBefore=document.activeElement;
 modal.className=cls;panel.innerHTML=html;if(!modal.open)modal.showModal()
 modal.scrollTop=0;$('.x').focus({preventScroll:true})
}
function close(){if(!busy){modal.close();focusBefore?.focus({preventScroll:true})}}
modal.oncancel=e=>{e.preventDefault();close()}
modal.onclick=e=>{if(e.target===modal)close()}
$('.x').onclick=close
function price(x){return x.price?(x.i==89?'≈ ':'')+money(x.price)+(x.i===9?' / м':''):'По запросу'}
const featured=[11,38,30,64,33,40,41,46]
products.sort((a,b)=>(featured.includes(a.i)?featured.indexOf(a.i):99)-(featured.includes(b.i)?featured.indexOf(b.i):99))
const normalize=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').trim()
const alternatives={
 103:[['Искусственные цветы',2900],['Живые цветы',4300]],
 105:[['Без подсветки',3900],['С подсветкой',4250]]
}
let priceMode=false
function render(reset=true){
 if(reset)limit=8
 const search=normalize($('#query').value.trim()),sort=$('#sort').selectedIndex
 const words=search.split(' ').filter(Boolean)
 const list=products.filter(x=>{
  if(cat!=='Все'&&!x.tags.includes(cat))return false
  const description=normalize([x.name,x.desc,...x.tags].join(' '))
  return words.every(w=>description.includes(w))
 })
 if(sort)list.sort((a,b)=>a.price&&b.price?(a.price-b.price)*(sort===1?1:-1):b.price-a.price)
 $$('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat))
 $('#type').value=cat
 const photos=list.filter(x=>x.img)
 const compact=priceMode||!photos.length
 $('#photoMode').disabled=!photos.length
 $('#photoMode').setAttribute('aria-pressed',!compact)
 $('#priceMode').setAttribute('aria-pressed',compact)
 $('#photoMode span').textContent=photos.length
 $('#priceMode span').textContent=list.length
 const shown=compact?list:photos,cards=compact?shown:shown.slice(0,limit)
 $('#grid').classList.toggle('asList',compact)
 $('#grid').innerHTML=cards.map(x=>{
 const pic=x.img?`<span class="pic">${showcase(x)||`<img loading="lazy" src="${x.img}" alt="" onload="this.classList.toggle('wide',this.naturalWidth/this.naturalHeight>0.93||this.naturalWidth/this.naturalHeight<0.58)">`}${!compact&&x.caption?'<em>Пример</em>':''}</span>`:''
 const cost=`<span class="cost">${price(x)}<i aria-hidden="true">+</i></span>`
 const sub=x.i===3?'С надписью 1 300 ₽':x.i===9?'Монтаж и доставка + 2 000 ₽':x.caption||x.tags[0]
 if(!compact)return `<button class="card" data-item="${x.i}">${pic}<strong>${x.name}</strong><small>${sub}</small>${cost}</button>`
 return `<button class="card priceLine" data-item="${x.i}">${x.img?(showcase(x)||'<img loading="lazy" src="'+x.img+'" alt="">'):''}<span class="explain"><strong>${x.name}</strong><small>${esc(x.desc)}</small></span>${cost}</button>`
 }).join('')||'<div class="empty">Ничего не нашли. Попробуйте другое название или <button class="link" id="reset">сбросьте фильтры</button></div>'
 $('#more').hidden=compact||shown.length<=limit
 if(!$('#more').hidden)$('#more').textContent=`Показать ещё ${Math.min(12,shown.length-limit)} из ${shown.length-limit}`
 $('#rest').hidden=compact||photos.length===list.length
 $('#rest').textContent='Все позиции в прайсе · '+list.length
 $('#rest').onclick=()=>{priceMode=true;render();$('#viewMode').scrollIntoView()}

 if($('#reset'))$('#reset').onclick=()=>{priceMode=false;cat='Все';$('#query').value='';render()}
}
$('#type').innerHTML=['Все',...categories].map(t=>'<option value="'+t+'">'+(t==='Все'?'Все категории':t)+'</option>').join('')
$('#type').onchange=e=>{cat=e.target.value;$('#query').value='';render()}
$('#photoMode').onclick=()=>{priceMode=false;render()}
$('#priceMode').onclick=()=>{priceMode=true;render()}
$('#tabs').innerHTML=['Все',...categories].map(t=>`<button>${t}</button>`).join('')
$('#tabs').onclick=e=>{if(e.target.tagName=='BUTTON'){cat=e.target.textContent;$('#query').value='';render()}}
$('#sort').onchange=()=>render()
$('#query').oninput=()=>{priceMode=!!$('#query').value.trim();render()}
$('.pitch a').onclick=()=>{priceMode=false;cat='Наборы и фонтаны';$('#query').value='';render()}
$('nav a').onclick=()=>{priceMode=false;cat='Все';$('#query').value='';render()}
$('#more').onclick=()=>{let index=limit;limit+=12;render(false);$$('.card')[index]?.focus({preventScroll:true})}
render()
const rail=$('#rail')
rail.innerHTML=gallery.map(x=>`<button data-item="${x.i}">${showcase(x)||`<img src="${x.img}" alt="">`}${x.name}</button>`).join('')
$$('[data-dir]').forEach(b=>b.onclick=()=>{
 const dx=rail.children[1].offsetLeft-rail.children[0].offsetLeft,d=+b.dataset.dir
 rail.scrollTo({left:d>0&&rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-3?0:d<0&&rail.scrollLeft<2?rail.scrollWidth:rail.scrollLeft+d*dx,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
})
document.addEventListener('click',e=>{const el=e.target.closest('[data-item]');if(el)detail(lookup(el.dataset.item))})
const counter=(n,title,id='')=>`<div class="counter"><button type="button" aria-label="Уменьшить ${title}" data-step="-1" data-id="${id}">−</button><b>${n}</b><button type="button" aria-label="Увеличить ${title}" data-id="${id}" data-step="1">+</button></div>`
const notes=(v='',title='Цвет, надпись или пожелания')=>`<label>${title}<textarea id="notes" rows="2" maxlength="220" placeholder="Например, белые и голубые шары">${esc(v)}</textarea></label>`
const button=(txt,id='add')=>`<button class="primary" id="${id}">${txt}</button>`
function put(item,index){
 if(index>=0)cart[index]=item;else if(item.i===9&&cart.some(x=>x.i===9)){const existing=cart.find(x=>x.i===9);existing.qty+=item.qty;existing.note=[existing.note,item.note].filter(Boolean).join(', ')}else cart.push(item)
 showCart()
}
function detail(x,index=-1){
 if(x.i===3)return personalize(index,false)
 const options=alternatives[x.i]
 const old=cart[index],ref=x.i>123,gar=x.i===9,digit=x.i===4
 let n=old?.qty||1
 show(`<div class="detail ${x.img?'':'bare'}">${showcase(x,true)||(x.img?`<img src="${x.img}" alt="${x.name}">`:'')}<div class="fields">
 <h3 id="modalTitle">${x.name}</h3>
 <b class="amount">${price(x)}</b>${x.caption?`<small class="photoNote">${x.caption}</small>`:''}
 <p>${ref?'Сделаем похожую композицию. Напишите, что хотите изменить, и мы уточним стоимость.':esc(x.desc||'Состав и оформление уточним при подтверждении.')}</p>
 ${digit?`<label>Число на праздник<input id="number" inputmode="numeric" maxlength="3" value="${old?.num||'6'}"></label>`:''}
 ${options?`<label>Вариант<select id="extra">${options.map(([name,value],i)=>`<option ${i===old?.extra?'selected':''}>${name} · ${money(value)}</option>`).join('')}</select></label>`:''}
 ${notes(old?.note,ref?'Что изменить в оформлении?':undefined)}
 ${digit?'':`<div class="line"><b>${gar?'Длина, м':'Количество'}</b>${counter(n,'количество')}</div>`}
 ${button('В корзину')}</div></div>`,x.img?'large':'')
 const extra=$('#extra'),num=$('#number')
 function update(){
 if(num){num.value=num.value.replace(/\D/g,'');n=num.value.length}
 const unit=extra?options[extra.selectedIndex][1]:x.price||0
 $('#add').disabled=!n
 $('#add').textContent=(old?'Сохранить':ref?'Выбрать пример':'В корзину')+(unit?' · '+money(unit*n+(gar?2000:0)):'')
 if(extra)$('.amount').textContent=money(unit)
 if(!digit){$('.counter b').textContent=n;$('.counter button').disabled=n<=1}
 $('#add').onclick=()=>put({...x,qty:n,price:unit,note:clean($('#notes').value),num:num?.value,extra:extra?.selectedIndex,variant:extra?options[extra.selectedIndex][0]:num?.value||''},index)
 }
 if(num)num.oninput=update
 if(extra)extra.onchange=update
 $$('[data-step]').forEach(b=>b.onclick=()=>{n=Math.max(1,n+Number(b.dataset.step));update()});update()
}
const colors=[['Синий','#1158e0'],['Золотой','#d49a34'],['Серебристый','#94a7c0'],['Розовый','#ed6aa7'],['Сиреневый','#9a65d3'],['Красный','#ed354a'],['Мятный','#29bfa6']]
function personalize(index=-1,letter=true){
 const x=lookup(3),old=cart[index]
 let shade=old?.shade??5,n=old?.qty||1
 show(`<div class="build personal"><div class="paper"><canvas width="840" height="840" id="sample" role="img"></canvas><small>Пример оформления</small><button id="enlarge" aria-label="Увеличить пример" aria-expanded="false"><svg viewBox="0 0 24 24" class="icon"><circle cx="10" cy="10" r="7"/><path d="M15 15L21 21M7 10H13"/><path class="plus" d="M10 7V13"/></svg></button></div>
 <div class="fields"><h3 id="modalTitle">${x.name}</h3>
 <label>Вариант<select id="foil">${['Сердце','Звезда','Сердце с надписью','Звезда с надписью'].map((name,i)=>`<option ${i===(old?.foil??(letter?2:0))?'selected':''}>${name}</option>`).join('')}</select></label>
 <label id="writing"><span class="line">Ваша надпись <small id="letters"></small></span><input id="phrase" maxlength="36" placeholder="Например, Мама, люблю!" value="${esc(old?.phrase||'')}"></label>
 <b id="tone"></b><div class="swatches">${colors.map(([t,h],i)=>`<button aria-label="${t}" data-shade="${i}" style="background:${h}"></button>`).join('')}</div>
 <div class="line"><b>Количество</b>${counter(n,'количество')}</div>
 <label>Пожелания<input id="notes" maxlength="220" placeholder="Например, белая лента" value="${esc(old?.note||'')}"></label>
 ${button('В корзину')}</div></div>`,'large')
 const select=$('#foil'),input=$('#phrase'),canvas=$('#sample')
 function paint(){
  const foil=select.selectedIndex,withText=foil>=2,price=withText?1300:x.price,phrase=withText?clean(input.value).trim():''
  $('#writing').hidden=!withText;$('#letters').textContent=input.value.length+' / 36'
  $('#tone').textContent='Цвет шара · '+colors[shade][0]
  $$('[data-shade]').forEach((el,i)=>el.setAttribute('aria-pressed',shade===i))
  lettering(canvas,foil%2,colors[shade][1],withText?(phrase||'Мама, люблю!'):'')
  $('.paper small').textContent=withText&&!phrase?'Пример надписи · введите свою':'Пример оформления'
  $('.counter b').textContent=n;$('.counter button').disabled=n===1
  $('#add').textContent=(old?'Сохранить':'В корзину')+' · '+money(price*n)
  $('#add').disabled=withText&&!phrase
  $('#add').onclick=()=>put({...x,qty:n,price,foil,shade,phrase,note:clean($('#notes').value),variant:[select.value,colors[shade][0],phrase?'«'+phrase+'»':''].filter(Boolean).join(' · ')},index)
 }
 const zoom=$('#enlarge')
 $('.paper').onclick=()=>{
  if(!zoom.offsetWidth)return
  const enlarged=$('.paper').classList.toggle('expanded')
  zoom.setAttribute('aria-expanded',enlarged)
  zoom.setAttribute('aria-label',enlarged?'Уменьшить пример':'Увеличить пример')
  modal.scrollTop=0
 }
 select.onchange=paint;input.oninput=paint
 $$('[data-shade]').forEach((b,j)=>b.onclick=()=>{shade=j;paint()})
 $$('[data-step]').forEach(b=>b.onclick=()=>{n=Math.max(1,n+Number(b.dataset.step));paint()})
 paint()
 document.fonts.ready.then(()=>{if(canvas.isConnected)paint()})
}
$('#navLetter').onclick=$('#tryLetter').onclick=()=>personalize()
const drawFeature=()=>lettering($('#featureHeart'),false,colors[5][1],'Мама, люблю!')
drawFeature();document.fonts.ready.then(drawFeature)

const kinds=[0,1,53,2,90].map((id,j)=>({id,label:['Латекс','Хром','Конфетти','Сердце','Звезда'][j],p:lookup(id).price}))
function builder(index=-1,fountain=false,drafts={}){
 const old=cart[index],draft=drafts.custom||old
 let palette=draft?.palette||0,color=draft?.color||0,counts=draft?.counts?.slice()||[3,2,1,1,1]
 fountain=drafts.custom?.fountain??(old?!old.num:fountain)
 show(`<h3 id="modalTitle">Соберите фонтан</h3><div class="build"><div class="model"><canvas id="preview" width="900" height="600" role="img"></canvas><small id="previewText"></small></div>
 <div class="fields"><label>Палитра фонтана<select id="palette">${paletteOptions(palette)}</select></label><div class="line modeSwitch"><button class="link" id="digits"></button><button class="link" id="goPhoto">По фото</button></div><div id="digitBlock"><div class="line"><label for="num">Возраст</label><input id="num" maxlength="3" inputmode="numeric" value="${draft?.num||$('#age').value||6}"><small>800 ₽ за цифру<br>Высота 102 см</small></div>
 <b id="color"></b><div class="swatches">${colors.map(([t,h],i)=>`<button aria-label="${t}" data-color="${i}" style="background:${h}"></button>`).join('')}</div>
 </div><div class="counts">${kinds.map(({label,p},j)=>`<div class="line"><b>${label}</b><small>${money(p)}</small>${counter(counts[j],label,j)}</div>`).join('')}</div>
 ${button('В корзину')}</div></div>`,'large builder')
 const inp=$('#num')
 function paint(){
 inp.value=inp.value.replace(/\D/g,'')
 const num=fountain?'':inp.value
 $('#digitBlock').hidden=fountain
 $('#digits').textContent=fountain?'+ Добавить цифры':'Убрать цифры'
 $('#digits').setAttribute('aria-expanded',!fountain)
 const price=num.length*800+counts.reduce((s,n,j)=>s+n*kinds[j].p,0)
 const variant=[counts.some(Boolean)?palettes[palette][0]:'',num?colors[color][0]+' цвет цифр':'',...counts.map((n,j)=>n?kinds[j].label+' × '+n:'').filter(Boolean)].filter(Boolean).join(', ')
 $('#color').textContent='Цвет цифр · '+colors[color][0]
 $$('[data-color]').forEach((b,j)=>b.setAttribute('aria-pressed',j===color))
 $$('.counter').forEach((el,j)=>{el.querySelector('b').textContent=counts[j];el.firstChild.disabled=!counts[j]})
 const total=counts.reduce((s,n)=>s+n,0)
 const canvas=$('#preview')
 arrangement(canvas,num,color,counts,palette)
 canvas.setAttribute('aria-label',(num?'Число '+num+'. ':'')+variant)
 $('#previewText').textContent=total>24?'На фото 24 из '+total+' · в цене учтены все':total?'Фотомонтаж · оттенки примерные':num?'Пример цифр':'Добавьте шары кнопкой +'
 $('#add').textContent=(old?'Сохранить':'В корзину')+' · '+money(price)
 $('#add').disabled=!price||(!fountain&&!num)
 $('#add').onclick=()=>{ if(num)$('#age').value=num;put({i:-1,qty:old?.qty||1,price,name:num?'Набор с числом '+num:'Фонтан из шаров',num,color,counts,palette,variant},index)}
 }
 $('#palette').onchange=e=>{palette=e.target.selectedIndex;paint()}
 $('#goPhoto').onclick=()=>{
  drafts.custom={palette,color,counts,num:inp.value,fountain}
  photoBuilder(index,drafts)
 }
 $('#digits').onclick=()=>{fountain=!fountain;paint()}
 inp.oninput=paint
 $$('[data-color]').forEach(b=>b.onclick=()=>{color=+b.dataset.color;paint()})
 $$('[data-step]').forEach(b=>b.onclick=()=>{counts[b.dataset.id]+=Number(b.dataset.step);paint()})
 paint()
}
$('#age').oninput=e=>e.target.value=e.target.value.replace(/\D/g,'')
$('#age').onfocus=e=>e.target.select()
$('#start').onsubmit=e=>{e.preventDefault();builder()}
$$('[data-build]').forEach(el=>el.onclick=()=>builder())
function subtotal(){
 return cart.reduce((s,x)=>s+x.price*x.qty,0)+(cart.some(x=>x.i===9)?2000:0)
}
function tally(){
 const mount=cart.some(x=>x.i===9),sum=subtotal()
 return (mount?'Монтаж и доставка гирлянды 2 000 ₽. ':'')+(sum?'Сумма по каталогу '+(cart.some(x=>x.i===89)?'≈ ':'')+money(sum):'')+(cart.some(x=>!x.price)?(sum?' + расчёт по запросу':'Стоимость уточним по заявке'):'')
}
function estimate(){
 if(customer.method!=='Доставка по Смоленску')return 'Доставку согласуем отдельно.'
 const included=x=>[9,58,62,77,93,121].includes(x.i)
 if(cart.every(included))return 'Доставка по городу уже учтена.'
 if(cart.some(x=>included(x)||!x.price||x.i===89||x.tags?.some(t=>['Фотозоны','Оформление','Фигуры и сюрпризы'].includes(t))))return 'Мастерская уточнит стоимость доставки для этого заказа.'
 if(!customer.time)return 'Выберите время, чтобы узнать сумму с доставкой.'
 const h=Number(customer.time.split(':')[0])
 if(h===20)return 'С 20 до 21 часа тариф уточнит мастерская.'
 const fee=h>=8&&h<20?350:500
 return 'Доставка '+money(fee)+' · Ориентировочно '+money(subtotal()+fee)+' с доставкой'
}
function subtitle(x){return [x.variant,x.note].filter(Boolean).join(' · ')}
function summary(x){return x.qty+(x.i===9?' м':' шт.')+' · '+price({...x,price:x.qty*x.price,i:x.i===9?0:x.i})}
function showCart(){
 $('#quantity').textContent=cart.reduce((s,x)=>s+x.qty,0)
 show(`<div class="fields"><h3 id="modalTitle">Ваш заказ</h3><label>Дата заказа<input id="cartDate" type="date" min="${moscowToday()}" value="${customer.date||''}"></label>
 ${cart.length?cart.map((x,j)=>`<div class="row">${x.i===3?'<canvas class="foilIcon" width="240" height="240"></canvas>':x.img?(showcase(x)||`<img src="${x.img}" alt="">`):x.i===-2?'<canvas class="zoneIcon setIcon" width="300" height="220"></canvas>':x.i===-1?'<canvas class="setIcon" width="252" height="168"></canvas>':`<span class="badge">${x.num||'✦'}</span>`}<div><b>${x.name}</b><p>${esc(subtitle(x))}</p><b>${summary(x)}</b>
 <div class="controls"><button class="link" data-edit="${j}">Изменить</button><button data-remove="${j}">Убрать</button></div></div></div>`).join('')+`<b>${tally()}</b><small>Итог с учётом доставки и пожеланий мастерская подтвердит отдельно.</small>${button('Оставить заявку','next')}`:'<p>Корзина пока пуста. Соберите свой набор или выберите готовую работу.</p>'+button('Собрать набор','buildNew')}
 <a class="link" href="#catalog" id="continue">Вернуться в каталог</a></div>`)
 $$('.zoneIcon').forEach((el,j)=>drawZone(el,cart.filter(x=>x.i===-2)[j]))
 $$('.setIcon:not(.zoneIcon)').forEach((el,j)=>{const a=cart.filter(x=>x.i===-1)[j];arrangement(el,a.num,a.color,a.counts,a.palette)})
 $$('.foilIcon').forEach((el,j)=>{const a=cart.filter(x=>x.i===3)[j];lettering(el,a.foil%2,colors[a.shade][1],a.phrase)})
 $('#cartDate').oninput=e=>setDate(e.target.value)
 if($('#next'))$('#next').onclick=checkout
 if($('#buildNew'))$('#buildNew').onclick=()=>builder()
 $('#continue').onclick=close
 $$('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);showCart()})
 $$('[data-edit]').forEach(b=>b.onclick=()=>{const j=+b.dataset.edit,x=cart[j];x.i===-3?photoBuilder(j):x.i===-2?zoneBuilder(j):x.i===-1?builder(j):detail(lookup(x.i),j)})
}
$('.basket').onclick=showCart
// В демо-обработчике длинное поле обрывается после 500 символов.
function leadText(){
 const delivery=customer.time?estimate():''
 const shipping=delivery.includes('₽')||delivery.includes('учтена')?delivery:''
 const rows=cart.map(x=>[
  x.name,x.i>123?(x.source||'фото '+x.i):'',subtitle(x),
  summary(x)
 ].filter(Boolean).join(' / '))
 const text=clean(['Макет sto-sharov-smolensk','Дата заказа '+customer.date,customer.time,customer.method,tally(),shipping,...rows].filter(Boolean).join(', '))
 const comment=clean(customer.comment)
 if(text.length<=500)return {details:text,comment}
 // Продолжение заказа ставим перед комментарием, не разрезая слово.
 const cut=text.lastIndexOf(' ',500)
 const continued=['Продолжение заказа '+text.slice(cut+1),comment].filter(Boolean).join(' · ')
 if(continued.length>500)return null
 return {details:text.slice(0,cut),comment:continued}
}
function checkout(){
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'})
 show(`<form id="order" class="fields" novalidate>
 <h3 id="modalTitle">Заявка</h3>
 <div class="recap">${cart.map(x=>`<p><b>${x.name} · ${summary(x)}</b> ${esc(subtitle(x))}</p>`).join('')}<b>${tally()}</b></div>
 <button type="button" class="link" id="back">Изменить заказ</button>
 <label>Имя<input name="name" required autocomplete="given-name" maxlength="60"></label>
 <label>Телефон<input type="tel" name="phone" required autocomplete="tel" placeholder="+7 900 000-00-00" maxlength="24"></label>
 <div class="dates"><label>Дата заказа<input type="date" required name="date" min="${today}"></label>
 <label>Время<input type="time" name="time"></label></div>
 <label>Получение<select name="method"><option>Доставка по Смоленску</option><option>Доставка по области</option><option>Обсудить с мастерской</option></select></label>
 <small id="fee" aria-live="polite"></small>
 <label>Комментарий<textarea name="comment" rows="2" maxlength="400" placeholder="Например, позвоните после 18 часов"></textarea></label>
 <input name="website" value="" hidden tabindex="-1" autocomplete="off">
 <p class="hint">Демо. Тестовую заявку получит только разработчик Леонтий. Используйте вымышленные данные.</p>
 <div id="error" role="alert"></div>
 <div hidden id="fallback"><a class="link" href="tel:+79621946636">+7 962 194-66-36</a> · <a class="link" href="https://vk.ru/sto_sharov_smolensk" target="_blank" rel="noopener">Мастерская в ВК</a></div>
 ${button('Отправить заявку','send')}</form>`)
 const f=$('#order'),el=f.elements
 for(const [k,v] of Object.entries(customer))el.namedItem(k).value=v
 function sync(){
 $('#error').textContent=''
 customer=Object.fromEntries(new FormData(f));setDate(customer.date)
 $('#fee').textContent=estimate()
 }
 sync();f.oninput=sync;$('#back').onclick=showCart
 f.onsubmit=async e=>{
 e.preventDefault();if(busy)return;sync()
 const err=$('#error')
 function invalid(key,msg){err.textContent=msg;el.namedItem(key).focus()}
 const name=clean(customer.name),phone=customer.phone.trim()
 if(!/\p{L}/u.test(name))return invalid('name','Укажите имя.')
 if(!/^\+?[\d\s()\-]+$/.test(phone)||!/^(?:7|8)?\d{10}$/.test(phone.replace(/\D/g,'')))return invalid('phone','Проверьте номер. Укажите 10 цифр или 11 с семёркой или восьмёркой.')
 if(!el.namedItem('date').validity.valid)return invalid('date','Выберите дату заказа, начиная с сегодняшнего дня.')
 if(!el.namedItem('time').validity.valid)return invalid('time','Уточните время.')
 const text=leadText()
 if(!text)return invalid('comment','Заказ не помещается в одну заявку. Сократите пожелания или разделите заказ на две части. Корзина сохранена.')
 const data={site:location.hostname,name,phone,...text,website:customer.website}
 busy=true;err.textContent='';$('#fallback').hidden=true
 for(const b of modal.querySelectorAll('button,input,textarea,select'))b.disabled=true
 $('#send').textContent='Отправляем…'
 try{
 const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(25000)})
 if(!res.ok||!(await res.json()).ok)throw Error()
 customer={};setDate('');cart.length=0;$('#quantity').textContent='0'
 show('<div class="fields"><h3 id="modalTitle">Спасибо, заявка принята!</h3><p>Тестовая заявка отправлена разработчику. Заказ в мастерской не оформлен.</p>'+button('Закрыть','done')+'</div>')
 $('#done').onclick=close
 }catch{
 err.textContent='Нет подтверждения отправки. Проверьте соединение или свяжитесь с мастерской.'
 $('#fallback').hidden=false;$('#send').textContent='Повторить отправку'
 }finally{busy=false;for(const b of modal.querySelectorAll('button,input,textarea,select'))b.disabled=false}
 }
}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
