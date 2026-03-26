// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { MapPin, Calendar, Phone, Tag, FileText, Package, CheckCircle, XCircle } from 'lucide-react';
// import AppLayout from '../../components/AppLayout';
// import Topbar from '../../components/Topbar';
// import ImageDropzone from '../../components/ImageDropzone';
// import { DotsLoader, AILoadingOverlay } from '../../components/DotsLoader';
// import { StatusBadge } from '../../components/StatusBadge';
// import { reportFoundItem } from '../../api';
// import { useAuth } from '../../context/AuthContext';
// import toast from 'react-hot-toast';

// export default function ReportFound() {
//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const [loading, setLoading]   = useState(false);
//   const [aiStage, setAiStage]   = useState('');
//   const [result, setResult]     = useState(null);
//   const [image, setImage]       = useState(null);
//   const [form, setForm] = useState({
//     item_name: '', category: '', description: '',
//     location: '', date_found: '', contact_number: user?.mobile || ''
//   });
//   const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

//   const handleSubmit = async e => {
//     e.preventDefault();
//     if (!form.item_name || !form.category) return toast.error('Item name and category are required.');
//     setLoading(true);
//     setAiStage('Uploading image...');
//     try {
//       const fd = new FormData();
//       Object.entries(form).forEach(([k, v]) => v && fd.append(k, v));
//       if (image) fd.append('image', image);

//       setTimeout(() => setAiStage('Running AI image matching...'), 1200);
//       setTimeout(() => setAiStage('Matching with GPT name analysis...'), 3500);
//       setTimeout(() => setAiStage('Sending notifications...'), 6000);

//       const { data } = await reportFoundItem(fd);
//       setLoading(false);
//       setAiStage('');

//       if (data.success) {
//         setResult(data);
//         toast.success(data.matched ? '🎉 Match found! Owners have been notified.' : 'Item reported. All users with similar items notified.');
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       setLoading(false);
//       setAiStage('');
//       toast.error(err.response?.data?.message || 'Failed to submit.');
//     }
//   };

//   if (result) {
//     return (
//       <AppLayout>
//         {({ collapsed, setCollapsed }) => (
//           <>
//             <Topbar collapsed={collapsed} setCollapsed={setCollapsed} title="Report Found Item" />
//             <div className="page-wrapper" style={{ maxWidth: 680 }}>
//               <div className="card fade-in" style={{ textAlign: 'center', padding: '48px 36px' }}>
//                 {result.matched ? (
//                   <>
//                     <div style={{ fontSize: '4rem', marginBottom: 16 }}>🎉</div>
//                     <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
//                       <CheckCircle size={32} color="var(--green)" />
//                     </div>
//                     <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: 10 }}>Match Found!</h2>
//                     <p style={{ color: 'var(--gray-500)', marginBottom: 28, lineHeight: 1.7 }}>
//                       Our AI found <strong>{result.matches_found}</strong> potential match(es). We've sent email notifications to the owners with your contact details.
//                     </p>
//                     <div style={{ background: 'var(--green-light)', borderRadius: 14, padding: '20px 28px', marginBottom: 28, border: '1px solid #bbf7d0' }}>
//                       <p style={{ color: '#15803d', fontWeight: 600, fontSize: '.9rem' }}>
//                         ✅ {result.emails_sent} email(s) sent to potential owners
//                       </p>
//                       {result.best_match && (
//                         <p style={{ color: '#15803d', fontSize: '.82rem', marginTop: 6 }}>
//                           Best match confidence: {Math.round(result.best_match.similarity * 100)}%
//                         </p>
//                       )}
//                     </div>
//                   </>
//                 ) : (
//                   <>
//                     <div style={{ fontSize: '3rem', marginBottom: 16 }}>📦</div>
//                     <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: 10 }}>Item Reported!</h2>
//                     <p style={{ color: 'var(--gray-500)', marginBottom: 28, lineHeight: 1.7 }}>
//                       No exact match found, but we've notified <strong>{result.emails_sent}</strong> users who reported similar items. Your item is now in the system.
//                     </p>
//                   </>
//                 )}
//                 <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
//                   <button className="btn btn-ghost" onClick={() => { setResult(null); setForm({ item_name:'',category:'',description:'',location:'',date_found:'',contact_number:user?.mobile||'' }); setImage(null); }}>
//                     Report Another
//                   </button>
//                   <button className="btn btn-primary" onClick={() => navigate('/my-items?tab=found')}>View My Reports</button>
//                 </div>
//               </div>
//             </div>
//           </>
//         )}
//       </AppLayout>
//     );
//   }

//   return (
//     <AppLayout>
//       {({ collapsed, setCollapsed }) => (
//         <>
//           {loading && <AILoadingOverlay message={aiStage || 'AI Matching in Progress...'} subtext="Our AI is comparing your item with all lost reports" />}
//           <Topbar collapsed={collapsed} setCollapsed={setCollapsed} title="Report Found Item" subtitle="Upload what you found — AI will match it automatically" />
//           <div className="page-wrapper" style={{ maxWidth: 720 }}>
//             <form onSubmit={handleSubmit} className="card fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>

//               <div style={{ display: 'flex', gap: 8, padding: '14px 18px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: '.85rem', color: '#1e40af' }}>
//                 🤖 Once submitted, our AI will use image comparison and GPT to match this with lost item reports and notify owners instantly.
//               </div>

//               <div className="grid-2">
//                 <div className="form-group">
//                   <label className="form-label"><Package size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Item Name *</label>
//                   <input placeholder="e.g. Black leather wallet" value={form.item_name} onChange={set('item_name')} required />
//                 </div>
//                 <div className="form-group">
//                   <label className="form-label"><Tag size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Category *</label>
//                   <input placeholder="e.g. Wallet, Phone, Keys, Bag..." value={form.category} onChange={set('category')} required />
//                 </div>
//               </div>

//               <div className="form-group">
//                 <label className="form-label"><FileText size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Description</label>
//                 <textarea rows={3} placeholder="Color, brand, model, any unique features..." value={form.description} onChange={set('description')} style={{ resize: 'vertical' }} />
//               </div>

//               <div className="grid-2">
//                 <div className="form-group">
//                   <label className="form-label"><MapPin size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Location Found</label>
//                   <input placeholder="Where did you find it?" value={form.location} onChange={set('location')} />
//                 </div>
//                 <div className="form-group">
//                   <label className="form-label"><Calendar size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Date Found</label>
//                   <input type="date" value={form.date_found} onChange={set('date_found')} max={new Date().toISOString().split('T')[0]} />
//                 </div>
//               </div>

//               <div className="form-group">
//                 <label className="form-label"><Phone size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Your Contact Number</label>
//                 <input type="tel" placeholder="Owner can reach you at this number" value={form.contact_number} onChange={set('contact_number')} />
//               </div>

//               <div className="form-group">
//                 <label className="form-label">Item Photo <span style={{ color: 'var(--blue)', fontWeight: 700 }}>— boosts AI matching accuracy!</span></label>
//                 <ImageDropzone value={image} onChange={setImage} label="Upload a photo of the found item" />
//               </div>

//               <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', paddingTop: 8, borderTop: '1px solid var(--gray-100)' }}>
//                 <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
//                 <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ minWidth: 180 }}>
//                   {loading ? <DotsLoader /> : '🤖 Submit & Match'}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </>
//       )}
//     </AppLayout>
//   );
// }



import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Phone, Tag, FileText, Package, CheckCircle, XCircle } from 'lucide-react';
import AppLayout from '../../components/AppLayout';
import Topbar from '../../components/Topbar';
import ImageDropzone from '../../components/ImageDropzone';
import { DotsLoader, AILoadingOverlay } from '../../components/DotsLoader';
import { StatusBadge } from '../../components/StatusBadge';
import { reportFoundItem } from '../../api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function ReportFound() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading]   = useState(false);
  const [aiStage, setAiStage]   = useState('');
  const [result, setResult]     = useState(null);
  const [image, setImage]       = useState(null);
  const [form, setForm] = useState({
    item_name: '', category: '', description: '',
    location: '', date_found: '', contact_number: user?.mobile || ''
  });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.item_name || !form.category) return toast.error('Item name and category are required.');
    setLoading(true);
    setAiStage('Saving your item...');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => v && fd.append(k, v));
      if (image) fd.append('image', image);


      const { data } = await reportFoundItem(fd);
      setLoading(false);
      setAiStage('');

      if (data.success) {
        setResult(data);
        toast.success('Item reported! AI matching is running in the background.');
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      setLoading(false);
      setAiStage('');
      toast.error(err.response?.data?.message || 'Failed to submit.');
    }
  };

  if (result) {
    return (
      <AppLayout>
        {({ collapsed, setCollapsed }) => (
          <>
            <Topbar collapsed={collapsed} setCollapsed={setCollapsed} title="Report Found Item" />
            <div className="page-wrapper" style={{ maxWidth: 680 }}>
              <div className="card fade-in" style={{ textAlign: 'center', padding: '48px 36px' }}>
                {result.matched ? (
                  <>
                    <div style={{ fontSize: '4rem', marginBottom: 16 }}>🎉</div>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                      <CheckCircle size={32} color="var(--green)" />
                    </div>
                    <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: 10 }}>Match Found!</h2>
                    <p style={{ color: 'var(--gray-500)', marginBottom: 28, lineHeight: 1.7 }}>
                      Our AI found potential match(es). Email notifications have been sent to the owners.
                    </p>
                  </>
                ) : (
                  <>
                    <div style={{ fontSize: '3rem', marginBottom: 16 }}>📦</div>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                      <CheckCircle size={32} color="var(--blue)" />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: 10 }}>Item Reported!</h2>
                    <p style={{ color: 'var(--gray-500)', marginBottom: 20, lineHeight: 1.7 }}>
                      Your found item has been saved successfully.
                    </p>
                    <div style={{ background: '#eff6ff', borderRadius: 14, padding: '18px 24px', marginBottom: 28, border: '1px solid #bfdbfe', textAlign: 'left' }}>
                      <p style={{ color: '#1e40af', fontWeight: 700, fontSize: '.9rem', marginBottom: 8 }}>🤖 AI Matching in Progress</p>
                      <p style={{ color: '#3b82f6', fontSize: '.82rem', lineHeight: 1.6 }}>
                        Our AI is comparing your item with all lost reports in the background using image recognition and GPT. If a match is found, the owner will be <strong>notified by email automatically</strong> — no action needed from you.
                      </p>
                    </div>
                  </>
                )}
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button className="btn btn-ghost" onClick={() => { setResult(null); setForm({ item_name:'',category:'',description:'',location:'',date_found:'',contact_number:user?.mobile||'' }); setImage(null); }}>
                    Report Another
                  </button>
                  <button className="btn btn-primary" onClick={() => navigate('/my-items?tab=found')}>View My Reports</button>
                </div>
              </div>
            </div>
          </>
        )}
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {({ collapsed, setCollapsed }) => (
        <>
          {loading && <AILoadingOverlay message={aiStage || 'AI Matching in Progress...'} subtext="Our AI is comparing your item with all lost reports" />}
          <Topbar collapsed={collapsed} setCollapsed={setCollapsed} title="Report Found Item" subtitle="Upload what you found — AI will match it automatically" />
          <div className="page-wrapper" style={{ maxWidth: 720 }}>
            <form onSubmit={handleSubmit} className="card fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>

              <div style={{ display: 'flex', gap: 8, padding: '14px 18px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: '.85rem', color: '#1e40af' }}>
                🤖 Once submitted, our AI will use image comparison and GPT to match this with lost item reports and notify owners instantly.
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
                <textarea rows={3} placeholder="Color, brand, model, any unique features..." value={form.description} onChange={set('description')} style={{ resize: 'vertical' }} />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label"><MapPin size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Location Found</label>
                  <input placeholder="Where did you find it?" value={form.location} onChange={set('location')} />
                </div>
                <div className="form-group">
                  <label className="form-label"><Calendar size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Date Found</label>
                  <input type="date" value={form.date_found} onChange={set('date_found')} max={new Date().toISOString().split('T')[0]} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label"><Phone size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />Your Contact Number</label>
                <input type="tel" placeholder="Owner can reach you at this number" value={form.contact_number} onChange={set('contact_number')} />
              </div>

              <div className="form-group">
                <label className="form-label">Item Photo <span style={{ color: 'var(--blue)', fontWeight: 700 }}>— boosts AI matching accuracy!</span></label>
                <ImageDropzone value={image} onChange={setImage} label="Upload a photo of the found item" />
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', paddingTop: 8, borderTop: '1px solid var(--gray-100)' }}>
                <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ minWidth: 180 }}>
                  {loading ? <DotsLoader /> : '🤖 Submit & Match'}
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </AppLayout>
  );
}