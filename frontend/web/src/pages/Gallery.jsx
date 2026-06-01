import { useState } from 'react';

const items = [
  { id: 1, cat: 'clinic', img: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?w=700', title: 'Modern Therapy Room', desc: 'Relaxing ambiance with natural light' },
  { id: 2, cat: 'clinic', img: 'https://plus.unsplash.com/premium_photo-1702599049445-5079acb0b812?w=700', title: 'Reception Area', desc: 'Welcoming space with herbal tea bar' },
  { id: 3, cat: 'clinic', img: 'https://plus.unsplash.com/premium_photo-1661767448598-f42428886f1c?w=700', title: 'Treatment Room', desc: 'State-of-the-art therapy equipment' },
  { id: 4, cat: 'therapy', img: 'https://plus.unsplash.com/premium_photo-1661698068272-987480c4074d?w=700', title: 'Deep Tissue Massage', desc: 'Releasing chronic muscle tension' },
  { id: 5, cat: 'therapy', img: 'https://plus.unsplash.com/premium_photo-1664910809537-39b90f531a5a?w=700', title: 'Aromatherapy Session', desc: 'Essential oils for deep relaxation' },
  { id: 6, cat: 'therapy', img: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=700', title: 'Hot Stone Therapy', desc: 'Warm basalt stones for deep relaxation' },
  { id: 7, cat: 'products', img: 'https://plus.unsplash.com/premium_photo-1675018082227-b9daac6483dc?w=700', title: 'Essential Oils Collection', desc: 'Pure therapeutic grade oils' },
  { id: 8, cat: 'products', img: 'https://images.pexels.com/photos/4046316/pexels-photo-4046316.jpeg?w=700', title: 'Therapy Lotions', desc: 'CBD infused and organic blends' },
  { id: 9, cat: 'products', img: 'https://plus.unsplash.com/premium_photo-1712592055488-07117449a301?w=700', title: 'Cupping Set', desc: 'Professional silicone cups' },
  { id: 10, cat: 'events', img: 'https://plus.unsplash.com/premium_photo-1726736475750-9579e00eb4d4?w=700', title: 'Wellness Workshop', desc: 'Monthly healing circles' },
  { id: 11, cat: 'events', img: 'https://plus.unsplash.com/premium_photo-1661963554665-67c3f9538c9d?w=700', title: 'Therapist Training', desc: 'Continuing education sessions' },
  { id: 12, cat: 'events', img: 'https://images.unsplash.com/photo-1528605105345-5344ea20e269?w=700', title: 'Community Event', desc: 'Free therapy awareness camps' },
];

const filters = [
  { id: 'all', label: 'All' }, { id: 'clinic', label: 'Clinic' },
  { id: 'therapy', label: 'Therapies' }, { id: 'products', label: 'Products' }, { id: 'events', label: 'Events' },
];

const videos = [
  { id: 'ON7DivsisIs', title: 'Deep Tissue Massage', dur: '10:24', thumb: 'https://images.unsplash.com/photo-1639162906614-0603b0ae95fd?w=500' },
  { id: 'gWtvrL45taY', title: 'Aromatherapy Massage', dur: '8:15', thumb: 'https://plus.unsplash.com/premium_photo-1664476334829-f684e252a7b1?w=500' },
  { id: 'E2LVrjHUMe8', title: 'Hot Stone Therapy', dur: '12:30', thumb: 'https://plus.unsplash.com/premium_photo-1726862888126-cd0632433d6d?w=500' },
];

const stats = [{ n: '1000+', l: 'Happy Clients' }, { n: '12', l: 'Therapists' }, { n: '30+', l: 'Therapies' }, { n: '2012', l: 'Founded' }];

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [video, setVideo] = useState(null);

  const filtered = items.filter(i => filter === 'all' || i.cat === filter);
  const visible = showAll ? filtered : filtered.slice(0, 9);

  return (
    <div className="page-bg">
      {/* Video Modal */}
      {video && (
        <div onClick={() => setVideo(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div onClick={e => e.stopPropagation()} style={{ position: 'relative', width: '100%', maxWidth: 900, aspectRatio: '16/9' }}>
            <button onClick={() => setVideo(null)} style={{ position: 'absolute', top: '-2.5rem', right: 0, background: 'none', border: 'none', color: '#fff', fontSize: '1.75rem', cursor: 'pointer' }}>&times;</button>
            <iframe src={`https://www.youtube.com/embed/${video}?autoplay=1`} style={{ width: '100%', height: '100%', borderRadius: '16px', border: 'none' }} allow="autoplay; fullscreen" allowFullScreen />
          </div>
        </div>
      )}

      <div className="wrap" style={{ padding: '5rem 1.5rem' }}>

        {/* Header */}
        <div className="ph">
          <h1>Our Gallery</h1>
          <div className="ph-bar" />
          <p>Experience the healing environment and moments of tranquility at Zara Therapy Clinic</p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '2.5rem' }}>
          {filters.map(f => (
            <button key={f.id} onClick={() => { setFilter(f.id); setShowAll(false); }} style={{
              padding: '.5rem 1.25rem', borderRadius: '99px', border: '1px solid',
              borderColor: filter === f.id ? '#6ac5c0' : 'rgba(106,197,192,0.2)',
              background: filter === f.id ? 'rgba(106,197,192,0.15)' : 'transparent',
              color: filter === f.id ? '#6ac5c0' : 'rgba(226,234,240,0.6)',
              cursor: 'pointer', fontSize: '.85rem', fontWeight: 500, transition: 'all .25s'
            }}>{f.label}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {visible.map(item => (
            <div key={item.id} style={{ position: 'relative', overflow: 'hidden', borderRadius: '16px', height: '240px', cursor: 'pointer', border: '1px solid rgba(106,197,192,0.1)', transition: 'border-color .3s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(106,197,192,0.45)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(106,197,192,0.1)'}>
              <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .5s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(2,14,22,0.85) 0%, transparent 55%)', opacity: 0, transition: 'opacity .3s', display: 'flex', alignItems: 'flex-end', padding: '1.25rem' }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                <div>
                  <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '.95rem', marginBottom: '.25rem' }}>{item.title}</h4>
                  <p style={{ color: 'rgba(226,234,240,0.65)', fontSize: '.78rem' }}>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show More/Less */}
        {filtered.length > 9 && (
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <button onClick={() => setShowAll(p => !p)} className="btn btn-outline">
              {showAll ? 'Show Less' : 'Load More'} <i className={`bi bi-arrow-${showAll ? 'up' : 'down'}`}></i>
            </button>
          </div>
        )}

        {/* Videos */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 className="sec-title"><i className="bi bi-camera-reels-fill" style={{ color: '#6ac5c0' }}></i>Video Testimonials</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1.5rem' }}>
            {videos.map((v, i) => (
              <div key={i} onClick={() => setVideo(v.id)} className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}>
                <div style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
                  <img src={v.thumb} alt={v.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .4s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(106,197,192,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 24px rgba(106,197,192,0.5)' }}>
                      <i className="bi bi-play-fill" style={{ color: '#020e16', fontSize: '1.4rem', marginLeft: '3px' }}></i>
                    </div>
                  </div>
                </div>
                <div style={{ padding: '1rem 1.25rem' }}>
                  <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '.95rem' }}>{v.title}</h4>
                  <p style={{ color: 'rgba(226,234,240,0.4)', fontSize: '.78rem', marginTop: '.25rem' }}>{v.dur} min</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '1.25rem' }}>
          {stats.map((s, i) => (
            <div key={i} className="card" style={{ padding: '1.75rem', textAlign: 'center' }}>
              <div className="stat-n">{s.n}</div>
              <div style={{ color: 'rgba(226,234,240,0.45)', fontSize: '.78rem', marginTop: '.35rem', textTransform: 'uppercase', letterSpacing: '.06em' }}>{s.l}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
