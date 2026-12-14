'use strict'
const $ = selector => document.querySelector(selector)
const $$ = selector => [...document.querySelectorAll(selector)]
const leadUrl = 'https://script.google.com/macros/s/AKfycby3_mdaCfx-Kv0MWD1RiwXnmTO47GtAS9zrH0WZsPcyeEGYHIRrXQjAU_EtMCfIypOW/exec'
const gifts = [
  ['mix','Ягодное ассорти','Наборы','В одной коробке клубника с малиной, ореховой крошкой и золотистым декором. На фото белый и молочный шоколад.'],
  ['red','Букет с голубикой','Букеты','Клубника в шоколаде, красная ягодная крошка и свежая голубика в алой упаковке.'],
  ['heart','Мандариновое сердце','Композиции','Свежая клубника и мини-мандарины в коробке в форме сердца. Количество ягод зависит от их размера.',false],
  ['sweet','Сладкая жизнь','Наборы','Десять ягод в белом и молочном шоколаде. Для украшения используем миндаль, фисташки, клубничную и шоколадную стружку.'],
  ['blue','В шляпной коробке','Композиции','Свежая клубника с голубикой в розовой коробке с атласным бантом.',false],
  ['banana','Клубника и бананы','Наборы','Восемь ягод клубники и четыре порции банана на палочках. На фото белый и молочный шоколад, арахис и сублимированная малина.'],
  ['fir','Букет с нобилисом','Букеты','Зимний букет с живой хвоей и ёлочными шарами. Из 21 ягоды семь оставляем без шоколада.'],
  ['ring','Ягодные пончики','Наборы','Два пончика из свежих ягод в одной коробке с клубникой и голубикой в шоколаде.']
]
const business = ['box','Наборы для компаний','','Выберите сочетание для всех наборов. Для каждой точки укажите адрес или название офиса и количество подарков. В демо используйте вымышленные адреса.']
const menu = $('#menu')
function toggleMenu(show) {
  menu.setAttribute('aria-expanded', String(show))
  $('#nav').classList.toggle('open', show)
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') === 'false')
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false) })
document.addEventListener('keydown', e => {if (e.key === 'Escape' && $('#nav').classList.contains('open')) {toggleMenu(false);menu.focus()}})
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>'
const featured = [gifts[0],gifts[6],gifts[4]]
let slide = 0
function rotate(step) {
  slide = (slide + step + 3) % 3
  const [id,title] = featured[slide]
  $('#cover').src = 'img/' + id + '.webp'
  $('#cover').alt = title
  $('#choose').innerHTML = title + arrow
}
$('.prev').onclick = () => rotate(-1)
$('.next').onclick = () => rotate(1)
$('#choose').onclick = () => openGift(featured[slide])
$('#corporate').onclick = () => openGift(business)
for (const gift of gifts) {
  const [id,title,category] = gift
  const button = document.createElement('button')
  button.className = 'card'
  button.dataset.category = category
  button.innerHTML = '<div><img src="img/'+id+'.webp" alt=""></div><span>'+title+arrow+'</span>'
  button.onclick = () => openGift(gift)
  $('.grid').append(button)
}
for (const type of ['Все','Наборы','Букеты','Композиции']) {
  const button = document.createElement('button')
  button.textContent = type
  button.setAttribute('aria-pressed',String(type==='Все'))
  button.onclick = () => {
    $$('.filters button').forEach(el => el.setAttribute('aria-pressed',String(el === button)))
    $$('.card').forEach(el => el.hidden = type !== 'Все' && type !== el.dataset.category)
  }
  $('.filters').append(button)
}

const dialog = $('dialog'), form = $('form'), field = form.elements
const submit = $('button[type=submit]')
let gift, sending = false
function clearError() {
  $('.error').textContent = ''
  $('.fallback').hidden = true
  $$('[aria-invalid]').forEach(i => i.removeAttribute('aria-invalid'))
}
function fail(input, text) {
  input.setAttribute('aria-invalid','true')
  input.focus()
  $('.error').textContent = text
}
function resetScroll() {
  dialog.scrollTop = $('.content').scrollTop = 0
  $('#title').focus({preventScroll:true})
}
function stage(review) {
  clearError()
  $('#options').hidden = review
  $('#contacts').hidden = !review
  submit.textContent = review ? 'Отправить тестовую заявку' : 'Перейти к заявке'
  resetScroll()
}
function openGift(item) {
  gift = item
  form.reset()
  form.hidden = false
  $('#success').hidden = true
  $('.product').src = 'img/'+item[0]+'.webp'
  $('.product').alt = item[1]
  $('#title').textContent = item[1]
  $('#desc').textContent = item[3]
  $('#choc').hidden = item[4] === false
  $('#routes').hidden = item !== business
  $('.rows').replaceChildren()
  if (item === business) addRow()
  updateTotal()
  dialog.showModal()
  stage(false)
}
function closeDialog() { if (!sending) dialog.close() }
dialog.addEventListener('cancel', e => { if (sending) e.preventDefault() })
dialog.onclick = e => { if(e.target === dialog) closeDialog() }
$('.close').onclick = $('.done').onclick = closeDialog
$('#back').onclick = () => stage(false)
const rows = () => $$('.row')
function addRow() {
  const row = document.createElement('div')
  row.className = 'row'
  row.innerHTML = '<label>Адрес или офис<input class="place" type="text" maxlength="90" placeholder="Например, офис 1"></label><label>Наборов<input class="qty" type="number" min="1" max="9999" step="1" inputmode="numeric" value="1"></label><button type="button" class="remove"><svg><use href="#cross"/></svg></button>'
  $('.rows').append(row)
  row.querySelector('button').onclick = () => {
    row.remove()
    clearError()
    updateTotal()
    $('#add').focus()
  }
  updateTotal()
  if(rows().length>1) row.querySelector('input').focus()
}
$('#add').onclick = addRow
function updateTotal() {
  const list = rows()
  list.forEach((row,i)=>{
    const remove = row.querySelector('button')
    remove.disabled = list.length === 1
    remove.setAttribute('aria-label','Удалить адрес '+(i+1))
  })
  const qty = $$('.qty')
  const valid = qty.every(q => q.value && q.validity.valid)
  $('output').textContent = gift === business ?
    (valid ? 'Всего наборов: '+qty.reduce((n,q) => n + Number(q.value),0) : 'Проверьте количество') : ''
}
form.oninput = () => {clearError();updateTotal()}
function order() {
  const tastes = $$('#choc input:checked').map(i => i.value)
  const details = [gift[1]]
  if (!$('#choc').hidden && tastes.length) details.push('Шоколад: '+tastes.join(' + '))
  if (gift === business) {
    details.push($('output').textContent)
    rows().forEach(row=>details.push(row.querySelector('.place').value.trim()+' × '+Number(row.querySelector('.qty').value)))
  }
  return details
}
const clean = str => str.trim().replace(/\s*[\r\n\u2028\u2029]+\s*/g, ', ')
function samaraDate() {
  return new Date(Date.now()+4*3600000).toISOString().slice(0,10)
}
field.date.min = samaraDate()
form.onsubmit = async e => {
  e.preventDefault()
  if (sending || field.website.value) return
  clearError()
  if (!$('#options').hidden) {
    for (const row of rows()) {
      const address = row.querySelector('.place'), qty = row.querySelector('.qty')
      if (!address.value.trim()) return fail(address,'Укажите адрес или название офиса.')
      if (!qty.value || !qty.validity.valid) return fail(qty,'Введите целое число наборов от 1 до 9999.')
    }
    $('.summary').textContent = order().slice(1).join('\n')
    stage(true)
    return
  }
  const date = field.date.value
  if (field.date.validity.badInput || (date && date < samaraDate())) return fail(field.date,'Укажите сегодняшнюю или будущую дату.')
  if (!/\p{L}/u.test(field.name.value)) return fail(field.name,'Укажите ваше имя.')
  const phone = field.phone.value.trim()
  if (!/^\+?[0-9 ()-]+$/.test(phone) || !/^[78]?\d{10}$/.test(phone.replace(/\D/g,''))) return fail(field.phone,'Проверьте номер. Например, +7 999 000-00-00.')
  const details = order()
  if (date) details.push('Дата: '+date.split('-').reverse().join('.'))
  const data = {site:location.hostname, name:clean(field.name.value), phone, details:clean('Макет krissberry-samara, '+details.join(', ')), comment:clean(field.comment.value), website:''}
  sending = true
  const disabled = [submit,$('#back'),$('.close'),...$$('#contacts input,textarea')]
  disabled.forEach(el => el.disabled = true)
  submit.textContent = 'Отправляем…'
  const controller = new AbortController()
  const timer = setTimeout(()=>controller.abort(),25000)
  try {
    const res = await fetch(leadUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:controller.signal})
    if (!res.ok || !(await res.json()).ok) throw Error()
    form.hidden = true
    $('#success').hidden = false
    $('#title').textContent = 'Спасибо, заявка принята!'
    resetScroll()
  } catch {
    $('.error').textContent = 'Не удалось подтвердить отправку. Данные сохранены в форме. Для заказа свяжитесь со студией.'
    $('.fallback').hidden = false
  } finally {
    clearTimeout(timer)
    sending = false
    disabled.forEach(el => el.disabled = false)
    submit.textContent = 'Отправить тестовую заявку'
  }
}
