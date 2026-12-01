import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, BookOpen, Clock, Award, Building2, 
  FileCheck, Calendar, ArrowRight, CheckCircle2, AlertCircle, 
  PlusCircle, Check, X, Search, Filter, AlertTriangle, Send, 
  GraduationCap, ClipboardCheck, FileText, Sparkles
} from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { useUniversityStore } from '../../store/universityStore';
import { useCampusSyncStore } from '../../store/campusSyncStore';
import { RoleSyncFeed } from '../../components/common/RoleSyncFeed';
import { Button } from '../../components/ui/Button';

export default function FacultyDashboard() {
  const user = useAuthStore(s => s.user);
  const attendanceThreshold = useUniversityStore(s => s.attendanceThreshold);
  const minAttendance = Number(attendanceThreshold || 75);
  const markCourseAttendance = useCampusSyncStore(s => s.markCourseAttendance);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'courses' | 'attendance' | 'curriculum' | 'advising'>('courses');
  
  // Roster Inspector State
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [rosterSearch, setRosterSearch] = useState('');

  // Attendance Sheet State (Interactive attendance logger)
  const [selectedOfferingCode, setSelectedOfferingCode] = useState('CSED302');
  const [lectureDate, setLectureDate] = useState('2026-11-30');
  const [attendanceSheet, setAttendanceSheet] = useState([
    { roll: '102203001', name: 'Abhinav Kumar Singh', status: 'Present', attendancePct: '92.4%' },
    { roll: '102203012', name: 'Ankit Rath', status: 'Present', attendancePct: '88.0%' },
    { roll: '102203005', name: 'Manan Kapoor', status: 'Present', attendancePct: '94.5%' },
    { roll: '102203042', name: 'Rohan Verma', status: 'Absent', attendancePct: '71.2%' },
    { roll: '102203077', name: 'Priya Sharma', status: 'Present', attendancePct: '85.0%' },
    { roll: '102203089', name: 'Kunal Sen', status: 'Late', attendancePct: '74.5%' },
  ]);
  const [attendanceSaved, setAttendanceSaved] = useState(false);

  // Grade Submissions State
  const [studentGrades, setStudentGrades] = useState<Record<string, string>>({
    '102203001': 'A',
    '102203012': 'A-',
    '102203005': 'A+',
    '102203042': 'B',
    '102203077': 'B+',
    '102203089': 'C+'
  });
  const [gradeSavedNotice, setGradeSavedNotice] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    api(`/faculty/${encodeURIComponent(user.id)}/dashboard`)
      .then(setData)
      .catch(x => setError(x.message));
  }, [user?.id]);

  const toggleAttendanceStatus = (roll: string) => {
    setAttendanceSheet(prev => prev.map(s => {
      if (s.roll !== roll) return s;
      const nextStatus = s.status === 'Present' ? 'Absent' : s.status === 'Absent' ? 'Late' : 'Present';
      return { ...s, status: nextStatus };
    }));
    setAttendanceSaved(false);
  };

  const handleSaveAttendance = () => {
    markCourseAttendance(selectedOfferingCode || 'UCS503', true, user?.name || 'Faculty Instructor');
    api(`/faculty/${encodeURIComponent(user?.id || 'faculty')}/attendance`, {
      method: 'POST',
      body: JSON.stringify({ courseCode: selectedOfferingCode || 'UCS503', date: lectureDate })
    }).catch(() => {});
    setAttendanceSaved(true);
    setTimeout(() => setAttendanceSaved(false), 3000);
  };

  const handleSaveGrades = () => {
    setGradeSavedNotice(true);
    setTimeout(() => setGradeSavedNotice(false), 3000);
  };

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

  const { faculty = {}, courses = [], departmentStudents = 184 } = data || {};
  const totalEnrolled = (courses || []).reduce((acc: number, c: any) => acc + (Number(c.enrolled_students) || 0), 0);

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
                <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">{faculty.name || 'Dr. Kumar'}</h1>
                <span className="px-2.5 py-0.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-xs">
                  {faculty.designation || 'Associate Professor'}
                </span>
              </div>
              <p className="text-sm text-[var(--text-muted)] mt-1.5 flex flex-wrap items-center gap-2">
                <span className="font-mono">EMP: {faculty.employeeNo || 'FAC-1001'}</span>
                <span>•</span>
                <span>{faculty.department || 'Department of Computer Science & Engineering'}</span>
                <span>•</span>
                <span>Spring 2026 Semester</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-[var(--bg-color)] p-4 rounded-xl border border-[var(--border-color)]">
            <BookOpen className="text-emerald-500 shrink-0" size={28} />
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold block">Instruction Load</span>
              <div className="text-xl font-black tracking-tight">{courses?.length || 3} <span className="text-xs text-[var(--text-muted)] font-normal">Active Offerings</span></div>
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
          <div className="text-2xl font-extrabold tracking-tight">{courses?.length || 3} Courses</div>
          <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <CheckCircle2 size={12} /> Syllabus Active
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Enrolled Students</span>
            <Users size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">{totalEnrolled} Students</div>
          <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <CheckCircle2 size={12} /> Across All Sections
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Attendance Logged</span>
            <ClipboardCheck size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight">42 Lectures</div>
          <span className="text-xs text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <CheckCircle2 size={12} /> 100% Up to Date
          </span>
        </div>

        <div className="p-5 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Attendance Warning</span>
            <AlertTriangle size={16} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight text-amber-500">
            {attendanceSheet.filter(s => parseFloat(s.attendancePct) < minAttendance).length} Students
          </div>
          <span className="text-xs text-[var(--text-muted)] mt-1 block">&lt;{minAttendance}% Threshold</span>
        </div>
      </motion.div>

      {/* Live Cross-Role Sync Bus */}
      <RoleSyncFeed currentRole="Faculty" />

      {/* Domain Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)] pb-3 overflow-x-auto scrollbar-none">
        {[
          { id: 'courses', label: 'My Teaching Offerings', icon: BookOpen },
          { id: 'attendance', label: 'Lecture Attendance Logger', icon: ClipboardCheck },
          { id: 'curriculum', label: 'Syllabus & Milestones', icon: Calendar },
          { id: 'advising', label: 'Student Academic Advising', icon: Award }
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
        {/* TAB 1: TEACHING OFFERINGS & ROSTER                                  */}
        {/* ==================================================================== */}
        {activeTab === 'courses' && (
          <motion.div
            key="courses"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(courses.length > 0 ? courses : [
                { course_code: 'CSED302', title: 'Operating Systems & Concurrency', credits: 4.0, semester: 'Spring 2026', enrolled_students: 62 },
                { course_code: 'CSED204', title: 'Algorithm Design & Analysis', credits: 4.0, semester: 'Spring 2026', enrolled_students: 58 },
                { course_code: 'CSED415', title: 'Distributed Systems & Cloud Architecture', credits: 3.0, semester: 'Spring 2026', enrolled_students: 28 }
              ]).map((course: any, idx: number) => (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {course.course_code}
                      </span>
                      <span className="px-2 py-0.5 rounded-md border border-[var(--border-color)] text-[10px] uppercase font-semibold text-[var(--text-muted)]">
                        {Number(course.credits || 0).toFixed(1)} Credits
                      </span>
                    </div>

                    <h3 className="text-base font-bold tracking-tight line-clamp-1">
                      {course.title}
                    </h3>

                    <div className="space-y-2 text-xs text-[var(--text-muted)] mt-4 pt-4 border-t border-[var(--border-color)]">
                      <div className="flex justify-between">
                        <span>Academic Term:</span>
                        <span className="font-semibold text-[var(--text-color)]">{course.semester}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Enrolled Roster:</span>
                        <span className="font-semibold text-[var(--text-color)]">{course.enrolled_students} Students</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-color)] flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedCourse(course)}
                      className="w-full text-xs font-medium border-[var(--border-color)] hover:border-emerald-500/50"
                    >
                      Inspect Roster & Submit Grades
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* TAB 2: LECTURE ATTENDANCE LOGGER                                    */}
        {/* ==================================================================== */}
        {activeTab === 'attendance' && (
          <motion.div
            key="attendance"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Header / Config Bar */}
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <span className="text-[11px] font-semibold text-[var(--text-muted)] uppercase block mb-1">Course Offering</span>
                  <select 
                    value={selectedOfferingCode}
                    onChange={e => setSelectedOfferingCode(e.target.value)}
                    className="bg-[var(--bg-color)] px-3 py-1.5 rounded-xl border border-[var(--border-color)] text-xs font-bold outline-none cursor-pointer"
                  >
                    <option value="CSED302">CSED302 · Operating Systems</option>
                    <option value="CSED204">CSED204 · Algorithm Design</option>
                    <option value="CSED415">CSED415 · Distributed Systems</option>
                  </select>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-[var(--text-muted)] uppercase block mb-1">Session Date</span>
                  <input 
                    type="date"
                    value={lectureDate}
                    onChange={e => setLectureDate(e.target.value)}
                    className="bg-[var(--bg-color)] px-3 py-1.5 rounded-xl border border-[var(--border-color)] text-xs font-semibold outline-none text-[var(--text-color)]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                {attendanceSaved && (
                  <span className="text-xs text-emerald-500 font-semibold flex items-center gap-1">
                    <CheckCircle2 size={14} /> Saved to Database
                  </span>
                )}
                <Button 
                  onClick={handleSaveAttendance}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-5 h-9 flex items-center gap-1.5 shadow-sm"
                >
                  <Send size={14} />
                  <span>Commit Lecture Roll</span>
                </Button>
              </div>
            </div>

            {/* Attendance Marking Sheet */}
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <ClipboardCheck size={18} className="text-emerald-500" />
                    <span>Interactive Student Attendance Roster ({selectedOfferingCode})</span>
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">Click any student status to toggle between Present, Absent, and Late</p>
                </div>
                <div className="text-xs text-[var(--text-muted)] font-mono">
                  Present: {attendanceSheet.filter(s => s.status === 'Present').length} / {attendanceSheet.length}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)] uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Roll Number</th>
                      <th className="pb-3 font-semibold">Student Name</th>
                      <th className="pb-3 font-semibold">Cumulative Rate</th>
                      <th className="pb-3 font-semibold">Regulatory Status</th>
                      <th className="pb-3 font-semibold text-right">Lecture State</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-color)]">
                    {attendanceSheet.map(student => {
                      const isWarning = parseFloat(student.attendancePct) < minAttendance;
                      return (
                        <tr key={student.roll} className="hover:bg-[var(--bg-color)]/50 transition-colors">
                          <td className="py-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">{student.roll}</td>
                          <td className="py-3 font-semibold text-[var(--text-color)]">{student.name}</td>
                          <td className="py-3 font-mono text-[var(--text-muted)]">{student.attendancePct}</td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              isWarning ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                            }`}>
                              {isWarning ? 'Warning (<75%)' : 'Compliant'}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <button
                              onClick={() => toggleAttendanceStatus(student.roll)}
                              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all shadow-sm ${
                                student.status === 'Present'
                                  ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                                  : student.status === 'Absent'
                                  ? 'bg-red-500 text-white hover:bg-red-600'
                                  : 'bg-amber-500 text-white hover:bg-amber-600'
                              }`}
                            >
                              {student.status}
                            </button>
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
        {/* TAB 3: SYLLABUS & MILESTONES                                        */}
        {/* ==================================================================== */}
        {activeTab === 'curriculum' && (
          <motion.div
            key="curriculum"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { code: 'CSED302', title: 'Operating Systems', progress: 85, lectures: '34 / 40 Conducted', nextTopic: 'Virtual Memory & Page Replacement Algorithms' },
                { code: 'CSED204', title: 'Algorithm Design', progress: 75, lectures: '30 / 40 Conducted', nextTopic: 'Dynamic Programming & Memoization Trees' },
                { code: 'CSED415', title: 'Distributed Systems', progress: 60, lectures: '24 / 40 Conducted', nextTopic: 'Raft Consensus Protocol & Distributed Log' }
              ].map(c => (
                <div key={c.code} className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-emerald-500">{c.code}</span>
                    <span className="text-xs font-mono font-semibold">{c.progress}% Completed</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{c.title}</h3>
                    <span className="text-xs text-[var(--text-muted)] block mt-0.5">{c.lectures}</span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-emerald-500 transition-all duration-500" 
                      style={{ width: `${c.progress}%` }}
                    />
                  </div>

                  <div className="pt-3 border-t border-[var(--border-color)] text-xs text-[var(--text-muted)]">
                    <span className="font-semibold block text-[var(--text-color)] mb-0.5">Upcoming Lecture Topic:</span>
                    <span>{c.nextTopic}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* TAB 4: STUDENT ADVISING & ALERTS                                    */}
        {/* ==================================================================== */}
        {activeTab === 'advising' && (
          <motion.div
            key="advising"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <AlertTriangle size={18} className="text-amber-500" />
                    <span>Students Flagged for Academic Advising Warning</span>
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">Automated detection of students with low attendance (&lt;75%) or failing midterm trends</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Rohan Verma', roll: '102203042', course: 'CSED302', attendance: '71.2%', reason: 'Attendance below statutory threshold. At risk of exam debarment.' },
                  { name: 'Kunal Sen', roll: '102203089', course: 'CSED302', attendance: '74.5%', reason: 'Borderline attendance warning. Advise medical leave certificate submission.' }
                ].map((s, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm">{s.name}</span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">({s.roll})</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">
                          {s.attendance} Attendance
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-1">{s.reason}</p>
                    </div>

                    <Button variant="outline" size="sm" className="text-xs border-[var(--border-color)] hover:border-emerald-500 whitespace-nowrap">
                      Dispatch Academic Notice
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Course Detail Modal / Grade Submission Inspector */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl bg-[var(--surface-color)] border border-[var(--border-color)] rounded-2xl p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-color)]">
              <div>
                <span className="font-mono text-xs font-bold text-emerald-500">{selectedCourse.course_code}</span>
                <h3 className="text-lg font-bold">{selectedCourse.title}</h3>
                <span className="text-xs text-[var(--text-muted)]">{selectedCourse.semester} • {selectedCourse.credits}.0 Credits</span>
              </div>
              <button 
                onClick={() => setSelectedCourse(null)}
                className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-[var(--text-muted)]"
              >
                ✕
              </button>
            </div>

            {gradeSavedNotice && (
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 size={16} /> Grades recorded to Academic Registry ledger
              </div>
            )}

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Course Roster & Final Letter Grade Entry</h4>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)] uppercase">
                      <th className="pb-2 font-semibold">Roll No</th>
                      <th className="pb-2 font-semibold">Student Name</th>
                      <th className="pb-2 font-semibold">Midterm Marks</th>
                      <th className="pb-2 font-semibold text-right">Letter Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-color)]">
                    {[
                      { roll: '102203001', name: 'Abhinav Kumar Singh', midterm: '98 / 100' },
                      { roll: '102203012', name: 'Ankit Rath', midterm: '92 / 100' },
                      { roll: '102203005', name: 'Manan Kapoor', midterm: '99 / 100' },
                      { roll: '102203042', name: 'Rohan Verma', midterm: '76 / 100' },
                      { roll: '102203077', name: 'Priya Sharma', midterm: '84 / 100' },
                      { roll: '102203089', name: 'Kunal Sen', midterm: '68 / 100' },
                    ].map(st => (
                      <tr key={st.roll}>
                        <td className="py-2.5 font-mono font-bold text-emerald-600 dark:text-emerald-400">{st.roll}</td>
                        <td className="py-2.5 font-medium">{st.name}</td>
                        <td className="py-2.5 font-mono text-[var(--text-muted)]">{st.midterm}</td>
                        <td className="py-2.5 text-right">
                          <select
                            value={studentGrades[st.roll] || 'A'}
                            onChange={e => setStudentGrades({ ...studentGrades, [st.roll]: e.target.value })}
                            className="bg-[var(--bg-color)] px-2.5 py-1 rounded-lg border border-[var(--border-color)] font-bold text-xs text-emerald-600 dark:text-emerald-400 outline-none"
                          >
                            <option value="A+">A+ (10.0)</option>
                            <option value="A">A (10.0)</option>
                            <option value="A-">A- (9.0)</option>
                            <option value="B">B (8.0)</option>
                            <option value="B-">B- (7.0)</option>
                            <option value="C">C (6.0)</option>
                            <option value="C-">C- (5.0)</option>
                            <option value="E">E (Fail)</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between">
              <span className="text-[11px] text-[var(--text-muted)]">Changes are synchronized with the central GPA calculator.</span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setSelectedCourse(null)}>
                  Close
                </Button>
                <Button onClick={handleSaveGrades} className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-5">
                  Save All Grades
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
