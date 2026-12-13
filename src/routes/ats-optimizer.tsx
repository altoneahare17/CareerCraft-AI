import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Copy, SearchCheck, ShieldCheck } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { TextAreaField } from "@/components/career/form-fields";
import { analyzeKeywordOverlap, type KeywordOverlap } from "@/lib/ats-analysis";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/ats-optimizer")({
  head: () => ({
    meta: pageMeta(
      "ATS CV Optimizer | CareerCraft AI",
      "Compare CV wording with a job description using a transparent, private keyword-overlap estimate—not a guaranteed ATS score.",
    ),
  }),
  component: AtsOptimizerPage,
});

function AtsOptimizerPage() {
  const [analysis, setAnalysis] = useState<KeywordOverlap | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const cv = readField(data, "cvText");
    const jobDescription = readField(data, "jobDescription");

    if (!cv || !jobDescription) {
      setAnalysis(null);
      setError("Add both your CV text and the job description to compare them.");
      return;
    }

    setCopied(false);
    setError("");
    setAnalysis(analyzeKeywordOverlap(cv, jobDescription));
  }

  function handleReset() {
    setAnalysis(null);
    setError("");
    setCopied(false);
  }

  async function copyAnalysis() {
    if (!analysis) return;
    const text = [
      `Keyword overlap estimate: ${analysis.percentage}% (${analysis.matched.length} of ${analysis.total} terms)`,
      `Found in CV: ${analysis.matched.join(", ") || "None"}`,
      `Terms to review: ${analysis.missing.join(", ") || "None"}`,
      "This is not a guaranteed ATS score. Only include terms that accurately describe your experience.",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setError("Clipboard access isn’t available here. You can select and copy the analysis manually.");
    }
  }

  return (
    <div className="page-content feature-page">
      <div className="page-heading feature-heading">
        <div>
          <p className="eyebrow">COMPARE WITH CARE</p>
          <h1>ATS CV Optimizer</h1>
          <p className="page-description">
            See which job-description terms are already in your CV, and which ones may be worth reviewing.
          </p>
        </div>
        <span className="feature-badge"><SearchCheck size={16} aria-hidden="true" /> Private keyword check</span>
      </div>

      <div className="privacy-callout local-callout">
        <ShieldCheck size={19} aria-hidden="true" />
        <p><strong>This comparison runs in your browser.</strong> Your CV and job description are not sent to the AI service or saved by CareerCraft.</p>
      </div>

      <div className="workspace-grid ats-grid">
        <form className="workspace-card input-card" onSubmit={handleSubmit} onReset={handleReset}>
          <div className="card-heading">
            <span className="step-label">01 / ADD YOUR MATERIAL</span>
            <h2>Compare your wording</h2>
            <p>Paste plain text for the clearest comparison.</p>
          </div>
          <TextAreaField name="cvText" label="Your CV text" placeholder="Paste your CV or the relevant skills and experience" required rows={10} maxLength={12000} />
          <TextAreaField name="jobDescription" label="Job description" placeholder="Paste the job advert or requirements" required rows={10} maxLength={12000} />
          {error && <div className="status-message status-error" role="alert">{error}</div>}
          <div className="form-actions">
            <button type="submit" className="button button-primary">Analyze match <ArrowRight size={16} aria-hidden="true" /></button>
            <button type="reset" className="button button-quiet">Clear</button>
          </div>
        </form>

        <section className="workspace-card output-card" aria-labelledby="analysis-title">
          <div className="output-heading">
            <div>
              <span className="step-label">02 / REVIEW THE COMPARISON</span>
              <h2 id="analysis-title">Keyword overlap</h2>
            </div>
            {analysis && <button type="button" className="icon-button" onClick={copyAnalysis} aria-label="Copy keyword analysis"><Copy size={17} aria-hidden="true" /></button>}
          </div>
          {analysis ? (
            <div className="analysis-result" aria-live="polite">
              <div className="analysis-score-row">
                <div>
                  <span className="analysis-percent">{analysis.percentage}<span>%</span></span>
                  <p className="analysis-label">keyword overlap estimate</p>
                </div>
                <p className="analysis-count">{analysis.matched.length} of {analysis.total} recognized terms found</p>
              </div>
              <div className="progress-track" role="progressbar" aria-label="Keyword overlap estimate" aria-valuemin={0} aria-valuemax={100} aria-valuenow={analysis.percentage}>
                <span className="progress-fill" style={{ width: `${analysis.percentage}%` }} />
              </div>
              <p className="estimate-disclaimer">A simple wording comparison—not a real ATS score, hiring prediction, or guarantee of how an employer’s system will rank you.</p>
              <KeywordList title="Found in your CV" terms={analysis.matched} tone="matched" />
              <KeywordList title="Terms to review" terms={analysis.missing} tone="review" />
              <div className="truth-reminder"><Check size={17} aria-hidden="true" /><span>Only add or reword a term if it accurately reflects your real experience.</span></div>
              {copied && <p className="copy-feedback" role="status">Analysis copied.</p>}
            </div>
          ) : (
            <div className="empty-analysis">
              <span className="empty-icon"><SearchCheck size={23} aria-hidden="true" /></span>
              <h3>Your comparison will appear here</h3>
              <p>We’ll check for overlapping terms and show possible gaps to review—without calling them missing skills.</p>
              <div className="empty-analysis-note"><ShieldCheck size={15} aria-hidden="true" /> Your text stays in this browser.</div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function KeywordList({ title, terms, tone }: { title: string; terms: string[]; tone: "matched" | "review" }) {
  return (
    <section className="keyword-group">
      <div className="keyword-heading"><h3>{title}</h3><span>{terms.length}</span></div>
      {terms.length > 0 ? (
        <ul className={`keyword-list ${tone}`}>
          {terms.map((term) => <li key={term}>{term}</li>)}
        </ul>
      ) : (
        <p className="no-keywords">{tone === "matched" ? "No overlap found in the recognized terms." : "No additional terms were identified."}</p>
      )}
    </section>
  );
}

function readField(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}