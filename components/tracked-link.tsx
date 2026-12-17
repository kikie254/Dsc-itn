"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { track } from "@vercel/analytics";

type TrackedLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  eventName: string;
  eventData?: Record<string, string | number | boolean>;
  children: ReactNode;
};

export default function TrackedLink({
  href,
  eventName,
  eventData,
  children,
  onClick,
  ...props
}: TrackedLinkProps) {
  return (
    <a
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        track(eventName, eventData);
      }}
    >
      {children}
    </a>
  );
}
