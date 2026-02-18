"use client";

import { Section, Card, Badge, InfoBox } from "../ui";

const platforms = [
  {
    name: "Telegram",
    badge: "most used by criminals",
    badgeColor: "red" as const,
    desc: "Not technically part of the dark web, but it has become the #1 platform for cybercriminal communication outside of Tor. Channels and groups host everything from stealer log dumps to carding tutorials to ransomware recruitment.",
    why: [
      "Channels can have unlimited subscribers — perfect for broadcasting stolen data",
      "Bots automate sales (add to cart, pay in crypto, receive download link)",
      "Groups enable real-time collaboration between criminals",
      "Secret chats have end-to-end encryption and self-destruct timers",
      "Relatively lax moderation compared to other platforms (improving since 2024)",
      "Easy to create anonymous accounts with virtual phone numbers",
    ],
    find: "See the detailed section below — we cover exactly where and how to find channels.",
    scrape: "Pyrogram or Telethon Python libraries. Free account = 500 channels, Premium = 1,000. Create a sock puppet account, join channels, scrape with scripts. Channels die frequently — replenish every 30-45 days.",
    telegramDetails: true,
  },
  {
    name: "Signal",
    badge: "privacy gold standard",
    badgeColor: "green" as const,
    desc: "End-to-end encrypted messaging with open-source protocol. Used by journalists, activists, and privacy-conscious individuals. Some criminals use it for private one-on-one comms, but it lacks the channel/group broadcasting features that make Telegram attractive for large-scale criminal operations.",
    why: [
      "True end-to-end encryption (even Signal's servers cannot read messages)",
      "Open-source and independently audited",
      "Minimal metadata collection",
      "Disappearing messages built-in",
    ],
    find: "Signal is person-to-person — you need someone's phone number or username to contact them. Not useful for discovering criminal communities.",
  },
  {
    name: "Session",
    badge: "no phone number",
    badgeColor: "purple" as const,
    desc: "Decentralized messenger built on the Oxen blockchain. Does not require a phone number or email to sign up — you get a random Session ID. Messages routed through an onion-routing network similar to Tor. Growing in popularity among privacy communities.",
    why: [
      "No phone number or email required — truly anonymous signup",
      "Onion-routing for message delivery",
      "Decentralized — no central server to seize",
      "Open-source",
    ],
  },
  {
    name: "Tox",
    badge: "peer-to-peer",
    badgeColor: "blue" as const,
    desc: "Peer-to-peer encrypted messaging with no central servers. Popular in malware development communities. Each user gets a Tox ID (a long hex string) — you need someone's ID to contact them.",
    why: [
      "Completely serverless — messages go directly between users",
      "No metadata stored anywhere",
      "Popular among malware developers for customer support",
    ],
  },
  {
    name: "Matrix / Element",
    badge: "federated",
    badgeColor: "blue" as const,
    desc: "Federated, encrypted group chat protocol. Element is the most popular client. Some criminal communities have set up private Matrix servers. The federation model means no single entity controls the network.",
    why: [
      "Self-hostable — criminals can run their own servers",
      "End-to-end encryption optional per room",
      "Bridges to other platforms (IRC, Telegram, etc.)",
    ],
  },
  {
    name: "Briar",
    badge: "works over Tor",
    badgeColor: "green" as const,
    desc: "Designed for activists and journalists in hostile environments. Can work over Tor, Wi-Fi, or Bluetooth mesh networking — no internet required. Messages synced directly between devices. Very secure but limited to Android.",
    why: [
      "Can work without internet (mesh networking via Bluetooth/Wi-Fi)",
      "Built-in Tor support",
      "No central servers whatsoever",
      "Designed for extreme threat models",
    ],
  },
];

export default function Ch10EncryptedComms() {
  return (
    <Section id="encrypted-comms" number={11} title="Encrypted Communications">
      <p>
        The dark web extends beyond Tor hidden services. A massive amount of cybercriminal activity happens
        on encrypted messaging platforms — especially Telegram. Understanding these platforms is essential
        for anyone doing threat intelligence or monitoring data leaks.
      </p>

      <InfoBox title="From the podcast (Episode on Encrypted Communications)">
        <p>
          Vlad (Threat Intelligence Analyst): &quot;Telegram has basically become a second dark web. You can
          find stealer logs, combo lists, database leaks — all for free in public channels. Some channels
          have hundreds of thousands of subscribers. The barrier to entry is zero — you do not need Tor,
          you do not need technical skills. Just open Telegram and search.&quot;
        </p>
      </InfoBox>

      <div className="space-y-4">
        {platforms.map((p) => (
          <Card key={p.name}>
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <Badge color={p.badgeColor}>{p.badge}</Badge>
            </div>
            <p className="text-sm text-foreground/80 mb-3">{p.desc}</p>

            <div className="mb-3">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">why criminals use it</p>
              <ul className="space-y-1">
                {p.why.map((w, i) => (
                  <li key={i} className="text-sm text-foreground/70 flex gap-2">
                    <span className="text-primary shrink-0">→</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            {p.find && (
              <div className="mb-2">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">how to find channels</p>
                <p className="text-sm text-foreground/70">{p.find}</p>
              </div>
            )}

            {p.scrape && (
              <div className="p-3 rounded bg-secondary/30 text-sm text-foreground/70">
                <p className="font-medium text-foreground/90 text-xs uppercase tracking-wider mb-1">scraping</p>
                {p.scrape}
              </div>
            )}
          </Card>
        ))}
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">How to Actually Find Telegram Channels (Step by Step)</h3>
        <p className="text-foreground/80 mb-4">
          You cannot just say &quot;go search Telegram.&quot; That is not helpful. Here is exactly where to look,
          with real URLs and tools you can use right now.
        </p>

        <div className="space-y-3">
          <Card className="border-blue-500/20">
            <h4 className="font-semibold text-blue-400 mb-2">Method 1: Telegram Search Tools (clearnet websites)</h4>
            <p className="text-sm text-foreground/80 mb-3">
              Telegram&apos;s built-in search is terrible — it barely finds public channels by keyword. These
              third-party websites index Telegram channels and let you search them properly:
            </p>
            <div className="space-y-2 text-sm">
              <div className="p-2 rounded bg-secondary/30">
                <p className="font-medium text-foreground/90">TGStat — <code className="text-primary">tgstat.com</code></p>
                <p className="text-xs text-foreground/60 mt-0.5">
                  The best Telegram analytics platform. Go to <code className="text-primary">tgstat.com/channels/search</code> and
                  search for keywords like &quot;stealer logs&quot;, &quot;combo list&quot;, &quot;database leak&quot;, &quot;cloud logs&quot;.
                  It shows channel stats (subscribers, growth, activity) and lets you browse by category and country.
                  Used by OSINT researchers and threat intelligence analysts (recommended by Bellingcat).
                </p>
              </div>
              <div className="p-2 rounded bg-secondary/30">
                <p className="font-medium text-foreground/90">Telemetr.io — <code className="text-primary">telemetr.io</code></p>
                <p className="text-xs text-foreground/60 mt-0.5">
                  Similar to TGStat. Channel rankings by country and category, search by keyword, tracks
                  subscriber counts and post frequency. Good for discovering channels in specific regions.
                </p>
              </div>
              <div className="p-2 rounded bg-secondary/30">
                <p className="font-medium text-foreground/90">Lyzem — <code className="text-primary">lyzem.com</code></p>
                <p className="text-xs text-foreground/60 mt-0.5">
                  Search engine specifically for Telegram content. Searches across channel posts (not just
                  channel names). Type a keyword and it shows matching posts from public channels. Useful for
                  finding channels that posted specific data types.
                </p>
              </div>
              <div className="p-2 rounded bg-secondary/30">
                <p className="font-medium text-foreground/90">IntelX Telegram Search — <code className="text-primary">intelx.io/tools?tab=telegram</code></p>
                <p className="text-xs text-foreground/60 mt-0.5">
                  Intelligence X has a dedicated Telegram search tool. It indexes Telegram channel content
                  and lets you search by keyword, email, domain, or phone number. Some features require a
                  paid API key, but basic search is free.
                </p>
              </div>
              <div className="p-2 rounded bg-secondary/30">
                <p className="font-medium text-foreground/90">TGStat Post Search — <code className="text-primary">tgstat.com/en/search</code></p>
                <p className="text-xs text-foreground/60 mt-0.5">
                  Search across all indexed Telegram posts (not just channel names). Enter a domain like
                  &quot;@company.com&quot; to find posts mentioning it — useful for checking if your
                  organization&apos;s data has been leaked on Telegram.
                </p>
              </div>
            </div>
          </Card>

          <Card className="border-green-500/20">
            <h4 className="font-semibold text-green-400 mb-2">Method 2: Direct Telegram Search (inside the app)</h4>
            <p className="text-sm text-foreground/80 mb-2">
              Open Telegram → tap the search bar → type keywords. Here are search terms that actually work:
            </p>
            <div className="grid gap-2 sm:grid-cols-2 text-xs">
              <div className="p-2 rounded bg-secondary/30">
                <code className="text-primary">cloud stealer logs</code>
                <p className="text-foreground/60 mt-0.5">Channels posting infostealer output (RedLine, Raccoon, Vidar logs)</p>
              </div>
              <div className="p-2 rounded bg-secondary/30">
                <code className="text-primary">combo list free</code>
                <p className="text-foreground/60 mt-0.5">Email:password combo lists from various breaches</p>
              </div>
              <div className="p-2 rounded bg-secondary/30">
                <code className="text-primary">database leak 2024</code>
                <p className="text-foreground/60 mt-0.5">Recent database dumps shared publicly</p>
              </div>
              <div className="p-2 rounded bg-secondary/30">
                <code className="text-primary">free logs daily</code>
                <p className="text-foreground/60 mt-0.5">Channels posting free stealer logs every day</p>
              </div>
              <div className="p-2 rounded bg-secondary/30">
                <code className="text-primary">credit card dump</code>
                <p className="text-foreground/60 mt-0.5">Carding channels (financial fraud data)</p>
              </div>
              <div className="p-2 rounded bg-secondary/30">
                <code className="text-primary">leak zone</code>
                <p className="text-foreground/60 mt-0.5">General leak-sharing communities</p>
              </div>
            </div>
            <p className="text-xs text-foreground/60 mt-2">
              Many channels are public and appear directly in search. Private channels require invite links —
              these are shared on forums (BreachForums, Dread) and in other Telegram channels.
            </p>
          </Card>

          <Card className="border-yellow-500/20">
            <h4 className="font-semibold text-yellow-400 mb-2">Method 3: Forum Cross-References</h4>
            <p className="text-sm text-foreground/80">
              Cybercrime forums always link to Telegram channels. On BreachForums (when it was active),
              almost every vendor had a Telegram channel linked in their profile. On Dread, subdreads for
              markets and vendors contain Telegram invite links. The pattern: find a forum → find vendor
              profiles → follow their Telegram links. Even after forums get seized, cached versions on
              archive.org or in researcher databases preserve the Telegram links.
            </p>
          </Card>

          <Card className="border-red-500/20">
            <h4 className="font-semibold text-red-400 mb-2">Important Reality Check</h4>
            <p className="text-sm text-foreground/80">
              Telegram channels die constantly. Telegram has been banning more cybercrime channels since
              CEO Pavel Durov&apos;s arrest in France (August 2024). Channels get banned, recreate with
              slightly different names, get banned again. The cycle is roughly 30-45 days. This means:
              any specific channel name given today may be dead next month. The <em>search methods</em> above
              are more valuable than any specific channel link — they let you find the current channels
              at any point in time.
            </p>
          </Card>
        </div>
      </div>
    </Section>
  );
}
