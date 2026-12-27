import React, { useState, useEffect } from 'react';
import { Wrench, Plus, RefreshCw, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import NewComplaintModal from './NewComplaintModal';
import { api } from '../../services/api';

export default function TenantComplaintsView() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newModalOpen, setNewModalOpen] = useState(false);

  const loadComplaints = async () => {
    try {
      const data = await api.getMyComplaints();
      setComplaints(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            Maintenance Helpdesk
          </h1>
          <p className="text-xs text-text-secondary">
            Raise requests and track technician status
          </p>
        </div>
        <button
          onClick={() => setNewModalOpen(true)}
          className="px-3.5 py-2 rounded-xl bg-accent text-black font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-accent/20 active:scale-95 transition-transform"
        >
          <Plus className="w-4 h-4" />
          <span>New Request</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex justify-center text-accent">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : complaints.length === 0 ? (
        <div className="p-8 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted space-y-3">
          <p>No complaints raised yet. All clear!</p>
          <button
            onClick={() => setNewModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-accent text-black font-bold text-xs"
          >
            Raise First Ticket
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {complaints.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-2xl bg-background-surface1 border border-border shadow-md space-y-2.5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-background-surface3 text-text-secondary uppercase">
                    {c.category}
                  </span>
                  <h4 className="text-sm font-black text-text-primary mt-1">
                    {c.title}
                  </h4>
                </div>
                <StatusBadge status={c.status} size="small" />
              </div>

              <p className="text-xs text-text-secondary">
                {c.description}
              </p>

              {c.admin_notes && (
                <div className="p-3 rounded-xl bg-background-surface2 border border-border/80 text-xs text-text-primary space-y-0.5">
                  <span className="text-[10px] font-extrabold text-accent uppercase block">
                    Manager Resolution Note:
                  </span>
                  <p>{c.admin_notes}</p>
                </div>
              )}

              <div className="text-[10px] text-text-muted pt-1 border-t border-border/40">
                Raised on {new Date(c.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Complaint Modal */}
      <NewComplaintModal
        isOpen={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        onSuccess={loadComplaints}
      />
    </div>
  );
}
