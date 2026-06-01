import { useState } from 'react';
import BookingModal from './BookingModal';

function ServiceCard({ service, category }) {
  const [showModal, setShowModal] = useState(false);

  const categoryColors = {
    'Technique Based Therapies': 'from-purple-500/20 to-purple-500/5 border-purple-500',
    'Medical & Rehabilitation': 'from-blue-500/20 to-blue-500/5 border-blue-500',
    'Beauty & Wellness': 'from-pink-500/20 to-pink-500/5 border-pink-500'
  };

  return (
    <>
      <div className={`glass-card p-6 hover:scale-105 transition-all border-l-4 ${categoryColors[category] || 'border-[#6ac5c0]'}`}>
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6ac5c0]/20 to-[#6ac5c0]/5 flex items-center justify-center mb-4 border border-[#6ac5c0]">
          <i className="bi bi-heart-pulse text-2xl text-[#6ac5c0]"></i>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
        <p className="text-white/60 text-sm mb-4">{service.description}</p>
        <ul className="space-y-2 mb-4">
          {service.features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-white/70 text-sm">
              <i className="bi bi-check-circle-fill text-[#6ac5c0] text-xs"></i>
              {feature}
            </li>
          ))}
        </ul>
        <div className="flex justify-between items-center pt-4 border-t border-white/10">
          <div>
            <span className="text-[#6ac5c0] font-bold text-2xl">₹{service.price}</span>
            <span className="text-white/40 text-sm ml-2">/{service.duration}</span>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="px-5 py-2 rounded-full border-2 border-[#6ac5c0] text-[#6ac5c0] hover:bg-[#6ac5c0] hover:text-[#02121c] transition-all text-sm font-medium"
          >
            Book Now
          </button>
        </div>
      </div>

      <BookingModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        service={service}
      />
    </>
  );
}

export default ServiceCard;