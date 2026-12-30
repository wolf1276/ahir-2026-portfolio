"use client";

import { Quote } from "lucide-react";
import { useEffect, useState } from "react";

// Technology-tagged quotes only. The tag is case-sensitive.
const API = "https://api.quotable.kurokeita.dev/api/quotes/random?tags=Technology";

// Shown if the API is down or slow.
const QUOTES = [
  // Open Source Summit Europe, October 2026
  { content: "I use AI to do the things that I'm bad at.", author: "Linus Torvalds, 2026" },
  // Linux kernel mailing list, July 2026
  { content: "AI is a tool, just like other tools we use. And it's clearly a useful one.", author: "Linus Torvalds, 2026" },
  // London Tech Week, June 2025
  { content: "This new programming language is called human.", author: "Jensen Huang, 2025" },
  // Post on X, February 2025
  { content: "There's a new kind of coding I call \u2018vibe coding\u2019, where you fully give in to the vibes, embrace exponentials, and forget that the code even exists.", author: "Andrej Karpathy, 2025" },
];

export default function QuoteSection() {
  const [quote, setQuote] = useState<(typeof QUOTES)[number] | null>(null);

  useEffect(() => {
    fetch(API, { signal: AbortSignal.timeout(5000) })
      .then((res) => res.json())
      .then(({ quote }) => setQuote({ content: quote.content, author: quote.author.name }))
      // Any failure, including an unexpected response shape, lands here.
      .catch(() => setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]));
  }, []);

  return (
    <div className="border border-border bg-card/30 rounded-xl p-8 relative overflow-hidden flex items-center min-h-[120px]">
      {/* Large Background Quote Symbol */}
      <Quote className="absolute left-6 size-24 text-muted-foreground/10 stroke-[1] pointer-events-none" />
      
      <div className="relative z-10 w-full flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8 pl-12 pr-2">
        <p className="text-muted-foreground text-sm sm:text-base italic font-medium leading-relaxed text-left max-w-lg">
          &ldquo;{quote?.content ?? "Loading..."}&rdquo;
        </p>
        <span className="text-foreground text-sm sm:text-base italic font-semibold whitespace-nowrap self-end md:self-auto">
          &mdash; {quote?.author ?? "Anonymous"}
        </span>
      </div>
    </div>
  );
}
