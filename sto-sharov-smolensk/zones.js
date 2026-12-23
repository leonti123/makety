// Примерка по фотографиям выпускных из альбома 290905612.
const frames=['Круглая · Ø 2 м','Прямоугольная · 2,5 × 2 м']
const arcs=['Слева','Справа','С двух сторон']
const motifs=['Только текст','Звёзды','Сердца','Веточки']
const paletteOptions=selected=>palettes.map(([title],i)=>`<option ${i===selected?'selected':''}>${title}</option>`).join('')
const zoneTones=[
 ['Как на фото',null,'#895125'],['Синий','#184684','#143873'],['Пудровый','#c47c91','#953957'],
 ['Сиреневый','#9369b1','#5d3977'],['Изумрудный','#007665','#025547'],['Серебристый','#9099aa','#394256']
]
const zonePhotos=[]
function getScene(shape){
 if(!zonePhotos[shape]){
  const img=new Image()
  img.src='img/event-3-'+(shape?'6187':'6186')+'.webp'
  zonePhotos[shape]=img.decode().then(()=>img)
 }
 return zonePhotos[shape]
}
// Локальные акценты на гроздьях шаров. Свет и тени берутся из оригинала.
const clusters=[
 [
 'M808 560Q847 526 884 552Q935 501 969 537L979 578Q1042 646 959 681L935 680Q892 700 858 681L819 652Q762 618 808 560Z',
 'M178 873Q180 817 222 837Q248 825 259 851Q303 852 310 887L375 888Q438 841 466 906Q476 943 447 971L369 985L317 967L278 940L236 932L196 908Z',
 'M866 1096Q898 1046 954 1070Q1021 1114 966 1176Q908 1210 869 1161Z',
 'M37 372Q104 364 111 432L83 441L42 432Q26 395 37 372ZM39 621Q43 581 87 587Q123 600 114 642Q96 667 68 666Z'
 ],
 [
 'M718 29Q737 -6 775 18Q802 14 820 48Q884 24 889 76L873 96L849 160L813 145L803 120L822 92L785 77L759 85Z',
 'M810 142Q847 154 879 161Q904 175 883 202L827 194Z',
 'M739 303Q740 243 803 247L865 232Q953 209 948 280L927 311Q983 338 962 386L924 399L897 354L870 352L851 328L789 360L752 345Z',
 'M697 481L758 447Q792 463 804 437L838 444L877 523Q893 618 797 605L771 536L714 513Z',
 'M211 608Q217 548 274 558Q322 588 289 628Q237 663 211 608Z'
 ]
]
function tintCluster(c,shape,color){
 if(!color)return
 c.save()
 c.globalCompositeOperation='color';c.globalAlpha=.87;c.fillStyle=color
 for(const d of clusters[shape])c.fill(new Path2D(d))
 c.restore()
}
function zoneLetter(c,shape,phrase,ink,motif,mirror,both){
 const x=both?(shape?540:510):shape?493:559,y=shape?256:559
 c.save()
 c.translate(x,y)
 // Возвращаем читаемое направление надписи при переносе гирлянды.
 if(mirror)c.scale(-1,1)
 if(!shape){c.transform(1,.02,-.05,1,0,0)}
 const w=shape?(both?407:467):338
 const lines=[]
 let line=''
 for(const word of phrase.split(' ')){
  if(line&&(line+' '+word).length>13){lines.push(line);line=''}
  line=line?line+' '+word:word
 }
 if(line)lines.push(line)
 c.fillStyle=ink;c.strokeStyle=ink;c.textAlign='center';c.textBaseline='middle'
 c.font='700 92px Caveat'
 const scale=Math.min(1,w/Math.max(1,...lines.map(s=>c.measureText(s).width)),(motif?142:197)/(lines.length*89||1))
 c.save();c.translate(0,motif?-8:0);c.scale(scale,scale)
 lines.forEach((s,i)=>c.fillText(s,0,(i-(lines.length-1)/2)*87))
 c.restore()
 if(motif){
  c.translate(0,86)
  c.lineWidth=2.2;c.lineCap='round'
  if(motif===3){
   for(const direction of [1,-1]){
    c.save();c.scale(direction,1)
    c.stroke(new Path2D('M0 5Q44 10 101 -12'))
    for(let i=0;i<5;i++){
     c.save();c.translate(i*17+10,5-i*i*.55);c.rotate(i%2?.48:-1)
     c.fill(new Path2D('M0 0 Q7 -8 19 0 Q6 7 0 0'));c.restore()
    }
    c.restore()
   }
  }else{
   const symbol=new Path2D(motif===1?'M0 -18Q2 -2 14 0Q2 2 0 18Q-2 2 -14 0Q-2 -2 0 -18':'M0 12C-28 -7 -8 -20 0 -8C8 -20 28 -7 0 12')
   for(const i of [-1,0,1]){
    c.save();c.translate(i*36,0);if(i)c.scale(.62,.62);c.fill(symbol);c.restore()
   }
  }
 }
 c.restore()
}
function drawZone(canvas,{shape,shade,side,phrase,motif=0}){
 const rev=canvas.rev=(canvas.rev||0)+1
 const w=shape?1080:1013,h=shape?810:1000,offset=shape?0:219
 canvas.width=w;canvas.height=h
 getScene(shape).then(img=>{
  if(canvas.rev!==rev)return
  const c=canvas.getContext('2d')
  const [,tone,ink]=zoneTones[shade]
  c.save()
  const mirror=side===0
  if(mirror){c.translate(w,0);c.scale(-1,1)}
  c.translate(0,-offset)
  c.drawImage(img,0,0)
  tintCluster(c,shape,tone)
  // Подложка с тем же направлением света, что на полотне.
  c.save()
  const panel=shape?'M179 117H444V165H647V302H319V223H179Z':'M415 445H730V546H635V681H434V553H415Z'
  const grad=shape?c.createLinearGradient(237,134,562,342):c.createRadialGradient(515,352,26,509,354,385)
  const stops=shape?['#c1cbd2','#bfc9cf','#bec7ce','#bdc6ce','#b8c0c9','#b6bdc7']:['#e3e5e6','#d3d8d8','#c4c9c7','#bbbfbc','#b1b5b2','#a5a7a5']
  stops.forEach((v,i)=>grad.addColorStop(i/5,v))
  c.fillStyle=grad
  const path=new Path2D(panel)
  c.filter='blur(8px)'
  c.fill(path);c.fill(path)
  c.restore()
  // Второй акцент повторяет боковую часть той же гирлянды.
  if(side===2){
   c.save()
   const width=shape?332:287
   const slice=document.createElement('canvas')
   slice.width=width;slice.height=h
   const b=slice.getContext('2d')
   b.translate(w,-offset);b.scale(-1,1)
   b.drawImage(img,0,0);tintCluster(b,shape,tone)
   b.resetTransform();b.globalCompositeOperation='destination-in'
   const fade=b.createLinearGradient(width-78,0,width,0)
   fade.addColorStop(0,'black');fade.addColorStop(1,'transparent')
   b.fillStyle=fade;b.fillRect(0,0,width,h)
   c.drawImage(slice,0,offset);c.restore()
  }
  zoneLetter(c,shape,phrase,ink,motif,mirror,side===2)
  c.restore()
 }).catch(()=>{if(canvas.id==='zonePic'&&canvas.isConnected)$('#sceneStatus').textContent='Фото не загрузилось. Проверьте соединение.'})
}
function zoomScene(selector){
 const el=$(selector)
 el.onclick=()=>{
  const enlarged=el.classList.toggle('zoomed')
  el.setAttribute('aria-expanded',enlarged)
  el.setAttribute('aria-label',enlarged?'Уменьшить пример':'Увеличить пример')
  modal.scrollTop=0
 }
}
function zoneBuilder(index=-1,initial='С днём рождения!'){
 const old=cart[index]
 let shape=old?.shape??0
 show(`<h3 id="modalTitle">Соберите фотозону</h3>
 <div class="build"><button id="enlargeZone" class="backdrop" aria-label="Увеличить пример" aria-expanded="false"><canvas id="zonePic" width="1013" height="1000" role="img"></canvas><i aria-hidden="true">⤢</i></button>
 <div class="fields">
 <div class="chooseShape">${frames.map((t,i)=>`<button data-shape="${i}">${t.replace(' · ','<br>')}</button>`).join('')}</div>
 <label>Надпись на баннере<input id="zoneText" maxlength="36" placeholder="Например, Выпускной 2027" value="${esc(old?.phrase??initial)}"></label>
 <div class="zonePair">
 <label>Цвет акцента<select id="zoneColor">${zoneTones.map(([t],i)=>`<option ${i===old?.shade?'selected':''}>${t}</option>`).join('')}</select></label>
 <label>Гирлянда<select id="side">${arcs.map((t,i)=>`<option ${i===(old?.side??1)?'selected':''}>${t}</option>`).join('')}</select></label>
 </div>
 <label>Декор надписи<select id="motif">${motifs.map((t,i)=>`<option ${i===(old?.motif??1)?'selected':''}>${t}</option>`).join('')}</select></label>
 <label>Площадка и пожелания<input id="notes" maxlength="220" placeholder="Зал, улица, тема праздника" value="${esc(old?.note||'')}"></label>
 <small id="sceneStatus">Пример на фото мастерской. Оттенки и стоимость монтажа уточним по заявке.</small>
 ${button(old?'Сохранить':'Добавить в заказ')}</div></div>`,'large zone')
 const canvas=$('#zonePic')
 function update(){
  const shade=$('#zoneColor').selectedIndex,side=$('#side').selectedIndex,phrase=clean($('#zoneText').value),motif=$('#motif').selectedIndex
  const variant=[frames[shape],'Акцент · '+zoneTones[shade][0],'Гирлянда '+arcs[side].toLowerCase(),phrase?'Надпись «'+phrase+'»':'Без надписи',motif?motifs[motif]:''].filter(Boolean).join(' · ')
  const item={i:-2,price:0,qty:1,name:'Фотозона',shape,shade,side,phrase,motif,variant}
  $$('[data-shape]').forEach((el,j)=>el.setAttribute('aria-pressed',j===shape))
  canvas.setAttribute('aria-label',variant)
  drawZone(canvas,item)
  $('#add').onclick=()=>put({...item,note:clean($('#notes').value)},index)
 }
 zoomScene('#enlargeZone')
 $$('[data-shape]').forEach((el,j)=>el.onclick=()=>{shape=j;update()})
 $('#zoneColor').onchange=$('#side').onchange=$('#motif').onchange=$('#zoneText').oninput=update
 update()
 document.fonts.ready.then(()=>{if(canvas.isConnected)update()})
}
$$('[data-zone]').forEach(el=>el.onclick=()=>zoneBuilder())
document.fonts.ready.then(()=>drawZone($('#zoneMini'),{shape:0,shade:0,side:1,phrase:'Выпуск 2027',motif:1}))
