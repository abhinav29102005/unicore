import { create } from 'zustand';
import { api } from '../lib/api';

export interface UniversityConfigState {
  universityName: string;
  shortName: string;
  currentSemester: string;
  academicYear: string;
  cgpaScale: string;
  attendanceThreshold: string;
  currencyCode: string;
  supportEmail: string;
  loaded: boolean;
  loadConfig: () => Promise<void>;
  updateConfig: (patch: Partial<Omit<UniversityConfigState, 'loaded' | 'loadConfig' | 'updateConfig'>>) => Promise<void>;
}

export const useUniversityStore = create<UniversityConfigState>((set) => ({
  universityName: 'Thapar Institute of Engineering & Technology',
  shortName: 'TIET Patiala',
  currentSemester: 'Odd Semester (Aug – Dec 2026)',
  academicYear: '2026–27',
  cgpaScale: '10.00',
  attendanceThreshold: '75',
  currencyCode: 'INR',
  supportEmail: 'registrar@unicore.edu',
  loaded: false,

  loadConfig: async () => {
    try {
      const data = await api('/university/config');
      if (data && typeof data.universityName === 'string') {
        set({
          universityName: data.universityName,
          shortName: data.shortName ?? 'UniCore Campus',
          currentSemester: data.currentSemester ?? 'Current Term',
          academicYear: data.academicYear ?? '2026–27',
          cgpaScale: data.cgpaScale ?? '10.00',
          attendanceThreshold: data.attendanceThreshold ?? '75',
          currencyCode: data.currencyCode ?? 'INR',
          supportEmail: data.supportEmail ?? 'registrar@unicore.edu',
          loaded: true,
        });
      }
    } catch {
      set({ loaded: true });
    }
  },

  updateConfig: async (patch) => {
    const saved = await api('/admin/university/config', {
      method: 'POST',
      body: JSON.stringify(patch),
    });
    set({
      universityName: saved.universityName,
      shortName: saved.shortName,
      currentSemester: saved.currentSemester,
      academicYear: saved.academicYear,
      cgpaScale: saved.cgpaScale,
      attendanceThreshold: saved.attendanceThreshold,
      currencyCode: saved.currencyCode,
      supportEmail: saved.supportEmail,
    });
  },
}));
