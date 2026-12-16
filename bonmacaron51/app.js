  const LEAD_URL = "https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec";
const $=s=>document.querySelector(s),goods=[
['Северное ассорти','Морошка и апельсин, брусника и можжевельник, черника и лаванда. Три вкуса в подарочной коробке.',3000,'626_0'],
['Ассорти из 20 макарон','Фисташка, груша с дорблю, манго с маракуйей, раффаэлло и малина.',5000,'999_0'],
['Шоколадная морошка','Баночка конфет ручной работы с пюре из морошки. Каждая похожа на настоящую ягоду.',2000,'618_2'],
['Северное сияние','Плитка бельгийского шоколада с ёлочкой из разноцветных мерцающих бусин.',1200,'627_0']],
flavors=[['Морошка и апельсин','Ягодная кислинка и яркий цитрус'],['Брусника и можжевельник','Терпкая ягода и лёгкая хвоя'],['Черника и лаванда','Мягкая сладость и цветочный аромат']],
qty=Array(7).fill(0), money=n=>n.toLocaleString('ru')+' ₽',title=i=>(goods[i]||flavors[i-4])[0]
function controls(i){return `<div class="step"><button aria-label="Убрать один — ${title(i)}" data-i="${i}" data-d="-1">−</button><b>0</b><button aria-label="Добавить — ${title(i)}" data-i="${i}" data-d="1">+</button></div>`}
$('#cards').innerHTML=goods.map(([n,d,c,img],i)=>`<article><img src="${img}.webp" alt="${n}"><h3>${n}</h3><p>${d}</p><div class="row"><strong>${money(c)}</strong>${controls(i)}</div><a href="#order" data-buy="${i}" class="btn">Выбрать</a></article>`).join('')
$('#flavors').innerHTML=flavors.map(([n,d],i)=>`<div class="row taste"><div><strong>${n}</strong><br>${d}</div>${controls(i+4)}</div>`).join('')
let items=[]
function render(){
items=[];let price=0,num=0
$('#box').innerHTML=''
qty.forEach((v,i)=>{
let b=document.querySelectorAll('.step b')[i]
b.textContent=v;b.previousSibling.disabled=!v;b.nextSibling.disabled=v>=99
if(i<4){price+=v*goods[i][2];$('[data-buy="'+i+'"]').textContent=v?'К заявке ↓':'Выбрать'}
else {num+=v;$('#box').innerHTML+=`<i class="c${i}"></i>`.repeat(v)}
if(v)items.push(title(i)+' × '+v)
})
$('#count').textContent='Макарон в наборе — '+num
$('#summary').innerHTML=qty.map((v,i)=>v?`<div class="row">${title(i)} × ${v}<button aria-label="Удалить ${title(i)}" data-remove="${i}">×</button></div>`:'').join('')||'Выберите подарок или опишите заказ в пожеланиях.'
$('#total').textContent=(price?'Подарки на '+money(price)+'. ':'')+(num?'Стоимость своего набора уточним. ':'')+($('#order select').value==='Доставка'?'Доставка рассчитывается отдельно.':'')
}
document.onclick=e=>{
let {i,d,buy}=e.target.dataset
if(e.target.dataset.remove!=null)qty[e.target.dataset.remove]=0
else if(i!=null)qty[i]+=Number(d)
else if(buy!=null)qty[buy] ||= 1
else return
render()
}
const form=$('form'),{client,phone,day,way,comment,website}=form.elements,statusBox=$('[role=status]'),send=$('form button')
day.min=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'})
way.onchange=render
render()
form.oninput=()=>{client.setCustomValidity('');phone.setCustomValidity('');statusBox.textContent=''}
form.onsubmit=async e=>{
e.preventDefault()
if(send.disabled||website.value)return
if(!client.value.trim())client.setCustomValidity('Введите имя')
if(!/^[+\d ()-]+$/.test(phone.value)||!/^([78])?\d{10}$/.test(phone.value.replace(/\D/g,'')))phone.setCustomValidity('Проверьте номер телефона')
if(!form.reportValidity())return
if(!items.length&&!comment.value.trim()){statusBox.textContent='Выберите подарок или напишите пожелания.';return}
const clean=s=>s.trim().replace(/\s+/g,' ')
const data={site:location.hostname,name:clean(client.value),phone:clean(phone.value),website:'',details:['Макет bonmacaron51',...items,$('#total').textContent,day.value,way.value].filter(Boolean).join(', '),comment:clean(comment.value)}
send.disabled=true;statusBox.textContent='Отправляем…'
try{
let r=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(30000)})
if(!r.ok||!(await r.json()).ok)throw Error()
statusBox.textContent='Спасибо, заявка принята!'
form.reset();qty.fill(0);render()
}catch{statusBox.innerHTML='Не удалось отправить. Попробуйте снова или <a href="#faq">свяжитесь с Заирой</a>.'}
finally{send.disabled=false}
}
