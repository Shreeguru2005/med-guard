const express = require("express");
const router = express.Router();

const controller = require("../controllers/appointmentController");
const roleCheck = require("../middleware/roleCheck");

// Admin can see all appointments
router.get("/", controller.getAppointments);


// Doctor dashboard
router.get(
    "/doctor/:doctor",
    roleCheck("doctor"),
    controller.getDoctorAppointments
);

// Patient dashboard
router.get(
    "/patient/:patient",
    roleCheck("patient"),
    controller.getPatientAppointments
);

module.exports = router;
