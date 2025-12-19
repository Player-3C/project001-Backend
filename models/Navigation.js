const mongoose = require("mongoose");

const navigationSchema = new mongoose.Schema(
  {
    logoImage: {
      type: String, // image URL
      required: true,
    },
    menuItems: {
      type: [String],
      required: true,
    },
    btnText: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Navigation", navigationSchema);
