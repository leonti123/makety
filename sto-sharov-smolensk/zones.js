// Примерка баннера с фотографиями шаров мастерской.
const frames=['Круглая · Ø 2 м','Прямоугольная · 2,5 × 2 м']
const arcs=['Слева','Справа','С двух сторон']
const paletteOptions=selected=>palettes.map(([title],i)=>`<option ${i===selected?'selected':''}>${title}</option>`).join('')
function drawZone(canvas,{shape,shade,side,phrase}){
 const rev=canvas.rev=(canvas.rev||0)+1
 studioPhotos.load().then(()=>{
  if(canvas.rev!==rev)return
  const c=canvas.getContext('2d')
  c.save();c.clearRect(0,0,canvas.width,canvas.height);c.scale(canvas.width/600,canvas.height/440)
  const ink=['#164080','#9f4872','#11675c','#63468d','#982538'][shade]
  c.shadowBlur=22;c.shadowOffsetY=12;c.shadowColor='#22497433'
  c.fillStyle='white';c.beginPath()
  if(shape)c.rect(89,52,422,338)
  else c.arc(300,221,169,0,Math.PI*2)
  c.fill();c.shadowColor='transparent'
  c.save();c.translate(300+(side===0?36:side===1?-36:0),222)
  const words=phrase.split(' '),lines=[]
  let ln=''
  for(const w of words){
   if(ln&&(ln+' '+w).length>12){lines.push(ln);ln=''}
   ln=ln?ln+' '+w:w
  }
  if(ln)lines.push(ln)
  c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle'
  c.font='700 54px Caveat'
  const scale=Math.min(1,205/Math.max(1,...lines.map(s=>c.measureText(s).width)),158/(lines.length*54||1))
  c.scale(scale,scale)
  lines.forEach((s,i)=>c.fillText(s,0,(i-(lines.length-1)/2)*54))
  c.restore()
  const [,main,accent]=palettes[shade]
  function garland(right,short){
   for(let i=0;i<=(short?8:14);i++){
    const t=i/14,a=2.14+t*2.7
    let x=shape?90+Math.max(0,t-.62)*555:300+168*Math.cos(a)
    let y=shape?368-Math.min(.62,t)*502:221+166*Math.sin(a)
    if(i===0&&!shape){x-=13;y+=12}
    if(right)x=600-x
    const radius=30+7*Math.cos(i*2.15),key=[main,accent,'white',main,main,'white'][i%6]
    const ox=shape?(t<.62?-1:0):Math.cos(a),oy=shape?(t<.62?0:-1):Math.sin(a)
    photoBall(c,key,x,y,radius*1.83,i*1.34)
    photoBall(c,i%3?main:'white',x+(right?-1:1)*ox*31,y+oy*31,radius*1.24,i*.55)
    photoBall(c,i%2?accent:'white',x-(right?-1:1)*ox*21,y-oy*17,20+i%3*3,i*2)
   }
  }
  garland(side===1,false)
  if(side===2)garland(true,true)
  c.restore()
 })
}
function zoneBuilder(index=-1){
 const old=cart[index]
 let shape=old?.shape??0
 show(`<h3 id="modalTitle">Соберите фотозону</h3>
 <div class="build"><div class="backdrop"><canvas id="zonePic" width="1200" height="880" role="img"></canvas></div>
 <div class="fields">
 <div class="chooseShape">${frames.map((t,i)=>`<button data-shape="${i}">${t.replace(' · ','<br>')}</button>`).join('')}</div>
 <label>Цвета шаров<select id="zoneColor">${paletteOptions(old?.shade??0)}</select></label>
 <label>Гирлянда<select id="side">${arcs.map((t,i)=>`<option ${i===old?.side?'selected':''}>${t}</option>`).join('')}</select></label>
 <label>Надпись на баннере<input id="zoneText" maxlength="36" placeholder="Например, Выпускной 2027" value="${esc(old?.phrase??'С днём рождения!')}"></label>
 <label>Площадка и пожелания<input id="notes" maxlength="220" placeholder="Зал, улица, тема праздника" value="${esc(old?.note||'')}"></label>
 <small>Это эскиз. Стоимость декора и монтажа уточним по вашей заявке.</small>
 ${button(old?'Сохранить':'Добавить в заказ')}</div></div>`,'large zone')
 const canvas=$('#zonePic')
 function update(){
  const shade=$('#zoneColor').selectedIndex,side=$('#side').selectedIndex,phrase=clean($('#zoneText').value)
  const variant=[frames[shape],palettes[shade][0],'Гирлянда '+arcs[side].toLowerCase(),phrase?'Надпись «'+phrase+'»':'Без надписи'].join(' · ')
  const item={i:-2,price:0,qty:1,name:'Фотозона',shape,shade,side,phrase,variant}
  $$('[data-shape]').forEach((el,j)=>el.setAttribute('aria-pressed',j===shape))
  canvas.setAttribute('aria-label',variant)
  drawZone(canvas,item)
  $('#add').onclick=()=>put({...item,note:clean($('#notes').value)},index)
 }
 $$('[data-shape]').forEach((el,j)=>el.onclick=()=>{shape=j;update()})
 $('#zoneColor').onchange=$('#side').onchange=$('#zoneText').oninput=update
 update()
 document.fonts.ready.then(()=>{if(canvas.isConnected)update()})
}
$$('[data-zone]').forEach(el=>el.onclick=()=>zoneBuilder())
drawZone($('#zoneMini'),{shape:0,shade:3,side:2,phrase:'Выпускной 2027'})
