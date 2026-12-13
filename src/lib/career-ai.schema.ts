import { z } from "zod";

const shortRequired = (limit: number) => z.string().trim().min(1).max(limit);
const optionalText = (limit: number) => z.string().trim().max(limit);

export const careerDraftInputSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("cv"),
    fullName: shortRequired(120),
    targetRole: shortRequired(160),
    background: z.string().trim().min(8).max(5000),
    skills: z.string().trim().min(2).max(2500),
    education: optionalText(4000),
    experience: optionalText(6000),
  }),
  z.object({
    kind: z.literal("coverLetter"),
    fullName: shortRequired(120),
    company: shortRequired(180),
    role: shortRequired(180),
    evidence: z.string().trim().min(8).max(6000),
    jobDescription: optionalText(6000),
  }),
  z.object({
    kind: z.literal("email"),
    recipient: shortRequired(180),
    roleCompany: shortRequired(220),
    purposeDetails: z.string().trim().min(5).max(3000),
    tone: z.enum(["formal", "warm", "concise"]),
  }),
]);

export type CareerDraftInput = z.infer<typeof careerDraftInputSchema>;