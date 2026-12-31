
import { Link, useLocation } from "react-router-dom";
import {
  XCircle,
  AlertTriangle,
  RefreshCw,
  CreditCard,
  LayoutDashboard,
  ArrowLeft,
  ShieldAlert,
  Wifi,
  Wallet,
  CircleHelp,
} from "lucide-react";

function PaymentFailed() {
  const location = useLocation();

  const errorMessage =
    location.state?.message || "Your payment could not be completed.";

  const errorCode = location.state?.code || "PAYMENT_FAILED";

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-2xl">

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">

          {/* Failed Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <XCircle size={48} className="text-red-400" />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">

            <span className="inline-flex items-center gap-2 text-red-400 text-sm font-semibold mb-3">
              <AlertTriangle size={16} />
              Payment Alert
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Payment Failed!
            </h1>

            <p className="text-slate-400 leading-relaxed max-w-md mx-auto">
              {errorMessage}
            </p>

          </div>

          {/* Error Details */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 sm:p-6 mb-6">

            <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
              <ShieldAlert size={20} className="text-red-400" />
              Payment Details
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between items-center gap-4">
                <span className="text-slate-400 text-sm">
                  Error Code
                </span>

                <strong className="text-red-400 text-sm text-right break-all">
                  {errorCode}
                </strong>
              </div>

              <div className="h-px bg-slate-800" />

              <div className="flex justify-between items-center gap-4">
                <span className="text-slate-400 text-sm">
                  Payment Status
                </span>

                <span className="rounded-full bg-red-500/10 border border-red-500/20 px-3 py-1 text-red-400 text-xs font-bold">
                  Failed
                </span>
              </div>

              <div className="h-px bg-slate-800" />

              <div className="flex justify-between items-center gap-4">
                <span className="text-slate-400 text-sm">
                  Date
                </span>

                <strong className="text-white text-sm">
                  {new Date().toLocaleDateString("en-IN")}
                </strong>
              </div>

            </div>
          </div>

          {/* Help Section */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 mb-8">

            <h3 className="flex items-center gap-2 text-white font-semibold mb-5">
              <CircleHelp size={21} className="text-amber-400" />
              What can you do?
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <Wifi size={19} className="text-amber-400 shrink-0" />
                <p className="text-sm text-slate-300">
                  Check your internet connection.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Wallet size={19} className="text-amber-400 shrink-0" />
                <p className="text-sm text-slate-300">
                  Check your bank account balance.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <CreditCard size={19} className="text-amber-400 shrink-0" />
                <p className="text-sm text-slate-300">
                  Verify your payment details.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <RefreshCw size={19} className="text-amber-400 shrink-0" />
                <p className="text-sm text-slate-300">
                  Try another payment method.
                </p>
              </div>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">

            <Link
              to="/pricing"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl transition duration-300 shadow-lg shadow-blue-500/20"
            >
              <RefreshCw size={18} />
              Choose a Plan & Try Again
            </Link>

            <Link
              to="/pricing"
              className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium py-3.5 rounded-xl transition"
            >
              <ArrowLeft size={18} />
              Back to Pricing
            </Link>

            <Link
              to="/dashboard"
              className="w-full flex items-center justify-center gap-2 border border-slate-700 hover:border-blue-500 text-slate-300 hover:text-white font-medium py-3.5 rounded-xl transition"
            >
              <LayoutDashboard size={18} />
              Go to Dashboard
            </Link>

          </div>

          {/* Support */}
          <p className="text-center text-slate-500 text-sm mt-8">
            Need help? Contact our support team.
          </p>

        </div>

      </div>
    </div>
  );
}

export default PaymentFailed;
