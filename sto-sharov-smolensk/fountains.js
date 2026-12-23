// Основу выбирают по целой фотографии. Дополнительные шары считаем по прайсу.
const sets=[38,46,16,40,107].map(lookup)
const extras=[2,90,1,53].map(lookup)
function photoBuilder(index=-1,drafts={}){
 const old=cart[index],draft=drafts.photo||old
 let pick=draft?.pick??0
 const more=draft?.more?.slice()||extras.map(()=>0)
 show(`<h3 id="modalTitle">Соберите фонтан</h3>
 <div class="build">
 <div class="photoChoice">
 <div id="basePic"><img alt=""><span></span></div>
 <div id="setOptions">${sets.map((x,j)=>`<button data-base="${j}" aria-label="${x.name}"><img src="${x.img}" alt=""></button>`).join('')}</div>
 </div>
 <div class="fields">
 <div class="baseHead"><b id="setTitle"></b><b id="setCost"></b></div>
 <p id="setDesc"></p>
 <div class="extraList"><b>Добавить к набору</b>
 ${extras.map((x,j)=>`<div class="line"><img src="${x.img}" alt=""><span>${['Сердце','Звезда','Хром','Конфетти'][j]}<small>+ ${money(x.price)}</small></span>${counter(more[j],x.name,j)}</div>`).join('')}</div>
 <label>Цвета и пожелания<input id="notes" placeholder="Например, бантики в цвет платья" maxlength="180" value="${esc(draft?.note||'')}"></label>
 ${button('В корзину')}
 <button id="customSet" class="link">Собрать по одному шару и добавить цифры</button>
 </div></div>`,'large photoSet')
 function update(){
  const x=sets[pick],image=$('#basePic img')
  image.src=x.img;image.alt=x.name
  $('#basePic span').textContent=x.caption||'Основа фонтана'
  $('#setTitle').textContent=x.name
  $('#setCost').textContent=money(x.price)
  $('#setDesc').textContent=x.desc
  $$('[data-base]').forEach((el,j)=>el.setAttribute('aria-pressed',j===pick))
  $$('.extraList .counter').forEach((el,j)=>{el.querySelector('b').textContent=more[j];el.firstChild.disabled=more[j]===0})
  const price=more.reduce((sum,n,j)=>sum+n*extras[j].price,x.price)
  const variant=more.map((n,j)=>n?extras[j].name+' × '+n:'').filter(Boolean).join(', ')
  $('#add').textContent=(old?'Сохранить':'В корзину')+' · '+money(price)
  $('#add').onclick=()=>put({i:-3,name:'Фонтан «'+x.name+'»',pick,more:more.slice(),variant:variant?'Дополнительно · '+variant:'Базовый состав',price,qty:1,img:x.img,note:clean($('#notes').value)},index)
 }
 $$('[data-base]').forEach((b,j)=>b.onclick=()=>{pick=j;update()})
 $$('[data-step]').forEach(b=>b.onclick=()=>{more[b.dataset.id]+=Number(b.dataset.step);update()})
 $('#customSet').onclick=()=>{
  drafts.photo={pick,more,note:$('#notes').value}
  builder(index,true,drafts)
 }
 update()
}
