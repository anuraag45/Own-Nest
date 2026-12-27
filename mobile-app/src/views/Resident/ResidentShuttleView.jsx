import React, { useState } from 'react';
import {
  Bus,
  Clock,
  MapPin,
  Check,
  Phone,
  MessageSquare,
  Sparkles,
  GraduationCap,
  AlertCircle,
  Navigation,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const INDUS_DESTINATION = {
  name: 'Indus University Campus',
  location: 'Rancharda, Via Shilaj, Ahmedabad',
  distance: '4.2 km',
  time: '8-10 mins',
  morningBatches: ['8:15 AM', '8:45 AM'],
  eveningBatches: ['5:15 PM', '6:00 PM'],
};

export default function ResidentShuttleView() {
  const { showSuccess, showInfo } = useToast();
  const [selectedBatch, setSelectedBatch] = useState('8:15 AM');
  const [bookingConfirmed, setBookingConfirmed] = useState(() => {
    return localStorage.getItem('own_nest_shuttle_booked') === 'true';
  });

  const handleBookSeat = () => {
    setBookingConfirmed(true);
    localStorage.setItem('own_nest_shuttle_booked', 'true');
    showSuccess(`Indus Shuttle seat booked for ${selectedBatch} departure!`);
  };

  const handleCancelBooking = () => {
    setBookingConfirmed(false);
    localStorage.removeItem('own_nest_shuttle_booked');
    showInfo('Shuttle reservation cancelled.');
  };

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
            PG Campus Transport
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Indus Shuttle 🚐
          </h1>
          <p className="font-sans text-xs text-[#64748B] mt-0.5">
            Dedicated round-trip transport for Indus University students
          </p>
        </div>

        <div className="px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD] text-xs font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#0284C7]" />
          <span>Included</span>
        </div>
      </div>

      {/* Booking Ticket / Reserve Form */}
      {bookingConfirmed ? (
        <div className="p-5 rounded-3xl bg-emerald-50 border border-emerald-200 shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Tomorrow's Indus Shuttle Pass Active</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-200 text-emerald-900 text-[10px] font-extrabold">
              CONFIRMED
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-emerald-200 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Destination:</span>
              <span className="font-bold text-[#0F172A]">{INDUS_DESTINATION.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Morning Departure:</span>
              <span className="font-bold text-[#0284C7]">{selectedBatch} (Main PG Gate)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Commute Estimate:</span>
              <span className="font-bold text-emerald-700">⚡ {INDUS_DESTINATION.time} ({INDUS_DESTINATION.distance})</span>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <a
              href={`https://wa.me/919310016146?text=Hi%20Shuttle%20Manager!%20I%20have%20booked%20the%20${selectedBatch}%20morning%20shuttle%20to%20Indus%20University.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 rounded-full bg-[#0284C7] text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 shadow-xs"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Driver</span>
            </a>

            <button
              onClick={handleCancelBooking}
              className="px-4 py-2.5 rounded-full bg-white text-rose-600 border border-rose-200 hover:bg-rose-50 text-xs font-bold active:scale-95"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7]">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#0F172A]">
                  Reserve Tomorrow's Indus Shuttle Seat
                </h3>
                <span className="text-[10px] text-[#64748B]">
                  Departs directly from PG gate to Indus Campus
                </span>
              </div>
            </div>
          </div>

          {/* Route Overview */}
          <div className="p-3.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-[#0F172A] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                {INDUS_DESTINATION.name}
              </span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Direct Route
              </span>
            </div>
            <p className="text-[11px] text-[#64748B]">
              {INDUS_DESTINATION.location} • {INDUS_DESTINATION.distance} • ~{INDUS_DESTINATION.time} commute
            </p>
          </div>

          {/* Morning Slot Selector */}
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
              Select Morning Departure Slot
            </label>
            <div className="flex items-center gap-2">
              {INDUS_DESTINATION.morningBatches.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedBatch(slot)}
                  className={`flex-1 py-3 rounded-2xl border text-xs font-bold transition-all active:scale-95 flex items-center justify-center gap-1.5 ${
                    selectedBatch === slot
                      ? 'bg-[#FF6B00] text-white border-[#FF6B00] shadow-sm'
                      : 'bg-[#F0F6FC] text-[#475569] border-[#D2E5F8] hover:bg-[#E4F0FB]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>{slot} Batch</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleBookSeat}
            className="w-full py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95 transition-all"
          >
            <Bus className="w-4 h-4" />
            <span>Confirm Indus Shuttle Pass</span>
          </button>
        </div>
      )}

      {/* Evening Return Schedule Card */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Evening Return Pickup from Indus
              </h3>
              <span className="text-[10px] text-[#64748B]">
                Pickups from Indus University Main Gate back to Shilaj
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2 text-xs">
          <div className="p-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
            <div>
              <span className="font-bold text-[#0F172A] block">Batch 1 Return</span>
              <span className="text-[10px] text-[#64748B]">Indus University Main Gate</span>
            </div>
            <span className="font-extrabold text-[#0284C7] bg-[#E0F2FE] px-2.5 py-1 rounded-full text-xs">
              5:15 PM
            </span>
          </div>

          <div className="p-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
            <div>
              <span className="font-bold text-[#0F172A] block">Batch 2 Return</span>
              <span className="text-[10px] text-[#64748B]">Indus University Main Gate</span>
            </div>
            <span className="font-extrabold text-[#0284C7] bg-[#E0F2FE] px-2.5 py-1 rounded-full text-xs">
              6:00 PM
            </span>
          </div>
        </div>
      </div>

      {/* Driver Contact Hotline */}
      <div className="p-4 rounded-3xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-white border border-[#D2E5F8] flex items-center justify-center text-[#0284C7] shadow-xs">
            <Phone className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display text-xs font-bold text-[#0F172A]">
              Indus Shuttle Driver
            </h4>
            <p className="font-sans text-[10px] text-[#64748B]">
              Direct line for live gate pickup coordination
            </p>
          </div>
        </div>

        <a
          href="tel:+919310016146"
          className="px-3.5 py-1.5 rounded-full bg-white text-[#0284C7] border border-[#D2E5F8] font-bold text-xs hover:bg-[#E0F2FE] active:scale-95 shadow-xs transition-all"
        >
          Call Driver
        </a>
      </div>
    </div>
  );
}
