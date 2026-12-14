/* Micro Créatif
   Virtual Telescope website languages
   Version 3.1 — 2026-12-14 20:40 (Vietnam time), by Claude AI: the Tethys picture is removed, so k13 is the Titan caption
   again (as in 2.8) and k63 is removed, in the 12 languages.
   Version 3.0 — 2026-12-14 20:35 (Vietnam time), by Claude AI: the pictures removed in 2.9 are back, with their captions
   k14, k45–k48 and k51 restored, in the 12 languages; k63 is the Titan caption (as k13 was in 2.8), since k13 is now Tethys's.
   Version 2.9 — 2026-12-14 20:30 (Vietnam time), by Claude AI: for Pro 1.0.2 and Lite 2.0.2, in the 12 languages:
   new picture captions k60 (Pleiades), k61 (Moon), k62 (Jupiter); k12 (Saturn) and k13 (now Tethys, tap a moon even in
   front of the planet or its rings) rewritten; k56 (M42) shown in red mode; k44 says the telescope limit; k19 (Lite)
   stars to magnitude 8; k34 adds the double-tap back to the true field of view; k36 adds that nothing outside the
   eyepiece is white in red; new table rows k58 (stars in their real colours, Pro) and k59 (iPhone, iPhone Duo, iPad and
   Mac); k14, k45–k48 and k51 removed (their pictures are no longer on the page).
   Version 2.8 — 2026-12-10 18:50 (Vietnam time), by Claude AI: k30 ("Coming soon on the App Store") removed in the 12 languages:
   both apps are now on the App Store and their buttons use k52.
   Version 2.7 — 2026-12-09 08:30 (Vietnam time), by Claude AI: the free app is renamed Virtual Telescope Lite in pageTitle,
   pageDescription, k10 (subtitle) and k43 (privacy line), in the 12 languages; k04 (Apps menu) and k32 keep
   "Virtual Telescope" for both apps.
   Version 2.6 — 2026-12-08 17:50 (Vietnam time), by Claude AI: captions of the two new Messier pictures, k56 (M42, the
   Orion Nebula) and k57 (M31, the Andromeda Galaxy, with M32 and M110), in the 12 languages.
   Version 2.5 — 2026-12-07 12:35 (Vietnam time), by Claude AI: new rows of the Free vs Pro table, in the 12 languages:
   k53 (objects below the horizon marked with their altitude, both apps), k54 (atmospheric refraction on the stars,
   Sun, Moon and planets, both apps), k55 (tap a Messier object, Pro); k38 (Pro converter) adds tapping a field, Tab and
   the arrow keys; k40 (Messier pictures) adds that the stars come from catalogs complete to about magnitude 11.5.
   Version 2.4 — 2026-12-06 11:20 (Vietnam time), by Claude AI: k52, the App Store button for Virtual Telescope Pro, now
   live ("Download on the App Store"), in the 12 languages.
   Version 2.3 — 2026-12-02 15:00 (Vietnam time), by Claude AI: k51 says about 2.5 million stars (was 2.4), like the rest
   of the page, in the 12 languages.
   Version 2.2 — 2026-12-02 14:55 (Vietnam time), by Claude AI: "the main moons" of Mars, Jupiter and Saturn instead of
   "the moons" (Pro shows some of them): pageDescription, k13, k27, k51, in the 12 languages.
   Version 2.1 — 2026-12-02 14:50 (Vietnam time), by Claude AI: k13 (Titan picture): a tap on any moon of Mars, Jupiter or
   Saturn gives its information, Titan being the example, in the 12 languages.
   Version 2.0 — 2026-12-02 14:45 (Vietnam time), by Claude AI: k51, the caption of the new star-information picture (a
   tap gives a star's or planet's information; about 110,000 stars in the free app, about 2.4 million and moons in Pro); k13
   (Titan) shortened to the moon and its information, in the 12 languages.
   Version 1.9 — 2026-12-02 14:30 (Vietnam time), by Claude AI: k45 (Go To picture, Pro only) back to 1.6's text, in the
   12 languages.
   Version 1.8 — 2026-12-02 14:25 (Vietnam time), by Claude AI: k13 (Titan picture) says that tapping a star or a planet
   for its information works in both apps, in the 12 languages.
   Version 1.7 — 2026-12-02 14:20 (Vietnam time), by Claude AI: k12 (Saturn and its rings, without its moons, too small
   to see in the picture) and k45 (Go To: the Moon, the planets and the Sun in both apps, the rest in Pro), in the 12 languages.
   Version 1.6 — 2026-12-02 14:15 (Vietnam time), by Claude AI: captions of the ten new Virtual Telescope Pro pictures
   (k11–k14 rewritten, k44–k49 new) and the "Free and Pro" label (k50), in the 12 languages.
   Version 1.5 — 2026-11-30 ~18:00 (Vietnam time), by Claude AI: new page for both apps, Virtual Telescope (free) and
   Virtual Telescope Pro: all texts rewritten (k10–k43: subtitle, picture captions, Free vs Pro table and its
   App Store buttons, The sky right now / Your telescope / Made for the night / The Pro converter, the Messier
   pictures as long-exposure photographs, privacy line with "Your location stays on this device."); k03
   (RA / Dec / AZ / Alt) removed from the Apps menu; Italian and Russian added, so the page is in the 12 languages.
   Version 1.4 — 2026-11-23 ~15:30 (Vietnam time), by Claude AI: k05 = Write abc (Apps menu), in every language.
   Version 1.3 — 2026-11-02 ~15:30 (Vietnam time), by Claude AI: Sol and Stars removed (the app is dropped): k05 removed.
   Version 1.2 — 2026-10-12 11:24 — by Claude AI

   To add a language:
   1. Copy one language block inside VIRTUAL_TELESCOPE_LANGUAGES.
   2. Change its language code, label, htmlLang and ogLocale.
   3. Translate its pageDescription and strings values.
   The HTML page and language menu do not need to be changed.
*/

const VIRTUAL_TELESCOPE_LANGUAGES = {
  "de": {
    "label": "Deutsch",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite (kostenlos) zeigt den Himmel so, wie er gerade an Ihrem Standort ist, und den Blick durch Ihr eigenes Teleskop. Virtual Telescope Pro bietet zusätzlich einen Koordinatenumrechner, rund 2.5 Millionen Sterne, 110 Messier-Objekte und die wichtigsten Monde von Mars, Jupiter und Saturn.",
    "mainNavigation": "Hauptnavigation",
    "languageSelector": "Sprache auswählen",
    "strings": {
      "k01": "Startseite",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "Über uns",
      "k09": "Kontakt",
      "k10": "Sehen Sie den Himmel so, wie er gerade an Ihrem Standort ist, und was Ihr eigenes Teleskop Ihnen zeigen wird. Virtual Telescope Lite ist kostenlos. Virtual Telescope Pro bietet zusätzlich einen Koordinatenumrechner, rund 2.5 Millionen Sterne, die Messier-Objekte und mehr.",
      "k11": "Der Umrechner: RA/Dec, Stundenwinkel/Dec und Azimut/Höhe, für jetzt, an Ihrem Standort.",
      "k12": "Saturn mit seinen Ringen und wichtigsten Monden, so wie Ihr Teleskop sie zeigen wird.",
      "k13": "Tippen Sie auf einen der wichtigsten Monde von Mars, Jupiter oder Saturn, um seine Informationen zu sehen – hier Titan, der Saturnmond.",
      "k15": "Kostenlos oder Pro?",
      "k16": "Beide Apps zeigen den Himmel so, wie er gerade an Ihrem Standort ist. Pro bietet zusätzlich die Werkzeuge und Kataloge für ernsthaftes Beobachten.",
      "k17": "Kostenlos",
      "k18": "Sterne",
      "k19": "Sterne bis Größenklasse 8",
      "k20": "Rund 2.5 Millionen Sterne",
      "k21": "Sonne, Mond und Planeten",
      "k22": "Der Blick durch Ihr eigenes Teleskop",
      "k23": "Objekt antippen für Informationen",
      "k24": "Grüne oder rote Anzeige",
      "k25": "Umrechner RA/Dec ↔ Stundenwinkel ↔ Azimut/Höhe",
      "k26": "110 Messier-Objekte",
      "k27": "Wichtigste Monde von Mars, Jupiter und Saturn",
      "k28": "Ausrichtungssterne",
      "k29": "Suche unter allen Sternen",
      "k31": "Der Himmel jetzt",
      "k32": "Virtual Telescope zeigt immer den aktuellen Moment: die Sterne, die Sonne, den Mond und die Planeten so, wie sie jetzt an Ihrem Standort stehen.",
      "k33": "Ihr Teleskop",
      "k34": "Beschreiben Sie Ihr Teleskop und sehen Sie, welchen Himmelsausschnitt es Ihnen zeigt – so wissen Sie, was Sie erwartet, bevor Sie durch das Okular schauen. Zoomen Sie auf einen Planeten oder ein Objekt und tippen Sie dann doppelt, um zum wahren Gesichtsfeld zurückzukehren – das Objekt wird wieder zentriert.",
      "k35": "Für die Nacht gemacht",
      "k36": "Wählen Sie eine grüne oder rote Anzeige. Rotes Licht erhält die Dunkelanpassung Ihrer Augen beim Beobachten. Im Rotmodus ist außerhalb des Okulars nichts weiß; die Ansicht im Okular behält ihre Farben.",
      "k37": "Der Pro-Umrechner",
      "k38": "Geben Sie ein Koordinatenpaar ein – RA/Dec, Stundenwinkel/Dec oder Azimut/Höhe – und erhalten Sie sofort die beiden anderen. Praktisch zum Ausrichten und Einstellen eines Teleskops. Tippen Sie auf ein Feld oder nutzen Sie Tab oder die Pfeiltasten einer Tastatur, um von Feld zu Feld zu wechseln.",
      "k39": "Zu den Messier-Bildern",
      "k40": "Die Messier-Bilder in Virtual Telescope Pro sind Langzeitbelichtungen: Sie sind heller und detailreicher als das, was das Auge am Okular sieht. Im Teleskop wirken die meisten dieser Objekte viel schwächer – eine Galaxie wie M60 erscheint als sanfter, schwacher Schimmer. Die Sterne in der Teleskopansicht stammen aus Katalogen, die bis etwa Größenklasse 11.5 vollständig sind: Mit einem großen Teleskop erscheinen schwächere Sterne nur in den Messier-Fotos.",
      "k41": "← Zurück zu den Apps",
      "k42": "Montreal | Ho-Chi-Minh-Stadt",
      "k43": "Datenschutz: Virtual Telescope Lite und Virtual Telescope Pro erfassen, speichern, übertragen oder teilen keinerlei personenbezogene Daten. Ihr Standort bleibt auf diesem Gerät.",
      "k44": "Mein Teleskop: Geben Sie Ihr Teleskop und Ihr Okular ein und erhalten Sie die Vergrößerung, das wahre Gesichtsfeld und die Grenze des Teleskops, die schwächsten Sterne, die es zeigen kann.",
      "k49": "Einstellungen: Koordinaten J2000 oder JNow, atmosphärische Refraktion, Temperatur und grüne oder rote Anzeige.",
      "k50": "Kostenlos und Pro",
      "k52": "Laden im App Store",
      "k53": "Objekte unter dem Horizont markiert, mit ihrer Höhe",
      "k54": "Atmosphärische Refraktion für Sterne, Sonne, Mond und Planeten",
      "k55": "Messier-Objekt antippen für Informationen",
      "k56": "M42, der Orionnebel, mit den jungen Sternen des Trapezes in seinem Zentrum – hier im Rotmodus: Außerhalb des Okulars ist nichts weiß.",
      "k57": "M31, die Andromedagalaxie, mit ihren beiden Begleitern M32 und M110.",
      "k58": "Sterne in ihren echten Farben",
      "k59": "Für iPhone, iPhone Duo, iPad und Mac",
      "k60": "M45, die Plejaden: junge, heiße Sterne in ihrer echten blauen Farbe.",
      "k61": "Der Mond mit seiner echten Oberfläche und der heutigen Phase, dazu der Erdschein auf seiner dunklen Seite.",
      "k62": "Jupiter mit seinen Bändern und wichtigsten Monden, so wie Ihr Teleskop sie zeigen wird.",
      "k14": "Der Mond, die Planeten und die Sonne – zum Betrachten in Ihrem Teleskop.",
      "k45": "Go To: Mond, Planeten und Sonne, die Ausrichtungssterne, alle Sterne und die Messier-Objekte.",
      "k46": "Die 110 Messier-Objekte: Nebel, Sternhaufen und Galaxien.",
      "k47": "Suchen Sie unter rund 2.5 Millionen Sternen nach Name, Bayer-Buchstabe, Gliese-, HIP- oder Gaia-DR3-Nummer.",
      "k48": "Die hellen Ausrichtungssterne zum Ausrichten Ihres Teleskops.",
      "k51": "Tippen Sie auf einen Stern oder Planeten, um seine Informationen zu sehen. Der Katalog der kostenlosen App umfasst rund 110,000 Sterne; Pro umfasst rund 2.5 Millionen und zeigt zusätzlich die wichtigsten Monde von Mars, Jupiter und Saturn."
    },
    "htmlLang": "de",
    "ogLocale": "de_DE"
  },
  "en": {
    "label": "English",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite (free) shows the sky as it is right now from where you are, and the view in your own telescope. Virtual Telescope Pro adds a coordinate converter, about 2.5 million stars, 110 Messier objects and the main moons of Mars, Jupiter and Saturn.",
    "mainNavigation": "Main navigation",
    "languageSelector": "Choose language",
    "strings": {
      "k01": "Home",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "About",
      "k09": "Contact",
      "k10": "See the sky as it is right now from where you are, and what your own telescope will show you. Virtual Telescope Lite is free. Virtual Telescope Pro adds a coordinate converter, about 2.5 million stars, the Messier objects and more.",
      "k11": "The converter: RA/Dec, hour angle/Dec and azimuth/altitude, for right now, from where you are.",
      "k12": "Saturn, its rings and its main moons, as your telescope will show them.",
      "k13": "Tap one of the main moons of Mars, Jupiter or Saturn for its information — here, Saturn’s moon Titan.",
      "k15": "Free or Pro?",
      "k16": "Both apps show the sky as it is right now from where you are. Pro adds the tools and catalogues for serious observing.",
      "k17": "Free",
      "k18": "Stars",
      "k19": "Stars to magnitude 8",
      "k20": "About 2.5 million stars",
      "k21": "Sun, Moon and planets",
      "k22": "The view in your own telescope",
      "k23": "Tap an object for its information",
      "k24": "Green or red display",
      "k25": "RA/Dec ↔ hour angle ↔ azimuth/altitude converter",
      "k26": "110 Messier objects",
      "k27": "Main moons of Mars, Jupiter and Saturn",
      "k28": "Alignment stars",
      "k29": "Search among all the stars",
      "k31": "The sky right now",
      "k32": "Virtual Telescope always shows the present moment: the stars, the Sun, the Moon and the planets as they are now, from where you are.",
      "k33": "Your telescope",
      "k34": "Describe your telescope and see the part of the sky it will show you, so you know what to expect before you look through the eyepiece. Zoom in on a planet or an object, then double-tap to return to the true field of view, with the object centred again.",
      "k35": "Made for the night",
      "k36": "Choose a green or red display. Red light keeps your eyes used to the dark while you observe. In red, nothing outside the eyepiece is white, and the view inside the eyepiece keeps its colours.",
      "k37": "The Pro converter",
      "k38": "Enter one pair of coordinates — RA/Dec, hour angle/Dec or azimuth/altitude — and get the other two at once. Useful for aligning and pointing a telescope. Tap a field, or use Tab or the arrow keys on a keyboard, to move from one field to another.",
      "k39": "About the Messier pictures",
      "k40": "The Messier pictures in Virtual Telescope Pro are long-exposure photographs: they are brighter and more detailed than what your eye sees at the eyepiece. Through a telescope, most of these objects look much fainter — a galaxy such as M60 looks like a soft, faint glow. The stars in the telescope view come from catalogs complete to about magnitude 11.5: with a large telescope, fainter stars show only inside the Messier photographs.",
      "k41": "← Back to apps",
      "k42": "Montreal | Ho Chi Minh City",
      "k43": "Privacy: Virtual Telescope Lite and Virtual Telescope Pro do not collect, store, transmit or share any personal information. Your location stays on this device.",
      "k44": "My Telescope: enter your telescope and eyepiece to get the magnification, the true field of view and the telescope limit, the faintest stars it can show.",
      "k49": "Settings: J2000 or JNow coordinates, atmospheric refraction, temperature, and a green or red display.",
      "k50": "Free and Pro",
      "k52": "Download on the App Store",
      "k53": "Objects below the horizon marked, with their altitude",
      "k54": "Atmospheric refraction on the stars, Sun, Moon and planets",
      "k55": "Tap a Messier object for its information",
      "k56": "M42, the Orion Nebula, with the young stars of the Trapezium at its heart — here in red mode: nothing outside the eyepiece is white.",
      "k57": "M31, the Andromeda Galaxy, with its two companions M32 and M110.",
      "k58": "Stars in their real colours",
      "k59": "For iPhone, iPhone Duo, iPad and Mac",
      "k60": "M45, the Pleiades: young, hot stars in their real blue colour.",
      "k61": "The Moon with its real surface and today’s phase, and the earthshine on its dark side.",
      "k62": "Jupiter, its bands and its main moons, as your telescope will show them.",
      "k14": "The Moon, the planets and the Sun, to see in your telescope.",
      "k45": "Go To: the Moon, the planets and the Sun, the alignment stars, all the stars and the Messier objects.",
      "k46": "The 110 Messier objects: nebulae, star clusters and galaxies.",
      "k47": "Search about 2.5 million stars by name, Bayer letter, Gliese, HIP or Gaia DR3 number.",
      "k48": "The bright alignment stars, to align your telescope.",
      "k51": "Tap a star or a planet for its information. The free app’s catalog has about 110,000 stars; Pro has about 2.5 million and adds the main moons of Mars, Jupiter and Saturn."
    },
    "htmlLang": "en-CA",
    "ogLocale": "en_CA"
  },
  "es": {
    "label": "Español",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite (gratis) muestra el cielo tal como está ahora mismo desde donde usted está, y la vista en su propio telescopio. Virtual Telescope Pro añade un conversor de coordenadas, unos 2.5 millones de estrellas, 110 objetos Messier y las principales lunas de Marte, Júpiter y Saturno.",
    "mainNavigation": "Navegación principal",
    "languageSelector": "Elegir idioma",
    "strings": {
      "k01": "Inicio",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "Acerca de",
      "k09": "Contacto",
      "k10": "Vea el cielo tal como está ahora mismo desde donde usted está, y lo que le mostrará su propio telescopio. Virtual Telescope Lite es gratis. Virtual Telescope Pro añade un conversor de coordenadas, unos 2.5 millones de estrellas, los objetos Messier y mucho más.",
      "k11": "El conversor: AR/Dec, ángulo horario/Dec y acimut/altura, para ahora mismo, desde donde usted está.",
      "k12": "Saturno, sus anillos y sus principales lunas, tal como se los mostrará su telescopio.",
      "k13": "Toque una de las principales lunas de Marte, Júpiter o Saturno para ver su información; aquí, Titán, la luna de Saturno.",
      "k15": "¿Gratis o Pro?",
      "k16": "Las dos apps muestran el cielo tal como está ahora mismo desde donde usted está. Pro añade las herramientas y los catálogos para la observación seria.",
      "k17": "Gratis",
      "k18": "Estrellas",
      "k19": "Estrellas hasta la magnitud 8",
      "k20": "Unos 2.5 millones de estrellas",
      "k21": "Sol, Luna y planetas",
      "k22": "La vista en su propio telescopio",
      "k23": "Toque un objeto para ver su información",
      "k24": "Pantalla verde o roja",
      "k25": "Conversor AR/Dec ↔ ángulo horario ↔ acimut/altura",
      "k26": "110 objetos Messier",
      "k27": "Principales lunas de Marte, Júpiter y Saturno",
      "k28": "Estrellas de alineación",
      "k29": "Búsqueda entre todas las estrellas",
      "k31": "El cielo ahora mismo",
      "k32": "Virtual Telescope siempre muestra el momento presente: las estrellas, el Sol, la Luna y los planetas tal como están ahora, desde donde usted está.",
      "k33": "Su telescopio",
      "k34": "Describa su telescopio y vea la parte del cielo que le mostrará, para saber qué esperar antes de mirar por el ocular. Acerque la vista a un planeta o un objeto y luego toque dos veces para volver al campo real, con el objeto otra vez en el centro.",
      "k35": "Hecho para la noche",
      "k36": "Elija una pantalla verde o roja. La luz roja mantiene sus ojos adaptados a la oscuridad mientras observa. En rojo, nada es blanco fuera del ocular, y la vista dentro del ocular conserva sus colores.",
      "k37": "El conversor Pro",
      "k38": "Introduzca un par de coordenadas — AR/Dec, ángulo horario/Dec o acimut/altura — y obtenga al instante los otros dos. Útil para alinear y apuntar un telescopio. Toque un campo, o use Tab o las flechas de un teclado, para pasar de un campo a otro.",
      "k39": "Sobre las imágenes Messier",
      "k40": "Las imágenes Messier de Virtual Telescope Pro son fotografías de larga exposición: son más brillantes y detalladas que lo que el ojo ve en el ocular. Con un telescopio, la mayoría de estos objetos se ven mucho más débiles: una galaxia como M60 parece un resplandor suave y tenue. Las estrellas de la vista del telescopio provienen de catálogos completos hasta la magnitud 11.5 aproximadamente: con un telescopio grande, las estrellas más débiles solo aparecen dentro de las fotografías Messier.",
      "k41": "← Volver a las apps",
      "k42": "Montreal | Ciudad Ho Chi Minh",
      "k43": "Privacidad: Virtual Telescope Lite y Virtual Telescope Pro no recopilan, almacenan, transmiten ni comparten ninguna información personal. Su ubicación permanece en este dispositivo.",
      "k44": "Mi telescopio: introduzca su telescopio y su ocular para obtener el aumento, el campo real y el límite del telescopio, las estrellas más débiles que puede mostrar.",
      "k49": "Ajustes: coordenadas J2000 o JNow, refracción atmosférica, temperatura y pantalla verde o roja.",
      "k50": "Gratis y Pro",
      "k52": "Descárgalo en el App Store",
      "k53": "Objetos bajo el horizonte señalados, con su altura",
      "k54": "Refracción atmosférica en las estrellas, el Sol, la Luna y los planetas",
      "k55": "Toque un objeto Messier para ver su información",
      "k56": "M42, la nebulosa de Orión, con las jóvenes estrellas del Trapecio en su centro; aquí en modo rojo: nada es blanco fuera del ocular.",
      "k57": "M31, la galaxia de Andrómeda, con sus dos compañeras M32 y M110.",
      "k58": "Estrellas en sus colores reales",
      "k59": "Para iPhone, iPhone Duo, iPad y Mac",
      "k60": "M45, las Pléyades: estrellas jóvenes y calientes en su color azul real.",
      "k61": "La Luna con su superficie real y la fase de hoy, y la luz cenicienta en su parte oscura.",
      "k62": "Júpiter, sus bandas y sus principales lunas, tal como se los mostrará su telescopio.",
      "k14": "La Luna, los planetas y el Sol, para verlos en su telescopio.",
      "k45": "Go To: la Luna, los planetas y el Sol, las estrellas de alineación, todas las estrellas y los objetos Messier.",
      "k46": "Los 110 objetos Messier: nebulosas, cúmulos de estrellas y galaxias.",
      "k47": "Busque entre unos 2.5 millones de estrellas por nombre, letra de Bayer o número Gliese, HIP o Gaia DR3.",
      "k48": "Las estrellas brillantes de alineación, para alinear su telescopio.",
      "k51": "Toque una estrella o un planeta para ver su información. El catálogo de la app gratuita tiene unas 110,000 estrellas; Pro tiene unos 2.5 millones y añade las principales lunas de Marte, Júpiter y Saturno."
    },
    "htmlLang": "es",
    "ogLocale": "es_ES"
  },
  "fr": {
    "label": "Français",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite (gratuit) montre le ciel tel qu’il est en ce moment, là où vous êtes, et la vue dans votre propre télescope. Virtual Telescope Pro ajoute un convertisseur de coordonnées, environ 2.5 millions d’étoiles, 110 objets de Messier et les principales lunes de Mars, de Jupiter et de Saturne.",
    "mainNavigation": "Navigation principale",
    "languageSelector": "Choisir la langue",
    "strings": {
      "k01": "Accueil",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "À propos",
      "k09": "Contact",
      "k10": "Voyez le ciel tel qu’il est en ce moment, là où vous êtes, et ce que votre propre télescope vous montrera. Virtual Telescope Lite est gratuit. Virtual Telescope Pro ajoute un convertisseur de coordonnées, environ 2.5 millions d’étoiles, les objets de Messier et plus encore.",
      "k11": "Le convertisseur : AD/Déc, angle horaire/Déc et azimut/hauteur, pour maintenant, là où vous êtes.",
      "k12": "Saturne, ses anneaux et ses principales lunes, comme votre télescope vous les montrera.",
      "k13": "Touchez l’une des principales lunes de Mars, de Jupiter ou de Saturne pour voir ses informations — ici, Titan, la lune de Saturne.",
      "k15": "Gratuit ou Pro ?",
      "k16": "Les deux apps montrent le ciel tel qu’il est en ce moment, là où vous êtes. Pro ajoute les outils et les catalogues pour l’observation sérieuse.",
      "k17": "Gratuit",
      "k18": "Étoiles",
      "k19": "Étoiles jusqu’à la magnitude 8",
      "k20": "Environ 2.5 millions d’étoiles",
      "k21": "Soleil, Lune et planètes",
      "k22": "La vue dans votre propre télescope",
      "k23": "Touchez un objet pour voir ses informations",
      "k24": "Affichage vert ou rouge",
      "k25": "Convertisseur AD/Déc ↔ angle horaire ↔ azimut/hauteur",
      "k26": "110 objets de Messier",
      "k27": "Principales lunes de Mars, de Jupiter et de Saturne",
      "k28": "Étoiles d’alignement",
      "k29": "Recherche parmi toutes les étoiles",
      "k31": "Le ciel en ce moment",
      "k32": "Virtual Telescope montre toujours le moment présent : les étoiles, le Soleil, la Lune et les planètes tels qu’ils sont maintenant, là où vous êtes.",
      "k33": "Votre télescope",
      "k34": "Décrivez votre télescope et voyez la partie du ciel qu’il vous montrera, pour savoir à quoi vous attendre avant de regarder dans l’oculaire. Grossissez sur une planète ou un objet, puis touchez deux fois pour revenir au champ réel, l’objet recentré.",
      "k35": "Conçu pour la nuit",
      "k36": "Choisissez un affichage vert ou rouge. La lumière rouge garde vos yeux habitués à l’obscurité pendant l’observation. En rouge, rien n’est blanc hors de l’oculaire, et la vue dans l’oculaire garde ses couleurs.",
      "k37": "Le convertisseur Pro",
      "k38": "Entrez une paire de coordonnées — AD/Déc, angle horaire/Déc ou azimut/hauteur — et obtenez aussitôt les deux autres. Pratique pour aligner et pointer un télescope. Touchez un champ, ou utilisez Tab ou les flèches d’un clavier, pour passer d’un champ à l’autre.",
      "k39": "À propos des images de Messier",
      "k40": "Les images de Messier de Virtual Telescope Pro sont des photographies à longue pose : elles sont plus lumineuses et plus détaillées que ce que l’œil voit à l’oculaire. Au télescope, la plupart de ces objets paraissent beaucoup plus faibles — une galaxie comme M60 ressemble à une lueur douce et pâle. Les étoiles de la vue du télescope viennent de catalogues complets jusqu’à la magnitude 11.5 environ : avec un grand télescope, les étoiles plus faibles n’apparaissent que dans les photographies de Messier.",
      "k41": "← Retour aux apps",
      "k42": "Montréal | Hô Chi Minh-Ville",
      "k43": "Confidentialité : Virtual Telescope Lite et Virtual Telescope Pro ne collectent, ne stockent, ne transmettent ni ne partagent aucun renseignement personnel. Votre position reste sur cet appareil.",
      "k44": "Mon télescope : entrez votre télescope et votre oculaire pour obtenir le grossissement, le champ réel et la limite du télescope, les étoiles les plus faibles qu’il peut montrer.",
      "k49": "Réglages : coordonnées J2000 ou JNow, réfraction atmosphérique, température, et affichage vert ou rouge.",
      "k50": "Gratuit et Pro",
      "k52": "Télécharger dans l’App Store",
      "k53": "Objets sous l’horizon signalés, avec leur hauteur",
      "k54": "Réfraction atmosphérique appliquée aux étoiles, au Soleil, à la Lune et aux planètes",
      "k55": "Touchez un objet de Messier pour voir ses informations",
      "k56": "M42, la nébuleuse d’Orion, avec les jeunes étoiles du Trapèze en son cœur — ici en mode rouge : rien n’est blanc hors de l’oculaire.",
      "k57": "M31, la galaxie d’Andromède, avec ses deux compagnes M32 et M110.",
      "k58": "Étoiles dans leurs vraies couleurs",
      "k59": "Pour iPhone, iPhone Duo, iPad et Mac",
      "k60": "M45, les Pléiades : de jeunes étoiles chaudes dans leur vraie couleur bleue.",
      "k61": "La Lune avec sa vraie surface et sa phase du jour, et la lumière cendrée sur sa partie sombre.",
      "k62": "Jupiter, ses bandes et ses principales lunes, comme votre télescope vous les montrera.",
      "k14": "La Lune, les planètes et le Soleil, à voir dans votre télescope.",
      "k45": "Go To : la Lune, les planètes et le Soleil, les étoiles d’alignement, toutes les étoiles et les objets de Messier.",
      "k46": "Les 110 objets de Messier : nébuleuses, amas d’étoiles et galaxies.",
      "k47": "Cherchez parmi environ 2.5 millions d’étoiles par nom, lettre de Bayer, numéro Gliese, HIP ou Gaia DR3.",
      "k48": "Les étoiles brillantes d’alignement, pour aligner votre télescope.",
      "k51": "Touchez une étoile ou une planète pour voir ses informations. Le catalogue de l’app gratuite compte environ 110,000 étoiles ; Pro en compte environ 2.5 millions et ajoute les principales lunes de Mars, de Jupiter et de Saturne."
    },
    "htmlLang": "fr-CA",
    "ogLocale": "fr_CA"
  },
  "it": {
    "label": "Italiano",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite (gratis) mostra il cielo com’è in questo momento dal luogo in cui ti trovi e la vista nel tuo telescopio. Virtual Telescope Pro aggiunge un convertitore di coordinate, circa 2.5 milioni di stelle, 110 oggetti di Messier e le principali lune di Marte, Giove e Saturno.",
    "mainNavigation": "Navigazione principale",
    "languageSelector": "Scegli la lingua",
    "strings": {
      "k01": "Home",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "Informazioni",
      "k09": "Contatti",
      "k10": "Guarda il cielo com’è in questo momento dal luogo in cui ti trovi, e ciò che ti mostrerà il tuo telescopio. Virtual Telescope Lite è gratis. Virtual Telescope Pro aggiunge un convertitore di coordinate, circa 2.5 milioni di stelle, gli oggetti di Messier e molto altro.",
      "k11": "Il convertitore: AR/Dec, angolo orario/Dec e azimut/altezza, per adesso, dal luogo in cui ti trovi.",
      "k12": "Saturno, i suoi anelli e le sue lune principali, come te li mostrerà il tuo telescopio.",
      "k13": "Tocca una delle principali lune di Marte, Giove o Saturno per le sue informazioni: qui Titano, la luna di Saturno.",
      "k15": "Gratis o Pro?",
      "k16": "Entrambe le app mostrano il cielo com’è in questo momento dal luogo in cui ti trovi. Pro aggiunge gli strumenti e i cataloghi per l’osservazione seria.",
      "k17": "Gratis",
      "k18": "Stelle",
      "k19": "Stelle fino alla magnitudine 8",
      "k20": "Circa 2.5 milioni di stelle",
      "k21": "Sole, Luna e pianeti",
      "k22": "La vista nel tuo telescopio",
      "k23": "Tocca un oggetto per le sue informazioni",
      "k24": "Schermo verde o rosso",
      "k25": "Convertitore AR/Dec ↔ angolo orario ↔ azimut/altezza",
      "k26": "110 oggetti di Messier",
      "k27": "Principali lune di Marte, Giove e Saturno",
      "k28": "Stelle di allineamento",
      "k29": "Ricerca tra tutte le stelle",
      "k31": "Il cielo adesso",
      "k32": "Virtual Telescope mostra sempre il momento presente: le stelle, il Sole, la Luna e i pianeti come sono adesso, dal luogo in cui ti trovi.",
      "k33": "Il tuo telescopio",
      "k34": "Descrivi il tuo telescopio e guarda la parte di cielo che ti mostrerà, così sai cosa aspettarti prima di guardare nell’oculare. Ingrandisci su un pianeta o un oggetto, poi tocca due volte per tornare al campo reale, con l’oggetto di nuovo al centro.",
      "k35": "Pensato per la notte",
      "k36": "Scegli uno schermo verde o rosso. La luce rossa mantiene i tuoi occhi abituati al buio mentre osservi. In rosso, nulla è bianco fuori dall’oculare, e la vista nell’oculare conserva i suoi colori.",
      "k37": "Il convertitore Pro",
      "k38": "Inserisci una coppia di coordinate — AR/Dec, angolo orario/Dec o azimut/altezza — e ottieni subito le altre due. Utile per allineare e puntare un telescopio. Tocca un campo, oppure usa Tab o le frecce di una tastiera, per passare da un campo all’altro.",
      "k39": "Le immagini di Messier",
      "k40": "Le immagini di Messier di Virtual Telescope Pro sono fotografie a lunga esposizione: sono più luminose e dettagliate di ciò che l’occhio vede all’oculare. Al telescopio, la maggior parte di questi oggetti appare molto più debole: una galassia come M60 sembra un tenue bagliore diffuso. Le stelle nella vista del telescopio provengono da cataloghi completi fino a circa la magnitudine 11.5: con un grande telescopio, le stelle più deboli compaiono solo nelle fotografie di Messier.",
      "k41": "← Torna alle app",
      "k42": "Montréal | Città di Ho Chi Minh",
      "k43": "Privacy: Virtual Telescope Lite e Virtual Telescope Pro non raccolgono, memorizzano, trasmettono né condividono alcuna informazione personale. La tua posizione rimane su questo dispositivo.",
      "k44": "Il mio telescopio: inserisci il telescopio e l’oculare per ottenere l’ingrandimento, il campo reale e il limite del telescopio, le stelle più deboli che può mostrare.",
      "k49": "Impostazioni: coordinate J2000 o JNow, rifrazione atmosferica, temperatura e schermo verde o rosso.",
      "k50": "Gratis e Pro",
      "k52": "Scarica su App Store",
      "k53": "Oggetti sotto l’orizzonte segnalati, con la loro altezza",
      "k54": "Rifrazione atmosferica su stelle, Sole, Luna e pianeti",
      "k55": "Tocca un oggetto di Messier per le sue informazioni",
      "k56": "M42, la nebulosa di Orione, con le giovani stelle del Trapezio al suo centro; qui in modalità rossa: nulla è bianco fuori dall’oculare.",
      "k57": "M31, la galassia di Andromeda, con le sue due compagne M32 e M110.",
      "k58": "Stelle nei loro veri colori",
      "k59": "Per iPhone, iPhone Duo, iPad e Mac",
      "k60": "M45, le Pleiadi: stelle giovani e calde nel loro vero colore blu.",
      "k61": "La Luna con la sua vera superficie e la fase di oggi, e la luce cinerea sul lato oscuro.",
      "k62": "Giove, le sue bande e le sue lune principali, come te li mostrerà il tuo telescopio.",
      "k14": "La Luna, i pianeti e il Sole, da vedere nel tuo telescopio.",
      "k45": "Go To: la Luna, i pianeti e il Sole, le stelle di allineamento, tutte le stelle e gli oggetti di Messier.",
      "k46": "I 110 oggetti di Messier: nebulose, ammassi stellari e galassie.",
      "k47": "Cerca tra circa 2.5 milioni di stelle per nome, lettera di Bayer o numero Gliese, HIP o Gaia DR3.",
      "k48": "Le stelle brillanti di allineamento, per allineare il tuo telescopio.",
      "k51": "Tocca una stella o un pianeta per le sue informazioni. Il catalogo dell’app gratuita ha circa 110,000 stelle; Pro ne ha circa 2.5 milioni e aggiunge le principali lune di Marte, Giove e Saturno."
    },
    "htmlLang": "it-IT",
    "ogLocale": "it_IT"
  },
  "vi": {
    "label": "Tiếng Việt",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite (miễn phí) hiển thị bầu trời đúng như lúc này tại nơi bạn đang đứng, và hình ảnh qua chính kính thiên văn của bạn. Virtual Telescope Pro bổ sung công cụ chuyển đổi tọa độ, khoảng 2.5 triệu ngôi sao, 110 thiên thể Messier và các vệ tinh chính của Sao Hỏa, Sao Mộc và Sao Thổ.",
    "mainNavigation": "Điều hướng chính",
    "languageSelector": "Chọn ngôn ngữ",
    "strings": {
      "k01": "Trang chủ",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "Giới thiệu",
      "k09": "Liên hệ",
      "k10": "Xem bầu trời đúng như lúc này tại nơi bạn đang đứng, và những gì chính kính thiên văn của bạn sẽ cho thấy. Virtual Telescope Lite miễn phí. Virtual Telescope Pro bổ sung công cụ chuyển đổi tọa độ, khoảng 2.5 triệu ngôi sao, các thiên thể Messier và nhiều hơn nữa.",
      "k11": "Công cụ chuyển đổi: RA/Dec, góc giờ/Dec và phương vị/độ cao, cho lúc này, tại nơi bạn đang đứng.",
      "k12": "Sao Thổ, vành đai và các vệ tinh chính của nó, đúng như kính thiên văn của bạn sẽ cho thấy.",
      "k13": "Chạm vào một trong các vệ tinh chính của Sao Hỏa, Sao Mộc hoặc Sao Thổ để xem thông tin — ở đây là Titan, vệ tinh của Sao Thổ.",
      "k15": "Miễn phí hay Pro?",
      "k16": "Cả hai ứng dụng đều hiển thị bầu trời đúng như lúc này tại nơi bạn đang đứng. Pro bổ sung các công cụ và danh mục cho việc quan sát nghiêm túc.",
      "k17": "Miễn phí",
      "k18": "Sao",
      "k19": "Các sao đến cấp sao 8",
      "k20": "Khoảng 2.5 triệu ngôi sao",
      "k21": "Mặt Trời, Mặt Trăng và các hành tinh",
      "k22": "Hình ảnh qua chính kính thiên văn của bạn",
      "k23": "Chạm vào một thiên thể để xem thông tin",
      "k24": "Màn hình xanh lục hoặc đỏ",
      "k25": "Chuyển đổi RA/Dec ↔ góc giờ ↔ phương vị/độ cao",
      "k26": "110 thiên thể Messier",
      "k27": "Các vệ tinh chính của Sao Hỏa, Sao Mộc và Sao Thổ",
      "k28": "Sao căn chỉnh",
      "k29": "Tìm kiếm trong tất cả các sao",
      "k31": "Bầu trời lúc này",
      "k32": "Virtual Telescope luôn hiển thị thời điểm hiện tại: các ngôi sao, Mặt Trời, Mặt Trăng và các hành tinh đúng như lúc này, tại nơi bạn đang đứng.",
      "k33": "Kính thiên văn của bạn",
      "k34": "Mô tả kính thiên văn của bạn và xem phần bầu trời mà nó sẽ cho thấy, để biết trước điều sẽ thấy khi nhìn qua thị kính. Phóng to một hành tinh hoặc thiên thể, rồi chạm hai lần để trở về trường nhìn thực, với thiên thể được đưa lại vào giữa.",
      "k35": "Dành cho ban đêm",
      "k36": "Chọn màn hình xanh lục hoặc đỏ. Ánh sáng đỏ giúp mắt bạn vẫn thích nghi với bóng tối khi quan sát. Ở chế độ đỏ, không có gì màu trắng bên ngoài thị kính, và khung nhìn trong thị kính vẫn giữ màu sắc.",
      "k37": "Công cụ chuyển đổi Pro",
      "k38": "Nhập một cặp tọa độ — RA/Dec, góc giờ/Dec hoặc phương vị/độ cao — và nhận ngay hai cặp còn lại. Hữu ích để căn chỉnh và hướng kính thiên văn. Chạm vào một ô, hoặc dùng phím Tab hay các phím mũi tên trên bàn phím, để chuyển từ ô này sang ô khác.",
      "k39": "Về hình ảnh Messier",
      "k40": "Hình ảnh Messier trong Virtual Telescope Pro là ảnh chụp phơi sáng dài: chúng sáng hơn và chi tiết hơn những gì mắt bạn thấy qua thị kính. Qua kính thiên văn, phần lớn các thiên thể này mờ hơn nhiều — một thiên hà như M60 trông như một vầng sáng mờ nhạt. Các sao trong khung nhìn kính thiên văn lấy từ các danh mục đầy đủ đến khoảng cấp sao 11.5: với kính thiên văn lớn, những sao mờ hơn chỉ xuất hiện trong ảnh Messier.",
      "k41": "← Quay lại ứng dụng",
      "k42": "Montréal | Thành phố Hồ Chí Minh",
      "k43": "Quyền riêng tư: Virtual Telescope Lite và Virtual Telescope Pro không thu thập, lưu trữ, truyền hoặc chia sẻ bất kỳ thông tin cá nhân nào. Vị trí của bạn chỉ lưu trên thiết bị này.",
      "k44": "Kính thiên văn của tôi: nhập kính thiên văn và thị kính để biết độ phóng đại, trường nhìn thực và giới hạn của kính, những sao mờ nhất nó có thể cho thấy.",
      "k49": "Cài đặt: tọa độ J2000 hoặc JNow, khúc xạ khí quyển, nhiệt độ, và màn hình xanh lục hoặc đỏ.",
      "k50": "Miễn phí và Pro",
      "k52": "Tải xuống trên App Store",
      "k53": "Đánh dấu thiên thể dưới đường chân trời, kèm độ cao",
      "k54": "Khúc xạ khí quyển cho các sao, Mặt Trời, Mặt Trăng và các hành tinh",
      "k55": "Chạm vào một thiên thể Messier để xem thông tin",
      "k56": "M42, tinh vân Lạp Hộ, với các ngôi sao trẻ của cụm Trapezium ở trung tâm — ở đây là chế độ đỏ: không có gì màu trắng bên ngoài thị kính.",
      "k57": "M31, thiên hà Tiên Nữ, cùng hai thiên hà đồng hành M32 và M110.",
      "k58": "Các sao với màu sắc thật",
      "k59": "Cho iPhone, iPhone Duo, iPad và Mac",
      "k60": "M45, cụm sao Thất Nữ: những ngôi sao trẻ, nóng với màu xanh thật của chúng.",
      "k61": "Mặt Trăng với bề mặt thật và pha trăng hôm nay, cùng ánh sáng Trái Đất phản chiếu trên phần tối.",
      "k62": "Sao Mộc, các dải mây và các vệ tinh chính của nó, đúng như kính thiên văn của bạn sẽ cho thấy.",
      "k14": "Mặt Trăng, các hành tinh và Mặt Trời, để xem qua kính thiên văn của bạn.",
      "k45": "Go To: Mặt Trăng, các hành tinh và Mặt Trời, các sao căn chỉnh, tất cả các sao và các thiên thể Messier.",
      "k46": "110 thiên thể Messier: tinh vân, cụm sao và thiên hà.",
      "k47": "Tìm trong khoảng 2.5 triệu ngôi sao theo tên, ký hiệu Bayer, số Gliese, HIP hoặc Gaia DR3.",
      "k48": "Các sao căn chỉnh sáng, để căn chỉnh kính thiên văn của bạn.",
      "k51": "Chạm vào một ngôi sao hoặc hành tinh để xem thông tin. Danh mục của ứng dụng miễn phí có khoảng 110,000 ngôi sao; Pro có khoảng 2.5 triệu và bổ sung các vệ tinh chính của Sao Hỏa, Sao Mộc và Sao Thổ."
    },
    "htmlLang": "vi-VN",
    "ogLocale": "vi_VN"
  },
  "ru": {
    "label": "Русский",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite (бесплатно) показывает небо таким, какое оно сейчас там, где вы находитесь, и вид в ваш собственный телескоп. Virtual Telescope Pro добавляет конвертер координат, около 2.5 миллиона звёзд, 110 объектов Мессье и основные спутники Марса, Юпитера и Сатурна.",
    "mainNavigation": "Основная навигация",
    "languageSelector": "Выбрать язык",
    "strings": {
      "k01": "Главная",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "О нас",
      "k09": "Контакты",
      "k10": "Смотрите небо таким, какое оно сейчас там, где вы находитесь, и то, что покажет ваш собственный телескоп. Virtual Telescope Lite — бесплатное приложение. Virtual Telescope Pro добавляет конвертер координат, около 2.5 миллиона звёзд, объекты Мессье и многое другое.",
      "k11": "Конвертер: RA/Dec, часовой угол/Dec и азимут/высота — на текущий момент, там, где вы находитесь.",
      "k12": "Сатурн с кольцами и основными спутниками — таким, каким его покажет ваш телескоп.",
      "k13": "Нажмите на один из основных спутников Марса, Юпитера или Сатурна, чтобы увидеть сведения о нём, — здесь Титан, спутник Сатурна.",
      "k15": "Бесплатно или Pro?",
      "k16": "Оба приложения показывают небо таким, какое оно сейчас там, где вы находитесь. Pro добавляет инструменты и каталоги для серьёзных наблюдений.",
      "k17": "Бесплатно",
      "k18": "Звёзды",
      "k19": "Звёзды до звёздной величины 8",
      "k20": "Около 2.5 миллиона звёзд",
      "k21": "Солнце, Луна и планеты",
      "k22": "Вид в ваш собственный телескоп",
      "k23": "Нажмите на объект, чтобы увидеть сведения о нём",
      "k24": "Зелёный или красный экран",
      "k25": "Конвертер RA/Dec ↔ часовой угол ↔ азимут/высота",
      "k26": "110 объектов Мессье",
      "k27": "Основные спутники Марса, Юпитера и Сатурна",
      "k28": "Звёзды для выравнивания",
      "k29": "Поиск среди всех звёзд",
      "k31": "Небо прямо сейчас",
      "k32": "Virtual Telescope всегда показывает текущий момент: звёзды, Солнце, Луну и планеты такими, какие они сейчас там, где вы находитесь.",
      "k33": "Ваш телескоп",
      "k34": "Опишите свой телескоп и посмотрите, какую часть неба он покажет, чтобы знать, чего ожидать, прежде чем заглянуть в окуляр. Увеличьте планету или объект, затем коснитесь дважды, чтобы вернуться к истинному полю зрения, — объект снова окажется в центре.",
      "k35": "Создано для ночи",
      "k36": "Выберите зелёный или красный экран. Красный свет сохраняет темновую адаптацию глаз во время наблюдений. В красном режиме вне окуляра нет ничего белого, а вид в окуляре сохраняет свои цвета.",
      "k37": "Конвертер Pro",
      "k38": "Введите одну пару координат — RA/Dec, часовой угол/Dec или азимут/высота — и сразу получите две другие. Удобно для выравнивания и наведения телескопа. Нажмите на поле или используйте Tab либо клавиши со стрелками на клавиатуре, чтобы переходить от поля к полю.",
      "k39": "Об изображениях объектов Мессье",
      "k40": "Изображения объектов Мессье в Virtual Telescope Pro — это фотографии с длительной выдержкой: они ярче и детальнее, чем то, что глаз видит в окуляр. В телескоп большинство этих объектов выглядят гораздо слабее — галактика вроде M60 видна как мягкое слабое свечение. Звёзды в поле зрения телескопа взяты из каталогов, полных примерно до звёздной величины 11.5: в большой телескоп более слабые звёзды видны только на фотографиях объектов Мессье.",
      "k41": "← Назад к приложениям",
      "k42": "Монреаль | Хошимин",
      "k43": "Конфиденциальность: Virtual Telescope Lite и Virtual Telescope Pro не собирают, не хранят, не передают и не распространяют никакую личную информацию. Ваше местоположение остаётся на этом устройстве.",
      "k44": "Мой телескоп: введите телескоп и окуляр — и узнайте увеличение, истинное поле зрения и предел телескопа, то есть самые слабые звёзды, которые он может показать.",
      "k49": "Настройки: координаты J2000 или JNow, атмосферная рефракция, температура и зелёный или красный экран.",
      "k50": "Бесплатно и Pro",
      "k52": "Загрузите в App Store",
      "k53": "Объекты под горизонтом отмечены, с их высотой",
      "k54": "Атмосферная рефракция для звёзд, Солнца, Луны и планет",
      "k55": "Нажмите на объект Мессье, чтобы увидеть сведения о нём",
      "k56": "M42, туманность Ориона, с молодыми звёздами Трапеции в её центре; здесь в красном режиме: вне окуляра нет ничего белого.",
      "k57": "M31, галактика Андромеды, с двумя её спутниками M32 и M110.",
      "k58": "Звёзды в их настоящих цветах",
      "k59": "Для iPhone, iPhone Duo, iPad и Mac",
      "k60": "M45, Плеяды: молодые горячие звёзды в их настоящем голубом цвете.",
      "k61": "Луна с настоящей поверхностью и сегодняшней фазой, а также пепельный свет на её тёмной стороне.",
      "k62": "Юпитер с полосами и основными спутниками — таким, каким его покажет ваш телескоп.",
      "k14": "Луна, планеты и Солнце — чтобы рассмотреть их в ваш телескоп.",
      "k45": "Go To: Луна, планеты и Солнце, звёзды для выравнивания, все звёзды и объекты Мессье.",
      "k46": "110 объектов Мессье: туманности, звёздные скопления и галактики.",
      "k47": "Поиск среди примерно 2.5 миллиона звёзд по имени, обозначению Байера, номеру Gliese, HIP или Gaia DR3.",
      "k48": "Яркие звёзды для выравнивания вашего телескопа.",
      "k51": "Нажмите на звезду или планету, чтобы увидеть сведения о ней. Каталог бесплатного приложения — около 110,000 звёзд; в Pro — около 2.5 миллиона, а также основные спутники Марса, Юпитера и Сатурна."
    },
    "htmlLang": "ru-RU",
    "ogLocale": "ru_RU"
  },
  "ar": {
    "label": "العربية",
    "dir": "rtl",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "يعرض Virtual Telescope Lite (مجاني) السماء كما هي الآن من مكانك، والمنظر في تلسكوبك الخاص. ويضيف Virtual Telescope Pro محوّل إحداثيات، ونحو 2.5 مليون نجم، و110 أجرام من فهرس مسييه، والأقمار الرئيسية للمريخ والمشتري وزحل.",
    "mainNavigation": "التنقل الرئيسي",
    "languageSelector": "اختر اللغة",
    "strings": {
      "k01": "الرئيسية",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "حول",
      "k09": "اتصل بنا",
      "k10": "شاهد السماء كما هي الآن من مكانك، وما سيُريك إياه تلسكوبك الخاص. Virtual Telescope Lite مجاني. ويضيف Virtual Telescope Pro محوّل إحداثيات، ونحو 2.5 مليون نجم، وأجرام مسييه، والمزيد.",
      "k11": "المحوّل: RA/Dec والزاوية الساعية/Dec والسمت/الارتفاع، للحظة الحالية ومن مكانك.",
      "k12": "زحل بحلقاته وأقماره الرئيسية، كما سيُريك إياه تلسكوبك.",
      "k13": "المس أحد الأقمار الرئيسية للمريخ أو المشتري أو زحل لعرض معلوماته — وهنا تيتان، قمر زحل.",
      "k15": "مجاني أم Pro؟",
      "k16": "يعرض التطبيقان السماء كما هي الآن من مكانك. ويضيف Pro الأدوات والفهارس اللازمة للرصد الجاد.",
      "k17": "مجاني",
      "k18": "النجوم",
      "k19": "النجوم حتى القدر 8",
      "k20": "نحو 2.5 مليون نجم",
      "k21": "الشمس والقمر والكواكب",
      "k22": "المنظر في تلسكوبك الخاص",
      "k23": "المس جرمًا لعرض معلوماته",
      "k24": "عرض باللون الأخضر أو الأحمر",
      "k25": "محوّل RA/Dec ↔ الزاوية الساعية ↔ السمت/الارتفاع",
      "k26": "110 أجرام من فهرس مسييه",
      "k27": "الأقمار الرئيسية للمريخ والمشتري وزحل",
      "k28": "نجوم المحاذاة",
      "k29": "البحث بين جميع النجوم",
      "k31": "السماء الآن",
      "k32": "يعرض Virtual Telescope دائمًا اللحظة الحالية: النجوم والشمس والقمر والكواكب كما هي الآن، من مكانك.",
      "k33": "تلسكوبك",
      "k34": "صِف تلسكوبك وشاهد الجزء من السماء الذي سيُريك إياه، لتعرف ما تتوقعه قبل أن تنظر في العدسة العينية. كبّر على كوكب أو جرم، ثم انقر مرتين للعودة إلى مجال الرؤية الحقيقي، مع إعادة الجرم إلى المركز.",
      "k35": "مصمَّم لليل",
      "k36": "اختر عرضًا باللون الأخضر أو الأحمر. يحافظ الضوء الأحمر على تكيّف عينيك مع الظلام أثناء الرصد. وفي الوضع الأحمر لا يوجد أي لون أبيض خارج العدسة العينية، ويحتفظ المنظر داخلها بألوانه.",
      "k37": "محوّل Pro",
      "k38": "أدخل زوجًا واحدًا من الإحداثيات — RA/Dec أو الزاوية الساعية/Dec أو السمت/الارتفاع — واحصل فورًا على الزوجين الآخرين. مفيد لمحاذاة التلسكوب وتوجيهه. المس أي حقل، أو استخدم مفتاح Tab أو مفاتيح الأسهم في لوحة المفاتيح، للانتقال من حقل إلى آخر.",
      "k39": "عن صور أجرام مسييه",
      "k40": "صور أجرام مسييه في Virtual Telescope Pro صور فوتوغرافية بتعريض طويل: فهي أكثر سطوعًا وتفصيلًا مما تراه العين في العدسة العينية. أما في التلسكوب فتبدو معظم هذه الأجرام أخفت بكثير — فمجرة مثل M60 تبدو توهجًا خافتًا ناعمًا. تأتي النجوم في منظر التلسكوب من فهارس كاملة حتى القدر 11.5 تقريبًا: ففي التلسكوب الكبير لا تظهر النجوم الأخفت إلا داخل صور أجرام مسييه.",
      "k41": "← العودة إلى التطبيقات",
      "k42": "مونتريال | مدينة هو تشي منه",
      "k43": "الخصوصية: لا يجمع Virtual Telescope Lite ولا Virtual Telescope Pro أي معلومات شخصية ولا يخزنانها ولا ينقلانها ولا يشاركانها. يبقى موقعك على هذا الجهاز.",
      "k44": "تلسكوبي: أدخل بيانات تلسكوبك وعدستك العينية لتحصل على التكبير ومجال الرؤية الحقيقي وحدّ التلسكوب، أي أخفت النجوم التي يمكنه إظهارها.",
      "k49": "الإعدادات: إحداثيات J2000 أو JNow، والانكسار الجوي، ودرجة الحرارة، وعرض باللون الأخضر أو الأحمر.",
      "k50": "مجاني وPro",
      "k52": "تنزيل من App Store",
      "k53": "تمييز الأجرام تحت الأفق مع ارتفاعها",
      "k54": "الانكسار الجوي للنجوم والشمس والقمر والكواكب",
      "k55": "المس جرمًا من أجرام مسييه لعرض معلوماته",
      "k56": "M42، سديم الجبار، وفي قلبه نجوم شبه المنحرف الفتية — هنا في الوضع الأحمر: لا شيء أبيض خارج العدسة العينية.",
      "k57": "M31، مجرة المرأة المسلسلة، مع رفيقتيها M32 وM110.",
      "k58": "النجوم بألوانها الحقيقية",
      "k59": "لأجهزة iPhone وiPhone Duo وiPad وMac",
      "k60": "M45، الثريا: نجوم فتية حارّة بلونها الأزرق الحقيقي.",
      "k61": "القمر بسطحه الحقيقي وطوره اليوم، مع ضوء الأرض على جانبه المظلم.",
      "k62": "المشتري بأحزمته وأقماره الرئيسية، كما سيُريك إياه تلسكوبك.",
      "k14": "القمر والكواكب والشمس، لتشاهدها في تلسكوبك.",
      "k45": "Go To: القمر والكواكب والشمس، ونجوم المحاذاة، وجميع النجوم، وأجرام مسييه.",
      "k46": "أجرام مسييه الـ110: سُدُم وعناقيد نجمية ومجرات.",
      "k47": "ابحث بين نحو 2.5 مليون نجم بالاسم أو حرف باير أو رقم Gliese أو HIP أو Gaia DR3.",
      "k48": "نجوم المحاذاة الساطعة، لمحاذاة تلسكوبك.",
      "k51": "المس نجمًا أو كوكبًا لعرض معلوماته. يضم فهرس التطبيق المجاني نحو 110,000 نجم؛ ويضم Pro نحو 2.5 مليون نجم ويضيف الأقمار الرئيسية للمريخ والمشتري وزحل."
    },
    "htmlLang": "ar",
    "ogLocale": "ar_AR"
  },
  "zh-Hans": {
    "label": "简体中文",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite（免费）显示您所在位置此刻的真实天空，以及您自己的望远镜中的视野。Virtual Telescope Pro 增加坐标转换器、约 250 万颗恒星、110 个梅西耶天体，以及火星、木星和土星的主要卫星。",
    "mainNavigation": "主导航",
    "languageSelector": "选择语言",
    "strings": {
      "k01": "首页",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "关于",
      "k09": "联系",
      "k10": "查看您所在位置此刻的天空，以及您自己的望远镜将呈现的景象。Virtual Telescope Lite 免费。Virtual Telescope Pro 增加坐标转换器、约 250 万颗恒星、梅西耶天体等更多内容。",
      "k11": "转换器：RA/Dec、时角/Dec 和方位角/高度角，对应此刻您所在的位置。",
      "k12": "土星及其光环和主要卫星，与您的望远镜中所见一致。",
      "k13": "轻点火星、木星或土星的主要卫星之一查看其信息——这里是土星的卫星土卫六（泰坦）。",
      "k15": "免费版还是 Pro？",
      "k16": "两款应用都显示您所在位置此刻的天空。Pro 增加了认真观测所需的工具和星表。",
      "k17": "免费",
      "k18": "恒星",
      "k19": "至 8 星等的恒星",
      "k20": "约 250 万颗恒星",
      "k21": "太阳、月亮和行星",
      "k22": "您自己的望远镜中的视野",
      "k23": "轻点天体查看其信息",
      "k24": "绿色或红色显示",
      "k25": "RA/Dec ↔ 时角 ↔ 方位角/高度角 转换器",
      "k26": "110 个梅西耶天体",
      "k27": "火星、木星和土星的主要卫星",
      "k28": "校准星",
      "k29": "在所有恒星中搜索",
      "k31": "此刻的天空",
      "k32": "Virtual Telescope 始终显示当前时刻：恒星、太阳、月亮和行星都与您所在位置此刻的样子一致。",
      "k33": "您的望远镜",
      "k34": "描述您的望远镜，查看它将呈现的那部分天空，让您在通过目镜观看之前就知道会看到什么。放大某颗行星或天体后，双击即可回到真实视场，并让该天体重新居中。",
      "k35": "为夜间而设计",
      "k36": "选择绿色或红色显示。红光能让您的眼睛在观测时保持暗适应。红色模式下目镜之外没有任何白色，目镜内的视野保持原有颜色。",
      "k37": "Pro 转换器",
      "k38": "输入一组坐标——RA/Dec、时角/Dec 或方位角/高度角——即可立即得到另外两组。便于校准和指向望远镜。轻点任一字段，或使用键盘上的 Tab 键或方向键，即可在字段之间切换。",
      "k39": "关于梅西耶图片",
      "k40": "Virtual Telescope Pro 中的梅西耶图片是长曝光照片：它们比您在目镜中用肉眼看到的更亮、细节更多。通过望远镜观看时，这些天体大多暗得多——像 M60 这样的星系看起来只是一团柔和而暗淡的光晕。望远镜视野中的恒星来自完整至约 11.5 星等的星表：使用大口径望远镜时，更暗的恒星只会出现在梅西耶照片中。",
      "k41": "← 返回应用",
      "k42": "蒙特利尔 | 胡志明市",
      "k43": "隐私：Virtual Telescope Lite 和 Virtual Telescope Pro 不会收集、存储、传输或分享任何个人信息。您的位置仅保留在本设备上。",
      "k44": "我的望远镜：输入您的望远镜和目镜，即可得到放大倍率、真实视场和望远镜极限，即它能显示的最暗恒星。",
      "k49": "设置：J2000 或 JNow 坐标、大气折射、温度，以及绿色或红色显示。",
      "k50": "免费版和 Pro",
      "k52": "在 App Store 下载",
      "k53": "标出地平线以下的天体及其高度",
      "k54": "对恒星、太阳、月亮和行星计算大气折射",
      "k55": "轻点梅西耶天体查看其信息",
      "k56": "M42 猎户座大星云，中心是年轻的四边形星团——此处为红色模式：目镜之外没有任何白色。",
      "k57": "M31 仙女座星系，以及它的两个伴星系 M32 和 M110。",
      "k58": "恒星以真实颜色显示",
      "k59": "适用于 iPhone、iPhone Duo、iPad 和 Mac",
      "k60": "M45 昴星团：年轻炽热的恒星，呈现真实的蓝色。",
      "k61": "呈现真实表面和今日月相的月球，以及暗面的地照。",
      "k62": "木星及其条纹和主要卫星，与您的望远镜中所见一致。",
      "k14": "月亮、行星和太阳，可在您的望远镜中观看。",
      "k45": "Go To：月亮、行星和太阳、校准星、所有恒星以及梅西耶天体。",
      "k46": "110 个梅西耶天体：星云、星团和星系。",
      "k47": "按名称、拜耳字母、Gliese、HIP 或 Gaia DR3 编号，在约 250 万颗恒星中搜索。",
      "k48": "明亮的校准星，用于校准您的望远镜。",
      "k51": "轻点恒星或行星查看其信息。免费版的星表约有 11 万颗恒星；Pro 约有 250 万颗，并增加火星、木星和土星的主要卫星。"
    },
    "htmlLang": "zh-CN",
    "ogLocale": "zh_CN"
  },
  "zh-Hant": {
    "label": "繁體中文",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite（免費）顯示您所在位置此刻的真實天空，以及您自己的望遠鏡中的視野。Virtual Telescope Pro 增加座標轉換器、約 250 萬顆恆星、110 個梅西耶天體，以及火星、木星和土星的主要衛星。",
    "mainNavigation": "主導覽",
    "languageSelector": "選擇語言",
    "strings": {
      "k01": "首頁",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "關於",
      "k09": "聯絡",
      "k10": "查看您所在位置此刻的天空，以及您自己的望遠鏡將呈現的景象。Virtual Telescope Lite 免費。Virtual Telescope Pro 增加座標轉換器、約 250 萬顆恆星、梅西耶天體等更多內容。",
      "k11": "轉換器：RA/Dec、時角/Dec 和方位角/高度角，對應此刻您所在的位置。",
      "k12": "土星及其光環和主要衛星，與您的望遠鏡中所見一致。",
      "k13": "輕點火星、木星或土星的主要衛星之一查看其資訊——這裡是土星的衛星土衛六（泰坦）。",
      "k15": "免費版還是 Pro？",
      "k16": "兩款應用程式都顯示您所在位置此刻的天空。Pro 增加了認真觀測所需的工具和星表。",
      "k17": "免費",
      "k18": "恆星",
      "k19": "至 8 星等的恆星",
      "k20": "約 250 萬顆恆星",
      "k21": "太陽、月亮和行星",
      "k22": "您自己的望遠鏡中的視野",
      "k23": "輕點天體查看其資訊",
      "k24": "綠色或紅色顯示",
      "k25": "RA/Dec ↔ 時角 ↔ 方位角/高度角 轉換器",
      "k26": "110 個梅西耶天體",
      "k27": "火星、木星和土星的主要衛星",
      "k28": "校準星",
      "k29": "在所有恆星中搜尋",
      "k31": "此刻的天空",
      "k32": "Virtual Telescope 始終顯示當前時刻：恆星、太陽、月亮和行星都與您所在位置此刻的樣子一致。",
      "k33": "您的望遠鏡",
      "k34": "描述您的望遠鏡，查看它將呈現的那部分天空，讓您在透過目鏡觀看之前就知道會看到什麼。放大某顆行星或天體後，點兩下即可回到真實視場，並讓該天體重新置中。",
      "k35": "為夜間而設計",
      "k36": "選擇綠色或紅色顯示。紅光能讓您的眼睛在觀測時保持暗適應。紅色模式下目鏡之外沒有任何白色，目鏡內的視野保持原有顏色。",
      "k37": "Pro 轉換器",
      "k38": "輸入一組座標——RA/Dec、時角/Dec 或方位角/高度角——即可立即得到另外兩組。便於校準和指向望遠鏡。輕點任一欄位，或使用鍵盤上的 Tab 鍵或方向鍵，即可在欄位之間切換。",
      "k39": "關於梅西耶圖片",
      "k40": "Virtual Telescope Pro 中的梅西耶圖片是長曝光照片：它們比您在目鏡中用肉眼看到的更亮、細節更多。透過望遠鏡觀看時，這些天體大多暗得多——像 M60 這樣的星系看起來只是一團柔和而暗淡的光暈。望遠鏡視野中的恆星來自完整至約 11.5 星等的星表：使用大口徑望遠鏡時，更暗的恆星只會出現在梅西耶照片中。",
      "k41": "← 返回應用程式",
      "k42": "蒙特婁 | 胡志明市",
      "k43": "隱私：Virtual Telescope Lite 和 Virtual Telescope Pro 不會收集、儲存、傳輸或分享任何個人資訊。您的位置僅保留在本裝置上。",
      "k44": "我的望遠鏡：輸入您的望遠鏡和目鏡，即可得到放大倍率、真實視場和望遠鏡極限，即它能顯示的最暗恆星。",
      "k49": "設定：J2000 或 JNow 座標、大氣折射、溫度，以及綠色或紅色顯示。",
      "k50": "免費版和 Pro",
      "k52": "在 App Store 下載",
      "k53": "標出地平線以下的天體及其高度",
      "k54": "對恆星、太陽、月亮和行星計算大氣折射",
      "k55": "輕點梅西耶天體查看其資訊",
      "k56": "M42 獵戶座大星雲，中心是年輕的四邊形星團——此處為紅色模式：目鏡之外沒有任何白色。",
      "k57": "M31 仙女座星系，以及它的兩個伴星系 M32 和 M110。",
      "k58": "恆星以真實顏色顯示",
      "k59": "適用於 iPhone、iPhone Duo、iPad 和 Mac",
      "k60": "M45 昴星團：年輕熾熱的恆星，呈現真實的藍色。",
      "k61": "呈現真實表面和今日月相的月球，以及暗面的地照。",
      "k62": "木星及其條紋和主要衛星，與您的望遠鏡中所見一致。",
      "k14": "月亮、行星和太陽，可在您的望遠鏡中觀看。",
      "k45": "Go To：月亮、行星和太陽、校準星、所有恆星以及梅西耶天體。",
      "k46": "110 個梅西耶天體：星雲、星團和星系。",
      "k47": "依名稱、拜耳字母、Gliese、HIP 或 Gaia DR3 編號，在約 250 萬顆恆星中搜尋。",
      "k48": "明亮的校準星，用於校準您的望遠鏡。",
      "k51": "輕點恆星或行星查看其資訊。免費版的星表約有 11 萬顆恆星；Pro 約有 250 萬顆，並增加火星、木星和土星的主要衛星。"
    },
    "htmlLang": "zh-TW",
    "ogLocale": "zh_TW"
  },
  "ja": {
    "label": "日本語",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite（無料）は、いまいる場所から見た現在の空と、あなた自身の望遠鏡での見え方を表示します。Virtual Telescope Pro は座標変換ツール、約250万個の恒星、110個のメシエ天体、火星・木星・土星の主な衛星を追加します。",
    "mainNavigation": "メインナビゲーション",
    "languageSelector": "言語を選択",
    "strings": {
      "k01": "ホーム",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "概要",
      "k09": "お問い合わせ",
      "k10": "いまいる場所から見た現在の空と、あなた自身の望遠鏡で見える景色を確かめましょう。Virtual Telescope Lite は無料です。Virtual Telescope Pro は座標変換ツール、約250万個の恒星、メシエ天体などを追加します。",
      "k11": "変換ツール：いまいる場所の現在の RA/Dec、時角/Dec、方位角/高度。",
      "k12": "環と主な衛星をもつ土星を、あなたの望遠鏡で見えるとおりに表示。",
      "k13": "火星・木星・土星の主な衛星をタップすると情報を表示。ここでは土星の衛星タイタン。",
      "k15": "無料版か Pro か？",
      "k16": "どちらのアプリも、いまいる場所から見た現在の空を表示します。Pro には本格的な観測のためのツールとカタログが加わります。",
      "k17": "無料",
      "k18": "恒星",
      "k19": "8等級までの恒星",
      "k20": "約250万個の恒星",
      "k21": "太陽、月、惑星",
      "k22": "あなた自身の望遠鏡での見え方",
      "k23": "天体をタップして情報を表示",
      "k24": "緑または赤の表示",
      "k25": "RA/Dec ↔ 時角 ↔ 方位角/高度 の変換ツール",
      "k26": "110個のメシエ天体",
      "k27": "火星・木星・土星の主な衛星",
      "k28": "アライメント用の星",
      "k29": "すべての恒星から検索",
      "k31": "いまの空",
      "k32": "Virtual Telescope は常に現在の瞬間を表示します。恒星、太陽、月、惑星を、いまいる場所から見た現在の姿で表示します。",
      "k33": "あなたの望遠鏡",
      "k34": "お使いの望遠鏡を入力すると、それで見える空の範囲が表示されるので、接眼レンズをのぞく前に何が見えるかがわかります。惑星や天体を拡大したあと、ダブルタップで実視野に戻り、その天体が再び中央に来ます。",
      "k35": "夜のための設計",
      "k36": "緑または赤の表示を選べます。赤い光なら、観測中も目が暗さに慣れた状態を保てます。赤表示では接眼レンズの外に白い部分はなく、接眼レンズ内の視野は本来の色のままです。",
      "k37": "Pro の変換ツール",
      "k38": "RA/Dec、時角/Dec、方位角/高度のいずれか1組を入力すると、残りの2組がすぐに求められます。望遠鏡のアライメントや導入に便利です。フィールドをタップするか、キーボードの Tab キーや矢印キーで、フィールド間を移動できます。",
      "k39": "メシエ天体の画像について",
      "k40": "Virtual Telescope Pro のメシエ天体の画像は長時間露光の写真で、接眼レンズで目に見えるものより明るく、細部まで写っています。望遠鏡で見ると、ほとんどの天体はずっと暗く見えます。たとえば M60 のような銀河は、ぼんやりとした淡い光に見えます。望遠鏡ビューの恒星は、約11.5等級まで網羅したカタログによるものです。大きな望遠鏡では、それより暗い星はメシエ天体の写真の中にしか表示されません。",
      "k41": "← アプリ一覧に戻る",
      "k42": "モントリオール | ホーチミン市",
      "k43": "プライバシー：Virtual Telescope Lite と Virtual Telescope Pro は、個人情報を収集、保存、送信、共有することはありません。位置情報はこのデバイスから外に出ません。",
      "k44": "マイ望遠鏡：望遠鏡と接眼レンズを入力すると、倍率、実視野、そして望遠鏡の限界（見える最も暗い星）がわかります。",
      "k49": "設定：J2000 または JNow の座標、大気差、気温、緑または赤の表示。",
      "k50": "無料版と Pro",
      "k52": "App Store からダウンロード",
      "k53": "地平線の下の天体を高度とともに表示",
      "k54": "恒星・太陽・月・惑星に大気差を反映",
      "k55": "メシエ天体をタップして情報を表示",
      "k56": "M42 オリオン大星雲。中心にはトラペジウムの若い星々。ここでは赤表示：接眼レンズの外に白い部分はありません。",
      "k57": "M31 アンドロメダ銀河と、2つの伴銀河 M32・M110。",
      "k58": "恒星を本来の色で表示",
      "k59": "iPhone、iPhone Duo、iPad、Mac に対応",
      "k60": "M45 プレアデス星団：本来の青い色に輝く、若く高温の星々。",
      "k61": "本物の表面と今日の月齢で描く月。暗い部分の地球照も再現。",
      "k62": "縞模様と主な衛星をもつ木星を、あなたの望遠鏡で見えるとおりに表示。",
      "k14": "月、惑星、太陽を、あなたの望遠鏡で見てみましょう。",
      "k45": "Go To：月・惑星・太陽、アライメント用の星、すべての恒星、メシエ天体。",
      "k46": "110個のメシエ天体：星雲、星団、銀河。",
      "k47": "約250万個の恒星を、名前、バイエル符号、Gliese・HIP・Gaia DR3 番号で検索。",
      "k48": "望遠鏡のアライメントに使う明るい星。",
      "k51": "恒星や惑星をタップすると情報を表示。無料版のカタログは約11万個の恒星、Pro は約250万個で、火星・木星・土星の主な衛星も加わります。"
    },
    "htmlLang": "ja-JP",
    "ogLocale": "ja_JP"
  },
  "ko": {
    "label": "한국어",
    "dir": "ltr",
    "pageTitle": "Virtual Telescope Lite & Virtual Telescope Pro – Micro Créatif",
    "pageDescription": "Virtual Telescope Lite(무료)는 지금 계신 곳에서 본 현재의 하늘과 내 망원경으로 보이는 모습을 보여 줍니다. Virtual Telescope Pro는 좌표 변환기, 약 250만 개의 별, 110개의 메시에 천체, 화성·목성·토성의 주요 위성을 더합니다.",
    "mainNavigation": "주요 탐색",
    "languageSelector": "언어 선택",
    "strings": {
      "k01": "홈",
      "k02": "Apps",
      "k04": "Virtual Telescope",
      "k06": "Alien Sky",
      "k07": "Time Travel Sky",
      "k05": "Write abc",
      "k08": "정보",
      "k09": "연락처",
      "k10": "지금 계신 곳에서 본 현재의 하늘과 내 망원경이 보여 줄 모습을 확인하세요. Virtual Telescope Lite는 무료입니다. Virtual Telescope Pro는 좌표 변환기, 약 250만 개의 별, 메시에 천체 등을 더합니다.",
      "k11": "변환기: 지금 계신 곳의 현재 RA/Dec, 시간각/Dec, 방위각/고도.",
      "k12": "고리와 주요 위성을 거느린 토성, 내 망원경으로 보이는 그대로.",
      "k13": "화성, 목성, 토성의 주요 위성을 탭하면 정보가 나타납니다. 여기서는 토성의 위성 타이탄.",
      "k15": "무료 또는 Pro?",
      "k16": "두 앱 모두 지금 계신 곳에서 본 현재의 하늘을 보여 줍니다. Pro는 본격적인 관측을 위한 도구와 카탈로그를 더합니다.",
      "k17": "무료",
      "k18": "별",
      "k19": "8등급까지의 별",
      "k20": "약 250만 개의 별",
      "k21": "태양, 달, 행성",
      "k22": "내 망원경으로 보이는 모습",
      "k23": "천체를 탭하여 정보 보기",
      "k24": "녹색 또는 빨간색 화면",
      "k25": "RA/Dec ↔ 시간각 ↔ 방위각/고도 변환기",
      "k26": "110개의 메시에 천체",
      "k27": "화성, 목성, 토성의 주요 위성",
      "k28": "정렬용 별",
      "k29": "모든 별에서 검색",
      "k31": "지금의 하늘",
      "k32": "Virtual Telescope는 항상 현재 순간을 보여 줍니다. 별, 태양, 달, 행성을 지금 계신 곳에서 본 지금 모습 그대로 보여 줍니다.",
      "k33": "내 망원경",
      "k34": "망원경 정보를 입력하면 그 망원경으로 보이는 하늘 영역을 보여 주므로, 접안렌즈를 들여다보기 전에 무엇을 보게 될지 알 수 있습니다. 행성이나 천체를 확대한 뒤 두 번 탭하면 실시야로 돌아가고, 그 천체가 다시 가운데로 옵니다.",
      "k35": "밤을 위해 설계",
      "k36": "녹색 또는 빨간색 화면을 선택하세요. 빨간 빛은 관측하는 동안 눈의 암순응을 유지해 줍니다. 빨간색 모드에서는 접안렌즈 밖에 흰색이 없고, 접안렌즈 안의 모습은 원래 색을 유지합니다.",
      "k37": "Pro 변환기",
      "k38": "RA/Dec, 시간각/Dec, 방위각/고도 중 한 쌍을 입력하면 나머지 두 쌍을 바로 얻을 수 있습니다. 망원경 정렬과 천체 찾기에 유용합니다. 필드를 탭하거나 키보드의 Tab 키 또는 화살표 키로 필드 사이를 이동할 수 있습니다.",
      "k39": "메시에 사진에 대하여",
      "k40": "Virtual Telescope Pro의 메시에 사진은 장시간 노출 사진이어서 접안렌즈로 눈에 보이는 것보다 더 밝고 자세합니다. 망원경으로 보면 대부분의 천체는 훨씬 희미하게 보입니다. M60 같은 은하는 부드럽고 희미한 빛 덩어리처럼 보입니다. 망원경 화면의 별은 약 11.5등급까지 수록된 카탈로그에서 가져온 것입니다. 큰 망원경에서는 그보다 어두운 별이 메시에 사진 안에서만 보입니다.",
      "k41": "← 앱으로 돌아가기",
      "k42": "몬트리올 | 호찌민시",
      "k43": "개인정보 보호: Virtual Telescope Lite와 Virtual Telescope Pro는 어떠한 개인정보도 수집, 저장, 전송 또는 공유하지 않습니다. 위치 정보는 이 기기에만 남아 있습니다.",
      "k44": "내 망원경: 망원경과 접안렌즈를 입력하면 배율, 실시야, 그리고 망원경 한계(보일 수 있는 가장 어두운 별)를 알 수 있습니다.",
      "k49": "설정: J2000 또는 JNow 좌표, 대기 굴절, 온도, 녹색 또는 빨간색 화면.",
      "k50": "무료 및 Pro",
      "k52": "App Store에서 다운로드",
      "k53": "지평선 아래 천체를 고도와 함께 표시",
      "k54": "별, 태양, 달, 행성에 대기 굴절 적용",
      "k55": "메시에 천체를 탭하여 정보 보기",
      "k56": "M42 오리온 대성운, 중심에 트라페지움의 젊은 별들. 여기서는 빨간색 모드: 접안렌즈 밖에 흰색이 없습니다.",
      "k57": "M31 안드로메다은하와 두 동반 은하 M32, M110.",
      "k58": "실제 색으로 표시되는 별",
      "k59": "iPhone, iPhone Duo, iPad, Mac 지원",
      "k60": "M45 플레이아데스성단: 실제 푸른색으로 빛나는 젊고 뜨거운 별들.",
      "k61": "실제 표면과 오늘의 위상으로 그린 달, 어두운 부분의 지구조까지.",
      "k62": "띠와 주요 위성을 거느린 목성, 내 망원경으로 보이는 그대로.",
      "k14": "달, 행성, 태양을 내 망원경으로 볼 수 있습니다.",
      "k45": "Go To: 달·행성·태양, 정렬용 별, 모든 별, 메시에 천체.",
      "k46": "110개의 메시에 천체: 성운, 성단, 은하.",
      "k47": "약 250만 개의 별을 이름, 바이어 기호, Gliese·HIP·Gaia DR3 번호로 검색.",
      "k48": "망원경 정렬에 쓰는 밝은 정렬용 별.",
      "k51": "별이나 행성을 탭하면 정보가 나타납니다. 무료 앱의 카탈로그는 약 11만 개의 별, Pro는 약 250만 개이며 화성·목성·토성의 주요 위성도 더합니다."
    },
    "htmlLang": "ko-KR",
    "ogLocale": "ko_KR"
  }
};

(function () {
  const SITE_STORAGE_KEY = "mc_site_language";
  const LEGACY_STORAGE_KEY = "mc_language";
  const FALLBACK_LANGUAGE = "en";

  function supportedLanguage(code) {
    return Object.prototype.hasOwnProperty.call(VIRTUAL_TELESCOPE_LANGUAGES, code);
  }

  function getInitialLanguage() {
    const saved = localStorage.getItem(SITE_STORAGE_KEY);
    if (saved && supportedLanguage(saved)) return saved;

    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy && supportedLanguage(legacy)) return legacy;

    const browser = (navigator.language || FALLBACK_LANGUAGE).toLowerCase();
    if (browser.startsWith("ko")) return "ko";
    if (browser.startsWith("ar")) return "ar";
    if (browser.startsWith("fr")) return "fr";
    if (browser.startsWith("vi")) return "vi";
    if (browser.startsWith("ja")) return "ja";
    if (browser.startsWith("zh-tw") || browser.startsWith("zh-hk") ||
        browser.startsWith("zh-mo") || browser.includes("hant")) return "zh-Hant";
    if (browser.startsWith("zh") || browser.includes("hans")) return "zh-Hans";
    if (browser.startsWith("es")) return "es";
    if (browser.startsWith("de")) return "de";
    if (browser.startsWith("it")) return "it";
    if (browser.startsWith("ru")) return "ru";
    return FALLBACK_LANGUAGE;
  }

  function buildLanguageMenu(currentLanguage) {
    const select = document.getElementById("languageSelect");
    if (!select) return;

    select.innerHTML = "";
    Object.entries(VIRTUAL_TELESCOPE_LANGUAGES).forEach(([code, language]) => {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = language.label;
      option.selected = code === currentLanguage;
      select.appendChild(option);
    });

    select.addEventListener("change", () => applyLanguage(select.value));
  }

  function applyLanguage(code) {
    if (!supportedLanguage(code)) code = FALLBACK_LANGUAGE;
    const t = VIRTUAL_TELESCOPE_LANGUAGES[code];

    document.documentElement.lang = t.htmlLang || code;
    document.documentElement.dir = t.dir || "ltr";

    localStorage.setItem(SITE_STORAGE_KEY, code);
    localStorage.setItem(
      LEGACY_STORAGE_KEY,
      (code === "en" || code === "fr") ? code : "en"
    );

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(t.strings, key)) {
        el.textContent = t.strings[key];
      }
    });

    const nav = document.querySelector("nav[data-i18n-aria]");
    if (nav) nav.setAttribute("aria-label", t.mainNavigation);

    const select = document.getElementById("languageSelect");
    if (select) {
      select.value = code;
      select.setAttribute("aria-label", t.languageSelector);
    }

    if (t.pageTitle) document.title = t.pageTitle;

    const description = document.querySelector('meta[name="description"]');
    if (description && t.pageDescription) {
      description.setAttribute("content", t.pageDescription);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && t.pageTitle) ogTitle.setAttribute("content", t.pageTitle);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription && t.pageDescription) {
      ogDescription.setAttribute("content", t.pageDescription);
    }

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale && t.ogLocale) ogLocale.setAttribute("content", t.ogLocale);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initialLanguage = getInitialLanguage();
    buildLanguageMenu(initialLanguage);
    applyLanguage(initialLanguage);
  });
})();
