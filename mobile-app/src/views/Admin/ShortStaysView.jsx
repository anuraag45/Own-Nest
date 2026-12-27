import React, { useState, useEffect } from 'react';
import { Clock, Plus, RefreshCw, Calendar, IndianRupee } from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import NewShortStayModal from './NewShortStayModal';
import { api } from '../../services/api';

export default function ShortStaysView({ onOpenNewBooking }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newModalOpen, setNewModalOpen] = useState(false);

  const loadBookings = async () => {
    try {
      const data = await api.getShortStays();
      setBookings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="p-4 space-y-4 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            Short-Stay Guests
          </h1>
          <p className="text-xs text-text-secondary">
            ₹600/day flexible bookings
          </p>
        </div>
        <button
          onClick={() => setNewModalOpen(true)}
          className="px-3.5 py-2 rounded-xl bg-accent text-black font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-accent/20 active:scale-95 transition-transform"
        >
          <Plus className="w-4 h-4" />
          <span>New Booking</span>
        </button>
      </div>

      {/* Bookings List */}
      {loading ? (
        <div className="py-12 flex justify-center text-accent">
          <RefreshCw className="w-6 h-6 animate-spin" />
        </div>
      ) : bookings.length === 0 ? (
        <div className="p-8 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted space-y-3">
          <p>No short-stay bookings recorded yet.</p>
          <button
            onClick={() => setNewModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-accent text-black font-bold text-xs"
          >
            Create First Booking
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="p-4 rounded-2xl bg-background-surface1 border border-border shadow-md flex items-center justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-text-primary">
                    {b.guest_name}
                  </span>
                  <span className="text-[10px] font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-md border border-sky-500/20">
                    Room {b.room_number}
                  </span>
                </div>
                <div className="text-[11px] text-text-muted">
                  <span>{b.phone}</span>
                  <span className="mx-1.5">•</span>
                  <span>{b.total_days} Days ({b.check_in_date} to {b.check_out_date})</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-sm font-black text-sky-400 block">
                  ₹{b.total_amount.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-text-muted">₹600/day</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Booking Modal */}
      <NewShortStayModal
        isOpen={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        onSuccess={loadBookings}
      />
    </div>
  );
}
