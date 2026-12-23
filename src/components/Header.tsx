import React from 'react';
import { Moon, ShieldCheck, Sun } from 'lucide-react';
import { AppView, Language } from '../types';
import { COPY } from '../data/i18n';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Language;
  isDark: boolean;
  view: AppView;
  onNavigate: (view: AppView) => void;
  onToggleLang: () => void;
  onToggleDark: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  isDark,
  view,
  onNavigate,
  onToggleLang,
  onToggleDark,
}) => {
  const t = COPY[lang];
  const isAgent = view === 'agent';

  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'quote', label: t.nav.quote },
    { id: 'track', label: t.nav.track },
    { id: 'orders', label: t.nav.orders },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#08172B]/95 no-print">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex min-h-[44px] items-center rounded-xl pr-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          aria-label="Linda Express Cargo Home"
        >
          <BrandLogo compact />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`min-h-[40px] rounded-xl px-4 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-navy text-white dark:bg-coral dark:text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-navy dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onNavigate(isAgent ? 'home' : 'agent')}
            className={`hidden lg:inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all ${
              isAgent
                ? 'border-coral bg-coral text-white shadow-sm'
                : 'border-slate-200 bg-slate-50 text-navy hover:border-coral hover:text-coral dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-coral'
            }`}
          >
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>{isAgent ? t.agentToggleToClient : t.agentToggleToAgent}</span>
          </button>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex h-11 min-w-[52px] items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold tracking-wide text-navy transition-colors hover:border-coral hover:bg-coral-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-coral"
            aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
            title={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            <span className={lang === 'fr' ? 'text-coral' : 'opacity-50'}>FR</span>
            <span className="opacity-30">/</span>
            <span className={lang === 'en' ? 'text-coral' : 'opacity-50'}>EN</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleDark}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-navy transition-colors hover:border-coral hover:text-coral dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:border-coral"
            aria-label={isDark ? 'Enable light mode' : 'Enable dark mode'}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
