import { useState } from 'react';
import RatingStars from './RatingStars';

function ReviewForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    service: '',
    rating: 5,
    comment: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRatingChange = (rating) => {
    setFormData({ ...formData, rating });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
      <div className="w-full max-w-md bg-[#0a2a33] rounded-2xl shadow-2xl">
        <div className="p-4 border-b border-[#6ac5c0]/30 flex justify-between items-center">
          <h3 className="text-xl font-bold text-white">Write a Review</h3>
          <button onClick={onCancel} className="text-white/70 hover:text-white text-2xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <input
            type="text"
            name="userName"
            placeholder="Your Name"
            value={formData.userName}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-lg bg-white/10 border border-[#6ac5c0]/30 text-white"
            required
          />
          <input
            type="email"
            name="userEmail"
            placeholder="Your Email"
            value={formData.userEmail}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-lg bg-white/10 border border-[#6ac5c0]/30 text-white"
            required
          />
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-lg bg-white/10 border border-[#6ac5c0]/30 text-white"
            required
          >
            <option value="">Select Service</option>
            <option value="Deep Tissue Massage">Deep Tissue Massage</option>
            <option value="Aromatherapy">Aromatherapy</option>
            <option value="Hot Stone Therapy">Hot Stone Therapy</option>
            <option value="Cupping Therapy">Cupping Therapy</option>
          </select>
          <div>
            <label className="block text-white/70 text-sm mb-2">Rating</label>
            <RatingStars rating={formData.rating} size="lg" interactive={true} onRatingChange={handleRatingChange} />
          </div>
          <textarea
            name="comment"
            placeholder="Your Review"
            value={formData.comment}
            onChange={handleChange}
            rows="4"
            className="w-full px-3 py-2 rounded-lg bg-white/10 border border-[#6ac5c0]/30 text-white"
            required
          ></textarea>
          <div className="flex gap-3">
            <button type="button" onClick={onCancel} className="flex-1 py-2 rounded-full border border-white/30 text-white/70 hover:bg-white/10">Cancel</button>
            <button type="submit" className="flex-1 py-2 rounded-full bg-[#6ac5c0] text-[#02121c] font-semibold hover:bg-[#9ff0e8]">Submit Review</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReviewForm;