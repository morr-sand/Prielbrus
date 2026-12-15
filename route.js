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
const eco='https://ecotropy.ru/catalog/kabardino-balkariya/cheget-polyana-narzanov/',valley='https://geomerid.com/ru/place/ushele-reki-adyl-su-prielbrysie/overview/',market='https://resort-elbrus.ru/shopping/4/rynok-suvenirov-na-polyane-cheget',che='https://geomerid.com/ru/place/gora-cheget-zapovednik-elbrus-dostoprimechatelnosti/overview/';
const days=[
['От Чегета до Поляны Нарзанов',3,'3 км в одну сторону','Начнём с лесной тропы вдоль Баксана. В первый день можно идти медленно, привыкать к высоте и по шуму воды угадывать, где за деревьями река подходит ближе всего.',[['Описание экотропы',eco],['Паспорт маршрута',passport(989)]]],
['Шхельда. Встреча двух рек',4,'Туда и обратно','Вчера мы шли вдоль Баксана, а сегодня у села Эльбрус свернём в долину его притока Адыл-Суу. У альплагеря «Шхельда» встретим ещё одну реку и вернёмся тем же путём.',[['Ущелье Адыл-Суу',valley],['История альплагеря','https://alpfederation.ru/news/3440/']]],
['К водопаду Терскол',6,'7,8 км туда и обратно','Из Терскола поднимемся вдоль одноимённой реки. Сначала взгляд притягивает светлый язык ледника впереди, а сам водопад появляется в стороне, на тёмной скальной стене.',[['Паспорт маршрута',passport(853)],['О водопаде','https://kavkaz.travel/attractions/121/vodopad-terskol']]],
['День отдыха на поляне Чегет',0,'Без походов','Если ты не привык к горным походам, настоятельно рекомендую сделать перерыв на целый день. Завтра нас ждёт самый трудный подъём за неделю. Сегодня можно выспаться, съездить на поляну Чегет за сувенирами, примерить тёплые шерстяные носки и пообедать хычинами.',[['Рынок на поляне Чегет',market]]],
['К озеру Донгуз-Орун-Кёль',8,'9,4 км туда и обратно','На поляну Чегет возвращаемся рано утром. В этот раз весь путь пройдём пешком, а подъём по канатной дороге оставим на последний день. Из всех походов в Приэльбрусье этот запомнился мне как самый трудный.',[['Паспорт маршрута',passport(993)],['Пешком с гидом из Нальчика','https://experience.tripster.ru/experience/123819/']]],
['Джантуган. Вверх по Адыл-Суу',4,'3,8 км туда и обратно','Во второй день мы видели Адыл-Суу у Шхельды. Теперь подъедем выше, к базе «Джантуган», и пройдём короткий участок к мосту в Рысьем урочище. Здесь уже хорошо видно, откуда у реки столько воды.',[['Паспорт маршрута',passport(985)],['Река Адыл-Суу','https://geomerid.com/ru/place/reka-adyl-su-prielbrusie/overview/']]],
['На Чегет по канатной дороге',2,'Подъём и спуск на канатке','В последний день оставим рюкзаки с походным снаряжением и поднимемся с поляны Чегет до первой пересадки. Сверху видно Баксанское ущелье, по которому мы ездили всю неделю.',[['Панорамы Чегета',che],['Средняя станция','https://www.plantarium.ru/page/landscapes/point/12783.html']]]];
const stops=[
[1,'Начало экотропы на Чегете',43.24803,42.52682,'Ищи указатель у кромки соснового леса. За ним начинается широкая дорожка с местами для привала. В просветах между стволами блестит Баксан, одна из рек, берущих начало у ледников Эльбруса.',[['eco3','Лесная часть экотропы'],['eco6','Указатель на тропе'],['eco1','Место для привала']]],
[1,'Поляна Нарзанов',43.2473,42.5599,'У минеральных источников посмотри на камни. Когда растворённое в воде железо окисляется на воздухе, на них остаётся рыжий налёт. В нескольких шагах отсюда у реки камни уже совсем другого цвета.',[['eco7','Вода источника и охристые камни'],['eco2','Баксан вдоль экотропы']]],
[2,'Вход в ущелье Адыл-Суу',43.248017,42.637223,'У села Эльбрус оставляем широкое Баксанское ущелье. По дороге в боковую долину хорошо видно, как сосны занимают пологие склоны, а серые полосы осыпей спускаются до самой воды.',[['adyl.jpg','Долина Адыл-Суу'],['lower','Камни в нижней части ущелья Адыл-Суу']]],
[2,'У слияния Шхельды и Адыл-Суу',43.2282,42.6529,'Шхельда выходит из соседнего ущелья и вливается в Адыл-Суу. Обе реки питают ледники Главного Кавказского хребта. Рядом с их слиянием в 1946 году появился альплагерь «Шхельда», где учились поколения отечественных альпинистов.',[['river','Шхельда в сосновом лесу перед впадением в Адыл-Суу'],['fork','Адыл-Суу у слияния с Шхельдой'],[300,'Тропа в ущелье Шхельды']]],
[3,'Вход в ущелье Терскол',43.2617,42.5151,'От села дорога постепенно набирает высоту. Оглянись на повороте, пока за спиной ещё видны вершины на противоположной стороне Баксанской долины.',[[202,'Вид из ущелья Терскол'],[213,'Тропа к верховьям реки']]],
[3,'Река Терскол у моста',43.288862,42.507096,'Примерно через 3,4 км от начала пути тропа выводит к мосту. За ним остаётся чуть больше полукилометра до водопада. Сравни тёмные скалы сбоку с белой кромкой ледника в глубине долины.',[[226,'Русло реки в верховьях Терскола'],[216,'Подход к водопаду по долине']]],
[3,'Водопад Терскол',43.288672,42.500221,'За струями видны каменные столбы, похожие на трубы органа. Когда-то здесь застывала лава. При охлаждении она сжималась и растрескивалась, разделяясь на многогранные колонны.',[[225,'Базальтовые столбы за струями водопада'],['terskol.jpg','Цветущие рододендроны у водопада']]],
[5,'Озеро Донгуз-Орун-Кёль',43.224671,42.49341,'После долгого подъёма внизу наконец появляется узкая полоса бирюзовой воды. Ручьи с ледников приносят мелкие частицы горных пород. Взвесь рассеивает свет, поэтому издалека вода кажется почти молочной, а у берега сквозь неё видно дно.',[[111,'Озеро с тропы на склоне Чегета'],[112,'Мелководье у берега'],['lake.jpg','Панорама озера Донгуз-Орун-Кёль']]],
[6,'От базы «Джантуган»',43.218855,42.693285,'Пешая часть начинается у верхней границы альпбазы. Название «Джантуган» носит и одна из вершин над долиной. Её можно узнать по острому пирамидальному силуэту.',[['peak','Гора Джантуган над Адыл-Суу'],[6,'Тропа вдоль Адыл-Суу'],[3,'Ледники над долиной']]],
[6,'Рысье урочище',43.216579,42.712833,'Через 1,9 км у пешеходного моста разворачиваемся. На каменных уступах река разбивается на белые струи. Выше по долине в неё попадает талая вода ледника Башкара, а ниже она встретится с Шхельдой.',[[0,'Верховья Адыл-Суу'],['cascade','Каскад на Адыл-Суу'],[8,'Вода между валунами']]],
[7,'Средняя станция Чегета',43.241589,42.506756,'У первой станции выйди на обзорную площадку. В ясную погоду отсюда виден Эльбрус, высочайшая вершина России. Под его снежными склонами начинается путь воды, которую мы встречали в ручьях, водопаде и Баксане.',[['elbrus.jpg','Вид с Чегета на Эльбрус'],['station','Первая станция канатной дороги'],['vista','Баксанское ущелье с Чегета']]]];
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
function gallery(items){
 const g=groups.push(items)-1;
 return `<figure><div class="gallery ${items.length===3?'trio':items.length===2?'pair':''}" data-g="${g}">${items.map((_,i)=>photo(g,i)).join('')}<button class="prev" aria-label="Предыдущий кадр">‹</button><button class="next" aria-label="Следующий кадр">›</button></div><figcaption>${items[0][1]}</figcaption></figure>`
}
const order=[5,2,0,4,3,1];
groups.push(order.map(i=>['hotel'+i,hotels[i][0]]));
$('#hotels').innerHTML=order.map((i,n)=>{
 const [t,addr,r,reviews,price]=hotels[i];
 return `<div class="hotel">${photo(0,n)}<p class="rating">★★★★　${r} / 10 · ${reviews}</p><h3>${t}</h3><p>${addr}</p><p class="cost">от ${price} ₽ за ночь · 1 гость</p>${link(['Забронировать',urls[i]])}</div>`
}).join('');
$('#price-note').textContent='Цены для одного гостя и оценки на «Островке» на 15 декабря 2026 года. Указана начальная стоимость без выбора дат. В сезон и на праздники номера могут стоить дороже.';
$('#journal').innerHTML=days.map(([title,rating,distance,story,refs],idx)=>{
 const d=idx+1;
 return `<article id="day${d}"><p class="label">День ${d}</p><h3>${title}</h3><div class="meta"><span>${distance}</span><span>Сложность ${rating} из 10</span></div><p class="story">${story}</p>
 ${d===4?gallery([['market','Сувенирные ряды на поляне Чегет'],['cheget','Зимний вид на Чегет']]):d===5?gallery([[103,'Подъём по склону Чегета'],[106,'Взгляд назад на долину']]):''}
 ${stops.map(([day,name,lat,lon,p,pics],i)=>day===d?`<section class="point"><h4 id="stop${i+1}"><small>№ ${i+1}</small>${name}</h4>${gallery(pics)}<p class="story">${p}</p></section>`:'').join('')}
 <div class="resources sourceLink">${refs.map(link).join('')}<a href="#map-section" data-back="${d}">К карте ↑</a></div></article>`
}).join('');
const galleries=[...document.querySelectorAll('.gallery')];
for(const el of galleries){
 const items=groups[el.dataset.g];
 function rotate(n){
 if(items.length===1){
 const next=galleries[galleries.indexOf(el)+n];next?.scrollIntoView({block:'center'});return
 }
 const btns=el.querySelectorAll('.photo');
 if(n>0)el.insertBefore(btns[0],el.querySelector('.prev'));else el.prepend(btns[btns.length-1]);
 el.nextElementSibling.textContent=items[el.firstElementChild.dataset.n][1];
 }
 el.querySelector('.prev').onclick=()=>rotate(-1);el.querySelector('.next').onclick=()=>rotate(1);swipe(el,rotate)
}
const park=['Правила национального парка «Приэльбрусье»','https://xn--80ab2abvfcfr1gj.xn--p1ai/rules/'];
$('#directory').insertAdjacentHTML('afterend','<p class="note">Сложность оценена по личным впечатлениям для летних походов. Каждый вечер возвращаемся к месту ночлега. До выезда уточни погоду, открытие троп, режим канатки и условия доступа в пограничную зону. '+link(park)+'</p>');
const commons='https://commons.wikimedia.org/wiki/File:';
$('#sources').innerHTML=`<h3>Фотографии</h3>
<p>Лагерь Сага — обложка, Шхельда, ущелье и водопад Терскол, поход к озеру Донгуз-Орун-Кёль, Джантуган.</p>
<p>${link(['Экотропы России',eco])} — лесная тропа, Баксан, указатель, место отдыха и нарзан. ${link(['Курорт «Эльбрус»',market])} — рынок сувениров.</p>
<p>GeoMerid — ${link(['Шхельда',valley])}, ${link(['Джантуган, нижнее течение и каскад Адыл-Суу',days[5][4][1][1]])}, ${link(['Чегет, станция и панорама долины',che])}.</p>
<p>Wikimedia Commons — ${link(['Долина Адыл-Суу',commons+'Адыл-Су.jpg'])} (Barbariandeagle, CC0), ${link(['Водопад Терскол',commons+'Waterfall_Terskol.jpg'])} (Lion Key) и ${link(['Эльбрус с Чегета',commons+'Elbrus_from_Cheget.jpg'])} (Dmitry A. Mottl). Два последних снимка — ${link(['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'])}.</p>
<p>${link(['Озеро Донгуз-Орун-Кёль','https://www.plantarium.ru/lang/en/page/landscape/id/78989.html'])} — Илья Михеев, Плантариум, ${link(['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'])}.</p>
<h3>Жильё</h3><p>Фотографии, адреса, звёздность, цены и отзывы — «Островок». ${order.map(i=>link([hotels[i][0],urls[i]])).join(' · ')}</p>
<h3>Маршруты и карта</h3><p>${link(park)} · ${link(['OpenStreetMap, участники проекта','https://www.openstreetmap.org/copyright'])}</p>${days.map((d,i)=>'<p>День '+(i+1)+' · '+d[4].map(link).join(' · ')+'</p>').join('')}`;

const map=$('#map'),filters=$('#filters'),dir=$('#directory');
let selected=0,z,cx,cy,points;
const project=(a,b)=>[(b+180)/360,(1-Math.asinh(Math.tan(a*Math.PI/180))/Math.PI)/2];
const pins=stops.map(([d,t,a,b],i)=>[d,t,...project(a,b),i+1,({1:'А',2:'Б',3:'А',4:'Б',5:'А',7:'Б',8:'Б',9:'А',10:'Б',11:'Б'})[i+1]]);
pins.push([5,'Поляна Чегет',...project(43.243878,42.523493),0,'А'],[7,'Канатная дорога',...project(43.244749,42.522572),0,'А'],[4,'Рынок на поляне Чегет',...project(43.2441,42.5239),0,'4']);
filters.innerHTML=['Все маршруты',...days.map((_,i)=>'День '+(i+1))].map((t,i)=>'<button data-day="'+i+'">'+t+'</button>').join('');
const bounds=v=>[Math.min(...v),Math.max(...v)];
function fit(day){
 selected=day;
 points=pins.filter(p=>!day||p[0]===day);
 const [l,r]=bounds(points.map(p=>p[2])),[t,b]=bounds(points.map(p=>p[3]));
 cx=(l+r)/2;cy=(t+b)/2;
 z=Math.max(9,Math.min(15,Math.floor(Math.log2(Math.min((map.clientWidth-109)/(r-l),(map.clientHeight-95)/(b-t))/256))));
 [...filters.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===day)));
 dir.innerHTML=points.filter(p=>p[4]).map(([d,t,x,y,k])=>'<a href="#stop'+k+'">'+k+'. '+t+'</a>').join('')+(day===4||!day?'<a href="#day4">Отдых на Чегете</a>':'');
 if(day&&day!==4)dir.insertAdjacentHTML('afterbegin','<a href="#day'+day+'"><b>День '+day+'</b></a>');
 draw()
}
function draw(){
 const w=map.clientWidth,h=map.clientHeight,scale=256*2**z,left=cx*scale-w/2,top=cy*scale-h/2,boxes=[];
 let base='',lines='',markers='';
 for(let i=Math.floor(left/256);i*256<left+w;i++)for(let j=Math.floor(top/256);j*256<top+h;j++)
 base+='<img class="tile" alt="" draggable="false" width="256" height="256" src="https://tile.openstreetmap.org/'+z+'/'+i+'/'+j+'.png" style="left:'+(i*256-left)+'px;top:'+(j*256-top)+'px">';
 const xy=([,,x,y])=>[x*scale-left,y*scale-top];
 for(let d=1;d<=7;d++){
 const route=points.filter(p=>p[0]===d).map(xy);
 if(route.length>1)lines+='<polyline points="'+route.map(v=>v.join(',')).join(' ')+'" fill="none" stroke="#994321" stroke-width="2.6" stroke-dasharray="4 5"/>'
 }
 for(const p of points){
 const [d,t,,,k,code]=p,[x,y]=xy(p);if(x<0||x>w||y<0||y>h)continue;
 const width=k&&code?63:33;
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
 const label='День '+d+' · '+(code==='А'?'Начало':code==='Б'?'Цель':'Отдых')+' · '+t;
 if(code)markers+='<a class="end" title="'+label+'" aria-label="'+label+'" href="#day'+d+'">'+code+'</a>';
 if(k)markers+='<a href="#stop'+k+'" title="'+t+'" aria-label="'+k+'. '+t+'">'+k+'</a>';
 markers+='</div>';
 }
 map.innerHTML=base+'<svg aria-hidden="true" width="100%" height="100%" style="position:absolute;inset:0">'+lines+'</svg>'+markers;
}
filters.onclick=e=>{if(e.target.hasAttribute('data-day'))fit(+e.target.dataset.day)};
document.querySelectorAll('[data-back]').forEach(el=>el.onclick=()=>fit(+el.dataset.back));
document.querySelectorAll('.zoom button').forEach((el,i)=>el.onclick=()=>{if(i===2)return fit(selected);z=Math.max(9,Math.min(17,z+(i?-1:1)));draw()});
let drag;
map.onpointerdown=e=>{if(e.target.closest('a'))return;map.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,cx,cy]};
map.onpointermove=e=>{if(!drag)return;cx=drag[2]-(e.clientX-drag[0])/(256*2**z);cy=drag[3]-(e.clientY-drag[1])/(256*2**z);draw()};
map.onpointerup=map.onpointercancel=()=>drag=null;
new ResizeObserver(()=>fit(selected)).observe(map);fit(0);
if(/^#(stop|day)\d+$/.test(location.hash))$(location.hash)?.scrollIntoView();

