const Testimonial = require("../models/Testimonial");

// Public: get testimonial
const getTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findOne();
    res.json(testimonial);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: create/update testimonial
const upsertTestimonial = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { tagline, heading, review, name, image } = req.body;

    if (!tagline || !heading || !review || !name || !image) {
      return res.status(400).json({ message: "All fields required" });
    }

    let testimonial = await Testimonial.findOne();

    if (testimonial) {
      testimonial.tagline = tagline;
      testimonial.heading = heading;
      testimonial.review = review;
      testimonial.name = name;
      testimonial.image = image;

      await testimonial.save();
    } else {
      testimonial = await Testimonial.create({ tagline, heading, review, name, image });
    }

    res.json(testimonial);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getTestimonial,
  upsertTestimonial,
};
