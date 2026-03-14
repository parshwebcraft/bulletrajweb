import { Metadata } from "next";

import { BikeGallery } from "@/components/sections/bike-gallery";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card } from "@/components/ui/card";
import { getBikes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Bikes Gallery",
  description:
    "Explore Royal Enfield motorcycles available through Bullet Raja Udaipur."
};

export default async function BikesPage() {
  const bikes = await getBikes();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        badge="Bikes Gallery"
        title="Built to be admired before the engine even starts."
        description="Browse our Royal Enfield collection with a premium gallery layout that highlights each motorcycle's personality and performance."
      />
      <div className="mt-10">
        <BikeGallery bikes={bikes} />
      </div>
      <Card className="mt-10 p-8">
        <p className="text-sm leading-7 text-foreground/70">
          The gallery currently uses curated showroom content and can be mapped
          directly to your Supabase `bikes` table for live inventory management.
        </p>
      </Card>
    </section>
  );
}
