import React, { useState, useEffect } from 'react';
import { Wrench, CheckCircle2, Clock, MessageSquare, RefreshCw, AlertCircle } from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import Modal from '../../components/Common/Modal';
import { api } from '../../services/api';

export default function ComplaintsView() {
  const [complaints, setComplaints] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [newStatus, setNewStatus] = useState('IN_PROGRESS');
  const [adminNotes, setAdminNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadComplaints = async () => {
    try {
      const data = await api.getComplaints({ status: statusFilter });
      setComplaints(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, [statusFilter]);

  const handleOpenUpdate = (comp) => {
    setSelectedComplaint(comp);
    setNewStatus(comp.status === 'OPEN' ? 'IN_PROGRESS' : comp.status);
    setAdminNotes(comp.admin_notes || '');
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.updateComplaintStatus(selectedComplaint.id, newStatus, adminNotes);
      setSelectedComplaint(null);
      loadComplaints();
    } catch (err) {
      alert('Failed to update complaint: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            Maintenance Helpdesk
          </h1>
          <p className="text-xs text-text-secondary">
            {complaints.length} tickets recorded
          </p>
        </div>
        <button
          onClick={loadComplaints}
          className="p-2 rounded-xl bg-background-surface2 text-text-secondary hover:text-accent"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {['', 'OPEN', 'IN_PROGRESS', 'RESOLVED'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
              statusFilter === st
                ? 'bg-accent/20 border border-accent/40 text-accent'
                : 'bg-background-surface1 border border-border text-text-muted hover:text-text-secondary'
            }`}
          >
            {st === '' ? 'All Tickets' : st.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Complaints List */}
      {loading ? (
        <div className="py-12 flex justify-center text-accent">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : complaints.length === 0 ? (
        <div className="p-8 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted">
          No complaints found matching filter.
        </div>
      ) : (
        <div className="space-y-3">
          {complaints.map((c) => (
            <div
              key={c.id}
              onClick={() => handleOpenUpdate(c)}
              className="p-4 rounded-2xl bg-background-surface1 border border-border hover:border-accent/40 cursor-pointer shadow-md space-y-2.5 transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-background-surface3 text-text-secondary">
                      {c.category}
                    </span>
                    <span className="text-xs text-text-muted font-semibold">
                      Room {c.room_number || 'N/A'} • {c.tenant_name}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-text-primary mt-1">
                    {c.title}
                  </h4>
                </div>
                <StatusBadge status={c.status} size="small" />
              </div>

              <p className="text-xs text-text-secondary line-clamp-2">
                {c.description}
              </p>

              {c.admin_notes && (
                <div className="p-2.5 rounded-xl bg-background-surface2 border border-border/60 text-[11px] text-text-muted flex items-start gap-2">
                  <span className="font-bold text-accent">Manager Note:</span>
                  <span>{c.admin_notes}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Update Complaint Modal */}
      <Modal
        isOpen={!!selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        title="Update Maintenance Ticket"
        subtitle={`Room ${selectedComplaint?.room_number || ''} • ${selectedComplaint?.tenant_name || ''}`}
      >
        <form onSubmit={handleUpdateStatus} className="space-y-4">
          <div className="p-3.5 rounded-2xl bg-background-surface2 border border-border/80 space-y-1">
            <h5 className="text-xs font-black text-text-primary">{selectedComplaint?.title}</h5>
            <p className="text-xs text-text-secondary">{selectedComplaint?.description}</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Update Status *
            </label>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="OPEN">OPEN</option>
              <option value="IN_PROGRESS">IN PROGRESS</option>
              <option value="RESOLVED">RESOLVED</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Resolution Notes (Visible to Tenant)
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Electrician visited and repaired the switch."
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-black font-black text-xs shadow-lg shadow-accent/25"
          >
            {submitting ? 'Updating...' : 'Save Ticket Status'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
