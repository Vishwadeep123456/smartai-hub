import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    // User Information
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Subscription Plan
    plan: {
      type: String,
      enum: ["free", "basic", "pro", "premium"],
      default: "free",
      required: true,
    },

    // Subscription Status
    status: {
      type: String,
      enum: ["active", "cancelled", "expired", "pending"],
      default: "active",
    },

    // Billing Cycle
    billingCycle: {
      type: String,
      enum: ["monthly", "yearly", "lifetime"],
      default: "monthly",
    },

    // Plan Price
    price: {
      type: Number,
      default: 0,
      min: 0,
    },

    currency: {
      type: String,
      default: "INR",
    },

    // AI Usage Limits
    messageLimit: {
      type: Number,
      default: 10,
      min: 0,
    },

    messagesUsed: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Subscription Dates
    startDate: {
      type: Date,
      default: Date.now,
    },

    endDate: {
      type: Date,
      default: null,
    },

    // Razorpay Payment Information
    paymentId: {
      type: String,
      default: null,
    },

    razorpayOrderId: {
      type: String,
      default: null,
    },

    razorpaySubscriptionId: {
      type: String,
      default: null,
    },

    paymentStatus: {
      type: String,
      enum: ["not_required", "pending", "paid", "failed", "refunded"],
      default: "not_required",
    },

    // Auto Renewal
    autoRenew: {
      type: Boolean,
      default: false,
    },

    // Cancellation Details
    cancelledAt: {
      type: Date,
      default: null,
    },

  },
  {
    timestamps: true,
  }
);

// Indexes
subscriptionSchema.index({ user: 1 });
subscriptionSchema.index({ status: 1 });
subscriptionSchema.index({ endDate: 1 });

const Subscription = mongoose.model(
  "Subscription",
  subscriptionSchema
);
export default Subscription;