import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { BarChart3, Code, Cpu, Database, Layers, Server } from "lucide-react";

export const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Layers,
      skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
    },
    {
      title: "Backend",
      icon: Server,
      skills: ["Django", "Django REST Framework", "FastAPI", "REST APIs", "Node.js"],
    },
    {
      title: "Databases",
      icon: Database,
      skills: ["PostgreSQL", "MySQL", "Supabase", "SQL"],
    },
    {
      title: "Data Analysis",
      icon: BarChart3,
      skills: ["NumPy", "Pandas", "Microsoft Excel (Power Query)", "Power BI"],
    },
    {
      title: "Programming",
      icon: Code,
      skills: ["Python", "Java", "JavaScript", "C++", "C"],
    },
    {
      title: "Core Concepts",
      icon: Cpu,
      skills: ["Object-Oriented Programming (OOP)", "DBMS", "API Integration"],
    },
  ];

  return (
    <section id="skills" className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 bg-surface-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-in">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-foreground mb-3">
            Technical Skills
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Technologies, frameworks, and tools I work with across frontend, backend, and data
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card
              key={category.title}
              className="group bg-card border border-border/80 rounded-xl shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <CardContent className="p-6 sm:p-7 space-y-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-picto-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <category.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="text-xs sm:text-sm font-medium px-3 py-1 bg-surface-muted text-foreground/85 border border-border/70 hover:bg-picto-soft hover:text-primary hover:border-primary/25 transition-colors duration-200"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
