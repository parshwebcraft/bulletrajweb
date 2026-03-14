"use client";

import { useFormState } from "react-dom";

import { createServiceBooking } from "@/app/actions";
import { FormStatus } from "@/components/forms/form-status";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initialState = { success: false, message: "" };

export function ServiceBookingForm() {
  const [state, formAction] = useFormState(createServiceBooking, initialState);

  return (
    <Card className="p-6 sm:p-8">
      <form action={formAction} className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-foreground/70">Full Name</label>
            <Input name="name" placeholder="Your name" required />
          </div>
          <div>
            <label className="mb-2 block text-sm text-foreground/70">Phone</label>
            <Input name="phone" placeholder="9876543210" required />
          </div>
          <div>
            <label className="mb-2 block text-sm text-foreground/70">Email</label>
            <Input name="email" type="email" placeholder="you@example.com" />
          </div>
          <div>
            <label className="mb-2 block text-sm text-foreground/70">Bike Model</label>
            <Input name="bike_model" placeholder="Classic 350" required />
          </div>
          <div>
            <label className="mb-2 block text-sm text-foreground/70">
              Registration Number
            </label>
            <Input name="registration_number" placeholder="RJ27AB1234" required />
          </div>
          <div>
            <label className="mb-2 block text-sm text-foreground/70">
              Preferred Date
            </label>
            <Input name="preferred_date" type="date" required />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-sm text-foreground/70">Service Type</label>
          <Input
            name="service_type"
            placeholder="Periodic service, oil change, repair diagnosis"
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-foreground/70">
            Service Notes
          </label>
          <Textarea
            name="notes"
            placeholder="Mention issue symptoms, pickup needs, or urgent concerns"
          />
        </div>
        {state.message ? (
          <p className={state.success ? "text-sm text-green-400" : "text-sm text-primary"}>
            {state.message}
          </p>
        ) : null}
        <FormStatus label="Book Service" />
      </form>
    </Card>
  );
}
