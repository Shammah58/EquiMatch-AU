import { View, Text, FlatList, Image, Pressable, ActivityIndicator } from "react-native";
import { useUser, useAuth } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { api, type HorseListing, BREEDS, PURPOSES } from "@equimatch/shared";
import { Linking } from "react-native";

export default function HorsesScreen() {
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();
  const router = useRouter();
  const [horses, setHorses] = useState<HorseListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded || !user) return;
    const load = async () => {
      try {
        const token = await getToken();
        const data = await api.getHorses({}, token ?? undefined);
        setHorses(data ?? []);
      } catch {
        setHorses([]);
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

  return (
    <View className="flex-1 p-4">
      <Text className="mb-4 text-xl font-bold text-charcoal">All Horses</Text>
      <FlatList
        data={horses}
        keyExtractor={(h) => h.id}
        renderItem={({ item: h }) => (
          <View className="mb-4 overflow-hidden rounded-xl border border-sand/40 bg-linen">
            <Image
              source={{ uri: h.images?.[0] ?? "https://placehold.co/600x400/F5F0E6/6B6B6B?text=No+Image" }}
              className="aspect-video w-full"
              resizeMode="cover"
            />
            <View className="p-4">
              <Text className="font-semibold text-charcoal">{h.title}</Text>
              <Text className="mt-1 text-sm text-stone">
                {h.breed} {h.age != null && `• ${h.age}yo`} {h.price != null && `• $${h.price.toLocaleString()}`}
              </Text>
              <Pressable
                onPress={() => Linking.openURL(h.sourceUrl)}
                className="mt-3 rounded-lg border-2 border-saddle py-2"
              >
                <Text className="text-center font-semibold text-saddle">View listing</Text>
              </Pressable>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}
