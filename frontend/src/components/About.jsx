import { useState } from "react";

export default function About() {

  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 200);
  };

  return (
    <section id="about" className="min-h-[85vh] flex flex-col justify-center px-6 md:px-20 py-28">

      {/* TITLE */}
      <div className="text-center mb-16 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
          About <span className="text-indigo-400">Me</span>
        </h2>
        <p className="text-slate-300 mt-4 text-lg max-w-2xl mx-auto leading-relaxed">
          Full-stack MERN developer and B.Tech CSE Gold Medalist crafting scalable, user-centric web applications.
          Passionate about clean architecture, AI integration, and building impactful digital products.
        </p>
      </div>

      {/* MAIN CONTAINER */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

        {/* IMAGE */}
        <div 
          onClick={handleClick}
          className={`relative flex-shrink-0 cursor-pointer transition duration-300 
                      ${clicked ? "scale-95" : "hover:scale-105"}`}
        >

          {/* OUTER GLOW */}
          <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-xl"></div>

          {/* THINNER BORDER */}
          <div className="relative p-[2px] rounded-full bg-gradient-to-br from-indigo-400 via-sky-400 to-slate-600">
            <div className="bg-black rounded-full p-[2px]">
              <img
                src="/profile.png"
                alt="profile"
                className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-full"
              />
            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="max-w-xl w-full text-center md:text-left">

          {/* CARDS */}
          <div className="space-y-4">

            {[
              { icon: "🥇", text: "Gold Medalist (Hon'ble Defence Minister Rajnath Singh) — B.Tech CSE", style: "bg-amber-500/10 border-amber-400/40 hover:bg-amber-500/20 hover:border-amber-300 hover:shadow-[0_0_20px_rgba(251,191,36,0.2)]" },
              { icon: "🏆", text: "Student of the Year Award (2022–2026)", style: "bg-rose-500/10 border-rose-400/40 hover:bg-rose-500/20 hover:border-rose-300 hover:shadow-[0_0_20px_rgba(251,113,133,0.2)]" },
              { icon: "💼", text: "Frontend Engineer Intern at Vislona", style: "bg-cyan-500/10 border-cyan-400/40 hover:bg-cyan-500/20 hover:border-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]" },
              { icon: "🛰️", text: "ISRO IIRS, Dehradun — AI/ML for HydroInformatics", style: "bg-emerald-500/10 border-emerald-400/40 hover:bg-emerald-500/20 hover:border-emerald-300 hover:shadow-[0_0_20px_rgba(52,211,153,0.2)]" }
            ].map((item, i) => (
              <div 
                key={i}
                className={`${item.style} border backdrop-blur-sm rounded-xl p-4 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 group cursor-default`}
              >
                <div className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</div>
                <p className="font-semibold text-slate-100 group-hover:text-white transition-colors text-sm md:text-base">{item.text}</p>
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}