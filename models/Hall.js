const mongoose = require("mongoose");

const PackageSchema = new mongoose.Schema({
  name: String,
  price: Number,
  items: String
}, { _id: false });

const HallSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  name: { type: String, required: true },
  area: { type: String, required: true },
  type: { type: String, required: true },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  quote: String,
  pricePerHead: { type: Number, required: true },
  rent: { type: Number, required: true },
  capacity: { type: Number, required: true },
  verified: { type: Boolean, default: true },
  premium: { type: Boolean, default: false },
  localImage: String,
  description: String,
  facilities: [String],
  packages: [PackageSchema],
  bookedDates: [Number]
}, { versionKey: false });

module.exports = mongoose.model("Hall", HallSchema);