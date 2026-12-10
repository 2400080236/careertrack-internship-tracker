
const express = require("express");
const router = express.Router();

const Internship = require("../models/Internship");
const protect = require("../middleware/authMiddleware");

// GET all internships
router.get("/", protect, async (req, res) => {
  try {
    const internships = await Internship.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(internships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD internship
router.post("/", protect, async (req, res) => {
  try {
    const internship = await Internship.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json(internship);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE internship
router.put("/:id", protect, async (req, res) => {
  try {
    const allowedFields = [
      "company",
      "role",
      "location",
      "status",
      "appliedDate",
      "link",
      "notes",
    ];

    const updates = Object.fromEntries(
      Object.entries(req.body).filter(([key]) =>
        allowedFields.includes(key)
      )
    );

    const updatedInternship = await Internship.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      updates,
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!updatedInternship) {
      return res.status(404).json({
        message: "Internship not found",
      });
    }

    res.status(200).json(updatedInternship);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE internship
router.delete("/:id", protect, async (req, res) => {
  try {
    const deletedInternship = await Internship.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!deletedInternship) {
      return res.status(404).json({
        message: "Internship not found",
      });
    }

    res.status(200).json({
      message: "Internship deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
