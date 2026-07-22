import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Bell, LogOut } from 'lucide-react';
import { User, Notification, UserRole } from '../../types';

interface NavbarProps {
  currentUser: User;
  notifications: Notification[];
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (open: boolean) => void;
  onLogout: () => void;
  onSwitchRole: (role: UserRole) => void;
  onMarkNotificationsRead: () => void;
}

export default function Navbar({
  currentUser,
  notifications,
  isNotificationsOpen,
  setIsNotificationsOpen,
  onLogout,
  onSwitchRole,
  onMarkNotificationsRead
}: NavbarProps) {
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0B]/80 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-10 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 via-emerald-500 to-yellow-500 p-[1.5px]">
          <div className="w-full h-full bg-[#0A0A0B] rounded-[7px] flex items-center justify-center">
            <Cpu className="w-4 h-4 text-blue-400" />
          </div>
        </div>
        <div>
          <h2 className="font-display font-black text-sm tracking-tight text-white leading-none">
            GDGoC Nexus
          </h2>
          <span className="text-[8px] font-mono tracking-widest text-gray-500 font-bold uppercase mt-0.5 block">Community OS</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* SIMULATED ROLE SWITCHER */}
        <div className="hidden md:flex items-center bg-[#111113] border border-white/5 rounded-xl p-1 gap-1">
          {(['STUDENT', 'ORGANIZER', 'ADMIN'] as UserRole[]).map(role => {
            const isActive = currentUser.role === role;
            return (
              <button
                key={role}
                onClick={() => onSwitchRole(role)}
                className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white/10 text-white shadow-sm font-black'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {role}
              </button>
            );
          })}
        </div>

        {/* NOTIFICATIONS WIDGET */}
        <div className="relative">
          <button
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen);
              if (!isNotificationsOpen && unreadCount > 0) {
                onMarkNotificationsRead();
              }
            }}
            className="p-2 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 text-gray-400 hover:text-white transition-colors relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            )}
          </button>

          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-3 w-72 bg-[#111113] border border-white/10 rounded-2xl shadow-xl z-50 p-4 space-y-3.5"
              >
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">Broadcast & Mail Alerts</span>
                  {unreadCount > 0 && (
                    <span className="text-[9px] font-mono bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded-md font-bold">
                      {unreadCount} New
                    </span>
                  )}
                </div>

                <div className="max-h-60 overflow-y-auto space-y-2.5 pr-1">
                  {notifications.length === 0 ? (
                    <p className="text-[10px] text-gray-500 text-center py-4">No recent notification logs.</p>
                  ) : (
                    notifications.map(n => (
                      <div
                        key={n.id}
                        className={`p-2.5 rounded-lg border text-xs relative ${
                          n.isRead
                            ? 'bg-white/[0.01] border-white/5 text-gray-400'
                            : 'bg-blue-500/5 border-blue-500/20 text-gray-100'
                        }`}
                      >
                        <div className="font-semibold text-[11px] text-white">{n.title}</div>
                        <p className="text-[10px] text-gray-400 mt-1 leading-normal">{n.message}</p>
                        <span className="text-[8px] font-mono text-gray-500 block mt-1.5">{n.createdAt}</span>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* PROFILE CHIP & LOGOUT */}
        <div className="flex items-center gap-3 border-l border-white/5 pl-4">
          <div className="text-right hidden sm:block">
            <span className="text-xs font-bold text-white block">{currentUser.name}</span>
            <span className="text-[8px] font-mono text-gray-500 uppercase font-black tracking-wider">{currentUser.role}</span>
          </div>
          <img
            className="w-7.5 h-7.5 rounded-xl border border-white/10 object-cover"
            src={currentUser.avatar}
            alt={currentUser.name}
          />
          <button
            onClick={onLogout}
            className="p-2 rounded-xl text-red-400 hover:text-red-300 bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 transition-all cursor-pointer"
            title="Terminate Session"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
