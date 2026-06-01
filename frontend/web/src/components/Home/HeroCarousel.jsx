import { useState, useEffect } from 'react';

function HeroCarousel() {
  const slides = [
    {
      image: 'https://plus.unsplash.com/premium_photo-1661698068272-987480c4074d?w=1600',
      title: 'Deep Tissue & Medical Massage',
      subtitle: 'Release chronic tension · rehabilitation',
      cta: 'Book Now'
    },
    {
      image: 'https://plus.unsplash.com/premium_photo-1722686486118-64c4e3649f93?w=1600',
      title: 'Aromatherapy · Essential Oils',
      subtitle: 'Lavender, eucalyptus · deep calm',
      cta: 'Explore'
    },
    {
      image: 'https://plus.unsplash.com/premium_photo-1726731186399-9026f50a6b9c?w=1600',
      title: 'Post‑injury Rehabilitation',
      subtitle: 'myofascial release · lymphatic drainage',
      cta: 'Learn More'
    },
    {
      image: 'https://plus.unsplash.com/premium_photo-1661777196224-bfda51e61cfd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8eW9nYXxlbnwwfHwwfHx8MA%3D%3D',
      title: 'Hot Stone · Beauty therapies',
      subtitle: 'Himalayan salt stone · gua sha',
      cta: 'Discover'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10"></div>
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white px-4">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 font-playfair animate-fadeInUp">
              {slide.title}
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8 animate-fadeInUp animation-delay-200">
              {slide.subtitle}
            </p>
            <button className="px-8 py-3 bg-[#6ac5c0] text-[#02121c] rounded-full font-semibold hover:bg-[#9ff0e8] transition-all transform hover:scale-105 animate-fadeInUp animation-delay-400">
              {slide.cta}
            </button>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-[#6ac5c0] transition-all flex items-center justify-center"
      >
        <i className="bi bi-chevron-left text-xl"></i>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-[#6ac5c0] transition-all flex items-center justify-center"
      >
        <i className="bi bi-chevron-right text-xl"></i>
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'w-8 h-2 bg-[#6ac5c0]'
                : 'w-2 h-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroCarousel;