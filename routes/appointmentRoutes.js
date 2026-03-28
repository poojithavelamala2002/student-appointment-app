const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");
const Availability = require("../models/Availability");

// BOOK APPOINTMENT
router.post("/book", async (req, res) => {
  try {
    const { studentId, professorId, time } = req.body;

    // Check if slot exists and is not booked
    const slot = await Availability.findOne({
      professorId,
      time,
      isBooked: false
    });

    if (!slot) {
      return res.status(400).json({ message: "Slot not available" });
    }

    // Create appointment
    const appointment = await Appointment.create({
      studentId,
      professorId,
      time
    });

    // Mark slot as booked
    slot.isBooked = true;
    await slot.save();

    res.json({
      message: "Appointment booked successfully",
      appointment
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CANCEL APPOINTMENT
router.delete("/cancel/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Find appointment
    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Make slot available again
    const slot = await Availability.findOne({
      professorId: appointment.professorId,
      time: appointment.time
    });

    if (slot) {
      slot.isBooked = false;
      await slot.save();
    }

    // Delete appointment
    await Appointment.findByIdAndDelete(id);

    res.json({ message: "Appointment cancelled successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;