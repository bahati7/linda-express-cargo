import { useEffect, useState } from 'react';
import {
  AppView,
  Language,
  OrderRecord,
  PaymentMethod,
  QuoteDraft,
  ServiceType,
} from './types';
import { ORDER_STATUSES, STATUS_NEXT_NOTE, getHubById } from './data/mockData';
import {
  generateTrackingCode,
  loadDarkMode,
  loadLanguage,
  loadOrders,
  resetOrdersToDefault,
  saveDarkMode,
  saveLanguage,
  saveOrders,
} from './utils/storage';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { QuoteView } from './components/QuoteView';
import { TrackView } from './components/TrackView';
import { OrdersView } from './components/OrdersView';
import { AgentView } from './components/AgentView';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';

export function App() {
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [isDark, setIsDark] = useState<boolean>(() => loadDarkMode());
  const [view, setView] = useState<AppView>('home');
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadOrders());

  const [quoteService, setQuoteService] = useState<ServiceType>('freight');
  const [activeTrackCode, setActiveTrackCode] = useState<string>('LXC-1024');

  const [checkoutDraft, setCheckoutDraft] = useState<QuoteDraft | null>(null);
  const [receiptOrder, setReceiptOrder] = useState<OrderRecord | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveDarkMode(isDark);
  }, [isDark]);

  // Sync lang attribute on <html>
  useEffect(() => {
    document.documentElement.lang = lang;
    saveLanguage(lang);
  }, [lang]);

  // Persist orders
  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  const navigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuote = (service: ServiceType) => {
    setQuoteService(service);
    navigate('quote');
  };

  const handleQuickTrack = (code: string) => {
    setActiveTrackCode(code.toUpperCase());
    navigate('track');
  };

  const handleConfirmPayment = (draft: QuoteDraft, method: PaymentMethod): OrderRecord => {
    const nowIso = new Date().toISOString();
    const originHub = getHubById(draft.originHubId);
    const trackingId = generateTrackingCode(orders);

    const newOrder: OrderRecord = {
      id: trackingId,
      service: draft.service,
      status: 'booked',
      originHubId: draft.originHubId,
      destinationHubId: draft.destinationHubId,
      customerName: draft.customerName,
      customerContact: draft.customerContact,
      summaryFr: draft.summaryFr,
      summaryEn: draft.summaryEn,
      amountUsd: draft.amountUsd,
      feeUsd: draft.feeUsd,
      totalUsd: draft.totalUsd,
      paymentMethod: method,
      createdAt: nowIso,
      etaDays: draft.etaDays,
      details: draft.details,
      isUserCreated: true,
      timeline: [
        {
          status: 'booked',
          timestamp: nowIso,
          location: `${originHub.nameEn} (${originHub.code})`,
          noteFr: STATUS_NEXT_NOTE.booked.fr,
          noteEn: STATUS_NEXT_NOTE.booked.en,
        },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCheckoutDraft(null);
    setReceiptOrder(newOrder);
    return newOrder;
  };

  const handleAdvanceStatus = (orderId: string, actingHubId?: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const currentIdx = ORDER_STATUSES.indexOf(order.status);
        if (currentIdx < 0 || currentIdx >= ORDER_STATUSES.length - 1) return order;
        const nextStatus = ORDER_STATUSES[currentIdx + 1];

        const locHubId =
          actingHubId ??
          (nextStatus === 'arrived_hub' || nextStatus === 'delivered'
            ? order.destinationHubId
            : order.originHubId);
        const locHub = getHubById(locHubId);

        return {
          ...order,
          status: nextStatus,
          timeline: [
            ...order.timeline,
            {
              status: nextStatus,
              timestamp: new Date().toISOString(),
              location: `${locHub.nameEn} (${locHub.code})`,
              noteFr: STATUS_NEXT_NOTE[nextStatus].fr,
              noteEn: STATUS_NEXT_NOTE[nextStatus].en,
            },
          ],
        };
      })
    );
  };

  const handleResetDemo = () => {
    const fresh = resetOrdersToDefault();
    setOrders(fresh);
    setActiveTrackCode('LXC-1024');
  };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#F6F8FB] text-navy transition-colors dark:bg-[#061222] dark:text-slate-100">
      <Header
        lang={lang}
        isDark={isDark}
        view={view}
        onNavigate={navigate}
        onToggleLang={() => setLang((l) => (l === 'fr' ? 'en' : 'fr'))}
        onToggleDark={() => setIsDark((d) => !d)}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            lang={lang}
            onQuickTrack={handleQuickTrack}
            onStartQuote={handleStartQuote}
            onNavigate={navigate}
          />
        )}

        {view === 'quote' && (
          <QuoteView
            key={quoteService}
            lang={lang}
            initialService={quoteService}
            onProceedToCheckout={(draft) => {
              setReceiptOrder(null);
              setCheckoutDraft(draft);
            }}
          />
        )}

        {view === 'track' && (
          <TrackView
            lang={lang}
            orders={orders}
            activeCode={activeTrackCode}
            onSelectCode={setActiveTrackCode}
            onOpenOrders={() => navigate('orders')}
          />
        )}

        {view === 'orders' && (
          <OrdersView
            lang={lang}
            orders={orders}
            onTrackOrder={handleQuickTrack}
            onViewReceipt={(order) => {
              setCheckoutDraft(null);
              setReceiptOrder(order);
            }}
            onResetDemo={handleResetDemo}
          />
        )}

        {view === 'agent' && (
          <AgentView
            lang={lang}
            orders={orders}
            onAdvanceStatus={handleAdvanceStatus}
            onTrackOrder={handleQuickTrack}
            onExitAgent={() => navigate('home')}
          />
        )}
      </main>

      <Footer lang={lang} view={view} onNavigate={navigate} />

      <BottomNav
        view={view}
        lang={lang}
        ordersCount={orders.length}
        onNavigate={navigate}
      />

      <CheckoutModal
        lang={lang}
        draft={checkoutDraft}
        receiptOrder={receiptOrder}
        onClose={() => {
          setCheckoutDraft(null);
          setReceiptOrder(null);
        }}
        onConfirmPayment={handleConfirmPayment}
        onTrackOrder={(code) => {
          setCheckoutDraft(null);
          setReceiptOrder(null);
          handleQuickTrack(code);
        }}
        onStartNewQuote={() => {
          setCheckoutDraft(null);
          setReceiptOrder(null);
          navigate('quote');
        }}
      />
    </div>
  );
}

export default App;
