import { View, Text } from "react-native";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { UserButton } from "@clerk/clerk-expo";
import { PRICING, SUBSCRIPTION_TIERS } from "@equimatch/shared";

export default function SettingsScreen() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  if (!isLoaded) return <View className="flex-1 items-center justify-center p-6"><Text className="text-stone">Loading...</Text></View>;
  if (!user) {
    router.replace("/sign-in");
    return null;
  }

  return (
    <View className="flex-1 p-6">
      <Text className="text-xl font-bold text-charcoal">Settings</Text>

      <View className="mt-6 rounded-xl border border-sand/40 bg-linen p-4">
        <Text className="font-semibold text-charcoal">Account</Text>
        <Text className="mt-2 text-stone">{user.emailAddresses?.[0]?.emailAddress}</Text>
        <View className="mt-4">
          <UserButton afterSignOutUrl="/" />
        </View>
      </View>

      <View className="mt-6 rounded-xl border border-sand/40 bg-linen p-4">
        <Text className="font-semibold text-charcoal">Subscription</Text>
        <Text className="mt-2 text-stone">Free: {SUBSCRIPTION_TIERS.FREE.matchesPerDay} matches/day</Text>
        <View className="mt-4 rounded-lg border-2 border-pasture bg-mint/10 p-4">
          <Text className="font-semibold text-pasture">Pro — ${PRICING.monthlyPrice}/month</Text>
          <Text className="mt-2 text-sm text-charcoal">Unlimited matches, vision scoring, export</Text>
        </View>
      </View>
    </View>
  );
}
