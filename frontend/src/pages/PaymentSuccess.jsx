
import { Link, useLocation } from "react-router-dom";
import {
  CheckCircle,
  LayoutDashboard,
  CreditCard,
  Receipt,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

function PaymentSuccess() {
  const location = useLocation();

  const payment = location.state || {};

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-2xl">

        {/* Success Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">

          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <CheckCircle
                size={48}
                className="text-green-400"
              />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">

            <div className="flex items-center justify-center gap-2 text-green-400 text-sm font-semibold mb-3">
              <Sparkles size={16} />
              Payment Confirmation
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Payment Successful!
            </h1>

            <p className="text-slate-400 leading-relaxed max-w-md mx-auto">
              Thank you for choosing SmartAI Hub.
              Your payment details have been received.
            </p>

          </div>

          {/* Payment Details */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 sm:p-6 mb-6">

            <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
              <Receipt size={20} className="text-blue-400" />
              Payment Details
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between items-center gap-4">
                <span className="text-slate-400 text-sm">
                  Payment Status
                </span>

                <span className="text-green-400 font-semibold text-sm">
                  Successful
                </span>
              </div>

              <div className="h-px bg-slate-800" />

              <div className="flex justify-between items-center gap-4">
                <span className="text-slate-400 text-sm">
                  Plan Name
                </span>

                <strong className="text-white text-sm text-right">
                  {payment.planName || "Your Selected Plan"}
                </strong>
              </div>

              <div className="h-px bg-slate-800" />

              <div className="flex justify-between items-center gap-4">
                <span className="text-slate-400 text-sm">
                  Amount Paid
                </span>

                <strong className="text-white text-lg text-right">
                  ₹
                  {payment.amount
                    ? Number(payment.amount).toLocaleString("en-IN")
                    : "N/A"}
                </strong>
              </div>

              <div className="h-px bg-slate-800" />

              <div className="flex justify-between items-start gap-4">
                <span className="text-slate-400 text-sm">
                  Transaction ID
                </span>

                <strong className="text-blue-400 text-xs sm:text-sm text-right break-all max-w-[60%]">
                  {payment.paymentId || "Verification pending"}
                </strong>
              </div>

              <div className="h-px bg-slate-800" />

              <div className="flex justify-between items-center gap-4">
                <span className="text-slate-400 text-sm">
                  Payment Date
                </span>

                <strong className="text-white text-sm text-right">
                  {new Date().toLocaleDateString("en-IN")}
                </strong>
              </div>

            </div>
          </div>

          {/* Subscription Message */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5 mb-8">

            <div className="flex items-start gap-3">

              <ShieldCheck
                size={25}
                className="text-blue-400 shrink-0 mt-1"
              />

              <div>
                <h3 className="text-white font-semibold mb-2">
                  Welcome to SmartAI Hub!
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed">
                  Your subscription will be available after successful
                  payment verification by our server.
                </p>
              </div>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">

            <Link
              to="/dashboard"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl transition duration-300 shadow-lg shadow-blue-500/20"
            >
              <LayoutDashboard size={19} />
              Go to Dashboard
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/subscription"
              className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium py-3.5 rounded-xl transition"
            >
              <CreditCard size={19} />
              View Subscription
            </Link>

            <Link
              to="/payment-history"
              className="w-full flex items-center justify-center gap-2 border border-slate-700 hover:border-blue-500 text-slate-300 hover:text-white font-medium py-3.5 rounded-xl transition"
            >
              <Receipt size={19} />
              Payment History
            </Link>

          </div>

          {/* Footer */}
          <p className="text-center text-slate-500 text-xs mt-8">
            Thank you for being a part of SmartAI Hub.
          </p>

        </div>

      </div>
    </div>
  );
}

export default PaymentSuccess;
