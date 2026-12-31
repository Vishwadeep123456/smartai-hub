
import crypto from "crypto";
import razorpay from "../config/razorpay.js";
import Payment from "../models/Payment.js";
import Subscription from "../models/Subscription.js";

// Plan configuration
// Amounts are in paise: ₹199 = 19900 paise
const PLANS = {
  starter: {
    name: "Starter",
    amount: 19900,
    duration: 30,
  },
  pro: {
    name: "Pro",
    amount: 49900,
    duration: 30,
  },
  premium: {
    name: "Premium",
    amount: 99900,
    duration: 30,
  },
};

// =====================================
// CREATE RAZORPAY ORDER
// =====================================

export const createOrder = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { planId } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    const selectedPlan = PLANS[planId];

    if (!selectedPlan) {
      return res.status(400).json({
        success: false,
        message: "Invalid subscription plan",
      });
    }

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: selectedPlan.amount,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: {
        userId: userId.toString(),
        planId,
      },
    });

    // Save pending payment in MongoDB
    await Payment.create({
      user: userId,
      plan: planId,
      amount: selectedPlan.amount / 100,
      currency: "INR",
      status: "pending",
      razorpayOrderId: order.id,
    });

    return res.status(201).json({
      success: true,
      message: "Payment order created",
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      plan: selectedPlan.name,
      keyId: process.env.RAZORPAY_KEY_ID,
    });

  } catch (error) {
    console.error("Create Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create payment order",
    });
  }
};


// =====================================
// VERIFY RAZORPAY PAYMENT
// =====================================

export const verifyPayment = async (req, res) => {
  try {
    const userId = req.user?.id;

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details are incomplete",
      });
    }

    // Find pending order belonging to this user
    const payment = await Payment.findOne({
      user: userId,
      razorpayOrderId: razorpay_order_id,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment order not found",
      });
    }

    if (payment.status === "success") {
      return res.status(200).json({
        success: true,
        message: "Payment already verified",
      });
    }

    // Generate expected Razorpay signature
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    // Compare signatures safely
    const received = Buffer.from(razorpay_signature, "hex");
    const expected = Buffer.from(expectedSignature, "hex");

    const isAuthentic =
      received.length === expected.length &&
      crypto.timingSafeEqual(received, expected);

    if (!isAuthentic) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    // Fetch payment directly from Razorpay
    const razorpayPayment = await razorpay.payments.fetch(
      razorpay_payment_id
    );

    if (
      razorpayPayment.order_id !== razorpay_order_id ||
      razorpayPayment.status !== "captured"
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment is not captured yet",
      });
    }

    // Verify amount and currency
    if (
      razorpayPayment.amount !== Math.round(payment.amount * 100) ||
      razorpayPayment.currency !== payment.currency
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment amount verification failed",
      });
    }

    const selectedPlan = PLANS[payment.plan];

    if (!selectedPlan) {
      return res.status(400).json({
        success: false,
        message: "Invalid subscription plan",
      });
    }

    // Calculate subscription dates
    const startDate = new Date();
    const endDate = new Date(startDate);

    endDate.setDate(
      endDate.getDate() + selectedPlan.duration
    );

    // Activate subscription
    await Subscription.findOneAndUpdate(
      { user: userId },
      {
        user: userId,
        plan: payment.plan,
        status: "active",
        startDate,
        endDate,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    // Update payment record
    payment.status = "success";
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;

    await payment.save();

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      paymentId: razorpay_payment_id,
      plan: selectedPlan.name,
      subscriptionEndDate: endDate,
    });

  } catch (error) {
    console.error("Verify Payment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Payment verification failed",
    });
  }
};


// =====================================
// GET USER PAYMENT HISTORY
// =====================================

export const getPaymentHistory = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    const payments = await Payment.find({
      user: userId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: payments.length,
      payments,
    });

  } catch (error) {
    console.error("Payment History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch payment history",
    });
  }
};
