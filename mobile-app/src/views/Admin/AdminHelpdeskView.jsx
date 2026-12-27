import React, { useState, useEffect } from 'react';
import {
  Wrench,
  CheckCircle2,
  Clock,
  AlertCircle,
  Zap,
  Droplet,
  Wifi,
  Utensils,
  Sparkles,
  HelpCircle,
  UserCheck,
  Send,
  Loader2,
} from 'lucide-react';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/Common/Modal';
import EmptyState from '../../components/Common/EmptyState';

const CATEGORIES = [
  { id: 'AC', label: 'AC & Cooling', icon: Zap, color: 'text-[#0284C7]' },
  { id: 'PLUMBING', label: 'Plumbing & Water', icon: Droplet, color: 'text-sky-600' },
  { id: 'ELECTRICAL', label: 'Electrical & Lights', icon: Wrench, color: 'text-amber-600' },
  { id: 'WIFI', label: 'Wi-Fi & Internet', icon: Wifi, color: 'text-indigo-600' },
  { id: 'FOOD', label: 'Food & Mess', icon: Utensils, color: 'text-[#FF6B00]' },
  { id: 'CLEANING', label: 'Housekeeping', icon: Sparkles, color: 'text-emerald-600' },
  { id: 'GENERAL', label: 'General / Other', icon: HelpCircle, color: 'text-slate-600' },
];

export default function AdminHelpdeskView() {
  const { showSuccess, showError } = useToast();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await api.get('/complaints');
      const data = Array.isArray(res) ? res : res?.data || [];
      setComplaints(data);
    } catch (err) {
      console.warn('Could not fetch complaints:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResolveTicket = async (statusToSet) => {
    if (!selectedTicket) return;

    try {
      setUpdating(true);
      await api.patch(`/complaints/${selectedTicket.id}`, {
        status: statusToSet,
        resolution_notes: resolutionNotes.trim() || 'Resolved by PG caretaker team.',
      });

      showSuccess(`Ticket marked as ${statusToSet}!`);
      setSelectedTicket(null);
      setResolutionNotes('');
      fetchComplaints();
    } catch (err) {
      showError(err.message || 'Could not update ticket status.');
    } finally {
      setUpdating(false);
    }
  };

  const filtered = complaints.filter(
    (c) => statusFilter === 'ALL' || c.status === statusFilter
  );

  const STATUS_STYLES = {
    OPEN: 'bg-amber-50 text-amber-800 border-amber-200',
    IN_PROGRESS: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
    RESOLVED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
            Caretaker Operations
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Helpdesk Resolution 🛠️
          </h1>
          <p className="font-sans text-xs text-[#64748B] mt-0.5">
            Manage room maintenance and resident service requests
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
          {complaints.filter((c) => c.status !== 'RESOLVED').length} Open
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
        {['ALL', 'OPEN', 'IN_PROGRESS', 'RESOLVED'].map((st) => (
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
            {st === 'ALL' ? 'All' : st === 'OPEN' ? 'Open' : st === 'IN_PROGRESS' ? 'In-Progress' : 'Resolved'}
          </button>
        ))}
      </div>

      {/* Tickets List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <EmptyState
            title="All Clear!"
            description="There are no pending support tickets in this filter."
            icon={CheckCircle2}
          />
        ) : (
          filtered.map((c) => {
            const catObj = CATEGORIES.find((cat) => cat.id === c.category) || CATEGORIES[0];
            const Icon = catObj.icon;

            return (
              <div
                key={c.id}
                className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-center shrink-0">
                      <Icon className={`w-4 h-4 ${catObj.color}`} />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#0F172A]">
                        {c.title}
                      </h3>
                      <span className="text-[10px] text-[#64748B]">
                        Resident: {c.tenant_name || 'Room Resident'} • Room {c.room_number || '101'}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${
                      STATUS_STYLES[c.status] || STATUS_STYLES.OPEN
                    }`}
                  >
                    {c.status.replace('_', ' ')}
                  </span>
                </div>

                <p className="text-xs text-[#475569] bg-[#F0F6FC] p-3 rounded-2xl border border-[#D2E5F8] leading-relaxed">
                  {c.description}
                </p>

                {c.status !== 'RESOLVED' && (
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTicket(c);
                        setResolutionNotes('');
                      }}
                      className="flex-1 py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 shadow-xs transition-all"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Take Action / Resolve</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Resolve Action Modal */}
      <Modal
        isOpen={!!selectedTicket}
        onClose={() => setSelectedTicket(null)}
        title="Resolve Support Ticket"
        subtitle={`Ticket: ${selectedTicket?.title}`}
      >
        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Resolution Note for Resident
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Caretaker replaced the capacitor / Wi-Fi router rebooted..."
              value={resolutionNotes}
              onChange={(e) => setResolutionNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-medium focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              disabled={updating}
              onClick={() => handleResolveTicket('IN_PROGRESS')}
              className="flex-1 py-2.5 rounded-full bg-[#E0F2FE] text-[#0284C7] border border-[#BAE6FD] font-bold text-xs hover:bg-[#BAE6FD]"
            >
              Mark In-Progress
            </button>

            <button
              type="button"
              disabled={updating}
              onClick={() => handleResolveTicket('RESOLVED')}
              className="flex-1 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm"
            >
              {updating ? <Loader2 className="w-3.5 h-3.5 animate-spin mx-auto" /> : 'Mark Resolved'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
