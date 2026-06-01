import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

function BookingModal({ isOpen, onClose, service }) {
  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    service: service?.name || '',
    therapist: 'Any available',
    date: '',
    time: '',
    duration: '60',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await axios.post('http://localhost:5000/api/appointments', formData);
      toast.success('Appointment booked successfully! We will contact you shortly.');
      onClose();
      setFormData({
        patientName: '',
        patientEmail: '',
        patientPhone: '',
        service: service?.name || '',
        therapist: 'Any available',
        date: '',
        time: '',
        duration: '60',
        notes: ''
      });
    } catch (error) {
      toast.error('Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  return (
    <>
      <div className="fixed inset-0 bg-black/70 z-50" onClick={onClose}></div>
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-gradient-to-b from-[#0a2a33] to-[#06202a] rounded-2xl shadow-2xl z-50 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-[#0a2a33] p-5 border-b border-[#6ac5c0]/30 flex justify-between items-center">
          <h3 className="text-xl font-bold text-white font-playfair">
            <i className="bi bi-calendar-check mr-2 text-[#6ac5c0]"></i>
            Book Appointment
          </h3>
          <button onClick={onClose} className="text-white/70 hover:text-white text-3xl leading-none">&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-white/80 text-sm mb-1 font-medium">Selected Service</label>
            <input
              type="text"
              value={service?.name || ''}
              className="w-full px-4 py-2 rounded-xl bg-white/10 border border-[#6ac5c0]/30 text-white cursor-not-allowed"
              readOnly
            />
          </div>
          
          <div>
            <label className="block text-white/80 text-sm mb-1 font-medium">Your Name *</label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl bg-white/10 border border-[#6ac5c0]/30 text-white focus:outline-none focus:border-[#6ac5c0] transition-all"
              placeholder="Enter your full name"
              required
            />
          </div>
          
          <div>
            <label className="block text-white/80 text-sm mb-1 font-medium">Email Address *</label>
            <input
              type="email"
              name="patientEmail"
              value={formData.patientEmail}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl bg-white/10 border border-[#6ac5c0]/30 text-white focus:outline-none focus:border-[#6ac5c0] transition-all"
              placeholder="you@example.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-white/80 text-sm mb-1 font-medium">Phone Number *</label>
            <input
              type="tel"
              name="patientPhone"
              value={formData.patientPhone}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl bg-white/10 border border-[#6ac5c0]/30 text-white focus:outline-none focus:border-[#6ac5c0] transition-all"
              placeholder="+91 98765 43210"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/80 text-sm mb-1 font-medium">Date *</label>
              <input
                type="date"
                name="date"
                min={today}
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl bg-white/10 border border-[#6ac5c0]/30 text-white focus:outline-none focus:border-[#6ac5c0] transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-white/80 text-sm mb-1 font-medium">Time *</label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl bg-white/10 border border-[#6ac5c0]/30 text-white focus:outline-none focus:border-[#6ac5c0] transition-all"
                required
              >
                <option value="">Select time</option>
                <option value="9:00 AM">9:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="2:00 PM">2:00 PM</option>
                <option value="3:00 PM">3:00 PM</option>
                <option value="4:00 PM">4:00 PM</option>
                <option value="5:00 PM">5:00 PM</option>
                <option value="6:00 PM">6:00 PM</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-white/80 text-sm mb-1 font-medium">Duration</label>
            <select
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl bg-white/10 border border-[#6ac5c0]/30 text-white focus:outline-none focus:border-[#6ac5c0] transition-all"
            >
              <option value="45">45 minutes</option>
              <option value="60">60 minutes</option>
              <option value="75">75 minutes</option>
              <option value="90">90 minutes</option>
            </select>
          </div>
          
          <div>
            <label className="block text-white/80 text-sm mb-1 font-medium">Special Requests</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-2 rounded-xl bg-white/10 border border-[#6ac5c0]/30 text-white focus:outline-none focus:border-[#6ac5c0] transition-all resize-none"
              placeholder="Any specific concerns or requests..."
            ></textarea>
          </div>
          
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 rounded-xl border border-white/30 text-white/70 hover:bg-white/10 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2 rounded-xl bg-gradient-to-r from-[#6ac5c0] to-[#4a9e9a] text-[#02121c] font-semibold hover:scale-105 transition-all disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <i className="bi bi-hourglass-split animate-spin"></i> Processing...
                </span>
              ) : (
                'Confirm Booking'
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default BookingModal;