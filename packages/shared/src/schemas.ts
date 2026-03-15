/**
 * EquiMatch AU - Zod Schemas
 * Shared validation across web and mobile
 */

import { z } from "zod";
import { BREEDS, PURPOSES, AUSTRALIAN_STATES, RIDER_LEVELS } from "./constants";

export const breedSchema = z.enum(BREEDS);
export const purposeSchema = z.enum(PURPOSES);
export const stateSchema = z.enum(AUSTRALIAN_STATES);
export const riderLevelSchema = z.enum(RIDER_LEVELS);

export const buyerProfileSchema = z.object({
  naturalLanguageDescription: z.string().optional(),
  breed: breedSchema,
  purposes: z.array(purposeSchema).min(1, "Select at least one purpose"),
  budgetMin: z.number().min(0).optional(),
  budgetMax: z.number().min(0).optional(),
  locationStates: z.array(stateSchema).min(1, "Select at least one location"),
  heightMin: z.number().min(80).max(220).optional(),
  heightMax: z.number().min(80).max(220).optional(),
  ageMin: z.number().min(0).max(35).optional(),
  ageMax: z.number().min(0).max(35).optional(),
  riderLevel: riderLevelSchema.optional(),
  mustHaveTraits: z.union([z.array(z.string()), z.string()]).optional().transform((v) => {
    if (!v) return undefined;
    if (Array.isArray(v)) return v;
    const arr = String(v).split(",").map((s) => s.trim()).filter(Boolean);
    return arr.length ? arr : undefined;
  }),
});

export type BuyerProfileFormData = z.infer<typeof buyerProfileSchema>;

export const searchFiltersSchema = z.object({
  breed: z.string().optional(),
  purposes: z.array(z.string()).optional(),
  budgetMin: z.number().optional(),
  budgetMax: z.number().optional(),
  states: z.array(z.string()).optional(),
  heightMin: z.number().optional(),
  heightMax: z.number().optional(),
  ageMin: z.number().optional(),
  ageMax: z.number().optional(),
  query: z.string().optional(),
});
