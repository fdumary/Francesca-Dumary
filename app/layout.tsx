import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "./globals.css";
import { site } from "@/lib/data";

const description =
  "Francesca Dumary is a frontend and full-stack developer in South Florida. She designs in Figma and builds in TypeScript, React and Python.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Francesca Dumary | Frontend and full-stack developer",
  description,
  openGraph: {
    title: "Francesca Dumary | Frontend and full-stack developer",
    description,
    type: "website",
    url: site.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#050a1c",
};

// Structured data so search engines show the right name, role and profiles.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin, site.github],
  address: { "@type": "PostalAddress", addressLocality: "Pompano Beach", addressRegion: "FL", addressCountry: "US" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Florida Atlantic University" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
