
import express from "express";

import {
  createOrder,
  verifyPayment,
  getPaymentHistory,
} from "../controllers/payment.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Create Razorpay Order
router.post("/create-order", protect, createOrder);

// Verify Razorpay Payment
router.post("/verify-payment", protect, verifyPayment);

// Get User Payment History
router.get("/history", protect, getPaymentHistory);

export default router;
