import React, { useState, useEffect } from 'react';
import {
  BedDouble,
  Users,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Plus,
  Zap,
  Layers,
  ChevronRight,
  Info,
  Loader2,
} from 'lucide-react';
import { api } from '../../services/api';
import Modal from '../../components/Common/Modal';

export default function AdminRoomMatrixView({ onOpenOnboard, onOpenAC }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFloor, setSelectedFloor] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(null);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const res = await api.get('/rooms');
      const data = Array.isArray(res) ? res : res?.data || [];
      setRooms(data);
    } catch (err) {
      console.warn('Could not fetch rooms:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredRooms = rooms.filter((r) => {
    const matchesFloor = selectedFloor === 'ALL' || String(r.floor) === String(selectedFloor);
    const matchesSearch = r.room_number.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFloor && matchesSearch;
  });

  return (
    <div className="p-4 space-y-5 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
            Occupancy Matrix
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Rooms & Beds 🛏️
          </h1>
          <p className="font-sans text-xs text-[#64748B] mt-0.5">
            15 AC Rooms • Floor Layout & Bed Allocations
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <span className="px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0284C7] font-bold border border-[#BAE6FD]">
            {rooms.length} Rooms
          </span>
        </div>
      </div>

      {/* Floor Filter Tabs */}
      <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
        {['ALL', '1', '2', '3'].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setSelectedFloor(f)}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedFloor === f
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            {f === 'ALL' ? 'All Floors' : `Floor ${f}`}
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search by Room Number (e.g. 101, 204)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2.5 pl-10 rounded-2xl bg-white border border-[#D2E5F8] text-xs text-[#0F172A] placeholder-slate-400 focus:bg-white focus:outline-none shadow-xs font-medium"
        />
        <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
      </div>

      {/* Room Grid */}
      <div className="space-y-3">
        {loading ? (
          <div className="p-12 text-center text-[#0284C7] space-y-2">
            <Loader2 className="w-6 h-6 animate-spin mx-auto" />
            <p className="text-xs font-bold">Loading floor matrix...</p>
          </div>
        ) : (
          filteredRooms.map((room) => {
            const capacity = room.capacity || 4;
            const occupiedCount =
              typeof room.total_occupied_beds === 'number'
                ? room.total_occupied_beds
                : typeof room.active_tenants_count === 'number'
                ? room.active_tenants_count
                : room.tenants?.length || 0;
            const vacantCount = Math.max(0, capacity - occupiedCount);
            const isFull = vacantCount === 0;

            return (
              <div
                key={room.id}
                onClick={() => setSelectedRoom(room)}
                className="p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card space-y-3 cursor-pointer hover:border-[#0284C7] hover:shadow-elevated transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] font-display font-black text-sm">
                      {room.room_number}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#0F172A]">
                        Room {room.room_number}
                      </h3>
                      <span className="text-[10px] text-[#64748B]">
                        Floor {room.floor} • {capacity}-Sharing Attached AC
                      </span>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${
                      isFull
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {isFull ? 'FULL' : `${vacantCount} Vacant`}
                  </span>
                </div>

                {/* Visual Bed Occupancy Pills */}
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-1.5 pt-1">
                  {Array.from({ length: capacity }).map((_, idx) => {
                    const isBedOccupied = idx < occupiedCount;
                    const bedLetter = String.fromCharCode(65 + idx); // A, B, C, D

                    return (
                      <div
                        key={idx}
                        className={`p-2 rounded-xl text-center border text-[10px] font-bold ${
                          isBedOccupied
                            ? 'bg-[#E0F2FE] border-[#BAE6FD] text-[#0369A1]'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-800 border-dashed'
                        }`}
                      >
                        <BedDouble className="w-3.5 h-3.5 mx-auto mb-0.5" />
                        <span>Bed {bedLetter}</span>
                        <span className="block text-[8px] opacity-80 font-normal">
                          {isBedOccupied ? 'Occupied' : 'Vacant'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Room Detail Inspect Modal */}
      <Modal
        isOpen={!!selectedRoom}
        onClose={() => setSelectedRoom(null)}
        title={`Room ${selectedRoom?.room_number} Details`}
        subtitle={`Floor ${selectedRoom?.floor} • ${selectedRoom?.capacity}-Bed Sharing`}
      >
        <div className="space-y-4 text-xs">
          <div className="p-3.5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Base Monthly Rent:</span>
              <span className="font-bold text-[#0F172A]">₹11,000 / resident</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">AC Sub-Meter Rate:</span>
              <span className="font-bold text-[#0284C7]">₹10.00 / unit (Split equally)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Attached Facilities:</span>
              <span className="font-bold text-[#0F172A]">Attached Washroom, Study Desks, AC</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-[#475569] uppercase tracking-wider text-[11px]">
              Assigned Residents
            </h4>
            {selectedRoom?.tenants && selectedRoom.tenants.length > 0 ? (
              selectedRoom.tenants.map((t, idx) => (
                <div
                  key={t.id}
                  className="p-2.5 rounded-xl bg-white border border-[#D2E5F8] flex items-center justify-between"
                >
                  <span className="font-bold text-[#0F172A]">{t.user?.full_name || t.full_name || 'Resident'}</span>
                  <span className="text-[10px] text-[#64748B]">Bed {String.fromCharCode(65 + idx)}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-[#64748B] italic">Occupants dynamically assigned via floor capacity.</p>
            )}
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setSelectedRoom(null)}
              className="px-5 py-2 rounded-full bg-[#0284C7] text-white font-bold text-xs"
            >
              Done
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
