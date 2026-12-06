import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developer Résumé",
  description: "View or download Ahir Sarkar’s developer résumé, with experience, education, and selected engineering projects.",
  alternates: { canonical: "/resume" },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
