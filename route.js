"use strict";

const sources = {
  narzanPassport: ["Паспорт маршрута «Поляна Нарзанов — Поляна Чегет»", "https://base.garant.ru/414840989/"],
  shkhelda: ["Федерация альпинизма России, история лагеря «Шхельда»", "https://alpfederation.ru/news/3440/"],
  shkheldaMap: ["Плантариум, окрестности Шхельды", "https://www.plantarium.ru/page/landscapes/point/13116.html"],
  terskol: ["Паспорт маршрута «Ущелье Терскол»", "https://base.garant.ru/414840853/"],
  waterfall: ["Кавказ.РФ, водопад Терскол", "https://kavkaz.travel/attractions/121/vodopad-terskol"],
  lake: ["Координаты и фотографии озера", "https://www.tamtak.ru/places/2735.html"],
  trails: ["Кавказ.РФ, экотропы Приэльбрусья", "https://kavkaz.travel/attractions/47"],
  adyl: ["Паспорт маршрута «Ущелье Адыл-Суу»", "https://base.garant.ru/414840985/"],
  cheget: ["Плантариум, средняя станция Чегета", "https://www.plantarium.ru/page/landscapes/point/12783.html"]
};

const commons = "https://commons.wikimedia.org/wiki/File:";
const ccBySa = "https://creativecommons.org/licenses/by-sa/4.0/";
const photos = {
  elbrus: ["elbrus.jpg", "Эльбрус с Чегета", "Dmitry A. Mottl", "CC BY-SA 4.0", "Elbrus_from_Cheget.jpg"],
  baksan: ["baksan.jpg", "Баксан в окрестностях Терскола", "Moneycantbuy", "CC BY-SA 4.0", "Река_Баксан_возле_посёлка_Терскол._Кабардино-Балкария.jpg"],
  terskol: ["terskol.jpg", "Водопад Терскол и цветущие рододендроны", "Lion Key", "CC BY-SA 4.0", "Waterfall_Terskol.jpg"],
  adyl: ["adyl.jpg", "Панорама долины Адыл-Суу", "Barbariandeagle", "CC0 1.0", "Адыл-Су.jpg"],
  lake: ["lake.jpg", "Озеро Донгуз-Орун-Кёль", "Илья Михеев", "CC BY 4.0", "https://www.plantarium.ru/lang/en/page/landscape/id/78989.html"]
};

const days = [
  { title: "Поляна Нарзанов", difficulty: 3, effort: "Около 3 км в одну сторону", text: "Начни с прогулки по Баксанскому ущелью. На источниках посмотри, как вода окрашивает камни возле выходов нарзана." },
  { title: "Шхельда", difficulty: 4, effort: "Прогулка до слияния рек и обратно", text: "От села Эльбрус пройди по нижней части Адыл-Суу до окрестностей альплагеря «Шхельда». Здесь видно, как боковая долина соединяется с основной." },
  { title: "Водопад Терскол", difficulty: 6, effort: "Около 8 км туда и обратно", text: "Углубись в ущелье вдоль реки Терскол до каскада. Ближе к водопаду тропа становится уже, а базальтовые столбы напоминают о вулканическом прошлом Эльбруса." },
  { title: "Свободный день", difficulty: 0, effort: "День отдыха", text: "Свободное время перед самым длинным по ощущениям походом недели." },
  { title: "Донгуз-Орун-Кёль", difficulty: 8, effort: "Отдельный день на поход к озеру", text: "У подножия вершин Донгузорун и Накратау талая вода питает высокогорное озеро. Вариант подхода к озеру уточняется. Оценка нагрузки дана по опыту автора маршрута." },
  { title: "Джантуган", difficulty: 4, effort: "Около 4 км туда и обратно до моста", text: "Пройди от базы до Рысьего урочища и развернись у моста. Здесь можно увидеть, как река врезается в горный рельеф и образует каскад." },
  { title: "Чегет", difficulty: 2, effort: "Канатная дорога и короткая прогулка", text: "Заверши неделю подъёмом к средней станции Чегета. С панорамы Эльбруса и долин удобно вернуться к тому, что ты увидел внизу за неделю." }
];

const stops = [
  [1, "Начало экотропы на Чегете", 43.24803, 42.52682, "baksan", "Тропа начинается у поляны Чегет и идёт по Баксанскому ущелью. Долина соединяет участки леса, горную реку и места выхода минеральных источников.", ["narzanPassport"]],
  [1, "Поляна Нарзанов", 43.246574, 42.562744, "baksan", "На поляне можно рассмотреть выходы минеральной воды. Ржавый оттенок камней и почвы вокруг них связан с соединениями железа в воде.", ["narzanPassport"]],
  [2, "Вход в Адыл-Суу", 43.248017, 42.637223, "adyl", "От села Эльбрус начинается дорога в долину Адыл-Суу. Это одна из долин, откуда удобно наблюдать, как горные притоки входят в бассейн Баксана.", ["adyl"]],
  [2, "Слияние рек у Шхельды", 43.2282, 42.6529, "adyl", "У альплагеря встречаются Адыл-Суу и Шхельда. Место знакомит с устройством горной речной сети и с историей альпинизма на Кавказе.", ["shkhelda", "shkheldaMap"]],
  [3, "Вход в ущелье Терскол", 43.2617, 42.5151, "terskol", "У села начинается тропа вверх по ущелью. По мере подъёма меняется окружение: дорога уступает место узкой тропе, а горная река сопровождает маршрут до каскада.", ["terskol"]],
  [3, "Мост через реку Терскол", 43.288862, 42.507096, "terskol", "Мост отмечает переход к последнему участку пути. С него можно увидеть, как русло проходит среди камней, а дальше тропа выводит к водопаду.", ["terskol"]],
  [3, "Водопад Терскол", 43.288672, 42.500221, "terskol", "Струи падают с уступа, сложенного базальтовыми столбами. Их форма связана с охлаждением вулканической породы. У водопада вода и вулканический рельеф видны в одном месте.", ["waterfall"]],
  [5, "Озеро Донгуз-Орун-Кёль", 43.220989, 42.466632, "lake", "Озеро лежит в высокогорной долине у вершин Донгузорун и Накратау. Талая вода собирается у подножия гор, связывая озеро с окружающими ледниками.", ["lake", "trails"]],
  [6, "База «Джантуган»", 43.218855, 42.693285, "adyl", "От верхней границы базы начинается маршрут по верховьям Адыл-Суу. База служит ориентиром для прогулки и напоминает об альпинистской истории долины.", ["adyl"]],
  [6, "Рысье урочище", 43.216579, 42.712833, "adyl", "У пешеходного моста Адыл-Суу течёт каскадом. Выше по долине вода из-под ледника Башкъара питает один из её притоков.", ["adyl"]],
  [7, "Средняя станция Чегета", 43.241589, 42.506756, "elbrus", "После подъёма на канатной дороге открывается панорама гор. Со склонов Чегета видно Эльбрус, а с обзорных точек можно рассмотреть участки ледниковых долин.", ["cheget", "trails"]]
];

function node(tag, value, className) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (className) element.className = className;
  return element;
}

function sourceLink(label, url) {
  const link = node("a", label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

const map = document.querySelector("#map");
const tiles = document.querySelector("#map-tiles");
const markerLayer = document.querySelector("#map-markers");
const details = document.querySelector("#stop-detail");
const filters = document.querySelector("#map-filters");
const dayCards = document.querySelector("#day-cards");
let activeDay = 0;
let activeStop = 0;
const markerElements = [];
const filterElements = [];

function showStop(index) {
  activeStop = index;
  const [day, title, latitude, longitude, photo, description, references] = stops[index];
  const [file, alt, credit, license, original] = photos[photo];
  const figure = node("figure");
  const img = node("img");
  img.src = "./assets/" + file;
  img.alt = alt;
  const caption = node("figcaption", alt + " · ");
  const licenses = {
    "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
    "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
    "CC BY-SA 4.0": ccBySa
  };
  const photoSource = original.startsWith("https://") ? original : commons + encodeURIComponent(original);
  caption.append(sourceLink(credit, photoSource), " · ", sourceLink(license, licenses[license]));
  figure.append(img, caption);
  const copy = node("div", "", "stop-copy");
  const referenceList = node("p", "", "small");
  references.forEach((source, i) => {
    if (i) referenceList.append(" · ");
    referenceList.append(sourceLink(...sources[source]));
  });
  const mapLink = sourceLink("Открыть место на OpenStreetMap",
    "https://www.openstreetmap.org/?mlat=" + latitude + "&mlon=" + longitude + "#map=15/" + latitude + "/" + longitude);
  copy.append(node("p", "День " + day + " · остановка " + (index + 1), "eyebrow"),
    node("h3", title), node("p", description), referenceList, node("p"));
  copy.lastElementChild.append(mapLink);
  details.replaceChildren(figure, copy);
  markerElements.forEach((marker, markerIndex) => {
    marker.setAttribute("aria-current", String(markerIndex === index));
  });
}

function setDay(day) {
  activeDay = day;
  filterElements.forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === day));
  });
  markerElements.forEach((marker, index) => {
    marker.hidden = day > 0 && stops[index][0] !== day;
  });
  const first = stops.findIndex((stop) => stop[0] === day);
  if (day === 4) {
    const copy = node("div", "", "stop-copy");
    copy.append(node("p", "День 4", "eyebrow"), node("h3", days[3].title), node("p", days[3].text));
    details.replaceChildren(copy);
  } else if (first >= 0) {
    showStop(first);
  } else {
    showStop(activeStop);
  }
  layOutMap();
}

function mercator(latitude, longitude, zoom) {
  const radians = latitude * Math.PI / 180;
  const scale = 256 * (2 ** zoom);
  return [
    (longitude + 180) * scale / 360,
    (1 - Math.asinh(Math.tan(radians)) / Math.PI) * scale / 2
  ];
}

const mapZoom = 12;
const mapCenter = mercator(43.251, 42.592, mapZoom);
const mapWest = mercator(43.251, 42.445, mapZoom)[0];
const mapEast = mercator(43.251, 42.736, mapZoom)[0];
const mapNorth = mercator(43.303, 42.592, mapZoom)[1];
const mapSouth = mercator(43.204, 42.592, mapZoom)[1];
const tileCache = new Map();

function layOutMap() {
  const width = map.clientWidth;
  const height = map.clientHeight;
  if (!width || !height) return;
  const scale = Math.min(width / (mapEast - mapWest), height / (mapSouth - mapNorth));
  const originX = mapCenter[0] - width / (2 * scale);
  const originY = mapCenter[1] - height / (2 * scale);
  const shownTiles = new Set();

  for (let x = Math.floor(originX / 256); x <= Math.floor((originX + width / scale) / 256); x++) {
    for (let y = Math.floor(originY / 256); y <= Math.floor((originY + height / scale) / 256); y++) {
      const key = x + "/" + y;
      shownTiles.add(key);
      if (!tileCache.has(key)) {
        const image = node("img", "", "tile");
        image.alt = "";
        image.src = "https://tile.openstreetmap.org/" + mapZoom + "/" + key + ".png";
        image.addEventListener("error", () => { image.hidden = true; });
        tileCache.set(key, image);
        tiles.append(image);
      }
      const image = tileCache.get(key);
      Object.assign(image.style, {
        left: (x * 256 - originX) * scale + "px",
        top: (y * 256 - originY) * scale + "px",
        width: 256 * scale + "px",
        height: 256 * scale + "px"
      });
    }
  }
  for (const [key, image] of tileCache) {
    if (!shownTiles.has(key)) {
      image.remove();
      tileCache.delete(key);
    }
  }

  const placed = [];
  markerElements.forEach((marker, i) => {
    if (marker.hidden) return;
    const point = mercator(stops[i][2], stops[i][3], mapZoom);
    const x = (point[0] - originX) * scale;
    const y = (point[1] - originY) * scale;
    const room = 17;
    const offsets = [[0, 0], [0, -34], [0, 34], [34, 0], [-34, 0], [30, 30], [-30, -30]];
    const nearby = offsets
      .map(([dx, dy]) => [x + dx, y + dy])
      .find(([cx, cy]) => cx >= room && cx <= width - room && cy >= room && cy <= height - room &&
        placed.every(([px, py]) => Math.hypot(cx - px, cy - py) >= 31));
    const [left, top] = nearby || [x, y];
    placed.push([left, top]);
    marker.style.left = left + "px";
    marker.style.top = top + "px";
  });
}

stops.forEach(([day, title], index) => {
  const marker = node("button", String(index + 1), "marker");
  marker.type = "button";
  marker.title = title;
  marker.setAttribute("aria-label", "Остановка " + (index + 1) + ", день " + day + ". " + title);
  marker.addEventListener("click", () => showStop(index));
  markerElements.push(marker);
  markerLayer.append(marker);
});

["Все дни", ...days.map((day, index) => "День " + (index + 1))].forEach((label, index) => {
  const button = node("button", label);
  button.type = "button";
  button.addEventListener("click", () => setDay(index));
  filterElements.push(button);
  filters.append(button);
});

days.forEach((day, index) => {
  const card = node("article", "", "day-card");
  card.append(node("p", "День " + (index + 1), "eyebrow"), node("h3", day.title),
    node("p", day.difficulty + "/10 · " + day.effort, "difficulty"), node("p", day.text));
  const list = node("ul");
  stops.forEach((stop, stopIndex) => {
    if (stop[0] !== index + 1) return;
    const li = node("li");
    const button = node("button", stop[1], "stop-link");
    button.type = "button";
    button.addEventListener("click", () => {
      if (activeDay !== stop[0]) setDay(stop[0]);
      showStop(stopIndex);
      document.querySelector("#map-section").scrollIntoView();
      markerElements[stopIndex].focus({ preventScroll: true });
    });
    li.append(button);
    list.append(li);
  });
  if (list.childElementCount) card.append(list);
  dayCards.append(card);
});

new ResizeObserver(layOutMap).observe(map);
setDay(0);
