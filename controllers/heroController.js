const Hero = require("../models/Hero");

// Public: get hero
const getHero = async (req, res) => {
  try {
    const hero = await Hero.findOne();
    res.json(hero);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: create/update hero
const upsertHero = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { tagline, heading, subheading, image, bgImage, btnText } = req.body;

    if (!tagline || !heading || !subheading || !image || !bgImage || !btnText) {
      return res.status(400).json({ message: "All fields required" });
    }

    let hero = await Hero.findOne();

    if (hero) {
      hero.tagline = tagline;
      hero.heading = heading;
      hero.subheading = subheading;
      hero.image = image;
      hero.bgImage = bgImage;
      hero.btnText = btnText;
      await hero.save();
    } else {
      hero = await Hero.create({ tagline, heading, subheading, image, bgImage, btnText });
    }

    res.json(hero);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getHero,
  upsertHero,
};
