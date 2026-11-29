import type { Metadata } from "next";
import Link from "next/link";
import TokenExplorer from "@/components/TokenExplorer";

export const metadata: Metadata = {
  title: "Token Explorer | Chirag Tank",
  description:
    "Explore how text is tokenized with common OpenAI model encodings using tiktoken.",
};

export default function TokenizerLabPage() {
  return (
    <main className="projects-page lab-page">
      <nav className="projects-nav" aria-label="Main navigation">
        <Link href="/" className="projects-logo" aria-label="Chirag Tank home">
          CT<span>.</span>
        </Link>
        <div className="projects-nav-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <a href="mailto:tankchirag22@gmail.com" className="projects-contact-link">
            Contact ↗
          </a>
        </div>
      </nav>

      <Link href="/projects#ai-projects" className="case-study-back-link">
        ← Back to AI projects
      </Link>

      <section className="lab-hero">
        <span className="section-label">AI LABS / 01</span>
        <h1>Token Explorer.</h1>
        <p>
          See how text becomes tokens across common OpenAI model encodings.
          This tool runs `tiktoken` in a Python backend function.
        </p>
      </section>

      <TokenExplorer />

      <section className="lab-notes">
        <div>
          <span className="section-label">HOW IT WORKS</span>
          <h2>One text. Different encodings.</h2>
        </div>
        <p>
          Tokens are the units a language model reads. The selected model maps
          to an encoding, which produces token IDs that can be decoded back to
          the original text. This lab makes that process visible without making
          a model API call.
        </p>
      </section>

      <footer className="projects-page-footer">
        <Link href="/projects#ai-projects" className="projects-back-link">← Back to AI projects</Link>
        <span>Chirag Tank — Portfolio · 2026</span>
      </footer>
    </main>
  );
}
