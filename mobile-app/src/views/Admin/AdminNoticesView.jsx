import React, { useState, useEffect } from 'react';
import { Bell, Plus, Pin, Trash2, Send, Loader2 } from 'lucide-react';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/Common/Modal';
import EmptyState from '../../components/Common/EmptyState';

export default function AdminNoticesView() {
  const { showSuccess, showError } = useToast();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPinned, setIsPinned] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const res = await api.get('/notices');
      const data = Array.isArray(res) ? res : res?.data || [];
      setNotices(data);
    } catch (err) {
      console.warn('Could not fetch notices:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNotice = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      showError('Please enter title and announcement content.');
      return;
    }

    try {
      setSubmitting(true);
      await api.post('/notices', {
        title: title.trim(),
        content: content.trim(),
        is_pinned: isPinned,
      });

      showSuccess('Announcement published to resident mobile apps!');
      setTitle('');
      setContent('');
      setIsPinned(true);
      setCreateModalOpen(false);
      fetchNotices();
    } catch (err) {
      showError(err.message || 'Could not publish notice.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
            Announcements & Rules
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Noticeboard 📢
          </h1>
          <p className="font-sans text-xs text-[#64748B] mt-0.5">
            Broadcast emergency alerts and official PG updates
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreateModalOpen(true)}
          className="px-3.5 py-2 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Notice</span>
        </button>
      </div>

      {/* Notices List */}
      <div className="space-y-3">
        {notices.length === 0 ? (
          <EmptyState
            title="No Active Announcements"
            description="Tap 'New Notice' to broadcast your first message to all residents."
            icon={Bell}
            actionLabel="Create First Notice"
            onAction={() => setCreateModalOpen(true)}
          />
        ) : (
          notices.map((n) => (
            <div
              key={n.id}
              className={`p-5 rounded-3xl bg-white border shadow-card space-y-2.5 transition-all ${
                n.is_pinned ? 'border-[#0284C7] ring-1 ring-[#0284C7]/20' : 'border-[#D2E5F8]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {n.is_pinned && <Pin className="w-3.5 h-3.5 text-[#0284C7] fill-[#0284C7]" />}
                  <h3 className="font-display text-sm font-bold text-[#0F172A]">{n.title}</h3>
                </div>

                <span className="text-[10px] font-semibold text-[#64748B] bg-[#F0F6FC] px-2.5 py-0.5 rounded-full">
                  {n.created_at ? new Date(n.created_at).toLocaleDateString('en-IN') : 'Recent'}
                </span>
              </div>

              <p className="font-sans text-xs text-[#475569] leading-relaxed whitespace-pre-line">
                {n.content}
              </p>
            </div>
          ))
        )}
      </div>

      {/* New Notice Modal */}
      <Modal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Broadcast Announcement"
        subtitle="This will appear immediately on resident apps"
      >
        <form onSubmit={handleCreateNotice} className="space-y-4 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Notice Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 🚐 Updated Indus Shuttle Morning Timings / Wi-Fi Maintenance"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-medium focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Message Content
            </label>
            <textarea
              rows={4}
              required
              placeholder="Write the full announcement details here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-medium focus:bg-white focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="w-4 h-4 rounded text-[#0284C7] accent-[#0284C7]"
            />
            <span className="font-bold text-[#0F172A]">Pin this notice to the top of resident feeds</span>
          </label>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setCreateModalOpen(false)}
              className="px-4 py-2 rounded-full border border-[#D2E5F8] text-[#475569] font-bold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold flex items-center gap-1.5 shadow-md active:scale-95 transition-all disabled:opacity-50"
            >
              {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>Publish Notice</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
