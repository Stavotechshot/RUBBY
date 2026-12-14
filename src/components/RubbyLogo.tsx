import React, { useEffect, useId, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, Download, X } from 'lucide-react';

export interface RubbyLogoProps {
  variant?: 'full' | 'compact' | 'icon' | 'badge';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  isLightMode?: boolean;
  className?: string;
  showSubtitle?: boolean;
  interactive?: boolean;
}

/**
 * Bespoke Emerald-Cut Ruby Crest & Sculpted 'R' Monogram
 * Pure geometric vector mark engineered on a 120x120 architectural grid.
 */
export function RubbyVectorMark({
  className = 'w-10 h-10',
  isLightMode = false
}: {
  className?: string;
  isLightMode?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const idCrest = `rubby-crest-${uid}`;
  const idRim = `rubby-rim-${uid}`;
  const idStemL = `rubby-stem-l-${uid}`;
  const idStemR = `rubby-stem-r-${uid}`;
  const idCrown = `rubby-crown-${uid}`;
  const idVault = `rubby-vault-${uid}`;
  const idLegA = `rubby-leg-a-${uid}`;
  const idLegB = `rubby-leg-b-${uid}`;
  const idSheen = `rubby-sheen-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Rubby Brand Mark"
    >
      <defs>
        <linearGradient id={idCrest} x1="12" y1="10" x2="108" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isLightMode ? '#140E1D' : '#120D1A'} />
          <stop offset="55%" stopColor="#0B0812" />
          <stop offset="100%" stopColor="#1D0813" />
        </linearGradient>

        <linearGradient id={idRim} x1="10" y1="10" x2="110" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#F43F5E" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.8" />
        </linearGradient>

        <linearGradient id={idStemL} x1="34" y1="28" x2="44" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B8B" />
          <stop offset="45%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#BE123C" />
        </linearGradient>

        <linearGradient id={idStemR} x1="42" y1="28" x2="50" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E11D48" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>

        <linearGradient id={idCrown} x1="34" y1="28" x2="86" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF85A1" />
          <stop offset="50%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>

        <linearGradient id={idVault} x1="50" y1="41" x2="86" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E11D48" />
          <stop offset="55%" stopColor="#BE123C" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>

        <linearGradient id={idLegA} x1="60" y1="66" x2="89" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF5C85" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>

        <linearGradient id={idLegB} x1="50" y1="66" x2="79" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BE123C" />
          <stop offset="100%" stopColor="#700B2A" />
        </linearGradient>

        <linearGradient id={idSheen} x1="34" y1="28" x2="68" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Emerald-Cut Octagonal Obsidian Crest */}
      <path
        d="M36 10H84L110 36V84L84 110H36L10 84V36Z"
        fill={`url(#${idCrest})`}
        stroke={`url(#${idRim})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Hairline Inner Pavilion Bevel */}
      <path
        d="M39 16H81L104 39V81L81 104H39L16 81V39Z"
        stroke="#FDA4AF"
        strokeOpacity="0.16"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Sculpted 'R' Pillar — Left Sunlit Bevel & Right Garnet Bevel */}
      <polygon points="34,28 42,28 42,92 38,92 34,88" fill={`url(#${idStemL})`} />
      <polygon points="42,28 50,28 50,92 42,92" fill={`url(#${idStemR})`} />

      {/* Sculpted 'R' Upper Crown Arch */}
      <polygon points="42,28 73,28 86,41 71,44 67,40 42,40" fill={`url(#${idCrown})`} />

      {/* Sculpted 'R' Lower Jewel Loop */}
      <polygon points="71,44 86,41 86,55 73,66 50,66 50,55 67,55 71,51" fill={`url(#${idVault})`} />

      {/* Sculpted 'R' Forward Settlement Leg */}
      <polygon points="60,66 70,66 89,92 79,92" fill={`url(#${idLegA})`} />
      <polygon points="50,66 60,66 79,92 71,92" fill={`url(#${idLegB})`} />

      {/* Optical Crown Sheen & Facet Catchlight */}
      <polygon points="34,28 60,28 50,40 34,40" fill={`url(#${idSheen})`} />
      <polyline
        points="34,88 34,28 73,28 86,41"
        stroke="#FFE4E6"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Crisp 4-Point Diamond Star Brilliance on Crown Shoulder */}
      <path
        d="M73 20.5L74.4 26.6L80.5 28L74.4 29.4L73 35.5L71.6 29.4L65.5 28L71.6 26.6Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
    </svg>
  );
}

export default function RubbyLogo({
  variant = 'full',
  size = 'md',
  isLightMode = false,
  className = '',
  showSubtitle = true,
  interactive = false
}: RubbyLogoProps) {
  const [showBrandModal, setShowBrandModal] = useState(false);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [copiedSvg, setCopiedSvg] = useState(false);

  useEffect(() => {
    if (!interactive) return;
    const handleOpenBrandSpec = () => setShowBrandModal(true);
    window.addEventListener('open-rubby-brand-spec', handleOpenBrandSpec);
    return () => window.removeEventListener('open-rubby-brand-spec', handleOpenBrandSpec);
  }, [interactive]);

  const dimensions = {
    xs: { icon: 'w-6 h-6', text: 'text-sm', sub: 'text-[8px]', gap: 'gap-2' },
    sm: { icon: 'w-8 h-8', text: 'text-base', sub: 'text-[9px]', gap: 'gap-2.5' },
    md: { icon: 'w-10 h-10', text: 'text-lg', sub: 'text-[10px]', gap: 'gap-3' },
    lg: { icon: 'w-12 h-12', text: 'text-xl', sub: 'text-xs', gap: 'gap-3.5' },
    xl: { icon: 'w-16 h-16', text: 'text-2xl', sub: 'text-sm', gap: 'gap-4' },
    hero: { icon: 'w-24 h-24', text: 'text-4xl', sub: 'text-base', gap: 'gap-5' }
  }[size];

  const handleCopyColor = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 1800);
  };

  const svgVectorCode = `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="crest" x1="12" y1="10" x2="108" y2="110" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#120D1A" />
      <stop offset="55%" stop-color="#0B0812" />
      <stop offset="100%" stop-color="#1D0813" />
    </linearGradient>
    <linearGradient id="rim" x1="10" y1="10" x2="110" y2="110" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.85" />
      <stop offset="45%" stop-color="#F43F5E" stop-opacity="0.7" />
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.8" />
    </linearGradient>
    <linearGradient id="crown" x1="34" y1="28" x2="86" y2="44" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FF85A1" />
      <stop offset="50%" stop-color="#F43F5E" />
      <stop offset="100%" stop-color="#E11D48" />
    </linearGradient>
    <linearGradient id="vault" x1="50" y1="41" x2="86" y2="66" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#E11D48" />
      <stop offset="55%" stop-color="#BE123C" />
      <stop offset="100%" stop-color="#881337" />
    </linearGradient>
  </defs>
  <path d="M36 10H84L110 36V84L84 110H36L10 84V36Z" fill="url(#crest)" stroke="url(#rim)" stroke-width="2.2" stroke-linejoin="round" />
  <path d="M39 16H81L104 39V81L81 104H39L16 81V39Z" stroke="#FDA4AF" stroke-opacity="0.16" stroke-width="1" stroke-linejoin="round" />
  <polygon points="34,28 42,28 42,92 38,92 34,88" fill="#F43F5E" />
  <polygon points="42,28 50,28 50,92 42,92" fill="#BE123C" />
  <polygon points="42,28 73,28 86,41 71,44 67,40 42,40" fill="url(#crown)" />
  <polygon points="71,44 86,41 86,55 73,66 50,66 50,55 67,55 71,51" fill="url(#vault)" />
  <polygon points="60,66 70,66 89,92 79,92" fill="#F43F5E" />
  <polygon points="50,66 60,66 79,92 71,92" fill="#881337" />
  <path d="M73 20.5L74.4 26.6L80.5 28L74.4 29.4L73 35.5L71.6 29.4L65.5 28L71.6 26.6Z" fill="#FFFFFF" />
</svg>`;

  const handleCopySvg = () => {
    navigator.clipboard?.writeText(svgVectorCode);
    setCopiedSvg(true);
    setTimeout(() => setCopiedSvg(false), 2000);
  };

  const renderEmblem = () => (
    <div className={`relative ${dimensions.icon} shrink-0 group`}>
      <div className="relative w-full h-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-200">
        <RubbyVectorMark className="w-full h-full" isLightMode={isLightMode} />
      </div>
    </div>
  );

  if (variant === 'icon') {
    return (
      <div
        className={`inline-flex items-center ${className} ${interactive ? 'cursor-pointer' : ''}`}
        onClick={interactive ? () => setShowBrandModal(true) : undefined}
        title="Rubby Master Mark"
      >
        {renderEmblem()}
      </div>
    );
  }

  if (variant === 'badge') {
    return (
      <div
        onClick={interactive ? () => setShowBrandModal(true) : undefined}
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 backdrop-blur-md shadow-lg shadow-rose-900/20 ${className} ${interactive ? 'cursor-pointer hover:border-rose-400' : ''}`}
      >
        <div className="w-5 h-5 shrink-0">
          <RubbyVectorMark className="w-full h-full" isLightMode={isLightMode} />
        </div>
        <span className="text-xs font-black tracking-wider text-rose-300 font-sans uppercase">
          Rubby Verified
        </span>
      </div>
    );
  }

  return (
    <>
      <div
        onClick={interactive ? () => setShowBrandModal(true) : undefined}
        className={`inline-flex items-center ${dimensions.gap} ${className} ${interactive ? 'cursor-pointer' : ''}`}
      >
        {renderEmblem()}

        <div className="flex flex-col text-left select-none">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`font-black tracking-[0.16em] ${dimensions.text} font-sans ${
                isLightMode ? 'text-slate-950' : 'text-white'
              }`}
            >
              RUBBY
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-gradient-to-r from-rose-500 to-amber-400 rounded-[1px] inline-block" />
          </div>

          {showSubtitle && variant === 'full' && (
            <span
              className={`hidden sm:block font-bold tracking-[0.22em] uppercase font-sans mt-1 leading-none ${dimensions.sub} ${
                isLightMode ? 'text-slate-500' : 'text-rose-400/90'
              }`}
            >
              Capital & Liquidity
            </span>
          )}
        </div>
      </div>

      {/* BRAND IDENTITY & DESIGN SPEC MODAL */}
      <AnimatePresence>
        {showBrandModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className="relative w-full max-w-2xl bg-[#090C16] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl text-white overflow-hidden max-h-[92vh] overflow-y-auto"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-rose-600/15 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-600/10 rounded-full blur-[90px] pointer-events-none" />

              <button
                type="button"
                onClick={() => setShowBrandModal(false)}
                className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl border border-rose-500/30 p-2 bg-[#101424] shadow-xl shadow-rose-950/60 shrink-0 flex items-center justify-center">
                  <RubbyVectorMark className="w-full h-full" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white font-sans">
                    Rubby Brand Architecture
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">
                    Emerald-Cut Octagonal Crest · Sculpted 'R' Monogram · Pure SVG Vectors
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#121628] to-[#0A0D18] border border-white/5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1">
                    Design Constitution & Geometry
                  </span>
                  <h3 className="text-lg font-bold text-white mb-1.5">
                    The Emerald-Cut Crest & Faceted 'R'
                  </h3>
                  <p className="text-xs text-slate-300 max-w-sm leading-relaxed">
                    Constructed on a 120x120 architectural grid, the chamfered obsidian crest frames a precision-faceted ruby 'R' with a sunlit crown bevel, garnet shadow pavilion, and 4-point shoulder brilliance.
                  </p>
                </div>

                <div className="w-32 h-32 rounded-2xl p-3 bg-[#080B14] border border-rose-500/30 shadow-2xl shadow-rose-900/40 shrink-0 flex items-center justify-center">
                  <RubbyVectorMark className="w-full h-full" />
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
                  <span>Official Palette Tokens</span>
                  <span className="text-[10px] text-slate-500 font-normal">Click to copy hex</span>
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { name: 'Imperial Ruby', hex: '#E11D48', bg: 'bg-[#E11D48]' },
                    { name: 'Crown Rose', hex: '#FF85A1', bg: 'bg-[#FF85A1]' },
                    { name: 'Royal Garnet', hex: '#881337', bg: 'bg-[#881337]' },
                    { name: 'Obsidian Crest', hex: '#0B0812', bg: 'bg-[#0B0812]' }
                  ].map(color => (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() => handleCopyColor(color.hex)}
                      className="p-3 rounded-xl border border-white/10 bg-white/5 hover:border-rose-500/40 text-left transition flex flex-col justify-between cursor-pointer group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className={`w-6 h-6 rounded-lg ${color.bg} border border-white/20 shadow-xs`} />
                        {copiedColor === color.hex ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-white" />
                        )}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">{color.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono block">{color.hex}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-white block">Production Scalable SVG</span>
                  <span className="text-[11px] text-slate-400 block">
                    Sharp at 16px favicon or 4K presentation scale.
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopySvg}
                    className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-rose-600/30 cursor-pointer"
                  >
                    {copiedSvg ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5 text-white" />}
                    <span>{copiedSvg ? 'Copied SVG' : 'Copy SVG'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const blob = new Blob([svgVectorCode], { type: 'image/svg+xml' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'rubby_official_logo.svg';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .SVG</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
