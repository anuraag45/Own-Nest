import React, { useState, useEffect } from 'react';
import { BedDouble, Users, User, Clock, RefreshCw, Zap, ArrowRight, UserPlus, Sparkles } from 'lucide-react';
import StatusBadge from '../../components/Common/StatusBadge';
import Modal from '../../components/Common/Modal';
import OnboardTenantModal from './OnboardTenantModal';
import { api } from '../../services/api';

export default function RoomsView({ onSelectTenant }) {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [roomDetail, setRoomDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  const [onboardModalOpen, setOnboardModalOpen] = useState(false);

  const loadRooms = async () => {
    try {
      const data = await api.getRooms();
      setRooms(data || []);
    } catch (err) {
      console.error('Failed to load rooms:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const handleOpenRoom = async (room) => {
    setSelectedRoom(room);
    setModalLoading(true);
    try {
      const detail = await api.getRoomById(room.id);
      setRoomDetail(detail);
    } catch (err) {
      console.error('Failed to load room detail:', err);
    } finally {
      setModalLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-[#64748B]">
        <RefreshCw className="w-6 h-6 animate-spin text-[#0284C7]" />
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold text-[#0F172A] tracking-tight">
            15 Rooms Management
          </h1>
          <p className="font-sans text-xs text-[#475569]">
            11 Four-Bed (44) + 4 Five-Bed (20) = 64 Total Beds
          </p>
        </div>
        <button
          onClick={loadRooms}
          className="p-2.5 rounded-full bg-white border border-[#D2E5F8] text-[#475569] hover:text-[#0284C7] shadow-xs active:scale-90 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Room Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {rooms.map((room) => {
          const isFull = room.available_beds === 0;
          const isEmpty = room.total_occupied_beds === 0;

          return (
            <div
              key={room.id}
              onClick={() => handleOpenRoom(room)}
              className="p-4 rounded-3xl bg-white border border-[#D2E5F8] hover:border-[#0284C7]/50 cursor-pointer transition-all active:scale-[0.99] shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="font-display text-base font-bold text-[#0F172A]">
                      Room {room.room_number}
                    </span>
                    <span className="text-[11px] text-[#64748B] block">
                      Floor {room.floor} • {room.capacity}-Bed AC Room
                    </span>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full border ${
                      isFull
                        ? 'bg-red-50 text-red-700 border-red-200'
                        : isEmpty
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-sky-50 text-sky-700 border-sky-200'
                    }`}
                  >
                    {isFull ? 'Full' : `${room.available_beds} Free`}
                  </span>
                </div>

                {/* Occupancy Indicator Dots */}
                <div className="flex items-center gap-1.5 mb-3">
                  {Array.from({ length: room.capacity }).map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-2 flex-1 rounded-full ${
                        idx < room.total_occupied_beds ? 'bg-[#0284C7]' : 'bg-[#E2EFFB]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-[#D2E5F8] text-[#475569]">
                <span>₹{room.base_rent.toLocaleString('en-IN')}/mo</span>
                <span className="text-[#0284C7] font-bold flex items-center gap-1">
                  <span>Occupants ({room.active_tenants_count})</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Room Detail Modal */}
      <Modal
        isOpen={!!selectedRoom}
        onClose={() => {
          setSelectedRoom(null);
          setRoomDetail(null);
        }}
        title={`Room ${selectedRoom?.room_number} Details`}
        subtitle={`Floor ${selectedRoom?.floor} • Capacity: ${selectedRoom?.capacity} Beds`}
      >
        {modalLoading ? (
          <div className="py-12 flex justify-center text-[#0284C7]">
            <RefreshCw className="w-6 h-6 animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Capacity Summary Box */}
            <div className="grid grid-cols-3 gap-2 text-center p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8]">
              <div>
                <span className="text-[10px] text-[#64748B] block font-bold uppercase">Total Beds</span>
                <span className="font-display text-lg font-black text-[#0F172A]">{roomDetail?.capacity}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#64748B] block font-bold uppercase">Occupied</span>
                <span className="font-display text-lg font-black text-[#0284C7]">{roomDetail?.total_occupied_beds}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#64748B] block font-bold uppercase">Available</span>
                <span className="font-display text-lg font-black text-emerald-600">{roomDetail?.available_beds}</span>
              </div>
            </div>

            {/* Current Monthly Occupants */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>Assigned Residents ({roomDetail?.occupants?.length || 0})</span>
                </h4>

                {roomDetail?.available_beds > 0 && (
                  <button
                    onClick={() => {
                      setOnboardModalOpen(true);
                    }}
                    className="px-2.5 py-1 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 active:scale-95 transition-all shadow-xs"
                  >
                    <UserPlus className="w-3 h-3" />
                    <span>Assign Bed</span>
                  </button>
                )}
              </div>

              {roomDetail?.occupants?.length === 0 ? (
                <div className="p-4 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] text-center text-xs text-[#64748B]">
                  No monthly residents currently assigned to this room.
                </div>
              ) : (
                <div className="space-y-2">
                  {roomDetail?.occupants?.map((occ) => (
                    <div
                      key={occ.tenant_id}
                      className="p-3 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-[#E0F2FE] text-[#0284C7] font-bold flex items-center justify-center text-xs">
                          <User className="w-4 h-4" />
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-[#0F172A]">{occ.full_name}</h5>
                          <p className="text-[11px] text-[#64748B]">{occ.phone} • Since {occ.move_in_date}</p>
                        </div>
                      </div>
                      <StatusBadge status={occ.status} size="small" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Direct Onboard Modal with this room pre-selected */}
      {selectedRoom && (
        <OnboardTenantModal
          isOpen={onboardModalOpen}
          initialRoomId={selectedRoom.id}
          onClose={() => setOnboardModalOpen(false)}
          onSuccess={() => {
            loadRooms();
            if (selectedRoom) handleOpenRoom(selectedRoom);
          }}
        />
      )}
    </div>
  );
}
