import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  ShieldCheck, 
  Zap, 
  Sparkles, 
  BellRing,
  Award,
  DollarSign,
  TrendingUp,
  X,
  Languages,
  Calculator,
  ArrowDownLeft,
  MessageSquare,
  Tag,
  Activity,
  ArrowRightLeft,
  Sun,
  Moon,
  Wallet,
  ArrowUpRight,
  CheckCircle2,
  Search,
  Trophy,
  Lock,
  BarChart3,
  Layers,
  ChevronRight,
  Check,
  Scale,
  Smartphone,
  Building2,
  Coins,
  Eye,
  EyeOff,
  MoreHorizontal,
  Home,
  CreditCard,
  Lightbulb,
  ChevronDown,
  Send,
  ShoppingBag,
  Gift,
  Store,
  Repeat
} from 'lucide-react';
import {
  Currency,
  SUPPORTED_BRANDS,
  Trade,
  WalletTransaction,
  RateAlert,
  MarketplaceListing,
  EscrowOrder,
  ReferralInvite,
  UserProfile
} from './types';
import TradeForm, { RepeatTradePreset } from './components/TradeForm';
import WalletCard from './components/WalletCard';
import RateAlerts from './components/RateAlerts';
import Leaderboard from './components/Leaderboard';
import SecurityPanel from './components/SecurityPanel';
import TransactionHistory from './components/TransactionHistory';
import VolumeTrendChart from './components/VolumeTrendChart';
import LiveChat from './components/LiveChat';
import CurrencyCalculator from './components/CurrencyCalculator';
import WeeklySummaryModal from './components/WeeklySummaryModal';
import BrandLogo from './components/BrandLogo';
import MarketComparisonView from './components/MarketComparisonView';
import BillPaymentsView from './components/BillPaymentsView';
import KycVerificationView from './components/KycVerificationView';
import CryptoDepositView from './components/CryptoDepositView';
import VirtualAccountsView from './components/VirtualAccountsView';
import WhatsAppBotView from './components/WhatsAppBotView';
import AccountsView from './components/AccountsView';
import RubbyLogo from './components/RubbyLogo';
import RealCardsCatalog from './components/RealCardsCatalog';
import { BankCardTier, RUBBY_BANK_CARD_TIERS } from './components/RealtimeBankCard';
import ClientShowcaseBar from './components/ClientShowcaseBar';
import TransactionReceiptModal, { ReceiptData } from './components/TransactionReceiptModal';
import ClientDueDiligenceModal from './components/ClientDueDiligenceModal';
import MarketplaceView from './components/MarketplaceView';
import EscrowOrdersView from './components/EscrowOrdersView';
import ReferralsView from './components/ReferralsView';
import AuthProfileModal from './components/AuthProfileModal';
import Header from './components/Header';
import Footer from './components/Footer';
import WorkspaceSidebar from './components/WorkspaceSidebar';
import { getInitialTrades, getInitialWalletTransactions } from './initialTrades';
import {
  DEFAULT_USER_PROFILE,
  INITIAL_MARKETPLACE_LISTINGS,
  INITIAL_ESCROW_ORDERS,
  INITIAL_REFERRALS
} from './initialMarketplace';
import { avatarTraderVipImg, resolveBundledAvatar } from './assets/cardImages';

// Active Workspace View Types
export type WorkspaceView =
  | 'overview'
  | 'exchange'
  | 'marketplace'
  | 'escrow'
  | 'referrals'
  | 'cards_catalog'
  | 'bills'
  | 'accounts'
  | 'rates'
  | 'ledger'
  | 'kyc'
  | 'whatsapp_bot'
  | 'vip'
  | 'security'
  | 'comparison'
  | 'wallets';

export default function App() {
  // CLIENT PRESENTATION & PROOF MODAL STATES
  const [activeReceipt, setActiveReceipt] = useState<ReceiptData | null>(null);
  const [showDueDiligenceModal, setShowDueDiligenceModal] = useState<boolean>(false);

  // THEME STATE
  const [isLightMode, setIsLightMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('rubby_theme');
    return saved === 'light';
  });

  // ACTIVE WORKSPACE VIEW STATE
  const [activeView, setActiveView] = useState<WorkspaceView>(() => {
    const saved = localStorage.getItem('rubby_active_view');
    if (
      saved &&
      [
        'overview',
        'exchange',
        'marketplace',
        'escrow',
        'referrals',
        'cards_catalog',
        'bills',
        'accounts',
        'rates',
        'ledger',
        'kyc',
        'whatsapp_bot',
        'vip',
        'security',
        'comparison',
        'wallets'
      ].includes(saved)
    ) {
      return saved as WorkspaceView;
    }
    return 'overview';
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [pendingRepeatTrade, setPendingRepeatTrade] = useState<RepeatTradePreset | null>(null);
  const [accountsInitialTab, setAccountsInitialTab] = useState<'bank' | 'crypto' | 'cards'>('bank');

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('rubby_user_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          avatar: resolveBundledAvatar(parsed?.avatar)
        };
      } catch {
        return DEFAULT_USER_PROFILE;
      }
    }
    return DEFAULT_USER_PROFILE;
  });

  const [marketplaceListings, setMarketplaceListings] = useState<MarketplaceListing[]>(() => {
    const saved = localStorage.getItem('rubby_marketplace_listings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_MARKETPLACE_LISTINGS;
      }
    }
    return INITIAL_MARKETPLACE_LISTINGS;
  });

  const [escrowOrders, setEscrowOrders] = useState<EscrowOrder[]>(() => {
    const saved = localStorage.getItem('rubby_escrow_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_ESCROW_ORDERS;
      }
    }
    return INITIAL_ESCROW_ORDERS;
  });

  const [referralInvites, setReferralInvites] = useState<ReferralInvite[]>(() => {
    const saved = localStorage.getItem('rubby_referrals');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_REFERRALS;
      }
    }
    return INITIAL_REFERRALS;
  });

  const [claimedReferralNGN, setClaimedReferralNGN] = useState<number>(() => {
    const saved = localStorage.getItem('rubby_claimed_ref_ngn');
    return saved ? parseFloat(saved) : 45000;
  });

  const [isBalanceHidden, setIsBalanceHidden] = useState<boolean>(() => {
    return localStorage.getItem('rubby_hide_bal') === 'true';
  });

  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    return localStorage.getItem('rubby_sidebar_collapsed') === 'true';
  });

  const toggleSidebarCollapse = () => {
    setIsSidebarCollapsed(prev => {
      const next = !prev;
      localStorage.setItem('rubby_sidebar_collapsed', next.toString());
      return next;
    });
  };

  const toggleHideBalance = () => {
    setIsBalanceHidden(prev => {
      const next = !prev;
      localStorage.setItem('rubby_hide_bal', next.toString());
      return next;
    });
  };

  const handleSelectView = (view: WorkspaceView) => {
    setActiveView(view);
    setIsMoreMenuOpen(false);
    localStorage.setItem('rubby_active_view', view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleGlobalRepeatTrade = (e: Event) => {
      const customEvent = e as CustomEvent<RepeatTradePreset>;
      if (!customEvent.detail) return;
      setPendingRepeatTrade(customEvent.detail);
      setActiveView('exchange');
      setIsMoreMenuOpen(false);
      localStorage.setItem('rubby_active_view', 'exchange');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('repeat-rubby-trade', handleGlobalRepeatTrade);
    return () => window.removeEventListener('repeat-rubby-trade', handleGlobalRepeatTrade);
  }, []);

  const [showWeeklySummaryModal, setShowWeeklySummaryModal] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('rubby_theme', isLightMode ? 'light' : 'dark');
    if (isLightMode) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, [isLightMode]);

  // WALLET STATES
  const [nairaBalance, setNairaBalance] = useState(() => {
    const saved = localStorage.getItem('rubby_naira_bal');
    return saved ? parseFloat(saved) : 48500; // ₦48,500 NGN starter balance
  });
  
  const [cedisBalance, setCedisBalance] = useState(() => {
    const saved = localStorage.getItem('rubby_cedis_bal');
    return saved ? parseFloat(saved) : 620; // ₵620 GHS starter balance
  });

  const [dollarCardBalance, setDollarCardBalance] = useState(() => {
    const saved = localStorage.getItem('rubby_dollar_card_bal');
    return saved ? parseFloat(saved) : 1000; // $1,000.00 USD starter Rubby Bank Card balance
  });

  const [rubbyPoints, setRubbyPoints] = useState(() => {
    const saved = localStorage.getItem('rubby_points_bal');
    return saved ? parseInt(saved, 10) : 250; // 250 RP starter points
  });

  const [userTradeVolume, setUserTradeVolume] = useState(() => {
    const saved = localStorage.getItem('rubby_trade_volume');
    return saved ? parseFloat(saved) : 1200; // $1,200 starter trade volume
  });

  // Live Activity Feed Rotator State
  const [currentActivityIdx, setCurrentActivityIdx] = useState(0);
  useEffect(() => {
    const handle = setInterval(() => {
      setCurrentActivityIdx((prev) => (prev + 1) % 5);
    }, 4500);
    return () => clearInterval(handle);
  }, []);

  // LEDGERS & TRADES
  const [trades, setTrades] = useState<Trade[]>(() => {
    const saved = localStorage.getItem('rubby_trades');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length >= 50) return parsed;
    }
    return getInitialTrades();
  });

  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>(() => {
    const saved = localStorage.getItem('rubby_wallet_txs');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length >= 20) return parsed;
    }
    return getInitialWalletTransactions();
  });

  // RATE ALERTS & TARGET FEEDS
  const [rateAlerts, setRateAlerts] = useState<RateAlert[]>(() => {
    const saved = localStorage.getItem('rubby_rate_alerts');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'alert-init1',
        brandId: 'steam',
        brandName: 'Steam Wallet',
        targetRate: 885,
        currency: Currency.NGN,
        condition: 'above',
        isActive: true,
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [liveRates, setLiveRates] = useState<Record<string, { NGN: number; GHS: number }>>(() => {
    const initialRates: Record<string, { NGN: number; GHS: number }> = {};
    SUPPORTED_BRANDS.forEach(b => {
      initialRates[b.id] = { ...b.rates };
    });
    return initialRates;
  });

  const [ratesHistory, setRatesHistory] = useState<Record<string, number[]>>(() => {
    const initialHist: Record<string, number[]> = {};
    SUPPORTED_BRANDS.forEach(b => {
      const base = b.rates.NGN;
      initialHist[b.id] = [
        base - 14, 
        base - 8, 
        base - 11, 
        base - 3, 
        base - 7, 
        base - 2,
        base
      ];
    });
    return initialHist;
  });

  const computeSparklinePath = (points: number[], width = 45, height = 15) => {
    if (!points || points.length < 2) return '';
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min === 0 ? 1 : max - min;
    
    return points
      .map((val, index) => {
        const x = (index / (points.length - 1)) * width;
        const y = height - ((val - min) / range) * height;
        return `${index === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  };

  // SYSTEM TARGET ALERTS TOAST
  const [toastNotification, setToastNotification] = useState<{ 
    id: string; 
    title: string; 
    body: string;
    actionLabel?: string;
    onAction?: () => void;
  } | null>(null);

  // CONSOLE DENSITY CURRENCY SWITCH LINK
  const [globalPayoutCurrency, setGlobalPayoutCurrency] = useState<Currency>(Currency.NGN);

  // SAVE PROGRESS TO LOCALSTORAGE ON RE-RENDER
  useEffect(() => {
    localStorage.setItem('rubby_naira_bal', nairaBalance.toString());
    localStorage.setItem('rubby_cedis_bal', cedisBalance.toString());
    localStorage.setItem('rubby_dollar_card_bal', dollarCardBalance.toString());
    localStorage.setItem('rubby_points_bal', rubbyPoints.toString());
    localStorage.setItem('rubby_trade_volume', userTradeVolume.toString());
    localStorage.setItem('rubby_trades', JSON.stringify(trades));
    localStorage.setItem('rubby_wallet_txs', JSON.stringify(walletTransactions));
    localStorage.setItem('rubby_rate_alerts', JSON.stringify(rateAlerts));
    localStorage.setItem('rubby_user_profile', JSON.stringify(userProfile));
    localStorage.setItem('rubby_marketplace_listings', JSON.stringify(marketplaceListings));
    localStorage.setItem('rubby_escrow_orders', JSON.stringify(escrowOrders));
    localStorage.setItem('rubby_referrals', JSON.stringify(referralInvites));
    localStorage.setItem('rubby_claimed_ref_ngn', claimedReferralNGN.toString());
  }, [
    nairaBalance,
    cedisBalance,
    dollarCardBalance,
    rubbyPoints,
    userTradeVolume,
    trades,
    walletTransactions,
    rateAlerts,
    userProfile,
    marketplaceListings,
    escrowOrders,
    referralInvites,
    claimedReferralNGN
  ]);

  // SYSTEM TOAST HELPER
  const triggerSystemNotification = (
    title: string, 
    body: string, 
    actionLabel?: string, 
    onAction?: () => void
  ) => {
    setToastNotification({
      id: Math.random().toString(),
      title,
      body,
      actionLabel,
      onAction
    });
    setTimeout(() => {
      setToastNotification(null);
    }, 7000);
  };

  // WALLET DEPOSIT & WITHDRAW CONTROLLERS
  const handleBalanceChange = (
    curr: Currency, 
    amount: number, 
    isDeposit: boolean, 
    type: WalletTransaction['type'], 
    description: string
  ) => {
    if (curr === Currency.NGN) {
      setNairaBalance(prev => isDeposit ? prev + amount : Math.max(0, prev - amount));
    } else {
      setCedisBalance(prev => isDeposit ? prev + amount : Math.max(0, prev - amount));
    }

    const newTx: WalletTransaction = {
      id: `tx-${Math.random().toString(36).substring(3, 9)}`,
      type,
      amount,
      currency: curr,
      status: 'completed',
      description,
      createdAt: new Date().toISOString()
    };

    setWalletTransactions(prev => [newTx, ...prev]);
  };

  // REAL-TIME RUBBY BANK CARD FUNDING & AUTHORIZATION HANDLERS
  const handleFundDollarCard = (
    usdAmount: number,
    sourceCurrency: Currency
  ): { ok: boolean; error?: string } => {
    const ngnPerUsd = 1520;
    const ghsPerUsd = 12.6;
    const walletCost =
      sourceCurrency === Currency.NGN
        ? Math.round(usdAmount * ngnPerUsd)
        : Number((usdAmount * ghsPerUsd).toFixed(2));
    const available = sourceCurrency === Currency.NGN ? nairaBalance : cedisBalance;

    if (available < walletCost) {
      return {
        ok: false,
        error: `Insufficient ${sourceCurrency} balance. Need ${
          sourceCurrency === Currency.NGN ? `₦${walletCost.toLocaleString()}` : `GH₵${walletCost.toLocaleString()}`
        }.`
      };
    }

    handleBalanceChange(
      sourceCurrency,
      walletCost,
      false,
      'withdrawal',
      `Rubby Dollar Card Top-Up: +$${usdAmount.toFixed(2)} USD`
    );
    setDollarCardBalance(prev => Number((prev + usdAmount).toFixed(2)));

    const refCode = `RBY-LOAD-${Math.floor(10000 + Math.random() * 89999)}`;
    triggerSystemNotification(
      'Dollar Card Funded Instantly',
      `+$${usdAmount.toFixed(2)} USD loaded to your Rubby USD Bank Card.`,
      'View Receipt',
      () => {
        setActiveReceipt({
          id: `card-load-${Date.now()}`,
          receiptNumber: refCode,
          type: 'deposit',
          title: `Rubby USD Card Top-Up (+$${usdAmount.toFixed(2)} USD)`,
          amount: walletCost,
          currency: sourceCurrency,
          status: 'completed',
          timestamp: new Date().toISOString(),
          beneficiaryName: userProfile.name,
          beneficiaryBank: 'Rubby Card Issuing Vault'
        });
      }
    );

    return { ok: true };
  };

  const handleSpendFromCard = (
    tier: BankCardTier,
    amount: number,
    merchant: string
  ): { ok: boolean; error?: string } => {
    const tierConfig = RUBBY_BANK_CARD_TIERS[tier];
    const refCode = `AUTH-${Math.floor(100000 + Math.random() * 899999)}`;

    if (tier === 'heritage_verve') {
      if (nairaBalance < amount) {
        return {
          ok: false,
          error: `Insufficient NGN balance. Need ₦${amount.toLocaleString()} for ${merchant}.`
        };
      }
      handleBalanceChange(Currency.NGN, amount, false, 'withdrawal', `Rubby Verve Card: ${merchant}`);
      triggerSystemNotification(
        'Verve Card Payment Authorized',
        `₦${amount.toLocaleString()} paid to ${merchant}.`,
        'View Receipt',
        () => {
          setActiveReceipt({
            id: `card-spend-${Date.now()}`,
            receiptNumber: refCode,
            type: 'utility',
            title: `${tierConfig.name} · ${merchant}`,
            amount,
            currency: Currency.NGN,
            status: 'completed',
            timestamp: new Date().toISOString(),
            beneficiaryName: merchant,
            beneficiaryBank: 'Interswitch / Verve Network'
          });
        }
      );
      return { ok: true };
    }

    if (dollarCardBalance < amount) {
      return {
        ok: false,
        error: `Insufficient USD card balance ($${dollarCardBalance.toFixed(2)}). Top up from your wallet first.`
      };
    }

    setDollarCardBalance(prev => Number(Math.max(0, prev - amount).toFixed(2)));
    const ngnEquivalent = Math.round(amount * 1520);
    setWalletTransactions(prev => [
      {
        id: `tx-${Math.random().toString(36).substring(3, 9)}`,
        type: 'withdrawal',
        amount: ngnEquivalent,
        currency: Currency.NGN,
        status: 'completed',
        description: `${tierConfig.name} ($${amount.toFixed(2)} USD): ${merchant}`,
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);

    triggerSystemNotification(
      `${tierConfig.network === 'mastercard' ? 'Mastercard' : 'Visa'} Payment Authorized`,
      `$${amount.toFixed(2)} USD charged at ${merchant}.`,
      'View Receipt',
      () => {
        setActiveReceipt({
          id: `card-spend-${Date.now()}`,
          receiptNumber: refCode,
          type: 'utility',
          title: `${tierConfig.name} ($${amount.toFixed(2)} USD) · ${merchant}`,
          amount: ngnEquivalent,
          currency: Currency.NGN,
          status: 'completed',
          timestamp: new Date().toISOString(),
          beneficiaryName: merchant,
          beneficiaryBank: `${tierConfig.network.toUpperCase()} Global Settlement`
        });
      }
    );

    return { ok: true };
  };

  // NEW TRADE EVENT CREATION FLOW
  const handleTradeCreated = (newTradeData: Omit<Trade, 'id' | 'createdAt' | 'receiptNumber' | 'status'>) => {
    const generatedId = `tr-${Math.random().toString(36).substring(3, 9)}`;
    const receiptCode = `RX-${Math.floor(10000 + Math.random() * 90000)}-${newTradeData.currencyOutput}`;
    
    const newPendingTrade: Trade = {
      ...newTradeData,
      id: generatedId,
      status: 'pending',
      createdAt: new Date().toISOString(),
      receiptNumber: receiptCode
    };

    setTrades(prev => [newPendingTrade, ...prev]);

    // Simulate verification delay (3.2 seconds)
    setTimeout(() => {
      triggerSystemNotification(
        "Settlement Completed · Funds Credited",
        `Card conversion for ${newTradeData.brandName} ($${newTradeData.cardValue}) completed. Payout of ${newTradeData.currencyOutput === Currency.NGN ? '₦' : 'GH₵'}${newTradeData.payoutAmount.toLocaleString()} has been credited to your wallet. Ref: ${receiptCode}`,
        "View Receipt",
        () => {
          setActiveReceipt({
            id: generatedId,
            receiptNumber: receiptCode,
            type: 'card_trade',
            title: `Sold ${newTradeData.brandName} ($${newTradeData.cardValue})`,
            amount: newTradeData.payoutAmount,
            currency: newTradeData.currencyOutput,
            status: 'completed',
            timestamp: new Date().toISOString(),
            cardBrand: newTradeData.brandName,
            cardValue: newTradeData.cardValue,
            rateApplied: newTradeData.rate,
            beneficiaryBank: newTradeData.currencyOutput === Currency.NGN ? 'Providus Bank (NIP)' : 'Bank of Ghana / MoMo'
          });
        }
      );

      setTrades(currentTrades => {
        return currentTrades.map(t => {
          if (t.id === generatedId) {
            setRubbyPoints(points => points + Math.floor(newTradeData.cardValue * 2.5));
            setUserTradeVolume(vol => vol + newTradeData.cardValue);
            
            if (newTradeData.currencyOutput === Currency.NGN) {
              setNairaBalance(bal => bal + newTradeData.payoutAmount);
            } else {
              setCedisBalance(bal => bal + newTradeData.payoutAmount);
            }

            setWalletTransactions(prevTxs => [
              {
                id: `tx-${Math.random().toString(36).substring(3, 9)}`,
                type: 'trade_payout',
                amount: newTradeData.payoutAmount,
                currency: newTradeData.currencyOutput,
                status: 'completed',
                description: `Card Trade Payout: ${newTradeData.brandName} ($${newTradeData.cardValue})`,
                createdAt: new Date().toISOString()
              },
              ...prevTxs
            ]);

            return { ...t, status: 'completed' as const };
          }
          return t;
        });
      });
    }, 3200);
  };

  // CLIENT PRESENTATION SIMULATION SUITE
  const handleSimulateDemoTrade = () => {
    const brandName = 'Apple Gift Card & iTunes';
    const cardValue = 100;
    const rate = liveRates['apple']?.[globalPayoutCurrency] || (globalPayoutCurrency === Currency.NGN ? 885 : 11.8);
    const payout = cardValue * rate;
    const refCode = `RX-${Math.floor(10000 + Math.random() * 90000)}-${globalPayoutCurrency}`;

    handleTradeCreated({
      brandId: 'apple',
      brandName,
      cardValue,
      currencyOutput: globalPayoutCurrency,
      rate,
      payoutAmount: payout,
      codeOrPin: 'X79Q 4812 9043 8129',
      customTag: 'Client Demonstration Verification'
    });

    triggerSystemNotification(
      "Client Demo: Card Settlement Verified 💳",
      `Simulated $100 Apple Card liquidated at ${globalPayoutCurrency === Currency.NGN ? '₦' : 'GH₵'}${rate}/$. Credited ${globalPayoutCurrency === Currency.NGN ? '₦' : 'GH₵'}${payout.toLocaleString()}.`,
      "View Receipt",
      () => {
        setActiveReceipt({
          id: `demo-trade-${Date.now()}`,
          receiptNumber: refCode,
          type: 'card_trade',
          title: `Sold ${brandName} ($${cardValue})`,
          amount: payout,
          currency: globalPayoutCurrency,
          status: 'completed',
          timestamp: new Date().toISOString(),
          cardBrand: brandName,
          cardValue,
          rateApplied: rate,
          beneficiaryBank: globalPayoutCurrency === Currency.NGN ? 'Providus Bank (NIP)' : 'Bank of Ghana / MoMo'
        });
      }
    );

    setTimeout(() => {
      setActiveReceipt({
        id: `demo-trade-${Date.now()}`,
        receiptNumber: refCode,
        type: 'card_trade',
        title: `Sold ${brandName} ($${cardValue})`,
        amount: payout,
        currency: globalPayoutCurrency,
        status: 'completed',
        timestamp: new Date().toISOString(),
        cardBrand: brandName,
        cardValue,
        rateApplied: rate,
        beneficiaryBank: globalPayoutCurrency === Currency.NGN ? 'Providus Bank (NIP)' : 'Bank of Ghana / MoMo'
      });
    }, 1500);
  };

  const handleSimulateDemoDeposit = () => {
    const depositAmt = 50000;
    const refCode = `NIP-PROV-${Math.floor(100000 + Math.random() * 900000)}`;
    handleBalanceChange(Currency.NGN, depositAmt, true, 'deposit', `Inbound NIP Transfer from Zenith Bank (Ref: ${refCode})`);
    
    triggerSystemNotification(
      "Inbound NIP Deposit Received 🏦",
      `+₦${depositAmt.toLocaleString()} credited to your Providus Virtual NUBAN from Bryan Wyatt.`,
      "View Receipt",
      () => {
        setActiveReceipt({
          id: `demo-dep-${Date.now()}`,
          receiptNumber: refCode,
          type: 'deposit',
          title: 'Inbound NIP Instant Transfer',
          amount: depositAmt,
          currency: Currency.NGN,
          status: 'completed',
          timestamp: new Date().toISOString(),
          beneficiaryBank: 'Providus Bank · Account: 9928172910'
        });
      }
    );

    setActiveReceipt({
      id: `demo-dep-${Date.now()}`,
      receiptNumber: refCode,
      type: 'deposit',
      title: 'Inbound NIP Instant Transfer',
      amount: depositAmt,
      currency: Currency.NGN,
      status: 'completed',
      timestamp: new Date().toISOString(),
      beneficiaryBank: 'Providus Bank · Account: 9928172910'
    });
  };

  const handleSimulateDemoBill = () => {
    const billAmt = 5000;
    const tokenPin = '4910-8291-0492-8192-3819';
    const refCode = `AEDC-${Math.floor(100000 + Math.random() * 900000)}`;
    handleBalanceChange(Currency.NGN, billAmt, false, 'withdrawal', `Utility Payment: AEDC Electricity (Token: ${tokenPin})`);
    
    triggerSystemNotification(
      "Electricity Token Purchased ⚡",
      `₦${billAmt.toLocaleString()} deducted for AEDC Prepaid. Token: ${tokenPin}`,
      "View Receipt",
      () => {
        setActiveReceipt({
          id: `demo-bill-${Date.now()}`,
          receiptNumber: refCode,
          type: 'utility',
          title: 'AEDC Prepaid Power Recharge (38.4 kWh)',
          amount: billAmt,
          currency: Currency.NGN,
          status: 'completed',
          timestamp: new Date().toISOString(),
          tokenPin,
          beneficiaryBank: 'AEDC Transmission Grid'
        });
      }
    );

    setActiveReceipt({
      id: `demo-bill-${Date.now()}`,
      receiptNumber: refCode,
      type: 'utility',
      title: 'AEDC Prepaid Power Recharge (38.4 kWh)',
      amount: billAmt,
      currency: Currency.NGN,
      status: 'completed',
      timestamp: new Date().toISOString(),
      tokenPin,
      beneficiaryBank: 'AEDC Transmission Grid'
    });
  };

  // Pulse animation indicators for live rates change
  const [ratesFlash, setRatesFlash] = useState<Record<string, 'up' | 'down' | null>>({});

  useEffect(() => {
    const handleRatesFluctuation = setInterval(() => {
      const bIndex = Math.floor(Math.random() * SUPPORTED_BRANDS.length);
      const targetBrand = SUPPORTED_BRANDS[bIndex];
      
      const isUp = Math.random() > 0.45;
      const changeAmountNGN = Math.floor(1 + Math.random() * 8);
      const changeAmountGHS = parseFloat((0.05 + Math.random() * 0.2).toFixed(2));
      
      setLiveRates(prev => {
        const currentBrandRates = prev[targetBrand.id] || { NGN: 800, GHS: 11 };
        const newNGN = isUp 
          ? currentBrandRates.NGN + changeAmountNGN
          : Math.max(500, currentBrandRates.NGN - changeAmountNGN);
        const newGHS = isUp
          ? parseFloat((currentBrandRates.GHS + changeAmountGHS).toFixed(2))
          : Math.max(5, parseFloat((currentBrandRates.GHS - changeAmountGHS).toFixed(2)));

        setRatesHistory(hPrev => {
          const prevArr = hPrev[targetBrand.id] || [];
          const newVal = globalPayoutCurrency === Currency.NGN ? newNGN : newGHS;
          const updated = [...prevArr, newVal];
          if (updated.length > 15) {
            updated.shift();
          }
          return {
            ...hPrev,
            [targetBrand.id]: updated
          };
        });

        return {
          ...prev,
          [targetBrand.id]: { NGN: newNGN, GHS: newGHS }
        };
      });

      setRatesFlash(prev => ({
        ...prev,
        [targetBrand.id]: isUp ? 'up' : 'down'
      }));

      setTimeout(() => {
        setRatesFlash(prev => ({
          ...prev,
          [targetBrand.id]: null
        }));
      }, 2000);

    }, 3800);

    return () => clearInterval(handleRatesFluctuation);
  }, [globalPayoutCurrency]);

  // GLOBAL KEYBOARD SHORTCUTS FOR POWER USERS
  useEffect(() => {
    const handleGlobalShortcuts = (e: KeyboardEvent) => {
      // Numbers 1-6 for switching tabs
      if (!['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        if (e.key === '1') handleSelectView('exchange');
        if (e.key === '2') handleSelectView('wallets');
        if (e.key === '3') handleSelectView('rates');
        if (e.key === '4') handleSelectView('ledger');
        if (e.key === '5') handleSelectView('vip');
        if (e.key === '6') handleSelectView('comparison');
        if (e.key === '7') handleSelectView('overview');
      }

      // Search History shortcut: Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handleSelectView('ledger');
        setTimeout(() => {
          const searchInput = document.getElementById('transaction-search-input') as HTMLInputElement;
          if (searchInput) {
            searchInput.focus();
            searchInput.select();
          }
        }, 150);
      }

      // Wallet panel shortcut: Cmd+W, Ctrl+W, or Alt+W
      if ((e.metaKey || e.ctrlKey || e.altKey) && e.key.toLowerCase() === 'w') {
        e.preventDefault();
        handleSelectView('wallets');
      }

      // Trade form shortcut: Cmd+T or Ctrl+T or Alt+T
      if ((e.altKey) && e.key.toLowerCase() === 't') {
        e.preventDefault();
        handleSelectView('exchange');
      }
    };

    window.addEventListener('keydown', handleGlobalShortcuts);
    return () => window.removeEventListener('keydown', handleGlobalShortcuts);
  }, []);

  // RATE ALERT HANDLERS
  const handleAddAlert = (newAlertData: Omit<RateAlert, 'id' | 'createdAt'>) => {
    const alert: RateAlert = {
      ...newAlertData,
      id: `alert-${Math.random().toString(36).substring(3, 9)}`,
      createdAt: new Date().toISOString()
    };
    setRateAlerts(prev => [alert, ...prev]);
  };

  const handleDeleteAlert = (id: string) => {
    setRateAlerts(prev => prev.filter(al => al.id !== id));
  };

  const handleToggleAlert = (id: string, active: boolean) => {
    setRateAlerts(prev => prev.map(al => al.id === id ? { ...al, isActive: active } : al));
  };

  // MARKETPLACE, ESCROW, REFERRAL & PROFILE HANDLERS
  const activeEscrowCount = useMemo(
    () =>
      escrowOrders.filter(
        o => o.status === 'escrow_locked' || o.status === 'asset_delivered' || o.status === 'disputed'
      ).length,
    [escrowOrders]
  );

  const totalReferralEarnedNGN = useMemo(
    () => referralInvites.reduce((sum, inv) => sum + inv.commissionEarnedNGN, 0),
    [referralInvites]
  );

  const claimableReferralNGN = Math.max(0, totalReferralEarnedNGN - claimedReferralNGN);

  const generateDeliveredCredential = (listing: MarketplaceListing, quantity: number) => {
    const randBlock = () => Math.random().toString(36).substring(2, 6).toUpperCase();
    if (listing.category === 'virtual_number') {
      return `+1 (646) ${Math.floor(200 + Math.random() * 799)}-${Math.floor(1000 + Math.random() * 8999)} · OTP Portal Ready`;
    }
    if (listing.category === 'esim') {
      return `LPA:1$smdp.rubby-esim.net$${randBlock()}-${randBlock()}-${randBlock()}`;
    }
    if (listing.category === 'subscription') {
      return `VOUCHER-${randBlock()}-${randBlock()}-PRO`;
    }
    return `${quantity > 1 ? `(${quantity}x) ` : ''}RBY-${randBlock()}-${randBlock()}-${randBlock()}`;
  };

  const handleBuyMarketplaceItem = (listing: MarketplaceListing, quantity: number) => {
    const unitPrice = globalPayoutCurrency === Currency.NGN ? listing.priceNGN : listing.priceGHS;
    const totalCost = unitPrice * quantity;
    const available = globalPayoutCurrency === Currency.NGN ? nairaBalance : cedisBalance;

    if (available < totalCost) {
      triggerSystemNotification(
        'Insufficient Wallet Balance',
        `Top up your ${globalPayoutCurrency} wallet to lock ${globalPayoutCurrency === Currency.NGN ? '₦' : 'GH₵'}${totalCost.toLocaleString()} in escrow.`
      );
      return;
    }

    handleBalanceChange(
      globalPayoutCurrency,
      totalCost,
      false,
      'withdrawal',
      `Marketplace Escrow Hold: ${quantity}x ${listing.title}`
    );

    setMarketplaceListings(prev =>
      prev.map(item =>
        item.id === listing.id ? { ...item, stock: Math.max(0, item.stock - quantity) } : item
      )
    );

    const orderRef = `ESC-${Math.floor(10000 + Math.random() * 89999)}-${globalPayoutCurrency}`;
    const deliveredCredential = generateDeliveredCredential(listing, quantity);

    const newOrder: EscrowOrder = {
      id: `esc-${Date.now()}`,
      orderRef,
      listingId: listing.id,
      itemTitle: quantity > 1 ? `${quantity}x ${listing.title}` : listing.title,
      category: listing.category,
      role: 'buyer',
      counterpartyName: listing.sellerName,
      counterpartyVerified: listing.sellerVerified,
      amount: totalCost,
      currency: globalPayoutCurrency,
      status: 'asset_delivered',
      deliveredCredential,
      createdAt: new Date().toISOString(),
      escrowExpiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'counterparty',
          text: `Escrow funded (${orderRef}). Your ${listing.title} credential has been auto-delivered to the secure vault above. Verify before releasing funds.`,
          timestamp: new Date().toISOString()
        }
      ]
    };

    setEscrowOrders(prev => [newOrder, ...prev]);
    setRubbyPoints(p => p + 15);
    handleSelectView('escrow');

    triggerSystemNotification(
      'Funds Locked in Escrow · Credential Delivered',
      `Inspect your delivered ${listing.title} credential inside Escrow Center and release funds when verified.`
    );
  };

  const handleCreateMarketplaceListing = (
    listingData: Omit<
      MarketplaceListing,
      'id' | 'sellerName' | 'sellerVerified' | 'sellerRating' | 'completionRate' | 'isUserCreated'
    >
  ) => {
    const newListing: MarketplaceListing = {
      ...listingData,
      id: `mkt-usr-${Date.now()}`,
      sellerName: userProfile.storeName || `@${userProfile.name.replace(/\s+/g, '')}`,
      sellerVerified: true,
      sellerRating: userProfile.merchantRating || 4.95,
      completionRate: 99.5,
      isUserCreated: true
    };
    setMarketplaceListings(prev => [newListing, ...prev]);
    triggerSystemNotification(
      'Listing Published Live',
      `${newListing.title} is now live on the Rubby Digital Marketplace.`
    );
  };

  const handleReleaseEscrow = (orderId: string) => {
    const target = escrowOrders.find(o => o.id === orderId);
    if (!target) return;

    setEscrowOrders(prev =>
      prev.map(o =>
        o.id === orderId
          ? {
              ...o,
              status: 'completed',
              messages: [
                ...o.messages,
                {
                  id: `msg-rel-${Date.now()}`,
                  sender: 'mediator',
                  text: `Buyer verified asset and released ${o.currency === Currency.NGN ? '₦' : 'GH₵'}${o.amount.toLocaleString()} to ${o.counterpartyName}.`,
                  timestamp: new Date().toISOString()
                }
              ]
            }
          : o
      )
    );

    setUserTradeVolume(v => v + Math.max(10, Math.round(target.amount / (target.currency === Currency.NGN ? 1500 : 12))));
    triggerSystemNotification(
      'Escrow Released · Order Settled',
      `${target.orderRef} completed cleanly. Counterparty ${target.counterpartyName} has been credited.`,
      'View Receipt',
      () => {
        setActiveReceipt({
          id: target.id,
          receiptNumber: target.orderRef,
          type: 'utility',
          title: `Escrow Purchase: ${target.itemTitle}`,
          amount: target.amount,
          currency: target.currency,
          status: 'completed',
          timestamp: new Date().toISOString(),
          beneficiaryName: target.counterpartyName,
          beneficiaryBank: 'Rubby Smart Escrow Vault'
        });
      }
    );
  };

  const handleOpenDispute = (orderId: string, reason: string) => {
    setEscrowOrders(prev =>
      prev.map(o =>
        o.id === orderId
          ? {
              ...o,
              status: 'disputed',
              disputeReason: reason,
              messages: [
                ...o.messages,
                {
                  id: `msg-disp-${Date.now()}`,
                  sender: 'mediator',
                  text: `15-Minute Arbitration Initiated: "${reason}". Escrow funds are frozen while a Rubby Compliance Arbitrator audits the credential.`,
                  timestamp: new Date().toISOString()
                }
              ]
            }
          : o
      )
    );
    triggerSystemNotification(
      '15-Min Dispute Arbitration Active',
      'Funds are safely frozen in escrow. Compliance mediator joined the order thread.'
    );
  };

  const handleResolveDisputeDemo = (orderId: string, resolution: 'refund' | 'release') => {
    const target = escrowOrders.find(o => o.id === orderId);
    if (!target) return;

    if (resolution === 'refund') {
      handleBalanceChange(
        target.currency,
        target.amount,
        true,
        'deposit',
        `Escrow Arbitration Refund (${target.orderRef})`
      );
      setEscrowOrders(prev =>
        prev.map(o =>
          o.id === orderId
            ? {
                ...o,
                status: 'refunded',
                messages: [
                  ...o.messages,
                  {
                    id: `msg-arb-${Date.now()}`,
                    sender: 'mediator',
                    text: `Arbitration Ruling: Full refund of ${o.currency === Currency.NGN ? '₦' : 'GH₵'}${o.amount.toLocaleString()} returned to buyer wallet.`,
                    timestamp: new Date().toISOString()
                  }
                ]
              }
            : o
        )
      );
      triggerSystemNotification(
        'Arbitration Refund Credited',
        `${target.currency === Currency.NGN ? '₦' : 'GH₵'}${target.amount.toLocaleString()} returned to your wallet.`
      );
    } else {
      handleReleaseEscrow(orderId);
    }
  };

  const handleDeliverEscrowAsset = (orderId: string, credential: string) => {
    setEscrowOrders(prev =>
      prev.map(o =>
        o.id === orderId
          ? {
              ...o,
              status: 'asset_delivered',
              deliveredCredential: credential,
              messages: [
                ...o.messages,
                {
                  id: `msg-del-${Date.now()}`,
                  sender: 'you',
                  text: 'Delivered verified credential into escrow vault.',
                  timestamp: new Date().toISOString()
                }
              ]
            }
          : o
      )
    );
    triggerSystemNotification('Credential Delivered', 'Buyer notified to inspect and release escrow.');
  };

  const handleSendEscrowMessage = (orderId: string, text: string) => {
    const msgId = `msg-u-${Date.now()}`;
    setEscrowOrders(prev =>
      prev.map(o =>
        o.id === orderId
          ? {
              ...o,
              messages: [
                ...o.messages,
                { id: msgId, sender: 'you', text, timestamp: new Date().toISOString() }
              ]
            }
          : o
      )
    );
  };

  const handleClaimReferralCommission = (currency: Currency) => {
    if (claimableReferralNGN <= 0) return;
    const payoutAmt =
      currency === Currency.NGN
        ? claimableReferralNGN
        : parseFloat((claimableReferralNGN / 125).toFixed(2));
    const claimedNGNNow = claimableReferralNGN;
    setClaimedReferralNGN(prev => prev + claimedNGNNow);
    handleBalanceChange(
      currency,
      payoutAmt,
      true,
      'reward',
      `Affiliate Referral Commission Payout (${currency})`
    );
    triggerSystemNotification(
      'Referral Payout Credited',
      `+${currency === Currency.NGN ? '₦' : 'GH₵'}${payoutAmt.toLocaleString()} settled from your affiliate network.`,
      'View Receipt',
      () => {
        setActiveReceipt({
          id: `ref-pay-${Date.now()}`,
          receiptNumber: `AFF-${Math.floor(10000 + Math.random() * 90000)}-${currency}`,
          type: 'deposit',
          title: 'Affiliate & Referral Spread Payout',
          amount: payoutAmt,
          currency,
          status: 'completed',
          timestamp: new Date().toISOString(),
          beneficiaryName: userProfile.name,
          beneficiaryBank: 'Rubby Affiliate Treasury'
        });
      }
    );
  };

  const handleSimulateReferralSignUp = () => {
    const sampleNames = ['Ibrahim Musa', 'Kofi Boateng', 'Adaeze Nwosu', 'Femi Balogun', 'Nana Ama'];
    const name = sampleNames[Math.floor(Math.random() * sampleNames.length)];
    const slug = name.toLowerCase().split(' ')[0];
    const newInvite: ReferralInvite = {
      id: `ref-${Date.now()}`,
      name,
      maskedEmail: `${slug}***@gmail.com`,
      joinedAt: new Date().toISOString().slice(0, 10),
      tier: 'Tier 2',
      totalVolumeUSD: 450,
      commissionEarnedNGN: 3500,
      status: 'active'
    };
    setReferralInvites(prev => [newInvite, ...prev]);
    triggerSystemNotification(
      'New Referral Commission Earned',
      `${name} completed a $450 trade. +₦3,500 added to your claimable affiliate balance.`
    );
  };

  const handleSwitchProfile = (profile: UserProfile) => {
    setUserProfile(profile);
    triggerSystemNotification(
      profile.role === 'merchant' ? 'Merchant Storefront Activated' : 'Retail VIP Trader Activated',
      profile.role === 'merchant'
        ? `Signed in as ${profile.storeName || profile.name}. You can now publish marketplace listings.`
        : `Signed in as ${profile.name} (${profile.kycTier}).`
    );
  };

  const handleSignInOrRegister = (
    name: string,
    email: string,
    role: 'trader' | 'merchant',
    storeName?: string
  ) => {
    const newProfile: UserProfile = {
      id: `usr-${Date.now()}`,
      name,
      email,
      avatar: avatarTraderVipImg,
      role,
      kycTier: role === 'merchant' ? 'Tier 3 Institutional' : 'Tier 2',
      storeName,
      merchantRating: role === 'merchant' ? 5.0 : undefined,
      completedTrades: 0
    };
    setUserProfile(newProfile);
    triggerSystemNotification(
      'Profile Authenticated',
      `Welcome, ${name}. Active mode: ${role === 'merchant' ? `Merchant (${storeName})` : 'Retail VIP Trader'}.`
    );
  };

  const primaryNavTabs: { id: WorkspaceView; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'exchange', label: 'Sell Cards', icon: <ArrowRightLeft className="w-4 h-4" /> },
    { id: 'marketplace', label: 'Market', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'escrow', label: 'Escrow', icon: <Lock className="w-4 h-4" /> },
    { id: 'accounts', label: 'Banking', icon: <Building2 className="w-4 h-4" /> },
    { id: 'rates', label: 'Rates', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'ledger', label: 'Activity', icon: <Layers className="w-4 h-4" /> },
  ];

  const moreServicesList: { id: WorkspaceView; label: string; desc: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'referrals', label: 'Referrals & Affiliates', desc: 'Earn 0.75%–1.0% spread payouts on invited traders', icon: <Gift className="w-4 h-4 text-amber-400" />, badge: 'Earn Cash' },
    { id: 'cards_catalog', label: 'Real Cards Vault & Specs', desc: '3 Live Rubby Bank Cards & 16 Authentic Gift Cards', icon: <CreditCard className="w-4 h-4 text-rose-400" />, badge: 'Live Cards' },
    { id: 'bills', label: 'Pay Bills & Utilities', desc: 'Airtime, Data, Electricity tokens & Cable TV', icon: <Smartphone className="w-4 h-4 text-amber-500" /> },
    { id: 'kyc', label: 'Identity Verification (KYC)', desc: 'Tier 1, Tier 2 (BVN/NIN) & Tier 3 limits', icon: <ShieldCheck className="w-4 h-4 text-emerald-500" />, badge: 'Tier 2 Active' },
    { id: 'whatsapp_bot', label: 'WhatsApp OTC Desk', desc: 'Direct trade channel over verified WhatsApp', icon: <MessageSquare className="w-4 h-4 text-emerald-400" />, badge: 'OTC Desk' },
    { id: 'vip', label: 'VIP Traders League', desc: 'Compete for monthly ₦250,000 cash pool', icon: <Trophy className="w-4 h-4 text-amber-400" />, badge: 'Rank #4' },
    { id: 'security', label: 'Security & 2FA Vault', desc: 'Two-factor authenticator, fraud locks & pins', icon: <Lock className="w-4 h-4 text-rose-500" /> },
    { id: 'comparison', label: 'Market Benchmark', desc: 'Live spread & fee transparency matrix', icon: <Scale className="w-4 h-4 text-sky-400" /> },
  ];

  return (
    <div className={`min-h-screen ${isLightMode ? 'bg-[#E7ECF2] text-slate-900 selection:bg-rose-500/15 selection:text-rose-700' : 'bg-[#06080D] text-slate-100 selection:bg-rose-500/20 selection:text-rose-300'} font-sans relative overflow-x-hidden transition-colors duration-200`}>
      
      {/* Atmospheric Smoked-Glass Backdrop Layers */}
      <div className="fixed inset-0 smoked-ambient-grid pointer-events-none" />
      <div className="fixed -top-24 left-1/4 w-[680px] h-[420px] bg-rose-600/[0.08] dark:bg-rose-600/[0.09] rounded-full blur-[160px] pointer-events-none" />
      <div className="fixed top-1/2 -right-24 w-[540px] h-[460px] bg-slate-500/[0.08] dark:bg-slate-400/[0.05] rounded-full blur-[160px] pointer-events-none" />
      <div className="fixed -bottom-28 left-1/3 w-[520px] h-[360px] bg-amber-500/[0.05] rounded-full blur-[170px] pointer-events-none" />

      {/* Global Toast Notifier */}
      <AnimatePresence>
        {toastNotification && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 w-full max-w-md smoked-glass-strong text-slate-900 dark:text-white p-4 rounded-2xl z-[70] border border-rose-500/30 flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-500 border border-rose-500/30 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-rose-500" />
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold tracking-tight">{toastNotification.title}</h4>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">{toastNotification.body}</p>
              {toastNotification.actionLabel && toastNotification.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    toastNotification.onAction?.();
                    setToastNotification(null);
                  }}
                  className="mt-2 px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-[10px] flex items-center gap-1.5 transition cursor-pointer shadow-sm shadow-rose-600/30"
                >
                  <span>{toastNotification.actionLabel}</span>
                  <ArrowRightLeft className="w-3 h-3" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setToastNotification(null)}
              className="p-1 hover:bg-slate-900/5 dark:hover:bg-white/10 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SMOKED-GLASS WORKSPACE FRAME */}
      <div className="relative z-10 flex min-h-screen">
        <WorkspaceSidebar
          activeView={activeView}
          onSelectView={handleSelectView}
          isLightMode={isLightMode}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={toggleSidebarCollapse}
          globalPayoutCurrency={globalPayoutCurrency}
          nairaBalance={nairaBalance}
          cedisBalance={cedisBalance}
          dollarCardBalance={dollarCardBalance}
          isBalanceHidden={isBalanceHidden}
          onToggleHideBalance={toggleHideBalance}
          activeEscrowCount={activeEscrowCount}
          userProfile={userProfile}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          {/* WORKSPACE TOP UTILITY BAR */}
          <Header
            activeView={activeView}
            onSelectView={handleSelectView}
            isLightMode={isLightMode}
            onToggleTheme={() => setIsLightMode(p => !p)}
            globalPayoutCurrency={globalPayoutCurrency}
            onChangeCurrency={setGlobalPayoutCurrency}
            onOpenDueDiligence={() => setShowDueDiligenceModal(true)}
            userTradeVolume={userTradeVolume}
            rubbyPoints={rubbyPoints}
            rateAlerts={rateAlerts}
            liveRates={liveRates}
            onDeleteAlert={handleDeleteAlert}
            onToggleAlert={handleToggleAlert}
            onSimulatePriceSpike={() => {
              setLiveRates(prev => ({
                ...prev,
                steam: { NGN: 910, GHS: 14.5 }
              }));
              triggerSystemNotification(
                'Price Alert Triggered',
                'Steam Wallet surged to ₦910/$ (exceeded your alert target of ₦885/$).',
                'Trade Steam Now',
                () => handleSelectView('exchange')
              );
            }}
            userProfile={userProfile}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            activeEscrowCount={activeEscrowCount}
          />

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 px-2 py-2 border-t smoked-glass-strong flex items-center justify-around transition-colors">
        {primaryNavTabs.slice(0, 5).map(tab => {
          const isActive = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectView(tab.id)}
              className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition cursor-pointer ${
                isActive 
                  ? 'text-rose-500 font-bold scale-105' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.icon}
              <span className="text-[10px] leading-none">{tab.label.split(' ')[0]}</span>
            </button>
          );
        })}

        {/* Mobile More Button */}
        <button
          type="button"
          onClick={() => setIsMoreMenuOpen(p => !p)}
          className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition cursor-pointer ${
            ['referrals', 'cards_catalog', 'bills', 'rates', 'kyc', 'whatsapp_bot', 'vip', 'security', 'comparison', 'ledger'].includes(activeView) || isMoreMenuOpen
              ? 'text-rose-500 font-bold scale-105' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <MoreHorizontal className="w-4 h-4" />
          <span className="text-[10px] leading-none">More</span>
        </button>
      </nav>

      {/* MOBILE MORE SERVICES SLIDE-UP DRAWER */}
      <AnimatePresence>
        {isMoreMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end">
            <div 
              className="flex-1"
              onClick={() => setIsMoreMenuOpen(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="p-5 rounded-t-3xl border-t smoked-glass-strong max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/5 mb-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">More Banking Services</h3>
                <button
                  type="button"
                  onClick={() => setIsMoreMenuOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1">
                {/* Activity link */}
                <button
                  type="button"
                  onClick={() => handleSelectView('ledger')}
                  className={`w-full p-3 rounded-2xl flex items-center justify-between text-left transition cursor-pointer ${
                    activeView === 'ledger'
                      ? 'bg-rose-500/15 text-rose-500 font-bold'
                      : isLightMode ? 'hover:bg-slate-50 text-slate-800' : 'hover:bg-white/5 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-black/10 dark:bg-white/5">
                      <Layers className="w-4 h-4 text-rose-500" />
                    </div>
                    <div>
                      <span className="text-xs font-bold block">Activity & Transactions</span>
                      <span className="text-[10px] text-slate-400 block">Complete settlement ledger & receipts</span>
                    </div>
                  </div>
                </button>

                {moreServicesList.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectView(item.id)}
                    className={`w-full p-3 rounded-2xl flex items-center justify-between text-left transition cursor-pointer ${
                      activeView === item.id
                        ? 'bg-rose-500/15 text-rose-500 font-bold'
                        : isLightMode ? 'hover:bg-slate-50 text-slate-800' : 'hover:bg-white/5 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-black/10 dark:bg-white/5">
                        {item.icon}
                      </div>
                      <div>
                        <span className="text-xs font-bold block">{item.label}</span>
                        <span className="text-[10px] text-slate-400 block">{item.desc}</span>
                      </div>
                    </div>
                    {item.badge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-bold">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MAIN WORKSPACE VIEWPORT */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 space-y-6 pb-24 lg:pb-12">
        
        {/* CLIENT DEMO & VERIFICATION CONSOLE */}
        <ClientShowcaseBar
          onSimulateTrade={handleSimulateDemoTrade}
          onSimulateDeposit={handleSimulateDemoDeposit}
          onSimulateBill={handleSimulateDemoBill}
          onOpenDueDiligence={() => setShowDueDiligenceModal(true)}
          onOpenBrandSpec={() => {
            window.dispatchEvent(new CustomEvent('open-rubby-brand-spec'));
          }}
          isLightMode={isLightMode}
        />

        {/* SMOKED-GLASS LIVE MARKET TAPE */}
        <div className="rounded-2xl border smoked-glass p-2.5 text-xs transition-colors">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            
            {/* Live Market Prices Marquee */}
            <div className="col-span-1 md:col-span-8 flex items-center gap-3 overflow-hidden relative">
              <div className="flex items-center gap-1.5 shrink-0 px-2.5 py-1 rounded-lg bg-rose-500/12 border border-rose-500/25 text-rose-500 font-bold text-[10px] font-mono tracking-wider whitespace-nowrap">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Live Rates</span>
              </div>
              
              <div className="flex-1 overflow-hidden relative">
                <div className="animate-marquee gap-3 items-center flex">
                  {[...SUPPORTED_BRANDS, ...SUPPORTED_BRANDS].map((brand, i) => {
                    const currentNGN = liveRates[brand.id]?.NGN || brand.rates.NGN;
                    const currentGHS = liveRates[brand.id]?.GHS || brand.rates.GHS;
                    const isNaira = globalPayoutCurrency === Currency.NGN;
                    const activePrice = isNaira ? currentNGN : currentGHS;
                    const activeSymbol = isNaira ? '₦' : 'GH₵';
                    const flashStatus = ratesFlash[brand.id];
                    const history = ratesHistory[brand.id] || [activePrice, activePrice];

                    return (
                      <React.Fragment key={`${brand.id}-topbar-${i}`}>
                        {i > 0 && <span className="text-slate-400/40 select-none font-mono mx-1">·</span>}
                        <div
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-all shrink-0 ${
                            flashStatus === 'up' 
                              ? 'border-emerald-500/50 text-emerald-400 bg-emerald-500/10' 
                              : flashStatus === 'down'
                              ? 'border-rose-500/50 text-rose-400 bg-rose-500/10'
                              : isLightMode 
                                ? 'border-slate-200 bg-slate-50 text-slate-700'
                                : 'border-white/5 bg-white/5 text-slate-300'
                          }`}
                        >
                          <div className="w-3.5 h-3.5 flex items-center justify-center shrink-0">
                            <BrandLogo brandId={brand.id} className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-semibold">{brand.name.split(' ')[0]}:</span>
                          <strong className="font-bold">
                            {activeSymbol}{activePrice}
                          </strong>
                          
                          <svg className="w-9 h-3 select-none pointer-events-none" viewBox="0 0 45 15" fill="none">
                            <path
                              d={computeSparklinePath(history, 45, 15)}
                              stroke={flashStatus === 'down' ? '#f87171' : flashStatus === 'up' ? '#34d399' : isLightMode ? '#94a3b8' : 'rgba(255,255,255,0.4)'}
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>

                          {flashStatus === 'up' && <span className="text-[9px] font-black text-emerald-400">↑</span>}
                          {flashStatus === 'down' && <span className="text-[9px] font-black text-rose-400">↓</span>}
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Settlement Activity Rotator */}
            <div className="col-span-1 md:col-span-4 flex items-center justify-between border-t md:border-t-0 md:border-l border-slate-900/10 dark:border-white/10 pt-2 md:pt-0 md:pl-3">
              <div className="flex items-center gap-2 overflow-hidden w-full">
                <div className="text-[11px] truncate">
                  <span className="text-emerald-500 font-bold mr-1.5 font-mono">Settlement:</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentActivityIdx}
                      initial={{ y: 6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -6, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`font-medium ${isLightMode ? 'text-slate-800' : 'text-slate-200'}`}
                    >
                      {([
                        { text: 'Tunde A. swapped $200 Steam → ₦174,000 settled to Bank' },
                        { text: 'Amara K. withdrew GH₵1,850 completed via MoMo' },
                        { text: 'Kwame O. swapped $100 iTunes → GH₵1,280 settled' },
                        { text: 'Ezenwa C. withdrew ₦125,000 paid to Kuda Bank' },
                        { text: 'Ruphina D. triggered +890 Razer Gold Target Alert' }
                      ])[currentActivityIdx].text}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* WORKSPACE CONTENT ROUTER */}
        {/* VIEW 1: INSTANT EXCHANGE TERMINAL */}
        {activeView === 'exchange' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`text-lg font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  Instant Card Exchange Terminal
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select your card brand, verify code authenticity, and settle directly to your Naira or Cedis wallet.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectView('overview')}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
              >
                <span>View Full Overview</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7" id="trade-form-container">
                <TradeForm 
                  onTradeCreated={handleTradeCreated} 
                  currency={globalPayoutCurrency}
                  onCurrencyChange={setGlobalPayoutCurrency}
                  liveRates={liveRates}
                  repeatTradePreset={pendingRepeatTrade}
                  onConsumeRepeatPreset={() => setPendingRepeatTrade(null)}
                />
              </div>

              <div className="lg:col-span-5 space-y-6">
                <CurrencyCalculator />

                {/* Popular Rates Quick Matrix */}
                <div className="p-5 rounded-3xl border smoked-glass">
                  <h4 className="text-xs font-bold tracking-wide mb-3 text-slate-900 dark:text-white">
                    Active Liquidity Quotes ({globalPayoutCurrency})
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {SUPPORTED_BRANDS.slice(0, 8).map(brand => {
                      const rate = liveRates[brand.id]?.[globalPayoutCurrency] || brand.rates[globalPayoutCurrency];
                      const symbol = globalPayoutCurrency === Currency.NGN ? '₦' : 'GH₵';
                      return (
                        <div key={brand.id} className="p-2.5 rounded-xl border smoked-glass-inset text-xs flex items-center justify-between">
                          <div className="flex items-center gap-2 truncate mr-2">
                            <div className="w-5 h-5 rounded-md bg-black/40 border border-white/10 flex items-center justify-center p-0.5 shrink-0">
                              <BrandLogo brandId={brand.id} className="w-3.5 h-3.5" />
                            </div>
                            <span className="font-medium truncate">{brand.name}</span>
                          </div>
                          <span className="font-mono font-bold text-rose-500 tabular-nums shrink-0">{symbol}{rate}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: MULTI-CURRENCY VAULT & WALLETS */}
        {activeView === 'wallets' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`text-lg font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  Multi-Currency Vault & Balances
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage your dual fiat balances, asset weight distribution, daily goals, and bank/MoMo cashouts.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectView('overview')}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
              >
                <span>View Full Overview</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <WalletCard 
                  nairaBalance={nairaBalance}
                  cedisBalance={cedisBalance}
                  rubbyPoints={rubbyPoints}
                  onBalanceChange={handleBalanceChange}
                  trades={trades}
                />
              </div>

              <div className="lg:col-span-5 space-y-6">
                <VolumeTrendChart trades={trades} />
                
                {/* Security Status Panel */}
                <SecurityPanel />
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: MARKET RATES & ALERTS */}
        {activeView === 'rates' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`text-lg font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  Market Rates & Alert Engine
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Monitor real-time card rate fluctuations and set automatic triggers for optimal conversions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectView('overview')}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
              >
                <span>View Full Overview</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <RateAlerts 
                  alerts={rateAlerts}
                  onAddAlert={handleAddAlert}
                  onDeleteAlert={handleDeleteAlert}
                  onToggledAlert={handleToggleAlert}
                  liveRates={liveRates}
                  onRatesUpdate={setLiveRates}
                  triggerSystemNotification={triggerSystemNotification}
                />
              </div>

              <div className="lg:col-span-5 space-y-6">
                <CurrencyCalculator />
                <VolumeTrendChart trades={trades} />
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: LEDGER & AUDIT TRAIL */}
        {activeView === 'ledger' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`text-lg font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  Ledger & Transaction Audit Trail
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Search, verify receipts, filter by currency and status, and export historical settlement statements.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectView('overview')}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
              >
                <span>View Full Overview</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="w-full">
              <TransactionHistory 
                trades={trades}
                walletTransactions={walletTransactions}
                onViewReceipt={(receipt) => setActiveReceipt(receipt)}
              />
            </div>
          </div>
        )}

        {/* VIEW 5: TRADER VIP CLUB & LEADERBOARD */}
        {activeView === 'vip' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`text-lg font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  Trader VIP League & Tournament
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Compete for the monthly ₦250,000 + GH₵2,500 prize pool, check volume tiers, and redeem Rubby Points.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectView('overview')}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
              >
                <span>View Full Overview</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <Leaderboard userTradeVolume={userTradeVolume} />
              </div>

              <div className="lg:col-span-5 space-y-6">
                <SecurityPanel />
                
                {/* VIP Perks Card */}
                <div className="p-6 rounded-3xl border smoked-glass">
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-5 h-5 text-amber-400" />
                    <h4 className={`text-sm font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                      Gold VIP Trader Tier Benefits
                    </h4>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Dedicated concierge line on 24/7 Priority Support</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>+₦15/$ incentive on all Physical Card conversions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Zero transaction fees on instant bank withdrawals</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Automatic entry into the Monthly Top-5 Cash Pool</span>
                    </li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => setShowWeeklySummaryModal(true)}
                    className="mt-5 w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition cursor-pointer"
                  >
                    View Weekly Analytics Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: REAL CARDS CATALOG & AUTHENTIC SPECIMENS */}
        {activeView === 'cards_catalog' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`text-lg font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  Real Cards Vault & Specimen Catalog
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Inspect authentic retail gift cards, physical back security barcodes, scratch-off PINs, and live exchange payouts.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectView('overview')}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
              >
                <span>Back to Home</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <RealCardsCatalog
              currency={globalPayoutCurrency}
              cardholderName={userProfile.name}
              dollarCardBalance={dollarCardBalance}
              nairaBalance={nairaBalance}
              liveRates={liveRates}
              onOpenBankCards={() => {
                setAccountsInitialTab('cards');
                handleSelectView('accounts');
              }}
              onSelectTradeCard={(brandId, cardName, rate, denomination) => {
                setPendingRepeatTrade({
                  brandId,
                  cardValue: denomination || 100,
                  tradeType: 'physical'
                });
                handleSelectView('exchange');
                triggerSystemNotification(
                  'Card Selected for Liquidation',
                  `Trading ${cardName} at ${rate}/$. Verified card specimen attached.`
                );
              }}
              isLightMode={isLightMode}
            />
          </div>
        )}

        {/* VIEW: DIGITAL MARKETPLACE STOREFRONT */}
        {activeView === 'marketplace' && (
          <MarketplaceView
            listings={marketplaceListings}
            globalPayoutCurrency={globalPayoutCurrency}
            nairaBalance={nairaBalance}
            cedisBalance={cedisBalance}
            userProfile={userProfile}
            onBuyWithEscrow={handleBuyMarketplaceItem}
            onCreateListing={handleCreateMarketplaceListing}
            onNavigateEscrow={() => handleSelectView('escrow')}
            onOpenMerchantSwitch={() => setIsAuthModalOpen(true)}
            isLightMode={isLightMode}
          />
        )}

        {/* VIEW: P2P ESCROW & DISPUTE CENTER */}
        {activeView === 'escrow' && (
          <EscrowOrdersView
            orders={escrowOrders}
            userProfile={userProfile}
            onReleaseFunds={handleReleaseEscrow}
            onOpenDispute={handleOpenDispute}
            onResolveDisputeDemo={handleResolveDisputeDemo}
            onDeliverAsset={handleDeliverEscrowAsset}
            onSendMessage={handleSendEscrowMessage}
            onViewReceipt={order => {
              setActiveReceipt({
                id: order.id,
                receiptNumber: order.orderRef,
                type: 'utility',
                title: `Escrow Purchase: ${order.itemTitle}`,
                amount: order.amount,
                currency: order.currency,
                status: 'completed',
                timestamp: order.createdAt,
                beneficiaryName: order.counterpartyName,
                beneficiaryBank: 'Rubby Smart Escrow Vault'
              });
            }}
            onBrowseMarketplace={() => handleSelectView('marketplace')}
            isLightMode={isLightMode}
          />
        )}

        {/* VIEW: REFERRALS & AFFILIATE COMMISSION DASHBOARD */}
        {activeView === 'referrals' && (
          <ReferralsView
            invites={referralInvites}
            claimableCommissionNGN={claimableReferralNGN}
            totalClaimedNGN={claimedReferralNGN}
            globalPayoutCurrency={globalPayoutCurrency}
            onClaimCommission={handleClaimReferralCommission}
            onSimulateReferralSignUp={handleSimulateReferralSignUp}
            isLightMode={isLightMode}
          />
        )}

        {/* VIEW: COMPETITOR MARKET BENCHMARK & LIVE SPREAD ANALYSIS */}
        {activeView === 'comparison' && (
          <MarketComparisonView
            liveRates={liveRates}
            globalPayoutCurrency={globalPayoutCurrency}
            isLightMode={isLightMode}
            onTradeBrand={(brandId, cardValue) => {
              setPendingRepeatTrade({
                brandId,
                cardValue,
                tradeType: 'e-code'
              });
              handleSelectView('exchange');
              triggerSystemNotification(
                'Card Loaded in Trading Portal',
                `Switched to ${brandId.toUpperCase()} ($${cardValue} USD) at live Rubby rate.`
              );
            }}
          />
        )}

        {/* VIEW: VALUE-ADDED SERVICES (AIRTIME, DATA, POWER, CABLE TV, BETTING) */}
        {activeView === 'bills' && (
          <BillPaymentsView
            nairaBalance={nairaBalance}
            cedisBalance={cedisBalance}
            onPayBill={(curr, amt, cat, title) => {
              handleBalanceChange(curr, amt, false, 'withdrawal', `Utility Payment: ${title}`);
              triggerSystemNotification(
                'Recharge Successful ⚡',
                `Paid ${curr === Currency.NGN ? `₦${amt.toLocaleString()}` : `GH₵${amt.toLocaleString()}`} for ${title}`
              );
            }}
            isLightMode={isLightMode}
          />
        )}

        {/* VIEW: ACCOUNTS & DEPOSITS (UNIFIED NUBAN, MOMO, CRYPTO & LIVE RUBBY BANK CARDS) */}
        {activeView === 'accounts' && (
          <AccountsView
            nairaBalance={nairaBalance}
            cedisBalance={cedisBalance}
            dollarCardBalance={dollarCardBalance}
            cardholderName={userProfile.name}
            initialTab={accountsInitialTab}
            onDepositSimulated={(curr, amt, sender, bank) => {
              handleBalanceChange(curr, amt, true, 'deposit', `Bank Transfer from ${sender} via ${bank}`);
              triggerSystemNotification(
                'Inbound NIP Deposit Received',
                `+${curr === Currency.NGN ? `₦${amt.toLocaleString()}` : `GH₵${amt.toLocaleString()}`} credited from ${sender}`
              );
            }}
            onCryptoCredited={(curr, fiatAmt, cryptoAmt, assetDesc) => {
              handleBalanceChange(curr, fiatAmt, true, 'deposit', `Crypto Auto-Sweep: ${cryptoAmt} (${assetDesc})`);
              triggerSystemNotification(
                'Crypto Deposit Swept',
                `+${curr === Currency.NGN ? `₦${fiatAmt.toLocaleString()}` : `GH₵${fiatAmt.toLocaleString()}`} credited (${cryptoAmt})`
              );
            }}
            onFundDollarCard={handleFundDollarCard}
            onSpendFromCard={handleSpendFromCard}
            isLightMode={isLightMode}
          />
        )}

        {/* VIEW: WALLETS & VAULT */}
        {activeView === 'wallets' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`text-lg font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  Multi-Currency Vault & Balances
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage your dual fiat balances, asset weight distribution, and bank/MoMo withdrawals.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectView('overview')}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
              >
                <span>Back to Home</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <WalletCard 
              nairaBalance={nairaBalance}
              cedisBalance={cedisBalance}
              rubbyPoints={rubbyPoints}
              onBalanceChange={handleBalanceChange}
              trades={trades}
            />
          </div>
        )}

        {/* VIEW: TIERED KYC & IDENTITY VERIFICATION */}
        {activeView === 'kyc' && (
          <KycVerificationView isLightMode={isLightMode} />
        )}

        {/* VIEW: WHATSAPP OTC TRADING DESK */}
        {activeView === 'whatsapp_bot' && (
          <WhatsAppBotView isLightMode={isLightMode} />
        )}

        {/* VIEW: SECURITY & 2FA VAULT */}
        {activeView === 'security' && (
          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`text-lg font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  Security & 2FA Vault
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Protect withdrawals with Google Authenticator, device biometric lock, and account security.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectView('overview')}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
              >
                <span>Back to Home</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <SecurityPanel />
          </div>
        )}

        {/* VIEW: EXECUTIVE HOME DASHBOARD */}
        {activeView === 'overview' && (
          <div className="space-y-6">
            
            {/* 1. TRADER / MERCHANT PROFILE & COMPLIANCE BAR */}
            <div className="p-4 rounded-2xl border smoked-glass flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-amber-500 p-0.5 shrink-0">
                  <img 
                    src={resolveBundledAvatar(userProfile.avatar)} 
                    alt={userProfile.name} 
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {userProfile.name}
                    </h3>
                    <span className="text-[11px] font-medium text-emerald-500 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {userProfile.kycTier} Verified
                    </span>
                    {userProfile.role === 'merchant' && (
                      <span className="text-[11px] font-medium text-amber-500 flex items-center gap-1">
                        <Store className="w-3.5 h-3.5" />
                        {userProfile.storeName || 'Merchant'}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Providus NUBAN · BoG MoMo Channel Active · {userProfile.role === 'merchant' ? 'Merchant Storefront Mode' : 'Retail VIP Trader'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsAuthModalOpen(true)}
                  className="px-3 py-1.5 rounded-xl smoked-glass-inset border hover:border-rose-500/35 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                >
                  <Repeat className="w-3.5 h-3.5 text-rose-500" />
                  <span>{userProfile.role === 'merchant' ? 'Switch to Trader' : 'Merchant Mode'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectView('vip')}
                  className="px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-amber-500/20 whitespace-nowrap"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Gold VIP · Rank #4</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowWeeklySummaryModal(true)}
                  className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-rose-500/20 whitespace-nowrap"
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Weekly Summary</span>
                </button>
              </div>
            </div>

            {/* 2. SMOKED-GLASS EXECUTIVE MULTI-CURRENCY BALANCE PANEL */}
            <div className={`p-6 md:p-8 rounded-3xl text-white relative overflow-hidden border transition-all backdrop-blur-2xl ${
              isLightMode 
                ? 'bg-gradient-to-br from-slate-900/92 via-slate-950/90 to-rose-950/88 border-slate-900/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_54px_-24px_rgba(15,23,42,0.45)]' 
                : 'bg-gradient-to-br from-[#121623]/75 via-[#0C0F18]/78 to-[#130C14]/75 border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_24px_60px_-24px_rgba(0,0,0,0.8)]'
            }`}>
              {/* Subtle ambient lighting */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                {/* Balance Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-semibold mb-1">
                      <span>Total Net Balance</span>
                      <button
                        type="button"
                        onClick={toggleHideBalance}
                        className="p-1 rounded-md hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
                        title={isBalanceHidden ? 'Show balance' : 'Hide balance'}
                      >
                        {isBalanceHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="flex items-baseline gap-3">
                      <h2 className="text-3xl md:text-4xl font-extrabold font-mono tracking-tight text-white tabular-nums">
                        {isBalanceHidden ? (
                          '••••••••••'
                        ) : globalPayoutCurrency === Currency.NGN ? (
                          `₦${(nairaBalance + (cedisBalance * 115)).toLocaleString()}`
                        ) : (
                          `GH₵${(cedisBalance + (nairaBalance / 115)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        )}
                      </h2>
                      {!isBalanceHidden && (
                        <span className="text-xs text-emerald-400 font-mono font-semibold">
                          ≈ ${((nairaBalance / 1500) + (cedisBalance / 12)).toFixed(2)} USD
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Sub-Wallet Balances Chips */}
                  <div className="flex flex-wrap gap-2">
                    <div className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 backdrop-blur-md">
                      <span className="text-[10px] text-slate-400 block font-mono">Naira (NGN)</span>
                      <span className="text-xs font-bold font-mono text-white">
                        {isBalanceHidden ? '••••••' : `₦${nairaBalance.toLocaleString()}`}
                      </span>
                    </div>

                    <div className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 backdrop-blur-md">
                      <span className="text-[10px] text-slate-400 block font-mono">Cedis (GHS)</span>
                      <span className="text-xs font-bold font-mono text-white">
                        {isBalanceHidden ? '••••••' : `GH₵${cedisBalance.toLocaleString()}`}
                      </span>
                    </div>

                    <div className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 backdrop-blur-md">
                      <span className="text-[10px] text-slate-400 block font-mono">Rubby Points</span>
                      <span className="text-xs font-bold font-mono text-rose-400">
                        {isBalanceHidden ? '••••••' : `${rubbyPoints} RP`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4 PRIMARY ACTION BUTTONS */}
                <div className="pt-2 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectView('exchange')}
                    className="py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-500 active:scale-98 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-rose-600/30 cursor-pointer"
                  >
                    <ArrowRightLeft className="w-4 h-4" />
                    <span>Sell Gift Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectView('accounts')}
                    className="py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-98 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer border border-white/10"
                  >
                    <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
                    <span>Add Money</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      handleSelectView('wallets');
                      setTimeout(() => {
                        window.dispatchEvent(new CustomEvent('trigger-rubby-withdraw'));
                      }, 100);
                    }}
                    className="py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-98 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer border border-white/10"
                  >
                    <ArrowUpRight className="w-4 h-4 text-rose-400" />
                    <span>Withdraw Funds</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectView('bills')}
                    className="py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-98 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer border border-white/10"
                  >
                    <Smartphone className="w-4 h-4 text-amber-400" />
                    <span>Pay Bills</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 3. QUICK SERVICES TILES */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className={`text-xs font-bold uppercase tracking-wider ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  Quick Services & Solutions
                </h3>
                <span className="text-[11px] text-slate-400">Zero commission · Instant credit</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectView('exchange')}
                  className="p-4 rounded-2xl border smoked-glass hover:border-rose-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-500 flex items-center justify-center mb-3">
                    <Tag className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Sell Gift Cards</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Top rates up to ₦890/$</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectView('bills')}
                  className="p-4 rounded-2xl border smoked-glass hover:border-amber-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center mb-3">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Airtime & Data</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">MTN, Airtel, Glo 3% off</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectView('bills')}
                  className="p-4 rounded-2xl border smoked-glass hover:border-emerald-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mb-3">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Electricity & TV</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">AEDC, EKEDC, DSTV</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectView('accounts')}
                  className="p-4 rounded-2xl border smoked-glass hover:border-indigo-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center mb-3">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Virtual NUBAN</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Providus Bank account</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectView('accounts')}
                  className="p-4 rounded-2xl border smoked-glass hover:border-sky-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-500 flex items-center justify-center mb-3">
                    <Coins className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Crypto Auto-Sweep</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">USDT, BTC, Solana</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectView('whatsapp_bot')}
                  className="p-4 rounded-2xl border smoked-glass hover:border-teal-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-500/15 text-teal-500 flex items-center justify-center mb-3">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">WhatsApp Desk</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Direct OTC trade bot</p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAccountsInitialTab('cards');
                    handleSelectView('accounts');
                  }}
                  className="p-4 rounded-2xl border smoked-glass hover:border-rose-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-500 flex items-center justify-center mb-3">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Rubby Bank Card</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
                    ${dollarCardBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })} USD live
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectView('cards_catalog')}
                  className="p-4 rounded-2xl border smoked-glass hover:border-rose-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center mb-3">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Real Cards Vault</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Bank cards & 16 gift cards</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectView('marketplace')}
                  className="p-4 rounded-2xl border smoked-glass hover:border-emerald-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mb-3">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Buy Marketplace</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">eSIMs, SMS & discount cards</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectView('escrow')}
                  className="p-4 rounded-2xl border smoked-glass hover:border-sky-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center mb-3">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Escrow Center</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{activeEscrowCount} active holds · 15m SLA</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectView('referrals')}
                  className="p-4 rounded-2xl border smoked-glass hover:border-amber-500/35 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center mb-3">
                    <Gift className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Refer & Earn</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">0.75%–1.0% affiliate payout</p>
                </button>
              </div>
            </div>

            {/* 4. LIVE MARKET RATES SNAPSHOT (TOP 4 CARDS) */}
            <div className="p-6 rounded-3xl border smoked-glass">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-rose-500" />
                    <span>Top Market Card Quotes ({globalPayoutCurrency})</span>
                  </h3>
                  <p className="text-[11px] text-slate-400">Guaranteed highest liquidation rates updated every 5 seconds</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectView('rates')}
                  className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
                >
                  <span>See All Rates</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SUPPORTED_BRANDS.slice(0, 4).map(brand => {
                  const rate = liveRates[brand.id]?.[globalPayoutCurrency] || brand.rates[globalPayoutCurrency];
                  const symbol = globalPayoutCurrency === Currency.NGN ? '₦' : 'GH₵';
                  const history = ratesHistory[brand.id] || [rate, rate];
                  
                  return (
                    <div 
                      key={brand.id}
                      className="p-3.5 rounded-2xl border smoked-glass-inset transition-all flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center p-1">
                            <BrandLogo brandId={brand.id} className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-900 dark:text-white block leading-tight">
                              {brand.name}
                            </span>
                            <span className="text-[10px] text-slate-400 block">{brand.category}</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 font-bold">
                          +2.4%
                        </span>
                      </div>

                      <div className="flex items-end justify-between pt-2 border-t border-slate-200 dark:border-white/5">
                        <div>
                          <span className="text-[10px] text-slate-400 block font-mono">Today's Rate</span>
                          <span className="font-mono text-base font-extrabold text-rose-500">
                            {symbol}{rate} <span className="text-[10px] text-slate-400 font-normal">/ $1</span>
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectView('exchange')}
                          className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold transition cursor-pointer"
                        >
                          Trade
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 5. SPLIT INTELLIGENCE: RECENT ACTIVITY & FAST TOOLS */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Recent Settlements Activity */}
              <div className="lg:col-span-7 space-y-4">
                <div className="p-6 rounded-3xl border smoked-glass">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-900/10 dark:border-white/10">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Layers className="w-4 h-4 text-rose-500" />
                        <span>Recent Settlements & Transactions</span>
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Live verified disbursements to bank & MoMo</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectView('ledger')}
                      className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
                    >
                      <span>Full Statement</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Transaction items */}
                  <div className="space-y-2">
                    {walletTransactions.slice(0, 5).map(tx => {
                      const isCredit = tx.type === 'deposit' || tx.type === 'trade_payout';
                      const symbol = tx.currency === Currency.NGN ? '₦' : 'GH₵';

                      return (
                        <div
                          key={tx.id}
                          onClick={() => {
                            setActiveReceipt({
                              id: tx.id,
                              receiptNumber: tx.id.startsWith('tx-') ? `RX-${tx.id.slice(3, 11).toUpperCase()}-2026` : tx.id,
                              type: tx.type === 'deposit' ? 'deposit' : tx.type === 'trade_payout' ? 'card_trade' : 'withdrawal',
                              title: tx.description,
                              amount: tx.amount,
                              currency: tx.currency,
                              status: tx.status,
                              timestamp: tx.createdAt,
                              beneficiaryBank: tx.currency === Currency.NGN ? 'Providus Bank (NIP)' : 'Bank of Ghana / MoMo'
                            });
                          }}
                          className="p-3 rounded-2xl border smoked-glass-inset hover:border-rose-500/30 flex items-center justify-between transition cursor-pointer group"
                          title="Click to view official printable receipt"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                              isCredit ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'
                            }`}>
                              {isCredit ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                            </div>
                            <div className="truncate">
                              <span className="text-xs font-bold text-slate-900 dark:text-white block truncate group-hover:text-rose-500 transition-colors">
                                {tx.description}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">
                                {new Date(tx.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · {new Date(tx.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>

                          <div className="text-right shrink-0 ml-2">
                            <span className={`font-mono text-xs font-extrabold block ${
                              isCredit ? 'text-emerald-500' : 'text-slate-900 dark:text-white'
                            }`}>
                              {isCredit ? '+' : '-'}{symbol}{tx.amount.toLocaleString()}
                            </span>
                            <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-wider">
                              Completed 📄
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Rate Calculator & 7-Day Trading Velocity */}
              <div className="lg:col-span-5 space-y-6">
                <CurrencyCalculator />
                <VolumeTrendChart trades={trades} />
              </div>
            </div>

          </div>
        )}

      </main>

          {/* WORKSPACE FOOTER */}
          <Footer
            isLightMode={isLightMode}
            onSelectView={handleSelectView}
            onOpenDueDiligence={() => setShowDueDiligenceModal(true)}
            onOpenWeeklySummary={() => setShowWeeklySummaryModal(true)}
          />
        </div>
      </div>

      {/* WEEKLY PERFORMANCE INSIGHTS MODAL */}
      <WeeklySummaryModal 
        isOpen={showWeeklySummaryModal}
        onClose={() => setShowWeeklySummaryModal(false)}
        trades={trades}
      />

      {/* TRANSACTION OFFICIAL RECEIPT MODAL */}
      <TransactionReceiptModal
        isOpen={Boolean(activeReceipt)}
        onClose={() => setActiveReceipt(null)}
        data={activeReceipt}
        isLightMode={isLightMode}
      />

      {/* CLIENT DUE DILIGENCE AUDIT MODAL */}
      <ClientDueDiligenceModal
        isOpen={showDueDiligenceModal}
        onClose={() => setShowDueDiligenceModal(false)}
        isLightMode={isLightMode}
      />

      {/* TRADER / MERCHANT PROFILE SWITCHER & AUTH MODAL */}
      <AuthProfileModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentProfile={userProfile}
        onSwitchProfile={handleSwitchProfile}
        onSignInOrRegister={handleSignInOrRegister}
        isLightMode={isLightMode}
      />

      {/* EMBEDDED CONCIERGE LIVE CHAT */}
      <LiveChat />
    </div>
  );
}
