import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import profilePhoto from "@/assets/profile-photo.jpg";

export const Hero = () => {
  const heroStats = [
    { value: "B.Tech (CSIT)", label: "Graduated 2026 · SIRT" },
    { value: "Full-Stack", label: "React, Python & Django" },
    { value: "Bhopal, MP", label: "Software Developer" },
  ];

  return (
    <section
      id="home"
      className="picto-hero-bg pt-24 pb-20 lg:pt-32 lg:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Introduction */}
          <div className="lg:col-span-8 space-y-6 animate-fade-in-up text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border shadow-sm text-xs sm:text-sm font-medium text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span>Bhopal, Madhya Pradesh · Software Developer</span>
            </div>

            <div className="space-y-3">
              <p className="text-xl sm:text-2xl font-medium text-muted-foreground">
                Hello, I&apos;m
              </p>
              <h1 className="text-4xl sm:text-5xl xl:text-[58px] font-semibold tracking-tight leading-[1.12] text-foreground">
                Shreya Dwivedi
              </h1>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              I&apos;m a{" "}
              <span className="picto-highlight font-medium text-foreground">
                Software Developer
              </span>{" "}
              focused on{" "}
              <span className="picto-highlight font-medium text-foreground">
                Full-Stack Development
              </span>
              . I build reliable web applications with React, Python, and Django — working across
              authentication, REST API integration, and database-backed workflows.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-1">
              <a href="/Shreya_Resume.pdf" download="Shreya_Dwivedi_Resume.pdf">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-picto-dark text-primary-foreground shadow-glow hover:scale-105 transition-all duration-300 rounded-md px-6 font-medium"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Button>
              </a>
              <Button
                size="lg"
                variant="outline"
                className="border-border bg-card text-foreground hover:border-primary hover:text-primary hover:bg-primary-soft/60 transition-all duration-300 rounded-md px-6 font-medium"
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Say Hello
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 justify-center lg:justify-start pt-1">
              <a
                href="https://github.com/shreya841"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-md bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary-soft/60 transition-all duration-300"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/shreyadwivedii"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-md bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary-soft/60 transition-all duration-300"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:shreyadwivedi477@gmail.com"
                aria-label="Email"
                className="p-2.5 rounded-md bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary-soft/60 transition-all duration-300"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>

            {/* Picto-style 3-column summary strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 max-w-2xl mx-auto lg:mx-0">
              {heroStats.map((stat) => (
                <div
                  key={stat.value}
                  className="bg-picto-soft/80 dark:bg-card border border-primary/10 rounded-lg px-4 py-4 text-center transition-all duration-300 hover:border-primary/30"
                >
                  <p className="text-lg sm:text-xl font-semibold text-foreground">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Compact Editorial Portrait Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end animate-scale-in">
            <div className="relative w-52 sm:w-60 lg:w-64">
              {/* Subtle floating pastel halo */}
              <div className="absolute -inset-2.5 rounded-3xl bg-primary/10 blur-xl opacity-60 animate-float pointer-events-none" />
              <div className="relative rounded-2xl bg-card p-2 shadow-elevated border border-border/70">
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-surface-muted">
                  <img
                    src={profilePhoto}
                    alt="Shreya Dwivedi - Software Developer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
