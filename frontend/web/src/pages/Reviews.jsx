import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const filters = [
  { id: 'all', label: 'All Reviews' }, { id: '5', label: '5 Star' },
  { id: '4', label: '4 Star' }, { id: '3', label: '3 Star' },
];

const videos = [
  { id: 'ON7DivsisIs', title: 'Deep Tissue Massage', dur: '10:24', thumb: 'https://images.unsplash.com/photo-1639162906614-0603b0ae95fd?w=500' },
  { id: 'gWtvrL45taY', title: 'Aromatherapy Massage', dur: '8:15', thumb: 'https://plus.unsplash.com/premium_photo-1664476334829-f684e252a7b1?w=500' },
  { id: 'E2LVrjHUMe8', title: 'Hot Stone Therapy', dur: '12:30', thumb: 'https://plus.unsplash.com/premium_photo-1726862888126-cd0632433d6d?w=500' },
];

const summary = { avg: 4.8, total: 1284, dist: { 5: 85, 4: 10, 3: 3, 2: 1, 1: 1 } };

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [rating, setRating] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ userName: '', userEmail: '', service: '', rating: 5, comment: '' });

  useEffect(() => { fetch(); }, [page, rating]);

  const fetch = async () => {
    try {
      const r = await axios.get(`http://localhost:5000/api/reviews?page=${page}&rating=${rating}`);
      setReviews(r.data.reviews || []); setPages(r.data.totalPages || 1);
    } catch {}
  };

  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/reviews', form);
      toast.success('Review submitted! It will be published after moderation.');
      setShowForm(false); setForm({ userName: '', userEmail: '', service: '', rating: 5, comment: '' }); fetch();
    } catch { toast.error('Failed to submit review'); }
  };

  const helpful = async id => {
    try { await axios.put(`http://localhost:5000/api/reviews/${id}/helpful`); fetch(); toast.success('Thanks!'); } catch {}
  };

  return (
    <div className="page-bg">
      <div className="wrap" style={{ padding: '5rem 1.5rem' }}>

        {/* Header */}
        <div className="ph">
          <h1>Client Reviews</h1>
          <div className="ph-bar" />
          <p>Real stories from real people who found healing at Zara Therapy Clinic</p>
        </div>

        {/* Rating Summary */}
        <div className="card-flat" style={{ padding: '2rem', marginBottom: '3rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '2.5rem', alignItems: 'center' }}>
            <div style={{ textAlign: 'center', minWidth: 120 }}>
              <div style={{ fontSize: '4rem', fontWeight: 700, color: '#6ac5c0', fontFamily: "'Playfair Display',serif", lineHeight: 1 }}>{summary.avg}</div>
              <div style={{ display: 'flex', gap: '3px', justifyContent: 'center', margin: '.5rem 0' }}>
                {[...Array(5)].map((_, i) => <i key={i} className="bi bi-star-fill" style={{ color: '#fbbf24', fontSize: '.9rem' }}></i>)}
              </div>
              <div style={{ color: 'rgba(226,234,240,0.4)', fontSize: '.78rem' }}>{summary.total.toLocaleString()} reviews</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[5, 4, 3, 2, 1].map(s => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.78rem', width: 40 }}>{s} star</span>
                  <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${summary.dist[s]}%`, background: 'linear-gradient(90deg, #6ac5c0, #9ff0e8)', borderRadius: '99px', transition: 'width .6s ease' }} />
                  </div>
                  <span style={{ color: 'rgba(226,234,240,0.4)', fontSize: '.78rem', width: 32 }}>{summary.dist[s]}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Video Testimonials */}
        <section style={{ marginBottom: '3.5rem' }}>
          <h2 className="sec-title"><i className="bi bi-camera-reels-fill" style={{ color: '#6ac5c0' }}></i>Video Testimonials</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1.5rem' }}>
            {videos.map((v, i) => (
              <div key={i} onClick={() => window.open(`https://www.youtube.com/watch?v=${v.id}`, '_blank')} className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}>
                <div style={{ position: 'relative', height: 170 }}>
                  <img src={v.thumb} alt={v.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(106,197,192,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="bi bi-play-fill" style={{ color: '#020e16', fontSize: '1.3rem', marginLeft: '3px' }}></i>
                    </div>
                  </div>
                </div>
                <div style={{ padding: '1rem 1.25rem' }}>
                  <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '.9rem' }}>{v.title}</h4>
                  <p style={{ color: 'rgba(226,234,240,0.4)', fontSize: '.75rem', marginTop: '.2rem' }}>{v.dur} min</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Filters + Write */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {filters.map(f => (
              <button key={f.id} onClick={() => { setRating(f.id); setPage(1); }} style={{
                padding: '.45rem 1.1rem', borderRadius: '99px', border: '1px solid',
                borderColor: rating === f.id ? '#6ac5c0' : 'rgba(106,197,192,0.2)',
                background: rating === f.id ? 'rgba(106,197,192,0.15)' : 'transparent',
                color: rating === f.id ? '#6ac5c0' : 'rgba(226,234,240,0.6)',
                cursor: 'pointer', fontSize: '.82rem', fontWeight: 500, transition: 'all .25s'
              }}>{f.label}</button>
            ))}
          </div>
          <button onClick={() => setShowForm(true)} className="btn btn-fill">
            <i className="bi bi-pencil-square"></i> Write a Review
          </button>
        </div>

        {/* Reviews Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
          {reviews.map(r => (
            <div key={r._id} className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(106,197,192,0.2), rgba(106,197,192,0.05))', border: '1px solid rgba(106,197,192,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className="bi bi-person-circle" style={{ color: '#6ac5c0', fontSize: '1.1rem' }}></i>
                  </div>
                  <div>
                    <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '.88rem' }}>{r.userName}</h4>
                    <p style={{ color: 'rgba(226,234,240,0.35)', fontSize: '.72rem' }}>Verified client</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[...Array(5)].map((_, j) => <i key={j} className={`bi ${j < r.rating ? 'bi-star-fill' : 'bi-star'}`} style={{ color: '#fbbf24', fontSize: '.72rem' }}></i>)}
                </div>
              </div>
              <span style={{ display: 'inline-block', padding: '.2rem .7rem', borderRadius: '99px', background: 'rgba(106,197,192,0.1)', color: '#6ac5c0', fontSize: '.72rem', fontWeight: 600, marginBottom: '.75rem' }}>{r.service}</span>
              <p style={{ color: 'rgba(226,234,240,0.65)', fontSize: '.85rem', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1rem' }}>"{r.comment}"</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '.75rem', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <span style={{ color: 'rgba(226,234,240,0.3)', fontSize: '.72rem' }}>{new Date(r.createdAt).toLocaleDateString()}</span>
                <button onClick={() => helpful(r._id)} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'none', border: 'none', color: 'rgba(226,234,240,0.4)', cursor: 'pointer', fontSize: '.78rem', transition: 'color .2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#6ac5c0'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(226,234,240,0.4)'}>
                  <i className="bi bi-hand-thumbs-up"></i> Helpful ({r.helpful || 0})
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(106,197,192,0.3)', background: 'transparent', color: '#6ac5c0', cursor: 'pointer', opacity: page === 1 ? .3 : 1 }}>
              <i className="bi bi-chevron-left"></i>
            </button>
            {[...Array(pages)].map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)} style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid', borderColor: page === i + 1 ? '#6ac5c0' : 'rgba(106,197,192,0.2)', background: page === i + 1 ? 'rgba(106,197,192,0.15)' : 'transparent', color: page === i + 1 ? '#6ac5c0' : 'rgba(226,234,240,0.5)', cursor: 'pointer', fontWeight: 600, fontSize: '.85rem' }}>{i + 1}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(106,197,192,0.3)', background: 'transparent', color: '#6ac5c0', cursor: 'pointer', opacity: page === pages ? .3 : 1 }}>
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        )}

      </div>

      {/* Write Review Modal */}
      {showForm && (
        <>
          <div onClick={() => setShowForm(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)', zIndex: 200 }} />
          <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '100%', maxWidth: 460, background: '#0a1e2a', border: '1px solid rgba(106,197,192,0.25)', borderRadius: '20px', zIndex: 201, boxShadow: '0 24px 80px rgba(0,0,0,0.6)' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(106,197,192,0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.1rem', fontWeight: 700 }}>Write a Review</h3>
              <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', color: 'rgba(226,234,240,0.5)', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
            </div>
            <form onSubmit={submit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input name="userName" placeholder="Your Name" value={form.userName} onChange={change} required className="inp" />
              <input name="userEmail" type="email" placeholder="Your Email" value={form.userEmail} onChange={change} required className="inp" />
              <select name="service" value={form.service} onChange={change} required className="inp" style={{ cursor: 'pointer' }}>
                <option value="">Select Service</option>
                {['Deep Tissue Massage','Aromatherapy','Hot Stone Therapy','Cupping Therapy','Lymphatic Drainage'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <div>
                <label style={{ color: 'rgba(226,234,240,0.5)', fontSize: '.8rem', display: 'block', marginBottom: '.5rem' }}>Your Rating</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[5,4,3,2,1].map(s => (
                    <label key={s} style={{ cursor: 'pointer', fontSize: '1.5rem', color: form.rating >= s ? '#fbbf24' : 'rgba(255,255,255,0.15)', transition: 'color .2s' }}>
                      <input type="radio" name="rating" value={s} checked={form.rating == s} onChange={change} style={{ display: 'none' }} />
                      <i className="bi bi-star-fill"></i>
                    </label>
                  ))}
                </div>
              </div>
              <textarea name="comment" placeholder="Share your experience..." value={form.comment} onChange={change} rows={4} required className="inp" style={{ resize: 'vertical' }} />
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="button" onClick={() => setShowForm(false)} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
                <button type="submit" className="btn btn-fill" style={{ flex: 1, justifyContent: 'center' }}>Submit Review</button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
