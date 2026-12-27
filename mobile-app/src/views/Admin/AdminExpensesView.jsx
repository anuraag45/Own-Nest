import React, { useState } from 'react';
import {
  PieChart,
  Plus,
  IndianRupee,
  Utensils,
  Zap,
  Wifi,
  Droplet,
  Users,
  Wrench,
  TrendingDown,
  TrendingUp,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/Common/Modal';

const DEFAULT_EXPENSES = [
  { id: 'exp-1', category: 'GROCERIES', title: 'Weekly Kitchen Provisions (Vegetables, Grains, Dairy)', amount: 48500, date: '2026-08-20', icon: Utensils, color: 'text-[#FF6B00]' },
  { id: 'exp-2', category: 'ELECTRICITY', title: 'Torrent Power Commercial Electricity Bill', amount: 32400, date: '2026-08-15', icon: Zap, color: 'text-[#0284C7]' },
  { id: 'exp-3', category: 'STAFF', title: 'Chef, Housekeeping & Security Monthly Wages', amount: 55000, date: '2026-08-05', icon: Users, color: 'text-emerald-600' },
  { id: 'exp-4', category: 'WIFI', title: 'Airtel Fiber 1 Gbps Multi-Floor Leased Line', amount: 4500, date: '2026-08-10', icon: Wifi, color: 'text-indigo-600' },
  { id: 'exp-5', category: 'WATER', title: 'Water Tanker Supply & RO Maintenance', amount: 6200, date: '2026-08-18', icon: Droplet, color: 'text-sky-600' },
  { id: 'exp-6', category: 'REPAIRS', title: 'Geyser & AC Filter Servicing (Floor 2)', amount: 3800, date: '2026-08-22', icon: Wrench, color: 'text-amber-600' },
];

export default function AdminExpensesView() {
  const { showSuccess, showError } = useToast();
  const [expenses, setExpenses] = useState(DEFAULT_EXPENSES);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('GROCERIES');

  const totalRentCollected = 638000;
  const totalExpenses = expenses.reduce((acc, e) => acc + Number(e.amount), 0);
  const netProfit = totalRentCollected - totalExpenses;

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount) {
      showError('Please provide expense details.');
      return;
    }

    const newExp = {
      id: `exp-${Date.now()}`,
      category,
      title: title.trim(),
      amount: Number(amount),
      date: new Date().toISOString().split('T')[0],
      icon: Utensils,
      color: 'text-[#FF6B00]',
    };

    setExpenses([newExp, ...expenses]);
    showSuccess(`Logged expense of ₹${Number(amount).toLocaleString('en-IN')}!`);
    setTitle('');
    setAmount('');
    setAddModalOpen(false);
  };

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B00] block">
            Financial Health
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Expenses & P&L 📊
          </h1>
          <p className="font-sans text-xs text-[#64748B] mt-0.5">
            Operational expenditure, kitchen costs, and net yield
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="px-3.5 py-2 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Expense</span>
        </button>
      </div>

      {/* Net Profit & Yield Banner */}
      <div className="p-6 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <span className="text-xs font-bold text-[#475569] uppercase tracking-wider">
            August 2026 Net P&L Summary
          </span>
          <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            Profitable
          </span>
        </div>

        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-[10px] text-[#64748B] uppercase tracking-wider font-bold block">
              Net Profit Generated
            </span>
            <span className="font-display text-3xl font-black text-emerald-700">
              ₹{netProfit.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-[#64748B] uppercase tracking-wider font-bold block">
              Profit Margin
            </span>
            <span className="font-display text-xl font-bold text-[#0F172A]">
              {((netProfit / totalRentCollected) * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs pt-1">
          <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
            <span className="text-[10px] text-[#64748B] block">Total Rent Collected</span>
            <span className="font-bold text-[#0F172A]">₹{totalRentCollected.toLocaleString('en-IN')}</span>
          </div>

          <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200">
            <span className="text-[10px] text-rose-800 font-bold block">Total Outflow</span>
            <span className="font-bold text-rose-700">₹{totalExpenses.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Expenses Log */}
      <div className="space-y-3">
        <h2 className="text-[11px] font-bold text-[#475569] uppercase tracking-wider">
          Recent Operating Expenses ({expenses.length})
        </h2>

        {expenses.map((exp) => (
          <div
            key={exp.id}
            className="p-4 rounded-2xl bg-white border border-[#D2E5F8] shadow-card flex items-center justify-between gap-3"
          >
            <div className="space-y-0.5 max-w-[70%]">
              <h3 className="font-display text-xs font-bold text-[#0F172A] truncate">
                {exp.title}
              </h3>
              <span className="text-[10px] text-[#64748B] block">
                Category: {exp.category} • Date: {exp.date}
              </span>
            </div>

            <span className="font-display font-bold text-sm text-[#0F172A] shrink-0">
              ₹{Number(exp.amount).toLocaleString('en-IN')}
            </span>
          </div>
        ))}
      </div>

      {/* Add Expense Modal */}
      <Modal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Log PG Expense"
        subtitle="Record operational costs for net P&L calculation"
      >
        <form onSubmit={handleAddExpense} className="space-y-4 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Expense Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-medium focus:bg-white focus:outline-none"
            >
              <option value="GROCERIES">Kitchen Provisions & Groceries</option>
              <option value="ELECTRICITY">Torrent Power Electricity Bill</option>
              <option value="STAFF">Staff & Housekeeping Wages</option>
              <option value="WIFI">High-Speed Wi-Fi Bill</option>
              <option value="WATER">Water Tanker & RO Filtration</option>
              <option value="REPAIRS">Maintenance & Hardware Repairs</option>
              <option value="OTHER">Other Operational Expense</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Expense Title / Description
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Monthly milk and dairy bill / AC gas refill"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-medium focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              Amount (₹)
            </label>
            <input
              type="number"
              required
              placeholder="e.g. 15000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-medium focus:bg-white focus:outline-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              className="px-4 py-2 rounded-full border border-[#D2E5F8] text-[#475569] font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold"
            >
              Save Expense
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
