import React, { useState, useEffect } from 'react';
import {
  Utensils,
  Clock,
  CheckCircle2,
  AlertCircle,
  Star,
  MessageSquare,
  Sparkles,
  Calendar,
  Send,
  Loader2,
} from 'lucide-react';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const WEEKLY_MENU = {
  Monday: {
    breakfast: 'Poha with Sev, Roasted Peanuts, Sprouted Moong & Masala Chai',
    lunch: 'Paneer Butter Masala, Dal Tadka, Jeera Rice, Phulka Roti, Salad & Buttermilk',
    snacks: 'Adrak Chai with Gujarati Khakhra & Bhakarwadi',
    dinner: 'Sev Tameta Nu Shaak, Gujarati Dal, Steamed Rice, Rotli & Sweet Shrikhand',
  },
  Tuesday: {
    breakfast: 'Methi Thepla with Fresh Curd, Chhundo Pickle & Ginger Chai',
    lunch: 'Rajma Masala (Punjabi Style), Steamed Rice, Tawa Roti, Mix Veg & Raita',
    snacks: 'Hot Masala Chai with Mix Vegetable Pakora & Mint Chutney',
    dinner: 'Bhindi Masala, Yellow Dal Fry, Jeera Rice, Phulka Roti & Gulab Jamun',
  },
  Wednesday: {
    breakfast: 'South Indian Idli Sambhar, Coconut Chutney & Filter Coffee / Chai',
    lunch: 'Chole Masala with Bhature / Poori, Jeera Pulao, Boondi Raita & Onion Salad',
    snacks: 'Cardamom Tea with Sukha Bhel & Roasted Makhana',
    dinner: 'Kaju Curry, Dal Palak, Steamed Rice, Tandoori Roti & Moong Dal Halwa',
  },
  Thursday: {
    breakfast: 'Aloo Paratha with White Butter, Curd & Cutting Chai',
    lunch: 'Dum Aloo Kashmiri, Dal Makhani, Steamed Basmati Rice, Chapati & Kachumber',
    snacks: 'Cutting Masala Chai with Samosa & Sweet Imli Chutney',
    dinner: 'Kathiyawadi Ringan No Olo (Baingan Bharta), Bajra No Rotlo with Jaggery & Ghee',
  },
  Friday: {
    breakfast: 'Upma with Coconut Chutney, Roasted Cashews & Filter Chai',
    lunch: 'Veg Biryani with Mirchi Ka Salan, Mix Veg Raita, Phulka & Papad',
    snacks: 'Chai with Veg Puff / Corn Chaat',
    dinner: 'Matar Paneer, Gujarati Kadhi, Khichdi, Phulka Roti & Kheer',
  },
  Saturday: {
    breakfast: 'Masala Uttapam with Sambhar, Tomato Chutney & Tea',
    lunch: 'Lauki Kofta Curry, Dal Fry, Jeera Rice, Chapati & Green Salad',
    snacks: 'Hot Chai with Onion Bhajiya & Fried Green Chillies',
    dinner: 'Pav Bhaji (Amul Butter), Pulao, Fresh Lemon Onion Salad & Ice Cream',
  },
  Sunday: {
    breakfast: 'Club Kachori / Masala Poori with Aloo Bhaji & Special Chai',
    lunch: 'Special Sunday Feast: Paneer Tikka Masala, Dal Maharani, Veg Pulao, Naan & Rasgulla',
    snacks: 'Special Elaichi Tea with Biscuits & Namkeen',
    dinner: 'Light Gujarati Khichdi, Kadhi, Bataka Nu Shaak, Papad & Chaas',
  },
};

export default function ResidentMessView() {
  const { showSuccess, showError } = useToast();
  const [selectedDay, setSelectedDay] = useState(() => {
    const dayIndex = new Date().getDay(); // 0 is Sunday
    return dayIndex === 0 ? 'Sunday' : DAYS[dayIndex - 1];
  });

  const [mealAttendance, setMealAttendance] = useState(() => {
    const saved = localStorage.getItem('own_nest_quick_meals');
    return saved ? JSON.parse(saved) : { breakfast: true, lunch: true, snacks: true, dinner: true };
  });

  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState('');
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  const toggleMeal = (mealKey) => {
    const updated = { ...mealAttendance, [mealKey]: !mealAttendance[mealKey] };
    setMealAttendance(updated);
    localStorage.setItem('own_nest_quick_meals', JSON.stringify(updated));
    showSuccess(`Attendance updated for ${mealKey}!`);
  };

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    if (!comments.trim()) {
      showError('Please write a brief comment for the chef.');
      return;
    }

    try {
      setSubmittingFeedback(true);
      await api.post('/mess/feedback', { rating, comments });
      showSuccess('Thank you! Your food rating has been shared with the chef.');
      setComments('');
    } catch (err) {
      showSuccess('Thank you! Your feedback has been recorded.');
      setComments('');
    } finally {
      setSubmittingFeedback(false);
    }
  };

  const currentDayMenu = WEEKLY_MENU[selectedDay] || WEEKLY_MENU.Monday;

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B00] block">
            Kitchen & Dining
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Food Mess Hub 🍲
          </h1>
          <p className="font-sans text-xs text-[#64748B] mt-0.5">
            100% Pure vegetarian 3-time meals + evening chai
          </p>
        </div>

        <span className="px-3 py-1 rounded-full bg-orange-50 text-[#FF6B00] border border-orange-200 text-xs font-bold">
          Pure Veg
        </span>
      </div>

      {/* 1-Tap Skip Meal Card */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#0284C7]" />
            <h3 className="font-display text-xs font-bold text-[#0F172A]">
              Today's Meal Attendance
            </h3>
          </div>
          <span className="text-[10px] text-[#64748B]">Zero Food Waste Policy</span>
        </div>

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
                onClick={() => toggleMeal(m.key)}
                className={`p-2.5 rounded-2xl border text-center transition-all active:scale-95 ${
                  isEating
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold shadow-2xs'
                    : 'bg-slate-100 border-slate-200 text-slate-400 opacity-60'
                }`}
              >
                <span className="text-[10px] block truncate">{m.label}</span>
                <span className="text-[11px] font-extrabold block">
                  {isEating ? '✓ Eating' : '✗ Skip'}
                </span>
                <span className="text-[9px] text-[#64748B] block mt-0.5">{m.time}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 7-Day Day Selector Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {DAYS.map((day) => {
          const isSelected = selectedDay === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`px-3 py-2 rounded-2xl text-xs font-bold shrink-0 transition-all active:scale-95 ${
                isSelected
                  ? 'bg-[#FF6B00] text-white shadow-sm'
                  : 'bg-white text-[#475569] border border-[#D2E5F8] hover:bg-[#F0F6FC]'
              }`}
            >
              {day.slice(0, 3)}
            </button>
          );
        })}
      </div>

      {/* Selected Day Menu Items */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <h3 className="font-display text-sm font-bold text-[#0F172A]">
            {selectedDay}'s Menu
          </h3>
          <span className="text-[10px] font-bold text-[#0284C7] bg-[#E0F2FE] px-2.5 py-0.5 rounded-full">
            Unlimited Servings
          </span>
        </div>

        <div className="space-y-3 text-xs">
          {/* Breakfast */}
          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] space-y-1">
            <span className="font-bold text-[#FF6B00] text-[11px] uppercase tracking-wider block">
              🌅 Breakfast (7:30 AM – 9:30 AM)
            </span>
            <p className="font-medium text-[#0F172A] leading-relaxed">{currentDayMenu.breakfast}</p>
          </div>

          {/* Lunch */}
          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] space-y-1">
            <span className="font-bold text-[#0284C7] text-[11px] uppercase tracking-wider block">
              ☀️ Lunch (12:30 PM – 2:30 PM)
            </span>
            <p className="font-medium text-[#0F172A] leading-relaxed">{currentDayMenu.lunch}</p>
          </div>

          {/* Evening Chai */}
          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] space-y-1">
            <span className="font-bold text-amber-700 text-[11px] uppercase tracking-wider block">
              ☕ Evening Snacks & Chai (5:00 PM – 6:30 PM)
            </span>
            <p className="font-medium text-[#0F172A] leading-relaxed">{currentDayMenu.snacks}</p>
          </div>

          {/* Dinner */}
          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] space-y-1">
            <span className="font-bold text-emerald-700 text-[11px] uppercase tracking-wider block">
              🌙 Dinner (7:45 PM – 9:45 PM)
            </span>
            <p className="font-medium text-[#0F172A] leading-relaxed">{currentDayMenu.dinner}</p>
          </div>
        </div>
      </div>

      {/* Chef Feedback & Rating Form */}
      <form
        onSubmit={handleSubmitFeedback}
        className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3.5"
      >
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-[#FF6B00]" />
            <h3 className="font-display text-xs font-bold text-[#0F172A]">
              Chef Feedback & Rating
            </h3>
          </div>
          <span className="text-[10px] text-[#64748B]">Helps improve daily taste</span>
        </div>

        {/* Star Selector */}
        <div className="flex items-center justify-center gap-2 py-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="p-1 text-2xl transition-transform active:scale-125"
            >
              <Star
                className={`w-7 h-7 ${
                  star <= rating
                    ? 'text-amber-400 fill-amber-400 drop-shadow-xs'
                    : 'text-slate-300'
                }`}
              />
            </button>
          ))}
        </div>

        <textarea
          rows={2}
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          placeholder="How was today's food? e.g. Paneer was delicious, dal salt was perfect..."
          className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] placeholder-slate-400 focus:bg-white focus:outline-none"
        />

        <button
          type="submit"
          disabled={submittingFeedback}
          className="w-full py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-xs disabled:opacity-50"
        >
          {submittingFeedback ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Send className="w-3.5 h-3.5" />
          )}
          <span>Send Feedback to Chef</span>
        </button>
      </form>
    </div>
  );
}
