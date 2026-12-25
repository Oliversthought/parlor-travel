import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { fleetVehicles } from '../data/fleet';
import { siteConfig } from '../data/siteConfig';

type ServiceOptionKey = 'local' | 'transfer' | 'cross-border' | 'vip';

interface InquiryFormState {
  name: string;
  contactMethod: string;
  serviceType: ServiceOptionKey;
  date: string;
  time: string;
  passengers: string;
  luggage: string;
  vehicle: string;
  routeNotes: string;
}

interface FormErrors {
  name?: string;
  contactMethod?: string;
  date?: string;
  passengers?: string;
}

const validServices: ServiceOptionKey[] = ['local', 'transfer', 'cross-border', 'vip'];

export function ContactPage() {
  const { lang, t, pick } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const vehicleParam = searchParams.get('vehicle') ?? '';
  const routeParam = searchParams.get('route') ?? '';
  const serviceParam = searchParams.get('service') as ServiceOptionKey | null;

  const matchedVehicle = useMemo(
    () => fleetVehicles.find((v) => v.id === vehicleParam),
    [vehicleParam],
  );

  const inferredService: ServiceOptionKey = useMemo(() => {
    if (serviceParam && validServices.includes(serviceParam)) return serviceParam;
    if (matchedVehicle?.category === 'cross-border') return 'cross-border';
    if (matchedVehicle?.category === 'business') return 'vip';
    return 'local';
  }, [serviceParam, matchedVehicle]);

  const [form, setForm] = useState<InquiryFormState>({
    name: '',
    contactMethod: '',
    serviceType: inferredService,
    date: '',
    time: '09:30',
    passengers: '4',
    luggage: '2',
    vehicle: matchedVehicle ? matchedVehicle.id : '',
    routeNotes: routeParam,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedWechat, setCopiedWechat] = useState(false);
  const [whatsappHint, setWhatsappHint] = useState(false);

  // Sync URL prefill parameters when user arrives from Fleet or Routes page
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      vehicle: matchedVehicle ? matchedVehicle.id : prev.vehicle,
      routeNotes: routeParam ? routeParam : prev.routeNotes,
      serviceType: serviceParam && validServices.includes(serviceParam)
        ? serviceParam
        : matchedVehicle?.category === 'cross-border'
          ? 'cross-border'
          : prev.serviceType,
    }));
  }, [matchedVehicle, routeParam, serviceParam]);

  const hasPrefill = Boolean(matchedVehicle || routeParam);

  const handleClearPrefill = () => {
    setSearchParams({}, { replace: true });
    setForm((prev) => ({
      ...prev,
      vehicle: '',
      routeNotes: '',
    }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = t.contact.validation.nameRequired;
    if (!form.contactMethod.trim()) nextErrors.contactMethod = t.contact.validation.contactRequired;
    if (!form.date.trim()) nextErrors.date = t.contact.validation.dateRequired;
    const pax = Number(form.passengers);
    if (!Number.isFinite(pax) || pax < 1) {
      nextErrors.passengers = t.contact.validation.passengersInvalid;
    }
    return nextErrors;
  };

  const getVehicleDisplayName = (vehicleId: string) => {
    const found = fleetVehicles.find((v) => v.id === vehicleId);
    return found ? pick(found.name) : t.contact.fields.vehicleAny;
  };

  const getServiceLabel = (key: ServiceOptionKey) => {
    const map: Record<ServiceOptionKey, string> = {
      local: t.contact.serviceOptions.local,
      transfer: t.contact.serviceOptions.transfer,
      'cross-border': t.contact.serviceOptions.crossBorder,
      vip: t.contact.serviceOptions.vip,
    };
    return map[key];
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    /**
     * =========================================================================
     * 後續串接真實詢價通知指引 (Future Form Submission Integration Guide):
     * 1. Formspree:
     *    await fetch('https://formspree.io/f/YOUR_FORM_ID', {
     *      method: 'POST',
     *      headers: { 'Content-Type': 'application/json' },
     *      body: JSON.stringify(form),
     *    });
     * 2. EmailJS:
     *    await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'PUBLIC_KEY');
     * 3. 自建後端 API (Node / Cloud Functions / Webhook):
     *    await fetch('/api/inquiries', { method: 'POST', body: JSON.stringify(form) });
     * 4. 或直接串接 WhatsApp 預填訊息（見下方 handleWhatsAppPrefill）
     * =========================================================================
     */
    setSubmitted(true);
  };

  const handleWhatsAppPrefill = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    if (!siteConfig.contact.whatsappNumberRaw) {
      setWhatsappHint(true);
      return;
    }

    const lines =
      lang === 'zh'
        ? [
            '您好柏麗旅遊，我想查詢包車報價：',
            `姓名：${form.name}`,
            `聯絡方式：${form.contactMethod}`,
            `服務類型：${getServiceLabel(form.serviceType)}`,
            `用車日期：${form.date} ${form.time}`,
            `人數／行李：${form.passengers} 人 / ${form.luggage || '0'} 件行李`,
            `希望車型：${getVehicleDisplayName(form.vehicle)}`,
            form.routeNotes ? `路線與備註：${form.routeNotes}` : '',
          ]
        : [
            'Hello Parlor Travel, I would like to request a charter quote:',
            `Name: ${form.name}`,
            `Contact: ${form.contactMethod}`,
            `Service: ${getServiceLabel(form.serviceType)}`,
            `Date & Time: ${form.date} ${form.time}`,
            `Guests / Luggage: ${form.passengers} pax / ${form.luggage || '0'} bags`,
            `Vehicle: ${getVehicleDisplayName(form.vehicle)}`,
            form.routeNotes ? `Route & Notes: ${form.routeNotes}` : '',
          ];

    const text = encodeURIComponent(lines.filter(Boolean).join('\n'));
    window.open(
      `https://wa.me/${siteConfig.contact.whatsappNumberRaw}?text=${text}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const handleCopyWechat = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.wechatId);
      setCopiedWechat(true);
      window.setTimeout(() => setCopiedWechat(false), 2000);
    } catch {
      // Fallback for restricted clipboard environments
      setCopiedWechat(true);
      window.setTimeout(() => setCopiedWechat(false), 2000);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setWhatsappHint(false);
    setForm({
      name: '',
      contactMethod: '',
      serviceType: 'local',
      date: '',
      time: '09:30',
      passengers: '4',
      luggage: '2',
      vehicle: '',
      routeNotes: '',
    });
  };

  const inputBaseClass =
    'mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0284C7] focus:outline-none focus:ring-3 focus:ring-sky-100';

  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="border-b border-slate-100 bg-gradient-to-b from-[#F0F9FF] to-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-wider text-[#0284C7] uppercase">
              {t.contact.eyebrow}
            </p>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              {t.contact.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              {t.contact.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Two-Column Main Content */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Online Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                {/* Prefill Banner when arriving from ?vehicle= or ?route= */}
                {hasPrefill && !submitted && (
                  <div className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-sky-200 bg-[#F0F9FF] px-4 py-3.5 text-sm text-[#0F172A]">
                    <div className="flex items-start gap-2.5">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                      <div>
                        <p className="font-semibold text-[#0284C7]">{t.contact.prefillNotice}</p>
                        <p className="mt-1 text-xs text-[#475569]">
                          {matchedVehicle && (
                            <span className="mr-3 font-semibold text-[#0F172A]">
                              • {pick(matchedVehicle.name)}
                            </span>
                          )}
                          {routeParam && (
                            <span className="font-semibold text-[#0F172A]">• {routeParam}</span>
                          )}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleClearPrefill}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#475569] hover:bg-white hover:text-[#0F172A] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>{t.contact.clearPrefill}</span>
                    </button>
                  </div>
                )}

                {submitted ? (
                  <div
                    id="inquiry-success-panel"
                    className="py-6 text-center animate-fade-up"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <h2 className="mt-5 text-2xl font-bold text-[#0F172A]">
                      {t.contact.success.title}
                    </h2>
                    <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#475569]">
                      {t.contact.success.subtitle}
                    </p>

                    <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-left text-sm">
                      <p className="text-xs font-bold tracking-wide text-[#0284C7] uppercase">
                        {t.contact.success.summaryLabel}
                      </p>
                      <dl className="mt-3 space-y-2 text-[#475569]">
                        <div className="flex justify-between gap-4">
                          <dt className="font-medium text-[#0F172A]">{t.contact.fields.name.replace(' *', '')}</dt>
                          <dd className="text-right">{form.name}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="font-medium text-[#0F172A]">{t.contact.fields.serviceType.replace(' *', '')}</dt>
                          <dd className="text-right">{getServiceLabel(form.serviceType)}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="font-medium text-[#0F172A]">{t.contact.fields.date.replace(' *', '')}</dt>
                          <dd className="text-right">
                            {form.date} {form.time}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="font-medium text-[#0F172A]">{t.contact.fields.vehicle}</dt>
                          <dd className="text-right">{getVehicleDisplayName(form.vehicle)}</dd>
                        </div>
                        {form.routeNotes && (
                          <div className="border-t border-slate-200 pt-2">
                            <dt className="font-medium text-[#0F172A]">{t.contact.fields.routeNotes}</dt>
                            <dd className="mt-1 text-xs leading-relaxed">{form.routeNotes}</dd>
                          </div>
                        )}
                      </dl>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#0284C7] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1] cursor-pointer"
                    >
                      {t.contact.success.sendAnother}
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <h2 className="text-xl font-bold text-[#0F172A]">{t.contact.formTitle}</h2>
                      <p className="mt-1.5 text-sm text-[#475569]">{t.contact.formSubtitle}</p>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:items-end">
                        {/* Name */}
                        <div>
                          <label htmlFor="field-name" className="block text-sm font-semibold text-[#0F172A]">
                            {t.contact.fields.name}
                          </label>
                          <input
                            id="field-name"
                            type="text"
                            value={form.name}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, name: e.target.value }));
                              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                            }}
                            placeholder={t.contact.fields.namePlaceholder}
                            className={`${inputBaseClass} ${errors.name ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : ''}`}
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name}</p>
                          )}
                        </div>

                        {/* Contact Method */}
                        <div>
                          <label htmlFor="field-contact" className="block text-sm font-semibold text-[#0F172A]">
                            {t.contact.fields.contactMethod}
                          </label>
                          <input
                            id="field-contact"
                            type="text"
                            value={form.contactMethod}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, contactMethod: e.target.value }));
                              if (errors.contactMethod) {
                                setErrors((prev) => ({ ...prev, contactMethod: undefined }));
                              }
                            }}
                            placeholder={t.contact.fields.contactPlaceholder}
                            className={`${inputBaseClass} ${errors.contactMethod ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : ''}`}
                          />
                          {errors.contactMethod && (
                            <p className="mt-1.5 text-xs font-medium text-rose-600">
                              {errors.contactMethod}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Service Type */}
                      <div>
                        <label htmlFor="field-service" className="block text-sm font-semibold text-[#0F172A]">
                          {t.contact.fields.serviceType}
                        </label>
                        <select
                          id="field-service"
                          value={form.serviceType}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              serviceType: e.target.value as ServiceOptionKey,
                            }))
                          }
                          className={inputBaseClass}
                        >
                          <option value="local">{t.contact.serviceOptions.local}</option>
                          <option value="transfer">{t.contact.serviceOptions.transfer}</option>
                          <option value="cross-border">{t.contact.serviceOptions.crossBorder}</option>
                          <option value="vip">{t.contact.serviceOptions.vip}</option>
                        </select>
                      </div>

                      {/* Date & Time */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="field-date" className="block text-sm font-semibold text-[#0F172A]">
                            {t.contact.fields.date}
                          </label>
                          <input
                            id="field-date"
                            type="date"
                            value={form.date}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, date: e.target.value }));
                              if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                            }}
                            className={`${inputBaseClass} ${errors.date ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : ''}`}
                          />
                          {errors.date && (
                            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.date}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="field-time" className="block text-sm font-semibold text-[#0F172A]">
                            {t.contact.fields.time}
                          </label>
                          <input
                            id="field-time"
                            type="time"
                            value={form.time}
                            onChange={(e) => setForm((prev) => ({ ...prev, time: e.target.value }))}
                            className={inputBaseClass}
                          />
                        </div>
                      </div>

                      {/* Passengers & Luggage */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="field-passengers" className="block text-sm font-semibold text-[#0F172A]">
                            {t.contact.fields.passengers}
                          </label>
                          <input
                            id="field-passengers"
                            type="number"
                            min={1}
                            max={60}
                            value={form.passengers}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, passengers: e.target.value }));
                              if (errors.passengers) {
                                setErrors((prev) => ({ ...prev, passengers: undefined }));
                              }
                            }}
                            className={`${inputBaseClass} ${errors.passengers ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : ''}`}
                          />
                          {errors.passengers && (
                            <p className="mt-1.5 text-xs font-medium text-rose-600">
                              {errors.passengers}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="field-luggage" className="block text-sm font-semibold text-[#0F172A]">
                            {t.contact.fields.luggage}
                          </label>
                          <input
                            id="field-luggage"
                            type="number"
                            min={0}
                            max={50}
                            value={form.luggage}
                            onChange={(e) => setForm((prev) => ({ ...prev, luggage: e.target.value }))}
                            className={inputBaseClass}
                          />
                        </div>
                      </div>

                      {/* Preferred Vehicle (Auto-prefilled from ?vehicle=) */}
                      <div>
                        <label htmlFor="field-vehicle" className="block text-sm font-semibold text-[#0F172A]">
                          {t.contact.fields.vehicle}
                        </label>
                        <select
                          id="field-vehicle"
                          value={form.vehicle}
                          onChange={(e) => setForm((prev) => ({ ...prev, vehicle: e.target.value }))}
                          className={inputBaseClass}
                        >
                          <option value="">{t.contact.fields.vehicleAny}</option>
                          {fleetVehicles.map((vehicle) => (
                            <option key={vehicle.id} value={vehicle.id}>
                              {pick(vehicle.name)} ({vehicle.maxPassengers} {t.home.passengersUnit})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Route & Notes (Auto-prefilled from ?route=) */}
                      <div>
                        <label htmlFor="field-notes" className="block text-sm font-semibold text-[#0F172A]">
                          {t.contact.fields.routeNotes}
                        </label>
                        <textarea
                          id="field-notes"
                          rows={4}
                          value={form.routeNotes}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, routeNotes: e.target.value }))
                          }
                          placeholder={t.contact.fields.routeNotesPlaceholder}
                          className={inputBaseClass}
                        />
                      </div>

                      {whatsappHint && (
                        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                          {t.contact.whatsappMissingNotice}
                        </p>
                      )}

                      {/* Action Buttons */}
                      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                        <button
                          id="submit-inquiry-btn"
                          type="submit"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0369A1] cursor-pointer"
                        >
                          <Send className="h-4 w-4" />
                          <span>{t.contact.submitButton}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleWhatsAppPrefill}
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-sky-300 hover:bg-[#F0F9FF] hover:text-[#0284C7] cursor-pointer"
                        >
                          <MessageCircle className="h-4 w-4 text-emerald-600" />
                          <span>{t.contact.whatsappButton}</span>
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Right Column: Contact Details Card + Macau Hub Map Placeholder */}
            <div className="lg:col-span-5 space-y-6">
              {/* Contact Information Card */}
              <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 sm:p-7">
                <h2 className="text-xl font-bold text-[#0F172A]">{t.contact.infoTitle}</h2>
                <p className="mt-1.5 text-sm text-[#475569]">{t.contact.infoSubtitle}</p>

                <dl className="mt-6 space-y-4 text-sm">
                  {/* Phone */}
                  <div className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 border border-slate-100">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F9FF] text-[#0284C7]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#475569]">
                        {t.contact.infoLabels.phone}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0F172A]">
                        {pick(siteConfig.contact.phone)}
                      </dd>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 border border-slate-100">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#475569]">
                        {t.contact.infoLabels.whatsapp}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0F172A]">
                        {pick(siteConfig.contact.whatsappDisplay)}
                      </dd>
                    </div>
                  </div>

                  {/* WeChat with One-Click Copy Button */}
                  <div className="flex items-start justify-between gap-3 rounded-xl bg-white p-3.5 border border-slate-100">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F9FF] text-[#0284C7]">
                        <MessageCircle className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-xs font-semibold text-[#475569]">
                          {t.contact.infoLabels.wechat}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[#0F172A] break-all">
                          {siteConfig.contact.wechatId}
                        </dd>
                      </div>
                    </div>
                    <button
                      id="copy-wechat-btn"
                      type="button"
                      onClick={handleCopyWechat}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        copiedWechat
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-[#F0F9FF] text-[#0284C7] hover:bg-[#0284C7] hover:text-white'
                      }`}
                    >
                      {copiedWechat ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>{t.contact.copiedWechat}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.contact.copyWechat}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 border border-slate-100">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F9FF] text-[#0284C7]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold text-[#475569]">
                        {t.contact.infoLabels.email}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0F172A] break-all">
                        {siteConfig.contact.email}
                      </dd>
                    </div>
                  </div>

                  {/* Service Hours */}
                  <div className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 border border-slate-100">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#475569]">
                        {t.contact.infoLabels.hours}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#0F172A]">
                        {pick(siteConfig.contact.serviceHours)}
                      </dd>
                    </div>
                  </div>

                  {/* Office Address */}
                  <div className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 border border-slate-100">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F9FF] text-[#0284C7]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#475569]">
                        {t.contact.infoLabels.address}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#0F172A]">
                        {pick(siteConfig.contact.address)}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Macau Service Hub Map Placeholder Card */}
              <div className="overflow-hidden rounded-2xl border border-sky-100 bg-[#F0F9FF]">
                <div className="relative flex h-52 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-sky-100 via-[#F0F9FF] to-cyan-50 p-6 text-center">
                  {/* Subtle stylized Macau coastal map vector */}
                  <svg
                    viewBox="0 0 360 180"
                    fill="none"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                    aria-hidden="true"
                  >
                    <path
                      d="M-20 135 C 60 110, 120 150, 200 118 C 260 95, 310 120, 380 85"
                      stroke="#0284C7"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                    />
                    <path
                      d="M20 55 C 100 35, 175 75, 255 55 C 300 45, 330 60, 370 40"
                      stroke="#38BDF8"
                      strokeWidth="1.5"
                      strokeDasharray="4 5"
                    />
                    <circle cx="115" cy="78" r="30" fill="#BAE6FD" fillOpacity="0.45" />
                    <circle cx="235" cy="112" r="38" fill="#BAE6FD" fillOpacity="0.4" />
                  </svg>

                  <div className="relative z-10 flex flex-col items-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0284C7] text-white shadow-md shadow-sky-600/25">
                      <MapPin className="h-6 w-6" />
                    </span>
                    <span className="mt-3 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#0284C7] shadow-2xs">
                      {t.contact.mapBadge}
                    </span>
                    <p className="mt-2 max-w-xs text-xs font-semibold text-[#0F172A]">
                      {pick(siteConfig.contact.mapLabel)}
                    </p>
                  </div>
                </div>

                <div className="bg-white px-6 py-4">
                  <h3 className="text-sm font-bold text-[#0F172A]">{t.contact.mapCardTitle}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {t.contact.mapCardSubtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
