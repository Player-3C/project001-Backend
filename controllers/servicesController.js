const Services = require("../models/Services");

// Public: get services
const getServices = async (req, res) => {
  try {
    const servicesDoc = await Services.findOne();
    res.json(servicesDoc);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: create/update services (ARRAY + tagline + heading + promoText + btnText + s2heading + s2description + s2iconName + s2title + s2features)
const upsertServices = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { services, tagline, heading, promoText, btnText, s2heading, s2description, s2iconName, s2title, s2features } = req.body;

    // Validation
    if (!services || !Array.isArray(services) || services.length === 0) {
      return res.status(400).json({ message: "Services array is required" });
    }

    if (!tagline || !heading || !promoText || !btnText || !s2heading || !s2description || !s2iconName || !s2title || !s2features) {
      return res.status(400).json({ message: "Tagline heading promoText btnText s2heading s2description s2iconName s2title and s2features are required" });
    }

    // Validate each service
    for (const service of services) {
      const { imageSrc, heading, description, features } = service;

      if (!imageSrc || !heading || !description || !features?.length) {
        return res.status(400).json({ message: "All service fields are required" });
      }
    }

    let servicesDoc = await Services.findOne();

    if (servicesDoc) {
      // Update existing document
      servicesDoc.services = services;
      servicesDoc.tagline = tagline;
      servicesDoc.heading = heading;
      servicesDoc.promoText = promoText;
      servicesDoc.btnText = btnText;
      servicesDoc.s2heading = s2heading;
      servicesDoc.s2description = s2description;
      servicesDoc.s2iconName = s2iconName;
      servicesDoc.s2title = s2title;
      servicesDoc.s2features = s2features;


      await servicesDoc.save();
    } else {
      // Create new document
      servicesDoc = await Services.create({ services, tagline, heading, promoText, btnText, s2heading, s2description, s2iconName, s2title, s2features });
    }

    res.status(200).json({
      success: true,
      message: "Services updated successfully",
      data: servicesDoc,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getServices,
  upsertServices,
};
