export type Language = 'fr' | 'en';

export type AppView = 'home' | 'quote' | 'track' | 'orders' | 'agent';

export type ServiceType = 'freight' | 'purchasing' | 'flight' | 'visa_hotel' | 'transfer';

export type FreightMode = 'air' | 'sea';

export type OrderStatus =
  | 'booked'
  | 'hub_received'
  | 'in_transit'
  | 'arrived_hub'
  | 'delivered';

export type Currency = 'USD' | 'EUR' | 'CDF' | 'AED' | 'CNY';

export type PaymentMethod = 'card' | 'apple_pay' | 'google_pay' | 'mobile_money';

export interface Hub {
  id: string;
  nameFr: string;
  nameEn: string;
  region: 'drc' | 'intl';
  code: string;
  countryFr: string;
  countryEn: string;
}

export interface TimelineEvent {
  status: OrderStatus;
  timestamp: string; // ISO string
  location: string;
  noteFr: string;
  noteEn: string;
}

export interface OrderDetails {
  // Cargo
  mode?: FreightMode;
  weightKg?: number;
  volumeCbm?: number;
  itemCategory?: string;
  // Assisted Purchasing
  productUrl?: string;
  productDesc?: string;
  itemPriceUsd?: number;
  quantity?: number;
  // Flight / Visa & Hotel
  travelType?: 'flight' | 'visa' | 'hotel' | 'visa_hotel';
  departureDate?: string;
  returnDate?: string;
  travelers?: number;
  destinationCountry?: string;
  cabinOrRoom?: string;
  // Money Transfer
  sendCurrency?: Currency;
  receiveCurrency?: Currency;
  sendAmount?: number;
  receiveAmount?: number;
  fxRate?: number;
  recipientName?: string;
  payoutMethod?: string;
}

export interface OrderRecord {
  id: string; // tracking code e.g. LXC-1024
  service: ServiceType;
  status: OrderStatus;
  originHubId: string;
  destinationHubId: string;
  customerName: string;
  customerContact: string;
  summaryFr: string;
  summaryEn: string;
  amountUsd: number;
  feeUsd: number;
  totalUsd: number;
  paymentMethod: PaymentMethod;
  createdAt: string; // ISO
  etaDays: string;
  details: OrderDetails;
  timeline: TimelineEvent[];
  isUserCreated?: boolean;
}

export interface QuoteDraft {
  service: ServiceType;
  originHubId: string;
  destinationHubId: string;
  customerName: string;
  customerContact: string;
  summaryFr: string;
  summaryEn: string;
  amountUsd: number;
  feeUsd: number;
  totalUsd: number;
  etaDays: string;
  details: OrderDetails;
}
