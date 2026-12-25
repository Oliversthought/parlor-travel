import type { LocalizedText, Vehicle, VehicleCategory } from './types';

/**
 * 柏麗旅遊車隊資料集中管理檔
 * Centralized Fleet Catalog.
 *
 * 圖片替換指引：
 * 將實拍車型照片放入 `public/images/` 目錄（建議 16:10 橫式高畫質照片），
 * 再更新下方對應車型的 `image` 路徑即可。
 */
export const fleetCategories: { id: VehicleCategory; label: LocalizedText }[] = [
  { id: 'all', label: { zh: '全部車型', en: 'All Vehicles' } },
  { id: 'luxury-mpv', label: { zh: '豪華七人車', en: 'Luxury MPV' } },
  { id: 'business', label: { zh: '商務房車／MPV', en: 'Business' } },
  { id: 'minibus-coach', label: { zh: '中巴與旅遊巴', en: 'Minibus & Coach' } },
  { id: 'cross-border', label: { zh: '跨境兩地牌專車', en: 'Cross-Border' } },
];

export const fleetVehicles: Vehicle[] = [
  {
    id: 'toyota-alphard',
    category: 'luxury-mpv',
    featured: true,
    // 替換實拍圖請覆蓋 public/images/fleet-alphard.jpg
    image: '/images/fleet-alphard.jpg',
    imageAlt: {
      zh: 'Toyota Alphard 豪華七人車停泊於澳門陽光度假酒店車道',
      en: 'Pearl white Toyota Alphard luxury 7-seater MPV at a sunlit Macau resort driveway',
    },
    name: {
      zh: 'Toyota Alphard 豪華七人車',
      en: 'Toyota Alphard Executive MPV',
    },
    tierLabel: {
      zh: '人氣旗艦',
      en: 'Most Popular',
    },
    shortDesc: {
      zh: '寬敞獨立航空座椅搭配靜謐座艙，最受家庭旅客與高端觀光賓客青睞的澳門包車首選。',
      en: 'Plush captain seats and a whisper-quiet cabin—our signature choice for Macau family sightseeing and hotel transfers.',
    },
    maxPassengers: 6,
    maxLuggage: 4,
    luggageNote: {
      zh: '最多 4 件 28 吋行李',
      en: 'Up to 4 × 28" suitcases',
    },
    amenities: [
      { zh: '免費車載 Wi-Fi', en: 'Free Wi-Fi' },
      { zh: '冰涼瓶裝水', en: 'Bottled Water' },
      { zh: '多頭快速充電線', en: 'Fast Charging Cables' },
      { zh: '可預約兒童座椅', en: 'Child Seat on Request' },
    ],
    serviceTags: [
      { zh: '本地觀光', en: 'Local Sightseeing' },
      { zh: '口岸接送', en: 'Port Transfer' },
      { zh: '商務 VIP', en: 'Business VIP' },
    ],
    // SAMPLE price placeholder
    sampleFromPrice: {
      zh: 'MOP 480 起',
      en: 'From MOP 480',
    },
  },
  {
    id: 'mercedes-vclass',
    category: 'business',
    secondaryCategories: ['luxury-mpv'],
    featured: true,
    // 替換實拍圖請覆蓋 public/images/fleet-vclass.jpg
    image: '/images/fleet-vclass.jpg',
    imageAlt: {
      zh: 'Mercedes-Benz V-Class 商務豪華七人車停泊於現代酒店門廊',
      en: 'Silver Mercedes-Benz V-Class executive MPV parked outside a bright modern luxury hotel',
    },
    name: {
      zh: 'Mercedes-Benz V-Class 商務 MPV',
      en: 'Mercedes-Benz V-Class Business MPV',
    },
    tierLabel: {
      zh: '商務首選',
      en: 'Executive Choice',
    },
    shortDesc: {
      zh: '歐系沉穩商務美學與特大行李尾廂空間，適合企業高管團隊接待、路演及機場專車接送。',
      en: 'Refined European comfort with generous luggage space—ideal for corporate delegations, VIP roadshows, and airport pickups.',
    },
    maxPassengers: 6,
    maxLuggage: 5,
    luggageNote: {
      zh: '最多 5 件 28 吋行李',
      en: 'Up to 5 × 28" suitcases',
    },
    amenities: [
      { zh: '免費車載 Wi-Fi', en: 'Free Wi-Fi' },
      { zh: '冰涼瓶裝水', en: 'Bottled Water' },
      { zh: 'Type-C / 電源插座', en: 'USB-C & Power Outlet' },
      { zh: '商務真皮座椅', en: 'Leather Executive Seats' },
    ],
    serviceTags: [
      { zh: '商務 VIP', en: 'Business VIP' },
      { zh: '口岸接送', en: 'Port Transfer' },
      { zh: '本地觀光', en: 'Local Sightseeing' },
    ],
    // SAMPLE price placeholder
    sampleFromPrice: {
      zh: 'MOP 580 起',
      en: 'From MOP 580',
    },
  },
  {
    id: 'cross-border-mpv',
    category: 'cross-border',
    secondaryCategories: ['luxury-mpv'],
    featured: true,
    // 替換實拍圖請覆蓋 public/images/fleet-crossborder.jpg
    image: '/images/fleet-crossborder.jpg',
    imageAlt: {
      zh: '港澳粵澳兩地牌豪華七人車行駛於陽光燦爛的港珠澳大橋海面橋段',
      en: 'Pearl white cross-border luxury MPV cruising over the sunlit Hong Kong-Zhuhai-Macao Bridge',
    },
    name: {
      zh: '港澳／粵澳兩地牌豪華七人車',
      en: 'Dual-Plate Cross-Border Luxury MPV',
    },
    tierLabel: {
      zh: '免下車通關',
      en: 'Seamless Border',
    },
    shortDesc: {
      zh: '持有正規港澳／粵澳兩地牌照，專車點對點直達香港機場、香港市區、珠海、廣州及深圳。',
      en: 'Licensed dual-plate MPV offering seamless door-to-door cross-border travel between Macau, Hong Kong, Zhuhai, and GBA cities.',
    },
    maxPassengers: 6,
    maxLuggage: 4,
    luggageNote: {
      zh: '最多 4 件 28 吋行李',
      en: 'Up to 4 × 28" suitcases',
    },
    amenities: [
      { zh: '港澳／粵澳合規牌照', en: 'Licensed Dual-Plate' },
      { zh: '瓶裝水與紙巾', en: 'Bottled Water & Tissues' },
      { zh: '多接口充電線', en: 'Multi-Port Chargers' },
      { zh: '可預約兒童座椅', en: 'Child Seat on Request' },
    ],
    serviceTags: [
      { zh: '港澳跨境', en: 'Macau–HK Cross-Border' },
      { zh: '粵澳跨境', en: 'Macau–GD Cross-Border' },
      { zh: '機場直達', en: 'Airport Direct' },
    ],
    // SAMPLE price placeholder
    sampleFromPrice: {
      zh: 'MOP 1,280 起',
      en: 'From MOP 1,280',
    },
  },
  {
    id: 'mercedes-sclass',
    category: 'business',
    featured: false,
    // 替換實拍圖請覆蓋 public/images/fleet-sedan.jpg
    image: '/images/fleet-sedan.jpg',
    imageAlt: {
      zh: 'Mercedes-Benz S-Class 尊貴商務房車停泊於澳門五星級度假村大堂外',
      en: 'Silver Mercedes-Benz S-Class luxury sedan parked outside a five-star Macau resort lobby',
    },
    name: {
      zh: 'Mercedes-Benz S-Class 尊貴房車',
      en: 'Mercedes-Benz S-Class Executive Sedan',
    },
    tierLabel: {
      zh: '尊貴禮賓',
      en: 'VIP Prestige',
    },
    shortDesc: {
      zh: '專為重要貴賓、商務會議及私人行程而設的旗艦豪華房車，配以專業雙語禮賓司機。',
      en: 'Flagship luxury sedan tailored for executive guests, private itineraries, and discreet bilingual chauffeur hospitality.',
    },
    maxPassengers: 3,
    maxLuggage: 2,
    luggageNote: {
      zh: '最多 2 件 28 吋行李',
      en: 'Up to 2 × 28" suitcases',
    },
    amenities: [
      { zh: '免費車載 Wi-Fi', en: 'Free Wi-Fi' },
      { zh: '尊尚瓶裝水', en: 'Premium Bottled Water' },
      { zh: '商務充電裝備', en: 'Charging Kit' },
      { zh: '雙語禮賓司機', en: 'Bilingual Chauffeur' },
    ],
    serviceTags: [
      { zh: '商務 VIP', en: 'Business VIP' },
      { zh: '口岸接送', en: 'Port Transfer' },
    ],
    // SAMPLE price placeholder
    sampleFromPrice: {
      zh: 'MOP 780 起',
      en: 'From MOP 780',
    },
  },
  {
    id: 'toyota-hiace',
    category: 'minibus-coach',
    featured: false,
    // 替換實拍圖請覆蓋 public/images/fleet-hiace.jpg
    image: '/images/fleet-hiace.jpg',
    imageAlt: {
      zh: 'Toyota Hiace 十二座寬敞商務小巴停泊於澳門海濱林蔭大道',
      en: 'White Toyota Hiace 12-seater executive minibus parked along a sunny Macau coastal boulevard',
    },
    name: {
      zh: 'Toyota Hiace 寬敞商務小巴',
      en: 'Toyota Hiace Executive Minibus',
    },
    tierLabel: {
      zh: '親友小團',
      en: 'Small Group',
    },
    shortDesc: {
      zh: '高頂寬敞車廂可輕鬆容納大家庭、親友結伴或高爾夫球友同行，大型行李空間充裕。',
      en: 'High-roof cabin ideal for extended families, small tour groups, or golf trips with ample luggage capacity.',
    },
    maxPassengers: 11,
    maxLuggage: 8,
    luggageNote: {
      zh: '最多 8 件 28 吋行李',
      en: 'Up to 8 × 28" suitcases',
    },
    amenities: [
      { zh: '獨立冷氣出風口', en: 'Individual Air Vents' },
      { zh: '瓶裝水供應', en: 'Bottled Water' },
      { zh: 'USB 充電接口', en: 'USB Charging Ports' },
      { zh: '寬敞行李擺放區', en: 'Extra Luggage Space' },
    ],
    serviceTags: [
      { zh: '本地觀光', en: 'Local Sightseeing' },
      { zh: '口岸接送', en: 'Port Transfer' },
      { zh: '企業團隊', en: 'Corporate Team' },
    ],
    // SAMPLE price placeholder
    sampleFromPrice: {
      zh: 'MOP 680 起',
      en: 'From MOP 680',
    },
  },
  {
    id: 'luxury-coach',
    category: 'minibus-coach',
    featured: false,
    // 替換實拍圖請覆蓋 public/images/fleet-coach.jpg
    image: '/images/fleet-coach.jpg',
    imageAlt: {
      zh: '四十五座藍白現代豪華旅遊大巴停泊於陽光棕櫚海岸大道',
      en: 'Modern white and ocean-blue 45-seater luxury touring coach on a sunlit palm-lined coastal promenade',
    },
    name: {
      zh: '45 座豪華旅遊大巴',
      en: '45-Seater Luxury Touring Coach',
    },
    tierLabel: {
      zh: '會展團體',
      en: 'MICE & Groups',
    },
    shortDesc: {
      zh: '適合大型企業年會、會展接駁、婚禮賓客及學校機構包車，配備全景大窗與車載音響麥克風。',
      en: 'Built for corporate conferences, MICE shuttles, wedding guests, and tour groups with panoramic windows and PA system.',
    },
    maxPassengers: 45,
    maxLuggage: 40,
    luggageNote: {
      zh: '車底特大行李艙（約 40 件）',
      en: 'Underfloor bay (~40 suitcases)',
    },
    amenities: [
      { zh: '車載麥克風音響', en: 'PA System & Mic' },
      { zh: '全景寬敞景觀窗', en: 'Panoramic Windows' },
      { zh: '人體工學可調座椅', en: 'Reclining Comfort Seats' },
      { zh: '車隊統一調度支援', en: 'Dedicated Dispatch' },
    ],
    serviceTags: [
      { zh: '企業會展', en: 'MICE & Events' },
      { zh: '本地觀光', en: 'Group Tours' },
      { zh: '口岸接駁', en: 'Port Shuttle' },
    ],
    // SAMPLE price placeholder
    sampleFromPrice: {
      zh: 'MOP 1,600 起',
      en: 'From MOP 1,600',
    },
  },
];
