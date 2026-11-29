import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, BookOpen, Clock, Building2, Library, 
  AlertCircle, CheckCircle2, ChevronRight, Award, 
  Calendar, Layers, ShieldCheck, FileText, User
} from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';

export default function StudentDashboard() {
  const user = useAuthStore(s => s.user);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'academics' | 'attendance' | 'campus'>('academics');

  useEffect(() => {
    if (!user?.rollNo) {
      setError('No student number attached to this account. Contact your campus registrar.');
      return;
    }
    api(`/student/${encodeURIComponent(user.rollNo)}/dashboard`)
      .then(setData)
      .catch(x => setError(x.message));
  }, [user?.rollNo]);

  if (error) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="p-5 rounded-2xl border border-red-500/20 bg-red-500/10 text-red-500 flex items-start gap-3">
          <AlertCircle size={20} className="shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-sm">Academic Profile Error</h3>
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
        <div className="h-96 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]" />
      </div>
    );
  }

  const { student, hostel, enrollments, library, attendance, fines } = data;
  const gpa = Number(student?.gpa || 0).toFixed(2);
  
  // Calculate average attendance percentage
  const totalClasses = attendance?.reduce((acc: number, c: any) => acc + (c.total_classes || c.total || 0), 0) || 0;
  const attendedClasses = attendance?.reduce((acc: number, c: any) => acc + (c.attended_classes || c.attended || 0), 0) || 0;
  const avgAttendance = totalClasses > 0 ? ((attendedClasses / totalClasses) * 100).toFixed(1) : '100.0';
  const attendanceWarning = Number(avgAttendance) < 75.0;

  // Calculate unpaid fines
  const totalFines = fines?.filter((f: any) => f.status !== 'PAID')?.reduce((acc: number, f: any) => acc + (Number(f.amount) || 0), 0) || 0;

  return (
    <div className="space-y-8 max-w-6xl mx-auto selection:bg-emerald-500/20 selection:text-emerald-400">
      {/* Student Banner Header */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm relative overflow-hidden"
      >
        <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-l from-emerald-500/5 to-transparent pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white text-2xl font-extrabold shadow-lg shadow-emerald-500/20">
              {student.name ? student.name.charAt(0) : 'S'}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">{student.name}</h1>
                <span className="px-2.5 py-0.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-xs">
                  Active Student
                </span>
              </div>
              <p className="text-sm text-[var(--text-muted)] mt-1.5 flex flex-wrap items-center gap-2">
                <span className="font-mono">{student.roll}</span>
                <span>•</span>
                <span>{student.department || 'Computer Science & Engineering'}</span>
                <span>•</span>
                <span>Spring 2026 Semester</span>
              </p>
            </div>
          </div>

          {/* GPA Metric Display */}
          <div className="flex items-center gap-4 bg-gray-50/60 dark:bg-slate-900/40 p-4 rounded-xl border border-[var(--border-color)]">
            <Award className="text-emerald-500 shrink-0" size={32} />
            <div>
              <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block">Cumulative GPA</span>
              <div className="text-2xl font-black tracking-tight">{gpa} <span className="text-xs text-[var(--text-muted)] font-normal">/ 4.00</span></div>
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
            <span className="text-xs uppercase tracking-wider font-semibold">Attendance Rate</span>
            <Clock size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{avgAttendance}%</div>
          <span className={`text-xs font-medium mt-1 inline-flex items-center gap-1 ${attendanceWarning ? 'text-amber-500' : 'text-emerald-500'}`}>
            <CheckCircle2 size={12} />
            {attendanceWarning ? 'Below 75% Criteria' : 'Examination Eligible'}
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Enrolled Courses</span>
            <BookOpen size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{enrollments?.length || 0}</div>
          <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <CheckCircle2 size={12} />
            Active Semester
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Hostel Residency</span>
            <Building2 size={16} />
          </div>
          <div className="text-lg font-bold truncate">
            {hostel ? `${hostel.hostel_name || hostel.hostel || 'Hostel'} · ${hostel.room_number || hostel.room || ''}` : 'Day Scholar'}
          </div>
          <span className="text-xs text-[var(--text-muted)] mt-1 block">
            {hostel ? `Bed: ${hostel.bed_code || hostel.bed || 'Allocated'}` : 'Not Resident'}
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Library Books / Dues</span>
            <Library size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{library?.length || 0} Loans</div>
          <span className={`text-xs font-medium mt-1 inline-flex items-center gap-1 ${totalFines > 0 ? 'text-amber-500' : 'text-emerald-500'}`}>
            {totalFines > 0 ? `₹${totalFines} Due` : 'No Dues · Cleared'}
          </span>
        </div>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)] pb-3">
        {[
          { id: 'academics', label: 'Course Enrollments & Grades', icon: BookOpen },
          { id: 'attendance', label: 'Attendance Audit', icon: Clock },
          { id: 'campus', label: 'Campus Services & Library', icon: Building2 },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <AnimatePresence mode="wait">
        {activeTab === 'academics' && (
          <motion.div
            key="academics"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="border border-[var(--border-color)] rounded-2xl bg-[var(--surface-color)] overflow-hidden shadow-sm">
              <div className="p-6 border-b border-[var(--border-color)] flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold">Curriculum Offerings & Grade Audit</h2>
                  <p className="text-xs text-[var(--text-muted)] mt-1">Verified academic credits from institutional registrar</p>
                </div>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  {enrollments?.length || 0} Enrolled Courses
                </span>
              </div>

              {!enrollments || enrollments.length === 0 ? (
                <div className="p-12 text-center text-sm text-[var(--text-muted)]">
                  No courses registered for the current semester.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--border-color)] bg-gray-50/50 dark:bg-slate-900/30 text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">
                        <th className="p-4 pl-6">Course Code</th>
                        <th className="p-4">Course Title</th>
                        <th className="p-4">Credits</th>
                        <th className="p-4">Instructor</th>
                        <th className="p-4">Grade</th>
                        <th className="p-4 pr-6">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-color)]">
                      {enrollments.map((course: any, idx: number) => (
                        <tr key={idx} className="hover:bg-gray-50/40 dark:hover:bg-slate-900/20 transition-colors">
                          <td className="p-4 pl-6 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                            {course.course_code || course.code || 'CSED' + (100 + idx)}
                          </td>
                          <td className="p-4 font-medium">
                            {course.course_name || course.title || course.name}
                          </td>
                          <td className="p-4 text-[var(--text-muted)] font-mono">
                            {course.credits || 4.0}
                          </td>
                          <td className="p-4 text-[var(--text-muted)]">
                            {course.instructor_name || course.instructor || 'Department Faculty'}
                          </td>
                          <td className="p-4 font-mono font-bold">
                            {course.grade || course.letter_grade || 'In Progress'}
                          </td>
                          <td className="p-4 pr-6">
                            <span className="px-2.5 py-0.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                              {course.status || 'Enrolled'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'attendance' && (
          <motion.div
            key="attendance"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="border border-[var(--border-color)] rounded-2xl bg-[var(--surface-color)] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold">Lecture Attendance Compliance</h2>
                  <p className="text-xs text-[var(--text-muted)] mt-1">Institutional requirement: 75.0% minimum per course offering</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[var(--text-muted)] block">Aggregate Attendance</span>
                  <span className="text-xl font-black text-emerald-500">{avgAttendance}%</span>
                </div>
              </div>

              {!attendance || attendance.length === 0 ? (
                <div className="p-8 text-center text-sm text-[var(--text-muted)]">
                  No attendance records recorded yet for this session.
                </div>
              ) : (
                <div className="space-y-4">
                  {attendance.map((att: any, idx: number) => {
                    const total = att.total_classes || att.total || 30;
                    const attended = att.attended_classes || att.attended || 28;
                    const pct = total > 0 ? ((attended / total) * 100).toFixed(1) : '100.0';
                    const isLow = Number(pct) < 75.0;

                    return (
                      <div key={idx} className="p-4 rounded-xl border border-[var(--border-color)] bg-gray-50/40 dark:bg-slate-900/20">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs font-bold text-emerald-500">{att.course_code || 'CRS' + idx}</span>
                            <span className="text-sm font-semibold">{att.course_name || att.course || 'Academic Offering'}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-xs font-mono text-[var(--text-muted)]">{attended} / {total} Lectures</span>
                            <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded border ${isLow ? 'border-amber-500/30 bg-amber-500/10 text-amber-500' : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500'}`}>
                              {pct}%
                            </span>
                          </div>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-slate-800 overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${isLow ? 'bg-amber-500' : 'bg-emerald-500'}`}
                            style={{ width: `${Math.min(100, Number(pct))}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'campus' && (
          <motion.div
            key="campus"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {/* Hostel Details */}
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Building2 size={20} className="text-emerald-500" />
                  <h3 className="text-base font-bold">Hostel Residency Allocation</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                  {hostel ? 'Active Allocation' : 'Non-Resident'}
                </span>
              </div>
              {hostel ? (
                <div className="space-y-3 text-sm mt-4">
                  <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
                    <span className="text-[var(--text-muted)]">Hostel Facility:</span>
                    <span className="font-semibold">{hostel.hostel_name || hostel.hostel || 'Main Campus Hostel'}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
                    <span className="text-[var(--text-muted)]">Assigned Block & Room:</span>
                    <span className="font-semibold">{hostel.block_name || hostel.block || 'Block A'} • Room {hostel.room_number || hostel.room || '204'}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
                    <span className="text-[var(--text-muted)]">Bed Identifier:</span>
                    <span className="font-mono font-semibold">{hostel.bed_code || hostel.bed || 'Bed-1'}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[var(--text-muted)]">Allocated On:</span>
                    <span className="font-mono text-xs">{hostel.allocated_at || 'Academic Session 2026'}</span>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[var(--text-muted)] mt-4">
                  You are currently designated as a day scholar. To apply for campus residency, visit the warden office.
                </p>
              )}
            </div>

            {/* Library Loans & Dues */}
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Library size={20} className="text-emerald-500" />
                  <h3 className="text-base font-bold">Circulation & Library Dues</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-md border border-[var(--border-color)] text-xs font-medium">
                  {library?.length || 0} Issued Books
                </span>
              </div>
              {!library || library.length === 0 ? (
                <p className="text-sm text-[var(--text-muted)] mt-4">
                  No library items currently borrowed. Clearance certificate is in good standing.
                </p>
              ) : (
                <div className="space-y-3 mt-4">
                  {library.map((item: any, idx: number) => (
                    <div key={idx} className="p-3.5 rounded-xl border border-[var(--border-color)] bg-gray-50/40 dark:bg-slate-900/20 text-sm">
                      <div className="font-semibold">{item.title || item.book_title || 'Institutional Textbook'}</div>
                      <div className="flex justify-between text-xs text-[var(--text-muted)] mt-1.5 font-mono">
                        <span>Acc: {item.accession_no || item.accession || 'LIB-' + idx}</span>
                        <span>Due: {item.due_date || 'End of Semester'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {totalFines > 0 && (
                <div className="mt-4 p-3.5 rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-500 text-xs flex items-center justify-between">
                  <span>Outstanding Library Fine:</span>
                  <span className="font-bold font-mono">₹{totalFines}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
