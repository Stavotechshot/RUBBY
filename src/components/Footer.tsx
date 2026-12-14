import React, { useState } from 'react';
import {
  ShieldCheck,
  Building2,
  ArrowRight,
  Mail,
  Check,
  ChevronRight,
  Trophy,
  Sparkles
} from 'lucide-react';
import { RubbyVectorMark } from './RubbyLogo';
import { WorkspaceView } from '../App';

interface FooterProps {
  isLightMode: boolean;
  onSelectView: (view: WorkspaceView) => void;
  onOpenDueDiligence: () => void;
  onOpenWeeklySummary: () => void;
}

export default function Footer({
  isLightMode,
  onSelectView,
  onOpenDueDiligence,
  onOpenWeeklySummary
}: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      setNewsletterError(true);
      return;
    }
    setNewsletterError(false);
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 2000);
  };

  return (
    <footer className="mt-10 border-t border-slate-900/[0.08] dark:border-white/[0.08] smoked-glass-rail transition-colors">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* 1. Workspace Metrics Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl border smoked-glass-inset space-y-1">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Liquidated Volume
            </span>
            <div className="text-xl sm:text-2xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
              ₦4.85B+
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Cumulative card clearance across NG & GH.
            </p>
          </div>

          <div className="p-4 rounded-2xl border smoked-glass-inset space-y-1">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Settlement Velocity
            </span>
            <div className="text-xl sm:text-2xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
              118 sec
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Automated validation to Providus NIP / MoMo.
            </p>
          </div>

          <div className="p-4 rounded-2xl border smoked-glass-inset space-y-1">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Active Traders
            </span>
            <div className="text-xl sm:text-2xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
              24,500+
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Verified retail, merchant & OTC desks.
            </p>
          </div>

          <div className="p-4 rounded-2xl border smoked-glass-inset space-y-1">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Settlement Uptime
            </span>
            <div className="text-xl sm:text-2xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
              99.98%
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Redundant Nigerian & Ghanaian payout rails.
            </p>
          </div>
        </div>

        {/* 2. Workspace Directory + Brand Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 shrink-0">
                <RubbyVectorMark className="w-full h-full" isLightMode={isLightMode} />
              </div>
              <div>
                <span
                  className={`text-lg font-black tracking-[0.16em] block leading-none ${
                    isLightMode ? 'text-slate-950' : 'text-white'
                  }`}
                >
                  RUBBY
                </span>
                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 block mt-1">
                  Capital & Liquidity Workspace
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Institutional-grade gift card liquidation, P2P escrow settlement, live dollar & Verve card issuing, and multi-currency West African treasury rails.
            </p>

            <button
              type="button"
              onClick={onOpenDueDiligence}
              className="w-full max-w-sm p-3 rounded-2xl border smoked-glass-inset hover:border-rose-500/35 text-rose-600 dark:text-rose-400 text-xs font-bold transition flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-rose-500" />
                <span>Institutional Due Diligence Deck</span>
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
            <div className="space-y-2.5">
              <h4 className="font-bold text-slate-900 dark:text-white">Liquidity</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <button type="button" onClick={() => onSelectView('exchange')} className="hover:text-rose-500 transition cursor-pointer">
                    Gift Card Exchange
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectView('marketplace')} className="hover:text-rose-500 transition cursor-pointer">
                    Digital Marketplace
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectView('escrow')} className="hover:text-rose-500 transition cursor-pointer">
                    P2P Escrow Center
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectView('cards_catalog')} className="hover:text-rose-500 transition cursor-pointer">
                    Real Cards Vault
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectView('comparison')} className="hover:text-rose-500 transition cursor-pointer">
                    Spread Benchmark
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-bold text-slate-900 dark:text-white">Banking Rails</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <button type="button" onClick={() => onSelectView('accounts')} className="hover:text-rose-500 transition cursor-pointer">
                    Virtual NUBAN Account
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectView('accounts')} className="hover:text-rose-500 transition cursor-pointer">
                    Rubby Bank Cards
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectView('wallets')} className="hover:text-rose-500 transition cursor-pointer">
                    Multi-Currency Vault
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectView('bills')} className="hover:text-rose-500 transition cursor-pointer">
                    Bills & Power Tokens
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-bold text-slate-900 dark:text-white">Compliance</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <button type="button" onClick={() => onSelectView('kyc')} className="hover:text-rose-500 transition cursor-pointer">
                    Tiered KYC (BVN/NIN)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectView('security')} className="hover:text-rose-500 transition cursor-pointer">
                    Hardware PIN & 2FA
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onOpenDueDiligence} className="hover:text-rose-500 transition cursor-pointer">
                    Due Diligence Audit
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectView('ledger')} className="hover:text-rose-500 transition cursor-pointer">
                    Settlement Ledger
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-bold text-slate-900 dark:text-white">Corporate</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <button type="button" onClick={() => onSelectView('vip')} className="hover:text-rose-500 transition cursor-pointer flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-amber-500" />
                    <span>VIP League</span>
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectView('referrals')} className="hover:text-rose-500 transition cursor-pointer">
                    Referral Program
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onOpenWeeklySummary} className="hover:text-rose-500 transition cursor-pointer">
                    Weekly FX Analytics
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent('open-rubby-chat'))}
                    className="hover:text-rose-500 transition cursor-pointer text-emerald-600 dark:text-emerald-400 font-medium"
                  >
                    24/7 Live Concierge
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Smoked-Glass Dispatch Newsletter Bar */}
        <div className="p-5 sm:p-6 rounded-2xl border smoked-glass flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="space-y-1 max-w-xl">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-500">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Morning FX & Card Spread Briefing</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Receive Daily West African FX & Gift Card Spread Updates
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Weekday 08:00 WAT merchant rate snapshots and institutional OTC depth reports.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto shrink-0 flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="trader@institution.com"
                className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-xl smoked-glass-inset border text-slate-900 dark:text-white placeholder:text-slate-400 text-xs focus:outline-hidden focus:border-rose-500 transition"
              />
            </div>

            <button
              type="submit"
              disabled={newsletterSubscribed}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-80 whitespace-nowrap"
            >
              {newsletterSubscribed ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Subscribed</span>
                </>
              ) : (
                <>
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>
        {newsletterError && (
          <p className="text-rose-500 text-xs font-mono">
            Please enter a valid email address.
          </p>
        )}

        {/* 4. Regulatory Disclosure & Copyright */}
        <div className="pt-6 border-t border-slate-900/[0.08] dark:border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
              <Building2 className="w-3.5 h-3.5 text-rose-500" />
              <span>Rubby Financial Technologies Inc. (RC: 1849204)</span>
            </div>
            <p className="text-[11px] max-w-2xl">
              Dedicated virtual NUBAN accounts and NIBSS NIP settlements via Providus Bank PLC; Mobile Money rails processed via Bank of Ghana licensed PSPs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] shrink-0">
            <button type="button" onClick={onOpenDueDiligence} className="hover:text-rose-500 transition cursor-pointer">
              Privacy (NDPR)
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={onOpenDueDiligence} className="hover:text-rose-500 transition cursor-pointer">
              Terms
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={onOpenDueDiligence} className="hover:text-rose-500 transition cursor-pointer">
              AML/CFT
            </button>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} Rubby</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
