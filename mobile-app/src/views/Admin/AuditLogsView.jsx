import React, { useState, useEffect } from 'react';
import { Shield, RefreshCw, Filter, Clock, User } from 'lucide-react';
import { api } from '../../services/api';

export default function AuditLogsView() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadLogs = async () => {
    try {
      const data = await api.getAuditLogs();
      setLogs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            Security Audit Trail
          </h1>
          <p className="text-xs text-text-secondary">
            {logs.length} immutable system events logged
          </p>
        </div>
        <button
          onClick={loadLogs}
          className="p-2 rounded-xl bg-background-surface2 text-text-secondary hover:text-accent"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex justify-center text-accent">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : logs.length === 0 ? (
        <div className="p-8 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted">
          No audit logs recorded.
        </div>
      ) : (
        <div className="space-y-3">
          {logs.map((log) => (
            <div
              key={log.id}
              className="p-3.5 rounded-2xl bg-background-surface1 border border-border/80 text-xs space-y-1.5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-accent uppercase">
                    {log.action}
                  </span>
                  <span className="text-[10px] text-text-muted px-1.5 py-0.5 rounded bg-background-surface3 font-mono">
                    {log.entity_type}
                  </span>
                </div>
                <span className="text-[10px] text-text-muted">
                  {new Date(log.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              <div className="text-[11px] text-text-secondary flex items-center justify-between">
                <span>Actor: <strong>{log.actor_name || log.actor_role}</strong></span>
                <span className="text-[10px] text-text-muted font-mono">{log.ip_address || '127.0.0.1'}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
