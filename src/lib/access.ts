import { z } from "zod";

export const accessRequestSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  source: z.string().trim().min(1).max(40),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200).optional(),
});

export type AccessRequestInput = z.input<typeof accessRequestSchema>;
