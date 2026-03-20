import { ExternalLink, Github } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import portfolioImg from "@/assets/project-portfolio.png";
import qualityImg from "@/assets/project-quality-checker.png";

const PROJECTS = [
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive personal portfolio website built with React and Tailwind CSS. Features smooth animations, dark/light mode, and a clean professional design.",
    image: portfolioImg,
    tech: ["React", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/monika123-git",
    demo: "#",
    featured: true,
  },
  {
    title: "Mini CRM",
    description:
      "A lightweight customer relationship management application to manage contacts, track interactions, and organize business relationships efficiently.",
    image: qualityImg,
    tech: ["React", "Node.js", "MongoDB", "Express.js"],
    github: "https://github.com/monika123-git",
    demo: "#",
    featured: false,
  },
  {
    title: "Real Local Business Website",
    description:
      "A static, fully responsive website built for a real local business. Showcases services, location, and contact information with a clean and professional layout.",
    image: portfolioImg,
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/monika123-git",
    demo: "#",
    featured: false,
  },
];

export default function Projects() {
  const ref = useReveal();

  return (
    <section id="projects" className="section-padding bg-surface">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="mt-3 w-16 h-1 rounded-full gradient-primary mx-auto" />
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <article
              key={project.title}
              className="reveal group rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 hover-lift transition-all duration-200 glass"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {project.featured && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-primary text-primary-foreground text-xs font-mono font-medium">
                    Featured
                  </div>
                )}
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Card Body */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-xs font-mono rounded bg-muted text-muted-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-3 border-t border-border">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-accent hover:text-accent/80 transition-colors duration-200 font-medium ml-auto"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    Live Demo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* More on GitHub CTA */}
        <div className="reveal text-center mt-10" style={{ transitionDelay: "0.3s" }}>
          <a
            href="https://github.com/monika123-git"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-medium text-sm hover:bg-muted hover:border-primary/50 transition-all duration-200"
          >
            <Github className="w-4 h-4" />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
