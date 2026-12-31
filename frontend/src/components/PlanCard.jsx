
import { Check, X, Star, Zap, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

function PlanCard({
  plan,
  onSelect,
  popular = false,
}) {
  const navigate = useNavigate();

  if (!plan) return null;

  const {
    name = "Free",
    price = 0,
    duration = "month",
    description = "",
    features = [],
    buttonText = "Choose Plan",
    recommended = false,
  } = plan;

  const isPopular = popular || recommended;

  const handleSelectPlan = () => {
    if (onSelect) {
      onSelect(plan);
      return;
    }

    if (Number(price) === 0) {
      navigate("/register");
      return;
    }

    navigate("/checkout", {
      state: {
        planName: name,
        amount: Number(price),
        duration,
      },
    });
  };

  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
        isPopular
          ? "border-blue-500 bg-gradient-to-b from-blue-950/80 to-slate-900 shadow-xl shadow-blue-900/20"
          : "border-slate-700 bg-slate-900 hover:border-slate-500"
      }`}
    >

      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute right-5 top-5">
          <span className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
            <Star size={13} fill="currentColor" />
            Most Popular
          </span>
        </div>
      )}

      {/* Plan Header */}
      <div className="mb-6">

        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400">
          <Sparkles size={25} />
        </div>

        <h3 className="text-2xl font-extrabold text-white">
          {name}
        </h3>

        <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">
          {description}
        </p>

      </div>

      {/* Plan Price */}
      <div className="mb-7 flex items-baseline gap-1">

        <span className="text-xl font-semibold text-slate-300">
          ₹
        </span>

        <strong className="text-5xl font-extrabold tracking-tight text-white">
          {Number(price).toLocaleString("en-IN")}
        </strong>

        <span className="text-sm text-slate-400">
          /{duration}
        </span>

      </div>

      <div className="mb-7 h-px bg-slate-700" />

      {/* Features */}
      <div className="mb-8 flex-1">

        <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-300">
          Plan Features
        </h4>

        {features.length > 0 ? (
          <ul className="space-y-4">

            {features.map((feature, index) => {

              const isIncluded =
                typeof feature === "string"
                  ? true
                  : feature.included !== false;

              const featureName =
                typeof feature === "string"
                  ? feature
                  : feature.name;

              return (
                <li
                  key={index}
                  className="flex items-start gap-3"
                >

                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      isIncluded
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {isIncluded ? (
                      <Check size={13} strokeWidth={3} />
                    ) : (
                      <X size={13} strokeWidth={3} />
                    )}
                  </span>

                  <span
                    className={`text-sm leading-6 ${
                      isIncluded
                        ? "text-slate-300"
                        : "text-slate-500"
                    }`}
                  >
                    {featureName}
                  </span>

                </li>
              );
            })}

          </ul>
        ) : (
          <p className="text-sm text-slate-500">
            No features added yet.
          </p>
        )}

      </div>

      {/* Select Plan Button */}
      <button
        type="button"
        onClick={handleSelectPlan}
        className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-bold transition duration-300 ${
          isPopular
            ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-900/30 hover:from-blue-500 hover:to-purple-500"
            : "border border-slate-600 bg-slate-800 text-white hover:border-blue-500 hover:bg-slate-700"
        }`}
      >
        <Zap size={18} />
        {buttonText}
      </button>

    </div>
  );
}

export default PlanCard;
