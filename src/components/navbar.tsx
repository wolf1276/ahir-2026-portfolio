import { ModeToggle } from "@/components/mode-toggle";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between px-6 py-5 text-sm">
      <Link href="/" className="font-medium tracking-tight">
        ahir
      </Link>
      <nav className="flex items-center gap-6">
        <Link href="/resume">Resume</Link>
        <ModeToggle className="size-4 cursor-pointer" />
      </nav>
    </header>
  );
}
