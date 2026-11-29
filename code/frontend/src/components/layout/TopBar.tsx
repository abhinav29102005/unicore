import React, { useState } from 'react';
import { signOut } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { Menu, Moon, Sun, LogOut } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../common/Logo';

export default function TopBar({ toggleMobileNav }: { toggleMobileNav: () => void }) {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(() => document.body.classList.contains('dark'));

  const toggleTheme = () => {
    document.body.classList.toggle('dark');
    setIsDark(!isDark);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/sign');
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 lg:px-8 border-b border-[var(--border-color)] bg-[var(--surface-color)]/90 backdrop-blur-md sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleMobileNav} 
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-[var(--text-muted)]"
          aria-label="Open mobile menu"
        >
          <Menu size={22} />
        </button>
        <Link to="/" className="flex items-center gap-2 group">
          <Logo size="sm" />
        </Link>
      </div>

      <div className="flex items-center gap-3">
        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-lg border border-[var(--border-color)] hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle visual theme"
        >
          {isDark ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} className="text-slate-600" />}
        </button>

        {user && (
          <div className="flex items-center gap-3 pl-2 border-l border-[var(--border-color)]">
            <div className="flex flex-col text-right hidden sm:flex">
              <span className="text-xs font-bold leading-tight">{user.name}</span>
              <span className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">{user.role}</span>
            </div>
            
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-xs">
              {user.name ? user.name.charAt(0) : 'U'}
            </div>

            <button 
              onClick={handleLogout} 
              title="Sign Out"
              className="p-2 rounded-lg border border-red-500/20 text-red-500 hover:bg-red-500/10 transition-colors flex items-center gap-1.5 text-xs font-medium ml-1"
            >
              <LogOut size={14} />
              <span className="hidden md:inline">Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
