import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  feePolicy,
  localSightseeingItineraries,
  pricingRows,
  routeTabs,
  vipPackages,
} from '../data/routes';
import type { RouteCategoryId } from '../data/types';

const validTabs: RouteCategoryId[] = ['local', 'transfer', 'cross-border', 'vip'];

export function RoutesPage() {
  const { t, pick } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab') as RouteCategoryId | null;
  const [activeTab, setActiveTab] = useState<RouteCategoryId>(
    tabParam && validTabs.includes(tabParam) ? tabParam : 'local',
  );
  const [feeExpanded, setFeeExpanded] = useState(true);

  useEffect(() => {
    if (tabParam && validTabs.includes(tabParam) && tabParam !== activeTab) {
      setActiveTab(tabParam);
    }
  }, [tabParam, activeTab]);

  const handleTabChange = (tab: RouteCategoryId) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  const activeRows =
    activeTab === 'vip' ? [] : pricingRows.filter((row) => row.category === activeTab);

  return (
    <div className="animate-fade-up">
      {/* Page Header & Category Switcher */}
      <section className="border-b border-slate-100 bg-gradient-to-b from-[#F0F9FF] to-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
              {t.routes.eyebrow}
            </p>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              {t.routes.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              {t.routes.subtitle}
            </p>
          </div>

          {/* 4 Service Category Tabs */}
          <div
            role="tablist"
            aria-label="Route Service Categories"
            className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
          >
            {routeTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`routes-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={`rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all duration-150 sm:rounded-full sm:px-5 sm:py-2.5 sm:text-center cursor-pointer ${
                    isActive
                      ? 'bg-[#0284C7] text-white shadow-sm shadow-sky-600/20'
                      : 'border border-slate-200 bg-white text-[#475569] hover:border-sky-300 hover:text-[#0284C7]'
                  }`}
                >
                  <span className="hidden sm:inline">{pick(tab.label)}</span>
                  <span className="sm:hidden">{pick(tab.shortLabel)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Prominent Sample Price Disclaimer Banner */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 px-5 py-4 text-sm text-amber-950">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
            <div>
              <span className="font-bold">{t.routes.disclaimerTitle}：</span>
              <span className="text-amber-900/90">{t.routes.disclaimerText}</span>
            </div>
          </div>

          {/* Tab 1 Extra: 3 Classic Sightseeing Itinerary Cards */}
          {activeTab === 'local' && (
            <div>
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold text-[#0F172A]">{t.routes.itinerariesTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {t.routes.itinerariesSubtitle}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {localSightseeingItineraries.map((itinerary) => (
                  <article
                    key={itinerary.id}
                    className="card-elevated flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                          {pick(itinerary.tag)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0284C7]">
                          <Clock className="h-3.5 w-3.5" />
                          {pick(itinerary.duration)}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-bold text-[#0F172A]">
                        {pick(itinerary.title)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {pick(itinerary.summary)}
                      </p>

                      {/* Ordered Stops */}
                      <div className="mt-5">
                        <p className="text-xs font-bold tracking-wide text-[#0F172A]">
                          {t.routes.stopsLabel}
                        </p>
                        <ol className="mt-2.5 space-y-2">
                          {itinerary.stops.map((stop, idx) => (
                            <li
                              key={stop.en}
                              className="flex items-center gap-2.5 text-sm text-[#475569]"
                            >
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F0F9FF] text-[11px] font-bold text-[#0284C7]">
                                {idx + 1}
                              </span>
                              <span>{pick(stop)}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <p className="text-xs text-[#475569]">
                        <span className="font-semibold text-[#0F172A]">
                          {t.routes.recommendedVehicleLabel}：
                        </span>
                        {pick(itinerary.recommendedVehicle)}
                      </p>
                      <p className="mt-1.5 text-sm font-bold text-[#0284C7]">
                        {pick(itinerary.samplePrice)}
                      </p>
                      <Link
                        to={`/contact?route=${encodeURIComponent(pick(itinerary.inquiryRouteName))}&service=local`}
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1]"
                      >
                        <span>{t.routes.inquireRouteBtn}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Pricing Table (Desktop) + Card Stack (Mobile) for local / transfer / cross-border */}
          {activeTab !== 'vip' && (
            <div>
              <h2 className="text-2xl font-bold text-[#0F172A]">{t.routes.tableTitle}</h2>

              {/* Desktop Table */}
              <div className="mt-5 hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-bold tracking-wide text-[#0F172A]">
                      <th className="px-5 py-4">{t.routes.tableHeaders.route}</th>
                      <th className="px-5 py-4">{t.routes.tableHeaders.duration}</th>
                      <th className="px-5 py-4">{t.routes.tableHeaders.vehicle}</th>
                      <th className="px-5 py-4">{t.routes.tableHeaders.price}</th>
                      <th className="px-5 py-4">{t.routes.tableHeaders.note}</th>
                      <th className="px-5 py-4 text-right">{t.routes.tableHeaders.action}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeRows.map((row) => (
                      <tr
                        key={row.id}
                        className="transition-colors hover:bg-[#F0F9FF]/50"
                      >
                        <td className="px-5 py-4 font-semibold text-[#0F172A]">
                          {pick(row.routeName)}
                        </td>
                        <td className="px-5 py-4 text-[#475569] whitespace-nowrap">
                          {pick(row.duration)}
                        </td>
                        <td className="px-5 py-4 text-[#475569]">{pick(row.vehicleType)}</td>
                        <td className="px-5 py-4 font-bold text-[#0284C7] whitespace-nowrap">
                          {pick(row.price)}
                        </td>
                        <td className="px-5 py-4 text-xs leading-relaxed text-[#475569]">
                          {pick(row.note)}
                        </td>
                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <Link
                            to={`/contact?route=${encodeURIComponent(pick(row.routeName))}&service=${row.category}`}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#F0F9FF] px-3.5 py-2 text-xs font-semibold text-[#0284C7] transition-colors hover:bg-[#0284C7] hover:text-white"
                          >
                            <span>{t.routes.inquireRouteBtn}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View (< md) */}
              <div className="mt-5 space-y-4 md:hidden">
                {activeRows.map((row) => (
                  <article
                    key={row.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-bold leading-snug text-[#0F172A]">
                        {pick(row.routeName)}
                      </h3>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#475569]">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2.5 py-1">
                        <Clock className="h-3.5 w-3.5 text-[#0284C7]" />
                        {pick(row.duration)}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2.5 py-1">
                        <MapPin className="h-3.5 w-3.5 text-[#0284C7]" />
                        {pick(row.vehicleType)}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#475569]">{pick(row.note)}</p>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                      <span className="text-base font-extrabold text-[#0284C7]">
                        {pick(row.price)}
                      </span>
                      <Link
                        to={`/contact?route=${encodeURIComponent(pick(row.routeName))}&service=${row.category}`}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0369A1]"
                      >
                        <span>{t.routes.inquireRouteBtn}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Business VIP & Corporate Custom Solutions */}
          {activeTab === 'vip' && (
            <div>
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold text-[#0F172A]">{t.routes.vipTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {t.routes.vipSubtitle}
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {vipPackages.map((pkg) => (
                  <article
                    key={pkg.id}
                    className="card-elevated flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-[#0F172A]">{pick(pkg.title)}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                        {pick(pkg.subtitle)}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {pkg.highlights.map((h) => (
                          <li key={h.en} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                            <span>{pick(h)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <p className="text-xs text-[#475569]">
                        <span className="font-semibold text-[#0F172A]">
                          {t.routes.vipRecommendedFor}：
                        </span>
                        {pick(pkg.recommendedFor)}
                      </p>
                      <Link
                        to={`/contact?route=${encodeURIComponent(pick(pkg.inquiryRouteName))}&service=vip`}
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1]"
                      >
                        <span>{t.routes.vipInquireBtn}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Fee Included / Excluded Collapsible Section */}
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold text-[#0F172A]">{t.routes.feeTitle}</h2>
                <p className="mt-1 text-sm text-[#475569]">{t.routes.feeSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setFeeExpanded((prev) => !prev)}
                aria-expanded={feeExpanded}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-sky-300 hover:text-[#0284C7] cursor-pointer"
              >
                <span>{feeExpanded ? t.routes.feeToggleCollapse : t.routes.feeToggleExpand}</span>
                {feeExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>

            {feeExpanded && (
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-sky-100 bg-white p-5">
                  <h3 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
                    <CheckCircle2 className="h-5 w-5 text-[#0284C7]" />
                    <span>{t.routes.feeIncludedTitle}</span>
                  </h3>
                  <ul className="mt-3.5 space-y-2.5 text-sm text-[#475569]">
                    {feePolicy.included.map((item) => (
                      <li key={item.en} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7]" />
                        <span>{pick(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-100 bg-white p-5">
                  <h3 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
                    <XCircle className="h-5 w-5 text-[#F59E0B]" />
                    <span>{t.routes.feeExcludedTitle}</span>
                  </h3>
                  <ul className="mt-3.5 space-y-2.5 text-sm text-[#475569]">
                    {feePolicy.excluded.map((item) => (
                      <li key={item.en} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                        <span>{pick(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
