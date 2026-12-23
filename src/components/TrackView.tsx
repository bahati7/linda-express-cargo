import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  MapPin,
  PackageSearch,
  Search,
} from 'lucide-react';
import { Language, OrderRecord } from '../types';
import { COPY, SERVICE_META, STATUS_LABELS } from '../data/i18n';
import { ORDER_STATUSES, formatMoney, getHubName } from '../data/mockData';
import { formatShortDate } from '../utils/storage';
import { ServiceIcon, StatusBadge } from './StatusBadge';

interface TrackViewProps {
  lang: Language;
  orders: OrderRecord[];
  activeCode: string;
  onSelectCode: (code: string) => void;
  onOpenOrders: () => void;
}

export const TrackView: React.FC<TrackViewProps> = ({
  lang,
  orders,
  activeCode,
  onSelectCode,
  onOpenOrders,
}) => {
  const t = COPY[lang];
  const [query, setQuery] = useState(activeCode);

  useEffect(() => {
    setQuery(activeCode);
  }, [activeCode]);

  const foundOrder = orders.find(
    (o) => o.id.toUpperCase() === activeCode.trim().toUpperCase()
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectCode(query.trim().toUpperCase());
  };

  const currentIdx = foundOrder ? ORDER_STATUSES.indexOf(foundOrder.status) : -1;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10 animate-fade-in">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
          <span className="h-[2px] w-5 rounded-full bg-coral" />
          {t.track.eyebrow}
        </div>
        <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-navy dark:text-white sm:text-3xl">
          {t.track.title}
        </h1>
      </div>

      {/* Search Card */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.track.placeholder}
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 font-mono text-sm font-bold uppercase tracking-wider text-navy focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-coral px-6 text-sm font-bold text-white transition-colors hover:bg-coral-600"
          >
            <span>{t.track.searchBtn}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Quick Select */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.track.quickSelect}:
          </span>
          {orders.slice(0, 6).map((o) => {
            const active = o.id === foundOrder?.id;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => onSelectCode(o.id)}
                className={`min-h-[34px] rounded-lg border px-2.5 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? 'border-navy bg-navy text-white dark:border-coral dark:bg-coral'
                    : 'border-slate-200 bg-slate-50 text-navy hover:border-coral hover:text-coral dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {o.id}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {foundOrder ? (
        <div className="mt-6 space-y-5">
          {/* Summary Banner */}
          <div className="rounded-3xl bg-navy p-5 text-white shadow-soft sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xl font-extrabold tracking-wider sm:text-2xl">
                    {foundOrder.id}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-coral-100">
                    <ServiceIcon service={foundOrder.service} className="h-3.5 w-3.5" />
                    {lang === 'fr'
                      ? SERVICE_META[foundOrder.service].shortFr
                      : SERVICE_META[foundOrder.service].shortEn}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-200">
                  {lang === 'fr' ? foundOrder.summaryFr : foundOrder.summaryEn}
                </p>
              </div>
              <StatusBadge status={foundOrder.status} lang={lang} />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 sm:grid-cols-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400">
                  {t.quote.origin}
                </div>
                <div className="mt-0.5 text-sm font-bold">
                  {getHubName(foundOrder.originHubId, lang)}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400">
                  {t.quote.destination}
                </div>
                <div className="mt-0.5 text-sm font-bold">
                  {getHubName(foundOrder.destinationHubId, lang)}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400">
                  {t.track.eta}
                </div>
                <div className="mt-0.5 inline-flex items-center gap-1 text-sm font-bold text-coral-200">
                  <Clock className="h-3.5 w-3.5" />
                  {foundOrder.etaDays} {t.quote.daysUnit}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400">
                  {t.quote.totalDue}
                </div>
                <div className="mt-0.5 text-sm font-bold">
                  {formatMoney(foundOrder.totalUsd, 'USD')}
                </div>
              </div>
            </div>
          </div>

          {/* Milestone Timeline */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <h2 className="mb-5 text-base font-bold text-navy dark:text-white">
              {t.track.timelineTitle}
            </h2>

            <ol className="relative space-y-5">
              {ORDER_STATUSES.map((status, idx) => {
                const completed = idx <= currentIdx;
                const isCurrent = idx === currentIdx;
                const matchingEvent = [...foundOrder.timeline]
                  .reverse()
                  .find((ev) => ev.status === status);
                const isLast = idx === ORDER_STATUSES.length - 1;

                return (
                  <li key={status} className="relative flex gap-4">
                    {/* Vertical connector */}
                    {!isLast && (
                      <span
                        className={`absolute left-[15px] top-8 h-[calc(100%+4px)] w-0.5 ${
                          idx < currentIdx ? 'bg-coral' : 'bg-slate-200 dark:bg-slate-700'
                        }`}
                        aria-hidden="true"
                      />
                    )}

                    {/* Step node */}
                    <div
                      className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                        isCurrent
                          ? 'border-coral bg-coral text-white ring-4 ring-coral/20'
                          : completed
                          ? 'border-navy bg-navy text-white dark:border-coral dark:bg-coral'
                          : 'border-slate-300 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-900'
                      }`}
                    >
                      {completed ? (
                        <Check className="h-4 w-4 stroke-[3]" />
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                      )}
                    </div>

                    {/* Step content */}
                    <div className="min-w-0 flex-1 pb-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-sm font-bold ${
                            completed
                              ? 'text-navy dark:text-white'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {STATUS_LABELS[status][lang]}
                        </span>
                        {matchingEvent && (
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {formatShortDate(matchingEvent.timestamp, lang)}
                          </span>
                        )}
                      </div>

                      {matchingEvent ? (
                        <div className="mt-1 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                          <div className="flex items-center gap-1 font-semibold text-navy dark:text-coral-200">
                            <MapPin className="h-3.5 w-3.5 text-coral" />
                            <span>{matchingEvent.location}</span>
                          </div>
                          <p className="mt-1 leading-relaxed">
                            {lang === 'fr' ? matchingEvent.noteFr : matchingEvent.noteEn}
                          </p>
                        </div>
                      ) : (
                        <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                          {t.track.pendingStep}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-6 flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={onOpenOrders}
                className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-bold text-coral hover:underline"
              >
                <span>{t.track.openOrders}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
          <PackageSearch className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-3 text-lg font-bold text-navy dark:text-white">
            {t.track.notFoundTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.track.notFoundSub}
          </p>
        </div>
      )}
    </div>
  );
};
