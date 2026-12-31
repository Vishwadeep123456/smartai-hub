
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    // User who made the payment
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Purchased subscription plan
    plan: {
      type: String,
      enum: ["starter", "pro", "premium"],
      required: true,
    },

    // Payment amount in rupees
    amount: {
      type: Number,
      required: true,
      min: 1,
    },

    // Currency
    currency: {
      type: String,
      default: "INR",
    },

    // Payment status
    status: {
      type: String,
      enum: ["pending", "success", "failed", "refunded"],
      default: "pending",
      index: true,
    },

    // Razorpay Order ID
    razorpayOrderId: {
      type: String,
      required: true,
      unique: true,
    },

    // Razorpay Payment ID
    razorpayPaymentId: {
      type: String,
      default: null,
    },

    // Razorpay Signature
    razorpaySignature: {
      type: String,
      default: null,
    },

    // Payment method
    paymentMethod: {
      type: String,
      default: null,
    },

    // Payment failure reason
    failureReason: {
      type: String,
      default: null,
    },

    // Refund details
    refundId: {
      type: String,
      default: null,
    },

    refundedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate Razorpay Payment IDs
paymentSchema.index(
  { razorpayPaymentId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      razorpayPaymentId: { $type: "string" },
    },
  }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
