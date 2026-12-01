// Story chapters: one per spot, read in trip order. Opened from any "讀故事" link (#s-<id>).
(() => {
  const CH = [
    {
      id: "dotonbori", day: "12/29 晚上", title: "一個人挖的河", place: "道頓堀", jp: "道頓堀 · Dōtonbori",
      map: "道頓堀",
      story: [
        "1612 年，一個叫安井道頓的商人自掏腰包，在大阪南邊開挖一條運河。",
        "三年後，大坂夏之陣爆發。道頓站在豐臣家那一邊，戰死在大坂城下，沒能看到運河完工。他的堂弟接手挖完，大阪人就用他的名字叫這條河：道頓堀。",
        "四百年後，這條河兩岸成了大阪最吵、最亮、最好吃的地方。大阪人說「吃到破產（食い倒れ）」，說的就是這裡。",
      ],
      see: ["戎橋上的固力果跑跑人看板，從 1935 年掛到現在，換過好幾代", "會動的巨大螃蟹、章魚燒招牌", "沿著河邊的步道走一段，兩岸霓虹倒映在水上"],
      fact: "1985 年阪神虎奪冠，球迷把肯德基爺爺的人像丟進道頓堀。這尊爺爺在河底躺了 24 年，2009 年才被撈上來。",
      tip: "在戎橋上拍固力果最經典；晚上 7 點後燈最亮。",
      thread: "記住 1615 這一年。道頓死在大坂城下。元旦那天，我們會走到那座城前面。",
    },
    {
      id: "fushimi", day: "12/30 早上", title: "一萬座鳥居", place: "伏見稻荷大社", jp: "伏見稲荷大社 · Fushimi Inari",
      map: "伏見稲荷大社",
      story: [
        "稻荷神管的是五穀豐收、生意興隆。全日本有三萬多座稻荷神社，伏見稻荷是它們的總本宮，從 711 年起就在這座山上。",
        "山上的朱紅鳥居，每一座都是有人願望成真之後捐的。繞到柱子背面，可以看到捐獻的公司或個人名字，和捐獻的日期。一整座山大約有一萬座。",
        "清晨走進千本鳥居，光從鳥居縫隙一格一格地漏下來，像走進一條橘紅色的隧道。",
      ],
      see: ["千本鳥居：兩排並行、密密排列的鳥居隧道", "到處都是狐狸石像。狐狸是稻荷神的使者，嘴裡叼著稻穗、鑰匙或寶珠", "奧社的「おもかる石」：許願後舉起石頭，比想像中輕，願望就會成真"],
      fact: "稻荷山海拔 233 公尺，繞山一圈要 2 到 3 小時。新年參拜的人數常是關西第一。",
      tip: "8 點前到最好拍。走到半山腰的「四ツ辻」可以看到京都市景，來回大約 1 小時。",
      thread: "這是旅程的第一座鳥居。接下來幾天，你會一直穿過它們：八坂、住吉、天滿宮。",
    },
    {
      id: "kiyomizu", day: "12/30 中午", title: "從舞台跳下去", place: "清水寺", jp: "清水寺 · Kiyomizu-dera",
      map: "清水寺",
      story: [
        "清水寺建於 778 年，名字來自寺下那道從不乾涸的清泉。",
        "本堂前伸出山崖的木造舞台，離地大約 13 公尺。現在看到的是 1633 年重建的，整個架構沒有用一根釘子。",
        "日本人說「從清水的舞台跳下去」，意思是下定決心做一件大事。江戶時代真的有人跳，留下紀錄的就有兩百多次。",
      ],
      see: ["清水舞台：往下看是整片山谷，遠處是京都市區", "音羽之瀑：三道泉水分別代表學業、戀愛、長壽。只能選一道喝，貪心喝三道反而不靈", "朱紅色的三重塔"],
      fact: "1994 年，清水寺和京都其他 16 處寺社、城一起列入世界遺產「古都京都的文化財」。",
      tip: "往奧之院方向走一小段再回頭，可以拍到整座舞台的全景。",
      thread: "出了仁王門往下走，就是那條傳說會讓人跌倒的坡道。",
    },
    {
      id: "sannenzaka", day: "12/30 中午", title: "別在這裡跌倒", place: "二年坂・三年坂", jp: "産寧坂 · Sannenzaka",
      map: "産寧坂",
      story: [
        "三年坂的正式名字是「產寧坂」。這條石板坡道通往清水寺的子安塔，從前的人走這條路去祈求平安生產。",
        "後來出現一個傳說：在這條坡上跌倒，三年內就會死。往北接著的二年坂，傳說是兩年。",
        "所以坡下的老店賣葫蘆當護身符。六個葫蘆的日文「むびょう」，聽起來跟「無病」一樣。",
      ],
      see: ["石板坡道兩旁的木造町家", "二寧坂的星巴克，開在百年町家裡，二樓是榻榻米座位", "沿路的七味粉、京都漬物、抹茶甜點老店"],
      fact: "這一帶是京都市的「傳統的建造物群保存地區」，招牌、外牆顏色都有規定，連便利商店和星巴克都是低調的木造門面。",
      tip: "下坡時看腳下，石階很滑。早上人最少。",
      thread: "順著坡道往北走，石板路會一路把你帶到祇園。",
    },
    {
      id: "gion", day: "12/30 下午", title: "藝妓的街", place: "祇園・花見小路", jp: "祇園 · Gion",
      map: "花見小路",
      story: [
        "祇園原本是八坂神社門前的小鎮。江戶時代為了招待參拜客開了很多茶屋，慢慢成了京都最有名的花街。",
        "花見小路兩旁是一間間「お茶屋」，舞妓和藝妓晚上在裡面表演。傍晚有時能看到她們踩著木屐，快步走過石板路去赴宴。",
        "轉角那間紅牆的「一力亭」有個故事：忠臣藏裡的大石內藏助，就在這裡天天花天酒地，騙過仇家的眼線，暗中準備替主君報仇。",
      ],
      see: ["四條通轉角的一力亭，紅色的牆很好認", "花見小路南端的建仁寺，1202 年創建，是京都最古老的禪寺", "白川沿岸的柳樹和石橋"],
      fact: "祇園有些巷子是私人道路，現在有禁止進入的告示，違規可能被罰款。",
      tip: "不要追著舞妓拍照，也不要擋路。她們是在去工作的路上。",
      thread: "往西走過鴨川，就是京都人的廚房。",
    },
    {
      id: "nishiki", day: "12/30 傍晚", title: "京都的廚房", place: "錦市場", jp: "錦市場 · Nishiki Market",
      map: "錦市場",
      story: [
        "錦市場從江戶時代初期就是魚市，四百年來，京都人叫它「京の台所」：京都的廚房。",
        "一條不到 400 公尺的窄窄商店街，擠了一百多家店：漬物、豆腐、乾貨、魚、玉子燒。",
        "年底這幾天最擠。京都人在這裡買年菜「おせち」的材料：黑豆、鯡魚卵、昆布、年糕。整條街喊價聲此起彼落，很有過年的感覺。",
      ],
      see: ["五顏六色的京漬物，很多店可以試吃", "章魚頭裡塞鵪鶉蛋的「たこたまご」", "高湯玉子燒、豆乳甜甜圈"],
      fact: "市場東邊盡頭的錦天滿宮，祭的是菅原道真。他就是元旦那天，大阪天滿宮供奉的同一位神。",
      tip: "市場請大家不要邊走邊吃。在店門口吃完再走。很多店傍晚 5、6 點就收。",
      thread: "記住錦天滿宮。元旦那天，你會在大阪再遇到同一位神。",
    },
    {
      id: "yasaka", day: "12/31 深夜（跨年 B）", title: "把火帶回家", place: "八坂神社", jp: "八坂神社 · Yasaka Shrine",
      map: "八坂神社",
      story: [
        "八坂神社，京都人親切地叫它「祇園さん」。每年七月的祇園祭就是它的祭典，是日本三大祭之一。",
        "除夕晚上，這裡有一個上千年的習俗「をけら詣り」：神前點起加了をけら（蒼朮）草根的篝火，參拜的人用竹繩「吉兆繩」接火。",
        "從前的人一路轉著繩子，不讓火熄滅，把火帶回家點灶，煮元旦的第一碗雜煮，祈求這一年無病無災。",
      ],
      see: ["四條通盡頭的朱紅色西樓門", "舞殿上掛滿的燈籠，晚上全部點亮", "19:00 除夜祭之後，境內的をけら火"],
      fact: "現在帶著火不能搭電車和公車。拿到火的人，多半就在神社裡轉一轉、感受一下。",
      tip: "穿暖一點。跨年前後人非常多，進出動線會有管制。",
      thread: "舊的一年在火光裡結束。天亮後回到大阪，去做新年的第一次參拜。",
    },
    {
      id: "sumiyoshi", day: "1/1 上午", title: "新年第一座橋", place: "住吉大社", jp: "住吉大社 · Sumiyoshi Taisha",
      map: "住吉大社",
      story: [
        "住吉大社是全日本兩千多座住吉神社的總本社，相傳創建於 211 年，守護航海、和歌與平安。",
        "一進門就是朱紅色的「反橋」。橋拱得很高，走上去幾乎要手腳並用。大阪人相信，光是走過這座橋，就能洗去身上的罪穢。",
        "新年頭三天，來這裡初詣的人超過兩百萬，是大阪人數最多的新年參拜。",
      ],
      see: ["反橋：倒映在池裡，剛好是一個圓", "四座本殿都是國寶，是日本最古老的神社建築樣式「住吉造」", "五所御前：在石頭堆裡找寫著「五」「大」「力」的小石頭，收集三顆當護身符"],
      fact: "去住吉大社可以搭阪堺電車。它是大阪唯一還在跑的路面電車。",
      tip: "元旦人潮最多在中午前後。抽一張新年的籤吧。",
      thread: "或者往北，去另一位神那裡。你在京都錦市場已經見過祂。",
    },
    {
      id: "tenmangu", day: "1/1 上午（二選一）", title: "學問之神", place: "大阪天滿宮", jp: "大阪天満宮 · Osaka Tenmangu",
      map: "大阪天満宮",
      story: [
        "大阪天滿宮祭的是菅原道真。他是平安時代的大學者，後來被政敵陷害，流放到九州，死在異鄉。",
        "他死後京都接連出事，雷擊、瘟疫，人們相信是他的怨靈作祟，便把他奉為「天神」。949 年，這裡建起了天滿宮。",
        "一千年後，祂成了考試和學業之神。每到考季，這裡掛滿考生寫的繪馬。",
      ],
      see: ["表大門屋簷下的十二生肖方位盤，找找 2027 年的生肖：羊", "本殿前的「撫牛」：摸牛的頭據說會變聰明", "旁邊的天神橋筋商店街，大約 2.6 公里，是日本最長的商店街"],
      fact: "每年 7 月的天神祭也是日本三大祭之一，晚上有上百艘船在大川上遊行、放煙火。",
      tip: "參拜完直接逛天神橋筋商店街吃午餐。元旦很多店會開。",
      thread: "從天滿宮往東南走，就能看到那座城。道頓的故事在那裡結束。",
    },
    {
      id: "osakajo", day: "1/1 下午", title: "1615", place: "大阪城", jp: "大坂城 · Osaka Castle",
      map: "大阪城",
      story: [
        "1583 年，豐臣秀吉開始築大坂城，要它成為天下第一的城。",
        "秀吉死後，德川家康在 1614 年冬天、1615 年夏天兩度攻城。夏之陣，城陷落，豐臣家滅亡。第一章挖道頓堀的安井道頓，就死在這場攻城戰裡。",
        "德川後來重建了城，天守閣又幾次燒毀。現在看到的天守閣，是 1931 年大阪市民一起捐錢蓋起來的。",
      ],
      see: ["天守閣屋簷上的金色伏虎和鯱", "櫻門後的「蛸石」：城裡最大的石頭，超過 100 噸", "護城河和高聳的石垣"],
      fact: "天守閣往年 12/28 到 1/1 休館，元旦只能在外面看。",
      tip: "從西之丸庭園這一側看天守閣最漂亮。",
      thread: "歷史讀夠了。明天，去一個完全不一樣的世界。",
    },
    {
      id: "usj", day: "1/2 全天", title: "走進遊戲裡", place: "日本環球影城", jp: "ユニバーサル・スタジオ・ジャパン",
      map: "ユニバーサル・スタジオ・ジャパン",
      story: [
        "日本環球影城在 2001 年開幕，就蓋在大阪灣邊的舊工業區上。",
        "2021 年，世界第一座「超級任天堂世界」在這裡開園。2024 年底，又多了大金剛的區域。",
        "戴上能量手環，你可以在真實世界裡敲問號磚、收集金幣，跟同行的人比分數。旅程的最後一整天，就交給遊戲吧。",
      ],
      see: ["瑪利歐賽車：庫巴的挑戰書（戴 AR 眼鏡丟龜殼）", "大金剛的瘋狂礦車", "霍格華茲城堡和哈利波特禁忌之旅"],
      fact: "超級任天堂世界在人多的日子要有入場確約券，或用官方 App 拿整理券才進得去。",
      tip: "開園前就排隊。一進園先處理任天堂世界的入場。",
      thread: "尾聲：明天早上，從海上的神戶機場起飛，帶著 2027 回家。",
    },
  ];
  const CREDIT = {
    dotonbori: ["Kristoffer Trolle", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:D%C5%8Dtonbori_at_night,_Osaka_(19551420339).jpg"],
    fushimi: ["Hyppolyte de Saint-Rambert", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Fushimi_Inari_Taisha_tunnel_droit.jpg"],
    kiyomizu: ["Martin Falbisoner", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-02.jpg"],
    sannenzaka: ["Andrea Schaffer", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Sannenzaka_street,_Kyoto_(3811257874).jpg"],
    gion: ["dconvertini", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Gion,_Kyoto,_Japan22.jpg"],
    nishiki: ["collinox", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Tsukemono_shop_by_collinox_in_Nishiki_Ichiba,_Kyoto.jpg"],
    yasaka: ["Jakub Hałun", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Nishiromon_Gate,_Yasaka_Shrine,_Kyoto,_20240820_1720_5177.jpg"],
    sumiyoshi: ["chiron3636", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Sorihashi_Bridge,_Sumiyoshi-taisha_Shrine_-_Oct_15,_2015.jpg"],
    tenmangu: ["Sakai Yayoi", "CC0", "https://commons.wikimedia.org/wiki/File:Osaka_Tenmangu_Shrine_ao_03.jpg"],
    osakajo: ["Manish Prabhune", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Osaka_Castle_-_Japan.jpg"],
    usj: ["Leeyj0401", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Hogwarts_in_Universal_Studios_Japan.jpg"],
  };
  // Food near each chapter: name, what to order, why (with source), map query.
  const EAT = {
    dotonbori: [
      { n: "牛たん炭焼 YOSHIJI 心斎橋店", o: "炭烤牛舌（第一晚晚餐，先訂位 06-6121-6966）", w: "心齋橋站 6 號出口走路約 3 分鐘，平日 18:00 開到凌晨。沒位的話，備案是大阪站的利久。", s: "https://r.gnavi.co.jp/e5pp3e4k0000/", sn: "ぐるなび", q: "牛たん炭焼 YOSHIJI 心斎橋店" },
      { n: "たこ家道頓堀くくる 本店", o: "大顆章魚的「大たこ入りたこ焼き」", w: "1985 年在道頓堀起家，外皮鬆軟、裡面爛熟流心，週末會排隊。", s: "https://www.walkerplus.com/article/105925/", sn: "Walkerplus", q: "たこ家道頓堀くくる 本店" },
      { n: "たこ焼道楽 わなか 千日前本店", o: "原味章魚燒", w: "在難波 Grand 花月旁邊，很多搞笑藝人愛吃，被稱為平民章魚燒代表。", s: "https://www.walkerplus.com/article/105925/", sn: "Walkerplus", q: "たこ焼道楽 わなか 千日前本店" },
      { n: "551 蓬萊 本店", o: "豚まん（肉包）", w: "大阪人出差返鄉必買的肉包，本店就在難波，對面就是わなか。", s: "https://www.ekiten.jp/shop_6033775/review/", sn: "エキテン", q: "551蓬莱 本店" },
    ],
    fushimi: [
      { n: "祢ざめ家", o: "稻荷壽司（いなり寿司）、烤鵪鶉", w: "1540 年創業的老店，屋號據說是豐臣秀吉取的。稻荷壽司加了麻籽，是伏見稻荷的招牌名物。10 點開門，賣完就收。", s: "https://rurubu.jp/andmore/spot/80027321", sn: "るるぶ", q: "祢ざめ家 伏見稲荷" },
      { n: "伏見稻荷 OICY ビレッジ", o: "TORIKI BURGER", w: "參道旁 2026 年新開的美食村，早上就能吃。", s: "https://nippon-tabi.net/fushimi-inari-tabearuki/", sn: "nippon-tabi", q: "伏見稲荷 OICYビレッジ" },
    ],
    kiyomizu: [
      { n: "奥丹 清水店", o: "湯豆腐套餐", w: "約 375 年歷史的湯豆腐老店，就在二年坂和三年坂交界，可以邊吃邊看庭園。可預約，只收現金。", s: "https://retty.me/restaurant/100000028500/", sn: "Retty", q: "奥丹 清水" },
    ],
    sannenzaka: [
      { n: "奥丹 清水店", o: "湯豆腐套餐", w: "就在坂道上，清水寺逛完正好午餐。可預約，只收現金。", s: "https://retty.me/restaurant/100000028500/", sn: "Retty", q: "奥丹 清水" },
      { n: "鶴屋長生 產寧坂店", o: "粉紅雲朵甜點", w: "2023 年開的新店，SNS 上很紅，常排隊。", s: "https://baja-bluet.com/kyoto-kiyomizu-temple-eat-walking/", sn: "baja-bluet", q: "鶴屋長生 産寧坂店" },
    ],
    gion: [
      { n: "鍵善良房 四条本店", o: "葛切（くずきり），沾黑糖蜜", w: "江戶時代中期就在祇園做生意，葛切是招牌，以前還外送到祇園的茶屋和南座。", s: "https://tabelog.com/kyoto/A2601/A260301/26001887/", sn: "食べログ", q: "鍵善良房 四条本店" },
    ],
    nishiki: [
      { n: "三木鶏卵", o: "高湯玉子燒（だし巻）", w: "在你面前一卷一卷煎，鬆軟、高湯味很濃。年底年初營業要先確認。", s: "https://rurubu.jp/andmore/spot/80026484", sn: "るるぶ", q: "三木鶏卵 錦市場" },
      { n: "こんなもんじゃ", o: "豆乳甜甜圈", w: "京都豆腐店「藤野」的直營店，甜甜圈小小一顆、甜度低。", s: "https://rurubu.jp/andmore/article/18632", sn: "るるぶ", q: "こんなもんじゃ 錦市場" },
      { n: "本家第一旭 三條河原町店", o: "醬油拉麵（晚餐）", w: "京都車站前排隊名店 2026 年 2 月開的直營店。", s: "https://osumituki.com/", sn: "京都のお墨付き", q: "本家第一旭 三条河原町" },
    ],
    yasaka: [
      { n: "総本家にしんそば 松葉 本店", o: "鯡魚蕎麥麵（にしんそば）", w: "1861 年在南座旁開業，鯡魚蕎麥麵就是這家發明的。京都人除夕吃「年越蕎麥」，走路到八坂神社只要幾分鐘。", s: "https://serai.jp/gourmet/34671", sn: "サライ", q: "松葉 本店 にしんそば" },
      { n: "鍵善良房 四条本店", o: "葛切", w: "在八坂神社西樓門走路 3 分鐘。", s: "https://tabelog.com/kyoto/A2601/A260301/26001887/", sn: "食べログ", q: "鍵善良房 四条本店" },
    ],
    sumiyoshi: [
      { n: "住吉菓庵 喜久寿", o: "銅鑼燒", w: "1952 年創業，初詣期間一天可以賣到一萬個。", s: "https://www.walkerplus.com/article/172415/", sn: "Walkerplus", q: "住吉菓庵 喜久寿" },
      { n: "いづもや", o: "鰻魚飯", w: "就在住吉大社斜對面的鰻魚老店。", s: "https://www.walkerplus.com/article/172415/", sn: "Walkerplus", q: "いづもや 住吉" },
    ],
    tenmangu: [
      { n: "中村屋", o: "可樂餅（一個約 90 円）", w: "1955 年創業，天神橋筋商店街的排隊名店，回轉很快。", s: "https://www.mapple.net/article/5333/", sn: "まっぷる", q: "中村屋 天神橋 コロッケ" },
    ],
    osakajo: [
      { n: "JO-TERRACE OSAKA", o: "咖啡、輕食、各式餐廳", w: "JR 大阪城公園站直通的餐飲設施，逛完城最方便。", s: "", sn: "", q: "JO-TERRACE OSAKA" },
      { n: "ミライザ大阪城", o: "天守閣前的餐廳和伴手禮", w: "用舊陸軍廳舍改建，就在天守閣正前方。", s: "https://www.gltjp.com/ja/directory/item/13390/", sn: "GLTJP", q: "ミライザ大阪城" },
    ],
    usj: [
      { n: "キノピオ・カフェ", o: "庫巴漢堡排、耀西義大利麵", w: "超級任天堂世界裡的餐廳，菜色全是遊戲角色。", s: "https://happyell.co.jp/kinopiocafe", sn: "happyell", q: "キノピオ・カフェ USJ" },
      { n: "三本の箒", o: "炸魚薯條、奶油啤酒", w: "哈利波特區唯一的餐廳，英式料理，不能預約，中午入口會排人。", s: "https://happyell.co.jp/three-broomsticks", sn: "happyell", q: "三本の箒 USJ" },
    ],
  };
  // What to look for at each stop, with a photo so it is easy to spot on site: [name, note, image, author, licence, source page].
  const SEE = {
 "dotonbori": [
  [
   "固力果跑跑人看板",
   "戎橋旁大樓牆上，舉起雙手衝線的跑者。從 1935 年就在這裡，現在是 LED 版，晚上背景會變換。",
   "dotonbori-0.jpg",
   "Sakaori (talk)",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Neon_sign_of_Dotonbori_daytime.JPG"
  ],
  [
   "戎橋",
   "橫跨道頓堀的橋，拍固力果的最佳位置。大阪人暱稱它「ひっかけ橋」（搭訕橋）。",
   "dotonbori-1.jpg",
   "Martin Falbisoner",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Dotonbori,_Osaka,_at_night,_November_2016.jpg"
  ],
  [
   "かに道楽 巨大螃蟹",
   "螃蟹料理老店門口會動腳的巨大螃蟹招牌，道頓堀的地標之一。",
   "dotonbori-2.jpg",
   "Tokumeigakarinoaoshima",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Crab_sign_on_Kani_Doraku_Dotombori_honten_on_21st_October_2020.jpg"
  ],
  [
   "くいだおれ太郎",
   "戴眼鏡、敲鼓的小丑人偶，「吃到破產」的代言人，站在中座くいだおれ大樓門口。",
   "dotonbori-3.jpg",
   "そらみみ",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Kuidaore_Taro_in_Dotombori_at_night.jpg"
  ],
  [
   "法善寺 水掛不動",
   "從道頓堀轉進小巷就到。整尊不動明王長滿青苔，舀水潑在佛像上許願。",
   "dotonbori-4.jpg",
   "Kok Leng Yeo from Singapore, Singapore",
   "CC BY 2.0",
   "https://commons.wikimedia.org/wiki/File:Flickr_-_yeowatzup_-_Mizukake_Fudo,_Hozen_Temple,_Osaka,_Japan.jpg"
  ]
 ],
 "fushimi": [
  [
   "樓門",
   "參道盡頭的朱紅大門，1589 年豐臣秀吉為祈求母親病癒捐建。",
   "fushimi-0.jpg",
   "Jakub Hałun",
   "CC BY 4.0",
   "https://commons.wikimedia.org/wiki/File:Fushimi_Inari_Shrine_Tower_Gate,_Kyoto,_20240818_1339_4402.jpg"
  ],
  [
   "千本鳥居",
   "本殿後方兩排並行的鳥居隧道，伏見稻荷最經典的畫面。",
   "fushimi-1.jpg",
   "Luka Peternel",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Fushimi-Inari-Shrine-Senbon-Torii-2016-Luka-Peternel.jpg"
  ],
  [
   "狐狸石像",
   "境內到處都是，嘴裡叼著鑰匙、稻穗或寶珠。狐狸是稻荷神的使者。",
   "fushimi-2.jpg",
   "Jakub Hałun",
   "CC BY 4.0",
   "https://commons.wikimedia.org/wiki/File:Inari_fox_statue,_Fushimi_Inari,_Kyoto,_20240818_1452_4563.jpg"
  ],
  [
   "おもかる石",
   "奧社奉拜所旁。許願後抬起石燈籠頂端的圓石，比預期輕，願望就會實現。",
   "fushimi-3.jpg",
   "そらみみ",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:%E2%80%9COmokaruishi%E2%80%9D_(Heavy-Light_Stone)_at_Fushimi_Inari_Grand_Shrine.JPG"
  ],
  [
   "四ツ辻",
   "稻荷山半山腰的岔路口，往下可以眺望京都市區。",
   "fushimi-4.jpg",
   "myself",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:View_on_Fushimi_on_Fushimi_Inari-taisha2.jpg"
  ],
  [
   "狐狸臉繪馬",
   "狐狸臉形狀的繪馬，大家在上面畫表情、寫願望，可以買一個自己畫。",
   "fushimi-5.jpg",
   "Chi King",
   "CC BY 2.0",
   "https://commons.wikimedia.org/wiki/File:Fushimi_Inaritaisya_%E4%BC%8F%E8%A6%8B%E7%A8%BB%E8%8D%B7%E5%A4%A7%E7%A4%BE_(KYOTO-JAPAN)_(4950798573).jpg"
  ]
 ],
 "kiyomizu": [
  [
   "仁王門",
   "清水寺的正門，整座塗成朱紅色，京都人也叫它「赤門」。",
   "kiyomizu-0.jpg",
   "DXR",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Nio-mon,_Kiyomizu-dera_Temple,_Kyoto,_West_view_20190416_2.jpg"
  ],
  [
   "三重塔",
   "高約 31 公尺，是日本最大級的三重塔。",
   "kiyomizu-1.jpg",
   "DXR",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Three-storied_Pagoda,_Kiyomizu-dera,_Kyoto,_Southeast_view_20190416_1.jpg"
  ],
  [
   "清水舞台",
   "本堂前伸出山崖的木造舞台，離地約 13 公尺。",
   "kiyomizu-2.jpg",
   "Martin Falbisoner",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-02.jpg"
  ],
  [
   "音羽之瀑",
   "本堂下方的三道泉水，用長柄杓接水喝，只能選一道。",
   "kiyomizu-3.jpg",
   "Hu Totya",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Otowa_waterfall_at_Kiyomizu-dera.jpg"
  ],
  [
   "西門",
   "仁王門後方面向西邊的門，傍晚可以看夕陽落在京都市區。",
   "kiyomizu-4.jpg",
   "Don Ramey Logan",
   "CC BY 4.0",
   "https://commons.wikimedia.org/wiki/File:West_gate_(Sai-mon)_on_the_Kiyomizu-dera_temple_complex_Kyoto_Japan_by_Don_Ramey_Logan.jpg"
  ]
 ],
 "sannenzaka": [
  [
   "產寧坂的石階",
   "往清水寺方向的石階坡道，兩旁是老店。下坡看腳下。",
   "sannenzaka-0.jpg",
   "Andrea Schaffer from Sydney, Australia",
   "CC BY 2.0",
   "https://commons.wikimedia.org/wiki/File:Sannenzaka_street,_Kyoto_(3811257874).jpg"
  ],
  [
   "二寧坂",
   "產寧坂往北接著的緩坡，兩旁是保存完整的町家。",
   "sannenzaka-1.jpg",
   "Basile Morin",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Pedestrian_road_with_pavements_and_paper_umbrellas,_Higashiyama-ku,_Kyoto,_Japan,_early_morning.jpg"
  ],
  [
   "八坂之塔",
   "法觀寺的五重塔。從八坂通往上看，是京都最經典的街景之一。",
   "sannenzaka-2.jpg",
   "National Museum of Science and Technolog",
   "CC BY 2.0",
   "https://commons.wikimedia.org/wiki/File:H%C5%8Dkan-ji_Yasaka_Pagoda,_Kyoto_(%E6%B3%95%E8%A6%B3%E5%AF%BA_%E5%85%AB%E5%9D%82%E3%81%AE%E5%A1%94,_%E4%BA%AC%E9%83%BD),_circa_1900.jpg"
  ],
  [
   "町家星巴克",
   "二寧坂的星巴克開在百年町家裡，門口只掛暖簾，可以脫鞋上二樓榻榻米。",
   "sannenzaka-3.jpg",
   "Choi2451",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Starbucks_Coffee_Kyoto_Ninenzaka_Yasaka_Chaya.jpg"
  ],
  [
   "石塀小路",
   "二寧坂往北一點的小巷，石板路配石牆，傍晚點燈很有氣氛。",
   "sannenzaka-4.jpg",
   "ccfarmer",
   "CC BY 3.0",
   "https://commons.wikimedia.org/wiki/File:Ishibei-koji_Higashiyama,_Kyoto_-_panoramio.jpg"
  ]
 ],
 "gion": [
  [
   "花見小路",
   "兩旁是一間間茶屋的石板路，傍晚可能遇到趕去宴席的舞妓。",
   "gion-0.jpg",
   "Wikimedia Commons",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Wooden_and_bamboo_facades_of_dwellings_with_sudare_in_a_cobbled_street_of_Gion,_perspective_effect_with_vanishing_point,_Kyoto,_Japan.jpg"
  ],
  [
   "一力亭",
   "四條通和花見小路轉角，朱紅色的牆，忠臣藏故事的舞台。",
   "gion-1.jpg",
   "jit bag",
   "CC BY 2.0",
   "https://commons.wikimedia.org/wiki/File:Ichiriki_entrance.jpg"
  ],
  [
   "建仁寺 雙龍圖",
   "法堂天花板上的兩條龍，2002 年為建寺 800 年畫的，抬頭看。",
   "gion-2.jpg",
   "Adam Jones from Kelowna, BC, Canada",
   "CC BY-SA 2.0",
   "https://commons.wikimedia.org/wiki/File:Detail_of_Twin_Dragons_Ceiling_Painting_-_by_Koizumi_Junsaku_-_Hodo_Hall_-_Kennin-ji_Zen_Temple_-_Kyoto_-_Japan_(47928781786).jpg"
  ],
  [
   "白川 巽橋",
   "白川上的小石橋，柳樹配茶屋，祇園最多人拍照的地方之一。",
   "gion-3.jpg",
   "josef knecht",
   "CC BY 3.0",
   "https://commons.wikimedia.org/wiki/File:Kyoto,_Gion_-_panoramio_(1).jpg"
  ],
  [
   "南座",
   "四條大橋旁的歌舞伎劇場。12 月有「顏見世」公演，屋簷下掛滿演員名牌。",
   "gion-4.jpg",
   "MichaelMaggs",
   "CC BY-SA 2.5",
   "https://commons.wikimedia.org/wiki/File:Minamiza_theatre,_Kyoto,_evening.jpg"
  ]
 ],
 "nishiki": [
  [
   "錦市場的拱廊",
   "頂上是彩色玻璃拱廊，一條不到 400 公尺的窄街。",
   "nishiki-0.jpg",
   "Pitan",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Nishiki_ichiba_kyoto.jpg"
  ],
  [
   "錦天滿宮的鳥居",
   "市場東端，石鳥居的兩端直接插進兩旁的大樓裡。",
   "nishiki-1.jpg",
   "Naokijp",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Nishiki_Tenman-gu,_Torii_Gate_01.jpg"
  ],
  [
   "京漬物",
   "木桶裝的各色醃菜，很多店可以試吃。",
   "nishiki-2.jpg",
   "collinox",
   "CC BY 2.0",
   "https://commons.wikimedia.org/wiki/File:Tsukemono_shop_by_collinox_in_Nishiki_Ichiba,_Kyoto.jpg"
  ],
  [
   "高湯玉子燒",
   "現煎的厚玉子燒，咬下去會流出高湯。",
   "nishiki-3.jpg",
   "極地狐",
   "CC BY 2.0",
   "https://commons.wikimedia.org/wiki/File:%E9%B3%A5%E7%84%BC%E3%81%8D%E5%B1%85%E9%85%92%E5%B1%8B_(39394233682).jpg"
  ]
 ],
 "yasaka": [
  [
   "西樓門",
   "四條通盡頭的朱紅大門，八坂神社最常被拍的一面。",
   "yasaka-0.jpg",
   "DXR",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Nishiromon_Gate,_Yasaka_Shrine,_Kyoto,_West_view_20190416_1.jpg"
  ],
  [
   "舞殿",
   "本殿前的舞台，屋簷下掛滿京都店家捐的燈籠，晚上全部點亮。",
   "yasaka-1.jpg",
   "KENPEI",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Yasaka-jinja_maidono.jpg"
  ],
  [
   "本殿",
   "本殿和拜殿蓋在同一個大屋頂下，叫「祇園造」，是國寶。",
   "yasaka-2.jpg",
   "Zairon",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Kyoto_Yasaka-jinja_Haupthalle_2.jpg"
  ],
  [
   "美御前社",
   "本殿旁供奉美之女神。旁邊的「美容水」，抹兩三滴在臉上。",
   "yasaka-3.jpg",
   "KENPEI",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Yasaka-jinja_utsukushigozensha.jpg"
  ],
  [
   "をけら詣り",
   "除夕晚上的をけら火儀式。",
   "yasaka-4.jpg",
   "tanohei",
   "CC BY 3.0",
   "https://commons.wikimedia.org/wiki/File:Okera1.jpg"
  ],
  [
   "円山公園",
   "八坂神社後面，京都最古老的公園。",
   "yasaka-5.jpg",
   "Spudgun67",
   "CC0",
   "https://commons.wikimedia.org/wiki/File:Mikihiko_Nagata_monument_-_Hyotan_Pond_Maruyama_Park_620-1_Hayashishita-cho_Higashiyama-ku_Kyoto_City.jpg"
  ]
 ],
 "sumiyoshi": [
  [
   "反橋",
   "一進門的朱紅太鼓橋，倒映在池裡剛好是一個圓。",
   "sumiyoshi-0.jpg",
   "そらみみ",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Sorihashi_Bridge_in_Sumiyoshi_Grand_Shrine.jpg"
  ],
  [
   "住吉造的本殿",
   "四座本殿都是國寶，屋頂是直線的，跟一般神社的曲線屋頂不一樣。",
   "sumiyoshi-1.jpg",
   "Saigen Jiro",
   "CC0",
   "https://commons.wikimedia.org/wiki/File:Sumiyoshi-taisha,_hongu-3%264_honden.jpg"
  ],
  [
   "四角柱的住吉鳥居",
   "柱子是四角形的，跟一般圓柱的鳥居不同，找找看。",
   "sumiyoshi-2.jpg",
   "Hirho",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Sumiyoshi-jinja_the_Ichi-no-Torii_Sumiyoshi_3-ch%C5%8Dme_Hakata-ku_Fukuoka_20241010.jpg"
  ],
  [
   "五所御前的石頭",
   "在石堆裡找寫著「五」「大」「力」的小石頭，收集三顆當護身符。",
   "sumiyoshi-3.jpg",
   "Wei-Te Wong from Taipei City, Taiwan, Re",
   "CC BY-SA 2.0",
   "https://commons.wikimedia.org/wiki/File:%E4%BD%8F%E5%90%89%E5%A4%A7%E7%A4%BE_(48814532231).jpg"
  ],
  [
   "石舞台",
   "日本三大石舞台之一，祭典時在上面跳舞樂。",
   "sumiyoshi-4.jpg",
   "Saigen Jiro",
   "CC0",
   "https://commons.wikimedia.org/wiki/File:Sumiyoshi-taisha,_Ishi-butai.jpg"
  ],
  [
   "阪堺電車",
   "大阪唯一的路面電車，可以搭到住吉大社前。",
   "sumiyoshi-5.jpg",
   "m-louis .® from Osaka, Japan",
   "CC BY-SA 2.0",
   "https://commons.wikimedia.org/wiki/File:Hankai_Sumiyoshi_(8489307503).jpg"
  ]
 ],
 "tenmangu": [
  [
   "生肖方位盤",
   "表大門屋簷下，外圈是十二生肖。找找 2027 年的羊。",
   "tenmangu-1.jpg",
   "Kuribo",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Osaka_Tenmangu_Houiban.jpg"
  ],
  [
   "撫牛",
   "境內的牛像。摸牛的頭會變聰明，摸身上不舒服的地方會好轉。",
   "tenmangu-2.jpg",
   "Yanajin33",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:D%C3%B4my%C3%B4-ji-ten%27man-g%C3%BB_Shint%C3%B4_Shrine_-_Statue_of_a_cattle_-_%22Nade-ushi%22.jpg"
  ],
  [
   "本殿",
   "供奉學問之神菅原道真，考季會掛滿考生的繪馬。",
   "tenmangu-3.jpg",
   "nnh",
   "Public domain",
   "https://commons.wikimedia.org/wiki/File:Osaka_Temmangu_honden.jpeg"
  ],
  [
   "天神橋筋商店街",
   "日本最長的商店街，大約 2.6 公里。",
   "tenmangu-4.jpg",
   "DVMG",
   "CC BY 3.0",
   "https://commons.wikimedia.org/wiki/File:Tenjinbashisuji_shopping_street_-_panoramio_(25).jpg"
  ]
 ],
 "osakajo": [
  [
   "天守閣",
   "1931 年大阪市民捐錢蓋的天守閣，屋簷上有金色的虎和鯱。",
   "osakajo-0.jpg",
   "DXR",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Osaka_Castle,_Keep_tower,_South_view_20190415_1.jpg"
  ],
  [
   "蛸石",
   "櫻門裡面的巨石，超過 100 噸，是城裡最大的石頭。",
   "osakajo-1.jpg",
   "Yanajin33",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Osaka_Castle_Sakuramon_Kyoseki2.jpg"
  ],
  [
   "大手門",
   "大阪城的正門，從谷町四丁目站走過來先到這裡。",
   "osakajo-2.jpg",
   "Spudgun67",
   "CC0",
   "https://commons.wikimedia.org/wiki/File:Otemon_Gate_-_2-2_Osakajo,_Chuo_Ward,_Osaka,_540-0002,_Japan.jpg"
  ],
  [
   "極樂橋",
   "城北邊的橋，從這裡看天守閣是最漂亮的角度之一。",
   "osakajo-3.jpg",
   "Takipoint123",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Osaka_Castle_and_Gokuraku-bashi_Bridge.jpg"
  ],
  [
   "豐國神社",
   "祭祀豐臣秀吉的神社，境內有秀吉的銅像。",
   "osakajo-4.jpg",
   "z tanuki",
   "CC BY 3.0",
   "https://commons.wikimedia.org/wiki/File:Hokoku_shrin_,_%E8%B1%8A%E5%9C%8B%E7%A5%9E%E7%A4%BE_-_panoramio.jpg"
  ]
 ],
 "usj": [
  [
   "環球地球儀",
   "入口前會轉的大地球儀，進園前先在這裡拍一張。",
   "usj-0.jpg",
   "Mr.henry yanayah",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Universal_Studio_Singapore.jpg"
  ],
  [
   "超級任天堂世界入口",
   "鑽過綠色水管就進入瑪利歐的世界。",
   "usj-1.jpg",
   "Martin Lewison",
   "CC BY 2.0",
   "https://commons.wikimedia.org/wiki/File:Entrance_to_Super_Nintendo_World.jpg"
  ],
  [
   "碧奇公主城",
   "任天堂世界中間的城堡，瑪利歐賽車的入口就在裡面。",
   "usj-2.jpg",
   "高砂の浦",
   "CC0",
   "https://commons.wikimedia.org/wiki/File:Peach%27s_Castle_Super_Nintendo_World_at_USJ_20220814.jpg"
  ],
  [
   "霍格華茲城堡",
   "哈利波特區的城堡，禁忌之旅在城堡裡面。",
   "usj-3.jpg",
   "Tokumeigakarinoaoshima",
   "CC0",
   "https://commons.wikimedia.org/wiki/File:Hogwarts_School_of_Witchcraft_and_Wizardry_in_Universal_Studios_Japan_(1).jpg"
  ],
  [
   "活米村",
   "雪白屋頂的魔法村，三本の箒和奶油啤酒都在這裡。",
   "usj-4.jpg",
   "Christophe95",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Hogsmeade_at_Universal_Studios_Japan_2.jpg"
  ],
  [
   "大金剛區",
   "2024 年底開幕的區域，瘋狂礦車在這裡。",
   "usj-5.jpg",
   "Avatar5991",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Entrance_to_Donkey_Kong_Country.jpg"
  ]
 ]
};
  const NUM = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一"];
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- table of contents strip on the main page ----------
  const strip = document.getElementById("storyStrip");
  if (strip) {
    strip.innerHTML = CH.map((c, i) => `
      <a class="toc" href="#s-${c.id}">
        <img src="img/t/${c.id}.jpg" alt="" loading="lazy" width="480" height="320">
        <span class="toc-n">第${NUM[i]}章 · ${esc(c.day.split("（")[0])}</span>
        <b>${esc(c.title)}</b><span class="toc-p">${esc(c.place)}</span>
      </a>`).join("");
  }

  // ---------- the chapter sheet ----------
  const sheet = document.createElement("div");
  sheet.className = "st-sheet"; sheet.hidden = true;
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true");
  document.body.appendChild(sheet);
  let lastY = 0;

  function render(i) {
    const c = CH[i], prev = CH[i - 1], next = CH[i + 1], cr = CREDIT[c.id];
    sheet.setAttribute("aria-label", `第${NUM[i]}章 ${c.title}`);
    sheet.innerHTML = `
      <button class="st-close" type="button" aria-label="關閉">✕</button>
      <div class="st-prog"><i style="width:${(i + 1) / CH.length * 100}%"></i></div>
      <header class="st-hero">
        <img src="img/${c.id}.jpg" alt="${esc(c.place)}" width="1280" height="853">
        <div class="st-head">
          <div class="st-ch">第${NUM[i]}章 · ${esc(c.day)}</div>
          <h2>${esc(c.title)}</h2>
          <div class="st-place">${esc(c.place)} <span>${esc(c.jp)}</span></div>
        </div>
      </header>
      <article class="st-body">
        ${c.story.map((p, j) => `<p class="${j === 0 ? "first" : ""}">${esc(p)}</p>`).join("")}
        <h3>去了要看</h3>
        ${SEE[c.id] ? `<div class="see-grid">${SEE[c.id].map(([t, d, img, a, l, pg]) => `
          <figure class="see">
            <button type="button" class="see-img" data-full="img/see/${img}" data-cap="${esc(t)}"><img src="img/see/${img}" alt="${esc(t)}" loading="lazy" width="640" height="427"></button>
            <figcaption><b>${esc(t)}</b><span>${esc(d)}</span><a class="cr" href="${pg}" target="_blank" rel="noopener">© ${esc(a)} · ${esc(l)}</a></figcaption>
          </figure>`).join("")}</div>` : `<ul class="st-see">${c.see.map(s => `<li>${esc(s)}</li>`).join("")}</ul>`}
        <div class="st-box"><span class="lbl">小知識</span>${esc(c.fact)}</div>
        <div class="st-box tip"><span class="lbl">怎麼玩</span>${esc(c.tip)}</div>
        <a class="st-map" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.map)}" target="_blank" rel="noopener">📍 在 Google 地圖打開</a>
        ${EAT[c.id] ? `<h3>附近吃什麼</h3>
        <div class="st-eat">${EAT[c.id].map(e => `
          <div class="eat">
            <b>${esc(e.n)}</b>
            <span class="ord">點這個：${esc(e.o)}</span>
            <p>${esc(e.w)}${e.s ? ` <a href="${e.s}" target="_blank" rel="noopener">來源：${esc(e.sn)} ↗</a>` : ""}</p>
            <a class="eat-map" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.q)}" target="_blank" rel="noopener">📍 地圖</a>
          </div>`).join("")}</div>
        <p class="st-note">年底到新年（12/31–1/3）很多店休息或縮短營業，出發前看各店公告。</p>` : ""}
        <div class="st-thread">
          <span class="knot"></span>
          <p>${esc(c.thread)}</p>
        </div>
        ${next ? `<a class="st-next" href="#s-${next.id}" data-go="${i + 1}">
            <img src="img/t/${next.id}.jpg" alt="" width="480" height="320">
            <span><small>下一章 · ${esc(next.day)}</small><b>${esc(next.title)}</b><em>${esc(next.place)}</em></span>
          </a>` : `<div class="st-end">— 全書完 · 良いお年を —</div>`}
        <p class="st-credit">照片：<a href="${cr[2]}" target="_blank" rel="noopener">${esc(cr[0])}</a>，${cr[1]}，Wikimedia Commons</p>
      </article>
      <nav class="st-nav">
        <button type="button" data-go="${i - 1}" ${prev ? "" : "disabled"}>‹ ${prev ? esc(prev.place) : ""}</button>
        <span>${i + 1} / ${CH.length}</span>
        <button type="button" data-go="${i + 1}" ${next ? "" : "disabled"}>${next ? esc(next.place) : ""} ›</button>
      </nav>`;
    sheet.scrollTop = 0;
    sheet.querySelector(".st-close").onclick = close;
    sheet.querySelectorAll(".see-img").forEach(b => b.addEventListener("click", () => zoom(b.dataset.full, b.dataset.cap)));
    sheet.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); go(+b.dataset.go); }));
    // preload the next photo so "下一章" opens instantly
    if (next) { const im = new Image(); im.src = `img/${next.id}.jpg`; }
  }
  // tap a photo to see it large
  const lb = document.createElement("div");
  lb.className = "lightbox"; lb.hidden = true;
  lb.innerHTML = '<img alt=""><p></p><span>點一下關閉</span>';
  lb.addEventListener("click", () => { lb.hidden = true; });
  document.body.appendChild(lb);
  function zoom(src, cap) { lb.querySelector("img").src = src; lb.querySelector("p").textContent = cap; lb.hidden = false; }

  // The sheet keeps the current chapter itself; it never touches the URL or history,
  // because home-screen web apps on iPhone handle history unreliably.
  let cur = -1;
  function go(i) {
    if (i < 0 || i >= CH.length) return;
    cur = i;
    sheet.classList.remove("in"); void sheet.offsetWidth;
    render(i); sheet.classList.add("in");
    try { navigator.vibrate && navigator.vibrate(8); } catch {}
  }
  function open(i) {
    if (sheet.hidden) { lastY = scrollY; document.documentElement.classList.add("story-open"); }
    cur = i;
    render(i); sheet.hidden = false;
    requestAnimationFrame(() => sheet.classList.add("in"));
  }
  function close() {
    cur = -1;
    sheet.classList.remove("in"); sheet.hidden = true;
    document.documentElement.classList.remove("story-open");
    scrollTo(0, lastY);
  }
  const idOf = href => CH.findIndex(c => "#s-" + c.id === href);
  // Only real story links open a chapter; each one gets its own listener.
  document.querySelectorAll('a[href^="#s-"]').forEach(a => {
    if (sheet.contains(a)) return;
    a.addEventListener("click", e => {
      const i = idOf(a.getAttribute("href"));
      if (i < 0) return;
      e.preventDefault();
      open(i);
    });
  });
  // A shared link like …/#s-fushimi opens that chapter once, then the hash is cleared.
  const start = idOf(location.hash);
  if (start >= 0) { history.replaceState(null, "", location.pathname + location.search); open(start); }
  addEventListener("keydown", e => {
    if (sheet.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") go(cur + 1);
    if (e.key === "ArrowLeft") go(cur - 1);
  });
  // swipe sideways between chapters
  // a quick, clearly sideways swipe changes chapter; taps and scrolls never do
  let x0 = null, y0 = null, t0 = 0;
  sheet.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) { x0 = null; return; }
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
  }, { passive: true });
  sheet.addEventListener("touchend", e => {
    if (x0 == null || sheet.hidden) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Date.now() - t0 < 600 && Math.abs(dx) > 90 && Math.abs(dy) < 40) go(dx < 0 ? cur + 1 : cur - 1);
  }, { passive: true });
  if (reduce) sheet.classList.add("still");
})();
