import { useState, useEffect, useCallback } from 'react';
import { RefreshCw, Image, Edit3, Trash2 } from "lucide-react";
import AppLayout from '../../components/AppLayout';
import Topbar from '../../components/Topbar';
import { StatusBadge } from '../../components/StatusBadge';
import Pagination from '../../components/Pagination';
import { DotsLoader } from '../../components/DotsLoader';
import { getLostItems, getFoundItems, updateLostItem, updateFoundItem, deleteLostItem, deleteFoundItem } from "../../api";
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const UPLOAD = 'http://localhost/lost-found/backend/uploads/';

function StatusModal({ item, type, onClose, onSave }) {
  const [status, setStatus] = useState(item.status);
  const [notes, setNotes]   = useState(item.admin_notes || '');
  const [saving, setSaving] = useState(false);

  const statuses = type === 'lost'
    ? ['lost','found','claimed']
    : ['unclaimed','matched','returned'];

  const handleSave = async () => {
    setSaving(true);
    try {
      const fn = type === 'lost' ? updateLostItem : updateFoundItem;
      const { data } = await fn({ id: item.id, status, admin_notes: notes });
      if (data.success) { toast.success('Updated!'); onSave(); onClose(); }
      else toast.error(data.message);
    } catch { toast.error('Update failed.'); }
    finally { setSaving(false); }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
      <div className="card fade-in" style={{ width: 440, padding: 28 }}>
        <h3 style={{ fontWeight: 700, marginBottom: 18 }}>Update Status</h3>
        <p style={{ fontSize: '.85rem', color: 'var(--gray-500)', marginBottom: 20 }}>
          Item: <strong>{item.item_name}</strong>
        </p>
        <div className="form-group" style={{ marginBottom: 16 }}>
          <label className="form-label">New Status</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {statuses.map(s => (
              <button key={s} type="button"
                onClick={() => setStatus(s)}
                className={`btn btn-sm ${status === s ? 'btn-primary' : 'btn-ghost'}`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="form-group" style={{ marginBottom: 20 }}>
          <label className="form-label">Admin Notes</label>
          <textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Add notes about this update..." style={{ resize: 'vertical' }} />
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? <DotsLoader /> : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminItems({ type = 'lost' }) {
  const isLost   = type === 'lost';
  const title    = isLost ? 'Lost Items' : 'Found Items';
  const fetchFn  = isLost ? getLostItems : getFoundItems;

  const [items, setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage]     = useState(1);
  const [pages, setPages]   = useState(1);
  const [total, setTotal]   = useState(0);
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({ status: '', category: '', search: '', date_from: '', date_to: '' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await fetchFn({ ...filters, page, limit: 15 });
      setItems(data.data || []);
      setPages(data.pagination?.pages || 1);
      setTotal(data.pagination?.total || 0);
    } catch { setItems([]); }
    finally { setLoading(false); }
  }, [type, filters, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [filters, type]);

  const setF = k => e => setFilters(f => ({ ...f, [k]: e.target.value }));
  const statuses = isLost ? ['lost','found','claimed'] : ['unclaimed','matched','returned'];

  return (
    <AppLayout>
      {({ collapsed, setCollapsed }) => (
        <>
          {editing && <StatusModal item={editing} type={type} onClose={() => setEditing(null)} onSave={load} />}
          <Topbar collapsed={collapsed} setCollapsed={setCollapsed} title={title} subtitle={`Manage all ${type} item reports — ${total} total`} />
          <div className="page-wrapper">
            <div className="filter-bar">
              <div className="form-group" style={{ flex: 2, minWidth: 200 }}>
                <label className="form-label">Search</label>
                <input placeholder="Item name or description..." value={filters.search} onChange={setF('search')} />
              </div>
              <div className="form-group" style={{ minWidth: 150 }}>
                <label className="form-label">Status</label>
                <select value={filters.status} onChange={setF('status')}>
                  <option value="">All Statuses</option>
                  {statuses.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ minWidth: 150 }}>
                <label className="form-label">Category</label>
                <input placeholder="Category..." value={filters.category} onChange={setF('category')} />
              </div>
              <div className="form-group" style={{ minWidth: 140 }}>
                <label className="form-label">From</label>
                <input type="date" value={filters.date_from} onChange={setF('date_from')} />
              </div>
              <div className="form-group" style={{ minWidth: 140 }}>
                <label className="form-label">To</label>
                <input type="date" value={filters.date_to} onChange={setF('date_to')} />
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                <button className="btn btn-ghost btn-sm" onClick={() => setFilters({ status:'',category:'',search:'',date_from:'',date_to:'' })}>Clear</button>
                <button className="btn btn-primary btn-sm" onClick={load}><RefreshCw size={14} /></button>
              </div>
            </div>

            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Item Details</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>{isLost ? 'Reporter' : 'Finder'}</th>
                      <th>Contact</th>
                      <th>Location</th>
                      {!isLost && <th>Match %</th>}
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? Array(8).fill(0).map((_, i) => (
                      <tr key={i}>{Array(isLost ? 9 : 10).fill(0).map((_,j) => (
                        <td key={j}><div className="skeleton" style={{ height: 20 }} /></td>
                      ))}</tr>
                    )) : items.length === 0 ? (
                      <tr><td colSpan={isLost ? 9 : 10} style={{ textAlign: 'center', padding: '48px', color: 'var(--gray-400)' }}>No items found</td></tr>
                    ) : items.map(item => (
                      <tr key={item.id}>
                        <td>
                          {item.image_url
                            ? <img src={item.image_url} alt="" className="img-thumb" style={{ cursor: 'pointer' }} onClick={() => window.open(item.image_url, '_blank')} />
                            : <div className="img-placeholder"><Image size={18} /></div>
                          }
                        </td>
                        <td>
                          <div style={{ fontWeight: 600, color: 'var(--gray-900)', fontSize: '.88rem' }}>{item.item_name}</div>
                          {item.description && <div style={{ fontSize: '.75rem', color: 'var(--gray-400)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.description}</div>}
                        </td>
                        <td>
                          <span style={{ background: 'var(--gray-100)', padding: '3px 10px', borderRadius: 99, fontSize: '.75rem', color: 'var(--gray-600)', whiteSpace: 'nowrap' }}>
                            {item.category}
                          </span>
                        </td>
                        <td><StatusBadge status={item.status} /></td>
                        <td style={{ fontSize: '.82rem', color: 'var(--gray-700)' }}>
                          <div style={{ fontWeight: 600 }}>{item.reporter_name || item.finder_name}</div>
                          <div style={{ color: 'var(--gray-400)', fontSize: '.72rem' }}>{item.reporter_email || item.finder_email}</div>
                        </td>
                        <td style={{ fontSize: '.82rem', color: 'var(--gray-600)', whiteSpace: 'nowrap' }}>
                          {item.contact_number || item.reporter_mobile || item.finder_mobile || '—'}
                        </td>
                        <td style={{ fontSize: '.78rem', color: 'var(--gray-500)' }}>{item.location || '—'}</td>
                        {!isLost && (
                          <td>
                            {item.match_score
                              ? <span style={{ color: 'var(--green)', fontWeight: 700 }}>{Math.round(item.match_score * 100)}%</span>
                              : <span style={{ color: 'var(--gray-300)' }}>—</span>
                            }
                          </td>
                        )}
                        <td style={{ fontSize: '.78rem', color: 'var(--gray-500)', whiteSpace: 'nowrap' }}>
                          {format(new Date(item.created_at), 'dd MMM yy')}
                        </td>
                        <td>
                          <div style={{ display:'flex', gap:6 }}>
                            <button className="btn btn-ghost btn-sm" onClick={() => setEditing(item)}>
                              <Edit3 size={13} /> Edit
                            </button>
                            <button
                              className="btn btn-sm"
                              style={{ background:'var(--red-light)', color:'var(--red)', padding:'6px 10px' }}
                              onClick={async () => {
                                if (!window.confirm(`Delete "${item.item_name}"?`)) return;
                                const fn = isLost ? deleteLostItem : deleteFoundItem;
                                const { data } = await fn({ id: item.id });
                                if (data.success) { toast.success('Deleted.'); load(); }
                                else toast.error(data.message);
                              }}
                              title="Delete"
                            >
                              <Trash2 size={13} />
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
