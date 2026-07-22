import React from 'react';
import { motion } from 'motion/react';
import { Award, Star, Compass } from 'lucide-react';
import { User } from '../../../types';

interface StatsRowProps {
  currentUser: User;
  totalAttended: number;
  attendanceRatio: number;
}

export default function StatsRow({ currentUser, totalAttended, attendanceRatio }: StatsRowProps) {
  const stats = [
    {
      id: 'points',
      label: 'Contribution Points',
      value: `${currentUser.contributionPoints} XP`,
      subText: 'Earned from active check-ins',
      icon: Star,
      color: 'text-amber-400',
      bg: 'from-amber-500/10 to-transparent'
    },
    {
      id: 'attended',
      label: 'Events Attended',
      value: `${totalAttended} Workshops`,
      subText: `Checked in via geofence`,
      icon: Compass,
      color: 'text-blue-400',
      bg: 'from-blue-500/10 to-transparent'
    },
    {
      id: 'ratio',
      label: 'Attendance Rate',
      value: `${attendanceRatio}%`,
      subText: 'Ratio of registered to attended',
      icon: Award,
      color: 'text-emerald-400',
      bg: 'from-emerald-500/10 to-transparent'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className={`p-6 rounded-2xl border border-white/5 bg-gradient-to-b ${stat.bg} relative overflow-hidden flex items-center justify-between`}
          >
            <div className="space-y-1.5">
              <span className="text-[10px] text-gray-500 uppercase font-mono tracking-wider">{stat.label}</span>
              <h4 className="text-2xl font-display font-black text-white">{stat.value}</h4>
              <p className="text-[10px] text-gray-400 font-medium">{stat.subText}</p>
            </div>
            <div className={`p-3 rounded-xl bg-white/[0.02] border border-white/5 ${stat.color} shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
