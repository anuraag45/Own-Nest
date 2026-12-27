import React, { useState, useEffect } from 'react';
import { Clock, Loader2, Calendar, IndianRupee } from 'lucide-react';
import Modal from '../../components/Common/Modal';
import { api } from '../../services/api';

export default function NewShortStayModal({ isOpen, onClose, onSuccess }) {
  const [rooms, setRooms] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      loadRooms();
    }
  }, [isOpen]);

  const loadRooms = async () => {
    try {
      const data = await api.getRooms();
      setRooms(data);
      const available = data.find((r) => r.available_beds > 0);
      if (available) setSelectedRoomId(available.id);
    } catch (err) {
      console.error(err);
    }
  };

  const calculateDays = () => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diff = Math.max(1, Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24)));
    return diff;
  };

  const days = calculateDays();
  const totalCost = days * 600;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await api.createShortStay({
        room_id: selectedRoomId,
        guest_name: guestName,
        phone,
        email: email || null,
        check_in_date: checkIn,
        check_out_date: checkOut,
        daily_rate: 600,
      });
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Book Short-Stay Guest"
      subtitle="₹600/day • Strictly excluded from AC bills & login auth"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
            Select Room with Free Bed *
          </label>
          <select
            required
            value={selectedRoomId}
            onChange={(e) => setSelectedRoomId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
          >
            {rooms.map((rm) => (
              <option
                key={rm.id}
                value={rm.id}
                disabled={rm.available_beds === 0}
              >
                Room {rm.room_number} — {rm.available_beds}/{rm.capacity} Beds Free
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Guest Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Vikram Singh"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Guest Mobile Number *
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. +91 98765 11111"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Check-In Date *
            </label>
            <input
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Check-Out Date *
            </label>
            <input
              type="date"
              required
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary font-bold"
            />
          </div>
        </div>

        {/* Calculation Card */}
        <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-between text-xs">
          <div>
            <span className="text-text-muted block">
              {days} Nights @ ₹600/day
            </span>
            <span className="text-sm font-black text-sky-400">
              Total Booking: ₹{totalCost.toLocaleString('en-IN')}
            </span>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-300 font-bold text-[10px]">
            All-Inclusive
          </span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-accent/25 disabled:opacity-50"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <Clock className="w-4 h-4" />
              <span>Confirm Short-Stay Booking</span>
            </>
          )}
        </button>
      </form>
    </Modal>
  );
}
