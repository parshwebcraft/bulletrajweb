import { fallbackBikes } from "@/lib/constants";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Bike } from "@/lib/types";

export async function getBikes(): Promise<Bike[]> {
  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return fallbackBikes;
  }

  const { data, error } = await supabase
    .from("bikes")
    .select("*")
    .order("featured", { ascending: false })
    .order("price", { ascending: true });

  if (error || !data?.length) {
    return fallbackBikes;
  }

  return data as Bike[];
}

export async function getBikeBySlug(slug: string): Promise<Bike | null> {
  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return fallbackBikes.find((item) => item.slug === slug) ?? null;
  }

  const { data } = await supabase.from("bikes").select("*").eq("slug", slug).single();

  return (data as Bike | null) ?? fallbackBikes.find((item) => item.slug === slug) ?? null;
}
