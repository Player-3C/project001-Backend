const mongoose = require("mongoose");

const singleServiceSchema = new mongoose.Schema({
  imageSrc: { type: String, required: true },
  heading: { type: String, required: true },
  description: { type: String, required: true },
  features: { type: [String], required: true },
});

const servicesSchema = new mongoose.Schema(
  {
    services: {
      type: [singleServiceSchema],
      required: true,
    },
    tagline: { type: String, required: true },
    heading: { type: String, required: true },
    promoText: { type: String, required: true },
    btnText: { type: String, required: true },
    s2heading: { type: String, required: true },
    s2description: { type: [String], required: true },
    s2iconName: { type: [String], required: true }, // store icon name as string
    s2title: { type: [String], required: true },
    s2features: { type: [String], required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Services", servicesSchema);
