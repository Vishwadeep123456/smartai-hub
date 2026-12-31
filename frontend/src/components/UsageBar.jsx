
import { Zap, MessageSquare, TrendingUp } from "lucide-react";

function UsageBar({
  used = 0,
  limit = 10,
  title = "AI Message Usage",
  planName = "Free"
}) {
  // Calculate remaining messages
  const remaining = Math.max(limit - used, 0);

  // Calculate usage percentage
  const percentage =
    limit > 0
      ? Math.min((used / limit) * 100, 100)
      : 0;

  // Determine progress color
  const getProgressColor = () => {
    if (percentage >= 90) return "usage-danger";
    if (percentage >= 70) return "usage-warning";
    return "usage-normal";
  };

  return (
    <div className="usage-card">

      {/* Header */}
      <div className="usage-header">
        <div className="usage-title">
          <Zap size={20} />
          <h3>{title}</h3>
        </div>

        <span className="usage-plan">
          {planName} Plan
        </span>
      </div>

      {/* Usage Numbers */}
      <div className="usage-numbers">

        <div>
          <span className="usage-number">
            {used.toLocaleString("en-IN")}
          </span>
          <p>Used</p>
        </div>

        <div>
          <span className="usage-number">
            {remaining.toLocaleString("en-IN")}
          </span>
          <p>Remaining</p>
        </div>

        <div>
          <span className="usage-number">
            {limit.toLocaleString("en-IN")}
          </span>
          <p>Total Limit</p>
        </div>

      </div>

      {/* Progress Bar */}
      <div className="usage-progress-section">

        <div className="usage-progress-info">
          <span>Usage Progress</span>
          <strong>{percentage.toFixed(0)}%</strong>
        </div>

        <div
          className="usage-progress-track"
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="AI message usage"
        >
          <div
            className={`usage-progress-fill ${getProgressColor()}`}
            style={{ width: `${percentage}%` }}
          />
        </div>

      </div>

      {/* Footer */}
      <div className="usage-footer">
        <MessageSquare size={16} />

        {remaining > 0 ? (
          <span>
            You have {remaining} messages remaining.
          </span>
        ) : (
          <span>
            Your message limit has been reached.
          </span>
        )}
      </div>

      {percentage >= 90 && (
        <div className="usage-warning-message">
          <TrendingUp size={16} />
          You are close to your usage limit. Consider upgrading your plan.
        </div>
      )}

    </div>
  );
}

export default UsageBar;
