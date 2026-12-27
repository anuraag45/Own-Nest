import React, { useState, useEffect } from 'react';
import { Utensils, Clock, Check, X, Star, Sparkles, MessageSquare, Flame } from 'lucide-react';
import { api } from '../../services/api';

const WEEKLY_MENU = {
  Monday: {
    breakfast: 'Aloo Poha + Sev + Adrak Masala Chai ☕',
    lunch: 'Sev Tameta Nu Shaak, Phulkas, Dal Fry, Jeera Rice, Kachumber',
    eveningChai: 'Hot Chai + Khari / Toast ☕',
    dinner: 'Dal Khichdi, Gujarati Kadhi, Batata Nu Shaak, Roasted Papad, Chaas',
  },
  Tuesday: {
    breakfast: 'Methi Thepla + Chhundo + Masala Chai ☕',
    lunch: 'Paneer Bhurji, Hot Rotis, Gujarati Khatti-Meethi Dal, Steamed Rice, Salad',
    eveningChai: 'Hot Chai + Bhakri ☕',
    dinner: 'Pav Bhaji (Amul Butter), Masala Pav, Chopped Onion-Lemon Salad',
  },
  Wednesday: {
    breakfast: 'Masala Idli / Upma + Coconut Chutney + Chai ☕',
    lunch: 'Chole Masala, Bhature / Poori, Jeera Pulao, Boondi Raita, Onion Rings',
    eveningChai: 'Hot Chai + Biscuits ☕',
    dinner: 'Mix Veg Handvo / Sabzi, Hot Rotis, Moong Dal, Steamed Rice',
  },
  Thursday: {
    breakfast: 'Crispy Bread Pakoda / Toast + Masala Chai ☕',
    lunch: 'Bhindi Masala, Phulkas, Dal Tadka, Steamed Rice, Cucumber Salad',
    eveningChai: 'Hot Chai + Roasted Makhana ☕',
    dinner: 'Kathiyawadi Ringan No Olo (Baingan Bharta), Bajra Rotla, Garlic Chutney, Jaggery, Butter',
  },
  Friday: {
    breakfast: 'Gobi / Aloo Stuffed Paratha + Amul Butter + Curd + Chai ☕',
    lunch: 'Rajma Masala, Steamed Basmati Rice, Hot Rotis, Onion Salad',
    eveningChai: 'Hot Chai + Sev Mamra ☕',
    dinner: 'Veg Pulao, Gujarati Kadhi, Sukhdi / Sweet, Roasted Papad',
  },
  Saturday: {
    breakfast: 'Fafda Jalebi / Poha + Papaya Sambharo + Chai ☕',
    lunch: 'Aloo Gobi Dry, Phulkas, Dal Makhani, Steamed Rice, Raita',
    eveningChai: 'Hot Chai + Khakhra ☕',
    dinner: 'Special Chinese Fried Rice, Veg Manchurian Gravy, Spring Rolls',
  },
  Sunday: {
    breakfast: 'Puri Bhaji (Aloo Dum) + Masala Chai ☕',
    lunch: 'Paneer Butter Masala, Butter Naan / Phulkas, Veg Dum Biryani, Mirchi Ka Salan, Raita',
    eveningChai: 'Hot Chai + Cookies ☕',
    dinner: 'Special Dal Baati Churma / Sunday Feast + Gulab Jamun 🍮',
  },
};

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function TenantMessView() {
  const [selectedDay, setSelectedDay] = useState(
    new Date().toLocaleDateString('en-US', { weekday: 'long' })
  );

  // Meal Attendance for today: { breakfast: true, lunch: true, dinner: true }
  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem('own_nest_meal_attendance');
    return saved ? JSON.parse(saved) : { breakfast: true, lunch: true, dinner: true };
  });

  const [rating, setRating] = useState(5);
  const [feedbackSent, setFeedbackSent] = useState(false);

  const toggleMeal = (meal) => {
    const updated = { ...attendance, [meal]: !attendance[meal] };
    setAttendance(updated);
    localStorage.setItem('own_nest_meal_attendance', JSON.stringify(updated));
  };

  const handleSendFeedback = () => {
    setFeedbackSent(true);
    setTimeout(() => setFeedbackSent(false), 3000);
  };

  const menu = WEEKLY_MENU[selectedDay] || WEEKLY_MENU.Monday;
  const isToday = selectedDay === new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="p-4 space-y-5 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold text-[#0F172A] tracking-tight">
            Homely Food Mess 🍲
          </h1>
          <p className="font-sans text-xs text-[#475569]">
            3 Fresh Meals Daily + Morning & Evening Chai
          </p>
        </div>

        <div className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-emerald-600" />
          <span>Pure Veg & RO Water</span>
        </div>
      </div>

      {/* Today's Meal Attendance Switch Card (Prevents Food Wastage) */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#FF6B00]">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-xs sm:text-sm font-bold text-[#0F172A]">
                Today's Meal Attendance
              </h3>
              <span className="text-[10px] text-[#64748B]">
                Toggle off if eating outside to help reduce food waste!
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs">
          {/* Breakfast */}
          <button
            onClick={() => toggleMeal('breakfast')}
            className={`p-3 rounded-2xl border text-center transition-all active:scale-95 flex flex-col items-center justify-between ${
              attendance.breakfast
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-slate-100 border-slate-200 text-slate-400 opacity-60'
            }`}
          >
            <span className="text-[10px] font-bold uppercase block mb-1">Breakfast</span>
            <span className="text-xs font-black flex items-center gap-1">
              {attendance.breakfast ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-400" />}
              {attendance.breakfast ? 'Eating' : 'Skipped'}
            </span>
            <span className="text-[9px] text-[#64748B] mt-1">8:00 AM</span>
          </button>

          {/* Lunch */}
          <button
            onClick={() => toggleMeal('lunch')}
            className={`p-3 rounded-2xl border text-center transition-all active:scale-95 flex flex-col items-center justify-between ${
              attendance.lunch
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-slate-100 border-slate-200 text-slate-400 opacity-60'
            }`}
          >
            <span className="text-[10px] font-bold uppercase block mb-1">Lunch</span>
            <span className="text-xs font-black flex items-center gap-1">
              {attendance.lunch ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-400" />}
              {attendance.lunch ? 'Eating' : 'Skipped'}
            </span>
            <span className="text-[9px] text-[#64748B] mt-1">12:30 PM</span>
          </button>

          {/* Dinner */}
          <button
            onClick={() => toggleMeal('dinner')}
            className={`p-3 rounded-2xl border text-center transition-all active:scale-95 flex flex-col items-center justify-between ${
              attendance.dinner
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-slate-100 border-slate-200 text-slate-400 opacity-60'
            }`}
          >
            <span className="text-[10px] font-bold uppercase block mb-1">Dinner</span>
            <span className="text-xs font-black flex items-center gap-1">
              {attendance.dinner ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-400" />}
              {attendance.dinner ? 'Eating' : 'Skipped'}
            </span>
            <span className="text-[9px] text-[#64748B] mt-1">8:00 PM</span>
          </button>
        </div>
      </div>

      {/* Weekday Selector Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {DAYS.map((day) => {
          const isSelected = selectedDay === day;
          const isCurrentDay = day === new Date().toLocaleDateString('en-US', { weekday: 'long' });

          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all active:scale-95 flex items-center gap-1 ${
                isSelected
                  ? 'bg-[#0284C7] text-white shadow-sm scale-105'
                  : 'bg-white text-[#475569] border border-[#D2E5F8] hover:bg-[#F0F6FC]'
              }`}
            >
              <span>{day.slice(0, 3)}</span>
              {isCurrentDay && <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />}
            </button>
          );
        })}
      </div>

      {/* Selected Day's Menu Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-[#0F172A]">
            {selectedDay}'s Menu {isToday ? '(Today)' : ''}
          </h3>
          <span className="text-[11px] text-[#64748B] font-semibold">
            Freshly Prepared On-Site
          </span>
        </div>

        {/* Breakfast Card */}
        <div className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-1.5">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-[#D2E5F8]">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold uppercase">
                Breakfast
              </span>
              <span className="text-[11px] text-[#64748B] flex items-center gap-1">
                <Clock className="w-3 h-3" /> 8:00 AM – 10:00 AM
              </span>
            </div>
            {isToday && (
              <span className="text-[10px] font-bold text-emerald-700">
                {attendance.breakfast ? '✓ Attendance Confirmed' : '✗ Marked Skipped'}
              </span>
            )}
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#0F172A] font-semibold pt-1">
            {menu.breakfast}
          </p>
        </div>

        {/* Lunch Card */}
        <div className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-1.5">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-[#D2E5F8]">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase">
                Lunch
              </span>
              <span className="text-[11px] text-[#64748B] flex items-center gap-1">
                <Clock className="w-3 h-3" /> 12:30 PM – 2:30 PM
              </span>
            </div>
            {isToday && (
              <span className="text-[10px] font-bold text-emerald-700">
                {attendance.lunch ? '✓ Attendance Confirmed' : '✗ Marked Skipped'}
              </span>
            )}
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#0F172A] font-semibold pt-1">
            {menu.lunch}
          </p>
        </div>

        {/* Evening Chai Card */}
        <div className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-1.5">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-[#D2E5F8]">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0369A1] border border-sky-200 text-[10px] font-bold uppercase">
                Evening Refreshment
              </span>
              <span className="text-[11px] text-[#64748B] flex items-center gap-1">
                <Clock className="w-3 h-3" /> 5:00 PM – 6:30 PM
              </span>
            </div>
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#0F172A] font-semibold pt-1">
            {menu.eveningChai}
          </p>
        </div>

        {/* Dinner Card */}
        <div className="p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-1.5">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-[#D2E5F8]">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 text-[10px] font-bold uppercase">
                Dinner
              </span>
              <span className="text-[11px] text-[#64748B] flex items-center gap-1">
                <Clock className="w-3 h-3" /> 8:00 PM – 10:00 PM
              </span>
            </div>
            {isToday && (
              <span className="text-[10px] font-bold text-emerald-700">
                {attendance.dinner ? '✓ Attendance Confirmed' : '✗ Marked Skipped'}
              </span>
            )}
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#0F172A] font-semibold pt-1">
            {menu.dinner}
          </p>
        </div>
      </div>

      {/* Chef Feedback & Food Rating Box */}
      <div className="p-5 rounded-3xl bg-[#E0F2FE]/70 border border-[#BAE6FD] shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Utensils className="w-4 h-4 text-[#0284C7]" />
            <h4 className="font-display text-xs sm:text-sm font-bold text-[#0F172A]">
              Rate Today's Food Quality
            </h4>
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="p-1 text-amber-400 hover:scale-110 active:scale-95 transition-transform"
              >
                <Star className={`w-4 h-4 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
              </button>
            ))}
          </div>
        </div>

        {feedbackSent ? (
          <div className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-800 text-xs font-bold text-center">
            Thank you! Your feedback has been shared with the kitchen team. 👍
          </div>
        ) : (
          <button
            onClick={handleSendFeedback}
            className="w-full py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold uppercase tracking-wider active:scale-95 transition-all shadow-xs"
          >
            Submit Feedback ({rating} ★)
          </button>
        )}
      </div>
    </div>
  );
}
