
import { useState, useEffect, useCallback } from "react";
import axios from "axios";

function useSubscription() {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get Subscription Details
  const fetchSubscription = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setSubscription(null);
        setLoading(false);
        return;
      }

      const response = await axios.get(
        "http://localhost:5000/api/subscription",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSubscription(
        response.data.subscription || response.data.data || response.data
      );
    } catch (err) {
      console.error(
        "Subscription Error:",
        err.response?.data?.message || err.message
      );

      setError(
        err.response?.data?.message ||
        "Unable to load subscription"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Load Subscription on Component Mount
  useEffect(() => {
    fetchSubscription();
  }, [fetchSubscription]);

  // Check Current Plan
  const currentPlan =
    subscription?.plan ||
    subscription?.planName ||
    "free";

  // Check Active Subscription
  const isActive = subscription?.status === "active";

  // Check Premium Plan
  const isPremium =
    ["pro", "premium", "business"].includes(
      currentPlan.toLowerCase()
    );

  return {
    subscription,
    currentPlan,
    isActive,
    isPremium,
    loading,
    error,
    fetchSubscription,
    refreshSubscription: fetchSubscription,
  };
}

export default useSubscription;
