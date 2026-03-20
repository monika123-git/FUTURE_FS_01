import { GraduationCap, MapPin, Calendar, Heart } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="section-padding bg-surface">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="mt-3 w-16 h-1 rounded-full gradient-primary mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <div className="space-y-6">
            <div className="reveal">
              <p className="text-muted-foreground leading-relaxed text-base">
                I am a motivated web developer with a strong interest in creating modern and
                scalable web applications. I enjoy transforming ideas into functional and
                visually appealing websites while continuously learning new technologies and
                improving my problem-solving skills.
              </p>
            </div>

            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <p className="text-muted-foreground leading-relaxed text-base">
                My journey in tech started with a curiosity about how websites work, which quickly
                evolved into a passion for full-stack development. I love the challenge of building
                end-to-end solutions that deliver real value to users.
              </p>
            </div>

            {/* Quick Info */}
            <div
              className="reveal grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
              style={{ transitionDelay: "0.2s" }}
            >
              {[
                { icon: MapPin, value: "India" },
                { icon: Calendar, value: "CS Student" },
                { icon: GraduationCap, value: "Computer Science" },
                { icon: Heart, value: "Web Development" },
              ].map(({ icon: Icon, value }) => (
                <div
                  key={value}
                  className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors duration-200"
                >
                  <div className="p-1.5 rounded-md bg-primary/10">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education Card */}
          <div className="reveal space-y-4" style={{ transitionDelay: "0.15s" }}>
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              Education
            </h3>

            <div className="p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-all duration-200 hover-lift">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h4 className="font-semibold text-foreground text-base">
                    Bachelor of Computer Science
                  </h4>
                  <p className="text-primary text-sm font-mono mt-0.5">
                    Computer Science & Engineering
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-accent/10 text-accent text-xs font-mono font-medium flex-shrink-0">
                  Current
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                Specializing in full-stack web development, algorithms, and modern software engineering principles.
              </p>
              <div className="mt-3 pt-3 border-t border-border flex flex-wrap gap-2">
                {["React", "Node.js", "Data Structures", "Algorithms"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-xs font-mono bg-muted text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "3", label: "Projects" },
                { value: "5+", label: "Tech Stack" },
                { value: "2+", label: "Years" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="p-4 rounded-xl bg-card border border-border text-center hover:border-primary/40 transition-colors duration-200"
                >
                  <p className="text-2xl font-bold gradient-text">{value}</p>
                  <p className="text-xs text-muted-foreground font-mono mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
