import { Language, OrderRecord } from '../types';
import { INITIAL_ORDERS } from '../data/mockData';

const ORDERS_KEY = 'linda_express_orders_v1';
const LANG_KEY = 'linda_express_lang_v1';
const THEME_KEY = 'linda_express_theme_v1';

export function loadOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_ORDERS));
      return INITIAL_ORDERS;
    }
    const parsed = JSON.parse(raw) as OrderRecord[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_ORDERS;
    }
    return parsed;
  } catch {
    return INITIAL_ORDERS;
  }
}

export function saveOrders(orders: OrderRecord[]): void {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // Ignore quota errors in restricted browsing modes
  }
}

export function resetOrdersToDefault(): OrderRecord[] {
  saveOrders(INITIAL_ORDERS);
  return INITIAL_ORDERS;
}

export function loadLanguage(): Language {
  try {
    const raw = localStorage.getItem(LANG_KEY);
    return raw === 'en' ? 'en' : 'fr';
  } catch {
    return 'fr';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // ignore
  }
}

export function loadDarkMode(): boolean {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === 'dark') return true;
    if (raw === 'light') return false;
    return false; // Default clean high-contrast light mode per spec
  } catch {
    return false;
  }
}

export function saveDarkMode(isDark: boolean): void {
  try {
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  } catch {
    // ignore
  }
}

export function generateTrackingCode(existing: OrderRecord[]): string {
  const used = new Set(existing.map((o) => o.id));
  for (let i = 0; i < 40; i++) {
    const num = Math.floor(1100 + Math.random() * 8800);
    const code = `LXC-${num}`;
    if (!used.has(code)) return code;
  }
  return `LXC-${Date.now().toString().slice(-4)}`;
}

export function formatShortDate(iso: string, lang: Language): string {
  try {
    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}
