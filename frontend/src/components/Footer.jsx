
import { Link } from "react-router-dom";
import { Sparkles, Mail, Phone, ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-slate-300">

      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          {/* Brand */}
          <div>
            <Link to="/" className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                <Sparkles size={22} />
              </span>

              <span className="text-2xl font-bold text-white">
                SmartAI <span className="text-blue-400">Hub</span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-slate-400">
              Your Personal AI Assistant. Make your daily work smarter,
              faster and easier with AI-powered tools.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <Link to="/" className="transition hover:text-blue-400">
                Home
              </Link>

              <Link to="/pricing" className="transition hover:text-blue-400">
                Pricing
              </Link>

              <Link to="/contact" className="transition hover:text-blue-400">
                Contact Us
              </Link>

              <Link to="/register" className="transition hover:text-blue-400">
                Get Started
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Contact Us
            </h3>

            <div className="flex flex-col gap-4 text-sm">

              <a
                href="mailto:vishwadeepdubey432@gmail.com"
                className="flex items-center gap-3 transition hover:text-blue-400"
              >
                <Mail size={18} className="text-blue-400" />
                <span className="break-all">
                  vishwadeepdubey432@gmail.com
                </span>
              </a>

              <a
                href="tel:7393977747"
                className="flex items-center gap-3 transition hover:text-blue-400"
              >
                <Phone size={18} className="text-blue-400" />
                7393977747
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row">

          <p className="text-sm text-slate-500">
            © 2026 SmartAI Hub. All Rights Reserved.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm transition hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
          >
            Back to Top
            <ArrowUp size={16} />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
