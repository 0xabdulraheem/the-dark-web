"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Hero from "./components/chapters/Hero";
import Ch00Origins from "./components/chapters/Ch00Origins";
import Ch01Layers from "./components/chapters/Ch01Layers";
import Ch02DarkWebs from "./components/chapters/Ch02DarkWebs";
import Ch03Tor from "./components/chapters/Ch03Tor";
import Ch04SearchEngines from "./components/chapters/Ch04SearchEngines";
import Ch05SilkRoad from "./components/chapters/Ch05SilkRoad";
import Ch06Marketplaces from "./components/chapters/Ch06Marketplaces";
import Ch07Forums from "./components/chapters/Ch07Forums";
import Ch08Ransomware from "./components/chapters/Ch08Ransomware";
import Ch09Services from "./components/chapters/Ch09Services";
import Ch10EncryptedComms from "./components/chapters/Ch10EncryptedComms";
import Ch11DataLeaks from "./components/chapters/Ch11DataLeaks";
import Ch12Scraping from "./components/chapters/Ch12Scraping";
import Ch13Tails from "./components/chapters/Ch13Tails";
import Ch14Crypto from "./components/chapters/Ch14Crypto";
import Ch15Hosting from "./components/chapters/Ch15Hosting";
import Ch16Stories from "./components/chapters/Ch16Stories";
import Ch17Links from "./components/chapters/Ch17Links";

export default function Home() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className={`px-6 md:px-12 transition-all duration-300 ${collapsed ? "lg:ml-12" : "lg:ml-72"}`}>
        <Hero />
        <Ch00Origins />
        <Ch01Layers />
        <Ch02DarkWebs />
        <Ch03Tor />
        <Ch04SearchEngines />
        <Ch05SilkRoad />
        <Ch06Marketplaces />
        <Ch07Forums />
        <Ch08Ransomware />
        <Ch09Services />
        <Ch10EncryptedComms />
        <Ch11DataLeaks />
        <Ch12Scraping />
        <Ch13Tails />
        <Ch14Crypto />
        <Ch15Hosting />
        <Ch16Stories />
        <Ch17Links />

        <footer className="py-12 text-center text-sm text-muted-foreground border-t border-border/50 max-w-4xl mx-auto">
          <p>The Dark Dive — A Practical Deep Dive into the Dark Web</p>
          <p className="mt-1 text-xs">
            Based on The Dark Dive podcast by Searchlight Cyber · For educational purposes only
          </p>
        </footer>
      </main>
    </div>
  );
}
