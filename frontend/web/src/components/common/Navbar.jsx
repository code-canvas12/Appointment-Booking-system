import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import CartSidebar from '../products/CartSidebar';

function Navbar() {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Offers', path: '/offers' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(2,14,22,0.92)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(106,197,192,0.15)',
        boxShadow: '0 4px 32px rgba(0,0,0,0.4)'
      }}>
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.5rem', height: '68px' }}>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <div style={{
              width: 42, height: 42, borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(106,197,192,0.2), rgba(106,197,192,0.05))',
              border: '2px solid rgba(106,197,192,0.6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 16px rgba(106,197,192,0.2)'
            }}>
              <i className="bi bi-flower2" style={{ color: '#6ac5c0', fontSize: '1.1rem' }}></i>
            </div>
            <div>
              <div className="grad-text" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1.15rem', lineHeight: 1.1 }}>
                ZARA THERAPY
              </div>
              <div style={{ fontSize: '.6rem', color: 'rgba(106,197,192,0.6)', letterSpacing: '.12em', textTransform: 'uppercase' }}>
                Wellness Clinic
              </div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="hidden md:flex">
            {links.map(l => (
              <Link key={l.path} to={l.path} className="nav-link" style={{
                padding: '6px 14px', borderRadius: '99px', fontSize: '.82rem', fontWeight: 500,
                color: pathname === l.path ? '#6ac5c0' : 'rgba(226,234,240,0.7)',
                background: pathname === l.path ? 'rgba(106,197,192,0.1)' : 'transparent',
                textDecoration: 'none', transition: 'all .2s'
              }}>
                {l.name}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Cart */}
            <button onClick={() => setCartOpen(true)} style={{
              position: 'relative', width: 38, height: 38, borderRadius: '50%',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(106,197,192,0.2)',
              color: 'rgba(226,234,240,0.8)', cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center', transition: 'all .2s'
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(106,197,192,0.15)'; e.currentTarget.style.borderColor = 'rgba(106,197,192,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(106,197,192,0.2)'; }}
            >
              <i className="bi bi-bag" style={{ fontSize: '1rem' }}></i>
              {getTotalItems() > 0 && (
                <span style={{
                  position: 'absolute', top: -4, right: -4, width: 18, height: 18,
                  background: '#ef4444', borderRadius: '50%', fontSize: '.65rem',
                  color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, animation: 'pulse 2s infinite'
                }}>{getTotalItems()}</span>
              )}
            </button>

            {/* User */}
            {user ? (
              <div style={{ position: 'relative' }} className="group">
                <button style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '6px 12px', borderRadius: '99px',
                  background: 'rgba(106,197,192,0.08)', border: '1px solid rgba(106,197,192,0.25)',
                  color: 'rgba(226,234,240,0.85)', cursor: 'pointer', fontSize: '.82rem'
                }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #6ac5c0, #4a9e9a)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <i className="bi bi-person-fill" style={{ color: '#020e16', fontSize: '.75rem' }}></i>
                  </div>
                  <span className="hidden lg:inline">{user.name?.split(' ')[0]}</span>
                  <i className="bi bi-chevron-down" style={{ fontSize: '.65rem' }}></i>
                </button>
                <div style={{
                  position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                  width: 180, background: '#0a1e2a',
                  border: '1px solid rgba(106,197,192,0.2)', borderRadius: '14px',
                  overflow: 'hidden', boxShadow: '0 16px 48px rgba(0,0,0,0.5)'
                }} className="hidden group-hover:block">
                  <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', color: 'rgba(226,234,240,0.8)', textDecoration: 'none', fontSize: '.82rem', transition: 'background .2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(106,197,192,0.1)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <i className="bi bi-speedometer2" style={{ color: '#6ac5c0' }}></i> Dashboard
                  </Link>
                  <button onClick={handleLogout} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', color: '#f87171', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '.82rem', transition: 'background .2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <i className="bi bi-box-arrow-right"></i> Logout
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Link to="/login" style={{ padding: '6px 14px', color: 'rgba(226,234,240,0.7)', textDecoration: 'none', fontSize: '.82rem', fontWeight: 500 }}
                  className="hidden sm:block">Login</Link>
                <Link to="/signup" className="btn btn-fill" style={{ padding: '.5rem 1.25rem', fontSize: '.82rem' }}>
                  Sign Up
                </Link>
              </div>
            )}

            {/* Hamburger */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden" style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(106,197,192,0.2)',
              color: 'rgba(226,234,240,0.8)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <i className={`bi ${mobileOpen ? 'bi-x-lg' : 'bi-list'}`} style={{ fontSize: '1.1rem' }}></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div style={{
            borderTop: '1px solid rgba(106,197,192,0.12)',
            padding: '1rem 1.5rem 1.5rem',
            background: 'rgba(2,14,22,0.98)',
            animation: 'fadeIn .2s ease'
          }}>
            {links.map(l => (
              <Link key={l.path} to={l.path} onClick={() => setMobileOpen(false)} style={{
                display: 'block', padding: '11px 14px', borderRadius: '10px', marginBottom: '4px',
                color: pathname === l.path ? '#6ac5c0' : 'rgba(226,234,240,0.75)',
                background: pathname === l.path ? 'rgba(106,197,192,0.1)' : 'transparent',
                textDecoration: 'none', fontSize: '.9rem', fontWeight: 500, transition: 'all .2s'
              }}>{l.name}</Link>
            ))}
            {!user && (
              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <Link to="/login" onClick={() => setMobileOpen(false)} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center', padding: '.6rem' }}>Login</Link>
                <Link to="/signup" onClick={() => setMobileOpen(false)} className="btn btn-fill" style={{ flex: 1, justifyContent: 'center', padding: '.6rem' }}>Sign Up</Link>
              </div>
            )}
            {user && (
              <button onClick={() => { handleLogout(); setMobileOpen(false); }} style={{
                width: '100%', marginTop: '8px', padding: '11px 14px', borderRadius: '10px',
                background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
                color: '#f87171', cursor: 'pointer', fontSize: '.9rem', textAlign: 'left'
              }}>
                <i className="bi bi-box-arrow-right" style={{ marginRight: '8px' }}></i>Logout
              </button>
            )}
          </div>
        )}
      </nav>

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

export default Navbar;
