import { Bike } from "@/lib/types";
import { BikeCard } from "@/components/sections/bike-card";

type BikeGalleryProps = {
  bikes: Bike[];
};

export function BikeGallery({ bikes }: BikeGalleryProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {bikes.map((bike) => (
        <BikeCard key={bike.slug} bike={bike} />
      ))}
    </div>
  );
}
