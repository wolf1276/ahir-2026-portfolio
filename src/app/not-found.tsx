import Link from "next/link";

export default function NotFound() {
  return <main className="shell inner-page">
    <p className="eyebrow mono">404 / Not found</p>
    <h1 className="page-title">Wrong turn.</h1>
    <p className="page-summary">That page isn’t here. You can find the current case studies in the project index.</p>
    <div className="detail-actions"><Link className="button primary" href="/projects">Browse the projects</Link><Link className="button" href="/">Home</Link></div>
  </main>;
}
