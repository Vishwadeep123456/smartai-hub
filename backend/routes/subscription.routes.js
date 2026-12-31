
import express from "express";

import {
  getMySubscription,
  cancelMySubscription,
  getSubscriptionUsage,
} from "../controllers/subscription.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// GET: User ka current subscription
router.get("/my-subscription", protect, getMySubscription);

// POST: Subscription cancel karna
router.post("/cancel", protect, cancelMySubscription);

// GET: AI messages usage
router.get("/usage", protect, getSubscriptionUsage);

export default router;
