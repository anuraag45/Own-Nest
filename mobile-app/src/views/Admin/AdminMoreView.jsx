import React, { useState } from 'react';
import {
  Wrench,
  Bell,
  Clock,
  CreditCard,
  MessageSquare,
  Shield,
  FileText,
  ChevronRight,
  ArrowLeft,
  Settings,
  HelpCircle,
} from 'lucide-react';
import ComplaintsView from './ComplaintsView';
import NoticesView from './NoticesView';
import ShortStaysView from './ShortStaysView';
import PaymentsView from './PaymentsView';
import EnquiriesView from './EnquiriesView';
import AuditLogsView from './AuditLogsView';

export default function AdminMoreView() {
  const [subView, setSubView] = useState(null);

  const menuItems = [
    {
      id: 'complaints',
      title: 'Maintenance Complaints',
      subtitle: 'Review & resolve room maintenance tickets',
      icon: Wrench,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    },
    {
      id: 'notices',
      title: 'Notice Board Announcements',
      subtitle: 'Post announcements to tenant mobile apps',
      icon: Bell,
      color: 'text-accent bg-accent/10 border-accent/20',
    },
    {
      id: 'short-stays',
      title: 'Short-Stay Bookings',
      subtitle: 'Manage ₹600/day daily guest bookings',
      icon: Clock,
      color: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    },
    {
      id: 'payments',
      title: 'Payments & Receipts Ledger',
      subtitle: 'View transactions & download PDF receipts',
      icon: CreditCard,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      id: 'enquiries',
      title: 'Website Inquiries & Leads',
      subtitle: 'Leads submitted from marketing website',
      icon: MessageSquare,
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    },
    {
      id: 'audit-logs',
      title: 'Security Audit Trail',
      subtitle: 'Immutable logs of all admin actions',
      icon: Shield,
      color: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    },
  ];

  if (subView) {
    return (
      <div>
        <div className="p-4 pb-0 flex items-center gap-2">
          <button
            onClick={() => setSubView(null)}
            className="p-2 rounded-xl bg-background-surface2 text-text-secondary hover:text-text-primary flex items-center gap-1 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Menu</span>
          </button>
        </div>

        {subView === 'complaints' && <ComplaintsView />}
        {subView === 'notices' && <NoticesView />}
        {subView === 'short-stays' && <ShortStaysView />}
        {subView === 'payments' && <PaymentsView />}
        {subView === 'enquiries' && <EnquiriesView />}
        {subView === 'audit-logs' && <AuditLogsView />}
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4 pb-24">
      <div>
        <h1 className="text-xl font-black text-text-primary tracking-tight">
          Operations & Settings
        </h1>
        <p className="text-xs text-text-secondary">
          Additional management modules
        </p>
      </div>

      <div className="space-y-2.5">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              onClick={() => setSubView(item.id)}
              className="p-4 rounded-2xl bg-background-surface1 border border-border hover:border-accent/40 cursor-pointer shadow-md flex items-center justify-between transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-3.5">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-text-primary">{item.title}</h4>
                  <p className="text-[11px] text-text-muted">{item.subtitle}</p>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-text-muted" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
