const express = require("express");
const { getServices, upsertServices } = require("../controllers/servicesController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getServices);
router.post("/", protect, upsertServices);


module.exports = router;
