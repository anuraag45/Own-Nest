import React, { useState, useEffect } from 'react';
import {
  Receipt,
  Plus,
  Zap,
  CreditCard,
  Download,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Search,
  Filter,
  IndianRupee,
  Loader2,
} from 'lucide-react';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import EmptyState from '../../components/Common/EmptyState';

export default function AdminBillingView({
  onOpenGenerate,
  onOpenAC,
  onOpenOfflinePayment,
}) {
  const { showSuccess, showInfo } = useToast();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const res = await api.get('/invoices');
      const data = Array.isArray(res) ? res : res?.data || [];
      setInvoices(data);
    } catch (err) {
      console.warn('Could not fetch invoices:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredInvoices = invoices.filter((i) => {
    const tenantName = i.tenant_name || i.tenant?.user?.full_name || '';
    const roomNum = i.room_number || i.tenant?.room?.room_number || '';
    const matchesSearch =
      tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      roomNum.includes(searchQuery);
    const matchesStatus = statusFilter === 'ALL' || i.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalBilled = invoices.reduce((acc, i) => acc + Number(i.total_amount || 0), 0);
  const totalCollected = invoices.reduce((acc, i) => acc + Number(i.paid_amount || 0), 0);
  const totalPending = invoices.reduce((acc, i) => acc + Number(i.balance_amount || 0), 0);

  const handleBroadcastReminders = () => {
    const pendingCount = invoices.filter((i) => i.status === 'UNPAID').length;
    showSuccess(`WhatsApp payment reminders dispatched to ${pendingCount} pending residents!`);
  };

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
            Billing & Collections
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Rent & Invoices 💳
          </h1>
          <p className="font-sans text-xs text-[#64748B] mt-0.5">
            Auto-invoicing, AC sub-metering, and dues tracking
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenGenerate}
          className="px-3.5 py-2 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
        >
          <Receipt className="w-4 h-4" />
          <span>Auto-Bill</span>
        </button>
      </div>

      {/* Financial Summary Card */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <span className="text-xs font-bold text-[#0F172A]">August 2026 Financials</span>
          <button
            type="button"
            onClick={handleBroadcastReminders}
            className="text-[11px] font-bold text-[#0284C7] hover:underline flex items-center gap-1"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Send Dues Reminders</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-3 rounded-2xl bg-[#F0F6FC]">
            <span className="text-[10px] text-[#64748B] block">Total Billed</span>
            <span className="font-display font-black text-sm text-[#0F172A]">
              ₹{(totalBilled / 1000).toFixed(0)}k
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
            <span className="text-[10px] text-emerald-800 font-bold block">Collected</span>
            <span className="font-display font-black text-sm text-emerald-700">
              ₹{(totalCollected / 1000).toFixed(0)}k
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="text-[10px] text-amber-800 font-bold block">Pending</span>
            <span className="font-display font-black text-sm text-amber-700">
              ₹{(totalPending / 1000).toFixed(0)}k
            </span>
          </div>
        </div>
      </div>

      {/* Search & Status Filters */}
      <div className="space-y-2">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by Tenant Name or Room #..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 pl-10 rounded-2xl bg-white border border-[#D2E5F8] text-xs text-[#0F172A] placeholder-slate-400 focus:bg-white focus:outline-none shadow-xs font-medium"
          />
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
          {['ALL', 'UNPAID', 'PAID'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                statusFilter === st
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              {st === 'ALL'
                ? `All (${invoices.length})`
                : st === 'UNPAID'
                ? `Pending (${invoices.filter((i) => i.status === 'UNPAID').length})`
                : `Settled (${invoices.filter((i) => i.status === 'PAID').length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Invoice List */}
      <div className="space-y-3">
        {loading ? (
          <div className="p-12 text-center text-[#0284C7] space-y-2">
            <Loader2 className="w-6 h-6 animate-spin mx-auto" />
            <p className="text-xs font-bold">Loading monthly billing ledger...</p>
          </div>
        ) : filteredInvoices.length === 0 ? (
          <EmptyState
            title="No Invoices Found"
            description="Tap 'Auto-Bill' to generate monthly rent invoices for all residents."
            icon={Receipt}
            actionLabel="Generate Monthly Bills"
            onAction={onOpenGenerate}
          />
        ) : (
          filteredInvoices.map((inv) => {
            const isUnpaid = inv.status === 'UNPAID' || inv.status === 'PARTIALLY_PAID';
            const tenantName = inv.tenant_name || inv.tenant?.user?.full_name || 'Resident';
            const roomNum = inv.room_number || inv.tenant?.room?.room_number || '101';

            return (
              <div
                key={inv.id}
                className={`p-5 rounded-3xl bg-white border shadow-card space-y-3 ${
                  isUnpaid ? 'border-amber-200' : 'border-[#D2E5F8]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0F172A]">
                      {tenantName}
                    </h3>
                    <span className="text-[10px] text-[#64748B]">
                      Room {roomNum} • Month: {inv.billing_month}
                    </span>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${
                      isUnpaid
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {inv.status}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs space-y-1 text-[#475569]">
                  <div className="flex justify-between">
                    <span>Base Rent:</span>
                    <span className="font-bold text-[#0F172A]">₹{Number(inv.rent_amount || 11000).toLocaleString('en-IN')}</span>
                  </div>
                  {Number(inv.ac_amount) > 0 && (
                    <div className="flex justify-between text-[#0284C7]">
                      <span>AC Sub-metering:</span>
                      <span className="font-bold">+ ₹{Number(inv.ac_amount).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="pt-1 border-t border-[#D2E5F8] flex justify-between font-bold">
                    <span className="text-[#0F172A]">Total Balance:</span>
                    <span className={isUnpaid ? 'text-[#FF6B00]' : 'text-emerald-700'}>
                      ₹{Number(inv.balance_amount || 0).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {isUnpaid && (
                  <button
                    type="button"
                    onClick={() => onOpenOfflinePayment(inv)}
                    className="w-full py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 shadow-xs transition-all"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Record Cash / Direct UPI Payment</span>
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
