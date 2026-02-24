require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db");
const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");
const bookReadRoutes = require("./routes/bookReadRoutes");

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check routes
app.get("/", (req, res) => res.send("Hello World!"));
// Endpoint cho UptimeRobot / cron ping mỗi 10–14 phút để tránh cold start (~30s) trên Render free tier
app.get("/health", (req, res) => res.status(200).send("ok"));

// API Routes
app.use("/", bookRoutes);
app.use("/", memberRoutes);
app.use("/", bookReadRoutes);

// Start server after DB connection is established
async function startServer() {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

startServer().catch(console.dir);
