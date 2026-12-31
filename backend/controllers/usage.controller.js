
import Usage from "../models/Usage.js";
import Subscription from "../models/Subscription.js";

// GET USER USAGE
export const getMyUsage = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    // Find user's usage record
    let usage = await Usage.findOne({ user: userId });

    // Create usage record if it does not exist
    if (!usage) {
      usage = await Usage.create({
        user: userId,
        totalMessages: 0,
        usedCredits: 0,
      });
    }

    // Find user's subscription
    const subscription = await Subscription.findOne({
      user: userId,
    });

    // Default free plan credits
    let totalCredits = 10;

    if (
      subscription &&
      subscription.status === "active" &&
      new Date(subscription.endDate) > new Date()
    ) {
      const planCredits = {
        starter: 100,
        pro: 500,
        premium: 1000,
      };

      totalCredits =
        planCredits[String(subscription.plan).toLowerCase()] || 10;
    }

    const usedCredits = usage.usedCredits || 0;
    const remainingCredits = Math.max(
      0,
      totalCredits - usedCredits
    );

    const usagePercentage =
      totalCredits > 0
        ? Math.min(100, (usedCredits / totalCredits) * 100)
        : 0;

    return res.status(200).json({
      success: true,
      usage: {
        totalMessages: usage.totalMessages || 0,
        totalCredits,
        usedCredits,
        remainingCredits,
        usagePercentage: Number(usagePercentage.toFixed(2)),
      },
    });
  } catch (error) {
    console.error("Get Usage Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch usage details",
    });
  }
};
