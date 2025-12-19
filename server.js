const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const adminRoutes = require("./routes/adminRoutes");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Carz backend running");
});

// Admin routes
app.use("/api/admin", adminRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

// Hero routes
const heroRoutes = require("./routes/heroRoutes");

app.use("/api/hero", heroRoutes);


// About Routes
const aboutRoutes = require("./routes/aboutRoutes");

app.use("/api/about", aboutRoutes);


// Navigation Routes
const navigationRoutes = require("./routes/navigationRoutes");

app.use("/api/navigation", navigationRoutes);


// Services Routes
const servicesRoutes = require("./routes/servicesRoutes");

app.use("/api/services", servicesRoutes);

// Contact Routes
const contactRoutes = require("./routes/contactRoutes");

app.use("/api/contact", contactRoutes);


// Testimonial Routes
const testimonialRoutes = require("./routes/testimonialRoutes");

app.use("/api/testimonial", testimonialRoutes);


// Footer Routes
const footerRoutes = require("./routes/footerRoutes");

app.use("/api/footer", footerRoutes);


// Header Routes
const headerRoutes = require("./routes/headerRoutes");

app.use("/api/header", headerRoutes);

export default app;