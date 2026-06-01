import { Link } from 'react-router-dom';

function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { name: 'Home', path: '/' }, { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' }, { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' }, { name: 'Reviews', path: '/reviews' },
    { name: 'Offers', path: '/offers' }, { name: 'Contact', path: '/contact' },
  ];

  const socials = [
    { icon: 'bi-instagram', url: '#', color: '#e1306c' },
    { icon: 'bi-facebook', url: '#', color: '#1877f2' },
    { icon: 'bi-whatsapp', url: '#', color: '#25d366' },
    { icon: 'bi-twitter-x', url: '#', color: '#e2e8f0' },
    { icon: 'bi-youtube', url: '#', color: '#ff0000' },
  ];

  const hours = [
    { day: 'Mon – Fri', time: '8:00 AM – 8:00 PM' },
    { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
    { day: 'Sunday', time: '10:00 AM – 4:00 PM' },
    { day: 'Emergency', time: '24 / 7' },
  ];

  return (
    <footer style={{
      background: 'linear-gradient(to bottom, rgba(6,21,32,0.95), rgba(2,14,22,1))',
      borderTop: '1px solid rgba(106,197,192,0.15)',
      marginTop: '5rem'
    }}>
      {/* Top strip */}
      <div style={{ height: '3px', background: 'linear-gradient(90deg, transparent, #6ac5c0, #9ff0e8, #6ac5c0, transparent)' }} />

      <div className="wrap" style={{ padding: '4rem 1.5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(106,197,192,0.2), rgba(106,197,192,0.05))',
                border: '2px solid rgba(106,197,192,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 20px rgba(106,197,192,0.15)'
              }}>
                <i className="bi bi-flower2" style={{ color: '#6ac5c0', fontSize: '1.2rem' }}></i>
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: '#fff', fontSize: '1.05rem' }}>ZARA THERAPY</div>
                <div style={{ fontSize: '.6rem', color: 'rgba(106,197,192,0.6)', letterSpacing: '.1em', textTransform: 'uppercase' }}>Wellness Clinic</div>
              </div>
            </div>
            <p style={{ color: 'rgba(226,234,240,0.45)', fontSize: '.85rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              Relief · Relaxation · Rehabilitation<br />Evidence-based manual therapy since 2012.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { icon: 'bi-geo-alt-fill', text: 'North Nazimabad, Karachi' },
                { icon: 'bi-envelope-fill', text: 'care@zaratherapy.clinic', href: 'mailto:care@zaratherapy.clinic' },
                { icon: 'bi-telephone-fill', text: '+91 98765 43210', href: 'tel:+919876543210' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <i className={`bi ${item.icon}`} style={{ color: '#6ac5c0', fontSize: '.8rem', width: 16 }}></i>
                  {item.href
                    ? <a href={item.href} style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.82rem', textDecoration: 'none', transition: 'color .2s' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#6ac5c0'}
                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(226,234,240,0.5)'}>{item.text}</a>
                    : <span style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.82rem' }}>{item.text}</span>
                  }
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h6 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontWeight: 600, fontSize: '1rem', marginBottom: '1.25rem' }}>Quick Links</h6>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {links.map(l => (
                <li key={l.path}>
                  <Link to={l.path} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(226,234,240,0.45)', fontSize: '.85rem', textDecoration: 'none', transition: 'color .2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#6ac5c0'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(226,234,240,0.45)'}>
                    <i className="bi bi-chevron-right" style={{ color: '#6ac5c0', fontSize: '.65rem' }}></i>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h6 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontWeight: 600, fontSize: '1rem', marginBottom: '1.25rem' }}>Opening Hours</h6>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {hours.map((h, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '10px', borderBottom: i < hours.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                  <span style={{ color: 'rgba(226,234,240,0.45)', fontSize: '.82rem' }}>{h.day}</span>
                  <span style={{ color: '#6ac5c0', fontSize: '.82rem', fontWeight: 500 }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Social + Newsletter */}
          <div>
            <h6 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontWeight: 600, fontSize: '1rem', marginBottom: '1.25rem' }}>Follow Us</h6>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '1.75rem', flexWrap: 'wrap' }}>
              {socials.map((s, i) => (
                <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(226,234,240,0.6)', textDecoration: 'none', transition: 'all .25s'
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = s.color; e.currentTarget.style.borderColor = s.color; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(226,234,240,0.6)'; e.currentTarget.style.transform = 'none'; }}>
                  <i className={`bi ${s.icon}`} style={{ fontSize: '.95rem' }}></i>
                </a>
              ))}
            </div>
            <h6 style={{ color: '#fff', fontWeight: 600, fontSize: '.85rem', marginBottom: '.75rem' }}>Newsletter</h6>
            <div style={{ display: 'flex', borderRadius: '99px', overflow: 'hidden', border: '1px solid rgba(106,197,192,0.25)' }}>
              <input type="email" placeholder="Your email address" className="inp" style={{ borderRadius: 0, border: 'none', background: 'rgba(255,255,255,0.04)', flex: 1, padding: '.6rem 1rem', fontSize: '.8rem' }} />
              <button style={{ padding: '.6rem 1.1rem', background: 'linear-gradient(135deg, #6ac5c0, #4a9e9a)', color: '#020e16', fontWeight: 700, fontSize: '.78rem', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'opacity .2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <p style={{ color: 'rgba(226,234,240,0.3)', fontSize: '.78rem' }}>
            © {year} Zara Therapy Clinic. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service'].map(t => (
              <a key={t} href="#" style={{ color: 'rgba(226,234,240,0.3)', fontSize: '.78rem', textDecoration: 'none', transition: 'color .2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#6ac5c0'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(226,234,240,0.3)'}>{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
