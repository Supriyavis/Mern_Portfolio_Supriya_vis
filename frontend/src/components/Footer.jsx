// import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";
// import { SiLeetcode } from "react-icons/si";

// export default function Footer() {
//   return (
//     <footer className="bg-slate-800 px-6 md:px-20 py-10 mt-10">

//       <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">

//         {/* ABOUT */}
//         <div>
//           <h2 className="text-xl font-bold mb-3">Supriya</h2>
//           <p className="text-gray-400">
//             Full Stack Developer building modern web applications.
//           </p>
//         </div>

//         {/* LINKS */}
//         <div>
//           <h3 className="font-semibold mb-3">Quick Links</h3>
//           <ul className="space-y-2 text-gray-400">
//             <li><a href="#">Home</a></li>
//             <li><a href="#about">About</a></li>
//             <li><a href="#education">Education</a></li>
//             <li><a href="#skills">Skills</a></li>
//             <li><a href="#projects">Projects</a></li>
//           </ul>
//         </div>

//         {/* CONNECT */}
//         <div>
//           <h3 className="font-semibold mb-3">Connect</h3>

//           <ul className="space-y-2 text-gray-400">

//             <li className="flex items-center justify-center md:justify-start gap-2 hover:text-white transition">
//               <FaGithub /> 
//               <a href="https://github.com/Supriyavis" target="_blank">GitHub</a>
//             </li>

//             <li className="flex items-center justify-center md:justify-start gap-2 hover:text-white transition">
//               <FaLinkedin /> 
//               <a href="https://www.linkedin.com/in/supriya-vishwakarma-937b8b288" target="_blank">LinkedIn</a>
//             </li>

//             <li className="flex items-center justify-center md:justify-start gap-2 hover:text-white transition">
//               <SiLeetcode /> 
//               <a href="https://leetcode.com/u/cCWwZAv3bJ/" target="_blank">LeetCode</a>
//             </li>

//             <li className="flex items-center justify-center md:justify-start gap-2 hover:text-white transition">
//               <FaTelegram /> 
//               <a href="https://t.me/supriya_dev" target="_blank">Telegram</a>
//             </li>

//           </ul>
//         </div>

//       </div>

//       <p className="text-center text-gray-500 mt-8">
//         © 2026 Supriya Vishwakarma
//       </p>

//     </footer>
//   );
// }
import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiHome, HiUser, HiAcademicCap, HiCode, HiBriefcase, HiMail, HiBadgeCheck } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-slate-900/95 via-[#171226] to-[#1a101d] border-t border-pink-500/20 text-white px-6 md:px-20 py-16 mt-24 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/4 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-24 right-1/4 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center md:text-left relative z-10">

        {/* ABOUT SECTION */}
        <div className="space-y-4">
          <h2 className="font-cursive text-4xl font-bold bg-gradient-to-r from-orange-400 via-rose-400 to-pink-400 bg-clip-text text-transparent">
            Supriya
          </h2>
          <p className="text-slate-300 leading-relaxed max-w-sm mx-auto md:mx-0">
            Passionate Full Stack Developer creating high-performance, beautiful and scalable web applications with modern technologies.
          </p>
        </div>

        {/* LINKS SECTION */}
        <div>
          <h3 className="text-xl font-bold mb-6 flex items-center justify-center md:justify-start gap-2">
            <span className="w-8 h-[2px] bg-gradient-to-r from-orange-400 to-pink-500 rounded-full"></span>
            Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-x-10 gap-y-4 text-slate-200 max-w-md mx-auto md:mx-0">
            {[
              { name: "Home", icon: <HiHome /> },
              { name: "About", icon: <HiUser /> },
              { name: "Education", icon: <HiAcademicCap /> },
              { name: "Achievements", icon: <HiBadgeCheck /> },
              { name: "Skills", icon: <HiCode /> },
              { name: "Projects", icon: <HiBriefcase /> },
              { name: "Contact", icon: <HiMail /> }
            ].map((item) => (
              <li key={item.name}>
                <a
                  href={`#${item.name.toLowerCase() === "home" ? "" : item.name.toLowerCase()}`}
                  className="hover:text-orange-300 hover:translate-x-1.5 transition-all duration-300 flex items-center gap-3 group text-base font-medium py-0.5"
                >
                  <span className="text-xl text-pink-400/85 group-hover:text-orange-400 group-hover:drop-shadow-[0_0_8px_rgba(251,146,60,0.8)] transition-all duration-300">
                    {item.icon}
                  </span>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>


        {/* CONNECT SECTION */}
        <div>
          <h3 className="text-xl font-bold mb-6 flex items-center justify-center md:justify-start gap-2">
            <span className="w-8 h-[2px] bg-gradient-to-r from-pink-500 to-orange-400 rounded-full"></span>
            Connect
          </h3>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2">
            {[
              { icon: <FaGithub />, link: "https://github.com/Supriyavis", color: "hover:bg-orange-500/20" },
              { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/supriya-vishwakarma-937b8b288", color: "hover:bg-pink-500/20" },
              { icon: <SiLeetcode />, link: "https://leetcode.com/u/cCWwZAv3bJ/", color: "hover:bg-amber-500/20" },
              { icon: <FaTelegram />, link: "https://t.me/supriya_dev", color: "hover:bg-rose-500/20" }
            ].map((social, i) => (
              <a
                key={i}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                className={`p-3 bg-white/5 border border-pink-400/25 rounded-xl text-2xl text-slate-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(244,114,182,0.35)] hover:text-orange-300 ${social.color} hover:border-orange-400/60 group`}
              >
                <span className="transition-all duration-300 group-hover:drop-shadow-[0_0_10px_currentColor]">
                  {social.icon}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="max-w-7xl mx-auto border-t border-pink-500/15 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
        <p className="hover:text-slate-200 transition-colors">
          © 2026 <span className="text-orange-300 font-medium">Supriya Vishwakarma</span>. All rights reserved.
        </p>
        <div className="flex items-center gap-1">
          Made with <span className="text-pink-500 animate-bounce mx-1">❤️</span> by <span className="text-pink-400 font-medium ml-1 cursor-pointer hover:underline decoration-orange-400 underline-offset-4">Supriya</span>
        </div>
      </div>

    </footer>
  );
}