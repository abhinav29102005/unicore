import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, GraduationCap, Building2, 
  Library, ArrowRight, CheckCircle2, Cpu, 
  Activity, Sun, Moon
} from 'lucide-react';
import Logo from '../components/common/Logo';
import { Button } from '../components/ui/Button';

export default function Landing() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'student' | 'faculty' | 'staff' | 'admin'>('student');
  const [isDark, setIsDark] = useState(() => document.body.classList.contains('dark'));

  const toggleTheme = () => {
    document.body.classList.toggle('dark');
    setIsDark(!isDark);
  };

  const previewTabs = {
    student: {
      title: 'Student Academic Portal',
      subtitle: 'Real-time grade auditing, course registrations, and biometric attendance.',
      metrics: [
        { label: 'Cumulative CGPA', value: '8.84 / 10.00', status: 'Dean\'s Honor List' },
        { label: 'Semester Attendance', value: '92.4%', status: 'Compliant (>75%)' },
        { label: 'Completed Credits', value: '88 / 120', status: 'On Track' },
        { label: 'Hostel Residency', value: 'Block B · Rm 304', status: 'Allocated' }
      ],
      sampleFeed: [
        { title: 'Operating Systems (CSED302)', desc: 'Lab Submission graded: 98/100', time: '12m ago' },
        { title: 'Library Clearance', desc: 'Distributed Systems 4th Ed returned on time', time: '2h ago' },
        { title: 'Spring 2026 Registration', desc: 'Enrolled in 5 core offerings + 1 elective', time: '1d ago' }
      ]
    },
    faculty: {
      title: 'Faculty Course Suite',
      subtitle: 'Roster evaluation, attendance reconciliation, and syllabus distribution.',
      metrics: [
        { label: 'Teaching Sections', value: '3 Offerings', status: 'Fall 2026' },
        { label: 'Total Enrolled', value: '184 Students', status: 'Capacity 96%' },
        { label: 'Attendance Logged', value: '42 Lectures', status: '100% Up to Date' },
        { label: 'Pending Grades', value: '0 Submissions', status: 'All Verified' }
      ],
      sampleFeed: [
        { title: 'Software Engineering (UCS503)', desc: 'Lecture attendance synced to student portals', time: '25m ago' },
        { title: 'Department Meeting', desc: 'Curriculum revision review with Dean of Academics', time: '4h ago' },
        { title: 'Attendance Audit', desc: 'Flagged 3 students below 75% threshold warning', time: 'Yesterday' }
      ]
    },
    staff: {
      title: 'Staff Operations & Logistics Desk',
      subtitle: 'Hostel bed grids, library circulation, mess rebates, and warden gate pass approvals.',
      metrics: [
        { label: 'Hostel Occupancy', value: '84 / 120 Beds', status: 'Block A–C Live' },
        { label: 'Library Circulation', value: '38 Active Loans', status: 'Fine Guard Active' },
        { label: 'Mess Rebate Queue', value: '4 Requests', status: 'Ready for Review' },
        { label: 'Out-Pass Queue', value: '2 Pending', status: 'Synced to Student' }
      ],
      sampleFeed: [
        { title: 'Out-Pass Review (GP-2026-104)', desc: 'Received live request from Student portal for Chandigarh visit', time: '4m ago' },
        { title: 'Hostel Bed Allotment', desc: 'Allocated Block B Room 304 and synced residency profile', time: '35m ago' },
        { title: 'Mess Rebate Approved', desc: 'Cleared 6-day hackathon rebate for 1024030440', time: '2h ago' }
      ]
    },
    admin: {
      title: 'Administrative Control Center',
      subtitle: 'Enterprise RBAC, credential provisioning, and live cluster observability.',
      metrics: [
        { label: 'Total Active Users', value: '18 Accounts', status: 'Verified RBAC' },
        { label: 'Database Health', value: 'H2 / Dual Dialect', status: 'Optimal' },
        { label: 'API P99 Latency', value: '< 6.8 ms', status: 'High Throughput' },
        { label: 'CSRF & Session Gate', value: 'Strict SameSite', status: 'Enforced' }
      ],
      sampleFeed: [
        { title: 'Account Provisioned', desc: 'New faculty member attached to Computer Science', time: '8m ago' },
        { title: 'Session Revocation', desc: 'Rotated secret keys and enforced global logout for audit', time: '1h ago' },
        { title: 'Automated DB Seed', desc: 'Sample dataset synchronized with full academic tables', time: '3h ago' }
      ]
    }
  };

  const featureCards = [
    {
      icon: GraduationCap,
      title: 'Comprehensive Academic Lifecycle',
      description: 'End-to-end management from entrance roll generation to automated transcript compilation and degree audit algorithms.'
    },
    {
      icon: Activity,
      title: 'Strict Attendance Enforcement',
      description: 'Per-course lecture tracking with automated compliance calculators and institutional 75% eligibility warning systems.'
    },
    {
      icon: Building2,
      title: 'Hostel & Facility Allocation',
      description: 'Granular room, block, and bed inventory state management preventing double-booking and tracking occupancy in real time.'
    },
    {
      icon: Library,
      title: 'Digital Library & Circulation',
      description: 'Barcode loan tracking, automated overdue fine calculation, and account holds resolved instantly via registrar sync.'
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Security Architecture',
      description: 'Spring Security 6 with session hijacking resistance, strict CSRF token validation, and hardened password encryption.'
    },
    {
      icon: Cpu,
      title: 'High-Concurrency Core Engine',
      description: 'Optimized JPA repositories with database dialect versatility supporting in-memory dev instances and PostgreSQL production.'
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] flex flex-col selection:bg-emerald-500/20 selection:text-emerald-400">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 h-20 border-b border-[var(--border-color)] bg-[var(--surface-color)]/80 backdrop-blur-xl px-6 lg:px-12 flex items-center justify-between transition-colors">
        <Link to="/" className="flex items-center gap-2 group">
          <Logo size="lg" />
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2.5 rounded-lg border border-[var(--border-color)] hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isDark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-600" />}
          </button>
          <Link to="/docs" className="hidden sm:inline-block">
            <Button variant="ghost" className="text-sm font-medium">Docs & Architecture</Button>
          </Link>
          <Link to="/sign">
            <Button variant="outline" className="text-sm font-medium border-emerald-500/30 hover:border-emerald-500/60">
              Sign In
            </Button>
          </Link>
          <Link to="/sign">
            <Button className="text-sm font-medium bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20">
              Launch Portal
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-20 pb-28 px-6 lg:px-12 max-w-7xl mx-auto">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/10 to-teal-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

          <div className="text-center max-w-4xl mx-auto">
            {/* System Status Banner */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide uppercase mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              UniCore v2.4 Platform · High-Concurrency Academic Core
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6"
            >
              Unified Architecture for{' '}
              <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500 bg-clip-text text-transparent">
                Campus Excellence
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
            >
              A robust, enterprise-grade campus operations operating system. Orchestrating student academics, attendance tracking, faculty rosters, hostel logistics, and library management in a unified interface.
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Button 
                size="lg" 
                onClick={() => navigate('/sign')}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-8 h-12 shadow-xl shadow-emerald-600/25 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Sign In to Portal
                <ArrowRight size={18} />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => navigate('/docs')}
                className="font-medium px-8 h-12 border-[var(--border-color)] hover:bg-gray-100 dark:hover:bg-slate-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Architecture & Documentation
              </Button>
            </motion.div>
          </div>

          {/* Interactive Live Preview Component */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-20 border border-[var(--border-color)] rounded-2xl bg-[var(--surface-color)] shadow-2xl overflow-hidden"
          >
            {/* Top Toolbar */}
            <div className="border-b border-[var(--border-color)] bg-gray-50/50 dark:bg-slate-900/50 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                <span className="ml-3 text-xs font-mono text-[var(--text-muted)]">unicore://campus.live.session</span>
              </div>
              <div className="flex items-center gap-1.5 bg-gray-200/60 dark:bg-slate-800 p-1 rounded-xl overflow-x-auto">
                {(['student', 'faculty', 'staff', 'admin'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                      activeTab === tab
                        ? 'bg-[var(--surface-color)] text-emerald-500 shadow-sm font-semibold'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                    }`}
                  >
                    {tab} View
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content Display */}
            <div className="p-6 lg:p-10">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-8"
                >
                  <div>
                    <h3 className="text-2xl font-bold">{previewTabs[activeTab].title}</h3>
                    <p className="text-sm text-[var(--text-muted)] mt-1">{previewTabs[activeTab].subtitle}</p>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {previewTabs[activeTab].metrics.map((m, idx) => (
                      <div 
                        key={idx}
                        className="p-5 rounded-xl border border-[var(--border-color)] bg-gray-50/40 dark:bg-slate-900/30 hover:border-emerald-500/30 transition-colors"
                      >
                        <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-medium block mb-2">{m.label}</span>
                        <div className="text-xl lg:text-2xl font-bold tracking-tight">{m.value}</div>
                        <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-2 inline-flex items-center gap-1">
                          <CheckCircle2 size={12} />
                          {m.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Live Activity Stream */}
                  <div className="border border-[var(--border-color)] rounded-xl p-6 bg-gray-50/30 dark:bg-slate-900/20">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">Recent Academic Events</h4>
                    <div className="space-y-3">
                      {previewTabs[activeTab].sampleFeed.map((item, idx) => (
                        <div key={idx} className="flex items-start justify-between gap-4 pb-3 border-b border-[var(--border-color)] last:border-none last:pb-0">
                          <div>
                            <div className="text-sm font-semibold">{item.title}</div>
                            <div className="text-xs text-[var(--text-muted)] mt-0.5">{item.desc}</div>
                          </div>
                          <span className="text-xs font-mono text-[var(--text-muted)] shrink-0">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </section>

        {/* Cross-Role Synchronization Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
          <div className="p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">Unified Campus Sync Bus</span>
                <h2 className="text-2xl lg:text-3xl font-bold tracking-tight mt-1">Four Specialized Roles, One Synchronized Core</h2>
              </div>
              <Button onClick={() => navigate('/sign')} className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold px-5 h-10 shrink-0">
                Test Live Role Sync <ArrowRight size={14} className="ml-1.5" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  role: 'Student',
                  color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
                  flow: 'Submits Gate Passes & Mess Rebates; views live attendance & hostel room.',
                  sync: 'Syncs with Staff & Faculty'
                },
                {
                  role: 'Faculty',
                  color: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
                  flow: 'Logs lecture attendance, syllabus progress, and student advising alerts.',
                  sync: 'Updates Student Meters & Admin Audit'
                },
                {
                  role: 'Staff',
                  color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
                  flow: 'Approves Gate Passes & Mess Rebates; manages Hostel beds & Library fines.',
                  sync: 'Clears Student Holds & Logs Audit'
                },
                {
                  role: 'Admin',
                  color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
                  flow: 'Provisions accounts, monitors VM telemetry, and audits all cross-role events.',
                  sync: 'Observes All Campus Roles'
                }
              ].map(item => (
                <div key={item.role} className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] flex flex-col justify-between gap-3">
                  <div>
                    <span className={`inline-block px-2.5 py-0.5 rounded-md border text-xs font-bold mb-3 ${item.color}`}>
                      {item.role}
                    </span>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">{item.flow}</p>
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 pt-2 border-t border-[var(--border-color)]/60">
                    {item.sync}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <section className="py-24 border-t border-[var(--border-color)] bg-gray-50/40 dark:bg-slate-900/20 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-3">Architectural Modules</h2>
              <p className="text-3xl lg:text-4xl font-extrabold tracking-tight">Engineered for Complete Campus Operations</p>
              <p className="text-sm text-[var(--text-muted)] mt-4">Modular, resilient subsystem design with zero data fragmentation.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featureCards.map((feat, index) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm hover:shadow-md hover:border-emerald-500/40 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-6">
                        <Icon size={24} />
                      </div>
                      <h3 className="text-lg font-bold mb-2">{feat.title}</h3>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">{feat.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Engineering Performance Highlights */}
        <section className="py-20 px-6 lg:px-12 border-t border-[var(--border-color)]">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-emerald-500 mb-1">&lt; 8 ms</div>
              <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">P99 Query Response</div>
            </div>
            <div>
              <div className="text-4xl font-black text-emerald-500 mb-1">10,000+</div>
              <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">Concurrent Students</div>
            </div>
            <div>
              <div className="text-4xl font-black text-emerald-500 mb-1">100%</div>
              <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">Automated Test Pass</div>
            </div>
            <div>
              <div className="text-4xl font-black text-emerald-500 mb-1">0%</div>
              <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">Session Compromise Rate</div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-color)] bg-[var(--surface-color)] py-12 px-6 lg:px-12 text-sm text-[var(--text-muted)]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="text-xs font-mono">UniCore · High-Concurrency Campus OS</span>
          </div>
          <div className="flex items-center gap-6 text-xs">
            <Link to="/docs" className="hover:text-[var(--text-color)] transition-colors">Technical Docs</Link>
            <Link to="/sign" className="hover:text-[var(--text-color)] transition-colors">Portal Login</Link>
            <span className="text-[var(--text-muted)]">Spring Boot 3.4 · React 19 · PostgreSQL / H2</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
