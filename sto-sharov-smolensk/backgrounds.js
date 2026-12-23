const cutouts={
 "img/p11.webp": [
  540,
  720
 ],
 "img/p38.webp": [
  540,
  720
 ],
 "img/p15.webp": [
  540,
  720
 ],
 "img/p46.webp": [
  540,
  720
 ],
 "img/p0.webp": [
  554,
  1200
 ],
 "img/p1.webp": [
  554,
  1200
 ],
 "img/p101.webp": [
  720,
  960
 ],
 "img/p107.webp": [
  279,
  604
 ],
 "img/p110.webp": [
  279,
  604
 ],
 "img/p115.webp": [
  554,
  1200
 ],
 "img/p117.webp": [
  279,
  604
 ],
 "img/p16.webp": [
  540,
  717
 ],
 "img/p2.webp": [
  900,
  1200
 ],
 "img/p3.webp": [
  423,
  1080
 ],
 "img/p30.webp": [
  720,
  960
 ],
 "img/p31.webp": [
  540,
  720
 ],
 "img/p33.webp": [
  900,
  675
 ],
 "img/p37.webp": [
  540,
  720
 ],
 "img/p39.webp": [
  900,
  675
 ],
 "img/p4.webp": [
  1060,
  1060
 ],
 "img/p40.webp": [
  540,
  720
 ],
 "img/p41.webp": [
  540,
  720
 ],
 "img/p42.webp": [
  540,
  720
 ],
 "img/p47.webp": [
  540,
  720
 ],
 "img/p5.webp": [
  475,
  604
 ],
 "img/p50.webp": [
  540,
  720
 ],
 "img/p51.webp": [
  540,
  720
 ],
 "img/p52.webp": [
  540,
  720
 ],
 "img/p53.webp": [
  554,
  1200
 ],
 "img/p56.webp": [
  900,
  1200
 ],
 "img/p59.webp": [
  540,
  1170
 ],
 "img/p6.webp": [
  540,
  720
 ],
 "img/p63.webp": [
  540,
  720
 ],
 "img/p64.webp": [
  540,
  540
 ],
 "img/p65.webp": [
  540,
  720
 ],
 "img/p67.webp": [
  498,
  1080
 ],
 "img/p68.webp": [
  540,
  663
 ],
 "img/p7.webp": [
  540,
  720
 ],
 "img/p72.webp": [
  540,
  1141
 ],
 "img/p73.webp": [
  540,
  1142
 ],
 "img/p74.webp": [
  540,
  1141
 ],
 "img/p75.webp": [
  540,
  1142
 ],
 "img/p76.webp": [
  720,
  960
 ],
 "img/p79.webp": [
  605,
  807
 ],
 "img/p8.webp": [
  640,
  542
 ],
 "img/p82.webp": [
  540,
  734
 ],
 "img/p83.webp": [
  900,
  1200
 ],
 "img/p86.webp": [
  540,
  540
 ],
 "img/p89.webp": [
  540,
  571
 ],
 "img/p90.webp": [
  900,
  1200
 ],
 "img/p92.webp": [
  540,
  720
 ],
 "img/p93.webp": [
  540,
  630
 ],
 "img/p94.webp": [
  900,
  1200
 ],
 "img/p95.webp": [
  554,
  1200
 ],
 "img/p96.webp": [
  540,
  961
 ],
 "img/w3148.webp": [
  720,
  960
 ],
 "img/w3137.webp": [
  720,
  960
 ],
 "img/w41744.webp": [
  900,
  1200
 ],
 "img/w41740.webp": [
  554,
  1200
 ],
 "img/w44802.webp": [
  900,
  1200
 ],
 "img/w3126.webp": [
  865,
  1080
 ],
 "img/w3145.webp": [
  720,
  960
 ],
 "img/w3059.webp": [
  720,
  960
 ],
 "img/w3138.webp": [
  720,
  540
 ],
 "img/w3107.webp": [
  720,
  960
 ]
}
// Снимок и маска имеют одинаковые пропорции в системе координат SVG.
let instance=0
const edges={
 'img/p79.webp':'0,0 100,0 100,96 0,96',
 'img/p64.webp':'0,0 100,0 100,82 0,82',
 'img/p37.webp':'0,0 73,0 73,100 0,100',
 'img/p110.webp':'0,0 100,0 100,86 64,97 57,93 35,80 35,54 28,49 41,48 34,43 34,26',
 'img/p51.webp':'10,0 100,0 100,96 10,96',
 'img/p52.webp':'0,0 100,0 100,100 0,100 0,53 8,47 6,41 0,38',
}
function showcase(x,detail=false){
 const size=cutouts[x.img]
 if(!size)return ''
 const [w,h]=size,id='cutout'+(++instance),edge=edges[x.img]
 return `<span class="showcase">
 <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${x.name}">
 <defs><mask id="${id}" style="mask-type:alpha"><image width="${w}" height="${h}" href="${x.img.replace('img/','img/masks/')}" preserveAspectRatio="none"/></mask>
 ${edge?`<clipPath id="${id}edge"><polygon points="${edge}" transform="scale(${w/100} ${h/100})"/></clipPath>`:''}</defs>
 <image width="${w}" height="${h}" href="${x.img}" mask="url(#${id})" ${edge?`clip-path="url(#${id}edge)"`:''}/>
 </svg>
 ${detail?`<img hidden src="${x.img}" alt="${x.name}"><button type="button" class="viewOriginal" aria-pressed="false">Исходное фото</button>`:''}
 </span>`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('.viewOriginal')
 if(!b)return
 const wrap=b.parentElement,original=wrap.classList.toggle('original')
 b.setAttribute('aria-pressed',original)
 b.textContent=original?'Светлый фон':'Исходное фото'
 wrap.querySelector('img').hidden=!original
})
