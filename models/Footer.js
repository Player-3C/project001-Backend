const mongoose = require("mongoose");

const footerSchema = new mongoose.Schema(
  {
    logo: { type: String, required: true },
    bgImage: { type: String, required: true },
    image: { type: String, required: true },
    description: { type: String, required: true },
    featuresOneh: { type: String, required: true },
    featuresTwoh: { type: String, required: true },
    featuresOne: { type: [String], required: true },
    featuresTwo: { type: [String], required: true },
    copyright: { type: String, required: true },
    navOne: { type: String, required: true },
    navTwo: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Footer", footerSchema);
