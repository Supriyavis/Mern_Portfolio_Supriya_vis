import { FaAward, FaMedal, FaCertificate, FaExternalLinkAlt, FaUsers } from "react-icons/fa";

const achievements = [
  {
    title: "Gold Medalist — B.Tech (CSE)",
    issuer: "Hon'ble Defence Minister Rajnath Singh",
    period: "Nov 2026",
    description: "Best Student in B.Tech Computer Science & Engineering.",
    icon: <FaMedal className="text-amber-300 text-3xl" />,
    cardStyle: "bg-gradient-to-br from-amber-500/15 via-slate-900/90 to-orange-500/10 border-amber-400/45 hover:border-amber-300 hover:shadow-[0_12px_32px_rgba(251,191,36,0.22)]",
    iconBox: "bg-amber-500/20 border-amber-400/40",
    badge: "Top Academic Honor",
    badgeClass: "bg-amber-500/20 text-amber-200 border-amber-400/40",
    issuerClass: "text-amber-300",
  },
  {
    title: "Student of the Year Award",
    issuer: "School of Engineering, Babu Banarasi Das University",
    period: "2022 – 2026",
    description: "Best Student across the School of Engineering for academics & leadership.",
    icon: <FaAward className="text-rose-300 text-3xl" />,
    cardStyle: "bg-gradient-to-br from-rose-500/15 via-slate-900/90 to-pink-500/10 border-rose-400/45 hover:border-rose-300 hover:shadow-[0_12px_32px_rgba(251,113,133,0.22)]",
    iconBox: "bg-rose-500/20 border-rose-400/40",
    badge: "Best Student",
    badgeClass: "bg-rose-500/20 text-rose-200 border-rose-400/40",
    issuerClass: "text-rose-300",
  },
  {
    title: "Coordinator — Android Club",
    issuer: "Babu Banarasi Das University",
    period: "2025",
    description: "Led student teams and organized technical workshops & coding events.",
    icon: <FaUsers className="text-emerald-300 text-3xl" />,
    cardStyle: "bg-gradient-to-br from-emerald-500/15 via-slate-900/90 to-teal-500/10 border-emerald-400/45 hover:border-emerald-300 hover:shadow-[0_12px_32px_rgba(52,211,153,0.22)]",
    iconBox: "bg-emerald-500/20 border-emerald-400/40",
    badge: "Leadership",
    badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    issuerClass: "text-emerald-300",
  },
];

const certifications = [
  {
    title: "Gold Medalist Certificate — B.Tech CSE",
    issuer: "Hon'ble Defence Minister Rajnath Singh",
    date: "Nov 2026",
    badge: "Gold",
    style: "bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-amber-400/50 hover:border-amber-300 hover:shadow-[0_10px_28px_rgba(251,191,36,0.22)]",
    issuerClass: "text-amber-300",
    badgeClass: "bg-amber-500/20 text-amber-200 border-amber-400/40",
  },
  {
    title: "Student of the Year Certificate",
    issuer: "School of Engineering, BBDU",
    date: "2022 – 2026",
    badge: "Honor",
    style: "bg-gradient-to-br from-rose-500/20 to-pink-500/10 border-rose-400/50 hover:border-rose-300 hover:shadow-[0_10px_28px_rgba(251,113,133,0.22)]",
    issuerClass: "text-rose-300",
    badgeClass: "bg-rose-500/20 text-rose-200 border-rose-400/40",
  },
  {
    title: "AI/ML for HydroInformatics",
    issuer: "ISRO IIRS, Dehradun",
    date: "Oct 2026",
    badge: "ISRO",
    style: "bg-gradient-to-br from-orange-500/15 to-amber-500/10 border-orange-400/45 hover:border-orange-300 hover:shadow-[0_10px_28px_rgba(251,146,60,0.2)]",
    issuerClass: "text-orange-300",
    badgeClass: "bg-orange-500/20 text-orange-200 border-orange-400/40",
  },
  {
    title: "Data Science & AI Trainee",
    issuer: "BBD University & Grastech",
    date: "Jun – Jul 2025",
    badge: "Training",
    style: "bg-gradient-to-br from-emerald-500/15 to-teal-500/10 border-emerald-400/45 hover:border-emerald-300 hover:shadow-[0_10px_28px_rgba(52,211,153,0.2)]",
    issuerClass: "text-emerald-300",
    badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
  },
  {
    title: "Data Analytics",
    issuer: "Infosys Foundation & ICT Academy",
    date: "Aug 2025",
    badge: "Analytics",
    style: "bg-gradient-to-br from-violet-500/15 to-purple-500/10 border-violet-400/45 hover:border-violet-300 hover:shadow-[0_10px_28px_rgba(167,139,250,0.2)]",
    issuerClass: "text-violet-300",
    badgeClass: "bg-violet-500/20 text-violet-200 border-violet-400/40",
  },
  {
    title: "Java Programming Language",
    issuer: "Coding Ninjas",
    date: "Aug – Oct 2023",
    badge: "Java",
    style: "bg-gradient-to-br from-pink-500/15 to-rose-500/10 border-pink-400/45 hover:border-pink-300 hover:shadow-[0_10px_28px_rgba(244,114,182,0.2)]",
    issuerClass: "text-pink-300",
    badgeClass: "bg-pink-500/20 text-pink-200 border-pink-400/40",
  },
  {
    title: "5-Star Golden Badge in Java",
    issuer: "HackerRank",
    date: "Verified",
    badge: "5-Star",
    style: "bg-gradient-to-br from-yellow-500/15 to-amber-500/10 border-yellow-400/45 hover:border-yellow-300 hover:shadow-[0_10px_28px_rgba(250,204,21,0.2)]",
    issuerClass: "text-yellow-300",
    badgeClass: "bg-yellow-500/20 text-yellow-200 border-yellow-400/40",
  },
  {
    title: "Frontend Engineer Intern",
    issuer: "Vislona (Remote)",
    date: "Aug – Sep 2025",
    badge: "Internship",
    style: "bg-gradient-to-br from-cyan-500/15 to-sky-500/10 border-cyan-400/45 hover:border-cyan-300 hover:shadow-[0_10px_28px_rgba(34,211,238,0.2)]",
    issuerClass: "text-cyan-300",
    badgeClass: "bg-cyan-500/20 text-cyan-200 border-cyan-400/40",
  },
];

export default function Achievements() {
  return (
    <>
      {/* HONORS & ACHIEVEMENTS SECTION */}
      <section id="achievements" className="min-h-screen flex flex-col justify-center px-6 md:px-16 py-28">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-5 tracking-tight text-white">
            Honors &amp; <span className="text-amber-300">Achievements</span>
          </h2>

          <p className="text-center text-slate-300 text-lg mb-16 max-w-2xl mx-auto">
            Academic honors and leadership milestones.
          </p>

          <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
            {achievements.map((item, idx) => (
              <div
                key={idx}
                className={`group rounded-2xl border backdrop-blur-xl p-9 md:p-10 min-h-[300px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${item.cardStyle}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 rounded-xl border ${item.iconBox}`}>
                      {item.icon}
                    </div>
                    <span className={`text-xs font-semibold px-3.5 py-1.5 rounded-md border ${item.badgeClass}`}>
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-2">
                    {item.title}
                  </h4>
                  <p className={`text-base font-medium mb-4 ${item.issuerClass}`}>
                    {item.issuer}
                  </p>
                  <p className="text-slate-200 text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-sm text-slate-300">
                  <span>{item.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS SECTION — 4x2 SQUARISH BALANCED CARDS */}
      <section id="certifications" className="min-h-screen flex flex-col justify-center px-6 md:px-16 py-28">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-5 tracking-tight text-white">
            My <span className="text-rose-400">Certifications</span>
          </h2>

          <p className="text-center text-slate-300 text-lg mb-16 max-w-2xl mx-auto">
            Verified credentials, awards, and technical certifications.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className={`group rounded-2xl border p-7 min-h-[215px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${cert.style}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <FaCertificate className={`text-2xl ${cert.issuerClass}`} />
                    {cert.badge && (
                      <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${cert.badgeClass}`}>
                        {cert.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-white leading-snug mb-2">
                    {cert.title}
                  </h4>
                  <p className={`text-sm font-medium ${cert.issuerClass}`}>
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span>{cert.date}</span>
                  <FaExternalLinkAlt className="text-slate-400 group-hover:text-white transition-colors opacity-0 group-hover:opacity-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
