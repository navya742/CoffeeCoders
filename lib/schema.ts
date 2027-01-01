import { z } from "zod";

export const RequirementItemSchema = z.object({
  id: z.string(),
  category: z.enum(["scope", "pages", "features", "timeline", "budget", "content", "other"]),
  label: z.string(),
  status: z.enum(["Confirmed", "Unclear", "Missing"]),
  quote: z.string().nullable(),
  reason: z.string(),
  question: z.string().nullable(),
});

export const BriefResponseSchema = z.object({
  items: z.array(RequirementItemSchema),
  deliverables: z.array(z.string()),
  questions: z.array(
    z.object({
      priority: z.enum(["High", "Medium", "Low"]),
      question: z.string(),
      linkedItemId: z.string().optional(),
    })
  ),
});

export type BriefResponse = z.infer<typeof BriefResponseSchema>;
export type RequirementItem = z.infer<typeof RequirementItemSchema> & {
  startIndex?: number;
  endIndex?: number;
  evidenceVerified?: boolean;
};