const Appointment = require("../models/Appointment");

// GET all appointments
exports.getAppointments = async (req, res) => {
    try {
        const data = await Appointment.find();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET appointments by doctor
exports.getDoctorAppointments = async (req, res) => {
    try {
        const data = await Appointment.find({
            doctor: req.params.doctor,
        });
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET appointments by patient
exports.getPatientAppointments = async (req, res) => {
    try {
        const data = await Appointment.find({
            patient: req.params.patient,
        });
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
