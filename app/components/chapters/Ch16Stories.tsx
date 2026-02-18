"use client";

import { Section, Card, Badge } from "../ui";

const stories = [
  {
    title: "The LockBit Breach — \"XOXO from Prague\"",
    episode: "Season 3 (May 2025)",
    color: "red" as const,
    story: `In May 2025, LockBit's own leak site displayed an unusual message: "Don't do crime. Crime is bad. XOXO from Prague." Alongside the message was a link to an archive containing data stolen FROM LockBit itself. The irony was thick — a ransomware group that makes its living leaking other people's data got its own data leaked.

The files contained: affiliate chat logs (revealing how ransomware operators negotiate with victims), Bitcoin wallet addresses, the ransomware builder source code, and internal admin panel data. Security researchers had a field day analyzing the conversations — some affiliates were shockingly casual about their crimes, discussing targets over what read like mundane office chat.

This came after Operation Cronos in February 2024 had already severely damaged LockBit. The combined effect essentially ended LockBit as a credible operation, though the brand name may resurface.`,
  },
  {
    title: "Operation Cronos — LockBit's Humiliation",
    episode: "Season 2 (February 2024)",
    color: "blue" as const,
    story: `The international law enforcement operation against LockBit was one of the most dramatic in dark web history. The FBI, UK's NCA, Europol, and agencies from 10 countries coordinated the takedown.

The genius move: instead of just putting up a seizure banner, they used LockBit's own site design against them. They replaced the countdown timers (normally used to pressure victims) with countdown timers revealing information about LockBit's leaders. They posted "Who is LockBitSupp?" teasers, slowly unmasking the group's admin.

They also used the site to publish indictments, announce arrests, and reveal that they had been inside LockBit's infrastructure for months — reading their messages, monitoring their operations, and even accessing their ransomware builder before the public takedown.

LockBit tried to come back, posting defiant messages and claiming to be operational. But the damage was done — affiliates lost trust, many switched to RansomHub, and the group never recovered its former power.`,
  },
  {
    title: "The Qilin NHS Attack — Healthcare Under Siege",
    episode: "Season 2 (June 2024)",
    color: "orange" as const,
    story: `In June 2024, the ransomware group Qilin (also called Agenda) attacked Synnovis, a pathology laboratory provider that processes blood tests for the UK's National Health Service hospitals in London.

The impact was devastating: over 1,100 planned operations were postponed, 2,000+ outpatient appointments were cancelled, and blood test results were delayed across multiple hospitals. Doctors could not access test results, some surgeries could not proceed without pre-operative blood work, and the ripple effects lasted weeks.

Qilin published stolen patient data on their dark web leak site, including sensitive medical records. The attack highlighted how ransomware against healthcare providers directly endangers lives — this was not just data theft, it was disruption of medical care.

On the podcast, Louise Barret noted that Qilin had been around since 2022 but flew under the radar. The NHS attack catapulted them to international attention overnight.`,
  },
  {
    title: "The BreachForums Saga — Phoenix from the Ashes (Again and Again)",
    episode: "Multiple episodes",
    color: "purple" as const,
    story: `The story of BreachForums is the story of the dark web's resilience. It started with RaidForums, the largest English-language data leak forum, seized by the FBI in February 2022. Its admin, "Omnipotent" (Diogo Santos Coelho), was arrested in the UK.

Within weeks, a 20-year-old from Peekskill, New York — Conor Brian Fitzpatrick, known as "pompompurin" — created BreachForums as a replacement. It grew rapidly, becoming the go-to forum for data leaks. The Ticketmaster and Santander mega-breaches were posted there.

In March 2023, the FBI arrested pompompurin at his parents' home. His admin partner "Baphomet" took over. In May 2024, the FBI seized BreachForums.cx and its Telegram channel. Baphomet tried again with BreachForums.st — it went dark in April 2025. Then BreachForums.hn appeared in July 2025, but users suspected it was a law enforcement honeypot from day one. It died in August 2025.

As of late 2025, BreachForums.bf exists. Nobody knows if it is legitimate or another trap. The cycle continues.`,
  },
  {
    title: "Hydra Market — The Billion-Dollar Takedown",
    episode: "Season 1 references",
    color: "yellow" as const,
    story: `Hydra Market was the largest darknet marketplace in history — a Russian-language platform that processed over $1.35 billion in revenue per year at its peak. It was not just a drug market; it offered money laundering services, fake document vendors, and even had its own logistics network with dead drops for drug delivery across Russia.

In April 2022, German federal police (BKA) seized Hydra's servers in Germany and confiscated approximately $25 million in Bitcoin. The operation was coordinated with US law enforcement. The takedown sent shockwaves through the Russian cybercrime ecosystem.

The aftermath was chaotic: dozens of smaller Russian-language markets (BlackSprut, OMG!OMG!, Mega) competed to fill the void. Within a year, they had collectively captured almost all of Hydra's former volume — proving that even the largest takedown in history could not kill the demand.`,
  },
  {
    title: "Info Stealers — The 266% Explosion",
    episode: "Season 2 (December 2024)",
    color: "green" as const,
    story: `The 2024 IBM X-Force Threat Intelligence Index revealed a staggering 266% year-over-year increase in info stealer malware instances. Info stealers (RedLine, Raccoon, Vidar, Lumma, and others) infect computers and silently harvest: every saved password in browsers, session cookies (which bypass 2FA), autofill data, crypto wallet files, desktop screenshots, and more.

The stolen data (called "logs") is then sold in bulk on forums like Russian Market and Telegram channels. A single log — containing all the saved passwords and cookies from one infected computer — sells for $1-$10. But the damage it enables is enormous: each log might contain credentials for banking, email, corporate VPN, and cloud services.

Rob Fitzsimons explained on the podcast: "Info stealers are the new front door. You don't need to hack a company's firewall if you can buy an employee's stolen session cookie that gives you direct access to their corporate email or cloud storage."

The info stealer → credential sale → initial access → ransomware pipeline has become the dominant attack chain in 2024-2025.`,
  },
  {
    title: "Telegram: The Second Dark Web",
    episode: "Season 2 (Encrypted Communications)",
    color: "blue" as const,
    story: `The podcast dedicated an entire episode to encrypted communications, with a major focus on Telegram. Vlad and Dave from Searchlight Cyber described how Telegram has essentially become a parallel dark web — one that is far easier to access.

Cybercriminal Telegram channels operate openly: posting free stealer logs, combo lists of millions of email:password pairs, full database dumps, and carding tutorials. Some channels have hundreds of thousands of subscribers. Automated bots let users "buy" stolen data with cryptocurrency directly through Telegram.

The shift to Telegram accelerated after Telegram's CEO Pavel Durov was arrested in France in August 2024 on charges related to criminal activity on the platform. Paradoxically, this briefly made some criminals nervous — but many simply continued operating. Telegram's moderation improved somewhat in late 2024, banning some channels, but the platform remains a massive hub for cybercrime.

Vlad noted: "I spend as much time monitoring Telegram as I do monitoring Tor forums. The volume of data being leaked for free on Telegram is honestly staggering."`,
  },
];

export default function Ch16Stories() {
  return (
    <Section id="stories" number={17} title="Stories from the Podcast">
      <p>
        The Dark Dive podcast produced 16+ episodes of incredible content. Here are the most compelling
        stories — real events that illustrate how the dark web ecosystem works in practice.
      </p>

      <div className="space-y-6">
        {stories.map((s) => (
          <Card key={s.title}>
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold pr-4">{s.title}</h3>
              <Badge color={s.color}>{s.episode}</Badge>
            </div>
            <div className="text-sm text-foreground/80 whitespace-pre-line leading-relaxed">
              {s.story}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
