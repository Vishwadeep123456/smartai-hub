
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Save,
  LayoutDashboard,
  CreditCard,
  Receipt,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
} from "lucide-react";

function Profile() {
  const [user, setUser] = useState({
    name: localStorage.getItem("name") || "",
    email: localStorage.getItem("email") || "",
  });

  const [password, setPassword] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary local profile update
    localStorage.setItem("name", user.name);
    localStorage.setItem("email", user.email);

    alert("Profile information saved locally!");
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">

      <div className="mx-auto max-w-4xl">

        {/* Back Button */}
        <Link
          to="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-blue-400"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* Profile Header */}
        <div className="mb-10 flex flex-col items-center text-center">

          <div className="relative mb-5">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-4xl font-bold text-white shadow-xl shadow-blue-500/20">
              {user.name
                ? user.name.charAt(0).toUpperCase()
                : "U"}
            </div>

            <div className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-4 border-slate-950 bg-emerald-500">
              <ShieldCheck size={16} className="text-white" />
            </div>
          </div>

          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold tracking-widest text-blue-400">
            <Sparkles size={14} />
            MY ACCOUNT
          </span>

          <h1 className="text-3xl font-extrabold sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-2 text-slate-400">
            Manage your SmartAI Hub account information.
          </p>

        </div>

        {/* Profile Form */}
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">

          <div className="border-b border-slate-800 p-6 sm:p-8">
            <h2 className="text-xl font-bold">
              Personal Information
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Update your account details below.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 p-6 sm:p-8"
          >

            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="text"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3.5 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3.5 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                New Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3.5 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <p className="mt-2 text-xs text-slate-500">
                Password update is not connected yet.
              </p>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-3.5 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-0.5 hover:opacity-90"
            >
              <Save size={19} />
              Save Profile
            </button>

          </form>
        </div>

        {/* Account Links */}
        <div className="mt-8">

          <h2 className="mb-4 text-xl font-bold">
            Account Settings
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">

            <Link
              to="/dashboard"
              className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-blue-500 hover:bg-slate-800"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <LayoutDashboard size={23} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  Dashboard
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  View your account overview
                </p>
              </div>
            </Link>

            <Link
              to="/subscription"
              className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-purple-500 hover:bg-slate-800"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                <CreditCard size={23} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  My Subscription
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Manage your current plan
                </p>
              </div>
            </Link>

            <Link
              to="/payment-history"
              className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-emerald-500 hover:bg-slate-800 sm:col-span-2"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <Receipt size={23} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  Payment History
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  View your previous transactions
                </p>
              </div>
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Profile;
