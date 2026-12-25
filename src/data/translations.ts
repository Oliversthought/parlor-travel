import type { Language } from './types';

export interface TranslationDictionary {
  meta: {
    homeTitle: string;
    fleetTitle: string;
    routesTitle: string;
    aboutTitle: string;
    contactTitle: string;
  };
  nav: {
    home: string;
    fleet: string;
    routes: string;
    about: string;
    contact: string;
    quickInquiry: string;
    menuOpen: string;
    menuClose: string;
  };
  footer: {
    brandIntro: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    licenseLabel: string;
    services: {
      local: string;
      transfer: string;
      crossBorder: string;
      vip: string;
    };
  };
  home: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCtaFleet: string;
    heroCtaRoutes: string;
    heroTrustBar: string[];
    servicesEyebrow: string;
    servicesTitle: string;
    servicesSubtitle: string;
    servicesCards: {
      id: 'local' | 'transfer' | 'cross-border' | 'vip';
      title: string;
      desc: string;
      highlight: string;
    }[];
    fleetEyebrow: string;
    fleetTitle: string;
    fleetSubtitle: string;
    fleetViewAll: string;
    passengersUnit: string;
    luggageUnit: string;
    inquireVehicle: string;
    routesEyebrow: string;
    routesTitle: string;
    routesSubtitle: string;
    routesViewAll: string;
    sampleTag: string;
    whyEyebrow: string;
    whyTitle: string;
    whySubtitle: string;
    whyItems: {
      title: string;
      desc: string;
    }[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  fleet: {
    eyebrow: string;
    title: string;
    subtitle: string;
    passengersLabel: string;
    luggageLabel: string;
    amenitiesLabel: string;
    suitableForLabel: string;
    inquireButton: string;
    sampleFromNote: string;
    emptyState: string;
    tipsTitle: string;
    tipsItems: string[];
  };
  routes: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimerTitle: string;
    disclaimerText: string;
    itinerariesTitle: string;
    itinerariesSubtitle: string;
    stopsLabel: string;
    recommendedVehicleLabel: string;
    inquireRouteBtn: string;
    tableTitle: string;
    tableHeaders: {
      route: string;
      duration: string;
      vehicle: string;
      price: string;
      note: string;
      action: string;
    };
    vipTitle: string;
    vipSubtitle: string;
    vipRecommendedFor: string;
    vipInquireBtn: string;
    feeTitle: string;
    feeSubtitle: string;
    feeIncludedTitle: string;
    feeExcludedTitle: string;
    feeToggleExpand: string;
    feeToggleCollapse: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyEyebrow: string;
    storyTitle: string;
    storyParagraphs: string[];
    storyImageCaption: string;
    valuesEyebrow: string;
    valuesTitle: string;
    values: {
      title: string;
      desc: string;
    }[];
    coverageEyebrow: string;
    coverageTitle: string;
    coverageSubtitle: string;
    credentialsEyebrow: string;
    credentialsTitle: string;
    credentialsSubtitle: string;
    credentialLabels: {
      founded: string;
      mgto: string;
      crossBorder: string;
      insurance: string;
    };
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prefillNotice: string;
    clearPrefill: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      contactMethod: string;
      contactPlaceholder: string;
      serviceType: string;
      date: string;
      time: string;
      passengers: string;
      luggage: string;
      vehicle: string;
      vehicleAny: string;
      routeNotes: string;
      routeNotesPlaceholder: string;
    };
    serviceOptions: {
      local: string;
      transfer: string;
      crossBorder: string;
      vip: string;
    };
    submitButton: string;
    whatsappButton: string;
    whatsappMissingNotice: string;
    validation: {
      nameRequired: string;
      contactRequired: string;
      dateRequired: string;
      passengersInvalid: string;
    };
    success: {
      title: string;
      subtitle: string;
      summaryLabel: string;
      sendAnother: string;
    };
    infoTitle: string;
    infoSubtitle: string;
    infoLabels: {
      phone: string;
      whatsapp: string;
      wechat: string;
      email: string;
      hours: string;
      address: string;
    };
    copyWechat: string;
    copiedWechat: string;
    mapCardTitle: string;
    mapCardSubtitle: string;
    mapBadge: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  zh: {
    meta: {
      homeTitle: '柏麗旅遊 Parlor Travel | 澳門專業包車、口岸接送與港澳粵澳跨境專車',
      fleetTitle: '車隊介紹 | 柏麗旅遊 Parlor Travel 澳門包車',
      routesTitle: '熱門路線與價目表 | 柏麗旅遊 Parlor Travel 澳門包車',
      aboutTitle: '關於我們 | 柏麗旅遊 Parlor Travel 澳門包車',
      contactTitle: '聯絡我們與線上詢價 | 柏麗旅遊 Parlor Travel 澳門包車',
    },
    nav: {
      home: '首頁',
      fleet: '車隊介紹',
      routes: '熱門路線與價目',
      about: '關於我們',
      contact: '聯絡我們',
      quickInquiry: '立即詢價',
      menuOpen: '開啟導覽選單',
      menuClose: '關閉導覽選單',
    },
    footer: {
      brandIntro:
        '扎根澳門的專業旅遊包車品牌，提供澳門本地觀光、機場碼頭口岸專車接送、港澳及粵澳跨境兩地牌專車與商務 VIP 接待，陪您以輕鬆優雅的步伐探索澳門與大灣區。',
      quickLinksTitle: '網站導覽',
      servicesTitle: '四大核心服務',
      contactTitle: '聯絡與資質',
      licenseLabel: '澳門旅遊局准照編號',
      services: {
        local: '澳門本地包車觀光',
        transfer: '機場／碼頭／口岸接送',
        crossBorder: '港澳／粵澳跨境包車',
        vip: '商務 VIP 與企業用車',
      },
    },
    home: {
      heroKicker: '澳門在地專業包車 · 港澳粵澳兩地牌直達',
      heroTitle: '輕鬆暢遊澳門與大灣區，每一程都從容自在',
      heroSubtitle:
        '柏麗旅遊（Parlor Travel）提供澳門本地半日／全日觀光包車、機場碼頭及各大口岸專車接送、港澳粵澳跨境兩地牌專車與商務 VIP 接待，以潔淨車隊與透明收費伴您無憂出行。',
      heroCtaFleet: '瀏覽車隊',
      heroCtaRoutes: '查看路線與價目',
      heroTrustBar: [
        '澳門本地專業司機團隊',
        '豪華七人車至 45 座大巴齊全',
        '繁體中文 / English 雙語接待',
        '預先報價・透明無隱藏收費',
      ],
      servicesEyebrow: '核心服務',
      servicesTitle: '四大專業用車方案，貼合每種出行需要',
      servicesSubtitle:
        '無論是家庭觀光度假、口岸無縫接駁，還是跨境商務接待，我們皆為您安排最合適的車型與路線。',
      servicesCards: [
        {
          id: 'local',
          title: '澳門本地包車觀光',
          desc: '半日 4 小時或全日 8 小時彈性包車，輕鬆走訪世遺歷史城區、官也街、路氹城及路環海島秘境。',
          highlight: '半日 / 全日彈性客製',
        },
        {
          id: 'transfer',
          title: '機場・碼頭・口岸專車接送',
          desc: '覆蓋澳門國際機場、外港與氹仔碼頭、關閘、橫琴口岸及港珠澳大橋澳門口岸，專人舉牌省時直達。',
          highlight: '航班追蹤・點對點直達',
        },
        {
          id: 'cross-border',
          title: '港澳／粵澳跨境兩地牌包車',
          desc: '合規兩地牌豪華七人車直達香港機場、香港市區、珠海、橫琴長隆、廣州及深圳，免轉乘搬運行李。',
          highlight: '港珠澳大橋直通車',
        },
        {
          id: 'vip',
          title: '商務 VIP 接待與企業用車',
          desc: '提供高管專車、大型會展（MICE）多車隊調度、企業路演與多日定製包車，展現專業款待規格。',
          highlight: '禮賓司機・企業發票',
        },
      ],
      fleetEyebrow: '精選車隊',
      fleetTitle: '潔淨舒適的現代車隊，陪您安心啟程',
      fleetSubtitle:
        '全線車輛定期保養清潔，配備寬敞座椅與貼心車內設施，滿足雙人商務、親子家庭到團體旅遊的不同規模。',
      fleetViewAll: '查看全部車隊',
      passengersUnit: '位乘客',
      luggageUnit: '件 28 吋行李',
      inquireVehicle: '查詢此車型',
      routesEyebrow: '熱門路線與參考價',
      routesTitle: '人氣旅遊路線與跨境接送一覽',
      routesSubtitle:
        '以下為最受旅客歡迎的澳門包車與跨境方案參考起價，點擊即可查看完整價目表或即時詢價。',
      routesViewAll: '查看完整價目表',
      sampleTag: '參考起價',
      whyEyebrow: '為何選擇柏麗旅遊',
      whyTitle: '用心做好每一段路程的細節',
      whySubtitle:
        '從行前路線建議、準時上門接載到舒適安全的駕乘體驗，讓您把時間留給澳門最美的風景與相聚時刻。',
      whyItems: [
        {
          title: '在地熟悉路況',
          desc: '資深澳門車長熟悉各區單行道、世遺景點上落點與口岸高峰時段，為您節省寶貴旅遊時間。',
        },
        {
          title: '舒適整潔車況',
          desc: '每趟出車前嚴格進行車廂清潔與安全檢查，空調涼爽無異味，並常備瓶裝水與充電線。',
        },
        {
          title: '收費透明清晰',
          desc: '出發前清楚列明報價與包含項目，橋費、泊車或夜間附加費事先說明，杜絕臨時坐地起價。',
        },
        {
          title: '雙語彈性接待',
          desc: '支援廣東話、普通話及英語溝通，行程節奏與景點停留時間皆可按當日需要彈性微調。',
        },
      ],
      ctaTitle: '準備好展開您的澳門舒適專車之旅了嗎？',
      ctaSubtitle:
        '告訴我們您的出發日期、乘客人數與想去的地方，柏麗旅遊客服團隊將儘快為您送上清晰報價與車型建議。',
      ctaPrimary: '立即線上詢價',
      ctaSecondary: '先看看路線價目',
    },
    fleet: {
      eyebrow: '全線車隊展示',
      title: '精選舒適車隊，滿足各種人數與行李需求',
      subtitle:
        '從尊貴商務房車、人氣 Toyota Alphard 豪華七人車、港澳粵澳兩地牌專車，到 12 座小巴與 45 座旅遊大巴，每一輛車均定期維護、乾淨如新。',
      passengersLabel: '最多乘客',
      luggageLabel: '行李空間',
      amenitiesLabel: '車內貼心設施',
      suitableForLabel: '適用服務',
      inquireButton: '查詢此車型',
      sampleFromNote: '參考價',
      emptyState: '此分類暫無車型資料，請切換其他分類或直接聯絡我們安排專屬配車。',
      tipsTitle: '行李容量與座位安排溫馨提示',
      tipsItems: [
        '標準行李計算以 28 吋行李箱為基準；如攜帶特大行李箱（30 吋以上）、嬰兒手推車、輪椅或高爾夫球袋，建議提早告知並考慮升級較大車型（如 V-Class 或 12 座 Hiace 小巴），以確保乘車舒適度。',
        '根據澳門交通法例，所有乘客（包括嬰幼兒）均須計入核載人數；如需兒童安全座椅，請於詢價備註中註明小朋友年齡，我們將預先為您安排。',
        '港澳及粵澳跨境行程受兩地口岸通關規定所限，實際可載客數與行李空間以最終確認配車為準。',
      ],
    },
    routes: {
      eyebrow: '路線規劃與參考價目',
      title: '熱門包車路線與透明參考價目表',
      subtitle:
        '依服務類型快速瀏覽澳門本地觀光建議路線、口岸點對點接送、港澳粵澳跨境包車與企業 VIP 接待方案。',
      disclaimerTitle: '參考價格說明',
      disclaimerText:
        '以上均為參考價格，實際報價將視乎出發日期、節假日、乘客人數、車型及額外行程調整。',
      itinerariesTitle: '精選澳門觀光示範路線',
      itinerariesSubtitle:
        '所有路線皆可依您的喜好增減景點、調整停留時間或指定餐廳接送，輕鬆走出專屬節奏。',
      stopsLabel: '建議景點順序',
      recommendedVehicleLabel: '推薦車型',
      inquireRouteBtn: '查詢此路線',
      tableTitle: '詳細參考價目表（MOP / HKD）',
      tableHeaders: {
        route: '路線／方案',
        duration: '建議時長',
        vehicle: '適用車型',
        price: '參考價格 (MOP/HKD)',
        note: '備註說明',
        action: '預約查詢',
      },
      vipTitle: '商務 VIP 接待與企業專屬用車方案',
      vipSubtitle:
        '為商務貴賓、跨國團隊與大型會展活動度身訂造專業接待流程，提供專屬客服窗口與靈活車隊調度。',
      vipRecommendedFor: '適合對象',
      vipInquireBtn: '查詢此方案',
      feeTitle: '費用包含與不包含說明',
      feeSubtitle: '出發前將提供完整書面確認報價單，所有細項一目了然。',
      feeIncludedTitle: '費用已包含項目',
      feeExcludedTitle: '費用不包含項目（按實際需要另計）',
      feeToggleExpand: '展開詳細費用條款',
      feeToggleCollapse: '收合詳細費用條款',
    },
    about: {
      eyebrow: '認識柏麗旅遊',
      title: '以在地溫度與專業標準，款待每一位來到澳門的旅人',
      subtitle:
        '柏麗旅遊（Parlor Travel）立足澳門，專注於私人包車觀光、口岸專車接駁與大灣區跨境出行，致力將「舒適、準時、透明」化為每趟旅程的基本標準。',
      storyEyebrow: '品牌故事與服務理念',
      storyTitle: '讓移動本身，成為旅程中最放鬆的片刻',
      storyParagraphs: [
        '澳門雖小，卻交織著數百年中西文化古蹟、世界級海濱度假城、隱世路環漁村與四通八達的粵港澳口岸。然而對攜家帶眷、商務行程緊湊或攜帶大件行李的旅客而言，在悶熱天氣下排隊候車、頻繁轉乘或摸索陌生口岸，往往消耗了最寶貴的假期心情。',
        '柏麗旅遊（Parlor Travel）正是為了讓每一次出行都像走進明亮舒適的「客廳（Parlor）」般自在而誕生。我們堅持嚴選車況優良的豪華七人車、商務房車及旅遊巴士，配合熟悉澳門大街小巷與粵港澳通關流程的資深司機團隊，讓您上車即安心休息，下車即抵達風景。',
        '不論是初次來澳的家庭自由行、往返香港機場的兩地牌直通專車，還是高規格企業會展接待，我們都用同樣真誠親切的態度與清晰報價，陪您順暢完成每一程。',
      ],
      storyImageCaption: '澳門歷史城區與現代海岸風光，值得以最從容的步伐細細品味。',
      valuesEyebrow: '服務承諾與核心優勢',
      valuesTitle: '四大品質堅持，贏得旅客口碑信賴',
      values: [
        {
          title: '準時守信・行程零焦慮',
          desc: '司機提前到達上車點候命，機場與碼頭接送即時追蹤班次動態，無論早班機或晚間抵澳皆從容接應。',
        },
        {
          title: '明碼實價・溝通清晰',
          desc: '行前確認所有費用細節與等待政策，杜絕模糊收費與強迫購物，讓您每一分預算都花得放心。',
        },
        {
          title: '嚴選車況・潔淨安心',
          desc: '全車隊定期進行原廠規格保養與車廂消毒清潔，並配備齊全商用保險，守護您與家人的旅途安全。',
        },
        {
          title: '在地領路・雙語親切',
          desc: '司機與客服團隊熟諳廣東話、普通話及英語，樂於分享地道美食建議與避開人潮的小貼士。',
        },
      ],
      coverageEyebrow: '服務覆蓋範圍',
      coverageTitle: '立足澳門半島與離島，暢聯香港與大灣區',
      coverageSubtitle:
        '整合澳門本地車隊與港澳／粵澳合規兩地牌資源，實現酒店、機場、口岸與大灣區主要城市無縫銜接。',
      credentialsEyebrow: '公司資訊與合規資質',
      credentialsTitle: '合法合規營運，安心出行有保障',
      credentialsSubtitle:
        '以下欄位已預留為企業正式資質展示區，日後可直接在 `src/data/siteConfig.ts` 中填入貴公司真實編號。',
      credentialLabels: {
        founded: '成立年份',
        mgto: '澳門旅遊局准照編號',
        crossBorder: '跨境客運營運資質',
        insurance: '乘客責任保險保障',
      },
      ctaTitle: '想為下一次澳門或大灣區行程安排專車？',
      ctaSubtitle: '歡迎隨時與我們聯繫，免費取得專屬路線建議與透明報價。',
      ctaButton: '立即聯絡柏麗旅遊',
    },
    contact: {
      eyebrow: '聯絡我們與預約詢價',
      title: '填寫行程需求，快速取得專屬包車報價',
      subtitle:
        '無論您已有完整行程或仍想徵詢路線建議，歡迎透過下方表單或即時通訊聯絡我們，客服團隊將儘快與您確認車型與價格。',
      prefillNotice: '已為您自動帶入所選項目，您可繼續補充日期與人數：',
      clearPrefill: '清除預填',
      formTitle: '線上包車詢價表單',
      formSubtitle: '標示 * 為必填欄位，提交後我們將儘快透過您偏好的方式回覆報價。',
      fields: {
        name: '聯絡人姓名 *',
        namePlaceholder: '例如：陳先生 / Ms. Chan',
        contactMethod: '聯絡方式（電話／WhatsApp／微信／Email）*',
        contactPlaceholder: '例如：+853 6XXX XXXX / WeChat / Email',
        serviceType: '服務類型 *',
        date: '預計用車日期 *',
        time: '預計上車時間',
        passengers: '乘客人數 *',
        luggage: '大型行李件數（28 吋參考）',
        vehicle: '希望車型',
        vehicleAny: '由客服依人數與行李推薦最合適車型',
        routeNotes: '行程路線、上下車地點或備註',
        routeNotesPlaceholder:
          '請簡述上下車地點（如澳門機場、酒店名稱）、想去的景點、航班編號或是否需要兒童座椅等需求...',
      },
      serviceOptions: {
        local: '澳門本地包車觀光（半日／全日）',
        transfer: '機場／碼頭／口岸專車接送',
        crossBorder: '港澳／粵澳跨境兩地牌包車',
        vip: '商務 VIP 接待與企業用車',
      },
      submitButton: '送出詢價需求',
      whatsappButton: '透過 WhatsApp 預填詢價',
      whatsappMissingNotice:
        '提示：目前尚未在 siteConfig.ts 填入真實 WhatsApp 號碼，送出表單可先檢視前端示範成功狀態。',
      validation: {
        nameRequired: '請填寫聯絡人姓名',
        contactRequired: '請填寫至少一項聯絡方式（電話、WhatsApp、WeChat 或電郵）',
        dateRequired: '請選擇預計用車日期',
        passengersInvalid: '乘客人數請填寫 1 位或以上',
      },
      success: {
        title: '我們已收到您的包車詢價需求！',
        subtitle:
          '感謝聯絡柏麗旅遊（Parlor Travel）。此表單目前為前端示範提交狀態，日後串接 EmailJS / Formspree / 後端 API 後將即時寄送至客服信箱。',
        summaryLabel: '您的詢價摘要',
        sendAnother: '填寫另一筆詢價',
      },
      infoTitle: '直接聯絡柏麗旅遊',
      infoSubtitle: '歡迎致電、WhatsApp、WeChat 或電郵查詢，我們樂意以中文或英文為您服務。',
      infoLabels: {
        phone: '公司電話',
        whatsapp: 'WhatsApp 客服',
        wechat: 'WeChat 微信',
        email: '聯絡電郵',
        hours: '服務時間',
        address: '公司地址',
      },
      copyWechat: '一鍵複製',
      copiedWechat: '已複製',
      mapCardTitle: '澳門服務據點與全澳接載網絡',
      mapCardSubtitle:
        '車隊駐點覆蓋澳門半島、氹仔、路氹城各大度假酒店、澳門國際機場及全部海陸口岸，最快可按預約時間準時上門接載。',
      mapBadge: '澳門全境・即時調度',
    },
  },

  en: {
    meta: {
      homeTitle: 'Parlor Travel 柏麗旅遊 | Premier Macau Private Charter & Cross-Border Cars',
      fleetTitle: 'Our Fleet | Parlor Travel Macau Private Charter',
      routesTitle: 'Routes & Pricing | Parlor Travel Macau Private Charter',
      aboutTitle: 'About Us | Parlor Travel Macau Private Charter',
      contactTitle: 'Contact & Quote Inquiry | Parlor Travel Macau',
    },
    nav: {
      home: 'Home',
      fleet: 'Fleet',
      routes: 'Routes & Pricing',
      about: 'About',
      contact: 'Contact',
      quickInquiry: 'Get a Quote',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    footer: {
      brandIntro:
        'A trusted Macau private charter specialist offering local sightseeing tours, airport & port transfers, licensed HK/GD dual-plate cross-border cars, and executive VIP hospitality across Macau and the Greater Bay Area.',
      quickLinksTitle: 'Quick Links',
      servicesTitle: 'Core Services',
      contactTitle: 'Contact & Licensing',
      licenseLabel: 'MGTO Travel License No.',
      services: {
        local: 'Macau Local Sightseeing',
        transfer: 'Airport, Ferry & Port Transfers',
        crossBorder: 'HK & Guangdong Cross-Border',
        vip: 'Business VIP & Corporate',
      },
    },
    home: {
      heroKicker: 'Macau Local Charter · HK & GBA Dual-Plate Direct',
      heroTitle: 'Travel Macau & the Greater Bay Area in Effortless Comfort',
      heroSubtitle:
        'Parlor Travel delivers spotless private vehicles and seasoned local chauffeurs for Macau half-day & full-day tours, airport & port transfers, Hong Kong / Guangdong cross-border trips, and VIP corporate hospitality.',
      heroCtaFleet: 'Explore Fleet',
      heroCtaRoutes: 'Routes & Pricing',
      heroTrustBar: [
        'Experienced Local Macau Chauffeurs',
        'Luxury MPVs to 45-Seater Coaches',
        'Bilingual Chinese & English Support',
        'Upfront & Transparent Quotations',
      ],
      servicesEyebrow: 'Our Core Services',
      servicesTitle: 'Four Tailored Charter Services for Every Journey',
      servicesSubtitle:
        'From relaxed family sightseeing and seamless border pickups to cross-border executive travel, we match every itinerary with the right vehicle.',
      servicesCards: [
        {
          id: 'local',
          title: 'Macau Local Sightseeing',
          desc: 'Flexible 4-hour half-day or 8-hour full-day private charters covering UNESCO heritage sites, Taipa Village, Cotai resorts, and Coloane.',
          highlight: 'Half-Day / Full-Day Custom',
        },
        {
          id: 'transfer',
          title: 'Airport, Ferry & Port Transfers',
          desc: 'Reliable point-to-point pickups at Macau Airport, Outer Harbour & Taipa Ferry Terminals, Border Gate, Hengqin Port, and HZMB Macau Port.',
          highlight: 'Flight Tracking & Meet-Greet',
        },
        {
          id: 'cross-border',
          title: 'HK / Guangdong Cross-Border',
          desc: 'Licensed dual-plate luxury MPVs connecting Macau directly with Hong Kong City, HKIA, Zhuhai, Chimelong Hengqin, Guangzhou, and Shenzhen.',
          highlight: 'Direct via HZMB Bridge',
        },
        {
          id: 'vip',
          title: 'Business VIP & Corporate Fleet',
          desc: 'Executive sedans, multi-vehicle MICE conference shuttles, corporate roadshows, and multi-day GBA charters with dedicated dispatch.',
          highlight: 'Concierge Chauffeur & Invoicing',
        },
      ],
      fleetEyebrow: 'Featured Fleet',
      fleetTitle: 'Bright, Spotless & Modern Vehicles Ready to Roll',
      fleetSubtitle:
        'Every vehicle is thoroughly cleaned, inspected, and outfitted with thoughtful comforts—from solo executives to extended families and tour groups.',
      fleetViewAll: 'View Full Fleet',
      passengersUnit: 'passengers',
      luggageUnit: '× 28" bags',
      inquireVehicle: 'Inquire Vehicle',
      routesEyebrow: 'Popular Routes & Rates',
      routesTitle: 'Most Requested Macau & Cross-Border Routes',
      routesSubtitle:
        'Preview our most popular charter routes with sample starting rates. Explore the full pricing sheet or request a customized quote anytime.',
      routesViewAll: 'View Full Pricing',
      sampleTag: 'Sample From',
      whyEyebrow: 'Why Parlor Travel',
      whyTitle: 'Hospitality Crafted Around Every Mile',
      whySubtitle:
        'We take care of traffic, border crossings, and parking—so you can focus entirely on enjoying Macau’s sights, dining, and business meetings.',
      whyItems: [
        {
          title: 'Local Route Mastery',
          desc: 'Our Macau chauffeurs know heritage drop-off points, resort driveways, and border peak hours inside out to save you valuable time.',
        },
        {
          title: 'Immaculate Vehicles',
          desc: 'Cleaned and inspected before every trip, featuring cool air-conditioning, fresh bottled water, and convenient charging cables.',
        },
        {
          title: 'Transparent Pricing',
          desc: 'Clear upfront quotes detailing inclusions and any tolls, parking, or late-night fees in advance—never any hidden surprises.',
        },
        {
          title: 'Bilingual Flexibility',
          desc: 'Friendly Cantonese, Mandarin, and English communication with flexible pace adjustments to match your day.',
        },
      ],
      ctaTitle: 'Ready to Plan Your Private Macau Journey?',
      ctaSubtitle:
        'Share your travel date, party size, and destination ideas. Our team will promptly reply with vehicle recommendations and a transparent quote.',
      ctaPrimary: 'Request a Quote',
      ctaSecondary: 'Browse Routes & Rates',
    },
    fleet: {
      eyebrow: 'Complete Vehicle Lineup',
      title: 'Choose the Ideal Vehicle for Your Party & Luggage',
      subtitle:
        'From flagship executive sedans and Toyota Alphard luxury MPVs to dual-plate cross-border cruisers, 12-seater minibuses, and 45-seater touring coaches.',
      passengersLabel: 'Max Guests',
      luggageLabel: 'Luggage Capacity',
      amenitiesLabel: 'Onboard Amenities',
      suitableForLabel: 'Best For',
      inquireButton: 'Inquire This Vehicle',
      sampleFromNote: 'Sample Rate',
      emptyState: 'No vehicles match this category. Try another filter or contact us for custom arrangements.',
      tipsTitle: 'Helpful Notes on Luggage & Seating Capacity',
      tipsItems: [
        'Luggage figures are based on standard 28-inch suitcases. If traveling with oversized 30"+ trunks, strollers, wheelchairs, or golf bags, please let us know early—we recommend upgrading to a Mercedes V-Class or 12-seater Toyota Hiace for optimal comfort.',
        'Under Macau traffic regulations, every passenger (including infants and children) counts toward the seat limit. Need a child safety seat? Simply note your child’s age in your inquiry and we will prepare it in advance.',
        'For Hong Kong and Guangdong cross-border charters, final guest and luggage limits follow cross-border transport regulations and confirmed vehicle assignment.',
      ],
    },
    routes: {
      eyebrow: 'Itineraries & Sample Rates',
      title: 'Popular Charter Routes & Transparent Pricing Guide',
      subtitle:
        'Switch between service categories to explore classic Macau sightseeing routes, port transfers, HK/GD cross-border rates, and corporate VIP solutions.',
      disclaimerTitle: 'Sample Pricing Notice',
      disclaimerText:
        'All prices listed above are for reference only. Final quotations vary based on travel date, public holidays, passenger count, vehicle class, and custom itinerary stops.',
      itinerariesTitle: 'Curated Macau Sightseeing Itineraries',
      itinerariesSubtitle:
        'Every suggested route can be freely personalized—add favorite restaurants, adjust stop durations, or start from any hotel or port.',
      stopsLabel: 'Suggested Stop Sequence',
      recommendedVehicleLabel: 'Recommended Vehicle',
      inquireRouteBtn: 'Inquire This Route',
      tableTitle: 'Reference Rate Table (MOP / HKD)',
      tableHeaders: {
        route: 'Route / Package',
        duration: 'Est. Duration',
        vehicle: 'Vehicle Class',
        price: 'Reference Price (MOP/HKD)',
        note: 'Remarks',
        action: 'Inquiry',
      },
      vipTitle: 'Business VIP Hospitality & Corporate Charter Solutions',
      vipSubtitle:
        'Tailored ground transportation for executive guests, international delegations, and large-scale MICE conferences with dedicated fleet dispatch.',
      vipRecommendedFor: 'Ideal For',
      vipInquireBtn: 'Inquire Package',
      feeTitle: 'What’s Included & Excluded',
      feeSubtitle: 'Every confirmed booking includes a written quotation clearly stating all terms.',
      feeIncludedTitle: 'Included in Charter Rate',
      feeExcludedTitle: 'Not Included (Billed as Applicable)',
      feeToggleExpand: 'Show Fee Details',
      feeToggleCollapse: 'Hide Fee Details',
    },
    about: {
      eyebrow: 'About Parlor Travel',
      title: 'Local Macau Hospitality Meets Modern Chauffeur Standards',
      subtitle:
        'Based in Macau, Parlor Travel specializes in private sightseeing charters, seamless airport & port transfers, and Greater Bay Area cross-border travel built on comfort, punctuality, and clarity.',
      storyEyebrow: 'Our Story & Philosophy',
      storyTitle: 'Turning Every Ride Into the Calmest Part of Your Trip',
      storyParagraphs: [
        'Macau packs centuries of UNESCO heritage, glamorous Cotai resorts, tranquil Coloane seaside lanes, and busy cross-border gateways into one vibrant city. Yet for families, senior travelers, or tight business schedules, queueing for taxis in the sun or hauling luggage between port shuttles can quickly drain the joy out of a trip.',
        'Parlor Travel was created to make ground travel feel as relaxed and welcoming as stepping into a bright private parlor. We pair immaculately maintained luxury MPVs, executive sedans, and coaches with seasoned local chauffeurs who know Macau’s streets and cross-border procedures inside out.',
        'Whether you are exploring Macau for the first time, heading straight to Hong Kong International Airport via the HZMB bridge, or coordinating a corporate summit, we bring the same warm service and clear pricing to every kilometer.',
      ],
      storyImageCaption: 'Macau’s timeless pastel heritage and coastal breeze deserve an unhurried journey.',
      valuesEyebrow: 'Our Promise',
      valuesTitle: 'Four Commitments Behind Every Booking',
      values: [
        {
          title: 'Punctual & Dependable',
          desc: 'Chauffeurs stage ahead of schedule with live flight and ferry monitoring, ensuring smooth pickups day or night.',
        },
        {
          title: 'Honest, Clear Pricing',
          desc: 'Written quotations outline every detail upfront—zero hidden fees and zero forced shopping stops.',
        },
        {
          title: 'Spotless, Insured Fleet',
          desc: 'Routine manufacturer-grade maintenance, fresh cabin sanitization, and commercial passenger insurance keep every ride worry-free.',
        },
        {
          title: 'Warm Bilingual Guidance',
          desc: 'Fluent Cantonese, Mandarin, and English support with insider local dining tips and flexible itinerary adjustments.',
        },
      ],
      coverageEyebrow: 'Service Coverage',
      coverageTitle: 'Across All of Macau, Hong Kong & the Greater Bay Area',
      coverageSubtitle:
        'Combining our local Macau fleet with licensed HK–Macau and GD–Macau dual-plate vehicles for door-to-door regional connectivity.',
      credentialsEyebrow: 'Company Credentials & Compliance',
      credentialsTitle: 'Licensed Operations for Complete Peace of Mind',
      credentialsSubtitle:
        'Placeholder fields below are ready for official registration numbers—update them centrally in `src/data/siteConfig.ts`.',
      credentialLabels: {
        founded: 'Year Established',
        mgto: 'Macau MGTO License No.',
        crossBorder: 'Cross-Border Permit',
        insurance: 'Commercial Insurance',
      },
      ctaTitle: 'Planning an Upcoming Macau or Cross-Border Trip?',
      ctaSubtitle: 'Reach out anytime for complimentary route planning and a transparent quote.',
      ctaButton: 'Contact Parlor Travel',
    },
    contact: {
      eyebrow: 'Contact & Online Inquiry',
      title: 'Tell Us Your Plans for a Fast, Transparent Quote',
      subtitle:
        'Have a fixed itinerary or still shaping your Macau trip? Send your details below or message us directly—our bilingual team will reply promptly.',
      prefillNotice: 'Pre-filled from your selection—add your date & party size to complete:',
      clearPrefill: 'Clear selection',
      formTitle: 'Charter Inquiry Form',
      formSubtitle: 'Fields marked * are required. We will respond via your preferred contact channel.',
      fields: {
        name: 'Your Name *',
        namePlaceholder: 'e.g. Alex Chan',
        contactMethod: 'Contact (Phone / WhatsApp / Email) *',
        contactPlaceholder: 'e.g. +853 6XXX XXXX / WeChat / Email',
        serviceType: 'Service Type *',
        date: 'Preferred Travel Date *',
        time: 'Preferred Pickup Time',
        passengers: 'Number of Passengers *',
        luggage: 'Large Suitcases (28" ref.)',
        vehicle: 'Preferred Vehicle',
        vehicleAny: 'Let us recommend the best vehicle for your group',
        routeNotes: 'Route, Pickup / Drop-off & Special Requests',
        routeNotesPlaceholder:
          'Share pickup/drop-off locations (hotel, airport, port), places you’d like to visit, flight number, or child seat requests...',
      },
      serviceOptions: {
        local: 'Macau Local Sightseeing (Half-Day / Full-Day)',
        transfer: 'Airport / Ferry / Port Private Transfer',
        crossBorder: 'Hong Kong / Guangdong Cross-Border Charter',
        vip: 'Business VIP & Corporate Hospitality',
      },
      submitButton: 'Submit Charter Inquiry',
      whatsappButton: 'Send Pre-Filled via WhatsApp',
      whatsappMissingNotice:
        'Note: Configure a real WhatsApp number in siteConfig.ts to launch direct WhatsApp messages. Submitting the form demonstrates the instant confirmation flow.',
      validation: {
        nameRequired: 'Please enter your name.',
        contactRequired: 'Please provide at least one contact method (Phone, WhatsApp, WeChat, or Email).',
        dateRequired: 'Please select your preferred travel date.',
        passengersInvalid: 'Please enter at least 1 passenger.',
      },
      success: {
        title: 'Thank You! Your Charter Inquiry Has Been Received',
        subtitle:
          'We appreciate your interest in Parlor Travel. This form currently runs in frontend demo mode—connect EmailJS, Formspree, or a backend endpoint to receive live submissions.',
        summaryLabel: 'Inquiry Summary',
        sendAnother: 'Submit Another Inquiry',
      },
      infoTitle: 'Direct Contact Channels',
      infoSubtitle: 'Reach us by phone, WhatsApp, WeChat, or email—bilingual Chinese & English support.',
      infoLabels: {
        phone: 'Phone',
        whatsapp: 'WhatsApp',
        wechat: 'WeChat ID',
        email: 'Email',
        hours: 'Service Hours',
        address: 'Office Address',
      },
      copyWechat: 'Copy ID',
      copiedWechat: 'Copied',
      mapCardTitle: 'Macau Service Hub & Territory-Wide Coverage',
      mapCardSubtitle:
        'Our dispatch covers Macau Peninsula, Taipa, Cotai resorts, Macau International Airport, and all sea & land border checkpoints for punctual pickups.',
      mapBadge: 'All-Macau Dispatch',
    },
  },
};
