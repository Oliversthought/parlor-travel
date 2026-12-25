import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info, Luggage, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { fleetCategories, fleetVehicles } from '../data/fleet';
import type { VehicleCategory } from '../data/types';
import { assetUrl } from '../utils/assetUrl';

export function FleetPage() {
  const { t, pick } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory>('all');

  const filteredVehicles = useMemo(() => {
    if (selectedCategory === 'all') return fleetVehicles;
    return fleetVehicles.filter(
      (v) =>
        v.category === selectedCategory ||
        (v.secondaryCategories && v.secondaryCategories.includes(selectedCategory)),
    );
  }, [selectedCategory]);

  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="border-b border-slate-100 bg-gradient-to-b from-[#F0F9FF] to-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
              {t.fleet.eyebrow}
            </p>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              {t.fleet.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              {t.fleet.subtitle}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Vehicle Category Filters"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {fleetCategories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`fleet-filter-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#0284C7] text-white shadow-sm shadow-sky-600/20'
                      : 'border border-slate-200 bg-white text-[#475569] hover:border-sky-300 hover:text-[#0284C7]'
                  }`}
                >
                  {pick(cat.label)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredVehicles.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-12 text-center text-[#475569]">
              {t.fleet.emptyState}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredVehicles.map((vehicle) => (
                <article
                  key={vehicle.id}
                  className="card-elevated flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white"
                >
                  {/* 16:10 Image Container */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={assetUrl(vehicle.image)}
                      alt={pick(vehicle.imageAlt)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0284C7] shadow-xs">
                      {pick(vehicle.tierLabel)}
                    </span>
                    <span className="absolute right-3.5 bottom-3.5 rounded-lg bg-[#0F172A]/75 px-2.5 py-1 text-xs font-semibold text-amber-300 backdrop-blur-xs">
                      {t.fleet.sampleFromNote} · {pick(vehicle.sampleFromPrice)}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="text-xl font-bold text-[#0F172A]">{pick(vehicle.name)}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {pick(vehicle.shortDesc)}
                      </p>

                      {/* Key Specs Icon Row */}
                      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0F9FF] text-[#0284C7]">
                            <Users className="h-4 w-4" />
                          </span>
                          <div>
                            <span className="block text-[11px] font-medium text-[#475569]">
                              {t.fleet.passengersLabel}
                            </span>
                            <span className="text-sm font-bold text-[#0F172A]">
                              {vehicle.maxPassengers} {t.home.passengersUnit}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0F9FF] text-[#0284C7]">
                            <Luggage className="h-4 w-4" />
                          </span>
                          <div>
                            <span className="block text-[11px] font-medium text-[#475569]">
                              {t.fleet.luggageLabel}
                            </span>
                            <span className="text-sm font-bold text-[#0F172A]">
                              {pick(vehicle.luggageNote)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Amenities */}
                      <div className="mt-5">
                        <p className="text-xs font-bold tracking-wide text-[#0F172A]">
                          {t.fleet.amenitiesLabel}
                        </p>
                        <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5">
                          {vehicle.amenities.map((amenity) => (
                            <li
                              key={amenity.en}
                              className="flex items-center gap-1.5 text-xs text-[#475569]"
                            >
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                              <span>{pick(amenity)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Suitable Service Tags */}
                      <div className="mt-5">
                        <p className="text-xs font-bold tracking-wide text-[#0F172A]">
                          {t.fleet.suitableForLabel}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {vehicle.serviceTags.map((tag) => (
                            <span
                              key={tag.en}
                              className="rounded-lg bg-[#F0F9FF] px-2.5 py-1 text-xs font-semibold text-[#0284C7]"
                            >
                              {pick(tag)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Inquire CTA */}
                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <Link
                        to={`/contact?vehicle=${encodeURIComponent(vehicle.id)}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1]"
                      >
                        <span>{t.fleet.inquireButton}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Warm Luggage & Seating Guidance */}
          <div className="mt-14 rounded-2xl border border-sky-100 bg-[#F0F9FF] p-6 sm:p-8">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0284C7] shadow-2xs">
                <Info className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">{t.fleet.tipsTitle}</h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#475569]">
                  {t.fleet.tipsItems.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
