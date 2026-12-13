import { createServerFn } from "@tanstack/react-start";

import { careerDraftInputSchema } from "@/lib/career-ai.schema";
import { generateCareerDraftOnServer } from "@/lib/career-ai.server";

export const generateCareerDraft = createServerFn({ method: "POST" })
  .inputValidator((input) => careerDraftInputSchema.parse(input))
  .handler(async ({ data }) => generateCareerDraftOnServer(data));