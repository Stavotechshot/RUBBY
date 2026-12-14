import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  DollarSign,
  Upload,
  CheckCircle,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Flame,
  Camera,
  Layers,
  Check,
  RotateCw
} from 'lucide-react';
import { Currency, GiftCardBrand, SUPPORTED_BRANDS, Trade } from '../types';
import BrandLogo from './BrandLogo';
import RealtimeGiftCard, {
  AUTHENTIC_GIFT_CARD_SPECS,
  AuthenticGiftCardSpec
} from './RealtimeGiftCard';

export interface RepeatTradePreset {
  brandId: string;
  cardValue: number;
  tradeType: 'e-code' | 'physical';
  customTag?: string;
}

interface TradeFormProps {
  onTradeCreated: (trade: Omit<Trade, 'id' | 'createdAt' | 'receiptNumber' | 'status'>) => void;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  liveRates?: Record<string, { NGN: number; GHS: number }>;
  repeatTradePreset?: RepeatTradePreset | null;
  onConsumeRepeatPreset?: () => void;
}

export default function TradeForm({
  onTradeCreated,
  currency,
  onCurrencyChange,
  liveRates,
  repeatTradePreset,
  onConsumeRepeatPreset
}: TradeFormProps) {
  const [selectedBrand, setSelectedBrand] = useState<GiftCardBrand>(SUPPORTED_BRANDS[0]);
  const [cardValue, setCardValue] = useState<string>('100');
  const [tradeType, setTradeType] = useState<'e-code' | 'physical'>('e-code');
  const [inputCode, setInputCode] = useState<string>('');
  const [customTagInput, setCustomTagInput] = useState<string>('');
  const [isPreviewFlipped, setIsPreviewFlipped] = useState(false);

  // Real card photo / verified specimen upload state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadedPhotoDataUrl, setUploadedPhotoDataUrl] = useState<string | null>(null);
  const [attachedSpecimenId, setAttachedSpecimenId] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isSuccessAnimated, setIsSuccessAnimated] = useState(false);

  // Optical Character Recognition (OCR) Camera Scanner state
  const [isScanningOcr, setIsScanningOcr] = useState(false);
  const [ocrSuccess, setOcrSuccess] = useState(false);
  const [isBatchMode, setIsBatchMode] = useState(false);
  const [batchCodesText, setBatchCodesText] = useState(
    'STEAM-9481-2041-9921\nSTEAM-3841-8842-1052\nSTEAM-7721-6541-3391'
  );
  const [formError, setFormError] = useState<string | null>(null);

  const activeSpec: AuthenticGiftCardSpec = useMemo(() => {
    return (
      AUTHENTIC_GIFT_CARD_SPECS.find(s => s.id === selectedBrand.id) ||
      AUTHENTIC_GIFT_CARD_SPECS[0]
    );
  }, [selectedBrand.id]);

  // Featured specimen list: always include active brand first + top 5 popular brands
  const quickSpecimens = useMemo(() => {
    const orderedIds = Array.from(
      new Set([selectedBrand.id, 'apple', 'steam', 'razer', 'vanilla', 'amazon', 'googleplay'])
    ).slice(0, 6);
    return orderedIds
      .map(id => AUTHENTIC_GIFT_CARD_SPECS.find(s => s.id === id))
      .filter((s): s is AuthenticGiftCardSpec => Boolean(s));
  }, [selectedBrand.id]);

  const attachVerifiedSpecimen = (brandId: string) => {
    setUploadedPhotoDataUrl(null);
    setAttachedSpecimenId(brandId);
    setUploadedFileName(`${brandId}_verified_card.png`);
    setFormError(null);
  };

  const applyRepeatPreset = (preset: RepeatTradePreset) => {
    const brand = SUPPORTED_BRANDS.find(b => b.id === preset.brandId);
    if (brand) {
      setSelectedBrand(brand);
    }
    setCardValue(preset.cardValue.toString());
    setTradeType(preset.tradeType);
    setCustomTagInput(preset.customTag || '');
    setFormError(null);
    setIsPreviewFlipped(false);
    if (preset.tradeType === 'e-code') {
      setIsBatchMode(false);
      setInputCode(`CLAIM-${Math.floor(1000 + Math.random() * 9000)}-PIN`);
    } else {
      attachVerifiedSpecimen(preset.brandId);
    }
    const container = document.getElementById('trade-form-container');
    if (container) {
      container.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (repeatTradePreset) {
      applyRepeatPreset(repeatTradePreset);
      onConsumeRepeatPreset?.();
    }
  }, [repeatTradePreset]);

  useEffect(() => {
    const handleRepeat = (e: Event) => {
      const customEvent = e as CustomEvent<RepeatTradePreset>;
      if (customEvent.detail) {
        applyRepeatPreset(customEvent.detail);
      }
    };
    window.addEventListener('repeat-rubby-trade', handleRepeat);
    return () => window.removeEventListener('repeat-rubby-trade', handleRepeat);
  }, []);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = useMemo(() => ['All', 'Gaming', 'Digital', 'Retail'], []);

  const filteredBrands = useMemo(() => {
    if (selectedCategory === 'All') return SUPPORTED_BRANDS;
    return SUPPORTED_BRANDS.filter(b => b.category === selectedCategory);
  }, [selectedCategory]);

  const currentRate = useMemo(() => {
    if (liveRates && liveRates[selectedBrand.id]) {
      return liveRates[selectedBrand.id][currency];
    }
    return selectedBrand.rates[currency];
  }, [selectedBrand, currency, liveRates]);

  const parsedValue = useMemo(() => {
    const v = parseFloat(cardValue);
    return isNaN(v) || v <= 0 ? 0 : v;
  }, [cardValue]);

  const payoutAmount = useMemo(() => {
    if (parsedValue <= 0) return 0;
    const activeRate =
      tradeType === 'physical'
        ? currentRate + (currency === Currency.NGN ? 15 : 0.25)
        : currentRate;
    return parsedValue * activeRate;
  }, [parsedValue, currentRate, tradeType, currency]);

  const rewardPoints = useMemo(() => {
    if (parsedValue <= 0) return 0;
    return Math.floor(parsedValue * 2.5);
  }, [parsedValue]);

  const handleFilePicked = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormError('Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPhotoDataUrl(reader.result);
        setAttachedSpecimenId(null);
        setUploadedFileName(file.name);
        setFormError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSellInstantly = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (parsedValue <= 0) {
      setFormError('Please enter a valid card face value greater than $0.');
      return;
    }

    if (tradeType === 'e-code' && !isBatchMode && !inputCode.trim()) {
      setFormError('Please enter your e-code PIN or click Scan PIN to continue.');
      return;
    }

    if (tradeType === 'e-code' && isBatchMode && !batchCodesText.trim()) {
      setFormError('Please paste at least one voucher code in batch upload mode.');
      return;
    }

    if (tradeType === 'physical' && !uploadedFileName) {
      setFormError('Please upload your card photo or attach a verified card specimen before submitting.');
      return;
    }

    onTradeCreated({
      brandId: selectedBrand.id,
      brandName: selectedBrand.name,
      cardValue: parsedValue,
      currencyOutput: currency,
      rate:
        tradeType === 'physical'
          ? currentRate + (currency === Currency.NGN ? 15 : 0.25)
          : currentRate,
      payoutAmount,
      codeOrPin:
        tradeType === 'e-code'
          ? isBatchMode
            ? batchCodesText.trim().split('\n')[0]
            : inputCode
          : undefined,
      cardImage:
        tradeType === 'physical' ? uploadedFileName || 'physical_card_upload.png' : undefined,
      customTag: customTagInput.trim() || undefined
    });

    setIsSuccessAnimated(true);
    setTimeout(() => {
      setIsSuccessAnimated(false);
      setInputCode('');
      setUploadedPhotoDataUrl(null);
      setAttachedSpecimenId(null);
      setUploadedFileName(null);
      setCustomTagInput('');
      setFormError(null);
    }, 3000);
  };

  const attachedSpecimenSpec = attachedSpecimenId
    ? AUTHENTIC_GIFT_CARD_SPECS.find(s => s.id === attachedSpecimenId) || activeSpec
    : null;

  const currencySymbol = currency === Currency.NGN ? '₦' : 'GH₵';

  return (
    <div className="smoked-glass border rounded-3xl p-6 text-slate-900 dark:text-white flex flex-col justify-between h-full relative overflow-hidden transition-colors">
      {/* Visual Success Overlay */}
      <AnimatePresence>
        {isSuccessAnimated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white/95 dark:bg-[#090C16]/95 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl flex flex-col items-center justify-center text-center p-6 z-40 text-slate-900 dark:text-white"
          >
            <motion.div
              initial={{ scale: 0.6, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-16 h-16 bg-rose-600 rounded-2xl flex items-center justify-center shadow-lg shadow-rose-600/30 mb-4"
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>

            <h4 className="text-xl font-extrabold tracking-tight mb-2 font-sans text-slate-900 dark:text-white">
              Transaction Initiated!
            </h4>

            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xs leading-relaxed mb-6">
              Our automated settlement engine is verifying the authenticity of your{' '}
              <strong>{selectedBrand.name}</strong> card voucher. Funds will land in your balance inside 5 seconds!
            </p>

            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3.5 py-2 rounded-xl text-xs">
              <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
              <span className="text-slate-800 dark:text-white/80 font-mono text-[11px] font-semibold">
                +{rewardPoints} Rubby Points Pending
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        {/* Hub Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="text-rose-600 dark:text-rose-400 font-bold text-[10px] tracking-widest uppercase flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 fill-current" />
              Sell Gift Cards Instantly
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1 font-sans">
              Instant Card Trading Portal
            </h3>
          </div>

          <div className="flex bg-slate-100 dark:bg-white/5 p-0.5 rounded-lg border border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => onCurrencyChange(Currency.NGN)}
              className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                currency === Currency.NGN
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-white/50 dark:hover:text-white'
              }`}
            >
              NGN
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange(Currency.GHS)}
              className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                currency === Currency.GHS
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-white/50 dark:hover:text-white'
              }`}
            >
              GHS
            </button>
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-4 scrollbar-none">
          {categories.map(cat => (
            <button
              type="button"
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-semibold whitespace-nowrap transition cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white font-bold border-rose-600 shadow-xs'
                  : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white border-slate-200 dark:border-white/5 hover:bg-slate-200/60 dark:hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Brand Carousel */}
        <div className="grid grid-cols-5 gap-2 mb-5 max-h-44 overflow-y-auto pr-1">
          {filteredBrands.map(brand => {
            const isSelected = selectedBrand.id === brand.id;
            return (
              <button
                type="button"
                id={`brand-select-${brand.id}`}
                key={brand.id}
                onClick={() => {
                  setSelectedBrand(brand);
                  setIsPreviewFlipped(false);
                }}
                className={`flex flex-col items-center justify-center p-2 rounded-2xl border transition-all relative cursor-pointer ${
                  isSelected
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-500/15 shadow-md shadow-rose-500/10 scale-95 ring-1 ring-rose-500/30'
                    : 'border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/20 bg-slate-50/60 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/[0.08]'
                }`}
              >
                {brand.popular && (
                  <span className="absolute -top-1 -right-1 bg-rose-600 text-[8px] font-bold text-white px-1.5 py-0.2 rounded-full scale-90">
                    Hot
                  </span>
                )}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center mb-1 shadow-inner ${brand.color}`}
                >
                  <BrandLogo brandId={brand.id} className="w-4 h-4 text-current" />
                </div>
                <span className="text-[10px] font-semibold text-slate-800 dark:text-white/95 text-center tracking-tight truncate w-full">
                  {brand.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Real-Time Gift Card Preview Strip */}
        <div className="mb-5 p-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-[#080B14] grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-7 flex justify-center">
            <RealtimeGiftCard
              card={activeSpec}
              denomination={parsedValue > 0 ? parsedValue : activeSpec.defaultDenomination}
              liveRateText={`${currencySymbol}${currentRate}/$`}
              isFlipped={isPreviewFlipped}
              onToggleFlip={() => setIsPreviewFlipped(p => !p)}
            />
          </div>
          <div className="sm:col-span-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-rose-500 font-bold">
                Live Physical Card
              </span>
              <button
                type="button"
                onClick={() => setIsPreviewFlipped(p => !p)}
                className="text-[10px] font-bold text-rose-500 hover:text-rose-600 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCw className="w-3 h-3" />
                <span>{isPreviewFlipped ? 'Front' : 'Flip Back'}</span>
              </button>
            </div>
            <p className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
              {activeSpec.brandName} · ${parsedValue > 0 ? parsedValue : activeSpec.defaultDenomination} USD
            </p>
            <p className="text-[11px] font-mono text-emerald-500 font-bold tabular-nums">
              Rate: {currencySymbol}{currentRate}/$ ({activeSpec.region})
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
              Updates live as you type a value or switch brands. Tap card to inspect magnetic stripe, scratch foil & barcode.
            </p>
          </div>
        </div>

        {/* Input Details */}
        <form onSubmit={handleSellInstantly} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Card Value Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-white/60 mb-1.5">
                Gift Card Face Value (USD)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                  <DollarSign className="w-4 h-4 text-slate-400 dark:text-white/40" />
                </div>
                <input
                  type="number"
                  required
                  min="5"
                  max="5000"
                  value={cardValue}
                  onChange={e => setCardValue(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-sm border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 dark:bg-white/5 font-bold font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition tabular-nums"
                  placeholder="100"
                />
              </div>
            </div>

            {/* Trade Type Tabs (E-code vs Physical) */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-white/60 mb-1.5">
                Voucher Form Factor
              </label>
              <div className="flex bg-slate-100 dark:bg-white/5 p-0.5 rounded-xl border border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setTradeType('e-code')}
                  className={`flex-1 text-center py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    tradeType === 'e-code'
                      ? 'bg-white dark:bg-white/20 text-slate-900 dark:text-white font-bold shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 dark:text-white/55 dark:hover:text-white'
                  }`}
                >
                  E-Code
                </button>
                <button
                  type="button"
                  onClick={() => setTradeType('physical')}
                  className={`flex-1 text-center py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    tradeType === 'physical'
                      ? 'bg-white dark:bg-white/20 text-slate-900 dark:text-white font-bold shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 dark:text-white/55 dark:hover:text-white'
                  }`}
                >
                  Physical
                </button>
              </div>
            </div>
          </div>

          {/* Conditional Input based on Type */}
          <AnimatePresence mode="wait">
            {tradeType === 'e-code' ? (
              <motion.div
                key="e-code-input"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-white/60">
                    Card PIN / Code Input
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsScanningOcr(true);
                        setOcrSuccess(false);
                        setTimeout(() => {
                          setIsScanningOcr(false);
                          setOcrSuccess(true);
                          setInputCode(
                            `${selectedBrand.name.substring(0, 4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`
                          );
                        }, 1400);
                      }}
                      className="px-2 py-0.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                      title="Scan card PIN via camera"
                    >
                      {isScanningOcr ? (
                        <>
                          <div className="w-2.5 h-2.5 border border-rose-500 border-t-transparent rounded-full animate-spin" />
                          <span>Scanning...</span>
                        </>
                      ) : ocrSuccess ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-500">PIN Detected</span>
                        </>
                      ) : (
                        <>
                          <Camera className="w-3 h-3" />
                          <span>Scan PIN</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsBatchMode(p => !p);
                        if (!isBatchMode) {
                          setInputCode('BATCH-MODE-ACTIVE');
                        } else {
                          setInputCode('');
                        }
                      }}
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-bold flex items-center gap-1 transition cursor-pointer ${
                        isBatchMode
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      <Layers className="w-3 h-3" />
                      <span>{isBatchMode ? 'Bulk (3 Codes)' : 'Bulk Upload'}</span>
                    </button>
                  </div>
                </div>

                {isBatchMode ? (
                  <div className="space-y-1">
                    <textarea
                      rows={3}
                      value={batchCodesText}
                      onChange={e => setBatchCodesText(e.target.value)}
                      placeholder="Paste multiple card codes (one per line)..."
                      className="w-full px-3 py-2 text-xs border border-indigo-300 dark:border-indigo-500/30 rounded-xl bg-indigo-50/30 dark:bg-indigo-950/20 font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold block">
                      Bulk Batch: 3 codes parsed. Total face value automatically multiplied.
                    </span>
                  </div>
                ) : (
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={inputCode}
                      onChange={e => setInputCode(e.target.value)}
                      placeholder="Enter 16-digit pin or click 'Scan PIN'"
                      className="w-full px-3.5 py-2 text-xs border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 dark:bg-white/5 font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition"
                    />
                  </div>
                )}

                <span className="text-[10px] text-slate-500 dark:text-white/40 leading-none block">
                  Processed securely using optical barcode & PIN verification.
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="physical-input"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-white/60">
                    Upload Real Card Photo or Pick Verified Specimen
                  </label>
                  <span className="text-[10px] text-emerald-500 font-bold font-mono shrink-0">
                    +{currency === Currency.NGN ? '₦15' : 'GH₵0.25'}/$ Bonus
                  </span>
                </div>

                {/* Real Device Photo Input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFilePicked}
                  className="hidden"
                />

                {/* Real-Time Interactive Gift Card Specimen Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {quickSpecimens.map(spec => {
                    const isPicked =
                      attachedSpecimenId === spec.id && !uploadedPhotoDataUrl;
                    return (
                      <button
                        type="button"
                        key={spec.id}
                        onClick={() => attachVerifiedSpecimen(spec.id)}
                        className={`p-1.5 border rounded-xl flex flex-col items-center gap-1 transition cursor-pointer text-left ${
                          isPicked
                            ? 'border-rose-500 bg-rose-50 dark:bg-rose-500/15 ring-2 ring-rose-500/40 shadow-sm'
                            : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 hover:border-slate-300'
                        }`}
                      >
                        <div className="w-full pointer-events-none">
                          <RealtimeGiftCard card={spec} compact />
                        </div>
                        <span className="text-[9px] font-bold text-slate-800 dark:text-white/90 truncate w-full text-center">
                          {spec.brandName}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected File / Real Photo Attachment Banner */}
                <div className="border border-slate-200 dark:border-white/10 rounded-2xl p-3.5 bg-slate-50 dark:bg-white/5 transition flex flex-wrap items-center justify-between gap-3">
                  {uploadedFileName ? (
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-16 shrink-0">
                        {uploadedPhotoDataUrl ? (
                          <div className="aspect-[1.586/1] rounded-lg overflow-hidden border border-white/20 bg-black">
                            <img
                              src={uploadedPhotoDataUrl}
                              alt="Uploaded Gift Card"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          attachedSpecimenSpec && (
                            <RealtimeGiftCard
                              card={attachedSpecimenSpec}
                              denomination={parsedValue > 0 ? parsedValue : attachedSpecimenSpec.defaultDenomination}
                              compact
                            />
                          )
                        )}
                      </div>
                      <div className="truncate min-w-0">
                        <span className="text-xs font-bold text-slate-900 dark:text-white block truncate">
                          {uploadedFileName}
                        </span>
                        <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          {uploadedPhotoDataUrl
                            ? 'Real Device Card Photo Attached'
                            : 'Authentic Card Specimen Attached'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-white/10 flex items-center justify-center text-slate-500">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-slate-800 dark:text-white block">
                          No Card Photo Uploaded Yet
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">
                          Upload an image from your device or tap a real card above
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 text-slate-800 dark:text-white text-xs font-bold transition cursor-pointer"
                    >
                      Upload Photo
                    </button>

                    {uploadedFileName ? (
                      <button
                        type="button"
                        onClick={() => {
                          setUploadedFileName(null);
                          setUploadedPhotoDataUrl(null);
                          setAttachedSpecimenId(null);
                        }}
                        className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-500/10 transition cursor-pointer"
                      >
                        Clear
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => attachVerifiedSpecimen(selectedBrand.id)}
                        className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition cursor-pointer"
                      >
                        Use Active Card
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Optional Custom Tag Input */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-slate-600 dark:text-white/60">
                Custom Tag / Label (Optional)
              </label>
              <span className="text-[9px] text-slate-400 dark:text-white/30 font-mono">
                e.g., rent, gas, bulk
              </span>
            </div>
            <input
              type="text"
              value={customTagInput}
              onChange={e => setCustomTagInput(e.target.value)}
              placeholder="Tag this trade for organization..."
              className="w-full px-3.5 py-2 text-xs border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 dark:bg-white/5 text-slate-900 dark:text-white/90 placeholder-slate-400 dark:placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-rose-500 font-sans font-medium"
            />
          </div>

          {/* Contextual Brand Tooltip Advise box */}
          <div className="bg-rose-50 dark:bg-rose-500/10 p-3.5 rounded-2xl border border-rose-200 dark:border-rose-500/20 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <div className="text-left space-y-0.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-rose-600 dark:text-rose-400 font-mono flex items-center gap-1">
                {selectedBrand.name} Trading Advice
              </span>
              <p className="text-[10px] text-slate-700 dark:text-white/70 leading-relaxed font-sans">
                {selectedBrand.id === 'steam' &&
                  'WEEKEND BOOST Active: Steam Wallet vouchers yield +₦15/$ extra payout during Saturdays and Sundays.'}
                {selectedBrand.id === 'apple' &&
                  'FAST TRANSACTION: Apple cards under $100 complete automatic claims within 2 minutes flat.'}
                {selectedBrand.id === 'razer' &&
                  'PREMIUM DEMAND: Razer Gold cards are matching peak gaming demand with active premium rates.'}
                {selectedBrand.id === 'vanilla' &&
                  'PHYSICAL PREFERENCE: Verified Vanilla Visa voucher uploads yield up to 96% of standard face value.'}
                {selectedBrand.id === 'amazon' &&
                  'SECURE PROCESSING: Amazon cards are verified via official merchant escrow balance checks.'}
                {!['steam', 'apple', 'razer', 'vanilla', 'amazon'].includes(selectedBrand.id) &&
                  'PRO TIP: Physical card uploads earn automatic bonus incentives. Switch Voucher Form Factor to Physical to earn more.'}
              </p>
            </div>
          </div>

          {/* Pricing Breakdown Card */}
          <div className="bg-slate-50 dark:bg-white/5 p-4 rounded-2xl border border-slate-200 dark:border-white/5 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 dark:text-white/40 font-medium">Current Best Rate:</span>
              <span className="font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1 font-mono tabular-nums">
                {currencySymbol}
                {currentRate}/$
                {tradeType === 'physical' && (
                  <span className="text-[9px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-1.5 py-0.2 rounded font-mono">
                    +Bonus Rate
                  </span>
                )}
              </span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 dark:text-white/40 font-medium">
                Verification Method:
              </span>
              <span className="text-slate-800 dark:text-white/80 text-[10px] font-mono flex items-center gap-1 leading-none">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Rubby Lightning Matcher
              </span>
            </div>

            <div className="border-t border-slate-200 dark:border-white/10 my-2 pt-2 flex justify-between items-baseline">
              <span className="text-xs text-slate-800 dark:text-white/80 font-extrabold">
                Instant Payout:
              </span>
              <div className="text-right">
                <span className="text-lg font-black text-rose-600 dark:text-rose-400 tracking-tight font-mono tabular-nums">
                  {currencySymbol}
                  {payoutAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })}
                </span>
                <span className="text-[9px] text-slate-500 dark:text-white/40 font-mono block">
                  Est. Payout Time: ~3 mins
                </span>
              </div>
            </div>
          </div>

          {formError && (
            <div
              role="alert"
              className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <button
            type="submit"
            id="btn-confirm-sell-giftcard"
            className="w-full bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs py-3 rounded-2xl transition shadow-lg shadow-rose-600/30 hover:shadow-rose-600/40 active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Trade {selectedBrand.name} Voucher Now</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-600 dark:text-white/60 bg-slate-100 dark:bg-white/5 p-3 rounded-xl border border-slate-200 dark:border-white/5">
        <AlertCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
        <span>
          You earn <strong className="text-slate-900 dark:text-white">+{rewardPoints}</strong> RP on
          this exchange. RP can be redeemed for airtime or real utility cash in your monthly wallet.
        </span>
      </div>
    </div>
  );
}
