"use client";

import { useFormState } from "react-dom";

import { createTestRide } from "@/app/actions";
import { FormStatus } from "@/components/forms/form-status";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Bike } from "@/lib/types";

const initialState = { success: false, message: "" };

export function TestRideForm({
  defaultBike = "",
  bikes
}: {
  defaultBike?: string;
  bikes: Bike[];
}) {
  const [state, formAction] = useFormState(createTestRide, initialState);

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
            <label className="mb-2 block text-sm text-foreground/70">City</label>
            <Input name="city" placeholder="Udaipur" required />
          </div>
          <div>
            <label className="mb-2 block text-sm text-foreground/70">Bike</label>
            <select
              name="bike_slug"
              defaultValue={defaultBike}
              className="flex h-12 w-full rounded-2xl border border-border bg-background/40 px-4 text-sm text-foreground outline-none focus:border-accent"
              required
            >
              <option value="" disabled>
                Select a motorcycle
              </option>
              {bikes.map((bike) => (
                <option key={bike.slug} value={bike.slug}>
                  {bike.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm text-foreground/70">
              Preferred Date
            </label>
            <Input name="preferred_date" type="date" required />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-sm text-foreground/70">Notes</label>
          <Textarea
            name="notes"
            placeholder="Preferred time, accessories interest, or finance questions"
          />
        </div>
        {state.message ? (
          <p className={state.success ? "text-sm text-green-400" : "text-sm text-primary"}>
            {state.message}
          </p>
        ) : null}
        <FormStatus label="Book Test Ride" />
      </form>
    </Card>
  );
}
