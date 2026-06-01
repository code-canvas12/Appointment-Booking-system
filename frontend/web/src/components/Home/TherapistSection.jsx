function TherapistsSection() {
  const therapists = [
    {
      name: 'Dr. Zara Hayes',
      specialty: 'sports rehab · deep tissue · 16+ years',
      icon: 'bi-person-badge',
      bio: 'Founder of Zara Therapy Clinic, expert in sports rehabilitation',
      image: 'https://randomuser.me/api/portraits/women/68.jpg'
    },
    {
      name: 'Elena Martinez',
      specialty: 'lymphatic · aromatherapy · gua sha',
      icon: 'bi-flower2',
      bio: 'Certified aromatherapist and lymphatic drainage specialist',
      image: 'https://randomuser.me/api/portraits/women/45.jpg'
    },
    {
      name: 'Dr. Anil Kapoor',
      specialty: 'myofascial · cupping · geriatric',
      icon: 'bi-heart-pulse',
      bio: 'Expert in myofascial release and cupping therapy',
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    }
  ];

  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white font-playfair mb-4">
          <i className="bi bi-people-fill text-[#6ac5c0] mr-3"></i>
          Expert Therapists
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#6ac5c0] to-transparent mx-auto rounded-full"></div>
        <p className="text-white/60 mt-4 max-w-2xl mx-auto">
          Our team of certified professionals dedicated to your wellness journey
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {therapists.map((therapist, index) => (
          <div key={index} className="glass-card p-6 text-center group hover:scale-105 transition-all">
            <div className="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden border-4 border-[#6ac5c0]/30 group-hover:border-[#6ac5c0] transition-all">
              <img
                src={therapist.image}
                alt={therapist.name}
                className="w-full h-full object-cover"
              />
            </div>
            <i className={`${therapist.icon} text-3xl text-[#6ac5c0] block mb-2`}></i>
            <h4 className="text-xl font-semibold text-white mb-1">{therapist.name}</h4>
            <p className="text-[#6ac5c0] text-sm mb-3">{therapist.specialty}</p>
            <p className="text-white/50 text-sm">{therapist.bio}</p>
            <button className="mt-4 px-4 py-1 rounded-full border border-[#6ac5c0] text-[#6ac5c0] text-sm hover:bg-[#6ac5c0] hover:text-[#02121c] transition-all">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TherapistsSection;