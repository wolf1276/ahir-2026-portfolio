import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function ResumePage() {
  return <main className="shell inner-page">
    <p className="eyebrow mono">Developer profile / PDF</p>
    <h1 className="page-title">Résumé</h1>
    <p className="page-summary">Ahir Sarkar’s experience, education, and selected work.</p>
    <div className="detail-actions">
      <a href="/resume.pdf" className="button primary">Open PDF <ArrowUpRight size={16} aria-hidden="true" /></a>
      <a href="/resume.pdf" download="Ahir-Sarkar-Resume.pdf" className="button">Download <ArrowDown size={16} aria-hidden="true" /></a>
      <Link href="/projects" className="button">View projects</Link>
    </div>
    <div className="detail-grid">
      <section className="detail-block">
        <h2>Selected engineering work</h2>
        <ul className="resume-list">
          <li><Link href="/projects/aftertrace">Aftertrace</Link> · Data incident investigation and repeatable fixture checks.</li>
          <li><Link href="/projects/avensdex">Avensdex</Link> · Deterministic order matching and signed settlement.</li>
          <li><Link href="/projects/doodle">PayGig</Link> · Milestone-based escrow programs on Solana.</li>
        </ul>
      </section>
      <section className="detail-block">
        <h2>Education</h2>
        <p>B.Tech in Computer Science &amp; Engineering (AI), Institute of Engineering &amp; Management, Kolkata.</p>
      </section>
    </div>
  </main>;
}
