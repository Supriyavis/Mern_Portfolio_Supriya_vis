import { FaMapMarkerAlt } from "react-icons/fa";
import { HiAcademicCap } from "react-icons/hi";

const educationList = [
  {
    school: "Babu Banarasi Das University",
    degree: "B.Tech in Computer Science & Engineering",
    score: "GPA: 9.54 | 91.59%",
    period: "Jul 2022 — Jun 2026",
    location: "Lucknow, India",
    badges: [
      { text: "Gold Medalist (Hon'ble Defence Minister Rajnath Singh)", cls: "bg-amber-500/15 text-amber-200 border-amber-400/40" },
      { text: "Student of the Year", cls: "bg-rose-500/15 text-rose-200 border-rose-400/40" },
    ],
    accent: "border-l-amber-400",
    scoreColor: "text-amber-300",
  },
  {
    school: "S.S. DJ School",
    degree: "Class XII (Senior Secondary)",
    score: "Percentage: 84%",
    period: "2021 — 2022",
    location: "India",
    badges: [],
    accent: "border-l-emerald-400",
    scoreColor: "text-emerald-300",
  },
  {
    school: "Sarvodya Inter College",
    degree: "Class X (UP Board)",
    score: "Percentage: 84%",
    period: "2020",
    location: "India",
    badges: [],
    accent: "border-l-rose-400",
    scoreColor: "text-rose-300",
  },
];

export default function Education() {
  return (
    <section id="education" className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-28">
      <div className="max-w-6xl mx-auto w-full">
        {/* HEADING */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-5 tracking-tight text-white">
          My <span className="text-emerald-400">Education</span>
        </h2>

        <p className="text-center text-slate-300 text-lg mb-16 max-w-2xl mx-auto">
          Academic milestones and qualifications.
        </p>

        {/* TALLER EDITORIAL ROWS */}
        <div className="divide-y divide-slate-800/90 border-y border-slate-800/90">
          {educationList.map((edu, idx) => (
            <div
              key={idx}
              className={`group py-12 md:py-14 pl-7 border-l-4 ${edu.accent} flex flex-col md:flex-row md:items-center justify-between gap-8 hover:bg-slate-900/50 transition-colors duration-200 pr-6`}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3.5">
                  <HiAcademicCap className={`text-3xl ${edu.scoreColor}`} />
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{edu.school}</h3>
                </div>
                <p className="text-slate-200 font-medium text-lg md:text-xl">
                  {edu.degree} &mdash; <span className={`font-bold ${edu.scoreColor}`}>{edu.score}</span>
                </p>

                {edu.badges.length > 0 && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {edu.badges.map((b, i) => (
                      <span key={i} className={`px-3.5 py-1.5 rounded-md text-xs md:text-sm font-semibold border ${b.cls}`}>
                        {b.text}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="md:text-right flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
                <span className="text-sm md:text-base font-semibold text-slate-100 bg-slate-800/90 border border-slate-700 px-5 py-2 rounded-full">
                  {edu.period}
                </span>
                <div className="flex items-center gap-2 text-slate-300 text-sm md:text-base">
                  <FaMapMarkerAlt className={edu.scoreColor} />
                  <span>{edu.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
