"use client";

import { Section, Card, Badge, InfoBox, Warning } from "../ui";

const freeSourcesList = [
  { name: "Telegram Channels", type: "free", desc: "Massive amounts of free combo lists, stealer logs, and database dumps. Use tgstat.com/channels/search or telemetr.io to find channels by keyword (e.g. 'stealer logs', 'combo list'). Use lyzem.com to search across Telegram posts. Use intelx.io/tools?tab=telegram to search by domain/email. Chapter 11 (Encrypted Communications) has the full step-by-step guide for finding channels." },
  { name: "notepad.link", type: "free", desc: "A public notepad service where people paste data — many don't realize it's completely public. A rabbit hole of accidentally exposed credentials and data." },
  { name: "Pastebin", type: "free", desc: "The original paste site. Offers accounts and an API. Scan for keywords or corporate domains. Credentials and data leaks frequently appear here." },
  { name: "Have I Been Pwned (HIBP)", type: "free", desc: "Free breach checking at haveibeenpwned.com — check if an email was in any known breach. The /Passwords page lets you check if a specific password has appeared in breaches. It uses k-anonymity: your password is SHA-1 hashed locally, only the first 5 characters of the hash are sent to HIBP's API, and it returns all matching hash suffixes. You compare locally — HIBP never sees your actual password or full hash. Created by security researcher Troy Hunt. The full password list (900M+ passwords) is downloadable via torrent at haveibeenpwned.com/Passwords." },
  { name: "IntelX (intelx.io)", type: "freemium", desc: "Intelligence search engine that indexes leaked databases, paste sites, and dark web content. Free tier has limited results; paid plans for full access." },
  { name: "Ransomware.live", type: "free", desc: "Free API for tracking ransomware victims in real-time. Aggregates data from all known leak sites. API at ransomware.live/api." },
  { name: "LeakZone.org", type: "free", desc: "Alternative leak forum with database dumps and credential lists." },
  { name: "Leakforum.io / Leaky.pro", type: "free", desc: "Additional alternative forums for leaked data. Quality varies." },
  { name: "sinister.ly", type: "free", desc: "Hacking and leak forum with various databases and tools." },
];

const paidSources = [
  { name: "Dehashed.com", type: "paid / subscription", desc: "Powerful search engine for leaked credentials. Search by name, email, username, IP, phone, password, or address. Regular clearnet website — pay with credit card. One of the best paid tools for defensive research." },
  { name: "Snusbase", type: "paid / subscription", desc: "Similar to Dehashed. Search by email, username, name, IP, password, or hash. Clearnet website, pay with crypto or card. Comprehensive and reliable." },
  { name: "Oathnet", type: "paid / subscription", desc: "Credential search service for leaked databases. Clearnet, subscription-based." },
];

const creditForums = [
  {
    name: "BreachForums",
    status: "unstable — frequently seized and relaunched",
    clearnet: ["breachforums.st (seized Apr 2025)", "breachforums.cx (seized May 2024)", "breachforums.hn (suspected honeypot, Aug 2025)"],
    hasOnion: true,
    onionNote: "Yes — .onion mirror listed on dark.fail under 'Forums' when active. The .onion often stays up longer than clearnet domains after seizures.",
    findIt: "dark.fail (when active), Dread (d/BreachForums subdread), Reddit r/darknet. Google 'breachforums current domain' — security blogs like BleepingComputer and HackRead report new domains within hours of launch.",
    registration: "Free registration (username, password, email — use a burner). Some incarnations required solving a CAPTCHA. No BTC fee to register.",
    creditSystem: "Credits earned by: posting leaks, writing tutorials, contributing tools, helping users, or being active. Credits can also be purchased with BTC or XMR via the forum's built-in payment system (processed through Coinbase Commerce or Sellix in some versions). Small leaks are often free; large database dumps cost 50-500+ credits. VIP/Premium membership ($20-$100 in crypto) gives unlimited or early access.",
    language: "English",
    warning: "BreachForums has been seized multiple times by the FBI. Every new incarnation could be a law enforcement honeypot. The admin 'pompompurin' was arrested in 2023, successor 'Baphomet' ran it until the 2024 seizure. Proceed with extreme caution.",
  },
  {
    name: "Exploit.in",
    status: "active (Russian-language, high-tier)",
    clearnet: ["exploit.in"],
    hasOnion: true,
    onionNote: "Yes — has a .onion mirror. Find the current address on dark.fail or by searching Ahmia.",
    findIt: "dark.fail, Ahmia search, security research blogs (Flare.io, Recorded Future, ZeroFox all reference it). The clearnet domain exploit.in is also directly accessible.",
    registration: "NOT free. Requires either: (1) a registration fee in BTC (historically ~$100), OR (2) a referral/voucher from an existing member. This is intentional gatekeeping to keep out low-level users and law enforcement.",
    creditSystem: "Auction-based economy. Threat actors sell initial access to corporate networks (RDP, VPN credentials, etc.) via auctions. Sellers set starting prices, buyers bid. No credit system per se — direct crypto payments between users, with the forum providing escrow services.",
    language: "Russian (some English)",
    warning: "One of the most serious cybercrime forums. Used by initial access brokers (IABs) who sell corporate network access to ransomware groups. Heavily monitored by law enforcement and threat intelligence companies.",
  },
  {
    name: "XSS.is",
    status: "seized by Europol July 2025 — may return",
    clearnet: ["xss.is (seized)"],
    hasOnion: true,
    onionNote: "Had a .onion mirror which was also taken down. After similar seizures, forums have returned on new domains within days.",
    findIt: "dark.fail (when active), security news sites report new domains. HackRead reported it returned on a mirror within 1 day of the Europol seizure.",
    registration: "Required activation by admins. Some periods required a small BTC fee or existing member voucher.",
    creditSystem: "Reputation-based. Users build reputation through contributions. Some content requires minimum reputation to access. Direct sales between users with escrow.",
    language: "Russian",
    warning: "Major Russian-language exploit and cybercrime forum. Admin reportedly arrested in Ukraine as part of the Europol operation.",
  },
  {
    name: "LeakBase",
    status: "active",
    clearnet: ["leakbase.la"],
    hasOnion: false,
    onionNote: "Clearnet only as of last check. No known .onion mirror.",
    findIt: "Google 'leakbase' — the clearnet domain is indexed. Also referenced on Dread and Reddit.",
    registration: "Free registration. Some premium content behind a paywall.",
    creditSystem: "Mix of free and premium content. Premium access requires crypto payment for subscription tiers.",
    language: "English",
    warning: "Quality varies. Cross-reference data with other sources.",
  },
  {
    name: "DarkForums",
    status: "active",
    clearnet: ["darkforums.st"],
    hasOnion: false,
    onionNote: "Primarily clearnet. The .st TLD is used because it is harder for law enforcement to seize (see explanation below).",
    findIt: "Google 'darkforums.st', Dread, Reddit r/darknet.",
    registration: "Free registration.",
    creditSystem: "Credit-based for some downloads. Credits earned by posting or purchased with crypto.",
    language: "English",
    warning: "General cybercrime forum. Less established than BreachForums or Exploit.in.",
  },
];

const dataTypes = [
  { name: "Combo Lists", color: "blue", desc: "Files containing email:password pairs. Usually compiled from multiple breaches. Format: user@email.com:password123. Used for credential stuffing attacks (trying these combos on other sites)." },
  { name: "Infostealer Logs", color: "purple", desc: "Data captured from computers infected with info stealer malware (RedLine, Raccoon, Vidar, etc.). Contains saved passwords, browser cookies, autofill data, crypto wallet files, desktop screenshots. Much more valuable than combo lists because cookies can bypass 2FA." },
  { name: "Database Dumps", color: "red", desc: "Full SQL databases stolen from breached companies. Can contain millions of records: names, emails, passwords (hashed or plaintext), addresses, phone numbers, payment info. Usually in SQL or CSV format." },
  { name: "Fullz", color: "orange", desc: "Complete identity packages: full name, DOB, SSN/national ID, address, phone, email, bank details. Used for identity theft and fraud. Single fullz can sell for $5-$50 depending on completeness and country." },
  { name: "Financial Data", color: "yellow", desc: "Stolen credit/debit card numbers with CVV, expiry date, and billing address. Bank account logins. PayPal/Venmo accounts. Prices range from $1-$50 per card depending on balance and type." },
];

export default function Ch11DataLeaks() {
  return (
    <Section id="data-leaks" number={12} title="Data Leaks — The Main Event">
      <p>
        This is the most practical chapter in this guide — and the one you came here for. Data leaks are the
        lifeblood of the dark web economy. Every credential stuffing attack, every identity theft, every
        targeted phishing campaign starts with leaked data. Here is where to find it, what types exist,
        and how to work with it.
      </p>

      <InfoBox title="From the podcast (Episode on Data Leaks)">
        <p>
          Luke Donovan (Head of Threat Intelligence): &quot;The sheer volume of data being leaked on the dark
          web is staggering. We are talking about billions of records. The Ticketmaster and Santander breaches
          that hit BreachForums — those are just the headline-grabbing ones. Every single day, there are
          smaller leaks happening that never make the news but contain millions of peoples&apos; data.&quot;
        </p>
      </InfoBox>

      <div>
        <h3 className="text-xl font-semibold mb-4">Types of Leaked Data</h3>
        <div className="space-y-3">
          {dataTypes.map((d) => (
            <Card key={d.name}>
              <div className="flex items-center gap-2 mb-2">
                <Badge color={d.color as "blue" | "green" | "red" | "yellow" | "purple" | "orange" | "gray"}>{d.name}</Badge>
              </div>
              <p className="text-sm text-foreground/80">{d.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Free Sources</h3>
        <div className="space-y-2">
          {freeSourcesList.map((s) => (
            <Card key={s.name}>
              <div className="flex items-start justify-between mb-1">
                <h4 className="font-semibold text-sm">{s.name}</h4>
                <Badge color="green">{s.type}</Badge>
              </div>
              <p className="text-xs text-foreground/70">{s.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Paid Search Tools (Clearnet — Normal Websites)</h3>
        <p className="text-foreground/80 mb-3 text-sm">
          These are regular websites on the normal internet. You pay with a credit card or crypto subscription.
          No Tor needed. They index leaked databases and let you search them:
        </p>
        <div className="space-y-2">
          {paidSources.map((s) => (
            <Card key={s.name}>
              <div className="flex items-start justify-between mb-1">
                <h4 className="font-semibold text-sm">{s.name}</h4>
                <Badge color="yellow">{s.type}</Badge>
              </div>
              <p className="text-xs text-foreground/70">{s.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Wait — Why Do These Sites End in .st, .is, .in Instead of .onion?</h3>
        <Card className="border-primary/20">
          <p className="text-sm text-foreground/80 mb-3">
            You might have noticed: BreachForums uses <code className="text-primary">.st</code>, XSS uses{" "}
            <code className="text-primary">.is</code>, Exploit uses <code className="text-primary">.in</code>,
            LeakBase uses <code className="text-primary">.la</code>. These are not .onion addresses. What is going on?
          </p>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-medium text-primary mb-1">These are regular domain names (clearnet)</p>
              <p className="text-foreground/70">
                <code>.st</code> = São Tomé and Príncipe, <code>.is</code> = Iceland,{" "}
                <code>.in</code> = India, <code>.la</code> = Laos, <code>.bf</code> = Burkina Faso,{" "}
                <code>.cx</code> = Christmas Island. These are real country-code top-level domains (ccTLDs)
                from small countries. You can access them in any normal browser — Chrome, Firefox, whatever.
                No Tor needed.
              </p>
            </div>
            <div>
              <p className="font-medium text-primary mb-1">Why not .com or .net?</p>
              <p className="text-foreground/70">
                Mainstream registrars (GoDaddy, Namecheap, Cloudflare) cooperate with US/EU law enforcement.
                If the FBI asks them to seize <code>breachforums.com</code>, they do it instantly. But domain
                registrars in São Tomé, Laos, or Christmas Island are much slower to respond to international
                takedown requests — or may not respond at all. Criminals pick these TLDs specifically because
                they buy time before seizure.
              </p>
            </div>
            <div>
              <p className="font-medium text-primary mb-1">Most forums have BOTH clearnet AND .onion mirrors</p>
              <p className="text-foreground/70">
                The clearnet domain (<code>breachforums.st</code>) is for convenience — easier to type, faster
                to load, accessible without Tor. The .onion mirror is the backup — harder to seize, fully
                anonymous. When the clearnet domain gets seized, users switch to the .onion. When a new clearnet
                domain launches, users switch back. This is why forums bounce between domains so frequently.
              </p>
            </div>
            <div>
              <p className="font-medium text-red-400 mb-1">The risk of using clearnet domains</p>
              <p className="text-foreground/70">
                When you visit <code>breachforums.st</code> in a normal browser, your ISP can see you are
                visiting that domain. If it is later seized and logs are obtained, your IP could be in those
                logs. Using the .onion mirror via Tor is always safer. Even better: access the clearnet domain
                <em> through</em> Tor Browser — you get the convenience of the clearnet URL with Tor&apos;s anonymity.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">The Credit-Based Forums (Detailed Breakdown)</h3>
        <p className="text-foreground/80 mb-4 text-sm">
          These are the actual forums where leaked data is posted and traded. Each has its own economy —
          some use credits, some use reputation, some charge registration fees. Here is every detail:
        </p>
        <div className="space-y-4">
          {creditForums.map((f) => (
            <Card key={f.name} className="border-yellow-500/10">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-lg">{f.name}</h4>
                <Badge color={f.status.includes("seized") || f.status.includes("unstable") ? "red" : "green"}>
                  {f.status.split(" —")[0]}
                </Badge>
              </div>

              <div className="grid gap-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">clearnet domains</p>
                  <div className="flex flex-wrap gap-1">
                    {f.clearnet.map((d, i) => (
                      <code key={i} className="text-xs bg-secondary/50 px-2 py-0.5 rounded text-foreground/80">{d}</code>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">.onion mirror?</p>
                  <p className="text-foreground/70 text-xs">{f.onionNote}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">where to find the current link</p>
                  <p className="text-foreground/70 text-xs">{f.findIt}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">registration</p>
                  <p className="text-foreground/70 text-xs">{f.registration}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">credit / payment system</p>
                  <p className="text-foreground/70 text-xs">{f.creditSystem}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">language</p>
                  <p className="text-foreground/70 text-xs">{f.language}</p>
                </div>
              </div>

              <div className="mt-3 p-2 rounded bg-red-500/10 border border-red-500/20">
                <p className="text-xs text-red-400/80">⚠ {f.warning}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Step-by-Step: Accessing a Credit-Based Forum</h3>
        <Card className="border-primary/20">
          <p className="text-sm text-foreground/80 mb-4">
            Here is the exact process from start to finish. We use BreachForums as the example since it is the
            most well-known English-language forum:
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">1.</span>
              <div>
                <p className="font-medium">Find the current domain</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Go to <code className="text-primary">dark.fail</code> (clearnet or .onion) → look under &quot;Forums&quot; →
                  find BreachForums. Copy the link. Or search Reddit <code className="text-primary">r/darknet</code> for
                  &quot;breachforums current link.&quot; Or Google &quot;breachforums&quot; — BleepingComputer and HackRead
                  always report the latest domain.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">2.</span>
              <div>
                <p className="font-medium">Open it in Tor Browser (even if it is a clearnet domain)</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Even if the link is <code>breachforums.st</code> (not .onion), open it in Tor Browser anyway.
                  This way your real IP address is never exposed to the forum&apos;s servers. If the forum has a
                  .onion mirror, prefer that.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">3.</span>
              <div>
                <p className="font-medium">Register an account</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Click &quot;Register.&quot; Use a unique username you have never used anywhere else. Use a burner
                  email (ProtonMail over Tor, or a disposable email service). Use a unique password. Some forums
                  require a CAPTCHA. Some (like Exploit.in) require a BTC registration fee — you would need Bitcoin
                  ready (see Chapter 15: Cryptocurrency Guide).
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">4.</span>
              <div>
                <p className="font-medium">Browse — most content is visible without credits</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Once registered, you can browse threads, read discussions, and see what leaks are being posted.
                  Thread titles and descriptions are visible to everyone. You can see WHAT data was leaked, how many
                  records, which company — all without spending anything. The <em>download links</em> for the actual
                  data files are what cost credits.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">5.</span>
              <div>
                <p className="font-medium">Earn credits (free method)</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Post useful content: share a leak you found elsewhere, write a tutorial, help answer questions,
                  contribute tools. The forum awards credits based on post quality and engagement. This takes time
                  but costs nothing. Many small leaks and combo lists are shared for free — no credits needed.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">6.</span>
              <div>
                <p className="font-medium">Buy credits (paid method)</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Go to the forum&apos;s &quot;Upgrade&quot; or &quot;Credits&quot; page. Pay with BTC or XMR.
                  Some forums use Coinbase Commerce or Sellix as payment processors. Send crypto to the address
                  shown → credits appear in your account. Expect $20-$100+ depending on the tier. VIP/Premium
                  tiers give unlimited downloads.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">7.</span>
              <div>
                <p className="font-medium">Download the data</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Click the download link on a leak thread. If you have enough credits, the download starts.
                  Files are usually hosted on external file hosts (anonfiles, gofile, mega) or sometimes on the
                  forum&apos;s own servers. Data comes in SQL, CSV, TXT, or compressed archive formats.
                </p>
              </div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3 italic">
            The cryptocurrency buying process (BTC/XMR) is covered in detail in Chapter 15. You need crypto
            ready before you can pay registration fees or buy credits on any forum.
          </p>
        </Card>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Why Dark Web Sites Are Easy to Scrape</h3>
        <p>
          You might wonder why scraping dark web sites is actually easier than scraping regular websites.
          Here is why:
        </p>
        <div className="grid gap-3 md:grid-cols-2 mt-3">
          <Card>
            <h4 className="font-semibold text-sm text-primary mb-2">No Cloudflare / CDN Protection</h4>
            <p className="text-xs text-foreground/70">
              .onion sites cannot use Cloudflare, Akamai, or any Content Delivery Network. These services
              require knowing the server&apos;s real IP address, which would defeat the purpose of a hidden
              service. No Cloudflare means no bot detection, no CAPTCHAs, no rate limiting.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-sm text-primary mb-2">Simple HTML / No JavaScript</h4>
            <p className="text-xs text-foreground/70">
              Most .onion sites use minimal HTML and CSS with no JavaScript. This is intentional —
              JavaScript is the #1 deanonymization vector. Both operators and users want it disabled.
              Simple HTML means simple scraping with basic tools like BeautifulSoup.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-sm text-primary mb-2">Why They Look Like 2005 Websites</h4>
            <p className="text-xs text-foreground/70">
              Dark web sites look old because: (1) complex frameworks increase attack surface,
              (2) JavaScript is a security risk, (3) minimalism loads faster over Tor&apos;s slow connections,
              (4) operators prioritize security over aesthetics. Modern markets like Abacus and TorZon
              are improving design, but most sites remain deliberately simple.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-sm text-primary mb-2">No Anti-Bot Measures</h4>
            <p className="text-xs text-foreground/70">
              Regular websites use CAPTCHAs, browser fingerprinting, and behavioral analysis to block
              bots. .onion sites cannot do most of this without JavaScript. A simple Python script
              with requests + SOCKS proxy can scrape most dark web sites effortlessly.
            </p>
          </Card>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">S3 Bucket Scanning</h3>
        <Card>
          <p className="text-sm text-foreground/80">
            A less-discussed but valuable technique: scanning misconfigured Amazon S3 buckets. Many companies
            leave their cloud storage publicly accessible by mistake. Tools like <code className="text-primary">grayhatwarfare.com</code>{" "}
            index publicly exposed S3 buckets, Azure blobs, and Google Cloud Storage. You can search for
            company names, file types, or keywords. This is completely on the clearnet — no Tor needed.
          </p>
        </Card>
      </div>

      <Warning>
        All information in this chapter is for educational and defensive security research purposes.
        Accessing, downloading, or using stolen personal data for malicious purposes is illegal everywhere.
        Legitimate uses include: checking if your own data was leaked, security research, and threat
        intelligence for protecting organizations.
      </Warning>
    </Section>
  );
}
