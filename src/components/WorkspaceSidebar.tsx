import React from 'react';
import {
  Home,
  ArrowRightLeft,
  ShoppingBag,
  Lock,
  TrendingUp,
  Building2,
  CreditCard,
  Wallet,
  Smartphone,
  Layers,
  Scale,
  MessageSquare,
  Trophy,
  Gift,
  ShieldCheck,
  KeyRound,
  PanelLeftClose,
  PanelLeftOpen,
  Repeat,
  Eye,
  EyeOff
} from 'lucide-react';
import { Currency, UserProfile } from '../types';
import { RubbyVectorMark } from './RubbyLogo';
import { WorkspaceView } from '../App';
import { resolveBundledAvatar } from '../assets/cardImages';

interface WorkspaceSidebarProps {
  activeView: WorkspaceView;
  onSelectView: (view: WorkspaceView) => void;
  isLightMode: boolean;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  globalPayoutCurrency: Currency;
  nairaBalance: number;
  cedisBalance: number;
  dollarCardBalance: number;
  isBalanceHidden: boolean;
  onToggleHideBalance: () => void;
  activeEscrowCount: number;
  userProfile: UserProfile;
  onOpenAuthModal: () => void;
}

interface NavGroup {
  label: string;
  items: {
    id: WorkspaceView;
    label: string;
    icon: React.ReactNode;
    meta?: string;
  }[];
}

export default function WorkspaceSidebar({
  activeView,
  onSelectView,
  isLightMode,
  isCollapsed,
  onToggleCollapse,
  globalPayoutCurrency,
  nairaBalance,
  cedisBalance,
  dollarCardBalance,
  isBalanceHidden,
  onToggleHideBalance,
  activeEscrowCount,
  userProfile,
  onOpenAuthModal
}: WorkspaceSidebarProps) {
  const navGroups: NavGroup[] = [
    {
      label: 'Trading Desk',
      items: [
        { id: 'overview', label: 'Workspace Home', icon: <Home className="w-4 h-4 shrink-0" /> },
        { id: 'exchange', label: 'Sell Gift Cards', icon: <ArrowRightLeft className="w-4 h-4 shrink-0" /> },
        { id: 'marketplace', label: 'Marketplace', icon: <ShoppingBag className="w-4 h-4 shrink-0" /> },
        {
          id: 'escrow',
          label: 'P2P Escrow',
          icon: <Lock className="w-4 h-4 shrink-0" />,
          meta: activeEscrowCount > 0 ? String(activeEscrowCount) : undefined
        },
        { id: 'rates', label: 'Live Rates', icon: <TrendingUp className="w-4 h-4 shrink-0" /> }
      ]
    },
    {
      label: 'Treasury & Cards',
      items: [
        { id: 'accounts', label: 'Banking & Cards', icon: <Building2 className="w-4 h-4 shrink-0" /> },
        { id: 'cards_catalog', label: 'Real Cards Vault', icon: <CreditCard className="w-4 h-4 shrink-0" /> },
        { id: 'wallets', label: 'Currency Vault', icon: <Wallet className="w-4 h-4 shrink-0" /> },
        { id: 'bills', label: 'Pay Bills', icon: <Smartphone className="w-4 h-4 shrink-0" /> }
      ]
    },
    {
      label: 'Desk & Risk',
      items: [
        { id: 'ledger', label: 'Settlement Ledger', icon: <Layers className="w-4 h-4 shrink-0" /> },
        { id: 'comparison', label: 'Spread Benchmark', icon: <Scale className="w-4 h-4 shrink-0" /> },
        { id: 'whatsapp_bot', label: 'WhatsApp OTC', icon: <MessageSquare className="w-4 h-4 shrink-0" /> },
        { id: 'referrals', label: 'Referrals', icon: <Gift className="w-4 h-4 shrink-0" /> },
        { id: 'vip', label: 'VIP League', icon: <Trophy className="w-4 h-4 shrink-0" /> },
        { id: 'kyc', label: 'KYC Compliance', icon: <ShieldCheck className="w-4 h-4 shrink-0" /> },
        { id: 'security', label: '2FA Security', icon: <KeyRound className="w-4 h-4 shrink-0" /> }
      ]
    }
  ];

  const primaryBalanceDisplay = isBalanceHidden
    ? '••••••'
    : globalPayoutCurrency === Currency.NGN
      ? `₦${nairaBalance.toLocaleString()}`
      : `GH₵${cedisBalance.toLocaleString()}`;

  return (
    <aside
      aria-label="Workspace Navigation"
      className={`hidden lg:flex flex-col shrink-0 sticky top-0 h-screen smoked-glass-rail border-r z-30 transition-[width] duration-200 ${
        isCollapsed ? 'w-[76px]' : 'w-[252px]'
      }`}
    >
      {/* Top Brand Lockup & Collapse Toggle */}
      <div
        className={`h-16 px-3.5 border-b border-slate-900/[0.08] dark:border-white/[0.08] flex items-center ${
          isCollapsed ? 'justify-center' : 'justify-between gap-2'
        }`}
      >
        {!isCollapsed && (
          <button
            type="button"
            onClick={() => onSelectView('overview')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus-visible:outline-hidden min-w-0"
            title="Rubby Workspace Home"
          >
            <div className="w-8 h-8 shrink-0 transition-transform duration-200 group-hover:scale-105">
              <RubbyVectorMark className="w-full h-full" isLightMode={isLightMode} />
            </div>
            <div className="min-w-0">
              <span
                className={`text-base font-black tracking-[0.16em] whitespace-nowrap block leading-none ${
                  isLightMode ? 'text-slate-950' : 'text-white'
                }`}
              >
                RUBBY
              </span>
              <span className="text-[9.5px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap block mt-1 leading-none">
                Liquidity Workspace
              </span>
            </div>
          </button>
        )}

        <button
          type="button"
          onClick={onToggleCollapse}
          className="w-8 h-8 rounded-xl flex items-center justify-center border border-slate-900/[0.08] dark:border-white/[0.09] smoked-glass-inset text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition cursor-pointer shrink-0"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Scrollable Workspace Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-2.5 py-4 space-y-5">
        {navGroups.map((group) => (
          <div key={group.label} className="space-y-1">
            {!isCollapsed && (
              <div className="px-2.5 pb-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400/80 whitespace-nowrap">
                {group.label}
              </div>
            )}

            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectView(item.id)}
                    title={isCollapsed ? item.label : undefined}
                    className={`w-full flex items-center ${
                      isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-2.5 py-2'
                    } rounded-xl text-xs transition-all cursor-pointer border whitespace-nowrap ${
                      isActive
                        ? isLightMode
                          ? 'bg-slate-900/[0.07] border-slate-900/[0.12] text-slate-950 font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]'
                          : 'bg-white/[0.09] border-white/[0.14] text-white font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                        : isLightMode
                          ? 'border-transparent text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.04] font-medium'
                          : 'border-transparent text-slate-400 hover:text-slate-100 hover:bg-white/[0.045] font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={
                          isActive
                            ? 'text-rose-500'
                            : 'text-slate-500 dark:text-slate-400'
                        }
                      >
                        {item.icon}
                      </span>
                      {!isCollapsed && <span className="truncate">{item.label}</span>}
                    </span>

                    {!isCollapsed && item.meta && (
                      <span className="text-[11px] font-mono tabular-nums font-bold text-rose-500 shrink-0">
                        {item.meta}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Smoked-Glass Vault Snapshot & User Profile Switcher */}
      <div className="p-2.5 border-t border-slate-900/[0.08] dark:border-white/[0.08] space-y-2">
        {!isCollapsed && (
          <div className="p-3 rounded-2xl smoked-glass-inset border space-y-2">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => onSelectView('wallets')}
                className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-rose-500 transition cursor-pointer"
              >
                Active Vault ({globalPayoutCurrency})
              </button>
              <button
                type="button"
                onClick={onToggleHideBalance}
                className="p-1 rounded-lg hover:bg-slate-900/5 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 transition cursor-pointer"
                title={isBalanceHidden ? 'Show balances' : 'Hide balances'}
              >
                {isBalanceHidden ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelectView('wallets')}
              className="w-full text-left cursor-pointer group"
            >
              <div className="text-sm font-extrabold font-mono tabular-nums text-slate-900 dark:text-white group-hover:text-rose-500 transition-colors">
                {primaryBalanceDisplay}
              </div>
              <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 mt-0.5 flex items-center justify-between">
                <span>USD Card</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {isBalanceHidden ? '••••' : `$${dollarCardBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                </span>
              </div>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={onOpenAuthModal}
          title={isCollapsed ? `${userProfile.name} · Switch Role` : 'Switch Trader or Merchant Mode'}
          className={`w-full p-2 rounded-2xl smoked-glass-inset border hover:border-rose-500/35 transition flex items-center ${
            isCollapsed ? 'justify-center' : 'justify-between gap-2'
          } cursor-pointer`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={resolveBundledAvatar(userProfile.avatar)}
              alt={userProfile.name}
              className="w-8 h-8 rounded-full object-cover border border-rose-500/40 shrink-0"
            />
            {!isCollapsed && (
              <div className="text-left min-w-0">
                <span className="text-xs font-bold text-slate-900 dark:text-white block truncate">
                  {userProfile.role === 'merchant'
                    ? userProfile.storeName || userProfile.name
                    : userProfile.name}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                  {userProfile.role === 'merchant' ? 'Merchant' : userProfile.kycTier}
                </span>
              </div>
            )}
          </div>
          {!isCollapsed && <Repeat className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
        </button>
      </div>
    </aside>
  );
}
