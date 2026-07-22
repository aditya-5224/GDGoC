import React from 'react';
import { motion } from 'motion/react';
import { ListTodo } from 'lucide-react';
import { LearningRoadmap } from '../../../types';

interface RoadmapTrackerProps {
  roadmap: LearningRoadmap | null;
  onToggleNode: (e: React.MouseEvent, nodeId: string, currentStatus: string) => void;
}

export default function RoadmapTracker({ roadmap, onToggleNode }: RoadmapTrackerProps) {
  if (!roadmap) return null;

  return (
    <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
            <ListTodo className="w-4 h-4 text-emerald-400" /> Learning Path Node Tracker
          </h3>
          <p className="text-[10px] text-gray-500 mt-0.5">Google Cloud Specialization roadmap suggested by AI Mentor</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono font-bold text-emerald-400">{roadmap.progress}% Completed</span>
          <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden mt-1.5">
            <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${roadmap.progress}%` }} />
          </div>
        </div>
      </div>

      <div className="space-y-3.5">
        {roadmap.nodes.map(node => (
          <motion.div 
            key={node.id} 
            whileHover={{ x: 6, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            onClick={(e) => onToggleNode(e, node.id, node.status)}
            className={`p-3.5 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${
              node.status === 'COMPLETED' 
                ? 'bg-emerald-500/[0.02] border-emerald-500/20 text-gray-400' 
                : node.status === 'IN_PROGRESS'
                ? 'bg-blue-500/[0.01] border-blue-500/20 text-gray-100'
                : 'bg-white/[0.005] border-white/5 text-gray-400'
            }`}
          >
            <div className="mt-0.5">
              {node.status === 'COMPLETED' ? (
                <div className="w-4.5 h-4.5 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center font-bold text-xs font-mono">✓</div>
              ) : (
                <div className="w-4.5 h-4.5 rounded-full border border-gray-600" />
              )}
            </div>
            <div className="space-y-1">
              <h4 className={`text-xs font-bold leading-none ${node.status === 'COMPLETED' ? 'text-gray-500 line-through' : 'text-white'}`}>{node.title}</h4>
              <p className="text-[10px] text-gray-400 leading-normal">{node.description}</p>
              {node.resources.length > 0 && (
                <div className="flex gap-2.5 pt-1.5">
                  {node.resources.map((res, i) => (
                    <span key={i} className="text-[9px] font-mono text-blue-400 hover:underline">🔗 {res}</span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
