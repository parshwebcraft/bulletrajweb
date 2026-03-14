"use client";

import { useFormState } from "react-dom";

import { createEnquiry } from "@/app/actions";
import { FormStatus } from "@/components/forms/form-status";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initialState = { success: false, message: "" };

export function EnquiryForm() {
  const [state, formAction] = useFormState(createEnquiry, initialState);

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
            <label className="mb-2 block text-sm text-foreground/70">Subject</label>
            <Input
              name="subject"
              placeholder="New bike, finance, accessories, trade-in"
              required
            />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-sm text-foreground/70">Message</label>
          <Textarea
            name="message"
            placeholder="Tell us how we can help with your Royal Enfield requirement"
            required
          />
        </div>
        {state.message ? (
          <p className={state.success ? "text-sm text-green-400" : "text-sm text-primary"}>
            {state.message}
          </p>
        ) : null}
        <FormStatus label="Send Enquiry" />
      </form>
    </Card>
  );
}
