
const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      default: "Not specified",
    },
    status: {
      type: String,
      enum: [
        "Applied",
        "Assessment",
        "Interview",
        "Selected",
        "Rejected",
      ],
      default: "Applied",
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    link: {
      type: String,
      default: "",
    },
    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Internship", internshipSchema);
