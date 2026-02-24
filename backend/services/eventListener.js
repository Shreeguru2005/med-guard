const { appointmentContract } = require("../config/blockchain");
const Appointment = require("../models/Appointment");

const startListener = () => {
    console.log("Listening to blockchain events...");

    // Appointment requested
    appointmentContract.events.AppointmentRequested()
        .on("data", async (event) => {
            console.log("New Appointment:", event.returnValues);

            const { appointmentId, patient, doctor, timeSlot } =
                event.returnValues;

            await Appointment.create({
                appointmentId,
                patient,
                doctor,
                timeSlot,
                approved: false,
            });
        });

    // Appointment approved
    appointmentContract.events.AppointmentApproved()
        .on("data", async (event) => {
            console.log("Appointment Approved:", event.returnValues);

            const { appointmentId } = event.returnValues;

            await Appointment.findOneAndUpdate(
                { appointmentId },
                { approved: true }
            );
        });
};

module.exports = startListener;
