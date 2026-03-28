const express = require("express");
const router = express.Router();
const Availability = require("../models/Availability");

// Add slot
router.post("/add", async (req, res) => {
  try {
    const { professorId, time } = req.body;

    const slot = await Availability.create({
      professorId,
      time
    });

    res.json(slot);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET available slots
router.get("/slots/:professorId", async (req, res) => {
  try {
    const { professorId } = req.params;

    console.log("API HIT");

    const slots = await Availability.find({
      professorId,
      isBooked: false
    });

    res.json(slots);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;