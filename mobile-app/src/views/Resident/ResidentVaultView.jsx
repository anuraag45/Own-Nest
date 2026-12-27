import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  Download,
  Eye,
  CheckCircle2,
  Lock,
  FileCheck,
  Building,
  KeyRound,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import Modal from '../../components/Common/Modal';

export default function ResidentVaultView() {
  const { user } = useAuth();
  const [agreementModalOpen, setAgreementModalOpen] = useState(false);
  const [rulesModalOpen, setRulesModalOpen] = useState(false);

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B00] block">
          Document Vault
        </span>
        <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
          KYC & Agreements 📑
        </h1>
        <p className="font-sans text-xs text-[#64748B] mt-0.5">
          Verified government ID, digital lease agreement, and stay handbook
        </p>
      </div>

      {/* KYC Verification Status Card */}
      <div className="p-5 rounded-3xl bg-emerald-50 border border-emerald-200 shadow-card space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Digital KYC Status</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-200 text-emerald-900">
            VERIFIED
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-emerald-200 text-xs space-y-1.5 font-medium">
          <div className="flex justify-between">
            <span className="text-[#64748B]">Document Type:</span>
            <span className="font-bold text-[#0F172A]">Aadhaar Card (UIDAI Verified)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">Resident Name:</span>
            <span className="font-bold text-[#0F172A]">{user?.full_name || 'Resident'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">Registered Phone:</span>
            <span className="font-bold text-[#0F172A]">{user?.phone || '+91 98765 43210'}</span>
          </div>
        </div>
      </div>

      {/* Digital Rental Agreement Card */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7]">
              <FileCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Digital PG Rental Agreement
              </h3>
              <span className="text-[10px] text-[#64748B]">
                Legally binding 11-Month PG Stay Contract
              </span>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-xs space-y-1 text-[#475569]">
          <div className="flex justify-between">
            <span>Property:</span>
            <span className="font-bold text-[#0F172A]">Own Nest PG, Shilaj Circle</span>
          </div>
          <div className="flex justify-between">
            <span>Monthly Rent:</span>
            <span className="font-bold text-[#0F172A]">₹11,000 / month</span>
          </div>
          <div className="flex justify-between">
            <span>Security Deposit:</span>
            <span className="font-bold text-[#0F172A]">₹11,000 (Refundable)</span>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setAgreementModalOpen(true)}
            className="flex-1 py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-xs"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Read Agreement</span>
          </button>
        </div>
      </div>

      {/* House Rules & Stay Handbook Card */}
      <div className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#D2E5F8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                PG Handbook & Curfew Rules
              </h3>
              <span className="text-[10px] text-[#64748B]">
                Essential guidelines for quiet and safe living
              </span>
            </div>
          </div>
        </div>

        <ul className="space-y-1.5 text-xs text-[#475569]">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
            <span>Main Gate Curfew: <strong>11:00 PM</strong> (Late entry via OTP)</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
            <span>High-Speed Wi-Fi: <strong>OwnNest_5G</strong> (Pass: <code>OwnNest@2026</code>)</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
            <span>AC Sub-metering Rate: <strong>₹10.00 / unit</strong> split equally</span>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setRulesModalOpen(true)}
          className="w-full py-2.5 rounded-full bg-[#F0F6FC] hover:bg-[#E4F0FB] text-[#0284C7] font-bold text-xs border border-[#D2E5F8] active:scale-95 transition-all"
        >
          View Full PG Guidelines
        </button>
      </div>

      {/* Agreement Modal */}
      <Modal
        isOpen={agreementModalOpen}
        onClose={() => setAgreementModalOpen(false)}
        title="PG Accommodation Agreement"
        subtitle="Executed between Own Nest PG & Resident"
      >
        <div className="space-y-3 text-xs text-[#475569] leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
          <p className="font-bold text-[#0F172A]">
            1. ACCOMMODATION & ROOM ALLOCATION
          </p>
          <p>
            The resident is allocated a shared bed space in Room 101 with attached washroom, individual study desk, wardrobe, and air conditioning.
          </p>

          <p className="font-bold text-[#0F172A]">
            2. RENT & UTILITY SETTLEMENT
          </p>
          <p>
            Monthly rent of ₹11,000 includes 3 pure-vegetarian meals daily, housekeeping, Wi-Fi, and transport shuttle to Indus University. Electricity consumed through the in-room sub-meter is charged at ₹10/unit and divided equally among roommates.
          </p>

          <p className="font-bold text-[#0F172A]">
            3. SECURITY DEPOSIT & REFUND
          </p>
          <p>
            A refundable security deposit of ₹11,000 is retained during the stay duration and refunded within 48 hours of move-out inspection.
          </p>

          <p className="font-bold text-[#0F172A]">
            4. 30-DAY NOTICE PERIOD
          </p>
          <p>
            Residents must provide a 30-day move-out notice in the app prior to vacating.
          </p>
        </div>

        <div className="pt-3 border-t border-[#D2E5F8] flex justify-end">
          <button
            type="button"
            onClick={() => setAgreementModalOpen(false)}
            className="px-5 py-2 rounded-full bg-[#0284C7] text-white font-bold text-xs"
          >
            Done
          </button>
        </div>
      </Modal>

      {/* Rules Modal */}
      <Modal
        isOpen={rulesModalOpen}
        onClose={() => setRulesModalOpen(false)}
        title="Own Nest PG Code of Conduct"
        subtitle="Standard community guidelines"
      >
        <div className="space-y-3 text-xs text-[#475569] leading-relaxed">
          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900">
            <strong>Quiet Hours:</strong> 11:00 PM – 6:00 AM. Please keep voice and music levels considerate for fellow roommates.
          </div>
          <p>
            • No smoking, alcohol, or illicit substances anywhere on the PG premises.
          </p>
          <p>
            • Day visitors are allowed in the lounge until 8:00 PM. No overnight outside guests without prior manager approval.
          </p>
          <p>
            • Please switch off AC and lights when leaving the room to conserve energy.
          </p>
        </div>

        <div className="pt-3 border-t border-[#D2E5F8] flex justify-end">
          <button
            type="button"
            onClick={() => setRulesModalOpen(false)}
            className="px-5 py-2 rounded-full bg-[#0284C7] text-white font-bold text-xs"
          >
            Understood
          </button>
        </div>
      </Modal>
    </div>
  );
}
