import React, { useState, useEffect } from 'react';
import { Bell, Pin, RefreshCw } from 'lucide-react';
import { api } from '../../services/api';

export default function TenantNoticesView() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            Notice Board
          </h1>
          <p className="text-xs text-text-secondary">
            Official announcements from management
          </p>
        </div>
        <button
          onClick={loadNotices}
          className="p-2 rounded-xl bg-background-surface2 text-text-secondary hover:text-accent"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex justify-center text-accent">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : notices.length === 0 ? (
        <div className="p-8 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted">
          No notices posted currently.
        </div>
      ) : (
        <div className="space-y-3">
          {notices.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-2xl border shadow-md space-y-2 ${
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
                <span className="text-[10px] text-text-muted">
                  {new Date(n.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </span>
              </div>

              <p className="text-xs text-text-secondary whitespace-pre-line leading-relaxed">
                {n.content}
              </p>

              <div className="pt-2 border-t border-border/40 text-[10px] text-text-muted">
                Posted by {n.author_name || 'PG Management'}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
