import { LanguageProvider, SkipLink } from "@/i18n/Language";
import { seo } from "@/i18n/seo";
import type { Metadata, Viewport } from "next";
import { Montserrat, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ReducedMotionWrapper } from "@/components/ui/ReducedMotionWrapper";
import { CustomCursor } from "@/components/ui/CustomCursor";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#800020",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://amina-elhaddad.com"),
  title: {
    default: seo.fr.title,
    template: "%s | Amina EL HADDAD",
  },
  description: seo.fr.description,
  keywords: seo.fr.keywords,
  authors: [{ name: "Amina El Haddad" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: seo.fr.title,
    description: seo.fr.summary,
    type: "website",
    url: "/",
    siteName: seo.fr.site,
    locale: seo.fr.locale,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: seo.fr.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.fr.title,
    description: seo.fr.summary,
    images: [{ url: "/opengraph-image", alt: seo.fr.title }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <LanguageProvider>
          <SkipLink />
          <ReducedMotionWrapper>
            <CustomCursor />
            {children}
          </ReducedMotionWrapper>
        </LanguageProvider>
      </body>
    </html>
  );
}
