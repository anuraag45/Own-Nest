import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Utensils,
  Bus,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  ChevronRight,
  ArrowRight,
  Shield,
  LifeBuoy,
  FileText,
  MapPin,
  Zap,
  HelpCircle,
  GraduationCap,
  Users,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import PayModal from './PayModal';

export default function ResidentHomeView({ onNavigate }) {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState([]);
  const [loadingInvoices, setLoadingInvoices] = useState(true);
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  // Quick State for Shuttle and Mess
  const [shuttleBooked, setShuttleBooked] = useState(() => {
    return localStorage.getItem('own_nest_shuttle_booked') === 'true';
  });

  const [mealAttendance, setMealAttendance] = useState(() => {
    const saved = localStorage.getItem('own_nest_quick_meals');
    return saved ? JSON.parse(saved) : { breakfast: true, lunch: true, snacks: true, dinner: true };
  });

  useEffect(() => {
    loadMyInvoices();
  }, []);

  const loadMyInvoices = async () => {
    try {
      setLoadingInvoices(true);
      const res = await api.get('/invoices/my');
      const data = Array.isArray(res) ? res : res?.data || [];
      setInvoices(data);
    } catch (err) {
      console.warn('Could not fetch invoices:', err);
    } finally {
      setLoadingInvoices(false);
    }
  };

  const unpaidInvoice = invoices.find(
    (inv) => inv.status === 'UNPAID' || inv.status === 'PARTIALLY_PAID'
  );

  const handleOpenPay = (inv) => {
    setSelectedInvoice(inv || unpaidInvoice);
    setPayModalOpen(true);
  };

  const handlePaymentSuccess = () => {
    setPayModalOpen(false);
    loadMyInvoices();
  };

  const toggleQuickMeal = (mealKey) => {
    const updated = { ...mealAttendance, [mealKey]: !mealAttendance[mealKey] };
    setMealAttendance(updated);
    localStorage.setItem('own_nest_quick_meals', JSON.stringify(updated));
  };

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Resident Welcome Banner */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
            Welcome Back
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            {user?.full_name || 'Resident'} 👋
          </h1>
          <p className="font-sans text-xs text-[#64748B] flex items-center gap-1.5 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>Room 101 • Own Nest PG Shilaj</span>
          </p>
        </div>

        <button
          onClick={() => onNavigate('profile')}
          className="w-10 h-10 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] font-bold shadow-xs active:scale-95 transition-all"
        >
          {user?.full_name ? user.full_name.charAt(0) : 'R'}
        </button>
      </div>

      {/* Rent & Invoicing Status Card */}
      {unpaidInvoice ? (
        <div className="p-6 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-wider text-amber-800">
                {unpaidInvoice.billing_month} Rent Due
              </span>
            </div>

            <span className="px-2.5 py-1 text-[10px] font-bold uppercase rounded-full bg-amber-50 text-amber-700 border border-amber-200">
              Due {unpaidInvoice.due_date}
            </span>
          </div>

          <div>
            <span className="font-display text-3xl sm:text-4xl font-black text-[#0F172A]">
              ₹{Number(unpaidInvoice.balance_amount).toLocaleString('en-IN')}
            </span>
            <div className="flex items-center gap-3 text-xs text-[#475569] mt-1 font-medium">
              <span>Rent: ₹{Number(unpaidInvoice.rent_amount).toLocaleString('en-IN')}</span>
              {Number(unpaidInvoice.ac_amount) > 0 && (
                <span className="text-[#0284C7] font-bold bg-[#E0F2FE] px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  AC: ₹{Number(unpaidInvoice.ac_amount).toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => handleOpenPay(unpaidInvoice)}
            className="w-full py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95 transition-all"
          >
            <CreditCard className="w-4 h-4" />
            <span>Pay ₹{Number(unpaidInvoice.balance_amount).toLocaleString('en-IN')} Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="p-6 rounded-3xl bg-white border border-emerald-200 shadow-card space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-700">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span className="text-xs font-extrabold uppercase tracking-wider">
                All Clear
              </span>
            </div>
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              PAID
            </span>
          </div>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            Rent Paid for This Month! 🎉
          </h2>
          <p className="font-sans text-xs text-[#475569]">
            Thank you! Your room dues are completely settled. You can download your official tax receipt anytime.
          </p>

          <div className="pt-1 flex items-center gap-2">
            <button
              onClick={() => onNavigate('payments')}
              className="text-xs font-bold text-[#0284C7] hover:underline flex items-center gap-1"
            >
              <span>View Past Receipts & History</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Dedicated Indus University Shuttle Card */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7]">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Indus University Shuttle 🚐
              </h3>
              <span className="text-[10px] text-[#64748B]">Exclusive round-trip campus drops</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('shuttle')}
            className="text-xs font-bold text-[#0284C7] hover:underline flex items-center gap-0.5"
          >
            <span>Passes</span>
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
            <span className="text-[10px] text-[#64748B] block font-bold">Evening Return</span>
            <span className="font-bold text-[#0F172A]">5:15 PM & 6:00 PM</span>
            <span className="text-[10px] text-[#0284C7] block">From Indus Main Gate</span>
          </div>
        </div>

        <button
          onClick={() => onNavigate('shuttle')}
          className="w-full py-2.5 rounded-2xl bg-[#0284C7] text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-xs"
        >
          <Bus className="w-3.5 h-3.5" />
          <span>{shuttleBooked ? 'View Tomorrow\'s Reserved Seat' : 'Reserve Tomorrow\'s Indus Seat'}</span>
        </button>
      </div>

      {/* Food Mess Today's Menu & 1-Tap Skip Card */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#FF6B00]">
              <Utensils className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Today's PG Kitchen Menu 🍲
              </h3>
              <span className="text-[10px] text-[#64748B]">Pure vegetarian home-style meals</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('mess')}
            className="text-xs font-bold text-[#FF6B00] hover:underline flex items-center gap-0.5"
          >
            <span>7-Day Menu</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 1-Tap Skip Meal Toggles */}
        <p className="text-[11px] text-[#475569]">
          Tap to toggle meal attendance so the kitchen prepares the right portion:
        </p>

        <div className="grid grid-cols-4 gap-1.5">
          {[
            { key: 'breakfast', label: 'Breakfast', time: '8:00 AM' },
            { key: 'lunch', label: 'Lunch', time: '1:00 PM' },
            { key: 'snacks', label: 'Chai', time: '5:30 PM' },
            { key: 'dinner', label: 'Dinner', time: '8:30 PM' },
          ].map((m) => {
            const isEating = mealAttendance[m.key];
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => toggleQuickMeal(m.key)}
                className={`p-2 rounded-2xl border text-center transition-all active:scale-95 ${
                  isEating
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold shadow-2xs'
                    : 'bg-slate-100 border-slate-200 text-slate-400 opacity-60'
                }`}
              >
                <span className="text-[10px] block truncate">{m.label}</span>
                <span className="text-[11px] font-extrabold block">
                  {isEating ? '✓ Eating' : '✗ Skip'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Services Grid */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => onNavigate('helpdesk')}
          className="p-3.5 rounded-2xl bg-white border border-[#D2E5F8] text-[#0F172A] hover:bg-[#F0F6FC] font-bold text-xs flex flex-col justify-between h-20 shadow-card active:scale-95 transition-all text-left"
        >
          <HelpCircle className="w-4 h-4 text-[#0284C7]" />
          <span>Raise Ticket</span>
        </button>

        <button
          onClick={() => onNavigate('vault')}
          className="p-3.5 rounded-2xl bg-white border border-[#D2E5F8] text-[#0F172A] hover:bg-[#F0F6FC] font-bold text-xs flex flex-col justify-between h-20 shadow-card active:scale-95 transition-all text-left"
        >
          <FileText className="w-4 h-4 text-[#FF6B00]" />
          <span>KYC & Vault</span>
        </button>

        <button
          onClick={() => onNavigate('notices')}
          className="p-3.5 rounded-2xl bg-white border border-[#D2E5F8] text-[#0F172A] hover:bg-[#F0F6FC] font-bold text-xs flex flex-col justify-between h-20 shadow-card active:scale-95 transition-all text-left"
        >
          <Shield className="w-4 h-4 text-emerald-600" />
          <span>Noticeboard</span>
        </button>
      </div>

      {/* Emergency SOS & PG Manager Hotline */}
      <div className="p-4 rounded-3xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shadow-xs">
            <LifeBuoy className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display text-xs font-bold text-[#0F172A]">
              Emergency Desk & SOS
            </h4>
            <p className="font-sans text-[10px] text-[#64748B]">
              24/7 PG Caretaker & Security
            </p>
          </div>
        </div>

        <a
          href="tel:+919310016146"
          className="px-3.5 py-1.5 rounded-full bg-white text-rose-600 border border-rose-200 font-bold text-xs hover:bg-rose-50 active:scale-95 shadow-xs transition-all"
        >
          Call SOS
        </a>
      </div>

      {/* Payment Modal */}
      {selectedInvoice && (
        <PayModal
          isOpen={payModalOpen}
          onClose={() => setPayModalOpen(false)}
          invoice={selectedInvoice}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}
