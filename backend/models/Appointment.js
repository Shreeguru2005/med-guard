const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
    appointmentId: Number,
    patient: String,
    doctor: String,
    timeSlot: Number,
    approved: Boolean,
});

module.exports = mongoose.model("Appointment", AppointmentSchema);
