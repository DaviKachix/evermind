import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Evermind Geek — Digital Growth Agency",
    template: "%s | Evermind Geek",
  },
  description:
    "Evermind Geek is a digital growth agency in Arusha, Tanzania, creating strategic brands, high-performing websites, content and digital campaigns for ambitious businesses.",
  applicationName: "Evermind Geek",
  authors: [{ name: "Evermind Geek" }],
  creator: "Evermind Geek",
  publisher: "Evermind Geek",
  category: "Digital Agency",
  keywords: [
    "digital agency Tanzania",
    "web design Arusha",
    "branding Tanzania",
    "digital marketing",
    "website development",
    "Evermind Geek",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_TZ",
    siteName: "Evermind Geek",
    title: "Evermind Geek — Digital Growth Agency",
    description:
      "Strategy, design, technology and content for ambitious brands.",
    images: [
      {
        url: "/images/home-bg.jpg",
        width: 1024,
        height: 1024,
        alt: "Evermind Geek digital agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Evermind Geek — Digital Growth Agency",
    description:
      "Strategy, design, technology and content for ambitious brands.",
    images: ["/images/home-bg.jpg"],
  },
  icons: {
    icon: "/images/evermindgeek logo.jpg",
    apple: "/images/evermindgeek logo.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#061321",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-TZ">
      <body>{children}</body>
    </html>
  );
}
