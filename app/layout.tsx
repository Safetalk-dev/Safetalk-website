import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: "SafeTalk — Someone to talk to, without giving your name",
  description:
    "SafeTalk matches you with a listener for chat, voice, or video. You never share a phone number. When you hang up, the conversation is erased.",
  keywords: [
    "SafeTalk",
    "anonymous listening",
    "peer support",
    "private chat",
    "mental health",
  ],
};

export const viewport: Viewport = {
  themeColor: "#f4f7f5",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
