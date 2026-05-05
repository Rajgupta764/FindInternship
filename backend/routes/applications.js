const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const { authMiddleware } = require("../middleware/auth");

// Create Application (authenticated users only)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { internship, resumeLink, coverLetter } = req.body;

    if (!internship || !resumeLink) {
      return res
        .status(400)
        .json({ error: "Internship ID and resume link are required" });
    }

    const newApp = new Application({
      student: req.userId,
      internship,
      resumeLink,
      coverLetter,
    });
    await newApp.save();
    res.status(201).json(newApp);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get user's applications (authenticated users only)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const apps = await Application.find({ student: req.userId }).populate(
      "internship student",
    );
    res.json(apps);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
