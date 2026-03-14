import Link from "next/link";
import { ArrowRight, ShieldCheck, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { showroom, uspItems } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.4em] text-accent">
            Premium Royal Enfield Experience
          </p>
          <h1 className="mt-6 text-5xl font-semibold leading-tight text-foreground sm:text-6xl">
            Ride the legend with
            <span className="block text-primary">Bullet Raja Udaipur.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground/72">
            Discover new Royal Enfield motorcycles, schedule a test ride,
            reserve workshop service, and connect with our team through a
            polished digital showroom built for serious riders.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/bikes">
              <Button size="lg">
                Explore Bikes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/book-test-ride">
              <Button variant="outline" size="lg">
                Book Test Ride
              </Button>
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {uspItems.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-sm text-foreground/75"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <Card className="p-6 sm:p-8">
          <div className="rounded-[28px] border border-white/10 bg-[url('https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center p-6">
            <div className="rounded-[24px] bg-[#100d0bf2] p-6 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.28em] text-accent">
                Showroom Promise
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-foreground">
                Built for riders, not just leads.
              </h2>
              <div className="mt-8 space-y-4 text-sm text-foreground/72">
                <div className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-primary" />
                  <p>Royal Enfield model guidance, finance interest capture, and premium showroom consultation.</p>
                </div>
                <div className="flex gap-3">
                  <Wrench className="mt-0.5 h-5 w-5 text-primary" />
                  <p>Service appointment requests synced directly to Supabase for faster workshop response.</p>
                </div>
              </div>
              <div className="mt-8 rounded-2xl bg-secondary/90 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-accent">
                  Visit Us
                </p>
                <p className="mt-3 text-lg font-medium text-foreground">
                  {showroom.address}
                </p>
                <p className="mt-2 text-sm text-foreground/72">{showroom.hours}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
