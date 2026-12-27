import React, { useState, useEffect } from 'react';
import { Bell, Pin, Shield, Calendar, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';
import EmptyState from '../../components/Common/EmptyState';

export default function ResidentNoticesView() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
          Community Updates
        </span>
        <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
          Noticeboard 📢
        </h1>
        <p className="font-sans text-xs text-[#64748B] mt-0.5">
          Official announcements, shuttle updates, and maintenance schedules
        </p>
      </div>

      {/* Notices List */}
      <div className="space-y-3">
        {notices.length === 0 ? (
          <EmptyState
            title="No Announcements Right Now"
            description="All official updates from PG management will be posted here."
            icon={Bell}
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
    </div>
  );
}
