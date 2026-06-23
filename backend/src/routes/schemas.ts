import { z } from "zod";
import type { LeadSearchConfig, LeadSource } from "../agents/lead-generator/types";

export const leadSearchSchema = z.object({
  categories: z
    .array(z.string().min(1))
    .min(1, "At least one category is required"),
  location: z.string().min(1, "Location is required"),
  maxResults: z.number().int().positive().max(200).optional().default(50),
  sources: z
    .array(z.enum(["google_maps", "instagram", "yelp"]))
    .optional()
    .default(["google_maps", "instagram", "yelp"]),
  minRating: z.number().min(1).max(5).optional(),
  analyzeWebsites: z.boolean().optional().default(true),
}) satisfies z.ZodType<LeadSearchConfig & { analyzeWebsites?: boolean }>;

export type LeadSearchInput = z.infer<typeof leadSearchSchema>;

// Validation for creating a manual lead
export const manualLeadSchema = z.object({
  businessName: z.string().min(1, "Business name is required"),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  websiteUrl: z.string().url().optional().or(z.literal("")),
  category: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
  notes: z.string().optional(),
});