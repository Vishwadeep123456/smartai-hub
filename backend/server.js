
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

// Routes
import aiRoutes from "./routes/ai.routes.js";
import subscriptionRoutes from "./routes/subscription.routes.js";

import usageRoutes from "./routes/usage.routes.js";

import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import paymentRoutes from "./routes/payment.routes.js";

// Error Middleware
import {
  notFound,
  errorHandler,
} from "./middleware/error.middleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

console.log("SmartAI Hub Server Starting...");

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("SmartAI Hub Backend is Running!");
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend is working successfully",
  });
});

// API Routes
app.use("/api/ai", aiRoutes);
app.use("/api/subscription", subscriptionRoutes);
app.use("/api/usage", usageRoutes);
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/payment", paymentRoutes);
// Error Middleware (Always at the end)
app.use(notFound);
app.use(errorHandler);

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server Error:", error.message);
    process.exit(1);
  }
};

startServer();
