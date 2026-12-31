
import { Link } from "react-router-dom";
import {
  Sparkles,
  MessageSquare,
  Zap,
  ShieldCheck,
  ArrowRight,
  Bot,
  CheckCircle,
  Brain,
  Rocket,
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: MessageSquare,
      title: "Smart Conversations",
      description:
        "Get helpful answers and have natural conversations with AI.",
      color: "bg-purple-500/15 text-purple-400",
    },
    {
      icon: Zap,
      title: "Fast Responses",
      description:
        "Save valuable time with quick AI-powered responses.",
      color: "bg-orange-500/15 text-orange-400",
    },
    {
      icon: ShieldCheck,
      title: "Secure Experience",
      description:
        "Enjoy a clean and secure account-based experience.",
      color: "bg-emerald-500/15 text-emerald-400",
    },
  ];

  return (
    <div className="overflow-hidden bg-slate-950 text-white">

      {/* HERO SECTION */}
      <section className="relative px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8">

        {/* Background effects */}
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-purple-600/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          {/* HERO CONTENT */}
          <div>

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <Sparkles size={16} />
              Your Personal AI Assistant
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Meet Your New

              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                AI Superpower
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Experience smarter conversations, boost your productivity
              and get instant answers with SmartAI Hub.
            </p>

            {/* BUTTONS */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:opacity-90"
              >
                Get Started
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/pricing"
                className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-7 py-4 font-bold text-slate-200 transition hover:border-blue-500 hover:bg-slate-800"
              >
                Explore Plans
              </Link>

            </div>

            {/* TRUST MESSAGE */}
            <div className="mt-8 flex items-center gap-3 text-sm text-slate-400">
              <ShieldCheck size={19} className="text-emerald-400" />
              Simple, Smart and Secure AI Experience
            </div>

            {/* MINI BENEFITS */}
            <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle size={16} className="text-blue-400" />
                Easy to use
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle size={16} className="text-blue-400" />
                Smart AI tools
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle size={16} className="text-blue-400" />
                Free plan available
              </span>
            </div>

          </div>

          {/* AI CHAT PREVIEW */}
          <div className="relative mx-auto w-full max-w-lg">

            <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/30 to-purple-600/30 blur-[90px]" />

            <div className="relative rounded-3xl border border-slate-700 bg-slate-900 p-5 shadow-2xl shadow-blue-950/40 sm:p-7">

              {/* CARD HEADER */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-5">

                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600">
                    <Bot size={27} />
                  </div>

                  <div>
                    <h3 className="font-bold">
                      SmartAI Assistant
                    </h3>

                    <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Online Assistant
                    </span>
                  </div>
                </div>

                <Sparkles className="text-purple-400" size={22} />

              </div>

              {/* CHAT MESSAGES */}
              <div className="space-y-5 py-7">

                <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-slate-700 bg-slate-800 p-4 text-sm leading-6 text-slate-200">
                  Hello! 👋 How can I help you today?
                </div>

                <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-sm leading-6 text-white">
                  Help me improve my productivity.
                </div>

                <div className="max-w-[95%] rounded-2xl rounded-tl-sm border border-slate-700 bg-slate-800 p-4 text-sm leading-6 text-slate-200">
                  Absolutely! Let's create a smarter workflow together.

                  <Sparkles
                    size={15}
                    className="ml-1 inline text-purple-400"
                  />
                </div>

              </div>

              {/* INPUT PREVIEW */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3">
                <span className="text-sm text-slate-500">
                  Ask anything...
                </span>

                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
                  <ArrowRight size={18} />
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-slate-500">
                AI chat preview · Example conversation
              </p>

            </div>

            {/* FLOATING LABELS */}
            <div className="absolute -left-5 top-20 hidden items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 shadow-xl sm:flex">
              <Brain size={19} className="text-purple-400" />
              <span className="text-xs font-semibold">
                Smart AI
              </span>
            </div>

            <div className="absolute -right-5 bottom-20 hidden items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 shadow-xl sm:flex">
              <Rocket size={19} className="text-blue-400" />
              <span className="text-xs font-semibold">
                Boost Productivity
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="border-t border-slate-800 bg-slate-900/40 px-4 py-20 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <span className="text-sm font-bold tracking-widest text-blue-400">
              OUR FEATURES
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Everything You Need in One AI Platform
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              Powerful tools designed to make your daily work easier.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-800 bg-slate-900 p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/20"
                >
                  <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color}`}>
                    <Icon size={26} />
                  </div>

                  <h3 className="text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-400">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue-400 transition group-hover:gap-3">
                    Explore Features
                    <ArrowRight size={17} />
                  </div>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">

        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-950 via-indigo-950 to-purple-950 px-6 py-14 text-center sm:px-12">

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative z-10">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-blue-300">
              <Sparkles size={32} />
            </div>

            <h2 className="mt-7 text-3xl font-extrabold sm:text-4xl">
              Ready to Experience Smarter AI?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
              Start your journey with SmartAI Hub today.
              Create your account and explore your AI workspace.
            </p>

            <Link
              to="/register"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-indigo-950 transition hover:-translate-y-1 hover:bg-blue-100"
            >
              Create Free Account
              <ArrowRight size={19} />
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
