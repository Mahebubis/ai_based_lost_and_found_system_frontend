// import { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { Eye, EyeOff, Mail, Lock, User, Phone, ShieldCheck, UserCheck } from 'lucide-react';
// import { login, register } from '../../api';
// import { useAuth } from '../../context/AuthContext';
// import { DotsLoader } from '../../components/DotsLoader';
// import toast from 'react-hot-toast';

// function InputField({ icon: Icon, type = 'text', placeholder, value, onChange, name, rightEl }) {
//   return (
//     <div style={{ position: 'relative' }}>
//       {Icon && (
//         <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)', pointerEvents: 'none' }}>
//           <Icon size={16} />
//         </span>
//       )}
//       <input
//         type={type} name={name} placeholder={placeholder} value={value} onChange={onChange}
//         style={{ paddingLeft: Icon ? 40 : 14, paddingRight: rightEl ? 44 : 14 }}
//       />
//       {rightEl && (
//         <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)', cursor: 'pointer' }}>
//           {rightEl}
//         </span>
//       )}
//     </div>
//   );
// }

// export default function AuthPage() {
//   const [tab, setTab] = useState('login'); // login | register
//   const [role, setRole] = useState('user');
//   const [loading, setLoading] = useState(false);
//   const [showPw, setShowPw] = useState(false);
//   const [showCpw, setShowCpw] = useState(false);

//   const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', confirm_password: '' });
//   const { signIn } = useAuth();
//   const navigate = useNavigate();

//   const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

//   const handleLogin = async e => {
//     e.preventDefault();
//     if (!form.email || !form.password) return toast.error('Please fill all fields.');
//     setLoading(true);
//     try {
//       const { data } = await login({ email: form.email, password: form.password });
//       if (data.success) {
//         signIn(data.token, data.user);
//         toast.success(`Welcome back, ${data.user.name}!`);
//         navigate(data.user.role === 'admin' ? '/admin/dashboard' : '/dashboard');
//       } else toast.error(data.message);
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Login failed. Please try again.');
//     } finally { setLoading(false); }
//   };

//   const handleRegister = async e => {
//     e.preventDefault();
//     if (!form.name || !form.email || !form.mobile || !form.password || !form.confirm_password)
//       return toast.error('Please fill all fields.');
//     if (form.password !== form.confirm_password) return toast.error('Passwords do not match.');
//     setLoading(true);
//     try {
//       const { data } = await register({ ...form, role });
//       if (data.success) {
//         signIn(data.token, data.user);
//         toast.success('Account created successfully!');
//         navigate(data.user.role === 'admin' ? '/admin/dashboard' : '/dashboard');
//       } else toast.error(data.message);
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Registration failed.');
//     } finally { setLoading(false); }
//   };

//   return (
//     <div style={{
//       minHeight: '100vh', display: 'flex',
//       background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 40%, #1a4080 100%)',
//       position: 'relative', overflow: 'hidden'
//     }}>
//       {/* Decorative circles */}
//       {[
//         { w: 400, h: 400, top: -120, right: -80, op: 0.05 },
//         { w: 300, h: 300, bottom: -100, left: -60, op: 0.06 },
//         { w: 200, h: 200, top: '40%', left: '5%', op: 0.04 },
//       ].map((c, i) => (
//         <div key={i} style={{
//           position: 'absolute', width: c.w, height: c.h, borderRadius: '50%',
//           background: 'white', opacity: c.op,
//           top: c.top, right: c.right, bottom: c.bottom, left: c.left,
//           pointerEvents: 'none'
//         }} />
//       ))}

//       {/* Left panel */}
//       <div style={{
//         flex: 1, display: 'flex', flexDirection: 'column',
//         alignItems: 'center', justifyContent: 'center',
//         padding: '60px 48px', color: 'white',
//         display: 'none' // hide on small; can be shown with media query
//       }} className="auth-left">
//         <div style={{ fontSize: '4rem', marginBottom: 24 }}>🔍</div>
//         <h1 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: 16, lineHeight: 1.2, textAlign: 'center' }}>
//           AI-Powered<br />Lost & Found
//         </h1>
//         <p style={{ opacity: 0.7, fontSize: '1rem', lineHeight: 1.7, textAlign: 'center', maxWidth: 320 }}>
//           Report lost items, get AI-powered matching, and reunite people with their belongings using computer vision and GPT.
//         </p>
//         <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 14 }}>
//           {['Smart image matching with Aspose AI', 'GPT-powered name & category matching', 'Instant email alerts to owners', 'Real-time admin dashboard'].map((f, i) => (
//             <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: 0.85 }}>
//               <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.8rem', flexShrink: 0 }}>✓</span>
//               <span style={{ fontSize: '.9rem' }}>{f}</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Right form panel */}
//       <div style={{
//         width: '100%', maxWidth: 480,
//         display: 'flex', alignItems: 'center', justifyContent: 'center',
//         padding: '40px 32px'
//       }}>
//         <div className="fade-in" style={{
//           background: 'white', borderRadius: 24,
//           padding: '40px 36px', width: '100%',
//           boxShadow: '0 32px 80px rgba(0,0,0,0.35)'
//         }}>
//           {/* Logo */}
//           <div style={{ textAlign: 'center', marginBottom: 28 }}>
//             <div style={{
//               width: 56, height: 56, borderRadius: 16,
//               background: 'linear-gradient(135deg, var(--blue), var(--sky))',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               fontSize: '1.6rem', margin: '0 auto 12px'
//             }}>🔍</div>
//             <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gray-900)' }}>
//               {tab === 'login' ? 'Welcome back' : 'Create account'}
//             </h2>
//             <p style={{ color: 'var(--gray-500)', fontSize: '.85rem', marginTop: 4 }}>
//               {tab === 'login' ? 'Sign in to your account' : 'Join the Lost & Found system'}
//             </p>
//           </div>

//           {/* Tabs */}
//           <div className="tabs" style={{ marginBottom: 24 }}>
//             <button className={`tab-btn ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>Sign In</button>
//             <button className={`tab-btn ${tab === 'register' ? 'active' : ''}`} onClick={() => setTab('register')}>Register</button>
//           </div>

//           {tab === 'login' ? (
//             <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
//               <div className="form-group">
//                 <label className="form-label">Email Address</label>
//                 <InputField icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
//               </div>
//               <div className="form-group">
//                 <label className="form-label">Password</label>
//                 <InputField
//                   icon={Lock} type={showPw ? 'text' : 'password'} placeholder="Your password"
//                   value={form.password} onChange={set('password')}
//                   rightEl={<span onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</span>}
//                 />
//               </div>
//               <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 4 }} disabled={loading}>
//                 {loading ? <DotsLoader /> : 'Sign In'}
//               </button>
//               <p style={{ textAlign: 'center', fontSize: '.82rem', color: 'var(--gray-500)' }}>
//                 Default admin: <strong>admin@lostfound.com</strong> / <strong>password</strong>
//               </p>
//             </form>
//           ) : (
//             <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
//               {/* Role toggle */}
//               <div style={{ display: 'flex', gap: 10, marginBottom: 4 }}>
//                 {['user', 'admin'].map(r => (
//                   <button
//                     key={r} type="button"
//                     onClick={() => setRole(r)}
//                     style={{
//                       flex: 1, padding: '10px', borderRadius: 10,
//                       border: `2px solid ${role === r ? 'var(--blue)' : 'var(--gray-200)'}`,
//                       background: role === r ? 'var(--blue-muted)' : 'white',
//                       color: role === r ? 'var(--blue)' : 'var(--gray-500)',
//                       fontWeight: 600, fontSize: '.85rem',
//                       display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
//                       transition: 'var(--transition)', cursor: 'pointer'
//                     }}
//                   >
//                     {r === 'admin' ? <ShieldCheck size={16} /> : <UserCheck size={16} />}
//                     {r === 'admin' ? 'Admin' : 'User'}
//                   </button>
//                 ))}
//               </div>

//               <div className="form-group">
//                 <label className="form-label">Full Name</label>
//                 <InputField icon={User} placeholder="John Doe" value={form.name} onChange={set('name')} />
//               </div>
//               <div className="form-group">
//                 <label className="form-label">Email Address</label>
//                 <InputField icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
//               </div>
//               <div className="form-group">
//                 <label className="form-label">Mobile Number</label>
//                 <InputField icon={Phone} type="tel" placeholder="10-digit mobile number" value={form.mobile} onChange={set('mobile')} />
//               </div>
//               <div className="form-group">
//                 <label className="form-label">Password</label>
//                 <InputField
//                   icon={Lock} type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters"
//                   value={form.password} onChange={set('password')}
//                   rightEl={<span onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</span>}
//                 />
//               </div>
//               <div className="form-group">
//                 <label className="form-label">Confirm Password</label>
//                 <InputField
//                   icon={Lock} type={showCpw ? 'text' : 'password'} placeholder="Repeat your password"
//                   value={form.confirm_password} onChange={set('confirm_password')}
//                   rightEl={<span onClick={() => setShowCpw(!showCpw)}>{showCpw ? <EyeOff size={16} /> : <Eye size={16} />}</span>}
//                 />
//               </div>
//               <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 4 }} disabled={loading}>
//                 {loading ? <DotsLoader /> : 'Create Account'}
//               </button>
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Phone, ShieldCheck, UserCheck } from 'lucide-react';
import { login, register } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { DotsLoader } from '../../components/DotsLoader';
import toast from 'react-hot-toast';

function InputField({ icon: Icon, type = 'text', placeholder, value, onChange, name, rightEl }) {
  return (
    <div style={{ position: 'relative' }}>
      {Icon && (
        <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)', pointerEvents: 'none' }}>
          <Icon size={16} />
        </span>
      )}
      <input
        type={type} name={name} placeholder={placeholder} value={value} onChange={onChange}
        style={{ paddingLeft: Icon ? 40 : 14, paddingRight: rightEl ? 44 : 14 }}
      />
      {rightEl && (
        <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)', cursor: 'pointer' }}>
          {rightEl}
        </span>
      )}
    </div>
  );
}

export default function AuthPage() {
  const [tab, setTab] = useState('login'); // login | register
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);

  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', confirm_password: '' });
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleLogin = async e => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error('Please fill all fields.');
    setLoading(true);
    try {
      const { data } = await login({ email: form.email, password: form.password });
      if (data.success) {
        signIn(data.token, data.user);
        toast.success(`Welcome back, ${data.user.name}!`);
        navigate(data.user.role === 'admin' ? '/admin/dashboard' : '/dashboard');
      } else toast.error(data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Please try again.');
    } finally { setLoading(false); }
  };

  const handleRegister = async e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.mobile || !form.password || !form.confirm_password)
      return toast.error('Please fill all fields.');
    if (form.password !== form.confirm_password) return toast.error('Passwords do not match.');
    setLoading(true);
    try {
      const { data } = await register({ ...form, role });
      if (data.success) {
        signIn(data.token, data.user);
        toast.success('Account created successfully!');
        navigate(data.user.role === 'admin' ? '/admin/dashboard' : '/dashboard');
      } else toast.error(data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 40%, #1a4080 100%)',
      position: 'relative', overflow: 'hidden', padding: '24px'
    }}>
      {/* Decorative circles */}
      {[
        { w: 400, h: 400, top: -120, right: -80, op: 0.05 },
        { w: 300, h: 300, bottom: -100, left: -60, op: 0.06 },
        { w: 200, h: 200, top: '40%', left: '5%', op: 0.04 },
      ].map((c, i) => (
        <div key={i} style={{
          position: 'absolute', width: c.w, height: c.h, borderRadius: '50%',
          background: 'white', opacity: c.op,
          top: c.top, right: c.right, bottom: c.bottom, left: c.left,
          pointerEvents: 'none'
        }} />
      ))}

      {/* Left panel */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '60px 48px', color: 'white',
        display: 'none' // hide on small; can be shown with media query
      }} className="auth-left">
        <div style={{ fontSize: '4rem', marginBottom: 24 }}>🔍</div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: 16, lineHeight: 1.2, textAlign: 'center' }}>
          AI-Powered<br />Lost & Found
        </h1>
        <p style={{ opacity: 0.7, fontSize: '1rem', lineHeight: 1.7, textAlign: 'center', maxWidth: 320 }}>
          Report lost items, get AI-powered matching, and reunite people with their belongings using computer vision and GPT.
        </p>
        <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {['Smart image matching with Aspose AI', 'GPT-powered name & category matching', 'Instant email alerts to owners', 'Real-time admin dashboard'].map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: 0.85 }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.8rem', flexShrink: 0 }}>✓</span>
              <span style={{ fontSize: '.9rem' }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div style={{
        width: '100%', maxWidth: 480,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div className="fade-in" style={{
          background: 'white', borderRadius: 24,
          padding: '40px 36px', width: '100%',
          boxShadow: '0 32px 80px rgba(0,0,0,0.35)'
        }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: 'linear-gradient(135deg, var(--blue), var(--sky))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.6rem', margin: '0 auto 12px'
            }}>🔍</div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gray-900)' }}>
              {tab === 'login' ? 'Welcome back' : 'Create account'}
            </h2>
            <p style={{ color: 'var(--gray-500)', fontSize: '.85rem', marginTop: 4 }}>
              {tab === 'login' ? 'Sign in to your account' : 'Join the Lost & Found system'}
            </p>
          </div>

          {/* Tabs */}
          <div className="tabs" style={{ marginBottom: 24 }}>
            <button className={`tab-btn ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>Sign In</button>
            <button className={`tab-btn ${tab === 'register' ? 'active' : ''}`} onClick={() => setTab('register')}>Register</button>
          </div>

          {tab === 'login' ? (
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <InputField icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <InputField
                  icon={Lock} type={showPw ? 'text' : 'password'} placeholder="Your password"
                  value={form.password} onChange={set('password')}
                  rightEl={<span onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</span>}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 4 }} disabled={loading}>
                {loading ? <DotsLoader /> : 'Sign In'}
              </button>
              <p style={{ textAlign: 'center', fontSize: '.82rem', color: 'var(--gray-500)' }}>
                Default admin: <strong>admin@lostfound.com</strong> / <strong>password</strong>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Role toggle */}
              <div style={{ display: 'flex', gap: 10, marginBottom: 4 }}>
                {['user', 'admin'].map(r => (
                  <button
                    key={r} type="button"
                    onClick={() => setRole(r)}
                    style={{
                      flex: 1, padding: '10px', borderRadius: 10,
                      border: `2px solid ${role === r ? 'var(--blue)' : 'var(--gray-200)'}`,
                      background: role === r ? 'var(--blue-muted)' : 'white',
                      color: role === r ? 'var(--blue)' : 'var(--gray-500)',
                      fontWeight: 600, fontSize: '.85rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                      transition: 'var(--transition)', cursor: 'pointer'
                    }}
                  >
                    {r === 'admin' ? <ShieldCheck size={16} /> : <UserCheck size={16} />}
                    {r === 'admin' ? 'Admin' : 'User'}
                  </button>
                ))}
              </div>

              <div className="form-group">
                <label className="form-label">Full Name</label>
                <InputField icon={User} placeholder="John Doe" value={form.name} onChange={set('name')} />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <InputField icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
              </div>
              <div className="form-group">
                <label className="form-label">Mobile Number</label>
                <InputField icon={Phone} type="tel" placeholder="10-digit mobile number" value={form.mobile} onChange={set('mobile')} />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <InputField
                  icon={Lock} type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters"
                  value={form.password} onChange={set('password')}
                  rightEl={<span onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</span>}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <InputField
                  icon={Lock} type={showCpw ? 'text' : 'password'} placeholder="Repeat your password"
                  value={form.confirm_password} onChange={set('confirm_password')}
                  rightEl={<span onClick={() => setShowCpw(!showCpw)}>{showCpw ? <EyeOff size={16} /> : <Eye size={16} />}</span>}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 4 }} disabled={loading}>
                {loading ? <DotsLoader /> : 'Create Account'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}