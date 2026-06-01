import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const slides = [
  { image: 'https://plus.unsplash.com/premium_photo-1661698068272-987480c4074d?w=1400', title: 'Deep Tissue & Medical Massage', sub: 'Release chronic tension · Rehabilitation' },
  { image: 'https://plus.unsplash.com/premium_photo-1722686486118-64c4e3649f93?w=1400', title: 'Aromatherapy · Essential Oils', sub: 'Lavender, eucalyptus · Deep calm' },
  { image: 'https://plus.unsplash.com/premium_photo-1726731186399-9026f50a6b9c?w=1400', title: 'Post‑Injury Rehabilitation', sub: 'Myofascial release · Lymphatic drainage' },
  { image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1400', title: 'Hot Stone · Beauty Therapies', sub: 'Himalayan salt stone · Gua sha' },
];

const therapists = [
  { name: 'Dr. Zara Hayes', role: 'Sports Rehab · Deep Tissue', exp: '16+ years', icon: 'bi-person-badge-fill' },
  { name: 'Elena Martinez', role: 'Lymphatic · Aromatherapy', exp: '11 years', icon: 'bi-flower2' },
  { name: 'Dr. Anil Kapoor', role: 'Myofascial · Cupping', exp: '14 years', icon: 'bi-heart-pulse-fill' },
];

const services = [
  { emoji: '🔬', label: 'Technique Based', desc: 'Deep tissue, Rolfing, trigger point therapy' },
  { emoji: '🩺', label: 'Medical Aid', desc: 'Rehab, lymphatic drainage, scar tissue' },
  { emoji: '🌸', label: 'Beauty & Wellness', desc: 'Hot stone, aromatherapy, gua sha' },
];

const stats = [
  { n: '13+', l: 'Years of Excellence' },
  { n: '15k+', l: 'Happy Patients' },
  { n: '12', l: 'Expert Therapists' },
  { n: '30+', l: 'Therapies Offered' },
];

const gallery = [
  'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?w=600',
  'https://images.unsplash.com/photo-1706353399656-210cca727a33?w=600',
  'https://plus.unsplash.com/premium_photo-1661698068272-987480c4074d?w=600',
];

export default function Home() {
  const [reviews, setReviews] = useState([]);
  const [active, setActive] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/reviews?limit=3')
      .then(r => setReviews(r.data.reviews || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    timer.current = setInterval(() => setActive(p => (p + 1) % slides.length), 5000);
    return () => clearInterval(timer.current);
  }, []);

  const goTo = i => { setActive(i); clearInterval(timer.current); };

  return (
    <div className="page-bg">

      {/* ── HERO ── */}
      <div className="hero-wrap">
        {slides.map((s, i) => (
          <div key={i} className={`hero-slide ${active === i ? 'active' : ''}`}>
            <img src={s.image} alt={s.title} />
            <div className="hero-overlay" />
            <div className="hero-content">
              <div style={{ marginBottom: '1rem' }}>
                <span style={{
                  display: 'inline-block', padding: '.3rem 1rem', borderRadius: '99px',
                  background: 'rgba(106,197,192,0.15)', border: '1px solid rgba(106,197,192,0.4)',
                  color: '#6ac5c0', fontSize: '.72rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase'
                }}>Zara Therapy Clinic</span>
              </div>
              <h1 style={{
                fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,5vw,3.75rem)',
                fontWeight: 700, color: '#fff', marginBottom: '.75rem', lineHeight: 1.15,
                textShadow: '0 2px 20px rgba(0,0,0,0.5)'
              }}>{s.title}</h1>
              <p style={{ color: 'rgba(226,234,240,0.7)', fontSize: 'clamp(.9rem,2vw,1.15rem)', marginBottom: '2rem' }}>{s.sub}</p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link to="/services" className="btn btn-fill">Book a Session <i className="bi bi-arrow-right"></i></Link>
                <Link to="/about" className="btn btn-outline">Learn More</Link>
              </div>
            </div>
          </div>
        ))}

        {/* Arrows */}
        {[{ dir: 'left', icon: 'bi-chevron-left', fn: () => goTo((active - 1 + slides.length) % slides.length) },
          { dir: 'right', icon: 'bi-chevron-right', fn: () => goTo((active + 1) % slides.length) }
        ].map(a => (
          <button key={a.dir} onClick={a.fn} style={{
            position: 'absolute', top: '50%', [a.dir]: '1.5rem', transform: 'translateY(-50%)',
            width: 44, height: 44, borderRadius: '50%',
            background: 'rgba(2,14,22,0.6)', border: '1px solid rgba(106,197,192,0.3)',
            color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all .25s', zIndex: 2
          }}
            onMouseEnter={e => { e.currentTarget.style.background = '#6ac5c0'; e.currentTarget.style.color = '#020e16'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(2,14,22,0.6)'; e.currentTarget.style.color = '#fff'; }}>
            <i className={`bi ${a.icon}`}></i>
          </button>
        ))}

        {/* Dots */}
        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 2 }}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} style={{
              height: 8, width: active === i ? 28 : 8, borderRadius: '99px', border: 'none', cursor: 'pointer',
              background: active === i ? '#6ac5c0' : 'rgba(255,255,255,0.3)', transition: 'all .3s'
            }} />
          ))}
        </div>
      </div>

      {/* ── STATS STRIP ── */}
      <div style={{ background: 'rgba(6,21,32,0.9)', borderBottom: '1px solid rgba(106,197,192,0.1)', borderTop: '1px solid rgba(106,197,192,0.1)' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', padding: '1.5rem' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center', padding: '1rem', borderRight: i < 3 ? '1px solid rgba(106,197,192,0.1)' : 'none' }}>
              <div className="stat-n">{s.n}</div>
              <div style={{ color: 'rgba(226,234,240,0.45)', fontSize: '.78rem', marginTop: '.25rem', textTransform: 'uppercase', letterSpacing: '.06em' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="wrap" style={{ padding: '5rem 1.5rem' }}>

        {/* ── THERAPISTS ── */}
        <section style={{ marginBottom: '5rem' }}>
          <h2 className="sec-title"><i className="bi bi-people-fill" style={{ color: '#6ac5c0' }}></i>Expert Therapists</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1.5rem' }}>
            {therapists.map((t, i) => (
              <div key={i} className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{
                  width: 80, height: 80, borderRadius: '50%', margin: '0 auto 1.25rem',
                  background: 'linear-gradient(135deg, rgba(106,197,192,0.15), rgba(106,197,192,0.05))',
                  border: '2px solid rgba(106,197,192,0.35)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'border-color .3s, box-shadow .3s'
                }}>
                  <i className={`bi ${t.icon}`} style={{ color: '#6ac5c0', fontSize: '2rem' }}></i>
                </div>
                <h4 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.1rem', fontWeight: 600 }}>{t.name}</h4>
                <div className="t-line t-line-c"></div>
                <p style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.82rem' }}>{t.role}</p>
                <span style={{ display: 'inline-block', marginTop: '.75rem', padding: '.2rem .75rem', borderRadius: '99px', background: 'rgba(106,197,192,0.1)', color: '#6ac5c0', fontSize: '.72rem', fontWeight: 600 }}>{t.exp} experience</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section style={{ marginBottom: '5rem' }}>
          <h2 className="sec-title"><i className="bi bi-grid-3x3-gap-fill" style={{ color: '#6ac5c0' }}></i>Services by Category</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1.5rem' }}>
            {services.map((s, i) => (
              <div key={i} className="card" style={{ padding: '2rem' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{s.emoji}</div>
                <h3 style={{ color: '#fff', fontWeight: 600, fontSize: '1rem', marginBottom: '.5rem' }}>{s.label}</h3>
                <p style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.85rem', lineHeight: 1.6 }}>{s.desc}</p>
                <Link to="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '1.25rem', color: '#6ac5c0', fontSize: '.82rem', fontWeight: 600, textDecoration: 'none' }}>
                  Explore <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ── GALLERY ── */}
        <section style={{ marginBottom: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="sec-title" style={{ marginBottom: 0 }}><i className="bi bi-camera-fill" style={{ color: '#6ac5c0' }}></i>Gallery</h2>
            <Link to="/gallery" className="btn btn-outline" style={{ padding: '.5rem 1.25rem', fontSize: '.82rem' }}>View All <i className="bi bi-arrow-right"></i></Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1rem' }}>
            {gallery.map((img, i) => (
              <div key={i} style={{ position: 'relative', overflow: 'hidden', borderRadius: '16px', height: '220px', cursor: 'pointer' }}>
                <img src={img} alt="Gallery" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .5s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(2,14,22,0.6), transparent)', opacity: 0, transition: 'opacity .3s' }}
                  onMouseEnter={e => e.currentTarget.style.opacity = 1}
                  onMouseLeave={e => e.currentTarget.style.opacity = 0} />
              </div>
            ))}
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section style={{ marginBottom: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="sec-title" style={{ marginBottom: 0 }}><i className="bi bi-chat-quote-fill" style={{ color: '#6ac5c0' }}></i>Client Testimonials</h2>
            <Link to="/reviews" className="btn btn-outline" style={{ padding: '.5rem 1.25rem', fontSize: '.82rem' }}>All Reviews <i className="bi bi-arrow-right"></i></Link>
          </div>
          {reviews.length === 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1.5rem' }}>
              {['"Absolutely transformed my chronic back pain. The deep tissue sessions are incredible!"', '"Best aromatherapy experience I\'ve ever had. Highly recommend Elena!"', '"Dr. Kapoor\'s myofascial technique is world-class. Fully recovered from my injury."'].map((q, i) => (
                <div key={i} className="card" style={{ padding: '1.75rem' }}>
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
                    {[...Array(5)].map((_, j) => <i key={j} className="bi bi-star-fill" style={{ color: '#fbbf24', fontSize: '.8rem' }}></i>)}
                  </div>
                  <p style={{ color: 'rgba(226,234,240,0.7)', fontSize: '.88rem', lineHeight: 1.7, fontStyle: 'italic' }}>{q}</p>
                  <div className="t-line" style={{ marginTop: '1rem' }}></div>
                  <p style={{ color: '#6ac5c0', fontSize: '.82rem', fontWeight: 600 }}>— Verified Client</p>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1.5rem' }}>
              {reviews.slice(0, 3).map((r, i) => (
                <div key={i} className="card" style={{ padding: '1.75rem' }}>
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
                    {[...Array(5)].map((_, j) => <i key={j} className={`bi ${j < r.rating ? 'bi-star-fill' : 'bi-star'}`} style={{ color: '#fbbf24', fontSize: '.8rem' }}></i>)}
                  </div>
                  <p style={{ color: 'rgba(226,234,240,0.7)', fontSize: '.88rem', lineHeight: 1.7, fontStyle: 'italic' }}>"{r.comment?.substring(0, 110)}..."</p>
                  <div className="t-line" style={{ marginTop: '1rem' }}></div>
                  <p style={{ color: '#6ac5c0', fontSize: '.82rem', fontWeight: 600 }}>— {r.userName}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ── ABOUT ── */}
        <section style={{ marginBottom: '5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '3rem', alignItems: 'center' }}>
            <div>
              <h2 className="sec-title"><i className="bi bi-info-circle-fill" style={{ color: '#6ac5c0' }}></i>About Us</h2>
              <p style={{ color: 'rgba(226,234,240,0.6)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Founded in 2012, Zara Therapy Clinic is a premier wellness destination offering evidence-based manual therapy. We've helped over 15,000 patients find relief from chronic pain and discover the profound benefits of therapeutic touch.
              </p>
              <Link to="/about" className="btn btn-outline">Learn More <i className="bi bi-arrow-right"></i></Link>
            </div>
            <div style={{ position: 'relative' }}>
              <img src="https://plus.unsplash.com/premium_photo-1664378616928-dc6842677183?w=700" alt="About" style={{ width: '100%', borderRadius: '20px', border: '1px solid rgba(106,197,192,0.2)', display: 'block' }} />
              <div style={{ position: 'absolute', bottom: '-1rem', right: '-1rem', background: 'linear-gradient(135deg, #6ac5c0, #4a9e9a)', borderRadius: '16px', padding: '1.25rem 1.5rem', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.75rem', fontWeight: 700, color: '#020e16' }}>13+</div>
                <div style={{ fontSize: '.72rem', color: 'rgba(2,14,22,0.7)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em' }}>Years of Care</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTACT STRIP ── */}
        <section>
          <div className="card-flat" style={{ padding: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '2rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.6rem', fontWeight: 700, marginBottom: '.5rem' }}>Ready to Begin?</h2>
              <p style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.9rem' }}>Book your session today and start your healing journey.</p>
            </div>
            {[
              { icon: 'bi-geo-alt-fill', t: 'Visit Us', v: 'North Nazimabad, Karachi' },
              { icon: 'bi-telephone-fill', t: 'Call Us', v: '+91 98765 43210' },
              { icon: 'bi-envelope-fill', t: 'Email Us', v: 'care@zaratherapy.clinic' },
            ].map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'rgba(106,197,192,0.1)', border: '1px solid rgba(106,197,192,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <i className={`bi ${c.icon}`} style={{ color: '#6ac5c0' }}></i>
                </div>
                <div>
                  <div style={{ color: 'rgba(226,234,240,0.4)', fontSize: '.72rem', textTransform: 'uppercase', letterSpacing: '.06em' }}>{c.t}</div>
                  <div style={{ color: '#e2eaf0', fontSize: '.85rem', fontWeight: 500 }}>{c.v}</div>
                </div>
              </div>
            ))}
            <Link to="/contact" className="btn btn-fill" style={{ justifyContent: 'center' }}>Contact Us <i className="bi bi-arrow-right"></i></Link>
          </div>
        </section>

      </div>
    </div>
  );
}
