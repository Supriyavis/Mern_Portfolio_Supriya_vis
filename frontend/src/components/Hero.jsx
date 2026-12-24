import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-6">

      {/* NAME */}
      <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight text-white">
        Hi, I am{" "}
        <span className="font-cursive block sm:inline text-6xl sm:text-7xl md:text-8xl font-bold bg-gradient-to-r from-indigo-300 via-sky-200 to-indigo-400 bg-clip-text text-transparent px-2">
          Supriya Vishwakarma
        </span>
      </h1>

      {/* TYPING TEXT */}
      <h2 className="text-xl md:text-2xl text-gray-300">
        I am a{" "}
        <span className="text-indigo-400 font-semibold">
          <Typewriter
            words={[
              "Full Stack Developer",
              "MERN Stack Developer",
              "React Developer"
            
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={40}
            delaySpeed={2000}
          />
        </span>
      </h2>

      {/* OPTIONAL DESCRIPTION */}
      <p className="mt-6 max-w-xl text-gray-400">
        Building fast, responsive, and impactful web experiences with the MERN stack.
Passionate about turning ideas into real, functional digital products.
      </p>
      {/* BUTTONS */}
      <div className="flex flex-wrap justify-center gap-6 mt-12">
        <a
          href="#contact"
          className="group relative px-10 py-4 bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 hover:from-indigo-400 hover:via-violet-400 hover:to-sky-400 rounded-xl font-bold text-lg md:text-xl text-white transition-all duration-300 shadow-[0_0_25px_rgba(99,102,241,0.4)] hover:shadow-[0_0_35px_rgba(99,102,241,0.65)] hover:scale-105 active:scale-95 overflow-hidden"
        >
          <span className="relative z-10">Contact Me</span>
          <span className="absolute top-0 left-0 w-full h-full bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12"></span>
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-10 py-4 bg-amber-100 hover:bg-amber-50 text-slate-900 border border-amber-200/80 rounded-xl font-bold text-lg md:text-xl transition-all duration-300 shadow-[0_0_20px_rgba(254,243,199,0.2)] hover:shadow-[0_0_28px_rgba(254,243,199,0.38)] hover:scale-105 active:scale-95"
        >
          View Resume
        </a>
      </div>

      {/* FLOATING DECORATION */}
      <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-sky-500/10 rounded-full blur-3xl -z-10"></div>

    </section>
  );
}