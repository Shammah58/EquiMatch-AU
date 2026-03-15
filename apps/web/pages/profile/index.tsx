import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { api, type BuyerProfileFormData } from "@equimatch/shared";
import { useAuth } from "@clerk/nextjs";

export default function ProfilePage() {
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [defaults, setDefaults] = useState<Partial<BuyerProfileFormData> | null>(null);

  useEffect(() => {
    if (!isLoaded || !user) return;
    const load = async () => {
      try {
        const token = await getToken();
        if (!token) return;
        const profile = await api.getProfile(user.id, token);
        if (profile) {
          setDefaults({
            naturalLanguageDescription: profile.naturalLanguageDescription ?? undefined,
            breed: profile.breed,
            purposes: profile.purposes,
            budgetMin: profile.budgetMin ?? undefined,
            budgetMax: profile.budgetMax ?? undefined,
            locationStates: profile.locationStates,
            heightMin: profile.heightMin ?? undefined,
            heightMax: profile.heightMax ?? undefined,
            ageMin: profile.ageMin ?? undefined,
            ageMax: profile.ageMax ?? undefined,
            riderLevel: profile.riderLevel ?? undefined,
            mustHaveTraits: profile.mustHaveTraits?.length ? profile.mustHaveTraits.join(", ") : undefined,
          });
        }
      } catch {
        setDefaults({});
      }
    };
    load();
  }, [user, isLoaded, getToken]);

  const handleSubmit = async (data: BuyerProfileFormData) => {
    if (!user) return;
    setLoading(true);
    try {
      const token = await getToken();
      if (!token) throw new Error("Not authenticated");
      const traits = data.mustHaveTraits
        ? String(data.mustHaveTraits).split(",").map((t) => t.trim()).filter(Boolean)
        : undefined;
      await api.upsertProfile(
        {
          userId: user.id,
          naturalLanguageDescription: data.naturalLanguageDescription,
          breed: data.breed,
          purposes: data.purposes,
          budgetMin: data.budgetMin,
          budgetMax: data.budgetMax,
          locationStates: data.locationStates,
          heightMin: data.heightMin,
          heightMax: data.heightMax,
          ageMin: data.ageMin,
          ageMax: data.ageMax,
          riderLevel: data.riderLevel,
          mustHaveTraits: traits,
        },
        token
      );
      router.push("/matches");
    } catch (e) {
      console.error(e);
      alert("Failed to save profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) return <div className="py-12 text-center text-stone">Loading...</div>;
  if (!user) {
    router.replace("/sign-in");
    return null;
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Buyer Profile</CardTitle>
          <p className="text-sm text-stone">
            Tell us what you&apos;re looking for. We use this to find your best matches.
          </p>
        </CardHeader>
        <CardContent>
          {defaults === null ? (
            <div className="py-8 text-center text-stone">Loading profile...</div>
          ) : (
            <ProfileForm defaultValues={defaults ?? undefined} onSubmit={handleSubmit} isLoading={loading} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
