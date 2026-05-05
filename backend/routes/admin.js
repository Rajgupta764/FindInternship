const express = require("express");
const Internship = require("../models/Internship");
const User = require("../models/User");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const router = express.Router();

// Create admin user (first time setup)
router.post("/setup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ error: "Name, email, and password are required" });
    }

    const existingAdmin = await User.findOne({ isAdmin: true });
    if (existingAdmin) {
      return res.status(403).json({ error: "Admin already exists" });
    }

    const admin = new User({
      name,
      email,
      password,
      isAdmin: true,
      role: "admin",
    });
    await admin.save();

    res.json({ message: "Admin created successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create internship (admin only)
router.post(
  "/internships",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const internship = new Internship({
        ...req.body,
        postedBy: req.userId,
      });
      await internship.save();
      res.status(201).json(internship);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// Update internship (admin only)
router.put(
  "/internships/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const internship = await Internship.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true },
      );
      if (!internship) {
        return res.status(404).json({ error: "Internship not found" });
      }
      res.json(internship);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// Delete internship (admin only)
router.delete(
  "/internships/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const internship = await Internship.findByIdAndDelete(req.params.id);
      if (!internship) {
        return res.status(404).json({ error: "Internship not found" });
      }
      res.json({ message: "Internship deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// Get all users (admin only)
router.get("/users", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
