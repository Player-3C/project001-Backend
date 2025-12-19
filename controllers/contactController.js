const Contact = require("../models/Contact");

// Public: get contact
const getContact = async (req, res) => {
  try {
    const contact = await Contact.findOne();
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: create/update contact
const upsertContact = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { heading, subheading, btnText } = req.body;

    if (!heading || !subheading || !btnText) {
      return res.status(400).json({ message: "All fields required" });
    }

    let contact = await Contact.findOne();

    if (contact) {
      contact.heading = heading;
      contact.subheading = subheading;
      contact.btnText = btnText;
      await contact.save();
    } else {
      contact = await Contact.create({ heading, subheading, btnText });
    }

    res.json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getContact,
  upsertContact,
};
