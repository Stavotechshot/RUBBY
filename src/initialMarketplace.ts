import {
  Currency,
  EscrowOrder,
  MarketplaceListing,
  ReferralInvite,
  UserProfile
} from './types';
import { avatarTraderVipImg } from './assets/cardImages';

export const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'usr-bryan-trader',
  name: 'Bryan Wyatt',
  email: 'bryan.wyatt@rubby.exchange',
  avatar: avatarTraderVipImg,
  role: 'trader',
  kycTier: 'Tier 2',
  completedTrades: 84
};

export const INITIAL_MARKETPLACE_LISTINGS: MarketplaceListing[] = [
  {
    id: 'mkt-apple-50',
    title: '$50 Apple Store & iTunes E-Code (US)',
    category: 'gift_card',
    brandId: 'apple',
    faceValueUSD: 50,
    discountPercent: 7,
    priceNGN: 69750,
    priceGHS: 585,
    sellerName: '@PayVaultNG',
    sellerVerified: true,
    sellerRating: 4.95,
    completionRate: 99.6,
    stock: 9,
    deliverySpeed: 'Instant Auto-Delivery',
    region: 'United States',
    description: 'Clean US region Apple digital gift code with original merchant receipt available inside escrow chat.'
  },
  {
    id: 'mkt-steam-100',
    title: '$100 Steam Wallet Global Key',
    category: 'gift_card',
    brandId: 'steam',
    faceValueUSD: 100,
    discountPercent: 5,
    priceNGN: 142500,
    priceGHS: 1180,
    sellerName: '@LagosSteamDesk',
    sellerVerified: true,
    sellerRating: 4.92,
    completionRate: 99.1,
    stock: 6,
    deliverySpeed: 'Instant Auto-Delivery',
    region: 'Global (USD)',
    description: 'Instant Steam Wallet top-up PIN redeemable on USD & multi-currency Steam accounts.'
  },
  {
    id: 'mkt-sms-us',
    title: 'Private US / UK Non-VoIP Virtual SMS Number (30 Days)',
    category: 'virtual_number',
    brandId: 'virtual_number',
    faceValueUSD: 12,
    discountPercent: 10,
    priceNGN: 16200,
    priceGHS: 138,
    sellerName: '@SimRelayPro',
    sellerVerified: true,
    sellerRating: 4.88,
    completionRate: 98.4,
    stock: 14,
    deliverySpeed: 'Instant Line Provision',
    region: 'US +1 / UK +44',
    description: 'Dedicated carrier SIM virtual number for fintech, SaaS, and WhatsApp Business OTP verifications.'
  },
  {
    id: 'mkt-chatgpt-sub',
    title: 'ChatGPT Plus & Pro Workspace Voucher (1 Month)',
    category: 'subscription',
    brandId: 'subscription',
    faceValueUSD: 20,
    discountPercent: 8,
    priceNGN: 27600,
    priceGHS: 230,
    sellerName: '@CloudKeysAfrica',
    sellerVerified: true,
    sellerRating: 4.97,
    completionRate: 99.8,
    stock: 11,
    deliverySpeed: 'Under 3 Mins',
    region: 'Global',
    description: 'Pre-funded virtual billing voucher or private workspace seat activation without international bank card declines.'
  },
  {
    id: 'mkt-esim-global',
    title: 'Global Roaming eSIM · 10GB High-Speed 5G (120+ Countries)',
    category: 'esim',
    brandId: 'esim',
    faceValueUSD: 25,
    discountPercent: 12,
    priceNGN: 33000,
    priceGHS: 275,
    sellerName: '@AeroNetDesk',
    sellerVerified: true,
    sellerRating: 4.91,
    completionRate: 99.3,
    stock: 18,
    deliverySpeed: 'Instant QR / SM-DP+',
    region: 'UK, US, EU, UAE, West Africa',
    description: 'Instant travel eSIM activation code with 30-day validity. Ideal for business travelers avoiding roaming charges.'
  },
  {
    id: 'mkt-amazon-50',
    title: '$50 Amazon US Gift Claim Code',
    category: 'gift_card',
    brandId: 'amazon',
    faceValueUSD: 50,
    discountPercent: 6,
    priceNGN: 70500,
    priceGHS: 590,
    sellerName: '@AccraLiquidity',
    sellerVerified: true,
    sellerRating: 4.89,
    completionRate: 98.9,
    stock: 4,
    deliverySpeed: 'Instant Auto-Delivery',
    region: 'Amazon.com (US)',
    description: 'Cash-receipt backed Amazon US digital claim code. Guaranteed full $50 balance upon redemption.'
  }
];

export const INITIAL_ESCROW_ORDERS: EscrowOrder[] = [
  {
    id: 'esc-1001',
    orderRef: 'ESC-88412-NGN',
    listingId: 'mkt-sms-us',
    itemTitle: 'Private US / UK Non-VoIP Virtual SMS Number (30 Days)',
    category: 'virtual_number',
    role: 'buyer',
    counterpartyName: '@SimRelayPro',
    counterpartyVerified: true,
    amount: 16200,
    currency: Currency.NGN,
    status: 'asset_delivered',
    deliveredCredential: '+1 (415) 890-4412 · PIN: 7829',
    createdAt: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
    escrowExpiresAt: new Date(Date.now() + 1000 * 60 * 11).toISOString(),
    messages: [
      {
        id: 'm-1',
        sender: 'counterparty',
        text: 'Dedicated US carrier line provisioned and active. Send your first test OTP and verify receipt before releasing escrow.',
        timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString()
      }
    ]
  },
  {
    id: 'esc-1002',
    orderRef: 'ESC-87904-NGN',
    listingId: 'mkt-apple-50',
    itemTitle: '$50 Apple Store & iTunes E-Code (US)',
    category: 'gift_card',
    role: 'buyer',
    counterpartyName: '@PayVaultNG',
    counterpartyVerified: true,
    amount: 69750,
    currency: Currency.NGN,
    status: 'completed',
    deliveredCredential: 'X92M-K4L8-P71Q-R309',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 19).toISOString(),
    escrowExpiresAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    messages: [
      {
        id: 'm-2',
        sender: 'counterparty',
        text: 'Code uploaded with Apple Store receipt attached.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 19).toISOString()
      },
      {
        id: 'm-3',
        sender: 'you',
        text: 'Redeemed $50 cleanly. Releasing escrow now.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18.8).toISOString()
      }
    ]
  }
];

export const INITIAL_REFERRALS: ReferralInvite[] = [
  {
    id: 'ref-1',
    name: 'Tobi Adeyemi',
    maskedEmail: 'tobi***@gmail.com',
    joinedAt: '2026-11-18',
    tier: 'VIP',
    totalVolumeUSD: 4850,
    commissionEarnedNGN: 36375,
    status: 'active'
  },
  {
    id: 'ref-2',
    name: 'Kwame Mensah',
    maskedEmail: 'kwame***@accramail.gh',
    joinedAt: '2026-11-24',
    tier: 'Tier 2',
    totalVolumeUSD: 2100,
    commissionEarnedNGN: 15750,
    status: 'active'
  },
  {
    id: 'ref-3',
    name: 'Zainab Bello',
    maskedEmail: 'zainab***@yahoo.com',
    joinedAt: '2026-12-03',
    tier: 'Tier 2',
    totalVolumeUSD: 1450,
    commissionEarnedNGN: 10875,
    status: 'active'
  },
  {
    id: 'ref-4',
    name: 'Daniel Boateng',
    maskedEmail: 'daniel***@outlook.com',
    joinedAt: '2026-12-09',
    tier: 'Tier 1',
    totalVolumeUSD: 320,
    commissionEarnedNGN: 2400,
    status: 'active'
  },
  {
    id: 'ref-5',
    name: 'Seyi Ogunleye',
    maskedEmail: 'seyi***@gmail.com',
    joinedAt: '2026-12-11',
    tier: 'Tier 1',
    totalVolumeUSD: 0,
    commissionEarnedNGN: 0,
    status: 'pending_kyc'
  }
];
