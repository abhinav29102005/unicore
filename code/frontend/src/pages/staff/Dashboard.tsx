import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, Library, CheckCircle2, Clock, 
  AlertCircle, Activity, Users
} from 'lucide-react';
import { api } from '../../lib/api';

export default function StaffDashboard() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/staff/dashboard')
      .then(setData)
      .catch(x => setError(x.message));
  }, []);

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

  if (!data) {
    return (
      <div className="space-y-6 max-w-6xl mx-auto animate-pulse">
        <div className="h-44 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-28 rounded-xl bg-[var(--surface-color)] border border-[var(--border-color)]" />
          ))}
        </div>
        <div className="h-72 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]" />
      </div>
    );
  }

  const { totalBooks = 0, activeLoans = 0, hostelBeds = 0, allocatedBeds = 0 } = data;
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
              <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">Campus Operations & Logistics</h1>
              <span className="px-2.5 py-0.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-xs">
                Staff Desk
              </span>
            </div>
            <p className="text-sm text-[var(--text-muted)] mt-1.5">
              Hostel residency allocations, library inventory circulation, and facilities monitoring
            </p>
          </div>

          <div className="flex items-center gap-4 bg-gray-50/60 dark:bg-slate-900/40 p-4 rounded-xl border border-[var(--border-color)]">
            <Activity className="text-emerald-500 shrink-0" size={30} />
            <div>
              <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block">Facility Status</span>
              <div className="text-base font-bold text-emerald-600 dark:text-emerald-400">Nominal Operations</div>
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
            <span className="text-xs uppercase tracking-wider font-semibold">Total Hostel Beds</span>
            <Building2 size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{hostelBeds}</div>
          <span className="text-xs text-[var(--text-muted)] mt-1 block">Configured in Blocks</span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Hostel Occupancy</span>
            <Users size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{allocatedBeds} <span className="text-xs text-[var(--text-muted)] font-normal">({hostelOccupancyPct}%)</span></div>
          <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <CheckCircle2 size={12} /> {hostelAvailable} Beds Vacant
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Library Volumes</span>
            <Library size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{totalBooks}</div>
          <span className="text-xs text-[var(--text-muted)] mt-1 block">Registered Titles</span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Active Book Loans</span>
            <Clock size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{activeLoans}</div>
          <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <CheckCircle2 size={12} /> {booksAvailable} on Shelf
          </span>
        </div>
      </motion.div>

      {/* Facility Operations Details */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="grid md:grid-cols-2 gap-6"
      >
        {/* Hostel Management Card */}
        <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-[var(--border-color)]">
            <div className="flex items-center gap-2.5">
              <Building2 className="text-emerald-500" size={20} />
              <h3 className="font-bold text-base">Hostel Logistics Overview</h3>
            </div>
            <span className="text-xs font-mono font-semibold text-emerald-500">{hostelOccupancyPct}% Filled</span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
              <span className="text-[var(--text-muted)]">Active Student Residents:</span>
              <span className="font-bold">{allocatedBeds} Students</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
              <span className="text-[var(--text-muted)]">Available Vacancies:</span>
              <span className="font-bold text-emerald-500">{hostelAvailable} Beds</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
              <span className="text-[var(--text-muted)]">Inventory Ratio:</span>
              <span className="font-mono text-xs">{allocatedBeds} / {hostelBeds} total capacity</span>
            </div>
          </div>

          {/* Progress Visual */}
          <div className="w-full h-2.5 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
            <div 
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${hostelOccupancyPct}%` }}
            />
          </div>
        </div>

        {/* Library Circulation Overview */}
        <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-[var(--border-color)]">
            <div className="flex items-center gap-2.5">
              <Library className="text-emerald-500" size={20} />
              <h3 className="font-bold text-base">Library Circulation Desk</h3>
            </div>
            <span className="text-xs font-mono font-semibold text-emerald-500">{activeLoans} in Hands</span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
              <span className="text-[var(--text-muted)]">Catalog Volume Inventory:</span>
              <span className="font-bold">{totalBooks} Books</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
              <span className="text-[var(--text-muted)]">Currently Borrowed:</span>
              <span className="font-bold">{activeLoans} Active Loans</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
              <span className="text-[var(--text-muted)]">Books on Stack:</span>
              <span className="font-bold text-emerald-500">{booksAvailable} Ready for Loan</span>
            </div>
          </div>

          {/* Progress Visual */}
          <div className="w-full h-2.5 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
            <div 
              className="h-full rounded-full bg-indigo-500 transition-all duration-500"
              style={{ width: `${totalBooks > 0 ? (activeLoans / totalBooks) * 100 : 0}%` }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
