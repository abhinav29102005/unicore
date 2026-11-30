import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface GatePassItem {
  id: string;
  studentName: string;
  rollNo: string;
  destination: string;
  reason: string;
  outDate: string;
  inDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  reviewedBy?: string;
  createdAt: string;
}

export interface MessRebateItem {
  id: string;
  studentName: string;
  rollNo: string;
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  reviewedBy?: string;
}

export interface SyncAuditEvent {
  id: string;
  timestamp: string;
  actorRole: 'Student' | 'Faculty' | 'Staff' | 'Admin';
  actorName: string;
  targetRole: string;
  domain: 'Academics' | 'Hostel' | 'Mess' | 'Library' | 'GatePass' | 'Governance';
  action: string;
  details: string;
}

export interface CourseAttendanceSync {
  courseCode: string;
  courseName: string;
  attended: number;
  total: number;
  lastMarkedBy?: string;
  lastMarkedAt?: string;
}

interface CampusSyncState {
  gatePasses: GatePassItem[];
  messRebates: MessRebateItem[];
  attendanceRecords: CourseAttendanceSync[];
  hostelRoom: string;
  libraryFineAmount: number;
  syncEvents: SyncAuditEvent[];

  submitGatePass: (pass: Omit<GatePassItem, 'id' | 'status' | 'createdAt'>) => void;
  reviewGatePass: (id: string, status: 'Approved' | 'Rejected', reviewer: string) => void;
  submitMessRebate: (rebate: Omit<MessRebateItem, 'id' | 'status'>) => void;
  reviewMessRebate: (id: string, status: 'Approved' | 'Rejected', reviewer: string) => void;
  markCourseAttendance: (courseCode: string, present: boolean, facultyName: string) => void;
  allocateHostelBed: (roomLabel: string, staffName: string) => void;
  clearLibraryFine: (staffName: string) => void;
  logGovernanceEvent: (actorName: string, action: string, details: string) => void;
}

const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

export const useCampusSyncStore = create<CampusSyncState>()(
  persist(
    (set) => ({
      gatePasses: [
        {
          id: 'GP-2026-104',
          studentName: 'Aarav Sharma',
          rollNo: '1024030440',
          destination: 'Chandigarh (Home Visit)',
          reason: 'Family weekend visit',
          outDate: '2026-12-04 17:00',
          inDate: '2026-12-06 20:00',
          status: 'Pending',
          createdAt: 'Today, 09:15 AM'
        },
        {
          id: 'GP-2026-098',
          studentName: 'Aarav Sharma',
          rollNo: '1024030440',
          destination: 'Patiala City Market',
          reason: 'Academic stationery & medical',
          outDate: '2026-11-28 15:00',
          inDate: '2026-11-28 19:30',
          status: 'Approved',
          reviewedBy: 'Warden R. K. Verma',
          createdAt: 'Nov 28, 2026'
        }
      ],
      messRebates: [
        {
          id: 'MR-2026-312',
          studentName: 'Aarav Sharma',
          rollNo: '1024030440',
          fromDate: '2026-12-10',
          toDate: '2026-12-15',
          days: 6,
          reason: 'Out-of-station hackathon participation',
          status: 'Pending'
        }
      ],
      attendanceRecords: [
        { courseCode: 'UCS503', courseName: 'Software Engineering', attended: 34, total: 36, lastMarkedBy: 'Dr. S. Sharma', lastMarkedAt: 'Today' },
        { courseCode: 'UCS411', courseName: 'Database Management Systems', attended: 29, total: 32, lastMarkedBy: 'Dr. P. Kaur', lastMarkedAt: 'Yesterday' },
        { courseCode: 'UCS303', courseName: 'Operating Systems', attended: 26, total: 35, lastMarkedBy: 'Prof. R. Mehta', lastMarkedAt: '2d ago' }
      ],
      hostelRoom: 'Hostel H · Block B · Room 304 (Bed B2)',
      libraryFineAmount: 120,
      syncEvents: [
        {
          id: 'EVT-1001',
          timestamp: '09:15:10',
          actorRole: 'Student',
          actorName: 'Aarav Sharma (1024030440)',
          targetRole: 'Staff (Warden)',
          domain: 'GatePass',
          action: 'GATE_PASS_SUBMITTED',
          details: 'Requested weekend out-pass GP-2026-104 to Chandigarh'
        },
        {
          id: 'EVT-1002',
          timestamp: '09:02:44',
          actorRole: 'Faculty',
          actorName: 'Dr. S. Sharma',
          targetRole: 'Student',
          domain: 'Academics',
          action: 'ATTENDANCE_COMMITTED',
          details: 'Logged lecture attendance for UCS503 Software Engineering'
        },
        {
          id: 'EVT-1003',
          timestamp: '08:45:12',
          actorRole: 'Staff',
          actorName: 'Warden R. K. Verma',
          targetRole: 'Student',
          domain: 'Hostel',
          action: 'BED_ALLOTMENT_SYNCED',
          details: 'Verified occupancy for Hostel H · Block B · Room 304'
        }
      ],

      submitGatePass: (pass) =>
        set((state) => {
          const newId = `GP-2026-${Math.floor(200 + Math.random() * 799)}`;
          const newItem: GatePassItem = {
            ...pass,
            id: newId,
            status: 'Pending',
            createdAt: `Today, ${nowTime()}`
          };
          const evt: SyncAuditEvent = {
            id: `EVT-${Date.now()}`,
            timestamp: nowTime(),
            actorRole: 'Student',
            actorName: `${pass.studentName} (${pass.rollNo})`,
            targetRole: 'Staff (Warden)',
            domain: 'GatePass',
            action: 'GATE_PASS_SUBMITTED',
            details: `Submitted ${newId} to ${pass.destination} (${pass.reason})`
          };
          return {
            gatePasses: [newItem, ...state.gatePasses],
            syncEvents: [evt, ...state.syncEvents].slice(0, 30)
          };
        }),

      reviewGatePass: (id, status, reviewer) =>
        set((state) => {
          const target = state.gatePasses.find((g) => g.id === id);
          const evt: SyncAuditEvent = {
            id: `EVT-${Date.now()}`,
            timestamp: nowTime(),
            actorRole: 'Staff',
            actorName: reviewer,
            targetRole: 'Student',
            domain: 'GatePass',
            action: status === 'Approved' ? 'GATE_PASS_APPROVED' : 'GATE_PASS_REJECTED',
            details: `${status} ${id} for ${target?.studentName || 'Student'}`
          };
          return {
            gatePasses: state.gatePasses.map((g) =>
              g.id === id ? { ...g, status, reviewedBy: reviewer } : g
            ),
            syncEvents: [evt, ...state.syncEvents].slice(0, 30)
          };
        }),

      submitMessRebate: (rebate) =>
        set((state) => {
          const newId = `MR-2026-${Math.floor(400 + Math.random() * 599)}`;
          const newItem: MessRebateItem = {
            ...rebate,
            id: newId,
            status: 'Pending'
          };
          const evt: SyncAuditEvent = {
            id: `EVT-${Date.now()}`,
            timestamp: nowTime(),
            actorRole: 'Student',
            actorName: `${rebate.studentName} (${rebate.rollNo})`,
            targetRole: 'Staff (Mess Supervisor)',
            domain: 'Mess',
            action: 'MESS_REBATE_REQUESTED',
            details: `Requested ${rebate.days}-day rebate (${rebate.fromDate} to ${rebate.toDate})`
          };
          return {
            messRebates: [newItem, ...state.messRebates],
            syncEvents: [evt, ...state.syncEvents].slice(0, 30)
          };
        }),

      reviewMessRebate: (id, status, reviewer) =>
        set((state) => {
          const evt: SyncAuditEvent = {
            id: `EVT-${Date.now()}`,
            timestamp: nowTime(),
            actorRole: 'Staff',
            actorName: reviewer,
            targetRole: 'Student',
            domain: 'Mess',
            action: status === 'Approved' ? 'MESS_REBATE_APPROVED' : 'MESS_REBATE_REJECTED',
            details: `${status} mess rebate ${id}`
          };
          return {
            messRebates: state.messRebates.map((r) =>
              r.id === id ? { ...r, status, reviewedBy: reviewer } : r
            ),
            syncEvents: [evt, ...state.syncEvents].slice(0, 30)
          };
        }),

      markCourseAttendance: (courseCode, present, facultyName) =>
        set((state) => {
          const evt: SyncAuditEvent = {
            id: `EVT-${Date.now()}`,
            timestamp: nowTime(),
            actorRole: 'Faculty',
            actorName: facultyName,
            targetRole: 'Student',
            domain: 'Academics',
            action: 'LECTURE_ATTENDANCE_LOGGED',
            details: `Marked ${present ? 'PRESENT' : 'ABSENT'} in ${courseCode} (synced to Student dashboard)`
          };
          return {
            attendanceRecords: state.attendanceRecords.map((a) =>
              a.courseCode === courseCode
                ? {
                    ...a,
                    attended: a.attended + (present ? 1 : 0),
                    total: a.total + 1,
                    lastMarkedBy: facultyName,
                    lastMarkedAt: `Today, ${nowTime()}`
                  }
                : a
            ),
            syncEvents: [evt, ...state.syncEvents].slice(0, 30)
          };
        }),

      allocateHostelBed: (roomLabel, staffName) =>
        set((state) => {
          const evt: SyncAuditEvent = {
            id: `EVT-${Date.now()}`,
            timestamp: nowTime(),
            actorRole: 'Staff',
            actorName: staffName,
            targetRole: 'Student',
            domain: 'Hostel',
            action: 'HOSTEL_BED_ALLOTTED',
            details: `Assigned ${roomLabel} (synced to Student residency profile)`
          };
          return {
            hostelRoom: roomLabel,
            syncEvents: [evt, ...state.syncEvents].slice(0, 30)
          };
        }),

      clearLibraryFine: (staffName) =>
        set((state) => {
          const evt: SyncAuditEvent = {
            id: `EVT-${Date.now()}`,
            timestamp: nowTime(),
            actorRole: 'Staff',
            actorName: staffName,
            targetRole: 'Student',
            domain: 'Library',
            action: 'LIBRARY_FINE_CLEARED',
            details: `Cleared Rs. ${state.libraryFineAmount} fine (enrollment hold lifted)`
          };
          return {
            libraryFineAmount: 0,
            syncEvents: [evt, ...state.syncEvents].slice(0, 30)
          };
        }),

      logGovernanceEvent: (actorName, action, details) =>
        set((state) => ({
          syncEvents: [
            {
              id: `EVT-${Date.now()}`,
              timestamp: nowTime(),
              actorRole: 'Admin',
              actorName,
              targetRole: 'All Campus Roles',
              domain: 'Governance',
              action,
              details
            },
            ...state.syncEvents
          ].slice(0, 30)
        }))
    }),
    {
      name: 'unicore-campus-sync-v1'
    }
  )
);
