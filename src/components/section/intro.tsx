"use client";

import { useEffect, useRef } from "react";

// Both layers share one drawing space, so the outline and the filled name line up exactly.
const VIEW = "0 0 1000 340";
const NAME = { x: 100, y: 220, textLength: 800, lengthAdjust: "spacingAndGlyphs" } as const;

// Opening screen, like a CAD drawing: draft the name, scan the map into it, fly through the "i".
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const mask = useRef<HTMLDivElement>(null);
  const name = useRef<SVGTextElement>(null);

  useEffect(() => {
    const el = root.current;
    const skip = () => document.documentElement.classList.add("intro-seen");

    // Zoom into the stem of the "i", so the letter ends up filling the screen.
    const text = name.current;
    if (text?.getClientRects().length) {
      const box = text.getExtentOfChar(2);
      const at = new DOMPoint(box.x + box.width / 2, box.y + box.height * 0.62).matrixTransform(text.getScreenCTM()!);
      mask.current!.style.transformOrigin = `${at.x}px ${at.y}px`;
    }
    sessionStorage.setItem("intro", "1");

    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      if (!el?.isConnected) skip(); // left the page: don't replay on the way back
    };
  }, []);

  return (
    <div ref={root} aria-hidden className="intro">
      <video className="intro-map" src="/bg-topo.mp4" poster="/bg-topo-poster.webp" autoPlay loop muted playsInline />
      <div ref={mask} className="intro-mask">
        <svg viewBox={VIEW} className="intro-sheet">
          <text ref={name} {...NAME} className="intro-fill">Ahir Sarkar</text>
        </svg>
      </div>

      <div className="intro-draft">
        <svg viewBox={VIEW} className="intro-sheet">
          {/* Construction lines: cap height, x-height, baseline, left and right edges. */}
          <g className="draft-guide">
            {["M0 113H1000", "M0 140H1000", "M0 220H1000", "M100 40V300", "M900 40V300"].map((d) => (
              <path key={d} d={d} pathLength={1} />
            ))}
          </g>
          <text {...NAME} className="draft-outline">Ahir Sarkar</text>
          {/* Dimensions with arrowheads. */}
          <g className="draft-dim font-mono">
            <path d="M100 275H900M100 265V285M900 265V285M114 270L100 275L114 280M886 270L900 275L886 280" />
            <path d="M60 113V220M50 113H70M50 220H70M55 127L60 113L65 127M55 206L60 220L65 206" />
            <text x={500} y={297} textAnchor="middle">800.00</text>
            <text transform="translate(44 167) rotate(-90)" textAnchor="middle">107.00</text>
            <g className="draft-notes">
              <text x={100} y={60}>AHIR_SARKAR.SLDPRT</text>
              <text x={900} y={60} textAnchor="end">SCALE 1:1</text>
            </g>
          </g>
          <path className="draft-scan" d="M100 85V250" />
        </svg>
      </div>
    </div>
  );
}
