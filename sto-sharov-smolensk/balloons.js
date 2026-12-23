// Координаты контуров на снимках из каталога и записи 3126.
const studioPhotos=(()=>{
 const sources={
  six:[720,899],p39:[360,270],p2:[360,480],p90:[360,480],w41744:[360,480]
 }
 const clips={
  blue:['six',187,443,140,164,'M248 602C174 577 167 456 251 445C338 440 356 554 257 600L251 603Z'],
  gold:['six',174,77,141,196,'M244 270Q231 268 215 247C129 145 197 50 267 86C316 110 341 202 262 261L247 272Z'],
  clear:['p90',90,114,115,137,'M150 251C111 247 83 196 94 156Q106 112 149 116C216 116 224 207 162 248Z'],
  heart:['p2',87,23,165,161,'M166 37C78 -5 54 62 146 164L170 183Q231 138 247 78C269 11 207 19 166 37Z'],
  star:['p39',266,11,89,82,'M267 40Q269 35 294 34L316 12Q321 10 324 25L333 37L354 43Q354 48 335 59L328 92L304 78L279 88L283 61Z'],
  silver:['w41744',101,208,87,107,'M136 314C82 286 96 217 138 212C188 202 216 280 137 314Z'],
  white:['p39',250,81,56,70,'M276 147C246 134 247 83 274 84C302 81 313 126 276 147Z'],
  six:['six',368,134,313,487,document.querySelector('#outline path:last-child').getAttribute('d')]
 }
 const images={},cache=new Map()
 let ready
 function load(){
  return ready??=Promise.allSettled(Object.keys(sources).map(key=>{
   const img=images[key]=new Image()
   img.src='img/'+key+'.webp'
   return img.decode()
  })).catch(()=>{})
 }
 function get(name,filter='none'){
  const key=name+filter
  if(cache.has(key))return cache.get(key)
  const [src,x,y,w,h,d]=clips[name],img=images[src]
  if(!img?.naturalWidth)return null
  const tile=document.createElement('canvas'),ctx=tile.getContext('2d')
  tile.width=w*2;tile.height=h*2
  ctx.scale(2,2);ctx.translate(-x,-y);ctx.clip(new Path2D(d),'evenodd')
  ctx.filter=filter;ctx.drawImage(img,0,0,...sources[src])
  cache.set(key,tile)
  return tile
 }
 return {get,load}
})()
const palettes=[
 ['Синий и золото','blue','gold'],
 ['Пудровый и серебро','pink','silver'],
 ['Мята и золото','mint','gold'],
 ['Сирень и серебро','lilac','silver'],
 ['Алый и золото','red','gold']
]
function photoBall(ctx,key,x,y,width,angle=0){
 const tint={pink:'hue-rotate(110deg) brightness(1.7) saturate(.72)',mint:'hue-rotate(-59deg) brightness(1.55)',lilac:'hue-rotate(52deg) brightness(1.6) saturate(.8)',red:'hue-rotate(133deg) brightness(1.15) saturate(1.9)'}
 const tile=tint[key]?studioPhotos.get('blue',tint[key]):studioPhotos.get(...key.split('|'))
 if(!tile)return
 const h=width*tile.height/tile.width
 ctx.save();ctx.translate(x,y);ctx.rotate(angle)
 ctx.shadowColor='#172b5340';ctx.shadowBlur=width*.14;ctx.shadowOffsetY=width*.06
 ctx.drawImage(tile,-width/2,-h/2,width,h);ctx.restore()
}
const arrangement=(()=>{
 const contours=[
 'M50 20C7 20 9 135 50 135C91 135 93 20 50 20',
 'M19 48L52 20V135',
 'M18 45C29 8 87 13 80 54C77 77 27 94 18 134H84',
 'M19 29C66 3 109 52 50 74C112 80 78 161 17 125',
 'M49 19L16 94H92M71 50V136',
 'M79 21H27L22 74C87 40 112 143 41 135Q26 134 16 125',
 'M74 19C35 24 11 76 21 112C32 154 92 137 81 96C75 70 42 65 21 88',
 'M16 20H86Q39 81 37 135',
 'M50 74C11 74 13 19 50 19C87 19 89 74 50 74C7 74 7 136 50 136C93 136 93 74 50 74',
 'M23 136C59 132 89 83 80 44C71 3 10 15 18 59C23 86 55 94 79 67'
 ]
 const cache=new Map()
 const colors=['#185de6','#e1aa48','#b9cfde','#f077af','#9a69db','#e12949','#37c7ad']
 function create(w,h){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 return canvas.getContext('2d',{willReadFrequently:true})
 }
 function foil(shape,tint){
 const key=shape+tint
 if(cache.has(key))return cache.get(key)
 const w=256,h=368,mask=create(w,h),ctx=create(w,h)
 mask.scale(2,2);mask.translate(14,15);mask.lineWidth=35;mask.lineCap='round';mask.lineJoin='round'
 if(shape==='heart')mask.fill(new Path2D('M50 137 C41 127 -10 95 -10 58C-10 18 31 16 50 44C69 16 110 18 110 58C110 95 59 127 50 137Z'))
 else if(shape==='star'){mask.lineWidth=8;let star=new Path2D('M50 23Q61 45 68 58L108 65L80 93L85 132L50 115L15 132L20 93L-8 65L32 58Z');mask.fill(star);mask.stroke(star)}
 else mask.stroke(new Path2D(contours[+shape]))
 const frame=mask.getImageData(0,0,w,h),a=frame.data
 const blur=radius=>{ctx.clearRect(0,0,w,h);ctx.filter='blur('+radius+'px)';ctx.drawImage(mask.canvas,0,0);return ctx.getImageData(0,0,w,h).data}
 const broad=blur(shape==='heart'||shape==='star'?40:23),rim=blur(4)
 const rgb=tint.slice(1).match(/../g).map(s=>parseInt(s,16))
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
 const i=(y*w+x)*4+3
 if(!a[i])continue
 const edge=rim[i]/255
 const grad=step=>((broad[i-step]-broad[i+step])*0.09+(rim[i-step]-rim[i+step])*0.018)
 const nx=grad(4),ny=grad(4*w),nz=Math.sqrt(Math.max(.04,1-nx*nx-ny*ny))
 const l=(-nx*.36-ny*.8+nz*.43),reflection=ny+.16*nx+.08*Math.sin(x/34)
 const softbox=Math.exp(-((l-.9)**2)*130)+.42*Math.exp(-((reflection+.34)**2)*540)
 const seam=edge<.73?.55+.38*Math.sin(edge*50):1
 const crease=(1-edge)*Math.sin((x+y)*1.13)*.5
 const light=(.67+l*.44+.19*Math.sin(reflection*9)+crease)*seam
 const glint=(softbox*.88+.32*Math.pow(Math.max(0,1-nz),3)+.2*Math.exp(-((reflection-.54)**2)*600))*seam
 for(let j=0;j<3;j++)a[i-3+j]=rgb[j]*light+255*glint
 }
 ctx.putImageData(frame,0,0)
 if(cache.size>35)cache.delete(cache.keys().next().value)
 cache.set(key,ctx.canvas);return ctx.canvas
 }
 return function arrangement(canvas,num,c,counts,palette=0){
  const revision=canvas.revision=(canvas.revision||0)+1
  studioPhotos.load().then(()=>{
   if(revision!==canvas.revision)return
   const ctx=canvas.getContext('2d'),tone=colors[c],items=[]
   const total=counts.reduce((s,n)=>s+n,0),n=Math.min(24,total)
   let rest=counts.slice()
   while(items.length<n)for(const k of [3,0,1,2,4])if(rest[k]>0&&items.length<n){items.push(k);rest[k]--}
   const [,base,metal]=palettes[palette]
   // Ярусы подвязаны к общей точке, высота зависит от наполнения.
   const anchor=num?119:225
   const tiers=n<3?[n]:n===3?[1,2]:n===4?[1,2,1]:n===5?[2,2,1]:
    n===6?[1,2,2,1]:n===7?[1,2,3,1]:n===8?[1,2,3,2]:n===9?[2,3,2,2]:
    n===10?[2,3,3,2]:n<=12?[2,3,3,n-8]:n<=15?[2,3,4,3,n-12]:
    n===16?[2,3,4,4,3]:n<=19?[2,3,4,4,3,n-16]:[2,4,5,4,4,n-19]
   const size=Math.min(105,(num?187:248)/(1.23+(Math.max(...tiers)-1)*.71),226/(1.45+(tiers.length-1)*.62))
   const pos=[]
   let latex=0
   items.forEach((k,i)=>{
    let row=0,j=i
    while(j>=tiers[row]){j-=tiers[row];row++}
    const count=tiers[row]
    const dx=j-(count-1)/2+Math.sin(2.4*row+.45)*.13
    const x=anchor+dx*size*.72
    const y=122+size*((row-(tiers.length-1)/2)*.62+Math.sin(i*2.7)*.09+Math.abs(dx)*.08)
    const heart=['hue-rotate(63deg) brightness(1.65)','brightness(1.55) saturate(.68)','hue-rotate(63deg) brightness(1.65)','hue-rotate(-59deg) brightness(1.6)','hue-rotate(16deg)'][palette]
    const key=k===0?(latex++%3===1?'white':base):[null,metal,'clear','heart|'+heart,metal==='silver'?'star|grayscale(1) brightness(1.27)':'star'][k]
    pos.push({x,y,key,width:size*(k>2?1.17:k===1?.93:1)*(1+.045*Math.sin(i*3.8))})
   })
   ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.scale(canvas.width/450,canvas.height/300)
   ctx.lineWidth=.85;ctx.strokeStyle='#987047b3'
   const string=(x,y,b,del)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((b+x)/2+del,250,b,282);ctx.stroke()}
   for(const [j,obj] of pos.entries())string(obj.x,obj.y+size*.33,anchor,(j%3-1)*11)
   const center=n?336:225,ds=Math.min(n?1.13:1.28,(n?212:345)/(num.length*103))
   for(let i=0;i<num.length;i++){
    const x=center+((i-(num.length-1)/2)*103*ds),y=135+(i%2)*6
    string(x,y+66*ds,x-7,5)
    ctx.save();ctx.translate(x,y);ctx.rotate(i%2?.05:-.04)
    ctx.shadowOffsetY=7;ctx.shadowBlur=15;ctx.shadowColor='#20588e38'
    if(num[i]==='6'&&c===0)photoBall(ctx,'six',0,0,108*ds)
    else ctx.drawImage(foil(num[i],tone),-64*ds,-92*ds,128*ds,184*ds)
    ctx.restore()
   }
   for(const {x,y,key,width} of pos)photoBall(ctx,key,x,y,width,(x-anchor)*.004)
   if(n){ctx.fillStyle='#be872e';ctx.beginPath();ctx.ellipse(anchor,282,6,3,0,0,7);ctx.fill()}
   ctx.restore()
  })
 }
})()
