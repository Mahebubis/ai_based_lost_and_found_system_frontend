import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PackageSearch, PackageCheck, Clock, CheckCircle, Plus, TrendingUp, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AppLayout from '../../components/AppLayout';
import Topbar from '../../components/Topbar';
import { StatusBadge } from '../../components/StatusBadge';
import { DotsLoader } from '../../components/DotsLoader';
import { getLostItems, getFoundItems, getUserStats } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { format } from 'date-fns';

export default function UserDashboard() {
  const { user } = useAuth();
  const [lost, setLost]       = useState([]);
  const [found, setFound]     = useState([]);
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getLostItems({ limit: 5 }),
      getFoundItems({ limit: 5 }),
      getUserStats()
    ]).then(([l, f, s]) => {
      setLost(l.data.data || []);
      setFound(f.data.data || []);
      setStats(s.data.stats || null);
    }).finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: 'Items Lost',      value: stats?.lost_total  ?? 0, icon: PackageSearch, color: '#ef4444', bg: '#fee2e2' },
    { label: 'Items Found',     value: stats?.found_total ?? 0, icon: PackageCheck,  color: '#22c55e', bg: '#dcfce7' },
    { label: 'Active Searches', value: stats?.lost_active ?? 0, icon: Clock,         color: '#f59e0b', bg: '#fef3c7' },
    { label: 'Resolved',        value: stats?.resolved    ?? 0, icon: CheckCircle,   color: '#2563eb', bg: '#dbeafe' },
    { label: 'AI Matched',      value: stats?.matched     ?? 0, icon: Zap,           color: '#8b5cf6', bg: '#ede9fe' },
  ];

  return (
    <AppLayout>
      {({ collapsed, setCollapsed }) => (
        <>
          <Topbar collapsed={collapsed} setCollapsed={setCollapsed}
            title={`Hello, ${user?.name} 👋`}
            subtitle="Welcome to your Lost & Found dashboard" />
          <div className="page-wrapper">

            {/* Hero quick action */}
            <div style={{
              background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 60%, #1e4080 100%)',
              borderRadius: 'var(--radius-lg)', padding: '28px 32px',
              marginBottom: 28, display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', gap: 20, flexWrap: 'wrap'
            }}>
              <div>
                <h2 style={{ color: 'white', fontWeight: 800, fontSize: '1.3rem', marginBottom: 6 }}>
                  Lost something? Found something?
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '.88rem', maxWidth: 400, lineHeight: 1.6 }}>
                  Our AI matches lost items using image comparison and GPT — report instantly and we'll notify the right people.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/report-lost" className="btn btn-lg" style={{ background: '#ef4444', color: 'white', gap: 8 }}>
                  <Plus size={18} /> Report Lost
                </Link>
                <Link to="/report-found" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.25)', backdropFilter: 'blur(8px)', gap: 8 }}>
                  <Plus size={18} /> Report Found
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="grid-4" style={{ marginBottom: 28, gridTemplateColumns: 'repeat(5,1fr)' }}>
              {statCards.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="stat-card fade-in" style={{ animationDelay: `${i * 0.07}s` }}>
                    <div className="stat-icon" style={{ background: s.bg }}>
                      <Icon size={20} color={s.color} />
                    </div>
                    <div>
                      {loading
                        ? <div className="skeleton" style={{ width: 40, height: 28, marginBottom: 5 }} />
                        : <div className="stat-num" style={{ fontSize: '1.6rem' }}>{s.value}</div>
                      }
                      <div className="stat-label">{s.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recent items */}
            <div className="grid-2" style={{ gap: 24 }}>
              {/* Lost */}
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                  <h3 style={{ fontWeight: 700, color: 'var(--gray-900)', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--red)', display: 'inline-block' }} />
                    Recent Lost Reports
                  </h3>
                  <Link to="/my-items" style={{ fontSize: '.8rem', color: 'var(--blue)', fontWeight: 600, textDecoration: 'none' }}>View all →</Link>
                </div>
                {loading
                  ? [1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 64, marginBottom: 8, borderRadius: 10 }} />)
                  : lost.length === 0
                  ? (
                    <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--gray-400)' }}>
                      <PackageSearch size={36} style={{ marginBottom: 8, opacity: .35 }} />
                      <p style={{ fontSize: '.85rem', marginBottom: 12 }}>No lost reports yet</p>
                      <Link to="/report-lost" className="btn btn-primary btn-sm">Report Now</Link>
                    </div>
                  ) : lost.map(item => (
                    <div key={item.id} style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '10px 14px', borderRadius: 10, marginBottom: 8,
                      background: 'var(--gray-50)', border: '1px solid var(--gray-100)',
                      transition: 'var(--transition)'
                    }}>
                      {item.image_url
                        ? <img src={item.image_url} alt="" className="img-thumb" />
                        : <div className="img-placeholder"><PackageSearch size={18} /></div>
                      }
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--gray-900)' }}>
                          {item.item_name}
                        </div>
                        <div style={{ fontSize: '.74rem', color: 'var(--gray-400)', marginTop: 2 }}>
                          {item.category} · {format(new Date(item.created_at), 'dd MMM yy')}
                        </div>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                  ))
                }
              </div>

              {/* Found */}
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                  <h3 style={{ fontWeight: 700, color: 'var(--gray-900)', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
                    Recent Found Reports
                  </h3>
                  <Link to="/my-items?tab=found" style={{ fontSize: '.8rem', color: 'var(--blue)', fontWeight: 600, textDecoration: 'none' }}>View all →</Link>
                </div>
                {loading
                  ? [1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 64, marginBottom: 8, borderRadius: 10 }} />)
                  : found.length === 0
                  ? (
                    <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--gray-400)' }}>
                      <PackageCheck size={36} style={{ marginBottom: 8, opacity: .35 }} />
                      <p style={{ fontSize: '.85rem', marginBottom: 12 }}>No found reports yet</p>
                      <Link to="/report-found" className="btn btn-navy btn-sm">Report Found</Link>
                    </div>
                  ) : found.map(item => (
                    <div key={item.id} style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '10px 14px', borderRadius: 10, marginBottom: 8,
                      background: item.status === 'matched' ? '#f0fdf4' : 'var(--gray-50)',
                      border: `1px solid ${item.status === 'matched' ? '#bbf7d0' : 'var(--gray-100)'}`,
                      transition: 'var(--transition)'
                    }}>
                      {item.image_url
                        ? <img src={item.image_url} alt="" className="img-thumb" />
                        : <div className="img-placeholder"><PackageCheck size={18} /></div>
                      }
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--gray-900)' }}>
                          {item.item_name}
                        </div>
                        <div style={{ fontSize: '.74rem', color: 'var(--gray-400)', marginTop: 2 }}>
                          {item.category} · {format(new Date(item.created_at), 'dd MMM yy')}
                          {item.match_score && <span style={{ color: 'var(--green)', fontWeight: 600, marginLeft: 6 }}>
                            {Math.round(item.match_score * 100)}% match
                          </span>}
                        </div>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                  ))
                }
              </div>
            </div>

            {/* Tips */}
            <div className="card fade-in" style={{ marginTop: 24, background: 'linear-gradient(135deg,#f0f9ff,#e0f2fe)', border: '1px solid #bae6fd' }}>
              <h3 style={{ fontWeight: 700, fontSize: '.95rem', color: 'var(--navy)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                💡 Tips to improve AI matching
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
                {[
                  ['📸 Upload a clear photo', 'Aspose image AI gets 60-100% accuracy with good photos'],
                  ['🏷️ Be specific with category', 'Use specific words like "Samsung phone" not just "phone"'],
                  ['📍 Add location details', 'Exact location helps admins coordinate faster'],
                  ['📞 Keep contact updated', 'Owners need to reach you quickly when matched'],
                ].map(([title, desc]) => (
                  <div key={title} style={{ padding: '12px 16px', background: 'rgba(255,255,255,0.7)', borderRadius: 10, border: '1px solid rgba(186,230,253,0.5)' }}>
                    <div style={{ fontWeight: 700, fontSize: '.85rem', color: 'var(--navy)', marginBottom: 4 }}>{title}</div>
                    <div style={{ fontSize: '.78rem', color: 'var(--gray-500)', lineHeight: 1.5 }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </>
      )}
    </AppLayout>
  );
}
