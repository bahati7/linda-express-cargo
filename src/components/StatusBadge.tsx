import React from 'react';
import {
  ArrowLeftRight,
  Building2,
  Package,
  Plane,
  ShoppingBag,
} from 'lucide-react';
import { Language, OrderStatus, ServiceType } from '../types';
import { STATUS_LABELS } from '../data/i18n';

export const StatusBadge: React.FC<{ status: OrderStatus; lang: Language }> = ({
  status,
  lang,
}) => {
  const styles: Record<OrderStatus, string> = {
    booked:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
    hub_received:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-800/70',
    in_transit:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/50 dark:text-sky-200 dark:border-sky-800/70',
    arrived_hub:
      'bg-coral-50 text-coral-700 border-coral-200 dark:bg-coral-950/50 dark:text-coral-200 dark:border-coral-800/70',
    delivered:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800/70',
  };

  const dotColors: Record<OrderStatus, string> = {
    booked: 'bg-slate-500',
    hub_received: 'bg-amber-500',
    in_transit: 'bg-sky-500',
    arrived_hub: 'bg-coral',
    delivered: 'bg-emerald-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColors[status]}`} />
      {STATUS_LABELS[status][lang]}
    </span>
  );
};

export const ServiceIcon: React.FC<{
  service: ServiceType;
  className?: string;
}> = ({ service, className = 'h-5 w-5' }) => {
  switch (service) {
    case 'freight':
      return <Package className={className} />;
    case 'purchasing':
      return <ShoppingBag className={className} />;
    case 'flight':
      return <Plane className={className} />;
    case 'visa_hotel':
      return <Building2 className={className} />;
    case 'transfer':
      return <ArrowLeftRight className={className} />;
  }
};
