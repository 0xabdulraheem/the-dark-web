"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Globe, Network, Route, Search, BookOpen, ShoppingCart,
  MessageSquare, Lock, Server, Radio, Database, Code, Usb,
  Bitcoin, Cloud, Bookmark, Link, Menu, X, ChevronRight,
  PanelLeftClose, PanelLeft, History
} from "lucide-react";

const chapters = [
  { id: "hero", label: "Home", icon: Globe },
  { id: "origins", label: "Why the Dark Web Exists", icon: History },
  { id: "layers", label: "Three Layers of the Internet", icon: Globe },
  { id: "dark-webs", label: "The Multiple Dark Webs", icon: Network },
  { id: "tor", label: "Tor: How It Works", icon: Route },
  { id: "search-engines", label: "Search Engines & Directories", icon: Search },
  { id: "silk-road", label: "The Silk Road Story", icon: BookOpen },
  { id: "marketplaces", label: "Dark Web Marketplaces", icon: ShoppingCart },
  { id: "forums", label: "Hacking Forums", icon: MessageSquare },
  { id: "ransomware", label: "Ransomware Groups", icon: Lock },
  { id: "services", label: "Service Providers", icon: Server },
  { id: "encrypted-comms", label: "Encrypted Communications", icon: Radio },
  { id: "data-leaks", label: "Data Leaks", icon: Database },
  { id: "scraping", label: "Scraping the Dark Web", icon: Code },
  { id: "tails", label: "Tails OS Setup", icon: Usb },
  { id: "crypto", label: "Cryptocurrency Guide", icon: Bitcoin },
  { id: "hosting", label: "Hosting on the Dark Web", icon: Cloud },
  { id: "stories", label: "Stories from the Podcast", icon: Bookmark },
  { id: "links", label: "The .Onion Link Directory", icon: Link },
];

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const [active, setActive] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const top = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setActive(top.target.id);
        }
      },
      { rootMargin: "-10% 0px -80% 0px", threshold: 0 }
    );

    chapters.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  }, []);

  return (
    <>
      {/* mobile hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-card/90 backdrop-blur border border-border"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* collapsed: thin expand strip on desktop */}
      {collapsed && (
        <div className="hidden lg:flex fixed top-0 left-0 h-full w-12 bg-card/50 backdrop-blur border-r border-border/50 z-40 flex-col items-center py-4">
          <button
            onClick={() => setCollapsed(false)}
            className="p-2 rounded-lg hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors"
            title="Open sidebar"
          >
            <PanelLeft size={18} />
          </button>
        </div>
      )}

      {/* sidebar panel */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-card border-r border-border z-40 overflow-y-auto transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:-translate-x-full" : "lg:translate-x-0"}`}
      >
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-primary">The Dark Dive</h2>
            <p className="text-xs text-muted-foreground mt-1">a practical deep dive</p>
          </div>
          <button
            onClick={() => setCollapsed(true)}
            className="hidden lg:flex p-1.5 rounded-md hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors"
            title="Close sidebar"
          >
            <PanelLeftClose size={16} />
          </button>
        </div>

        <nav className="p-3 space-y-0.5">
          {chapters.map((ch, i) => {
            const Icon = ch.icon;
            const isActive = active === ch.id;
            const chNum = i > 0 ? i : null;
            return (
              <button
                key={ch.id}
                onClick={() => scrollTo(ch.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-all text-left ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <Icon size={16} className="shrink-0" />
                <span className="truncate">
                  {chNum !== null && (
                    <span className="text-xs text-muted-foreground mr-1.5">{chNum}.</span>
                  )}
                  {ch.label}
                </span>
                {isActive && <ChevronRight size={14} className="ml-auto shrink-0" />}
              </button>
            );
          })}
        </nav>

        <div className="p-4 mt-4 border-t border-border">
          <p className="text-xs text-muted-foreground">
            18 chapters · 60+ .onion links · CLI tools
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Sources: podcast · dark.fail · Reddit · OSINT
          </p>
        </div>
      </aside>

      {/* mobile overlay backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
