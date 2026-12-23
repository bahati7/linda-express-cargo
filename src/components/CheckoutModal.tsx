import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Loader2,
  Printer,
  ShieldAlert,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';
import { Language, OrderRecord, PaymentMethod, QuoteDraft } from '../types';
import { COPY, SERVICE_META, STATUS_LABELS } from '../data/i18n';
import { formatMoney, getHubName } from '../data/mockData';
import { formatShortDate } from '../utils/storage';
import { BrandLogo } from './BrandLogo';

interface CheckoutModalProps {
  lang: Language;
  draft: QuoteDraft | null;
  receiptOrder: OrderRecord | null;
  onClose: () => void;
  onConfirmPayment: (draft: QuoteDraft, method: PaymentMethod) => OrderRecord;
  onTrackOrder: (code: string) => void;
  onStartNewQuote: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  lang,
  draft,
  receiptOrder,
  onClose,
  onConfirmPayment,
  onTrackOrder,
  onStartNewQuote,
}) => {
  const t = COPY[lang];
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('mobile_money');
  const [processing, setProcessing] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!draft && !receiptOrder) return null;

  const methods: { id: PaymentMethod; label: string; sub: string; icon: React.ReactNode }[] = [
    {
      id: 'mobile_money',
      label: t.checkout.methods.mobile_money,
      sub: t.checkout.methods.mobile_moneySub,
      icon: <Smartphone className="h-5 w-5" />,
    },
    {
      id: 'card',
      label: t.checkout.methods.card,
      sub: t.checkout.methods.cardSub,
      icon: <CreditCard className="h-5 w-5" />,
    },
    {
      id: 'apple_pay',
      label: t.checkout.methods.apple_pay,
      sub: t.checkout.methods.apple_paySub,
      icon: <Wallet className="h-5 w-5" />,
    },
    {
      id: 'google_pay',
      label: t.checkout.methods.google_pay,
      sub: t.checkout.methods.google_paySub,
      icon: <Wallet className="h-5 w-5" />,
    },
  ];

  const handlePay = () => {
    if (!draft || processing) return;
    setProcessing(true);
    window.setTimeout(() => {
      onConfirmPayment(draft, selectedMethod);
      setProcessing(false);
    }, 950);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => undefined);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const methodLabel = (m: PaymentMethod) => t.checkout.methods[m];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="print-only-card max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 text-navy shadow-2xl dark:bg-slate-900 dark:text-white sm:rounded-3xl sm:p-6 animate-scale-in">
        {/* Top Demo Badge + Close */}
        <div className="flex items-start justify-between gap-3 no-print">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            {t.checkout.badge}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Receipt View */}
        {receiptOrder ? (
          <div className="mt-4 space-y-5">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-3 text-xl font-extrabold text-navy dark:text-white">
                {t.checkout.successTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.checkout.successSub}
              </p>
            </div>

            {/* Tracking Code Box */}
            <div className="rounded-2xl border-2 border-dashed border-coral/50 bg-coral-50/60 p-4 text-center dark:bg-coral-950/25">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t.checkout.trackingCode}
              </div>
              <div className="mt-1 flex items-center justify-center gap-2">
                <span className="font-mono text-2xl font-extrabold tracking-wider text-navy dark:text-white">
                  {receiptOrder.id}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyCode(receiptOrder.id)}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-white px-2.5 text-xs font-bold text-navy shadow-sm hover:text-coral dark:bg-slate-800 dark:text-white no-print"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? t.checkout.copied : t.checkout.copyCode}
                </button>
              </div>
            </div>

            {/* Printable Receipt Details */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-700">
                <BrandLogo compact />
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.checkout.receiptLabel}
                </span>
              </div>

              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t.checkout.client}</dt>
                  <dd className="text-right font-semibold">{receiptOrder.customerName}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t.checkout.route}</dt>
                  <dd className="text-right font-semibold">
                    {getHubName(receiptOrder.originHubId, lang)} →{' '}
                    {getHubName(receiptOrder.destinationHubId, lang)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t.quote.step1}</dt>
                  <dd className="text-right font-semibold">
                    {lang === 'fr'
                      ? SERVICE_META[receiptOrder.service].shortFr
                      : SERVICE_META[receiptOrder.service].shortEn}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t.checkout.method}</dt>
                  <dd className="text-right font-semibold">{methodLabel(receiptOrder.paymentMethod)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t.checkout.status}</dt>
                  <dd className="text-right font-semibold text-coral">
                    {STATUS_LABELS[receiptOrder.status][lang]}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t.checkout.date}</dt>
                  <dd className="text-right text-xs font-medium text-slate-600 dark:text-slate-300">
                    {formatShortDate(receiptOrder.createdAt, lang)}
                  </dd>
                </div>
                <div className="border-t border-slate-200 pt-2.5 flex justify-between text-base font-extrabold dark:border-slate-700">
                  <dt>{t.quote.totalDue}</dt>
                  <dd className="text-coral">{formatMoney(receiptOrder.totalUsd, 'USD')}</dd>
                </div>
              </dl>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 no-print">
              <button
                type="button"
                onClick={() => onTrackOrder(receiptOrder.id)}
                className="flex min-h-[48px] items-center justify-center rounded-xl bg-navy px-4 text-sm font-bold text-white transition-colors hover:bg-navy-700 dark:bg-coral dark:hover:bg-coral-600"
              >
                {t.checkout.trackBtn}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-navy transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <Printer className="h-4 w-4" />
                {t.checkout.printBtn}
              </button>
            </div>
            <button
              type="button"
              onClick={onStartNewQuote}
              className="w-full py-2 text-center text-xs font-semibold text-slate-500 underline-offset-4 hover:text-coral hover:underline no-print"
            >
              {t.checkout.newOrderBtn}
            </button>
          </div>
        ) : (
          /* Payment Selection View */
          draft && (
            <div className="mt-4 space-y-5">
              <div>
                <h2 className="text-xl font-extrabold text-navy dark:text-white">
                  {t.checkout.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {t.checkout.subtitle}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {getHubName(draft.originHubId, lang)} → {getHubName(draft.destinationHubId, lang)}
                </div>
                <div className="mt-1 text-sm font-bold text-navy dark:text-white">
                  {lang === 'fr' ? draft.summaryFr : draft.summaryEn}
                </div>
                <div className="mt-3 flex items-baseline justify-between border-t border-slate-200 pt-2.5 dark:border-slate-700">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.quote.totalDue}
                  </span>
                  <span className="text-xl font-extrabold text-coral">
                    {formatMoney(draft.totalUsd, 'USD')}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                {methods.map((m) => {
                  const active = selectedMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMethod(m.id)}
                      className={`flex min-h-[58px] w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-coral bg-coral-50 ring-1 ring-coral dark:bg-coral-950/35'
                          : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          active
                            ? 'bg-coral text-white'
                            : 'bg-slate-100 text-navy dark:bg-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {m.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-navy dark:text-white">{m.label}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{m.sub}</div>
                      </div>
                      <span
                        className={`h-5 w-5 shrink-0 rounded-full border-2 flex items-center justify-center ${
                          active ? 'border-coral bg-coral' : 'border-slate-300 dark:border-slate-600'
                        }`}
                      >
                        {active && <span className="h-2 w-2 rounded-full bg-white" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row-reverse">
                <button
                  type="button"
                  disabled={processing}
                  onClick={handlePay}
                  className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-coral px-5 text-sm font-bold text-white shadow-sm transition-all hover:bg-coral-600 disabled:opacity-75"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{t.checkout.processing}</span>
                    </>
                  ) : (
                    <span>
                      {t.checkout.payNow} • {formatMoney(draft.totalUsd, 'USD')}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  disabled={processing}
                  onClick={onClose}
                  className="min-h-[48px] rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {t.checkout.cancel}
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};
