import "./globals.css";
import { siteConfig } from "@/src/config/site";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: `${siteConfig.localName} | Maharashtra Jobs Portal`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
    languages: {
      "mr-IN": "/",
      "en-IN": "/?lang=en",
    },
  },
  keywords: [
    "Maharashtra jobs",
    "सरकारी नोकरी",
    "MPSC jobs",
    "Maharashtra government recruitment",
    "Maharashtra private jobs",
    "job portal Marathi",
  ],
  openGraph: {
    title: `${siteConfig.localName} | Maharashtra Jobs Portal`,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    alternateLocale: siteConfig.alternateLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.localName} | Maharashtra Jobs Portal`,
    description: siteConfig.description,
    creator: siteConfig.socialHandle,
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
};

export default function RootLayout({ children }) {
  return (
    <html lang="mr-IN">
      <body className="m-0 p-0 antialiased">{children}</body>
    </html>
  );
}
