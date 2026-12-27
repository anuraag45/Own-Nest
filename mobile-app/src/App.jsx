import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import MobileContainer from './components/Layout/MobileContainer';
import Header from './components/Layout/Header';
import BottomNav from './components/Layout/BottomNav';

// Auth View
import LoginView from './views/Auth/LoginView';

// Admin / Owner / Manager Views
import AdminDashboardView from './views/Admin/AdminDashboardView';
import AdminRoomMatrixView from './views/Admin/AdminRoomMatrixView';
import AdminTenantsView from './views/Admin/AdminTenantsView';
import AdminBillingView from './views/Admin/AdminBillingView';
import AdminExpensesView from './views/Admin/AdminExpensesView';
import AdminMessDispatchView from './views/Admin/AdminMessDispatchView';
import AdminHelpdeskView from './views/Admin/AdminHelpdeskView';
import AdminNoticesView from './views/Admin/AdminNoticesView';

// Admin Action Modals
import OnboardTenantModal from './views/Admin/OnboardTenantModal';
import NewACReadingModal from './views/Admin/NewACReadingModal';
import GenerateInvoicesModal from './views/Admin/GenerateInvoicesModal';
import RecordOfflinePaymentModal from './views/Admin/RecordOfflinePaymentModal';

// Resident / Tenant Views
import ResidentHomeView from './views/Resident/ResidentHomeView';
import ResidentBillingView from './views/Resident/ResidentBillingView';
import ResidentMessView from './views/Resident/ResidentMessView';
import ResidentShuttleView from './views/Resident/ResidentShuttleView';
import ResidentHelpdeskView from './views/Resident/ResidentHelpdeskView';
import ResidentVaultView from './views/Resident/ResidentVaultView';
import ResidentNoticesView from './views/Resident/ResidentNoticesView';
import ResidentProfileView from './views/Resident/ResidentProfileView';

export default function App() {
  const { user, isAdmin, loading } = useAuth();
  const [activeTab, setActiveTab] = useState(() => (isAdmin ? 'dashboard' : 'home'));

  // Global Admin Modals
  const [onboardModalOpen, setOnboardModalOpen] = useState(false);
  const [acModalOpen, setAcModalOpen] = useState(false);
  const [genInvoicesModalOpen, setGenInvoicesModalOpen] = useState(false);
  const [offlinePaymentInvoice, setOfflinePaymentInvoice] = useState(null);
  const [onboardRefreshTrigger, setOnboardRefreshTrigger] = useState(0);

  // Automatically sync initial activeTab when user logs in or role changes
  useEffect(() => {
    if (user) {
      setActiveTab(isAdmin ? 'dashboard' : 'home');
    }
  }, [user?.id, isAdmin]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F0F6FC] flex items-center justify-center text-[#0284C7]">
        <div className="w-8 h-8 border-2 border-[#0284C7] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <LoginView />;
  }

  // Define valid tabs for each persona
  const adminTabs = ['dashboard', 'rooms', 'tenants', 'billing', 'expenses', 'mess_dispatch', 'helpdesk', 'notices_admin', 'ops'];
  const tenantTabs = ['home', 'mess', 'shuttle', 'payments', 'helpdesk', 'vault', 'notices', 'profile'];

  // Current effective tab with guaranteed non-blank fallback
  const currentTab = isAdmin
    ? adminTabs.includes(activeTab)
      ? activeTab
      : 'dashboard'
    : tenantTabs.includes(activeTab)
    ? activeTab
    : 'home';

  return (
    <MobileContainer>
      {/* Top Header */}
      <Header
        onOpenNotices={() => setActiveTab(isAdmin ? 'notices_admin' : 'notices')}
        onOpenProfile={() => setActiveTab(isAdmin ? 'dashboard' : 'profile')}
      />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {isAdmin ? (
          /* Admin Screens */
          <>
            {currentTab === 'dashboard' && (
              <AdminDashboardView
                onNavigate={(tab) => setActiveTab(tab)}
                onOpenOnboard={() => setOnboardModalOpen(true)}
                onOpenAC={() => setAcModalOpen(true)}
                onOpenInvoices={() => setGenInvoicesModalOpen(true)}
              />
            )}
            {currentTab === 'rooms' && (
              <AdminRoomMatrixView
                onOpenOnboard={() => setOnboardModalOpen(true)}
                onOpenAC={() => setAcModalOpen(true)}
              />
            )}
            {currentTab === 'tenants' && (
              <AdminTenantsView
                onOpenOnboard={() => setOnboardModalOpen(true)}
                key={onboardRefreshTrigger}
              />
            )}
            {currentTab === 'billing' && (
              <AdminBillingView
                onOpenGenerate={() => setGenInvoicesModalOpen(true)}
                onOpenAC={() => setAcModalOpen(true)}
                onOpenOfflinePayment={(inv) => setOfflinePaymentInvoice(inv)}
              />
            )}
            {currentTab === 'expenses' && <AdminExpensesView />}
            {currentTab === 'mess_dispatch' && <AdminMessDispatchView />}
            {currentTab === 'helpdesk' && <AdminHelpdeskView />}
            {currentTab === 'notices_admin' && <AdminNoticesView />}
            {currentTab === 'ops' && (
              <div className="p-4 space-y-4 max-w-lg mx-auto pb-24">
                <h1 className="font-display text-xl font-bold text-[#0F172A]">All Admin Controls</h1>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setActiveTab('expenses')}
                    className="p-4 rounded-2xl bg-white border border-[#D2E5F8] text-left shadow-card font-bold"
                  >
                    📊 Expense Tracker & P&L
                  </button>
                  <button
                    onClick={() => setActiveTab('mess_dispatch')}
                    className="p-4 rounded-2xl bg-white border border-[#D2E5F8] text-left shadow-card font-bold"
                  >
                    🍲 Kitchen & Shuttle Dispatch
                  </button>
                  <button
                    onClick={() => setActiveTab('helpdesk')}
                    className="p-4 rounded-2xl bg-white border border-[#D2E5F8] text-left shadow-card font-bold"
                  >
                    🛠️ Helpdesk Tickets
                  </button>
                  <button
                    onClick={() => setActiveTab('notices_admin')}
                    className="p-4 rounded-2xl bg-white border border-[#D2E5F8] text-left shadow-card font-bold"
                  >
                    📢 Broadcast Notices
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Tenant Screens */
          <>
            {currentTab === 'home' && (
              <ResidentHomeView onNavigate={(tab) => setActiveTab(tab)} />
            )}
            {currentTab === 'mess' && <ResidentMessView />}
            {currentTab === 'shuttle' && <ResidentShuttleView />}
            {currentTab === 'payments' && <ResidentBillingView />}
            {currentTab === 'helpdesk' && <ResidentHelpdeskView />}
            {currentTab === 'vault' && <ResidentVaultView />}
            {currentTab === 'notices' && <ResidentNoticesView />}
            {currentTab === 'profile' && <ResidentProfileView />}
          </>
        )}
      </main>

      {/* Role-Based Bottom Navigation */}
      <BottomNav activeTab={currentTab} setActiveTab={setActiveTab} />

      {/* Admin Action Modals */}
      {isAdmin && (
        <>
          <OnboardTenantModal
            isOpen={onboardModalOpen}
            onClose={() => setOnboardModalOpen(false)}
            onSuccess={() => setOnboardRefreshTrigger((c) => c + 1)}
          />

          <NewACReadingModal
            isOpen={acModalOpen}
            onClose={() => setAcModalOpen(false)}
          />

          <GenerateInvoicesModal
            isOpen={genInvoicesModalOpen}
            onClose={() => setGenInvoicesModalOpen(false)}
          />

          {offlinePaymentInvoice && (
            <RecordOfflinePaymentModal
              isOpen={!!offlinePaymentInvoice}
              onClose={() => setOfflinePaymentInvoice(null)}
              invoice={offlinePaymentInvoice}
            />
          )}
        </>
      )}
    </MobileContainer>
  );
}
