const Header = require("../models/Header");

// Public: get header
const getHeader = async (req, res) => {
  try {
    const header = await Header.findOne();
    res.json(header);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: create/update header
const upsertHeader = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const {
      location,
      email,
      btnText,
    } = req.body;

    if (
      !location ||
      !email ||
      !btnText
    ) {
      return res.status(400).json({ message: "All fields required" });
    }

    let header = await Header.findOne();

    if (header) {
      header.location = location;
      header.email = email;
      header.btnText = btnText;

      await header.save();
    } else {
      header = await Header.create({
        location,
        email,
        btnText,
      });
    }

    res.json(header);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getHeader,
  upsertHeader,
};
