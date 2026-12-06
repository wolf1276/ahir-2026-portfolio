"use client";

import { Quote } from "lucide-react";
import { useEffect, useState } from "react";

// Helper: simple retry wrapper for fetch
async function retryFetch(url: string, attempts = 3, delayMs = 500): Promise<Response> {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
      // Non‑2xx response – treat as failure to retry
      throw new Error(`Bad status ${res.status}`);
    } catch (e) {
      if (i === attempts - 1) throw e;
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  // Should never reach here
  throw new Error('Exhausted retries');
}

type QuoteData = { content: string; author: string };

// Curated local quotes fallback list
const LOCAL_QUOTES: QuoteData[] = [
  { content: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { content: "Simplicity is prerequisite for reliability.", author: "Edsger W. Dijkstra" },
  { content: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { content: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { content: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { content: "Experience is the name everyone gives to their mistakes.", author: "Oscar Wilde" },
  { content: "Knowledge is power.", author: "Francis Bacon" },
];

async function fetchRandomQuote(): Promise<QuoteData> {
  // 1️⃣ DummyJSON (Fast & reliable)
  try {
    const res = await retryFetch("https://dummyjson.com/quotes/random", 2, 300);
    const json = await res.json();
    if (json?.quote && json?.author) {
      return { content: json.quote, author: json.author };
    }
  } catch (e) {
    console.warn("DummyJSON quote fetch failed, fallback →", e);
  }

  // 2️⃣ ZenQuotes
  try {
    const res = await retryFetch("https://zenquotes.io/api/random", 2, 300);
    const json = await res.json();
    if (json?.[0]?.q && json?.[0]?.a) {
      return { content: json[0].q, author: json[0].a };
    }
  } catch (e) {
    console.warn("ZenQuotes failed, fallback →", e);
  }

  // 3️⃣ Quotable
  try {
    const res = await retryFetch("https://api.quotable.io/random", 1, 300);
    const json = await res.json();
    if (json?.content && json?.author) {
      return { content: json.content, author: json.author };
    }
  } catch (e) {
    console.warn("Quotable failed, fallback →", e);
  }

  // 4️⃣ Local randomized fallback
  const randomIndex = Math.floor(Math.random() * LOCAL_QUOTES.length);
  return LOCAL_QUOTES[randomIndex];
}

export default function QuoteSection() {
    const [quote, setQuote] = useState<{content:string; author:string} | null>(null);
  useEffect(() => {
    async function fetchQuote() {
      try {
        const { content, author } = await fetchRandomQuote();
        setQuote({ content, author });
      } catch (e) {
        console.error("Unable to load a quote:", e);
        setQuote({ content: "Quote could not be loaded", author: "—" });
      }
    }
    fetchQuote();
  }, []);
  return (
    <div className="border border-border bg-card/30 rounded-xl p-4 sm:p-5 relative overflow-hidden">
      {/* Large Background Quote Symbol */}
      <Quote className="absolute left-3 top-2 size-14 sm:size-20 text-muted-foreground/10 stroke-[1] pointer-events-none" />
      
      <div className="relative z-10 w-full flex flex-col lg:flex-row lg:items-baseline justify-between gap-2.5 lg:gap-4 sm:pl-4">
        <p className="text-muted-foreground text-sm sm:text-base italic font-medium leading-relaxed text-left max-w-lg">
          &ldquo;{quote?.content ?? "Loading..."}&rdquo;
        </p>
        <span className="text-foreground text-sm sm:text-base italic font-semibold text-right lg:shrink-0 self-end lg:self-auto">
          &mdash; {quote?.author ?? "Anonymous"}
        </span>
      </div>
    </div>
  );
}
