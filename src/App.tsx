import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LandingPage from './components/LandingPage';
import StudentDashboard from './components/StudentDashboard';
import { User } from './types';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    "Initializing GDGoC Nexus Secure Node...",
    "Querying local state registry...",
    "Decrypting verified blockchain certificates...",
    "Synchronizing semantic AI Mentor layers...",
    "Nexus Node Active. Preparing entry workspace..."
  ];

  // Sync session with Express server backend
  const fetchSession = async (role: 'STUDENT' | 'ORGANIZER' | 'ADMIN' = 'STUDENT') => {
    setIsLoading(true);
    setLoadingStep(0);
    try {
      const response = await fetch(`/api/auth/session?role=${role}`);
      const data = await response.json();
      if (response.ok && data.user) {
        setCurrentUser(data.user);
      }
    } catch (err) {
      console.error('Session sync error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // On mount, auto fetch Student session as default
  useEffect(() => {
    fetchSession('STUDENT');
  }, []);

  // Cycle through tech loader messages dynamically
  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setLoadingStep((prev) => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
      }, 350);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  const handleLogin = async (role: 'STUDENT' | 'ORGANIZER' | 'ADMIN') => {
    await fetchSession(role);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleSwitchRole = async (role: 'STUDENT' | 'ORGANIZER' | 'ADMIN') => {
    await fetchSession(role);
  };

  return (
    <div className="bg-[#0A0A0B] min-h-screen text-slate-300 relative overflow-hidden select-none">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="global-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 min-h-screen bg-[#0A0A0B] flex flex-col justify-center items-center text-gray-400 z-50 p-6"
          >
            {/* Pulsing visual core */}
            <div className="relative mb-8 flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.25, 1], opacity: [0.15, 0.4, 0.15] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="absolute w-36 h-36 rounded-full bg-blue-500/10 blur-xl"
              />
              <motion.div 
                animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.5, 0.2] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", delay: 0.3 }}
                className="absolute w-24 h-24 rounded-full bg-emerald-500/10 blur-md"
              />
              
              <div className="flex items-center gap-2 relative z-10">
                <motion.span 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
                  className="w-3 h-3 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50" 
                />
                <motion.span 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut", delay: 0.15 }}
                  className="w-3 h-3 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/50" 
                />
                <motion.span 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut", delay: 0.3 }}
                  className="w-3 h-3 bg-yellow-500 rounded-full shadow-lg shadow-yellow-500/50" 
                />
              </div>
            </div>

            <div className="space-y-2 text-center max-w-sm">
              <motion.p 
                key={loadingStep}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-mono text-blue-400 h-5"
              >
                {loadingMessages[loadingStep]}
              </motion.p>
              
              <div className="w-48 h-[2px] bg-white/5 rounded-full mx-auto overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full bg-gradient-to-r from-blue-500 via-emerald-400 to-yellow-400 rounded-full"
                />
              </div>
            </div>
          </motion.div>
        ) : !currentUser ? (
          <motion.div
            key="landing-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <LandingPage onLogin={handleLogin} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard-page"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <StudentDashboard 
              currentUser={currentUser} 
              onLogout={handleLogout} 
              onSwitchRole={handleSwitchRole} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
