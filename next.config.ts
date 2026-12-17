import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["upload.wikimedia.org"]
  },
  poweredByHeader: false,\n  async headers() {\n    return [\n      {\n        source: "/(.*)",\n        headers: [\n          { key: "X-Frame-Options", value: "DENY" },\n          { key: "X-Content-Type-Options", value: "nosniff" },\n          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },\n          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }\n        ]\n      }\n    ];\n  },
  reactStrictMode: true
};

export default nextConfig;
