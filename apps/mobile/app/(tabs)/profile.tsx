import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import { ProfileForm } from "@/components/ProfileForm";
import { useUser, useAuth } from "@clerk/clerk-expo";
import { useEffect, useState } from "react";
import { api, type BuyerProfileFormData } from "@equimatch/shared";

export default function ProfileScreen() {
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
            mustHaveTraits: profile.mustHaveTraits,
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
        ? (Array.isArray(data.mustHaveTraits) ? data.mustHaveTraits : String(data.mustHaveTraits).split(",").map((t) => t.trim()).filter(Boolean))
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
      router.replace("/(tabs)/matches");
    } catch (e) {
      console.error(e);
      alert("Failed to save profile.");
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) return <View className="flex-1 items-center justify-center p-6"><Text className="text-stone">Loading...</Text></View>;
  if (!user) {
    router.replace("/sign-in");
    return null;
  }

  return (
    <View className="flex-1 p-6">
      <Text className="text-xl font-bold text-charcoal">Buyer Profile</Text>
      <Text className="mt-2 text-stone">Tell us what you&apos;re looking for.</Text>
      {defaults === null ? (
        <Text className="mt-8 text-stone">Loading profile...</Text>
      ) : (
        <ProfileForm defaultValues={defaults ?? undefined} onSubmit={handleSubmit} isLoading={loading} />
      )}
    </View>
  );
}
