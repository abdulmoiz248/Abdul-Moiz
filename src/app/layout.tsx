import type { Metadata } from "next";
import "./globals.css";
import  Header from "@/components/Layouts/Header";
import CustomScrollbar from "@/components/Layouts/CustomScrollbar";
import { Analytics } from "@vercel/analytics/next"
import FooterSection from "@/components/Layouts/Footer";
import ChatWidget from "@/components/Chatbot/ChatWidget";

const SITE_URL = "https://abdul-moiz-b419.vercel.app";
const SITE_NAME = "Abdul Moiz Portfolio";
const DESCRIPTION =
  "Abdul Moiz is a full-stack and AI developer from Lahore, Pakistan, building Next.js, NestJS, and machine learning products. Explore his projects, freelance work, and Hygieia, an AI-powered healthcare platform.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Abdul Moiz | Full-Stack & AI Developer",
    template: "%s | Abdul Moiz",
  },
  description: DESCRIPTION,
  keywords: [
    "Abdul Moiz",
    "Abdul Moiz portfolio",
    "full-stack developer",
    "AI developer",
    "Next.js developer",
    "NestJS developer",
    "machine learning engineer",
    "freelance developer Lahore",
    "Pakistan software engineer",
    "Hygieia",
  ],
  authors: [{ name: "Abdul Moiz", url: SITE_URL }],
  creator: "Abdul Moiz",
  publisher: "Abdul Moiz",
  category: "technology",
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
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Abdul Moiz | Full-Stack & AI Developer",
    description: DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Abdul Moiz - Full-Stack & AI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Moiz | Full-Stack & AI Developer",
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "T6KEfvY5mg61yDcFbDKpQCYP_4-yBhpBp51u4_IQn20",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdul Moiz",
  url: SITE_URL,
  image: `${SITE_URL}/me.jpg`,
  jobTitle: "Full-Stack & AI Developer",
  description: DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  sameAs: [
    "https://github.com/abdulmoiz248",
    "https://www.linkedin.com/in/abdul-moiz-170222246/",
  ],
  knowsAbout: [
    "Next.js",
    "NestJS",
    "React",
    "Machine Learning",
    "Artificial Intelligence",
    "Full-Stack Development",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: DESCRIPTION,
  author: {
    "@type": "Person",
    name: "Abdul Moiz",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="T6KEfvY5mg61yDcFbDKpQCYP_4-yBhpBp51u4_IQn20" />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body >
        <Analytics/>
        <CustomScrollbar/>
        <Header/>
        {children}
        <FooterSection/>
        <ChatWidget/>
      </body>
    </html>
  );
}