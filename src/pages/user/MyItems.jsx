import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageSearch, PackageCheck, RefreshCw, Image, Trash2, AlertTriangle } from 'lucide-react';
import AppLayout from '../../components/AppLayout';
import Topbar from '../../components/Topbar';
import { StatusBadge } from '../../components/StatusBadge';
import Pagination from '../../components/Pagination';
import { getLostItems, getFoundItems, deleteLostItem, deleteFoundItem } from '../../api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

function ConfirmModal({ item, onConfirm, onClose }) {
  const [loading, setLoading] = useState(false);
  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', backdropFilter:'blur(4px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:200 }}>
      <div className="card fade-in" style={{ width:400, padding:28, textAlign:'center' }}>
        <div style={{ width:56, height:56, borderRadius:'50%', background:'var(--red-light)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
          <AlertTriangle size={26} color="var(--red)" />
        </div>
        <h3 style={{ fontWeight:700, marginBottom:8 }}>Delete Report?</h3>
        <p style={{ color:'var(--gray-500)', fontSize:'.88rem', marginBottom:24, lineHeight:1.6 }}>
          Are you sure you want to delete <strong>"{item.item_name}"</strong>? This action cannot be undone.
        </p>
        <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger" onClick={async () => { setLoading(true); await onConfirm(); setLoading(false); }} disabled={loading}>
            {loading ? '...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MyItems() {
  const [sp] = useSearchParams();
  const [tab, setTab]         = useState(sp.get('tab') || 'lost');
  const [items, setItems]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage]       = useState(1);
  const [pages, setPages]     = useState(1);
  const [total, setTotal]     = useState(0);
  const [delItem, setDelItem] = useState(null);
  const [filters, setFilters] = useState({ status:'', category:'', search:'', date_from:'', date_to:'' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const fn = tab === 'lost' ? getLostItems : getFoundItems;
      const { data } = await fn({ ...filters, page, limit:10 });
      setItems(data.data || []);
      setPages(data.pagination?.pages || 1);
      setTotal(data.pagination?.total || 0);
    } catch { setItems([]); }
    finally { setLoading(false); }
  }, [tab, filters, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [tab, filters]);

  const setF = k => e => setFilters(f => ({ ...f, [k]: e.target.value }));

  const handleDelete = async () => {
    try {
      const fn = tab === 'lost' ? deleteLostItem : deleteFoundItem;
      const { data } = await fn({ id: delItem.id });
      if (data.success) { toast.success('Report deleted.'); setDelItem(null); load(); }
      else toast.error(data.message);
    } catch { toast.error('Delete failed.'); }
  };

  const statuses = tab === 'lost'
    ? ['lost','found','claimed']
    : ['unclaimed','matched','returned'];

  return (
    <AppLayout>
      {({ collapsed, setCollapsed }) => (
        <>
          {delItem && <ConfirmModal item={delItem} onConfirm={handleDelete} onClose={() => setDelItem(null)} />}
          <Topbar collapsed={collapsed} setCollapsed={setCollapsed}
            title="My Reports" subtitle={`${total} total reports`} />
          <div className="page-wrapper">

            <div className="tabs" style={{ marginBottom:20, maxWidth:300 }}>
              <button className={`tab-btn ${tab==='lost'?'active':''}`} onClick={() => setTab('lost')}>
                <PackageSearch size={14} style={{ marginRight:5 }} />Lost ({tab==='lost'?total:'...'})
              </button>
              <button className={`tab-btn ${tab==='found'?'active':''}`} onClick={() => setTab('found')}>
                <PackageCheck size={14} style={{ marginRight:5 }} />Found ({tab==='found'?total:'...'})
              </button>
            </div>

            <div className="filter-bar">
              <div className="form-group" style={{ flex:2, minWidth:200 }}>
                <label className="form-label">Search</label>
                <input placeholder="Search by name..." value={filters.search} onChange={setF('search')} />
              </div>
              <div className="form-group" style={{ minWidth:140 }}>
                <label className="form-label">Status</label>
                <select value={filters.status} onChange={setF('status')}>
                  <option value="">All</option>
                  {statuses.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ minWidth:130 }}>
                <label className="form-label">Category</label>
                <input placeholder="Category..." value={filters.category} onChange={setF('category')} />
              </div>
              <div className="form-group" style={{ minWidth:130 }}>
                <label className="form-label">From</label>
                <input type="date" value={filters.date_from} onChange={setF('date_from')} />
              </div>
              <div className="form-group" style={{ minWidth:130 }}>
                <label className="form-label">To</label>
                <input type="date" value={filters.date_to} onChange={setF('date_to')} />
              </div>
              <div style={{ display:'flex', gap:8, alignItems:'flex-end' }}>
                <button className="btn btn-ghost btn-sm" onClick={() => setFilters({ status:'',category:'',search:'',date_from:'',date_to:'' })}>Clear</button>
                <button className="btn btn-primary btn-sm" onClick={load}><RefreshCw size={13}/></button>
              </div>
            </div>

            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Item Name</th>
                      <th>Category</th>
                      <th>Status</th>
                      {tab==='found' && <th>Match</th>}
                      <th>Location</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? Array(6).fill(0).map((_,i) => (
                      <tr key={i}>{Array(tab==='found'?8:7).fill(0).map((_,j) => <td key={j}><div className="skeleton" style={{ height:18 }}/></td>)}</tr>
                    )) : items.length === 0 ? (
                      <tr>
                        <td colSpan={tab==='found'?8:7} style={{ textAlign:'center', padding:'48px', color:'var(--gray-400)' }}>
                          <div style={{ fontSize:'2.5rem', marginBottom:8 }}>📭</div>
                          <p>No {tab} reports found</p>
                        </td>
                      </tr>
                    ) : items.map(item => (
                      <tr key={item.id}>
                        <td>
                          {item.image_url
                            ? <img src={item.image_url} alt="" className="img-thumb" style={{ cursor:'pointer' }} onClick={() => window.open(item.image_url,'_blank')} />
                            : <div className="img-placeholder"><Image size={16}/></div>
                          }
                        </td>
                        <td>
                          <div style={{ fontWeight:600, color:'var(--gray-900)', fontSize:'.88rem' }}>{item.item_name}</div>
                          {item.description && <div style={{ fontSize:'.72rem', color:'var(--gray-400)', maxWidth:180, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.description}</div>}
                        </td>
                        <td>
                          <span style={{ background:'var(--gray-100)', padding:'3px 10px', borderRadius:99, fontSize:'.74rem', color:'var(--gray-600)' }}>{item.category}</span>
                        </td>
                        <td><StatusBadge status={item.status} /></td>
                        {tab==='found' && (
                          <td>
                            {item.match_score
                              ? <span style={{ color:'var(--green)', fontWeight:700, fontSize:'.85rem' }}>{Math.round(item.match_score*100)}%</span>
                              : <span style={{ color:'var(--gray-300)' }}>—</span>}
                          </td>
                        )}
                        <td style={{ fontSize:'.8rem', color:'var(--gray-500)' }}>{item.location || '—'}</td>
                        <td style={{ fontSize:'.78rem', color:'var(--gray-500)', whiteSpace:'nowrap' }}>{format(new Date(item.created_at),'dd MMM yy')}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-ghost"
                            onClick={() => setDelItem(item)}
                            style={{ color:'var(--red)', borderColor:'var(--red-light)', padding:'5px 10px' }}
                            title="Delete report"
                          >
                            <Trash2 size={13}/>
                          </button>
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
