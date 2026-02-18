"use client";

import { Section, Card, OnionLink, Warning, InfoBox, Step } from "../ui";

const engines = [
  {
    name: "Ahmia",
    desc: "The safest dark web search engine. Endorsed by the Tor Project since 2014. Actively filters out child exploitation and other abuse content. Open source. Also accessible on clearnet at ahmia.fi — you can search from a regular browser and then open the .onion results in Tor.",
    onion: "juhanurmihxlp77nkq76byazcldy2hlmovfu2epvl5ankdibsot4csyd.onion",
    clearnet: "ahmia.fi",
    best: "Safest starting point. Best for beginners. Use this first.",
    limit: "Smaller index than Torch because it filters content. Won't find everything.",
  },
  {
    name: "DuckDuckGo (.onion)",
    desc: "The default search engine in Tor Browser. Does NOT index .onion sites — it searches the regular internet, but privately. No tracking, no logging. Think of it as Google without the surveillance, running over Tor.",
    onion: "duckduckgogg42xjoc72x3sjasowoarfbgcmvfimaftt6twagswzczad.onion",
    clearnet: "duckduckgo.com",
    best: "Private clearnet searches from within Tor. Familiar interface.",
    limit: "Cannot discover .onion sites. Only returns regular web results.",
  },
  {
    name: "Torch",
    desc: "The oldest dark web search engine, running since 1996. Claims to index millions of .onion pages. Completely unfiltered — it will return everything, including dangerous or illegal content. Use with extreme caution.",
    onion: "xmh57jrknzkhv6y3ls3ubitzfqnkrwxhopf5aygthi7d6rplyvk3noyd.onion",
    best: "Largest index. Finds things Ahmia filters out.",
    limit: "Unfiltered — you WILL encounter disturbing content. Many spam/scam results.",
  },
  {
    name: "Haystak",
    desc: "Claims to have indexed over 1.5 billion pages and 260,000 .onion URLs. Has a clean interface with categorized results. Offers a premium paid version with advanced features.",
    onion: "haystak5njsmn2hqkewecpaxetahtwhsbsa64jom2k22z5afxhnpxfid.onion",
    best: "Power users. Large index with better organization than Torch.",
    limit: "Free version has limited features. Some results are outdated.",
  },
  {
    name: "OnionFind",
    desc: "A focused search engine that ONLY returns .onion results (unlike DuckDuckGo). Clean interface, reasonably trustworthy. Also available on clearnet at onionfind.com.",
    onion: "ofinde3b67voi7xiq3qflof2mwriwngicd7glwvf3bclgdgcjfozlzqd.onion",
    clearnet: "onionfind.com",
    best: "Dedicated .onion search. Good middle ground between Ahmia and Torch.",
    limit: "Smaller index. Can return duplicates and dead links.",
  },
  {
    name: "Not Evil",
    desc: "Community-moderated search engine that filters abuse content (similar to Ahmia). Named as a counterpoint to Google's old motto 'Don't be evil.'",
    onion: "notevilmtxf25uw7tskqxj6njlpebyrmlrerfv5hc4tuq7c7hilbyiqd.onion",
    best: "Safe alternative to Ahmia with community moderation.",
    limit: "Smaller index. Sometimes slow or unreliable.",
  },
  {
    name: "DarkSearch",
    desc: "Has a public API, making it useful for security teams and automated monitoring. Can be integrated into scripts for programmatic dark web searching.",
    onion: "darksearchenginerv2ciahl2mhaxoju6ucg2bqxyami5r35gchqvlbqd.onion",
    clearnet: "darksearch.io",
    best: "API access for automated searches. Great for security research.",
    limit: "Smaller index. API has rate limits.",
  },
];

const directories = [
  {
    name: "Dark.fail",
    desc: "THE gold standard for verified dark web links. Lists active marketplaces, forums, and services. Every link is PGP-verified. If you visit only one directory, make it this one. Also available on clearnet at dark.fail.",
    onion: "darkfailenbsdla5mal2mxn2uz66od5vtzd5qozslagrfzachha3f3id.onion",
    clearnet: "dark.fail",
    whatToDo: "When you open dark.fail, you see a clean list of services organized by category (Markets, Forums, Messaging, etc.). Each entry shows the service name, a green/red status indicator (online/offline), and a verified .onion link. Click the link to visit it. Use the PGP tool at dark.fail/pgp to verify links independently.",
  },
  {
    name: "OnionWiki",
    desc: "A curated directory of .onion links, organized by category. The modern successor to The Hidden Wiki. Links are vetted by admins but still verify independently.",
    onion: "zqktlwiuavvvqqt4ybvgvi7tyo4hjl5xgfuvpdf6otjiycgwqbym2qad.onion/wiki",
    clearnet: "onionwiki.com",
    whatToDo: "Browse by category: Communication, Markets, Forums, Finance, etc. Each link has a short description. Cross-reference links with dark.fail before trusting them.",
  },
  {
    name: "Dread",
    desc: "The 'Reddit of the dark web.' A forum where users post reviews, share links, discuss markets, and warn about scams. Run by an admin called 'Paris.' Has subdreads (like subreddits) for every major market, security discussions, and general dark web news.",
    onion: "dreadytofatroptsdj6io7l3xptbet6onoyno2yv7jicoxknyazubrad.onion",
    whatToDo: "Browse subdreads: d/DarkNetMarkets (market reviews), d/OpSec (security tips), d/Tor (Tor discussion). Search for specific topics. Read pinned posts for verified links. Dread's link changes periodically — if this one is dead, find the current one on dark.fail under 'Forums'.",
  },
  {
    name: "Tenebris",
    desc: "Dark web forum and directory. Reddit-like discussion platform with reviews, scam warnings, and link sharing. Smaller than Dread but actively maintained.",
    onion: "tenebrispoyfrcup4k24lciwrh4gc5735hmld4dweq7his7zh423opqd.onion",
    whatToDo: "Browse topics and threads. Good for finding niche services and getting community feedback on specific sites.",
  },
];

export default function Ch04SearchEngines() {
  return (
    <Section id="search-engines" number={5} title="Search Engines & Directories">
      <p>
        You are connected to Tor. Now you need to actually find things. The dark web does not have Google.
        There is no central index of everything. Instead, you have specialized search engines that crawl
        .onion sites, and curated directories maintained by individuals or communities.
      </p>

      <InfoBox title="The fundamental problem">
        <p>
          On the regular internet, Google crawls billions of pages and indexes them. On the dark web,
          sites are hidden by design — they do not want to be found easily. Search engines can only index
          sites that have been submitted to them or that their crawlers have discovered through links on
          other sites. This means no dark web search engine has a complete picture.
        </p>
      </InfoBox>

      <div>
        <h3 className="text-xl font-semibold mb-4">Dark Web Search Engines</h3>
        <div className="space-y-3">
          {engines.map((e) => (
            <Card key={e.name}>
              <h4 className="font-semibold text-lg mb-2">{e.name}</h4>
              <p className="text-sm text-foreground/80 mb-3">{e.desc}</p>
              <div className="space-y-2">
                <div>
                  <span className="text-xs text-muted-foreground">.onion address: </span>
                  <OnionLink url={e.onion} />
                </div>
                {e.clearnet && (
                  <div>
                    <span className="text-xs text-muted-foreground">clearnet: </span>
                    <code className="text-primary text-xs">{e.clearnet}</code>
                  </div>
                )}
                <div className="flex gap-4 text-xs mt-2">
                  <span className="text-green-400">✓ Best for: {e.best}</span>
                </div>
                <div className="text-xs text-red-400/70">⚠ Limitation: {e.limit}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Link Directories (Curated Lists)</h3>
        <p className="text-foreground/80 mb-4">
          Search engines are great for discovery, but directories are better for finding specific, verified links.
          Think of them as bookmark collections maintained by trusted community members.
        </p>
        <div className="space-y-3">
          {directories.map((d) => (
            <Card key={d.name}>
              <h4 className="font-semibold mb-2">{d.name}</h4>
              <p className="text-sm text-foreground/80 mb-2">{d.desc}</p>
              {d.onion && (
                <div>
                  <span className="text-xs text-muted-foreground">.onion: </span>
                  <OnionLink url={d.onion} />
                </div>
              )}
              {d.clearnet && (
                <div className="mt-1">
                  <span className="text-xs text-muted-foreground">clearnet: </span>
                  <code className="text-primary text-xs">{d.clearnet}</code>
                </div>
              )}
              {d.whatToDo && (
                <div className="mt-2 p-2 rounded bg-secondary/30 text-xs text-foreground/70">
                  <p className="font-medium text-foreground/90 uppercase tracking-wider mb-1" style={{fontSize: "0.65rem"}}>what to do when you get there</p>
                  {d.whatToDo}
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Why Is dark.fail Trusted? (And What If It Goes Down?)</h3>
        <Card className="border-primary/20 mb-4">
          <p className="text-sm text-foreground/80 mb-3">
            You might be wondering: &quot;Why do we keep relying on this one site? What makes it special?
            What happens if it goes down?&quot; These are smart questions. Here is the answer:
          </p>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-medium text-primary mb-1">Why it is trusted</p>
              <p className="text-foreground/70">
                dark.fail has been around since ~2018. It uses <strong>PGP cryptographic signatures</strong> to
                verify every link it lists. This means the dark.fail admin obtains the PGP public key of each
                service (marketplace, forum, etc.), and the service operators sign their current .onion URLs
                with their private key. dark.fail verifies the signature mathematically. Even if someone hacked
                dark.fail and changed a link, the PGP signature would not match and the link would be flagged.
                This is not trust based on reputation — it is trust based on math.
              </p>
            </div>
            <div>
              <p className="font-medium text-primary mb-1">It has both clearnet AND .onion versions</p>
              <p className="text-foreground/70">
                You can access dark.fail at <code className="text-primary">dark.fail</code> (regular browser)
                or via its .onion address (Tor). The clearnet version lets you check links even without Tor
                installed — useful for research.
              </p>
            </div>
            <div>
              <p className="font-medium text-red-400 mb-1">What if dark.fail goes down?</p>
              <p className="text-foreground/70">
                This is a real concern. If dark.fail disappears, here is what you do:
              </p>
              <ul className="mt-1 space-y-1 text-foreground/60">
                <li>→ <strong>Ahmia</strong> still works as a search engine — you can find .onion links by keyword</li>
                <li>→ <strong>Dread</strong> (the dark web Reddit) has pinned posts with verified links in each subdread</li>
                <li>→ <strong>Reddit</strong> communities (r/onions, r/darknet) continue to share and verify links</li>
                <li>→ <strong>daunt.link</strong> is an alternative verified directory (check for current .onion on Ahmia)</li>
                <li>→ <strong>Tor.taxi</strong> is another curated directory with categorized links</li>
                <li>→ <strong>Bookmark links</strong> you verify — save known-good .onion addresses locally so you never depend on a single source</li>
              </ul>
              <p className="text-foreground/60 mt-2">
                The dark web community is resilient. If one directory goes down, others fill the gap within hours.
                The key habit: <strong>never rely on a single source.</strong> Bookmark your verified links,
                check multiple directories, and always verify with PGP when possible.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Step-by-Step: How to Find a .onion Link</h3>
        <div className="space-y-4">
          <Step number={1} title="Start with dark.fail (clearnet or .onion)">
            <p>
              Open Tor Browser. Paste <code className="text-green-400 text-xs">darkfailenbsdla5mal2mxn2uz66od5vtzd5qozslagrfzachha3f3id.onion</code> in
              the address bar. Or from your regular browser, go to <code className="text-primary">dark.fail</code>.
              You will see a clean list of services with green/red status indicators and verified links.
              Click any link to visit it.
            </p>
          </Step>
          <Step number={2} title="Search with Ahmia for broader discovery">
            <p>
              Go to <code className="text-green-400 text-xs">juhanurmihxlp77nkq76byazcldy2hlmovfu2epvl5ankdibsot4csyd.onion</code> (or
              ahmia.fi on clearnet). Type keywords like &quot;forum&quot;, &quot;news&quot;, &quot;communication&quot;.
              Ahmia returns .onion links with descriptions. Click a result to visit it.
            </p>
          </Step>
          <Step number={3} title="Cross-reference on Dread">
            <p>
              Go to <code className="text-green-400 text-xs">dreadytofatroptsdj6io7l3xptbet6onoyno2yv7jicoxknyazubrad.onion</code>.
              Browse subdreads for market reviews, link verification, and community discussions.
              If this link is dead, find the current one on dark.fail under &quot;Forums.&quot;
            </p>
          </Step>
          <Step number={4} title="Check Reddit (clearnet) for community discussions">
            <p>
              Subreddits like <code className="text-primary">r/onions</code>, <code className="text-primary">r/darknet</code>,
              and <code className="text-primary">r/TOR</code> have discussions about .onion sites. People share
              links, ask questions, and warn about scams. Good for finding new resources and getting community
              verification of links.
            </p>
          </Step>
          <Step number={5} title="ALWAYS verify before trusting">
            <p>
              Before using ANY .onion link — especially for anything involving money or credentials:
            </p>
            <ul className="mt-1 space-y-1 text-foreground/70">
              <li>→ Check if the link appears on dark.fail (PGP-verified)</li>
              <li>→ Check if the site has a <code>/mirrors.txt</code> page with PGP-signed URLs</li>
              <li>→ Cross-reference across multiple sources (dark.fail + Dread + Reddit)</li>
              <li>→ Look for the site&apos;s official PGP key and verify the .onion URL signature</li>
              <li>→ <strong>Never click links from random emails, messages, or untrusted sources</strong></li>
            </ul>
            <p className="mt-2 text-red-400/80 text-sm">
              Phishing sites on the dark web look identical to real ones. They steal millions in Bitcoin
              every year. A single character difference in a .onion URL sends you to a completely different site.
            </p>
          </Step>
        </div>
      </div>

      <Warning>
        Never trust The Hidden Wiki — it is full of outdated links, scam sites, and dangerous content.
        Despite being the most well-known directory, it is maintained by anonymous editors with no
        verification process. Use dark.fail, Ahmia, and Dread instead.
      </Warning>
    </Section>
  );
}
