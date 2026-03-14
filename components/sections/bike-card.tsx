import Image from "next/image";
import Link from "next/link";
import { Gauge, Zap } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bike } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type BikeCardProps = {
  bike: Bike;
};

export function BikeCard({ bike }: BikeCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="relative h-72 overflow-hidden">
        <Image
          src={bike.hero_image}
          alt={bike.name}
          fill
          className="object-cover transition duration-700 hover:scale-105"
        />
      </div>
      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-2xl font-semibold text-foreground">{bike.name}</h3>
            <p className="mt-2 text-sm text-foreground/70">{bike.tagline}</p>
          </div>
          {bike.featured ? <Badge>Featured</Badge> : null}
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm text-foreground/70">
          <div className="rounded-2xl bg-secondary/70 p-3">
            <p className="flex items-center gap-2 text-accent">
              <Zap className="h-4 w-4" />
              Engine
            </p>
            <p className="mt-1 font-medium text-foreground">{bike.engine_cc} cc</p>
          </div>
          <div className="rounded-2xl bg-secondary/70 p-3">
            <p className="flex items-center gap-2 text-accent">
              <Gauge className="h-4 w-4" />
              Top Speed
            </p>
            <p className="mt-1 font-medium text-foreground">{bike.top_speed}</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">
              Ex-showroom from
            </p>
            <p className="text-2xl font-semibold text-accent">
              {formatCurrency(bike.price)}
            </p>
          </div>
          <Link href={`/bikes/${bike.slug}`}>
            <Button>View Details</Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
