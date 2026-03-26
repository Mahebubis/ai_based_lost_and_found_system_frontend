import { useState, useEffect, useCallback } from 'react';
import { RefreshCw, UserCheck, UserX, ShieldCheck, UserCircle } from 'lucide-react';
import AppLayout from '../../components/AppLayout';
import Topbar from '../../components/Topbar';
import { StatusBadge } from '../../components/StatusBadge';
import Pagination from '../../components/Pagination';
import { DotsLoader } from '../../components/DotsLoader';
import { getAdminUsers, updateAdminUser } from '../../api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

export default function AdminUsers() {
  const [users, setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage]     = useState(1);
  const [pages, setPages]   = useState(1);
  const [total, setTotal]   = useState(0);
  const [filters, setFilters] = useState({ role: '', search: '' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getAdminUsers({ ...filters, page, limit: 15 });
      setUsers(data.data || []);
      setPages(data.pagination?.pages || 1);
      setTotal(data.pagination?.total || 0);
    } catch { setUsers([]); }
    finally { setLoading(false); }
  }, [filters, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [filters]);

  const setF  = k => e => setFilters(f => ({ ...f, [k]: e.target.value }));

  const toggleStatus = async (u) => {
    try {
      const { data } = await updateAdminUser({ id: u.id, is_active: u.is_active ? 0 : 1 });
      if (data.success) { toast.success(`User ${u.is_active ? 'deactivated' : 'activated'}`); load(); }
    } catch { toast.error('Failed to update.'); }
  };

  const toggleRole = async (u) => {
    const newRole = u.role === 'admin' ? 'user' : 'admin';
    try {
      const { data } = await updateAdminUser({ id: u.id, role: newRole });
      if (data.success) { toast.success(`Role changed to ${newRole}`); load(); }
    } catch { toast.error('Failed to update.'); }
  };

  return (
    <AppLayout>
      {({ collapsed, setCollapsed }) => (
        <>
          <Topbar collapsed={collapsed} setCollapsed={setCollapsed} title="User Management" subtitle={`Manage registered users — ${total} total`} />
          <div className="page-wrapper">
            <div className="filter-bar">
              <div className="form-group" style={{ flex: 2, minWidth: 220 }}>
                <label className="form-label">Search</label>
                <input placeholder="Name or email..." value={filters.search} onChange={setF('search')} />
              </div>
              <div className="form-group" style={{ minWidth: 150 }}>
                <label className="form-label">Role</label>
                <select value={filters.role} onChange={setF('role')}>
                  <option value="">All Roles</option>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                <button className="btn btn-ghost btn-sm" onClick={() => setFilters({ role:'', search:'' })}>Clear</button>
                <button className="btn btn-primary btn-sm" onClick={load}><RefreshCw size={14} /></button>
              </div>
            </div>

            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Contact</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Lost</th>
                      <th>Found</th>
                      <th>Joined</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? Array(8).fill(0).map((_, i) => (
                      <tr key={i}>{Array(8).fill(0).map((_,j) => <td key={j}><div className="skeleton" style={{ height: 20 }} /></td>)}</tr>
                    )) : users.length === 0 ? (
                      <tr><td colSpan={8} style={{ textAlign: 'center', padding: '48px', color: 'var(--gray-400)' }}>No users found</td></tr>
                    ) : users.map(u => (
                      <tr key={u.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{
                              width: 36, height: 36, borderRadius: '50%',
                              background: `linear-gradient(135deg, ${u.role === 'admin' ? '#8b5cf6,#ec4899' : 'var(--blue-light),var(--teal)'})`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: 'white', fontWeight: 700, fontSize: '.85rem', flexShrink: 0
                            }}>
                              {u.name?.[0]?.toUpperCase()}
                            </div>
                            <div>
                              <div style={{ fontWeight: 600, fontSize: '.88rem', color: 'var(--gray-900)' }}>{u.name}</div>
                              <div style={{ fontSize: '.75rem', color: 'var(--gray-400)' }}>#{u.id}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div style={{ fontSize: '.82rem', color: 'var(--gray-700)' }}>{u.email}</div>
                          <div style={{ fontSize: '.75rem', color: 'var(--gray-400)' }}>{u.mobile}</div>
                        </td>
                        <td><StatusBadge status={u.role} /></td>
                        <td>
                          <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: 5,
                            padding: '3px 10px', borderRadius: 99, fontSize: '.72rem', fontWeight: 600,
                            background: u.is_active ? 'var(--green-light)' : 'var(--red-light)',
                            color: u.is_active ? '#15803d' : '#b91c1c'
                          }}>
                            <span style={{ width: 6, height: 6, borderRadius: '50%', background: u.is_active ? 'var(--green)' : 'var(--red)' }} />
                            {u.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--red)' }}>{u.lost_count}</td>
                        <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--green)' }}>{u.found_count}</td>
                        <td style={{ fontSize: '.78rem', color: 'var(--gray-500)' }}>{format(new Date(u.created_at), 'dd MMM yy')}</td>
                        <td>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button
                              className={`btn btn-sm ${u.is_active ? 'btn-danger' : 'btn-green'}`}
                              onClick={() => toggleStatus(u)}
                              title={u.is_active ? 'Deactivate' : 'Activate'}
                              style={{ padding: '5px 10px' }}
                            >
                              {u.is_active ? <UserX size={13} /> : <UserCheck size={13} />}
                            </button>
                            <button
                              className="btn btn-sm btn-ghost"
                              onClick={() => toggleRole(u)}
                              title={`Make ${u.role === 'admin' ? 'User' : 'Admin'}`}
                              style={{ padding: '5px 10px' }}
                            >
                              <ShieldCheck size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination page={page} pages={pages} onPage={setPage} />
            </div>
          </div>
        </>
      )}
    </AppLayout>
  );
}
