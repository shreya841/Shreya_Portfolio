import { useState, type FormEvent } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: MapPin,
      label: "Address",
      value: "Bhopal, Madhya Pradesh",
      link: null,
    },
    {
      icon: Mail,
      label: "My Email",
      value: "shreyadwivedi477@gmail.com",
      link: "mailto:shreyadwivedi477@gmail.com",
    },
    {
      icon: Phone,
      label: "Call Me",
      value: "+91 9754160841",
      link: "tel:+919754160841",
    },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    toast.success("Opening your email client to send the message.");
    window.location.href = `mailto:shreyadwivedi477@gmail.com?subject=${subject}&body=${body}`;
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const inputClassName =
    "w-full bg-transparent border-0 border-b-2 border-border py-3 text-sm sm:text-base text-foreground placeholder:text-muted-foreground/80 focus:outline-none focus:border-primary transition-colors duration-200";

  return (
    <section id="contact" className="relative z-10 scroll-mt-20 pt-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="-mb-14 lg:-mb-20">
          <Card className="bg-card border border-border/70 rounded-2xl shadow-elevated animate-fade-in-up">
            <CardContent className="p-6 sm:p-10 lg:p-14">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Left Column: Contact Info */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                      Contact
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-semibold text-foreground leading-tight">
                      Let&apos;s discuss your project
                    </h2>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                      I&apos;m always open to discussing new projects, software engineering roles, or
                      collaborative opportunities.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {contactInfo.map((info) => {
                      const content = (
                        <div className="group flex items-center gap-4 p-4 rounded-xl bg-background border border-border/70 hover:shadow-card hover:border-primary/30 transition-all duration-300">
                          <div className="p-3 rounded-lg bg-picto-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0">
                            <info.icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">{info.label}:</p>
                            <p className="text-sm sm:text-base font-medium text-foreground break-all">
                              {info.value}
                            </p>
                          </div>
                        </div>
                      );

                      return info.link ? (
                        <a key={info.label} href={info.link} className="block">
                          {content}
                        </a>
                      ) : (
                        <div key={info.label}>{content}</div>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href="https://github.com/shreya841"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="p-3 rounded-lg bg-picto-soft text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                    <a
                      href="https://linkedin.com/in/shreyadwivedii"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="p-3 rounded-lg bg-picto-soft text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a
                      href="mailto:shreyadwivedi477@gmail.com"
                      aria-label="Direct Email"
                      className="p-3 rounded-lg bg-picto-soft text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                    >
                      <Mail className="h-5 w-5" />
                    </a>
                  </div>
                </div>

                {/* Right Column: Clean Minimal Contact Form */}
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-sm sm:text-base text-muted-foreground">
                    Drop a quick note below or email me directly at{" "}
                    <a
                      href="mailto:shreyadwivedi477@gmail.com"
                      className="text-primary font-medium hover:underline"
                    >
                      shreyadwivedi477@gmail.com
                    </a>
                    .
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <input
                        type="text"
                        placeholder="Name*"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={inputClassName}
                      />
                      <input
                        type="email"
                        placeholder="Email*"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputClassName}
                      />
                    </div>

                    <input
                      type="text"
                      placeholder="Subject*"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={inputClassName}
                    />

                    <textarea
                      rows={3}
                      placeholder="Message*"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`${inputClassName} resize-none`}
                    />

                    <div className="flex flex-wrap items-center gap-4 pt-3">
                      <Button
                        type="submit"
                        size="lg"
                        className="bg-primary hover:bg-picto-dark text-primary-foreground shadow-glow hover:scale-105 transition-all duration-300 rounded-md px-6 font-medium"
                      >
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </Button>

                      <a href="mailto:shreyadwivedi477@gmail.com">
                        <Button
                          type="button"
                          variant="outline"
                          size="lg"
                          className="border-border hover:border-primary hover:text-primary hover:bg-primary-soft/60 rounded-md px-5 font-medium transition-all duration-300"
                        >
                          <Mail className="mr-2 h-4 w-4" />
                          Email Directly
                        </Button>
                      </a>
                    </div>
                  </form>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
