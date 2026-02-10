require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connection = require("./config/db.config");   
const userRoute = require("./routes/user.route");
const profileRoute = require("./routes/profile.route");
const clientRoute = require("./routes/client.route");

const app = express();
const port = process.env.PORT || 5000;

// Middlewares
app.use(express.json());
app.use(cors({ origin: "*" })); 

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is running 🚀" });
});

// Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/profile", profileRoute);
app.use("/api/v1/client", clientRoute);

// Start server
app.listen(port, async () => {
  try {
    await connection;
    console.log("✅ MongoDB connected");
    console.log(`🚀 Server running on port ${port}`);
  } catch (err) {
    console.error("❌ DB connection failed:", err);
    process.exit(1); 
  }
});
