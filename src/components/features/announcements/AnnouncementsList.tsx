import React from 'react';
import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';
import { Announcement } from '../../../types';

interface AnnouncementsListProps {
  announcements: Announcement[];
}

export default function AnnouncementsList({ announcements }: AnnouncementsListProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display font-bold text-lg text-white">Chapter Broadcast feed</h3>
        <p className="text-xs text-gray-400">Stay up to date with official alerts, schedules, and timeline changes published by chapter advisors.</p>
      </div>

      <div className="space-y-6">
        {announcements.map(ann => (
          <motion.div 
            whileHover={{ scale: 1.005, borderColor: 'rgba(255,255,255,0.08)' }}
            key={ann.id} 
            className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] relative space-y-4 overflow-hidden"
          >
            {ann.isPinned && (
              <span className="absolute top-6 right-6 text-[9px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded uppercase tracking-wider animate-pulse">
                ★ PINNED ALERT
              </span>
            )}

            <div className="flex items-center gap-3">
              <img className="w-8 h-8 rounded-full object-cover" src={ann.authorAvatar} alt="Author" referrerPolicy="no-referrer" />
              <div>
                <h4 className="text-xs font-bold text-white leading-none">{ann.authorName}</h4>
                <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider mt-1 block">{ann.authorRole}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-sm text-white leading-tight">{ann.title}</h3>
              <p className="text-xs text-gray-300 leading-relaxed whitespace-pre-line">{ann.content}</p>
            </div>

            <div className="pt-2 flex justify-between text-[10px] text-gray-500 font-mono">
              <span>✓ Received by Chapter Node</span>
              <span>Published on: {ann.createdAt}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
