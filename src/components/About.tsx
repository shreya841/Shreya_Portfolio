import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Code2, Database, Download, LayoutGrid } from "lucide-react";

export const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Web Apps",
      description:
        "Building responsive, role-based applications using React.js, JavaScript, Python, and Django.",
    },
    {
      icon: Database,
      title: "APIs & Databases",
      description:
        "Integrating REST endpoints and database-backed workflows across PostgreSQL, MySQL, and Supabase.",
    },
    {
      icon: LayoutGrid,
      title: "Data & UI Clarity",
      description:
        "Designing structured dashboards and analytics views with Bootstrap, Tailwind CSS, Pandas, and Power BI.",
    },
  ];

  return (
    <section
      id="about"
      className="relative z-10 scroll-mt-28 px-4 sm:px-6 lg:px-8 bg-surface-muted pb-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Picto-inspired overlapping elevated profile card */}
        <div className="-mt-12 lg:-mt-20 rounded-2xl bg-card border border-border/70 shadow-elevated p-6 sm:p-10 lg:p-14 animate-fade-in-up">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left: Bio & Actions */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                  About Me
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold text-foreground leading-tight">
                  Building clean, dependable full-stack solutions
                </h2>
              </div>

              <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
                <p>
                  I&apos;m a Software Developer with hands-on experience building web applications
                  with <span className="font-medium text-foreground">React, Python, and Django</span>.
                </p>
                <p>
                  I have worked on authentication, REST API integration, and database-backed
                  workflows in employee onboarding, attendance management, and live monitoring
                  applications.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  className="bg-primary hover:bg-picto-dark text-primary-foreground rounded-md px-5 font-medium transition-all duration-300"
                  onClick={() =>
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  My Projects
                </Button>
                <a href="/Shreya_Resume.pdf" download="Shreya_Dwivedi_Resume.pdf">
                  <Button
                    variant="outline"
                    className="border-border hover:border-primary hover:text-primary hover:bg-primary-soft/60 rounded-md px-5 font-medium transition-all duration-300"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
                  </Button>
                </a>
              </div>
            </div>

            {/* Right: 3 Sober Highlight Cards */}
            <div className="lg:col-span-7 grid sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-4">
              {highlights.map((item, index) => (
                <Card
                  key={item.title}
                  className="group bg-background border border-border/80 rounded-xl shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-picto-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
