import React from 'react';
import { Calculator, ClipboardList, Home, MapPin } from 'lucide-react';
import { AppView, Language } from '../types';
import { COPY } from '../data/i18n';

interface BottomNavProps {
  view: AppView;
  lang: Language;
  ordersCount: number;
  onNavigate: (view: AppView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  view,
  lang,
  ordersCount,
  onNavigate,
}) => {
  const t = COPY[lang];

  const items: { id: AppView; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'home', label: t.nav.home, icon: <Home className="h-5 w-5" /> },
    { id: 'quote', label: t.nav.quote, icon: <Calculator className="h-5 w-5" /> },
    { id: 'track', label: t.nav.track, icon: <MapPin className="h-5 w-5" /> },
    {
      id: 'orders',
      label: t.nav.orders,
      icon: <ClipboardList className="h-5 w-5" />,
      badge: ordersCount,
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-[#08172B]/95 safe-bottom no-print"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 px-2 pt-1.5 pb-1">
        {items.map((item) => {
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition-colors ${
                active
                  ? 'text-coral'
                  : 'text-slate-500 hover:text-navy dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {active && (
                <span className="absolute top-0 h-0.5 w-8 rounded-full bg-coral" />
              )}
              <span className="relative">
                {item.icon}
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-navy px-1 text-[10px] font-bold text-white dark:bg-coral">
                    {item.badge > 9 ? '9+' : item.badge}
                  </span>
                )}
              </span>
              <span className="text-[11px] font-semibold leading-tight truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
