/* Micro Créatif
   alien-sky-narration.js
   Version 1.3 — 2026-12-16 09:50 (Vietnam time), by Claude AI: back to the 1.1 narration texts and timings (version 1.2 is
   withdrawn); the caption under the first video (k56 in alien-sky-languages.js 4.2) now says the trip narration.
   Version 1.2 — 2026-12-16 09:45 (Vietnam time), by Claude AI: the narration now says the caption under each video, word for
   word, in every language (k56 for the trip, k105 for the Galaxy trip, from alien-sky-languages.js 4.1): the trip has the
   caption's three sentences in its three parts; the Galaxy trip has 3 parts (was 4): the start, the galaxy giving way to the
   stars, and the end of the trip (from 13.0 s).
   Version 1.1 — 2026-12-16 09:35 (Vietnam time), by Claude AI: shorter first parts in fr, ja, zh-Hant, de, ar, ko and a shorter
   first Galaxy part in de and ja (the voices had to speak them too fast: up to 1.6 times the normal speed); the first part of each
   video starts at 0.3 s (was 0.8) and the first Trip part ends at 8.0 s (was 7.6), so it has more room.
   Version 1.0 — 2026-12-16 09:40 (Vietnam time), by Claude AI: narration of the two videos on alien-sky.html,
   videos/AS-AlienSky.mp4 (trip from Sol to Capella, 3 parts) and videos/AS-GalaxyTrip.mp4 (trip from outside the
   Milky Way to Sol, 4 parts), 29.9 s each, in the 12 languages of the site; voice only, no captions.
   make-alien-sky-audio.py reads alienSkyNarration from this file and builds
   videos/audio/AlienSky-Trip-<language>.m4a and videos/audio/AlienSky-Galaxy-<language>.m4a.
   The player at the end plays each silent video with the narration of the page's language
   (English until that language's file exists), kept in step with the video.
*/

const alienSkyNarration = {
  duration: 29.9,
  videos: {
    "Trip": {
      video: "AS-AlienSky.mp4",
      timings: [
        { start: 0.3, end: 8.0 },
        { start: 8.3, end: 17.8 },
        { start: 18.2, end: 29.6 }
      ],
      text: {
    "en": [
      "Alien Sky takes you to the stars. Here we leave the Sun for Capella, forty-three light-years away.",
      "As we travel, the constellations we know from Earth slowly stretch and change shape, because their stars are at very different distances.",
      "Capella grows brighter and brighter, until we arrive and see it as a real sun in the sky."
    ],
    "fr": [
      "Alien Sky vous emmène vers les étoiles : du Soleil à Capella, à 43 années-lumière.",
      "Pendant le voyage, les constellations que nous connaissons depuis la Terre s’étirent et changent de forme, car leurs étoiles sont à des distances très différentes.",
      "Capella devient de plus en plus brillante, jusqu’à notre arrivée : c’est alors un vrai soleil dans le ciel."
    ],
    "vi": [
      "Alien Sky đưa bạn đến các vì sao. Ở đây, chúng ta rời Mặt Trời để đến Capella, cách 43 năm ánh sáng.",
      "Trong chuyến đi, các chòm sao quen thuộc khi nhìn từ Trái Đất dần kéo giãn và đổi hình dạng, vì các ngôi sao của chúng ở những khoảng cách rất khác nhau.",
      "Capella ngày càng sáng hơn, cho đến khi chúng ta đến nơi và thấy nó như một mặt trời thật trên bầu trời."
    ],
    "ja": [
      "Alien Sky で星々へ。太陽を離れ、43光年先のカペラへ向かいます。",
      "旅の途中、地球から見慣れた星座は少しずつ伸びて形を変えます。星座の星々は、それぞれまったく違う距離にあるからです。",
      "カペラはどんどん明るくなり、到着すると空に輝く本物の太陽のように見えます。"
    ],
    "zh-Hans": [
      "Alien Sky 带你飞向群星。这里我们离开太阳，前往 43 光年外的五车二。",
      "旅途中，我们在地球上熟悉的星座会慢慢拉伸、改变形状，因为组成它们的恒星距离相差很大。",
      "五车二越来越亮，直到我们抵达，看到它成为天空中一颗真正的太阳。"
    ],
    "zh-Hant": [
      "Alien Sky 帶你飛向群星：從太陽前往 43 光年外的五車二。",
      "旅途中，我們在地球上熟悉的星座會慢慢拉長、改變形狀，因為組成它們的恆星距離相差很大。",
      "五車二越來越亮，直到我們抵達，看到它成為天空中一顆真正的太陽。"
    ],
    "es": [
      "Alien Sky te lleva a las estrellas. Aquí dejamos el Sol rumbo a Capella, a 43 años luz.",
      "Durante el viaje, las constelaciones que conocemos desde la Tierra se estiran y cambian de forma, porque sus estrellas están a distancias muy distintas.",
      "Capella brilla cada vez más, hasta que llegamos y la vemos como un verdadero sol en el cielo."
    ],
    "de": [
      "Alien Sky bringt Sie zu den Sternen: von der Sonne zu Capella, 43 Lichtjahre entfernt.",
      "Während der Reise dehnen sich die Sternbilder, die wir von der Erde kennen, und verändern ihre Form, weil ihre Sterne sehr unterschiedlich weit entfernt sind.",
      "Capella wird immer heller, bis wir ankommen und sie als echte Sonne am Himmel sehen."
    ],
    "it": [
      "Alien Sky ti porta tra le stelle. Qui lasciamo il Sole per Capella, a 43 anni luce.",
      "Durante il viaggio, le costellazioni che conosciamo dalla Terra si allungano e cambiano forma, perché le loro stelle si trovano a distanze molto diverse.",
      "Capella diventa sempre più luminosa, finché arriviamo e la vediamo come un vero sole nel cielo."
    ],
    "ru": [
      "Alien Sky уносит вас к звёздам. Здесь мы покидаем Солнце и летим к Капелле, до неё 43 световых года.",
      "В пути знакомые с Земли созвездия растягиваются и меняют форму, потому что их звёзды находятся на очень разных расстояниях.",
      "Капелла становится всё ярче, пока мы не прибываем и не видим её настоящим солнцем на небе."
    ],
    "ar": [
      "يأخذك Alien Sky إلى النجوم: من الشمس إلى العيّوق، على بعد 43 سنة ضوئية.",
      "خلال الرحلة، تتمدّد الكوكبات التي نعرفها من الأرض وتتغيّر أشكالها، لأن نجومها تقع على مسافات مختلفة جدًا.",
      "يزداد العيّوق سطوعًا شيئًا فشيئًا، حتى نصل ونراه شمسًا حقيقية في السماء."
    ],
    "ko": [
      "Alien Sky와 함께 별들로 떠나요. 태양에서 43광년 떨어진 카펠라로 갑니다.",
      "여행하는 동안 지구에서 익숙한 별자리들이 조금씩 늘어나며 모양이 바뀝니다. 별자리의 별들이 서로 아주 다른 거리에 있기 때문입니다.",
      "카펠라가 점점 밝아지다가, 도착하면 하늘에 뜬 진짜 태양처럼 보입니다."
    ]
  }
    },
    "Galaxy": {
      video: "AS-GalaxyTrip.mp4",
      timings: [
        { start: 0.3, end: 6.3 },
        { start: 6.5, end: 12.8 },
        { start: 13.0, end: 20.6 },
        { start: 21.0, end: 29.6 }
      ],
      text: {
    "en": [
      "This trip starts outside the Milky Way, looking at our galaxy from far away.",
      "We fly into the Orion Spur, where the picture of the galaxy gives way to the real stars of the catalog.",
      "The trip ends just outside the Solar System, with the Sun and its planets in view.",
      "Zoom in, and there is the Earth, turning in space."
    ],
    "fr": [
      "Ce voyage commence hors de la Voie lactée : notre galaxie vue de très loin.",
      "Nous entrons dans le bras d’Orion, où l’image de la galaxie laisse place aux vraies étoiles du catalogue.",
      "Le voyage s’arrête juste à l’extérieur du système solaire, avec le Soleil et ses planètes en vue.",
      "Zoomez, et voici la Terre, qui tourne dans l’espace."
    ],
    "vi": [
      "Chuyến đi này bắt đầu từ bên ngoài Dải Ngân Hà, nhìn thiên hà của chúng ta từ rất xa.",
      "Chúng ta bay vào nhánh Orion, nơi hình ảnh thiên hà nhường chỗ cho những ngôi sao thật trong danh mục.",
      "Chuyến đi kết thúc ngay bên ngoài Hệ Mặt Trời, với Mặt Trời và các hành tinh trong tầm mắt.",
      "Phóng to, và đây là Trái Đất, đang quay trong không gian."
    ],
    "ja": [
      "旅は天の川銀河の外から。遠くから私たちの銀河を眺めます。",
      "オリオン腕に入ると、銀河の絵はカタログの本物の星々に変わります。",
      "旅は太陽系のすぐ外で終わり、太陽と惑星たちが見えます。",
      "ズームすると、宇宙で回る地球が現れます。"
    ],
    "zh-Hans": [
      "这次旅程从银河系外开始，从远处眺望我们的星系。",
      "我们飞进猎户臂，星系的图像渐渐变成星表中真实的恒星。",
      "旅程在太阳系外不远处结束，太阳和行星都在眼前。",
      "放大，就能看到在太空中旋转的地球。"
    ],
    "zh-Hant": [
      "這次旅程從銀河系外開始，從遠處眺望我們的星系。",
      "我們飛進獵戶臂，星系的圖像漸漸變成星表中真實的恆星。",
      "旅程在太陽系外不遠處結束，太陽和行星都在眼前。",
      "放大，就能看到在太空中旋轉的地球。"
    ],
    "es": [
      "Este viaje empieza fuera de la Vía Láctea, mirando nuestra galaxia desde muy lejos.",
      "Entramos en el brazo de Orión, donde la imagen de la galaxia da paso a las estrellas reales del catálogo.",
      "El viaje termina justo fuera del Sistema Solar, con el Sol y sus planetas a la vista.",
      "Acerca la imagen, y ahí está la Tierra, girando en el espacio."
    ],
    "de": [
      "Wir starten außerhalb der Milchstraße und sehen unsere Galaxie aus der Ferne.",
      "Wir fliegen in den Orionarm, wo das Bild der Galaxie den echten Sternen des Katalogs weicht.",
      "Die Reise endet knapp außerhalb des Sonnensystems, mit der Sonne und ihren Planeten im Blick.",
      "Zoomen Sie hinein, und da ist die Erde, die sich im All dreht."
    ],
    "it": [
      "Questo viaggio parte fuori dalla Via Lattea, guardando la nostra galassia da molto lontano.",
      "Entriamo nel braccio di Orione, dove l’immagine della galassia lascia il posto alle vere stelle del catalogo.",
      "Il viaggio finisce appena fuori dal Sistema Solare, con il Sole e i suoi pianeti in vista.",
      "Ingrandisci, ed ecco la Terra, che gira nello spazio."
    ],
    "ru": [
      "Это путешествие начинается за пределами Млечного Пути: мы видим нашу Галактику издалека.",
      "Мы влетаем в рукав Ориона, где изображение Галактики сменяется настоящими звёздами каталога.",
      "Путешествие заканчивается сразу за пределами Солнечной системы, с Солнцем и его планетами перед глазами.",
      "Приблизьте, и вот Земля, вращающаяся в космосе."
    ],
    "ar": [
      "تبدأ هذه الرحلة خارج درب التبانة، حيث نرى مجرتنا من بعيد.",
      "نطير إلى ذراع الجبّار، حيث تحلّ النجوم الحقيقية من الفهرس محلّ صورة المجرة.",
      "تنتهي الرحلة خارج المجموعة الشمسية مباشرة، والشمس وكواكبها أمام أعيننا.",
      "كبّر الصورة، فتظهر الأرض وهي تدور في الفضاء."
    ],
    "ko": [
      "이 여행은 우리은하 밖에서 시작해, 멀리서 우리 은하를 바라봅니다.",
      "오리온 팔로 들어가면, 은하 그림이 목록에 있는 실제 별들로 바뀝니다.",
      "여행은 태양계 바로 바깥에서 끝나고, 태양과 행성들이 눈앞에 보입니다.",
      "확대하면, 우주에서 자전하는 지구가 나타납니다."
    ]
  }
    }
  }
};

/* Player for alien-sky.html: each silent video plays with the narration of the page's language. */
(function () {
  const players = [];

  function audioPath(name, code) {
    return "videos/audio/AlienSky-" + name + "-" + code + ".m4a";
  }

  Object.keys(alienSkyNarration.videos).forEach(function (name) {
    const source = document.querySelector('video source[src$="' + alienSkyNarration.videos[name].video + '"]');
    if (!source) return;
    const video = source.parentElement;
    const narration = document.createElement("audio");
    narration.preload = "auto";
    video.insertAdjacentElement("afterend", narration);

    function sync(force) {
      if (!Number.isFinite(narration.duration)) return;
      if (force || Math.abs(narration.currentTime - video.currentTime) > 0.5) {
        narration.currentTime = Math.min(video.currentTime, narration.duration);
      }
    }
    function follow() {
      narration.muted = video.muted;
      narration.volume = video.volume;
    }

    video.addEventListener("play", function () { sync(true); narration.play().catch(function () {}); });
    video.addEventListener("pause", function () { narration.pause(); });
    video.addEventListener("ended", function () { narration.pause(); });
    video.addEventListener("seeked", function () { sync(true); });
    video.addEventListener("timeupdate", function () { if (!video.paused && !video.seeking) sync(false); });
    video.addEventListener("volumechange", follow);
    narration.addEventListener("loadedmetadata", function () {
      sync(true);
      if (!video.paused) narration.play().catch(function () {});
    });
    follow();

    players.push(function (code) {
      narration.onerror = code === "en" ? null : function () {
        narration.onerror = null;
        narration.src = audioPath(name, "en");
      };
      narration.src = audioPath(name, code);
      narration.load();
    });
  });

  function setLanguage(code) {
    players.forEach(function (load) { load(code || "en"); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const selector = document.getElementById("languageSelect");
    setLanguage(selector && selector.value ? selector.value : "en");
    if (selector) selector.addEventListener("change", function () { setLanguage(selector.value); });
  });
})();
