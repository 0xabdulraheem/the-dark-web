"use client";

import { Section, Card, Badge, InfoBox } from "../ui";

const groups = [
  {
    name: "LockBit",
    status: "disrupted",
    statusColor: "yellow" as const,
    desc: "The most prolific ransomware group in history. Started as ABCD ransomware in 2019, rebranded to LockBit in 2020. Operated as Ransomware-as-a-Service (RaaS) with dozens of affiliates. Hit thousands of organizations worldwide.",
    story: "In February 2024, Operation Cronos (FBI, NCA, Europol + 10 countries) seized LockBit's infrastructure, leak site, and source code. LockBit tried a comeback but was breached again in May 2025 — their own database was leaked with the message 'Don't do crime. Crime is bad. XOXO from Prague.' The leak exposed affiliate conversations, Bitcoin addresses, and victim negotiation chats.",
    victims: "1,700+ known victims",
  },
  {
    name: "ALPHV / BlackCat",
    status: "exit scammed",
    statusColor: "red" as const,
    desc: "Sophisticated group using Rust-based ransomware (rare). Known for triple extortion: encrypt data + threaten to leak + DDoS the victim. Had a searchable leak site where anyone could look up victims.",
    story: "FBI seized their site in December 2023, but ALPHV 'unseized' it within hours. They then hit Change Healthcare (part of UnitedHealth Group) for a $22 million ransom — one of the largest ever paid. After collecting, ALPHV exit-scammed their own affiliates — took the money and shut down, leaving affiliates unpaid.",
    victims: "1,000+ known victims",
  },
  {
    name: "RansomHub",
    status: "rose then vanished",
    statusColor: "orange" as const,
    desc: "Emerged in early 2024 as LockBit and ALPHV declined. Quickly became the most active group. Attracted many former LockBit and ALPHV affiliates looking for a new platform.",
    story: "Grew explosively through 2024, peaking as the #1 group by victim count. Then in early 2025, their infrastructure went dark — their leak site stopped updating. The reasons are unclear (internal collapse, law enforcement, or voluntary retirement).",
    victims: "500+ known victims in under a year",
  },
  {
    name: "Qilin (Agenda)",
    status: "active",
    statusColor: "green" as const,
    desc: "Gained worldwide attention in June 2024 when they attacked the NHS (UK National Health Service) through a third-party lab provider called Synnovis. The attack disrupted blood tests and surgeries across London hospitals.",
    story: "The NHS attack caused over 1,100 planned operations and 2,000+ outpatient appointments to be postponed. Qilin published stolen data including patient records. The group operates a RaaS model and targets healthcare, education, and government sectors.",
    victims: "200+ known victims",
  },
  {
    name: "Cl0p",
    status: "active",
    statusColor: "green" as const,
    desc: "Specializes in exploiting zero-day vulnerabilities in enterprise file transfer software. Responsible for the massive MOVEit Transfer hack (2023) that breached 2,500+ organizations and exposed data of 60+ million people.",
    story: "Cl0p's approach is unique — they do not encrypt files. Instead, they steal data through zero-days and threaten to publish it. The MOVEit campaign alone hit hundreds of companies, government agencies, and universities worldwide in a single wave.",
    victims: "3,000+ known victims",
  },
];

export default function Ch08Ransomware() {
  return (
    <Section id="ransomware" number={9} title="Ransomware Groups & Leak Sites">
      <p>
        Ransomware is the most financially devastating cybercrime category. Groups encrypt victims&apos; data,
        steal sensitive files, and demand payment (usually in Bitcoin or Monero) to restore access and prevent
        publication. They operate leak sites on the dark web where they name victims and publish stolen data
        if payment is refused.
      </p>

      <div>
        <h3 className="text-xl font-semibold mb-3">How it works</h3>
        <div className="grid gap-3 md:grid-cols-3">
          <Card className="border-red-500/20">
            <h4 className="font-semibold text-red-400 mb-2">Double Extortion</h4>
            <p className="text-sm text-foreground/80">
              Encrypt the victim&apos;s files AND steal their data. &quot;Pay us to decrypt your files, and also
              pay us not to publish your stolen data online.&quot; This is now the standard model.
            </p>
          </Card>
          <Card className="border-orange-500/20">
            <h4 className="font-semibold text-orange-400 mb-2">Triple Extortion</h4>
            <p className="text-sm text-foreground/80">
              Double extortion PLUS DDoS attacks against the victim, or contacting the victim&apos;s
              customers/partners directly to pressure them. &quot;We will DDoS your website until you pay.&quot;
            </p>
          </Card>
          <Card className="border-purple-500/20">
            <h4 className="font-semibold text-purple-400 mb-2">Ransomware-as-a-Service (RaaS)</h4>
            <p className="text-sm text-foreground/80">
              The group develops the ransomware and runs the infrastructure. &quot;Affiliates&quot; (independent
              hackers) deploy it against targets and split the ransom — typically 70-80% to the affiliate,
              20-30% to the group. This scales the operation massively.
            </p>
          </Card>
        </div>
      </div>

      <InfoBox title="From the podcast (Episode 4: Ransomware)">
        <p>
          Jim Simpson (Director of Threat Intelligence, Searchlight Cyber): &quot;The dark web is where
          the entire ransomware lifecycle plays out. Initial access is purchased on forums. The ransomware
          is deployed. Negotiations happen over Tor chat. Stolen data is published on leak sites. And
          law enforcement monitors all of it. The leak sites are actually one of our best intelligence
          sources — they tell us who got hit, when, and what data was taken.&quot;
        </p>
      </InfoBox>

      <div>
        <h3 className="text-xl font-semibold mb-4">Major Groups</h3>
        <div className="space-y-4">
          {groups.map((g) => (
            <Card key={g.name}>
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-lg font-bold">{g.name}</h4>
                <Badge color={g.statusColor}>{g.status}</Badge>
              </div>
              <p className="text-sm text-foreground/80 mb-2">{g.desc}</p>
              <div className="p-3 rounded bg-secondary/30 text-sm text-foreground/70 mb-2">
                <p className="font-medium text-foreground/90 mb-1">The story:</p>
                {g.story}
              </div>
              <p className="text-xs text-primary font-mono">{g.victims}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Ransomware Leak Sites</h3>
        <p>
          Every major ransomware group operates a &quot;leak site&quot; — a .onion website on Tor. When a victim
          refuses to pay, the group publishes the stolen data on this site for anyone to download. The sites
          typically show:
        </p>
        <ul className="mt-2 space-y-1 text-foreground/80">
          <li className="flex gap-2"><span className="text-primary">→</span> Victim company name and logo</li>
          <li className="flex gap-2"><span className="text-primary">→</span> A countdown timer (&quot;pay within 72 hours or we publish&quot;)</li>
          <li className="flex gap-2"><span className="text-primary">→</span> Sample data (proof they have the goods)</li>
          <li className="flex gap-2"><span className="text-primary">→</span> Full data dump download links (after deadline expires)</li>
          <li className="flex gap-2"><span className="text-primary">→</span> Sometimes — the ransom amount demanded</li>
        </ul>
        <p className="mt-3">
          You can monitor ransomware victims in real-time using the free API at{" "}
          <code className="text-primary">ransomware.live/api</code> — this aggregates data from all known
          leak sites. More on this in the scraping chapter.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Seized Leak Sites</h3>
        <Card className="border-red-500/30 text-center py-6">
          <p className="text-red-400 font-bold text-lg mb-3">THIS SITE HAS BEEN SEIZED</p>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            When law enforcement seizes a ransomware leak site, they replace it with a banner showing all
            participating agencies (often a dozen or more flags). These banners have become iconic trophies
            in the cybersecurity community. The LockBit seizure banner in February 2024 even used LockBit&apos;s
            own site design to mock them — posting countdown timers that revealed information about the
            group&apos;s leaders instead of victims.
          </p>
        </Card>
      </div>

      <InfoBox title="IBM X-Force: Info stealers up 266% year-over-year">
        <p>
          The 2024 IBM X-Force Threat Intelligence Index reported a 266% increase in info stealer malware.
          This is directly connected to ransomware — stolen credentials from info stealers are sold on forums
          and used by ransomware affiliates to gain initial access to victim networks. The info stealer →
          credential sale → initial access → ransomware pipeline is now the most common attack chain.
        </p>
      </InfoBox>
    </Section>
  );
}
