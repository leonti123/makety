  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const items = [
 ['220-2','Радость','Питахайя и бабл-гам',85,'В белом бельгийском шоколаде сочетаются матча с питахайей и сироп со вкусом жвачки бабл-гам.'],
 ['223-1','Нежность','Малина и роза',100,'Малина в белом бельгийском шоколаде. Снаружи тонкие лепестки розы, внутри нежно-розовая начинка.'],
 ['227-1','Осенний грушевый пирог','Груша и корица',95,'Запечённая груша, корица и два вида шоколада, тёмный и молочный.'],
 ['225-2','Цитрусовая свежесть','Мята и лимон',85,'Белый бельгийский шоколад с мятой. В послевкусии остаётся лёгкая лимонная кислинка.'],
 ['195-1','Манговый раф','Манго, маракуйя и кофе',100,'Белый шоколад, манго и маракуйя с кофейной ноткой и щепоткой мускатного ореха.'],
 ['221-2','Вдохновение','Маракуйя и кешью',90,'В карамельный бельгийский шоколад добавляю пюре маракуйи и пасту кешью.'],
 ['222-1','Тропический аромат','Киви и ананас',85,'Пюре из киви и ананаса с белым шоколадом. Снаружи молочный шоколад и хрустящие рисовые шарики.'],
 ['226-1','Восторг','Печенье Lotus и цукаты',90,'Молочный шоколад Lactée Barry, пряное печенье с имбирём и корицей и кусочки цукатов.'],
 ['m12','Ассорти на 9','7 вкусов · 9 конфет',850,'По две конфеты «Вишня с виски» и «Малиновый букет». По одной с кайенским перцем, «Сникерс», «Пинаколада», «Бейлис» и «Пряный латте».'],
 ['m11','Ассорти на 12','6 вкусов · 12 конфет',1250,'По две каждого вкуса. Пряный латте, Бейлис, вишня с виски, Пинаколада, Малиновый букет и Сникерс.'],
 ['m10','Ассорти на 16','6 вкусов · 16 конфет',1650,'По три трюфеля «Малиновый букет», «Пряный латте», «Вишня с виски» и «Сникерс». Ещё по два со вкусом Пинаколады и Бейлиса.'],
 ['m09','Ассорти на 18','2 коробки по 9 конфет',1900,'По три трюфеля «Сникерс», «Малиновый букет», «Вишня с виски» и «Пинаколада». По два с кайенским перцем, «Пряный латте» и «Бейлис».'],
 ['m13','Пинаколада и вишня','2 вкуса · 9 конфет',860,'В одной коробке два вкуса трюфелей. Пинаколада и вишня с виски.'],
 ['m08','Малиновый букет','12 конфет',1300,'Малиновая начинка с маком и имбирём, обсыпка из фисташки и сублимированной малины.'],
 ['m07','Осенний с хурмой','9 конфет',850,'Белый бельгийский шоколад и хурма в вафельной крошке.'],
 ['m06','Вишня с коньяком','9 конфет',850,'Вяленая вишня в тёмном бельгийском шоколаде. Сверху пудра какао.'],
 ['m05','Кокос и маракуйя','9 конфет',900,'Кокосовое пюре, кислинка маракуйи, стружка кокоса и белый бельгийский шоколад.'],
 ['m04','Миндаль и лимон','9 конфет',850,'Белый шоколад с миндалём и лимонным соком. По вкусу напоминает миндальное печенье.'],
 ['m03','Кофе и грецкий орех','9 конфет',900,'Молочный и тёмный шоколад с ноткой кофе в обсыпке из грецкого ореха.'],
 ['m02','Банан и корица','9 конфет',900,'Молочный шоколад, банан и корица внутри, хрустящие банановые чипсы снаружи.'],
 ['s00','Дубайские конфеты','8 конфет',750,'Миниатюрные конфеты с начинкой дубайского шоколада, каждая на один укус.'],
 ['s01','Дубайский шоколад','Плитка · 240 г',1200,'Внутри фисташковая паста, тахини и хрустящее тесто катаифи.'],
 ['224-0','Батончик с ягодами','1 штука',90,'Шоколадные батончики с ягодами, орехами и сублиматами. Напишите в пожеланиях, какое сочетание вам нравится.'],
 ['216-0','Финики в шоколаде','Состав по запросу',0,'Финики с разными начинками. Добавьте запрос к заказу, в пожеланиях укажите количество. Цену и состав уточним отдельно.']
]
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const detail=$('#detail'),cart=$('#cart'),form=$('form'),fields=form.elements
const counts=items.map(()=>0)
let sending=false
const money=n=>n.toLocaleString('ru-RU')+' ₽'
const price=i=>items[i][3]?money(items[i][3]):'Уточнить'
const pic=i=>'img/'+items[i][0]+'.webp'
const label=i=>items[i][1]+(i<8?' ('+items[i][2]+')':'')
function qty(i){
 const n=counts[i],t=items[i][1]
 return (n?'<button type="button" data-inc="-1" aria-label="Убрать '+t+'">−</button><span>'+n+'</span>':'')+'<button type="button" data-inc="1" aria-label="Добавить '+t+'">+</button>'
}
function row(i){
 return '<div class="row">'+'<span>'+price(i)+(i<8?'<span class="unit"> / шт.</span>':'')+'</span>'+'<div class="qty" data-i="'+i+'">'+qty(i)+'</div></div>'
}
function card(i){
 const [,title,sub]=items[i]
 return '<article class="card"><button class="view" data-id="'+i+'"><span class="pic"><img decoding="async" src="'+pic(i)+'" alt="" class="'+([10,11,20,21,22,23].includes(i)?'wide':'')+'"></span><b>'+title+'</b><small>'+sub+'</small></button>'+row(i)+'</article>'
}
$('#flavors').innerHTML=items.slice(0,8).map((_,i)=>card(i)).join('')
const filters=['Все','Ассорти','Один вкус','Другие сладости']
$('.filters').innerHTML=filters.map((v,i)=>'<button data-group="'+i+'">'+v+'</button>').join('')
function filter(n){
 all('[data-group]').forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
 $('#products').innerHTML=items.map((_,i)=>i>=8&&(!n||n===(i<13?1:i<20?2:3))?card(i):'').join('')
}
filter(0)
function show(i){
 const [,title,sub,,text]=items[i]
 $('#inside').innerHTML='<img src="'+pic(i)+'" alt="'+title+'"><div class="info"><h3 id="name">'+title+'</h3><p><b>'+sub+'</b></p><p>'+text+'</p>'+row(i)+'<button class="btn" id="addDetail" data-add="'+i+'">'+(counts[i]?'К коробке':'Добавить в коробку')+'</button></div>'
 detail.showModal()
 detail.scrollTop=0
}
function selected(){return counts.map((n,i)=>i).filter(i=>counts[i])}
function totals(){
 const units=counts.reduce((s,n)=>s+n,0), sum=counts.reduce((s,n,i)=>s+n*items[i][3],0)
 return {units,total:(sum?money(sum):'')+(counts[23]?(sum?' + финики':'Цена по запросу'):'')}
}
function refresh(){
 const {units,total}=totals()
 $('.num').textContent=units
 $('.float').hidden=!units
 $('.float span').textContent='Моя коробка · '+total
 all('.total').forEach(e=>e.textContent=units?'За сладости · '+total:'Пока ничего не выбрано')
 all('.qty').forEach(el=>{el.innerHTML=qty(+el.dataset.i)})
 if($('#addDetail'))$('#addDetail').textContent=counts[+$('#addDetail').dataset.add]?'К коробке':'Добавить в коробку'
 $('#lines').innerHTML=selected().map(i=>'<div class="line"><img alt="" src="'+pic(i)+'"><div>'+items[i][1]+(i<8?'<small>'+items[i][2]+'</small>':'')+'<small>'+price(i)+' × '+counts[i]+'</small></div><div class="qty" data-i="'+i+'">'+qty(i)+'</div></div>').join('')||'<p>Добавьте конфеты или выберите готовый подарок.</p><a class="btn" href="#mix">Выбрать трюфели</a>'
 form.hidden=!units
}
refresh()
function openCart(){
 detail.close()
 $('#order').hidden=false
 $('#done').hidden=true
 cart.showModal()
 cart.scrollTop=0
}
function menu(open){
 $('#links').classList.toggle('show',open)
 $('#menu').setAttribute('aria-expanded',open)
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{
 const button=e.target.closest('button,a')
 if(button?.id==='menu')return menu(!$('#links').classList.contains('show'))
 menu(false)
 if(!button)return
 const d=button.dataset
 if(button.matches('.close,.closeDone')||button.closest('#lines a'))button.closest('dialog').close()
 if(sending)return
 if(button.matches('.open'))openCart()
 if(d.group!==undefined)filter(+d.group)
 if(d.id!==undefined)show(+d.id)
 if(d.inc){
  const q=button.parentElement,i=+q.dataset.i,scope=q.closest('dialog')||document
  counts[i]=Math.max(0,counts[i]+Number(d.inc))
  refresh()
  const next=scope.querySelector('.qty[data-i="'+i+'"] [data-inc="'+d.inc+'"]')||scope.querySelector('.qty[data-i="'+i+'"] button')
  next?.focus({preventScroll:true})
 }
 if(d.add!==undefined){
  if(!counts[d.add])counts[d.add]=1
  refresh()
  openCart()
 }
 if(button.id==='each'){
  for(let i=0;i<8;i++)counts[i]++
  refresh()
  openCart()
 }
})
for(const el of [cart,detail])el.addEventListener('click',e=>{
 const r=el.getBoundingClientRect()
 if(!sending&&e.target===el&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))el.close()
})
cart.addEventListener('cancel',e=>{if(sending)e.preventDefault()})
fields.date.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date())
form.oninput=e=>{e.target.setCustomValidity('');$('#error').textContent=''}
const clean=s=>s.replace(/\s+/g,' ').trim()
form.onsubmit=async e=>{
 e.preventDefault()
 if(sending||!selected().length)return
 for(const [key,valid,msg] of [
  ['name',/\p{L}.*\p{L}/u.test(fields.name.value),'Укажите имя'],
  ['phone',/^[+\d\s()\-]+$/.test(fields.phone.value)&&/^(?:[78])?\d{10}$/.test(fields.phone.value.replace(/\D/g,'')),'Проверьте номер телефона'],
  ['city',/\p{L}/u.test(fields.city.value),'Укажите город']]){
   if(!valid){fields[key].setCustomValidity(msg);fields[key].reportValidity();return}
 }
 const details=['Макет konfetasvoimirukami',...selected().map(i=>label(i)+' × '+counts[i]),'Сладости '+totals().total,'Город '+fields.city.value,'Получение '+fields.date.value.split('-').reverse().join('.')].map(clean).join(', ')
 const body=JSON.stringify({site:location.hostname,name:clean(fields.name.value),phone:clean(fields.phone.value),comment:clean(fields.comment.value),details,website:fields.website.value})
 sending=true
 $('#error').textContent=''
 const submit=$('form .btn')
 submit.textContent='Отправляю…'
 all('#cart button,#cart input,#cart textarea').forEach(el=>el.disabled=true)
 try{
  const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body,signal:AbortSignal.timeout(30000)})
  if(!res.ok||!(await res.json()).ok)throw Error()
  form.reset()
  counts.fill(0)
  refresh()
  $('#order').hidden=true
  $('#done').hidden=false
  cart.scrollTop=0
 }catch{
  $('#error').textContent='Отправку подтвердить не удалось. Данные сохранены в форме. Свяжитесь с Варварой по телефону или в ВК.'
 }finally{
  sending=false
  all('#cart button,#cart input,#cart textarea').forEach(el=>el.disabled=false)
  submit.textContent='Отправить заявку'
 }
}
