import { ArrowDown, Github, Linkedin, Download } from "lucide-react";

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-28">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Name First */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-4 animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="gradient-text">Monika</span>{" "}
              <span className="block mt-1 gradient-text">Chappa</span>
            </h1>

            {/* Title */}
            <p
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-wide text-primary mb-4 animate-fade-up"
              style={{ animationDelay: "0.2s", fontFamily: "'JetBrains Mono', monospace" }}
            >
              Full Stack Web Developer
            </p>

            <p
              className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl mb-8 mx-auto lg:mx-0 animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              Full Stack Web Developer passionate about building responsive web
              applications and solving real-world problems using modern
              technologies.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10 animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              <button
                onClick={() => scrollTo("projects")}
                className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                View Projects
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="px-6 py-3 rounded-lg border border-border text-foreground font-semibold text-sm hover:bg-muted hover:border-primary/50 transition-all duration-200 hover:-translate-y-0.5"
              >
                Contact Me
              </button>
              <a
                href="#"
                className="px-6 py-3 rounded-lg border border-border text-muted-foreground font-semibold text-sm hover:bg-muted hover:text-foreground transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </div>

            {/* Social Icons */}
            <div
              className="flex items-center gap-4 justify-center lg:justify-start animate-fade-up"
              style={{ animationDelay: "0.5s" }}
            >
              {[
                { icon: Github, href: "https://github.com/monika123-git", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/monika-chappa-277774322?utm_source=share_via&utm_content=profile&utm_medium=member_android", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-xs text-muted-foreground font-mono">scroll</span>
          <ArrowDown className="w-4 h-4 text-muted-foreground animate-bounce" />
        </div>
      </div>
    </section>
  );
}
