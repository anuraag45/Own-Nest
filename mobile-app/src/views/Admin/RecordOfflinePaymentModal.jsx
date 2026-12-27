import React, { useState } from 'react';
import { CreditCard, Loader2, CheckCircle, IndianRupee } from 'lucide-react';
import Modal from '../../components/Common/Modal';
import { api } from '../../services/api';

export default function RecordOfflinePaymentModal({ isOpen, onClose, invoice, onSuccess }) {
  const [amount, setAmount] = useState(invoice?.balance_amount?.toString() || '11000');
  const [paymentMethod, setPaymentMethod] = useState('UPI_DIRECT');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!invoice) return;
    setSubmitting(true);
    setError(null);

    try {
      await api.recordOfflinePayment(
        invoice.id,
        parseFloat(amount),
        paymentMethod,
        notes || `Offline payment via ${paymentMethod}`
      );
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err.message || 'Payment recording failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Record Offline Payment"
      subtitle={`Invoice ${invoice?.invoice_number || ''} • Tenant: ${invoice?.tenant_name || ''}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400">
            {error}
          </div>
        )}

        <div className="p-3.5 rounded-2xl bg-background-surface2 border border-border/80 flex items-center justify-between text-xs">
          <span className="text-text-muted font-bold uppercase">Remaining Due</span>
          <span className="text-base font-black text-red-400">
            ₹{(invoice?.balance_amount || 0).toLocaleString('en-IN')}
          </span>
        </div>

        <div>
          <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
            Amount Received (INR) *
          </label>
          <input
            type="number"
            step="0.01"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-sm text-text-primary font-black focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
            Payment Mode *
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
          >
            <option value="UPI_DIRECT">Direct UPI (GPay / PhonePe / QR)</option>
            <option value="CASH">Cash in Hand</option>
            <option value="BANK_TRANSFER">Bank IMPS / NEFT Transfer</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
            Transaction Reference / Notes
          </label>
          <input
            type="text"
            placeholder="e.g. UPI Ref #4235892348"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting || !amount}
          className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-accent/25 disabled:opacity-50"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <CheckCircle className="w-4 h-4" />
              <span>Record Payment & Issue Receipt</span>
            </>
          )}
        </button>
      </form>
    </Modal>
  );
}
