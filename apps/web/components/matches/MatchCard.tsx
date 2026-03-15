"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ExternalLink, Truck } from "lucide-react";
import type { MatchResult } from "@equimatch/shared";

interface MatchCardProps {
  match: MatchResult;
  onTransportEstimate?: (from: string, to: string) => void;
}

export function MatchCard({ match, onTransportEstimate }: MatchCardProps) {
  const [imgIndex, setImgIndex] = useState(0);
  const { horse, score, explanation, strengths, considerations, sellerQuestions, transportEstimate } = match;
  const images = horse.images?.length ? horse.images : ["/placeholder-horse.jpg"];

  const prev = () => setImgIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setImgIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-video bg-sand/20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[imgIndex]}
          alt={horse.title}
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://placehold.co/600x400/F5F0E6/6B6B6B?text=No+Image";
          }}
        />
        <div className="absolute left-2 top-2 rounded-full bg-saddle/90 px-3 py-1 text-sm font-semibold text-cream">
          {score}% match
        </div>
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-charcoal/50 p-2 text-cream hover:bg-charcoal/70"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-charcoal/50 p-2 text-cream hover:bg-charcoal/70"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
          {images.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${i === imgIndex ? "bg-cream" : "bg-cream/50"}`}
            />
          ))}
        </div>
      </div>
      <CardHeader className="pb-2">
        <h3 className="font-display text-lg font-semibold text-charcoal">{horse.title}</h3>
        <div className="flex flex-wrap gap-2 text-sm text-stone">
          {horse.breed && <span>{horse.breed}</span>}
          {horse.age != null && <span>• {horse.age}yo</span>}
          {horse.height != null && <span>• {horse.height}cm</span>}
          {horse.price != null && <span>• ${horse.price.toLocaleString()}</span>}
          {horse.state && <span>• {horse.state}</span>}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-charcoal">{explanation}</p>
        {strengths?.length > 0 && (
          <div>
            <p className="text-xs font-medium uppercase text-stone">Strengths</p>
            <ul className="mt-1 list-inside list-disc text-sm text-charcoal">
              {strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
        {considerations?.length > 0 && (
          <div>
            <p className="text-xs font-medium uppercase text-stone">Considerations</p>
            <ul className="mt-1 list-inside list-disc text-sm text-charcoal">
              {considerations.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        )}
        {transportEstimate && (
          <div className="rounded-lg bg-mint/20 p-3">
            <p className="flex items-center gap-2 text-sm font-medium text-pasture">
              <Truck className="h-4 w-4" />
              Transport estimate: {horse.state} → your location
            </p>
            <p className="mt-1 text-sm text-charcoal">
              ${transportEstimate.estimatedCostMin.toLocaleString()} – $
              {transportEstimate.estimatedCostMax.toLocaleString()} {transportEstimate.currency}
            </p>
          </div>
        )}
        {sellerQuestions?.length > 0 && (
          <div>
            <p className="text-xs font-medium uppercase text-stone">Questions for seller</p>
            <ul className="mt-1 space-y-1 text-sm text-charcoal">
              {sellerQuestions.map((q, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-pasture">•</span>
                  {q}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex gap-2 pt-2">
          <a
            href={horse.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
          >
            <Button size="sm" className="gap-2">
              <ExternalLink className="h-4 w-4" />
              View listing
            </Button>
          </a>
          {horse.state && onTransportEstimate && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onTransportEstimate(horse.state!, "NSW")}
            >
              Transport estimate
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
