/* Micro Créatif
   time-travel-tutorial.js
   Version 1.8 — 2026-12-11 12:40 (Vietnam time), by Claude AI: texts in the 10 other languages (fr, vi, ja, zh-Hans, zh-Hant, es, it, ru, ar, ko),
   with the app's English button names kept; now all 12 languages.
   Version 1.7 — 2026-12-11 12:20 (Vietnam time), by Claude AI: the subtitle code is removed; the page time-travel.html hides its own subtitle.
   Version 1.6 — 2026-12-11 12:15 (Vietnam time), by Claude AI: the subtitle over the video shows while the title card does (first 3 s)
   and fades out with it.
   Version 1.5 — 2026-12-11 11:00 (Vietnam time), by Claude AI: the caption box is as high as the longest caption of the language
   at the current width (measured again on language change, window resize and font load), so every caption fits
   on any screen and the box never jumps.
   Version 1.4 — 2026-12-11 10:55 (Vietnam time), by Claude AI: German texts (de) added.
   Version 1.3 — 2026-12-11 10:45 (Vietnam time), by Claude AI: the player for time-travel.html is added after the texts (narration of the page's
   language, English until that language's file exists; kept in step with the video; caption of the current part).
   Version 1.2 — 2026-12-11 10:25 (Vietnam time), by Claude AI: clip 2 now ends when the animation stops
   (the cursor leaving the window is cut), so the video is 342.93 s and the last part (the closing) starts 3.6 s earlier.
   Version 1.1 — 2026-12-11 09:40 (Vietnam time), by Claude AI: the title is 4 s (was 8) and fades into the eclipse,
   so the video is 346.55 s and every part is 5 s earlier; the first part starts 1.5 s after the eclipse appears (4.5 s).
   Version 1.0 — 2026-12-11 09:00 (Vietnam time), by Claude AI: narration of the tutorial video
   "Time Travel Sky — How to make a video of an event" (videos/TimeTravelSky-Tutorial.mp4, 351.55 s):
   16 parts, each with its start and end in the video (seconds), English only for now.
   make-tutorial-audio.py reads tutorialDuration, tutorialTimings and tutorialText from this file.
*/

const tutorialDuration = 342.93;

const tutorialTimings = [
  { start: 4.5, end: 17.0 },
  { start: 17.0, end: 39.0 },
  { start: 39.0, end: 64.5 },
  { start: 65.5, end: 82.0 },
  { start: 82.0, end: 121.0 },
  { start: 133.0, end: 173.0 },
  { start: 173.0, end: 189.0 },
  { start: 189.0, end: 208.0 },
  { start: 209.0, end: 217.0 },
  { start: 217.0, end: 230.2 },
  { start: 230.2, end: 237.2 },
  { start: 237.2, end: 258.2 },
  { start: 258.2, end: 277.2 },
  { start: 277.2, end: 289.5 },
  { start: 289.5, end: 329.2 },
  { start: 330.4, end: 342.4 }
];

const tutorialText = {
  "en": [
    "Imagine you want to see an eclipse for real, with your own eyes. Maybe you'll even buy a plane ticket for it. Let's say it's the total solar eclipse of August 2, 2027.",
    "First, you need to know the date and the time of the maximum. But the time of the maximum changes a little depending on where you are on Earth. So decide where you'll watch it from: your own backyard, or a place you'll have to fly to.",
    "Maybe you read in a magazine that this eclipse is special. Near Luxor, in Egypt, the Sun will be completely hidden for six minutes and twenty-three seconds. That's the longest total eclipse seen from land until the year 2114. And in August, the sky over Egypt is almost always clear. So you choose a spot near Luxor.",
    "Click the place name at the top left. If your place is in the list, just choose it. If not, choose \"Enter coordinates manually.\"",
    "Enter the latitude, 25 degrees 30 minutes 18 seconds North, and the longitude, 33 degrees 11 minutes 0 seconds East. With a keyboard, N, S, E and W set the direction. If a field is empty or a value is impossible, the app tells you in red, and Apply waits until everything is correct. Then click Apply.",
    "Now click the date and time box at the bottom. Enter the date: 2027, month 8, day 2, CE. Then the local time of the maximum, which the article or an eclipse website will give you: 13 hours, 6 minutes, 38 seconds.",
    "Check Fixed Sidereal Time: the stars, and the Sun with them, stay still, and only the Moon moves across the Sun. Also check Pause Clock, so the time stays exactly at the maximum. Click Apply.",
    "A yellow lock and a blue clock appear beside the date. Click them to see what they mean: with the lock, the stars stay in place; with the clock stopped, the time stays where you set it.",
    "Choose the Minute scale: press and hold Hour, or Command-click it.",
    "Now zoom in on the Sun. With a keyboard, press plus to zoom in, minus to zoom out, and the arrow keys to move. On an iPhone or iPad, pinch and drag.",
    "For a cleaner view, turn Star Names off. The Magnitude slider chooses how many stars are shown.",
    "Zoom until your objects stay in view for the whole video: for this eclipse, about 5 degrees at the bottom right. For a planet alignment, you would keep a much wider view. The magnitude rises as you zoom: the app shows fainter stars, as a telescope would.",
    "The white knob on the time bar sits in the middle: that's the maximum. Drag it toward Past to see the Moon before the eclipse, or toward Future to see it after. Here we start three hours before the maximum.",
    "To animate, double-click the time bar, or double-tap it on an iPhone or iPad. Choose a speed and a direction, and click Go. Here, 9: nine minutes per second.",
    "With a keyboard, the keys 1 to 9 choose the speed, and the space bar starts and stops. Choose a slower speed to watch the totality longer. To show it to your students, record it: on a Mac, press Command-Shift-5, choose Record Selected Portion around the sky, click Record, then start the animation. On an iPhone or iPad, use Screen Recording in Control Center; your video goes to Photos.",
    "Time Travel Sky is on the App Store for iPhone, iPad and Mac. To learn more, visit microcreatif.ca/time-travel.html."
  ],
  "fr": [
    "Imaginez que vous voulez voir une éclipse pour de vrai, de vos propres yeux. Vous allez peut-être même acheter un billet d’avion pour ça. Disons que c’est l’éclipse totale de Soleil du 2 août 2027.",
    "D’abord, il vous faut la date et l’heure du maximum. Mais l’heure du maximum change un peu selon l’endroit où vous êtes sur la Terre. Alors décidez d’où vous l’observerez : de votre propre cour, ou d’un endroit où vous devrez aller en avion.",
    "Vous avez peut-être lu dans un magazine que cette éclipse est spéciale. Près de Louxor, en Égypte, le Soleil sera complètement caché pendant six minutes et vingt-trois secondes. C’est la plus longue éclipse totale visible depuis la terre ferme jusqu’en 2114. Et en août, le ciel de l’Égypte est presque toujours dégagé. Vous choisissez donc un endroit près de Louxor.",
    "Cliquez sur le nom du lieu, en haut à gauche. Si votre lieu est dans la liste, choisissez-le. Sinon, choisissez « Enter coordinates manually ».",
    "Entrez la latitude, 25 degrés 30 minutes 18 secondes Nord, et la longitude, 33 degrés 11 minutes 0 seconde Est. Avec un clavier, N, S, E et W donnent la direction. Si un champ est vide ou une valeur impossible, l’app vous l’indique en rouge, et Apply attend que tout soit correct. Puis cliquez sur Apply.",
    "Cliquez maintenant sur la case de la date et de l’heure, en bas. Entrez la date : 2027, mois 8, jour 2, CE. Puis l’heure locale du maximum, que l’article ou un site sur les éclipses vous donnera : 13 heures, 6 minutes, 38 secondes.",
    "Cochez Fixed Sidereal Time : les étoiles, et le Soleil avec elles, restent immobiles, et seule la Lune passe devant le Soleil. Cochez aussi Pause Clock, pour que l’heure reste exactement au maximum. Cliquez sur Apply.",
    "Un cadenas jaune et une horloge bleue apparaissent à côté de la date. Cliquez dessus pour voir ce qu’ils veulent dire : avec le cadenas, les étoiles restent en place ; avec l’horloge arrêtée, l’heure reste là où vous l’avez mise.",
    "Choisissez l’échelle Minute : maintenez Hour enfoncé, ou cliquez dessus avec Commande.",
    "Zoomez maintenant sur le Soleil. Avec un clavier, plus pour zoomer, moins pour dézoomer, et les flèches pour vous déplacer. Sur iPhone ou iPad, pincez et faites glisser.",
    "Pour une vue plus nette, désactivez Star Names. Le curseur Magnitude choisit combien d’étoiles sont affichées.",
    "Zoomez jusqu’à ce que vos objets restent dans le champ pendant toute la vidéo : pour cette éclipse, environ 5 degrés, en bas à droite. Pour un alignement de planètes, vous garderiez un champ beaucoup plus large. La magnitude augmente quand vous zoomez : l’app montre des étoiles plus faibles, comme le ferait un télescope.",
    "Le bouton blanc de la barre du temps est au milieu : c’est le maximum. Glissez-le vers Past pour voir la Lune avant l’éclipse, ou vers Future pour la voir après. Ici, on commence trois heures avant le maximum.",
    "Pour animer, double-cliquez sur la barre du temps, ou touchez-la deux fois sur iPhone ou iPad. Choisissez une vitesse et une direction, puis cliquez sur Go. Ici, 9 : neuf minutes par seconde.",
    "Avec un clavier, les touches 1 à 9 choisissent la vitesse, et la barre d’espace démarre et arrête. Choisissez une vitesse plus lente pour voir la totalité plus longtemps. Pour la montrer à vos élèves, enregistrez-la : sur Mac, appuyez sur Commande-Majuscule-5, choisissez Record Selected Portion autour du ciel, cliquez sur Record, puis lancez l’animation. Sur iPhone ou iPad, utilisez l’Enregistrement de l’écran dans le Centre de contrôle ; la vidéo va dans Photos.",
    "Time Travel Sky est sur l’App Store pour iPhone, iPad et Mac. Pour en savoir plus, visitez microcreatif.ca/time-travel.html."
  ],
  "vi": [
    "Hãy tưởng tượng bạn muốn tận mắt xem một lần nhật thực thật sự. Có khi bạn còn mua cả vé máy bay để đi xem. Giả sử đó là nhật thực toàn phần ngày 2 tháng 8 năm 2027.",
    "Trước hết, bạn cần biết ngày và giờ của thời điểm cực đại. Nhưng giờ cực đại thay đổi một chút tùy theo nơi bạn đứng trên Trái Đất. Vậy hãy quyết định bạn sẽ xem ở đâu: ngay sân nhà mình, hay ở một nơi phải bay đến.",
    "Có thể bạn đã đọc trên một tạp chí rằng lần nhật thực này rất đặc biệt. Gần Luxor, ở Ai Cập, Mặt Trời sẽ bị che hoàn toàn trong sáu phút hai mươi ba giây. Đó là lần nhật thực toàn phần dài nhất nhìn thấy được trên đất liền cho đến năm 2114. Và vào tháng 8, bầu trời Ai Cập gần như lúc nào cũng quang đãng. Vì vậy bạn chọn một địa điểm gần Luxor.",
    "Bấm vào tên địa điểm ở góc trên bên trái. Nếu địa điểm của bạn có trong danh sách, chỉ cần chọn nó. Nếu không, hãy chọn “Enter coordinates manually”.",
    "Nhập vĩ độ, 25 độ 30 phút 18 giây Bắc, và kinh độ, 33 độ 11 phút 0 giây Đông. Với bàn phím, N, S, E và W chọn hướng. Nếu một ô còn trống hoặc giá trị không thể có, ứng dụng báo bằng chữ đỏ, và Apply chờ đến khi mọi thứ đều đúng. Rồi bấm Apply.",
    "Bây giờ bấm vào ô ngày giờ ở phía dưới. Nhập ngày: 2027, tháng 8, ngày 2, CE. Rồi nhập giờ địa phương của thời điểm cực đại, mà bài báo hoặc một trang web về nhật thực sẽ cho bạn biết: 13 giờ 6 phút 38 giây.",
    "Đánh dấu Fixed Sidereal Time: các ngôi sao, và Mặt Trời cùng với chúng, đứng yên, chỉ có Mặt Trăng đi ngang qua Mặt Trời. Đánh dấu cả Pause Clock, để thời gian dừng đúng ở thời điểm cực đại. Bấm Apply.",
    "Một ổ khóa màu vàng và một đồng hồ màu xanh hiện ra bên cạnh ngày. Bấm vào chúng để xem ý nghĩa: với ổ khóa, các ngôi sao giữ nguyên vị trí; với đồng hồ dừng, thời gian giữ nguyên như bạn đã đặt.",
    "Chọn thang Minute: nhấn giữ Hour, hoặc giữ phím Command và bấm vào nó.",
    "Bây giờ phóng to vào Mặt Trời. Với bàn phím, phím cộng để phóng to, phím trừ để thu nhỏ, và các phím mũi tên để di chuyển. Trên iPhone hoặc iPad, chụm hai ngón tay và kéo.",
    "Để nhìn rõ hơn, hãy tắt Star Names. Thanh trượt Magnitude chọn số ngôi sao được hiển thị.",
    "Phóng to cho đến khi các thiên thể nằm trong khung suốt cả video: với lần nhật thực này, khoảng 5 độ, hiện ở góc dưới bên phải. Với một lần các hành tinh thẳng hàng, bạn sẽ để khung rộng hơn nhiều. Khi phóng to, Magnitude tăng lên: ứng dụng hiện những ngôi sao mờ hơn, như một kính thiên văn.",
    "Nút tròn màu trắng trên thanh thời gian nằm ở giữa: đó là thời điểm cực đại. Kéo nó về phía Past để xem Mặt Trăng trước nhật thực, hoặc về phía Future để xem sau đó. Ở đây ta bắt đầu ba giờ trước thời điểm cực đại.",
    "Để tạo chuyển động, bấm đúp vào thanh thời gian, hoặc chạm hai lần trên iPhone hay iPad. Chọn tốc độ và hướng, rồi bấm Go. Ở đây là 9: chín phút mỗi giây.",
    "Với bàn phím, các phím 1 đến 9 chọn tốc độ, và phím cách để chạy hoặc dừng. Chọn tốc độ chậm hơn để xem pha toàn phần lâu hơn. Để cho học sinh của bạn xem, hãy quay lại: trên Mac, nhấn Command-Shift-5, chọn Record Selected Portion quanh bầu trời, bấm Record, rồi bắt đầu chuyển động. Trên iPhone hoặc iPad, dùng Ghi màn hình trong Trung tâm điều khiển; video sẽ nằm trong Ảnh.",
    "Time Travel Sky có trên App Store cho iPhone, iPad và Mac. Để biết thêm, hãy truy cập microcreatif.ca/time-travel.html."
  ],
  "ja": [
    "日食を本当に自分の目で見たいと想像してみてください。そのために飛行機のチケットを買うかもしれません。ここでは、2027年8月2日の皆既日食を例にします。",
    "まず、食の最大の日付と時刻が必要です。しかし最大の時刻は、地球上のどこにいるかによって少し変わります。そこで、どこから見るかを決めます。自宅の庭か、飛行機で行く場所かです。",
    "雑誌で、この日食は特別だと読んだかもしれません。エジプトのルクソール近くでは、太陽が6分23秒間、完全に隠れます。2114年までに陸上で見られる皆既日食の中で、最も長いものです。しかも8月のエジプトの空は、ほとんどいつも晴れています。そこで、ルクソール近くの場所を選びます。",
    "左上の場所の名前をクリックします。リストにあればそれを選び、なければ「Enter coordinates manually」を選びます。",
    "緯度、北緯25度30分18秒と、経度、東経33度11分0秒を入力します。キーボードでは、N、S、E、Wで方向を設定します。空欄やありえない値があると、アプリが赤で知らせ、すべて正しくなるまでApplyは待ちます。それからApplyをクリックします。",
    "次に、下の日付と時刻の欄をクリックします。日付を入力します。2027年、8月、2日、CE。続いて、記事や日食のウェブサイトに載っている最大の現地時刻、13時6分38秒を入力します。",
    "Fixed Sidereal Timeにチェックを入れます。星々と、それとともに太陽も止まったままで、月だけが太陽の前を動きます。Pause Clockにもチェックを入れ、時刻を最大の瞬間に止めます。Applyをクリックします。",
    "日付の横に、黄色い錠と青い時計が表示されます。クリックすると意味がわかります。錠があると星々はその場所にとどまり、時計が止まっていると時刻は設定したままになります。",
    "Minuteスケールを選びます。Hourを長押しするか、Commandを押しながらクリックします。",
    "では、太陽を拡大します。キーボードでは、プラスで拡大、マイナスで縮小、矢印キーで移動します。iPhoneやiPadでは、ピンチとドラッグです。",
    "見やすくするため、Star Namesをオフにします。Magnitudeスライダーで表示する星の数を選べます。",
    "動画の間ずっと対象が画面に収まるまで拡大します。この日食では、右下に表示される視野がおよそ5度です。惑星の並びなら、ずっと広い視野にします。拡大すると等級が上がり、望遠鏡のように暗い星まで表示されます。",
    "時間バーの白いつまみは真ん中にあり、そこが最大の瞬間です。日食の前の月を見るにはPastの方へ、後を見るにはFutureの方へドラッグします。ここでは最大の3時間前から始めます。",
    "アニメーションにするには、時間バーをダブルクリックします。iPhoneやiPadではダブルタップです。速度と方向を選び、Goをクリックします。ここでは9、1秒あたり9分です。",
    "キーボードでは、1から9のキーで速度を選び、スペースバーで開始と停止をします。皆既の時間を長く見るには、遅い速度を選びます。生徒に見せるには録画しましょう。Macでは、Command-Shift-5を押し、空の周りでRecord Selected Portionを選び、Recordをクリックしてから、アニメーションを始めます。iPhoneやiPadでは、コントロールセンターの画面収録を使います。動画は写真に保存されます。",
    "Time Travel Skyは、iPhone、iPad、Mac向けにApp Storeで配信中です。詳しくは、microcreatif.ca/time-travel.htmlをご覧ください。"
  ],
  "zh-Hans": [
    "想象一下，你想亲眼看一次真正的日食。也许你还会为此买一张机票。假设是2027年8月2日的日全食。",
    "首先，你需要知道食甚的日期和时间。但食甚的时间会因你在地球上的位置而略有不同。所以先决定在哪里观看：在自家后院，还是在需要坐飞机才能到的地方。",
    "也许你在杂志上读到，这次日食很特别。在埃及卢克索附近，太阳将被完全遮住六分二十三秒。这是到2114年为止，在陆地上能看到的最长的日全食。而且八月的埃及几乎总是晴空万里。于是你选择卢克索附近的一个地点。",
    "点击左上角的地点名称。如果你的地点在列表中，直接选择它。如果没有，就选择“Enter coordinates manually”。",
    "输入纬度，北纬25度30分18秒，以及经度，东经33度11分0秒。用键盘时，N、S、E和W设定方向。如果某个栏位为空或数值不可能，应用会用红字提示，Apply会等到一切正确为止。然后点击Apply。",
    "现在点击下方的日期和时间框。输入日期：2027年，8月，2日，CE。然后输入食甚的当地时间，文章或日食网站会告诉你：13时6分38秒。",
    "勾选Fixed Sidereal Time：星星，连同太阳，都保持不动，只有月亮从太阳前面经过。再勾选Pause Clock，让时间正好停在食甚。点击Apply。",
    "日期旁边会出现一把黄色的锁和一个蓝色的时钟。点击它们看看含义：有锁时，星星保持在原位；时钟停止时，时间就停在你设定的地方。",
    "选择Minute刻度：按住Hour，或按住Command点击它。",
    "现在放大太阳。用键盘时，加号放大，减号缩小，方向键移动。在iPhone或iPad上，用双指缩放并拖动。",
    "为了画面更清爽，关闭Star Names。Magnitude滑块决定显示多少颗星。",
    "放大到你的天体在整段视频中都留在画面里：这次日食大约5度，显示在右下角。如果是行星连珠，你会保留宽得多的视野。放大时星等会提高：应用会显示更暗的星，就像望远镜一样。",
    "时间条上的白色旋钮位于中间：那就是食甚。把它拖向Past，可以看到日食前的月亮；拖向Future，可以看到日食后的情形。这里我们从食甚前三小时开始。",
    "要播放动画，双击时间条，在iPhone或iPad上则轻点两下。选择速度和方向，然后点击Go。这里选9：每秒九分钟。",
    "用键盘时，数字键1到9选择速度，空格键开始和停止。选择较慢的速度，可以更久地观看全食阶段。要给学生看，就把它录下来：在Mac上，按Command-Shift-5，围绕天空选择Record Selected Portion，点击Record，然后开始动画。在iPhone或iPad上，使用控制中心里的屏幕录制；视频会保存到照片。",
    "Time Travel Sky已在App Store上架，支持iPhone、iPad和Mac。了解更多，请访问microcreatif.ca/time-travel.html。"
  ],
  "zh-Hant": [
    "想像一下，你想親眼看一次真正的日食。也許你還會為此買一張機票。假設是2027年8月2日的日全食。",
    "首先，你需要知道食甚的日期和時間。但食甚的時間會因你在地球上的位置而略有不同。所以先決定在哪裡觀看：在自家後院，還是在需要搭飛機才能到的地方。",
    "也許你在雜誌上讀到，這次日食很特別。在埃及路克索附近，太陽將被完全遮住六分二十三秒。這是到2114年為止，在陸地上能看到的最長的日全食。而且八月的埃及幾乎總是晴空萬里。於是你選擇路克索附近的一個地點。",
    "點擊左上角的地點名稱。如果你的地點在列表中，直接選擇它。如果沒有，就選擇「Enter coordinates manually」。",
    "輸入緯度，北緯25度30分18秒，以及經度，東經33度11分0秒。用鍵盤時，N、S、E和W設定方向。如果某個欄位是空的或數值不可能，App會用紅字提示，Apply會等到一切正確為止。然後點擊Apply。",
    "現在點擊下方的日期和時間框。輸入日期：2027年，8月，2日，CE。然後輸入食甚的當地時間，文章或日食網站會告訴你：13時6分38秒。",
    "勾選Fixed Sidereal Time：星星，連同太陽，都保持不動，只有月亮從太陽前面經過。再勾選Pause Clock，讓時間正好停在食甚。點擊Apply。",
    "日期旁邊會出現一把黃色的鎖和一個藍色的時鐘。點擊它們看看意思：有鎖時，星星保持在原位；時鐘停止時，時間就停在你設定的地方。",
    "選擇Minute刻度：按住Hour，或按住Command點擊它。",
    "現在放大太陽。用鍵盤時，加號放大，減號縮小，方向鍵移動。在iPhone或iPad上，用雙指縮放並拖移。",
    "為了畫面更清爽，關閉Star Names。Magnitude滑桿決定顯示多少顆星。",
    "放大到你的天體在整段影片中都留在畫面裡：這次日食大約5度，顯示在右下角。如果是行星連珠，你會保留寬得多的視野。放大時星等會提高：App會顯示更暗的星，就像望遠鏡一樣。",
    "時間條上的白色旋鈕位於中間：那就是食甚。把它拖向Past，可以看到日食前的月亮；拖向Future，可以看到日食後的情形。這裡我們從食甚前三小時開始。",
    "要播放動畫，按兩下時間條，在iPhone或iPad上則點兩下。選擇速度和方向，然後點擊Go。這裡選9：每秒九分鐘。",
    "用鍵盤時，數字鍵1到9選擇速度，空白鍵開始和停止。選擇較慢的速度，可以更久地觀看全食階段。要給學生看，就把它錄下來：在Mac上，按Command-Shift-5，圍繞天空選擇Record Selected Portion，點擊Record，然後開始動畫。在iPhone或iPad上，使用控制中心裡的螢幕錄影；影片會儲存到照片。",
    "Time Travel Sky已在App Store上架，支援iPhone、iPad和Mac。了解更多，請造訪microcreatif.ca/time-travel.html。"
  ],
  "es": [
    "Imagina que quieres ver un eclipse de verdad, con tus propios ojos. Quizá hasta compres un billete de avión para verlo. Digamos que es el eclipse total de Sol del 2 de agosto de 2027.",
    "Primero necesitas la fecha y la hora del máximo. Pero la hora del máximo cambia un poco según dónde estés en la Tierra. Así que decide desde dónde lo verás: desde tu propio patio o desde un lugar al que tendrás que volar.",
    "Quizá leíste en una revista que este eclipse es especial. Cerca de Luxor, en Egipto, el Sol quedará totalmente oculto durante seis minutos y veintitrés segundos. Es el eclipse total más largo visible desde tierra firme hasta el año 2114. Y en agosto, el cielo de Egipto casi siempre está despejado. Así que eliges un lugar cerca de Luxor.",
    "Haz clic en el nombre del lugar, arriba a la izquierda. Si tu lugar está en la lista, solo elígelo. Si no, elige «Enter coordinates manually».",
    "Escribe la latitud, 25 grados 30 minutos 18 segundos Norte, y la longitud, 33 grados 11 minutos 0 segundos Este. Con un teclado, N, S, E y W fijan la dirección. Si un campo está vacío o un valor es imposible, la app te lo indica en rojo, y Apply espera a que todo esté correcto. Luego haz clic en Apply.",
    "Ahora haz clic en el recuadro de fecha y hora, abajo. Escribe la fecha: 2027, mes 8, día 2, CE. Luego la hora local del máximo, que te dará el artículo o un sitio web de eclipses: 13 horas, 6 minutos, 38 segundos.",
    "Marca Fixed Sidereal Time: las estrellas, y el Sol con ellas, se quedan quietas, y solo la Luna se mueve delante del Sol. Marca también Pause Clock, para que la hora se quede justo en el máximo. Haz clic en Apply.",
    "Junto a la fecha aparecen un candado amarillo y un reloj azul. Haz clic en ellos para ver qué significan: con el candado, las estrellas se quedan en su sitio; con el reloj detenido, la hora se queda donde la pusiste.",
    "Elige la escala Minute: mantén pulsado Hour, o haz clic en él con Comando.",
    "Ahora acércate al Sol. Con un teclado, más para acercar, menos para alejar, y las flechas para moverte. En un iPhone o iPad, pellizca y arrastra.",
    "Para una vista más limpia, desactiva Star Names. El control Magnitude elige cuántas estrellas se muestran.",
    "Acércate hasta que tus objetos queden en pantalla durante todo el vídeo: para este eclipse, unos 5 grados, abajo a la derecha. Para una alineación de planetas, dejarías un campo mucho más amplio. La magnitud sube al acercarte: la app muestra estrellas más débiles, como lo haría un telescopio.",
    "El botón blanco de la barra de tiempo está en el centro: ese es el máximo. Arrástralo hacia Past para ver la Luna antes del eclipse, o hacia Future para verla después. Aquí empezamos tres horas antes del máximo.",
    "Para animar, haz doble clic en la barra de tiempo, o tócala dos veces en un iPhone o iPad. Elige una velocidad y una dirección, y haz clic en Go. Aquí, 9: nueve minutos por segundo.",
    "Con un teclado, las teclas 1 a 9 eligen la velocidad, y la barra espaciadora inicia y detiene. Elige una velocidad más lenta para ver la totalidad más tiempo. Para mostrársela a tus alumnos, grábala: en un Mac, pulsa Comando-Mayúsculas-5, elige Record Selected Portion alrededor del cielo, haz clic en Record y luego inicia la animación. En un iPhone o iPad, usa Grabación de pantalla en el Centro de control; tu vídeo va a Fotos.",
    "Time Travel Sky está en el App Store para iPhone, iPad y Mac. Para saber más, visita microcreatif.ca/time-travel.html."
  ],
  "de": [
    "Stellen Sie sich vor, Sie möchten eine Finsternis wirklich mit eigenen Augen sehen. Vielleicht kaufen Sie dafür sogar ein Flugticket. Nehmen wir die totale Sonnenfinsternis vom 2. August 2027.",
    "Zuerst brauchen Sie das Datum und die Uhrzeit des Maximums. Doch die Uhrzeit des Maximums hängt ein wenig davon ab, wo auf der Erde Sie sind. Entscheiden Sie also, von wo aus Sie zuschauen: im eigenen Garten oder an einem Ort, zu dem Sie fliegen müssen.",
    "Vielleicht haben Sie in einer Zeitschrift gelesen, dass diese Finsternis besonders ist. Bei Luxor in Ägypten wird die Sonne sechs Minuten und dreiundzwanzig Sekunden lang vollständig verdeckt. Das ist die längste totale Finsternis, die bis zum Jahr 2114 vom Land aus zu sehen ist. Und im August ist der Himmel über Ägypten fast immer klar. Also wählen Sie einen Ort bei Luxor.",
    "Klicken Sie oben links auf den Ortsnamen. Steht Ihr Ort in der Liste, wählen Sie ihn einfach aus. Wenn nicht, wählen Sie „Enter coordinates manually“.",
    "Geben Sie die Breite ein, 25 Grad 30 Minuten 18 Sekunden Nord, und die Länge, 33 Grad 11 Minuten 0 Sekunden Ost. Mit einer Tastatur legen N, S, E und W die Richtung fest. Ist ein Feld leer oder ein Wert unmöglich, zeigt die App das in Rot an, und Apply wartet, bis alles stimmt. Klicken Sie dann auf Apply.",
    "Klicken Sie jetzt unten auf das Feld mit Datum und Uhrzeit. Geben Sie das Datum ein: 2027, Monat 8, Tag 2, CE. Dann die Ortszeit des Maximums, die Sie im Artikel oder auf einer Finsternis-Website finden: 13 Stunden, 6 Minuten, 38 Sekunden.",
    "Aktivieren Sie Fixed Sidereal Time: Die Sterne, und mit ihnen die Sonne, bleiben stehen, und nur der Mond zieht über die Sonne. Aktivieren Sie auch Pause Clock, damit die Zeit genau beim Maximum bleibt. Klicken Sie auf Apply.",
    "Neben dem Datum erscheinen ein gelbes Schloss und eine blaue Uhr. Klicken Sie darauf, um zu sehen, was sie bedeuten: Mit dem Schloss bleiben die Sterne an ihrem Platz; mit der angehaltenen Uhr bleibt die Zeit dort, wo Sie sie eingestellt haben.",
    "Wählen Sie die Skala Minute: Hour gedrückt halten oder mit der Befehlstaste anklicken.",
    "Zoomen Sie jetzt auf die Sonne. Mit einer Tastatur vergrößert Plus, Minus verkleinert, und die Pfeiltasten verschieben das Bild. Auf iPhone oder iPad mit zwei Fingern zoomen und ziehen.",
    "Für ein klareres Bild schalten Sie Star Names aus. Der Regler Magnitude bestimmt, wie viele Sterne zu sehen sind.",
    "Zoomen Sie, bis Ihre Objekte das ganze Video über im Bild bleiben: bei dieser Finsternis etwa 5 Grad, unten rechts angezeigt. Für eine Planetenkonstellation würden Sie ein viel weiteres Bildfeld wählen. Beim Zoomen steigt die Magnitude: Die App zeigt schwächere Sterne, wie ein Teleskop.",
    "Der weiße Knopf auf der Zeitleiste steht in der Mitte: Das ist das Maximum. Ziehen Sie ihn Richtung Past, um den Mond vor der Finsternis zu sehen, oder Richtung Future für danach. Hier beginnen wir drei Stunden vor dem Maximum.",
    "Zum Animieren doppelklicken Sie auf die Zeitleiste, auf iPhone oder iPad doppeltippen. Wählen Sie Geschwindigkeit und Richtung und klicken Sie auf Go. Hier 9: neun Minuten pro Sekunde.",
    "Mit einer Tastatur wählen die Tasten 1 bis 9 die Geschwindigkeit, und die Leertaste startet und stoppt. Wählen Sie ein langsameres Tempo, um die Totalität länger zu sehen. Um sie Ihren Schülern zu zeigen, nehmen Sie sie auf: Drücken Sie am Mac Befehlstaste-Umschalttaste-5, wählen Sie Record Selected Portion um den Himmel, klicken Sie auf Record und starten Sie dann die Animation. Auf iPhone oder iPad nutzen Sie die Bildschirmaufnahme im Kontrollzentrum; das Video landet in Fotos.",
    "Time Travel Sky gibt es im App Store für iPhone, iPad und Mac. Mehr erfahren Sie auf microcreatif.ca/time-travel.html."
  ],
  "it": [
    "Immagina di voler vedere un’eclissi dal vivo, con i tuoi occhi. Magari comprerai perfino un biglietto aereo per vederla. Diciamo che è l’eclissi totale di Sole del 2 agosto 2027.",
    "Prima di tutto ti servono la data e l’ora del massimo. Ma l’ora del massimo cambia un po’ a seconda di dove ti trovi sulla Terra. Quindi decidi da dove la guarderai: dal tuo giardino o da un luogo dove dovrai andare in aereo.",
    "Forse hai letto in una rivista che questa eclissi è speciale. Vicino a Luxor, in Egitto, il Sole sarà completamente nascosto per sei minuti e ventitré secondi. È l’eclissi totale più lunga visibile dalla terraferma fino al 2114. E ad agosto il cielo dell’Egitto è quasi sempre sereno. Così scegli un posto vicino a Luxor.",
    "Fai clic sul nome del luogo, in alto a sinistra. Se il tuo luogo è nell’elenco, sceglilo. Altrimenti, scegli «Enter coordinates manually».",
    "Inserisci la latitudine, 25 gradi 30 minuti 18 secondi Nord, e la longitudine, 33 gradi 11 minuti 0 secondi Est. Con una tastiera, N, S, E e W impostano la direzione. Se un campo è vuoto o un valore è impossibile, l’app te lo segnala in rosso, e Apply aspetta che tutto sia corretto. Poi fai clic su Apply.",
    "Ora fai clic sul riquadro della data e dell’ora, in basso. Inserisci la data: 2027, mese 8, giorno 2, CE. Poi l’ora locale del massimo, che troverai nell’articolo o in un sito sulle eclissi: 13 ore, 6 minuti, 38 secondi.",
    "Spunta Fixed Sidereal Time: le stelle, e il Sole con loro, restano ferme, e solo la Luna passa davanti al Sole. Spunta anche Pause Clock, così l’ora resta esattamente al massimo. Fai clic su Apply.",
    "Accanto alla data compaiono un lucchetto giallo e un orologio blu. Fai clic su di essi per vedere cosa significano: con il lucchetto, le stelle restano al loro posto; con l’orologio fermo, l’ora resta dove l’hai impostata.",
    "Scegli la scala Minute: tieni premuto Hour, o fai clic con Comando.",
    "Ora ingrandisci sul Sole. Con una tastiera, più per ingrandire, meno per ridurre, e le frecce per spostarti. Su iPhone o iPad, avvicina le dita e trascina.",
    "Per una vista più pulita, disattiva Star Names. Il cursore Magnitude sceglie quante stelle mostrare.",
    "Ingrandisci finché i tuoi oggetti restano inquadrati per tutto il video: per questa eclissi, circa 5 gradi, in basso a destra. Per un allineamento di pianeti terresti un campo molto più ampio. La magnitudine sale mentre ingrandisci: l’app mostra stelle più deboli, come farebbe un telescopio.",
    "Il pomello bianco sulla barra del tempo sta al centro: è il massimo. Trascinalo verso Past per vedere la Luna prima dell’eclissi, o verso Future per vederla dopo. Qui partiamo tre ore prima del massimo.",
    "Per animare, fai doppio clic sulla barra del tempo, o toccala due volte su iPhone o iPad. Scegli una velocità e una direzione, e fai clic su Go. Qui, 9: nove minuti al secondo.",
    "Con una tastiera, i tasti da 1 a 9 scelgono la velocità, e la barra spaziatrice avvia e ferma. Scegli una velocità più bassa per guardare più a lungo la totalità. Per mostrarla ai tuoi studenti, registrala: su un Mac, premi Comando-Maiuscole-5, scegli Record Selected Portion attorno al cielo, fai clic su Record, poi avvia l’animazione. Su iPhone o iPad, usa Registrazione schermo in Centro di Controllo; il video va in Foto.",
    "Time Travel Sky è sull’App Store per iPhone, iPad e Mac. Per saperne di più, visita microcreatif.ca/time-travel.html."
  ],
  "ru": [
    "Представьте, что вы хотите увидеть затмение по-настоящему, своими глазами. Может быть, вы даже купите ради него билет на самолёт. Допустим, это полное солнечное затмение 2 августа 2027 года.",
    "Сначала нужно знать дату и время максимума. Но время максимума немного зависит от того, где на Земле вы находитесь. Поэтому решите, откуда будете смотреть: из своего двора или из места, куда придётся лететь.",
    "Возможно, вы прочитали в журнале, что это затмение особенное. Около Луксора, в Египте, Солнце будет полностью закрыто шесть минут двадцать три секунды. Это самое долгое полное затмение, видимое с суши, до 2114 года. А в августе небо над Египтом почти всегда ясное. Поэтому вы выбираете место около Луксора.",
    "Нажмите на название места вверху слева. Если ваше место есть в списке, просто выберите его. Если нет, выберите «Enter coordinates manually».",
    "Введите широту: 25 градусов 30 минут 18 секунд, север, и долготу: 33 градуса 11 минут 0 секунд, восток. С клавиатуры буквы N, S, E и W задают направление. Если поле пустое или значение невозможно, приложение сообщит об этом красным, и Apply будет ждать, пока всё не станет верным. Затем нажмите Apply.",
    "Теперь нажмите на поле даты и времени внизу. Введите дату: 2027, месяц 8, день 2, CE. Затем местное время максимума, которое вы найдёте в статье или на сайте о затмениях: 13 часов 6 минут 38 секунд.",
    "Отметьте Fixed Sidereal Time: звёзды, а вместе с ними и Солнце, стоят на месте, и только Луна проходит по Солнцу. Отметьте и Pause Clock, чтобы время осталось точно на максимуме. Нажмите Apply.",
    "Рядом с датой появляются жёлтый замок и синие часы. Нажмите на них, чтобы узнать, что они означают: с замком звёзды остаются на месте; с остановленными часами время остаётся там, где вы его поставили.",
    "Выберите шкалу Minute: нажмите и удерживайте Hour или нажмите на неё с Command.",
    "Теперь приблизьте Солнце. С клавиатуры плюс приближает, минус отдаляет, а стрелки сдвигают вид. На iPhone или iPad сводите пальцы и перетаскивайте.",
    "Для более чистого вида выключите Star Names. Ползунок Magnitude задаёт, сколько звёзд видно.",
    "Приближайте, пока ваши объекты не будут в кадре всё видео: для этого затмения около 5 градусов, внизу справа. Для парада планет вы оставили бы поле намного шире. При приближении звёздная величина растёт: приложение показывает более слабые звёзды, как телескоп.",
    "Белая ручка на шкале времени стоит посередине: это максимум. Потяните её к Past, чтобы увидеть Луну до затмения, или к Future, чтобы увидеть её после. Здесь мы начинаем за три часа до максимума.",
    "Чтобы запустить анимацию, дважды щёлкните по шкале времени или дважды коснитесь её на iPhone или iPad. Выберите скорость и направление и нажмите Go. Здесь 9: девять минут в секунду.",
    "С клавиатуры клавиши от 1 до 9 выбирают скорость, а пробел запускает и останавливает. Выберите скорость поменьше, чтобы дольше смотреть на полную фазу. Чтобы показать её ученикам, запишите её: на Mac нажмите Command-Shift-5, выберите Record Selected Portion вокруг неба, нажмите Record и запустите анимацию. На iPhone или iPad используйте Запись экрана в Пункте управления; видео попадёт в Фото.",
    "Time Travel Sky есть в App Store для iPhone, iPad и Mac. Подробнее — на microcreatif.ca/time-travel.html."
  ],
  "ar": [
    "تخيّل أنك تريد أن ترى كسوفًا حقيقيًا بعينيك. ربما ستشتري تذكرة طائرة من أجله. لنقل إنه الكسوف الكلي للشمس في 2 أغسطس 2027.",
    "أولًا، تحتاج إلى معرفة تاريخ ووقت ذروة الكسوف. لكن وقت الذروة يتغيّر قليلًا حسب مكانك على الأرض. لذلك قرّر من أين ستشاهده: من فناء بيتك، أو من مكان ستسافر إليه بالطائرة.",
    "ربما قرأت في مجلة أن هذا الكسوف مميز. قرب الأقصر في مصر، ستختفي الشمس تمامًا لمدة ست دقائق وثلاث وعشرين ثانية. إنه أطول كسوف كلي يُرى من اليابسة حتى عام 2114. وفي أغسطس تكون سماء مصر صافية دائمًا تقريبًا. لذلك تختار مكانًا قرب الأقصر.",
    "انقر على اسم المكان في أعلى اليسار. إذا كان مكانك في القائمة، فاختره ببساطة. وإلا فاختر «Enter coordinates manually».",
    "أدخل خط العرض، 25 درجة و30 دقيقة و18 ثانية شمالًا، وخط الطول، 33 درجة و11 دقيقة و0 ثانية شرقًا. باستخدام لوحة المفاتيح، تحدد الأحرف N وS وE وW الاتجاه. إذا كان حقل فارغًا أو كانت قيمة مستحيلة، يخبرك التطبيق باللون الأحمر، وينتظر Apply حتى يصبح كل شيء صحيحًا. ثم انقر على Apply.",
    "الآن انقر على خانة التاريخ والوقت في الأسفل. أدخل التاريخ: 2027، الشهر 8، اليوم 2، CE. ثم الوقت المحلي للذروة، الذي ستجده في المقال أو في موقع عن الكسوف: 13 ساعة و6 دقائق و38 ثانية.",
    "فعّل Fixed Sidereal Time: تبقى النجوم، ومعها الشمس، ثابتة، ويتحرك القمر وحده أمام الشمس. فعّل أيضًا Pause Clock، ليبقى الوقت عند الذروة تمامًا. انقر على Apply.",
    "يظهر بجانب التاريخ قفل أصفر وساعة زرقاء. انقر عليهما لترى معناهما: مع القفل تبقى النجوم في مكانها، ومع الساعة المتوقفة يبقى الوقت حيث ضبطته.",
    "اختر مقياس Minute: اضغط مطولًا على Hour، أو انقر عليه مع Command.",
    "الآن قرّب الصورة على الشمس. بلوحة المفاتيح، زر الزائد للتقريب، والناقص للتبعيد، والأسهم للتحريك. على iPhone أو iPad، استخدم إصبعين للتكبير والسحب.",
    "لعرض أوضح، أطفئ Star Names. ويحدد شريط Magnitude عدد النجوم المعروضة.",
    "قرّب حتى تبقى الأجرام في الإطار طوال الفيديو: لهذا الكسوف نحو 5 درجات، في أسفل اليمين. ولاصطفاف الكواكب تُبقي مجالًا أوسع بكثير. ويرتفع القدر عند التقريب: فيُظهر التطبيق نجومًا أخفت، كما يفعل التلسكوب.",
    "المقبض الأبيض على شريط الزمن في المنتصف: هذه هي الذروة. اسحبه نحو Past لترى القمر قبل الكسوف، أو نحو Future لتراه بعده. هنا نبدأ قبل الذروة بثلاث ساعات.",
    "للتحريك، انقر مرتين على شريط الزمن، أو المسه مرتين على iPhone أو iPad. اختر السرعة والاتجاه، ثم انقر على Go. هنا 9: تسع دقائق في الثانية.",
    "بلوحة المفاتيح، تختار المفاتيح من 1 إلى 9 السرعة، ويشغّل مفتاح المسافة الحركة ويوقفها. اختر سرعة أبطأ لتشاهد الكسوف الكلي مدة أطول. ولتعرضه على طلابك، سجّله: على Mac اضغط Command-Shift-5، واختر Record Selected Portion حول السماء، وانقر على Record، ثم شغّل الحركة. وعلى iPhone أو iPad استخدم تسجيل الشاشة في مركز التحكم؛ ويذهب الفيديو إلى الصور.",
    "Time Travel Sky متوفر في App Store لأجهزة iPhone وiPad وMac. لمعرفة المزيد، زر microcreatif.ca/time-travel.html."
  ],
  "ko": [
    "일식을 직접 자기 눈으로 보고 싶다고 상상해 보세요. 그걸 위해 비행기표를 살지도 모릅니다. 2027년 8월 2일 개기일식을 예로 들어 보겠습니다.",
    "먼저 최대식의 날짜와 시각을 알아야 합니다. 그런데 최대식 시각은 지구 어디에 있느냐에 따라 조금씩 달라집니다. 그러니 어디서 볼지 정하세요. 집 마당에서 볼지, 비행기를 타고 가야 하는 곳에서 볼지요.",
    "잡지에서 이번 일식이 특별하다는 기사를 읽었을지도 모릅니다. 이집트 룩소르 근처에서는 태양이 6분 23초 동안 완전히 가려집니다. 2114년까지 육지에서 볼 수 있는 가장 긴 개기일식입니다. 게다가 8월의 이집트 하늘은 거의 언제나 맑습니다. 그래서 룩소르 근처의 장소를 고릅니다.",
    "왼쪽 위의 장소 이름을 클릭하세요. 목록에 있으면 그냥 고르고, 없으면 'Enter coordinates manually'를 고르세요.",
    "위도 북위 25도 30분 18초와 경도 동경 33도 11분 0초를 입력하세요. 키보드에서는 N, S, E, W로 방향을 정합니다. 칸이 비어 있거나 불가능한 값이면 앱이 빨간색으로 알려 주고, 모두 맞을 때까지 Apply는 기다립니다. 그런 다음 Apply를 클릭하세요.",
    "이제 아래쪽의 날짜와 시각 칸을 클릭하세요. 날짜를 입력합니다. 2027년, 8월, 2일, CE. 그다음 기사나 일식 웹사이트에 나오는 최대식의 현지 시각, 13시 6분 38초를 입력합니다.",
    "Fixed Sidereal Time을 체크하세요. 별들과 함께 태양도 멈춰 있고, 달만 태양 앞을 지나갑니다. Pause Clock도 체크해서 시각이 정확히 최대식에 머물게 하세요. Apply를 클릭하세요.",
    "날짜 옆에 노란 자물쇠와 파란 시계가 나타납니다. 클릭해서 뜻을 확인하세요. 자물쇠가 있으면 별들이 제자리에 있고, 시계가 멈춰 있으면 시각이 설정한 그대로 유지됩니다.",
    "Minute 단위를 고르세요. Hour를 길게 누르거나 Command를 누른 채 클릭하세요.",
    "이제 태양을 확대하세요. 키보드에서는 플러스로 확대, 마이너스로 축소, 화살표 키로 이동합니다. iPhone이나 iPad에서는 핀치하고 드래그하세요.",
    "화면을 깔끔하게 하려면 Star Names를 끄세요. Magnitude 슬라이더로 보이는 별의 수를 정합니다.",
    "영상 내내 대상이 화면 안에 있도록 확대하세요. 이번 일식은 오른쪽 아래에 표시되는 시야가 약 5도입니다. 행성 정렬이라면 훨씬 넓은 시야를 유지합니다. 확대할수록 등급이 올라가서, 망원경처럼 더 어두운 별까지 보여 줍니다.",
    "시간 막대의 하얀 손잡이는 가운데에 있고, 그곳이 최대식입니다. 일식 전의 달을 보려면 Past 쪽으로, 일식 후를 보려면 Future 쪽으로 드래그하세요. 여기서는 최대식 3시간 전부터 시작합니다.",
    "애니메이션을 하려면 시간 막대를 더블클릭하세요. iPhone이나 iPad에서는 두 번 탭하세요. 속도와 방향을 고르고 Go를 클릭하세요. 여기서는 9, 초당 9분입니다.",
    "키보드에서는 숫자 키 1부터 9까지로 속도를 고르고, 스페이스 바로 시작하고 멈춥니다. 개기식을 더 오래 보려면 느린 속도를 고르세요. 학생들에게 보여 주려면 녹화하세요. Mac에서는 Command-Shift-5를 누르고, 하늘 주위로 Record Selected Portion을 고른 다음 Record를 클릭하고 애니메이션을 시작하세요. iPhone이나 iPad에서는 제어 센터의 화면 기록을 사용하세요. 영상은 사진에 저장됩니다.",
    "Time Travel Sky 앱은 iPhone, iPad, Mac용으로 App Store에 있습니다. 자세한 내용은 microcreatif.ca/time-travel.html에서 확인하세요."
  ]
};

/* Player for time-travel.html: the silent tutorial video plays with the narration of the page's
   language (English until that language's file exists), kept in step, and the caption of the
   current part shows under it. */
(function () {
  const video = document.getElementById("tutorialVideo");
  const narration = document.getElementById("tutorialNarration");
  const caption = document.getElementById("tutorialCaption");
  if (!video || !narration || !caption) return;

  let language = "en";

  function audioPath(code) {
    return "videos/audio/TimeTravelSky-Tutorial-" + code + ".m4a";
  }

  function sync(force) {
    if (!Number.isFinite(narration.duration)) return;
    if (force || Math.abs(narration.currentTime - video.currentTime) > 1) {
      narration.currentTime = Math.min(video.currentTime, narration.duration);
    }
  }

  function showCaption() {
    const texts = tutorialText[language] || tutorialText.en;
    const time = video.currentTime;
    const index = tutorialTimings.findIndex(function (part) { return time >= part.start && time < part.end; });
    caption.textContent = index >= 0 ? texts[index] : "";
  }

  function fitCaption() {
    const probe = caption.cloneNode(false);
    probe.removeAttribute("id");
    probe.removeAttribute("aria-live");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "position:absolute;visibility:hidden;height:auto;width:" + caption.offsetWidth + "px";
    caption.parentNode.appendChild(probe);
    let tallest = 0;
    (tutorialText[language] || tutorialText.en).forEach(function (text) {
      probe.textContent = text;
      tallest = Math.max(tallest, probe.offsetHeight);
    });
    probe.remove();
    caption.style.height = tallest + "px";
  }

  function setLanguage(code) {
    language = code;
    narration.onerror = code === "en" ? null : function () {
      narration.onerror = null;
      narration.src = audioPath("en");
    };
    narration.src = audioPath(code);
    narration.load();
    showCaption();
    fitCaption();
  }

  video.addEventListener("play", function () { sync(true); narration.play().catch(function () {}); });
  video.addEventListener("pause", function () { narration.pause(); });
  video.addEventListener("ended", function () { narration.pause(); });
  video.addEventListener("seeked", function () { sync(true); });
  video.addEventListener("timeupdate", function () {
    if (!video.paused && !video.seeking) sync(false);
    showCaption();
  });
  narration.addEventListener("loadedmetadata", function () {
    sync(true);
    if (!video.paused) narration.play().catch(function () {});
  });

  document.addEventListener("DOMContentLoaded", function () {
    const selector = document.getElementById("languageSelect");
    setLanguage(selector && selector.value ? selector.value : "en");
    if (selector) selector.addEventListener("change", function () { setLanguage(selector.value); });
    window.addEventListener("resize", fitCaption);
    if (document.fonts) document.fonts.ready.then(fitCaption);
  });
})();
