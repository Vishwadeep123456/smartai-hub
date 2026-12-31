
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");
    e.target.reset();
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16 text-white sm:px-6 lg:px-8">

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mb-12 text-center">

          <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-bold tracking-widest text-blue-400">
            GET IN TOUCH
          </span>

          <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl">
            Contact <span className="text-blue-400">Us</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            Have questions about SmartAI Hub?
            We are here to help you.
          </p>

        </div>

        {/* CONTACT CONTAINER */}
        <div className="grid overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/20 lg:grid-cols-2">

          {/* LEFT CONTACT INFO */}
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-indigo-950 to-purple-950 p-7 sm:p-10">

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative z-10">

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                <MessageCircle size={28} className="text-blue-300" />
              </div>

              <h2 className="text-3xl font-extrabold">
                Let's Talk
              </h2>

              <p className="mt-4 max-w-md leading-7 text-slate-300">
                Need help with your account, subscription
                or AI features? Send us a message.
              </p>

              {/* EMAIL */}
              <div className="mt-10 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                  <Mail size={22} />
                </div>

                <div className="min-w-0">
                  <h4 className="font-bold">Email</h4>
                  <p className="mt-1 break-all text-sm text-slate-300">
                    vishwadeepdubey432@gmail.com
                  </p>
                </div>
              </div>

              {/* PHONE */}
              <div className="mt-7 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                  <Phone size={22} />
                </div>

                <div>
                  <h4 className="font-bold">Phone</h4>
                  <p className="mt-1 text-sm text-slate-300">
                    7392977747
                  </p>
                </div>
              </div>

              {/* LOCATION */}
              <div className="mt-7 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                  <MapPin size={22} />
                </div>

                <div>
                  <h4 className="font-bold">Location</h4>
                  <p className="mt-1 text-sm text-slate-300">
                    India
                  </p>
                </div>
              </div>

              <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm leading-7 text-slate-300">
                  We appreciate your feedback and are always
                  working to improve your SmartAI Hub experience.
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT CONTACT FORM */}
          <div className="p-7 sm:p-10">

            <div className="mb-8">
              <h2 className="text-2xl font-extrabold">
                Send Us a Message
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Fill out the form below and get in touch with us.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label
                  htmlFor="contact-name"
                  className="text-sm font-semibold text-slate-300"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="text-sm font-semibold text-slate-300"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  placeholder="Enter your email"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="text-sm font-semibold text-slate-300"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Enter subject"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="text-sm font-semibold text-slate-300"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  placeholder="Write your message..."
                  rows="5"
                  className={`${inputClass} resize-y`}
                  required
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-0.5 hover:opacity-90"
              >
                <Send size={18} />
                Send Message
              </button>

            </form>
          </div>

        </div>

        {/* BACK BUTTON */}
        <div className="mt-8 text-center">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
          >
            ← Back to Dashboard
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Contact;
