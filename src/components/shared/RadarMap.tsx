import React from 'react';
import { motion } from 'motion/react';

interface RadarMapProps {
  gpsSim: 'VALID' | 'INVALID';
}

export default function RadarMap({ gpsSim }: RadarMapProps) {
  return (
    <div className="border border-white/5 bg-black/40 rounded-xl p-4 flex flex-col md:flex-row items-center gap-5 relative overflow-hidden">
      {/* Radial Radar Scanning Canvas */}
      <div className="w-20 h-20 rounded-full border border-emerald-500/20 bg-emerald-950/20 flex items-center justify-center relative overflow-hidden shrink-0">
        {/* Radial sweeping line */}
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent,rgba(16,185,129,0.18))] animate-spin" style={{ animationDuration: '3s' }} />
        {/* Range circles */}
        <div className="absolute w-14 h-14 rounded-full border border-emerald-500/10" />
        <div className="absolute w-7 h-7 rounded-full border border-emerald-500/5" />
        {/* Target center crosshair */}
        <div className="absolute top-0 bottom-0 w-[1px] bg-emerald-500/10" />
        <div className="absolute left-0 right-0 h-[1px] bg-emerald-500/10" />
        
        {/* Pulsing Coordinate Dot */}
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5
          }}
          className={`absolute w-2.5 h-2.5 rounded-full shadow-lg ${
            gpsSim === 'VALID'
              ? 'bg-emerald-500 shadow-emerald-500/60 left-[45%] top-[45%]'
              : 'bg-red-500 shadow-red-500/60 left-[15%] top-[15%]'
          }`}
        />
      </div>

      {/* Telemetry info */}
      <div className="flex-1 space-y-1 font-mono text-[9px] text-gray-500 w-full">
        <div className="flex justify-between border-b border-white/5 pb-1">
          <span>Center Target:</span>
          <span className="text-white">37.7749° N (Auditorium)</span>
        </div>
        <div className="flex justify-between border-b border-white/5 pb-1">
          <span>Student Lock:</span>
          <span className={gpsSim === 'VALID' ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
            {gpsSim === 'VALID' ? '37.7749° N (AUDITORIUM)' : '40.7128° N (NEW YORK)'}
          </span>
        </div>
        <div className="flex justify-between border-b border-white/5 pb-1">
          <span>GPS Signal Strength:</span>
          <span className={gpsSim === 'VALID' ? 'text-emerald-400' : 'text-red-400'}>
            {gpsSim === 'VALID' ? 'Excellent (Locked)' : 'Poor (Degraded)'}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Geofence Status:</span>
          <span className={gpsSim === 'VALID' ? 'text-emerald-400 font-bold uppercase' : 'text-red-400 font-bold uppercase'}>
            {gpsSim === 'VALID' ? '✓ Within 20m Bounds' : '✗ Outside Geofence'}
          </span>
        </div>
      </div>
    </div>
  );
}
