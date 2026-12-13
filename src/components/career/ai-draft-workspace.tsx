import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, Check, Clipboard, LoaderCircle, ShieldCheck, Sparkles } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { generateCareerDraft } from "@/lib/career-ai.functions";
import type { CareerDraftInput } from "@/lib/career-ai.schema";

type DraftKind = CareerDraftInput["kind"];

type AiDraftWorkspaceProps = {
  kind: DraftKind;
  title: string;
  description: string;
  eyebrow: string;
  actionLabel: string;
  outputTitle: string;
  children: ReactNode;
};

export function AiDraftWorkspace({
  kind,
  title,
  description,
  eyebrow,
  actionLabel,
  outputTitle,
  children,
}: AiDraftWorkspaceProps) {
  const invokeDraft = useServerFn(generateCareerDraft);
  const mutation = useMutation({ mutationFn: invokeDraft });
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = toDraftInput(kind, new FormData(event.currentTarget));
    setError("");
    setCopyMessage("");
    mutation.mutate(
      { data: input },
      {
        onSuccess: (result) => {
          if (result.ok) {
            setDraft(result.text);
          } else {
            if (result.partialText) setDraft(result.partialText);
            setError(result.message);
          }
        },
        onError: () => setError("We couldn’t reach the drafting service. Your form is still here; please check your connection before trying again."),
      },
    );
  }

  function handleReset() {
    setDraft("");
    setError("");
    setCopyMessage("");
    mutation.reset();
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      setCopyMessage("Draft copied to clipboard.");
    } catch {
      setCopyMessage("Clipboard access isn’t available here. Select the draft text to copy it.");
    }
  }

  return (
    <div className="page-content feature-page">
      <div className="page-heading feature-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-description">{description}</p>
        </div>
        <span className="feature-badge"><Sparkles size={16} aria-hidden="true" /> AI-assisted drafting</span>
      </div>

      <div className="privacy-callout">
        <ShieldCheck size={19} aria-hidden="true" />
        <p><strong>Drafts are not saved by CareerCraft.</strong> When you generate, the details in this form are sent securely to the AI service. Skip sensitive personal information and verify every factual claim.</p>
      </div>

      <div className="workspace-grid">
        <form className="workspace-card input-card" onSubmit={handleSubmit} onReset={handleReset}>
          <div className="card-heading">
            <span className="step-label">01 / ADD YOUR DETAILS</span>
            <h2>Start with what’s true</h2>
            <p>Fields marked optional can be left blank; the AI should not fill in missing facts.</p>
          </div>
          <div className="form-fields">{children}</div>
          {error && <div className="status-message status-error" role="alert"><AlertCircle size={17} aria-hidden="true" /><span>{error}</span></div>}
          <div className="form-actions">
            <button type="submit" className="button button-primary" disabled={mutation.isPending}>
              {mutation.isPending ? <><LoaderCircle size={16} className="spin" aria-hidden="true" /> Creating draft…</> : <>{actionLabel} <Sparkles size={15} aria-hidden="true" /></>}
            </button>
            <button type="reset" className="button button-quiet" disabled={mutation.isPending}>Clear</button>
          </div>
          {mutation.isPending && <p className="pending-note" role="status">Writing a first draft from the details you provided. This can take a few moments.</p>}
        </form>

        <section className="workspace-card output-card" aria-labelledby="draft-title">
          <div className="output-heading">
            <div>
              <span className="step-label">02 / REVIEW AND EDIT</span>
              <h2 id="draft-title">{outputTitle}</h2>
            </div>
            {draft && <button type="button" className="icon-button" onClick={copyDraft} aria-label="Copy generated draft"><Clipboard size={17} aria-hidden="true" /></button>}
          </div>
          {draft ? (
            <textarea
              className="draft-editor"
              aria-label="Generated draft"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              spellCheck
            />
          ) : (
            <div className={`empty-draft ${mutation.isPending ? "empty-draft-pending" : ""}`} aria-live="polite">
              {mutation.isPending ? (
                <><span className="loading-orbit"><LoaderCircle size={24} className="spin" aria-hidden="true" /></span><h3>Finding the right words</h3><p>Your draft will appear here as soon as it’s ready.</p></>
              ) : (
                <><span className="empty-icon"><Sparkles size={21} aria-hidden="true" /></span><h3>Your draft will appear here</h3><p>Generated text is a starting point. Edit it to sound like you and confirm every detail is accurate.</p></>
              )}
            </div>
          )}
          {copyMessage && <p className="copy-feedback" role="status">{copyMessage}</p>}
          {draft && <div className="draft-reminder"><Check size={16} aria-hidden="true" /><span>Review every name, date, credential, and claim before sharing.</span></div>}
        </section>
      </div>
    </div>
  );
}

function toDraftInput(kind: DraftKind, data: FormData): CareerDraftInput {
  switch (kind) {
    case "cv":
      return {
        kind,
        fullName: readField(data, "fullName"),
        targetRole: readField(data, "targetRole"),
        background: readField(data, "background"),
        skills: readField(data, "skills"),
        education: readField(data, "education"),
        experience: readField(data, "experience"),
      };
    case "coverLetter":
      return {
        kind,
        fullName: readField(data, "fullName"),
        company: readField(data, "company"),
        role: readField(data, "role"),
        evidence: readField(data, "evidence"),
        jobDescription: readField(data, "jobDescription"),
      };
    case "email": {
      const toneValue = readField(data, "tone");
      const tone = toneValue === "warm" || toneValue === "concise" ? toneValue : "formal";
      return {
        kind,
        recipient: readField(data, "recipient"),
        roleCompany: readField(data, "roleCompany"),
        purposeDetails: readField(data, "purposeDetails"),
        tone,
      };
    }
  }
}

function readField(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}