function GlassCard({ children, className = '', onClick, hover = true }) {
  return (
    <div 
      onClick={onClick}
      className={`
        bg-white/5 backdrop-blur-lg 
        border border-white/10 
        rounded-2xl 
        transition-all duration-300 
        ${hover ? 'hover:border-[#6ac5c0] hover:bg-white/10 hover:transform hover:-translate-y-1 hover:shadow-xl' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default GlassCard;