import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { verifyToken, logout as apiLogout } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const token = localStorage.getItem('lf_token');
    if (!token) { setLoading(false); return; }
    try {
      const { data } = await verifyToken();
      if (data.success) setUser(data.user);
      else { localStorage.removeItem('lf_token'); localStorage.removeItem('lf_user'); }
    } catch {
      localStorage.removeItem('lf_token');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const signIn = (token, userData) => {
    localStorage.setItem('lf_token', token);
    localStorage.setItem('lf_user', JSON.stringify(userData));
    setUser(userData);
  };

  const signOut = async () => {
    try { await apiLogout(); } catch {}
    localStorage.removeItem('lf_token');
    localStorage.removeItem('lf_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut, reload: load }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
