import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowRight, ExternalLink, Github, Layers } from "lucide-react";

interface ProjectItem {
  category: string;
  title: string;
  description: string;
  tech: string[];
  highlights: string[];
  github?: string;
  live?: string;
  contextLabel?: string;
}

export const Projects = () => {
  const projects: ProjectItem[] = [
    {
      category: "Enterprise Web App",
      title: "WorkCred | Employee Onboarding & Credentials",
      description:
        "Role-based onboarding and credential management platform designed for administrators, HR staff, and employees.",
      tech: ["React.js", "Python", "Django", "REST APIs", "PostgreSQL"],
      contextLabel: "Orbit Engineering Solutions",
      highlights: [
        "Authentication & secure role-based access control",
        "Dedicated dashboards for admins, HR, and employees",
        "Structured onboarding and credential tracking workflows",
      ],
    },
    {
      category: "Attendance & Operations",
      title: "Smart Attendance Management System",
      description:
        "Modern attendance tracking solution featuring face-based check-in, location verification, and administrative reporting.",
      tech: ["React.js", "Python", "Django REST", "REST APIs", "SQL"],
      contextLabel: "Orbit Engineering Solutions",
      highlights: [
        "Face-based check-in with location validation",
        "Admin dashboard for attendance tracking & reporting",
        "REST API integration and database-backed workflows",
      ],
    },
    {
      category: "IoT & Live Telemetry",
      title: "Water Monitoring Dashboard",
      description:
        "Real-time monitoring interface for 12 overhead water tanks displaying live water level, chlorine, and flow readings.",
      tech: ["React", "Node.js", "Supabase", "MQTT"],
      contextLabel: "Live Telemetry System",
      highlights: [
        "Dashboard layout covering 12 overhead water tanks",
        "Live MQTT telemetry integration for sensor streams",
        "Real-time visualization of water level, chlorine & flow",
      ],
    },
    {
      category: "Full-Stack E-Commerce",
      title: "eCommerce Platform with Razorpay",
      description:
        "Full-stack online store featuring Razorpay payment processing, cart management, order tracking, and JWT authentication.",
      tech: ["React", "Django REST", "JWT", "Razorpay", "Axios"],
      github: "https://github.com/shreya841/final-django.git",
      highlights: [
        "Secure payment checkout with Razorpay integration",
        "JWT-based authentication & protected API routes",
        "Optimized API queries and responsive React Router UI",
      ],
    },
    {
      category: "AI Interview Tool",
      title: "AI-Powered Interview Assistant",
      description:
        "Interactive interview platform where candidates upload resumes, answer AI-generated timed questions, and get automated summaries.",
      tech: ["React", "Redux", "JavaScript", "Tailwind CSS", "Vite", "Vercel"],
      github: "https://github.com/shreya841/resume-to-chat-ai.git",
      highlights: [
        "AI-driven question generation from uploaded resumes",
        "Timed Q&A flow with automated scoring & summaries",
        "Interviewer analytics dashboard & session persistence",
      ],
    },
    {
      category: "Weather Web App",
      title: "Temperature Tracker",
      description:
        "Lightweight weather application delivering instant real-time temperature data for cities worldwide in a clean responsive layout.",
      tech: ["React.js", "Vite", "Tailwind CSS", "OpenWeather API"],
      github: "https://github.com/shreya841/temperature-tracker",
      highlights: [
        "Real-time weather & temperature lookup worldwide",
        "Clean, minimal, mobile-responsive interface",
        "Fast client-side search powered by OpenWeather API",
      ],
    },
  ];

  return (
    <section id="projects" className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 picto-ambient-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-in">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            Portfolio
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-foreground mb-3">
            Selected Projects
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Production applications, telemetry dashboards, and full-stack builds
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="group bg-card border border-border/80 rounded-xl shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300 animate-fade-in-up flex flex-col overflow-hidden"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              {/* Sober Picto-style top header strip */}
              <div className="px-6 pt-5 pb-4 bg-surface-muted/70 border-b border-border/60 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {project.category}
                </span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-picto-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Layers className="h-4 w-4" />
                </span>
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-foreground leading-snug">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground leading-relaxed pt-1">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-md bg-picto-soft text-primary dark:text-accent-foreground font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="text-primary font-bold leading-5">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex gap-3">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button
                        variant="outline"
                        className="w-full border-border bg-card text-foreground hover:border-primary hover:text-primary hover:bg-primary-soft/50 transition-all duration-300 rounded-md font-medium"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        View Code
                        <ArrowRight className="ml-auto h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </Button>
                    </a>
                  ) : (
                    <Button
                      variant="outline"
                      onClick={() =>
                        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                      }
                      className="w-full border-border bg-card text-foreground hover:border-primary hover:text-primary hover:bg-primary-soft/50 transition-all duration-300 rounded-md font-medium justify-between"
                    >
                      <span className="text-xs sm:text-sm truncate">
                        {project.contextLabel || "Project Details"}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </Button>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button className="w-full bg-primary hover:bg-picto-dark text-primary-foreground transition-all duration-300 rounded-md">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live
                      </Button>
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
