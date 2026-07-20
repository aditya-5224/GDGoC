import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import StudentDashboard from './components/StudentDashboard';
import { User } from './types';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Sync session with Express server backend
  const fetchSession = async (role: 'STUDENT' | 'ORGANIZER' | 'ADMIN' = 'STUDENT') => {
    setIsLoading(true);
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

  const handleLogin = async (role: 'STUDENT' | 'ORGANIZER' | 'ADMIN') => {
    await fetchSession(role);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleSwitchRole = async (role: 'STUDENT' | 'ORGANIZER' | 'ADMIN') => {
    await fetchSession(role);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] flex flex-col justify-center items-center text-gray-400">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" />
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]" />
          <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full animate-bounce [animation-delay:0.4s]" />
        </div>
        <p className="text-xs font-mono">Initializing GDGoC Nexus Secure Node...</p>
      </div>
    );
  }

  // If currentUser is null, we display the beautiful main Landing Page
  if (!currentUser) {
    return <LandingPage onLogin={handleLogin} />;
  }

  // Display unified student dashboard with student platform, organizer toolbox, and admin controls
  return (
    <StudentDashboard 
      currentUser={currentUser} 
      onLogout={handleLogout} 
      onSwitchRole={handleSwitchRole} 
    />
  );
}
