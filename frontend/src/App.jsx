import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import ParticlesBackground from "./components/ParticlesBackground";

function App() {
  return (
    <div className="bg-[#0B1120] text-slate-100 min-h-screen scroll-smooth relative z-0 overflow-x-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-sky-500/8 rounded-full blur-[120px]"></div>
      </div>
      <ParticlesBackground />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Achievements />
      <Skills />
      <Projects />
      <Contact />
      <Footer />

    </div>
  );
}

export default App;