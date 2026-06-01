import { useCart } from '../../context/CartContext';

export default function CartSidebar({ isOpen, onClose }) {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
  if (!isOpen) return null;

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)', zIndex: 300 }} />
      <div style={{
        position: 'fixed', right: 0, top: 0, width: '100%', maxWidth: 420, height: '100%',
        background: 'linear-gradient(to bottom, #0a1e2a, #061520)',
        borderLeft: '1px solid rgba(106,197,192,0.15)',
        boxShadow: '-16px 0 64px rgba(0,0,0,0.5)',
        zIndex: 301, display: 'flex', flexDirection: 'column',
        animation: 'fadeIn .25s ease'
      }}>
        {/* Header */}
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(106,197,192,0.12)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
          <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <i className="bi bi-bag-fill" style={{ color: '#6ac5c0' }}></i>
            Your Cart
            <span style={{ padding: '.15rem .6rem', borderRadius: '99px', background: 'rgba(106,197,192,0.15)', color: '#6ac5c0', fontSize: '.72rem', fontWeight: 700 }}>
              {cartItems.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </h3>
          <button onClick={onClose} style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(226,234,240,0.6)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>&times;</button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', paddingTop: '4rem' }}>
              <i className="bi bi-bag-x" style={{ fontSize: '3rem', color: 'rgba(226,234,240,0.12)', display: 'block', marginBottom: '1rem' }}></i>
              <p style={{ color: 'rgba(226,234,240,0.35)', marginBottom: '1.5rem' }}>Your cart is empty</p>
              <button onClick={onClose} className="btn btn-outline" style={{ fontSize: '.82rem' }}>Continue Shopping</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cartItems.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ width: 72, height: 72, borderRadius: '12px', overflow: 'hidden', flexShrink: 0, background: 'rgba(255,255,255,0.04)' }}>
                    <img src={item.images?.[0] || 'https://via.placeholder.com/72'} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '.88rem', marginBottom: '.25rem' }}>{item.name}</h4>
                    <p style={{ color: '#6ac5c0', fontWeight: 700, fontSize: '.9rem', marginBottom: '.6rem' }}>₹{item.price}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ width: 28, height: 28, borderRadius: '8px', border: '1px solid rgba(106,197,192,0.3)', background: 'transparent', color: '#6ac5c0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, transition: 'all .2s' }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#6ac5c0'; e.currentTarget.style.color = '#020e16'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6ac5c0'; }}>−</button>
                      <span style={{ color: '#fff', fontSize: '.88rem', fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ width: 28, height: 28, borderRadius: '8px', border: '1px solid rgba(106,197,192,0.3)', background: 'transparent', color: '#6ac5c0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, transition: 'all .2s' }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#6ac5c0'; e.currentTarget.style.color = '#020e16'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6ac5c0'; }}>+</button>
                      <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'rgba(239,68,68,0.6)', cursor: 'pointer', fontSize: '.9rem', transition: 'color .2s' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(239,68,68,0.6)'}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid rgba(106,197,192,0.12)', flexShrink: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ color: 'rgba(226,234,240,0.6)', fontWeight: 500 }}>Total</span>
              <span style={{ color: '#6ac5c0', fontWeight: 700, fontSize: '1.25rem' }}>₹{getTotalPrice()}</span>
            </div>
            <button className="btn btn-fill" style={{ width: '100%', justifyContent: 'center', padding: '.75rem', marginBottom: '.6rem' }}>
              Proceed to Checkout <i className="bi bi-arrow-right"></i>
            </button>
            <button onClick={clearCart} style={{ width: '100%', padding: '.6rem', borderRadius: '99px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(226,234,240,0.4)', cursor: 'pointer', fontSize: '.82rem', transition: 'all .2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(239,68,68,0.4)'; e.currentTarget.style.color = '#f87171'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(226,234,240,0.4)'; }}>
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
