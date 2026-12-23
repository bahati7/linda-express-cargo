import { Currency, Hub, OrderRecord, OrderStatus } from '../types';

export const CONTACT_EMAIL = 'lindaexpresscargo3@gmail.com';
export const FACEBOOK_NAME = 'Linda Express Cargo';

export const HUBS: Hub[] = [
  // DRC (7 hubs)
  { id: 'goma', nameFr: 'Goma', nameEn: 'Goma', region: 'drc', code: 'GOM', countryFr: 'RDC', countryEn: 'DRC' },
  { id: 'bukavu', nameFr: 'Bukavu', nameEn: 'Bukavu', region: 'drc', code: 'BKY', countryFr: 'RDC', countryEn: 'DRC' },
  { id: 'bunia', nameFr: 'Bunia', nameEn: 'Bunia', region: 'drc', code: 'BUX', countryFr: 'RDC', countryEn: 'DRC' },
  { id: 'lubumbashi', nameFr: 'Lubumbashi', nameEn: 'Lubumbashi', region: 'drc', code: 'FBM', countryFr: 'RDC', countryEn: 'DRC' },
  { id: 'kolwezi', nameFr: 'Kolwezi', nameEn: 'Kolwezi', region: 'drc', code: 'KWZ', countryFr: 'RDC', countryEn: 'DRC' },
  { id: 'kalemie', nameFr: 'Kalemie', nameEn: 'Kalemie', region: 'drc', code: 'FMI', countryFr: 'RDC', countryEn: 'DRC' },
  { id: 'kinshasa', nameFr: 'Kinshasa', nameEn: 'Kinshasa', region: 'drc', code: 'FIH', countryFr: 'RDC', countryEn: 'DRC' },
  // International (6 hubs)
  { id: 'dubai', nameFr: 'Dubaï', nameEn: 'Dubai', region: 'intl', code: 'DXB', countryFr: 'Émirats Arabes Unis', countryEn: 'UAE' },
  { id: 'china', nameFr: 'Chine (Guangzhou)', nameEn: 'China (Guangzhou)', region: 'intl', code: 'CAN', countryFr: 'Chine', countryEn: 'China' },
  { id: 'senegal', nameFr: 'Sénégal (Dakar)', nameEn: 'Senegal (Dakar)', region: 'intl', code: 'DKR', countryFr: 'Sénégal', countryEn: 'Senegal' },
  { id: 'benin', nameFr: 'Bénin (Cotonou)', nameEn: 'Benin (Cotonou)', region: 'intl', code: 'COO', countryFr: 'Bénin', countryEn: 'Benin' },
  { id: 'uganda', nameFr: 'Ouganda (Kampala)', nameEn: 'Uganda (Kampala)', region: 'intl', code: 'EBB', countryFr: 'Ouganda', countryEn: 'Uganda' },
  { id: 'tanzania', nameFr: 'Tanzanie (Dar es Salaam)', nameEn: 'Tanzania (Dar es Salaam)', region: 'intl', code: 'DAR', countryFr: 'Tanzanie', countryEn: 'Tanzania' },
];

export const AGENT_HUB_IDS = ['goma', 'kinshasa', 'dubai', 'china'] as const;

export const ORDER_STATUSES: OrderStatus[] = [
  'booked',
  'hub_received',
  'in_transit',
  'arrived_hub',
  'delivered',
];

export const STATUS_NEXT_NOTE: Record<
  OrderStatus,
  { fr: string; en: string }
> = {
  booked: {
    fr: 'Commande confirmée et numéro de suivi attribué.',
    en: 'Order confirmed and tracking number assigned.',
  },
  hub_received: {
    fr: 'Colis ou dossier réceptionné et contrôlé au hub d’origine.',
    en: 'Parcel or request received and verified at origin hub.',
  },
  in_transit: {
    fr: 'En transit international vers le hub de destination.',
    en: 'In international transit toward the destination hub.',
  },
  arrived_hub: {
    fr: 'Arrivé au hub de destination — dédouanement et tri terminés.',
    en: 'Arrived at destination hub — clearance and sorting complete.',
  },
  delivered: {
    fr: 'Livré / remis avec succès au bénéficiaire.',
    en: 'Successfully delivered / handed over to recipient.',
  },
};

// Indicative FX rates relative to 1 USD (mock demo rates)
export const FX_TO_USD: Record<Currency, number> = {
  USD: 1,
  EUR: 1.08,
  CDF: 0.00035, // ~2,850 CDF per 1 USD
  AED: 0.2723,  // ~3.6725 AED per 1 USD
  CNY: 0.138,   // ~7.25 CNY per 1 USD
};

export const CURRENCY_META: Record<Currency, { symbol: string; nameFr: string; nameEn: string; decimals: number }> = {
  USD: { symbol: '$', nameFr: 'Dollar US', nameEn: 'US Dollar', decimals: 2 },
  EUR: { symbol: '€', nameFr: 'Euro', nameEn: 'Euro', decimals: 2 },
  CDF: { symbol: 'FC', nameFr: 'Franc Congolais', nameEn: 'Congolese Franc', decimals: 0 },
  AED: { symbol: 'AED', nameFr: 'Dirham EAU', nameEn: 'UAE Dirham', decimals: 2 },
  CNY: { symbol: '¥', nameFr: 'Yuan Chinois', nameEn: 'Chinese Yuan', decimals: 2 },
};

export function getHubById(id: string): Hub {
  return HUBS.find((h) => h.id === id) ?? HUBS[0];
}

export function getHubName(id: string, lang: 'fr' | 'en'): string {
  const hub = getHubById(id);
  return lang === 'fr' ? hub.nameFr : hub.nameEn;
}

export function formatMoney(amount: number, currency: Currency = 'USD'): string {
  const meta = CURRENCY_META[currency];
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: meta.decimals,
    maximumFractionDigits: meta.decimals,
  });
  if (currency === 'USD' || currency === 'EUR' || currency === 'CNY') {
    return `${meta.symbol}${formatted}`;
  }
  return `${formatted} ${meta.symbol}`;
}

export function getIndicativeRate(from: Currency, to: Currency): number {
  if (from === to) return 1;
  return FX_TO_USD[from] / FX_TO_USD[to];
}

export function calculateFreightQuote(
  originHubId: string,
  destinationHubId: string,
  mode: 'air' | 'sea',
  weightKg: number,
  volumeCbm: number
): { amountUsd: number; feeUsd: number; totalUsd: number; etaDays: string; billableLabel: string } {
  const origin = getHubById(originHubId);
  const dest = getHubById(destinationHubId);
  const isInternational = origin.region !== dest.region || (origin.region === 'intl' && dest.region === 'intl');

  if (mode === 'air') {
    const safeWeight = Math.max(1, weightKg);
    const ratePerKg = !isInternational
      ? origin.region === 'drc'
        ? 4.2
        : 6.5
      : originHubId === 'china' || destinationHubId === 'china'
      ? 11.5
      : originHubId === 'dubai' || destinationHubId === 'dubai'
      ? 8.5
      : 9.5;
    const base = Math.round(safeWeight * ratePerKg);
    const fee = Math.max(8, Math.round(base * 0.06));
    return {
      amountUsd: base,
      feeUsd: fee,
      totalUsd: base + fee,
      etaDays: !isInternational ? '2–4' : originHubId === 'dubai' || destinationHubId === 'dubai' ? '5–7' : '7–12',
      billableLabel: `${safeWeight} kg`,
    };
  }

  // Sea freight
  const safeCbm = Math.max(0.2, volumeCbm);
  const ratePerCbm = originHubId === 'china' || destinationHubId === 'china' ? 420 : 340;
  const base = Math.max(95, Math.round(safeCbm * ratePerCbm));
  const fee = Math.max(20, Math.round(base * 0.05));
  return {
    amountUsd: base,
    feeUsd: fee,
    totalUsd: base + fee,
    etaDays: originHubId === 'china' || destinationHubId === 'china' ? '35–50' : '25–40',
    billableLabel: `${safeCbm.toFixed(1)} CBM`,
  };
}

export function calculatePurchasingQuote(itemPriceUsd: number, quantity: number): {
  subtotalUsd: number;
  feeUsd: number;
  totalUsd: number;
  feePercent: number;
} {
  const safePrice = Math.max(1, itemPriceUsd);
  const safeQty = Math.max(1, Math.floor(quantity));
  const subtotalUsd = Math.round(safePrice * safeQty * 100) / 100;
  const feePercent = subtotalUsd >= 1000 ? 6 : subtotalUsd >= 300 ? 8 : 10;
  const feeUsd = Math.max(12, Math.round(subtotalUsd * (feePercent / 100) * 100) / 100);
  return {
    subtotalUsd,
    feeUsd,
    totalUsd: Math.round((subtotalUsd + feeUsd) * 100) / 100,
    feePercent,
  };
}

export function calculateTransferQuote(
  sendCurrency: Currency,
  receiveCurrency: Currency,
  sendAmount: number
): {
  rate: number;
  receiveAmount: number;
  amountUsd: number;
  feeUsd: number;
  totalUsd: number;
} {
  const safeAmount = Math.max(1, sendAmount);
  const rate = getIndicativeRate(sendCurrency, receiveCurrency);
  const receiveAmount = safeAmount * rate;
  const amountUsd = Math.round(safeAmount * FX_TO_USD[sendCurrency] * 100) / 100;
  const feeUsd = Math.max(3, Math.round(amountUsd * 0.025 * 100) / 100);
  return {
    rate,
    receiveAmount,
    amountUsd,
    feeUsd,
    totalUsd: Math.round((amountUsd + feeUsd) * 100) / 100,
  };
}

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'LXC-1024',
    service: 'freight',
    status: 'in_transit',
    originHubId: 'dubai',
    destinationHubId: 'goma',
    customerName: 'Jean-Luc Kambale',
    customerContact: '+243 991 204 881',
    summaryFr: 'Fret Aérien • 18 kg • Électronique & accessoires',
    summaryEn: 'Air Freight • 18 kg • Electronics & accessories',
    amountUsd: 153,
    feeUsd: 9,
    totalUsd: 162,
    paymentMethod: 'mobile_money',
    createdAt: '2026-12-16T09:15:00Z',
    etaDays: '5–7',
    details: {
      mode: 'air',
      weightKg: 18,
      itemCategory: 'Electronics & phone accessories',
    },
    timeline: [
      {
        status: 'booked',
        timestamp: '2026-12-16T09:15:00Z',
        location: 'Dubai (DXB)',
        noteFr: 'Expédition réservée et étiquette AWB générée.',
        noteEn: 'Shipment booked and AWB label generated.',
      },
      {
        status: 'hub_received',
        timestamp: '2026-12-17T14:40:00Z',
        location: 'Dubai (DXB)',
        noteFr: 'Colis pesé (18 kg), scellé et prêt pour le vol cargo.',
        noteEn: 'Parcel weighed (18 kg), sealed, and cleared for cargo flight.',
      },
      {
        status: 'in_transit',
        timestamp: '2026-12-19T06:20:00Z',
        location: 'Entebbe / Transit corridor',
        noteFr: 'En vol cargo via Entebbe vers le hub de Goma.',
        noteEn: 'In air transit via Entebbe toward Goma hub.',
      },
    ],
  },
  {
    id: 'LXC-2048',
    service: 'purchasing',
    status: 'hub_received',
    originHubId: 'china',
    destinationHubId: 'kinshasa',
    customerName: 'Amina Mwamba',
    customerContact: '+243 812 554 310',
    summaryFr: 'Facilitation d’achat • 4 lots pièces détachées (Guangzhou)',
    summaryEn: 'Assisted Purchasing • 4 lots spare parts (Guangzhou)',
    amountUsd: 640,
    feeUsd: 51,
    totalUsd: 691,
    paymentMethod: 'card',
    createdAt: '2026-12-15T11:30:00Z',
    etaDays: '7–12',
    details: {
      productDesc: 'Automotive LED headlights & brake kits (4 lots)',
      productUrl: 'https://www.1688.com/offer/demo-led-kit',
      itemPriceUsd: 160,
      quantity: 4,
    },
    timeline: [
      {
        status: 'booked',
        timestamp: '2026-12-15T11:30:00Z',
        location: 'Kinshasa (FIH)',
        noteFr: 'Demande d’achat validée et paiement fournisseur programmé.',
        noteEn: 'Purchase request approved and supplier payment scheduled.',
      },
      {
        status: 'hub_received',
        timestamp: '2026-12-18T08:05:00Z',
        location: 'China (CAN)',
        noteFr: 'Marchandise réceptionnée et vérifiée au hub de Guangzhou.',
        noteEn: 'Goods received and quality-checked at Guangzhou hub.',
      },
    ],
  },
  {
    id: 'LXC-3091',
    service: 'freight',
    status: 'arrived_hub',
    originHubId: 'china',
    destinationHubId: 'lubumbashi',
    customerName: 'Patrick Ilunga',
    customerContact: '+243 970 882 145',
    summaryFr: 'Fret Maritime • 2.4 CBM • Équipements solaires',
    summaryEn: 'Sea Freight • 2.4 CBM • Solar equipment',
    amountUsd: 1008,
    feeUsd: 50,
    totalUsd: 1058,
    paymentMethod: 'apple_pay',
    createdAt: '2026-11-18T13:00:00Z',
    etaDays: '35–50',
    details: {
      mode: 'sea',
      volumeCbm: 2.4,
      itemCategory: 'Solar panels & inverters',
    },
    timeline: [
      {
        status: 'booked',
        timestamp: '2026-11-18T13:00:00Z',
        location: 'China (CAN)',
        noteFr: 'Réservation de conteneur LCL confirmée (2.4 CBM).',
        noteEn: 'LCL container booking confirmed (2.4 CBM).',
      },
      {
        status: 'hub_received',
        timestamp: '2026-11-21T16:10:00Z',
        location: 'China (CAN)',
        noteFr: 'Chargement et empotage au port de Nansha.',
        noteEn: 'Loaded and consolidated at Nansha port warehouse.',
      },
      {
        status: 'in_transit',
        timestamp: '2026-11-25T04:00:00Z',
        location: 'Indian Ocean → Dar es Salaam',
        noteFr: 'Navire en mer vers le port de Dar es Salaam.',
        noteEn: 'Vessel sailing toward Dar es Salaam port.',
      },
      {
        status: 'arrived_hub',
        timestamp: '2026-12-20T10:30:00Z',
        location: 'Lubumbashi (FBM)',
        noteFr: 'Arrivé au hub de Lubumbashi. Prêt pour enlèvement.',
        noteEn: 'Arrived at Lubumbashi hub. Ready for pickup.',
      },
    ],
  },
  {
    id: 'LXC-4150',
    service: 'transfer',
    status: 'delivered',
    originHubId: 'goma',
    destinationHubId: 'dubai',
    customerName: 'Chantal Kavira',
    customerContact: '+243 998 310 227',
    summaryFr: 'Transfert • 1,500 USD → 5,509 AED',
    summaryEn: 'Transfer • 1,500 USD → 5,509 AED',
    amountUsd: 1500,
    feeUsd: 37.5,
    totalUsd: 1537.5,
    paymentMethod: 'mobile_money',
    createdAt: '2026-12-19T12:00:00Z',
    etaDays: '< 1',
    details: {
      sendCurrency: 'USD',
      receiveCurrency: 'AED',
      sendAmount: 1500,
      receiveAmount: 5508.63,
      fxRate: 3.6724,
      recipientName: 'Hassan Al-Mansoori',
      payoutMethod: 'Bank / Cash pickup',
    },
    timeline: [
      {
        status: 'booked',
        timestamp: '2026-12-19T12:00:00Z',
        location: 'Goma (GOM)',
        noteFr: 'Ordre de transfert enregistré et taux verrouillé.',
        noteEn: 'Transfer order created and indicative rate locked.',
      },
      {
        status: 'delivered',
        timestamp: '2026-12-19T15:10:00Z',
        location: 'Dubai (DXB)',
        noteFr: 'Fonds versés au bénéficiaire à Dubaï.',
        noteEn: 'Funds paid out to beneficiary in Dubai.',
      },
    ],
  },
  {
    id: 'LXC-5208',
    service: 'flight',
    status: 'booked',
    originHubId: 'kinshasa',
    destinationHubId: 'senegal',
    customerName: 'Marc Tshimanga',
    customerContact: 'marc.t@demo-mail.cd',
    summaryFr: 'Billet d’avion • Kinshasa → Dakar (Aller-Retour)',
    summaryEn: 'Flight Ticket • Kinshasa → Dakar (Round-trip)',
    amountUsd: 780,
    feeUsd: 25,
    totalUsd: 805,
    paymentMethod: 'google_pay',
    createdAt: '2026-12-20T17:45:00Z',
    etaDays: '1–2',
    details: {
      travelType: 'flight',
      departureDate: '2027-01-12',
      returnDate: '2027-01-22',
      travelers: 1,
      destinationCountry: 'Sénégal',
      cabinOrRoom: 'Economy',
    },
    timeline: [
      {
        status: 'booked',
        timestamp: '2026-12-20T17:45:00Z',
        location: 'Kinshasa (FIH)',
        noteFr: 'Demande de réservation reçue. Devis billet confirmé.',
        noteEn: 'Booking request received. Flight fare confirmed.',
      },
    ],
  },
];
