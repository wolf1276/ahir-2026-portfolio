import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description: "View Ahir Sarkar's resume and experience as a developer, CAD designer and community manager.",
  alternates: { canonical: "/resume" },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
