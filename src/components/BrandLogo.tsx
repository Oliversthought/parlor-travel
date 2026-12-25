import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

interface BrandLogoProps {
  onClick?: () => void;
  size?: 'sm' | 'md';
}

/**
 * 柏麗旅遊｜Parlor Travel 品牌標誌元件
 * 如日後需替換為圖片 Logo，只需將下方 SVG 換成 `<img src="/images/logo.png" ... />` 即可。
 */
export function BrandLogo({ onClick, size = 'md' }: BrandLogoProps) {
  const iconSize = size === 'sm' ? 'h-8 w-8 sm:h-9 sm:w-9' : 'h-8.5 w-8.5 sm:h-10 sm:w-10';

  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex shrink-0 items-center gap-2 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xl"
      aria-label={`${siteConfig.brand.zhName} ${siteConfig.brand.enName}`}
    >
      <span
        className={`${iconSize} flex shrink-0 items-center justify-center rounded-xl bg-[#0284C7] shadow-sm shadow-sky-600/20 transition-transform duration-200 group-hover:scale-[1.03] group-hover:bg-[#0369A1]`}
      >
        <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
          <path
            d="M8.5 24.5C12.2 17.8 17.4 13 24 11.5C21.5 16.5 22.5 20.5 27.5 22.5C29.2 23.2 30.6 24 31.5 24.5"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 28C13.5 25.5 20.5 25.5 26 27.5C28.5 28.4 30.2 28.4 31.5 28"
            stroke="#F59E0B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="27.5" cy="13" r="2.5" fill="#F59E0B" />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="flex items-center gap-1 sm:gap-1.5 whitespace-nowrap text-[13px] sm:text-base font-bold tracking-tight text-[#0F172A]">
          <span>{siteConfig.brand.zhName}</span>
          <span className="text-slate-300 font-normal" aria-hidden="true">
            |
          </span>
          <span className="font-semibold text-[#0284C7]">{siteConfig.brand.enName}</span>
        </span>
        <span className="text-[11px] font-medium tracking-wide text-[#475569] hidden sm:block">
          MACAU PRIVATE CHARTER
        </span>
      </span>
    </Link>
  );
}
