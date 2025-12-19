const express = require("express");
const { getNavigation, upsertNavigation } = require("../controllers/navigationController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getNavigation);
router.post("/", protect, upsertNavigation);


module.exports = router;
