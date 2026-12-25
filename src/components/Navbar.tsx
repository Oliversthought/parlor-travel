import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/fleet', label: t.nav.fleet },
    { to: '/routes', label: t.nav.routes },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <BrandLogo onClick={() => setMobileOpen(false)} />

        {/* Center: 5 Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#F0F9FF] text-[#0284C7] font-semibold'
                    : 'text-[#475569] hover:bg-slate-50 hover:text-[#0F172A]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Language Capsule Toggle & Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          {/* Pill Language Switcher: 繁 / EN */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center rounded-full border border-slate-200 bg-[#F8FAFC] p-1 shadow-2xs"
          >
            <button
              id="lang-btn-zh"
              type="button"
              onClick={() => setLang('zh')}
              aria-pressed={lang === 'zh'}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                lang === 'zh'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              繁
            </button>
            <button
              id="lang-btn-en"
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0F172A] transition-colors hover:bg-slate-50 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white lg:hidden animate-fade-up">
          <nav className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F0F9FF] text-[#0284C7] font-semibold'
                      : 'text-[#0F172A] hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-[#0284C7] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1]"
              >
                {t.nav.quickInquiry}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
