import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import { PRICING, SUBSCRIPTION_TIERS } from "@equimatch/shared";

export default function SettingsPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  if (!isLoaded) return <div className="py-12 text-center text-stone">Loading...</div>;
  if (!user) {
    router.replace("/sign-in");
    return null;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="font-display text-3xl font-bold text-charcoal">Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <p className="text-sm text-stone">Manage your account and sign out.</p>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div>
            <p className="font-medium text-charcoal">{user.emailAddresses?.[0]?.emailAddress}</p>
            <p className="text-sm text-stone">Signed in with Clerk</p>
          </div>
          <UserButton afterSignOutUrl="/" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Subscription</CardTitle>
          <p className="text-sm text-stone">Free tier: {SUBSCRIPTION_TIERS.FREE.matchesPerDay} matches/day. Upgrade for unlimited.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-sand/40 bg-cream/30 p-4">
            <p className="font-medium text-charcoal">Current: Free</p>
            <ul className="mt-2 list-inside list-disc text-sm text-stone">
              <li>{SUBSCRIPTION_TIERS.FREE.matchesPerDay} matches per day</li>
              <li>Basic matching</li>
            </ul>
          </div>
          <div className="rounded-lg border-2 border-pasture bg-mint/10 p-4">
            <p className="font-medium text-pasture">Pro — ${PRICING.monthlyPrice}/month</p>
            <ul className="mt-2 list-inside list-disc text-sm text-charcoal">
              <li>Unlimited matches</li>
              <li>Vision conformation scoring</li>
              <li>Export matches</li>
            </ul>
            <Button className="mt-3">Upgrade (coming soon)</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <p className="text-sm text-stone">Daily digest of new matches (requires Pro).</p>
        </CardHeader>
        <CardContent>
          <Button variant="outline" disabled>Configure (coming soon)</Button>
        </CardContent>
      </Card>
    </div>
  );
}
