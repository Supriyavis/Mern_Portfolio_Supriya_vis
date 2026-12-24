import { FaBriefcase, FaLaptopCode, FaChartLine } from "react-icons/fa";

const experiences = [
  {
    role: "Frontend Engineer Intern",
    org: "Vislona (Remote)",
    period: "Aug 2025 – Sep 2025",
    type: "1-Month Internship",
    icon: <FaLaptopCode className="text-white text-2xl" />,
    nodeBg: "bg-gradient-to-br from-amber-400 to-orange-500 shadow-[0_0_22px_rgba(251,191,36,0.5)]",
    borderAccent: "border-l-4 border-l-amber-400 border-slate-700/70 hover:border-amber-400/70 bg-gradient-to-r from-amber-500/10 via-slate-900/90 to-slate-900/90",
    badgeClass: "bg-amber-500/20 text-amber-200 border-amber-400/40",
    orgClass: "text-amber-300",
    points: [
      "Built responsive, cross-browser UIs using React.js, JavaScript, HTML5, and CSS3.",
      "Collaborated with design and backend teams to deliver clean, reusable frontend components.",
    ],
  },
  {
    role: "Data Science & AI Trainee",
    org: "Babu Banarasi Das University & Grastech",
    period: "Jun 24 – Jul 31, 2025",
    type: "Summer Training",
    icon: <FaBriefcase className="text-white text-2xl" />,
    nodeBg: "bg-gradient-to-br from-emerald-400 to-teal-600 shadow-[0_0_22px_rgba(52,211,153,0.5)]",
    borderAccent: "border-l-4 border-l-emerald-400 border-slate-700/70 hover:border-emerald-400/70 bg-gradient-to-r from-emerald-500/10 via-slate-900/90 to-slate-900/90",
    badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    orgClass: "text-emerald-300",
    points: [
      "Completed intensive summer training in Data Science & Artificial Intelligence.",
      "Built guided Python-based ML and data analysis projects on real-world datasets.",
    ],
  },
  {
    role: "Data Analytics Trainee",
    org: "Infosys Foundation & ICT Academy (BBDU)",
    period: "Aug 2025",
    type: "Employability Program",
    icon: <FaChartLine className="text-white text-2xl" />,
    nodeBg: "bg-gradient-to-br from-rose-400 to-pink-600 shadow-[0_0_22px_rgba(251,113,133,0.5)]",
    borderAccent: "border-l-4 border-l-rose-400 border-slate-700/70 hover:border-rose-400/70 bg-gradient-to-r from-rose-500/10 via-slate-900/90 to-slate-900/90",
    badgeClass: "bg-rose-500/20 text-rose-200 border-rose-400/40",
    orgClass: "text-rose-300",
    points: [
      "Trained in practical data analytics under the Infosys Foundation Finishing School.",
      "Used Python and Power BI to analyze datasets and build visual insights.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen flex flex-col justify-center px-6 md:px-16 py-28">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-5 tracking-tight text-white">
          My <span className="bg-gradient-to-r from-amber-300 to-rose-400 bg-clip-text text-transparent">Experience</span>
        </h2>
        <p className="text-center text-slate-300 text-lg mb-16 max-w-2xl mx-auto">
          Industry internship and specialized technical training timeline.
        </p>

        {/* VERTICAL TIMELINE */}
        <div className="relative pl-8 md:pl-14 border-l-2 border-slate-700/80 space-y-12">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* TIMELINE NODE ICON */}
              <div
                className={`absolute -left-[55px] md:-left-[79px] top-8 w-12 h-12 rounded-full flex items-center justify-center ring-4 ring-[#0B1120] transition-transform duration-300 group-hover:scale-110 ${exp.nodeBg}`}
              >
                {exp.icon}
              </div>

              {/* TIMELINE CONTENT ROW */}
              <div
                className={`rounded-r-2xl rounded-l-md border p-8 md:p-10 transition-all duration-300 group-hover:translate-x-2 ${exp.borderAccent}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">{exp.role}</h3>
                    <p className={`text-base md:text-lg font-semibold mt-1 ${exp.orgClass}`}>{exp.org}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 sm:text-right">
                    <span className={`text-xs md:text-sm font-semibold px-3.5 py-1.5 rounded-full border ${exp.badgeClass}`}>
                      {exp.type}
                    </span>
                    <span className="text-xs md:text-sm font-semibold text-slate-200 bg-slate-800 px-3.5 py-1.5 rounded-full border border-slate-700">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-slate-200 text-base leading-relaxed list-disc pl-5 mt-4">
                  {exp.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
