import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://brandonktaylor.com"),
  title: { default: "Brandon K. Taylor | Serving Congressional District 29", template: "%s | Brandon K. Taylor" },
  description: "Official website of Brandon K. Taylor, SDEC Committeeman for Congressional District 29 and Precinct Chair for Precinct 323.",
  openGraph: { title: "Brandon K. Taylor", description: "Serving Congressional District 29. Building stronger communities.", url: "https://brandonktaylor.com", siteName: "Brandon K. Taylor", type: "website" },
  alternates: { canonical: "/" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skipLink" href="#main-content">Skip to main content</a><Header /><main id="main-content">{children}</main><Footer /></body></html>;
}
