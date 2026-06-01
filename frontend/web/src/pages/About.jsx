const stats = [
  { n: '13+', l: 'Years of Excellence' },
  { n: '15k+', l: 'Happy Patients' },
  { n: '12', l: 'Expert Therapists' },
  { n: '30+', l: 'Therapies Offered' },
];

const values = ['Compassion', 'Excellence', 'Integrity', 'Respect', 'Holistic Care', 'Innovation', 'Empathy', 'Quality'];

const team = [
  { name: 'Dr. Zara Hayes', role: 'Founder · Sports Rehab', exp: '16+ years', icon: 'bi-person-badge-fill' },
  { name: 'Elena Martinez', role: 'Lymphatic & Aromatherapy', exp: '11 years', icon: 'bi-person-heart' },
  { name: 'Dr. Anil Kapoor', role: 'Myofascial & Cupping', exp: '14 years', icon: 'bi-person-workspace' },
];

export default function About() {
  return (
    <div className="page-bg">
      <div className="wrap" style={{ padding: '5rem 1.5rem' }}>

        {/* Header */}
        <div className="ph">
          <h1>About Zara Therapy Clinic</h1>
          <div className="ph-bar" />
          <p>Healing through touch, science, and compassion since 2012</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1.25rem', marginBottom: '5rem' }}>
          {stats.map((s, i) => (
            <div key={i} className="card" style={{ padding: '2rem', textAlign: 'center' }}>
              <div className="stat-n">{s.n}</div>
              <div style={{ color: 'rgba(226,234,240,0.45)', fontSize: '.78rem', marginTop: '.4rem', textTransform: 'uppercase', letterSpacing: '.06em' }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Story */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '2rem', marginBottom: '5rem', alignItems: 'center' }}>
          <div className="card" style={{ padding: '2.5rem' }}>
            <div style={{ width: 56, height: 56, borderRadius: '14px', background: 'rgba(106,197,192,0.1)', border: '1px solid rgba(106,197,192,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <i className="bi bi-water" style={{ color: '#6ac5c0', fontSize: '1.5rem' }}></i>
            </div>
            <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>Our Story</h3>
            <p style={{ color: 'rgba(226,234,240,0.6)', lineHeight: 1.8, marginBottom: '1rem' }}>
              Zara Therapy Clinic was founded in 2012 by Dr. Zara Hayes with a simple yet powerful vision: to create a sanctuary where evidence-based manual therapy meets holistic wellness.
            </p>
            <p style={{ color: 'rgba(226,234,240,0.6)', lineHeight: 1.8 }}>
              Our name "Zara" means "blooming flower" — symbolizing our commitment to helping every patient blossom into their healthiest, most balanced self. Over the past decade, we've helped over 15,000 patients find relief from chronic pain.
            </p>
          </div>
          <div style={{ position: 'relative' }}>
            <img src="https://plus.unsplash.com/premium_photo-1664378616928-dc6842677183?w=700" alt="About" style={{ width: '100%', borderRadius: '20px', border: '1px solid rgba(106,197,192,0.15)', display: 'block' }} />
            <div style={{ position: 'absolute', top: '1.5rem', left: '-1rem', background: 'rgba(6,21,32,0.95)', border: '1px solid rgba(106,197,192,0.3)', borderRadius: '14px', padding: '1rem 1.25rem' }}>
              <div style={{ color: '#6ac5c0', fontWeight: 700, fontSize: '1.4rem', fontFamily: "'Playfair Display',serif" }}>2012</div>
              <div style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.72rem', textTransform: 'uppercase', letterSpacing: '.06em' }}>Founded</div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.5rem', marginBottom: '5rem' }}>
          {[
            { icon: 'bi-bullseye', title: 'Our Mission', text: 'To provide exceptional, personalized manual therapy that alleviates pain, restores function, and enhances overall well-being through evidence-based, results-driven treatments.', points: ['Evidence-based, results-driven treatments', 'Continuous education and skill development', 'Creating a warm, welcoming environment'] },
            { icon: 'bi-eye', title: 'Our Vision', text: 'To be the most trusted and innovative manual therapy clinic, setting new standards for therapeutic excellence and making quality care accessible to all.', points: ['Manual therapy recognized as essential healthcare', 'Every person has access to quality therapeutic care', 'Holistic wellness integrated into daily life'] },
          ].map((item, i) => (
            <div key={i} className="card" style={{ padding: '2.5rem' }}>
              <div style={{ width: 56, height: 56, borderRadius: '14px', background: 'rgba(106,197,192,0.1)', border: '1px solid rgba(106,197,192,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <i className={`bi ${item.icon}`} style={{ color: '#6ac5c0', fontSize: '1.5rem' }}></i>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.3rem', fontWeight: 700, marginBottom: '.75rem' }}>{item.title}</h3>
              <p style={{ color: 'rgba(226,234,240,0.6)', lineHeight: 1.8, marginBottom: '1.25rem', fontSize: '.9rem' }}>{item.text}</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {item.points.map((p, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'rgba(226,234,240,0.65)', fontSize: '.85rem' }}>
                    <i className="bi bi-check-circle-fill" style={{ color: '#6ac5c0', fontSize: '.8rem', marginTop: '3px', flexShrink: 0 }}></i>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Values */}
        <section style={{ marginBottom: '5rem' }}>
          <h2 className="sec-title"><i className="bi bi-gem" style={{ color: '#6ac5c0' }}></i>Our Core Values</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {values.map((v, i) => (
              <span key={i} style={{
                padding: '.45rem 1.1rem', borderRadius: '99px',
                border: '1px solid rgba(106,197,192,0.3)', color: '#6ac5c0',
                fontSize: '.82rem', fontWeight: 500, cursor: 'default',
                transition: 'all .25s', background: 'rgba(106,197,192,0.05)'
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(106,197,192,0.15)'; e.currentTarget.style.borderColor = '#6ac5c0'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(106,197,192,0.05)'; e.currentTarget.style.borderColor = 'rgba(106,197,192,0.3)'; }}>
                <i className="bi bi-heart-fill" style={{ fontSize: '.65rem', marginRight: '6px' }}></i>{v}
              </span>
            ))}
          </div>
        </section>

        {/* Team */}
        <section>
          <h2 className="sec-title"><i className="bi bi-people-fill" style={{ color: '#6ac5c0' }}></i>Our Expert Team</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1.5rem' }}>
            {team.map((m, i) => (
              <div key={i} className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
                <div style={{ width: 100, height: 100, borderRadius: '50%', margin: '0 auto 1.25rem', background: 'linear-gradient(135deg, rgba(106,197,192,0.15), rgba(106,197,192,0.05))', border: '2px solid rgba(106,197,192,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className={`bi ${m.icon}`} style={{ color: '#6ac5c0', fontSize: '2.5rem' }}></i>
                </div>
                <h4 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.15rem', fontWeight: 700 }}>{m.name}</h4>
                <div className="t-line t-line-c"></div>
                <p style={{ color: '#6ac5c0', fontSize: '.85rem', fontWeight: 500 }}>{m.role}</p>
                <span style={{ display: 'inline-block', marginTop: '.75rem', padding: '.2rem .75rem', borderRadius: '99px', background: 'rgba(106,197,192,0.08)', color: 'rgba(226,234,240,0.5)', fontSize: '.72rem' }}>{m.exp} experience</span>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
