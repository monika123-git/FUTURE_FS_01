import { Download, GraduationCap, Briefcase } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const TIMELINE = [
  {
    type: "education",
    icon: GraduationCap,
    title: "Bachelor of Computer Science",
    org: "University — Computer Science & Engineering",
    description:
      "Pursuing a degree in Computer Science with focus on web technologies, algorithms, and software engineering. Maintaining a strong academic record while building real-world projects.",
    tags: ["React", "Node.js", "Data Structures", "Algorithms"],
    color: "primary",
  },
  {
    type: "project",
    icon: Briefcase,
    title: "Full Stack Project — Portfolio Website",
    org: "Personal Project",
    description:
      "Designed and developed a professional portfolio website using React and Tailwind CSS. Implemented dark/light mode, smooth animations, and responsive design.",
    tags: ["React", "Tailwind CSS", "TypeScript"],
    color: "accent",
  },
  {
    type: "project",
    icon: Briefcase,
    title: "Mini CRM",
    org: "Personal Project",
    description:
      "Built a lightweight CRM application to manage contacts, track interactions, and organize business relationships with a clean and intuitive interface.",
    tags: ["React", "Node.js", "MongoDB", "Express.js"],
    color: "accent",
  },
  {
    type: "project",
    icon: Briefcase,
    title: "Real Local Business Website",
    org: "Personal Project",
    description:
      "Created a fully responsive static website for a real local business showcasing services, location, and contact information with a professional layout.",
    tags: ["HTML", "CSS", "JavaScript"],
    color: "accent",
  },
];

export default function Resume() {
  const ref = useReveal();

  return (
    <section id="resume" className="section-padding bg-background">
      <div ref={ref} className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Resume & <span className="gradient-text">Experience</span>
          </h2>
          <div className="mt-3 w-16 h-1 rounded-full gradient-primary mx-auto" />
        </div>

        {/* Download Button */}
        <div className="reveal text-center mb-12" style={{ transitionDelay: "0.1s" }}>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            <Download className="w-4 h-4" />
            Download Full Resume
          </a>
        </div>

        {/* Cards */}
        <div className="space-y-4">
          {TIMELINE.map((item, i) => (
            <div
              key={i}
              className="reveal p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-all duration-200 hover-lift"
              style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-2 rounded-lg flex-shrink-0 ${
                    item.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                  }`}
                >
                  <item.icon
                    className={`w-5 h-5 ${
                      item.color === "primary" ? "text-primary" : "text-accent"
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-base">{item.title}</h3>
                  <p
                    className={`text-sm font-mono mt-0.5 mb-2 ${
                      item.color === "primary" ? "text-primary" : "text-accent"
                    }`}
                  >
                    {item.org}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs font-mono rounded bg-muted text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
