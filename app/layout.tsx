import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { ClerkProvider } from "@clerk/nextjs";
import { Analytics } from "@vercel/analytics/next";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://myverse.app";

const outfit = Outfit({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "MyVerse",
    template: "%s | MyVerse",
  },
  description:
    "Write what you think, feel what you live, share what you are. MyVerse is a text-based expression platform for thoughts, feelings, stories & daily logs.",
  keywords: [
    "writing",
    "journaling",
    "thoughts",
    "feelings",
    "stories",
    "daily log",
    "self expression",
  ],
  openGraph: {
    title: "MyVerse — Your World in Words",
    description:
      "A safe space to write your thoughts, feelings, stories and daily moments.",
    url: BASE_URL,
    siteName: "MyVerse",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MyVerse",
    description:
      "A safe space to write your thoughts, feelings, stories and daily moments.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} h-full antialiased`}>
        <ClerkProvider>
          <Header />
          {children}
          <Footer />
        </ClerkProvider>
        <Analytics />
      </body>
    </html>
  );
}