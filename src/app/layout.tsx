import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import  Header from "@/components/Layouts/Header";
import CustomScrollbar from "@/components/Layouts/CustomScrollbar";
import { Analytics } from "@vercel/analytics/next"
import FooterSection from "@/components/Layouts/Footer";
import ChatWidget from "@/components/Chatbot/ChatWidget";
import JsonLd from "@/components/seo/JsonLd";
import { siteGraph } from "@/lib/jsonld";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_ROLE,
  OG_LOCALE,
  TWITTER_CARD_DEFAULT,
} from "@/lib/seo";

export const metadata: Metadata = {
  // metadataBase makes every relative OG/Twitter image resolve to an absolute URL,
  // which crawlers require. Without it social previews silently break.
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    // Child pages set only their own title; the site name is appended automatically.
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  alternates: {
    canonical: "/",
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
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: OG_LOCALE,
    // Image comes from app/opengraph-image.tsx and is injected automatically.
  },
  twitter: {
    card: TWITTER_CARD_DEFAULT,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: [{ url: "/favicon.ico" }],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/me-2.jpg" }],
  },
  verification: {
    google: "T6KEfvY5mg61yDcFbDKpQCYP_4-yBhpBp51u4_IQn20",
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    "profile:first_name": "Abdul",
    "profile:last_name": "Moiz",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Warm up the origins used by the GitHub contributions graph and chat API. */}
        <link rel="preconnect" href="https://api.github.com" />
        <link rel="dns-prefetch" href="https://api.github.com" />
        <meta name="author" content={SITE_NAME} />
        <meta name="apple-mobile-web-app-title" content={SITE_NAME} />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="occupation" content={SITE_ROLE} />
      </head>
      <body >
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-562BWPGS"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());`}
        </Script>
        {/* Person + WebSite graph lives in the layout so it is present on every route. */}
        <JsonLd data={siteGraph()} />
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
