import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: "ETHRAVANE — AI Research & Safety",
  description: "Independent AI research focused on safety, alignment and responsible development.",
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}