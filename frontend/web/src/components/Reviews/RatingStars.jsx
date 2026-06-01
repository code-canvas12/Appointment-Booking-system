function RatingStars({ rating, size = 'sm', interactive = false, onRatingChange }) {
  const handleClick = (value) => {
    if (interactive && onRatingChange) {
      onRatingChange(value);
    }
  };

  const sizeClass = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-2xl' : 'text-base';

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <i
          key={star}
          onClick={() => handleClick(star)}
          className={`bi ${star <= rating ? 'bi-star-fill' : 'bi-star'} text-yellow-400 ${sizeClass} ${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`}
        ></i>
      ))}
    </div>
  );
}

export default RatingStars;