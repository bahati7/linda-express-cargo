import React, { useState } from 'react';
import { ArrowRight, Receipt, RotateCcw } from 'lucide-react';
import { Language, OrderRecord, ServiceType } from '../types';
import { COPY, SERVICE_META } from '../data/i18n';
import { formatMoney, getHubName } from '../data/mockData';
import { formatShortDate } from '../utils/storage';
import { ServiceIcon, StatusBadge } from './StatusBadge';

interface OrdersViewProps {
  lang: Language;
  orders: OrderRecord[];
  onTrackOrder: (code: string) => void;
  onViewReceipt: (order: OrderRecord) => void;
  onResetDemo: () => void;
}

const FILTER_OPTIONS: ('all' | ServiceType)[] = [
  'all',
  'freight',
  'purchasing',
  'flight',
  'visa_hotel',
  'transfer',
];

export const OrdersView: React.FC<OrdersViewProps> = ({
  lang,
  orders,
  onTrackOrder,
  onViewReceipt,
  onResetDemo,
}) => {
  const t = COPY[lang];
  const [filter, setFilter] = useState<'all' | ServiceType>('all');

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.service === filter);

  const handleReset = () => {
    if (window.confirm(t.orders.resetConfirm)) {
      onResetDemo();
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10 animate-fade-in">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
            <span className="h-[2px] w-5 rounded-full bg-coral" />
            {t.orders.eyebrow}
          </div>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-navy dark:text-white sm:text-3xl">
            {t.orders.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {t.orders.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-600 transition-colors hover:border-coral hover:text-coral dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t.orders.resetDemo}</span>
        </button>
      </div>

      {/* Filter Chips */}
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
        {FILTER_OPTIONS.map((opt) => {
          const active = filter === opt;
          const label =
            opt === 'all'
              ? `${t.orders.all} (${orders.length})`
              : lang === 'fr'
              ? SERVICE_META[opt].shortFr
              : SERVICE_META[opt].shortEn;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setFilter(opt)}
              className={`min-h-[40px] shrink-0 rounded-xl border px-3.5 text-xs font-bold transition-colors ${
                active
                  ? 'border-navy bg-navy text-white dark:border-coral dark:bg-coral'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-coral/60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          {t.orders.empty}
        </div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-card transition-shadow hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2.5">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy dark:bg-slate-800 dark:text-coral">
                    <ServiceIcon service={order.service} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-base font-extrabold text-navy dark:text-white">
                        {order.id}
                      </span>
                      {order.isUserCreated && (
                        <span className="rounded-full bg-coral px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                          {t.orders.newBadge}
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {getHubName(order.originHubId, lang)} →{' '}
                      {getHubName(order.destinationHubId, lang)} •{' '}
                      {formatShortDate(order.createdAt, lang)}
                    </div>
                  </div>
                </div>
                <StatusBadge status={order.status} lang={lang} />
              </div>

              <div className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                {lang === 'fr' ? order.summaryFr : order.summaryEn}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                <div className="text-sm font-extrabold text-navy dark:text-white">
                  {formatMoney(order.totalUsd, 'USD')}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onViewReceipt(order)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-bold text-navy transition-colors hover:border-coral hover:text-coral dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Receipt className="h-3.5 w-3.5" />
                    <span>{t.orders.receiptAction}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onTrackOrder(order.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-navy px-4 text-xs font-bold text-white transition-colors hover:bg-coral dark:bg-coral dark:hover:bg-coral-600"
                  >
                    <span>{t.orders.trackAction}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
