import { useCart } from '../../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const getBadgeColor = (badge) => {
    if (badge === 'bestseller') return 'bg-orange-500';
    if (badge === 'new') return 'bg-green-500';
    if (badge === 'hot') return 'bg-red-500';
    if (badge === 'limited') return 'bg-purple-500';
    return 'bg-[#6ac5c0]';
  };

  const getBadgeIcon = (badge) => {
    if (badge === 'bestseller') return 'bi-star-fill';
    if (badge === 'new') return 'bi-gem';
    if (badge === 'hot') return 'bi-fire';
    return 'bi-tag-fill';
  };

  return (
    <div className="glass-card p-4 hover:scale-105 transition-all relative group">
      {product.badge && (
        <span className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-semibold text-white ${getBadgeColor(product.badge)} flex items-center gap-1 z-10`}>
          <i className={`${getBadgeIcon(product.badge)} text-xs`}></i>
          {product.badge.toUpperCase()}
        </span>
      )}
      
      <div className="w-full h-48 rounded-xl overflow-hidden mb-4 bg-white/5">
        <img 
          src={product.images?.[0] || 'https://via.placeholder.com/300x200?text=Product'} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
      </div>
      
      <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{product.name}</h3>
      <p className="text-white/50 text-xs mb-2 line-clamp-2">{product.description?.substring(0, 80)}...</p>
      
      <div className="flex items-center gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <i key={i} className={`bi ${i < Math.floor(product.rating || 0) ? 'bi-star-fill' : 'bi-star'} text-yellow-400 text-xs`}></i>
        ))}
        <span className="text-white/40 text-xs ml-1">({product.reviews || 0})</span>
      </div>
      
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
        <div>
          <span className="text-[#6ac5c0] font-bold text-xl">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-white/30 text-sm line-through ml-2">₹{product.originalPrice}</span>
          )}
        </div>
        <button
          onClick={() => addToCart(product)}
          className="w-10 h-10 rounded-full border-2 border-[#6ac5c0] text-[#6ac5c0] hover:bg-[#6ac5c0] hover:text-[#02121c] transition-all hover:scale-110"
        >
          <i className="bi bi-cart-plus"></i>
        </button>
      </div>
    </div>
  );
}

export default ProductCard;