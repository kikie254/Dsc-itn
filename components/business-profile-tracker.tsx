"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

export default function BusinessProfileTracker({
  business,
  category
}: {
  business: string;
  category: string;
}) {
  useEffect(() => {
    track("business_profile_view", { business, category });
  }, [business, category]);

  return null;
}
