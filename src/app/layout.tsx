import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Keonakhon Kawan | Senior Full-Stack & Backend Engineer",
  description: "Professional portfolio of Keonakhon Kawan, a highly motivated and detail-oriented Software Developer with 6+ years of experience in Backend development, Database design, DevOps infrastructure, and Frontend applications.",
  keywords: [
    "Keonakhon Kawan",
    "Software Developer",
    "Full-Stack Developer",
    "Backend Engineer",
    "Next.js Portfolio",
    "Node.js Developer",
    "Python Developer",
    "Laos Developer",
    "Remote Software Engineer"
  ],
  authors: [{ name: "Keonakhon Kawan" }],
  creator: "Keonakhon Kawan",
  openGraph: {
    title: "Keonakhon Kawan | Senior Full-Stack & Backend Engineer",
    description: "6+ years of experience building scalable backend services, robust database architectures, automated DevOps systems, and responsive user interfaces.",
    type: "website",
    locale: "en_US",
    siteName: "Keonakhon Kawan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Keonakhon Kawan | Senior Full-Stack & Backend Engineer",
    description: "6+ years of experience building high-performance web applications and backend systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="bg-brand-dark text-slate-100 min-h-screen selection:bg-brand-accent/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
