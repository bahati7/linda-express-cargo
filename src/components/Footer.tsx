import React from 'react';
import { Mail, ShieldCheck } from 'lucide-react';
import { AppView, Language } from '../types';
import { COPY } from '../data/i18n';
import { CONTACT_EMAIL, FACEBOOK_NAME } from '../data/mockData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  view: AppView;
  onNavigate: (view: AppView) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, view, onNavigate }) => {
  const t = COPY[lang];

  return (
    <footer className="mt-10 border-t border-slate-200 bg-navy text-white pb-24 md:pb-8 dark:border-slate-800 no-print">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <BrandLogo inverted showTagline />
            <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-300">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 text-sm sm:flex-row sm:items-center sm:gap-5">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex min-h-[40px] items-center gap-2 text-slate-200 transition-colors hover:text-coral-200"
            >
              <Mail className="h-4 w-4 text-coral shrink-0" />
              <span className="truncate">{CONTACT_EMAIL}</span>
            </a>
            <span className="inline-flex min-h-[40px] items-center gap-2 text-slate-200">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-extrabold text-navy">
                f
              </span>
              <span>{FACEBOOK_NAME}</span>
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} Linda Express Cargo. {t.footer.rights}{' '}
            <span className="text-slate-500">• {t.footer.demoNote}</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(view === 'agent' ? 'home' : 'agent')}
            className="inline-flex min-h-[38px] self-start items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 font-semibold text-coral-200 transition-colors hover:bg-coral hover:text-white sm:self-auto"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{view === 'agent' ? t.agentToggleToClient : t.agentToggleToAgent}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
