import { Metadata } from "next";

import { TestRideForm } from "@/components/forms/test-ride-form";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card } from "@/components/ui/card";
import { getBikes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book Test Ride",
  description:
    "Book a Royal Enfield test ride with Bullet Raja Udaipur through a premium lead capture form."
};

export default async function BookTestRidePage({
  searchParams
}: {
  searchParams: { bike?: string };
}) {
  const bikes = await getBikes();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <SectionHeading
            badge="Book Test Ride"
            title="Put your next Royal Enfield on the road."
            description="Capture rider interest with a friction-light booking flow that sales teams can act on immediately."
          />
          <Card className="p-6">
            <p className="text-sm leading-7 text-foreground/70">
              Use this form to request a ride for any listed bike, collect the
              preferred schedule, and save the submission to Supabase for the
              sales team dashboard.
            </p>
          </Card>
        </div>
        <TestRideForm defaultBike={searchParams.bike || ""} bikes={bikes} />
      </div>
    </section>
  );
}
