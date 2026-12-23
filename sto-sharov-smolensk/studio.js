const occasions=[
 [
  {
   "i": 51000,
   "name": "Звёзды на синем занавесе",
   "img": "img/event-3-6180.webp",
   "source": "photo-152938960_457246180"
  },
  {
   "i": 51001,
   "name": "Золотой дождик в детском саду",
   "img": "img/event-3-5827.webp",
   "source": "photo-152938960_457245827"
  },
  {
   "i": 51002,
   "name": "Сцена с золотыми звёздами",
   "img": "img/event-6-7765.webp",
   "source": "photo-152938960_457247765"
  },
  {
   "i": 51003,
   "name": "Белый баннер с золотом",
   "img": "img/event-3-6187.webp",
   "source": "photo-152938960_457246187"
  },
  {
   "i": 51004,
   "name": "Круг с зеленью",
   "img": "img/event-3-6186.webp",
   "source": "photo-152938960_457246186"
  },
  {
   "i": 51005,
   "name": "Радуга со звёздами",
   "img": "img/event-3-6184.webp",
   "source": "photo-152938960_457246184"
  },
  {
   "i": 51006,
   "name": "Фотозона с солнцем",
   "img": "img/event-3-6181.webp",
   "source": "photo-152938960_457246181"
  },
  {
   "i": 51007,
   "name": "Радуга из шаров",
   "img": "img/event-3-6183.webp",
   "source": "photo-152938960_457246183"
  },
  {
   "i": 51008,
   "name": "Серебряные цифры на сцене",
   "img": "img/event-3-6185.webp",
   "source": "photo-152938960_457246185"
  },
  {
   "i": 51009,
   "name": "Цветы и фонтаны",
   "img": "img/event-3-4186.webp",
   "source": "photo-152938960_457244186"
  },
  {
   "i": 51010,
   "name": "Прощай, детский сад!",
   "img": "img/event-3-4192.webp",
   "source": "photo-152938960_457244192"
  },
  {
   "i": 51011,
   "name": "Ромашки и солнце",
   "img": "img/event-6-1694.webp",
   "source": "photo-152938960_457241694"
  }
 ],
 [
  {
   "i": 51012,
   "name": "Гирлянда по контуру входа",
   "img": "img/event-5-9077.webp",
   "source": "photo-152938960_456239077"
  },
  {
   "i": 51013,
   "name": "Гирлянда в цветах вывески",
   "img": "img/event-11-0941.webp",
   "source": "photo-152938960_457240941"
  },
  {
   "i": 51014,
   "name": "Открытие магазина",
   "img": "img/event-5-5497.webp",
   "source": "photo-152938960_457245497"
  },
  {
   "i": 51015,
   "name": "Бело-золотая арка",
   "img": "img/event-5-9048.webp",
   "source": "photo-152938960_456239048"
  },
  {
   "i": 51016,
   "name": "Гирлянда над стендом",
   "img": "img/event-5-9045.webp",
   "source": "photo-152938960_456239045"
  },
  {
   "i": 51017,
   "name": "Разноцветная арка",
   "img": "img/event-5-9084.webp",
   "source": "photo-152938960_456239084"
  }
 ],
 [
  {
   "i": 51018,
   "name": "Ёлки у входа в ресторан",
   "img": "img/event-3150-0.webp",
   "source": "wall-152938960_3150"
  },
  {
   "i": 51019,
   "name": "Звёзды и шары в зале",
   "img": "img/event-6-5514.webp",
   "source": "photo-152938960_457245514"
  },
  {
   "i": 51020,
   "name": "Хвойная гирлянда на лестнице",
   "img": "img/event-3151.webp",
   "source": "wall-152938960_3151"
  },
  {
   "i": 51021,
   "name": "Огни на фасаде Grand Hall",
   "img": "img/event-6-5511.webp",
   "source": "photo-152938960_457245511"
  },
  {
   "i": 51022,
   "name": "Банты над столиками",
   "img": "img/event-3150-4.webp",
   "source": "wall-152938960_3150"
  },
  {
   "i": 51023,
   "name": "Хвойные колонны с лентами",
   "img": "img/event-6-5510.webp",
   "source": "photo-152938960_457245510"
  }
 ]
]

const moscowToday=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'})
function setDate(value){
 customer.date=value
 const title=value?'Заказ на '+value.split('-').reverse().join('.'):'Дата заказа'
 $('[data-date] span').textContent=title
 $('[data-date]').setAttribute('aria-label',value?title+', изменить дату':'Выбрать дату заказа')
}
$('[data-date]').onclick=()=>{
 show(`<form id="dateForm" class="fields"><h3 id="modalTitle">Когда нужны шары?</h3>
 <label>Дата заказа<input name="day" type="date" min="${moscowToday()}" required value="${customer.date||''}"></label>
 <p>Сохраним дату для всего заказа. Мастерская подтвердит её после заявки.</p>
 ${button('Сохранить дату','saveDay')}</form>`)
 $('#dateForm').onsubmit=e=>{e.preventDefault();setDate(e.target.elements.day.value);close()}
}
$$('[data-fountain]').forEach(el=>el.onclick=()=>builder(-1,true))
arrangement($('#fountainMini'),'',0,[3,2,1,1,1])
const themes=[
 ['Выпускные','От детского сада до выпускного бала','Выберите оформление сцены, фотозону для класса или декор всего зала. В пожеланиях укажите год выпуска и название школы или сада.','Собрать фотозону',()=>zoneBuilder()],
 ['Входные группы','Гирлянды для входа','Обрамим дверь или витрину шарами в цветах вывески. Гирлянда стоит 500 ₽ за метр, монтаж и доставка по Смоленску ещё 2 000 ₽ за заказ.','Рассчитать по длине',()=>detail(lookup(9))],
 ['Новый год','Ёлки, огни и украшения для зала','Украшаем входы хвойными гирляндами, наряжаем ёлки и подвешиваем звёзды над столиками. Покажите, какой пример подойдёт для вашей площадки.','Новогодний каталог',()=>{cat='Новый год';priceMode=false;$('#query').value='';render();$('#catalog').scrollIntoView()}]
]
$('#eventTabs').innerHTML=themes.map(([t],i)=>`<button data-theme="${i}">${t}</button>`).join('')
function theme(index,expanded=false){
 const [,title,intro,action,open]=themes[index],list=occasions[index]
 $$('[data-theme]').forEach((el,j)=>el.setAttribute('aria-pressed',j===index))
 $('#occasionTitle').textContent=title
 $('#occasionIntro').textContent=intro
 $('#occasionAction').textContent=action
 $('#occasionAction').onclick=open
 $('#eventPhotos').innerHTML=list.slice(0,expanded?list.length:3).map(x=>`<button data-item="${x.i}"><img loading="lazy" src="${x.img}" alt=""><span>${x.name} ↗</span></button>`).join('')
 $('#eventMore').textContent=expanded?'Свернуть подборку':'Показать ещё '+(list.length-3)
 $('#eventMore').setAttribute('aria-expanded',expanded)
 $('#eventMore').onclick=()=>{theme(index,!expanded);if(expanded)$('#events').scrollIntoView()}
}
$$('[data-theme]').forEach((el,j)=>el.onclick=()=>theme(j))
theme(0)

const articles=[
 [2,'Как выбрать место для фотозоны','Сначала проверьте, помещаются ли в кадр все гости. Оставьте место перед баннером для фотографа и посмотрите, как падает свет в часы праздника. Для детского дня рождения подойдут любимые герои, для свадьбы можно собрать арку с цветами.','img/event-3-6187.webp'],
 [4,'Как оформить открытие магазина','Начните с фасада. У входа можно повторить форму проёма гирляндой или поставить полукруглую арку. Внутри достаточно нескольких акцентов, например фонтанов у касс. Для расчёта сообщите дату открытия, чем занимается магазин и какие цвета вы хотите видеть.','img/event-5-9077.webp'],
 [9,'Как продлить полёт шаров','Мы обрабатываем шары перед выдачей. Дома поставьте фонтан подальше от солнечного окна, батареи и кондиционера. Оставьте шарикам место, чтобы они не задевали острые углы мебели.','img/w3059.webp'],
 [0,'Шарик по имени Пуф','Сказка о красном шарике, который однажды отпустил верёвочку. Ветер подхватил его и понёс над городом. Впереди у Пуфа знакомство с Бризом и Алисой, полёты над цветущими садами и вечерние истории о путешествиях.'],
 [1,'Можно ли принести свои шары?','В мастерской выбирают латекс из Таиланда и Италии. С привычным материалом проще предсказать, как шар поведёт себя после наполнения. В статье рассказываем, почему отказываемся надувать некоторые шары, купленные в другом месте.'],
 [3,'Пять идей на 14 февраля','Самый простой вариант сюрприза — несколько шаров на длинных лентах. Для подарка можно соединить в фонтане фольгированные сердца и латекс, а для украшения комнаты выбрать объёмное сердце или пару сердец.'],
 [5,'Игры с шариками для взрослых','Попробуйте командный танец. Гости встают цепочкой, удерживая шары между собой без помощи рук. Задача команды — пройти под музыку весь маршрут и сохранить цепочку. Ещё в подборке есть игры для пар.'],
 [6,'11 идей для творчества','У надутого шара есть и другая роль. Он может стать круглой основой для поделки. Например, на него можно наклеить внахлёст осенние листья, дать им высохнуть и убрать основу. В статье собраны и другие идеи.'],
 [8,'Интересные факты о шариках','Почему длинные шары подходят для моделирования фигур и как изменилась работа декораторов с появлением латекса? В архиве мастерской собраны истории о форме и применении воздушных шаров.']
]
function bookshelf(expanded=false){
 $('#reading').innerHTML=articles.slice(0,expanded?articles.length:3).map(([,title,,img],i)=>`<button data-article="${i}">${img?`<img loading="lazy" src="${img}" alt="">`:''}<span>${title} <i>↗</i></span></button>`).join('')
 $$('[data-article]').forEach((b,j)=>b.onclick=()=>{
  const [id,title,body,img]=articles[j]
  show(`<article class="fields reading"><h3 id="modalTitle">${title}</h3>${img?`<img src="${img}" alt="">`:''}<p>${body}</p><a class="link" href="https://vk.ru${articlePaths[id]}" target="_blank" rel="noopener">Статья целиком в ВК ↗</a></article>`)
 })
 $('#readMore').setAttribute('aria-expanded',expanded)
 $('#readMore').textContent=expanded?'Свернуть статьи':'Ещё 6 статей'
 $('#readMore').onclick=()=>{bookshelf(!expanded);if(expanded)$('#journal').scrollIntoView()}
}
bookshelf()

const articlePaths=["/@sto_sharov_smolensk-sharik-po-imeni-puf","/@sto_sharov_smolensk-pochemu-my-ne-naduvaem-kitaiskie-shary-ili-naduite-nashi-sha","/@sto_sharov_smolensk-fotozona-svoimi-rukami-idei-organizacii-sovremennyh-fotozon","/@sto_sharov_smolensk-5-originalnyh-sposobov-pozdravleniya-vozdushnymi-sharami-na","/@sto_sharov_smolensk-oformlenie-sharami-na-otkrytie-magazina","/@sto_sharov_smolensk-veselye-igry-i-konkursy-s-sharikami-dlya-vzroslyh","/@sto_sharov_smolensk-11-genialnyh-idei-ispolzovaniya-vozdushnogo-sharika-dlya-soz","/@sto_sharov_smolensk-naduvaite-shariki-doktor-pokazal-uprazhneniya-kotorye-pomogu","/@sto_sharov_smolensk-interesnye-fakty-o-vozdushnyh-sharikah","/@sto_sharov_smolensk-nedopustimye-usloviya-dlya-vozdushnyh-sharov","/@sto_sharov_smolensk-poluchi-svou-skidku-na-zakaz"]
