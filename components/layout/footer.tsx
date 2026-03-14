import Link from "next/link";

import { showroom } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0f0c0a]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-accent">
            Bullet Raja Udaipur
          </p>
          <p className="mt-4 max-w-sm text-sm text-foreground/70">
            Premium Royal Enfield discovery, showroom consultation, test ride
            bookings, and service scheduling built for riders across Udaipur.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
            Visit
          </h3>
          <p className="mt-4 text-sm text-foreground/70">{showroom.address}</p>
          <p className="mt-2 text-sm text-foreground/70">{showroom.hours}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
            Quick Links
          </h3>
          <div className="mt-4 space-y-2 text-sm text-foreground/70">
            <Link className="block hover:text-accent" href="/bikes">
              Explore Bikes
            </Link>
            <Link className="block hover:text-accent" href="/service-booking">
              Book Service
            </Link>
            <Link className="block hover:text-accent" href="/contact">
              Contact Showroom
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
