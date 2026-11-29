import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Home, User, BookOpen, Settings, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../common/Logo';

export default function MobileNav({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { user } = useAuthStore();
  const role = user?.role?.toLowerCase() || 'student';

  const navItems = [
    { label: 'Dashboard', path: `/${role}`, icon: Home },
    { label: 'Profile', path: `/profile`, icon: User },
    { label: 'Courses', path: `/courses`, icon: BookOpen },
    { label: 'Settings', path: `/settings`, icon: Settings },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed inset-y-0 left-0 w-72 bg-[var(--surface-color)] border-r border-[var(--border-color)] shadow-2xl z-50 lg:hidden flex flex-col"
          >
            <div className="p-5 flex items-center justify-between border-b border-[var(--border-color)]">
              <Logo size="sm" />
              <button 
                onClick={onClose} 
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-[var(--text-muted)]"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
              <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)]">
                Navigation
              </div>
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-color)] hover:bg-gray-100 dark:hover:bg-slate-800'
                      }`
                    }
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            {user && (
              <div className="p-4 border-t border-[var(--border-color)] space-y-3">
                <div className="flex items-center gap-3 p-2 rounded-xl bg-gray-50/50 dark:bg-slate-900/40">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs">
                    {user.name ? user.name.charAt(0) : 'U'}
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold truncate">{user.name}</div>
                    <div className="text-[10px] text-[var(--text-muted)] capitalize">{user.role}</div>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
