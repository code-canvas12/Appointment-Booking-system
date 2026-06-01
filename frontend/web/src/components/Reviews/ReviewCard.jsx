import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

function ReviewCard({ review, onHelpfulUpdate }) {
  const [helpfulCount, setHelpfulCount] = useState(review.helpful);
  const [isHelpfulClicked, setIsHelpfulClicked] = useState(false);

  const handleHelpful = async () => {
    if (isHelpfulClicked) {
      toast.error('You already marked this as helpful');
      return;
    }
    
    try {
      await axios.put(`http://localhost:5000/api/reviews/${review._id}/helpful`);
      setHelpfulCount(helpfulCount + 1);
      setIsHelpfulClicked(true);
      toast.success('Thanks for your feedback!');
      if (onHelpfulUpdate) onHelpfulUpdate();
    } catch (error) {
      toast.error('Failed to mark as helpful');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="glass-card p-6 hover:border-[#6ac5c0] transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6ac5c0]/30 to-[#6ac5c0]/10 flex items-center justify-center border-2 border-[#6ac5c0]">
            <i className="bi bi-person-circle text-[#6ac5c0] text-xl"></i>
          </div>
          <div>
            <h4 className="text-white font-semibold">{review.userName}</h4>
            <p className="text-white/40 text-xs flex items-center gap-1">
              <i className="bi bi-patch-check-fill text-[#6ac5c0] text-xs"></i>
              Verified client
            </p>
          </div>
        </div>
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <i key={i} className={`bi ${i < review.rating ? 'bi-star-fill' : 'bi-star'} text-yellow-400 text-sm`}></i>
          ))}
        </div>
      </div>
      
      <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#6ac5c0]/20 text-[#6ac5c0] text-xs mb-3">
        <i className="bi bi-tag text-xs"></i>
        {review.service}
      </div>
      
      <p className="text-white/70 text-sm leading-relaxed mb-4">"{review.comment}"</p>
      
      <div className="flex justify-between items-center pt-3 border-t border-white/10">
        <span className="text-white/40 text-xs flex items-center gap-1">
          <i className="bi bi-calendar3 text-xs"></i>
          {formatDate(review.createdAt)}
        </span>
        <button
          onClick={handleHelpful}
          className={`flex items-center gap-1 text-sm transition-all ${
            isHelpfulClicked ? 'text-[#6ac5c0]' : 'text-white/50 hover:text-[#6ac5c0]'
          }`}
        >
          <i className="bi bi-hand-thumbs-up"></i>
          Helpful ({helpfulCount})
        </button>
      </div>
    </div>
  );
}

export default ReviewCard;