const About = require("../models/About");

// Public: get about
const getAbout = async (req, res) => {
  try {
    const about = await About.findOne();
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: create/update about
const upsertAbout = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { tagline, heading, description, features, btnText, image} = req.body;

    if (!tagline || !heading || !description || !features || !btnText || !image) {
      return res.status(400).json({ message: "All fields required" });
    }

    let about = await About.findOne();

    if (about) {
      about.tagline = tagline;
      about.heading = heading;
      about.description = description;
      about.features = features;
      about.btnText = btnText;
      about.image = image;
      await about.save();
    } else {
      about = await About.create({ tagline, heading, description, features, btnText, image });
    }

    res.json(about);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getAbout,
  upsertAbout,
};
