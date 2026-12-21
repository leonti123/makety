'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const money=n=>n.toLocaleString('ru-RU')+' ₽', clean=s=>s.trim().replace(/\s*\n\s*/g,', ').replace(/\s+/g,' '),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const lookup=i=>[...products,...gallery].find(x=>x.i==i);
const modal=$('#modal'),panel=$('#panel'),cart=[];
let busy=false,cat='Все',limit=8,customer={},focusBefore;
function toggleMenu(on){
 $('#menu').classList.toggle('on',on);$('#burger').setAttribute('aria-expanded',on)
}
$('#burger').onclick=()=>toggleMenu(!$('#menu').classList.contains('on'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key=='Escape')toggleMenu(false)})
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
const normalize=s=>s.toLowerCase().replaceAll('ё','е')
function render(reset=true){
 if(reset)limit=8
 const search=normalize($('#query').value.trim()),sort=$('#sort').selectedIndex
 const list=products.filter(x=>(cat=='Все'||x.tags.includes(cat))&&normalize([x.name,x.desc,...x.tags].join(' ')).includes(search))
 if(sort)list.sort((a,b)=>a.price&&b.price?(a.price-b.price)*(sort===1?1:-1):b.price-a.price)
 $$('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat))
 const cards=list.slice(0,limit)
 $('#grid').innerHTML=cards.map(x=>`<button class="card ${x.img?'':'compact'}" data-item="${x.i}">${x.img?`<span class="pic"><img loading="lazy" src="${x.img}" alt="" onload="this.classList.toggle('wide',this.naturalWidth/this.naturalHeight>0.9||this.naturalWidth/this.naturalHeight<0.62)"></span>`:''}<strong>${x.name}</strong><small>${x.i===9?'Монтаж и доставка + 2 000 ₽':x.tags[0]}</small><span class="cost">${price(x)}<i aria-hidden="true">+</i></span></button>`).join('')||'<div class="empty">Ничего не нашли. Попробуйте другое название или <button class="link" id="reset">сбросьте фильтры</button></div>'
 $('#more').hidden=list.length<=limit
 if(!$('#more').hidden)$('#more').textContent=`Показать ещё ${Math.min(12,list.length-limit)} из ${list.length-limit}`
 if($('#reset'))$('#reset').onclick=()=>{cat='Все';$('#query').value='';render()}
}
$('#tabs').innerHTML=['Все',...categories].map(t=>`<button>${t}</button>`).join('')
$('#tabs').onclick=e=>{if(e.target.tagName=='BUTTON'){cat=e.target.textContent;$('#query').value='';render()}}
$('#sort').onchange=$('#query').oninput=()=>render()
$('.pitch a').onclick=()=>{cat='Наборы и фонтаны';$('#query').value='';render()}
$('nav a').onclick=()=>{cat='Все';$('#query').value='';render()}
$('#more').onclick=()=>{let index=limit;limit+=12;render(false);$$('.card')[index]?.focus({preventScroll:true})}
render()
const rail=$('#rail')
rail.innerHTML=gallery.map(x=>`<button data-item="${x.i}"><img src="${x.img}" alt="">${x.name}</button>`).join('')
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
 const old=cart[index],ref=x.i>123,gar=x.i===9,digit=x.i===4
 let n=old?.qty||1
 show(`<div class="detail ${x.img?'':'bare'}">${x.img?`<img src="${x.img}" alt="${x.name}">`:''}<div class="fields">
 <h3 id="modalTitle">${x.name}</h3>
 <b class="amount">${price(x)}</b>
 <p>${ref?'Сделаем похожую композицию. Напишите, что хотите изменить, и мы уточним стоимость.':esc(x.desc||'Состав и оформление уточним при подтверждении.')}</p>
 ${digit?`<label>Число на праздник<input id="number" inputmode="numeric" maxlength="3" value="${old?.num||'6'}"></label>`:''}
 ${x.i===3?`<label>Вариант<select id="foil">${['Сердце','Звезда','Сердце с надписью','Звезда с надписью'].map((f,i)=>`<option ${i===old?.foil?'selected':''}>${f}</option>`).join('')}</select></label>`:''}
 ${notes(old?.note,ref?'Что изменить в оформлении?':undefined)}
 ${digit?'':`<div class="line"><b>${gar?'Длина, м':'Количество'}</b>${counter(n,'количество')}</div>`}
 ${button('В корзину')}</div></div>`,x.img?'large':'')
 const foil=$('#foil'),num=$('#number')
 function update(){
 if(num){num.value=num.value.replace(/\D/g,'');n=num.value.length}
 const unit=foil&&foil.selectedIndex>=2?1300:x.price||0
 $('#add').disabled=!n
 $('#add').textContent=(old?'Сохранить':ref?'Выбрать пример':'В корзину')+(unit?' · '+money(unit*n+(gar?2000:0)):'')
 if(foil)$('.amount').textContent=money(unit)
 if(!digit){$('.counter b').textContent=n;$('.counter button').disabled=n<=1}
 $('#add').onclick=()=>put({...x,qty:n,price:unit,note:clean($('#notes').value),num:num?.value,foil:foil?.selectedIndex,variant:foil?.value||num?.value||''},index)
 }
 if(num)num.oninput=update
 if(foil)foil.onchange=update
 $$('[data-step]').forEach(b=>b.onclick=()=>{n=Math.max(1,n+Number(b.dataset.step));update()});update()
}
const colors=[['Синий','#1158e0'],['Золото','#d49a34'],['Серебро','#94a7c0'],['Розовый','#ed6aa7'],['Сиреневый','#9a65d3'],['Красный','#ed354a'],['Мята','#29bfa6']]
const kinds=[0,1,53,2,90].map((id,j)=>({id,label:['Латекс','Хром','Конфетти','Сердце','Звезда'][j],p:lookup(id).price}))
function preview(num,c,counts){
 const arr=counts.flatMap((n,i)=>Array(Math.min(n,24)).fill(i)).slice(0,24),len=arr.length
 const shades=[colors[c][1],'#ffda88','#fff',colors[c][1],'#9cdcff']
 let size=Math.min(36,94/Math.sqrt(len||1))
 let balloons=arr.map((k,i)=>{
 const a=i*2.4,r=Math.sqrt(i)*size*.75,x=100+Math.cos(a)*r,y=114+Math.sin(a)*r
 let shape=k===3?'<path d="M0 29C-60-15-20-42 0-19C22-42 58-15 0 29"/>':k===4?'<path d="M0-32L10-10 33-9 16 6 21 29 0 17-21 29-16 6-33-9-10-10Z"/>':'<ellipse rx="25" ry="30"/>'
 return `<path stroke="#7899b8" fill="none" d="M${x} ${y}L101 245"/><g transform="translate(${x} ${y}) scale(${size/25})" fill="url(#g${k})">${shape}<ellipse cx="-11" cy="-13" rx="4" ry="7" fill="#ffffffb0"/>${k===2?'<path stroke="#d7a045" stroke-dasharray="2 7" stroke-width="4" d="M-17 1h34l-28 9h20"/>':''}</g>`
 }).join('')
 return `<svg viewBox="0 0 410 245" role="img" aria-label="Схема набора на ${num}"><defs>${shades.map((s,i)=>`<radialGradient id="g${i}" cx=".35" cy=".29" r=".75"><stop stop-color="#fff"/><stop offset=".35" stop-color="${s}"/><stop offset=".86" stop-color="${s}"/><stop offset="1" stop-color="#426384"/></radialGradient>`).join('')}<linearGradient id="foilNum" x2="0" y2="1"><stop stop-color="${shades[0]}"/><stop offset=".26" stop-color="#fff"/><stop offset=".4" stop-color="${shades[0]}"/><stop offset=".85" stop-color="${shades[0]}"/><stop offset="1" stop-color="#163159"/></linearGradient></defs>${balloons}<text x="${len?298:205}" y="161" font-family="Dela" font-size="${[110,144,98,65][num.length]}" text-anchor="middle" fill="url(#foilNum)" stroke="${shades[0]}" stroke-width="3">${num}</text></svg>`
}
function builder(index=-1){
 const old=cart[index];let color=old?.color||0,counts=old?.counts.slice()||[3,2,1,1,1]
 show(`<h3 id="modalTitle">Свой набор</h3><div class="build"><div class="model"><div id="preview"></div><small>Схема набора · до 24 шаров на рисунке</small></div>
 <div class="fields"><div class="line"><label for="num">Возраст</label><input id="num" maxlength="3" inputmode="numeric" value="${old?.num||$('#age').value||6}"><small>800 ₽ за цифру<br>Высота 102 см</small></div>
 <b id="color"></b><div class="swatches">${colors.map(([t,h],i)=>`<button aria-label="${t}" data-color="${i}" style="background:${h}"></button>`).join('')}</div>
 <div class="counts">${kinds.map(({label,p},j)=>`<div class="line"><b>${label}</b><small>${money(p)}</small>${counter(counts[j],label,j)}</div>`).join('')}</div>
 ${button('В корзину')}</div></div>`,'large builder')
 const inp=$('#num')
 function paint(){
 inp.value=inp.value.replace(/\D/g,'')
 const num=inp.value
 const price=num.length*800+counts.reduce((s,n,j)=>s+n*kinds[j].p,0)
 const variant=[colors[color][0]+' цвет цифр',...counts.map((n,j)=>n?kinds[j].label+' × '+n:'').filter(Boolean)].join(', ')
 $('#color').textContent='Цвет цифр · '+colors[color][0]
 $$('[data-color]').forEach((b,j)=>b.setAttribute('aria-pressed',j===color))
 $$('.counter').forEach((el,j)=>{el.querySelector('b').textContent=counts[j];el.firstChild.disabled=!counts[j]})
 $('#preview').innerHTML=preview(num,color,counts)
 $('#add').textContent=(old?'Сохранить':'В корзину')+' · '+money(price)
 $('#add').disabled=!num
 $('#add').onclick=()=>{ $('#age').value=num;put({i:-1,qty:old?.qty||1,price,name:'Набор с числом '+num,num,color,counts,variant},index)}
 }
 inp.oninput=paint
 $$('[data-color]').forEach(b=>b.onclick=()=>{color=+b.dataset.color;paint()})
 $$('[data-step]').forEach(b=>b.onclick=()=>{counts[b.dataset.id]+=Number(b.dataset.step);paint()})
 paint()
}
$('#age').oninput=e=>e.target.value=e.target.value.replace(/\D/g,'')
$('#age').onfocus=e=>e.target.select()
$('#start').onsubmit=e=>{e.preventDefault();builder()}
$$('[data-build]').forEach(el=>el.onclick=()=>builder())
function tally(){
 const mount=cart.some(x=>x.i===9),sum=cart.reduce((s,x)=>s+x.price*x.qty,0)+(mount?2000:0)
 return (mount?'Монтаж и доставка гирлянды 2 000 ₽. ':'')+(sum?'Сумма по каталогу '+money(sum):'')+(cart.some(x=>!x.price)?(sum?' + расчёт по запросу':'Стоимость уточним по заявке'):'')
}
function subtitle(x){return [x.variant,x.note].filter(Boolean).join(' · ')}
function summary(x){return x.qty+(x.i===9?' м':' шт.')+' · '+price({...x,price:x.qty*x.price,i:x.i===9?0:x.i})}
function showCart(){
 $('#quantity').textContent=cart.reduce((s,x)=>s+x.qty,0)
 show(`<div class="fields"><h3 id="modalTitle">Ваш заказ</h3>
 ${cart.length?cart.map((x,j)=>`<div class="row">${x.img?`<img src="${x.img}" alt="">`:`<span class="badge">${x.num||'✦'}</span>`}<div><b>${x.name}</b><p>${esc(subtitle(x))}</p><b>${summary(x)}</b>
 <div class="controls"><button class="link" data-edit="${j}">Изменить</button><button data-remove="${j}">Убрать</button></div></div></div>`).join('')+`<b>${tally()}</b><small>Итог с учётом доставки и пожеланий мастерская подтвердит отдельно.</small>${button('Оставить заявку','next')}`:'<p>Корзина пока пуста. Соберите свой набор или выберите готовую работу.</p>'+button('Собрать набор','buildNew')}
 <a class="link" href="#catalog" id="continue">Вернуться в каталог</a></div>`)
 if($('#next'))$('#next').onclick=checkout
 if($('#buildNew'))$('#buildNew').onclick=()=>builder()
 $('#continue').onclick=close
 $$('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);showCart()})
 $$('[data-edit]').forEach(b=>b.onclick=()=>{const j=+b.dataset.edit,x=cart[j];x.i===-1?builder(j):detail(lookup(x.i),j)})
}
$('.basket').onclick=showCart
function checkout(){
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'})
 show(`<form id="order" class="fields" novalidate>
 <h3 id="modalTitle">Заявка</h3>
 <div class="recap">${cart.map(x=>`<p><b>${x.name} · ${summary(x)}</b> ${esc(subtitle(x))}</p>`).join('')}<b>${tally()}</b></div>
 <button type="button" class="link" id="back">Изменить заказ</button>
 <label>Имя<input name="name" required autocomplete="given-name" maxlength="60"></label>
 <label>Телефон<input type="tel" name="phone" required autocomplete="tel" placeholder="+7 900 000-00-00" maxlength="24"></label>
 <div class="dates"><label>Дата праздника<input type="date" name="date" min="${today}"></label>
 <label>Время<input type="time" name="time"></label></div>
 <label>Получение<select name="method"><option>Доставка по Смоленску</option><option>Доставка по области</option><option>Обсудить с мастерской</option></select></label>
 <small id="fee"></small>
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
 customer=Object.fromEntries(new FormData(f))
 const h=customer.time?+customer.time.split(':')[0]:-1
 const fee=h<0||h===20?0:h>=8&&h<20?350:500
 $('#fee').textContent=cart.every(x=>[9,58,62,77,93,121].includes(x.i))?'Доставка уже входит в расчёт по городу. Условия для области уточним отдельно.':el.namedItem('method').selectedIndex===0&&fee?'Обычная доставка в это время '+money(fee)+'. Для крупного декора и наборов с доставкой уточним условия.':'Стоимость и время согласуем отдельно.'
 }
 sync();f.oninput=sync;$('#back').onclick=showCart
 f.onsubmit=async e=>{
 e.preventDefault();if(busy)return;sync()
 const err=$('#error')
 function invalid(key,msg){err.textContent=msg;el.namedItem(key).focus()}
 const name=clean(customer.name),phone=customer.phone.trim()
 if(!/\p{L}/u.test(name))return invalid('name','Укажите имя.')
 if(!/^\+?[\d\s()\-]+$/.test(phone)||!/^(?:7|8)?\d{10}$/.test(phone.replace(/\D/g,'')))return invalid('phone','Проверьте номер. Укажите 10 цифр или 11 с семёркой или восьмёркой.')
 if(!el.namedItem('date').validity.valid)return invalid('date','Проверьте дату праздника.')
 if(!el.namedItem('time').validity.valid)return invalid('time','Уточните время.')
 const details=clean(['Макет sto-sharov-smolensk',...cart.map(x=>[x.name,x.i>123?'фото '+x.i:'',subtitle(x),summary(x)].filter(Boolean).join(' / ')),tally(),customer.date,customer.time,customer.method].filter(Boolean).join(', '))
 const data={site:location.hostname,name,phone,details,comment:clean(customer.comment),website:customer.website}
 busy=true;err.textContent='';$('#fallback').hidden=true
 for(const b of modal.querySelectorAll('button,input,textarea,select'))b.disabled=true
 $('#send').textContent='Отправляем…'
 try{
 const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(25000)})
 if(!res.ok||!(await res.json()).ok)throw Error()
 customer={};cart.length=0;$('#quantity').textContent='0'
 show('<div class="fields"><h3 id="modalTitle">Спасибо, заявка принята!</h3><p>Тестовая заявка отправлена разработчику. Заказ в мастерской не оформлен.</p>'+button('Закрыть','done')+'</div>')
 $('#done').onclick=close
 }catch{
 err.textContent='Нет подтверждения отправки. Проверьте соединение или свяжитесь с мастерской.'
 $('#fallback').hidden=false;$('#send').textContent='Повторить отправку'
 }finally{busy=false;for(const b of modal.querySelectorAll('button,input,textarea,select'))b.disabled=false}
 }
}
  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
