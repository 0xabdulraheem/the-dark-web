"use client";

import { Section, Card, InfoBox } from "../ui";

export default function Ch01Layers() {
  return (
    <Section id="layers" number={2} title="The Three Layers of the Internet">
      <p>
        Most people think &quot;the internet&quot; is just Google, YouTube, and social media. In reality, what you
        interact with daily is only a tiny fraction. The internet has three distinct layers, and understanding
        them is the foundation of everything else in this guide.
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-blue-500/30">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <h3 className="font-semibold text-blue-400">Surface Web</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            The part of the internet that search engines like Google, Bing, and Yahoo can find and index.
            This includes every website you can reach by typing a normal URL — news sites, social media,
            online stores, blogs, Wikipedia.
          </p>
          <p className="text-xs text-muted-foreground mt-3">
            Only about <span className="text-blue-400 font-semibold">4-5%</span> of all internet content.
          </p>
        </Card>

        <Card className="border-yellow-500/30">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <h3 className="font-semibold text-yellow-400">Deep Web</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Everything behind a login wall or not indexed by search engines. Your email inbox, bank account
            dashboard, medical records, private company intranets, academic databases, paywalled content.
            Nothing criminal about it — it is simply not publicly accessible.
          </p>
          <p className="text-xs text-muted-foreground mt-3">
            Makes up roughly <span className="text-yellow-400 font-semibold">90-95%</span> of all internet content.
          </p>
        </Card>

        <Card className="border-red-500/30">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <h3 className="font-semibold text-red-400">Dark Web</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            A small subset of the deep web that is intentionally hidden. You cannot access it with a normal
            browser — you need specialized software (like the Tor Browser). Websites use encrypted addresses
            (like <code className="text-green-400">.onion</code> domains) instead of normal URLs.
          </p>
          <p className="text-xs text-muted-foreground mt-3">
            A tiny fraction — roughly <span className="text-red-400 font-semibold">0.01%</span> of the internet.
          </p>
        </Card>
      </div>

      <InfoBox title="The Iceberg Analogy">
        <p>
          Think of the internet as an iceberg. The surface web is the small tip visible above the waterline —
          everything Google can see. The deep web is the massive body below the surface — huge, mostly boring,
          and perfectly legal. The dark web is a tiny hidden cave deep inside the iceberg — intentionally
          concealed and requiring special tools to reach.
        </p>
      </InfoBox>

      <div>
        <h3 className="text-xl font-semibold mb-3">Why is it called the &quot;dark&quot; web?</h3>
        <p>
          The name comes from the fact that it is <strong>dark to search engines</strong> — invisible, unindexable,
          unreachable by normal means. It is not &quot;dark&quot; because everything on it is evil. There are
          plenty of legitimate uses: journalists protecting sources, activists in oppressive regimes communicating
          safely, privacy-conscious individuals, and security researchers monitoring threats.
        </p>
        <p className="mt-3">
          That said, the anonymity it provides also attracts criminal activity — marketplaces selling illegal
          goods, forums for hackers, ransomware groups posting stolen data, and much more. That is what most
          of this guide will focus on — understanding that landscape.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Common misconceptions</h3>
        <ul className="space-y-2 text-foreground/80">
          <li className="flex gap-2">
            <span className="text-red-400 shrink-0">✗</span>
            <span><strong>&quot;The deep web and the dark web are the same thing&quot;</strong> — No. The deep web is your email inbox. The dark web requires Tor. Completely different.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-red-400 shrink-0">✗</span>
            <span><strong>&quot;The dark web is 90% of the internet&quot;</strong> — No. The deep web is 90%+. The dark web is a tiny sliver of the deep web.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-red-400 shrink-0">✗</span>
            <span><strong>&quot;You can only access the dark web illegally&quot;</strong> — No. Downloading Tor and browsing is legal in most countries, including Oman. What you do on it is what matters.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-red-400 shrink-0">✗</span>
            <span><strong>&quot;You will get hacked just by visiting the dark web&quot;</strong> — Not if you follow basic security practices. Use Tor Browser, keep it updated, do not download random files, do not enable JavaScript on unknown sites.</span>
          </li>
        </ul>
      </div>
    </Section>
  );
}
