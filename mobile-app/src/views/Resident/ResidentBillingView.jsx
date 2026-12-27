import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Download,
  CheckCircle2,
  Clock,
  Zap,
  ArrowRight,
  Receipt,
  FileText,
  ShieldCheck,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import PayModal from './PayModal';
import EmptyState from '../../components/Common/EmptyState';

export default function ResidentBillingView() {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const res = await api.get('/invoices/my');
      const data = Array.isArray(res) ? res : res?.data || [];
      setInvoices(data);
    } catch (err) {
      console.warn('Could not fetch resident invoices:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPay = (inv) => {
    setSelectedInvoice(inv);
    setPayModalOpen(true);
  };

  const handleDownloadReceipt = (inv) => {
    window.open(`${api.getBaseUrl()}/payments/${inv.id}/receipt.pdf`, '_blank');
  };

  const unpaidInvoices = invoices.filter((i) => i.status === 'UNPAID' || i.status === 'PARTIALLY_PAID');
  const paidInvoices = invoices.filter((i) => i.status === 'PAID');

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
          Financial Ledger
        </span>
        <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
          Rent & Invoices 💳
        </h1>
        <p className="font-sans text-xs text-[#64748B] mt-0.5">
          View monthly rent statements, AC sub-metering, and official tax receipts
        </p>
      </div>

      {/* Unsettled Invoices */}
      {unpaidInvoices.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-[11px] font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>Pending Invoices ({unpaidInvoices.length})</span>
          </h2>

          {unpaidInvoices.map((inv) => (
            <div
              key={inv.id}
              className="p-5 rounded-3xl bg-white border border-amber-200 shadow-card space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[#0F172A]">
                  Month: {inv.billing_month}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 uppercase">
                  Due {inv.due_date}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs space-y-1.5">
                <div className="flex justify-between text-[#475569]">
                  <span>Bed Rent:</span>
                  <span className="font-bold text-[#0F172A]">₹{Number(inv.rent_amount).toLocaleString('en-IN')}</span>
                </div>
                {Number(inv.ac_amount) > 0 && (
                  <div className="flex justify-between text-[#0284C7]">
                    <span className="flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      AC Sub-Meter Split:
                    </span>
                    <span className="font-bold">+ ₹{Number(inv.ac_amount).toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="pt-1.5 border-t border-[#D2E5F8] flex justify-between font-bold text-sm">
                  <span className="text-[#0F172A]">Balance Payable:</span>
                  <span className="text-[#FF6B00]">₹{Number(inv.balance_amount).toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleOpenPay(inv)}
                className="w-full py-3 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all"
              >
                <CreditCard className="w-4 h-4" />
                <span>Pay ₹{Number(inv.balance_amount).toLocaleString('en-IN')}</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Past Settled Receipts */}
      <div className="space-y-3">
        <h2 className="text-[11px] font-bold text-[#475569] uppercase tracking-wider">
          Payment History & Receipts
        </h2>

        {paidInvoices.length === 0 && unpaidInvoices.length === 0 ? (
          <EmptyState
            title="No Invoices Issued Yet"
            description="Your monthly rent invoice will appear here on the 1st of every month."
            icon={Receipt}
          />
        ) : paidInvoices.length === 0 ? (
          <p className="text-xs text-[#64748B] italic">No completed payments yet.</p>
        ) : (
          paidInvoices.map((inv) => (
            <div
              key={inv.id}
              className="p-4 rounded-2xl bg-white border border-[#D2E5F8] shadow-card flex items-center justify-between gap-3"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold text-[#0F172A]">
                    {inv.billing_month} Rent
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    PAID
                  </span>
                </div>
                <p className="text-xs text-[#64748B] font-semibold">
                  ₹{Number(inv.total_amount).toLocaleString('en-IN')} • Invoice #{inv.invoice_number || 'INV'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleDownloadReceipt(inv)}
                className="px-3.5 py-2 rounded-xl bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0284C7] font-bold text-xs flex items-center gap-1.5 active:scale-95 transition-all shadow-2xs shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Receipt</span>
              </button>
            </div>
          ))
        )}
      </div>

      {/* Security Deposit Badge */}
      <div className="p-4 rounded-3xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between text-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-white border border-[#D2E5F8] flex items-center justify-center text-[#0284C7]">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-[#0F172A] block">Security Deposit</span>
            <span className="text-[10px] text-[#64748B]">100% Refundable at move-out</span>
          </div>
        </div>
        <span className="font-display font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          ₹11,000 Verified
        </span>
      </div>

      {/* Payment Modal */}
      {selectedInvoice && (
        <PayModal
          isOpen={payModalOpen}
          onClose={() => setPayModalOpen(false)}
          invoice={selectedInvoice}
          onSuccess={() => {
            setPayModalOpen(false);
            fetchInvoices();
          }}
        />
      )}
    </div>
  );
}
