import { useState, useEffect } from "react";
import { HiMenu, HiX, HiHome, HiUser, HiAcademicCap, HiCode, HiBriefcase, HiMail, HiBadgeCheck } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#", icon: <HiHome className="text-sky-400" />, hover: "hover:bg-sky-500/20 hover:border-sky-400/50 hover:shadow-[0_0_18px_rgba(56,189,248,0.3)]" },
    { name: "About", href: "#about", icon: <HiUser className="text-emerald-400" />, hover: "hover:bg-emerald-500/20 hover:border-emerald-400/50 hover:shadow-[0_0_18px_rgba(52,211,153,0.3)]" },
    { name: "Experience", href: "#experience", icon: <HiBriefcase className="text-cyan-400" />, hover: "hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:shadow-[0_0_18px_rgba(34,211,238,0.3)]" },
    { name: "Education", href: "#education", icon: <HiAcademicCap className="text-amber-400" />, hover: "hover:bg-amber-500/20 hover:border-amber-400/50 hover:shadow-[0_0_18px_rgba(251,191,36,0.3)]" },
    { name: "Achievements", href: "#achievements", icon: <HiBadgeCheck className="text-rose-400" />, hover: "hover:bg-rose-500/20 hover:border-rose-400/50 hover:shadow-[0_0_18px_rgba(251,113,133,0.3)]" },
    { name: "Skills", href: "#skills", icon: <HiCode className="text-violet-400" />, hover: "hover:bg-violet-500/20 hover:border-violet-400/50 hover:shadow-[0_0_18px_rgba(167,139,250,0.3)]" },
    { name: "Projects", href: "#projects", icon: <HiBriefcase className="text-teal-400" />, hover: "hover:bg-teal-500/20 hover:border-teal-400/50 hover:shadow-[0_0_18px_rgba(45,212,191,0.3)]" },
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-300 ${
      scrolled
      ? "bg-[#0B1120]/95 backdrop-blur-md py-3.5 shadow-2xl border-b border-slate-800"
      : "bg-transparent py-5"
    }`}>
      <div className="w-full px-6 md:px-14 flex justify-between items-center">

        {/* LOGO */}
        <a href="#" className="relative group flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-lg bg-indigo-600/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300 font-bold text-lg group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
            S
          </span>
          <h1 className="font-cursive text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-indigo-200 to-sky-300 bg-clip-text text-transparent transition-all duration-300 group-hover:brightness-125">
            Supriya
          </h1>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
        </a>

        {/* DESKTOP NAV */}
        <ul className="hidden lg:flex items-center gap-1.5 xl:gap-3">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`flex items-center gap-2 px-3 xl:px-4 py-2.5 rounded-xl text-base xl:text-lg font-bold text-slate-100 hover:text-white border border-transparent transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${link.hover}`}
              >
                <span className="text-xl xl:text-2xl">{link.icon}</span>
                {link.name}
              </a>
            </li>
          ))}
          <li className="ml-1 xl:ml-2">
            <a
              href="#contact"
              className="flex items-center gap-2 px-5 xl:px-7 py-2.5 xl:py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-bold text-base xl:text-lg transition-all duration-200 shadow-lg shadow-indigo-600/25 hover:scale-105 active:scale-95 whitespace-nowrap"
            >
              <HiMail className="text-xl xl:text-2xl" />
              Contact
            </a>
          </li>
        </ul>

        {/* MOBILE TOGGLE */}
        <button
          aria-label="Toggle navigation menu"
          className="lg:hidden text-3xl text-slate-200 focus:outline-none transition-colors hover:text-indigo-400"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div className={`lg:hidden absolute top-full left-0 w-full bg-[#0B1120]/98 backdrop-blur-xl border-b border-slate-800 transition-all duration-300 ${
        isOpen ? "max-h-[calc(100vh-4.5rem)] opacity-100 py-4 overflow-y-auto shadow-2xl" : "max-h-0 opacity-0 py-0 overflow-hidden"
      }`}>
        <ul className="flex flex-col gap-2 px-5">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="flex items-center gap-3.5 text-slate-200 hover:text-white hover:bg-indigo-500/15 px-3.5 py-2.5 rounded-xl border border-slate-800/80 text-base font-semibold transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <span className="p-2 bg-slate-800 rounded-lg text-lg">{link.icon}</span>
                {link.name}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              className="flex items-center justify-center gap-2.5 w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-bold text-base"
              onClick={() => setIsOpen(false)}
            >
              <HiMail className="text-xl" />
              Get in Touch
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
