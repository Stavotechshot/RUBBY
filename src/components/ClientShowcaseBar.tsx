import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  ArrowDownLeft,
  ArrowRightLeft,
  FileText,
  Smartphone
} from 'lucide-react';

interface ClientShowcaseBarProps {
  onSimulateTrade: () => void;
  onSimulateDeposit: () => void;
  onSimulateBill: () => void;
  onOpenDueDiligence: () => void;
  onOpenBrandSpec: () => void;
  isLightMode?: boolean;
}

export default function ClientShowcaseBar({
  onSimulateTrade,
  onSimulateDeposit,
  onSimulateBill,
  onOpenDueDiligence,
  onOpenBrandSpec,
  isLightMode = false
}: ClientShowcaseBarProps) {
  return (
    <div className="rounded-2xl border smoked-glass p-3 transition-colors">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
        {/* Left: Workspace Simulation Header */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-rose-500/15 text-rose-500 border border-rose-500/25 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs">
              <span className={`font-bold tracking-tight ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                Interactive Demo Sandbox
              </span>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="text-[11px] font-medium text-rose-500">Live Simulation Controls</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              Test instant card liquidation, Providus NIP bank deposits, and utility token receipts.
            </p>
          </div>
        </div>

        {/* Right: Quick Simulation Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto shrink-0">
          <button
            type="button"
            onClick={onSimulateTrade}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm shadow-rose-600/25 cursor-pointer whitespace-nowrap"
            title="Demonstrate instant card trade with live receipt"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span>Test $100 Card Trade</span>
          </button>

          <button
            type="button"
            onClick={onSimulateDeposit}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer border smoked-glass-inset text-emerald-600 dark:text-emerald-400 hover:border-emerald-500/35 whitespace-nowrap"
            title="Simulate incoming bank transfer via Providus NUBAN"
          >
            <ArrowDownLeft className="w-3.5 h-3.5" />
            <span>Test NIP +₦50,000</span>
          </button>

          <button
            type="button"
            onClick={onSimulateBill}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer border smoked-glass-inset text-amber-600 dark:text-amber-400 hover:border-amber-500/35 whitespace-nowrap"
            title="Simulate electricity meter token purchase"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Test Bill Recharge</span>
          </button>

          <button
            type="button"
            onClick={onOpenDueDiligence}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer border smoked-glass-inset text-slate-700 dark:text-slate-300 hover:border-rose-500/35 whitespace-nowrap"
            title="Open institutional regulatory & SLA specifications"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-rose-500" />
            <span className="hidden sm:inline">Due Diligence</span>
          </button>

          <button
            type="button"
            onClick={onOpenBrandSpec}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer border smoked-glass-inset text-slate-700 dark:text-slate-300 hover:border-amber-500/35 whitespace-nowrap"
            title="Open Rubby Brand Architecture & Vector Spec"
          >
            <FileText className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden xl:inline">Brand Spec</span>
          </button>
        </div>
      </div>
    </div>
  );
}
