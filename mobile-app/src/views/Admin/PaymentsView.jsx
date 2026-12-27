import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Download,
  FileText,
  RefreshCw,
  Search,
  CheckCircle,
  ExternalLink,
} from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import { api } from '../../services/api';

export default function PaymentsView() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadPayments = async () => {
    try {
      const data = await api.getPayments();
      setPayments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  const handleDownloadReceipt = async (paymentId) => {
    try {
      await api.downloadReceiptPdf(paymentId);
    } catch (err) {
      alert('Failed to download PDF receipt: ' + err.message);
    }
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            Payments Ledger
          </h1>
          <p className="text-xs text-text-secondary">
            {payments.length} transactions recorded
          </p>
        </div>
        <button
          onClick={loadPayments}
          className="p-2 rounded-xl bg-background-surface2 text-text-secondary hover:text-accent"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Transactions List */}
      {loading ? (
        <div className="py-12 flex justify-center text-accent">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : payments.length === 0 ? (
        <div className="p-8 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted">
          No payment transactions found.
        </div>
      ) : (
        <div className="space-y-3">
          {payments.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-2xl bg-background-surface1 border border-border shadow-md flex items-center justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-text-primary">
                    {p.tenant_name}
                  </span>
                  <StatusBadge status={p.status} size="small" />
                </div>
                <div className="text-[11px] text-text-muted">
                  <span>{p.payment_method}</span>
                  <span className="mx-1.5">•</span>
                  <span className="font-mono text-[10px]">{p.receipt_number}</span>
                </div>
                <div className="text-[10px] text-text-secondary">
                  {new Date(p.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>

              <div className="text-right space-y-2">
                <div className="text-sm font-black text-emerald-400">
                  ₹{p.amount.toLocaleString('en-IN')}
                </div>
                <button
                  onClick={() => handleDownloadReceipt(p.id)}
                  className="px-3 py-1.5 rounded-lg bg-accent/15 text-accent hover:bg-accent hover:text-black transition-colors text-xs font-extrabold flex items-center gap-1.5 ml-auto"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF Receipt</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
