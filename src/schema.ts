import { z } from "zod";

export const AskResultSchema = z.object({
  summary: z.string().min(2).max(500), //short summary 2-500
  confidence: z.number().min(0).max(1), //0-1
});

/* 
 You need to create a structured output so that your model will 
 understand what I need to give in response
 */

export type AskResult = z.infer<typeof AskResultSchema>;
