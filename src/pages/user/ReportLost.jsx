import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Phone, Tag, FileText, Package } from 'lucide-react';
import AppLayout from '../../components/AppLayout';
import Topbar from '../../components/Topbar';
import ImageDropzone from '../../components/ImageDropzone';
import { DotsLoader } from '../../components/DotsLoader';
import { reportLostItem } from '../../api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function ReportLost() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [form, setForm] = useState({
    item_name: '', category: '', description: '',
    location: '', date_lost: '', contact_number: user?.mobile || ''
  });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.item_name || !form.category) return toast.error('Item name and category are required.');
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => v && fd.append(k, v));
      if (image) fd.append('image', image);
      const { data } = await reportLostItem(fd);
      if (data.success) {
        toast.success('Lost item reported! Admins have been notified via email.');
        navigate('/my-items');
      } else toast.error(data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit. Try again.');
    } finally { setLoading(false); }
  };

  return (
    <AppLayout>
      {({ collapsed, setCollapsed }) => (
        <>
          <Topbar collapsed={collapsed} setCollapsed={setCollapsed} title="Report Lost Item" subtitle="Fill in details about your lost item" />
          <div className="page-wrapper" style={{ maxWidth: 720 }}>
            <form onSubmit={handleSubmit} className="card fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>

              <div style={{ display: 'flex', gap: 8, padding: '14px 18px', background: '#fef9c3', borderRadius: 10, border: '1px solid #fde68a', fontSize: '.85rem', color: '#92400e' }}>
                💡 Admins will be notified via email once you submit. The more details you provide, the better.
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label"><Package size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Item Name *</label>
                  <input placeholder="e.g. Black leather wallet" value={form.item_name} onChange={set('item_name')} required />
                </div>
                <div className="form-group">
                  <label className="form-label"><Tag size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Category *</label>
                  <input placeholder="e.g. Wallet, Phone, Keys, Bag..." value={form.category} onChange={set('category')} required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label"><FileText size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Description</label>
                <textarea rows={3} placeholder="Describe the item in detail — color, brand, size, distinguishing features..." value={form.description} onChange={set('description')} style={{ resize: 'vertical' }} />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label"><MapPin size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Location Lost</label>
                  <input placeholder="e.g. Central Park, Building A..." value={form.location} onChange={set('location')} />
                </div>
                <div className="form-group">
                  <label className="form-label"><Calendar size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Date Lost</label>
                  <input type="date" value={form.date_lost} onChange={set('date_lost')} max={new Date().toISOString().split('T')[0]} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label"><Phone size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Contact Number</label>
                <input type="tel" placeholder="Your contact number" value={form.contact_number} onChange={set('contact_number')} />
              </div>

              <div className="form-group">
                <label className="form-label">Item Photo (optional but recommended)</label>
                <ImageDropzone value={image} onChange={setImage} label="Upload a photo of your lost item" />
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', paddingTop: 8, borderTop: '1px solid var(--gray-100)' }}>
                <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ minWidth: 160 }}>
                  {loading ? <DotsLoader /> : '🔔 Submit Report'}
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </AppLayout>
  );
}
