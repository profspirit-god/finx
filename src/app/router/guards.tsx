import type { ReactElement } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/features/auth';
import { Skeleton } from '@/ui';

function LoadingScreen() {
  return (
    <div className="min-h-screen p-4 md:p-6 space-y-4">
      <Skeleton width="40%" height={32} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="glass p-4 space-y-2">
            <Skeleton width="40%" height={12} />
            <Skeleton width="70%" height={24} />
          </div>
        ))}
      </div>
      <Skeleton width="100%" height={200} rounded="lg" />
    </div>
  );
}

export function AuthGuard({ children }: { children: ReactElement }) {
  const state = useAuthStore((s) => s.state);
  const location = useLocation();

  if (state.status === 'loading') return <LoadingScreen />;

  if (state.status === 'needs-onboarding' && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />;
  }

  if (state.status === 'locked' && location.pathname !== '/lock') {
    return <Navigate to="/lock" replace />;
  }

  if (state.status === 'unlocked' && (location.pathname === '/onboarding' || location.pathname === '/lock')) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}