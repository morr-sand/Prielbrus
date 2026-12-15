'use strict';
const $=s=>document.querySelector(s),link=([t,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+t+' ↗</a>';
const urls=["https://ostrovok.ru/hotel/russia/kabardino-balkar_republic_tegenekli/mid8748771/elbrus_plaza_hotel/","https://ostrovok.ru/hotel/russia/terskol/mid8869519/otel_moon/","https://ostrovok.ru/hotel/russia/southern_russia_elbrus/mid7809870/sky_elbrus_hotel/","https://ostrovok.ru/hotel/russia/kabardino-balkar_republic_tegenekli/mid11176522/safina_complex_aparthotel/","https://ostrovok.ru/hotel/russia/terskol/mid7727621/ozon_7_vershin/","https://ostrovok.ru/hotel/russia/kabardino-balkar_republic_tegenekli/mid9990856/ozon_village/"];
const hotels=[
['Эльбрус Плаза','Тегенекли, ул. Балкарская, 36а','9,2','14 отзывов','7 000'],
['Moon Hotel','Терскол, ул. Баксанская, 19','8,6','18 отзывов','8 877'],
['Скай Эльбрус','Эльбрус, ул. Эльбрусская, 34','9,3','22 отзыва','9 901'],
['Сафина','Тегенекли, ул. С. Э. Хаджиева, 31','8,7','9 отзывов','5 173'],
['Ozon Семь вершин','Терскол, Иткол, 9а','9,0','53 отзыва','12 824'],
['Ozon Village','Тегенекли, ул. Балкарская, 1а, стр. 1','9,6','4 отзыва','29 689']];
const passport=n=>'https://base.garant.ru/414840'+n+'/';
const eco='https://ecotropy.ru/catalog/kabardino-balkariya/cheget-polyana-narzanov/',valley='https://geomerid.com/ru/place/ushele-reki-adyl-su-prielbrysie/overview/',che='https://33ways.ru/rossija/cheget/',liftReport='https://www.tourister.ru/responses/id_47508';
const days=[
['От Чегета до Поляны Нарзанов',3,'3 км в одну сторону','Первая прогулка проходит вдоль Баксана. От поляны Чегет до минеральных источников около 3 км по лесной тропе без затяжных подъёмов. Такой маршрут подходит для знакомства с горами в первый день.',[['Описание экотропы',eco],['Паспорт маршрута',passport(989)]]],
['К слиянию Шхельды и Адыл-Суу',4,'Туда и обратно','У села Эльбрус в Баксан впадает Адыл-Суу. Отсюда дорога идёт вверх по ущелью до альплагеря «Шхельда» у слияния рек Шхельды и Адыл-Суу. Обратный путь проходит по той же дороге.',[['Ущелье Адыл-Суу',valley],['История альплагеря','https://alpfederation.ru/news/3440/']]],
['К водопаду Терскол',6,'7,8 км туда и обратно','Из села Терскол тропа поднимается по долине к леднику. В верхней части ущелья путь к водопаду сворачивает к реке. За переправой начинается короткий крутой подъём к скалам.',[['Паспорт маршрута',passport(853)],['О водопаде','https://kavkaz.travel/attractions/121/vodopad-terskol']]],
['День отдыха',0,'','На пятый день запланирован самый трудный поход за неделю — к озеру Донгуз-Орун-Кёль. Накануне рекомендуется отдохнуть и восстановить силы, особенно тем, кто не привык к длительным подъёмам в горах.',[]],
['Пеший подъём к озеру Донгуз-Орун-Кёль',8,'9,4 км туда и обратно','От поляны Чегет до озера 4,7 км пешком. Тропа поднимается по склону над лесом, откуда видно Баксанское ущелье. На последнем участке внизу появляется озеро. Обратно на поляну ведёт та же тропа.',[['Паспорт маршрута',passport(993)],['Пешком с гидом из Нальчика','https://experience.tripster.ru/experience/123819/']]],
['От Джантугана до Рысьего урочища',4,'3,8 км туда и обратно','Маршрут проходит по верхней части ущелья Адыл-Суу. Выше по течению от альплагеря «Шхельда» расположена база «Джантуган». Отсюда до каскада в Рысьем урочище 1,9 км.',[['Паспорт маршрута',passport(985)],['Река Адыл-Суу','https://geomerid.com/ru/place/reka-adyl-su-prielbrusie/overview/']]],
['На Чегет по канатной дороге',2,'Две очереди кресельной дороги','От поляны Чегет до верхней смотровой площадки ведут две очереди кресельной дороги. Первая проходит над сосновым лесом и горными лугами. У кафе «Ай» нужно пересесть на второй подъёмник. Спуск проходит с той же пересадкой.',[['Станции и схема подъёма',che],['Фотографии подъёма',liftReport]]]];
const stops=[
[1,'Начало экотропы на Чегете',43.24803,42.52682,'Указатель на Поляну Нарзанов стоит у края соснового леса. За ним начинается широкая тропа. На открытых участках она выходит к берегу Баксана, а в лесу есть крытые места для отдыха.',[['eco6','Указатель на Поляну Нарзанов'],['eco3','Тропа в сосновом лесу'],['eco2','Баксан у тропы'],['eco1','Место для отдыха в лесу']]],
[1,'Источники на Поляне Нарзанов',43.2473,42.5599,'Вода из источников стекает по камням в небольшие ручьи. Их русла легко узнать по рыжему цвету. Такой налёт образуется, когда растворённое в воде железо окисляется на воздухе.',[['nar1','Минеральный источник на Поляне Нарзанов'],['eco7','Рыжий налёт на камнях у источника'],['nar4','Ручей с минеральной водой среди деревьев']]],
[2,'Долина Адыл-Суу',43.248017,42.637223,'У входа в ущелье с дороги видны оба склона долины. Внизу между деревьями проходит светлая полоса русла Адыл-Суу. Ближе к реке видны валуны, которые остались здесь после схода селя в 2017 году.',[['adyl.jpg','Долина Адыл-Суу и русло реки'],['lower','Валуны в нижней части ущелья']]],
[2,'Река Шхельда в сосновом лесу',43.2282,42.6529,'Перед впадением в Адыл-Суу Шхельда течёт через сосновый лес между крупными камнями. У самой Адыл-Суу русло шире, по берегам лежит галька. Рядом с местом встречи рек в 1946 году открылся альплагерь «Шхельда».',[['river','Шхельда в сосновом лесу'],['fork','Адыл-Суу у слияния рек'],[300,'Тропа в ущелье Шхельды']]],
[3,'Тропа по ущелью Терскол',43.2617,42.5151,'За селом дорога выходит на открытые луга. Впереди, в глубине ущелья, виден ледник Терскол. По мере подъёма широкая дорога сменяется каменистой тропой.',[[216,'Тропа по ущелью и ледник Терскол'],[219,'Дом с дерновой крышей у дороги'],[202,'Вид из ущелья в сторону Баксанской долины'],[201,'Каменистый участок тропы']]],
[3,'Мостки через реку Терскол',43.288533,42.506339,'Примерно в 3,4 км от села тропа пересекает реку по узким деревянным мосткам. От переправы до водопада остаётся около 550 м. В одну сторону отсюда виден водопад на скальной стене, в другую — заснеженные вершины Когутая.',[['bridges','Деревянные мостки через Терскол'],['frombridge','Водопад со стороны переправы'],['kogutai','Вид от мостков на Когутай']]],
[3,'Водопад Терскол',43.288672,42.500221,'Вблизи хорошо видно, как вода падает с края скалы несколькими струями. За ними выступают ряды базальтовых столбов. Они образовались при остывании лавы на склоне Эльбруса. При охлаждении порода сжималась и трескалась, разделяясь на многогранные колонны.',[[225,'Водопад Терскол и базальтовые столбы'],['terskol.jpg','Рододендроны у водопада'],[224,'Вид на водопад с луга по пути обратно']]],
[5,'Озеро Донгуз-Орун-Кёль',43.224671,42.49341,'С тропы хорошо видна вытянутая форма озера между горными склонами. Ручьи с ледников приносят в озеро мельчайшие частицы породы. Они рассеивают свет и придают воде бирюзовый оттенок. На мелководье у берега сквозь воду видно дно.',[[111,'Донгуз-Орун-Кёль со склона Чегета'],[112,'Мелководье у берега'],['lake.jpg','Озеро на фоне горного массива']]],
[6,'Альпбаза «Джантуган»',43.218855,42.693285,'На берегу Адыл-Суу расположена учебно-спортивная база МГТУ имени Н. Э. Баумана. На архивном снимке 1967 года виден верхний палаточный городок альплагеря. Пешая часть маршрута начинается у верхней границы базы и идёт вдоль реки.',[['mg','Корпус базы «Джантуган» у реки (публикация 2010 года)'],['arch','Палаточный городок, 1967 год'],[6,'Тропа вдоль Адыл-Суу']]],
[6,'Каскад Адыл-Суу в Рысьем урочище',43.216579,42.712833,'В Рысьем урочище Адыл-Суу спускается по каменным уступам. Между валунами поток делится на несколько струй. У пешеходного моста заканчивается короткий маршрут, отсюда тропа ведёт обратно к базе.',[['cascade','Каскад на реке Адыл-Суу'],[8,'Речные пороги между валунами'],[0,'Долина в верховьях Адыл-Суу'],[5,'Узкая тропа на берегу Адыл-Суу']]],
[7,'Средняя станция «Чегет-2»',43.241413,42.507133,'На высоте около 2 750 м находится круглое кафе «Ай». С площадки рядом с ним видны Баксанское ущелье и посёлок Терскол. В ясную погоду над противоположным склоном хорошо видны обе вершины Эльбруса.',[['cheget-11','Станция «Чегет-2»'],['cheget-12','Кафе «Ай»'],['cheget-13','Баксанское ущелье со средней станции']]],
[7,'Верхняя смотровая площадка «Чегет-3»',43.241004,42.497510,'На высоте около 3 000 м заканчивается вторая очередь кресельной дороги. Это самая высокая смотровая площадка на летнем маршруте. Отсюда видны скалистые вершины Чегета, а за Баксанским ущельем — Эльбрус и ледники на его южном склоне.',[['cheget-19','Панорама со станции «Чегет-3»'],['cheget-20','Склоны Чегета у верхней станции'],['cheget-15','Южный склон Эльбруса']]]];
const src=id=>'assets/'+(typeof id==='number'?'saga-'+id+'.avif':id.includes('.')?id:id+'.avif');
const view=$('#viewer'),groups=[];
let active,offset;
function show(delta){
 offset=(offset+delta+active.length)%active.length;
 const [id,title]=active[offset];
 $('#slide').innerHTML='<img src="'+src(id)+'" alt="'+title+'">';
 $('#viewer p').textContent=(offset+1)+' / '+active.length+' · '+title;
}
function swipe(el,move){
 let x,y;
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{let t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-y)*1.5)move(dx<0?1:-1)},{passive:true})
}
$('#close').onclick=()=>view.close();
$('#viewer .prev').onclick=()=>show(-1);
$('#viewer .next').onclick=()=>show(1);
view.onkeydown=e=>{if(e.key==='ArrowRight')show(1);if(e.key==='ArrowLeft')show(-1)};
swipe(view,show);
function photo(group,i){
 const [id,name]=groups[group][i];
 return `<button class="photo" data-group="${group}" data-n="${i}" aria-label="Увеличить — ${name}"><img loading="lazy" src="${src(id)}" alt="${name}"></button>`
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('.photo');if(!btn)return;
 active=groups[btn.dataset.group];offset=Number(btn.dataset.n);show(0);view.showModal()
});
function gallery(items,collage=false){
 const g=groups.push(items)-1;
 if(collage)return `<figure><div class="gallery trio">${items.map((_,i)=>photo(g,i)).join('')}</div><figcaption>${items.map(item=>item[1]).join(' · ')}</figcaption></figure>`;
 return `<figure><div class="gallery carousel" data-g="${g}">${photo(g,0)}<button class="prev" aria-label="Предыдущий кадр">‹</button><button class="next" aria-label="Следующий кадр">›</button></div><figcaption aria-live="polite">1 / ${items.length} · ${items[0][1]}</figcaption></figure>`
}
const order=[5,2,0,4,3,1];
groups.push(order.map(i=>['hotel'+i,hotels[i][0]]));
$('#hotels').innerHTML=order.map((i,n)=>{
 const [t,addr,r,reviews,price]=hotels[i];
 return `<div class="hotel">${photo(0,n)}<p class="rating">★★★★　${r} / 10 · ${reviews}</p><h3>${t}</h3><p>${addr}</p><p class="cost">от ${price} ₽ за ночь · 1 гость</p>${link(['Забронировать',urls[i]])}</div>`
}).join('');

$('#journal').innerHTML=days.map(([title,rating,distance,story,refs],idx)=>{
 const d=idx+1;
 if(d===4)return `<article id="day4"><p class="label">День 4</p><h3>${title}</h3><p class="story">${story}</p></article>`;
 return `<article id="day${d}"><p class="label">День ${d}</p><h3>${title}</h3><div class="meta"><span>${distance}</span><span>Сложность ${rating} из 10</span></div><p class="story">${story}</p>
 ${d===7?gallery([['cheget-7','Кресельная дорога над сосновым лесом'],[109,'Канатная дорога у поляны Чегет'],['cheget-10','Кресельные подъёмники на открытом склоне'],['cheget-14','Вторая очередь канатной дороги']]):d===5?gallery([[103,'Подъём по склону Чегета'],[104,'Тропа на открытом склоне'],[107,'Снежные вершины над долиной'],[106,'Вид на долину с тропы']]):''}
 ${stops.map(([day,name,lat,lon,p,pics],i)=>day===d?`<section class="point"><h4 id="stop${i+1}"><small>№ ${i+1}</small>${name}</h4>${gallery(pics,[4,8,9,11,12].includes(i+1))}<p class="story">${p}</p></section>`:'').join('')}
 <div class="resources sourceLink">${refs.map(link).join('')}<a href="#map-section" data-back="${d}">К карте ↑</a></div></article>`
}).join('');
for(const el of document.querySelectorAll('.carousel')){
 const g=el.dataset.g, items=groups[g], button=el.querySelector('.photo'), image=button.querySelector('img');
 let current=0;
 function move(delta){
  current=(current+delta+items.length)%items.length;
  const [id,title]=items[current];
  button.dataset.n=current;
  button.setAttribute('aria-label','Увеличить — '+title);
  image.src=src(id);image.alt=title;
  el.nextElementSibling.textContent=(current+1)+' / '+items.length+' · '+title;
 }
 el.querySelector('.prev').onclick=()=>move(-1);
 el.querySelector('.next').onclick=()=>move(1);
 el.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
 const heading=el.closest?.('.point')?.querySelector('h4');
 if(heading)document.addEventListener('click',e=>{
  if(current && e.target.closest('a')?.hash==='#'+heading.id)move(-current);
 });
 swipe(el,move);
}
const park=['Правила национального парка «Приэльбрусье»','https://xn--80ab2abvfcfr1gj.xn--p1ai/rules/'];

const commons='https://commons.wikimedia.org/wiki/File:';
$('#sources').innerHTML=`<h3>Фотографии</h3>
<p>Лагерь Сага — обложка, Шхельда, ущелье и водопад Терскол, поход к озеру Донгуз-Орун-Кёль, Джантуган и канатная дорога у поляны Чегет.</p>
<p>${link(['Экотропы России',eco])} — лесная тропа, Баксан, указатель, место отдыха и нарзан.</p>
<p>${link(['Тропинки.ру — «Ущелье и водопад Терскол»','https://ttrails.ru/routes/ushchele--vodopad-terskol'])} — DRtourist, деревянные мостки и виды на Когутай и водопад от переправы.</p>
<p>${link(['Учебно-спортивная база МГТУ «Джан-Туган»','https://risk.ru/blog/11028'])} — AnnSara, Risk.ru, 2010 год. ${link(['Палаточный городок альплагеря','https://pastvu.com/p/288933'])} — С. М. Семёнов, 1967 год, PastVu.</p>
<p>GeoMerid — ${link(['Поляна Нарзанов','https://geomerid.com/ru/place/polyana-narzanov-gora-elbrus-dostoprimechatelnosti/overview/'])}, ${link(['Шхельда',valley])}, ${link(['Джантуган, нижнее течение и каскад Адыл-Суу',days[5][4][1][1]])}.</p>
<p>Андрей (altravel), Туристер.Ру — ${link(['«Приэльбрусье: Чегет»',liftReport])}. Фотографии подъёмников, обеих станций, кафе «Ай» и видов со смотровых площадок.</p>
<p>Wikimedia Commons — ${link(['Долина Адыл-Суу',commons+'Адыл-Су.jpg'])} (Barbariandeagle, CC0), ${link(['Водопад Терскол',commons+'Waterfall_Terskol.jpg'])} (Lion Key) — ${link(['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'])}.</p>
<p>${link(['Озеро Донгуз-Орун-Кёль','https://www.plantarium.ru/lang/en/page/landscape/id/78989.html'])} — Илья Михеев, Плантариум, ${link(['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'])}.</p>
<h3>Жильё</h3><p>Фотографии, адреса, звёздность, цены и отзывы — «Островок». ${order.map(i=>link([hotels[i][0],urls[i]])).join(' · ')}</p>
<h3>Маршруты и карта</h3><p>${link(park)} · ${link(['OpenStreetMap, участники проекта','https://www.openstreetmap.org/copyright'])}</p>${days.map((d,i)=>!d[4].length?'':'<p>День '+(i+1)+' · '+d[4].map(link).join(' · ')+'</p>').join('')}`;

const map=$('#map'),filters=$('#filters'),dir=$('#directory');
let selected=0,z,cx,cy,points;
const project=(a,b)=>[(b+180)/360,(1-Math.asinh(Math.tan(a*Math.PI/180))/Math.PI)/2];
const pins=stops.map(([d,t,a,b],i)=>[d,t,...project(a,b),i+1,({1:'S',2:'F',3:'S',4:'F',5:'S',7:'F',8:'F',9:'S',10:'F',12:'F'})[i+1]]);
pins.push([5,'Поляна Чегет',...project(43.243878,42.523493),0,'S'],[7,'Нижняя станция на поляне Чегет',...project(43.245321,42.522373),0,'S']);
filters.innerHTML=['Все маршруты',...days.map((_,i)=>i===3?'День 4 · Отдых':'День '+(i+1))].map((t,i)=>'<button data-day="'+i+'">'+t+'</button>').join('');
const bounds=v=>[Math.min(...v),Math.max(...v)];
function fit(day){
 selected=day;
 drag=null;
 const rest=day===4;
 [...filters.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===day)));
 for(const el of [$('.mapbox .zoom'),$('.mapbox .osm'),$('#map-section .key'),dir]){
  el.style.display=rest?'none':'';
 }
 map.style.touchAction=rest?'auto':'';
 map.style.cursor=rest?'default':'';
 map.setAttribute('aria-label',rest?'День 4 · Отдых':'Обзорная карта Приэльбрусья');
 if(rest){
  points=[];
  dir.innerHTML='';
  map.innerHTML='<img src="assets/rest.webp" alt="Котёнок с надписью «спать»" draggable="false" style="display:block;width:100%;height:100%;object-fit:fill">';
  return;
 }
 points=pins.filter(p=>!day||p[0]===day);
 const [l,r]=bounds(points.map(p=>p[2])),[t,b]=bounds(points.map(p=>p[3]));
 cx=(l+r)/2;cy=(t+b)/2;
 z=Math.max(9,Math.min(15,Math.floor(Math.log2(Math.min((map.clientWidth-109)/(r-l),(map.clientHeight-95)/(b-t))/256))));
 dir.innerHTML=points.filter(p=>p[4]).map(([d,t,x,y,k])=>'<a href="#stop'+k+'">'+k+'. '+t+'</a>').join('');
 if(day)dir.insertAdjacentHTML('afterbegin','<a href="#day'+day+'"><b>День '+day+'</b></a>');
 draw()
}
function draw(){
 const w=map.clientWidth,h=map.clientHeight,scale=256*2**z,left=cx*scale-w/2,top=cy*scale-h/2,boxes=[];
 let base='',lines='',markers='';
 for(let i=Math.floor(left/256);i*256<left+w;i++)for(let j=Math.floor(top/256);j*256<top+h;j++)
 base+='<img class="tile" alt="" draggable="false" width="256" height="256" src="https://tile.openstreetmap.org/'+z+'/'+i+'/'+j+'.png" style="left:'+(i*256-left)+'px;top:'+(j*256-top)+'px">';
 const xy=([,,x,y])=>[x*scale-left,y*scale-top];
 for(let d=1;d<=7;d++){
 const route=points.filter(p=>p[0]===d).sort((a,b)=>Number(b[5]==='S')-Number(a[5]==='S')).map(xy);
 if(route.length>1)lines+='<polyline points="'+route.map(v=>v.join(',')).join(' ')+'" fill="none" stroke="#234967" stroke-width="2.6" stroke-dasharray="4 5"/>'
 }
 for(const p of points){
 const [d,t,,,k,code]=p,[x,y]=xy(p);if(x<0||x>w||y<0||y>h)continue;
 const width=4+(code?36:0)+(k?29:0)+(code&&k?1:0);
 let a,b,placed=false;
 for(let radius=0;radius<600&&!placed;radius+=9)for(let s=0;s<24;s++){
 const angle=Math.PI*s/12;
 a=x+Math.sin(angle)*radius-width/2;b=y-Math.cos(angle)*radius-16;
 if(a<3||a+width>w-3||b<4||b>h-53||(a<54&&b<136)||boxes.some(([u,v,f])=>Math.abs(v-b)<38&&a+width+4>u&&u+f+4>a))continue;
 placed=true;break
 }
 boxes.push([a,b,width]);
 const dx=a+width/2-x,dy=b+16-y;
 markers+=`<i class="leader" style="left:${x}px;top:${y}px;width:${Math.hypot(dx,dy)}px;transform:rotate(${Math.atan2(dy,dx)}rad)"></i><i class="dot" style="left:${x}px;top:${y}px"></i><div class="pin" style="left:${a}px;top:${b}px">`;
 const label='День '+d+' · '+(code==='S'?'Старт':'Финиш')+' · '+t;
 const flag=code?`<a class="flag ${code==='S'?'start':'finish'}" title="${label}" aria-label="${label}" href="#day${d}">${code}</a>`:'';
 const stop=k?`<a href="#stop${k}" title="${t}" aria-label="${k}. ${t}">${k}</a>`:'';
 markers+=code==='F'?stop+flag:flag+stop;
 markers+='</div>';
 }
 map.innerHTML=base+'<svg aria-hidden="true" width="100%" height="100%" style="position:absolute;inset:0">'+lines+'</svg>'+markers;
}
filters.onclick=e=>{if(e.target.hasAttribute('data-day'))fit(+e.target.dataset.day)};
document.querySelectorAll('[data-back]').forEach(el=>el.onclick=()=>fit(+el.dataset.back));
document.querySelectorAll('.zoom button').forEach((el,i)=>el.onclick=()=>{if(i===2)return fit(selected);z=Math.max(9,Math.min(17,z+(i?-1:1)));draw()});
let drag;
map.onpointerdown=e=>{if(selected===4||e.target.closest('a'))return;map.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,cx,cy]};
map.onpointermove=e=>{if(!drag)return;cx=drag[2]-(e.clientX-drag[0])/(256*2**z);cy=drag[3]-(e.clientY-drag[1])/(256*2**z);draw()};
map.onpointerup=map.onpointercancel=()=>drag=null;
new ResizeObserver(()=>fit(selected)).observe(map);fit(0);
if(/^#(stop|day)\d+$/.test(location.hash))$(location.hash)?.scrollIntoView();
