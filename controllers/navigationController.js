const Navigation = require("../models/Navigation");

// Public: get navigation
const getNavigation = async (req, res) => {
  try {
    const navigation = await Navigation.findOne();
    res.json(navigation);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: create/update navigation
const upsertNavigation = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { logoImage, menuItems, btnText } = req.body;

    if (!logoImage || !menuItems || !btnText) {
      return res.status(400).json({ message: "All fields required" });
    }

    let navigation = await Navigation.findOne();

    if (navigation) {
      navigation.logoImage = logoImage;
      navigation.menuItems = menuItems;
      navigation.btnText = btnText;
      await navigation.save();
    } else {
      navigation = await Navigation.create({ logoImage, menuItems, btnText });
    }

    res.json(navigation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getNavigation,
  upsertNavigation,
};
