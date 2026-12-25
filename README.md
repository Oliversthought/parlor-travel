# 柏麗旅遊｜Parlor Travel 澳門專業包車官方網站

本專案為澳門「柏麗旅遊（Parlor Travel）」打造之現代多頁式繁中／英文雙語官方網站，採用 **React + Vite + TypeScript + Tailwind CSS + React Router + Lucide React** 開發。

---

## 快速啟動指令

```bash
npm install
npm run dev      # 啟動本機開發預覽
npm run build    # 檢查 TypeScript 型別並產出正式建置檔 (dist/)
npm run preview  # 預覽正式建置結果
```

---

## 商業資料與素材替換指南

所有商業資料皆已集中存放於 `src/data/`，無須深入修改元件排版即可快速更新網站內容：

### 1. 替換公司 Logo
- **導覽列與頁尾 Logo**：開啟 `src/components/BrandLogo.tsx`，將內建的 `<svg>` 替換為您的圖片檔案（建議放於 `public/images/logo.png` 或 `public/images/logo.svg`）。
- **瀏覽器分頁圖示（Favicon）**：直接覆蓋 `public/favicon.svg` 或於 `index.html` 修改 `<link rel="icon" ...>`。

### 2. 替換車隊實拍圖與視覺圖片
- 所有圖片集中存放於 `public/images/`，建議維持 **16:10 橫式高畫質比例**（首頁橫幅為 **16:9**）：
  - `public/images/hero-macau.jpg` — 首頁澳門海景／城市橫幅圖
  - `public/images/about-macau.jpg` — 關於我們頁面配圖
  - `public/images/fleet-alphard.jpg` — Toyota Alphard 豪華七人車
  - `public/images/fleet-vclass.jpg` — Mercedes-Benz V-Class 商務 MPV
  - `public/images/fleet-crossborder.jpg` — 港澳／粵澳兩地牌豪華七人車
  - `public/images/fleet-sedan.jpg` — Mercedes-Benz S-Class 尊貴房車
  - `public/images/fleet-hiace.jpg` — Toyota Hiace 12 座商務小巴
  - `public/images/fleet-coach.jpg` — 45 座豪華旅遊大巴
- 如需新增車型或調整圖片檔名、座位數、行李數與設施標籤，請編輯 **`src/data/fleet.ts`**。

### 3. 更新熱門路線與參考價目表數據
- 開啟 **`src/data/routes.ts`**：
  - `homeFeaturedRoutes`：首頁顯示的 4 條精選人氣路線與起價
  - `localSightseeingItineraries`：澳門本地包車觀光 3 條經典示範行程與景點順序
  - `pricingRows`：本地包車、機場／碼頭／口岸接送與港澳／粵澳跨境參考價目表（原始範例皆附 `// SAMPLE` 註解）
  - `vipPackages`：商務 VIP 接待與企業會展用車方案
  - `feePolicy`：費用包含與不包含條款

### 4. 修改公司聯絡資訊、WeChat ID 與旅遊局准照編號
- 開啟 **`src/data/siteConfig.ts`**，將 `[請填入...]` 佔位符替換為真實資料：
  - `credentials`：成立年份、澳門旅遊局准照編號、跨境營運資質、商用保險摘要
  - `contact`：電話、WhatsApp 顯示號碼、WeChat ID、電郵、服務時間、公司地址
  - **啟用 WhatsApp 一鍵預填詢價**：在 `siteConfig.contact.whatsappNumberRaw` 填入純數字國際號碼（例如 `'85361234567'`），聯絡表單中的「透過 WhatsApp 預填詢價」按鈕即可直接帶入客戶填寫內容開啟 WhatsApp 對話。

### 5. 修改雙語文案與串接表單收件服務
- **全站繁體中文／English 文案**：集中於 **`src/data/translations.ts`**。
- **表單收件通知串接**：於 **`src/pages/ContactPage.tsx`** 的 `handleSubmit` 函式內已預留完整註解，可直接串接 **Formspree**、**EmailJS** 或貴公司後端 API。
