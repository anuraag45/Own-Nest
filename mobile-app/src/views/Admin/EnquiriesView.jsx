import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, CheckCircle, RefreshCw, Sparkles, Mail } from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import { api } from '../../services/api';

export default function EnquiriesView() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadEnquiries = async () => {
    try {
      const data = await api.getEnquiries();
      setEnquiries(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await api.updateEnquiryStatus(id, newStatus);
      loadEnquiries();
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    }
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            Website Leads & Visits
          </h1>
          <p className="text-xs text-text-secondary">
            {enquiries.length} public website inquiries
          </p>
        </div>
        <button
          onClick={loadEnquiries}
          className="p-2 rounded-xl bg-background-surface2 text-text-secondary hover:text-accent"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex justify-center text-accent">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : enquiries.length === 0 ? (
        <div className="p-8 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted">
          No website enquiries received yet.
        </div>
      ) : (
        <div className="space-y-3">
          {enquiries.map((e) => (
            <div
              key={e.id}
              className="p-4 rounded-2xl bg-background-surface1 border border-border space-y-3 shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-black text-text-primary">{e.full_name}</h4>
                  <div className="flex items-center gap-2 text-xs text-text-muted mt-0.5">
                    <span>{e.phone}</span>
                    <span>•</span>
                    <span className="text-accent font-bold">{e.room_preference}</span>
                  </div>
                </div>
                <StatusBadge status={e.status} size="small" />
              </div>

              {e.message && (
                <p className="text-xs text-text-secondary bg-background-surface2 p-2.5 rounded-xl">
                  "{e.message}"
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-border/40">
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${e.phone}`}
                    className="p-2 rounded-xl bg-background-surface2 text-accent hover:bg-accent hover:text-black transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={`https://wa.me/${e.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(e.full_name)},%20this%20is%20Own%20Nest%20PG%20Shilaj.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-background-surface2 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  {e.status === 'NEW' && (
                    <button
                      onClick={() => handleUpdateStatus(e.id, 'CONTACTED')}
                      className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30"
                    >
                      Mark Contacted
                    </button>
                  )}
                  {e.status !== 'CONVERTED' && (
                    <button
                      onClick={() => handleUpdateStatus(e.id, 'CONVERTED')}
                      className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                    >
                      Mark Converted
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
