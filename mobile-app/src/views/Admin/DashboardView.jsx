import React, { useState, useEffect } from 'react';
import {
  Users,
  BedDouble,
  IndianRupee,
  AlertTriangle,
  Zap,
  PlusCircle,
  FileText,
  Phone,
  RefreshCw,
  Clock,
  ArrowRight,
  Sparkles,
  Utensils,
  Bus,
  UserPlus,
} from 'lucide-react';
import StatCard from '../../components/Common/StatCard';
import StatusBadge from '../../components/Common/StatusBadge';
import { api } from '../../services/api';

export default function DashboardView({ onNavigate, onOpenOnboard, onOpenAC, onOpenInvoices }) {
  const [overview, setOverview] = useState(null);
  const [roomStatus, setRoomStatus] = useState([]);
  const [overdueDues, setOverdueDues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [ovData, rmData, duesData] = await Promise.all([
        api.getDashboardOverview(),
        api.getRoomStatus(),
        api.getOverdueDues(),
      ]);
      setOverview(ovData);
      setRoomStatus(rmData || []);
      setOverdueDues(duesData || []);
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-[#64748B]">
        <RefreshCw className="w-6 h-6 animate-spin text-[#0284C7]" />
      </div>
    );
  }

  return (
    <div className="p-4 space-y-5 pb-24">
      {/* Header & Refresh */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold text-[#0F172A] tracking-tight">
            Property Overview
          </h1>
          <p className="font-sans text-xs text-[#475569]">
            Own Nest • 15 AC Rooms (64 Beds)
          </p>
        </div>
        <button
          onClick={handleRefresh}
          className={`p-2 rounded-full bg-white border border-[#D2E5F8] text-[#475569] hover:text-[#0284C7] shadow-xs active:scale-90 transition-all ${
            refreshing ? 'animate-spin' : ''
          }`}
          title="Refresh Data"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Main Occupancy Banner */}
      <div className="p-6 rounded-3xl bg-white border border-[#D2E5F8] shadow-card relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#475569]">
            Live Bed Occupancy
          </span>
          <span className="px-2.5 py-0.5 text-xs font-extrabold text-[#0369A1] bg-[#E0F2FE] border border-[#BAE6FD] rounded-full">
            {overview?.occupancy_percentage}% Full
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-[#F0F6FC] rounded-full overflow-hidden mb-3 border border-[#D2E5F8]">
          <div
            className="h-full bg-gradient-to-r from-[#0284C7] to-[#FF6B00] rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, overview?.occupancy_percentage || 0)}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs">
          <div>
            <span className="font-display font-black text-[#0F172A] text-base">
              {overview?.occupied_beds}
            </span>
            <span className="text-[#64748B]"> / {overview?.total_capacity_beds} Beds Occupied</span>
          </div>
          <div className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            {overview?.available_beds} Beds Available
          </div>
        </div>
      </div>

      {/* Key Metric Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="This Month Revenue"
          value={`₹${(overview?.total_revenue_current_month || 0).toLocaleString('en-IN')}`}
          subtext="Rent & AC Collected"
          icon={IndianRupee}
          color="emerald"
          onClick={() => onNavigate('billing')}
        />

        <StatCard
          label="Outstanding Dues"
          value={`₹${(overview?.total_outstanding_dues || 0).toLocaleString('en-IN')}`}
          subtext={`${overdueDues.length} Unsettled Invoices`}
          icon={AlertTriangle}
          color="amber"
          onClick={() => onNavigate('billing')}
        />

        <StatCard
          label="Active Residents"
          value={overview?.active_monthly_tenants || 0}
          subtext="Enrolled Tenants"
          icon={Users}
          color="accent"
          onClick={() => onNavigate('tenants')}
        />

        <StatCard
          label="Total AC Rooms"
          value="15"
          subtext="11 (4-Bed) + 4 (5-Bed)"
          icon={BedDouble}
          color="sky"
          onClick={() => onNavigate('rooms')}
        />
      </div>

      {/* Today's Daily Operations Matrix (Kitchen Headcount + Shuttle Dispatch) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Kitchen Headcount Card */}
        <div className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-2">
          <div className="flex items-center justify-between pb-1.5 border-b border-[#D2E5F8]">
            <div className="flex items-center gap-1.5">
              <Utensils className="w-4 h-4 text-[#FF6B00]" />
              <h3 className="font-display text-xs font-bold text-[#0F172A]">
                Today's Meal Headcount
              </h3>
            </div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              Kitchen Live
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center text-xs">
            <div className="p-2 rounded-xl bg-[#F0F6FC]">
              <span className="text-[10px] text-[#64748B] block">Breakfast</span>
              <span className="font-display font-bold text-[#0F172A]">38 Plates</span>
            </div>
            <div className="p-2 rounded-xl bg-[#F0F6FC]">
              <span className="text-[10px] text-[#64748B] block">Lunch</span>
              <span className="font-display font-bold text-[#0F172A]">34 Plates</span>
            </div>
            <div className="p-2 rounded-xl bg-[#F0F6FC]">
              <span className="text-[10px] text-[#64748B] block">Dinner</span>
              <span className="font-display font-bold text-[#0F172A]">39 Plates</span>
            </div>
          </div>
        </div>

        {/* Shuttle Dispatch Card */}
        <div className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-2">
          <div className="flex items-center justify-between pb-1.5 border-b border-[#D2E5F8]">
            <div className="flex items-center gap-1.5">
              <Bus className="w-4 h-4 text-[#0284C7]" />
              <h3 className="font-display text-xs font-bold text-[#0F172A]">
                Indus Shuttle Dispatch
              </h3>
            </div>
            <span className="text-[10px] font-bold text-[#0369A1] bg-[#E0F2FE] px-2 py-0.5 rounded-full">
              Indus Direct Route
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-center text-xs">
            <div className="p-2 rounded-xl bg-[#F0F6FC]">
              <span className="text-[10px] text-[#64748B] block">Batch 1 (8:15 AM)</span>
              <span className="font-display font-bold text-[#0F172A]">14 Seats Booked</span>
            </div>
            <div className="p-2 rounded-xl bg-[#F0F6FC]">
              <span className="text-[10px] text-[#64748B] block">Batch 2 (8:45 AM)</span>
              <span className="font-display font-bold text-[#0F172A]">11 Seats Booked</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="space-y-2.5">
        <h2 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
          Quick Management Actions
        </h2>

        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={onOpenOnboard}
            className="p-3 rounded-2xl bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs flex flex-col justify-between h-20 shadow-md active:scale-95 transition-all"
          >
            <UserPlus className="w-4 h-4" />
            <span>Onboard Tenant</span>
          </button>

          <button
            onClick={onOpenAC}
            className="p-3 rounded-2xl bg-white hover:bg-[#F0F6FC] border border-[#D2E5F8] text-[#0F172A] font-bold text-xs flex flex-col justify-between h-20 shadow-card active:scale-95 transition-all"
          >
            <Zap className="w-4 h-4 text-[#0284C7]" />
            <span>Log AC Reading</span>
          </button>

          <button
            onClick={onOpenInvoices}
            className="p-3 rounded-2xl bg-white hover:bg-[#F0F6FC] border border-[#D2E5F8] text-[#0F172A] font-bold text-xs flex flex-col justify-between h-20 shadow-card active:scale-95 transition-all"
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>Batch Invoices</span>
          </button>
        </div>
      </div>

      {/* 15 Rooms Status Snapshot */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
            15 Rooms Status (Live)
          </h2>
          <button
            onClick={() => onNavigate('rooms')}
            className="text-xs font-bold text-[#0284C7] hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
          {roomStatus.map((rm) => {
            const isFull = rm.available_beds === 0;
            const isEmpty = rm.occupied_beds === 0;

            return (
              <div
                key={rm.room_id}
                onClick={() => onNavigate('rooms')}
                className={`p-3 rounded-2xl border text-center cursor-pointer transition-all active:scale-95 ${
                  isFull
                    ? 'bg-red-50 border-red-200 text-red-700'
                    : isEmpty
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-white border-[#D2E5F8] text-[#0F172A]'
                }`}
              >
                <span className="font-display block text-sm font-extrabold">
                  {rm.room_number}
                </span>
                <span className="block text-[10px] font-bold mt-0.5">
                  {rm.occupied_beds}/{rm.capacity} Beds
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Overdue Rent Alerts */}
      {overdueDues.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[11px] font-bold text-red-700 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
              <span>Overdue Rent Follow-ups ({overdueDues.length})</span>
            </h2>
          </div>

          <div className="space-y-2">
            {overdueDues.slice(0, 4).map((due) => (
              <div
                key={due.invoice_id}
                className="p-3.5 rounded-2xl bg-white border border-red-200 shadow-card flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#0F172A]">
                      {due.tenant_name}
                    </span>
                    <span className="text-[10px] font-bold text-[#64748B]">
                      Room {due.room_number}
                    </span>
                  </div>
                  <div className="text-[11px] text-red-700 font-bold mt-0.5">
                    ₹{due.balance_amount.toLocaleString('en-IN')} pending ({due.days_overdue} days overdue)
                  </div>
                </div>

                <a
                  href={`tel:${due.phone}`}
                  className="p-2 rounded-full bg-[#F0F6FC] text-[#0284C7] hover:bg-[#E0F2FE] border border-[#D2E5F8] transition-colors"
                  title="Call Tenant"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
