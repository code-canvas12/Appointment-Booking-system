import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const offers = [
  { id: 1, title: 'First Session Free', desc: 'New customers get their first therapy session absolutely free!', code: 'WELCOME2025', till: 'March 31, 2025', badge: 'hot', badgeColor: '#ef4444', icon: 'bi-gift-fill' },
  { id: 2, title: '20% Off Package', desc: 'Book any 5-session package and get 20% discount.', code: 'PACKAGE20', till: 'April 15, 2025', badge: 'limited', badgeColor: '#f97316', icon: 'bi-percent' },
  { id: 3, title: 'Buy 2 Get 1 Free', desc: 'Buy any 2 essential oils and get 1 free.', code: 'OILBOGO', till: 'March 30, 2025', badge: 'bundle', badgeColor: '#a855f7', icon: 'bi-cup-straw' },
  { id: 4, title: 'Happy Hours Discount', desc: 'Book sessions between 9 AM – 11 AM and get 15% off.', code: 'MORNING15', till: 'Daily: 9 AM – 11 AM', badge: null, icon: 'bi-clock-history' },
  { id: 5, title: 'Student Discount', desc: 'Students get 25% off on all services with valid student ID.', code: 'STUDENT25', till: 'Valid all year', badge: 'hot', badgeColor: '#ef4444', icon: 'bi-mortarboard-fill' },
  { id: 6, title: 'Weekend Special', desc: 'Book weekend appointments and get 10% off on all premium therapies.', code: 'WEEKEND10', till: 'Sat–Sun only', badge: 'limited', badgeColor: '#f97316', icon: 'bi-calendar-week' },
];

const seasonal = [
  { title: 'Summer Detox Package', desc: '3 sessions of lymphatic drainage + 1 aromatherapy massage', price: 3999, orig: 5500, till: 'June 30, 2025', icon: 'bi-sun-fill' },
  { title: 'Monsoon Immunity Boost', desc: '4 sessions focusing on immunity enhancement + herbal consultation', price: 4499, orig: 6200, till: 'August 31, 2025', icon: 'bi-cloud-rain' },
  { title: 'Winter Warmth Package', desc: '5 hot stone therapies + 2 deep tissue massages', price: 6999, orig: 9800, till: 'Pre-book for Nov–Dec', icon: 'bi-snow' },
];

const plans = [
  { name: 'Silver', price: 999, icon: 'bi-gem', features: ['1 free session/month', '15% off all services', '10% off products', 'Priority booking'] },
  { name: 'Gold', price: 1999, icon: 'bi-star-fill', popular: true, features: ['2 free sessions/month', '25% off all services', '20% off products', 'Priority booking', 'Home service (1/month)'] },
  { name: 'Platinum', price: 3499, icon: 'bi-crown-fill', features: ['4 free sessions/month', '35% off all services', '30% off products', 'VIP priority booking', 'Unlimited home service'] },
];

export default function Offers() {
  const [time, setTime] = useState({ d: 7, h: 0, m: 0, s: 0 });
  const [saved, setSaved] = useState([]);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const t = setInterval(() => {
      const target = new Date(); target.setDate(target.getDate() + 7); target.setHours(23, 59, 59);
      const diff = target - new Date();
      setTime({ d: Math.floor(diff / 86400000), h: Math.floor((diff % 86400000) / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const claim = title => toast.success(`🎉 Claimed: ${title}! Use code at checkout.`);
  const toggleSave = id => { setSaved(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]); toast.success(saved.includes(id) ? 'Removed from saved' : 'Offer saved!'); };
  const copy = () => { navigator.clipboard.writeText('ZARA2025'); setCopied(true); toast.success('Code copied!'); setTimeout(() => setCopied(false), 2000); };
  const share = p => { const msg = 'Get ₹500 off at Zara Therapy Clinic! Use code: ZARA2025'; window.open({ whatsapp: `https://wa.me/?text=${encodeURIComponent(msg)}`, facebook: `https://www.facebook.com/sharer/sharer.php?u=https://zaratherapy.clinic`, twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(msg)}`, email: `mailto:?subject=Special Offer&body=${encodeURIComponent(msg)}` }[p], '_blank'); };

  const pad = n => String(n).padStart(2, '0');

  return (
    <div className="page-bg">
      <div className="wrap" style={{ padding: '5rem 1.5rem' }}>

        {/* Header */}
        <div className="ph">
          <h1>Special Offers & Discounts</h1>
          <div className="ph-bar" />
          <p>Exclusive deals to make your wellness journey more affordable</p>
        </div>

        {/* Countdown */}
        <div className="card-flat offer-glow" style={{ padding: '2.5rem', textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'rgba(226,234,240,0.6)', marginBottom: '1.25rem', fontSize: '.9rem' }}>
            <i className="bi bi-alarm-fill" style={{ color: '#6ac5c0', marginRight: '8px' }}></i>Summer Sale Ends In
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            {[{ v: pad(time.d), l: 'Days' }, { v: pad(time.h), l: 'Hours' }, { v: pad(time.m), l: 'Minutes' }, { v: pad(time.s), l: 'Seconds' }].map((t, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ width: 80, height: 80, borderRadius: '16px', background: 'rgba(106,197,192,0.08)', border: '1px solid rgba(106,197,192,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '.5rem' }}>
                  <span style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 700, color: '#6ac5c0' }}>{t.v}</span>
                </div>
                <span style={{ color: 'rgba(226,234,240,0.4)', fontSize: '.72rem', textTransform: 'uppercase', letterSpacing: '.08em' }}>{t.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Current Offers */}
        <section style={{ marginBottom: '4.5rem' }}>
          <h2 className="sec-title"><i className="bi bi-tags-fill" style={{ color: '#6ac5c0' }}></i>Current Offers</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '1.5rem' }}>
            {offers.map(o => (
              <div key={o.id} className="card" style={{ padding: '1.75rem', position: 'relative' }}>
                {o.badge && <span style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '.2rem .65rem', borderRadius: '99px', background: o.badgeColor, color: '#fff', fontSize: '.65rem', fontWeight: 700, textTransform: 'uppercase' }}>{o.badge}</span>}
                <div style={{ width: 52, height: 52, borderRadius: '14px', background: 'rgba(106,197,192,0.1)', border: '1px solid rgba(106,197,192,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.1rem' }}>
                  <i className={`bi ${o.icon}`} style={{ color: '#6ac5c0', fontSize: '1.3rem' }}></i>
                </div>
                <h3 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', marginBottom: '.5rem' }}>{o.title}</h3>
                <p style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.83rem', lineHeight: 1.6, marginBottom: '1rem' }}>{o.desc}</p>
                <div style={{ display: 'inline-block', padding: '.4rem 1rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)', border: '1px dashed rgba(106,197,192,0.4)', color: '#6ac5c0', fontFamily: 'monospace', fontSize: '.9rem', fontWeight: 700, letterSpacing: '.08em', marginBottom: '.75rem' }}>{o.code}</div>
                <p style={{ color: 'rgba(226,234,240,0.3)', fontSize: '.75rem', marginBottom: '1.25rem' }}>
                  <i className="bi bi-calendar-check" style={{ marginRight: '5px' }}></i>Valid till: {o.till}
                </p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => claim(o.title)} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center', padding: '.5rem' }}>Claim</button>
                  <button onClick={() => toggleSave(o.id)} style={{ width: 38, height: 38, borderRadius: '10px', border: '1px solid rgba(106,197,192,0.3)', background: saved.includes(o.id) ? 'rgba(106,197,192,0.15)' : 'transparent', color: '#6ac5c0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .25s' }}>
                    <i className={`bi ${saved.includes(o.id) ? 'bi-bookmark-fill' : 'bi-bookmark'}`}></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Seasonal */}
        <section style={{ marginBottom: '4.5rem' }}>
          <h2 className="sec-title"><i className="bi bi-brightness-high-fill" style={{ color: '#6ac5c0' }}></i>Seasonal Specials</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1.5rem' }}>
            {seasonal.map((s, i) => (
              <div key={i} className="card" style={{ padding: '2rem' }}>
                <i className={`bi ${s.icon}`} style={{ color: '#6ac5c0', fontSize: '2rem', display: 'block', marginBottom: '1rem' }}></i>
                <h3 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', marginBottom: '.5rem' }}>{s.title}</h3>
                <p style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.83rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>{s.desc}</p>
                <div style={{ marginBottom: '1.25rem' }}>
                  <span style={{ color: '#6ac5c0', fontWeight: 700, fontSize: '1.4rem' }}>₹{s.price.toLocaleString()}</span>
                  <span style={{ color: 'rgba(226,234,240,0.25)', textDecoration: 'line-through', fontSize: '.85rem', marginLeft: '8px' }}>₹{s.orig.toLocaleString()}</span>
                </div>
                <button onClick={() => claim(s.title)} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>Book Now</button>
              </div>
            ))}
          </div>
        </section>

        {/* Membership */}
        <section style={{ marginBottom: '4.5rem' }}>
          <h2 className="sec-title"><i className="bi bi-star-fill" style={{ color: '#6ac5c0' }}></i>Membership Plans</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1.5rem' }}>
            {plans.map((p, i) => (
              <div key={i} className="card" style={{ padding: '2rem', position: 'relative', border: p.popular ? '1px solid rgba(106,197,192,0.5)' : undefined, boxShadow: p.popular ? '0 0 32px rgba(106,197,192,0.12)' : undefined }}>
                {p.popular && (
                  <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', padding: '.3rem 1.1rem', borderRadius: '99px', background: 'linear-gradient(135deg, #6ac5c0, #4a9e9a)', color: '#020e16', fontSize: '.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', whiteSpace: 'nowrap' }}>Most Popular</div>
                )}
                <div style={{ textAlign: 'center' }}>
                  <i className={`bi ${p.icon}`} style={{ color: '#6ac5c0', fontSize: '2rem', display: 'block', marginBottom: '.75rem' }}></i>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.3rem', fontWeight: 700 }}>{p.name}</h3>
                  <div style={{ margin: '.75rem 0 1.25rem' }}>
                    <span style={{ color: '#6ac5c0', fontWeight: 700, fontSize: '1.75rem' }}>₹{p.price.toLocaleString()}</span>
                    <span style={{ color: 'rgba(226,234,240,0.35)', fontSize: '.82rem' }}>/month</span>
                  </div>
                  <ul style={{ listStyle: 'none', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1.5rem' }}>
                    {p.features.map((f, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(226,234,240,0.65)', fontSize: '.83rem' }}>
                        <i className="bi bi-check-circle-fill" style={{ color: '#6ac5c0', fontSize: '.75rem', flexShrink: 0 }}></i>{f}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => claim(`${p.name} Membership`)} className="btn btn-fill" style={{ width: '100%', justifyContent: 'center' }}>Choose Plan</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Referral */}
        <div className="card-flat offer-glow" style={{ padding: '3rem', textAlign: 'center', marginBottom: '3rem' }}>
          <i className="bi bi-gift-fill" style={{ color: '#6ac5c0', fontSize: '2.5rem', display: 'block', marginBottom: '1rem' }}></i>
          <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.5rem', fontWeight: 700, marginBottom: '.5rem' }}>Refer a Friend, Get ₹500!</h3>
          <p style={{ color: 'rgba(226,234,240,0.5)', marginBottom: '1.5rem', fontSize: '.9rem' }}>Share the healing — both you and your friend get ₹500 off</p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '.75rem 1.5rem', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', border: '1px dashed rgba(106,197,192,0.4)', marginBottom: '1.5rem' }}>
            <span style={{ color: '#6ac5c0', fontFamily: 'monospace', fontSize: '1.2rem', fontWeight: 700, letterSpacing: '.12em' }}>ZARA2025</span>
            <button onClick={copy} style={{ width: 32, height: 32, borderRadius: '8px', border: '1px solid rgba(106,197,192,0.35)', background: 'transparent', color: '#6ac5c0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className={`bi ${copied ? 'bi-check-lg' : 'bi-files'}`}></i>
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '1rem' }}>
            {[{ p: 'whatsapp', icon: 'bi-whatsapp', c: '#25d366' }, { p: 'facebook', icon: 'bi-facebook', c: '#1877f2' }, { p: 'twitter', icon: 'bi-twitter-x', c: '#e2e8f0' }, { p: 'email', icon: 'bi-envelope', c: '#94a3b8' }].map(s => (
              <button key={s.p} onClick={() => share(s.p)} style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: s.c, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .25s' }}
                onMouseEnter={e => { e.currentTarget.style.background = s.c; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = s.c; }}>
                <i className={`bi ${s.icon}`}></i>
              </button>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="card-flat" style={{ padding: '2.5rem', textAlign: 'center' }}>
          <i className="bi bi-envelope-paper-fill" style={{ color: '#6ac5c0', fontSize: '2rem', display: 'block', marginBottom: '.75rem' }}></i>
          <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.3rem', fontWeight: 700, marginBottom: '.5rem' }}>Get Exclusive Offers</h3>
          <p style={{ color: 'rgba(226,234,240,0.5)', marginBottom: '1.5rem', fontSize: '.88rem' }}>Subscribe and get 10% off your next session</p>
          <div style={{ display: 'flex', maxWidth: 420, margin: '0 auto', borderRadius: '99px', overflow: 'hidden', border: '1px solid rgba(106,197,192,0.25)' }}>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" className="inp" style={{ borderRadius: 0, border: 'none', flex: 1, padding: '.65rem 1.25rem', fontSize: '.85rem' }} />
            <button onClick={() => { if (email) { toast.success('Subscribed! Check your email for 10% off.'); setEmail(''); } else toast.error('Please enter your email'); }} style={{ padding: '.65rem 1.25rem', background: 'linear-gradient(135deg, #6ac5c0, #4a9e9a)', color: '#020e16', fontWeight: 700, fontSize: '.82rem', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Subscribe
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
