export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dsc-itn.vercel.app";

if (!process.env.NEXT_PUBLIC_SITE_URL && process.env.NODE_ENV === "production") {
  console.warn("NEXT_PUBLIC_SITE_URL is not set. Using fallback.");
}
