import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Edit3, Check, X, ShieldAlert, Star } from 'lucide-react';
import { User, UserRole } from '../../../types';

interface UserManagementProps {
  usersList: User[];
  onUpdateUser: (userId: string, data: { role: UserRole; contributionPoints: number }) => Promise<void>;
}

export default function UserManagement({ usersList, onUpdateUser }: UserManagementProps) {
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editRole, setEditRole] = useState<UserRole>('STUDENT');
  const [editPoints, setEditPoints] = useState('0');
  const [isSaving, setIsSaving] = useState(false);

  const startEdit = (user: User) => {
    setEditingUserId(user.id);
    setEditRole(user.role);
    setEditPoints(user.contributionPoints.toString());
  };

  const cancelEdit = () => {
    setEditingUserId(null);
  };

  const handleSave = async (userId: string) => {
    setIsSaving(true);
    try {
      await onUpdateUser(userId, {
        role: editRole,
        contributionPoints: Number(editPoints) || 0
      });
      setEditingUserId(null);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-400" /> User Roles & Points Manager
          </h3>
          <p className="text-xs text-gray-400">Modify campus member credentials, access controls, and contribution weights below.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {usersList.map(user => {
          const isEditing = editingUserId === user.id;
          return (
            <motion.div 
              layout
              key={user.id} 
              className={`p-5 rounded-2xl border transition-all ${
                isEditing 
                  ? 'bg-blue-500/[0.02] border-blue-500/30' 
                  : 'bg-white/[0.01] border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img className="w-10 h-10 rounded-xl object-cover border border-white/10" src={user.avatar} alt="User" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="text-xs font-bold text-white leading-none">{user.name}</h4>
                    <span className="text-[9px] font-mono font-bold text-gray-500 uppercase mt-1 block tracking-wider">ID: {user.id.slice(0, 8)}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1 font-mono text-[9px]">
                  <span className={`px-2 py-0.5 rounded-full font-bold uppercase ${
                    user.role === 'ADMIN' 
                      ? 'bg-red-500/10 text-red-400 border border-red-500/10' 
                      : user.role === 'ORGANIZER' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' 
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/10'
                  }`}>
                    {user.role}
                  </span>
                  <span className="text-gray-500 mt-1 flex items-center gap-0.5 font-bold">
                    <Star className="w-3 h-3 text-yellow-500" /> {user.contributionPoints} XP
                  </span>
                </div>
              </div>

              {/* EDIT FORM DRAWER */}
              <AnimatePresence mode="wait">
                {isEditing ? (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pt-4 border-t border-white/5 space-y-4 text-xs"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[8px] uppercase font-mono text-gray-500 tracking-wider">Assigned Role</label>
                        <select
                          value={editRole}
                          onChange={(e) => setEditRole(e.target.value as UserRole)}
                          className="w-full mt-1 p-2 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none"
                        >
                          <option value="STUDENT">STUDENT</option>
                          <option value="ORGANIZER">ORGANIZER</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[8px] uppercase font-mono text-gray-500 tracking-wider">Accrued points</label>
                        <input
                          type="number"
                          value={editPoints}
                          onChange={(e) => setEditPoints(e.target.value)}
                          className="w-full mt-1 p-2 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        onClick={cancelEdit}
                        disabled={isSaving}
                        className="px-3 py-1.5 rounded-lg border border-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleSave(user.id)}
                        disabled={isSaving}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" /> Save changes
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="mt-4 pt-3 border-t border-white/5 flex justify-end">
                    <button
                      onClick={() => startEdit(user)}
                      className="px-3 py-1.5 rounded-lg border border-white/5 bg-white/[0.01] hover:bg-white/5 text-[10px] text-gray-400 hover:text-white font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" /> Adjust Member Clearances
                    </button>
                  </div>
                )}
              </AnimatePresence>

            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
