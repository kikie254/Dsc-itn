import type { Metadata, Viewport } from "next";
import "./globals.css";\nimport { SITE_URL } from "@/lib/env";

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Discover Iten — Find your place in Iten",
    template: "%s | Discover Iten"
  },
  description:
    "A practical local guide to accommodation, training, food, essential services and experiences in Iten, Kenya.",
  applicationName: "Discover Iten",
  openGraph: {
    title: "Discover Iten — Find your place in Iten",
    description:
      "Explore Iten with confidence. Find places to stay, train, eat and experience the Home of Champions.",
    type: "website",
    locale: "en_KE",
    url: siteUrl
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#19372d",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>\n        {children}\n        <script\n          type="application/ld+json"\n          dangerouslySetInnerHTML={{\n            __html: JSON.stringify({\n              "@context": "https://schema.org",\n              "@type": "WebSite",\n              name: "Discover Iten",\n              url: SITE_URL,\n              description: "A practical local guide to accommodation, training, food, essential services and experiences in Iten, Kenya."\n            }).replace(/</g, "\\\\u003c")\n          }}\n        />\n      </body>
    </html>
  );
}
