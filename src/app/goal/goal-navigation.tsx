"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function GoalNavigation({ items }: { items: readonly (readonly [string, string])[] }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target) && menu.current) {
        menu.current.open = false;
      }
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <details
      ref={menu}
      className="goal-menu"
      onKeyDown={event => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          menu.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="Portfolio navigation"><span className="goal-menu-label">INDEX</span><span className="goal-menu-icon" aria-hidden="true"><i /><i /></span></summary>
      <nav aria-label="Main navigation" onClick={event => {
        if (event.target instanceof Element && event.target.closest("a") && menu.current) {
          menu.current.open = false;
        }
      }}>
        {items.map(([id, label]) => <a href={`#${id}`} key={id}>{label}<span aria-hidden="true">↗</span></a>)}
        <Link href="/resume">Résumé <span aria-hidden="true">↗</span></Link>
        <Link href="/">Original portfolio <span aria-hidden="true">↗</span></Link>
      </nav>
    </details>
  );
}
