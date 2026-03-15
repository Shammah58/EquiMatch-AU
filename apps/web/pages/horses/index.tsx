import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { api, type HorseListing, BREEDS, PURPOSES } from "@equimatch/shared";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";

export default function HorsesPage() {
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();
  const router = useRouter();
  const [horses, setHorses] = useState<HorseListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [breed, setBreed] = useState("");
  const [purpose, setPurpose] = useState("");

  useEffect(() => {
    if (!isLoaded || !user) return;
    const load = async () => {
      try {
        const token = await getToken();
        const filters: Record<string, string | undefined> = {};
        if (query) filters.query = query;
        if (breed) filters.breed = breed;
        if (purpose) filters.purposes = purpose;
        const data = await api.getHorses(filters, token ?? undefined);
        setHorses(data ?? []);
      } catch {
        setHorses([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user, isLoaded, getToken, query, breed, purpose]);

  if (!isLoaded) return <div className="py-12 text-center text-stone">Loading...</div>;
  if (!user) {
    router.replace("/sign-in");
    return null;
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-charcoal">All Horses</h1>
      <p className="mt-2 text-stone">Browse and search all listings.</p>

      <div className="mt-6 flex flex-wrap gap-4">
        <Input
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-xs"
        />
        <select
          value={breed}
          onChange={(e) => setBreed(e.target.value)}
          className="h-10 rounded-lg border border-stone/30 bg-linen px-3 text-sm"
        >
          <option value="">All breeds</option>
          {BREEDS.filter((b) => b !== "Any").map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
        <select
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          className="h-10 rounded-lg border border-stone/30 bg-linen px-3 text-sm"
        >
          <option value="">All purposes</option>
          {PURPOSES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="py-12 text-center text-stone">Loading...</div>
      ) : horses.length === 0 ? (
        <Card className="mt-8">
          <CardContent className="py-16 text-center">
            <p className="text-stone">No horses found. Try adjusting your filters.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {horses.map((h) => (
            <Card key={h.id} className="overflow-hidden">
              <div className="aspect-video bg-sand/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={h.images?.[0] ?? "https://placehold.co/600x400/F5F0E6/6B6B6B?text=No+Image"}
                  alt={h.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-display font-semibold text-charcoal">{h.title}</h3>
                <div className="mt-1 flex flex-wrap gap-2 text-sm text-stone">
                  {h.breed && <span>{h.breed}</span>}
                  {h.age != null && <span>• {h.age}yo</span>}
                  {h.price != null && <span>• ${h.price.toLocaleString()}</span>}
                </div>
                <a
                  href={h.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block"
                >
                  <Button size="sm" variant="outline">View listing</Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
