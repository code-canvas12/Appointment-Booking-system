import { useState } from 'react';
import toast from 'react-hot-toast';

const info = [
  { icon: 'bi-geo-alt-fill', title: 'Visit Us', lines: ['Aptech Computer Education', 'North Nazimabad, Karachi'] },
  { icon: 'bi-telephone-fill', title: 'Call Us', lines: ['+91 98765 43210', 'Available 8am – 8pm'] },
  { icon: 'bi-envelope-fill', title: 'Email Us', lines: ['care@zaratherapy.clinic', 'Reply within 2 hours'] },
];

const hours = [
  { day: 'Monday – Friday', time: '8:00 AM – 8:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
  { day: 'Sunday', time: '10:00 AM – 4:00 PM' },
  { day: 'Public Holidays', time: '10:00 AM – 2:00 PM' },
];

const faqs = [
  { q: 'What should I wear for my therapy session?', a: 'Wear comfortable, loose-fitting clothing. For most therapies, you can undress to your comfort level.' },
  { q: 'Do you accept insurance?', a: 'Yes, we accept most major health insurance plans. Please contact us with your insurance details.' },
  { q: 'How long is a typical session?', a: 'Sessions typically range from 45 to 90 minutes. Your first visit may include additional consultation time.' },
  { q: 'Is there parking available?', a: 'Yes, we have free parking available for all clients with a dedicated parking lot.' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [open, setOpen] = useState(null);

  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const submit = e => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you shortly.');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="page-bg">
      <div className="wrap" style={{ padding: '5rem 1.5rem' }}>

        {/* Header */}
        <div className="ph">
          <h1>Contact Us</h1>
          <div className="ph-bar" />
          <p>We're here to help you on your wellness journey. Reach out anytime.</p>
        </div>

        {/* Info Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.25rem', marginBottom: '4rem' }}>
          {info.map((c, i) => (
            <div key={i} className="card" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ width: 60, height: 60, borderRadius: '16px', background: 'rgba(106,197,192,0.1)', border: '1px solid rgba(106,197,192,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                <i className={`bi ${c.icon}`} style={{ color: '#6ac5c0', fontSize: '1.4rem' }}></i>
              </div>
              <h3 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', marginBottom: '.75rem' }}>{c.title}</h3>
              {c.lines.map((l, j) => <p key={j} style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.85rem', lineHeight: 1.6 }}>{l}</p>)}
            </div>
          ))}
        </div>

        {/* Map + Form */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          <div className="card-flat" style={{ padding: '6px', height: 420 }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.152233851048!2d67.03217337488202!3d24.926883342597407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f90157042d3%3A0x93d609e8bec9a880!2sAptech%20Computer%20Education%20North%20Nazimabad%20Center!5e0!3m2!1sen!2s!4v1773164260843!5m2!1sen!2s"
              style={{ width: '100%', height: '100%', borderRadius: '16px', border: 'none' }}
              allowFullScreen loading="lazy"
            />
          </div>

          <div className="card-flat" style={{ padding: '2rem' }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.5rem' }}>Send a Message</h3>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <input name="name" placeholder="Your Name" value={form.name} onChange={change} required className="inp" />
                <input name="email" type="email" placeholder="Email Address" value={form.email} onChange={change} required className="inp" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <input name="phone" type="tel" placeholder="Phone Number" value={form.phone} onChange={change} className="inp" />
                <select name="subject" value={form.subject} onChange={change} required className="inp" style={{ cursor: 'pointer' }}>
                  <option value="">Select Subject</option>
                  <option value="Booking">Booking Inquiry</option>
                  <option value="Service">Service Information</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <textarea name="message" placeholder="Your Message" value={form.message} onChange={change} rows={5} required className="inp" style={{ resize: 'vertical' }} />
              <button type="submit" className="btn btn-fill" style={{ justifyContent: 'center' }}>
                <i className="bi bi-send"></i> Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Hours */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 className="sec-title"><i className="bi bi-clock-history" style={{ color: '#6ac5c0' }}></i>Business Hours</h2>
          <div className="card-flat" style={{ padding: '1.5rem', maxWidth: 560 }}>
            {hours.map((h, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '.9rem 1rem', borderRadius: '10px', transition: 'background .2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(106,197,192,0.06)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <span style={{ color: 'rgba(226,234,240,0.6)', fontSize: '.88rem' }}>{h.day}</span>
                <span style={{ color: '#6ac5c0', fontWeight: 600, fontSize: '.88rem' }}>{h.time}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="sec-title"><i className="bi bi-question-circle-fill" style={{ color: '#6ac5c0' }}></i>Frequently Asked Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {faqs.map((f, i) => (
              <div key={i} className="card-flat" style={{ overflow: 'hidden' }}>
                <button onClick={() => setOpen(open === i ? null : i)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.1rem 1.5rem', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  <span style={{ color: '#e2eaf0', fontWeight: 500, fontSize: '.9rem' }}>{f.q}</span>
                  <i className={`bi bi-chevron-${open === i ? 'up' : 'down'}`} style={{ color: '#6ac5c0', fontSize: '.8rem', flexShrink: 0, marginLeft: '1rem' }}></i>
                </button>
                {open === i && (
                  <div style={{ padding: '0 1.5rem 1.25rem', borderTop: '1px solid rgba(106,197,192,0.1)' }}>
                    <p style={{ color: 'rgba(226,234,240,0.55)', fontSize: '.88rem', lineHeight: 1.7, paddingTop: '1rem' }}>{f.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
