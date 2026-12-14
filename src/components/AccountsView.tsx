import React, { useState, useEffect } from 'react';
import {
  Building2,
  Coins,
  CreditCard,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  RotateCw,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Wallet
} from 'lucide-react';
import { Currency } from '../types';
import VirtualAccountsView from './VirtualAccountsView';
import CryptoDepositView from './CryptoDepositView';
import RealtimeBankCard, {
  BankCardTier,
  RUBBY_BANK_CARD_TIERS
} from './RealtimeBankCard';

interface AccountsViewProps {
  nairaBalance: number;
  cedisBalance: number;
  dollarCardBalance: number;
  cardholderName: string;
  initialTab?: 'bank' | 'crypto' | 'cards';
  onDepositSimulated: (currency: Currency, amount: number, senderName: string, bank: string) => void;
  onCryptoCredited: (currency: Currency, amountFiat: number, cryptoAmount: string, asset: string) => void;
  onFundDollarCard: (usdAmount: number, sourceCurrency: Currency) => { ok: boolean; error?: string };
  onSpendFromCard: (tier: BankCardTier, amount: number, merchant: string) => { ok: boolean; error?: string };
  isLightMode?: boolean;
}

const SAMPLE_CARD_MERCHANTS: Record<
  BankCardTier,
  { label: string; amount: number; merchant: string }[]
> = {
  obsidian_mc: [
    { label: 'Spotify Duo · $14.99', amount: 14.99, merchant: 'Spotify AB Stockholm' },
    { label: 'ChatGPT Plus · $20.00', amount: 20, merchant: 'OpenAI Billing US' },
    { label: 'AWS Cloud · $45.00', amount: 45, merchant: 'Amazon Web Services' }
  ],
  imperial_visa: [
    { label: 'Apple iCloud+ · $9.99', amount: 9.99, merchant: 'Apple Services US' },
    { label: 'Domain Renewal · $18.50', amount: 18.5, merchant: 'Cloudflare Registrar' },
    { label: 'Figma Pro · $15.00', amount: 15, merchant: 'Figma Inc San Francisco' }
  ],
  heritage_verve: [
    { label: 'Uber Lagos · ₦6,500', amount: 6500, merchant: 'Uber Technologies NG' },
    { label: 'Shoprite POS · ₦18,200', amount: 18200, merchant: 'Shoprite Victoria Island' },
    { label: 'Showmax Pro · ₦6,300', amount: 6300, merchant: 'MultiChoice Nigeria' }
  ]
};

export default function AccountsView({
  nairaBalance,
  cedisBalance,
  dollarCardBalance,
  cardholderName,
  initialTab = 'bank',
  onDepositSimulated,
  onCryptoCredited,
  onFundDollarCard,
  onSpendFromCard,
  isLightMode = false
}: AccountsViewProps) {
  const [activeAccountTab, setActiveAccountTab] = useState<'bank' | 'crypto' | 'cards'>(initialTab);
  const [selectedTier, setSelectedTier] = useState<BankCardTier>('obsidian_mc');

  useEffect(() => {
    setActiveAccountTab(initialTab);
  }, [initialTab]);

  // Real-time Card Controls State
  const [frozenByTier, setFrozenByTier] = useState<Record<BankCardTier, boolean>>({
    obsidian_mc: false,
    imperial_visa: false,
    heritage_verve: false
  });
  const [showFullPan, setShowFullPan] = useState(false);
  const [showCvv, setShowCvv] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [spendingLimit, setSpendingLimit] = useState(2500);

  // Funding & Spend Feedback State
  const [fundAmountUsd, setFundAmountUsd] = useState('25');
  const [fundCurrency, setFundCurrency] = useState<Currency>(Currency.NGN);
  const [cardNotice, setCardNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const activeConfig = RUBBY_BANK_CARD_TIERS[selectedTier];
  const isCardFrozen = frozenByTier[selectedTier];
  const displayedBalance =
    activeConfig.currencyCode === 'NGN' ? nairaBalance : dollarCardBalance;

  const ngnPerUsd = 1520;
  const ghsPerUsd = 12.6;
  const parsedFundUsd = parseFloat(fundAmountUsd) || 0;
  const requiredWalletCost =
    fundCurrency === Currency.NGN
      ? Math.round(parsedFundUsd * ngnPerUsd)
      : Number((parsedFundUsd * ghsPerUsd).toFixed(2));

  const handleFundSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCardNotice(null);
    if (parsedFundUsd <= 0) {
      setCardNotice({ type: 'err', text: 'Enter a valid USD amount to fund your card.' });
      return;
    }
    const result = onFundDollarCard(parsedFundUsd, fundCurrency);
    if (!result.ok) {
      setCardNotice({ type: 'err', text: result.error || 'Insufficient wallet balance.' });
      return;
    }
    setCardNotice({
      type: 'ok',
      text: `Loaded +$${parsedFundUsd.toFixed(2)} USD onto ${activeConfig.name} instantaneously.`
    });
  };

  const handleQuickTestSpend = (amount: number, merchant: string) => {
    setCardNotice(null);
    if (isCardFrozen) {
      setCardNotice({
        type: 'err',
        text: `${activeConfig.name} is currently frozen. Unfreeze it to authorize payments.`
      });
      return;
    }
    const result = onSpendFromCard(selectedTier, amount, merchant);
    if (!result.ok) {
      setCardNotice({ type: 'err', text: result.error || 'Transaction declined.' });
      return;
    }
    const symbol = activeConfig.currencyCode === 'NGN' ? '₦' : '$';
    setCardNotice({
      type: 'ok',
      text: `Authorized ${symbol}${amount.toLocaleString()} at ${merchant}. Balance & ledger updated.`
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Segmented Navigation Switcher */}
      <div
        className={`p-1.5 rounded-2xl border flex flex-wrap gap-1 ${
          isLightMode ? 'bg-slate-100 border-slate-200' : 'bg-white/5 border-white/10'
        }`}
      >
        <button
          type="button"
          onClick={() => setActiveAccountTab('bank')}
          className={`flex-1 min-w-[140px] py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
            activeAccountTab === 'bank'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
              : isLightMode
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-slate-400 hover:text-white'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Virtual Bank & MoMo</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveAccountTab('crypto')}
          className={`flex-1 min-w-[140px] py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
            activeAccountTab === 'crypto'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
              : isLightMode
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-slate-400 hover:text-white'
          }`}
        >
          <Coins className="w-4 h-4" />
          <span>Crypto Auto-Sweep (USDT / BTC)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveAccountTab('cards')}
          className={`flex-1 min-w-[140px] py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
            activeAccountTab === 'cards'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
              : isLightMode
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-slate-400 hover:text-white'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Rubby Bank Cards (Live)</span>
        </button>
      </div>

      {/* TAB 1: BANK & MOMO ACCOUNTS */}
      {activeAccountTab === 'bank' && (
        <VirtualAccountsView
          nairaBalance={nairaBalance}
          cedisBalance={cedisBalance}
          onDepositSimulated={onDepositSimulated}
          isLightMode={isLightMode}
        />
      )}

      {/* TAB 2: CRYPTO AUTO-SWEEP */}
      {activeAccountTab === 'crypto' && (
        <CryptoDepositView
          nairaBalance={nairaBalance}
          cedisBalance={cedisBalance}
          onCryptoCredited={onCryptoCredited}
          isLightMode={isLightMode}
        />
      )}

      {/* TAB 3: REAL-TIME RUBBY BANK CARDS VAULT */}
      {activeAccountTab === 'cards' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl border smoked-glass">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 pb-5 border-b border-slate-200 dark:border-white/10">
              <div className="max-w-2xl space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-rose-500">
                  Real-Time Card Issuing & Live Settlement
                </span>
                <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                  Rubby Bank Cards Vault
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Live interactive Mastercard, Visa Platinum, and Naira Verve debit cards synced directly to your real wallet balances, cardholder identity, and security controls.
                </p>
              </div>

              {/* Card Tier Selector */}
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(RUBBY_BANK_CARD_TIERS) as BankCardTier[]).map((tierKey) => {
                  const t = RUBBY_BANK_CARD_TIERS[tierKey];
                  const active = selectedTier === tierKey;
                  return (
                    <button
                      key={tierKey}
                      type="button"
                      onClick={() => {
                        setSelectedTier(tierKey);
                        setIsFlipped(false);
                        setCardNotice(null);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer border whitespace-nowrap ${
                        active
                          ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                          : isLightMode
                            ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                            : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                      }`}
                    >
                      {t.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Live Interactive Real-Time Rubby Bank Card */}
              <div className="lg:col-span-6 flex flex-col items-center space-y-4">
                <div className="w-full max-w-md flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-white">
                    {activeConfig.name} · {activeConfig.currencyCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsFlipped((p) => !p)}
                    className="inline-flex items-center gap-1.5 text-rose-500 hover:text-rose-600 font-bold cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{isFlipped ? 'Show Front' : 'Flip for CVV & Stripe'}</span>
                  </button>
                </div>

                <RealtimeBankCard
                  tier={selectedTier}
                  cardholderName={cardholderName}
                  balanceAmount={displayedBalance}
                  isFrozen={isCardFrozen}
                  showFullPan={showFullPan}
                  onTogglePan={() => setShowFullPan((p) => !p)}
                  showCvv={showCvv}
                  onToggleCvv={() => setShowCvv((p) => !p)}
                  isFlipped={isFlipped}
                  onToggleFlip={() => setIsFlipped((p) => !p)}
                />

                {/* Quick Card Inspection Strip */}
                <div className="w-full max-w-md flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                  <div className="font-mono text-slate-500 dark:text-slate-400">
                    Live Card Balance:{' '}
                    <strong className="text-emerald-500 font-extrabold tabular-nums">
                      {activeConfig.currencySymbol}
                      {displayedBalance.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })}
                    </strong>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowFullPan((p) => !p)}
                      className="flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-rose-500 font-semibold cursor-pointer"
                    >
                      {showFullPan ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{showFullPan ? 'Mask Number' : 'Show Full PAN'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsFlipped(true);
                        setShowCvv((p) => !p);
                      }}
                      className="flex items-center gap-1 text-rose-500 font-semibold hover:underline cursor-pointer"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>{showCvv ? 'Hide CVV' : 'Reveal CVV'}</span>
                    </button>
                  </div>
                </div>

                {/* Live Test Authorization Strip */}
                <div
                  className={`w-full max-w-md p-4 rounded-2xl border space-y-2.5 ${
                    isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.03] border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      Test Real-Time Card Authorization
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">Instant Debit</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SAMPLE_CARD_MERCHANTS[selectedTier].map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleQuickTestSpend(item.amount, item.merchant)}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold font-mono transition cursor-pointer border flex items-center gap-1.5 ${
                          isLightMode
                            ? 'bg-white hover:bg-rose-50 border-slate-200 hover:border-rose-300 text-slate-800'
                            : 'bg-white/5 hover:bg-rose-500/15 border-white/10 hover:border-rose-500/30 text-white'
                        }`}
                      >
                        <ArrowUpRight className="w-3 h-3 text-rose-500" />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Live Funding & Security Controls */}
              <div className="lg:col-span-6 space-y-4">
                {cardNotice && (
                  <div
                    role="status"
                    className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-start gap-2.5 ${
                      cardNotice.type === 'ok'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {cardNotice.type === 'ok' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{cardNotice.text}</span>
                  </div>
                )}

                {/* Instant Fund USD Card from Naira / Cedis Wallet */}
                {activeConfig.currencyCode === 'USD' ? (
                  <form
                    onSubmit={handleFundSubmit}
                    className={`p-5 rounded-2xl border space-y-3.5 ${
                      isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Wallet className="w-4 h-4 text-rose-500" />
                        <span>Top Up Dollar Card from Wallet</span>
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400">
                        Rate: {fundCurrency === Currency.NGN ? `₦${ngnPerUsd}/$` : `GH₵${ghsPerUsd}/$`}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 mb-1">
                          Load Amount (USD)
                        </label>
                        <input
                          type="number"
                          min="5"
                          max="5000"
                          step="1"
                          value={fundAmountUsd}
                          onChange={(e) => setFundAmountUsd(e.target.value)}
                          className={`w-full px-3 py-2 rounded-xl border text-xs font-mono font-bold focus:outline-hidden focus:border-rose-500 ${
                            isLightMode
                              ? 'bg-white border-slate-300 text-slate-900'
                              : 'bg-black/40 border-white/10 text-white'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 mb-1">
                          Pay Using Wallet
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => setFundCurrency(Currency.NGN)}
                            className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                              fundCurrency === Currency.NGN
                                ? 'bg-rose-600 text-white'
                                : isLightMode
                                  ? 'bg-white border border-slate-200 text-slate-700'
                                  : 'bg-white/5 border border-white/10 text-slate-300'
                            }`}
                          >
                            NGN
                          </button>
                          <button
                            type="button"
                            onClick={() => setFundCurrency(Currency.GHS)}
                            className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                              fundCurrency === Currency.GHS
                                ? 'bg-rose-600 text-white'
                                : isLightMode
                                  ? 'bg-white border border-slate-200 text-slate-700'
                                  : 'bg-white/5 border border-white/10 text-slate-300'
                            }`}
                          >
                            GHS
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>
                        Wallet Cost:{' '}
                        <strong className={isLightMode ? 'text-slate-900' : 'text-white'}>
                          {fundCurrency === Currency.NGN
                            ? `₦${requiredWalletCost.toLocaleString()}`
                            : `GH₵${requiredWalletCost.toLocaleString()}`}
                        </strong>
                      </span>
                      <span>
                        Available:{' '}
                        {fundCurrency === Currency.NGN
                          ? `₦${nairaBalance.toLocaleString()}`
                          : `GH₵${cedisBalance.toLocaleString()}`}
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shadow-md shadow-rose-600/20 cursor-pointer"
                    >
                      Fund +${parsedFundUsd.toFixed(2)} USD Instantly
                    </button>
                  </form>
                ) : (
                  <div
                    className={`p-5 rounded-2xl border space-y-2 ${
                      isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/5'
                    }`}
                  >
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                      Direct Naira Wallet Settlement
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Your Rubby Naira Premier Verve card draws directly from your live Providus NUBAN wallet balance (₦{nairaBalance.toLocaleString()}). Any gift card payout or bank deposit updates this card instantaneously.
                    </p>
                  </div>
                )}

                {/* Card Security & Spending Controls */}
                <div
                  className={`p-5 rounded-2xl border ${
                    isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/5'
                  } space-y-4`}
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    Card Security & Spending Controls
                  </h4>

                  <div className="flex items-center justify-between py-2 border-b border-slate-200 dark:border-white/5">
                    <div>
                      <span className="text-xs font-semibold block text-slate-900 dark:text-white">
                        Freeze {activeConfig.name}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Instantly block all incoming online & POS debits
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFrozenByTier((prev) => ({
                          ...prev,
                          [selectedTier]: !prev[selectedTier]
                        }))
                      }
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                        isCardFrozen
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {isCardFrozen ? 'Unfreeze Card' : 'Freeze Card'}
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-semibold text-slate-900 dark:text-white">
                        Monthly Spend Ceiling
                      </span>
                      <span className="text-xs font-mono font-bold text-rose-500 tabular-nums">
                        ${spendingLimit.toLocaleString()} USD
                      </span>
                    </div>
                    <input
                      type="range"
                      min="200"
                      max="5000"
                      step="100"
                      value={spendingLimit}
                      onChange={(e) => setSpendingLimit(Number(e.target.value))}
                      className="w-full accent-rose-600"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                      <span>$200 Min</span>
                      <span>$5,000 Max</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="text-[11px]">
                      Zero FX markup fee. 3D Secure 2.0 OTP authentication delivers code via SMS & registered email.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
