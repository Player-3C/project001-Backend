const express = require("express");
const { getContact, upsertContact } = require("../controllers/contactController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getContact);
router.post("/", protect, upsertContact);

module.exports = router;
