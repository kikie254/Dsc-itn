"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

export default function TrackedLink({ href, children, ...props }: TrackedLinkProps) {
  return <a href={href} {...props}>{children}</a>;
}
