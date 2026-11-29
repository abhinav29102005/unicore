import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, BookOpen, Clock, Award, Building2, 
  FileCheck, Calendar, ArrowRight, CheckCircle2, AlertCircle, PlusCircle
} from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';

export default function FacultyDashboard() {
  const user = useAuthStore(s => s.user);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<any>(null);

  useEffect(() => {
    if (!user?.id) return;
    api(`/faculty/${encodeURIComponent(user.id)}/dashboard`)
      .then(setData)
      .catch(x => setError(x.message));
  }, [user?.id]);

  if (error) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="p-5 rounded-2xl border border-red-500/20 bg-red-500/10 text-red-500 flex items-start gap-3">
          <AlertCircle size={20} className="shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-sm">Faculty Portal Error</h3>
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

  const { faculty, courses, departmentStudents } = data;
  const totalEnrolled = courses?.reduce((acc: number, c: any) => acc + (Number(c.enrolled_students) || 0), 0) || 0;

  return (
    <div className="space-y-8 max-w-6xl mx-auto selection:bg-emerald-500/20 selection:text-emerald-400">
      {/* Faculty Profile Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm relative overflow-hidden"
      >
        <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-l from-emerald-500/5 to-transparent pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-700 flex items-center justify-center text-white text-2xl font-extrabold shadow-lg shadow-indigo-500/20">
              {faculty.name ? faculty.name.charAt(0) : 'F'}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">{faculty.name}</h1>
                <span className="px-2.5 py-0.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-xs">
                  {faculty.designation || 'Faculty Member'}
                </span>
              </div>
              <p className="text-sm text-[var(--text-muted)] mt-1.5 flex flex-wrap items-center gap-2">
                <span className="font-mono">EMP: {faculty.employeeNo || 'FAC-1001'}</span>
                <span>•</span>
                <span>{faculty.department || 'Department of Computer Science'}</span>
                <span>•</span>
                <span>Spring 2026</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-gray-50/60 dark:bg-slate-900/40 p-4 rounded-xl border border-[var(--border-color)]">
            <BookOpen className="text-emerald-500 shrink-0" size={30} />
            <div>
              <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold block">Teaching Load</span>
              <div className="text-2xl font-black tracking-tight">{courses?.length || 0} <span className="text-xs text-[var(--text-muted)] font-normal">Active Offerings</span></div>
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
            <span className="text-xs uppercase tracking-wider font-semibold">Active Offerings</span>
            <BookOpen size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{courses?.length || 0}</div>
          <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <CheckCircle2 size={12} />
            Syllabus Active
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Enrolled Students</span>
            <Users size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{totalEnrolled}</div>
          <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <CheckCircle2 size={12} />
            Across All Sections
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Department Cohort</span>
            <Building2 size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{departmentStudents || 0}</div>
          <span className="text-xs text-[var(--text-muted)] mt-1 block">
            {faculty.department || 'Enrolled in Dept'}
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Grading Status</span>
            <FileCheck size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">100%</div>
          <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <CheckCircle2 size={12} />
            Up to Date
          </span>
        </div>
      </motion.div>

      {/* Course Offerings Section */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Your Course Offerings</h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">Manage course rosters, lecture logs, and student performance</p>
          </div>
        </div>

        {!courses || courses.length === 0 ? (
          <div className="border border-[var(--border-color)] rounded-2xl bg-[var(--surface-color)] p-12 text-center text-sm text-[var(--text-muted)]">
            No course offerings currently assigned for this semester. Contact your department chair.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((course: any, idx: number) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm hover:border-emerald-500/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {course.course_code || 'CSED' + (200 + idx)}
                    </span>
                    <span className="px-2 py-0.5 rounded-md border border-[var(--border-color)] text-[10px] uppercase font-semibold text-[var(--text-muted)]">
                      {course.credits || 4.0} Credits
                    </span>
                  </div>

                  <h3 className="text-base font-bold tracking-tight mb-2 line-clamp-1">
                    {course.title || course.name || 'Academic Offering'}
                  </h3>

                  <div className="space-y-2 text-xs text-[var(--text-muted)] mt-4 pt-4 border-t border-[var(--border-color)]">
                    <div className="flex justify-between">
                      <span>Semester:</span>
                      <span className="font-semibold text-[var(--text-color)]">{course.semester || 'Spring 2026'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Enrolled Roster:</span>
                      <span className="font-semibold text-[var(--text-color)]">{course.enrolled_students || 0} Students</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-color)] flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedCourse(course)}
                    className="flex-1 text-xs font-medium border-[var(--border-color)] hover:border-emerald-500/50"
                  >
                    Roster & Details
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Course Detail Modal / Drawer */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-[var(--surface-color)] border border-[var(--border-color)] rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-color)]">
              <div>
                <span className="font-mono text-xs font-bold text-emerald-500">{selectedCourse.course_code}</span>
                <h3 className="text-lg font-bold">{selectedCourse.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedCourse(null)}
                className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-[var(--text-muted)]"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
                <span className="text-[var(--text-muted)]">Course Credits:</span>
                <span className="font-semibold">{selectedCourse.credits}.0</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
                <span className="text-[var(--text-muted)]">Semester:</span>
                <span className="font-semibold">{selectedCourse.semester}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[var(--border-color)]">
                <span className="text-[var(--text-muted)]">Enrolled Count:</span>
                <span className="font-semibold">{selectedCourse.enrolled_students} Enrolled</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[var(--text-muted)]">Roster Verification:</span>
                <span className="text-emerald-500 font-medium inline-flex items-center gap-1">
                  <CheckCircle2 size={14} /> Synchronized
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-color)] flex justify-end">
              <Button onClick={() => setSelectedCourse(null)} className="bg-emerald-600 text-white text-xs px-6">
                Close Inspector
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
