import { useState, useEffect } from 'react';
import { User, Mail, Phone, Shield, Save } from 'lucide-react';
import AppLayout from '../../components/AppLayout';
import Topbar from '../../components/Topbar';
import { DotsLoader } from '../../components/DotsLoader';
import { getProfile, updateProfile } from '../../api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

export default function Profile() {
  const { user, reload } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [form, setForm] = useState({ name: '', mobile: '', password: '', confirm_password: '' });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    getProfile().then(({ data }) => {
      setProfile(data.user);
      setForm(f => ({ ...f, name: data.user.name, mobile: data.user.mobile }));
    }).finally(() => setLoading(false));
  }, []);

  const handleSave = async e => {
    e.preventDefault();
    if (form.password && form.password !== form.confirm_password) return toast.error('Passwords do not match.');
    if (form.password && form.password.length < 6) return toast.error('Password must be at least 6 characters.');
    setSaving(true);
    try {
      const payload = { name: form.name, mobile: form.mobile };
      if (form.password) payload.password = form.password;
      const { data } = await updateProfile(payload);
      if (data.success) { toast.success('Profile updated!'); reload(); }
      else toast.error(data.message);
    } catch { toast.error('Update failed.'); }
    finally { setSaving(false); }
  };

  return (
    <AppLayout>
      {({ collapsed, setCollapsed }) => (
        <>
          <Topbar collapsed={collapsed} setCollapsed={setCollapsed} title="My Profile" subtitle="Manage your account details" />
          <div className="page-wrapper" style={{ maxWidth: 680 }}>
            {loading ? (
              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 48 }} />)}
              </div>
            ) : (
              <>
                {/* Profile header */}
                <div className="card fade-in" style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
                  <div style={{
                    width: 72, height: 72, borderRadius: '50%',
                    background: 'linear-gradient(135deg,var(--blue-light),var(--teal))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.8rem', fontWeight: 700, color: 'white', flexShrink: 0
                  }}>
                    {profile?.name?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <h2 style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--gray-900)' }}>{profile?.name}</h2>
                    <p style={{ color: 'var(--gray-500)', fontSize: '.85rem' }}>{profile?.email}</p>
                    <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                      <span className={`badge badge-${profile?.role}`}>{profile?.role}</span>
                      <span style={{ fontSize: '.75rem', color: 'var(--gray-400)' }}>
                        Joined {profile?.created_at ? format(new Date(profile.created_at), 'MMM yyyy') : '—'}
                      </span>
                    </div>
                  </div>
                  <div style={{ marginLeft: 'auto', display: 'flex', gap: 20 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--red)' }}>{profile?.lost_count || 0}</div>
                      <div style={{ fontSize: '.72rem', color: 'var(--gray-500)' }}>Lost</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--green)' }}>{profile?.found_count || 0}</div>
                      <div style={{ fontSize: '.72rem', color: 'var(--gray-500)' }}>Found</div>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSave} className="card fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <h3 style={{ fontWeight: 700, color: 'var(--gray-900)', fontSize: '1rem', marginBottom: -6 }}>Edit Information</h3>

                  <div className="form-group">
                    <label className="form-label"><User size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Full Name</label>
                    <input placeholder="Your name" value={form.name} onChange={set('name')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label"><Mail size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Email (read-only)</label>
                    <input value={profile?.email || ''} disabled style={{ background: 'var(--gray-50)', color: 'var(--gray-400)' }} />
                  </div>
                  <div className="form-group">
                    <label className="form-label"><Phone size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Mobile Number</label>
                    <input type="tel" placeholder="Mobile number" value={form.mobile} onChange={set('mobile')} />
                  </div>

                  <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: 16 }}>
                    <p style={{ fontSize: '.82rem', color: 'var(--gray-500)', marginBottom: 14 }}>Leave password blank to keep existing password.</p>
                    <div className="grid-2">
                      <div className="form-group">
                        <label className="form-label"><Shield size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />New Password</label>
                        <input type="password" placeholder="New password" value={form.password} onChange={set('password')} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Confirm Password</label>
                        <input type="password" placeholder="Confirm new password" value={form.confirm_password} onChange={set('confirm_password')} />
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" className="btn btn-primary" disabled={saving}>
                      {saving ? <DotsLoader /> : <><Save size={15} /> Save Changes</>}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </>
      )}
    </AppLayout>
  );
}
