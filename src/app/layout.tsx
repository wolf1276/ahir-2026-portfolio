import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";


const editionBody = localFont({
  src: "../../public/fonts/CabinetGrotesk-Medium.ttf",
  variable: "--edition-body",
  display: "swap",
});

const editionDisplay = localFont({
  src: "../../public/fonts/ClashDisplay-Semibold.ttf",
  variable: "--edition-display",
  weight: "600",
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
          "min-h-screen edition-body antialiased relative",
          editionBody.variable,
          editionDisplay.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            <a href="#edition-content" className="edition-skip">Skip to content</a>
            <div className="edition-frame">
              <div className="edition-folio" aria-hidden="true"><span>Personal portfolio</span><span>Kolkata, India / 2026</span></div>
              <div className="edition-sheet">
                <header className="edition-nav">
                  <Link href="/" className="edition-brand" aria-label="Ahir Sarkar home">as<span>.</span></Link>
                  <nav aria-label="Portfolio">
                    <Link href="/#about">About</Link>
                    <Link href="/#projects">Projects</Link>
                    <Link href="/resume">Resume</Link>
                    <Link href="/#contact">Contact</Link>
                  </nav>
                </header>
                <div id="edition-content" tabIndex={-1}>{children}</div>
              </div>
            </div>
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
