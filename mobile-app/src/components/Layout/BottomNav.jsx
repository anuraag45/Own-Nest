import React from 'react';
import {
  LayoutDashboard,
  BedDouble,
  Users,
  Receipt,
  Grid,
  Home,
  Utensils,
  Bus,
  CreditCard,
  User,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function BottomNav({ activeTab, setActiveTab }) {
  const { isAdmin } = useAuth();

  const adminTabs = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'rooms', label: 'Rooms', icon: BedDouble },
    { id: 'tenants', label: 'Tenants', icon: Users },
    { id: 'billing', label: 'Billing', icon: Receipt },
    { id: 'ops', label: 'More', icon: Grid },
  ];

  const tenantTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'mess', label: 'Mess 🍲', icon: Utensils },
    { id: 'shuttle', label: 'Shuttle 🚐', icon: Bus },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const tabs = isAdmin ? adminTabs : tenantTabs;

  return (
    <nav className="sticky bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#D2E5F8] px-2 py-2 safe-bottom shadow-action-bar">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-200 active:scale-90 ${
                isActive
                  ? 'text-[#0284C7] font-extrabold scale-105'
                  : 'text-[#64748B] hover:text-[#0F172A] font-medium'
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-colors ${isActive ? 'bg-[#E0F2FE]' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight font-bold">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
