import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useAppStore } from '@/store/useStore';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true, state: { from: location.pathname } });
    }
  }, [isAuthenticated, navigate, location.pathname]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex relative bg-space-gradient starfield">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 min-w-0 p-6 relative z-10">
          <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
            <div className="absolute -top-32 right-1/4 w-96 h-96 rounded-full bg-aurora-500/5 blur-3xl" />
            <div className="absolute top-1/3 -left-32 w-80 h-80 rounded-full bg-ion-500/5 blur-3xl" />
            <div className="absolute -bottom-32 right-1/3 w-96 h-96 rounded-full bg-space-500/10 blur-3xl" />
          </div>
          <div className="mx-auto max-w-[1680px] animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
