import React from 'react';
import { RefreshCw, ArrowRight } from 'lucide-react';
import { useCampusSyncStore } from '../../store/campusSyncStore';

export function RoleSyncFeed({ currentRole }: { currentRole: 'Student' | 'Faculty' | 'Staff' | 'Admin' }) {
  const syncEvents = useCampusSyncStore((s) => s.syncEvents);
  const latest = syncEvents.slice(0, 3);

  const badgeColors: Record<string, string> = {
    Student: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    Faculty: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
    Staff: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    Admin: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  };

  return (
    <div className="rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Live Cross-Role Sync Bus · {currentRole} Scope
          </h3>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
          <RefreshCw size={11} />
          Synced across Student · Faculty · Staff · Admin
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {latest.map((ev) => (
          <div
            key={ev.id}
            className="rounded-lg border border-[var(--border-color)]/70 bg-[var(--bg-color)] px-3 py-2 text-xs flex flex-col gap-1"
          >
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${badgeColors[ev.actorRole] || ''}`}>
                  {ev.actorRole}
                </span>
                <ArrowRight size={10} className="text-[var(--text-muted)] shrink-0" />
                <span className="text-[10px] font-semibold text-[var(--text-color)] truncate">
                  {ev.targetRole}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[var(--text-muted)] shrink-0">{ev.timestamp}</span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] line-clamp-1">{ev.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
