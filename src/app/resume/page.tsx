import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { DATA } from "@/data/resume";

export default function ResumePage() {
  return (
    <main className="press-page press-subpage">
      <header className="press-case-header">
        <Link href="/" aria-label="Ahir Sarkar, homepage">{DATA.name}</Link>
        <Link href="/#projects">Projects</Link>
      </header>
      <section aria-labelledby="resume-title">
        <div className="press-resume-toolbar">
          <h1 id="resume-title">Resume</h1>
          <a href="/resume.pdf" className="press-button" download>
            Download PDF <ArrowDown aria-hidden className="size-4" />
          </a>
        </div>
        <div className="resume-preview">
          <Image
            src="/resume-preview.webp"
            alt="Visual preview of Ahir Sarkar’s resume. Use the PDF link to read the original document."
            width={1240}
            height={1754}
            sizes="(max-width: 780px) 92vw, 736px"
            priority
          />
        </div>
      </section>
    </main>
  );
}
