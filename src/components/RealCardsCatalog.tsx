import React, { useMemo, useState } from 'react';
import {
  CreditCard,
  RotateCw,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Landmark,
  Wallet
} from 'lucide-react';
import { Currency } from '../types';
import BrandLogo from './BrandLogo';
import { RubbyVectorMark } from './RubbyLogo';
import RealtimeBankCard, {
  BankCardTier,
  RUBBY_BANK_CARD_TIERS
} from './RealtimeBankCard';
import RealtimeGiftCard, {
  AUTHENTIC_GIFT_CARD_SPECS,
  AuthenticGiftCardSpec
} from './RealtimeGiftCard';

export interface RealCardsCatalogProps {
  currency?: Currency;
  cardholderName?: string;
  dollarCardBalance?: number;
  nairaBalance?: number;
  liveRates?: Record<string, { NGN: number; GHS: number }>;
  onSelectCardForTrade?: (brandId: string) => void;
  onSelectTradeCard?: (
    brandId: string,
    cardName: string,
    rate: number,
    denomination?: number
  ) => void;
  onOpenBankCards?: () => void;
  isLightMode?: boolean;
}

type CatalogFilter = 'all' | 'bank_cards' | 'Gaming' | 'Digital' | 'Retail' | 'Prepaid';

type InspectionSelection =
  | { kind: 'bank'; tier: BankCardTier }
  | { kind: 'gift'; card: AuthenticGiftCardSpec };

const FILTER_TABS: { id: CatalogFilter; label: string }[] = [
  { id: 'all', label: 'All Cards (19)' },
  { id: 'bank_cards', label: 'Rubby Bank Cards (3)' },
  { id: 'Gaming', label: 'Gaming' },
  { id: 'Digital', label: 'Digital' },
  { id: 'Retail', label: 'Retail' },
  { id: 'Prepaid', label: 'Prepaid Visa' }
];

const BANK_TIERS_LIST = Object.keys(RUBBY_BANK_CARD_TIERS) as BankCardTier[];

export default function RealCardsCatalog({
  currency = Currency.NGN,
  cardholderName = 'BRYAN WYATT',
  dollarCardBalance = 1000,
  nairaBalance = 48500,
  liveRates,
  onSelectCardForTrade,
  onSelectTradeCard,
  onOpenBankCards,
  isLightMode = false
}: RealCardsCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<CatalogFilter>('all');
  const [selection, setSelection] = useState<InspectionSelection>({
    kind: 'bank',
    tier: 'obsidian_mc'
  });
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFullPan, setShowFullPan] = useState(false);
  const [showCvv, setShowCvv] = useState(false);
  const [activeDenomination, setActiveDenomination] = useState<number>(100);

  const visibleBankTiers = useMemo(() => {
    if (activeFilter === 'all' || activeFilter === 'bank_cards') return BANK_TIERS_LIST;
    return [];
  }, [activeFilter]);

  const visibleGiftCards = useMemo(() => {
    if (activeFilter === 'bank_cards') return [];
    if (activeFilter === 'all') return AUTHENTIC_GIFT_CARD_SPECS;
    return AUTHENTIC_GIFT_CARD_SPECS.filter(c => c.category === activeFilter);
  }, [activeFilter]);

  const handleFilterChange = (nextFilter: CatalogFilter) => {
    setActiveFilter(nextFilter);
    setIsFlipped(false);
    if (nextFilter === 'bank_cards') {
      setSelection({ kind: 'bank', tier: 'obsidian_mc' });
    } else if (nextFilter !== 'all') {
      const firstMatch = AUTHENTIC_GIFT_CARD_SPECS.find(c => c.category === nextFilter);
      if (firstMatch) {
        setSelection({ kind: 'gift', card: firstMatch });
        setActiveDenomination(firstMatch.defaultDenomination);
      }
    }
  };

  const symbol = currency === Currency.NGN ? '₦' : 'GH₵';

  const getGiftCardRate = (card: AuthenticGiftCardSpec) => {
    if (liveRates && liveRates[card.id]) {
      return liveRates[card.id][currency];
    }
    return currency === Currency.NGN ? card.ngnRate : card.ghsRate;
  };

  const activeBankConfig =
    selection.kind === 'bank' ? RUBBY_BANK_CARD_TIERS[selection.tier] : null;
  const activeGiftCard = selection.kind === 'gift' ? selection.card : null;
  const activeGiftRate = activeGiftCard ? getGiftCardRate(activeGiftCard) : 0;
  const activeGiftPayout = activeGiftCard ? activeDenomination * activeGiftRate : 0;

  return (
    <div className="p-6 md:p-8 rounded-3xl border smoked-glass transition-colors">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-200 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-rose-500">
              Real-Time Interactive Card Vault
            </span>
            <span className="text-[11px] text-emerald-500 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              Live Balances & Specs
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 dark:text-white mt-1">
            Rubby Bank Cards & Authentic Gift Cards
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Inspect live Rubby Mastercard, Visa Platinum, Naira Verve debit cards and all 16 supported gift cards in real time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono">
            <span className="text-slate-400 mr-1.5">Payout:</span>
            <strong className="text-rose-600 dark:text-rose-400 font-extrabold">{currency}</strong>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-5 scrollbar-none">
        {FILTER_TABS.map(tab => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleFilterChange(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                isActive
                  ? 'bg-rose-600 text-white border-rose-600 shadow-sm shadow-rose-600/25'
                  : isLightMode
                    ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Real-Time Interactive Card Examination Stage */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5 truncate">
              <CreditCard className="w-4 h-4 text-rose-500 shrink-0" />
              <span className="truncate">
                {activeBankConfig
                  ? `${activeBankConfig.name} (${activeBankConfig.currencyCode})`
                  : activeGiftCard
                    ? `${activeGiftCard.brandName} · ${activeGiftCard.region}`
                    : 'Card Stage'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => setIsFlipped(p => !p)}
              className="text-xs font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 transition cursor-pointer shrink-0"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>
                {isFlipped
                  ? 'Show Front'
                  : activeBankConfig
                    ? 'Flip for CVV & Stripe'
                    : 'Flip for PIN & Barcode'}
              </span>
            </button>
          </div>

          <div
            className={`p-5 sm:p-7 rounded-3xl border flex flex-col items-center justify-center ${
              isLightMode
                ? 'bg-slate-100/80 border-slate-200'
                : 'bg-[#080B14] border-white/10'
            }`}
          >
            {activeBankConfig ? (
              <RealtimeBankCard
                tier={activeBankConfig.id}
                cardholderName={cardholderName}
                balanceAmount={
                  activeBankConfig.currencyCode === 'NGN' ? nairaBalance : dollarCardBalance
                }
                showFullPan={showFullPan}
                onTogglePan={() => setShowFullPan(p => !p)}
                showCvv={showCvv}
                onToggleCvv={() => setShowCvv(p => !p)}
                isFlipped={isFlipped}
                onToggleFlip={() => setIsFlipped(p => !p)}
              />
            ) : (
              activeGiftCard && (
                <RealtimeGiftCard
                  card={activeGiftCard}
                  denomination={activeDenomination}
                  liveRateText={`${symbol}${activeGiftRate}/$`}
                  isFlipped={isFlipped}
                  onToggleFlip={() => setIsFlipped(p => !p)}
                />
              )
            )}
          </div>

          {/* Stage Footer Controls */}
          {activeBankConfig ? (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
              <button
                type="button"
                onClick={() => setShowFullPan(p => !p)}
                className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-rose-500 font-semibold cursor-pointer"
              >
                {showFullPan ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showFullPan ? 'Mask Card Number' : 'Reveal Full Card Number'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsFlipped(true);
                  setShowCvv(p => !p);
                }}
                className="flex items-center gap-1.5 text-rose-500 hover:text-rose-600 font-semibold cursor-pointer"
              >
                {showCvv ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showCvv ? 'Hide CVV' : 'Flip & Reveal CVV'}</span>
              </button>
            </div>
          ) : (
            activeGiftCard && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-500">Pick Denomination:</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeGiftCard.denominations.map(val => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setActiveDenomination(val)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold font-mono transition cursor-pointer border ${
                        activeDenomination === val
                          ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                          : isLightMode
                            ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                            : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                      }`}
                    >
                      ${val}
                    </button>
                  ))}
                </div>
              </div>
            )
          )}
        </div>

        {/* Right Column: Live Card Details + Action + 19-Card Switcher */}
        <div className="lg:col-span-6 space-y-5">
          {activeBankConfig ? (
            <div
              className={`p-5 rounded-2xl border ${
                isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/5'
              } space-y-4`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-black border border-white/10 flex items-center justify-center p-2.5 shrink-0">
                  <RubbyVectorMark className="w-full h-full" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {activeBankConfig.name}
                  </h3>
                  <span className="text-xs text-slate-400 block font-mono">
                    {activeBankConfig.subtitle} · Cardholder: {cardholderName}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeBankConfig.issuerText}. Accepted worldwide across Apple, Google, Stripe, Spotify, AWS, and local POS/NIP rails with live 3D Secure 2.0 protection.
              </p>

              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2 text-xs">
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-600 dark:text-slate-300">Live Card Balance:</span>
                  <span className="font-mono text-lg font-black text-rose-600 dark:text-rose-400 tabular-nums">
                    {activeBankConfig.currencySymbol}
                    {(activeBankConfig.currencyCode === 'NGN'
                      ? nairaBalance
                      : dollarCardBalance
                    ).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}{' '}
                    {activeBankConfig.currencyCode}
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-600 dark:text-slate-300">Card Number Prefix:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {activeBankConfig.binPrefix} •••• •••• {activeBankConfig.last4}
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-600 dark:text-slate-300">Cross-Border FX Markup:</span>
                  <span className="font-mono font-bold text-emerald-500">0.00% Zero Markup</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenBankCards?.()}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30 active:scale-98 transition cursor-pointer"
              >
                <Wallet className="w-4 h-4" />
                <span>Fund & Manage in Bank Card Vault</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Instant top-up from NGN / GHS wallet · Freeze anytime</span>
              </div>
            </div>
          ) : (
            activeGiftCard && (
              <div
                className={`p-5 rounded-2xl border ${
                  isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/5'
                } space-y-4`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-black/80 border border-white/10 flex items-center justify-center p-2 shrink-0 text-white">
                    <BrandLogo brandId={activeGiftCard.id} className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {activeGiftCard.brandName}
                    </h3>
                    <span className="text-xs text-slate-400 block font-mono">
                      {activeGiftCard.category} · {activeGiftCard.region}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeGiftCard.description}
                </p>

                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="text-slate-600 dark:text-slate-300">Live Market Rate:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                      {symbol}
                      {activeGiftRate} / $1 USD
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline text-xs">
                    <span className="text-slate-600 dark:text-slate-300">
                      Physical Card Incentive:
                    </span>
                    <span className="font-mono font-bold text-emerald-500">
                      +{currency === Currency.NGN ? `₦${activeGiftCard.physicalBonusNGN}` : 'GH₵0.25'}/$ Extra
                    </span>
                  </div>

                  <div className="pt-2 border-t border-rose-500/20 flex justify-between items-baseline">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Instant Liquidation Payout (${activeDenomination}):
                    </span>
                    <span className="font-mono text-xl font-black text-rose-600 dark:text-rose-400 tabular-nums">
                      {symbol}
                      {activeGiftPayout.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (onSelectTradeCard) {
                      onSelectTradeCard(
                        activeGiftCard.id,
                        activeGiftCard.brandName,
                        activeGiftRate,
                        activeDenomination
                      );
                    } else if (onSelectCardForTrade) {
                      onSelectCardForTrade(activeGiftCard.id);
                    }
                  }}
                  className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30 active:scale-98 transition cursor-pointer"
                >
                  <span>Sell ${activeDenomination} {activeGiftCard.brandName} Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Zero network deductions · Bank credit under 5s</span>
                </div>
              </div>
            )
          )}

          {/* Switch Card Selector Grid */}
          <div className="space-y-3">
            {visibleBankTiers.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 text-rose-500" />
                  <span>Rubby Real-Time Bank Cards</span>
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {visibleBankTiers.map(tierKey => {
                    const tierCfg = RUBBY_BANK_CARD_TIERS[tierKey];
                    const isSelected =
                      selection.kind === 'bank' && selection.tier === tierKey;
                    return (
                      <button
                        key={tierKey}
                        type="button"
                        onClick={() => {
                          setSelection({ kind: 'bank', tier: tierKey });
                          setIsFlipped(false);
                        }}
                        className={`p-2 rounded-xl border text-left transition cursor-pointer flex items-center gap-2 ${
                          isSelected
                            ? 'border-rose-500 bg-rose-500/15 ring-2 ring-rose-500/30'
                            : isLightMode
                              ? 'border-slate-200 bg-white hover:bg-slate-100'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <div className="w-7 h-7 rounded-lg bg-black flex items-center justify-center p-1 shrink-0">
                          <RubbyVectorMark className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold block truncate text-slate-900 dark:text-white">
                            {tierCfg.name.replace('Rubby ', '')}
                          </span>
                          <span className="text-[9px] font-mono text-rose-500 block">
                            {tierCfg.currencyCode} · {tierCfg.network.toUpperCase()}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {visibleGiftCards.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  Authentic Retail & Digital Gift Cards ({visibleGiftCards.length})
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-60 overflow-y-auto pr-1">
                  {visibleGiftCards.map(c => {
                    const isSelected =
                      selection.kind === 'gift' && selection.card.id === c.id;
                    const cardRate = getGiftCardRate(c);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSelection({ kind: 'gift', card: c });
                          setActiveDenomination(c.defaultDenomination);
                          setIsFlipped(false);
                        }}
                        className={`p-2 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
                          isSelected
                            ? 'border-rose-500 bg-rose-500/15 ring-2 ring-rose-500/30'
                            : isLightMode
                              ? 'border-slate-200 bg-white hover:bg-slate-100'
                              : 'border-white/5 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <div className="w-7 h-7 rounded-lg bg-black/80 text-white flex items-center justify-center p-1">
                          <BrandLogo brandId={c.id} className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-bold truncate w-full text-slate-800 dark:text-white">
                          {c.brandName.split(' ')[0]}
                        </span>
                        <span className="text-[9px] font-mono text-emerald-500 font-bold tabular-nums">
                          {symbol}{cardRate}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
