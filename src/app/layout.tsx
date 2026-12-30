import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ahirrr.in"),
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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ahir Sarkar",
  url: "https://www.ahirrr.in/",
  jobTitle: "Developer, CAD Designer and Community Manager",
  image: "https://www.ahirrr.in/me.png",
  sameAs: [
    "https://github.com/wolf1276",
    "https://www.linkedin.com/in/ahir-sarkar/",
    "https://x.com/ahirgrinds",
    "https://medium.com/@ahirsarkar2022",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Institute of Engineering & Management, Kolkata",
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
          "min-h-screen overflow-x-clip bg-background font-sans antialiased relative",
          geist.variable,
          geistMono.variable
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {/* Before paint: the intro plays once per visit. */}
        <script dangerouslySetInnerHTML={{ __html: 'sessionStorage.getItem("intro")&&document.documentElement.classList.add("intro-seen")' }} />
        <video className="bg-video" src="/bg-topo.mp4" poster="/bg-topo-poster.webp" autoPlay loop muted playsInline aria-hidden />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <TooltipProvider delayDuration={0}>
            <Navbar />
            <div className="relative z-10 max-w-6xl mx-auto min-h-screen pt-4 pb-16 px-6">
              {children}
            </div>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
