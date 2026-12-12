import type { Metadata, Viewport } from "next";
import { SITE } from "@/utils/site";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { GeistPixelSquare } from "geist/font/pixel";

// Same families as the ui-components repo: Inter for UI, Plus Jakarta Sans for headings, JetBrains Mono for code.
const inter = Inter({ subsets: ["latin"], variable: "--font-ui" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-head" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code" });
import "./globals.css";
import Footer from "@/components/Footer";
import { ContactCard } from "@/components/ContactCard";
import { MotionProvider } from "@/components/MotionProvider";
import { PageTransitions } from "@/components/PageTransitions";
import { InspectProvider } from "@/components/inspect/InspectProvider";
import { TopBar } from "@/components/inspect/TopBar";
import { LayersPanel } from "@/components/inspect/LayersPanel";
import { InspectPanel } from "@/components/inspect/InspectPanel";
import { Terminal } from "@/components/inspect/Terminal";
import { FrameLabel } from "@/components/inspect/FrameLabel";
import { Board } from "@/components/inspect/Board";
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
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
    { media: "(prefers-color-scheme: dark)", color: "#191918" },
  ],
  colorScheme: "light dark",
};

// Applies a saved theme before first paint, so there's no flash. First-party and tiny; without it
// (or without JavaScript) the site follows the system setting through CSS light-dark().
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

// Structured data so search engines tie the site, the person and the profiles together.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.name,
      description: SITE.oneLine,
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
    // The theme script sets data-theme before React hydrates, so that one attribute may differ.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body
        className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable} ${GeistPixelSquare.variable} antialiased relative min-h-screen bg-desk text-ink`}
      >
        <TracwellAnalytics />
        <MotionProvider>
          <PageTransitions>
            <InspectProvider>
              <TopBar />
              <LayersPanel />
              <InspectPanel />
              <Terminal />
              {/* The page is drawn as a frame on a desk, between the two panels. */}
              <main className="desk min-h-screen px-3 pb-12 pt-16 sm:px-6 sm:pt-20 min-[1200px]:px-[264px]">
                <FrameLabel />
                <Board>
                  {children}
                  <ContactCard />
                  <Footer />
                </Board>
              </main>
              <CommandMenu />
            </InspectProvider>
          </PageTransitions>
        </MotionProvider>
      </body>
    </html>
  );
}
