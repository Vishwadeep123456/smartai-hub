
import { useNavigate } from "react-router-dom";

function Pricing() {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Free",
      price: 0,
      duration: "Forever",
      description: "Start exploring AI features.",
      features: [
        "10 AI messages per day",
        "Basic AI Assistant",
        "Chat History",
        "Standard Support",
      ],
      button: "Current Free Plan",
      popular: false,
    },
    {
      name: "Pro",
      price: 499,
      duration: "Per Month",
      description: "For regular AI users.",
      features: [
        "500 AI messages per month",
        "Advanced AI Assistant",
        "Unlimited Chat History",
        "Priority Support",
        "Faster Responses",
      ],
      button: "Choose Pro",
      popular: true,
    },
    {
      name: "Premium",
      price: 999,
      duration: "Per Month",
      description: "For professionals and businesses.",
      features: [
        "Unlimited AI messages*",
        "Premium AI Assistant",
        "Unlimited Chat History",
        "Priority Support",
        "Advanced Features",
        "Early Access to New Tools",
      ],
      button: "Choose Premium",
      popular: false,
    },
  ];

  const handleChoosePlan = (plan) => {
    if (plan.price === 0) {
      navigate("/register");
      return;
    }

    navigate("/checkout", {
      state: {
        planName: plan.name,
        amount: plan.price,
        duration: plan.duration,
      },
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16 text-white sm:px-6 lg:px-8">

      {/* Header */}
      <div className="mx-auto mb-14 max-w-3xl text-center">

        <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm font-semibold tracking-widest text-blue-400">
          SIMPLE PRICING
        </span>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Choose Your{" "}
          <span className="text-blue-500">AI Plan</span>
        </h1>

        <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">
          Get the right AI power for your personal and professional needs.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-3xl border p-8 transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
              plan.popular
                ? "border-blue-500 bg-blue-950/40 shadow-xl shadow-blue-900/20"
                : "border-slate-800 bg-slate-900"
            }`}
          >

            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold tracking-wider text-white shadow-lg">
                MOST POPULAR
              </div>
            )}

            <h2 className="text-2xl font-bold">
              {plan.name}
            </h2>

            <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
              {plan.description}
            </p>

            <div className="my-7">
              <span className="text-5xl font-extrabold tracking-tight">
                ₹{plan.price}
              </span>

              <span className="ml-2 text-sm text-slate-400">
                / {plan.duration}
              </span>
            </div>

            <div className="mb-7 h-px bg-slate-800" />

            <ul className="mb-9 flex-1 space-y-4">
              {plan.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm text-slate-300"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500/15 text-xs font-bold text-green-400">
                    ✓
                  </span>

                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleChoosePlan(plan)}
              className={`w-full rounded-xl px-6 py-4 font-bold transition duration-300 ${
                plan.popular
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30 hover:bg-blue-500"
                  : "bg-slate-800 text-white hover:bg-slate-700"
              }`}
            >
              {plan.button}
            </button>

          </div>
        ))}

      </div>

      <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-6 text-slate-500">
        * Unlimited usage is subject to fair-use limits and actual plan
        configuration. Confirm prices and limits with your backend before
        accepting payments.
      </p>

    </div>
  );
}

export default Pricing;
