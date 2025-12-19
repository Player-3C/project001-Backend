const express = require("express");
const { loginAdmin } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Login
router.post("/login", loginAdmin);

// 🔐 Protected route (TEST)
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Admin profile accessed",
    admin: req.admin,
  });
});

module.exports = router;
