import type {
  FeaturedRoutePreview,
  LocalizedText,
  PriceRow,
  RouteCategoryId,
  SightseeingItinerary,
  VipPackage,
} from './types';

/**
 * 柏麗旅遊熱門路線與參考價目表集中管理檔
 * Centralized Routes & Sample Pricing Data.
 *
 * 注意：以下所有價格均為示範排版用佔位數值（SAMPLE），日後請依貴公司最新實際報價更新。
 * NOTE: All prices below are SAMPLE placeholder figures for layout demonstration.
 */

export const routeTabs: { id: RouteCategoryId; label: LocalizedText; shortLabel: LocalizedText }[] = [
  {
    id: 'local',
    label: { zh: '澳門本地包車觀光', en: 'Macau Sightseeing' },
    shortLabel: { zh: '本地觀光', en: 'Local Tours' },
  },
  {
    id: 'transfer',
    label: { zh: '機場／碼頭／口岸接送', en: 'Airport & Port Transfers' },
    shortLabel: { zh: '口岸接送', en: 'Transfers' },
  },
  {
    id: 'cross-border',
    label: { zh: '港澳／粵澳跨境包車', en: 'Cross-Border Charter' },
    shortLabel: { zh: '跨境專車', en: 'Cross-Border' },
  },
  {
    id: 'vip',
    label: { zh: '商務 VIP 與企業用車', en: 'Business VIP & Corporate' },
    shortLabel: { zh: '商務 VIP', en: 'Business VIP' },
  },
];

/** 首頁精選熱門路線預覽（4 條人氣路線） */
export const homeFeaturedRoutes: FeaturedRoutePreview[] = [
  {
    id: 'home-local-heritage',
    categoryId: 'local',
    badge: { zh: '經典半日／全日', en: 'Classic Tour' },
    title: { zh: '世遺歷史城區＋路氹精華遊', en: 'UNESCO Heritage & Cotai Highlights' },
    subtitle: { zh: '大三巴、議事亭前地、漁人碼頭、官也街與路氹度假城', en: 'Ruins of St. Paul’s, Senado Square, Taipa Village & Cotai' },
    duration: { zh: '4 / 8 小時', en: '4 / 8 Hours' },
    // SAMPLE
    samplePrice: { zh: 'MOP 1,280 起', en: 'From MOP 1,280' },
    inquiryRouteName: { zh: '澳門世遺歷史城區＋路氹精華線', en: 'Macau UNESCO Heritage & Cotai Highlights' },
  },
  {
    id: 'home-airport-transfer',
    categoryId: 'transfer',
    badge: { zh: '專車點對點', en: 'Point-to-Point' },
    title: { zh: '澳門國際機場 / 口岸專車接送', en: 'Macau Airport & Port Private Transfer' },
    subtitle: { zh: '機場、氹仔碼頭、關閘、橫琴及港珠澳大橋口岸直達酒店', en: 'Direct pickup from Airport, Ferry Terminals, Border Gate & HZMB' },
    duration: { zh: '單程約 20–35 分鐘', en: '20–35 min One-Way' },
    // SAMPLE
    samplePrice: { zh: 'MOP 480 起', en: 'From MOP 480' },
    inquiryRouteName: { zh: '澳門國際機場／口岸專車接送', en: 'Macau Airport / Port Private Transfer' },
  },
  {
    id: 'home-hk-crossborder',
    categoryId: 'cross-border',
    badge: { zh: '兩地牌直達', en: 'Dual-Plate Direct' },
    title: { zh: '澳門 ↔ 香港市區 / 香港國際機場', en: 'Macau ↔ Hong Kong City / HKIA' },
    subtitle: { zh: '經港珠澳大橋專車直達，省去轉乘搬運行李煩惱', en: 'Direct via HZMB bridge—effortless travel without luggage transfers' },
    duration: { zh: '單程約 75–95 分鐘', en: '75–95 min One-Way' },
    // SAMPLE
    samplePrice: { zh: 'HKD 2,200 起', en: 'From HKD 2,200' },
    inquiryRouteName: { zh: '澳門 ↔ 香港市區／香港國際機場跨境專車', en: 'Macau ↔ Hong Kong City / HKIA Cross-Border' },
  },
  {
    id: 'home-gd-crossborder',
    categoryId: 'cross-border',
    badge: { zh: '粵澳暢行', en: 'GBA Express' },
    title: { zh: '澳門 ↔ 橫琴長隆 / 珠海 / 廣深', en: 'Macau ↔ Chimelong / Zhuhai / GBA' },
    subtitle: { zh: '親子暢玩橫琴海洋王國，或商務直達珠海、廣州與深圳', en: 'Family trips to Chimelong or direct business transfers to Zhuhai, GZ & SZ' },
    duration: { zh: '單程約 30 分鐘起', en: 'From 30 min One-Way' },
    // SAMPLE
    samplePrice: { zh: 'MOP 1,280 起', en: 'From MOP 1,280' },
    inquiryRouteName: { zh: '澳門 ↔ 橫琴長隆／珠海跨境包車', en: 'Macau ↔ Hengqin Chimelong / Zhuhai Charter' },
  },
];

/** 澳門本地包車觀光 — 3 條經典示範路線卡片 */
export const localSightseeingItineraries: SightseeingItinerary[] = [
  {
    id: 'itinerary-heritage',
    title: {
      zh: '世遺歷史城區＋路氹精華線',
      en: 'UNESCO Heritage & Cotai Highlights',
    },
    duration: {
      zh: '建議 8 小時全日（可選 4 小時精選版）',
      en: 'Recommended 8 Hours (4-Hour Express Available)',
    },
    tag: {
      zh: '初次訪澳必選',
      en: 'First-Time Favorite',
    },
    summary: {
      zh: '一次串聯澳門半島世遺古蹟與路氹璀璨度假地標，司機熟悉市區上落客點，省卻烈日步行與轉車時間。',
      en: 'Blend centuries-old World Heritage landmarks with Cotai’s dazzling resorts—with effortless drop-offs right near every attraction.',
    },
    stops: [
      { zh: '媽閣廟', en: 'A-Ma Temple' },
      { zh: '議事亭前地與大三巴牌坊', en: 'Senado Square & Ruins of St. Paul’s' },
      { zh: '澳門旅遊塔外觀打卡', en: 'Macau Tower Photo Stop' },
      { zh: '氹仔官也街手信美食', en: 'Taipa Village (Rua do Cunha)' },
      { zh: '路氹度假城夜景', en: 'Cotai Strip Resorts' },
    ],
    recommendedVehicle: {
      zh: 'Toyota Alphard 豪華七人車 / Hiace 小巴',
      en: 'Toyota Alphard MPV / Hiace Minibus',
    },
    // SAMPLE
    samplePrice: {
      zh: 'MOP 1,280 起（4小時） / MOP 2,280 起（8小時）',
      en: 'From MOP 1,280 (4h) / MOP 2,280 (8h)',
    },
    inquiryRouteName: {
      zh: '世遺歷史城區＋路氹精華線',
      en: 'UNESCO Heritage & Cotai Highlights Tour',
    },
  },
  {
    id: 'itinerary-family',
    title: {
      zh: '親子度假與網紅打卡線',
      en: 'Family Resort & Photo Spots Tour',
    },
    duration: {
      zh: '建議 6–8 小時（可彈性調整節奏）',
      en: 'Recommended 6–8 Hours (Flexible Pace)',
    },
    tag: {
      zh: '親子家庭推薦',
      en: 'Family Friendly',
    },
    summary: {
      zh: '專為攜帶長輩與小朋友的家庭設計，節奏輕鬆舒適，可預約兒童安全座椅並隨時於車內休息。',
      en: 'Relaxed itinerary designed for families with kids or seniors—child seats available on request with spacious air-conditioned comfort.',
    },
    stops: [
      { zh: '澳門科學館海濱長廊', en: 'Macao Science Center Waterfront' },
      { zh: '澳門大熊貓館（石排灣郊野公園）', en: 'Macao Giant Panda Pavilion' },
      { zh: '官也街特色午餐', en: 'Taipa Village Local Lunch' },
      { zh: '龍環葡韻濕地景觀', en: 'Taipa Houses-Museum' },
      { zh: '路氹倫敦人／威尼斯人／巴黎人打卡', en: 'The Londoner, Venetian & Parisian Photo Tour' },
    ],
    recommendedVehicle: {
      zh: 'Toyota Alphard 豪華七人車 / Mercedes V-Class',
      en: 'Toyota Alphard / Mercedes V-Class',
    },
    // SAMPLE
    samplePrice: {
      zh: 'MOP 1,280 起（4小時） / MOP 2,280 起（8小時）',
      en: 'From MOP 1,280 (4h) / MOP 2,280 (8h)',
    },
    inquiryRouteName: {
      zh: '親子度假與網紅打卡線',
      en: 'Family Resort & Photo Spots Tour',
    },
  },
  {
    id: 'itinerary-coloane',
    title: {
      zh: '路環海島美食慢遊線',
      en: 'Coloane Coastal Food & Slow Tour',
    },
    duration: {
      zh: '建議 4–6 小時（半日慢活首選）',
      en: 'Recommended 4–6 Hours (Half-Day Escape)',
    },
    tag: {
      zh: '海島慢活文青',
      en: 'Coastal Escape',
    },
    summary: {
      zh: '避開擁擠人潮，深入澳門最純樸寧靜的路環漁村、黑沙海灘與海邊葡國餐廳，享受愜意海風與葡撻香氣。',
      en: 'Escape the bustle to explore Coloane’s pastel seaside village, Hac Sa Beach, iconic egg tarts, and breezy Portuguese coastal dining.',
    },
    stops: [
      { zh: '路環市區十月初五馬路', en: 'Coloane Village Waterfront' },
      { zh: '安德魯餅店總店與聖方濟各聖堂', en: 'Lord Stow’s Bakery & Chapel of St. Francis Xavier' },
      { zh: '黑沙海灘海景漫步', en: 'Hac Sa Beach' },
      { zh: '路環山頂媽祖文化村遠眺海景', en: 'A-Ma Cultural Village Overlook' },
      { zh: '龍爪角海岸或海邊葡菜晚餐', en: 'Coastal Walk or Seaside Portuguese Dinner' },
    ],
    recommendedVehicle: {
      zh: 'Toyota Alphard 豪華七人車',
      en: 'Toyota Alphard Luxury MPV',
    },
    // SAMPLE
    samplePrice: {
      zh: 'MOP 1,280 起（4小時）',
      en: 'From MOP 1,280 (4h)',
    },
    inquiryRouteName: {
      zh: '路環海島美食慢遊線',
      en: 'Coloane Coastal Food & Slow Tour',
    },
  },
];

/** 參考價目表（涵蓋本地包車、口岸接送、港澳粵澳跨境）— 所有價格皆標註為 SAMPLE */
export const pricingRows: PriceRow[] = [
  // === 1. 澳門本地包車觀光 (SAMPLE) ===
  {
    id: 'local-4h-mpv',
    category: 'local',
    routeName: { zh: '澳門本地半日包車（自訂行程）', en: 'Macau Half-Day Private Charter' },
    duration: { zh: '4 小時', en: '4 Hours' },
    vehicleType: { zh: '豪華七人車（Alphard / V-Class）', en: 'Luxury MPV (Alphard / V-Class)' },
    // SAMPLE
    price: { zh: 'MOP / HKD 1,280 起', en: 'From MOP / HKD 1,280' },
    note: { zh: '可選世遺、親子或路環路線，市區內彈性停靠', en: 'Flexible Macau Peninsula, Taipa & Coloane stops' },
  },
  {
    id: 'local-8h-mpv',
    category: 'local',
    routeName: { zh: '澳門本地全日包車（自訂行程）', en: 'Macau Full-Day Private Charter' },
    duration: { zh: '8 小時', en: '8 Hours' },
    vehicleType: { zh: '豪華七人車（Alphard / V-Class）', en: 'Luxury MPV (Alphard / V-Class)' },
    // SAMPLE
    price: { zh: 'MOP / HKD 2,280 起', en: 'From MOP / HKD 2,280' },
    note: { zh: '超值全日暢遊，逾時按小時計費（以報價為準）', en: 'Best value full-day option; overtime billed hourly' },
  },
  {
    id: 'local-8h-hiace',
    category: 'local',
    routeName: { zh: '澳門親友小團全日包車', en: 'Macau Small Group Full-Day Tour' },
    duration: { zh: '8 小時', en: '8 Hours' },
    vehicleType: { zh: '12 座商務小巴（Toyota Hiace）', en: '12-Seater Minibus (Toyota Hiace)' },
    // SAMPLE
    price: { zh: 'MOP / HKD 2,980 起', en: 'From MOP / HKD 2,980' },
    note: { zh: '適合 7–11 位親友同行與攜帶多件行李', en: 'Ideal for 7–11 passengers with generous luggage' },
  },
  {
    id: 'local-8h-coach',
    category: 'local',
    routeName: { zh: '澳門團體／會展旅遊大巴包車', en: 'Macau Group & MICE Coach Charter' },
    duration: { zh: '8 小時（可選半日 4 小時）', en: '8 Hours (4h Available)' },
    vehicleType: { zh: '45 座豪華旅遊大巴', en: '45-Seater Luxury Coach' },
    // SAMPLE
    price: { zh: 'MOP / HKD 3,800 起', en: 'From MOP / HKD 3,800' },
    note: { zh: '含專業車長與車隊調度協調', en: 'Includes professional coach driver & dispatch' },
  },

  // === 2. 機場／碼頭／口岸專車接送 (SAMPLE) ===
  {
    id: 'transfer-airport',
    category: 'transfer',
    routeName: { zh: '澳門國際機場 ↔ 澳門半島 / 路氹 / 氹仔酒店', en: 'Macau International Airport ↔ Hotel' },
    duration: { zh: '單程（約 20–30 分鐘）', en: 'One-Way (~20–30 min)' },
    vehicleType: { zh: '豪華七人車（最多 6 人）', en: 'Luxury MPV (Up to 6 pax)' },
    // SAMPLE
    price: { zh: 'MOP / HKD 480 起', en: 'From MOP / HKD 480' },
    note: { zh: '免費舉牌接機與航班動態追蹤（延誤彈性等候）', en: 'Complimentary meet & greet + flight tracking' },
  },
  {
    id: 'transfer-ferry',
    category: 'transfer',
    routeName: { zh: '外港客運碼頭 / 氹仔客運碼頭 ↔ 市區酒店', en: 'Outer Harbour / Taipa Ferry Terminal ↔ Hotel' },
    duration: { zh: '單程（約 15–25 分鐘）', en: 'One-Way (~15–25 min)' },
    vehicleType: { zh: '豪華七人車（最多 6 人）', en: 'Luxury MPV (Up to 6 pax)' },
    // SAMPLE
    price: { zh: 'MOP / HKD 450 起', en: 'From MOP / HKD 450' },
    note: { zh: '下船即上車，無需排隊等候的士或接駁巴', en: 'Direct curbside pickup right outside arrival hall' },
  },
  {
    id: 'transfer-border-gate',
    category: 'transfer',
    routeName: { zh: '關閘口岸 ↔ 澳門半島 / 路氹度假酒店', en: 'Border Gate (Gongbei) ↔ Macau Hotel' },
    duration: { zh: '單程（約 20–35 分鐘）', en: 'One-Way (~20–35 min)' },
    vehicleType: { zh: '豪華七人車（最多 6 人）', en: 'Luxury MPV (Up to 6 pax)' },
    // SAMPLE
    price: { zh: 'MOP / HKD 480 起', en: 'From MOP / HKD 480' },
    note: { zh: '司機引導至指定上客點，省時省力', en: 'Guided pickup at designated convenient zone' },
  },
  {
    id: 'transfer-hengqin',
    category: 'transfer',
    routeName: { zh: '橫琴口岸（澳門口岸區）↔ 路氹 / 澳門市區', en: 'Hengqin Port (Macau Side) ↔ Macau Hotel' },
    duration: { zh: '單程（約 15–30 分鐘）', en: 'One-Way (~15–30 min)' },
    vehicleType: { zh: '豪華七人車（最多 6 人）', en: 'Luxury MPV (Up to 6 pax)' },
    // SAMPLE
    price: { zh: 'MOP / HKD 460 起', en: 'From MOP / HKD 460' },
    note: { zh: '往返橫琴長隆或琴澳商務區最便捷之選', en: 'Fastest link to Cotai resorts & Hengqin business district' },
  },
  {
    id: 'transfer-hzmb',
    category: 'transfer',
    routeName: { zh: '港珠澳大橋澳門口岸 ↔ 澳門各區酒店', en: 'HZMB Macau Port ↔ Macau Hotels' },
    duration: { zh: '單程（約 20–35 分鐘）', en: 'One-Way (~20–35 min)' },
    vehicleType: { zh: '豪華七人車 / 12 座小巴', en: 'Luxury MPV / 12-Seater Minibus' },
    // SAMPLE
    price: { zh: 'MOP / HKD 500 起', en: 'From MOP / HKD 500' },
    note: { zh: '接駁金巴旅客或團體，輕鬆載運大型行李', en: 'Ideal connection for HZMB shuttle passengers with luggage' },
  },

  // === 3. 港澳／粵澳跨境兩地牌包車 (SAMPLE) ===
  {
    id: 'cb-hk-airport',
    category: 'cross-border',
    routeName: { zh: '澳門 ↔ 香港國際機場（經港珠澳大橋）', en: 'Macau ↔ Hong Kong International Airport (via HZMB)' },
    duration: { zh: '單程（約 75 分鐘）', en: 'One-Way (~75 min)' },
    vehicleType: { zh: '港澳兩地牌豪華七人車', en: 'HK–Macau Dual-Plate Luxury MPV' },
    // SAMPLE
    price: { zh: 'HKD 2,200 起', en: 'From HKD 2,200' },
    note: { zh: '點對點直達離境／抵港大堂，輕鬆銜接國際航班', en: 'Door-to-door terminal service for international flights' },
  },
  {
    id: 'cb-hk-city',
    category: 'cross-border',
    routeName: { zh: '澳門 ↔ 香港市區（九龍／港島／尖沙咀／中環）', en: 'Macau ↔ Hong Kong City (Kowloon / HK Island)' },
    duration: { zh: '單程（約 90–105 分鐘）', en: 'One-Way (~90–105 min)' },
    vehicleType: { zh: '港澳兩地牌豪華七人車', en: 'HK–Macau Dual-Plate Luxury MPV' },
    // SAMPLE
    price: { zh: 'HKD 2,500 起', en: 'From HKD 2,500' },
    note: { zh: '可安排往返同日包車或香港多點商務拜訪', en: 'Same-day round trips & multi-stop business charters available' },
  },
  {
    id: 'cb-zhuhai-chimelong',
    category: 'cross-border',
    routeName: { zh: '澳門 ↔ 珠海市區 / 橫琴長隆度假區', en: 'Macau ↔ Zhuhai City / Hengqin Chimelong' },
    duration: { zh: '單程（約 30–50 分鐘）', en: 'One-Way (~30–50 min)' },
    vehicleType: { zh: '粵澳兩地牌豪華七人車', en: 'GD–Macau Dual-Plate Luxury MPV' },
    // SAMPLE
    price: { zh: 'MOP / HKD 1,280 起', en: 'From MOP / HKD 1,280' },
    note: { zh: '親子家庭直達長隆海洋王國／飛船樂園酒店', en: 'Direct hotel-to-park transfer for Chimelong resorts' },
  },
  {
    id: 'cb-guangzhou',
    category: 'cross-border',
    routeName: { zh: '澳門 ↔ 廣州市區 / 廣州白雲國際機場', en: 'Macau ↔ Guangzhou City / Baiyun Airport' },
    duration: { zh: '單程（約 2–2.5 小時）', en: 'One-Way (~2–2.5 hrs)' },
    vehicleType: { zh: '粵澳兩地牌豪華七人車', en: 'GD–Macau Dual-Plate Luxury MPV' },
    // SAMPLE
    price: { zh: 'MOP / HKD 2,680 起', en: 'From MOP / HKD 2,680' },
    note: { zh: '商務展覽（如廣交會）及家庭長途首選', en: 'Popular for Canton Fair executives & comfortable long trips' },
  },
  {
    id: 'cb-shenzhen',
    category: 'cross-border',
    routeName: { zh: '澳門 ↔ 深圳市區 / 深圳寶安國際機場', en: 'Macau ↔ Shenzhen City / Bao’an Airport' },
    duration: { zh: '單程（約 2–2.5 小時）', en: 'One-Way (~2–2.5 hrs)' },
    vehicleType: { zh: '粵澳兩地牌豪華七人車', en: 'GD–Macau Dual-Plate Luxury MPV' },
    // SAMPLE
    price: { zh: 'MOP / HKD 2,880 起', en: 'From MOP / HKD 2,880' },
    note: { zh: '經深中通道／港珠澳大橋彈性路線安排', en: 'Flexible routing for fast corporate connections' },
  },
];

/** 商務 VIP 接待與企業用車方案 */
export const vipPackages: VipPackage[] = [
  {
    id: 'vip-executive',
    title: { zh: '高管商務與貴賓專屬接待', en: 'Executive & VIP Chauffeur Reception' },
    subtitle: {
      zh: '配屬經驗豐富、儀容端莊且熟諳中英語的禮賓司機，全程低調守時。',
      en: 'Discreet, punctual bilingual chauffeurs tailored for visiting executives and VIP guests.',
    },
    highlights: [
      { zh: '支援機場 VIP 通道／酒店正門專屬候車', en: 'VIP terminal & luxury hotel porte-cochère staging' },
      { zh: 'Mercedes-Benz S-Class / V-Class / Alphard 指定配車', en: 'Guaranteed S-Class, V-Class, or Alphard allocation' },
      { zh: '車內備有瓶裝水、Wi-Fi 及手機充電線', en: 'Complimentary Wi-Fi, bottled water & charging kits' },
    ],
    recommendedFor: { zh: '企業高層、外賓接待、私人銀行客戶', en: 'C-suite executives, international delegates & private clients' },
    inquiryRouteName: { zh: '商務 VIP 專屬接待用車方案', en: 'Executive & VIP Chauffeur Reception' },
  },
  {
    id: 'vip-mice',
    title: { zh: '大型會展（MICE）與多車隊調度', en: 'MICE Conferences & Multi-Vehicle Dispatch' },
    subtitle: {
      zh: '專人對接行程表，統籌多台七人車、中巴及 45 座旅遊大巴同步接駁。',
      en: 'Dedicated operations coordinator managing multi-vehicle fleets for conferences and summits.',
    },
    highlights: [
      { zh: '提供現場調度聯絡專員，即時應對行程微調', en: 'On-site dispatch coordinator for live schedule adjustments' },
      { zh: '統一車身接機舉牌與賓客名單核對服務', en: 'Branded welcome signage & guest manifest tracking' },
      { zh: '可開具澳門正規商業發票及企業月結方案', en: 'Official Macau corporate invoicing & account billing' },
    ],
    recommendedFor: { zh: '國際會議、企業年會、路演活動、婚宴賓客', en: 'Summits, corporate annual dinners, roadshows & weddings' },
    inquiryRouteName: { zh: '企業會展（MICE）多車隊接駁方案', en: 'MICE Conference & Multi-Vehicle Shuttle' },
  },
  {
    id: 'vip-multiday',
    title: { zh: '粵港澳多日跨境定製包車', en: 'Multi-Day Greater Bay Area Custom Charter' },
    subtitle: {
      zh: '跨越多個城市考察、商務拜訪或高端家庭假期，一對一專屬行程規劃。',
      en: 'Bespoke multi-day itineraries connecting Macau, Hong Kong, Zhuhai, Guangzhou, and Shenzhen.',
    },
    highlights: [
      { zh: '依行程跨城無縫銜接本地與兩地牌專車', en: 'Seamless coordination across local and dual-plate vehicles' },
      { zh: '單一客服窗口全程跟進，支援即時通訊協調', en: 'Single concierge contact via WhatsApp / WeChat throughout' },
      { zh: '彈性加時與備用車輛保障，行程零憂慮', en: 'Flexible overtime & backup vehicle assurance' },
    ],
    recommendedFor: { zh: '大灣區商務考察團、多日豪華家庭假期', en: 'GBA business delegations & multi-day private holidays' },
    inquiryRouteName: { zh: '粵港澳多日跨境定製包車方案', en: 'Multi-Day GBA Custom Charter' },
  },
];

/** 費用包含與不包含說明 */
export const feePolicy = {
  included: [
    { zh: '專屬車輛使用費與專業司機服務費', en: 'Private vehicle usage & professional chauffeur service' },
    { zh: '行程內正常燃油費及車輛基本商業保險', en: 'Fuel costs during itinerary & standard commercial insurance' },
    { zh: '車內瓶裝飲用水、Wi-Fi（視車型）及基礎充電設備', en: 'Bottled water, onboard Wi-Fi (select models) & charging cables' },
    { zh: '澳門本地接送免費舉牌接待與航班狀態追蹤', en: 'Complimentary meet-and-greet signage & flight tracking for Macau arrivals' },
  ] as LocalizedText[],
  excluded: [
    { zh: '逾時等候或超時用車費（按確認報價單之每小時費率計算）', en: 'Overtime usage or extended waiting fees (per confirmed hourly rate)' },
    { zh: '跨境橋費、高速公路路費、隧道費及特定停車場泊車費', en: 'Cross-border bridge tolls, highway/tunnel tolls & paid parking fees' },
    { zh: '夜間服務附加費（通常為 22:00 – 07:00，視確認報價單為準）', en: 'Late-night surcharge (typically 22:00 – 07:00, per confirmed quote)' },
    { zh: '景點門票、餐飲、個人消費、導遊費及司機小費（隨意非強制）', en: 'Attraction tickets, meals, licensed tour guide fees & optional gratuities' },
  ] as LocalizedText[],
};
