import type { Metadata } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://markdev-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "MarkDev | Front-End & Full-Stack Developer Portfolio",
  description:
    "MarkDev is a front-end and full-stack developer building modern, responsive, user-friendly applications with strong UI taste and practical product thinking.",
  keywords: [
    "MarkDev",
    "Mark Fernandez",
    "front-end developer",
    "full-stack developer",
    "TypeScript portfolio",
    "Next.js portfolio",
    "web developer Philippines",
  ],
  openGraph: {
    title: "MarkDev | Front-End & Full-Stack Developer",
    description:
      "Portfolio of MarkDev, a developer focused on clean UI, responsive products, and practical user-centered web experiences.",
    url: siteUrl,
    siteName: "MarkDev",
    images: [
      {
        url: "/MD.png",
        width: 1200,
        height: 1200,
        alt: "MarkDev brand mark",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MarkDev | Front-End & Full-Stack Developer",
    description:
      "Modern developer portfolio focused on polished UI, responsive products, and recruiter-friendly presentation.",
    images: ["/MD.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
