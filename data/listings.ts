import type { DirectoryListing } from "@/lib/directory";

/**
 * Add only real businesses whose details and publication permissions have
 * been checked. Keep unknown optional values null; never invent details.
 */
export const listings: DirectoryListing[] = [];
