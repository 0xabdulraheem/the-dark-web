"use client";

import { Section, Card, Badge, InfoBox } from "../ui";

const activeForums = [
  { name: "HackForums", lang: "EN", desc: "One of the oldest hacking communities. Mix of script kiddies and skilled hackers. Marketplace for tools, tutorials, and services." },
  { name: "BlackHatWorld", lang: "EN", desc: "SEO manipulation, social media fraud, online money-making schemes. Less hardcore hacking, more digital marketing fraud." },
  { name: "OGUsers", lang: "EN", desc: "Social media account theft, SIM swapping, username trading. Known for targeting high-value Instagram/Twitter handles." },
  { name: "Cracked.sh", lang: "EN", desc: "Successor to Cracked.to (seized). Account credentials, combo lists, cracking tools, config files." },
  { name: "DarkForums.st", lang: "EN", desc: "General cybercrime forum. Database leaks, hacking tools, fraud tutorials, malware." },
  { name: "Patched.sh", lang: "EN", desc: "Similar to Cracked. Credential stuffing tools, combo lists, leaked databases." },
  { name: "Leakbase.la", lang: "EN", desc: "Focused on database leaks and credential dumps. Users share and sell stolen data." },
  { name: "BreachForums.bf", lang: "EN", desc: "The latest incarnation of BreachForums. Credits-based system for downloading leaks. The main English-language data leak forum as of late 2025." },
  { name: "Exploit.in", lang: "RU", desc: "Elite Russian-language forum. Zero-day exploits, advanced malware, initial access broker listings. Membership is vetted." },
  { name: "XSS.pro", lang: "RU", desc: "Successor to XSS.is (seized by Europol July 2025). Russian-language forum for exploit trading, malware dev, ransomware discussions." },
  { name: "RAMP4u", lang: "RU", desc: "Russian Anonymous Marketplace. Ransomware affiliate recruitment, initial access sales, malware-as-a-service." },
  { name: "Antichat", lang: "RU", desc: "Long-running Russian hacking forum. Programming, security research, exploit development. Mix of legitimate and criminal content." },
];

const deadForums = [
  { name: "RaidForums", lang: "EN", fate: "Seized by FBI February 2022", desc: "Was the largest English-language data leak forum. Admin 'Omnipotent' (Diogo Santos Coelho) arrested in UK." },
  { name: "Breached.vc", lang: "EN", fate: "Seized by FBI March 2023", desc: "Created by 'pompompurin' (Conor Brian Fitzpatrick) as RaidForums successor. Admin arrested at his parents' home in Peekskill, NY." },
  { name: "BreachForums.cx", lang: "EN", fate: "Seized by FBI May 2024", desc: "Run by 'Baphomet' after pompompurin's arrest. FBI seized the domain and Telegram channel." },
  { name: "BreachForums.st", lang: "EN", fate: "Down since April 2025", desc: "Yet another resurrection attempt. Went dark and never came back." },
  { name: "BreachForums.hn", lang: "EN", fate: "Up July 2025 - Down August 2025", desc: "Suspected law enforcement honeypot the entire time. Users warned each other to stay away." },
  { name: "Cracked.to", lang: "EN", fate: "Seized by FBI January 2025", desc: "Major credential leaking and cracking forum. One of the biggest seizures of 2025." },
  { name: "Nulled", lang: "EN", fate: "Seized by FBI January 2025", desc: "Large forum for leaked accounts, cracking tools, and digital fraud. Taken down same operation as Cracked.to." },
  { name: "XSS.is", lang: "RU", fate: "Seized by Europol July 2025", desc: "Major Russian-language exploit and cybercrime forum. Significant Europol operation." },
];

export default function Ch07Forums() {
  return (
    <Section id="forums" number={8} title="Hacking Forums">
      <p>
        If marketplaces are the shops of the dark web, forums are the meeting places. This is where
        criminals discuss techniques, share tools, recruit for operations, sell access to hacked networks,
        and trade stolen data. Understanding forums is critical for threat intelligence.
      </p>

      <InfoBox title="From the podcast (Episode 3: Dark Web Forums)">
        <p>
          Vlad, a threat intelligence analyst at Searchlight Cyber, explains: &quot;I spend most of my day
          on these forums — monitoring what threat actors are saying, what they are selling, who they are
          recruiting. Forums are where you see attacks being planned before they happen. An initial access
          broker posts a listing for access to a hospital network — three days later, that hospital gets
          hit with ransomware.&quot;
        </p>
      </InfoBox>

      <div>
        <h3 className="text-xl font-semibold mb-3">What happens on forums</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <Card>
            <h4 className="font-semibold text-orange-400 mb-2">Initial Access Brokers (IABs)</h4>
            <p className="text-sm text-foreground/80">
              Criminals who hack into company networks and sell the access to the highest bidder.
              Typical listing: &quot;RDP access to US healthcare company, 500 endpoints, $5,000.&quot;
              Ransomware groups are the primary buyers.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-orange-400 mb-2">Credential Trading</h4>
            <p className="text-sm text-foreground/80">
              Combo lists (email:password pairs), infostealer logs (cookies, saved passwords from
              infected machines), database dumps from breached companies. Sold in bulk or individually.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-orange-400 mb-2">Malware-as-a-Service (MaaS)</h4>
            <p className="text-sm text-foreground/80">
              Developers sell or rent malware tools: info stealers, RATs (Remote Access Trojans),
              ransomware builders, botnet access. Monthly subscriptions from $50-$5,000+.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-orange-400 mb-2">Recruitment</h4>
            <p className="text-sm text-foreground/80">
              Ransomware groups recruit affiliates (people who deploy the ransomware for a cut of the
              ransom). Developers recruit testers. Fraud rings recruit money mules.
            </p>
          </Card>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Active Forums</h3>
        <div className="space-y-2">
          {activeForums.map((f) => (
            <Card key={f.name} className="flex items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-sm">{f.name}</h4>
                  <Badge color={f.lang === "RU" ? "red" : "blue"}>{f.lang}</Badge>
                </div>
                <p className="text-xs text-foreground/70">{f.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Dead / Seized Forums</h3>
        <p className="text-foreground/80 mb-3">
          The graveyard of forums that got taken down by law enforcement. Notice the pattern — especially
          with BreachForums, which has been seized and resurrected multiple times:
        </p>
        <div className="space-y-2">
          {deadForums.map((f) => (
            <Card key={f.name} className="border-red-500/10">
              <div className="flex items-start justify-between mb-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-sm line-through text-foreground/50">{f.name}</h4>
                  <Badge color={f.lang === "RU" ? "red" : "blue"}>{f.lang}</Badge>
                </div>
                <Badge color="red">{f.fate}</Badge>
              </div>
              <p className="text-xs text-foreground/60">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      <InfoBox title="The BreachForums saga">
        <p>
          BreachForums is the most dramatic example of the forum seizure cycle. RaidForums gets seized →
          BreachForums.vc replaces it → that gets seized → BreachForums.cx replaces it → that gets seized →
          BreachForums.st replaces it → goes dark → BreachForums.hn appears → suspected honeypot → dies →
          BreachForums.bf appears. Each time, users migrate within hours. Each time, there is paranoia
          about whether the new version is a law enforcement trap. As of late 2025, BreachForums.bf is
          the active incarnation, but nobody knows for how long.
        </p>
      </InfoBox>
    </Section>
  );
}
