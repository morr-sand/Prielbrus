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
['К слиянию Шхельды и Адыл-Суу',4,'Туда и обратно','Маршрут начинается у впадения Адыл-Суу в Баксан. Дорога идёт вверх по ущелью до альплагеря «Шхельда». Обратный путь проходит по той же дороге.',[['Ущелье Адыл-Суу',valley],['История альплагеря','https://alpfederation.ru/news/3440/']]],
['К водопаду Терскол',6,'7,8 км туда и обратно','Из села Терскол тропа поднимается по долине к леднику. В верхней части ущелья путь к водопаду сворачивает к реке. За переправой начинается короткий крутой подъём к скалам.',[['Паспорт маршрута',passport(853)],['О водопаде','https://kavkaz.travel/attractions/121/vodopad-terskol']]],
['День отдыха',0,'','На пятый день запланирован самый трудный поход за неделю — к озеру Донгуз-Орун-Кёль. Накануне рекомендуется отдохнуть и восстановить силы, особенно тем, кто не привык к длительным подъёмам в горах.',[]],
['Пеший подъём к озеру Донгуз-Орун-Кёль',8,'9,4 км туда и обратно','От поляны Чегет до озера 4,7 км пешком. Тропа поднимается по склону над лесом, откуда видно Баксанское ущелье. На последнем участке внизу появляется озеро. Обратно на поляну ведёт та же тропа.',[['Паспорт маршрута',passport(993)],['Пешком с гидом из Нальчика','https://experience.tripster.ru/experience/123819/']]],
['От Джантугана до Рысьего урочища',4,'3,8 км туда и обратно','Маршрут проходит по верхней части ущелья Адыл-Суу. Выше по течению от альплагеря «Шхельда» расположена база «Джантуган». Отсюда до каскада в Рысьем урочище 1,9 км.',[['Паспорт маршрута',passport(985)],['Река Адыл-Суу','https://geomerid.com/ru/place/reka-adyl-su-prielbrusie/overview/']]],
['Канатная дорога на Чегете',2,'Две очереди кресельной дороги','От поляны Чегет до верхней смотровой площадки ведут две очереди кресельной дороги. Первая проходит над сосновым лесом и горными лугами. У кафе «Ай» нужно пересесть на второй подъёмник. Спуск проходит с той же пересадкой.',[['Станции и схема подъёма',che],['Фотографии подъёма',liftReport]]]];
const stops=[
[1,'Начало экотропы на Чегете',43.24803,42.52682,'Указатель на Поляну Нарзанов стоит у края соснового леса. За ним начинается широкая тропа. На открытых участках она выходит к берегу Баксана, а в лесу есть крытые места для отдыха.',[['eco6','Указатель на Поляну Нарзанов'],['eco3','Тропа в сосновом лесу'],['eco2','Баксан у тропы'],['eco1','Место для отдыха в лесу']]],
[1,'Источники на Поляне Нарзанов',43.2473,42.5599,'У самого источника вода прозрачная, а камни под ней рыжие. В нарзане растворено железо. Когда вода выходит на поверхность, железо окисляется, и на камнях постепенно образуется ржавый налёт.',[['eco7','Камни у минерального источника на Поляне Нарзанов']]],
[2,'Долина Адыл-Суу',43.248017,42.637223,'С дороги у села Эльбрус видно широкое каменистое русло Адыл-Суу. От ледника Джанкуат до Баксана всего 12 км по реке. На этом коротком участке перепад высот составляет около 900 м. На шестой день маршрут проходит выше по ущелью, там, где река каскадом спускается по скалам.',[['adyl.jpg','Долина Адыл-Суу и русло реки'],['lower','Валуны в нижней части ущелья']]],
[2,'Река Шхельда в сосновом лесу',43.22870,42.65327,'Шхельда берёт начало у одноимённого ледника и течёт через сосновый лес. У слияния с Адыл-Суу обе реки почти одинаково полноводны. Здесь в 1946 году открылся альплагерь «Шхельда». Долгие годы здесь готовили альпинистов Кабардино-Балкарии. За одно лето в лагере успевали пройти подготовку 500–600 человек со всего СССР.',[['river','Шхельда в сосновом лесу'],['fork','Адыл-Суу у слияния рек'],[300,'Тропа в ущелье Шхельды']]],
[3,'Тропа по ущелью Терскол',43.2617,42.5151,'За селом дорога выходит на открытые луга. Впереди, в глубине ущелья, виден ледник Терскол. По мере подъёма широкая дорога сменяется каменистой тропой.',[[216,'Тропа по ущелью и ледник Терскол'],[219,'Дом с дерновой крышей у дороги'],[202,'Вид из ущелья в сторону Баксанской долины'],[201,'Каменистый участок тропы']]],
[3,'Мостки через реку Терскол',43.288533,42.506339,'Примерно в 3,4 км от села тропа пересекает реку по узким деревянным мосткам. От переправы до водопада остаётся около 550 м. В одну сторону отсюда виден водопад на скальной стене, в другую — заснеженные вершины Когутая.',[['bridges','Деревянные мостки через Терскол'],['frombridge','Водопад со стороны переправы'],['kogutai','Вид от мостков на Когутай']]],
[3,'Водопад Терскол',43.28871,42.50050,'Вблизи хорошо видно, как вода падает с края скалы несколькими струями. За ними выступают ряды базальтовых столбов. Они образовались при остывании лавы на склоне Эльбруса. При охлаждении порода сжималась и трескалась, разделяясь на многогранные колонны.',[[225,'Водопад Терскол и базальтовые столбы'],['terskol.jpg','Рододендроны у водопада'],[224,'Вид на водопад с луга по пути обратно']]],
[5,'Озеро Донгуз-Орун-Кёль',43.22486,42.49300,'Озеро образовалось за естественной плотиной. Вдоль края ледника Донгуз-Орун скопился вал из камней и обломков горных пород — боковая морена. Она перегородила долину, и за ней стала собираться талая вода. Бирюзовый оттенок воде придают мельчайшие частицы породы, которые приносят с ледников ручьи.',[[111,'Донгуз-Орун-Кёль со склона Чегета'],[112,'Мелководье у берега'],['lake.jpg','Озеро на фоне горного массива']]],
[6,'Альпбаза «Джантуган»',43.218855,42.693285,'На берегу Адыл-Суу расположена учебно-спортивная база МГТУ имени Н. Э. Баумана. На снимке 1967 года виден палаточный городок альплагеря. Летом студенты университета по-прежнему ходят в горы с ночёвками в палатках. От верхней границы базы тропа идёт вдоль реки.',[['mg','Корпус базы «Джантуган» у реки (публикация 2010 года)'],['arch','Палаточный городок, 1967 год'],[6,'Тропа вдоль Адыл-Суу']]],
[6,'Каскад Адыл-Суу в Рысьем урочище',43.216579,42.712833,'В Рысьем урочище Адыл-Суу спускается по каменным уступам. Между валунами поток делится на несколько струй. У пешеходного моста заканчивается короткий маршрут, отсюда тропа ведёт обратно к базе.',[['cascade','Каскад на реке Адыл-Суу'],[8,'Речные пороги между валунами'],[0,'Долина в верховьях Адыл-Суу'],[5,'Узкая тропа на берегу Адыл-Суу']]],
[7,'Средняя станция «Чегет-2»',43.241413,42.507133,'Первую очередь кресельной дороги на Чегете открыли в 1963 году. В те годы Приэльбрусье стало одним из главных центров горнолыжного спорта в СССР. У средней станции, на высоте около 2 750 м, стоит круглое кафе «Ай». С площадки рядом с ним видны Терскол и обе вершины Эльбруса.',[['cheget-11','Станция «Чегет-2»'],['cheget-12','Кафе «Ай»'],['cheget-13','Баксанское ущелье со средней станции']]],
[7,'Верхняя смотровая площадка «Чегет-3»',43.241004,42.497510,'На высоте около 3 000 м заканчивается вторая очередь кресельной дороги. Это самая высокая смотровая площадка на летнем маршруте. Отсюда видны скалистые вершины Чегета, а за Баксанским ущельем — Эльбрус и ледники на его южном склоне.',[['cheget-19','Панорама со станции «Чегет-3»'],['cheget-20','Склоны Чегета у верхней станции'],['cheget-15','Южный склон Эльбруса']]]];
const src=id=>'assets/'+(typeof id==='number'?'saga-'+id+'.avif':id.includes('.')?id:id+'.avif');
const view=$('#viewer'),groups=[];
let active,offset;
function show(delta){
 if(delta && active.length===1)return;
 offset=(offset+delta+active.length)%active.length;
 const [id,title]=active[offset];
 $('#slide').innerHTML='<img src="'+src(id)+'" alt="'+title+'">';
 const single=active.length===1;
 for(const arrow of view.querySelectorAll('.prev,.next'))arrow.style.display=single?'none':'';
 $('#viewer p').textContent=single?title:(offset+1)+' / '+active.length+' · '+title;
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
 if(items.length===1)return `<figure><div class="gallery single" style="height:auto;aspect-ratio:1218/685">${photo(g,0)}</div><figcaption>${items[0][1]}</figcaption></figure>`;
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
<p>GeoMerid — ${link(['Шхельда',valley])}, ${link(['Джантуган, нижнее течение и каскад Адыл-Суу',days[5][4][1][1]])}.</p>
<p>Андрей (altravel), Туристер.Ру — ${link(['«Приэльбрусье: Чегет»',liftReport])}. Фотографии подъёмников, обеих станций, кафе «Ай» и видов со смотровых площадок.</p>
<p>Wikimedia Commons — ${link(['Долина Адыл-Суу',commons+'Адыл-Су.jpg'])} (Barbariandeagle, CC0), ${link(['Водопад Терскол',commons+'Waterfall_Terskol.jpg'])} (Lion Key) — ${link(['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'])}.</p>
<p>${link(['Озеро Донгуз-Орун-Кёль','https://www.plantarium.ru/lang/en/page/landscape/id/78989.html'])} — Илья Михеев, Плантариум, ${link(['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'])}.</p>
<h3>Жильё</h3><p>Фотографии, адреса, звёздность, цены и отзывы — «Островок». ${order.map(i=>link([hotels[i][0],urls[i]])).join(' · ')}</p>
<h3>Природа и история Приэльбрусья</h3>
<p>${link(['GeoMerid — от ледника Джанкуат до Баксана',days[5][4][1][1]])} · ${link(['Федерация альпинизма России — история «Шхельды»','https://alpfederation.ru/news/3440/'])}</p>
<p>${link(['Происхождение озера Донгуз-Орун, с. 128','https://www.igm.nsc.ru/images/diss/loadfiles_dzubenko/DarinAV/DisserDarinAV.pdf#page=128'])} · ${link(['МГТУ имени Н. Э. Баумана — летние смены на базе «Джан-Туган», раздел 6.4','https://mf.bmstu.ru/sveden/files/ziw/Otchet_o_rezulytatax_samoobsledovaniya_MGTU_im._N.E._Baumana_za_2024_g.pdf#page=136'])}</p>
<p>${link(['«Архитектура СССР», 1967 год — канатная дорога на Чегете','https://science.totalarch.com/magazine/a_ussr/architecture_ussr_1967_12.pdf#page=50'])} · ${link(['Кавказ.РФ — история курортов Приэльбрусья','https://kavkaz.travel/articles/273'])}</p>
<h3>Маршруты и карта</h3><p>На карте показаны примерные линии троп по фрагментам треков «Тропинки.ру». Канатная дорога обозначена по станциям.</p><p>${link(['Поляна Нарзанов','https://ttrails.ru/routes/polyana-azau-cheget-polyana-narzanov'])} · ${link(['Адыл-Суу','https://ttrails.ru/routes/adyl-su'])} · ${link(['Шхельда','https://ttrails.ru/routes/shhelda-2'])} · ${link(['Водопад Терскол','https://ttrails.ru/routes/terskol-vodopad-terskol-terskol'])} · ${link(['Склон Чегета','https://ttrails.ru/routes/cheget-ozdonguz'])} · ${link(['Подход к озеру','https://ttrails.ru/routes/polyana-cheget-ozero-donguz-orunkel'])} · ${link(['Рысье урочище','https://ttrails.ru/routes/adyl-su-3'])}</p><p>${link(park)} · ${link(['OpenStreetMap, участники проекта','https://www.openstreetmap.org/copyright'])}</p>${days.map((d,i)=>!d[4].length?'':'<p>День '+(i+1)+' · '+d[4].map(link).join(' · ')+'</p>').join('')}`;

const map=$('#map'),filters=$('#filters'),dir=$('#directory');
let selected=0,z,cx,cy,points;
const project=(a,b)=>[(b+180)/360,(1-Math.asinh(Math.tan(a*Math.PI/180))/Math.PI)/2];
const pins=stops.map(([d,t,a,b],i)=>[d,t,...project(a,b),i+1,({1:'S',2:'F',3:'S',4:'F',5:'S',7:'F',8:'F',9:'S',10:'F',12:'F'})[i+1]]);
pins.push([5,'Поляна Чегет',...project(43.243878,42.523493),0,'S'],[7,'Нижняя станция на поляне Чегет',...project(43.245321,42.522373),0,'S']);
// Intermediate trail coordinates [latitude, longitude]. Endpoints come from the map pins.
const trails={
 1:[[43.24753,42.52742],[43.24749,42.52802],[43.24739,42.52822],[43.24744,42.52875],[43.24715,42.52968],[43.24668,42.5305],[43.24645,42.53117],[43.24626,42.53122],[43.24615,42.53136],[43.24617,42.53155],[43.24645,42.53188],[43.24661,42.53275],[43.24587,42.53405],[43.24577,42.53447],[43.24585,42.53513],[43.24582,42.53593],[43.24559,42.53642],[43.24551,42.53856],[43.24573,42.5394],[43.24572,42.53971],[43.24544,42.54048],[43.24519,42.54086],[43.24496,42.54103],[43.24493,42.54125],[43.24554,42.54207],[43.24577,42.54271],[43.246,42.54399],[43.24626,42.54454],[43.24621,42.5448],[43.24627,42.54497],[43.24653,42.5453],[43.24649,42.54612],[43.2466,42.5472],[43.24655,42.54782],[43.24664,42.54813],[43.24717,42.54901],[43.24728,42.55129],[43.24696,42.55236],[43.24688,42.55332],[43.24677,42.55367],[43.24689,42.55477],[43.24735,42.55564],[43.24719,42.55638],[43.24726,42.55673],[43.24715,42.55714],[43.24724,42.55754],[43.24742,42.55759],[43.24747,42.55783],[43.24745,42.55834],[43.24758,42.55865],[43.24749,42.55947]],
 2:[[43.24757,42.63737],[43.24586,42.63743],[43.24286,42.63841],[43.24129,42.64018],[43.24069,42.64127],[43.23998,42.64211],[43.2393,42.6425],[43.23895,42.64313],[43.2384,42.64362],[43.23681,42.64472],[43.23537,42.64656],[43.23449,42.64869],[43.23337,42.64945],[43.23314,42.64881],[43.23197,42.64979],[43.23065,42.65228],[43.22915,42.65288]],
 3:[[43.26213,42.515627],[43.262642,42.515568],[43.263175,42.51565],[43.263873,42.515973],[43.264468,42.515993],[43.26556,42.515173],[43.266488,42.514972],[43.266873,42.514635],[43.26735,42.514463],[43.267755,42.514498],[43.268142,42.514663],[43.26847,42.514083],[43.269753,42.514462],[43.270235,42.513817],[43.270597,42.513622],[43.270688,42.51345],[43.271508,42.513137],[43.271745,42.512932],[43.273623,42.512663],[43.274163,42.51295],[43.274203,42.51288],[43.274148,42.512933],[43.274522,42.513293],[43.275723,42.513265],[43.276262,42.51316],[43.276773,42.512988],[43.277233,42.512512],[43.278155,42.512463],[43.278723,42.511983],[43.27898,42.511577],[43.279372,42.511268],[43.279778,42.511073],[43.280625,42.510778],[43.281073,42.510727],[43.281948,42.510283],[43.282807,42.510027],[43.283858,42.50914],[43.284095,42.508678],[43.284388,42.50835],[43.285035,42.508327],[43.285148,42.508053],[43.285752,42.50786],[43.285875,42.507933],[43.286817,42.50768],[43.287067,42.507808],[43.287278,42.507602],[43.28764,42.507693],[43.288005,42.507607],[43.289092,42.507147],[43.288533,42.506339],[43.28848,42.506097],[43.288437,42.50611],[43.288435,42.505683],[43.288243,42.505378],[43.288452,42.505225],[43.288382,42.504657],[43.28848,42.504267],[43.288445,42.504018],[43.288532,42.503767],[43.28847,42.503585],[43.288667,42.503432],[43.288567,42.50312],[43.288622,42.502672],[43.288612,42.501928],[43.2885,42.501747],[43.288595,42.501748],[43.28854,42.500982],[43.28864,42.500727],[43.288833,42.50049]],
 5:[[43.24331,42.52296],[43.24287,42.52277],[43.24217,42.52289],[43.24163,42.52325],[43.24134,42.52319],[43.24069,42.52332],[43.24036,42.52327],[43.24012,42.52303],[43.23981,42.52244],[43.23951,42.52226],[43.23888,42.52157],[43.23839,42.52117],[43.23784,42.52102],[43.23791,42.52085],[43.23806,42.52076],[43.23818,42.52087],[43.23867,42.52088],[43.23956,42.52111],[43.23974,42.52097],[43.23958,42.52041],[43.23934,42.52],[43.23892,42.51975],[43.23896,42.51966],[43.23875,42.51932],[43.23873,42.51882],[43.23901,42.51837],[43.23913,42.51841],[43.23928,42.51826],[43.23927,42.51805],[43.23953,42.51774],[43.23974,42.51761],[43.23981,42.51747],[43.23962,42.51734],[43.23986,42.51665],[43.24,42.51664],[43.23975,42.51662],[43.23951,42.51646],[43.23935,42.51569],[43.23889,42.51518],[43.23866,42.51475],[43.238,42.51422],[43.2372,42.51324],[43.23539,42.51032],[43.23521,42.50987],[43.23373,42.50786],[43.23375,42.50753],[43.23365,42.50706],[43.23348,42.50688],[43.23324,42.50607],[43.23308,42.50595],[43.23271,42.50517],[43.23153,42.50421],[43.23076,42.50161],[43.23017,42.50057],[43.22927,42.49979],[43.22909,42.49937],[43.22888,42.49924],[43.2282,42.49854],[43.22806,42.49811],[43.22771,42.49776],[43.22693,42.49647],[43.22632,42.49568],[43.22608,42.49547],[43.22581,42.49486],[43.22562,42.49464],[43.2254,42.49386]],
 6:[[43.21855,42.69396],[43.21854,42.69489],[43.21846,42.69528],[43.21867,42.6962],[43.21845,42.69685],[43.21816,42.69725],[43.21799,42.69777],[43.21789,42.69879],[43.21758,42.69967],[43.21754,42.70024],[43.21764,42.70115],[43.21778,42.70132],[43.21794,42.70115],[43.21794,42.70161],[43.21761,42.7027],[43.21728,42.70308],[43.21715,42.70344],[43.21706,42.70414],[43.21654,42.70534],[43.21654,42.70551],[43.21664,42.7056],[43.21682,42.70533],[43.21695,42.7053],[43.21699,42.70542],[43.21686,42.70734],[43.217,42.70852],[43.21685,42.70917],[43.217,42.71009],[43.21664,42.71272]],
};
const routes=[1,2,3,5,6,7].map(day=>{
 const pinsForDay=pins.filter(p=>p[0]===day);
 const start=pinsForDay.find(p=>p[5]==='S'),finish=pinsForDay.find(p=>p[5]==='F');
 const via=day===7 ? pinsForDay.filter(p=>!p[5]) : trails[day].map(([a,b])=>[day,null,...project(a,b)]);
 return [start,...via,finish];
});
let visibleRoutes=[];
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
  points=[];visibleRoutes=[];
  dir.innerHTML='';
  map.innerHTML='<img src="assets/rest.webp" alt="Котёнок с надписью «спать»" draggable="false" style="display:block;width:100%;height:100%;object-fit:fill">';
  return;
 }
 points=pins.filter(p=>!day||p[0]===day);
 visibleRoutes=routes.filter(r=>!day||r[0][0]===day);
 const extent=visibleRoutes.flat();
 const [l,r]=bounds(extent.map(p=>p[2])),[t,b]=bounds(extent.map(p=>p[3]));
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
 for(const path of visibleRoutes){
  const coords=path.map(p=>xy(p).map(v=>v.toFixed(1)).join(',')).join(' ');
  lines+='<polyline points="'+coords+'" fill="none" stroke="#234967" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 5"/>';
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
