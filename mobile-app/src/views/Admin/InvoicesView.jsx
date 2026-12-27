import React, { useState, useEffect } from 'react';
import {
  Receipt,
  Search,
  Filter,
  Plus,
  IndianRupee,
  RefreshCw,
  Zap,
  CheckCircle,
  Clock,
  ChevronRight,
  Download,
} from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import Modal from '../../components/Common/Modal';
import GenerateInvoicesModal from './GenerateInvoicesModal';
import { api } from '../../services/api';

export default function InvoicesView({ onOpenGenerate, onOpenAC, onOpenOfflinePayment }) {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const [invoices, setInvoices] = useState([]);
  const [billingMonth, setBillingMonth] = useState(currentMonth);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  // Selected Invoice for detail view
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [invoiceDetail, setInvoiceDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // Generate Invoices Modal
  const [generateModalOpen, setGenerateModalOpen] = useState(false);

  const loadInvoices = async () => {
    try {
      const data = await api.getInvoices({
        billing_month: billingMonth,
        status: statusFilter,
      });
      setInvoices(data);
    } catch (err) {
      console.error('Failed to load invoices:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInvoices();
  }, [billingMonth, statusFilter]);

  const handleOpenDetail = async (inv) => {
    setSelectedInvoice(inv);
    setDetailLoading(true);
    try {
      const detail = await api.getInvoiceById(inv.id);
      setInvoiceDetail(detail);
    } catch (err) {
      console.error(err);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      {/* Header & Quick Action */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            Rent & AC Billing
          </h1>
          <p className="text-xs text-text-secondary">
            {invoices.length} invoices for {billingMonth}
          </p>
        </div>
        <button
          onClick={() => setGenerateModalOpen(true)}
          className="px-3 py-2 rounded-xl bg-accent text-black font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-accent/20 active:scale-95 transition-transform"
        >
          <Plus className="w-4 h-4" />
          <span>Generate</span>
        </button>
      </div>

      {/* Month Picker & Status Filter */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <input
            type="month"
            value={billingMonth}
            onChange={(e) => setBillingMonth(e.target.value)}
            className="flex-1 px-3 py-2.5 rounded-xl bg-background-surface1 border border-border text-xs text-text-primary font-bold"
          />
          <button
            onClick={onOpenAC}
            className="px-3.5 py-2.5 rounded-xl bg-background-surface1 border border-accent/40 text-accent font-extrabold text-xs flex items-center gap-1.5 whitespace-nowrap"
          >
            <Zap className="w-4 h-4" />
            <span>Enter AC</span>
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {['', 'UNPAID', 'PARTIALLY_PAID', 'PAID'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                statusFilter === st
                  ? 'bg-accent/20 border border-accent/40 text-accent'
                  : 'bg-background-surface1 border border-border text-text-muted hover:text-text-secondary'
              }`}
            >
              {st === '' ? 'All Invoices' : st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Invoices List */}
      {loading ? (
        <div className="py-12 flex justify-center text-accent">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : invoices.length === 0 ? (
        <div className="p-8 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted space-y-3">
          <p>No invoices found for {billingMonth}.</p>
          <button
            onClick={() => setGenerateModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-accent text-black font-extrabold text-xs"
          >
            Generate Invoices for {billingMonth}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {invoices.map((inv) => (
            <div
              key={inv.id}
              onClick={() => handleOpenDetail(inv)}
              className="p-4 rounded-2xl bg-background-surface1 border border-border hover:border-accent/40 cursor-pointer transition-all active:scale-[0.99] shadow-md flex items-center justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-text-primary">
                    {inv.tenant_name}
                  </span>
                  <span className="text-[10px] font-bold text-text-muted">
                    Room {inv.room_number}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-text-secondary">
                  <span>Rent: ₹{inv.rent_amount.toLocaleString('en-IN')}</span>
                  {inv.ac_amount > 0 && (
                    <span className="text-accent font-bold">
                      + AC: ₹{inv.ac_amount.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right space-y-1">
                <div className="text-sm font-black text-text-primary">
                  ₹{inv.total_amount.toLocaleString('en-IN')}
                </div>
                <StatusBadge status={inv.status} size="small" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Invoice Detail Modal */}
      <Modal
        isOpen={!!selectedInvoice}
        onClose={() => {
          setSelectedInvoice(null);
          setInvoiceDetail(null);
        }}
        title={`Invoice ${selectedInvoice?.invoice_number || ''}`}
        subtitle={`${selectedInvoice?.tenant_name} • Room ${selectedInvoice?.room_number} • ${selectedInvoice?.billing_month}`}
      >
        {detailLoading ? (
          <div className="py-12 flex justify-center text-accent">
            <RefreshCw className="w-6 h-6 animate-spin" />
          </div>
        ) : (
          <div className="space-y-5">
            {/* Bill Breakdown Box */}
            <div className="p-4 rounded-2xl bg-background-surface2 border border-border space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Base Rent</span>
                <span className="font-bold text-text-primary">
                  ₹{invoiceDetail?.rent_amount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Room AC Electricity Split</span>
                <span className="font-bold text-accent">
                  ₹{invoiceDetail?.ac_amount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border font-black text-sm text-text-primary">
                <span>Total Invoice Bill</span>
                <span>₹{invoiceDetail?.total_amount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between pt-1 text-emerald-400 font-bold">
                <span>Amount Paid</span>
                <span>₹{invoiceDetail?.paid_amount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between pt-1 text-red-400 font-black">
                <span>Remaining Balance</span>
                <span>₹{invoiceDetail?.balance_amount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Payment Ledger */}
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-text-muted mb-2.5">
                Payment Transactions ({invoiceDetail?.payments?.length || 0})
              </h4>
              {invoiceDetail?.payments?.length === 0 ? (
                <p className="text-xs text-text-muted italic">No payments recorded yet.</p>
              ) : (
                <div className="space-y-2">
                  {invoiceDetail?.payments?.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 rounded-xl bg-background-surface2 border border-border/80 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-black text-text-primary block">
                          ₹{p.amount.toLocaleString('en-IN')} ({p.payment_method})
                        </span>
                        <span className="text-[10px] text-text-muted font-mono">{p.receipt_number}</span>
                      </div>
                      <button
                        onClick={() => api.downloadReceiptPdf(p.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-accent/15 text-accent hover:bg-accent hover:text-black transition-colors text-[10px] font-extrabold flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" />
                        <span>PDF</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action: Record Offline Payment */}
            {invoiceDetail?.balance_amount > 0 && onOpenOfflinePayment && (
              <button
                onClick={() => {
                  const inv = invoiceDetail;
                  setSelectedInvoice(null);
                  onOpenOfflinePayment(inv);
                }}
                className="w-full py-3.5 rounded-xl bg-accent text-black font-black text-xs shadow-lg shadow-accent/25"
              >
                Record Payment (Cash / UPI Direct)
              </button>
            )}
          </div>
        )}
      </Modal>

      {/* Generate Invoices Batch Modal */}
      <GenerateInvoicesModal
        isOpen={generateModalOpen}
        onClose={() => setGenerateModalOpen(false)}
        onSuccess={loadInvoices}
      />
    </div>
  );
}
