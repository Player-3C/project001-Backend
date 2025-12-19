const express = require("express");
const { getHeader, upsertHeader } = require("../controllers/headerController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getHeader);
router.post("/", protect, upsertHeader);

module.exports = router;
