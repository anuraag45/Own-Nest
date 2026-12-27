import React, { useState, useEffect } from 'react';
import { Bell, Plus, Pin, Trash2, RefreshCw, Loader2 } from 'lucide-react';
import Modal from '../../components/Common/Modal';
import { api } from '../../services/api';

export default function NoticesView() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadNotices = async () => {
    try {
      const data = await api.getNotices();
      setNotices(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotices();
  }, []);

  const handleCreateNotice = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.createNotice({ title, content, is_pinned: isPinned });
      setTitle('');
      setContent('');
      setIsPinned(false);
      setNewModalOpen(false);
      loadNotices();
    } catch (err) {
      alert('Failed to post notice: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteNotice = async (id) => {
    if (!confirm('Are you sure you want to delete this notice?')) return;
    try {
      await api.deleteNotice(id);
      loadNotices();
    } catch (err) {
      alert('Failed to delete notice: ' + err.message);
    }
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            Notice Board
          </h1>
          <p className="text-xs text-text-secondary">
            Announcements visible to all tenants
          </p>
        </div>
        <button
          onClick={() => setNewModalOpen(true)}
          className="px-3.5 py-2 rounded-xl bg-accent text-black font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-accent/20"
        >
          <Plus className="w-4 h-4" />
          <span>New Notice</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex justify-center text-accent">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : notices.length === 0 ? (
        <div className="p-8 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted space-y-3">
          <p>No notices posted yet.</p>
          <button
            onClick={() => setNewModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-accent text-black font-bold text-xs"
          >
            Post First Notice
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {notices.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-2xl border shadow-md space-y-2 relative ${
                n.is_pinned
                  ? 'bg-background-surface1 border-accent/40 shadow-accent/5'
                  : 'bg-background-surface1 border-border'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {n.is_pinned && (
                    <span className="p-1 rounded-md bg-accent/15 text-accent">
                      <Pin className="w-3.5 h-3.5" />
                    </span>
                  )}
                  <h4 className="text-sm font-black text-text-primary">{n.title}</h4>
                </div>
                <button
                  onClick={() => handleDeleteNotice(n.id)}
                  className="p-1.5 rounded-lg text-text-muted hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-text-secondary whitespace-pre-line leading-relaxed">
                {n.content}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-border/40 text-[10px] text-text-muted">
                <span>By {n.author_name || 'Management'}</span>
                <span>{new Date(n.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Notice Modal */}
      <Modal
        isOpen={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        title="Post Notice Announcement"
        subtitle="Broadcasts to all tenant mobile apps instantly"
      >
        <form onSubmit={handleCreateNotice} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Notice Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Water Tank Cleaning on Sunday"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Content / Details *
            </label>
            <textarea
              rows={4}
              required
              placeholder="Write announcement details here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none resize-none"
            />
          </div>

          <label className="flex items-center gap-2 text-xs font-bold text-text-primary cursor-pointer">
            <input
              type="checkbox"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="w-4 h-4 accent-accent rounded"
            />
            <span>Pin notice to top of feed</span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-black font-black text-xs shadow-lg shadow-accent/25"
          >
            {submitting ? 'Posting Notice...' : 'Publish Announcement'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
