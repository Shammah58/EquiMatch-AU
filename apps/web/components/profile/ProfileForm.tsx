"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BREEDS,
  PURPOSES,
  AUSTRALIAN_STATES,
  RIDER_LEVELS,
  buyerProfileSchema,
  type BuyerProfileFormData,
} from "@equimatch/shared";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface ProfileFormProps {
  defaultValues?: Partial<BuyerProfileFormData>;
  onSubmit: (data: BuyerProfileFormData) => void | Promise<void>;
  isLoading?: boolean;
}

export function ProfileForm({ defaultValues, onSubmit, isLoading }: ProfileFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BuyerProfileFormData>({
    resolver: zodResolver(buyerProfileSchema),
    defaultValues: {
      breed: "Any",
      purposes: [],
      locationStates: ["Anywhere"],
      ...defaultValues,
    },
  });

  const purposes = watch("purposes") ?? [];
  const locationStates = watch("locationStates") ?? [];

  const togglePurpose = (p: string) => {
    const next = purposes.includes(p)
      ? purposes.filter((x) => x !== p)
      : [...purposes, p];
    setValue("purposes", next, { shouldValidate: true });
  };

  const toggleState = (s: string) => {
    const next = locationStates.includes(s)
      ? locationStates.filter((x) => x !== s)
      : [...locationStates, s];
    setValue("locationStates", next, { shouldValidate: true });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div>
        <Label htmlFor="naturalLanguageDescription">Describe your ideal horse (optional)</Label>
        <textarea
          id="naturalLanguageDescription"
          {...register("naturalLanguageDescription")}
          placeholder="e.g. A quiet, experienced schoolmaster for dressage, around 16hh..."
          className="mt-2 min-h-[100px] w-full rounded-lg border border-stone/30 bg-linen px-3 py-2 text-sm placeholder:text-dust focus:outline-none focus:ring-2 focus:ring-pasture"
        />
      </div>

      <div>
        <Label>Breed</Label>
        <select
          {...register("breed")}
          className="mt-2 flex h-10 w-full rounded-lg border border-stone/30 bg-linen px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pasture"
        >
          {BREEDS.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div>
        <Label>Purpose (select all that apply)</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          {PURPOSES.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => togglePurpose(p)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                purposes.includes(p)
                  ? "bg-pasture text-cream"
                  : "bg-sand/30 text-charcoal hover:bg-sand/50"
              )}
            >
              {p}
            </button>
          ))}
        </div>
        {errors.purposes && (
          <p className="mt-1 text-sm text-red-600">{errors.purposes.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="budgetMin">Budget min ($)</Label>
          <Input id="budgetMin" type="number" {...register("budgetMin", { valueAsNumber: true })} />
        </div>
        <div>
          <Label htmlFor="budgetMax">Budget max ($)</Label>
          <Input id="budgetMax" type="number" {...register("budgetMax", { valueAsNumber: true })} />
        </div>
      </div>

      <div>
        <Label>Location (select states)</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          {AUSTRALIAN_STATES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleState(s)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                locationStates.includes(s)
                  ? "bg-saddle text-cream"
                  : "bg-sand/30 text-charcoal hover:bg-sand/50"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        {errors.locationStates && (
          <p className="mt-1 text-sm text-red-600">{errors.locationStates.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="heightMin">Height min (cm)</Label>
          <Input id="heightMin" type="number" {...register("heightMin", { valueAsNumber: true })} />
        </div>
        <div>
          <Label htmlFor="heightMax">Height max (cm)</Label>
          <Input id="heightMax" type="number" {...register("heightMax", { valueAsNumber: true })} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="ageMin">Age min</Label>
          <Input id="ageMin" type="number" {...register("ageMin", { valueAsNumber: true })} />
        </div>
        <div>
          <Label htmlFor="ageMax">Age max</Label>
          <Input id="ageMax" type="number" {...register("ageMax", { valueAsNumber: true })} />
        </div>
      </div>

      <div>
        <Label>Rider level</Label>
        <select
          {...register("riderLevel")}
          className="mt-2 flex h-10 w-full rounded-lg border border-stone/30 bg-linen px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pasture"
        >
          <option value="">Select...</option>
          {RIDER_LEVELS.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      <div>
        <Label htmlFor="mustHaveTraits">Must-have traits (comma-separated)</Label>
        <Input
          id="mustHaveTraits"
          placeholder="e.g. quiet, good to float, no vices"
          {...register("mustHaveTraits")}
        />
        <p className="mt-1 text-xs text-stone">We&apos;ll parse these for matching</p>
      </div>

      <Button type="submit" size="lg" disabled={isLoading}>
        {isLoading ? "Saving..." : "Save Profile"}
      </Button>
    </form>
  );
}
