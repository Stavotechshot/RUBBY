import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Eye, EyeOff, RotateCw, Lock } from 'lucide-react';
import { RubbyVectorMark } from './RubbyLogo';

export type BankCardTier = 'obsidian_mc' | 'imperial_visa' | 'heritage_verve';

export interface BankCardTierConfig {
  id: BankCardTier;
  name: string;
  subtitle: string;
  network: 'mastercard' | 'visa' | 'verve';
  currencyCode: 'USD' | 'NGN';
  currencySymbol: '$' | '₦';
  binPrefix: string;
  last4: string;
  maskedDigits: string;
  fullNumber: string;
  expiry: string;
  cvv: string;
  issuerText: string;
  cardBgClass: string;
  accentColor: string;
  chipTone: 'gold' | 'platinum';
  textTone: 'light';
}

export const RUBBY_BANK_CARD_TIERS: Record<BankCardTier, BankCardTierConfig> = {
  obsidian_mc: {
    id: 'obsidian_mc',
    name: 'Rubby Obsidian World',
    subtitle: 'Global USD Metal Debit',
    network: 'mastercard',
    currencyCode: 'USD',
    currencySymbol: '$',
    binPrefix: '5399',
    last4: '4892',
    maskedDigits: '5399  ••••  ••••  4892',
    fullNumber: '5399 4182 9012 4892',
    expiry: '09/28',
    cvv: '481',
    issuerText: 'Issued by Rubby Technologies · Global Mastercard Principal Member',
    cardBgClass:
      'bg-[radial-gradient(circle_at_22%_18%,#2b1724_0%,#11131d_48%,#07080d_100%)] border-amber-400/35',
    accentColor: '#FDE68A',
    chipTone: 'gold',
    textTone: 'light',
  },
  imperial_visa: {
    id: 'imperial_visa',
    name: 'Rubby Imperial Ruby',
    subtitle: 'Zero-FX Platinum Visa',
    network: 'visa',
    currencyCode: 'USD',
    currencySymbol: '$',
    binPrefix: '4532',
    last4: '9104',
    maskedDigits: '4532  ••••  ••••  9104',
    fullNumber: '4532 7610 3389 9104',
    expiry: '11/29',
    cvv: '739',
    issuerText: 'Issued by Rubby Capital Desk · Licensed International Visa Debit',
    cardBgClass:
      'bg-[radial-gradient(circle_at_80%_15%,#be123c_0%,#700b2a_48%,#1a060e_100%)] border-rose-300/35',
    accentColor: '#FFE4E6',
    chipTone: 'platinum',
    textTone: 'light',
  },
  heritage_verve: {
    id: 'heritage_verve',
    name: 'Rubby Naira Premier',
    subtitle: 'Instant NUBAN Linked Debit',
    network: 'verve',
    currencyCode: 'NGN',
    currencySymbol: '₦',
    binPrefix: '5061',
    last4: '7720',
    maskedDigits: '5061  ••••  ••••  7720',
    fullNumber: '5061 2904 8815 7720',
    expiry: '06/28',
    cvv: '615',
    issuerText: 'Providus Bank NIP / Interswitch Rail · CBN Regulated Settlement',
    cardBgClass:
      'bg-[radial-gradient(circle_at_20%_20%,#1e293b_0%,#0f172a_52%,#040711_100%)] border-emerald-400/30',
    accentColor: '#A7F3D0',
    chipTone: 'gold',
    textTone: 'light',
  },
};

interface RealtimeBankCardProps {
  tier?: BankCardTier;
  cardholderName: string;
  balanceAmount: number;
  isFrozen?: boolean;
  showFullPan?: boolean;
  onTogglePan?: () => void;
  showCvv?: boolean;
  onToggleCvv?: () => void;
  isFlipped?: boolean;
  onToggleFlip?: () => void;
  compact?: boolean;
  className?: string;
}

function EmvChipSvg({ tone = 'gold' }: { tone?: 'gold' | 'platinum' }) {
  const fillGrad = tone === 'gold' ? ['#FDE68A', '#D97706', '#FEF3C7'] : ['#F1F5F9', '#94A3B8', '#E2E8F0'];
  const strokeColor = tone === 'gold' ? '#78350F' : '#334155';

  return (
    <svg viewBox="0 0 48 36" className="w-10 h-7 sm:w-11 sm:h-8 drop-shadow-md" aria-hidden="true">
      <defs>
        <linearGradient id={`chip-${tone}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={fillGrad[0]} />
          <stop offset="55%" stopColor={fillGrad[1]} />
          <stop offset="100%" stopColor={fillGrad[2]} />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="34" rx="6" fill={`url(#chip-${tone})`} stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
      <path d="M16 1v34M32 1v34M1 12h15M1 24h15M32 12h15M32 24h15M16 18h16" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1.2" fill="none" />
      <rect x="18" y="12" width="12" height="12" rx="2" fill="none" stroke={strokeColor} strokeOpacity="0.4" strokeWidth="1.1" />
    </svg>
  );
}

function ContactlessSvg() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-white/75" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M8.5 14.5A4 4 0 0 0 8.5 9.5" />
      <path d="M11.5 17A7.5 7.5 0 0 0 11.5 7" />
      <path d="M14.5 19.5A11 11 0 0 0 14.5 4.5" />
    </svg>
  );
}

function NetworkMark({ network }: { network: 'mastercard' | 'visa' | 'verve' }) {
  if (network === 'mastercard') {
    return (
      <div className="flex flex-col items-end">
        <div className="flex items-center -space-x-2.5">
          <span className="w-6 h-6 rounded-full bg-[#EB001B]/95 inline-block shadow-sm" />
          <span className="w-6 h-6 rounded-full bg-[#F79E1B]/90 inline-block shadow-sm" />
        </div>
        <span className="text-[8px] font-sans font-bold tracking-wider text-white/80 mt-0.5 lowercase">
          mastercard
        </span>
      </div>
    );
  }
  if (network === 'visa') {
    return (
      <div className="flex flex-col items-end">
        <span className="text-lg font-black italic tracking-tighter text-white drop-shadow-sm leading-none">
          VISA
        </span>
        <span className="text-[8px] font-mono uppercase tracking-widest text-rose-200/80 mt-0.5">
          Platinum
        </span>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-end">
      <div className="flex items-center gap-1">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
        <span className="text-sm font-black tracking-tight text-white leading-none">Verve</span>
      </div>
      <span className="text-[8px] font-mono uppercase tracking-widest text-emerald-300/80 mt-0.5">
        Naira Debit
      </span>
    </div>
  );
}

export default function RealtimeBankCard({
  tier = 'obsidian_mc',
  cardholderName,
  balanceAmount,
  isFrozen = false,
  showFullPan = false,
  onTogglePan,
  showCvv = false,
  onToggleCvv,
  isFlipped: controlledFlipped,
  onToggleFlip,
  compact = false,
  className = '',
}: RealtimeBankCardProps) {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const [copiedPan, setCopiedPan] = useState(false);

  const isFlipped = controlledFlipped !== undefined ? controlledFlipped : internalFlipped;
  const toggleFlip = () => {
    if (onToggleFlip) onToggleFlip();
    else setInternalFlipped((p) => !p);
  };

  const config = RUBBY_BANK_CARD_TIERS[tier];

  const handleCopyPan = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(config.fullNumber);
    setCopiedPan(true);
    setTimeout(() => setCopiedPan(false), 1800);
  };

  return (
    <div className={`w-full select-none ${compact ? 'max-w-xs' : 'max-w-md'} ${className}`}>
      <div
        className={`relative w-full aspect-[1.586/1] transition-all duration-300 ${
          isFrozen ? 'opacity-65 grayscale-[60%]' : ''
        }`}
        style={{ perspective: '1200px' }}
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* CARD FRONT */}
          <div
            onClick={toggleFlip}
            className={`absolute inset-0 rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden cursor-pointer ${config.cardBgClass}`}
            style={{ backfaceVisibility: 'hidden' }}
          >
            {/* Subtle brushed metallic radial sheen & architectural guilloché arcs */}
            <svg
              viewBox="0 0 400 250"
              className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <circle cx="330" cy="40" r="140" stroke={config.accentColor} strokeWidth="0.6" fill="none" />
              <circle cx="330" cy="40" r="175" stroke={config.accentColor} strokeWidth="0.4" fill="none" />
              <circle cx="330" cy="40" r="210" stroke={config.accentColor} strokeWidth="0.3" fill="none" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12] pointer-events-none" />

            <div className={`relative z-10 h-full flex flex-col justify-between ${compact ? 'p-4' : 'p-5 sm:p-6'}`}>
              {/* Top Row: Rubby Bank Emblem + Live Balance */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className={`${compact ? 'w-7 h-7' : 'w-8 h-8 sm:w-9 sm:h-9'} shrink-0`}>
                    <RubbyVectorMark className="w-full h-full" />
                  </div>
                  <div className="leading-none">
                    <span className="text-xs sm:text-sm font-black tracking-[0.18em] text-white block">
                      RUBBY
                    </span>
                    <span className="text-[9px] font-mono tracking-wider text-white/60 block mt-0.5">
                      {config.subtitle}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-white/55 block">
                    {isFrozen ? 'Card Frozen' : 'Available'}
                  </span>
                  <span
                    className={`font-mono font-black tracking-tight tabular-nums ${
                      compact ? 'text-sm' : 'text-base sm:text-lg'
                    }`}
                    style={{ color: config.accentColor }}
                  >
                    {config.currencySymbol}
                    {balanceAmount.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>

              {/* Middle Row: EMV Chip + Contactless + Status */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <EmvChipSvg tone={config.chipTone} />
                  <ContactlessSvg />
                </div>

                {isFrozen && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-600/90 text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                    <Lock className="w-3 h-3" />
                    Frozen
                  </span>
                )}
              </div>

              {/* Bottom Row: Card Number, Cardholder, Expiry, Network */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono font-bold tracking-[0.16em] text-white tabular-nums drop-shadow-sm ${
                      compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
                    }`}
                  >
                    {showFullPan ? config.fullNumber : config.maskedDigits}
                  </span>

                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    {onTogglePan && (
                      <button
                        type="button"
                        onClick={onTogglePan}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition cursor-pointer"
                        title={showFullPan ? 'Mask card number' : 'Reveal card number'}
                      >
                        {showFullPan ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyPan}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition cursor-pointer"
                      title="Copy card number"
                    >
                      {copiedPan ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <div className="flex items-end gap-5 min-w-0">
                    <div className="min-w-0">
                      <span className="text-[8px] font-mono uppercase tracking-wider text-white/50 block">
                        Cardholder
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wider text-white uppercase truncate block max-w-[145px]">
                        {cardholderName || 'BRYAN WYATT'}
                      </span>
                    </div>
                    <div className="shrink-0">
                      <span className="text-[8px] font-mono uppercase tracking-wider text-white/50 block">
                        Valid Thru
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono font-bold text-white tabular-nums">
                        {config.expiry}
                      </span>
                    </div>
                  </div>

                  <NetworkMark network={config.network} />
                </div>
              </div>
            </div>
          </div>

          {/* CARD BACK (Magnetic Stripe, Signature Panel, Live CVV) */}
          <div
            onClick={toggleFlip}
            className={`absolute inset-0 rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden cursor-pointer flex flex-col justify-between ${config.cardBgClass}`}
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="pt-4 sm:pt-5">
              {/* High-coercivity dark magnetic stripe */}
              <div className="w-full h-9 sm:h-11 bg-[#030306] border-y border-white/10" />
            </div>

            <div className={`px-5 sm:px-6 space-y-3 ${compact ? 'py-2' : 'py-3'}`}>
              {/* Authorized Signature & CVV Strip */}
              <div className="flex items-center gap-2">
                <div className="flex-1 h-9 rounded-md bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 px-3 flex items-center justify-between overflow-hidden">
                  <span className="text-[11px] font-serif italic text-slate-700 truncate">
                    {cardholderName || 'Bryan Wyatt'}
                  </span>
                  <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">
                    Authorized Signature
                  </span>
                </div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="h-9 px-3 rounded-md bg-white text-slate-950 font-mono font-black text-xs flex items-center gap-1.5 shrink-0 border border-slate-300"
                >
                  <span className="text-[9px] text-slate-500 font-semibold">CVV</span>
                  <span className="tabular-nums">{showCvv ? config.cvv : '•••'}</span>
                  {onToggleCvv && (
                    <button
                      type="button"
                      onClick={onToggleCvv}
                      className="text-slate-500 hover:text-rose-600 cursor-pointer ml-0.5"
                      title={showCvv ? 'Hide CVV' : 'Reveal CVV'}
                    >
                      {showCvv ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                {/* Holographic security emblem */}
                <div className="w-11 h-7 rounded-md bg-gradient-to-br from-rose-300/40 via-amber-200/40 to-emerald-300/40 border border-white/25 flex items-center justify-center shrink-0">
                  <RubbyVectorMark className="w-5 h-5" />
                </div>

                <p className="text-[9px] text-white/60 leading-snug font-sans">
                  {config.issuerText}. 24/7 Concierge: support@rubby.exchange
                </p>
              </div>
            </div>

            <div className="px-5 sm:px-6 pb-3 flex items-center justify-between text-[9px] font-mono text-white/50 border-t border-white/10 pt-2">
              <span>3D Secure 2.0 Protected</span>
              <span className="inline-flex items-center gap-1 text-white/75">
                <RotateCw className="w-2.5 h-2.5" />
                Click card to flip
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
