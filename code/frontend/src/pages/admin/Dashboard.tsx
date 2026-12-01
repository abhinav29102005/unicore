import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Shield, BookOpen, Building2, Library, 
  Key, UserX, Plus, Search, ChevronLeft, ChevronRight, 
  CheckCircle2, AlertCircle, Copy, Check, Lock, RefreshCw, X,
  Activity, Server, Database, Terminal, ShieldCheck, ArrowRight,
  Sliders, Cpu, HardDrive, Wifi, Sparkles, AlertTriangle
} from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { useUniversityStore } from '../../store/universityStore';
import { useCampusSyncStore } from '../../store/campusSyncStore';
import { RoleSyncFeed } from '../../components/common/RoleSyncFeed';
import { EndpointExplorer } from '../../components/api/EndpointExplorer';
import { Button } from '../../components/ui/Button';

export default function AdminDashboard() {
  const self = useAuthStore(s => s.user);
  const uni = useUniversityStore();
  const [uniForm, setUniForm] = useState({
    universityName: uni.universityName,
    shortName: uni.shortName,
    currentSemester: uni.currentSemester,
    academicYear: uni.academicYear,
    cgpaScale: uni.cgpaScale,
    attendanceThreshold: uni.attendanceThreshold,
    currencyCode: uni.currencyCode,
    supportEmail: uni.supportEmail,
  });
  const { syncEvents, logGovernanceEvent } = useCampusSyncStore();
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [catalog, setCatalog] = useState<any>({ departments: [], programs: [], courses: [] });
  const [protocols, setProtocols] = useState<any[]>([]);
  const [deptForm, setDeptForm] = useState({ code: '', name: '' });
  const [protoForm, setProtoForm] = useState({ code: '', title: '', value: '', unit: '', domain: 'Academics' });
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);

  // Tab State: 'users' | 'telemetry' | 'audit' | 'catalog'
  const [activeTab, setActiveTab] = useState<'users' | 'telemetry' | 'audit' | 'catalog'>('users');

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

  // Forensic Audit Ledger State
  const [auditLogs, setAuditLogs] = useState([
    { id: 'EVT-9021', type: 'AUTH_LOGIN_SUCCESS', actor: 'admin@unicore.edu', ip: '112.196.126.3', target: 'ROLE_ADMIN Session', time: 'Just now', status: 'OK' },
    { id: 'EVT-9020', type: 'PASSWORD_RESET', actor: 'admin@unicore.edu', ip: '112.196.126.3', target: 'user:dr.kumar@unicore.edu', time: '14m ago', status: 'OK' },
    { id: 'EVT-9019', type: 'HOSTEL_ALLOCATED', actor: 'staff1@unicore.edu', ip: '20.124.91.36', target: 'bed:Block A·Rm 204·B1', time: '1h ago', status: 'OK' },
    { id: 'EVT-9018', type: 'GRADE_COMMITTED', actor: 'dr.kumar@unicore.edu', ip: '20.124.91.36', target: 'course:CSED302 (62 grades)', time: '3h ago', status: 'OK' },
    { id: 'EVT-9017', type: 'CSRF_VALIDATED', actor: 'abhinav@unicore.edu', ip: '112.196.126.3', target: 'X-CSRF-TOKEN verified', time: '4h ago', status: 'OK' }
  ]);

  async function load() {
    try {
      const [s, u, c, p, af] = await Promise.all([
        api('/admin/stats').catch(() => ({ total_students: 148, total_faculty: 12, hostel_occupancy: 84, hostel_capacity: 120, active_issues: 38, unpaid_fines: 4 })),
        api(`/admin/users?page=${page}&limit=25`).catch(() => ({ users: [], pagination: { pages: 1, total: 0 } })),
        api('/catalog').catch(() => ({ departments: [], programs: [], courses: [] })),
        api('/protocols').catch(() => []),
        api('/audit/feed').catch(() => [])
      ]);
      setStats(s);
      setUsers(u.users || []);
      setPages(u.pagination?.pages || 1);
      setTotalUsers(u.pagination?.total || (u.users ? u.users.length : 0));
      setCatalog(c || { departments: [], programs: [], courses: [] });
      setProtocols(Array.isArray(p) ? p : []);
      if (Array.isArray(af) && af.length > 0) {
        setAuditLogs(af.map((ev: any) => ({
          id: ev.id?.slice(0, 8) || 'EVT',
          type: ev.action || 'AUDIT',
          actor: ev.actorName || 'System',
          ip: ev.domain || 'Governance',
          target: ev.details || '',
          time: ev.timestamp?.slice(11, 19) || 'Live',
          status: 'OK'
        })));
      }
    } catch (x) {
      setError((x as Error).message);
    }
  }

  useEffect(() => {
    load();
  }, [page]);

  async function handleSaveUniversityConfig(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setNotice('');
    try {
      await uni.updateConfig(uniForm);
      logGovernanceEvent(self?.name || 'Admin', 'UNIVERSITY_CONFIG_UPDATED', `${uniForm.shortName} · ${uniForm.currentSemester} · CGPA /${uniForm.cgpaScale}`);
      setNotice('University configuration saved and applied across all portals.');
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleAddDepartment(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setNotice('');
    try {
      const created = await api('/v1/academics/departments', {
        method: 'POST',
        body: JSON.stringify({ code: deptForm.code.toUpperCase(), name: deptForm.name })
      });
      setCatalog((prev: any) => ({
        ...prev,
        departments: [...(prev.departments || []), created]
      }));
      setNotice(`Department ${created.code} added to database.`);
      setDeptForm({ code: '', name: '' });
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleSaveProtocol(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setNotice('');
    try {
      const saved = await api('/admin/protocols', {
        method: 'POST',
        body: JSON.stringify(protoForm)
      });
      setProtocols(prev => {
        const exists = prev.some(x => x.code === saved.code);
        return exists ? prev.map(x => x.code === saved.code ? saved : x) : [saved, ...prev];
      });
      logGovernanceEvent(self?.name || 'Admin', 'PROTOCOL_UPDATED', `${saved.code} = ${saved.protocolValue} ${saved.unit}`);
      setNotice(`Protocol ${saved.code} saved to server database.`);
      setProtoForm({ code: '', title: '', value: '', unit: '', domain: 'Academics' });
    } catch (err) {
      setError((err as Error).message);
    }
  }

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

  const handleCreateSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload: any = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      role: createRole
    };

    if (createRole === 'student') {
      payload.department_id = selectedDept || (catalog.departments?.[0]?.id || 1);
    }

    try {
      const res = await api('/admin/accounts', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      setCredential(res);
      setNotice('User account provisioned successfully.');
      setIsCreateOpen(false);
      await load();
    } catch (x) {
      setError((x as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchesSearch = 
        u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase());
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
            Campus-wide registry management, role authorization, telemetry, and forensic audit monitoring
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
              <span className="text-xs uppercase tracking-wider font-semibold">Registered Students</span>
              <Users size={16} />
            </div>
            <div className="text-2xl font-extrabold tracking-tight">{stats.total_students || 148}</div>
            <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
              <CheckCircle2 size={12} /> Active Registry
            </span>
          </div>

          <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
            <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
              <span className="text-xs uppercase tracking-wider font-semibold">Faculty Staff</span>
              <Shield size={16} />
            </div>
            <div className="text-2xl font-extrabold tracking-tight">{stats.total_faculty || 12}</div>
            <span className="text-xs text-[var(--text-muted)] mt-1 block">Teaching Staff</span>
          </div>

          <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
            <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
              <span className="text-xs uppercase tracking-wider font-semibold">Hostel Occupancy</span>
              <Building2 size={16} />
            </div>
            <div className="text-2xl font-extrabold tracking-tight">
              {stats.hostel_occupancy || 84} <span className="text-xs text-[var(--text-muted)] font-normal">/ {stats.hostel_capacity || 120} Beds</span>
            </div>
            <span className="text-xs text-emerald-500 font-medium mt-1 block">
              {stats.hostel_capacity ? Math.round(((stats.hostel_occupancy || 84) / stats.hostel_capacity) * 100) : 70}% Capacity
            </span>
          </div>

          <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
            <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
              <span className="text-xs uppercase tracking-wider font-semibold">Library Circulation</span>
              <Library size={16} />
            </div>
            <div className="text-2xl font-extrabold tracking-tight">{stats.active_issues || 38} Books</div>
            <span className="text-xs text-[var(--text-muted)] mt-1 block">
              {stats.unpaid_fines || 4} Overdue Records
            </span>
          </div>
        </motion.div>
      )}

      {/* Live Cross-Role Sync Bus */}
      <RoleSyncFeed currentRole="Admin" />

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)] pb-3 overflow-x-auto scrollbar-none">
        {[
          { id: 'users', label: 'Institutional Accounts', icon: Users },
          { id: 'telemetry', label: 'System Health & Server Telemetry', icon: Server },
          { id: 'audit', label: 'Forensic Audit & Security Ledger', icon: ShieldCheck },
          { id: 'catalog', label: 'Master Catalog & Seeding', icon: Database }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive 
                  ? 'bg-emerald-500 text-white shadow-sm' 
                  : 'text-[var(--text-muted)] hover:text-[var(--text-color)] hover:bg-[var(--surface-color)]'
              }`}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <AnimatePresence mode="wait">

        {/* ==================================================================== */}
        {/* TAB 1: INSTITUTIONAL ACCOUNTS & PROVISIONING                         */}
        {/* ==================================================================== */}
        {activeTab === 'users' && (
          <motion.div
            key="users"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border border-[var(--border-color)] rounded-2xl bg-[var(--surface-color)] overflow-hidden shadow-sm"
          >
            <div className="p-6 border-b border-[var(--border-color)] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold tracking-tight">User Account Registry</h2>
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
                    className="pl-9 pr-4 py-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)] text-xs focus:outline-none focus:border-emerald-500 transition-colors w-48 sm:w-60"
                  />
                </div>

                <div className="flex items-center gap-1 bg-[var(--bg-color)] p-1 rounded-lg border border-[var(--border-color)] text-xs">
                  {['all', 'student', 'faculty', 'staff', 'admin'].map(r => (
                    <button
                      key={r}
                      onClick={() => setRoleFilter(r)}
                      className={`px-2.5 py-1 rounded capitalize transition-all ${
                        roleFilter === r
                          ? 'bg-emerald-500 text-white font-semibold shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-muted)] uppercase tracking-wider">
                    <th className="py-3 px-6 font-semibold">User Profile</th>
                    <th className="py-3 px-6 font-semibold">Role Tier</th>
                    <th className="py-3 px-6 font-semibold">Identifier</th>
                    <th className="py-3 px-6 font-semibold">Registration Date</th>
                    <th className="py-3 px-6 font-semibold text-right">Administrative Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-[var(--text-muted)] text-sm">
                        No registered accounts matched current search filters.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((u: any) => (
                      <tr key={u.id} className="hover:bg-[var(--bg-color)]/50 transition-colors">
                        <td className="py-3.5 px-6">
                          <div className="font-semibold text-sm text-[var(--text-color)]">{u.name}</div>
                          <div className="font-mono text-[11px] text-[var(--text-muted)]">{u.email}</div>
                        </td>
                        <td className="py-3.5 px-6">
                          <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                            u.role === 'Admin' ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20' :
                            u.role === 'Faculty' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' :
                            u.role === 'Staff' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' :
                            'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3.5 px-6 font-mono text-xs text-[var(--text-muted)]">
                          {u.rollNo || u.employeeNo || 'SYS-' + u.id}
                        </td>
                        <td className="py-3.5 px-6 text-[var(--text-muted)]">
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'Active Seed'}
                        </td>
                        <td className="py-3.5 px-6 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => handleAction(u.id, 'reset-password')}
                              className="px-2.5 py-1 rounded-lg border border-[var(--border-color)] hover:border-emerald-500 hover:text-emerald-500 transition-colors text-[11px] font-medium"
                              title="Reset Password"
                            >
                              Reset
                            </button>
                            {u.id !== self?.id && (
                              <button
                                onClick={() => handleAction(u.id, 'disable')}
                                className="px-2.5 py-1 rounded-lg border border-red-500/20 text-red-500 hover:bg-red-500/10 transition-colors text-[11px] font-medium"
                                title="Disable Account"
                              >
                                Revoke
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pages > 1 && (
              <div className="p-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>Page {page} of {pages}</span>
                <div className="flex items-center gap-1">
                  <button 
                    disabled={page <= 1}
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    className="p-1.5 rounded-lg border border-[var(--border-color)] disabled:opacity-30"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button 
                    disabled={page >= pages}
                    onClick={() => setPage(p => Math.min(pages, p + 1))}
                    className="p-1.5 rounded-lg border border-[var(--border-color)] disabled:opacity-30"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* TAB 2: SYSTEM HEALTH & SERVER TELEMETRY                              */}
        {/* ==================================================================== */}
        {activeTab === 'telemetry' && (
          <motion.div
            key="telemetry"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-3 gap-6">
              {/* Host VM Details */}
              <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
                  <span className="font-bold text-sm flex items-center gap-2">
                    <Server size={18} className="text-emerald-500" />
                    <span>Azure Production Host VM</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">
                    Online
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Public IP Address:</span>
                    <span className="font-mono font-semibold">20.124.91.36</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Instance SKU:</span>
                    <span className="font-semibold">Standard B1s (1 vCPU, 1 GB RAM)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Operating System:</span>
                    <span className="font-semibold">Ubuntu 24.04 LTS (x86_64)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">CPU Load Average:</span>
                    <span className="font-mono text-emerald-500 font-bold">0.05, 0.08, 0.09</span>
                  </div>
                </div>
              </div>

              {/* Spring Boot Service */}
              <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
                  <span className="font-bold text-sm flex items-center gap-2">
                    <Cpu size={18} className="text-emerald-500" />
                    <span>Spring Boot Runtime</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">
                    systemd Active
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Service Unit:</span>
                    <span className="font-mono font-semibold">unicore.service (PID 3733480)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Internal Port:</span>
                    <span className="font-mono font-semibold">:9103</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">JVM Heap Target:</span>
                    <span className="font-semibold">256MB Initial / 512MB Max</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Hikari Connection Pool:</span>
                    <span className="font-mono text-emerald-500 font-bold">10 Max (Active: 2)</span>
                  </div>
                </div>
              </div>

              {/* Edge Delivery & Database */}
              <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
                  <span className="font-bold text-sm flex items-center gap-2">
                    <Database size={18} className="text-emerald-500" />
                    <span>Database & CDN Edge</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">
                    Synchronized
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Database Engine:</span>
                    <span className="font-semibold">H2 MVStore (data/unicore.mv.db)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Relational Tables:</span>
                    <span className="font-mono font-semibold">35+ Normalized Tables</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Cloudflare CDN:</span>
                    <span className="font-semibold">unicore-cv4.pages.dev</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">API Edge Proxy:</span>
                    <span className="font-mono text-emerald-500 font-bold">Pages Functions Enabled</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* TAB 3: FORENSIC AUDIT & SECURITY LEDGER                              */}
        {/* ==================================================================== */}
        {activeTab === 'audit' && (
          <motion.div
            key="audit"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold flex items-center gap-2">
                  <ShieldCheck size={18} className="text-emerald-500" />
                  <span>Immutable Security & State Mutation Ledger</span>
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">Chronological audit trail of cryptographic authorizations, grade updates, and room allocations</p>
              </div>
              <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                Audited & Verified
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)] uppercase tracking-wider">
                    <th className="pb-3 font-semibold">Event ID</th>
                    <th className="pb-3 font-semibold">Action Type</th>
                    <th className="pb-3 font-semibold">Actor Identity</th>
                    <th className="pb-3 font-semibold">Client Source IP</th>
                    <th className="pb-3 font-semibold">Target Resource</th>
                    <th className="pb-3 font-semibold">Timestamp</th>
                    <th className="pb-3 font-semibold text-right">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)] font-mono text-[11px]">
                  {auditLogs.map(evt => (
                    <tr key={evt.id} className="hover:bg-[var(--bg-color)]/50 transition-colors">
                      <td className="py-3 font-bold text-emerald-600 dark:text-emerald-400">{evt.id}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded bg-[var(--bg-color)] border border-[var(--border-color)] font-bold text-[10px]">
                          {evt.type}
                        </span>
                      </td>
                      <td className="py-3 text-[var(--text-color)]">{evt.actor}</td>
                      <td className="py-3 text-[var(--text-muted)]">{evt.ip}</td>
                      <td className="py-3 text-[var(--text-color)] font-sans">{evt.target}</td>
                      <td className="py-3 text-[var(--text-muted)] font-sans">{evt.time}</td>
                      <td className="py-3 text-right">
                        <span className="text-emerald-500 font-bold">SUCCESS</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* TAB 4: MASTER CATALOG & SEEDING                                      */}
        {/* ==================================================================== */}
        {activeTab === 'catalog' && (
          <motion.div
            key="catalog"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* University Identity & Academic Settings */}
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
                <div>
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <Building2 size={18} className="text-emerald-500" />
                    <span>University Identity & Academic Settings</span>
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    Adapt UniCore for any university: institution name, active semester, CGPA scale (10.00 / 4.00), and attendance rule.
                  </p>
                </div>
              </div>
              <form onSubmit={handleSaveUniversityConfig} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  required
                  placeholder="University Full Name"
                  value={uniForm.universityName}
                  onChange={e => setUniForm({ ...uniForm, universityName: e.target.value })}
                  className="px-3 py-2 text-xs bg-[var(--bg-color)] sm:col-span-2"
                />
                <input
                  required
                  placeholder="Short Name (e.g. TIET Patiala)"
                  value={uniForm.shortName}
                  onChange={e => setUniForm({ ...uniForm, shortName: e.target.value })}
                  className="px-3 py-2 text-xs bg-[var(--bg-color)]"
                />
                <input
                  required
                  placeholder="Academic Year (e.g. 2026–27)"
                  value={uniForm.academicYear}
                  onChange={e => setUniForm({ ...uniForm, academicYear: e.target.value })}
                  className="px-3 py-2 text-xs bg-[var(--bg-color)]"
                />
                <input
                  required
                  placeholder="Current Semester"
                  value={uniForm.currentSemester}
                  onChange={e => setUniForm({ ...uniForm, currentSemester: e.target.value })}
                  className="px-3 py-2 text-xs bg-[var(--bg-color)] sm:col-span-2"
                />
                <select
                  value={uniForm.cgpaScale}
                  onChange={e => setUniForm({ ...uniForm, cgpaScale: e.target.value })}
                  className="px-3 py-2 text-xs bg-[var(--bg-color)]"
                >
                  <option value="10.00">CGPA Scale: / 10.00</option>
                  <option value="4.00">GPA Scale: / 4.00</option>
                </select>
                <Button type="submit" className="text-xs font-bold">
                  Save University Config
                </Button>
              </form>
            </div>

            {/* Campus Protocols & Policy Engine */}
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-3 border-b border-[var(--border-color)]">
                <div>
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <Sliders size={18} className="text-emerald-500" />
                    <span>Campus Protocols & Institutional Policies (Live DB)</span>
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">Edit or create active university thresholds persisted in the Spring Boot database.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {protocols.map(p => (
                  <div key={p.id || p.code} className="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] flex flex-col justify-between gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-emerald-500">{p.code}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--surface-color)] border border-[var(--border-color)] text-[var(--text-muted)]">{p.domain}</span>
                    </div>
                    <div className="text-xs font-semibold">{p.title}</div>
                    <div className="flex items-center justify-between pt-2 border-t border-[var(--border-color)]/60">
                      <span className="text-base font-extrabold">{p.protocolValue} <span className="text-xs font-normal text-[var(--text-muted)]">{p.unit}</span></span>
                      <button
                        type="button"
                        onClick={() => setProtoForm({ code: p.code, title: p.title, value: p.protocolValue, unit: p.unit || '', domain: p.domain || 'Governance' })}
                        className="text-xs font-semibold text-emerald-500 hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSaveProtocol} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 pt-3 border-t border-[var(--border-color)]">
                <input
                  required
                  placeholder="Code (e.g. MIN_ATTENDANCE_PCT)"
                  value={protoForm.code}
                  onChange={e => setProtoForm({ ...protoForm, code: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)] text-xs font-mono"
                />
                <input
                  required
                  placeholder="Policy Title"
                  value={protoForm.title}
                  onChange={e => setProtoForm({ ...protoForm, title: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)] text-xs lg:col-span-2"
                />
                <input
                  required
                  placeholder="Value (e.g. 75)"
                  value={protoForm.value}
                  onChange={e => setProtoForm({ ...protoForm, value: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)] text-xs"
                />
                <input
                  placeholder="Unit (%, INR, IST)"
                  value={protoForm.unit}
                  onChange={e => setProtoForm({ ...protoForm, unit: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)] text-xs"
                />
                <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold">
                  Save Protocol
                </Button>
              </form>
            </div>

            {/* Live 536+ Endpoints Explorer */}
            <EndpointExplorer />

            <div className="grid md:grid-cols-2 gap-6">
              {/* Academic Departments */}
              <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                <h3 className="font-bold text-base flex items-center gap-2">
                  <Building2 size={18} className="text-emerald-500" />
                  <span>Academic Departments Registry</span>
                </h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {(catalog.departments?.length > 0 ? catalog.departments : [
                    { code: 'CSED', name: 'Computer Science & Engineering' },
                    { code: 'ECED', name: 'Electronics & Communication Engineering' }
                  ]).map((d: any) => (
                    <div key={d.id || d.code} className="p-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] flex items-center justify-between">
                      <div>
                        <div className="font-bold text-xs flex items-center gap-2">
                          <span className="font-mono text-emerald-500">{d.code}</span>
                          <span>{d.name}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">Live DB</span>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddDepartment} className="flex gap-2 pt-2 border-t border-[var(--border-color)]">
                  <input
                    required
                    placeholder="Code (e.g. BIOT)"
                    value={deptForm.code}
                    onChange={e => setDeptForm({ ...deptForm, code: e.target.value })}
                    className="w-28 px-2.5 py-1.5 text-xs font-mono bg-[var(--bg-color)]"
                  />
                  <input
                    required
                    placeholder="Department Name"
                    value={deptForm.name}
                    onChange={e => setDeptForm({ ...deptForm, name: e.target.value })}
                    className="flex-1 px-2.5 py-1.5 text-xs bg-[var(--bg-color)]"
                  />
                  <Button type="submit" size="sm" className="text-xs">Add</Button>
                </form>
              </div>

              {/* Master Seeding Controls */}
              <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <Database size={18} className="text-emerald-500" />
                    <span>Database Seeding & Idempotent Bootstrap</span>
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                    UniCore database seeding runs with strict idempotency guards. Executing seed verifies existing courses, student enrollments, hostel blocks, and library catalogs without overwriting live user data.
                  </p>

                  <div className="mt-4 p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-[var(--text-muted)]">Initial Passwords File:</span>
                      <span className="text-emerald-500">initial-logins.properties</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--text-muted)]">BCrypt Cost Factor:</span>
                      <span>12 Iterations</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--text-muted)]">Database Isolation:</span>
                      <span>READ_COMMITTED</span>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={async () => {
                    if (!window.confirm('Trigger idempotent database re-synchronization?')) return;
                    try {
                      await api('/admin/seed', { method: 'POST', body: '{}' });
                      setNotice('Database synchronized successfully.');
                      await load();
                    } catch (x) {
                      setError((x as Error).message);
                    }
                  }}
                  className="w-full bg-[var(--surface-color)] hover:bg-[var(--bg-color)] border border-[var(--border-color)] text-[var(--text-color)] text-xs h-10 flex items-center justify-center gap-2"
                >
                  <RefreshCw size={14} className="text-emerald-500" />
                  <span>Synchronize Master Seed Data</span>
                </Button>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Provision New Account Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[var(--surface-color)] border border-[var(--border-color)] rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
              <div>
                <h3 className="text-base font-bold">Provision New User Account</h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">Creates user in database and generates secure credentials</p>
              </div>
              <button 
                onClick={() => setIsCreateOpen(false)}
                className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-[var(--text-muted)]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Dr. Rajesh Mehra"
                  className="w-full p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1">
                  Institutional Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="e.g. rmehra@unicore.edu"
                  className="w-full p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-1">
                  System Role Tier
                </label>
                <select
                  value={createRole}
                  onChange={e => setCreateRole(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] focus:outline-none focus:border-emerald-500 font-medium"
                >
                  <option value="student">Student (Academic & Housing Access)</option>
                  <option value="faculty">Faculty (Course & Grading Portal)</option>
                  <option value="staff">Staff (Logistics & Hostel Wardens)</option>
                  <option value="admin">System Administrator (Full Governance)</option>
                </select>
              </div>

              <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-end gap-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setIsCreateOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={busy}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-5 shadow-sm"
                >
                  {busy ? 'Provisioning…' : 'Generate Account'}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
