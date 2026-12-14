import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag,
  Search,
  ShieldCheck,
  Zap,
  Globe,
  Smartphone,
  Sparkles,
  Plus,
  X,
  CheckCircle2,
  Star,
  Clock,
  Lock,
  ArrowRight,
  Store,
  CreditCard,
  Wifi,
  AlertCircle,
  Minus,
  ChevronRight
} from 'lucide-react';
import {
  Currency,
  MarketplaceCategory,
  MarketplaceListing,
  UserProfile,
  SUPPORTED_BRANDS
} from '../types';
import { BrandLogoBadge } from './BrandLogo';
import RealtimeGiftCard, { AUTHENTIC_GIFT_CARD_SPECS } from './RealtimeGiftCard';

interface MarketplaceViewProps {
  listings: MarketplaceListing[];
  globalPayoutCurrency: Currency;
  nairaBalance: number;
  cedisBalance: number;
  userProfile: UserProfile;
  onBuyWithEscrow: (listing: MarketplaceListing, quantity: number) => void;
  onCreateListing: (
    listing: Omit<
      MarketplaceListing,
      'id' | 'sellerName' | 'sellerVerified' | 'sellerRating' | 'completionRate' | 'isUserCreated'
    >
  ) => void;
  onNavigateEscrow: () => void;
  onOpenMerchantSwitch: () => void;
  isLightMode?: boolean;
}

const CATEGORY_META: { id: 'all' | MarketplaceCategory; label: string }[] = [
  { id: 'all', label: 'All Assets' },
  { id: 'gift_card', label: 'Gift Cards' },
  { id: 'virtual_number', label: 'Virtual Numbers' },
  { id: 'subscription', label: 'Subscriptions' },
  { id: 'esim', label: 'eSIM Data' }
];

export default function MarketplaceView({
  listings,
  globalPayoutCurrency,
  nairaBalance,
  cedisBalance,
  userProfile,
  onBuyWithEscrow,
  onCreateListing,
  onNavigateEscrow,
  onOpenMerchantSwitch,
  isLightMode = false
}: MarketplaceViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | MarketplaceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutListing, setCheckoutListing] = useState<MarketplaceListing | null>(null);
  const [checkoutQty, setCheckoutQty] = useState(1);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Create Listing Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<MarketplaceCategory>('gift_card');
  const [newBrandId, setNewBrandId] = useState('apple');
  const [newFaceValueUSD, setNewFaceValueUSD] = useState('50');
  const [newDiscountPercent, setNewDiscountPercent] = useState('6');
  const [newPriceNGN, setNewPriceNGN] = useState('72500');
  const [newPriceGHS, setNewPriceGHS] = useState('615');
  const [newStock, setNewStock] = useState('5');
  const [newRegion, setNewRegion] = useState('US / Global');
  const [newDeliverySpeed, setNewDeliverySpeed] = useState('Instant Auto-Delivery');
  const [newDescription, setNewDescription] = useState('');

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return listings.filter(item => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [listings, selectedCategory, searchQuery]);

  const currencySymbol = globalPayoutCurrency === Currency.NGN ? '₦' : 'GH₵';
  const activeWalletBalance = globalPayoutCurrency === Currency.NGN ? nairaBalance : cedisBalance;

  const getListingPrice = (item: MarketplaceListing) =>
    globalPayoutCurrency === Currency.NGN ? item.priceNGN : item.priceGHS;

  const renderAssetIcon = (item: MarketplaceListing) => {
    const isKnownBrand = SUPPORTED_BRANDS.some(b => b.id === item.brandId.toLowerCase());
    if (item.category === 'gift_card' && isKnownBrand) {
      return <BrandLogoBadge brandId={item.brandId} size="lg" />;
    }
    if (item.category === 'virtual_number') {
      return (
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-900 text-white border border-emerald-400/30 flex items-center justify-center shrink-0 shadow-md">
          <Smartphone className="w-5 h-5" />
        </div>
      );
    }
    if (item.category === 'esim') {
      return (
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-600 to-indigo-900 text-white border border-sky-400/30 flex items-center justify-center shrink-0 shadow-md">
          <Wifi className="w-5 h-5" />
        </div>
      );
    }
    return (
      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-600 to-amber-700 text-white border border-rose-400/30 flex items-center justify-center shrink-0 shadow-md">
        <Sparkles className="w-5 h-5" />
      </div>
    );
  };

  const handleConfirmPurchase = () => {
    if (!checkoutListing) return;
    onBuyWithEscrow(checkoutListing, checkoutQty);
    setCheckoutListing(null);
    setCheckoutQty(1);
  };

  const handleOpenPublishModal = () => {
    if (userProfile.role !== 'merchant') {
      onOpenMerchantSwitch();
      return;
    }
    setIsCreateModalOpen(true);
  };

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onCreateListing({
      title: newTitle.trim(),
      category: newCategory,
      brandId: newCategory === 'gift_card' ? newBrandId : newCategory,
      faceValueUSD: Math.max(1, parseFloat(newFaceValueUSD) || 25),
      discountPercent: Math.max(0, Math.min(40, parseFloat(newDiscountPercent) || 5)),
      priceNGN: Math.max(500, parseFloat(newPriceNGN) || 25000),
      priceGHS: Math.max(10, parseFloat(newPriceGHS) || 200),
      stock: Math.max(1, parseInt(newStock, 10) || 1),
      deliverySpeed: newDeliverySpeed.trim() || 'Instant Auto-Delivery',
      region: newRegion.trim() || 'Global',
      description:
        newDescription.trim() ||
        'Verified digital asset backed by Rubby 15-minute hardware escrow arbitration.'
    });
    setIsCreateModalOpen(false);
    setNewTitle('');
    setNewDescription('');
  };

  const totalCheckoutCost = checkoutListing ? getListingPrice(checkoutListing) * checkoutQty : 0;
  const hasSufficientBalance = activeWalletBalance >= totalCheckoutCost;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div
        className="p-6 rounded-3xl border smoked-glass relative overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-rose-500">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Two-Way Digital Liquidity Storefront</span>
            </div>
            <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isLightMode ? 'text-slate-950' : 'text-white'}`}>
              Buy Discounted Gift Cards, Virtual Numbers, eSIMs & SaaS
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Every purchase is locked in Rubby smart escrow until you inspect and verify the delivered digital credential. Funds settle directly from your {globalPayoutCurrency} wallet with zero hidden card FX markups.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onNavigateEscrow}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                isLightMode
                  ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
              }`}
            >
              <Lock className="w-3.5 h-3.5 text-emerald-500" />
              <span>Escrow Orders</span>
            </button>

            <button
              type="button"
              onClick={handleOpenPublishModal}
              className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-2 transition shadow-lg shadow-rose-600/25 cursor-pointer"
            >
              {userProfile.role === 'merchant' ? (
                <>
                  <Plus className="w-4 h-4" />
                  <span>List Digital Asset</span>
                </>
              ) : (
                <>
                  <Store className="w-4 h-4" />
                  <span>Sell as Merchant</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Unboxed operational bar */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span>
            Active Wallet ({globalPayoutCurrency}):{' '}
            <strong className={isLightMode ? 'text-slate-900' : 'text-white'}>
              {currencySymbol}
              {activeWalletBalance.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </strong>
          </span>
          <span>Escrow SLA: 15-Min Dispute Resolution · Verified Merchants Only · Instant Code Reveal</span>
        </div>
      </div>

      {/* Category Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CATEGORY_META.map(cat => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/30'
                    : 'smoked-glass-inset border text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search Apple, eSIM, SMS, VPN..."
            className={`w-full pl-10 pr-4 py-2 rounded-xl border smoked-glass-inset text-xs focus:outline-hidden focus:border-rose-500 transition ${
              isLightMode
                ? 'text-slate-900 placeholder:text-slate-400'
                : 'text-white placeholder:text-slate-500'
            }`}
          />
        </div>
      </div>

      {/* Listings Grid */}
      {filteredListings.length === 0 ? (
        <div className="p-10 rounded-3xl border smoked-glass text-center space-y-2">
          <p className="text-sm font-bold text-slate-900 dark:text-white">No marketplace assets match your filter.</p>
          <p className="text-xs text-slate-400">Clear your search query or switch to All Assets.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredListings.map(item => {
            const unitPrice = getListingPrice(item);
            const outOfStock = item.stock <= 0;
            return (
              <div
                key={item.id}
                className="p-5 rounded-3xl border smoked-glass flex flex-col justify-between transition-all hover:border-rose-500/40"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      {renderAssetIcon(item)}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3
                            className={`text-sm font-bold truncate ${
                              isLightMode ? 'text-slate-950' : 'text-white'
                            }`}
                          >
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-[11px] font-mono text-slate-400 mt-0.5 truncate">
                          {item.region} · ${item.faceValueUSD} Value · {item.deliverySpeed}
                        </p>
                      </div>
                    </div>

                    {item.discountPercent > 0 && (
                      <span className="text-[10px] font-mono font-bold text-emerald-500 shrink-0">
                        -{item.discountPercent}% OFF
                      </span>
                    )}
                  </div>

                  {item.category === 'gift_card' && (() => {
                    const matchedSpec = AUTHENTIC_GIFT_CARD_SPECS.find(
                      s => s.id === item.brandId.toLowerCase()
                    );
                    if (!matchedSpec) return null;
                    return (
                      <div className="max-w-[230px]">
                        <RealtimeGiftCard
                          card={matchedSpec}
                          denomination={item.faceValueUSD}
                          liveRateText={`${currencySymbol}${unitPrice.toLocaleString()}`}
                          compact
                        />
                      </div>
                    );
                  })()}

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>

                  {/* Clean typographic merchant metadata */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-white/5">
                    <span className="flex items-center gap-1 truncate">
                      {item.sellerVerified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                      <strong className={isLightMode ? 'text-slate-800' : 'text-slate-200'}>
                        {item.sellerName}
                      </strong>
                      <span>· {item.sellerRating.toFixed(1)}★ · {item.completionRate}%</span>
                    </span>
                    <span className={item.stock <= 2 ? 'text-amber-500 font-bold' : ''}>
                      {item.stock} left
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">Escrow Price</span>
                    <span className="text-lg font-black font-mono text-rose-500 tabular-nums">
                      {currencySymbol}
                      {unitPrice.toLocaleString()}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={() => {
                      setCheckoutListing(item);
                      setCheckoutQty(1);
                    }}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold flex items-center gap-1.5 transition shadow-md shadow-rose-600/20 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{outOfStock ? 'Sold Out' : 'Buy via Escrow'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Checkout Confirmation Modal */}
      <AnimatePresence>
        {checkoutListing && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className={`w-full max-w-md rounded-3xl p-6 border smoked-glass-strong space-y-5 ${
                isLightMode ? 'text-slate-900' : 'text-white'
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/5">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-500" />
                  <h3 className="text-sm font-bold">Rubby Escrow Checkout</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckoutListing(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                {renderAssetIcon(checkoutListing)}
                <div className="min-w-0">
                  <h4 className="text-sm font-bold truncate">{checkoutListing.title}</h4>
                  <p className="text-[11px] font-mono text-slate-400">
                    Seller: {checkoutListing.sellerName} · {checkoutListing.region}
                  </p>
                </div>
              </div>

              {checkoutListing.category === 'gift_card' && (() => {
                const matchedSpec = AUTHENTIC_GIFT_CARD_SPECS.find(
                  s => s.id === checkoutListing.brandId.toLowerCase()
                );
                if (!matchedSpec) return null;
                return (
                  <div className="flex justify-center">
                    <RealtimeGiftCard
                      card={matchedSpec}
                      denomination={checkoutListing.faceValueUSD}
                      liveRateText={`${currencySymbol}${getListingPrice(checkoutListing).toLocaleString()}`}
                      compact
                    />
                  </div>
                );
              })()}

              {/* Quantity Selector */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-black/5 dark:bg-white/5">
                <span className="text-xs font-semibold">Quantity (Max {checkoutListing.stock})</span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCheckoutQty(q => Math.max(1, q - 1))}
                    className="w-7 h-7 rounded-lg bg-black/10 dark:bg-white/10 flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono font-bold text-sm w-6 text-center">{checkoutQty}</span>
                  <button
                    type="button"
                    onClick={() => setCheckoutQty(q => Math.min(checkoutListing.stock, q + 1))}
                    className="w-7 h-7 rounded-lg bg-black/10 dark:bg-white/10 flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Unit Price ({globalPayoutCurrency})</span>
                  <span>
                    {currencySymbol}
                    {getListingPrice(checkoutListing).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Escrow Protection Fee</span>
                  <span className="text-emerald-500 font-bold">₦0 (Waived)</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-white/5 text-sm font-black">
                  <span>Total Locked in Escrow</span>
                  <span className="text-rose-500">
                    {currencySymbol}
                    {totalCheckoutCost.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Your {globalPayoutCurrency} Wallet Balance</span>
                  <span className={hasSufficientBalance ? 'text-emerald-500 font-bold' : 'text-rose-500 font-bold'}>
                    {currencySymbol}
                    {activeWalletBalance.toLocaleString()}
                  </span>
                </div>
              </div>

              {!hasSufficientBalance && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-2 text-xs text-rose-500">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Insufficient {globalPayoutCurrency} balance. Switch payout currency at the top header or fund your wallet via Accounts & Deposits.
                  </span>
                </div>
              )}

              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-600 dark:text-emerald-400 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Seller receives payment only after you test the delivered credential and click Release Funds in Escrow Center.
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setCheckoutListing(null)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                    isLightMode ? 'bg-slate-100 text-slate-700' : 'bg-white/10 text-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!hasSufficientBalance}
                  onClick={handleConfirmPurchase}
                  className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-lg shadow-rose-600/25 cursor-pointer"
                >
                  <span>Lock & Buy Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Merchant Create Listing Modal */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className={`w-full max-w-lg rounded-3xl p-6 border smoked-glass-strong max-h-[90vh] overflow-y-auto ${
                isLightMode ? 'text-slate-900' : 'text-white'
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/5 mb-4">
                <div className="flex items-center gap-2">
                  <Store className="w-4 h-4 text-rose-500" />
                  <h3 className="text-sm font-bold">
                    Publish Merchant Listing ({userProfile.storeName || '@WyattLiquidity'})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handlePublishSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold mb-1">Asset Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    placeholder="e.g. $50 Apple US Store E-Code"
                    className={`w-full px-3.5 py-2.5 rounded-xl border focus:outline-hidden focus:border-rose-500 ${
                      isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={e => setNewCategory(e.target.value as MarketplaceCategory)}
                      className={`w-full px-3 py-2.5 rounded-xl border focus:outline-hidden focus:border-rose-500 ${
                        isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#12182B] border-white/10'
                      }`}
                    >
                      <option value="gift_card">Gift Card</option>
                      <option value="virtual_number">Virtual Number / SMS</option>
                      <option value="subscription">Digital Subscription</option>
                      <option value="esim">Travel eSIM</option>
                    </select>
                  </div>

                  {newCategory === 'gift_card' ? (
                    <div>
                      <label className="block font-bold mb-1">Brand Logo</label>
                      <select
                        value={newBrandId}
                        onChange={e => setNewBrandId(e.target.value)}
                        className={`w-full px-3 py-2.5 rounded-xl border focus:outline-hidden focus:border-rose-500 ${
                          isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#12182B] border-white/10'
                        }`}
                      >
                        {SUPPORTED_BRANDS.map(b => (
                          <option key={b.id} value={b.id}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label className="block font-bold mb-1">Region</label>
                      <input
                        type="text"
                        value={newRegion}
                        onChange={e => setNewRegion(e.target.value)}
                        className={`w-full px-3 py-2.5 rounded-xl border focus:outline-hidden focus:border-rose-500 ${
                          isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                        }`}
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold mb-1">Face Value ($)</label>
                    <input
                      type="number"
                      min="1"
                      value={newFaceValueUSD}
                      onChange={e => setNewFaceValueUSD(e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-xl border font-mono ${
                        isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Price (NGN)</label>
                    <input
                      type="number"
                      min="500"
                      value={newPriceNGN}
                      onChange={e => setNewPriceNGN(e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-xl border font-mono ${
                        isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Price (GHS)</label>
                    <input
                      type="number"
                      min="10"
                      value={newPriceGHS}
                      onChange={e => setNewPriceGHS(e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-xl border font-mono ${
                        isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold mb-1">Discount %</label>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      value={newDiscountPercent}
                      onChange={e => setNewDiscountPercent(e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-xl border font-mono ${
                        isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Stock Qty</label>
                    <input
                      type="number"
                      min="1"
                      value={newStock}
                      onChange={e => setNewStock(e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-xl border font-mono ${
                        isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Delivery</label>
                    <input
                      type="text"
                      value={newDeliverySpeed}
                      onChange={e => setNewDeliverySpeed(e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-xl border ${
                        isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold mb-1">Terms & Redemption Instructions</label>
                  <textarea
                    rows={2}
                    value={newDescription}
                    onChange={e => setNewDescription(e.target.value)}
                    placeholder="Specify region lock, receipt availability, or verification instructions..."
                    className={`w-full px-3.5 py-2 rounded-xl border focus:outline-hidden focus:border-rose-500 ${
                      isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                    }`}
                  />
                </div>

                <div className="flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(false)}
                    className={`flex-1 py-2.5 rounded-xl font-bold cursor-pointer ${
                      isLightMode ? 'bg-slate-100 text-slate-700' : 'bg-white/10 text-slate-200'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition shadow-lg shadow-rose-600/25 cursor-pointer"
                  >
                    Publish to Marketplace
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
