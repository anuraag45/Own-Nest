import React, { useState } from 'react';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  LogOut,
  Wifi,
  Shield,
  CreditCard,
  Building,
  KeyRound,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/Common/Modal';

export default function ResidentProfileView() {
  const { user, logout } = useAuth();
  const { showSuccess, showInfo } = useToast();
  const [moveOutModalOpen, setMoveOutModalOpen] = useState(false);
  const [moveOutDate, setMoveOutDate] = useState('');
  const [moveOutReason, setMoveOutReason] = useState('');

  const handleMoveOutRequest = (e) => {
    e.preventDefault();
    setMoveOutModalOpen(false);
    showSuccess('Move-out notice submitted! PG Manager will coordinate final deposit refund.');
  };

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Profile Header Card */}
      <div className="p-6 rounded-3xl bg-white border border-[#D2E5F8] shadow-card text-center space-y-3">
        <div className="w-16 h-16 rounded-3xl bg-[#E0F2FE] border-2 border-[#BAE6FD] text-[#0284C7] font-display font-black text-2xl flex items-center justify-center mx-auto shadow-xs">
          {user?.full_name ? user.full_name.charAt(0) : 'R'}
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            {user?.full_name || 'Resident Name'}
          </h2>
          <p className="font-sans text-xs text-[#64748B] flex items-center justify-center gap-1 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>Room 101 • Bed A (Own Nest PG Shilaj)</span>
          </p>
        </div>

        <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
          Active Resident • KYC Verified
        </span>
      </div>

      {/* Account Info Details */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3 text-xs">
        <h3 className="font-display text-xs font-bold text-[#475569] uppercase tracking-wider pb-1 border-b border-[#D2E5F8]">
          Resident Credentials & Contact
        </h3>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[#64748B] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#0284C7]" />
              Email:
            </span>
            <span className="font-bold text-[#0F172A]">{user?.email || 'tenant@ownnest.com'}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[#64748B] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
              Phone:
            </span>
            <span className="font-bold text-[#0F172A]">{user?.phone || '+91 98765 43210'}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[#64748B] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#0284C7]" />
              Move-In Date:
            </span>
            <span className="font-bold text-[#0F172A]">01 Aug 2026</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[#64748B] flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-[#0284C7]" />
              Monthly Rent Plan:
            </span>
            <span className="font-bold text-[#FF6B00]">₹11,000 / month</span>
          </div>
        </div>
      </div>

      {/* PG Amenities Access Quick Card */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3 text-xs">
        <h3 className="font-display text-xs font-bold text-[#475569] uppercase tracking-wider pb-1 border-b border-[#D2E5F8]">
          Amenities Access Keys
        </h3>

        <div className="space-y-2">
          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-[#0284C7]" />
              <div>
                <span className="font-bold text-[#0F172A] block">Wi-Fi (SSID: OwnNest_5G)</span>
                <span className="text-[10px] font-mono text-[#64748B]">Password: OwnNest@2026</span>
              </div>
            </div>
            <button
              onClick={() => showInfo('Wi-Fi Password copied!')}
              className="text-[10px] font-bold text-[#0284C7] hover:underline"
            >
              Copy
            </button>
          </div>

          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#FF6B00]" />
              <div>
                <span className="font-bold text-[#0F172A] block">Main Gate Curfew Code</span>
                <span className="text-[10px] text-[#64748B]">Active after 11:00 PM: <code>*101#</code></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Move Out & Sign Out Buttons */}
      <div className="space-y-2 pt-1">
        <button
          type="button"
          onClick={() => setMoveOutModalOpen(true)}
          className="w-full py-3 rounded-full bg-white border border-rose-200 text-rose-600 font-bold text-xs hover:bg-rose-50 active:scale-95 transition-all shadow-2xs"
        >
          Submit 30-Day Move-Out Notice
        </button>

        <button
          type="button"
          onClick={logout}
          className="w-full py-3.5 rounded-full bg-[#F0F6FC] hover:bg-[#E4F0FB] text-[#0F172A] font-bold text-xs border border-[#D2E5F8] flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <LogOut className="w-4 h-4 text-rose-600" />
          <span>Sign Out from Account</span>
        </button>
      </div>

      {/* Move Out Notice Modal */}
      <Modal
        isOpen={moveOutModalOpen}
        onClose={() => setMoveOutModalOpen(false)}
        title="Submit Move-Out Notice"
        subtitle="Standard 30-day policy for deposit settlement"
      >
        <form onSubmit={handleMoveOutRequest} className="space-y-4 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Intended Vacating Date
            </label>
            <input
              type="date"
              required
              value={moveOutDate}
              onChange={(e) => setMoveOutDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-medium focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Reason for Move-Out
            </label>
            <textarea
              rows={2}
              required
              placeholder="e.g. Semester completion / Relocating..."
              value={moveOutReason}
              onChange={(e) => setMoveOutReason(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-medium focus:bg-white focus:outline-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setMoveOutModalOpen(false)}
              className="px-4 py-2 rounded-full border border-[#D2E5F8] text-[#475569] font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-rose-600 text-white font-bold"
            >
              Submit Notice
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
