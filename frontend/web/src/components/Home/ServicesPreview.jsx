import { Link } from 'react-router-dom';

function ServicesPreview() {
  const services = [
    {
      name: 'Deep Tissue Massage',
      category: 'technique based',
      icon: 'bi-brightness-alt-high',
      description: 'Targets deep layers of muscle and fascia',
      link: '/services'
    },
    {
      name: 'Post-injury Rehab',
      category: 'medical aid',
      icon: 'bi-activity',
      description: 'Restore function and strength after injuries',
      link: '/services'
    },
    {
      name: 'Hot Stone Therapy',
      category: 'beauty & wellness',
      icon: 'bi-fire',
      description: 'Warm basalt stones for deep relaxation',
      link: '/services'
    }
  ];

  const products = [
    { name: 'Essential Oils', icon: 'bi-droplet', price: '₹850' },
    { name: 'Therapy Lotions', icon: 'bi-cup-straw', price: '₹1,450' },
    { name: 'Massagers', icon: 'bi-motherboard', price: '₹4,999' },
    { name: 'Cupping Sets', icon: 'bi-moon-stars', price: '₹2,499' }
  ];

  const categoryColors = {
    'technique based': 'bg-purple-500/20 text-purple-400 border-purple-500',
    'medical aid': 'bg-blue-500/20 text-blue-400 border-blue-500',
    'beauty & wellness': 'bg-pink-500/20 text-pink-400 border-pink-500'
  };

  const categoryIcons = {
    'technique based': '🔬',
    'medical aid': '🩺',
    'beauty & wellness': '🌸'
  };

  return (
    <>
      {/* Services Section */}
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-playfair mb-4">
            <i className="bi bi-grid-3x3-gap-fill text-[#6ac5c0] mr-3"></i>
            Services by Category
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#6ac5c0] to-transparent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Link
              key={index}
              to={service.link}
              className="glass-card p-6 block hover:scale-105 transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${categoryColors[service.category]}`}>
                  {categoryIcons[service.category]} {service.category}
                </span>
              </div>
              <i className={`${service.icon} text-4xl text-[#6ac5c0] mb-3 block`}></i>
              <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
              <p className="text-white/60 text-sm mb-4">{service.description}</p>
              <span className="inline-flex items-center gap-1 text-[#6ac5c0] text-sm group-hover:gap-2 transition-all">
                Learn More <i className="bi bi-arrow-right"></i>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 border-t border-white/10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-playfair mb-4">
            <i className="bi bi-bag-heart-fill text-[#6ac5c0] mr-3"></i>
            Related Products
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#6ac5c0] to-transparent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Link
              key={index}
              to="/products"
              className="glass-card p-6 text-center group hover:scale-105 transition-all"
            >
              <i className={`${product.icon} text-4xl text-[#6ac5c0] mb-3 block group-hover:scale-110 transition-transform`}></i>
              <h6 className="text-white font-medium text-sm mb-1">{product.name}</h6>
              <p className="text-[#6ac5c0] text-sm font-semibold">{product.price}</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/products" className="inline-flex items-center gap-2 text-[#6ac5c0] hover:gap-3 transition-all">
            View All Products <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>
    </>
  );
}

export default ServicesPreview;