
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  MessageSquare,
  Plus,
  CreditCard,
  History,
  User,
  Settings,
  LogOut,
  Sparkles,
  X,
} from "lucide-react";

function Sidebar({ isOpen = true, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmed = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmed) return;

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("userId");

    if (onClose) onClose();

    navigate("/login", { replace: true });
  };

  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  const menuItems = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "New Chat",
      path: "/chat",
      icon: Plus,
    },
    {
      title: "Chat History",
      path: "/chat-history",
      icon: MessageSquare,
    },
    {
      title: "Pricing",
      path: "/pricing",
      icon: CreditCard,
    },
    {
      title: "Subscription",
      path: "/subscription",
      icon: Sparkles,
    },
    {
      title: "Payment History",
      path: "/payment-history",
      icon: History,
    },
    {
      title: "My Profile",
      path: "/profile",
      icon: User,
    },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-blue-500/15 text-blue-400 shadow-sm"
        : "text-slate-400 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && onClose && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-white/10 bg-slate-950 text-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >

        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
              <Sparkles size={23} />
            </div>

            <h2 className="text-lg font-bold">
              SmartAI <span className="text-blue-400">Hub</span>
            </h2>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Close sidebar"
            >
              <X size={21} />
            </button>
          )}
        </div>

        {/* New Chat Button */}
        <div className="px-5 py-5">
          <button
            type="button"
            onClick={() => {
              navigate("/chat");
              handleLinkClick();
            }}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/40"
          >
            <Plus size={19} />
            New Chat
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-4">

          <p className="mb-4 px-4 text-xs font-bold tracking-widest text-slate-500">
            MENU
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={handleLinkClick}
                className={linkClass}
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </NavLink>
            );
          })}

        </nav>

        {/* Sidebar Footer */}
        <div className="space-y-2 border-t border-white/10 px-4 py-5">

          <NavLink
            to="/profile"
            onClick={handleLinkClick}
            className={linkClass}
          >
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>

          <div className="pt-3 text-center text-xs text-slate-600">
            SmartAI Hub v1.0
          </div>

        </div>
      </aside>
    </>
  );
}

export default Sidebar;
