
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  MessageSquare,
  Zap,
  Crown,
  MessagesSquare,
  Bot,
  FileText,
  CreditCard,
  Settings,
  ArrowRight,
  Sparkles,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("User");

  const [stats, setStats] = useState({
    aiMessages: 0,
    remainingCredits: 10,
    currentPlan: "Free",
    chatSessions: 0,
  });

  useEffect(() => {
    const savedName = localStorage.getItem("name");

    if (savedName) {
      setUserName(savedName);
    }

    const savedStats = localStorage.getItem("dashboardStats");

    if (savedStats) {
      try {
        setStats((prev) => ({
          ...prev,
          ...JSON.parse(savedStats),
        }));
      } catch (error) {
        console.error("Dashboard Stats Error:", error);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("userId");

    navigate("/login", { replace: true });
  };

  const statCards = [
    {
      title: "AI Messages",
      value: stats.aiMessages,
      icon: MessageSquare,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "Remaining Credits",
      value: stats.remainingCredits,
      icon: Zap,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      title: "Current Plan",
      value: stats.currentPlan,
      icon: Crown,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      title: "Chat Sessions",
      value: stats.chatSessions,
      icon: MessagesSquare,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  const quickActions = [
    {
      title: "AI Assistant",
      description: "Chat with AI and get instant answers.",
      icon: Bot,
      link: "/chat",
      color: "from-blue-600 to-cyan-600",
    },
    {
      title: "Content Generator",
      description: "Create articles, posts and ideas.",
      icon: FileText,
      link: "/chat",
      color: "from-purple-600 to-pink-600",
    },
    {
      title: "My Subscription",
      description: "Manage your current membership.",
      icon: Crown,
      link: "/subscription",
      color: "from-amber-500 to-orange-600",
    },
    {
      title: "Payment History",
      description: "View your previous payments.",
      icon: CreditCard,
      link: "/payment-history",
      color: "from-emerald-600 to-teal-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* TOP HEADER */}
      <header className="border-b border-slate-800 bg-slate-900/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
              <Sparkles size={22} />
            </div>

            <span className="text-xl font-extrabold">
              SmartAI <span className="text-blue-400">Hub</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              className="hidden items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-800 sm:flex"
            >
              <Settings size={16} />
              Profile
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-red-500/30 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>

        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* WELCOME SECTION */}
        <section className="relative mb-10 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-950 via-indigo-950 to-purple-950 p-7 sm:p-10">

          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-bold tracking-wider text-blue-300">
              <Sparkles size={14} />
              YOUR AI WORKSPACE
            </span>

            <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Welcome back, {userName}! 👋
            </h1>

            <p className="mt-4 leading-7 text-slate-300">
              Your SmartAI Hub workspace is ready. Explore AI tools,
              create content and make your work smarter.
            </p>

            <Link
              to="/chat"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-indigo-950 transition hover:-translate-y-0.5 hover:bg-blue-100"
            >
              Start AI Chat
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-8 -top-10 text-[200px] opacity-[0.08]">
            ✨
          </div>

        </section>

        {/* STATS */}
        <section className="mb-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">
                Dashboard Overview
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Your account activity at a glance.
              </p>
            </div>

            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
              Account Active
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {statCards.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:-translate-y-1 hover:border-slate-600"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">
                      {item.title}
                    </span>

                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg} ${item.color}`}>
                      <Icon size={21} />
                    </div>
                  </div>

                  <h3 className="mt-5 text-3xl font-extrabold">
                    {item.value}
                  </h3>
                </div>
              );
            })}

          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              Explore SmartAI Hub
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Choose a tool and get started.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {quickActions.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  to={item.link}
                  className="group flex items-center gap-5 rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:-translate-y-1 hover:border-blue-500/50 hover:bg-slate-800"
                >
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} shadow-lg`}>
                    <Icon size={25} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <ArrowRight
                    size={20}
                    className="shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-blue-400"
                  />
                </Link>
              );
            })}

          </div>
        </section>

        {/* UPGRADE BANNER */}
        <section className="rounded-3xl border border-purple-500/20 bg-gradient-to-r from-purple-950 to-blue-950 p-7 sm:p-9">

          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">

            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-purple-300">
                <Crown size={20} />
                <span className="text-xs font-bold tracking-widest">
                  PREMIUM EXPERIENCE
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Unlock the Full Power of AI
              </h2>

              <p className="mt-3 leading-7 text-slate-300">
                Get more AI credits, advanced features and
                an enhanced productivity experience.
              </p>
            </div>

            <Link
              to="/pricing"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-purple-950 transition hover:-translate-y-0.5 hover:bg-purple-100"
            >
              Upgrade Plan
              <ArrowRight size={18} />
            </Link>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          <p>
            © 2026 SmartAI Hub. All rights reserved.
          </p>
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
