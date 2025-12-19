const express = require("express");
const { getFooter, upsertFooter } = require("../controllers/footerController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getFooter);
router.post("/", protect, upsertFooter);

module.exports = router;
