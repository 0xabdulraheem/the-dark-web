"use client";

import { Section, Card, Badge, InfoBox, Warning } from "../ui";

const activeMarkets = [
  {
    name: "TorZon Market",
    status: "active",
    desc: "Large general-purpose marketplace with daily URL rotation, multisig escrow, and PGP-encrypted messaging. Accepts Bitcoin and Monero. One of the most active Western markets as of late 2025.",
    products: "Drugs, fraud tools, digital goods, counterfeit documents, hacking services",
    security: "Multisig escrow, PGP 2FA, daily URL rotation, anti-phishing measures",
    note: "Find current link on dark.fail — URL changes daily for DDoS protection.",
  },
  {
    name: "Abacus Market",
    status: "offline mid-2025",
    desc: "Was the largest Western darknet market with ~40,000 listings and ~$15M estimated value. Captured roughly 70% of Western darknet market share in 2024 after competitors shut down. Went offline mid-2025 — unclear if exit scam or law enforcement seizure.",
    products: "Drugs, counterfeit documents, stolen data, malware kits, hacking tools, fraud tutorials",
    security: "Multisig escrow wallets, PGP encryption, vendor bonds, anti-phishing warnings, BTC + XMR",
    note: "Absorbed users from Incognito Market and ASAP Market when those shut down.",
  },
  {
    name: "STYX Market",
    status: "active",
    desc: "Specialized marketplace focused entirely on financial fraud and stolen data. Rose after Genesis Market's takedown in 2023. Not as large as drug markets but highly respected among financial criminals. Strict vetting process — may need invite or approval to join. $50 deposit to activate account.",
    products: "Stolen credit cards, bank logins, fullz (complete identity packages), infostealer logs, RDP access, money laundering services, fraud tutorials, SIM swapping tools",
    security: "Escrow up to $1M transactions, Telegram integration for updates, multiple crypto accepted (BTC, XMR, ETH, USDT)",
    note: "Think of it as the specialized fraud superstore of the dark web.",
  },
  {
    name: "Brian's Club",
    status: "active",
    desc: "Massive stolen credit card shop — named ironically after cybersecurity journalist Brian Krebs. Has had over 26 million stolen cards listed. One of the longest-running carding shops.",
    products: "Stolen credit/debit cards (with CVV, expiry, billing info), card dumps, fullz",
    security: "Automated card checking, escrow, BTC payments",
    note: "Ironically, Brian's Club itself was hacked in 2019, and its database of 26M cards was leaked to banks.",
  },
  {
    name: "Russian Market",
    status: "active",
    desc: "One of the top platforms for stolen digital credentials. Specializes in infostealer logs, RDP access, and stolen cookies. Has a clearnet presence as well. Requires initial deposit to view listings.",
    products: "Infostealer logs, RDP credentials, stolen cookies, SSH access, compromised accounts",
    security: "Deposit-based access, automated purchasing, BTC/XMR",
    note: "A key source for Initial Access Brokers (IABs) who sell network access to ransomware groups.",
  },
];

const historicalMarkets = [
  { name: "Silk Road", years: "2011-2013", fate: "Seized by FBI. Founder Ross Ulbricht arrested, sentenced to life. Pardoned 2025.", revenue: "$1.2B+" },
  { name: "Silk Road 2.0", years: "2013-2014", fate: "Seized by FBI in Operation Onymous.", revenue: "~$8M" },
  { name: "AlphaBay", years: "2014-2017", fate: "Seized by FBI/Europol. Admin Alexandre Cazes found dead in Thai jail. Briefly relaunched 2021-2023.", revenue: "$1B+" },
  { name: "Hansa Market", years: "2015-2017", fate: "Secretly run by Dutch police for 1 month after AlphaBay takedown (honeypot), then seized.", revenue: "Unknown" },
  { name: "Hydra Market", years: "2015-2022", fate: "Largest ever. Russian-language. Seized by German police (BKA). $25M BTC seized.", revenue: "$1.35B/year" },
  { name: "Genesis Market", years: "2018-2023", fate: "Sold digital fingerprints and stolen credentials. Seized in Operation Cookie Monster. ~120 arrests.", revenue: "Hundreds of millions" },
  { name: "BidenCash", years: "2022-2025", fate: "Stolen credit card market. Did massive free dumps for publicity. Seized 2025 (145 domains confiscated).", revenue: "Unknown" },
  { name: "Archetyp Market", years: "2020-2025", fate: "European drug market with 400K+ users. Seized by German law enforcement June 2025. Admin arrested in Spain.", revenue: "Hundreds of millions" },
];

export default function Ch06Marketplaces() {
  return (
    <Section id="marketplaces" number={7} title="Dark Web Marketplaces">
      <p>
        Dark web marketplaces are the Amazon and eBay of the criminal underworld. They bring together
        buyers and sellers of illegal goods and services, using cryptocurrency for payment and Tor for
        anonymity. Understanding how they work is essential to understanding the dark web ecosystem.
      </p>

      <div>
        <h3 className="text-xl font-semibold mb-4">How Marketplaces Work</h3>
        <div className="space-y-3">
          <Card>
            <h4 className="font-semibold text-primary mb-2">Escrow System</h4>
            <p className="text-sm text-foreground/80">
              The buyer sends cryptocurrency to the marketplace (not directly to the seller). The marketplace
              holds the funds. The seller ships the product. The buyer confirms receipt. Only then does the
              marketplace release the funds to the seller. This prevents sellers from taking money and
              disappearing. If there is a dispute, the marketplace admin acts as arbitrator.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-primary mb-2">Multisig Escrow (2-of-3)</h4>
            <p className="text-sm text-foreground/80">
              An advanced version where the Bitcoin transaction requires 2 of 3 keys to release: buyer, seller,
              and marketplace. The buyer and seller can complete the transaction without the marketplace touching
              the funds (buyer + seller keys). If there is a dispute, the marketplace uses its key to side
              with one party. This protects against the marketplace itself stealing funds (exit scam).
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-primary mb-2">Vendor Bonds</h4>
            <p className="text-sm text-foreground/80">
              New sellers must pay a deposit (often $100-$500 in crypto) to start selling. If they scam buyers,
              they lose their bond. This discourages hit-and-run scams but does not prevent large-scale fraud.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-primary mb-2">Finalize Early (FE)</h4>
            <p className="text-sm text-foreground/80">
              Some trusted vendors ask buyers to &quot;finalize early&quot; — release payment before receiving
              the product. This is risky for buyers. Legitimate vendors do it to get paid faster; scammers
              do it to steal money. <strong className="text-red-400">Never FE with a new vendor.</strong>
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-primary mb-2">PGP Encryption</h4>
            <p className="text-sm text-foreground/80">
              All sensitive communications (shipping addresses, order details) should be encrypted with PGP
              (Pretty Good Privacy). Even if law enforcement seizes the marketplace server, PGP-encrypted
              messages cannot be read without the recipient&apos;s private key.
            </p>
          </Card>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Active Marketplaces (Late 2025)</h3>
        <Warning>
          Marketplace links change constantly. Always use dark.fail to find current verified links.
          Never trust links from random sources — phishing sites steal millions in crypto every year.
        </Warning>
        <div className="space-y-3 mt-4">
          {activeMarkets.map((m) => (
            <Card key={m.name}>
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-lg">{m.name}</h4>
                <Badge color={m.status === "active" ? "green" : "yellow"}>{m.status}</Badge>
              </div>
              <p className="text-sm text-foreground/80 mb-3">{m.desc}</p>
              <div className="grid gap-2 sm:grid-cols-2 text-xs">
                <div>
                  <p className="text-muted-foreground font-medium uppercase tracking-wider mb-1">products</p>
                  <p className="text-foreground/70">{m.products}</p>
                </div>
                <div>
                  <p className="text-muted-foreground font-medium uppercase tracking-wider mb-1">security</p>
                  <p className="text-foreground/70">{m.security}</p>
                </div>
              </div>
              <p className="text-xs text-primary/70 mt-2 italic">{m.note}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Historical Giants (Seized / Dead)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 px-3 text-muted-foreground font-medium">Market</th>
                <th className="py-2 px-3 text-muted-foreground font-medium">Years</th>
                <th className="py-2 px-3 text-muted-foreground font-medium">Revenue</th>
                <th className="py-2 px-3 text-muted-foreground font-medium">Fate</th>
              </tr>
            </thead>
            <tbody>
              {historicalMarkets.map((m) => (
                <tr key={m.name} className="border-b border-border/50 hover:bg-secondary/30">
                  <td className="py-2 px-3 font-medium">{m.name}</td>
                  <td className="py-2 px-3 text-muted-foreground font-mono text-xs">{m.years}</td>
                  <td className="py-2 px-3 text-primary font-mono text-xs">{m.revenue}</td>
                  <td className="py-2 px-3 text-foreground/70 text-xs">{m.fate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">The Purchase Flow: From Your Bank Card to the Dark Web</h3>
        <Card className="border-primary/20">
          <p className="text-sm text-foreground/80 mb-4">
            You have a debit card from Bank Muscat. You want to buy something on a dark web marketplace.
            Here is exactly what the flow looks like, step by step:
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">1.</span>
              <div>
                <p className="font-medium">Buy Bitcoin with your bank card</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Use Rain (Oman-friendly exchange) or Binance P2P. Transfer OMR from your bank → buy BTC.
                  Full step-by-step in Chapter 14 (Cryptocurrency Guide).
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">2.</span>
              <div>
                <p className="font-medium">Withdraw BTC to your own wallet</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Never use the exchange wallet directly. Send BTC to Electrum (desktop) or Wasabi Wallet
                  (privacy-focused). The exchange has your KYC — you need to break the trail.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">3.</span>
              <div>
                <p className="font-medium">(Optional but recommended) Swap BTC → Monero (XMR)</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Use ChangeNow.io or TradeOgre. Monero is untraceable — Bitcoin is not. If the market
                  accepts XMR, always use it. Send to Feather Wallet.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">4.</span>
              <div>
                <p className="font-medium">Find the marketplace link</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Go to dark.fail → find the market → copy its verified .onion link → paste into Tor Browser.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">5.</span>
              <div>
                <p className="font-medium">Create an account on the marketplace</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Use a unique username (never reuse from other sites). Set up PGP encryption. Enable 2FA
                  if available. Generate a PGP key pair and upload your public key.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">6.</span>
              <div>
                <p className="font-medium">Deposit crypto to your marketplace wallet</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  The marketplace gives you a deposit address. Send BTC or XMR from your personal wallet
                  to this address. Wait for confirmations (usually 1-3 for BTC, 10 for XMR).
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">7.</span>
              <div>
                <p className="font-medium">Browse, select, and purchase</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Browse listings. Check vendor reviews and ratings. Use escrow (never finalize early with
                  unknown vendors). Encrypt your shipping address with the vendor&apos;s PGP key. Place order.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
              <span className="text-primary font-bold shrink-0">8.</span>
              <div>
                <p className="font-medium">Wait → receive → confirm</p>
                <p className="text-foreground/70 text-xs mt-0.5">
                  Vendor ships. You receive. You confirm receipt on the marketplace → escrow releases
                  payment to vendor. Leave a review.
                </p>
              </div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3 italic">
            The full cryptocurrency buying guide (Chapter 14) covers steps 1-3 in extreme detail for Oman,
            including which exchanges work, how to do KYC, and how to swap BTC→XMR safely.
          </p>
        </Card>
      </div>

      <InfoBox title="Key trend: whack-a-mole">
        <p>
          Every time law enforcement takes down a major marketplace, its users scatter to competitors
          within hours. New markets launch to fill the void. The time between a market&apos;s rise and fall
          is shrinking — Silk Road lasted 2+ years, but recent markets barely survive 1-2 years. Law enforcement
          is getting faster at infiltration and takedowns, but the market always adapts.
        </p>
      </InfoBox>
    </Section>
  );
}
