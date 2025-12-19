const mongoose = require("mongoose");

const headerSchema = new mongoose.Schema(
  {
    location: { type: String, required: true },
    email: { type: String, required: true },
    btnText: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Header", headerSchema);
