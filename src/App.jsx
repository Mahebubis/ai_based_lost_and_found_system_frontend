import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DotsLoader } from './components/DotsLoader';
import AuthPage from './pages/auth/AuthPage';
import UserDashboard from './pages/user/UserDashboard';
import ReportLost from './pages/user/ReportLost';
import ReportFound from './pages/user/ReportFound';
import MyItems from './pages/user/MyItems';
import Profile from './pages/user/Profile';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminItems from './pages/admin/AdminItems';
import AdminUsers from './pages/admin/AdminUsers';
import AdminLogs from './pages/admin/AdminLogs';

function PrivateRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:16 }}>
      <div style={{ fontSize:'2.5rem' }}>🔍</div>
      <DotsLoader size="lg" />
    </div>
  );
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ style:{ fontFamily:'Sora,sans-serif', fontSize:'.875rem', fontWeight:500, borderRadius:10, boxShadow:'0 8px 24px rgba(0,0,0,0.12)' } }} />
        <Routes>
          <Route path="/login" element={<PublicRoute><AuthPage /></PublicRoute>} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/dashboard"    element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
          <Route path="/report-lost"  element={<PrivateRoute><ReportLost /></PrivateRoute>} />
          <Route path="/report-found" element={<PrivateRoute><ReportFound /></PrivateRoute>} />
          <Route path="/my-items"     element={<PrivateRoute><MyItems /></PrivateRoute>} />
          <Route path="/profile"      element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/admin/dashboard"   element={<PrivateRoute adminOnly><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/lost-items"  element={<PrivateRoute adminOnly><AdminItems type="lost"  /></PrivateRoute>} />
          <Route path="/admin/found-items" element={<PrivateRoute adminOnly><AdminItems type="found" /></PrivateRoute>} />
          <Route path="/admin/users"       element={<PrivateRoute adminOnly><AdminUsers /></PrivateRoute>} />
          <Route path="/admin/logs"        element={<PrivateRoute adminOnly><AdminLogs /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
