"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export function Header() {
  const { isSignedIn, user } = useUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sand/40 bg-linen/95 backdrop-blur supports-[backdrop-filter]:bg-linen/80">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="font-display text-xl font-bold text-saddle">
          EquiMatch AU
        </Link>
        <nav className="flex items-center gap-4">
          {isSignedIn ? (
            <>
              <Link href="/matches">
                <Button variant="ghost" size="sm">Matches</Button>
              </Link>
              <Link href="/horses">
                <Button variant="ghost" size="sm">Horses</Button>
              </Link>
              <Link href="/profile">
                <Button variant="ghost" size="sm">Profile</Button>
              </Link>
              <Link href="/settings">
                <Button variant="ghost" size="sm">Settings</Button>
              </Link>
              <span className="text-sm text-stone">{user?.emailAddresses?.[0]?.emailAddress}</span>
            </>
          ) : (
            <Link href="/sign-in">
              <Button size="sm">Sign In</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
