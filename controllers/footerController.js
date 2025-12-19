const Footer = require("../models/Footer");

// Public: get footer
const getFooter = async (req, res) => {
  try {
    const footer = await Footer.findOne();
    res.json(footer);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: create/update footer
const upsertFooter = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const {
      logo,
      bgImage,
      image,
      description,
      featuresOneh,
      featuresTwoh,
      featuresOne,
      featuresTwo,
      copyright,
      navOne,
      navTwo,
    } = req.body;

    if (
      !logo ||
      !bgImage ||
      !image ||
      !description ||
      !featuresOneh ||
      !featuresTwoh ||
      !featuresOne ||
      !featuresTwo ||
      !copyright ||
      !navOne ||
      !navTwo
    ) {
      return res.status(400).json({ message: "All fields required" });
    }

    let footer = await Footer.findOne();

    if (footer) {
      footer.logo = logo;
      footer.bgImage = bgImage;
      footer.image = image;
      footer.description = description;
      footer.featuresOneh = featuresOneh;
      footer.featuresTwoh = featuresTwoh;
      footer.featuresOne = featuresOne;
      footer.featuresTwo = featuresTwo;
      footer.copyright = copyright;
      footer.navOne = navOne;
      footer.navTwo = navTwo;

      await footer.save();
    } else {
      footer = await Footer.create({
        logo,
        bgImage,
        image,
        description,
        featuresOneh,
        featuresTwoh,
        featuresOne,
        featuresTwo,
        copyright,
        navOne,
        navTwo,
      });
    }

    res.json(footer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getFooter,
  upsertFooter,
};
