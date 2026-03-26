import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PackageSearch, PackageCheck, Users, Zap, Mail, TrendingUp } from 'lucide-react';
import AppLayout from '../../components/AppLayout';
import Topbar from '../../components/Topbar';
import { StatusBadge } from '../../components/StatusBadge';
import { DotsLoader } from '../../components/DotsLoader';
import { getAdminDashboard } from '../../api';
import { format } from 'date-fns';

const UPLOAD = 'http://localhost/lost-found/backend/uploads/';
const COLORS = ['#2563eb','#22c55e','#f59e0b','#ef4444','#8b5cf6','#0d9488','#ec4899','#f97316'];

export default function AdminDashboard() {
  const [data, setData]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminDashboard().then(r => setData(r.data)).finally(() => setLoading(false));
  }, []);

  const statCards = data ? [
    { label: 'Total Lost',    value: data.stats.total_lost,    icon: PackageSearch, color: '#ef4444', bg: '#fee2e2', change: 'Active reports' },
    { label: 'Total Found',   value: data.stats.total_found,   icon: PackageCheck,  color: '#22c55e', bg: '#dcfce7', change: 'Items reported found' },
    { label: 'Matched',       value: data.stats.matched,       icon: Zap,           color: '#8b5cf6', bg: '#ede9fe', change: `${data.stats.match_rate}% match rate` },
    { label: 'Total Users',   value: data.stats.total_users,   icon: Users,         color: '#2563eb', bg: '#dbeafe', change: 'Registered users' },
    { label: 'Active Alerts', value: data.stats.active_alerts, icon: TrendingUp,    color: '#f59e0b', bg: '#fef3c7', change: 'Still searching' },
    { label: 'Emails Sent',   value: data.stats.emails_sent,   icon: Mail,          color: '#0d9488', bg: '#ccfbf1', change: 'Notifications dispatched' },
  ] : [];

  // Merge monthly data
  const monthlyChart = (() => {
    if (!data) return [];
    const map = {};
    (data.monthly_lost || []).forEach(r => { map[r.label] = { label: r.label, lost: +r.count, found: 0 }; });
    (data.monthly_found || []).forEach(r => {
      if (map[r.label]) map[r.label].found = +r.count;
      else map[r.label] = { label: r.label, lost: 0, found: +r.count };
    });
    return Object.values(map);
  })();

  return (
    <AppLayout>
      {({ collapsed, setCollapsed }) => (
        <>
          <Topbar collapsed={collapsed} setCollapsed={setCollapsed} title="Admin Dashboard" subtitle="System overview and analytics" />
          <div className="page-wrapper">

            {/* Stat Cards */}
            <div className="grid-3" style={{ marginBottom: 28 }}>
              {loading ? Array(6).fill(0).map((_, i) => (
                <div key={i} className="stat-card"><div className="skeleton" style={{ flex: 1, height: 56 }} /></div>
              )) : statCards.map(s => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="stat-card fade-in">
                    <div className="stat-icon" style={{ background: s.bg }}>
                      <Icon size={22} color={s.color} />
                    </div>
                    <div>
                      <div className="stat-num">{s.value.toLocaleString()}</div>
                      <div className="stat-label">{s.label}</div>
                      <div style={{ fontSize: '.72rem', color: s.color, fontWeight: 600, marginTop: 3 }}>{s.change}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Charts row */}
            <div className="grid-2" style={{ marginBottom: 28 }}>
              {/* Monthly bar chart */}
              <div className="card">
                <h3 style={{ fontWeight: 700, marginBottom: 20, color: 'var(--gray-900)' }}>Monthly Reports (Last 6 Months)</h3>
                {loading ? <div className="skeleton" style={{ height: 220 }} /> : (
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={monthlyChart} barSize={18}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--gray-500)' }} />
                      <YAxis tick={{ fontSize: 11, fill: 'var(--gray-500)' }} allowDecimals={false} />
                      <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid var(--gray-200)', fontSize: 12 }} />
                      <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="lost" fill="#ef4444" name="Lost" radius={[4,4,0,0]} />
                      <Bar dataKey="found" fill="#22c55e" name="Found" radius={[4,4,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>

              {/* Category pie chart */}
              <div className="card">
                <h3 style={{ fontWeight: 700, marginBottom: 20, color: 'var(--gray-900)' }}>Lost Items by Category</h3>
                {loading ? <div className="skeleton" style={{ height: 220 }} /> : (
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={data.category_stats || []}
                        cx="50%" cy="50%"
                        innerRadius={55} outerRadius={90}
                        dataKey="count" nameKey="category"
                        paddingAngle={3}
                      >
                        {(data.category_stats || []).map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v, n) => [v, n]} contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                      <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} formatter={(v, e) => e.payload.category} />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Recent items */}
            <div className="grid-2">
              {/* Recent Lost */}
              <div className="card">
                <h3 style={{ fontWeight: 700, marginBottom: 18, color: 'var(--gray-900)', fontSize: '1rem' }}>Recent Lost Reports</h3>
                {loading ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 56 }} />)}
                  </div>
                ) : (data.recent_lost || []).map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--gray-100)' }}>
                    {item.image_url
                      ? <img src={item.image_url} alt="" className="img-thumb" />
                      : <div className="img-placeholder" style={{ width: 44, height: 44 }}><PackageSearch size={18} /></div>
                    }
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '.87rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.item_name}</div>
                      <div style={{ fontSize: '.75rem', color: 'var(--gray-500)' }}>{item.reporter_name} · {item.category}</div>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>
                ))}
              </div>

              {/* Recent Found */}
              <div className="card">
                <h3 style={{ fontWeight: 700, marginBottom: 18, color: 'var(--gray-900)', fontSize: '1rem' }}>Recent Found Reports</h3>
                {loading ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 56 }} />)}
                  </div>
                ) : (data.recent_found || []).map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--gray-100)' }}>
                    {item.image_url
                      ? <img src={item.image_url} alt="" className="img-thumb" />
                      : <div className="img-placeholder" style={{ width: 44, height: 44 }}><PackageCheck size={18} /></div>
                    }
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '.87rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.item_name}</div>
                      <div style={{ fontSize: '.75rem', color: 'var(--gray-500)' }}>{item.finder_name} · {item.category}</div>
                    </div>
                    <StatusBadge status={item.status} />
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
