import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { person } from "@/data/developer-portfolio";
import "./globals.css";

const cabinet = localFont({
  src: "../../public/fonts/CabinetGrotesk-Medium.ttf",
  variable: "--type-body",
  display: "swap",
});
const clash = localFont({
  src: "../../public/fonts/ClashDisplay-Semibold.ttf",
  variable: "--type-display",
  weight: "600",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(person.site),
  title: { default: "Ahir Sarkar", template: "%s | Ahir Sarkar" },
  description: person.description,
  verification: { google: "OWOq5G5G4c_UTS7-YrEzMb32ANh-v0D3_5p81VLIPSk" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cabinet.variable} ${clash.variable}`}>
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <header className="site-head">
          <div className="shell head-inner">
            <Link href="/" className="wordmark" aria-label="Ahir Sarkar home">
              <span className="monogram" aria-hidden="true">a<span>.</span></span><span>Ahir Sarkar</span>
            </Link>
            <nav aria-label="Main">
              <Link href="/projects">Work</Link>
              <Link href="/#about">About</Link>
              <Link className="nav-resume" href="/resume">Résumé <ArrowUpRight size={14} aria-hidden="true" /></Link>
            </nav>
          </div>
        </header>
        <div id="content">{children}</div>
        <footer className="site-foot">
          <div className="shell footer-inner">
            <div><Link className="footer-name" href="/">Ahir Sarkar</Link><p>Developer · Kolkata, India</p></div>
            <nav aria-label="Elsewhere">
              <Link href="/gallery">Gallery</Link>
              <a href={person.github}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href={person.linkedin}>LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href={person.x}>X <ArrowUpRight size={13} aria-hidden="true" /></a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
