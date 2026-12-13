import { createFileRoute } from "@tanstack/react-router";

import { AiDraftWorkspace } from "@/components/career/ai-draft-workspace";
import { TextAreaField, TextField } from "@/components/career/form-fields";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/cover-letter")({
  head: () => ({
    meta: pageMeta(
      "Cover Letter Generator | CareerCraft AI",
      "Draft a concise, role-specific cover letter from your real strengths and evidence, with no invented claims.",
    ),
  }),
  component: CoverLetterPage,
});

function CoverLetterPage() {
  return (
    <AiDraftWorkspace
      kind="coverLetter"
      title="Cover Letter Generator"
      description="Connect your real evidence to the role. The AI can help with structure and tone, but it won’t make up achievements for you."
      eyebrow="MAKE THE CONNECTION"
      actionLabel="Generate cover letter"
      outputTitle="Your cover letter draft"
    >
      <div className="form-grid">
        <TextField name="fullName" label="Your name" placeholder="e.g. Alex Morgan" autoComplete="name" required maxLength={120} />
        <TextField name="company" label="Company" placeholder="Company name" required maxLength={180} />
      </div>
      <TextField name="role" label="Role you’re applying for" placeholder="e.g. Customer Support Associate" required maxLength={180} />
      <TextAreaField name="evidence" label="Relevant strengths and evidence" placeholder="Include skills, projects, education, or results you can verify" hint="Concrete examples make a stronger letter. Leave out anything you can’t support." required rows={5} maxLength={6000} />
      <TextAreaField name="jobDescription" label="Job-description details" placeholder="Optional: paste a few relevant responsibilities or requirements" rows={4} maxLength={6000} />
    </AiDraftWorkspace>
  );
}