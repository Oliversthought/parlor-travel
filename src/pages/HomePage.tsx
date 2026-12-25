import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  Languages,
  Luggage,
  MapPinned,
  Plane,
  ReceiptText,
  Sparkles,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { fleetVehicles } from '../data/fleet';
import { homeFeaturedRoutes } from '../data/routes';
import { assetUrl } from '../utils/assetUrl';

const serviceIconMap = {
  local: Compass,
  transfer: Plane,
  'cross-border': ArrowLeftRight,
  vip: Briefcase,
};

const whyIcons = [MapPinned, Sparkles, ReceiptText, Languages];

export function HomePage() {
  const { t, pick } = useLanguage();
  const featuredFleet = fleetVehicles.filter((v) => v.featured);

  return (
    <div className="animate-fade-up">
      {/* 1. Hero Visual Banner */}
      <section className="relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img
            src={assetUrl('/images/hero-macau.jpg')}
            alt="Macau coastal skyline and Sai Van Bridge under clear blue sky"
            className="h-full w-full object-cover object-center"
          />
          {/* Luminous coastal gradient overlay for crisp text legibility without darkening the sky */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/80 via-[#0C4A6E]/55 to-[#0284C7]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/50 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wider text-amber-300 uppercase">
              {t.home.heroKicker}
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.15]">
              {t.home.heroTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-sky-50/95 sm:text-lg">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                id="hero-cta-fleet"
                to="/fleet"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-sky-900/25 transition-all duration-200 hover:bg-[#0369A1] hover:-translate-y-0.5"
              >
                <span>{t.home.heroCtaFleet}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                id="hero-cta-routes"
                to="/routes"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/95 px-7 py-3.5 text-base font-semibold text-[#0F172A] shadow-sm transition-all duration-200 hover:bg-white hover:-translate-y-0.5"
              >
                <span>{t.home.heroCtaRoutes}</span>
              </Link>
            </div>
          </div>

          {/* Subtle Trust Strip */}
          <div className="mt-14 grid grid-cols-1 gap-3 rounded-2xl border border-white/20 bg-white/12 p-4 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
            {t.home.heroTrustBar.map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-white">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Four Core Services */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
              {t.home.servicesEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              {t.home.servicesTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              {t.home.servicesSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.servicesCards.map((service) => {
              const Icon = serviceIconMap[service.id];
              return (
                <Link
                  key={service.id}
                  to={`/routes?tab=${service.id}`}
                  className="card-elevated group flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#0284C7] transition-colors group-hover:bg-[#0284C7] group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                        {service.highlight}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {service.desc}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7]">
                    <span>{t.home.heroCtaRoutes}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Fleet Preview (3 Models) */}
      <section className="bg-[#F8FAFC] py-16 sm:py-22 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
                {t.home.fleetEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {t.home.fleetTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {t.home.fleetSubtitle}
              </p>
            </div>
            <Link
              to="/fleet"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-sky-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#0284C7] transition-colors hover:bg-[#F0F9FF]"
            >
              <span>{t.home.fleetViewAll}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {featuredFleet.map((vehicle) => (
              <article
                key={vehicle.id}
                className="card-elevated flex flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={assetUrl(vehicle.image)}
                    alt={pick(vehicle.imageAlt)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0284C7] shadow-xs backdrop-blur-xs">
                    {pick(vehicle.tierLabel)}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-lg font-bold text-[#0F172A]">{pick(vehicle.name)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {pick(vehicle.shortDesc)}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#F8FAFC] p-3 text-xs font-semibold text-[#0F172A]">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-[#0284C7]" />
                        <span>
                          {vehicle.maxPassengers} {t.home.passengersUnit}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Luggage className="h-4 w-4 text-[#0284C7]" />
                        <span>
                          {vehicle.maxLuggage} {t.home.luggageUnit}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <span className="block text-[11px] font-medium text-slate-400">
                        {t.home.sampleTag}
                      </span>
                      <span className="text-base font-bold text-[#0284C7]">
                        {pick(vehicle.sampleFromPrice)}
                      </span>
                    </div>
                    <Link
                      to={`/contact?vehicle=${encodeURIComponent(vehicle.id)}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0369A1]"
                    >
                      <span>{t.home.inquireVehicle}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Popular Routes & Sample Pricing Preview */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
                {t.home.routesEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {t.home.routesTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {t.home.routesSubtitle}
              </p>
            </div>
            <Link
              to="/routes"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-sky-200 bg-[#F0F9FF] px-5 py-2.5 text-sm font-semibold text-[#0284C7] transition-colors hover:bg-sky-100"
            >
              <span>{t.home.routesViewAll}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeFeaturedRoutes.map((route) => (
              <article
                key={route.id}
                className="card-elevated flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F0F9FF] px-3 py-1 text-xs font-semibold text-[#0284C7]">
                      {pick(route.badge)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#475569]">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {pick(route.duration)}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold leading-snug text-[#0F172A]">
                    {pick(route.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {pick(route.subtitle)}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-amber-600">{t.home.sampleTag}</span>
                    <span className="text-lg font-extrabold text-[#0F172A]">
                      {pick(route.samplePrice)}
                    </span>
                  </div>
                  <Link
                    to={`/contact?route=${encodeURIComponent(pick(route.inquiryRouteName))}&service=${route.categoryId}`}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#0284C7] ring-1 ring-slate-200/80 transition-colors hover:bg-[#0284C7] hover:text-white hover:ring-[#0284C7]"
                  >
                    <span>{t.routes.inquireRouteBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Parlor Travel */}
      <section className="bg-[#F0F9FF] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
              {t.home.whyEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              {t.home.whyTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              {t.home.whySubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.whyItems.map((item, idx) => {
              const Icon = whyIcons[idx] ?? Sparkles;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs"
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

      {/* 6. Bottom CTA Banner */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0284C7] to-[#0369A1] px-6 py-12 text-white shadow-xl shadow-sky-900/15 sm:px-12 sm:py-16">
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {t.home.ctaTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-sky-100">
                  {t.home.ctaSubtitle}
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#0284C7] shadow-sm transition-all hover:bg-sky-50"
                >
                  <span>{t.home.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/routes"
                  className="inline-flex items-center justify-center rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  {t.home.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
