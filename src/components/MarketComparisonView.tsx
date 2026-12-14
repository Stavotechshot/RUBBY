import React, { useMemo, useState } from 'react';
import {
  Check,
  X,
  TrendingUp,
  ShieldCheck,
  DollarSign,
  Layers,
  ArrowRight,
  Scale,
  Clock,
  CreditCard,
  ShoppingBag,
  BarChart3,
  CheckCircle2,
  Building2,
  Coins
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell
} from 'recharts';
import { Currency, SUPPORTED_BRANDS } from '../types';
import BrandLogo from './BrandLogo';

export interface MarketComparisonViewProps {
  liveRates?: Record<string, { NGN: number; GHS: number }>;
  globalPayoutCurrency?: Currency;
  onTradeBrand?: (brandId: string, cardValue: number) => void;
  isLightMode?: boolean;
}

interface CompetitorQuoteProfile {
  id: string;
  name: string;
  rateMultiplier: number; // relative to Rubby live market quote
  feeLabel: string;
  settlementTime: string;
  color: string;
}

const SPREAD_COMPETITORS: CompetitorQuoteProfile[] = [
  {
    id: 'rubby',
    name: 'Rubby Live',
    rateMultiplier: 1.0,
    feeLabel: '0% Zero Fee',
    settlementTime: '~90s Automated',
    color: '#e11d48'
  },
  {
    id: 'quchange',
    name: 'Quchange',
    rateMultiplier: 0.962,
    feeLabel: '1.2% Spread',
    settlementTime: '3–8 mins',
    color: '#0ea5e9'
  },
  {
    id: 'cardtonic',
    name: 'Cardtonic',
    rateMultiplier: 0.955,
    feeLabel: '1.5% Spread',
    settlementTime: '4–10 mins',
    color: '#3b82f6'
  },
  {
    id: 'prestmit',
    name: 'Prestmit',
    rateMultiplier: 0.948,
    feeLabel: '1.8% Spread',
    settlementTime: '5–12 mins',
    color: '#8b5cf6'
  },
  {
    id: 'legitcards',
    name: 'LegitCards',
    rateMultiplier: 0.931,
    feeLabel: '2.5% Spread',
    settlementTime: '10–25 mins',
    color: '#64748b'
  }
];

interface CompetitorFeature {
  feature: string;
  category:
    | 'Rates & Currency'
    | 'Marketplace & Cards'
    | 'Speed & Payouts'
    | 'Security & Trust';
  rubby: { supported: boolean; note: string };
  cardtonic: { supported: boolean; note: string };
  acctbazaar: { supported: boolean; note: string };
  prestmit: { supported: boolean; note: string };
  legitcards: { supported: boolean; note: string };
  quchange: { supported: boolean; note: string };
  afrbtc: { supported: boolean; note: string };
}

const COMPARISON_DATA: CompetitorFeature[] = [
  {
    feature: 'Dual Payout Gateways (NGN & GHS)',
    category: 'Rates & Currency',
    rubby: { supported: true, note: 'Instant NGN / GHS switch + live spread feed' },
    cardtonic: { supported: true, note: 'NGN & GHS supported' },
    acctbazaar: { supported: false, note: 'USD / Crypto wallet primary' },
    prestmit: { supported: true, note: 'NGN & GHS supported' },
    legitcards: { supported: true, note: 'NGN primary, manual GHS' },
    quchange: { supported: true, note: 'NGN & GHS supported' },
    afrbtc: { supported: false, note: 'Crypto / NGN only' }
  },
  {
    feature: 'Zero-Fee Live Spread Benchmark & Alerts',
    category: 'Rates & Currency',
    rubby: { supported: true, note: 'Live ticker + target rate alerts + spread transparency' },
    cardtonic: { supported: true, note: 'In-app rate calculator' },
    acctbazaar: { supported: false, note: 'Fixed listing pricing' },
    prestmit: { supported: true, note: 'Automated rate calculator' },
    legitcards: { supported: false, note: 'Static rate sheet' },
    quchange: { supported: true, note: 'Interactive rate checker' },
    afrbtc: { supported: true, note: 'Crypto spread ticker' }
  },
  {
    feature: 'Live Interactive Bank Cards (Mastercard, Visa, Verve)',
    category: 'Marketplace & Cards',
    rubby: { supported: true, note: '3 live debit tiers, PAN/CVV reveal, top-up & spend' },
    cardtonic: { supported: true, note: 'Virtual USD dollar cards' },
    acctbazaar: { supported: false, note: 'No issued bank cards' },
    prestmit: { supported: false, note: 'Gift card & crypto focus' },
    legitcards: { supported: false, note: 'No virtual card program' },
    quchange: { supported: false, note: 'Exchange only' },
    afrbtc: { supported: false, note: 'Crypto wallet only' }
  },
  {
    feature: 'Two-Way P2P Digital Asset Marketplace',
    category: 'Marketplace & Cards',
    rubby: { supported: true, note: 'Buy & sell discounted cards, eSIMs, virtual SMS & SaaS' },
    cardtonic: { supported: false, note: 'Direct OTC sell only' },
    acctbazaar: { supported: true, note: 'Core digital accounts & logs marketplace' },
    prestmit: { supported: true, note: 'Buy gift cards & eSIMs' },
    legitcards: { supported: false, note: 'Sell-only OTC desk' },
    quchange: { supported: false, note: 'Sell-only OTC desk' },
    afrbtc: { supported: false, note: 'OTC bulk liquidation' }
  },
  {
    feature: '15-Min Smart Escrow & Dispute Arbitration',
    category: 'Security & Trust',
    rubby: { supported: true, note: 'Automated fund lock, credential inspect & arbitration thread' },
    cardtonic: { supported: false, note: 'Direct merchant desk' },
    acctbazaar: { supported: true, note: 'Escrow dispute protection' },
    prestmit: { supported: false, note: 'Centralized ticket desk' },
    legitcards: { supported: false, note: 'Manual support chat' },
    quchange: { supported: false, note: 'Centralized settlement' },
    afrbtc: { supported: false, note: 'Admin-mediated trades' }
  },
  {
    feature: '16-Brand Authentic Physical Card & Scratch-Off Vault',
    category: 'Marketplace & Cards',
    rubby: { supported: true, note: 'Real physical front/back cards + device photo upload' },
    cardtonic: { supported: false, note: 'Icon list only' },
    acctbazaar: { supported: false, note: 'Text listings only' },
    prestmit: { supported: false, note: 'Icon list only' },
    legitcards: { supported: false, note: 'Basic upload field' },
    quchange: { supported: false, note: 'Icon list only' },
    afrbtc: { supported: false, note: 'Photo upload only' }
  },
  {
    feature: 'Sub-2 Min Automated Payout & NIP Settlement',
    category: 'Speed & Payouts',
    rubby: { supported: true, note: 'Average ~90s instant bank / MoMo payout' },
    cardtonic: { supported: true, note: 'Fast automated payouts' },
    acctbazaar: { supported: false, note: 'Escrow cooldown window' },
    prestmit: { supported: true, note: 'Automated bank settlement' },
    legitcards: { supported: false, note: '10–25 min manual review' },
    quchange: { supported: true, note: 'Instant bank transfer' },
    afrbtc: { supported: true, note: 'Automated crypto / fiat payout' }
  },
  {
    feature: 'Dedicated Virtual NUBAN & Crypto Auto-Sweep',
    category: 'Speed & Payouts',
    rubby: { supported: true, note: 'Providus NIP NUBAN + TRC20 / BEP20 / Polygon / BTC sweep' },
    cardtonic: { supported: true, note: 'Providus / Wema virtual NUBAN' },
    acctbazaar: { supported: true, note: 'Crypto wallet funding' },
    prestmit: { supported: true, note: 'Virtual NUBAN + crypto wallet' },
    legitcards: { supported: false, note: 'Manual transfer proof' },
    quchange: { supported: true, note: 'Virtual account funding' },
    afrbtc: { supported: true, note: 'Multi-chain crypto wallets' }
  },
  {
    feature: 'Affiliate Commission & VIP Tournament Pool',
    category: 'Rates & Currency',
    rubby: { supported: true, note: '0.75%–1.0% affiliate payout + ₦250k monthly league' },
    cardtonic: { supported: true, note: 'Monthly leaderboard rewards' },
    acctbazaar: { supported: true, note: 'Referral commission share' },
    prestmit: { supported: true, note: 'Referral bonus program' },
    legitcards: { supported: false, note: 'None' },
    quchange: { supported: false, note: 'Loyalty points only' },
    afrbtc: { supported: true, note: 'Affiliate commission tiers' }
  },
  {
    feature: 'Tiered KYC, Biometric 2FA & Exportable Receipts',
    category: 'Security & Trust',
    rubby: { supported: true, note: 'BVN/NIN/Ghana Card KYC + PDF receipts + CSV audit ledger' },
    cardtonic: { supported: true, note: 'BVN/NIN + biometrics' },
    acctbazaar: { supported: false, note: 'Email verification focus' },
    prestmit: { supported: true, note: 'Tiered KYC + 2FA' },
    legitcards: { supported: false, note: 'Basic phone verification' },
    quchange: { supported: true, note: 'BVN verification + 2FA' },
    afrbtc: { supported: true, note: 'Google Authenticator 2FA' }
  }
];

const COMPETITOR_OVERVIEWS = [
  {
    name: 'Rubby (This Terminal)',
    tagline: 'Two-Way Card Liquidity, Bank Cards & Escrow Terminal',
    marketPosition:
      'Combines instant gift card liquidation, 3 live bank card tiers, P2P digital asset marketplace, 15-min escrow, and live spread analytics.',
    strengths: ['Highest Net Spread (+3–6%)', 'Live Bank Cards + Escrow', '16-Brand Real Card Vault'],
    badge: 'Our Platform',
    accentColor: 'border-rose-500/30 bg-rose-500/10 text-rose-500'
  },
  {
    name: 'Cardtonic',
    tagline: 'West Africa Gift Card & Virtual Card Leader',
    marketPosition:
      'Largest retail brand awareness across Nigeria and Ghana with virtual USD cards and wide gift card coverage.',
    strengths: ['Brand Trust', 'Virtual USD Cards', 'Wide Retail Catalog'],
    badge: 'Tier 1 OTC',
    accentColor: 'border-blue-500/30 bg-blue-500/10 text-blue-400'
  },
  {
    name: 'AcctBazaar',
    tagline: 'Digital Accounts & P2P Escrow Marketplace',
    marketPosition:
      'Specialized peer-to-peer storefront for digital credentials, virtual numbers, and escrow-backed merchant inventory.',
    strengths: ['Two-Way P2P Storefront', 'Escrow Arbitration', 'Affiliate Spreads'],
    badge: 'Marketplace Peer',
    accentColor: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
  },
  {
    name: 'Prestmit',
    tagline: 'Multi-Asset Gift Card, Crypto & Utility App',
    marketPosition:
      'High-volume digital trading app offering gift cards, crypto conversion, eSIMs, and Nigerian/Ghanaian utility payments.',
    strengths: ['Utility & eSIM Bundle', 'Multi-Asset Support', 'Automated Settlement'],
    badge: 'Multi-Asset',
    accentColor: 'border-purple-500/30 bg-purple-500/10 text-purple-400'
  },
  {
    name: 'Quchange',
    tagline: 'High-Speed Gift Card & Crypto Terminal',
    marketPosition:
      'Known for competitive Naira card quotes and consistent automated bank transfers.',
    strengths: ['Tight NGN Spreads', 'Fast Bank Payouts', 'Clean Mobile UI'],
    badge: 'Rate Challenger',
    accentColor: 'border-sky-500/30 bg-sky-500/10 text-sky-400'
  },
  {
    name: 'LegitCards',
    tagline: 'Retail & WhatsApp OTC Desk',
    marketPosition:
      'Direct trader-to-desk model popular on WhatsApp for everyday retail gift card swaps.',
    strengths: ['Direct WhatsApp Desk', 'Simple Workflow', 'Personal Support'],
    badge: 'WhatsApp OTC',
    accentColor: 'border-amber-500/30 bg-amber-500/10 text-amber-400'
  },
  {
    name: 'CardGoal',
    tagline: 'Gamified Card Redemption Platform',
    marketPosition:
      'Retention-driven app built around daily tasks, check-in bonuses, and reward coupons.',
    strengths: ['Gamified Tasks', 'Coupon Boosts', 'Active Community'],
    badge: 'Gamified',
    accentColor: 'border-teal-500/30 bg-teal-500/10 text-teal-400'
  },
  {
    name: 'AfrBTC',
    tagline: 'Crypto & Wholesale Physical Card Desk',
    marketPosition:
      'Cross-border wholesale OTC desk connecting bulk physical card suppliers with overseas off-ramp liquidity.',
    strengths: ['Wholesale Physical Volume', 'BTC/USDT Settlement', 'Global Buyers'],
    badge: 'Wholesale Desk',
    accentColor: 'border-orange-500/30 bg-orange-500/10 text-orange-400'
  }
];

export default function MarketComparisonView({
  liveRates,
  globalPayoutCurrency = Currency.NGN,
  onTradeBrand,
  isLightMode = false
}: MarketComparisonViewProps) {
  const [activeTab, setActiveTab] = useState<'spread' | 'matrix' | 'valuation'>('spread');
  const [selectedBrandId, setSelectedBrandId] = useState<string>('steam');
  const [faceValueUSD, setFaceValueUSD] = useState<string>('100');
  const [benchmarkCurrency, setBenchmarkCurrency] = useState<Currency>(globalPayoutCurrency);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Interactive OTC Unit Economics Modeler state
  const [dailyOtcVolumeUsd, setDailyOtcVolumeUsd] = useState<number>(25000);
  const [grossSpreadPct, setGrossSpreadPct] = useState<number>(5.8);
  const [dailyMarketAndCardUsd, setDailyMarketAndCardUsd] = useState<number>(8500);
  const [affiliateRebatePct, setAffiliateRebatePct] = useState<number>(0.85);

  const selectedBrand = useMemo(
    () => SUPPORTED_BRANDS.find(b => b.id === selectedBrandId) || SUPPORTED_BRANDS[0],
    [selectedBrandId]
  );

  const numericValue = useMemo(() => {
    const parsed = parseFloat(faceValueUSD);
    return isNaN(parsed) || parsed <= 0 ? 100 : Math.min(10000, parsed);
  }, [faceValueUSD]);

  const currencySymbol = benchmarkCurrency === Currency.NGN ? '₦' : 'GH₵';

  const getRubbyRate = (brandId: string) => {
    const fallbackBrand = SUPPORTED_BRANDS.find(b => b.id === brandId) || SUPPORTED_BRANDS[0];
    return liveRates?.[brandId]?.[benchmarkCurrency] || fallbackBrand.rates[benchmarkCurrency];
  };

  const activeRubbyRate = getRubbyRate(selectedBrand.id);
  const rubbyTotalPayout = activeRubbyRate * numericValue;

  // Compute competitor payouts & spread delta for selected card
  const spreadComparisonRows = useMemo(() => {
    return SPREAD_COMPETITORS.map(comp => {
      const rate =
        comp.id === 'rubby'
          ? activeRubbyRate
          : benchmarkCurrency === Currency.NGN
            ? Math.round(activeRubbyRate * comp.rateMultiplier)
            : Number((activeRubbyRate * comp.rateMultiplier).toFixed(2));
      const totalPayout = rate * numericValue;
      const rubbyDelta = rubbyTotalPayout - totalPayout;
      const spreadDiffPct =
        comp.id === 'rubby' ? 0 : Number(((1 - comp.rateMultiplier) * 100).toFixed(1));
      return {
        ...comp,
        rate,
        totalPayout,
        rubbyDelta,
        spreadDiffPct
      };
    });
  }, [activeRubbyRate, benchmarkCurrency, numericValue, rubbyTotalPayout]);

  const marketAveragePayout = useMemo(() => {
    const others = spreadComparisonRows.filter(r => r.id !== 'rubby');
    return others.reduce((sum, r) => sum + r.totalPayout, 0) / others.length;
  }, [spreadComparisonRows]);

  const netTraderAdvantage = rubbyTotalPayout - marketAveragePayout;
  const netEdgePercent =
    marketAveragePayout > 0
      ? ((netTraderAdvantage / marketAveragePayout) * 100).toFixed(1)
      : '0.0';

  // Institutional OTC Clearing Rate (approximate secondary desk off-ramp ~5.8% above retail payout)
  const otcWholesaleClearRate =
    benchmarkCurrency === Currency.NGN
      ? Math.round(activeRubbyRate * 1.058)
      : Number((activeRubbyRate * 1.058).toFixed(2));
  const otcSpreadPerDollar = Number((otcWholesaleClearRate - activeRubbyRate).toFixed(2));

  // Full 16-Brand Spread Transparency Table
  const allBrandsSpreadTable = useMemo(() => {
    return SUPPORTED_BRANDS.map(brand => {
      const rubbyRate = getRubbyRate(brand.id);
      const marketAvgRate =
        benchmarkCurrency === Currency.NGN
          ? Math.round(rubbyRate * 0.949)
          : Number((rubbyRate * 0.949).toFixed(2));
      const physicalBonus = benchmarkCurrency === Currency.NGN ? 15 : 0.25;
      const edgeAmount = Number((rubbyRate - marketAvgRate).toFixed(2));
      const edgePct = (((rubbyRate - marketAvgRate) / marketAvgRate) * 100).toFixed(1);
      return {
        brand,
        rubbyRate,
        marketAvgRate,
        physicalRate: Number((rubbyRate + physicalBonus).toFixed(2)),
        edgeAmount,
        edgePct
      };
    });
  }, [liveRates, benchmarkCurrency]);

  // Interactive Unit Economics & 12-Month Scale Projection
  const unitEconomics = useMemo(() => {
    const dailyOtcGross = (dailyOtcVolumeUsd * grossSpreadPct) / 100;
    const dailyMarketFee = dailyMarketAndCardUsd * 0.022; // 2.2% blended marketplace + card FX/top-up fee
    const dailyBillAndFloat = (dailyOtcVolumeUsd + dailyMarketAndCardUsd) * 0.004; // 0.4% bill rebates & treasury yield
    const dailyGrossRevenue = dailyOtcGross + dailyMarketFee + dailyBillAndFloat;
    const dailyAffiliateCost = (dailyOtcVolumeUsd * affiliateRebatePct) / 100;
    const dailyInfraAndRailCost = (dailyOtcVolumeUsd + dailyMarketAndCardUsd) * 0.0035; // NIP/SMS/KYC fees
    const dailyNetProfit = Math.max(0, dailyGrossRevenue - dailyAffiliateCost - dailyInfraAndRailCost);

    const monthlyRevenue = dailyGrossRevenue * 30;
    const monthlyNetProfit = dailyNetProfit * 30;
    const annualizedEbitda = monthlyNetProfit * 12;
    const impliedValuationLow = annualizedEbitda * 4;
    const impliedValuationHigh = annualizedEbitda * 6;
    const netMarginPct =
      dailyOtcVolumeUsd + dailyMarketAndCardUsd > 0
        ? (dailyNetProfit / (dailyOtcVolumeUsd + dailyMarketAndCardUsd)) * 100
        : 0;

    // 12-month ramp from 35% launch capacity in M1 to 165% mature scale in M12
    const projectionSeries = Array.from({ length: 12 }, (_, idx) => {
      const rampFactor = 0.35 + (idx / 11) * 1.3;
      const otcSpreadRev = Math.round(dailyOtcGross * 30 * rampFactor);
      const marketCardRev = Math.round((dailyMarketFee + dailyBillAndFloat) * 30 * rampFactor);
      const netProfit = Math.round(monthlyNetProfit * rampFactor);
      return {
        month: `M${idx + 1}`,
        otcSpreadRev,
        marketCardRev,
        netProfit,
        totalRev: otcSpreadRev + marketCardRev
      };
    });

    return {
      dailyOtcGross,
      dailyMarketFee,
      dailyBillAndFloat,
      dailyGrossRevenue,
      dailyAffiliateCost,
      dailyInfraAndRailCost,
      dailyNetProfit,
      monthlyRevenue,
      monthlyNetProfit,
      annualizedEbitda,
      impliedValuationLow,
      impliedValuationHigh,
      netMarginPct,
      projectionSeries
    };
  }, [dailyOtcVolumeUsd, grossSpreadPct, dailyMarketAndCardUsd, affiliateRebatePct]);

  const matrixCategories = [
    'All',
    'Rates & Currency',
    'Marketplace & Cards',
    'Speed & Payouts',
    'Security & Trust'
  ];

  const filteredFeatures =
    selectedCategory === 'All'
      ? COMPARISON_DATA
      : COMPARISON_DATA.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER HERO & SUB-NAVIGATION */}
      <div
        className="rounded-3xl p-6 sm:p-7 border smoked-glass relative overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-rose-500 flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5" />
              <span>Real-Time Spread Intelligence & Market Benchmark</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Live Market Spread & Platform Benchmark
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Compare Rubby’s live zero-fee payout quotes, physical card bonuses, and OTC settlement spreads directly against Cardtonic, Prestmit, Quchange, LegitCards, and AcctBazaar.
            </p>
          </div>

          {/* Currency & Section Switcher */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              className="flex p-1 rounded-xl border smoked-glass-inset"
            >
              <button
                type="button"
                onClick={() => setBenchmarkCurrency(Currency.NGN)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  benchmarkCurrency === Currency.NGN
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                NGN (₦)
              </button>
              <button
                type="button"
                onClick={() => setBenchmarkCurrency(Currency.GHS)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  benchmarkCurrency === Currency.GHS
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                GHS (GH₵)
              </button>
            </div>
          </div>
        </div>

        {/* 3 Primary Benchmark Mode Tabs */}
        <div
          className="mt-6 p-1 rounded-2xl border smoked-glass-inset flex flex-wrap gap-1"
        >
          <button
            type="button"
            onClick={() => setActiveTab('spread')}
            className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'spread'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                : isLightMode
                  ? 'text-slate-600 hover:text-slate-950'
                  : 'text-slate-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Live Spread & Rate Comparison</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('matrix')}
            className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'matrix'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                : isLightMode
                  ? 'text-slate-600 hover:text-slate-950'
                  : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>8-Platform Feature Matrix</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('valuation')}
            className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'valuation'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                : isLightMode
                  ? 'text-slate-600 hover:text-slate-950'
                  : 'text-slate-400 hover:text-white'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>OTC Economics & Valuation</span>
          </button>
        </div>
      </div>

      {/* TAB 1: LIVE SPREAD & RATE BENCHMARK */}
      {activeTab === 'spread' && (
        <div className="space-y-6">
          {/* Interactive Calculator + Live Bar Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Interactive Card & Value Controls */}
            <div
              className="lg:col-span-5 p-6 rounded-3xl border smoked-glass space-y-5"
            >
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Compare Live Payout & Spread Edge
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Pick any card and denomination to benchmark live payout against competitors.
                </p>
              </div>

              {/* Brand Selector Grid */}
              <div className="grid grid-cols-4 gap-2 max-h-44 overflow-y-auto pr-1">
                {SUPPORTED_BRANDS.map(brand => {
                  const isSelected = brand.id === selectedBrand.id;
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() => setSelectedBrandId(brand.id)}
                      className={`p-2 rounded-xl border flex flex-col items-center gap-1 transition cursor-pointer ${
                        isSelected
                          ? 'border-rose-500 bg-rose-500/15 ring-1 ring-rose-500/40'
                          : isLightMode
                            ? 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                            : 'border-white/10 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-black text-white flex items-center justify-center p-1">
                        <BrandLogo brandId={brand.id} className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold truncate w-full text-center text-slate-800 dark:text-white">
                        {brand.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Face Value Input & Quick Presets */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-semibold text-slate-600 dark:text-slate-300">
                    Card Face Value (USD)
                  </label>
                  <div className="flex items-center gap-1">
                    {[50, 100, 200, 500].map(val => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setFaceValueUSD(val.toString())}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold cursor-pointer transition ${
                          numericValue === val
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        ${val}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono font-bold text-slate-400">
                    $
                  </span>
                  <input
                    type="number"
                    min="5"
                    max="10000"
                    value={faceValueUSD}
                    onChange={e => setFaceValueUSD(e.target.value)}
                    className={`w-full pl-8 pr-4 py-2.5 rounded-xl border text-sm font-mono font-bold focus:outline-hidden focus:border-rose-500 tabular-nums ${
                      isLightMode
                        ? 'bg-slate-50 border-slate-200 text-slate-900'
                        : 'bg-white/5 border-white/10 text-white'
                    }`}
                  />
                </div>
              </div>

              {/* Net Advantage Highlight Box */}
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300">Rubby Live Payout:</span>
                  <span className="font-mono font-black text-lg text-rose-600 dark:text-rose-400 tabular-nums">
                    {currencySymbol}
                    {rubbyTotalPayout.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300">Competitor Avg Payout:</span>
                  <span className="font-mono font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                    {currencySymbol}
                    {Math.round(marketAveragePayout).toLocaleString()}
                  </span>
                </div>
                <div className="pt-2 border-t border-rose-500/20 flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    Your Net Extra Payout:
                  </span>
                  <span className="font-mono font-black text-emerald-600 dark:text-emerald-400 tabular-nums">
                    +{currencySymbol}
                    {Math.round(netTraderAdvantage).toLocaleString()} (+{netEdgePercent}%)
                  </span>
                </div>
              </div>

              {onTradeBrand && (
                <button
                  type="button"
                  onClick={() => onTradeBrand(selectedBrand.id, numericValue)}
                  className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold flex items-center justify-center gap-2 transition shadow-lg shadow-rose-600/25 cursor-pointer"
                >
                  <span>
                    Trade ${numericValue} {selectedBrand.name} at {currencySymbol}
                    {activeRubbyRate}/$
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Right: Live Payout Bar Chart + Competitor Spread Rows */}
            <div
              className="lg:col-span-7 p-6 rounded-3xl border smoked-glass space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {selectedBrand.name} (${numericValue} USD) — Payout Across Desks
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Live comparison synced to current {benchmarkCurrency} market rate ({currencySymbol}
                    {activeRubbyRate}/$)
                  </p>
                </div>
                <span className="text-[11px] font-mono font-bold text-emerald-500">
                  OTC Clearing Desk: {currencySymbol}
                  {otcWholesaleClearRate}/$ (Spread: {currencySymbol}
                  {otcSpreadPerDollar}/$)
                </span>
              </div>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={spreadComparisonRows}
                    margin={{ top: 10, right: 12, left: 4, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(148, 163, 184, 0.15)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      stroke="#94a3b8"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      fontSize={10}
                      tickLine={false}
                      axisLine={false}
                      width={56}
                      domain={['dataMin - 500', 'auto']}
                      tickFormatter={(val: number) =>
                        benchmarkCurrency === Currency.NGN
                          ? `₦${Math.round(val / 1000)}k`
                          : `₵${Math.round(val)}`
                      }
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(225, 29, 72, 0.06)' }}
                      content={({ active, payload }) => {
                        if (!active || !payload?.length) return null;
                        const row = payload[0].payload;
                        return (
                          <div className="p-3 rounded-xl bg-slate-950 border border-white/15 text-white text-xs shadow-2xl space-y-1">
                            <p className="font-bold">{row.name}</p>
                            <p className="font-mono text-rose-400 font-bold tabular-nums">
                              Payout: {currencySymbol}
                              {row.totalPayout.toLocaleString(undefined, {
                                maximumFractionDigits: 2
                              })}
                            </p>
                            <p className="font-mono text-[10px] text-slate-300">
                              Rate: {currencySymbol}
                              {row.rate}/$ · {row.settlementTime}
                            </p>
                          </div>
                        );
                      }}
                    />
                    <Bar dataKey="totalPayout" radius={[8, 8, 0, 0]} maxBarSize={54}>
                      {spreadComparisonRows.map(entry => (
                        <Cell key={entry.id} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Clean Spread Comparison Breakdown Table */}
              <div className="overflow-x-auto border-t border-slate-100 dark:border-white/5 pt-4">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-[10px] font-mono uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-white/5">
                      <th className="pb-2">Platform</th>
                      <th className="pb-2">Unit Rate</th>
                      <th className="pb-2">Net Payout</th>
                      <th className="pb-2">Fee / Spread</th>
                      <th className="pb-2">Speed</th>
                      <th className="pb-2 text-right">Vs Rubby</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/5 font-mono">
                    {spreadComparisonRows.map(row => (
                      <tr
                        key={row.id}
                        className={
                          row.id === 'rubby'
                            ? 'bg-rose-500/10 font-bold text-slate-900 dark:text-white'
                            : 'text-slate-600 dark:text-slate-300'
                        }
                      >
                        <td className="py-2.5 font-sans font-bold">{row.name}</td>
                        <td className="py-2.5 tabular-nums">
                          {currencySymbol}
                          {row.rate}/$
                        </td>
                        <td className="py-2.5 tabular-nums font-bold">
                          {currencySymbol}
                          {row.totalPayout.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </td>
                        <td className="py-2.5 text-[11px] font-sans">{row.feeLabel}</td>
                        <td className="py-2.5 text-[11px] font-sans">{row.settlementTime}</td>
                        <td className="py-2.5 text-right tabular-nums">
                          {row.id === 'rubby' ? (
                            <span className="text-emerald-500 font-bold">Best Rate</span>
                          ) : (
                            <span className="text-rose-500">
                              -{currencySymbol}
                              {Math.round(row.rubbyDelta).toLocaleString()} (-{row.spreadDiffPct}%)
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* All 16 Supported Brands Live Spread Matrix */}
          <div
            className="rounded-3xl border smoked-glass overflow-hidden"
          >
            <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  All 16 Supported Cards — Live Spread & Bonus Schedule ({benchmarkCurrency})
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Real-time rates synced across the trading terminal vs. industry retail averages.
                </p>
              </div>
              <span className="text-[11px] font-mono text-emerald-500 font-bold">
                Zero Network or Withdrawal Fees
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-5">Gift Card Brand</th>
                    <th className="py-3 px-3">Rubby E-Code Rate</th>
                    <th className="py-3 px-3">Rubby Physical Bonus</th>
                    <th className="py-3 px-3">Market Avg Quote</th>
                    <th className="py-3 px-3">Trader Advantage</th>
                    <th className="py-3 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-xs">
                  {allBrandsSpreadTable.map(row => (
                    <tr
                      key={row.brand.id}
                      className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center p-1.5 shrink-0">
                            <BrandLogo brandId={row.brand.id} className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 dark:text-white block">
                              {row.brand.name}
                            </span>
                            <span className="text-[10px] text-slate-400">{row.brand.category}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                        {currencySymbol}
                        {row.rubbyRate}/$
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-rose-500 tabular-nums">
                        {currencySymbol}
                        {row.physicalRate}/$
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                        {currencySymbol}
                        {row.marketAvgRate}/$
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-emerald-500 tabular-nums">
                        +{currencySymbol}
                        {row.edgeAmount}/$ (+{row.edgePct}%)
                      </td>
                      <td className="py-3 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedBrandId(row.brand.id);
                            if (onTradeBrand) {
                              onTradeBrand(row.brand.id, numericValue);
                            }
                          }}
                          className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold transition cursor-pointer"
                        >
                          Trade
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 8-PLATFORM COMPETITOR FEATURE MATRIX */}
      {activeTab === 'matrix' && (
        <div className="space-y-6">
          {/* Competitor Landscape Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-rose-500" />
                <span>Competitor Landscape & Positioning</span>
              </h3>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                8 Platforms Benchmarked
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {COMPETITOR_OVERVIEWS.map(comp => (
                <div
                  key={comp.name}
                  className={`p-5 rounded-2xl border transition-all ${
                    comp.name.includes('Rubby')
                      ? 'smoked-glass bg-rose-500/10 border-rose-500/35 ring-1 ring-rose-500/20'
                      : 'smoked-glass'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${comp.accentColor}`}
                    >
                      {comp.badge}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{comp.name}</h4>
                  <p className="text-[11px] text-rose-600 dark:text-rose-400 font-medium mt-0.5">
                    {comp.tagline}
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {comp.marketPosition}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/5 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Key Strengths:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {comp.strengths.map((s, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Comparison Table */}
          <div className="rounded-3xl border smoked-glass overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <span>Direct Capabilities & Architecture Matrix</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Side-by-side comparison across gift cards, bank cards, marketplace escrow, and settlement rails.
                </p>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                {matrixCategories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[960px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th className="py-3.5 px-4 w-[250px]">Capability</th>
                    <th className="py-3.5 px-3 bg-rose-500/10 text-rose-600 dark:text-rose-400 font-extrabold w-[190px] border-x border-rose-500/20">
                      Rubby
                    </th>
                    <th className="py-3.5 px-3">Cardtonic</th>
                    <th className="py-3.5 px-3">AcctBazaar</th>
                    <th className="py-3.5 px-3">Prestmit</th>
                    <th className="py-3.5 px-3">LegitCards</th>
                    <th className="py-3.5 px-3">Quchange</th>
                    <th className="py-3.5 px-3">AfrBTC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-xs">
                  {filteredFeatures.map((row, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-slate-50/50 dark:hover:bg-white/[0.01] transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {row.feature}
                        </div>
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                          {row.category}
                        </span>
                      </td>

                      <td className="py-3 px-3 bg-rose-50/40 dark:bg-rose-950/20 border-x border-rose-500/20">
                        <div className="flex items-start gap-1.5 font-bold text-rose-700 dark:text-rose-300">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-[11px] leading-tight">{row.rubby.note}</span>
                        </div>
                      </td>

                      {(
                        [
                          row.cardtonic,
                          row.acctbazaar,
                          row.prestmit,
                          row.legitcards,
                          row.quchange,
                          row.afrbtc
                        ] as const
                      ).map((cell, cIdx) => (
                        <td key={cIdx} className="py-3 px-3">
                          <div className="flex items-start gap-1 text-slate-700 dark:text-slate-300">
                            {cell.supported ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            ) : (
                              <X className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                            )}
                            <span className="text-[11px] leading-tight">{cell.note}</span>
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: UNIT ECONOMICS & COMMERCIAL ROADMAP */}
      {activeTab === 'valuation' && (
        <div className="space-y-6">
          {/* Interactive OTC Unit Economics Calculator & KPI Strip */}
          <div
            className="p-6 sm:p-8 rounded-3xl border smoked-glass space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-500" />
                  <span>Interactive OTC Unit Economics & Commercial Roadmap</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Model daily trading volume, gross OTC spread ({selectedBrand.name}: {currencySymbol}
                  {activeRubbyRate}/$ buy vs. {currencySymbol}
                  {otcWholesaleClearRate}/$ clear), affiliate rebates, and implied enterprise value.
                </p>
              </div>
              <span className="px-3 py-1 rounded-xl text-xs font-bold font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                December 2026 Model
              </span>
            </div>

            {/* Interactive Controls + Live Output Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: 4 Financial Modeling Sliders */}
              <div
                className="lg:col-span-5 p-5 rounded-2xl border smoked-glass-inset space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                    Volume & Margin Controls
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setDailyOtcVolumeUsd(25000);
                      setGrossSpreadPct(5.8);
                      setDailyMarketAndCardUsd(8500);
                      setAffiliateRebatePct(0.85);
                    }}
                    className="text-[11px] font-bold text-rose-500 hover:text-rose-600 cursor-pointer"
                  >
                    Reset Defaults
                  </button>
                </div>

                {/* Slider 1 */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      Daily Gift Card OTC Volume
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                      ${dailyOtcVolumeUsd.toLocaleString()}/day
                    </span>
                  </div>
                  <input
                    type="range"
                    min="2000"
                    max="150000"
                    step="1000"
                    value={dailyOtcVolumeUsd}
                    onChange={e => setDailyOtcVolumeUsd(Number(e.target.value))}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                </div>

                {/* Slider 2 */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      Wholesale OTC Gross Spread
                    </span>
                    <span className="font-mono font-bold text-emerald-500 tabular-nums">
                      {grossSpreadPct.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="2.5"
                    max="9.5"
                    step="0.1"
                    value={grossSpreadPct}
                    onChange={e => setGrossSpreadPct(Number(e.target.value))}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                </div>

                {/* Slider 3 */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      Marketplace & Bank Card Volume
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                      ${dailyMarketAndCardUsd.toLocaleString()}/day
                    </span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="60000"
                    step="500"
                    value={dailyMarketAndCardUsd}
                    onChange={e => setDailyMarketAndCardUsd(Number(e.target.value))}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                </div>

                {/* Slider 4 */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      Affiliate & VIP Rebate Rate
                    </span>
                    <span className="font-mono font-bold text-amber-500 tabular-nums">
                      {affiliateRebatePct.toFixed(2)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.25"
                    max="1.5"
                    step="0.05"
                    value={affiliateRebatePct}
                    onChange={e => setAffiliateRebatePct(Number(e.target.value))}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                </div>

                {/* Live Per-$100 Card Unit Breakdown */}
                <div className="pt-3 border-t border-slate-200 dark:border-white/10 space-y-1.5 text-[11px] font-mono">
                  <div className="flex justify-between text-slate-500 dark:text-slate-400">
                    <span>Total Daily GMV:</span>
                    <strong className="text-slate-900 dark:text-white tabular-nums">
                      ${(dailyOtcVolumeUsd + dailyMarketAndCardUsd).toLocaleString()} USD
                    </strong>
                  </div>
                  <div className="flex justify-between text-slate-500 dark:text-slate-400">
                    <span>Blended Net Margin:</span>
                    <strong className="text-emerald-500 tabular-nums">
                      {unitEconomics.netMarginPct.toFixed(2)}%
                    </strong>
                  </div>
                  <div className="flex justify-between text-slate-500 dark:text-slate-400">
                    <span>Daily Affiliate & Rail Cost:</span>
                    <strong className="text-rose-500 tabular-nums">
                      -${Math.round(unitEconomics.dailyAffiliateCost + unitEconomics.dailyInfraAndRailCost).toLocaleString()}/day
                    </strong>
                  </div>
                </div>
              </div>

              {/* Right: Live P&L Summary + 12-Month Scale Projection Chart */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-2xl border smoked-glass-inset">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">
                      Daily Gross Rev
                    </span>
                    <span className="text-lg font-black font-mono text-slate-900 dark:text-white tabular-nums block mt-0.5">
                      ${Math.round(unitEconomics.dailyGrossRevenue).toLocaleString()}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl border smoked-glass-inset">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">
                      Daily Net Profit
                    </span>
                    <span className="text-lg font-black font-mono text-emerald-500 tabular-nums block mt-0.5">
                      ${Math.round(unitEconomics.dailyNetProfit).toLocaleString()}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl border smoked-glass-inset">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">
                      30D Net Profit
                    </span>
                    <span className="text-lg font-black font-mono text-rose-500 tabular-nums block mt-0.5">
                      ${Math.round(unitEconomics.monthlyNetProfit).toLocaleString()}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl border smoked-glass-inset">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">
                      4x–6x EBITDA Value
                    </span>
                    <span className="text-sm sm:text-base font-black font-mono text-amber-500 tabular-nums block mt-1">
                      ${(unitEconomics.impliedValuationLow / 1000000).toFixed(2)}M–$
                      {(unitEconomics.impliedValuationHigh / 1000000).toFixed(2)}M
                    </span>
                  </div>
                </div>

                {/* Recharts 12-Month Scale & Profit Projection */}
                <div className="p-4 rounded-2xl border smoked-glass-inset">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        12-Month Commercial Revenue & EBITDA Ramp (USD / Month)
                      </h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        Projects growth from 35% Month-1 soft launch liquidity to 165% mature desk capacity.
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-mono">
                      <span className="flex items-center gap-1 text-rose-500">
                        <span className="w-2 h-2 rounded-xs bg-rose-500 inline-block" />
                        Total Revenue
                      </span>
                      <span className="flex items-center gap-1 text-emerald-500">
                        <span className="w-2 h-2 rounded-xs bg-emerald-500 inline-block" />
                        Net EBITDA
                      </span>
                    </div>
                  </div>

                  <div className="h-52 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={unitEconomics.projectionSeries}
                        margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="revRampGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#e11d48" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#e11d48" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="netRampGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="rgba(148, 163, 184, 0.15)"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="month"
                          stroke="#94a3b8"
                          fontSize={10}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#94a3b8"
                          fontSize={10}
                          tickLine={false}
                          axisLine={false}
                          width={52}
                          tickFormatter={(val: number) => `$${Math.round(val / 1000)}k`}
                        />
                        <Tooltip
                          content={({ active, payload }) => {
                            if (!active || !payload?.length) return null;
                            const d = payload[0].payload;
                            return (
                              <div className="p-3 rounded-xl bg-slate-950 border border-white/15 text-white text-xs shadow-2xl space-y-1 font-mono">
                                <p className="font-sans font-bold text-white">{d.month} Run-Rate</p>
                                <p className="text-rose-400">
                                  Total Rev: ${d.totalRev.toLocaleString()}/mo
                                </p>
                                <p className="text-emerald-400">
                                  Net Profit: ${d.netProfit.toLocaleString()}/mo
                                </p>
                                <p className="text-[10px] text-slate-400">
                                  OTC: ${d.otcSpreadRev.toLocaleString()} · Market/Cards: $
                                  {d.marketCardRev.toLocaleString()}
                                </p>
                              </div>
                            );
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="totalRev"
                          stroke="#e11d48"
                          strokeWidth={2}
                          fill="url(#revRampGrad)"
                        />
                        <Area
                          type="monotone"
                          dataKey="netProfit"
                          stroke="#10b981"
                          strokeWidth={2}
                          fill="url(#netRampGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Stage Commercial Execution Roadmap */}
          <div
            className="p-6 sm:p-8 rounded-3xl border smoked-glass space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-rose-500" />
                  <span>4-Phase Commercial Rollout & Infrastructure Roadmap</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Concrete engineering, regulatory, and liquidity milestones from today’s terminal to institutional scale.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {/* Phase 1 */}
              <div className="p-5 rounded-2xl border border-emerald-500/35 bg-emerald-500/[0.06] flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-500">
                      Phase 1 · Complete
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Product Terminal & UX
                  </h4>
                  <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                    <li className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>16 authentic physical gift card designs + photo upload</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>3 live Rubby Bank Cards (Mastercard, Visa, Verve)</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>P2P Marketplace, 15-min Escrow & dual NGN/GHS wallet</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-emerald-500/20 text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  Value Benchmark: $45k–$75k IP
                </div>
              </div>

              {/* Phase 2 */}
              <div className="p-5 rounded-2xl border border-rose-500/35 bg-rose-500/[0.06] flex flex-col justify-between space-y-3 ring-1 ring-rose-500/20">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-500">
                      Phase 2 · Next Step
                    </span>
                    <Clock className="w-4 h-4 text-rose-500" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Auth & Cloud Ledger
                  </h4>
                  <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                    <li className="flex items-start gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      <span>User accounts, role permissions & 2FA login</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      <span>Firestore / PostgreSQL double-entry ledger sync</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      <span>Server-side escrow lock & admin dispute console</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-rose-500/20 text-[10px] font-mono font-bold text-rose-600 dark:text-rose-400">
                  Target Window: Weeks 1–3
                </div>
              </div>

              {/* Phase 3 */}
              <div
                className="p-5 rounded-2xl border smoked-glass-inset flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-500">
                      Phase 3 · Partner Rails
                    </span>
                    <ShieldCheck className="w-4 h-4 text-sky-500" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    KYC, Banking & Card APIs
                  </h4>
                  <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                    <li className="flex items-start gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                      <span>Paystack / Monnify / Providus NIP NUBAN webhooks</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                      <span>Maplerad / Sudo live virtual USD & Verve issuing</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                      <span>Smile ID / Prembly BVN/NIN & CAC compliance</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-white/10 text-[10px] font-mono font-bold text-sky-500">
                  Valuation Target: $150k–$320k
                </div>
              </div>

              {/* Phase 4 */}
              <div
                className="p-5 rounded-2xl border smoked-glass-inset flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-500">
                      Phase 4 · Scale Desk
                    </span>
                    <TrendingUp className="w-4 h-4 text-amber-500" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Institutional Liquidity
                  </h4>
                  <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                    <li className="flex items-start gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>Direct secondary US/Asian wholesale card clearing</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>Automated WhatsApp OTC desk & VIP bulk tiers</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>$1.0M–$5.0M monthly GMV multi-corridor volume</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-white/10 text-[10px] font-mono font-bold text-amber-500">
                  Run-Rate: $1.5M–$4.5M+ Value
                </div>
              </div>
            </div>
          </div>

          {/* 4-Pillar Revenue Stream Breakdown */}
          <div
            className="p-6 rounded-3xl border smoked-glass space-y-4"
          >
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-rose-500" />
              <span>Active Revenue Streams ({selectedBrand.name} Unit Example)</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div
                className="p-4 rounded-2xl border smoked-glass-inset space-y-1.5"
              >
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <Coins className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>1. OTC Spread Margin</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Acquiring {selectedBrand.name} at {currencySymbol}
                  {activeRubbyRate}/$ and clearing wholesale at {currencySymbol}
                  {otcWholesaleClearRate}/$ captures {currencySymbol}
                  {otcSpreadPerDollar}/$ (~{grossSpreadPct.toFixed(1)}% gross).
                </p>
              </div>

              <div
                className={`p-4 rounded-2xl border space-y-1.5 ${
                  isLightMode
                    ? 'bg-slate-50 border-slate-200'
                    : 'bg-white/[0.03] border-white/10'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <ShoppingBag className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>2. P2P Escrow Fees</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Escrow settlement fees (1.5%–3.0%) on Marketplace eSIMs, virtual numbers, SaaS vouchers, and discounted cards.
                </p>
              </div>

              <div
                className={`p-4 rounded-2xl border space-y-1.5 ${
                  isLightMode
                    ? 'bg-slate-50 border-slate-200'
                    : 'bg-white/[0.03] border-white/10'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <CreditCard className="w-4 h-4 text-sky-500 shrink-0" />
                  <span>3. Bank Card FX & Top-Up</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Card funding spreads (₦1,520/$), issuing fees, and international interchange on Rubby Mastercard, Visa & Verve.
                </p>
              </div>

              <div
                className={`p-4 rounded-2xl border space-y-1.5 ${
                  isLightMode
                    ? 'bg-slate-50 border-slate-200'
                    : 'bg-white/[0.03] border-white/10'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>4. Utility & Float Yield</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Airtime, data, power & cable TV vending rebates plus treasury yield on overnight wallet float balances.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
