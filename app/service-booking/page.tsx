import { Metadata } from "next";

import { ServiceBookingForm } from "@/components/forms/service-booking-form";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Service Booking",
  description:
    "Book Royal Enfield service appointments through Bullet Raja Udaipur."
};

export default function ServiceBookingPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <SectionHeading
            badge="Workshop Booking"
            title="Schedule service with confidence."
            description="A production-ready service form designed to capture the details your workshop team needs before intake."
          />
          <Card className="p-6">
            <p className="text-sm leading-7 text-foreground/70">
              Customers can submit bike model, registration details, desired
              slot, and service requirements so your team can confirm the visit
              faster.
            </p>
          </Card>
        </div>
        <ServiceBookingForm />
      </div>
    </section>
  );
}
