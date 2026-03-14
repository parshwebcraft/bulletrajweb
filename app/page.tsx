import Link from "next/link";

import { Hero } from "@/components/sections/hero";
import { BikeGallery } from "@/components/sections/bike-gallery";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { showroom } from "@/lib/constants";
import { getBikes } from "@/lib/data";

export default async function HomePage() {
  const bikes = await getBikes();

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Showroom Fleet"
          title="Royal Enfield motorcycles for every style of ride."
          description="Explore a premium selection of city-ready roadsters, easy cruisers, and timeless classics curated for riders in and around Udaipur."
          action={
            <Link href="/bikes">
              <Button variant="outline">View All Bikes</Button>
            </Link>
          }
        />
        <div className="mt-10">
          <BikeGallery bikes={bikes.slice(0, 3)} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Book Test Ride",
              description:
                "Capture rider preferences and preferred timing for an easy callback flow.",
              href: "/book-test-ride"
            },
            {
              title: "Reserve Service Slot",
              description:
                "Collect service requirements, model, and appointment timing before workshop intake.",
              href: "/service-booking"
            },
            {
              title: "Contact & Enquiry",
              description:
                "Give prospects a direct route to product, finance, accessories, or trade-in questions.",
              href: "/contact"
            }
          ].map((item) => (
            <Card key={item.href} className="p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-accent">
                Bullet Raja Udaipur
              </p>
              <h3 className="mt-5 text-2xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-foreground/70">
                {item.description}
              </p>
              <Link href={item.href} className="mt-8 inline-block">
                <Button>{item.title}</Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Card className="overflow-hidden border-primary/20 bg-gradient-to-r from-[#1b130f] via-[#25150e] to-[#5a2712]">
          <div className="grid gap-8 p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-accent">
                Visit the showroom
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-foreground">
                Premium retail presence with modern lead capture.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-foreground/75">
                {showroom.name} combines premium walk-in experience, digital
                enquiry capture, and post-sale support so your sales and service
                teams can respond faster with real customer context.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/contact">
                <Button size="lg">Talk to Showroom</Button>
              </Link>
              <Link href="/admin">
                <Button variant="outline" size="lg">
                  Open Admin Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </section>
    </>
  );
}
