import React, { useState, useEffect } from 'react';
import { UserPlus, Loader2, BedDouble, Shield, AlertCircle, Check } from 'lucide-react';
import Modal from '../../components/Common/Modal';
import { api } from '../../services/api';

export default function OnboardTenantModal({ isOpen, onClose, onSuccess, initialRoomId }) {
  const [rooms, setRooms] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: '',
    password: 'Password123!',
    room_id: initialRoomId || '',
    move_in_date: new Date().toISOString().split('T')[0],
    monthly_rent: 11000,
    deposit_amount: 11000,
    deposit_status: 'PAID',
    emergency_contact_name: '',
    emergency_contact_phone: '',
  });

  useEffect(() => {
    if (isOpen) {
      loadRooms();
    }
  }, [isOpen, initialRoomId]);

  const loadRooms = async () => {
    setLoadingRooms(true);
    setError(null);
    try {
      const raw = await api.getRooms();
      const data = Array.isArray(raw) ? raw : raw?.data || [];
      const normalized = data.map((r) => ({
        ...r,
        available_beds:
          typeof r.available_beds === 'number'
            ? r.available_beds
            : Math.max(
                0,
                (r.capacity || 4) -
                  (r.active_tenants_count ?? r.total_occupied_beds ?? r.tenants?.length ?? 0)
              ),
      }));
      setRooms(normalized);

      // Auto select room if not set
      if (!formData.room_id) {
        if (initialRoomId) {
          setFormData((prev) => ({ ...prev, room_id: initialRoomId }));
        } else {
          const available = normalized.find((r) => r.available_beds > 0);
          if (available) {
            setFormData((prev) => ({ ...prev, room_id: available.id }));
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch rooms for onboarding:', err);
      setError('Failed to load room inventory. Please retry.');
    } finally {
      setLoadingRooms(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.room_id) {
      setError('Please select an available room bed to assign.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      // Clean phone numbers
      const cleanPhone = formData.phone.trim().replace(/\s+/g, '');
      const cleanEmergencyPhone = formData.emergency_contact_phone
        ? formData.emergency_contact_phone.trim().replace(/\s+/g, '')
        : undefined;

      await api.onboardTenant({
        ...formData,
        phone: cleanPhone,
        emergency_contact_phone: cleanEmergencyPhone,
        monthly_rent: parseFloat(formData.monthly_rent),
        deposit_amount: parseFloat(formData.deposit_amount),
      });

      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err.message || 'Onboarding failed. Please check details.');
    } finally {
      setSubmitting(false);
    }
  };

  const selectedRoom = rooms.find((r) => r.id === formData.room_id);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Onboard New Resident"
      subtitle="Creates resident portal account and assigns room bed"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Personal Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Resident Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Rahul Patel"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] placeholder-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Mobile Number *
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. 9876543210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] placeholder-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Email Address *
            </label>
            <input
              type="email"
              required
              placeholder="e.g. rahul@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] placeholder-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Initial Login Password *
            </label>
            <input
              type="text"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] font-mono focus:border-[#0284C7] focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Visual Room & Bed Assignment Selector */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-[11px] font-bold text-[#475569] uppercase tracking-wider">
              Assign Room Bed *
            </label>
            {selectedRoom && (
              <span className="text-[11px] font-bold text-[#0284C7]">
                Selected: Room {selectedRoom.room_number} ({selectedRoom.available_beds} beds free)
              </span>
            )}
          </div>

          {loadingRooms ? (
            <div className="p-4 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-center text-xs text-[#64748B] flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#0284C7]" />
              <span>Loading room inventory...</span>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-1 bg-[#F0F6FC] rounded-2xl border border-[#D2E5F8]">
              {rooms.map((rm) => {
                const isSelected = formData.room_id === rm.id;
                const isFull = rm.available_beds === 0;

                return (
                  <button
                    key={rm.id}
                    type="button"
                    disabled={isFull}
                    onClick={() => setFormData({ ...formData, room_id: rm.id })}
                    className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-sm scale-[1.02]'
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
                            : isFull
                            ? 'bg-red-50 text-red-600'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {isFull ? 'FULL' : `${rm.available_beds}/${rm.capacity} Beds`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Move-in Date, Rent & Deposit */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Move-In Date *
            </label>
            <input
              type="date"
              required
              value={formData.move_in_date}
              onChange={(e) => setFormData({ ...formData, move_in_date: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Monthly Rent (₹)
            </label>
            <input
              type="number"
              required
              value={formData.monthly_rent}
              onChange={(e) => setFormData({ ...formData, monthly_rent: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] font-bold"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Security Deposit (₹)
            </label>
            <input
              type="number"
              required
              value={formData.deposit_amount}
              onChange={(e) => setFormData({ ...formData, deposit_amount: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] font-bold"
            />
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#D2E5F8]">
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Emergency Contact Name
            </label>
            <input
              type="text"
              placeholder="e.g. Father / Guardian"
              value={formData.emergency_contact_name}
              onChange={(e) => setFormData({ ...formData, emergency_contact_name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Emergency Phone Number
            </label>
            <input
              type="tel"
              placeholder="e.g. 9876500000"
              value={formData.emergency_contact_phone}
              onChange={(e) => setFormData({ ...formData, emergency_contact_phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95 transition-all disabled:opacity-50 mt-2"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <UserPlus className="w-4 h-4" />
              <span>Complete Onboarding & Assign Bed</span>
            </>
          )}
        </button>
      </form>
    </Modal>
  );
}
