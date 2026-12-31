
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  CheckCircle,
  Clock,
  XCircle,
  Receipt,
  ShieldCheck,
  Sparkles,
  IndianRupee,
} from "lucide-react";

function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const savedPayments = localStorage.getItem("paymentHistory");

        if (savedPayments) {
          const parsedPayments = JSON.parse(savedPayments);
          setPayments(Array.isArray(parsedPayments) ? parsedPayments : []);
        } else {
          setPayments([]);
        }
      } catch (error) {
        console.error("Payment History Error:", error);
        setPayments([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const successfulPayments = payments.filter(
    (payment) =>
      String(payment.status || "").toLowerCase() === "success"
  );

  const pendingPayments = payments.filter(
    (payment) =>
      String(payment.status || "").toLowerCase() === "pending"
  );

  const failedPayments = payments.filter(
    (payment) =>
      String(payment.status || "").toLowerCase() === "failed"
  );

  const totalPaid = successfulPayments.reduce(
    (total, payment) => total + Number(payment.amount || 0),
    0
  );

  const getStatus = (status) => {
    const normalizedStatus = String(status || "pending").toLowerCase();

    if (normalizedStatus === "success") return "success";
    if (normalizedStatus === "failed") return "failed";

    return "pending";
  };

  const statusStyles = {
    success: "bg-green-500/10 text-green-400 border-green-500/20",
    pending: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    failed: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-white">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />
        <p className="text-sm text-slate-400">
          Loading payment history...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-bold tracking-wider text-blue-400">
              <Receipt size={15} />
              ACCOUNT BILLING
            </span>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Payment History
            </h1>

            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Track your SmartAI Hub payments and transactions.
            </p>
          </div>

          <Link
            to="/subscription"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-blue-500/40 hover:text-white"
          >
            <ArrowLeft size={17} />
            My Subscription
          </Link>

        </div>

        {/* SUMMARY CARDS */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {/* Total Transactions */}
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-lg transition hover:-translate-y-1 hover:border-purple-500/30">

            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <Receipt size={23} />
              </div>

              <span className="text-xs font-bold tracking-wider text-slate-500">
                ALL TIME
              </span>
            </div>

            <p className="text-sm text-slate-400">
              Total Transactions
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {payments.length}
            </h2>

            <p className="mt-3 text-xs text-slate-500">
              All recorded transactions
            </p>

          </div>

          {/* Successful Payments */}
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-lg transition hover:-translate-y-1 hover:border-green-500/30">

            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-green-400">
                <CheckCircle size={23} />
              </div>

              <span className="text-xs font-bold tracking-wider text-slate-500">
                COMPLETED
              </span>
            </div>

            <p className="text-sm text-slate-400">
              Successful Payments
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {successfulPayments.length}
            </h2>

            <p className="mt-3 text-xs text-slate-500">
              Payments received successfully
            </p>

          </div>

          {/* Total Amount */}
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-lg transition hover:-translate-y-1 hover:border-blue-500/30 sm:col-span-2 xl:col-span-1">

            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <IndianRupee size={23} />
              </div>

              <span className="text-xs font-bold tracking-wider text-slate-500">
                TOTAL PAID
              </span>
            </div>

            <p className="text-sm text-slate-400">
              Total Amount Paid
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              ₹{totalPaid.toLocaleString("en-IN")}
            </h2>

            <p className="mt-3 text-xs text-slate-500">
              From successful transactions
            </p>

          </div>

        </div>

        {/* PAYMENT OVERVIEW */}
        <div className="mb-8 rounded-2xl border border-white/10 bg-slate-900 p-6">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold">
                Payment Overview
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Your transaction status summary
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
              <CreditCard size={22} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="flex items-center justify-between rounded-xl border border-green-500/10 bg-green-500/5 p-4">
              <div className="flex items-center gap-3">
                <CheckCircle size={20} className="text-green-400" />
                <span className="text-sm text-slate-300">
                  Successful
                </span>
              </div>

              <strong className="text-lg text-green-400">
                {successfulPayments.length}
              </strong>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-orange-500/10 bg-orange-500/5 p-4">
              <div className="flex items-center gap-3">
                <Clock size={20} className="text-orange-400" />
                <span className="text-sm text-slate-300">
                  Pending
                </span>
              </div>

              <strong className="text-lg text-orange-400">
                {pendingPayments.length}
              </strong>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-red-500/10 bg-red-500/5 p-4">
              <div className="flex items-center gap-3">
                <XCircle size={20} className="text-red-400" />
                <span className="text-sm text-slate-300">
                  Failed
                </span>
              </div>

              <strong className="text-lg text-red-400">
                {failedPayments.length}
              </strong>
            </div>

          </div>
        </div>

        {/* TRANSACTION TABLE */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-xl">

          <div className="flex flex-col justify-between gap-3 border-b border-white/10 px-6 py-5 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-xl font-bold">
                All Transactions
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Complete record of your payments
              </p>
            </div>

            <span className="w-fit rounded-lg border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-400">
              {payments.length} Transactions
            </span>

          </div>

          {payments.length === 0 ? (
            <div className="flex flex-col items-center px-5 py-16 text-center">

              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-500/10 text-blue-400">
                <CreditCard size={38} />
              </div>

              <h3 className="text-xl font-bold">
                No Payments Found
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
                You haven't made any payments yet. Your future transactions will appear here.
              </p>

              <Link
                to="/pricing"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5"
              >
                Explore Plans
                <ArrowRight size={17} />
              </Link>

            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[850px] text-left">

                <thead className="bg-slate-800/70">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold tracking-wider text-slate-400">
                      PLAN
                    </th>

                    <th className="px-6 py-4 text-xs font-bold tracking-wider text-slate-400">
                      AMOUNT
                    </th>

                    <th className="px-6 py-4 text-xs font-bold tracking-wider text-slate-400">
                      TRANSACTION ID
                    </th>

                    <th className="px-6 py-4 text-xs font-bold tracking-wider text-slate-400">
                      PAYMENT DATE
                    </th>

                    <th className="px-6 py-4 text-xs font-bold tracking-wider text-slate-400">
                      STATUS
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">

                  {payments.map((payment, index) => {
                    const status = getStatus(payment.status);

                    return (
                      <tr
                        key={payment._id || payment.id || index}
                        className="transition hover:bg-white/[0.03]"
                      >

                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                              <Sparkles size={19} />
                            </div>

                            <strong className="text-sm text-white">
                              {payment.planName || "N/A"}
                            </strong>

                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <strong className="text-sm font-bold text-white">
                            ₹{Number(payment.amount || 0).toLocaleString("en-IN")}
                          </strong>
                        </td>

                        <td className="px-6 py-5">
                          <span className="text-xs text-slate-400">
                            {payment.transactionId ||
                              payment.paymentId ||
                              "N/A"}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <span className="text-sm text-slate-400">
                            {formatDate(payment.createdAt)}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${statusStyles[status]}`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            {status}
                          </span>
                        </td>

                      </tr>
                    );
                  })}

                </tbody>

              </table>

            </div>
          )}

        </div>

        {/* FOOTER NOTE */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-500/10 bg-blue-500/5 p-4">

          <ShieldCheck size={21} className="mt-0.5 shrink-0 text-blue-400" />

          <p className="text-xs leading-6 text-slate-400">
            Your payment information is securely managed. For payment assistance, contact our support team.
          </p>

        </div>

      </div>
    </div>
  );
}

export default PaymentHistory;
