const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  domain: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: "",
  },
  stipend: {
    type: String,
    required: true,
  },
  requirements: {
    type: String,
    default: "",
  },
  duration: {
    type: String,
    required: true,
  },
  modes: {
    type: [String],
    default: [],
  },
  applyLink: {
    type: String,
    default: "",
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Internship", internshipSchema);
