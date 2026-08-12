import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from '@/lib/auth';
import PublicSite from '@/components/PublicSite';
import AdminLogin from '@/components/AdminLogin';
import AdminDashboard from '@/components/AdminDashboard';

function AdminRoute() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-white">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return session ? <AdminDashboard /> : <AdminLogin />;
}

function Router() {
  const getRoute = () => window.location.hash || window.location.pathname;
  const [path, setPath] = useState(getRoute);

  useEffect(() => {
    const onRouteChange = () => setPath(getRoute());
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  if (path === '/admin' || path === '#/admin') return <AdminRoute />;
  return <PublicSite />;
}

export default function App() {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
}
