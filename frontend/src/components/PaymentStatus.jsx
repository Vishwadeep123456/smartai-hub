
import {
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle
} from "lucide-react";

function PaymentStatus({
  status = "pending",
  amount,
  transactionId,
  message
}) {
  const paymentInfo = {
    success: {
      title: "Payment Successful",
      description: "Your payment has been completed successfully.",
      icon: CheckCircle,
      className: "payment-success"
    },

    failed: {
      title: "Payment Failed",
      description: "Your payment could not be completed.",
      icon: XCircle,
      className: "payment-failed"
    },

    pending: {
      title: "Payment Pending",
      description: "Your payment is being processed.",
      icon: Clock,
      className: "payment-pending"
    },

    refunded: {
      title: "Payment Refunded",
      description: "Your payment has been refunded.",
      icon: AlertCircle,
      className: "payment-refunded"
    }
  };

  const currentStatus =
    paymentInfo[status] || paymentInfo.pending;

  const StatusIcon = currentStatus.icon;

  return (
    <div className={`payment-status ${currentStatus.className}`}>

      <div className="payment-status-icon">
        <StatusIcon size={40} />
      </div>

      <div className="payment-status-content">
        <h3>{currentStatus.title}</h3>

        <p>{message || currentStatus.description}</p>

        {amount !== undefined && amount !== null && (
          <div className="payment-amount">
            <span>Amount</span>
            <strong>₹{Number(amount).toLocaleString("en-IN")}</strong>
          </div>
        )}

        {transactionId && (
          <div className="payment-transaction">
            <span>Transaction ID:</span>
            <strong>{transactionId}</strong>
          </div>
        )}
      </div>

    </div>
  );
}

export default PaymentStatus;
