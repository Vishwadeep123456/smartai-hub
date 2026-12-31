
import express from "express";

import {
  getMyUsage,
} from "../controllers/usage.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Get logged-in user's AI usage
router.get("/me", protect, getMyUsage);

export default router;
