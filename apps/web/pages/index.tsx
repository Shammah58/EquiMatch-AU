import Link from "next/link";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { PwaPrompt } from "@/components/PwaPrompt";
import { Horse, Sparkles, Shield, Bell } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-saddle/90 via-leather/80 to-pasture/70 px-8 py-20 text-cream">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-cream/20 px-4 py-1.5 text-sm font-medium">
            <Horse className="h-4 w-4" />
            Australia&apos;s Smart Horse Matching
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Find Your Perfect
            <br />
            <span className="text-sand">Equine Partner</span>
          </h1>
          <p className="mt-6 text-lg text-cream/90 md:text-xl">
            AI-powered matching for Australian buyers. Tell us what you&apos;re looking for,
            and we&apos;ll find horses that fit your goals, budget, and experience level.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <SignedOut>
              <Link href="/sign-up">
                <Button size="lg" className="bg-cream text-saddle hover:bg-sand">
                  Get Started Free
                </Button>
              </Link>
              <Link href="/sign-in">
                <Button size="lg" variant="outline" className="border-cream text-cream hover:bg-cream/10">
                  Sign In
                </Button>
              </Link>
            </SignedOut>
            <SignedIn>
              <Link href="/profile">
                <Button size="lg" className="bg-cream text-saddle hover:bg-sand">
                  Set Up Your Profile
                </Button>
              </Link>
              <Link href="/matches">
                <Button size="lg" variant="outline" className="border-cream text-cream hover:bg-cream/10">
                  View Matches
                </Button>
              </Link>
            </SignedIn>
          </div>
        </div>
      </section>

      <section className="mt-20 grid gap-8 md:grid-cols-3">
        <div className="rounded-xl border border-sand/40 bg-linen p-6">
          <div className="mb-4 inline-flex rounded-lg bg-pasture/10 p-3">
            <Sparkles className="h-6 w-6 text-pasture" />
          </div>
          <h3 className="font-display text-xl font-semibold text-charcoal">AI Matching</h3>
          <p className="mt-2 text-stone">
            Our AI understands purpose, breed, and your natural language description to surface the best matches.
          </p>
        </div>
        <div className="rounded-xl border border-sand/40 bg-linen p-6">
          <div className="mb-4 inline-flex rounded-lg bg-saddle/10 p-3">
            <Shield className="h-6 w-6 text-saddle" />
          </div>
          <h3 className="font-display text-xl font-semibold text-charcoal">Red-Flag Detection</h3>
          <p className="mt-2 text-stone">
            We highlight potential concerns so you can make informed decisions with confidence.
          </p>
        </div>
        <div className="rounded-xl border border-sand/40 bg-linen p-6">
          <div className="mb-4 inline-flex rounded-lg bg-leather/10 p-3">
            <Bell className="h-6 w-6 text-leather" />
          </div>
          <h3 className="font-display text-xl font-semibold text-charcoal">Daily Digest</h3>
          <p className="mt-2 text-stone">
            Get a daily summary of new listings that match your profile. Never miss the right horse.
          </p>
        </div>
      </section>

      <section className="mt-20 rounded-2xl border border-sand/40 bg-cream/30 px-8 py-12 text-center">
        <h2 className="font-display text-2xl font-bold text-charcoal">Ready to find your match?</h2>
        <p className="mt-2 text-stone">Free tier: 3 matches per day. Upgrade for unlimited + vision scoring.</p>
        <Link href="/sign-up" className="mt-4 inline-block">
          <Button size="lg">Start Free</Button>
        </Link>
      </section>

      <PwaPrompt />
    </>
  );
}
