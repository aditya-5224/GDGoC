import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Event, EventRegistration } from '../../../types';

interface EventRegisterProps {
  events: Event[];
  registrations: EventRegistration[];
  registeredEventIds: string[];
  onRegister: (eventId: string, action: 'REGISTER' | 'CANCEL') => void;
}

export default function EventRegister({
  events,
  registrations,
  registeredEventIds,
  onRegister
}: EventRegisterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Artificial Intelligence', 'Mobile Development', 'Cloud Architecture', 'Web Development'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg text-white">Events Catalogue</h3>
          <p className="text-xs text-gray-400">Discover and register for upcoming GDGoC chapter events, workshops, and hackathons.</p>
        </div>
        
        {/* Simulated live active count */}
        <div className="bg-blue-500/5 border border-blue-500/20 px-3.5 py-1.5 rounded-xl text-[10px] font-mono text-blue-400 flex items-center gap-2 w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
          <span>{events.filter(e => e.status === 'UPCOMING').length} Upcoming Workshops Live</span>
        </div>
      </div>

      {/* CATEGORIES CHIPS FILTER */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-5">
        {categories.map(cat => {
          const count = cat === 'All' 
            ? events.length 
            : events.filter(e => e.category === cat).length;
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15' 
                  : 'bg-white/[0.02] border border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>{cat}</span>
              <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-mono ${isActive ? 'bg-blue-700 text-white' : 'bg-white/5 text-gray-500'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* EVENTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events
          .filter(event => selectedCategory === 'All' || event.category === selectedCategory)
          .map(event => {
            const isRegistered = registeredEventIds.includes(event.id);
            const registeredCount = registrations.filter(r => r.eventId === event.id && r.status === 'REGISTERED').length;
            const capacity = event.capacity || 100;
            const occupancyPct = Math.round((registeredCount / capacity) * 100);
            const seatsLeft = Math.max(0, capacity - registeredCount);
            const isUpcoming = event.status === 'UPCOMING';
            
            return (
              <motion.div 
                layout
                key={event.id} 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-white/5 bg-white/[0.01] overflow-hidden flex flex-col justify-between"
              >
                <div className="h-44 bg-slate-800 relative group overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={event.banner} alt={event.title} referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-white text-[9px] font-mono font-bold px-2.5 py-1 rounded-full border border-white/10 uppercase tracking-wide">
                    {event.status}
                  </div>
                  
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="text-[9px] font-mono font-bold text-blue-400 bg-blue-500/10 backdrop-blur-md px-2.5 py-0.5 rounded-full uppercase border border-blue-500/10">{event.category}</span>
                    <span className="text-[9px] font-mono text-gray-400 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded uppercase font-bold">Difficulty: {event.difficulty}</span>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-sm text-white leading-snug">{event.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">{event.description}</p>
                  </div>

                  <div className="space-y-3.5 pt-2 border-t border-white/5">
                    {/* Event metadata items */}
                    <div className="grid grid-cols-2 gap-y-2 text-[11px] text-gray-400">
                      <div>📅 <strong>Date:</strong> {event.date}</div>
                      <div>⏰ <strong>Time:</strong> {event.time} ({event.duration})</div>
                      <div className="col-span-2 leading-normal">📍 <strong>Venue:</strong> {event.venue}</div>
                      {event.googleMeetLink && (
                        <div className="col-span-2 text-blue-400 break-all">🔗 <strong>Meet Link:</strong> <a href={event.googleMeetLink} target="_blank" rel="noreferrer" className="hover:underline">{event.googleMeetLink}</a></div>
                      )}
                    </div>

                    {/* Seat capacity bar */}
                    {isUpcoming && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                          <span>Seats occupancy: {occupancyPct}%</span>
                          <span>{seatsLeft} / {capacity} seats left</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${occupancyPct > 85 ? 'bg-red-500' : 'bg-blue-500'}`} 
                            style={{ width: `${occupancyPct}%` }} 
                          />
                        </div>
                      </div>
                    )}

                    {/* Registration button */}
                    <div className="pt-2">
                      {isUpcoming ? (
                        isRegistered ? (
                          <div className="flex items-center gap-2">
                            <span className="flex-1 text-center py-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs font-bold text-blue-400">
                              ✓ Seat Reserved
                            </span>
                            <button
                              type="button"
                              onClick={() => onRegister(event.id, 'CANCEL')}
                              className="px-4 py-2.5 rounded-xl border border-red-500/20 text-red-400 text-xs font-bold hover:bg-red-500/5 transition-colors cursor-pointer"
                            >
                              Cancel Seat
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={seatsLeft === 0}
                            onClick={() => onRegister(event.id, 'REGISTER')}
                            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-500/10 disabled:opacity-50 cursor-pointer"
                          >
                            {seatsLeft === 0 ? 'Workshop Full (Waitlist)' : 'Reserve Seat'}
                          </button>
                        )
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="w-full py-2.5 rounded-xl bg-white/5 border border-white/5 text-gray-500 text-xs font-bold"
                        >
                          Workshop Completed
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
      </div>
    </div>
  );
}
