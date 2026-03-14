# Bullet Raja Udaipur

Production-ready Next.js 14 showroom website for a Royal Enfield dealership with:

- Home page and premium showroom UI
- Bikes gallery and bike detail pages
- Test ride, service booking, and contact enquiry forms
- Supabase-backed `bikes`, `enquiries`, `test_rides`, and `service_bookings` tables
- Basic-auth protected admin dashboard for lead review

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Create the Supabase tables using [`supabase/schema.sql`](/Users/gaura1/Projects/bulletrajaweb/supabase/schema.sql) and optionally seed with [`supabase/seed.sql`](/Users/gaura1/Projects/bulletrajaweb/supabase/seed.sql).

4. Run the app:

```bash
npm run dev
```
