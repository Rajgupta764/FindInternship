const express = require("express");
const Internship = require("../models/Internship");
const { authMiddleware } = require("../middleware/auth");
const router = express.Router();

// Get all internships (public)
router.get("/", async (req, res) => {
  try {
    const internships = await Internship.find().sort({ createdAt: -1 });
    res.json(internships);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single internship
router.get("/:id", async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) {
      return res.status(404).json({ error: "Internship not found" });
    }
    res.json(internship);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Apply for internship (requires auth & subscription check)
router.post("/:id/apply", authMiddleware, async (req, res) => {
  try {
    const { resumeLink, coverLetter } = req.body;

    if (!resumeLink) {
      return res.status(400).json({ error: "Resume link is required" });
    }

    const User = require("../models/User");
    const Application = require("../models/Application");

    const user = await User.findById(req.userId);

    if (
      !user.subscription.isActive ||
      (user.subscription.expiresAt && new Date() > user.subscription.expiresAt)
    ) {
      return res
        .status(403)
        .json({ error: "Active subscription required to apply" });
    }

    const internship = await Internship.findById(req.params.id);
    if (!internship) {
      return res.status(404).json({ error: "Internship not found" });
    }

    const application = new Application({
      student: req.userId,
      internship: req.params.id,
      resumeLink,
      coverLetter: coverLetter || "",
    });

    await application.save();
    res
      .status(201)
      .json({
        success: true,
        message: "Application submitted successfully",
        application,
      });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
