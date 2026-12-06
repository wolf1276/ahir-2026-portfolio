import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Résumé",
  description: "View Ahir Sarkar’s résumé, including software projects, technical skills, education at IEM Kolkata, and CAD experience.",
  alternates: { canonical: "/resume" },
  openGraph: { title: "Résumé | Ahir Sarkar", description: "Projects, skills, education, and experience.", url: "/resume", siteName: "Ahir Sarkar", type: "website" },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
