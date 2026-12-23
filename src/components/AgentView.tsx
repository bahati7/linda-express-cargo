import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Language, OrderRecord } from '../types';
import { COPY, STATUS_LABELS } from '../data/i18n';
import { AGENT_HUB_IDS, ORDER_STATUSES, getHubName } from '../data/mockData';
import { ServiceIcon, StatusBadge } from './StatusBadge';

interface AgentViewProps {
  lang: Language;
  orders: OrderRecord[];
  onAdvanceStatus: (orderId: string, hubId?: string) => void;
  onTrackOrder: (code: string) => void;
  onExitAgent: () => void;
}

export const AgentView: React.FC<AgentViewProps> = ({
  lang,
  orders,
  onAdvanceStatus,
  onTrackOrder,
  onExitAgent,
}) => {
  const t = COPY[lang];
  const [selectedHub, setSelectedHub] = useState<string>('all');
  const [lastToast, setLastToast] = useState<string | null>(null);

  const hubFiltered =
    selectedHub === 'all'
      ? orders
      : orders.filter(
          (o) => o.originHubId === selectedHub || o.destinationHubId === selectedHub
        );

  const stats = {
    total: hubFiltered.length,
    transit: hubFiltered.filter((o) => o.status === 'in_transit' || o.status === 'hub_received').length,
    delivered: hubFiltered.filter((o) => o.status === 'delivered').length,
  };

  const handleAdvance = (order: OrderRecord) => {
    const idx = ORDER_STATUSES.indexOf(order.status);
    if (idx < 0 || idx >= ORDER_STATUSES.length - 1) return;
    const nextStatus = ORDER_STATUSES[idx + 1];
    const actingHub = selectedHub === 'all' ? undefined : selectedHub;
    onAdvanceStatus(order.id, actingHub);
    setLastToast(`${t.agent.updatedToast} ${order.id} → ${STATUS_LABELS[nextStatus][lang]}`);
    window.setTimeout(() => setLastToast(null), 2600);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10 animate-fade-in">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-navy via-navy-800 to-navy-950 p-5 text-white shadow-soft sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/25 px-3 py-1 text-xs font-bold text-coral-100">
              <ShieldCheck className="h-3.5 w-3.5 text-coral" />
              {t.agent.eyebrow}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{t.agent.title}</h1>
            <p className="mt-2 text-sm text-slate-200">{t.agent.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onExitAgent}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-bold text-white transition-colors hover:bg-white/20"
          >
            {t.agentToggleToClient}
          </button>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { label: t.agent.statsTotal, value: stats.total },
            { label: t.agent.statsTransit, value: stats.transit },
            { label: t.agent.statsDelivered, value: stats.delivered },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-white/10 p-3 text-center sm:p-4">
              <div className="text-2xl font-extrabold text-coral-200 sm:text-3xl">{s.value}</div>
              <div className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Toast */}
      {lastToast && (
        <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200 animate-fade-up">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>{lastToast}</span>
        </div>
      )}

      {/* Hub Filter Tabs */}
      <div className="mt-6 mb-4 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
        <button
          type="button"
          onClick={() => setSelectedHub('all')}
          className={`min-h-[44px] shrink-0 rounded-xl border px-4 text-xs font-bold transition-colors ${
            selectedHub === 'all'
              ? 'border-coral bg-coral text-white'
              : 'border-slate-200 bg-white text-navy hover:border-coral dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          {t.agent.allHubs}
        </button>
        {AGENT_HUB_IDS.map((hubId) => {
          const active = selectedHub === hubId;
          return (
            <button
              key={hubId}
              type="button"
              onClick={() => setSelectedHub(hubId)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-4 text-xs font-bold transition-colors ${
                active
                  ? 'border-coral bg-coral text-white'
                  : 'border-slate-200 bg-white text-navy hover:border-coral dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>{getHubName(hubId, lang)}</span>
            </button>
          );
        })}
      </div>

      {/* Orders Queue */}
      {hubFiltered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          {t.agent.emptyHub}
        </div>
      ) : (
        <div className="space-y-3.5">
          {hubFiltered.map((order) => {
            const idx = ORDER_STATUSES.indexOf(order.status);
            const isComplete = idx >= ORDER_STATUSES.length - 1;
            const nextStatus = !isComplete ? ORDER_STATUSES[idx + 1] : null;

            return (
              <div
                key={order.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2.5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy dark:bg-slate-800 dark:text-coral">
                      <ServiceIcon service={order.service} className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-base font-extrabold text-navy dark:text-white">
                        {order.id}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {order.customerName} • {getHubName(order.originHubId, lang)} →{' '}
                        {getHubName(order.destinationHubId, lang)}
                      </div>
                    </div>
                  </div>
                  <StatusBadge status={order.status} lang={lang} />
                </div>

                <div className="mt-3 text-sm text-slate-700 dark:text-slate-200">
                  {lang === 'fr' ? order.summaryFr : order.summaryEn}
                </div>

                {/* Progress Bar */}
                <div className="mt-3 grid grid-cols-5 gap-1">
                  {ORDER_STATUSES.map((s, stepIdx) => (
                    <div
                      key={s}
                      className={`h-1.5 rounded-full transition-colors ${
                        stepIdx <= idx ? 'bg-coral' : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => onTrackOrder(order.id)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 text-xs font-bold text-navy transition-colors hover:border-coral hover:text-coral dark:border-slate-700 dark:text-slate-200"
                  >
                    <span>{t.agent.viewInTrack}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {isComplete ? (
                    <span className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-emerald-50 px-4 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{t.agent.completedLabel}</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleAdvance(order)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-coral px-5 text-xs font-bold text-white shadow-sm transition-all hover:bg-coral-600 active:scale-[0.98]"
                    >
                      <span>
                        {t.agent.advanceBtn}: {nextStatus ? STATUS_LABELS[nextStatus][lang] : ''}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
