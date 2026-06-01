import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const quickLinks = [
  { to: '/services', icon: 'bi-calendar-check', title: 'Book Appointment', desc: 'Schedule your next therapy session', color: '#6ac5c0' },
  { to: '/products', icon: 'bi-bag-heart', title: 'Shop Products', desc: 'Browse our therapeutic products', color: '#9ff0e8' },
  { to: '/offers', icon: 'bi-tags-fill', title: 'View Offers', desc: 'Exclusive deals and discounts', color: '#6ac5c0' },
  { to: '/reviews', icon: 'bi-star-fill', title: 'Write a Review', desc: 'Share your experience with us', color: '#9ff0e8' },
];

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) return (
    <div className="page-bg" style={{ minHeight: 'calc(100vh - 68px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="card-flat" style={{ padding: '3rem', textAlign: 'center', maxWidth: 380 }}>
        <i className="bi bi-lock-fill" style={{ color: '#6ac5c0', fontSize: '2.5rem', display: 'block', marginBottom: '1rem' }}></i>
        <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.3rem', fontWeight: 700, marginBottom: '.5rem' }}>Access Required</h3>
        <p style={{ color: 'rgba(226,234,240,0.45)', fontSize: '.88rem', marginBottom: '1.5rem' }}>Please login to view your dashboard</p>
        <Link to="/login" className="btn btn-fill" style={{ justifyContent: 'center' }}>Login <i className="bi bi-arrow-right"></i></Link>
      </div>
    </div>
  );

  return (
    <div className="page-bg">
      <div className="wrap" style={{ padding: '4rem 1.5rem' }}>

        {/* Welcome Card */}
        <div className="card-flat" style={{ padding: '2.5rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #6ac5c0, #4a9e9a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 32px rgba(106,197,192,0.3)' }}>
            <i className="bi bi-person-fill" style={{ color: '#020e16', fontSize: '2rem' }}></i>
          </div>
          <div>
            <p style={{ color: 'rgba(226,234,240,0.45)', fontSize: '.82rem', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '.25rem' }}>Welcome back</p>
            <h1 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.75rem', fontWeight: 700 }}>{user.name}</h1>
            <span style={{ display: 'inline-block', marginTop: '.5rem', padding: '.25rem .85rem', borderRadius: '99px', background: 'rgba(106,197,192,0.1)', border: '1px solid rgba(106,197,192,0.25)', color: '#6ac5c0', fontSize: '.75rem', fontWeight: 600, textTransform: 'capitalize' }}>
              {user.role || 'Member'}
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <h2 className="sec-title"><i className="bi bi-grid-fill" style={{ color: '#6ac5c0' }}></i>Quick Actions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.25rem' }}>
          {quickLinks.map((l, i) => (
            <Link key={i} to={l.to} style={{ textDecoration: 'none' }}>
              <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{ width: 60, height: 60, borderRadius: '16px', background: 'rgba(106,197,192,0.1)', border: '1px solid rgba(106,197,192,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', transition: 'all .3s' }}>
                  <i className={`bi ${l.icon}`} style={{ color: l.color, fontSize: '1.5rem' }}></i>
                </div>
                <h3 style={{ color: '#fff', fontWeight: 700, fontSize: '.95rem', marginBottom: '.4rem' }}>{l.title}</h3>
                <p style={{ color: 'rgba(226,234,240,0.4)', fontSize: '.8rem' }}>{l.desc}</p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
