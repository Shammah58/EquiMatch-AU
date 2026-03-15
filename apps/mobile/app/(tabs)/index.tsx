import { View, Text, Pressable, Linking } from "react-native";
import { Link, useRouter } from "expo-router";
import { useUser, SignedIn, SignedOut } from "@clerk/clerk-expo";

export default function HomeScreen() {
  const { user } = useUser();
  const router = useRouter();

  return (
    <View className="flex-1 bg-linen p-6">
      <View className="rounded-2xl bg-saddle p-8">
        <Text className="text-center text-sm font-medium text-sand">Australia&apos;s Smart Horse Matching</Text>
        <Text className="mt-4 text-center font-serif text-3xl font-bold text-cream">
          Find Your Perfect{"\n"}Equine Partner
        </Text>
        <Text className="mt-4 text-center text-cream/90">
          AI-powered matching for Australian buyers. Tell us what you&apos;re looking for.
        </Text>
        <View className="mt-8 gap-4">
          <SignedOut>
            <Link href="/sign-in" asChild>
              <Pressable className="rounded-lg bg-cream py-3">
                <Text className="text-center font-semibold text-saddle">Sign In</Text>
              </Pressable>
            </Link>
            <Link href="/sign-up" asChild>
              <Pressable className="rounded-lg border-2 border-cream py-3">
                <Text className="text-center font-semibold text-cream">Get Started Free</Text>
              </Pressable>
            </Link>
          </SignedOut>
          <SignedIn>
            <Link href="/profile" asChild>
              <Pressable className="rounded-lg bg-cream py-3">
                <Text className="text-center font-semibold text-saddle">Set Up Profile</Text>
              </Pressable>
            </Link>
            <Link href="/(tabs)/matches" asChild>
              <Pressable className="rounded-lg border-2 border-cream py-3">
                <Text className="text-center font-semibold text-cream">View Matches</Text>
              </Pressable>
            </Link>
          </SignedIn>
        </View>
      </View>

      <View className="mt-8 gap-4">
        <View className="rounded-xl border border-sand/40 bg-linen p-4">
          <Text className="font-semibold text-charcoal">AI Matching</Text>
          <Text className="mt-2 text-stone">Purpose, breed, and natural language matching.</Text>
        </View>
        <View className="rounded-xl border border-sand/40 bg-linen p-4">
          <Text className="font-semibold text-charcoal">Red-Flag Detection</Text>
          <Text className="mt-2 text-stone">We highlight potential concerns.</Text>
        </View>
        <View className="rounded-xl border border-sand/40 bg-linen p-4">
          <Text className="font-semibold text-charcoal">Daily Digest</Text>
          <Text className="mt-2 text-stone">New matches delivered daily.</Text>
        </View>
      </View>
    </View>
  );
}
