import React, { useState, useEffect } from 'react';
import { CreditCard, Download, FileText, RefreshCw, CheckCircle, Clock } from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import PayRentModal from './PayRentModal';
import { api } from '../../services/api';

export default function PaymentHistoryView() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payModalInvoice, setPayModalInvoice] = useState(null);

  const loadInvoices = async () => {
    try {
      const data = await api.getMyInvoices();
      setInvoices(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  const handleDownloadReceipt = async (paymentId) => {
    try {
      await api.downloadReceiptPdf(paymentId);
    } catch (err) {
      alert('Failed to download receipt: ' + err.message);
    }
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            Invoices & Receipts
          </h1>
          <p className="text-xs text-text-secondary">
            Your monthly rent statements and tax receipts
          </p>
        </div>
        <button
          onClick={loadInvoices}
          className="p-2 rounded-xl bg-background-surface2 text-text-secondary hover:text-accent"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex justify-center text-accent">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : invoices.length === 0 ? (
        <div className="p-8 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted">
          No invoices issued yet.
        </div>
      ) : (
        <div className="space-y-4">
          {invoices.map((inv) => (
            <div
              key={inv.id}
              className="p-4 rounded-2xl bg-background-surface1 border border-border shadow-md space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-accent uppercase tracking-wider block">
                    {inv.billing_month} Month
                  </span>
                  <h4 className="text-sm font-black text-text-primary mt-0.5">
                    Invoice #{inv.invoice_number}
                  </h4>
                </div>
                <StatusBadge status={inv.status} />
              </div>

              {/* Breakdown */}
              <div className="p-3 rounded-xl bg-background-surface2 border border-border/60 text-xs space-y-1.5">
                <div className="flex items-center justify-between text-text-secondary">
                  <span>Base Rent</span>
                  <span className="font-bold text-text-primary">
                    ₹{inv.rent_amount.toLocaleString('en-IN')}
                  </span>
                </div>
                {inv.ac_amount > 0 && (
                  <div className="flex items-center justify-between text-text-secondary">
                    <span>Room AC Split</span>
                    <span className="font-bold text-accent">
                      ₹{inv.ac_amount.toLocaleString('en-IN')}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between pt-1.5 border-t border-border font-black text-text-primary">
                  <span>Total Amount</span>
                  <span>₹{inv.total_amount.toLocaleString('en-IN')}</span>
                </div>
                {inv.paid_amount > 0 && (
                  <div className="flex items-center justify-between text-emerald-400 font-bold">
                    <span>Paid</span>
                    <span>-₹{inv.paid_amount.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              {/* Action: Pay Now if balance > 0 */}
              {inv.balance_amount > 0 ? (
                <button
                  onClick={() => setPayModalInvoice(inv)}
                  className="w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-black font-black text-xs shadow-md shadow-accent/20 flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Pay Remaining ₹{inv.balance_amount.toLocaleString('en-IN')}</span>
                </button>
              ) : (
                /* Payments & Receipt Downloads */
                inv.payments?.length > 0 && (
                  <div className="pt-1 space-y-2">
                    {inv.payments.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-background-surface2 text-xs"
                      >
                        <div>
                          <span className="font-bold text-text-primary block">
                            ₹{p.amount.toLocaleString('en-IN')} ({p.payment_method})
                          </span>
                          <span className="text-[10px] text-text-muted font-mono">
                            {p.receipt_number}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDownloadReceipt(p.id)}
                          className="px-3 py-1.5 rounded-lg bg-accent/15 text-accent hover:bg-accent hover:text-black transition-colors text-[11px] font-extrabold flex items-center gap-1"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>PDF Receipt</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          ))}
        </div>
      )}

      {/* Pay Rent Modal */}
      {payModalInvoice && (
        <PayRentModal
          isOpen={!!payModalInvoice}
          onClose={() => setPayModalInvoice(null)}
          invoice={payModalInvoice}
          onSuccess={loadInvoices}
        />
      )}
    </div>
  );
}
