import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Plane,
  Ship,
  Clock,
  CheckCircle2,
  ArrowLeftRight,
} from 'lucide-react';
import { Currency, FreightMode, Language, QuoteDraft, ServiceType } from '../types';
import { COPY, SERVICE_META } from '../data/i18n';
import {
  CURRENCY_META,
  HUBS,
  calculateFreightQuote,
  calculatePurchasingQuote,
  calculateTransferQuote,
  formatMoney,
  getHubName,
} from '../data/mockData';
import { ServiceIcon } from './StatusBadge';

interface QuoteViewProps {
  lang: Language;
  initialService: ServiceType;
  onProceedToCheckout: (draft: QuoteDraft) => void;
}

const SERVICE_TABS: ServiceType[] = [
  'freight',
  'purchasing',
  'flight',
  'visa_hotel',
  'transfer',
];

const CURRENCIES: Currency[] = ['USD', 'EUR', 'CDF', 'AED', 'CNY'];

export const QuoteView: React.FC<QuoteViewProps> = ({
  lang,
  initialService,
  onProceedToCheckout,
}) => {
  const t = COPY[lang];
  const [service, setService] = useState<ServiceType>(initialService);

  // Common route & customer
  const [originHubId, setOriginHubId] = useState<string>('dubai');
  const [destinationHubId, setDestinationHubId] = useState<string>('goma');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerContact, setCustomerContact] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  // Cargo state
  const [freightMode, setFreightMode] = useState<FreightMode>('air');
  const [weightKg, setWeightKg] = useState<number>(12);
  const [volumeCbm, setVolumeCbm] = useState<number>(1.0);
  const [itemCategory, setItemCategory] = useState<string>(
    lang === 'fr' ? 'Marchandises générales' : 'General merchandise'
  );

  // Purchasing state
  const [productUrl, setProductUrl] = useState<string>('');
  const [productDesc, setProductDesc] = useState<string>('');
  const [itemPriceUsd, setItemPriceUsd] = useState<number>(250);
  const [quantity, setQuantity] = useState<number>(2);

  // Flight / Visa / Hotel state
  const [travelSubType, setTravelSubType] = useState<'visa' | 'hotel' | 'visa_hotel'>('visa_hotel');
  const [destCountry, setDestCountry] = useState<string>('Dubaï, EAU');
  const [departureDate, setDepartureDate] = useState<string>('2027-01-20');
  const [returnDate, setReturnDate] = useState<string>('2027-01-28');
  const [travelers, setTravelers] = useState<number>(1);
  const [cabinOrRoom, setCabinOrRoom] = useState<string>('Economy / Standard');

  // Transfer state
  const [sendCurrency, setSendCurrency] = useState<Currency>('USD');
  const [receiveCurrency, setReceiveCurrency] = useState<Currency>('CDF');
  const [sendAmount, setSendAmount] = useState<number>(500);
  const [recipientName, setRecipientName] = useState<string>('');
  const [payoutMethod, setPayoutMethod] = useState<string>('Mobile Money');

  const drcHubs = useMemo(() => HUBS.filter((h) => h.region === 'drc'), []);
  const intlHubs = useMemo(() => HUBS.filter((h) => h.region === 'intl'), []);

  // Compute live estimate based on selected service
  const estimate = useMemo(() => {
    const safeOrigin = originHubId;
    const safeDest = destinationHubId;

    if (service === 'freight') {
      const q = calculateFreightQuote(safeOrigin, safeDest, freightMode, weightKg, volumeCbm);
      return {
        amountUsd: q.amountUsd,
        feeUsd: q.feeUsd,
        totalUsd: q.totalUsd,
        etaDays: q.etaDays,
        summaryFr: `${freightMode === 'air' ? 'Fret Aérien' : 'Fret Maritime'} • ${q.billableLabel}${
          itemCategory.trim() ? ` • ${itemCategory.trim()}` : ''
        }`,
        summaryEn: `${freightMode === 'air' ? 'Air Freight' : 'Sea Freight'} • ${q.billableLabel}${
          itemCategory.trim() ? ` • ${itemCategory.trim()}` : ''
        }`,
      };
    }

    if (service === 'purchasing') {
      const q = calculatePurchasingQuote(itemPriceUsd, quantity);
      const label = productDesc.trim() || (lang === 'fr' ? 'Articles commandés' : 'Sourced items');
      return {
        amountUsd: q.subtotalUsd,
        feeUsd: q.feeUsd,
        totalUsd: q.totalUsd,
        etaDays: '7–14',
        feePercent: q.feePercent,
        summaryFr: `Facilitation d’achat • ${quantity}× ${label}`,
        summaryEn: `Assisted Purchasing • ${quantity}× ${label}`,
      };
    }

    if (service === 'flight') {
      const count = Math.max(1, travelers);
      const originHub = HUBS.find((h) => h.id === safeOrigin);
      const destHub = HUBS.find((h) => h.id === safeDest);
      const isDomestic = originHub?.region === 'drc' && destHub?.region === 'drc';
      const baseFare = isDomestic ? 220 : safeDest === 'china' || safeOrigin === 'china' ? 980 : 620;
      const tierMult = cabinOrRoom.toLowerCase().includes('business') ? 1.9 : 1;
      const amountUsd = Math.round(baseFare * tierMult * count);
      const feeUsd = 25 * count;
      return {
        amountUsd,
        feeUsd,
        totalUsd: amountUsd + feeUsd,
        etaDays: '1–2',
        summaryFr: `Billet d’avion • ${getHubName(safeOrigin, 'fr')} → ${getHubName(
          safeDest,
          'fr'
        )} (${count} pers.)`,
        summaryEn: `Flight Ticket • ${getHubName(safeOrigin, 'en')} → ${getHubName(
          safeDest,
          'en'
        )} (${count} pax)`,
      };
    }

    if (service === 'visa_hotel') {
      const count = Math.max(1, travelers);
      const visaFee = travelSubType === 'hotel' ? 0 : 180 * count;
      const hotelEst = travelSubType === 'visa' ? 0 : 380 * count;
      const amountUsd = visaFee + hotelEst;
      const feeUsd = travelSubType === 'visa_hotel' ? 45 * count : 25 * count;
      const labelFr =
        travelSubType === 'visa'
          ? 'Assistance Visa'
          : travelSubType === 'hotel'
          ? 'Réservation Hôtel'
          : 'Pack Visa + Hôtel';
      const labelEn =
        travelSubType === 'visa'
          ? 'Visa Assistance'
          : travelSubType === 'hotel'
          ? 'Hotel Booking'
          : 'Visa + Hotel Package';
      return {
        amountUsd,
        feeUsd,
        totalUsd: amountUsd + feeUsd,
        etaDays: '3–7',
        summaryFr: `${labelFr} • ${destCountry || getHubName(safeDest, 'fr')} (${count} pers.)`,
        summaryEn: `${labelEn} • ${destCountry || getHubName(safeDest, 'en')} (${count} pax)`,
      };
    }

    // transfer
    const q = calculateTransferQuote(sendCurrency, receiveCurrency, sendAmount);
    return {
      amountUsd: q.amountUsd,
      feeUsd: q.feeUsd,
      totalUsd: q.totalUsd,
      etaDays: '< 1',
      rate: q.rate,
      receiveAmount: q.receiveAmount,
      summaryFr: `Transfert • ${formatMoney(sendAmount, sendCurrency)} → ${formatMoney(
        q.receiveAmount,
        receiveCurrency
      )}`,
      summaryEn: `Transfer • ${formatMoney(sendAmount, sendCurrency)} → ${formatMoney(
        q.receiveAmount,
        receiveCurrency
      )}`,
    };
  }, [
    service,
    originHubId,
    destinationHubId,
    freightMode,
    weightKg,
    volumeCbm,
    itemCategory,
    productDesc,
    itemPriceUsd,
    quantity,
    travelSubType,
    destCountry,
    travelers,
    cabinOrRoom,
    sendCurrency,
    receiveCurrency,
    sendAmount,
    lang,
  ]);

  const sameHub = originHubId === destinationHubId && service !== 'visa_hotel';

  const handleSwapCurrencies = () => {
    setSendCurrency(receiveCurrency);
    setReceiveCurrency(sendCurrency);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sameHub) {
      setFormError(t.quote.sameHubWarning);
      return;
    }
    if (!customerName.trim() || !customerContact.trim()) {
      setFormError(t.quote.fillRequired);
      return;
    }
    setFormError('');

    const draft: QuoteDraft = {
      service,
      originHubId,
      destinationHubId,
      customerName: customerName.trim(),
      customerContact: customerContact.trim(),
      summaryFr: estimate.summaryFr,
      summaryEn: estimate.summaryEn,
      amountUsd: estimate.amountUsd,
      feeUsd: estimate.feeUsd,
      totalUsd: estimate.totalUsd,
      etaDays: estimate.etaDays,
      details:
        service === 'freight'
          ? {
              mode: freightMode,
              weightKg: freightMode === 'air' ? weightKg : undefined,
              volumeCbm: freightMode === 'sea' ? volumeCbm : undefined,
              itemCategory: itemCategory.trim(),
            }
          : service === 'purchasing'
          ? {
              productUrl: productUrl.trim(),
              productDesc: productDesc.trim(),
              itemPriceUsd,
              quantity,
            }
          : service === 'flight'
          ? {
              travelType: 'flight',
              departureDate,
              returnDate,
              travelers,
              destinationCountry: getHubName(destinationHubId, lang),
              cabinOrRoom,
            }
          : service === 'visa_hotel'
          ? {
              travelType: travelSubType,
              departureDate,
              returnDate,
              travelers,
              destinationCountry: destCountry.trim() || getHubName(destinationHubId, lang),
              cabinOrRoom,
            }
          : {
              sendCurrency,
              receiveCurrency,
              sendAmount,
              receiveAmount: 'receiveAmount' in estimate ? estimate.receiveAmount : 0,
              fxRate: 'rate' in estimate ? estimate.rate : 1,
              recipientName: recipientName.trim() || 'Beneficiary',
              payoutMethod,
            },
    };

    onProceedToCheckout(draft);
  };

  const renderHubOptions = () => (
    <>
      <optgroup label={t.network.drc}>
        {drcHubs.map((h) => (
          <option key={h.id} value={h.id}>
            {lang === 'fr' ? h.nameFr : h.nameEn} ({h.code})
          </option>
        ))}
      </optgroup>
      <optgroup label={t.network.intl}>
        {intlHubs.map((h) => (
          <option key={h.id} value={h.id}>
            {lang === 'fr' ? h.nameFr : h.nameEn} ({h.code})
          </option>
        ))}
      </optgroup>
    </>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
          <span className="h-[2px] w-5 rounded-full bg-coral" />
          {t.quote.eyebrow}
        </div>
        <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-navy dark:text-white sm:text-3xl">
          {t.quote.title}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t.quote.subtitle}</p>
      </div>

      {/* Service Selector Tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
        {SERVICE_TABS.map((tab) => {
          const active = service === tab;
          const meta = SERVICE_META[tab];
          return (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setService(tab);
                setFormError('');
              }}
              className={`inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-all ${
                active
                  ? 'border-navy bg-navy text-white shadow-sm dark:border-coral dark:bg-coral'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-coral/60 hover:text-navy dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <ServiceIcon service={tab} className="h-4 w-4 shrink-0" />
              <span>{lang === 'fr' ? meta.shortFr : meta.shortEn}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Form Inputs */}
        <div className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral-50 text-coral dark:bg-coral-950/50">
                <ServiceIcon service={service} className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-navy dark:text-white">
                  {lang === 'fr' ? SERVICE_META[service].titleFr : SERVICE_META[service].titleEn}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.quote.step2} • {t.quote.step3}
                </p>
              </div>
            </div>
          </div>

          {/* Hub Selectors */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.quote.origin}
              </label>
              <select
                value={originHubId}
                onChange={(e) => setOriginHubId(e.target.value)}
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {renderHubOptions()}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.quote.destination}
              </label>
              <select
                value={destinationHubId}
                onChange={(e) => setDestinationHubId(e.target.value)}
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {renderHubOptions()}
              </select>
            </div>
          </div>

          {/* Dynamic Service Fields */}
          {service === 'freight' && (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.quote.mode}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFreightMode('air')}
                    className={`flex min-h-[68px] flex-col items-start justify-center rounded-2xl border p-3.5 text-left transition-all ${
                      freightMode === 'air'
                        ? 'border-coral bg-coral-50 text-navy ring-1 ring-coral dark:bg-coral-950/35 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <Plane className="h-4 w-4 text-coral" />
                      <span>{t.quote.air}</span>
                    </div>
                    <span className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {t.quote.airDesc}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFreightMode('sea')}
                    className={`flex min-h-[68px] flex-col items-start justify-center rounded-2xl border p-3.5 text-left transition-all ${
                      freightMode === 'sea'
                        ? 'border-coral bg-coral-50 text-navy ring-1 ring-coral dark:bg-coral-950/35 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <Ship className="h-4 w-4 text-coral" />
                      <span>{t.quote.sea}</span>
                    </div>
                    <span className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {t.quote.seaDesc}
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {freightMode === 'air' ? (
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t.quote.weightKg}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={2000}
                      step={1}
                      value={weightKg}
                      onChange={(e) => setWeightKg(Math.max(1, Number(e.target.value) || 1))}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                    <input
                      type="range"
                      min={1}
                      max={150}
                      value={Math.min(150, weightKg)}
                      onChange={(e) => setWeightKg(Number(e.target.value))}
                      className="mt-2 w-full accent-[#F26430]"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t.quote.volumeCbm}
                    </label>
                    <input
                      type="number"
                      min={0.2}
                      max={68}
                      step={0.1}
                      value={volumeCbm}
                      onChange={(e) => setVolumeCbm(Math.max(0.2, Number(e.target.value) || 0.2))}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                    <input
                      type="range"
                      min={0.2}
                      max={10}
                      step={0.1}
                      value={Math.min(10, volumeCbm)}
                      onChange={(e) => setVolumeCbm(Number(e.target.value))}
                      className="mt-2 w-full accent-[#F26430]"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.itemCategory}
                  </label>
                  <input
                    type="text"
                    value={itemCategory}
                    onChange={(e) => setItemCategory(e.target.value)}
                    placeholder={lang === 'fr' ? 'Ex: Électronique, vêtements' : 'e.g. Electronics, apparel'}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {service === 'purchasing' && (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.quote.productUrl}
                </label>
                <input
                  type="url"
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                  placeholder="https://www.1688.com/... or Alibaba / Amazon"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.quote.productDesc}
                </label>
                <textarea
                  rows={2}
                  value={productDesc}
                  onChange={(e) => setProductDesc(e.target.value)}
                  placeholder={
                    lang === 'fr'
                      ? 'Couleur, taille, modèle, instructions fournisseur…'
                      : 'Color, size, model, supplier instructions…'
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.itemPrice}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={itemPriceUsd}
                    onChange={(e) => setItemPriceUsd(Math.max(1, Number(e.target.value) || 1))}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.quantity}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {(service === 'flight' || service === 'visa_hotel') && (
            <div className="space-y-4">
              {service === 'visa_hotel' && (
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.travelType}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'visa' as const, label: t.quote.visaOnly },
                      { id: 'hotel' as const, label: t.quote.hotelOnly },
                      { id: 'visa_hotel' as const, label: t.quote.visaAndHotel },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTravelSubType(opt.id)}
                        className={`min-h-[44px] rounded-xl border px-2 text-xs font-bold transition-all ${
                          travelSubType === opt.id
                            ? 'border-coral bg-coral text-white'
                            : 'border-slate-200 bg-slate-50 text-navy dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {service === 'visa_hotel' && (
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.destCountry}
                  </label>
                  <input
                    type="text"
                    value={destCountry}
                    onChange={(e) => setDestCountry(e.target.value)}
                    placeholder="Dubaï, Chine, Sénégal, Ouganda…"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.departureDate}
                  </label>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.returnDate}
                  </label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.travelers}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={travelers}
                    onChange={(e) => setTravelers(Math.max(1, Number(e.target.value) || 1))}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.cabinOrRoom}
                  </label>
                  <select
                    value={cabinOrRoom}
                    onChange={(e) => setCabinOrRoom(e.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="Economy / Standard">Economy / Standard</option>
                    <option value="Business / 4★ Hotel">Business / 4★ Hotel</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {service === 'transfer' && (
            <div className="space-y-4">
              <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.sendCurrency}
                  </label>
                  <select
                    value={sendCurrency}
                    onChange={(e) => setSendCurrency(e.target.value as Currency)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c} value={c}>
                        {c} — {lang === 'fr' ? CURRENCY_META[c].nameFr : CURRENCY_META[c].nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={handleSwapCurrencies}
                  className="inline-flex h-12 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-navy transition-colors hover:border-coral hover:bg-coral-50 hover:text-coral dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  aria-label="Swap currencies"
                >
                  <ArrowLeftRight className="h-4 w-4" />
                </button>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.receiveCurrency}
                  </label>
                  <select
                    value={receiveCurrency}
                    onChange={(e) => setReceiveCurrency(e.target.value as Currency)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c} value={c}>
                        {c} — {lang === 'fr' ? CURRENCY_META[c].nameFr : CURRENCY_META[c].nameEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.quote.sendAmount} ({sendCurrency})
                </label>
                <input
                  type="number"
                  min={10}
                  value={sendAmount}
                  onChange={(e) => setSendAmount(Math.max(1, Number(e.target.value) || 1))}
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-base font-bold text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              {'rate' in estimate && (
                <div className="rounded-2xl border border-coral/30 bg-coral-50/70 p-4 dark:border-coral/40 dark:bg-coral-950/30">
                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                    <span>{t.quote.indicativeRate}</span>
                    <span className="font-mono font-bold text-navy dark:text-white">
                      1 {sendCurrency} ≈{' '}
                      {estimate.rate! >= 100
                        ? estimate.rate!.toFixed(0)
                        : estimate.rate!.toFixed(4)}{' '}
                      {receiveCurrency}
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {t.quote.recipientGets}
                    </span>
                    <span className="text-xl font-extrabold text-coral">
                      {formatMoney(estimate.receiveAmount ?? 0, receiveCurrency)}
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.recipientName}
                  </label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder={lang === 'fr' ? 'Nom complet' : 'Full name'}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.quote.payoutMethod}
                  </label>
                  <select
                    value={payoutMethod}
                    onChange={(e) => setPayoutMethod(e.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="Mobile Money">Mobile Money</option>
                    <option value="Cash Pickup">Cash Pickup / Agence</option>
                    <option value="Bank Deposit">Bank Transfer / Virement</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Customer Details */}
          <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.quote.customerName} *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ex: Nadia Bahati"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.quote.customerContact} *
                </label>
                <input
                  type="text"
                  value={customerContact}
                  onChange={(e) => setCustomerContact(e.target.value)}
                  placeholder="+243 99... / email"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
          </div>

          {formError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}
        </div>

        {/* Right: Live Estimate Summary */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 rounded-3xl bg-navy p-5 text-white shadow-soft sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">{t.quote.summaryTitle}</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-coral-100">
                <Clock className="h-3.5 w-3.5 text-coral" />
                {estimate.etaDays} {t.quote.daysUnit}
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs uppercase tracking-wider text-slate-300">
                {getHubName(originHubId, lang)} → {getHubName(destinationHubId, lang)}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-white">
                {lang === 'fr' ? estimate.summaryFr : estimate.summaryEn}
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-slate-300">
                <span>{t.quote.subtotal}</span>
                <span className="font-semibold text-white">
                  {formatMoney(estimate.amountUsd, 'USD')}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>
                  {t.quote.serviceFee}
                  {'feePercent' in estimate && estimate.feePercent ? ` (${estimate.feePercent}%)` : ''}
                </span>
                <span className="font-semibold text-white">
                  {formatMoney(estimate.feeUsd, 'USD')}
                </span>
              </div>
              <div className="border-t border-white/15 pt-3 flex items-baseline justify-between">
                <span className="text-sm font-bold text-slate-200">{t.quote.totalDue}</span>
                <span className="text-2xl font-extrabold text-coral">
                  {formatMoney(estimate.totalUsd, 'USD')}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-coral px-5 text-sm font-bold text-white shadow-sm transition-all hover:bg-coral-600 active:scale-[0.98]"
            >
              <span>{t.quote.proceedCheckout}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-300">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>{t.demoBanner}</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
