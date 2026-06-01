import { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const cats = [
  { id: 'all', label: 'All Products', icon: 'bi-grid-3x3' },
  { id: 'essential-oils', label: 'Essential Oils', icon: 'bi-droplet' },
  { id: 'lotions', label: 'Lotions & Creams', icon: 'bi-cup-straw' },
  { id: 'massage-tools', label: 'Massage Tools', icon: 'bi-motherboard' },
  { id: 'accessories', label: 'Accessories', icon: 'bi-moon-stars' },
];

const benefits = [
  { icon: 'bi-award-fill', title: 'Premium Quality', desc: 'All products are therapeutic grade' },
  { icon: 'bi-flower1', title: 'Natural Ingredients', desc: 'Organic and natural ingredients' },
  { icon: 'bi-truck', title: 'Free Delivery', desc: 'Free shipping on orders above ₹1,000' },
  { icon: 'bi-arrow-return-left', title: 'Easy Returns', desc: '7-day hassle-free return policy' },
];

const badgeColor = b => ({ bestseller: '#f97316', new: '#22c55e', hot: '#ef4444' }[b] || '#6ac5c0');

export default function Products() {
  const [products, setProducts] = useState([]);
  const [cat, setCat] = useState('all');
  const { addToCart } = useCart();

  const [seeding, setSeeding] = useState(false);

  const seedProducts = async () => {
    setSeeding(true);
    try {
      await axios.post('http://localhost:5000/api/products/seed');
      const r = await axios.get(`http://localhost:5000/api/products?category=${cat}`);
      setProducts(r.data.products || []);
      toast.success('Products loaded successfully!');
    } catch { toast.error('Failed to seed products'); }
    setSeeding(false);
  };

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products?category=${cat}`)
      .then(r => setProducts(r.data.products || []))
      .catch(() => {});
  }, [cat]);

  return (
    <div className="page-bg">
      <div className="wrap" style={{ padding: '5rem 1.5rem' }}>

        {/* Header */}
        <div className="ph">
          <h1>Our Products</h1>
          <div className="ph-bar" />
          <p>Premium quality therapeutic products for your wellness journey</p>
        </div>

        {/* Category Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '2.5rem' }}>
          {cats.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '.5rem 1.25rem', borderRadius: '99px', border: '1px solid',
              borderColor: cat === c.id ? '#6ac5c0' : 'rgba(106,197,192,0.2)',
              background: cat === c.id ? 'rgba(106,197,192,0.15)' : 'transparent',
              color: cat === c.id ? '#6ac5c0' : 'rgba(226,234,240,0.6)',
              cursor: 'pointer', fontSize: '.85rem', fontWeight: 500, transition: 'all .25s'
            }}>
              <i className={`bi ${c.icon}`} style={{ fontSize: '.85rem' }}></i>{c.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <i className="bi bi-box-seam" style={{ fontSize: '3.5rem', color: 'rgba(226,234,240,0.15)', display: 'block', marginBottom: '1rem' }}></i>
            <p style={{ color: 'rgba(226,234,240,0.35)', marginBottom: '1.5rem' }}>No products found. Load sample products to get started.</p>
            <button onClick={seedProducts} disabled={seeding} className="btn btn-fill" style={{ opacity: seeding ? .6 : 1, cursor: seeding ? 'not-allowed' : 'pointer' }}>
              <i className={`bi ${seeding ? 'bi-arrow-repeat' : 'bi-download'}`}></i>
              {seeding ? ' Loading...' : ' Load Sample Products'}
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
            {products.map(p => (
              <div key={p._id} className="card" style={{ padding: '1.25rem', position: 'relative' }}>
                {p.badge && (
                  <span style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '.2rem .65rem', borderRadius: '99px', background: badgeColor(p.badge), color: '#fff', fontSize: '.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', zIndex: 1 }}>
                    {p.badge}
                  </span>
                )}
                <div style={{ width: '100%', height: 200, borderRadius: '12px', overflow: 'hidden', marginBottom: '1rem', background: 'rgba(255,255,255,0.03)' }}>
                  <img src={p.images?.[0] || 'https://via.placeholder.com/300x200?text=Product'} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .4s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                </div>
                <h3 style={{ color: '#fff', fontWeight: 600, fontSize: '.95rem', marginBottom: '.35rem' }}>{p.name}</h3>
                <p style={{ color: 'rgba(226,234,240,0.4)', fontSize: '.78rem', marginBottom: '.75rem', lineHeight: 1.5 }}>{p.description?.substring(0, 70)}...</p>
                <div style={{ display: 'flex', gap: '2px', marginBottom: '.75rem' }}>
                  {[...Array(5)].map((_, j) => (
                    <i key={j} className={`bi ${j < Math.floor(p.rating || 0) ? 'bi-star-fill' : 'bi-star'}`} style={{ color: '#fbbf24', fontSize: '.72rem' }}></i>
                  ))}
                  <span style={{ color: 'rgba(226,234,240,0.3)', fontSize: '.72rem', marginLeft: '4px' }}>({p.reviews || 0})</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '.75rem', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                  <div>
                    <span style={{ color: '#6ac5c0', fontWeight: 700, fontSize: '1.15rem' }}>₹{p.price}</span>
                    {p.originalPrice && <span style={{ color: 'rgba(226,234,240,0.25)', fontSize: '.8rem', textDecoration: 'line-through', marginLeft: '6px' }}>₹{p.originalPrice}</span>}
                  </div>
                  <button onClick={() => { addToCart(p); toast.success('Added to cart!'); }} style={{
                    width: 38, height: 38, borderRadius: '50%',
                    border: '1px solid rgba(106,197,192,0.35)', background: 'transparent',
                    color: '#6ac5c0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all .25s'
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#6ac5c0'; e.currentTarget.style.color = '#020e16'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6ac5c0'; }}>
                    <i className="bi bi-cart-plus" style={{ fontSize: '.9rem' }}></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Benefits */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1.25rem' }}>
          {benefits.map((b, i) => (
            <div key={i} className="card" style={{ padding: '1.75rem', textAlign: 'center' }}>
              <i className={`bi ${b.icon}`} style={{ color: '#6ac5c0', fontSize: '1.75rem', display: 'block', marginBottom: '.75rem' }}></i>
              <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '.9rem', marginBottom: '.35rem' }}>{b.title}</h4>
              <p style={{ color: 'rgba(226,234,240,0.4)', fontSize: '.78rem' }}>{b.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
