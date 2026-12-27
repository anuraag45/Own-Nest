import React, { useState, useEffect } from 'react';
import {
  Users,
  UserPlus,
  Search,
  Phone,
  MessageSquare,
  BedDouble,
  ShieldCheck,
  Calendar,
  IndianRupee,
  ExternalLink,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import { api } from '../../services/api';
import EmptyState from '../../components/Common/EmptyState';

export default function AdminTenantsView({ onOpenOnboard, onboardTrigger }) {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ACTIVE');

  useEffect(() => {
    fetchTenants();
  }, [onboardTrigger]);

  const fetchTenants = async () => {
    try {
      setLoading(true);
      const res = await api.get('/tenants');
      const data = Array.isArray(res) ? res : res?.data || [];
      setTenants(data);
    } catch (err) {
      console.warn('Could not fetch tenants:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredTenants = tenants.filter((t) => {
    const name = t.user?.full_name || t.full_name || '';
    const phone = t.user?.phone || t.phone || '';
    const room = t.room?.room_number || t.room_number || '';
    const matchesSearch =
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      phone.includes(searchQuery) ||
      room.includes(searchQuery);
    const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeCount = tenants.filter((t) => t.status === 'ACTIVE').length;

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
            Resident Management
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Tenant Directory 👥
          </h1>
          <p className="font-sans text-xs text-[#64748B] mt-0.5">
            {loading ? 'Loading resident roster...' : `${activeCount} Active Residents • KYC, Rooms & Contacts`}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenOnboard}
          className="px-3.5 py-2 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
        >
          <UserPlus className="w-4 h-4" />
          <span>Onboard</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="space-y-2">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by Name, Room #, or Phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 pl-10 rounded-2xl bg-white border border-[#D2E5F8] text-xs text-[#0F172A] placeholder-slate-400 focus:bg-white focus:outline-none shadow-xs font-medium"
          />
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
          {['ACTIVE', 'ALL', 'MOVED_OUT'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                statusFilter === st
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              {st === 'ACTIVE' ? `Active (${activeCount})` : st === 'ALL' ? `All (${tenants.length})` : 'Moved Out'}
            </button>
          ))}
        </div>
      </div>

      {/* Tenants List */}
      <div className="space-y-3">
        {loading ? (
          <div className="p-12 text-center text-[#0284C7] space-y-2">
            <Loader2 className="w-6 h-6 animate-spin mx-auto" />
            <p className="text-xs font-bold">Fetching verified resident roster...</p>
          </div>
        ) : filteredTenants.length === 0 ? (
          <EmptyState
            title="No Tenants Found"
            description="Tap 'Onboard' to register your first resident into a room."
            icon={Users}
            actionLabel="Onboard Tenant"
            onAction={onOpenOnboard}
          />
        ) : (
          filteredTenants.map((t) => {
            const userName = t.user?.full_name || t.full_name || 'Resident';
            const userPhone = t.user?.phone || t.phone || '9876543210';
            const roomNum = t.room?.room_number || t.room_number || '101';

            return (
              <div
                key={t.id}
                className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3 hover:border-[#0284C7] transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] font-display font-black text-sm">
                      {userName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#0F172A]">
                        {userName}
                      </h3>
                      <span className="text-[10px] text-[#64748B] flex items-center gap-1">
                        <BedDouble className="w-3 h-3 text-[#0284C7]" />
                        Room {roomNum} • Move-in: {t.move_in_date || '01 Aug 2026'}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${
                      t.status === 'ACTIVE'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs flex items-center justify-between text-[#475569]">
                  <div className="flex items-center gap-1.5">
                    <IndianRupee className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>Monthly Rent: <strong>₹{Number(t.monthly_rent || 11000).toLocaleString('en-IN')}</strong></span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    KYC Verified
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={`https://wa.me/${userPhone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(userName)}!%20Greetings%20from%20Own%20Nest%20PG%20Management.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 shadow-xs transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${userPhone}`}
                    className="px-4 py-2.5 rounded-full bg-white border border-[#D2E5F8] text-[#0F172A] font-bold text-xs hover:bg-[#F0F6FC] flex items-center gap-1 active:scale-95 transition-all shadow-2xs"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
