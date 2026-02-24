require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { Web3 } = require("web3");

const app = express();

/* =========================
   MIDDLEWARE
========================= */
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

/* =========================
   FILE UPLOAD CONFIG
========================= */
const upload = multer({ storage: multer.memoryStorage() });

/* =========================
   MONGODB CONNECTION
========================= */
mongoose
   .connect(process.env.MONGO_URI)
   .then(() => console.log("✅ MongoDB Connected"))
   .catch((err) => console.log("❌ MongoDB Error:", err));

/* =========================
   SCHEMAS
========================= */
const PatientSchema = new mongoose.Schema({
   patientId: { type: String, unique: true },
   name: String,
   email: String,
   mobile: String,
   hospital: String,
   password: String,
});

const DoctorSchema = new mongoose.Schema({
   doctorId: { type: String, unique: true },
   name: String,
   email: String,
   mobile: String,
   hospital: String,
   specialization: String,
   password: String,
});

const AppointmentSchema = new mongoose.Schema({
   patientId: String,
   doctorId: String,
   date: String,
   time: String,
});

const MedicalRecordSchema = new mongoose.Schema({
   patientId: String,
   doctorId: String,
   diagnosis: String,
   prescription: String,
   file: Buffer,
   fileType: String,
   createdAt: { type: Date, default: Date.now },
});

const Patient = mongoose.model("Patient", PatientSchema);
const Doctor = mongoose.model("Doctor", DoctorSchema);
const Appointment = mongoose.model("Appointment", AppointmentSchema);
const MedicalRecord = mongoose.model("MedicalRecord", MedicalRecordSchema);

/* =========================
   BLOCKCHAIN (OPTIONAL)
========================= */
let web3, contract;

try {
   web3 = new Web3(process.env.RPC_URL);

   const contractPath = path.join(
      __dirname,
      "../blockchain/build/contracts/AccessControl.json"
   );

   if (fs.existsSync(contractPath)) {
      const contractJSON = JSON.parse(fs.readFileSync(contractPath, "utf8"));
      contract = new web3.eth.Contract(
         contractJSON.abi,
         process.env.CONTRACT_ADDRESS
      );

      console.log("✅ Blockchain Connected");
   }
} catch (err) {
   console.log("❌ Blockchain error:", err);
}

/* =========================
   REGISTER PATIENT
========================= */
app.post("/register/patient", async (req, res) => {
   try {
      const count = await Patient.countDocuments();
      const newPatientId = "PAT" + String(count + 1).padStart(6, "0");

      const patient = new Patient({
         ...req.body,
         patientId: newPatientId,
      });

      await patient.save();

      res.json({ success: true, patientId: newPatientId });
   } catch (err) {
      console.error("Patient Register Error:", err);
      res.status(500).json({ success: false });
   }
});

/* =========================
   REGISTER DOCTOR
========================= */
app.post("/register/doctor", async (req, res) => {
   try {
      const count = await Doctor.countDocuments();
      const newDoctorId = "DOC" + String(count + 1).padStart(6, "0");

      const doctor = new Doctor({
         ...req.body,
         doctorId: newDoctorId,
      });

      await doctor.save();

      res.json({ success: true, doctorId: newDoctorId });
   } catch (err) {
      console.error("Doctor Register Error:", err);
      res.status(500).json({ success: false });
   }
});

/* =========================
   LOGIN
========================= */
app.post("/login", async (req, res) => {
   const { userId, password, role } = req.body;

   try {
      if (role === "Patient") {
         const patient = await Patient.findOne({
            patientId: userId,
            password,
         });
         return res.send(patient ? "SUCCESS" : "FAIL");
      }

      if (role === "Doctor") {
         const doctor = await Doctor.findOne({
            doctorId: userId,
            password,
         });
         return res.send(doctor ? "SUCCESS" : "FAIL");
      }

      res.send("FAIL");
   } catch (err) {
      console.error("Login Error:", err);
      res.send("FAIL");
   }
});

/* =========================
   BOOK APPOINTMENT
========================= */
app.post("/appointment", async (req, res) => {
   try {
      const appointment = new Appointment(req.body);
      await appointment.save();
      res.json({ success: true });
   } catch (err) {
      console.error("Appointment Error:", err);
      res.status(500).json({ success: false });
   }
});

/* =========================
   UPLOAD MEDICAL RECORD
========================= */
app.post("/upload-record", upload.single("file"), async (req, res) => {
   try {
      const { patientId, doctorId, diagnosis, prescription } = req.body;

      if (!req.file) {
         return res.status(400).json({ success: false, message: "No file" });
      }

      const record = new MedicalRecord({
         patientId,
         doctorId,
         diagnosis,
         prescription,
         file: req.file.buffer,
         fileType: req.file.mimetype,
      });

      await record.save();

      res.json({ success: true, message: "Record uploaded" });
   } catch (err) {
      console.error("Upload Error:", err);
      res.status(500).json({ success: false });
   }
});

/* =========================
   GET MEDICAL RECORDS
========================= */
app.get("/records/:patientId", async (req, res) => {
   try {
      const records = await MedicalRecord.find({
         patientId: req.params.patientId,
      });

      res.json({ success: true, data: records });
   } catch (err) {
      console.error(err);
      res.status(500).json({ success: false });
   }
});

/* =========================
   TEST ROUTE
========================= */
app.get("/", (req, res) => {
   res.send("Healthcare Blockchain Backend Running 🚀");
});

/* =========================
   SERVER
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
   console.log(`🚀 Server running at http://localhost:${PORT}`);
});