// app/layout.tsx
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "easymde/dist/easymde.min.css";
import { SessionProvider } from "next-auth/react";
import Script from "next/script";
import PwaRegister from "@/components/PwaRegister";

const workSans = localFont({
  src: [
    {
      path: "./fonts/WorkSans-Black.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-Thin.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-ExtraLight.ttf",
      weight: "100",
      style: "normal",
    },
  ],
  variable: "--font-work-sans",
});

const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || "";


export const metadata: Metadata = {
  title: {
    default: "Fredsazy - Software Development, DevOps & Tech Insights",
    template: "%s | Fredsazy",
  },
  description:
    "Software development, DevOps, and technology insights by Iria Fredrick Victor (Fredsazy). Practical engineering guides, code tutorials, and tech strategy for modern builders.",
  keywords: [
    "software development",
    "DevOps",
    "programming",
    "tech blog",
    "engineering",
    "Next.js",
    "React",
    "cloud computing",
    "developer tools",
    "tech insights",
  ],
  authors: [
    {
      name: "Iria Fredrick Victor (Fredsazy)",
      url: "https://fredsazy.com/about",
    },
  ],
  creator: "Iria Fredrick Victor (Fredsazy)",
  publisher: "Fredsazy",
  metadataBase: new URL("https://fredsazy.com"),
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Fredsazy - Software Development, DevOps & Tech Insights",
    description:
      "Practical engineering guides, code tutorials, and tech strategy for modern builders.",
    siteName: "Fredsazy",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fredsazy - Tech Insights by Iria Fredrick Victor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fredsazy — Technology, Engineering & AI Insights",
    description:
      "Practical perspectives on technology, software engineering, AI, and product strategy.",
    creator: "@fredsazy",
    site: "@fredsazy",
    images: [
      {
        url: "https://fredsazy.com/opengraph-image",
        alt: "Fredsazy — thoughtful perspectives on technology and engineering",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    // Add other verification codes as needed
  },
  category: "technology",
  classification: "Technology Blog",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    title: "Fredsazy",
    statusBarStyle: "black-translucent",
  },
  applicationName: "Fredsazy",
  generator: "Next.js",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" }],
  },
  other: {
    "msapplication-TileColor": "#0f172a",
    "theme-color": "#0f172a",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={workSans.variable}>
      <head>

        {/* Google Analytics */}
        {GA_TRACKING_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  try {
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_TRACKING_ID}');
                  } catch (e) {
                    console.warn('gtag init failed', e);
                  }
                `,
              }}
            />
          </>
        )}
      </head>
      <body>
        <PwaRegister />
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
