// Пример размещения текста на фольгированном шаре.
function lettering(canvas,star,color,phrase){
 const c=canvas.getContext('2d')
 c.save()
 c.clearRect(0,0,canvas.width,canvas.height)
 c.scale(canvas.width/600,canvas.height/600)
 c.translate(300,275)
 const shape=new Path2D(star?
 'M-13 -233Q0 -255 13 -233L99 -97L254 -78Q280 -74 261 -50L144 64L166 219Q169 247 140 235L0 167L-140 235Q-169 247 -166 219L-144 64L-261 -50Q-280 -74 -254 -78L-99 -97Z':
 'M0 -149C129 -303 338 -176 241 6C198 90 76 162 12 226Q0 239 -12 226C-76 162 -198 90 -241 6C-338 -176 -129 -303 0 -149Z')
 c.lineWidth=2;c.strokeStyle='#916039'
 c.stroke(new Path2D(star?'M0 164Q-16 216 4 249T0 370':'M0 225Q-21 253 4 288T0 370'))
 c.shadowBlur=canvas.width*.045;c.shadowColor='#0639804a';c.shadowOffsetY=canvas.height*.031
 c.fillStyle=color;c.fill(shape);c.shadowColor='transparent'
 c.save();c.clip(shape)
 function glaze(x,y,w,h,angle,alpha){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(w,h)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,alpha);g.addColorStop(1,'#ffffff00')
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 for(let [w,t] of [[155,.04],[100,.06],[62,.07],[40,.12],[24,.23],[10,.25],[4,.3]]){
  c.lineWidth=w;c.strokeStyle='rgba(25,2,43,'+t+')';c.stroke(shape)
 }
 c.lineJoin='round'
 c.save();c.scale(.973,.973);c.strokeStyle='#ffffffaa';c.lineWidth=2;c.stroke(shape)
 c.setLineDash([1,5,3,7]);c.strokeStyle='#ffffff72';c.lineWidth=12;c.stroke(shape);c.restore()
 c.save();c.scale(.9,.9);c.strokeStyle='#ffffff3d';c.lineWidth=6;c.stroke(shape);c.restore()
 if(star){
  glaze(0,-153,25,76,0,'#ffffffd9')
  glaze(-173,-33,65,21,-.19,'#ffffffed')
  glaze(150,-32,45,19,-.1,'#ffffff86')
  glaze(111,157,24,52,-.65,'#ffffffa1')
 }else{
  glaze(-150,-142,89,52,-.45,'#ffffffbf')
  glaze(-161,-148,63,18,-.46,'#fffffffd')
  glaze(137,-166,64,18,.19,'#ffffffd9')
  glaze(208,-94,20,60,-.32,'#ffffffb5')
  glaze(-112,83,115,13,.74,'#ffffffbb')
  glaze(129,69,101,10,-.8,'#ffffffb5')
 }
 c.restore()
 const text=phrase.trim().replace(/\s+/gu,' ')
 if(text){
  const max=star?212:300
  let lines=[],size
  for(size=76;size>=14;size-=2){
   c.font='700 '+size+'px '+(size>=42?'Caveat, Golos':'Golos')
   lines=[]
   let row=''
   for(let word of text.split(' ')){
    if(row&&c.measureText(row+' '+word).width>max){lines.push(row);row=''}
    if(row)row+=' '
    for(let a of word){
     if(c.measureText(row+a).width>max){lines.push(row);row=''}
     row+=a
    }
   }
   if(row)lines.push(row)
   if(lines.length*size*1.1<=(star?154:198))break
  }
  c.translate(0,star?27:-15);c.rotate(-.05)
  c.textAlign='center';c.textBaseline='middle'
  c.fillStyle=['#1158e0','#9a65d3','#ed354a'].includes(color)?'#fff':'#102751'
  c.shadowBlur=canvas.width*.004;c.shadowColor='#12244950'
  lines.forEach((s,i)=>c.fillText(s,0,(i-(lines.length-1)/2)*size*1.1,max))
 }
 c.restore()
 canvas.setAttribute('aria-label',(star?'Звезда':'Сердце')+(text?' с надписью «'+text+'»':' без надписи'))
}
