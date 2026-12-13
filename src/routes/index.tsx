import { ArrowRight, FileText, Mail, ScanSearch, Sparkles } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "CareerCraft AI | Your career application workspace",
      "Build a clearer CV, compare it with a role, and create thoughtful cover letters and application emails.",
    ),
  }),
  component: DashboardPage,
});

const tools = [
  {
    to: "/cv-builder",
    label: "CV Builder",
    description: "Shape your real experience into a clear, role-focused CV draft.",
    icon: FileText,
    tag: "AI-assisted",
  },
  {
    to: "/ats-optimizer",
    label: "ATS Optimizer",
    description: "Spot job-description terms that appear in your CV and terms to review.",
    icon: ScanSearch,
    tag: "Private keyword check",
  },
  {
    to: "/cover-letter",
    label: "Cover Letter",
    description: "Turn your evidence and the role details into a tailored first draft.",
    icon: Sparkles,
    tag: "AI-assisted",
  },
  {
    to: "/professional-email",
    label: "Professional Email",
    description: "Draft a polished application or follow-up email in your chosen tone.",
    icon: Mail,
    tag: "AI-assisted",
  },
] as const;

function DashboardPage() {
  return (
    <div className="page-content dashboard-page">
      <div className="page-heading dashboard-heading">
        <div>
          <p className="eyebrow">CAREER WORKSPACE</p>
          <h1>Your next move starts here.</h1>
          <p className="page-description">
            Practical tools to make every application more focused, more personal, and more you.
          </p>
        </div>
        <div className="workspace-count">
          <span className="count-number">04</span>
          <span>focused tools<br />one simple workspace</span>
        </div>
      </div>

      <section className="dashboard-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="hero-kicker"><span className="live-dot" /> AI-assisted, human-led</span>
          <h2 id="hero-title">Make your story<br />stand out for the <em>right reasons.</em></h2>
          <p>
            Start with your experience. Get a clear first draft. Keep every detail true to you.
          </p>
          <Link to="/cv-builder" className="button button-light">
            Start with your CV <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="hero-process" aria-label="A simple three-step workflow">
          <div className="process-row"><span className="process-number">01</span><span>Share what’s true</span><span className="process-check">✓</span></div>
          <div className="process-line" />
          <div className="process-row"><span className="process-number">02</span><span>Shape a stronger draft</span><span className="process-check">✓</span></div>
          <div className="process-line" />
          <div className="process-row"><span className="process-number">03</span><span>Review before you send</span><span className="process-check">✓</span></div>
          <p className="process-note">Your judgment is the final check.</p>
        </div>
      </section>

      <section className="tool-section" aria-labelledby="tools-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR TOOLKIT</p>
            <h2 id="tools-title">Choose a workspace</h2>
          </div>
          <p>Pick up wherever you are in your application journey.</p>
        </div>
        <div className="tool-grid">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <Link to={tool.to} className="tool-card" key={tool.label}>
                <div className="tool-card-top">
                  <span className="tool-icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                  <span className="tool-index">0{index + 1}</span>
                </div>
                <span className="tool-tag">{tool.tag}</span>
                <h3>{tool.label}</h3>
                <p>{tool.description}</p>
                <span className="tool-link">Open workspace <ArrowRight size={15} aria-hidden="true" /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="safety-card" aria-labelledby="safety-title">
        <div className="safety-icon"><Sparkles size={19} aria-hidden="true" /></div>
        <div>
          <p className="eyebrow">RESPONSIBLE AI</p>
          <h2 id="safety-title">A useful draft is still your draft.</h2>
          <p>
            CareerCraft doesn’t save applicant details. AI drafts use only what you share, but can still be wrong—verify names, dates, qualifications, and every claim before using them. Never add experience you don’t have.
          </p>
        </div>
        <span className="safety-note">Your facts. Your final say.</span>
      </section>
    </div>
  );
}