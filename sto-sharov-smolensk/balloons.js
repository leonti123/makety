// Предпросмотр по составу набора. Маски и блики строятся в браузере.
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
 function ball(ctx,k,tone,idx){
 const latex=new Path2D('M0 50C-12 44-39 27-39-5C-39-61 39-61 39-5C39 27 12 44 0 50Z')
 ctx.save()
 if(k===3||k===4){
 ctx.drawImage(foil(k===3?'heart':'star',k===3?tone:'#e7b358'),-51,-74,102,146)
 }else{
 const grad=ctx.createRadialGradient(-13,-21,2,-1,-5,51)
 let palette=k===2?['#ffffffbf','#faffff60','#bde3ee5e','#6d839480','#ffffffcc']:k===1?['#fffefa','#fff0ad','#b7721d','#78422e','#ffd069','#936136']:['#fff',tone,tone,'#1b3166',tone]
 palette.forEach((v,i)=>grad.addColorStop(([0,.26,.59,.78,.9,1])[i]||0,v))
 ctx.fillStyle=grad;ctx.fill(latex)
 ctx.clip(latex)
 if(k===2){
 for(let j=0;j<45;j++){ctx.fillStyle=['#ffffff','#efba4b','#956114','#ffec7f'][j%4];ctx.beginPath();ctx.ellipse(39*Math.sin(12.54*j*j),38*Math.cos(11.9*j),2.7,1.8,j,0,7);ctx.fill()}
 }
 const light=ctx.createLinearGradient(-40,0,39,0)
 ;['#fff8','#fff0','#fff0','#ffffff18','#ffffff80','#fff1'].forEach((v,i)=>light.addColorStop([0,.12,.58,.84,.91,1][i],v))
 ctx.fillStyle=light;ctx.fill(latex)
 ctx.fillStyle='#fffd';ctx.beginPath();ctx.ellipse(-16,-28,9,4,-.54,0,7);ctx.fill()
 ctx.fillStyle='#fffa';ctx.beginPath();ctx.ellipse(21,-26,3,6,-.54,0,7);ctx.fill()
 }
 ctx.restore()
 ctx.fillStyle=k===1?'#af7930':tone;ctx.fill(new Path2D('M0 47L-3 54H4Z'))
 }
 return function(canvas,num,c,counts){
 const ctx=canvas.getContext('2d'),tone=colors[c],items=[]
 const total=counts.reduce((s,n)=>s+n,0),n=Math.min(24,total)
 let rest=counts.slice()
 while(items.length<n)for(const k of [0,1,2,3,4])if(rest[k]>0&&items.length<n){items.push(k);rest[k]--}
 const slots=[]
 const columns=Math.max(1,Math.ceil(Math.sqrt(n*.88)))
 for(let row=0;slots.length<n;row++){
 const cols=Math.min(columns,n-slots.length)
 for(let j=0;j<cols;j++)slots.push({row,x:j-(cols-1)/2+(row%2?.13:-.13)})
 }
 const scale=Math.min(1.33,201/(columns*56+46),226/(Math.ceil(n/columns)*56+48))
 const anchor=n?107:0
 const pos=slots.map(({x,row},i)=>({x:anchor+x*56*scale,y:130+(row-(Math.ceil(n/columns)-1)/2)*56*scale+Math.sin(i*1.6)*11*scale,k:items[i]}))
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.scale(canvas.width/450,canvas.height/300)
 ctx.lineWidth=1.1;ctx.strokeStyle='#7d8498'
 const string=(x,y,b,del)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((b+x)/2+del,250,b,282);ctx.stroke()}
 for(const [j,obj] of pos.entries())string(obj.x,obj.y+20*scale,anchor,(j%3-1)*11)
 const center=n?328:225,ds=Math.min(n?1.13:1.28,(n?212:345)/(num.length*103))
 for(let i=0;i<num.length;i++){
 const x=center+((i-(num.length-1)/2)*103*ds),y=135+(i%2)*6
 string(x,y+66*ds,x-7,5)
 ctx.save();ctx.translate(x,y);ctx.rotate(i%2?.05:-.04)
 ctx.shadowOffsetY=7;ctx.shadowBlur=15;ctx.shadowColor='#20588e38'
 ctx.drawImage(foil(num[i],tone),-64*ds,-92*ds,128*ds,184*ds)
 ctx.restore()
 }
 for(let i=0;i<n;i++){
 let {x,y,k}=pos[i];ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.rotate((x-100)*.003)
 ctx.shadowBlur=8;ctx.shadowOffsetY=4;ctx.shadowColor='#0c296c38';ball(ctx,k,tone,i);ctx.restore()
 }
 if(n){
 ctx.fillStyle='#e2ac3d';ctx.beginPath();ctx.ellipse(anchor,282,9,4,0,0,7);ctx.fill()
 }
 ctx.restore()
 }
})()
