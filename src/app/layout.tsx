import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk, Syne } from "next/font/google";
import { PROFILE, SITE_URL } from "@/data/profile";
import { SmoothScrollProvider } from "@/lib/motion/SmoothScrollProvider";
import { ChromeEntranceRail } from "@/components/ui/ChromeEntranceRail";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollAnimationSystem } from "@/lib/motion/ScrollAnimationSystem";
import "@/styles/tokens.css";
import "@/styles/globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.brandDisplay} — ${PROFILE.fullName} | B.Tech CSE (Core) Portfolio`,
    template: `%s | ${PROFILE.brandDisplay}`,
  },
  description: PROFILE.summary,
  keywords: [
    "Anurag Pandey",
    "B.Tech CSE Core",
    "KCC Institute of Technology",
    "AKTU",
    "Greater Noida",
    "Software Developer Intern",
    "Web Development",
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "Google Cloud Platform",
    "BigQuery",
    "Jarvis AI Voice Assistant",
    "REUNITE",
  ],
  authors: [{ name: PROFILE.fullName, url: SITE_URL }],
  creator: PROFILE.fullName,
  publisher: PROFILE.fullName,
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: SITE_URL,
    siteName: PROFILE.brandDisplay,
    title: `${PROFILE.brandDisplay} — ${PROFILE.fullName} Portfolio`,
    description: PROFILE.summary,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${PROFILE.fullName} — B.Tech CSE (Core) Student Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.brandDisplay} — ${PROFILE.fullName} Portfolio`,
    description: PROFILE.summary,
    images: ["/images/og-image.jpg"],
  },
  other: {
    "llms-txt": `${SITE_URL}/llms.txt`,
  },
};

function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${PROFILE.fullName} — Portfolio`,
        description: PROFILE.summary,
        inLanguage: "en",
        author: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${PROFILE.fullName} — Personal Portfolio`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.fullName,
        alternateName: [PROFILE.brandDisplay, PROFILE.preferredName],
        url: SITE_URL,
        image: `${SITE_URL}/images/anurag-hero.webp`,
        email: `mailto:${PROFILE.email}`,
        description: PROFILE.summary,
        jobTitle: "B.Tech Computer Science and Engineering Student",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Greater Noida",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: PROFILE.education.institution,
          parentOrganization: {
            "@type": "CollegeOrUniversity",
            name: PROFILE.education.university,
          },
        },
        knowsAbout: [
          "Python",
          "JavaScript",
          "HTML",
          "CSS",
          "Git",
          "GitHub",
          "Visual Studio Code",
          "Netlify",
          "Google Cloud Platform",
          "BigQuery",
          "Cloud Data Analytics",
          "Software Development",
          "Web Development",
          "Artificial Intelligence",
        ],
        sameAs: PROFILE.socialLinks
          .filter((link) => link.external)
          .map((link) => link.href),
      },
      ...PROFILE.projects.map((project) => ({
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/#project-${project.id}`,
        name: project.name,
        description: project.description,
        creator: { "@id": `${SITE_URL}/#person` },
        genre: project.category,
        keywords: project.technologies.join(", "),
        creativeWorkStatus: project.status,
      })),
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildStructuredData();

  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs profile summary" />
        <link rel="alternate" type="application/json" href="/profile.json" title="Structured JSON profile" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <ChromeEntranceRail />
          <ScrollAnimationSystem />
          {children}
          <CustomCursor />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
