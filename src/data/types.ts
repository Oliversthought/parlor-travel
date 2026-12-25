export type Language = 'zh' | 'en';

export interface LocalizedText {
  zh: string;
  en: string;
}

export type VehicleCategory =
  | 'all'
  | 'luxury-mpv'
  | 'business'
  | 'minibus-coach'
  | 'cross-border';

export interface Vehicle {
  id: string;
  category: Exclude<VehicleCategory, 'all'>;
  /** Also supports cross-border service filtering when applicable */
  secondaryCategories?: Exclude<VehicleCategory, 'all'>[];
  featured?: boolean;
  /**
   * 車輛實拍圖路徑（放於 public/images/ 下即可自動讀取）
   * Replace with real fleet photos in `public/images/` while keeping 16:10 landscape framing.
   */
  image: string;
  imageAlt: LocalizedText;
  name: LocalizedText;
  tierLabel: LocalizedText;
  shortDesc: LocalizedText;
  maxPassengers: number;
  maxLuggage: number;
  luggageNote: LocalizedText;
  amenities: LocalizedText[];
  serviceTags: LocalizedText[];
  /** SAMPLE reference rate shown on preview cards */
  sampleFromPrice: LocalizedText;
}

export type RouteCategoryId = 'local' | 'transfer' | 'cross-border' | 'vip';

export interface SightseeingItinerary {
  id: string;
  title: LocalizedText;
  duration: LocalizedText;
  tag: LocalizedText;
  summary: LocalizedText;
  stops: LocalizedText[];
  recommendedVehicle: LocalizedText;
  /** SAMPLE reference starting price */
  samplePrice: LocalizedText;
  inquiryRouteName: LocalizedText;
}

export interface PriceRow {
  id: string;
  category: Exclude<RouteCategoryId, 'vip'>;
  routeName: LocalizedText;
  duration: LocalizedText;
  vehicleType: LocalizedText;
  /** SAMPLE price placeholder — replace with real MOP/HKD rates */
  price: LocalizedText;
  note: LocalizedText;
}

export interface VipPackage {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  highlights: LocalizedText[];
  recommendedFor: LocalizedText;
  inquiryRouteName: LocalizedText;
}

export interface FeaturedRoutePreview {
  id: string;
  categoryId: RouteCategoryId;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  duration: LocalizedText;
  /** SAMPLE starting price */
  samplePrice: LocalizedText;
  inquiryRouteName: LocalizedText;
}
