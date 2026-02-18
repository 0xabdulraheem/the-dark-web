"use client";

import { useState } from "react";
import { Copy, Check, AlertTriangle, Globe } from "lucide-react";

export function Section({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number?: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-16 border-b border-border/50 scroll-mt-4">
      <div className="max-w-4xl mx-auto">
        {number !== undefined && (
          <span className="text-xs font-mono text-muted-foreground mb-2 block">
            chapter {String(number).padStart(2, "0")}
          </span>
        )}
        <h2 className="text-3xl font-bold mb-8 text-foreground">{title}</h2>
        <div className="space-y-6 text-[15px] leading-relaxed text-foreground/85">
          {children}
        </div>
      </div>
    </section>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-card border border-border rounded-lg p-5 ${className}`}>
      {children}
    </div>
  );
}

export function OnionLink({ url, label }: { url: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <span className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 rounded px-2 py-0.5 group">
      <Globe size={12} className="text-green-400 shrink-0" />
      <code className="text-green-400 text-xs font-mono break-all">
        {label || url}
      </code>
      <button
        onClick={copy}
        className="opacity-0 group-hover:opacity-100 transition-opacity ml-1"
        title="Copy link"
      >
        {copied ? <Check size={12} className="text-green-300" /> : <Copy size={12} className="text-green-400/60" />}
      </button>
    </span>
  );
}

export function CodeBlock({ code, language = "python" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block relative group">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border/50">
        <span className="text-xs text-muted-foreground font-mono">{language}</span>
        <button
          onClick={copy}
          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "copied" : "copy"}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm">
        <code className="font-mono text-foreground/90">{code}</code>
      </pre>
    </div>
  );
}

export function Warning({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
      <AlertTriangle size={18} className="text-yellow-500 shrink-0 mt-0.5" />
      <div className="text-sm text-yellow-200/80">{children}</div>
    </div>
  );
}

export function InfoBox({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
      {title && <p className="text-sm font-semibold text-primary mb-2">{title}</p>}
      <div className="text-sm text-foreground/80">{children}</div>
    </div>
  );
}

export function Badge({
  children,
  color = "blue",
}: {
  children: React.ReactNode;
  color?: "blue" | "green" | "red" | "yellow" | "purple" | "orange" | "gray";
}) {
  const colors = {
    blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    green: "bg-green-500/10 text-green-400 border-green-500/20",
    red: "bg-red-500/10 text-red-400 border-red-500/20",
    yellow: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    orange: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    gray: "bg-gray-500/10 text-gray-400 border-gray-500/20",
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  );
}

export function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-sm font-bold text-primary">
        {number}
      </div>
      <div className="flex-1 pt-0.5">
        <p className="font-semibold text-foreground mb-2">{title}</p>
        <div className="text-foreground/80 text-sm space-y-2">{children}</div>
      </div>
    </div>
  );
}
