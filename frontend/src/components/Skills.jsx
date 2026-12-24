import { useState } from "react";
import {
  FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaGitAlt, FaJava, FaPython, FaBrain, FaMicrochip
} from "react-icons/fa";
import {
  SiJavascript, SiExpress, SiPostman,
  SiGithub, SiTensorflow, SiPandas, SiC
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const allSkills = [
  { name: "React", category: "Frontend", icon: <FaReact className="text-cyan-400" />, style: "border-cyan-400/40 bg-cyan-500/10 hover:bg-cyan-500/20" },
  { name: "JavaScript", category: "Frontend", icon: <SiJavascript className="text-yellow-400" />, style: "border-yellow-400/40 bg-yellow-500/10 hover:bg-yellow-500/20" },
  { name: "HTML5", category: "Frontend", icon: <FaHtml5 className="text-orange-500" />, style: "border-orange-400/40 bg-orange-500/10 hover:bg-orange-500/20" },
  { name: "CSS3", category: "Frontend", icon: <FaCss3Alt className="text-sky-400" />, style: "border-sky-400/40 bg-sky-500/10 hover:bg-sky-500/20" },

  { name: "Node.js", category: "Backend", icon: <FaNodeJs className="text-emerald-400" />, style: "border-emerald-400/40 bg-emerald-500/10 hover:bg-emerald-500/20" },
  { name: "Express.js", category: "Backend", icon: <SiExpress className="text-slate-200" />, style: "border-emerald-400/40 bg-emerald-500/10 hover:bg-emerald-500/20" },
  { name: "REST API", category: "Backend", icon: <FaNodeJs className="text-teal-300" />, style: "border-teal-400/40 bg-teal-500/10 hover:bg-teal-500/20" },
  { name: "API Integration", category: "Backend", icon: <FaNodeJs className="text-lime-300" />, style: "border-lime-400/40 bg-lime-500/10 hover:bg-lime-500/20" },

  { name: "SQL", category: "Database", icon: <span>🗄️</span>, style: "border-amber-400/40 bg-amber-500/10 hover:bg-amber-500/20" },
  { name: "MongoDB", category: "Database", icon: <span className="text-emerald-400">🍃</span>, style: "border-emerald-400/40 bg-emerald-500/10 hover:bg-emerald-500/20" },

  { name: "Python", category: "Languages", icon: <FaPython className="text-amber-300" />, style: "border-amber-400/40 bg-amber-500/10 hover:bg-amber-500/20" },
  { name: "Java", category: "Languages", icon: <FaJava className="text-rose-400" />, style: "border-rose-400/40 bg-rose-500/10 hover:bg-rose-500/20" },
  { name: "C", category: "Languages", icon: <SiC className="text-violet-300" />, style: "border-violet-400/40 bg-violet-500/10 hover:bg-violet-500/20" },

  { name: "Data Science", category: "AI & ML", icon: <FaBrain className="text-fuchsia-400" />, style: "border-fuchsia-400/40 bg-fuchsia-500/10 hover:bg-fuchsia-500/20" },
  { name: "Machine Learning", category: "AI & ML", icon: <FaMicrochip className="text-pink-400" />, style: "border-pink-400/40 bg-pink-500/10 hover:bg-pink-500/20" },
  { name: "TensorFlow", category: "AI & ML", icon: <SiTensorflow className="text-orange-400" />, style: "border-orange-400/40 bg-orange-500/10 hover:bg-orange-500/20" },
  { name: "Pandas", category: "AI & ML", icon: <SiPandas className="text-violet-300" />, style: "border-violet-400/40 bg-violet-500/10 hover:bg-violet-500/20" },

  { name: "Git", category: "Tools", icon: <FaGitAlt className="text-orange-500" />, style: "border-orange-400/40 bg-orange-500/10 hover:bg-orange-500/20" },
  { name: "GitHub", category: "Tools", icon: <SiGithub className="text-white" />, style: "border-slate-400/40 bg-slate-500/15 hover:bg-slate-500/25" },
  { name: "Postman", category: "Tools", icon: <SiPostman className="text-orange-400" />, style: "border-amber-400/40 bg-amber-500/10 hover:bg-amber-500/20" },
  { name: "VS Code", category: "Tools", icon: <VscVscode className="text-sky-400" />, style: "border-sky-400/40 bg-sky-500/10 hover:bg-sky-500/20" },
];

const categories = ["All", "Frontend", "Backend", "Database", "Languages", "AI & ML", "Tools"];

export default function Skills() {
  const [active, setActive] = useState("All");

  const visibleSkills =
    active === "All" ? allSkills : allSkills.filter((s) => s.category === active);

  return (
    <section id="skills" className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-28">
      <div className="max-w-5xl mx-auto w-full">
        {/* HEADING */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-5 tracking-tight text-white">
          My <span className="text-violet-400">Skills</span>
        </h2>

        <p className="text-center text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
          Filter by domain to explore the technologies and tools I build with.
        </p>

        {/* INTERACTIVE CATEGORY TABS */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2.5 rounded-full text-sm md:text-base font-semibold transition-all duration-200 border ${
                active === cat
                  ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white border-transparent shadow-[0_0_20px_rgba(167,139,250,0.4)] scale-105"
                  : "bg-slate-900/80 text-slate-300 border-slate-700 hover:border-violet-400/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FLOATING SKILL PILL CLOUD (NO REPETITIVE BOXES) */}
        <div className="flex flex-wrap justify-center gap-5 md:gap-6">
          {visibleSkills.map((item) => (
            <div
              key={item.name}
              className={`px-6 py-4 rounded-2xl border backdrop-blur-sm flex items-center gap-3.5 transition-all duration-300 hover:-translate-y-1.5 hover:scale-105 cursor-default ${item.style}`}
            >
              <span className="text-2xl md:text-3xl">{item.icon}</span>
              <div>
                <div className="text-white font-bold text-base md:text-lg leading-tight">{item.name}</div>
                <div className="text-xs text-slate-400">{item.category}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
