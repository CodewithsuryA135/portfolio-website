import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, Copy, Menu, X } from "lucide-react";

const skills = [
  { name: "Python", detail: "logic / automation" },
  { name: "HTML", detail: "structure / semantics" },
  { name: "CSS", detail: "systems / motion" },
  { name: "JavaScript", detail: "interaction / web" },
  { name: "Git", detail: "version / craft" },
  { name: "Cybersecurity basics", detail: "awareness / defense" },
];

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const placeholderEmail = "replace-with-email@example.com";

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(placeholderEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="portfolio-shell">
      <header className="portfolio-nav" data-testid="navigation-header">
        <button className="wordmark" onClick={() => scrollTo("top")} data-testid="button-scroll-top" aria-label="Back to top">
          <span className="wordmark-mark">SP</span>
          <span>surya / signal</span>
        </button>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#about" data-testid="link-nav-about"><span className="nav-index">01</span>about</a>
          <a href="#skills" data-testid="link-nav-skills"><span className="nav-index">02</span>skills</a>
          <a href="#projects" data-testid="link-nav-projects"><span className="nav-index">03</span>projects</a>
          <a href="#contact" data-testid="link-nav-contact"><span className="nav-index">04</span>contact</a>
        </nav>
        <div className="nav-status"><span className="status-dot" />available to learn</div>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} data-testid="button-mobile-menu" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <a href="#about" onClick={() => setMenuOpen(false)} data-testid="link-mobile-about">01 / about</a>
            <a href="#skills" onClick={() => setMenuOpen(false)} data-testid="link-mobile-skills">02 / skills</a>
            <a href="#projects" onClick={() => setMenuOpen(false)} data-testid="link-mobile-projects">03 / projects</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} data-testid="link-mobile-contact">04 / contact</a>
          </nav>
        )}
      </header>

      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow reveal">a curious mind on the web</div>
          <h1 id="hero-title" className="reveal delay-1">
            <span>Surya</span>
            <span className="outline">Pratap</span>
          </h1>
          <p className="hero-lede reveal delay-2">
            AI &amp; Web Development Enthusiast. Learning in public, building
            with care, and staying close to the fundamentals.
          </p>
          <div className="hero-actions reveal delay-3">
            <button className="primary-link" onClick={() => scrollTo("contact")} data-testid="button-start-conversation">
              Start a conversation <ArrowDownRight size={15} />
            </button>
            <a className="text-link" href="#projects" data-testid="link-see-work">
              See what&apos;s next <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="hero-aside">
          <div className="signal-graphic" aria-label="Abstract signal graphic">
            <span className="signal-label top">/ curiosity.exe</span>
            <span className="signal-label bottom">STATUS: EXPLORING</span>
            <span className="signal-orbit" />
            <span className="signal-orbit" />
            <span className="signal-core" />
          </div>
          <div className="scroll-cue"><span>scroll to inspect</span><span className="scroll-line" /><span>00 / 04</span></div>
        </div>
      </section>

      <section id="about" className="section" aria-labelledby="about-title">
        <Reveal className="section-heading">
          <span className="section-number">01 — context</span>
          <h2 id="about-title" className="section-title">A workbench for ideas that are <em>worth following.</em></h2>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-copy delay-1">
            <p>
              I&apos;m Surya Pratap, an AI and web development enthusiast who
              enjoys understanding how things work before deciding how they
              should look.
            </p>
            <p>
              My interests sit where thoughtful interfaces meet useful
              technology: clean structure, clear logic, and the small details
              that make a digital experience feel human.
            </p>
          </Reveal>
          <Reveal className="about-aside delay-2">
            <div className="aside-label">what guides the work</div>
            <div className="principle"><span className="principle-index">01</span><span>Stay curious longer.</span></div>
            <div className="principle"><span className="principle-index">02</span><span>Make complexity legible.</span></div>
            <div className="principle"><span className="principle-index">03</span><span>Ship, then keep learning.</span></div>
          </Reveal>
        </div>
      </section>

      <section id="skills" className="section" aria-labelledby="skills-title">
        <Reveal className="section-heading">
          <span className="section-number">02 — toolkit</span>
          <h2 id="skills-title" className="section-title">The building blocks I reach for when <em>making sense of a problem.</em></h2>
        </Reveal>
        <div className="skills-layout">
          <Reveal className="skills-intro delay-1">
            <p>Not a list of buzzwords. A growing set of tools for turning questions into working things.</p>
          </Reveal>
          <Reveal className="skills-list delay-2">
            {skills.map((skill, index) => (
              <div className="skill-row" key={skill.name} data-testid={`skill-${index}`}>
                <span className="skill-name">{skill.name}</span>
                <span className="skill-meta">{skill.detail}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="projects" className="section" aria-labelledby="projects-title">
        <Reveal className="section-heading">
          <span className="section-number">03 — field notes</span>
          <h2 id="projects-title" className="section-title">The first releases are <em>on their way.</em></h2>
        </Reveal>
        <Reveal className="projects-panel delay-1">
          <div className="project-signal" aria-hidden="true" />
          <div className="project-copy">
            <span className="project-tag">work in progress</span>
            <h3>Projects are coming soon.</h3>
            <p>
              This space is reserved for experiments, useful tools, and things
              learned by building them. Check back as the work moves from
              sketch to screen.
            </p>
            <a className="text-link" href="#contact" data-testid="link-projects-contact">
              Ask what I&apos;m exploring <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
      </section>

      <section id="contact" className="section contact-section" aria-labelledby="contact-title">
        <Reveal className="contact-box">
          <h2 id="contact-title">Let&apos;s keep the <span>signal</span> going.</h2>
          <div className="contact-details">
            <p>
              Have a thoughtful question, an interesting problem, or a reason
              to compare notes? Reach out through the placeholders below — they
              are ready to be replaced with the real links.
            </p>
            <div className="contact-link-row">
              <span>email</span>
              <a href={`mailto:${placeholderEmail}`} data-testid="link-email-placeholder">{placeholderEmail}</a>
              <button className="copy-button" onClick={copyEmail} data-testid="button-copy-email" aria-label="Copy placeholder email">
                {copied ? "copied" : <Copy size={13} />}
              </button>
            </div>
            <div className="contact-link-row">
              <span>linkedin</span>
              <a href="https://www.linkedin.com/in/replace-with-profile" target="_blank" rel="noreferrer" data-testid="link-linkedin-placeholder">replace-with-profile</a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="footer">
        <span><span className="footer-mark">SP</span> / Surya Pratap</span>
        <span>made with curiosity · 2025</span>
        <span>04 / end of signal</span>
      </footer>
    </main>
  );
}

function App() {
  return <Home />;
}

export default App;
