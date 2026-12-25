import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Clock,
  FileCheck2,
  Globe2,
  MapPin,
  ReceiptText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';
import { assetUrl } from '../utils/assetUrl';

const valueIcons = [Clock, ReceiptText, ShieldCheck, Globe2];

export function AboutPage() {
  const { t, pick } = useLanguage();

  const credentialCards = [
    {
      icon: Award,
      label: t.about.credentialLabels.founded,
      value: pick(siteConfig.credentials.foundedYear),
    },
    {
      icon: FileCheck2,
      label: t.about.credentialLabels.mgto,
      value: pick(siteConfig.credentials.mgtoLicense),
    },
    {
      icon: Globe2,
      label: t.about.credentialLabels.crossBorder,
      value: pick(siteConfig.credentials.crossBorderPermit),
    },
    {
      icon: ShieldCheck,
      label: t.about.credentialLabels.insurance,
      value: pick(siteConfig.credentials.commercialInsurance),
    },
  ];

  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="border-b border-slate-100 bg-gradient-to-b from-[#F0F9FF] to-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
              {t.about.eyebrow}
            </p>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              {t.about.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              {t.about.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story & Visual */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
                {t.about.storyEyebrow}
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {t.about.storyTitle}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-[#475569]">
                {t.about.storyParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 20)}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/5">
                <div className="aspect-[16/11] overflow-hidden bg-slate-100">
                  <img
                    src={assetUrl('/images/about-macau.jpg')}
                    alt="Bright historic Portuguese architecture in Macau under clear blue sky"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center gap-2.5 bg-[#F8FAFC] px-5 py-3.5 text-xs font-medium text-[#475569]">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <span>{t.about.storyImageCaption}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Service Promises / 4 Advantages */}
      <section className="border-y border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
              {t.about.valuesEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              {t.about.valuesTitle}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.values.map((item, idx) => {
              const Icon = valueIcons[idx] ?? ShieldCheck;
              return (
                <div
                  key={item.title}
                  className="card-elevated rounded-2xl border border-slate-200/70 bg-white p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#0284C7]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Coverage Visual Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-sky-100 bg-[#F0F9FF] p-8 sm:p-12">
            <div className="max-w-2xl">
              <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
                {t.about.coverageEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {t.about.coverageTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {t.about.coverageSubtitle}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {siteConfig.serviceAreas.map((area) => (
                <div
                  key={area.en}
                  className="flex items-center gap-2.5 rounded-xl border border-sky-100 bg-white px-4 py-3.5 text-sm font-semibold text-[#0F172A] shadow-2xs"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#0284C7]" />
                  <span>{pick(area)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Info & Compliance Credentials Placeholders */}
      <section className="border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
              {t.about.credentialsEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              {t.about.credentialsTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              {t.about.credentialsSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {credentialCards.map((cred) => {
              const Icon = cred.icon;
              return (
                <div
                  key={cred.label}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5 text-[#0284C7]">
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="text-xs font-bold tracking-wide uppercase">{cred.label}</span>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#0F172A]">{cred.value}</p>
                </div>
              );
            })}
          </div>

          {/* Compact CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#0369A1] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold">{t.about.ctaTitle}</h3>
              <p className="mt-1.5 text-sm text-sky-100">{t.about.ctaSubtitle}</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0284C7] transition-colors hover:bg-sky-50"
            >
              <span>{t.about.ctaButton}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
