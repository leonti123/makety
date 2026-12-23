const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const work=new Image()
work.src='img/heart.webp'
const edge=`M138 779 L137 239 L289 237 L300 229 Q283 215 306 208 L330 199 L346 154 Q353 145 366 161 Q390 190 407 194 L429 180 Q436 114 473 89 Q498 65 533 68 Q578 70 595 134 Q605 154 640 162 Q688 176 692 221 Q694 256 667 286 L644 304 L605 320 L579 329 L587 362 Q590 380 614 399 Q629 414 604 416 L593 424 L559 431 L563 448 L554 451 L564 474 L548 464 L540 473 L546 730 Q597 715 602 750 Q594 728 549 747 L550 751 Q587 745 587 763 Q571 753 550 758 L557 769 L548 767 L522 781 L510 783 L499 788 L480 775 L434 775 Q412 793 401 791 Q416 788 422 775 L361 775 L382 784 L374 787 L342 775 L325 776 Q309 810 285 775 L267 776 L243 793 L264 799 L249 805 L233 795 L224 821 L212 829 L219 777 L211 777 L184 822 L169 830 L201 778 Z`
const cardClip=new Path2D(edge)
const decor=new Path2D(`M0 0 H750 V880 H0 Z M119 212 L294 212 L290 245 L295 249 L294 264 Q276 254 271 268 L254 268 L260 281 L250 278 L256 294 Q218 292 216 329 Q216 362 245 375 L220 407 L233 419 L211 430 Q232 428 248 445 L236 452 L248 464 L235 479 Q243 486 252 489 L266 504 L277 558 Q283 570 303 552 L329 539 L339 536 L326 565 L353 560 L377 552 L401 574 L409 565 L416 568 L423 556 L441 565 L446 554 Q475 563 487 512 L499 518 L509 498 L526 500 L527 479 L562 458 L574 780 L106 791 Z`)
const bow=new Path2D(`M193 726 Q201 701 238 727 Q267 729 271 755 Q271 767 242 755 L255 762 L269 761 C295 746 305 746 331 763 Q346 750 367 743 Q382 712 405 729 C428 742 427 769 455 711 Q473 686 504 745 L546 729 L615 722 V850 H160 L221 737 Q194 740 193 726`)
function paint(canvas,custom){
 const c=canvas.getContext('2d')
 c.setTransform(2,0,0,2,-222,-88)
 c.clearRect(111,44,602,802)
 c.save();c.clip(cardClip)
 const original=()=>c.drawImage(work,0,0,750,1000)
 original()
 if(custom){
  const g=c.createLinearGradient(138,400,555,750)
  g.addColorStop(0,'#fff');g.addColorStop(.52,'#fcf9f4');g.addColorStop(1,'#fffcf6')
  c.fillStyle=g;c.fillRect(100,226,450,560)
  c.strokeStyle='#c69851';c.lineWidth=1.6;c.strokeRect(153,253,377,510)
  c.save();c.clip(decor,'evenodd');original();c.restore()
  c.save();c.beginPath();c.ellipse(237,594,78,117,0,0,Math.PI*2);c.clip()
  if(portrait){
   let w=portrait.naturalWidth,h=portrait.naturalHeight,r=Math.max(156/w,234/h)*Number($('#zoom').value)
   c.drawImage(portrait,159-(w*r-156)*$('#x').value/100,477-(h*r-234)*$('#y').value/100,w*r,h*r)
  }else{
   c.fillStyle='#f6ead6';c.fillRect(150,460,180,255)
   c.fillStyle='#885a22';c.textAlign='center';c.font='22px "Golos Text"'
   c.fillText('Ваше',237,588);c.fillText('фото',237,616)
  }
  c.restore();c.beginPath();c.ellipse(237,594,81,120,0,0,Math.PI*2);c.stroke()
  c.save();c.clip(bow);original();c.restore()
  let msg=$('#words').value.trim()
  let lines=[],size=53
  const w=194
  do{
   size--;lines=[]
   c.font=size+'px "Great Vibes", "Golos Text", sans-serif'
   for(let paragraph of msg.split('\n')){
    let row=''
    for(let word of paragraph.trim().split(/\s+/)){
     let more=(row?row+' ':'')+word
     if(c.measureText(more).width<=w)row=more
     else{
      if(row)lines.push(row)
      row=''
      for(let letter of word){
       if(c.measureText(row+letter).width>w){lines.push(row);row=''}
       row+=letter
      }
     }
    }
    lines.push(row)
   }
  }while(lines.length*size*1.12>124&&size>7)
  const fit=!!msg&&size>=23&&lines.length*size*1.12<=124
  $('#space').textContent=!msg?'Введите поздравление':fit?'Надпись помещается':'Для читаемой надписи сократите текст или уберите переносы'
  $('#space').classList.toggle('warn',!fit)
  $('#save').disabled=$('#choose').disabled=!fit
  c.textAlign='center';c.fillStyle='#52341f';c.textBaseline='middle'
  if(lines.length*size*1.12<=124)lines.forEach((s,i)=>c.fillText(s,422,644+(i-(lines.length-1)/2)*size*1.12))
 }
 c.restore()
}
let portrait=null
function draw(){
 if(!work.naturalWidth)return
 paint($('#preview'),true)
 for(const crop of [$('#closeup'),$('#typing')]){
  const ctx=crop.getContext('2d')
  ctx.clearRect(0,0,crop.width,crop.height)
  ctx.drawImage($('#preview'),44,784,862,724,0,0,862,724)
 }
}
work.decode().then(()=>{paint($('#mainCard'),false);draw()})
document.fonts.ready.then(draw)
