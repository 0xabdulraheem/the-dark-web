"use client";

import { useState } from "react";
import { Shield, ChevronDown, X } from "lucide-react";

const chapters = [
  "Why the Dark Web Exists",
  "The Three Layers of the Internet",
  "The Multiple Dark Webs",
  "Tor: How It Actually Works",
  "Search Engines & Directories",
  "The Silk Road Story",
  "Dark Web Marketplaces",
  "Hacking Forums",
  "Ransomware Groups & Leak Sites",
  "Dark Web Service Providers",
  "Encrypted Communications",
  "Data Leaks — The Main Event",
  "Scraping the Dark Web",
  "Tails OS — Maximum Anonymity",
  "Cryptocurrency Guide for Oman",
  "Hosting a Website on the Dark Web",
  "Stories from the Podcast",
  "The .Onion Link Directory",
];

export default function Hero() {
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      {bannerVisible && (
        <div className="absolute top-6 left-0 right-0 z-30 flex justify-center px-4">
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-4 py-2 flex items-center gap-3 max-w-xl">
            <Shield size={14} className="text-yellow-400 shrink-0" />
            <span className="text-xs text-yellow-300">
              For educational and security research purposes only.
            </span>
            <button onClick={() => setBannerVisible(false)} className="shrink-0 text-yellow-400/60 hover:text-yellow-300 transition-colors">
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-3xl pt-16">
        <h1 className="text-6xl md:text-7xl font-black mb-4 tracking-tight">
          <span className="text-foreground">The </span>
          <span className="text-primary">Dark</span>
          <span className="text-foreground"> Dive</span>
        </h1>

        <p className="text-xl text-muted-foreground mb-4 font-light">
          A Practical Deep Dive into the Dark Web
        </p>

        <p className="text-sm text-muted-foreground mb-12 max-w-xl mx-auto">
          18 chapters covering origins, Tor, marketplaces, data leaks, and hands-on tools.
          Sources: The Dark Dive podcast, dark.fail, Ahmia, Reddit (r/onions, r/darknet, r/TOR),
          security blogs, official project sites, and verified OSINT research.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left max-w-2xl mx-auto mb-16">
          {chapters.map((ch, i) => (
            <button
              key={i}
              onClick={() =>
                document
                  .querySelectorAll("section")[i + 1]
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-card border border-transparent hover:border-border transition-all group text-sm"
            >
              <span className="text-xs font-mono text-primary w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                {ch}
              </span>
            </button>
          ))}
        </div>

        <button
          onClick={() => document.getElementById("origins")?.scrollIntoView({ behavior: "smooth" })}
          className="animate-bounce text-muted-foreground hover:text-primary transition-colors"
        >
          <ChevronDown size={28} />
        </button>
      </div>
    </section>
  );
}
