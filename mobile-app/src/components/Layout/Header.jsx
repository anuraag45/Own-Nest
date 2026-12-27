import React from 'react';
import { LogOut, Bell } from 'lucide-react';
import Logo from '../Logo';
import { useAuth } from '../../context/AuthContext';

export default function Header({ onOpenProfile, onOpenNotices }) {
  const { user, logout, isAdmin } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#D2E5F8] px-4 py-3 flex items-center justify-between shadow-soft">
      {/* Brand Logo */}
      <Logo size="small" showSubtitle={false} />

      {/* User Info & Quick Actions */}
      <div className="flex items-center gap-2.5">
        {/* Role Badge */}
        <span
          className={`px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded-full border ${
            isAdmin
              ? 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
          }`}
        >
          {user?.role}
        </span>

        {/* Notices Icon */}
        {onOpenNotices && (
          <button
            onClick={onOpenNotices}
            className="p-2 rounded-full bg-[#F0F6FC] text-[#475569] hover:text-[#0284C7] border border-[#D2E5F8] active:scale-90 transition-all"
            title="Notice Board"
          >
            <Bell className="w-4 h-4" />
          </button>
        )}

        {/* Sign Out */}
        <button
          onClick={logout}
          className="p-2 rounded-full bg-[#F0F6FC] text-[#475569] hover:text-red-600 border border-[#D2E5F8] active:scale-90 transition-all"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
