import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";


const skyBody = localFont({
  src: "../../public/fonts/CabinetGrotesk-Medium.ttf",
  variable: "--sky-body-font",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ahirrr.in"),
  verification: { google: "OWOq5G5G4c_UTS7-YrEzMb32ANh-v0D3_5p81VLIPSk" },
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen sky-body antialiased relative",
          skyBody.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            <a href="#sky-content" className="sky-skip">Skip to content</a>
            <div className="sky-frame">
              <header className="sky-nav">
                <Link href="/" className="sky-brand" aria-label="Ahir Sarkar home"><span aria-hidden="true">✦</span> AS</Link>
                <nav aria-label="Portfolio">
                  <Link href="/#about">About</Link>
                  <Link href="/#work">Experience</Link>
                  <Link href="/#projects">Projects</Link>
                  <Link href="/resume">Resume</Link>
                </nav>
                <Link href="/#contact" className="sky-nav-contact">Contact</Link>
              </header>
              <div id="sky-content" tabIndex={-1}>{children}</div>
            </div>
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
