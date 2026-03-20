import { useReveal } from "@/hooks/use-reveal";

const SKILL_CATEGORIES = [
  {
    label: "Frontend",
    color: "primary",
    skills: [
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 88 },
      { name: "JavaScript", level: 85 },
      { name: "React", level: 82 },
    ],
  },
  {
    label: "Backend",
    color: "accent",
    skills: [
      { name: "Node.js", level: 78 },
      { name: "Express.js", level: 75 },
    ],
  },
  {
    label: "Database",
    color: "primary",
    skills: [
      { name: "MongoDB", level: 75 },
      { name: "MySQL", level: 70 },
    ],
  },
  {
    label: "Tools",
    color: "accent",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 85 },
      { name: "VS Code", level: 90 },
    ],
  },
];

const TECH_ICONS: Record<string, string> = {
  "HTML5": "🌐",
  "CSS3": "🎨",
  "JavaScript": "⚡",
  "React": "⚛️",
  "Node.js": "🟢",
  "Express.js": "🚀",
  "MongoDB": "🍃",
  "MySQL": "🐬",
  "Git": "🔀",
  "GitHub": "🐙",
  "VS Code": "💻",
};

function SkillItem({
  name,
  colorClass,
  delay,
}: {
  name: string;
  colorClass: string;
  delay: number;
}) {
  return (
    <div className="reveal" style={{ transitionDelay: `${delay}s` }}>
      <div className="flex items-center gap-2">
        <span className="text-base" role="img" aria-label={name}>
          {TECH_ICONS[name] || "🔧"}
        </span>
        <span className="text-sm font-medium text-foreground font-mono">{name}</span>
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useReveal();

  return (
    <section id="skills" className="section-padding bg-background">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="mt-3 w-16 h-1 rounded-full gradient-primary mx-auto" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {SKILL_CATEGORIES.map((cat, i) => (
            <div
              key={cat.label}
              className="reveal p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-all duration-200 hover-lift"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-2 mb-5">
                <div
                  className={`w-2 h-2 rounded-full ${
                    cat.color === "primary" ? "bg-primary" : "bg-accent"
                  }`}
                />
                <h3 className="text-sm font-semibold font-mono text-foreground uppercase tracking-wider">
                  {cat.label}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {cat.skills.map((skill, j) => (
                  <SkillItem
                    key={skill.name}
                    name={skill.name}
                    colorClass={cat.color === "primary" ? "bg-primary" : "bg-accent"}
                    delay={i * 0.1 + j * 0.08}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech pill cloud */}
        <div className="reveal mt-10 text-center" style={{ transitionDelay: "0.4s" }}>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              "TypeScript", "REST APIs", "JSON", "npm", "Responsive Design",
              "Figma", "Postman", "Linux", "Webpack", "Vite",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-mono rounded-full bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary border border-border hover:border-primary/30 transition-all duration-200 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
