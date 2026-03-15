import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { useUser, useAuth } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { api, type MatchResult } from "@equimatch/shared";
import { MatchCard } from "@/components/MatchCard";
import { Link } from "expo-router";

export default function MatchesScreen() {
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();
  const router = useRouter();
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded || !user) return;
    const load = async () => {
      try {
        const token = await getToken();
        const data = await api.getMatches(user.id, 20, token ?? undefined);
        setMatches(data ?? []);
      } catch {
        setMatches([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user, isLoaded, getToken]);

  if (!isLoaded) return <View className="flex-1 items-center justify-center p-6"><Text className="text-stone">Loading...</Text></View>;
  if (!user) {
    router.replace("/sign-in");
    return null;
  }

  if (loading) return <View className="flex-1 items-center justify-center p-6"><ActivityIndicator color="#5C4033" /></View>;

  if (matches.length === 0) {
    return (
      <View className="flex-1 p-6">
        <Text className="text-lg text-stone">No matches yet.</Text>
        <Text className="mt-2 text-stone">Set up your buyer profile to get recommendations.</Text>
        <Link href="/(tabs)/profile" className="mt-4 rounded-lg bg-saddle py-3">
          <Text className="text-center font-semibold text-cream">Create Profile</Text>
        </Link>
      </View>
    );
  }

  return (
    <View className="flex-1 p-4">
      <FlatList
        data={matches}
        keyExtractor={(m) => m.horseId}
        renderItem={({ item }) => <MatchCard match={item} />}
        contentContainerStyle={{ gap: 16, paddingBottom: 24 }}
      />
    </View>
  );
}
