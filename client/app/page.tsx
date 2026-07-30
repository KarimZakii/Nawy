import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-6 sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-brand-teal/20 blur-3xl" />
        <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-brand-orange/15 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-brand-blue/15 blur-3xl" />
      </div>

      <div className="flex max-w-2xl flex-col items-center gap-8 text-center">
        <Image
          src="/nawy-logo.png"
          alt="Nawy logo"
          width={160}
          height={160}
          priority
          className="h-auto w-28 object-contain sm:w-40"
        />

        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Welcome to{" "}
            <span className="bg-linear-to-r from-brand-blue via-brand-teal to-brand-orange bg-clip-text text-transparent">
              Nawy
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover your next home. Browse apartments, compare prices, and
            manage listings — all in one place.
          </p>
        </div>

        <Button
          size="lg"
          className="h-12 px-8 text-base"
          nativeButton={false}
          render={<Link href="/apartments" />}
        >
          Browse Apartments
          <ArrowRight data-icon="inline-end" />
        </Button>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-left">
            <Building2 className="size-5 shrink-0 text-brand-blue" />
            <p className="text-sm text-muted-foreground">
              Curated apartment listings
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-left">
            <MapPin className="size-5 shrink-0 text-brand-orange" />
            <p className="text-sm text-muted-foreground">
              Prime locations across the city
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-left">
            <ShieldCheck className="size-5 shrink-0 text-brand-teal" />
            <p className="text-sm text-muted-foreground">
              Trusted, transparent pricing
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
