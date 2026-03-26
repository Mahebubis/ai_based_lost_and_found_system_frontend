import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, PackageSearch, PackageCheck, Users,
  ClipboardList, LogOut, ChevronLeft, ChevronRight,
  Search, Bell, UserCircle, Settings, FileBarChart
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ADMIN_NAV = [
  { to: '/admin/dashboard',    icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/lost-items',   icon: PackageSearch,   label: 'Lost Items' },
  { to: '/admin/found-items',  icon: PackageCheck,    label: 'Found Items' },
  { to: '/admin/users',        icon: Users,           label: 'Users' },
  { to: '/admin/logs',         icon: ClipboardList,   label: 'Activity Logs' },
];

const USER_NAV = [
  { to: '/dashboard',      icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/report-lost',    icon: PackageSearch,   label: 'Report Lost' },
  { to: '/report-found',   icon: PackageCheck,    label: 'Report Found' },
  { to: '/my-items',       icon: FileBarChart,    label: 'My Reports' },
  { to: '/profile',        icon: UserCircle,      label: 'Profile' },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const nav = user?.role === 'admin' ? ADMIN_NAV : USER_NAV;

  const handleLogout = async () => {
    await signOut();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && (
        <div
          onClick={() => setCollapsed(true)}
          style={{
            display: 'none',
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.4)', zIndex: 49
          }}
          className="mobile-overlay"
        />
      )}

      <aside style={{
        position: 'fixed', top: 0, left: 0, bottom: 0,
        width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-w)',
        background: 'var(--navy)',
        transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex', flexDirection: 'column',
        zIndex: 50, overflow: 'hidden',
        boxShadow: '4px 0 24px rgba(15,31,61,0.3)'
      }}>

        {/* Logo */}
        <div style={{
          padding: collapsed ? '20px 0' : '24px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', gap: 12,
          justifyContent: collapsed ? 'center' : 'space-between',
          minHeight: 72
        }}>
          {!collapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'linear-gradient(135deg,var(--blue-light),var(--sky))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem', flexShrink: 0
              }}>🔍</div>
              <div>
                <div style={{ color: 'white', fontWeight: 800, fontSize: '.95rem', lineHeight: 1.2 }}>Lost&Found</div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '.68rem', letterSpacing: '.5px' }}>AI SYSTEM</div>
              </div>
            </div>
          )}
          {collapsed && (
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'linear-gradient(135deg,var(--blue-light),var(--sky))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.2rem'
            }}>🔍</div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              width: 28, height: 28, borderRadius: 8,
              background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: 'none', flexShrink: 0,
              transition: 'var(--transition)'
            }}
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* User pill */}
        {!collapsed && (
          <div style={{
            margin: '16px 16px 8px',
            padding: '12px 14px',
            background: 'rgba(255,255,255,0.06)',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', gap: 10
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg,var(--blue-light),var(--teal))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, color: 'white', fontSize: '.9rem', flexShrink: 0
            }}>
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ color: 'white', fontWeight: 600, fontSize: '.82rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.name}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '.7rem', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                {user?.role}
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav style={{ flex: 1, padding: '8px 12px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {!collapsed && (
            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '.65rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', padding: '8px 4px 4px', marginTop: 4 }}>
              Navigation
            </div>
          )}
          {nav.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              title={collapsed ? label : undefined}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center',
                gap: collapsed ? 0 : 11,
                padding: collapsed ? '11px 0' : '11px 12px',
                borderRadius: 10,
                textDecoration: 'none',
                justifyContent: collapsed ? 'center' : 'flex-start',
                background: isActive ? 'rgba(59,130,246,0.18)' : 'transparent',
                color: isActive ? 'var(--blue-light)' : 'rgba(255,255,255,0.6)',
                fontWeight: isActive ? 600 : 400,
                fontSize: '.87rem',
                transition: 'var(--transition)',
                borderLeft: isActive ? '3px solid var(--blue-light)' : '3px solid transparent',
                marginLeft: -3
              })}
            >
              <Icon size={18} strokeWidth={isActive => isActive ? 2.5 : 1.8} />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button
            onClick={handleLogout}
            title={collapsed ? 'Logout' : undefined}
            style={{
              width: '100%', display: 'flex', alignItems: 'center',
              gap: collapsed ? 0 : 11, padding: collapsed ? '11px 0' : '11px 12px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              borderRadius: 10, border: 'none',
              background: 'rgba(239,68,68,0.1)', color: '#fca5a5',
              fontFamily: 'inherit', fontSize: '.87rem', fontWeight: 500,
              cursor: 'pointer', transition: 'var(--transition)'
            }}
          >
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
