import { View, Text, Image, Pressable, Linking, ScrollView } from "react-native";
import type { MatchResult } from "@equimatch/shared";

interface MatchCardProps {
  match: MatchResult;
}

export function MatchCard({ match }: MatchCardProps) {
  const { horse, score, explanation, strengths, considerations, sellerQuestions } = match;
  const images = horse.images?.length ? horse.images : ["https://placehold.co/600x400/F5F0E6/6B6B6B?text=No+Image"];

  return (
    <View className="overflow-hidden rounded-xl border border-sand/40 bg-linen">
      <View className="relative aspect-video bg-sand/20">
        <Image
          source={{ uri: images[0] }}
          className="h-full w-full"
          resizeMode="cover"
        />
        <View className="absolute left-2 top-2 rounded-full bg-saddle/90 px-3 py-1">
          <Text className="text-sm font-semibold text-cream">{score}% match</Text>
        </View>
      </View>
      <View className="p-4">
        <Text className="font-semibold text-charcoal">{horse.title}</Text>
        <Text className="mt-1 text-sm text-stone">
          {horse.breed} {horse.age != null && `• ${horse.age}yo`} {horse.price != null && `• $${horse.price.toLocaleString()}`}
        </Text>
        <Text className="mt-3 text-sm text-charcoal">{explanation}</Text>
        {strengths?.length > 0 && (
          <View className="mt-3">
            <Text className="text-xs font-medium uppercase text-stone">Strengths</Text>
            {strengths.map((s, i) => (
              <Text key={i} className="mt-1 text-sm text-charcoal">• {s}</Text>
            ))}
          </View>
        )}
        {sellerQuestions?.length > 0 && (
          <View className="mt-3">
            <Text className="text-xs font-medium uppercase text-stone">Questions for seller</Text>
            {sellerQuestions.map((q, i) => (
              <Text key={i} className="mt-1 text-sm text-charcoal">• {q}</Text>
            ))}
          </View>
        )}
        <Pressable
          onPress={() => Linking.openURL(horse.sourceUrl)}
          className="mt-4 rounded-lg bg-saddle py-2"
        >
          <Text className="text-center font-semibold text-cream">View listing</Text>
        </Pressable>
      </View>
    </View>
  );
}
