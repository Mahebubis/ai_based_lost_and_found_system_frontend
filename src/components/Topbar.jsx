import { Menu, Bell, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Topbar({ collapsed, setCollapsed, title, subtitle }) {
  const { user } = useAuth();

  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 40,
      background: 'rgba(248,250,252,0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--gray-200)',
      padding: '14px 32px',
      display: 'flex', alignItems: 'center', gap: 16
    }}>
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="btn btn-ghost btn-icon"
        style={{ display: 'none' }}
      >
        <Menu size={20} />
      </button>

      <div style={{ flex: 1 }}>
        {title && <h1 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--gray-900)', lineHeight: 1.2 }}>{title}</h1>}
        {subtitle && <p style={{ fontSize: '.78rem', color: 'var(--gray-500)', marginTop: 2 }}>{subtitle}</p>}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '6px 14px', background: 'white',
          borderRadius: 99, border: '1px solid var(--gray-200)',
          fontSize: '.82rem', color: 'var(--gray-600)'
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: 'linear-gradient(135deg,var(--blue-light),var(--teal))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, color: 'white', fontSize: '.8rem'
          }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <span style={{ fontWeight: 600 }}>{user?.name}</span>
          <span className={`badge badge-${user?.role}`} style={{ padding: '2px 8px' }}>{user?.role}</span>
        </div>
      </div>
    </div>
  );
}
