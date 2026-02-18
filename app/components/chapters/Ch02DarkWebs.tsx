"use client";

import { Section, Card, Badge, InfoBox } from "../ui";

const networks = [
  {
    name: "Tor (The Onion Router)",
    badge: "most popular",
    badgeColor: "green" as const,
    born: "1995 (concept) / 2002 (public release) / 2006 (Tor Browser)",
    origin: "Created by Paul Syverson, Michael Reed, and David Goldschlag at the US Naval Research Laboratory. The Navy needed a way for intelligence operatives to communicate without anyone knowing they were communicating. They invented 'onion routing' — wrapping messages in layers of encryption. In 2002, they open-sourced it because an anonymity tool only used by spies is useless (everyone using it is obviously a spy). Roger Dingledine and Nick Mathewson (MIT graduates) took over development. The Tor Project became a nonprofit in 2006, funded partly by the US government and partly by organizations like the EFF.",
    access: "Download Tor Browser from torproject.org → open → click Connect",
    site: "torproject.org",
    domains: ".onion — example: duckduckgogg42xjoc72x3sjasowoarfbgcmvfimaftt6twagswzczad.onion",
    routing: "Onion routing — traffic bounced through 3 volunteer relays, each peeling one encryption layer",
    uses: "Anonymous browsing, .onion websites, marketplaces, forums, whistleblowing, bypassing censorship",
    pros: "Easiest to use, largest network (~6,500 relays, ~2M daily users), most .onion content, strong anonymity",
    cons: "Slow (3 hops), exit nodes can snoop on unencrypted clearnet traffic, blocked in some countries",
  },
  {
    name: "I2P (Invisible Internet Project)",
    badge: "peer-to-peer",
    badgeColor: "purple" as const,
    born: "2003",
    origin: "Created by a developer known as 'jrandom' as an alternative to Tor. While Tor was designed to let you access the regular internet anonymously (with .onion sites as a bonus), I2P was designed as a fully self-contained dark internet — a network within the network. Think of Tor as a way to anonymously visit the regular world, and I2P as a completely separate hidden world. I2P uses 'garlic routing' — instead of sending one encrypted message through relays like Tor, it bundles multiple messages together (like cloves in a garlic bulb) and sends them through one-way tunnels.",
    access: "Download I2P router from geti2p.net → install → configure browser to use I2P proxy (localhost:4444)",
    site: "geti2p.net",
    domains: ".i2p — example: forum.i2p, stats.i2p (these are short readable names registered within the I2P network, not random hashes like Tor)",
    routing: "Garlic routing — bundles multiple messages together and routes through unidirectional tunnels",
    uses: "Internal anonymous communication, file sharing, decentralized forums, anonymous blogs, anonymous email (I2P-Bote)",
    pros: "Faster than Tor for internal services, more resistant to traffic analysis, fully decentralized, readable domain names",
    cons: "Harder to set up, smaller network, cannot easily browse the regular internet through it",
  },
  {
    name: "Freenet",
    badge: "censorship-resistant",
    badgeColor: "yellow" as const,
    born: "2000 — the oldest dark web",
    origin: "Created by Ian Clarke as his University of Edinburgh thesis project in 2000 — making it older than Tor. Clarke's motivation was purely ideological: he wanted to create a system where no government, corporation, or individual could censor or delete published information. Freenet takes a radically different approach from Tor: instead of hiding the server, it eliminates the server entirely. Content is split into encrypted fragments and distributed across thousands of users' hard drives. Even the people storing the fragments don't know what they're storing.",
    access: "Download Freenet client from freenetproject.org → install → run → use built-in browser at localhost:8888",
    site: "freenetproject.org",
    domains: "Freenet keys — these are cryptographic content hashes, not domain names. Example: CHK@some-long-base64-hash/filename. There are 3 types: CHK (Content Hash Key — the address IS the hash of the content, so the address itself proves the content hasn't been tampered with), SSK (Signed Subspace Key — like a user's folder, content signed by a public key), and USK (Updatable Subspace Key — like an SSK that can be versioned/updated). Think of it like IPFS: instead of 'go to this server', it's 'fetch this specific piece of content from the network'.",
    routing: "Distributed data store — files are split, encrypted, and spread across many users' hard drives",
    uses: "Publishing censorship-resistant content, political activism, whistleblower documents, data archives",
    pros: "Content persists even if uploader goes offline, very hard to censor or delete, oldest dark web",
    cons: "Very slow (fetching content from distributed nodes), limited content, outdated interface, you must contribute disk space",
  },
  {
    name: "ZeroNet",
    badge: "decentralized",
    badgeColor: "blue" as const,
    born: "2014",
    origin: "Created by a Hungarian developer inspired by BitTorrent and Bitcoin. ZeroNet's radical idea: instead of hiding a server, make it so there IS no server to seize. Every visitor to a ZeroNet site automatically becomes a host of that site — like BitTorrent seeding. The site's address is a Bitcoin public key, and updates are signed with the corresponding private key, so only the owner can update their site but anyone can host it. If the police seize one computer, thousands of others still have copies.",
    access: "Download ZeroNet from zeronet.io → launch → access sites via localhost:43110 in regular browser",
    site: "zeronet.io",
    domains: "Bitcoin public key addresses — example: 1HeLLo4uzjaLetFx6NH3PMwFP3qbRbTf3D. Some have readable names through ZeroName (.bit domains registered on the Namecoin blockchain)",
    routing: "BitTorrent-like peer-to-peer — sites hosted collectively by all visitors, using Bitcoin cryptography",
    uses: "Uncensorable websites, decentralized social media, real-time updated sites, censorship-resistant blogs",
    pros: "Easy to set up, real-time updates, works through regular browser, no central server to seize",
    cons: "Small community, less anonymity than Tor (use with Tor for privacy), limited adoption, project development slowed",
  },
  {
    name: "GNUnet",
    badge: "academic research",
    badgeColor: "gray" as const,
    born: "2001",
    origin: "Part of the GNU Project (the same people behind GNU/Linux). Built by academic researchers who wanted a theoretically sound, provably secure peer-to-peer framework. It's more of a research platform than a consumer product — the focus is on getting the cryptography and networking protocols mathematically correct, not on usability.",
    access: "Download from gnunet.org → install via command line (primarily Linux) → configure per docs",
    site: "gnunet.org",
    domains: "GNUnet URIs — internal identifiers used within the GNUnet framework, similar in concept to Freenet keys",
    routing: "Peer-to-peer framework using distributed hash tables (DHTs) with advanced encryption",
    uses: "Secure file sharing, anonymous messaging, research into decentralized networking protocols",
    pros: "Strong encryption, actively developed by academic community, advanced privacy features, mathematically rigorous",
    cons: "Requires technical knowledge (CLI), very small user base, mainly for researchers and developers, not consumer-friendly",
  },
];

export default function Ch02DarkWebs() {
  return (
    <Section id="dark-webs" number={3} title="The Multiple Dark Webs">
      <p>
        When people say &quot;the dark web,&quot; they almost always mean Tor. But Tor is just one of several
        independent overlay networks that provide anonymity. Each was built for different purposes and works
        in fundamentally different ways. Think of them as different countries — same planet, different
        languages, different cultures, different borders.
      </p>

      <InfoBox title="Key insight from the podcast">
        <p>
          Dr. Gareth Owenson (CTO of Searchlight Cyber) explains in The Dark Dive Episode 1: &quot;There
          are multiple dark webs. The Tor network is the most well-known, but I2P and Freenet have been
          around just as long. Each has its own community and its own type of content. When we talk about
          the dark web, we are really talking about a collection of different networks.&quot;
        </p>
      </InfoBox>

      <div className="space-y-4">
        {networks.map((net) => (
          <Card key={net.name}>
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-lg font-semibold">{net.name}</h3>
              <Badge color={net.badgeColor}>{net.badge}</Badge>
            </div>

            <p className="text-xs text-primary font-mono mb-3">born: {net.born}</p>

            <div className="p-3 rounded bg-secondary/30 text-sm text-foreground/70 mb-4">
              <p className="font-medium text-foreground/90 text-xs uppercase tracking-wider mb-1">the origin story</p>
              {net.origin}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-sm">
              <div>
                <p className="text-muted-foreground mb-1 text-xs font-medium uppercase tracking-wider">how to access</p>
                <p className="text-foreground/80">{net.access}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1 text-xs font-medium uppercase tracking-wider">domain format</p>
                <p className="text-foreground/80 text-xs">{net.domains}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1 text-xs font-medium uppercase tracking-wider">routing method</p>
                <p className="text-foreground/80">{net.routing}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1 text-xs font-medium uppercase tracking-wider">common uses</p>
                <p className="text-foreground/80">{net.uses}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1 text-xs font-medium uppercase tracking-wider">advantages</p>
                <p className="text-green-400/80">{net.pros}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1 text-xs font-medium uppercase tracking-wider">disadvantages</p>
                <p className="text-red-400/80">{net.cons}</p>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-border/50">
              <p className="text-xs text-muted-foreground">
                Official site: <a href={`https://${net.site}`} className="text-primary hover:underline">{net.site}</a>
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Why Tor dominates everything</h3>
        <p>
          Tor is the dark web that everyone talks about, and for good reason:
        </p>
        <ul className="mt-3 space-y-2 text-foreground/80">
          <li className="flex gap-2">
            <span className="text-primary shrink-0">→</span>
            <span><strong>Ease of use</strong> — download a browser, click Connect. That is literally it. No proxy configuration, no command line, no technical knowledge needed.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary shrink-0">→</span>
            <span><strong>The Silk Road effect</strong> — the Silk Road marketplace (2011-2013) made Tor famous worldwide. Media coverage brought millions of curious users.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary shrink-0">→</span>
            <span><strong>Largest network</strong> — ~6,500 relays, ~2 million daily users. More users = better anonymity (you blend in with the crowd).</span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary shrink-0">→</span>
            <span><strong>Most content</strong> — the vast majority of dark web sites are .onion sites on Tor. Marketplaces, forums, leak sites — almost all are Tor-based.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary shrink-0">→</span>
            <span><strong>Dual purpose</strong> — Tor lets you both browse regular websites anonymously AND access .onion hidden services. I2P and Freenet are mostly internal.</span>
          </li>
        </ul>
      </div>
    </Section>
  );
}
