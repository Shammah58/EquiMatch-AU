import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { MatchCard } from "@/components/matches/MatchCard";
import { Card, CardContent } from "@/components/ui/card";
import { api, type MatchResult } from "@equimatch/shared";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function MatchesPage() {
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

  if (!isLoaded) return <div className="py-12 text-center text-stone">Loading...</div>;
  if (!user) {
    router.replace("/sign-in");
    return null;
  }

  if (loading) return <div className="py-12 text-center text-stone">Loading matches...</div>;

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-bold text-charcoal">Your Matches</h1>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={async () => {
              setLoading(true);
              try {
                const token = await getToken();
                await fetch("/api/refresh-matches", {
                  method: "POST",
                  headers: token ? { Authorization: `Bearer ${token}` } : {},
                });
                const data = await api.getMatches(user!.id, 20, token ?? undefined);
                setMatches(data ?? []);
              } finally {
                setLoading(false);
              }
            }}
          >
            Refresh
          </Button>
          <Link href="/profile">
            <Button variant="outline">Edit Profile</Button>
          </Link>
        </div>
      </div>

      {matches.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <p className="text-lg text-stone">No matches yet.</p>
            <p className="mt-2 text-sm text-stone">
              Set up your buyer profile to get AI-powered horse recommendations.
            </p>
            <Link href="/profile" className="mt-4 inline-block">
              <Button>Create Profile</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {matches.map((m) => (
            <MatchCard key={m.horseId} match={m} />
          ))}
        </div>
      )}
    </div>
  );
}
