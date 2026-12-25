import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': t.meta.homeTitle,
      '/fleet': t.meta.fleetTitle,
      '/routes': t.meta.routesTitle,
      '/about': t.meta.aboutTitle,
      '/contact': t.meta.contactTitle,
    };
    document.title = titles[pathname] ?? t.meta.homeTitle;
  }, [pathname, t.meta]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
