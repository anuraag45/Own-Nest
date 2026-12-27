import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  Plus,
  CheckCircle2,
  Clock,
  Wrench,
  Wifi,
  Droplet,
  Zap,
  Utensils,
  Sparkles,
  Loader2,
  AlertCircle,
  ChevronDown,
  MessageSquare,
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

export default function ResidentHelpdeskView() {
  const { showSuccess, showError } = useToast();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('AC');
  const [priority, setPriority] = useState('MEDIUM');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await api.get('/complaints/my');
      const data = Array.isArray(res) ? res : res?.data || [];
      setComplaints(data);
    } catch (err) {
      console.warn('Could not fetch complaints:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      showError('Please provide a ticket title and description.');
      return;
    }

    try {
      setSubmitting(true);
      await api.post('/complaints', {
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
      });

      showSuccess('Support ticket submitted! PG Caretaker assigned.');
      setTitle('');
      setDescription('');
      setCategory('AC');
      setPriority('MEDIUM');
      setCreateModalOpen(false);
      fetchComplaints();
    } catch (err) {
      showError(err.message || 'Could not submit ticket.');
    } finally {
      setSubmitting(false);
    }
  };

  const STATUS_STYLES = {
    OPEN: 'bg-amber-50 text-amber-800 border-amber-200',
    IN_PROGRESS: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
    RESOLVED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    CLOSED: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
            Support Desk
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Helpdesk & Tickets 🛠️
          </h1>
          <p className="font-sans text-xs text-[#64748B] mt-0.5">
            24/7 PG maintenance, repair, and housekeeping requests
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreateModalOpen(true)}
          className="px-3.5 py-2 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Ticket</span>
        </button>
      </div>

      {/* SLA Commitment Banner */}
      <div className="p-4 rounded-3xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between text-xs">
        <div className="space-y-0.5">
          <span className="font-bold text-[#0F172A] block">24-Hour SLA Resolution</span>
          <span className="text-[10px] text-[#64748B]">All tickets resolved within 24 business hours</span>
        </div>
        <span className="font-bold text-[#0284C7] bg-[#E0F2FE] px-2.5 py-1 rounded-full text-[10px] border border-[#BAE6FD]">
          Live Desk
        </span>
      </div>

      {/* Tickets List */}
      <div className="space-y-3">
        <h2 className="text-[11px] font-bold text-[#475569] uppercase tracking-wider">
          My Support Requests ({complaints.length})
        </h2>

        {complaints.length === 0 ? (
          <EmptyState
            title="No Active Support Tickets"
            description="Facing any issue in your room or food? Tap 'New Ticket' to alert the PG caretaker immediately."
            icon={Wrench}
            actionLabel="Raise First Ticket"
            onAction={() => setCreateModalOpen(true)}
          />
        ) : (
          complaints.map((c) => {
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
                      <h3 className="font-display text-sm font-bold text-[#0F172A] leading-tight">
                        {c.title}
                      </h3>
                      <span className="text-[10px] text-[#64748B]">
                        Category: {catObj.label} • Priority: {c.priority}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider border shrink-0 ${
                      STATUS_STYLES[c.status] || STATUS_STYLES.OPEN
                    }`}
                  >
                    {c.status.replace('_', ' ')}
                  </span>
                </div>

                <p className="text-xs text-[#475569] bg-[#F0F6FC] p-3 rounded-2xl border border-[#D2E5F8] leading-relaxed">
                  {c.description}
                </p>

                {c.resolution_notes && (
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
                    <span className="font-bold block flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Resolution Note from Caretaker:
                    </span>
                    <p className="text-[11px] leading-relaxed">{c.resolution_notes}</p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* New Ticket Modal */}
      <Modal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Raise Support Ticket"
        subtitle="PG caretaker will be dispatched to your room"
      >
        <form onSubmit={handleCreateTicket} className="space-y-4 text-xs">
          {/* Category Selector */}
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
              Issue Category
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {CATEGORIES.map((cat) => {
                const isSelected = category === cat.id;
                const Icon = cat.icon;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`p-2.5 rounded-2xl border flex items-center gap-2 transition-all active:scale-95 text-left ${
                      isSelected
                        ? 'bg-[#E0F2FE] border-[#0284C7] text-[#0369A1] font-bold shadow-2xs'
                        : 'bg-[#F0F6FC] border-[#D2E5F8] text-[#475569] hover:bg-white'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${cat.color}`} />
                    <span className="text-xs truncate">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Ticket Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. AC remote not responding / Geyser water lukewarm"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-medium focus:bg-white focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Detailed Description
            </label>
            <textarea
              rows={3}
              required
              placeholder="Describe what's happening so the technician brings the right tools..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-medium focus:bg-white focus:outline-none"
            />
          </div>

          {/* Priority */}
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Urgency Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['LOW', 'MEDIUM', 'HIGH'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    priority === p
                      ? p === 'HIGH'
                        ? 'bg-rose-50 border-rose-500 text-rose-700'
                        : 'bg-[#0284C7] text-white border-[#0284C7]'
                      : 'bg-[#F0F6FC] border-[#D2E5F8] text-[#475569]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setCreateModalOpen(false)}
              className="px-4 py-2.5 rounded-full border border-[#D2E5F8] text-[#475569] font-bold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold flex items-center gap-1.5 shadow-md active:scale-95 transition-all disabled:opacity-50"
            >
              {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
              <span>Submit Ticket</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
