import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Wrench,
  FileText,
  Bell,
  CheckCircle2,
  Zap,
  ArrowRight,
  RefreshCw,
  Pin,
  Shield,
  Bus,
  Utensils,
  Clock,
  PhoneCall,
  ChevronRight,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import PayRentModal from './PayRentModal';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';

export default function TenantHomeView({ onNavigate }) {
  const { user, profile } = useAuth();
  const [invoices, setInvoices] = useState([]);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payModalOpen, setPayModalOpen] = useState(false);

  // Meal Attendance State for fast toggle
  const [mealAttendance, setMealAttendance] = useState(() => {
    const saved = localStorage.getItem('own_nest_meal_attendance');
    return saved ? JSON.parse(saved) : { breakfast: true, lunch: true, dinner: true };
  });

  const loadData = async () => {
    try {
      const [invData, notData] = await Promise.all([
        api.getMyInvoices(),
        api.getNotices(),
      ]);
      setInvoices(invData || []);
      setNotices(notData || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const toggleQuickMeal = (meal) => {
    const updated = { ...mealAttendance, [meal]: !mealAttendance[meal] };
    setMealAttendance(updated);
    localStorage.setItem('own_nest_meal_attendance', JSON.stringify(updated));
  };

  const unpaidInvoice = invoices.find((inv) => inv.balance_amount > 0) || invoices[0];
  const hasDue = unpaidInvoice && unpaidInvoice.balance_amount > 0;

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-[#64748B]">
        <RefreshCw className="w-6 h-6 animate-spin text-[#0284C7]" />
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4 pb-28">
      {/* Welcome & Room Chip */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] text-[#64748B] font-bold block uppercase tracking-wider">
            Welcome home,
          </span>
          <h1 className="font-display text-xl font-extrabold text-[#0F172A] tracking-tight">
            {profile?.full_name || user?.fullName || 'Rahul Patel'}
          </h1>
        </div>

        <div className="px-3.5 py-1 rounded-full bg-[#E0F2FE] border border-[#BAE6FD] text-[#0369A1] font-bold text-xs shadow-xs">
          Room {profile?.room_number || user?.roomNumber || '101'}
        </div>
      </div>

      {/* Hero Rent Status Card */}
      {hasDue ? (
        <div className="p-6 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3.5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[#0284C7] uppercase tracking-wider">
              {unpaidInvoice.billing_month} Rent Bill
            </span>
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase rounded-full bg-amber-50 text-amber-700 border border-amber-200">
              Due by {unpaidInvoice.due_date}
            </span>
          </div>

          <div>
            <span className="font-display text-3xl sm:text-4xl font-black text-[#0F172A]">
              ₹{unpaidInvoice.balance_amount.toLocaleString('en-IN')}
            </span>
            <div className="flex items-center gap-3 text-xs text-[#475569] mt-1 font-medium">
              <span>Rent: ₹{unpaidInvoice.rent_amount.toLocaleString('en-IN')}</span>
              {unpaidInvoice.ac_amount > 0 && (
                <span className="text-[#0284C7] font-bold bg-[#E0F2FE] px-2 py-0.5 rounded-full">
                  + AC Sub-Meter: ₹{unpaidInvoice.ac_amount.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => setPayModalOpen(true)}
            className="w-full py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95 transition-all"
          >
            <CreditCard className="w-4 h-4" />
            <span>Pay ₹{unpaidInvoice.balance_amount.toLocaleString('en-IN')} Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="p-6 rounded-3xl bg-white border border-emerald-200 shadow-card space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              All Clear
            </span>
          </div>
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            Rent Paid for This Month! 🎉
          </h2>
          <p className="font-sans text-xs text-[#475569]">
            Thank you! Your invoices are settled. You can download your receipt anytime.
          </p>
          {invoices.length > 0 && (
            <button
              onClick={() => onNavigate('payments')}
              className="text-xs font-bold text-[#0284C7] hover:underline flex items-center gap-1 pt-1"
            >
              <span>View Past Receipts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Today's Food Menu & Quick Skip Card */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#FF6B00]">
              <Utensils className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Today's Food Mess 🍲
              </h3>
              <span className="text-[10px] text-[#64748B]">3 Meals Included • Pure Veg</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('mess')}
            className="text-xs font-bold text-[#0284C7] hover:underline flex items-center gap-0.5"
          >
            <span>Full Menu</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Quick Attendance Pills */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          <button
            onClick={() => toggleQuickMeal('breakfast')}
            className={`p-2.5 rounded-2xl border text-center transition-all active:scale-95 ${
              mealAttendance.breakfast
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold'
                : 'bg-slate-100 border-slate-200 text-slate-400 opacity-60'
            }`}
          >
            <span className="text-[10px] block">Breakfast</span>
            <span className="text-xs">{mealAttendance.breakfast ? '✓ Eating' : '✗ Skipped'}</span>
          </button>

          <button
            onClick={() => toggleQuickMeal('lunch')}
            className={`p-2.5 rounded-2xl border text-center transition-all active:scale-95 ${
              mealAttendance.lunch
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold'
                : 'bg-slate-100 border-slate-200 text-slate-400 opacity-60'
            }`}
          >
            <span className="text-[10px] block">Lunch</span>
            <span className="text-xs">{mealAttendance.lunch ? '✓ Eating' : '✗ Skipped'}</span>
          </button>

          <button
            onClick={() => toggleQuickMeal('dinner')}
            className={`p-2.5 rounded-2xl border text-center transition-all active:scale-95 ${
              mealAttendance.dinner
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold'
                : 'bg-slate-100 border-slate-200 text-slate-400 opacity-60'
            }`}
          >
            <span className="text-[10px] block">Dinner</span>
            <span className="text-xs">{mealAttendance.dinner ? '✓ Eating' : '✗ Skipped'}</span>
          </button>
        </div>
      </div>

      {/* PG Shuttle Service Quick Booking Card */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7]">
              <Bus className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Indus University Shuttle 🚐
              </h3>
              <span className="text-[10px] text-[#64748B]">Direct campus drops & evening return pickups</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('shuttle')}
            className="text-xs font-bold text-[#0284C7] hover:underline flex items-center gap-0.5"
          >
            <span>Schedule</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
            <span className="text-[10px] text-[#64748B] block font-bold">Morning Drops</span>
            <span className="font-bold text-[#0F172A]">8:15 AM & 8:45 AM</span>
            <span className="text-[10px] text-[#0284C7] block">Direct to Indus Campus</span>
          </div>

          <div className="p-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
            <span className="text-[10px] text-[#64748B] block font-bold">Evening Pickup</span>
            <span className="font-bold text-[#0F172A]">5:15 PM & 6:00 PM</span>
            <span className="text-[10px] text-[#0284C7] block">From Indus Main Gate</span>
          </div>
        </div>

        <button
          onClick={() => onNavigate('shuttle')}
          className="w-full py-2.5 rounded-2xl bg-[#0284C7] text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-xs"
        >
          <Bus className="w-3.5 h-3.5" />
          <span>Reserve Tomorrow's Indus Seat</span>
        </button>
      </div>

      {/* Quick Action Grid */}
      <div className="space-y-2.5">
        <h3 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
          Resident Services
        </h3>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => onNavigate('complaints')}
            className="p-4 rounded-3xl bg-white hover:bg-[#F0F6FC] border border-[#D2E5F8] text-left shadow-card active:scale-95 transition-all flex flex-col justify-between h-24"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs font-bold text-[#0F172A]">Maintenance</span>
              <span className="text-[10px] text-[#64748B]">Raise Room Ticket</span>
            </div>
          </button>

          <button
            onClick={() => onNavigate('payments')}
            className="p-4 rounded-3xl bg-white hover:bg-[#F0F6FC] border border-[#D2E5F8] text-left shadow-card active:scale-95 transition-all flex flex-col justify-between h-24"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs font-bold text-[#0F172A]">Receipts</span>
              <span className="text-[10px] text-[#64748B]">Download Invoices</span>
            </div>
          </button>

          <button
            onClick={() => onNavigate('notices')}
            className="p-4 rounded-3xl bg-white hover:bg-[#F0F6FC] border border-[#D2E5F8] text-left shadow-card active:scale-95 transition-all flex flex-col justify-between h-24"
          >
            <div className="w-8 h-8 rounded-xl bg-[#E0F2FE] text-[#0284C7] border border-[#BAE6FD] flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs font-bold text-[#0F172A]">Notices</span>
              <span className="text-[10px] text-[#64748B]">Announcements</span>
            </div>
          </button>

          <button
            onClick={() => onNavigate('profile')}
            className="p-4 rounded-3xl bg-white hover:bg-[#F0F6FC] border border-[#D2E5F8] text-left shadow-card active:scale-95 transition-all flex flex-col justify-between h-24"
          >
            <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs font-bold text-[#0F172A]">Profile & KYC</span>
              <span className="text-[10px] text-[#64748B]">Agreement & ID</span>
            </div>
          </button>
        </div>
      </div>

      {/* Emergency SOS Button */}
      <div className="p-4 rounded-3xl bg-red-50 border border-red-200 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-xs">
            <PhoneCall className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display text-xs font-bold text-red-900">
              Emergency SOS / On-Site Host
            </h4>
            <p className="font-sans text-[10px] text-red-700">
              24/7 on-site emergency assistance
            </p>
          </div>
        </div>

        <a
          href="tel:+919310016146"
          className="px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider active:scale-95 shadow-md transition-all"
        >
          Call Host
        </a>
      </div>

      {/* Pay Rent Modal */}
      <PayRentModal
        isOpen={payModalOpen}
        onClose={() => setPayModalOpen(false)}
        invoice={unpaidInvoice}
        onSuccess={loadData}
      />
    </div>
  );
}
