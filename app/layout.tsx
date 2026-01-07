import "./globals.css";
import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "SmartScopeEdu – Learn Smart. Grow Confident.",
  description:
    "SmartScopeEdu helps students improve English, download free notes, and get daily job & internship updates.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-gray-100 text-gray-900 antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
