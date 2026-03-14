"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { LeadState } from "@/lib/types";

const defaultState: LeadState = {
  success: false,
  message: ""
};

const enquirySchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal("")),
  subject: z.string().min(2),
  message: z.string().min(10)
});

const testRideSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal("")),
  bike_slug: z.string().min(2),
  preferred_date: z.string().min(2),
  city: z.string().min(2),
  notes: z.string().optional()
});

const serviceSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal("")),
  bike_model: z.string().min(2),
  registration_number: z.string().min(4),
  preferred_date: z.string().min(2),
  service_type: z.string().min(2),
  notes: z.string().optional()
});

async function insertLead(
  table: "enquiries" | "test_rides" | "service_bookings",
  payload: Record<string, string>
) {
  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    return {
      success: false,
      message:
        "Supabase is not configured yet. Add your environment variables to enable form submissions."
    };
  }

  const { error } = await supabase.from(table).insert(payload);

  if (error) {
    return {
      success: false,
      message: `Could not submit right now: ${error.message}`
    };
  }

  revalidatePath("/admin");

  return {
    success: true,
    message: "Thanks. Our team will reach out shortly."
  };
}

export async function createEnquiry(
  _prevState: LeadState = defaultState,
  formData: FormData
): Promise<LeadState> {
  const parsed = enquirySchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message")
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please complete all required enquiry fields."
    };
  }

  return insertLead("enquiries", parsed.data);
}

export async function createTestRide(
  _prevState: LeadState = defaultState,
  formData: FormData
): Promise<LeadState> {
  const parsed = testRideSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    bike_slug: formData.get("bike_slug"),
    preferred_date: formData.get("preferred_date"),
    city: formData.get("city"),
    notes: formData.get("notes")
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please complete the required test ride details."
    };
  }

  return insertLead("test_rides", parsed.data);
}

export async function createServiceBooking(
  _prevState: LeadState = defaultState,
  formData: FormData
): Promise<LeadState> {
  const parsed = serviceSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    bike_model: formData.get("bike_model"),
    registration_number: formData.get("registration_number"),
    preferred_date: formData.get("preferred_date"),
    service_type: formData.get("service_type"),
    notes: formData.get("notes")
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please complete the required service booking details."
    };
  }

  return insertLead("service_bookings", parsed.data);
}
