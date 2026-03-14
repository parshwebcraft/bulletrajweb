import Link from "next/link";
import { PhoneCall } from "lucide-react";

import { Button } from "@/components/ui/button";
import { showroom } from "@/lib/constants";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/bikes", label: "Bikes" },
  { href: "/book-test-ride", label: "Test Ride" },
  { href: "/service-booking", label: "Service" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="space-y-1">
          <p className="text-xs uppercase tracking-[0.28em] text-accent">
            Royal Enfield Showroom
          </p>
          <p className="text-xl font-semibold text-foreground">
            Bullet Raja Udaipur
          </p>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-foreground/78 transition hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={`tel:${showroom.phone}`} className="hidden sm:block">
            <Button variant="secondary">
              <PhoneCall className="mr-2 h-4 w-4" />
              Call Showroom
            </Button>
          </a>
          <Link href="/book-test-ride">
            <Button>Book Ride</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
