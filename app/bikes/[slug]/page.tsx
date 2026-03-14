import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getBikeBySlug } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

type BikeDetailPageProps = {
  params: { slug: string };
};

export async function generateMetadata({
  params
}: BikeDetailPageProps): Promise<Metadata> {
  const bike = await getBikeBySlug(params.slug);

  if (!bike) {
    return {
      title: "Bike Not Found"
    };
  }

  return {
    title: bike.name,
    description: bike.description
  };
}

export default async function BikeDetailPage({ params }: BikeDetailPageProps) {
  const bike = await getBikeBySlug(params.slug);

  if (!bike) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <div className="relative h-[460px] overflow-hidden rounded-[32px] border border-border">
            <Image
              src={bike.hero_image}
              alt={bike.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {bike.gallery.map((image) => (
              <div
                key={image}
                className="relative h-36 overflow-hidden rounded-[24px] border border-border"
              >
                <Image src={image} alt={bike.name} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-accent">
              Royal Enfield Detail
            </p>
            <h1 className="mt-4 text-5xl font-semibold text-foreground">
              {bike.name}
            </h1>
            <p className="mt-4 text-lg leading-8 text-foreground/70">
              {bike.description}
            </p>
          </div>

          <Card className="grid gap-4 p-6 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-foreground/55">
                Ex-showroom from
              </p>
              <p className="mt-2 text-3xl font-semibold text-accent">
                {formatCurrency(bike.price)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-foreground/55">
                Engine
              </p>
              <p className="mt-2 text-3xl font-semibold text-foreground">
                {bike.engine_cc} cc
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-foreground/55">
                Power
              </p>
              <p className="mt-2 text-xl font-medium text-foreground">{bike.power}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-foreground/55">
                Torque
              </p>
              <p className="mt-2 text-xl font-medium text-foreground">{bike.torque}</p>
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-accent">
              Make Your Move
            </p>
            <p className="mt-4 text-sm leading-7 text-foreground/72">
              Reserve a showroom visit or schedule a test ride to experience
              the {bike.name} in person.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href={`/book-test-ride?bike=${bike.slug}`}>
                <Button>Book Test Ride</Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline">Send Enquiry</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
