import React, { useState, useEffect } from 'react';
import {
  BedDouble,
  Users,
  IndianRupee,
  AlertTriangle,
  UserPlus,
  Zap,
  Receipt,
  Bus,
  Utensils,
  ChevronRight,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Building,
  CreditCard,
  PieChart,
} from 'lucide-react';
import { api } from '../../services/api';
import StatCard from '../../components/Common/StatCard';

export default function AdminDashboardView({
  onNavigate,
  onOpenOnboard,
  onOpenAC,
  onOpenInvoices,
  onOpenExpense,
}) {
  const [stats, setStats] = useState({
    occupancy_rate: 90.6,
    occupied_beds: 58,
    total_beds: 64,
    total_rooms: 15,
    rent_collected_this_month: 638000,
    total_dues_this_month: 66000,
    active_tenants: 58,
    pending_complaints: 2,
    today_kitchen_headcount: 54,
    today_shuttle_bookings: 25,
  });

  useEffect(() => {
    fetchDashboardOverview();
  }, []);

  const fetchDashboardOverview = async () => {
    try {
      const res = await api.get('/dashboard/overview');
      const data = res && res.data ? res.data : res;
      if (data && typeof data === 'object') {
        setStats((prev) => ({ ...prev, ...data }));
      }
    } catch (err) {
      console.warn('Using seeded dashboard metrics:', err);
    }
  };

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Executive Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
            Executive ERP Suite
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Own Nest Operations 🏢
          </h1>
          <p className="font-sans text-xs text-[#64748B] mt-0.5">
            15 AC Rooms • 64 Beds • Shilaj, Ahmedabad
          </p>
        </div>

        <div className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1.5 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{stats.occupancy_rate || 90.6}% Full</span>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          title="Occupancy"
          value={`${stats.occupied_beds}/${stats.total_beds}`}
          subtitle={`${Math.max(0, stats.total_beds - stats.occupied_beds)} Vacant Beds`}
          icon={BedDouble}
          variant="primary"
        />

        <StatCard
          title="Revenue (Aug)"
          value={`₹${(Number(stats.rent_collected_this_month || 638000) / 1000).toFixed(0)}k`}
          subtitle={`₹${(Number(stats.total_dues_this_month || 66000) / 1000).toFixed(0)}k pending dues`}
          icon={IndianRupee}
          variant="accent"
        />
      </div>

      {/* Quick Operations Matrix (Kitchen + Indus Shuttle) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Kitchen Headcount Card */}
        <div
          onClick={() => onNavigate('mess_dispatch')}
          className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-2 cursor-pointer hover:border-[#0284C7] transition-all"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-[#D2E5F8]">
            <div className="flex items-center gap-1.5">
              <Utensils className="w-4 h-4 text-[#FF6B00]" />
              <h3 className="font-display text-xs font-bold text-[#0F172A]">
                Kitchen Count
              </h3>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-center text-xs">
            <div className="p-2 rounded-xl bg-[#F0F6FC]">
              <span className="text-[10px] text-[#64748B] block">Lunch</span>
              <span className="font-display font-bold text-[#0F172A]">52 Plates</span>
            </div>
            <div className="p-2 rounded-xl bg-[#F0F6FC]">
              <span className="text-[10px] text-[#64748B] block">Dinner</span>
              <span className="font-display font-bold text-[#0F172A]">54 Plates</span>
            </div>
          </div>
        </div>

        {/* Indus Shuttle Dispatch Card */}
        <div
          onClick={() => onNavigate('mess_dispatch')}
          className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-2 cursor-pointer hover:border-[#0284C7] transition-all"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-[#D2E5F8]">
            <div className="flex items-center gap-1.5">
              <Bus className="w-4 h-4 text-[#0284C7]" />
              <h3 className="font-display text-xs font-bold text-[#0F172A]">
                Indus Shuttle
              </h3>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-center text-xs">
            <div className="p-2 rounded-xl bg-[#F0F6FC]">
              <span className="text-[10px] text-[#64748B] block">8:15 AM</span>
              <span className="font-display font-bold text-[#0284C7]">14 Seats</span>
            </div>
            <div className="p-2 rounded-xl bg-[#F0F6FC]">
              <span className="text-[10px] text-[#64748B] block">8:45 AM</span>
              <span className="font-display font-bold text-[#0284C7]">11 Seats</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick 1-Click Management Actions */}
      <div className="space-y-2.5">
        <h2 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
          Quick Management Actions
        </h2>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={onOpenOnboard}
            className="p-3.5 rounded-2xl bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs flex flex-col justify-between h-20 shadow-md active:scale-95 transition-all text-left"
          >
            <UserPlus className="w-4 h-4" />
            <span>Onboard Tenant</span>
          </button>

          <button
            type="button"
            onClick={onOpenAC}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F6FC] border border-[#D2E5F8] text-[#0F172A] font-bold text-xs flex flex-col justify-between h-20 shadow-card active:scale-95 transition-all text-left"
          >
            <Zap className="w-4 h-4 text-[#0284C7]" />
            <span>Log AC Unit</span>
          </button>

          <button
            type="button"
            onClick={onOpenInvoices}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F6FC] border border-[#D2E5F8] text-[#0F172A] font-bold text-xs flex flex-col justify-between h-20 shadow-card active:scale-95 transition-all text-left"
          >
            <Receipt className="w-4 h-4 text-emerald-600" />
            <span>Auto Billing</span>
          </button>
        </div>
      </div>

      {/* Operational Modules Navigation Grid */}
      <div className="space-y-2.5">
        <h2 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
          Management Modules
        </h2>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('rooms')}
            className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card flex items-center justify-between hover:border-[#0284C7] active:scale-95 transition-all text-left"
          >
            <div className="space-y-0.5">
              <span className="font-bold text-[#0F172A] block">Room Matrix</span>
              <span className="text-[10px] text-[#64748B]">15 Rooms • Floor Layout</span>
            </div>
            <BedDouble className="w-4 h-4 text-[#0284C7]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('tenants')}
            className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card flex items-center justify-between hover:border-[#0284C7] active:scale-95 transition-all text-left"
          >
            <div className="space-y-0.5">
              <span className="font-bold text-[#0F172A] block">Tenant Directory</span>
              <span className="text-[10px] text-[#64748B]">{stats.active_tenants || 58} Active Residents</span>
            </div>
            <Users className="w-4 h-4 text-[#0284C7]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('expenses')}
            className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card flex items-center justify-between hover:border-[#0284C7] active:scale-95 transition-all text-left"
          >
            <div className="space-y-0.5">
              <span className="font-bold text-[#0F172A] block">Expense & P&L</span>
              <span className="text-[10px] text-[#64748B]">Groceries, Bills, Wages</span>
            </div>
            <PieChart className="w-4 h-4 text-[#FF6B00]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('helpdesk')}
            className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card flex items-center justify-between hover:border-[#0284C7] active:scale-95 transition-all text-left"
          >
            <div className="space-y-0.5">
              <span className="font-bold text-[#0F172A] block">Helpdesk SLA</span>
              <span className="text-[10px] text-amber-700 font-bold">{stats.pending_complaints || 2} Open Tickets</span>
            </div>
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          </button>
        </div>
      </div>
    </div>
  );
}
