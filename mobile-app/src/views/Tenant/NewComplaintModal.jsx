import React, { useState } from 'react';
import { Wrench, Loader2, AlertCircle } from 'lucide-react';
import Modal from '../../components/Common/Modal';
import { api } from '../../services/api';

export default function NewComplaintModal({ isOpen, onClose, onSuccess }) {
  const [category, setCategory] = useState('AC');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await api.createComplaint({
        category,
        title,
        description,
      });
      setTitle('');
      setDescription('');
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to raise complaint');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Raise Maintenance Complaint"
      subtitle="Our on-site manager will inspect and resolve this promptly"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
            Issue Category *
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
          >
            <option value="AC">AC / Cooling Issue</option>
            <option value="ELECTRICAL">Electrical (Lights / Sockets / Fan)</option>
            <option value="PLUMBING">Plumbing (Tap / Geyser / Washroom)</option>
            <option value="CLEANING">Room Housekeeping / Cleaning</option>
            <option value="WIFI">Wi-Fi / Internet</option>
            <option value="FOOD">Food / Mess</option>
            <option value="OTHER">Other Issue</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
            Short Title *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. AC remote not working"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
            Problem Description *
          </label>
          <textarea
            rows={3}
            required
            placeholder="Provide specific details so our technician can come prepared..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-black font-black text-xs shadow-lg shadow-accent/25 disabled:opacity-50"
        >
          {submitting ? 'Submitting Ticket...' : 'Submit Maintenance Request'}
        </button>
      </form>
    </Modal>
  );
}
