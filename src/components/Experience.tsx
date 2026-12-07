import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Award, Briefcase, GraduationCap } from "lucide-react";

export const Experience = () => {
  const workExperiences = [
    {
      title: "Software Developer",
      company: "Orbit Engineering Solutions",
      period: "May 2026 – Present",
      achievements: [
        "Contributed to WorkCred and Smart Attendance, building features for authentication, employee onboarding, and attendance management.",
        "Integrated APIs, debugged application issues, and supported testing and deployment.",
      ],
    },
    {
      title: "Full-Stack Development Intern",
      company: "Cybrom Technology Pvt. Ltd.",
      period: "Jan 2024 – Jul 2024",
      achievements: [
        "Developed web applications using Python, Django, and Django REST Framework.",
        "Built and integrated REST endpoints for frontend and backend communication and supported database operations and debugging.",
      ],
    },
  ];

  const education = [
    {
      degree: "B.Tech (CSIT)",
      institution: "Sagar Institute of Research & Technology (SIRT), Bhopal",
      period: "Graduated in 2026",
    },
  ];

  const certifications = [
    "Deloitte Development Job Simulation",
    "Frontend Development (Oneroadmap)",
    "C++ Training (Cybrom)",
  ];

  return (
    <section id="experience" className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 bg-surface-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-in">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            Background
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-foreground mb-3">
            Experience &amp; Education
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Professional roles, academic foundation, and technical certifications
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-8">
          {/* Professional Experience */}
          <div className="grid md:grid-cols-2 gap-6">
            {workExperiences.map((role, index) => (
              <Card
                key={role.company}
                className="group bg-card border border-border/80 rounded-xl shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-picto-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="inline-block text-xs font-medium text-primary bg-picto-soft px-2.5 py-0.5 rounded-full mb-2">
                        {role.period}
                      </span>
                      <CardTitle className="text-xl font-semibold text-foreground">
                        {role.title}
                      </CardTitle>
                      <p className="text-sm font-medium text-muted-foreground mt-0.5">
                        {role.company}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {role.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                      >
                        <span className="text-primary font-semibold mt-0.5">▹</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Education & Certifications Row */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Education */}
            <Card className="group bg-card border border-border/80 rounded-xl shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300 animate-fade-in-up">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-lg bg-picto-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">Education</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="border-l-2 border-primary/40 pl-4 py-1 space-y-1"
                    >
                      <h4 className="font-semibold text-base text-foreground">{edu.degree}</h4>
                      <p className="text-sm font-medium text-primary">{edu.institution}</p>
                      <p className="text-xs text-muted-foreground">{edu.period}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certifications and Training */}
            <Card className="group bg-card border border-border/80 rounded-xl shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300 animate-fade-in-up">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-lg bg-picto-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <Award className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">
                    Certifications &amp; Training
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2.5">
                  {certifications.map((cert) => (
                    <Badge
                      key={cert}
                      variant="secondary"
                      className="text-xs sm:text-sm font-medium px-3.5 py-2 bg-surface-muted text-foreground/85 border border-border/70 hover:bg-picto-soft hover:text-primary hover:border-primary/25 transition-colors duration-200"
                    >
                      {cert}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
