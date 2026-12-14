import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Eye, EyeOff, RotateCw } from 'lucide-react';
import BrandLogo from './BrandLogo';

export interface AuthenticGiftCardSpec {
  id: string;
  brandName: string;
  cardSubtitle: string;
  category: 'Gaming' | 'Digital' | 'Retail' | 'Prepaid';
  region: string;
  flag: string;
  denominations: number[];
  defaultDenomination: number;
  ngnRate: number;
  ghsRate: number;
  physicalBonusNGN: number;
  pinSample: string;
  serialNumber: string;
  description: string;
  hasPegHole?: boolean;
  isVisaPrepaid?: boolean;
  redemptionDomain: string;
}

export const AUTHENTIC_GIFT_CARD_SPECS: AuthenticGiftCardSpec[] = [
  {
    id: 'apple',
    brandName: 'Apple Gift Card',
    cardSubtitle: 'App Store · iTunes · Hardware · iCloud+',
    category: 'Digital',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [25, 50, 100, 200, 500],
    defaultDenomination: 100,
    ngnRate: 885,
    ghsRate: 12.8,
    physicalBonusNGN: 15,
    pinSample: 'X79Q 4812 9043 8129',
    serialNumber: '6014 9182 0482 1923',
    description:
      'Official US Apple Store & iTunes gift card. Valid for App Store apps, Apple hardware, subscriptions, and iCloud storage.',
    redemptionDomain: 'apple.com/redeem',
  },
  {
    id: 'steam',
    brandName: 'Steam Wallet',
    cardSubtitle: 'PC Gaming · Valve Store · Digital Keys',
    category: 'Gaming',
    region: 'Global / USA',
    flag: '🇺🇸',
    denominations: [20, 50, 100, 200],
    defaultDenomination: 100,
    ngnRate: 890,
    ghsRate: 13.5,
    physicalBonusNGN: 20,
    pinSample: 'STM9-4820-KLP2-9184',
    serialNumber: '4091 8294 0192 4819',
    description:
      'Authentic Valve Steam Wallet retail voucher card. Highest liquidity and weekend physical card bonus payout.',
    hasPegHole: true,
    redemptionDomain: 'store.steampowered.com/account/redeemwalletcode',
  },
  {
    id: 'razer',
    brandName: 'Razer Gold',
    cardSubtitle: 'Unified Gaming Credits · Pin Voucher',
    category: 'Gaming',
    region: 'Global / USA',
    flag: '🇺🇸',
    denominations: [10, 25, 50, 100, 250],
    defaultDenomination: 100,
    ngnRate: 890,
    ghsRate: 14.1,
    physicalBonusNGN: 15,
    pinSample: 'RZRG-9182-4019-4810',
    serialNumber: '9182 4019 4810 5928',
    description:
      'Official Razer Gold PIN card in matte carbon finish with signature emerald-acid triple crest. Instant settlement.',
    hasPegHole: true,
    redemptionDomain: 'gold.razer.com',
  },
  {
    id: 'vanilla',
    brandName: 'Vanilla Visa',
    cardSubtitle: 'Prepaid Debit Gift Card · 4000 / 4118 BIN',
    category: 'Prepaid',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [50, 100, 200, 500],
    defaultDenomination: 200,
    ngnRate: 865,
    ghsRate: 12.2,
    physicalBonusNGN: 25,
    pinSample: '4123 4567 8901 2345',
    serialNumber: '5019 4819 2841 0192',
    description:
      'Authentic silver metallic Vanilla Visa Gift Card with embossed EMV pads and hologram. Physical receipt uploads earn bonus rates.',
    isVisaPrepaid: true,
    redemptionDomain: 'balance.vanillagift.com',
  },
  {
    id: 'amazon',
    brandName: 'Amazon Gift Card',
    cardSubtitle: 'Amazon.com · Prime · Electronics',
    category: 'Retail',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [25, 50, 100, 250, 500],
    defaultDenomination: 100,
    ngnRate: 880,
    ghsRate: 11.7,
    physicalBonusNGN: 15,
    pinSample: 'AQ91-8401-9284-KL91',
    serialNumber: '7606 5678 2000 3019',
    description:
      'Matte obsidian Amazon US retail card with signature amber smile arrow. Cash-receipt physical cards settle at top tier.',
    redemptionDomain: 'amazon.com/gc/redeem',
  },
  {
    id: 'googleplay',
    brandName: 'Google Play',
    cardSubtitle: 'Apps · Games · Movies · YouTube',
    category: 'Digital',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [15, 25, 50, 100, 200],
    defaultDenomination: 50,
    ngnRate: 860,
    ghsRate: 12.6,
    physicalBonusNGN: 10,
    pinSample: 'GPLY-9481-2048-9182',
    serialNumber: '3019 4810 5928 4019',
    description:
      'Official US Google Play store gift card with clean retail prism triangle. Fast digital or scratched physical payout.',
    hasPegHole: true,
    redemptionDomain: 'play.google.com/redeem',
  },
  {
    id: 'playstation',
    brandName: 'PlayStation Store',
    cardSubtitle: 'PS5 · PS4 · PlayStation Plus',
    category: 'Gaming',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [10, 25, 50, 100],
    defaultDenomination: 100,
    ngnRate: 810,
    ghsRate: 12.0,
    physicalBonusNGN: 15,
    pinSample: 'PSN4-9910-KL38-7210',
    serialNumber: '8821 0492 1184 5502',
    description:
      'Official Sony PlayStation Store digital & retail card. Redeemable for PS5 titles, add-ons, and PS Plus memberships.',
    hasPegHole: true,
    redemptionDomain: 'playstation.com/redeem',
  },
  {
    id: 'xbox',
    brandName: 'Xbox Gift Card',
    cardSubtitle: 'Xbox Series X|S · Game Pass Ultimate',
    category: 'Gaming',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [15, 25, 50, 100],
    defaultDenomination: 100,
    ngnRate: 800,
    ghsRate: 11.9,
    physicalBonusNGN: 15,
    pinSample: 'XBX7-2219-MNP4-6620',
    serialNumber: '5510 3829 4410 9204',
    description:
      'Official Microsoft Xbox retail voucher in signature Xbox forest green. Accepted for Xbox console games and PC Game Pass.',
    hasPegHole: true,
    redemptionDomain: 'redeem.microsoft.com',
  },
  {
    id: 'nintendo',
    brandName: 'Nintendo eShop',
    cardSubtitle: 'Nintendo Switch · Digital Downloads',
    category: 'Gaming',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [20, 35, 50, 100],
    defaultDenomination: 50,
    ngnRate: 835,
    ghsRate: 12.7,
    physicalBonusNGN: 15,
    pinSample: 'E09K-4812-L904-1129',
    serialNumber: '7741 9023 4182 6610',
    description:
      'Official Nintendo eShop prepaid card in signature crimson red. Valid for Nintendo Switch titles and Switch Online.',
    hasPegHole: true,
    redemptionDomain: 'ec.nintendo.com/redeem',
  },
  {
    id: 'walmart',
    brandName: 'Walmart Gift Card',
    cardSubtitle: 'Walmart.com · In-Store & Sam’s Club',
    category: 'Retail',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [25, 50, 100, 250, 500],
    defaultDenomination: 100,
    ngnRate: 795,
    ghsRate: 11.8,
    physicalBonusNGN: 15,
    pinSample: 'WMT9-1840-6621-4409',
    serialNumber: '6111 4920 8812 3301',
    description:
      'Official Walmart Supercenter blue & spark yellow card. Both physical 16-digit+PIN cards and digital claims verified instantly.',
    redemptionDomain: 'walmart.com/account/giftcards',
  },
  {
    id: 'sephora',
    brandName: 'Sephora Gift Card',
    cardSubtitle: 'Beauty · Fragrance · Skincare Retail',
    category: 'Retail',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [50, 100, 200, 500],
    defaultDenomination: 100,
    ngnRate: 840,
    ghsRate: 12.9,
    physicalBonusNGN: 20,
    pinSample: 'SPH8-9021-4410-8120',
    serialNumber: '6008 4921 7740 1982',
    description:
      'High-demand Sephora US card with iconic monochrome striping. 16-digit card number + 8-digit PIN checks complete in minutes.',
    redemptionDomain: 'sephora.com/gift-cards',
  },
  {
    id: 'ebay',
    brandName: 'eBay Gift Card',
    cardSubtitle: 'Global Marketplace · Electronics & Collectibles',
    category: 'Retail',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [25, 50, 100, 200],
    defaultDenomination: 100,
    ngnRate: 790,
    ghsRate: 11.4,
    physicalBonusNGN: 15,
    pinSample: 'EBY4-7712-9014-3382',
    serialNumber: '5209 1842 3309 8172',
    description:
      'Official 13-digit eBay US gift card. High conversion liquidity for electronics and wholesale merchandise.',
    redemptionDomain: 'ebay.com/giftcards',
  },
  {
    id: 'nike',
    brandName: 'Nike Gift Card',
    cardSubtitle: 'Nike.com · SNKRS · Jordan Retail',
    category: 'Retail',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [50, 100, 250, 500],
    defaultDenomination: 100,
    ngnRate: 810,
    ghsRate: 11.9,
    physicalBonusNGN: 15,
    pinSample: 'NKE2-8840-5192-6048',
    serialNumber: '6060 9182 4401 7723',
    description:
      'Official matte crimson & black Nike Swoosh gift card. Valid across Nike.com, SNKRS app, and flagship retail stores.',
    redemptionDomain: 'nike.com/gift-cards',
  },
  {
    id: 'nordstrom',
    brandName: 'Nordstrom Card',
    cardSubtitle: 'Luxury Department Store · Rack',
    category: 'Retail',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [50, 100, 200, 500],
    defaultDenomination: 200,
    ngnRate: 815,
    ghsRate: 12.1,
    physicalBonusNGN: 20,
    pinSample: 'NRD6-4410-9283-1047',
    serialNumber: '6032 8190 4412 5091',
    description:
      'Official Nordstrom luxury retail card. High-denomination vouchers ($100–$500) enjoy priority institutional matching.',
    redemptionDomain: 'nordstrom.com/gift-cards',
  },
  {
    id: 'target',
    brandName: 'Target GiftCard',
    cardSubtitle: 'Target.com · Bullseye Retail',
    category: 'Retail',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [25, 50, 100, 250],
    defaultDenomination: 100,
    ngnRate: 805,
    ghsRate: 12.0,
    physicalBonusNGN: 15,
    pinSample: 'TGT5-7741-2901-8840',
    serialNumber: '0490 8821 3019 4412',
    description:
      'Authentic Target red-and-white Bullseye card with 15-digit card number & 8-digit access code.',
    hasPegHole: true,
    redemptionDomain: 'target.com/giftcards',
  },
  {
    id: 'starbucks',
    brandName: 'Starbucks Card',
    cardSubtitle: 'Starbucks Stores & Mobile App',
    category: 'Retail',
    region: 'United States',
    flag: '🇺🇸',
    denominations: [15, 25, 50, 100],
    defaultDenomination: 50,
    ngnRate: 710,
    ghsRate: 10.2,
    physicalBonusNGN: 10,
    pinSample: 'SBX3-6612-8490-2214',
    serialNumber: '6194 0021 8842 7710',
    description:
      'Official Starbucks Reserve emerald-green gift card. Quick digital PIN redemption for beverages and retail.',
    redemptionDomain: 'starbucks.com/gift',
  },
];

interface RealtimeGiftCardProps {
  card: AuthenticGiftCardSpec;
  denomination?: number;
  liveRateText?: string;
  isFlipped?: boolean;
  onToggleFlip?: () => void;
  compact?: boolean;
  className?: string;
}

/**
 * Die-cut retail euro-slot peg hole cutout with inner bevel shadow
 */
function RetailPegHole({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`absolute top-2.5 left-1/2 -translate-x-1/2 w-10 h-2.5 rounded-full pointer-events-none shadow-inner ${
        dark
          ? 'bg-[#090B12] border border-white/20'
          : 'bg-slate-200 border border-slate-400/50'
      }`}
    />
  );
}

/**
 * Renders the authentic physical card artwork & structure tailored specifically to each brand.
 * Zero SaaS dashboard pills or fake UI boxes—strictly physical card geometry & retail typography.
 */
function renderPhysicalCardFront(
  card: AuthenticGiftCardSpec,
  amount: number,
  compact: boolean
) {
  switch (card.id) {
    // 1. APPLE GIFT CARD — Crisp satin white stock with vibrant prismatic rainbow aura + centered metallic Apple
    case 'apple':
      return (
        <div className="relative w-full h-full bg-[#FAFAFC] text-[#1D1D1F] overflow-hidden">
          {/* Iconic Apple Gift Card multi-color watercolor geometric aura behind logo */}
          <svg
            viewBox="0 0 400 250"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="apple-aura-pink" cx="42%" cy="48%" r="28%">
                <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.88" />
                <stop offset="65%" stopColor="#FF2D55" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FF2D55" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="apple-aura-blue" cx="59%" cy="45%" r="27%">
                <stop offset="0%" stopColor="#007AFF" stopOpacity="0.85" />
                <stop offset="65%" stopColor="#5AC8FA" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#5AC8FA" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="apple-aura-gold" cx="50%" cy="62%" r="28%">
                <stop offset="0%" stopColor="#FFCC00" stopOpacity="0.88" />
                <stop offset="65%" stopColor="#FF9500" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#FF9500" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="apple-aura-mint" cx="48%" cy="35%" r="24%">
                <stop offset="0%" stopColor="#34C759" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#34C759" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="170" cy="122" r="95" fill="url(#apple-aura-pink)" />
            <circle cx="236" cy="115" r="90" fill="url(#apple-aura-blue)" />
            <circle cx="200" cy="154" r="92" fill="url(#apple-aura-gold)" />
            <circle cx="194" cy="86" r="74" fill="url(#apple-aura-mint)" />
          </svg>

          {/* Subtle clean corner price mark (exact physical style) */}
          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <span
                className={`font-sans font-semibold tracking-tight text-slate-500 ${
                  compact ? 'text-[9px]' : 'text-[11px]'
                }`}
              >
                Apple Gift Card
              </span>
              <span
                className={`font-sans font-semibold tracking-tight text-[#1D1D1F] tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            {/* Crisp white centered bitten Apple sticker */}
            <div className="my-auto flex items-center justify-center">
              <div className="drop-shadow-[0_4px_12px_rgba(0,0,0,0.18)] text-white">
                <BrandLogo
                  brandId="apple"
                  className={compact ? 'w-11 h-11' : 'w-20 h-20'}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[#86868B]">
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-medium tracking-wide'}>
                App Store · iTunes · Store
              </span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>USD</span>
            </div>
          </div>
        </div>
      );

    // 2. STEAM WALLET — Deep Valve navy steel plate, peg slot, diagonal brushed light blue sash & giant gear watermark
    case 'steam':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#1b2838] via-[#131d29] to-[#0a0f16] text-white overflow-hidden">
          {!compact && <RetailPegHole dark />}
          {/* Diagonal Steam blue retail sash along bottom */}
          <div
            className="absolute -bottom-8 -left-10 w-[140%] h-20 bg-gradient-to-r from-[#1f4e78] via-[#2a6f9e] to-[#66c0f4]/80 -rotate-3 pointer-events-none"
          />
          {/* Oversized embossed Steam piston watermark */}
          <div className="absolute -right-6 -bottom-4 opacity-15 text-[#66c0f4] pointer-events-none">
            <BrandLogo brandId="steam" className={compact ? 'w-24 h-24' : 'w-44 h-44'} />
          </div>

          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <BrandLogo
                  brandId="steam"
                  className={`${compact ? 'w-5 h-5' : 'w-7 h-7'} text-white`}
                />
                <div className="leading-none">
                  <span
                    className={`font-sans font-black tracking-[0.16em] uppercase block ${
                      compact ? 'text-[10px]' : 'text-sm'
                    }`}
                  >
                    STEAM
                  </span>
                  {!compact && (
                    <span className="text-[9px] font-mono tracking-[0.22em] text-[#66c0f4] uppercase block mt-0.5">
                      GIFT CARD
                    </span>
                  )}
                </div>
              </div>

              <div className="bg-[#66c0f4] text-[#09121d] px-2.5 py-0.5 rounded-sm font-mono font-black tabular-nums shadow-md">
                <span className={compact ? 'text-xs' : 'text-base'}>${amount}</span>
              </div>
            </div>

            <div className="my-auto">
              <p
                className={`font-sans font-bold uppercase tracking-wider text-white/95 ${
                  compact ? 'text-[9px]' : 'text-sm'
                }`}
              >
                Steam Wallet Code
              </p>
              {!compact && (
                <p className="text-[10px] text-sky-200/75 mt-0.5 max-w-[70%]">
                  Instant funds for PC games, software & hardware
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-white/90">
              <span
                className={`font-mono font-bold tracking-widest uppercase ${
                  compact ? 'text-[7px]' : 'text-[9px]'
                }`}
              >
                VALVE® DIGITAL WALLET
              </span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>USA / GLOBAL</span>
            </div>
          </div>
        </div>
      );

    // 3. RAZER GOLD — Matte carbon black with sharp acid-green laser line & brushed gold bottom plate
    case 'razer':
      return (
        <div className="relative w-full h-full bg-[#0A0B0C] text-white overflow-hidden">
          {!compact && <RetailPegHole dark />}
          {/* Carbon fiber subtle diagonal hatch */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, #1f2421 0px, #1f2421 2px, transparent 2px, transparent 6px)',
            }}
          />
          {/* Left glowing Razer green edge */}
          <div className="absolute inset-y-0 left-0 w-1.5 bg-[#44D62C]" />
          {/* Brushed Gold bottom band */}
          <div className="absolute bottom-0 inset-x-0 h-7 sm:h-9 bg-gradient-to-r from-[#8A6623] via-[#E5BE67] to-[#9E782C]" />

          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <span
                className={`font-mono font-bold tracking-[0.2em] uppercase text-[#E5BE67] ${
                  compact ? 'text-[8px]' : 'text-[10px]'
                }`}
              >
                FOR GAMERS. BY GAMERS.
              </span>
              <span
                className={`font-mono font-black text-[#E5BE67] tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto flex items-center gap-3">
              <BrandLogo
                brandId="razer"
                className={compact ? 'w-9 h-9' : 'w-14 h-14'}
              />
              <div className="leading-none">
                <span
                  className={`font-sans font-black tracking-[0.14em] uppercase text-white block ${
                    compact ? 'text-sm' : 'text-xl'
                  }`}
                >
                  RAZER
                </span>
                <span
                  className={`font-sans font-black tracking-[0.24em] uppercase text-[#E5BE67] block mt-0.5 ${
                    compact ? 'text-[10px]' : 'text-sm'
                  }`}
                >
                  GOLD PIN
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-black font-mono font-extrabold">
              <span className={compact ? 'text-[7px]' : 'text-[9px] tracking-widest uppercase'}>
                GLOBAL DIGITAL CREDITS
              </span>
              <span className={compact ? 'text-[7px]' : 'text-[9px]'}>USD ${amount}</span>
            </div>
          </div>
        </div>
      );

    // 4. VANILLA VISA — Real pearl-silver & champagne Visa prepaid gift card with EMV pads & embossed PAN
    case 'vanilla':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#F8FAFC] via-[#E6E9EF] to-[#CBD5E1] text-[#1A1F71] overflow-hidden">
          {/* Flowing pearl-silver security wave */}
          <svg
            viewBox="0 0 400 250"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M-20 180 C 90 110, 210 215, 420 95 L 420 260 L -20 260 Z"
              fill="#1A1F71"
              fillOpacity="0.08"
            />
            <path
              d="M-20 140 C 120 75, 240 175, 420 55"
              stroke="#C9A227"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>

          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="leading-none">
                <span
                  className={`font-serif italic font-bold tracking-tight text-[#1A1F71] block ${
                    compact ? 'text-sm' : 'text-xl'
                  }`}
                >
                  Vanilla<sup className="text-[8px] not-italic">®</sup>
                </span>
                <span
                  className={`font-mono uppercase tracking-[0.22em] text-slate-600 block mt-0.5 ${
                    compact ? 'text-[6px]' : 'text-[8px]'
                  }`}
                >
                  PREPAID GIFT CARD
                </span>
              </div>

              <div className="px-2 py-0.5 rounded-sm bg-[#1A1F71] text-white font-mono font-bold tabular-nums">
                <span className={compact ? 'text-xs' : 'text-base'}>${amount}</span>
              </div>
            </div>

            {/* Realistic gold EMV pads & embossed card number */}
            <div className="space-y-1.5 my-auto">
              {!compact && (
                <div className="w-9 h-6 rounded-sm bg-gradient-to-br from-[#FDE68A] via-[#D97706] to-[#FEF3C7] border border-amber-800/30" />
              )}
              <p
                className={`font-mono font-bold tracking-[0.14em] text-slate-800 tabular-nums ${
                  compact ? 'text-[10px]' : 'text-sm'
                }`}
              >
                4118  0042  9104  8812
              </p>
            </div>

            <div className="flex items-end justify-between">
              <div className="leading-tight">
                <span
                  className={`font-mono uppercase tracking-wider text-slate-500 block ${
                    compact ? 'text-[6px]' : 'text-[8px]'
                  }`}
                >
                  VALID ONLY IN THE UNITED STATES
                </span>
                <span
                  className={`font-sans font-bold tracking-wider text-slate-800 uppercase ${
                    compact ? 'text-[8px]' : 'text-[10px]'
                  }`}
                >
                  A GIFT FOR YOU
                </span>
              </div>

              <div className="text-right leading-none">
                <span
                  className={`font-sans font-black italic tracking-tighter text-[#1A1F71] block ${
                    compact ? 'text-base' : 'text-2xl'
                  }`}
                >
                  VISA
                </span>
                <span
                  className={`font-mono uppercase tracking-widest text-slate-600 ${
                    compact ? 'text-[6px]' : 'text-[8px]'
                  }`}
                >
                  DEBIT
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    // 5. AMAZON — Matte obsidian black retail card with sweeping #FF9900 Smile arrow under lowercase amazon
    case 'amazon':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#1F2937] via-[#111827] to-[#080B10] text-white overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-[#FF9900]" />
          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <span
                className={`font-sans font-medium text-slate-300 lowercase ${
                  compact ? 'text-[9px]' : 'text-xs'
                }`}
              >
                gift card
              </span>
              <span
                className={`font-sans font-extrabold text-[#FF9900] tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            {/* Classic bold amazon + sweeping smile arrow */}
            <div className="my-auto flex flex-col items-center justify-center">
              <span
                className={`font-sans font-extrabold tracking-tight text-white leading-none ${
                  compact ? 'text-xl' : 'text-3xl'
                }`}
              >
                amazon
              </span>
              <svg
                viewBox="0 0 120 24"
                className={compact ? 'w-20 h-4 -mt-0.5' : 'w-32 h-6 -mt-1'}
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 6 C 42 20, 82 20, 106 8"
                  stroke="#FF9900"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path
                  d="M99 5 L109 8 L103 16"
                  stroke="#FF9900"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="flex items-center justify-between text-slate-400">
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>amazon.com</span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>US STORE</span>
            </div>
          </div>
        </div>
      );

    // 6. GOOGLE PLAY — Crisp retail white with colorful diagonal geometric light ribbons + iconic prism triangle
    case 'googleplay':
      return (
        <div className="relative w-full h-full bg-white text-[#202124] overflow-hidden">
          {!compact && <RetailPegHole />}
          {/* Subtle 4-color Google Play bottom-right prism facets */}
          <svg
            viewBox="0 0 400 250"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="270,250 400,150 400,250" fill="#00B0FF" fillOpacity="0.16" />
            <polygon points="185,250 325,180 400,250" fill="#00E676" fillOpacity="0.16" />
            <polygon points="325,180 400,90 400,195" fill="#FFD600" fillOpacity="0.18" />
          </svg>

          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <span
                className={`font-sans font-medium text-slate-400 ${
                  compact ? 'text-[8px]' : 'text-[10px]'
                }`}
              >
                Gift Card
              </span>
              <span
                className={`font-sans font-bold text-[#202124] tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto flex items-center justify-center gap-2.5">
              <BrandLogo
                brandId="googleplay"
                className={compact ? 'w-8 h-8' : 'w-12 h-12'}
              />
              <span
                className={`font-sans font-semibold tracking-tight text-[#5F6368] ${
                  compact ? 'text-sm' : 'text-2xl'
                }`}
              >
                Google Play
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-400">
              <span className={compact ? 'text-[7px]' : 'text-[9px]'}>
                Apps · Games · Movies · Books
              </span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>USD</span>
            </div>
          </div>
        </div>
      );

    // 7. PLAYSTATION STORE — Sony cobalt blue with subtle controller △ ○ × □ pattern & dark top header bar
    case 'playstation':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#00439C] via-[#003087] to-[#00194A] text-white overflow-hidden">
          {!compact && <RetailPegHole dark />}
          {/* Subtle PlayStation button symbol watermark */}
          <svg
            viewBox="0 0 400 250"
            className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
            aria-hidden="true"
          >
            <circle cx="70" cy="185" r="18" stroke="#FFFFFF" strokeWidth="4" fill="none" />
            <polygon points="325,155 346,195 304,195" stroke="#FFFFFF" strokeWidth="4" fill="none" />
            <rect x="270" y="65" width="28" height="28" stroke="#FFFFFF" strokeWidth="4" fill="none" />
            <path d="M55 70 L80 95 M80 70 L55 95" stroke="#FFFFFF" strokeWidth="4" />
          </svg>

          <div className="relative z-10 h-full flex flex-col justify-between">
            {/* Dark Sony top strip */}
            <div
              className={`bg-[#00194A]/90 border-b border-white/15 flex items-center justify-between ${
                compact ? 'px-3 py-1.5' : 'px-5 py-2.5'
              }`}
            >
              <span
                className={`font-sans font-bold tracking-tight ${
                  compact ? 'text-[9px]' : 'text-xs'
                }`}
              >
                PlayStation Store
              </span>
              <span
                className={`font-mono font-black tabular-nums ${
                  compact ? 'text-xs' : 'text-base'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto flex items-center justify-center">
              <div className="text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.4)]">
                <BrandLogo
                  brandId="playstation"
                  className={compact ? 'w-11 h-11' : 'w-20 h-20'}
                />
              </div>
            </div>

            <div
              className={`flex items-center justify-between text-sky-200/80 ${
                compact ? 'px-3 pb-2 text-[7px]' : 'px-5 pb-3.5 text-[9px]'
              }`}
            >
              <span className="font-mono uppercase tracking-widest">PS5 · PS4 · PS PLUS</span>
              <span className="font-mono">US WALLET</span>
            </div>
          </div>
        </div>
      );

    // 8. XBOX — Signature Xbox emerald green with dark faceted shards & crisp glowing sphere
    case 'xbox':
      return (
        <div className="relative w-full h-full bg-[#107C10] text-white overflow-hidden">
          {!compact && <RetailPegHole dark />}
          {/* Faceted dark emerald polygon geometry */}
          <svg
            viewBox="0 0 400 250"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="240,0 400,0 400,250 165,250" fill="#0B5E0B" />
            <polygon points="315,0 400,0 400,190 255,95" fill="#073F07" />
          </svg>

          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <span
                className={`font-sans font-bold uppercase tracking-[0.2em] text-emerald-100/80 ${
                  compact ? 'text-[7px]' : 'text-[9px]'
                }`}
              >
                GIFT CARD
              </span>
              <span
                className={`font-sans font-black tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto flex items-center gap-3">
              <div className="bg-white rounded-full p-1 shadow-lg">
                <BrandLogo
                  brandId="xbox"
                  className={compact ? 'w-7 h-7' : 'w-12 h-12'}
                />
              </div>
              <span
                className={`font-sans font-black tracking-[0.18em] uppercase ${
                  compact ? 'text-base' : 'text-2xl'
                }`}
              >
                XBOX
              </span>
            </div>

            <div className="flex items-center justify-between text-emerald-100/85">
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-medium'}>
                Games · Apps · Game Pass
              </span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>USA</span>
            </div>
          </div>
        </div>
      );

    // 9. NINTENDO ESHOP — Iconic Nintendo red upper canvas + crisp white lower retail band
    case 'nintendo':
      return (
        <div className="relative w-full h-full bg-[#E60012] text-white overflow-hidden">
          {!compact && <RetailPegHole dark />}
          {/* Crisp white lower band */}
          <div className="absolute bottom-0 inset-x-0 h-[30%] bg-white" />

          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="px-2 py-0.5 rounded-full border-2 border-white inline-flex items-center">
                <span
                  className={`font-sans font-black tracking-tight ${
                    compact ? 'text-[8px]' : 'text-[11px]'
                  }`}
                >
                  Nintendo
                </span>
              </div>
              <span
                className={`font-sans font-black tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto flex items-center gap-2.5">
              <div className="bg-white rounded-xl p-1.5 shadow-md">
                <BrandLogo
                  brandId="nintendo"
                  className={compact ? 'w-6 h-6' : 'w-9 h-9'}
                />
              </div>
              <span
                className={`font-sans font-extrabold tracking-tight ${
                  compact ? 'text-sm' : 'text-xl'
                }`}
              >
                Nintendo eShop
              </span>
            </div>

            <div className="flex items-center justify-between text-[#E60012] font-bold">
              <span className={compact ? 'text-[7px]' : 'text-[9px] uppercase tracking-wider'}>
                Nintendo Switch Digital
              </span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>USD</span>
            </div>
          </div>
        </div>
      );

    // 10. WALMART — Classic Walmart blue card with giant yellow spark burst & crisp white wordmark
    case 'walmart':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#0071CE] to-[#004C91] text-white overflow-hidden">
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-25 pointer-events-none">
            <BrandLogo brandId="walmart" className={compact ? 'w-28 h-28' : 'w-44 h-44'} />
          </div>

          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <span className={compact ? 'text-[8px] font-medium' : 'text-[10px] font-medium'}>
                Gift Card
              </span>
              <span
                className={`font-sans font-black text-[#FFC220] tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto flex items-center gap-2">
              <span
                className={`font-sans font-extrabold tracking-tight ${
                  compact ? 'text-lg' : 'text-3xl'
                }`}
              >
                Walmart
              </span>
              <BrandLogo
                brandId="walmart"
                className={compact ? 'w-6 h-6' : 'w-9 h-9'}
              />
            </div>

            <div className="flex items-center justify-between text-sky-100/85">
              <span className={compact ? 'text-[7px]' : 'text-[9px]'}>
                Save money. Live better.
              </span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>USA</span>
            </div>
          </div>
        </div>
      );

    // 11. SEPHORA — Iconic bold black-and-white vertical stripes with centered matte black plaque
    case 'sephora':
      return (
        <div className="relative w-full h-full bg-white text-white overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #09090B 0px, #09090B 14px, #FFFFFF 14px, #FFFFFF 28px)',
            }}
          />

          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex justify-end">
              <span
                className={`px-2 py-0.5 bg-black text-white font-mono font-bold tabular-nums border border-white/25 ${
                  compact ? 'text-[10px]' : 'text-sm'
                }`}
              >
                ${amount}
              </span>
            </div>

            {/* Centered Sephora black plaque */}
            <div className="my-auto mx-auto bg-black border border-white/20 px-4 py-2 text-center shadow-xl">
              <span
                className={`font-sans font-bold tracking-[0.34em] uppercase text-white block ${
                  compact ? 'text-[10px]' : 'text-base'
                }`}
              >
                SEPHORA
              </span>
            </div>

            <div className="flex justify-center">
              <span className="px-2 py-0.5 bg-black text-white/80 font-mono text-[8px] uppercase tracking-widest">
                Beauty Gift Card
              </span>
            </div>
          </div>
        </div>
      );

    // 12. EBAY — Glossy white card with crisp 4-color overlapping typography & bottom color ribbon
    case 'ebay':
      return (
        <div className="relative w-full h-full bg-white text-slate-900 overflow-hidden">
          {/* 4-color bottom bar */}
          <div className="absolute bottom-0 inset-x-0 h-2 grid grid-cols-4">
            <span className="bg-[#E53238]" />
            <span className="bg-[#0064D2]" />
            <span className="bg-[#F5AF02]" />
            <span className="bg-[#86B817]" />
          </div>

          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="text-[9px] font-medium text-slate-400 uppercase tracking-widest">
                Gift Card
              </span>
              <span
                className={`font-sans font-black text-slate-900 tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto flex items-center justify-center">
              <div
                className={`font-sans font-black tracking-tighter leading-none select-none ${
                  compact ? 'text-3xl' : 'text-5xl'
                }`}
              >
                <span className="text-[#E53238]">e</span>
                <span className="text-[#0064D2]">b</span>
                <span className="text-[#F5AF02]">a</span>
                <span className="text-[#86B817]">y</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-slate-400 pb-1">
              <span className={compact ? 'text-[7px]' : 'text-[9px]'}>ebay.com/giftcards</span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>USA</span>
            </div>
          </div>
        </div>
      );

    // 13. NIKE — Matte infrared shoebox red-orange with centered white Swoosh & minimal corner value
    case 'nike':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#EA3829] via-[#D82315] to-[#9E140B] text-white overflow-hidden">
          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <span
                className={`font-sans font-black italic tracking-wider uppercase text-white/90 ${
                  compact ? 'text-[8px]' : 'text-[10px]'
                }`}
              >
                JUST DO IT.
              </span>
              <span
                className={`font-sans font-black tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto flex items-center justify-center">
              <BrandLogo
                brandId="nike"
                className={compact ? 'w-14 h-14' : 'w-24 h-24'}
              />
            </div>

            <div className="flex items-center justify-between text-white/85">
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono uppercase tracking-widest'}>
                NIKE GIFT CARD
              </span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>US RETAIL</span>
            </div>
          </div>
        </div>
      );

    // 14. NORDSTROM — Warm luxury alabaster cardstock with hairline metallic border & tracked wordmark
    case 'nordstrom':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#F7F5F0] via-[#EFECE4] to-[#E2DDD2] text-[#1C1917] overflow-hidden">
          <div className="absolute inset-2.5 border border-[#B8A992]/45 rounded-xl pointer-events-none" />
          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-4' : 'p-6'
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="text-[8px] font-mono uppercase tracking-[0.22em] text-stone-500">
                GIFT CARD
              </span>
              <span
                className={`font-serif font-bold text-stone-900 tabular-nums ${
                  compact ? 'text-xs' : 'text-base'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto text-center">
              <span
                className={`font-serif font-semibold tracking-[0.34em] uppercase text-stone-900 block ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                NORDSTROM
              </span>
            </div>

            <div className="flex items-center justify-between text-stone-500">
              <span className={compact ? 'text-[7px]' : 'text-[9px] tracking-widest uppercase'}>
                NORDSTROM · RACK
              </span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>USD</span>
            </div>
          </div>
        </div>
      );

    // 15. TARGET — Crisp pure white retail card with oversized centered Target Scarlet Bullseye
    case 'target':
      return (
        <div className="relative w-full h-full bg-white text-[#1A1A1A] overflow-hidden">
          {!compact && <RetailPegHole />}
          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <span
                className={`font-sans font-bold text-[#CC0000] ${
                  compact ? 'text-[9px]' : 'text-xs'
                }`}
              >
                Target GiftCard
              </span>
              <span
                className={`font-sans font-black text-[#CC0000] tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto flex items-center justify-center">
              <BrandLogo
                brandId="target"
                className={compact ? 'w-12 h-12' : 'w-20 h-20'}
              />
            </div>

            <div className="flex items-center justify-between text-slate-400">
              <span className={compact ? 'text-[7px]' : 'text-[9px]'}>target.com/giftcards</span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>USD</span>
            </div>
          </div>
        </div>
      );

    // 16. STARBUCKS — Rich Siren emerald green card with centered Starbucks crest & warm cream typography
    case 'starbucks':
    default:
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#00704A] via-[#005B3C] to-[#003E29] text-white overflow-hidden">
          {/* Subtle roast contour circle */}
          <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full border border-white/10 pointer-events-none" />
          <div
            className={`relative z-10 h-full flex flex-col justify-between ${
              compact ? 'p-3' : 'p-5'
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="text-[8px] font-mono uppercase tracking-[0.22em] text-emerald-100/80">
                STARBUCKS CARD
              </span>
              <span
                className={`font-sans font-bold text-white tabular-nums ${
                  compact ? 'text-xs' : 'text-lg'
                }`}
              >
                ${amount}
              </span>
            </div>

            <div className="my-auto flex flex-col items-center gap-1.5">
              <BrandLogo
                brandId="starbucks"
                className={compact ? 'w-10 h-10' : 'w-16 h-16'}
              />
              <span
                className={`font-sans font-extrabold tracking-[0.26em] uppercase text-white ${
                  compact ? 'text-[9px]' : 'text-xs'
                }`}
              >
                STARBUCKS
              </span>
            </div>

            <div className="flex items-center justify-between text-emerald-100/75">
              <span className={compact ? 'text-[7px]' : 'text-[9px]'}>Stores & Mobile App</span>
              <span className={compact ? 'text-[7px]' : 'text-[9px] font-mono'}>USD</span>
            </div>
          </div>
        </div>
      );
  }
}

export default function RealtimeGiftCard({
  card,
  denomination,
  liveRateText,
  isFlipped: controlledFlipped,
  onToggleFlip,
  compact = false,
  className = '',
}: RealtimeGiftCardProps) {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const [pinRevealed, setPinRevealed] = useState(false);
  const [copiedPin, setCopiedPin] = useState(false);

  const activeAmount = denomination ?? card.defaultDenomination;
  const isFlipped = controlledFlipped !== undefined ? controlledFlipped : internalFlipped;
  const toggleFlip = () => {
    if (onToggleFlip) onToggleFlip();
    else setInternalFlipped((p) => !p);
  };

  const handleCopyPin = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(card.pinSample);
    setCopiedPin(true);
    setTimeout(() => setCopiedPin(false), 1800);
  };

  return (
    <div className={`w-full select-none ${compact ? '' : 'max-w-md'} ${className}`}>
      <div className="relative w-full aspect-[1.586/1]" style={{ perspective: '1200px' }}>
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* REAL PHYSICAL GIFT CARD FRONT */}
          <div
            onClick={onToggleFlip || (!compact ? toggleFlip : undefined)}
            className={`absolute inset-0 rounded-2xl border border-black/15 dark:border-white/15 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.4)] overflow-hidden ${
              onToggleFlip || !compact ? 'cursor-pointer' : ''
            }`}
            style={{ backfaceVisibility: 'hidden' }}
          >
            {renderPhysicalCardFront(card, activeAmount, compact)}

            {/* Realistic glossy satin sheen */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.14] pointer-events-none" />
          </div>

          {/* REAL PHYSICAL GIFT CARD BACK (Matte White/Light Stock, Magstripe, Silver Scratch Foil & Barcode) */}
          <div
            onClick={toggleFlip}
            className="absolute inset-0 rounded-2xl border border-slate-300 bg-[#F8FAFC] text-slate-900 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.5)] overflow-hidden cursor-pointer flex flex-col justify-between"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            {/* Black Magnetic Stripe */}
            <div className="pt-3">
              <div className="w-full h-7 sm:h-9 bg-[#111318]" />
            </div>

            {/* Silver Scratch-Off Security Strip & Claim Code */}
            <div className="px-4 sm:px-5 space-y-2 my-auto">
              <div
                onClick={(e) => e.stopPropagation()}
                className="space-y-1"
              >
                <div className="flex items-center justify-between text-[9px] font-mono text-slate-500">
                  <span className="uppercase tracking-wider font-semibold">
                    {pinRevealed ? 'Claim Code Revealed' : 'Gently Scratch Off Foil'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPinRevealed((p) => !p)}
                    className="text-[10px] font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
                  >
                    {pinRevealed ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    <span>{pinRevealed ? 'Cover' : 'Scratch Foil'}</span>
                  </button>
                </div>

                {/* Realistic silver latex scratch box */}
                <div
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-slate-300"
                  style={
                    pinRevealed
                      ? { backgroundColor: '#FFFFFF' }
                      : {
                          backgroundImage:
                            'repeating-linear-gradient(135deg, #CBD5E1 0px, #CBD5E1 5px, #94A3B8 5px, #94A3B8 10px)',
                        }
                  }
                >
                  <span
                    className={`font-mono text-xs sm:text-sm font-black tracking-widest ${
                      pinRevealed ? 'text-slate-950' : 'text-slate-700 select-none'
                    }`}
                  >
                    {pinRevealed ? card.pinSample : 'SCRATCH HERE TO REVEAL PIN'}
                  </span>
                  {pinRevealed && (
                    <button
                      type="button"
                      onClick={handleCopyPin}
                      className="p-1 rounded bg-slate-100 hover:bg-slate-200 transition cursor-pointer shrink-0"
                      title="Copy claim PIN"
                    >
                      {copiedPin ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Retail Barcode */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="space-y-0.5">
                  <div className="h-5 flex items-center gap-[1.5px]">
                    {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3].map((w, i) => (
                      <span
                        key={i}
                        className="h-full bg-slate-950 inline-block"
                        style={{ width: `${w * 1.3}px` }}
                      />
                    ))}
                  </div>
                  <span className="text-[9px] font-mono font-semibold tracking-wider text-slate-700 block">
                    {card.serialNumber}
                  </span>
                </div>

                <div className="text-right font-mono text-[9px] text-slate-500">
                  <span className="font-bold text-slate-900 block">${activeAmount} USD</span>
                  {liveRateText && <span>{liveRateText}</span>}
                </div>
              </div>
            </div>

            <div className="px-4 sm:px-5 pb-2.5 pt-1.5 border-t border-slate-200 flex items-center justify-between text-[8px] font-mono text-slate-500">
              <span className="truncate max-w-[68%]">
                Redeem at {card.redemptionDomain}. No fees or expiration.
              </span>
              <span className="inline-flex items-center gap-1 text-slate-700 font-bold shrink-0">
                <RotateCw className="w-2.5 h-2.5" />
                Front
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
