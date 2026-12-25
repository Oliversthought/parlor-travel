import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { t, pick } = useLanguage();

  const quickLinks = [
    { to: '/', label: t.nav.home },
    { to: '/fleet', label: t.nav.fleet },
    { to: '/routes', label: t.nav.routes },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const serviceLinks = [
    { to: '/routes?tab=local', label: t.footer.services.local },
    { to: '/routes?tab=transfer', label: t.footer.services.transfer },
    { to: '/routes?tab=cross-border', label: t.footer.services.crossBorder },
    { to: '/routes?tab=vip', label: t.footer.services.vip },
  ];

  return (
    <footer className="border-t border-slate-200/80 bg-[#F8FAFC] text-[#475569]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Intro */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="sm" />
            <p className="text-sm leading-relaxed text-[#475569] max-w-sm">
              {t.footer.brandIntro}
            </p>
            <div className="inline-flex items-start gap-2.5 rounded-xl border border-sky-100 bg-[#F0F9FF] px-3.5 py-2.5 text-xs text-[#0F172A]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
              <div>
                <span className="font-semibold text-[#0284C7]">{t.footer.licenseLabel}：</span>
                <span className="text-[#475569]">{pick(siteConfig.credentials.mgtoLicense)}</span>
              </div>
            </div>
          </div>

          {/* Column 2: 5 Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold tracking-wide text-[#0F172A]">
              {t.footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#475569] transition-colors hover:text-[#0284C7]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: 4 Core Services */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold tracking-wide text-[#0F172A]">
              {t.footer.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((service) => (
                <li key={service.to}>
                  <Link
                    to={service.to}
                    className="text-[#475569] transition-colors hover:text-[#0284C7]"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Placeholders */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold tracking-wide text-[#0F172A]">
              {t.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                <span>{pick(siteConfig.contact.phone)}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                <span className="break-all">{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                <span>{pick(siteConfig.contact.address)}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-[#475569] sm:flex-row">
          <p>{siteConfig.brand.copyright}</p>
          <p className="text-slate-400">
            {pick(siteConfig.brand.tagline)}
          </p>
        </div>
      </div>
    </footer>
  );
}
