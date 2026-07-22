import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Activity, Terminal } from 'lucide-react';
import { ActivityLog, AuditLog } from '../../../types';

interface AuditLogsProps {
  activityLogs: ActivityLog[];
  auditLogs: AuditLog[];
}

export default function AuditLogs({ activityLogs, auditLogs }: AuditLogsProps) {
  const [activeLogType, setActiveLogType] = useState<'ACTIVITY' | 'AUDIT'>('ACTIVITY');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" /> Compliance Audit Trail & Logs
          </h3>
          <p className="text-xs text-gray-400">Real-time trails of geofenced check-ins, certificate signatures, and role clearances.</p>
        </div>

        {/* LOG SELECTOR TABS */}
        <div className="bg-[#111113] border border-white/5 rounded-xl p-1 gap-1 flex self-start sm:self-auto">
          <button
            onClick={() => setActiveLogType('ACTIVITY')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer ${
              activeLogType === 'ACTIVITY'
                ? 'bg-white/10 text-white'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Activity Logs ({activityLogs.length})
          </button>
          <button
            onClick={() => setActiveLogType('AUDIT')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer ${
              activeLogType === 'AUDIT'
                ? 'bg-white/10 text-white'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Security Audit Trail ({auditLogs.length})
          </button>
        </div>
      </div>

      <div className="p-6 rounded-2xl border border-white/5 bg-[#0A0A0B] overflow-hidden space-y-4">
        <div className="flex items-center gap-2 text-gray-500 text-[10px] font-mono pb-2 border-b border-white/5">
          <Terminal className="w-4 h-4 text-gray-500" />
          <span>Console output format | Level: Trace logs</span>
        </div>

        <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-1">
          {activeLogType === 'ACTIVITY' ? (
            activityLogs.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-6 font-mono">No telemetry logs captured.</p>
            ) : (
              activityLogs.map(log => (
                <div key={log.id} className="p-3 bg-black/40 rounded-xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-blue-400" />
                      <span className="text-white font-bold">{log.action}</span>
                    </div>
                    <p className="text-[10px] text-gray-400">{log.details}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[9px] text-gray-600 font-bold block">{log.createdAt}</span>
                    <span className="text-[9px] text-blue-400">User ID: {log.userId.slice(0, 8)}</span>
                  </div>
                </div>
              ))
            )
          ) : (
            auditLogs.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-6 font-mono">No security auditing records.</p>
            ) : (
              auditLogs.map(log => {
                const isHigh = log.action.includes('REJECT') || log.action.includes('CLEARANCE') || log.action.includes('REVOKE');
                return (
                  <div key={log.id} className="p-3 bg-black/40 rounded-xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          isHigh ? 'bg-red-500 animate-ping' : 'bg-blue-500'
                        }`} />
                        <span className={`font-bold ${
                          isHigh ? 'text-red-400' : 'text-blue-400'
                        }`}>{log.action}</span>
                      </div>
                      <p className="text-[10px] text-gray-300">{log.details}</p>
                      <p className="text-[9px] text-gray-500 uppercase">Actor: {log.performedBy}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[9px] text-gray-600 block font-bold">{log.createdAt}</span>
                      {log.ipAddress && <span className="text-[9px] text-gray-500">IP: {log.ipAddress}</span>}
                    </div>
                  </div>
                );
              })
            )
          )}
        </div>
      </div>
    </div>
  );
}
