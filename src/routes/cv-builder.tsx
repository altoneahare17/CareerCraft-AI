import { createFileRoute } from "@tanstack/react-router";

import { AiDraftWorkspace } from "@/components/career/ai-draft-workspace";
import { TextAreaField, TextField } from "@/components/career/form-fields";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/cv-builder")({
  head: () => ({
    meta: pageMeta(
      "CV Builder | CareerCraft AI",
      "Create an editable, ATS-readable CV draft using only your real background, education, skills, and experience.",
    ),
  }),
  component: CvBuilderPage,
});

function CvBuilderPage() {
  return (
    <AiDraftWorkspace
      kind="cv"
      title="CV Builder"
      description="Give your experience a clear structure. The draft stays editable, and missing details are never filled in for you."
      eyebrow="BUILD YOUR STORY"
      actionLabel="Generate CV draft"
      outputTitle="Your CV draft"
    >
      <div className="form-grid">
        <TextField name="fullName" label="Full name" placeholder="e.g. Alex Morgan" autoComplete="name" required maxLength={120} />
        <TextField name="targetRole" label="Target role" placeholder="e.g. Junior IT Support" required maxLength={160} />
      </div>
      <TextAreaField name="background" label="Professional summary or background" placeholder="Education, strengths, certifications, and the kind of role you’re pursuing" hint="Use your own words. The AI can improve clarity without adding new facts." required rows={4} maxLength={5000} />
      <TextField name="skills" label="Skills" placeholder="e.g. Customer support, troubleshooting, Microsoft 365" hint="Separate skills with commas or add one per line." required maxLength={2500} />
      <TextAreaField name="education" label="Education and certifications" placeholder="Qualification, institution, year, or certification" rows={3} maxLength={4000} />
      <TextAreaField name="experience" label="Projects, volunteering, or experience" placeholder="What you did, the tools you used, and any outcomes you can verify" rows={4} maxLength={6000} />
    </AiDraftWorkspace>
  );
}