import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Library, CheckCircle2, Clock, 
  AlertCircle, Activity, Users, Utensils, 
  FileText, Search, Plus, Filter, ArrowRight,
  Shield, Check, X, Calendar, MapPin, Bed,
  Coffee, AlertTriangle, Key, ExternalLink, RefreshCw
} from 'lucide-react';
import { api } from '../../lib/api';
import { useCampusSyncStore } from '../../store/campusSyncStore';
import { RoleSyncFeed } from '../../components/common/RoleSyncFeed';
import { Button } from '../../components/ui/Button';

export default function StaffDashboard() {
  const {
    gatePasses: syncedPasses,
    messRebates: syncedRebates,
    reviewGatePass,
    reviewMessRebate
  } = useCampusSyncStore();
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'hostel' | 'library' | 'dining' | 'passes'>('hostel');

  // Hostel Tab States
  const [selectedBlock, setSelectedBlock] = useState('Block A');
  const [hostelSearch, setHostelSearch] = useState('');
  const [hostelFilter, setHostelFilter] = useState<'all' | 'vacant' | 'occupied'>('all');

  // Library Tab States
  const [librarySearch, setLibrarySearch] = useState('');
  const [libraryLoanFilter, setLibraryLoanFilter] = useState<'all' | 'active' | 'overdue'>('all');

  // Gate Passes State (interactive mock list that can be approved/rejected)
  const [gatePasses, setGatePasses] = useState([
    { id: 'GP-1092', student: 'Abhinav Kumar Singh', roll: '102203001', hostel: 'Block A · Rm 204', reason: 'Weekend Home Visit', destination: 'Delhi NCR', outDate: '2026-11-30 18:00', returnDate: '2026-12-02 20:00', status: 'Pending' },
    { id: 'GP-1093', student: 'Rohan Sharma', roll: '102203045', hostel: 'Block B · Rm 102', reason: 'Hackathon Participation', destination: 'IIT Delhi', outDate: '2026-12-01 08:00', returnDate: '2026-12-03 22:00', status: 'Pending' },
    { id: 'GP-1094', student: 'Ananya Verma', roll: '102203112', hostel: 'Block C · Rm 315', reason: 'Medical Checkup', destination: 'Patiala Civil Hospital', outDate: '2026-11-30 14:00', returnDate: '2026-11-30 19:00', status: 'Approved' }
  ]);

  // Mess Rebates State
  const [messRebates, setMessRebates] = useState([
    { id: 'REB-441', student: 'Siddharth Rao', roll: '102203088', days: 5, startDate: '2026-11-20', endDate: '2026-11-25', refundAmount: '₹ 875', status: 'Pending' },
    { id: 'REB-442', student: 'Meera Nair', roll: '102203154', days: 4, startDate: '2026-11-22', endDate: '2026-11-26', refundAmount: '₹ 700', status: 'Pending' },
    { id: 'REB-443', student: 'Karan Patel', roll: '102203021', days: 7, startDate: '2026-11-15', endDate: '2026-11-22', refundAmount: '₹ 1,225', status: 'Approved' }
  ]);

  // Library Loans State
  const [loanRecords, setLoanRecords] = useState([
    { id: 'LN-8812', title: 'Database System Concepts (7th Ed)', accession: 'ACC-09214', borrower: 'Abhinav Kumar Singh', roll: '102203001', issueDate: '2026-11-15', dueDate: '2026-11-29', status: 'OVERDUE', fine: '₹ 20' },
    { id: 'LN-8813', title: 'Operating Systems: Three Easy Pieces', accession: 'ACC-04512', borrower: 'Dr. Kumar (Faculty)', roll: 'FAC-1001', issueDate: '2026-11-10', dueDate: '2026-12-10', status: 'ACTIVE', fine: '₹ 0' },
    { id: 'LN-8814', title: 'Introduction to Algorithms (CLRS)', accession: 'ACC-01198', borrower: 'Pooja Iyer', roll: '102203099', issueDate: '2026-11-24', dueDate: '2026-12-08', status: 'ACTIVE', fine: '₹ 0' },
    { id: 'LN-8815', title: 'Clean Architecture in Java', accession: 'ACC-06641', borrower: 'Aman Deep', roll: '102203033', issueDate: '2026-11-01', dueDate: '2026-11-15', status: 'OVERDUE', fine: '₹ 150' }
  ]);

  // Hostel Rooms Sample Grid
  const hostelRooms = useMemo(() => [
    { room: '101', floor: '1st Floor', beds: [{ id: 'B1', occupied: true, student: 'Abhinav K. (102203001)' }, { id: 'B2', occupied: true, student: 'Rohan V. (102203042)' }] },
    { room: '102', floor: '1st Floor', beds: [{ id: 'B1', occupied: true, student: 'Manan K. (102203005)' }, { id: 'B2', occupied: false, student: null }] },
    { room: '103', floor: '1st Floor', beds: [{ id: 'B1', occupied: false, student: null }, { id: 'B2', occupied: false, student: null }] },
    { room: '201', floor: '2nd Floor', beds: [{ id: 'B1', occupied: true, student: 'Sahil S. (102203091)' }, { id: 'B2', occupied: true, student: 'Vikram P. (102203104)' }] },
    { room: '202', floor: '2nd Floor', beds: [{ id: 'B1', occupied: true, student: 'Aditya M. (102203019)' }, { id: 'B2', occupied: false, student: null }] },
    { room: '203', floor: '2nd Floor', beds: [{ id: 'B1', occupied: false, student: null }, { id: 'B2', occupied: false, student: null }] },
    { room: '301', floor: '3rd Floor', beds: [{ id: 'B1', occupied: true, student: 'Ankit R. (102203012)' }, { id: 'B2', occupied: true, student: 'Deepak N. (102203080)' }] },
    { room: '302', floor: '3rd Floor', beds: [{ id: 'B1', occupied: true, student: 'Tarun G. (102203049)' }, { id: 'B2', occupied: false, student: null }] },
  ], []);

  useEffect(() => {
    api('/staff/dashboard')
      .then(setData)
      .catch(x => setError(x.message));

    api('/staff/gate-passes')
      .then((list: any[]) => {
        if (Array.isArray(list) && list.length > 0) {
          setGatePasses(list.map(g => ({
            id: g.id,
            student: g.studentName || g.studentNo,
            roll: g.studentNo || '',
            hostel: 'Campus Hostel',
            reason: g.reason || '',
            destination: g.destination || '',
            outDate: g.outDate || '',
            returnDate: g.inDate || '',
            status: g.status || 'Pending'
          })));
        }
      })
      .catch(() => {});

    api('/staff/mess-rebates')
      .then((list: any[]) => {
        if (Array.isArray(list) && list.length > 0) {
          setMessRebates(list.map(m => ({
            id: m.id,
            student: m.studentName || m.studentNo,
            roll: m.studentNo || '',
            dates: `${m.fromDate} to ${m.toDate}`,
            days: m.days || 5,
            reason: m.reason || '',
            amount: `₹${(m.days || 5) * 140}`,
            status: m.status || 'Pending'
          })));
        }
      })
      .catch(() => {});
  }, []);

  const handleGatePassAction = (id: string, action: 'Approved' | 'Rejected') => {
    setGatePasses(prev => prev.map(p => p.id === id ? { ...p, status: action } : p));
    reviewGatePass(id, action, 'Operations Officer (Warden)');
    api(`/staff/gate-passes/${encodeURIComponent(id)}/review`, {
      method: 'POST',
      body: JSON.stringify({ status: action })
    }).catch(() => {});
  };

  const handleRebateAction = (id: string, action: 'Approved' | 'Rejected') => {
    setMessRebates(prev => prev.map(r => r.id === id ? { ...r, status: action } : r));
    reviewMessRebate(id, action, 'Operations Officer (Mess)');
    api(`/staff/mess-rebates/${encodeURIComponent(id)}/review`, {
      method: 'POST',
      body: JSON.stringify({ status: action })
    }).catch(() => {});
  };

  if (error) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="p-5 rounded-2xl border border-red-500/20 bg-red-500/10 text-red-500 flex items-start gap-3">
          <AlertCircle size={20} className="shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-sm">Operations Portal Error</h3>
            <p className="text-xs mt-1 text-red-400">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const totalBooks = Number(data?.totalBooks ?? 0);
  const activeLoans = Number(data?.activeLoans ?? 0);
  const hostelBeds = Number(data?.hostelBeds ?? 0);
  const allocatedBeds = Number(data?.allocatedBeds ?? 0);
  const hostelAvailable = Math.max(0, hostelBeds - allocatedBeds);
  const hostelOccupancyPct = hostelBeds > 0 ? Math.round((allocatedBeds / hostelBeds) * 100) : 0;
  const booksAvailable = Math.max(0, totalBooks - activeLoans);

  return (
    <div className="space-y-8 max-w-6xl mx-auto selection:bg-emerald-500/20 selection:text-emerald-400">
      
      {/* Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm relative overflow-hidden"
      >
        <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-l from-emerald-500/5 to-transparent pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">Campus Operations & Logistics Desk</h1>
              <span className="px-2.5 py-0.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-xs">
                Operations Officer
              </span>
            </div>
            <p className="text-sm text-[var(--text-muted)] mt-1.5">
              Hostel allocations, library circulation, dining schedules, and student out-pass approvals
            </p>
          </div>

          <div className="flex items-center gap-4 bg-[var(--bg-color)] p-4 rounded-xl border border-[var(--border-color)]">
            <Activity className="text-emerald-500 shrink-0" size={28} />
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold block">Campus Gate & Shifts</span>
              <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Active Shift · Wardens On Duty
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* KPI Stats Strip */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Hostel Vacancies</span>
            <Building2 size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight text-emerald-500">{hostelAvailable} Beds</div>
          <span className="text-xs text-[var(--text-muted)] mt-1 block">
            {allocatedBeds} occupied ({hostelOccupancyPct}%)
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Circulating Books</span>
            <Library size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{activeLoans} Loans</div>
          <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <CheckCircle2 size={12} /> {booksAvailable} on shelf
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Pending Gate Passes</span>
            <Clock size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight text-amber-500">
            {gatePasses.filter(g => g.status === 'Pending').length} Pending
          </div>
          <span className="text-xs text-[var(--text-muted)] mt-1 block">Awaiting warden review</span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Active Dining Window</span>
            <Utensils size={16} />
          </div>
          <div className="text-base font-extrabold tracking-tight text-blue-500">Dinner Service</div>
          <span className="text-xs text-[var(--text-muted)] mt-1 block">19:30 – 22:00 IST</span>
        </div>
      </motion.div>

      {/* Live Cross-Role Sync Bus */}
      <RoleSyncFeed currentRole="Staff" />

      {/* Domain Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)] pb-3 overflow-x-auto scrollbar-none">
        {[
          { id: 'hostel', label: 'Hostel & Bed Allotment', icon: Building2 },
          { id: 'library', label: 'Library Circulation Desk', icon: Library },
          { id: 'dining', label: 'Mess & Dining Operations', icon: Utensils },
          { id: 'passes', label: 'Student Gate Passes & Out-Passes', icon: FileText }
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
        {/* TAB 1: HOSTEL & BED ALLOTMENT                                       */}
        {/* ==================================================================== */}
        {activeTab === 'hostel' && (
          <motion.div
            key="hostel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Block Selector & Filters */}
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[var(--text-muted)]">Select Hostel Block:</span>
                {['Block A (Senior Boys)', 'Block B (Junior Boys)', 'Block C (Girls Wing)'].map(block => (
                  <button
                    key={block}
                    onClick={() => setSelectedBlock(block.split(' ')[0] + ' ' + block.split(' ')[1])}
                    className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-all ${
                      selectedBlock === (block.split(' ')[0] + ' ' + block.split(' ')[1])
                        ? 'bg-emerald-500 text-white'
                        : 'bg-[var(--bg-color)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-color)]'
                    }`}
                  >
                    {block}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="flex items-center bg-[var(--bg-color)] px-3 py-1.5 rounded-xl border border-[var(--border-color)] text-xs">
                  <Filter size={14} className="text-[var(--text-muted)] mr-2" />
                  <select 
                    value={hostelFilter}
                    onChange={e => setHostelFilter(e.target.value as any)}
                    className="bg-transparent outline-none cursor-pointer text-[var(--text-color)]"
                  >
                    <option value="all">All Beds</option>
                    <option value="vacant">Vacant Beds Only</option>
                    <option value="occupied">Occupied Beds</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Room & Bed Interactive Floor Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold flex items-center gap-2">
                  <Bed size={18} className="text-emerald-500" />
                  <span>{selectedBlock} Room & Bed Allocation Grid</span>
                </h3>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-emerald-500" /> Allocated
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-gray-200 dark:bg-slate-700 border border-[var(--border-color)]" /> Vacant Slot
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {hostelRooms.map(rm => {
                  const hasVacant = rm.beds.some(b => !b.occupied);
                  const hasOccupied = rm.beds.some(b => b.occupied);
                  if (hostelFilter === 'vacant' && !hasVacant) return null;
                  if (hostelFilter === 'occupied' && !hasOccupied) return null;

                  return (
                    <div 
                      key={rm.room}
                      className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-3"
                    >
                      <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)]">
                        <div>
                          <span className="font-bold text-sm">Room {rm.room}</span>
                          <span className="text-[10px] text-[var(--text-muted)] block">{rm.floor}</span>
                        </div>
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                          hasVacant ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' : 'bg-gray-100 dark:bg-slate-800 text-[var(--text-muted)]'
                        }`}>
                          {hasVacant ? 'Vacancies Available' : 'Full Capacity'}
                        </span>
                      </div>

                      <div className="space-y-2 pt-1">
                        {rm.beds.map(b => (
                          <div 
                            key={b.id}
                            className={`p-2.5 rounded-xl border text-xs flex items-center justify-between ${
                              b.occupied 
                                ? 'bg-emerald-500/5 border-emerald-500/20 text-[var(--text-color)]' 
                                : 'bg-[var(--bg-color)] border-dashed border-[var(--border-color)] text-[var(--text-muted)]'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{b.id}</span>
                              <span className="text-[11px] truncate max-w-[130px]">
                                {b.occupied ? b.student : 'Vacant Bed Slot'}
                              </span>
                            </div>
                            <span className="text-[10px] font-semibold uppercase">
                              {b.occupied ? 'Occupied' : 'Available'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* TAB 2: LIBRARY CIRCULATION DESK                                     */}
        {/* ==================================================================== */}
        {activeTab === 'library' && (
          <motion.div
            key="library"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Search & Actions Bar */}
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="relative flex-1 w-full md:max-w-md">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  placeholder="Search book title, accession number, or student roll..."
                  value={librarySearch}
                  onChange={e => setLibrarySearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--bg-color)] border border-[var(--border-color)] text-xs text-[var(--text-color)] focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={libraryLoanFilter}
                  onChange={e => setLibraryLoanFilter(e.target.value as any)}
                  className="bg-[var(--bg-color)] px-3 py-2 rounded-xl border border-[var(--border-color)] text-xs font-semibold outline-none cursor-pointer"
                >
                  <option value="all">All Circulations</option>
                  <option value="active">Active On-Time Loans</option>
                  <option value="overdue">Overdue Loans Only</option>
                </select>
              </div>
            </div>

            {/* Active Book Loans Table */}
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Library size={18} className="text-emerald-500" />
                <span>Active Library Loan Register</span>
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)] uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Accession & Title</th>
                      <th className="pb-3 font-semibold">Borrower Profile</th>
                      <th className="pb-3 font-semibold">Issue Date</th>
                      <th className="pb-3 font-semibold">Due Return Date</th>
                      <th className="pb-3 font-semibold">Loan Status</th>
                      <th className="pb-3 font-semibold">Fine Due</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-color)]">
                    {loanRecords.map(ln => {
                      if (libraryLoanFilter === 'active' && ln.status !== 'ACTIVE') return null;
                      if (libraryLoanFilter === 'overdue' && ln.status !== 'OVERDUE') return null;
                      if (librarySearch && !ln.title.toLowerCase().includes(librarySearch.toLowerCase()) && !ln.borrower.toLowerCase().includes(librarySearch.toLowerCase())) return null;

                      return (
                        <tr key={ln.id} className="hover:bg-[var(--bg-color)]/50 transition-colors">
                          <td className="py-3">
                            <span className="font-bold text-[var(--text-color)] block">{ln.title}</span>
                            <span className="font-mono text-[11px] text-[var(--text-muted)]">{ln.accession}</span>
                          </td>
                          <td className="py-3">
                            <span className="font-semibold block">{ln.borrower}</span>
                            <span className="font-mono text-[11px] text-[var(--text-muted)]">{ln.roll}</span>
                          </td>
                          <td className="py-3 font-mono text-[var(--text-muted)]">{ln.issueDate}</td>
                          <td className="py-3 font-mono text-[var(--text-muted)]">{ln.dueDate}</td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                              ln.status === 'OVERDUE' 
                                ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
                                : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                            }`}>
                              {ln.status}
                            </span>
                          </td>
                          <td className="py-3 font-bold font-mono text-red-500">
                            {ln.fine}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* TAB 3: MESS & DINING OPERATIONS                                     */}
        {/* ==================================================================== */}
        {activeTab === 'dining' && (
          <motion.div
            key="dining"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Daily Dining Menu Summary */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { name: 'Breakfast Service', time: '07:30 – 09:30', menu: 'Idli, Sambhar, Poha, Boiled Eggs, Tea/Coffee', status: 'Completed' },
                { name: 'Lunch Service', time: '12:00 – 14:30', menu: 'Paneer Butter Masala, Rajma, Steamed Rice, Roti, Salad', status: 'Completed' },
                { name: 'Evening Snacks', time: '17:00 – 18:00', menu: 'Samosa, Veg Cutlets, Green Chutney, Masala Chai', status: 'Completed' },
                { name: 'Dinner Service', time: '19:30 – 22:00', menu: 'Dal Makhani, Mix Veg, Jeera Rice, Butter Roti, Gulab Jamun', status: 'Active Service' }
              ].map((m, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{m.name}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      m.status === 'Active Service' ? 'bg-emerald-500/10 text-emerald-500 animate-pulse' : 'bg-gray-100 dark:bg-slate-800 text-[var(--text-muted)]'
                    }`}>
                      {m.status}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 block">{m.time}</span>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed pt-2 border-t border-[var(--border-color)]">
                    {m.menu}
                  </p>
                </div>
              ))}
            </div>

            {/* Mess Rebate Requests Queue */}
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <Coffee size={18} className="text-emerald-500" />
                    <span>Student Dining Rebate Applications</span>
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">Automated fee deduction claims for approved out-station leaves &gt; 3 days</p>
                </div>
                <span className="text-xs text-[var(--text-muted)] font-mono">
                  {messRebates.filter(r => r.status === 'Pending').length} Pending Review
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)] uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Claim ID</th>
                      <th className="pb-3 font-semibold">Student Name & Roll</th>
                      <th className="pb-3 font-semibold">Leave Duration</th>
                      <th className="pb-3 font-semibold">Calculated Rebate</th>
                      <th className="pb-3 font-semibold">Approval Status</th>
                      <th className="pb-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-color)]">
                    {messRebates.map(reb => (
                      <tr key={reb.id} className="hover:bg-[var(--bg-color)]/50 transition-colors">
                        <td className="py-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">{reb.id}</td>
                        <td className="py-3">
                          <span className="font-semibold block">{reb.student}</span>
                          <span className="font-mono text-[11px] text-[var(--text-muted)]">{reb.roll}</span>
                        </td>
                        <td className="py-3">
                          <span>{reb.days} Consecutive Days</span>
                          <span className="block font-mono text-[11px] text-[var(--text-muted)]">{reb.startDate} &rarr; {reb.endDate}</span>
                        </td>
                        <td className="py-3 font-bold font-mono text-emerald-600 dark:text-emerald-400">{reb.refundAmount}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            reb.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                          }`}>
                            {reb.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          {reb.status === 'Pending' ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button 
                                onClick={() => handleRebateAction(reb.id, 'Approved')}
                                className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white font-medium text-[11px] hover:bg-emerald-600 transition-colors"
                              >
                                Approve
                              </button>
                              <button 
                                onClick={() => handleRebateAction(reb.id, 'Rejected')}
                                className="px-2.5 py-1 rounded-lg bg-red-500/10 text-red-500 font-medium text-[11px] hover:bg-red-500/20 transition-colors"
                              >
                                Reject
                              </button>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[var(--text-muted)] font-mono">Processed</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* TAB 4: STUDENT GATE PASSES & OUT-PASSES                             */}
        {/* ==================================================================== */}
        {activeTab === 'passes' && (
          <motion.div
            key="passes"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <MapPin size={18} className="text-emerald-500" />
                    <span>Out-Station Student Gate Pass Requests</span>
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">Warden approvals for overnight leave, curfew exemptions, and parental clearance</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)] uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Pass ID</th>
                      <th className="pb-3 font-semibold">Student & Residency</th>
                      <th className="pb-3 font-semibold">Reason & Destination</th>
                      <th className="pb-3 font-semibold">Departure & Return Curfew</th>
                      <th className="pb-3 font-semibold">Decision</th>
                      <th className="pb-3 font-semibold text-right">Warden Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-color)]">
                    {gatePasses.map(pass => (
                      <tr key={pass.id} className="hover:bg-[var(--bg-color)]/50 transition-colors">
                        <td className="py-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">{pass.id}</td>
                        <td className="py-3">
                          <span className="font-semibold block">{pass.student}</span>
                          <span className="font-mono text-[11px] text-[var(--text-muted)]">{pass.roll} • {pass.hostel}</span>
                        </td>
                        <td className="py-3">
                          <span className="font-medium text-[var(--text-color)]">{pass.reason}</span>
                          <span className="block text-[11px] text-[var(--text-muted)]">{pass.destination}</span>
                        </td>
                        <td className="py-3 font-mono text-[11px]">
                          <div>Out: {pass.outDate}</div>
                          <div className="text-[var(--text-muted)]">Return: {pass.returnDate}</div>
                        </td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            pass.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500' : pass.status === 'Rejected' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'
                          }`}>
                            {pass.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          {pass.status === 'Pending' ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button 
                                onClick={() => handleGatePassAction(pass.id, 'Approved')}
                                className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white font-medium text-[11px] hover:bg-emerald-600 transition-colors"
                              >
                                Grant Pass
                              </button>
                              <button 
                                onClick={() => handleGatePassAction(pass.id, 'Rejected')}
                                className="px-2.5 py-1 rounded-lg bg-red-500/10 text-red-500 font-medium text-[11px] hover:bg-red-500/20 transition-colors"
                              >
                                Decline
                              </button>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[var(--text-muted)] font-mono">Completed</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
