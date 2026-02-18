"use client";

import { Section, Card, OnionLink, Warning, InfoBox, Step } from "../ui";

const categories = [
  {
    title: "Search Engines",
    color: "text-blue-400",
    links: [
      { name: "DuckDuckGo", onion: "duckduckgogg42xjoc72x3sjasowoarfbgcmvfimaftt6twagswzczad.onion", desc: "Default Tor search engine. Searches clearnet privately. Does NOT index .onion sites." },
      { name: "Ahmia", onion: "juhanurmihxlp77nkq76byazcldy2hlmovfu2epvl5ankdibsot4csyd.onion", desc: "Safest dark web search engine. Tor Project endorsed. Filters abuse content. Also at ahmia.fi on clearnet." },
      { name: "Torch", onion: "xmh57jrknzkhv6y3ls3ubitzfqnkrwxhopf5aygthi7d6rplyvk3noyd.onion", desc: "Oldest & largest dark web search engine (since 1996). Completely unfiltered — be careful." },
      { name: "Haystak", onion: "haystak5njsmn2hqkewecpaxetahtwhsbsa64jom2k22z5afxhnpxfid.onion", desc: "1.5B+ pages indexed, 260K+ onion URLs. Clean interface with categories. Premium tier available." },
      { name: "OnionFind", onion: "ofinde3b67voi7xiq3qflof2mwriwngicd7glwvf3bclgdgcjfozlzqd.onion", desc: "Only returns .onion results (unlike DuckDuckGo). Also at onionfind.com on clearnet." },
      { name: "Not Evil", onion: "notevilmtxf25uw7tskqxj6njlpebyrmlrerfv5hc4tuq7c7hilbyiqd.onion", desc: "Community-moderated search. Filters abuse content like Ahmia." },
      { name: "SearX", onion: "ulrn6sryqaifefld.onion", desc: "Decentralized metasearch engine. Pulls from multiple sources without tracking." },
    ],
  },
  {
    title: "Link Verification & Directories",
    color: "text-green-400",
    links: [
      { name: "Dark.fail", onion: "darkfailenbsdla5mal2mxn2uz66od5vtzd5qozslagrfzachha3f3id.onion", desc: "THE gold standard. Verified, PGP-signed links. Also at dark.fail on clearnet. Source: widely cited by researchers, Tor community, Reddit r/onions." },
      { name: "Dread", onion: "dreadytofatroptsdj6io7l3xptbet6onoyno2yv7jicoxknyazubrad.onion", desc: "The 'Reddit of the dark web.' Forum with subdreads for markets, security, Tor discussion. Link changes periodically — if dead, check dark.fail under Forums. Source: dark.fail, r/darknet." },
      { name: "OnionWiki (Hidden Wiki alternative)", onion: "zqktlwiuavvvqqt4ybvgvi7tyo4hjl5xgfuvpdf6otjiycgwqbym2qad.onion/wiki", desc: "Curated link directory. Successor to The Hidden Wiki but better maintained. Source: ahmia.fi search, r/onions." },
      { name: "Tenebris", onion: "tenebrispoyfrcup4k24lciwrh4gc5735hmld4dweq7his7zh423opqd.onion", desc: "Dark web forum/directory. Reviews, scam warnings, link sharing. Source: Ahmia search results." },
      { name: "Tor.taxi", onion: "tortaxi2dev6xjwbaydqzla77rrnth7yn2oqbd7grze7wdalbyizukid.onion", desc: "Curated directory with categorized links and descriptions. Clean design. Source: r/onions, dark.fail." },
    ],
  },
  {
    title: "Email & Communication",
    color: "text-purple-400",
    links: [
      { name: "ProtonMail", onion: "protonmailrmez3lotccipshtkleegetolb73fuirgj7r4o4vfu7ozyd.onion", desc: "End-to-end encrypted email. Swiss-based. Gold standard for private email." },
      { name: "SecMail", onion: "secmailw453j7piv.onion", desc: "Simple encrypted email for Tor users. No personal info required to sign up." },
      { name: "Riseup", onion: "vww6ybal4bd7szmgncyruucpgfkqahzddi37ktceo3ah7ngmcopnpyyd.onion", desc: "Secure email and chat for activists. Run by volunteers since 1999." },
      { name: "Elude", onion: "eludemaillhqfkh5.onion", desc: "Privacy-first email provider. No personal info, no IP logging." },
    ],
  },
  {
    title: "Whistleblowing & Journalism",
    color: "text-yellow-400",
    links: [
      { name: "SecureDrop", onion: "sdolvtfhatvsysc6l34d65ymdwxcujausv7k5jk4cy5ttzhjoi6fzvyd.onion", desc: "Open-source whistleblower platform. Used by NYT, Washington Post, Guardian, and 70+ news orgs." },
      { name: "ProPublica", onion: "propub3r6espa33w.onion", desc: "Investigative journalism. First major news org with a .onion site." },
      { name: "BBC Tor Mirror", onion: "bbcnewsv2vjtpsuy.onion", desc: "BBC News accessible in censored countries. Official mirror since 2019." },
      { name: "The CIA", onion: "ciadotgov4sjwlzihbbgxnqg3xiyrg7so2r2o3lt5wz5ypk4sxyjstad.onion", desc: "CIA's official .onion site for anonymous tips from people in sensitive situations." },
    ],
  },
  {
    title: "Privacy & Security Tools",
    color: "text-cyan-400",
    links: [
      { name: "Wasabi Wallet", onion: "wasabiukrxmkdgve5kynjztuovbg43uxcbcxn6y2okcrsg7gb6jdmbad.onion", desc: "Privacy-focused Bitcoin wallet with built-in CoinJoin mixing." },
      { name: "Blockchain.info", onion: "blockchainbdgpzk.onion", desc: "Bitcoin wallet and blockchain explorer over Tor." },
      { name: "ZeroBin", onion: "zerobinqmdqd236y.onion", desc: "Encrypted paste service. Content encrypted in your browser before upload." },
      { name: "Keybase", onion: "fncuwbiisyh6ak3i.onion", desc: "Identity verification and encrypted communication platform." },
    ],
  },
  {
    title: "Knowledge & Archives",
    color: "text-orange-400",
    links: [
      { name: "Archive.today", onion: "archivecaslytosk.onion", desc: "Web page snapshot service. Preserves pages permanently even if originals go down." },
      { name: "Sci-Hub", onion: "scihub22266oqcxt.onion", desc: "Free access to millions of academic papers behind paywalls." },
      { name: "Imperial Library", onion: "xfmro77i3lixucja.onion", desc: "Large digital book collection. Research papers, fiction, and more." },
      { name: "Tor Metrics", onion: "hctxrvjzfpvmzh2jllqhgvvkoepxb4kfzdjm6h7egcwlumggtktiftid.onion", desc: "Official statistics about the Tor network: users, relays, traffic, and performance data." },
    ],
  },
  {
    title: "Social & Misc",
    color: "text-pink-400",
    links: [
      { name: "Facebook Onion", onion: "facebookcorewwwi.onion", desc: "Facebook over Tor. Access in censored countries. Official Meta .onion." },
      { name: "Deep Web Radio", onion: "76qugh5bey5gum7l.onion", desc: "24/7 streaming music. Various genres. Anonymous listening." },
    ],
  },
];

export default function Ch17Links() {
  return (
    <Section id="links" number={18} title="The .Onion Link Directory">
      <p>
        This is your reference sheet — every verified .onion link mentioned in this guide, plus additional
        useful ones, organized by category. All links are clickable/copyable. Remember: .onion links ONLY
        work in Tor Browser.
      </p>

      <Warning>
        .onion links change over time. Sites go down, get seized, or change addresses for security.
        Always verify links through dark.fail before trusting them — especially for anything involving
        money. This directory was compiled in late 2025 and may have outdated entries.
      </Warning>

      <div className="space-y-6">
        {categories.map((cat) => (
          <div key={cat.title}>
            <h3 className={`text-lg font-semibold mb-3 ${cat.color}`}>{cat.title}</h3>
            <div className="space-y-2">
              {cat.links.map((link) => (
                <Card key={link.name} className="py-3">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{link.name}</span>
                    </div>
                    <OnionLink url={link.onion} />
                    <p className="text-xs text-muted-foreground">{link.desc}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">How to Find More Links Yourself</h3>
        <div className="space-y-4">
          <Step number={1} title="dark.fail — always your first stop">
            <p>
              Go to <OnionLink url="darkfailenbsdla5mal2mxn2uz66od5vtzd5qozslagrfzachha3f3id.onion" /> in
              Tor Browser. It lists verified links to active markets, forums, and services with uptime
              status indicators. Every link is PGP-verified. This is the single most trusted source.
            </p>
          </Step>
          <Step number={2} title="Ahmia search">
            <p>
              Go to <OnionLink url="juhanurmihxlp77nkq76byazcldy2hlmovfu2epvl5ankdibsot4csyd.onion" /> and
              search by keyword. Ahmia indexes .onion sites and returns results like a regular search engine.
              Filtered for safety.
            </p>
          </Step>
          <Step number={3} title="Dread (dark web Reddit)">
            <p>
              Find the current Dread link on dark.fail (it changes). Dread has subdreads for various topics.
              Users share and verify links, post reviews, and warn about scams. Search the subdreads
              for what you need.
            </p>
          </Step>
          <Step number={4} title="Reddit (clearnet)">
            <p>
              Subreddits: <code className="text-primary">r/onions</code>, <code className="text-primary">r/darknet</code>,
              <code className="text-primary">r/TOR</code>, <code className="text-primary">r/hacking</code>.
              People discuss .onion sites, share links, and post guides. Good for discovering new resources
              and getting community verification.
            </p>
          </Step>
          <Step number={5} title="Verify EVERYTHING">
            <p>
              Before using any .onion link for anything sensitive: (1) check it on dark.fail, (2) look for
              a <code className="text-primary">/mirrors.txt</code> page with PGP-signed URLs, (3) cross-reference
              across multiple sources, (4) use dark.fail&apos;s PGP verification tool. Phishing sites look
              identical to real ones and steal millions in cryptocurrency every year.
            </p>
          </Step>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Where Did These Links Come From?</h3>
        <p className="text-foreground/80 mb-4">
          Every link in this directory has a source. We did not invent them. Here is exactly where
          .onion links are found and how they are verified — so you can do the same:
        </p>
        <div className="space-y-3">
          <Card className="border-primary/20">
            <h4 className="font-semibold text-sm text-primary mb-2">Source 1: dark.fail (PGP-verified)</h4>
            <p className="text-xs text-foreground/70">
              Most market, forum, and service links come from <code className="text-primary">dark.fail</code> (clearnet)
              or its .onion version. Each link is cryptographically signed by the service operator using PGP.
              dark.fail has been the standard source since ~2018.
            </p>
          </Card>
          <Card className="border-blue-500/20">
            <h4 className="font-semibold text-sm text-blue-400 mb-2">Source 2: Official project websites</h4>
            <p className="text-xs text-foreground/70">
              ProtonMail, Tor Metrics, SecureDrop, BBC, Facebook, and CIA all publish their .onion addresses
              on their official clearnet websites. For example, ProtonMail lists theirs at{" "}
              <code className="text-primary">proton.me/tor</code>. These are self-published by the organizations themselves.
            </p>
          </Card>
          <Card className="border-green-500/20">
            <h4 className="font-semibold text-sm text-green-400 mb-2">Source 3: Ahmia.fi search results</h4>
            <p className="text-xs text-foreground/70">
              Search engine links (Torch, Haystak, OnionFind, etc.) are found by searching Ahmia.fi on
              clearnet or its .onion version. Ahmia is endorsed by the Tor Project and indexes .onion sites
              that opt-in to being discovered.
            </p>
          </Card>
          <Card className="border-yellow-500/20">
            <h4 className="font-semibold text-sm text-yellow-400 mb-2">Source 4: Reddit communities</h4>
            <p className="text-xs text-foreground/70">
              Subreddits <code className="text-primary">r/onions</code> (166K+ members),{" "}
              <code className="text-primary">r/darknet</code> (500K+ members),{" "}
              <code className="text-primary">r/TOR</code> (130K+ members), and{" "}
              <code className="text-primary">r/deepweb</code> (224K+ members) are where the community shares,
              discusses, and verifies .onion links. Links posted there get community scrutiny — scam links
              are called out quickly. Many links in this directory were cross-referenced against Reddit posts.
            </p>
          </Card>
          <Card className="border-purple-500/20">
            <h4 className="font-semibold text-sm text-purple-400 mb-2">Source 5: Security research blogs</h4>
            <p className="text-xs text-foreground/70">
              Sites like <code className="text-primary">BleepingComputer</code>,{" "}
              <code className="text-primary">KrebsOnSecurity</code>,{" "}
              <code className="text-primary">The Record (therecord.media)</code>, and{" "}
              <code className="text-primary">DarkReading</code> regularly publish .onion links when reporting
              on ransomware groups, forum seizures, and dark web events. These are journalism-verified sources.
            </p>
          </Card>
          <Card className="border-orange-500/20">
            <h4 className="font-semibold text-sm text-orange-400 mb-2">Source 6: The Dark Dive podcast</h4>
            <p className="text-xs text-foreground/70">
              The podcast by Searchlight Cyber mentions specific services, tools, and platforms by name.
              Their threat intelligence analysts work on the dark web professionally and reference real
              .onion addresses in their discussions.
            </p>
          </Card>
        </div>

        <InfoBox title="How to verify any link yourself">
          <ol className="space-y-1 text-sm">
            <li>1. Check if dark.fail lists it (PGP-verified = mathematically proven authentic)</li>
            <li>2. Search for the site name on <code className="text-primary">ahmia.fi</code> — does the .onion match?</li>
            <li>3. Search <code className="text-primary">reddit.com/r/onions</code> for the site name — what does the community say?</li>
            <li>4. Check if the site publishes a <code className="text-primary">/mirrors.txt</code> or <code className="text-primary">/canary.txt</code> page with PGP signatures</li>
            <li>5. Cross-reference across 2+ independent sources before trusting any link</li>
          </ol>
        </InfoBox>
      </div>

      <InfoBox title="Never trust the Hidden Wiki">
        <p>
          Despite being the most well-known dark web directory, The Hidden Wiki is unreliable and
          dangerous. It is edited by anonymous users with no verification process. Most links are
          outdated, many lead to scam sites, and some lead to illegal or harmful content. Use dark.fail,
          Ahmia, and Dread instead.
        </p>
      </InfoBox>
    </Section>
  );
}
