import type { Metadata, Viewport } from "next";
import { Fraunces, Noto_Sans, Noto_Sans_Malayalam } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout";
import { fallbackContent, fetchContent, SiteContent } from "@/lib/cms";
import { siteConfig } from "@/data/siteConfig";
import { management, schoolInfo } from "@/data/siteData";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });
const notoSans = Noto_Sans({ variable: "--font-noto-sans", subsets: ["latin"], display: "swap" });
// Malayalam font is only downloaded when Malayalam text is actually shown
const notoMl = Noto_Sans_Malayalam({
  variable: "--font-noto-ml",
  subsets: ["malayalam"],
  display: "swap",
  preload: false,
});

const title = `${schoolInfo.popularName} Vettom — ${schoolInfo.currentName}`;
const description = `${schoolInfo.currentName} (${schoolInfo.popularName}), Vettom, Tirur, Malappuram — a free, charitable special school for differently-abled children since 2002. Education, therapy, vocational training, meals and transport, run by ${schoolInfo.organization}. Sponsor a meal, buy student-made products or donate (80G).`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: title, template: `%s | ${schoolInfo.popularName}, Vettom` },
  description,
  applicationName: schoolInfo.popularName,
  keywords: [
    "Shanti Special School Vettom",
    "Santhi Special School Vettom",
    "Shanthi Special School",
    "P Balakrishnan Master Memorial Special School",
    "special school Vettom",
    "special school Tirur",
    "special school Malappuram",
    "special education Kerala",
    "school for differently abled children Kerala",
    "Vettam Kalasamskarika Vedi",
    "sponsor a meal special school",
    "donate special school Kerala 80G",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: `${schoolInfo.popularName}, Vettom`,
    title,
    description,
    url: "/",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Students and staff of Shanti Special School, Vettom" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og-cover.jpg"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#b0185e",
  width: "device-width",
  initialScale: 1,
};

/** Read the Google Sheet once at build time. If it fails, the site still builds with sample content. */
async function getInitialContent(): Promise<SiteContent> {
  try {
    return await fetchContent(15000);
  } catch (err) {
    console.warn("⚠ Could not read Google Sheet at build time — using fallback content.", err);
    return fallbackContent;
  }
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await getInitialContent();
  const phone = schoolInfo.phone || content.settings.phone || management[0]?.phone;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["School", "NGO"],
    "@id": `${siteConfig.siteUrl}/#school`,
    name: schoolInfo.currentName,
    alternateName: [schoolInfo.popularName, schoolInfo.historicalName, "Shanthi Special School Vettom"],
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/images/logo.webp`,
    image: `${siteConfig.siteUrl}/images/og-cover.jpg`,
    description,
    slogan: schoolInfo.motto,
    foundingDate: "2002-09-02",
    telephone: phone ? `+91${phone.replace(/\D/g, "").slice(-10)}` : undefined,
    email: schoolInfo.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Vettam PO",
      addressLocality: "Tirur",
      addressRegion: "Kerala",
      postalCode: schoolInfo.pincode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: schoolInfo.geo.lat, longitude: schoolInfo.geo.lng },
    areaServed: ["Vettom", "Tirur", "Malappuram"],
    parentOrganization: { "@type": "Organization", name: schoolInfo.organization },
    nonprofitStatus: "Nonprofit",
    sameAs: Object.values(schoolInfo.social).filter(Boolean),
    // Helps Google show the school as a place that accepts donations
    potentialAction: { "@type": "DonateAction", target: `${siteConfig.siteUrl}/support/` },
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${notoSans.variable} ${notoMl.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ClientLayout initialContent={content}>{children}</ClientLayout>
      </body>
    </html>
  );
}
