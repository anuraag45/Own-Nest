import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Plus,
  Phone,
  Mail,
  Home,
  Shield,
  FileText,
  AlertCircle,
  RefreshCw,
  LogOut,
  ChevronRight,
  BedDouble,
  ArrowRightLeft,
  Check,
} from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import Modal from '../../components/Common/Modal';
import { api } from '../../services/api';

export default function TenantsView({ onOpenOnboard, onboardTrigger }) {
  const [tenants, setTenants] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ACTIVE');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Selected Tenant for Details
  const [selectedTenant, setSelectedTenant] = useState(null);
  const [tenantDetail, setTenantDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // Move-out modal state
  const [moveOutModalOpen, setMoveOutModalOpen] = useState(false);
  const [moveOutDate, setMoveOutDate] = useState(new Date().toISOString().split('T')[0]);
  const [refundAmount, setRefundAmount] = useState('11000');
  const [moveOutNotes, setMoveOutNotes] = useState('');
  const [moveOutSubmitting, setMoveOutSubmitting] = useState(false);

  // Reassign Room Modal state
  const [reassignModalOpen, setReassignModalOpen] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [targetRoomId, setTargetRoomId] = useState('');
  const [reassignSubmitting, setReassignSubmitting] = useState(false);
  const [reassignError, setReassignError] = useState(null);

  const loadTenants = async () => {
    try {
      const data = await api.getTenants({
        status: statusFilter,
        search: searchTerm,
      });
      setTenants(data || []);
    } catch (err) {
      console.error('Failed to load tenants:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTenants();
  }, [statusFilter, searchTerm, onboardTrigger]);

  const handleOpenDetail = async (tenant) => {
    setSelectedTenant(tenant);
    setDetailLoading(true);
    try {
      const detail = await api.getTenantById(tenant.id);
      setTenantDetail(detail);
      setRefundAmount(detail.deposit_amount.toString());
    } catch (err) {
      console.error('Failed to load tenant detail:', err);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleOpenReassign = async () => {
    setReassignError(null);
    try {
      const roomData = await api.getRooms();
      setRooms(roomData || []);
      const available = roomData.find((r) => r.available_beds > 0 && r.id !== selectedTenant.room_id);
      if (available) setTargetRoomId(available.id);
      setReassignModalOpen(true);
    } catch (err) {
      alert('Failed to load room inventory');
    }
  };

  const handleConfirmReassign = async (e) => {
    e.preventDefault();
    if (!targetRoomId) {
      setReassignError('Please select a target room.');
      return;
    }
    setReassignSubmitting(true);
    setReassignError(null);
    try {
      await api.updateTenant(selectedTenant.id, {
        room_id: targetRoomId,
      });
      setReassignModalOpen(false);
      // Reload details
      const detail = await api.getTenantById(selectedTenant.id);
      setTenantDetail(detail);
      loadTenants();
    } catch (err) {
      setReassignError(err.message || 'Failed to reassign room bed.');
    } finally {
      setReassignSubmitting(false);
    }
  };

  const handleProcessMoveOut = async (e) => {
    e.preventDefault();
    setMoveOutSubmitting(true);
    try {
      await api.processMoveOut(selectedTenant.id, {
        move_out_date: moveOutDate,
        deposit_refund_amount: parseFloat(refundAmount) || 0,
        admin_notes: moveOutNotes,
      });
      setMoveOutModalOpen(false);
      setSelectedTenant(null);
      loadTenants();
    } catch (err) {
      alert(err.message || 'Failed to process move-out');
    } finally {
      setMoveOutSubmitting(false);
    }
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      {/* Header & New Tenant CTA */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold text-[#0F172A] tracking-tight">
            Tenants Directory
          </h1>
          <p className="font-sans text-xs text-[#475569]">
            {tenants.length} {statusFilter.toLowerCase()} residents enrolled
          </p>
        </div>
        <button
          onClick={onOpenOnboard}
          className="px-4 py-2.5 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Onboard</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="space-y-2.5">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by name, phone or room..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 pl-10 rounded-2xl bg-white border border-[#D2E5F8] text-xs text-[#0F172A] placeholder-slate-400 focus:border-[#0284C7] focus:outline-none shadow-xs"
          />
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5" />
        </div>

        <div className="flex items-center gap-2">
          {['ACTIVE', 'MOVED_OUT', ''].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 ${
                statusFilter === st
                  ? 'bg-[#0284C7] text-white shadow-sm'
                  : 'bg-white border border-[#D2E5F8] text-[#475569] hover:bg-[#F0F6FC]'
              }`}
            >
              {st === '' ? 'All Statuses' : st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Tenants List */}
      {loading ? (
        <div className="py-12 flex justify-center text-[#0284C7]">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : tenants.length === 0 ? (
        <div className="p-8 rounded-3xl bg-white border border-[#D2E5F8] text-center text-xs text-[#64748B] shadow-card">
          No residents found matching current filters.
        </div>
      ) : (
        <div className="space-y-3">
          {tenants.map((t) => (
            <div
              key={t.id}
              onClick={() => handleOpenDetail(t)}
              className="p-4 rounded-3xl bg-white border border-[#D2E5F8] hover:border-[#0284C7]/50 cursor-pointer transition-all active:scale-[0.99] shadow-card flex items-center justify-between"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] text-[#0369A1] font-bold flex items-center justify-center text-xs shadow-xs">
                  {t.room_number ? `R${t.room_number}` : 'PG'}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                    <span>{t.full_name}</span>
                    <StatusBadge status={t.status} size="small" />
                  </h4>
                  <div className="flex items-center gap-2 text-[11px] text-[#64748B] mt-0.5">
                    <span>{t.phone}</span>
                    <span>•</span>
                    <span>Move-in: {t.move_in_date}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0F172A]">
                  ₹{t.monthly_rent.toLocaleString('en-IN')}/mo
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tenant Detail Modal */}
      <Modal
        isOpen={!!selectedTenant}
        onClose={() => {
          setSelectedTenant(null);
          setTenantDetail(null);
        }}
        title={tenantDetail?.full_name || 'Resident Profile'}
        subtitle={`Room ${tenantDetail?.room_number || 'N/A'} Bed • Status: ${tenantDetail?.status}`}
      >
        {detailLoading ? (
          <div className="py-12 flex justify-center text-[#0284C7]">
            <RefreshCw className="w-6 h-6 animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Financial Overview Card */}
            <div className="p-4 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#475569] uppercase">Monthly Rent</span>
                <span className="font-display text-base font-extrabold text-[#0F172A]">
                  ₹{tenantDetail?.monthly_rent.toLocaleString('en-IN')}/mo
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#D2E5F8]">
                <span className="text-xs font-bold text-[#475569] uppercase">Security Deposit</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#0F172A]">
                    ₹{tenantDetail?.deposit_amount.toLocaleString('en-IN')}
                  </span>
                  <StatusBadge status={tenantDetail?.deposit_status} size="small" />
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#D2E5F8]">
                <span className="text-xs font-bold text-[#475569] uppercase">Current Pending Dues</span>
                <span className={`text-xs font-extrabold ${tenantDetail?.pending_dues > 0 ? 'text-amber-700' : 'text-emerald-700'}`}>
                  ₹{(tenantDetail?.pending_dues || 0).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
                <span className="text-[#64748B] font-bold uppercase text-[10px]">Mobile</span>
                <a href={`tel:${tenantDetail?.phone}`} className="font-bold text-[#0284C7] hover:underline">
                  {tenantDetail?.phone}
                </a>
              </div>
              <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
                <span className="text-[#64748B] font-bold uppercase text-[10px]">Email</span>
                <span className="font-bold text-[#0F172A]">{tenantDetail?.email}</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
                <span className="text-[#64748B] font-bold uppercase text-[10px]">Emergency Contact</span>
                <span className="font-bold text-[#0F172A]">
                  {tenantDetail?.emergency_contact_name || 'N/A'} ({tenantDetail?.emergency_contact_phone || 'N/A'})
                </span>
              </div>
            </div>

            {/* Reassign Bed & Move-out Actions */}
            {tenantDetail?.status === 'ACTIVE' && (
              <div className="pt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleOpenReassign}
                  className="py-3 rounded-2xl bg-[#E0F2FE] hover:bg-[#BAE6FD] border border-[#BAE6FD] text-[#0369A1] font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>Reassign Bed</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMoveOutModalOpen(true)}
                  className="py-3 rounded-2xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Move-Out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Reassign Room Bed Modal */}
      <Modal
        isOpen={reassignModalOpen}
        onClose={() => setReassignModalOpen(false)}
        title="Reassign Resident Bed"
        subtitle={`Switch ${tenantDetail?.full_name} from Room ${tenantDetail?.room_number}`}
      >
        <form onSubmit={handleConfirmReassign} className="space-y-4">
          {reassignError && (
            <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
              {reassignError}
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-2 uppercase tracking-wider">
              Select Target Room with Available Beds
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-52 overflow-y-auto p-1 bg-[#F0F6FC] rounded-2xl border border-[#D2E5F8]">
              {rooms.map((rm) => {
                const isSelected = targetRoomId === rm.id;
                const isCurrent = tenantDetail?.room_id === rm.id;
                const isFull = rm.available_beds === 0;

                return (
                  <button
                    key={rm.id}
                    type="button"
                    disabled={isFull || isCurrent}
                    onClick={() => setTargetRoomId(rm.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-sm'
                        : isCurrent
                        ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-60 cursor-not-allowed'
                        : isFull
                        ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-60 cursor-not-allowed'
                        : 'bg-white border-[#D2E5F8] text-[#0F172A] hover:border-[#0284C7]/50 active:scale-95'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">Room {rm.room_number}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <div className="flex items-center justify-between mt-1 text-[10px]">
                      <span className={isSelected ? 'text-sky-100' : 'text-[#64748B]'}>
                        Fl {rm.floor}
                      </span>
                      <span
                        className={`font-bold px-1.5 py-0.2 rounded-md ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : isCurrent
                            ? 'bg-slate-200 text-slate-700'
                            : isFull
                            ? 'bg-red-50 text-red-600'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {isCurrent ? 'Current' : isFull ? 'FULL' : `${rm.available_beds} Free`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={reassignSubmitting}
            className="w-full py-3.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-wider shadow-md active:scale-95 transition-all disabled:opacity-50"
          >
            {reassignSubmitting ? 'Transferring Bed...' : 'Confirm Room Reassignment'}
          </button>
        </form>
      </Modal>

      {/* Move Out Modal */}
      <Modal
        isOpen={moveOutModalOpen}
        onClose={() => setMoveOutModalOpen(false)}
        title="Process Resident Move-Out"
        subtitle={`Release Room ${tenantDetail?.room_number} Bed`}
      >
        <form onSubmit={handleProcessMoveOut} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase">
              Move-Out Date
            </label>
            <input
              type="date"
              required
              value={moveOutDate}
              onChange={(e) => setMoveOutDate(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase">
              Deposit Refund Amount (₹)
            </label>
            <input
              type="number"
              required
              value={refundAmount}
              onChange={(e) => setRefundAmount(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase">
              Admin Settlement Notes
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Cleared all AC dues, handed over room key."
              value={moveOutNotes}
              onChange={(e) => setMoveOutNotes(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={moveOutSubmitting}
            className="w-full py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider shadow-md active:scale-95 disabled:opacity-50"
          >
            {moveOutSubmitting ? 'Processing Move-Out...' : 'Confirm Move-Out & Release Bed'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
