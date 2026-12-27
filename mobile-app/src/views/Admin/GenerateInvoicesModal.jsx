import React, { useState } from 'react';
import { FileText, Loader2, Sparkles } from 'lucide-react';
import Modal from '../../components/Common/Modal';
import { api } from '../../services/api';

export default function GenerateInvoicesModal({ isOpen, onClose, onSuccess }) {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const [billingMonth, setBillingMonth] = useState(currentMonth);
  const [dueDay, setDueDay] = useState(10);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setResult(null);

    try {
      const data = await api.generateMonthlyInvoices(billingMonth, dueDay);
      setResult(data);
      onSuccess?.();
    } catch (err) {
      setError(err.message || 'Invoice generation failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Generate Monthly Invoices"
      subtitle="Creates ₹11,000 rent invoices for active monthly tenants"
    >
      {result ? (
        <div className="text-center py-6 space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
            <FileText className="w-6 h-6" />
          </div>
          <h4 className="text-base font-black text-text-primary">Invoices Processed</h4>
          <p className="text-xs text-text-secondary">
            Generated <strong className="text-emerald-400">{result.created_count} new invoices</strong> for {result.billing_month} ({result.skipped_count} skipped/already existing).
          </p>
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-accent text-black font-extrabold text-xs mt-3"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Billing Month (YYYY-MM)
            </label>
            <input
              type="month"
              required
              value={billingMonth}
              onChange={(e) => setBillingMonth(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Due Date of Month (Default: 10th)
            </label>
            <input
              type="number"
              min="1"
              max="28"
              required
              value={dueDay}
              onChange={(e) => setDueDay(parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary font-bold"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-background-surface2/60 border border-border/60 text-[11px] text-text-muted leading-relaxed">
            💡 <strong>Note:</strong> Invoices are generated idempotently. Running this job will never create duplicate invoices for the same tenant in the same month.
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-accent/25 disabled:opacity-50"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <FileText className="w-4 h-4" />
                <span>Generate Invoices for {billingMonth}</span>
              </>
            )}
          </button>
        </form>
      )}
    </Modal>
  );
}
