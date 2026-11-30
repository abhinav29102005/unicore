import React, { useEffect } from 'react';
import { api } from './lib/api';
import { useAuthStore } from './store/authStore';
import { useUniversityStore } from './store/universityStore';
import { RouterProvider } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { queryClient } from './lib/queryClient';
import { router } from './router';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-color)] text-[var(--text-color)]">
          <div className="max-w-md w-full p-6 border-2 border-[var(--border-color)] bg-[var(--surface-color)] shadow-[var(--brutal-shadow)] space-y-4">
            <h1 className="text-xl font-extrabold">UniCore Recovery Guard</h1>
            <p className="text-xs font-mono text-[var(--text-muted)]">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-xs font-bold border-2 border-[var(--border-color)] bg-[#00e572] text-[#09090b] shadow-[var(--brutal-shadow-sm)]"
            >
              Reload Campus Portal
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const ready = useAuthStore((s) => s.ready);
  const loadUniversityConfig = useUniversityStore((s) => s.loadConfig);

  useEffect(() => {
    loadUniversityConfig();
    api('/auth/me')
      .then((data) => useAuthStore.getState().login(data.user, data.sampleData))
      .catch(() => useAuthStore.getState().initialized());
  }, [loadUniversityConfig]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 bg-[var(--bg-color)] text-[var(--text-color)] font-mono text-sm font-bold">
        Connecting to UniCore Campus Kernel…
      </div>
    );
  }

  return (
    <AppErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toaster position="top-right" />
      </QueryClientProvider>
    </AppErrorBoundary>
  );
}

export default App;
