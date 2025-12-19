const mongoose = require("mongoose");

const heroSchema = new mongoose.Schema(
  {
    tagline: {
      type: String,
      required: true,
    },
    heading: {
      type: String,
      required: true,
    },
    subheading: {
      type: String,
      required: true,
    },
    image: {
      type: String, // image URL
      required: true,
    },
    bgImage: {
      type: String, // bg image URL
      required: true,
    },
    btnText: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hero", heroSchema);
