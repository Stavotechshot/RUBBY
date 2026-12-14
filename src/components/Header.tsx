import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap,
  ShieldCheck,
  MessageSquare,
  Trophy,
  Lock,
  Moon,
  Sun,
  Search,
  Sparkles,
  Award,
  X,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Menu,
  Activity,
  Bell,
  BellRing,
  Trash2,
  Plus,
  ArrowUpRight,
  Gift,
  Repeat,
  Layers
} from 'lucide-react';
import { Currency, RateAlert, UserProfile } from '../types';
import { RubbyVectorMark } from './RubbyLogo';
import BrandLogo from './BrandLogo';
import { WorkspaceView } from '../App';
import { resolveBundledAvatar } from '../assets/cardImages';

interface HeaderProps {
  activeView: WorkspaceView;
  onSelectView: (view: WorkspaceView) => void;
  isLightMode: boolean;
  onToggleTheme: () => void;
  globalPayoutCurrency: Currency;
  onChangeCurrency: (curr: Currency) => void;
  onOpenDueDiligence: () => void;
  userTradeVolume?: number;
  rubbyPoints?: number;
  rateAlerts?: RateAlert[];
  liveRates?: Record<string, { NGN: number; GHS: number }>;
  onDeleteAlert?: (id: string) => void;
  onToggleAlert?: (id: string, active: boolean) => void;
  onSimulatePriceSpike?: () => void;
  userProfile?: UserProfile;
  onOpenAuthModal?: () => void;
  activeEscrowCount?: number;
}

const VIEW_BREADCRUMBS: Record<WorkspaceView, { section: string; title: string }> = {
  overview: { section: 'Trading Desk', title: 'Workspace Home' },
  exchange: { section: 'Trading Desk', title: 'Instant Card Exchange' },
  marketplace: { section: 'Trading Desk', title: 'Digital Marketplace' },
  escrow: { section: 'Trading Desk', title: 'P2P Escrow Center' },
  rates: { section: 'Trading Desk', title: 'Live Rates & Alerts' },
  accounts: { section: 'Treasury & Cards', title: 'Banking & Rubby Cards' },
  cards_catalog: { section: 'Treasury & Cards', title: 'Real Cards Vault' },
  wallets: { section: 'Treasury & Cards', title: 'Multi-Currency Vault' },
  bills: { section: 'Treasury & Cards', title: 'Bill Payments & Utilities' },
  ledger: { section: 'Desk & Risk', title: 'Settlement Ledger' },
  comparison: { section: 'Desk & Risk', title: 'Market Spread Benchmark' },
  whatsapp_bot: { section: 'Desk & Risk', title: 'WhatsApp OTC Desk' },
  referrals: { section: 'Desk & Risk', title: 'Referrals & Affiliates' },
  vip: { section: 'Desk & Risk', title: 'VIP Traders League' },
  kyc: { section: 'Desk & Risk', title: 'KYC Compliance' },
  security: { section: 'Desk & Risk', title: 'Security & 2FA Vault' }
};

export default function Header({
  activeView,
  onSelectView,
  isLightMode,
  onToggleTheme,
  globalPayoutCurrency,
  onChangeCurrency,
  onOpenDueDiligence,
  rubbyPoints = 250,
  rateAlerts = [],
  liveRates = {},
  onDeleteAlert,
  onToggleAlert,
  onSimulatePriceSpike,
  userProfile,
  onOpenAuthModal,
  activeEscrowCount = 0
}: HeaderProps) {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAlertsMenuOpen, setIsAlertsMenuOpen] = useState(false);
  const [dismissedAlertIds, setDismissedAlertIds] = useState<string[]>([]);

  const triggeredAlerts = useMemo(() => {
    return rateAlerts.filter(alert => {
      if (!alert.isActive || dismissedAlertIds.includes(alert.id)) return false;
      const brandRate = liveRates[alert.brandId];
      if (!brandRate) return false;
      const currentRate = alert.currency === Currency.NGN ? brandRate.NGN : brandRate.GHS;
      return alert.condition === 'above'
        ? currentRate >= alert.targetRate
        : currentRate <= alert.targetRate;
    });
  }, [rateAlerts, liveRates, dismissedAlertIds]);

  const handleDismissAlert = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDismissedAlertIds(prev => [...prev, id]);
  };

  const mobileNavLinks: { id: WorkspaceView; label: string }[] = [
    { id: 'overview', label: 'Workspace Home' },
    { id: 'exchange', label: 'Sell Gift Cards' },
    { id: 'marketplace', label: 'Marketplace' },
    { id: 'escrow', label: 'P2P Escrow' },
    { id: 'accounts', label: 'Banking & Cards' },
    { id: 'rates', label: 'Live Rates' }
  ];

  const handleMobileNavSelect = (view: WorkspaceView) => {
    onSelectView(view);
    setIsMobileMenuOpen(false);
  };

  const activeCrumb = VIEW_BREADCRUMBS[activeView] || VIEW_BREADCRUMBS.overview;

  return (
    <header className="sticky top-0 z-30 border-b smoked-glass-strong transition-colors">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Mobile Brand / Desktop Workspace Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile Brand Mark (hidden on lg+ where Sidebar renders brand) */}
          <button
            type="button"
            onClick={() => onSelectView('overview')}
            className="flex lg:hidden items-center gap-2.5 text-left cursor-pointer shrink-0"
            title="Rubby Workspace Home"
          >
            <div className="w-8 h-8 shrink-0">
              <RubbyVectorMark className="w-full h-full" isLightMode={isLightMode} />
            </div>
            <span
              className={`text-base font-black tracking-[0.16em] whitespace-nowrap ${
                isLightMode ? 'text-slate-950' : 'text-white'
              }`}
            >
              RUBBY
            </span>
          </button>

          {/* Desktop Workspace Breadcrumb Trail */}
          <div className="hidden lg:flex items-center gap-2 text-xs whitespace-nowrap min-w-0">
            <button
              type="button"
              onClick={() => onSelectView('overview')}
              className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition cursor-pointer font-medium"
            >
              Workspace
            </button>
            <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">
              /
            </span>
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {activeCrumb.section}
            </span>
            <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">
              /
            </span>
            <span className="font-bold text-slate-900 dark:text-white truncate">
              {activeCrumb.title}
            </span>
          </div>
        </div>

        {/* Zone 2: Smoked-Glass Workspace Utility Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Quick Ledger Search */}
          <button
            type="button"
            onClick={() => onSelectView('ledger')}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border smoked-glass-inset text-[11px] font-mono text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition cursor-pointer whitespace-nowrap shrink-0"
            title="Search Ledger & Receipts (⌘K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span>⌘K</span>
          </button>

          {/* Segmented Currency Switcher */}
          <div className="flex items-center p-0.5 rounded-xl border smoked-glass-inset shrink-0">
            <button
              type="button"
              onClick={() => onChangeCurrency(Currency.NGN)}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-[11px] font-bold font-mono transition cursor-pointer whitespace-nowrap shrink-0 ${
                globalPayoutCurrency === Currency.NGN
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
              title="Liquidate in Nigerian Naira (NGN)"
            >
              ₦<span className="hidden sm:inline"> NGN</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeCurrency(Currency.GHS)}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-[11px] font-bold font-mono transition cursor-pointer whitespace-nowrap shrink-0 ${
                globalPayoutCurrency === Currency.GHS
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
              title="Liquidate in Ghanaian Cedis (GHS)"
            >
              GH₵<span className="hidden sm:inline"> GHS</span>
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            id="global-theme-toggle-btn"
            onClick={onToggleTheme}
            className="w-9 h-9 rounded-xl flex items-center justify-center border smoked-glass-inset text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition cursor-pointer shrink-0"
            title={isLightMode ? 'Switch to Obsidian Smoked Glass' : 'Switch to Smoked Quartz Light'}
          >
            {isLightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          {/* Price Alerts Bell */}
          <div className="relative">
            <button
              type="button"
              id="header-price-alerts-bell"
              onClick={() => setIsAlertsMenuOpen(prev => !prev)}
              className={`relative w-9 h-9 rounded-xl flex items-center justify-center border transition cursor-pointer ${
                triggeredAlerts.length > 0
                  ? 'bg-rose-500/15 border-rose-500/50 text-rose-500'
                  : 'smoked-glass-inset text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
              title={
                triggeredAlerts.length > 0
                  ? `${triggeredAlerts.length} Active Alert Triggered`
                  : 'Market Price Movement Alerts'
              }
            >
              {triggeredAlerts.length > 0 ? (
                <BellRing className="w-4 h-4 text-rose-500" />
              ) : (
                <Bell className="w-4 h-4" />
              )}

              {triggeredAlerts.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white font-mono font-black text-[9px] flex items-center justify-center border-2 border-white dark:border-[#090C12]">
                  {triggeredAlerts.length}
                </span>
              )}
            </button>

            <AnimatePresence>
              {isAlertsMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsAlertsMenuOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    className="absolute top-full right-0 mt-2.5 w-80 sm:w-96 p-4 rounded-2xl border smoked-glass-strong z-50"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-900/10 dark:border-white/10">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-rose-500" />
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          Market Price Alerts
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-500 font-semibold">
                        Live Feed
                      </span>
                    </div>

                    {triggeredAlerts.length > 0 && (
                      <div className="my-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 font-mono flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            Target Reached
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            {triggeredAlerts.length} triggered
                          </span>
                        </div>

                        {triggeredAlerts.map(alert => {
                          const currentBrandRate = liveRates[alert.brandId];
                          const liveVal = currentBrandRate
                            ? alert.currency === Currency.NGN
                              ? currentBrandRate.NGN
                              : currentBrandRate.GHS
                            : alert.targetRate;
                          const currencySymbol = alert.currency === Currency.NGN ? '₦' : 'GH₵';

                          return (
                            <div
                              key={alert.id}
                              className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 space-y-2"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <BrandLogo brandId={alert.brandId} className="w-6 h-6 rounded-lg" />
                                  <div>
                                    <h5 className="text-xs font-bold text-slate-900 dark:text-white">
                                      {alert.brandName}
                                    </h5>
                                    <div className="flex items-center gap-1.5 text-[10px] font-mono tabular-nums">
                                      <span className="text-slate-400">
                                        Target: {currencySymbol}{alert.targetRate}/$
                                      </span>
                                      <span className="text-emerald-500 font-bold flex items-center">
                                        <ArrowUpRight className="w-3 h-3" />
                                        {currencySymbol}{liveVal}/$
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={(e) => handleDismissAlert(alert.id, e)}
                                  className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1"
                                  title="Dismiss alert"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="flex items-center justify-between pt-1">
                                <span className="text-[10px] font-mono text-slate-400">
                                  {alert.condition === 'above' ? '≥ Target' : '≤ Target'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectView('exchange');
                                    setIsAlertsMenuOpen(false);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                                >
                                  <Zap className="w-3 h-3 text-amber-300" />
                                  <span>Trade at {currencySymbol}{liveVal}/$</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div className="my-3 space-y-2 max-h-48 overflow-y-auto pr-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          Active Monitors ({rateAlerts.length})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectView('rates');
                            setIsAlertsMenuOpen(false);
                          }}
                          className="text-[11px] text-rose-500 hover:text-rose-400 font-bold cursor-pointer"
                        >
                          Manage All
                        </button>
                      </div>

                      {rateAlerts.length === 0 ? (
                        <div className="p-4 rounded-xl border border-dashed border-slate-900/10 dark:border-white/10 text-center space-y-1">
                          <p className="text-xs text-slate-400">No active price alerts set.</p>
                        </div>
                      ) : (
                        rateAlerts.map(alert => {
                          const brandRate = liveRates[alert.brandId];
                          const liveVal = brandRate
                            ? alert.currency === Currency.NGN
                              ? brandRate.NGN
                              : brandRate.GHS
                            : alert.targetRate;
                          const currencySymbol = alert.currency === Currency.NGN ? '₦' : 'GH₵';

                          return (
                            <div
                              key={alert.id}
                              className="p-2.5 rounded-xl border smoked-glass-inset flex items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <BrandLogo brandId={alert.brandId} className="w-5 h-5 rounded" />
                                <div className="truncate">
                                  <span className="text-xs font-bold block truncate text-slate-900 dark:text-white">
                                    {alert.brandName}
                                  </span>
                                  <span className="text-[10px] font-mono tabular-nums text-slate-400">
                                    Target {currencySymbol}{alert.targetRate} · Live{' '}
                                    <strong className="text-slate-800 dark:text-slate-200">
                                      {currencySymbol}{liveVal}
                                    </strong>
                                  </span>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {onToggleAlert && (
                                  <button
                                    type="button"
                                    onClick={() => onToggleAlert(alert.id, !alert.isActive)}
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition cursor-pointer ${
                                      alert.isActive
                                        ? 'text-emerald-500'
                                        : 'text-slate-400'
                                    }`}
                                  >
                                    {alert.isActive ? 'Active' : 'Paused'}
                                  </button>
                                )}

                                {onDeleteAlert && (
                                  <button
                                    type="button"
                                    onClick={() => onDeleteAlert(alert.id)}
                                    className="p-1 rounded text-slate-400 hover:text-rose-500 transition cursor-pointer"
                                    title="Delete alert"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>

                    <div className="pt-2 border-t border-slate-900/10 dark:border-white/10 flex items-center justify-between gap-2">
                      {onSimulatePriceSpike && (
                        <button
                          type="button"
                          onClick={() => {
                            onSimulatePriceSpike();
                            setDismissedAlertIds([]);
                          }}
                          className="px-2.5 py-1.5 rounded-xl smoked-glass-inset border text-slate-700 dark:text-slate-300 text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer"
                        >
                          <Activity className="w-3 h-3 text-rose-500" />
                          <span>Simulate Spike</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          onSelectView('rates');
                          setIsAlertsMenuOpen(false);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer ml-auto"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add Alert</span>
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Menu Chip */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsProfileMenuOpen(p => !p)}
              className="hidden sm:flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-xl border smoked-glass-inset transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <img
                src={resolveBundledAvatar(userProfile?.avatar)}
                alt={userProfile?.name || 'Bryan Wyatt'}
                className="w-6 h-6 rounded-full object-cover border border-rose-500/40"
              />
              <span className="text-xs font-bold hidden md:inline text-slate-900 dark:text-white">
                {userProfile?.role === 'merchant'
                  ? userProfile.storeName || userProfile.name
                  : userProfile?.name
                    ? `${userProfile.name.split(' ')[0]} ${userProfile.name.split(' ')[1]?.[0] || ''}.`
                    : 'Bryan W.'}
              </span>
              <ChevronDown
                className={`w-3 h-3 text-slate-400 transition-transform ${
                  isProfileMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {isProfileMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    className="absolute top-full right-0 mt-2.5 w-64 p-3 rounded-2xl border smoked-glass-strong z-50"
                  >
                    <div className="p-2 border-b border-slate-900/10 dark:border-white/10 mb-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white block truncate">
                        {userProfile?.name || 'Bryan Wyatt'}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                        {userProfile?.role === 'merchant' ? 'Merchant Mode' : 'Trader Mode'} ·{' '}
                        {userProfile?.kycTier || 'Tier 2'}
                      </span>
                    </div>

                    <div className="space-y-1">
                      {onOpenAuthModal && (
                        <button
                          type="button"
                          onClick={() => {
                            onOpenAuthModal();
                            setIsProfileMenuOpen(false);
                          }}
                          className="w-full p-2 text-left text-xs font-bold rounded-xl bg-rose-500/10 hover:bg-rose-500/15 text-rose-500 transition flex items-center justify-between cursor-pointer"
                        >
                          <span className="flex items-center gap-1.5">
                            <Repeat className="w-3.5 h-3.5" />
                            <span>Switch Role / Sign In</span>
                          </span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          onSelectView('escrow');
                          setIsProfileMenuOpen(false);
                        }}
                        className="w-full p-2 text-left text-xs font-semibold rounded-xl hover:bg-slate-900/5 dark:hover:bg-white/5 transition flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Escrow Orders ({activeEscrowCount})</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectView('referrals');
                          setIsProfileMenuOpen(false);
                        }}
                        className="w-full p-2 text-left text-xs font-semibold rounded-xl hover:bg-slate-900/5 dark:hover:bg-white/5 transition flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <Gift className="w-3.5 h-3.5 text-amber-500" />
                          <span>Referrals & Affiliates</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectView('vip');
                          setIsProfileMenuOpen(false);
                        }}
                        className="w-full p-2 text-left text-xs font-semibold rounded-xl hover:bg-slate-900/5 dark:hover:bg-white/5 transition flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5 text-amber-500 font-bold">
                          <Trophy className="w-3.5 h-3.5" />
                          <span>VIP League ({rubbyPoints} RP)</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onOpenDueDiligence();
                          setIsProfileMenuOpen(false);
                        }}
                        className="w-full p-2 text-left text-xs font-semibold rounded-xl hover:bg-slate-900/5 dark:hover:bg-white/5 transition flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-rose-500" />
                          <span>Due Diligence Deck</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Zone 3: Single Primary Action */}
          <button
            type="button"
            onClick={() => onSelectView('exchange')}
            className="px-3.5 sm:px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-rose-600/25 whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">Instant Trade</span>
            <span className="sm:hidden">Trade</span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(p => !p)}
            className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center border smoked-glass-inset text-slate-700 dark:text-slate-300 cursor-pointer shrink-0"
            aria-label="Open Mobile Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t smoked-glass-strong overflow-hidden"
          >
            <div className="p-4 space-y-3 max-h-[80vh] overflow-y-auto">
              <div className="space-y-1">
                {mobileNavLinks.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMobileNavSelect(item.id)}
                    className={`w-full p-2.5 rounded-xl text-left text-xs font-bold transition flex items-center justify-between cursor-pointer ${
                      activeView === item.id
                        ? 'bg-rose-600 text-white'
                        : 'hover:bg-slate-900/5 dark:hover:bg-white/5 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-60" />
                  </button>
                ))}
              </div>

              <div className="space-y-1 pt-2 border-t border-slate-900/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => handleMobileNavSelect('ledger')}
                  className="w-full p-2.5 rounded-xl text-left text-xs font-semibold hover:bg-slate-900/5 dark:hover:bg-white/5 transition flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-400" />
                    <span>Settlement Ledger</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileNavSelect('whatsapp_bot')}
                  className="w-full p-2.5 rounded-xl text-left text-xs font-semibold hover:bg-slate-900/5 dark:hover:bg-white/5 transition flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <span>WhatsApp OTC Desk</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenDueDiligence();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full p-2.5 rounded-xl text-left text-xs font-bold text-rose-500 hover:bg-rose-500/10 transition flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    <span>Due Diligence Deck</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
