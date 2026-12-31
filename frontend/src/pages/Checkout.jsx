
import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  ShieldCheck,
  CreditCard,
  Lock,
  CheckCircle,
  ArrowLeft,
  Sparkles,
  Loader2,
} from "lucide-react";

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  const plan = location.state;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!plan) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
        <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-8 text-center shadow-2xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400">
            <CreditCard size={30} />
          </div>

          <h2 className="mt-5 text-2xl font-bold">
            No Plan Selected
          </h2>

          <p className="mt-3 text-slate-400">
            Please select a subscription plan first.
          </p>

          <Link
            to="/pricing"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-bold text-white transition hover:opacity-90"
          >
            View Pricing Plans
          </Link>
        </div>
      </div>
    );
  }

  const { planName, amount, duration } = plan;

  const getPlanId = () => {
    if (plan.planId) {
      return plan.planId.toLowerCase();
    }

    const name = String(planName || "").toLowerCase();

    if (name.includes("starter")) return "starter";
    if (name.includes("pro")) return "pro";
    if (name.includes("premium")) return "premium";

    return "";
  };

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      const planId = getPlanId();

      if (!planId) {
        throw new Error("Invalid plan selected. Please select a plan again.");
      }

      const razorpayLoaded = await loadRazorpay();

      if (!razorpayLoaded) {
        throw new Error("Razorpay SDK could not load. Please try again.");
      }

      // CREATE ORDER
      const orderResponse = await fetch(
        "http://localhost:5000/api/payment/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            planId: planId,
          }),
        }
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.success) {
        throw new Error(
          orderData.message || "Unable to create payment order."
        );
      }

      // RAZORPAY OPTIONS
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "SmartAI Hub",
        description: `${planName} Subscription`,
        order_id: orderData.orderId,

        handler: async function (response) {
          try {
            const verifyResponse = await fetch(
              "http://localhost:5000/api/payment/verify-payment",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              }
            );

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok || !verifyData.success) {
              throw new Error(
                verifyData.message || "Payment verification failed."
              );
            }

            navigate("/payment-success", {
              replace: true,
              state: {
                paymentId: verifyData.paymentId,
                plan: verifyData.plan,
                subscriptionEndDate: verifyData.subscriptionEndDate,
              },
            });

          } catch (verificationError) {
            setError(verificationError.message);
            setLoading(false);
          }
        },

        prefill: {
          name: localStorage.getItem("name") || "",
          email: localStorage.getItem("email") || "",
        },

        theme: {
          color: "#7c3aed",
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        setLoading(false);

        navigate("/payment-failed", {
          state: {
            message:
              response.error?.description ||
              "Payment failed. Please try again.",
          },
        });
      });

      razorpay.open();

    } catch (paymentError) {
      console.error("Payment Error:", paymentError);

      setError(paymentError.message || "Something went wrong.");
      setLoading(false);
    }
  };

  const formattedAmount = Number(amount).toLocaleString("en-IN");

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-14 text-white sm:px-6 lg:px-8">

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mb-12 text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold tracking-widest text-emerald-400">
            <ShieldCheck size={15} />
            SECURE CHECKOUT
          </span>

          <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">
            Complete Your Purchase
          </h1>

          <p className="mt-3 text-slate-400">
            Review your subscription details before proceeding.
          </p>

        </div>

        {/* CHECKOUT GRID */}
        <div className="grid gap-7 lg:grid-cols-2">

          {/* ORDER SUMMARY */}
          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Sparkles size={23} />
              </div>

              <h2 className="text-xl font-bold">
                Order Summary
              </h2>
            </div>

            <div className="mt-8 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-950/70 to-purple-950/70 p-5">

              <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                  <span className="text-xs font-bold tracking-widest text-blue-300">
                    SMARTAI HUB
                  </span>

                  <h3 className="mt-2 text-2xl font-extrabold">
                    {planName} Plan
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    SmartAI Hub Subscription
                  </p>
                </div>

                <span className="rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-300">
                  {duration}
                </span>

              </div>

            </div>

            <div className="my-7 h-px bg-slate-700" />

            <div className="space-y-5">

              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-400">
                  Plan Price
                </span>

                <strong>
                  ₹{formattedAmount}
                </strong>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-400">
                  Duration
                </span>

                <strong>{duration}</strong>
              </div>

            </div>

            <div className="my-7 h-px bg-slate-700" />

            <div className="flex items-center justify-between gap-4">
              <span className="font-semibold text-slate-300">
                Total Amount
              </span>

              <h2 className="text-3xl font-extrabold text-blue-400">
                ₹{formattedAmount}
              </h2>
            </div>

            <div className="mt-8 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                <CheckCircle size={18} />
                Secure subscription payment
              </div>

              <p className="mt-2 text-xs leading-6 text-slate-400">
                Your payment will be processed through the secure Razorpay gateway.
              </p>
            </div>

          </div>

          {/* PAYMENT SECTION */}
          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <CreditCard size={23} />
              </div>

              <h2 className="text-xl font-bold">
                Payment Details
              </h2>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Your payment will be processed securely through our payment gateway.
            </p>

            {/* PAYMENT METHOD */}
            <div className="mt-7 rounded-2xl border border-blue-500/40 bg-blue-500/5 p-5">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <CreditCard size={25} />
                </div>

                <div className="flex-1">
                  <h3 className="font-bold">
                    Razorpay
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    UPI, Cards, Net Banking and Wallets
                  </p>
                </div>

                <CheckCircle size={21} className="text-emerald-400" />

              </div>

            </div>

            {/* SECURITY NOTE */}
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-slate-800 p-4">
              <Lock size={19} className="shrink-0 text-emerald-400" />

              <p className="text-xs text-slate-300">
                Secure payment processing through Razorpay.
              </p>
            </div>

            {/* ERROR */}
            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
              >
                {error}
              </div>
            )}

            {/* PAY BUTTON */}
            <button
              type="button"
              onClick={handlePayment}
              disabled={
                loading ||
                !amount ||
                Number(amount) <= 0
              }
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Lock size={18} />
                  Proceed to Payment
                </>
              )}
            </button>

            {/* CHANGE PLAN */}
            <button
              type="button"
              disabled={loading}
              onClick={() => navigate("/pricing")}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-6 py-3.5 font-semibold text-slate-300 transition hover:border-blue-500 hover:bg-slate-800 disabled:opacity-50"
            >
              <ArrowLeft size={17} />
              Change Plan
            </button>

            <p className="mt-6 text-center text-xs leading-6 text-slate-500">
              By continuing, you agree to the SmartAI Hub subscription terms.
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Checkout;
