import React from 'react';
import { motion } from 'motion/react';
import { Navigation } from 'lucide-react';
import RadarMap from '../../shared/RadarMap';

interface AttendanceScannerProps {
  scanningEventId: string;
  onClose: () => void;
  scannedCode: string;
  setScannedCode: (code: string) => void;
  gpsSim: 'VALID' | 'INVALID';
  setGpsSim: (sim: 'VALID' | 'INVALID') => void;
  onCheckIn: (eventId: string) => void;
  onShowToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function AttendanceScanner({
  scanningEventId,
  onClose,
  scannedCode,
  setScannedCode,
  gpsSim,
  setGpsSim,
  onCheckIn,
  onShowToast
}: AttendanceScannerProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.01] space-y-4"
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Navigation className="w-5 h-5 text-emerald-400 animate-bounce" />
          <h4 className="font-display font-bold text-xs text-white">Simulated Attendance Scan In</h4>
        </div>
        <button 
          onClick={onClose}
          className="text-xs text-gray-500 hover:text-white cursor-pointer"
        >
          Dismiss
        </button>
      </div>

      <p className="text-[10px] text-gray-400 leading-relaxed">
        To claim participation contribution points and your official certificate PDF, please type the event-specific code generated on the organizer's projection screen (e.g., <code className="text-emerald-400 font-mono">GENAI_BOOT_2026</code> or <code className="text-emerald-400 font-mono">FLUTTER_PAINT_45</code> depending on the active session).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Attendance Check-In Code</label>
          <input 
            type="text"
            placeholder="E.g., GENAI_BOOT_2026"
            value={scannedCode}
            onChange={(e) => setScannedCode(e.target.value.toUpperCase())}
            className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs font-mono tracking-wide text-emerald-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Simulated GPS Validation Boundaries</label>
          <div className="grid grid-cols-2 gap-2 mt-1.5">
            <button
              onClick={() => {
                setGpsSim('VALID');
                onShowToast('Simulated Location: Main Auditorium (Within 20 meters)', 'info');
              }}
              className={`p-2 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                gpsSim === 'VALID' 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                  : 'bg-transparent border-white/5 text-gray-400 hover:border-white/10'
              }`}
            >
              📍 Within Range
            </button>
            <button
              onClick={() => {
                setGpsSim('INVALID');
                onShowToast('Simulated Location: External City limits (Out of Range)', 'info');
              }}
              className={`p-2 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                gpsSim === 'INVALID' 
                  ? 'bg-red-500/10 border-red-500/30 text-red-400' 
                  : 'bg-transparent border-white/5 text-gray-400 hover:border-white/10'
              }`}
            >
              📍 Out of Range
            </button>
          </div>
        </div>
      </div>

      {/* Radial scanning visualization */}
      <RadarMap gpsSim={gpsSim} />

      <div className="flex justify-end pt-2">
        <button
          onClick={() => onCheckIn(scanningEventId)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-bold rounded-lg transition-colors cursor-pointer"
        >
          Verify Attendance & Unlock Cert
        </button>
      </div>
    </motion.div>
  );
}
