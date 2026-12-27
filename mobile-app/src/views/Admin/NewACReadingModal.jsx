import React, { useState, useEffect } from 'react';
import { Zap, Loader2, Users, IndianRupee, Sparkles } from 'lucide-react';
import Modal from '../../components/Common/Modal';
import { api } from '../../services/api';

export default function NewACReadingModal({ isOpen, onClose, onSuccess }) {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const [rooms, setRooms] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [billingMonth, setBillingMonth] = useState(currentMonth);
  const [previousReading, setPreviousReading] = useState(0);
  const [currentReading, setCurrentReading] = useState('');
  const [ratePerUnit, setRatePerUnit] = useState(10.0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      loadRooms();
    }
  }, [isOpen]);

  const loadRooms = async () => {
    try {
      const res = await api.getRooms();
      const data = Array.isArray(res) ? res : res?.data || [];
      setRooms(data);
      if (data.length > 0) {
        setSelectedRoomId(data[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId);
  const activeTenants = selectedRoom?.active_tenants_count || 1;

  const currentUnits = parseFloat(currentReading) || 0;
  const prevUnits = parseFloat(previousReading) || 0;
  const unitsConsumed = Math.max(0, currentUnits - prevUnits);
  const totalAmount = unitsConsumed * (parseFloat(ratePerUnit) || 10);
  const splitAmount = activeTenants > 0 ? (totalAmount / activeTenants).toFixed(2) : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await api.recordACReading({
        room_id: selectedRoomId,
        billing_month: billingMonth,
        previous_reading: prevUnits,
        current_reading: currentUnits,
        rate_per_unit: parseFloat(ratePerUnit),
      });
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to record AC reading');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Enter Monthly AC Reading"
      subtitle="Calculates room split and automatically updates tenant invoices"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Select Room *
            </label>
            <select
              value={selectedRoomId}
              onChange={(e) => setSelectedRoomId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              {rooms.map((rm) => (
                <option key={rm.id} value={rm.id}>
                  Room {rm.room_number} ({rm.active_tenants_count} Occupants)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Billing Month *
            </label>
            <input
              type="month"
              required
              value={billingMonth}
              onChange={(e) => setBillingMonth(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary font-bold"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Previous Reading
            </label>
            <input
              type="number"
              step="0.01"
              required
              value={previousReading}
              onChange={(e) => setPreviousReading(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
              Current Reading *
            </label>
            <input
              type="number"
              step="0.01"
              required
              placeholder="e.g. 450.0"
              value={currentReading}
              onChange={(e) => setCurrentReading(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary font-mono font-bold focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-text-secondary mb-1 uppercase">
            Electricity Rate per Unit (₹/kWh)
          </label>
          <input
            type="number"
            step="0.1"
            value={ratePerUnit}
            onChange={(e) => setRatePerUnit(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-background-surface2 border border-border text-xs text-text-primary font-bold"
          />
        </div>

        {/* Live Calculation Split Card */}
        <div className="p-4 rounded-2xl bg-accent/10 border border-accent/30 space-y-2 text-xs">
          <div className="flex items-center justify-between text-text-secondary">
            <span>Units Consumed</span>
            <span className="font-bold text-text-primary font-mono">
              {unitsConsumed.toFixed(2)} kWh
            </span>
          </div>
          <div className="flex items-center justify-between text-text-secondary">
            <span>Total Room AC Bill</span>
            <span className="font-bold text-text-primary">
              ₹{totalAmount.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-accent/20">
            <span className="font-extrabold text-text-primary">
              Split per Occupant ({activeTenants} tenants)
            </span>
            <span className="text-base font-black text-accent">
              ₹{splitAmount} / tenant
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || !currentReading}
          className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-accent/25 disabled:opacity-50"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Record & Update Invoices</span>
            </>
          )}
        </button>
      </form>
    </Modal>
  );
}
