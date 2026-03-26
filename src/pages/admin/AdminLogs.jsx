import { useState, useEffect, useCallback } from 'react';
import { RefreshCw, Activity } from 'lucide-react';
import AppLayout from '../../components/AppLayout';
import Topbar from '../../components/Topbar';
import Pagination from '../../components/Pagination';
import { DotsLoader } from '../../components/DotsLoader';
import { getAdminLogs } from '../../api';
import { format } from 'date-fns';

const ACTION_COLOR = {
  UPDATE_STATUS: { bg: '#dbeafe', color: '#1e40af' },
  UPDATE_USER:   { bg: '#ede9fe', color: '#5b21b6' },
  DELETE:        { bg: '#fee2e2', color: '#b91c1c' },
};

export default function AdminLogs() {
  const [logs, setLogs]     = useState([]);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage]     = useState(1);
  const [pages, setPages]   = useState(1);
  const [total, setTotal]   = useState(0);
  const [filters, setFilters] = useState({ admin_id: '', item_type: '', date_from: '', date_to: '' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getAdminLogs({ ...filters, page, limit: 20 });
      setLogs(data.data || []);
      setAdmins(data.admins || []);
      setPages(data.pagination?.pages || 1);
      setTotal(data.pagination?.total || 0);
    } catch { setLogs([]); }
    finally { setLoading(false); }
  }, [filters, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [filters]);

  const setF = k => e => setFilters(f => ({ ...f, [k]: e.target.value }));

  return (
    <AppLayout>
      {({ collapsed, setCollapsed }) => (
        <>
          <Topbar collapsed={collapsed} setCollapsed={setCollapsed} title="Activity Logs" subtitle={`Full audit trail of admin actions — ${total} total`} />
          <div className="page-wrapper">
            <div className="filter-bar">
              <div className="form-group" style={{ minWidth: 180 }}>
                <label className="form-label">Admin</label>
                <select value={filters.admin_id} onChange={setF('admin_id')}>
                  <option value="">All Admins</option>
                  {admins.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ minWidth: 160 }}>
                <label className="form-label">Item Type</label>
                <select value={filters.item_type} onChange={setF('item_type')}>
                  <option value="">All Types</option>
                  <option value="lost">Lost Items</option>
                  <option value="found">Found Items</option>
                  <option value="user">Users</option>
                </select>
              </div>
              <div className="form-group" style={{ minWidth: 140 }}>
                <label className="form-label">From Date</label>
                <input type="date" value={filters.date_from} onChange={setF('date_from')} />
              </div>
              <div className="form-group" style={{ minWidth: 140 }}>
                <label className="form-label">To Date</label>
                <input type="date" value={filters.date_to} onChange={setF('date_to')} />
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                <button className="btn btn-ghost btn-sm" onClick={() => setFilters({ admin_id:'', item_type:'', date_from:'', date_to:'' })}>Clear</button>
                <button className="btn btn-primary btn-sm" onClick={load}><RefreshCw size={14} /></button>
              </div>
            </div>

            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Admin</th>
                      <th>Action</th>
                      <th>Item Type</th>
                      <th>Item ID</th>
                      <th>Old Value</th>
                      <th>New Value</th>
                      <th>Notes</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? Array(10).fill(0).map((_, i) => (
                      <tr key={i}>{Array(9).fill(0).map((_,j) => <td key={j}><div className="skeleton" style={{ height: 18 }} /></td>)}</tr>
                    )) : logs.length === 0 ? (
                      <tr>
                        <td colSpan={9} style={{ textAlign: 'center', padding: '48px', color: 'var(--gray-400)' }}>
                          <Activity size={36} style={{ opacity: .3, marginBottom: 8 }} />
                          <p>No activity logs found</p>
                        </td>
                      </tr>
                    ) : logs.map((log, i) => {
                      const ac = ACTION_COLOR[log.action] || { bg: 'var(--gray-100)', color: 'var(--gray-600)' };
                      return (
                        <tr key={log.id}>
                          <td style={{ color: 'var(--gray-400)', fontSize: '.8rem' }}>{log.id}</td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <div style={{
                                width: 30, height: 30, borderRadius: '50%',
                                background: 'linear-gradient(135deg,var(--blue-light),var(--teal))',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white', fontWeight: 700, fontSize: '.75rem', flexShrink: 0
                              }}>
                                {log.admin_name?.[0]?.toUpperCase()}
                              </div>
                              <div>
                                <div style={{ fontWeight: 600, fontSize: '.82rem' }}>{log.admin_name}</div>
                                <div style={{ fontSize: '.72rem', color: 'var(--gray-400)' }}>{log.admin_email}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span style={{ padding: '3px 10px', borderRadius: 99, fontSize: '.72rem', fontWeight: 700, background: ac.bg, color: ac.color, whiteSpace: 'nowrap' }}>
                              {log.action.replace(/_/g, ' ')}
                            </span>
                          </td>
                          <td style={{ textTransform: 'capitalize', fontSize: '.82rem', color: 'var(--gray-600)' }}>{log.item_type}</td>
                          <td style={{ fontFamily: 'monospace', fontSize: '.82rem', color: 'var(--gray-600)' }}>#{log.item_id}</td>
                          <td style={{ fontSize: '.78rem', color: 'var(--red)', fontWeight: 500 }}>{log.old_value || '—'}</td>
                          <td style={{ fontSize: '.78rem', color: 'var(--green)', fontWeight: 500 }}>{log.new_value || '—'}</td>
                          <td style={{ fontSize: '.75rem', color: 'var(--gray-500)', maxWidth: 200 }}>
                            <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {log.details || '—'}
                            </div>
                          </td>
                          <td style={{ fontSize: '.75rem', color: 'var(--gray-500)', whiteSpace: 'nowrap' }}>
                            {format(new Date(log.created_at), 'dd MMM yy, HH:mm')}
                          </td>
                        </tr>
                      );
                    })}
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
