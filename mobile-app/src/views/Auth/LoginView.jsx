import React, { useState, useEffect } from 'react';
import {
  LogIn,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Loader2,
  HelpCircle,
  Phone,
  MessageSquare,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import Logo from '../../components/Logo';
import Modal from '../../components/Common/Modal';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';

export default function LoginView() {
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Modals
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [serverUrl, setServerUrl] = useState(api.getBaseUrl());
  const [connectionStatus, setConnectionStatus] = useState('checking'); // 'connected' | 'offline' | 'checking'

  useEffect(() => {
    checkServerConnection();
  }, []);

  const checkServerConnection = async () => {
    setConnectionStatus('checking');
    const isOnline = await api.testConnection();
    setConnectionStatus(isOnline ? 'connected' : 'offline');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setError('Please enter your email/phone and password.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await login(identifier.trim(), password);
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please verify your email/phone and password.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveServerUrl = async (e) => {
    e.preventDefault();
    api.setBaseUrl(serverUrl);
    await checkServerConnection();
    setSettingsOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F0F6FC] flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* Top Bar: Brand Logo & Floating Controls */}
      <header className="pt-2 flex items-center justify-between max-w-lg w-full mx-auto">
        <Logo size="medium" />

        <div className="flex items-center gap-2">
          {/* Connection Status Pill */}
          <button
            onClick={() => setSettingsOpen(true)}
            className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 border transition-all active:scale-95 shadow-2xs ${
              connectionStatus === 'connected'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : connectionStatus === 'checking'
                ? 'bg-sky-50 text-[#0284C7] border-sky-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}
            title="Click to configure backend connection"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                connectionStatus === 'connected'
                  ? 'bg-emerald-500 animate-pulse'
                  : connectionStatus === 'checking'
                  ? 'bg-[#0284C7] animate-ping'
                  : 'bg-amber-500'
              }`}
            />
            <span>
              {connectionStatus === 'connected'
                ? 'Server Live'
                : connectionStatus === 'checking'
                ? 'Connecting...'
                : 'Local Mode'}
            </span>
          </button>

          {/* Help Button */}
          <button
            onClick={() => setHelpOpen(true)}
            className="p-2 rounded-full bg-white border border-[#D2E5F8] text-[#64748B] hover:text-[#0284C7] active:scale-90 shadow-2xs transition-all"
            title="Need help signing in?"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Login Card */}
      <main className="max-w-lg w-full mx-auto my-auto py-4">
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-6">
          
          {/* Header Title */}
          <div>
            <div className="flex items-center gap-2 text-[#0284C7] text-[11px] font-extrabold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Own Nest Portal</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">
              Sign In to Your Account
            </h1>
            <p className="font-sans text-xs text-[#475569] mt-1">
              Enter your credentials to access your personalized portal
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 flex items-center gap-2 animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Identifier Input */}
            <div>
              <label className="block text-[11px] font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
                Email Address or Phone Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="e.g. tenant@ownnest.com or +919876543210"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full px-4 py-3 pl-10 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] placeholder-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none transition-all font-medium"
                />
                <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] font-bold text-[#475569] uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setHelpOpen(true)}
                  className="text-[11px] font-bold text-[#0284C7] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter your account password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pl-10 pr-10 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs text-[#0F172A] placeholder-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none transition-all font-medium"
                />
                <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-[#64748B] hover:text-[#0F172A]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-[#0284C7] accent-[#0284C7]"
                />
                <span className="text-xs text-[#475569] font-medium">Keep me signed in</span>
              </label>

              <span className="text-[11px] text-[#64748B] font-medium">
                Shilaj, Ahmedabad
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95 transition-all disabled:opacity-50 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <LogIn className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Need Access Footer Note */}
          <div className="pt-2 text-center border-t border-[#D2E5F8]">
            <p className="text-[11px] text-[#64748B]">
              New resident or staff member?{' '}
              <button
                onClick={() => setHelpOpen(true)}
                className="font-bold text-[#0284C7] hover:underline"
              >
                Contact PG Host for Access
              </button>
            </p>
          </div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="text-center py-2 text-[11px] text-[#64748B]">
        <span>Own Nest PG Shilaj • Secured with 256-bit Encryption</span>
      </footer>

      {/* Server URL Config Modal */}
      <Modal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Backend Server Configuration"
      >
        <form onSubmit={handleSaveServerUrl} className="space-y-4 text-xs">
          <p className="text-[#475569]">
            If running on a physical phone via Wi-Fi or USB tethering, enter your computer's local Wi-Fi IP address or production domain.
          </p>

          <div>
            <label className="block text-[11px] font-bold text-[#475569] mb-1 uppercase tracking-wider">
              API Base URL
            </label>
            <input
              type="url"
              required
              value={serverUrl}
              onChange={(e) => setServerUrl(e.target.value)}
              placeholder="http://192.168.1.X:8000/api/v1"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs font-mono"
            />
          </div>

          <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-sky-900 space-y-1">
            <span className="font-bold block">Quick Presets:</span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => setServerUrl('http://localhost:8000/api/v1')}
                className="px-2 py-1 rounded-lg bg-white border border-sky-300 font-mono text-[10px]"
              >
                localhost:8000
              </button>
              <button
                type="button"
                onClick={() => setServerUrl('http://10.0.2.2:8000/api/v1')}
                className="px-2 py-1 rounded-lg bg-white border border-sky-300 font-mono text-[10px]"
              >
                10.0.2.2 (Android Emulator)
              </button>
              <button
                type="button"
                onClick={() => setServerUrl('http://192.168.1.5:8000/api/v1')}
                className="px-2 py-1 rounded-lg bg-white border border-sky-300 font-mono text-[10px]"
              >
                Wi-Fi LAN IP
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="px-4 py-2 rounded-full border border-[#D2E5F8] text-[#475569] font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#0284C7] text-white font-bold"
            >
              Save & Reconnect
            </button>
          </div>
        </form>
      </Modal>

      {/* Help / Contact Host Modal */}
      <Modal
        isOpen={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="Need Sign In Help?"
      >
        <div className="space-y-4 text-xs">
          <p className="text-[#475569]">
            Resident login credentials are created upon official onboarding by the PG Owner.
          </p>

          <div className="p-4 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] space-y-2">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#0284C7]" />
              <span className="font-bold text-[#0F172A]">Direct Host Support Hotline</span>
            </div>
            <p className="text-[#64748B] text-[11px]">
              Call or WhatsApp the management desk for instant password resets or credential issuance.
            </p>
            <div className="pt-2 flex items-center gap-2">
              <a
                href="https://wa.me/919310016146?text=Hi%20Own%20Nest!%20I%20need%20help%20with%20my%20login%20credentials."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-full bg-emerald-600 text-white font-bold text-center flex items-center justify-center gap-1.5 shadow-xs"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href="tel:+919310016146"
                className="px-4 py-2 rounded-full bg-white border border-[#D2E5F8] text-[#0F172A] font-bold text-center"
              >
                Call
              </a>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
