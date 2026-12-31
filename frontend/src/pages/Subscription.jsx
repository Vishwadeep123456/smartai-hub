
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Subscription() {
  const [subscription, setSubscription] = useState({
    planName: "Free",
    status: "Active",
    price: 0,
    startDate: null,
    endDate: null,
    paymentStatus: "No Payment Required",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const savedPlan = localStorage.getItem("subscription");

        if (savedPlan) {
          const parsedPlan = JSON.parse(savedPlan);

          setSubscription((prev) => ({
            ...prev,
            ...parsedPlan,
          }));
        }
      } catch (error) {
        console.error("Subscription Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscription();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusClass =
    String(subscription.status || "Active").toLowerCase() === "active"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-amber-100 text-amber-700";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-blue-400">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />
          <p className="font-medium">Loading subscription...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* PAGE HEADER */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold tracking-widest text-blue-400">
              MY ACCOUNT
            </span>

            <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              My Subscription
            </h1>

            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              Manage your SmartAI Hub plan and billing details.
            </p>
          </div>

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-3xl">
            ✨
          </div>
        </div>

        {/* CURRENT PLAN CARD */}
        <div className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl shadow-black/20">

          {/* CARD HEADER */}
          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-slate-700 p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-2xl shadow-lg">
                👑
              </div>

              <div>
                <span className="text-xs font-bold tracking-widest text-blue-400">
                  CURRENT PLAN
                </span>

                <h2 className="mt-1 text-2xl font-bold">
                  {subscription.planName} Plan
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Your current subscription plan
                </p>
              </div>
            </div>

            <span className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${statusClass}`}>
              <span className="h-2 w-2 rounded-full bg-current" />
              {subscription.status}
            </span>
          </div>

          {/* PRICE */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <h2 className="text-4xl font-extrabold sm:text-5xl">
                  ₹{subscription.price}
                </h2>

                <span className="text-sm text-slate-400">
                  / month
                </span>
              </div>

              <span className="text-sm text-slate-400">
                {subscription.planName === "Free"
                  ? "No payment required"
                  : "Your current plan price"}
              </span>
            </div>

            <div className="my-8 h-px bg-slate-700" />

            {/* SUBSCRIPTION DETAILS */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold">
                Subscription Details
              </h3>

              <span className="text-sm text-slate-400">
                Plan information
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">

              <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-xl">
                  📅
                </div>

                <span className="text-sm text-slate-400">
                  Plan Start Date
                </span>

                <p className="mt-2 font-bold">
                  {formatDate(subscription.startDate)}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15 text-xl">
                  🗓️
                </div>

                <span className="text-sm text-slate-400">
                  Plan Expiry Date
                </span>

                <p className="mt-2 font-bold">
                  {formatDate(subscription.endDate)}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-xl">
                  ✓
                </div>

                <span className="text-sm text-slate-400">
                  Payment Status
                </span>

                <p className="mt-2 font-bold">
                  {subscription.paymentStatus}
                </p>
              </div>

            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/pricing"
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-0.5 hover:opacity-90"
              >
                ✦ Upgrade Plan
              </Link>

              <Link
                to="/payment-history"
                className="flex items-center justify-center rounded-xl border border-slate-600 px-7 py-3.5 font-bold text-slate-200 transition hover:border-blue-500 hover:bg-slate-800"
              >
                Payment History →
              </Link>
            </div>
          </div>
        </div>

        {/* UPGRADE BANNER */}
        <div className="relative mt-8 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-950 via-indigo-950 to-purple-950 p-7 sm:p-10">
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-blue-300">
              UNLOCK MORE POSSIBILITIES
            </span>

            <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Need More AI Features?
            </h3>

            <p className="mt-3 leading-7 text-slate-300">
              Upgrade your plan to enjoy more AI messages,
              premium features and a better SmartAI Hub experience.
            </p>

            <Link
              to="/pricing"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-indigo-950 transition hover:-translate-y-0.5 hover:bg-blue-100"
            >
              Explore Plans →
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-5 -top-10 text-[180px] opacity-10">
            ✨
          </div>

          <div className="pointer-events-none absolute bottom-5 right-10 text-4xl text-blue-300/40">
            ✦
          </div>
        </div>

      </div>
    </div>
  );
}

export default Subscription;
