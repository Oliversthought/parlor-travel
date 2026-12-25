import type { LocalizedText } from './types';

/**
 * 柏麗旅遊 Parlor Travel — 全站商業資料與聯絡方式集中設定檔
 * Centralized business & contact configuration.
 * 日後只需修改此檔案內的佔位符，即可同步更新頁尾、關於我們及聯絡頁面的所有資訊。
 */
export const siteConfig = {
  brand: {
    zhName: '柏麗旅遊',
    enName: 'Parlor Travel',
    tagline: {
      zh: '澳門專業包車與港澳粵澳跨境專車服務',
      en: 'Premier Macau Private Charter & Cross-Border Chauffeur Service',
    } as LocalizedText,
    copyright: '© 2026 Parlor Travel 柏麗旅遊. All rights reserved.',
  },

  /**
   * 合規資質與旅遊局准照佔位符
   * Replace with official Macau license & company registration details.
   */
  credentials: {
    foundedYear: {
      zh: '[請填入成立年份，例如：2018 年]',
      en: '[Insert Founding Year, e.g. 2018]',
    } as LocalizedText,
    mgtoLicense: {
      zh: '[請填入旅遊局准照編號]',
      en: '[Insert MGTO License No.]',
    } as LocalizedText,
    crossBorderPermit: {
      zh: '[請填入港澳／粵澳跨境客運營運資質編號]',
      en: '[Insert Cross-Border Transport Permit No.]',
    } as LocalizedText,
    commercialInsurance: {
      zh: '[請填入商用乘客責任保險說明／保單摘要]',
      en: '[Insert Commercial Passenger Liability Insurance Info]',
    } as LocalizedText,
  },

  /**
   * 聯絡方式佔位符
   * Replace placeholders below with real phone, WhatsApp, WeChat, email, and address.
   */
  contact: {
    phone: {
      zh: '[請填入公司電話，例如：+853 28XX XXXX]',
      en: '[Insert Phone, e.g. +853 28XX XXXX]',
    } as LocalizedText,
    whatsappDisplay: {
      zh: '[請填入 WhatsApp 號碼，例如：+853 6XXX XXXX]',
      en: '[Insert WhatsApp, e.g. +853 6XXX XXXX]',
    } as LocalizedText,
    /**
     * 填入純數字國際區碼電話（例如 '85361234567'）即可啟用表單一鍵轉跳 WhatsApp 預填訊息
     * Set digits-only WhatsApp number (e.g. '85361234567') to enable direct WhatsApp prefill links.
     */
    whatsappNumberRaw: '',
    wechatId: '[請填入 WeChat ID]',
    email: '[請填入聯絡電郵，例如：booking@parlortravel.mo]',
    serviceHours: {
      zh: '[請填入服務時間，例如：每日 08:00 – 22:00（24 小時預約專車接送）]',
      en: '[Insert Service Hours, e.g. Daily 08:00 – 22:00 (24/7 Pre-Booked Transfers)]',
    } as LocalizedText,
    address: {
      zh: '[請填入澳門公司地址，例如：澳門半島／氹仔 XX 大馬路 XX 號 XX 大廈 X 樓 X 室]',
      en: '[Insert Macau Office Address, e.g. Suite X, Floor X, XX Plaza, Macau]',
    } as LocalizedText,
    mapLabel: {
      zh: '澳門服務據點（覆蓋澳門半島、氹仔、路氹城及路環）',
      en: 'Macau Operations Hub (Serving Macau Peninsula, Taipa, Cotai & Coloane)',
    } as LocalizedText,
  },

  /** 服務覆蓋區域 */
  serviceAreas: [
    { zh: '澳門半島', en: 'Macau Peninsula' },
    { zh: '氹仔', en: 'Taipa' },
    { zh: '路氹城', en: 'Cotai Strip' },
    { zh: '路環', en: 'Coloane' },
    { zh: '橫琴新區', en: 'Hengqin' },
    { zh: '珠海', en: 'Zhuhai' },
    { zh: '香港及香港機場', en: 'Hong Kong & HKIA' },
    { zh: '大灣區主要城市（廣州／深圳等）', en: 'Greater Bay Area (Guangzhou / Shenzhen)' },
  ] as LocalizedText[],
};
