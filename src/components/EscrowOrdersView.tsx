import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Send,
  Copy,
  Check,
  Eye,
  EyeOff,
  FileText,
  Scale,
  ShoppingBag,
  KeyRound,
  X,
  RefreshCw
} from 'lucide-react';
import { Currency, EscrowOrder, EscrowStatus, UserProfile } from '../types';

interface EscrowOrdersViewProps {
  orders: EscrowOrder[];
  userProfile: UserProfile;
  onReleaseFunds: (orderId: string) => void;
  onOpenDispute: (orderId: string, reason: string) => void;
  onResolveDisputeDemo: (orderId: string, resolution: 'refund' | 'release') => void;
  onDeliverAsset: (orderId: string, credential: string) => void;
  onSendMessage: (orderId: string, text: string) => void;
  onViewReceipt: (order: EscrowOrder) => void;
  onBrowseMarketplace: () => void;
  isLightMode?: boolean;
}

const STATUS_FILTERS: { id: 'all' | 'active' | 'completed' | 'disputed'; label: string }[] = [
  { id: 'all', label: 'All Orders' },
  { id: 'active', label: 'Active Escrow' },
  { id: 'completed', label: 'Completed' },
  { id: 'disputed', label: 'Disputed / Refunded' }
];

export default function EscrowOrdersView({
  orders,
  userProfile,
  onReleaseFunds,
  onOpenDispute,
  onResolveDisputeDemo,
  onDeliverAsset,
  onSendMessage,
  onViewReceipt,
  onBrowseMarketplace,
  isLightMode = false
}: EscrowOrdersViewProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed' | 'disputed'>('all');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(orders[0]?.id || null);
  const [revealedOrders, setRevealedOrders] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [disputeModalOrderId, setDisputeModalOrderId] = useState<string | null>(null);
  const [disputeReason, setDisputeReason] = useState('Code already redeemed / invalid region');
  const [merchantCredentialInput, setMerchantCredentialInput] = useState('');
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      if (statusFilter === 'active') return o.status === 'escrow_locked' || o.status === 'asset_delivered';
      if (statusFilter === 'completed') return o.status === 'completed';
      if (statusFilter === 'disputed') return o.status === 'disputed' || o.status === 'refunded';
      return true;
    });
  }, [orders, statusFilter]);

  const selectedOrder = useMemo(() => {
    return (
      filteredOrders.find(o => o.id === selectedOrderId) ||
      orders.find(o => o.id === selectedOrderId) ||
      filteredOrders[0] ||
      null
    );
  }, [filteredOrders, orders, selectedOrderId]);

  const formatCountdown = (isoExpiry: string) => {
    const diff = new Date(isoExpiry).getTime() - nowMs;
    if (diff <= 0) return 'SLA Window Elapsed';
    const mins = Math.floor(diff / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    return `${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s left`;
  };

  const getStatusBadge = (status: EscrowStatus) => {
    switch (status) {
      case 'escrow_locked':
        return { text: 'Escrow Locked', cls: 'bg-amber-500/15 text-amber-500 border-amber-500/25' };
      case 'asset_delivered':
        return { text: 'Delivered · Inspect', cls: 'bg-sky-500/15 text-sky-400 border-sky-500/25' };
      case 'completed':
        return { text: 'Released & Settled', cls: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/25' };
      case 'disputed':
        return { text: '15m SLA Dispute', cls: 'bg-rose-500/15 text-rose-500 border-rose-500/25' };
      case 'refunded':
        return { text: 'Refunded to Wallet', cls: 'bg-slate-500/15 text-slate-400 border-slate-500/25' };
    }
  };

  const handleCopyCredential = (id: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !chatInput.trim()) return;
    onSendMessage(selectedOrder.id, chatInput.trim());
    setChatInput('');
  };

  const handleDisputeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!disputeModalOrderId || !disputeReason.trim()) return;
    onOpenDispute(disputeModalOrderId, disputeReason.trim());
    setDisputeModalOrderId(null);
  };

  const handleDeliverSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !merchantCredentialInput.trim()) return;
    onDeliverAsset(selectedOrder.id, merchantCredentialInput.trim());
    setMerchantCredentialInput('');
  };

  const activeCount = orders.filter(
    o => o.status === 'escrow_locked' || o.status === 'asset_delivered' || o.status === 'disputed'
  ).length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl border smoked-glass flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-500">
            <Lock className="w-3.5 h-3.5" />
            <span>P2P Hardware Escrow & 15-Min Dispute Arbitration</span>
          </div>
          <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isLightMode ? 'text-slate-950' : 'text-white'}`}>
            Escrow Protection & Order Verification
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Inspect delivered digital codes and virtual numbers before releasing locked funds. Open instant arbitration with dedicated human mediators if a credential fails.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <span className="text-xs font-mono text-slate-400 mr-2">
            Active Holds: <strong className="text-rose-500">{activeCount}</strong>
          </span>
          <button
            type="button"
            onClick={onBrowseMarketplace}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-2 transition shadow-lg shadow-rose-600/25 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Browse Marketplace</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {STATUS_FILTERS.map(f => {
          const active = statusFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                active
                  ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/30'
                  : 'smoked-glass-inset border text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Split Workspace */}
      {filteredOrders.length === 0 ? (
        <div className="p-10 rounded-3xl border smoked-glass text-center space-y-3">
          <ShieldCheck className="w-8 h-8 text-emerald-500 mx-auto" />
          <p className="text-sm font-bold">No escrow orders in this category.</p>
          <button
            type="button"
            onClick={onBrowseMarketplace}
            className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
          >
            Explore Digital Marketplace
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Orders List */}
          <div className="lg:col-span-5 space-y-2.5">
            {filteredOrders.map(order => {
              const badge = getStatusBadge(order.status);
              const isSelected = selectedOrder?.id === order.id;
              const symbol = order.currency === Currency.NGN ? '₦' : 'GH₵';

              return (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                    isSelected
                      ? 'border-rose-500 bg-rose-500/12'
                      : 'smoked-glass hover:border-rose-500/35'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono text-slate-400 block">
                        {order.orderRef} · {order.role === 'buyer' ? 'Buying' : 'Selling'}
                      </span>
                      <h4 className={`text-sm font-bold truncate ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                        {order.itemTitle}
                      </h4>
                    </div>
                    <span className={`px-2 py-0.5 rounded-lg border text-[10px] font-mono font-bold shrink-0 ${badge.cls}`}>
                      {badge.text}
                    </span>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">
                      {order.counterpartyName}
                    </span>
                    <span className="font-black text-rose-500">
                      {symbol}
                      {order.amount.toLocaleString()}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Order Detail & P2P Chat */}
          {selectedOrder && (
            <div className="lg:col-span-7 p-6 rounded-3xl border smoked-glass space-y-5">
              {/* Top Summary */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-white/5">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                    <span>Order Ref: {selectedOrder.orderRef}</span>
                    <span>·</span>
                    <span>{new Date(selectedOrder.createdAt).toLocaleString()}</span>
                  </div>
                  <h3 className={`text-lg font-black mt-1 ${isLightMode ? 'text-slate-950' : 'text-white'}`}>
                    {selectedOrder.itemTitle}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">
                    Counterparty: <strong className={isLightMode ? 'text-slate-800' : 'text-slate-200'}>{selectedOrder.counterpartyName}</strong>
                    {selectedOrder.counterpartyVerified ? ' (Verified Merchant)' : ''}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Escrow Amount</span>
                  <span className="text-2xl font-black font-mono text-rose-500 tabular-nums">
                    {selectedOrder.currency === Currency.NGN ? '₦' : 'GH₵'}
                    {selectedOrder.amount.toLocaleString()}
                  </span>
                  {(selectedOrder.status === 'escrow_locked' || selectedOrder.status === 'asset_delivered') && (
                    <span className="text-[11px] font-mono text-amber-500 flex items-center justify-end gap-1 mt-1">
                      <Clock className="w-3 h-3" />
                      {formatCountdown(selectedOrder.escrowExpiresAt)}
                    </span>
                  )}
                </div>
              </div>

              {/* Escrow Progress Stepper */}
              <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 font-bold text-center">
                  1. Funds Locked
                </div>
                <div
                  className={`p-2.5 rounded-xl border font-bold text-center ${
                    ['asset_delivered', 'completed', 'disputed', 'refunded'].includes(selectedOrder.status)
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                      : 'bg-black/5 dark:bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  2. Asset Delivered
                </div>
                <div
                  className={`p-2.5 rounded-xl border font-bold text-center ${
                    selectedOrder.status === 'completed'
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                      : selectedOrder.status === 'disputed'
                        ? 'bg-rose-500/10 border-rose-500/25 text-rose-500'
                        : selectedOrder.status === 'refunded'
                          ? 'bg-slate-500/10 border-slate-500/25 text-slate-400'
                          : 'bg-black/5 dark:bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  {selectedOrder.status === 'disputed'
                    ? '3. In Arbitration'
                    : selectedOrder.status === 'refunded'
                      ? '3. Refunded'
                      : '3. Funds Released'}
                </div>
              </div>

              {/* Delivered Digital Credential Vault */}
              {selectedOrder.deliveredCredential ? (
                <div
                  className={`p-4 rounded-2xl border space-y-2.5 ${
                    isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#090C18] border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5" />
                      Delivered Digital Credential
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedOrders(prev => ({ ...prev, [selectedOrder.id]: !prev[selectedOrder.id] }))
                      }
                      className="text-[11px] font-mono font-bold text-rose-500 flex items-center gap-1 cursor-pointer"
                    >
                      {revealedOrders[selectedOrder.id] ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hide Code</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Reveal Code</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-black/5 dark:bg-white/5 font-mono text-sm font-bold">
                    <span className="truncate tracking-wider">
                      {revealedOrders[selectedOrder.id]
                        ? selectedOrder.deliveredCredential
                        : '••••-••••-••••-' + selectedOrder.deliveredCredential.slice(-4)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyCredential(selectedOrder.id, selectedOrder.deliveredCredential || '')
                      }
                      className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      {copiedId === selectedOrder.id ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl border border-dashed border-amber-500/30 bg-amber-500/5 space-y-3">
                  <p className="text-xs text-amber-500 font-semibold flex items-center gap-2">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>Awaiting seller delivery into escrow vault.</span>
                  </p>
                  {userProfile.role === 'merchant' && selectedOrder.status === 'escrow_locked' && (
                    <form onSubmit={handleDeliverSubmit} className="flex gap-2">
                      <input
                        type="text"
                        value={merchantCredentialInput}
                        onChange={e => setMerchantCredentialInput(e.target.value)}
                        placeholder="Enter gift card PIN / virtual number..."
                        className={`flex-1 px-3 py-2 rounded-xl border text-xs font-mono ${
                          isLightMode ? 'bg-white border-slate-200' : 'bg-[#090C18] border-white/10'
                        }`}
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                      >
                        Deliver Credential
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Action Controls */}
              {selectedOrder.status === 'asset_delivered' && (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onReleaseFunds(selectedOrder.id)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-600/20 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verify & Release Escrow Funds</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDisputeModalOrderId(selectedOrder.id)}
                    className="py-2.5 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-500 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>Open 15m Dispute</span>
                  </button>
                </div>
              )}

              {selectedOrder.status === 'escrow_locked' && (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setDisputeModalOrderId(selectedOrder.id)}
                    className="py-2 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-500 text-xs font-bold flex items-center gap-2 cursor-pointer"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>Cancel / Flag Unresponsive Seller</span>
                  </button>
                </div>
              )}

              {selectedOrder.status === 'disputed' && (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/25 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-rose-500 flex items-center gap-1.5">
                        <Scale className="w-4 h-4" />
                        Rubby 15-Minute Arbitration Active
                      </span>
                      <p className="text-xs text-slate-400 mt-1">
                        Reason: {selectedOrder.disputeReason}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onResolveDisputeDemo(selectedOrder.id, 'refund')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Simulate Arbitrator Refund to Buyer</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onResolveDisputeDemo(selectedOrder.id, 'release')}
                      className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold cursor-pointer"
                    >
                      Simulate Release to Seller
                    </button>
                  </div>
                </div>
              )}

              {selectedOrder.status === 'completed' && (
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                  <span className="text-xs font-bold text-emerald-500 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Escrow settled cleanly. Funds disbursed to merchant.
                  </span>
                  <button
                    type="button"
                    onClick={() => onViewReceipt(selectedOrder)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Official Receipt</span>
                  </button>
                </div>
              )}

              {/* P2P Escrow Chat Thread */}
              <div className="pt-3 border-t border-slate-100 dark:border-white/5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">Encrypted P2P Order Thread</span>
                  <span className="text-[10px] font-mono text-slate-400">Logged for dispute audit</span>
                </div>

                <div
                  className={`p-3.5 rounded-2xl border max-h-56 overflow-y-auto space-y-2.5 ${
                    isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#090C18] border-white/5'
                  }`}
                >
                  {selectedOrder.messages.map(msg => {
                    const isYou = msg.sender === 'you';
                    const isMediator = msg.sender === 'mediator';
                    return (
                      <div key={msg.id} className={`flex flex-col ${isYou ? 'items-end' : 'items-start'}`}>
                        <div
                          className={`max-w-[85%] px-3.5 py-2 rounded-2xl text-xs leading-relaxed ${
                            isMediator
                              ? 'bg-amber-500/15 border border-amber-500/30 text-amber-400'
                              : isYou
                                ? 'bg-rose-600 text-white'
                                : isLightMode
                                  ? 'bg-white border border-slate-200 text-slate-800'
                                  : 'bg-white/10 text-slate-200'
                          }`}
                        >
                          {isMediator && (
                            <span className="block text-[9px] font-mono font-bold uppercase tracking-wider mb-0.5 text-amber-500">
                              Rubby Mediator
                            </span>
                          )}
                          <span>{msg.text}</span>
                        </div>
                        <span className="text-[9px] font-mono text-slate-400 mt-0.5 px-1">
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <form onSubmit={handleChatSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    placeholder="Message counterparty or attach verification note..."
                    className={`flex-1 px-3.5 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:border-rose-500 ${
                      isLightMode ? 'bg-white border-slate-200 text-slate-900' : 'bg-white/5 border-white/10 text-white'
                    }`}
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Dispute Modal */}
      <AnimatePresence>
        {disputeModalOrderId && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className={`w-full max-w-md rounded-3xl p-6 border smoked-glass-strong space-y-4 ${
                isLightMode ? 'text-slate-900' : 'text-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold flex items-center gap-2 text-rose-500">
                  <AlertTriangle className="w-4 h-4" />
                  Open 15-Minute Escrow Dispute
                </h3>
                <button
                  type="button"
                  onClick={() => setDisputeModalOrderId(null)}
                  className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleDisputeSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">Dispute Reason</label>
                  <select
                    value={disputeReason}
                    onChange={e => setDisputeReason(e.target.value)}
                    className={`w-full px-3 py-2.5 rounded-xl border ${
                      isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#12182B] border-white/10'
                    }`}
                  >
                    <option value="Code already redeemed / invalid region">Code already redeemed / invalid region</option>
                    <option value="Card face value lower than advertised">Card face value lower than advertised</option>
                    <option value="Virtual SMS OTP never arrived">Virtual SMS OTP never arrived</option>
                    <option value="Seller unresponsive beyond SLA window">Seller unresponsive beyond SLA window</option>
                  </select>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Funds remain frozen in Rubby Escrow. A compliance arbitrator joins the chat thread immediately with a 15-minute resolution SLA.
                </p>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setDisputeModalOrderId(null)}
                    className={`flex-1 py-2.5 rounded-xl font-bold cursor-pointer ${
                      isLightMode ? 'bg-slate-100 text-slate-700' : 'bg-white/10 text-slate-200'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer"
                  >
                    Freeze Funds & Escalate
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
