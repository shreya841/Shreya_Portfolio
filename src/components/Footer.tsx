import { ArrowUp, Github, Heart, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";

const FOOTER_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 320);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-[#2A374A] dark:bg-[#0B1120] text-slate-200 pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:pr-20">
            {/* Brand */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-semibold text-lg transition-transform duration-300 group-hover:scale-105">
                S
              </span>
              <span className="text-xl sm:text-2xl font-semibold text-white">
                Shreya Dwivedi
              </span>
            </button>

            {/* Footer Nav Links */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="group relative text-sm text-slate-300 hover:text-white transition-colors duration-200 py-1"
                >
                  {item.label}
                  <span className="absolute left-0 bottom-0 h-0.5 w-full bg-white scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                </button>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/shreya841"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/shreyadwivedii"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:pr-20 text-xs sm:text-sm text-slate-400">
            <p>© {currentYear} Shreya Dwivedi. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Built with <Heart className="h-3.5 w-3.5 text-rose-400 fill-rose-400" /> and React
            </p>
          </div>
        </div>
      </footer>

      {/* Picto-style smooth back-to-top button */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-primary hover:bg-picto-dark text-primary-foreground shadow-glow flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          showBackToTop ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
};
