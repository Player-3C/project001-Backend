const express = require("express");
const { getTestimonial, upsertTestimonial } = require("../controllers/testimonialController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getTestimonial);
router.post("/", protect, upsertTestimonial);

module.exports = router;
