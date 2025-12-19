const express = require("express");
const { getHero, upsertHero } = require("../controllers/heroController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getHero);
router.post("/", protect, upsertHero);

module.exports = router;
