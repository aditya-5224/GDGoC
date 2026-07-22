import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Bell } from 'lucide-react';
import { ToastState } from '../../hooks/useToast';

interface ToastProps {
  toast: ToastState | null;
  onClose: () => void;
}

export default function Toast({ toast, onClose }: ToastProps) {
  if (!toast) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl border shadow-lg flex items-center gap-3 backdrop-blur-md max-w-sm ${
        toast.type === 'success'
          ? 'bg-emerald-950/80 border-emerald-500/20 text-emerald-300 shadow-emerald-950/20'
          : toast.type === 'error'
          ? 'bg-red-950/80 border-red-500/20 text-red-300 shadow-red-950/20'
          : 'bg-blue-950/80 border-blue-500/20 text-blue-300 shadow-blue-950/20'
      }`}
    >
      {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />}
      {toast.type === 'error' && <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />}
      {toast.type === 'info' && <Bell className="w-5 h-5 shrink-0 text-blue-400" />}
      <span className="text-xs font-medium leading-normal">{toast.text}</span>
      <button onClick={onClose} className="text-[10px] uppercase font-bold text-white/50 hover:text-white ml-2">Ok</button>
    </motion.div>
  );
}
