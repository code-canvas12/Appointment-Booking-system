import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [show, setShow] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const submit = async e => {
    e.preventDefault();
    const ok = await signup(form);
    if (ok) navigate('/dashboard');
  };

  return (
    <div className="page-bg" style={{ minHeight: 'calc(100vh - 68px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div className="card-flat" style={{ padding: '2.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(106,197,192,0.2), rgba(106,197,192,0.05))', border: '2px solid rgba(106,197,192,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', boxShadow: '0 0 24px rgba(106,197,192,0.15)' }}>
              <i className="bi bi-person-plus" style={{ color: '#6ac5c0', fontSize: '2rem' }}></i>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.75rem', fontWeight: 700 }}>Create Account</h2>
            <p style={{ color: 'rgba(226,234,240,0.45)', fontSize: '.88rem', marginTop: '.35rem' }}>Join Zara Therapy Clinic</p>
          </div>

          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { name: 'name', type: 'text', placeholder: 'Full Name', icon: 'bi-person' },
              { name: 'email', type: 'email', placeholder: 'Email Address', icon: 'bi-envelope' },
              { name: 'phone', type: 'tel', placeholder: 'Phone Number (optional)', icon: 'bi-telephone' },
            ].map(f => (
              <div key={f.name} style={{ position: 'relative' }}>
                <i className={`bi ${f.icon}`} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(226,234,240,0.3)', fontSize: '.9rem' }}></i>
                <input type={f.type} name={f.name} placeholder={f.placeholder} value={form[f.name]} onChange={change} required={f.name !== 'phone'} className="inp" style={{ paddingLeft: '2.5rem' }} />
              </div>
            ))}
            <div style={{ position: 'relative' }}>
              <i className="bi bi-lock" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(226,234,240,0.3)', fontSize: '.9rem' }}></i>
              <input type={show ? 'text' : 'password'} name="password" placeholder="Password" value={form.password} onChange={change} required className="inp" style={{ paddingLeft: '2.5rem', paddingRight: '2.75rem' }} />
              <button type="button" onClick={() => setShow(p => !p)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'rgba(226,234,240,0.4)', cursor: 'pointer' }}>
                <i className={`bi ${show ? 'bi-eye-slash' : 'bi-eye'}`}></i>
              </button>
            </div>
            <button type="submit" className="btn btn-fill" style={{ width: '100%', justifyContent: 'center', padding: '.75rem', marginTop: '.5rem' }}>
              Create Account <i className="bi bi-arrow-right"></i>
            </button>
          </form>

          <p style={{ textAlign: 'center', color: 'rgba(226,234,240,0.4)', fontSize: '.85rem', marginTop: '1.5rem' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#6ac5c0', textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
