const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    tagline: { type: String, required: true },
    heading: { type: String, required: true },
    review: { type: [String], required: true },
    name: { type: [String], required: true },
    image: { type: [String], required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Testimonial", testimonialSchema);
