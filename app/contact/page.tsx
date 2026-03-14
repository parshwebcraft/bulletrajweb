import { Metadata } from "next";

import { EnquiryForm } from "@/components/forms/enquiry-form";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card } from "@/components/ui/card";
import { showroom } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Contact Bullet Raja Udaipur for new bike, finance, service, or general showroom enquiries."
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-6">
          <SectionHeading
            badge="Contact Showroom"
            title="Talk to the team behind the next ride."
            description="Capture enquiries for motorcycles, accessories, finance, service support, and showroom visits."
          />
          <Card className="space-y-4 p-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-accent">Address</p>
              <p className="mt-2 text-sm leading-7 text-foreground/72">
                {showroom.address}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-accent">Phone</p>
              <p className="mt-2 text-sm leading-7 text-foreground/72">
                {showroom.phone}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-accent">Hours</p>
              <p className="mt-2 text-sm leading-7 text-foreground/72">
                {showroom.hours}
              </p>
            </div>
          </Card>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
