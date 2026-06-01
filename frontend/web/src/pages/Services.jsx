import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const categories = [
  {
    title: 'Technique Based Therapies', icon: 'bi-gear-wide-connected',
    services: [
      { name: 'Deep Tissue Massage', desc: 'Targets deep layers of muscle and fascia to release chronic tension and knots.', price: 1800, duration: '60 min', features: ['Releases chronic muscle tension', 'Breaks up scar tissue', 'Improves range of motion'] },
      { name: 'Myofascial Release', desc: 'Gentle, sustained pressure on fascial restrictions to eliminate pain and restore motion.', price: 2000, duration: '75 min', features: ['Releases fascial restrictions', 'Improves posture', 'Reduces pain and tension'] },
      { name: 'Trigger Point Therapy', desc: 'Focused pressure on trigger points to relieve pain and referred discomfort.', price: 1600, duration: '45 min', features: ['Eliminates trigger points', 'Reduces referred pain', 'Improves muscle function'] },
    ]
  },
  {
    title: 'Medical & Rehabilitation', icon: 'bi-heart-pulse-fill',
    services: [
      { name: 'Post-injury Rehabilitation', desc: 'Customized therapy to restore function and strength after injuries.', price: 2200, duration: '60 min', features: ['Restores range of motion', 'Strengthens weakened areas', 'Prevents re-injury'] },
      { name: 'Lymphatic Drainage', desc: 'Gentle, rhythmic strokes to stimulate lymph flow and reduce swelling.', price: 1900, duration: '60 min', features: ['Reduces edema', 'Boosts immunity', 'Detoxifies the body'] },
      { name: 'Scar Tissue Management', desc: 'Specialized techniques to soften and remodel scar tissue.', price: 1700, duration: '45 min', features: ['Softens scar tissue', 'Improves mobility', 'Reduces adhesions'] },
    ]
  },
  {
    title: 'Beauty & Wellness', icon: 'bi-flower2',
    services: [
      { name: 'Hot Stone Therapy', desc: 'Warm basalt stones placed on key points to relax muscles and ease tension.', price: 2500, duration: '75 min', features: ['Deep muscle relaxation', 'Improves circulation', 'Reduces stress'] },
      { name: 'Aromatherapy Massage', desc: 'Essential oils combined with massage for emotional and physical healing.', price: 2100, duration: '60 min', features: ['Reduces anxiety', 'Improves mood', 'Enhances relaxation'] },
      { name: 'Gua Sha / Facial Massage', desc: 'Traditional technique using a smooth tool to sculpt and rejuvenate skin.', price: 1800, duration: '45 min', features: ['Lifts and contours', 'Reduces puffiness', 'Improves skin tone'] },
    ]
  },
];

const pricing = [
  { label: 'Single Session', price: '₹1,800 – ₹2,500', note: '' },
  { label: '3 Sessions Package', price: '₹4,860 – ₹6,750', note: 'Save 10%' },
  { label: '5 Sessions Package', price: '₹7,650 – ₹10,625', note: 'Save 15%' },
  { label: '10 Sessions Package', price: '₹14,400 – ₹20,000', note: 'Save 20%' },
  { label: "Couple's Massage", price: '₹4,500', note: '90 min' },
  { label: 'Corporate Package', price: '₹1,500', note: 'per session' },
];

const emptyForm = { patientName: '', patientEmail: '', patientPhone: '', service: '', therapist: 'Any available', date: '', time: '', duration: '60', notes: '' };

export default function Services() {
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const open = svc => { setSelected(svc); setForm({ ...emptyForm, service: svc.name }); setModal(true); };
  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/appointments', form);
      toast.success('Appointment booked! We will contact you shortly.');
      setModal(false); setForm(emptyForm);
    } catch { toast.error('Booking failed. Please try again.'); }
  };

  return (
    <div className="page-bg">
      <div className="wrap" style={{ padding: '5rem 1.5rem' }}>

        {/* Header */}
        <div className="ph">
          <h1>Our Services</h1>
          <div className="ph-bar" />
          <p>Comprehensive therapeutic care tailored to your unique needs</p>
        </div>

        {/* Categories */}
        {categories.map((cat, ci) => (
          <section key={ci} style={{ marginBottom: '4.5rem' }}>
            <h2 className="sec-title">
              <i className={`bi ${cat.icon}`} style={{ color: '#6ac5c0' }}></i>{cat.title}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem' }}>
              {cat.services.map((svc, si) => (
                <div key={si} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ width: 56, height: 56, borderRadius: '14px', background: 'rgba(106,197,192,0.1)', border: '1px solid rgba(106,197,192,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <i className="bi bi-heart-pulse" style={{ color: '#6ac5c0', fontSize: '1.4rem' }}></i>
                  </div>
                  <h3 style={{ color: '#fff', fontWeight: 700, fontSize: '1.05rem', marginBottom: '.5rem' }}>{svc.name}</h3>
                  <p style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.85rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{svc.desc}</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '1.5rem', flex: 1 }}>
                    {svc.features.map((f, fi) => (
                      <li key={fi} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(226,234,240,0.65)', fontSize: '.82rem' }}>
                        <i className="bi bi-check-circle-fill" style={{ color: '#6ac5c0', fontSize: '.75rem', flexShrink: 0 }}></i>{f}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.07)', marginBottom: '1rem' }}>
                    <span style={{ color: '#6ac5c0', fontWeight: 700, fontSize: '1.2rem' }}>₹{svc.price}</span>
                    <span style={{ color: 'rgba(226,234,240,0.4)', fontSize: '.8rem' }}>{svc.duration}</span>
                  </div>
                  <button onClick={() => open(svc)} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                    Book Now <i className="bi bi-calendar-check"></i>
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Pricing Table */}
        <section style={{ marginBottom: '4.5rem' }}>
          <h2 className="sec-title"><i className="bi bi-tags-fill" style={{ color: '#6ac5c0' }}></i>Session Packages</h2>
          <div className="card-flat" style={{ padding: '2rem', overflow: 'hidden' }}>
            {pricing.map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', borderRadius: '10px', marginBottom: '4px', transition: 'background .2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(106,197,192,0.06)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <span style={{ color: '#e2eaf0', fontWeight: 500, fontSize: '.9rem' }}>{p.label}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {p.note && <span style={{ padding: '.2rem .7rem', borderRadius: '99px', background: 'rgba(106,197,192,0.12)', color: '#6ac5c0', fontSize: '.72rem', fontWeight: 700 }}>{p.note}</span>}
                  <span style={{ color: '#6ac5c0', fontWeight: 700, fontSize: '.95rem' }}>{p.price}</span>
                </div>
              </div>
            ))}
            <p style={{ color: 'rgba(226,234,240,0.35)', fontSize: '.78rem', textAlign: 'center', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              * Prices vary based on therapy type and duration. All packages include consultation.
            </p>
          </div>
        </section>

        {/* Offer Banner */}
        <div style={{ borderRadius: '20px', background: 'linear-gradient(135deg, rgba(11,74,85,0.8), rgba(3,35,42,0.9))', border: '1px solid rgba(106,197,192,0.35)', padding: '3rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(106,197,192,0.08), transparent 70%)' }} />
          <i className="bi bi-gift-fill" style={{ color: '#6ac5c0', fontSize: '2.5rem', display: 'block', marginBottom: '1rem' }}></i>
          <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#6ac5c0', fontSize: '1.75rem', fontWeight: 700, marginBottom: '.75rem' }}>First Time Visitor Offer</h3>
          <p style={{ color: 'rgba(226,234,240,0.65)', marginBottom: '1.25rem' }}>Book your first session and get 20% off any 60-minute therapy</p>
          <div style={{ display: 'inline-block', padding: '.6rem 1.5rem', borderRadius: '10px', background: 'rgba(0,0,0,0.4)', border: '1px dashed rgba(106,197,192,0.5)', color: '#6ac5c0', fontFamily: 'monospace', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '.1em', marginBottom: '1.5rem' }}>WELCOME20</div>
          <br />
          <button onClick={() => open({ name: 'First Time Offer' })} className="btn btn-fill">Claim Offer <i className="bi bi-arrow-right"></i></button>
        </div>

      </div>

      {/* Booking Modal */}
      {modal && (
        <>
          <div onClick={() => setModal(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)', zIndex: 200 }} />
          <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '100%', maxWidth: 500, maxHeight: '90vh', overflowY: 'auto', background: '#0a1e2a', border: '1px solid rgba(106,197,192,0.25)', borderRadius: '20px', zIndex: 201, boxShadow: '0 24px 80px rgba(0,0,0,0.6)' }}>
            <div style={{ position: 'sticky', top: 0, background: '#0a1e2a', padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(106,197,192,0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.15rem', fontWeight: 700 }}>
                <i className="bi bi-calendar-check" style={{ color: '#6ac5c0', marginRight: '8px' }}></i>Book Appointment
              </h3>
              <button onClick={() => setModal(false)} style={{ background: 'none', border: 'none', color: 'rgba(226,234,240,0.5)', fontSize: '1.5rem', cursor: 'pointer', lineHeight: 1 }}>&times;</button>
            </div>
            <form onSubmit={submit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { label: 'Selected Service', name: 'service', type: 'text', readOnly: true },
                { label: 'Your Name *', name: 'patientName', type: 'text' },
                { label: 'Email Address *', name: 'patientEmail', type: 'email' },
                { label: 'Phone Number *', name: 'patientPhone', type: 'tel' },
                { label: 'Preferred Date *', name: 'date', type: 'date' },
              ].map(f => (
                <div key={f.name}>
                  <label style={{ display: 'block', color: 'rgba(226,234,240,0.6)', fontSize: '.8rem', marginBottom: '.4rem' }}>{f.label}</label>
                  <input type={f.type} name={f.name} value={form[f.name]} onChange={change} readOnly={f.readOnly} required={!f.readOnly} className="inp" />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', color: 'rgba(226,234,240,0.6)', fontSize: '.8rem', marginBottom: '.4rem' }}>Preferred Time *</label>
                <select name="time" value={form.time} onChange={change} required className="inp" style={{ cursor: 'pointer' }}>
                  <option value="">Select time</option>
                  {['9:00 AM','10:00 AM','11:00 AM','12:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: 'rgba(226,234,240,0.6)', fontSize: '.8rem', marginBottom: '.4rem' }}>Duration</label>
                <select name="duration" value={form.duration} onChange={change} className="inp" style={{ cursor: 'pointer' }}>
                  {['45','60','75','90'].map(d => <option key={d} value={d}>{d} minutes</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: 'rgba(226,234,240,0.6)', fontSize: '.8rem', marginBottom: '.4rem' }}>Special Requests</label>
                <textarea name="notes" value={form.notes} onChange={change} rows={3} placeholder="Any specific concerns..." className="inp" style={{ resize: 'vertical' }} />
              </div>
              <div style={{ display: 'flex', gap: '10px', paddingTop: '.5rem' }}>
                <button type="button" onClick={() => setModal(false)} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
                <button type="submit" className="btn btn-fill" style={{ flex: 1, justifyContent: 'center' }}>Confirm Booking</button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
