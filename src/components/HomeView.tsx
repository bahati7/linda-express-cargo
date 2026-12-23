import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Globe2,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { AppView, Language, ServiceType } from '../types';
import { COPY, SERVICE_META } from '../data/i18n';
import { CONTACT_EMAIL, FACEBOOK_NAME, HUBS } from '../data/mockData';
import { ServiceIcon } from './StatusBadge';

interface HomeViewProps {
  lang: Language;
  onQuickTrack: (code: string) => void;
  onStartQuote: (service: ServiceType) => void;
  onNavigate: (view: AppView) => void;
}

const SERVICE_ORDER: ServiceType[] = [
  'freight',
  'purchasing',
  'flight',
  'visa_hotel',
  'transfer',
];

const QUICK_CODES = ['LXC-1024', 'LXC-2048', 'LXC-3091'];

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  onQuickTrack,
  onStartQuote,
  onNavigate,
}) => {
  const t = COPY[lang];
  const [trackInput, setTrackInput] = useState('');

  const drcHubs = HUBS.filter((h) => h.region === 'drc');
  const intlHubs = HUBS.filter((h) => h.region === 'intl');

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = trackInput.trim().toUpperCase();
    onQuickTrack(cleaned || 'LXC-1024');
  };

  return (
    <div className="space-y-12 pb-12 sm:space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy text-white">
        <img
          src="/images/hero-logistics.jpg"
          alt="Linda Express Cargo international port and air freight"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-navy-900/85 via-navy/75 to-navy-950/95 md:bg-gradient-to-r md:from-navy-950/95 md:via-navy/80 md:to-navy/35"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:py-20">
          <div className="max-w-2xl animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-coral-100 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-coral" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl">
              {t.hero.title}
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-200 sm:text-base">
              {t.hero.subtitle}
            </p>

            {/* Instant Tracking Lookup Card */}
            <div className="mt-7 rounded-2xl border border-white/15 bg-white p-3 text-navy shadow-lift dark:bg-slate-900 dark:text-white dark:border-slate-700 sm:p-4">
              <label
                htmlFor="hero-track-input"
                className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                <MapPin className="h-3.5 w-3.5 text-coral" />
                {t.hero.trackLabel}
              </label>

              <form onSubmit={handleTrackSubmit} className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="hero-track-input"
                    type="text"
                    value={trackInput}
                    onChange={(e) => setTrackInput(e.target.value)}
                    placeholder={t.hero.trackPlaceholder}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm font-semibold uppercase tracking-wide text-navy placeholder:font-normal placeholder:normal-case placeholder:text-slate-400 focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/25 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-coral px-6 text-sm font-bold text-white shadow-sm transition-all hover:bg-coral-600 active:scale-[0.98]"
                >
                  <span>{t.hero.trackBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-medium text-slate-500 dark:text-slate-400">
                  {t.hero.tryCodes}
                </span>
                {QUICK_CODES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onQuickTrack(code)}
                    className="min-h-[32px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs font-semibold text-navy transition-colors hover:border-coral hover:bg-coral-50 hover:text-coral dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-coral"
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {/* Secondary Hero Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartQuote('freight')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-navy shadow-sm transition-all hover:bg-slate-100 active:scale-[0.98]"
              >
                <span>{t.hero.ctaQuote}</span>
                <ArrowRight className="h-4 w-4 text-coral" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('agent')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <ShieldCheck className="h-4 w-4 text-coral" />
                <span>{t.agentToggleToAgent}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              icon: <Zap className="h-5 w-5 text-coral" />,
              title: t.trust.speed,
              sub: t.trust.speedSub,
            },
            {
              icon: <ShieldCheck className="h-5 w-5 text-coral" />,
              title: t.trust.safety,
              sub: t.trust.safetySub,
            },
            {
              icon: <Globe2 className="h-5 w-5 text-coral" />,
              title: t.trust.network,
              sub: t.trust.networkSub,
            },
            {
              icon: <Clock className="h-5 w-5 text-coral" />,
              title: t.trust.support,
              sub: t.trust.supportSub,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-coral-50 dark:bg-coral-950/50">
                {item.icon}
              </div>
              <div className="text-sm font-bold text-navy dark:text-white leading-snug">
                {item.title}
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-snug">
                {item.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Services */}
      <section id="services" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
            <span className="h-[2px] w-5 rounded-full bg-coral" />
            {t.services.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy dark:text-white sm:text-3xl">
            {t.services.title}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_ORDER.map((svc, idx) => {
            const meta = SERVICE_META[svc];
            const isFeatured = idx === 0;
            return (
              <button
                key={svc}
                type="button"
                onClick={() => onStartQuote(svc)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft active:scale-[0.99] ${
                  isFeatured
                    ? 'border-navy bg-navy text-white sm:col-span-2 lg:col-span-1 dark:border-coral/40 dark:bg-[#0D2A4D]'
                    : 'border-slate-200/90 bg-white text-navy hover:border-coral/60 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:border-coral/60'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${
                        isFeatured
                          ? 'bg-coral text-white'
                          : 'bg-navy-50 text-navy dark:bg-slate-800 dark:text-coral'
                      }`}
                    >
                      <ServiceIcon service={svc} className="h-6 w-6" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        isFeatured
                          ? 'bg-white/15 text-coral-100'
                          : 'bg-coral-50 text-coral-700 dark:bg-coral-950/50 dark:text-coral-200'
                      }`}
                    >
                      {lang === 'fr' ? meta.badgeFr : meta.badgeEn}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug">
                    {lang === 'fr' ? meta.titleFr : meta.titleEn}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isFeatured ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lang === 'fr' ? meta.descFr : meta.descEn}
                  </p>
                </div>

                <div
                  className={`mt-5 inline-flex items-center gap-1.5 text-sm font-bold ${
                    isFeatured ? 'text-coral-200' : 'text-coral'
                  }`}
                >
                  <span>{t.services.action}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Hub Network */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
                <span className="h-[2px] w-5 rounded-full bg-coral" />
                {t.network.eyebrow}
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy dark:text-white">
                {t.network.title}
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.network.footerNote}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* DRC */}
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-navy dark:text-slate-200">
                  {t.network.drc}
                </span>
                <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-white dark:bg-coral">
                  {drcHubs.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {drcHubs.map((hub) => (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => onStartQuote('freight')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-navy transition-colors hover:border-coral hover:text-coral dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <MapPin className="h-3.5 w-3.5 text-coral" />
                    <span>{lang === 'fr' ? hub.nameFr : hub.nameEn}</span>
                    <span className="font-mono text-[10px] text-slate-400">{hub.code}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* International */}
            <div className="rounded-2xl bg-coral-50/70 p-4 dark:bg-coral-950/25">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-navy dark:text-slate-200">
                  {t.network.intl}
                </span>
                <span className="rounded-full bg-coral px-2.5 py-0.5 text-xs font-bold text-white">
                  {intlHubs.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {intlHubs.map((hub) => (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => onStartQuote('freight')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-coral-200/80 bg-white px-3 text-sm font-semibold text-navy transition-colors hover:border-coral hover:text-coral dark:border-coral-900/60 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <Globe2 className="h-3.5 w-3.5 text-coral" />
                    <span>{lang === 'fr' ? hub.nameFr : hub.nameEn}</span>
                    <span className="font-mono text-[10px] text-slate-400">{hub.code}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Direct Contact */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 rounded-3xl bg-navy p-6 text-white shadow-soft lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral-200">
              <span className="h-[2px] w-5 rounded-full bg-coral" />
              {t.about.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">{t.about.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
              {t.about.p1}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.about.p2}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm lg:col-span-5">
            <div>
              <h3 className="text-base font-bold text-white">{t.about.contactTitle}</h3>
              <div className="mt-4 space-y-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex min-h-[48px] items-center gap-3 rounded-xl bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-coral text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-slate-300">
                      {t.about.emailLabel}
                    </div>
                    <div className="truncate font-semibold">{CONTACT_EMAIL}</div>
                  </div>
                </a>

                <div className="flex min-h-[48px] items-center gap-3 rounded-xl bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-navy font-extrabold text-base">
                    f
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-slate-300">
                      {t.about.facebookLabel}
                    </div>
                    <div className="truncate font-semibold">{FACEBOOK_NAME}</div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('agent')}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-coral/60 bg-coral/20 px-4 text-xs font-bold text-white transition-colors hover:bg-coral"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{t.agentToggleToAgent}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
