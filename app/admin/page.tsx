import { Metadata } from "next";

import { Card } from "@/components/ui/card";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Review enquiries, test rides, and service bookings."
};

async function getDashboardData() {
  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    return null;
  }

  const [enquiries, testRides, serviceBookings] = await Promise.all([
    supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
    supabase.from("test_rides").select("*").order("created_at", { ascending: false }),
    supabase
      .from("service_bookings")
      .select("*")
      .order("created_at", { ascending: false })
  ]);

  return {
    enquiries: enquiries.data || [],
    testRides: testRides.data || [],
    serviceBookings: serviceBookings.data || []
  };
}

function LeadTable({
  title,
  rows,
  columns
}: {
  title: string;
  rows: Record<string, string>[];
  columns: { key: string; label: string }[];
}) {
  return (
    <Card className="overflow-hidden">
      <div className="border-b border-border px-6 py-4">
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border text-sm">
          <thead className="bg-secondary/60">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-3 text-left font-medium text-foreground/70"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.length === 0 ? (
              <tr>
                <td
                  className="px-4 py-6 text-foreground/60"
                  colSpan={columns.length}
                >
                  No records yet.
                </td>
              </tr>
            ) : (
              rows.map((row, index) => (
                <tr key={`${title}-${index}`} className="bg-card/50">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-4 align-top text-foreground/78">
                      {column.key === "created_at"
                        ? formatDate(row[column.key])
                        : row[column.key] || "-"}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default async function AdminPage() {
  const data = await getDashboardData();

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-accent">
          Admin Dashboard
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-foreground">
          Showroom lead pipeline
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-foreground/70">
          Review recent website enquiries, test ride requests, and service
          bookings collected through the Supabase-backed website forms.
        </p>
      </div>

      {!data ? (
        <Card className="p-8">
          <p className="text-sm leading-7 text-foreground/70">
            Supabase is not configured yet. Add your environment variables to
            display real showroom leads here.
          </p>
        </Card>
      ) : (
        <div className="space-y-8">
          <LeadTable
            title="Enquiries"
            rows={data.enquiries}
            columns={[
              { key: "name", label: "Name" },
              { key: "phone", label: "Phone" },
              { key: "subject", label: "Subject" },
              { key: "message", label: "Message" },
              { key: "created_at", label: "Received" }
            ]}
          />
          <LeadTable
            title="Test Rides"
            rows={data.testRides}
            columns={[
              { key: "name", label: "Name" },
              { key: "phone", label: "Phone" },
              { key: "bike_slug", label: "Bike" },
              { key: "preferred_date", label: "Preferred Date" },
              { key: "city", label: "City" },
              { key: "created_at", label: "Received" }
            ]}
          />
          <LeadTable
            title="Service Bookings"
            rows={data.serviceBookings}
            columns={[
              { key: "name", label: "Name" },
              { key: "bike_model", label: "Bike Model" },
              { key: "registration_number", label: "Registration" },
              { key: "service_type", label: "Service Type" },
              { key: "preferred_date", label: "Preferred Date" },
              { key: "created_at", label: "Received" }
            ]}
          />
        </div>
      )}
    </section>
  );
}
