import type { Metadata, Viewport } from "next";
import { SITE } from "@/utils/site";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { PageTransitions } from "@/components/PageTransitions";
import { CommandMenu } from "@/components/CommandMenu";
import { TracwellAnalytics } from "@/components/TracwellAnalytics";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "Saurabh Chauhan",
    "saura3h",
    "starc007",
    "Design Engineer",
    "Frontend Engineer",
    "Design Engineer India",
    "React",
    "Next.js",
    "TypeScript",
    "Motion",
    "Tracwell",
    "beUI",
    "dotsafe",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  // Agents can fetch the Markdown version of each page.
  alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
  icons: { icon: "/profile.png", apple: "/profile.png" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_US",
    firstName: "Saurabh",
    lastName: "Chauhan",
    username: "starc007",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    creator: SITE.twitter,
    site: SITE.twitter,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
  ],
};

// Structured data so search engines tie the site, the person and the profiles together.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.name,
      alternateName: ["Saurabh", "starc007", "saura3h"],
      url: SITE.url,
      image: `${SITE.url}/profile.png`,
      jobTitle: SITE.role,
      email: `mailto:${SITE.email}`,
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      sameAs: SITE.sameAs,
      knowsAbout: ["Design engineering", "Frontend engineering", "React", "Next.js", "TypeScript", "Motion design", "Rust", "Developer tools", "AI agents"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en",
      publisher: { "@id": `${SITE.url}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE.url}/#profile`,
      url: SITE.url,
      name: SITE.title,
      isPartOf: { "@id": `${SITE.url}/#website` },
      mainEntity: { "@id": `${SITE.url}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.classList.toggle('dark',localStorage.getItem('theme')==='dark')}catch{}` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased relative min-h-screen bg-canvas text-ink`}
      >
        <TracwellAnalytics />
        <ThemeProvider>
          <MotionProvider>
            <PageTransitions>
              <ScrollProgress />
              <main className="mx-auto max-w-160 px-4 pt-8 pb-8 sm:px-8 sm:pt-16 sm:pb-12">
                <SiteNav />
                {children}
                <Footer />
              </main>
              <CommandMenu />
            </PageTransitions>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
