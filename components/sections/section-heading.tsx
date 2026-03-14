import { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";

type SectionHeadingProps = {
  badge: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export function SectionHeading({
  badge,
  title,
  description,
  action
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Badge>{badge}</Badge>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-base leading-7 text-foreground/70">
          {description}
        </p>
      </div>
      {action}
    </div>
  );
}
