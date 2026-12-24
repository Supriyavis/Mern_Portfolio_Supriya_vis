import { useState } from "react";
import { FaGithub, FaLinkedin, FaTelegram, FaUser, FaEnvelope, FaCommentAlt, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: "error", text: "Please fill in all fields before sending." });
      return;
    }

    setSending(true);
    const apiBase = import.meta.env.VITE_API_URL || "";

    try {
      const res = await fetch(`${apiBase}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({ type: "success", text: "Message sent successfully! Thank you for reaching out." });
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus({ type: "error", text: data.message || "Error sending message." });
      }

    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        text: "Cannot reach backend server. Make sure the backend is running on port 5000."
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="min-h-[85vh] flex flex-col justify-center px-6 md:px-20 py-28">

      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center tracking-tight text-white">
        Contact <span className="text-indigo-400">Me</span>
      </h2>
      <p className="text-center text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
        Have a project in mind or want to collaborate? Let's talk and build something amazing together.
      </p>
      {/* ✅ IMPORTANT FIX */}
      <div className="grid md:grid-cols-2 gap-10 items-stretch">

        {/* LEFT FORM */}
        <div className="rounded-2xl border border-indigo-400/40 bg-gradient-to-br from-indigo-500/15 via-slate-900/95 to-fuchsia-500/10 hover:border-indigo-300/60 shadow-[0_12px_35px_rgba(99,102,241,0.12)] transition-all duration-300">
          
          {/* ✅ h-full added */}
          <form onSubmit={handleSubmit} className="p-8 rounded-2xl h-full flex flex-col justify-between">
            
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-white">Send a Message</h3>
                <p className="text-slate-300 text-sm mt-1">I&apos;ll get back to you as soon as possible.</p>
              </div>

              <div className="relative group/input transition-all duration-300 focus-within:-translate-y-1">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400/80 group-focus-within/input:text-cyan-300 transition-colors" />
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/70 border border-cyan-400/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-300 focus:bg-slate-800 transition-all placeholder:text-slate-400 text-white"
                />
              </div>

              <div className="relative group/input transition-all duration-300 focus-within:-translate-y-1">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/80 group-focus-within/input:text-emerald-300 transition-colors" />
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/70 border border-emerald-400/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-300 focus:bg-slate-800 transition-all placeholder:text-slate-400 text-white"
                />
              </div>

              <div className="relative group/input transition-all duration-300 focus-within:-translate-y-1">
                <FaCommentAlt className="absolute left-4 top-4 text-amber-400/80 group-focus-within/input:text-amber-300 transition-colors" />
                <textarea
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message here..."
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/70 border border-amber-400/30 rounded-xl h-40 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-300 focus:bg-slate-800 transition-all placeholder:text-slate-400 text-white resize-none"
                ></textarea>
              </div>
            </div>

            {status.text && (
              <div
                className={`mt-4 px-4 py-3 rounded-xl text-sm font-medium border ${
                  status.type === "success"
                    ? "bg-emerald-500/15 text-emerald-200 border-emerald-400/40"
                    : "bg-rose-500/15 text-rose-200 border-rose-400/40"
                }`}
              >
                {status.text}
              </div>
            )}

            <button 
              type="submit" 
              disabled={sending}
              className="w-full py-3.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 hover:from-indigo-400 hover:via-violet-400 hover:to-fuchsia-400 rounded-xl font-bold text-base text-white transition-all duration-300 shadow-[0_8px_25px_rgba(99,102,241,0.35)] hover:shadow-[0_10px_30px_rgba(217,70,239,0.45)] hover:scale-[1.01] active:scale-95 mt-6 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? "Sending..." : "Send Message"}
            </button>

          </form>

        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">

          {/* EMAIL */}
          <div className="rounded-xl border border-cyan-400/40 bg-gradient-to-r from-cyan-500/15 to-slate-900/90 hover:border-cyan-300 hover:-translate-y-1 transition-all duration-300 p-5">
            <h3 className="text-base font-semibold text-cyan-300">Email</h3>
            <p className="text-slate-200 text-sm mt-1">supriyavishwakarma974@email.com</p>
          </div>

          {/* LOCATION */}
          <div className="rounded-xl border border-emerald-400/40 bg-gradient-to-r from-emerald-500/15 to-slate-900/90 hover:border-emerald-300 hover:-translate-y-1 transition-all duration-300 p-5">
            <h3 className="text-base font-semibold text-emerald-300">Location</h3>
            <p className="text-slate-200 text-sm mt-1">India</p>
          </div>

          {/* PHONE */}
          <div className="rounded-xl border border-amber-400/40 bg-gradient-to-r from-amber-500/15 to-slate-900/90 hover:border-amber-300 hover:-translate-y-1 transition-all duration-300 p-5">
            <h3 className="text-base font-semibold text-amber-300">Phone</h3>
            <p className="text-slate-200 text-sm mt-1">+919026559766</p>
          </div>

          {/* FOLLOW ME */}
          <div className="rounded-xl border border-rose-400/40 bg-gradient-to-r from-rose-500/15 to-slate-900/90 p-6">
            <h3 className="text-lg font-bold mb-4 text-rose-300">Follow Me</h3>

              <div className="grid grid-cols-1 gap-4">
                {[
                  { name: "GitHub", icon: <FaGithub />, link: "https://github.com/Supriyavis", color: "group-hover:text-white" },
                  { name: "LinkedIn", icon: <FaLinkedin />, link: "https://www.linkedin.com/in/supriya-vishwakarma-937b8b288", color: "group-hover:text-blue-400" },
                  { name: "LeetCode", icon: <SiLeetcode />, link: "https://leetcode.com/u/cCWwZAv3bJ/", color: "group-hover:text-orange-400" },
                  { name: "Telegram", icon: <FaTelegram />, link: "https://t.me/supriya_dev", color: "group-hover:text-sky-400" }
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3.5 bg-white/5 border border-white/10 rounded-xl transition-all duration-300 hover:bg-white/10 hover:translate-x-2 group/social"
                  >
                    <span className={`text-2xl text-gray-500 transition-colors ${social.color}`}>{social.icon}</span>
                    <span className="font-semibold text-gray-400 group-hover/social:text-white transition-colors">{social.name}</span>
                  </a>
                ))}
              </div>
          </div>

        </div>
      </div>
    </section>
  );
}