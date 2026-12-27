import React, { useState, useEffect } from 'react';
import {
  User,
  Phone,
  Mail,
  Shield,
  Upload,
  FileText,
  Key,
  LogOut,
  RefreshCw,
  CheckCircle,
  Download,
  Loader2,
} from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import Modal from '../../components/Common/Modal';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';

export default function TenantProfileView() {
  const { user, profile, logout, refreshProfile } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [pwdModalOpen, setPwdModalOpen] = useState(false);

  // Upload Form
  const [docType, setDocType] = useState('AADHAAR_FRONT');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Password Form
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [pwdLoading, setPwdLoading] = useState(false);
  const [pwdError, setPwdError] = useState(null);
  const [pwdSuccess, setPwdSuccess] = useState(false);

  const loadDocuments = async () => {
    if (!profile?.tenant_id && !user?.tenantId) return;
    const tid = profile?.tenant_id || user?.tenantId;
    setLoadingDocs(true);
    try {
      const data = await api.getTenantDocuments(tid);
      setDocuments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDocs(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, [profile, user]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;
    const tid = profile?.tenant_id || user?.tenantId;
    setUploading(true);

    try {
      await api.uploadDocument(tid, docType, selectedFile);
      setUploadModalOpen(false);
      setSelectedFile(null);
      loadDocuments();
    } catch (err) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwdLoading(true);
    setPwdError(null);
    setPwdSuccess(false);

    try {
      await api.changePassword(currentPwd, newPwd);
      setPwdSuccess(true);
      setCurrentPwd('');
      setNewPwd('');
      setTimeout(() => setPwdModalOpen(false), 1500);
    } catch (err) {
      setPwdError(err.message || 'Password update failed');
    } finally {
      setPwdLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-5 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-text-primary tracking-tight">
            My Profile & ID Vault
          </h1>
          <p className="text-xs text-text-secondary">
            Room {profile?.room_number || user?.roomNumber} • Own Nest PG Shilaj
          </p>
        </div>
        <button
          onClick={logout}
          className="p-2 rounded-xl bg-background-surface2 text-red-400 hover:bg-red-500/20"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Profile Card */}
      <div className="p-5 rounded-3xl bg-background-surface1 border border-border shadow-md space-y-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-accent/15 border border-accent/30 text-accent font-black flex items-center justify-center text-lg">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-black text-text-primary">
              {profile?.full_name || user?.fullName}
            </h3>
            <p className="text-xs text-text-muted">{profile?.email || user?.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-border/40">
          <div className="p-2.5 rounded-xl bg-background-surface2">
            <span className="text-[10px] font-bold text-text-muted uppercase block">Mobile Phone</span>
            <span className="font-bold text-text-primary">{profile?.phone || user?.phone}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-background-surface2">
            <span className="text-[10px] font-bold text-text-muted uppercase block">Move-in Date</span>
            <span className="font-bold text-text-primary">{profile?.tenant_profile?.move_in_date || 'N/A'}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-background-surface2">
            <span className="text-[10px] font-bold text-text-muted uppercase block">Monthly Rent</span>
            <span className="font-black text-accent">₹{profile?.tenant_profile?.monthly_rent?.toLocaleString('en-IN') || 11000}/mo</span>
          </div>
          <div className="p-2.5 rounded-xl bg-background-surface2">
            <span className="text-[10px] font-bold text-text-muted uppercase block">Security Deposit</span>
            <span className="font-bold text-emerald-400">₹{profile?.tenant_profile?.deposit_amount?.toLocaleString('en-IN') || 11000}</span>
          </div>
        </div>

        {/* Change Password CTA */}
        <button
          onClick={() => setPwdModalOpen(true)}
          className="w-full py-2.5 rounded-xl bg-background-surface2 hover:bg-background-surface3 border border-border text-xs font-bold text-text-secondary hover:text-text-primary flex items-center justify-center gap-2 transition-colors"
        >
          <Key className="w-3.5 h-3.5" />
          <span>Change Account Password</span>
        </button>
      </div>

      {/* KYC Documents Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-accent" />
            <span>Uploaded KYC Documents ({documents.length})</span>
          </h3>
          <button
            onClick={() => setUploadModalOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-accent text-black font-extrabold text-xs flex items-center gap-1 shadow-sm"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload ID</span>
          </button>
        </div>

        {loadingDocs ? (
          <div className="py-8 flex justify-center text-accent">
            <RefreshCw className="w-5 h-5 animate-spin" />
          </div>
        ) : documents.length === 0 ? (
          <div className="p-6 rounded-2xl bg-background-surface1 border border-border text-center text-xs text-text-muted space-y-2">
            <p>No documents uploaded yet.</p>
            <span className="text-[11px] text-text-secondary block">
              Please upload your Aadhaar card or Government ID proof for verification.
            </span>
          </div>
        ) : (
          <div className="space-y-2">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="p-3.5 rounded-xl bg-background-surface1 border border-border flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/15 text-accent flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-text-primary">{doc.doc_type}</h5>
                    <p className="text-[10px] text-text-muted">{doc.file_name} ({(doc.file_size_bytes / 1024).toFixed(1)} KB)</p>
                  </div>
                </div>

                <a
                  href={api.getDocumentDownloadUrl(doc.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-background-surface2 text-accent hover:bg-accent hover:text-black transition-colors"
                  title="Download File"
                >
                  <Download className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload Document Modal */}
      <Modal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        title="Upload Document"
        subtitle="Aadhaar, Rental Agreement, or Police Verification"
      >
        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Document Type *
            </label>
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="AADHAAR_FRONT">Aadhaar Card (Front)</option>
              <option value="AADHAAR_BACK">Aadhaar Card (Back)</option>
              <option value="PASSPORT">Passport / Voter ID</option>
              <option value="RENTAL_AGREEMENT">Rental Agreement</option>
              <option value="POLICE_VERIFICATION">Police Verification Form</option>
              <option value="COMPANY_ID">Company / College ID Card</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Select File (PDF, PNG, JPG) *
            </label>
            <input
              type="file"
              required
              accept="image/*,application/pdf"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              className="w-full px-3 py-2 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-accent file:text-black"
            />
          </div>

          <button
            type="submit"
            disabled={uploading || !selectedFile}
            className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-black font-black text-xs shadow-lg disabled:opacity-50"
          >
            {uploading ? 'Uploading...' : 'Save & Upload Document'}
          </button>
        </form>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        isOpen={pwdModalOpen}
        onClose={() => setPwdModalOpen(false)}
        title="Change Password"
        subtitle="Update your mobile app login password"
      >
        <form onSubmit={handleChangePassword} className="space-y-4">
          {pwdError && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400">
              {pwdError}
            </div>
          )}

          {pwdSuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-400">
              Password updated successfully!
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Current Password *
            </label>
            <input
              type="password"
              required
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              New Password *
            </label>
            <input
              type="password"
              required
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={pwdLoading}
            className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-black font-black text-xs shadow-lg disabled:opacity-50"
          >
            {pwdLoading ? 'Updating Password...' : 'Save New Password'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
