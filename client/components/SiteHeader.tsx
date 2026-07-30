import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/nawy-logo.png"
            alt="Nawy logo"
            width={40}
            height={40}
            className="object-contain"
          />
          <span className="text-xl font-bold tracking-tight text-brand-navy">
            Nawy
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="lg"
            nativeButton={false}
            render={<Link href="/" />}
          >
            Home
          </Button>
          <Button
            variant="ghost"
            size="lg"
            nativeButton={false}
            render={<Link href="/apartments" />}
          >
            Apartments
          </Button>
        </nav>
      </div>
    </header>
  );
}
