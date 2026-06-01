import Appointment from '../models/Appointment.js';

// Create new appointment
export const createAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.create(req.body);
        res.status(201).json({ 
            success: true,
            message: 'Appointment booked successfully! We will contact you shortly.',
            appointment 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};

// Get all appointments
export const getAppointments = async (req, res) => {
    try {
        const { email } = req.query;
        const query = email ? { patientEmail: email } : {};
        const appointments = await Appointment.find(query).sort({ date: -1 });
        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};

// Get appointment by ID
export const getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        if (!appointment) {
            return res.status(404).json({ 
                success: false,
                message: 'Appointment not found' 
            });
        }
        res.status(200).json({
            success: true,
            appointment
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};

// Update appointment status
export const updateAppointmentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const appointment = await Appointment.findByIdAndUpdate(
            id, 
            { status }, 
            { new: true, runValidators: true }
        );
        
        if (!appointment) {
            return res.status(404).json({ 
                success: false,
                message: 'Appointment not found' 
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Appointment status updated',
            appointment
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};

// Cancel appointment
export const cancelAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        
        const appointment = await Appointment.findByIdAndUpdate(
            id, 
            { status: 'cancelled' }, 
            { new: true }
        );
        
        if (!appointment) {
            return res.status(404).json({ 
                success: false,
                message: 'Appointment not found' 
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Appointment cancelled successfully',
            appointment
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};