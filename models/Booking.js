const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  hallId: { type: Number, required: true },
  hallName: { type: String, required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  eventDate: { type: String, required: true },
  guests: { type: Number, required: true },
  notes: { type: String, default: "" },
  status: {
    type: String,
    enum: ["pending", "confirmed", "cancelled"],
    default: "pending"
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", BookingSchema);