import Image from "next/image";
import Link from "next/link";
import BackendStatus from "@/components/BackendStatus";
import CopyEmailButton from "@/components/CopyEmailButton";
import ContactForm from "@/components/ContactForm";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/tankify",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/chirag-tank-a64072205/",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Chirag_T002/",
  },
  {
    label: "Email",
    href: "mailto:tankchirag22@gmail.com",
  },
];

const projectPreviews = [
  {
    label: "EDGE AI / SMART METER",
    href: "/projects#ai-projects",
    accessibleName: "View the Edge AI Smart Meter Reading System project",
    visual: "meter",
  },
  {
    label: "LIFELINK / DJANGO DEMO",
    href: "/projects#lifelink",
    accessibleName: "View the LifeLink blood donation demo project",
    visual: "lifelink",
  },
  {
    label: "SHOP NOW / E-COMMERCE",
    href: "/projects#shop-now",
    accessibleName: "View the Shop Now full-stack e-commerce project",
    visual: "shop-now",
  },
];

export default function Home() {
  return (
    <main className="portfolio">
      <nav className="about-nav" aria-label="Main navigation">
        <Link href="/" className="about-logo" aria-label="Chirag Tank home">
          CT.
        </Link>

        <div className="about-nav-links">
          <span className="active" aria-current="page">
            Home
          </span>
          <Link href="/about">About me</Link>
          <Link href="/projects">Projects</Link>
          <a href="#contact" className="contact-link">
            Contact ↗
          </a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="hero-label">
            <span>SOFTWARE ENGINEER</span>
            <span>BASED IN INDIA</span>
          </div>

          <h1>
            Building things
            <br />
            that <span className="accent">matter.</span>
          </h1>

          <p className="intro">
            Hi, I&apos;m Chirag. I build software, explore AI, and turn complex
            problems into reliable systems.
          </p>

          <div className="hero-actions">
            <a aria-label="Explore Chirag's AI work" href="#ai-work" className="primary-button">
              Explore my AI work <span>↘</span>
            </a>

            <Link href="/about" className="secondary-button">
              More about me ↗
            </Link>

            <a
              aria-label="Download Chirag Tank's resume as a PDF"
              className="secondary-button"
              download="Chirag-Tank-Resume.pdf"
              href="/Chirag-Tank-Resume.pdf"
              title="Download resume PDF"
            >
              Download resume ↓
            </a>
          </div>
        </div>

        <div className="hero-portrait">
          <div className="hero-portrait-frame">
            <Image
              src="/chirag-portrait.png"
              alt="Portrait of Chirag Tank"
              fill
              priority
              sizes="(max-width: 700px) 90vw, 38vw"
              className="hero-portrait-image"
            />
            <div className="hero-portrait-overlay">
              <span>CHIRAG TANK</span>
              <p>SOFTWARE ENGINEER</p>
            </div>
          </div>
          <p className="hero-portrait-caption">BUILDING WHAT COMES NEXT</p>
        </div>
      </section>

      <section className="ticker" aria-label="Areas of interest">
        <span>SOFTWARE ENGINEERING</span>
        <span>✳</span>
        <span>ARTIFICIAL INTELLIGENCE</span>
        <span>✳</span>
        <span>SYSTEM DESIGN</span>
      </section>

      <section id="about" className="about-section">
        <div className="about-heading">
          <span className="section-label">01 / ABOUT</span>
          <h2>
            Curious by nature.
            <br />
            <span>Engineer by choice.</span>
          </h2>
        </div>
        <p>
          I enjoy building reliable systems, solving challenging engineering
          problems, and exploring the intersection of software and artificial
          intelligence.
        </p>
      </section>

      <section id="ai-work" className="ai-work-section">
        <div className="ai-work-heading">
          <span className="section-label">02 / AI IN PRACTICE</span>
          <h2>AI across the work I do.</h2>
          <p>
            Applied in teams. Explored through projects. Here&apos;s a snapshot
            of both.
          </p>
        </div>

        <div className="ai-work-layout">
          <div className="ai-work-experience">
            <span className="ai-work-column-label">PROFESSIONAL WORK</span>
            <article className="ai-work-item">
              <div className="ai-work-item-meta">
                <span>SALESFORCE · SOFTWARE DEVELOPMENT ENGINEER</span>
                <span>JUL 2024 — SEP 2025</span>
              </div>
              <h3>Agentic AI action workflow</h3>
              <p>
                Delivered a full-stack workflow that reduced a manual process
                from 20+ clicks to 2–4.
              </p>
            </article>
            <article className="ai-work-item">
              <div className="ai-work-item-meta">
                <span>VISA · SOFTWARE DEVELOPMENT ENGINEER</span>
                <span>NOV 2025 — PRESENT</span>
              </div>
              <h3>AI-powered product recommendations</h3>
              <p>
                Developed client clustering and peer-matching capabilities for
                explainable payment benchmarking.
              </p>
            </article>
          </div>

          <article className="ai-work-project">
            <div className="ai-work-column-label">ACADEMIC PROJECT · IIT (BHU)</div>
            <div className="ai-work-project-image">
              <Image
                alt="ESP32-CAM prototype mounted in front of an electricity meter"
                fill
                sizes="(max-width: 760px) 90vw, 38vw"
                src="/smart-meter-project.png"
              />
            </div>
            <div className="ai-work-project-copy">
              <h3>Edge AI Smart Meter Reading</h3>
              <p>
                Computer vision and compact models on an ESP32-CAM, with
                readings sent over LoRa.
              </p>
              <div className="ai-work-tags" aria-label="Project technologies">
                <span>FOMO</span>
                <span>YOLOv7</span>
                <span>OCR</span>
                <span>ESP32-CAM</span>
              </div>
              <Link href="/projects/edge-ai-meter">Technical deep dive ↗</Link>
            </div>
          </article>
        </div>
      </section>

      <section id="projects" className="projects-section">
        <span className="section-label">03 / SELECTED WORK</span>
        <h2>Things I&apos;ve built.</h2>
        <p className="projects-intro">
          Interesting problems deserve thoughtful solutions.
        </p>

        <div className="project-placeholders" aria-label="Project previews">
          {projectPreviews.map((project, index) => {
            const card = (
              <article
                className={`project-preview project-preview-${index + 1}`}
                key={project.label}
              >
                <div className={`project-art project-art--${project.visual}`} aria-hidden="true">
                  {project.visual === "meter" ? (
                    <Image
                      alt=""
                      className="project-preview-image"
                      fill
                      sizes="(max-width: 650px) 90vw, 30vw"
                      src="/smart-meter-project.png"
                    />
                  ) : project.visual === "lifelink" ? (
                    <>
                      <Image
                        alt=""
                        className="project-preview-image"
                        fill
                        sizes="(max-width: 650px) 90vw, 30vw"
                        src="/lifelink-home.png"
                      />
                      <span className="project-preview-logo">
                        <Image
                          alt=""
                          height={134}
                          src="/lifelink-logo.png"
                          width={296}
                        />
                      </span>
                    </>
                  ) : project.visual === "shop-now" ? (
                    <Image
                      alt=""
                      className="project-preview-image"
                      fill
                      sizes="(max-width: 650px) 90vw, 30vw"
                      src="/shop-now-project.svg"
                    />
                  ) : (
                    <>
                      <span />
                      <span />
                      <span />
                    </>
                  )}
                </div>
                <div className="project-preview-label">
                  <span>{project.label}</span>
                  <span aria-hidden="true">↗</span>
                </div>
              </article>
            );

            return project.href ? (
              <Link
                aria-label={project.accessibleName}
                className="project-preview-link"
                href={project.href}
                key={project.label}
              >
                {card}
              </Link>
            ) : (
              card
            );
          })}
        </div>
        <Link href="/projects" className="projects-more-link">
          Explore all projects ↗
        </Link>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-section-heading">
          <span className="section-label">04 / GET IN TOUCH</span>
          <h2>
            Let&apos;s start a
            <br />
            conversation.
          </h2>
          <p>Have a question, an idea, or just want to say hello? Send me a message.</p>
        </div>

        <ContactForm />
      </section>

      <footer className="footer">

        <div className="footer-links">
          {links.map((link) =>
            link.label === "Email" ? (
              <div className="footer-email-actions" key={link.label}>
                <a href={link.href}>Email ↗</a>
                <CopyEmailButton email="tankchirag22@gmail.com" />
              </div>
            ) : (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {link.label} ↗
              </a>
            ),
          )}
        </div>

        <p className="copyright">
          <span>© 2026 Chirag Tank</span>
          <BackendStatus />
        </p>
      </footer>
    </main>
  );
}
