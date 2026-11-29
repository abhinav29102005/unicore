import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Shield, BookOpen, Building2, Library, 
  Key, UserX, Plus, Search, ChevronLeft, ChevronRight, 
  CheckCircle2, AlertCircle, Copy, Check, Lock, RefreshCw, X
} from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';

export default function AdminDashboard() {
  const self = useAuthStore(s => s.user);
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [catalog, setCatalog] = useState<any>({ departments: [], programs: [] });
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [credential, setCredential] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // New Account Modal State
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createRole, setCreateRole] = useState('student');
  const [selectedDept, setSelectedDept] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const [s, u, c] = await Promise.all([
        api('/admin/stats'),
        api(`/admin/users?page=${page}&limit=25`),
        api('/catalog')
      ]);
      setStats(s);
      setUsers(u.users || []);
      setPages(u.pagination?.pages || 1);
      setTotalUsers(u.pagination?.total || 0);
      setCatalog(c || { departments: [], programs: [] });
    } catch (x) {
      setError((x as Error).message);
    }
  }

  useEffect(() => {
    load();
  }, [page]);

  async function handleAction(id: string, kind: 'disable' | 'reset-password') {
    setError('');
    setNotice('');
    const confirmed = window.confirm(
      kind === 'disable'
        ? 'Are you sure you want to disable this account and revoke all its active sessions?'
        : 'Generate a new secure random password and revoke existing sessions?'
    );
    if (!confirmed) return;

    try {
      const result = await api(`/admin/accounts/${id}/${kind}`, { method: 'POST', body: '{}' });
      if (result.password) {
        setCredential(result);
        setNotice('New temporary password generated successfully.');
      } else {
        setNotice('Account disabled. Active sessions revoked.');
      }
      await load();
    } catch (x) {
      setError((x as Error).message);
    }
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchesSearch = 
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchesRole = roleFilter === 'all' || u.role?.toLowerCase() === roleFilter.toLowerCase();
      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  return (
    <div className="space-y-8 max-w-6xl mx-auto selection:bg-emerald-500/20 selection:text-emerald-400">
      {/* Header Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">Institutional Operations Center</h1>
            <span className="px-2.5 py-0.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-xs">
              System Admin
            </span>
          </div>
          <p className="text-sm text-[var(--text-muted)] mt-1.5">
            Campus-wide registry management, role authorization, and audit monitoring
          </p>
        </div>

        <Button 
          onClick={() => setIsCreateOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-5 h-11 flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
        >
          <Plus size={18} />
          Provision Account
        </Button>
      </motion.div>

      {/* Notifications / Alerts */}
      {error && (
        <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 text-xs font-medium flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError('')} className="text-red-400 hover:text-red-300">✕</button>
        </div>
      )}
      {notice && (
        <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium flex items-center justify-between">
          <span>{notice}</span>
          <button onClick={() => setNotice('')} className="text-emerald-400 hover:text-emerald-300">✕</button>
        </div>
      )}

      {/* Credential Generated Alert Banner */}
      {credential && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 shadow-md space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
              <Key size={18} />
              <span>Temporary Access Credential Generated</span>
            </div>
            <button 
              onClick={() => setCredential(null)}
              className="text-xs text-[var(--text-muted)] hover:text-[var(--text-color)]"
            >
              Hide Secret
            </button>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Share this one-time secret securely with the recipient. The user will be required to configure a new password in Settings.
          </p>
          <div className="flex flex-wrap items-center gap-4 bg-[var(--surface-color)] p-3 rounded-xl border border-[var(--border-color)]">
            <span className="text-xs font-mono text-[var(--text-muted)]">User: <strong className="text-[var(--text-color)]">{credential.email}</strong></span>
            <span className="text-xs font-mono text-[var(--text-muted)]">Password: <code className="text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">{credential.password}</code></span>
            <button 
              onClick={() => handleCopy(credential.password)}
              className="ml-auto text-xs flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[var(--border-color)] hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
              {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy Password'}
            </button>
          </div>
        </motion.div>
      )}

      {/* Stats Overview Grid */}
      {stats && (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
            <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
              <span className="text-xs uppercase tracking-wider font-semibold">Active Students</span>
              <Users size={16} />
            </div>
            <div className="text-2xl font-extrabold tracking-tight">{stats.total_students || 0}</div>
            <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
              <CheckCircle2 size={12} /> Registered
            </span>
          </div>

          <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
            <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
              <span className="text-xs uppercase tracking-wider font-semibold">Faculty Staff</span>
              <Shield size={16} />
            </div>
            <div className="text-2xl font-extrabold tracking-tight">{stats.total_faculty || 0}</div>
            <span className="text-xs text-[var(--text-muted)] mt-1 block">Teaching Staff</span>
          </div>

          <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
            <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
              <span className="text-xs uppercase tracking-wider font-semibold">Hostel Occupancy</span>
              <Building2 size={16} />
            </div>
            <div className="text-2xl font-extrabold tracking-tight">
              {stats.hostel_occupancy || 0} <span className="text-xs text-[var(--text-muted)] font-normal">/ {stats.hostel_capacity || 0} Beds</span>
            </div>
            <span className="text-xs text-emerald-500 font-medium mt-1 block">
              {stats.hostel_capacity ? Math.round(((stats.hostel_occupancy || 0) / stats.hostel_capacity) * 100) : 0}% Capacity
            </span>
          </div>

          <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
            <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
              <span className="text-xs uppercase tracking-wider font-semibold">Library Circulation</span>
              <Library size={16} />
            </div>
            <div className="text-2xl font-extrabold tracking-tight">{stats.active_issues || 0} Books</div>
            <span className="text-xs text-[var(--text-muted)] mt-1 block">
              {stats.unpaid_fines || 0} Pending Fines
            </span>
          </div>
        </motion.div>
      )}

      {/* User Management Section */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="border border-[var(--border-color)] rounded-2xl bg-[var(--surface-color)] overflow-hidden shadow-sm"
      >
        <div className="p-6 border-b border-[var(--border-color)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight">Institutional Accounts</h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">Showing {filteredUsers.length} of {totalUsers} registered users</p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search name or email…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 pr-4 py-1.5 rounded-lg border border-[var(--border-color)] bg-gray-50/50 dark:bg-slate-900/40 text-xs focus:outline-none focus:border-emerald-500 transition-colors w-48 sm:w-60"
              />
            </div>

            <div className="flex items-center gap-1 bg-gray-100 dark:bg-slate-800 p-1 rounded-lg text-xs">
              {['all', 'student', 'faculty', 'staff', 'admin'].map(r => (
                <button
                  key={r}
                  onClick={() => setRoleFilter(r)}
                  className={`px-2.5 py-1 rounded capitalize transition-all ${
                    roleFilter === r
                      ? 'bg-[var(--surface-color)] text-emerald-500 font-semibold shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* User Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-gray-50/50 dark:bg-slate-900/30 text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">
                <th className="p-4 pl-6">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-xs text-[var(--text-muted)]">
                    No accounts matching the search or role filter.
                  </td>
                </tr>
              ) : (
                filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-gray-50/40 dark:hover:bg-slate-900/20 transition-colors">
                    <td className="p-4 pl-6 font-semibold flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs shrink-0">
                        {u.name ? u.name.charAt(0) : 'U'}
                      </div>
                      <span>{u.name}</span>
                    </td>
                    <td className="p-4 font-mono text-xs text-[var(--text-muted)]">{u.email}</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded-md border border-[var(--border-color)] text-xs font-medium capitalize">
                        {u.role || 'User'}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                        <span className={`w-2 h-2 rounded-full ${u.status === 'active' ? 'bg-emerald-500' : 'bg-red-400'}`} />
                        {u.status || 'Active'}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right space-x-2">
                      <button
                        onClick={() => handleAction(u.id, 'reset-password')}
                        className="text-xs px-2.5 py-1 rounded-md border border-[var(--border-color)] hover:border-emerald-500/50 text-[var(--text-color)] transition-colors"
                      >
                        Reset Password
                      </button>
                      {u.id !== self?.id && u.status === 'active' && (
                        <button
                          onClick={() => handleAction(u.id, 'disable')}
                          className="text-xs px-2.5 py-1 rounded-md border border-red-500/20 hover:bg-red-500/10 text-red-500 transition-colors"
                        >
                          Disable
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Page {page} of {pages}</span>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="p-1.5 rounded-lg border border-[var(--border-color)] disabled:opacity-30 hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              disabled={page >= pages}
              onClick={() => setPage(page + 1)}
              className="p-1.5 rounded-lg border border-[var(--border-color)] disabled:opacity-30 hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Provision Account Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-[var(--surface-color)] border border-[var(--border-color)] rounded-2xl p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-color)]">
              <div>
                <h3 className="text-lg font-bold">Provision New Campus Account</h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">Creates user in database and generates secure credentials</p>
              </div>
              <button 
                onClick={() => setIsCreateOpen(false)}
                className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-[var(--text-muted)]"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={async e => {
                e.preventDefault();
                setBusy(true);
                setError('');
                const form = e.currentTarget;
                try {
                  const result = await api('/admin/accounts', {
                    method: 'POST',
                    body: JSON.stringify(Object.fromEntries(new FormData(form)))
                  });
                  setCredential(result);
                  setIsCreateOpen(false);
                  await load();
                } catch (x) {
                  setError((x as Error).message);
                } finally {
                  setBusy(false);
                }
              }}
              className="space-y-4 text-xs"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1">First Name</label>
                  <input
                    name="firstName"
                    required
                    maxLength={80}
                    placeholder="e.g. Rahul"
                    className="w-full p-2.5 rounded-lg border border-[var(--border-color)] bg-transparent text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1">Last Name</label>
                  <input
                    name="lastName"
                    required
                    maxLength={80}
                    placeholder="e.g. Verma"
                    className="w-full p-2.5 rounded-lg border border-[var(--border-color)] bg-transparent text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1">Institutional Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  placeholder="r.verma@unicore.edu"
                  className="w-full p-2.5 rounded-lg border border-[var(--border-color)] bg-transparent text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1">Assigned Role</label>
                <select
                  name="role"
                  value={createRole}
                  onChange={e => setCreateRole(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] text-sm focus:outline-none focus:border-emerald-500"
                >
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                  <option value="staff">Staff</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              {['student', 'faculty'].includes(createRole) && (
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--border-color)]">
                  <div>
                    <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1">
                      {createRole === 'student' ? 'Student Roll Number' : 'Employee ID'}
                    </label>
                    <input
                      name="number"
                      required
                      pattern="[A-Za-z0-9_-]{2,40}"
                      placeholder={createRole === 'student' ? 'e.g. 102403999' : 'e.g. FAC-2001'}
                      className="w-full p-2.5 rounded-lg border border-[var(--border-color)] bg-transparent text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1">Department</label>
                    <select
                      name="departmentId"
                      required
                      value={selectedDept}
                      onChange={e => setSelectedDept(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] text-sm focus:outline-none focus:border-emerald-500"
                    >
                      <option value="">Select Department</option>
                      {catalog.departments?.map((d: any) => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {createRole === 'student' && (
                <div>
                  <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1">Degree Program</label>
                  <select
                    name="programId"
                    required
                    className="w-full p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] text-sm focus:outline-none focus:border-emerald-500"
                  >
                    <option value="">Select Program</option>
                    {catalog.programs?.filter((p: any) => !selectedDept || p.departmentId === selectedDept).map((p: any) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-end gap-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsCreateOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={busy}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  {busy ? 'Creating User…' : 'Generate & Save'}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
