import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "sonner";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-nunito",
});

const siteUrl = "https://www.dctechpools.co.za";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Denny Tech Blue Horizon Pools | Swimming Pool Services South Africa",
    template: "%s | Denny Tech Blue Horizon Pools",
  },
  description:
    "Denny Tech Blue Horizon Pools — South Africa's premier swimming pool specialists. Expert pool construction, renovations, maintenance & repairs in Johannesburg, Pretoria, Cape Town & beyond. 15+ years experience. Get a free quote today.",
  keywords: [
    "swimming pool South Africa",
    "swimming pool company",
    "pool construction South Africa",
    "pool renovation South Africa",
    "pool maintenance South Africa",
    "pool repairs",
    "fibreglass pool",
    "marbelite pool",
    "swimming pool Johannesburg",
    "swimming pool Pretoria",
    "swimming pool Cape Town",
    "pool installation",
    "eco-friendly pool",
    "pool services",
    "Denny Tech Blue Horizon Pools",
    "Denny Tech Pools",
    "Blue Horizon Pools",
  ],
  authors: [{ name: "Denny Tech Blue Horizon Pools", url: siteUrl }],
  creator: "Denny Tech Blue Horizon Pools",
  publisher: "Denny Tech Blue Horizon Pools",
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
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: siteUrl,
    siteName: "Denny Tech Blue Horizon Pools",
    title: "Denny Tech Blue Horizon Pools | Swimming Pool Services South Africa",
    description:
      "South Africa's premier pool specialists — construction, renovation, maintenance & eco-friendly solutions. 500+ happy clients, 15+ years experience.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Denny Tech Blue Horizon Pools — Premium Swimming Pool Services South Africa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Denny Tech Blue Horizon Pools | Swimming Pool Services South Africa",
    description:
      "South Africa's premier pool specialists — construction, renovation, maintenance & eco-friendly solutions.",
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en-ZA" className="scroll-smooth dark" data-scroll-behavior="smooth" suppressHydrationWarning>
        <head>
          {/*
            Runs before first paint so the page never flashes the wrong theme.
            Dark is the default: only an explicit "light" choice opts out, and a
            blocked localStorage (private mode) still lands on dark.

            Also marks a repeat visit in this session, so the intro splash
            (components/splash) is hidden by CSS before it can flash.
          */}
          <script
            dangerouslySetInnerHTML={{
              __html:
                "(function(){var d=document.documentElement;" +
                "try{var t=localStorage.getItem('theme');d.classList.toggle('dark',t!=='light');}" +
                "catch(e){d.classList.add('dark');}" +
                "try{if(sessionStorage.getItem('dtbh-splash'))d.setAttribute('data-splash','skip');}catch(e){}})();",
            }}
          />
          {/* Without JavaScript the splash could never lift, so never show it. */}
          <noscript>
            <style>{".splash{display:none!important}"}</style>
          </noscript>
        </head>
        <body className={`${nunito.variable} antialiased`}>
          <ThemeProvider>
            <Toaster position="top-center" richColors />
            {children}
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
