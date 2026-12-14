import React, { useState } from 'react';
import {
  Users,
  Copy,
  Check,
  Gift,
  TrendingUp,
  Award,
  Sparkles,
  ArrowDownLeft,
  ShieldCheck,
  UserPlus
} from 'lucide-react';
import { Currency, ReferralInvite } from '../types';

interface ReferralsViewProps {
  invites: ReferralInvite[];
  claimableCommissionNGN: number;
  totalClaimedNGN: number;
  globalPayoutCurrency: Currency;
  onClaimCommission: (currency: Currency) => void;
  onSimulateReferralSignUp: () => void;
  isLightMode?: boolean;
}

export default function ReferralsView({
  invites,
  claimableCommissionNGN,
  totalClaimedNGN,
  globalPayoutCurrency,
  onClaimCommission,
  onSimulateReferralSignUp,
  isLightMode = false
}: ReferralsViewProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const referralCode = 'RUBBY-BW2026';
  const referralUrl = `https://rubby.exchange/r/${referralCode}`;

  const activeCount = invites.filter(i => i.status === 'active').length;
  const totalVolumeUSD = invites.reduce((acc, i) => acc + i.totalVolumeUSD, 0);
  const totalEarnedNGN = claimableCommissionNGN + totalClaimedNGN;

  // Tier Progression (Silver -> Gold Institutional at 10 active referrals)
  const currentTier = activeCount >= 10 ? 'Gold Institutional (1.0%)' : activeCount >= 4 ? 'Silver Desk (0.75%)' : 'Bronze Partner (0.5%)';
  const nextGoal = activeCount >= 10 ? 15 : activeCount >= 4 ? 10 : 4;
  const progressPct = Math.min(100, Math.round((activeCount / nextGoal) * 100));

  // Ratio for GHS display (~125 NGN per 1 GHS)
  const claimableInCurrency =
    globalPayoutCurrency === Currency.NGN
      ? claimableCommissionNGN
      : parseFloat((claimableCommissionNGN / 125).toFixed(2));
  const symbol = globalPayoutCurrency === Currency.NGN ? '₦' : 'GH₵';

  const handleCopy = (val: string, kind: 'link' | 'code') => {
    navigator.clipboard?.writeText(val);
    if (kind === 'link') {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } else {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="p-6 rounded-3xl border smoked-glass relative overflow-hidden">
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-amber-500">
              <Gift className="w-3.5 h-3.5" />
              <span>Affiliate & Institutional Partner Program</span>
            </div>
            <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isLightMode ? 'text-slate-950' : 'text-white'}`}>
              Earn Lifetime Spread Commissions on Every Invited Trader
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Share your partner code with retail card sellers and OTC merchants. Earn 0.75%–1.0% on every gift card liquidation and marketplace escrow checkout—credited directly to your NGN or GHS wallet.
            </p>
          </div>

          {/* Copyable Link & Code Box */}
          <div
            className={`p-4 rounded-2xl border w-full lg:w-96 space-y-2.5 shrink-0 ${
              isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#090C18] border-white/10'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-slate-400">Your Partner Code</span>
              <button
                type="button"
                onClick={() => handleCopy(referralCode, 'code')}
                className="font-bold text-rose-500 flex items-center gap-1 cursor-pointer"
              >
                <span>{referralCode}</span>
                {copiedCode ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={referralUrl}
                className={`flex-1 px-3 py-2 rounded-xl border text-xs font-mono truncate ${
                  isLightMode ? 'bg-white border-slate-200 text-slate-700' : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              />
              <button
                type="button"
                onClick={() => handleCopy(referralUrl, 'link')}
                className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shrink-0"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Grid & Claim Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border smoked-glass">
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-rose-500" />
            Invited Traders
          </span>
          <div className="text-2xl font-black font-mono mt-1 tabular-nums">
            {invites.length}{' '}
            <span className="text-xs font-normal text-emerald-500">({activeCount} KYC active)</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl border smoked-glass">
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-sky-400" />
            Network Volume
          </span>
          <div className="text-2xl font-black font-mono mt-1 tabular-nums">
            ${totalVolumeUSD.toLocaleString()}
          </div>
        </div>

        <div className="p-5 rounded-2xl border smoked-glass">
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            Lifetime Commissions
          </span>
          <div className="text-2xl font-black font-mono mt-1 tabular-nums">
            ₦{totalEarnedNGN.toLocaleString()}
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 flex flex-col justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono font-bold text-emerald-500 uppercase tracking-wider">
              Ready to Claim ({globalPayoutCurrency})
            </span>
            <div className="text-2xl font-black font-mono text-emerald-500 tabular-nums mt-0.5">
              {symbol}
              {claimableInCurrency.toLocaleString()}
            </div>
          </div>
          <button
            type="button"
            disabled={claimableCommissionNGN <= 0}
            onClick={() => onClaimCommission(globalPayoutCurrency)}
            className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <ArrowDownLeft className="w-3.5 h-3.5" />
            <span>Claim to {globalPayoutCurrency} Wallet</span>
          </button>
        </div>
      </div>

      {/* Tier Progression + Demo Action */}
      <div className="p-5 rounded-3xl border smoked-glass flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Partner Tier: <strong className="text-rose-500">{currentTier}</strong>
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {activeCount} / {nextGoal} Active Traders for Next Tier (+500 RP Bonus)
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-600 to-amber-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onSimulateReferralSignUp}
          className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition cursor-pointer shrink-0 ${
            isLightMode
              ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
              : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
          }`}
        >
          <UserPlus className="w-3.5 h-3.5 text-emerald-500" />
          <span>Simulate Friend Trade (+₦3,500)</span>
        </button>
      </div>

      {/* Invites Table */}
      <div className="p-6 rounded-3xl border smoked-glass">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-white/5">
          <h3 className="text-sm font-bold">Referred Network Ledger</h3>
          <span className="text-[11px] font-mono text-slate-400">Real-time spread accrual</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-[10px] font-mono uppercase text-slate-400 border-b border-slate-100 dark:border-white/5">
                <th className="py-2.5 pr-4">Trader</th>
                <th className="py-2.5 px-4">Joined</th>
                <th className="py-2.5 px-4">KYC Status</th>
                <th className="py-2.5 px-4 text-right">Volume (USD)</th>
                <th className="py-2.5 pl-4 text-right">Earned (NGN)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5 font-mono">
              {invites.map(inv => (
                <tr key={inv.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                  <td className="py-3 pr-4 font-sans">
                    <span className="font-bold block text-slate-900 dark:text-white">{inv.name}</span>
                    <span className="text-[10px] text-slate-400">{inv.maskedEmail} · {inv.tier}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-400">{inv.joinedAt}</td>
                  <td className="py-3 px-4">
                    {inv.status === 'active' ? (
                      <span className="inline-flex items-center gap-1 text-emerald-500 font-bold">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    ) : (
                      <span className="text-amber-500 font-bold">Pending KYC</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">${inv.totalVolumeUSD.toLocaleString()}</td>
                  <td className="py-3 pl-4 text-right font-bold text-emerald-500">
                    +₦{inv.commissionEarnedNGN.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
