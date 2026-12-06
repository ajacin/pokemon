"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { Experiment } from "@/lib/experiments";
import trackEvent from "@/lib/analytics";

type TrackedLinkProps = {
  href: string;
  pokemon: string;
  experiment: Experiment;
  children: ReactNode;
};

export function TrackedLink({
  href,
  pokemon,
  experiment,
  children,
}: TrackedLinkProps) {
  return (
    <Link
      href={href}
      onClick={() => trackEvent("pokemon_card_click", { experiment, pokemon })}
      className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {children}
    </Link>
  );
}
