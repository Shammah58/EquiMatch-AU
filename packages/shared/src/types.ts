/**
 * EquiMatch AU - Shared Types
 */

import type { Breed, Purpose, AustralianState, RiderLevel } from "./constants";

export interface BuyerProfile {
  id?: string;
  userId: string;
  naturalLanguageDescription?: string;
  breed: Breed;
  purposes: Purpose[];
  budgetMin?: number;
  budgetMax?: number;
  locationStates: AustralianState[];
  heightMin?: number; // cm
  heightMax?: number; // cm
  ageMin?: number;
  ageMax?: number;
  riderLevel?: RiderLevel;
  mustHaveTraits?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface HorseListing {
  id: string;
  externalId?: string;
  source: string;
  sourceUrl: string;
  title: string;
  description: string;
  breed?: string;
  age?: number;
  height?: number; // cm
  price?: number;
  location?: string;
  state?: string;
  images: string[];
  purposes?: string[];
  traits?: string[];
  scrapedAt: string;
  rawData?: Record<string, unknown>;
}

export interface MatchResult {
  horseId: string;
  horse: HorseListing;
  score: number; // 0-100
  explanation: string;
  strengths: string[];
  considerations: string[];
  sellerQuestions?: string[];
  transportEstimate?: TransportEstimate;
}

export interface TransportEstimate {
  fromState: string;
  toState: string;
  estimatedCostMin: number;
  estimatedCostMax: number;
  currency: string;
  notes?: string;
}

export interface MatchRequest {
  profileId: string;
  limit?: number;
}

export interface SearchFilters {
  breed?: string;
  purposes?: string[];
  budgetMin?: number;
  budgetMax?: number;
  states?: string[];
  heightMin?: number;
  heightMax?: number;
  ageMin?: number;
  ageMax?: number;
  query?: string;
}
