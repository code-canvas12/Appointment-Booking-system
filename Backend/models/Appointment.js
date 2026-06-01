import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    patientName: { type: String, required: true },
    patientEmail: { type: String, required: true },
    patientPhone: { type: String, required: true },
    service: { type: String, required: true },
    therapist: { type: String, default: 'Any available' },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    duration: { type: String, default: '60' },
    notes: { type: String },
    status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending' },
    createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Appointment', appointmentSchema);