import { createFileRoute } from "@tanstack/react-router";

import { AiDraftWorkspace } from "@/components/career/ai-draft-workspace";
import { SelectField, TextAreaField, TextField } from "@/components/career/form-fields";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/professional-email")({
  head: () => ({
    meta: pageMeta(
      "Professional Email Generator | CareerCraft AI",
      "Write a concise application or follow-up email with a subject line and a tone that fits your audience.",
    ),
  }),
  component: ProfessionalEmailPage,
});

function ProfessionalEmailPage() {
  return (
    <AiDraftWorkspace
      kind="email"
      title="Professional Email Generator"
      description="Create a clear application or follow-up email with a useful subject line and a tone that feels right."
      eyebrow="START THE CONVERSATION"
      actionLabel="Generate email"
      outputTitle="Your email draft"
    >
      <TextField name="recipient" label="Recipient or hiring team" placeholder="e.g. Hiring Manager" required maxLength={180} />
      <TextField name="roleCompany" label="Role and company" placeholder="e.g. Junior Analyst at Northstar Studio" required maxLength={220} />
      <TextAreaField name="purposeDetails" label="Purpose and details" placeholder="Applying, following up, attaching a CV, or asking a question" hint="Only mention an attachment or previous conversation if it is true." required rows={5} maxLength={3000} />
      <SelectField name="tone" label="Tone" defaultValue="formal">
        <option value="formal">Formal and polished</option>
        <option value="warm">Warm and professional</option>
        <option value="concise">Concise</option>
      </SelectField>
    </AiDraftWorkspace>
  );
}