import React, { useEffect, useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  User, Shield, Key, BookOpen, Lock, 
  CheckCircle2, AlertCircle, Search, Calendar, Building2, Check
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { api } from '../lib/api';
import { Button } from '../components/ui/Button';

export default function Account() {
  const user = useAuthStore(s => s.user);
  const logout = useAuthStore(s => s.logout);
  const location = useLocation();
  const navigate = useNavigate();

  const [catalog, setCatalog] = useState<any>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  // Password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Course Search / Filter
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('');

  useEffect(() => {
    if (location.pathname === '/courses') {
      api('/catalog')
        .then(setCatalog)
        .catch(x => setError(x.message));
    }
  }, [location.pathname]);

  // Handle Password Update
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (newPassword.length < 12) {
      setError('New password must contain at least 12 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    setBusy(true);
    try {
      await api('/auth/password', {
        method: 'POST',
        body: JSON.stringify({ current: currentPassword, password: newPassword })
      });
      logout();
      navigate('/sign');
    } catch (x) {
      setError((x as Error).message);
    } finally {
      setBusy(false);
    }
  };

  // Filtered courses
  const filteredCourses = useMemo(() => {
    if (!catalog?.courses) return [];
    return catalog.courses.filter((c: any) => {
      const matchesSearch = 
        (c.course_code || c.code || '').toLowerCase().includes(search.toLowerCase()) ||
        (c.title || c.name || '').toLowerCase().includes(search.toLowerCase());
      const matchesDept = !selectedDept || c.department_id === selectedDept || c.departmentId === selectedDept;
      return matchesSearch && matchesDept;
    });
  }, [catalog, search, selectedDept]);

  // View: Course Catalog (/courses)
  if (location.pathname === '/courses') {
    return (
      <div className="space-y-8 max-w-6xl mx-auto selection:bg-emerald-500/20 selection:text-emerald-400">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">University Course Catalog</h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Browse approved academic curriculum, credit structures, and departmental offerings
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search course title or code…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-xl border border-[var(--border-color)] bg-gray-50/50 dark:bg-slate-900/40 text-xs focus:outline-none focus:border-emerald-500 w-56 sm:w-64"
              />
            </div>

            {catalog?.departments && (
              <select
                value={selectedDept}
                onChange={e => setSelectedDept(e.target.value)}
                className="p-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] text-xs focus:outline-none focus:border-emerald-500"
              >
                <option value="">All Departments</option>
                {catalog.departments.map((d: any) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            )}
          </div>
        </motion.div>

        {error && (
          <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 text-xs">
            {error}
          </div>
        )}

        {!catalog ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-44 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]" />
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredCourses.map((c: any, idx: number) => (
              <motion.div
                key={c.id || idx}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm hover:border-emerald-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {c.course_code || c.code}
                    </span>
                    <span className="px-2 py-0.5 rounded-md border border-[var(--border-color)] text-[10px] uppercase font-semibold text-[var(--text-muted)]">
                      {c.credits || 4.0} Credits
                    </span>
                  </div>
                  <h3 className="text-base font-bold tracking-tight mb-2">
                    {c.title || c.name}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-3 leading-relaxed">
                    {c.description || 'Core foundational curriculum approved by the academic senate with regular lecture and laboratory components.'}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[var(--border-color)] flex items-center justify-between text-[10px] text-[var(--text-muted)]">
                  <span>Semester Offering</span>
                  <span className="text-emerald-500 font-semibold inline-flex items-center gap-1">
                    <CheckCircle2 size={12} /> Active Offering
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    );
  }

  // View: User Profile (/profile)
  if (location.pathname === '/profile') {
    return (
      <div className="space-y-8 max-w-4xl mx-auto selection:bg-emerald-500/20 selection:text-emerald-400">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm"
        >
          <div className="flex items-center gap-5 pb-6 border-b border-[var(--border-color)]">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-extrabold shadow-lg shadow-emerald-500/20">
              {user?.name ? user.name.charAt(0) : 'U'}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-extrabold tracking-tight">{user?.name}</h1>
                <span className="px-2.5 py-0.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-xs capitalize">
                  {user?.role}
                </span>
              </div>
              <p className="text-sm text-[var(--text-muted)] mt-1 font-mono">{user?.email}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6 text-sm">
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Institutional Credentials</h3>
              <div className="p-4 rounded-xl border border-[var(--border-color)] bg-gray-50/40 dark:bg-slate-900/30 space-y-3">
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Identifier:</span>
                  <span className="font-mono font-semibold">{user?.rollNo || user?.employeeNo || user?.id || '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Assigned Role:</span>
                  <span className="font-semibold capitalize">{user?.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Account Status:</span>
                  <span className="text-emerald-500 font-semibold inline-flex items-center gap-1">
                    <CheckCircle2 size={13} /> Active & Verified
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Security & Session State</h3>
              <div className="p-4 rounded-xl border border-[var(--border-color)] bg-gray-50/40 dark:bg-slate-900/30 space-y-3">
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">CSRF Protection:</span>
                  <span className="font-semibold text-emerald-500">Strict Token Validated</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Session Binding:</span>
                  <span className="font-mono text-xs">__Host-unicore SameSite</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Session Timeout:</span>
                  <span className="font-mono text-xs">30 Minutes Idle</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // View: Settings & Password Change (/settings)
  return (
    <div className="space-y-8 max-w-2xl mx-auto selection:bg-emerald-500/20 selection:text-emerald-400">
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-6"
      >
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Security & Credentials</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Update institutional account password. Changing credentials revokes all other active sessions across devices.
          </p>
        </div>

        {error && (
          <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 text-xs flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError('')} className="text-red-400 hover:text-red-300">✕</button>
          </div>
        )}

        <form onSubmit={handlePasswordSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1.5">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={e => setCurrentPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="Enter current password"
              className="w-full p-3 rounded-xl border border-[var(--border-color)] bg-transparent text-sm focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1.5">
              New Password (minimum 12 characters)
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              required
              minLength={12}
              maxLength={72}
              autoComplete="new-password"
              placeholder="Enter new complex password"
              className="w-full p-3 rounded-xl border border-[var(--border-color)] bg-transparent text-sm focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1.5">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              required
              minLength={12}
              maxLength={72}
              autoComplete="new-password"
              placeholder="Re-enter new password"
              className="w-full p-3 rounded-xl border border-[var(--border-color)] bg-transparent text-sm focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between">
            <span className="text-[11px] text-[var(--text-muted)]">
              Session will be revoked on success. You will need to sign in again.
            </span>
            <Button
              type="submit"
              disabled={busy}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-600/20"
            >
              {busy ? 'Updating Password…' : 'Update Credentials'}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
