import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import { Home, User, BookOpen, Settings } from 'lucide-react';

export default function DesktopSidebar() {
  const { user } = useAuthStore();
  const location = useLocation();
  const role = user?.role?.toLowerCase() || 'student';

  const navItems = [
    { label: 'Dashboard', path: `/${role}`, icon: Home },
    { label: 'Profile', path: `/profile`, icon: User },
    { label: 'Courses', path: `/courses`, icon: BookOpen },
    { label: 'Settings', path: `/settings`, icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-[var(--border-color)] bg-[var(--surface-color)] h-[calc(100vh-4rem)] select-none">
      <div className="p-4 flex-1 space-y-1.5">
        <div className="px-3 py-2 text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)]">
          Workspace
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-color)] hover:bg-gray-100/60 dark:hover:bg-slate-800/60'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeSidebarIndicator"
                  className="absolute inset-0 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <Icon size={18} className="relative z-10 shrink-0" />
              <span className="relative z-10">{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Bottom Identity Tile */}
      <div className="p-4 border-t border-[var(--border-color)]">
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-gray-50/60 dark:bg-slate-900/40 border border-[var(--border-color)]">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs shrink-0">
            {user?.name ? user.name.charAt(0) : 'U'}
          </div>
          <div className="overflow-hidden">
            <div className="text-xs font-bold truncate">{user?.name}</div>
            <div className="text-[10px] text-[var(--text-muted)] capitalize truncate font-medium">
              {user?.role} Portal
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
