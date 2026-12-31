
import Subscription from "../models/Subscription.js";

// =====================================
// GET MY SUBSCRIPTION
// =====================================

export const getMySubscription = async (req, res) => {
  try {
    // Logged-in user ki ID
    const userId = req.user.id;

    // MongoDB se subscription find karo
    let subscription = await Subscription.findOne({
      user: userId,
    });

    // Agar subscription nahi mila to Free Plan create karo
    if (!subscription) {
      subscription = await Subscription.create({
        user: userId,
        plan: "free",
        status: "active",
        billingCycle: "monthly",
        price: 0,
        currency: "INR",
        messageLimit: 10,
        messagesUsed: 0,
        paymentStatus: "not_required",
        autoRenew: false,
      });
    }

    // Expiry check
    if (
      subscription.endDate &&
      new Date(subscription.endDate) < new Date() &&
      subscription.status === "active"
    ) {
      subscription.status = "expired";
      subscription.autoRenew = false;
      await subscription.save();
    }

    // Remaining messages calculate karo
    const remainingMessages = Math.max(
      0,
      subscription.messageLimit - subscription.messagesUsed
    );

    // Frontend ko response bhejo
    res.status(200).json({
      success: true,
      message: "Subscription fetched successfully",

      subscription: {
        id: subscription._id,
        plan: subscription.plan,
        status: subscription.status,
        billingCycle: subscription.billingCycle,
        price: subscription.price,
        currency: subscription.currency,

        messageLimit: subscription.messageLimit,
        messagesUsed: subscription.messagesUsed,
        remainingMessages,

        startDate: subscription.startDate,
        endDate: subscription.endDate,

        paymentStatus: subscription.paymentStatus,
        autoRenew: subscription.autoRenew,
        cancelledAt: subscription.cancelledAt,
      },
    });

  } catch (error) {
    console.error("Get Subscription Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch subscription",
    });
  }
};


// =====================================
// CANCEL MY SUBSCRIPTION
// =====================================

export const cancelMySubscription = async (req, res) => {
  try {
    const userId = req.user.id;

    const subscription = await Subscription.findOne({
      user: userId,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    if (subscription.plan === "free") {
      return res.status(400).json({
        success: false,
        message: "Free plan cannot be cancelled",
      });
    }

    if (subscription.status !== "active") {
      return res.status(400).json({
        success: false,
        message: "Subscription is not active",
      });
    }

    subscription.status = "cancelled";
    subscription.cancelledAt = new Date();
    subscription.autoRenew = false;

    await subscription.save();

    res.status(200).json({
      success: true,
      message: "Subscription cancelled successfully",
      subscription,
    });

  } catch (error) {
    console.error("Cancel Subscription Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to cancel subscription",
    });
  }
};


// =====================================
// GET SUBSCRIPTION USAGE
// =====================================

export const getSubscriptionUsage = async (req, res) => {
  try {
    const userId = req.user.id;

    const subscription = await Subscription.findOne({
      user: userId,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    const remainingMessages = Math.max(
      0,
      subscription.messageLimit - subscription.messagesUsed
    );

    const usagePercentage =
      subscription.messageLimit > 0
        ? Math.min(
            100,
            Math.round(
              (subscription.messagesUsed /
                subscription.messageLimit) * 100
            )
          )
        : 0;

    res.status(200).json({
      success: true,
      usage: {
        messageLimit: subscription.messageLimit,
        messagesUsed: subscription.messagesUsed,
        remainingMessages,
        usagePercentage,
      },
    });

  } catch (error) {
    console.error("Subscription Usage Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch subscription usage",
    });
  }
};
