import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center sm:px-6">
      <p className="text-xs uppercase tracking-[0.32em] text-accent">404</p>
      <h1 className="mt-4 text-4xl font-semibold text-foreground">
        That road ends here.
      </h1>
      <p className="mt-4 text-foreground/70">
        The page you requested could not be found. Let&apos;s get you back to the
        showroom.
      </p>
      <Link className="mt-8" href="/">
        <Button>Return Home</Button>
      </Link>
    </section>
  );
}
