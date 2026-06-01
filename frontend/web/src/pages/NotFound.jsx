import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-bg" style={{ minHeight: 'calc(100vh - 68px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
      <div>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(6rem,15vw,10rem)', fontWeight: 700, background: 'linear-gradient(135deg, rgba(106,197,192,0.15), rgba(106,197,192,0.05))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', lineHeight: 1, marginBottom: '1rem', WebkitTextStroke: '1px rgba(106,197,192,0.3)' }}>
          404
        </div>
        <h2 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: 'clamp(1.25rem,3vw,1.75rem)', fontWeight: 700, marginBottom: '.75rem' }}>Page Not Found</h2>
        <p style={{ color: 'rgba(226,234,240,0.45)', fontSize: '.95rem', maxWidth: '28rem', margin: '0 auto 2rem' }}>
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn btn-fill">
          <i className="bi bi-house-door-fill"></i> Back to Home
        </Link>
      </div>
    </div>
  );
}
