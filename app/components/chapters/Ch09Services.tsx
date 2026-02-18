"use client";

import { Section, Card, InfoBox } from "../ui";

const services = [
  {
    name: "Crypto Mixers / Tumblers",
    color: "text-purple-400",
    desc: "Services that obscure cryptocurrency transaction trails. You send Bitcoin in, it gets mixed with other people's Bitcoin, and you receive 'clean' Bitcoin back to a different address. This breaks the chain between the sender and receiver on the blockchain.",
    examples: "Tornado Cash (sanctioned by US Treasury in 2022), Wasabi Wallet's CoinJoin (built-in mixing), Samourai Wallet's Whirlpool, various .onion mixing services",
    how: "You send BTC to the mixer's address → the mixer pools it with other users' BTC → after a delay (minutes to hours), you receive the same amount (minus a fee of 1-3%) to a fresh address. Some use CoinJoin — multiple users create a single transaction together, making it impossible to tell whose coins went where.",
    risk: "Law enforcement has gotten better at tracing mixed coins. Chainalysis and other blockchain analysis firms can sometimes 'demix' transactions. Using Monero instead of Bitcoin is considered more reliable for privacy.",
  },
  {
    name: "Bulletproof Hosting",
    color: "text-red-400",
    desc: "Hosting providers that deliberately ignore law enforcement takedown requests and abuse complaints. They host dark web sites, phishing pages, malware command-and-control servers, and other criminal infrastructure in jurisdictions with weak cybercrime laws.",
    examples: "Historically based in countries like Moldova, Russia, Ukraine, Belize. Providers like 'CyberBunker' (operated out of a former NATO bunker in Germany) and various anonymous providers on Tor.",
    how: "Criminals pay (in crypto) for server space that will not be taken down regardless of what it hosts. Prices are higher than legitimate hosting because of the risk premium. Some operate entirely within Tor as hidden services.",
    risk: "Eventually most get raided. CyberBunker was seized in 2019 in a dramatic police operation. But new ones always appear.",
  },
  {
    name: "DDoS-for-Hire (Booters/Stressers)",
    color: "text-orange-400",
    desc: "Services that let anyone launch Distributed Denial of Service attacks against any target. Advertised as 'stress testing' tools but used almost exclusively for attacks. Prices range from $10 for a short attack to thousands for sustained campaigns.",
    examples: "Operated through both clearnet (disguised as 'IP stressers') and .onion sites. FBI's Operation PowerOFF has taken down dozens of these services repeatedly.",
    how: "Customer selects a target IP, duration, and attack method → pays in crypto → the service uses a botnet (network of compromised devices) to flood the target with traffic, taking it offline.",
    risk: "FBI actively runs sting operations. In December 2022, they seized 48 booter/stresser domains in one operation.",
  },
  {
    name: "Document Forging Services",
    color: "text-yellow-400",
    desc: "Vendors who create fake identity documents — passports, driver's licenses, diplomas, utility bills, bank statements. Quality ranges from obviously fake to near-undetectable.",
    examples: "Available on most major marketplaces. Dedicated vendors with portfolios and reviews. Prices: $50-$100 for a basic fake ID, $500-$2,000+ for a high-quality passport.",
    how: "Customer provides photo and desired details → vendor creates document using templates, specialized printers, and sometimes real blank documents obtained through theft or corruption → shipped via regular mail.",
    risk: "Physical goods require shipping, which is the weakest point for anonymity. Many vendors have been caught through postal intercepts.",
  },
  {
    name: "Money Laundering Services",
    color: "text-green-400",
    desc: "Services that convert cryptocurrency into fiat money (real cash) or vice versa. Some use money mules (people who receive and forward money through their bank accounts), others use shell companies or fake businesses.",
    examples: "Available on forums like STYX Market. Services range from small-scale cash-outs to large-scale laundering through business fronts. Commission ranges from 10-50% depending on the amount and method.",
    how: "Criminal sends crypto → service converts to cash via various methods (ATM networks, money mules, gift card purchases, real estate) → cash delivered or deposited minus commission.",
    risk: "One of the highest-risk criminal activities. Banks have sophisticated anti-money-laundering (AML) systems, and crypto exchanges require KYC. Large movements always attract attention.",
  },
];

export default function Ch09Services() {
  return (
    <Section id="services" number={10} title="Dark Web Service Providers">
      <p>
        Beyond marketplaces and forums, the dark web has an entire ecosystem of service providers — the
        infrastructure that makes criminal operations possible. Think of these as the plumbing, electricity,
        and banking system of the criminal underworld.
      </p>

      <InfoBox title="From the podcast (Episode 5: Service Providers)">
        <p>
          Rob Fitzsimons (Lead Threat Intelligence Engineer, Searchlight Cyber): &quot;What we are seeing is
          a professionalization of cybercrime. These are not lone hackers anymore — they are ecosystems.
          You have specialists who provide hosting, specialists who mix crypto, specialists who launder money.
          Each criminal only needs to be good at their piece. The dark web service providers are the glue
          that holds it all together.&quot;
        </p>
      </InfoBox>

      <div className="space-y-4">
        {services.map((s) => (
          <Card key={s.name}>
            <h3 className={`text-lg font-semibold mb-2 ${s.color}`}>{s.name}</h3>
            <p className="text-sm text-foreground/80 mb-3">{s.desc}</p>
            <div className="space-y-2 text-sm">
              <div>
                <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">examples</p>
                <p className="text-foreground/70">{s.examples}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">how it works</p>
                <p className="text-foreground/70">{s.how}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">law enforcement risk</p>
                <p className="text-red-400/70">{s.risk}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
