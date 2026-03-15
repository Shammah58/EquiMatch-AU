/**
 * EquiMatch AU - Shared Constants
 * Used across web, mobile, and backend
 */

export const BREEDS = [
  "Any",
  "Warmblood",
  "Thoroughbred",
  "Australian Stock Horse",
  "Quarter Horse",
  "Arabian",
  "Pony (All breeds)",
  "Welsh Pony",
  "Shetland",
  "Clydesdale",
  "Appaloosa",
  "Paint Horse",
  "Standardbred",
  "Other",
] as const;

export type Breed = (typeof BREEDS)[number];

export const PURPOSES = [
  "Dressage",
  "Eventing",
  "Show Jumping",
  "Pony Club",
  "Trail Riding / Hacking",
  "Breeding",
  "Leisure / Pleasure",
  "Western Riding",
  "Endurance",
  "Showing / Halter",
  "Other",
] as const;

export type Purpose = (typeof PURPOSES)[number];

export const AUSTRALIAN_STATES = [
  "Anywhere",
  "NSW",
  "VIC",
  "QLD",
  "WA",
  "SA",
  "TAS",
  "NT",
  "ACT",
] as const;

export type AustralianState = (typeof AUSTRALIAN_STATES)[number];

export const RIDER_LEVELS = [
  "Beginner",
  "Novice",
  "Intermediate",
  "Advanced",
  "Professional",
] as const;

export type RiderLevel = (typeof RIDER_LEVELS)[number];

export const SUBSCRIPTION_TIERS = {
  FREE: {
    matchesPerDay: 3,
    visionScoring: false,
    exportEnabled: false,
  },
  PAID: {
    matchesPerDay: Infinity,
    visionScoring: true,
    exportEnabled: true,
  },
} as const;

export const PRICING = {
  monthlyPrice: 9.95,
  currency: "AUD",
} as const;

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
