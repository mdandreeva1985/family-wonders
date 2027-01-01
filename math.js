(function(root, factory){
  'use strict';
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.FamilyWonders=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const spots=[
    {id:'toys',name:'Рядом с корзиной игрушек',icon:'🧸',easy:'Там игрушки отдыхают, когда с ними не играют. Найди их домик!',older:'Множество жильцов живут вместе, а после игры возвращаются в общий дом. Загляни рядом с ним.'},
    {id:'books',name:'Рядом с книгами на низкой полке',icon:'📚',easy:'Там на полке сказки ждут, чтобы их прочли. Посмотри рядом!',older:'Здесь целые миры умещаются между страницами. Найди низкую полку, где они ждут читателя.'},
    {id:'pillow',name:'Рядом с диванной подушкой',icon:'🛋️',easy:'Мягкая подушка на диване любит обниматься. Посмотри рядом!',older:'У неё нет рук, но она обнимает уставшую голову. Найди её на диване.'},
    {id:'shoes',name:'Рядом с домашними тапочками',icon:'🥿',easy:'Эти тапочки ждут твои ножки. Загляни рядом с ними!',older:'Два мягких друга помогают ногам не мёрзнуть дома. Поищи рядом с этой парой.'},
    {id:'bag',name:'В чистой открытой тканевой сумке',icon:'👜',easy:'Пустая сумка ждёт, когда в неё положат что-нибудь. Загляни в открытую сумку!',older:'Она ходит за покупками без ног. Найди чистую открытую сумку, которую взрослые подготовили.'},
    {id:'chair',name:'На сиденье устойчивого стула',icon:'🪑',easy:'Четыре ножки, а ходить не может. На нём мы сидим. Посмотри на сиденье!',older:'Ножки есть, но бегать не умеет; спинка есть, но сам не ложится. Проверь сиденье устойчивого стула.'},
    {id:'game',name:'Рядом с коробкой настольной игры',icon:'🎲',easy:'В коробке живёт игра, в которую можно играть всей семьёй. Поищи рядом!',older:'Тут кубики, карточки или фишки ждут своих игроков. Найди коробку настольной игры.'},
    {id:'pencils',name:'Рядом с карандашами на столе',icon:'✏️',easy:'Эти друзья помогут нарисовать дом, радугу и море. Они на столе!',older:'Они оставляют цветные дорожки на бумаге, но сами никуда не убегают. Найди карандаши на столе.'},
    {id:'plush',name:'Рядом с мягкой игрушкой на полу',icon:'🐻',easy:'Твой мягкий друг на полу любит обниматься. Посмотри рядом!',older:'Он не настоящий зверь, не разговаривает и не убегает. Мягкий друг ждёт тебя на полу.'},
    {id:'blanket',name:'Рядом со сложенным пледом',icon:'🧣',easy:'В прохладный денёк мы заворачиваемся в него. Найди сложенный плед!',older:'Это тихое облако помогает согреться без батареи. Найди сложенный плед.'},
    {id:'basket',name:'Рядом с пустой коробкой для хранения',icon:'📦',easy:'Пустая коробка любит порядок и хранит вещи. Поищи рядом!',older:'Она ничего не ест, но вмещает множество вещей. Найди пустую коробку для хранения.'},
    {id:'drawing',name:'Рядом с чистым листом бумаги на столе',icon:'📄',easy:'На этом белом листочке может появиться целая сказка. Найди его на столе!',older:'Пока на нём ничего нет, но воображение может сделать из него карту, письмо или картину. Найди чистый лист.'}
  ];
  const charades=[
    {id:'cat',icon:'🐱',text:'Покажи кошку, которая только что проснулась.',age:'all'},
    {id:'robot',icon:'🤖',text:'Пройдись как добрый робот. Остальные могут повторять.',age:'all'},
    {id:'flower',icon:'🌷',text:'Покажи, как из семечка вырастает цветок.',age:'all'},
    {id:'cloud',icon:'☁️',text:'Изобрази облако, которое тихо плывёт по небу.',age:'all'},
    {id:'bird',icon:'🐦',text:'Покажи птичку, которая учится летать. Ноги остаются на полу!',age:'all'},
    {id:'rain',icon:'🌧️',text:'Хлопками по ладоням изобрази тихий дождик.',age:'all'},
    {id:'chef',icon:'🥣',text:'Изобрази повара, который готовит волшебный суп.',age:'all'},
    {id:'balloon',icon:'🎈',text:'Покажи, как надувается воображаемый воздушный шарик.',age:'all'},
    {id:'teddy',icon:'🧸',text:'Изобрази сонного медвежонка, который потягивается.',age:'all'},
    {id:'wish',icon:'🌟',text:'Придумай доброе пожелание всей компании.',age:'all'},
    {id:'jelly',icon:'🍮',text:'Покажи желе, которое смешно дрожит на тарелке.',age:'all'},
    {id:'stars',icon:'✨',text:'Нарисуй пальцем в воздухе звезду. Пусть друзья повторят.',age:'all'},
    {id:'snail',icon:'🐌',text:'Покажи улитку, которая осторожно выглядывает из домика.',age:'all'},
    {id:'mirror',icon:'🪞',text:'Придумай три медленных движения руками — компания как зеркало повторяет.',age:'all'},
    {id:'snowman',icon:'⛄',text:'Покажи снеговика, который нежится на солнышке.',age:'all'},
    {id:'rainbow',icon:'🌈',text:'Назови три цвета, которые тебе нравятся, и покажи их воображаемой кистью.',age:'all'},
    {id:'story',icon:'📖',text:'Сочини короткую сказку из трёх предложений про говорящий подарок.',age:'older'},
    {id:'riddle',icon:'🔍',text:'Загадай слово «солнце» без самого слова, а друзья пусть отгадают.',age:'older'},
    {id:'movie',icon:'🎬',text:'Представь, что снимаешь немое кино: удивление, радость, спокойствие.',age:'older'},
    {id:'alphabet',icon:'🔤',text:'Придумай три приятных слова на одну выбранную букву.',age:'older'},
    {id:'inventor',icon:'💡',text:'Презентуй полезное вымышленное изобретение для праздников.',age:'older'},
    {id:'music',icon:'🎵',text:'Придумай короткий ритм простыми хлопками и предложи всем повторить.',age:'older'},
    {id:'detective',icon:'🕵️',text:'Покажи сыщика, который заметил очень забавную улику.',age:'older'},
    {id:'time',icon:'⏳',text:'Назови за 15 секунд как можно больше предметов, которые бывают на празднике. Можно не спешить!',age:'older'},
    {id:'planet',icon:'🪐',text:'Придумай приветствие для дружелюбного инопланетянина.',age:'older'},
    {id:'invisible',icon:'🎁',text:'Передай воображаемый необычный подарок и без слов покажи, что в нём.',age:'older'}
  ];
  const ideas=[
    {id:'draw',icon:'🎨',title:'Рисуем вместе',text:'На одном листочке по очереди добавляйте детали, пока не получится ваша общая картинка.',age:'all'},
    {id:'book',icon:'📚',title:'Сказка перед сном',text:'Откройте любимую книгу и прочитайте историю вместе. Придумайте ей новое окончание.',age:'all'},
    {id:'kindness',icon:'💛',title:'Три добрых слова',text:'По очереди скажите друг другу что-нибудь приятное и доброе.',age:'all'},
    {id:'dance',icon:'🎶',title:'Семейный танец',text:'Придумайте смешные движения на месте. Танцуйте в удобном темпе и с достаточным пространством.',age:'all'},
    {id:'tent',icon:'⛺',title:'Домик для сказок',text:'Устройте уютное место из подушек и лёгкого пледа на полу. Послушайте историю вместе.',age:'all'},
    {id:'card',icon:'💌',title:'Открытка от сердца',text:'Сделайте добрую открытку карандашами и подарите близкому человеку.',age:'all'},
    {id:'listen',icon:'👂',title:'Минута тишины',text:'Послушайте звуки вокруг, а потом расскажите, кто что услышал.',age:'all'},
    {id:'gratitude',icon:'🌟',title:'Что было хорошего?',text:'Вечером вспомните по одному хорошему моменту дня. Можно нарисовать его.',age:'all'},
    {id:'colour',icon:'🌈',title:'Цвет дня',text:'Выберите любимый цвет и найдите взглядом пять предметов этого цвета дома.',age:'all'},
    {id:'photo',icon:'🖼️',title:'Семейные воспоминания',text:'Посмотрите старые семейные фотографии дома (не нужно загружать их в интернет) и расскажите истории.',age:'all'},
    {id:'picnic',icon:'🍎',title:'Домашний пикник',text:'Постелите лёгкую скатерть на полу. С разрешения взрослого возьмите подходящий перекус.',age:'all'},
    {id:'animals',icon:'🐾',title:'Угадай зверя',text:'Показывайте любимых животных движениями рук. Остальные угадывают.',age:'all'},
    {id:'cards',icon:'🃏',title:'Настольный вечер',text:'Выберите знакомую игру из тех, что уже есть дома. Играйте ради веселья.',age:'all'},
    {id:'paper',icon:'📝',title:'Бумажная фантазия',text:'Сложите из бумаги веер или кораблик вместе со взрослым. Можно просто нарисовать.',age:'all'},
    {id:'play',icon:'🧸',title:'Театральный день',text:'Придумайте маленькое представление с мягкими игрушками для всей семьи.',age:'all'},
    {id:'questions',icon:'💬',title:'Пять интересных вопросов',text:'Спросите близких о любимой книге, игре, цвете, мечте и месте. Каждый может не отвечать.',age:'older'},
    {id:'map',icon:'🗺️',title:'Карта чудес',text:'Нарисуйте карту вымышленного острова и придумайте его добрых жителей.',age:'older'},
    {id:'poem',icon:'📜',title:'Семейное стихотворение',text:'Придумайте по одной смешной или доброй строчке и соберите общий стих.',age:'older'},
    {id:'quiz',icon:'🧠',title:'Своя викторина',text:'Каждый придумывает один интересный и добрый вопрос, остальные отвечают.',age:'older'},
    {id:'wishlist',icon:'☀️',title:'Идеи на выходные',text:'На бумаге напишите или нарисуйте три бесплатных дела, которые хотите сделать вместе.',age:'older'},
    {id:'comic',icon:'✏️',title:'Комикс на четверых',text:'Разделите лист на четыре части и нарисуйте историю по одному кадру.',age:'older'}
  ];
  function checkAge(age){if(age!=='young'&&age!=='older')throw new RangeError('age');return age}
  function pick(list,count,rng=Math.random){if(!Number.isInteger(count)||count<0||count>list.length)throw new RangeError('count');const shuffled=list.slice();for(let i=shuffled.length-1;i>0;i--){const r=rng();if(!Number.isFinite(r)||r<0||r>=1)throw new RangeError('rng');const j=Math.floor(r*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}return shuffled.slice(0,count)}
  function allowed(list,age){checkAge(age);return list.filter(x=>x.age==='all'||age==='older')}
  function hunt(age,giftId,rng=Math.random,previous=[]){checkAge(age);const gift=spots.find(x=>x.id===giftId);if(!gift)throw new RangeError('unknown gift spot');const count=age==='young'?5:7;const list=spots.filter(x=>x.id!==giftId);let route=pick(list,count-1,rng);if(route.every((x,i)=>x.id===previous[i]?.id)&&list.length>route.length){route[0]=list.find(x=>!route.some(y=>y.id===x.id));}return [...route,gift].map((spot,i)=>({id:spot.id,spot:spot.name,icon:'✷',clue:age==='young'?spot.easy:spot.older,number:i+1,last:i===count-1}))}
  function makeCharades(age,rng=Math.random,previous=[]){const list=allowed(charades,age);const count=age==='young'?8:12;let found=pick(list,count,rng);if(found.every((x,i)=>x.id===previous[i]?.id)&&list.length>count)found[0]=list.find(x=>!found.some(y=>y.id===x.id));return found}
  function makeCalendar(age,rng=Math.random,previous=[]){const list=allowed(ideas,age);const count=7;let found=pick(list,count,rng);if(found.every((x,i)=>x.id===previous[i]?.id)&&list.length>count)found[0]=list.find(x=>!found.some(y=>y.id===x.id));return found}
  function replaceIdea(age,calendar,index,rng=Math.random){const list=allowed(ideas,age);if(calendar.length!==7||!Number.isInteger(index)||index<0||index>=calendar.length)throw new RangeError('index');const available=list.filter(x=>!calendar.some(existing=>existing.id===x.id));const result=calendar.slice();result[index]=pick(available,1,rng)[0];return result}
  return {spots,checkAge,pick,hunt,makeCharades,makeCalendar,replaceIdea};
});
