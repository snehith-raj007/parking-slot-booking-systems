const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema(
  {
    location: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Location",
      required: true
    },
    slotNumber: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["available", "booked", "occupied"],
      default: "available"
    }
  },
  { timestamps: true }
);

slotSchema.index({ location: 1, slotNumber: 1 }, { unique: true });

module.exports = mongoose.model("Slot", slotSchema);
