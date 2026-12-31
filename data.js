const photos = [
  {
    "id": 1,
    "caption": "对街地标 · 米赛寺",
    "file": "Vientiane_VatMixay2_tango7174.jpg",
    "author": "Tango7174",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 2,
    "caption": "南普喷泉广场",
    "file": "Nam_Phu.jpeg",
    "author": "सरोज कुमार ढकाल",
    "license": "licenses/by-sa/3.0"
  },
  {
    "id": 3,
    "caption": "总统府外观",
    "file": "Presidential_Palace_of_Laos.jpg",
    "author": "Ryuch",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 4,
    "caption": "西萨格寺回廊",
    "file": "Buddha_gallery_of_Wat_Sisaket_1.jpg",
    "author": "Christophe95",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 5,
    "caption": "玉佛寺外廊",
    "file": "Haw_Phra_Kaew_-_outside_view.jpg",
    "author": "Dan Searle",
    "license": "licenses/by-sa/2.0"
  },
  {
    "id": 6,
    "caption": "使馆花园旧照 · 巴维雕像",
    "file": "Auguste_Pavie_Vientiane.jpg",
    "author": "Chaoborus",
    "license": "licenses/by-sa/3.0"
  },
  {
    "id": 7,
    "caption": "圣心大教堂",
    "file": "Sacred_Heart_Cathedral,_Vientiane_4.jpg",
    "author": "Mx. Granger",
    "license": "publicdomain/zero/1.0"
  },
  {
    "id": 8,
    "caption": "夸丁市场内部",
    "file": "Khua_Din_Market_-_interior.jpg",
    "author": "Mx. Granger",
    "license": "publicdomain/zero/1.0"
  },
  {
    "id": 9,
    "caption": "早市 · 2006 年旧照",
    "file": "Morning_Market_(talat_sao)_Vientiane,_Laos.jpg",
    "author": "B. Fram",
    "license": "licenses/by-sa/3.0"
  },
  {
    "id": 10,
    "caption": "沿途街景 · 澜沧大道",
    "file": "Ave._Lane_Xang_5.jpg",
    "author": "Ryuch",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 11,
    "caption": "凯旋门",
    "file": "Patuxai1.jpg",
    "author": "Kenichiro Yamada.V",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 12,
    "caption": "旧址附近 · 黑塔街区民居",
    "file": "A_french-style_house_around_That_Dam.jpg",
    "author": "Ryuch",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 13,
    "caption": "黑塔砖身",
    "file": "Vientiane_-_That_Dam_-_0001.jpg",
    "author": "Stefan Fussan",
    "license": "licenses/by-sa/3.0"
  },
  {
    "id": 14,
    "caption": "国家文化宫",
    "file": "Lao_National_Cultura_Hall_Vientiane_Laos.jpg",
    "author": "Grossbildjaeger",
    "license": "licenses/by-sa/3.0"
  },
  {
    "id": 15,
    "caption": "国家博物馆旧馆",
    "file": "LaosNationalMuseum.jpg",
    "author": "neajjean",
    "license": "licenses/by-sa/2.0"
  },
  {
    "id": 16,
    "caption": "老挝菜示例 · 香草肉末沙拉",
    "file": "Lao_laab.jpg",
    "author": "Basil Strahm",
    "license": "licenses/by/2.0"
  },
  {
    "id": 17,
    "caption": "因拜寺",
    "file": "Vientiane_VatInpeng3_tango7174.jpg",
    "author": "Tango7174",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 18,
    "caption": "翁得寺",
    "file": "Wat_Ong_Theu_Vientiane_Laos.jpg",
    "author": "Grossbildjaeger",
    "license": "licenses/by-sa/3.0"
  },
  {
    "id": 19,
    "caption": "海索寺鼓楼",
    "file": "Vientiane_-_Wat_Haysoke_-_0003.jpg",
    "author": "Stefan Fussan",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 20,
    "caption": "米赛寺守门神",
    "file": "Wat_Mixay_gate_guardian.jpg",
    "author": "Christophe95",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 21,
    "caption": "河畔景色 · 湄公河落日",
    "file": "20171118_Sunset_over_Mekong_Vientiane_3375_DxO.jpg",
    "author": "Jakub Hałun",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 22,
    "caption": "王宫博物馆",
    "file": "Haw_Kham_palace_(August_2009).jpg",
    "author": "Allie Caulfield",
    "license": "licenses/by/2.0"
  },
  {
    "id": 23,
    "caption": "勃拉邦佛殿",
    "file": "Haw_Pha_Bang_-_53892066962.jpg",
    "author": "xiquinhosilva",
    "license": "licenses/by/2.0"
  },
  {
    "id": 24,
    "caption": "传统民居里的手艺人",
    "file": "Craftmen_at_work,_bamboo_basket_weaving_and_textile_mobile_sculptures,_in_Heuan_Chan_heritage_house,_Luang_Prabang,_Laos.jpg",
    "author": "Basile Morin",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 25,
    "caption": "森苏卡拉姆寺",
    "file": "WatSen.jpg",
    "author": "Jean-Marie Hullot",
    "license": "licenses/by-sa/2.0"
  },
  {
    "id": 26,
    "caption": "香通寺",
    "file": "Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg",
    "author": "Basile Morin",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 27,
    "caption": "普西山",
    "file": "Phousi_Hill_-_Luang_Prabang.jpg",
    "author": "Ansome5",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 28,
    "caption": "传统艺术与民族学中心",
    "file": "Traditional_Arts_and_Ethnology_Centre_in_Luang_Prabang.jpg",
    "author": "Christophe95",
    "license": "licenses/by-sa/4.0"
  },
  {
    "id": 29,
    "caption": "未爆弹访客中心",
    "file": "UXO_Luang_Prabang_Center.jpg",
    "author": "Christophe95",
    "license": "licenses/by-sa/4.0"
  }
];
const points = [
  [
    "Le Banneton",
    "法式面包店",
    17.96468,
    102.60557,
    "清早从米赛寺对面的 Nokeokoummane 路出发。法棍和牛角包是法国饮食留在万象街头的痕迹。买一份早餐，再看看街对面的寺院，下午第 20 站还会回到这里。店铺营业待确认。",
    "https://www.travelfish.org/eatandmeet_profile/laos/vientiane_and_surrounds/vientiane/vientiane/892",
    true,
  ],
  [
    "Nam Phou",
    "南普喷泉",
    17.96469,
    102.60801,
    "Nam Phou 是老城常用的碰头地标。站到喷泉外圈，沿着放射出去的街巷看，店面招牌和街角的弧线勾出了广场的轮廓。清早经过时，也能避开晚些时候的车流。",
    "https://mapcarta.com/25737214",
  ],
  [
    "Presidential Palace",
    "总统府",
    17.96245,
    102.60985,
    "从澜沧大道尽头看总统府，中央山花、成排立柱和左右对称的两翼，延续了法国学院派建筑的构图。回头望向大道另一端，凯旋门就在这条轴线上。留在公共道路上看外观即可。",
    "https://mapcarta.com/25737276",
  ],
  [
    "Wat Si Saket",
    "西萨格寺",
    17.96306,
    102.61167,
    "阿努王在 1818 年下令兴建这座寺院。它躲过了 1828 年万象遭毁时的大规模破坏。沿回廊慢走，先看墙面密密排列的小龛，再看下方一排排大小、姿态各异的佛像。",
    "https://en.wikipedia.org/wiki/Wat_Si_Saket",
  ],
  [
    "Haw Phra Kaew",
    "玉佛寺",
    17.96139,
    102.61167,
    "16 世纪，塞塔提拉王为安放玉佛而建此殿。玉佛于 1779 年被带往暹罗，今天的殿宇历经重建。沿外廊看铜佛的手势和衣褶，走到门前再细看木门上的雕刻。",
    "https://en.wikipedia.org/wiki/Haw_Phra_Kaew",
  ],
  [
    "French Embassy",
    "法国大使馆",
    17.96156,
    102.61296,
    "法国驻老挝使馆的花园里曾拍到法国外交官奥古斯特·巴维的雕像。他参与了 19 世纪末法国在湄公河流域的扩张。这一站沿围墙经过即可，图中的雕像在院内。",
    "https://www.diplomatie.gouv.fr/fr/services/annuaire-et-contacts/representations-fran%C3%A7aises/ambassade-de-france-au-laos",
  ],
  [
    "Sacred Heart Cathedral",
    "圣心大教堂",
    17.96154,
    102.6148,
    "这座天主教堂始建于 1928 年。看看正面的圆拱和钟塔，再想想刚才佛殿层层下压的屋顶，两种建筑把人的视线引向了不同的方向。若遇礼拜，可从街边安静地欣赏外观。",
    "https://en.wikipedia.org/wiki/Sacred_Heart_Cathedral%2C_Vientiane",
  ],
  [
    "Talat Khua Din",
    "夸丁市场",
    17.96462,
    102.61517,
    "这里靠近中央车站，适合趁早看万象人怎么买菜。沿生鲜摊走一段，看看成束的香草、竹篮和街边熟食，再和下一站的纺织品柜台比较。地图标的是市场附近车站，入口以现场为准。",
    "https://mapcarta.com/N4475326191",
    true,
  ],
  [
    "Talat Sao",
    "早市",
    17.96472,
    102.61407,
    "Talat Sao 的老市场在 1963 年开业，后来这片街区陆续建起商场。老照片里能看见早年的市场形态。如今逛到织物摊，可以找一找老挝筒裙下摆单独织出的几何纹带。",
    "https://mapcarta.com/25737210",
  ],
  [
    "Tourist Information Centre",
    "旅游信息中心",
    17.96704,
    102.61513,
    "书中把游客中心当作前往凯旋门的路标。走到这里，老城的窄街已经换成宽阔的澜沧大道。沿大道向东北望，试着找出凯旋门顶上的几座尖塔。旧服务点开放情况待核对。",
    "https://la.near-place.com/tourist-information-center-lane-xang-avenue-/en",
    true,
  ],
  [
    "Patuxai",
    "凯旋门",
    17.97056,
    102.61861,
    "这座纪念碑在 20 世纪中叶开始建设。远看像欧式凯旋门，走进拱洞抬头，才会发现天花板上色彩鲜明的神话图案。若观景台开放，从上面顺着大道回望总统府，最容易看清城市轴线。",
    "https://en.wikipedia.org/wiki/Patuxai",
  ],
  [
    "Former US Embassy",
    "美国大使馆旧址",
    17.9657,
    102.61165,
    "从大道转入 Bartholoni 街，旧指南用美国使馆作转弯标记。这里保留的是老城旧址附近的位置。顺着街走向黑塔，留意低层房屋的百叶窗、檐口和院墙。办理领事业务请另查现址。",
    "https://www.highergov.com/contract-opportunity/new-american-center-in-vientiane-laos-19aqmm24r0095-p-50583/",
    true,
  ],
  [
    "That Dam",
    "丹塔（黑塔）",
    17.96594,
    102.61115,
    "传说塔下住着守护万象的七头那伽蛇神。绕到能看清塔身的一侧，观察砖层、风化的棱角和缝隙中的植物。和刚才凯旋门上鲜亮的装饰相比，黑塔最醒目的地方恰恰是裸露的砖面。",
    "https://mapcarta.com/25737218",
  ],
  [
    "Lao National Cultural Hall",
    "老挝国家文化宫",
    17.96617,
    102.60665,
    "这座由中国援建的演出场馆和街对面的博物馆旧址代表了两个时代。先退到能看全立面的位置，看宽台阶、柱列与高挑屋顶怎样把一座大型公共建筑托起来，再过街看旧官邸的尺度。",
    "https://mapcarta.com/25737274",
  ],
  [
    "Former Lao National Museum",
    "老挝国家博物馆旧址",
    17.9664,
    102.6068,
    "这里原是法国殖民时期的总督官邸，1980 年成为革命展览馆，后来发展为国家博物馆。馆藏已于 2017 年迁出市中心。按书中顺序经过时，可对照旧照辨认街区，参观展览需另去新馆。",
    "https://www.tourismlaos.org/lao-national-museum/",
    true,
  ],
  [
    "Kham Bang Lao Food Restaurant",
    "Khambang 老挝餐厅",
    17.96544,
    102.60156,
    "老指南把午餐留给这家家庭餐馆。若菜单上有这道菜，可以点一份 laap，尝尝香草、酸味和烘米粉给肉末带来的层次，再搭配糯米饭。地图按公开地址定位，抵达时请核对招牌。",
    "https://www.soidb.com/vientiane/restaurant/nang-kham-bang.html",
    true,
  ],
  [
    "Wat In Paeng",
    "因拜寺",
    17.966111,
    102.6025,
    "午后从 Khounboulom 路转回老城，先到因拜寺看屋顶。退到院门附近，侧看大殿一层层向下伸展的屋檐，再走近找山墙和檐端的灰泥装饰。接下来三座寺院都在附近。",
    "https://commons.wikimedia.org/wiki/Category:Wat_Inpeng,_Vientiane",
  ],
  [
    "Wat Ong Teu Mahawihan",
    "翁得寺",
    17.9656,
    102.60389,
    "寺名与殿内一尊巨大的铜佛有关。书中记载佛像与寺院同属 16 世纪，高约 5.8 米。进殿前先看看正面木雕，尤其是门楣和山墙上的细密花纹，再到殿内体会铜佛的尺度。",
    "https://mapcarta.com/W128843362",
  ],
  [
    "Wat Hai Sok",
    "海索寺",
    17.96631,
    102.60463,
    "从热闹的街市拐进寺院，先找图中独立的鼓楼。寺院里的鼓声曾是邻里辨认时辰和仪式的信号。沿树荫走到大殿侧面，再看门板上人物和神兽交错的雕刻。",
    "https://mapcarta.com/W94993104",
  ],
  [
    "Wat Mixai",
    "米赛寺",
    17.965211,
    102.605278,
    "回到了早上出发的街区。这次走到寺门前，看看两旁手持兵器的夜叉守卫，再越过门洞看复合式屋顶。把守卫的身量和门柱一比，就能理解这道入口为什么显得格外庄重。",
    "https://commons.wikimedia.org/wiki/Category:Wat_Mixay,_Vientiane",
  ],
  [
    "Spirit House",
    "Spirit House 河畔酒吧",
    17.96615,
    102.59555,
    "书中的收尾是在湄公河边等日落。沿 Fa Ngum 路向西，河滩和对岸会逐渐进入视野。公开资料所列的酒吧比书图终点更靠西，营业情况待核对。若只想看河景，在米赛寺附近还车后步行到河边即可。",
    "https://www.travelfish.org/eatandmeet_profile/laos/vientiane_and_surrounds/vientiane/vientiane/928",
    true,
  ],
].map(([en, cn, lat, lng, description, source, uncertain], i) => ({
  photo: photos[i],
  id: i + 1,
  en,
  cn,
  lat,
  lng,
  description,
  source,
  uncertain,
}));
const luang = [
  [
    "王宫博物馆",
    "Royal Palace Museum",
    19.8921,
    102.1356,
    "王宫于 1904 年动工，1909 年落成，是西萨旺·冯国王的居所。先从棕榈树之间看对称的法式立面和老挝式尖顶，再进馆比较接待厅与王室起居室的陈设，看看礼仪空间和日常生活相差多远。",
  ],
  [
    "勃拉邦佛殿",
    "Haw Pha Bang",
    19.89175,
    102.13644,
    "这座佛殿为供奉与琅勃拉邦城名相关的勃拉邦佛像而建。它和王宫同处一个院落，适合来回对照。沿侧面走，金色尖顶、重叠的屋檐和台阶两旁的那伽会依次显现。",
  ],
  [
    "赫安占传统民居",
    "Heuan Chan Heritage House",
    19.89288,
    102.13664,
    "这栋 19 世纪木屋保留了殖民时期以前老挝上层家庭住宅的格局。先看架空的底层如何形成阴凉的工作空间，再上楼看宽廊、木窗和屋顶怎么让风穿过房间。",
  ],
  [
    "森苏卡拉姆寺",
    "Wat Sensoukharam",
    19.89537,
    102.14161,
    "寺院建于 1718 年，1957 年曾修缮。主街上最容易认出的是红底金纹，走近廊柱能看清重复排列的花饰。院中还保存着参加当地赛舟节的长舟，可以找找狭长的船棚。",
  ],
  [
    "香通寺",
    "Wat Xieng Thong",
    19.8975,
    102.143056,
    "约 1560 年，塞塔提拉王在半岛尽头兴建这座王家寺院。侧面最能看清屋顶如何分层降到接近地面。绕到大殿背面，彩色玻璃拼成的生命之树下还有小动物，斜光下尤其清楚。",
  ],
  [
    "普西山",
    "Mount Phousi",
    19.8904,
    102.1369,
    "山顶的 That Chom Si 金塔始建于 1804 年。从王宫对面上山，石阶间偶尔能从树缝看到河面。抵达顶部后先分辨宽阔的湄公河和弯曲的南康河，再回望刚走过的王宫院落。里程只算上山。",
  ],
  [
    "传统艺术与民族学中心",
    "TAEC",
    19.8886,
    102.1353,
    "中心于 2007 年对公众开放，收藏并展示老挝各族群的生活用品与服饰。选两件衣服对照袖口、领边和背面的针脚，再看展签里制作人和穿着场合的介绍，纹样就有了具体的来历。",
  ],
  [
    "未爆弹访客中心",
    "UXO Lao Visitor Centre",
    19.88197,
    102.13636,
    "1964 至 1973 年间，大量炸弹落在老挝，部分弹药至今仍影响耕作和建设。展厅把弹体、排雷工具与村民经历放在一起。看过实物后，再读清理一块农田需要哪些步骤。",
  ],
].map(([cn, en, lat, lng, description], i) => ({
  photo: photos[i + 21],
  cn,
  en,
  lat,
  lng,
  description,
  source: "https://en.wikivoyage.org/wiki/Luang_Prabang#See",
}));
const cities = { lp: ["琅勃拉邦", "Luang Prabang"], v: ["万象", "Vientiane"] };
const routes = [
  [
    "heritage",
    "lp",
    "王宫到香通寺",
    "2–3 小时",
    "从王宫的棕榈大道走到香通寺，沿途看三种老挝屋顶。上午先逛王宫院落，站在同一个位置转身，就能比较王宫对称的正面与佛殿层叠的金檐。离开主街，进赫安占木屋看看普通生活里的宽廊和通风窗。\n\n回到主街后往半岛尖端走。森苏卡拉姆寺看的是近处的金纹，到了香通寺，先退到院子侧面看屋檐压得有多低，再绕到殿后找玻璃树。把最后半小时留给这里。",
    [1, 2, 3, 4, 5],
  ],
  [
    "hill",
    "lp",
    "普西山的黄昏",
    "1.5–2 小时",
    "从木屋的阴凉处出发，赶在日落前到普西山看两条河。下午先逛赫安占民居，再从王宫门前认一认主街的方向。上山后，棕榈树夹着的王宫正好能帮你在屋顶之间找到刚才走过的路。\n\n建议在日落前一小时走到王宫对面的山脚。沿石阶慢慢上行，先在树间看河湾，再到金塔旁等光线落到湄公河上。地图只算到山顶，原路下山还要另留时间。",
    [3, 1, 6],
  ],
  [
    "craft",
    "lp",
    "从战争记忆到老城手艺",
    "2–3 小时",
    "从一枚未爆弹到一件手织衣，沿老城南侧一路读进老挝人的日常。先在未爆弹访客中心看清理农田的过程，再向北走到传统艺术与民族学中心，留意那些同样来自村庄的衣物和日用器具。\n\n挑一种你喜欢的织纹，读读它由谁制作、在什么场合穿戴。最后走进赫安占民居，在架空的木屋下找手工劳作的空间。三站都以内景为主，出发前先核对各馆开放日。",
    [8, 7, 3],
  ],
  [
    "mekong",
    "v",
    "湄公河畔的历史建筑",
    "4–6 小时",
    "清晨从米赛寺对街出发，穿过早市骑到凯旋门，午后折回老城看四座寺院，最后去湄公河边等日落。\n\n按 Lonely Planet《老挝》的安排，先在 Le Banneton 一带吃早餐，在附近的 François Ngin 街找租车点。沿 Setthathirat 路经过南普喷泉，到总统府前停一停。趁早进西萨格寺看回廊里的佛龛，再到玉佛寺看外廊铜佛。\n\n经过法国使馆和圣心大教堂后，先逛夸丁市场的生鲜摊，再去早市看织物。顺澜沧大道骑到凯旋门，登高回望刚才经过的总统府。返程转入黑塔街区，沿 Samsenthai 路找街道两侧的文化宫和博物馆旧址。\n\n原书建议在 Khambang 吃午饭。下午放慢速度，从因拜寺的屋檐、翁得寺的木雕一路看到海索寺的鼓楼和米赛寺的守门神。回到出发街区还车，步行去河畔。老店和旧址可能有变化，想看日落也可以就近选一段河岸。",
    points.map((p) => p.id),
  ],
  [
    "temples",
    "v",
    "老街里的四座寺院",
    "约 1 小时",
    "一小时逛四座相邻的寺院，每一站只找一个细节。由西往东走，先退到因拜寺院门看整片屋顶，再走近翁得寺，抬头看木雕如何填满山墙。\n\n穿过海索寺的庭院找鼓楼，最后到米赛寺门前，与两尊守卫打个照面。把相机里的四张照片连起来看，屋檐、门楣、鼓楼和院门各有自己的轮廓。再往东到南普喷泉歇脚。",
    [17, 18, 19, 20, 2],
  ],
  [
    "landmarks",
    "v",
    "从玉佛寺走到凯旋门",
    "2–3 小时",
    "从玉佛寺的铜佛走到凯旋门的彩绘穹顶，半天看懂万象的城市轴线。趁早先走玉佛寺外廊，再去西萨格寺看密布墙面的佛龛。两座寺院相距很近，值得多留些时间比较佛像的大小和手势。\n\n接下来先拐进小街，绕黑塔看砖石上的风化痕迹，再回到宽阔的澜沧大道。走到凯旋门下，抬头看拱顶，再转身沿大道往南望，起点附近的总统府就在远处。",
    [5, 4, 13, 11],
  ],
].map(([id, city, name, time, desc, ids]) => ({
  id,
  city,
  name,
  time,
  desc,
  bike: id === "mekong",
  stops: ids.map((n, i) => ({
    ...(city === "lp" ? luang : points)[n - 1],
    id: i + 1,
  })),
}));
