export default function Projects() {

  const projects = [
    {
      title: "Smart AI Autofill",
      desc: "AI Chrome extension for autofilling forms",
      img: "./Smart_Ai_Autofill.png",
      live: "https://your-live-link.com",
      github: "https://github.com/Supriyavis/Smart-AI-Autofill",
      cardStyle: "bg-gradient-to-b from-cyan-500/15 via-slate-900/95 to-slate-900 border-cyan-400/45 hover:border-cyan-300 hover:shadow-[0_12px_35px_rgba(34,211,238,0.22)]",
      titleColor: "group-hover:text-cyan-300",
      btnStyle: "bg-gradient-to-r from-cyan-600 to-sky-500 hover:from-cyan-500 hover:to-sky-400",
    },
    {
      title: "Intrusion Detection System",
      desc: "ML-based network security system",
      img: "./IDS.png",
      live: "#",
      github: "#",
      cardStyle: "bg-gradient-to-b from-emerald-500/15 via-slate-900/95 to-slate-900 border-emerald-400/45 hover:border-emerald-300 hover:shadow-[0_12px_35px_rgba(52,211,153,0.22)]",
      titleColor: "group-hover:text-emerald-300",
      btnStyle: "bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400",
    },
    {
      title: "Foodie",
      desc: "A Food Website",
      img: "/foodie.png",
      live: "https://foodie-nu-sepia.vercel.app/",
      github: "https://github.com/Supriyavis/FOODIE",
      cardStyle: "bg-gradient-to-b from-amber-500/15 via-slate-900/95 to-slate-900 border-amber-400/45 hover:border-amber-300 hover:shadow-[0_12px_35px_rgba(251,191,36,0.22)]",
      titleColor: "group-hover:text-amber-300",
      btnStyle: "bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-500 hover:to-orange-400",
    },
    {
      title: "AI Interviewer",
      desc: "Mern-stack AI interview system",
      img: "./Ai-InterViewer.png",
      live: "https://ai-interviewer-frontend-ynp3.onrender.com",
      github: "https://github.com/Supriyavis/Ai_Interviewer",
      cardStyle: "bg-gradient-to-b from-rose-500/15 via-slate-900/95 to-slate-900 border-rose-400/45 hover:border-rose-300 hover:shadow-[0_12px_35px_rgba(251,113,133,0.22)]",
      titleColor: "group-hover:text-rose-300",
      btnStyle: "bg-gradient-to-r from-rose-600 to-pink-500 hover:from-rose-500 hover:to-pink-400",
    }
  ];

  return (
    <section id="projects" className="min-h-[85vh] flex flex-col justify-center px-6 md:px-12 lg:px-16 py-28">

      <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 tracking-tight text-white">
        My <span className="text-rose-400">Projects</span>
      </h2>
      <p className="text-center text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
        A showcase of my recent work, side projects, and open-source contributions.
      </p>

      <div className="w-full max-w-[105rem] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 xl:gap-14">

        {projects.map((p, i) => (

          <div
            key={i}
            className={`group rounded-2xl border overflow-hidden transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 ${p.cardStyle}`}
          >

            {/* IMAGE WITH OVERLAY */}
            <div className="relative overflow-hidden aspect-video bg-slate-950">
              <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className={`text-lg font-bold text-white transition-colors ${p.titleColor}`}>{p.title}</h3>
                <p className="text-slate-300 text-xs leading-relaxed line-clamp-2 mt-1.5">{p.desc}</p>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-3 pt-2">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 text-center py-2.5 rounded-lg font-semibold text-xs xl:text-sm text-white transition-all duration-200 active:scale-95 ${p.btnStyle}`}
                >
                  Live Demo
                </a>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2.5 bg-slate-800/90 border border-white/15 hover:border-white/40 hover:bg-slate-700 rounded-lg font-semibold text-xs xl:text-sm text-slate-100 transition-all duration-200 active:scale-95"
                >
                  GitHub
                </a>
              </div>
            </div>

          </div>

        ))}

      </div>
    </section>
  );
}
