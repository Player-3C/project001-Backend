const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    tagline: {
      type: String,
      required: true,
    },
    heading: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    features: {
      type: [String],
      required: true,
    },
    btnText: {
      type: String,
      required: true,
    },
    image: {
      type: String, // image URL
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("About", aboutSchema);
