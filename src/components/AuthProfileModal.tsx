import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ShieldCheck,
  Store,
  UserCheck,
  Mail,
  KeyRound,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  LogIn
} from 'lucide-react';
import { UserProfile } from '../types';
import { avatarTraderVipImg } from '../assets/cardImages';

interface AuthProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: UserProfile;
  onSwitchProfile: (profile: UserProfile) => void;
  onSignInOrRegister: (
    name: string,
    email: string,
    role: 'trader' | 'merchant',
    storeName?: string
  ) => void;
  isLightMode?: boolean;
}

const PRESET_TRADER: UserProfile = {
  id: 'usr-bryan-trader',
  name: 'Bryan Wyatt',
  email: 'bryan.wyatt@rubby.exchange',
  avatar: avatarTraderVipImg,
  role: 'trader',
  kycTier: 'Tier 2',
  completedTrades: 84
};

const PRESET_MERCHANT: UserProfile = {
  id: 'usr-wyatt-merchant',
  name: 'Bryan Wyatt',
  email: 'desk@wyattliquidity.ng',
  avatar: avatarTraderVipImg,
  role: 'merchant',
  kycTier: 'Tier 3 Institutional',
  storeName: '@WyattLiquidity',
  merchantRating: 4.96,
  completedTrades: 412
};

export default function AuthProfileModal({
  isOpen,
  onClose,
  currentProfile,
  onSwitchProfile,
  onSignInOrRegister,
  isLightMode = false
}: AuthProfileModalProps) {
  const [activeTab, setActiveTab] = useState<'switch' | 'auth'>('switch');

  // Auth OTP Flow State
  const [authStep, setAuthStep] = useState<'form' | 'otp'>('form');
  const [fullName, setFullName] = useState('Chinedu Okafor');
  const [email, setEmail] = useState('chinedu@otcdesk.ng');
  const [selectedRole, setSelectedRole] = useState<'trader' | 'merchant'>('trader');
  const [storeName, setStoreName] = useState('@OkaforDigital');
  const [otpCode, setOtpCode] = useState('482910');

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes('@')) return;
    setAuthStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.trim().length < 4) return;
    onSignInOrRegister(
      fullName.trim(),
      email.trim(),
      selectedRole,
      selectedRole === 'merchant' ? storeName.trim() || '@MerchantDesk' : undefined
    );
    setAuthStep('form');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 14 }}
          className={`w-full max-w-lg rounded-3xl p-6 border shadow-2xl max-h-[90vh] overflow-y-auto ${
            isLightMode ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#0B0E1B] border-white/10 text-white'
          }`}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/5 mb-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rose-500" />
              <h3 className="text-sm font-black tracking-tight">Workspace Role & Account Access</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-rose-500 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mode Tabs */}
          <div
            className={`grid grid-cols-2 p-1 rounded-2xl border mb-5 ${
              isLightMode ? 'bg-slate-100 border-slate-200' : 'bg-white/5 border-white/10'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveTab('switch')}
              className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === 'switch' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-400'
              }`}
            >
              Quick Role Switcher
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('auth')}
              className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === 'auth' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-400'
              }`}
            >
              Sign In / Create Account
            </button>
          </div>

          {activeTab === 'switch' ? (
            <div className="space-y-3">
              <p className="text-xs text-slate-400 leading-relaxed">
                Switch between <strong>Retail VIP Trader</strong> (buy marketplace deals & liquidate cards) and <strong>Verified Merchant Storefront</strong> (publish listings & deliver escrow credentials).
              </p>

              {/* Trader Card */}
              <button
                type="button"
                onClick={() => {
                  onSwitchProfile(PRESET_TRADER);
                  onClose();
                }}
                className={`w-full p-4 rounded-2xl border text-left transition flex items-start justify-between gap-3 cursor-pointer ${
                  currentProfile.role === 'trader' && currentProfile.id === PRESET_TRADER.id
                    ? 'border-rose-500 bg-rose-500/10'
                    : isLightMode
                      ? 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-500 flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">Retail VIP Trader</span>
                      <span className="text-[10px] font-mono text-emerald-500 font-bold">Tier 2 KYC</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Bryan Wyatt · Instant card liquidation, marketplace escrow purchases & utility automation.
                    </p>
                  </div>
                </div>
                {currentProfile.role === 'trader' && (
                  <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </button>

              {/* Merchant Card */}
              <button
                type="button"
                onClick={() => {
                  onSwitchProfile(PRESET_MERCHANT);
                  onClose();
                }}
                className={`w-full p-4 rounded-2xl border text-left transition flex items-start justify-between gap-3 cursor-pointer ${
                  currentProfile.role === 'merchant'
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : isLightMode
                      ? 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">Verified Merchant Storefront</span>
                      <span className="text-[10px] font-mono text-amber-500 font-bold">@WyattLiquidity · 4.96★</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Tier 3 Institutional · Unlocks publishing gift cards, virtual numbers & eSIMs to Marketplace and seller-side escrow fulfillment.
                    </p>
                  </div>
                </div>
                {currentProfile.role === 'merchant' && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                )}
              </button>
            </div>
          ) : authStep === 'form' ? (
            <form onSubmit={handleSendOtp} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold mb-1">Full Legal Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border focus:outline-hidden focus:border-rose-500 ${
                    isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                  }`}
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border focus:outline-hidden focus:border-rose-500 ${
                      isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Workspace Account Role</label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedRole('trader')}
                    className={`p-3 rounded-xl border text-left cursor-pointer ${
                      selectedRole === 'trader'
                        ? 'border-rose-500 bg-rose-500/10 font-bold'
                        : 'border-slate-200 dark:border-white/10'
                    }`}
                  >
                    <span className="block">Retail Trader</span>
                    <span className="text-[10px] text-slate-400">Buy & liquidate assets</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRole('merchant')}
                    className={`p-3 rounded-xl border text-left cursor-pointer ${
                      selectedRole === 'merchant'
                        ? 'border-emerald-500 bg-emerald-500/10 font-bold'
                        : 'border-slate-200 dark:border-white/10'
                    }`}
                  >
                    <span className="block">Verified Merchant</span>
                    <span className="text-[10px] text-slate-400">List & sell digital inventory</span>
                  </button>
                </div>
              </div>

              {selectedRole === 'merchant' && (
                <div>
                  <label className="block font-bold mb-1">Merchant Store Handle</label>
                  <input
                    type="text"
                    value={storeName}
                    onChange={e => setStoreName(e.target.value)}
                    placeholder="@YourStore"
                    className={`w-full px-3.5 py-2.5 rounded-xl border font-mono ${
                      isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                    }`}
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-rose-600/25 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Continue with 6-Digit Email OTP</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  A verification OTP has been dispatched to <strong>{email}</strong> (demo code pre-filled for instant verification).
                </span>
              </div>

              <div>
                <label className="block font-bold mb-1">Enter 6-Digit OTP</label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otpCode}
                    onChange={e => setOtpCode(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border font-mono text-base tracking-[0.4em] font-black ${
                      isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                    }`}
                  />
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setAuthStep('form')}
                  className={`flex-1 py-2.5 rounded-xl font-bold cursor-pointer ${
                    isLightMode ? 'bg-slate-100 text-slate-700' : 'bg-white/10 text-slate-200'
                  }`}
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
                >
                  Verify & Activate Profile
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
