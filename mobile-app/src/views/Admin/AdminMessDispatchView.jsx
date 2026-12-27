import React, { useState } from 'react';
import {
  Utensils,
  Bus,
  Clock,
  CheckCircle2,
  Users,
  MessageSquare,
  Sparkles,
  Phone,
  GraduationCap,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function AdminMessDispatchView() {
  const { showSuccess } = useToast();

  const handleShareKitchenManifest = () => {
    showSuccess('Kitchen headcount manifest copied to clipboard & WhatsApp prepared!');
  };

  const handleShareShuttleManifest = () => {
    showSuccess('Indus University shuttle passenger manifest prepared for driver!');
  };

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
          Daily PG Operations
        </span>
        <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
          Mess & Shuttle Dispatch 🍲🚐
        </h1>
        <p className="font-sans text-xs text-[#64748B] mt-0.5">
          Real-time kitchen portions and Indus University bus manifests
        </p>
      </div>

      {/* Today's Kitchen Headcount Matrix */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <Utensils className="w-4 h-4 text-[#FF6B00]" />
            <h3 className="font-display text-xs font-bold text-[#0F172A]">
              Today's Kitchen Headcount Sheet
            </h3>
          </div>
          <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold border border-emerald-200">
            58 Total Active
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
            <span className="text-[10px] text-[#64748B] block font-bold">Breakfast (8:00 AM)</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-display font-black text-xl text-[#0F172A]">54</span>
              <span className="text-[10px] text-rose-600 font-bold">4 Skipped</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
            <span className="text-[10px] text-[#64748B] block font-bold">Lunch (1:00 PM)</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-display font-black text-xl text-[#0F172A]">52</span>
              <span className="text-[10px] text-rose-600 font-bold">6 Skipped</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
            <span className="text-[10px] text-[#64748B] block font-bold">Chai & Snacks (5:30 PM)</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-display font-black text-xl text-[#0F172A]">56</span>
              <span className="text-[10px] text-rose-600 font-bold">2 Skipped</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
            <span className="text-[10px] text-[#64748B] block font-bold">Dinner (8:30 PM)</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-display font-black text-xl text-[#0F172A]">54</span>
              <span className="text-[10px] text-rose-600 font-bold">4 Skipped</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleShareKitchenManifest}
          className="w-full py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 shadow-xs transition-all"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp Portions to Chef</span>
        </button>
      </div>

      {/* Indus University Shuttle Dispatch Matrix */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#0284C7]" />
            <h3 className="font-display text-xs font-bold text-[#0F172A]">
              Indus University Shuttle Dispatch
            </h3>
          </div>
          <span className="text-[10px] text-[#0284C7] bg-[#E0F2FE] px-2 py-0.5 rounded-full font-bold">
            Indus Campus Route
          </span>
        </div>

        <div className="space-y-2 text-xs">
          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
            <div>
              <span className="font-bold text-[#0F172A] block">Batch 1 Departure (8:15 AM)</span>
              <span className="text-[10px] text-[#64748B]">Indus University Main Gate</span>
            </div>
            <span className="font-display font-black text-sm text-[#0284C7] bg-[#E0F2FE] px-3 py-1 rounded-xl">
              14 Booked
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
            <div>
              <span className="font-bold text-[#0F172A] block">Batch 2 Departure (8:45 AM)</span>
              <span className="text-[10px] text-[#64748B]">Indus University Main Gate</span>
            </div>
            <span className="font-display font-black text-sm text-[#0284C7] bg-[#E0F2FE] px-3 py-1 rounded-xl">
              11 Booked
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleShareShuttleManifest}
          className="w-full py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 shadow-xs transition-all"
        >
          <Bus className="w-3.5 h-3.5" />
          <span>Send Passenger List to Driver</span>
        </button>
      </div>
    </div>
  );
}
