import React from 'react';
import { motion } from 'motion/react';
import { Calendar, UserCheck, ArrowRight } from 'lucide-react';
import { Event } from '../../../types';

interface UpcomingBookingsProps {
  registeredEvents: Event[];
  onScanClick: (eventId: string) => void;
  onCancelSeat: (eventId: string) => void;
  onBrowseAll: () => void;
  recommendedEvents: Event[];
  onRegisterSeat: (eventId: string) => void;
}

export default function UpcomingBookings({
  registeredEvents,
  onScanClick,
  onCancelSeat,
  onBrowseAll,
  recommendedEvents,
  onRegisterSeat
}: UpcomingBookingsProps) {
  const activeBookings = registeredEvents.filter(e => e.status === 'UPCOMING');

  return (
    <div className="space-y-6">
      {/* UPCOMING BOOKINGS */}
      <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-400" /> My Upcoming Event Bookings
          </h3>
          <button 
            onClick={onBrowseAll}
            className="text-[10px] text-blue-400 hover:underline font-semibold cursor-pointer"
          >
            Browse All Sessions
          </button>
        </div>

        {activeBookings.length === 0 ? (
          <div className="border border-dashed border-white/5 p-6 rounded-xl text-center text-xs text-gray-500">
            You do not have any upcoming bookings. Check out "Event Register" to reserve your seat!
          </div>
        ) : (
          <div className="space-y-4">
            {activeBookings.map(event => (
              <div key={event.id} className="p-4 rounded-xl border border-white/5 bg-[#111113] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[8px] font-mono px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400 uppercase font-bold tracking-wider">{event.category}</span>
                  <h4 className="font-display font-bold text-xs text-white">{event.title}</h4>
                  <div className="flex flex-wrap gap-4 text-[10px] text-gray-500">
                    <span>📅 {event.date} at {event.time}</span>
                    <span>📍 {event.venue}</span>
                    {event.googleMeetLink && <span>🔗 Virtual link active</span>}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onScanClick(event.id)}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-[10px] font-bold text-white shadow-md shadow-emerald-500/10 flex items-center gap-1.5 cursor-pointer"
                  >
                    <UserCheck className="w-3.5 h-3.5" /> Scan Attendance QR
                  </button>
                  <button 
                    onClick={() => onCancelSeat(event.id)}
                    className="px-3 py-1.5 rounded-lg border border-red-500/20 text-red-400 text-[10px] font-semibold hover:bg-red-500/5 transition-colors cursor-pointer"
                  >
                    Cancel Seat
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RECOMMENDED WORKSHOPS */}
      {recommendedEvents.length > 0 && (
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
          <h3 className="font-display font-bold text-sm text-white mb-4">Recommended for Your Skill Level</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendedEvents.slice(0, 2).map(event => (
              <div key={event.id} className="p-4 rounded-xl border border-white/5 bg-[#111113] flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 uppercase font-bold">{event.difficulty}</span>
                    <span className="text-[9px] text-gray-500 font-mono">{event.time}</span>
                  </div>
                  <h4 className="font-display font-bold text-xs text-white leading-snug line-clamp-1">{event.title}</h4>
                  <p className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed">{event.description}</p>
                </div>

                <button
                  onClick={() => onRegisterSeat(event.id)}
                  className="w-full py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-[10px] font-bold text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  Reserve Seat <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
