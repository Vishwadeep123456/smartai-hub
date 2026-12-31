import mongoose from "mongoose";

const usageSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    totalMessages: {
      type: Number,
      default: 0,
    },

    usedCredits: {
      type: Number,
      default: 0,
    },

    remainingCredits: {
      type: Number,
      default: 10,
    },

    lastUsed: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Usage = mongoose.model("Usage", usageSchema);

export default Usage;